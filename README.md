# Dianping Check-in Demo

大众点评打卡 Demo — 反解、模块化拆分、页面提取与 TypeScript 类型已完成。

## 开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
npm run preview
```

## 目录结构

```
src/
  pages/                      # 独立页面模块（.tsx）
    HomePage.tsx
    MinePage.tsx
    MyCheckinsPage.tsx        # 我的打卡（内含 LifeInsightSheet 等子组件）
    AppShell.tsx              # 路由表
    ...
  components/layout/
    LayoutNav.tsx             # 底部导航 + 发布器
  modules/chunks/             # 数据 / ECharts / 图表配置等共享块
  modules/index.js            # 按序注册全部模块
  runtime/vendor-shim.js        # React / Router 适配
  types/
    index.ts                  # 业务类型
    legacy-app.ts             # 全局 APP 命名空间类型
  legacy/runtime.jsx          # 反解源（重新拆分用）
  app/mount.jsx               # 应用挂载
public/                       # 静态资源
scripts/
  split-chunks.mjs            # 拆分为 14 个 chunk
  extract-pages.mjs           # 提取 pages + 重命名
  rename-map.json             # 组件重命名映射
```

## 页面与组件命名对照

| 旧名 | 新名 |
|------|------|
| `_Component144` | `AppShell` |
| `_Component137` | `MyCheckinsPage` |
| `_Component138` | `CheckinMapPage` |
| `Er` | `HomePage` |
| `$f` | `MinePage` |
| `_Component9` | `BottomNav` |
| `_Component76` | `LifeInsightSheet` |
| … | 见 `scripts/rename-map.json` |

## 二次创作

- **改页面**：`src/pages/XxxPage.tsx`
- **改路由**：`src/pages/AppShell.tsx`
- **改数据**：`src/modules/chunks/01-data-emotions.jsx`
- **类型参考**：`src/types/legacy-app.ts`

## 重新生成

```bash
npm run split:modules    # 从 runtime.jsx 拆 chunk
npm run extract:pages    # 提取 pages + 重命名
```
