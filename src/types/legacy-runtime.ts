import type { ComponentType, CSSProperties, ReactNode } from 'react';
import type { Emotion } from './index';

/** legacy 反解代码通用宽松类型 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type LegacyAny = any;

export type NavigateFn = (to: string | number | { pathname?: string; search?: string }, options?: object) => void;

export type LegacyCssVars = CSSProperties & Record<string, string | number | undefined>;

export interface CheckinRecord extends Record<string, LegacyAny> {
  id: string;
  title?: string;
  date?: string;
  city?: string;
  year?: string;
  emotion?: Emotion;
  coverImage?: string;
  geo?: { name?: string; meta?: string };
  linkedItems?: Array<{ image?: string; name?: string; meta?: string; type?: string; route?: string }>;
  supplementedLocation?: { poiId?: string; name?: string; meta?: string };
}

export interface LifeInsightItem {
  id: string;
  label: string;
  tone: string;
  icon: string;
  detailTitle: string;
  detail: string;
  stats: Array<{ label: string; value: string }>;
  chartTitle: string;
  bars: Array<{ label: string; value: number }>;
  notes: string[];
}

export interface MonthReviewItem {
  id: string;
  label: string;
  tone: string;
  bg?: string;
  surfaceBg?: string;
  icon: string;
  eyebrow: string;
  title: string;
  desc: string;
  value: string;
  insight: string;
  chips: string[];
  records?: string[];
}

export interface MonthProfile {
  recordDays: number;
  streak: string | number;
  energy?: number;
  topMood: Emotion;
  topMoodDesc?: string;
  summary?: string;
  checkedDays?: number[];
}

export interface RewardStage {
  days: number;
  stage: string;
  title: string;
  desc: string;
  tone: string;
  image: string;
  prize?: string;
}

export type IconTypeProps = { type?: string };

export type LegacyComponent<P = Record<string, LegacyAny>> = ComponentType<P>;

export type LegacyVoidHandler = () => void;

export type LegacyChildrenProps = { children?: ReactNode };
