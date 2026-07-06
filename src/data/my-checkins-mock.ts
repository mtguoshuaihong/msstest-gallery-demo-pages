// 我的打卡页 mock 数据（自 legacy runtime 提取）
import type { LegacyAppNamespace } from '../types/legacy-app';

export function registerMyCheckinsMockData(APP: LegacyAppNamespace) {
  const B = APP.B;
  const H = APP.H as typeof APP.B;
  const U = APP.U as Record<string, string>;
  const Wm = APP.Wm as (url: string, size?: string) => string;
  const Gm = APP.Gm as Record<string, string>;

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

  APP.Km = Km;
  APP.qm = qm;
  APP.Jm = Jm;
  APP.Ym = Ym;
  APP.Xm = Xm;
  APP.Zm = Zm;
  APP.Qm = Qm;
  APP.$m = $m;
  APP.eh = eh;
  APP.th = th;
  APP.nh = nh;
  APP.rh = rh;
  APP.ih = ih;
  APP.ah = ah;
  APP.oh = oh;
  APP.sh = sh;
  APP.ch = ch;
  APP.lh = lh;
}
