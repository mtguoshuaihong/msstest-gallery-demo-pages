import { EMOTIONS } from './emotions';
import type { Emotion, MineRecentCheckin, UserProfile } from '../types';

export const userProfile: UserProfile = {
  name: '黄姜涮纳豆',
  avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=160&h=160&fit=crop',
  fans: 2,
  follows: 7,
  likes: 5,
};

export const quickMoodOptions: (Emotion & { type?: 'more' })[] = [
  { ...EMOTIONS.satisfied, label: '开心' },
  EMOTIONS.cozy,
  { ...EMOTIONS.emo, label: 'emo' },
  EMOTIONS.peaceful,
  { id: 'more', label: '更多', type: 'more', picUrl: '', color: '', bg: '' },
];

export const recentCheckins: MineRecentCheckin[] = [
  {
    date: '5.20',
    mood: EMOTIONS.cozy,
    place: '外滩散步',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=160&h=250&fit=crop',
  },
  {
    date: '5.19',
    mood: { ...EMOTIONS.satisfied, label: '开心' },
    place: '武康大楼',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=160&h=250&fit=crop',
  },
  {
    date: '5.18',
    mood: { ...EMOTIONS.emo, label: 'emo' },
    place: '安福路',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=160&h=250&fit=crop',
  },
  {
    date: '5.17',
    mood: EMOTIONS.energized,
    place: '静安公园',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=160&h=250&fit=crop',
  },
];
