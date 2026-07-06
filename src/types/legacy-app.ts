import type { ComponentType, ReactNode } from 'react';
import type { Emotion, LbsData, LbsFlowState, StatusTone } from './index';
import type {
  CheckinFilterSheetProps,
  CheckinRewardOverlayProps,
  CheckinTimelineListProps,
  CitySearchIconComponent,
  FeatureTypeIconComponent,
  LifeInsightIconComponent,
  LifeInsightSheetProps,
  MonthReplayPanelProps,
  MoodFilterBarProps,
  MyCheckinsPageProps,
} from './legacy-components';
import type { LegacyAny, NavigateFn } from './legacy-runtime';

/** 打卡 Demo 全局运行时命名空间（legacy 反解挂载点） */
export interface LegacyAppNamespace {
  v: typeof import('react');
  b: typeof import('react-dom/client');
  V: typeof import('react');
  Fragment: typeof import('react').Fragment;

  Sn: ComponentType<{ children?: ReactNode }>;
  Cn: ComponentType<{ children?: ReactNode }>;
  Mt: ComponentType<{ children?: ReactNode; location?: unknown }>;
  At: ComponentType<{ path?: string; element?: ReactNode }>;

  it: () => NavigateFn;
  tt: () => { pathname: string; search: string; key?: string; state?: Record<string, unknown> };
  ot: () => Record<string, string | undefined>;

  // 数据
  B: Record<string, Emotion>;
  U: Record<string, string>;
  cr: Array<{ id: string; label: string; route: string; disabled?: boolean }>;
  Tr: unknown[];
  Kn: Record<string, unknown>;
  Jn: Record<string, string>;

  // 布局
  BottomNav: ComponentType<unknown>;
  TabPageShell: ComponentType<unknown>;
  PublisherOverlay: ComponentType<unknown>;
  StatusBar: ComponentType<{ hidden?: boolean; tone?: StatusTone }>;
  SurfaceLayer: ComponentType<{ surface?: LbsFlowState | null }>;
  ScrollRestoration: ComponentType<{ storageKey: string }>;
  findScrollContainer: (root: HTMLElement | null) => HTMLElement | null;

  // 页面
  HomePage: ComponentType<{ onOpenLBS?: (payload?: unknown) => void; onStatusToneChange?: (tone: StatusTone) => void }>;
  MinePage: ComponentType<{
    onOpenLBS?: (payload?: unknown) => void;
    onStatusToneChange?: (tone: StatusTone) => void;
    todayMood?: Emotion;
    todayMoodAt?: number;
    onQuickMoodCheckin?: (emotion: Emotion) => void;
  }>;
  PoiDetailPage: ComponentType<{ onStatusToneChange?: (tone: StatusTone) => void }>;
  CheckinPage: ComponentType<unknown>;
  CheckinSuccessPage: ComponentType<unknown>;
  LbsCheckinPage: ComponentType<unknown>;
  LbsSuccessPage: ComponentType<{ data?: LbsData; scene?: string; onClose?: () => void }>;
  MyCheckinsPage: ComponentType<MyCheckinsPageProps>;
  CheckinMapPage: ComponentType<{ onOpenLBS?: (payload?: unknown) => void }>;
  EmotionHeatmapPage: ComponentType<unknown>;
  EmotionFootprintPage: ComponentType<unknown>;
  CheckinDetailPage: ComponentType<{ onStatusToneChange?: (tone: StatusTone) => void }>;
  NoteDetailPage: ComponentType<unknown>;
  NotePublishPage: ComponentType<unknown>;
  ReviewDetailPage: ComponentType<unknown>;
  FoodChannelPage: ComponentType<unknown>;
  DealDetailPage: ComponentType<unknown>;
  SceneSelectPage: ComponentType<unknown>;
  FootprintCameraPage: ComponentType<unknown>;
  FootprintPrivacyPage: ComponentType<unknown>;
  RouteSharePage: ComponentType<unknown>;
  NearbyResonancePage: ComponentType<unknown>;
  InitPage: ComponentType<unknown>;
  PlaceLibraryPage: ComponentType<unknown>;
  MyPlaceMapPage: ComponentType<unknown>;
  CheckinRoutePage: ComponentType<unknown>;
  FootprintStatsPage: ComponentType<unknown>;
  AppShell: ComponentType<unknown>;

  // 我的打卡子组件
  MoodFilterBar: ComponentType<MoodFilterBarProps>;
  CheckinTimelineList: ComponentType<CheckinTimelineListProps>;
  CitySearchIcon: CitySearchIconComponent;
  LifeInsightSheet: ComponentType<LifeInsightSheetProps>;
  MonthReplayPanel: ComponentType<MonthReplayPanelProps>;
  CheckinRewardOverlay: ComponentType<CheckinRewardOverlayProps>;
  CheckinFilterSheet: ComponentType<CheckinFilterSheetProps>;
  LifeInsightIcon: LifeInsightIconComponent;
  FeatureTypeIcon: FeatureTypeIconComponent;
  ChevronBackIcon: ComponentType;
  FilterLinesIcon: ComponentType;
  PrivacySettingsIcon: ComponentType;
  PlaceManageIcon: ComponentType;
  buildCalendarDays: (month: string, profile: LegacyAny) => LegacyAny[];
  resolveTimelineYear: (record: LegacyAny, index: number) => string;
  resolveRecordCover: (record: LegacyAny) => string;
  resolveReviewBackground: (item: LegacyAny) => string;

  // ECharts / 图表
  AR: (dom: HTMLElement, theme: unknown, opts: { renderer?: string }) => { setOption: (o: unknown) => void; resize: () => void; dispose: () => void };
  jR: (dom: HTMLElement) => unknown;
  qW: (e: unknown) => unknown;
  cK: (e: unknown, t: unknown) => unknown;

  [key: string]: unknown;
}

declare global {
  // eslint-disable-next-line no-var
  var __APP__: LegacyAppNamespace;
}

export {};
