// Run from the project root: node --test scripts/test-event-order.cjs
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { test } = require('node:test');

execFileSync(process.execPath, [
  require.resolve('typescript/bin/tsc'), 'lib/github-events.ts',
  '--outDir', 'build/test-order', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck',
], { stdio: 'inherit' });

const { orderEvents, eventTiming, eventLink } = require('../build/test-order/event-schedule.js');
const { fetchAllEvents } = require('../build/test-order/github-events.js');
const now = Date.parse('2026-12-26T12:30:00+08:00');
const entry = (id, date, time = '') => ({ id, date, time, isUpcoming: false });

test('the nearest four upcoming events stay visible; past events are newest first', () => {
  const events = [
    entry('old', '2026/01/01'), entry('next', '2027/01/01'),
    entry('today', '2026/12/26', '14:00'), entry('tomorrow', '2026/12/27'),
    entry('later', '2026/12/26', '19:00'), entry('far', '2027/02/01'),
    entry('recent', '2026/12/25'), entry('past', '2026/12/26', '09:00~10:30'),
  ];
  const sorted = orderEvents(events, now);
  assert.deepEqual(sorted.map(e => e.id), ['today', 'later', 'tomorrow', 'next', 'far', 'past', 'recent', 'old']);
  assert.equal(sorted.filter(e => e.isUpcoming).length, 5);
  assert.equal(events[0].id, 'old');
  assert.equal(events[1].isUpcoming, false);
});

test('Beijing midnight is the cutoff if the end time is unknown', () => {
  const event = entry('talk', '2026/12/26', '10:00');
  const midnight = Date.parse('2026-12-26T16:00:00Z');
  assert.equal(eventTiming(event, midnight - 1).isUpcoming, true);
  assert.equal(eventTiming(event, midnight).isUpcoming, false);
});

test('ongoing sessions stay visible until their exact end, including overnight events', () => {
  assert.equal(eventTiming(entry('now', '2026/12/26', '11:00~13:00'), now).isUpcoming, true);
  assert.equal(eventTiming(entry('done', '2026/12/26', '11:00~12:30'), now).isUpcoming, false);
  const overnight = entry('late', '2026/12/25', '23:00~01:00');
  assert.equal(eventTiming(overnight, Date.parse('2026-12-26T00:30:00+08:00')).isUpcoming, true);
  assert.equal(eventTiming(overnight, now).isUpcoming, false);
});

test('ties are stable and invalid or missing dates sort last', () => {
  const sorted = orderEvents([
    entry('y', '2026/02/30'), entry('b', '2026/12/01'),
    entry('z', ''), entry('a', '2026/12/01'),
  ], now);
  assert.deepEqual(sorted.map(e => e.id), ['a', 'b', 'y', 'z']);
  assert.ok(sorted.every(e => !e.isUpcoming));
});

test('expired signup links give way to articles, video or documentation', () => {
  const event = { ...entry('talk', '2026/12/26', '10:00~13:00'), signupLink: 'form',
    articleLink: 'article', videoLink: 'video', documentLink: 'doc' };
  const [active] = orderEvents([event], now);
  assert.equal(eventLink(active), 'form');
  const [past] = orderEvents([active], now + 3600000);
  assert.equal(eventLink(past), 'article');
  assert.equal(eventLink({ ...past, articleLink: '' }), 'video');
  assert.equal(eventLink({ ...past, articleLink: '', videoLink: '' }), 'doc');
});

test('archived workshops keep their localized recap instead of a signup or generic document', () => {
  const workshop = { ...entry('workshop', '2026/12/03'), signupLink: 'form', documentLink: 'doc' };
  for (const archive of ['/workshop', '/workshop/en']) {
    assert.equal(eventLink(workshop, archive), archive);
    assert.equal(eventLink({ ...workshop, isUpcoming: true }, archive), archive);
    assert.equal(eventLink({ ...workshop, videoLink: 'video' }, archive), 'video');
    assert.equal(eventLink({ ...workshop, articleLink: 'article' }, archive), 'article');
  }
});

test('Markdown preserves the last date of a multi-day event', async t => {
  t.mock.method(Date, 'now', () => now);
  const text = '# Hackathon\n+ **日期**：2026/12/25 - 2026/12/27\n+ **时间**：9:00–17:00';
  t.mock.method(global, 'fetch', async url => Response.json(url.endsWith('/contents')
    ? [{ type: 'file', name: 'hackathon-01.md' }]
    : { encoding: 'base64', content: Buffer.from(text).toString('base64') }));
  const [event] = await fetchAllEvents();
  assert.equal(event.date, '2026/12/25');
  assert.equal(event.endDate, '2026/12/27');
  assert.equal(event.isUpcoming, true);
  assert.equal(eventTiming(event, Date.parse('2026-12-27T17:00:00+08:00')).isUpcoming, false);
});
