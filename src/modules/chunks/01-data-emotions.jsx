// 情绪与场景数据 (L18009-L19293)
export default function register_01_data_emotions(APP) {
  const Fragment = APP.Fragment;
  const v = APP.v;
  const a = APP.a;
  const e = APP.e;
  const i = APP.i;
  const m = APP.m;
  const n = APP.n;
  const o = APP.o;
  const r = APP.r;
  const t = APP.t;
  var B = {
    energized: {
      id: `energized`,
      picUrl: `https://p0.meituan.net/travelcube/fc151c9448539a5c686c67485981e81d4142.png.webp`,
      label: `满电`,
      color: `#FFD700`,
      bg: `linear-gradient(135deg, #FFF4B8, #FFD700)`
    },
    cozy: {
      id: `cozy`,
      picUrl: `https://p0.meituan.net/travelcube/dfcdc1cb3e9290f2ffdbb634dffa62b26260.png.webp`,
      label: `惬意`,
      color: `#52D08D`,
      bg: `linear-gradient(135deg, #D4FAEB, #52D08D)`
    },
    coffee: {
      id: `coffee`,
      picUrl: `https://p0.meituan.net/travelcube/5688fa298464e941b97d0116063bc9024284.png.webp`,
      label: `提神`,
      color: `#A67C5B`,
      bg: `linear-gradient(135deg, #F5E6D3, #A67C5B)`
    },
    emo: {
      id: `emo`,
      picUrl: `https://p0.meituan.net/travelcube/9038388874ecfef9cc273ec8f4216c3c3823.png.webp`,
      label: `emo了`,
      color: `#5B8BF5`,
      bg: `linear-gradient(135deg, #D0DCFF, #5B8BF5)`
    },
    fire: {
      id: `fire`,
      picUrl: `https://p0.meituan.net/travelcube/eac304e277cb847325d254c83f2e06797504.png.webp`,
      label: `热血`,
      color: `#FF5722`,
      bg: `linear-gradient(135deg, #FFE0D4, #FF5722)`
    },
    inspired: {
      id: `inspired`,
      picUrl: `https://p0.meituan.net/travelcube/1a40c32373ee5510e6863b1941481d167100.png.webp`,
      label: `灵感`,
      color: `#FF9500`,
      bg: `linear-gradient(135deg, #FFF3D4, #FF9500)`
    },
    work: {
      id: `work`,
      picUrl: `https://p1.meituan.net/travelcube/574f20f1e6d6d8c360ed8bad882af5eb5400.png.webp`,
      label: `班味`,
      color: `#8B9BAB`,
      bg: `linear-gradient(135deg, #E8EDF2, #8B9BAB)`
    },
    music: {
      id: `music`,
      picUrl: `https://p0.meituan.net/travelcube/664035b4c4be68cf83df351b3cfc71665645.png.webp`,
      label: `沉醉`,
      color: `#BF7BE8`,
      bg: `linear-gradient(135deg, #EFD8FF, #BF7BE8)`
    },
    hungry: {
      id: `hungry`,
      picUrl: `https://p1.meituan.net/travelcube/c186725d411c7ca9f61bd2fe71b9d4253839.png.webp`,
      label: `馋了`,
      color: `#FF6B35`,
      bg: `linear-gradient(135deg, #FFE8DF, #FF6B35)`
    },
    satisfied: {
      id: `satisfied`,
      picUrl: `https://p0.meituan.net/travelcube/cfd4fb51f557c04e4951e52d553b2fab3723.png.webp`,
      label: `满足`,
      color: `#34C759`,
      bg: `linear-gradient(135deg, #E0FAE8, #34C759)`
    },
    excited: {
      id: `excited`,
      picUrl: `https://p0.meituan.net/travelcube/38e86691594d4dbbe1f19aeccdca667e8211.png.webp`,
      label: `震撼`,
      color: `#007AFF`,
      bg: `linear-gradient(135deg, #D6EEFF, #007AFF)`
    },
    lost: {
      id: `lost`,
      picUrl: `https://p0.meituan.net/travelcube/7009eac25eab101675dfde72aed405d85374.png.webp`,
      label: `迷路了`,
      color: `#BF7BE8`,
      bg: `linear-gradient(135deg, #EFD8FF, #BF7BE8)`
    },
    love: {
      id: `love`,
      picUrl: `https://p0.meituan.net/travelcube/c2edadcb166f1b30d98a47784993d7174390.png.webp`,
      label: `爱了`,
      color: `#FF2D55`,
      bg: `linear-gradient(135deg, #FFD6E0, #FF2D55)`
    },
    relief: {
      id: `relief`,
      picUrl: `https://p0.meituan.net/travelcube/a591f58386f9b5f7b429230b4e0a2d9e3503.png.webp`,
      label: `解脱`,
      color: `#52D08D`,
      bg: `linear-gradient(135deg, #D4FAEB, #52D08D)`
    },
    peaceful: {
      id: `peaceful`,
      picUrl: `https://p0.meituan.net/travelcube/21ff4b9d31245766620d697922737a443662.png.webp`,
      label: `放空`,
      color: `#5AC8FA`,
      bg: `linear-gradient(135deg, #D6F4FF, #5AC8FA)`
    },
    seed: {
      id: `seed`,
      picUrl: `https://p0.meituan.net/travelcube/8111395e5ea0090c8ad09946522a8b377298.png.webp`,
      label: `种草`,
      color: `#34C759`,
      bg: `linear-gradient(135deg, #E0FAE8, #34C759)`
    },
    miss: {
      id: `miss`,
      picUrl: `https://p0.meituan.net/travelcube/3049330b6dc0ff0e192ad21eb20b0fda6468.png.webp`,
      label: `思念`,
      color: `#5B8BF5`,
      bg: `linear-gradient(135deg, #D0DCFF, #5B8BF5)`
    },
    cheers: {
      id: `cheers`,
      picUrl: `https://p0.meituan.net/travelcube/59c2903c562750bc45713c8dc52cbca23569.png.webp`,
      label: `干杯`,
      color: `#FF9500`,
      bg: `linear-gradient(135deg, #FFF3D4, #FF9500)`
    }
  };
  var Wn = {
    late_work: [`互联宝地(杨浦园)`, `张江高科技园区`, `陆家嘴金融城`, `徐家汇中心T1`],
    lunch: [`BFC外滩金融中心`, `新天地时尚购物中心`, `大宁国际商业广场`, `环球港购物中心`],
    local: [`静安寺地铁站`, `人民广场地下商城`, `淮海中路步行街`, `南京东路步行街`],
    citytrip: [`武康路历史文化街区`, `田子坊创意园区`, `外滩源·圆明园路`, `愚园路历史名街`],
    domestic: [`北京王府井`, `故宫博物院`, `前门大街`, `什刹海`],
    overseas: [`东京六本木`, `东京涩谷`, `东京银座`, `东京新宿`],
    weekend: [`中山公园商圈`, `五角场万达广场`, `徐汇滨江西岸`, `杨浦滨江工业遗址`],
    commute: [`人民广场换乘站`, `陆家嘴地铁站`, `徐家汇地铁站`, `静安寺地铁站`],
    cafe: [`安福路咖啡街区`, `巨鹿路精品咖啡`, `永康路网红街`, `复兴中路老洋房区`],
    park: [`世纪公园`, `共青森林公园`, `滨江森林公园`, `顾村公园`]
  };
  var Gn = {
    late_work: [{
      text: `💼 又是深夜，今天的工位还有人`,
      color: `#8B9BAB`,
      speed: 10,
      top: 15
    }, {
      text: `☕ 第五杯咖啡下肚了...还撑着`,
      color: `#A67C5B`,
      speed: 13,
      top: 38
    }, {
      text: `🌙 深夜的代码是有灵魂的`,
      color: `#5B8BF5`,
      speed: 9,
      top: 60
    }, {
      text: `💡 凌晨突然想通了一个方案！！`,
      color: `#FF9500`,
      speed: 14,
      top: 22
    }, {
      text: `😭 我的周末呢？我的周末呢？`,
      color: `#5B8BF5`,
      speed: 11,
      top: 75
    }, {
      text: `🔥 deadline就是生产力`,
      color: `#FF5722`,
      speed: 12,
      top: 48
    }, {
      text: `💪 今天也是撑过来的一天`,
      color: `#52D08D`,
      speed: 15,
      top: 85
    }, {
      text: `🌟 公司最亮的那盏灯就是我`,
      color: `#FFD700`,
      speed: 10,
      top: 30
    }, {
      text: `🍜 外卖凑了满50，再加一单`,
      color: `#FF6B35`,
      speed: 8,
      top: 65
    }, {
      text: `😴 我的枕头在遥远的地方等我`,
      color: `#8B9BAB`,
      speed: 16,
      top: 10
    }],
    lunch: [{
      text: `🍜 今天午饭终于不是工作餐！`,
      color: `#FF6B35`,
      speed: 9,
      top: 12
    }, {
      text: `🔥 排了40分钟，值了！`,
      color: `#FF5722`,
      speed: 12,
      top: 35
    }, {
      text: `😍 这个菜怎么这么好吃啊`,
      color: `#FF2D55`,
      speed: 10,
      top: 58
    }, {
      text: `📸 先拍照再吃，天经地义`,
      color: `#FF9500`,
      speed: 14,
      top: 20
    }, {
      text: `⭐ 下次还来！已经在脑内回味了`,
      color: `#FFD700`,
      speed: 11,
      top: 72
    }, {
      text: `😅 踩雷了...但是记录一下`,
      color: `#8B9BAB`,
      speed: 13,
      top: 45
    }, {
      text: `🍣 人均200+，但是配得上`,
      color: `#52D08D`,
      speed: 9,
      top: 82
    }, {
      text: `🥢 每次点这道菜都不后悔`,
      color: `#A67C5B`,
      speed: 15,
      top: 28
    }, {
      text: `🌟 被推荐的店真没踩过雷`,
      color: `#FFD700`,
      speed: 10,
      top: 55
    }, {
      text: `💔 下班路上已经在想晚饭了`,
      color: `#5B8BF5`,
      speed: 8,
      top: 68
    }],
    local: [{
      text: `🌟 满电冲！今天也是元气满满`,
      color: `#FFD700`,
      speed: 9,
      top: 12
    }, {
      text: `🍃 武康路的梧桐好美`,
      color: `#52D08D`,
      speed: 13,
      top: 34
    }, {
      text: `☕ 发现了一家宝藏咖啡馆`,
      color: `#A67C5B`,
      speed: 10,
      top: 56
    }, {
      text: `💡 今天突发灵感，快记下来`,
      color: `#FF9500`,
      speed: 14,
      top: 20
    }, {
      text: `🎵 路过一家店，BGM绝了`,
      color: `#BF7BE8`,
      speed: 11,
      top: 70
    }, {
      text: `📍 这个地方太出片了！`,
      color: `#FF6B35`,
      speed: 12,
      top: 42
    }, {
      text: `🔥 今天又开发了一个新据点`,
      color: `#FF5722`,
      speed: 10,
      top: 82
    }, {
      text: `🌸 城市里藏着好多宝藏`,
      color: `#FF2D55`,
      speed: 15,
      top: 28
    }, {
      text: `😌 这种松弛感就是我想要的`,
      color: `#5B8BF5`,
      speed: 9,
      top: 62
    }, {
      text: `🛍️ 来都来了，顺手逛一圈`,
      color: `#FF9500`,
      speed: 16,
      top: 48
    }],
    citytrip: [{
      text: `🗺️ 本地人都不一定知道的地方`,
      color: `#52D08D`,
      speed: 10,
      top: 15
    }, {
      text: `✨ 无目的漫游是一种艺术`,
      color: `#FFD700`,
      speed: 12,
      top: 40
    }, {
      text: `📸 这个角度必须出片！`,
      color: `#FF6B35`,
      speed: 9,
      top: 62
    }, {
      text: `🍃 城市里的治愈系下午`,
      color: `#52D08D`,
      speed: 14,
      top: 25
    }, {
      text: `💡 发现了一个没人发过的打卡点`,
      color: `#FF9500`,
      speed: 11,
      top: 75
    }, {
      text: `😌 这条路走了一百遍了，还是喜欢`,
      color: `#5AC8FA`,
      speed: 10,
      top: 50
    }, {
      text: `☕ 认识一家新咖啡馆就是一个新朋友`,
      color: `#A67C5B`,
      speed: 13,
      top: 85
    }, {
      text: `🌟 城市探索家今天上线`,
      color: `#FFD700`,
      speed: 9,
      top: 32
    }, {
      text: `🎨 这里适合发呆三个小时`,
      color: `#BF7BE8`,
      speed: 15,
      top: 60
    }, {
      text: `🔥 把这条街写进攻略里`,
      color: `#FF5722`,
      speed: 12,
      top: 18
    }],
    domestic: [{
      text: `✈️ 在异乡也能遇见好东西`,
      color: `#007AFF`,
      speed: 10,
      top: 15
    }, {
      text: `🌍 每座城市都有专属的味道`,
      color: `#52D08D`,
      speed: 13,
      top: 38
    }, {
      text: `📸 旅行就是一直在拍照`,
      color: `#FF9500`,
      speed: 9,
      top: 60
    }, {
      text: `🍜 当地特色菜必须吃！`,
      color: `#FF6B35`,
      speed: 14,
      top: 22
    }, {
      text: `🗺️ 不查攻略就出发的勇气`,
      color: `#BF7BE8`,
      speed: 11,
      top: 78
    }, {
      text: `😍 比照片好看一百倍！`,
      color: `#FF2D55`,
      speed: 12,
      top: 48
    }, {
      text: `💙 这座城市以后还会再来`,
      color: `#007AFF`,
      speed: 10,
      top: 88
    }, {
      text: `🌟 每次出行都是一次充电`,
      color: `#FFD700`,
      speed: 15,
      top: 30
    }, {
      text: `🎒 行李箱里装满了回忆`,
      color: `#52D08D`,
      speed: 9,
      top: 65
    }, {
      text: `☀️ 旅途中的每一口都值得记录`,
      color: `#FF9500`,
      speed: 8,
      top: 10
    }],
    overseas: [{
      text: `🌏 地球另一端，同一个点评`,
      color: `#007AFF`,
      speed: 9,
      top: 12
    }, {
      text: `😱 语言不通但美食通！`,
      color: `#FF6B35`,
      speed: 12,
      top: 35
    }, {
      text: `✈️ 护照上又多了一个章`,
      color: `#5B8BF5`,
      speed: 10,
      top: 58
    }, {
      text: `💙 这辈子一定要再来一次`,
      color: `#007AFF`,
      speed: 14,
      top: 20
    }, {
      text: `🗺️ 迷路了但发现了宝藏`,
      color: `#BF7BE8`,
      speed: 11,
      top: 72
    }, {
      text: `📸 这张照片能当壁纸了`,
      color: `#FF9500`,
      speed: 13,
      top: 45
    }, {
      text: `😮 眼睛已经不够用了！`,
      color: `#FF5722`,
      speed: 9,
      top: 85
    }, {
      text: `🌟 世界那么大，我都要看`,
      color: `#FFD700`,
      speed: 15,
      top: 28
    }, {
      text: `🍜 当地人推荐的就是香`,
      color: `#FF6B35`,
      speed: 10,
      top: 60
    }, {
      text: `💔 舍不得走了，真的`,
      color: `#5B8BF5`,
      speed: 8,
      top: 68
    }],
    weekend: [{
      text: `🛌 昨晚睡到自然醒，完美`,
      color: `#BF7BE8`,
      speed: 10,
      top: 15
    }, {
      text: `☕ 周末的咖啡比平时香十倍`,
      color: `#A67C5B`,
      speed: 13,
      top: 38
    }, {
      text: `😌 什么都不用想的一天`,
      color: `#5AC8FA`,
      speed: 9,
      top: 62
    }, {
      text: `🌞 周末的阳光是限量版的`,
      color: `#FFD700`,
      speed: 14,
      top: 22
    }, {
      text: `🍃 放空大脑充电ing`,
      color: `#52D08D`,
      speed: 11,
      top: 75
    }, {
      text: `📖 终于有时间看那本书了`,
      color: `#FF9500`,
      speed: 12,
      top: 48
    }, {
      text: `🎵 把待播列表听完一半`,
      color: `#BF7BE8`,
      speed: 10,
      top: 85
    }, {
      text: `🌸 今天不看工作消息`,
      color: `#FF2D55`,
      speed: 15,
      top: 30
    }, {
      text: `😊 周末快乐是基本人权`,
      color: `#FFD700`,
      speed: 9,
      top: 55
    }, {
      text: `🔥 把上周的能量补回来！`,
      color: `#FF5722`,
      speed: 16,
      top: 10
    }],
    commute: [{
      text: `🚇 地铁第三节车厢永远最挤`,
      color: `#5B8BF5`,
      speed: 11,
      top: 15
    }, {
      text: `🎵 通勤时间是我的播客时间`,
      color: `#BF7BE8`,
      speed: 9,
      top: 38
    }, {
      text: `😴 站着就能睡着是一种天赋`,
      color: `#8B9BAB`,
      speed: 13,
      top: 60
    }, {
      text: `☕ 地铁口的咖啡已经成为日课`,
      color: `#A67C5B`,
      speed: 10,
      top: 22
    }, {
      text: `📱 刷手机刷到公司门口了`,
      color: `#FF9500`,
      speed: 14,
      top: 75
    }, {
      text: `🌟 早起的人有专属的城市`,
      color: `#FFD700`,
      speed: 12,
      top: 45
    }, {
      text: `💼 又是打工的一天，冲！`,
      color: `#8B9BAB`,
      speed: 9,
      top: 85
    }, {
      text: `🔥 今天一定要准时下班`,
      color: `#FF5722`,
      speed: 15,
      top: 30
    }, {
      text: `🌈 通勤路上的日出真好看`,
      color: `#FF9500`,
      speed: 10,
      top: 62
    }, {
      text: `😤 为什么总有人挤门口`,
      color: `#5B8BF5`,
      speed: 8,
      top: 10
    }],
    cafe: [{
      text: `☕ 今天的咖啡选手是埃塞俄比亚`,
      color: `#A67C5B`,
      speed: 10,
      top: 15
    }, {
      text: `💻 咖啡馆 = 移动办公室`,
      color: `#8B9BAB`,
      speed: 13,
      top: 38
    }, {
      text: `🎵 BGM选得太好了`,
      color: `#BF7BE8`,
      speed: 9,
      top: 60
    }, {
      text: `✍️ 灵感来了，快写下来`,
      color: `#FF9500`,
      speed: 14,
      top: 22
    }, {
      text: `😌 在咖啡馆发呆是正经事`,
      color: `#5AC8FA`,
      speed: 11,
      top: 78
    }, {
      text: `📚 翻了三页书，喝了两杯咖啡`,
      color: `#A67C5B`,
      speed: 12,
      top: 45
    }, {
      text: `🌟 独处在咖啡馆，很治愈`,
      color: `#FFD700`,
      speed: 10,
      top: 88
    }, {
      text: `📸 这个窗边的光打得绝了`,
      color: `#FF6B35`,
      speed: 15,
      top: 28
    }, {
      text: `💡 咖啡因踢进来的感觉！`,
      color: `#FF9500`,
      speed: 9,
      top: 65
    }, {
      text: `🍰 今天的配套点心是绑定的`,
      color: `#FF2D55`,
      speed: 8,
      top: 10
    }],
    park: [{
      text: `🌿 城市里的一片绿色`,
      color: `#52D08D`,
      speed: 10,
      top: 15
    }, {
      text: `🏃 跑完5km，人生圆满`,
      color: `#FF5722`,
      speed: 13,
      top: 38
    }, {
      text: `😌 什么烦恼都被风吹散了`,
      color: `#5AC8FA`,
      speed: 9,
      top: 60
    }, {
      text: `🐦 今天听到好听的鸟叫声`,
      color: `#52D08D`,
      speed: 14,
      top: 22
    }, {
      text: `☀️ 晒太阳是一种疗愈`,
      color: `#FFD700`,
      speed: 11,
      top: 75
    }, {
      text: `🌸 春天的公园值五星好评`,
      color: `#FF2D55`,
      speed: 12,
      top: 45
    }, {
      text: `🎸 草坪上有人在弹吉他`,
      color: `#BF7BE8`,
      speed: 10,
      top: 88
    }, {
      text: `🌟 大自然的WiFi永久免费`,
      color: `#FFD700`,
      speed: 15,
      top: 30
    }, {
      text: `🐶 今天又被狗狗治愈了`,
      color: `#FF9500`,
      speed: 9,
      top: 62
    }, {
      text: `🍃 能躺草坪就不站着`,
      color: `#52D08D`,
      speed: 8,
      top: 10
    }]
  };
  var Kn = {
    late_work: {
      name: `深夜加班`,
      icon: `🌙`,
      emotions: [`work`, `coffee`, `emo`, `inspired`, `fire`, `relief`],
      emotions2: [`peaceful`, `energized`, `music`, `cheers`],
      danmaku: Gn.late_work,
      landmarks: Wn.late_work,
      bgHue: 230
    },
    lunch: {
      name: `饭点探店`,
      icon: `🍜`,
      emotions: [`hungry`, `satisfied`, `seed`, `fire`, `cozy`, `emo`],
      emotions2: [`energized`, `love`, `inspired`, `music`],
      danmaku: Gn.lunch,
      landmarks: Wn.lunch,
      bgHue: 20
    },
    local: {
      name: `本地商圈`,
      icon: `🏙️`,
      emotions: [`energized`, `cozy`, `seed`, `inspired`, `music`, `satisfied`],
      emotions2: [`love`, `peaceful`, `fire`, `coffee`],
      danmaku: Gn.local,
      landmarks: Wn.local,
      bgHue: 280
    },
    citytrip: {
      name: `同城漫游`,
      icon: `🗺️`,
      emotions: [`cozy`, `inspired`, `love`, `energized`, `peaceful`, `music`],
      emotions2: [`fire`, `satisfied`, `seed`, `emo`],
      danmaku: Gn.citytrip,
      landmarks: Wn.citytrip,
      bgHue: 160
    },
    domestic: {
      name: `异地出游`,
      icon: `🚄`,
      emotions: [`excited`, `love`, `energized`, `hungry`, `inspired`, `cozy`],
      emotions2: [`peaceful`, `miss`, `satisfied`, `fire`],
      danmaku: Gn.domestic,
      landmarks: Wn.domestic,
      bgHue: 200
    },
    overseas: {
      name: `境外旅行`,
      icon: `✈️`,
      emotions: [`excited`, `love`, `lost`, `inspired`, `peaceful`, `miss`],
      emotions2: [`energized`, `satisfied`, `cozy`, `emo`],
      danmaku: Gn.overseas,
      landmarks: Wn.overseas,
      bgHue: 210
    },
    weekend: {
      name: `周末休闲`,
      icon: `🌞`,
      emotions: [`peaceful`, `cozy`, `music`, `energized`, `satisfied`, `inspired`],
      emotions2: [`love`, `coffee`, `seed`, `fire`],
      danmaku: Gn.weekend,
      landmarks: Wn.local,
      bgHue: 45
    },
    commute: {
      name: `通勤路上`,
      icon: `🚇`,
      emotions: [`work`, `coffee`, `music`, `emo`, `energized`, `fire`],
      emotions2: [`inspired`, `peaceful`, `satisfied`, `relief`],
      danmaku: Gn.commute,
      landmarks: Wn.commute,
      bgHue: 240
    },
    cafe: {
      name: `咖啡馆驻留`,
      icon: `☕`,
      emotions: [`coffee`, `inspired`, `peaceful`, `cozy`, `music`, `energized`],
      emotions2: [`seed`, `satisfied`, `work`, `love`],
      danmaku: Gn.cafe,
      landmarks: Wn.cafe,
      bgHue: 30
    },
    park: {
      name: `公园漫步`,
      icon: `🌿`,
      emotions: [`peaceful`, `energized`, `cozy`, `satisfied`, `love`, `fire`],
      emotions2: [`inspired`, `music`, `relief`, `seed`],
      danmaku: Gn.park,
      landmarks: Wn.park,
      bgHue: 120
    },
    default: {
      name: `随手打卡`,
      icon: `📍`,
      emotions: [`energized`, `cozy`, `coffee`, `emo`, `fire`, `inspired`],
      emotions2: [`work`, `music`, `peaceful`, `love`],
      danmaku: Gn.local,
      landmarks: Wn.local,
      bgHue: 280
    }
  };
  var qn = {
    late_work: {
      city: `上海`,
      district: `杨浦区`,
      landmark: Wn.late_work[0],
      mapName: `上海情绪地图`
    },
    lunch: {
      city: `上海`,
      district: `黄浦区`,
      landmark: Wn.lunch[0],
      mapName: `上海情绪地图`
    },
    local: {
      city: `上海`,
      district: `静安区`,
      landmark: Wn.local[0],
      mapName: `上海情绪地图`
    },
    citytrip: {
      city: `上海`,
      district: `徐汇区`,
      landmark: Wn.citytrip[0],
      mapName: `上海情绪地图`
    },
    domestic: {
      city: `北京`,
      district: `东城区`,
      country: `中国`,
      landmark: Wn.domestic[0],
      mapName: `北京情绪地图`
    },
    overseas: {
      city: `东京`,
      district: `港区`,
      country: `日本`,
      landmark: Wn.overseas[0],
      mapName: `东京情绪地图`
    },
    weekend: {
      city: `上海`,
      district: `长宁区`,
      landmark: Wn.weekend[0],
      mapName: `上海情绪地图`
    },
    commute: {
      city: `上海`,
      district: `黄浦区`,
      landmark: Wn.commute[0],
      mapName: `上海情绪地图`
    },
    cafe: {
      city: `上海`,
      district: `徐汇区`,
      landmark: Wn.cafe[0],
      mapName: `上海情绪地图`
    },
    park: {
      city: `上海`,
      district: `浦东新区`,
      landmark: Wn.park[0],
      mapName: `上海情绪地图`
    },
    default: {
      city: `上海`,
      district: `静安区`,
      landmark: Wn.local[2],
      mapName: `上海情绪地图`
    }
  };
  var Jn = {
    default: `长按开始记录第一条足迹`,
    local: `长按开始记录第一条足迹`,
    lunch: `Dinner Time！领全城火锅20元无门槛券`,
    late_work: `找附近夜宵好去处，领取全城烧烤满100减20券`,
    domestic: `解锁新城市北京，打卡点亮新地图！`,
    overseas: `解锁新国家日本，打卡点亮世界新的角落！`
  };
  var Yn = {
    lunch: {
      type: `coupon`,
      video: `/scene-rewards/hotpot-coupon.mp4`,
      fallbackImage: `https://img.meituan.net/dpmobile/c4df6e579aec94bc831d5cb47649b9e91171600.png.webp`,
      icon: `券`,
      eyebrow: `饭点探店福利`,
      title: `Dinner Time 神券到账`,
      subtitle: `奖励已自动放入卡包。`,
      heroValue: `¥20`,
      heroUnit: `全城火锅无门槛券`,
      details: [`发放：全城火锅20元无门槛券`, `门槛：无门槛可用`, `有效期：7天`],
      actionLabel: `收下神券`,
      color: `#ff6633`,
      secondaryColor: `#ffd36a`
    },
    late_work: {
      type: `coupon`,
      video: `/scene-rewards/barbecue-coupon.mp4`,
      icon: `夜`,
      eyebrow: `深夜加班补给`,
      title: `夜宵券已为你点亮`,
      subtitle: `附近夜宵好去处和补给券一起到位。`,
      heroValue: `¥20`,
      heroUnit: `全城烧烤满100减20券`,
      details: [`发放：全城烧烤满100减20券`, `适用：烧烤/夜宵商户`, `有效期：今晚起7天`],
      actionLabel: `去找夜宵`,
      color: `#8b5cf6`,
      secondaryColor: `#ff9f43`
    },
    domestic: {
      type: `unlock`,
      video: `/scene-rewards/beijing-unlock.mp4`,
      icon: `京`,
      eyebrow: `新城市已点亮`,
      title: `解锁新城市北京`,
      subtitle: `王府井已写入你的城市足迹。`,
      heroValue: `北京`,
      heroUnit: `城市地图 +1`,
      details: [`点亮：北京 · 王府井`, `国内足迹新增 1 座城市`, `地图已生成新城市高亮`],
      actionLabel: `查看点亮结果`,
      color: `#1d9bf0`,
      secondaryColor: `#73e2ff`
    },
    overseas: {
      type: `unlock`,
      video: `/scene-rewards/tokyo-unlock.mp4`,
      icon: `日`,
      eyebrow: `境外城市已点亮`,
      title: `解锁东京`,
      subtitle: `东京六本木已加入你的世界足迹。`,
      heroValue: `东京`,
      heroUnit: `世界地图 +1`,
      details: [`点亮：东京 · 六本木`, `境外足迹新增 1 座城市`, `世界地图已标记新的角落`],
      actionLabel: `查看东京足迹`,
      color: `#4f7dff`,
      secondaryColor: `#ff6aa2`
    }
  };
  var Xn = {
    "late_work:work": {
      copy: `辛苦了，附近有家24小时深夜食堂`,
      feedTypes: [`deal`, `poi`, `rank`, `note`],
      poiTag: `深夜食堂`
    },
    "late_work:coffee": {
      copy: `咖啡因撑着的人，最值得被好好款待`,
      feedTypes: [`poi`, `deal`, `note`, `poi`],
      poiTag: `咖啡店`
    },
    "late_work:emo": {
      copy: `深夜emo是常事，来一杯微醺吧`,
      feedTypes: [`poi`, `deal`, `note`, `rank`],
      poiTag: `精酿酒馆`
    },
    "late_work:inspired": {
      copy: `凌晨的灵感最旺盛，快找个地方记录`,
      feedTypes: [`note`, `poi`, `rank`, `deal`],
      poiTag: `静吧书店`
    },
    "late_work:fire": {
      copy: `热血燃烧！附近有家宝藏烤肉治愈你`,
      feedTypes: [`deal`, `poi`, `rank`, `note`],
      poiTag: `烤肉烧烤`
    },
    "late_work:relief": {
      copy: `终于解脱了！附近足疗了解一下`,
      feedTypes: [`poi`, `deal`, `rank`, `note`],
      poiTag: `足疗养生`
    },
    "lunch:hungry": {
      copy: `肚子叫了，来看看附近谁评分最高`,
      feedTypes: [`rank`, `deal`, `poi`, `note`],
      poiTag: `人气餐厅`
    },
    "lunch:satisfied": {
      copy: `今天这顿真的赢了，给它写个评价吧`,
      feedTypes: [`note`, `poi`, `rank`, `deal`],
      poiTag: `好评餐厅`
    },
    "lunch:seed": {
      copy: `被种草了？距你最近的那家已开门`,
      feedTypes: [`poi`, `deal`, `rank`, `note`],
      poiTag: `网红探店`
    },
    "lunch:fire": {
      copy: `排队榜Top1就在500m外，冲不冲？`,
      feedTypes: [`rank`, `poi`, `deal`, `note`],
      poiTag: `排队名店`
    },
    "lunch:cozy": {
      copy: `慢慢吃，下午还有咖啡等着你`,
      feedTypes: [`poi`, `deal`, `note`, `rank`],
      poiTag: `环境咖啡`
    },
    "lunch:emo": {
      copy: `踩雷了没关系，隔壁那家一直在`,
      feedTypes: [`rank`, `note`, `poi`, `deal`],
      poiTag: `安全牌餐厅`
    },
    "local:energized": {
      copy: `满电状态！附近3个打卡热点等你解锁`,
      feedTypes: [`rank`, `poi`, `note`, `deal`],
      poiTag: `网红打卡`
    },
    "local:cozy": {
      copy: `完美的午后，来这附近的宝藏咖啡馆坐坐`,
      feedTypes: [`poi`, `note`, `deal`, `rank`],
      poiTag: `宝藏咖啡`
    },
    "local:seed": {
      copy: `种草成功！距你最近的那家已经在等你`,
      feedTypes: [`deal`, `poi`, `rank`, `note`],
      poiTag: `种草好店`
    },
    "local:inspired": {
      copy: `灵感来了？附近有家安静的独立书店`,
      feedTypes: [`note`, `poi`, `deal`, `rank`],
      poiTag: `书店文创`
    },
    "local:music": {
      copy: `沉醉其中的你，附近有场Jazz等你`,
      feedTypes: [`poi`, `rank`, `note`, `deal`],
      poiTag: `音乐酒吧`
    },
    "local:satisfied": {
      copy: `今天的收获满满，发条笔记记录一下`,
      feedTypes: [`note`, `rank`, `poi`, `deal`],
      poiTag: `探店记录`
    },
    "citytrip:cozy": {
      copy: `完美的城市漫步，这附近还有更多宝藏`,
      feedTypes: [`note`, `poi`, `rank`, `deal`],
      poiTag: `隐秘好店`
    },
    "citytrip:inspired": {
      copy: `灵感涌现？这条街有很多故事等你发掘`,
      feedTypes: [`note`, `rank`, `poi`, `deal`],
      poiTag: `人文历史`
    },
    "citytrip:love": {
      copy: `爱上这座城市的某个角落了`,
      feedTypes: [`note`, `poi`, `rank`, `deal`],
      poiTag: `治愈打卡`
    },
    "citytrip:energized": {
      copy: `活力满满！这附近的榜单你解锁几个？`,
      feedTypes: [`rank`, `note`, `poi`, `deal`],
      poiTag: `城市榜单`
    },
    "citytrip:peaceful": {
      copy: `放空模式，找个地方什么都不想`,
      feedTypes: [`poi`, `note`, `deal`, `rank`],
      poiTag: `氛围茶馆`
    },
    "citytrip:music": {
      copy: `把这个下午的BGM发条笔记给大家`,
      feedTypes: [`note`, `poi`, `rank`, `deal`],
      poiTag: `音乐现场`
    },
    "domestic:excited": {
      copy: `震撼到了！这座城市比想象中更好`,
      feedTypes: [`note`, `rank`, `poi`, `deal`],
      poiTag: `必打卡景点`
    },
    "domestic:love": {
      copy: `爱了爱了，旅行清单上划掉一个`,
      feedTypes: [`note`, `poi`, `rank`, `deal`],
      poiTag: `旅行笔记`
    },
    "domestic:energized": {
      copy: `旅途充电完毕，继续探索！`,
      feedTypes: [`rank`, `poi`, `note`, `deal`],
      poiTag: `当地热门`
    },
    "domestic:hungry": {
      copy: `当地特色菜不试试怎么能走？`,
      feedTypes: [`rank`, `deal`, `poi`, `note`],
      poiTag: `当地特色菜`
    },
    "domestic:inspired": {
      copy: `旅途最好的礼物就是新灵感`,
      feedTypes: [`note`, `rank`, `poi`, `deal`],
      poiTag: `文艺打卡`
    },
    "domestic:cozy": {
      copy: `慢下来，感受这座城市的节奏`,
      feedTypes: [`poi`, `note`, `deal`, `rank`],
      poiTag: `慢生活咖啡`
    },
    "overseas:excited": {
      copy: `世界那么大，这一刻值得被记住`,
      feedTypes: [`note`, `rank`, `poi`, `deal`],
      poiTag: `境外必打卡`
    },
    "overseas:love": {
      copy: `这辈子一定要再来，先把它写下来`,
      feedTypes: [`note`, `poi`, `rank`, `deal`],
      poiTag: `旅行笔记`
    },
    "overseas:lost": {
      copy: `迷路也是风景，看看附近有什么`,
      feedTypes: [`poi`, `rank`, `note`, `deal`],
      poiTag: `周边探索`
    },
    "overseas:inspired": {
      copy: `异国的灵感最珍贵，快记录下来`,
      feedTypes: [`note`, `rank`, `poi`, `deal`],
      poiTag: `文艺探索`
    },
    "overseas:peaceful": {
      copy: `暂时忘掉时差，活在当下这一刻`,
      feedTypes: [`note`, `poi`, `deal`, `rank`],
      poiTag: `治愈系地点`
    },
    "overseas:miss": {
      copy: `思念远方的人，给他们带点特产吧`,
      feedTypes: [`rank`, `deal`, `poi`, `note`],
      poiTag: `特产伴手礼`
    },
    "weekend:peaceful": {
      copy: `什么都不用想的一天，最珍贵`,
      feedTypes: [`poi`, `note`, `deal`, `rank`],
      poiTag: `放松场所`
    },
    "weekend:cozy": {
      copy: `周末的惬意是充电，下周继续冲`,
      feedTypes: [`poi`, `deal`, `note`, `rank`],
      poiTag: `悠闲咖啡`
    },
    "weekend:music": {
      copy: `这首歌和这个下午，绝配`,
      feedTypes: [`poi`, `rank`, `note`, `deal`],
      poiTag: `音乐场所`
    },
    "weekend:energized": {
      copy: `周末满电！附近打卡热点解锁起来`,
      feedTypes: [`rank`, `poi`, `note`, `deal`],
      poiTag: `周末热门`
    },
    "weekend:satisfied": {
      copy: `这个周末过得真好，发条笔记留念`,
      feedTypes: [`note`, `poi`, `rank`, `deal`],
      poiTag: `周末记录`
    },
    "weekend:inspired": {
      copy: `周末灵感最多！找家咖啡馆写下来`,
      feedTypes: [`note`, `poi`, `deal`, `rank`],
      poiTag: `创作空间`
    },
    "commute:work": {
      copy: `又是打工的一天，附近有家慰劳自己的店`,
      feedTypes: [`deal`, `poi`, `rank`, `note`],
      poiTag: `早餐便利`
    },
    "commute:coffee": {
      copy: `通勤咖啡已经是刚需了，这家评分高`,
      feedTypes: [`poi`, `deal`, `rank`, `note`],
      poiTag: `通勤咖啡`
    },
    "commute:music": {
      copy: `通勤时光属于耳机和好音乐`,
      feedTypes: [`note`, `poi`, `rank`, `deal`],
      poiTag: `音乐推荐`
    },
    "commute:emo": {
      copy: `周一综合征发作，晚上犒劳一下自己`,
      feedTypes: [`deal`, `rank`, `poi`, `note`],
      poiTag: `下班解压`
    },
    "commute:energized": {
      copy: `状态在线！今天的KPI已经完成了`,
      feedTypes: [`rank`, `poi`, `deal`, `note`],
      poiTag: `充能早餐`
    },
    "commute:fire": {
      copy: `热血通勤人！附近最好的那杯咖啡`,
      feedTypes: [`poi`, `deal`, `rank`, `note`],
      poiTag: `精品咖啡`
    },
    "cafe:coffee": {
      copy: `今天的咖啡选手是谁？来看看评测`,
      feedTypes: [`note`, `poi`, `rank`, `deal`],
      poiTag: `咖啡测评`
    },
    "cafe:inspired": {
      copy: `咖啡因踢进来，灵感写不完`,
      feedTypes: [`note`, `poi`, `deal`, `rank`],
      poiTag: `适合工作`
    },
    "cafe:peaceful": {
      copy: `在咖啡馆发呆是正经事，坚持`,
      feedTypes: [`poi`, `note`, `rank`, `deal`],
      poiTag: `氛围感咖啡`
    },
    "cafe:cozy": {
      copy: `这家咖啡馆的选曲真的太对了`,
      feedTypes: [`note`, `poi`, `deal`, `rank`],
      poiTag: `宝藏咖啡`
    },
    "cafe:music": {
      copy: `BGM太绝了，发条笔记安利给大家`,
      feedTypes: [`note`, `rank`, `poi`, `deal`],
      poiTag: `音乐咖啡`
    },
    "cafe:energized": {
      copy: `充能完毕！接下来的任务都难不倒我`,
      feedTypes: [`rank`, `poi`, `note`, `deal`],
      poiTag: `高效咖啡馆`
    },
    "park:peaceful": {
      copy: `城市里的一片绿意，是今天最好的礼物`,
      feedTypes: [`note`, `poi`, `rank`, `deal`],
      poiTag: `公园周边`
    },
    "park:energized": {
      copy: `运动完满电！附近有没有好吃的补能`,
      feedTypes: [`deal`, `poi`, `rank`, `note`],
      poiTag: `运动后补能`
    },
    "park:cozy": {
      copy: `公园的午后，是一种奢侈`,
      feedTypes: [`poi`, `note`, `deal`, `rank`],
      poiTag: `公园咖啡`
    },
    "park:satisfied": {
      copy: `今天的身体感谢了大脑的决定`,
      feedTypes: [`note`, `poi`, `rank`, `deal`],
      poiTag: `健康生活`
    },
    "park:love": {
      copy: `爱上这座城市的公园，就是爱上这座城市`,
      feedTypes: [`note`, `rank`, `poi`, `deal`],
      poiTag: `公园打卡`
    },
    "park:fire": {
      copy: `PB又刷了！去旁边补充碳水`,
      feedTypes: [`deal`, `poi`, `rank`, `note`],
      poiTag: `运动饮食`
    }
  };
  function Zn(e = ``) {
    return new URLSearchParams(e).get(`scene`) || `default`;
  }
  function Qn(e = `default`) {
    return Kn[e] || Kn.default;
  }
  function $n(e = `default`) {
    return Qn(e).landmarks?.[0] || Kn.default.landmarks?.[0] || `淮海中路步行街`;
  }
  function er(e = `default`) {
    let t = qn[e] || qn.default;
    let n = t.landmark || $n(e);
    return {
      ...t,
      landmark: n,
      mapName: t.mapName || `${t.city || `上海`}情绪地图`
    };
  }
  function tr(e = `default`) {
    return Jn[e] || Jn.default;
  }
  function nr(e = `default`) {
    return Yn[e] || null;
  }
  function rr(e) {
    return Qn(e).emotions.map(e => B[e]).filter(Boolean).slice(0, 5);
  }
  function ir(e) {
    return (Qn(e).emotions2 || []).map(e => B[e]).filter(Boolean);
  }
  function ar(e, t) {
    return Xn[`${e}:${t}`] || {
      copy: `懂你的${t}，这附近有好去处等你探索`,
      feedTypes: [`poi`, `note`, `deal`, `rank`],
      poiTag: `周边推荐`
    };
  }
  var or = o(e => {
    var t = Symbol.for(`react.transitional.element`);
    var n = Symbol.for(`react.fragment`);
    function r(e, n, r) {
      var i = null;
      if (r !== undefined) {
        i = `${r}`;
      }
      if (n.key !== undefined) {
        i = `${n.key}`;
      }
      if (`key` in n) {
        r = {};
        for (var a in n) {
          if (a !== `key`) {
            r[a] = n[a];
          }
        }
      } else {
        r = n;
      }
      n = r.ref;
      return {
        $$typeof: t,
        type: e,
        key: i,
        ref: n === undefined ? null : n,
        props: r
      };
    }
    e.Fragment = n;
    e.jsx = r;
    e.jsxs = r;
  });
  var V = o((e, t) => {
    t.exports = or();
  })();
  V = v;
  var sr = 500;
  var cr = [{
    id: `home`,
    label: `首页`,
    route: `/`
  }, {
    id: `map`,
    label: `地图`,
    route: `/checkin-map`,
    disabled: true
  }, {
    id: `message`,
    label: `消息`,
    route: `/`
  }, {
    id: `mine`,
    label: `我的`,
    route: `/my`
  }];

  APP.$n = $n;
  APP.B = B;
  APP.Gn = Gn;
  APP.Jn = Jn;
  APP.Kn = Kn;
  APP.Qn = Qn;
  APP.V = V;
  APP.Wn = Wn;
  APP.Xn = Xn;
  APP.Yn = Yn;
  APP.Zn = Zn;
  APP.ar = ar;
  APP.cr = cr;
  APP.er = er;
  APP.ir = ir;
  APP.nr = nr;
  APP.or = or;
  APP.qn = qn;
  APP.rr = rr;
  APP.sr = sr;
  APP.tr = tr;
}
