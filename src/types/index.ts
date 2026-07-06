export interface Emotion {
  id: string;
  picUrl: string;
  label: string;
  color: string;
  bg: string;
  type?: 'more';
}

export interface HomeFeedItem {
  id: string;
  title: string;
  author: string;
  likes: number | string;
  image: string;
  avatar: string;
  ratio: string;
  level?: string;
}

export interface MineRecentCheckin {
  date: string;
  mood: Emotion;
  place: string;
  image: string;
}

export interface UserProfile {
  name: string;
  avatar: string;
  fans: number;
  follows: number;
  likes: number;
}

export interface BottomNavTab {
  id: string;
  label: string;
  route: string;
  disabled?: boolean;
}

export type StatusTone = 'light' | 'dark';

export type LbsFlowState = 'idle' | 'checkin' | 'success';

export interface LbsData {
  emotion?: Emotion;
  landmark?: string;
  scene?: string;
  timestamp?: number;
  source?: string;
}

export interface LbsOpenPayload {
  entry?: 'tab-plus-long-press' | 'publisher-checkin';
  tab?: string;
}
