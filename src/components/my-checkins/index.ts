import type { LegacyAppNamespace } from '../../types/legacy-app';
import { registerMyCheckinsHelpers } from './helpers';
import { registerLifeInsightIcon } from './LifeInsightIcon';
import { registerFeatureTypeIcon } from './FeatureTypeIcon';
import { registerChevronBackIcon, registerNavMenuIcons } from './NavMenuIcons';
import { registerLifeInsightSheet } from './LifeInsightSheet';
import { registerMonthReplayPanel } from './MonthReplayPanel';
import { registerCheckinRewardOverlay } from './CheckinRewardOverlay';
import { registerCheckinFilterSheet } from './CheckinFilterSheet';

export function registerMyCheckinsComponents(APP: LegacyAppNamespace) {
  const helpers = registerMyCheckinsHelpers(APP);
  const { LifeInsightIcon } = registerLifeInsightIcon(APP);
  const { FeatureTypeIcon } = registerFeatureTypeIcon(APP);
  const { ChevronBackIcon } = registerChevronBackIcon(APP);
  const { PrivacySettingsIcon, PlaceManageIcon, FilterLinesIcon } = registerNavMenuIcons(APP);
  const { LifeInsightSheet } = registerLifeInsightSheet({ ...APP, LifeInsightIcon });
  const { MonthReplayPanel } = registerMonthReplayPanel({ ...APP, ...helpers });
  const { CheckinRewardOverlay } = registerCheckinRewardOverlay(APP);
  const { CheckinFilterSheet } = registerCheckinFilterSheet(APP);

  APP.LifeInsightIcon = LifeInsightIcon;
  APP.FeatureTypeIcon = FeatureTypeIcon;
  APP.ChevronBackIcon = ChevronBackIcon;
  APP.FilterLinesIcon = FilterLinesIcon;
  APP.PrivacySettingsIcon = PrivacySettingsIcon;
  APP.PlaceManageIcon = PlaceManageIcon;
  APP.LifeInsightSheet = LifeInsightSheet;
  APP.MonthReplayPanel = MonthReplayPanel;
  APP.CheckinRewardOverlay = CheckinRewardOverlay;
  APP.CheckinFilterSheet = CheckinFilterSheet;
  APP.buildCalendarDays = helpers.buildCalendarDays;
  APP.resolveTimelineYear = helpers.resolveTimelineYear;
  APP.resolveRecordCover = helpers.resolveRecordCover;
  APP.resolveReviewBackground = helpers.resolveReviewBackground;

  return {
    ...helpers,
    LifeInsightIcon,
    FeatureTypeIcon,
    ChevronBackIcon,
    FilterLinesIcon,
    PrivacySettingsIcon,
    PlaceManageIcon,
    LifeInsightSheet,
    MonthReplayPanel,
    CheckinRewardOverlay,
    CheckinFilterSheet,
  };
}
