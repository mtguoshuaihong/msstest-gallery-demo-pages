import type { LegacyAppNamespace } from '../../types/legacy-app';
import type { CheckinRecord, MonthProfile } from '../../types/legacy-runtime';

export function registerMyCheckinsHelpers(APP: LegacyAppNamespace) {
  const Zm = APP.Zm as Record<string, number>;
  const qm = APP.qm as number;
  const Hr = APP.Hr as CheckinRecord[];
  const eh = APP.eh as Array<{ color: string; bg: string; label: string; picUrl: string }>;

  function buildCalendarDays(month: string, profile: MonthProfile) {
    let n = Zm[month] || Number.parseInt(month, 10) || 5;
    let r = (new Date(qm, n - 1, 1).getDay() + 6) % 7;
    let i = new Date(qm, n, 0).getDate();
    let a = Array.from({ length: r }, (_v, idx) => ({
      key: `${month}-blank-${idx}`,
      blank: true,
    }));
    let o = profile.checkedDays || [];
    let s = Array.from({ length: i }, (_v, idx) => {
      let day = idx + 1;
      let hit = Hr.find((rec) => {
        let [m, d] = rec.date?.split(`-`).map(Number) ?? [];
        return m === n && d === day;
      });
      let checked = o.includes(day);
      let emotion = hit?.emotion || profile.topMood || eh[idx % eh.length];
      return {
        key: `${month}-${day}`,
        day,
        checked,
        detailId: hit?.id || Hr[idx % Hr.length]?.id,
        emotion,
      };
    });
    return [...a, ...s];
  }

  function resolveTimelineYear(record: CheckinRecord, index: number) {
    return record.year || (index > 13 ? `2025` : `2026`);
  }

  function resolveRecordCover(record: CheckinRecord) {
    return record.coverImage || record.linkedItems?.find((item) => item.image)?.image || `https://img.meituan.net/dpmobile/82a074a427c016a7d4b76e2acaada156705313.png.webp`;
  }

  function resolveReviewBackground(item: { surfaceBg?: string; bg?: string; tone?: string }) {
    if (item?.surfaceBg) return item.surfaceBg;
    if (item?.bg && !item.bg.includes(`gradient(`)) return item.bg;
    if (item?.tone) return `color-mix(in srgb, ${item.tone}, #fff 88%)`;
    return `#f3fff8`;
  }

  return { buildCalendarDays, resolveTimelineYear, resolveRecordCover, resolveReviewBackground };
}
