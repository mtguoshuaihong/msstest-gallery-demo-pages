import type { LegacyAppNamespace } from '../../types/legacy-app';
import type { IconTypeProps } from '../../types/legacy-runtime';

export function registerLifeInsightIcon(APP: LegacyAppNamespace) {
  function LifeInsightIcon({ type: iconType }: IconTypeProps) {
    if (iconType === `time`) {
      const Component1662 = `circle`;
      const Component1663 = `path`;
      const Component1664 = `path`;
      const Component1665 = `svg`;
      return <Component1665 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1662 cx={`12`} cy={`12`} r={`8.2`} /><Component1663 d={`M12 7.3v5.1l3.4 2`} /><Component1664 d={`M5.2 5.4 3.6 7.1M18.8 5.4l1.6 1.7`} /></Component1665>;
    }
    if (iconType === `radius`) {
      const Component1666 = `circle`;
      const Component1667 = `circle`;
      const Component1668 = `path`;
      const Component1669 = `svg`;
      return <Component1669 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1666 cx={`12`} cy={`12`} r={`2.6`} /><Component1667 cx={`12`} cy={`12`} r={`7.2`} /><Component1668 d={`M12 2.7v2.1M12 19.2v2.1M2.7 12h2.1M19.2 12h2.1`} /></Component1669>;
    }
    const Component1670 = `path`;
    const Component1671 = `path`;
    const Component1672 = `svg`;
    return <Component1672 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1670 d={`M12 20s6.1-5.2 6.1-10.6A6.1 6.1 0 0 0 5.9 9.4C5.9 14.8 12 20 12 20Z`} /><Component1671 d={`M9 10.6h.1M15 10.6h.1M9.4 14.3c1.7 1.2 3.5 1.2 5.2 0`} /></Component1672>;
  }
  return { LifeInsightIcon };
}
