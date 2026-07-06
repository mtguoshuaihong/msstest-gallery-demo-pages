export function getSceneFromSearch(search = ''): string {
  return new URLSearchParams(search).get('scene') || 'default';
}

export function getGuideCopy(scene = 'default'): string {
  const copy: Record<string, string> = {
    default: '长按开始记录第一条足迹',
    local: '长按开始记录第一条足迹',
    lunch: 'Dinner Time！领全城火锅20元无门槛券',
    late_work: '找附近夜宵好去处，领取全城烧烤满100减20券',
    domestic: '解锁新城市北京，打卡点亮新地图！',
    overseas: '解锁新国家日本，打卡点亮世界新的角落！',
  };
  return copy[scene] || copy.default;
}

export const TAB_ROUTES = new Set(['/', '/my']);

export const SCROLL_SELECTORS = [
  '.checkin-detail-page',
  '.poi-scroll',
  '.my-checkins-scroll',
  '.fp-panel-body',
  '.home-content',
  '.mine-scroll',
  '.place-library-page',
  '.my-place-map-page',
  '.emotion-footprint-page',
  '.footprint-tool-page',
  '.consumer-page',
  '.lbs-success-v2-scroll',
  '.nr-v2-sheet',
  '.eh-sheet',
  '.cr-sheet',
  '.food-page',
  '.scene-select-page',
  '.page-scroll',
];
