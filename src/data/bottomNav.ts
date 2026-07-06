import type { BottomNavTab } from '../types';

export const bottomNavTabs: BottomNavTab[] = [
  { id: 'home', label: '首页', route: '/' },
  { id: 'map', label: '地图', route: '/checkin-map', disabled: true },
  { id: 'message', label: '消息', route: '/' },
  { id: 'mine', label: '我的', route: '/my' },
];

export const guideCopyByScene: Record<string, string> = {
  default: '长按开始记录第一条足迹',
  local: '长按开始记录第一条足迹',
  lunch: 'Dinner Time！领全城火锅20元无门槛券',
  late_work: '找附近夜宵好去处，领取全城烧烤满100减20券',
  domestic: '解锁新城市北京，打卡点亮新地图！',
  overseas: '解锁新国家日本，打卡点亮世界新的角落！',
};
