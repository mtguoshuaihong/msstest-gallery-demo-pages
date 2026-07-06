import type { ComponentType } from 'react';
import type {
  CheckinRecord,
  IconTypeProps,
  LegacyAny,
  LifeInsightItem,
  MonthProfile,
  MonthReviewItem,
  RewardStage,
} from './legacy-runtime';

export interface MyCheckinsPageProps {
  onOpenLBS?: (payload?: LegacyAny) => void;
}

export interface LifeInsightSheetProps {
  item: LifeInsightItem;
  onClose: () => void;
}

export interface MonthReplayPanelProps {
  month: string;
  item: MonthReviewItem;
  records: CheckinRecord[];
  onClose: () => void;
  onOpenMap?: () => void;
  onOpenRecord?: (record: CheckinRecord) => void;
}

export interface CheckinRewardOverlayProps {
  profile: MonthProfile;
  onClose: () => void;
  onOpenLBS?: (payload?: LegacyAny) => void;
}

export interface CheckinFilterSheetProps {
  selectedCities: string[];
  selectedFootprintTypes: string[];
  selectedYear: string;
  yearOptions: string[];
  onCityToggle: (city: string) => void;
  onFootprintTypeToggle: (id: string) => void;
  onYearChange: (year: string) => void;
  onClear: () => void;
  onClose: () => void;
}

export interface CheckinTimelineListProps {
  records: CheckinRecord[];
  variant?: string;
  onSupplementLocation?: (record: CheckinRecord) => void;
  onSupplementMood?: (record: CheckinRecord) => void;
  onOpenRecord?: (record: CheckinRecord) => void;
  onOpenItem?: (item: LegacyAny, record: CheckinRecord) => void;
}

export interface MoodFilterBarProps {
  activeMoodId: string;
  activeFilterCount?: number;
  onMoodChange: (id: string) => void;
  onFilterOpen: () => void;
  className?: string;
}

export type LifeInsightIconComponent = ComponentType<IconTypeProps>;
export type FeatureTypeIconComponent = ComponentType<IconTypeProps>;
export type CitySearchIconComponent = ComponentType;
export type RewardStageList = RewardStage[];
