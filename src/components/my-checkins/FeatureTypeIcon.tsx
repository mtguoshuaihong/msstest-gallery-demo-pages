import type { LegacyAppNamespace } from '../../types/legacy-app';
import type { IconTypeProps } from '../../types/legacy-runtime';

export function registerFeatureTypeIcon(_APP: LegacyAppNamespace) {
  function FeatureTypeIcon({ type: iconType }: IconTypeProps) {
    if (iconType === `mood`) {
      const Component1673 = `circle`;
      const Component1674 = `path`;
      const Component1675 = `svg`;
      return <Component1675 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1673 cx={`12`} cy={`12`} r={`8.5`} /><Component1674 d={`M8.5 11h.1M15.5 11h.1M8.8 15c2 1.7 4.4 1.7 6.4 0`} /></Component1675>;
    }
    if (iconType === `place`) {
      const Component1676 = `path`;
      const Component1677 = `path`;
      const Component1678 = `svg`;
      return <Component1678 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1676 d={`M5.5 19.5V7.2l4.4-2.1 4.2 2 4.4-2.1v12.3l-4.4 2.1-4.2-2-4.4 2.1Z`} /><Component1677 d={`M9.9 5.1v12.3M14.1 7.1v12.3`} /></Component1678>;
    }
    if (iconType === `medal`) {
      const Component1679 = `path`;
      const Component1680 = `circle`;
      const Component1681 = `path`;
      const Component1682 = `svg`;
      return <Component1682 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1679 d={`M8.4 3.8h7.2l1.8 5.7L12 13.2 6.6 9.5l1.8-5.7Z`} /><Component1680 cx={`12`} cy={`16`} r={`4.4`} /><Component1681 d={`m10.4 16 1.1 1.1 2.2-2.5`} /></Component1682>;
    }
    const Component1683 = `path`;
    const Component1684 = `circle`;
    const Component1685 = `svg`;
    return <Component1685 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1683 d={`M12 21s6.4-5.4 6.4-11.1A6.4 6.4 0 0 0 5.6 9.9C5.6 15.6 12 21 12 21Z`} /><Component1684 cx={`12`} cy={`10`} r={`2.3`} /></Component1685>;
  }
  return { FeatureTypeIcon };
}
