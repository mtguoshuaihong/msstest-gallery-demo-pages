import type { Emotion } from '../types';

export const EMOTIONS: Record<string, Emotion> = {
  energized: {
    id: 'energized',
    picUrl: 'https://p0.meituan.net/travelcube/fc151c9448539a5c686c67485981e81d4142.png.webp',
    label: '满电',
    color: '#FFD700',
    bg: 'linear-gradient(135deg, #FFF4B8, #FFD700)',
  },
  cozy: {
    id: 'cozy',
    picUrl: 'https://p0.meituan.net/travelcube/dfcdc1cb3e9290f2ffdbb634dffa62b26260.png.webp',
    label: '惬意',
    color: '#52D08D',
    bg: 'linear-gradient(135deg, #D4FAEB, #52D08D)',
  },
  coffee: {
    id: 'coffee',
    picUrl: 'https://p0.meituan.net/travelcube/5688fa298464e941b97d0116063bc9024284.png.webp',
    label: '提神',
    color: '#A67C5B',
    bg: 'linear-gradient(135deg, #F5E6D3, #A67C5B)',
  },
  emo: {
    id: 'emo',
    picUrl: 'https://p0.meituan.net/travelcube/9038388874ecfef9cc273ec8f4216c3c3823.png.webp',
    label: 'emo了',
    color: '#5B8BF5',
    bg: 'linear-gradient(135deg, #D0DCFF, #5B8BF5)',
  },
  fire: {
    id: 'fire',
    picUrl: 'https://p0.meituan.net/travelcube/eac304e277cb847325d254c83f2e06797504.png.webp',
    label: '热血',
    color: '#FF5722',
    bg: 'linear-gradient(135deg, #FFE0D4, #FF5722)',
  },
  inspired: {
    id: 'inspired',
    picUrl: 'https://p0.meituan.net/travelcube/1a40c32373ee5510e6863b1941481d167100.png.webp',
    label: '灵感',
    color: '#FF9500',
    bg: 'linear-gradient(135deg, #FFF3D4, #FF9500)',
  },
  work: {
    id: 'work',
    picUrl: 'https://p1.meituan.net/travelcube/574f20f1e6d6d8c360ed8bad882af5eb5400.png.webp',
    label: '班味',
    color: '#8B9BAB',
    bg: 'linear-gradient(135deg, #E8EDF2, #8B9BAB)',
  },
  music: {
    id: 'music',
    picUrl: 'https://p0.meituan.net/travelcube/664035b4c4be68cf83df351b3cfc71665645.png.webp',
    label: '沉醉',
    color: '#BF7BE8',
    bg: 'linear-gradient(135deg, #EFD8FF, #BF7BE8)',
  },
  hungry: {
    id: 'hungry',
    picUrl: 'https://p1.meituan.net/travelcube/c186725d411c7ca9f61bd2fe71b9d4253839.png.webp',
    label: '馋了',
    color: '#FF6B35',
    bg: 'linear-gradient(135deg, #FFE8DF, #FF6B35)',
  },
  satisfied: {
    id: 'satisfied',
    picUrl: 'https://p0.meituan.net/travelcube/cfd4fb51f557c04e4951e52d553b2fab3723.png.webp',
    label: '满足',
    color: '#34C759',
    bg: 'linear-gradient(135deg, #E0FAE8, #34C759)',
  },
  excited: {
    id: 'excited',
    picUrl: 'https://p0.meituan.net/travelcube/38e86691594d4dbbe1f19aeccdca667e8211.png.webp',
    label: '震撼',
    color: '#007AFF',
    bg: 'linear-gradient(135deg, #D6EEFF, #007AFF)',
  },
  lost: {
    id: 'lost',
    picUrl: 'https://p0.meituan.net/travelcube/7009eac25eab101675dfde72aed405d85374.png.webp',
    label: '迷路了',
    color: '#BF7BE8',
    bg: 'linear-gradient(135deg, #EFD8FF, #BF7BE8)',
  },
  love: {
    id: 'love',
    picUrl: 'https://p0.meituan.net/travelcube/c2edadcb166f1b30d98a47784993d7174390.png.webp',
    label: '爱了',
    color: '#FF2D55',
    bg: 'linear-gradient(135deg, #FFD6E0, #FF2D55)',
  },
  peaceful: {
    id: 'peaceful',
    picUrl: 'https://p0.meituan.net/travelcube/21ff4b9d31245766620d697922737a443662.png.webp',
    label: '放空',
    color: '#5AC8FA',
    bg: 'linear-gradient(135deg, #D6F4FF, #5AC8FA)',
  },
};

export const emotionList = Object.values(EMOTIONS);
