// LayoutNav
import type { LegacyAppNamespace } from '../../types/legacy-app';
import type { LegacyAny } from '../../types/legacy-runtime';

export default function registerLayoutNav(APP: LegacyAppNamespace) {
  const b = APP.b;
  const c = APP.c;
  const e = APP.e;
  const g = APP.g;
  const h = APP.h;
  const m = APP.m;
  const n = APP.n;
  const o = APP.o;
  const p = APP.p;
  const t = APP.t;
  const y = APP.y;
  const d = APP.d;
  const f = APP.f;
  const i = APP.i;
  const s = APP.s;
  const Fragment = APP.Fragment;
  const V = APP.V;
  const Zn = APP.Zn;
  const cr = APP.cr;
  const it = APP.it;
  const sr = APP.sr;
  const tr = APP.tr;
  const tt = APP.tt;
  const v = APP.v;
  function BottomNav({
    active: e = `home`,
    onOpenLBS: t,
    onCenterTap: n,
    showGuide: r = false,
    onPressStateChange: i
  }) {
    let a = it();
    let o = tr(Zn(tt().search));
    let [s, c] = (0, v.useState)(false);
    let [l, u] = (0, v.useState)(r);
    let [d, f] = (0, v.useState)(false);
    let p = (0, v.useRef)(null);
    let m = (0, v.useRef)(null);
    let h = (0, v.useRef)(null);
    let g = (0, v.useRef)(false);
    let _ = e => {
      i?.(e);
    };
    let y = (0, v.useCallback)(() => {
      c(false);
      setTimeout(() => u(false), 300);
    }, []);
    (0, v.useEffect)(() => {
      if (!r) {
        return;
      }
      let e = setTimeout(() => c(true), 400);
      let t = setTimeout(() => y(), 3400);
      return () => {
        clearTimeout(e);
        clearTimeout(t);
      };
    }, [y, r]);
    let b = n => {
      n.preventDefault();
      if (l) {
        y();
      }
      f(true);
      h.current = performance.now();
      g.current = false;
      _({
        pressing: true,
        blurVal: 0,
        progress: 0
      });
      let r = e => {
        let t = e - h.current;
        let n = Math.min(t / sr, 1);
        _({
          pressing: true,
          blurVal: n * 14,
          progress: n
        });
        if (n < 1) {
          m.current = requestAnimationFrame(r);
        }
      };
      m.current = requestAnimationFrame(r);
      p.current = setTimeout(() => {
        g.current = true;
        t?.({
          entry: `tab-plus-long-press`,
          tab: e
        });
      }, sr);
    };
    let x = ({
      shouldTap: e = true
    } = {}) => {
      clearTimeout(p.current);
      cancelAnimationFrame(m.current);
      f(false);
      _({
        pressing: false,
        blurVal: 0,
        progress: 0
      });
      if (e && !g.current) {
        n?.();
      }
    };
    let S = e => {
      if (!e.disabled) {
        if (e.route) {
          a(e.route);
        }
      }
    };
    const Component = `div`;
    const Component2 = `nav`;
    const Component3 = `img`;
    const Component4 = `img`;
    const Component5 = `button`;
    const Component6 = `span`;
    const Component7 = `i`;
    const Component8 = `div`;
    return <V.Fragment><Component2 className={`app-bottom-nav`}>{cr.slice(0, 2).map(t => <BottomNavItem tab={t} active={e === t.id} onTap={S} key={t.id} />)}<Component className={`app-nav-center-placeholder`} />{cr.slice(2).map(t => <BottomNavItem tab={t} active={e === t.id} onTap={S} key={t.id} />)}</Component2><Component5 className={`app-nav-center-btn ${d ? `app-nav-btn-pressing` : ``}`} style={{
        zIndex: d ? 260 : 210
      }} onPointerDown={b} onPointerUp={x} onPointerCancel={() => x({
        shouldTap: false
      })} onPointerLeave={() => x({
        shouldTap: false
      })} aria-label={`发布或长按打卡`}><Component3 src={`https://img.meituan.net/dpmobile/24a899b1d3ebdee00fb0737fc7b390d12000895.png.webp`} className={`app-nav-center-icon app-nav-center-icon-idle`} alt={``} /><Component4 src={`https://img.meituan.net/dpmobile/759dcb600872cf810e163c571abfab502050063.png.webp`} className={`app-nav-center-icon app-nav-center-icon-active`} alt={``} /></Component5>{l && <Component8 className={`app-guide-bubble ${s ? `in` : `out`}`}><Component6>{o}</Component6><Component7 /></Component8>}</V.Fragment>;
  }
  function BottomNavItem({
    tab: e,
    active: t,
    onTap: n
  }) {
    const Component9 = `span`;
    const Component10 = `button`;
    return <Component10 className={`app-nav-item ${t ? `active` : ``} ${e.disabled ? `disabled` : ``}`} type={`button`} disabled={e.disabled} onClick={() => n(e)} aria-disabled={e.disabled || undefined}><Component9 className={`app-nav-label`}>{e.label}</Component9></Component10>;
  }
  function NotePublishStaticOverlay({
    onClose: e
  }) {
    const Component11 = `img`;
    const Component12 = `button`;
    const Component13 = `section`;
    return <Component13 className={`note-publish-static-overlay`} aria-label={`发布笔记`}><Component11 src={`https://img.meituan.net/dpmobile/a8af3c7462fe4c067f6b889a44490d272908300.png.webp`} alt={``} draggable={`false`} /><Component12 className={`note-publish-close-hotspot`} type={`button`} aria-label={`关闭发布笔记`} onClick={e} /></Component13>;
  }
  var fr = [{
    id: `review`,
    title: `写评价`,
    desc: [`分享真实体验`, `帮助他人选择`],
    tone: `orange`,
    icon: <_Component2 />
  }, {
    id: `note`,
    title: `发笔记`,
    desc: [`分享你的生活`, `和探索故事`],
    tone: `green`,
    icon: <_Component3 />
  }, {
    id: `idea`,
    title: `创作灵感`,
    desc: [`发现有趣主题`, `激发创作灵感`],
    tone: `purple`,
    icon: <_Component4 />
  }, {
    id: `place`,
    title: `标记好去处`,
    desc: [`收藏值得推荐的`, `宝藏地点`],
    tone: `blue`,
    icon: <_Component5 />
  }];
  var pr = 620;
  function PublisherOverlay({
    onClose: e,
    onCheckin: t,
    onStatusToneChange: n
  }) {
    let r = it();
    let [i, a] = (0, v.useState)(false);
    let [o, s] = (0, v.useState)(false);
    let c = (0, v.useRef)(null);
    (0, v.useEffect)(() => () => {
      window.clearTimeout(c.current);
      n?.(null);
    }, [n]);
    (0, v.useEffect)(() => {
      n?.(i ? `light` : `dark`);
    }, [i, n]);
    let l = () => {
      if (!o) {
        s(true);
        n?.(`light`);
        c.current = window.setTimeout(() => {
          t?.({
            entry: `publisher-checkin`
          });
          e?.();
        }, pr);
      }
    };
    let u = e => {
      if (e === `note`) {
        a(true);
      }
    };
    const Component14 = `div`;
    const Component15 = `span`;
    const Component16 = `span`;
    const Component17 = `span`;
    const Component18 = `div`;
    const Component19 = `button`;
    const Component20 = `h1`;
    const Component21 = `p`;
    const Component22 = `div`;
    const Component23 = `button`;
    const Component24 = `div`;
    const Component25 = `strong`;
    const Component26 = `span`;
    const Component27 = `button`;
    const Component28 = `span`;
    const Component29 = `span`;
    const Component30 = `div`;
    const Component31 = `img`;
    const Component32 = `img`;
    const Component33 = `span`;
    const Component34 = `button`;
    const Component35 = `section`;
    const Component36 = `span`;
    const Component37 = `span`;
    const Component38 = `strong`;
    const Component39 = `span`;
    const Component40 = `em`;
    const Component41 = `i`;
    const Component42 = `button`;
    const Component43 = `section`;
    const Component44 = `button`;
    const Component45 = `button`;
    const Component46 = `div`;
    const Component47 = `section`;
    return <Component47 className={`publisher-overlay ${o ? `is-checkin-transitioning` : ``}`} aria-label={`发布器`}><Component14 className={`publisher-bg-sparkles`} aria-hidden={`true`} />{o && <Component18 className={`publisher-checkin-transition`} aria-hidden={`true`}><Component15 /><Component16 /><Component17 /></Component18>}<Component19 className={`publisher-back-hotspot`} type={`button`} aria-label={`返回`} onClick={e} /><Component24 className={`publisher-head`}><Component22><Component20>{`记录此刻`}</Component20><Component21>{`每一次记录，都是生活的足迹`}</Component21></Component22><Component23 className={`publisher-inspire`} type={`button`}><_Component6 />{`灵感推荐`}<_Component7 /></Component23></Component24><Component35 className={`publisher-orb-stage`}><Component27 className={`publisher-core-orb`} type={`button`} onClick={l}><_r /><Component25>{`打卡一下`}</Component25><Component26>{`记录此刻的你`}</Component26></Component27><Component30 className={`publisher-hand-note`} aria-hidden={`true`}><Component28>{`记录此刻`}</Component28><Component29>{`留下足迹`}</Component29></Component30><Component34 className={`publisher-friends`} type={`button`} onClick={() => {
          e?.();
          window.setTimeout(() => {
            r(`/nearby-resonance-v2?entry=friends`, {
              state: {
                entry: `publisher-friends`
              }
            });
          }, 120);
        }}><Component33><Component31 src={`https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png.webp`} alt={``} /><Component32 src={`https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop`} alt={``} /></Component33>{`2 位好友刚刚打卡了这里`}<_Component7 /></Component34></Component35><Component43 className={`publisher-grid`} aria-label={`发布选项`}>{fr.map(e => <Component42 className={`publisher-action-card is-${e.tone}`} type={`button`} onClick={() => u(e.id)} key={e.id}><Component36 className={`publisher-action-icon`}>{e.icon}</Component36><Component38><Component37>{e.title}</Component37><_Component7 /></Component38><Component40>{e.desc.map(e => <Component39 key={e}>{e}</Component39>)}</Component40><Component41 aria-hidden={`true`} /></Component42>)}</Component43><Component44 className={`publisher-merchant`} type={`button`}><Sr />{`添加商户 / 认领门店`}<_Component7 /></Component44><Component45 className={`publisher-close`} type={`button`} aria-label={`关闭`} onClick={e}><Cr /></Component45><Component46 className={`publisher-home-indicator`} />{i && <NotePublishStaticOverlay onClose={() => a(false)} />}</Component47>;
  }
  function _Component6() {
    const Component48 = `path`;
    const Component49 = `path`;
    const Component50 = `svg`;
    return <Component50 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component48 d={`M9 18h6M10 21h4M8 14.6c-1.4-1.1-2.3-2.8-2.3-4.7a6.3 6.3 0 0 1 12.6 0c0 1.9-.9 3.6-2.3 4.7-.7.6-1 1.1-1 1.9H9c0-.8-.3-1.3-1-1.9Z`} /><Component49 d={`M12 2v2M4.7 5.1l1.4 1.4M19.3 5.1l-1.4 1.4M3 11h2M19 11h2`} /></Component50>;
  }
  function _Component7() {
    const Component51 = `path`;
    const Component52 = `svg`;
    return <Component52 viewBox={`0 0 16 16`} aria-hidden={`true`}><Component51 d={`m6 3 5 5-5 5`} /></Component52>;
  }
  function _r() {
    const Component53 = `path`;
    const Component54 = `circle`;
    const Component55 = `svg`;
    return <Component55 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component53 d={`M12 22s7.2-5.7 7.2-13A7.2 7.2 0 1 0 4.8 9c0 7.3 7.2 13 7.2 13Z`} /><Component54 cx={`12`} cy={`9.3`} r={`2.4`} /></Component55>;
  }
  function _Component2() {
    const Component56 = `path`;
    const Component57 = `svg`;
    return <Component57 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component56 d={`m12 5.1 1.9 3.9 4.3.6-3.1 3  .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6L12 5.1Z`} /></Component57>;
  }
  function _Component3() {
    const Component58 = `path`;
    const Component59 = `svg`;
    return <Component59 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component58 d={`M5 19h14M7 15.5 16.7 5.8a2.1 2.1 0 0 1 3 3L10 18.5 5.7 19.3 7 15.5Z`} /></Component59>;
  }
  function _Component4() {
    const Component60 = `path`;
    const Component61 = `path`;
    const Component62 = `svg`;
    return <Component62 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component60 d={`m12 3-2.2 6.8L3 12l6.8 2.2L12 21l2.2-6.8L21 12l-6.8-2.2L12 3Z`} /><Component61 d={`M16.5 3.5 17.8 7l3.7 1.2-3.7 1.2-1.3 3.6-1.2-3.6-3.8-1.2L15.3 7l1.2-3.5Z`} /></Component62>;
  }
  function _Component5() {
    const Component63 = `path`;
    const Component64 = `circle`;
    const Component65 = `svg`;
    return <Component65 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component63 d={`M12 21s6-4.8 6-11a6 6 0 1 0-12 0c0 6.2 6 11 6 11Z`} /><Component64 cx={`12`} cy={`10`} r={`2.1`} /></Component65>;
  }
  function Sr() {
    const Component66 = `path`;
    const Component67 = `path`;
    const Component68 = `svg`;
    return <Component68 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component66 d={`M5 10h14l-1-5H6l-1 5Zm1 0v8.5A1.5 1.5 0 0 0 7.5 20h9a1.5 1.5 0 0 0 1.5-1.5V10`} /><Component67 d={`M8 20v-6h8v6M5 10c.4 1.3 1.3 2 2.5 2s2.1-.7 2.5-2c.4 1.3 1.1 2 2 2s1.6-.7 2-2c.4 1.3 1.3 2 2.5 2s2.1-.7 2.5-2`} /></Component68>;
  }
  function Cr() {
    const Component69 = `path`;
    const Component70 = `svg`;
    return <Component70 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component69 d={`M6 6l12 12M18 6 6 18`} /></Component70>;
  }
  function TabPageShell({
    active: e,
    children: t,
    onOpenLBS: n,
    onStatusToneChange: r,
    showGuide: i = false
  }) {
    let [a, o] = (0, v.useState)(false);
    let [s, c] = (0, v.useState)({
      pressing: false,
      blurVal: 0,
      progress: 0
    });
    const Component71 = `div`;
    const Component72 = `div`;
    const Component73 = `div`;
    const Component74 = `div`;
    return <V.Fragment>{t}<BottomNav active={e} onOpenLBS={n} onCenterTap={() => o(true)} showGuide={i} onPressStateChange={c} />{s.pressing && <Component74 className={`tab-page-press-overlay`} style={{
        backdropFilter: `blur(${s.blurVal}px)`,
        WebkitBackdropFilter: `blur(${s.blurVal}px)`
      }}><Component71 className={`tab-page-halo tab-page-halo-1`} style={{
          transform: `translate(-50%, -50%) scale(${0.2 + s.progress * 2.2})`,
          opacity: s.progress * 0.55
        }} /><Component72 className={`tab-page-halo tab-page-halo-2`} style={{
          transform: `translate(-50%, -50%) scale(${0.1 + s.progress * 1.6})`,
          opacity: s.progress * 0.45
        }} /><Component73 className={`tab-page-halo tab-page-halo-3`} style={{
          transform: `translate(-50%, -50%) scale(${0.3 + s.progress * 2.8})`,
          opacity: s.progress * 0.3
        }} /></Component74>}{a && <PublisherOverlay onClose={() => o(false)} onCheckin={n} onStatusToneChange={r} />}</V.Fragment>;
  }
  var Tr = [{
    id: `home-left`,
    title: `被必玩榜狠狠拿捏！广州宠友+打卡党双快乐✨`,
    author: `杨小N_塘主`,
    likes: 11,
    image: `https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=420&h=560&fit=crop`,
    avatar: `https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=80&h=80&fit=crop`,
    ratio: `4 / 5`
  }, {
    id: `home-right`,
    title: `环境好味道赞！东方一串值得N刷的宝藏烧烤`,
    author: `junqi3`,
    level: `Lv8`,
    likes: `赞`,
    image: `https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=420&h=520&fit=crop`,
    avatar: `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=80&h=80&fit=crop`,
    ratio: `1 / 1.14`
  }, {
    id: `coffee-night`,
    title: `深夜也能坐一会儿，这家咖啡馆灯光太舒服`,
    author: `路过的栗子`,
    likes: 86,
    image: `https://images.unsplash.com/photo-1511920170033-f8396924c348?w=420&h=500&fit=crop`,
    avatar: `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop`,
    ratio: `4 / 4.7`
  }, {
    id: `hotpot`,
    title: `平凉路口碑火锅，牛油锅底香到离谱`,
    author: `吃饭要紧`,
    level: `Lv5`,
    likes: 128,
    image: `https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?w=420&h=560&fit=crop`,
    avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop`,
    ratio: `3 / 4`
  }, {
    id: `citywalk`,
    title: `外滩夜游路线整理，适合一个人慢慢走`,
    author: `旅行家小北`,
    likes: 672,
    image: `https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=420&h=420&fit=crop`,
    avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop`,
    ratio: `1 / 1`
  }, {
    id: `dessert`,
    title: `免费试吃后认真种草，甜品脑袋会爱`,
    author: `Littlccc`,
    likes: 894,
    image: `https://images.unsplash.com/photo-1488477181946-6428a0291777?w=420&h=500&fit=crop`,
    avatar: `https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop`,
    ratio: `4 / 4.8`
  }];

  APP.Cr = Cr;
  APP.Sr = Sr;
  APP.Tr = Tr;
  APP.BottomNavItem = BottomNavItem;
  APP.PublisherOverlay = PublisherOverlay;
  APP.TabPageShell = TabPageShell;
  APP._Component2 = _Component2;
  APP._Component3 = _Component3;
  APP._Component4 = _Component4;
  APP._Component5 = _Component5;
  APP._Component6 = _Component6;
  APP._Component7 = _Component7;
  APP.NotePublishStaticOverlay = NotePublishStaticOverlay;
  APP.BottomNav = BottomNav;
  APP._r = _r;
  APP.fr = fr;
  APP.pr = pr;
}
