// MyCheckinsPage
import type { LegacyAppNamespace } from '../types/legacy-app';
import type { LegacyAny } from '../types/legacy-runtime';
import { registerMyCheckinsComponents } from '../components/my-checkins';
import { registerMyCheckinsMockData } from '../data/my-checkins-mock';

export default function registerMyCheckinsPage(APP: LegacyAppNamespace) {
  const F = APP.F;
  const I = APP.I;
  const L = APP.L;
  const a = APP.a;
  const e = APP.e;
  const n = APP.n;
  const r = APP.r;
  const t = APP.t;
  const A = APP.A;
  const D = APP.D;
  const E = APP.E;
  const M = APP.M;
  const O = APP.O;
  const P = APP.P;
  const S = APP.S;
  const c = APP.c;
  const d = APP.d;
  const f = APP.f;
  const g = APP.g;
  const h = APP.h;
  const k = APP.k;
  const l = APP.l;
  const m = APP.m;
  const p = APP.p;
  const u = APP.u;
  const w = APP.w;
  const x = APP.x;
  const o = APP.o;
  const y = APP.y;
  registerMyCheckinsMockData(APP);

  const MoodFilterBar = APP.MoodFilterBar;
  const Cm = APP.Cm;
  const Do = APP.Do;
  const Hr = APP.Hr;
  const Id = APP.Id;
  const Jm = APP.Jm as string;
  const Km = APP.Km as LegacyAny[];
  const Or = APP.Or;
  const Qm = APP.Qm as string[];
  const Qp = APP.Qp;
  const Qr = APP.Qr;
  const Sm = APP.Sm;
  const Ur = APP.Ur as LegacyAny;
  const V = APP.V;
  const Xm = APP.Xm as string[];
  const Ym = APP.Ym as string[];
  const Zm = APP.Zm as Record<string, number>;
  const CheckinTimelineList = APP.CheckinTimelineList;
  const $m = APP.$m as Record<string, LegacyAny>;
  const ah = APP.ah;
  const as = APP.as;
  const b = APP.b;
  const ch = APP.ch as LegacyAny[];
  const eh = APP.eh;
  const el = APP.el;
  const fp = APP.fp;
  const id = APP.id;
  const ih = APP.ih;
  const is = APP.is;
  const it = APP.it;
  const js = APP.js;
  const lh = APP.lh as Record<string, LegacyAny[]>;
  const lo = APP.lo;
  const mc = APP.mc;
  const nh = APP.nh as number;
  const oh = APP.oh;
  const or = APP.or;
  const qm = APP.qm as number;
  const rh = APP.rh as string;
  const sh = APP.sh as LegacyAny[];
  const ss = APP.ss;
  const th = APP.th;
  const to = APP.to;
  const v = APP.v;
  const vm = APP.vm;
  const wm = APP.wm;
  const {
    buildCalendarDays,
    resolveTimelineYear,
    resolveReviewBackground,
    LifeInsightSheet,
    MonthReplayPanel,
    CheckinRewardOverlay,
    CheckinFilterSheet,
    ChevronBackIcon,
    FilterLinesIcon,
    FeatureTypeIcon,
    PrivacySettingsIcon,
    PlaceManageIcon,
  } = registerMyCheckinsComponents(APP);

  function MyCheckinsPage({
    onOpenLBS: e
  }) {
    let t = it();
    let [n, r] = (0, v.useState)(Jm);
    let [i, a] = (0, v.useState)({});
    let [o, s] = (0, v.useState)(`all`);
    let [c, l] = (0, v.useState)([]);
    let [u, d] = (0, v.useState)([]);
    let [f, p] = (0, v.useState)(rh);
    let [m, h] = (0, v.useState)(nh);
    let [g, _] = (0, v.useState)(false);
    let [y, b] = (0, v.useState)(false);
    let [x, S] = (0, v.useState)(null);
    let [C, w] = (0, v.useState)(false);
    let [T, E] = (0, v.useState)(false);
    let [D, O] = (0, v.useState)(null);
    let [k, A] = (0, v.useState)(null);
    let [j, M] = (0, v.useState)(false);
    let [N, P] = (0, v.useState)(``);
    let ee = (0, v.useRef)(null);
    let F = (0, v.useRef)(null);
    let I = (0, v.useRef)(null);
    let te = (0, v.useRef)(null);
    let ne = (0, v.useMemo)(() => Km.map((e, t) => ({
      ...e,
      timelineYear: resolveTimelineYear(e, t),
      ...(i[e.id] || {})
    })), [i]);
    let re = $m[n] || $m[Jm];
    let ie = lh[n] || lh[Jm];
    let ae = ie[0];
    let oe = ie.find(e => e.id === D) || null;
    let se = sh.find(e => e.id === k) || null;
    let L = (0, v.useMemo)(() => Ym.includes(n) ? Ym : [Ym[0], Ym[1], n], [n]);
    let R = L.indexOf(n);
    let z = n === Jm;
    let ce = (0, v.useMemo)(() => buildCalendarDays(n, re), [n, re]);
    let le = (0, v.useMemo)(() => {
      let e = Array.isArray(c) ? c : [];
      let t = Array.isArray(u) ? u : [];
      return ne.filter(n => {
        let r = t.length === 0 || t.includes(n.city);
        let i = o === `all` || o === `missing` && !n.emotion || n.emotion?.id === o;
        let a = e.length === 0 || e.some(e => vm(n, e));
        let s = f === rh || n.timelineYear === f;
        return r && i && a && s;
      });
    }, [o, u, c, f, ne]);
    let ue = (0, v.useMemo)(() => le.slice(0, m), [le, m]);
    let de = (0, v.useMemo)(() => [...new Set(ne.map(e => e.timelineYear))].filter(Boolean).sort((e, t) => Number(t) - Number(e)), [ne]);
    let fe = (0, v.useMemo)(() => x ? ne.find(e => e.id === x.recordId) : null, [x, ne]);
    let pe = m < le.length;
    let me = u.length + c.length + (f === rh ? 0 : 1);
    (0, v.useEffect)(() => () => {
      if (I.current) {
        window.clearTimeout(I.current);
      }
      window.clearTimeout(te.current);
    }, []);
    (0, v.useEffect)(() => {
      let e = F.current;
      let t = ee.current;
      if (!e || !t || !pe || g || typeof IntersectionObserver > `u`) {
        return;
      }
      let n = new IntersectionObserver(e => {
        if (!!e.some(e => e.isIntersecting) && !g) {
          _(true);
          I.current = window.setTimeout(() => {
            h(e => Math.min(e + nh, le.length));
            _(false);
            I.current = null;
          }, 920);
        }
      }, {
        root: t,
        rootMargin: `0px 0px 20px`,
        threshold: 0.01
      });
      n.observe(e);
      return () => n.disconnect();
    }, [le.length, pe, g]);
    let he = () => {
      I.current &&= (window.clearTimeout(I.current), null);
      h(nh);
      _(false);
    };
    let ge = e => {
      r(e);
      E(false);
      w(false);
    };
    let _e = e => {
      M(false);
      t(e);
    };
    let ve = e => {
      s(e);
      he();
    };
    let ye = e => {
      wm(d, e);
      he();
    };
    let be = e => {
      wm(l, e);
      he();
    };
    let xe = e => {
      p(e);
      he();
    };
    let Se = () => {
      d([]);
      l([]);
      p(rh);
      he();
    };
    let Ce = e => {
      window.clearTimeout(te.current);
      P(e);
      te.current = window.setTimeout(() => P(``), 1800);
    };
    let we = (e, t) => {
      S({
        recordId: e.id,
        type: t
      });
    };
    const Component1400 = `button`;
    const Component1401 = `h1`;
    const Component1402 = `button`;
    const Component1403 = `span`;
    const Component1404 = `button`;
    const Component1405 = `span`;
    const Component1406 = `button`;
    const Component1407 = `span`;
    const Component1408 = `button`;
    const Component1409 = `span`;
    const Component1410 = `button`;
    const Component1411 = `div`;
    const Component1412 = `div`;
    const Component1413 = `header`;
    const Component1414 = `span`;
    const Component1415 = `span`;
    const Component1416 = `img`;
    const Component1417 = `i`;
    const Component1418 = `div`;
    const Component1419 = `span`;
    const Component1420 = `h2`;
    const Component1421 = `p`;
    const Component1422 = `div`;
    const Component1423 = `div`;
    const Component1424 = `i`;
    const Component1425 = `i`;
    const Component1426 = `i`;
    const Component1427 = `div`;
    const Component1428 = `span`;
    const Component1429 = `strong`;
    const Component1430 = `p`;
    const Component1431 = `i`;
    const Component1432 = `button`;
    const Component1433 = `div`;
    const Component1434 = `strong`;
    const Component1435 = `span`;
    const Component1436 = `article`;
    const Component1437 = `div`;
    const Component1438 = `section`;
    const Component1439 = `span`;
    const Component1440 = `b`;
    const Component1441 = `em`;
    const Component1442 = `button`;
    const Component1443 = `b`;
    const Component1444 = `button`;
    const Component1445 = `div`;
    const Component1446 = `span`;
    const Component1447 = `b`;
    const Component1448 = `em`;
    const Component1449 = `button`;
    const Component1450 = `div`;
    const Component1451 = `div`;
    const Component1452 = `div`;
    const Component1453 = `span`;
    const Component1454 = `strong`;
    const Component1455 = `em`;
    const Component1456 = `article`;
    const Component1457 = `span`;
    const Component1458 = `strong`;
    const Component1459 = `em`;
    const Component1460 = `article`;
    const Component1461 = `span`;
    const Component1462 = `small`;
    const Component1463 = `i`;
    const Component1464 = `em`;
    const Component1465 = `button`;
    const Component1466 = `span`;
    const Component1467 = `img`;
    const Component1468 = `strong`;
    const Component1469 = `div`;
    const Component1470 = `p`;
    const Component1471 = `article`;
    const Component1472 = `aside`;
    const Component1473 = `h2`;
    const Component1474 = `p`;
    const Component1475 = `div`;
    const Component1476 = `button`;
    const Component1477 = `div`;
    const Component1478 = `span`;
    const Component1479 = `span`;
    const Component1480 = `img`;
    const Component1481 = `button`;
    const Component1482 = `div`;
    const Component1483 = `div`;
    const Component1484 = `div`;
    const Component1485 = `section`;
    const Component1486 = `span`;
    const Component1487 = `b`;
    const Component1488 = `em`;
    const Component1489 = `strong`;
    const Component1490 = `span`;
    const Component1491 = `div`;
    const Component1492 = `small`;
    const Component1493 = `button`;
    const Component1494 = `section`;
    const Component1495 = `img`;
    const Component1496 = `i`;
    const Component1497 = `div`;
    const Component1498 = `span`;
    const Component1499 = `h2`;
    const Component1500 = `p`;
    const Component1501 = `strong`;
    const Component1502 = `span`;
    const Component1503 = `i`;
    const Component1504 = `button`;
    const Component1505 = `div`;
    const Component1506 = `div`;
    const Component1507 = `section`;
    const Component1508 = `span`;
    const Component1509 = `h2`;
    const Component1510 = `div`;
    const Component1511 = `button`;
    const Component1512 = `div`;
    const Component1513 = `div`;
    const Component1514 = `i`;
    const Component1515 = `span`;
    const Component1516 = `b`;
    const Component1517 = `b`;
    const Component1518 = `div`;
    const Component1519 = `div`;
    const Component1520 = `section`;
    const Component1521 = `div`;
    const Component1522 = `button`;
    const Component1523 = `div`;
    const Component1524 = `div`;
    const Component1525 = `main`;
    return <Component1525 className={`my-checkins-page`}><Component1521 className={`my-checkins-scroll`} ref={ee}><Component1413 className={`mc-nav`}><Component1400 className={`mc-nav-back`} type={`button`} aria-label={`返回`} onClick={() => t(-1)}><ChevronDownIcon /></Component1400><Component1401>{`我的打卡`}</Component1401><Component1412 className={`mc-nav-actions`}><Component1402 className={`mc-nav-primary`} type={`button`} onClick={e}>{`打卡`}</Component1402><Component1404 className={`mc-nav-more ${j ? `active` : ``}`} type={`button`} aria-label={`更多设置`} aria-expanded={j} onClick={() => M(e => !e)}><Component1403>{`...`}</Component1403></Component1404>{j && <Component1411 className={`mc-nav-menu`} role={`menu`} aria-label={`更多设置`}><Component1406 type={`button`} role={`menuitem`} onClick={() => _e(`/footprint-privacy`)}><PrivacySettingsIcon /><Component1405>{`隐私设置`}</Component1405></Component1406><Component1408 type={`button`} role={`menuitem`} onClick={() => _e(`/place-library`)}><PlaceManageIcon /><Component1407>{`地点管理`}</Component1407></Component1408><Component1410 type={`button`} role={`menuitem`} onClick={() => {
                M(false);
                b(true);
              }}><ChevronRightSmallIcon /><Component1409>{`筛选记录`}</Component1409></Component1410></Component1411>}</Component1412></Component1413><Component1438 className={`mc-life-card`}><Component1414 className={`mc-life-aura mc-life-aura-one`} /><Component1415 className={`mc-life-aura mc-life-aura-two`} /><Component1423 className={`mc-life-head`}><Component1418 className={`mc-life-avatar`}><Component1416 src={`https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop`} alt={``} /><Component1417 /></Component1418><Component1422><Component1419>{`生活画像 · 本月自动生成`}</Component1419><Component1420>{Ur.title}</Component1420><Component1421>{`你的打卡正在长成一张带心情的城市地图`}</Component1421></Component1422></Component1423><Component1427 className={`mc-life-orbit`} aria-hidden={`true`}><Component1424 /><Component1425 /><Component1426 /></Component1427><Component1433 className={`mc-life-lines`}>{sh.map(e => <Component1432 type={`button`} style={{
              "--life-tone": e.tone
            }} onClick={() => A(e.id)} aria-label={`查看${e.label}数据解释`} key={e.id}><Component1428>{e.label}</Component1428><Component1429>{e.value}</Component1429><Component1430>{e.desc}</Component1430><Component1431 aria-hidden={`true`}>{`›`}</Component1431></Component1432>)}</Component1433><Component1437 className={`mc-life-stats`}>{Ur.stats.map(e => <Component1436 key={e.label}><Component1434>{e.value}</Component1434><Component1435>{e.label}</Component1435></Component1436>)}</Component1437></Component1438><Component1485 className={`mc-calendar-card`}><Component1452 className={`mc-month-tabs-wrap`}><Component1445 className={`mc-month-tabs`} style={{
              "--active-month-index": Math.max(R, 0)
            }}><Component1439 className={`mc-month-tabs-glow`} />{L.map(e => <Component1442 className={n === e ? `active` : ``} type={`button`} onClick={() => ge(e)} key={e}><Component1440>{e}</Component1440><Component1441>{$m[e].recordDays}{`天`}</Component1441></Component1442>)}<Component1444 className={`mc-month-more ${T ? `active` : ``}`} type={`button`} aria-label={`选择更多月份`} aria-expanded={T} onClick={() => E(e => !e)}><Component1443>{`...`}</Component1443></Component1444></Component1445>{T && <Component1451 className={`mc-month-popover`}><Component1446>{`更多月份`}</Component1446><Component1450>{Xm.map(e => <Component1449 className={n === e ? `active` : ``} type={`button`} onClick={() => ge(e)} key={e}><Component1447>{e}</Component1447><Component1448>{$m[e].recordDays}{`天`}</Component1448></Component1449>)}</Component1450></Component1451>}</Component1452><Component1484 className={`mc-calendar-dashboard`}><Component1472 className={`mc-calendar-side`}><Component1456 className={`mc-checkin-stat is-streak`}><Component1453>{`连续打卡`}</Component1453><Component1454>{re.streak}</Component1454><Component1455>{`天`}</Component1455></Component1456><Component1460 className={`mc-checkin-stat`}><Component1457>{`本月累计`}</Component1457><Component1458>{re.recordDays}</Component1458><Component1459>{`天`}</Component1459></Component1460>{z ? <Component1465 className={`mc-reward-entry`} type={`button`} onClick={() => w(true)}><Component1461>{`5月限时挑战`}</Component1461><Component1462>{`最高抽 iPhone`}</Component1462><Component1463 style={{
                  width: `${Math.min(re.energy, 100)}%`
                }} /><Component1464>{re.recordDays}{`/30天`}</Component1464></Component1465> : <Component1471 className={`mc-top-mood-card`} style={{
                "--month-mood-tone": re.topMood.color,
                "--month-mood-bg": re.topMood.bg
              }}><Component1466>{`本月最频繁心情`}</Component1466><Component1469><Component1467 src={re.topMood.picUrl} alt={``} /><Component1468>{re.topMood.label}</Component1468></Component1469><Component1470>{re.topMoodDesc}</Component1470></Component1471>}</Component1472><Component1483 className={`mc-calendar-main`}><Component1477 className={`mc-calendar-head`}><Component1475><Component1473>{`打卡日历`}</Component1473><Component1474>{re.summary}</Component1474></Component1475><Component1476 type={`button`} onClick={() => t(`/emotion-footprint`)}>{`情绪日历`}</Component1476></Component1477><Component1482 className={`mc-calendar-grid`}>{Qm.map(e => <Component1478 className={`mc-weekday`} key={e}>{e}</Component1478>)}{ce.map(e => e.blank ? <Component1479 className={`mc-calendar-blank`} key={e.key} /> : <Component1481 className={e.checked ? `checked` : ``} type={`button`} aria-label={`${n}${e.day}日${e.checked ? `，${e.emotion.label}` : ``}`} onClick={() => e.checked && e.detailId && t(`/checkin-detail/${e.detailId}`)} style={e.checked ? {
                  "--day-color": e.emotion.color,
                  "--day-bg": e.emotion.bg
                } : undefined} key={e.key}>{e.checked ? <Component1480 src={e.emotion.picUrl} alt={``} /> : e.day}</Component1481>)}</Component1482></Component1483></Component1484></Component1485><Component1494 className={`mc-feature-grid`}>{ch.map(e => <Component1493 type={`button`} style={{
            "--feature-tone": e.tone
          }} onClick={() => t(e.route)} key={e.label}><Component1486 className={`mc-feature-light`} /><Component1487><MoodFilterBar type={e.icon} /></Component1487><Component1491><Component1488>{e.mark}</Component1488><Component1489>{e.label}</Component1489><Component1490>{e.desc}</Component1490></Component1491><Component1492>{e.stat}</Component1492></Component1493>)}</Component1494><Component1507 className={`mc-insight-card`} style={{
          "--review-tone": ae.tone,
          "--review-bg": resolveReviewBackground(ae)
        }}><Component1497 className={`mc-insight-orb`}><Component1495 src={ae.icon} alt={``} /><Component1496 /></Component1497><Component1506 className={`mc-insight-copy`}><Component1498>{`本月回看 · `}{n}</Component1498><Component1499>{ae.title}</Component1499><Component1500>{ae.desc}</Component1500><Component1505 className={`mc-insight-stats`}>{ie.map(e => <Component1504 className={`mc-insight-stat-card`} type={`button`} style={{
                "--review-card-tone": e.tone
              }} onClick={() => O(e.id)} aria-label={`查看${n}${e.label}回看`} key={e.id}><Component1501>{e.value}</Component1501><Component1502>{e.label}</Component1502><Component1503 aria-hidden={`true`}>{`›`}</Component1503></Component1504>)}</Component1505></Component1506></Component1507><Component1520 className={`mc-timeline-section`}><Component1512 className={`mc-section-head`}><Component1510><Component1508>{`时间线`}</Component1508><Component1509>{`我的打卡记录`}</Component1509></Component1510><Component1511 type={`button`} onClick={() => t(`/checkin-map`)}>{`地图`}</Component1511></Component1512><Component1513 className={`mc-timeline-filter-sticky`}><MoodFilterBar activeMoodId={o} activeFilterCount={me} onMoodChange={ve} onFilterOpen={() => b(true)} className={`mc-mood-filter-module`} /></Component1513><CheckinTimelineList records={ue} onSupplementLocation={e => we(e, `location`)} onSupplementMood={e => we(e, `mood`)} onOpenRecord={e => t(`/checkin-detail/${e.id}`)} onOpenItem={(e, n) => t(e.route || Qr(e.poiId || n.primaryPoiId))} />{le.length > 0 && <Component1519 className={`mc-timeline-loader ${g ? `is-loading` : pe ? `is-idle` : `is-complete`}`} ref={F} aria-live={`polite`}><Component1514 /><Component1515>{g ? `正在加载更多打卡` : pe ? `继续下滑加载更多` : `已展示全部打卡记录`}</Component1515>{g && <Component1518 className={`mc-timeline-loading-bars`} aria-hidden={`true`}><Component1516 /><Component1517 /></Component1518>}</Component1519>}</Component1520>{y && <TimelineRecordCard selectedCities={u} selectedFootprintTypes={c} selectedYear={f} yearOptions={de} onCityToggle={ye} onFootprintTypeToggle={be} onYearChange={xe} onClear={Se} onClose={() => b(false)} />}</Component1521>{x?.type === `mood` && fe && <Component1523 className={`mc-supplement-layer`}><Component1522 className={`mc-supplement-backdrop`} type={`button`} aria-label={`关闭心情补充`} onClick={() => S(null)} /><Or className={`mc-supplement-emotion-popover`} title={`补充心情`} selectedEmotionId={fe.emotion?.id} currentEmotion={fe.emotion} empty={!fe.emotion} onSelect={e => {
          if (!!fe && !!e) {
            a(t => ({
              ...t,
              [fe.id]: {
                ...(t[fe.id] || {}),
                emotion: e
              }
            }));
            S(null);
            Ce(`已补充心情：${e.label}`);
          }
        }} /></Component1523>}{x?.type === `location` && fe && <Qp defaultTab={`checkin`} checkinActionLabel={Sm(fe) ? `打卡` : `补充`} onClose={() => S(null)} onComplete={(e, t) => {
        if (!fe) {
          return;
        }
        let n = fe;
        let r = Sm(n);
        if (t && !r) {
          a(e => {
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
        Ce(t?.name ? `${e}：${t.name}` : e || `已完成`);
      }} />}{C && <CheckinRewardOverlay profile={re} onClose={() => w(false)} onOpenLBS={e} />}{oe && <MonthReplayPanel month={n} item={oe} records={ne} onClose={() => O(null)} onOpenMap={() => {
        O(null);
        t(`/checkin-map`);
      }} onOpenRecord={e => {
        O(null);
        t(`/checkin-detail/${e.id}`);
      }} />}{se && <LifeInsightSheet item={se} onClose={() => A(null)} />}{N && <Component1524 className={`mc-toast`}>{N}</Component1524>}</Component1525>;
  }

  APP.MyCheckinsPage = MyCheckinsPage;
}
