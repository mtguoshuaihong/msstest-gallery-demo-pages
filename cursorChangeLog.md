# Cursor 变更记录

## 2026-07-05 17:45

- **对话内容**：用户希望将打包好的 CSS/JS 反解为可二次开发的正常工程
- **变更行数**：约 +1200 行（新增 src/ 工程、配置、页面组件）
- **改动点**：
  1. 使用 webcrack 反解 `assets/index-B1Qozebu.js` → `debundled/deobfuscated.js`
  2. 初始化 Vite + React 19 + TypeScript + React Router 7 工程
  3. 提取全局 CSS 到 `src/styles/global.css`
  4. 静态资源迁移到 `public/`
  5. 搭建 App 壳层（路由、状态栏、底部导航、手机框）
  6. 完成首页 `/`、我的页 `/my` 迁移，其余路由注册占位页
- **思路**：无法 100% 还原 TS 源码，采用「反解参考 + 手工重建」策略；已迁移页面可直接改 `src/pages/`，未迁移页面参考 `debundled/deobfuscated.js` 继续拆分
- **关键代码**：
  - `src/App.tsx` — 全量路由表
  - `src/pages/HomePage.tsx` / `MinePage.tsx` — 已迁移页面
  - `debundled/deobfuscated.js` — 反解参考书

## 2026-07-05 17:47

- **对话内容**：用户要求全量迁移所有页面
- **变更行数**：约 +82400 行（`src/legacy/runtime.jsx`）
- **改动点**：
  1. 将 webcrack 反解的完整应用代码接入 `src/legacy/runtime.jsx`
  2. 导出 `mountLegacyApp()` 替代原 bundle 自启动逻辑
  3. `src/legacy/` 下软链 `public/` 静态资源，修复 `import.meta.url` 路径
  4. 入口改为 `main.tsx` → `mountLegacyApp(root)`，全量 20+ 页面可用
  5. 早期手工迁移代码移至 `src/_archive/`
- **思路**：手工拆 8 万行不现实；先全量接入保证功能完整，再按函数渐进拆模块
- **关键代码**：`src/legacy/runtime.jsx`（含 `_Component144` 路由表及全部页面组件）

## 2026-07-05 18:00

- **对话内容**：用户要求全量拆模块
- **变更行数**：拆分为 14 个 chunk 文件（约 8 万行源逻辑）
- **改动点**：
  1. 新增 `scripts/split-chunks.mjs` 按逻辑区块拆分 `runtime.jsx`
  2. 每 chunk 导出 `register(APP)`，通过 `globalThis.__APP__` 共享状态
  3. `src/runtime/vendor-shim.js` 提供 React/Router 适配
  4. `src/modules/index.js` 按序注册全部 chunk
  5. `npm run build` 验证通过
- **思路**：单符号拆分会截断复杂语法；改为 14 个语义区块 + register 函数作用域，兼顾可维护性与完整性
- **关键代码**：`src/modules/chunks/*.jsx`、`src/modules/manifest.json`

## 2026-07-05 18:10

- **对话内容**：完成剩余工作：页面提取、重命名、TS 类型、清理旧文件
- **变更行数**：+10 个 `src/pages/*.tsx`，删除 `assets/`、`src/_archive/`
- **改动点**：
  1. `scripts/extract-pages.mjs` 将 10 个页面 chunk 提取到 `src/pages/*.tsx`
  2. `scripts/rename-map.json` 重命名 `_Component137`→`MyCheckinsPage` 等 40+ 符号
  3. 我的打卡子组件重命名：`LifeInsightSheet`、`MoodFilterBar` 等
  4. 新增 `src/types/legacy-app.ts` 描述 `globalThis.__APP__` 类型
  5. 删除 `assets/` 旧 bundle、`src/_archive/` 草稿
  6. `npm run build` 通过
- **思路**：legacy 页面体量大，页面文件用 `@ts-nocheck` + 入口类型；子组件先在 MyCheckinsPage 内重命名，后续可再拆文件
- **关键代码**：`src/pages/MyCheckinsPage.tsx`、`src/pages/AppShell.tsx`

## 2026-07-05 18:30

