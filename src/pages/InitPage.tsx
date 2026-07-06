// InitPage
import type { LegacyAppNamespace } from '../types/legacy-app';
import type { LegacyAny } from '../types/legacy-runtime';

export default function registerInitPage(APP: LegacyAppNamespace) {
  const a = APP.a;
  const b = APP.b;
  const e = APP.e;
  const i = APP.i;
  const n = APP.n;
  const o = APP.o;
  const r = APP.r;
  const s = APP.s;
  const t = APP.t;
  const y = APP.y;
  const c = APP.c;
  const d = APP.d;
  const f = APP.f;
  const g = APP.g;
  const l = APP.l;
  const m = APP.m;
  const u = APP.u;
  const AI = APP.AI;
  const CX = APP.CX;
  const Fragment = APP.Fragment;
  const V = APP.V;
  const ai = APP.ai;
  const bg = APP.bg;
  const cx = APP.cx;
  const cy = APP.cy;
  const fp = APP.fp;
  const hX = APP.hX;
  const id = APP.id;
  const is = APP.is;
  const it = APP.it;
  const li = APP.li;
  const mX = APP.mX;
  const mc = APP.mc;
  const my = APP.my;
  const nr = APP.nr;
  const rx = APP.rx;
  const tt = APP.tt;
  const ul = APP.ul;
  const v = APP.v;
  const vX = APP.vX;
  const wX = APP.wX;
  const yX = APP.yX;
  function InitPage() {
    let e = it();
    let t = (0, v.useRef)(false);
    let n = (0, v.useRef)(0);
    let [r, i] = (0, v.useState)(0);
    let [a, o] = (0, v.useState)(0);
    let [s, c] = (0, v.useState)(0);
    let [l, u] = (0, v.useState)(false);
    let [d, f] = (0, v.useState)(false);
    let [p, m] = (0, v.useState)(false);
    let [h, g] = (0, v.useState)(`正在初始化...`);
    let _ = vX.length + yX.length;
    (0, v.useEffect)(() => {
      let e = true;
      let r = 0;
      let a = [];
      n.current = window.setTimeout(() => {
        if (!!e && !t.current) {
          t.current = true;
          u(true);
          m(true);
          g(`加载超时，剩余资源由浏览器按需加载，可先进入演示`);
        }
      }, mX);
      (async () => {
        for (let n of vX) {
          if (!e || t.current) {
            break;
          }
          g(`加载图片资源...`);
          let s = await CX(n);
          if (!e || t.current) {
            break;
          }
          if (!s.success) {
            a.push(s.url);
          }
          r++;
          o(r);
          i(Math.round(r / _ * 100));
        }
        for (let n of yX) {
          if (!e || t.current) {
            break;
          }
          g(`加载视频资源...`);
          let s = await wX(`${hX}${n.replace(/^\//, ``)}`);
          if (!e || t.current) {
            break;
          }
          if (!s.success) {
            a.push(n);
          }
          r++;
          o(r);
          i(Math.round(r / _ * 100));
        }
        if (e && !t.current) {
          window.clearTimeout(n.current);
          c(a.length);
          m(true);
          g(`准备就绪`);
        }
      })();
      return () => {
        e = false;
        window.clearTimeout(n.current);
      };
    }, [_]);
    let y = (0, v.useCallback)(() => {
      if (!t.current) {
        t.current = true;
        window.clearTimeout(n.current);
        f(true);
        m(true);
        g(`已跳过预加载，剩余资源将按需加载`);
      }
    }, []);
    let b = () => {
      e(`/`);
    };
    let x = s > 0 || l || d;
    const Component3190 = `div`;
    const Component3191 = `div`;
    const Component3192 = `div`;
    const Component3193 = `div`;
    const Component3194 = `div`;
    const Component3195 = `div`;
    const Component3196 = `h1`;
    const Component3197 = `p`;
    const Component3198 = `span`;
    const Component3199 = `span`;
    const Component3200 = `div`;
    const Component3201 = `div`;
    const Component3202 = `div`;
    const Component3203 = `div`;
    const Component3204 = `div`;
    const Component3205 = `p`;
    const Component3206 = `p`;
    const Component3207 = `div`;
    const Component3208 = `button`;
    const Component3209 = `button`;
    const Component3210 = `div`;
    const Component3211 = `div`;
    const Component3212 = `div`;
    const Component3213 = `div`;
    const Component3214 = `div`;
    const Component3215 = `div`;
    const Component3216 = `div`;
    return <Component3216 className={`init-page`}><Component3190 className={`init-bg-gradient`} /><Component3215 className={`init-content`}><Component3214 className={`init-card`}><Component3195 className={`init-logo-wrap`}><Component3191 className={`init-logo-ring`} /><Component3192 className={`init-logo-ring`} /><Component3193 className={`init-logo-ring`} /><Component3194 className={`init-logo-dot`} /></Component3195><Component3196 className={`init-title`}>{`「无界打卡」产品演示`}</Component3196><Component3197 className={`init-subtitle`}>{`资源预加载`}</Component3197><Component3204 className={`init-progress-section`}><Component3200 className={`init-progress-header`}><Component3198 className={`init-progress-percent ${p ? x ? `has-errors` : `is-complete` : ``}`}>{r}{`%`}</Component3198><Component3199 className={`init-progress-count`}>{a}{` / `}{_}</Component3199></Component3200><Component3203 className={`init-progress-track`}><Component3201 className={`init-progress-fill ${p ? x ? `has-errors` : `is-complete` : ``}`} style={{
                width: `${r}%`
              }} />{!p && <Component3202 className={`init-progress-glow`} />}</Component3203></Component3204><Component3207 className={`init-status`}><Component3205 className={`init-status-text`}>{h}</Component3205>{s > 0 && <Component3206 className={`init-status-text`} style={{
              color: `#ff9800`,
              marginTop: 8
            }}>{s}{` 个资源加载失败`}</Component3206>}</Component3207>{p && <Component3208 className={`init-enter-btn ${x ? `has-errors` : ``}`} onClick={b}>{d && !l ? `进入演示（已跳过预加载）` : l ? `进入演示（已跳过未完成预载）` : x ? `部分资源加载完成，点击进入` : `点击进入`}</Component3208>}{!p && <V.Fragment><Component3209 type={`button`} className={`init-skip-btn`} onClick={y}>{`跳过预加载，直接进入`}</Component3209><Component3213 className={`init-footer`}><Component3210 className={`init-dot`} /><Component3211 className={`init-dot`} /><Component3212 className={`init-dot`} /></Component3213></V.Fragment>}</Component3214></Component3215></Component3216>;
  }
  var EX = [{
    title: `底部「首页 / 我的」`,
    desc: `切换主 Tab。`
  }, {
    title: `底部「+」按钮`,
    desc: `「短按」打开发布器，<strong>「长按」快捷打卡（无需松开鼠标，直接拖动到某个心情气泡完成打卡，建议体验）</strong>。`
  }];
  var DX = [{
    pattern: `/init`,
    name: `资源加载中`,
    intro: `资源加载中...`,
    areas: [{
      title: `资源加载中`,
      desc: `资源加载中...`
    }]
  }, {
    pattern: `/`,
    name: `首页`,
    intro: `点评APP最核心的页面。本次改造通过样式强化展示，引出「万物打卡」入口。<strong>建议点击导航栏中的“上海”切换其他场景</strong>，深夜加班、饭点探店、异地出游、境外旅行场景均有特殊设计。`,
    areas: [{
      title: `金刚区美食入口`,
      desc: `进入美食频道页。`
    }, {
      title: `导航栏中的「上海」: 场景切换入口`,
      desc: `切换深夜、饭点、旅行等演示场景，影响后续打卡语境。`
    }, {
      title: `推荐卡片`,
      desc: `进入笔记详情页。`
    }, ...EX]
  }, {
    pattern: `/my`,
    name: `我的`,
    intro: `展示用户资产中心，把个人主页、今日心情、历史打卡和底部长按打卡串联起来。`,
    areas: [{
      title: `打卡卡片`,
      desc: `进入我的打卡，查看个人打卡回忆沉淀。`
    }, {
      title: `打卡卡片 - 今日心情`,
      desc: `快速完成一次心情打卡，也可点「更多」进入完整打卡页选择其他心情。`
    }, {
      title: `打卡卡片 - 记录此刻`,
      desc: `进入足迹相机，通过拍照完成打卡，借助照片识别推荐最匹配心情。`
    }, {
      title: `足迹卡片`,
      desc: `进入足迹地图，查看个人足迹沉淀，更偏重地点(POI)的沉淀。`
    }, ...EX]
  }, {
    pattern: `/lbs-checkin-v2`,
    name: `打卡 - 选择情绪`,
    intro: `核心打卡流程之一。用户在当前位置下选择心情，可拍照或跳过心情，完成一次轻量生活记录。`,
    areas: [{
      title: `关闭按钮`,
      desc: `退出本次打卡，返回来源页。`
    }, {
      title: `情绪气泡`,
      desc: `点选心情后提交打卡，并进入成功承接页。`
    }, {
      title: `拍照按钮`,
      desc: `进入足迹相机，为打卡补充图片。`
    }, {
      title: `其它情绪`,
      desc: `先完成地点记录，后续在成功页或足迹里补心情。`
    }]
  }, {
    pattern: `/lbs-success-v2`,
    name: `打卡成功页`,
    intro: `承接打卡后的推荐与转化，把心情、地点、附近动态、团购和内容操作集中展示。`,
    areas: [{
      title: `心情胶囊`,
      desc: `补充或切换心情，影响推荐分类与页面氛围。`
    }, {
      title: `附近弹幕`,
      desc: `展示附近同频用户的打卡动态，所有动态均可点击`
    }, {
      title: `附近同频 / 情绪地图`,
      desc: `跳转到社区共鸣或城市情绪热力页面。`
    }, {
      title: `拍张照片 / 重新拍摄`,
      desc: `进入足迹相机，继续记录此刻。`
    }, {
      title: `分享此刻`,
      desc: `将本次打卡记录分享给好友。`
    }, {
      title: `灵感瀑布流`,
      desc: `根据用户 LBS 和打卡心情，展示无限下拉的推荐流，包括 POI、兴趣 POI、笔记、攻略、榜单、团购，所有卡片均可点击。可以筛选灵感或换一批。`
    }, {
      title: `AI 搜`,
      desc: `打开问点仔 AI 搜，继续寻找附近好去处。`
    }, {
      title: `完成`,
      desc: `结束成功页并返回我的页。`
    }]
  }, {
    pattern: `/my-checkins`,
    name: `我的打卡`,
    intro: `个人足迹聚合页，展示日历、生活画像、时间线、筛选、补心情和补地点能力。`,
    areas: [{
      title: `顶部「去打卡」`,
      desc: `直接发起新一轮 LBS 情绪打卡。`
    }, {
      title: `更多菜单`,
      desc: `进入隐私设置、我的地点、附近同频等扩展能力。`
    }, {
      title: `月历日期`,
      desc: `查看指定日期的打卡详情。`
    }, {
      title: `情绪日历 / 地图`,
      desc: `进入情绪足迹或足迹地图的可视化回看。`
    }, {
      title: `筛选与时间线`,
      desc: `按城市、年份、类型筛选历史记录。`
    }]
  }, {
    pattern: `/checkin-map`,
    name: `足迹地图`,
    intro: `以地图视角展示国内/全球足迹，结合城市、年份、榜单和同频入口形成回看面板。`,
    areas: [{
      title: `返回 / 设置 / 分享`,
      desc: `返回上一页，进入隐私配置或路线分享。`
    }, {
      title: `国内 / 全球切换`,
      desc: `切换地图范围，观察足迹分布变化。`
    }, {
      title: `底部面板 Tabs`,
      desc: `切换足迹、城市、年份和榜单视角。`
    }, {
      title: `我的地点 / 加足迹 / 成就`,
      desc: `进入地点库、发起打卡或查看成就数据。`
    }]
  }, {
    pattern: `/my-place-map`,
    name: `我的地点地图`,
    intro: `从我的地点进入的地图视图，用地图呈现地点分布和底部商户卡片。本页面数据是模拟的。`,
    areas: [{
      title: `返回入口`,
      desc: `回到我的地点列表。`
    }]
  }, {
    pattern: `/emotion-heatmap`,
    name: `城市情绪热力图`,
    intro: `把同城用户的情绪分布可视化，基于 LBS 和心情形成城市洞察，帮助用户发现同城热点和情绪趋势。`,
    areas: [{
      title: `返回 / 足迹`,
      desc: `回退或进入个人足迹地图。`
    }, {
      title: `时间范围`,
      desc: `切换今天、本周、本月等热力统计口径。`
    }, {
      title: `地图情绪点`,
      desc: `点击查看不同区域的主导心情和推荐理由。`
    }, {
      title: `附近值得去 / 现在可用团购`,
      desc: `根据热点商圈和对应心情生成商户、团购的推荐，引导用户将消费意愿从「附近」延伸至「同城商圈」。`
    }]
  }, {
    pattern: `/emotion-footprint`,
    name: `情绪足迹`,
    intro: `从日历和时间轴角度回看个人情绪变化，突出打卡记录的长期资产感。`,
    areas: [{
      title: `日期 / 情绪单元`,
      desc: `查看某天的心情与地点记录。`
    }, {
      title: `筛选入口`,
      desc: `按心情、时间和地点维度缩小回看范围。`
    }, {
      title: `记录卡片`,
      desc: `进入具体打卡详情或相关地点。`
    }, {
      title: `热力`,
      desc: `进入城市情绪热力图，查看城市情绪分布。`
    }]
  }, {
    pattern: `/place-library`,
    name: `我的地点`,
    intro: `聚合我与好友互动过的地点，展示打卡、收藏、评价和复访关系。`,
    areas: [{
      title: `右上角「地图」`,
      desc: `以地图形式展示我的地点库分布。`
    }, {
      title: `地点关系筛选`,
      desc: `切换我打卡、我收藏、我评价、好友互动等来源。`
    }, {
      title: `地点卡片`,
      desc: `查看地点关系，并展示我与我的好友与该地点的互动。点击可进入 POI 详情或再次打卡。`
    }, {
      title: `搜索 / 筛选`,
      desc: `按商圈、类型或关键词快速定位地点。`
    }]
  }, {
    pattern: `/checkin-route`,
    name: `打卡路线`,
    intro: `将多个 POI 串联成路线，适合演示城市漫游和内容种草后的行动路径。`,
    areas: [{
      title: `路线节点`,
      desc: `查看沿途地点、情绪标签和推荐停留点。`
    }, {
      title: `地点卡片`,
      desc: `进入对应 POI，继续查看团购或笔记。`
    }, {
      title: `分享入口`,
      desc: `把路线转为可传播内容。`
    }]
  }, {
    pattern: `/checkin-detail/:id`,
    name: `打卡详情`,
    intro: `展示单条打卡记录的完整信息。新版打卡是所有行为的母体，从一个地理位置和心情出发，收容该地理位置下包括收藏、打卡商户、评价、笔记、消费、问答在内的所有行为。`,
    areas: [{
      title: `公开 / 仅好友可见 / 仅自己可见`,
      desc: `切换可见性，灵活控制内容分享范围。`
    }, {
      title: `地点入口`,
      desc: `进入关联 POI 详情。`
    }, {
      title: `UGC 行为`,
      desc: `和其它 UGC 内容一样，支持点赞、收藏、评论，向用户展示关联本条打卡的评论区。`
    }]
  }, {
    pattern: `/poi/:id`,
    name: `POI 详情`,
    intro: `重点演示「POI 关系」与到店打卡。页面把用户与当前地点的打卡、收藏、评价、消费等关系沉淀在商户详情中，并通过底部打卡按钮把到店行为回流到足迹资产。`,
    areas: [{
      title: `POI 关系模块`,
      desc: `查看这个地点和你、以及你的好友的历史足迹、近期心情、评价/笔记之间的关系。`
    }, {
      title: `底部「打卡」按钮`,
      desc: `发起 POI 打卡。和原先流程不同的是，<br />
          ① 首次到访时，延续原先流程，但打卡成功浮层更轻量。<br />
          ② 近期到访时，智能关联已有轻打卡记录。<br />
          ③ 多条历史打卡记录时，允许用户绑定过去的打卡记录，满足“先打卡后补商户”的产品设计。`
    }]
  }, {
    pattern: `/note-publish`,
    name: `发布笔记`,
    intro: `把打卡后的照片、地点和心情延展为内容供给，是从轻记录到社区表达的出口。`,
    areas: [{
      title: `关闭按钮`,
      desc: `退出笔记发布浮层。`
    }]
  }, {
    pattern: `/note/:id`,
    name: `笔记详情`,
    intro: `承接首页信息流与推荐流点击，主要用于静态展示笔记内容。本页面数据是模拟的。`,
    areas: [{
      title: `返回按钮`,
      desc: `回到来源页面。`
    }]
  }, {
    pattern: `/review/:id`,
    name: `评价详情`,
    intro: `展示评价内容。本页面数据是模拟的。`,
    areas: [{
      title: `返回按钮`,
      desc: `回到来源页面。`
    }]
  }, {
    pattern: `/deal/:id`,
    name: `团购详情`,
    intro: `承接推荐页到交易转化的承接页面。本页面数据是模拟的。`,
    areas: [{
      title: `返回按钮`,
      desc: `回到来源页面。`
    }]
  }, {
    pattern: `/food`,
    name: `美食频道`,
    intro: `首页频道入口的落地页，展示餐饮内容、榜单和 POI 推荐。`,
    areas: [{
      title: `返回按钮`,
      desc: `回到首页继续演示主流程。`
    }, {
      title: `美食详情卡片`,
      desc: `点击商户卡片进入 POI 详情，继续查看关系模块和打卡按钮。`
    }]
  }, {
    pattern: `/scene-select`,
    name: `演示场景选择`,
    intro: `为 demo 切换深夜、饭点、本地、旅行等上下文，让后续打卡内容随场景变化。`,
    areas: [{
      title: `场景卡片`,
      desc: `选择后返回首页，并通过 URL 参数影响打卡页文案和推荐。`
    }, {
      title: `返回按钮`,
      desc: `取消切换并回到首页。`
    }]
  }, {
    pattern: `/footprint-privacy`,
    name: `足迹隐私设置`,
    intro: `解释附近同频和足迹展示的安全边界，降低 LBS 社区功能的信任门槛。`,
    areas: [{
      title: `隐私开关`,
      desc: `控制模糊定位、延时展示、敏感地点保护等策略。`
    }, {
      title: `返回按钮`,
      desc: `回到我的打卡或地图页。`
    }]
  }, {
    pattern: `/footprint-camera`,
    name: `足迹相机`,
    intro: `为打卡补充照片素材，帮助轻量记录进一步转化为可发布内容。借助算法识别场景，推荐最匹配心情。`,
    areas: [{
      title: `心情选择 / 更多心情`,
      desc: `选择心情或查看更多心情。借助算法识别，可以生成最匹配此刻场景的心情。`
    }, {
      title: `拍照按钮`,
      desc: `茄子~拍照！`
    }, {
      title: `后退`,
      desc: `放弃拍照并返回来源页。`
    }]
  }, {
    pattern: `/footprint-stats`,
    name: `足迹成就`,
    intro: `用连续打卡、城市探索和成就徽章增强长期记录动机。`,
    areas: [{
      title: `成就卡片`,
      desc: `展示用户已获得和待解锁的足迹成就。`
    }, {
      title: `数据概览`,
      desc: `查看城市数、天数、情绪等汇总指标。`
    }, {
      title: `返回按钮`,
      desc: `回到足迹地图。`
    }]
  }, {
    pattern: `/route-share`,
    name: `路线分享`,
    intro: `把足迹路线包装成可传播卡片，连接个人资产与内容分发。本页面数据是模拟的。`,
    areas: [{
      title: `分享预览`,
      desc: `展示路线封面、地点节点和情绪标签。`
    }, {
      title: `分享渠道`,
      desc: `模拟生成分享卡或转发到站内外。`
    }]
  }, {
    pattern: `/nearby-resonance-v2`,
    name: `附近同频`,
    intro: `同频社区页，展示模糊位置、筛选、雷达地图、动态列表和发布入口。`,
    areas: [{
      title: `隐私模式按钮`,
      desc: `切换公开程度，说明位置保护策略。`
    }, {
      title: `雷达人物点`,
      desc: `查看附近同频用户或地点动态，额外突出展示好友动态。点击查看该心情下所有同频用户的动态。`
    }, {
      title: `右侧「筛选」按钮`,
      desc: `支持按距离和性别筛选同频范围。`
    }, {
      title: `附近同频面板`,
      desc: `展示当前位置的同频用户和地点动态（重点展示好友动态）。用户可以点击卡片查看同频用户的动态详情，也可点击「留下足迹」按钮发起打卡。`
    }]
  }];
  var OX = {
    "lbs-checkin": {
      ...DX.find(e => e.pattern === `/lbs-checkin-v2`),
      scope: `当前浮层`
    },
    "lbs-success": {
      ...DX.find(e => e.pattern === `/lbs-success-v2`),
      scope: `当前浮层`
    }
  };
  var kX = [{
    id: `note-publish-overlay`,
    selector: `.note-publish-static-overlay`,
    guide: {
      scope: `当前浮层`,
      name: `发布笔记浮层`,
      intro: `从发布器内打开的轻量笔记编辑层，用静态稿模拟把照片、地点和心情转化为内容供给。`,
      areas: [{
        title: `关闭热区`,
        desc: `退出笔记发布浮层，回到发布器。`
      }, {
        title: `笔记编辑画面`,
        desc: `演示打卡后继续写笔记、补照片和地点信息的内容出口。`
      }]
    }
  }, {
    id: `publisher-overlay`,
    selector: `.publisher-overlay`,
    guide: {
      scope: `当前浮层`,
      name: `发布器`,
      intro: `底部中心按钮短按后的发布入口，集中承接打卡、写评价、发笔记、标记地点和同频好友动态。`,
      areas: [{
        title: `打卡一下`,
        desc: `进入新版打卡流程，是本产品方案最核心的功能。`
      }, {
        title: `好友刚刚打卡`,
        desc: `跳转「附近同频」，展示真实位置行为带来的社交连接。`
      }, {
        title: `关闭按钮`,
        desc: `回到当前页面。`
      }]
    }
  }, {
    id: `poi-mood-popover`,
    selector: `.poi-success-mood-popover`,
    guide: {
      scope: `当前浮层`,
      name: `POI 心情选择`,
      intro: `首次到访 POI 后补充本次心情，把商户到访与情绪足迹绑定。`,
      areas: [{
        title: `心情选项`,
        desc: `选择后同步到足迹记录，影响后续回看和推荐语境。`
      }, {
        title: `当前心情`,
        desc: `展示已选状态，帮助演示从地点到情绪资产的沉淀。`
      }]
    }
  }, {
    id: `poi-associate-overlay`,
    selector: `.poi-checkin-overlay .poi-associate-panel`,
    guide: {
      scope: `当前浮层`,
      name: `POI 智能关联`,
      intro: `点击 POI 底部打卡后，系统识别近期相关足迹，并建议把本次到访归档到已有记录。`,
      areas: [{
        title: `关联记录列表`,
        desc: `选择最近一次足迹，把打卡、评价、笔记和消费归到同一事件。`
      }, {
        title: `先不选`,
        desc: `跳过关联，直接完成本次打卡。`
      }, {
        title: `关闭按钮`,
        desc: `取消 POI 打卡流程。`
      }]
    }
  }, {
    id: `poi-success-overlay`,
    selector: `.poi-checkin-overlay .poi-success-panel`,
    guide: {
      scope: `当前浮层`,
      name: `POI 打卡成功`,
      intro: `展示 POI 打卡完成后的承接动作，包含补心情、拍照、查看打卡详情、写评价和团购转化。`,
      areas: [{
        title: `心情选择 / 关联情绪`,
        desc: `把这次到访绑定到情绪足迹。`
      }, {
        title: `拍照 / 查看详情`,
        desc: `进入足迹相机或打卡成功页(含推荐流)，引导用户完善本次轻打卡。`
      }, {
        title: `评分与评价 CTA`,
        desc: `引导用户将轻打卡延展为评价内容。`
      }, {
        title: `交易引导`,
        desc: `继续引导用户完成到店记录到交易转化的承接。`
      }]
    }
  }, {
    id: `ai-recommend-sheet`,
    selector: `.lbs-success-v2-ai-sheet`,
    guide: {
      scope: `当前浮层`,
      name: `问点仔推荐浮层`,
      intro: `打卡成功页里的「AI搜」入口，基于当前位置、心情和场景继续扩展推荐，覆盖灵感瀑布流无法覆盖的场景。`,
      areas: [{
        title: `推荐问题`,
        desc: `通过常见搜索意图，快速匹配用户诉求。`
      }, {
        title: `输入框 / 提问`,
        desc: `作为推荐问题无法覆盖场景的补充，由用户主动输入需求。`
      }, {
        title: `语音按钮`,
        desc: `更轻、更直接的搜索方式，用户的手指一直停留在屏幕底部即可快速触发 AI 搜索。`
      }]
    }
  }, {
    id: `inspiration-popover`,
    selector: `.lbs-success-v2-inspiration-popover`,
    guide: {
      scope: `当前浮层`,
      name: `灵感筛选浮层`,
      intro: `用于切换打卡成功页推荐灵感标签，让推荐围绕当下心情更精细地变化。`,
      areas: [{
        title: `灵感标签`,
        desc: `勾选攻略、咖啡、酒吧、路线等内容类型。`
      }, {
        title: `重置`,
        desc: `清空筛选，恢复默认推荐流。`
      }]
    }
  }, {
    id: `emotion-picker-popover`,
    selector: `.emotion-picker-popover, .mc-supplement-emotion-popover, .fp-supplement-emotion-popover, .lbs-success-v2-emotion-popover, .ft-camera-emotion-popover`,
    guide: {
      scope: `当前浮层`,
      name: `心情选择浮层`,
      intro: `通用心情选择器，用于补充、切换或完善打卡记录中的情绪信息。`,
      areas: [{
        title: `心情按钮`,
        desc: `选择后写入当前打卡、相机、地图或时间线记录。`
      }, {
        title: `当前心情展示`,
        desc: `帮助观众理解情绪如何成为推荐和回看的上下文。`
      }]
    }
  }, {
    id: `share-sheet`,
    selector: `.common-share-layer`,
    guide: {
      scope: `当前浮层`,
      name: `分享浮层`,
      intro: `把路线、足迹、成就或内容生成分享承接页，演示从个人资产到外部分发的路径。`,
      areas: [{
        title: `分享预览`,
        desc: `展示即将分享的图片或卡片内容。`
      }, {
        title: `微信 / 朋友圈 / 保存`,
        desc: `模拟站外分享和保存图片能力。`
      }, {
        title: `站内好友`,
        desc: `把内容分发给点评好友。`
      }, {
        title: `关闭按钮`,
        desc: `退出分享浮层。`
      }]
    }
  }, {
    id: `footprint-composer`,
    selector: `.footprint-composer`,
    guide: {
      scope: `当前浮层`,
      name: `补充足迹浮层`,
      intro: `用于在我的打卡、地图等页面补充地点、评价或笔记，把松散记录完善成完整足迹。`,
      areas: [{
        title: `发布类型 Tabs`,
        desc: `切换打卡、评价、笔记三类补充动作。`
      }, {
        title: `搜索地点 / 分类`,
        desc: `为当前足迹补充准确地点。`
      }, {
        title: `地点卡片「打卡」或「补充」按钮`,
        desc: `完成补充或再次打卡。`
      }, {
        title: `关闭按钮`,
        desc: `退出补充浮层。`
      }]
    }
  }, {
    id: `poi-supplement-sheet`,
    selector: `.poi-supplement-overlay`,
    guide: {
      scope: `当前浮层`,
      name: `地点补充浮层`,
      intro: `为缺失 POI 的足迹补充准确地点，提升足迹资产和推荐上下文质量。`,
      areas: [{
        title: `地点列表`,
        desc: `选择最匹配的商户或位置。`
      }, {
        title: `搜索 / 关闭`,
        desc: `快速定位地点或放弃本次补充。`
      }]
    }
  }, {
    id: `map-filter-sheet`,
    selector: `.fp-filter-sheet-layer`,
    guide: {
      scope: `当前浮层`,
      name: `足迹筛选浮层`,
      intro: `用于按城市、年份、类型和心情筛选足迹，帮助演示个人资产的多维回看。`,
      areas: [{
        title: `类型 / 年份 / 城市`,
        desc: `组合筛选历史足迹。`
      }, {
        title: `重置 / 完成`,
        desc: `清空条件或应用筛选结果。`
      }]
    }
  }, {
    id: `nearby-filter-panel`,
    selector: `.nr-v2-filter-panel`,
    guide: {
      scope: `当前浮层`,
      name: `同频筛选浮层`,
      intro: `附近同频页的范围和性别筛选，演示社区连接在隐私前提下的可控探索。`,
      areas: [{
        title: `距离范围`,
        desc: `控制附近同频的展示半径。`
      }, {
        title: `性别筛选`,
        desc: `调整当前演示中的同频人群。`
      }, {
        title: `收起按钮`,
        desc: `关闭筛选面板回到雷达视图。`
      }]
    }
  }, {
    id: `my-checkins-popover`,
    selector: `.mc-nav-menu, .mc-month-popover, .mc-life-insight-sheet, .mc-month-review-sheet, .mc-reward-sheet`,
    guide: {
      scope: `当前浮层`,
      name: `我的打卡浮层`,
      intro: `我的打卡页中的菜单、月份选择、数据解释、月度回看和打卡激励浮层。`,
      areas: [{
        title: `菜单项 / 月份`,
        desc: `跳转隐私、地点库、同频或切换月度回看。`
      }, {
        title: `数据解释卡`,
        desc: `解释生活画像、月度总结或激励任务。`
      }, {
        title: `关闭按钮`,
        desc: `回到我的打卡主页面。`
      }]
    }
  }, {
    id: `geo-modal`,
    selector: `.geo-proof-layer, .geo-modal-layer, .expense-sheet-overlay`,
    guide: {
      scope: `当前浮层`,
      name: `足迹关联行为浮层`,
      intro: `时间线中的消费、凭证、评价和补充行为浮层，用来把更多真实行为绑定到同一条足迹。`,
      areas: [{
        title: `订单 / 小票 / 凭证`,
        desc: `关联消费证据，提升足迹可信度。`
      }, {
        title: `补充行为`,
        desc: `添加提问、评价、再打卡或票据。`
      }, {
        title: `关闭按钮`,
        desc: `回到足迹时间线。`
      }]
    }
  }, {
    id: `achievement-sheet`,
    selector: `.fah-detail-layer, .fah-vault-layer, .fah-rare-layer`,
    guide: {
      scope: `当前浮层`,
      name: `成就详情浮层`,
      intro: `足迹成就页中的勋章、稀有成就和升级路径说明，用于强化长期打卡动力。`,
      areas: [{
        title: `升级路径 / 贡献记录`,
        desc: `查看成就由哪些足迹贡献而来。`
      }, {
        title: `我的勋章`,
        desc: `浏览已获得和升级中的徽章。`
      }, {
        title: `去点亮新足迹`,
        desc: `回到地图或记录链路继续增长。`
      }]
    }
  }, {
    id: `camera-preview`,
    selector: `.ft-camera-preview-layer`,
    guide: {
      scope: `当前浮层`,
      name: `照片预览浮层`,
      intro: `足迹相机拍摄后的预览层，用来确认照片并带回打卡或发布链路。`,
      areas: [{
        title: `再拍一张`,
        desc: `重拍照片。`
      }, {
        title: `确认打卡`,
        desc: `确认照片并带回打卡成功或发布链路。`
      }]
    }
  }, {
    id: `map-detail-sheets`,
    selector: `.fp-unlock-sheet, .fp-place-record-sheet, .fp-year-achievement-sheet`,
    guide: {
      scope: `当前浮层`,
      name: `地图明细浮层`,
      intro: `足迹地图中的城市解锁、地点记录和年度荣誉说明浮层。`,
      areas: [{
        title: `明细列表`,
        desc: `查看城市、地点或年度荣誉背后的足迹贡献。`
      }, {
        title: `关闭按钮`,
        desc: `返回地图面板继续浏览。`
      }]
    }
  }];
  var AX = {
    footprints: {
      scope: `当前页面 · 足迹 Tab`,
      name: `足迹地图`,
      intro: `足迹 Tab 用地图和时间线展示个人到访记录，是从空间视角回看打卡资产的主面板。`,
      areas: [{
        title: `筛选按钮: 左上角「全部足迹」`,
        desc: `打开筛选浮层，按城市、年份、月份和足迹类型缩小记录范围。`
      }, {
        title: `足迹记录卡片`,
        desc: `按时间线展示打卡记录，足迹页的足迹记录相比打卡页更简洁，更侧重地点(POI)信息，同时对相近时间在相近地点的打卡记录进行聚合展示。但保留可以对单条记录进行补充的入口(补心情、商户、笔记、评价等)。`
      }, {
        title: `顶部面板 Tabs`,
        desc: `切换到城市、排行或时光机等「足迹」子页面。`
      }, {
        title: `我的地点 / 添加足迹 / 成就`,
        desc: `进入地点库、发起打卡或查看足迹成就数据。`
      }, {
        title: `右上角「设置」和「分享」`,
        desc: `进入隐私设置或路线分享。`
      }]
    },
    city: {
      scope: `当前页面 · 城市 Tab`,
      name: `足迹地图 · 城市`,
      intro: `城市 Tab 以国内/全球点亮为核心，展示用户去过的城市、地点密度和解锁进度。`,
      areas: [{
        title: `国内 / 全球切换`,
        desc: `切换地图范围，观察城市点亮和全球足迹变化。`
      }, {
        title: `城市点亮图`,
        desc: `查看不同城市的足迹密度、解锁状态和最近记录。`
      }, {
        title: `城市明细入口`,
        desc: `打开城市或地点记录明细浮层，继续下钻足迹贡献。`
      }, {
        title: `顶部面板 Tabs`,
        desc: `切换到足迹列表、排行或时光机等「足迹」子页面。`
      }, {
        title: `我的地点 / 添加足迹 / 成就`,
        desc: `进入地点库、发起打卡或查看足迹成就数据。`
      }]
    },
    rank: {
      scope: `当前页面 · 排行 Tab`,
      name: `足迹地图 · 排行`,
      intro: `排行 Tab 用高频地点、城市和行为指标突出足迹资产的对比感和成就感。`,
      areas: [{
        title: `排行指标`,
        desc: `切换打卡次数、城市、地点等排序口径。`
      }, {
        title: `排行范围`,
        desc: `在个人、好友或城市维度间切换对比视角。`
      }, {
        title: `排行卡片`,
        desc: `排行榜具体信息，包含高频地点和重点足迹。`
      }, {
        title: `顶部面板 Tabs`,
        desc: `切换到足迹列表、城市或时光机等「足迹」子页面。`
      }, {
        title: `我的地点 / 添加足迹 / 成就`,
        desc: `进入地点库、发起打卡或查看足迹成就数据。`
      }]
    },
    year: {
      scope: `当前页面 · 时光机 Tab`,
      name: `足迹地图 · 时光机`,
      intro: `时光机 Tab 按年份回看足迹、情绪和城市变化，适合展示长期记录带来的年度总结价值。`,
      areas: [{
        title: `年份选择`,
        desc: `切换不同年份的足迹回看。`
      }, {
        title: `年度地图`,
        desc: `查看当年点亮城市、路线和情绪分布。`
      }, {
        title: `年度荣誉`,
        desc: `打开年度荣誉说明浮层，查看成就来源。`
      }, {
        title: `分享年度回顾`,
        desc: `将当前年度的足迹回顾分享给好友。`
      }, {
        title: `顶部面板 Tabs`,
        desc: `切换到足迹列表、城市或排行等「足迹」子页面。`
      }, {
        title: `我的地点 / 添加足迹 / 成就`,
        desc: `进入地点库、发起打卡或查看足迹成就数据。`
      }]
    }
  };
  var jX = {
    name: `Demo 页面`,
    intro: `当前页面尚未配置专属说明，可按屏幕上的按钮、卡片和返回入口继续探索演示链路。`,
    areas: [{
      title: `返回按钮`,
      desc: `回到上一页。`
    }, {
      title: `页面主卡片`,
      desc: `进入相关详情或触发下一步演示动作。`
    }]
  };
  function SurfaceLayer({
    surface: e
  }) {
    let t = tt();
    let n = PX(t.pathname, t.search);
    let r = NX(t.pathname, t.search);
    let i = (0, v.useMemo)(() => n || (e && OX[e] ? OX[e] : r || IX(t.pathname)), [n, t.pathname, r, e]);
    const Component3217 = `div`;
    const Component3218 = `p`;
    const Component3219 = `h1`;
    const Component3220 = `div`;
    const Component3221 = `h2`;
    const Component3222 = `p`;
    const Component3223 = `section`;
    const Component3224 = `h2`;
    const Component3225 = `span`;
    const Component3226 = `p`;
    const Component3227 = `li`;
    const Component3228 = `ul`;
    const Component3229 = `section`;
    const Component3230 = `aside`;
    return <Component3230 className={`demo-guide`} aria-label={`Demo 页面说明`}><Component3217 className={`demo-guide-kicker`}>{`打卡重构方案·杜佳豪`}</Component3217><Component3220 className={`demo-guide-header`}><Component3218>{i.scope || `当前页面`}</Component3218><Component3219>{i.name}</Component3219></Component3220><Component3223 className={`demo-guide-section`} aria-label={`功能介绍`}><Component3221>{`功能介绍`}</Component3221><Component3222 dangerouslySetInnerHTML={{
          __html: i.intro
        }} /></Component3223><Component3229 className={`demo-guide-section`} aria-label={`可点击区域说明`}><Component3224>{`可交互区域`}</Component3224><Component3228 className={`demo-guide-action-list`}>{i.areas.map(e => <Component3227 key={e.title}><Component3225>{e.title}</Component3225><Component3226 dangerouslySetInnerHTML={{
              __html: e.desc
            }} /></Component3227>)}</Component3228></Component3229></Component3230>;
  }
  function NX(e, t) {
    let [n, r] = (0, v.useState)(null);
    (0, v.useEffect)(() => {
      if (typeof window > `u` || e !== `/checkin-map`) {
        return;
      }
      let t = 0;
      let n = () => {
        t = 0;
        let e = FX();
        r(t => t === e ? t : e);
      };
      let i = () => {
        t ||= window.requestAnimationFrame(n);
      };
      let a = document.querySelector(`.phone-content`) || document.body;
      let o = new MutationObserver(i);
      o.observe(a, {
        attributes: true,
        attributeFilter: [`class`, `style`, `aria-selected`],
        childList: true,
        subtree: true
      });
      i();
      return () => {
        if (t) {
          window.cancelAnimationFrame(t);
        }
        o.disconnect();
      };
    }, [e, t]);
    return (0, v.useMemo)(() => e === `/checkin-map` && AX[n] || null, [e, n]);
  }
  function PX(e, t) {
    let [n, r] = (0, v.useState)(null);
    (0, v.useEffect)(() => {
      if (typeof window > `u`) {
        return;
      }
      let e = 0;
      let t = () => {
        e = 0;
        let t = LX();
        r(e => e === t ? e : t);
      };
      let n = () => {
        e ||= window.requestAnimationFrame(t);
      };
      let i = document.querySelector(`.phone-content`) || document.body;
      let a = new MutationObserver(n);
      a.observe(i, {
        attributes: true,
        attributeFilter: [`class`, `style`, `hidden`, `aria-hidden`],
        childList: true,
        subtree: true
      });
      n();
      window.addEventListener(`resize`, n);
      return () => {
        if (e) {
          window.cancelAnimationFrame(e);
        }
        a.disconnect();
        window.removeEventListener(`resize`, n);
      };
    }, [e, t]);
    return (0, v.useMemo)(() => kX.find(e => e.id === n)?.guide || null, [n]);
  }
  function FX() {
    let e = document.querySelector(`.phone-content .checkin-map-page`);
    if (!e) {
      return null;
    }
    for (let t of Object.keys(AX)) {
      if (e.classList.contains(`panel-${t}`)) {
        return t;
      }
    }
    let t = e.querySelector(`.fp-panel-tabs button.active`)?.textContent?.trim() || ``;
    if (t.includes(`城市`)) {
      return `city`;
    } else if (t.includes(`排行`)) {
      return `rank`;
    } else if (t.includes(`时光机`)) {
      return `year`;
    } else {
      t.includes(`足迹`);
      return `footprints`;
    }
  }
  function IX(e) {
    return DX.find(t => zX(t.pattern, e)) || jX;
  }
  function LX() {
    let e = document.querySelector(`.phone-content`) || document.body;
    for (let t of kX) {
      if (RX(e.querySelector(t.selector), e)) {
        return t.id;
      }
    }
    return null;
  }
  function RX(e, t) {
    if (!e || e.closest(`[hidden], [aria-hidden='true']`)) {
      return false;
    }
    let n = e;
    while (n && n !== t) {
      let e = window.getComputedStyle(n);
      if (e.display === `none` || e.visibility === `hidden`) {
        return false;
      }
      n = n.parentElement;
    }
    let r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function zX(e, t) {
    if (e === t) {
      return true;
    }
    if (!e.includes(`:`)) {
      return false;
    }
    let n = e.split(`/`).filter(Boolean);
    let r = t.split(`/`).filter(Boolean);
    if (n.length === r.length) {
      return n.every((e, t) => e.startsWith(`:`) || e === r[t]);
    } else {
      return false;
    }
  }
  function StatusBar({
    hidden: e = false,
    tone: t
  }) {
    let [n, r] = (0, v.useState)(HX());
    let i = tt();
    let a = t || VX(i.pathname);
    (0, v.useEffect)(() => {
      let e = setInterval(() => r(HX()), 1000);
      return () => clearInterval(e);
    }, []);
    if (e) {
      return null;
    } else {
      const Component3231 = `span`;
      const Component3232 = `rect`;
      const Component3233 = `rect`;
      const Component3234 = `rect`;
      const Component3235 = `rect`;
      const Component3236 = `svg`;
      const Component3237 = `path`;
      const Component3238 = `path`;
      const Component3239 = `path`;
      const Component3240 = `circle`;
      const Component3241 = `svg`;
      const Component3242 = `div`;
      const Component3243 = `div`;
      const Component3244 = `div`;
      const Component3245 = `div`;
      const Component3246 = `div`;
      const Component3247 = `div`;
      return <Component3247 className={`global-status-bar status-${a}`}><Component3231 className={`global-status-time`}>{n}</Component3231><Component3246 className={`global-status-icons`}><Component3236 width={`16`} height={`12`} viewBox={`0 0 16 12`} fill={`none`}><Component3232 x={`0`} y={`4`} width={`3`} height={`8`} rx={`1`} fill={`currentColor`} opacity={`0.4`} /><Component3233 x={`4.5`} y={`2.5`} width={`3`} height={`9.5`} rx={`1`} fill={`currentColor`} opacity={`0.6`} /><Component3234 x={`9`} y={`1`} width={`3`} height={`11`} rx={`1`} fill={`currentColor`} opacity={`0.8`} /><Component3235 x={`13.5`} y={`0`} width={`2.5`} height={`12`} rx={`1`} fill={`currentColor`} /></Component3236><Component3241 width={`16`} height={`12`} viewBox={`0 0 16 12`} fill={`currentColor`}><Component3237 d={`M8 2.5C10.5 2.5 12.7 3.6 14.2 5.3L15.5 4C13.7 2 11 0.8 8 0.8C5 0.8 2.3 2 0.5 4L1.8 5.3C3.3 3.6 5.5 2.5 8 2.5Z`} opacity={`0.4`} /><Component3238 d={`M8 5C9.8 5 11.4 5.8 12.5 7L13.8 5.7C12.4 4.2 10.3 3.3 8 3.3C5.7 3.3 3.6 4.2 2.2 5.7L3.5 7C4.6 5.8 6.2 5 8 5Z`} opacity={`0.7`} /><Component3239 d={`M8 7.5C9.1 7.5 10.1 8 10.8 8.8L12.1 7.5C11 6.4 9.6 5.8 8 5.8C6.4 5.8 5 6.4 3.9 7.5L5.2 8.8C5.9 8 6.9 7.5 8 7.5Z`} /><Component3240 cx={`8`} cy={`11`} r={`1.2`} /></Component3241><Component3245 className={`global-battery`}><Component3243 className={`global-battery-body`}><Component3242 className={`global-battery-fill`} /></Component3243><Component3244 className={`global-battery-tip`} /></Component3245></Component3246></Component3247>;
    }
  }
  function VX(e) {
    if (e.startsWith(`/poi/`) || e === `/lbs-success-v2` || e === `/note-publish`) {
      return `light`;
    } else {
      return `dark`;
    }
  }
  function HX() {
    let e = new Date();
    return `${String(e.getHours()).padStart(2, `0`)}:${String(e.getMinutes()).padStart(2, `0`)}`;
  }
  var UX = new Set([`/`, `/my`]);
  var WX = {
    tabPlus: `tab-plus`,
    other: `other`
  };

  APP.AX = AX;
  APP.StatusBar = StatusBar;
  APP.DX = DX;
  APP.EX = EX;
  APP.FX = FX;
  APP.HX = HX;
  APP.IX = IX;
  APP.LX = LX;
  APP.SurfaceLayer = SurfaceLayer;
  APP.NX = NX;
  APP.OX = OX;
  APP.PX = PX;
  APP.RX = RX;
  APP.InitPage = InitPage;
  APP.UX = UX;
  APP.VX = VX;
  APP.WX = WX;
  APP.jX = jX;
  APP.kX = kX;
  APP.zX = zX;
}
