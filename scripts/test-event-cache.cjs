// Run from the project root: node --test scripts/test-event-cache.cjs
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { test } = require('node:test');

execFileSync(process.execPath, [
  require.resolve('typescript/bin/tsc'), 'app/api/events/route.ts',
  '--outDir', 'build/test-cache', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck',
], { stdio: 'inherit' });

function setup(t) {
  const route = require.resolve('../build/test-cache/app/api/events/route.js');
  delete require.cache[route];
  const { GET, POST } = require(route);
  let now = Date.UTC(2026, 11, 26);
  t.mock.method(Date, 'now', () => now);
  t.mock.method(console, 'error', () => {});
  const source = { files: ['talk-1.md'], broken: '', calls: 0, markdown: {} };
  t.mock.method(global, 'fetch', async (url) => {
    const name = url.split('/').pop();
    if (name === 'contents') source.calls++;
    if (name === source.broken) return new Response(null, { status: 503 });
    if (name === 'contents') return Response.json(source.files.map(name => ({ type: 'file', name })));
    return Response.json({
      encoding: 'base64',
      content: Buffer.from(source.markdown[name] ?? '# ' + name + '\nDate: 2026-12-01').toString('base64'),
    });
  });
  return { GET, POST, source, advance: minutes => { now += minutes * 60_000; } };
}

test('expired snapshot survives a directory error and refreshes after backoff', async t => {
  const { GET, source, advance } = setup(t);
  const initial = await (await GET()).json();
  assert.equal(initial.data.length, 1);
  advance(31);
  source.broken = 'contents';
  const response = await GET();
  assert.equal(response.status, 200);
  const stale = await response.json();
  assert.equal(stale.success, false);
  assert.equal(stale.cached, true);
  assert.deepEqual(stale.data, initial.data);
  assert.equal(stale.timestamp, initial.timestamp);
  await GET();
  assert.equal(source.calls, 2);
  source.broken = '';
  source.files.push('seminar-2.md');
  advance(1);
  const recovered = await (await GET()).json();
  assert.equal(recovered.success, true);
  assert.equal(recovered.data.length, 2);
});

test('a partial manual refresh cannot overwrite a complete snapshot', async t => {
  const { GET, POST, source } = setup(t);
  source.files.push('talk-2.md');
  const initial = await (await GET()).json();
  source.broken = 'talk-2.md';
  assert.equal((await POST()).status, 503);
  const cached = await (await GET()).json();
  assert.deepEqual(cached.data, initial.data);
  assert.equal(cached.data.length, 2);
  assert.equal(cached.timestamp, initial.timestamp);
});

test('a malformed activity document cannot overwrite a complete snapshot', async t => {
  const { GET, source, advance } = setup(t);
  const initial = await (await GET()).json();
  source.files.push('talk-2.md');
  for (const markdown of ['Date: 2026-12-01', '# No date', '# Invalid date\nDate: 2026-02-30']) {
    source.markdown['talk-2.md'] = markdown;
    advance(31);
    const response = await GET();
    assert.equal(response.status, 200);
    const stale = await response.json();
    assert.equal(stale.success, false);
    assert.equal(stale.cached, true);
    assert.deepEqual(stale.data, initial.data);
    assert.equal(stale.timestamp, initial.timestamp);
  }
  source.markdown['talk-2.md'] = '# Fixed date\nDate: 2028-02-29';
  advance(1);
  const recovered = await (await GET()).json();
  assert.equal(recovered.success, true);
  assert.equal(recovered.data.length, 2);
});

test('cold failure returns 503, a successful empty directory returns 200', async t => {
  const { GET, source, advance } = setup(t);
  source.broken = 'contents';
  const failed = await GET();
  assert.equal(failed.status, 503);
  assert.equal((await failed.json()).success, false);
  advance(1);
  source.broken = '';
  source.files = ['README.md'];
  const empty = await GET();
  assert.equal(empty.status, 200);
  const result = await empty.json();
  assert.equal(result.success, true);
  assert.deepEqual(result.data, []);
});

test('concurrent requests share one refresh and a fresh snapshot serves later reads', async t => {
  const { GET, POST, source } = setup(t);
  const results = await Promise.all([GET(), POST(), GET()]);
  for (const response of results) assert.equal((await response.json()).data.length, 1);
  assert.equal((await (await GET()).json()).cached, true);
  assert.equal(source.calls, 1);
});

test('a timed out refresh preserves the previous timestamp', async t => {
  const { GET, advance } = setup(t);
  const first = await (await GET()).json();
  advance(31);
  t.mock.method(AbortSignal, 'timeout', () => AbortSignal.abort());
  const result = await (await GET()).json();
  assert.equal(result.success, false);
  assert.equal(result.timestamp, first.timestamp);
  assert.deepEqual(result.data, first.data);
});