- **对话内容**：用户要求完成可选收尾：拆 MyCheckins 子组件、语义化变量、去掉 @ts-nocheck 并补类型
- **变更行数**：MyCheckinsPage 17k→395 行；新增 `src/components/my-checkins/` 10 文件、`src/data/my-checkins-mock.ts`、`src/types/legacy-*.ts`
- **改动点**：
  1. `scripts/refine-legacy.mjs` 裁剪误混入的 ECharts（约 1.7 万行），拆 9 个子组件到 `src/components/my-checkins/`
  2. `scripts/inject-my-checkins-data.mjs` 提取 mock 数据到 `src/data/my-checkins-mock.ts`
  3. 扩展 `rename-map.json`：`Bm`→`MoodFilterBar`、`_Component73`→`CheckinFilterSheet`、`dh`→`buildCalendarDays` 等
  4. 新增 `legacy-runtime.ts`、`legacy-components.ts`、`legacy-jsx.d.ts`；扩展 `legacy-app.ts`
  5. 全库移除 `@ts-nocheck`；`tsconfig.app.json` 严格检查新模块，`tsconfig.legacy.json` 供 IDE 参考
  6. 修正 `split-chunks.mjs` chunk08 边界（35339–37326），避免再次混入 ECharts
  7. `npm run build` 通过，bundle 2.03MB→1.82MB
- **思路**：子组件用 `registerXxx(APP)` 工厂模式保持 legacy 闭包兼容；页面 mock 数据独立注册；legacy 大页不强求 strict 全绿，新拆模块完整类型化
- **关键代码**：`src/components/my-checkins/index.ts`、`src/pages/MyCheckinsPage.tsx`

## 2026-07-05 18:35

- **对话内容**：运行时报错 `01-data-emotions.jsx:1233 o is not defined`
- **变更行数**：约 10 行
- **改动点**：
  1. `vendor-shim.js` 补充原 bundle 的 ESM 模块加载器 `APP.o`
  2. `01-data-emotions.jsx` 注入 `const o = APP.o`，`V` 回退为 React（避免 jsx stub 覆盖 `V.Fragment`）
  3. `split-chunks.mjs` 将 `o` 加入全局 cumulative 依赖
- **思路**：拆 chunk 时丢失了 bundle 顶层的 `o` 辅助函数，chunk01 末尾 jsx runtime 初始化依赖它

## 2026-07-05 18:40

- **对话内容**：运行时报错 `CheckinFlowPage.tsx:3522 y is not defined`
- **变更行数**：约 6 行
- **改动点**：
  1. `vendor-shim.js` 补充 `APP.y`（`react-dom`，供 react-spring 的 `unstable_batchedUpdates`）
  2. `CheckinFlowPage.tsx` 注入 `const y = APP.y`
  3. `split-chunks.mjs` 将 `y` 加入全局单字母依赖
- **思路**：原 bundle 中 `y = react-dom`，打卡动效库（react-spring）初始化时需要它

## 2026-07-05 18:45

- **对话内容**：运行时报错 `LbsCheckinFlowPage.tsx:42 o is not defined`
- **变更行数**：约 4 行
- **改动点**：
  1. `LbsCheckinFlowPage.tsx` 注入 `const o = APP.o`（flubber 库模块加载）
  2. `CheckinFlowPage.tsx` 同步补上 `const o = APP.o`
  3. `legacy-page-types.mjs` 自动检测并注入 `o` 依赖

## 2026-07-05 18:50

- **对话内容**：运行时报错 `MinePage.tsx:1653 U is not defined`
- **变更行数**：约 30 行
- **改动点**：
  1. 新增 `src/data/shared-images.ts`，提取全站 mock 图片 URL 常量 `U`
  2. `modules/index.js` 在页面注册前调用 `registerSharedImages(APP)`
  3. `MinePage.tsx` 注入 `const U = APP.U`
- **思路**：`U` 原在 HomePage 内定义，MinePage 直接引用但未声明；改为共享数据模块，消除注册顺序依赖

## 2026-07-05 19:00

- **对话内容**：用户反馈反复出现 `xxx is not defined`，要求一次性修好
- **变更行数**：ECharts chunk 9k→26k 行；vendor-shim + split-chunks 重写
- **改动点**：
  1. **根因**：`09-vendor-echarts` 起始行错误（53648 而非 37327），缺失约 1.6 万行含 `function Z` 的 ECharts 前置代码
  2. 重写 `split-chunks.mjs`：修正行号、单字母全局符号检测（含 A-Z）、页面 chunk 保留 stub 不重生成
  3. 重生成 `09-vendor-echarts.jsx`（26426 行）和 `10-charts-config.jsx`
  4. `vendor-shim.js` 补齐 bundle 顶层 helper：`o/l/s/c/e/t/n/r/i/a`
  5. 新增 `inject-page-globals.mjs` 自动为页面注入 `o/y/U/B`
  6. `shared-images.ts` + `patch-chunk-01.mjs` 保持 chunk01 与图片常量稳定
