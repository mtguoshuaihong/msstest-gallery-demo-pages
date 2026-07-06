import type { LegacyAppNamespace } from '../../types/legacy-app';
import type { MonthReplayPanelProps } from '../../types/legacy-components';
import type { CheckinRecord, LegacyCssVars } from '../../types/legacy-runtime';

export function registerMonthReplayPanel(APP: LegacyAppNamespace) {
  const resolveReviewBackground = APP.resolveReviewBackground as (item: MonthReplayPanelProps['item']) => string;
  const resolveRecordCover = APP.resolveRecordCover as (record: CheckinRecord) => string;

  function MonthReplayPanel({
    month,
    item,
    records,
    onClose,
    onOpenMap,
    onOpenRecord,
  }: MonthReplayPanelProps) {
    let related = (item.records || []).map((id) => records.find((rec) => rec.id === id)).filter(Boolean) as CheckinRecord[];
    const Component1554 = `button`;
    const Component1555 = `div`;
    const Component1556 = `img`;
    const Component1557 = `i`;
    const Component1558 = `div`;
    const Component1559 = `button`;
    const Component1560 = `span`;
    const Component1561 = `h2`;
    const Component1562 = `p`;
    const Component1563 = `header`;
    const Component1564 = `strong`;
    const Component1565 = `span`;
    const Component1566 = `article`;
    const Component1567 = `strong`;
    const Component1568 = `span`;
    const Component1569 = `article`;
    const Component1570 = `div`;
    const Component1571 = `span`;
    const Component1572 = `p`;
    const Component1573 = `i`;
    const Component1574 = `div`;
    const Component1575 = `section`;
    const Component1576 = `span`;
    const Component1577 = `img`;
    const Component1578 = `strong`;
    const Component1579 = `p`;
    const Component1580 = `div`;
    const Component1581 = `em`;
    const Component1582 = `button`;
    const Component1583 = `div`;
    const Component1584 = `section`;
    const Component1585 = `button`;
    const Component1586 = `button`;
    const Component1587 = `footer`;
    const Component1588 = `section`;
    const Component1589 = `div`;
    const sheetStyle: LegacyCssVars = {
      '--review-tone': item.tone,
      '--review-bg': resolveReviewBackground(item),
    };
    return <Component1589 className={`mc-month-review-layer`}><Component1554 className={`mc-month-review-backdrop`} type={`button`} aria-label={`关闭本月回看`} onClick={onClose} /><Component1588 className={`mc-month-review-sheet`} style={sheetStyle} aria-label={`${month}${item.label}回看`}><Component1555 className={`mc-month-review-handle`} /><Component1563><Component1558 className={`mc-month-review-icon`}><Component1556 src={item.icon} alt={``} /><Component1557 /></Component1558><Component1559 type={`button`} aria-label={`关闭`} onClick={onClose}>{`×`}</Component1559><Component1560>{`本月回看 · `}{month}{` · `}{item.eyebrow}</Component1560><Component1561>{item.title}</Component1561><Component1562>{item.desc}</Component1562></Component1563><Component1570 className={`mc-month-review-stats`}><Component1566><Component1564>{item.value}</Component1564><Component1565>{item.label}</Component1565></Component1566><Component1569><Component1567>{item.chips[0]}</Component1567><Component1568>{`代表线索`}</Component1568></Component1569></Component1570><Component1575 className={`mc-month-review-block`}><Component1571>{`回看摘要`}</Component1571><Component1572>{item.insight}</Component1572><Component1574 className={`mc-month-review-chips`}>{item.chips.map((chip) => <Component1573 key={chip}>{chip}</Component1573>)}</Component1574></Component1575><Component1584 className={`mc-month-review-block`}><Component1576>{`相关足迹`}</Component1576><Component1583 className={`mc-month-review-records`}>{related.map((rec) => <Component1582 type={`button`} onClick={() => onOpenRecord?.(rec)} key={rec.id}><Component1577 src={resolveRecordCover(rec)} alt={``} /><Component1580><Component1578>{rec.title}</Component1578><Component1579>{rec.geo?.name || rec.city}</Component1579></Component1580><Component1581>{rec.date}</Component1581></Component1582>)}</Component1583></Component1584><Component1587><Component1585 type={`button`} onClick={onOpenMap}>{`地图`}</Component1585><Component1586 type={`button`} onClick={onClose}>{`收起`}</Component1586></Component1587></Component1588></Component1589>;
  }
  return { MonthReplayPanel };
}
