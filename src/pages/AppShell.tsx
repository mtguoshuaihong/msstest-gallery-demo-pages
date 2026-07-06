// AppShell
import type { LegacyAppNamespace } from '../types/legacy-app';
import type { LegacyAny } from '../types/legacy-runtime';

export default function registerAppShell(APP: LegacyAppNamespace) {
  const $f = APP.$f;
  const $n = APP.$n;
  const b = APP.b;
  const e = APP.e;
  const o = APP.o;
  const r = APP.r;
  const t = APP.t;
  const y = APP.y;
  const d = APP.d;
  const l = APP.l;
  const s = APP.s;
  const u = APP.u;
  const FoodChannelPage = APP.FoodChannelPage;
  const At = APP.At;
  const StatusBar = APP.StatusBar;
  const NotePublishPage = APP.NotePublishPage;
  const NoteDetailPage = APP.NoteDetailPage;
  const RouteSharePage = APP.RouteSharePage;
  const HomePage = APP.HomePage;
  const SceneSelectPage = APP.SceneSelectPage;
  const CheckinDetailPage = APP.CheckinDetailPage;
  const EmotionFootprintPage = APP.EmotionFootprintPage;
  const NearbyResonancePage = APP.NearbyResonancePage;
  const FootprintCameraPage = APP.FootprintCameraPage;
  const SurfaceLayer = APP.SurfaceLayer;
  const Mt = APP.Mt;
  const DealDetailPage = APP.DealDetailPage;
  const ReviewDetailPage = APP.ReviewDetailPage;
  const EmotionHeatmapPage = APP.EmotionHeatmapPage;
  const InitPage = APP.InitPage;
  const FootprintPrivacyPage = APP.FootprintPrivacyPage;
  const UX = APP.UX;
  const CheckinPage = APP.CheckinPage;
  const WX = APP.WX;
  const CheckinSuccessPage = APP.CheckinSuccessPage;
  const Zn = APP.Zn;
  const PoiDetailPage = APP.PoiDetailPage;
  const LbsSuccessPage = APP.LbsSuccessPage;
  const MyCheckinsPage = APP.MyCheckinsPage;
  const CheckinMapPage = APP.CheckinMapPage;
  const PlaceLibraryPage = APP.PlaceLibraryPage;
  const MyPlaceMapPage = APP.MyPlaceMapPage;
  const CheckinRoutePage = APP.CheckinRoutePage;
  const LbsCheckinPage = APP.LbsCheckinPage;
  const FootprintStatsPage = APP.FootprintStatsPage;
  const cr = APP.cr;
  const eh = APP.eh;
  const fp = APP.fp;
  const id = APP.id;
  const is = APP.is;
  const it = APP.it;
  const my = APP.my;
  const nr = APP.nr;
  const tt = APP.tt;
  const v = APP.v;
  var GX = new Map();
  var KX = [`.checkin-detail-page`, `.poi-scroll`, `.my-checkins-scroll`, `.fp-panel-body`, `.home-content`, `.mine-scroll`, `.place-library-page`, `.my-place-map-page`, `.emotion-footprint-page`, `.footprint-tool-page`, `.consumer-page`, `.lbs-success-v2-scroll`, `.nr-v2-sheet`, `.eh-sheet`, `.cr-sheet`, `.food-page`, `.scene-select-page`, `.page-scroll`];
  function AppShell() {
    let e = it();
    let t = tt();
    let [n, r] = (0, v.useState)(`idle`);
    let [i, a] = (0, v.useState)(null);
    let [o, s] = (0, v.useState)(null);
    let [c, l] = (0, v.useState)(null);
    let [u, d] = (0, v.useState)(null);
    let f = Zn(t.search);
    let p = t.pathname === `/nearby-resonance-v2` || t.pathname === `/my-place-map` || t.pathname.startsWith(`/deal/`);
    let m = n === `success` || t.pathname === `/lbs-success-v2` || t.pathname === `/emotion-heatmap` || t.pathname === `/note-publish` || t.pathname === `/footprint-stats` || t.pathname.startsWith(`/poi/`) ? `light` : `dark`;
    let h = u || m;
    let g = `${t.pathname}${t.search}`;
    let _ = new URLSearchParams(t.search).has(`scene`);
    let y = t.state?.lbsData || i;
    let b = _ ? f : t.state?.lbsScene || y?.scene || f;
    let x = y && y.scene !== b ? {
      ...y,
      scene: b
    } : y;
    let S = t.pathname === `/lbs-success-v2` && t.state?.restored === true;
    let C = [`app-route-page`, UX.has(t.pathname) ? `is-tab-route` : `is-push-route`, S ? `is-restored-success-route` : ``].filter(Boolean).join(` `);
    let w = n === `checkin` ? `lbs-checkin` : n === `success` ? `lbs-success` : null;
    (0, v.useEffect)(() => {
      if (!(`scrollRestoration` in window.history)) {
        return;
      }
      let e = window.history.scrollRestoration;
      window.history.scrollRestoration = `manual`;
      return () => {
        window.history.scrollRestoration = e;
      };
    }, []);
    let T = e => {
      s(e?.entry === `tab-plus-long-press` ? WX.tabPlus : WX.other);
      r(`checkin`);
    };
    let E = e => {
      let n = e?.timestamp || Date.now();
      let i = e?.scene || f;
      let o = e?.landmark || $n(i);
      if (t.pathname === `/my` && e?.emotion) {
        l({
          emotion: e.emotion,
          timestamp: n
        });
      }
      a({
        ...e,
        landmark: o,
        scene: i,
        timestamp: n
      });
      s(null);
      r(`success`);
    };
    let D = e => {
      let t = Date.now();
      let n = $n(f);
      l({
        emotion: e,
        timestamp: t
      });
      a({
        emotion: e,
        landmark: n,
        scene: f,
        timestamp: t,
        source: `mine-status`
      });
      s(null);
      r(`success`);
    };
    let O = () => {
      r(`idle`);
      a(null);
      s(null);
      if (t.pathname === `/lbs-checkin-v2`) {
        e(`/my`, {
          replace: true
        });
      }
    };
    let k = () => {
      r(`idle`);
      a(null);
      s(null);
      e(`/footprint-camera`);
    };
    const Component3248 = `div`;
    const Component3249 = `div`;
    const Component3250 = `div`;
    const Component3251 = `div`;
    const Component3252 = `div`;
    return <Component3252 className={`app-container`}><SurfaceLayer surface={w} /><Component3251 className={`phone-frame`}><Component3250 className={`phone-content`}><StatusBar tone={h} hidden={p} /><Component3249 className={`app-route-viewport`}><Component3248 className={C} key={g}><ScrollRestoration storageKey={t.key || g} /><Mt location={t}><At path={`/`} element={<HomePage onOpenLBS={T} onStatusToneChange={d} />} /><At path={`/init`} element={<InitPage />} /><At path={`/my`} element={<$f onOpenLBS={T} onStatusToneChange={d} todayMood={c?.emotion} todayMoodAt={c?.timestamp} onQuickMoodCheckin={D} />} /><At path={`/poi/:id`} element={<PoiDetailPage onStatusToneChange={d} />} /><At path={`/checkin`} element={<CheckinPage />} /><At path={`/checkin-success`} element={<CheckinSuccessPage />} /><At path={`/lbs-success-v2`} element={<LbsSuccessPage data={x} scene={b} onClose={() => e(`/my`)} />} /><At path={`/my-checkins`} element={<MyCheckinsPage onOpenLBS={T} />} /><At path={`/checkin-map`} element={<CheckinMapPage onOpenLBS={T} />} /><At path={`/emotion-heatmap`} element={<EmotionHeatmapPage onOpenLBS={T} />} /><At path={`/emotion-footprint`} element={<EmotionFootprintPage />} /><At path={`/place-library`} element={<PlaceLibraryPage />} /><At path={`/my-place-map`} element={<MyPlaceMapPage />} /><At path={`/checkin-route`} element={<CheckinRoutePage />} /><At path={`/checkin-detail/:id`} element={<CheckinDetailPage onStatusToneChange={d} />} /><At path={`/note-publish`} element={<NotePublishPage />} /><At path={`/note/:id`} element={<NoteDetailPage />} /><At path={`/review/:id`} element={<ReviewDetailPage />} /><At path={`/deal/:id`} element={<DealDetailPage />} /><At path={`/food`} element={<FoodChannelPage />} /><At path={`/scene-select`} element={<SceneSelectPage />} /><At path={`/lbs-checkin-v2`} element={<LbsCheckinPage scene={f} onSuccess={E} onClose={O} onOpenCamera={k} autoArmed={false} plusTransitionVariant={WX.other} />} /><At path={`/footprint-privacy`} element={<FootprintPrivacyPage />} /><At path={`/footprint-camera`} element={<FootprintCameraPage />} /><At path={`/footprint-stats`} element={<FootprintStatsPage />} /><At path={`/route-share`} element={<RouteSharePage />} /><At path={`/nearby-resonance-v2`} element={<NearbyResonancePage />} /></Mt></Component3248></Component3249>{n === `checkin` && <LbsCheckinPage scene={f} onSuccess={E} onClose={O} onOpenCamera={k} plusTransitionVariant={o} />}{n === `success` && i && <LbsSuccessPage data={i} scene={f} onClose={O} />}</Component3250></Component3251></Component3252>;
  }
  function ScrollRestoration({
    storageKey: e
  }) {
    let t = (0, v.useRef)(null);
    (0, v.useLayoutEffect)(() => {
      let n = t.current?.parentElement;
      let r = 0;
      let i = 0;
      let a = 0;
      let o = () => {
        if (!n) {
          return;
        }
        let t = findScrollContainer(n);
        let r = GX.get(e);
        if (!!t && !!r) {
          t.scrollTop = r.top;
          t.scrollLeft = r.left;
        }
      };
      i = window.requestAnimationFrame(() => {
        o();
        a = window.requestAnimationFrame(o);
        r = window.setTimeout(o, 120);
      });
      return () => {
        window.cancelAnimationFrame(i);
        window.cancelAnimationFrame(a);
        window.clearTimeout(r);
        if (!n) {
          return;
        }
        let t = findScrollContainer(n);
        if (t) {
          GX.set(e, {
            top: t.scrollTop,
            left: t.scrollLeft
          });
        }
      };
    }, [e]);
    const Component3253 = `span`;
    return <Component3253 ref={t} className={`app-scroll-restoration-anchor`} hidden={true} />;
  }
  function findScrollContainer(e) {
    for (let t of KX) {
      let n = e.matches(t) ? e : e.querySelector(t);
      if (n) {
        return n;
      }
    }
    return [e, ...e.querySelectorAll(`*`)].find(e => {
      let t = window.getComputedStyle(e);
      return /(auto|scroll)/.test(t.overflowY) && e.scrollHeight > e.clientHeight + 1;
    }) || null;
  }

  APP.GX = GX;
  APP.ScrollRestoration = ScrollRestoration;
  APP.KX = KX;
  APP.findScrollContainer = findScrollContainer;
  APP.AppShell = AppShell;
}
