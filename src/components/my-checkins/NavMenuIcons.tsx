import type { LegacyAppNamespace } from '../../types/legacy-app';
import type { CitySearchIconComponent } from '../../types/legacy-components';

export function registerChevronBackIcon(_APP: LegacyAppNamespace) {
  function ChevronBackIcon() {
    const Component1686 = `path`;
    const Component1687 = `svg`;
    return <Component1687 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1686 d={`M15.5 4.5 8 12l7.5 7.5`} /></Component1687>;
  }
  return { ChevronBackIcon };
}

export function registerNavMenuIcons(_APP: LegacyAppNamespace) {
  function PrivacySettingsIcon() {
    const Component1688 = `path`;
    const Component1689 = `path`;
    const Component1690 = `svg`;
    return <Component1690 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1688 d={`M12 3.8 18.2 6v5.1c0 4.1-2.4 7.2-6.2 9-3.8-1.8-6.2-4.9-6.2-9V6L12 3.8Z`} /><Component1689 d={`M9.6 12.1 11.3 14l3.3-4`} /></Component1690>;
  }

  function PlaceManageIcon() {
    const Component1691 = `path`;
    const Component1692 = `circle`;
    const Component1693 = `svg`;
    return <Component1693 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1691 d={`M12 20s5.6-4.8 5.6-9.9A5.6 5.6 0 0 0 6.4 10.1C6.4 15.2 12 20 12 20Z`} /><Component1692 cx={`12`} cy={`10.4`} r={`2`} /></Component1693>;
  }

  function FilterLinesIcon() {
    const Component1694 = `path`;
    const Component1695 = `svg`;
    return <Component1695 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1694 d={`M5 7h14M8 12h8M10.5 17h3`} /></Component1695>;
  }

  return { PrivacySettingsIcon, PlaceManageIcon, FilterLinesIcon };
}
