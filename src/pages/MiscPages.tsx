// MiscPages
import type { LegacyAppNamespace } from '../types/legacy-app';
import type { LegacyAny } from '../types/legacy-runtime';

export default function registerMiscPages(APP: LegacyAppNamespace) {
  const $K = APP.$K;
  const A = APP.A;
  const C = APP.C;
  const D = APP.D;
  const E = APP.E;
  const F = APP.F;
  const I = APP.I;
  const O = APP.O;
  const P = APP.P;
  const a = APP.a;
  const b = APP.b;
  const c = APP.c;
  const d = APP.d;
  const e = APP.e;
  const h = APP.h;
  const i = APP.i;
  const j = APP.j;
  const l = APP.l;
  const m = APP.m;
  const n = APP.n;
  const o = APP.o;
  const p = APP.p;
  const r = APP.r;
  const s = APP.s;
  const t = APP.t;
  const u = APP.u;
  const w = APP.w;
  const y = APP.y;
  const H = APP.H;
  const B = APP.B;
  const DP = APP.DP;
  const Fragment = APP.Fragment;
  const Km = APP.Km;
  const Kn = APP.Kn;
  const Or = APP.Or;
  const QK = APP.QK;
  const Qp = APP.Qp;
  const Qr = APP.Qr;
  const V = APP.V;
  const ZK = APP.ZK;
  const Zn = APP.Zn;
  const _Component81 = APP._Component81;
  const bg = APP.bg;
  const cp = APP.cp;
  const cr = APP.cr;
  const cx = APP.cx;
  const cy = APP.cy;
  const dl = APP.dl;
  const eq = APP.eq;
  const id = APP.id;
  const iq = APP.iq;
  const is = APP.is;
  const it = APP.it;
  const my = APP.my;
  const nq = APP.nq;
  const nr = APP.nr;
  const ot = APP.ot;
  const pl = APP.pl;
  const px = APP.px;
  const qa = APP.qa;
  const rx = APP.rx;
  const to = APP.to;
  const tq = APP.tq;
  const tt = APP.tt;
  const v = APP.v;
  function PlaceLibraryPage() {
    let e = it();
    let t = (0, v.useMemo)(() => iq(), []);
    let [n, r] = (0, v.useState)(`all`);
    let [i, a] = (0, v.useState)(``);
    let [o, s] = (0, v.useState)({
      city: `全部`,
      category: `全部`
    });
    let c = (0, v.useMemo)(() => t.reduce((e, t) => {
      let n = {
        ...e,
        all: e.all + 1
      };
      t.selfActions.forEach(e => {
        n[e.type] = (n[e.type] || 0) + 1;
      });
      t.friendActions.forEach(e => {
        n[e.type] = (n[e.type] || 0) + 1;
      });
      return n;
    }, {
      all: 0,
      checked: 0,
      saved: 0,
      reviewed: 0,
      friendChecked: 0,
      friendSaved: 0,
      friendReviewed: 0
    }), [t]);
    let l = (0, v.useMemo)(() => t.filter(e => {
      let t = n === `all` || e.allActions.some(e => e.type === n);
      let r = o.city === `全部` || e.city === o.city;
      let a = o.category === `全部` || e.category === o.category;
      let s = i.trim();
      let c = !s || e.name.includes(s) || e.meta.includes(s) || e.allActions.some(e => [e.detail, e.latest, e.note, e.friend, e.review].filter(Boolean).some(e => e.includes(s)));
      return t && r && a && c;
    }), [n, o, t, i]);
    let u = n === `all` ? `我和朋友去过的地方` : $K[n].label;
    let d = n === `all` ? `去过、收藏、评价过的地方都在这里，朋友最近提到的也能顺手翻到。` : `这些是${$K[n].label}的地方。`;
    let f = t => {
      if (t.recordId) {
        e(`/checkin-detail/${t.recordId}`);
        return;
      }
      e(`/checkin-map`);
    };
    const Component2245 = `button`;
    const Component2246 = `h1`;
    const Component2247 = `button`;
    const Component2248 = `header`;
    const Component2249 = `span`;
    const Component2250 = `h2`;
    const Component2251 = `p`;
    const Component2252 = `strong`;
    const Component2253 = `em`;
    const Component2254 = `article`;
    const Component2255 = `strong`;
    const Component2256 = `em`;
    const Component2257 = `article`;
    const Component2258 = `strong`;
    const Component2259 = `em`;
    const Component2260 = `article`;
    const Component2261 = `div`;
    const Component2262 = `section`;
    const Component2263 = `input`;
    const Component2264 = `label`;
    const Component2265 = `span`;
    const Component2266 = `em`;
    const Component2267 = `button`;
    const Component2268 = `nav`;
    const Component2269 = `span`;
    const Component2270 = `button`;
    const Component2271 = `div`;
    const Component2272 = `div`;
    const Component2273 = `section`;
    const Component2274 = `span`;
    const Component2275 = `strong`;
    const Component2276 = `p`;
    const Component2277 = `article`;
    const Component2278 = `span`;
    const Component2279 = `strong`;
    const Component2280 = `p`;
    const Component2281 = `article`;
    const Component2282 = `section`;
    const Component2283 = `p`;
    const Component2284 = `section`;
    const Component2285 = `main`;
    return <Component2285 className={`place-library-page`}><Component2248 className={`pl-header`}><Component2245 type={`button`} aria-label={`返回`} onClick={() => e(-1)}><_Component93 /></Component2245><Component2246>{`我的地点`}</Component2246><Component2247 type={`button`} onClick={() => e(`/my-place-map`)}>{`地图`}</Component2247></Component2248><Component2262 className={`pl-hero`}><Component2249>{`常去和想去`}</Component2249><Component2250>{u}</Component2250><Component2251>{d}</Component2251><Component2261 className={`pl-hero-stats`}><Component2254><Component2252>{c.checked}</Component2252><Component2253>{`我打卡`}</Component2253></Component2254><Component2257><Component2255>{c.saved}</Component2255><Component2256>{`我收藏`}</Component2256></Component2257><Component2260><Component2258>{c.friendChecked}</Component2258><Component2259>{`好友打卡`}</Component2259></Component2260></Component2261></Component2262><Component2264 className={`pl-search`}><_Component94 /><Component2263 value={i} onChange={e => a(e.target.value)} placeholder={`搜索地点、好友、评价`} /></Component2264><Component2268 className={`pl-tabs`} aria-label={`地点分类`}>{ZK.map(e => <Component2267 className={n === e.id ? `active` : ``} type={`button`} onClick={() => r(e.id)} key={e.id}><Component2265>{e.label}</Component2265><Component2266>{c[e.id] ?? e.sub}</Component2266></Component2267>)}</Component2268><Component2273 className={`pl-filter-panel`} aria-label={`地点筛选`}>{QK.map(e => <Component2272 key={e.id}><Component2269>{e.label}</Component2269><Component2271>{e.values.map(t => <Component2270 className={o[e.id] === t ? `active` : ``} type={`button`} onClick={() => s(n => ({
              ...n,
              [e.id]: t
            }))} key={t}>{t}</Component2270>)}</Component2271></Component2272>)}</Component2273><Component2282 className={`pl-summary-grid`}><Component2277><Component2274>{`好友也来过`}</Component2274><Component2275>{c.friendChecked}</Component2275><Component2276>{`朋友最近去过哪里、感觉怎么样，在卡片里就能看到。`}</Component2276></Component2277><Component2281><Component2278>{`大家的评价`}</Component2278><Component2279>{c.reviewed + c.friendReviewed}</Component2279><Component2280>{`你和朋友写过的评价，都能在这里快速翻到。`}</Component2280></Component2281></Component2282><Component2284 className={`pl-list`} aria-label={`地点列表`}>{l.map(t => <_Component95 item={t} onOpenRecord={() => f(t)} onCheckin={() => e(`/lbs-checkin-v2?scene=lunch`)} key={t.id} />)}{l.length === 0 && <Component2283 className={`pl-empty`}>{`暂无符合条件的地点，换个分类或筛选看看。`}</Component2283>}</Component2284></Component2285>;
  }
  function _Component95({
    item: e,
    onOpenRecord: t,
    onCheckin: n
  }) {
    let r = sq(e);
    let i = cq(e);
    let a = lq(e);
    const Component2286 = `img`;
    const Component2287 = `span`;
    const Component2288 = `em`;
    const Component2289 = `div`;
    const Component2290 = `h3`;
    const Component2291 = `p`;
    const Component2292 = `i`;
    const Component2293 = `div`;
    const Component2294 = `div`;
    const Component2295 = `span`;
    const Component2296 = `img`;
    const Component2297 = `small`;
    const Component2298 = `b`;
    const Component2299 = `img`;
    const Component2300 = `em`;
    const Component2301 = `p`;
    const Component2302 = `article`;
    const Component2303 = `div`;
    const Component2304 = `div`;
    const Component2305 = `span`;
    const Component2306 = `em`;
    const Component2307 = `header`;
    const Component2308 = `strong`;
    const Component2309 = `img`;
    const Component2310 = `em`;
    const Component2311 = `p`;
    const Component2312 = `article`;
    const Component2313 = `div`;
    const Component2314 = `section`;
    const Component2315 = `span`;
    const Component2316 = `em`;
    const Component2317 = `header`;
    const Component2318 = `p`;
    const Component2319 = `time`;
    const Component2320 = `article`;
    const Component2321 = `div`;
    const Component2322 = `section`;
    const Component2323 = `div`;
    const Component2324 = `button`;
    const Component2325 = `button`;
    const Component2326 = `footer`;
    const Component2327 = `article`;
    return <Component2327 className={`pl-place-card`} role={`button`} tabIndex={0} onClick={t} onKeyDown={e => {
      if (e.key === `Enter` || e.key === ` `) {
        e.preventDefault();
        t();
      }
    }} aria-label={`查看${e.name}的地点详情`}><Component2286 src={e.image} alt={``} /><Component2294 className={`pl-card-copy`}><Component2289><Component2287>{e.city}</Component2287><Component2288>{e.category}</Component2288></Component2289><Component2290>{e.name}</Component2290><Component2291>{e.meta}</Component2291><Component2293 className={`pl-action-chips`}>{r.map(e => <Component2292 style={{
            "--action-tone": e.tone
          }} key={e.key}>{e.label}</Component2292>)}</Component2293></Component2294>{e.friendActions.length > 0 && <Component2304 className={`pl-friend-moods`}><Component2295>{`好友动态`}</Component2295><Component2303>{e.friendActions.map(e => <Component2302 key={`${e.friend}-${e.latest}`}><Component2296 src={fq(e)} alt={``} /><Component2298>{e.friend}<Component2297>{nq[e.type]}{` · `}{e.latest}</Component2297></Component2298>{e.emotion && <Component2300 style={{
              "--mood-tone": e.emotion.color,
              "--mood-bg": e.emotion.bg
            }}><Component2299 src={e.emotion.picUrl} alt={``} />{e.emotion.label}</Component2300>}{e.rating && <_Component96 rating={e.rating} />}{e.note && <Component2301>{uq(e.note, 18)}</Component2301>}</Component2302>)}</Component2303></Component2304>}{(i.length > 0 || a.length > 0) && <Component2323 className={`pl-self-rails`}>{i.length > 0 && <Component2314 className={`pl-self-rail is-checkin`}><Component2307><Component2305>{`我打卡过`}</Component2305><Component2306>{i.length}{`次`}</Component2306></Component2307><Component2313 className={`pl-self-strip`} aria-label={`${e.name}的打卡记录`}>{i.map(e => <Component2312 className={`pl-checkin-mini`} style={{
              "--mood-tone": e.emotion.color,
              "--mood-bg": e.emotion.bg
            }} key={e.key}><Component2308>{e.date}</Component2308><Component2310><Component2309 src={e.emotion.picUrl} alt={``} />{e.emotion.label}</Component2310><Component2311>{e.note}</Component2311></Component2312>)}</Component2313></Component2314>}{a.length > 0 && <Component2322 className={`pl-self-rail is-review`}><Component2317><Component2315>{`我评价过`}</Component2315><Component2316>{a.length}{`条`}</Component2316></Component2317><Component2321 className={`pl-self-strip`} aria-label={`${e.name}的评价记录`}>{a.map(e => <Component2320 className={`pl-review-mini`} key={e.key}><_Component96 rating={e.rating} /><Component2318>{uq(e.review, 12)}</Component2318><Component2319>{e.date}</Component2319></Component2320>)}</Component2321></Component2322>}</Component2323>}<Component2326 onClick={e => e.stopPropagation()} onKeyDown={e => e.stopPropagation()}><Component2324 type={`button`} onClick={e => {
          e.stopPropagation();
          t();
        }}>{`查看足迹`}</Component2324><Component2325 type={`button`} onClick={e => {
          e.stopPropagation();
          n();
        }}>{`再打卡`}</Component2325></Component2326></Component2327>;
  }
  function sq(e) {
    let t = eq.filter(t => e.selfActions.some(e => e.type === t)).map(e => ({
      key: e,
      label: $K[e].short,
      tone: $K[e].tone
    }));
    let n = Object.entries(tq).map(([t, n]) => {
      let r = new Set(e.friendActions.filter(e => e.type === t).map(e => e.friend).filter(Boolean)).size;
      if (r) {
        return {
          key: t,
          label: `${r}个好友${n}`,
          tone: $K[t].tone
        };
      } else {
        return null;
      }
    }).filter(Boolean);
    return [...t, ...n];
  }
  function cq(e) {
    return e.selfActions.filter(e => e.type === `checked`).flatMap(e => (e.records && e.records.length ? e.records : [{
      date: e.latest,
      emotion: e.emotion || H.normal,
      note: e.detail
    }]).map((t, n) => ({
      ...t,
      emotion: t.emotion || e.emotion || H.normal,
      note: t.note || e.detail,
      key: `${e.type}-${t.date}-${t.time || n}`
    })));
  }
  function lq(e) {
    return e.selfActions.filter(e => e.type === `reviewed`).map((e, t) => ({
      key: `${e.type}-${e.latest || t}`,
      date: e.latest || `最近`,
      rating: e.rating || 0,
      review: e.review || e.detail || ``
    }));
  }
  function uq(e, t) {
    let n = (e || ``).replace(/^评价[:：]\s*/, ``);
    if (n.length > t) {
      return `${n.slice(0, t)}...`;
    } else {
      return n;
    }
  }
  function _Component96({
    rating: e
  }) {
    let t = Number(e) || 0;
    const Component2328 = `i`;
    const Component2329 = `strong`;
    const Component2330 = `span`;
    return <Component2330 className={`pl-rating-row`} aria-label={`${t.toFixed(1)}星评价`}>{[1, 2, 3, 4, 5].map(e => <Component2328 className={e <= Math.round(t) ? `active` : ``} key={e} />)}<Component2329>{t.toFixed(1)}</Component2329></Component2330>;
  }
  function fq(e) {
    return e.avatar || `https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop`;
  }
  function _Component93() {
    const Component2331 = `path`;
    const Component2332 = `svg`;
    return <Component2332 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2331 d={`M15.5 4.5 8 12l7.5 7.5`} /></Component2332>;
  }
  function _Component94() {
    const Component2333 = `circle`;
    const Component2334 = `path`;
    const Component2335 = `svg`;
    return <Component2335 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2333 cx={`10.8`} cy={`10.8`} r={`6.4`} /><Component2334 d={`m16 16 4 4`} /></Component2335>;
  }
  var hq = `https://img.meituan.net/dpmobile/c2b87ae0d1a513d59835513f9b403ba1293924.jpg.webp`;
  function MyPlaceMapPage() {
    let e = it();
    const Component2336 = `img`;
    const Component2337 = `button`;
    const Component2338 = `main`;
    return <Component2338 className={`my-place-map-page`} aria-label={`我的地点地图`}><Component2336 className={`my-place-map-image`} src={hq} alt={`我的地点地图`} /><Component2337 className={`my-place-map-back`} type={`button`} aria-label={`返回我的地点`} onClick={() => e(-1)} /></Component2338>;
  }
  var _q = [[116.3772, 23.5594], [116.3722, 23.5581], [116.3667, 23.5555], [116.3616, 23.5522], [116.3564, 23.5488], [116.3528, 23.5462], [116.3548, 23.5456]];
  var vq = [116.364, 23.552];
  var yq = [{
    id: `zang`,
    time: `15:42`,
    title: `藏味堡`,
    type: `poi`,
    desc: `天气晴朗的下午，打卡了快餐小食`,
    image: `https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=120&h=120&fit=crop`,
    position: [116.3772, 23.5594],
    x: 83,
    y: 25
  }, {
    id: `emotion`,
    time: `16:18`,
    title: `江边放空`,
    type: `emotion`,
    desc: `只留下了放空心情，还没有补具体地点`,
    emotion: B.peaceful,
    position: [116.3616, 23.5522],
    x: 47,
    y: 54
  }, {
    id: `taipei`,
    time: `16:40`,
    title: `大台北(步行街第二分店)`,
    type: `poi`,
    desc: `下午，你跨越1.1km，打卡一家饮品店，今日甜份充值成功`,
    image: `https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=120&h=120&fit=crop`,
    position: [116.3528, 23.5462],
    x: 20,
    y: 80
  }, {
    id: `axi`,
    time: `16:41`,
    title: `阿喜面店(步行街店)`,
    type: `poi`,
    desc: `沿着商业街继续探索，补上一碗热乎的面`,
    image: `https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=120&h=120&fit=crop`,
    position: [116.3548, 23.5456],
    x: 22,
    y: 78
  }];
  function CheckinRoutePage() {
    let e = it();
    let [t] = Nn();
    let n = t.get(`month`) || `2月`;
    let r = t.get(`day`) || `8`;
    let i = (0, v.useMemo)(() => Cq(n, r), [n, r]);
    const Component2339 = `path`;
    const Component2340 = `svg`;
    const Component2341 = `path`;
    const Component2342 = `svg`;
    const Component2343 = `button`;
    const Component2344 = `path`;
    const Component2345 = `path`;
    const Component2346 = `svg`;
    const Component2347 = `button`;
    const Component2348 = `path`;
    const Component2349 = `path`;
    const Component2350 = `svg`;
    const Component2351 = `button`;
    const Component2352 = `div`;
    const Component2353 = `header`;
    const Component2354 = `h1`;
    const Component2355 = `img`;
    const Component2356 = `span`;
    const Component2357 = `div`;
    const Component2358 = `p`;
    const Component2359 = `span`;
    const Component2360 = `button`;
    const Component2361 = `section`;
    const Component2362 = `div`;
    const Component2363 = `div`;
    const Component2364 = `strong`;
    const Component2365 = `span`;
    const Component2366 = `article`;
    const Component2367 = `strong`;
    const Component2368 = `span`;
    const Component2369 = `article`;
    const Component2370 = `strong`;
    const Component2371 = `span`;
    const Component2372 = `article`;
    const Component2373 = `div`;
    const Component2374 = `strong`;
    const Component2375 = `span`;
    const Component2376 = `em`;
    const Component2377 = `div`;
    const Component2378 = `span`;
    const Component2379 = `strong`;
    const Component2380 = `img`;
    const Component2381 = `h2`;
    const Component2382 = `b`;
    const Component2383 = `div`;
    const Component2384 = `p`;
    const Component2385 = `button`;
    const Component2386 = `article`;
    const Component2387 = `div`;
    const Component2388 = `section`;
    const Component2389 = `div`;
    return <Component2389 className={`checkin-route-page`}><Component2362 className={`cr-map-area`}><_Component81 className={`cr-amap`} center={vq} zoom={14.2} routePath={_q} markers={(0, v.useMemo)(() => yq.map(e => ({
          id: e.id,
          variant: e.type === `emotion` ? `route-emotion` : `route-poi`,
          type: e.type,
          position: e.position,
          photo: e.image,
          emotion: e.emotion,
          label: e.title,
          zIndex: e.type === `emotion` ? 55 : 58,
          callout: e.id === `zang` ? {
            time: `下午 ${e.time}`,
            title: e.title,
            side: `right`
          } : e.id === `axi` ? {
            time: `下午 ${e.time}`,
            title: e.title,
            side: `left`
          } : null
        })), [])} mapStyle={`amap://styles/normal`} fallback={<V.Fragment><Sq /><Component2340 className={`cr-route-line`} viewBox={`0 0 375 510`} preserveAspectRatio={`none`} aria-hidden={`true`}><Component2339 d={`M321 116 C262 138 203 161 139 190 C88 213 52 232 29 262 C60 279 78 297 81 337 L86 428 C85 453 76 468 64 485 C94 484 121 483 154 484`} /></Component2340>{yq.map(e => <_Component97 stop={e} key={e.id} />)}</V.Fragment>} /><Component2353 className={`cr-header`}><Component2343 className={`cr-back`} aria-label={`返回`} onClick={() => e(-1)}><Component2342 viewBox={`0 0 24 24`} width={`25`} height={`25`} fill={`none`}><Component2341 d={`M15.5 4.5L8 12l7.5 7.5`} stroke={`currentColor`} strokeWidth={`2.4`} strokeLinecap={`round`} strokeLinejoin={`round`} /></Component2342></Component2343><Component2352 className={`cr-tools`}><Component2347><Component2346 viewBox={`0 0 24 24`} width={`20`} height={`20`} fill={`none`}><Component2344 d={`m4 16.5-.6 4.1 4.1-.6L19.2 8.3l-3.5-3.5L4 16.5Z`} stroke={`currentColor`} strokeWidth={`2`} strokeLinejoin={`round`} /><Component2345 d={`m14.7 5.8 3.5 3.5`} stroke={`currentColor`} strokeWidth={`2`} strokeLinecap={`round`} /></Component2346>{`编辑`}</Component2347><Component2351 onClick={() => e(`/route-share`)}><Component2350 viewBox={`0 0 24 24`} width={`20`} height={`20`} fill={`none`}><Component2348 d={`M8 12H6a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2h-2`} stroke={`currentColor`} strokeWidth={`2`} strokeLinecap={`round`} /><Component2349 d={`M12 15V3m0 0 4 4m-4-4L8 7`} stroke={`currentColor`} strokeWidth={`2`} strokeLinecap={`round`} strokeLinejoin={`round`} /></Component2350>{`分享`}</Component2351></Component2352></Component2353><Component2361 className={`cr-title-block`}><Component2354>{`揭阳1日探索之旅`}</Component2354><Component2357><Component2355 src={`https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop`} alt={``} /><Component2356>{`黄姜涮纳豆`}</Component2356></Component2357><Component2358>{i}</Component2358><Component2360><Component2359 />{`发笔记 晒路线`}</Component2360></Component2361></Component2362><Component2388 className={`cr-sheet`}><Component2363 className={`cr-handle`} /><Component2373 className={`cr-stats`}><Component2366><Component2364>{`1天`}</Component2364><Component2365>{`行程时间`}</Component2365></Component2366><Component2369><Component2367>{`3个`}</Component2367><Component2368>{`打卡地点`}</Component2368></Component2369><Component2372><Component2370>{`1.1km`}</Component2370><Component2371>{`途径距离`}</Component2371></Component2372></Component2373><Component2377 className={`cr-day-title`}><Component2374>{`第1天`}</Component2374><Component2375>{i.replaceAll(`年`, `.`).replaceAll(`月`, `.`).replace(`日`, ``)}</Component2375><Component2376>{`含1个心情点`}</Component2376></Component2377><Component2387 className={`cr-timeline`}>{yq.map(e => <Component2386 className={`cr-item cr-item-${e.type}`} key={e.id}><Component2378 className={`cr-dot`} /><Component2383 className={`cr-item-head`}><Component2379>{e.time}</Component2379>{e.type === `emotion` && <Component2380 src={e.emotion.picUrl} alt={``} />}<Component2381>{e.title}</Component2381><Component2382>{`›`}</Component2382></Component2383><Component2384>{e.desc}</Component2384>{e.type === `emotion` && <Component2385>{`补充地点`}</Component2385>}</Component2386>)}</Component2387></Component2388></Component2389>;
  }
  function _Component97({
    stop: e
  }) {
    let t = {
      left: `${e.x}%`,
      top: `${e.y}%`
    };
    if (e.type === `emotion`) {
      const Component2390 = `img`;
      const Component2391 = `span`;
      const Component2392 = `div`;
      return <Component2392 className={`cr-map-emotion`} style={t}><Component2390 src={e.emotion.picUrl} alt={``} /><Component2391>{e.title}</Component2391></Component2392>;
    } else {
      const Component2393 = `img`;
      const Component2394 = `strong`;
      const Component2395 = `span`;
      const Component2396 = `div`;
      const Component2397 = `strong`;
      const Component2398 = `span`;
      const Component2399 = `div`;
      const Component2400 = `div`;
      return <Component2400 className={`cr-map-poi`} style={t}><Component2393 src={e.image} alt={``} />{e.id === `zang` && <Component2396 className={`cr-callout cr-callout-right`}><Component2394>{`下午 `}{e.time}</Component2394><Component2395>{e.title}</Component2395></Component2396>}{e.id === `axi` && <Component2399 className={`cr-callout cr-callout-left`}><Component2397>{`下午 `}{e.time}</Component2397><Component2398>{e.title}</Component2398></Component2399>}</Component2400>;
    }
  }
  function Sq() {
    const Component2401 = `stop`;
    const Component2402 = `stop`;
    const Component2403 = `linearGradient`;
    const Component2404 = `defs`;
    const Component2405 = `rect`;
    const Component2406 = `path`;
    const Component2407 = `path`;
    const Component2408 = `path`;
    const Component2409 = `path`;
    const Component2410 = `path`;
    const Component2411 = `text`;
    const Component2412 = `text`;
    const Component2413 = `text`;
    const Component2414 = `text`;
    const Component2415 = `text`;
    const Component2416 = `text`;
    const Component2417 = `text`;
    const Component2418 = `g`;
    const Component2419 = `svg`;
    return <Component2419 className={`cr-map-art`} viewBox={`0 0 375 510`} preserveAspectRatio={`none`} aria-hidden={`true`}><Component2404><Component2403 id={`crWater`} x1={`0`} y1={`0`} x2={`1`} y2={`1`}><Component2401 offset={`0`} stopColor={`#b6e6ff`} /><Component2402 offset={`1`} stopColor={`#e5f5ff`} /></Component2403></Component2404><Component2405 width={`375`} height={`510`} fill={`#f6f2ec`} /><Component2406 d={`M-20 95 C63 72 89 61 148 48 C205 35 258 22 395 19 L395 72 C274 86 214 105 144 127 C79 148 34 159 -20 163Z`} fill={`url(#crWater)`} opacity={`.9`} /><Component2407 d={`M0 78 63 112 114 104 166 128 242 90 326 74 375 82M16 280 86 248 173 252 260 217 373 219M24 380 112 354 198 371 286 335 375 348M86 126 96 464M165 106 155 488M260 92 252 466M323 65 318 461`} fill={`none`} stroke={`#dfe3e5`} strokeWidth={`8`} strokeLinecap={`round`} /><Component2408 d={`M0 78 63 112 114 104 166 128 242 90 326 74 375 82M16 280 86 248 173 252 260 217 373 219M24 380 112 354 198 371 286 335 375 348M86 126 96 464M165 106 155 488M260 92 252 466M323 65 318 461`} fill={`none`} stroke={`#fff`} strokeWidth={`4`} strokeLinecap={`round`} /><Component2409 d={`M54 225h70v42H54ZM242 302h76v45h-76ZM137 184h36v28h-36ZM294 91h44v31h-44Z`} fill={`#d7f2c7`} opacity={`.92`} /><Component2410 d={`M0 497h375`} stroke={`#e2e2e2`} strokeWidth={`3`} /><Component2418 fill={`#9aa5a9`} fontSize={`13`} opacity={`.85`}><Component2411 x={`40`} y={`253`}>{`宝德市场`}</Component2411><Component2412 x={`122`} y={`310`}>{`进贤门大道`}</Component2412><Component2413 x={`132`} y={`205`}>{`瓜籽池`}</Component2413><Component2414 x={`244`} y={`330`}>{`榕江公园`}</Component2414><Component2415 x={`72`} y={`318`}>{`进贤门楼郑`}</Component2415><Component2416 x={`93`} y={`274`}>{`兴园商业街`}</Component2416><Component2417 x={`280`} y={`398`}>{`东方康宁广场`}</Component2417></Component2418></Component2419>;
  }
  function Cq(e, t) {
    return `2026年${String(parseInt(e, 10) || 2).padStart(2, `0`)}月${String(parseInt(t, 10) || 8).padStart(2, `0`)}日`;
  }
  var wq = {
    favorite: {
      verb: `收藏了`,
      icon: <_J />
    },
    want: {
      verb: `想去`,
      icon: <_J />
    },
    checkin: {
      verb: `打卡了`,
      icon: <_Component98 />
    },
    review: {
      verb: `写了条评价`,
      icon: <_Component99 />
    },
    question: {
      verb: `提问了`,
      icon: <SJ />
    },
    answer: {
      verb: `回答了`,
      icon: <SJ />
    },
    expense: {
      verb: `消费了`,
      icon: <CJ />
    },
    note: {
      verb: `写了条笔记`,
      icon: <_Component100 />
    }
  };
  var Tq = [`环境比预想更松弛，坐下来以后整个人慢慢安静了。服务节奏刚好，适合下次再带朋友来。`, `位置很好找，体验稳定。最喜欢窗边那一段光，照片也很容易出片。`, `味道和氛围都在线，算是这附近会愿意复访的一家。`];
  var Eq = 4;
  var Dq = 5;
  var Oq = [];
  var kq = 620;
  var Aq = `/mock-receipt.svg`;
  var jq = [{
    id: `public`,
    label: `公开`,
    icon: <_Component101 />
  }, {
    id: `friends`,
    label: `仅好友可见`,
    icon: <_Component102 />
  }, {
    id: `private`,
    label: `仅自己可见`,
    icon: <_Component103 />
  }];
  var Mq = [{
    name: `望潮`,
    avatar: `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face`,
    question: `靠江这侧几点灯光最好看？`
  }, {
    name: `小鹿乱撞`,
    avatar: `https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=80&h=80&fit=crop&crop=face`,
    question: `周末晚上需要提前预约吗？`
  }, {
    name: `阿泽`,
    avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face`,
    question: `这里适合一个人慢慢坐吗？`
  }];
  var Nq = [{
    name: `小鹿乱撞`,
    avatar: `https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png.webp`
  }, {
    name: `阿泽`,
    avatar: `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png.webp`
  }, {
    name: `望潮`,
    avatar: `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`
  }, {
    name: `半杯冰美式`,
    avatar: `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png.webp`
  }, {
    name: `路过虹桥`,
    avatar: `https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png`
  }, {
    name: `栗子拿铁`,
    avatar: `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`
  }, {
    name: `不赶路的人`,
    avatar: `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`
  }, {
    name: `小满`,
    avatar: `https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png`
  }, {
    name: `南风起`,
    avatar: `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`
  }, {
    name: `今天也出门`,
    avatar: `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`
  }, {
    name: `阿森`,
    avatar: `https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png`
  }, {
    name: `芋圆`,
    avatar: `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`
  }, {
    name: `松弛研究员`,
    avatar: `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`
  }, {
    name: `山茶`,
    avatar: `https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png`
  }, {
    name: `迟到五分钟`,
    avatar: `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`
  }, {
    name: `慢慢走`,
    avatar: `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`
  }, {
    name: `十点半`,
    avatar: `https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png`
  }, {
    name: `云边散步`,
    avatar: `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`
  }, {
    name: `青柠`,
    avatar: `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`
  }, {
    name: `北窗`,
    avatar: `https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png`
  }];
  var Pq = [`刚刚`, `12分钟前`, `28分钟前`, `1小时前`, `1小时前`, `2小时前`, `2小时前`, `3小时前`, `3小时前`, `4小时前`, `4小时前`, `5小时前`, `6小时前`, `7小时前`, `8小时前`, `9小时前`, `10小时前`, `昨天`, `昨天`, `2天前`];
  var Fq = {
    airport: [`夜航前能吃到热汤面，真的会安心一点。`, `这张窗外的云太漂亮了，候机的时候看到会开心。`, `我也会把票据和晚饭一起记，回看特别有画面。`, `机场这种地方很适合记录，情绪都被放大了。`, `候机位如果靠窗，等待都会变得没那么难熬。`, `机票和小票都跟着这次足迹走，这个逻辑顺。`],
    lateNight: [`凌晨吃到热饭团真的有回血感。`, `五角场后街晚上很有烟火气，这条记录挺真实。`, `这种深夜补给比正餐还容易被记住。`, `问答和消费都挂在这次打卡下面，回看起来顺。`, `半夜的便利店和小吃铺就是城市安全感。`, `这条很像下班后的真实生活，不是精修攻略。`],
    note: [`这种只写一条笔记的打卡也挺好，轻轻留住就够了。`, `有地点但不硬补商户，感觉更像真实生活。`, `这句话很适合夜里回看，画面一下就出来了。`, `不需要每次都评价，写下当时的感觉也很完整。`],
    cafe: [`咖啡馆这类打卡很适合把心情和消费一起收着。`, `靠窗位真的会改变一下午的状态。`, `常去地点就应该这样慢慢沉淀。`, `这条看起来很像一段工作日喘息。`, `咖啡和笔记放在一起，回看会很清楚。`],
    food: [`这家看起来很适合下班后去吃一顿。`, `消费、评价和打卡串起来以后比单条评价更完整。`, `这种热乎乎的一餐确实值得记下来。`, `标题很有画面，像真的刚吃完走出来。`, `账单只读详情这个感觉很真实，不像硬塞记账。`],
    city: [`这个时间点好会选，灯刚亮的时候确实很有氛围。`, `下次也想照着这条路线走一遍。`, `收藏了，饭后去这段走走刚好。`, `地点、心情和一句话放在一起比普通动态舒服。`, `这种生活记录页终于不像单独评价页了。`]
  };
  function CheckinDetailPage({
    onStatusToneChange: e
  }) {
    let t = it();
    let {
      id: n
    } = ot();
    let [r, i] = (0, v.useState)(false);
    let [a, o] = (0, v.useState)({
      comments: [],
      recordId: ``
    });
    let [s, c] = (0, v.useState)({
      count: Eq,
      recordId: ``
    });
    let [l, u] = (0, v.useState)({
      loading: false,
      recordId: ``
    });
    let [d, f] = (0, v.useState)(0);
    let p = (0, v.useRef)(null);
    let m = (0, v.useMemo)(() => Km.find(e => e.id === n) || Km[0], [n]);
    let h = (0, v.useMemo)(() => Lq(m), [m]);
    let g = oJ(m);
    let _ = sJ(m);
    let y = cJ(m);
    let b = m.supplementedLocation?.name || g?.name || _?.name || m.geo?.name || m.title;
    let x = m.supplementedLocation?.meta || g?.meta || m.geo?.meta || _?.meta;
    let S = rJ(m, g, _);
    let C = iJ(m, g, _, b, x);
    let w = (0, v.useMemo)(() => Jq(m), [m]);
    let T = (0, v.useMemo)(() => $q(m), [m]);
    let E = a.recordId === m.id ? a.comments : Oq;
    let D = (0, v.useMemo)(() => E.concat(T), [E, T]);
    let O = s.recordId === m.id ? s.count : Eq;
    let k = Math.min(O, D.length);
    let A = l.recordId === m.id && l.loading;
    let j = jq[d];
    let M = (0, v.useMemo)(() => eJ(m, D), [m, D]);
    (0, v.useEffect)(() => () => {
      if (p.current) {
        clearTimeout(p.current);
      }
    }, []);
    (0, v.useEffect)(() => {
      e?.(r ? `dark` : `light`);
      return () => e?.(null);
    }, [r, e]);
    const Component2420 = `button`;
    const Component2421 = `img`;
    const Component2422 = `span`;
    const Component2423 = `div`;
    const Component2424 = `button`;
    const Component2425 = `button`;
    const Component2426 = `div`;
    const Component2427 = `header`;
    const Component2428 = `img`;
    const Component2429 = `img`;
    const Component2430 = `div`;
    const Component2431 = `div`;
    const Component2432 = `span`;
    const Component2433 = `h1`;
    const Component2434 = `p`;
    const Component2435 = `div`;
    const Component2436 = `span`;
    const Component2437 = `button`;
    const Component2438 = `section`;
    const Component2439 = `strong`;
    const Component2440 = `em`;
    const Component2441 = `div`;
    const Component2442 = `img`;
    const Component2443 = `span`;
    const Component2444 = `p`;
    const Component2445 = `div`;
    const Component2446 = `section`;
    const Component2447 = `h2`;
    const Component2448 = `time`;
    const Component2449 = `span`;
    const Component2450 = `span`;
    const Component2451 = `strong`;
    const Component2452 = `em`;
    const Component2453 = `header`;
    const Component2454 = `p`;
    const Component2455 = `div`;
    const Component2456 = `article`;
    const Component2457 = `div`;
    const Component2458 = `section`;
    const Component2459 = `main`;
    return <V.Fragment><Component2459 className={`checkin-detail-page ${r ? `is-scrolled` : ``}`} style={{
        "--detail-emotion": m.emotion?.color || `#ff6b16`
      }} onScroll={e => {
        let {
          clientHeight: t,
          scrollHeight: n,
          scrollTop: r
        } = e.currentTarget;
        let a = r > 128;
        i(e => e === a ? e : a);
        if (n - r - t < 180) {
          if (!((s.recordId === m.id ? s.count : Eq) < D.length) || A) {
            return;
          }
          if (p.current) {
            clearTimeout(p.current);
          }
          u({
            loading: true,
            recordId: m.id
          });
          p.current = setTimeout(() => {
            c(e => {
              let t = e.recordId === m.id ? e.count : Eq;
              return {
                count: Math.min(t + Dq, D.length),
                recordId: m.id
              };
            });
            u({
              loading: false,
              recordId: m.id
            });
            p.current = null;
          }, kq);
        }
      }}><Component2427 className={`checkin-detail-nav`}><Component2420 type={`button`} aria-label={`返回`} onClick={() => t(-1)}><_Component104 /></Component2420><Component2423 className={`checkin-detail-nav-author`}><Component2421 src={h.avatar} alt={``} /><Component2422>{h.name}{`的打卡`}</Component2422></Component2423><Component2426 className={`checkin-detail-nav-actions`}><Component2424 type={`button`} aria-label={`分享`}><_Component105 /></Component2424><Component2425 type={`button`} aria-label={`更多`}><_Component106 /></Component2425></Component2426></Component2427><Component2438 className={`checkin-event-hero`}>{y ? <Component2428 src={y} alt={``} /> : <Component2430 className={`checkin-emotion-hero`}>{m.emotion?.picUrl && <Component2429 src={m.emotion.picUrl} alt={``} />}</Component2430>}<Component2431 className={`checkin-hero-shade`} /><Component2435 className={`checkin-hero-copy`}><Component2432>{S}</Component2432><Component2433>{b}</Component2433><Component2434>{aJ(x)}</Component2434></Component2435><Component2437 className={`checkin-hero-visibility`} type={`button`} aria-label={`当前${j.label}，点击切换可见范围`} onClick={() => {
            f(e => (e + 1) % jq.length);
          }}>{j.icon}<Component2436>{j.label}</Component2436></Component2437></Component2438><Component2446 className={`checkin-event-summary`}><Component2441 className={`checkin-summary-time`}><Component2439>{m.date}</Component2439><Component2440>{m.weekday}</Component2440></Component2441><Component2445 className={`checkin-summary-copy`}>{m.emotion && <Component2443 className={`checkin-detail-emotion`}><Component2442 src={m.emotion.picUrl} alt={``} />{m.emotion.label}</Component2443>}<Component2444 className={`checkin-summary-quote`}>{m.title || m.summary}</Component2444></Component2445></Component2446><Rq place={C} onOpen={C.route ? () => t(C.route) : null} /><Component2458 className={`checkin-action-section`}><Component2447>{`打卡全记录`}</Component2447><Component2457 className={`checkin-action-timeline`}>{w.map(e => <Component2456 className={`checkin-action-card is-${e.type}`} key={e.id}><Component2448>{e.time}</Component2448><Component2449 className={`checkin-action-dot`}>{e.icon}</Component2449><Component2455 className={`checkin-action-body`}>{e.visibility && <Component2450 className={`checkin-action-privacy`}>{e.visibility}</Component2450>}<Component2453><Component2451>{e.title}</Component2451>{e.target && <Component2452>{e.target}</Component2452>}</Component2453>{e.description && <Component2454>{e.description}</Component2454>}{e.type === `note` && <Wq stats={e.stats} />}{e.type === `review` && <Bq action={e} onOpen={() => t(e.route)} />}{e.type === `expense` && <Vq action={e} />}{(e.type === `answer` || e.type === `question`) && <Gq action={e} onOpen={() => t(e.route)} />}{e.type === `note` && <Hq action={e} onOpen={() => t(e.route)} />}</Component2455></Component2456>)}</Component2457></Component2458><Kq comments={D} visibleCount={k} isLoading={A} /></Component2459><_Component107 social={M} onComment={() => {
        o(e => (e.recordId === m.id ? e.comments : Oq).length ? e : {
          comments: [{
            id: `${m.id}-mine`,
            name: `我`,
            avatar: `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`,
            text: `刚刚也补了一句：这一刻值得留在足迹里。`,
            time: `刚刚`
          }],
          recordId: m.id
        });
        c(e => ({
          count: Math.max(e.recordId === m.id ? e.count : Eq, Eq),
          recordId: m.id
        }));
      }} /></V.Fragment>;
  }
  function Lq(e) {
    if (e?.author?.name) {
      return e.author;
    } else {
      return Nq[(e?.id || ``).split(``).reduce((e, t) => e + t.charCodeAt(0), 0) % Nq.length] || Nq[0];
    }
  }
  function Rq({
    place: e,
    onOpen: t
  }) {
    const Component2460 = `img`;
    const Component2461 = `span`;
    const Component2462 = `em`;
    const Component2463 = `h2`;
    const Component2464 = `em`;
    const Component2465 = `span`;
    const Component2466 = `div`;
    const Component2467 = `p`;
    const Component2468 = `span`;
    const Component2469 = `div`;
    const Component2470 = `div`;
    const Component2471 = `span`;
    const Component2472 = `aside`;
    const Component2473 = t ? `button` : `section`;
    return <Component2473 className={`checkin-place-card is-${e.kind} ${t ? `is-clickable` : ``}`} type={t ? `button` : undefined} aria-label={t ? `查看${e.name}详情` : undefined} onClick={t || undefined}><Component2460 className={`checkin-place-cover`} src={e.image} alt={``} /><Component2470 className={`checkin-place-main`}><Component2463><Component2461>{e.name}</Component2461>{e.distance && <Component2462>{`· `}{e.distance}</Component2462>}</Component2463>{e.rating ? <Component2466 className={`checkin-place-rating`}><_Component108 count={5} /><Component2464>{e.rating}</Component2464><Component2465>{e.meta}</Component2465></Component2466> : <Component2467>{e.meta}</Component2467>}<Component2469 className={`checkin-place-tags`}>{e.tags.map(e => <Component2468 className={e.tone ? `is-${e.tone}` : ``} key={e.text}>{e.text}</Component2468>)}</Component2469></Component2470><Component2472 className={`checkin-place-side`}>{e.kind === `geo` ? <_Component109 /> : <_J />}<Component2471>{e.sideLabel}</Component2471></Component2472></Component2473>;
  }
  function _Component108({
    count: e
  }) {
    const Component2474 = `i`;
    const Component2475 = `span`;
    return <Component2475 className={`checkin-rating-row`} aria-label={`星级`}>{Array.from({
        length: 5
      }).map((t, n) => <Component2474 className={n < e ? `active` : ``} key={n} />)}</Component2475>;
  }
  function Bq({
    action: e,
    onOpen: t
  }) {
    const Component2476 = `i`;
    const Component2477 = `div`;
    const Component2478 = `p`;
    const Component2479 = `img`;
    const Component2480 = `div`;
    const Component2481 = `button`;
    const Component2482 = `div`;
    return <Component2482 className={`checkin-review-preview`}><Component2477 className={`checkin-rating-row`} aria-label={`评价星级`}>{Array.from({
          length: 5
        }).map((t, n) => <Component2476 className={n < e.stars ? `active` : ``} key={n} />)}</Component2477><Component2478>{e.reviewText}</Component2478><Component2480 className={`checkin-review-images`}>{e.images.map(e => <Component2479 src={e} alt={``} key={e} />)}</Component2480><Component2481 type={`button`} onClick={t}>{`查看完整评价`}<TJ /></Component2481></Component2482>;
  }
  function Vq({
    action: e
  }) {
    let [t, n] = (0, v.useState)(false);
    const Component2483 = `img`;
    const Component2484 = `span`;
    const Component2485 = `strong`;
    const Component2486 = `p`;
    const Component2487 = `div`;
    const Component2488 = `button`;
    return <V.Fragment><Component2488 className={`checkin-bill-preview ${t ? `is-open` : ``}`} type={`button`} onClick={() => n(e => !e)}><Component2483 src={e.receiptImage || Aq} alt={``} /><Component2487><Component2484>{`账单`}</Component2484><Component2485>{e.amount}</Component2485><Component2486>{e.billNo}</Component2486></Component2487><TJ /></Component2488>{t && <Uq action={e} />}</V.Fragment>;
  }
  function Hq({
    action: e,
    onOpen: t
  }) {
    const Component2489 = `img`;
    const Component2490 = `strong`;
    const Component2491 = `p`;
    const Component2492 = `button`;
    const Component2493 = `div`;
    const Component2494 = `div`;
    return <Component2494 className={`checkin-note-preview`}>{e.image && <Component2489 src={e.image} alt={``} />}<Component2493><Component2490>{e.noteTitle}</Component2490><Component2491>{e.noteContent}</Component2491><Component2492 type={`button`} onClick={t}>{`查看笔记`}<TJ /></Component2492></Component2493></Component2494>;
  }
  function Uq({
    action: e
  }) {
    const Component2495 = `dt`;
    const Component2496 = `dd`;
    const Component2497 = `div`;
    const Component2498 = `dt`;
    const Component2499 = `dd`;
    const Component2500 = `div`;
    const Component2501 = `dt`;
    const Component2502 = `dd`;
    const Component2503 = `div`;
    const Component2504 = `dt`;
    const Component2505 = `dd`;
    const Component2506 = `div`;
    const Component2507 = `dl`;
    const Component2508 = `p`;
    const Component2509 = `div`;
    return <Component2509 className={`checkin-bill-detail`} aria-label={`只读账单详情`}><Component2507><Component2497><Component2495>{`金额`}</Component2495><Component2496>{e.amount}</Component2496></Component2497><Component2500><Component2498>{`消费时间`}</Component2498><Component2499>{e.time}</Component2499></Component2500><Component2503><Component2501>{`可见范围`}</Component2501><Component2502>{e.visibility}</Component2502></Component2503><Component2506><Component2504>{`账单编号`}</Component2504><Component2505>{e.billNo}</Component2505></Component2506></Component2507><Component2508>{e.billNote}</Component2508></Component2509>;
  }
  function Wq({
    stats: e
  }) {
    const Component2510 = `span`;
    const Component2511 = `i`;
    const Component2512 = `span`;
    const Component2513 = `div`;
    return <Component2513 className={`checkin-note-stats`}><Component2510><_Component110 />{`赞 `}{e.likes}</Component2510><Component2511 /><Component2512><_Component111 />{`评论 `}{e.comments}</Component2512></Component2513>;
  }
  function Gq({
    action: e,
    onOpen: t
  }) {
    let {
      qa: n
    } = e;
    const Component2514 = `img`;
    const Component2515 = `span`;
    const Component2516 = `p`;
    const Component2517 = `em`;
    const Component2518 = `button`;
    const Component2519 = `div`;
    const Component2520 = `div`;
    return <Component2520 className={`checkin-qa-preview`}><Component2514 src={n.asker.avatar} alt={``} /><Component2519><Component2516><Component2515>{n.asker.name}</Component2515>{`提问：`}{n.question}</Component2516>{n.answer && <Component2517>{n.answer}</Component2517>}<Component2518 type={`button`} onClick={t}>{`去地点页看看`}<TJ /></Component2518></Component2519></Component2520>;
  }
  function Kq({
    comments: e,
    visibleCount: t,
    isLoading: n
  }) {
    let r = e.slice(0, t);
    let i = t < e.length;
    const Component2521 = `span`;
    const Component2522 = `h2`;
    const Component2523 = `img`;
    const Component2524 = `strong`;
    const Component2525 = `time`;
    const Component2526 = `header`;
    const Component2527 = `p`;
    const Component2528 = `div`;
    const Component2529 = `button`;
    const Component2530 = `article`;
    const Component2531 = `p`;
    const Component2532 = `section`;
    return <Component2532 className={`checkin-comments-section`} aria-label={`评论`}><Component2522>{`最近评论`}<Component2521>{`共 `}{e.length}{` 条`}</Component2521></Component2522>{r.map(e => <Component2530 key={e.id}><Component2523 src={e.avatar} alt={``} /><Component2528><Component2526><Component2524>{e.name}</Component2524><Component2525>{e.time}</Component2525></Component2526><Component2527>{e.text}</Component2527></Component2528><Component2529 type={`button`} aria-label={`喜欢${e.name}的评论`}><_Component110 /></Component2529></Component2530>)}<Component2531 className={`checkin-comments-loading ${n ? `is-loading` : ``}`}>{n ? `正在加载更多评论...` : i ? `继续下拉，加载更多评论` : `已经看到全部评论`}</Component2531></Component2532>;
  }
  function _Component107({
    social: e,
    onComment: t
  }) {
    let [n, r] = (0, v.useState)(false);
    let [i, a] = (0, v.useState)(false);
    let [o, s] = (0, v.useState)(false);
    let c = e.likes + +!!n;
    let l = () => {
      s(true);
      t?.();
    };
    const Component2533 = `button`;
    const Component2534 = `span`;
    const Component2535 = `button`;
    const Component2536 = `span`;
    const Component2537 = `button`;
    const Component2538 = `span`;
    const Component2539 = `button`;
    const Component2540 = `footer`;
    return <Component2540 className={`checkin-detail-bottom-bar`}><Component2533 className={`checkin-comment-input`} type={`button`} onClick={l}>{o ? `已留下评论` : `真实发声，言之有物...`}</Component2533><Component2535 className={`checkin-bottom-action ${n ? `is-active` : ``}`} type={`button`} aria-label={n ? `取消点赞` : `点赞`} onClick={() => r(e => !e)}><_Component110 /><Component2534>{c}</Component2534></Component2535><Component2537 className={`checkin-bottom-action ${i ? `is-active` : ``}`} type={`button`} aria-label={i ? `取消收藏` : `收藏`} onClick={() => a(e => !e)}><_J /><Component2536>{`收藏`}</Component2536></Component2537><Component2539 className={`checkin-bottom-action ${o ? `is-active` : ``}`} type={`button`} aria-label={`评论`} onClick={l}><_Component111 /><Component2538>{`评论`}</Component2538></Component2539></Component2540>;
  }
  function Jq(e) {
    let t = [oJ(e), ...(e.linkedItems || []).filter(e => e.type === `note`)].filter(Boolean);
    let n = [{
      id: `${e.id}-root`,
      type: `checkin`,
      time: e.time,
      icon: wq.checkin.icon,
      title: `记录下这次打卡`,
      description: e.title || `这一刻被好好记录了下来。`
    }];
    let r = 1;
    t.forEach(t => {
      if (t.type === `note`) {
        n.push(Xq(e, t, r));
        r += 1;
        return;
      }
      (t.relationBadges || []).forEach(i => {
        let a = Yq(e, t, i, r);
        if (a) {
          n.push(a);
          r += 1;
        }
      });
    });
    return n;
  }
  function Yq(e, t, n, r) {
    let i = n.label || ``;
    let a = lJ(e.time, r * 4);
    let o = {
      id: `${e.id}-${t.id}-${i}-${r}`,
      time: a,
      target: ``
    };
    let s = t.type === `merchant` ? `这家门店` : `这个地点`;
    if (i.includes(`收藏`)) {
      return {
        ...o,
        type: `favorite`,
        icon: wq.favorite.icon,
        title: `收藏了${s}`,
        description: aJ(t.meta)
      };
    }
    if (i.includes(`想去`)) {
      return {
        ...o,
        type: `want`,
        icon: wq.want.icon,
        title: `把${s}标记为想去`,
        description: aJ(t.meta)
      };
    }
    if (i.startsWith(`打卡`)) {
      return {
        ...o,
        type: `checkin`,
        icon: wq.checkin.icon,
        title: `在这里留下了打卡`,
        description: i.match(/\d+/)?.[0] > 1 ? `这是第 ${i.match(/\d+/)?.[0]} 次到这里。` : `第一次把这里记录进足迹。`
      };
    }
    if (i.startsWith(`评价`)) {
      return {
        ...o,
        type: `review`,
        icon: wq.review.icon,
        title: `给${s}写了条评价`,
        description: aJ(t.meta),
        stars: 4,
        reviewText: Tq[r % Tq.length],
        images: [...new Set([t.image, e.coverImage].filter(Boolean))].slice(0, 3),
        route: `/review/${t.id}`
      };
    }
    if (i.startsWith(`问答`)) {
      let n = Number(i.match(/\d+/)?.[0] || 0) > 1;
      let a = Zq(e, r);
      return {
        ...o,
        type: n ? `answer` : `question`,
        icon: wq.question.icon,
        title: n ? `回答了${a.asker.name}的提问` : `向这里提了一个问题`,
        description: ``,
        qa: {
          ...a,
          answer: n ? `傍晚更好看，灯刚亮的时候最出片。` : ``
        },
        route: t.route || `/poi/${t.poiId || t.id}`
      };
    }
    if (i.startsWith(`消费`)) {
      return {
        ...o,
        type: `expense`,
        icon: wq.expense.icon,
        title: `在${s}产生一笔消费`,
        description: aJ(t.meta),
        amount: i.replace(`消费`, ``).trim() || `¥42`,
        billNo: `账单 DP${e.date.replace(/\D/g, ``)}${e.time.replace(`:`, ``)}`,
        billNote: `这笔消费跟随本次打卡保存，仅自己可见。`,
        receiptImage: Aq,
        visibility: `仅自己可见`
      };
    } else {
      return null;
    }
  }
  function Xq(e, t, n) {
    let r = Qq(e, n);
    return {
      id: `${e.id}-${t.id}-note`,
      type: `note`,
      time: lJ(e.time, n * 4),
      icon: wq.note.icon,
      title: wq.note.verb,
      target: ``,
      description: ``,
      stats: r,
      noteTitle: t.name,
      noteContent: t.content || e.summary || e.title,
      image: t.image,
      route: t.route || `/note/${t.id}`
    };
  }
  function Zq(e, t) {
    let n = Mq[(e.id.length + t) % Mq.length];
    return {
      asker: n,
      question: n.question
    };
  }
  function Qq(e, t = 1) {
    let n = e.id.length + t * 7;
    return {
      likes: 12 + n % 38,
      comments: 2 + n % 9
    };
  }
  function $q(e) {
    let t = Fq[tJ(e)] || Fq.city;
    let n = nJ(e);
    let r = e.id.length % Nq.length;
    return Array.from({
      length: n
    }).map((n, i) => {
      let a = Nq[(r + i) % Nq.length];
      let o = t[(i + e.title.length) % t.length];
      return {
        id: `${e.id}-comment-${i + 1}`,
        name: a.name,
        avatar: a.avatar,
        text: o,
        time: Pq[i] || `${i - 10}天前`
      };
    });
  }
  function eJ(e, t) {
    return {
      likes: 3,
      comments: t.length
    };
  }
  function tJ(e) {
    let t = `${e.id} ${e.kind} ${e.title} ${e.geo?.name || ``} ${e.geo?.meta || ``}`;
    if (/airport|flight|机场|候机|机票/i.test(t)) {
      return `airport`;
    } else if (/note-only|笔记|雨后|街口/i.test(t)) {
      return `note`;
    } else if (/wujiaochang|凌晨|深夜|五角场/i.test(t)) {
      return `lateNight`;
    } else if (/coffee|咖啡|Peet/i.test(t)) {
      return `cafe`;
    } else if (/餐|饭|面|小吃|菜|消费|noodle/i.test(t)) {
      return `food`;
    } else {
      return `city`;
    }
  }
  function nJ(e) {
    let t = {
      "pudong-flight": 20,
      "wujiaochang-late": 14,
      "yanping-note-only": 3,
      "peets-single-poi": 7,
      "bund-evening-hub": 18,
      "hongqiao-train-ticket": 9,
      "pingliang-window-note": 4,
      "fuxing-park": 6,
      "hangzhou-tea": 12
    };
    if (t[e.id]) {
      return t[e.id];
    } else {
      return 3 + e.id.length % 13;
    }
  }
  function rJ(e, t, n) {
    if (t?.type === `merchant`) {
      return `门店足迹`;
    } else if (t?.type === `interest`) {
      return `地点足迹`;
    } else if (n) {
      return `生活笔记`;
    } else if (e.geo?.typeLabel?.includes(`机场`)) {
      return `旅途足迹`;
    } else if (e.geo?.typeLabel?.includes(`道路`)) {
      return `街边记录`;
    } else {
      return `生活足迹`;
    }
  }
  function iJ(e, t, n, r, i) {
    if (t) {
      let r = t.type === `merchant`;
      return {
        kind: t.type,
        name: t.name,
        meta: aJ(t.meta),
        image: t.image || e.coverImage || n?.image || ``,
        route: t.route || (t.poiId ? `/poi/${t.poiId}` : ``),
        distance: r ? `5.8km` : ``,
        rating: r ? `4.8` : ``,
        sideLabel: r ? `8.7万` : `收藏`,
        tags: r ? [{
          text: `黄浦区热门榜 · 第 2 名`,
          tone: `rank`
        }, {
          text: `近期来过 312 · 口味在线 280`,
          tone: `social`
        }] : [{
          text: `适合拍照`,
          tone: `rank`
        }, {
          text: `附近来过 12 次`,
          tone: `social`
        }]
      };
    }
    return {
      kind: `geo`,
      name: e.geo?.name || r,
      meta: aJ(e.geo?.meta || i),
      image: n?.image || e.coverImage || ``,
      distance: ``,
      rating: ``,
      sideLabel: `位置`,
      tags: [{
        text: e.date ? `${e.date} ${e.time}` : `这次记录在这里`,
        tone: `rank`
      }, {
        text: n?.name || `带位置的生活记录`,
        tone: `social`
      }]
    };
  }
  function aJ(e) {
    if (e) {
      return String(e).replace(/LBS/g, `位置`).replace(/兴趣POI/g, `兴趣点`).replace(/商户POI/g, `门店`).replace(/POI/g, `地点`).replace(/关联/g, `记录`).replace(/取当地/g, `记录在`);
    } else {
      return ``;
    }
  }
  function oJ(e) {
    let t = (e.linkedItems || []).filter(e => e.type === `merchant` || e.type === `interest`);
    if (t.length) {
      return e.primaryPoiId && t.find(t => t.poiId === e.primaryPoiId) || t[0];
    } else {
      return null;
    }
  }
  function sJ(e) {
    return (e.linkedItems || []).find(e => e.type === `note`) || null;
  }
  function cJ(e) {
    return e.coverImage || oJ(e)?.image || sJ(e)?.image || ``;
  }
  function lJ(e, t) {
    let [n, r] = e.split(`:`);
    let i = new Date(2024, 0, 1, Number(n || 0), Number(r || 0) + t);
    return `${String(i.getHours()).padStart(2, `0`)}:${String(i.getMinutes()).padStart(2, `0`)}`;
  }
  function _Component101() {
    const Component2541 = `circle`;
    const Component2542 = `path`;
    const Component2543 = `svg`;
    return <Component2543 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2541 cx={`12`} cy={`12`} r={`8`} /><Component2542 d={`M4 12h16M12 4c2 2.2 3 4.8 3 8s-1 5.8-3 8M12 4c-2 2.2-3 4.8-3 8s1 5.8 3 8`} /></Component2543>;
  }
  function _Component102() {
    const Component2544 = `circle`;
    const Component2545 = `path`;
    const Component2546 = `circle`;
    const Component2547 = `path`;
    const Component2548 = `svg`;
    return <Component2548 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2544 cx={`9`} cy={`9`} r={`3`} /><Component2545 d={`M3.8 18.5a5.2 5.2 0 0 1 10.4 0`} /><Component2546 cx={`16.7`} cy={`10`} r={`2.4`} /><Component2547 d={`M14.7 15.6a4.4 4.4 0 0 1 5.5 3`} /></Component2548>;
  }
  function _Component103() {
    const Component2549 = `rect`;
    const Component2550 = `path`;
    const Component2551 = `svg`;
    return <Component2551 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2549 x={`5`} y={`10`} width={`14`} height={`10`} rx={`2.4`} /><Component2550 d={`M8.2 10V7.8a3.8 3.8 0 0 1 7.6 0V10`} /></Component2551>;
  }
  function _Component104() {
    const Component2552 = `path`;
    const Component2553 = `svg`;
    return <Component2553 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2552 d={`m15 4-8 8 8 8`} /></Component2553>;
  }
  function _Component105() {
    const Component2554 = `path`;
    const Component2555 = `path`;
    const Component2556 = `svg`;
    return <Component2556 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2554 d={`M8 12H6.5A2.5 2.5 0 0 0 4 14.5v4A2.5 2.5 0 0 0 6.5 21h11A2.5 2.5 0 0 0 20 18.5v-4A2.5 2.5 0 0 0 17.5 12H16`} /><Component2555 d={`M12 15V3m0 0 4 4m-4-4L8 7`} /></Component2556>;
  }
  function _Component106() {
    const Component2557 = `circle`;
    const Component2558 = `circle`;
    const Component2559 = `circle`;
    const Component2560 = `svg`;
    return <Component2560 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2557 cx={`5`} cy={`12`} r={`1.3`} /><Component2558 cx={`12`} cy={`12`} r={`1.3`} /><Component2559 cx={`19`} cy={`12`} r={`1.3`} /></Component2560>;
  }
  function _Component109() {
    const Component2561 = `path`;
    const Component2562 = `circle`;
    const Component2563 = `svg`;
    return <Component2563 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2561 d={`M12 21s6-5.3 6-11a6 6 0 0 0-12 0c0 5.7 6 11 6 11Z`} /><Component2562 cx={`12`} cy={`10`} r={`2`} /></Component2563>;
  }
  function _J() {
    const Component2564 = `path`;
    const Component2565 = `svg`;
    return <Component2565 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2564 d={`m12 4 2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7L12 4Z`} /></Component2565>;
  }
  function _Component110() {
    const Component2566 = `path`;
    const Component2567 = `svg`;
    return <Component2567 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2566 d={`M20.2 6.4c-1.7-2.1-4.8-2-6.5-.2L12 8l-1.7-1.8c-1.7-1.8-4.8-1.9-6.5.2-1.8 2.2-1.4 5.4.7 7.3L12 20l7.5-6.3c2.1-1.9 2.5-5.1.7-7.3Z`} /></Component2567>;
  }
  function _Component111() {
    const Component2568 = `path`;
    const Component2569 = `path`;
    const Component2570 = `svg`;
    return <Component2570 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2568 d={`M5 6.8A3.8 3.8 0 0 1 8.8 3h6.4A3.8 3.8 0 0 1 19 6.8v4.7a3.8 3.8 0 0 1-3.8 3.8h-2.6L7.2 20v-4.7A3.8 3.8 0 0 1 5 11.5Z`} /><Component2569 d={`M9 9.2h6M9 12h4.2`} /></Component2570>;
  }
  function _Component98() {
    const Component2571 = `circle`;
    const Component2572 = `circle`;
    const Component2573 = `svg`;
    return <Component2573 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2571 cx={`12`} cy={`12`} r={`7`} /><Component2572 cx={`12`} cy={`12`} r={`2.4`} /></Component2573>;
  }
  function _Component99() {
    const Component2574 = `path`;
    const Component2575 = `path`;
    const Component2576 = `svg`;
    return <Component2576 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2574 d={`M5 6.8A2.8 2.8 0 0 1 7.8 4h8.4A2.8 2.8 0 0 1 19 6.8v5.8a2.8 2.8 0 0 1-2.8 2.8H11l-4.2 3.2v-3.2A2.8 2.8 0 0 1 5 12.6Z`} /><Component2575 d={`m12 7.2.9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2L9.1 9.3l2-.3.9-1.8Z`} /></Component2576>;
  }
  function SJ() {
    const Component2577 = `circle`;
    const Component2578 = `path`;
    const Component2579 = `path`;
    const Component2580 = `svg`;
    return <Component2580 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2577 cx={`12`} cy={`12`} r={`8`} /><Component2578 d={`M9.8 9.8a2.3 2.3 0 1 1 3.6 1.9c-.9.6-1.4 1.1-1.4 2.1`} /><Component2579 d={`M12 17h.1`} /></Component2580>;
  }
  function CJ() {
    const Component2581 = `path`;
    const Component2582 = `path`;
    const Component2583 = `circle`;
    const Component2584 = `svg`;
    return <Component2584 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2581 d={`M4 7.5A2.5 2.5 0 0 1 6.5 5H18v14H6.5A2.5 2.5 0 0 1 4 16.5v-9Z`} /><Component2582 d={`M14 12h6v4h-6a2 2 0 0 1 0-4Z`} /><Component2583 cx={`16`} cy={`14`} r={`.8`} /></Component2584>;
  }
  function _Component100() {
    const Component2585 = `path`;
    const Component2586 = `path`;
    const Component2587 = `svg`;
    return <Component2587 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2585 d={`M6 4h9l3 3v13H6Z`} /><Component2586 d={`M14 4v4h4M9 11h6M9 14.5h6M9 18h3`} /></Component2587>;
  }
  function TJ() {
    const Component2588 = `path`;
    const Component2589 = `svg`;
    return <Component2589 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2588 d={`m9 5 7 7-7 7`} /></Component2589>;
  }
  function NoteDetailPage() {
    let e = it();
    const Component2590 = `img`;
    const Component2591 = `button`;
    const Component2592 = `button`;
    const Component2593 = `button`;
    const Component2594 = `button`;
    const Component2595 = `button`;
    const Component2596 = `button`;
    const Component2597 = `button`;
    const Component2598 = `main`;
    return <Component2598 className={`note-detail-page`} aria-label={`笔记详情`}><Component2590 className={`note-detail-shot`} src={`https://img.meituan.net/dpmobile/be6784850ba900e89bd9c7f0f8467fa41045426.png.webp`} alt={``} draggable={`false`} /><Component2591 className={`note-detail-hotspot note-detail-back`} type={`button`} aria-label={`返回`} onClick={() => e(-1)} /><Component2592 className={`note-detail-hotspot note-detail-follow`} type={`button`} aria-label={`关注作者`} /><Component2593 className={`note-detail-hotspot note-detail-share`} type={`button`} aria-label={`分享笔记`} /><Component2594 className={`note-detail-hotspot note-detail-poi`} type={`button`} aria-label={`查看商户`} onClick={() => e(Qr(`xinrongjie`))} /><Component2595 className={`note-detail-hotspot note-detail-like`} type={`button`} aria-label={`点赞`} /><Component2596 className={`note-detail-hotspot note-detail-favorite`} type={`button`} aria-label={`收藏`} /><Component2597 className={`note-detail-hotspot note-detail-comment`} type={`button`} aria-label={`评论`} /></Component2598>;
  }
  function NotePublishPage() {
    let e = it();
    const Component2599 = `img`;
    const Component2600 = `button`;
    const Component2601 = `main`;
    return <Component2601 className={`note-publish-page`} aria-label={`发布笔记`}><Component2599 src={`https://img.meituan.net/dpmobile/a8af3c7462fe4c067f6b889a44490d272908300.png.webp`} alt={``} draggable={`false`} /><Component2600 className={`note-publish-page-back`} type={`button`} aria-label={`返回`} onClick={() => e(-1)} /></Component2601>;
  }
  function ReviewDetailPage() {
    let e = it();
    const Component2602 = `img`;
    const Component2603 = `button`;
    const Component2604 = `button`;
    const Component2605 = `button`;
    const Component2606 = `button`;
    const Component2607 = `button`;
    const Component2608 = `button`;
    const Component2609 = `button`;
    const Component2610 = `button`;
    const Component2611 = `main`;
    return <Component2611 className={`review-detail-page`} aria-label={`评价详情`}><Component2602 className={`review-detail-shot`} src={`https://img.meituan.net/dpmobile/9d29b6d60463ad593f2de02a31c51c454928523.png.webp`} alt={``} draggable={`false`} /><Component2603 className={`review-detail-hotspot review-detail-back`} type={`button`} aria-label={`返回`} onClick={() => e(-1)} /><Component2604 className={`review-detail-hotspot review-detail-share`} type={`button`} aria-label={`分享评价`} /><Component2605 className={`review-detail-hotspot review-detail-more`} type={`button`} aria-label={`更多`} /><Component2606 className={`review-detail-hotspot review-detail-follow`} type={`button`} aria-label={`关注作者`} /><Component2607 className={`review-detail-hotspot review-detail-poi`} type={`button`} aria-label={`查看商户`} onClick={() => e(Qr(`xinrongjie`))} /><Component2608 className={`review-detail-hotspot review-detail-helpful`} type={`button`} aria-label={`有帮助`} /><Component2609 className={`review-detail-hotspot review-detail-favorite`} type={`button`} aria-label={`收藏`} /><Component2610 className={`review-detail-hotspot review-detail-comment`} type={`button`} aria-label={`评论`} /></Component2611>;
  }
  var kJ = [{
    id: `shanghai-tan`,
    name: `上海滩餐厅 (BFC外滩金融中心店)`,
    cover: `https://img.meituan.net/dpmobile/271ddcff425fb94a91ef4eaf2064807f184415.png.webp`,
    badge: `https://img.meituan.net/dpmobile/51253e0004ee0be70e5524188adb620717467.png.webp`,
    score: `4.8`,
    reviews: `7958`,
    price: `￥580/人`,
    category: `本帮菜`,
    area: `外滩商圈`,
    distance: `4.7km`,
    status: `11:00营业`,
    tags: [`黑珍珠`, `2026 上榜一钻餐厅`, `神券 减 6 元`],
    quote: `窗外是璀璨夜景，熏鱼冷香真解馋`,
    deals: [{
      type: `券`,
      price: `￥70`,
      text: `100元代金券`
    }, {
      type: `惠`,
      price: `￥592`,
      text: `6.3折【午市】精致双人套餐（含茶饮）`
    }],
    crown: `blue`
  }, {
    id: `minase`,
    name: `Minase水濑 · 日料放题 (外滩店)`,
    cover: `https://img.meituan.net/dpmobile/c8801a97e312e2b02a32d541d14e70fc264307.png.webp`,
    score: `4.4`,
    reviews: `11672`,
    price: `￥753/人`,
    category: `海鲜自助`,
    area: `北外滩/外白渡桥`,
    distance: `4.0km`,
    tags: [`榜 上海自助餐销量榜第1名`, `神券 减 29 元`],
    deals: [{
      type: `惠`,
      price: `￥770`,
      origin: `￥1098`,
      text: `【单人餐】水濑·锦鲤盛宴（全...`
    }],
    photos: [`https://images.unsplash.com/photo-1553621042-f6e147245754?w=150&h=120&fit=crop`, `https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=150&h=120&fit=crop`, `https://images.unsplash.com/photo-1563612116625-3012372fccce?w=150&h=120&fit=crop`],
    crown: `gold`
  }, {
    id: `xinrongji`,
    poiId: `xinrongjie`,
    name: `新荣记(BFC外滩金融中心店)`,
    cover: `https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=260&h=260&fit=crop`,
    score: `4.8`,
    reviews: `5419`,
    price: `￥856/人`,
    category: `苏浙菜`,
    area: `外滩商圈`,
    distance: `5.8km`,
    tags: [`点评榜单 黄浦区苏浙菜热门榜 · 第2名`, `收录8年`],
    quote: `沙蒜豆面果然一般般，燕窝酥皮包好吃`,
    deals: [{
      type: `礼`,
      price: `赠`,
      text: `打卡记录五一足迹，赢评友节百万好礼`
    }],
    crown: `gold`
  }, {
    id: `tea`,
    name: `茶百道 香草锡兰奶`,
    cover: `https://images.unsplash.com/photo-1558857563-b371033873b8?w=260&h=260&fit=crop`,
    score: `4.7`,
    reviews: `2381`,
    price: `￥14/人`,
    category: `茶饮果汁`,
    area: `南京东路`,
    distance: `1.2km`,
    tags: [`新人专享价`, `特价团 天天低价`],
    deals: [{
      type: `团`,
      price: `￥1.99`,
      text: `香草锡兰奶新人专享`
    }],
    crown: `none`
  }];
  function FoodChannelPage() {
    let e = it();
    const Component2612 = `img`;
    const Component2613 = `button`;
    const Component2614 = `section`;
    const Component2615 = `section`;
    const Component2616 = `main`;
    return <Component2616 className={`food-page`} aria-label={`美食频道`}><Component2614 className={`food-top-shot`} aria-label={`美食频道导航`}><Component2612 src={`https://img.meituan.net/dpmobile/1bc7e8169842bc09eef05ae929151c822282547.png.webp`} alt={``} draggable={`false`} /><Component2613 className={`food-back-hotspot`} type={`button`} aria-label={`返回`} onClick={() => e(`/`)} /></Component2614><Component2615 className={`food-list`} aria-label={`美食商户列表`}>{kJ.map(t => <_Component112 item={t} onOpen={() => e(Qr(t.poiId || t.id))} key={t.id} />)}</Component2615></Component2616>;
  }
  function _Component112({
    item: e,
    onOpen: t
  }) {
    const Component2617 = `img`;
    const Component2618 = `div`;
    const Component2619 = `h2`;
    const Component2620 = `span`;
    const Component2621 = `b`;
    const Component2622 = `div`;
    const Component2623 = `strong`;
    const Component2624 = `span`;
    const Component2625 = `em`;
    const Component2626 = `i`;
    const Component2627 = `div`;
    const Component2628 = `span`;
    const Component2629 = `span`;
    const Component2630 = `b`;
    const Component2631 = `div`;
    const Component2632 = `span`;
    const Component2633 = `div`;
    const Component2634 = `p`;
    const Component2635 = `span`;
    const Component2636 = `strong`;
    const Component2637 = `del`;
    const Component2638 = `em`;
    const Component2639 = `div`;
    const Component2640 = `img`;
    const Component2641 = `div`;
    const Component2642 = `div`;
    const Component2643 = `article`;
    return <Component2643 className={`food-merchant-card`} onClick={t}><Component2618 className={`food-merchant-cover`}><Component2617 src={e.cover} alt={``} /></Component2618><Component2642 className={`food-merchant-main`}><Component2622 className={`food-merchant-title-row`}><Component2619>{e.name}</Component2619>{e.crown !== `none` && <Component2620 className={`food-crown is-${e.crown}`} />}{e.id === `shanghai-tan` && <Component2621 className={`food-booking`}>{`订`}</Component2621>}</Component2622><Component2627 className={`food-rating-row`}><MJ muted={e.score === `4.4`} /><Component2623>{e.score}</Component2623><Component2624>{e.reviews}{` 条`}</Component2624><Component2625>{e.price}</Component2625>{e.status && <Component2626>{e.status}</Component2626>}</Component2627><Component2631 className={`food-meta-row`}><Component2628>{e.category}</Component2628><Component2629>{e.area}</Component2629><Component2630>{e.distance}</Component2630></Component2631><Component2633 className={`food-tag-row`}>{e.tags.map(e => <Component2632 className={[e === `黑珍珠` ? `is-dark` : ``, e.includes(`神券`) || e.includes(`新人`) ? `is-coupon` : ``].filter(Boolean).join(` `)} key={e}>{e}</Component2632>)}</Component2633>{e.quote && <Component2634 className={`food-quote`}>{`“`}{e.quote}{`”`}</Component2634>}{e.deals.map(e => <Component2639 className={`food-deal-row`} key={`${e.type}-${e.text}`}><Component2635>{e.type}</Component2635><Component2636>{e.price}</Component2636>{e.origin && <Component2637>{e.origin}</Component2637>}<Component2638>{e.text}</Component2638></Component2639>)}{e.photos && <Component2641 className={`food-photo-strip`}>{e.photos.map(e => <Component2640 src={e} alt={``} key={e} />)}</Component2641>}</Component2642></Component2643>;
  }
  function MJ({
    muted: e = false
  }) {
    const Component2644 = `i`;
    const Component2645 = `span`;
    return <Component2645 className={`food-stars`} aria-hidden={`true`}>{Array.from({
        length: 5
      }).map((t, n) => <Component2644 className={e && n === 4 ? `muted` : ``} key={n}>{`★`}</Component2644>)}</Component2645>;
  }
  function DealDetailPage() {
    let e = it();
    const Component2646 = `img`;
    const Component2647 = `button`;
    const Component2648 = `button`;
    const Component2649 = `main`;
    return <Component2649 className={`deal-detail-page`} aria-label={`团购详情`}><Component2646 className={`deal-detail-shot`} src={`https://img.meituan.net/dpmobile/c938986023e116e5141b7393ee359e971089033.png.webp`} alt={``} draggable={`false`} /><Component2647 className={`deal-detail-hotspot deal-detail-back`} type={`button`} aria-label={`返回`} onClick={() => e(-1)} /><Component2648 className={`deal-detail-hotspot deal-detail-buy`} type={`button`} aria-label={`领券购`} /></Component2649>;
  }
  var PJ = [`default`, `late_work`, `lunch`, `local`, `citytrip`, `domestic`, `overseas`, `weekend`, `commute`, `cafe`, `park`];
  function SceneSelectPage() {
    let e = it();
    let t = Zn(tt().search);
    let n = (0, v.useMemo)(() => PJ.map(e => [e, Kn[e]]).filter(([, e]) => !!e), []);
    let r = t => {
      e(`/?scene=${t}`);
    };
    const Component2650 = `span`;
    const Component2651 = `button`;
    const Component2652 = `p`;
    const Component2653 = `h1`;
    const Component2654 = `div`;
    const Component2655 = `header`;
    const Component2656 = `span`;
    const Component2657 = `p`;
    const Component2658 = `strong`;
    const Component2659 = `div`;
    const Component2660 = `em`;
    const Component2661 = `section`;
    const Component2662 = `span`;
    const Component2663 = `strong`;
    const Component2664 = `em`;
    const Component2665 = `div`;
    const Component2666 = `div`;
    const Component2669 = `div`;
    const Component2670 = `button`;
    const Component2671 = `section`;
    const Component2672 = `main`;
    return <Component2672 className={`scene-select-page`}><Component2655 className={`scene-select-head`}><Component2651 className={`scene-select-back`} type={`button`} aria-label={`返回`} onClick={() => e(-1)}><Component2650 /></Component2651><Component2654><Component2652>{`Preview Scene`}</Component2652><Component2653>{`切换预览场景`}</Component2653></Component2654></Component2655><Component2661 className={`scene-select-current`}><Component2656>{Kn[t]?.icon || Kn.default.icon}</Component2656><Component2659><Component2657>{`当前场景`}</Component2657><Component2658>{Kn[t]?.name || Kn.default.name}</Component2658></Component2659><Component2660>{t}</Component2660></Component2661><Component2671 className={`scene-select-grid`} aria-label={`场景列表`}>{n.map(([e, n]) => <Component2670 className={`scene-card ${t === e ? `is-active` : ``}`} type={`button`} onClick={() => r(e)} key={e}><Component2662 className={`scene-card-icon`}>{n.icon}</Component2662><Component2665 className={`scene-card-copy`}><Component2663>{n.name}</Component2663><Component2664>{e}</Component2664></Component2665><Component2666 className={`scene-card-landmark`}>{n.landmarks?.[0] || `淮海中路步行街`}</Component2666><Component2669 className={`scene-card-emotions`}>{(n.emotions || []).slice(0, 4).map(e => {
              let t = B[e];
              if (t) {
                const Component2667 = `img`;
                const Component2668 = `span`;
                return <Component2668 style={{
                  "--emotion-color": t.color
                }} title={t.label} key={e}><Component2667 src={t.picUrl} alt={``} /></Component2668>;
              } else {
                return null;
              }
            })}</Component2669></Component2670>)}</Component2671></Component2672>;
  }
  var IJ = [`satisfied`, `peaceful`, `cozy`, `inspired`];
  var LJ = [`work`, `coffee`, `emo`, `peaceful`];
  var RJ = {
    satisfied: `开心`,
    peaceful: `放松`,
    cozy: `平静`,
    inspired: `灵感`,
    work: `班味`,
    coffee: `提神`,
    emo: `emo`
  };
  var zJ = `上海市 · 黄浦区`;
  var BJ = `18°C 晴`;
  function VJ(e) {
    let t = B[e];
    return t && {
      ...t,
      label: RJ[e] || t.label
    };
  }
  function HJ(e, t) {
    let n = e.slice(0, 4);
    if (t?.id && !n.includes(t.id)) {
      n[3] = t.id;
    }
    return n.map(VJ).filter(Boolean);
  }
  function UJ(e) {
    if (!e?.videoWidth || !e?.videoHeight) {
      return null;
    }
    let t = document.createElement(`canvas`);
    t.width = e.videoWidth;
    t.height = e.videoHeight;
    let n = t.getContext(`2d`);
    if (n) {
      n.drawImage(e, 0, 0, t.width, t.height);
      return t.toDataURL(`image/jpeg`, 0.9);
    } else {
      return null;
    }
  }
  function WJ(e) {
    let t = new Date(e);
    let n = String(t.getMonth() + 1).padStart(2, `0`);
    let r = String(t.getDate()).padStart(2, `0`);
    return `${t.getFullYear()}.${n}.${r}`;
  }
  function GJ(e) {
    let t = new Date(e);
    return `${String(t.getHours()).padStart(2, `0`)}:${String(t.getMinutes()).padStart(2, `0`)}`;
  }
  function FootprintCameraPage() {
    let e = it();
    let t = tt();
    let n = (0, v.useRef)(null);
    let [r, i] = (0, v.useState)(false);
    let [a, o] = (0, v.useState)(VJ(IJ[0]));
    let [s, c] = (0, v.useState)(false);
    let [l, u] = (0, v.useState)(null);
    let [d, f] = (0, v.useState)(`photo`);
    let p = r ? LJ : IJ;
    let m = (0, v.useMemo)(() => HJ(p, a), [p, a]);
    let h = r ? `识别到你的场景，最佳匹配的此刻心情是...` : `心情怎么样?`;
    let g = t.state?.fromLbsSuccess === true;
    let _ = t.state?.returnState;
    (0, v.useEffect)(() => {
      let e = window.setTimeout(() => {
        i(true);
        o(VJ(`work`));
      }, 1500);
      return () => window.clearTimeout(e);
    }, []);
    const Component2673 = `video`;
    const Component2674 = `div`;
    const Component2675 = `div`;
    const Component2676 = `button`;
    const Component2677 = `h1`;
    const Component2678 = `span`;
    const Component2679 = `button`;
    const Component2680 = `span`;
    const Component2681 = `button`;
    const Component2682 = `span`;
    const Component2683 = `button`;
    const Component2684 = `div`;
    const Component2685 = `header`;
    const Component2686 = `button`;
    const Component2687 = `button`;
    const Component2688 = `img`;
    const Component2689 = `span`;
    const Component2690 = `div`;
    const Component2691 = `img`;
    const Component2692 = `span`;
    const Component2693 = `em`;
    const Component2694 = `button`;
    const Component2695 = `span`;
    const Component2696 = `em`;
    const Component2697 = `button`;
    const Component2698 = `div`;
    const Component2699 = `span`;
    const Component2700 = `button`;
    const Component2701 = `span`;
    const Component2702 = `button`;
    const Component2703 = `span`;
    const Component2704 = `button`;
    const Component2705 = `div`;
    const Component2706 = `button`;
    const Component2707 = `div`;
    const Component2708 = `section`;
    const Component2709 = `div`;
    const Component2710 = `div`;
    const Component2711 = `img`;
    const Component2712 = `video`;
    const Component2713 = `div`;
    const Component2714 = `span`;
    const Component2715 = `strong`;
    const Component2716 = `div`;
    const Component2717 = `img`;
    const Component2718 = `small`;
    const Component2719 = `strong`;
    const Component2720 = `div`;
    const Component2721 = `div`;
    const Component2722 = `div`;
    const Component2723 = `strong`;
    const Component2724 = `span`;
    const Component2725 = `div`;
    const Component2726 = `div`;
    const Component2727 = `article`;
    const Component2728 = `button`;
    const Component2729 = `button`;
    const Component2730 = `div`;
    const Component2731 = `section`;
    const Component2732 = `main`;
    return <Component2732 className={`footprint-tool-page footprint-camera-page`} style={{
      "--mood-color": a?.color || `#8B9BAB`
    }}><Component2673 ref={n} className={`ft-camera-video`} src={`/footprint-camera-preview.mp4`} autoPlay={true} loop={true} muted={true} playsInline={true} /><Component2674 className={`ft-camera-sky-wash`} /><Component2675 className={`ft-camera-bottom-fade`} /><Component2685 className={`ft-camera-nav`}><Component2676 type={`button`} aria-label={`返回`} onClick={() => e(-1)}><_Component113 /></Component2676><Component2677>{`足迹相机`}</Component2677><Component2684><Component2679 type={`button`} aria-label={`闪光灯`}><YJ /><Component2678>{`闪光灯`}</Component2678></Component2679><Component2681 type={`button`} aria-label={`翻转镜头`}><XJ /><Component2680>{`翻转`}</Component2680></Component2681><Component2683 type={`button`} aria-label={`更多`}><JJ /><Component2682>{`更多`}</Component2682></Component2683></Component2684></Component2685><Component2686 className={`ft-camera-locate-chip`} type={`button`}><ZJ />{zJ}<QJ /></Component2686><Component2687 className={`ft-camera-focus`} type={`button`} aria-label={`对焦`}><$J /></Component2687><Component2708 className={`ft-camera-control-panel ${r ? `is-recognized` : ``}`} aria-label={`拍摄控制区`}><Component2690 className={`ft-camera-mood-bubble`}><Component2688 src={a.picUrl} alt={``} /><Component2689>{h}</Component2689></Component2690><Component2698 className={`ft-camera-mood-row`}>{m.map(e => <Component2694 className={e.id === a.id ? `is-active` : ``} type={`button`} style={{
            "--item-color": e.color
          }} onClick={() => o(e)} key={e.id}><Component2692><Component2691 src={e.picUrl} alt={``} /></Component2692><Component2693>{e.label}</Component2693></Component2694>)}<Component2697 className={`is-more`} type={`button`} aria-label={`更多心情`} onClick={() => c(true)}><Component2695><JJ /></Component2695><Component2696>{`更多`}</Component2696></Component2697></Component2698><Component2705 className={`ft-camera-actions`}><Component2700 className={`ft-camera-side-action`} type={`button`} onClick={() => e(`/note-publish`, {
            state: {
              from: `footprint-camera`
            }
          })}><_Component114 /><Component2699>{`相册`}</Component2699></Component2700><Component2702 className={`ft-camera-shutter ${l ? `is-saved` : ``}`} type={`button`} aria-label={`拍照`} onClick={() => {
            let e = Date.now();
            u({
              image: UJ(n.current),
              timestamp: e
            });
          }}><Component2701 /></Component2702><Component2704 className={`ft-camera-side-action`} type={`button`}><_Component115 /><Component2703>{`视频`}</Component2703></Component2704></Component2705><Component2707 className={`ft-camera-mode-tabs`} aria-label={`拍摄模式`}>{[[`photo`, `拍照`], [`video`, `视频`], [`template`, `模板`]].map(([e, t]) => <Component2706 className={d === e ? `is-active` : ``} type={`button`} onClick={() => f(e)} key={e}>{t}</Component2706>)}</Component2707></Component2708>{s && <Component2710 className={`ft-camera-emotion-layer`} role={`presentation`} onClick={() => c(false)}><Component2709 role={`presentation`} onClick={e => e.stopPropagation()}><Or className={`ft-camera-emotion-popover`} title={`切换情绪`} selectedEmotionId={a.id} currentEmotion={a} onSelect={e => {
            o(VJ(e.id) || e);
            c(false);
          }} /></Component2709></Component2710>}{l && <Component2731 className={`ft-camera-preview-layer`} aria-label={`照片预览`}><Component2727 className={`ft-camera-preview-photo`}>{l.image ? <Component2711 src={l.image} alt={``} /> : <Component2712 src={`/footprint-camera-preview.mp4`} autoPlay={true} loop={true} muted={true} playsInline={true} />}<Component2713 className={`ft-camera-preview-shade`} /><Component2716 className={`ft-camera-preview-time`}><Component2714>{WJ(l.timestamp)}</Component2714><Component2715>{GJ(l.timestamp)}</Component2715></Component2716><Component2721 className={`ft-camera-preview-mood`}><Component2717 src={a.picUrl} alt={``} /><Component2720><Component2718>{`当前心情`}</Component2718><Component2719>{a.label}</Component2719></Component2720></Component2721><Component2722 className={`ft-camera-preview-logo`} aria-label={`大众点评`}><_Component116 /></Component2722><Component2726 className={`ft-camera-preview-weather`}><_Component117 /><Component2725><Component2723>{BJ}</Component2723><Component2724>{zJ}</Component2724></Component2725></Component2726></Component2727><Component2730 className={`ft-camera-preview-actions`}><Component2728 type={`button`} onClick={() => {
            let t = l?.timestamp || Date.now();
            let n = {
              image: l?.image || `https://img.meituan.net/dpmobile/a883529e65d4ff5869cb2668774980363919603.jpg.webp`,
              timestamp: t
            };
            if (g && _) {
              e(`/lbs-success-v2`, {
                replace: true,
                state: {
                  ..._,
                  restored: true,
                  lbsPhoto: n,
                  lbsData: {
                    ...(_.lbsData || {}),
                    photo: n
                  }
                }
              });
              return;
            }
            e(`/lbs-success-v2`, {
              state: {
                lbsData: {
                  emotion: a,
                  landmark: zJ,
                  weather: {
                    icon: `sunny`,
                    text: BJ
                  },
                  timestamp: t,
                  source: `footprint-camera`,
                  photo: n
                },
                lbsPhoto: n,
                lbsScene: `local`
              }
            });
          }}>{`确认打卡`}</Component2728><Component2729 type={`button`} onClick={() => {
            u(null);
          }}>{`再拍一张`}</Component2729></Component2730></Component2731>}</Component2732>;
  }
  function _Component113() {
    const Component2733 = `path`;
    const Component2734 = `svg`;
    return <Component2734 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2733 d={`m15 4-8 8 8 8`} /></Component2734>;
  }
  function JJ() {
    const Component2735 = `circle`;
    const Component2736 = `circle`;
    const Component2737 = `circle`;
    const Component2738 = `svg`;
    return <Component2738 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2735 cx={`5`} cy={`12`} r={`1.5`} /><Component2736 cx={`12`} cy={`12`} r={`1.5`} /><Component2737 cx={`19`} cy={`12`} r={`1.5`} /></Component2738>;
  }
  function YJ() {
    const Component2739 = `path`;
    const Component2740 = `svg`;
    return <Component2740 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2739 d={`m13.5 2-6 10h4l-1 10 6-11h-4l1-9Z`} /></Component2740>;
  }
  function XJ() {
    const Component2741 = `path`;
    const Component2742 = `path`;
    const Component2743 = `svg`;
    return <Component2743 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2741 d={`M20 7v5h-5`} /><Component2742 d={`M4.8 14.6A7.8 7.8 0 0 0 18.5 17M19.2 9.4A7.8 7.8 0 0 0 5.5 7`} /></Component2743>;
  }
  function ZJ() {
    const Component2744 = `path`;
    const Component2745 = `circle`;
    const Component2746 = `svg`;
    return <Component2746 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2744 d={`M12 21s7-6.1 7-12A7 7 0 0 0 5 9c0 5.9 7 12 7 12Z`} /><Component2745 cx={`12`} cy={`9`} r={`2.4`} /></Component2746>;
  }
  function QJ() {
    const Component2747 = `path`;
    const Component2748 = `svg`;
    return <Component2748 viewBox={`0 0 16 16`} aria-hidden={`true`}><Component2747 d={`m4 6 4 4 4-4`} /></Component2748>;
  }
  function $J() {
    const Component2749 = `circle`;
    const Component2750 = `path`;
    const Component2751 = `svg`;
    return <Component2751 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2749 cx={`12`} cy={`12`} r={`3.2`} /><Component2750 d={`M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4`} /></Component2751>;
  }
  function _Component117() {
    const Component2752 = `circle`;
    const Component2753 = `path`;
    const Component2754 = `svg`;
    return <Component2754 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2752 cx={`12`} cy={`12`} r={`4.2`} /><Component2753 d={`M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M18.5 5.5l-1.4 1.4M6.9 17.1l-1.4 1.4`} /></Component2754>;
  }
  function _Component116() {
    const Component2755 = `path`;
    const Component2756 = `circle`;
    const Component2757 = `path`;
    const Component2758 = `g`;
    const Component2759 = `text`;
    const Component2760 = `text`;
    const Component2761 = `g`;
    const Component2762 = `svg`;
    return <Component2762 viewBox={`0 0 150 44`} aria-hidden={`true`}><Component2758 fill={`currentColor`}><Component2755 d={`M15.7 7.2c6.3-4 15-4 21.3 0 1 .6 1.4 1.9.9 3-2.1 4.8-6.4 7.8-11.5 7.8S17 15 14.9 10.2c-.5-1.1-.2-2.4.8-3Z`} /><Component2756 cx={`26.4`} cy={`10.1`} r={`5.4`} fill={`#fff`} /><Component2757 d={`M8.8 17.1c4.5 2.2 8.8 3.4 12.9 3.5-4.4 3.1-7.4 8.6-8.9 16.4-.2 1 .8 1.9 1.8 1.5l9.7-3.6c.5-.2.8-.6.9-1.1 1.1-5.8 4.3-8.7 9.6-8.7 4 0 7.9 1.8 11.7 5.3 1 .9 2.5.1 2.4-1.2l-1-11.1c-.1-.5-.4-1-.9-1.2-3-1.4-6.3-2.2-9.9-2.5 3.9-2.9 6.3-7.1 7-12.5.2-1.2-1-2.2-2.1-1.8l-8.9 3.1c-.5.2-.9.6-.9 1.1-.8 4.9-3.5 7.4-8.1 7.4-3.8 0-8.2-1.5-13.2-4.6-1-.6-2.3.1-2.2 1.3l.1 7.4c0 .5.3 1 .8 1.3Z`} /></Component2758><Component2761 fill={`currentColor`}><Component2759 x={`58`} y={`24`} fontSize={`20`} fontWeight={`400`} letterSpacing={`0`}>{`大众点评`}</Component2759><Component2760 x={`59`} y={`38`} fontSize={`8.8`} fontWeight={`400`} letterSpacing={`3`}>{`发现好去处`}</Component2760></Component2761></Component2762>;
  }
  function _Component114() {
    const Component2763 = `rect`;
    const Component2764 = `circle`;
    const Component2765 = `path`;
    const Component2766 = `svg`;
    return <Component2766 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2763 x={`4`} y={`5`} width={`16`} height={`14`} rx={`2.2`} /><Component2764 cx={`9`} cy={`10`} r={`1.5`} /><Component2765 d={`m5.5 17 5-5 3.2 3.2 2-2L20 17`} /></Component2766>;
  }
  function _Component115() {
    const Component2767 = `rect`;
    const Component2768 = `path`;
    const Component2769 = `svg`;
    return <Component2769 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2767 x={`4`} y={`7`} width={`12`} height={`10`} rx={`2`} /><Component2768 d={`m16 10 4-2.4v8.8L16 14`} /></Component2769>;
  }
  var iY = [{
    id: `all`,
    label: `全部`,
    sub: `体系`
  }, {
    id: `city`,
    label: `城市`,
    sub: `探索`
  }, {
    id: `habit`,
    label: `习惯`,
    sub: `连续`
  }, {
    id: `mood`,
    label: `心情`,
    sub: `关系`
  }, {
    id: `content`,
    label: `内容`,
    sub: `记录`
  }, {
    id: `social`,
    label: `同行`,
    sub: `互动`
  }];
  var aY = [{
    label: `已解锁`,
    value: 28,
    unit: `枚`,
    tone: `#ff6b16`
  }, {
    label: `可升级`,
    value: 9,
    unit: `项`,
    tone: `#8b5cf6`
  }, {
    label: `稀有度`,
    value: 12,
    unit: `%`,
    tone: `#20c997`
  }];
  var oY = {
    "city-explorer": `https://img.meituan.net/dpmobile/6cbbfcbf4fadbcc714e2309af51d079d334090.png.webp`,
    streak: `https://img.meituan.net/dpmobile/cfad7890d38adc290e614bacbc50967a337898.png.webp`,
    "calm-places": `https://img.meituan.net/dpmobile/681d4f299521a78188ba75ac58e89350352897.png.webp`,
    "night-light": `https://img.meituan.net/dpmobile/9f29b9112da29fb6768d10cafa8f263e329239.png.webp`,
    regular: `https://img.meituan.net/dpmobile/c048675452079950ffd5ec7fe41ffe1b353744.png.webp`,
    "note-maker": `https://img.meituan.net/dpmobile/02da56a06dbf4542bbbcc7bcbff185f4345172.png.webp`,
    "social-trip": `https://img.meituan.net/dpmobile/eb35a1ec378c8a9ad539ce3aaf86bf38328776.png.webp`,
    proof: `https://img.meituan.net/dpmobile/9ac26eaa62638090c1b1c876de3ce648326593.png.webp`,
    "one-day-three-city": `https://img.meituan.net/dpmobile/a80a7d9ecf55af372d499c9ea902c937384707.png.webp`,
    "midnight-route": `https://img.meituan.net/dpmobile/80380f70611a951889d4b4fb0cdfbd91361689.png.webp`,
    "rain-afterglow": `https://img.meituan.net/dpmobile/36f8903ef5fe81afffca274590b3035d352092.png.webp`
  };
  var sY = [{
    id: `city-explorer`,
    category: `city`,
    title: `城市探索家`,
    copy: `点亮不同城市，持续扩大自己的生活半径。`,
    color: `#ff6b16`,
    icon: `map`,
    medal: oY[`city-explorer`],
    progress: 23,
    unit: `座城市`,
    rarity: `8.7%`,
    featured: true,
    currentHint: `上海、杭州、成都贡献最高热度`,
    contribution: [`04-29 点亮上海外滩商圈`, `04-23 补全浦东机场足迹`, `03-18 杭州龙井村新增打卡`],
    tiers: [{
      name: `街区启程`,
      threshold: 3,
      badge: `铜`
    }, {
      name: `城市漫游`,
      threshold: 10,
      badge: `银`
    }, {
      name: `城市探索家`,
      threshold: 20,
      badge: `金`
    }, {
      name: `星河探索家`,
      threshold: 30,
      badge: `曜`
    }, {
      name: `全国巡游者`,
      threshold: 50,
      badge: `传`
    }]
  }, {
    id: `streak`,
    category: `habit`,
    title: `打卡连续剧`,
    copy: `把出门记录变成稳定习惯，连续天数越高等级越亮。`,
    color: `#8b5cf6`,
    icon: `flame`,
    medal: oY.streak,
    progress: 10,
    unit: `连续天`,
    rarity: `14.2%`,
    featured: true,
    currentHint: `本月还差 4 天升级到月光连载`,
    contribution: [`04-29 继续记录第 10 天`, `04-28 晚饭后补了一条足迹`, `04-27 深夜小店完成延续`],
    tiers: [{
      name: `三日开篇`,
      threshold: 3,
      badge: `铜`
    }, {
      name: `一周连载`,
      threshold: 7,
      badge: `银`
    }, {
      name: `月光连载`,
      threshold: 14,
      badge: `金`
    }, {
      name: `满月不掉线`,
      threshold: 30,
      badge: `曜`
    }, {
      name: `生活长篇`,
      threshold: 60,
      badge: `传`
    }]
  }, {
    id: `calm-places`,
    category: `mood`,
    title: `松弛补给站`,
    copy: `记录让自己平静下来的地方，形成专属情绪地图。`,
    color: `#20c997`,
    icon: `mood`,
    medal: oY[`calm-places`],
    progress: 17,
    unit: `个地点`,
    rarity: `11.6%`,
    featured: true,
    currentHint: `Peet's Coffee、江边步道最常出现`,
    contribution: [`04-29 在互联宝地记录平静`, `04-25 在安福路留下治愈心情`, `04-18 咖啡馆复访后再次平静`],
    tiers: [{
      name: `安静角落`,
      threshold: 5,
      badge: `铜`
    }, {
      name: `松弛坐标`,
      threshold: 12,
      badge: `银`
    }, {
      name: `心情补给站`,
      threshold: 20,
      badge: `金`
    }, {
      name: `城市缓冲带`,
      threshold: 35,
      badge: `曜`
    }, {
      name: `精神自留地`,
      threshold: 60,
      badge: `传`
    }]
  }, {
    id: `night-light`,
    category: `city`,
    title: `夜色点灯人`,
    copy: `记录晚间出门、夜景、深夜小店，让城市在夜里发光。`,
    color: `#6366f1`,
    icon: `moon`,
    medal: oY[`night-light`],
    progress: 64,
    unit: `次夜间足迹`,
    rarity: `6.3%`,
    currentHint: `18:00 后记录占比 31%`,
    contribution: [`04-28 外滩夜景新增一条`, `04-27 阿佑鲜烫牛肉米线`, `04-12 五角场深夜回家路`],
    tiers: [{
      name: `晚风出门`,
      threshold: 10,
      badge: `铜`
    }, {
      name: `夜间熟客`,
      threshold: 30,
      badge: `银`
    }, {
      name: `城市灯火`,
      threshold: 60,
      badge: `金`
    }, {
      name: `午夜航线`,
      threshold: 100,
      badge: `曜`
    }, {
      name: `星夜收藏家`,
      threshold: 180,
      badge: `传`
    }]
  }, {
    id: `regular`,
    category: `habit`,
    title: `街区老熟人`,
    copy: `多次回访同一片街区，让地点从陌生变成生活半径。`,
    color: `#f59e0b`,
    icon: `route`,
    medal: oY.regular,
    progress: 12,
    unit: `次复访`,
    rarity: `18.5%`,
    currentHint: `今年复访最多的是咖啡馆`,
    contribution: [`04-29 互联宝地第 3 次记录`, `04-20 Peet's Coffee 第 5 次记录`, `03-22 安福路街区再次出现`],
    tiers: [{
      name: `路过一次`,
      threshold: 2,
      badge: `铜`
    }, {
      name: `开始熟悉`,
      threshold: 6,
      badge: `银`
    }, {
      name: `街区老熟人`,
      threshold: 15,
      badge: `金`
    }, {
      name: `生活半径核心`,
      threshold: 30,
      badge: `曜`
    }, {
      name: `城市主场`,
      threshold: 60,
      badge: `传`
    }]
  }, {
    id: `note-maker`,
    category: `content`,
    title: `图文记录家`,
    copy: `把打卡延展成笔记、照片和细节，让足迹有更多上下文。`,
    color: `#38bdf8`,
    icon: `camera`,
    medal: oY[`note-maker`],
    progress: 36,
    unit: `篇内容`,
    rarity: `9.9%`,
    currentHint: `最近一篇笔记来自延平路雨后`,
    contribution: [`05-01 发布雨后街角笔记`, `04-29 外滩晚餐补充 4 张图`, `04-23 机场候机记录新增链接`],
    tiers: [{
      name: `留下图文`,
      threshold: 5,
      badge: `铜`
    }, {
      name: `认真记录`,
      threshold: 20,
      badge: `银`
    }, {
      name: `图文记录家`,
      threshold: 50,
      badge: `金`
    }, {
      name: `生活策展人`,
      threshold: 120,
      badge: `曜`
    }, {
      name: `城市编辑部`,
      threshold: 240,
      badge: `传`
    }]
  }, {
    id: `social-trip`,
    category: `social`,
    title: `同行发起人`,
    copy: `和朋友一起打卡、推荐、同行，让足迹变成共享记忆。`,
    color: `#ec4899`,
    icon: `people`,
    medal: oY[`social-trip`],
    progress: 8,
    unit: `次同行`,
    rarity: `21.3%`,
    currentHint: `小鹿乱撞、阿泽最近也来过`,
    contribution: [`04-29 与朋友一起去市集`, `04-14 推荐咖啡馆给小鹿`, `03-30 与阿泽一起晚餐`],
    tiers: [{
      name: `一起出门`,
      threshold: 3,
      badge: `铜`
    }, {
      name: `同行熟人`,
      threshold: 10,
      badge: `银`
    }, {
      name: `约局发起人`,
      threshold: 25,
      badge: `金`
    }, {
      name: `城市召集者`,
      threshold: 60,
      badge: `曜`
    }, {
      name: `共同地图`,
      threshold: 120,
      badge: `传`
    }]
  }, {
    id: `proof`,
    category: `content`,
    title: `消费凭证师`,
    copy: `把账单、小票、订单和打卡关联起来，让生活记录更完整。`,
    color: `#64748b`,
    icon: `receipt`,
    medal: oY.proof,
    progress: 11,
    unit: `份凭证`,
    rarity: `24.8%`,
    currentHint: `餐饮和交通凭证最多`,
    contribution: [`04-27 关联牛肉米线小票`, `04-23 上传机场订单`, `04-18 咖啡消费补充金额`],
    tiers: [{
      name: `记下一笔`,
      threshold: 3,
      badge: `铜`
    }, {
      name: `凭证归档`,
      threshold: 10,
      badge: `银`
    }, {
      name: `消费凭证师`,
      threshold: 25,
      badge: `金`
    }, {
      name: `生活账本家`,
      threshold: 60,
      badge: `曜`
    }, {
      name: `生活档案馆`,
      threshold: 120,
      badge: `传`
    }]
  }];
  var cY = [{
    id: `one-day-three-city`,
    title: `一日三城`,
    sub: `同一天点亮 3 座城市`,
    status: `未解锁`,
    color: `#8b5cf6`,
    medal: oY[`one-day-three-city`],
    rarity: `0.8%`,
    detail: `一天里跨过三座城市，交通、地点和心情都会被折叠进同一条高光记录。`,
    condition: `同一自然日内，在 3 座不同城市完成有效打卡。`,
    progress: `已完成 2/3 城`,
    records: [`pudong-flight`, `hongqiao-train-ticket`, `hangzhou-tea`]
  }, {
    id: `midnight-route`,
    title: `凌晨航线`,
    sub: `00:00 后完成机场打卡`,
    status: `已解锁`,
    color: `#38bdf8`,
    medal: oY[`midnight-route`],
    rarity: `2.1%`,
    detail: `在大多数城市安静下来的时候，你把一次出发完整收进了足迹。`,
    condition: `00:00 后，在机场、车站或交通枢纽完成一次带凭证打卡。`,
    progress: `已解锁`,
    records: [`wujiaochang-late`, `pudong-flight`, `hongqiao-train-ticket`]
  }, {
    id: `rain-afterglow`,
    title: `雨后收藏`,
    sub: `雨天记录 10 个地点`,
    status: `升级中`,
    color: `#20c997`,
    medal: oY[`rain-afterglow`],
    rarity: `5.4%`,
    detail: `雨停之后的城市会变得更亮，这枚成就记录那些被水光重新擦亮的地点。`,
    condition: `雨天或雨后，累计记录 10 个地点。`,
    progress: `已完成 7/10 个地点`,
    records: [`yanping-note-only`, `fuxing-park`, `peets-single-poi`]
  }];
  var lY = [{
    id: `unlocked`,
    label: `已获得`
  }, {
    id: `upgrading`,
    label: `升级中`
  }, {
    id: `locked`,
    label: `未解锁`
  }, {
    id: `rare`,
    label: `稀有`
  }];
  var uY = {
    "city-explorer": [{
      recordId: `bund-evening-hub`,
      action: `点亮上海外滩商圈`,
      score: `+1 城市热度`
    }, {
      recordId: `pudong-flight`,
      action: `补全浦东机场足迹`,
      score: `+1 交通坐标`
    }, {
      recordId: `hangzhou-tea`,
      action: `新增杭州龙井路线`,
      score: `+1 跨城记录`
    }],
    streak: [{
      recordId: `peets-single-poi`,
      action: `继续记录第 10 天`,
      score: `+1 连续天`
    }, {
      recordId: `wukang-photo-spot`,
      action: `晚饭后补了一条足迹`,
      score: `+1 连续天`
    }, {
      recordId: `yanping-note-only`,
      action: `深夜留下定位笔记`,
      score: `+1 连续天`
    }],
    "calm-places": [{
      recordId: `peets-single-poi`,
      action: `在咖啡馆记录平静`,
      score: `+1 平静地点`
    }, {
      recordId: `fuxing-park`,
      action: `复兴公园变成治愈坐标`,
      score: `+1 治愈地点`
    }, {
      recordId: `hangzhou-tea`,
      action: `茶园下午让节奏慢下来`,
      score: `+1 松弛地点`
    }],
    "night-light": [{
      recordId: `bund-evening-hub`,
      action: `外滩夜景新增一条`,
      score: `+1 夜间足迹`
    }, {
      recordId: `yanping-note-only`,
      action: `雨后街口留下夜色笔记`,
      score: `+1 夜间足迹`
    }, {
      recordId: `wujiaochang-late`,
      action: `凌晨补给完成记录`,
      score: `+1 深夜记录`
    }],
    regular: [{
      recordId: `peets-single-poi`,
      action: `Peet's Coffee 再次出现`,
      score: `+1 复访`
    }, {
      recordId: `yangpu-river-steps`,
      action: `杨浦滨江台阶复访`,
      score: `+1 常去地点`
    }, {
      recordId: `fuxing-park`,
      action: `公园草坪成为生活半径`,
      score: `+1 常去地点`
    }],
    "note-maker": [{
      recordId: `yanping-note-only`,
      action: `发布雨后街角笔记`,
      score: `+1 图文内容`
    }, {
      recordId: `bund-evening-hub`,
      action: `外滩晚餐补充 4 张图`,
      score: `+1 关联笔记`
    }, {
      recordId: `pudong-flight`,
      action: `机场候机记录新增链接`,
      score: `+1 内容上下文`
    }],
    "social-trip": [{
      recordId: `bund-evening-hub`,
      action: `与朋友一起去市集`,
      score: `+1 同行`
    }, {
      recordId: `chengdu-hotpot`,
      action: `朋友也来过的糖水铺`,
      score: `+1 共享地点`
    }, {
      recordId: `fuxing-park`,
      action: `公园记录带上同行人`,
      score: `+1 共同足迹`
    }],
    proof: [{
      recordId: `wujiaochang-late`,
      action: `关联凌晨补给消费`,
      score: `+1 小票`
    }, {
      recordId: `pudong-flight`,
      action: `上传机场订单和发票`,
      score: `+1 凭证`
    }, {
      recordId: `hongqiao-train-ticket`,
      action: `火车票沉淀到足迹`,
      score: `+1 票据`
    }]
  };
  function dY(e) {
    let t = e.tiers.reduce((t, n, r) => e.progress >= n.threshold ? r : t, -1);
    let n = e.tiers[Math.max(t, 0)];
    let r = e.tiers[t + 1] || null;
    let i = t >= 0 ? n.threshold : 0;
    let a = r?.threshold || n.threshold;
    let o = Math.max(a - i, 1);
    let s = Math.max(e.progress - i, 0);
    return {
      current: n,
      currentIndex: t,
      next: r,
      percent: r ? Math.min(s / o * 100, 100) : 100,
      remaining: r ? Math.max(r.threshold - e.progress, 0) : 0
    };
  }
  function fY(e) {
    let t = uY[e.id] || [];
    let n = Km.slice(0, 3).map((t, n) => ({
      recordId: t.id,
      action: e.contribution[n] || t.title,
      score: `+1 成就进度`
    }));
    return (t.length ? t : n).map(e => ({
      ...e,
      record: Km.find(t => t.id === e.recordId)
    })).filter(e => e.record);
  }
  function pY() {
    let e = sY.flatMap(e => {
      let t = dY(e);
      return e.tiers.map((n, r) => {
        let i = r <= t.currentIndex;
        let a = r === t.currentIndex + 1;
        return {
          id: `${e.id}-${n.name}`,
          seriesId: e.id,
          type: `tier`,
          status: i ? `unlocked` : a ? `upgrading` : `locked`,
          title: n.name,
          sub: e.title,
          threshold: `${n.threshold} ${e.unit}`,
          badge: n.badge,
          color: e.color,
          icon: e.icon,
          medal: e.medal,
          rarity: e.rarity
        };
      });
    });
    let t = cY.map(e => ({
      id: `rare-${e.title}`,
      rareId: e.id,
      type: `rare`,
      status: `rare`,
      title: e.title,
      sub: e.sub,
      threshold: e.status,
      badge: e.status === `已解锁` ? `稀` : `特`,
      color: e.color,
      icon: `rare`,
      medal: e.medal,
      rarity: e.rarity
    }));
    return [...e, ...t];
  }
  function mY(e) {
    return {
      unlocked: e.filter(e => e.status === `unlocked`).length,
      upgrading: e.filter(e => e.status === `upgrading`).length,
      total: e.length
    };
  }
  function FootprintStatsPage() {
    let e = it();
    let [t, n] = (0, v.useState)(`all`);
    let [r, i] = (0, v.useState)(null);
    let [a, o] = (0, v.useState)(null);
    let [s, c] = (0, v.useState)(false);
    let l = (0, v.useMemo)(() => pY(), []);
    let u = (0, v.useMemo)(() => mY(l), [l]);
    let d = (0, v.useMemo)(() => t === `all` ? sY : sY.filter(e => e.category === t), [t]);
    let f = sY.find(e => e.id === r);
    let p = cY.find(e => e.id === a);
    let m = sY.map(e => ({
      ...e,
      tierState: dY(e)
    })).filter(e => e.tierState.next).sort((e, t) => e.tierState.remaining - t.tierState.remaining).slice(0, 3);
    const Component2770 = `button`;
    const Component2771 = `strong`;
    const Component2772 = `button`;
    const Component2773 = `header`;
    const Component2774 = `i`;
    const Component2775 = `div`;
    const Component2776 = `h1`;
    const Component2777 = `p`;
    const Component2778 = `section`;
    const Component2779 = `span`;
    const Component2780 = `div`;
    const Component2781 = `span`;
    const Component2782 = `strong`;
    const Component2783 = `em`;
    const Component2784 = `article`;
    const Component2785 = `div`;
    const Component2786 = `header`;
    const Component2787 = `span`;
    const Component2788 = `strong`;
    const Component2789 = `p`;
    const Component2790 = `div`;
    const Component2791 = `em`;
    const Component2792 = `button`;
    const Component2793 = `span`;
    const Component2794 = `strong`;
    const Component2795 = `p`;
    const Component2796 = `div`;
    const Component2797 = `i`;
    const Component2798 = `b`;
    const Component2799 = `div`;
    const Component2800 = `section`;
    const Component2801 = `span`;
    const Component2802 = `em`;
    const Component2803 = `button`;
    const Component2804 = `nav`;
    const Component2805 = `span`;
    const Component2806 = `h2`;
    const Component2807 = `div`;
    const Component2808 = `div`;
    const Component2809 = `span`;
    const Component2810 = `strong`;
    const Component2811 = `em`;
    const Component2812 = `b`;
    const Component2813 = `i`;
    const Component2814 = `button`;
    const Component2815 = `div`;
    const Component2816 = `section`;
    const Component2817 = `span`;
    const Component2818 = `h2`;
    const Component2819 = `div`;
    const Component2820 = `small`;
    const Component2821 = `div`;
    const Component2822 = `div`;
    const Component2823 = `section`;
    const Component2824 = `span`;
    const Component2825 = `h2`;
    const Component2826 = `div`;
    const Component2827 = `div`;
    const Component2828 = `div`;
    const Component2829 = `strong`;
    const Component2830 = `span`;
    const Component2831 = `em`;
    const Component2832 = `button`;
    const Component2833 = `div`;
    const Component2834 = `section`;
    const Component2835 = `span`;
    const Component2836 = `h2`;
    const Component2837 = `p`;
    const Component2838 = `button`;
    const Component2839 = `section`;
    const Component2840 = `main`;
    return <Component2840 className={`footprint-tool-page footprint-achievement-page`}><Component2773 className={`fah-nav`}><Component2770 type={`button`} aria-label={`返回`} onClick={() => e(-1)}><SY /></Component2770><Component2771>{`足迹成就馆`}</Component2771><Component2772 type={`button`} onClick={() => c(true)}>{`我的`}</Component2772></Component2773><Component2786 className={`fah-hero`}><Component2775 className={`fah-starfield`} aria-hidden={`true`}>{Array.from({
            length: 18
          }, (e, t) => <Component2774 style={{
            left: `${10 + t * 29 % 82}%`,
            top: `${58 + t * 23 % 170}px`,
            "--star-delay": `${t * 0.16}s`
          }} key={t} />)}</Component2775><Component2778 className={`fah-hero-copy`}><Component2776>{`把走过的地方，升级成自己的荣誉`}</Component2776><Component2777>{`同一枚成就会随着打卡、城市、心情和内容继续进阶。达到门槛后不是结束，而是开启下一枚更亮的徽章。`}</Component2777></Component2778><Component2780 className={`fah-master-medal`} aria-hidden={`true`}><Component2779 className={`fah-master-orbit`} /><CY src={`https://img.meituan.net/dpmobile/21b6ba168c57ee251674c8fdfbbb06eb1918642.png.webp`} className={`fah-master-art`} loading={`eager`} /></Component2780><Component2785 className={`fah-hero-stats`}>{aY.map(e => <Component2784 style={{
            "--stat-tone": e.tone
          }} key={e.label}><Component2781>{e.label}</Component2781><Component2782>{e.value}</Component2782><Component2783>{e.unit}</Component2783></Component2784>)}</Component2785></Component2786><Component2792 className={`fah-medal-entry`} type={`button`} onClick={() => c(true)}><Component2787><CY src={oY.streak} className={`fah-entry-art`} loading={`eager`} /></Component2787><Component2790><Component2788>{`我的勋章`}</Component2788><Component2789>{`已获得 `}{u.unlocked}{` 枚，`}{u.upgrading}{` 枚正在升级`}</Component2789></Component2790><Component2791>{`查看全部`}</Component2791></Component2792><Component2800 className={`fah-energy-card`}><Component2796><Component2793>{`本月成就能量`}</Component2793><Component2794>{`72%`}</Component2794><Component2795>{`距离「月光连载」还差 4 天，今晚打卡后能量会继续上涨。`}</Component2795></Component2796><Component2799 className={`fah-energy-orbit`} aria-hidden={`true`}><Component2797 /><Component2798 /></Component2799></Component2800><Component2804 className={`fah-category-tabs`} aria-label={`成就分类`}>{iY.map(e => <Component2803 type={`button`} className={t === e.id ? `active` : ``} onClick={() => n(e.id)} key={e.id}><Component2801>{e.label}</Component2801><Component2802>{e.sub}</Component2802></Component2803>)}</Component2804><Component2816 className={`fah-section`}><Component2808 className={`fah-section-head`}><Component2807><Component2805>{`正在升级`}</Component2805><Component2806>{`离下一枚高阶徽章最近`}</Component2806></Component2807></Component2808><Component2815 className={`fah-upgrade-row`}>{m.map(e => <Component2814 type={`button`} className={`fah-upgrade-card`} style={{
            "--achievement-tone": e.color
          }} onClick={() => i(e.id)} key={e.id}><CY src={e.medal} className={`fah-upgrade-art`} /><Component2809>{e.title}</Component2809><Component2810>{`还差 `}{e.tierState.remaining}</Component2810><Component2811>{e.unit}</Component2811><Component2813><Component2812 style={{
                width: `${e.tierState.percent}%`
              }} /></Component2813></Component2814>)}</Component2815></Component2816><Component2823 className={`fah-section`}><Component2821 className={`fah-section-head`}><Component2819><Component2817>{`成就体系`}</Component2817><Component2818>{t === `all` ? `全部可成长足迹成就` : `当前分类成就`}</Component2818></Component2819><Component2820>{d.length}{` 条链路`}</Component2820></Component2821><Component2822 className={`fah-achievement-list`}>{d.map(e => <_Component118 item={e} onClick={() => i(e.id)} key={e.id} />)}</Component2822></Component2823><Component2834 className={`fah-section fah-rare-section`}><Component2827 className={`fah-section-head`}><Component2826><Component2824>{`稀有成就`}</Component2824><Component2825>{`偶然发生，但值得被收藏`}</Component2825></Component2826></Component2827><Component2833 className={`fah-rare-grid`}>{cY.map(e => <Component2832 type={`button`} style={{
            "--achievement-tone": e.color
          }} onClick={() => o(e.id)} key={e.title}><Component2828 className={`fah-rare-orb`}><CY src={e.medal} className={`fah-rare-art`} /></Component2828><Component2829>{e.title}</Component2829><Component2830>{e.sub}</Component2830><Component2831>{e.status}</Component2831></Component2832>)}</Component2833></Component2834><Component2839 className={`fah-season-card`}><Component2835>{`本月专题`}</Component2835><Component2836>{`城市半径扩张季`}</Component2836><Component2837>{`本月新增 2 座城市、10 天连续打卡、3 篇带定位笔记，可以额外点亮限定徽章。`}</Component2837><Component2838 type={`button`} onClick={() => e(`/my-checkins`)}>{`去看本月打卡`}</Component2838></Component2839>{f && <_Y series={f} onClose={() => i(null)} onOpenMap={() => {
        i(null);
        e(`/checkin-map`);
      }} onOpenRecord={t => {
        i(null);
        e(`/checkin-detail/${t.id}`);
      }} />}{p && <_Component119 achievement={p} onClose={() => o(null)} onOpenRecord={t => {
        o(null);
        e(`/checkin-detail/${t.id}`);
      }} />}{s && <_Component120 items={l} stats={u} onClose={() => c(false)} onOpenSeries={e => {
        c(false);
        i(e);
      }} onOpenRare={e => {
        c(false);
        o(e);
      }} />}</Component2840>;
  }
  function _Component118({
    item: e,
    onClick: t
  }) {
    let n = dY(e);
    let r = n.currentIndex >= 0 ? n.current : {
      name: `未解锁`,
      threshold: e.tiers[0].threshold,
      badge: `新`
    };
    const Component2841 = `span`;
    const Component2842 = `div`;
    const Component2843 = `span`;
    const Component2844 = `em`;
    const Component2845 = `div`;
    const Component2846 = `h3`;
    const Component2847 = `p`;
    const Component2848 = `b`;
    const Component2849 = `i`;
    const Component2850 = `span`;
    const Component2851 = `div`;
    const Component2852 = `i`;
    const Component2853 = `div`;
    const Component2854 = `div`;
    const Component2855 = `button`;
    return <Component2855 className={`fah-series-card`} type={`button`} style={{
      "--achievement-tone": e.color
    }} onClick={t}><Component2842 className={`fah-series-medal`}><CY src={e.medal} className={`fah-series-art`} /><Component2841>{r.badge}</Component2841></Component2842><Component2854 className={`fah-series-copy`}><Component2845><Component2843>{r.name}</Component2843><Component2844>{`稀有度 `}{e.rarity}</Component2844></Component2845><Component2846>{e.title}</Component2846><Component2847>{e.copy}</Component2847><Component2851 className={`fah-series-progress`}><Component2849><Component2848 style={{
              width: `${n.percent}%`
            }} /></Component2849><Component2850>{n.next ? `还差 ${n.remaining} ${e.unit}升级` : `已达到当前最高等级`}</Component2850></Component2851><Component2853 className={`fah-tier-dots`}>{e.tiers.map((e, t) => <Component2852 className={t <= n.currentIndex ? `done` : ``} title={e.name} key={e.name} />)}</Component2853></Component2854></Component2855>;
  }
  function _Y({
    series: e,
    onClose: t,
    onOpenMap: n,
    onOpenRecord: r
  }) {
    let i = dY(e);
    let a = fY(e);
    const Component2856 = `button`;
    const Component2857 = `div`;
    const Component2858 = `div`;
    const Component2859 = `span`;
    const Component2860 = `h2`;
    const Component2861 = `p`;
    const Component2862 = `header`;
    const Component2863 = `strong`;
    const Component2864 = `em`;
    const Component2865 = `div`;
    const Component2872 = `div`;
    const Component2873 = `section`;
    const Component2874 = `strong`;
    const Component2875 = `em`;
    const Component2876 = `div`;
    const Component2877 = `section`;
    const Component2878 = `div`;
    const Component2879 = `button`;
    const Component2880 = `button`;
    const Component2881 = `footer`;
    const Component2882 = `section`;
    const Component2883 = `div`;
    return <Component2883 className={`fah-detail-layer`}><Component2856 className={`fah-detail-backdrop`} type={`button`} aria-label={`关闭成就详情`} onClick={t} /><Component2882 className={`fah-detail-sheet`} style={{
        "--achievement-tone": e.color
      }} aria-label={`成就详情`}><Component2857 className={`fah-detail-handle`} /><Component2862><Component2858 className={`fah-detail-medal`}><CY src={e.medal} className={`fah-detail-art`} /></Component2858><Component2859>{i.current?.name || `未解锁`}</Component2859><Component2860>{e.title}</Component2860><Component2861>{e.currentHint}</Component2861></Component2862><Component2878 className={`fah-detail-scroll`}><Component2873 className={`fah-detail-block`}><Component2865 className={`fah-detail-block-head`}><Component2863>{`升级路径`}</Component2863><Component2864>{e.progress}{` `}{e.unit}</Component2864></Component2865><Component2872 className={`fah-level-list`}>{e.tiers.map((t, n) => {
                let r = e.progress >= t.threshold;
                let a = n === i.currentIndex + 1;
                const Component2866 = `i`;
                const Component2867 = `strong`;
                const Component2868 = `span`;
                const Component2869 = `div`;
                const Component2870 = `em`;
                const Component2871 = `article`;
                return <Component2871 className={`${r ? `done` : ``} ${a ? `active` : ``}`} key={t.name}><Component2866>{t.badge}</Component2866><Component2869><Component2867>{t.name}</Component2867><Component2868>{`累计 `}{t.threshold}{` `}{e.unit}</Component2868></Component2869><Component2870>{r ? `已达成` : a ? `升级中` : `未点亮`}</Component2870></Component2871>;
              })}</Component2872></Component2873><Component2877 className={`fah-detail-block`}><Component2876 className={`fah-detail-block-head`}><Component2874>{`最近贡献`}</Component2874><Component2875>{`来自打卡记录`}</Component2875></Component2876><_Component121 entries={a} onOpenRecord={r} /></Component2877></Component2878><Component2881><Component2879 type={`button`} onClick={n}>{`去点亮新足迹`}</Component2879><Component2880 type={`button`} onClick={t}>{`收起`}</Component2880></Component2881></Component2882></Component2883>;
  }
  function _Component120({
    items: e,
    stats: t,
    onClose: n,
    onOpenSeries: r,
    onOpenRare: i
  }) {
    let [a, o] = (0, v.useState)(`unlocked`);
    let s = e.filter(e => e.status === a);
    let c = Math.max(lY.findIndex(e => e.id === a), 0);
    const Component2884 = `button`;
    const Component2885 = `div`;
    const Component2886 = `span`;
    const Component2887 = `h2`;
    const Component2888 = `div`;
    const Component2889 = `button`;
    const Component2890 = `header`;
    const Component2891 = `span`;
    const Component2892 = `strong`;
    const Component2893 = `article`;
    const Component2894 = `span`;
    const Component2895 = `strong`;
    const Component2896 = `article`;
    const Component2897 = `span`;
    const Component2898 = `strong`;
    const Component2899 = `article`;
    const Component2900 = `div`;
    const Component2901 = `i`;
    const Component2902 = `button`;
    const Component2903 = `nav`;
    const Component2904 = `i`;
    const Component2905 = `div`;
    const Component2906 = `strong`;
    const Component2907 = `span`;
    const Component2908 = `em`;
    const Component2909 = `button`;
    const Component2910 = `div`;
    const Component2911 = `section`;
    const Component2912 = `div`;
    return <Component2912 className={`fah-vault-layer`}><Component2884 className={`fah-vault-backdrop`} type={`button`} aria-label={`关闭我的勋章`} onClick={n} /><Component2911 className={`fah-vault-sheet`} aria-label={`我的勋章`}><Component2885 className={`fah-vault-handle`} /><Component2890><Component2888><Component2886>{`我的勋章`}</Component2886><Component2887>{`所有获得和正在升级的足迹荣誉`}</Component2887></Component2888><Component2889 type={`button`} onClick={n} aria-label={`关闭`}>{`×`}</Component2889></Component2890><Component2900 className={`fah-vault-stats`}><Component2893><Component2891>{`已获得`}</Component2891><Component2892>{t.unlocked}</Component2892></Component2893><Component2896><Component2894>{`升级中`}</Component2894><Component2895>{t.upgrading}</Component2895></Component2896><Component2899><Component2897>{`总勋章`}</Component2897><Component2898>{t.total}</Component2898></Component2899></Component2900><Component2903 className={`fah-vault-tabs`} aria-label={`勋章筛选`} style={{
          "--active-vault-tab": c
        }}><Component2901 aria-hidden={`true`} />{lY.map(e => <Component2902 className={a === e.id ? `active` : ``} type={`button`} onClick={() => o(e.id)} key={e.id}>{e.label}</Component2902>)}</Component2903><Component2910 className={`fah-vault-grid`}>{s.map(e => <Component2909 className={`fah-vault-medal is-${e.status}`} type={`button`} style={{
            "--achievement-tone": e.color
          }} onClick={() => {
            if (e.type === `rare`) {
              i?.(e.rareId);
              return;
            }
            r?.(e.seriesId);
          }} key={e.id}><Component2905><CY src={e.medal} className={`fah-vault-art`} /><Component2904>{e.badge}</Component2904></Component2905><Component2906>{e.title}</Component2906><Component2907>{e.sub}</Component2907><Component2908>{e.threshold}</Component2908></Component2909>)}</Component2910></Component2911></Component2912>;
  }
  function _Component119({
    achievement: e,
    onClose: t,
    onOpenRecord: n
  }) {
    let r = (e.records || []).map(e => Km.find(t => t.id === e)).filter(Boolean);
    const Component2913 = `button`;
    const Component2914 = `div`;
    const Component2915 = `div`;
    const Component2916 = `span`;
    const Component2917 = `h2`;
    const Component2918 = `p`;
    const Component2919 = `header`;
    const Component2920 = `span`;
    const Component2921 = `strong`;
    const Component2922 = `article`;
    const Component2923 = `span`;
    const Component2924 = `strong`;
    const Component2925 = `article`;
    const Component2926 = `section`;
    const Component2927 = `strong`;
    const Component2928 = `em`;
    const Component2929 = `div`;
    const Component2930 = `section`;
    const Component2931 = `button`;
    const Component2932 = `footer`;
    const Component2933 = `section`;
    const Component2934 = `div`;
    return <Component2934 className={`fah-rare-layer`}><Component2913 className={`fah-rare-backdrop`} type={`button`} aria-label={`关闭稀有成就`} onClick={t} /><Component2933 className={`fah-rare-sheet`} style={{
        "--achievement-tone": e.color
      }} aria-label={`稀有成就详情`}><Component2914 className={`fah-rare-handle`} /><Component2919><Component2915 className={`fah-rare-hero-icon`}><CY src={e.medal} className={`fah-rare-hero-art`} /></Component2915><Component2916>{`稀有成就 · 稀有度 `}{e.rarity}</Component2916><Component2917>{e.title}</Component2917><Component2918>{e.detail}</Component2918></Component2919><Component2926 className={`fah-rare-info`}><Component2922><Component2920>{`解锁条件`}</Component2920><Component2921>{e.condition}</Component2921></Component2922><Component2925><Component2923>{`当前进度`}</Component2923><Component2924>{e.progress}</Component2924></Component2925></Component2926><Component2930 className={`fah-rare-records`}><Component2929 className={`fah-detail-block-head`}><Component2927>{`相关足迹`}</Component2927><Component2928>{`点击查看详情`}</Component2928></Component2929><_Component121 entries={r.map(t => ({
            record: t,
            action: t.title,
            score: e.status
          }))} onOpenRecord={n} /></Component2930><Component2932><Component2931 type={`button`} onClick={t}>{`收起`}</Component2931></Component2932></Component2933></Component2934>;
  }
  function _Component121({
    entries: e,
    onOpenRecord: t
  }) {
    const Component2952 = `div`;
    return <Component2952 className={`fah-contribution-timeline`} aria-label={`成就贡献时间线`}>{e.map(({
        record: e,
        action: n,
        score: r
      }) => {
        let i = xY(e);
        let a = e.coverImage || i?.image;
        const Component2935 = `strong`;
        const Component2936 = `span`;
        const Component2937 = `time`;
        const Component2938 = `span`;
        const Component2939 = `img`;
        const Component2940 = `span`;
        const Component2941 = `strong`;
        const Component2942 = `em`;
        const Component2943 = `header`;
        const Component2944 = `p`;
        const Component2945 = `span`;
        const Component2946 = `img`;
        const Component2947 = `b`;
        const Component2948 = `footer`;
        const Component2949 = `div`;
        const Component2950 = `article`;
        const Component2951 = `button`;
        return <Component2951 className={`fah-contribution-event`} type={`button`} style={e.emotion ? {
          "--record-tone": e.emotion.color,
          "--record-soft": `color-mix(in srgb, ${e.emotion.color}, #fff 90%)`
        } : undefined} onClick={() => t?.(e)} key={`${e.id}-${n}`}><Component2937><Component2935>{e.date}</Component2935><Component2936>{e.time}</Component2936></Component2937><Component2938 className={`fah-contribution-node`} /><Component2950>{a ? <Component2939 src={a} alt={``} /> : <Component2940 className={`fah-contribution-empty`} />}<Component2949><Component2943><Component2941>{n}</Component2941><Component2942>{r}</Component2942></Component2943><Component2944>{e.title}</Component2944><Component2948><Component2945>{i?.name || e.geo?.name}</Component2945>{e.emotion && <Component2947><Component2946 src={e.emotion.picUrl} alt={``} />{e.emotion.label}</Component2947>}</Component2948></Component2949></Component2950></Component2951>;
      })}</Component2952>;
  }
  function xY(e) {
    let t = e.linkedItems || [];
    if (e.primaryPoiId) {
      let n = t.find(t => t.poiId === e.primaryPoiId);
      if (n) {
        return n;
      }
    }
    return t.find(e => e.type === `merchant` || e.type === `interest`) || t[0] || null;
  }
  function SY() {
    const Component2953 = `path`;
    const Component2954 = `svg`;
    return <Component2954 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component2953 d={`m15 4-8 8 8 8`} /></Component2954>;
  }
  function CY({
    src: e,
    className: t = ``,
    loading: n = `lazy`
  }) {
    const Component2955 = `img`;
    const Component2956 = `span`;
    return <Component2956 className={`fah-achievement-art ${t}`.trim()} aria-hidden={`true`}><Component2955 src={e} alt={``} loading={n} decoding={`async`} draggable={`false`} /></Component2956>;
  }
  var wY = {
    peaceful: B.peaceful
  };
  function FootprintPrivacyPage() {
    let e = it();
    const Component2957 = `span`;
    const Component2958 = `h1`;
    const Component2959 = `p`;
    const Component2960 = `section`;
    const Component2961 = `h2`;
    const Component2962 = `button`;
    const Component2963 = `button`;
    const Component2964 = `button`;
    const Component2965 = `div`;
    const Component2966 = `strong`;
    const Component2967 = `span`;
    const Component2968 = `div`;
    const Component2969 = `strong`;
    const Component2970 = `span`;
    const Component2971 = `div`;
    const Component2972 = `div`;
    const Component2973 = `section`;
    const Component2974 = `h2`;
    const Component2975 = `section`;
    const Component2976 = `h2`;
    const Component2977 = `strong`;
    const Component2978 = `p`;
    const Component2979 = `span`;
    const Component2980 = `div`;
    const Component2981 = `section`;
    const Component2982 = `main`;
    return <Component2982 className={`consumer-page privacy-page`}><DY title={`足迹隐私`} onBack={() => e(-1)} /><Component2960 className={`cp-hero soft-green`}><Component2957>{`默认保护中`}</Component2957><Component2958>{`让足迹被看见，但不暴露你`}</Component2958><Component2959>{`对陌生人展示街区和心情，对熟人展示更完整的路线。敏感地点自动模糊。`}</Component2959></Component2960><Component2973 className={`cp-panel`}><Component2961>{`发布范围`}</Component2961><Component2965 className={`visibility-control`}><Component2962>{`仅自己`}</Component2962><Component2963 className={`active`}>{`熟人可见`}</Component2963><Component2964>{`公开`}</Component2964></Component2965><Component2972 className={`privacy-preview`}><Component2968><Component2966>{`别人看到`}</Component2966><Component2967>{`杨浦滨江附近 · 放空`}</Component2967></Component2968><Component2971><Component2969>{`自己看到`}</Component2969><Component2970>{`互联宝地北侧 80m · 精确路线`}</Component2970></Component2971></Component2972></Component2973><Component2975 className={`cp-panel`}><Component2974>{`自动保护`}</Component2974><OY title={`模糊定位`} desc={`非互关用户只看到街区`} active={true} /><OY title={`延时广播`} desc={`2 小时后再进入附近动态`} active={true} /><OY title={`24 小时后转私密`} desc={`留下记录，不长期公开`} active={true} /><OY title={`敏感地点保护`} desc={`医院、住址、学校自动降精度`} active={true} /></Component2975><Component2981 className={`cp-panel`}><Component2976>{`异常打卡处理`}</Component2976><Component2980 className={`risk-preview`}><Component2977>{`本次风险分 0.18`}</Component2977><Component2978>{`定位、速度、设备状态一致，可计入成就和足迹地图。`}</Component2978><Component2979>{`异常时不会打断发布，只是不进入公共榜单和商家权益。`}</Component2979></Component2980></Component2981></Component2982>;
  }
  function RouteSharePage() {
    let e = it();
    const Component2983 = `path`;
    const Component2984 = `circle`;
    const Component2985 = `circle`;
    const Component2986 = `circle`;
    const Component2987 = `svg`;
    const Component2988 = `img`;
    const Component2989 = `div`;
    const Component2990 = `div`;
    const Component2991 = `span`;
    const Component2992 = `h1`;
    const Component2993 = `p`;
    const Component2994 = `img`;
    const Component2995 = `span`;
    const Component2996 = `div`;
    const Component2997 = `div`;
    const Component2998 = `section`;
    const Component2999 = `h2`;
    const Component3000 = `section`;
    const Component3001 = `button`;
    const Component3002 = `button`;
    const Component3003 = `button`;
    const Component3004 = `section`;
    const Component3005 = `main`;
    return <Component3005 className={`consumer-page route-share-page`}><DY title={`分享路线`} onBack={() => e(-1)} /><Component2998 className={`share-poster`}><Component2990 className={`poster-map`}><Component2987 viewBox={`0 0 260 190`} aria-hidden={`true`}><Component2983 d={`M32 140 C58 118 72 76 113 82 S165 112 202 55`} /><Component2984 cx={`32`} cy={`140`} r={`7`} /><Component2985 cx={`113`} cy={`82`} r={`7`} /><Component2986 cx={`202`} cy={`55`} r={`7`} /></Component2987><Component2989 className={`poster-emotion`}><Component2988 src={wY.peaceful.picUrl} alt={``} />{`放空`}</Component2989></Component2990><Component2997 className={`poster-body`}><Component2991>{`2026.02.08 · 揭阳`}</Component2991><Component2992>{`1 日探索之旅`}</Component2992><Component2993>{`3 个地点 · 1 个心情点 · 1.1km`}</Component2993><Component2996><Component2994 src={`https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop`} alt={``} /><Component2995>{`黄姜涮纳豆的城市切片`}</Component2995></Component2996></Component2997></Component2998><Component3000 className={`cp-panel`}><Component2999>{`分享前保护`}</Component2999><OY title={`隐藏精确坐标`} desc={`海报只展示城市和路线形状`} active={true} /><OY title={`隐藏未补地点心情`} desc={`只显示心情，不展示定位细节`} active={true} /></Component3000><Component3004 className={`share-actions`}><Component3001>{`保存海报`}</Component3001><Component3002>{`发给好友`}</Component3002><Component3003>{`生成路线视频`}</Component3003></Component3004></Component3005>;
  }
  function DY({
    title: e,
    onBack: t
  }) {
    const Component3006 = `path`;
    const Component3007 = `svg`;
    const Component3008 = `button`;
    const Component3009 = `strong`;
    const Component3010 = `span`;
    const Component3011 = `header`;
    return <Component3011 className={`consumer-topbar`}><Component3008 onClick={t} aria-label={`返回`}><Component3007 viewBox={`0 0 24 24`} width={`22`} height={`22`} fill={`none`}><Component3006 d={`M15.5 4.5 8 12l7.5 7.5`} stroke={`currentColor`} strokeWidth={`2.2`} strokeLinecap={`round`} strokeLinejoin={`round`} /></Component3007></Component3008><Component3009>{e}</Component3009><Component3010 /></Component3011>;
  }
  function OY({
    title: e,
    desc: t,
    active: n
  }) {
    const Component3012 = `strong`;
    const Component3013 = `span`;
    const Component3014 = `div`;
    const Component3015 = `i`;
    const Component3016 = `article`;
    return <Component3016 className={`setting-row`}><Component3014><Component3012>{e}</Component3012><Component3013>{t}</Component3013></Component3014><Component3015 className={n ? `active` : ``} /></Component3016>;
  }
  var kY = [{
    ...B.peaceful,
    count: 6,
    heroCount: 12,
    aura: B.peaceful.color,
    glow: `#83ddff`,
    heroPrefix: `和你一样在`
  }, {
    ...B.satisfied,
    label: `开心`,
    count: 3,
    heroCount: 8,
    aura: B.satisfied.color,
    glow: `#71dd89`,
    heroPrefix: `和你一样`
  }, {
    ...B.emo,
    label: `emo`,
    count: 2,
    heroCount: 5,
    aura: B.emo.color,
    glow: `#95a9ff`,
    heroPrefix: `和你一样`
  }, {
    ...B.inspired,
    label: `探索`,
    count: 2,
    heroCount: 4,
    aura: B.inspired.color,
    glow: `#ffc45f`,
    heroPrefix: `和你一样在`
  }, {
    id: `all`,
    label: `全部`,
    count: 12,
    heroCount: 12,
    color: `#b7b6c8`,
    aura: `#7c83ff`,
    glow: `#d7d3ff`,
    heroLine: `和你在同一片街区`
  }];
  var AY = kY.reduce((e, t) => {
    e[t.id] = t;
    return e;
  }, {});
  var jY = {
    footprint: `留下足迹`,
    review: `写了评价`,
    note: `发了笔记`
  };
  var MY = e => `${e.friendName}${e.meta}${jY[e.type] || `打卡`}`;
  var NY = e => e.type === `review` ? `/review/${encodeURIComponent(e.reviewId || e.id)}` : e.type === `note` ? `/note/${encodeURIComponent(e.noteId || e.id)}` : e.type === `footprint` && e.poiId ? Qr(e.poiId) : null;
  var PY = [{
    id: `walk`,
    moodId: `emo`,
    count: 3,
    genderCounts: {
      female: 2,
      male: 1
    },
    title: `悠闲散步中`,
    distance: `约300m`,
    distanceValue: 300,
    color: `#78a8ff`,
    x: `24%`,
    y: `34%`,
    size: 60
  }, {
    id: `food`,
    moodId: `peaceful`,
    count: 2,
    genderCounts: {
      female: 1,
      male: 1
    },
    title: `享受美食中`,
    distance: `约450m`,
    distanceValue: 450,
    color: `#8068ff`,
    x: `75%`,
    y: `40%`,
    size: 54
  }, {
    id: `coffee`,
    moodId: `inspired`,
    count: 3,
    genderCounts: {
      female: 1,
      male: 2
    },
    title: `喝杯咖啡中`,
    distance: `约350m`,
    distanceValue: 350,
    color: `#6bd9dc`,
    x: `72%`,
    y: `52%`,
    size: 62
  }, {
    id: `inspire`,
    moodId: `satisfied`,
    count: 4,
    genderCounts: {
      female: 3,
      male: 1
    },
    title: `寻找灵感中`,
    distance: `约500m`,
    distanceValue: 500,
    color: `#ff9a55`,
    x: `20%`,
    y: `52%`,
    size: 72
  }];
  var FY = [{
    id: `footprint-hub`,
    moodId: `emo`,
    type: `footprint`,
    action: `在`,
    target: `互联宝地`,
    suffix: `留下足迹`,
    poiId: `hub`,
    quote: `一个人走走，挺好的`,
    meta: `2小时前`,
    distance: `约350m`,
    distanceValue: 350,
    gender: `female`,
    color: `#6f93ff`
  }, {
    id: `review-coffee`,
    moodId: `peaceful`,
    type: `review`,
    action: `评价了`,
    target: `Peet's Coffee 皮爷咖啡`,
    suffix: ``,
    reviewId: `quiet-cafe`,
    quote: `雨夜的风，吹走了一天的疲惫`,
    meta: `1小时前`,
    distance: `约420m`,
    distanceValue: 420,
    gender: `male`,
    color: `#67cde7`
  }, {
    id: `note-cloud`,
    moodId: `satisfied`,
    type: `note`,
    action: `发了一篇笔记`,
    target: `今天的云很美，心情也变轻了`,
    suffix: ``,
    noteId: `cloud-light`,
    quote: `城市边角也会发光`,
    meta: `40分钟前`,
    distance: `约280m`,
    distanceValue: 280,
    gender: `female`,
    color: `#ff8f78`
  }, {
    id: `review-noodle`,
    moodId: `inspired`,
    type: `review`,
    action: `评价了`,
    target: `阿佑鲜烫牛肉米线`,
    suffix: ``,
    reviewId: `warm-noodle-review`,
    quote: `生活需要一些慢时光`,
    meta: `刚刚`,
    distance: `约480m`,
    distanceValue: 480,
    gender: `female`,
    color: `#80e0a0`
  }, {
    id: `footprint-coffee`,
    moodId: `peaceful`,
    type: `footprint`,
    action: `在`,
    target: `盒马鲜生（东外滩店）`,
    suffix: `留下足迹`,
    poiId: `hema-east-bund`,
    quote: `路过时刚好想买一杯热饮`,
    meta: `刚刚`,
    distance: `约390m`,
    distanceValue: 390,
    gender: `male`,
    color: `#a870ff`
  }, {
    id: `note-walk`,
    moodId: `emo`,
    type: `note`,
    action: `发了一篇笔记`,
    target: `雨夜也适合慢慢走`,
    suffix: ``,
    noteId: `rain-walk`,
    quote: `把今天的疲惫交给路灯`,
    meta: `3小时前`,
    distance: `约510m`,
    distanceValue: 510,
    gender: `female`,
    color: `#ff9a4a`
  }];
  var IY = [{
    name: `小满`,
    gender: `female`,
    avatar: `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop`
  }, {
    name: `阿言`,
    gender: `male`,
    avatar: `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png.webp`
  }];
  var LY = [{
    id: `friend-riverside`,
    moodId: `peaceful`,
    count: 2,
    genderCounts: {
      female: 1,
      male: 1
    },
    friendAvatars: IY,
    title: `放空好友`,
    distance: `约210m`,
    distanceValue: 210,
    color: `#5ac8fa`,
    x: `64%`,
    y: `42%`,
    size: 72
  }];
  var RY = [{
    id: `friend-manjing`,
    moodId: `peaceful`,
    type: `footprint`,
    action: `在`,
    target: `外滩源露台`,
    suffix: `留下足迹`,
    poiId: `bund-terrace`,
    quote: `江风刚刚好，适合把脑袋放空`,
    meta: `刚刚`,
    distance: `约210m`,
    distanceValue: 210,
    gender: `female`,
    color: `#5ac8fa`,
    friendName: `小满`,
    friendAvatar: IY[0].avatar
  }, {
    id: `friend-ayan`,
    moodId: `peaceful`,
    type: `review`,
    action: `评价了`,
    target: `苏州河畔咖啡`,
    suffix: ``,
    reviewId: `suzhou-river-cafe`,
    quote: `靠窗位很安静，焦糖拿铁也挺适合放空`,
    meta: `5分钟前`,
    distance: `约360m`,
    distanceValue: 360,
    gender: `male`,
    color: `#83ddff`,
    friendName: `阿言`,
    friendAvatar: IY[1].avatar
  }];
  var zY = [...LY, ...PY];
  var BY = [...RY, ...FY];
  var VY = [{
    id: `micro`,
    label: `100m`,
    value: 100
  }, {
    id: `near`,
    label: `300m`,
    value: 300
  }, {
    id: `middle`,
    label: `500m`,
    value: 500
  }, {
    id: `wide`,
    label: `1km`,
    value: 1000
  }];
  var HY = [{
    id: `all`,
    label: `全部`,
    Icon: _Component125
  }, {
    id: `female`,
    label: `女生`,
    Icon: rX
  }, {
    id: `male`,
    label: `男生`,
    Icon: iX
  }];
  var UY = `上海市 · 黄浦区 · 外滩源`;
  var WY = 486;
  var GY = 104;
  var KY = `peaceful`;
  var qY = e => Math.min(WY, Math.max(GY, e));
  function NearbyResonancePage() {
    let e = it();
    let t = tt();
    let n = (0, v.useRef)(null);
    let r = (0, v.useRef)(WY);
    let i = (0, v.useRef)(null);
    let [a, o] = (0, v.useState)(KY);
    let [s, c] = (0, v.useState)(true);
    let [l, u] = (0, v.useState)(false);
    let [d, f] = (0, v.useState)(false);
    let [p, m] = (0, v.useState)(`checkin`);
    let [h, g] = (0, v.useState)(false);
    let [_, y] = (0, v.useState)(`middle`);
    let [b, x] = (0, v.useState)(`all`);
    let [S, C] = (0, v.useState)(`food`);
    let [w, T] = (0, v.useState)(WY);
    let [E, D] = (0, v.useState)(false);
    let O = (0, v.useMemo)(() => kY.find(e => e.id === KY) || kY[0], []);
    let k = t.state?.entry === `publisher-friends` || new URLSearchParams(t.search).get(`entry`) === `friends`;
    let A = k ? zY : PY;
    let j = k ? BY : FY;
    let M = (_ === `middle` ? 0 : 1) + (b === `all` ? 0 : 1);
    let N = M > 0;
    let P = VY.find(e => e.id === _) || VY[1];
    let ee = HY.find(e => e.id === b) || HY[0];
    let F = (0, v.useMemo)(() => j.filter(e => {
      let t = e.distanceValue <= P.value;
      let n = b === `all` || e.gender === b;
      return t && n;
    }), [P.value, b, j]);
    let I = (0, v.useMemo)(() => A.map(e => {
      let t = b === `all` ? e.friendAvatars || [] : (e.friendAvatars || []).filter(e => e.gender === b);
      let n = b === `all` ? e.count : e.genderCounts[b] || 0;
      return {
        ...e,
        mood: AY[e.moodId],
        displayCount: n,
        visibleFriends: t.slice(0, 2)
      };
    }).filter(e => e.distanceValue <= P.value && e.displayCount > 0), [P.value, b, A]);
    let te = (0, v.useMemo)(() => kY.map(e => ({
      ...e,
      count: e.id === `all` ? F.length : F.filter(t => t.moodId === e.id).length
    })), [F]);
    let ne = (0, v.useMemo)(() => te.filter(e => e.count > 0), [te]);
    let re = (0, v.useMemo)(() => k ? F.filter(e => e.friendName && e.friendAvatar) : [], [k, F]);
    let ie = te.find(e => e.id === O.id)?.count ?? O.count;
    let ae = re.length;
    let oe = (0, v.useMemo)(() => a === `all` ? F : [...F.filter(e => e.moodId === a), ...F.filter(e => e.moodId !== a)].slice(0, 5), [a, F]);
    let se = (e = `checkin`) => {
      m(e);
      f(true);
    };
    let L = t => {
      let n = NY(t);
      if (n) {
        e(n, {
          state: {
            from: `nearby-resonance-v2`,
            entry: k ? `publisher-friends` : `nearby`
          }
        });
      }
    };
    (0, v.useEffect)(() => {
      r.current = w;
    }, [w]);
    (0, v.useEffect)(() => {
      if (I.length !== 0) {
        if (!I.some(e => e.id === S)) {
          C(I[0].id);
        }
      }
    }, [I, S]);
    (0, v.useEffect)(() => {
      if (ne.length !== 0) {
        if (!ne.some(e => e.id === a)) {
          o(ne[0].id);
        }
      }
    }, [a, ne]);
    let R = e => {
      let t = qY(e);
      r.current = t;
      T(t);
      D(t <= GY + 1);
      if (t > GY + 1 && n.current) {
        n.current.scrollTop = 0;
      }
    };
    let z = e => {
      let t = r.current;
      if (t > GY + 1 || e.deltaY < 0 && e.currentTarget.scrollTop <= 0) {
        e.preventDefault();
        R(t - e.deltaY);
      }
    };
    let ce = e => {
      i.current = e.touches[0]?.clientY ?? null;
    };
    let le = e => {
      let t = e.touches[0]?.clientY;
      if (t == null || i.current == null) {
        return;
      }
      let n = t - i.current;
      if (Math.abs(n) < 1) {
        return;
      }
      let a = r.current;
      if (a > GY + 1 || n > 0 && e.currentTarget.scrollTop <= 0) {
        e.preventDefault();
        R(a + n);
      }
      i.current = t;
    };
    let ue = () => {
      i.current = null;
    };
    const Component3017 = `button`;
    const Component3018 = `span`;
    const Component3019 = `button`;
    const Component3020 = `em`;
    const Component3021 = `span`;
    const Component3022 = `b`;
    const Component3023 = `i`;
    const Component3024 = `span`;
    const Component3025 = `h1`;
    const Component3026 = `span`;
    const Component3027 = `p`;
    const Component3028 = `section`;
    const Component3029 = `div`;
    const Component3030 = `img`;
    const Component3031 = `span`;
    const Component3032 = `em`;
    const Component3033 = `span`;
    const Component3034 = `strong`;
    const Component3035 = `small`;
    const Component3036 = `button`;
    const Component3037 = `span`;
    const Component3038 = `span`;
    const Component3039 = `strong`;
    const Component3040 = `div`;
    const Component3041 = `section`;
    const Component3042 = `button`;
    const Component3043 = `span`;
    const Component3044 = `button`;
    const Component3045 = `div`;
    const Component3046 = `strong`;
    const Component3047 = `button`;
    const Component3048 = `header`;
    const Component3049 = `span`;
    const Component3050 = `button`;
    const Component3051 = `div`;
    const Component3052 = `div`;
    const Component3053 = `span`;
    const Component3054 = `small`;
    const Component3055 = `button`;
    const Component3056 = `div`;
    const Component3057 = `div`;
    const Component3058 = `p`;
    const Component3059 = `section`;
    const Component3060 = `div`;
    const Component3061 = `h2`;
    const Component3062 = `span`;
    const Component3063 = `div`;
    const Component3064 = `button`;
    const Component3065 = `header`;
    const Component3075 = `section`;
    const Component3076 = `span`;
    const Component3077 = `strong`;
    const Component3078 = `button`;
    const Component3079 = `div`;
    const Component3080 = `img`;
    const Component3081 = `span`;
    const Component3082 = `b`;
    const Component3083 = `strong`;
    const Component3084 = `p`;
    const Component3085 = `div`;
    const Component3086 = `article`;
    const Component3087 = `strong`;
    const Component3088 = `p`;
    const Component3089 = `div`;
    const Component3090 = `button`;
    const Component3091 = `header`;
    const Component3092 = `span`;
    const Component3093 = `b`;
    const Component3094 = `strong`;
    const Component3095 = `p`;
    const Component3096 = `div`;
    const Component3097 = `button`;
    const Component3098 = `div`;
    const Component3099 = `div`;
    const Component3100 = `article`;
    const Component3101 = `p`;
    const Component3102 = `section`;
    const Component3103 = `main`;
    return <Component3103 className={`nearby-v2-page`} style={{
      "--nr-mood": O.color,
      "--nr-mood-aura": O.aura,
      "--nr-mood-glow": O.glow
    }}><YY /><XY /><Component3017 className={`nr-v2-back`} type={`button`} aria-label={`返回`} onClick={() => e(-1)}><_Component122 /></Component3017><Component3019 className={`nr-v2-privacy ${s ? `is-on` : ``}`} type={`button`} aria-label={s ? `关闭隐私模式` : `开启隐私模式`} aria-pressed={s} onClick={() => c(e => !e)}><_Component123 /><Component3018>{s ? `隐私模式` : `普通模式`}</Component3018></Component3019><Component3028 className={`nr-v2-hero`} aria-label={`附近同频概览`}><Component3025><Component3021>{k ? `刚刚，有` : `今晚，有`}{` `}<Component3020>{k ? ae : ie}</Component3020>{k ? ` 位好友` : ` 个人`}</Component3021><Component3024>{k ? `在附近留下新动态` : O.heroLine ? O.heroLine : <V.Fragment>{O.heroPrefix}<Component3022>{O.label}</Component3022></V.Fragment>}<Component3023 aria-hidden={`true`}>{`⌁`}</Component3023></Component3024></Component3025><Component3027><_Component124 /><Component3026>{` `}{UY}</Component3026></Component3027></Component3028><Component3041 className={`nr-v2-radar`} aria-label={`同频地图`}><Component3029 className={`nr-v2-radar-ring`} aria-hidden={`true`} />{I.map((e, t) => <Component3036 className={`nr-v2-cluster ${S === e.id ? `is-active` : ``}`} type={`button`} style={{
          "--cluster-color": e.color,
          "--cluster-x": e.x,
          "--cluster-y": e.y,
          "--cluster-size": `${e.size}px`,
          "--cluster-delay": `${t * 0.35}s`
        }} onClick={() => {
          C(e.id);
          o(e.moodId);
        }} key={e.id}><Component3033 className={`nr-v2-cluster-core`}>{e.visibleFriends?.length ? <V.Fragment><Component3031 className={`nr-v2-cluster-avatars`}>{e.visibleFriends.map(e => <Component3030 src={e.avatar} alt={``} key={e.name} />)}</Component3031>{e.displayCount > e.visibleFriends.length && <Component3032>{`等`}{e.displayCount}{`人`}</Component3032>}</V.Fragment> : <V.Fragment><_Component125 />{e.displayCount}{`人`}</V.Fragment>}</Component3033><Component3034>{e.title}</Component3034><Component3035>{e.distance}</Component3035></Component3036>)}<Component3040 className={`nr-v2-you`} aria-label={`你在这里`}><Component3037 className={`nr-v2-you-pulse`} /><Component3038 className={`nr-v2-pin`}><_Component126 /></Component3038><Component3039>{`你在这里`}</Component3039></Component3040></Component3041><Component3045 className={`nr-v2-map-tools`}><Component3042 type={`button`} aria-label={`定位到当前位置`} title={`定位`}><_Component127 /></Component3042><Component3044 className={`${h ? `is-open` : ``} ${N ? `has-filters` : ``}`} type={`button`} aria-label={`筛选同频范围和性别`} aria-expanded={h} title={`筛选`} onClick={() => g(e => !e)}><_Component128 />{N && <Component3043>{M}</Component3043>}</Component3044></Component3045>{h && <Component3059 className={`nr-v2-filter-panel`} aria-label={`同频筛选`}><Component3048><Component3046>{`筛选`}</Component3046><Component3047 type={`button`} onClick={() => {
            y(`middle`);
            x(`all`);
          }}>{`重置`}</Component3047></Component3048><Component3052 className={`nr-v2-filter-group`}><Component3049>{`范围`}</Component3049><Component3051 className={`nr-v2-range-options`}>{VY.map(e => <Component3050 className={_ === e.id ? `is-active` : ``} type={`button`} onClick={() => y(e.id)} key={e.id}>{e.label}</Component3050>)}</Component3051></Component3052><Component3057 className={`nr-v2-filter-group`}><Component3053>{`性别`}</Component3053><Component3056 className={`nr-v2-gender-options`}>{HY.map(({
              id: e,
              label: t,
              Icon: _Component129
            }) => <Component3055 className={b === e ? `is-active` : ``} type={`button`} aria-label={t} title={t} onClick={() => x(e)} key={e}><_Component129 /><Component3054>{t}</Component3054></Component3055>)}</Component3056></Component3057><Component3058>{P.label}{` · `}{ee.label}{` ·`}{` `}{F.length}{` 条同频动态`}</Component3058></Component3059>}<Component3102 ref={n} className={`nr-v2-sheet ${E ? `is-pinned` : ``}`} aria-label={`附近同频详情`} style={{
        "--nr-sheet-top": `${w}px`
      }} onScroll={e => {
        if (r.current > GY + 1 && e.currentTarget.scrollTop !== 0) {
          e.currentTarget.scrollTop = 0;
        }
      }} onWheel={z} onTouchStart={ce} onTouchMove={le} onTouchEnd={ue} onTouchCancel={ue}><Component3060 className={`nr-v2-sheet-handle`} /><Component3065 className={`nr-v2-sheet-title`}><Component3063><Component3061>{`附近同频`}</Component3061><Component3062><_Component123 />{k ? `好友优先展示，陌生同频仅显示数量` : `仅显示数量，不显示头像和动态`}</Component3062></Component3063><Component3064 type={`button`} aria-label={`同频设置`} title={`设置`}><DemoGuideHighlight /></Component3064></Component3065>{re.length > 0 && <Component3075 className={`nr-v2-friend-carousel`} aria-label={`好友动态`}>{re.map(e => {
            let t = AY[e.moodId] || O;
            const Component3066 = `img`;
            const Component3067 = `strong`;
            const Component3068 = `img`;
            const Component3069 = `span`;
            const Component3070 = `div`;
            const Component3071 = `p`;
            const Component3072 = `span`;
            const Component3073 = `div`;
            const Component3074 = `button`;
            return <Component3074 type={`button`} aria-label={`查看${MY(e)}`} className={`nr-v2-friend-card`} style={{
              "--friend-color": t.color,
              "--friend-aura": t.aura
            }} onClick={() => L(e)} key={e.id}><Component3066 className={`nr-v2-friend-avatar`} src={e.friendAvatar} alt={``} /><Component3073 className={`nr-v2-friend-copy`}><Component3070 className={`nr-v2-friend-head`}><Component3067>{MY(e)}</Component3067><Component3069 className={`nr-v2-friend-mood`}><Component3068 src={t.picUrl} alt={``} />{t.label}</Component3069></Component3070><Component3071>{e.target}{` · `}{e.distance}</Component3071><Component3072 className={`nr-v2-friend-quote`}>{e.quote}</Component3072></Component3073></Component3074>;
          })}</Component3075>}<Component3079 className={`nr-v2-mood-tabs`} role={`tablist`} aria-label={`心情筛选`} style={{
          "--mood-tab-count": Math.max(1, Math.min(ne.length, 5))
        }}>{ne.map(e => <Component3078 className={a === e.id ? `is-active` : ``} type={`button`} role={`tab`} aria-selected={a === e.id} style={{
            "--tab-color": e.color,
            "--tab-aura": e.aura
          }} onClick={() => o(e.id)} key={e.id}><Component3076>{e.label}</Component3076><Component3077>{e.count}{`人`}</Component3077></Component3078>)}</Component3079>{!k && <Component3086 className={`nr-v2-mood-card`}><Component3081 className={`nr-v2-mood-icon`} aria-hidden={`true`}><Component3080 src={O.picUrl} alt={``} /></Component3081><Component3085><Component3083>{`你当前的心情 `}<Component3082>{O.label}</Component3082></Component3083><Component3084>{`和它们很同频呢`}</Component3084></Component3085></Component3086>}<Component3100 className={`nr-v2-capsule-card`}><Component3091><Component3089><Component3087>{`同频动态`}</Component3087><Component3088>{`足迹、评价和笔记会延迟展示`}</Component3088></Component3089><Component3090 type={`button`} onClick={() => se(`checkin`)}>{l ? `继续留下` : `留下足迹`}</Component3090></Component3091><Component3099 className={`nr-v2-moment-list`}>{oe.length > 0 ? oe.map((e, t) => <Component3097 type={`button`} aria-label={`查看${e.target}`} className={`nr-v2-moment-row`} style={{
              "--moment-color": e.color,
              "--row-delay": `${t * 0.08}s`
            }} onClick={() => L(e)} key={e.id}><Component3092 aria-hidden={`true`}><ZY type={e.type} /></Component3092><Component3096><Component3094>{e.action}<Component3093>{e.target}</Component3093>{e.suffix}{e.type === `review` ? `：“${e.quote}”` : ``}</Component3094><Component3095>{e.type === `note` || e.type === `footprint` ? `“${e.quote}” · ` : ``}{e.meta}{` · `}{e.distance}</Component3095></Component3096></Component3097>) : <Component3098 className={`nr-v2-empty-moment`}>{`附近暂时没有同频动态`}</Component3098>}</Component3099></Component3100><Component3101 className={`nr-v2-privacy-note`}><DemoGuidePanel />{`我们已保护你的隐私，位置模糊显示，内容延迟 30 分钟`}</Component3101></Component3102>{d && <Qp defaultTab={p} onClose={() => f(false)} onComplete={() => u(true)} />}</Component3103>;
  }
  function YY() {
    const Component3104 = `path`;
    const Component3105 = `path`;
    const Component3106 = `path`;
    const Component3107 = `path`;
    const Component3108 = `path`;
    const Component3109 = `path`;
    const Component3110 = `path`;
    const Component3111 = `path`;
    const Component3112 = `path`;
    const Component3113 = `g`;
    const Component3114 = `path`;
    const Component3115 = `path`;
    const Component3116 = `path`;
    const Component3117 = `g`;
    const Component3118 = `path`;
    const Component3119 = `path`;
    const Component3120 = `path`;
    const Component3121 = `path`;
    const Component3122 = `path`;
    const Component3123 = `path`;
    const Component3124 = `path`;
    const Component3125 = `path`;
    const Component3126 = `g`;
    const Component3127 = `svg`;
    const Component3128 = `div`;
    const Component3129 = `span`;
    const Component3130 = `span`;
    const Component3131 = `span`;
    const Component3132 = `span`;
    const Component3133 = `i`;
    const Component3134 = `div`;
    return <Component3134 className={`nr-v2-map`} aria-hidden={`true`}><Component3127 className={`nr-v2-map-lines`} viewBox={`0 0 375 812`} preserveAspectRatio={`none`}><Component3113 className={`nr-v2-road-soft`}><Component3104 d={`M-20 315C72 284 112 306 181 270C250 234 276 171 410 164`} /><Component3105 d={`M-18 486C60 438 111 415 193 429C270 442 319 396 403 349`} /><Component3106 d={`M-18 630C45 589 105 558 153 507C219 436 258 426 398 421`} /><Component3107 d={`M28 110C72 213 96 287 88 404C80 517 116 611 214 844`} /><Component3108 d={`M153 78C179 192 184 285 170 366C152 475 176 574 257 844`} /><Component3109 d={`M300 84C248 158 228 241 248 341C271 457 319 580 322 846`} /><Component3110 d={`M-12 232C69 236 139 229 206 192C284 150 341 133 410 139`} /><Component3111 d={`M-14 390C76 376 116 355 169 371C243 394 294 353 403 290`} /><Component3112 d={`M15 746C84 681 141 649 212 640C274 633 334 596 410 560`} /></Component3113><Component3117 className={`nr-v2-road-main`}><Component3114 d={`M-24 570C58 520 108 501 168 452C245 388 268 306 402 270`} /><Component3115 d={`M39 850C92 721 134 644 204 546C261 465 314 401 406 336`} /><Component3116 d={`M-20 214C82 263 144 296 207 343C281 399 326 443 407 507`} /></Component3117><Component3126 className={`nr-v2-road-fine`}><Component3118 d={`M18 166 357 690`} /><Component3119 d={`M67 94 285 850`} /><Component3120 d={`M-10 716 386 110`} /><Component3121 d={`M-8 118 386 672`} /><Component3122 d={`M96 850 404 168`} /><Component3123 d={`M-20 352 396 736`} /><Component3124 d={`M-18 760 373 286`} /><Component3125 d={`M64 810 390 618`} /></Component3126></Component3127><Component3128 className={`nr-v2-map-wash`} /><Component3129 className={`nr-v2-nebula nr-v2-nebula-blue`} /><Component3130 className={`nr-v2-nebula nr-v2-nebula-orange`} /><Component3131 className={`nr-v2-nebula nr-v2-nebula-teal`} /><Component3132 className={`nr-v2-nebula nr-v2-nebula-red`} />{Array.from({
        length: 24
      }, (e, t) => <Component3133 className={`nr-v2-star`} style={{
        "--star-x": `${t * 41 % 350}px`,
        "--star-y": `${96 + t * 67 % 510}px`,
        "--star-delay": `${t % 7 * 0.32}s`,
        "--star-size": `${t % 5 == 0 ? 3 : 2}px`
      }} key={t} />)}</Component3134>;
  }
  function XY() {
    const Component3135 = `span`;
    const Component3136 = `div`;
    const Component3137 = `div`;
    return <Component3137 className={`nr-v2-status`} aria-hidden={`true`}><Component3135>{`9:41`}</Component3135><Component3136><DemoGuideOverlay /><DemoGuideSpotlight /><DemoGuideTooltip /></Component3136></Component3137>;
  }
  function ZY({
    type: e
  }) {
    if (e === `review`) {
      return <QY />;
    } else if (e === `note`) {
      return <$Y />;
    } else {
      return <_Component126 />;
    }
  }
  function QY() {
    const Component3138 = `path`;
    const Component3139 = `svg`;
    return <Component3139 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component3138 d={`m12 4.3 2.2 4.4 4.9.7-3.5 3.4.8 4.9-4.4-2.3-4.4 2.3.8-4.9-3.5-3.4 4.9-.7L12 4.3Z`} /></Component3139>;
  }
  function $Y() {
    const Component3140 = `path`;
    const Component3141 = `svg`;
    return <Component3141 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component3140 d={`M5 19h14M7.1 15.5 16.8 5.8a2.1 2.1 0 0 1 3 3l-9.7 9.7-4.3.8 1.3-3.8Z`} /></Component3141>;
  }
  function _Component122() {
    const Component3142 = `path`;
    const Component3143 = `svg`;
    return <Component3143 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component3142 d={`M15.5 4.5 8 12l7.5 7.5`} /></Component3143>;
  }
  function _Component123() {
    const Component3144 = `path`;
    const Component3145 = `path`;
    const Component3146 = `svg`;
    return <Component3146 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component3144 d={`M12 3.2 18.2 5.5v5.1c0 4-2.5 7.6-6.2 9.2-3.7-1.6-6.2-5.2-6.2-9.2V5.5L12 3.2Z`} /><Component3145 d={`m9.2 12 2 2 3.7-4.4`} /></Component3146>;
  }
  function _Component125() {
    const Component3147 = `path`;
    const Component3148 = `path`;
    const Component3149 = `path`;
    const Component3150 = `path`;
    const Component3151 = `svg`;
    return <Component3151 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component3147 d={`M9.6 11.4a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2Z`} /><Component3148 d={`M4.4 18.6c.7-2.8 2.5-4.3 5.2-4.3s4.5 1.5 5.2 4.3`} /><Component3149 d={`M15.5 11.2a2.4 2.4 0 1 0 0-4.8`} /><Component3150 d={`M16.1 14.2c1.9.3 3.2 1.7 3.7 4.1`} /></Component3151>;
  }
  function rX() {
    const Component3152 = `circle`;
    const Component3153 = `path`;
    const Component3154 = `svg`;
    return <Component3154 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component3152 cx={`12`} cy={`8`} r={`4.3`} /><Component3153 d={`M12 12.3v7M8.7 16.2h6.6`} /></Component3154>;
  }
  function iX() {
    const Component3155 = `circle`;
    const Component3156 = `path`;
    const Component3157 = `svg`;
    return <Component3157 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component3155 cx={`9.6`} cy={`14.4`} r={`4.2`} /><Component3156 d={`M12.7 11.3 19 5M14.8 5H19v4.2`} /></Component3157>;
  }
  function _Component124() {
    const Component3158 = `path`;
    const Component3159 = `circle`;
    const Component3160 = `svg`;
    return <Component3160 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component3158 d={`M12 21s6.2-5.6 6.2-11.2A6.2 6.2 0 0 0 5.8 9.8C5.8 15.4 12 21 12 21Z`} /><Component3159 cx={`12`} cy={`9.8`} r={`2.4`} /></Component3160>;
  }
  function _Component126() {
    const Component3161 = `path`;
    const Component3162 = `circle`;
    const Component3163 = `svg`;
    return <Component3163 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component3161 d={`M12 21s6.2-5.6 6.2-11.2A6.2 6.2 0 0 0 5.8 9.8C5.8 15.4 12 21 12 21Z`} /><Component3162 cx={`12`} cy={`9.8`} r={`2.5`} /></Component3163>;
  }
  function _Component127() {
    const Component3164 = `circle`;
    const Component3165 = `circle`;
    const Component3166 = `path`;
    const Component3167 = `svg`;
    return <Component3167 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component3164 cx={`12`} cy={`12`} r={`7.2`} /><Component3165 cx={`12`} cy={`12`} r={`2.1`} /><Component3166 d={`M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3`} /></Component3167>;
  }
  function _Component128() {
    const Component3168 = `path`;
    const Component3169 = `svg`;
    return <Component3169 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component3168 d={`M4 6.2h16l-6.1 6.9v5.1l-3.8 1.9v-7L4 6.2Z`} /></Component3169>;
  }
  function DemoGuideHighlight() {
    const Component3170 = `path`;
    const Component3171 = `path`;
    const Component3172 = `svg`;
    return <Component3172 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component3170 d={`M12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2Z`} /><Component3171 d={`M19 13.4v-2.8l-2.1-.5c-.2-.5-.4-.9-.6-1.3l1.1-1.8-2-2-1.8 1c-.5-.2-.9-.4-1.4-.5L11.6 3H8.8l-.5 2.1c-.5.1-1 .3-1.4.5l-1.8-1-2 2 1.1 1.8c-.3.4-.5.8-.6 1.3l-2.1.5v2.8l2.1.5c.2.5.4.9.6 1.3l-1.1 1.8 2 2 1.8-1c.4.2.9.4 1.4.5l.5 2.1h2.8l.5-2.1c.5-.1 1-.3 1.4-.5l1.8 1 2-2-1.1-1.8c.3-.4.5-.8.6-1.3l2.2-.6Z`} /></Component3172>;
  }
  function DemoGuidePanel() {
    const Component3173 = `rect`;
    const Component3174 = `path`;
    const Component3175 = `svg`;
    return <Component3175 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component3173 x={`5.6`} y={`10`} width={`12.8`} height={`9.8`} rx={`2.2`} /><Component3174 d={`M8.4 10V7.8a3.6 3.6 0 0 1 7.2 0V10`} /></Component3175>;
  }
  function DemoGuideOverlay() {
    const Component3176 = `rect`;
    const Component3177 = `rect`;
    const Component3178 = `rect`;
    const Component3179 = `rect`;
    const Component3180 = `svg`;
    return <Component3180 viewBox={`0 0 20 14`} aria-hidden={`true`}><Component3176 x={`1`} y={`8`} width={`3`} height={`5`} rx={`1.2`} /><Component3177 x={`6`} y={`5.8`} width={`3`} height={`7.2`} rx={`1.2`} /><Component3178 x={`11`} y={`3.2`} width={`3`} height={`9.8`} rx={`1.2`} /><Component3179 x={`16`} y={`1`} width={`3`} height={`12`} rx={`1.2`} /></Component3180>;
  }
  function DemoGuideSpotlight() {
    const Component3181 = `path`;
    const Component3182 = `path`;
    const Component3183 = `path`;
    const Component3184 = `circle`;
    const Component3185 = `svg`;
    return <Component3185 viewBox={`0 0 18 14`} aria-hidden={`true`}><Component3181 d={`M1.2 4.6C5.6 1.2 12.4 1.2 16.8 4.6`} /><Component3182 d={`M4 7.6c2.8-2.1 7.2-2.1 10 0`} /><Component3183 d={`M6.8 10.4c1.3-1 3.1-1 4.4 0`} /><Component3184 cx={`9`} cy={`12.6`} r={`1`} /></Component3185>;
  }
  function DemoGuideTooltip() {
    const Component3186 = `rect`;
    const Component3187 = `rect`;
    const Component3188 = `path`;
    const Component3189 = `svg`;
    return <Component3189 viewBox={`0 0 30 14`} aria-hidden={`true`}><Component3186 x={`1`} y={`2`} width={`24`} height={`10`} rx={`2.6`} /><Component3187 x={`3.7`} y={`4.5`} width={`18.4`} height={`5`} rx={`1.2`} /><Component3188 d={`M26.4 5.1c1.2.2 1.8.9 1.8 1.9s-.6 1.7-1.8 1.9`} /></Component3189>;
  }
  var mX = 15000;
  var hX = `./`;
  function gX(e) {
    return typeof e == `string` && !/images\.unsplash\.com/i.test(e);
  }
  var _X = `https://img.meituan.net/dpmobile/6cbbfcbf4fadbcc714e2309af51d079d334090.png.webp,https://img.meituan.net/dpmobile/cfad7890d38adc290e614bacbc50967a337898.png.webp,https://img.meituan.net/dpmobile/681d4f299521a78188ba75ac58e89350352897.png.webp,https://img.meituan.net/dpmobile/9f29b9112da29fb6768d10cafa8f263e329239.png.webp,https://img.meituan.net/dpmobile/c048675452079950ffd5ec7fe41ffe1b353744.png.webp,https://img.meituan.net/dpmobile/02da56a06dbf4542bbbcc7bcbff185f4345172.png.webp,https://img.meituan.net/dpmobile/eb35a1ec378c8a9ad539ce3aaf86bf38328776.png.webp,https://img.meituan.net/dpmobile/9ac26eaa62638090c1b1c876de3ce648326593.png.webp,https://img.meituan.net/dpmobile/a80a7d9ecf55af372d499c9ea902c937384707.png.webp,https://img.meituan.net/dpmobile/80380f70611a951889d4b4fb0cdfbd91361689.png.webp,https://img.meituan.net/dpmobile/36f8903ef5fe81afffca274590b3035d352092.png.webp,https://img.meituan.net/dpmobile/98fbc183ec7c2ef0aab531e464bbaa57570187.jpg.webp,https://img.meituan.net/dpmobile/94f9977cf042592256a843dd3a97709487755.jpg.webp,https://img.meituan.net/dpmobile/21b6ba168c57ee251674c8fdfbbb06eb1918642.png.webp,https://img.meituan.net/dpmobile/a993d435ab481b9382699fd32ca82f90359781.png.webp,https://img.meituan.net/dpmobile/39e15be4d0b8c5b965442c2c50fd56eb437201.png.webp,https://img.meituan.net/dpmobile/41a887bb582e50e0b11ad6484ce171f3360206.png.webp,https://img.meituan.net/dpmobile/24a899b1d3ebdee00fb0737fc7b390d12000895.png.webp,https://img.meituan.net/dpmobile/759dcb600872cf810e163c571abfab502050063.png.webp,https://img.meituan.net/dpmobile/a8af3c7462fe4c067f6b889a44490d272908300.png.webp,https://img.meituan.net/dpmobile/c938986023e116e5141b7393ee359e971089033.png.webp,https://img.meituan.net/dpmobile/9d29b6d60463ad593f2de02a31c51c454928523.png.webp,https://img.meituan.net/dpmobile/941163f46a1b00bb5ea0553fcab665c32013280.png.webp,https://img.meituan.net/dpmobile/51253e0004ee0be70e5524188adb620717467.png.webp,https://img.meituan.net/dpmobile/26c663fef21d223674c9946564f0a63f18948.png.webp,https://img.meituan.net/dpmobile/bd3a005f369c955307b7e848169f4d2d14780.png.webp,https://img.meituan.net/dpmobile/8e847c2ff323c2a8799a62badad8798d50695.png.webp,https://img.meituan.net/dpmobile/c4df6e579aec94bc831d5cb47649b9e91171600.png.webp,https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png.webp,https://img.meituan.net/dpmobile/1b668bab19164d94c2e37c42780466d9542781.png.webp,https://img.meituan.net/dpmobile/43b9dd1c77437cd1b466bb92f8623cfb43926.png.webp,https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png.webp,https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png.webp`.split(`,`).filter(gX);
  var vX = [...new Set(_X)];
  var yX = [...new Set([`/poi-checkin-success.mp4`, `/footprint-camera-preview.mp4`, `/scene-rewards/hotpot-coupon.mp4`, `/scene-rewards/barbecue-coupon.mp4`, `/scene-rewards/beijing-unlock.mp4`, `/scene-rewards/tokyo-unlock.mp4`, `/checkin-buttons/home-to-lbs-plus-transition.mp4`, `/checkin-buttons/other-to-lbs-plus-transition.mp4`, `/checkin-buttons/lbs-plus-loop.mp4`, `/videos/energized.mp4`, `/videos/emo.mp4`, `/videos/work.mp4`, `/videos/hungry.mp4`, `/videos/inspired.mp4`, `/videos/satisfied.mp4`, `/videos/lost.mp4`, `/videos/excited.mp4`, `/videos/seed.mp4`])];
  var bX = new Set();
  var xX = new Map();
  function SX(e, t) {
    if (bX.has(e)) {
      return Promise.resolve({
        url: e,
        success: true
      });
    }
    let n = xX.get(e);
    if (n) {
      return n;
    }
    let r = t().then(t => {
      if (t.success) {
        bX.add(e);
      }
      return t;
    }).finally(() => {
      xX.delete(e);
    });
    xX.set(e, r);
    return r;
  }
  function CX(e) {
    return SX(e, () => new Promise(t => {
      let n = new Image();
      n.onload = () => t({
        url: e,
        success: true
      });
      n.onerror = () => t({
        url: e,
        success: false
      });
      n.src = e;
    }));
  }
  function wX(e) {
    return SX(e, () => new Promise(t => {
      let n = document.createElement(`video`);
      n.preload = `auto`;
      n.oncanplaythrough = () => t({
        url: e,
        success: true
      });
      n.onerror = () => t({
        url: e,
        success: false
      });
      n.src = e;
      n.load();
    }));
  }

  APP.$J = $J;
  APP.$Y = $Y;
  APP.$q = $q;
  APP.FoodChannelPage = FoodChannelPage;
  APP.AY = AY;
  APP.Aq = Aq;
  APP.BJ = BJ;
  APP.BY = BY;
  APP.Bq = Bq;
  APP.CJ = CJ;
  APP.CX = CX;
  APP.CY = CY;
  APP.Cq = Cq;
  APP.NotePublishPage = NotePublishPage;
  APP.DY = DY;
  APP.Dq = Dq;
  APP.NoteDetailPage = NoteDetailPage;
  APP.RouteSharePage = RouteSharePage;
  APP.Eq = Eq;
  APP.SceneSelectPage = SceneSelectPage;
  APP.FY = FY;
  APP.Fq = Fq;
  APP.GJ = GJ;
  APP.GY = GY;
  APP.Gq = Gq;
  APP.HJ = HJ;
  APP.HY = HY;
  APP.Hq = Hq;
  APP.IJ = IJ;
  APP.IY = IY;
  APP.CheckinDetailPage = CheckinDetailPage;
  APP.JJ = JJ;
  APP.NearbyResonancePage = NearbyResonancePage;
  APP.Jq = Jq;
  APP.FootprintCameraPage = FootprintCameraPage;
  APP.KY = KY;
  APP.Kq = Kq;
  APP.LJ = LJ;
  APP.LY = LY;
  APP.Lq = Lq;
  APP.MJ = MJ;
  APP.MY = MY;
  APP.Mq = Mq;
  APP.DealDetailPage = DealDetailPage;
  APP.NY = NY;
  APP.Nq = Nq;
  APP.ReviewDetailPage = ReviewDetailPage;
  APP.OY = OY;
  APP.Oq = Oq;
  APP.PJ = PJ;
  APP.PY = PY;
  APP.Pq = Pq;
  APP.QJ = QJ;
  APP.QY = QY;
  APP.Qq = Qq;
  APP.RJ = RJ;
  APP.RY = RY;
  APP.Rq = Rq;
  APP.SJ = SJ;
  APP.SX = SX;
  APP.SY = SY;
  APP.Sq = Sq;
  APP.TJ = TJ;
  APP.FootprintPrivacyPage = FootprintPrivacyPage;
  APP.Tq = Tq;
  APP.UJ = UJ;
  APP.UY = UY;
  APP.Uq = Uq;
  APP.VJ = VJ;
  APP.VY = VY;
  APP.Vq = Vq;
  APP.WJ = WJ;
  APP.WY = WY;
  APP.Wq = Wq;
  APP.XJ = XJ;
  APP.XY = XY;
  APP.Xq = Xq;
  APP.YJ = YJ;
  APP.YY = YY;
  APP.Yq = Yq;
  APP.ZJ = ZJ;
  APP.ZY = ZY;
  APP.Zq = Zq;
  APP._Component100 = _Component100;
  APP._Component101 = _Component101;
  APP._Component102 = _Component102;
  APP._Component103 = _Component103;
  APP._Component104 = _Component104;
  APP._Component105 = _Component105;
  APP._Component106 = _Component106;
  APP._Component107 = _Component107;
  APP._Component108 = _Component108;
  APP._Component109 = _Component109;
  APP._Component110 = _Component110;
  APP._Component111 = _Component111;
  APP._Component112 = _Component112;
  APP._Component113 = _Component113;
  APP._Component114 = _Component114;
  APP._Component115 = _Component115;
  APP._Component116 = _Component116;
  APP._Component117 = _Component117;
  APP._Component118 = _Component118;
  APP._Component119 = _Component119;
  APP._Component120 = _Component120;
  APP._Component121 = _Component121;
  APP._Component122 = _Component122;
  APP._Component123 = _Component123;
  APP._Component124 = _Component124;
  APP._Component125 = _Component125;
  APP._Component126 = _Component126;
  APP._Component127 = _Component127;
  APP._Component128 = _Component128;
  APP.DemoGuideHighlight = DemoGuideHighlight;
  APP.DemoGuidePanel = DemoGuidePanel;
  APP.DemoGuideOverlay = DemoGuideOverlay;
  APP.DemoGuideSpotlight = DemoGuideSpotlight;
  APP.DemoGuideTooltip = DemoGuideTooltip;
  APP.PlaceLibraryPage = PlaceLibraryPage;
  APP.MyPlaceMapPage = MyPlaceMapPage;
  APP.CheckinRoutePage = CheckinRoutePage;
  APP.FootprintStatsPage = FootprintStatsPage;
  APP._Component93 = _Component93;
  APP._Component94 = _Component94;
  APP._Component95 = _Component95;
  APP._Component96 = _Component96;
  APP._Component97 = _Component97;
  APP._Component98 = _Component98;
  APP._Component99 = _Component99;
  APP._J = _J;
  APP._X = _X;
  APP._Y = _Y;
  APP._q = _q;
  APP.aJ = aJ;
  APP.aY = aY;
  APP.bX = bX;
  APP.cJ = cJ;
  APP.cY = cY;
  APP.cq = cq;
  APP.dY = dY;
  APP.eJ = eJ;
  APP.fY = fY;
  APP.fq = fq;
  APP.gX = gX;
  APP.hX = hX;
  APP.hq = hq;
  APP.iJ = iJ;
  APP.iX = iX;
  APP.iY = iY;
  APP.jY = jY;
  APP.jq = jq;
  APP.kJ = kJ;
  APP.kY = kY;
  APP.kq = kq;
  APP.lJ = lJ;
  APP.lY = lY;
  APP.lq = lq;
  APP.mX = mX;
  APP.mY = mY;
  APP.nJ = nJ;
  APP.oJ = oJ;
  APP.oY = oY;
  APP.pY = pY;
  APP.qY = qY;
  APP.rJ = rJ;
  APP.rX = rX;
  APP.sJ = sJ;
  APP.sY = sY;
  APP.sq = sq;
  APP.tJ = tJ;
  APP.uY = uY;
  APP.uq = uq;
  APP.vX = vX;
  APP.vq = vq;
  APP.wX = wX;
  APP.wY = wY;
  APP.wq = wq;
  APP.xX = xX;
  APP.xY = xY;
  APP.yX = yX;
  APP.yq = yq;
  APP.zJ = zJ;
  APP.zY = zY;
}
