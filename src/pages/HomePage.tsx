// HomePage
import type { LegacyAppNamespace } from '../types/legacy-app';
import type { LegacyAny } from '../types/legacy-runtime';

export default function registerHomePage(APP: LegacyAppNamespace) {
  const c = APP.c;
  const i = APP.i;
  const l = APP.l;
  const n = APP.n;
  const o = APP.o;
  const r = APP.r;
  const s = APP.s;
  const t = APP.t;
  const u = APP.u;
  const a = APP.a;
  const e = APP.e;
  const U = APP.U as typeof import('../data/shared-images').DEMO_IMAGE_URLS;
  const B = APP.B;
  const Fragment = APP.Fragment;
  const Tr = APP.Tr;
  const V = APP.V;
  const TabPageShell = APP.TabPageShell;
  const b = APP.b;
  const it = APP.it;
  const tt = APP.tt;
  const v = APP.v;
  function HomePage({
    onOpenLBS: e,
    onStatusToneChange: t
  }) {
    let n = it();
    let r = tt();
    const Component75 = `img`;
    const Component76 = `button`;
    const Component77 = `button`;
    const Component78 = `button`;
    const Component79 = `section`;
    const Component80 = `img`;
    const Component81 = `div`;
    const Component82 = `h2`;
    const Component83 = `img`;
    const Component84 = `span`;
    const Component85 = `b`;
    const Component86 = `em`;
    const Component87 = `div`;
    const Component88 = `div`;
    const Component89 = `article`;
    const Component90 = `div`;
    const Component91 = `section`;
    const Component92 = `main`;
    const Component93 = `div`;
    return <Component93 className={`home-page`}><Component92 className={`home-content`}><Component79 className={`home-top-shot`} aria-label={`大众点评首页导航`}><Component75 src={`https://img.meituan.net/dpmobile/98fbc183ec7c2ef0aab531e464bbaa57570187.jpg.webp`} alt={``} draggable={`false`} /><Component76 className={`home-back-hotspot`} type={`button`} aria-label={`返回`} onClick={() => n(-1)} /><Component77 className={`home-food-hotspot`} type={`button`} aria-label={`进入美食频道`} onClick={() => n(`/food`)} /><Component78 className={`home-scene-hotspot`} type={`button`} aria-label={`切换预览场景`} onClick={() => n({
            pathname: `/scene-select`,
            search: r.search
          })} /></Component79><Component91 className={`home-feed`} aria-label={`推荐信息流`}><Component90 className={`home-feed-grid`}>{Tr.map(e => <Component89 className={`home-feed-card`} onClick={() => n(`/note/${e.id}`)} key={e.id}><Component81 className={`home-feed-cover`} style={{
                aspectRatio: e.ratio
              }}><Component80 src={e.image} alt={``} /></Component81><Component88 className={`home-feed-body`}><Component82>{e.title}</Component82><Component87 className={`home-feed-meta`}><Component84><Component83 src={e.avatar} alt={``} />{e.author}</Component84>{e.level && <Component85>{e.level}</Component85>}<Component86>{`♡ `}{e.likes}</Component86></Component87></Component88></Component89>)}</Component90></Component91></Component92><TabPageShell active={`home`} onOpenLBS={e} onStatusToneChange={t} showGuide={true} /></Component93>;
  }
  var Dr = Object.values(B);
  function Or({
    emotions: e = Dr,
    selectedEmotionId: t,
    currentEmotion: n,
    title: r = `切换情绪`,
    empty: i = false,
    className: a = ``,
    skin: o = `dark`,
    onSelect: s
  }) {
    let c = n || e.find(e => e.id === t);
    const Component94 = `strong`;
    const Component95 = `img`;
    const Component96 = `span`;
    const Component97 = `div`;
    const Component98 = `img`;
    const Component99 = `span`;
    const Component100 = `button`;
    const Component101 = `div`;
    const Component102 = `section`;
    return <Component102 className={`emotion-picker-popover ${o === `light` ? `is-light` : ``} ${a}`.trim()} aria-label={r} style={{
      "--mood-color": c?.color || `#52D08D`
    }}><Component97 className={`emotion-picker-popover-head`}><Component94>{r}</Component94><Component96 className={i ? `is-empty` : ``}>{!i && c?.picUrl && <Component95 src={c.picUrl} alt={``} />}{i ? `待补充` : c?.label || `未选择`}</Component96></Component97><Component101 className={`emotion-picker-grid`}>{e.map(e => <Component100 className={`emotion-picker-option ${e.id === t ? `is-active` : ``}`} type={`button`} style={{
          "--item-color": e.color
        }} onClick={() => s?.(e)} key={e.id}><Component98 src={e.picUrl} alt={``} /><Component99>{e.label}</Component99></Component100>)}</Component101></Component102>;
  }
  function _Component15({
    relationship: e
  }) {
    if (!e) {
      return null;
    }
    let t = it();
    let [n, r] = (0, v.useState)(false);
    let [i, a] = (0, v.useState)(`mine`);
    let o = Nr(e);
    let s = Mr(e);
    let c = zr(e.topEmotion);
    let l = e.distribution.map(e => ({
      ...e,
      emotion: zr(e.emotion)
    })).filter(e => e.emotion);
    let u = Pr(e);
    let d = i === `city` && u.length ? `city` : `mine`;
    let f = n => {
      let r = n.eventId || n.recordId || e.defaultRecordId;
      if (r) {
        t(`/checkin-detail/${r}`);
      }
    };
    const Component103 = `b`;
    const Component104 = `strong`;
    const Component105 = `img`;
    const Component106 = `em`;
    const Component107 = `span`;
    const Component108 = `div`;
    const Component109 = `i`;
    const Component110 = `button`;
    const Component111 = `div`;
    const Component112 = `h2`;
    const Component113 = `div`;
    const Component114 = `img`;
    const Component115 = `b`;
    const Component116 = `span`;
    const Component117 = `em`;
    const Component118 = `button`;
    const Component119 = `div`;
    const Component120 = `div`;
    const Component121 = `div`;
    const Component122 = `span`;
    const Component123 = `p`;
    const Component124 = `div`;
    const Component125 = `button`;
    const Component126 = `button`;
    const Component127 = `div`;
    const Component128 = `div`;
    const Component129 = `img`;
    const Component130 = `strong`;
    const Component131 = `em`;
    const Component132 = `span`;
    const Component133 = `b`;
    const Component134 = `i`;
    const Component135 = `div`;
    const Component136 = `div`;
    const Component137 = `span`;
    const Component138 = `div`;
    const Component139 = `img`;
    const Component140 = `span`;
    const Component141 = `b`;
    const Component142 = `i`;
    const Component143 = `em`;
    const Component144 = `div`;
    const Component145 = `div`;
    const Component146 = `div`;
    const Component147 = `div`;
    const Component148 = `div`;
    const Component149 = `section`;
    return <Component149 className={`poi-relationship-card ${n ? `is-expanded` : ``}`}><Component111 className={`poi-rel-summary`}><Component104>{`我已打卡 `}<Component103>{e.visits}</Component103>{` 次这家门店`}</Component104><Component108 className={`poi-rel-recent`} aria-label={`最近三次心情`}>{o.map((e, t) => <Component107 style={{
            "--rel-emotion-color": e.color
          }} key={`${e.id}-${t}`}><Component105 src={e.picUrl} alt={``} /><Component106>{e.label}</Component106></Component107>)}</Component108><Component110 className={`poi-rel-expand`} type={`button`} aria-expanded={n} onClick={() => r(e => !e)}>{n ? `收起` : `展开`}<Component109 aria-hidden={`true`} /></Component110></Component111><Component148 className={`poi-rel-detail-wrap`} aria-hidden={!n}><Component147 className={`poi-rel-detail`}><Component121 className={`poi-rel-history`}><Component113><Component112>{`历次打卡`}</Component112></Component113><Component120 className={`poi-rel-history-window`} aria-label={`历次打卡记录`}><Component119 className={`poi-rel-history-track`}>{s.map(e => <Component118 className={`poi-rel-history-row`} type={`button`} onClick={() => f(e)} key={`${e.date}-${e.time}-${e.label}`}><Component114 src={e.emotion.picUrl} alt={``} /><Component115>{e.label}</Component115><Component116>{e.date}</Component116>{e.time && <Component117>{e.time}</Component117>}</Component118>)}</Component119></Component120></Component121><Component128 className={`poi-rel-mood-head`}><Component124><Component122>{d === `city` ? `同城网友选择` : `我的最常记录`}</Component122><Component123>{d === `city` ? `${e.cityLabel || `同城`}用户打卡这家店时选择的情绪` : `你在这家店最常留下的心情`}</Component123></Component124><Component127 className={`poi-rel-mood-switch`} role={`tablist`} aria-label={`打卡情绪范围`}><Component125 className={d === `mine` ? `active` : ``} type={`button`} role={`tab`} aria-selected={d === `mine`} onClick={() => a(`mine`)}>{`我的`}</Component125><Component126 className={d === `city` ? `active` : ``} type={`button`} role={`tab`} aria-selected={d === `city`} onClick={() => a(`city`)}>{`同城`}</Component126></Component127></Component128>{d === `city` ? <Component136 className={`poi-rel-city-choices`}>{u.map((e, t) => <Component135 className={`poi-rel-city-choice`} style={{
              "--rel-emotion-color": e.emotion.color,
              "--rel-choice-percent": `${e.percent}%`
            }} key={e.emotion.id}><Component129 src={e.emotion.picUrl} alt={``} /><Component132><Component130>{e.emotion.label}</Component130><Component131>{e.copy}</Component131></Component132><Component133>{e.percent}{`%`}</Component133><Component134 aria-hidden={`true`} /></Component135>)}</Component136> : <V.Fragment><Component138 className={`poi-rel-mood`}><Component137>{`高频心情`}</Component137>{c && <_Component10 emotion={c} />}</Component138><Component145 className={`poi-rel-bars`}>{l.map(e => <Component144 key={e.emotion.id}><Component140><Component139 src={e.emotion.picUrl} alt={``} />{e.emotion.label}</Component140><Component142><Component141 style={{
                    width: `${e.percent}%`,
                    background: e.emotion.color
                  }} /></Component142><Component143>{e.percent}{`%`}</Component143></Component144>)}</Component145></V.Fragment>}<Component146 className={`poi-rel-friends`}><Ar type={`visited`} count={e.friendsVisited} avatars={e.friendAvatars} text={`${e.friendsVisited} 个好友来过`} /><Ar type={`favorited`} count={e.friendsFavorited} avatars={e.favoriteAvatars} text={`${e.friendsFavorited} 个好友收藏了`} /></Component146></Component147></Component148></Component149>;
  }
  function Ar({
    type: e,
    count: t,
    avatars: n,
    text: r
  }) {
    let i = (n || Rr).slice(0, Math.min(t || 0, 3));
    const Component150 = `span`;
    const Component151 = `strong`;
    const Component152 = `img`;
    const Component153 = `div`;
    const Component154 = `div`;
    return <Component154 className={`poi-rel-friend-row`}><Component150 className={`poi-rel-friend-icon`}>{e === `visited` ? <Br /> : <Vr />}</Component150><Component151>{r}</Component151>{i.length > 0 && <Component153 className={`poi-rel-avatars`}>{i.map((e, t) => <Component152 src={e} alt={``} key={`${e}-${t}`} />)}</Component153>}</Component154>;
  }
  function _Component10({
    emotion: e
  }) {
    const Component155 = `img`;
    const Component156 = `span`;
    return <Component156 className={`poi-rel-emotion-pill`} style={{
      "--rel-emotion-color": e.color
    }}><Component155 src={e.picUrl} alt={``} />{e.label}</Component156>;
  }
  function Mr(e) {
    return (e.checkinRecords?.length ? e.checkinRecords : [{
      date: e.lastCheckin || `04-29`,
      time: ``,
      emotion: e.topEmotion
    }]).map(e => {
      let t = zr(e.emotionId || e.emotion);
      if (t) {
        return {
          ...e,
          emotion: t,
          label: e.label || t.label
        };
      } else {
        return null;
      }
    }).filter(Boolean).slice(0, 3);
  }
  function Nr(e) {
    let t = e.recentEmotionIds || e.recentEmotions;
    if (t?.length) {
      return t.map(zr).filter(Boolean).slice(0, 3);
    } else {
      return (e.distribution || []).map(e => zr(e.emotion)).filter(Boolean).slice(0, 3);
    }
  }
  function Pr(e) {
    let t = e.cityChoices?.length ? e.cityChoices : e.cityDistribution;
    return (t?.length ? t : e.distribution || []).map((t, n) => {
      let r = zr(t.emotionId || t.emotion);
      if (r) {
        return {
          ...t,
          emotion: r,
          percent: t.percent || t.ratio || 0,
          copy: t.copy || Lr(r, n, e.cityLabel)
        };
      } else {
        return null;
      }
    }).filter(e => e && e.percent > 0).slice(0, 4);
  }
  var Fr = {
    surprised: `excited`,
    tired: `work`,
    healing: `cozy`,
    normal: `seed`
  };
  var Ir = {
    satisfied: [`来这儿犒赏胃口`, `吃完会想再约一次`, `很适合认真吃一顿`],
    healing: [`把疲惫慢慢放下`, `适合给自己回回血`, `离开时轻了一点`],
    surprised: [`容易收获小惊喜`, `藏着意外加分项`, `盲点也不太会踩雷`],
    peaceful: [`适合安静坐一会`, `让节奏慢下来`, `不赶时间时很舒服`],
    cozy: [`适合慢下来小坐`, `松弛感很容易出现`, `像给一天留个空白`],
    inspired: [`灵感容易冒出来`, `适合带着想法来`, `会想顺手记两句`],
    coffee: [`困意清零来一杯`, `适合把状态拉回来`, `下午续航刚刚好`],
    energized: [`很快把电量补满`, `适合重新出发`, `越待越有精神`],
    tired: [`疲惫时有人懂`, `适合轻轻歇一会`, `不用硬撑的地方`],
    normal: [`日常也值得一来`, `稳稳当当不出错`, `附近人常来放松`]
  };
  function Lr(e, t, n) {
    let r = Ir[e.id];
    if (r?.length) {
      return r[t % r.length];
    } else {
      return `${n || `同城`}用户常留下这种心情`;
    }
  }
  var Rr = [`https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png.webp`, `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png.webp`, `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png.webp`];
  function zr(e) {
    let t = typeof e == `string` ? {
      id: e
    } : e;
    let n = t?.id;
    let r = B[Fr[n] || n];
    if (r) {
      return {
        ...r,
        id: n || r.id,
        label: t?.label || r.label,
        color: t?.color || r.color,
        bg: t?.bg || r.bg,
        picUrl: r.picUrl
      };
    } else {
      return t || null;
    }
  }
  function Br() {
    const Component157 = `path`;
    const Component158 = `path`;
    const Component159 = `path`;
    const Component160 = `svg`;
    return <Component160 viewBox={`0 0 16 16`} aria-hidden={`true`}><Component157 d={`M6.2 7.3a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z`} /><Component158 d={`M1.9 13.4c.6-2.5 2.2-3.8 4.3-3.8 2 0 3.6 1.3 4.2 3.8`} /><Component159 d={`M11.8 5.1v3.2m-1.6-1.6h3.2`} /></Component160>;
  }
  function Vr() {
    const Component161 = `path`;
    const Component162 = `svg`;
    return <Component162 viewBox={`0 0 16 16`} aria-hidden={`true`}><Component161 d={`m8 13.4-4.3-4A3 3 0 0 1 2.8 6c.7-1.8 3-2.1 4.1-.6L8 6.7l1.1-1.3c1.1-1.5 3.4-1.2 4.1.6.5 1.2.1 2.5-.9 3.4L8 13.4Z`} /></Component162>;
  }
  var H = {
    satisfied: {
      id: `satisfied`,
      emoji: `🙂`,
      label: `满足`,
      color: `#ff6b35`,
      bg: `#fff1e8`,
      picUrl: B.satisfied.picUrl
    },
    peaceful: {
      id: `peaceful`,
      emoji: `😌`,
      label: `平静`,
      color: `#5aa7e8`,
      bg: `#edf7ff`,
      picUrl: B.peaceful.picUrl
    },
    surprised: {
      id: `surprised`,
      emoji: `🤩`,
      label: `惊喜`,
      color: `#9b6bff`,
      bg: `#f4efff`,
      picUrl: B.excited.picUrl
    },
    tired: {
      id: `tired`,
      emoji: `😫`,
      label: `疲惫`,
      color: `#718199`,
      bg: `#eef2f6`,
      picUrl: B.work.picUrl
    },
    healing: {
      id: `healing`,
      emoji: `🌿`,
      label: `治愈`,
      color: `#3fbf73`,
      bg: `#edf9f1`,
      picUrl: B.cozy.picUrl
    },
    normal: {
      id: `normal`,
      emoji: `🙂`,
      label: `一般`,
      color: `#9a8f7a`,
      bg: `#f6f1e8`,
      picUrl: B.seed.picUrl
    }
  };
  var Hr = [{
    id: `1`,
    author: {
      name: `黄姜测纳豆`,
      avatar: `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png.webp`
    },
    title: `我打卡的第1家必吃榜餐厅`,
    autoTitle: `和朋友一起的满足晚餐`,
    date: `02-14`,
    fullDate: `2026-02-14`,
    weekday: `周六`,
    time: `19:42`,
    scene: `晚餐`,
    city: `温岭市`,
    businessArea: `九龙区`,
    category: `浙菜`,
    emotion: H.satisfied,
    copy: `和朋友一起吃的晚餐，环境很舒服～
  好吃又开心的一顿饭，值得记录 ✨`,
    media: [{
      type: `image`,
      src: `https://img.meituan.net/dpmobile/1b668bab19164d94c2e37c42780466d9542781.png.webp`,
      alt: `林家铺子的晚餐菜品`
    }],
    poi: {
      id: `xinrongjie`,
      name: `林家铺子（银泰店）`,
      city: `温岭市`,
      area: `九龙区`,
      businessArea: `九龙区`,
      category: `浙菜`,
      image: `https://img.meituan.net/dpmobile/43b9dd1c77437cd1b466bb92f8623cfb43926.png.webp`,
      routeId: `xinrongjie`
    },
    relationships: {
      location: {
        status: `done`,
        label: `关联地点`
      },
      consumption: {
        status: `done`,
        amount: 65,
        type: `餐饮`,
        receipt: true,
        invoice: false,
        note: `红烧肉、青菜和鲳鱼`
      },
      note: {
        status: `done`,
        id: `home-left`,
        title: `这顿饭值得记一下`
      },
      review: {
        status: `done`,
        id: `lin-review`,
        title: `环境舒服，菜很稳`
      },
      favorite: {
        status: `done`,
        label: `已收藏地点`
      },
      companions: {
        status: `done`,
        names: [`小鹿`, `阿泽`],
        label: `和朋友一起`
      },
      qa: {
        status: `none`
      },
      order: {
        status: `done`,
        code: `DP2026021401`
      },
      tickets: [],
      recommender: {
        name: `小鹿乱撞`,
        relation: `朋友推荐`
      }
    },
    social: {
      likes: 128,
      comments: 16,
      favorites: 89,
      liked: true,
      commentsList: [{
        id: 1,
        avatar: `https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png.webp`,
        name: `小鹿乱撞`,
        text: `看起来好好吃！改天也去试试～`,
        time: `1小时前`
      }, {
        id: 2,
        avatar: `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png.webp`,
        name: `阿泽`,
        text: `这家我也爱，清蒸鲳鱼绝了！`,
        time: `2小时前`
      }]
    }
  }, {
    id: `2`,
    author: {
      name: `橘子汽水星球`,
      avatar: `https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop`
    },
    title: `下班后在江边慢下来`,
    autoTitle: `一段平静的江边散步`,
    date: `04-29`,
    fullDate: `2026-04-29`,
    weekday: `周三`,
    time: `21:08`,
    scene: `散步`,
    city: `上海`,
    businessArea: `杨浦滨江`,
    category: `公园绿地`,
    emotion: H.peaceful,
    copy: `风从江面吹过来，脑子终于安静了一点。`,
    media: [],
    poi: {
      id: `park`,
      name: `杨浦滨江步道`,
      city: `上海`,
      area: `杨浦区`,
      businessArea: `杨浦滨江`,
      category: `江边步道`,
      image: `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=160&h=160&fit=crop`,
      routeId: `park`
    },
    relationships: {
      location: {
        status: `done`,
        label: `关联地点`
      },
      consumption: {
        status: `none`
      },
      note: {
        status: `none`
      },
      review: {
        status: `none`
      },
      favorite: {
        status: `done`,
        label: `让自己平静的地方`
      },
      companions: {
        status: `none`,
        names: []
      },
      recommender: {
        name: `自己发现`,
        relation: `路过发现`
      }
    },
    social: {
      likes: 46,
      comments: 5,
      favorites: 31,
      liked: false,
      commentsList: [{
        id: 1,
        avatar: `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`,
        name: `Morning`,
        text: `晚上走这里真的很放松。`,
        time: `20分钟前`
      }]
    }
  }, {
    id: `3`,
    author: {
      name: `橘子汽水星球`,
      avatar: `https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop`
    },
    title: `咖啡馆里突然想通了方案`,
    autoTitle: `一次惊喜的午后咖啡`,
    date: `04-24`,
    fullDate: `2026-04-24`,
    weekday: `周五`,
    time: `15:36`,
    scene: `咖啡`,
    city: `上海`,
    businessArea: `平凉路`,
    category: `咖啡厅`,
    emotion: H.surprised,
    copy: `本来只是来躲一会儿雨，结果把卡住的方案顺出来了。`,
    media: [{
      type: `image`,
      src: `https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=720&h=420&fit=crop`,
      alt: `咖啡馆桌面`
    }],
    poi: {
      id: `coffee`,
      name: `Peet's Coffee`,
      city: `上海`,
      area: `杨浦区`,
      businessArea: `平凉路`,
      category: `咖啡厅`,
      image: `https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=160&h=160&fit=crop`,
      routeId: `coffee`
    },
    relationships: {
      location: {
        status: `done`
      },
      consumption: {
        status: `done`,
        amount: 39,
        type: `咖啡`,
        receipt: false
      },
      note: {
        status: `done`,
        id: `coffee-note`,
        title: `雨天咖啡馆`
      },
      review: {
        status: `none`
      },
      favorite: {
        status: `done`,
        label: `常去咖啡`
      },
      companions: {
        status: `none`,
        names: []
      },
      recommender: {
        name: `阿泽`,
        relation: `朋友推荐`
      }
    },
    social: {
      likes: 82,
      comments: 9,
      favorites: 57,
      liked: false,
      commentsList: []
    }
  }, {
    id: `4`,
    author: {
      name: `橘子汽水星球`,
      avatar: `https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop`
    },
    title: `凌晨便利店补给`,
    autoTitle: `有点疲惫的夜路`,
    date: `04-18`,
    fullDate: `2026-04-18`,
    weekday: `周六`,
    time: `00:42`,
    scene: `夜宵`,
    city: `上海`,
    businessArea: `五角场`,
    category: `便利店`,
    emotion: H.tired,
    copy: `加班到很晚，买了热饭团和牛奶，回家路上缓过来一点。`,
    media: [],
    poi: {
      id: `late-canteen`,
      name: `全家便利店`,
      city: `上海`,
      area: `杨浦区`,
      businessArea: `五角场`,
      category: `便利店`,
      image: `https://images.unsplash.com/photo-1542838132-92c53300491e?w=160&h=160&fit=crop`,
      routeId: `late-canteen`
    },
    relationships: {
      location: {
        status: `done`
      },
      consumption: {
        status: `done`,
        amount: 23,
        type: `餐饮`,
        receipt: true
      },
      note: {
        status: `none`
      },
      review: {
        status: `none`
      },
      favorite: {
        status: `none`
      },
      companions: {
        status: `none`,
        names: []
      }
    },
    social: {
      likes: 21,
      comments: 2,
      favorites: 7,
      liked: false,
      commentsList: []
    }
  }, {
    id: `5`,
    author: {
      name: `橘子汽水星球`,
      avatar: `https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop`
    },
    title: `公园晒太阳回血`,
    autoTitle: `周末的治愈感`,
    date: `04-13`,
    fullDate: `2026-04-13`,
    weekday: `周一`,
    time: `16:12`,
    scene: `周末`,
    city: `上海`,
    businessArea: `复兴公园`,
    category: `公园`,
    emotion: H.healing,
    copy: `坐在长椅上看树影晃了一会儿，整个人轻了很多。`,
    media: [{
      type: `image`,
      src: `https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=720&h=420&fit=crop`,
      alt: `公园绿荫`
    }],
    poi: {
      id: `park`,
      name: `复兴公园`,
      city: `上海`,
      area: `黄浦区`,
      businessArea: `新天地`,
      category: `公园绿地`,
      image: `https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=160&h=160&fit=crop`,
      routeId: `park`
    },
    relationships: {
      location: {
        status: `done`
      },
      consumption: {
        status: `none`
      },
      note: {
        status: `done`,
        id: `park-note`,
        title: `春天的椅子`
      },
      review: {
        status: `none`
      },
      favorite: {
        status: `done`,
        label: `治愈地点`
      },
      companions: {
        status: `done`,
        names: [`小鹿`]
      }
    },
    social: {
      likes: 64,
      comments: 4,
      favorites: 42,
      liked: true,
      commentsList: []
    }
  }];
  var Ur = {
    title: `下班后城市散步家`,
    lines: [`你有 17 个让自己平静的地方`, `最常在周三晚上打卡`, `今年复访最多的是咖啡馆`],
    stats: [{
      label: `打卡事件`,
      value: 128
    }, {
      label: `关联地点`,
      value: 73
    }, {
      label: `有情绪`,
      value: `82%`
    }]
  };
  var Wr = [{
    id: `peets`,
    tab: [`收藏`, `常去`, `去过`],
    name: `Peet's Coffee`,
    meta: `咖啡厅 · 平凉路`,
    city: `上海`,
    category: `咖啡`,
    emotion: H.surprised,
    image: `https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=180&h=180&fit=crop`,
    status: `你收藏过`,
    latest: `最近一次：04-24 · 惊喜`,
    friend: `好友小鹿也想去`
  }, {
    id: `lin-shop`,
    tab: [`去过`, `收藏`],
    name: `林家铺子（银泰店）`,
    meta: `浙菜 · 九龙区`,
    city: `温岭市`,
    category: `美食`,
    emotion: H.satisfied,
    image: `https://img.meituan.net/dpmobile/43b9dd1c77437cd1b466bb92f8623cfb43926.png`,
    status: `来过 3 次`,
    latest: `最近一次：02-14 · 满足`,
    friend: `阿泽也来过`
  }, {
    id: `river`,
    tab: [`常去`, `去过`],
    name: `杨浦滨江步道`,
    meta: `江边步道 · 杨浦滨江`,
    city: `上海`,
    category: `散步`,
    emotion: H.peaceful,
    image: `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=180&h=180&fit=crop`,
    status: `让你平静 9 次`,
    latest: `最近一次：04-29 · 平静`,
    friend: `3 个好友也来过`
  }, {
    id: `garden`,
    tab: [`想去`],
    name: `花园露台餐厅`,
    meta: `西餐 · 新天地`,
    city: `上海`,
    category: `美食`,
    emotion: H.healing,
    image: `https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=180&h=180&fit=crop`,
    status: `想去`,
    latest: `小鹿推荐过`,
    friend: `好友小鹿也想去`
  }, {
    id: `avoid`,
    tab: [`避雷`, `去过`],
    name: `雨天排队小馆`,
    meta: `小吃 · 人民广场`,
    city: `上海`,
    category: `美食`,
    emotion: H.tired,
    image: `https://images.unsplash.com/photo-1555126634-323283e090fa?w=180&h=180&fit=crop`,
    status: `避雷过`,
    latest: `排队 48 分钟`,
    friend: `暂无好友想去`
  }];
  var Gr = {
    xinrongjie: {
      visits: 3,
      cityLabel: `上海`,
      lastCheckin: `04-29`,
      recentEmotionIds: [`satisfied`, `cozy`, `peaceful`],
      defaultRecordId: `bund-evening-hub`,
      checkinRecords: [{
        date: `04-29`,
        time: `21:08`,
        emotionId: `satisfied`,
        label: `满足`,
        eventId: `bund-evening-hub`
      }, {
        date: `04-24`,
        time: `15:36`,
        emotionId: `cozy`,
        label: `惬意`,
        eventId: `peets-single-poi`
      }, {
        date: `02-14`,
        time: `19:42`,
        emotionId: `peaceful`,
        label: `放空`,
        eventId: `fuxing-park`
      }],
      topEmotion: H.satisfied,
      distribution: [{
        emotion: H.satisfied,
        percent: 32
      }, {
        emotion: H.peaceful,
        percent: 24
      }, {
        emotion: H.surprised,
        percent: 18
      }, {
        emotion: H.tired,
        percent: 8
      }],
      cityChoices: [{
        emotion: H.surprised,
        percent: 36
      }, {
        emotion: H.satisfied,
        percent: 31
      }, {
        emotion: H.healing,
        percent: 20
      }, {
        emotion: H.peaceful,
        percent: 13
      }],
      friendsVisited: 4,
      friendsFavorited: 2,
      friendAvatars: [`https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png`, `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`, `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`],
      favoriteAvatars: [`https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`, `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`]
    },
    coffee: {
      visits: 8,
      cityLabel: `上海`,
      lastCheckin: `04-24`,
      recentEmotionIds: [`inspired`, `coffee`, `peaceful`],
      defaultRecordId: `peets-single-poi`,
      checkinRecords: [{
        date: `04-24`,
        time: `15:36`,
        emotionId: `inspired`,
        label: `灵感`,
        eventId: `peets-single-poi`
      }, {
        date: `04-12`,
        time: `10:20`,
        emotionId: `coffee`,
        label: `提神`,
        eventId: `pingliang-window-note`
      }, {
        date: `03-31`,
        time: `18:04`,
        emotionId: `peaceful`,
        label: `放空`,
        eventId: `yangpu-river-steps`
      }],
      topEmotion: H.surprised,
      distribution: [{
        emotion: H.surprised,
        percent: 38
      }, {
        emotion: H.peaceful,
        percent: 21
      }, {
        emotion: H.healing,
        percent: 19
      }],
      cityChoices: [{
        emotion: H.healing,
        percent: 34
      }, {
        emotion: H.surprised,
        percent: 26
      }, {
        emotion: H.peaceful,
        percent: 22
      }, {
        emotion: H.satisfied,
        percent: 18
      }],
      friendsVisited: 3,
      friendsFavorited: 5,
      friendAvatars: [`https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png`, `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`, `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`],
      favoriteAvatars: [`https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`, `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`, `https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png`]
    },
    park: {
      visits: 6,
      cityLabel: `上海`,
      lastCheckin: `04-29`,
      recentEmotionIds: [`peaceful`, `cozy`, `energized`],
      defaultRecordId: `fuxing-park`,
      checkinRecords: [{
        date: `04-29`,
        time: `21:08`,
        emotionId: `peaceful`,
        label: `放空`,
        eventId: `yangpu-river-steps`
      }, {
        date: `04-08`,
        time: `17:18`,
        emotionId: `cozy`,
        label: `惬意`,
        eventId: `fuxing-park`
      }, {
        date: `03-22`,
        time: `09:36`,
        emotionId: `energized`,
        label: `满电`,
        eventId: `wukang-photo-spot`
      }],
      topEmotion: H.peaceful,
      distribution: [{
        emotion: H.peaceful,
        percent: 44
      }, {
        emotion: H.healing,
        percent: 28
      }, {
        emotion: H.satisfied,
        percent: 12
      }],
      cityChoices: [{
        emotion: H.peaceful,
        percent: 41
      }, {
        emotion: H.healing,
        percent: 29
      }, {
        emotion: H.surprised,
        percent: 17
      }, {
        emotion: H.satisfied,
        percent: 13
      }],
      friendsVisited: 6,
      friendsFavorited: 3,
      friendAvatars: [`https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png`, `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`, `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`],
      favoriteAvatars: [`https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`, `https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png`, `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`]
    },
    "shanghai-tan": {
      visits: 2,
      cityLabel: `上海`,
      lastCheckin: `04-24`,
      recentEmotionIds: [`cozy`, `satisfied`, `inspired`],
      defaultRecordId: `bund-evening-hub`,
      checkinRecords: [{
        date: `04-24`,
        time: `15:36`,
        emotionId: `cozy`,
        label: `惬意`,
        eventId: `bund-evening-hub`
      }, {
        date: `03-18`,
        time: `19:22`,
        emotionId: `satisfied`,
        label: `满足`,
        eventId: `bund-evening-hub`
      }, {
        date: `02-08`,
        time: `12:46`,
        emotionId: `inspired`,
        label: `灵感`,
        eventId: `bund-evening-hub`
      }],
      topEmotion: H.satisfied,
      distribution: [{
        emotion: H.satisfied,
        percent: 42
      }, {
        emotion: H.healing,
        percent: 25
      }, {
        emotion: H.surprised,
        percent: 18
      }, {
        emotion: H.peaceful,
        percent: 15
      }],
      cityChoices: [{
        emotion: H.satisfied,
        percent: 36
      }, {
        emotion: H.healing,
        percent: 28
      }, {
        emotion: H.surprised,
        percent: 22
      }, {
        emotion: H.peaceful,
        percent: 14
      }],
      friendsVisited: 4,
      friendsFavorited: 2,
      friendAvatars: [`https://img.meituan.net/dpmobile/a22174023511e406ef500164be6919dc9199.png`, `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`, `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`],
      favoriteAvatars: [`https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png`, `https://img.meituan.net/dpmobile/ebb34316c7d502f862899052c63c640312399.png`]
    }
  };
  function Kr(e) {
    return Gr[e] || null;
  }
  var qr = {
    fineDining: `https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&h=620&fit=crop&auto=format`,
    cafe: `https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&h=620&fit=crop&auto=format`,
    park: `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&h=620&fit=crop&auto=format`,
    cocktailBar: `https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900&h=620&fit=crop&auto=format`,
    teaHouse: `https://images.unsplash.com/photo-1547825407-2d060104b7f8?w=900&h=620&fit=crop&auto=format`,
    jazzBar: `https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=900&h=620&fit=crop&auto=format`,
    gardenDining: `https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=900&h=620&fit=crop&auto=format`,
    bundTerrace: `https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=900&h=620&fit=crop&auto=format`,
    grocery: `https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&h=620&fit=crop&auto=format`,
    noodle: `https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&h=620&fit=crop&auto=format`,
    dessert: `https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&h=620&fit=crop&auto=format`,
    hotpot: `https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&h=620&fit=crop&auto=format`,
    rice: `https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&h=620&fit=crop&auto=format`,
    coworkCafe: `https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&h=620&fit=crop&auto=format`,
    bookCafe: `https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=900&h=620&fit=crop&auto=format`,
    liveHouse: `https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900&h=620&fit=crop&auto=format`,
    shanghaiDining: `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&h=620&fit=crop&auto=format`,
    sushi: `https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=900&h=620&fit=crop&auto=format`,
    mall: `https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=900&h=620&fit=crop&auto=format`,
    steak: `https://images.unsplash.com/photo-1544025162-d76694265947?w=900&h=620&fit=crop&auto=format`,
    burger: `https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&h=620&fit=crop&auto=format`,
    spicyDish: `https://images.unsplash.com/photo-1555126634-323283e090fa?w=900&h=620&fit=crop&auto=format`,
    friedChicken: `https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=900&h=620&fit=crop&auto=format`
  };
  var Jr = {
    xinrongjie: {
      id: `xinrongjie`,
      name: `新荣记(BFC外滩金融中心店)`,
      shortName: `新荣记`,
      type: `poi`,
      category: `food`,
      categoryLabel: `苏浙菜`,
      districtLabel: `外滩商圈`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: `https://img.meituan.net/dpmobile/a883529e65d4ff5869cb2668774980363919603.jpg.webp`,
      coverImage: `https://img.meituan.net/dpmobile/f30d8a9c1b503b2f85e5b58617c6cae8409044.jpg.webp`,
      albumTabs: [`精选`, `环境`, `菜品`, `相册`],
      rating: `4.8`,
      reviewCount: 5419,
      price: `￥856/人`,
      scores: [`口味4.8`, `环境4.8`, `服务4.8`],
      rankTitle: `点评榜单`,
      rank: `黄浦区苏浙菜热门榜 · 第2名`,
      status: `休息中`,
      hours: `11:30-13:30, 17:30-20:30`,
      tags: [`收录8年`, `免费停车`, `有包间`, `7-10人桌`],
      address: `黄浦区中山东二路600号BFC外滩金融中心北区N3幢3楼`,
      transit: `距地铁14号线豫园站7口步行910m`,
      mall: `BFC外滩金融中心`,
      checkinCount: 54,
      defaultEmotionId: `cozy`,
      weather: {
        icon: `🌙`,
        text: `21°C 深夜`
      },
      activities: [{
        mark: `促`,
        text: `平台补贴每日开红包，兑80元无门槛优惠券`
      }, {
        mark: `礼`,
        text: `平台活动记录五一足迹，赢评友节百万好礼`
      }],
      dishes: [{
        name: `沙蒜豆面`,
        image: `https://images.unsplash.com/photo-1555126634-323283e090fa?w=260&h=190&fit=crop`
      }, {
        name: `燕窝汤圆`,
        image: `https://images.unsplash.com/photo-1547592180-85f173990554?w=260&h=190&fit=crop`
      }, {
        name: `脆皮乳鸽`,
        image: `https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=260&h=190&fit=crop`
      }, {
        name: `家烧黄鱼`,
        image: `https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=260&h=190&fit=crop`
      }],
      recommendation: {
        badge: `苏浙菜热门榜`,
        distance: `910m`,
        reason: `适合认真吃一顿`,
        tags: [`美食`, `榜单`]
      }
    },
    coffee: {
      id: `coffee`,
      name: `安静咖啡馆`,
      shortName: `安静咖啡馆`,
      type: `poi`,
      category: `coffee`,
      categoryLabel: `咖啡`,
      districtLabel: `淮海中路`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.cafe,
      coverImage: U.coffee,
      rating: `4.9`,
      price: `￥48/人`,
      address: `黄浦区淮海中路 218 号 1 层`,
      transit: `距地铁1号线黄陂南路站步行280m`,
      checkinCount: 416,
      recommendation: {
        badge: `适合发呆放空`,
        distance: `280m`,
        reason: `适合一个人坐一会儿`,
        tags: [`美食`, `休闲娱乐`]
      }
    },
    park: {
      id: `park`,
      name: `复兴公园`,
      shortName: `复兴公园`,
      type: `poi`,
      category: `park`,
      categoryLabel: `公园绿地`,
      districtLabel: `新天地`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.park,
      coverImage: U.park,
      rating: `4.7`,
      price: `免费`,
      address: `黄浦区复兴中路 516 号`,
      transit: `距地铁10号线新天地站步行450m`,
      checkinCount: 286,
      recommendation: {
        badge: `适合散步呼吸`,
        distance: `450m`,
        reason: `适合慢慢走`,
        tags: [`景点`, `休闲娱乐`]
      }
    },
    bar: {
      id: `bar`,
      name: `隐藏酒馆·微醺`,
      shortName: `隐藏酒馆`,
      type: `poi`,
      category: `bar`,
      categoryLabel: `酒吧`,
      districtLabel: `巨鹿路`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.cocktailBar,
      coverImage: U.bar,
      rating: `4.8`,
      price: `￥126/人`,
      address: `黄浦区巨鹿路 102 号`,
      transit: `距地铁13号线淮海中路站步行320m`,
      checkinCount: 217,
      recommendation: {
        badge: `适合小酌放松`,
        distance: `320m`,
        reason: `适合把今天缓一缓`,
        tags: [`美食`, `休闲娱乐`]
      }
    },
    tea: {
      id: `tea`,
      name: `老洋房茶室`,
      shortName: `老洋房茶室`,
      type: `poi`,
      category: `tea`,
      categoryLabel: `茶馆`,
      districtLabel: `衡复风貌区`,
      city: `上海`,
      area: `徐汇区`,
      heroImage: qr.teaHouse,
      coverImage: U.tea,
      rating: `4.6`,
      price: `￥88/人`,
      address: `徐汇区复兴中路 1220 号`,
      transit: `距地铁10号线上海图书馆站步行520m`,
      checkinCount: 128,
      recommendation: {
        badge: `适合慢喝一壶`,
        distance: `520m`,
        reason: `适合把节奏放慢`,
        tags: [`美食`, `休闲娱乐`]
      }
    },
    jazz: {
      id: `jazz`,
      name: `巷口 Jazz Bar`,
      shortName: `巷口 Jazz Bar`,
      type: `poi`,
      category: `bar`,
      categoryLabel: `酒吧`,
      districtLabel: `衡山路`,
      city: `上海`,
      area: `徐汇区`,
      heroImage: qr.jazzBar,
      coverImage: U.jazz,
      rating: `4.8`,
      price: `￥168/人`,
      address: `徐汇区衡山路 39 号`,
      transit: `距地铁1号线衡山路站步行610m`,
      checkinCount: 264,
      recommendation: {
        badge: `适合轻微醺`,
        distance: `610m`,
        reason: `适合坐到灯光变软`,
        tags: [`美食`, `休闲娱乐`]
      }
    },
    garden: {
      id: `garden`,
      name: `小花园餐厅`,
      shortName: `小花园餐厅`,
      type: `poi`,
      category: `food`,
      categoryLabel: `西餐`,
      districtLabel: `复兴公园`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.gardenDining,
      coverImage: U.garden,
      rating: `4.5`,
      price: `￥138/人`,
      address: `黄浦区雁荡路 88 号`,
      transit: `距地铁13号线新天地站步行890m`,
      checkinCount: 286,
      recommendation: {
        badge: `适合慢晚餐`,
        distance: `890m`,
        reason: `适合把今天收个尾`,
        tags: [`美食`, `景点`]
      }
    },
    "bund-terrace": {
      id: `bund-terrace`,
      name: `外滩源露台`,
      shortName: `外滩源露台`,
      type: `poi`,
      category: `view`,
      categoryLabel: `景观露台`,
      districtLabel: `外滩源`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.bundTerrace,
      coverImage: U.river,
      rating: `4.7`,
      price: `免费`,
      address: `黄浦区圆明园路 88 号`,
      transit: `距地铁10号线南京东路站步行240m`,
      checkinCount: 218,
      defaultEmotionId: `peaceful`,
      recommendation: {
        badge: `适合江风放空`,
        distance: `210m`,
        reason: `适合短暂停下来吹吹风`,
        tags: [`景点`, `休闲娱乐`]
      }
    },
    "hema-east-bund": {
      id: `hema-east-bund`,
      name: `盒马鲜生（东外滩店）`,
      shortName: `盒马鲜生`,
      type: `poi`,
      category: `market`,
      categoryLabel: `超市`,
      districtLabel: `东外滩`,
      city: `上海`,
      area: `杨浦区`,
      heroImage: qr.grocery,
      coverImage: U.market,
      rating: `4.6`,
      price: `￥69/人`,
      address: `杨浦区平凉路 1399 号`,
      transit: `距地铁12号线宁国路站步行380m`,
      checkinCount: 176,
      defaultEmotionId: `peaceful`,
      recommendation: {
        badge: `附近补给`,
        distance: `390m`,
        reason: `适合顺路买点热饮`,
        tags: [`购物`, `生活服务`]
      }
    },
    "slow-cafe": {
      id: `slow-cafe`,
      name: `窗边慢咖啡`,
      shortName: `窗边慢咖啡`,
      type: `poi`,
      category: `coffee`,
      categoryLabel: `咖啡`,
      districtLabel: `外滩`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.cafe,
      coverImage: U.coffee,
      rating: `4.8`,
      price: `￥52/人`,
      address: `黄浦区圆明园路 97 号`,
      transit: `距地铁10号线南京东路站步行260m`,
      checkinCount: 392,
      recommendation: {
        badge: `安静好坐`,
        distance: `260m`,
        reason: `适合一个人把节奏放慢`,
        tags: [`美食`, `休闲娱乐`]
      }
    },
    "warm-noodle": {
      id: `warm-noodle`,
      name: `热汤面小店`,
      shortName: `热汤面小店`,
      type: `poi`,
      category: `food`,
      categoryLabel: `面馆`,
      districtLabel: `淮海中路`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.noodle,
      coverImage: U.noodle,
      rating: `4.7`,
      price: `￥42/人`,
      address: `黄浦区淡水路 141 号`,
      transit: `距地铁1号线黄陂南路站步行310m`,
      checkinCount: 527,
      recommendation: {
        badge: `深夜热乎`,
        distance: `310m`,
        reason: `适合先吃口热的缓一缓`,
        tags: [`美食`]
      }
    },
    "quiet-bar": {
      id: `quiet-bar`,
      name: `低声小酒馆`,
      shortName: `低声小酒馆`,
      type: `poi`,
      category: `bar`,
      categoryLabel: `酒吧`,
      districtLabel: `外滩`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.cocktailBar,
      coverImage: U.bar,
      rating: `4.6`,
      price: `￥118/人`,
      address: `黄浦区四川中路 220 号`,
      transit: `距地铁10号线南京东路站步行520m`,
      checkinCount: 217,
      recommendation: {
        badge: `不吵`,
        distance: `520m`,
        reason: `适合一个人坐在角落`,
        tags: [`美食`, `休闲娱乐`]
      }
    },
    "late-dessert": {
      id: `late-dessert`,
      name: `附近糖水铺`,
      shortName: `糖水铺`,
      type: `poi`,
      category: `food`,
      categoryLabel: `甜品`,
      districtLabel: `淮海中路`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.dessert,
      coverImage: U.dessert,
      rating: `4.5`,
      price: `￥39/人`,
      address: `黄浦区雁荡路 23 号`,
      transit: `距地铁13号线淮海中路站步行390m`,
      checkinCount: 188,
      recommendation: {
        badge: `甜一点`,
        distance: `390m`,
        reason: `适合给今天一个温柔收尾`,
        tags: [`美食`]
      }
    },
    hotpot: {
      id: `hotpot`,
      name: `口碑火锅店`,
      shortName: `口碑火锅店`,
      type: `poi`,
      category: `food`,
      categoryLabel: `火锅`,
      districtLabel: `人民广场`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.hotpot,
      coverImage: U.noodle,
      rating: `4.8`,
      price: `￥156/人`,
      address: `黄浦区南京西路 2-68 号`,
      transit: `距地铁1号线人民广场站步行420m`,
      checkinCount: 816,
      recommendation: {
        badge: `高分热榜`,
        distance: `420m`,
        reason: `适合立刻开吃`,
        tags: [`美食`, `榜单`]
      }
    },
    "local-rice": {
      id: `local-rice`,
      name: `附近下饭小馆`,
      shortName: `下饭小馆`,
      type: `poi`,
      category: `food`,
      categoryLabel: `本帮菜`,
      districtLabel: `黄浦区`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.rice,
      coverImage: U.dinner,
      rating: `4.7`,
      price: `￥78/人`,
      address: `黄浦区广西北路 218 号`,
      transit: `距地铁8号线人民广场站步行290m`,
      checkinCount: 527,
      recommendation: {
        badge: `出餐快`,
        distance: `290m`,
        reason: `适合不纠结地吃饱`,
        tags: [`美食`]
      }
    },
    "focus-cafe": {
      id: `focus-cafe`,
      name: `手冲咖啡店`,
      shortName: `手冲咖啡店`,
      type: `poi`,
      category: `coffee`,
      categoryLabel: `咖啡`,
      districtLabel: `安福路`,
      city: `上海`,
      area: `徐汇区`,
      heroImage: qr.cafe,
      coverImage: U.coffee,
      rating: `4.9`,
      price: `￥58/人`,
      address: `徐汇区安福路 288 号`,
      transit: `距地铁10号线上海图书馆站步行240m`,
      checkinCount: 342,
      recommendation: {
        badge: `提神友好`,
        distance: `240m`,
        reason: `适合重新启动一下`,
        tags: [`美食`, `休闲娱乐`]
      }
    },
    "window-work": {
      id: `window-work`,
      name: `窗边办公位`,
      shortName: `窗边办公位`,
      type: `poi`,
      category: `coffee`,
      categoryLabel: `咖啡`,
      districtLabel: `安福路`,
      city: `上海`,
      area: `徐汇区`,
      heroImage: qr.coworkCafe,
      coverImage: U.book,
      rating: `4.6`,
      price: `￥45/人`,
      address: `徐汇区武康路 105 号`,
      transit: `距地铁10号线上海图书馆站步行360m`,
      checkinCount: 196,
      recommendation: {
        badge: `有插座`,
        distance: `360m`,
        reason: `适合坐下来处理点事`,
        tags: [`休闲娱乐`]
      }
    },
    "late-canteen": {
      id: `late-canteen`,
      name: `热饭小馆`,
      shortName: `热饭小馆`,
      type: `poi`,
      category: `food`,
      categoryLabel: `快餐简餐`,
      districtLabel: `杨浦区`,
      city: `上海`,
      area: `杨浦区`,
      heroImage: qr.rice,
      coverImage: U.dinner,
      rating: `4.5`,
      price: `￥36/人`,
      address: `杨浦区平凉路 988 号`,
      transit: `距地铁12号线宁国路站步行330m`,
      checkinCount: 187,
      recommendation: {
        badge: `营业较晚`,
        distance: `330m`,
        reason: `适合加班后补一口热的`,
        tags: [`美食`]
      }
    },
    "live-house": {
      id: `live-house`,
      name: `现场音乐小馆`,
      shortName: `现场音乐小馆`,
      type: `poi`,
      category: `bar`,
      categoryLabel: `演出酒吧`,
      districtLabel: `长乐路`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.liveHouse,
      coverImage: U.jazz,
      rating: `4.7`,
      price: `￥138/人`,
      address: `黄浦区长乐路 462 号`,
      transit: `距地铁13号线淮海中路站步行620m`,
      checkinCount: 264,
      recommendation: {
        badge: `氛围在线`,
        distance: `620m`,
        reason: `适合把能量继续点燃`,
        tags: [`休闲娱乐`, `美食`]
      }
    },
    "book-corner": {
      id: `book-corner`,
      name: `独立书店咖啡`,
      shortName: `书店咖啡`,
      type: `poi`,
      category: `coffee`,
      categoryLabel: `书店咖啡`,
      districtLabel: `衡复风貌区`,
      city: `上海`,
      area: `徐汇区`,
      heroImage: qr.bookCafe,
      coverImage: U.book,
      rating: `4.7`,
      price: `￥62/人`,
      address: `徐汇区湖南路 262 号`,
      transit: `距地铁10号线上海图书馆站步行520m`,
      checkinCount: 198,
      recommendation: {
        badge: `适合写字`,
        distance: `520m`,
        reason: `适合把灵感落下来`,
        tags: [`休闲娱乐`, `美食`]
      }
    },
    "jazz-night": {
      id: `jazz-night`,
      name: `Jazz 夜场`,
      shortName: `Jazz 夜场`,
      type: `poi`,
      category: `bar`,
      categoryLabel: `酒吧`,
      districtLabel: `衡山路`,
      city: `上海`,
      area: `徐汇区`,
      heroImage: qr.jazzBar,
      coverImage: U.jazz,
      rating: `4.8`,
      price: `￥158/人`,
      address: `徐汇区衡山路 66 号`,
      transit: `距地铁1号线衡山路站步行610m`,
      checkinCount: 264,
      recommendation: {
        badge: `轻微醺`,
        distance: `610m`,
        reason: `适合坐到灯光变软`,
        tags: [`美食`, `休闲娱乐`]
      }
    },
    "date-cafe": {
      id: `date-cafe`,
      name: `约会窗边位`,
      shortName: `约会窗边位`,
      type: `poi`,
      category: `coffee`,
      categoryLabel: `咖啡`,
      districtLabel: `复兴公园`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.gardenDining,
      coverImage: U.garden,
      rating: `4.7`,
      price: `￥86/人`,
      address: `黄浦区思南路 30 号`,
      transit: `距地铁13号线新天地站步行380m`,
      checkinCount: 356,
      recommendation: {
        badge: `氛围舒服`,
        distance: `380m`,
        reason: `适合把喜欢说慢一点`,
        tags: [`美食`, `休闲娱乐`]
      }
    },
    "shanghai-tan": {
      id: `shanghai-tan`,
      name: `上海滩餐厅(BFC外滩金融中心店)`,
      shortName: `上海滩餐厅`,
      type: `poi`,
      category: `food`,
      categoryLabel: `本帮菜`,
      districtLabel: `外滩商圈`,
      city: `上海`,
      area: `黄浦区`,
      heroImage: qr.shanghaiDining,
      coverImage: `https://img.meituan.net/dpmobile/271ddcff425fb94a91ef4eaf2064807f184415.png.webp`,
      rating: `4.8`,
      price: `￥580/人`,
      address: `黄浦区中山东二路600号BFC外滩金融中心`,
      transit: `距地铁14号线豫园站步行860m`,
      checkinCount: 216,
      recommendation: {
        badge: `黑珍珠上榜`,
        distance: `4.7km`,
        reason: `适合外滩夜景晚餐`,
        tags: [`美食`, `榜单`]
      }
    },
    minase: {
      id: `minase`,
      name: `Minase水濑·日料放题(外滩店)`,
      shortName: `Minase水濑`,
      type: `poi`,
      category: `food`,
      categoryLabel: `海鲜自助`,
      districtLabel: `北外滩/外白渡桥`,
      city: `上海`,
      area: `虹口区`,
      heroImage: qr.sushi,
      coverImage: `https://img.meituan.net/dpmobile/c8801a97e312e2b02a32d541d14e70fc264307.png.webp`,
      rating: `4.4`,
      price: `￥753/人`,
      address: `虹口区东大名路 999 号`,
      transit: `距地铁12号线国际客运中心站步行620m`,
      checkinCount: 188,
      recommendation: {
        badge: `自助餐销量榜`,
        distance: `4.0km`,
        reason: `适合海鲜自助聚餐`,
        tags: [`美食`, `榜单`]
      }
    },
    hub: {
      id: `hub`,
      name: `互联宝地`,
      shortName: `互联宝地`,
      type: `poi`,
      category: `mall`,
      categoryLabel: `购物`,
      districtLabel: `平凉路 / 东外滩`,
      city: `上海`,
      area: `杨浦区`,
      heroImage: qr.mall,
      coverImage: U.hub,
      rating: `4.6`,
      price: `<100m`,
      address: `杨浦区黄兴路 2218 号`,
      transit: `距当前位置 <100m`,
      checkinCount: 163,
      recommendation: {
        badge: `附近商场`,
        distance: `<100m`,
        reason: `适合补充地点`,
        tags: [`休闲娱乐`]
      }
    },
    mangxin: {
      id: `mangxin`,
      name: `曼格纳·曼芯馆(杨浦店)`,
      shortName: `曼芯馆`,
      type: `poi`,
      category: `food`,
      categoryLabel: `美食`,
      districtLabel: `控江地区`,
      city: `上海`,
      area: `杨浦区`,
      heroImage: qr.steak,
      coverImage: `https://images.unsplash.com/photo-1544025162-d76694265947?w=180&h=180&fit=crop`,
      rating: `4.7`,
      price: `<100m`,
      address: `杨浦区控江路 1555 号`,
      transit: `距当前位置 <100m`,
      checkinCount: 82,
      recommendation: {
        badge: `附近美食`,
        distance: `<100m`,
        reason: `适合就近打卡`,
        tags: [`美食`]
      }
    },
    burger: {
      id: `burger`,
      name: `麦当劳(杨浦互联宝地店)`,
      shortName: `麦当劳`,
      type: `poi`,
      category: `food`,
      categoryLabel: `美食`,
      districtLabel: `平凉路 / 东外滩`,
      city: `上海`,
      area: `杨浦区`,
      heroImage: qr.burger,
      coverImage: `https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=180&h=180&fit=crop`,
      rating: `4.5`,
      price: `<100m`,
      address: `杨浦区黄兴路 2218 号 B1`,
      transit: `距当前位置 <100m`,
      checkinCount: 72,
      recommendation: {
        badge: `附近快餐`,
        distance: `<100m`,
        reason: `适合快速补能`,
        tags: [`美食`]
      }
    },
    xiang: {
      id: `xiang`,
      name: `湘憨憨长沙现炒码·小吃`,
      shortName: `湘憨憨`,
      type: `poi`,
      category: `food`,
      categoryLabel: `美食`,
      districtLabel: `控江地区`,
      city: `上海`,
      area: `杨浦区`,
      heroImage: qr.spicyDish,
      coverImage: `https://images.unsplash.com/photo-1555126634-323283e090fa?w=180&h=180&fit=crop`,
      rating: `4.6`,
      price: `<100m`,
      address: `杨浦区控江路 1688 号`,
      transit: `距当前位置 <100m`,
      checkinCount: 46,
      recommendation: {
        badge: `附近小吃`,
        distance: `<100m`,
        reason: `适合补充地点`,
        tags: [`美食`]
      }
    },
    kfc: {
      id: `kfc`,
      name: `肯德基(互联宝地店)`,
      shortName: `肯德基`,
      type: `poi`,
      category: `food`,
      categoryLabel: `美食`,
      districtLabel: `控江地区`,
      city: `上海`,
      area: `杨浦区`,
      heroImage: qr.friedChicken,
      coverImage: `https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=180&h=180&fit=crop`,
      rating: `4.5`,
      price: `<100m`,
      address: `杨浦区黄兴路 2218 号`,
      transit: `距当前位置 <100m`,
      checkinCount: 59,
      recommendation: {
        badge: `附近快餐`,
        distance: `<100m`,
        reason: `适合就近打卡`,
        tags: [`美食`]
      }
    },
    noodle: {
      id: `noodle`,
      name: `张雁林兰州牛肉面`,
      shortName: `张雁林牛肉面`,
      type: `poi`,
      category: `food`,
      categoryLabel: `快餐简餐`,
      districtLabel: `平凉路`,
      city: `上海`,
      area: `杨浦区`,
      heroImage: qr.noodle,
      coverImage: U.noodle,
      rating: `4.6`,
      price: `100m`,
      address: `杨浦区平凉路 1888 号`,
      transit: `距当前位置 100m`,
      checkinCount: 39,
      recommendation: {
        badge: `附近面馆`,
        distance: `100m`,
        reason: `适合补充地点`,
        tags: [`美食`]
      }
    }
  };
  var Yr = `xinrongjie`;
  var Xr = {
    "slow-cafe": `slow-cafe`,
    "garden-table": `garden`,
    "warm-noodle": `warm-noodle`,
    "quiet-bar": `quiet-bar`,
    "late-dessert": `late-dessert`,
    hotpot: `hotpot`,
    "local-rice": `local-rice`,
    "focus-cafe": `focus-cafe`,
    "window-work": `window-work`,
    "late-canteen": `late-canteen`,
    "live-house": `live-house`,
    "book-corner": `book-corner`,
    "jazz-night": `jazz-night`,
    "date-cafe": `date-cafe`,
    "dinner-set": `xinrongjie`,
    "night-pass": `bar`,
    "night-snack": `warm-noodle`,
    "music-drink-set": `jazz-night`,
    "sweet-dessert": `date-cafe`,
    book: `book-corner`,
    garden: `garden`
  };
  function Zr(e) {
    let t = Jr[Yr];
    let n = Jr[e] || t;
    let r = n.reviewCount || Math.max(Number(n.checkinCount || 0) * 13, 128);
    return {
      ...t,
      ...n,
      heroImage: n.heroImage || n.coverImage || t.heroImage,
      coverImage: n.coverImage || n.heroImage || t.coverImage,
      albumTabs: n.albumTabs || t.albumTabs,
      reviewCount: r,
      scores: n.scores || [`口味${n.rating || `4.7`}`, `环境${n.rating || `4.7`}`, `服务${n.rating || `4.7`}`],
      rankTitle: n.rankTitle || `点评榜单`,
      rank: n.rank || `${n.area || n.city}${n.categoryLabel}口碑推荐`,
      status: n.status || `营业中`,
      hours: n.hours || `10:00-22:00`,
      tags: n.tags || [`收录6年`, `附近人气`, `适合打卡`],
      activities: n.activities || [{
        mark: `促`,
        text: `平台补贴每日开红包，兑80元无门槛优惠券`
      }, {
        mark: `礼`,
        text: `记录五一足迹，赢评友节百万好礼`
      }],
      dishes: n.dishes || t.dishes,
      weather: n.weather || {
        icon: ``,
        text: `19°C 附近`
      }
    };
  }
  function Qr(e) {
    return `/poi/${encodeURIComponent(e || `xinrongjie`)}`;
  }
  function $r(e) {
    if (!e) {
      return Yr;
    }
    let t = e.sourceId || e.id;
    return [e.poiId, Xr[t], Xr[e.id], e.sourceId, e.id].find(e => e && Jr[e]) || `xinrongjie`;
  }
  function ei(e, t = {}) {
    let n = Zr(e);
    return {
      id: n.id,
      poiId: n.id,
      sourceId: n.id,
      type: `poi`,
      category: n.category,
      title: n.name,
      badge: n.recommendation?.badge,
      image: n.coverImage || n.heroImage,
      distance: n.recommendation?.distance || n.transit,
      score: n.rating,
      reason: n.recommendation?.reason,
      tags: n.recommendation?.tags || [n.categoryLabel].filter(Boolean),
      ...t
    };
  }
  [...[`hub`, `mangxin`, `burger`, `xiang`, `kfc`, `noodle`].map(e => {
    let t = Jr[e];
    return {
      id: t.id,
      poiId: t.id,
      name: t.name,
      meta: `${t.districtLabel} ${t.categoryLabel} ${t.price}`,
      image: t.coverImage
    };
  })];
  var ti = [ei(`coffee`), ei(`park`), ei(`bar`), {
    id: `walk`,
    type: `route`,
    title: `CityWalk 攻略`,
    badge: `精选路线`,
    image: `https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=420&h=300&fit=crop`,
    distance: `3条路线`,
    score: null,
    reason: `适合无目的漫游`,
    tags: [`攻略`, `景点`]
  }, {
    id: `cloth`,
    type: `note`,
    title: `这家布丁和拿铁绝了`,
    user: `Littleccc`,
    avatar: `https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop`,
    likes: 894,
    image: `https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=420&h=320&fit=crop`,
    reason: `适合坐到夜色亮起来`,
    tags: [`笔记`, `美食`]
  }, {
    id: `street`,
    type: `note`,
    title: `夜色淮海中路漫游指南`,
    user: `旅行家小北`,
    avatar: `https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=80&h=80&fit=crop`,
    likes: 672,
    image: `https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=420&h=320&fit=crop`,
    reason: `适合继续走一段`,
    tags: [`笔记`, `攻略`]
  }, ei(`tea`), {
    id: `gallery`,
    type: `route`,
    title: `小画廊散步线`,
    badge: `安静路线`,
    image: `https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=420&h=300&fit=crop`,
    distance: `2条路线`,
    score: null,
    reason: `适合边走边看`,
    tags: [`攻略`, `景点`, `休闲娱乐`]
  }, ei(`jazz`), {
    id: `bakery`,
    type: `note`,
    title: `面包香气从路口飘出来`,
    user: `面包脑袋`,
    avatar: `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop`,
    likes: 538,
    image: `https://images.unsplash.com/photo-1509440159596-0249088772ff?w=420&h=320&fit=crop`,
    reason: `适合带走一点甜`,
    tags: [`笔记`, `美食`]
  }, {
    id: `book`,
    type: `poi`,
    poiId: `book-corner`,
    sourceId: `book-corner`,
    category: `coffee`,
    title: `街角独立书店`,
    badge: `适合安静翻书`,
    image: U.book,
    distance: `760m`,
    score: `4.7`,
    reason: `适合短暂躲进文字里`,
    tags: [`休闲娱乐`]
  }, {
    id: `terrace`,
    type: `note`,
    title: `露台座位看出去很松弛`,
    user: `晒月亮的人`,
    avatar: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop`,
    likes: 721,
    image: `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=420&h=320&fit=crop`,
    reason: `适合发一会儿呆`,
    tags: [`笔记`, `酒店`, `休闲娱乐`]
  }, ei(`garden`), {
    id: `night-walk`,
    type: `route`,
    title: `夜色梧桐漫游`,
    badge: `低强度路线`,
    image: `https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=420&h=300&fit=crop`,
    distance: `4个点位`,
    score: null,
    reason: `适合继续走十分钟`,
    tags: [`攻略`, `景点`]
  }, {
    id: `dinner-set`,
    type: `deal`,
    poiId: `xinrongjie`,
    category: `food`,
    title: `双人慢晚餐套餐`,
    badge: `美食套餐`,
    image: U.dinner,
    distance: `360m`,
    score: `4.8`,
    reason: `适合把今晚安排好`,
    groupPrice: `¥398`,
    originalPrice: `¥568`,
    discount: `7.0折`,
    tags: [`美食套餐`, `美食`]
  }, {
    id: `hotpot-group-buy`,
    type: `deal`,
    poiId: `hotpot`,
    sourceId: `hotpot-group-buy`,
    category: `food`,
    title: `双人热辣火锅团购`,
    badge: `美食团购`,
    image: `https://images.unsplash.com/photo-1555126634-323283e090fa?w=420&h=360&fit=crop`,
    distance: `420m`,
    score: `4.8`,
    reason: `锅底小料一次配齐，适合立刻约饭`,
    groupPrice: `¥168`,
    originalPrice: `¥238`,
    discount: `7.1折`,
    tags: [`美食套餐`, `美食`, `团购`]
  }, {
    id: `rice-set-group-buy`,
    type: `deal`,
    poiId: `local-rice`,
    sourceId: `rice-set-group-buy`,
    category: `food`,
    title: `下饭小馆双人团购`,
    badge: `美食团购`,
    image: U.dinner,
    distance: `290m`,
    score: `4.7`,
    reason: `招牌菜加主食，适合不纠结吃饱`,
    groupPrice: `¥98`,
    originalPrice: `¥136`,
    discount: `7.2折`,
    tags: [`美食套餐`, `美食`, `团购`]
  }, {
    id: `noodle-night-group-buy`,
    type: `deal`,
    poiId: `noodle`,
    sourceId: `noodle-night-group-buy`,
    category: `food`,
    title: `夜宵面馆单人团购`,
    badge: `美食团购`,
    image: U.noodle,
    distance: `100m`,
    score: `4.6`,
    reason: `一碗热汤面，适合打卡后补能量`,
    groupPrice: `¥29.9`,
    originalPrice: `¥43`,
    discount: `7.0折`,
    tags: [`美食套餐`, `美食`, `团购`]
  }, {
    id: `tea-dessert-group-buy`,
    type: `deal`,
    poiId: `tea`,
    sourceId: `tea-dessert-group-buy`,
    category: `food`,
    title: `茶饮甜品下午茶团购`,
    badge: `美食团购`,
    image: U.dessert,
    distance: `520m`,
    score: `4.7`,
    reason: `甜品和茶饮一起安排，适合续一段轻松`,
    groupPrice: `¥58`,
    originalPrice: `¥82`,
    discount: `7.1折`,
    tags: [`美食套餐`, `美食`, `团购`]
  }, {
    id: `boutique-hotel`,
    type: `hotel`,
    title: `梧桐边精品酒店`,
    badge: `可看街景`,
    image: `https://images.unsplash.com/photo-1566073771259-6a8506099945?w=420&h=320&fit=crop`,
    distance: `680m`,
    score: `4.6`,
    reason: `适合住进安静夜色`,
    tags: [`酒店`, `休闲娱乐`]
  }, {
    id: `night-pass`,
    type: `deal`,
    poiId: `bar`,
    category: `bar`,
    title: `夜游小酌组合`,
    badge: `其它套餐`,
    image: `https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=420&h=320&fit=crop`,
    distance: `2个点位`,
    score: null,
    reason: `适合从散步接到微醺`,
    groupPrice: `¥128`,
    originalPrice: `¥188`,
    discount: `6.8折`,
    tags: [`其它套餐`, `休闲娱乐`]
  }, {
    id: `cozy-rank`,
    type: `list`,
    title: `附近松弛感榜单`,
    badge: `本周热榜`,
    image: `https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=420&h=320&fit=crop`,
    distance: `12个去处`,
    score: null,
    reason: `适合按心情慢慢挑`,
    tags: [`榜单`, `攻略`]
  }];
  var ni = {
    coffee: {
      foodRank: `dianpingRank`,
      foodLabels: [`近30天416人打卡`, `收录6年`]
    },
    bar: {
      foodRank: `dianpingRank`,
      checkinGift: `赠夜间小食一份`
    },
    tea: {
      foodRank: `blackPearl`,
      foodLabels: [`近30天128人打卡`, `收录9年`]
    },
    jazz: {
      foodRank: `dianpingRank`,
      checkinGift: `赠特调试饮券`
    },
    garden: {
      foodRank: `mustEat`,
      foodLabels: [`近30天286人打卡`, `收录5年`]
    },
    "slow-cafe": {
      foodRank: `dianpingRank`,
      foodLabels: [`近30天392人打卡`, `收录8年`]
    },
    "warm-noodle": {
      foodRank: `mustEat`,
      checkinGift: `赠暖胃小菜一份`
    },
    "quiet-bar": {
      foodRank: `dianpingRank`,
      foodLabels: [`近30天217人打卡`, `收录4年`]
    },
    "late-dessert": {
      foodRank: `mustEat`,
      foodLabels: [`近30天188人打卡`, `收录7年`]
    },
    hotpot: {
      foodRank: `dianpingRank`,
      foodLabels: [`近30天816人打卡`, `收录10年`]
    },
    "local-rice": {
      foodRank: `mustEat`,
      foodLabels: [`近30天527人打卡`, `收录12年`]
    },
    "focus-cafe": {
      foodRank: `blackPearl`,
      foodLabels: [`近30天342人打卡`, `收录5年`]
    },
    "window-work": {
      foodRank: `dianpingRank`,
      checkinGift: `赠手作曲奇一枚`
    },
    "late-canteen": {
      foodRank: `mustEat`,
      checkinGift: `赠热汤一份`
    },
    "live-house": {
      foodRank: `dianpingRank`,
      foodLabels: [`近30天264人打卡`, `收录6年`]
    },
    "book-corner": {
      foodRank: `dianpingRank`,
      foodLabels: [`近30天198人打卡`, `收录3年`]
    },
    "jazz-night": {
      foodRank: `dianpingRank`,
      checkinGift: `赠无酒精特调一杯`
    },
    "date-cafe": {
      foodRank: `blackPearl`,
      foodLabels: [`近30天356人打卡`, `收录8年`]
    }
  };
  B.cozy;
  B.hungry;
  B.inspired;
  var ri = `/poi-checkin-success.mp4`;
  var ii = {
    review: {
      label: `去评分`,
      detail: `给这家店补一条真实体验`,
      tone: `orange`
    },
    note: {
      label: `写笔记`,
      detail: `把这次到访晒成生活片段`,
      tone: `green`
    },
    consume: {
      label: `去消费`,
      detail: `看看优惠套餐和团购`,
      tone: `blue`
    }
  };
  var ai = {
    fresh: [`review`, `note`],
    recent: [`review`, `note`, `consume`],
    multi: [`review`, `note`, `consume`]
  };
  var oi = [B.satisfied, B.cozy, B.hungry, B.inspired, B.peaceful].filter(Boolean);

  APP.$r = $r;
  APP.Ar = Ar;
  APP.Br = Br;
  APP.Dr = Dr;
  APP.HomePage = HomePage;
  APP.Fr = Fr;
  APP.Gr = Gr;
  APP.H = H;
  APP.Hr = Hr;
  APP.Ir = Ir;
  APP.Jr = Jr;
  APP.Kr = Kr;
  APP.Lr = Lr;
  APP.Mr = Mr;
  APP.Nr = Nr;
  APP.Or = Or;
  APP.Pr = Pr;
  APP.Qr = Qr;
  APP.Rr = Rr;
  APP.Ur = Ur;
  APP.Vr = Vr;
  APP.Wr = Wr;
  APP.Xr = Xr;
  APP.Yr = Yr;
  APP.Zr = Zr;
  APP._Component10 = _Component10;
  APP._Component15 = _Component15;
  APP.ai = ai;
  APP.ei = ei;
  APP.ii = ii;
  APP.ni = ni;
  APP.oi = oi;
  APP.qr = qr;
  APP.ri = ri;
  APP.ti = ti;
  APP.zr = zr;
}
