// PoiDetailPage
import type { LegacyAppNamespace } from '../types/legacy-app';
import type { LegacyAny } from '../types/legacy-runtime';

export default function registerPoiDetailPage(APP: LegacyAppNamespace) {
  const S = APP.S;
  const a = APP.a;
  const e = APP.e;
  const l = APP.l;
  const o = APP.o;
  const r = APP.r;
  const t = APP.t;
  const y = APP.y;
  const d = APP.d;
  const f = APP.f;
  const h = APP.h;
  const m = APP.m;
  const n = APP.n;
  const p = APP.p;
  const u = APP.u;
  const x = APP.x;
  const B = APP.B;
  const Fragment = APP.Fragment;
  const Kr = APP.Kr;
  const Or = APP.Or;
  const V = APP.V;
  const Zr = APP.Zr;
  const _Component15 = APP._Component15;
  const ai = APP.ai;
  const b = APP.b;
  const ii = APP.ii;
  const it = APP.it;
  const oi = APP.oi;
  const ot = APP.ot;
  const ri = APP.ri;
  const v = APP.v;
  function PoiDetailPage({
    onStatusToneChange: e
  }) {
    let t = it();
    let {
      id: n
    } = ot();
    let r = (0, v.useMemo)(() => Zr(n), [n]);
    let i = r.heroImage || r.coverImage;
    let a = r.dishes || [];
    let o = r.albumTabs || [`精选`, `环境`, `菜品`, `相册`];
    let s = (0, v.useMemo)(() => Kr(r.id), [r.id]);
    let c = B[r.defaultEmotionId] || B.cozy;
    let l = (0, v.useMemo)(() => ci(r, s, c), [r, s, c]);
    let [u, d] = (0, v.useState)(false);
    let [f, p] = (0, v.useState)(false);
    let [m, h] = (0, v.useState)(null);
    (0, v.useEffect)(() => {
      e?.(f ? `dark` : `light`);
      return () => e?.(null);
    }, [f, e]);
    let g = e => {
      let t = e.currentTarget.scrollTop > 126;
      p(e => e === t ? e : t);
    };
    let _ = () => {
      h({
        stage: l.type === `multi` ? `associate` : `success`,
        scenario: l
      });
    };
    let y = (e, n) => {
      if (e === `review`) {
        t(`/review/${r.id}-review`);
        return;
      }
      if (e === `note`) {
        t(`/note-publish`, {
          state: {
            from: `poi-checkin`,
            poiId: r.id
          }
        });
        return;
      }
      t(`/deal/${r.id}`, {
        state: {
          from: `poi-checkin`,
          recordId: n?.eventId || s?.defaultRecordId
        }
      });
    };
    const Component163 = `button`;
    const Component164 = `button`;
    const Component165 = `button`;
    const Component166 = `button`;
    const Component167 = `button`;
    const Component168 = `span`;
    const Component169 = `button`;
    const Component170 = `div`;
    const Component171 = `div`;
    const Component172 = `img`;
    const Component173 = `div`;
    const Component174 = `button`;
    const Component175 = `div`;
    const Component176 = `i`;
    const Component177 = `i`;
    const Component178 = `i`;
    const Component179 = `i`;
    const Component180 = `i`;
    const Component181 = `div`;
    const Component182 = `section`;
    const Component183 = `h1`;
    const Component184 = `strong`;
    const Component185 = `span`;
    const Component186 = `b`;
    const Component187 = `div`;
    const Component188 = `span`;
    const Component189 = `em`;
    const Component190 = `div`;
    const Component191 = `span`;
    const Component192 = `button`;
    const Component193 = `div`;
    const Component194 = `strong`;
    const Component195 = `span`;
    const Component196 = `div`;
    const Component197 = `button`;
    const Component198 = `div`;
    const Component199 = `span`;
    const Component200 = `div`;
    const Component201 = `div`;
    const Component202 = `h2`;
    const Component203 = `p`;
    const Component204 = `button`;
    const Component205 = `div`;
    const Component206 = `span`;
    const Component207 = `button`;
    const Component208 = `span`;
    const Component209 = `button`;
    const Component210 = `div`;
    const Component211 = `div`;
    const Component212 = `section`;
    const Component213 = `button`;
    const Component214 = `button`;
    const Component215 = `span`;
    const Component216 = `button`;
    const Component217 = `nav`;
    const Component218 = `h2`;
    const Component219 = `section`;
    const Component220 = `h2`;
    const Component221 = `button`;
    const Component222 = `div`;
    const Component223 = `h3`;
    const Component224 = `img`;
    const Component225 = `span`;
    const Component226 = `article`;
    const Component227 = `div`;
    const Component228 = `section`;
    const Component229 = `div`;
    const Component230 = `span`;
    const Component231 = `button`;
    const Component232 = `button`;
    const Component233 = `span`;
    const Component234 = `button`;
    const Component235 = `footer`;
    const Component236 = `main`;
    return <Component236 className={`poi-page ${f ? `is-scrolled` : ``}`} aria-label={`${r.shortName || r.name} POI 详情`}><Component171 className={`poi-nav-layer`} aria-label={`店铺导航`}><Component163 className={`poi-round-btn poi-back`} type={`button`} aria-label={`返回`} onClick={() => t(-1)}><Ei /></Component163><Component164 className={`poi-left-back-hotspot`} type={`button`} aria-label={`返回`} onClick={() => t(-1)} /><Component170 className={`poi-top-actions`}><Component165 className={`poi-round-btn`} type={`button`} aria-label={`搜索`}><Di /></Component165><Component166 className={`poi-round-btn ${u ? `active` : ``}`} type={`button`} aria-label={`收藏`} onClick={() => d(e => !e)}><Oi filled={u} /></Component166><Component167 className={`poi-round-btn`} type={`button`} aria-label={`分享`}><_Component11 /></Component167><Component169 className={`poi-round-btn poi-more`} type={`button`} aria-label={`更多`}><Ai /><Component168>{`99+`}</Component168></Component169></Component170></Component171><Component229 className={`poi-scroll`} onScroll={g}><Component182 className={`poi-hero`} aria-label={`店铺照片`}><Component172 className={`poi-hero-image`} src={i} alt={``} /><Component173 className={`poi-hero-shade`} /><Component175 className={`poi-album-tabs`}>{o.map(e => <Component174 className={e === `精选` ? `active` : ``} type={`button`} key={e}>{e}{e === `相册` && <_Component12 />}</Component174>)}</Component175><Component181 className={`poi-slide-lines`} aria-hidden={`true`}><Component176 className={`active`} /><Component177 /><Component178 /><Component179 /><Component180 /></Component181></Component182><Component212 className={`poi-info-card`}><Component183>{r.name}</Component183><Component187 className={`poi-rating-row`}><_Component13 /><Component184>{r.rating}</Component184><Component185>{r.reviewCount || 0}{`条`}</Component185><_Component12 /><Component186>{r.price}</Component186></Component187><Component190 className={`poi-score-row`}>{(r.scores || []).map(e => <Component188 key={e}>{e}</Component188>)}<Component189>{r.categoryLabel}{`\xA0\xA0`}{r.districtLabel}</Component189></Component190><Component192 className={`poi-rank-pill`} type={`button`}><Component191>{r.rankTitle || `点评榜单`}</Component191>{r.rank}<_Component12 /></Component192><Component193 className={`poi-divider`} /><Component198 className={`poi-hours-row`}><Component196><Component194>{r.status}</Component194><Component195>{r.hours}</Component195></Component196><Component197 type={`button`}>{`详情`}<_Component12 /></Component197></Component198><Component200 className={`poi-tags-row`}>{(r.tags || []).map((e, t) => <Component199 className={t === 0 ? `hot` : ``} key={e}>{e}</Component199>)}</Component200><Component201 className={`poi-divider`} /><Component211 className={`poi-address-row`}><Component205 className={`poi-address-copy`}><Component202>{r.address}</Component202><Component203>{r.transit}</Component203><Component204 type={`button`}><Mi />{`商场 `}{r.mall || r.districtLabel}<_Component12 /></Component204></Component205><Component210 className={`poi-address-actions`}><Component207 type={`button`}><Ni /><Component206>{`打车`}</Component206></Component207><Component209 type={`button`}><Pi /><Component208>{`电话`}</Component208></Component209></Component210></Component211></Component212><Component217 className={`poi-section-tabs`} aria-label={`详情分区`}><Component213 className={`active`} type={`button`}>{`优惠`}</Component213><Component214 type={`button`}>{`推荐菜`}</Component214><Component216 type={`button`}>{`评价 `}<Component215>{`(`}{r.reviewCount || 0}{`)`}</Component215></Component216></Component217><Component219 className={`poi-block poi-activity`}><Component218>{`活动`}</Component218>{(r.activities || []).map(e => <_Component14 mark={e.mark} text={e.text} key={`${e.mark}-${e.text}`} />)}</Component219><_Component15 relationship={s} /><Component228 className={`poi-block poi-dishes`}><Component222 className={`poi-block-head`}><Component220>{`推荐菜`}</Component220><Component221 type={`button`}>{`查看全部`}<_Component12 /></Component221></Component222><Component223>{`商家招牌菜 (8)`}</Component223><Component227 className={`poi-dish-scroll`}>{a.map(e => <Component226 key={e.name}><Component224 src={e.image} alt={``} /><Component225>{e.name}</Component225></Component226>)}</Component227></Component228></Component229><Component235 className={`poi-bottom-bar`}><Component231 className={u ? `active` : ``} type={`button`} onClick={() => d(e => !e)}><Oi filled={u} /><Component230>{`收藏`}</Component230></Component231><Component232 type={`button`} onClick={_} aria-label={`打卡`}><_Component16 scenario={l} /></Component232><Component234 type={`button`}><Ii /><Component233>{`写评价`}</Component233></Component234></Component235>{m && <_Component17 flow={m} poi={r} onClose={() => h(null)} onSelectRecord={e => {
        h({
          stage: `success`,
          scenario: {
            ...m.scenario,
            linkedRecord: e,
            emotion: ui(e, c),
            type: `multi-linked`,
            title: `已为你关联打卡`,
            subtitle: `已把这次打卡关联到近期足迹，评价、笔记和消费都能一起归档。`
          }
        });
      }} onSkipRecord={() => {
        let e = m.scenario.records?.[0] || s?.checkinRecords?.[0];
        h({
          stage: `success`,
          scenario: {
            ...m.scenario,
            linkedRecord: e,
            emotion: ui(e, c),
            type: `multi-linked`,
            title: `已为你关联打卡`,
            subtitle: `已把这次打卡关联到近期足迹，评价、笔记和消费都能一起归档。`
          }
        });
      }} onAction={(e, t) => y(e, t)} />}</Component236>;
  }
  function ci(e, t, n) {
    let r = li(t, n);
    let i = Math.floor(Math.random() * 3);
    if (i === 2 && r.length >= 2) {
      return {
        type: `multi`,
        records: r.slice(0, 3),
        linkedRecord: r[0],
        emotion: r[0]?.emotion || n,
        actions: di(`multi`, 2),
        title: `近期来过附近`,
        subtitle: `过去三个月你在${e.districtLabel || e.mall || `附近商圈`}留下过多次足迹。`
      };
    }
    if (i === 1 && r.length > 0) {
      let e = r[0];
      return {
        type: `recent`,
        linkedRecord: e,
        emotion: e.emotion || n,
        minutesAgo: 28 + Math.floor(Math.random() * 62),
        actions: di(`recent`, 2),
        title: `已关联打卡记录`,
        subtitle: `2小时内刚刚来过，已帮你把这次打卡归到同一条记录里。`
      };
    }
    return {
      type: `fresh`,
      linkedRecord: null,
      emotion: n,
      requiresMoodChoice: r.length === 0,
      actions: di(`fresh`, 2),
      title: `打卡成功`,
      subtitle: `这是你第一次在这里留下足迹，已经收进你的地点记忆。`
    };
  }
  function li(e, t) {
    return (e?.checkinRecords || []).map(e => ({
      ...e,
      emotion: ui(e, t)
    }));
  }
  function ui(e, t) {
    if (e) {
      return B[e.emotionId] || t || B.cozy;
    } else {
      return t || B.cozy;
    }
  }
  function di(e, t) {
    return [`review`, ...(ai[e] || ai.fresh).filter(e => e !== `review`).sort(() => Math.random() - 0.5).slice(0, Math.max(t - 1, 0))].slice(0, t).map(e => ({
      id: e,
      ...ii[e]
    }));
  }
  function _Component16({
    scenario: e
  }) {
    let t = e?.type === `recent` ? e.emotion?.picUrl : null;
    if (t) {
      const Component237 = `span`;
      const Component238 = `img`;
      const Component239 = `span`;
      const Component240 = `span`;
      const Component241 = `span`;
      const Component242 = `span`;
      const Component243 = `span`;
      return <V.Fragment><Component242 className={`poi-bottom-checkin-carousel`} aria-hidden={`true`}><Component241 className={`poi-bottom-checkin-track`}><Component237 className={`poi-bottom-checkin-slide`}><Fi /></Component237><Component239 className={`poi-bottom-checkin-slide poi-bottom-checkin-mood`}><Component238 className={`poi-bottom-emotion-icon`} src={t} alt={``} /></Component239><Component240 className={`poi-bottom-checkin-slide`}><Fi /></Component240></Component241></Component242><Component243>{`打卡`}</Component243></V.Fragment>;
    } else {
      const Component244 = `span`;
      return <V.Fragment><Fi /><Component244>{`打卡`}</Component244></V.Fragment>;
    }
  }
  function _Component17({
    flow: e,
    poi: t,
    onClose: n,
    onSelectRecord: r,
    onSkipRecord: i,
    onAction: a
  }) {
    const Component245 = `i`;
    const Component246 = `i`;
    const Component247 = `i`;
    const Component248 = `div`;
    const Component249 = `div`;
    return <Component249 className={`poi-checkin-overlay`} role={`presentation`}><Component248 className={`poi-checkin-orbit`} aria-hidden={`true`}><Component245 /><Component246 /><Component247 /></Component248>{e.stage === `associate` ? <_Component18 scenario={e.scenario} poi={t} onClose={n} onSelectRecord={r} onSkipRecord={i} /> : <_Component19 scenario={e.scenario} poi={t} onClose={n} onAction={a} />}</Component249>;
  }
  function _Component18({
    scenario: e,
    poi: t,
    onClose: n,
    onSelectRecord: r,
    onSkipRecord: i
  }) {
    const Component250 = `button`;
    const Component251 = `span`;
    const Component252 = `h2`;
    const Component253 = `p`;
    const Component254 = `i`;
    const Component255 = `i`;
    const Component256 = `i`;
    const Component257 = `div`;
    const Component258 = `img`;
    const Component259 = `span`;
    const Component260 = `strong`;
    const Component261 = `em`;
    const Component262 = `span`;
    const Component263 = `b`;
    const Component264 = `button`;
    const Component265 = `div`;
    const Component266 = `button`;
    const Component267 = `section`;
    return <Component267 className={`poi-associate-panel`} aria-label={`关联近期打卡记录`}><Component250 className={`poi-checkin-close`} type={`button`} aria-label={`关闭`} onClick={n}><_Component20 /></Component250><Component251 className={`poi-associate-kicker`}>{`智能关联`}</Component251><Component252>{e.title}</Component252><Component253>{e.subtitle}</Component253><Component257 className={`poi-associate-mapline`} aria-hidden={`true`}><Component254 /><Component255 /><Component256 /></Component257><Component265 className={`poi-associate-list`}>{e.records.map(e => <Component264 className={`poi-associate-record`} type={`button`} onClick={() => r(e)} key={`${e.date}-${e.time}-${e.eventId}`}><Component259 className={`poi-associate-emotion`}><Component258 src={e.emotion.picUrl} alt={``} /></Component259><Component262 className={`poi-associate-copy`}><Component260>{e.emotion.label}{` · `}{e.date}{` `}{e.time}</Component260><Component261>{t.name}</Component261></Component262><Component263>{`关联`}</Component263></Component264>)}</Component265><Component266 className={`poi-associate-skip`} type={`button`} onClick={i}>{`先不选，直接完成打卡`}</Component266></Component267>;
  }
  function _Component19({
    scenario: e,
    poi: t,
    onClose: n,
    onAction: r
  }) {
    let i = it();
    let a = e.emotion || B.cozy;
    let o = e.linkedRecord;
    let s = e.type === `fresh`;
    let c = s && e.requiresMoodChoice;
    let [l, u] = (0, v.useState)(false);
    let [d, f] = (0, v.useState)(null);
    let [p, m] = (0, v.useState)(!c);
    let [h, g] = (0, v.useState)(false);
    let [_, y] = (0, v.useState)(0);
    let [b, x] = (0, v.useState)(false);
    let S = d || a;
    let C = !c || p;
    (0, v.useEffect)(() => {
      f(null);
      m(!c);
      g(false);
      y(0);
      x(false);
    }, [c, e]);
    (0, v.useEffect)(() => {
      if (!c || !d) {
        return;
      }
      m(false);
      let e = window.setTimeout(() => m(true), 720);
      return () => window.clearTimeout(e);
    }, [c, d]);
    let w = e => {
      let t = e.currentTarget;
      if (Number.isFinite(t.duration) && (t.duration <= 2 || t.duration - t.currentTime <= 2)) {
        u(true);
      }
    };
    let T = e => {
      let t = e.currentTarget;
      u(true);
      if (Number.isFinite(t.duration) && t.duration > 0.12) {
        t.currentTime = t.duration - 0.08;
      }
      t.pause();
      t.classList.add(`is-ended`);
    };
    let E = (e, t = false) => {
      y(e);
      if (t) {
        x(true);
      }
    };
    let D = e => {
      f(e);
      g(false);
    };
    let O = () => ({
      emotion: S,
      landmark: t.shortName || t.name,
      timestamp: Date.now(),
      source: `poi-checkin`,
      poiId: t.id
    });
    const Component268 = `button`;
    const Component269 = `button`;
    const Component270 = `button`;
    const Component271 = `div`;
    const Component272 = `span`;
    const Component273 = `video`;
    const Component274 = `div`;
    const Component275 = `span`;
    const Component276 = `i`;
    const Component277 = `i`;
    const Component278 = `i`;
    const Component279 = `div`;
    const Component280 = `span`;
    const Component281 = `h2`;
    const Component282 = `p`;
    const Component283 = `img`;
    const Component284 = `em`;
    const Component285 = `strong`;
    const Component286 = `span`;
    const Component287 = `b`;
    const Component288 = `div`;
    const Component289 = `span`;
    const Component290 = `div`;
    const Component291 = `strong`;
    const Component292 = `em`;
    const Component293 = `span`;
    const Component294 = `button`;
    const Component295 = `div`;
    const Component296 = `div`;
    const Component297 = `section`;
    return <Component297 className={`poi-success-panel ${l ? `copy-visible` : ``} ${c ? `needs-mood` : ``} ${d ? `has-mood` : ``} ${p ? `mood-ready` : ``}`} style={{
      "--poi-success-color": S.color || `#ff6633`
    }} aria-label={`打卡成功`}><Component268 className={`poi-checkin-close`} type={`button`} aria-label={`关闭`} onClick={n}><_Component20 /></Component268>{l && <Component271 className={`poi-success-shortcuts`} aria-label={`打卡后操作`}><Component269 type={`button`} aria-label={`拍照`} onClick={() => {
          i(`/footprint-camera`, {
            state: {
              fromPoiCheckin: true,
              poiId: t.id,
              poiName: t.name,
              emotion: S
            }
          });
        }}><Si /></Component269><Component270 type={`button`} aria-label={`查看详情`} onClick={() => {
          i(`/lbs-success-v2`, {
            state: {
              lbsData: O(),
              lbsScene: `local`,
              restored: true
            }
          });
        }}><Ci /></Component270></Component271>}<Component274 className={`poi-success-video-wrap`} aria-hidden={`true`}><Component272 /><Component273 className={`poi-success-video`} src={ri} autoPlay={true} muted={true} playsInline={true} preload={`auto`} onLoadedMetadata={w} onTimeUpdate={w} onEnded={T} /></Component274><Component279 className={`poi-success-pending`} aria-hidden={l}><Component275>{`打卡中`}</Component275><Component276 className={`dot-one`} /><Component277 className={`dot-two`} /><Component278 className={`dot-three`} /></Component279><Component296 className={`poi-success-content`}><Component280 className={`poi-success-kicker`}>{s ? `第一次来` : `自动归档`}</Component280><Component281>{e.title}</Component281><Component282>{e.subtitle}</Component282>{!s && <Component288 className={`poi-success-linked`}><Component283 src={S.picUrl} alt={``} /><Component286><Component284>{`关联情绪`}</Component284><Component285>{S.label}</Component285></Component286>{e.minutesAgo && <Component287>{e.minutesAgo}{`分钟前`}</Component287>}</Component288>}<Component290 className={`poi-success-place`}><_Component21 /><Component289>{t.shortName || t.name}</Component289></Component290>{c && <_Component22 selectedEmotion={d} isReady={p} showPicker={h} onSelect={D} onMore={() => g(e => !e)} />}{C && <Component295 className={`poi-success-actions`}>{e.actions.map(e => e.id === `review` ? <_i rating={_} settled={b} onRate={E} onReview={() => r(e.id, o)} key={e.id} /> : b ? null : <Component294 className={`poi-success-action ${e.tone}`} type={`button`} onClick={() => r(e.id, o)} key={e.id}><_Component23 type={e.id} /><Component293><Component291>{e.label}</Component291><Component292>{e.detail}</Component292></Component293><_Component12 /></Component294>)}</Component295>}</Component296></Component297>;
  }
  function _Component22({
    selectedEmotion: e,
    isReady: t,
    showPicker: n,
    onSelect: r,
    onMore: i
  }) {
    const Component298 = `span`;
    const Component299 = `em`;
    const Component300 = `div`;
    const Component301 = `img`;
    const Component302 = `span`;
    const Component303 = `button`;
    const Component304 = `b`;
    const Component305 = `span`;
    const Component306 = `button`;
    const Component307 = `div`;
    const Component308 = `img`;
    const Component309 = `em`;
    const Component310 = `strong`;
    const Component311 = `span`;
    const Component312 = `i`;
    const Component313 = `div`;
    const Component314 = `div`;
    const Component315 = `div`;
    return <Component315 className={`poi-success-mood ${e ? `has-selected` : ``} ${t ? `is-ready` : ``}`}><Component300 className={`poi-success-mood-head`}><Component298>{e ? `这次心情已记录` : `这次是什么心情？`}</Component298><Component299>{e ? t ? `已同步到足迹` : `正在同步到足迹` : `先给这次到访标个状态`}</Component299></Component300><Component307 className={`poi-success-mood-grid`}>{oi.map(t => <Component303 className={e?.id === t.id ? `is-active` : ``} type={`button`} style={{
          "--item-color": t.color
        }} onClick={() => r(t)} key={t.id}><Component301 src={t.picUrl} alt={``} /><Component302>{t.label}</Component302></Component303>)}<Component306 className={`poi-success-mood-more ${n ? `is-active` : ``}`} type={`button`} onClick={i}><Component304>{`···`}</Component304><Component305>{`更多`}</Component305></Component306></Component307>{e && <Component313 className={`poi-success-mood-picked`} style={{
        "--item-color": e.color
      }}><Component308 src={e.picUrl} alt={``} /><Component311><Component309>{`已选择`}</Component309><Component310>{e.label}</Component310></Component311><Component312 aria-hidden={`true`} /></Component313>}{n && <Component314 className={`poi-success-mood-popover`}><Or skin={`light`} title={`选择心情`} selectedEmotionId={e?.id} currentEmotion={e} onSelect={r} /></Component314>}</Component315>;
  }
  function _i({
    rating: e,
    settled: t,
    onRate: n,
    onReview: r
  }) {
    let i = (e, t = false) => {
      let r = e.currentTarget.getBoundingClientRect();
      let i = (e.clientX - r.left) / r.width;
      n(Math.min(5, Math.max(1, Math.ceil(i * 5))), t);
    };
    const Component316 = `strong`;
    const Component317 = `em`;
    const Component318 = `span`;
    const Component319 = `div`;
    const Component320 = `span`;
    const Component321 = `span`;
    const Component322 = `div`;
    const Component323 = `button`;
    const Component324 = `div`;
    return <Component324 className={`poi-rating-prompt ${t ? `is-rated` : ``}`}><Component319 className={`poi-rating-prompt-head`}><Component318><Component316>{e ? `${e}.0分` : `给这次体验打个分`}</Component316><Component317>{t ? `星级已选好，可以继续写评价` : `拖动星星，马上完成评分`}</Component317></Component318></Component319><Component322 className={`poi-rating-stars`} role={`slider`} tabIndex={0} aria-label={`选择评分`} aria-valuemin={1} aria-valuemax={5} aria-valuenow={e || 5} onPointerDown={e => {
        e.currentTarget.setPointerCapture?.(e.pointerId);
        i(e);
      }} onPointerMove={e => {
        if (e.buttons === 1) {
          i(e);
        }
      }} onPointerUp={e => {
        i(e, true);
      }} onKeyDown={t => {
        if (t.key === `ArrowLeft` || t.key === `ArrowRight` || t.key === `Enter`) {
          t.preventDefault();
          if (t.key === `ArrowLeft`) {
            n(Math.max(1, e - 1), true);
          } else if (t.key === `ArrowRight`) {
            n(Math.min(5, e + 1 || 5), true);
          } else {
            n(e || 5, true);
          }
        }
      }}>{Array.from({
          length: 5
        }).map((t, n) => <Component320 className={n < (e || 5) ? `filled` : ``} key={n}>{`★`}</Component320>)}<Component321 className={`poi-rating-hand`} aria-hidden={`true`}><Ti /></Component321></Component322><Component323 className={`poi-rating-review-cta`} type={`button`} disabled={!t} onClick={r}>{`去评价`}<_Component12 /></Component323></Component324>;
  }
  function _Component13() {
    const Component325 = `span`;
    const Component326 = `div`;
    return <Component326 className={`poi-stars`} aria-hidden={`true`}>{Array.from({
        length: 5
      }).map((e, t) => <Component325 key={t}>{`★`}</Component325>)}</Component326>;
  }
  function _Component14({
    mark: e,
    text: t
  }) {
    const Component327 = `span`;
    const Component328 = `strong`;
    const Component329 = `button`;
    return <Component329 className={`poi-activity-row`} type={`button`}><Component327>{e}</Component327><Component328>{t}</Component328><_Component12 /></Component329>;
  }
  function _Component20() {
    const Component330 = `path`;
    const Component331 = `svg`;
    return <Component331 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component330 d={`m6 6 12 12M18 6 6 18`} /></Component331>;
  }
  function _Component21() {
    const Component332 = `path`;
    const Component333 = `circle`;
    const Component334 = `svg`;
    return <Component334 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component332 d={`M12 21s6-4.7 6-10.5a6 6 0 1 0-12 0C6 16.3 12 21 12 21Z`} /><Component333 cx={`12`} cy={`10.5`} r={`2`} /></Component334>;
  }
  function Si() {
    const Component335 = `path`;
    const Component336 = `circle`;
    const Component337 = `svg`;
    return <Component337 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component335 d={`M7.2 7.8 8.8 5h6.4l1.6 2.8H19A2.4 2.4 0 0 1 21.4 10v6.6A2.4 2.4 0 0 1 19 19H5a2.4 2.4 0 0 1-2.4-2.4V10A2.4 2.4 0 0 1 5 7.8h2.2Z`} /><Component336 cx={`12`} cy={`13.2`} r={`3.2`} /></Component337>;
  }
  function Ci() {
    const Component338 = `circle`;
    const Component339 = `path`;
    const Component340 = `path`;
    const Component341 = `svg`;
    return <Component341 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component338 cx={`12`} cy={`12`} r={`8.5`} /><Component339 d={`M12 10.6v5.1`} /><Component340 d={`M12 7.4h.01`} /></Component341>;
  }
  function _Component23({
    type: e
  }) {
    if (e === `note`) {
      const Component342 = `path`;
      const Component343 = `path`;
      const Component344 = `svg`;
      return <Component344 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component342 d={`M5 19.5V5.8A2.8 2.8 0 0 1 7.8 3h8.4A2.8 2.8 0 0 1 19 5.8v12.4a2.8 2.8 0 0 1-2.8 2.8H6.5A1.5 1.5 0 0 1 5 19.5Z`} /><Component343 d={`M9 8h6M9 12h6M9 16h3.8`} /></Component344>;
    } else if (e === `consume`) {
      const Component345 = `path`;
      const Component346 = `path`;
      const Component347 = `svg`;
      return <Component347 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component345 d={`M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5V20l-2.2-1.3-2.4 1.3-2.4-1.3L9.6 20l-2.4-1.3L5 20V6.5Z`} /><Component346 d={`M8.5 9.5h7M8.5 13h7M8.5 16.5h4`} /></Component347>;
    } else {
      const Component348 = `path`;
      const Component349 = `path`;
      const Component350 = `svg`;
      return <Component350 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component348 d={`M4 5.8A2.8 2.8 0 0 1 6.8 3h10.4A2.8 2.8 0 0 1 20 5.8v7.4a2.8 2.8 0 0 1-2.8 2.8H11l-4.7 4v-4A2.7 2.7 0 0 1 4 13.2Z`} /><Component349 d={`M8.5 8h7M8.5 11.8H14`} /></Component350>;
    }
  }
  function Ti() {
    const Component351 = `path`;
    const Component352 = `path`;
    const Component353 = `path`;
    const Component354 = `path`;
    const Component355 = `svg`;
    return <Component355 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component351 d={`M9.2 12.2V5.4a1.6 1.6 0 0 1 3.2 0v5.1`} /><Component352 d={`M12.4 10.5V9a1.5 1.5 0 0 1 3 0v2`} /><Component353 d={`M15.4 11V9.9a1.4 1.4 0 0 1 2.8 0v2.3`} /><Component354 d={`M18.2 12.2v-.8a1.3 1.3 0 0 1 2.6 0v3.9c0 3.4-2.3 5.7-5.6 5.7h-2.5c-2.1 0-3.8-1.1-4.7-2.9l-2.1-4.3a1.5 1.5 0 0 1 2.6-1.4l.7 1.1`} /></Component355>;
  }
  function Ei() {
    const Component356 = `path`;
    const Component357 = `svg`;
    return <Component357 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component356 d={`m15 4-8 8 8 8`} /></Component357>;
  }
  function Di() {
    const Component358 = `circle`;
    const Component359 = `path`;
    const Component360 = `svg`;
    return <Component360 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component358 cx={`11`} cy={`11`} r={`7`} /><Component359 d={`m16.5 16.5 4 4`} /></Component360>;
  }
  function Oi({
    filled: e = false
  }) {
    const Component361 = `path`;
    const Component362 = `svg`;
    return <Component362 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component361 className={e ? `filled` : ``} d={`m12 3 2.7 5.6 6.2.9-4.5 4.3 1.1 6.1-5.5-2.9-5.5 2.9 1.1-6.1-4.5-4.3 6.2-.9L12 3Z`} /></Component362>;
  }
  function _Component11() {
    const Component363 = `path`;
    const Component364 = `path`;
    const Component365 = `svg`;
    return <Component365 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component363 d={`M8 12H6.4A2.4 2.4 0 0 0 4 14.4v4.2A2.4 2.4 0 0 0 6.4 21h11.2a2.4 2.4 0 0 0 2.4-2.4v-4.2A2.4 2.4 0 0 0 17.6 12H16`} /><Component364 d={`M12 15V3m0 0 4 4m-4-4L8 7`} /></Component365>;
  }
  function Ai() {
    const Component366 = `circle`;
    const Component367 = `circle`;
    const Component368 = `circle`;
    const Component369 = `svg`;
    return <Component369 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component366 cx={`5`} cy={`12`} r={`1.6`} /><Component367 cx={`12`} cy={`12`} r={`1.6`} /><Component368 cx={`19`} cy={`12`} r={`1.6`} /></Component369>;
  }
  function _Component12() {
    const Component370 = `path`;
    const Component371 = `svg`;
    return <Component371 viewBox={`0 0 16 16`} aria-hidden={`true`}><Component370 d={`m6 3 5 5-5 5`} /></Component371>;
  }
  function Mi() {
    const Component372 = `path`;
    const Component373 = `path`;
    const Component374 = `svg`;
    return <Component374 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component372 d={`M4 21V9.5l8-5 8 5V21`} /><Component373 d={`M8 21v-6h8v6M7 11h10`} /></Component374>;
  }
  function Ni() {
    const Component375 = `path`;
    const Component376 = `path`;
    const Component377 = `circle`;
    const Component378 = `circle`;
    const Component379 = `svg`;
    return <Component379 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component375 d={`m5 11 1.8-4.2A2.2 2.2 0 0 1 8.9 5.5h6.2a2.2 2.2 0 0 1 2.1 1.3L19 11`} /><Component376 d={`M4 11h16v7H4zM7 18v2m10-2v2`} /><Component377 cx={`7.5`} cy={`14.5`} r={`1.1`} /><Component378 cx={`16.5`} cy={`14.5`} r={`1.1`} /></Component379>;
  }
  function Pi() {
    const Component380 = `path`;
    const Component381 = `svg`;
    return <Component381 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component380 d={`M8.2 4.6 10 8.8l-2 1.7c1 2.2 2.8 4 5 5l1.8-2 4.2 1.8-.6 3.4c-.2 1-1.1 1.7-2.1 1.6C9.2 19.8 4.2 14.8 3.7 7.7c-.1-1 .6-1.9 1.6-2.1l2.9-1Z`} /></Component381>;
  }
  function Fi() {
    const Component382 = `path`;
    const Component383 = `circle`;
    const Component384 = `svg`;
    return <Component384 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component382 d={`M12 21s7-5.2 7-12a7 7 0 0 0-14 0c0 6.8 7 12 7 12Z`} /><Component383 cx={`12`} cy={`9`} r={`2.4`} /></Component384>;
  }
  function Ii() {
    const Component385 = `path`;
    const Component386 = `path`;
    const Component387 = `svg`;
    return <Component387 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component385 d={`M4 5.8A2.8 2.8 0 0 1 6.8 3h10.4A2.8 2.8 0 0 1 20 5.8v7.4a2.8 2.8 0 0 1-2.8 2.8H11l-4.7 4v-4A2.7 2.7 0 0 1 4 13.2Z`} /><Component386 d={`m15.3 9.2 3.3-3.3 1.5 1.5-3.3 3.3-2 .5.5-2Z`} /></Component387>;
  }
  var Li = {
    energized: `🌟`,
    cozy: `🍃`,
    coffee: `☕`,
    emo: `💔`,
    fire: `🔥`,
    inspired: `💡`,
    work: `💼`,
    music: `🎵`,
    hungry: `🍜`,
    satisfied: `😊`,
    excited: `😲`,
    lost: `🧭`,
    love: `💗`,
    relief: `😮‍💨`,
    peaceful: `🌿`,
    seed: `🌱`,
    miss: `🌙`,
    cheers: `🥂`
  };
  var Ri = {
    energized: `#FF9500`,
    cozy: `#2A9D6F`,
    coffee: `#7A5538`,
    emo: `#2D5BDC`,
    fire: `#E03500`,
    inspired: `#E07800`,
    work: `#6B7C8E`,
    music: `#9B4FD6`,
    hungry: `#D64B1F`,
    satisfied: `#229B48`,
    excited: `#0057C2`,
    lost: `#9054D6`,
    love: `#D61D43`,
    relief: `#2A9D6F`,
    peaceful: `#2789B7`,
    seed: `#229B48`,
    miss: `#2D5BDC`,
    cheers: `#E07800`
  };
  var zi = Object.values(B).map(e => ({
    ...e,
    emoji: Li[e.id] || ``
  }));
  var Bi = Object.fromEntries(zi.map(e => [e.id, {
    bg: [`#FFFFFF`, e.color, Ri[e.id] || e.color],
    text: `#333`
  }]));
  var Vi = [`互联宝地(杨浦园)`, `浦东国际机场T1航站楼`, `BFC外滩金融中心`, `大宁国际商业广场`, `新天地时尚购物中心`, `徐家汇中心T1`, `静安寺地铁站`, `人民广场地下商城`, `张江高科技园区`, `陆家嘴金融城`];
  var Hi = [{
    icon: `⛅`,
    text: `18°C 傍晚`,
    type: `sunset`
  }, {
    icon: `🌧️`,
    text: `22°C 阴雨`,
    type: `rainy`
  }, {
    icon: `☀️`,
    text: `26°C 晴朗`,
    type: `sunny`
  }, {
    icon: `🌙`,
    text: `21°C 深夜`,
    type: `night`
  }];

  APP.Ai = Ai;
  APP.Bi = Bi;
  APP.Ci = Ci;
  APP.Di = Di;
  APP.Ei = Ei;
  APP.Fi = Fi;
  APP.Hi = Hi;
  APP.Ii = Ii;
  APP.Li = Li;
  APP.Mi = Mi;
  APP.Ni = Ni;
  APP.Oi = Oi;
  APP.Pi = Pi;
  APP.Ri = Ri;
  APP.Si = Si;
  APP.Ti = Ti;
  APP.Vi = Vi;
  APP._Component11 = _Component11;
  APP._Component12 = _Component12;
  APP._Component13 = _Component13;
  APP.PoiDetailPage = PoiDetailPage;
  APP._Component14 = _Component14;
  APP._Component16 = _Component16;
  APP._Component17 = _Component17;
  APP._Component18 = _Component18;
  APP._Component19 = _Component19;
  APP._Component20 = _Component20;
  APP._Component21 = _Component21;
  APP._Component22 = _Component22;
  APP._Component23 = _Component23;
  APP._i = _i;
  APP.ci = ci;
  APP.di = di;
  APP.li = li;
  APP.ui = ui;
  APP.zi = zi;
}
