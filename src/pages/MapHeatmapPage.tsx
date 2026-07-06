// MapHeatmapPage
import type { LegacyAppNamespace } from '../types/legacy-app';
import type { LegacyAny } from '../types/legacy-runtime';

export default function registerMapHeatmapPage(APP: LegacyAppNamespace) {
  const $r = APP.$r;
  const A = APP.A;
  const D = APP.D;
  const M = APP.M;
  const N = APP.N;
  const O = APP.O;
  const a = APP.a;
  const b = APP.b;
  const c = APP.c;
  const d = APP.d;
  const e = APP.e;
  const f = APP.f;
  const h = APP.h;
  const i = APP.i;
  const j = APP.j;
  const k = APP.k;
  const l = APP.l;
  const m = APP.m;
  const n = APP.n;
  const o = APP.o;
  const p = APP.p;
  const r = APP.r;
  const s = APP.s;
  const t = APP.t;
  const u = APP.u;
  const x = APP.x;
  const y = APP.y;
  const E = APP.E;
  const H = APP.H;
  const S = APP.S;
  const w = APP.w;
  const B = APP.B;
  const AR = APP.AR;
  const AW = APP.AW;
  const BW = APP.BW;
  const Cm = APP.Cm;
  const DW = APP.DW;
  const Dd = APP.Dd;
  const EW = APP.EW;
  const Em = APP.Em;
  const GR = APP.GR;
  const GW = APP.GW;
  const HW = APP.HW;
  const Hm = APP.Hm;
  const Hr = APP.Hr;
  const IW = APP.IW;
  const Km = APP.Km;
  const LW = APP.LW;
  const NW = APP.NW;
  const OW = APP.OW;
  const Om = APP.Om;
  const Or = APP.Or;
  const PI = APP.PI;
  const Qp = APP.Qp;
  const Qr = APP.Qr;
  const RW = APP.RW;
  const Sm = APP.Sm;
  const TW = APP.TW;
  const VW = APP.VW;
  const Vm = APP.Vm;
  const WH = APP.WH;
  const WW = APP.WW;
  const Wr = APP.Wr;
  const XR = APP.XR;
  const _Component68 = APP._Component68;
  const CheckinTimelineList = APP.CheckinTimelineList;
  const bg = APP.bg;
  const bm = APP.bm;
  const cx = APP.cx;
  const cy = APP.cy;
  const ef = APP.ef;
  const eh = APP.eh;
  const fp = APP.fp;
  const id = APP.id;
  const is = APP.is;
  const it = APP.it;
  const js = APP.js;
  const kH = APP.kH;
  const kW = APP.kW;
  const mW = APP.mW;
  const my = APP.my;
  const oH = APP.oH;
  const px = APP.px;
  const sH = APP.sH;
  const sh = APP.sh;
  const ti = APP.ti;
  const ui = APP.ui;
  const v = APP.v;
  const wW = APP.wW;
  const wm = APP.wm;
  const xm = APP.xm;
  const ym = APP.ym;
  const zW = APP.zW;
  function qW(e) {
    let t = e === `global`;
    let n = t ? OW : DW;
    let r = t ? EW : AW;
    let i = t ? GW : WW;
    let a = r.features.map(e => {
      let n = e.properties?.name || ``;
      let r = i.get(n);
      if (r) {
        return {
          name: n,
          value: r.count,
          count: r.count,
          days: r.days,
          places: r.cities?.join(`、`) || r.tag,
          itemStyle: {
            areaColor: r.color,
            borderColor: `rgba(255, 255, 255, 0.86)`,
            borderWidth: 1,
            shadowBlur: t ? 34 : 26,
            shadowColor: r.color
          },
          label: {
            show: r.energy >= 58,
            color: `#fff`,
            fontSize: 10,
            fontWeight: 400
          }
        };
      } else {
        return {
          name: n,
          value: 0
        };
      }
    });
    return {
      backgroundColor: `transparent`,
      tooltip: {
        trigger: `item`,
        borderWidth: 0,
        padding: [8, 10],
        backgroundColor: `rgba(8, 16, 34, 0.88)`,
        textStyle: {
          color: `#fff`,
          fontSize: 11,
          fontWeight: 400
        },
        formatter: e => e.data?.count ? `${e.name}<br/>${e.data.places}<br/>${e.data.days} 天 · ${e.data.count} 次打卡` : ``
      },
      series: [{
        type: `map`,
        map: n,
        nameProperty: `name`,
        roam: false,
        selectedMode: false,
        aspectScale: t ? 0.86 : 0.88,
        layoutCenter: t ? [`50%`, `52%`] : [`50%`, `53%`],
        layoutSize: t ? `124%` : `122%`,
        data: a,
        label: {
          show: false,
          fontWeight: 400
        },
        itemStyle: {
          areaColor: `rgba(28, 50, 94, 0.84)`,
          borderColor: `rgba(128, 194, 255, 0.34)`,
          borderWidth: 0.8,
          shadowBlur: 16,
          shadowColor: `rgba(49, 178, 255, 0.16)`
        },
        emphasis: {
          disabled: true
        }
      }, {
        type: `map`,
        map: n,
        nameProperty: `name`,
        silent: true,
        roam: false,
        selectedMode: false,
        aspectScale: t ? 0.86 : 0.88,
        layoutCenter: t ? [`50%`, `52%`] : [`50%`, `53%`],
        layoutSize: t ? `124%` : `122%`,
        data: a.filter(e => e.count),
        itemStyle: {
          areaColor: `rgba(0, 0, 0, 0)`,
          borderColor: `transparent`
        },
        emphasis: {
          disabled: true
        }
      }]
    };
  }
  function JW() {
    return Object.values(NW.reduce((e, t) => {
      let n = HW[t.province] || t.province;
      let r = e[n] || {
        name: n,
        cities: [],
        count: 0,
        days: 0,
        energy: 0,
        color: t.color
      };
      r.cities.push(t.name);
      r.count += t.count;
      r.days += t.days;
      r.energy = Math.max(r.energy, t.energy);
      r.color = r.energy === t.energy ? t.color : r.color;
      e[n] = r;
      return e;
    }, {}));
  }
  function YW(e) {
    return {
      ...e,
      features: e.features.map(e => {
        let t = XW(e.geometry);
        if (t) {
          return {
            ...e,
            geometry: t
          };
        } else {
          return null;
        }
      }).filter(Boolean)
    };
  }
  function XW(e) {
    if (!e) {
      return null;
    }
    if (e.type === `Polygon`) {
      let t = e.coordinates.filter(ZW);
      if (t.length) {
        return {
          ...e,
          coordinates: t
        };
      } else {
        return null;
      }
    }
    if (e.type === `MultiPolygon`) {
      let t = e.coordinates.map(e => e.filter(ZW)).filter(e => e.length);
      if (t.length) {
        return {
          ...e,
          coordinates: t
        };
      } else {
        return null;
      }
    }
    return e;
  }
  function ZW(e) {
    return e.reduce((e, t) => ({
      minLat: Math.min(e.minLat, t[1]),
      maxLat: Math.max(e.maxLat, t[1])
    }), {
      minLat: Infinity,
      maxLat: -Infinity
    }).maxLat >= kW;
  }
  function QW({
    scope: e = `country`,
    isSheetRaised: t = false,
    onScopeChange: n
  }) {
    let r = it();
    let i = (0, v.useRef)(null);
    let [a, o] = (0, v.useState)(null);
    let [s, c] = (0, v.useState)(null);
    let l = e === `global`;
    let u = l ? IW : NW;
    let d = a === e;
    let f = u.slice(0, d ? 18 : 6);
    let p = l ? BW : VW;
    let m = u.reduce((e, t) => e + t.count, 0);
    let h = u.reduce((e, t) => e + t.days, 0);
    let g = l ? `把世界地图点亮` : `把生活半径烧亮`;
    let _ = l ? `今年已经点亮 5 个国家，中国是你的主场，日本和泰国正在升温。` : `今年已经点亮 8 座城市，上海是你的主场，杭州和广州正在升温。`;
    let y = u[0];
    let b = u[1];
    let x = e => {
      o(null);
      c(null);
      n?.(e);
    };
    (0, v.useEffect)(() => {
      if (!i.current) {
        return;
      }
      let t = AR(i.current, null, {
        renderer: `canvas`
      });
      t.setOption(qW(e));
      let n = new ResizeObserver(() => t.resize());
      n.observe(i.current);
      return () => {
        n.disconnect();
        t.dispose();
      };
    }, [e]);
    const Component1696 = `button`;
    const Component1697 = `button`;
    const Component1698 = `div`;
    const Component1699 = `span`;
    const Component1700 = `strong`;
    const Component1701 = `p`;
    const Component1702 = `div`;
    const Component1703 = `span`;
    const Component1704 = `strong`;
    const Component1705 = `div`;
    const Component1706 = `span`;
    const Component1707 = `strong`;
    const Component1708 = `div`;
    const Component1709 = `span`;
    const Component1710 = `strong`;
    const Component1711 = `div`;
    const Component1712 = `div`;
    const Component1713 = `div`;
    const Component1714 = `div`;
    const Component1715 = `path`;
    const Component1716 = `path`;
    const Component1717 = `path`;
    const Component1718 = `path`;
    const Component1719 = `circle`;
    const Component1720 = `circle`;
    const Component1721 = `circle`;
    const Component1722 = `svg`;
    const Component1723 = `span`;
    const Component1724 = `div`;
    const Component1725 = `div`;
    const Component1726 = `section`;
    const Component1727 = `span`;
    const Component1728 = `strong`;
    const Component1729 = `p`;
    const Component1730 = `article`;
    const Component1731 = `span`;
    const Component1732 = `strong`;
    const Component1733 = `p`;
    const Component1734 = `article`;
    const Component1735 = `section`;
    const Component1736 = `span`;
    const Component1737 = `strong`;
    const Component1738 = `div`;
    const Component1739 = `div`;
    const Component1740 = `strong`;
    const Component1741 = `span`;
    const Component1742 = `div`;
    const Component1743 = `i`;
    const Component1744 = `div`;
    const Component1745 = `p`;
    const Component1746 = `button`;
    const Component1747 = `div`;
    const Component1748 = `section`;
    const Component1749 = `span`;
    const Component1750 = `strong`;
    const Component1751 = `div`;
    const Component1752 = `em`;
    const Component1753 = `div`;
    const Component1754 = `div`;
    const Component1755 = `div`;
    const Component1756 = `strong`;
    const Component1757 = `span`;
    const Component1758 = `i`;
    const Component1759 = `div`;
    const Component1760 = `div`;
    const Component1761 = `span`;
    const Component1762 = `div`;
    const Component1763 = `article`;
    const Component1764 = `div`;
    const Component1765 = `button`;
    const Component1766 = `div`;
    return <Component1766 className={`fp-sub-panel fp-city-panel`}><Component1726 className={`fp-city-hero ${l ? `is-global` : ``}`}>{t && <Component1698 className={`fp-city-scope-toggle`} aria-label={`地图范围`}><Component1696 className={l ? `` : `active`} type={`button`} onClick={() => x(`country`)}>{`国内`}</Component1696><Component1697 className={l ? `active` : ``} type={`button`} onClick={() => x(`global`)}>{`全球`}</Component1697></Component1698>}<Component1702 className={`fp-city-hero-copy`}><Component1699>{l ? `全球点亮图` : `城市点亮图`}</Component1699><Component1700>{g}</Component1700><Component1701>{_}</Component1701></Component1702><Component1712 className={`fp-city-hero-stats`}><Component1705><Component1703>{l ? `点亮国家` : `去过城市`}</Component1703><Component1704>{u.length}</Component1704></Component1705><Component1708><Component1706>{`打卡天数`}</Component1706><Component1707>{h}</Component1707></Component1708><Component1711><Component1709>{`总打卡`}</Component1709><Component1710>{m}</Component1710></Component1711></Component1712><Component1725 className={`fp-city-chart-shell ${l ? `is-global` : ``}`}><Component1713 ref={i} className={`fp-city-chart`} aria-label={l ? `全球点亮图` : `城市点亮图`} /><Component1714 className={`fp-city-scanline`} />{!l && <Component1724 className={`fp-south-sea-inset`} aria-hidden={`true`}><Component1722 viewBox={`0 0 70 48`}><Component1715 className={`sea-shore`} d={`M10 10c9 4 18 5 28 2 6-2 13-1 19 3`} /><Component1716 className={`sea-dash`} d={`M14 30c7-3 12-2 16 2`} /><Component1717 className={`sea-dash`} d={`M35 34c6 3 11 1 15-4`} /><Component1718 className={`sea-dash`} d={`M51 22c4 5 5 10 1 15`} /><Component1719 cx={`22`} cy={`18`} r={`1.6`} /><Component1720 cx={`44`} cy={`20`} r={`1.3`} /><Component1721 cx={`33`} cy={`27`} r={`1.1`} /></Component1722><Component1723>{`南海诸岛`}</Component1723></Component1724>}</Component1725></Component1726><Component1735 className={`fp-city-insight-row`}><Component1730 style={{
          "--city-insight-color": y.color
        }}><Component1727>{l ? `主场国家` : `主场城市`}</Component1727><Component1728>{y.name}</Component1728><Component1729>{y.days}{` 天 · `}{y.count}{` 次`}</Component1729></Component1730><Component1734 style={{
          "--city-insight-color": b.color
        }}><Component1731>{`新近升温`}</Component1731><Component1732>{b.name}</Component1732><Component1733>{b.tag}</Component1733></Component1734></Component1735><Component1748 className={`fp-unlock-section`}><Component1739 className={`fp-city-section-title`}><Component1738><Component1736>{l ? `七大洲进度` : `省份进度`}</Component1736><Component1737>{l ? `国家解锁进度` : `城市解锁进度`}</Component1737></Component1738></Component1739><Component1747 className={`fp-unlock-grid`}>{p.map(e => <Component1746 className={`fp-unlock-card`} type={`button`} style={{
            "--unlock-color": e.color,
            "--unlock-percent": `${e.percent}%`
          }} onClick={() => c(e)} key={e.name}><Component1742 className={`fp-unlock-card-head`}><Component1740>{e.name}</Component1740><Component1741>{e.percent}{`%`}</Component1741></Component1742><Component1744 className={`fp-unlock-bar`}><Component1743 /></Component1744><Component1745>{`已解锁 `}{e.unlocked}{`/`}{e.total}<_Component68 /></Component1745></Component1746>)}</Component1747></Component1748><Component1753 className={`fp-city-section-title`}><Component1751><Component1749>{l ? `已点亮国家` : `已点亮城市`}</Component1749><Component1750>{l ? `国家能量榜` : `城市能量榜`}</Component1750></Component1751><Component1752>{`按今年足迹热度`}</Component1752></Component1753><Component1764 className={`fp-city-grid`}>{f.map(e => <Component1763 className={`fp-city-card`} style={{
          "--city-color": e.color,
          "--city-image": `url(${e.image})`
        }} key={e.name}><Component1754 className={`fp-city-card-rank`}>{String(e.rank).padStart(2, `0`)}</Component1754><Component1755 className={`fp-city-card-image`} /><Component1760 className={`fp-city-card-copy`}><Component1756>{e.name}</Component1756><Component1757>{e.province || e.region}{` · `}{e.tag}</Component1757><Component1759 className={`fp-city-energy`}><Component1758 style={{
                width: `${e.energy}%`
              }} /></Component1759></Component1760><Component1762 className={`fp-city-card-meta`}><Component1761>{e.days}{` 天`}</Component1761></Component1762><_Component68 /></Component1763>)}</Component1764>{!d && u.length > 6 && <Component1765 className={`fp-city-load-more`} type={`button`} onClick={() => o(e)}>{`加载更多`}<Om /></Component1765>}{s && <$W group={s} isGlobal={l} onClose={() => c(null)} onOpenRecord={e => r(`/checkin-detail/${e.detailTargetId || e.id}`)} onOpenItem={(e, t) => r(e.route || `/checkin-detail/${t.id}`)} />}</Component1766>;
  }
  function $W({
    group: e,
    isGlobal: t,
    onClose: n,
    onOpenRecord: r,
    onOpenItem: i
  }) {
    let [a, o] = (0, v.useState)(null);
    let s = e.items.filter(e => e.done);
    let c = e.items.filter(e => !e.done);
    let l = (0, v.useMemo)(() => a ? tG(a, e, t) : [], [a, e, t]);
    const Component1772 = `div`;
    let u = (n, r) => <Component1772 className={`fp-unlock-detail-grid`}>{n.map(n => {
        let i = aG(n, e, t);
        let a = r ? `已点亮 ${n.count} 个地点` : `待点亮`;
        const Component1767 = `span`;
        const Component1768 = `strong`;
        const Component1769 = `em`;
        const Component1770 = `span`;
        const Component1771 = `button`;
        return <Component1771 type={`button`} className={r ? `is-done` : `is-locked`} disabled={!r} onClick={() => r && o(n)} key={n.name}><Component1767 className={`fp-unlock-thumb ${i.type === `flag` ? `is-flag` : `is-image`}`} style={i.type === `image` ? {
            "--unlock-image": `url(${i.value})`
          } : undefined} aria-hidden={`true`}>{i.type === `flag` ? i.value : null}</Component1767><Component1770 className={`fp-unlock-copy`}><Component1768>{n.name}</Component1768><Component1769>{a}</Component1769></Component1770>{r && <_Component68 />}</Component1771>;
      })}</Component1772>;
    const Component1773 = `button`;
    const Component1774 = `div`;
    const Component1775 = `span`;
    const Component1776 = `strong`;
    const Component1777 = `div`;
    const Component1778 = `button`;
    const Component1779 = `header`;
    const Component1780 = `span`;
    const Component1781 = `strong`;
    const Component1782 = `div`;
    const Component1783 = `i`;
    const Component1784 = `div`;
    const Component1785 = `h3`;
    const Component1786 = `div`;
    const Component1787 = `h3`;
    const Component1788 = `div`;
    const Component1789 = `section`;
    const Component1790 = `div`;
    return <Component1790 className={`fp-unlock-layer`}><Component1773 className={`fp-unlock-backdrop`} type={`button`} aria-label={`关闭解锁明细`} onClick={n} /><Component1789 className={`fp-unlock-sheet`} aria-label={`解锁明细`}><Component1774 className={`fp-unlock-sheet-handle`} /><Component1779><Component1777><Component1775>{t ? `大洲明细` : `省份明细`}</Component1775><Component1776>{e.name}</Component1776></Component1777><Component1778 type={`button`} onClick={n}>{`完成`}</Component1778></Component1779><Component1784 className={`fp-unlock-sheet-progress`} style={{
          "--unlock-color": e.color,
          "--unlock-percent": `${e.percent}%`
        }}><Component1782><Component1780>{`解锁进度`}</Component1780><Component1781>{e.unlocked}{`/`}{e.total}</Component1781></Component1782><Component1783 /></Component1784>{s.length > 0 && <Component1786 className={`fp-unlock-detail-section`}><Component1785>{`已点亮`}</Component1785>{u(s, true)}</Component1786>}{c.length > 0 && <Component1788 className={`fp-unlock-detail-section`}><Component1787>{`未点亮`}</Component1787>{u(c, false)}</Component1788>}</Component1789>{a && <_Component79 group={e} isGlobal={t} item={a} records={l} onBack={() => o(null)} onOpenRecord={r} onOpenItem={i} />}</Component1790>;
  }
  function _Component79({
    group: e,
    isGlobal: t,
    item: n,
    records: r,
    onBack: i,
    onOpenRecord: a,
    onOpenItem: o
  }) {
    const Component1791 = `div`;
    const Component1792 = `button`;
    const Component1793 = `span`;
    const Component1794 = `strong`;
    const Component1795 = `p`;
    const Component1796 = `div`;
    const Component1797 = `header`;
    const Component1798 = `div`;
    const Component1799 = `section`;
    return <Component1799 className={`fp-place-record-sheet`} aria-label={`${n.name}打卡记录`}><Component1791 className={`fp-unlock-sheet-handle`} /><Component1797><Component1792 type={`button`} onClick={i}>{`返回`}</Component1792><Component1796><Component1793>{t ? `国家打卡记录` : `城市打卡记录`}</Component1793><Component1794>{n.name}</Component1794><Component1795>{e.name}{` · 已点亮 `}{n.count}{` 个地点`}</Component1795></Component1796></Component1797><Component1798 className={`fp-place-record-timeline`}><CheckinTimelineList records={r} variant={`compact`} onSupplementLocation={() => {}} onSupplementMood={() => {}} onOpenRecord={a} onOpenItem={o} /></Component1798></Component1799>;
  }
  function tG(e, t, n) {
    let r = Km.filter(r => n ? (r.country || `中国`) === e.name : r.city === e.name || r.geo?.meta?.includes(e.name) ? true : t.name === `上海` ? r.city === `上海` && r.geo?.meta?.includes(e.name) : false);
    if (r.length > 0) {
      return r.map(e => ({
        ...e,
        clusterKey: undefined
      }));
    } else {
      return nG(e, t, n);
    }
  }
  function nG(e, t, n) {
    let r = Math.max(3, Math.min(e.count || 3, 36));
    let i = rG(`${t.name}-${e.name}`);
    let a = Km;
    return Array.from({
      length: r
    }, (r, o) => {
      let s = a[(i + o) % a.length];
      let c = Math.max(1, 30 - o % 25);
      let l = String(10 + (i + o * 3) % 12).padStart(2, `0`);
      let u = String((i + o * 11) % 60).padStart(2, `0`);
      return {
        ...s,
        id: `unlock-${iG(e.name)}-${o}-${s.id}`,
        detailTargetId: s.id,
        city: e.name,
        country: n ? e.name : `中国`,
        date: `4月${c}日`,
        weekday: [`周一`, `周二`, `周三`, `周四`, `周五`, `周六`, `周日`][(i + o) % 7],
        time: `${l}:${u}`,
        title: `${e.name} · ${s.title}`,
        summary: `${t.name}里被点亮的一次生活记录。`,
        geo: {
          ...s.geo,
          name: e.name,
          meta: n ? `${e.name} · 已点亮地点` : `${t.name} · ${e.name}`
        },
        linkedItems: (s.linkedItems || []).map(t => ({
          ...t,
          id: `unlock-${iG(e.name)}-${o}-${t.id}`
        })),
        clusterKey: undefined
      };
    });
  }
  function rG(e) {
    return Array.from(e).reduce((e, t, n) => e + t.charCodeAt(0) * (n + 3), 0);
  }
  function iG(e) {
    return encodeURIComponent(e).replace(/%/g, ``).toLowerCase();
  }
  function aG(e, t, n) {
    if (n) {
      return {
        type: `flag`,
        value: RW[e.name] || `🏳️`
      };
    } else {
      return {
        type: `image`,
        value: LW.get(e.name) || zW[e.name] || LW.get(t.name) || `https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?w=160&h=160&fit=crop&auto=format`
      };
    }
  }
  var oG = `https://webapi.amap.com/loader.js`;
  var sG;
  var cG;
  function lG() {
    return {
      key: `ef64da9ba26e9bbccc8f13e7b65c1940`,
      securityJsCode: ``
    };
  }
  function uG() {
    return !!lG().key;
  }
  async function dG() {
    let {
      key: e,
      securityJsCode: t
    } = lG();
    if (!e) {
      throw Error(`AMAP_KEY_MISSING`);
    }
    if (t) {
      window._AMapSecurityConfig = {
        securityJsCode: t
      };
    }
    await fG();
    cG ||= window.AMapLoader.load({
      key: e,
      version: `2.0`,
      plugins: []
    });
    return cG;
  }
  function fG() {
    if (window.AMapLoader) {
      return Promise.resolve();
    } else {
      return sG || (sG = new Promise((e, t) => {
        let n = document.createElement(`script`);
        n.src = oG;
        n.async = true;
        n.onload = () => e();
        n.onerror = () => t(Error(`AMAP_LOADER_FAILED`));
        document.head.appendChild(n);
      }), sG);
    }
  }
  var pG = {
    idle: `idle`,
    loading: `loading`,
    ready: `ready`,
    missing: `missing`,
    error: `error`
  };
  var mG = [];
  var hG = [];
  function _Component81({
    className: e = ``,
    center: t,
    zoom: n,
    markers: r = mG,
    routePath: i = hG,
    mapStyle: a = `amap://styles/whitesmoke`,
    viewMode: o = `2D`,
    pitch: s = 0,
    fitView: c = true,
    fallback: l = null
  }) {
    let u = (0, v.useRef)(null);
    let d = (0, v.useRef)(null);
    let [f, p] = (0, v.useState)(uG() ? pG.loading : pG.missing);
    (0, v.useEffect)(() => {
      let e = false;
      let l = [];
      if (uG()) {
        dG().then(f => {
          if (e || !u.current) {
            return;
          }
          let m = new f.Map(u.current, {
            center: t,
            zoom: n,
            viewMode: o,
            pitch: s,
            mapStyle: a,
            resizeEnable: true,
            dragEnable: true,
            zoomEnable: true,
            showLabel: true,
            features: [`bg`, `road`, `point`, `building`]
          });
          d.current = m;
          if (i.length > 1) {
            let e = new f.Polyline({
              path: i,
              strokeColor: `#6fc844`,
              strokeWeight: 7,
              strokeOpacity: 0.95,
              strokeStyle: `solid`,
              lineJoin: `round`,
              lineCap: `round`,
              zIndex: 35
            });
            l.push(e);
          }
          r.forEach(e => {
            let t = _G(e);
            if (e.title) {
              t.setAttribute(`title`, e.title);
              t.setAttribute(`aria-label`, e.title);
            }
            if (e.onClick) {
              t.style.cursor = `pointer`;
              t.addEventListener(`click`, t => {
                t.stopPropagation();
                e.onClick(e);
              });
            }
            let n = new f.Marker({
              position: e.position,
              anchor: e.anchor || `bottom-center`,
              content: t,
              zIndex: e.zIndex || 50
            });
            l.push(n);
          });
          if (l.length) {
            m.add(l);
          }
          if (c && (i.length > 1 || r.length > 1)) {
            window.setTimeout(() => {
              if (!e) {
                m.setFitView(l, false, [94, 28, 322, 28], 17);
              }
            }, 120);
          }
          p(pG.ready);
        }).catch(() => {
          if (!e) {
            p(pG.error);
          }
        });
        return () => {
          e = true;
          d.current &&= (d.current.destroy(), null);
        };
      }
    }, [t, c, a, r, s, i, o, n]);
    const Component1800 = `div`;
    const Component1801 = `div`;
    const Component1802 = `div`;
    const Component1803 = `div`;
    const Component1804 = `div`;
    return <Component1804 className={`amap-layer ${e} amap-layer-${f}`}>{f !== pG.ready && l}<Component1800 ref={u} className={`amap-layer-canvas`} />{f === pG.loading && <Component1801 className={`amap-layer-hint`}>{`地图加载中`}</Component1801>}{f === pG.missing && <Component1802 className={`amap-layer-hint`}>{`地图服务待配置`}</Component1802>}{f === pG.error && <Component1803 className={`amap-layer-hint`}>{`地图加载失败`}</Component1803>}</Component1804>;
  }
  function _G(e) {
    let t = document.createElement(`div`);
    t.className = `amap-marker-ui amap-marker-${e.variant || `pin`} ${e.type ? `amap-marker-type-${e.type}` : ``}`;
    if (e.variant === `footprint`) {
      t.appendChild(vG(e));
      return t;
    } else if (e.variant === `route-emotion`) {
      t.appendChild(bG(e));
      return t;
    } else {
      t.appendChild(yG(e));
      return t;
    }
  }
  function vG(e) {
    let t = document.createElement(`div`);
    t.className = `amap-footprint`;
    let n = document.createElement(`span`);
    n.className = `amap-footprint-card`;
    if (e.photo || e.emotion?.picUrl) {
      let t = document.createElement(`img`);
      t.src = e.photo || e.emotion.picUrl;
      t.alt = ``;
      n.appendChild(t);
    }
    let r = document.createElement(`em`);
    r.textContent = e.label || e.emotion?.label || `去过`;
    n.appendChild(r);
    let i = document.createElement(`span`);
    i.className = `amap-marker-count`;
    i.textContent = e.count;
    t.appendChild(n);
    t.appendChild(i);
    return t;
  }
  function yG(e) {
    let t = document.createElement(`div`);
    t.className = `amap-route-poi`;
    let n = document.createElement(`img`);
    n.src = e.photo;
    n.alt = ``;
    t.appendChild(n);
    if (e.callout) {
      t.appendChild(xG(e.callout));
    }
    return t;
  }
  function bG(e) {
    let t = document.createElement(`div`);
    t.className = `amap-route-emotion`;
    let n = document.createElement(`img`);
    n.src = e.emotion.picUrl;
    n.alt = ``;
    let r = document.createElement(`span`);
    r.textContent = e.label;
    t.appendChild(n);
    t.appendChild(r);
    return t;
  }
  function xG(e) {
    let t = document.createElement(`div`);
    t.className = `amap-route-callout amap-route-callout-${e.side || `right`}`;
    let n = document.createElement(`strong`);
    n.textContent = e.time;
    let r = document.createElement(`span`);
    r.textContent = e.title;
    t.appendChild(n);
    t.appendChild(r);
    return t;
  }
  var SG = `https://esm.sh/three@0.181.2`;
  var CG = [114.72, 30.6];
  var wG = [];
  var TG = 100;
  var EG = {
    上海: [121.49, 31.25],
    杭州: [120.16, 30.25],
    成都: [104.07, 30.57],
    广州: [113.27, 23.13],
    深圳: [114.06, 22.54]
  };
  var DG = {
    中国: [103.84, 35.34],
    日本: [139.69, 35.69],
    韩国: [126.98, 37.57],
    新加坡: [103.82, 1.35],
    泰国: [100.5, 13.75],
    越南: [105.85, 21.03],
    印尼: [106.85, -6.21],
    法国: [2.35, 48.86],
    英国: [-0.13, 51.51],
    意大利: [12.5, 41.9],
    西班牙: [-3.7, 40.42],
    德国: [13.4, 52.52],
    美国: [-74.01, 40.71],
    加拿大: [-79.38, 43.65],
    澳大利亚: [151.21, -33.87],
    阿联酋: [55.27, 25.2]
  };
  var OG = [[0, 0], [0.028, 0.012], [-0.034, 0.015], [0.018, -0.025], [-0.022, -0.026], [0.046, -0.006], [-0.048, 0.004], [0.006, 0.038], [-0.008, -0.044], [0.055, 0.03]];
  var kG = [{
    id: `global-japan`,
    country: `日本`,
    title: `东京午后咖啡`,
    count: 4,
    date: `03月`,
    image: `https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=160&h=160&fit=crop`
  }, {
    id: `global-france`,
    country: `法国`,
    title: `巴黎最远星点`,
    count: 3,
    date: `去年`,
    image: `https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=160&h=160&fit=crop`
  }, {
    id: `global-thailand`,
    country: `泰国`,
    title: `曼谷夜市路线`,
    count: 2,
    date: `去年`,
    image: `https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=160&h=160&fit=crop`
  }, {
    id: `global-korea`,
    country: `韩国`,
    title: `首尔街角烤肉`,
    count: 3,
    date: `去年`,
    image: `https://images.unsplash.com/photo-1538485399081-7c8ed2cd98b4?w=160&h=160&fit=crop`
  }, {
    id: `global-singapore`,
    country: `新加坡`,
    title: `滨海湾夜风`,
    count: 2,
    date: `去年`,
    image: `https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=160&h=160&fit=crop`
  }, {
    id: `global-vietnam`,
    country: `越南`,
    title: `河内街边咖啡`,
    count: 2,
    date: `去年`,
    image: `https://images.unsplash.com/photo-1528127269322-539801943592?w=160&h=160&fit=crop`
  }, {
    id: `global-indonesia`,
    country: `印尼`,
    title: `海岛日落`,
    count: 2,
    date: `去年`,
    image: `https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=160&h=160&fit=crop`
  }, {
    id: `global-uk`,
    country: `英国`,
    title: `伦敦雨后散步`,
    count: 2,
    date: `前年`,
    image: `https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=160&h=160&fit=crop`
  }, {
    id: `global-italy`,
    country: `意大利`,
    title: `罗马广场午后`,
    count: 2,
    date: `前年`,
    image: `https://images.unsplash.com/photo-1525874684015-58379d421a52?w=160&h=160&fit=crop`
  }, {
    id: `global-spain`,
    country: `西班牙`,
    title: `巴塞罗那黄昏`,
    count: 2,
    date: `前年`,
    image: `https://images.unsplash.com/photo-1583422409516-2895a77efded?w=160&h=160&fit=crop`
  }, {
    id: `global-germany`,
    country: `德国`,
    title: `柏林展馆路线`,
    count: 1,
    date: `前年`,
    image: `https://images.unsplash.com/photo-1560969184-10fe8719e047?w=160&h=160&fit=crop`
  }, {
    id: `global-canada`,
    country: `加拿大`,
    title: `温哥华海边`,
    count: 1,
    date: `前年`,
    image: `https://images.unsplash.com/photo-1559511260-66a654ae982a?w=160&h=160&fit=crop`
  }, {
    id: `global-australia`,
    country: `澳大利亚`,
    title: `悉尼海港清晨`,
    count: 2,
    date: `前年`,
    image: `https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=160&h=160&fit=crop`
  }, {
    id: `global-uae`,
    country: `阿联酋`,
    title: `迪拜夜航中转`,
    count: 1,
    date: `前年`,
    image: `https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=160&h=160&fit=crop`
  }];
  function AG({
    scope: e,
    records: t,
    onOpenRecord: n
  }) {
    let [r, i] = (0, v.useState)(null);
    let a = (0, v.useMemo)(() => RG(t), [t]);
    let o = (0, v.useMemo)(() => zG(a, `city`), [a]);
    let s = (0, v.useMemo)(() => BG(a), [a]);
    if (e === `global`) {
      return <MG clusters={s} records={a} activeSpot={r} onSpotChange={i} onOpenRecord={n} />;
    } else {
      return <_Component80 records={a} clusters={o} activeSpot={r} onSpotChange={i} onOpenRecord={n} />;
    }
  }
  function _Component80({
    records: e,
    clusters: t,
    activeSpot: n,
    onSpotChange: r,
    onOpenRecord: i
  }) {
    const Component1805 = `div`;
    const Component1806 = `span`;
    const Component1807 = `strong`;
    const Component1808 = `div`;
    const Component1809 = `div`;
    return <Component1809 className={`fp-map-stage fp-country-stage`}><_Component81 className={`fp-country-amap`} center={CG} zoom={4.2} markers={(0, v.useMemo)(() => {
        let n = t.map(e => ({
          id: `cluster-${e.key}`,
          variant: `footprint`,
          type: `mixed`,
          title: `${e.key} ${e.records.length} 条足迹`,
          label: e.key,
          count: e.records.length,
          photo: e.records[0]?.coverImage,
          position: e.coord,
          zIndex: 90,
          onClick: () => r({
            type: `cluster`,
            ...e
          })
        }));
        let i = e.map((e, t) => ({
          id: e.id,
          variant: `footprint`,
          type: `poi`,
          title: e.title,
          label: e.emotion?.label || e.kind,
          count: Math.max(1, e.linkedItems?.length || 1),
          photo: e.coverImage,
          position: e.position,
          zIndex: 54 + t,
          onClick: () => r({
            type: `record`,
            record: e
          })
        }));
        return [...n, ...i];
      }, [t, r, e])} routePath={wG} fitView={false} mapStyle={`amap://styles/darkblue`} fallback={<PG clusters={t} records={e} />} /><Component1805 className={`fp-country-scan`} aria-hidden={`true`} /><Component1808 className={`fp-map-mode-copy`}><Component1806>{`国内足迹星图`}</Component1806><Component1807>{e.length}{` 条打卡正在地图上发光`}</Component1807></Component1808><IG clusters={t} onSelect={r} />{n && <LG spot={n} onClose={() => r(null)} onOpenRecord={i} />}</Component1809>;
  }
  function MG({
    clusters: e,
    records: t,
    activeSpot: n,
    onSpotChange: r,
    onOpenRecord: i
  }) {
    const Component1810 = `span`;
    const Component1811 = `strong`;
    const Component1812 = `div`;
    const Component1813 = `img`;
    const Component1814 = `span`;
    const Component1815 = `strong`;
    const Component1816 = `button`;
    const Component1817 = `div`;
    const Component1818 = `img`;
    const Component1819 = `span`;
    const Component1820 = `strong`;
    const Component1821 = `button`;
    const Component1822 = `div`;
    const Component1823 = `div`;
    return <Component1823 className={`fp-map-stage fp-global-stage`}><NG points={(0, v.useMemo)(() => VG(e.map(e => ({
        id: e.key,
        label: e.key,
        count: e.records.length,
        coord: DG[e.key] || DG.中国,
        color: e.key === `中国` ? `#ff6b16` : `#38bdf8`,
        size: e.records.length > 8 ? 0.024 : 0.019
      })), TG), [e])} /><Component1812 className={`fp-global-orbit-copy`}><Component1810>{`全球足迹星球`}</Component1810><Component1811>{e.length}{` 个国家被点亮`}</Component1811></Component1812><Component1817 className={`fp-global-country-dock`}>{e.map(e => <Component1816 type={`button`} className={n?.key === e.key ? `active` : ``} onClick={() => r({
          type: `cluster`,
          ...e
        })} key={e.key}><Component1813 src={e.records[0]?.coverImage} alt={``} /><Component1814>{e.key}</Component1814><Component1815>{e.records.length}</Component1815></Component1816>)}</Component1817><Component1822 className={`fp-global-record-rail`} aria-label={`全球打卡`}>{t.slice(0, 8).map(e => <Component1821 type={`button`} onClick={() => r({
          type: `record`,
          record: e
        })} key={e.id}><Component1818 src={e.coverImage} alt={``} /><Component1819>{e.city}</Component1819><Component1820>{e.title}</Component1820></Component1821>)}</Component1822>{n && <LG spot={n} onClose={() => r(null)} onOpenRecord={i} />}</Component1823>;
  }
  function NG({
    points: e
  }) {
    let t = (0, v.useRef)(null);
    let [n, r] = (0, v.useState)(false);
    (0, v.useEffect)(() => {
      let n = false;
      let i;
      let a;
      let o;
      let s = [];
      async function c() {
        try {
          let r = await w(() => import(SG), []);
          if (n || !t.current) {
            return;
          }
          let c = new r.Scene();
          let l = new r.PerspectiveCamera(39, 1, 0.1, 100);
          l.position.set(0, 0.14, 3.05);
          i = new r.WebGLRenderer({
            antialias: true,
            alpha: true
          });
          i.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          i.outputColorSpace = r.SRGBColorSpace;
          t.current.appendChild(i.domElement);
          let u = new r.Group();
          c.add(u);
          let d = new r.CanvasTexture(WG());
          d.colorSpace = r.SRGBColorSpace;
          let f = new r.Mesh(new r.SphereGeometry(1, 96, 96), new r.MeshStandardMaterial({
            map: d,
            roughness: 0.72,
            metalness: 0.08,
            emissive: new r.Color(`#07152b`),
            emissiveIntensity: 0.18
          }));
          u.add(f);
          let p = new r.Mesh(new r.SphereGeometry(1.035, 96, 96), new r.MeshBasicMaterial({
            color: `#56d5ff`,
            transparent: true,
            opacity: 0.13,
            blending: r.AdditiveBlending,
            side: r.BackSide
          }));
          u.add(p);
          e.forEach(e => {
            let [t, n] = e.coord;
            let i = GG(n, t, 1.055, r);
            let a = e.size || (e.count > 8 ? 0.024 : 0.018);
            let o = new r.Mesh(new r.SphereGeometry(a, 20, 20), new r.MeshBasicMaterial({
              color: e.color
            }));
            o.position.copy(i);
            u.add(o);
            let s = new r.Mesh(new r.SphereGeometry(a * 2.4, 24, 24), new r.MeshBasicMaterial({
              color: e.color,
              transparent: true,
              opacity: e.soft ? 0.13 : 0.18,
              blending: r.AdditiveBlending
            }));
            s.position.copy(i);
            u.add(s);
          });
          let m = new r.DirectionalLight(`#ffffff`, 2.2);
          m.position.set(2.5, 1.6, 3.2);
          c.add(m);
          c.add(new r.AmbientLight(`#6aa8ff`, 1.2));
          let h = () => {
            if (!t.current || !i) {
              return;
            }
            let {
              width: e,
              height: n
            } = t.current.getBoundingClientRect();
            i.setSize(e, n, false);
            l.aspect = e / Math.max(1, n);
            l.updateProjectionMatrix();
          };
          o = new ResizeObserver(h);
          o.observe(t.current);
          h();
          let g = () => {
            u.rotation.y += 0.0024;
            u.rotation.x = -0.12 + Math.sin(Date.now() / 1800) * 0.018;
            i.render(c, l);
            a = window.requestAnimationFrame(g);
          };
          g();
          s.push(() => {
            f.geometry.dispose();
            f.material.dispose();
            p.geometry.dispose();
            p.material.dispose();
            d.dispose();
            i.dispose();
          });
        } catch {
          if (!n) {
            r(true);
          }
        }
      }
      c();
      return () => {
        n = true;
        window.cancelAnimationFrame(a);
        o?.disconnect();
        s.forEach(e => e());
        if (i?.domElement?.parentNode) {
          i.domElement.parentNode.removeChild(i.domElement);
        }
      };
    }, [e]);
    const Component1824 = `div`;
    const Component1825 = `div`;
    return <Component1825 ref={t} className={`fp-three-globe`} aria-label={`全球足迹星球`}>{n && <FG points={e} />}<Component1824 className={`fp-three-globe-grid`} aria-hidden={`true`} /></Component1825>;
  }
  function PG({
    clusters: e,
    records: t
  }) {
    const Component1826 = `span`;
    const Component1827 = `i`;
    const Component1828 = `strong`;
    const Component1829 = `div`;
    return <Component1829 className={`fp-country-map-fallback`}><Component1826 className={`fp-country-grid`} />{e.map((e, t) => <Component1827 style={{
        "--x": `${[58, 50, 42, 55, 62][t % 5]}%`,
        "--y": `${[44, 36, 54, 62, 52][t % 5]}%`
      }} key={e.key}>{e.records.length}</Component1827>)}<Component1828>{t.length}</Component1828></Component1829>;
  }
  function FG({
    points: e
  }) {
    const Component1830 = `i`;
    const Component1831 = `div`;
    return <Component1831 className={`fp-globe-fallback`}>{e.map((e, t) => <Component1830 style={{
        "--x": `${[55, 70, 42, 34, 78][t % 5]}%`,
        "--y": `${[43, 39, 54, 34, 58][t % 5]}%`,
        "--tone": e.color
      }} key={e.id} />)}</Component1831>;
  }
  function IG({
    clusters: e,
    onSelect: t
  }) {
    const Component1832 = `span`;
    const Component1833 = `strong`;
    const Component1834 = `button`;
    const Component1835 = `div`;
    return <Component1835 className={`fp-map-cluster-dock`}>{e.slice(0, 4).map(e => <Component1834 type={`button`} onClick={() => t({
        type: `cluster`,
        ...e
      })} key={e.key}><Component1832>{e.key}</Component1832><Component1833>{e.records.length}</Component1833></Component1834>)}</Component1835>;
  }
  function LG({
    spot: e,
    onClose: t,
    onOpenRecord: n
  }) {
    let r = e.type === `record` ? e.record : e.records[0];
    let i = e.type === `cluster` ? e.records : [r];
    const Component1836 = `button`;
    const Component1837 = `img`;
    const Component1838 = `span`;
    const Component1839 = `strong`;
    const Component1840 = `p`;
    const Component1841 = `i`;
    const Component1842 = `div`;
    const Component1843 = `button`;
    const Component1844 = `div`;
    const Component1845 = `article`;
    return <Component1845 className={`fp-map-spot-card`}><Component1836 type={`button`} aria-label={`关闭地图卡片`} onClick={t}>{`×`}</Component1836><Component1837 src={r.coverImage} alt={``} /><Component1844><Component1838>{e.type === `cluster` ? `${e.key} · ${i.length} 条打卡` : `${r.date} · ${r.time}`}</Component1838><Component1839>{r.title}</Component1839><Component1840>{r.geo?.name || r.city}</Component1840>{e.type === `cluster` && <Component1842 className={`fp-map-spot-stack`}>{i.slice(0, 3).map(e => <Component1841 key={e.id}>{e.title}</Component1841>)}</Component1842>}<Component1843 type={`button`} onClick={() => n(r)}>{`查看打卡`}</Component1843></Component1844></Component1845>;
  }
  function RG(e) {
    let t = new Map();
    return e.map(e => {
      let n = e.city || `上海`;
      let r = EG[n] || EG.上海;
      let i = t.get(n) || 0;
      t.set(n, i + 1);
      let [a, o] = OG[i % OG.length];
      return {
        ...e,
        country: e.country || `中国`,
        coverImage: e.coverImage || e.linkedItems?.[0]?.image,
        position: [Number((r[0] + a).toFixed(5)), Number((r[1] + o).toFixed(5))]
      };
    });
  }
  function zG(e, t) {
    let n = new Map();
    e.forEach(e => {
      let r = e[t] || `上海`;
      if (!n.has(r)) {
        n.set(r, {
          key: r,
          coord: EG[r] || EG.上海,
          records: []
        });
      }
      n.get(r).records.push(e);
    });
    return Array.from(n.values()).sort((e, t) => t.records.length - e.records.length);
  }
  function BG(e) {
    let t = zG(e, `country`).map(e => ({
      ...e,
      coord: DG[e.key] || DG.中国
    }));
    let n = new Set(t.map(e => e.key));
    let r = kG.filter(e => !n.has(e.country)).map(e => ({
      key: e.country,
      coord: DG[e.country],
      records: Array.from({
        length: e.count
      }, (t, n) => ({
        id: `${e.id}-${n}`,
        city: e.country,
        country: e.country,
        date: e.date,
        time: ``,
        title: n === 0 ? e.title : `${e.title} · ${n + 1}`,
        coverImage: e.image,
        geo: {
          name: e.country
        },
        linkedItems: [{
          id: `${e.id}-item-${n}`
        }]
      }))
    }));
    return [...t, ...r];
  }
  function VG(e, t) {
    if (e.length >= t) {
      return e.slice(0, t);
    }
    let n = [...e];
    let r = [`#38bdf8`, `#20c997`, `#ffb020`, `#8b5cf6`, `#ff6b16`];
    for (let i = 0; n.length < t; i += 1) {
      let t = e[i % e.length] || {
        coord: DG.中国,
        color: `#38bdf8`
      };
      let a = i * 0.73;
      let o = 2.8 + i % 7 * 1.7;
      let s = 1 + i * 5 % 11 * 0.62;
      let c = t.coord[0] + Math.sin(a) * o + Math.cos(i * 1.17) * s;
      let l = t.coord[1] + Math.cos(a * 0.86) * o * 0.62 + Math.sin(i * 0.41) * s;
      n.push({
        id: `global-light-${i}`,
        coord: [HG(c), UG(l)],
        count: 1,
        color: r[i % r.length],
        size: 0.008 + i % 3 * 0.002,
        soft: true
      });
    }
    return n;
  }
  function HG(e) {
    if (e > 180) {
      return e - 360;
    } else if (e < -180) {
      return e + 360;
    } else {
      return Number(e.toFixed(3));
    }
  }
  function UG(e) {
    return Number(Math.max(-58, Math.min(72, e)).toFixed(3));
  }
  function WG() {
    let e = document.createElement(`canvas`);
    e.width = 1024;
    e.height = 512;
    let t = e.getContext(`2d`);
    let n = e.width;
    let r = e.height;
    t.fillStyle = `#06101f`;
    t.fillRect(0, 0, n, r);
    t.strokeStyle = `rgba(84, 188, 255, 0.14)`;
    t.lineWidth = 1;
    for (let e = -180; e <= 180; e += 30) {
      let i = (e + 180) / 360 * n;
      t.beginPath();
      t.moveTo(i, 0);
      t.lineTo(i, r);
      t.stroke();
    }
    for (let e = -60; e <= 60; e += 30) {
      let i = (90 - e) / 180 * r;
      t.beginPath();
      t.moveTo(0, i);
      t.lineTo(n, i);
      t.stroke();
    }
    t.fillStyle = `rgba(21, 76, 104, 0.9)`;
    t.strokeStyle = `rgba(94, 221, 255, 0.44)`;
    t.lineWidth = 0.75;
    EW.features.forEach(e => {
      (e.geometry.type === `MultiPolygon` ? e.geometry.coordinates : [e.geometry.coordinates]).forEach(e => {
        t.beginPath();
        e.forEach(e => {
          e.forEach(([e, i], a) => {
            let o = (e + 180) / 360 * n;
            let s = (90 - i) / 180 * r;
            if (a === 0) {
              t.moveTo(o, s);
            } else {
              t.lineTo(o, s);
            }
          });
        });
        t.fill(`evenodd`);
        t.stroke();
      });
    });
    let i = t.createRadialGradient(n * 0.5, r * 0.5, 0, n * 0.5, r * 0.5, n * 0.52);
    i.addColorStop(0, `rgba(255,255,255,0.08)`);
    i.addColorStop(0.6, `rgba(255,255,255,0.02)`);
    i.addColorStop(1, `rgba(0,0,0,0.18)`);
    t.fillStyle = i;
    t.fillRect(0, 0, n, r);
    return e;
  }
  function GG(e, t, n, r) {
    let i = (90 - e) * (Math.PI / 180);
    let a = (t + 180) * (Math.PI / 180);
    return new r.Vector3(-n * Math.sin(i) * Math.cos(a), n * Math.cos(i), n * Math.sin(i) * Math.sin(a));
  }
  var KG = [{
    id: `days`,
    label: `月打卡天数`,
    unit: `天`,
    hint: `本月有记录的日子`
  }, {
    id: `cities`,
    label: `打卡城市数`,
    unit: `城`,
    hint: `本月点亮过的城市`
  }];
  var qG = [{
    id: `friends`,
    label: `好友`
  }, {
    id: `cities`,
    label: `同城`
  }];
  var JG = {
    days: {
      friends: [$G(`Tommy`, 24, `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png.webp`, `连续 6 天点亮`), $G(`小朋同学`, 21, `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop`, `夜间打卡很多`), $G(`小师弟`, 19, `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop`, `咖啡馆探索中`), $G(`一只晴晴`, 18, `https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?w=100&h=100&fit=crop`, `周末很活跃`), $G(`阿飞的旅行日记`, 17, `https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop`, `新店收藏多`), $G(`Morning`, 16, `https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop`, `通勤路上常记录`), $G(`星辰大海`, 15, `https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop`, `江边足迹多`), $G(`小熊伏糖`, 14, `https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=100&h=100&fit=crop`, `甜品店常客`), $G(`旅行的奥义`, 13, `https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop`, `周边短途多`)],
      cities: [$G(`浦东小叶`, 27, `https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop`, `同城连续记录王`), $G(`阿泽`, 25, `https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop`, `下班后还在探索`), $G(`小鹿乱撞`, 23, `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop`, `周末打卡很稳`), $G(`Jasmine`, 22, `https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop`, `新店记录多`), $G(`晚风收藏家`, 20, `https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?w=100&h=100&fit=crop`, `夜景足迹多`), $G(`老张探店`, 19, `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop`, `餐厅打卡密集`), $G(`周三散步`, 18, `https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop`, `江边路线常客`), $G(`咖啡星人`, 17, `https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=100&h=100&fit=crop`, `咖啡馆很勤`), $G(`河边小赵`, 16, `https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop`, `通勤路上点亮`)]
    },
    cities: {
      friends: [$G(`阿飞的旅行日记`, 11, `https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop`, `本月跨城最多`), $G(`Tommy`, 9, `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`, `新城市探索中`), $G(`旅行的奥义`, 8, `https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop`, `短途很密集`), $G(`一只晴晴`, 7, `https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?w=100&h=100&fit=crop`, `两座城市复访`), $G(`Morning`, 6, `https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop`, `通勤城市切换`), $G(`小朋同学`, 6, `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop`, `商务出行多`), $G(`小师弟`, 5, `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop`, `周边城市`), $G(`星辰大海`, 5, `https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop`, `沿江城市`), $G(`小熊伏糖`, 4, `https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=100&h=100&fit=crop`, `甜品目的地`)],
      cities: [$G(`阿飞的旅行日记`, 12, `https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop`, `同城跨城最多`), $G(`浦东小叶`, 10, `https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop`, `周边城市连线`), $G(`旅行的奥义`, 9, `https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop`, `短途很密集`), $G(`Jasmine`, 8, `https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop`, `展览城市多`), $G(`阿泽`, 7, `https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop`, `出差顺手记录`), $G(`小鹿乱撞`, 7, `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop`, `复访周边`), $G(`晚风收藏家`, 6, `https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?w=100&h=100&fit=crop`, `夜景目的地`), $G(`老张探店`, 6, `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop`, `美食跨城`), $G(`咖啡星人`, 5, `https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=100&h=100&fit=crop`, `咖啡城市`)]
    }
  };
  var YG = {
    days: {
      friends: {
        place: 12,
        value: 10
      },
      cities: {
        place: 38,
        value: 10
      }
    },
    cities: {
      friends: {
        place: 8,
        value: 5
      },
      cities: {
        place: 46,
        value: 5
      }
    }
  };
  function XG() {
    let [e, t] = (0, v.useState)(`days`);
    let [n, r] = (0, v.useState)(`friends`);
    let i = (0, v.useMemo)(() => JG[e][n], [e, n]);
    let a = KG.find(t => t.id === e);
    let o = YG[e][n];
    let s = [i[1], i[0], i[2]].filter(Boolean);
    let c = i.slice(3, 9);
    const Component1846 = `span`;
    const Component1847 = `h2`;
    const Component1848 = `p`;
    const Component1849 = `header`;
    const Component1850 = `button`;
    const Component1851 = `div`;
    const Component1852 = `button`;
    const Component1853 = `div`;
    const Component1854 = `div`;
    const Component1855 = `div`;
    const Component1856 = `div`;
    const Component1857 = `b`;
    const Component1858 = `img`;
    const Component1859 = `strong`;
    const Component1860 = `small`;
    const Component1861 = `div`;
    const Component1862 = `em`;
    const Component1863 = `article`;
    const Component1864 = `div`;
    const Component1865 = `span`;
    const Component1866 = `strong`;
    const Component1867 = `img`;
    const Component1868 = `b`;
    const Component1869 = `em`;
    const Component1870 = `div`;
    const Component1871 = `div`;
    return <Component1871 className={`fp-sub-panel fp-rank-panel`}><Component1856 className={`fp-rank-stage`}><Component1849 className={`fp-rank-hero`}><Component1846>{`本月榜单`}</Component1846><Component1847>{`把生活半径点亮的人`}</Component1847><Component1848>{a.hint}{`，比单纯次数更能看见持续探索。`}</Component1848></Component1849><Component1854 className={`fp-rank-control-row`}><Component1851 className={`fp-rank-metric-tabs`} aria-label={`排行指标`}>{KG.map(n => <Component1850 className={e === n.id ? `active` : ``} type={`button`} onClick={() => t(n.id)} key={n.id}>{n.label}</Component1850>)}</Component1851><Component1853 className={`fp-rank-switch`} aria-label={`排行范围`}>{qG.map(e => <Component1852 className={n === e.id ? `active` : ``} type={`button`} onClick={() => r(e.id)} key={e.id}>{e.label}</Component1852>)}</Component1853></Component1854><Component1855 className={`fp-podium`}>{s.map(e => <ZG item={e} place={e.place} unit={a.unit} highlight={e.place === 1} key={e.name} />)}</Component1855></Component1856><Component1864 className={`fp-rank-list`}>{c.map(e => <Component1863 key={e.name}><Component1857>{e.place}</Component1857><Component1858 src={e.avatar} alt={``} /><Component1861 className={`fp-rank-person`}><Component1859>{e.name}</Component1859><Component1860>{e.note}</Component1860></Component1861><Component1862>{e.value}{` `}{a.unit}</Component1862></Component1863>)}</Component1864><Component1870 className={`fp-my-rank`}><Component1865>{`我的排名`}</Component1865><Component1866>{o.place}</Component1866><Component1867 src={`https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop`} alt={``} /><Component1868>{`我`}</Component1868><Component1869>{o.value}{` `}{a.unit}</Component1869></Component1870></Component1871>;
  }
  function ZG({
    item: e,
    place: t,
    unit: n,
    highlight: r = false
  }) {
    let i = t === 1 ? `冠军` : t === 2 ? `亚军` : `季军`;
    const Component1872 = `img`;
    const Component1873 = `b`;
    const Component1874 = `strong`;
    const Component1875 = `span`;
    const Component1876 = `div`;
    return <Component1876 className={`fp-rank-avatar place-${t} ${r ? `highlight` : ``}`}><QG place={t} /><Component1872 src={e.avatar} alt={``} /><Component1873>{i}</Component1873><Component1874>{e.name}</Component1874><Component1875>{e.value}{` `}{n}</Component1875></Component1876>;
  }
  function QG({
    place: e
  }) {
    const Component1877 = `path`;
    const Component1878 = `path`;
    const Component1879 = `path`;
    const Component1880 = `svg`;
    return <Component1880 className={`fp-trophy-icon place-${e}`} viewBox={`0 0 32 32`} aria-hidden={`true`}><Component1877 d={`M10 5h12v5.2c0 4.5-2.6 7.8-6 7.8s-6-3.3-6-7.8V5Z`} /><Component1878 d={`M10 8H6.5c0 4.1 1.5 6.7 4.3 7.5M22 8h3.5c0 4.1-1.5 6.7-4.3 7.5`} /><Component1879 d={`M16 18v4M11.5 26h9M13 22h6l1 4h-8l1-4Z`} /></Component1880>;
  }
  function $G(e, t, n, r) {
    return {
      name: e,
      value: t,
      avatar: n,
      note: r
    };
  }
  Object.values(JG).forEach(e => {
    Object.values(e).forEach(e => {
      e.forEach((e, t) => {
        e.place = t + 1;
      });
    });
  });
  XR([oH, mW, sH, kH, WH, wW]);
  var eK = `checkin-year-time-china-map`;
  var tK = `checkin-year-time-world-map`;
  var nK = 17;
  GR(eK, lK(TW));
  GR(tK, EW);
  var rK = {
    2024: {
      title: `这一年，你把生活半径走亮了`,
      summary: `从外滩的夜风到武康路的午后，86 天里留下 256 次足迹。`,
      stats: [{
        label: `打卡总数`,
        value: `256`,
        unit: `次`,
        tone: `#ff6b16`
      }, {
        label: `去过城市`,
        value: `28`,
        unit: `城`,
        tone: `#38bdf8`
      }, {
        label: `打卡天数`,
        value: `86`,
        unit: `天`,
        tone: `#8b5cf6`
      }, {
        label: `照片数量`,
        value: `352`,
        unit: `张`,
        tone: `#20c997`
      }],
      details: [{
        label: `最常出没`,
        value: `上海`,
        sub: `42 天有记录`
      }, {
        label: `最远一次`,
        value: `巴黎`,
        sub: `从上海飞越 9,260km`
      }, {
        label: `最高密度`,
        value: `5 月`,
        sub: `42 次打卡`
      }, {
        label: `最爱时段`,
        value: `18:00`,
        sub: `晚风里出门最多`
      }],
      maps: {
        country: {
          label: `全国`,
          copy: `白点越密，代表这一年你在那片区域留下的足迹越热。`,
          locations: [{
            name: `上海`,
            coord: [121.47, 31.23],
            value: 42,
            note: `主场最亮`
          }, {
            name: `杭州`,
            coord: [120.16, 30.25],
            value: 16,
            note: `湖边升温`
          }, {
            name: `广州`,
            coord: [113.27, 23.13],
            value: 12,
            note: `早茶路线`
          }, {
            name: `成都`,
            coord: [104.07, 30.57],
            value: 10,
            note: `松弛周末`
          }, {
            name: `深圳`,
            coord: [114.06, 22.54],
            value: 7,
            note: `海风补给`
          }, {
            name: `北京`,
            coord: [116.41, 39.9],
            value: 6,
            note: `展馆夜行`
          }, {
            name: `厦门`,
            coord: [118.09, 24.48],
            value: 4,
            note: `岛路漫游`
          }, {
            name: `西安`,
            coord: [108.94, 34.34],
            value: 3,
            note: `面食记忆`
          }, {
            name: `南京`,
            coord: [118.8, 32.06],
            value: 3,
            note: `梧桐散步`
          }, {
            name: `苏州`,
            coord: [120.58, 31.3],
            value: 3,
            note: `园林慢走`
          }],
          routes: [[`上海`, `杭州`], [`上海`, `广州`], [`上海`, `成都`], [`上海`, `北京`], [`上海`, `厦门`], [`上海`, `西安`]],
          hot: `华东热力最亮`
        },
        global: {
          label: `全球`,
          copy: `跨境足迹像星点一样散开，中国仍然是最亮的主场。`,
          locations: [{
            name: `上海`,
            coord: [121.47, 31.23],
            value: 42,
            note: `中国主场`
          }, {
            name: `东京`,
            coord: [139.69, 35.69],
            value: 4,
            note: `海外初亮`
          }, {
            name: `巴黎`,
            coord: [2.35, 48.86],
            value: 3,
            note: `最远星点`
          }, {
            name: `曼谷`,
            coord: [100.5, 13.75],
            value: 2,
            note: `热带夜游`
          }, {
            name: `吉隆坡`,
            coord: [101.69, 3.14],
            value: 1,
            note: `南洋闪光`
          }],
          routes: [[`上海`, `东京`], [`上海`, `巴黎`], [`上海`, `曼谷`], [`上海`, `吉隆坡`]],
          hot: `点亮 5 个国家`
        }
      },
      achievements: [{
        id: `city-explorer`,
        title: `城市探索家`,
        sub: `去过 20+ 城市`,
        icon: `route`,
        color: `#ff6b16`,
        detail: `你今年点亮 28 座城市，其中上海、杭州、广州贡献了最高足迹热度。`
      }, {
        id: `starlight`,
        title: `星光收藏者`,
        sub: `夜间打卡 64 次`,
        icon: `spark`,
        color: `#8b5cf6`,
        detail: `18:00 后的记录占比 31%，你很擅长把夜晚过成自己的地图。`
      }, {
        id: `weekend`,
        title: `周末出逃王`,
        sub: `周末出发 37 天`,
        icon: `sun`,
        color: `#20c997`,
        detail: `周六是你的高频探索日，咖啡、展览和散步路线最常一起出现。`
      }, {
        id: `photo`,
        title: `此刻摄影师`,
        sub: `留下 352 张照片`,
        icon: `camera`,
        color: `#38bdf8`,
        detail: `照片最多的地点是外滩，城市天际线和街角小店都被你认真记录过。`
      }],
      stories: [{
        title: `城市关系`,
        value: `上海是主场，杭州在升温`,
        progress: 86
      }, {
        title: `心情走势`,
        value: `满足、放空、灵感交替出现`,
        progress: 72
      }, {
        title: `地点偏好`,
        value: `咖啡馆、江边、商场最常被记录`,
        progress: 64
      }, {
        title: `行动半径`,
        value: `从 3km 日常圈扩到跨城路线`,
        progress: 78
      }]
    },
    2023: {
      title: `这一年，你开始认真记录出门`,
      summary: `从熟悉街区出发，慢慢把城市角落变成自己的注脚。`,
      stats: [{
        label: `打卡总数`,
        value: `188`,
        unit: `次`,
        tone: `#ff6b16`
      }, {
        label: `去过城市`,
        value: `19`,
        unit: `城`,
        tone: `#38bdf8`
      }, {
        label: `打卡天数`,
        value: `64`,
        unit: `天`,
        tone: `#8b5cf6`
      }, {
        label: `照片数量`,
        value: `241`,
        unit: `张`,
        tone: `#20c997`
      }],
      details: [{
        label: `最常出没`,
        value: `上海`,
        sub: `31 天有记录`
      }, {
        label: `最远一次`,
        value: `东京`,
        sub: `第一次海外点亮`
      }, {
        label: `最高密度`,
        value: `10 月`,
        sub: `28 次打卡`
      }, {
        label: `最爱时段`,
        value: `14:00`,
        sub: `下午咖啡最多`
      }],
      maps: {
        country: {
          label: `全国`,
          copy: `足迹集中在华东，偶尔向西南和华南扩散。`,
          locations: [{
            name: `上海`,
            coord: [121.47, 31.23],
            value: 31,
            note: `稳定主场`
          }, {
            name: `杭州`,
            coord: [120.16, 30.25],
            value: 11,
            note: `咖啡周末`
          }, {
            name: `广州`,
            coord: [113.27, 23.13],
            value: 8,
            note: `老街甜品`
          }, {
            name: `成都`,
            coord: [104.07, 30.57],
            value: 7,
            note: `公园小酒`
          }, {
            name: `北京`,
            coord: [116.41, 39.9],
            value: 4,
            note: `展馆补给`
          }, {
            name: `苏州`,
            coord: [120.58, 31.3],
            value: 3,
            note: `园林散步`
          }],
          routes: [[`上海`, `杭州`], [`上海`, `广州`], [`上海`, `成都`], [`上海`, `北京`]],
          hot: `华东最亮`
        },
        global: {
          label: `全球`,
          copy: `海外点亮从东亚开始，地图边缘有了新的星点。`,
          locations: [{
            name: `上海`,
            coord: [121.47, 31.23],
            value: 31,
            note: `国内主场`
          }, {
            name: `东京`,
            coord: [139.69, 35.69],
            value: 3,
            note: `第一次海外`
          }, {
            name: `首尔`,
            coord: [126.98, 37.57],
            value: 2,
            note: `短途闪现`
          }],
          routes: [[`上海`, `东京`], [`上海`, `首尔`]],
          hot: `点亮 3 个国家`
        }
      },
      achievements: [{
        id: `starter`,
        title: `记录启程`,
        sub: `连续记录 30 天`,
        icon: `route`,
        color: `#ff6b16`,
        detail: `你在 2023 年完成了第一次连续记录，让足迹从偶发变成习惯。`
      }, {
        id: `coffee`,
        title: `咖啡地图`,
        sub: `咖啡馆 42 次`,
        icon: `spark`,
        color: `#8b5cf6`,
        detail: `咖啡馆是你的高频补给站，下午时段出现最密集。`
      }, {
        id: `city-night`,
        title: `夜行小队`,
        sub: `夜间记录 39 次`,
        icon: `sun`,
        color: `#20c997`,
        detail: `你经常在晚饭后散步，夜间足迹集中在商圈和江边。`
      }],
      stories: [{
        title: `城市关系`,
        value: `上海稳定发光，东京首次出现`,
        progress: 67
      }, {
        title: `心情走势`,
        value: `惬意和提神最常出现`,
        progress: 58
      }, {
        title: `地点偏好`,
        value: `咖啡馆、餐厅、展馆是前三`,
        progress: 62
      }, {
        title: `行动半径`,
        value: `从街区扩到跨城周末`,
        progress: 54
      }]
    },
    2022: {
      title: `这一年，足迹还小但很清晰`,
      summary: `更多是熟悉地点的重复确认，也有几次认真出发。`,
      stats: [{
        label: `打卡总数`,
        value: `96`,
        unit: `次`,
        tone: `#ff6b16`
      }, {
        label: `去过城市`,
        value: `11`,
        unit: `城`,
        tone: `#38bdf8`
      }, {
        label: `打卡天数`,
        value: `38`,
        unit: `天`,
        tone: `#8b5cf6`
      }, {
        label: `照片数量`,
        value: `126`,
        unit: `张`,
        tone: `#20c997`
      }],
      details: [{
        label: `最常出没`,
        value: `上海`,
        sub: `22 天有记录`
      }, {
        label: `最远一次`,
        value: `成都`,
        sub: `第一次西南点亮`
      }, {
        label: `最高密度`,
        value: `8 月`,
        sub: `18 次打卡`
      }, {
        label: `最爱时段`,
        value: `20:00`,
        sub: `晚饭后最多`
      }],
      maps: {
        country: {
          label: `全国`,
          copy: `星光集中在熟悉城市，少量跨城记录开始出现。`,
          locations: [{
            name: `上海`,
            coord: [121.47, 31.23],
            value: 22,
            note: `日常核心`
          }, {
            name: `成都`,
            coord: [104.07, 30.57],
            value: 5,
            note: `西南初亮`
          }, {
            name: `杭州`,
            coord: [120.16, 30.25],
            value: 4,
            note: `湖边短途`
          }, {
            name: `厦门`,
            coord: [118.09, 24.48],
            value: 2,
            note: `海风记忆`
          }],
          routes: [[`上海`, `成都`], [`上海`, `杭州`], [`上海`, `厦门`]],
          hot: `主场还很集中`
        },
        global: {
          label: `全球`,
          copy: `这一年主要留在国内，世界地图等待被点亮。`,
          locations: [{
            name: `上海`,
            coord: [121.47, 31.23],
            value: 22,
            note: `第一束光`
          }],
          routes: [],
          hot: `国内主场`
        }
      },
      achievements: [{
        id: `first-map`,
        title: `第一张地图`,
        sub: `点亮 11 城`,
        icon: `route`,
        color: `#ff6b16`,
        detail: `2022 是足迹地图的底稿，很多后来反复出现的地点从这里开始。`
      }, {
        id: `food`,
        title: `小店收藏`,
        sub: `餐饮记录 52 次`,
        icon: `spark`,
        color: `#8b5cf6`,
        detail: `你记录了不少日常小店，后来它们成为回访最多的一组地点。`
      }],
      stories: [{
        title: `城市关系`,
        value: `上海占据主要足迹`,
        progress: 56
      }, {
        title: `心情走势`,
        value: `满足和放空最常被记录`,
        progress: 48
      }, {
        title: `地点偏好`,
        value: `餐厅、小区附近、商场为主`,
        progress: 52
      }, {
        title: `行动半径`,
        value: `以日常 3km 为核心`,
        progress: 42
      }]
    }
  };
  var iK = Object.keys(rK).sort((e, t) => Number(t) - Number(e));
  function _Component90() {
    let e = (0, v.useRef)(null);
    let [t, n] = (0, v.useState)(iK[0]);
    let [r, i] = (0, v.useState)(`country`);
    let [a, o] = (0, v.useState)(null);
    let [s, c] = (0, v.useState)(false);
    let [l, u] = (0, v.useState)(false);
    let d = rK[t];
    let f = d.maps[r];
    let p = d.stats[0];
    let m = d.stats[1];
    let h = iK.indexOf(t);
    let g = (0, v.useMemo)(() => d.achievements.find(e => e.id === a) || null, [a, d.achievements]);
    (0, v.useEffect)(() => {
      let t = e.current?.closest(`.fp-panel-body`);
      if (!t) {
        return;
      }
      let n = () => {
        c(t.scrollTop > 18);
      };
      n();
      t.addEventListener(`scroll`, n, {
        passive: true
      });
      return () => {
        t.removeEventListener(`scroll`, n);
      };
    }, []);
    const Component1881 = `span`;
    const Component1882 = `strong`;
    const Component1883 = `div`;
    const Component1884 = `i`;
    const Component1885 = `span`;
    const Component1886 = `i`;
    const Component1887 = `button`;
    const Component1888 = `div`;
    const Component1889 = `div`;
    const Component1890 = `nav`;
    const Component1891 = `span`;
    const Component1892 = `h2`;
    const Component1893 = `p`;
    const Component1894 = `div`;
    const Component1895 = `section`;
    const Component1896 = `span`;
    const Component1897 = `h2`;
    const Component1898 = `div`;
    const Component1899 = `b`;
    const Component1900 = `div`;
    const Component1901 = `span`;
    const Component1902 = `strong`;
    const Component1903 = `em`;
    const Component1904 = `div`;
    const Component1905 = `div`;
    const Component1906 = `span`;
    const Component1907 = `strong`;
    const Component1908 = `p`;
    const Component1909 = `article`;
    const Component1910 = `div`;
    const Component1911 = `section`;
    const Component1912 = `span`;
    const Component1913 = `h2`;
    const Component1914 = `div`;
    const Component1915 = `button`;
    const Component1916 = `div`;
    const Component1917 = `div`;
    const Component1918 = `p`;
    const Component1919 = `section`;
    const Component1920 = `span`;
    const Component1921 = `h2`;
    const Component1922 = `div`;
    const Component1923 = `b`;
    const Component1924 = `div`;
    const Component1925 = `strong`;
    const Component1926 = `span`;
    const Component1927 = `button`;
    const Component1928 = `div`;
    const Component1929 = `section`;
    const Component1930 = `span`;
    const Component1931 = `h2`;
    const Component1932 = `div`;
    const Component1933 = `div`;
    const Component1934 = `strong`;
    const Component1935 = `span`;
    const Component1936 = `div`;
    const Component1937 = `b`;
    const Component1938 = `i`;
    const Component1939 = `article`;
    const Component1940 = `div`;
    const Component1941 = `section`;
    const Component1942 = `button`;
    const Component1943 = `div`;
    const Component1944 = `div`;
    return <Component1944 ref={e} className={`fp-sub-panel fp-year-panel`} style={{
      "--year-active-index": h,
      "--year-count": iK.length
    }}><Component1890 className={`fp-time-machine ${s ? `is-compact` : ``}`} aria-label={`年度时光机`}><Component1883 className={`fp-time-machine-head`}><Component1881>{`时光机`}</Component1881><Component1882>{t}</Component1882></Component1883><Component1889 className={`fp-time-machine-window`}><Component1884 className={`fp-time-machine-portal`} aria-hidden={`true`} /><Component1888 className={`fp-time-machine-track`}>{iK.map((e, r) => <Component1887 className={t === e ? `active` : ``} type={`button`} onClick={() => {
              n(e);
              o(null);
            }} key={e}><Component1885>{e}</Component1885><Component1886>{r === h ? `当前舱` : `回看`}</Component1886></Component1887>)}</Component1888></Component1889></Component1890><Component1943 className={`fp-year-report-body`} key={t}><Component1895 className={`fp-year-hero`} data-year={t}><Component1891>{t}{` 年度足迹回顾`}</Component1891><Component1892>{d.title}</Component1892><Component1893>{d.summary}</Component1893><Component1894 className={`fp-year-hero-glow`} aria-hidden={`true`} /></Component1895><Component1911 className={`fp-year-card fp-year-travel-card`}><Component1900 className={`fp-year-card-head`}><Component1898><Component1896>{`我的旅行足迹`}</Component1896><Component1897>{p.value}{` 次记录，`}{m.value}{` 座城市`}</Component1897></Component1898><Component1899>{t}</Component1899></Component1900><Component1905 className={`fp-year-metrics`}>{d.stats.map(e => <Component1904 className={`fp-year-stat-card`} style={{
              "--year-stat-color": e.tone
            }} key={e.label}><Component1901>{e.label}</Component1901><Component1902>{e.value}</Component1902><Component1903>{e.unit}</Component1903></Component1904>)}</Component1905><Component1910 className={`fp-year-detail-grid`}>{d.details.map(e => <Component1909 key={e.label}><Component1906>{e.label}</Component1906><Component1907>{e.value}</Component1907><Component1908>{e.sub}</Component1908></Component1909>)}</Component1910></Component1911><Component1919 className={`fp-year-card fp-year-map-card`}><Component1917 className={`fp-year-card-head`}><Component1914><Component1912>{`足迹地图`}</Component1912><Component1913>{f.hot}</Component1913></Component1914><Component1916 className={`fp-year-scope-tabs`} role={`tablist`} aria-label={`足迹地图范围`}>{[`country`, `global`].map(e => <Component1915 className={r === e ? `active` : ``} type={`button`} role={`tab`} aria-selected={r === e} onClick={() => i(e)} key={e}>{e === `country` ? `全国` : `全球`}</Component1915>)}</Component1916></Component1917><Component1918>{f.copy}</Component1918><_Component82 map={f} scope={r} year={t} /></Component1919><Component1929 className={`fp-year-card fp-year-achievement-card`}><Component1924 className={`fp-year-card-head`}><Component1922><Component1920>{`年度荣誉`}</Component1920><Component1921>{`你的足迹成就馆`}</Component1921></Component1922><Component1923>{d.achievements.length}{` 枚`}</Component1923></Component1924><Component1928 className={`fp-year-achievements`}>{d.achievements.map(e => <Component1927 className={`fp-year-achievement`} type={`button`} style={{
              "--achievement-color": e.color
            }} onClick={() => o(e.id)} key={e.id}><_Component83 type={e.icon} /><Component1925>{e.title}</Component1925><Component1926>{e.sub}</Component1926></Component1927>)}</Component1928></Component1929><Component1941 className={`fp-year-card fp-year-story`}><Component1933 className={`fp-year-card-head`}><Component1932><Component1930>{`我的足迹`}</Component1930><Component1931>{`这一年的出行画像`}</Component1931></Component1932></Component1933><Component1940 className={`fp-year-story-list`}>{d.stories.map(e => <Component1939 key={e.title}><Component1936><Component1934>{e.title}</Component1934><Component1935>{e.value}</Component1935></Component1936><Component1938><Component1937 style={{
                  width: `${e.progress}%`
                }} /></Component1938></Component1939>)}</Component1940></Component1941><Component1942 className={`fp-share-year`} type={`button`} onClick={() => u(true)}>{`分享我的年度回顾`}</Component1942></Component1943>{g && <_Component84 achievement={g} year={t} onClose={() => o(null)} />}<Dd open={l} title={`分享年度足迹`} subtitle={`${t} 的足迹回忆卡`} posterImage={t === `2024` ? `https://img.meituan.net/dpmobile/728068ed04a23aeef9d3fa55261b3ee72315074.png.webp` : ``} posterAlt={`${t} 年度足迹回顾`} downloadName={`dianping-year-footprint-${t}.png`} onClose={() => u(false)}><_Component85 year={t} report={d} map={f} /></Dd></Component1944>;
  }
  function _Component85({
    year: e,
    report: t,
    map: n
  }) {
    let [r, i, a, o] = t.stats;
    const Component1945 = `i`;
    const Component1946 = `span`;
    const Component1947 = `div`;
    const Component1948 = `div`;
    const Component1949 = `h3`;
    const Component1950 = `img`;
    const Component1951 = `strong`;
    const Component1952 = `span`;
    const Component1953 = `div`;
    const Component1954 = `div`;
    const Component1955 = `span`;
    const Component1956 = `strong`;
    const Component1957 = `article`;
    const Component1958 = `span`;
    const Component1959 = `strong`;
    const Component1960 = `article`;
    const Component1961 = `span`;
    const Component1962 = `strong`;
    const Component1963 = `article`;
    const Component1964 = `span`;
    const Component1965 = `strong`;
    const Component1966 = `article`;
    const Component1967 = `div`;
    const Component1968 = `span`;
    const Component1969 = `div`;
    const Component1970 = `div`;
    return <Component1970 className={`common-share-poster is-year-${e}`}><Component1947 className={`common-share-poster-brand`}><Component1945 aria-hidden={`true`} /><Component1946>{`大众点评`}</Component1946></Component1947><Component1948 className={`common-share-poster-year`}>{e}</Component1948><Component1949>{`足迹回顾`}</Component1949><Component1954 className={`common-share-poster-user`}><Component1950 src={`https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png.webp`} alt={``} /><Component1953><Component1951>{`南国少女`}</Component1951><Component1952>{t.title}</Component1952></Component1953></Component1954><Component1967 className={`common-share-poster-stats`}><Component1957><Component1955>{`累计打卡`}</Component1955><Component1956>{r.value}{r.unit}</Component1956></Component1957><Component1960><Component1958>{`覆盖城市`}</Component1958><Component1959>{i.value}{i.unit}</Component1959></Component1960><Component1963><Component1961>{`打卡天数`}</Component1961><Component1962>{a.value}{a.unit}</Component1962></Component1963><Component1966><Component1964>{`照片数量`}</Component1964><Component1965>{o.value}{o.unit}</Component1965></Component1966></Component1967><Component1969 className={`common-share-poster-map`}><Component1968>{n.hot}</Component1968></Component1969></Component1970>;
  }
  function _Component82({
    map: e,
    scope: t,
    year: n
  }) {
    let r = (0, v.useRef)(null);
    (0, v.useEffect)(() => {
      if (!r.current) {
        return;
      }
      let n = AR(r.current, null, {
        renderer: `canvas`
      });
      n.setOption(cK(e, t));
      let i = new ResizeObserver(() => n.resize());
      i.observe(r.current);
      return () => {
        i.disconnect();
        n.dispose();
      };
    }, [e, t, n]);
    let i = e.locations.reduce((e, t) => e + t.value, 0);
    const Component1971 = `div`;
    const Component1972 = `div`;
    const Component1973 = `div`;
    const Component1974 = `span`;
    const Component1975 = `strong`;
    const Component1976 = `div`;
    const Component1977 = `span`;
    const Component1978 = `b`;
    const Component1979 = `div`;
    const Component1980 = `div`;
    return <Component1980 className={`fp-year-echart-map is-${t}`}><Component1971 ref={r} className={`fp-year-echart-canvas`} aria-label={`${n} ${e.label}足迹星光热力地图`} /><Component1972 className={`fp-year-map-scanline`} aria-hidden={`true`} /><Component1973 className={`fp-year-map-orbit`} aria-hidden={`true`} /><Component1976 className={`fp-year-map-caption`}><Component1974>{`星光热力`}</Component1974><Component1975>{t === `country` ? `全国视图` : `全球视图`}</Component1975></Component1976><Component1979 className={`fp-year-map-legend`}><Component1977>{e.locations.length}{` 个光点`}</Component1977><Component1978>{i}{` 次足迹`}</Component1978></Component1979></Component1980>;
  }
  function cK(e, t) {
    let n = t === `global`;
    let r = n ? tK : eK;
    let i = new Map(e.locations.map(e => [e.name, e.coord]));
    let a = e.routes.map(([e, t]) => {
      let n = i.get(e);
      let r = i.get(t);
      if (!n || !r) {
        return null;
      } else {
        return {
          coords: [n, r]
        };
      }
    }).filter(Boolean);
    let o = e.locations.map(e => ({
      name: e.name,
      value: [...e.coord, e.value],
      note: e.note
    }));
    return {
      backgroundColor: `transparent`,
      animationDuration: 760,
      animationEasing: `cubicOut`,
      tooltip: {
        trigger: `item`,
        borderWidth: 0,
        padding: [7, 9],
        backgroundColor: `rgba(8, 14, 26, 0.9)`,
        textStyle: {
          color: `#fff`,
          fontSize: 10,
          fontWeight: 400
        },
        formatter: e => e.data?.value ? `${e.name}<br/>${e.data.note || `足迹星点`} · ${e.data.value[2]} 次` : ``
      },
      geo: {
        map: r,
        roam: false,
        silent: false,
        aspectScale: n ? 0.86 : 0.88,
        layoutCenter: [`50%`, `54%`],
        layoutSize: n ? `118%` : `112%`,
        itemStyle: {
          areaColor: `rgba(38, 56, 94, 0.78)`,
          borderColor: `rgba(126, 190, 255, 0.34)`,
          borderWidth: 0.65,
          shadowBlur: 18,
          shadowColor: `rgba(50, 145, 255, 0.15)`
        },
        emphasis: {
          disabled: true
        }
      },
      series: [{
        type: `lines`,
        coordinateSystem: `geo`,
        zlevel: 2,
        data: a,
        silent: true,
        effect: {
          show: true,
          period: 4.8,
          trailLength: 0.38,
          symbol: `circle`,
          symbolSize: 3,
          color: `#ffffff`
        },
        lineStyle: {
          width: 0.8,
          opacity: 0.46,
          color: `rgba(255, 255, 255, 0.55)`,
          curveness: n ? 0.22 : 0.16
        }
      }, {
        type: `effectScatter`,
        coordinateSystem: `geo`,
        zlevel: 4,
        data: o,
        symbolSize: e => Math.min(19, Math.max(7, 5 + e[2] * 0.28)),
        rippleEffect: {
          brushType: `stroke`,
          scale: 4.4,
          period: 3.2
        },
        itemStyle: {
          color: `#ffffff`,
          shadowBlur: 26,
          shadowColor: `rgba(255, 255, 255, 0.9)`
        },
        label: {
          show: false,
          fontWeight: 400
        }
      }]
    };
  }
  function lK(e) {
    return {
      ...e,
      features: e.features.map(e => {
        let t = uK(e.geometry);
        if (t) {
          return {
            ...e,
            geometry: t
          };
        } else {
          return null;
        }
      }).filter(Boolean)
    };
  }
  function uK(e) {
    if (!e) {
      return null;
    }
    if (e.type === `Polygon`) {
      let t = e.coordinates.filter(dK);
      if (t.length) {
        return {
          ...e,
          coordinates: t
        };
      } else {
        return null;
      }
    }
    if (e.type === `MultiPolygon`) {
      let t = e.coordinates.map(e => e.filter(dK)).filter(e => e.length);
      if (t.length) {
        return {
          ...e,
          coordinates: t
        };
      } else {
        return null;
      }
    }
    return e;
  }
  function dK(e) {
    return e.reduce((e, t) => ({
      minLat: Math.min(e.minLat, t[1]),
      maxLat: Math.max(e.maxLat, t[1])
    }), {
      minLat: Infinity,
      maxLat: -Infinity
    }).maxLat >= nK;
  }
  function _Component84({
    achievement: e,
    year: t,
    onClose: n
  }) {
    const Component1981 = `button`;
    const Component1982 = `div`;
    const Component1983 = `span`;
    const Component1984 = `h2`;
    const Component1985 = `p`;
    const Component1986 = `button`;
    const Component1987 = `section`;
    const Component1988 = `div`;
    return <Component1988 className={`fp-year-achievement-layer`}><Component1981 className={`fp-year-achievement-backdrop`} type={`button`} aria-label={`关闭年度荣誉说明`} onClick={n} /><Component1987 className={`fp-year-achievement-sheet`} aria-label={`年度荣誉说明`}><Component1982 className={`fp-year-achievement-medal`} style={{
          "--achievement-color": e.color
        }}><_Component83 type={e.icon} /></Component1982><Component1983>{t}{` 年度荣誉`}</Component1983><Component1984>{e.title}</Component1984><Component1985>{e.detail}</Component1985><Component1986 type={`button`} onClick={n}>{`知道了`}</Component1986></Component1987></Component1988>;
  }
  function _Component83({
    type: e
  }) {
    if (e === `spark`) {
      const Component1989 = `path`;
      const Component1990 = `path`;
      const Component1991 = `svg`;
      return <Component1991 viewBox={`0 0 32 32`} aria-hidden={`true`}><Component1989 d={`M16 3.5 19.2 12 28 15.5l-8.8 3.3L16 28l-3.2-9.2L4 15.5 12.8 12 16 3.5Z`} /><Component1990 d={`M7 5.8v4.4M4.8 8h4.4M25.6 22.2v3.8M23.7 24.1h3.8`} /></Component1991>;
    } else if (e === `sun`) {
      const Component1992 = `circle`;
      const Component1993 = `path`;
      const Component1994 = `svg`;
      return <Component1994 viewBox={`0 0 32 32`} aria-hidden={`true`}><Component1992 cx={`16`} cy={`16`} r={`6`} /><Component1993 d={`M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M25.2 6.8l-2.8 2.8M9.6 22.4l-2.8 2.8`} /></Component1994>;
    } else if (e === `camera`) {
      const Component1995 = `path`;
      const Component1996 = `circle`;
      const Component1997 = `svg`;
      return <Component1997 viewBox={`0 0 32 32`} aria-hidden={`true`}><Component1995 d={`M9.2 10.5 11.3 7h9.4l2.1 3.5h3.1a3 3 0 0 1 3 3v9.3a3 3 0 0 1-3 3H6.1a3 3 0 0 1-3-3v-9.3a3 3 0 0 1 3-3h3.1Z`} /><Component1996 cx={`16`} cy={`18`} r={`5.2`} /></Component1997>;
    } else {
      const Component1998 = `path`;
      const Component1999 = `path`;
      const Component2000 = `path`;
      const Component2001 = `svg`;
      return <Component2001 viewBox={`0 0 32 32`} aria-hidden={`true`}><Component1998 d={`M5 23c6.8-9.8 14.2-13.7 22-11.7`} /><Component1999 d={`m22.7 7.5 4.7 3.8-4.4 4.1`} /><Component2000 d={`M7.5 22.5h7.2l2.1 3.8 3.5-8 2.4 4.2h3.8`} /></Component2001>;
    }
  }
  var mK = {
    full: 91,
    mid: 410,
    low: 560
  };
  var hK = [{
    id: `footprints`,
    label: `足迹`,
    accent: `#ff6b16`,
    icon: `footprints`
  }, {
    id: `city`,
    label: `城市`,
    accent: `#35a872`,
    icon: `city`
  }, {
    id: `rank`,
    label: `排行`,
    accent: `#6f63ff`,
    icon: `rank`
  }, {
    id: `year`,
    label: `时光机`,
    accent: `#ff9f1c`,
    icon: `year`
  }];
  function CheckinMapPage({
    onOpenLBS: e
  }) {
    let t = it();
    let [n, r] = (0, v.useState)(`country`);
    let [i, a] = (0, v.useState)(`footprints`);
    let [o, s] = (0, v.useState)(mK.mid);
    let [c, l] = (0, v.useState)([]);
    let [u, d] = (0, v.useState)(`all`);
    let [f, p] = (0, v.useState)(`all`);
    let [m, h] = (0, v.useState)(`最新在前`);
    let [g, _] = (0, v.useState)(false);
    let [y, b] = (0, v.useState)({});
    let [x, S] = (0, v.useState)(null);
    let [C, w] = (0, v.useState)(null);
    let [T, E] = (0, v.useState)(``);
    let D = (0, v.useRef)(null);
    let O = (0, v.useRef)(null);
    let k = (0, v.useRef)(null);
    let A = (0, v.useRef)(null);
    let j = (0, v.useMemo)(() => Km.map(e => ({
      ...e,
      ...(y[e.id] || {})
    })), [y]);
    let M = (0, v.useMemo)(() => x ? j.find(e => e.id === x.recordId) : null, [x, j]);
    let N = (0, v.useMemo)(() => Array.isArray(c) ? c : [], [c]);
    let P = (0, v.useMemo)(() => j.filter(e => e.emotion?.id === `peaceful`).length + 5, [j]);
    let ee = o < mK.low - 8;
    let F = e => {
      r(e);
    };
    let I = (0, v.useMemo)(() => [{
      value: `all`,
      label: `全部`
    }, ...Array.from(new Set(j.map(e => bm(e)))).sort((e, t) => Number(t) - Number(e)).map(e => ({
      value: e,
      label: e
    }))], [j]);
    let te = (0, v.useMemo)(() => [{
      value: `all`,
      label: `全部`
    }, ...Array.from(new Set(j.map(e => xm(e)))).filter(e => e !== `unknown`).sort((e, t) => Number(t) - Number(e)).map(e => ({
      value: e,
      label: `${e}月`
    }))], [j]);
    let ne = N.length + (u === `all` ? 0 : 1) + (f === `all` ? 0 : 1);
    let re = ne > 0 ? `筛选 ${ne} 项` : `全部足迹`;
    let ie = (0, v.useMemo)(() => {
      let e = j.filter(e => {
        let t = u === `all` || bm(e) === u;
        let n = f === `all` || xm(e) === f;
        let r = N.length === 0 || N.some(t => ym(e, t));
        return t && n && r;
      });
      if (m === `最新在前`) {
        return e;
      } else {
        return [...e].reverse();
      }
    }, [N, f, u, m, j]);
    (0, v.useEffect)(() => () => {
      window.clearTimeout(A.current);
    }, []);
    let ae = e => {
      window.clearTimeout(A.current);
      E(e);
      A.current = window.setTimeout(() => E(``), 1800);
    };
    let oe = e => {
      a(e);
      _(false);
      w(null);
      s(e === `footprints` ? mK.mid : mK.full);
      window.requestAnimationFrame(() => {
        if (O.current) {
          O.current.scrollTop = 0;
        }
      });
    };
    let se = e => {
      if (o <= mK.full) {
        return false;
      }
      let t = Math.max(mK.full, o - e);
      s(t);
      return t !== o;
    };
    let L = (e, t) => {
      S({
        recordId: e.id,
        type: t
      });
      w(null);
      _(false);
    };
    let R = e => {
      if (!!M && !!e) {
        b(t => ({
          ...t,
          [M.id]: {
            ...(t[M.id] || {}),
            emotion: e
          }
        }));
        S(null);
        ae(`已补充心情：${e.label}`);
      }
    };
    let z = (e, t) => {
      if (!M) {
        return;
      }
      let n = M;
      let r = Sm(n);
      if (t && !r) {
        b(e => {
          let r = e[n.id] || {};
          let i = (r.linkedItems || n.linkedItems || []).filter(e => e.type === `note`);
          let a = Cm(t);
          return {
            ...e,
            [n.id]: {
              ...r,
              primaryPoiId: a.poiId,
              supplementedLocation: {
                poiId: a.poiId,
                name: a.name,
                meta: a.meta
              },
              linkedItems: [a, ...i]
            }
          };
        });
      }
      S(null);
      ae(t?.name ? `${e}：${t.name}` : e || `已完成`);
    };
    let ce = (e, n) => {
      w(null);
      if (n === `detail`) {
        t(`/checkin-detail/${e.id}`);
        return;
      }
      if (n === `share`) {
        ae(`已生成足迹分享卡片`);
        return;
      }
      ae(`已收起这条足迹`);
    };
    let le = e => {
      s([mK.full, mK.mid, mK.low].reduce((t, n) => Math.abs(n - e) < Math.abs(t - e) ? n : t));
    };
    let ue = e => {
      D.current = {
        pointerId: e.pointerId,
        startY: e.clientY,
        startTop: o
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    };
    let de = e => {
      if (D.current) {
        s(Math.min(mK.low, Math.max(mK.full, D.current.startTop + e.clientY - D.current.startY)));
      }
    };
    let fe = () => {
      if (D.current) {
        D.current = null;
        le(o);
      }
    };
    const Component2002 = `div`;
    const Component2003 = `button`;
    const Component2004 = `img`;
    const Component2005 = `span`;
    const Component2006 = `button`;
    const Component2007 = `button`;
    const Component2008 = `button`;
    const Component2009 = `div`;
    const Component2010 = `header`;
    const Component2011 = `button`;
    const Component2012 = `span`;
    const Component2013 = `button`;
    const Component2014 = `span`;
    const Component2015 = `button`;
    const Component2016 = `div`;
    const Component2017 = `button`;
    const Component2018 = `span`;
    const Component2019 = `strong`;
    const Component2020 = `em`;
    const Component2021 = `i`;
    const Component2022 = `div`;
    const Component2023 = `div`;
    const Component2024 = `div`;
    const Component2025 = `button`;
    const Component2026 = `div`;
    const Component2027 = `div`;
    const Component2028 = `span`;
    const Component2029 = `button`;
    const Component2030 = `i`;
    const Component2031 = `strong`;
    const Component2032 = `em`;
    const Component2033 = `span`;
    const Component2034 = `button`;
    const Component2035 = `span`;
    const Component2036 = `button`;
    const Component2037 = `div`;
    const Component2038 = `section`;
    const Component2039 = `button`;
    const Component2040 = `div`;
    const Component2041 = `div`;
    const Component2042 = `div`;
    return <Component2042 className={`checkin-map-page scope-${n} panel-${i} ${ee ? `is-sheet-raised` : ``}`} style={{
      "--sheet-top": `${o}px`
    }}><Component2023 className={`fp-map-area`}><AG scope={n} records={ie} onOpenRecord={e => t(`/checkin-detail/${e.id}`)} key={n} /><Component2002 className={`fp-map-glow`} /><Component2010 className={`fp-header`}><Component2003 className={`fp-icon-btn`} type={`button`} aria-label={`返回`} onClick={() => t(-1)}><_Component86 /></Component2003><Component2006 className={`fp-title`} type={`button`}><Component2004 src={`https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop`} alt={``} /><Component2005>{`我的足迹`}</Component2005><Om /></Component2006><Component2009 className={`fp-actions`}><Component2007 className={`fp-icon-btn`} type={`button`} aria-label={`设置`} onClick={() => t(`/footprint-privacy`)}><_Component87 /></Component2007><Component2008 className={`fp-icon-btn`} type={`button`} aria-label={`分享`} onClick={() => t(`/route-share`)}><_Component88 /></Component2008></Component2009></Component2010><Component2011 className={`fp-map-filter ${ne > 0 ? `is-active` : ``}`} type={`button`} onClick={() => _(true)}>{re}<Om /></Component2011><Component2016 className={`fp-scope-toggle`} aria-label={`地图范围`}><Component2013 className={n === `country` ? `active` : ``} type={`button`} onClick={() => F(`country`)}><_K /><Component2012>{`国内`}</Component2012></Component2013><Component2015 className={n === `global` ? `active` : ``} type={`button`} onClick={() => F(`global`)}><_Component89 /><Component2014>{`全球`}</Component2014></Component2015></Component2016><Component2017 className={`fp-location-btn`} type={`button`} aria-label={`定位`}><SK /></Component2017><Component2022 className={`fp-map-summary`}><Component2018>{`已点亮`}</Component2018><Component2019>{ie.length}</Component2019><Component2020>{`个足迹`}</Component2020><Component2021 /></Component2022></Component2023><Component2038 className={`fp-sheet`} aria-label={`足迹详情面板`}><Component2024 className={`fp-sheet-handle`} role={`slider`} tabIndex={0} aria-label={`拖动面板`} onPointerDown={ue} onPointerMove={de} onPointerUp={fe} onPointerCancel={fe} /><Component2026 className={`fp-panel-tabs`}>{hK.map(e => <Component2025 className={i === e.id ? `active` : ``} type={`button`} style={{
            "--tab-accent": e.accent
          }} onClick={() => oe(e.id)} key={e.id}><Em type={e.icon} />{e.label}</Component2025>)}</Component2026>{g && <Hm selectedCategories={N} selectedYear={u} selectedMonth={f} yearOptions={I} monthOptions={te} onCategoryToggle={e => wm(l, e)} onClear={() => {
          l([]);
          d(`all`);
          p(`all`);
        }} onYearChange={d} onMonthChange={p} onClose={() => _(false)} />}<Component2027 className={`fp-panel-body`} ref={O} onWheel={e => {
          if (e.deltaY > 0 && se(Math.min(e.deltaY, 120))) {
            e.preventDefault();
          }
        }} onScroll={e => {
          if (o <= mK.full) {
            return;
          }
          let {
            scrollTop: t
          } = e.currentTarget;
          if (!(t <= 0)) {
            se(t);
            e.currentTarget.scrollTop = 0;
          }
        }} onTouchStart={e => {
          k.current = e.touches[0]?.clientY ?? null;
        }} onTouchMove={e => {
          if (k.current == null) {
            return;
          }
          let t = e.touches[0]?.clientY ?? k.current;
          let n = k.current - t;
          k.current = t;
          if (n > 0 && se(n)) {
            e.preventDefault();
          }
        }}>{i === `footprints` && <Vm records={ie} sameMoodCount={P} timeOrder={m} onTimeToggle={() => h(e => e === `最新在前` ? `最早在前` : `最新在前`)} onResonance={() => t(`/nearby-resonance-v2`)} moreMenuRecordId={C} onMoreToggle={e => w(t => t === e ? null : e)} onSupplementLocation={e => L(e, `location`)} onSupplementMood={e => L(e, `mood`)} onMoreAction={ce} onOpenRecord={e => t(`/checkin-detail/${e.id}`)} onOpenItem={(e, n) => t(e.route || Qr(e.poiId || n.primaryPoiId))} />}{i === `city` && <QW scope={n} isSheetRaised={ee} onScopeChange={F} />}{i === `rank` && <XG />}{i === `year` && <_Component90 />}</Component2027><Component2037 className={`fp-bottom-dock`}><Component2029 type={`button`} onClick={() => t(`/place-library`)}><CK /><Component2028>{`我的地点`}</Component2028></Component2029><Component2034 className={`fp-add-footprint`} type={`button`} onClick={e}><Component2030 aria-hidden={`true`}><TK /></Component2030><Component2033><Component2031>{`添加足迹`}</Component2031><Component2032>{`点亮当前位置`}</Component2032></Component2033></Component2034><Component2036 type={`button`} onClick={() => t(`/footprint-stats`)}><_Component91 /><Component2035>{`足迹成就`}</Component2035></Component2036></Component2037></Component2038>{x?.type === `mood` && M && <Component2040 className={`fp-supplement-layer`}><Component2039 className={`fp-supplement-backdrop`} type={`button`} aria-label={`关闭心情补充`} onClick={() => S(null)} /><Or className={`fp-supplement-emotion-popover`} title={`补充心情`} selectedEmotionId={M.emotion?.id} currentEmotion={M.emotion} empty={!M.emotion} onSelect={R} /></Component2040>}{x?.type === `location` && M && <Qp defaultTab={`checkin`} checkinActionLabel={Sm(M) ? `打卡` : `补充`} onClose={() => S(null)} onComplete={z} />}{T && <Component2041 className={`fp-toast`}>{T}</Component2041>}</Component2042>;
  }
  function _K() {
    const Component2043 = `path`;
    const Component2044 = `path`;
    const Component2045 = `svg`;
    return <Component2045 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2043 d={`M4.3 11.7 7 8.9l3 .5 2.2-2.5 3.4 1.4 2.7-.8 2.1 2-1.1 2.8 1.5 2.4-3.3.8-2 2.5-3.1-1.2-2.8 1.8-2.1-2.3-3.4-.5 1.3-2.2Z`} /><Component2044 d={`M15.8 18.5h2.8`} /></Component2045>;
  }
  function _Component89() {
    const Component2046 = `circle`;
    const Component2047 = `path`;
    const Component2048 = `svg`;
    return <Component2048 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2046 cx={`12`} cy={`12`} r={`8`} /><Component2047 d={`M4 12h16M12 4c2.2 2.1 3.2 4.8 3.2 8s-1 5.9-3.2 8M12 4c-2.2 2.1-3.2 4.8-3.2 8s1 5.9 3.2 8`} /></Component2048>;
  }
  function _Component86() {
    const Component2049 = `path`;
    const Component2050 = `svg`;
    return <Component2050 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2049 d={`m15 4-8 8 8 8`} /></Component2050>;
  }
  function _Component87() {
    const Component2051 = `circle`;
    const Component2052 = `path`;
    const Component2053 = `svg`;
    return <Component2053 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2051 cx={`12`} cy={`12`} r={`3.2`} /><Component2052 d={`M19 13.2c.08-.78.08-1.62 0-2.4l2-1.5-2-3.4-2.4.9a7.7 7.7 0 0 0-2-1.1L14.2 3h-4.4l-.4 2.7c-.72.26-1.38.63-2 1.1L5 5.9 3 9.3l2 1.5a9.2 9.2 0 0 0 0 2.4l-2 1.5 2 3.4 2.4-.9c.62.47 1.28.84 2 1.1l.4 2.7h4.4l.4-2.7c.72-.26 1.38-.63 2-1.1l2.4.9 2-3.4-2-1.5Z`} /></Component2053>;
  }
  function _Component88() {
    const Component2054 = `path`;
    const Component2055 = `path`;
    const Component2056 = `svg`;
    return <Component2056 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2054 d={`M8 12H6.4A2.4 2.4 0 0 0 4 14.4v4.2A2.4 2.4 0 0 0 6.4 21h11.2a2.4 2.4 0 0 0 2.4-2.4v-4.2A2.4 2.4 0 0 0 17.6 12H16`} /><Component2055 d={`M12 15V3m0 0 4 4m-4-4L8 7`} /></Component2056>;
  }
  function SK() {
    const Component2057 = `circle`;
    const Component2058 = `circle`;
    const Component2059 = `path`;
    const Component2060 = `svg`;
    return <Component2060 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2057 cx={`12`} cy={`12`} r={`6.4`} /><Component2058 cx={`12`} cy={`12`} r={`2`} /><Component2059 d={`M12 2.5v3m0 13v3m9.5-9.5h-3m-13 0h-3`} /></Component2060>;
  }
  function CK() {
    const Component2061 = `path`;
    const Component2062 = `path`;
    const Component2063 = `svg`;
    return <Component2063 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2061 d={`M5.4 7.2A2.2 2.2 0 0 1 7.6 5h8.8a2.2 2.2 0 0 1 2.2 2.2v11.3l-6.6-3-6.6 3V7.2Z`} /><Component2062 d={`M9 9h6M9 12h4`} /></Component2063>;
  }
  function _Component91() {
    const Component2064 = `path`;
    const Component2065 = `path`;
    const Component2066 = `circle`;
    const Component2067 = `path`;
    const Component2068 = `svg`;
    return <Component2068 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2064 d={`M8.2 4h7.6l-1.7 4.6H9.9L8.2 4Z`} /><Component2065 d={`m9.9 8.6-1.8 3.2 2.9-.6m3.1-2.6 1.8 3.2-2.9-.6`} /><Component2066 cx={`12`} cy={`15.3`} r={`4.1`} /><Component2067 d={`m10.6 15.4 1 1 2-2.2`} /></Component2068>;
  }
  function TK() {
    const Component2069 = `path`;
    const Component2070 = `svg`;
    return <Component2070 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2069 d={`M12 5v14M5 12h14`} /></Component2070>;
  }
  var EK = [{
    id: `all`,
    label: `全部`
  }, B.work, B.peaceful, B.hungry, B.inspired, B.cozy, B.seed];
  var DK = [`今日`, `本周`, `本月`];
  var OK = [121.49, 31.245];
  var kK = [];
  var AK = [];
  var jK = BK();
  var MK = [{
    id: `office`,
    name: `互联宝地`,
    area: `杨浦 · 办公园区`,
    emotion: B.work,
    x: 58,
    y: 38,
    size: 118,
    count: 36,
    poiCount: 9,
    energy: 91,
    peak: `22:00 后`,
    position: [121.524, 31.314],
    insight: `这片园区夜里还很亮，附近热汤面、便利夜宵和能坐下来的小店被频繁收藏。`,
    userLine: `附近 36 个夜间足迹刚刚停在这里`,
    poiIds: [`hub`, `late-canteen`, `noodle`],
    dealIds: [`noodle-night-group-buy`, `rice-set-group-buy`]
  }, {
    id: `river`,
    name: `外滩江边`,
    area: `黄浦 · 江岸`,
    emotion: B.peaceful,
    x: 72,
    y: 55,
    size: 108,
    count: 31,
    poiCount: 8,
    energy: 86,
    peak: `傍晚`,
    position: [121.49, 31.235],
    insight: `沿江散步的人更愿意继续找一个能看夜景、能慢慢坐下来的地方。`,
    userLine: `31 个放空足迹沿着江边散开`,
    poiIds: [`bund-terrace`, `slow-cafe`, `quiet-bar`],
    dealIds: [`night-pass`, `dinner-set`]
  }, {
    id: `food`,
    name: `大学路`,
    area: `杨浦 · 小吃街`,
    emotion: B.hungry,
    x: 42,
    y: 61,
    size: 96,
    count: 27,
    poiCount: 12,
    energy: 79,
    peak: `夜宵`,
    position: [121.515, 31.305],
    insight: `夜宵点的“馋了”最集中，大家常从小吃、火锅和热乎主食里快速做选择。`,
    userLine: `大学路附近正在变成夜宵热区`,
    poiIds: [`hotpot`, `local-rice`, `noodle`],
    dealIds: [`hotpot-group-buy`, `rice-set-group-buy`, `noodle-night-group-buy`]
  }, {
    id: `cafe`,
    name: `安福路`,
    area: `徐汇 · 咖啡街区`,
    emotion: B.inspired,
    x: 30,
    y: 46,
    size: 84,
    count: 19,
    poiCount: 7,
    energy: 67,
    peak: `午后`,
    position: [121.444, 31.215],
    insight: `灵感足迹常出现在窗边座位、独立书店和适合写点东西的咖啡馆。`,
    userLine: `午后灵感集中在安福路一带`,
    poiIds: [`focus-cafe`, `book-corner`, `window-work`],
    dealIds: [`tea-dessert-group-buy`]
  }, {
    id: `park`,
    name: `世纪公园`,
    area: `浦东 · 公园`,
    emotion: B.seed,
    x: 67,
    y: 72,
    size: 76,
    count: 15,
    poiCount: 5,
    energy: 58,
    peak: `周末`,
    position: [121.558, 31.214],
    insight: `周末种草更多来自公园和低强度路线，适合从榜单里慢慢挑下一站。`,
    userLine: `公园周边正在冒出新的周末收藏`,
    poiIds: [`park`, `garden`, `cozy-rank`],
    dealIds: [`tea-dessert-group-buy`]
  }, {
    id: `home`,
    name: `淮海中路`,
    area: `黄浦 · 熟悉街区`,
    emotion: B.cozy,
    x: 47,
    y: 77,
    size: 70,
    count: 13,
    poiCount: 6,
    energy: 52,
    peak: `下班路上`,
    position: [121.468, 31.224],
    insight: `熟悉街区里的惬意更像顺路停一下，咖啡、甜品和小酒馆都不用绕远。`,
    userLine: `下班路上有人把熟悉街角标成惬意`,
    poiIds: [`coffee`, `tea`, `date-cafe`],
    dealIds: [`tea-dessert-group-buy`, `night-pass`]
  }];
  var NK = [{
    label: `早`,
    values: [3, 4, 5, 3, 6, 5, 4],
    emotion: B.cozy
  }, {
    label: `午`,
    values: [5, 7, 6, 5, 8, 6, 4],
    emotion: B.inspired
  }, {
    label: `晚`,
    values: [8, 9, 7, 8, 10, 7, 5],
    emotion: B.peaceful
  }, {
    label: `夜`,
    values: [6, 9, 10, 8, 10, 8, 6],
    emotion: B.work
  }];
  function EmotionHeatmapPage() {
    let e = it();
    let t = (0, v.useRef)(null);
    let n = (0, v.useRef)(0);
    let [r, i] = (0, v.useState)(`all`);
    let [a, o] = (0, v.useState)(`本周`);
    let [s, c] = (0, v.useState)(`river`);
    let [l, u] = (0, v.useState)(false);
    let d = (0, v.useMemo)(() => MK.filter(e => r === `all` || e.emotion.id === r), [r]);
    let f = d.find(e => e.id === s) || d[0] || MK[0];
    let p = (0, v.useMemo)(() => ({
      total: d.reduce((e, t) => e + t.count, 0),
      poiTotal: d.reduce((e, t) => e + t.poiCount, 0),
      energy: d.length ? Math.round(d.reduce((e, t) => e + t.energy, 0) / d.length) : 0
    }), [d]);
    let m = (0, v.useMemo)(() => VK(f.poiIds, [`poi`, `route`, `list`]).slice(0, 3), [f]);
    let h = (0, v.useMemo)(() => VK(f.dealIds, [`deal`]).slice(0, 2), [f]);
    let g = e => {
      i(e);
      let t = MK.find(t => e === `all` || t.emotion.id === e);
      if (t) {
        c(t.id);
      }
    };
    let _ = t => {
      if (t.type === `deal`) {
        e(`/deal/${encodeURIComponent(t.sourceId || t.id)}`);
        return;
      }
      if (t.type === `poi`) {
        e(Qr($r(t)));
        return;
      }
      if (t.type === `note`) {
        e(`/note/${encodeURIComponent(t.id)}`);
        return;
      }
      e(t.type === `list` ? `/food` : `/checkin-route`);
    };
    let y = () => {
      u(true);
    };
    let b = () => {
      if (t.current) {
        t.current.scrollTo({
          top: 0,
          behavior: `smooth`
        });
      }
      u(false);
    };
    const Component2071 = `button`;
    const Component2072 = `h1`;
    const Component2073 = `button`;
    const Component2074 = `header`;
    const Component2075 = `div`;
    const Component2076 = `div`;
    const Component2077 = `p`;
    const Component2078 = `h2`;
    const Component2079 = `span`;
    const Component2080 = `div`;
    const Component2081 = `button`;
    const Component2082 = `div`;
    const Component2083 = `i`;
    const Component2084 = `span`;
    const Component2085 = `div`;
    const Component2086 = `span`;
    const Component2087 = `span`;
    const Component2088 = `span`;
    const Component2089 = `img`;
    const Component2090 = `em`;
    const Component2091 = `span`;
    const Component2092 = `b`;
    const Component2093 = `small`;
    const Component2094 = `span`;
    const Component2095 = `button`;
    const Component2096 = `div`;
    const Component2097 = `section`;
    const Component2098 = `button`;
    const Component2099 = `span`;
    const Component2100 = `strong`;
    const Component2101 = `article`;
    const Component2102 = `span`;
    const Component2103 = `strong`;
    const Component2104 = `article`;
    const Component2105 = `span`;
    const Component2106 = `strong`;
    const Component2107 = `article`;
    const Component2108 = `div`;
    const Component2109 = `img`;
    const Component2110 = `span`;
    const Component2111 = `button`;
    const Component2112 = `div`;
    const Component2113 = `div`;
    const Component2114 = `img`;
    const Component2115 = `span`;
    const Component2116 = `em`;
    const Component2117 = `header`;
    const Component2118 = `h3`;
    const Component2119 = `p`;
    const Component2120 = `small`;
    const Component2121 = `article`;
    const Component2122 = `h3`;
    const Component2123 = `span`;
    const Component2124 = `div`;
    const Component2125 = `div`;
    const Component2126 = `div`;
    const Component2127 = `h3`;
    const Component2128 = `span`;
    const Component2129 = `div`;
    const Component2130 = `div`;
    const Component2131 = `div`;
    const Component2132 = `h3`;
    const Component2133 = `span`;
    const Component2134 = `div`;
    const Component2135 = `b`;
    const Component2136 = `i`;
    const Component2137 = `div`;
    const Component2138 = `div`;
    const Component2139 = `div`;
    const Component2140 = `section`;
    const Component2141 = `main`;
    return <Component2141 className={`emotion-heatmap-page`} onWheel={e => {
      let n = t.current?.scrollTop || 0;
      if (e.deltaY > 8) {
        y();
      } else if (e.deltaY < -12 && n <= 0) {
        b();
      }
    }} onTouchStart={e => {
      n.current = e.touches[0]?.clientY || 0;
    }} onTouchMove={e => {
      let r = e.touches[0]?.clientY || n.current;
      let i = n.current - r;
      let a = t.current?.scrollTop || 0;
      if (i > 14) {
        y();
      } else if (i < -18 && a <= 0) {
        b();
      }
    }}><Component2074 className={`eh-header`}><Component2071 type={`button`} aria-label={`返回`} onClick={() => e(-1)}><_Component92 /></Component2071><Component2072>{`情绪热力图`}</Component2072><Component2073 type={`button`} onClick={() => e(`/checkin-map`)}>{`足迹`}</Component2073></Component2074><Component2097 className={`eh-map-stage`} aria-label={`上海情绪热力地图`}><_Component81 className={`eh-amap-bg`} center={OK} zoom={11.35} markers={kK} routePath={AK} fitView={false} mapStyle={`amap://styles/darkblue`} fallback={<Component2075 className={`eh-amap-fallback`} />} /><FK /><Component2076 className={`eh-map-vignette`} /><IK /><Component2080 className={`eh-copy`}><Component2077>{`上海 · `}{a}{` · `}{p.total}{` 个有地点足迹`}</Component2077><Component2078>{`今晚哪里更有感觉`}</Component2078><Component2079>{f.userLine}</Component2079></Component2080><Component2082 className={`eh-range-switch`}>{DK.map(e => <Component2081 type={`button`} className={a === e ? `active` : ``} onClick={() => o(e)} key={e}>{e}</Component2081>)}</Component2082><Component2085 className={`eh-live-badge`}><Component2083 /><Component2084>{`根据附近足迹更新`}</Component2084></Component2085><Component2096 className={`eh-map`}>{d.map((e, t) => <Component2095 type={`button`} className={`eh-hotspot ${s === e.id ? `active` : ``}`} style={{
            "--x": `${e.x}%`,
            "--y": `${e.y}%`,
            "--size": `${e.size}px`,
            "--emotion-color": e.emotion.color,
            "--delay": `${t * 0.24}s`
          }} onClick={() => c(e.id)} key={e.id}><Component2086 className={`eh-heat`} /><Component2087 className={`eh-heat-core`} /><Component2088 className={`eh-orbit`} /><Component2091 className={`eh-pin`}><Component2089 src={e.emotion.picUrl} alt={``} /><Component2090>{e.count}</Component2090></Component2091><Component2094 className={`eh-pin-label`}><Component2092>{e.name}</Component2092><Component2093>{e.emotion.label}</Component2093></Component2094></Component2095>)}</Component2096></Component2097><Component2140 ref={t} className={`eh-sheet ${l ? `is-expanded` : ``}`} onScroll={e => {
        if (e.currentTarget.scrollTop > 10) {
          y();
        }
      }}><Component2098 className={`eh-handle`} type={`button`} aria-label={l ? `收起面板` : `展开面板`} onClick={l ? b : y} /><Component2108 className={`eh-stats`}><Component2101><Component2099>{`已定位足迹`}</Component2099><Component2100>{p.total}</Component2100></Component2101><Component2104><Component2102>{`附近好店`}</Component2102><Component2103>{p.poiTotal}</Component2103></Component2104><Component2107><Component2105>{`情绪热度`}</Component2105><Component2106>{p.energy}</Component2106></Component2107></Component2108><Component2112 className={`eh-emotion-strip`}>{EK.map(e => <Component2111 type={`button`} className={r === e.id ? `active` : ``} onClick={() => g(e.id)} key={e.id}>{e.picUrl && <Component2109 src={e.picUrl} alt={``} />}<Component2110>{e.label}</Component2110></Component2111>)}</Component2112><Component2121 className={`eh-focus-card`} style={{
          "--emotion-color": f.emotion.color
        }}><Component2113 className={`eh-focus-glow`} /><Component2117><Component2115><Component2114 src={f.emotion.picUrl} alt={``} />{f.emotion.label}</Component2115><Component2116>{f.count}{` 个同频足迹`}</Component2116></Component2117><Component2118>{f.name}</Component2118><Component2119>{f.area}{` · `}{f.peak}</Component2119><Component2120>{f.insight}</Component2120></Component2121><Component2126 className={`eh-recommend-section`}><Component2124 className={`eh-card-title`}><Component2122>{`附近值得去`}</Component2122><Component2123>{`和这片心情很搭`}</Component2123></Component2124><Component2125 className={`eh-reco-list`}>{m.map((e, t) => <LK item={e} index={t} onOpen={() => _(e)} key={`${e.type}-${e.id}`} />)}</Component2125></Component2126><Component2131 className={`eh-recommend-section`}><Component2129 className={`eh-card-title`}><Component2127>{`现在可用`}</Component2127><Component2128>{`顺手把下一站订好`}</Component2128></Component2129><Component2130 className={`eh-deal-list`}>{h.map((e, t) => <RK item={e} index={t} onOpen={() => _(e)} key={`${e.type}-${e.id}`} />)}</Component2130></Component2131><Component2139 className={`eh-time-card`}><Component2134 className={`eh-card-title`}><Component2132>{`什么时候最像你`}</Component2132><Component2133>{`最近 7 天`}</Component2133></Component2134><Component2138 className={`eh-heat-grid`}>{NK.map(e => <Component2137 className={`eh-heat-row`} key={e.label}><Component2135>{e.label}</Component2135>{e.values.map((t, n) => <Component2136 style={{
                "--level": t / 10,
                "--heat-mix": `${Math.round(t * 7.2)}%`,
                "--emotion-color": e.emotion.color,
                "--delay": `${n * 0.08}s`
              }} key={`${e.label}-${n}`} />)}</Component2137>)}</Component2138></Component2139></Component2140></Component2141>;
  }
  function FK() {
    const Component2142 = `img`;
    const Component2143 = `div`;
    return <Component2143 className={`eh-gaode-tiles`} aria-hidden={`true`}>{jK.map((e, t) => <Component2142 src={`https://webrd0${t % 4 + 1}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x=${e.x}&y=${e.y}&z=${e.z}`} alt={``} draggable={`false`} key={`${e.x}-${e.y}`} />)}</Component2143>;
  }
  function IK() {
    const Component2144 = `path`;
    const Component2145 = `path`;
    const Component2146 = `path`;
    const Component2147 = `svg`;
    return <Component2147 className={`eh-signal-paths`} viewBox={`0 0 390 430`} aria-hidden={`true`}><Component2144 className={`path-a`} d={`M42 262C92 208 124 196 180 204c68 10 91-58 154-96`} /><Component2145 className={`path-b`} d={`M70 140c42 42 70 64 128 60 64-4 93 33 135 88`} /><Component2146 className={`path-c`} d={`M108 344c34-42 72-70 120-76 53-7 78-34 105-76`} /></Component2147>;
  }
  function LK({
    item: e,
    index: t,
    onOpen: n
  }) {
    const Component2148 = `img`;
    const Component2149 = `span`;
    const Component2150 = `h4`;
    const Component2151 = `p`;
    const Component2152 = `small`;
    const Component2153 = `div`;
    const Component2154 = `button`;
    return <Component2154 type={`button`} className={`eh-reco-card`} style={{
      "--delay": `${t * 0.08}s`
    }} onClick={n}><Component2148 src={e.image} alt={``} /><Component2153><Component2149>{e.badge || HK(e.type)}</Component2149><Component2150>{e.title}</Component2150><Component2151>{e.reason}</Component2151><Component2152>{e.distance}{e.score ? ` · ${e.score}分` : ``}</Component2152></Component2153></Component2154>;
  }
  function RK({
    item: e,
    index: t,
    onOpen: n
  }) {
    const Component2155 = `img`;
    const Component2156 = `span`;
    const Component2157 = `h4`;
    const Component2158 = `p`;
    const Component2159 = `em`;
    const Component2160 = `strong`;
    const Component2161 = `div`;
    const Component2162 = `button`;
    return <Component2162 type={`button`} className={`eh-deal-card`} style={{
      "--delay": `${t * 0.08}s`
    }} onClick={n}><Component2155 src={e.image} alt={``} /><Component2161><Component2156>{e.badge}</Component2156><Component2157>{e.title}</Component2157><Component2158>{e.reason}</Component2158><Component2160>{e.groupPrice}<Component2159>{e.originalPrice}</Component2159></Component2160></Component2161></Component2162>;
  }
  function _Component92() {
    const Component2163 = `path`;
    const Component2164 = `svg`;
    return <Component2164 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2163 d={`M15.5 4.5 8 12l7.5 7.5`} /></Component2164>;
  }
  function BK() {
    let e = [];
    for (let t = -1; t <= 2; t += 1) {
      for (let n = -1; n <= 2; n += 1) {
        e.push({
          z: 12,
          x: 3430 + n,
          y: 1673 + t
        });
      }
    }
    return e;
  }
  function VK(e, t) {
    let n = e.map(e => ti.find(t => [t.id, t.sourceId, t.poiId].filter(Boolean).includes(e))).filter(Boolean).filter(e => t.includes(e.type));
    if (n.length) {
      return n;
    } else {
      return ti.filter(e => t.includes(e.type));
    }
  }
  function HK(e) {
    if (e === `route`) {
      return `路线`;
    } else if (e === `list`) {
      return `榜单`;
    } else if (e === `note`) {
      return `笔记`;
    } else {
      return `POI`;
    }
  }
  var UK = [{
    id: `all`,
    label: `全部`
  }, H.satisfied, H.peaceful, H.surprised, H.healing, H.tired, H.normal];
  var WK = [{
    id: `river-night-2`,
    recordId: `2`,
    title: `夜风把脑子吹空了一点`,
    date: `04-30`,
    weekday: `周四`,
    time: `22:12`,
    scene: `江边`,
    city: `上海`,
    businessArea: `外滩江边`,
    category: `散步`,
    emotion: H.peaceful,
    copy: `没有特别安排，只是沿着水边走到灯都亮起来。`,
    poi: {
      name: `外滩观景步道`,
      image: `https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=180&h=180&fit=crop`
    },
    meta: [`步行 1.8km`, `复访 3 次`, `夜间`]
  }, {
    id: `late-noodle`,
    recordId: `4`,
    title: `热汤面救回了一点精神`,
    date: `04-27`,
    weekday: `周一`,
    time: `23:46`,
    scene: `夜宵`,
    city: `上海`,
    businessArea: `五角场`,
    category: `面馆`,
    emotion: H.tired,
    copy: `忙完以后不想再选，离得近、开得晚就够了。`,
    poi: {
      name: `暖胃面馆`,
      image: `https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=180&h=180&fit=crop`
    },
    meta: [`营业到 02:00`, `近30天 128 人打卡`, `热汤`]
  }, {
    id: `window-cafe`,
    recordId: `3`,
    title: `窗边座位适合把想法理顺`,
    date: `04-21`,
    weekday: `周二`,
    time: `14:18`,
    scene: `咖啡`,
    city: `上海`,
    businessArea: `安福路`,
    category: `咖啡`,
    emotion: H.surprised,
    copy: `坐下之前以为只是喝杯咖啡，结果灵感突然自己出现了。`,
    poi: {
      name: `街角手冲咖啡`,
      image: `https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=180&h=180&fit=crop`
    },
    meta: [`适合办公`, `窗边位`, `手冲`]
  }, {
    id: `park-green`,
    recordId: `5`,
    title: `树影里坐了二十分钟`,
    date: `04-16`,
    weekday: `周四`,
    time: `16:30`,
    scene: `公园`,
    city: `上海`,
    businessArea: `复兴公园`,
    category: `公园`,
    emotion: H.healing,
    copy: `没有刷手机，整个人慢慢安静下来。`,
    poi: {
      name: `复兴公园长椅`,
      image: `https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=180&h=180&fit=crop`
    },
    meta: [`适合放空`, `下午`, `绿荫`]
  }, {
    id: `dinner-satisfied`,
    recordId: `1`,
    title: `这顿饭吃得很稳`,
    date: `04-10`,
    weekday: `周五`,
    time: `19:20`,
    scene: `晚餐`,
    city: `上海`,
    businessArea: `BFC外滩`,
    category: `苏浙菜`,
    emotion: H.satisfied,
    copy: `服务和菜都在线，是那种会想带朋友再来的地方。`,
    poi: {
      name: `新荣记(BFC外滩金融中心店)`,
      image: `https://img.meituan.net/dpmobile/f30d8a9c1b503b2f85e5b58617c6cae8409044.jpg.webp`
    },
    meta: [`黑珍珠`, `4.8 分`, `复访`]
  }, {
    id: `weekday-normal`,
    recordId: `2`,
    title: `普通但舒服的下班路`,
    date: `04-05`,
    weekday: `周日`,
    time: `18:04`,
    scene: `通勤`,
    city: `上海`,
    businessArea: `淮海中路`,
    category: `街区`,
    emotion: H.normal,
    copy: `没有很特别，但就是想把这个路口记一下。`,
    poi: {
      name: `淮海中路步行街`,
      image: `https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=180&h=180&fit=crop`
    },
    meta: [`顺路`, `街区`, `熟悉感`]
  }, {
    id: `dessert-healing`,
    recordId: `5`,
    title: `甜品把下午接住了`,
    date: `03-28`,
    weekday: `周六`,
    time: `15:02`,
    scene: `下午茶`,
    city: `上海`,
    businessArea: `新天地`,
    category: `甜品`,
    emotion: H.healing,
    copy: `点了一份不太甜的蛋糕，适合慢慢吃。`,
    poi: {
      name: `老洋房甜品`,
      image: `https://images.unsplash.com/photo-1488477181946-6428a0291777?w=180&h=180&fit=crop`
    },
    meta: [`下午茶`, `可久坐`, `安静`]
  }];
  var GK = [...Hr.map(e => ({
    ...e,
    recordId: e.id,
    meta: [e.scene, e.category, e.relationships.consumption?.status === `done` ? `消费 ¥${e.relationships.consumption.amount}` : `无消费`]
  })), ...WK].sort((e, t) => Number(t.date.replace(`-`, ``)) - Number(e.date.replace(`-`, ``)));
  var KK = [{
    left: 24,
    top: 44
  }, {
    left: 44,
    top: 34
  }, {
    left: 66,
    top: 45
  }, {
    left: 75,
    top: 66
  }, {
    left: 50,
    top: 74
  }, {
    left: 30,
    top: 66
  }, {
    left: 58,
    top: 56
  }, {
    left: 38,
    top: 53
  }];
  var qK = Array.from({
    length: 30
  }, (e, t) => {
    let n = t + 1;
    return {
      day: n,
      event: GK.find(e => Number(e.date.split(`-`)[1]) === n)
    };
  });
  function EmotionFootprintPage() {
    let e = it();
    let [t, n] = (0, v.useState)(`map`);
    let [r, i] = (0, v.useState)(`all`);
    let [a, o] = (0, v.useState)(`2`);
    let [s, c] = (0, v.useState)(false);
    let l = (0, v.useMemo)(() => GK.filter(e => r === `all` || e.emotion.id === r), [r]);
    let u = l.find(e => e.id === a) || l[0];
    let d = YK(l);
    let f = new Set(l.map(e => e.city)).size;
    let p = new Set(l.map(e => e.poi.name)).size;
    let m = e => {
      i(e);
      let t = GK.find(t => e === `all` || t.emotion.id === e);
      if (t) {
        o(t.id);
      }
    };
    const Component2165 = `button`;
    const Component2166 = `h1`;
    const Component2167 = `button`;
    const Component2168 = `header`;
    const Component2169 = `div`;
    const Component2170 = `span`;
    const Component2171 = `h2`;
    const Component2172 = `p`;
    const Component2173 = `div`;
    const Component2174 = `img`;
    const Component2175 = `div`;
    const Component2176 = `span`;
    const Component2177 = `strong`;
    const Component2178 = `article`;
    const Component2179 = `span`;
    const Component2180 = `strong`;
    const Component2181 = `article`;
    const Component2182 = `span`;
    const Component2183 = `strong`;
    const Component2184 = `article`;
    const Component2185 = `div`;
    const Component2186 = `section`;
    const Component2187 = `button`;
    const Component2188 = `button`;
    const Component2189 = `div`;
    const Component2190 = `img`;
    const Component2191 = `span`;
    const Component2192 = `button`;
    const Component2193 = `div`;
    const Component2194 = `section`;
    const Component2195 = `path`;
    const Component2196 = `path`;
    const Component2197 = `path`;
    const Component2198 = `svg`;
    const Component2201 = `img`;
    const Component2202 = `img`;
    const Component2203 = `span`;
    const Component2204 = `h3`;
    const Component2205 = `p`;
    const Component2206 = `div`;
    const Component2207 = `article`;
    const Component2208 = `section`;
    const Component2209 = `span`;
    const Component2210 = `b`;
    const Component2211 = `img`;
    const Component2212 = `button`;
    const Component2213 = `section`;
    const Component2214 = `span`;
    const Component2215 = `strong`;
    const Component2216 = `p`;
    const Component2217 = `article`;
    const Component2218 = `span`;
    const Component2219 = `strong`;
    const Component2220 = `p`;
    const Component2221 = `article`;
    const Component2222 = `section`;
    const Component2223 = `h2`;
    const Component2224 = `span`;
    const Component2225 = `div`;
    const Component2226 = `strong`;
    const Component2227 = `span`;
    const Component2228 = `div`;
    const Component2229 = `img`;
    const Component2230 = `img`;
    const Component2231 = `span`;
    const Component2232 = `em`;
    const Component2233 = `div`;
    const Component2234 = `h3`;
    const Component2235 = `p`;
    const Component2236 = `small`;
    const Component2237 = `i`;
    const Component2238 = `div`;
    const Component2239 = `div`;
    const Component2240 = `button`;
    const Component2241 = `section`;
    const Component2242 = `main`;
    return <Component2242 className={`emotion-footprint-page ${s ? `is-scrolled` : ``}`} onScroll={e => {
      let t = e.currentTarget.scrollTop > 14;
      c(e => e === t ? e : t);
    }}><Component2168 className={`ef-header`}><Component2165 type={`button`} aria-label={`返回`} onClick={() => e(-1)}><XK /></Component2165><Component2166>{`情绪足迹`}</Component2166><Component2167 type={`button`} onClick={() => e(`/emotion-heatmap`)}>{`热力`}</Component2167></Component2168><Component2186 className={`ef-hero`} style={{
        "--mood-color": d.color
      }}><Component2169 className={`ef-hero-orbit`} aria-hidden={`true`} /><Component2173 className={`ef-hero-copy`}><Component2170>{`本月情绪档案`}</Component2170><Component2171>{d.label}{`出现最多`}</Component2171><Component2172>{p}{` 个地点接住过你的情绪，最近一段时间更常在江边、咖啡馆和公园慢下来。`}</Component2172></Component2173><Component2175 className={`ef-hero-icon`}><Component2174 src={d.picUrl} alt={``} /></Component2175><Component2185 className={`ef-stats`}><Component2178><Component2176>{`情绪足迹`}</Component2176><Component2177>{l.length}</Component2177></Component2178><Component2181><Component2179>{`关联地点`}</Component2179><Component2180>{p}</Component2180></Component2181><Component2184><Component2182>{`城市`}</Component2182><Component2183>{f}</Component2183></Component2184></Component2185></Component2186><Component2194 className={`ef-control-card`}><Component2189 className={`ef-mode-tabs`}><Component2187 className={t === `map` ? `active` : ``} type={`button`} onClick={() => n(`map`)}>{`情绪地图`}</Component2187><Component2188 className={t === `calendar` ? `active` : ``} type={`button`} onClick={() => n(`calendar`)}>{`月历`}</Component2188></Component2189><Component2193 className={`ef-filter-row`}>{UK.map(e => <Component2192 className={r === e.id ? `active` : ``} type={`button`} onClick={() => m(e.id)} key={e.id}>{e.picUrl && <Component2190 src={e.picUrl} alt={``} />}<Component2191>{e.label}</Component2191></Component2192>)}</Component2193></Component2194>{t === `map` ? <Component2208 className={`ef-map-card`}><Component2198 className={`ef-map-lines`} viewBox={`0 0 340 220`} aria-hidden={`true`}><Component2195 d={`M52 112C82 65 137 44 184 69c45 24 40 82 88 96`} /><Component2196 d={`M74 162c44-47 91-68 142-50 36 13 54-12 78-48`} /><Component2197 d={`M96 74c28 38 60 58 104 57 49-1 76 24 94 62`} /></Component2198>{l.slice(0, 8).map((e, t) => {
          let n = KK[t % KK.length];
          const Component2199 = `img`;
          const Component2200 = `button`;
          return <Component2200 className={`ef-map-node ${u?.id === e.id ? `active` : ``}`} type={`button`} style={{
            left: `${n.left}%`,
            top: `${n.top}%`,
            "--emo-color": e.emotion.color,
            "--delay": `${t * 0.12}s`
          }} onClick={() => o(e.id)} key={e.id}><Component2199 src={e.emotion.picUrl} alt={``} /></Component2200>;
        })}{u && <Component2207 className={`ef-selected-card`} style={{
          "--emo-color": u.emotion.color
        }}><Component2201 src={u.poi.image} alt={``} /><Component2206><Component2203><Component2202 src={u.emotion.picUrl} alt={``} />{u.emotion.label}</Component2203><Component2204>{u.poi.name}</Component2204><Component2205>{u.date}{` `}{u.time}{` · `}{u.copy}</Component2205></Component2206></Component2207>}</Component2208> : <Component2213 className={`ef-calendar`}>{[`一`, `二`, `三`, `四`, `五`, `六`, `日`].map(e => <Component2209 key={e}>{e}</Component2209>)}{qK.map(({
          day: t,
          event: n
        }) => <Component2212 className={n ? `checked` : ``} type={`button`} onClick={() => n && e(`/checkin-detail/${n.recordId}`)} style={n ? {
          "--emo-color": n.emotion.color,
          "--emo-bg": n.emotion.bg
        } : undefined} key={t}><Component2210>{t}</Component2210>{n && <Component2211 src={n.emotion.picUrl} alt={``} />}</Component2212>)}</Component2213>}<Component2222 className={`ef-insights`}><Component2217><Component2214>{`最治愈你的地点`}</Component2214><Component2215>{`复兴公园`}</Component2215><Component2216>{`4 次治愈/平静足迹`}</Component2216></Component2217><Component2221><Component2218>{`最容易惊喜的场景`}</Component2218><Component2219>{`咖啡馆`}</Component2219><Component2220>{`灵感与惊喜更常出现`}</Component2220></Component2221></Component2222><Component2241 className={`ef-feed`}><Component2225 className={`ef-section-title`}><Component2223>{`情绪条目`}</Component2223><Component2224>{l.length}{` 条`}</Component2224></Component2225>{l.map((t, n) => <Component2240 className={`ef-feed-card`} type={`button`} style={{
          "--emo-color": t.emotion.color,
          "--delay": `${n * 0.04}s`
        }} onClick={() => e(`/checkin-detail/${t.recordId}`)} key={t.id}><Component2228 className={`ef-feed-date`}><Component2226>{t.date.split(`-`)[1]}</Component2226><Component2227>{t.date.split(`-`)[0]}{`月`}</Component2227></Component2228><Component2229 className={`ef-feed-cover`} src={t.poi.image} alt={``} /><Component2239 className={`ef-feed-main`}><Component2233 className={`ef-feed-kicker`}><Component2231><Component2230 src={t.emotion.picUrl} alt={``} />{t.emotion.label}</Component2231><Component2232>{t.weekday}{` `}{t.time}</Component2232></Component2233><Component2234>{t.title}</Component2234><Component2235>{t.poi.name}{` · `}{t.businessArea}</Component2235><Component2236>{t.copy}</Component2236><Component2238 className={`ef-feed-tags`}>{t.meta.slice(0, 3).map(e => <Component2237 key={e}>{e}</Component2237>)}</Component2238></Component2239></Component2240>)}</Component2241></Component2242>;
  }
  function YK(e) {
    let t = [...e.reduce((e, t) => {
      e.set(t.emotion.id, (e.get(t.emotion.id) || 0) + 1);
      return e;
    }, new Map()).entries()].sort((e, t) => t[1] - e[1])[0]?.[0];
    return UK.find(e => e.id === t) || H.peaceful;
  }
  function XK() {
    const Component2243 = `path`;
    const Component2244 = `svg`;
    return <Component2244 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2243 d={`M15.5 4.5 8 12l7.5 7.5`} /></Component2244>;
  }
  var ZK = [{
    id: `all`,
    label: `全部`,
    sub: `地点`
  }, {
    id: `checked`,
    label: `打卡过`,
    sub: `我`
  }, {
    id: `saved`,
    label: `收藏过`,
    sub: `我`
  }, {
    id: `reviewed`,
    label: `评价过`,
    sub: `我`
  }, {
    id: `friendChecked`,
    label: `好友打卡过`,
    sub: `好友`
  }, {
    id: `friendSaved`,
    label: `好友收藏过`,
    sub: `好友`
  }, {
    id: `friendReviewed`,
    label: `好友评价过`,
    sub: `好友`
  }];
  var QK = [{
    id: `city`,
    label: `城市`,
    values: [`全部`, `上海`, `温岭市`]
  }, {
    id: `category`,
    label: `类目`,
    values: [`全部`, `美食`, `咖啡`, `散步`]
  }];
  var $K = {
    checked: {
      label: `我打卡过`,
      short: `打卡过`,
      tone: `#ff6b16`
    },
    saved: {
      label: `我收藏过`,
      short: `收藏过`,
      tone: `#8b5cf6`
    },
    reviewed: {
      label: `我评价过`,
      short: `评价过`,
      tone: `#20c997`
    },
    friendChecked: {
      label: `好友打卡过`,
      short: `好友打卡过`,
      tone: `#38bdf8`
    },
    friendSaved: {
      label: `好友收藏过`,
      short: `好友收藏过`,
      tone: `#f59e0b`
    },
    friendReviewed: {
      label: `好友评价过`,
      short: `好友评价过`,
      tone: `#ec4899`
    }
  };
  var eq = [`checked`, `saved`, `reviewed`];
  var tq = {
    friendChecked: `打卡过`,
    friendSaved: `收藏过`,
    friendReviewed: `评价过`
  };
  var nq = {
    friendChecked: `打卡过`,
    friendSaved: `收藏过`,
    friendReviewed: `评价过`
  };
  var rq = {
    peets: {
      selfActions: [{
        type: `checked`,
        detail: `打卡 8 次`,
        latest: `04-29 · 平静`,
        emotion: H.peaceful,
        records: [{
          date: `04-29`,
          time: `16:20`,
          emotion: H.peaceful,
          note: `靠窗位`
        }, {
          date: `04-18`,
          time: `15:06`,
          emotion: H.healing,
          note: `雨停后`
        }, {
          date: `03-21`,
          time: `10:32`,
          emotion: H.surprised,
          note: `新品豆`
        }]
      }, {
        type: `saved`,
        detail: `常去咖啡馆`,
        latest: `收藏于 03-18`
      }, {
        type: `reviewed`,
        detail: `写过短评`,
        latest: `04-29`,
        rating: 4.6,
        review: `靠窗位安静，拿铁稳定，适合下午办公。`
      }],
      friendActions: [{
        type: `friendChecked`,
        friend: `小鹿`,
        avatar: `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop`,
        latest: `昨天 16:20`,
        emotion: H.peaceful,
        note: `她说靠窗位很安静`
      }, {
        type: `friendReviewed`,
        friend: `小满`,
        avatar: `https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop`,
        latest: `今天 09:18`,
        rating: 4.5,
        note: `评价：靠窗位适合办公`
      }, {
        type: `friendSaved`,
        friend: `阿泽`,
        avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop`,
        latest: `也收藏了`,
        note: `准备周末去`
      }],
      recordId: `peets-single-poi`
    },
    "lin-shop": {
      selfActions: [{
        type: `checked`,
        detail: `来过 3 次`,
        latest: `02-14 · 满足`,
        emotion: H.satisfied,
        records: [{
          date: `02-14`,
          time: `19:42`,
          emotion: H.satisfied,
          note: `聚餐`
        }, {
          date: `01-22`,
          time: `18:18`,
          emotion: H.peaceful,
          note: `不赶`
        }, {
          date: `12-31`,
          time: `20:06`,
          emotion: H.satisfied,
          note: `跨年饭`
        }]
      }, {
        type: `saved`,
        detail: `家庭聚餐备选`,
        latest: `收藏于 02-14`
      }, {
        type: `reviewed`,
        detail: `评价过菜品`,
        latest: `02-14`,
        rating: 4.7,
        review: `浙菜稳定，包厢舒服，适合家人一起吃。`
      }],
      friendActions: [{
        type: `friendChecked`,
        friend: `阿泽`,
        avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop`,
        latest: `02-18 19:10`,
        emotion: H.satisfied,
        note: `他也觉得适合聚餐`
      }, {
        type: `friendSaved`,
        friend: `小鹿`,
        avatar: `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop`,
        latest: `收藏为聚餐备选`,
        note: `想下次带家人去`
      }, {
        type: `friendReviewed`,
        friend: `阿泽`,
        avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop`,
        latest: `给过 4.5 分`,
        rating: 4.5,
        note: `服务很稳`
      }],
      recordId: null
    },
    river: {
      selfActions: [{
        type: `checked`,
        detail: `打卡 9 次`,
        latest: `04-29 · 平静`,
        emotion: H.peaceful,
        records: [{
          date: `04-29`,
          time: `21:08`,
          emotion: H.peaceful,
          note: `江风`
        }, {
          date: `04-21`,
          time: `20:03`,
          emotion: H.healing,
          note: `夜跑`
        }, {
          date: `04-02`,
          time: `18:36`,
          emotion: H.peaceful,
          note: `散步`
        }]
      }, {
        type: `saved`,
        detail: `散步路线`,
        latest: `收藏于 04-02`
      }],
      friendActions: [{
        type: `friendChecked`,
        friend: `小鹿`,
        avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop`,
        latest: `04-28 18:42`,
        emotion: H.healing,
        note: `她散步后感觉治愈`
      }, {
        type: `friendChecked`,
        friend: `老张`,
        avatar: `https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=80&h=80&fit=crop`,
        latest: `04-21 20:03`,
        emotion: H.peaceful,
        note: `夜跑后留下平静`
      }, {
        type: `friendSaved`,
        friend: `小鹿`,
        avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop`,
        latest: `收藏为周末路线`,
        note: `想傍晚再去`
      }, {
        type: `friendReviewed`,
        friend: `阿泽`,
        avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop`,
        latest: `评价：夜景很稳`,
        rating: 4.6,
        note: `适合饭后散步`
      }],
      recordId: `yangpu-river-steps`
    },
    garden: {
      selfActions: [{
        type: `saved`,
        detail: `露台备选`,
        latest: `小鹿推荐后收藏`
      }],
      friendActions: [{
        type: `friendChecked`,
        friend: `小鹿`,
        avatar: `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop`,
        latest: `04-20 20:16`,
        emotion: H.healing,
        note: `她说适合晴天晚上`
      }, {
        type: `friendSaved`,
        friend: `阿泽`,
        avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop`,
        latest: `收藏了露台位`,
        note: `想带朋友去拍照`
      }, {
        type: `friendReviewed`,
        friend: `小鹿`,
        avatar: `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop`,
        latest: `评价：露台舒服`,
        rating: 4.8,
        note: `推荐露台位`
      }],
      recordId: `wukang-photo-spot`
    },
    avoid: {
      selfActions: [{
        type: `checked`,
        detail: `去过 1 次`,
        latest: `雨天排队 48 分钟`,
        emotion: H.tired,
        records: [{
          date: `04-12`,
          time: `21:32`,
          emotion: H.tired,
          note: `排队久`
        }]
      }, {
        type: `reviewed`,
        detail: `写过体验`,
        latest: `04-12`,
        rating: 2.4,
        review: `雨天排队太久，体验比较疲惫，不建议赶时间去。`
      }],
      friendActions: [{
        type: `friendChecked`,
        friend: `老张`,
        avatar: `https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=80&h=80&fit=crop`,
        latest: `04-12 21:32`,
        emotion: H.tired,
        note: `他也觉得太累`
      }, {
        type: `friendReviewed`,
        friend: `老张`,
        avatar: `https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=80&h=80&fit=crop`,
        latest: `评价：排队太久`,
        rating: 2.2,
        note: `雨天不建议去`
      }],
      recordId: `wujiaochang-late`
    }
  };
  function iq() {
    return Wr.map(e => {
      let t = rq[e.id] || {};
      let n = t.selfActions || [];
      let r = t.friendActions || [];
      return {
        ...e,
        selfActions: n,
        friendActions: r,
        recordId: t.recordId,
        allActions: [...n, ...r]
      };
    });
  }

  APP.$G = $G;
  APP.$K = $K;
  APP.$W = $W;
  APP.AG = AG;
  APP.AK = AK;
  APP.BG = BG;
  APP.BK = BK;
  APP.CG = CG;
  APP.CK = CK;
  APP.DG = DG;
  APP.DK = DK;
  APP.EG = EG;
  APP.EK = EK;
  APP.FG = FG;
  APP.FK = FK;
  APP.GG = GG;
  APP.GK = GK;
  APP.HG = HG;
  APP.HK = HK;
  APP.IG = IG;
  APP.IK = IK;
  APP.JG = JG;
  APP.EmotionFootprintPage = EmotionFootprintPage;
  APP.JW = JW;
  APP.KG = KG;
  APP.KK = KK;
  APP.LG = LG;
  APP.LK = LK;
  APP.MG = MG;
  APP.MK = MK;
  APP.NG = NG;
  APP.NK = NK;
  APP.OG = OG;
  APP.OK = OK;
  APP.PG = PG;
  APP.EmotionHeatmapPage = EmotionHeatmapPage;
  APP.QG = QG;
  APP.QK = QK;
  APP.QW = QW;
  APP.RG = RG;
  APP.RK = RK;
  APP.SG = SG;
  APP.SK = SK;
  APP.TG = TG;
  APP.TK = TK;
  APP.UG = UG;
  APP.UK = UK;
  APP.VG = VG;
  APP.VK = VK;
  APP.WG = WG;
  APP.WK = WK;
  APP.XG = XG;
  APP.XK = XK;
  APP.XW = XW;
  APP.YG = YG;
  APP.YK = YK;
  APP.YW = YW;
  APP.ZG = ZG;
  APP.ZK = ZK;
  APP.ZW = ZW;
  APP.CheckinMapPage = CheckinMapPage;
  APP._Component79 = _Component79;
  APP._Component80 = _Component80;
  APP._Component81 = _Component81;
  APP._Component82 = _Component82;
  APP._Component83 = _Component83;
  APP._Component84 = _Component84;
  APP._Component85 = _Component85;
  APP._Component86 = _Component86;
  APP._Component87 = _Component87;
  APP._Component88 = _Component88;
  APP._Component89 = _Component89;
  APP._Component90 = _Component90;
  APP._Component91 = _Component91;
  APP._Component92 = _Component92;
  APP._G = _G;
  APP._K = _K;
  APP.aG = aG;
  APP.bG = bG;
  APP.cK = cK;
  APP.dK = dK;
  APP.eK = eK;
  APP.eq = eq;
  APP.fG = fG;
  APP.hG = hG;
  APP.hK = hK;
  APP.iG = iG;
  APP.iK = iK;
  APP.iq = iq;
  APP.jK = jK;
  APP.kG = kG;
  APP.kK = kK;
  APP.lG = lG;
  APP.lK = lK;
  APP.mG = mG;
  APP.mK = mK;
  APP.nG = nG;
  APP.nK = nK;
  APP.nq = nq;
  APP.oG = oG;
  APP.pG = pG;
  APP.qG = qG;
  APP.qK = qK;
  APP.qW = qW;
  APP.rG = rG;
  APP.rK = rK;
  APP.rq = rq;
  APP.tG = tG;
  APP.tK = tK;
  APP.tq = tq;
  APP.uG = uG;
  APP.uK = uK;
  APP.vG = vG;
  APP.wG = wG;
  APP.xG = xG;
  APP.yG = yG;
  APP.zG = zG;
}
