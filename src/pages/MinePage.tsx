// MinePage
import type { LegacyAppNamespace } from '../types/legacy-app';
import type { LegacyAny } from '../types/legacy-runtime';

export default function registerMinePage(APP: LegacyAppNamespace) {
  const b = APP.b;
  const c = APP.c;
  const d = APP.d;
  const e = APP.e;
  const f = APP.f;
  const h = APP.h;
  const i = APP.i;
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
  const B = APP.B;
  const Fragment = APP.Fragment;
  const Qf = APP.Qf;
  const Qr = APP.Qr;
  const V = APP.V;
  const Xf = APP.Xf;
  const Zf = APP.Zf;
  const TabPageShell = APP.TabPageShell;
  const dl = APP.dl;
  const id = APP.id;
  const is = APP.is;
  const it = APP.it;
  const no = APP.no;
  const qa = APP.qa;
  const U = APP.U as typeof import('../data/shared-images').DEMO_IMAGE_URLS;
  function $f({
    onOpenLBS: e,
    onStatusToneChange: t,
    todayMood: n,
    todayMoodAt: r,
    onQuickMoodCheckin: i
  }) {
    let a = it();
    let o = cp(r);
    let s = t => {
      if (t.type === `more`) {
        e?.();
        return;
      }
      i?.(t);
    };
    const Component909 = `span`;
    const Component910 = `img`;
    const Component911 = `div`;
    const Component912 = `span`;
    const Component913 = `button`;
    const Component914 = `span`;
    const Component915 = `span`;
    const Component916 = `span`;
    const Component917 = `div`;
    const Component918 = `div`;
    const Component919 = `div`;
    const Component920 = `button`;
    const Component921 = `button`;
    const Component922 = `div`;
    const Component923 = `span`;
    const Component924 = `button`;
    const Component925 = `i`;
    const Component926 = `span`;
    const Component927 = `i`;
    const Component928 = `span`;
    const Component929 = `i`;
    const Component930 = `span`;
    const Component931 = `i`;
    const Component932 = `span`;
    const Component933 = `div`;
    const Component934 = `header`;
    const Component935 = `span`;
    const Component936 = `span`;
    const Component937 = `button`;
    const Component938 = `p`;
    const Component939 = `img`;
    const Component940 = `span`;
    const Component941 = `span`;
    const Component942 = `b`;
    const Component943 = `p`;
    const Component944 = `div`;
    const Component945 = `div`;
    const Component946 = `h2`;
    const Component947 = `img`;
    const Component948 = `span`;
    const Component949 = `em`;
    const Component950 = `button`;
    const Component951 = `div`;
    const Component952 = `span`;
    const Component953 = `strong`;
    const Component954 = `span`;
    const Component955 = `div`;
    const Component956 = `div`;
    const Component957 = `span`;
    const Component958 = `button`;
    const Component959 = `div`;
    const Component960 = `span`;
    const Component961 = `img`;
    const Component962 = `b`;
    const Component963 = `em`;
    const Component964 = `img`;
    const Component965 = `button`;
    const Component966 = `div`;
    const Component967 = `span`;
    const Component968 = `button`;
    const Component969 = `div`;
    const Component970 = `section`;
    const Component971 = `h3`;
    const Component972 = `button`;
    const Component973 = `div`;
    const Component974 = `strong`;
    const Component975 = `span`;
    const Component976 = `strong`;
    const Component977 = `span`;
    const Component978 = `div`;
    const Component979 = `div`;
    const Component980 = `div`;
    const Component981 = `img`;
    const Component982 = `img`;
    const Component983 = `img`;
    const Component984 = `div`;
    const Component985 = `div`;
    const Component986 = `article`;
    const Component987 = `span`;
    const Component988 = `h3`;
    const Component989 = `button`;
    const Component990 = `div`;
    const Component991 = `strong`;
    const Component992 = `i`;
    const Component993 = `span`;
    const Component994 = `strong`;
    const Component995 = `i`;
    const Component996 = `span`;
    const Component997 = `div`;
    const Component998 = `span`;
    const Component999 = `img`;
    const Component1000 = `b`;
    const Component1001 = `div`;
    const Component1002 = `img`;
    const Component1003 = `div`;
    const Component1004 = `article`;
    const Component1005 = `span`;
    const Component1006 = `span`;
    const Component1007 = `span`;
    const Component1008 = `span`;
    const Component1009 = `div`;
    const Component1010 = `h3`;
    const Component1011 = `p`;
    const Component1012 = `div`;
    const Component1013 = `article`;
    const Component1014 = `div`;
    const Component1015 = `section`;
    const Component1016 = `img`;
    const Component1017 = `div`;
    const Component1018 = `div`;
    const Component1019 = `div`;
    return <Component1019 className={`mine-page`}><Component1018 className={`mine-scroll`}><Component934 className={`mine-header`}><Component919 className={`mine-user`}><Component911 className={`mine-avatar-wrap`}><Component909 className={`mine-avatar-ribbon`}>{`点评榜大玩家`}</Component909><Component910 src={Xf.avatar} alt={``} /></Component911><Component918 className={`mine-user-main`}><Component913 className={`mine-name`} onClick={() => a(`/my-checkins`)}><Component912>{Xf.name}</Component912><_Component37 /></Component913><Component917 className={`mine-stats`}><Component914>{Xf.fans}{` 粉丝`}</Component914><Component915>{Xf.follows}{` 关注`}</Component915><Component916>{Xf.likes}{` 获赞`}</Component916></Component917></Component918></Component919><Component922 className={`mine-top-actions`}><Component920 aria-label={`客服`}><_Component38 /></Component920><Component921 aria-label={`设置`}><_Component39 /></Component921></Component922><Component924 className={`mine-home-link`}><Component923>{`个人主页`}</Component923><_Component37 /></Component924><Component933 className={`mine-badges`}><Component926><Component925 className={`mine-badge-level`}>{`Lv`}</Component925>{`Lv3`}</Component926><Component928><Component927>{`V`}</Component927>{`VIP`}</Component928><Component930><Component929 className={`mine-badge-medal`} />{`28枚`}</Component930><Component932><Component931 className={`mine-badge-member`} />{`普通会员`}</Component932></Component933></Component934><Component970 className={`mine-checkin-card`}><Component956 className={`mine-checkin-left`}><Component937 className={`mine-card-title`} onClick={() => a(`/my-checkins`)}><Component935 className={`mine-checkmark`}><_Component40 /></Component935><Component936>{`打卡`}</Component936></Component937><Component938>{`记录生活，收藏美好`}</Component938>{n ? <Component945 className={`mine-mood-state`}><Component940><Component939 src={n.picUrl} alt={``} /></Component940><Component944><Component942>{o}{`选择了`}<Component941 className={`mine-mood-label`} style={{
                    color: n.color
                  }}>{n.label}</Component941></Component942><Component943>{`继续转转，发现更多美好...`}</Component943></Component944></Component945> : <Component946>{`今天的你，是什么状态?`}</Component946>}{!n && <Component951 className={`mine-mood-row`}>{Zf.map(e => <Component950 className={e.type === `more` ? `is-more` : ``} onClick={() => s(e)} key={e.id}><Component948>{e.type === `more` ? <_Component41 /> : <Component947 src={e.picUrl} alt={``} />}</Component948><Component949>{e.label}</Component949></Component950>)}</Component951>}<Component955 className={`mine-checkin-count`}><Component952>{`累计打卡`}</Component952><Component953>{`222`}</Component953><Component954>{`次`}</Component954></Component955></Component956><Component969 className={`mine-recent`}><Component959 className={`mine-section-head`}><Component957>{`最近打卡`}</Component957><Component958 onClick={() => a(`/my-checkins`)}>{`查看全部 `}<_Component37 /></Component958></Component959><Component966 className={`mine-recent-strip`}>{Qf.map(e => <Component965 className={`mine-recent-card`} onClick={() => a(`/my-checkins`)} key={e.date}><Component960>{e.date}</Component960><Component962 style={{
                  color: e.mood.color
                }}><Component961 src={e.mood.picUrl} alt={``} />{e.mood.label}</Component962><Component963>{e.place}</Component963><Component964 src={e.image} alt={``} /></Component965>)}</Component966><Component968 className={`mine-record-btn`} onClick={() => a(`/footprint-camera`)}><_Component42 /><Component967>{`记录此刻`}</Component967></Component968></Component969></Component970><Component1015 className={`mine-grid`}><Component986 className={`mine-footprint-card`} onClick={() => a(`/checkin-map`)}><Component973 className={`mine-section-head`}><Component971><_Component43 />{`我的足迹`}</Component971><Component972>{`查看地图 `}<_Component37 /></Component972></Component973><Component978 className={`mine-foot-stats`}><Component975>{`足迹 `}<Component974>{`267`}</Component974>{` 个`}</Component975><Component977>{`点亮城市 `}<Component976>{`18`}</Component976>{` 座`}</Component977></Component978><Component984 className={`mine-mini-map`}><Component979 className={`mine-map-road road-a`} /><Component980 className={`mine-map-road road-b`} /><_Component44 className={`pin-a`} /><_Component44 className={`pin-b`} /><_Component44 className={`pin-c`} /><Component981 className={`mine-map-photo photo-a`} src={`https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=90&h=90&fit=crop`} alt={``} /><Component982 className={`mine-map-photo photo-b`} src={`https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=90&h=90&fit=crop`} alt={``} /><Component983 className={`mine-map-photo photo-c`} src={`https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=90&h=90&fit=crop`} alt={``} /></Component984><Component985 className={`mine-foot-route`}>{`过去7天，共解锁上海、揭阳的8个地点`}</Component985></Component986><Component1014 className={`mine-side-stack`}><Component1004 className={`mine-review-card`}><Component990 className={`mine-section-head`}><Component988>{`评价 `}<Component987 className={`mine-review-title-tail`}>{`(49)`}</Component987></Component988><Component989>{`查看全部 `}<_Component37 /></Component989></Component990><Component997 className={`mine-review-stats`}><Component993>{`浏览 `}<Component991>{`2007`}</Component991>{` 次 `}<Component992>{`+2`}</Component992></Component993><Component996>{`帮助 `}<Component994>{`460`}</Component994>{` 人 `}<Component995>{`+2`}</Component995></Component996></Component997><Component1003 className={`mine-latest-review`}><Component1001><Component998>{`最新评价`}</Component998><Component1000><Component999 src={B.excited.picUrl} alt={``} />{`超预期`}</Component1000></Component1001><Component1002 src={`https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=150&h=120&fit=crop`} alt={``} /></Component1003></Component1004><Component1013 className={`mine-taste-card`} onClick={() => a(`/emotion-heatmap`)}><Component1009 className={`mine-taste-wheel`}><Component1005 /><Component1006 /><Component1007 /><Component1008 /></Component1009><Component1012><Component1010>{`口味档案`}</Component1010><Component1011>{`已解锁12种口味`}</Component1011></Component1012></Component1013></Component1014></Component1015><Component1016 className={`mine-more`} src={`https://img.meituan.net/dpmobile/94f9977cf042592256a843dd3a97709487755.jpg.webp`} /><Component1017 className={`mine-bottom-space`} /></Component1018><TabPageShell active={`mine`} onOpenLBS={e} onStatusToneChange={t} /></Component1019>;
  }
  function _Component37() {
    const Component1020 = `path`;
    const Component1021 = `svg`;
    return <Component1021 viewBox={`0 0 16 16`} aria-hidden={`true`}><Component1020 d={`m6 3.5 4 4.5-4 4.5`} /></Component1021>;
  }
  function _Component40() {
    const Component1022 = `path`;
    const Component1023 = `svg`;
    return <Component1023 viewBox={`0 0 18 18`} aria-hidden={`true`}><Component1022 d={`m4.5 9.1 3 3 6-6.4`} /></Component1023>;
  }
  function _Component38() {
    const Component1024 = `path`;
    const Component1025 = `svg`;
    return <Component1025 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1024 d={`M5.5 13.5v-2.2a6.5 6.5 0 0 1 13 0v2.2m-13-.2h2.2v4.2H5.5a1.4 1.4 0 0 1-1.4-1.4v-1.4a1.4 1.4 0 0 1 1.4-1.4Zm13 0h-2.2v4.2h2.2a1.4 1.4 0 0 0 1.4-1.4v-1.4a1.4 1.4 0 0 0-1.4-1.4Zm-3.4 5.6c-.7.8-1.7 1.1-3.1 1.1`} /></Component1025>;
  }
  function _Component39() {
    const Component1026 = `path`;
    const Component1027 = `path`;
    const Component1028 = `svg`;
    return <Component1028 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1026 d={`M12 8.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Z`} /><Component1027 d={`M19.1 13.4c.08-.46.08-.94 0-1.4l2-1.5-2-3.5-2.4 1a8.4 8.4 0 0 0-1.2-.7L15.2 4h-4.4l-.4 3.3c-.42.2-.82.43-1.2.7l-2.4-1-2 3.5 2 1.5a8.2 8.2 0 0 0 0 1.4l-2 1.5 2 3.5 2.4-1c.38.27.78.5 1.2.7l.4 3.3h4.4l.4-3.3c.42-.2.82-.43 1.2-.7l2.4 1 2-3.5-2.1-1.5Z`} /></Component1028>;
  }
  function _Component42() {
    const Component1029 = `path`;
    const Component1030 = `circle`;
    const Component1031 = `svg`;
    return <Component1031 viewBox={`0 0 22 22`} aria-hidden={`true`}><Component1029 d={`M7.2 7.2 8.4 5h5.2l1.2 2.2h2.1a2 2 0 0 1 2 2v6.7a2 2 0 0 1-2 2H5.1a2 2 0 0 1-2-2V9.2a2 2 0 0 1 2-2h2.1Z`} /><Component1030 cx={`11`} cy={`12.4`} r={`3.1`} /></Component1031>;
  }
  function _Component43() {
    const Component1032 = `path`;
    const Component1033 = `circle`;
    const Component1034 = `svg`;
    return <Component1034 viewBox={`0 0 18 18`} aria-hidden={`true`}><Component1032 d={`M9 16s5-4.5 5-9A5 5 0 0 0 4 7c0 4.5 5 9 5 9Z`} /><Component1033 cx={`9`} cy={`7.2`} r={`1.8`} /></Component1034>;
  }
  function _Component44({
    className: e
  }) {
    const Component1035 = `span`;
    return <Component1035 className={`mine-map-pin ${e || ``}`}><_Component43 /></Component1035>;
  }
  function _Component41() {
    const Component1036 = `circle`;
    const Component1037 = `circle`;
    const Component1038 = `circle`;
    const Component1039 = `svg`;
    return <Component1039 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1036 cx={`6.5`} cy={`12`} r={`1.4`} /><Component1037 cx={`12`} cy={`12`} r={`1.4`} /><Component1038 cx={`17.5`} cy={`12`} r={`1.4`} /></Component1039>;
  }
  function cp(e) {
    if (!e) {
      return `刚刚`;
    }
    let t = Math.floor((Date.now() - e) / 60000);
    if (t < 1) {
      return `刚刚`;
    } else if (t < 60) {
      return `${t}分钟前`;
    } else {
      return `今天`;
    }
  }
  var lp = `/mock-receipt.svg`;
  function CheckinTimelineList({
    records: e,
    variant: t = `full`,
    onSupplementLocation: n,
    onSupplementMood: r,
    onOpenRecord: i,
    onOpenItem: a
  }) {
    let [o, s] = (0, v.useState)(null);
    let [c, l] = (0, v.useState)(null);
    let u = (0, v.useMemo)(() => fp(e), [e]);
    const Component1040 = `div`;
    return <V.Fragment><Component1040 className={`geo-timeline is-${t} ${u.length === 0 ? `is-empty` : ``}`} aria-label={`足迹时间线`}>{u.length > 0 ? u.map(e => <_Component45 record={e.record} variant={t} clusteredRecords={e.clusteredRecords} onSupplementLocation={n} onSupplementMood={r} onOpenRecord={i} onOpenItem={a} onExpenseOpen={s} onActionOpen={l} key={e.record.id} />) : <_Component46 />}</Component1040>{o && <Ep context={o} onClose={() => s(null)} />}{c && <Ap context={c} onClose={() => l(null)} />}</V.Fragment>;
  }
  function _Component45({
    record: e,
    variant: t = `full`,
    clusteredRecords: n = [],
    onSupplementLocation: r,
    onSupplementMood: i,
    onOpenRecord: a,
    onOpenItem: o,
    onExpenseOpen: s,
    onActionOpen: c
  }) {
    let l = t === `compact`;
    let u = e.emotion;
    let d = (e.linkedItems || []).filter(e => e.type === `note`);
    let f = pp(e);
    let p = d[0] || null;
    let m = e.coverImage || f?.image || p?.image;
    let h = !!f;
    let g = !h && d.length > 0;
    let _ = e.supplementedLocation?.name || f?.name || (g ? p?.name : e.geo?.name) || e.title;
    let v = e.supplementedLocation?.meta || f?.meta || e.geo?.meta || p?.meta;
    let y = h ? vp(f) : [];
    let b = u ? {
      "--geo-emotion": u.color,
      "--geo-emotion-soft": Sp(u.color)
    } : undefined;
    let x = _p({
      coverImage: m,
      emotion: u,
      hasPrimaryPoi: h,
      compact: l,
      record: e,
      onSupplementLocation: r,
      onSupplementMood: i
    });
    const Component1041 = `span`;
    const Component1042 = `strong`;
    const Component1043 = `span`;
    const Component1044 = `span`;
    const Component1045 = `div`;
    const Component1046 = `img`;
    const Component1047 = `img`;
    const Component1048 = `span`;
    const Component1049 = `h3`;
    const Component1050 = `p`;
    const Component1051 = `span`;
    const Component1052 = `div`;
    const Component1053 = `button`;
    const Component1054 = `div`;
    const Component1055 = `div`;
    const Component1056 = `p`;
    const Component1057 = `button`;
    const Component1058 = `div`;
    const Component1059 = `img`;
    const Component1060 = `span`;
    const Component1061 = `b`;
    const Component1062 = `em`;
    const Component1063 = `span`;
    const Component1064 = `button`;
    const Component1065 = `div`;
    const Component1066 = `div`;
    const Component1067 = `section`;
    const Component1068 = `div`;
    const Component1069 = `article`;
    return <Component1069 className={`geo-record ${u ? `has-emotion` : `needs-mood`} ${g ? `is-independent` : ``} ${l ? `is-compact` : ``}`} style={b}><Component1041 className={`geo-record-dot`} /><Component1045 className={`geo-record-date`}><Component1042>{e.date}</Component1042><Component1043>{e.weekday}</Component1043><Component1044>{e.time}</Component1044></Component1045><Component1068 className={`geo-record-content`}><Component1067 className={`geo-card`} role={`button`} tabIndex={0} aria-label={`查看${_}的打卡详情`} onClick={() => a?.(e)} onKeyDown={t => {
          if (t.key === `Enter` || t.key === ` `) {
            t.preventDefault();
            a?.(e);
          }
        }}><Component1055 className={`geo-card-top ${x.length === 1 ? `has-single-action` : ``}`}>{m ? <Component1046 className={`geo-card-cover`} src={m} alt={``} /> : <Component1048 className={`geo-mood-cover`}>{u?.picUrl ? <Component1047 src={u.picUrl} alt={``} /> : `?`}</Component1048>}<Component1052 className={`geo-card-copy`}><Component1049>{_}</Component1049><Component1050>{v}</Component1050>{u && <Component1051 className={`geo-emotion-line`}><_Component47 emotion={u} /></Component1051>}</Component1052><Component1054 className={`geo-top-actions`}>{x.map(e => <Component1053 className={e.className} type={`button`} aria-label={e.label} onClick={t => {
                t.stopPropagation();
                e.onClick();
              }} key={e.label}>{e.icon}</Component1053>)}</Component1054></Component1055>{!l && <Component1056 className={`geo-card-note`}>{e.title || e.summary}</Component1056>}{!l && h && <Component1058 className={`geo-behavior-row is-primary`}>{y.map(t => <Cp behavior={t} onClick={t.type === `expense` ? () => s({
              record: e,
              item: f,
              behavior: t
            }) : undefined} key={`${f.id}-${t.type}-${t.label}-${t.detail || ``}`} />)}<Component1057 className={`geo-behavior-add`} type={`button`} aria-label={`补充${f.name}的关联行为`} onClick={t => {
              t.stopPropagation();
              c({
                record: e,
                item: f
              });
            }}><Gp /></Component1057></Component1058>}{!l && d.length > 0 && <Component1066 className={`geo-note-stack`}>{d.map(t => <Component1065 className={`geo-note-link`} key={t.id}><Component1064 type={`button`} onClick={n => {
                n.stopPropagation();
                o?.(t, e);
              }}>{t.image ? <Component1059 className={`geo-note-cover`} src={t.image} alt={``} /> : <Component1060 className={`geo-note-cover is-empty`}><Wp /></Component1060>}<Component1063><Component1061>{`关联笔记`}</Component1061><Component1062>{t.name}</Component1062></Component1063><Np /></Component1064></Component1065>)}</Component1066>}</Component1067>{n.length > 0 && <_Component48 records={n} variant={t} onOpenRecord={a} />}</Component1068></Component1069>;
  }
  function fp(e = []) {
    let t = [];
    let n = new Map();
    e.forEach(e => {
      let r = e.clusterKey;
      if (!r) {
        t.push({
          record: e,
          clusteredRecords: []
        });
        return;
      }
      let i = n.get(r);
      if (i) {
        i.clusteredRecords.push(e);
        return;
      }
      let a = {
        record: e,
        clusteredRecords: []
      };
      n.set(r, a);
      t.push(a);
    });
    return t;
  }
  function pp(e) {
    let t = (e.linkedItems || []).filter(mp);
    if (!t.length) {
      return null;
    }
    if (e.primaryPoiId) {
      let n = t.find(t => t.poiId === e.primaryPoiId);
      if (n) {
        return n;
      }
    }
    return t[0];
  }
  function mp(e) {
    return e?.type === `merchant` || e?.type === `interest`;
  }
  function _Component46() {
    const Component1070 = `img`;
    const Component1071 = `strong`;
    const Component1072 = `p`;
    const Component1073 = `div`;
    return <Component1073 className={`geo-empty-state`}><Component1070 src={`https://img.meituan.net/dpmobile/82a074a427c016a7d4b76e2acaada156705313.png.webp`} alt={``} /><Component1071>{`这里还没有足迹`}</Component1071><Component1072>{`换个城市、心情或类型筛选看看。`}</Component1072></Component1073>;
  }
  function _Component48({
    records: e,
    variant: t = `full`,
    onOpenRecord: n
  }) {
    const Component1074 = `h4`;
    const Component1081 = `div`;
    const Component1082 = `section`;
    return <Component1082 className={`geo-cluster-group is-${t}`} aria-label={`同日相近足迹`}><Component1074>{`当天还打卡了附近的`}</Component1074><Component1081 className={`geo-cluster-rail`}>{e.map(e => {
          let t = pp(e);
          let r = (e.linkedItems || []).find(e => e.type === `note`);
          let i = e.coverImage || t?.image || r?.image;
          let a = t?.name || r?.name || e.geo?.name || e.title;
          let o = t?.meta || r?.meta || e.geo?.meta || e.summary;
          const Component1075 = `img`;
          const Component1076 = `span`;
          const Component1077 = `strong`;
          const Component1078 = `p`;
          const Component1079 = `span`;
          const Component1080 = `button`;
          return <Component1080 className={`geo-cluster-mini`} style={e.emotion ? {
            "--geo-emotion": e.emotion.color,
            "--geo-emotion-soft": Sp(e.emotion.color)
          } : undefined} type={`button`} onClick={() => n?.(e)} key={e.id}>{i ? <Component1075 src={i} alt={``} /> : <Component1076 className={`geo-cluster-empty-cover`}><Wp /></Component1076>}<Component1077>{a}</Component1077><Component1078>{o}</Component1078>{e.emotion && <Component1079 className={`geo-emotion-line`}><_Component47 emotion={e.emotion} /></Component1079>}</Component1080>;
        })}</Component1081></Component1082>;
  }
  function _p({
    coverImage: e,
    emotion: t,
    hasPrimaryPoi: n,
    compact: r,
    record: i,
    onSupplementLocation: a,
    onSupplementMood: o
  }) {
    let s = [];
    s.push({
      label: n ? `打卡` : `补充地点`,
      className: `is-location`,
      icon: <Fp />,
      onClick: () => a(i)
    });
    if (r) {
      return s;
    } else {
      if (!e) {
        s.push({
          label: `添加照片`,
          className: `is-photo`,
          icon: <Pp />,
          onClick: () => a(i)
        });
      }
      if (!t) {
        s.push({
          label: `补充心情`,
          className: `is-muted`,
          icon: <Ip />,
          onClick: () => o(i)
        });
      }
      return s.slice(0, 2);
    }
  }
  function vp(e) {
    return (e.relationBadges || []).map(t => yp(t, e)).filter(Boolean);
  }
  function yp(e, t) {
    let n = e.label || ``;
    let r = Number(n.match(/\d+/)?.[0] || 0);
    if (n.includes(`收藏`) || n.includes(`想去`)) {
      return {
        type: `favorite`,
        label: n.includes(`想去`) ? `想去` : `收藏`
      };
    }
    if (n.startsWith(`打卡`)) {
      return {
        type: `checkin`,
        label: `打卡`,
        detail: r > 1 ? `第${r}次打卡` : `首次打卡`
      };
    }
    if (n.startsWith(`评价`)) {
      return {
        type: `review`,
        label: `评价`,
        stars: 4
      };
    }
    if (n.startsWith(`问答`)) {
      let e = bp(t, r);
      return {
        type: e.kind,
        label: e.kind === `question` ? `提问` : `回答`,
        detail: xp(e.text)
      };
    }
    if (n.startsWith(`消费`)) {
      return {
        type: `expense`,
        label: `消费`,
        detail: n.replace(`消费`, ``).trim()
      };
    } else {
      return null;
    }
  }
  function bp(e, t) {
    let n = e.type === `interest` ? `几点出片` : `营业到几点`;
    if (t > 1) {
      return {
        kind: `answer`,
        text: e.type === `interest` ? `傍晚更好看` : `可订座位`
      };
    } else {
      return {
        kind: `question`,
        text: n
      };
    }
  }
  function xp(e) {
    if (e.length > 5) {
      return `${e.slice(0, 5)}...`;
    } else {
      return e;
    }
  }
  function Sp(e) {
    return `color-mix(in srgb, ${e}, #fff 94%)`;
  }
  function Cp({
    behavior: e,
    onClick: t
  }) {
    if (t) {
      const Component1083 = `button`;
      return <Component1083 className={`geo-behavior-chip is-${e.type}`} type={`button`} onClick={e => {
        e.stopPropagation();
        t(e);
      }}><_Component49 behavior={e} /></Component1083>;
    } else {
      const Component1084 = `span`;
      return <Component1084 className={`geo-behavior-chip is-${e.type}`}><_Component49 behavior={e} /></Component1084>;
    }
  }
  function _Component49({
    behavior: e
  }) {
    const Component1085 = `b`;
    const Component1086 = `em`;
    return <V.Fragment><Mp type={e.type} /><Component1085>{e.label}</Component1085>{e.stars ? <Tp count={e.stars} /> : null}{e.detail ? <Component1086>{e.detail}</Component1086> : null}</V.Fragment>;
  }
  function Tp({
    count: e
  }) {
    const Component1087 = `i`;
    const Component1088 = `span`;
    return <Component1088 className={`geo-rating-stars`} aria-label={`评价星级`}>{Array.from({
        length: 5
      }).map((t, n) => <Component1087 className={n < e ? `active` : ``} key={n} />)}</Component1088>;
  }
  function Ep({
    context: e,
    onClose: t
  }) {
    let [n, r] = (0, v.useState)(`orders`);
    let [i, a] = (0, v.useState)(false);
    let [o, s] = (0, v.useState)(false);
    let [c, l] = (0, v.useState)(``);
    let u = e.behavior.detail || `¥42`;
    let d = Op(e.item);
    let f = `DP${e.record.date.replace(/\D/g, ``)}${e.record.time.replace(`:`, ``)}`;
    let p = () => {
      a(true);
      window.setTimeout(t, 220);
    };
    const Component1089 = `button`;
    const Component1090 = `h3`;
    const Component1091 = `button`;
    const Component1092 = `header`;
    const Component1093 = `button`;
    const Component1094 = `button`;
    const Component1095 = `div`;
    const Component1096 = `span`;
    const Component1097 = `strong`;
    const Component1098 = `p`;
    const Component1099 = `em`;
    const Component1100 = `div`;
    const Component1101 = `b`;
    const Component1102 = `article`;
    const Component1103 = `div`;
    const Component1104 = `img`;
    const Component1105 = `b`;
    const Component1106 = `span`;
    const Component1107 = `header`;
    const Component1108 = `strong`;
    const Component1109 = `p`;
    const Component1110 = `i`;
    const Component1111 = `dt`;
    const Component1112 = `dd`;
    const Component1113 = `div`;
    const Component1114 = `dt`;
    const Component1115 = `dd`;
    const Component1116 = `div`;
    const Component1117 = `dl`;
    const Component1118 = `div`;
    const Component1119 = `span`;
    const Component1120 = `b`;
    const Component1121 = `footer`;
    const Component1122 = `article`;
    const Component1123 = `button`;
    const Component1124 = `div`;
    const Component1125 = `section`;
    const Component1126 = `div`;
    return <Component1126 className={`geo-modal-layer ${i ? `is-closing` : ``}`}><Component1089 className={`geo-modal-backdrop`} type={`button`} aria-label={`关闭消费浮层`} onClick={p} /><Component1125 className={`geo-evidence-sheet`} aria-label={`关联消费`}><Component1092><Component1090>{`关联消费`}</Component1090><Component1091 type={`button`} aria-label={`关闭`} onClick={p}>{`×`}</Component1091></Component1092><Component1095 className={`geo-evidence-tabs`}><Component1093 className={n === `orders` ? `active` : ``} type={`button`} onClick={() => r(`orders`)}>{`订单`}</Component1093><Component1094 className={n === `receipts` ? `active` : ``} type={`button`} onClick={() => r(`receipts`)}>{`小票`}</Component1094></Component1095>{n === `orders` ? <Component1103 className={`geo-evidence-body`}><Component1102 className={`geo-order-card`}><Component1096><Vp /></Component1096><Component1100><Component1097>{e.item.name}</Component1097><Component1098>{`订单 `}{f}</Component1098><Component1099>{`已关联本次打卡`}</Component1099></Component1100><Component1101>{u}</Component1101></Component1102></Component1103> : <Component1124 className={`geo-evidence-body`}><Component1122 className={`geo-receipt-preview`}><Component1118 className={`geo-receipt-image`} role={`img`} aria-label={`${d}预览`}><Component1104 src={kp()} alt={`${d}照片`} /><Component1107><Component1105>{d}</Component1105><Component1106>{f}</Component1106></Component1107><Component1108>{e.item.name}</Component1108><Component1109>{e.record.date}{` `}{e.record.time}</Component1109><Component1110 /><Component1117><Component1113><Component1111>{`关联事件`}</Component1111><Component1112>{e.record.title}</Component1112></Component1113><Component1116><Component1114>{`凭证状态`}</Component1114><Component1115>{c || `已沉淀`}</Component1115></Component1116></Component1117></Component1118><Component1121><Component1119>{`金额`}</Component1119><Component1120>{u}</Component1120></Component1121></Component1122><Component1123 className={`geo-receipt-add`} type={`button`} onClick={() => s(true)}><Hp />{c ? `已补充：${c}` : `补充凭证`}</Component1123></Component1124>}{o && <Dp proofName={d} itemName={e.item.name} onClose={() => s(false)} onComplete={e => {
          l(e);
          s(false);
        }} />}</Component1125></Component1126>;
  }
  function Dp({
    proofName: e,
    itemName: t,
    onClose: n,
    onComplete: r
  }) {
    let [i, a] = (0, v.useState)(e);
    const Component1127 = `button`;
    const Component1128 = `button`;
    const Component1129 = `strong`;
    const Component1130 = `button`;
    const Component1131 = `header`;
    const Component1132 = `span`;
    const Component1133 = `b`;
    const Component1134 = `em`;
    const Component1135 = `button`;
    const Component1136 = `div`;
    const Component1137 = `section`;
    const Component1138 = `div`;
    return <Component1138 className={`geo-proof-layer`}><Component1127 className={`geo-proof-backdrop`} type={`button`} aria-label={`关闭补充凭证`} onClick={n} /><Component1137 className={`geo-proof-sheet`} aria-label={`补充凭证`}><Component1131><Component1128 type={`button`} onClick={n}>{`取消`}</Component1128><Component1129>{`补充凭证`}</Component1129><Component1130 type={`button`} onClick={() => r(i)}>{`完成`}</Component1130></Component1131><Component1136 className={`geo-proof-options`}>{[{
            id: `小票`,
            label: `选择沉淀小票`,
            desc: t,
            icon: <Hp />
          }, {
            id: `拍照凭证`,
            label: `拍照上传`,
            desc: `补一张新的消费凭证`,
            icon: <Pp />
          }, {
            id: `发票`,
            label: `补充发票`,
            desc: `关联本次消费的发票`,
            icon: <Hp />
          }, {
            id: `票据`,
            label: `关联票据`,
            desc: `机票、火车票或其他票据`,
            icon: <Up />
          }].map(e => <Component1135 className={i === e.id ? `active` : ``} type={`button`} onClick={() => a(e.id)} key={e.id}><Component1132>{e.icon}</Component1132><Component1133>{e.label}</Component1133><Component1134>{e.desc}</Component1134></Component1135>)}</Component1136></Component1137></Component1138>;
  }
  function Op(e) {
    let t = e.relationBadges?.find(e => /小票|发票|机票|火车票|票据/.test(e.label || ``));
    if (t) {
      if ((t.label || ``).includes(`发票`)) {
        return `发票`;
      } else if ((t.label || ``).includes(`机票`)) {
        return `机票`;
      } else if ((t.label || ``).includes(`火车票`)) {
        return `火车票`;
      } else {
        return `小票`;
      }
    } else {
      return `小票`;
    }
  }
  function kp() {
    return lp;
  }
  function Ap({
    context: e,
    onClose: t
  }) {
    let n = [{
      label: `去提问`,
      desc: `向去过 ${e.item.name} 的人问一句`,
      icon: <Bp />
    }, {
      label: `去评价`,
      desc: `补一条口味、环境或体验`,
      icon: <_Component50 />
    }, {
      label: `去打卡`,
      desc: `再记录一次到访`,
      icon: <Rp />
    }, {
      label: `补充小票`,
      desc: `把消费绑定到这次打卡`,
      icon: <Hp />
    }];
    const Component1139 = `button`;
    const Component1140 = `h3`;
    const Component1141 = `button`;
    const Component1142 = `header`;
    const Component1143 = `span`;
    const Component1144 = `strong`;
    const Component1145 = `em`;
    const Component1146 = `button`;
    const Component1147 = `div`;
    const Component1148 = `section`;
    const Component1149 = `div`;
    return <Component1149 className={`geo-modal-layer`}><Component1139 className={`geo-modal-backdrop`} type={`button`} aria-label={`关闭补充浮层`} onClick={t} /><Component1148 className={`geo-action-sheet`} aria-label={`补充关联行为`}><Component1142><Component1140>{`补充关联行为`}</Component1140><Component1141 type={`button`} aria-label={`关闭`} onClick={t}>{`×`}</Component1141></Component1142><Component1147>{n.map(e => <Component1146 type={`button`} onClick={t} key={e.label}><Component1143>{e.icon}</Component1143><Component1144>{e.label}</Component1144><Component1145>{e.desc}</Component1145></Component1146>)}</Component1147></Component1148></Component1149>;
  }
  function _Component47({
    emotion: e
  }) {
    const Component1150 = `img`;
    const Component1151 = `b`;
    const Component1152 = `span`;
    return <Component1152 className={`geo-emotion-token`}><Component1150 src={e.picUrl} alt={``} /><Component1151>{e.label}</Component1151></Component1152>;
  }
  function Mp({
    type: e
  }) {
    if (e === `favorite`) {
      return <Lp />;
    } else if (e === `checkin`) {
      return <Rp />;
    } else if (e === `review`) {
      return <_Component50 />;
    } else if (e === `question` || e === `answer`) {
      return <Bp />;
    } else if (e === `expense`) {
      return <Vp />;
    } else {
      return <Hp />;
    }
  }
  function Np() {
    const Component1153 = `path`;
    const Component1154 = `svg`;
    return <Component1154 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1153 d={`m9 5 7 7-7 7`} /></Component1154>;
  }
  function Pp() {
    const Component1155 = `rect`;
    const Component1156 = `path`;
    const Component1157 = `circle`;
    const Component1158 = `path`;
    const Component1159 = `svg`;
    return <Component1159 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1155 x={`4`} y={`7`} width={`16`} height={`12`} rx={`2`} /><Component1156 d={`m8 7 1.4-2h4.4L15 7`} /><Component1157 cx={`11`} cy={`13`} r={`2.5`} /><Component1158 d={`M18 4.5v5M15.5 7h5`} /></Component1159>;
  }
  function Fp() {
    const Component1160 = `path`;
    const Component1161 = `circle`;
    const Component1162 = `path`;
    const Component1163 = `svg`;
    return <Component1163 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1160 d={`M12 21s5.8-5.5 5.8-10.2A5.8 5.8 0 0 0 6.2 10.8C6.2 15.5 12 21 12 21Z`} /><Component1161 cx={`12`} cy={`10.8`} r={`1.8`} /><Component1162 d={`M18.3 5.3v5M15.8 7.8h5`} /></Component1163>;
  }
  function Ip() {
    const Component1164 = `circle`;
    const Component1165 = `path`;
    const Component1166 = `path`;
    const Component1167 = `svg`;
    return <Component1167 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1164 cx={`11`} cy={`12`} r={`7.2`} /><Component1165 d={`M8.4 10h.1M13.5 10h.1M8.6 14.2c1.4 1.4 3.7 1.4 5 0`} /><Component1166 d={`M18.4 4.8v5M15.9 7.3h5`} /></Component1167>;
  }
  function Lp() {
    const Component1168 = `path`;
    const Component1169 = `svg`;
    return <Component1169 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1168 d={`m12 4 2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 9.3l5-.7L12 4Z`} /></Component1169>;
  }
  function Rp() {
    const Component1170 = `circle`;
    const Component1171 = `circle`;
    const Component1172 = `svg`;
    return <Component1172 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1170 cx={`12`} cy={`12`} r={`7`} /><Component1171 cx={`12`} cy={`12`} r={`2.4`} /></Component1172>;
  }
  function _Component50() {
    const Component1173 = `path`;
    const Component1174 = `path`;
    const Component1175 = `svg`;
    return <Component1175 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1173 d={`M5 6.8A2.8 2.8 0 0 1 7.8 4h8.4A2.8 2.8 0 0 1 19 6.8v5.8a2.8 2.8 0 0 1-2.8 2.8H11l-4.2 3.2v-3.2A2.8 2.8 0 0 1 5 12.6Z`} /><Component1174 d={`m12 7.2.9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2L9.1 9.3l2-.3.9-1.8Z`} /></Component1175>;
  }
  function Bp() {
    const Component1176 = `circle`;
    const Component1177 = `path`;
    const Component1178 = `path`;
    const Component1179 = `svg`;
    return <Component1179 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1176 cx={`12`} cy={`12`} r={`8`} /><Component1177 d={`M9.8 9.8a2.3 2.3 0 1 1 3.6 1.9c-.9.6-1.4 1.1-1.4 2.1`} /><Component1178 d={`M12 17h.1`} /></Component1179>;
  }
  function Vp() {
    const Component1180 = `path`;
    const Component1181 = `path`;
    const Component1182 = `circle`;
    const Component1183 = `svg`;
    return <Component1183 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1180 d={`M4 7.5A2.5 2.5 0 0 1 6.5 5H18v14H6.5A2.5 2.5 0 0 1 4 16.5v-9Z`} /><Component1181 d={`M14 12h6v4h-6a2 2 0 0 1 0-4Z`} /><Component1182 cx={`16`} cy={`14`} r={`.8`} /></Component1183>;
  }
  function Hp() {
    const Component1184 = `path`;
    const Component1185 = `path`;
    const Component1186 = `svg`;
    return <Component1186 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1184 d={`M7 4h10v16l-2-1.2-2 1.2-2-1.2-2 1.2-2-1.2V4Z`} /><Component1185 d={`M9.5 8h5M9.5 11.5h5M9.5 15h3`} /></Component1186>;
  }
  function Up() {
    const Component1187 = `path`;
    const Component1188 = `path`;
    const Component1189 = `svg`;
    return <Component1189 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1187 d={`M5 7.5A2.5 2.5 0 0 1 7.5 5h9A2.5 2.5 0 0 1 19 7.5v2.1a2.4 2.4 0 0 0 0 4.8v2.1a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 16.5v-2.1a2.4 2.4 0 0 0 0-4.8V7.5Z`} /><Component1188 d={`M10 8.2h4M10 12h4M10 15.8h4`} /></Component1189>;
  }
  function Wp() {
    const Component1190 = `path`;
    const Component1191 = `path`;
    const Component1192 = `svg`;
    return <Component1192 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1190 d={`M6 4h9l3 3v13H6Z`} /><Component1191 d={`M14 4v4h4M9 11h6M9 14.5h6M9 18h3`} /></Component1192>;
  }
  function Gp() {
    const Component1193 = `path`;
    const Component1194 = `svg`;
    return <Component1194 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1193 d={`M12 5v14M5 12h14`} /></Component1194>;
  }
  var Kp = `#FF6633`;
  var qp = 5;
  var Jp = [{
    id: `checkin`,
    label: `补充足迹`,
    color: Kp,
    icon: <_Component51 />
  }, {
    id: `review`,
    label: `写评价`,
    color: Kp,
    icon: <_Component52 />
  }, {
    id: `note`,
    label: `发笔记`,
    color: Kp,
    icon: <_Component53 />
  }];
  var Yp = [{
    id: `all`,
    label: `全部`,
    icon: <_Component54 />
  }, {
    id: `food`,
    label: `美食`,
    icon: <_Component55 />
  }, {
    id: `shop`,
    label: `购物`,
    icon: <_Component56 />
  }, {
    id: `coffee`,
    label: `咖啡`,
    icon: <_Component57 />
  }, {
    id: `view`,
    label: `景点`,
    icon: <_Component58 />
  }, {
    id: `fun`,
    label: `休娱`,
    icon: <_Component59 />
  }];
  var Xp = [{
    id: `hub`,
    category: `shop`,
    name: `互联宝地`,
    image: `https://img.meituan.net/dpmobile/f30d8a9c1b503b2f85e5b58617c6cae8409044.jpg.webp`,
    tags: `商场 | 平凉路 / 东外滩`,
    heat: `248 人打卡`,
    distance: `<100m`
  }, {
    id: `noodle`,
    category: `food`,
    name: `阿佑鲜烫牛肉米线`,
    image: `https://img.meituan.net/dpmobile/271ddcff425fb94a91ef4eaf2064807f184415.png.webp`,
    tags: `美食 | 米线`,
    heat: `132 人打卡`,
    distance: `120m`
  }, {
    id: `coffee`,
    category: `coffee`,
    name: `Peet's Coffee 皮爷咖啡`,
    image: `https://img.meituan.net/dpmobile/c8801a97e312e2b02a32d541d14e70fc264307.png.webp`,
    tags: `咖啡厅 | 平凉路 / 东外滩`,
    heat: `96 人打卡`,
    distance: `120m`
  }, {
    id: `fish`,
    category: `shop`,
    name: `盒马鲜生（东外滩店）`,
    image: `https://img.meituan.net/dpmobile/a883529e65d4ff5869cb2668774980363919603.jpg.webp`,
    tags: `超市 | 平凉路 / 东外滩`,
    heat: `195 人打卡`,
    distance: `180m`
  }, {
    id: `market`,
    category: `shop`,
    name: `东方渔人码头`,
    image: `https://img.meituan.net/dpmobile/fcc1edc684d831784f12a4a46058e3391331199.png.webp`,
    tags: `商圈 | 平凉路 / 东外滩`,
    heat: `286 人打卡`,
    distance: `260m`
  }, {
    id: `ramen`,
    category: `food`,
    name: `一兰风味拉面小馆`,
    image: `https://img.meituan.net/dpmobile/1bc7e8169842bc09eef05ae929151c822282547.png.webp`,
    tags: `美食 | 日式拉面`,
    heat: `74 人打卡`,
    distance: `310m`
  }, {
    id: `park`,
    category: `view`,
    name: `杨浦滨江步道`,
    image: `https://img.meituan.net/dpmobile/98fbc183ec7c2ef0aab531e464bbaa57570187.jpg.webp`,
    tags: `景点 | 江景步道`,
    heat: `412 人打卡`,
    distance: `360m`
  }, {
    id: `bakery`,
    category: `food`,
    name: `野火面包房`,
    image: `https://img.meituan.net/dpmobile/be6784850ba900e89bd9c7f0f8467fa41045426.png.webp`,
    tags: `美食 | 面包甜点`,
    heat: `88 人打卡`,
    distance: `420m`
  }, {
    id: `bookstore`,
    category: `fun`,
    name: `晓书馆·东外滩店`,
    image: `https://img.meituan.net/dpmobile/a8af3c7462fe4c067f6b889a44490d272908300.png.webp`,
    tags: `休娱 | 书店`,
    heat: `53 人打卡`,
    distance: `480m`
  }, {
    id: `tea`,
    category: `coffee`,
    name: `茶百道 香草锡兰奶`,
    image: `https://img.meituan.net/dpmobile/271ddcff425fb94a91ef4eaf2064807f184415.png`,
    tags: `茶饮 | 平凉路`,
    heat: `167 人打卡`,
    distance: `520m`
  }, {
    id: `gallery`,
    category: `fun`,
    name: `八埭头滨江艺术空间`,
    image: `https://img.meituan.net/dpmobile/9d29b6d60463ad593f2de02a31c51c454928523.png.webp`,
    tags: `休娱 | 展览`,
    heat: `119 人打卡`,
    distance: `680m`
  }, {
    id: `hotpot`,
    category: `food`,
    name: `平凉路口碑火锅`,
    image: `https://img.meituan.net/dpmobile/a883529e65d4ff5869cb2668774980363919603.jpg`,
    tags: `美食 | 火锅`,
    heat: `225 人打卡`,
    distance: `760m`
  }, {
    id: `river-cafe`,
    category: `coffee`,
    name: `江边咖啡计划`,
    image: `https://img.meituan.net/dpmobile/c8801a97e312e2b02a32d541d14e70fc264307.png`,
    tags: `咖啡厅 | 江景`,
    heat: `143 人打卡`,
    distance: `830m`
  }, {
    id: `cinema`,
    category: `fun`,
    name: `百丽宫影城（滨江店）`,
    image: `https://img.meituan.net/dpmobile/c938986023e116e5141b7393ee359e971089033.png.webp`,
    tags: `休娱 | 电影院`,
    heat: `91 人打卡`,
    distance: `920m`
  }, {
    id: `bridge`,
    category: `view`,
    name: `杨浦大桥观景点`,
    image: `https://img.meituan.net/dpmobile/814d796a0cceba66fec136ce8066ae7b6144416.png.webp`,
    tags: `景点 | 城市地标`,
    heat: `358 人打卡`,
    distance: `1.1km`
  }];
  var Zp = [`https://img.meituan.net/dpmobile/f30d8a9c1b503b2f85e5b58617c6cae8409044.jpg`, `https://img.meituan.net/dpmobile/271ddcff425fb94a91ef4eaf2064807f184415.png`, `https://img.meituan.net/dpmobile/814d796a0cceba66fec136ce8066ae7b6144416.png`, `https://img.meituan.net/dpmobile/c8801a97e312e2b02a32d541d14e70fc264307.png`, `https://img.meituan.net/dpmobile/a883529e65d4ff5869cb2668774980363919603.jpg`, `https://img.meituan.net/dpmobile/fcc1edc684d831784f12a4a46058e3391331199.png`, `https://img.meituan.net/dpmobile/1bc7e8169842bc09eef05ae929151c822282547.png`, `https://img.meituan.net/dpmobile/98fbc183ec7c2ef0aab531e464bbaa57570187.jpg`];
  function Qp({
    defaultTab: e = `checkin`,
    checkinActionLabel: t = `打卡`,
    onClose: n,
    onComplete: r
  }) {
    let [i, a] = (0, v.useState)(e);
    let [o, s] = (0, v.useState)([0, 1, 2, 3]);
    let c = (0, v.useMemo)(() => Jp.find(e => e.id === i) || Jp[0], [i]);
    let l = (e, t) => {
      r?.(e, t);
      n?.();
    };
    const Component1195 = `div`;
    const Component1196 = `div`;
    const Component1197 = `button`;
    const Component1198 = `span`;
    const Component1199 = `button`;
    const Component1200 = `nav`;
    const Component1201 = `div`;
    const Component1202 = `div`;
    const Component1203 = `section`;
    return <Component1203 className={`footprint-composer`} aria-label={`补充足迹发布浮层`}><Component1195 className={`footprint-composer-backdrop`} onClick={n} /><Component1202 className={`footprint-composer-sheet`} style={{
        "--composer-accent": c.color
      }}><Component1196 className={`footprint-composer-handle`} aria-hidden={`true`} /><Component1197 className={`footprint-composer-close`} type={`button`} aria-label={`关闭`} onClick={n}><_m /></Component1197><Component1200 className={`footprint-composer-tabs`} aria-label={`发布类型`}>{Jp.map(e => <Component1199 className={i === e.id ? `is-active` : ``} type={`button`} style={{
            "--tab-accent": e.color
          }} onClick={() => a(e.id)} key={e.id}>{e.icon}<Component1198>{e.label}</Component1198></Component1199>)}</Component1200><Component1201 className={`footprint-composer-body is-${i}`}>{i === `checkin` && <$p actionLabel={t} onComplete={e => l(t === `补充` ? `已补充地点` : `已留下足迹`, e)} />}{i === `review` && <_Component60 onComplete={() => l(`评价已发布`)} />}{i === `note` && <_Component61 selectedPhotos={o} onTogglePhoto={e => {
            s(t => t.includes(e) ? t.filter(t => t !== e) : t.length >= 9 ? t : [...t, e]);
          }} onComplete={() => l(`笔记已进入编辑`)} />}</Component1201></Component1202></Component1203>;
  }
  function $p({
    actionLabel: e = `打卡`,
    onComplete: t
  }) {
    let [n, r] = (0, v.useState)(`all`);
    let [i, a] = (0, v.useState)(``);
    let [o, s] = (0, v.useState)(qp);
    let [c, l] = (0, v.useState)(false);
    let [u, d] = (0, v.useState)({
      placeId: null,
      phase: `idle`
    });
    let f = (0, v.useRef)(null);
    let p = (0, v.useRef)(null);
    let m = (0, v.useRef)(null);
    let h = (0, v.useRef)([]);
    let g = u.phase !== `idle`;
    let _ = (0, v.useMemo)(() => {
      let e = i.trim().toLowerCase();
      return Xp.filter(t => {
        let r = n === `all` || t.category === n;
        let i = !e || `${t.name} ${t.tags}`.toLowerCase().includes(e);
        return r && i;
      });
    }, [n, i]);
    let y = _.slice(0, o);
    let b = o < _.length;
    (0, v.useEffect)(() => () => {
      h.current.forEach(e => clearTimeout(e));
      window.clearTimeout(m.current);
    }, []);
    (0, v.useEffect)(() => {
      let e = f.current;
      let t = p.current;
      if (!e || !t || !b || c) {
        return;
      }
      let n = new IntersectionObserver(e => {
        if (e[0]?.isIntersecting) {
          l(true);
          window.clearTimeout(m.current);
          m.current = window.setTimeout(() => {
            s(e => Math.min(e + qp, _.length));
            l(false);
          }, 520);
        }
      }, {
        root: e,
        rootMargin: `72px 0px`
      });
      n.observe(t);
      return () => n.disconnect();
    }, [_.length, b, c]);
    let x = e => {
      if (!g) {
        d({
          placeId: e.id,
          phase: `loading`
        });
        h.current.push(window.setTimeout(() => {
          d({
            placeId: e.id,
            phase: `success`
          });
        }, 1000));
        h.current.push(window.setTimeout(() => {
          t?.(e);
        }, 1700));
      }
    };
    let S = e => {
      r(e);
      s(qp);
      l(false);
      window.clearTimeout(m.current);
      f.current?.scrollTo({
        top: 0
      });
    };
    const Component1204 = `input`;
    const Component1205 = `label`;
    const Component1206 = `button`;
    const Component1207 = `div`;
    const Component1208 = `span`;
    const Component1209 = `button`;
    const Component1210 = `div`;
    const Component1211 = `strong`;
    const Component1212 = `button`;
    const Component1213 = `header`;
    const Component1226 = `div`;
    const Component1227 = `div`;
    const Component1228 = `span`;
    const Component1229 = `div`;
    const Component1230 = `div`;
    const Component1231 = `section`;
    return <Component1231 className={`composer-pane composer-checkin-pane`}><Component1207 className={`composer-search-row`}><Component1205 className={`composer-search`} aria-label={`搜索地点`}><_Component62 /><Component1204 value={i} placeholder={`搜索地点、商户或地址`} onChange={e => {
            a(e.target.value);
            s(qp);
            l(false);
            window.clearTimeout(m.current);
            f.current?.scrollTo({
              top: 0
            });
          }} /></Component1205><Component1206 className={`composer-locate`} type={`button`}><_Component63 />{`定位`}</Component1206></Component1207><Component1210 className={`composer-category-row`} aria-label={`地点分类`}>{Yp.map(e => <Component1209 className={n === e.id ? `is-active` : ``} type={`button`} onClick={() => S(e.id)} key={e.id}>{e.icon}<Component1208>{e.label}</Component1208></Component1209>)}</Component1210><Component1213 className={`composer-section-head`}><Component1211>{`附近地点`}</Component1211><Component1212 type={`button`}>{`智能排序`}<_Component64 /></Component1212></Component1213><Component1230 className={`composer-place-scroll`} ref={f}><Component1226 className={`composer-place-list`}>{y.map(t => {
            let n = u.placeId === t.id;
            let r = n && u.phase === `loading`;
            let i = n && u.phase === `success`;
            const Component1214 = `img`;
            const Component1215 = `strong`;
            const Component1216 = `p`;
            const Component1217 = `span`;
            const Component1218 = `div`;
            const Component1219 = `span`;
            const Component1220 = `span`;
            const Component1221 = `span`;
            const Component1222 = `button`;
            const Component1223 = `small`;
            const Component1224 = `div`;
            const Component1225 = `article`;
            return <Component1225 className={`composer-place-row ${g && !n ? `is-muted` : ``}`} key={t.id}><Component1214 src={t.image} alt={``} /><Component1218><Component1215>{t.name}</Component1215><Component1216>{t.tags}</Component1216><Component1217 className={`composer-place-heat`}><_Component65 />{t.heat}</Component1217></Component1218><Component1224 className={`composer-place-action`}><Component1222 className={`composer-checkin-btn ${n ? `is-active` : ``} ${r ? `is-loading` : ``} ${i ? `is-success` : ``}`} type={`button`} disabled={g} onClick={() => x(t)}>{r ? <V.Fragment><Component1219 className={`composer-checkin-spinner`} /><Component1220>{e}{`中`}</Component1220></V.Fragment> : i ? <Component1221 className={`composer-checkin-success-icon`}><_Component66 /></Component1221> : e}</Component1222><Component1223 className={`composer-place-distance`}>{t.distance}</Component1223></Component1224></Component1225>;
          })}</Component1226>{y.length === 0 && <Component1227 className={`composer-place-empty`}>{`没有找到匹配地点`}</Component1227>}{b && <Component1229 ref={p} className={`composer-infinite-loader ${c ? `is-loading` : ``}`} aria-label={c ? `正在加载更多地点` : `继续加载附近地点`}><Component1228 className={`composer-checkin-spinner`} />{c ? `正在加载更多地点...` : `继续下拉查看更多地点`}</Component1229>}</Component1230></Component1231>;
  }
  function _Component60({
    onComplete: e
  }) {
    const Component1232 = `img`;
    const Component1233 = `strong`;
    const Component1234 = `p`;
    const Component1235 = `div`;
    const Component1236 = `button`;
    const Component1237 = `div`;
    const Component1238 = `strong`;
    const Component1239 = `p`;
    const Component1240 = `i`;
    const Component1241 = `div`;
    const Component1242 = `div`;
    const Component1243 = `strong`;
    const Component1244 = `textarea`;
    const Component1245 = `span`;
    const Component1246 = `label`;
    const Component1247 = `strong`;
    const Component1248 = `span`;
    const Component1249 = `header`;
    const Component1250 = `img`;
    const Component1251 = `button`;
    const Component1252 = `div`;
    const Component1253 = `div`;
    const Component1254 = `span`;
    const Component1255 = `input`;
    const Component1256 = `i`;
    const Component1257 = `label`;
    const Component1258 = `button`;
    const Component1259 = `p`;
    const Component1260 = `section`;
    return <Component1260 className={`composer-pane composer-review-pane`}><Component1237 className={`composer-current-place`}><Component1232 src={`https://img.meituan.net/dpmobile/f30d8a9c1b503b2f85e5b58617c6cae8409044.jpg`} alt={``} /><Component1235><Component1233>{`互联宝地`}</Component1233><Component1234>{`商场 | 平凉路 / 东外滩`}</Component1234></Component1235><Component1236 type={`button`}>{`切换地点`}</Component1236></Component1237><Component1242 className={`composer-field-block`}><Component1238>{`评分`}</Component1238><Component1239>{`点击星星评分`}</Component1239><Component1241 className={`composer-stars`} aria-label={`评分 0 星`}>{Array.from({
            length: 5
          }, (e, t) => <Component1240 key={t}>{`★`}</Component1240>)}</Component1241></Component1242><Component1246 className={`composer-review-text`}><Component1243>{`写下你的真实体验`}</Component1243><Component1244 maxLength={`300`} placeholder={`分享你的消费体验、推荐菜品、服务环境等...`} /><Component1245>{`0/300`}</Component1245></Component1246><Component1253 className={`composer-photo-strip`}><Component1249><Component1247>{`添加照片`}</Component1247><Component1248>{`上传真实照片更有帮助`}</Component1248></Component1249><Component1252>{Zp.slice(0, 3).map(e => <Component1250 src={e} alt={``} key={e} />)}<Component1251 type={`button`}><_Component67 />{`添加`}</Component1251></Component1252></Component1253><Component1257 className={`composer-anonymous`}><Component1254>{`匿名评价`}</Component1254><Component1255 type={`checkbox`} /><Component1256 /></Component1257><Component1258 className={`composer-primary-cta is-review`} type={`button`} onClick={e}>{`发布评价 · +2 友币`}</Component1258><Component1259 className={`composer-reward-note`}>{`写 ≥15 字评价将获得 2 友币奖励`}</Component1259></Component1260>;
  }
  function _Component61({
    selectedPhotos: e,
    onTogglePhoto: t,
    onComplete: n
  }) {
    const Component1261 = `span`;
    const Component1262 = `strong`;
    const Component1263 = `em`;
    const Component1264 = `header`;
    const Component1269 = `button`;
    const Component1270 = `div`;
    const Component1271 = `p`;
    const Component1272 = `button`;
    const Component1273 = `section`;
    return <Component1273 className={`composer-pane composer-note-pane`}><Component1264 className={`composer-note-head`}><Component1262>{`选择照片 `}<Component1261>{`（可多选）`}</Component1261></Component1262><Component1263>{`已选 `}{e.length}{`/9`}</Component1263></Component1264><Component1270 className={`composer-photo-grid`}>{Zp.map((n, r) => {
          let i = e.indexOf(r);
          let a = i > -1;
          const Component1265 = `img`;
          const Component1266 = `i`;
          const Component1267 = `b`;
          const Component1268 = `button`;
          return <Component1268 className={a ? `is-selected` : ``} type={`button`} onClick={() => t(r)} key={n}><Component1265 src={n} alt={``} /><Component1266>{a ? i + 1 : ``}</Component1266><Component1267><_Component66 /></Component1267></Component1268>;
        })}<Component1269 className={`composer-add-photo`} type={`button`}><_Component67 />{`继续添加`}</Component1269></Component1270><Component1271 className={`composer-note-tip`}>{`最多可选 9 张，支持照片和视频`}</Component1271><Component1272 className={`composer-primary-cta is-note`} type={`button`} onClick={n}>{`下一步`}</Component1272></Component1273>;
  }
  function _Component51() {
    const Component1274 = `path`;
    const Component1275 = `circle`;
    const Component1276 = `svg`;
    return <Component1276 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1274 d={`M12 21s6.2-5.1 6.2-11.4a6.2 6.2 0 0 0-12.4 0C5.8 15.9 12 21 12 21Z`} /><Component1275 cx={`12`} cy={`9.7`} r={`2.1`} /></Component1276>;
  }
  function _Component52() {
    const Component1277 = `path`;
    const Component1278 = `svg`;
    return <Component1278 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1277 d={`m12 4.2 2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7L12 4.2Z`} /></Component1278>;
  }
  function _Component53() {
    const Component1279 = `path`;
    const Component1280 = `svg`;
    return <Component1280 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1279 d={`M5 19h14M7 15.6 16.9 5.7a2 2 0 0 1 2.8 2.8l-9.9 9.9-4.2.8 1.4-3.6Z`} /></Component1280>;
  }
  function _Component62() {
    const Component1281 = `circle`;
    const Component1282 = `path`;
    const Component1283 = `svg`;
    return <Component1283 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1281 cx={`10.8`} cy={`10.8`} r={`5.8`} /><Component1282 d={`m15.2 15.2 4 4`} /></Component1283>;
  }
  function _Component63() {
    const Component1284 = `circle`;
    const Component1285 = `circle`;
    const Component1286 = `path`;
    const Component1287 = `svg`;
    return <Component1287 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1284 cx={`12`} cy={`12`} r={`6.1`} /><Component1285 cx={`12`} cy={`12`} r={`1.8`} /><Component1286 d={`M12 3.2v2.4M12 18.4v2.4M3.2 12h2.4M18.4 12h2.4`} /></Component1287>;
  }
  function _Component54() {
    const Component1288 = `circle`;
    const Component1289 = `path`;
    const Component1290 = `svg`;
    return <Component1290 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1288 cx={`12`} cy={`12`} r={`7.5`} /><Component1289 d={`M8.6 13.4c1.6 2 5.2 2 6.8 0M9 9.5h.01M15 9.5h.01`} /></Component1290>;
  }
  function _Component55() {
    const Component1291 = `path`;
    const Component1292 = `path`;
    const Component1293 = `svg`;
    return <Component1293 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1291 d={`M7 3.8v7M10 3.8v7M7 10.8h3M8.5 10.8v9.4M16.5 4.2v16`} /><Component1292 d={`M16.5 4.2c2.1 1.5 2.7 4.5 1.7 7.3-.4 1.1-1 1.7-1.7 1.7`} /></Component1293>;
  }
  function _Component56() {
    const Component1294 = `path`;
    const Component1295 = `path`;
    const Component1296 = `svg`;
    return <Component1296 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1294 d={`M6 8h12l.8 11H5.2L6 8Z`} /><Component1295 d={`M9 8a3 3 0 0 1 6 0`} /></Component1296>;
  }
  function _Component57() {
    const Component1297 = `path`;
    const Component1298 = `path`;
    const Component1299 = `svg`;
    return <Component1299 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1297 d={`M5 9h11v4.3a4.6 4.6 0 0 1-4.6 4.6H9.6A4.6 4.6 0 0 1 5 13.3V9Z`} /><Component1298 d={`M16 10.3h1.3a2.2 2.2 0 0 1 0 4.4H16`} /></Component1299>;
  }
  function _Component58() {
    const Component1300 = `path`;
    const Component1301 = `path`;
    const Component1302 = `svg`;
    return <Component1302 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1300 d={`M3.5 18.5 9 8l4.1 6 2.2-3.3 5.2 7.8H3.5Z`} /><Component1301 d={`M8.3 11.2 10 13l1.8-1.3`} /></Component1302>;
  }
  function _Component59() {
    const Component1303 = `path`;
    const Component1304 = `svg`;
    return <Component1304 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1303 d={`m12 4.5 1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4L6 10.5l4.4-1.6L12 4.5Z`} /></Component1304>;
  }
  function _Component64() {
    const Component1305 = `path`;
    const Component1306 = `svg`;
    return <Component1306 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1305 d={`m7 10 5 5 5-5`} /></Component1306>;
  }
  function _Component65() {
    const Component1307 = `path`;
    const Component1308 = `svg`;
    return <Component1308 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1307 d={`M12.4 21c3.4 0 6.1-2.3 6.1-5.8 0-2.7-1.5-4.5-3.6-6.5-.4 1.5-1.1 2.5-2 3.1.3-3.1-1.1-5.4-4-7.8.2 3.1-1.3 4.6-2.5 6.2-1 1.3-1.8 2.8-1.8 4.9 0 3.6 2.6 5.9 5.9 5.9h1.9Z`} /></Component1308>;
  }
  function _Component67() {
    const Component1309 = `path`;
    const Component1310 = `circle`;
    const Component1311 = `svg`;
    return <Component1311 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1309 d={`M4.7 8.5h3l1.2-2h6.2l1.2 2h3v10.2H4.7V8.5Z`} /><Component1310 cx={`12`} cy={`13.7`} r={`3`} /></Component1311>;
  }
  function _Component66() {
    const Component1312 = `path`;
    const Component1313 = `svg`;
    return <Component1313 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1312 d={`m6 12.5 4.1 4L18.5 7.8`} /></Component1313>;
  }
  function _m() {
    const Component1314 = `path`;
    const Component1315 = `svg`;
    return <Component1315 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1314 d={`M6 6l12 12M18 6 6 18`} /></Component1315>;
  }
  function vm(e, t) {
    if (t === `merchant`) {
      return e.linkedItems?.some(e => e.type === `merchant`);
    } else if (t === `interest`) {
      return e.linkedItems?.some(e => e.type === `interest`);
    } else if (t === `note`) {
      return e.linkedItems?.some(e => e.type === `note`) || e.kind === `笔记`;
    } else {
      return e.filterKinds?.includes({
        checkin: `打卡`,
        review: `评价`,
        expense: `消费`,
        qa: `问答`,
        favorite: `收藏`
      }[t]);
    }
  }
  function ym(e, t) {
    if (t === `mood-only`) {
      return !Sm(e);
    }
    let n = [e.kind, e.title, e.summary, e.geo?.name, e.geo?.meta, e.geo?.typeLabel, ...(e.aggregateBadges || []), ...(e.linkedItems || []).flatMap(e => [e.type, e.typeLabel, e.name, e.meta])].filter(Boolean).join(` `);
    return {
      food: /美食|餐|饭|菜|咖啡|茶|火锅|甜品|小吃|面|糖水|肠粉|便利店|快餐|茶馆|茶室|面馆/,
      leisure: /休娱|休闲|娱乐|书店|创意园|市场|街区|散步|休息点|咖啡|茶|公园/,
      hotel: /酒店|民宿|旅馆|客房|入住|大堂|套房/,
      scenic: /景点|风景|公园|茶园|江边|滨江|外滩|西湖|草坪|园区|风貌区|步道/,
      photo: /出片|拍照|机位|窗景|露台|夜景|玻璃|落地窗|候机窗景|展馆入口/,
      traffic: /交通|机场|高铁|车站|出发|虹桥|浦东|T2|候机|火车票|机票|枢纽/
    }[t]?.test(n) || false;
  }
  function bm(e) {
    return String(e?.year || 2026);
  }
  function xm(e) {
    return String(e?.date || ``).match(/(\d{1,2})月/)?.[1] || `unknown`;
  }
  function Sm(e) {
    return !!e?.linkedItems?.some(e => e.type === `merchant` || e.type === `interest`) || !!e?.supplementedLocation?.poiId;
  }
  function Cm(e) {
    let t = e.category === `view` ? `interest` : `merchant`;
    return {
      id: `supplemented-${e.id}`,
      type: t,
      typeLabel: t === `interest` ? `兴趣POI` : `商户`,
      name: e.name,
      meta: Tm(e.tags),
      image: e.image,
      poiId: e.id,
      route: Qr(e.id),
      relationBadges: [{
        label: `打卡 1`,
        tone: `checkin`
      }]
    };
  }
  function wm(e, t) {
    e(e => {
      let n = Array.isArray(e) ? e : [];
      if (n.includes(t)) {
        return n.filter(e => e !== t);
      } else {
        return [...n, t];
      }
    });
  }
  function Tm(e = ``) {
    return e.replace(/\s*\|\s*/g, ` · `);
  }
  function Em({
    type: e
  }) {
    if (e === `city`) {
      return <Fm />;
    } else if (e === `rank`) {
      return <Im />;
    } else if (e === `year`) {
      return <Lm />;
    } else {
      return <Pm />;
    }
  }
  function Dm({
    item: e
  }) {
    if (e.picUrl) {
      const Component1316 = `img`;
      return <Component1316 src={e.picUrl} alt={``} />;
    } else if (e.icon === `missing`) {
      return <Nm />;
    } else {
      return <Mm />;
    }
  }
  function Om() {
    const Component1317 = `path`;
    const Component1318 = `svg`;
    return <Component1318 viewBox={`0 0 16 16`} aria-hidden={`true`}><Component1317 d={`m4 6 4 4 4-4`} /></Component1318>;
  }
  function _Component68() {
    const Component1319 = `path`;
    const Component1320 = `svg`;
    return <Component1320 viewBox={`0 0 16 16`} aria-hidden={`true`}><Component1319 d={`m6 3 5 5-5 5`} /></Component1320>;
  }
  function Am() {
    const Component1321 = `path`;
    const Component1322 = `svg`;
    return <Component1322 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1321 d={`M5 6h14l-5.4 6.2v4.7l-3.2 1.5v-6.2L5 6Z`} /></Component1322>;
  }
  function _Component78() {
    const Component1323 = `circle`;
    const Component1324 = `path`;
    const Component1325 = `svg`;
    return <Component1325 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1323 cx={`10.8`} cy={`10.8`} r={`5.8`} /><Component1324 d={`m15.2 15.2 4.2 4.2`} /></Component1325>;
  }
  function Mm() {
    const Component1326 = `path`;
    const Component1327 = `path`;
    const Component1328 = `svg`;
    return <Component1328 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1326 d={`M7.6 16.8h8.8a4.1 4.1 0 0 0 .5-8.2 5.5 5.5 0 0 0-10.5 1.8 3.2 3.2 0 0 0 1.2 6.4Z`} /><Component1327 d={`M9.2 12.3h.1M14.7 12.3h.1M9.7 14.6c1.3 1.1 3.3 1.1 4.6 0`} /></Component1328>;
  }
  function Nm() {
    const Component1329 = `circle`;
    const Component1330 = `path`;
    const Component1331 = `path`;
    const Component1332 = `svg`;
    return <Component1332 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1329 cx={`12`} cy={`12`} r={`7.4`} /><Component1330 d={`M9.8 9.8a2.3 2.3 0 1 1 3.7 1.8c-.9.6-1.4 1.1-1.4 2.1`} /><Component1331 d={`M12 16.8h.1`} /></Component1332>;
  }
  function Pm() {
    const Component1333 = `path`;
    const Component1334 = `circle`;
    const Component1335 = `svg`;
    return <Component1335 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1333 d={`M12 21s5.5-5.2 5.5-9.7A5.5 5.5 0 0 0 6.5 11.3C6.5 15.8 12 21 12 21Z`} /><Component1334 cx={`12`} cy={`11.2`} r={`1.8`} /></Component1335>;
  }
  function Fm() {
    const Component1336 = `path`;
    const Component1337 = `path`;
    const Component1338 = `svg`;
    return <Component1338 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1336 d={`M5 20V8l5-2.5V20M10 20V4l9 4v12`} /><Component1337 d={`M7.4 10h.1M7.4 13h.1M7.4 16h.1M13 9h.1M16 10h.1M13 13h.1M16 14h.1`} /></Component1338>;
  }
  function Im() {
    const Component1339 = `path`;
    const Component1340 = `path`;
    const Component1341 = `svg`;
    return <Component1341 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1339 d={`M5 19h4v-7H5v7ZM10 19h4V6h-4v13ZM15 19h4v-10h-4v10Z`} /><Component1340 d={`M11.8 3.4 13 5.8l2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.3 1.3.4-2.6L8 6.2l2.6-.4 1.2-2.4Z`} /></Component1341>;
  }
  function Lm() {
    const Component1342 = `rect`;
    const Component1343 = `path`;
    const Component1344 = `path`;
    const Component1345 = `svg`;
    return <Component1345 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1342 x={`5`} y={`5`} width={`14`} height={`15`} rx={`2.4`} /><Component1343 d={`M8 3.5v3M16 3.5v3M5 9h14`} /><Component1344 d={`m10.3 14.3 1.2 1.2 2.8-3`} /></Component1345>;
  }
  var Rm = [{
    id: `food`,
    label: `美食`,
    tone: `#ff6b16`
  }, {
    id: `leisure`,
    label: `休娱`,
    tone: `#6f63ff`
  }, {
    id: `hotel`,
    label: `酒店`,
    tone: `#2f8cff`
  }, {
    id: `scenic`,
    label: `景点`,
    tone: `#35a872`
  }, {
    id: `photo`,
    label: `出片点`,
    tone: `#ff8ab3`
  }, {
    id: `traffic`,
    label: `交通`,
    tone: `#00a7b7`
  }, {
    id: `mood-only`,
    label: `纯心情`,
    tone: `#8b95a5`
  }];
  var zm = [{
    id: `all`,
    label: `全部心情`,
    icon: `all`
  }, ...Object.values(B), {
    id: `missing`,
    label: `未选`,
    icon: `missing`,
    color: `#9aa1ad`
  }];
  function MoodFilterBar({
    activeMoodId: e,
    activeFilterCount: t = 0,
    onMoodChange: n,
    onFilterOpen: r,
    className: i = ``
  }) {
    const Component1346 = `span`;
    const Component1347 = `button`;
    const Component1348 = `div`;
    const Component1349 = `em`;
    const Component1350 = `button`;
    const Component1351 = `div`;
    return <Component1351 className={`fp-mood-filter-module ${i}`.trim()}><Component1348 className={`fp-mood-filter-row`} aria-label={`心情筛选`}>{zm.map(t => <Component1347 className={e === t.id ? `active` : ``} type={`button`} style={{
          "--mood-color": t.color || `#ff6b16`
        }} onClick={() => n(t.id)} key={t.id}><Dm item={t} /><Component1346>{t.label}</Component1346></Component1347>)}</Component1348><Component1350 className={`fp-filter-icon-trigger ${t ? `has-filter` : ``}`} type={`button`} aria-label={`筛选打卡`} onClick={r}><Am />{t > 0 && <Component1349>{t}</Component1349>}</Component1350></Component1351>;
  }
  function Vm({
    records: e,
    sameMoodCount: t,
    timeOrder: n,
    moreMenuRecordId: r,
    onTimeToggle: i,
    onResonance: a,
    onMoreToggle: o,
    onSupplementLocation: s,
    onSupplementMood: c,
    onMoreAction: l,
    onOpenRecord: u,
    onOpenItem: d
  }) {
    const Component1352 = `button`;
    const Component1353 = `span`;
    const Component1354 = `strong`;
    const Component1355 = `p`;
    const Component1356 = `div`;
    const Component1357 = `button`;
    const Component1358 = `div`;
    return <Component1358 className={`fp-footprint-panel`}><Component1352 className={`fp-sort-row`} type={`button`} onClick={i}>{`按时间排序（`}{n}{`）`}<Om /></Component1352><Component1357 className={`fp-resonance-card`} type={`button`} onClick={a}><Component1353 className={`fp-resonance-dot`} /><Component1356><Component1354>{`附近 `}{t}{` 个同频足迹`}</Component1354><Component1355>{`有人也在外滩附近留下了“惬意”`}</Component1355></Component1356><_Component68 /></Component1357><CheckinTimelineList records={e} variant={`compact`} moreMenuRecordId={r} onMoreToggle={o} onSupplementLocation={s} onSupplementMood={c} onMoreAction={l} onOpenRecord={u} onOpenItem={d} /></Component1358>;
  }
  function Hm({
    selectedCategories: e = [],
    selectedYear: t = `all`,
    selectedMonth: n = `all`,
    yearOptions: r = [],
    monthOptions: i = [],
    onCategoryToggle: a,
    onYearChange: o,
    onMonthChange: s,
    onClear: c,
    onClose: l
  }) {
    const Component1359 = `button`;
    const Component1360 = `div`;
    const Component1361 = `button`;
    const Component1362 = `strong`;
    const Component1363 = `button`;
    const Component1364 = `header`;
    const Component1365 = `span`;
    const Component1366 = `button`;
    const Component1367 = `div`;
    const Component1368 = `div`;
    const Component1369 = `span`;
    const Component1370 = `button`;
    const Component1371 = `div`;
    const Component1372 = `div`;
    const Component1373 = `span`;
    const Component1374 = `button`;
    const Component1375 = `div`;
    const Component1376 = `div`;
    const Component1377 = `section`;
    const Component1378 = `div`;
    return <Component1378 className={`fp-filter-sheet-layer`}><Component1359 className={`fp-filter-sheet-backdrop`} type={`button`} aria-label={`关闭筛选`} onClick={l} /><Component1377 className={`fp-filter-sheet`} aria-label={`打卡筛选`}><Component1360 className={`fp-filter-sheet-handle`} /><Component1364><Component1361 type={`button`} onClick={c}>{`重置`}</Component1361><Component1362>{`筛选打卡`}</Component1362><Component1363 type={`button`} onClick={l}>{`完成`}</Component1363></Component1364><Component1368 className={`fp-filter-section`}><Component1365>{`地理位置类目`}</Component1365><Component1367 className={`fp-filter-chip-grid is-category`}>{Rm.map(t => <Component1366 className={e.includes(t.id) ? `active` : ``} type={`button`} style={{
              "--filter-tone": t.tone
            }} onClick={() => a(t.id)} key={t.id}><Um type={t.id} />{t.label}</Component1366>)}</Component1367></Component1368><Component1372 className={`fp-filter-section`}><Component1369>{`年份`}</Component1369><Component1371 className={`fp-filter-segment is-scrollable`}>{r.map(e => <Component1370 className={t === e.value ? `active` : ``} type={`button`} onClick={() => o(e.value)} key={e.value}>{e.label}</Component1370>)}</Component1371></Component1372><Component1376 className={`fp-filter-section`}><Component1373>{`月份`}</Component1373><Component1375 className={`fp-filter-segment is-scrollable is-month`}>{i.map(e => <Component1374 className={n === e.value ? `active` : ``} type={`button`} onClick={() => s(e.value)} key={e.value}>{e.label}</Component1374>)}</Component1375></Component1376></Component1377></Component1378>;
  }
  function Um({
    type: e
  }) {
    if (e === `food`) {
      const Component1379 = `path`;
      const Component1380 = `path`;
      const Component1381 = `svg`;
      return <Component1381 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1379 d={`M6.5 4v7.2M10 4v7.2M6.5 8h3.5M8.3 11.2V20`} /><Component1380 d={`M16.8 4c1.5 1.6 2.2 3.5 2.2 5.7 0 2.1-.7 3.7-2.2 4.8V20`} /></Component1381>;
    } else if (e === `leisure`) {
      const Component1382 = `path`;
      const Component1383 = `path`;
      const Component1384 = `svg`;
      return <Component1384 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1382 d={`M5 18.5c2.2-4.7 4.3-7 6.4-7 1.4 0 2.3.7 3.2 1.4.7.6 1.4 1.1 2.4 1.1 1.1 0 2-.6 2.8-1.7`} /><Component1383 d={`M7.3 9.2h.1M11.2 7h.1M15.4 9.2h.1`} /></Component1384>;
    } else if (e === `hotel`) {
      const Component1385 = `path`;
      const Component1386 = `path`;
      const Component1387 = `svg`;
      return <Component1387 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1385 d={`M4 19V7.2A2.2 2.2 0 0 1 6.2 5h11.6A2.2 2.2 0 0 1 20 7.2V19`} /><Component1386 d={`M4 13h16M7 10h3M14 10h3M6 19v-3M18 19v-3`} /></Component1387>;
    } else if (e === `scenic`) {
      const Component1388 = `path`;
      const Component1389 = `path`;
      const Component1390 = `svg`;
      return <Component1390 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1388 d={`M4 18.5 9.2 9l3.3 5 2-3.3L20 18.5H4Z`} /><Component1389 d={`M15.8 5.3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z`} /></Component1390>;
    } else if (e === `photo`) {
      const Component1391 = `path`;
      const Component1392 = `circle`;
      const Component1393 = `svg`;
      return <Component1393 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1391 d={`M5 8.2h3l1.4-2h5.2l1.4 2h3A1.8 1.8 0 0 1 20.8 10v7.2A1.8 1.8 0 0 1 19 19H5a1.8 1.8 0 0 1-1.8-1.8V10A1.8 1.8 0 0 1 5 8.2Z`} /><Component1392 cx={`12`} cy={`13.6`} r={`3`} /></Component1393>;
    } else if (e === `traffic`) {
      const Component1394 = `path`;
      const Component1395 = `path`;
      const Component1396 = `svg`;
      return <Component1396 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1394 d={`M5 16.5 19 8l-3.4 10.8-3.3-4.2-4.8 3.1L5 16.5Z`} /><Component1395 d={`m12.3 14.6 3.3-6.6`} /></Component1396>;
    } else {
      const Component1397 = `circle`;
      const Component1398 = `path`;
      const Component1399 = `svg`;
      return <Component1399 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component1397 cx={`12`} cy={`12`} r={`7`} /><Component1398 d={`M8.7 11.1h.1M15.2 11.1h.1M9.1 14.4c1.7 1.5 4.1 1.5 5.8 0`} /></Component1399>;
    }
  }
  var Wm = (e, t = `180`) => `${e}?w=${t}&h=${t}&fit=crop`;
  var Gm = {
    full: [{
      label: `已收藏`,
      tone: `saved`
    }, {
      label: `打卡 3`,
      tone: `checkin`
    }, {
      label: `评价 1`,
      tone: `review`
    }, {
      label: `问答 2`,
      tone: `qa`
    }, {
      label: `消费 ¥856`,
      tone: `expense`
    }, {
      label: `小票`,
      tone: `proof`
    }, {
      label: `发票`,
      tone: `proof`
    }],
    light: [{
      label: `打卡 1`,
      tone: `checkin`
    }, {
      label: `消费 ¥42`,
      tone: `expense`
    }, {
      label: `小票`,
      tone: `proof`
    }],
    social: [{
      label: `好友来过`,
      tone: `friend`
    }, {
      label: `问答 1`,
      tone: `qa`
    }, {
      label: `已收藏`,
      tone: `saved`
    }]
  };
  var Km = [{
    id: `bund-evening-hub`,
    city: `上海`,
    kind: `打卡`,
    filterKinds: [`打卡`, `笔记`, `评价`, `消费`, `问答`, `收藏`],
    date: `4月30日`,
    weekday: `周四`,
    time: `19:42`,
    emotion: B.satisfied,
    geo: {
      name: `BFC外滩金融中心北区`,
      meta: `上海 · 外滩商圈 · 中山东二路`,
      typeLabel: `商圈 LBS`,
      resolution: `关联了 3 个 POI 和 1 篇定位笔记，取当地 LBS`
    },
    title: `外滩晚餐和露台夜景串在一起了`,
    summary: `一条位置下关联商户、出片点、评价、问答、消费和笔记。`,
    coverImage: `https://img.meituan.net/dpmobile/f30d8a9c1b503b2f85e5b58617c6cae8409044.jpg.webp`,
    primaryPoiId: `xinrongjie`,
    detailRoute: `/poi/xinrongjie`,
    linkedItems: [{
      id: `xinrongjie-merchant`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `新荣记(BFC外滩金融中心店)`,
      meta: `苏浙菜 · 外滩商圈 · ¥856/人`,
      image: `https://img.meituan.net/dpmobile/f30d8a9c1b503b2f85e5b58617c6cae8409044.jpg`,
      poiId: `xinrongjie`,
      route: `/poi/xinrongjie`,
      relationBadges: Gm.full
    }, {
      id: `shanghai-tan-merchant`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `上海滩餐厅(BFC外滩金融中心店)`,
      meta: `本帮菜 · 外滩商圈 · 朋友推荐`,
      image: `https://img.meituan.net/dpmobile/271ddcff425fb94a91ef4eaf2064807f184415.png.webp`,
      poiId: `shanghai-tan`,
      route: `/poi/shanghai-tan`,
      relationBadges: Gm.social
    }, {
      id: `bfc-terrace-spot`,
      type: `interest`,
      typeLabel: `兴趣POI`,
      name: `BFC 露台夜景出片点`,
      meta: `出片点 · 江景露台 · 免费`,
      image: U.river,
      poiId: `bund-terrace`,
      route: `/poi/bund-terrace`,
      relationBadges: [{
        label: `已收藏`,
        tone: `saved`
      }, {
        label: `打卡 2`,
        tone: `checkin`
      }, {
        label: `评价 1`,
        tone: `review`
      }, {
        label: `问答 3`,
        tone: `qa`
      }]
    }, {
      id: `bund-note`,
      type: `note`,
      typeLabel: `笔记`,
      name: `外滩灯亮起来那十分钟`,
      meta: `图文笔记 · 4 张图 · 带定位`,
      content: `风把灯牌吹得有点亮，晚饭后走到江边刚刚好。`,
      image: Wm(`https://images.unsplash.com/photo-1519501025264-65ba15a82390`, `240`),
      route: `/note/bund-note`,
      relationBadges: [{
        label: `图文`,
        tone: `note`
      }, {
        label: `已关联地点`,
        tone: `checkin`
      }]
    }],
    aggregateBadges: [`商户 2`, `兴趣POI 1`, `笔记 1`, `消费/票据 2`]
  }, {
    id: `peets-single-poi`,
    clusterKey: `0429-pingliang-afternoon`,
    city: `上海`,
    kind: `打卡`,
    filterKinds: [`打卡`, `笔记`, `消费`, `收藏`],
    date: `4月29日`,
    weekday: `周三`,
    time: `16:08`,
    emotion: B.peaceful,
    geo: {
      name: `Peet's Coffee（平凉路店）`,
      meta: `上海 · 平凉路 · 咖啡厅`,
      typeLabel: `单一商户`,
      resolution: `只关联 1 个商户，地理信息取具体 POI`
    },
    title: `咖啡馆里把下周的事捋顺了`,
    summary: `收藏、打卡、消费和一篇短笔记都挂在同一个商户下。`,
    coverImage: U.coffee,
    primaryPoiId: `coffee`,
    detailRoute: `/poi/coffee`,
    linkedItems: [{
      id: `peets-merchant`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `Peet's Coffee（平凉路店）`,
      meta: `咖啡厅 · 平凉路 · 常去`,
      image: U.coffee,
      poiId: `coffee`,
      route: `/poi/coffee`,
      relationBadges: [{
        label: `已收藏`,
        tone: `saved`
      }, {
        label: `打卡 8`,
        tone: `checkin`
      }, {
        label: `消费 ¥39`,
        tone: `expense`
      }, {
        label: `小票`,
        tone: `proof`
      }]
    }, {
      id: `peets-note`,
      type: `note`,
      typeLabel: `笔记`,
      name: `雨停前的靠窗位`,
      meta: `图文笔记 · 2 张图`,
      content: `坐到第四十分钟，突然觉得事情没有那么乱。`,
      image: Wm(`https://images.unsplash.com/photo-1509042239860-f550ce710b93`, `240`),
      route: `/note/peets-window`,
      relationBadges: [{
        label: `已发笔记`,
        tone: `note`
      }]
    }],
    aggregateBadges: [`常去`, `平静 5 次`, `消费 ¥39`]
  }, {
    id: `yangpu-river-gate`,
    clusterKey: `0429-pingliang-afternoon`,
    city: `上海`,
    kind: `打卡`,
    filterKinds: [`打卡`, `收藏`],
    date: `4月29日`,
    weekday: `周三`,
    time: `16:34`,
    emotion: B.inspired,
    geo: {
      name: `互联宝地北门`,
      meta: `上海 · 平凉路 · 商场入口`,
      typeLabel: `单一兴趣POI`,
      resolution: `同日下午相近地点，归入平凉路足迹组`
    },
    title: `入口玻璃把天光接得很好看`,
    summary: `顺路停了两分钟，记下一个下次可以拍照的位置。`,
    coverImage: Wm(`https://images.unsplash.com/photo-1486406146926-c627a92ad1ab`, `240`),
    primaryPoiId: `hub-gate`,
    linkedItems: [{
      id: `hub-gate-spot`,
      type: `interest`,
      typeLabel: `兴趣POI`,
      name: `互联宝地北门出片点`,
      meta: `出片点 · 平凉路 · 玻璃幕墙`,
      image: Wm(`https://images.unsplash.com/photo-1486406146926-c627a92ad1ab`, `240`),
      poiId: `hub-gate`,
      route: `/poi/hub-gate`,
      relationBadges: [{
        label: `已收藏`,
        tone: `saved`
      }, {
        label: `打卡 1`,
        tone: `checkin`
      }]
    }],
    aggregateBadges: [`出片点`, `首次打卡`]
  }, {
    id: `pingliang-window-note`,
    clusterKey: `0429-pingliang-afternoon`,
    city: `上海`,
    kind: `笔记`,
    filterKinds: [`笔记`],
    date: `4月29日`,
    weekday: `周三`,
    time: `16:51`,
    emotion: B.peaceful,
    geo: {
      name: `平凉路靠窗位`,
      meta: `上海 · 平凉路 · 带定位笔记`,
      typeLabel: `定位笔记`,
      resolution: `只关联一篇带定位笔记`
    },
    title: `靠窗坐下以后，下午慢了一点`,
    summary: `这一条只关联笔记，地点后续再补。`,
    coverImage: Wm(`https://images.unsplash.com/photo-1517487881594-2787fef5ebf7`, `240`),
    detailRoute: `/note/pingliang-window`,
    linkedItems: [{
      id: `pingliang-window-note-item`,
      type: `note`,
      typeLabel: `笔记`,
      name: `平凉路靠窗位`,
      meta: `图文笔记 · 3 张图`,
      content: `没写什么长东西，只是把那一刻留下来。`,
      image: Wm(`https://images.unsplash.com/photo-1517487881594-2787fef5ebf7`, `240`),
      route: `/note/pingliang-window`,
      relationBadges: [{
        label: `独立笔记`,
        tone: `note`
      }]
    }],
    aggregateBadges: [`独立笔记`, `平静`]
  }, {
    id: `yangpu-river-steps`,
    clusterKey: `0429-pingliang-afternoon`,
    city: `上海`,
    kind: `打卡`,
    filterKinds: [`打卡`, `收藏`],
    date: `4月29日`,
    weekday: `周三`,
    time: `17:18`,
    emotion: B.cozy,
    geo: {
      name: `杨浦滨江台阶`,
      meta: `上海 · 杨浦滨江 · 江边步道`,
      typeLabel: `单一兴趣POI`,
      resolution: `同日下午相近地点，归入平凉路足迹组`
    },
    title: `江边台阶上坐到天色变软`,
    summary: `附近继续散步，补一条很轻的打卡。`,
    coverImage: U.river,
    primaryPoiId: `yangpu-river-steps`,
    linkedItems: [{
      id: `yangpu-river-steps-spot`,
      type: `interest`,
      typeLabel: `兴趣POI`,
      name: `杨浦滨江台阶`,
      meta: `江景步道 · 近互联宝地 · 傍晚`,
      image: U.river,
      poiId: `yangpu-river-steps`,
      route: `/poi/yangpu-river-steps`,
      relationBadges: [{
        label: `已收藏`,
        tone: `saved`
      }, {
        label: `打卡 2`,
        tone: `checkin`
      }]
    }],
    aggregateBadges: [`治愈`, `复访`]
  }, {
    id: `pingliang-snack-shop`,
    clusterKey: `0429-pingliang-afternoon`,
    city: `上海`,
    kind: `打卡`,
    filterKinds: [`打卡`, `消费`],
    date: `4月29日`,
    weekday: `周三`,
    time: `17:46`,
    emotion: B.satisfied,
    geo: {
      name: `平凉路小吃铺`,
      meta: `上海 · 平凉路 · 小吃`,
      typeLabel: `单一商户`,
      resolution: `同日下午相近地点，归入平凉路足迹组`
    },
    title: `顺手买了一个热乎乎的点心`,
    summary: `消费也只挂在这一个商户下面。`,
    coverImage: U.dessert,
    primaryPoiId: `pingliang-snack`,
    linkedItems: [{
      id: `pingliang-snack-merchant`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `平凉路小吃铺`,
      meta: `小吃 · 平凉路 · 顺手买`,
      image: U.dessert,
      poiId: `pingliang-snack`,
      route: `/poi/pingliang-snack`,
      relationBadges: [{
        label: `打卡 1`,
        tone: `checkin`
      }, {
        label: `消费 ¥16`,
        tone: `expense`
      }]
    }],
    aggregateBadges: [`消费 ¥16`, `满足`]
  }, {
    id: `wukang-photo-spot`,
    city: `上海`,
    kind: `打卡`,
    filterKinds: [`打卡`, `评价`, `问答`, `收藏`],
    date: `4月28日`,
    weekday: `周二`,
    time: `18:31`,
    emotion: B.inspired,
    geo: {
      name: `武康路拐角窗景`,
      meta: `上海 · 衡复风貌区 · 出片点`,
      typeLabel: `单一兴趣POI`,
      resolution: `只关联 1 个兴趣 POI，地理信息取具体出片点`
    },
    title: `路过一个很会接住夕阳的拐角`,
    summary: `兴趣 POI 不一定是商户，也能挂收藏、打卡、评价和问答。`,
    coverImage: U.book,
    primaryPoiId: `window-work`,
    detailRoute: `/poi/window-work`,
    linkedItems: [{
      id: `wukang-window`,
      type: `interest`,
      typeLabel: `兴趣POI`,
      name: `武康路拐角窗景`,
      meta: `出片点 · 梧桐树影 · 下午更好看`,
      image: U.book,
      poiId: `window-work`,
      route: `/poi/window-work`,
      relationBadges: [{
        label: `想去`,
        tone: `saved`
      }, {
        label: `打卡 1`,
        tone: `checkin`
      }, {
        label: `评价 1`,
        tone: `review`
      }, {
        label: `问答 4`,
        tone: `qa`
      }]
    }],
    aggregateBadges: [`出片点`, `好友推荐`, `问答 4`]
  }, {
    id: `yanping-note-only`,
    city: `上海`,
    kind: `笔记`,
    filterKinds: [`笔记`],
    date: `4月27日`,
    weekday: `周一`,
    time: `22:14`,
    emotion: B.cozy,
    geo: {
      name: `延平路雨后街口`,
      meta: `上海 · 静安寺 · 带定位笔记`,
      typeLabel: `定位笔记`,
      resolution: `只关联 1 篇带定位笔记，地理信息取笔记地点`
    },
    title: `雨停后路面反光，像被重新擦亮`,
    summary: `没有商户也没有兴趣点，这条位置直接关联独立笔记。`,
    coverImage: Wm(`https://images.unsplash.com/photo-1519608487953-e999c86e7455`, `240`),
    detailRoute: `/note/yanping-rain`,
    linkedItems: [{
      id: `yanping-rain-note`,
      type: `note`,
      typeLabel: `笔记`,
      name: `雨后的延平路`,
      meta: `图文笔记 · 6 张图 · 独立内容`,
      content: `店都关了一半，反而更适合慢慢走。`,
      image: Wm(`https://images.unsplash.com/photo-1519608487953-e999c86e7455`, `240`),
      route: `/note/yanping-rain`,
      relationBadges: [{
        label: `独立笔记`,
        tone: `note`
      }, {
        label: `带定位`,
        tone: `checkin`
      }]
    }],
    aggregateBadges: [`独立内容`, `6 张图`, `治愈`]
  }, {
    id: `hongqiao-train-ticket`,
    city: `上海`,
    kind: `打卡`,
    filterKinds: [`打卡`, `消费`, `笔记`],
    date: `4月25日`,
    weekday: `周六`,
    time: `08:12`,
    emotion: B.work,
    geo: {
      name: `上海虹桥站出发层`,
      meta: `上海 · 虹桥商务区 · 交通枢纽`,
      typeLabel: `道路/枢纽 LBS`,
      resolution: `关联车票、早餐商户和笔记，取当地 LBS`
    },
    title: `早班高铁、热咖啡和一张车票`,
    summary: `票据不是独立产品，而是这次打卡事件的证据之一。`,
    coverImage: Wm(`https://images.unsplash.com/photo-1474487548417-781cb71495f3`, `240`),
    detailRoute: `/note/hongqiao-morning`,
    linkedItems: [{
      id: `hongqiao-station`,
      type: `interest`,
      typeLabel: `兴趣POI`,
      name: `上海虹桥站出发层`,
      meta: `交通点 · 高铁出发 · 早高峰`,
      image: Wm(`https://images.unsplash.com/photo-1474487548417-781cb71495f3`, `240`),
      route: `/note/hongqiao-morning`,
      relationBadges: [{
        label: `打卡 1`,
        tone: `checkin`
      }, {
        label: `火车票 G7311`,
        tone: `proof`
      }]
    }, {
      id: `station-coffee`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `站内咖啡小铺`,
      meta: `咖啡 · 虹桥站 · 顺路买`,
      image: U.coffee,
      relationBadges: [{
        label: `消费 ¥32`,
        tone: `expense`
      }, {
        label: `小票`,
        tone: `proof`
      }]
    }, {
      id: `hongqiao-note`,
      type: `note`,
      typeLabel: `笔记`,
      name: `赶车时也想记录一下`,
      meta: `短笔记 · 1 张图`,
      content: `困，但热咖啡救了我三分钟。`,
      image: Wm(`https://images.unsplash.com/photo-1544620347-c4fd4a3d5957`, `240`),
      route: `/note/hongqiao-morning`,
      relationBadges: [{
        label: `车票已关联`,
        tone: `proof`
      }]
    }],
    aggregateBadges: [`火车票`, `小票`, `交通`]
  }, {
    id: `pudong-flight`,
    city: `上海`,
    kind: `打卡`,
    filterKinds: [`打卡`, `消费`],
    date: `4月23日`,
    weekday: `周四`,
    time: `20:25`,
    emotion: B.seed,
    geo: {
      name: `浦东机场 T2`,
      meta: `上海 · 浦东机场 · 出发层`,
      typeLabel: `机场 LBS`,
      resolution: `关联机票、餐饮消费和独立内容，取当地 LBS`
    },
    title: `夜航前把晚饭和机票一起收好`,
    summary: `机票、消费、小票跟着这次位置事件走，不散在多个页面。`,
    coverImage: Wm(`https://images.unsplash.com/photo-1436491865332-7a61a109cc05`, `240`),
    detailRoute: `/note/pvg-night`,
    linkedItems: [{
      id: `pvg-noodle`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `机场热汤面`,
      meta: `面馆 · T2 国内出发`,
      image: U.noodle,
      relationBadges: [{
        label: `消费 ¥58`,
        tone: `expense`
      }, {
        label: `发票`,
        tone: `proof`
      }]
    }, {
      id: `pvg-window-spot`,
      type: `interest`,
      typeLabel: `兴趣POI`,
      name: `T2 落地窗候机位`,
      meta: `兴趣POI · 候机窗景 · 夜航`,
      image: Wm(`https://images.unsplash.com/photo-1436491865332-7a61a109cc05`, `240`),
      relationBadges: [{
        label: `已收藏`,
        tone: `saved`
      }, {
        label: `打卡 1`,
        tone: `checkin`
      }]
    }, {
      id: `pvg-night-note`,
      type: `note`,
      typeLabel: `笔记`,
      name: `夜航前的候机窗口`,
      meta: `图文笔记 · 2 张图`,
      content: `窗外的飞机灯一闪一闪，晚饭和机票都被好好收进这一晚。`,
      image: Wm(`https://images.unsplash.com/photo-1529074963764-98f45c47344b`, `240`),
      route: `/note/pvg-night`,
      relationBadges: [{
        label: `已发笔记`,
        tone: `note`
      }]
    }],
    aggregateBadges: [`商户 1`, `笔记 1`, `消费 ¥58`]
  }, {
    id: `anfu-afternoon`,
    city: `上海`,
    kind: `打卡`,
    filterKinds: [`打卡`, `笔记`, `评价`, `问答`, `收藏`],
    date: `4月21日`,
    weekday: `周二`,
    time: `15:36`,
    emotion: B.inspired,
    geo: {
      name: `安福路 288 号附近`,
      meta: `上海 · 安福路 · 街区`,
      typeLabel: `道路 LBS`,
      resolution: `关联 2 个商户和 1 篇笔记，取当地道路位置`
    },
    title: `一杯手冲、一家书店和突然冒出来的方案`,
    summary: `同一条街上的多个 POI 被归到这次下午散步里。`,
    coverImage: U.book,
    primaryPoiId: `focus-cafe`,
    detailRoute: `/poi/focus-cafe`,
    linkedItems: [{
      id: `focus-cafe-row`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `手冲咖啡店`,
      meta: `咖啡 · 安福路 · 有插座`,
      image: U.coffee,
      poiId: `focus-cafe`,
      route: `/poi/focus-cafe`,
      relationBadges: [{
        label: `已收藏`,
        tone: `saved`
      }, {
        label: `打卡 2`,
        tone: `checkin`
      }, {
        label: `评价 1`,
        tone: `review`
      }]
    }, {
      id: `book-corner-row`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `独立书店咖啡`,
      meta: `书店咖啡 · 衡复风貌区`,
      image: U.book,
      poiId: `book-corner`,
      route: `/poi/book-corner`,
      relationBadges: [{
        label: `好友收藏`,
        tone: `friend`
      }, {
        label: `问答 2`,
        tone: `qa`
      }]
    }, {
      id: `anfu-note`,
      type: `note`,
      typeLabel: `笔记`,
      name: `在安福路把一个卡点想通`,
      meta: `图文笔记 · 3 张图`,
      content: `不是咖啡特别神，是那个窗边刚好够安静。`,
      image: U.book,
      route: `/note/anfu-solution`,
      relationBadges: [{
        label: `已发笔记`,
        tone: `note`
      }]
    }],
    aggregateBadges: [`商户 2`, `笔记 1`, `惊喜`]
  }, {
    id: `fuxing-park`,
    city: `上海`,
    kind: `打卡`,
    filterKinds: [`打卡`, `笔记`, `收藏`],
    date: `4月19日`,
    weekday: `周日`,
    time: `17:05`,
    emotion: B.cozy,
    geo: {
      name: `复兴公园北门草坪`,
      meta: `上海 · 新天地 · 公园绿地`,
      typeLabel: `单一兴趣POI`,
      resolution: `只关联 1 个兴趣 POI，地理信息取具体地点`
    },
    title: `树影下坐了半小时，整个人轻了一点`,
    summary: `常去地点不是商户，也能沉淀成生活半径。`,
    coverImage: U.park,
    primaryPoiId: `park`,
    detailRoute: `/poi/park`,
    linkedItems: [{
      id: `park-spot`,
      type: `interest`,
      typeLabel: `兴趣POI`,
      name: `复兴公园北门草坪`,
      meta: `公园绿地 · 常去 · 治愈地点`,
      image: U.park,
      poiId: `park`,
      route: `/poi/park`,
      relationBadges: [{
        label: `已收藏`,
        tone: `saved`
      }, {
        label: `打卡 6`,
        tone: `checkin`
      }, {
        label: `问答 1`,
        tone: `qa`
      }]
    }, {
      id: `park-note`,
      type: `note`,
      typeLabel: `笔记`,
      name: `春天的椅子`,
      meta: `图文笔记 · 2 张图`,
      content: `坐着不说话，也算今天做了一件重要的事。`,
      image: U.park,
      route: `/note/park-note`,
      relationBadges: [{
        label: `已发笔记`,
        tone: `note`
      }]
    }],
    aggregateBadges: [`治愈地点`, `常去`, `同行人 1`]
  }, {
    id: `wujiaochang-late`,
    city: `上海`,
    kind: `打卡`,
    filterKinds: [`打卡`, `消费`, `问答`],
    date: `4月18日`,
    weekday: `周六`,
    time: `00:42`,
    emotion: B.work,
    geo: {
      name: `五角场万达后街`,
      meta: `上海 · 五角场 · 淞沪路`,
      typeLabel: `道路 LBS`,
      resolution: `关联 2 个商户，取当地道路/商圈位置`
    },
    title: `凌晨补给，热饭团比想象中有用`,
    summary: `消费、小票和问答都挂在具体商户下。`,
    coverImage: U.market,
    primaryPoiId: `late-canteen`,
    detailRoute: `/poi/late-canteen`,
    linkedItems: [{
      id: `family-market`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `全家便利店（五角场店）`,
      meta: `便利店 · 五角场 · 24小时`,
      image: U.market,
      relationBadges: Gm.light
    }, {
      id: `late-canteen`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `热饭小馆`,
      meta: `快餐简餐 · 杨浦区`,
      image: U.dinner,
      poiId: `late-canteen`,
      route: `/poi/late-canteen`,
      relationBadges: [{
        label: `打卡 1`,
        tone: `checkin`
      }, {
        label: `问答 1`,
        tone: `qa`
      }, {
        label: `消费 ¥36`,
        tone: `expense`
      }]
    }],
    aggregateBadges: [`疲惫`, `消费 2 笔`, `小票`]
  }, {
    id: `hangzhou-tea`,
    city: `杭州`,
    kind: `打卡`,
    filterKinds: [`打卡`, `评价`, `收藏`],
    date: `4月14日`,
    weekday: `周二`,
    time: `14:20`,
    emotion: B.peaceful,
    geo: {
      name: `龙井路茶园边`,
      meta: `杭州 · 西湖区 · 龙井路`,
      typeLabel: `道路 LBS`,
      resolution: `关联兴趣 POI 和茶室商户，取当地道路位置`
    },
    title: `茶园边的下午比日程表慢很多`,
    summary: `跨城市打卡也按位置关系沉淀。`,
    coverImage: U.tea,
    linkedItems: [{
      id: `longjing-spot`,
      type: `interest`,
      typeLabel: `兴趣POI`,
      name: `龙井路茶园出片点`,
      meta: `出片点 · 茶园小路`,
      image: U.tea,
      relationBadges: [{
        label: `已收藏`,
        tone: `saved`
      }, {
        label: `打卡 1`,
        tone: `checkin`
      }]
    }, {
      id: `tea-house`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `半山茶室`,
      meta: `茶馆 · 龙井路 · ¥88/人`,
      image: U.tea,
      relationBadges: [{
        label: `评价 1`,
        tone: `review`
      }, {
        label: `消费 ¥88`,
        tone: `expense`
      }]
    }],
    aggregateBadges: [`杭州`, `平静`, `评价 1`]
  }, {
    id: `chengdu-hotpot`,
    city: `成都`,
    kind: `打卡`,
    filterKinds: [`打卡`, `评价`, `消费`, `问答`, `收藏`],
    date: `4月09日`,
    weekday: `周四`,
    time: `20:10`,
    emotion: B.satisfied,
    geo: {
      name: `望平街河边`,
      meta: `成都 · 望平街 · 河边商圈`,
      typeLabel: `商圈 LBS`,
      resolution: `关联多个商户和问答，取当地商圈`
    },
    title: `火锅、糖水和河边散步刚好连成一条线`,
    summary: `一个地理位置可以承载一晚上的多段行为。`,
    coverImage: Wm(`https://images.unsplash.com/photo-1544025162-d76694265947`, `240`),
    linkedItems: [{
      id: `chengdu-hotpot-shop`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `望平街老火锅`,
      meta: `火锅 · 望平街 · 排队 28 分钟`,
      image: Wm(`https://images.unsplash.com/photo-1544025162-d76694265947`, `240`),
      relationBadges: [{
        label: `已收藏`,
        tone: `saved`
      }, {
        label: `打卡 1`,
        tone: `checkin`
      }, {
        label: `评价 1`,
        tone: `review`
      }, {
        label: `消费 ¥142`,
        tone: `expense`
      }, {
        label: `小票`,
        tone: `proof`
      }]
    }, {
      id: `chengdu-dessert`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `河边糖水铺`,
      meta: `甜品 · 望平街 · 朋友也来过`,
      image: U.dessert,
      relationBadges: [{
        label: `好友来过`,
        tone: `friend`
      }, {
        label: `问答 2`,
        tone: `qa`
      }]
    }],
    aggregateBadges: [`成都`, `消费 ¥142`, `好友来过`]
  }, {
    id: `guangzhou-market`,
    city: `广州`,
    kind: `笔记`,
    filterKinds: [`笔记`, `打卡`, `消费`],
    date: `4月03日`,
    weekday: `周五`,
    time: `11:18`,
    emotion: B.inspired,
    geo: {
      name: `东山口菜市场门前`,
      meta: `广州 · 东山口 · 街区`,
      typeLabel: `街区 LBS`,
      resolution: `关联独立内容和小吃商户，取街区位置`
    },
    title: `市场门口的颜色比攻略更鲜活`,
    summary: `内容可以直接挂地址，也可以同时挂附近商户。`,
    coverImage: U.market,
    linkedItems: [{
      id: `gz-market-note`,
      type: `note`,
      typeLabel: `笔记`,
      name: `东山口菜市场的早上`,
      meta: `图文笔记 · 9 张图`,
      content: `水果摊、花档和路口早餐车都挤在一起。`,
      image: U.market,
      route: `/note/gz-market`,
      relationBadges: [{
        label: `独立笔记`,
        tone: `note`
      }]
    }, {
      id: `gz-snack`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `路口肠粉档`,
      meta: `小吃 · 东山口 · 现金友好`,
      image: Wm(`https://images.unsplash.com/photo-1555126634-323283e090fa`, `240`),
      relationBadges: [{
        label: `打卡 1`,
        tone: `checkin`
      }, {
        label: `消费 ¥18`,
        tone: `expense`
      }]
    }],
    aggregateBadges: [`广州`, `笔记 1`, `消费 ¥18`]
  }, {
    id: `shenzhen-gallery`,
    city: `深圳`,
    kind: `打卡`,
    filterKinds: [`打卡`, `收藏`, `问答`],
    date: `3月29日`,
    weekday: `周日`,
    time: `17:44`,
    emotion: B.seed,
    geo: {
      name: `华侨城创意园北区`,
      meta: `深圳 · 华侨城 · 创意园`,
      typeLabel: `园区 LBS`,
      resolution: `关联 2 个兴趣 POI，取园区 LBS`
    },
    title: `看展之后在园区里绕了两圈`,
    summary: `兴趣点之间不需要强行归到商户，也能成为位置事件。`,
    coverImage: Wm(`https://images.unsplash.com/photo-1518998053901-5348d3961a04`, `240`),
    linkedItems: [{
      id: `oct-gallery-door`,
      type: `interest`,
      typeLabel: `兴趣POI`,
      name: `红砖展馆门口`,
      meta: `出片点 · 展馆入口`,
      image: Wm(`https://images.unsplash.com/photo-1518998053901-5348d3961a04`, `240`),
      relationBadges: [{
        label: `已收藏`,
        tone: `saved`
      }, {
        label: `打卡 1`,
        tone: `checkin`
      }]
    }, {
      id: `oct-yard`,
      type: `interest`,
      typeLabel: `兴趣POI`,
      name: `树下长椅`,
      meta: `休息点 · 创意园北区`,
      image: U.park,
      relationBadges: [{
        label: `问答 1`,
        tone: `qa`
      }, {
        label: `好友推荐`,
        tone: `friend`
      }]
    }],
    aggregateBadges: [`深圳`, `兴趣POI 2`, `好友推荐`]
  }, {
    id: `no-mood-merchant`,
    city: `上海`,
    kind: `打卡`,
    filterKinds: [`打卡`, `消费`],
    date: `3月18日`,
    weekday: `周三`,
    time: `12:32`,
    emotion: null,
    geo: {
      name: `张雁林兰州牛肉面`,
      meta: `上海 · 平凉路 · 快餐简餐`,
      typeLabel: `单一商户`,
      resolution: `只关联 1 个商户，地理信息取具体 POI`
    },
    title: `午休吃了一碗热汤面`,
    summary: `这条缺少情绪，所以在时间线里保留补心情入口。`,
    coverImage: U.noodle,
    primaryPoiId: `noodle`,
    detailRoute: `/poi/noodle`,
    linkedItems: [{
      id: `noodle-row`,
      type: `merchant`,
      typeLabel: `商户`,
      name: `张雁林兰州牛肉面`,
      meta: `快餐简餐 · 平凉路 · 100m`,
      image: U.noodle,
      poiId: `noodle`,
      route: `/poi/noodle`,
      relationBadges: [{
        label: `打卡 1`,
        tone: `checkin`
      }, {
        label: `消费 ¥31`,
        tone: `expense`
      }]
    }],
    aggregateBadges: [`消费 ¥31`, `待补心情`]
  }];
  Km.filter(e => e.linkedItems.length).slice(0, 10).map((e, t) => ({
    id: `timeline-pin-${e.id}`,
    left: [76, 58, 61, 51, 78, 30, 44, 66, 39, 71][t],
    top: [22, 41, 48, 36, 54, 69, 58, 63, 46, 32][t],
    count: Math.max(1, e.linkedItems.length),
    image: e.coverImage || e.linkedItems[0]?.image || U.hub
  }));
  var qm = 2026;
  var Jm = `5月`;
  var Ym = [`5月`, `4月`, `3月`];
  var Xm = [`5月`, `4月`, `3月`, `2月`];
  var Zm = {
    "5月": 5,
    "4月": 4,
    "3月": 3,
    "2月": 2
  };
  var Qm = [`一`, `二`, `三`, `四`, `五`, `六`, `日`];
  var $m = {
    "5月": {
      streak: 3,
      total: 6,
      recordDays: 4,
      energy: 38,
      checkedDays: [1, 2, 3, 5],
      topMood: B.satisfied,
      topMoodDesc: `满足最多，集中在周末聚餐和咖啡补给。`,
      summary: `满足最多，周末和傍晚最活跃`
    },
    "4月": {
      streak: 7,
      total: 18,
      recordDays: 10,
      energy: 72,
      checkedDays: [1, 3, 5, 8, 12, 14, 18, 20, 23, 29],
      topMood: B.peaceful,
      topMoodDesc: `放空最多，江边和咖啡馆贡献了大多数记录。`,
      summary: `平静最多，周三晚上最活跃`
    },
    "3月": {
      streak: 5,
      total: 14,
      recordDays: 8,
      energy: 58,
      checkedDays: [2, 6, 9, 12, 16, 19, 25, 28],
      topMood: B.coffee,
      topMoodDesc: `提神最多，咖啡馆和下午办公记录更密。`,
      summary: `咖啡馆和江边出现最多`
    },
    "2月": {
      streak: 3,
      total: 9,
      recordDays: 6,
      energy: 42,
      checkedDays: [4, 7, 11, 15, 21, 27],
      topMood: B.cozy,
      topMoodDesc: `惬意最多，春节后节奏慢慢回到日常。`,
      summary: `春节后慢慢恢复记录`
    }
  };
  var eh = [B.satisfied, B.peaceful, B.cozy, B.inspired, B.energized].filter(Boolean);
  var th = [{
    days: 3,
    stage: `第 1 阶`,
    title: `抽 PASS 卡`,
    desc: `解锁城市生活通行证抽奖`,
    prize: `PASS`,
    image: `/my-checkins/rewards/pass-card.svg`,
    tone: `#20c997`
  }, {
    days: 7,
    stage: `第 2 阶`,
    title: `抽霸王餐券`,
    desc: `连续一周获得加码机会`,
    prize: `餐券`,
    image: `/my-checkins/rewards/meal-voucher.svg`,
    tone: `#ffb020`
  }, {
    days: 14,
    stage: `第 3 阶`,
    title: `抽拍立得`,
    desc: `双周打卡提升奖池权重`,
    prize: `拍立得`,
    image: `/my-checkins/rewards/instant-camera.svg`,
    tone: `#ff6b16`
  }, {
    days: 30,
    stage: `终极奖池`,
    title: `抽 iPhone 16 Pro`,
    desc: `完成满月打卡挑战`,
    prize: `iPhone`,
    image: `/my-checkins/rewards/iphone-16-pro.svg`,
    tone: `#8b5cf6`
  }];
  var nh = 6;
  var rh = `all`;
  var ih = `https://img.meituan.net/dpmobile/557d95afd77acfb3bccf5797be6b42581681815.png.webp`;
  var ah = [{
    id: `merchant`,
    label: `商户POI`
  }, {
    id: `interest`,
    label: `兴趣POI`
  }, {
    id: `note`,
    label: `独立内容`
  }, {
    id: `checkin`,
    label: `打卡`
  }, {
    id: `review`,
    label: `评价`
  }, {
    id: `expense`,
    label: `消费`
  }, {
    id: `qa`,
    label: `问答`
  }, {
    id: `favorite`,
    label: `收藏`
  }];
  var oh = [`上海`, `杭州`, `广州`, `成都`, `深圳`];
  var sh = [{
    id: `emotion-coordinate`,
    label: `情绪坐标`,
    value: `17`,
    desc: `让自己平静的地方`,
    tone: `#20c997`,
    icon: `emotion`,
    detailTitle: `17 个低压补给点`,
    detail: `综合近 90 天的放空、惬意、满足记录，找出最稳定让情绪回落的地点。`,
    chartTitle: `心情来源`,
    stats: [{
      label: `平静记录`,
      value: `17`
    }, {
      label: `晚间占比`,
      value: `62%`
    }, {
      label: `复访地点`,
      value: `6`
    }],
    bars: [{
      label: `放空`,
      value: 38
    }, {
      label: `惬意`,
      value: 31
    }, {
      label: `满足`,
      value: 22
    }, {
      label: `灵感`,
      value: 9
    }],
    notes: [`咖啡馆和江边步道贡献最高`, `19:00 后的平静记录更集中`]
  }, {
    id: `peak-time`,
    label: `高频时刻`,
    value: `周三`,
    desc: `晚上最常出门记录`,
    tone: `#8b5cf6`,
    icon: `time`,
    detailTitle: `周三晚上最容易出门`,
    detail: `按星期和时段聚合打卡，周三 18:00-21:00 是本月最密集的记录窗口。`,
    chartTitle: `星期分布`,
    stats: [{
      label: `周三记录`,
      value: `6`
    }, {
      label: `高峰时间`,
      value: `20:14`
    }, {
      label: `晚间占比`,
      value: `73%`
    }],
    bars: [{
      label: `周一`,
      value: 28
    }, {
      label: `周二`,
      value: 36
    }, {
      label: `周三`,
      value: 100
    }, {
      label: `周四`,
      value: 46
    }, {
      label: `周五`,
      value: 58
    }, {
      label: `周末`,
      value: 62
    }],
    notes: [`通勤结束后的补给型打卡最多`, `周五偏向聚餐和收藏地点`]
  }, {
    id: `life-radius`,
    label: `生活半径`,
    value: `咖啡`,
    desc: `今年复访最多类目`,
    tone: `#ff6b16`,
    icon: `radius`,
    detailTitle: `咖啡撑起今年生活半径`,
    detail: `把复访、收藏和评价合在一起看，咖啡类地点最容易成为你的固定落点。`,
    chartTitle: `复访类目`,
    stats: [{
      label: `咖啡复访`,
      value: `11`
    }, {
      label: `平均距离`,
      value: `1.8km`
    }, {
      label: `收藏转化`,
      value: `42%`
    }],
    bars: [{
      label: `咖啡`,
      value: 100
    }, {
      label: `公园`,
      value: 64
    }, {
      label: `苏浙菜`,
      value: 48
    }, {
      label: `展馆`,
      value: 32
    }],
    notes: [`Peet's Coffee 是最稳定的落点`, `杨浦滨江和复兴公园形成第二生活圈`]
  }];
  var ch = [{
    label: `我的地点`,
    desc: `想去 / 收藏 / 常去`,
    route: `/place-library`,
    mark: `地点`,
    stat: `73 个地点`,
    tone: `#38bdf8`,
    icon: `place`
  }, {
    label: `成就`,
    desc: `本月生活徽章`,
    route: `/footprint-stats`,
    mark: `成就`,
    stat: `28 枚勋章`,
    tone: `#8b5cf6`,
    icon: `medal`
  }];
  var lh = {
    "5月": [{
      id: `calm`,
      value: `4`,
      label: `记录日`,
      eyebrow: `习惯回看`,
      title: `5月开局，你已经留下 4 天足迹`,
      desc: `假期和工作日交替出现，记录还不密，但已经能看见本月生活节奏的第一条线。`,
      tone: B.satisfied.color,
      bg: B.satisfied.bg,
      icon: B.satisfied.picUrl,
      insight: `5月的满足记录更集中在聚餐、咖啡和短途散步。`,
      chips: [`4 天`, `周末聚餐`, `咖啡补给`],
      records: [`peets-single-poi`, `bund-evening-hub`, `yangpu-river-steps`]
    }, {
      id: `neighborhood`,
      value: `2`,
      label: `高频片区`,
      eyebrow: `地点回看`,
      title: `2 个片区先亮了起来`,
      desc: `平凉路和外滩仍然是本月开头最稳定的活动半径，一边是日常补给，一边是晚间路线。`,
      tone: `#ff8a2a`,
      bg: `#fff3e8`,
      icon: B.inspired.picUrl,
      insight: `新月份刚开始，先把重复出现的片区沉淀下来。`,
      chips: [`平凉路`, `外滩`, `复访`],
      records: [`peets-single-poi`, `bund-evening-hub`, `wukang-photo-spot`]
    }, {
      id: `mood`,
      value: `满足`,
      label: `高频心情`,
      eyebrow: `情绪回看`,
      title: `本月最频繁心情是满足`,
      desc: `这几天的记录更像给自己补能量，吃饭、咖啡和短暂停留都带着一点正向反馈。`,
      tone: B.satisfied.color,
      bg: B.satisfied.bg,
      icon: B.satisfied.picUrl,
      insight: `满足感来自具体的小事，适合继续把地点和情绪一起记下来。`,
      chips: [`满足`, `聚餐`, `补能量`],
      records: [`peets-single-poi`, `xinrongjie-dinner`, `yangpu-river-steps`]
    }],
    "4月": [{
      id: `calm`,
      value: `6`,
      label: `松弛地点`,
      eyebrow: `情绪回看`,
      title: `这个月，你在 6 个地方感到松弛`,
      desc: `平静多出现在江边、咖啡馆和回家路上，不沉重，只是把日常的小变化轻轻记下来。`,
      tone: B.peaceful.color,
      bg: B.peaceful.bg,
      icon: B.peaceful.picUrl,
      insight: `Peet's Coffee、杨浦滨江和复兴公园贡献了最多平静记录。`,
      chips: [`江边`, `咖啡馆`, `回家路`],
      records: [`peets-single-poi`, `yangpu-river-steps`, `fuxing-park`]
    }, {
      id: `neighborhood`,
      value: `3`,
      label: `高频街区`,
      eyebrow: `地点回看`,
      title: `3 个街区反复出现在你的路线里`,
      desc: `外滩、平凉路和安福路成为本月最稳定的生活半径，吃饭、散步和拍照都串在一起。`,
      tone: `#ff8a2a`,
      bg: `#fff3e8`,
      icon: B.inspired.picUrl,
      insight: `高频地点不只是商户，也包含兴趣 POI 和独立笔记。`,
      chips: [`外滩`, `平凉路`, `安福路`],
      records: [`bund-evening-hub`, `yangpu-river-steps`, `yanping-note-only`]
    }, {
      id: `record-days`,
      value: `10`,
      label: `记录日`,
      eyebrow: `习惯回看`,
      title: `10 天留下了有效足迹`,
      desc: `这个月的记录集中在周三和周末，连续打卡正在把临时出门变成稳定习惯。`,
      tone: `#8b5cf6`,
      bg: `#f3efff`,
      icon: B.energized.picUrl,
      insight: `距离 14 天阶段奖励还差 4 天，晚间补一条也会计入。`,
      chips: [`周三晚上`, `周末散步`, `连续 7 天`],
      records: [`peets-single-poi`, `wukang-photo-spot`, `wujiaochang-late`]
    }],
    "3月": [{
      id: `calm`,
      value: `5`,
      label: `松弛地点`,
      eyebrow: `情绪回看`,
      title: `3月，你在 5 个地方慢下来`,
      desc: `咖啡馆和江边出现得更频繁，短暂停留也被记录成了稳定的平静坐标。`,
      tone: B.peaceful.color,
      bg: B.peaceful.bg,
      icon: B.peaceful.picUrl,
      insight: `复访地点更多，说明你开始有自己的固定补给站。`,
      chips: [`咖啡`, `江边`, `午后`],
      records: [`peets-single-poi`, `fuxing-park`, `yangpu-river-steps`]
    }, {
      id: `neighborhood`,
      value: `2`,
      label: `高频街区`,
      eyebrow: `地点回看`,
      title: `2 个街区撑起了3月路线`,
      desc: `平凉路和安福路占了大多数记录，路线更短，但回访更稳定。`,
      tone: `#ff8a2a`,
      bg: `#fff3e8`,
      icon: B.inspired.picUrl,
      insight: `同一片区内的商户、兴趣点和笔记开始互相关联。`,
      chips: [`平凉路`, `安福路`, `复访`],
      records: [`peets-single-poi`, `yanping-note-only`, `fuxing-park`]
    }, {
      id: `record-days`,
      value: `8`,
      label: `记录日`,
      eyebrow: `习惯回看`,
      title: `3月有 8 天留下足迹`,
      desc: `记录节奏比2月更密，零散出门被慢慢串成一条连续线。`,
      tone: `#8b5cf6`,
      bg: `#f3efff`,
      icon: B.energized.picUrl,
      insight: `本月已经跨过 7 天阶段奖励，可以继续冲 14 天。`,
      chips: [`8 天`, `连续 5 天`, `节奏恢复`],
      records: [`wukang-photo-spot`, `peets-single-poi`, `yangpu-river-steps`]
    }],
    "2月": [{
      id: `calm`,
      value: `4`,
      label: `松弛地点`,
      eyebrow: `情绪回看`,
      title: `2月，你收下了 4 个松弛坐标`,
      desc: `春节后的记录不算密，但每一条都更像给自己留的缓冲带。`,
      tone: B.peaceful.color,
      bg: B.peaceful.bg,
      icon: B.peaceful.picUrl,
      insight: `公园和茶园的平静记录占比更高。`,
      chips: [`公园`, `茶园`, `下午`],
      records: [`fuxing-park`, `hangzhou-tea`, `peets-single-poi`]
    }, {
      id: `neighborhood`,
      value: `2`,
      label: `高频街区`,
      eyebrow: `地点回看`,
      title: `2 个常去片区重新亮起`,
      desc: `城市半径还在恢复，少量复访地点先把路线托住了。`,
      tone: `#ff8a2a`,
      bg: `#fff3e8`,
      icon: B.inspired.picUrl,
      insight: `本月更适合看复访和收藏，不适合追求数量。`,
      chips: [`复兴公园`, `龙井村`, `复访`],
      records: [`fuxing-park`, `hangzhou-tea`, `yanping-note-only`]
    }, {
      id: `record-days`,
      value: `6`,
      label: `记录日`,
      eyebrow: `习惯回看`,
      title: `2月有 6 天完成记录`,
      desc: `从低频恢复开始，已经足够形成一条轻量的月份回看。`,
      tone: `#8b5cf6`,
      bg: `#f3efff`,
      icon: B.energized.picUrl,
      insight: `再补 1 天就能跨到 7 天阶段奖励。`,
      chips: [`6 天`, `春节后`, `恢复中`],
      records: [`hangzhou-tea`, `fuxing-park`, `wukang-photo-spot`]
    }]
  };

  APP.$f = $f;
  APP.$m = $m;
  APP.$p = $p;
  APP.Am = Am;
  APP.Ap = Ap;
  APP.MoodFilterBar = MoodFilterBar;
  APP.Bp = Bp;
  APP.Cm = Cm;
  APP.Cp = Cp;
  APP.Dm = Dm;
  APP.Dp = Dp;
  APP.Em = Em;
  APP.Ep = Ep;
  APP.Fm = Fm;
  APP.Fp = Fp;
  APP.Gm = Gm;
  APP.Gp = Gp;
  APP.Hm = Hm;
  APP.Hp = Hp;
  APP.Im = Im;
  APP.Ip = Ip;
  APP.Jm = Jm;
  APP.Jp = Jp;
  APP.Km = Km;
  APP.Kp = Kp;
  APP.Lm = Lm;
  APP.Lp = Lp;
  APP.Mm = Mm;
  APP.Mp = Mp;
  APP.Nm = Nm;
  APP.Np = Np;
  APP.Om = Om;
  APP.Op = Op;
  APP.Pm = Pm;
  APP.Pp = Pp;
  APP.Qm = Qm;
  APP.Qp = Qp;
  APP.Rm = Rm;
  APP.Rp = Rp;
  APP.Sm = Sm;
  APP.Sp = Sp;
  APP.Tm = Tm;
  APP.Tp = Tp;
  APP.Um = Um;
  APP.Up = Up;
  APP.Vm = Vm;
  APP.Vp = Vp;
  APP.Wm = Wm;
  APP.Wp = Wp;
  APP.Xm = Xm;
  APP.Xp = Xp;
  APP.Ym = Ym;
  APP.Yp = Yp;
  APP.Zm = Zm;
  APP.Zp = Zp;
  APP._Component37 = _Component37;
  APP._Component38 = _Component38;
  APP._Component39 = _Component39;
  APP._Component40 = _Component40;
  APP._Component41 = _Component41;
  APP._Component42 = _Component42;
  APP._Component43 = _Component43;
  APP._Component44 = _Component44;
  APP._Component45 = _Component45;
  APP._Component46 = _Component46;
  APP._Component47 = _Component47;
  APP._Component48 = _Component48;
  APP._Component49 = _Component49;
  APP._Component50 = _Component50;
  APP._Component51 = _Component51;
  APP._Component52 = _Component52;
  APP._Component53 = _Component53;
  APP._Component54 = _Component54;
  APP._Component55 = _Component55;
  APP._Component56 = _Component56;
  APP._Component57 = _Component57;
  APP._Component58 = _Component58;
  APP._Component59 = _Component59;
  APP._Component60 = _Component60;
  APP._Component61 = _Component61;
  APP._Component62 = _Component62;
  APP._Component63 = _Component63;
  APP._Component64 = _Component64;
  APP._Component65 = _Component65;
  APP._Component66 = _Component66;
  APP._Component67 = _Component67;
  APP._Component68 = _Component68;
  APP.CheckinTimelineList = CheckinTimelineList;
  APP._Component78 = _Component78;
  APP._m = _m;
  APP._p = _p;
  APP.ah = ah;
  APP.bm = bm;
  APP.bp = bp;
  APP.ch = ch;
  APP.cp = cp;
  APP.eh = eh;
  APP.fp = fp;
  APP.ih = ih;
  APP.kp = kp;
  APP.lh = lh;
  APP.lp = lp;
  APP.mp = mp;
  APP.nh = nh;
  APP.oh = oh;
  APP.pp = pp;
  APP.qm = qm;
  APP.qp = qp;
  APP.rh = rh;
  APP.sh = sh;
  APP.th = th;
  APP.vm = vm;
  APP.vp = vp;
  APP.wm = wm;
  APP.xm = xm;
  APP.xp = xp;
  APP.ym = ym;
  APP.yp = yp;
  APP.zm = zm;
}
