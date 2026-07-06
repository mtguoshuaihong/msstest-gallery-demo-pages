import type { LegacyAppNamespace } from '../../types/legacy-app';
import type {
  CheckinFilterSheetProps,
  CheckinRewardOverlayProps,
  LifeInsightSheetProps,
  MonthReplayPanelProps,
} from '../../types/legacy-components';
import type { IconTypeProps, LegacyCssVars } from '../../types/legacy-runtime';

export function registerCheckinFilterSheet(APP: LegacyAppNamespace) {
  const v = APP.v;
  const CitySearchIcon = APP.CitySearchIcon;
  const ah = APP.ah as Array<{ id: string; label: string }>;
  const oh = APP.oh as string[];
  const rh = APP.rh as string;

  function CheckinFilterSheet({
    selectedCities: e,
    selectedFootprintTypes: t,
    selectedYear: n,
    yearOptions: r,
    onCityToggle: i,
    onFootprintTypeToggle: a,
    onYearChange: o,
    onClear: s,
    onClose: c,
  }: CheckinFilterSheetProps) {
    let [l, u] = (0, v.useState)(``);
    let d = l.trim().toLowerCase();
    let f = oh.filter((city) => city.toLowerCase().includes(d));
    const Component1639 = `button`;
    const Component1640 = `div`;
    const Component1641 = `button`;
    const Component1642 = `strong`;
    const Component1643 = `button`;
    const Component1644 = `header`;
    const Component1645 = `span`;
    const Component1646 = `button`;
    const Component1647 = `div`;
    const Component1648 = `div`;
    const Component1649 = `span`;
    const Component1650 = `button`;
    const Component1651 = `button`;
    const Component1652 = `div`;
    const Component1653 = `div`;
    const Component1654 = `span`;
    const Component1655 = `input`;
    const Component1656 = `label`;
    const Component1657 = `button`;
    const Component1658 = `div`;
    const Component1659 = `div`;
    const Component1660 = `section`;
    const Component1661 = `div`;
    return <Component1661 className={`fp-filter-sheet-layer`}><Component1639 className={`fp-filter-sheet-backdrop`} type={`button`} aria-label={`关闭筛选`} onClick={c} /><Component1660 className={`fp-filter-sheet`} aria-label={`打卡筛选`}><Component1640 className={`fp-filter-sheet-handle`} /><Component1644><Component1641 type={`button`} onClick={s}>{`重置`}</Component1641><Component1642>{`筛选打卡`}</Component1642><Component1643 type={`button`} onClick={c}>{`完成`}</Component1643></Component1644><Component1648 className={`fp-filter-section`}><Component1645>{`行为类型`}</Component1645><Component1647 className={`fp-filter-chip-grid`}>{ah.map((item) => <Component1646 className={t.includes(item.id) ? `active` : ``} type={`button`} onClick={() => a(item.id)} key={item.id}>{item.label}</Component1646>)}</Component1647></Component1648><Component1653 className={`fp-filter-section`}><Component1649>{`时间`}</Component1649><Component1652 className={`fp-filter-chip-grid is-year`}><Component1650 className={n === rh ? `active` : ``} type={`button`} onClick={() => o(rh)}>{`全部日期`}</Component1650>{r.map((year) => <Component1651 className={n === year ? `active` : ``} type={`button`} onClick={() => o(year)} key={year}>{year}{`年`}</Component1651>)}</Component1652></Component1653><Component1659 className={`fp-filter-section`}><Component1654>{`城市`}</Component1654><Component1656 className={`fp-city-search`}><CitySearchIcon /><Component1655 value={l} placeholder={`搜索城市`} onChange={(ev) => u(ev.target.value)} /></Component1656><Component1658 className={`fp-filter-chip-grid is-city`}>{f.map((city) => <Component1657 className={e.includes(city) ? `active` : ``} type={`button`} onClick={() => i(city)} key={city}>{city}</Component1657>)}</Component1658></Component1659></Component1660></Component1661>;
  }
  return { CheckinFilterSheet };
}
