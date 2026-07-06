// 全站 mock 图片 URL（自 legacy runtime 提取）
import type { LegacyAppNamespace } from '../types/legacy-app';

export const DEMO_IMAGE_URLS = {
  avatar: `https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop`,
  market: `https://images.unsplash.com/photo-1542838132-92c53300491e?w=180&h=180&fit=crop`,
  hub: `https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=180&h=180&fit=crop`,
  river: `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=180&h=180&fit=crop`,
  coffee: `https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=420&h=360&fit=crop`,
  park: `https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=420&h=360&fit=crop`,
  bar: `https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=420&h=360&fit=crop`,
  tea: `https://images.unsplash.com/photo-1547825407-2d060104b7f8?w=420&h=360&fit=crop`,
  garden: `https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=420&h=360&fit=crop`,
  noodle: `https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=420&h=360&fit=crop`,
  dinner: `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=420&h=360&fit=crop`,
  jazz: `https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=420&h=360&fit=crop`,
  book: `https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=420&h=360&fit=crop`,
  dessert: `https://images.unsplash.com/photo-1509440159596-0249088772ff?w=420&h=360&fit=crop`,
} as const;

export function registerSharedImages(APP: LegacyAppNamespace) {
  APP.U = DEMO_IMAGE_URLS;
}
