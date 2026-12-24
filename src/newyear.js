// Cross-year theme settings.
export const newYearCopy = {
  countdownLabel: '距跨年',
  daysUnit: '天',
  midnightTitle: '新年快乐',
  midnightSub: '新年的第一分钟，和你一起。',
  midnightTicketNote: '2027 第一分钟纪念票 · 愿这一页，温柔开篇。',
};

// Local-time New Year's Eve midnight. ?ny=2026-12-31T23:59:50 overrides the
// target (useful for rehearsal); ?midnight=1 jumps straight to the midnight beat.
export function newYearTarget(search = typeof location !== 'undefined' ? location.search : '') {
  const qs = new URLSearchParams(search);
  const custom = qs.get('ny');
  if (custom) {
    const parsed = Date.parse(custom);
    if (Number.isFinite(parsed)) return parsed;
  }
  const now = new Date();
  return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0).getTime();
}
