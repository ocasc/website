import { NextResponse } from 'next/server';
import { fetchAllEvents, type GitHubEventData } from '../../../lib/github-events';

const FRESH_MS = 30 * 60 * 1000;
const RETRY_MS = 60 * 1000;
type Snapshot = { data: GitHubEventData[]; timestamp: number };

let snapshot: Snapshot | undefined;
let pending: Promise<Snapshot> | undefined;
let retryAfter = 0;

async function refresh(timeout: number): Promise<Snapshot> {
  const signal = AbortSignal.timeout(timeout);
  try {
    const data = await fetchAllEvents(signal);
    signal.throwIfAborted();
    snapshot = { data, timestamp: Date.now() };
    retryAfter = 0;
    return snapshot;
  } catch (error) {
    console.error('Failed to refresh events:', error);
    retryAfter = Date.now() + RETRY_MS;
    throw error;
  } finally {
    pending = undefined;
  }
}

function unavailable(manual: boolean) {
  const cached = snapshot !== undefined;
  // 保留 success: false，便于监控发现降级。手动刷新失败时仍返回非 2xx。
  return NextResponse.json({
    success: false,
    cached,
    data: snapshot?.data ?? [],
    timestamp: snapshot?.timestamp,
    error: cached ? 'Failed to refresh events, returning cached data' : 'Failed to fetch events',
  }, { status: cached && !manual ? 200 : 503 });
}

async function respond(manual: boolean) {
  const now = Date.now();
  if (!manual && snapshot && now - snapshot.timestamp < FRESH_MS) {
    return NextResponse.json({ success: true, cached: true, ...snapshot });
  }
  if (!manual && !pending && now < retryAfter) return unavailable(false);

  try {
    // 同一进程的并发请求共享一次拉取，避免重复消耗 GitHub 配额。
    pending ??= refresh(manual ? 10000 : 8000);
    const result = await pending;
    return NextResponse.json({
      success: true,
      cached: false,
      ...result,
      ...(manual && { message: 'Cache refreshed successfully' }),
    });
  } catch {
    return unavailable(manual);
  }
}

export function GET() {
  return respond(false);
}

export function POST() {
  return respond(true);
}