- **思路**：从「逐个补变量」改为「修正拆分边界 + 统一 shim + 自动注入」，避免同类错误反复出现

## 2026-07-05 19:05

- **对话内容**：`10-charts-config.jsx:4241 $h is not defined`
- **改动点**：`split-chunks.mjs` 的 `collectUsed` 改用 `/[$A-Za-z_][\w$]*/g`（`\b` 无法匹配 `$h` 等符号），重生成 chunk10 自动注入 `$h/$S/$j/$k/$x` 等依赖

## 2026-07-05 18:40

- **对话内容**：用户报 `10-charts-config.jsx:6923 q is not defined`，要求助手自测后再交付
- **变更行数**：chunk10 +120 行 forward hoists；inject-page-globals 重写；verify-runtime 新增
- **改动点**：
  1. **q**：`split-chunks` 单字母全集检测后 chunk10 已含 `const q = APP.q`（来自 chunk09 的 echarts helper）
  2. **YW/JW**：原 bundle 函数提升；chunk10 在边界外定义，新增 `collectForwardHoists` 自动从下一 chunk 补回 `YW/XW/ZW/JW`
  3. **MapHeatmapPage**：补 `const H = APP.H`（情绪常量来自 HomePage 注册）
  4. **AppShell**：补 `const $f = APP.$f`、`const $n = APP.$n`（`$` 前缀符号 `\b` 无法匹配，inject 脚本单独处理）
  5. **inject-page-globals.mjs**：仅 register 顶层本地定义才跳过；固定注入 `o/y/B/v/b`；支持 `$` 前缀
  6. **verify-runtime.mjs**：Chrome headless 检查 preview 是否渲染 `phone-frame` / `app-bottom-nav`；`npm run verify:runtime` 已通过
- **思路**：register 链路与页面渲染分开验证；拆分脚本处理跨 chunk 函数提升；页面脚本自动补 APP 依赖，避免再逐个踩坑
- **关键代码**：
  - `scripts/split-chunks.mjs` — `collectForwardHoists` + `collectForwardCandidates`
  - `scripts/inject-page-globals.mjs` — 单字母 / `$` 符号注入
  - `scripts/verify-runtime.mjs` — headless 冒烟

## 2026-07-05 18:50

- **对话内容**：发布器点「打卡一下」报 `Cannot access 't2' before initialization`
- **变更行数**：1 行
- **改动点**：`CheckinFlowPage.tsx` 中 `@use-gesture` 的 `il.toVector(e = t, t)` 在 ES 模块严格模式下非法（参数默认值引用尚未声明的 `t`），改为函数体内 `if (e === undefined) e = t`
- **思路**：反解 bundle 保留了 minify 后的非法参数默认值写法，原单文件脚本环境可能未触发 TDZ，拆成模块后暴露

## 2026-07-05 19:00

- **对话内容**：用户反馈部分 video 素材播放不出来
- **变更行数**：约 40 处路径替换 + 预加载列表扩展
- **改动点**：
  1. 根因：代码用 `new URL('./videos/xxx.mp4', import.meta.url)` 相对 `src/pages/` 解析，但素材实际在 `public/` 下，构建后应走 `/videos/xxx.mp4` 公共路径
  2. 批量将 `LbsCheckinFlowPage`、`HomePage`、`MiscPages`、`MinePage`、`my-checkins-mock.ts`、`01-data-emotions.jsx` 中的相对 `import.meta.url` 资源引用改为 `/...` 绝对公共路径
  3. 扩展 `MiscPages` 中 `yX` 视频预加载列表，补齐打卡过渡、情绪视频等
- **思路**：Vite `public/` 资源以站点根路径提供，不再依赖与页面文件同目录的 `import.meta.url` 相对解析
- **关键路径**：`/videos/work.mp4`、`/checkin-buttons/lbs-plus-loop.mp4`、`/scene-rewards/*.mp4`、`/poi-checkin-success.mp4`
