import type { LegacyAppNamespace } from '../../types/legacy-app';
import type { LifeInsightIconComponent } from '../../types/legacy-components';

export function registerLifeInsightSheet(APP: LegacyAppNamespace & { LifeInsightIcon: LifeInsightIconComponent }) {
  const LifeInsightIcon = APP.LifeInsightIcon;

  function LifeInsightSheet({
    item,
    onClose,
  }: {
    item: import('../../types/legacy-runtime').LifeInsightItem;
    onClose: () => void;
  }) {
    const Component1526 = `button`;
    const Component1527 = `div`;
    const Component1528 = `i`;
    const Component1529 = `div`;
    const Component1530 = `button`;
    const Component1531 = `span`;
    const Component1532 = `h2`;
    const Component1533 = `p`;
    const Component1534 = `header`;
    const Component1535 = `strong`;
    const Component1536 = `span`;
    const Component1537 = `article`;
    const Component1538 = `div`;
    const Component1539 = `span`;
    const Component1540 = `strong`;
    const Component1541 = `em`;
    const Component1542 = `div`;
    const Component1543 = `b`;
    const Component1544 = `i`;
    const Component1545 = `article`;
    const Component1546 = `div`;
    const Component1547 = `section`;
    const Component1548 = `span`;
    const Component1549 = `p`;
    const Component1550 = `div`;
    const Component1551 = `section`;
    const Component1552 = `section`;
    const Component1553 = `div`;
    return <Component1553 className={`mc-life-insight-layer`} style={{ '--life-tone': item.tone }}><Component1526 className={`mc-life-insight-backdrop`} type={`button`} aria-label={`关闭生活画像解释`} onClick={onClose} /><Component1552 className={`mc-life-insight-sheet`} aria-label={`${item.label}数据解释`}><Component1527 className={`mc-life-insight-handle`} /><Component1534><Component1529 className={`mc-life-insight-icon`}><LifeInsightIcon type={item.icon} /><Component1528 /></Component1529><Component1530 type={`button`} aria-label={`关闭`} onClick={onClose}>{`×`}</Component1530><Component1531>{`生活画像 · `}{item.label}</Component1531><Component1532>{item.detailTitle}</Component1532><Component1533>{item.detail}</Component1533></Component1534><Component1538 className={`mc-life-insight-stats`}>{item.stats.map((stat) => <Component1537 key={stat.label}><Component1535>{stat.value}</Component1535><Component1536>{stat.label}</Component1536></Component1537>)}</Component1538><Component1547 className={`mc-life-insight-block`}><Component1539>{item.chartTitle}</Component1539><Component1546 className={`mc-life-insight-bars`}>{item.bars.map((bar) => <Component1545 key={bar.label}><Component1542><Component1540>{bar.label}</Component1540><Component1541>{bar.value}{`%`}</Component1541></Component1542><Component1544><Component1543 style={{ width: `${bar.value}%` }} /></Component1544></Component1545>)}</Component1546></Component1547><Component1551 className={`mc-life-insight-block`}><Component1548>{`读数结论`}</Component1548><Component1550 className={`mc-life-insight-notes`}>{item.notes.map((note) => <Component1549 key={note}>{note}</Component1549>)}</Component1550></Component1551></Component1552></Component1553>;
  }
  return { LifeInsightSheet };
}
