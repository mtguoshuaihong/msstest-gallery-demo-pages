// CheckinFlowPage
import type { LegacyAppNamespace } from '../types/legacy-app';
import type { LegacyAny } from '../types/legacy-runtime';

export default function registerCheckinFlowPage(APP: LegacyAppNamespace) {
  const a = APP.a;
  const b = APP.b;
  const c = APP.c;
  const d = APP.d;
  const e = APP.e;
  const f = APP.f;
  const g = APP.g;
  const h = APP.h;
  const i = APP.i;
  const l = APP.l;
  const m = APP.m;
  const n = APP.n;
  const o = APP.o;
  const p = APP.p;
  const r = APP.r;
  const s = APP.s;
  const t = APP.t;
  const u = APP.u;
  const v = APP.v;
  const x = APP.x;
  const y = APP.y;
  const X = APP.X;
  const q = APP.q;
  const Bi = APP.Bi;
  const Hi = APP.Hi;
  const Qr = APP.Qr;
  const Vi = APP.Vi;
  const it = APP.it;
  const li = APP.li;
  const or = APP.or;
  const tr = APP.tr;
  const tt = APP.tt;
  const zi = APP.zi;
  function CheckinPage() {
    let e = it();
    let [t, n] = (0, v.useState)(null);
    let [r, i] = (0, v.useState)(false);
    let [a, o] = (0, v.useState)(0);
    let [s, c] = (0, v.useState)(0);
    let [l, u] = (0, v.useState)(0);
    let [d, f] = (0, v.useState)(false);
    let [p] = (0, v.useState)(Vi[Math.floor(Math.random() * Vi.length)]);
    let [m] = (0, v.useState)(Hi[Math.floor(Math.random() * Hi.length)]);
    let [h, g] = (0, v.useState)([]);
    let _ = (0, v.useRef)(null);
    let y = (0, v.useRef)(null);
    let b = zi[l];
    let x = Bi[b.id];
    let S = (0, v.useCallback)(() => {
      g(Array.from({
        length: 20
      }, (e, t) => ({
        id: t,
        x: 30 + Math.random() * 40,
        y: 40 + Math.random() * 20,
        color: [`#FF6B35`, `#FFD700`, `#52D08D`, `#5B8BF5`, `#BF7BE8`, `#FF5722`][Math.floor(Math.random() * 6)],
        size: 4 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 6,
        vy: -(3 + Math.random() * 4),
        lifetime: 0
      })));
      setTimeout(() => g([]), 1500);
    }, []);
    let C = () => {
      if (!d) {
        f(true);
        S();
        n(b);
        setTimeout(() => {
          e(`/checkin-success`, {
            state: {
              emotion: b,
              landmark: p,
              weather: m
            }
          });
        }, 1200);
      }
    };
    let w = e => {
      i(true);
      o(e.touches ? e.touches[0].clientY : e.clientY);
    };
    let T = (0, v.useCallback)(e => {
      if (!r) {
        return;
      }
      let t = e.touches ? e.touches[0].clientY : e.clientY;
      let n = s + (a - t) * 0.5;
      c(n);
      u((Math.round(n / 45) % zi.length + zi.length) % zi.length);
      o(t);
    }, [r, a, s]);
    let E = (0, v.useCallback)(() => {
      i(false);
      c(Math.round(s / 45) * 45);
    }, [s]);
    (0, v.useEffect)(() => {
      document.addEventListener(`mousemove`, T);
      document.addEventListener(`mouseup`, E);
      document.addEventListener(`touchmove`, T, {
        passive: true
      });
      document.addEventListener(`touchend`, E);
      return () => {
        document.removeEventListener(`mousemove`, T);
        document.removeEventListener(`mouseup`, E);
        document.removeEventListener(`touchmove`, T);
        document.removeEventListener(`touchend`, E);
      };
    }, [T, E]);
    let D = x.bg[0];
    let O = x.bg[1];
    const Component388 = `div`;
    const Component389 = `div`;
    const Component390 = `button`;
    const Component391 = `span`;
    const Component392 = `button`;
    const Component393 = `div`;
    const Component394 = `span`;
    const Component395 = `span`;
    const Component396 = `div`;
    const Component397 = `span`;
    const Component398 = `span`;
    const Component399 = `div`;
    const Component400 = `div`;
    const Component401 = `span`;
    const Component402 = `span`;
    const Component403 = `div`;
    const Component404 = `p`;
    const Component405 = `div`;
    const Component406 = `div`;
    const Component407 = `div`;
    const Component408 = `div`;
    const Component413 = `div`;
    const Component414 = `span`;
    const Component415 = `div`;
    const Component416 = `div`;
    const Component417 = `div`;
    const Component418 = `div`;
    const Component419 = `div`;
    const Component420 = `button`;
    const Component421 = `span`;
    const Component422 = `span`;
    const Component423 = `button`;
    const Component424 = `div`;
    const Component425 = `div`;
    const Component426 = `div`;
    const Component427 = `div`;
    const Component428 = `div`;
    const Component429 = `div`;
    return <Component429 className={`checkin-page`} style={{
      background: `linear-gradient(180deg, ${D} 0%, ${x.bg[0]} 60%, #fff 100%)`
    }} ref={y}><Component388 className={`bg-blob blob1`} style={{
        background: `radial-gradient(circle, ${O}55 0%, transparent 70%)`
      }} /><Component389 className={`bg-blob blob2`} style={{
        background: `radial-gradient(circle, ${x.bg[2] || O}33 0%, transparent 70%)`
      }} /><Component393 className={`checkin-header`}><Component390 className={`back-btn`} onClick={() => e(`/`)}>{`✕`}</Component390><Component391 className={`checkin-title`}>{`打卡 Biu~`}</Component391><Component392 className={`header-btn`} style={{
          opacity: 0
        }}>{`·`}</Component392></Component393><Component400 className={`env-info`}><Component396 className={`env-location`}><Component394 className={`location-dot`} style={{
            background: O
          }}>{`📍`}</Component394><Component395 className={`location-text`}>{p}</Component395></Component396><Component399 className={`env-weather`}><Component397>{m.icon}</Component397><Component398>{m.text}</Component398></Component399></Component400><Component405 className={`emotion-display`} style={{
        "--accent": O
      }}><Component403 className={`emotion-main ${d ? `emotion-explode` : ``}`} style={{
          background: b.bg,
          borderColor: `${b.color}44`
        }}><Component401 className={`emotion-big-emoji`}>{b.emoji}</Component401><Component402 className={`emotion-big-label`} style={{
            color: b.color
          }}>{b.label}</Component402></Component403><Component404 className={`emotion-hint`}>{d ? `Biu~ 足迹已落在${p}` : `滑动下方罗盘选择当前状态`}</Component404></Component405><Component407 className={`particles-container`}>{h.map(e => <Component406 className={`particle`} style={{
          left: `${e.x}%`,
          top: `${e.y}%`,
          width: e.size,
          height: e.size,
          background: e.color,
          animationDuration: `${0.8 + Math.random() * 0.7}s`,
          animationDelay: `${Math.random() * 0.3}s`
        }} key={e.id} />)}</Component407><Component419 className={`wheel-section`}><Component408 className={`wheel-label`}>{`情绪罗盘`}</Component408><Component416 className={`emotion-wheel`} ref={_} onMouseDown={w} onTouchStart={w}><Component413 className={`wheel-track`}>{zi.map((e, t) => {
              let n = (t - l + zi.length) % zi.length;
              let i = n > zi.length / 2 ? n - zi.length : n;
              let a = i === 0;
              let o = Math.max(0.2, 1 - Math.abs(i) * 0.25);
              let s = a ? 1.2 : Math.max(0.6, 1 - Math.abs(i) * 0.15);
              let d = i * 60;
              const Component409 = `span`;
              const Component410 = `div`;
              const Component411 = `span`;
              const Component412 = `div`;
              return <Component412 className={`wheel-item ${a ? `wheel-item-active` : ``}`} style={{
                transform: `translateX(${d}px) scale(${s})`,
                opacity: o,
                zIndex: a ? 10 : 5 - Math.abs(i),
                transition: r ? `none` : `all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)`
              }} onClick={() => {
                u(t);
                c(t * 45);
              }} key={e.id}><Component410 className={`wheel-emoji-wrap`} style={{
                  background: a ? e.bg : `#f8f8f8`,
                  borderColor: a ? e.color : `transparent`
                }}><Component409 className={`wheel-emoji`}>{e.emoji}</Component409></Component410>{a && <Component411 className={`wheel-label-text`} style={{
                  color: e.color
                }}>{e.label}</Component411>}</Component412>;
            })}</Component413><Component415 className={`wheel-handle`} style={{
            background: `linear-gradient(135deg, ${O}, ${x.bg[2] || O})`
          }}><Component414 className={`wheel-handle-icon`}>{`↕`}</Component414></Component415></Component416><Component418 className={`emotion-tags`}>{zi.map((e, t) => <Component417 className={`emotion-tag ${t === l ? `emotion-tag-active` : ``}`} style={t === l ? {
            background: `${e.color}22`,
            color: e.color,
            borderColor: `${e.color}66`
          } : {}} onClick={() => {
            u(t);
            c(t * 45);
          }} key={e.id}>{e.emoji}{` `}{e.label}</Component417>)}</Component418></Component419><Component424 className={`checkin-actions`}><Component420 className={`action-secondary`}>{`📷 拍张照`}</Component420><Component423 className={`action-primary ${d ? `publishing` : ``}`} style={{
          background: d ? `#ccc` : `linear-gradient(135deg, ${O}, ${x.bg[2] || O})`
        }} onClick={C} disabled={d}>{d ? <Component421 className={`publishing-text`}>{`Biu~ 🌊`}</Component421> : <Component422>{`Biu~ 打卡`}</Component422>}</Component423></Component424>{d && <Component428 className={`publish-overlay`}><Component425 className={`publish-wave`} style={{
          borderColor: O
        }} /><Component426 className={`publish-wave wave2`} style={{
          borderColor: O
        }} /><Component427 className={`publish-wave wave3`} style={{
          borderColor: O
        }} /></Component428>}</Component429>;
  }
  var Wi = [`#FF6B35`, `#FFD700`, `#52D08D`, `#5B8BF5`, `#BF7BE8`, `#FF5722`, `#FF9500`, `#4ECDC4`];
  var Gi = [{
    id: 1,
    type: `poi`,
    poiId: `bar`,
    emoji: `🍺`,
    name: `深夜小酒馆·Jazz&Wine`,
    distance: `320m`,
    score: 4.9,
    matchReason: `情绪匹配度 98% | 适合当下氛围`,
    tag: `打卡用户专属: 免费赠送特调一杯`,
    img: `https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=100&h=80&fit=crop`,
    commercial: true
  }, {
    id: 2,
    type: `poi`,
    poiId: `coffee`,
    emoji: `☕`,
    name: `外滩江景咖啡 · 17°C`,
    distance: `180m`,
    score: 4.7,
    matchReason: `当季最出片咖啡馆`,
    tag: null,
    img: `https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=100&h=80&fit=crop`,
    commercial: false
  }, {
    id: 3,
    type: `note`,
    emoji: `📖`,
    name: `魔都夜游指南，这三个街角最出片`,
    distance: `附近`,
    score: null,
    matchReason: `基于你的旅行博主偏好`,
    tag: null,
    img: `https://images.unsplash.com/photo-1486325212027-8081e485255e?w=100&h=80&fit=crop`,
    commercial: false
  }];
  var Ki = [{
    discount: `减29`,
    condition: `满300`,
    color: `#FF6B35`
  }, {
    discount: `减11`,
    condition: `满150`,
    color: `#FF9500`
  }, {
    discount: `减8`,
    condition: `满80`,
    color: `#34C759`
  }, {
    discount: `减6`,
    condition: `满30`,
    color: `#5B8BF5`
  }];
  function qi() {
    return Array.from({
      length: 40
    }, (e, t) => ({
      id: t,
      x: Math.random() * 100,
      y: -10 - Math.random() * 20,
      rotation: Math.random() * 360,
      color: Wi[Math.floor(Math.random() * Wi.length)],
      size: 5 + Math.random() * 7,
      shape: Math.random() > 0.5 ? `circle` : `rect`,
      delay: Math.random() * 1.5,
      duration: 2 + Math.random() * 2,
      vx: (Math.random() - 0.5) * 40
    }));
  }
  function Ji() {
    let [e, t] = (0, v.useState)(() => qi());
    (0, v.useEffect)(() => {
      let e = setTimeout(() => t([]), 4000);
      return () => clearTimeout(e);
    }, []);
    return e;
  }
  function CheckinSuccessPage() {
    let e = it();
    let t = tt();
    let n = Ji();
    let [r, i] = (0, v.useState)(false);
    let [a, o] = (0, v.useState)(false);
    let [s, c] = (0, v.useState)(false);
    let l = t.state || {};
    let u = l.emotion || {
      emoji: `🌟`,
      label: `满电`,
      color: `#FFD700`
    };
    let d = l.landmark || `外滩的晚风中`;
    let f = l.weather || {
      icon: `⛅`,
      text: `18°C 傍晚`
    };
    let p = l.checkinCount || 54;
    let m = l.fromPOI || false;
    let h = l.poiName || d;
    let [g, _] = (0, v.useState)(m ? null : u);
    let y = t => {
      e(t.type === `note` ? `/note/${t.id}` : Qr(t.poiId || l.poiId));
    };
    let b = new Date();
    let x = String(b.getMonth() + 1).padStart(2, `0`);
    let S = String(b.getDate()).padStart(2, `0`);
    let C = [`日`, `一`, `二`, `三`, `四`, `五`, `六`][b.getDay()];
    (0, v.useEffect)(() => {
      let e = setTimeout(() => o(true), 100);
      let t = setTimeout(() => i(true), 1800);
      return () => {
        clearTimeout(e);
        clearTimeout(t);
      };
    }, []);
    const Component430 = `div`;
    const Component431 = `div`;
    const Component432 = `button`;
    const Component433 = `button`;
    const Component434 = `button`;
    const Component435 = `div`;
    const Component436 = `div`;
    const Component437 = `span`;
    const Component438 = `span`;
    const Component439 = `div`;
    const Component440 = `span`;
    const Component441 = `span`;
    const Component442 = `div`;
    const Component443 = `div`;
    const Component444 = `div`;
    const Component445 = `div`;
    const Component446 = `div`;
    const Component447 = `div`;
    const Component448 = `div`;
    const Component449 = `span`;
    const Component450 = `span`;
    const Component451 = `span`;
    const Component452 = `button`;
    const Component453 = `div`;
    const Component454 = `div`;
    const Component455 = `div`;
    const Component456 = `div`;
    const Component457 = `span`;
    const Component458 = `span`;
    const Component459 = `div`;
    const Component460 = `div`;
    const Component461 = `div`;
    const Component462 = `span`;
    const Component463 = `span`;
    const Component464 = `span`;
    const Component465 = `div`;
    const Component466 = `span`;
    const Component467 = `span`;
    const Component468 = `div`;
    const Component469 = `button`;
    const Component470 = `span`;
    const Component471 = `span`;
    const Component472 = `div`;
    const Component473 = `span`;
    const Component474 = `span`;
    const Component475 = `div`;
    const Component476 = `div`;
    const Component477 = `div`;
    const Component478 = `div`;
    const Component479 = `div`;
    const Component480 = `span`;
    const Component481 = `span`;
    const Component482 = `div`;
    const Component483 = `span`;
    const Component484 = `span`;
    const Component485 = `div`;
    const Component486 = `span`;
    const Component487 = `div`;
    const Component488 = `div`;
    const Component489 = `div`;
    const Component490 = `button`;
    const Component491 = `div`;
    const Component492 = `div`;
    const Component493 = `span`;
    const Component494 = `span`;
    const Component495 = `div`;
    const Component496 = `div`;
    const Component497 = `div`;
    const Component498 = `div`;
    return <Component498 className={`success-page`}><Component431 className={`confetti-container`}>{n.map(e => <Component430 className={`confetti-item`} style={{
          left: `${e.x}%`,
          top: `${e.y}%`,
          width: e.size,
          height: e.size,
          borderRadius: e.shape === `circle` ? `50%` : `2px`,
          background: e.color,
          transform: `rotate(${e.rotation}deg)`,
          animationDuration: `${e.duration}s`,
          animationDelay: `${e.delay}s`,
          "--vx": `${e.vx}px`
        }} key={e.id} />)}</Component431><Component435 className={`success-top-actions`}><Component432 className={`success-top-btn`}>{`🔒 公开`}</Component432><Component433 className={`success-top-btn`} onClick={() => {
          c(true);
          setTimeout(() => c(false), 2000);
        }}>{s ? `✅ 已分享` : `📤 分享`}</Component433><Component434 className={`success-done-btn`} onClick={() => e(`/`)}>{`完成`}</Component434></Component435><Component448 className={`achievement-banner ${a ? `banner-in` : ``}`}><Component443 className={`achievement-left`}><Component436 className={`achievement-tag`}>{`打卡成功`}</Component436><Component439 className={`achievement-title`}><Component437 className={`cool-text`}>{`Cool!`}</Component437><Component438>{` 我今年打卡的`}</Component438></Component439><Component442 className={`achievement-count-row`}><Component440 className={`achievement-count`}>{`第`}{p}{`个`}</Component440><Component441 className={`achievement-label`}>{` 上榜好去处`}</Component441></Component442></Component443><Component447 className={`achievement-right`}><Component445 className={`poi-pin-badge`}><Component444 className={`pin-icon`}>{`✓`}</Component444></Component445><Component446 className={`poi-name-small`}>{m ? h.replace(`(BFC外滩金融中心店)`, ``) : d.slice(0, 6)}{` ›`}</Component446></Component447></Component448>{m && <Component454 className={`emotion-pick-bar ${a ? `bar-in` : ``}`}><Component449 className={`pick-label`}>{`此刻心情`}</Component449><Component453 className={`pick-emotions`}>{zi.map(e => <Component452 className={`pick-btn ${g?.id === e.id ? `pick-btn-active` : ``}`} style={g?.id === e.id ? {
            background: `${e.color}22`,
            borderColor: e.color
          } : {}} onClick={() => _(e)} key={e.id}><Component450>{e.emoji}</Component450><Component451 className={`pick-btn-label`} style={g?.id === e.id ? {
              color: e.color
            } : {}}>{e.label}</Component451></Component452>)}</Component453></Component454>}<Component477 className={`photo-card ${a ? `card-in` : ``}`}><Component476 className={`photo-area`}><Component461 className={`photo-bg`}><Component460 className={`photo-placeholder`}><Component456 className={`photo-grid`}>{[...[,,,,,,]].map((e, t) => <Component455 className={`photo-cell`} style={{
                  background: `hsl(${210 + t * 30}, 40%, ${40 + t * 5}%)`,
                  opacity: 0.6 + t * 0.05
                }} key={t} />)}</Component456><Component459 className={`photo-overlay-text`}><Component457 className={`photo-icon`}>{`📷`}</Component457><Component458>{`点击拍照记录瞬间`}</Component458></Component459></Component460></Component461><Component465 className={`photo-date`}><Component462 className={`date-main`}>{x}{`/`}{S}</Component462><Component463 className={`date-week`}>{`周`}{C}</Component463><Component464 className={`date-line`}>{`_`}</Component464></Component465><Component468 className={`photo-user`}><Component466>{`@Stark`}</Component466><Component467 className={`user-level`}>{`Lv5`}</Component467></Component468><Component469 className={`photo-crop-btn`}>{`⬜`}</Component469>{g && <Component472 className={`emotion-overlay`} style={{
            background: g.bg || `${g.color}22`
          }}><Component470 className={`overlay-emoji`}>{g.emoji}</Component470><Component471 className={`overlay-label`} style={{
              color: g.color
            }}>{g.label}</Component471></Component472>}{!g && m && <Component475 className={`emotion-overlay emotion-overlay-empty`}><Component473 className={`overlay-emoji`}>{`💭`}</Component473><Component474 className={`overlay-label-empty`}>{`选心情`}</Component474></Component475>}</Component476></Component477><Component479 className={`drag-handle-row`}><Component478 className={`drag-handle`} /></Component479><Component491 className={`coupon-banner ${a ? `coupon-in` : ``}`}><Component489 className={`coupon-left`}><Component482 className={`coupon-icon`}><Component480>{`¥54`}</Component480><Component481 className={`coupon-icon-label`}>{`神券`}</Component481></Component482><Component488 className={`coupon-info`}><Component485 className={`coupon-title`}><Component483 className={`coupon-prefix`}>{`评友神券`}</Component483><Component484 className={`coupon-desc`}>{`恭喜你获得 4 张神券，共计 54 元`}</Component484></Component485><Component487 className={`coupon-tags`}>{Ki.map(e => <Component486 className={`coupon-tag`} style={{
                background: e.color
              }} key={e.discount}>{`满`}{e.condition.replace(`满`, ``)}{e.discount}</Component486>)}</Component487></Component488></Component489><Component490 className={`coupon-use-btn`} onClick={() => e(`/`)}>{`去使用 ›`}</Component490></Component491>{r && <Component497 className={`recommend-sheet`}><Component492 className={`sheet-handle`} /><Component495 className={`sheet-title`}><Component493 className={`sheet-emoji`}>{u.emoji}</Component493><Component494 className={`sheet-text`}>{Xi(u.label, f)}</Component494></Component495><Component496 className={`recommend-list`}>{Gi.map(e => <Zi item={e} onTap={() => y(e)} key={e.id} />)}</Component496></Component497>}</Component498>;
  }
  function Xi(e) {
    return {
      emo了: `雨夜难免伤感，喝杯热红酒暖暖胃吧`,
      惬意: `完美的下午，要去附近探探宝藏地吗？`,
      满电: `活力满满！周边有 3 个打卡热点等你解锁`,
      班味: `辛苦了，你需要一点微醺来稀释班味`,
      热血: `燃起来！距你 500m 有家宝藏烤肉店`,
      灵感: `灵感涌现？这附近有家超棒的读书角`,
      提神: `还需要提神？这家咖啡馆好评如潮`,
      沉醉: `沉醉其中的你，不妨去听一场 Jazz`
    }[e] || `懂你的${e}，这附近有好去处等你探索`;
  }
  function Zi({
    item: e,
    onTap: t
  }) {
    const Component499 = `img`;
    const Component500 = `span`;
    const Component501 = `span`;
    const Component502 = `div`;
    const Component503 = `span`;
    const Component504 = `span`;
    const Component505 = `div`;
    const Component506 = `div`;
    const Component507 = `div`;
    const Component508 = `div`;
    const Component509 = `div`;
    const Component510 = `div`;
    return <Component510 className={`recommend-card`} onClick={t}><Component499 src={e.img} alt={e.name} className={`rec-img`} /><Component508 className={`rec-info`}><Component502 className={`rec-name`}><Component500 className={`rec-emoji`}>{e.emoji}</Component500><Component501>{e.name}</Component501></Component502><Component505 className={`rec-meta`}>{e.score && <Component503 className={`rec-score`}>{`⭐ `}{e.score}</Component503>}<Component504 className={`rec-distance`}>{`📍 `}{e.distance}</Component504></Component505><Component506 className={`rec-reason`}>{e.matchReason}</Component506>{e.tag && <Component507 className={`rec-tag`}>{`🎁 `}{e.tag}</Component507>}</Component508><Component509 className={`rec-arrow`}>{`›`}</Component509></Component510>;
  }
  var Qi = ha();
  var $i = e => ua(e, Qi);
  var ea = ha();
  $i.write = e => ua(e, ea);
  var ta = ha();
  $i.onStart = e => ua(e, ta);
  var na = ha();
  $i.onFrame = e => ua(e, na);
  var ra = ha();
  $i.onFinish = e => ua(e, ra);
  var ia = [];
  $i.setTimeout = (e, t) => {
    let n = $i.now() + t;
    let r = () => {
      let e = ia.findIndex(e => e.cancel == r);
      if (~e) {
        ia.splice(e, 1);
      }
      ca -= +!!~e;
    };
    let i = {
      time: n,
      handler: e,
      cancel: r
    };
    ia.splice(aa(n), 0, i);
    ca += 1;
    da();
    return i;
  };
  var aa = e => ~(~ia.findIndex(t => t.time > e) || ~ia.length);
  $i.cancel = e => {
    ta.delete(e);
    na.delete(e);
    ra.delete(e);
    Qi.delete(e);
    ea.delete(e);
  };
  $i.sync = e => {
    la = true;
    $i.batchedUpdates(e);
    la = false;
  };
  $i.throttle = e => {
    let t;
    function n() {
      try {
        e(...t);
      } finally {
        t = null;
      }
    }
    function r(...e) {
      t = e;
      $i.onStart(n);
    }
    r.handler = e;
    r.cancel = () => {
      ta.delete(n);
      t = null;
    };
    return r;
  };
  var oa = typeof window < `u` ? window.requestAnimationFrame : () => {};
  $i.use = e => oa = e;
  $i.now = typeof performance < `u` ? () => performance.now() : Date.now;
  $i.batchedUpdates = e => e();
  $i.catch = console.error;
  $i.frameLoop = `always`;
  $i.advance = () => {
    if ($i.frameLoop === `demand`) {
      ma();
    } else {
      console.warn(`Cannot call the manual advancement of rafz whilst frameLoop is not set as demand`);
    }
  };
  var sa = -1;
  var ca = 0;
  var la = false;
  function ua(e, t) {
    if (la) {
      t.delete(e);
      e(0);
    } else {
      t.add(e);
      da();
    }
  }
  function da() {
    if (sa < 0) {
      sa = 0;
      if ($i.frameLoop !== `demand`) {
        oa(pa);
      }
    }
  }
  function fa() {
    sa = -1;
  }
  function pa() {
    if (~sa) {
      oa(pa);
      $i.batchedUpdates(ma);
    }
  }
  function ma() {
    let e = sa;
    sa = $i.now();
    let t = aa(sa);
    if (t) {
      ga(ia.splice(0, t), e => e.handler());
      ca -= t;
    }
    if (!ca) {
      fa();
      return;
    }
    ta.flush();
    Qi.flush(e ? Math.min(64, sa - e) : 16.667);
    na.flush();
    ea.flush();
    ra.flush();
  }
  function ha() {
    let e = new Set();
    let t = e;
    return {
      add(n) {
        ca += +(t == e && !e.has(n));
        e.add(n);
      },
      delete(n) {
        ca -= t == e && e.has(n) ? 1 : 0;
        return e.delete(n);
      },
      flush(n) {
        if (t.size) {
          e = new Set();
          ca -= t.size;
          ga(t, t => t(n) && e.add(t));
          ca += e.size;
          t = e;
        }
      }
    };
  }
  function ga(e, t) {
    e.forEach(e => {
      try {
        t(e);
      } catch (e) {
        $i.catch(e);
      }
    });
  }
  var _a = Object.defineProperty;
  var va = (e, t) => {
    for (var n in t) {
      _a(e, n, {
        get: t[n],
        enumerable: true
      });
    }
  };
  var ya = {};
  va(ya, {
    assign: () => Pa,
    colors: () => ja,
    createStringInterpolator: () => ka,
    skipAnimation: () => Ma,
    to: () => Aa,
    willAdvance: () => Na
  });
  function ba() {}
  var xa = (e, t, n) => Object.defineProperty(e, t, {
    value: n,
    writable: true,
    configurable: true
  });
  var W = {
    arr: Array.isArray,
    obj: e => !!e && e.constructor.name === `Object`,
    fun: e => typeof e == `function`,
    str: e => typeof e == `string`,
    num: e => typeof e == `number`,
    und: e => e === undefined
  };
  function Sa(e, t) {
    if (W.arr(e)) {
      if (!W.arr(t) || e.length !== t.length) {
        return false;
      }
      for (let n = 0; n < e.length; n++) {
        if (e[n] !== t[n]) {
          return false;
        }
      }
      return true;
    }
    return e === t;
  }
  var Ca = (e, t) => e.forEach(t);
  function wa(e, t, n) {
    if (W.arr(e)) {
      for (let r = 0; r < e.length; r++) {
        t.call(n, e[r], `${r}`);
      }
      return;
    }
    for (let r in e) {
      if (e.hasOwnProperty(r)) {
        t.call(n, e[r], r);
      }
    }
  }
  var Ta = e => W.und(e) ? [] : W.arr(e) ? e : [e];
  function Ea(e, t) {
    if (e.size) {
      let n = Array.from(e);
      e.clear();
      Ca(n, t);
    }
  }
  var Da = (e, ...t) => Ea(e, e => e(...t));
  var Oa = () => typeof window > `u` || !window.navigator || /ServerSideRendering|^Deno\//.test(window.navigator.userAgent);
  var ka;
  var Aa;
  var ja = null;
  var Ma = false;
  var Na = ba;
  var Pa = e => {
    if (e.to) {
      Aa = e.to;
    }
    if (e.now) {
      $i.now = e.now;
    }
    if (e.colors !== undefined) {
      ja = e.colors;
    }
    if (e.skipAnimation != null) {
      Ma = e.skipAnimation;
    }
    if (e.createStringInterpolator) {
      ka = e.createStringInterpolator;
    }
    if (e.requestAnimationFrame) {
      $i.use(e.requestAnimationFrame);
    }
    if (e.batchedUpdates) {
      $i.batchedUpdates = e.batchedUpdates;
    }
    if (e.willAdvance) {
      Na = e.willAdvance;
    }
    if (e.frameLoop) {
      $i.frameLoop = e.frameLoop;
    }
  };
  var Fa = new Set();
  var Ia = [];
  var La = [];
  var Ra = 0;
  var za = {
    get idle() {
      return !Fa.size && !Ia.length;
    },
    start(e) {
      if (Ra > e.priority) {
        Fa.add(e);
        $i.onStart(Ba);
      } else {
        Va(e);
        $i(Ua);
      }
    },
    advance: Ua,
    sort(e) {
      if (Ra) {
        $i.onFrame(() => za.sort(e));
      } else {
        let t = Ia.indexOf(e);
        if (~t) {
          Ia.splice(t, 1);
          Ha(e);
        }
      }
    },
    clear() {
      Ia = [];
      Fa.clear();
    }
  };
  function Ba() {
    Fa.forEach(Va);
    Fa.clear();
    $i(Ua);
  }
  function Va(e) {
    if (!Ia.includes(e)) {
      Ha(e);
    }
  }
  function Ha(e) {
    Ia.splice(Wa(Ia, t => t.priority > e.priority), 0, e);
  }
  function Ua(e) {
    let t = La;
    for (let n = 0; n < Ia.length; n++) {
      let r = Ia[n];
      Ra = r.priority;
      if (!r.idle) {
        Na(r);
        r.advance(e);
        if (!r.idle) {
          t.push(r);
        }
      }
    }
    Ra = 0;
    La = Ia;
    La.length = 0;
    Ia = t;
    return Ia.length > 0;
  }
  function Wa(e, t) {
    let n = e.findIndex(t);
    if (n < 0) {
      return e.length;
    } else {
      return n;
    }
  }
  var Ga = (e, t, n) => Math.min(Math.max(n, e), t);
  var Ka = {
    transparent: 0,
    aliceblue: 4042850303,
    antiquewhite: 4209760255,
    aqua: 16777215,
    aquamarine: 2147472639,
    azure: 4043309055,
    beige: 4126530815,
    bisque: 4293182719,
    black: 255,
    blanchedalmond: 4293643775,
    blue: 65535,
    blueviolet: 2318131967,
    brown: 2771004159,
    burlywood: 3736635391,
    burntsienna: 3934150143,
    cadetblue: 1604231423,
    chartreuse: 2147418367,
    chocolate: 3530104575,
    coral: 4286533887,
    cornflowerblue: 1687547391,
    cornsilk: 4294499583,
    crimson: 3692313855,
    cyan: 16777215,
    darkblue: 35839,
    darkcyan: 9145343,
    darkgoldenrod: 3095792639,
    darkgray: 2846468607,
    darkgreen: 6553855,
    darkgrey: 2846468607,
    darkkhaki: 3182914559,
    darkmagenta: 2332068863,
    darkolivegreen: 1433087999,
    darkorange: 4287365375,
    darkorchid: 2570243327,
    darkred: 2332033279,
    darksalmon: 3918953215,
    darkseagreen: 2411499519,
    darkslateblue: 1211993087,
    darkslategray: 793726975,
    darkslategrey: 793726975,
    darkturquoise: 13554175,
    darkviolet: 2483082239,
    deeppink: 4279538687,
    deepskyblue: 12582911,
    dimgray: 1768516095,
    dimgrey: 1768516095,
    dodgerblue: 512819199,
    firebrick: 2988581631,
    floralwhite: 4294635775,
    forestgreen: 579543807,
    fuchsia: 4278255615,
    gainsboro: 3705462015,
    ghostwhite: 4177068031,
    gold: 4292280575,
    goldenrod: 3668254975,
    gray: 2155905279,
    green: 8388863,
    greenyellow: 2919182335,
    grey: 2155905279,
    honeydew: 4043305215,
    hotpink: 4285117695,
    indianred: 3445382399,
    indigo: 1258324735,
    ivory: 4294963455,
    khaki: 4041641215,
    lavender: 3873897215,
    lavenderblush: 4293981695,
    lawngreen: 2096890111,
    lemonchiffon: 4294626815,
    lightblue: 2916673279,
    lightcoral: 4034953471,
    lightcyan: 3774873599,
    lightgoldenrodyellow: 4210742015,
    lightgray: 3553874943,
    lightgreen: 2431553791,
    lightgrey: 3553874943,
    lightpink: 4290167295,
    lightsalmon: 4288707327,
    lightseagreen: 548580095,
    lightskyblue: 2278488831,
    lightslategray: 2005441023,
    lightslategrey: 2005441023,
    lightsteelblue: 2965692159,
    lightyellow: 4294959359,
    lime: 16711935,
    limegreen: 852308735,
    linen: 4210091775,
    magenta: 4278255615,
    maroon: 2147483903,
    mediumaquamarine: 1724754687,
    mediumblue: 52735,
    mediumorchid: 3126187007,
    mediumpurple: 2473647103,
    mediumseagreen: 1018393087,
    mediumslateblue: 2070474495,
    mediumspringgreen: 16423679,
    mediumturquoise: 1221709055,
    mediumvioletred: 3340076543,
    midnightblue: 421097727,
    mintcream: 4127193855,
    mistyrose: 4293190143,
    moccasin: 4293178879,
    navajowhite: 4292783615,
    navy: 33023,
    oldlace: 4260751103,
    olive: 2155872511,
    olivedrab: 1804477439,
    orange: 4289003775,
    orangered: 4282712319,
    orchid: 3664828159,
    palegoldenrod: 4008225535,
    palegreen: 2566625535,
    paleturquoise: 2951671551,
    palevioletred: 3681588223,
    papayawhip: 4293907967,
    peachpuff: 4292524543,
    peru: 3448061951,
    pink: 4290825215,
    plum: 3718307327,
    powderblue: 2967529215,
    purple: 2147516671,
    rebeccapurple: 1714657791,
    red: 4278190335,
    rosybrown: 3163525119,
    royalblue: 1097458175,
    saddlebrown: 2336560127,
    salmon: 4202722047,
    sandybrown: 4104413439,
    seagreen: 780883967,
    seashell: 4294307583,
    sienna: 2689740287,
    silver: 3233857791,
    skyblue: 2278484991,
    slateblue: 1784335871,
    slategray: 1887473919,
    slategrey: 1887473919,
    snow: 4294638335,
    springgreen: 16744447,
    steelblue: 1182971135,
    tan: 3535047935,
    teal: 8421631,
    thistle: 3636451583,
    tomato: 4284696575,
    turquoise: 1088475391,
    violet: 4001558271,
    wheat: 4125012991,
    white: 4294967295,
    whitesmoke: 4126537215,
    yellow: 4294902015,
    yellowgreen: 2597139199
  };
  var qa = `[-+]?\\d*\\.?\\d+`;
  var Ja = `${qa}%`;
  function Ya(...e) {
    return `\\(\\s*(${e.join(`)\\s*,\\s*(`)})\\s*\\)`;
  }
  var Xa = RegExp(`rgb${Ya(qa, qa, qa)}`);
  var Za = RegExp(`rgba${Ya(qa, qa, qa, qa)}`);
  var Qa = RegExp(`hsl${Ya(qa, Ja, Ja)}`);
  var $a = RegExp(`hsla${Ya(qa, Ja, Ja, qa)}`);
  var eo = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/;
  var to = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/;
  var no = /^#([0-9a-fA-F]{6})$/;
  var ro = /^#([0-9a-fA-F]{8})$/;
  function io(e) {
    let t;
    if (typeof e == `number`) {
      if (e >>> 0 === e && e >= 0 && e <= 4294967295) {
        return e;
      } else {
        return null;
      }
    } else if (t = no.exec(e)) {
      return parseInt(`${t[1]}ff`, 16) >>> 0;
    } else if (ja && ja[e] !== undefined) {
      return ja[e];
    } else if (t = Xa.exec(e)) {
      return (so(t[1]) << 24 | so(t[2]) << 16 | so(t[3]) << 8 | 255) >>> 0;
    } else if (t = Za.exec(e)) {
      return (so(t[1]) << 24 | so(t[2]) << 16 | so(t[3]) << 8 | lo(t[4])) >>> 0;
    } else if (t = eo.exec(e)) {
      return parseInt(`${t[1] + t[1] + t[2] + t[2] + t[3] + t[3]}ff`, 16) >>> 0;
    } else if (t = ro.exec(e)) {
      return parseInt(t[1], 16) >>> 0;
    } else if (t = to.exec(e)) {
      return parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0;
    } else if (t = Qa.exec(e)) {
      return (oo(co(t[1]), uo(t[2]), uo(t[3])) | 255) >>> 0;
    } else if (t = $a.exec(e)) {
      return (oo(co(t[1]), uo(t[2]), uo(t[3])) | lo(t[4])) >>> 0;
    } else {
      return null;
    }
  }
  function ao(e, t, n) {
    if (n < 0) {
      n += 1;
    }
    if (n > 1) {
      --n;
    }
    if (n < 1 / 6) {
      return e + (t - e) * 6 * n;
    } else if (n < 1 / 2) {
      return t;
    } else if (n < 2 / 3) {
      return e + (t - e) * (2 / 3 - n) * 6;
    } else {
      return e;
    }
  }
  function oo(e, t, n) {
    let r = n < 0.5 ? n * (1 + t) : n + t - n * t;
    let i = n * 2 - r;
    let a = ao(i, r, e + 1 / 3);
    let o = ao(i, r, e);
    let s = ao(i, r, e - 1 / 3);
    return Math.round(a * 255) << 24 | Math.round(o * 255) << 16 | Math.round(s * 255) << 8;
  }
  function so(e) {
    let t = parseInt(e, 10);
    if (t < 0) {
      return 0;
    } else if (t > 255) {
      return 255;
    } else {
      return t;
    }
  }
  function co(e) {
    return (parseFloat(e) % 360 + 360) % 360 / 360;
  }
  function lo(e) {
    let t = parseFloat(e);
    if (t < 0) {
      return 0;
    } else if (t > 1) {
      return 255;
    } else {
      return Math.round(t * 255);
    }
  }
  function uo(e) {
    let t = parseFloat(e);
    if (t < 0) {
      return 0;
    } else if (t > 100) {
      return 1;
    } else {
      return t / 100;
    }
  }
  function fo(e) {
    let t = io(e);
    if (t === null) {
      return e;
    } else {
      t ||= 0;
      return `rgba(${(t & -16777216) >>> 24}, ${(t & 16711680) >>> 16}, ${(t & 65280) >>> 8}, ${(t & 255) / 255})`;
    }
  }
  var po = (e, t, n) => {
    if (W.fun(e)) {
      return e;
    }
    if (W.arr(e)) {
      return po({
        range: e,
        output: t,
        extrapolate: n
      });
    }
    if (W.str(e.output[0])) {
      return ka(e);
    }
    let r = e;
    let i = r.output;
    let a = r.range || [0, 1];
    let o = r.extrapolateLeft || r.extrapolate || `extend`;
    let s = r.extrapolateRight || r.extrapolate || `extend`;
    let c = r.easing || (e => e);
    return e => {
      let t = ho(e, a);
      return mo(e, a[t], a[t + 1], i[t], i[t + 1], c, o, s, r.map);
    };
  };
  function mo(e, t, n, r, i, a, o, s, c) {
    let l = c ? c(e) : e;
    if (l < t) {
      if (o === `identity`) {
        return l;
      }
      if (o === `clamp`) {
        l = t;
      }
    }
    if (l > n) {
      if (s === `identity`) {
        return l;
      }
      if (s === `clamp`) {
        l = n;
      }
    }
    if (r === i) {
      return r;
    } else if (t === n) {
      if (e <= t) {
        return r;
      } else {
        return i;
      }
    } else {
      if (t === -Infinity) {
        l = -l;
      } else if (n === Infinity) {
        l -= t;
      } else {
        l = (l - t) / (n - t);
      }
      l = a(l);
      if (r === -Infinity) {
        l = -l;
      } else if (i === Infinity) {
        l += r;
      } else {
        l = l * (i - r) + r;
      }
      return l;
    }
  }
  function ho(e, t) {
    for (var n = 1; n < t.length - 1 && !(t[n] >= e); ++n);
    return n - 1;
  }
  var go = (e, t = `end`) => n => {
    n = t === `end` ? Math.min(n, 0.999) : Math.max(n, 0.001);
    let r = n * e;
    return Ga(0, 1, (t === `end` ? Math.floor(r) : Math.ceil(r)) / e);
  };
  var _o = 1.70158;
  var vo = _o * 1.525;
  var yo = _o + 1;
  var bo = Math.PI * 2 / 3;
  var xo = Math.PI * 2 / 4.5;
  var So = e => {
    let t = 7.5625;
    let n = 2.75;
    if (e < 1 / n) {
      return t * e * e;
    } else if (e < 2 / n) {
      return t * (e -= 1.5 / n) * e + 0.75;
    } else if (e < 2.5 / n) {
      return t * (e -= 2.25 / n) * e + 0.9375;
    } else {
      return t * (e -= 2.625 / n) * e + 0.984375;
    }
  };
  var Co = {
    linear: e => e,
    easeInQuad: e => e * e,
    easeOutQuad: e => 1 - (1 - e) * (1 - e),
    easeInOutQuad: e => e < 0.5 ? e * 2 * e : 1 - (e * -2 + 2) ** 2 / 2,
    easeInCubic: e => e * e * e,
    easeOutCubic: e => 1 - (1 - e) ** 3,
    easeInOutCubic: e => e < 0.5 ? e * 4 * e * e : 1 - (e * -2 + 2) ** 3 / 2,
    easeInQuart: e => e * e * e * e,
    easeOutQuart: e => 1 - (1 - e) ** 4,
    easeInOutQuart: e => e < 0.5 ? e * 8 * e * e * e : 1 - (e * -2 + 2) ** 4 / 2,
    easeInQuint: e => e * e * e * e * e,
    easeOutQuint: e => 1 - (1 - e) ** 5,
    easeInOutQuint: e => e < 0.5 ? e * 16 * e * e * e * e : 1 - (e * -2 + 2) ** 5 / 2,
    easeInSine: e => 1 - Math.cos(e * Math.PI / 2),
    easeOutSine: e => Math.sin(e * Math.PI / 2),
    easeInOutSine: e => -(Math.cos(Math.PI * e) - 1) / 2,
    easeInExpo: e => e === 0 ? 0 : 2 ** (e * 10 - 10),
    easeOutExpo: e => e === 1 ? 1 : 1 - 2 ** (e * -10),
    easeInOutExpo: e => e === 0 ? 0 : e === 1 ? 1 : e < 0.5 ? 2 ** (e * 20 - 10) / 2 : (2 - 2 ** (e * -20 + 10)) / 2,
    easeInCirc: e => 1 - Math.sqrt(1 - e ** 2),
    easeOutCirc: e => Math.sqrt(1 - (e - 1) ** 2),
    easeInOutCirc: e => e < 0.5 ? (1 - Math.sqrt(1 - (e * 2) ** 2)) / 2 : (Math.sqrt(1 - (e * -2 + 2) ** 2) + 1) / 2,
    easeInBack: e => yo * e * e * e - _o * e * e,
    easeOutBack: e => 1 + yo * (e - 1) ** 3 + _o * (e - 1) ** 2,
    easeInOutBack: e => e < 0.5 ? (e * 2) ** 2 * ((vo + 1) * 2 * e - vo) / 2 : ((e * 2 - 2) ** 2 * ((vo + 1) * (e * 2 - 2) + vo) + 2) / 2,
    easeInElastic: e => e === 0 ? 0 : e === 1 ? 1 : -(2 ** (e * 10 - 10)) * Math.sin((e * 10 - 10.75) * bo),
    easeOutElastic: e => e === 0 ? 0 : e === 1 ? 1 : 2 ** (e * -10) * Math.sin((e * 10 - 0.75) * bo) + 1,
    easeInOutElastic: e => e === 0 ? 0 : e === 1 ? 1 : e < 0.5 ? -(2 ** (e * 20 - 10) * Math.sin((e * 20 - 11.125) * xo)) / 2 : 2 ** (e * -20 + 10) * Math.sin((e * 20 - 11.125) * xo) / 2 + 1,
    easeInBounce: e => 1 - So(1 - e),
    easeOutBounce: So,
    easeInOutBounce: e => e < 0.5 ? (1 - So(1 - e * 2)) / 2 : (1 + So(e * 2 - 1)) / 2,
    steps: go
  };
  var wo = Symbol.for(`FluidValue.get`);
  var To = Symbol.for(`FluidValue.observers`);
  var Eo = e => !!e && !!e[wo];
  var Do = e => e && e[wo] ? e[wo]() : e;
  var Oo = e => e[To] || null;
  function ko(e, t) {
    if (e.eventObserved) {
      e.eventObserved(t);
    } else {
      e(t);
    }
  }
  function Ao(e, t) {
    let n = e[To];
    if (n) {
      n.forEach(e => {
        ko(e, t);
      });
    }
  }
  var jo = class {
    constructor(e) {
      if (!e && !(e = this.get)) {
        throw Error(`Unknown getter`);
      }
      Mo(this, e);
    }
  };
  var Mo = (e, t) => Fo(e, wo, t);
  function No(e, t) {
    if (e[wo]) {
      let n = e[To];
      if (!n) {
        Fo(e, To, n = new Set());
      }
      if (!n.has(t)) {
        n.add(t);
        if (e.observerAdded) {
          e.observerAdded(n.size, t);
        }
      }
    }
    return t;
  }
  function Po(e, t) {
    let n = e[To];
    if (n && n.has(t)) {
      let r = n.size - 1;
      if (r) {
        n.delete(t);
      } else {
        e[To] = null;
      }
      if (e.observerRemoved) {
        e.observerRemoved(r, t);
      }
    }
  }
  var Fo = (e, t, n) => Object.defineProperty(e, t, {
    value: n,
    writable: true,
    configurable: true
  });
  var Io = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g;
  var Lo = /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi;
  var Ro = RegExp(`(${Io.source})(%|[a-z]+)`, `i`);
  var zo = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi;
  var Bo = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/;
  var Vo = e => {
    let [t, n] = Ho(e);
    if (!t || Oa()) {
      return e;
    }
    let r = window.getComputedStyle(document.documentElement).getPropertyValue(t);
    if (r) {
      return r.trim();
    } else if (n && n.startsWith(`--`)) {
      return window.getComputedStyle(document.documentElement).getPropertyValue(n) || e;
    } else if (n && Bo.test(n)) {
      return Vo(n);
    } else {
      return n || e;
    }
  };
  var Ho = e => {
    let t = Bo.exec(e);
    if (!t) {
      return [,];
    }
    let [, n, r] = t;
    return [n, r];
  };
  var Uo;
  var Wo = (e, t, n, r, i) => `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(r)}, ${i})`;
  var Go = e => {
    Uo ||= ja ? RegExp(`(${Object.keys(ja).join(`|`)})(?!\\w)`, `g`) : /^\b$/;
    let t = e.output.map(e => Do(e).replace(Bo, Vo).replace(Lo, fo).replace(Uo, fo));
    let n = t.map(e => e.match(Io).map(Number));
    let r = n[0].map((e, t) => n.map(e => {
      if (!(t in e)) {
        throw Error(`The arity of each "output" value must be equal`);
      }
      return e[t];
    })).map(t => po({
      ...e,
      output: t
    }));
    return e => {
      let n = !Ro.test(t[0]) && t.find(e => Ro.test(e))?.replace(Io, ``);
      let i = 0;
      return t[0].replace(Io, () => `${r[i++](e)}${n || ``}`).replace(zo, Wo);
    };
  };
  var Ko = `react-spring: `;
  var qo = e => {
    let t = e;
    let n = false;
    if (typeof t != `function`) {
      throw TypeError(`${Ko}once requires a function parameter`);
    }
    return (...e) => {
      n ||= (t(...e), true);
    };
  };
  var Jo = qo(console.warn);
  function Yo() {
    Jo(`${Ko}The "interpolate" function is deprecated in v9 (use "to" instead)`);
  }
  var Xo = qo(console.warn);
  function Zo() {
    Xo(`${Ko}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`);
  }
  function Qo(e) {
    return W.str(e) && (e[0] == `#` || /\d/.test(e) || !Oa() && Bo.test(e) || e in (ja || {}));
  }
  var $o = Oa() ? v.useEffect : v.useLayoutEffect;
  var es = () => {
    let e = (0, v.useRef)(false);
    $o(() => {
      e.current = true;
      return () => {
        e.current = false;
      };
    }, []);
    return e;
  };
  function ts() {
    let e = (0, v.useState)()[1];
    let t = es();
    return () => {
      if (t.current) {
        e(Math.random());
      }
    };
  }
  var ns = e => (0, v.useEffect)(e, rs);
  var rs = [];
  function is(e) {
    let t = (0, v.useRef)(undefined);
    (0, v.useEffect)(() => {
      t.current = e;
    });
    return t.current;
  }
  var as = Symbol.for(`Animated:node`);
  var os = e => !!e && e[as] === e;
  var ss = e => e && e[as];
  var cs = (e, t) => xa(e, as, t);
  var ls = e => e && e[as] && e[as].getPayload();
  var us = class {
    constructor() {
      cs(this, this);
    }
    getPayload() {
      return this.payload || [];
    }
  };
  var ds = class e extends us {
    constructor(e) {
      super();
      this._value = e;
      this.done = true;
      this.durationProgress = 0;
      if (W.num(this._value)) {
        this.lastPosition = this._value;
      }
    }
    static create(t) {
      return new e(t);
    }
    getPayload() {
      return [this];
    }
    getValue() {
      return this._value;
    }
    setValue(e, t) {
      if (W.num(e)) {
        this.lastPosition = e;
        if (t) {
          e = Math.round(e / t) * t;
          if (this.done) {
            this.lastPosition = e;
          }
        }
      }
      if (this._value === e) {
        return false;
      } else {
        this._value = e;
        return true;
      }
    }
    reset() {
      let {
        done: e
      } = this;
      this.done = false;
      if (W.num(this._value)) {
        this.elapsedTime = 0;
        this.durationProgress = 0;
        this.lastPosition = this._value;
        if (e) {
          this.lastVelocity = null;
        }
        this.v0 = null;
      }
    }
  };
  var fs = class e extends ds {
    constructor(e) {
      super(0);
      this._string = null;
      this._toString = po({
        output: [e, e]
      });
    }
    static create(t) {
      return new e(t);
    }
    getValue() {
      return this._string ??= this._toString(this._value);
    }
    setValue(e) {
      if (W.str(e)) {
        if (e == this._string) {
          return false;
        }
        this._string = e;
        this._value = 1;
      } else if (super.setValue(e)) {
        this._string = null;
      } else {
        return false;
      }
      return true;
    }
    reset(e) {
      if (e) {
        this._toString = po({
          output: [this.getValue(), e]
        });
      }
      this._value = 0;
      super.reset();
    }
  };
  var ps = {
    dependencies: null
  };
  var ms = class extends us {
    constructor(e) {
      super();
      this.source = e;
      this.setValue(e);
    }
    getValue(e) {
      let t = {};
      wa(this.source, (n, r) => {
        if (os(n)) {
          t[r] = n.getValue(e);
        } else if (Eo(n)) {
          t[r] = Do(n);
        } else if (!e) {
          t[r] = n;
        }
      });
      return t;
    }
    setValue(e) {
      this.source = e;
      this.payload = this._makePayload(e);
    }
    reset() {
      if (this.payload) {
        Ca(this.payload, e => e.reset());
      }
    }
    _makePayload(e) {
      if (e) {
        let t = new Set();
        wa(e, this._addToPayload, t);
        return Array.from(t);
      }
    }
    _addToPayload(e) {
      if (ps.dependencies && Eo(e)) {
        ps.dependencies.add(e);
      }
      let t = ls(e);
      if (t) {
        Ca(t, e => this.add(e));
      }
    }
  };
  var hs = class e extends ms {
    constructor(e) {
      super(e);
    }
    static create(t) {
      return new e(t);
    }
    getValue() {
      return this.source.map(e => e.getValue());
    }
    setValue(e) {
      let t = this.getPayload();
      if (e.length == t.length) {
        return t.map((t, n) => t.setValue(e[n])).some(Boolean);
      } else {
        super.setValue(e.map(gs));
        return true;
      }
    }
  };
  function gs(e) {
    return (Qo(e) ? fs : ds).create(e);
  }
  function _s(e) {
    let t = ss(e);
    if (t) {
      return t.constructor;
    } else if (W.arr(e)) {
      return hs;
    } else if (Qo(e)) {
      return fs;
    } else {
      return ds;
    }
  }
  var vs = (e, t) => {
    let n = !W.fun(e) || e.prototype && e.prototype.isReactComponent;
    return (0, v.forwardRef)((r, i) => {
      let a = (0, v.useRef)(null);
      let o = n && (0, v.useCallback)(e => {
        a.current = xs(i, e);
      }, [i]);
      let [s, c] = bs(r, t);
      let l = ts();
      let u = () => {
        let e = a.current;
        if (!n || !!e) {
          if ((e ? t.applyAnimatedValues(e, s.getValue(true)) : false) === false) {
            l();
          }
        }
      };
      let d = new ys(u, c);
      let f = (0, v.useRef)(undefined);
      $o(() => {
        f.current = d;
        Ca(c, e => No(e, d));
        return () => {
          if (f.current) {
            Ca(f.current.deps, e => Po(e, f.current));
            $i.cancel(f.current.update);
          }
        };
      });
      (0, v.useEffect)(u, []);
      ns(() => () => {
        let e = f.current;
        Ca(e.deps, t => Po(t, e));
      });
      let p = t.getComponentProps(s.getValue());
      return v.createElement(e, {
        ...p,
        ref: o
      });
    });
  };
  var ys = class {
    constructor(e, t) {
      this.update = e;
      this.deps = t;
    }
    eventObserved(e) {
      if (e.type == `change`) {
        $i.write(this.update);
      }
    }
  };
  function bs(e, t) {
    let n = new Set();
    ps.dependencies = n;
    if (e.style) {
      e = {
        ...e,
        style: t.createAnimatedStyle(e.style)
      };
    }
    e = new ms(e);
    ps.dependencies = null;
    return [e, n];
  }
  function xs(e, t) {
    if (e) {
      if (W.fun(e)) {
        e(t);
      } else {
        e.current = t;
      }
    }
    return t;
  }
  var Ss = Symbol.for(`AnimatedComponent`);
  var Cs = (e, {
    applyAnimatedValues: t = () => false,
    createAnimatedStyle: n = e => new ms(e),
    getComponentProps: r = e => e
  } = {}) => {
    let i = {
      applyAnimatedValues: t,
      createAnimatedStyle: n,
      getComponentProps: r
    };
    let a = e => {
      let t = ws(e) || `Anonymous`;
      e = W.str(e) ? a[e] ||= vs(e, i) : e[Ss] ||= vs(e, i);
      e.displayName = `Animated(${t})`;
      return e;
    };
    wa(e, (t, n) => {
      if (W.arr(e)) {
        n = ws(t);
      }
      a[n] = a(t);
    });
    return {
      animated: a
    };
  };
  var ws = e => W.str(e) ? e : e && W.str(e.displayName) ? e.displayName : W.fun(e) && e.name || null;
  function Ts(e, ...t) {
    if (W.fun(e)) {
      return e(...t);
    } else {
      return e;
    }
  }
  var Es = (e, t) => e === true || !!t && !!e && !!(W.fun(e) ? e(t) : Ta(e).includes(t));
  var Ds = (e, t) => W.obj(e) ? t && e[t] : e;
  var Os = (e, t) => e.default === true ? e[t] : e.default ? e.default[t] : undefined;
  var ks = e => e;
  var As = (e, t = ks) => {
    let n = js;
    if (e.default && e.default !== true) {
      e = e.default;
      n = Object.keys(e);
    }
    let r = {};
    for (let i of n) {
      let n = t(e[i], i);
      if (!W.und(n)) {
        r[i] = n;
      }
    }
    return r;
  };
  var js = [`config`, `onProps`, `onStart`, `onChange`, `onPause`, `onResume`, `onRest`];
  var Ms = {
    config: 1,
    from: 1,
    to: 1,
    ref: 1,
    loop: 1,
    reset: 1,
    pause: 1,
    cancel: 1,
    reverse: 1,
    immediate: 1,
    default: 1,
    delay: 1,
    onProps: 1,
    onStart: 1,
    onChange: 1,
    onPause: 1,
    onResume: 1,
    onRest: 1,
    onResolve: 1,
    items: 1,
    trail: 1,
    sort: 1,
    expires: 1,
    initial: 1,
    enter: 1,
    update: 1,
    leave: 1,
    children: 1,
    onDestroyed: 1,
    keys: 1,
    callId: 1,
    parentId: 1
  };
  function Ns(e) {
    let t = {};
    let n = 0;
    wa(e, (e, r) => {
      if (!Ms[r]) {
        t[r] = e;
        n++;
      }
    });
    if (n) {
      return t;
    }
  }
  function Ps(e) {
    let t = Ns(e);
    if (t) {
      let n = {
        to: t
      };
      wa(e, (e, r) => r in t || (n[r] = e));
      return n;
    }
    return {
      ...e
    };
  }
  function Fs(e) {
    e = Do(e);
    if (W.arr(e)) {
      return e.map(Fs);
    } else if (Qo(e)) {
      return ya.createStringInterpolator({
        range: [0, 1],
        output: [e, e]
      })(1);
    } else {
      return e;
    }
  }
  function Is(e) {
    for (let t in e) {
      return true;
    }
    return false;
  }
  function Ls(e) {
    return W.fun(e) || W.arr(e) && W.obj(e[0]);
  }
  function Rs(e, t) {
    e.ref?.delete(e);
    t?.delete(e);
  }
  function zs(e, t) {
    if (t && e.ref !== t) {
      e.ref?.delete(e);
      t.add(e);
      e.ref = t;
    }
  }
  var Bs = {
    ...{
      default: {
        tension: 170,
        friction: 26
      },
      gentle: {
        tension: 120,
        friction: 14
      },
      wobbly: {
        tension: 180,
        friction: 12
      },
      stiff: {
        tension: 210,
        friction: 20
      },
      slow: {
        tension: 280,
        friction: 60
      },
      molasses: {
        tension: 280,
        friction: 120
      }
    }.default,
    mass: 1,
    damping: 1,
    easing: Co.linear,
    clamp: false
  };
  var Vs = class {
    constructor() {
      this.velocity = 0;
      Object.assign(this, Bs);
    }
  };
  function Hs(e, t, n) {
    if (n) {
      n = {
        ...n
      };
      Us(n, t);
      t = {
        ...n,
        ...t
      };
    }
    Us(e, t);
    Object.assign(e, t);
    for (let t in Bs) {
      e[t] ??= Bs[t];
    }
    let {
      frequency: r,
      damping: i
    } = e;
    let {
      mass: a
    } = e;
    if (!W.und(r)) {
      if (r < 0.01) {
        r = 0.01;
      }
      if (i < 0) {
        i = 0;
      }
      e.tension = (Math.PI * 2 / r) ** 2 * a;
      e.friction = Math.PI * 4 * i * a / r;
    }
    return e;
  }
  function Us(e, t) {
    if (!W.und(t.decay)) {
      e.duration = undefined;
    } else {
      let n = !W.und(t.tension) || !W.und(t.friction);
      if (n || !W.und(t.frequency) || !W.und(t.damping) || !W.und(t.mass)) {
        e.duration = undefined;
        e.decay = undefined;
      }
      if (n) {
        e.frequency = undefined;
      }
    }
  }
  var Ws = [];
  var Gs = class {
    constructor() {
      this.changed = false;
      this.values = Ws;
      this.toValues = null;
      this.fromValues = Ws;
      this.config = new Vs();
      this.immediate = false;
    }
  };
  function Ks(e, {
    key: t,
    props: n,
    defaultProps: r,
    state: i,
    actions: a
  }) {
    return new Promise((o, s) => {
      let c;
      let l;
      let u = Es(n.cancel ?? r?.cancel, t);
      if (u) {
        p();
      } else {
        if (!W.und(n.pause)) {
          i.paused = Es(n.pause, t);
        }
        let e = r?.pause;
        if (e !== true) {
          e = i.paused || Es(e, t);
        }
        c = Ts(n.delay || 0, t);
        if (e) {
          i.resumeQueue.add(f);
          a.pause();
        } else {
          a.resume();
          f();
        }
      }
      function d() {
        i.resumeQueue.add(f);
        i.timeouts.delete(l);
        l.cancel();
        c = l.time - $i.now();
      }
      function f() {
        if (c > 0 && !ya.skipAnimation) {
          i.delayed = true;
          l = $i.setTimeout(p, c);
          i.pauseQueue.add(d);
          i.timeouts.add(l);
        } else {
          p();
        }
      }
      function p() {
        i.delayed &&= false;
        i.pauseQueue.delete(d);
        i.timeouts.delete(l);
        if (e <= (i.cancelId || 0)) {
          u = true;
        }
        try {
          a.start({
            ...n,
            callId: e,
            cancel: u
          }, o);
        } catch (e) {
          s(e);
        }
      }
    });
  }
  var qs = (e, t) => t.length == 1 ? t[0] : t.some(e => e.cancelled) ? Xs(e.get()) : t.every(e => e.noop) ? Js(e.get()) : Ys(e.get(), t.every(e => e.finished));
  var Js = e => ({
    value: e,
    noop: true,
    finished: true,
    cancelled: false
  });
  var Ys = (e, t, n = false) => ({
    value: e,
    finished: t,
    cancelled: n
  });
  var Xs = e => ({
    value: e,
    cancelled: true,
    finished: false
  });
  function Zs(e, t, n, r) {
    let {
      callId: i,
      parentId: a,
      onRest: o
    } = t;
    let {
      asyncTo: s,
      promise: c
    } = n;
    if (!a && e === s && !t.reset) {
      return c;
    } else {
      return n.promise = (async () => {
        n.asyncId = i;
        n.asyncTo = e;
        let l = As(t, (e, t) => t === `onRest` ? undefined : e);
        let u;
        let d;
        let f = new Promise((e, t) => {
          u = e;
          return d = t;
        });
        let p = e => {
          let t = i <= (n.cancelId || 0) && Xs(r) || i !== n.asyncId && Ys(r, false);
          if (t) {
            e.result = t;
            d(e);
            throw e;
          }
        };
        let m = (e, t) => {
          let a = new $s();
          let o = new ec();
          return (async () => {
            if (ya.skipAnimation) {
              Qs(n);
              o.result = Ys(r, false);
              d(o);
              throw o;
            }
            p(a);
            let s = W.obj(e) ? {
              ...e
            } : {
              ...t,
              to: e
            };
            s.parentId = i;
            wa(l, (e, t) => {
              if (W.und(s[t])) {
                s[t] = e;
              }
            });
            let c = await r.start(s);
            p(a);
            if (n.paused) {
              await new Promise(e => {
                n.resumeQueue.add(e);
              });
            }
            return c;
          })();
        };
        let h;
        if (ya.skipAnimation) {
          Qs(n);
          return Ys(r, false);
        }
        try {
          let t;
          t = W.arr(e) ? (async e => {
            for (let t of e) {
              await m(t);
            }
          })(e) : Promise.resolve(e(m, r.stop.bind(r)));
          await Promise.all([t.then(u), f]);
          h = Ys(r.get(), true, false);
        } catch (e) {
          if (e instanceof $s) {
            h = e.result;
          } else if (e instanceof ec) {
            h = e.result;
          } else {
            throw e;
          }
        } finally {
          if (i == n.asyncId) {
            n.asyncId = a;
            n.asyncTo = a ? s : undefined;
            n.promise = a ? c : undefined;
          }
        }
        if (W.fun(o)) {
          $i.batchedUpdates(() => {
            o(h, r, r.item);
          });
        }
        return h;
      })();
    }
  }
  function Qs(e, t) {
    Ea(e.timeouts, e => e.cancel());
    e.pauseQueue.clear();
    e.resumeQueue.clear();
    e.asyncId = e.asyncTo = e.promise = undefined;
    if (t) {
      e.cancelId = t;
    }
  }
  var $s = class extends Error {
    constructor() {
      super("An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.");
    }
  };
  var ec = class extends Error {
    constructor() {
      super(`SkipAnimationSignal`);
    }
  };
  var tc = e => e instanceof rc;
  var nc = 1;
  var rc = class extends jo {
    constructor() {
      super(...arguments);
      this.id = nc++;
      this._priority = 0;
    }
    get priority() {
      return this._priority;
    }
    set priority(e) {
      if (this._priority != e) {
        this._priority = e;
        this._onPriorityChange(e);
      }
    }
    get() {
      let e = ss(this);
      return e && e.getValue();
    }
    to(...e) {
      return ya.to(this, e);
    }
    interpolate(...e) {
      Yo();
      return ya.to(this, e);
    }
    toJSON() {
      return this.get();
    }
    observerAdded(e) {
      if (e == 1) {
        this._attach();
      }
    }
    observerRemoved(e) {
      if (e == 0) {
        this._detach();
      }
    }
    _attach() {}
    _detach() {}
    _onChange(e, t = false) {
      Ao(this, {
        type: `change`,
        parent: this,
        value: e,
        idle: t
      });
    }
    _onPriorityChange(e) {
      if (!this.idle) {
        za.sort(this);
      }
      Ao(this, {
        type: `priority`,
        parent: this,
        priority: e
      });
    }
  };
  var ic = Symbol.for(`SpringPhase`);
  var ac = 1;
  var oc = 2;
  var sc = 4;
  var cc = e => (e[ic] & ac) > 0;
  var lc = e => (e[ic] & oc) > 0;
  var uc = e => (e[ic] & sc) > 0;
  var dc = (e, t) => t ? e[ic] |= oc | ac : e[ic] &= ~oc;
  var fc = (e, t) => t ? e[ic] |= sc : e[ic] &= ~sc;
  var pc = class extends rc {
    constructor(e, t) {
      super();
      this.animation = new Gs();
      this.defaultProps = {};
      this._state = {
        paused: false,
        delayed: false,
        pauseQueue: new Set(),
        resumeQueue: new Set(),
        timeouts: new Set()
      };
      this._pendingCalls = new Set();
      this._lastCallId = 0;
      this._lastToId = 0;
      this._memoizedDuration = 0;
      if (!W.und(e) || !W.und(t)) {
        let n = W.obj(e) ? {
          ...e
        } : {
          ...t,
          from: e
        };
        if (W.und(n.default)) {
          n.default = true;
        }
        this.start(n);
      }
    }
    get idle() {
      return !lc(this) && !this._state.asyncTo || uc(this);
    }
    get goal() {
      return Do(this.animation.to);
    }
    get velocity() {
      let e = ss(this);
      if (e instanceof ds) {
        return e.lastVelocity || 0;
      } else {
        return e.getPayload().map(e => e.lastVelocity || 0);
      }
    }
    get hasAnimated() {
      return cc(this);
    }
    get isAnimating() {
      return lc(this);
    }
    get isPaused() {
      return uc(this);
    }
    get isDelayed() {
      return this._state.delayed;
    }
    advance(e) {
      let t = true;
      let n = false;
      let r = this.animation;
      let {
        toValues: i
      } = r;
      let {
        config: a
      } = r;
      let o = ls(r.to);
      if (!o && Eo(r.to)) {
        i = Ta(Do(r.to));
      }
      r.values.forEach((s, c) => {
        if (s.done) {
          return;
        }
        let l = s.constructor == fs ? 1 : o ? o[c].lastPosition : i[c];
        let u = r.immediate;
        let d = l;
        if (!u) {
          d = s.lastPosition;
          if (a.tension <= 0) {
            s.done = true;
            return;
          }
          let t = s.elapsedTime += e;
          let n = r.fromValues[c];
          let i = s.v0 == null ? s.v0 = W.arr(a.velocity) ? a.velocity[c] : a.velocity : s.v0;
          let o;
          let f = a.precision || (n == l ? 0.005 : Math.min(1, Math.abs(l - n) * 0.001));
          if (!W.und(a.duration)) {
            let r = 1;
            if (a.duration > 0) {
              if (this._memoizedDuration !== a.duration) {
                this._memoizedDuration = a.duration;
                if (s.durationProgress > 0) {
                  s.elapsedTime = a.duration * s.durationProgress;
                  t = s.elapsedTime += e;
                }
              }
              r = (a.progress || 0) + t / this._memoizedDuration;
              r = r > 1 ? 1 : r < 0 ? 0 : r;
              s.durationProgress = r;
            }
            d = n + a.easing(r) * (l - n);
            o = (d - s.lastPosition) / e;
            u = r == 1;
          } else if (a.decay) {
            let e = a.decay === true ? 0.998 : a.decay;
            let r = Math.exp(-(1 - e) * t);
            d = n + i / (1 - e) * (1 - r);
            u = Math.abs(s.lastPosition - d) <= f;
            o = i * r;
          } else {
            o = s.lastVelocity == null ? i : s.lastVelocity;
            let t = a.restVelocity || f / 10;
            let r = a.clamp ? 0 : a.bounce;
            let c = !W.und(r);
            let p = n == l ? s.v0 > 0 : n < l;
            let m;
            let h = false;
            let g = Math.ceil(e / 1);
            for (let e = 0; e < g && (m = Math.abs(o) > t, !!m || !(u = Math.abs(l - d) <= f, u)); ++e) {
              if (c) {
                h = d == l || d > l == p;
                if (h) {
                  o = -o * r;
                  d = l;
                }
              }
              let e = (-a.tension * 0.000001 * (d - l) + -a.friction * 0.001 * o) / a.mass;
              o += e * 1;
              d += o * 1;
            }
          }
          s.lastVelocity = o;
          if (Number.isNaN(d)) {
            console.warn(`Got NaN while animating:`, this);
            u = true;
          }
        }
        if (o && !o[c].done) {
          u = false;
        }
        if (u) {
          s.done = true;
        } else {
          t = false;
        }
        if (s.setValue(d, a.round)) {
          n = true;
        }
      });
      let s = ss(this);
      let c = s.getValue();
      if (t) {
        let e = Do(r.to);
        if ((c !== e || n) && !a.decay) {
          s.setValue(e);
          this._onChange(e);
        } else if (n && a.decay) {
          this._onChange(c);
        }
        this._stop();
      } else if (n) {
        this._onChange(c);
      }
    }
    set(e) {
      $i.batchedUpdates(() => {
        this._stop();
        this._focus(e);
        this._set(e);
      });
      return this;
    }
    pause() {
      this._update({
        pause: true
      });
    }
    resume() {
      this._update({
        pause: false
      });
    }
    finish() {
      if (lc(this)) {
        let {
          to: e,
          config: t
        } = this.animation;
        $i.batchedUpdates(() => {
          this._onStart();
          if (!t.decay) {
            this._set(e, false);
          }
          this._stop();
        });
      }
      return this;
    }
    update(e) {
      (this.queue ||= []).push(e);
      return this;
    }
    start(e, t) {
      let n;
      if (W.und(e)) {
        n = this.queue || [];
        this.queue = [];
      } else {
        n = [W.obj(e) ? e : {
          ...t,
          to: e
        }];
      }
      return Promise.all(n.map(e => this._update(e))).then(e => qs(this, e));
    }
    stop(e) {
      let {
        to: t
      } = this.animation;
      this._focus(this.get());
      Qs(this._state, e && this._lastCallId);
      $i.batchedUpdates(() => this._stop(t, e));
      return this;
    }
    reset() {
      this._update({
        reset: true
      });
    }
    eventObserved(e) {
      if (e.type == `change`) {
        this._start();
      } else if (e.type == `priority`) {
        this.priority = e.priority + 1;
      }
    }
    _prepareNode(e) {
      let t = this.key || ``;
      let {
        to: n,
        from: r
      } = e;
      n = W.obj(n) ? n[t] : n;
      if (n == null || Ls(n)) {
        n = undefined;
      }
      r = W.obj(r) ? r[t] : r;
      r ??= undefined;
      let i = {
        to: n,
        from: r
      };
      if (!cc(this)) {
        if (e.reverse) {
          [n, r] = [r, n];
        }
        r = Do(r);
        if (W.und(r)) {
          if (!ss(this)) {
            this._set(n);
          }
        } else {
          this._set(r);
        }
      }
      return i;
    }
    _update({
      ...e
    }, t) {
      let {
        key: n,
        defaultProps: r
      } = this;
      if (e.default) {
        Object.assign(r, As(e, (e, t) => /^on/.test(t) ? Ds(e, n) : e));
      }
      bc(this, e, `onProps`);
      xc(this, `onProps`, e, this);
      let i = this._prepareNode(e);
      if (Object.isFrozen(this)) {
        throw Error("Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?");
      }
      let a = this._state;
      return Ks(++this._lastCallId, {
        key: n,
        props: e,
        defaultProps: r,
        state: a,
        actions: {
          pause: () => {
            if (!uc(this)) {
              fc(this, true);
              Da(a.pauseQueue);
              xc(this, `onPause`, Ys(this, mc(this, this.animation.to)), this);
            }
          },
          resume: () => {
            if (uc(this)) {
              fc(this, false);
              if (lc(this)) {
                this._resume();
              }
              Da(a.resumeQueue);
              xc(this, `onResume`, Ys(this, mc(this, this.animation.to)), this);
            }
          },
          start: this._merge.bind(this, i)
        }
      }).then(n => {
        if (e.loop && n.finished && (!t || !n.noop)) {
          let t = hc(e);
          if (t) {
            return this._update(t, true);
          }
        }
        return n;
      });
    }
    _merge(e, t, n) {
      if (t.cancel) {
        this.stop(true);
        return n(Xs(this));
      }
      let r = !W.und(e.to);
      let i = !W.und(e.from);
      if (r || i) {
        if (t.callId > this._lastToId) {
          this._lastToId = t.callId;
        } else {
          return n(Xs(this));
        }
      }
      let {
        key: a,
        defaultProps: o,
        animation: s
      } = this;
      let {
        to: c,
        from: l
      } = s;
      let {
        to: u = c,
        from: d = l
      } = e;
      if (i && !r && (!t.default || W.und(u))) {
        u = d;
      }
      if (t.reverse) {
        [u, d] = [d, u];
      }
      let f = !Sa(d, l);
      if (f) {
        s.from = d;
      }
      d = Do(d);
      let p = !Sa(u, c);
      if (p) {
        this._focus(u);
      }
      let m = Ls(t.to);
      let {
        config: h
      } = s;
      let {
        decay: g,
        velocity: _
      } = h;
      if (r || i) {
        h.velocity = 0;
      }
      if (t.config && !m) {
        Hs(h, Ts(t.config, a), t.config === o.config ? undefined : Ts(o.config, a));
      }
      let v = ss(this);
      if (!v || W.und(u)) {
        return n(Ys(this, true));
      }
      let y = W.und(t.reset) ? i && !t.default : !W.und(d) && Es(t.reset, a);
      let b = y ? d : this.get();
      let x = Fs(u);
      let S = W.num(x) || W.arr(x) || Qo(x);
      let C = !m && (!S || Es(o.immediate || t.immediate, a));
      if (p) {
        let e = _s(u);
        if (e !== v.constructor) {
          if (C) {
            v = this._set(x);
          } else {
            throw Error(`Cannot animate between ${v.constructor.name} and ${e.name}, as the "to" prop suggests`);
          }
        }
      }
      let w = v.constructor;
      let T = Eo(u);
      let E = false;
      if (!T) {
        let e = y || !cc(this) && f;
        if (p || e) {
          E = Sa(Fs(b), x);
          T = !E;
        }
        if (!Sa(s.immediate, C) && !C || !Sa(h.decay, g) || !Sa(h.velocity, _)) {
          T = true;
        }
      }
      if (E && lc(this)) {
        if (s.changed && !y) {
          T = true;
        } else if (!T) {
          this._stop(c);
        }
      }
      if (!m && ((T || Eo(c)) && (s.values = v.getPayload(), s.toValues = Eo(u) ? null : w == fs ? [1] : Ta(x)), s.immediate != C && (s.immediate = C, !C && !y && this._set(c)), T)) {
        let {
          onRest: e
        } = s;
        Ca(yc, e => bc(this, t, e));
        let r = Ys(this, mc(this, c));
        Da(this._pendingCalls, r);
        this._pendingCalls.add(n);
        if (s.changed) {
          $i.batchedUpdates(() => {
            s.changed = !y;
            e?.(r, this);
            if (y) {
              Ts(o.onRest, r);
            } else {
              s.onStart?.(r, this);
            }
          });
        }
      }
      if (y) {
        this._set(b);
      }
      if (m) {
        n(Zs(t.to, t, this._state, this));
      } else if (T) {
        this._start();
      } else if (lc(this) && !p) {
        this._pendingCalls.add(n);
      } else {
        n(Js(b));
      }
    }
    _focus(e) {
      let t = this.animation;
      if (e !== t.to) {
        if (Oo(this)) {
          this._detach();
        }
        t.to = e;
        if (Oo(this)) {
          this._attach();
        }
      }
    }
    _attach() {
      let e = 0;
      let {
        to: t
      } = this.animation;
      if (Eo(t)) {
        No(t, this);
        if (tc(t)) {
          e = t.priority + 1;
        }
      }
      this.priority = e;
    }
    _detach() {
      let {
        to: e
      } = this.animation;
      if (Eo(e)) {
        Po(e, this);
      }
    }
    _set(e, t = true) {
      let n = Do(e);
      if (!W.und(n)) {
        let e = ss(this);
        if (!e || !Sa(n, e.getValue())) {
          let r = _s(n);
          if (!e || e.constructor != r) {
            cs(this, r.create(n));
          } else {
            e.setValue(n);
          }
          if (e) {
            $i.batchedUpdates(() => {
              this._onChange(n, t);
            });
          }
        }
      }
      return ss(this);
    }
    _onStart() {
      let e = this.animation;
      if (!e.changed) {
        e.changed = true;
        xc(this, `onStart`, Ys(this, mc(this, e.to)), this);
      }
    }
    _onChange(e, t) {
      if (!t) {
        this._onStart();
        Ts(this.animation.onChange, e, this);
      }
      Ts(this.defaultProps.onChange, e, this);
      super._onChange(e, t);
    }
    _start() {
      let e = this.animation;
      ss(this).reset(Do(e.to));
      if (!e.immediate) {
        e.fromValues = e.values.map(e => e.lastPosition);
      }
      if (!lc(this)) {
        dc(this, true);
        if (!uc(this)) {
          this._resume();
        }
      }
    }
    _resume() {
      if (ya.skipAnimation) {
        this.finish();
      } else {
        za.start(this);
      }
    }
    _stop(e, t) {
      if (lc(this)) {
        dc(this, false);
        let n = this.animation;
        Ca(n.values, e => {
          e.done = true;
        });
        if (n.toValues) {
          n.onChange = n.onPause = n.onResume = undefined;
        }
        Ao(this, {
          type: `idle`,
          parent: this
        });
        let r = t ? Xs(this.get()) : Ys(this.get(), mc(this, e ?? n.to));
        Da(this._pendingCalls, r);
        if (n.changed) {
          n.changed = false;
          xc(this, `onRest`, r, this);
        }
      }
    }
  };
  function mc(e, t) {
    let n = Fs(t);
    return Sa(Fs(e.get()), n);
  }
  function hc(e, t = e.loop, n = e.to) {
    let r = Ts(t);
    if (r) {
      let i = r !== true && Ps(r);
      let a = (i || e).reverse;
      let o = !i || i.reset;
      return gc({
        ...e,
        loop: t,
        default: false,
        pause: undefined,
        to: !a || Ls(n) ? n : undefined,
        from: o ? e.from : undefined,
        reset: o,
        ...i
      });
    }
  }
  function gc(e) {
    let {
      to: t,
      from: n
    } = e = Ps(e);
    let r = new Set();
    if (W.obj(t)) {
      vc(t, r);
    }
    if (W.obj(n)) {
      vc(n, r);
    }
    e.keys = r.size ? Array.from(r) : null;
    return e;
  }
  function _c(e) {
    let t = gc(e);
    if (W.und(t.default)) {
      t.default = As(t);
    }
    return t;
  }
  function vc(e, t) {
    wa(e, (e, n) => e != null && t.add(n));
  }
  var yc = [`onStart`, `onRest`, `onChange`, `onPause`, `onResume`];
  function bc(e, t, n) {
    e.animation[n] = t[n] === Os(t, n) ? undefined : Ds(t[n], e.key);
  }
  function xc(e, t, ...n) {
    e.animation[t]?.(...n);
    e.defaultProps[t]?.(...n);
  }
  var Sc = [`onStart`, `onChange`, `onRest`];
  var Cc = 1;
  var wc = class {
    constructor(e, t) {
      this.id = Cc++;
      this.springs = {};
      this.queue = [];
      this._lastAsyncId = 0;
      this._active = new Set();
      this._changed = new Set();
      this._started = false;
      this._state = {
        paused: false,
        pauseQueue: new Set(),
        resumeQueue: new Set(),
        timeouts: new Set()
      };
      this._events = {
        onStart: new Map(),
        onChange: new Map(),
        onRest: new Map()
      };
      this._onFrame = this._onFrame.bind(this);
      if (t) {
        this._flush = t;
      }
      if (e) {
        this.start({
          default: true,
          ...e
        });
      }
    }
    get idle() {
      return !this._state.asyncTo && Object.values(this.springs).every(e => e.idle && !e.isDelayed && !e.isPaused);
    }
    get item() {
      return this._item;
    }
    set item(e) {
      this._item = e;
    }
    get() {
      let e = {};
      this.each((t, n) => e[n] = t.get());
      return e;
    }
    set(e) {
      for (let t in e) {
        let n = e[t];
        if (!W.und(n)) {
          this.springs[t].set(n);
        }
      }
    }
    update(e) {
      if (e) {
        this.queue.push(gc(e));
      }
      return this;
    }
    start(e) {
      let {
        queue: t
      } = this;
      if (e) {
        t = Ta(e).map(gc);
      } else {
        this.queue = [];
      }
      if (this._flush) {
        return this._flush(this, t);
      } else {
        jc(this, t);
        return Tc(this, t);
      }
    }
    stop(e, t) {
      if (e !== !!e) {
        t = e;
      }
      if (t) {
        let n = this.springs;
        Ca(Ta(t), t => n[t].stop(!!e));
      } else {
        Qs(this._state, this._lastAsyncId);
        this.each(t => t.stop(!!e));
      }
      return this;
    }
    pause(e) {
      if (W.und(e)) {
        this.start({
          pause: true
        });
      } else {
        let t = this.springs;
        Ca(Ta(e), e => t[e].pause());
      }
      return this;
    }
    resume(e) {
      if (W.und(e)) {
        this.start({
          pause: false
        });
      } else {
        let t = this.springs;
        Ca(Ta(e), e => t[e].resume());
      }
      return this;
    }
    each(e) {
      wa(this.springs, e);
    }
    _onFrame() {
      let {
        onStart: e,
        onChange: t,
        onRest: n
      } = this._events;
      let r = this._active.size > 0;
      let i = this._changed.size > 0;
      if (r && !this._started || i && !this._started) {
        this._started = true;
        Ea(e, ([e, t]) => {
          t.value = this.get();
          e(t, this, this._item);
        });
      }
      let a = !r && this._started;
      let o = i || a && n.size ? this.get() : null;
      if (i && t.size) {
        Ea(t, ([e, t]) => {
          t.value = o;
          e(t, this, this._item);
        });
      }
      if (a) {
        this._started = false;
        Ea(n, ([e, t]) => {
          t.value = o;
          e(t, this, this._item);
        });
      }
    }
    eventObserved(e) {
      if (e.type == `change`) {
        this._changed.add(e.parent);
        if (!e.idle) {
          this._active.add(e.parent);
        }
      } else if (e.type == `idle`) {
        this._active.delete(e.parent);
      } else {
        return;
      }
      $i.onFrame(this._onFrame);
    }
  };
  function Tc(e, t) {
    return Promise.all(t.map(t => Ec(e, t))).then(t => qs(e, t));
  }
  async function Ec(e, t, n) {
    let {
      keys: r,
      to: i,
      from: a,
      loop: o,
      onRest: s,
      onResolve: c
    } = t;
    let l = W.obj(t.default) && t.default;
    if (o) {
      t.loop = false;
    }
    if (i === false) {
      t.to = null;
    }
    if (a === false) {
      t.from = null;
    }
    let u = W.arr(i) || W.fun(i) ? i : undefined;
    if (u) {
      t.to = undefined;
      t.onRest = undefined;
      if (l) {
        l.onRest = undefined;
      }
    } else {
      Ca(Sc, n => {
        let r = t[n];
        if (W.fun(r)) {
          let i = e._events[n];
          t[n] = ({
            finished: e,
            cancelled: t
          }) => {
            let n = i.get(r);
            if (n) {
              if (!e) {
                n.finished = false;
              }
              if (t) {
                n.cancelled = true;
              }
            } else {
              i.set(r, {
                value: null,
                finished: e || false,
                cancelled: t || false
              });
            }
          };
          if (l) {
            l[n] = t[n];
          }
        }
      });
    }
    let d = e._state;
    if (t.pause === !d.paused) {
      d.paused = t.pause;
      Da(t.pause ? d.pauseQueue : d.resumeQueue);
    } else if (d.paused) {
      t.pause = true;
    }
    let f = (r || Object.keys(e.springs)).map(n => e.springs[n].start(t));
    let p = t.cancel === true || Os(t, `cancel`) === true;
    if (u || p && d.asyncId) {
      f.push(Ks(++e._lastAsyncId, {
        props: t,
        state: d,
        actions: {
          pause: ba,
          resume: ba,
          start(t, n) {
            if (p) {
              Qs(d, e._lastAsyncId);
              n(Xs(e));
            } else {
              t.onRest = s;
              n(Zs(u, t, d, e));
            }
          }
        }
      }));
    }
    if (d.paused) {
      await new Promise(e => {
        d.resumeQueue.add(e);
      });
    }
    let m = qs(e, await Promise.all(f));
    if (o && m.finished && (!n || !m.noop)) {
      let n = hc(t, o, i);
      if (n) {
        jc(e, [n]);
        return Ec(e, n, true);
      }
    }
    if (c) {
      $i.batchedUpdates(() => c(m, e, e.item));
    }
    return m;
  }
  function Dc(e, t) {
    let n = {
      ...e.springs
    };
    if (t) {
      Ca(Ta(t), e => {
        if (W.und(e.keys)) {
          e = gc(e);
        }
        if (!W.obj(e.to)) {
          e = {
            ...e,
            to: undefined
          };
        }
        Ac(n, e, e => kc(e));
      });
    }
    Oc(e, n);
    return n;
  }
  function Oc(e, t) {
    wa(t, (t, n) => {
      if (!e.springs[n]) {
        e.springs[n] = t;
        No(t, e);
      }
    });
  }
  function kc(e, t) {
    let n = new pc();
    n.key = e;
    if (t) {
      No(n, t);
    }
    return n;
  }
  function Ac(e, t, n) {
    if (t.keys) {
      Ca(t.keys, r => {
        (e[r] ||= n(r))._prepareNode(t);
      });
    }
  }
  function jc(e, t) {
    Ca(t, t => {
      Ac(e.springs, t, t => kc(t, e));
    });
  }
  var Mc = v.createContext({
    pause: false,
    immediate: false
  });
  var Nc = () => {
    let e = [];
    let t = function (t) {
      Zo();
      let r = [];
      Ca(e, (e, i) => {
        if (W.und(t)) {
          r.push(e.start());
        } else {
          let a = n(t, e, i);
          if (a) {
            r.push(e.start(a));
          }
        }
      });
      return r;
    };
    t.current = e;
    t.add = function (t) {
      if (!e.includes(t)) {
        e.push(t);
      }
    };
    t.delete = function (t) {
      let n = e.indexOf(t);
      if (~n) {
        e.splice(n, 1);
      }
    };
    t.pause = function () {
      Ca(e, e => e.pause(...arguments));
      return this;
    };
    t.resume = function () {
      Ca(e, e => e.resume(...arguments));
      return this;
    };
    t.set = function (t) {
      Ca(e, (e, n) => {
        let r = W.fun(t) ? t(n, e) : t;
        if (r) {
          e.set(r);
        }
      });
    };
    t.start = function (t) {
      let n = [];
      Ca(e, (e, r) => {
        if (W.und(t)) {
          n.push(e.start());
        } else {
          let i = this._getProps(t, e, r);
          if (i) {
            n.push(e.start(i));
          }
        }
      });
      return n;
    };
    t.stop = function () {
      Ca(e, e => e.stop(...arguments));
      return this;
    };
    t.update = function (t) {
      Ca(e, (e, n) => e.update(this._getProps(t, e, n)));
      return this;
    };
    let n = function (e, t, n) {
      if (W.fun(e)) {
        return e(n, t);
      } else {
        return e;
      }
    };
    t._getProps = n;
    return t;
  };
  function Pc(e, t, n) {
    let r = W.fun(t) && t;
    if (r && !n) {
      n = [];
    }
    let i = (0, v.useMemo)(() => r || arguments.length == 3 ? Nc() : undefined, []);
    let a = (0, v.useRef)(0);
    let o = ts();
    let s = (0, v.useMemo)(() => ({
      ctrls: [],
      queue: [],
      flush(e, t) {
        let n = Dc(e, t);
        if (a.current > 0 && !s.queue.length && !Object.keys(n).some(t => !e.springs[t])) {
          return Tc(e, t);
        } else {
          return new Promise(r => {
            Oc(e, n);
            s.queue.push(() => {
              r(Tc(e, t));
            });
            o();
          });
        }
      }
    }), []);
    let c = (0, v.useRef)([...s.ctrls]);
    let l = (0, v.useRef)([]);
    let u = is(e) || 0;
    (0, v.useMemo)(() => {
      Ca(c.current.slice(e, u), e => {
        Rs(e, i);
        e.stop(true);
      });
      c.current.length = e;
      d(u, e);
    }, [e]);
    (0, v.useMemo)(() => {
      d(0, Math.min(u, e));
    }, n);
    function d(e, n) {
      for (let i = e; i < n; i++) {
        let e = c.current[i] ||= new wc(null, s.flush);
        let n = r ? r(i, e) : t[i];
        if (n) {
          l.current[i] = _c(n);
        }
      }
    }
    let f = c.current.map((e, t) => Dc(e, l.current[t]));
    let p = (0, v.useContext)(Mc);
    let m = p !== is(p) && Is(p);
    $o(() => {
      a.current++;
      s.ctrls = c.current;
      let {
        queue: e
      } = s;
      if (e.length) {
        s.queue = [];
        Ca(e, e => e());
      }
      Ca(c.current, (e, t) => {
        i?.add(e);
        if (m) {
          e.start({
            default: p
          });
        }
        let n = l.current[t];
        if (n) {
          zs(e, n.ref);
          if (e.ref) {
            e.queue.push(n);
          } else {
            e.start(n);
          }
        }
      });
    });
    ns(() => () => {
      Ca(s.ctrls, e => e.stop(true));
    });
    let h = f.map(e => ({
      ...e
    }));
    if (i) {
      return [h, i];
    } else {
      return h;
    }
  }
  function Fc(e, t) {
    let n = W.fun(e);
    let [[r], i] = Pc(1, n ? e : [e], n ? t || [] : t);
    if (n || arguments.length == 2) {
      return [r, i];
    } else {
      return r;
    }
  }
  var Ic = class extends rc {
    constructor(e, t) {
      super();
      this.source = e;
      this.idle = true;
      this._active = new Set();
      this.calc = po(...t);
      let n = this._get();
      let r = _s(n);
      cs(this, r.create(n));
    }
    advance(e) {
      let t = this._get();
      if (!Sa(t, this.get())) {
        ss(this).setValue(t);
        this._onChange(t, this.idle);
      }
      if (!this.idle && Rc(this._active)) {
        zc(this);
      }
    }
    _get() {
      let e = W.arr(this.source) ? this.source.map(Do) : Ta(Do(this.source));
      return this.calc(...e);
    }
    _start() {
      if (this.idle && !Rc(this._active)) {
        this.idle = false;
        Ca(ls(this), e => {
          e.done = false;
        });
        if (ya.skipAnimation) {
          $i.batchedUpdates(() => this.advance());
          zc(this);
        } else {
          za.start(this);
        }
      }
    }
    _attach() {
      let e = 1;
      Ca(Ta(this.source), t => {
        if (Eo(t)) {
          No(t, this);
        }
        if (tc(t)) {
          if (!t.idle) {
            this._active.add(t);
          }
          e = Math.max(e, t.priority + 1);
        }
      });
      this.priority = e;
      this._start();
    }
    _detach() {
      Ca(Ta(this.source), e => {
        if (Eo(e)) {
          Po(e, this);
        }
      });
      this._active.clear();
      zc(this);
    }
    eventObserved(e) {
      if (e.type == `change`) {
        if (e.idle) {
          this.advance();
        } else {
          this._active.add(e.parent);
          this._start();
        }
      } else if (e.type == `idle`) {
        this._active.delete(e.parent);
      } else if (e.type == `priority`) {
        this.priority = Ta(this.source).reduce((e, t) => Math.max(e, (tc(t) ? t.priority : 0) + 1), 0);
      }
    }
  };
  function Lc(e) {
    return e.idle !== false;
  }
  function Rc(e) {
    return !e.size || Array.from(e).every(Lc);
  }
  function zc(e) {
    if (!e.idle) {
      e.idle = true;
      Ca(ls(e), e => {
        e.done = true;
      });
      Ao(e, {
        type: `idle`,
        parent: e
      });
    }
  }
  var Bc = (e, ...t) => new Ic(e, t);
  ya.assign({
    createStringInterpolator: Go,
    to: (e, t) => new Ic(e, t)
  });
  za.advance;
  var Vc = /^--/;
  function Hc(e, t) {
    if (t == null || typeof t == `boolean` || t === ``) {
      return ``;
    } else if (typeof t == `number` && t !== 0 && !Vc.test(e) && (!Gc.hasOwnProperty(e) || !Gc[e])) {
      return `${t}px`;
    } else {
      return `${t}`.trim();
    }
  }
  var Uc = {};
  function Wc(e, t) {
    if (!e.nodeType || !e.setAttribute) {
      return false;
    }
    let n = e.nodeName === `filter` || e.parentNode && e.parentNode.nodeName === `filter`;
    let {
      className: r,
      style: i,
      children: a,
      scrollTop: o,
      scrollLeft: s,
      viewBox: c,
      ...l
    } = t;
    let u = Object.values(l);
    let d = Object.keys(l).map(t => n || e.hasAttribute(t) ? t : Uc[t] ||= t.replace(/([A-Z])/g, e => `-${e.toLowerCase()}`));
    if (a !== undefined) {
      e.textContent = a;
    }
    for (let t in i) {
      if (i.hasOwnProperty(t)) {
        let n = Hc(t, i[t]);
        if (Vc.test(t)) {
          e.style.setProperty(t, n);
        } else {
          e.style[t] = n;
        }
      }
    }
    d.forEach((t, n) => {
      e.setAttribute(t, u[n]);
    });
    if (r !== undefined) {
      e.className = r;
    }
    if (o !== undefined) {
      e.scrollTop = o;
    }
    if (s !== undefined) {
      e.scrollLeft = s;
    }
    if (c !== undefined) {
      e.setAttribute(`viewBox`, c);
    }
  }
  var Gc = {
    animationIterationCount: true,
    borderImageOutset: true,
    borderImageSlice: true,
    borderImageWidth: true,
    boxFlex: true,
    boxFlexGroup: true,
    boxOrdinalGroup: true,
    columnCount: true,
    columns: true,
    flex: true,
    flexGrow: true,
    flexPositive: true,
    flexShrink: true,
    flexNegative: true,
    flexOrder: true,
    gridRow: true,
    gridRowEnd: true,
    gridRowSpan: true,
    gridRowStart: true,
    gridColumn: true,
    gridColumnEnd: true,
    gridColumnSpan: true,
    gridColumnStart: true,
    fontWeight: true,
    lineClamp: true,
    lineHeight: true,
    opacity: true,
    order: true,
    orphans: true,
    tabSize: true,
    widows: true,
    zIndex: true,
    zoom: true,
    fillOpacity: true,
    floodOpacity: true,
    stopOpacity: true,
    strokeDasharray: true,
    strokeDashoffset: true,
    strokeMiterlimit: true,
    strokeOpacity: true,
    strokeWidth: true
  };
  var Kc = (e, t) => e + t.charAt(0).toUpperCase() + t.substring(1);
  var qc = [`Webkit`, `Ms`, `Moz`, `O`];
  Gc = Object.keys(Gc).reduce((e, t) => {
    qc.forEach(n => e[Kc(n, t)] = e[t]);
    return e;
  }, Gc);
  var Jc = /^(matrix|translate|scale|rotate|skew)/;
  var Yc = /^(translate)/;
  var Xc = /^(rotate|skew)/;
  var Zc = (e, t) => W.num(e) && e !== 0 ? e + t : e;
  var Qc = (e, t) => W.arr(e) ? e.every(e => Qc(e, t)) : W.num(e) ? e === t : parseFloat(e) === t;
  var $c = class extends ms {
    constructor({
      x: e,
      y: t,
      z: n,
      ...r
    }) {
      let i = [];
      let a = [];
      if (e || t || n) {
        i.push([e || 0, t || 0, n || 0]);
        a.push(e => [`translate3d(${e.map(e => Zc(e, `px`)).join(`,`)})`, Qc(e, 0)]);
      }
      wa(r, (e, t) => {
        if (t === `transform`) {
          i.push([e || ``]);
          a.push(e => [e, e === ``]);
        } else if (Jc.test(t)) {
          delete r[t];
          if (W.und(e)) {
            return;
          }
          let n = Yc.test(t) ? `px` : Xc.test(t) ? `deg` : ``;
          i.push(Ta(e));
          a.push(t === `rotate3d` ? ([e, t, r, i]) => [`rotate3d(${e},${t},${r},${Zc(i, n)})`, Qc(i, 0)] : e => [`${t}(${e.map(e => Zc(e, n)).join(`,`)})`, Qc(e, +!!t.startsWith(`scale`))]);
        }
      });
      if (i.length) {
        r.transform = new el(i, a);
      }
      super(r);
    }
  };
  var el = class extends jo {
    constructor(e, t) {
      super();
      this.inputs = e;
      this.transforms = t;
      this._value = null;
    }
    get() {
      return this._value ||= this._get();
    }
    _get() {
      let e = ``;
      let t = true;
      Ca(this.inputs, (n, r) => {
        let i = Do(n[0]);
        let [a, o] = this.transforms[r](W.arr(i) ? i : n.map(Do));
        e += ` ${a}`;
        t &&= o;
      });
      if (t) {
        return `none`;
      } else {
        return e;
      }
    }
    observerAdded(e) {
      if (e == 1) {
        Ca(this.inputs, e => Ca(e, e => Eo(e) && No(e, this)));
      }
    }
    observerRemoved(e) {
      if (e == 0) {
        Ca(this.inputs, e => Ca(e, e => Eo(e) && Po(e, this)));
      }
    }
    eventObserved(e) {
      if (e.type == `change`) {
        this._value = null;
      }
      Ao(this, e);
    }
  };
  var tl = `a.abbr.address.area.article.aside.audio.b.base.bdi.bdo.big.blockquote.body.br.button.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.keygen.label.legend.li.link.main.map.mark.menu.menuitem.meta.meter.nav.noscript.object.ol.optgroup.option.output.p.param.picture.pre.progress.q.rp.rt.ruby.s.samp.script.section.select.small.source.span.strong.style.sub.summary.sup.table.tbody.td.textarea.tfoot.th.thead.time.title.tr.track.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.foreignObject.g.image.line.linearGradient.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.text.tspan`.split(`.`);
  ya.assign({
    batchedUpdates: y.unstable_batchedUpdates,
    createStringInterpolator: Go,
    colors: Ka
  });
  var nl = Cs(tl, {
    applyAnimatedValues: Wc,
    createAnimatedStyle: e => new $c(e),
    getComponentProps: ({
      scrollTop: e,
      scrollLeft: t,
      ...n
    }) => n
  }).animated;
  function rl(e, t, n) {
    return Math.max(t, Math.min(e, n));
  }
  var il = {
    toVector(e, t) {
      if (e === undefined) {
        e = t;
      }
      if (Array.isArray(e)) {
        return e;
      } else {
        return [e, e];
      }
    },
    add(e, t) {
      return [e[0] + t[0], e[1] + t[1]];
    },
    sub(e, t) {
      return [e[0] - t[0], e[1] - t[1]];
    },
    addTo(e, t) {
      e[0] += t[0];
      e[1] += t[1];
    },
    subTo(e, t) {
      e[0] -= t[0];
      e[1] -= t[1];
    }
  };
  function al(e, t, n) {
    if (t === 0 || Math.abs(t) === Infinity) {
      return e ** (n * 5);
    } else {
      return e * t * n / (t + n * e);
    }
  }
  function ol(e, t, n, r = 0.15) {
    if (r === 0) {
      return rl(e, t, n);
    } else if (e < t) {
      return -al(t - e, n - t, r) + t;
    } else if (e > n) {
      return +al(e - n, n - t, r) + n;
    } else {
      return e;
    }
  }
  function sl(e, [t, n], [r, i]) {
    let [[a, o], [s, c]] = e;
    return [ol(t, a, o, r), ol(n, s, c, i)];
  }
  function cl(e, t) {
    if (typeof e != `object` || !e) {
      return e;
    }
    var n = e[Symbol.toPrimitive];
    if (n !== undefined) {
      var r = n.call(e, t || `default`);
      if (typeof r != `object`) {
        return r;
      }
      throw TypeError(`@@toPrimitive must return a primitive value.`);
    }
    return (t === `string` ? String : Number)(e);
  }
  function ll(e) {
    var t = cl(e, `string`);
    if (typeof t == `symbol`) {
      return t;
    } else {
      return String(t);
    }
  }
  function ul(e, t, n) {
    t = ll(t);
    if (t in e) {
      Object.defineProperty(e, t, {
        value: n,
        enumerable: true,
        configurable: true,
        writable: true
      });
    } else {
      e[t] = n;
    }
    return e;
  }
  function dl(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var r = Object.getOwnPropertySymbols(e);
      if (t) {
        r = r.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        });
      }
      n.push.apply(n, r);
    }
    return n;
  }
  function fl(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t] == null ? {} : arguments[t];
      if (t % 2) {
        dl(Object(n), true).forEach(function (t) {
          ul(e, t, n[t]);
        });
      } else if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
      } else {
        dl(Object(n)).forEach(function (t) {
          Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
        });
      }
    }
    return e;
  }
  var pl = {
    pointer: {
      start: `down`,
      change: `move`,
      end: `up`
    },
    mouse: {
      start: `down`,
      change: `move`,
      end: `up`
    },
    touch: {
      start: `start`,
      change: `move`,
      end: `end`
    },
    gesture: {
      start: `start`,
      change: `change`,
      end: `end`
    }
  };
  function ml(e) {
    if (e) {
      return e[0].toUpperCase() + e.slice(1);
    } else {
      return ``;
    }
  }
  var hl = [`enter`, `leave`];
  function gl(e = false, t) {
    return e && !hl.includes(t);
  }
  function _l(e, t = ``, n = false) {
    let r = pl[e];
    let i = r && r[t] || t;
    return `on${ml(e)}${ml(i)}${gl(n, i) ? `Capture` : ``}`;
  }
  var vl = [`gotpointercapture`, `lostpointercapture`];
  function yl(e) {
    let t = e.substring(2).toLowerCase();
    let n = !!~t.indexOf(`passive`);
    if (n) {
      t = t.replace(`passive`, ``);
    }
    let r = vl.includes(t) ? `capturecapture` : `capture`;
    let i = !!~t.indexOf(r);
    if (i) {
      t = t.replace(`capture`, ``);
    }
    return {
      device: t,
      capture: i,
      passive: n
    };
  }
  function bl(e, t = ``) {
    let n = pl[e];
    return e + (n && n[t] || t);
  }
  function xl(e) {
    return `touches` in e;
  }
  function Sl(e) {
    if (xl(e)) {
      return `touch`;
    } else if (`pointerType` in e) {
      return e.pointerType;
    } else {
      return `mouse`;
    }
  }
  function Cl(e) {
    return Array.from(e.touches).filter(t => {
      var n;
      var r;
      return t.target === e.currentTarget || ((n = e.currentTarget) == null || (r = n.contains) == null ? undefined : r.call(n, t.target));
    });
  }
  function wl(e) {
    if (e.type === `touchend` || e.type === `touchcancel`) {
      return e.changedTouches;
    } else {
      return e.targetTouches;
    }
  }
  function Tl(e) {
    if (xl(e)) {
      return wl(e)[0];
    } else {
      return e;
    }
  }
  function El(e) {
    return Cl(e).map(e => e.identifier);
  }
  function Dl(e) {
    let t = Tl(e);
    if (xl(e)) {
      return t.identifier;
    } else {
      return t.pointerId;
    }
  }
  function Ol(e) {
    let t = Tl(e);
    return [t.clientX, t.clientY];
  }
  function kl(e) {
    let t = {};
    if (`buttons` in e) {
      t.buttons = e.buttons;
    }
    if (`shiftKey` in e) {
      let {
        shiftKey: n,
        altKey: r,
        metaKey: i,
        ctrlKey: a
      } = e;
      Object.assign(t, {
        shiftKey: n,
        altKey: r,
        metaKey: i,
        ctrlKey: a
      });
    }
    return t;
  }
  function Al(e, ...t) {
    if (typeof e == `function`) {
      return e(...t);
    } else {
      return e;
    }
  }
  function jl() {}
  function Ml(...e) {
    if (e.length === 0) {
      return jl;
    } else if (e.length === 1) {
      return e[0];
    } else {
      return function () {
        let t;
        for (let n of e) {
          t = n.apply(this, arguments) || t;
        }
        return t;
      };
    }
  }
  function Nl(e, t) {
    return Object.assign({}, t, e || {});
  }
  var Pl = 32;
  var Fl = class {
    constructor(e, t, n) {
      this.ctrl = e;
      this.args = t;
      this.key = n;
      if (!this.state) {
        this.state = {};
        this.computeValues([0, 0]);
        this.computeInitial();
        if (this.init) {
          this.init();
        }
        this.reset();
      }
    }
    get state() {
      return this.ctrl.state[this.key];
    }
    set state(e) {
      this.ctrl.state[this.key] = e;
    }
    get shared() {
      return this.ctrl.state.shared;
    }
    get eventStore() {
      return this.ctrl.gestureEventStores[this.key];
    }
    get timeoutStore() {
      return this.ctrl.gestureTimeoutStores[this.key];
    }
    get config() {
      return this.ctrl.config[this.key];
    }
    get sharedConfig() {
      return this.ctrl.config.shared;
    }
    get handler() {
      return this.ctrl.handlers[this.key];
    }
    reset() {
      let {
        state: e,
        shared: t,
        ingKey: n,
        args: r
      } = this;
      t[n] = e._active = e.active = e._blocked = e._force = false;
      e._step = [false, false];
      e.intentional = false;
      e._movement = [0, 0];
      e._distance = [0, 0];
      e._direction = [0, 0];
      e._delta = [0, 0];
      e._bounds = [[-Infinity, Infinity], [-Infinity, Infinity]];
      e.args = r;
      e.axis = undefined;
      e.memo = undefined;
      e.elapsedTime = e.timeDelta = 0;
      e.direction = [0, 0];
      e.distance = [0, 0];
      e.overflow = [0, 0];
      e._movementBound = [false, false];
      e.velocity = [0, 0];
      e.movement = [0, 0];
      e.delta = [0, 0];
      e.timeStamp = 0;
    }
    start(e) {
      let t = this.state;
      let n = this.config;
      if (!t._active) {
        this.reset();
        this.computeInitial();
        t._active = true;
        t.target = e.target;
        t.currentTarget = e.currentTarget;
        t.lastOffset = n.from ? Al(n.from, t) : t.offset;
        t.offset = t.lastOffset;
        t.startTime = t.timeStamp = e.timeStamp;
      }
    }
    computeValues(e) {
      let t = this.state;
      t._values = e;
      t.values = this.config.transform(e);
    }
    computeInitial() {
      let e = this.state;
      e._initial = e._values;
      e.initial = e.values;
    }
    compute(e) {
      let {
        state: t,
        config: n,
        shared: r
      } = this;
      t.args = this.args;
      let i = 0;
      if (e) {
        t.event = e;
        if (n.preventDefault && e.cancelable) {
          t.event.preventDefault();
        }
        t.type = e.type;
        r.touches = this.ctrl.pointerIds.size || this.ctrl.touchIds.size;
        r.locked = !!document.pointerLockElement;
        Object.assign(r, kl(e));
        r.down = r.pressed = r.buttons % 2 == 1 || r.touches > 0;
        i = e.timeStamp - t.timeStamp;
        t.timeStamp = e.timeStamp;
        t.elapsedTime = t.timeStamp - t.startTime;
      }
      if (t._active) {
        let e = t._delta.map(Math.abs);
        il.addTo(t._distance, e);
      }
      if (this.axisIntent) {
        this.axisIntent(e);
      }
      let [a, o] = t._movement;
      let [s, c] = n.threshold;
      let {
        _step: l,
        values: u
      } = t;
      if (n.hasCustomTransform) {
        if (l[0] === false) {
          l[0] = Math.abs(a) >= s && u[0];
        }
        if (l[1] === false) {
          l[1] = Math.abs(o) >= c && u[1];
        }
      } else {
        if (l[0] === false) {
          l[0] = Math.abs(a) >= s && Math.sign(a) * s;
        }
        if (l[1] === false) {
          l[1] = Math.abs(o) >= c && Math.sign(o) * c;
        }
      }
      t.intentional = l[0] !== false || l[1] !== false;
      if (!t.intentional) {
        return;
      }
      let d = [0, 0];
      if (n.hasCustomTransform) {
        let [e, t] = u;
        d[0] = l[0] === false ? 0 : e - l[0];
        d[1] = l[1] === false ? 0 : t - l[1];
      } else {
        d[0] = l[0] === false ? 0 : a - l[0];
        d[1] = l[1] === false ? 0 : o - l[1];
      }
      if (this.restrictToAxis && !t._blocked) {
        this.restrictToAxis(d);
      }
      let f = t.offset;
      let p = t._active && !t._blocked || t.active;
      if (p) {
        t.first = t._active && !t.active;
        t.last = !t._active && t.active;
        t.active = r[this.ingKey] = t._active;
        if (e) {
          if (t.first) {
            if (`bounds` in n) {
              t._bounds = Al(n.bounds, t);
            }
            if (this.setup) {
              this.setup();
            }
          }
          t.movement = d;
          this.computeOffset();
        }
      }
      let [m, h] = t.offset;
      let [[g, _], [v, y]] = t._bounds;
      t.overflow = [m < g ? -1 : +(m > _), h < v ? -1 : +(h > y)];
      t._movementBound[0] = t.overflow[0] ? t._movementBound[0] === false ? t._movement[0] : t._movementBound[0] : false;
      t._movementBound[1] = t.overflow[1] ? t._movementBound[1] === false ? t._movement[1] : t._movementBound[1] : false;
      let b = t._active && n.rubberband || [0, 0];
      t.offset = sl(t._bounds, t.offset, b);
      t.delta = il.sub(t.offset, f);
      this.computeMovement();
      if (p && (!t.last || i > Pl)) {
        t.delta = il.sub(t.offset, f);
        let e = t.delta.map(Math.abs);
        il.addTo(t.distance, e);
        t.direction = t.delta.map(Math.sign);
        t._direction = t._delta.map(Math.sign);
        if (!t.first && i > 0) {
          t.velocity = [e[0] / i, e[1] / i];
          t.timeDelta = i;
        }
      }
    }
    emit() {
      let e = this.state;
      let t = this.shared;
      let n = this.config;
      if (!e._active) {
        this.clean();
      }
      if ((e._blocked || !e.intentional) && !e._force && !n.triggerAllEvents) {
        return;
      }
      let r = this.handler(fl(fl(fl({}, t), e), {}, {
        [this.aliasKey]: e.values
      }));
      if (r !== undefined) {
        e.memo = r;
      }
    }
    clean() {
      this.eventStore.clean();
      this.timeoutStore.clean();
    }
  };
  function Il([e, t], n) {
    let r = Math.abs(e);
    let i = Math.abs(t);
    if (r > i && r > n) {
      return `x`;
    }
    if (i > r && i > n) {
      return `y`;
    }
  }
  var Ll = class extends Fl {
    constructor(...e) {
      super(...e);
      ul(this, `aliasKey`, `xy`);
    }
    reset() {
      super.reset();
      this.state.axis = undefined;
    }
    init() {
      this.state.offset = [0, 0];
      this.state.lastOffset = [0, 0];
    }
    computeOffset() {
      this.state.offset = il.add(this.state.lastOffset, this.state.movement);
    }
    computeMovement() {
      this.state.movement = il.sub(this.state.offset, this.state.lastOffset);
    }
    axisIntent(e) {
      let t = this.state;
      let n = this.config;
      if (!t.axis && e) {
        let r = typeof n.axisThreshold == `object` ? n.axisThreshold[Sl(e)] : n.axisThreshold;
        t.axis = Il(t._movement, r);
      }
      t._blocked = (n.lockDirection || !!n.axis) && !t.axis || !!n.axis && n.axis !== t.axis;
    }
    restrictToAxis(e) {
      if (this.config.axis || this.config.lockDirection) {
        switch (this.state.axis) {
          case `x`:
            e[1] = 0;
            break;
          case `y`:
            e[0] = 0;
            break;
        }
      }
    }
  };
  var Rl = e => e;
  var zl = 0.15;
  var Bl = {
    enabled(e = true) {
      return e;
    },
    eventOptions(e, t, n) {
      return fl(fl({}, n.shared.eventOptions), e);
    },
    preventDefault(e = false) {
      return e;
    },
    triggerAllEvents(e = false) {
      return e;
    },
    rubberband(e = 0) {
      switch (e) {
        case true:
          return [zl, zl];
        case false:
          return [0, 0];
        default:
          return il.toVector(e);
      }
    },
    from(e) {
      if (typeof e == `function`) {
        return e;
      }
      if (e != null) {
        return il.toVector(e);
      }
    },
    transform(e, t, n) {
      let r = e || n.shared.transform;
      this.hasCustomTransform = !!r;
      return r || Rl;
    },
    threshold(e) {
      return il.toVector(e, 0);
    }
  };
  var Vl = 0;
  var Hl = fl(fl({}, Bl), {}, {
    axis(e, t, {
      axis: n
    }) {
      this.lockDirection = n === `lock`;
      if (!this.lockDirection) {
        return n;
      }
    },
    axisThreshold(e = Vl) {
      return e;
    },
    bounds(e = {}) {
      if (typeof e == `function`) {
        return t => Hl.bounds(e(t));
      }
      if (`current` in e) {
        return () => e.current;
      }
      if (typeof HTMLElement == `function` && e instanceof HTMLElement) {
        return e;
      }
      let {
        left: t = -Infinity,
        right: n = Infinity,
        top: r = -Infinity,
        bottom: i = Infinity
      } = e;
      return [[t, n], [r, i]];
    }
  });
  var Ul = {
    ArrowRight: (e, t = 1) => [e * t, 0],
    ArrowLeft: (e, t = 1) => [e * -1 * t, 0],
    ArrowUp: (e, t = 1) => [0, e * -1 * t],
    ArrowDown: (e, t = 1) => [0, e * t]
  };
  var Wl = class extends Ll {
    constructor(...e) {
      super(...e);
      ul(this, `ingKey`, `dragging`);
    }
    reset() {
      super.reset();
      let e = this.state;
      e._pointerId = undefined;
      e._pointerActive = false;
      e._keyboardActive = false;
      e._preventScroll = false;
      e._delayed = false;
      e.swipe = [0, 0];
      e.tap = false;
      e.canceled = false;
      e.cancel = this.cancel.bind(this);
    }
    setup() {
      let e = this.state;
      if (e._bounds instanceof HTMLElement) {
        let t = e._bounds.getBoundingClientRect();
        let n = e.currentTarget.getBoundingClientRect();
        let r = {
          left: t.left - n.left + e.offset[0],
          right: t.right - n.right + e.offset[0],
          top: t.top - n.top + e.offset[1],
          bottom: t.bottom - n.bottom + e.offset[1]
        };
        e._bounds = Hl.bounds(r);
      }
    }
    cancel() {
      let e = this.state;
      if (!e.canceled) {
        e.canceled = true;
        e._active = false;
        setTimeout(() => {
          this.compute();
          this.emit();
        }, 0);
      }
    }
    setActive() {
      this.state._active = this.state._pointerActive || this.state._keyboardActive;
    }
    clean() {
      this.pointerClean();
      this.state._pointerActive = false;
      this.state._keyboardActive = false;
      super.clean();
    }
    pointerDown(e) {
      let t = this.config;
      let n = this.state;
      if (e.buttons != null && (Array.isArray(t.pointerButtons) ? !t.pointerButtons.includes(e.buttons) : t.pointerButtons !== -1 && t.pointerButtons !== e.buttons)) {
        return;
      }
      let r = this.ctrl.setEventIds(e);
      if (t.pointerCapture) {
        e.target.setPointerCapture(e.pointerId);
      }
      if (!r || !(r.size > 1) || !n._pointerActive) {
        this.start(e);
        this.setupPointer(e);
        n._pointerId = Dl(e);
        n._pointerActive = true;
        this.computeValues(Ol(e));
        this.computeInitial();
        if (t.preventScrollAxis && Sl(e) !== `mouse`) {
          n._active = false;
          this.setupScrollPrevention(e);
        } else if (t.delay > 0) {
          this.setupDelayTrigger(e);
          if (t.triggerAllEvents) {
            this.compute(e);
            this.emit();
          }
        } else {
          this.startPointerDrag(e);
        }
      }
    }
    startPointerDrag(e) {
      let t = this.state;
      t._active = true;
      t._preventScroll = true;
      t._delayed = false;
      this.compute(e);
      this.emit();
    }
    pointerMove(e) {
      let t = this.state;
      let n = this.config;
      if (!t._pointerActive) {
        return;
      }
      let r = Dl(e);
      if (t._pointerId !== undefined && r !== t._pointerId) {
        return;
      }
      let i = Ol(e);
      if (document.pointerLockElement === e.target) {
        t._delta = [e.movementX, e.movementY];
      } else {
        t._delta = il.sub(i, t._values);
        this.computeValues(i);
      }
      il.addTo(t._movement, t._delta);
      this.compute(e);
      if (t._delayed && t.intentional) {
        this.timeoutStore.remove(`dragDelay`);
        t.active = false;
        this.startPointerDrag(e);
        return;
      }
      if (n.preventScrollAxis && !t._preventScroll) {
        if (t.axis) {
          if (t.axis === n.preventScrollAxis || n.preventScrollAxis === `xy`) {
            t._active = false;
            this.clean();
            return;
          } else {
            this.timeoutStore.remove(`startPointerDrag`);
            this.startPointerDrag(e);
            return;
          }
        } else {
          return;
        }
      }
      this.emit();
    }
    pointerUp(e) {
      this.ctrl.setEventIds(e);
      try {
        if (this.config.pointerCapture && e.target.hasPointerCapture(e.pointerId)) {
          e.target.releasePointerCapture(e.pointerId);
        }
      } catch {}
      let t = this.state;
      let n = this.config;
      if (!t._active || !t._pointerActive) {
        return;
      }
      let r = Dl(e);
      if (t._pointerId !== undefined && r !== t._pointerId) {
        return;
      }
      this.state._pointerActive = false;
      this.setActive();
      this.compute(e);
      let [i, a] = t._distance;
      t.tap = i <= n.tapsThreshold && a <= n.tapsThreshold;
      if (t.tap && n.filterTaps) {
        t._force = true;
      } else {
        let [e, r] = t._delta;
        let [i, a] = t._movement;
        let [o, s] = n.swipe.velocity;
        let [c, l] = n.swipe.distance;
        let u = n.swipe.duration;
        if (t.elapsedTime < u) {
          let n = Math.abs(e / t.timeDelta);
          let u = Math.abs(r / t.timeDelta);
          if (n > o && Math.abs(i) > c) {
            t.swipe[0] = Math.sign(e);
          }
          if (u > s && Math.abs(a) > l) {
            t.swipe[1] = Math.sign(r);
          }
        }
      }
      this.emit();
    }
    pointerClick(e) {
      if (!this.state.tap && e.detail > 0) {
        e.preventDefault();
        e.stopPropagation();
      }
    }
    setupPointer(e) {
      let t = this.config;
      let n = t.device;
      if (t.pointerLock) {
        e.currentTarget.requestPointerLock();
      }
      if (!t.pointerCapture) {
        this.eventStore.add(this.sharedConfig.window, n, `change`, this.pointerMove.bind(this));
        this.eventStore.add(this.sharedConfig.window, n, `end`, this.pointerUp.bind(this));
        this.eventStore.add(this.sharedConfig.window, n, `cancel`, this.pointerUp.bind(this));
      }
    }
    pointerClean() {
      if (this.config.pointerLock && document.pointerLockElement === this.state.currentTarget) {
        document.exitPointerLock();
      }
    }
    preventScroll(e) {
      if (this.state._preventScroll && e.cancelable) {
        e.preventDefault();
      }
    }
    setupScrollPrevention(e) {
      this.state._preventScroll = false;
      Gl(e);
      let t = this.eventStore.add(this.sharedConfig.window, `touch`, `change`, this.preventScroll.bind(this), {
        passive: false
      });
      this.eventStore.add(this.sharedConfig.window, `touch`, `end`, t);
      this.eventStore.add(this.sharedConfig.window, `touch`, `cancel`, t);
      this.timeoutStore.add(`startPointerDrag`, this.startPointerDrag.bind(this), this.config.preventScrollDelay, e);
    }
    setupDelayTrigger(e) {
      this.state._delayed = true;
      this.timeoutStore.add(`dragDelay`, () => {
        this.state._step = [0, 0];
        this.startPointerDrag(e);
      }, this.config.delay);
    }
    keyDown(e) {
      let t = Ul[e.key];
      if (t) {
        let n = this.state;
        let r = e.shiftKey ? 10 : e.altKey ? 0.1 : 1;
        this.start(e);
        n._delta = t(this.config.keyboardDisplacement, r);
        n._keyboardActive = true;
        il.addTo(n._movement, n._delta);
        this.compute(e);
        this.emit();
      }
    }
    keyUp(e) {
      if (e.key in Ul) {
        this.state._keyboardActive = false;
        this.setActive();
        this.compute(e);
        this.emit();
      }
    }
    bind(e) {
      let t = this.config.device;
      e(t, `start`, this.pointerDown.bind(this));
      if (this.config.pointerCapture) {
        e(t, `change`, this.pointerMove.bind(this));
        e(t, `end`, this.pointerUp.bind(this));
        e(t, `cancel`, this.pointerUp.bind(this));
        e(`lostPointerCapture`, ``, this.pointerUp.bind(this));
      }
      if (this.config.keys) {
        e(`key`, `down`, this.keyDown.bind(this));
        e(`key`, `up`, this.keyUp.bind(this));
      }
      if (this.config.filterTaps) {
        e(`click`, ``, this.pointerClick.bind(this), {
          capture: true,
          passive: false
        });
      }
    }
  };
  function Gl(e) {
    if (`persist` in e && typeof e.persist == `function`) {
      e.persist();
    }
  }
  var Kl = typeof window < `u` && window.document && window.document.createElement;
  function ql() {
    return Kl && `ontouchstart` in window;
  }
  function Jl() {
    return ql() || Kl && window.navigator.maxTouchPoints > 1;
  }
  function Yl() {
    return Kl && `onpointerdown` in window;
  }
  function Xl() {
    return Kl && `exitPointerLock` in window.document;
  }
  function Zl() {
    try {
      return `constructor` in GestureEvent;
    } catch {
      return false;
    }
  }
  var Ql = {
    isBrowser: Kl,
    gesture: Zl(),
    touch: ql(),
    touchscreen: Jl(),
    pointer: Yl(),
    pointerLock: Xl()
  };
  var $l = 250;
  var eu = 180;
  var tu = 0.5;
  var nu = 50;
  var ru = 250;
  var iu = 10;
  var au = {
    mouse: 0,
    touch: 0,
    pen: 8
  };
  var ou = fl(fl({}, Hl), {}, {
    device(e, t, {
      pointer: {
        touch: n = false,
        lock: r = false,
        mouse: i = false
      } = {}
    }) {
      this.pointerLock = r && Ql.pointerLock;
      if (Ql.touch && n) {
        return `touch`;
      } else if (this.pointerLock) {
        return `mouse`;
      } else if (Ql.pointer && !i) {
        return `pointer`;
      } else if (Ql.touch) {
        return `touch`;
      } else {
        return `mouse`;
      }
    },
    preventScrollAxis(e, t, {
      preventScroll: n
    }) {
      this.preventScrollDelay = typeof n == `number` ? n : n || n === undefined && e ? $l : undefined;
      if (!!Ql.touchscreen && n !== false) {
        return e || (n === undefined ? undefined : `y`);
      }
    },
    pointerCapture(e, t, {
      pointer: {
        capture: n = true,
        buttons: r = 1,
        keys: i = true
      } = {}
    }) {
      this.pointerButtons = r;
      this.keys = i;
      return !this.pointerLock && this.device === `pointer` && n;
    },
    threshold(e, t, {
      filterTaps: n = false,
      tapsThreshold: r = 3,
      axis: i = undefined
    }) {
      let a = il.toVector(e, n ? r : +!!i);
      this.filterTaps = n;
      this.tapsThreshold = r;
      return a;
    },
    swipe({
      velocity: e = tu,
      distance: t = nu,
      duration: n = ru
    } = {}) {
      return {
        velocity: this.transform(il.toVector(e)),
        distance: this.transform(il.toVector(t)),
        duration: n
      };
    },
    delay(e = 0) {
      switch (e) {
        case true:
          return eu;
        case false:
          return 0;
        default:
          return e;
      }
    },
    axisThreshold(e) {
      if (e) {
        return fl(fl({}, au), e);
      } else {
        return au;
      }
    },
    keyboardDisplacement(e = iu) {
      return e;
    }
  });
  fl(fl({}, Bl), {}, {
    device(e, t, {
      shared: n,
      pointer: {
        touch: r = false
      } = {}
    }) {
      if (n.target && !Ql.touch && Ql.gesture) {
        return `gesture`;
      }
      if (Ql.touch && r) {
        return `touch`;
      }
      if (Ql.touchscreen) {
        if (Ql.pointer) {
          return `pointer`;
        }
        if (Ql.touch) {
          return `touch`;
        }
      }
    },
    bounds(e, t, {
      scaleBounds: n = {},
      angleBounds: r = {}
    }) {
      let i = e => {
        let t = Nl(Al(n, e), {
          min: -Infinity,
          max: Infinity
        });
        return [t.min, t.max];
      };
      let a = e => {
        let t = Nl(Al(r, e), {
          min: -Infinity,
          max: Infinity
        });
        return [t.min, t.max];
      };
      if (typeof n != `function` && typeof r != `function`) {
        return [i(), a()];
      } else {
        return e => [i(e), a(e)];
      }
    },
    threshold(e, t, n) {
      this.lockDirection = n.axis === `lock`;
      return il.toVector(e, this.lockDirection ? [0.1, 3] : 0);
    },
    modifierKey(e) {
      if (e === undefined) {
        return `ctrlKey`;
      } else {
        return e;
      }
    },
    pinchOnWheel(e = true) {
      return e;
    }
  });
  fl(fl({}, Hl), {}, {
    mouseOnly: (e = true) => e
  });
  fl(fl({}, Hl), {}, {
    mouseOnly: (e = true) => e
  });
  var su = new Map();
  var cu = new Map();
  function lu(e) {
    su.set(e.key, e.engine);
    cu.set(e.key, e.resolver);
  }
  var uu = {
    key: `drag`,
    engine: Wl,
    resolver: ou
  };
  function du(e, t) {
    if (e == null) {
      return {};
    }
    var n = {};
    var r = Object.keys(e);
    var i;
    var a;
    for (a = 0; a < r.length; a++) {
      i = r[a];
      if (!(t.indexOf(i) >= 0)) {
        n[i] = e[i];
      }
    }
    return n;
  }
  function fu(e, t) {
    if (e == null) {
      return {};
    }
    var n = du(e, t);
    var r;
    var i;
    if (Object.getOwnPropertySymbols) {
      var a = Object.getOwnPropertySymbols(e);
      for (i = 0; i < a.length; i++) {
        r = a[i];
        if (!(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
    return n;
  }
  var pu = {
    target(e) {
      if (e) {
        return () => `current` in e ? e.current : e;
      }
    },
    enabled(e = true) {
      return e;
    },
    window(e = Ql.isBrowser ? window : undefined) {
      return e;
    },
    eventOptions({
      passive: e = true,
      capture: t = false
    } = {}) {
      return {
        passive: e,
        capture: t
      };
    },
    transform(e) {
      return e;
    }
  };
  var mu = [`target`, `eventOptions`, `window`, `enabled`, `transform`];
  function hu(e = {}, t) {
    let n = {};
    for (let [r, i] of Object.entries(t)) {
      switch (typeof i) {
        case `function`:
          n[r] = i.call(n, e[r], r, e);
          break;
        case `object`:
          n[r] = hu(e[r], i);
          break;
        case `boolean`:
          if (i) {
            n[r] = e[r];
          }
          break;
      }
    }
    return n;
  }
  function gu(e, t, n = {}) {
    let r = e;
    let {
      target: i,
      eventOptions: a,
      window: o,
      enabled: s,
      transform: c
    } = r;
    let l = fu(r, mu);
    n.shared = hu({
      target: i,
      eventOptions: a,
      window: o,
      enabled: s,
      transform: c
    }, pu);
    if (t) {
      let e = cu.get(t);
      n[t] = hu(fl({
        shared: n.shared
      }, l), e);
    } else {
      for (let e in l) {
        let t = cu.get(e);
        if (t) {
          n[e] = hu(fl({
            shared: n.shared
          }, l[e]), t);
        }
      }
    }
    return n;
  }
  var _u = class {
    constructor(e, t) {
      ul(this, `_listeners`, new Set());
      this._ctrl = e;
      this._gestureKey = t;
    }
    add(e, t, n, r, i) {
      let a = this._listeners;
      let o = bl(t, n);
      let s = fl(fl({}, this._gestureKey ? this._ctrl.config[this._gestureKey].eventOptions : {}), i);
      e.addEventListener(o, r, s);
      let c = () => {
        e.removeEventListener(o, r, s);
        a.delete(c);
      };
      a.add(c);
      return c;
    }
    clean() {
      this._listeners.forEach(e => e());
      this._listeners.clear();
    }
  };
  var vu = class {
    constructor() {
      ul(this, `_timeouts`, new Map());
    }
    add(e, t, n = 140, ...r) {
      this.remove(e);
      this._timeouts.set(e, window.setTimeout(t, n, ...r));
    }
    remove(e) {
      let t = this._timeouts.get(e);
      if (t) {
        window.clearTimeout(t);
      }
    }
    clean() {
      this._timeouts.forEach(e => void window.clearTimeout(e));
      this._timeouts.clear();
    }
  };
  var yu = class {
    constructor(e) {
      ul(this, `gestures`, new Set());
      ul(this, `_targetEventStore`, new _u(this));
      ul(this, `gestureEventStores`, {});
      ul(this, `gestureTimeoutStores`, {});
      ul(this, `handlers`, {});
      ul(this, `config`, {});
      ul(this, `pointerIds`, new Set());
      ul(this, `touchIds`, new Set());
      ul(this, `state`, {
        shared: {
          shiftKey: false,
          metaKey: false,
          ctrlKey: false,
          altKey: false
        }
      });
      xu(this, e);
    }
    setEventIds(e) {
      if (xl(e)) {
        this.touchIds = new Set(El(e));
        return this.touchIds;
      }
      if (`pointerId` in e) {
        if (e.type === `pointerup` || e.type === `pointercancel`) {
          this.pointerIds.delete(e.pointerId);
        } else if (e.type === `pointerdown`) {
          this.pointerIds.add(e.pointerId);
        }
        return this.pointerIds;
      }
    }
    applyHandlers(e, t) {
      this.handlers = e;
      this.nativeHandlers = t;
    }
    applyConfig(e, t) {
      this.config = gu(e, t, this.config);
    }
    clean() {
      this._targetEventStore.clean();
      for (let e of this.gestures) {
        this.gestureEventStores[e].clean();
        this.gestureTimeoutStores[e].clean();
      }
    }
    effect() {
      if (this.config.shared.target) {
        this.bind();
      }
      return () => this._targetEventStore.clean();
    }
    bind(...e) {
      let t = this.config.shared;
      let n = {};
      let r;
      if (!t.target || !(r = t.target(), !r)) {
        if (t.enabled) {
          for (let t of this.gestures) {
            let i = this.config[t];
            let a = Su(n, i.eventOptions, !!r);
            if (i.enabled) {
              new (su.get(t))(this, e, t).bind(a);
            }
          }
          let i = Su(n, t.eventOptions, !!r);
          for (let t in this.nativeHandlers) {
            i(t, ``, n => this.nativeHandlers[t](fl(fl({}, this.state.shared), {}, {
              event: n,
              args: e
            })), undefined, true);
          }
        }
        for (let e in n) {
          n[e] = Ml(...n[e]);
        }
        if (!r) {
          return n;
        }
        for (let e in n) {
          let {
            device: t,
            capture: i,
            passive: a
          } = yl(e);
          this._targetEventStore.add(r, t, ``, n[e], {
            capture: i,
            passive: a
          });
        }
      }
    }
  };
  function bu(e, t) {
    e.gestures.add(t);
    e.gestureEventStores[t] = new _u(e, t);
    e.gestureTimeoutStores[t] = new vu();
  }
  function xu(e, t) {
    if (t.drag) {
      bu(e, `drag`);
    }
    if (t.wheel) {
      bu(e, `wheel`);
    }
    if (t.scroll) {
      bu(e, `scroll`);
    }
    if (t.move) {
      bu(e, `move`);
    }
    if (t.pinch) {
      bu(e, `pinch`);
    }
    if (t.hover) {
      bu(e, `hover`);
    }
  }
  var Su = (e, t, n) => (r, i, a, o = {}, s = false) => {
    let c = o.capture ?? t.capture;
    let l = o.passive ?? t.passive;
    let u = s ? r : _l(r, i, c);
    if (n && l) {
      u += `Passive`;
    }
    e[u] = e[u] || [];
    e[u].push(a);
  };
  function Cu(e, t = {}, n, r) {
    let i = v.useMemo(() => new yu(e), []);
    i.applyHandlers(e, r);
    i.applyConfig(t, n);
    v.useEffect(i.effect.bind(i));
    v.useEffect(() => i.clean.bind(i), []);
    if (t.target === undefined) {
      return i.bind.bind(i);
    }
  }
  function wu(e, t) {
    lu(uu);
    return Cu({
      drag: e
    }, t || {}, `drag`);
  }
  function Tu(e) {
    return function () {
      return e;
    };
  }
  var Eu = Math.PI;
  var Du = Eu * 2;
  var Ou = 0.000001;
  var ku = Du - Ou;
  function Au(e) {
    this._ += e[0];
    for (let t = 1, n = e.length; t < n; ++t) {
      this._ += arguments[t] + e[t];
    }
  }
  function ju(e) {
    let t = Math.floor(e);
    if (!(t >= 0)) {
      throw Error(`invalid digits: ${e}`);
    }
    if (t > 15) {
      return Au;
    }
    let n = 10 ** t;
    return function (e) {
      this._ += e[0];
      for (let t = 1, r = e.length; t < r; ++t) {
        this._ += Math.round(arguments[t] * n) / n + e[t];
      }
    };
  }
  var Mu = class {
    constructor(e) {
      this._x0 = this._y0 = this._x1 = this._y1 = null;
      this._ = ``;
      this._append = e == null ? Au : ju(e);
    }
    moveTo(e, t) {
      this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}`;
    }
    closePath() {
      if (this._x1 !== null) {
        this._x1 = this._x0;
        this._y1 = this._y0;
        this._append`Z`;
      }
    }
    lineTo(e, t) {
      this._append`L${this._x1 = +e},${this._y1 = +t}`;
    }
    quadraticCurveTo(e, t, n, r) {
      this._append`Q${+e},${+t},${this._x1 = +n},${this._y1 = +r}`;
    }
    bezierCurveTo(e, t, n, r, i, a) {
      this._append`C${+e},${+t},${+n},${+r},${this._x1 = +i},${this._y1 = +a}`;
    }
    arcTo(e, t, n, r, i) {
      e = +e;
      t = +t;
      n = +n;
      r = +r;
      i = +i;
      if (i < 0) {
        throw Error(`negative radius: ${i}`);
      }
      let a = this._x1;
      let o = this._y1;
      let s = n - e;
      let c = r - t;
      let l = a - e;
      let u = o - t;
      let d = l * l + u * u;
      if (this._x1 === null) {
        this._append`M${this._x1 = e},${this._y1 = t}`;
      } else if (d > Ou) {
        if (!(Math.abs(u * s - c * l) > Ou) || !i) {
          this._append`L${this._x1 = e},${this._y1 = t}`;
        } else {
          let f = n - a;
          let p = r - o;
          let m = s * s + c * c;
          let h = f * f + p * p;
          let g = Math.sqrt(m);
          let _ = Math.sqrt(d);
          let v = i * Math.tan((Eu - Math.acos((m + d - h) / (g * 2 * _))) / 2);
          let y = v / _;
          let b = v / g;
          if (Math.abs(y - 1) > Ou) {
            this._append`L${e + y * l},${t + y * u}`;
          }
          this._append`A${i},${i},0,0,${+(u * f > l * p)},${this._x1 = e + b * s},${this._y1 = t + b * c}`;
        }
      }
    }
    arc(e, t, n, r, i, a) {
      e = +e;
      t = +t;
      n = +n;
      a = !!a;
      if (n < 0) {
        throw Error(`negative radius: ${n}`);
      }
      let o = n * Math.cos(r);
      let s = n * Math.sin(r);
      let c = e + o;
      let l = t + s;
      let u = a ^ 1;
      let d = a ? r - i : i - r;
      if (this._x1 === null) {
        this._append`M${c},${l}`;
      } else if (Math.abs(this._x1 - c) > Ou || Math.abs(this._y1 - l) > Ou) {
        this._append`L${c},${l}`;
      }
      if (n) {
        if (d < 0) {
          d = d % Du + Du;
        }
        if (d > ku) {
          this._append`A${n},${n},0,1,${u},${e - o},${t - s}A${n},${n},0,1,${u},${this._x1 = c},${this._y1 = l}`;
        } else if (d > Ou) {
          this._append`A${n},${n},0,${+(d >= Eu)},${u},${this._x1 = e + n * Math.cos(i)},${this._y1 = t + n * Math.sin(i)}`;
        }
      }
    }
    rect(e, t, n, r) {
      this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}h${n = +n}v${+r}h${-n}Z`;
    }
    toString() {
      return this._;
    }
  };
  function Nu() {
    return new Mu();
  }
  Nu.prototype = Mu.prototype;
  function Pu(e) {
    let t = 3;
    e.digits = function (n) {
      if (!arguments.length) {
        return t;
      }
      if (n == null) {
        t = null;
      } else {
        let e = Math.floor(n);
        if (!(e >= 0)) {
          throw RangeError(`invalid digits: ${n}`);
        }
        t = e;
      }
      return e;
    };
    return () => new Mu(t);
  }
  Array.prototype.slice;
  function Fu(e) {
    if (typeof e == `object` && `length` in e) {
      return e;
    } else {
      return Array.from(e);
    }
  }
  function Iu(e) {
    this._context = e;
  }
  Iu.prototype = {
    areaStart: function () {
      this._line = 0;
    },
    areaEnd: function () {
      this._line = NaN;
    },
    lineStart: function () {
      this._point = 0;
    },
    lineEnd: function () {
      if (this._line || this._line !== 0 && this._point === 1) {
        this._context.closePath();
      }
      this._line = 1 - this._line;
    },
    point: function (e, t) {
      e = +e;
      t = +t;
      switch (this._point) {
        case 0:
          this._point = 1;
          if (this._line) {
            this._context.lineTo(e, t);
          } else {
            this._context.moveTo(e, t);
          }
          break;
        case 1:
          this._point = 2;
        default:
          this._context.lineTo(e, t);
          break;
      }
    }
  };
  function Lu(e) {
    return new Iu(e);
  }
  function Ru(e) {
    return e[0];
  }
  function zu(e) {
    return e[1];
  }
  function Bu(e, t) {
    var n = Tu(true);
    var r = null;
    var i = Lu;
    var a = null;
    var o = Pu(s);
    e = typeof e == `function` ? e : e === undefined ? Ru : Tu(e);
    t = typeof t == `function` ? t : t === undefined ? zu : Tu(t);
    function s(s) {
      var c;
      var l = (s = Fu(s)).length;
      var u;
      var d = false;
      var f;
      r ?? (a = i(f = o()));
      c = 0;
      for (; c <= l; ++c) {
        if ((!(c < l) || !n(u = s[c], c, s)) === d) {
          if (d = !d) {
            a.lineStart();
          } else {
            a.lineEnd();
          }
        }
        if (d) {
          a.point(+e(u, c, s), +t(u, c, s));
        }
      }
      if (f) {
        a = null;
        return `${f}` || null;
      }
    }
    s.x = function (t) {
      if (arguments.length) {
        e = typeof t == `function` ? t : Tu(+t);
        return s;
      } else {
        return e;
      }
    };
    s.y = function (e) {
      if (arguments.length) {
        t = typeof e == `function` ? e : Tu(+e);
        return s;
      } else {
        return t;
      }
    };
    s.defined = function (e) {
      if (arguments.length) {
        n = typeof e == `function` ? e : Tu(!!e);
        return s;
      } else {
        return n;
      }
    };
    s.curve = function (e) {
      if (arguments.length) {
        i = e;
        if (r != null) {
          a = i(r);
        }
        return s;
      } else {
        return i;
      }
    };
    s.context = function (e) {
      if (arguments.length) {
        if (e == null) {
          r = a = null;
        } else {
          a = i(r = e);
        }
        return s;
      } else {
        return r;
      }
    };
    return s;
  }
  function Vu() {}
  function Hu(e, t, n) {
    e._context.bezierCurveTo((e._x0 * 2 + e._x1) / 3, (e._y0 * 2 + e._y1) / 3, (e._x0 + e._x1 * 2) / 3, (e._y0 + e._y1 * 2) / 3, (e._x0 + e._x1 * 4 + t) / 6, (e._y0 + e._y1 * 4 + n) / 6);
  }
  function Uu(e) {
    this._context = e;
  }
  Uu.prototype = {
    areaStart: function () {
      this._line = 0;
    },
    areaEnd: function () {
      this._line = NaN;
    },
    lineStart: function () {
      this._x0 = this._x1 = this._y0 = this._y1 = NaN;
      this._point = 0;
    },
    lineEnd: function () {
      switch (this._point) {
        case 3:
          Hu(this, this._x1, this._y1);
        case 2:
          this._context.lineTo(this._x1, this._y1);
          break;
      }
      if (this._line || this._line !== 0 && this._point === 1) {
        this._context.closePath();
      }
      this._line = 1 - this._line;
    },
    point: function (e, t) {
      e = +e;
      t = +t;
      switch (this._point) {
        case 0:
          this._point = 1;
          if (this._line) {
            this._context.lineTo(e, t);
          } else {
            this._context.moveTo(e, t);
          }
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
          this._context.lineTo((this._x0 * 5 + this._x1) / 6, (this._y0 * 5 + this._y1) / 6);
        default:
          Hu(this, e, t);
          break;
      }
      this._x0 = this._x1;
      this._x1 = e;
      this._y0 = this._y1;
      this._y1 = t;
    }
  };
  function Wu(e) {
    this._context = e;
  }
  Wu.prototype = {
    areaStart: Vu,
    areaEnd: Vu,
    lineStart: function () {
      this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN;
      this._point = 0;
    },
    lineEnd: function () {
      switch (this._point) {
        case 1:
          this._context.moveTo(this._x2, this._y2);
          this._context.closePath();
          break;
        case 2:
          this._context.moveTo((this._x2 + this._x3 * 2) / 3, (this._y2 + this._y3 * 2) / 3);
          this._context.lineTo((this._x3 + this._x2 * 2) / 3, (this._y3 + this._y2 * 2) / 3);
          this._context.closePath();
          break;
        case 3:
          this.point(this._x2, this._y2);
          this.point(this._x3, this._y3);
          this.point(this._x4, this._y4);
          break;
      }
    },
    point: function (e, t) {
      e = +e;
      t = +t;
      switch (this._point) {
        case 0:
          this._point = 1;
          this._x2 = e;
          this._y2 = t;
          break;
        case 1:
          this._point = 2;
          this._x3 = e;
          this._y3 = t;
          break;
        case 2:
          this._point = 3;
          this._x4 = e;
          this._y4 = t;
          this._context.moveTo((this._x0 + this._x1 * 4 + e) / 6, (this._y0 + this._y1 * 4 + t) / 6);
          break;
        default:
          Hu(this, e, t);
          break;
      }
      this._x0 = this._x1;
      this._x1 = e;
      this._y0 = this._y1;
      this._y1 = t;
    }
  };

  APP.$a = $a;
  APP.$c = $c;
  APP.$i = $i;
  APP.$l = $l;
  APP.$o = $o;
  APP.$s = $s;
  APP.Ac = Ac;
  APP.Al = Al;
  APP.Ao = Ao;
  APP.As = As;
  APP.Au = Au;
  APP.Ba = Ba;
  APP.Bc = Bc;
  APP.Bl = Bl;
  APP.Bo = Bo;
  APP.Bs = Bs;
  APP.Bu = Bu;
  APP.Ca = Ca;
  APP.Cc = Cc;
  APP.Cl = Cl;
  APP.Co = Co;
  APP.Cs = Cs;
  APP.Cu = Cu;
  APP.Da = Da;
  APP.Dc = Dc;
  APP.Dl = Dl;
  APP.Do = Do;
  APP.Ds = Ds;
  APP.Du = Du;
  APP.Ea = Ea;
  APP.El = El;
  APP.Eo = Eo;
  APP.Es = Es;
  APP.Eu = Eu;
  APP.Fa = Fa;
  APP.Fc = Fc;
  APP.Fl = Fl;
  APP.Fo = Fo;
  APP.Fs = Fs;
  APP.Fu = Fu;
  APP.Ga = Ga;
  APP.Gc = Gc;
  APP.Gi = Gi;
  APP.Gl = Gl;
  APP.Go = Go;
  APP.Gs = Gs;
  APP.Ha = Ha;
  APP.Hc = Hc;
  APP.Hl = Hl;
  APP.Ho = Ho;
  APP.Hs = Hs;
  APP.Hu = Hu;
  APP.Ia = Ia;
  APP.Ic = Ic;
  APP.Il = Il;
  APP.Io = Io;
  APP.Is = Is;
  APP.Iu = Iu;
  APP.Ja = Ja;
  APP.Jc = Jc;
  APP.Ji = Ji;
  APP.Jl = Jl;
  APP.Jo = Jo;
  APP.Js = Js;
  APP.Ka = Ka;
  APP.Kc = Kc;
  APP.Ki = Ki;
  APP.Kl = Kl;
  APP.Ko = Ko;
  APP.Ks = Ks;
  APP.La = La;
  APP.Lc = Lc;
  APP.Ll = Ll;
  APP.Lo = Lo;
  APP.Ls = Ls;
  APP.Lu = Lu;
  APP.Ma = Ma;
  APP.Mc = Mc;
  APP.Ml = Ml;
  APP.Mo = Mo;
  APP.Ms = Ms;
  APP.Mu = Mu;
  APP.Na = Na;
  APP.Nc = Nc;
  APP.Nl = Nl;
  APP.No = No;
  APP.Ns = Ns;
  APP.Nu = Nu;
  APP.Oa = Oa;
  APP.Oc = Oc;
  APP.Ol = Ol;
  APP.Oo = Oo;
  APP.Os = Os;
  APP.Ou = Ou;
  APP.Pa = Pa;
  APP.Pc = Pc;
  APP.Pl = Pl;
  APP.Po = Po;
  APP.Ps = Ps;
  APP.Pu = Pu;
  APP.Qa = Qa;
  APP.Qc = Qc;
  APP.Qi = Qi;
  APP.Ql = Ql;
  APP.Qo = Qo;
  APP.Qs = Qs;
  APP.Ra = Ra;
  APP.Rc = Rc;
  APP.Rl = Rl;
  APP.Ro = Ro;
  APP.Rs = Rs;
  APP.Ru = Ru;
  APP.Sa = Sa;
  APP.Sc = Sc;
  APP.Sl = Sl;
  APP.So = So;
  APP.Ss = Ss;
  APP.Su = Su;
  APP.Ta = Ta;
  APP.Tc = Tc;
  APP.Tl = Tl;
  APP.To = To;
  APP.Ts = Ts;
  APP.Tu = Tu;
  APP.Ua = Ua;
  APP.Uc = Uc;
  APP.CheckinPage = CheckinPage;
  APP.Ul = Ul;
  APP.Us = Us;
  APP.Uu = Uu;
  APP.Va = Va;
  APP.Vc = Vc;
  APP.Vl = Vl;
  APP.Vo = Vo;
  APP.Vs = Vs;
  APP.Vu = Vu;
  APP.W = W;
  APP.Wa = Wa;
  APP.Wc = Wc;
  APP.Wi = Wi;
  APP.Wl = Wl;
  APP.Wo = Wo;
  APP.Ws = Ws;
  APP.Wu = Wu;
  APP.Xa = Xa;
  APP.Xc = Xc;
  APP.Xi = Xi;
  APP.Xl = Xl;
  APP.Xo = Xo;
  APP.Xs = Xs;
  APP.Ya = Ya;
  APP.Yc = Yc;
  APP.CheckinSuccessPage = CheckinSuccessPage;
  APP.Yl = Yl;
  APP.Yo = Yo;
  APP.Ys = Ys;
  APP.Za = Za;
  APP.Zc = Zc;
  APP.Zi = Zi;
  APP.Zl = Zl;
  APP.Zo = Zo;
  APP.Zs = Zs;
  APP._a = _a;
  APP._c = _c;
  APP._l = _l;
  APP._o = _o;
  APP._s = _s;
  APP._u = _u;
  APP.aa = aa;
  APP.ac = ac;
  APP.al = al;
  APP.ao = ao;
  APP.as = as;
  APP.au = au;
  APP.ba = ba;
  APP.bc = bc;
  APP.bl = bl;
  APP.bo = bo;
  APP.bs = bs;
  APP.bu = bu;
  APP.ca = ca;
  APP.cc = cc;
  APP.cl = cl;
  APP.co = co;
  APP.cs = cs;
  APP.cu = cu;
  APP.da = da;
  APP.dc = dc;
  APP.dl = dl;
  APP.ds = ds;
  APP.du = du;
  APP.ea = ea;
  APP.ec = ec;
  APP.el = el;
  APP.eo = eo;
  APP.es = es;
  APP.eu = eu;
  APP.fa = fa;
  APP.fc = fc;
  APP.fl = fl;
  APP.fo = fo;
  APP.fs = fs;
  APP.fu = fu;
  APP.ga = ga;
  APP.gc = gc;
  APP.gl = gl;
  APP.go = go;
  APP.gs = gs;
  APP.gu = gu;
  APP.ha = ha;
  APP.hc = hc;
  APP.hl = hl;
  APP.ho = ho;
  APP.hs = hs;
  APP.hu = hu;
  APP.ia = ia;
  APP.ic = ic;
  APP.il = il;
  APP.io = io;
  APP.is = is;
  APP.iu = iu;
  APP.ja = ja;
  APP.jc = jc;
  APP.jl = jl;
  APP.jo = jo;
  APP.js = js;
  APP.ju = ju;
  APP.kc = kc;
  APP.kl = kl;
  APP.ko = ko;
  APP.ks = ks;
  APP.ku = ku;
  APP.la = la;
  APP.lc = lc;
  APP.ll = ll;
  APP.lo = lo;
  APP.ls = ls;
  APP.lu = lu;
  APP.ma = ma;
  APP.mc = mc;
  APP.ml = ml;
  APP.mo = mo;
  APP.ms = ms;
  APP.mu = mu;
  APP.na = na;
  APP.nc = nc;
  APP.nl = nl;
  APP.no = no;
  APP.ns = ns;
  APP.nu = nu;
  APP.oa = oa;
  APP.oc = oc;
  APP.ol = ol;
  APP.oo = oo;
  APP.os = os;
  APP.ou = ou;
  APP.pa = pa;
  APP.pc = pc;
  APP.pl = pl;
  APP.po = po;
  APP.ps = ps;
  APP.pu = pu;
  APP.qa = qa;
  APP.qc = qc;
  APP.qi = qi;
  APP.ql = ql;
  APP.qo = qo;
  APP.qs = qs;
  APP.ra = ra;
  APP.rc = rc;
  APP.rl = rl;
  APP.ro = ro;
  APP.rs = rs;
  APP.ru = ru;
  APP.sa = sa;
  APP.sc = sc;
  APP.sl = sl;
  APP.so = so;
  APP.ss = ss;
  APP.su = su;
  APP.ta = ta;
  APP.tc = tc;
  APP.tl = tl;
  APP.to = to;
  APP.ts = ts;
  APP.tu = tu;
  APP.ua = ua;
  APP.uc = uc;
  APP.ul = ul;
  APP.uo = uo;
  APP.us = us;
  APP.uu = uu;
  APP.va = va;
  APP.vc = vc;
  APP.vl = vl;
  APP.vo = vo;
  APP.vs = vs;
  APP.vu = vu;
  APP.wa = wa;
  APP.wc = wc;
  APP.wl = wl;
  APP.wo = wo;
  APP.ws = ws;
  APP.wu = wu;
  APP.xa = xa;
  APP.xc = xc;
  APP.xl = xl;
  APP.xo = xo;
  APP.xs = xs;
  APP.xu = xu;
  APP.ya = ya;
  APP.yc = yc;
  APP.yl = yl;
  APP.yo = yo;
  APP.ys = ys;
  APP.yu = yu;
  APP.za = za;
  APP.zc = zc;
  APP.zl = zl;
  APP.zo = zo;
  APP.zs = zs;
  APP.zu = zu;
}
