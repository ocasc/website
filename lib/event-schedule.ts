import type { GitHubEventData } from './github-events';

type Schedule = Pick<GitHubEventData, 'date' | 'endDate' | 'time'>;

const DAY = 24 * 60 * 60 * 1000;

// 活动日期是北京时间。用 UTC 构造并校验年月日，避免依赖访客所在的时区。
function midnight(date: string) {
  const match = /^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/.exec(date);
  if (!match) return NaN;
  const [, year, month, day] = match.map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day));
  if (utc.getUTCMonth() !== month - 1 || utc.getUTCDate() !== day) return NaN;
  return utc.getTime() - 8 * 60 * 60 * 1000;
}

export function eventTiming(event: Schedule, now: number) {
  const first = midnight(event.date);
  const last = midnight(event.endDate || event.date);
  const time = /^([01]\d|2[0-3]):([0-5]\d)(?:~([01]\d|2[0-3]):([0-5]\d))?$/.exec(event.time);
  const start = first + (time ? (Number(time[1]) * 60 + Number(time[2])) * 60_000 : 0);
  // 只有开始时间时，保留到活动最后一天结束。显式跨午夜时段延续到次日。
  const endDay = last >= first ? last : first;
  let end = endDay + (time?.[3] ? (Number(time[3]) * 60 + Number(time[4])) * 60_000 : DAY);
  if (end <= start) end += DAY;
  return { start, isUpcoming: now < end };
}

export function orderEvents(events: GitHubEventData[], now: number) {
  // 页面可能跨过活动结束时间，或读到旧缓存。按当前时间重新判断，不改原始数据。
  return events.map(event => ({ event, ...eventTiming(event, now) }))
    .sort((a, b) => {
      if (a.isUpcoming !== b.isUpcoming) return a.isUpcoming ? -1 : 1;
      if (Number.isNaN(a.start) !== Number.isNaN(b.start)) return Number.isNaN(a.start) ? 1 : -1;
      const byTime = a.isUpcoming ? a.start - b.start : b.start - a.start;
      return byTime || a.event.id.localeCompare(b.event.id);
    })
    .map(({ event, isUpcoming }) => ({ ...event, isUpcoming }));
}

export function eventLink(event: GitHubEventData, archive?: string) {
  if (!archive && event.isUpcoming && event.signupLink) return event.signupLink;
  return event.articleLink || event.videoLink || archive || event.documentLink;
}
