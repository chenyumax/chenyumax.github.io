# CKK Git 文档站

VS Code 扩展 **CKK Git** 2.0.1 的独立说明网站，使用 Vue 3 + TypeScript + Vite 构建，部署在 GitHub Pages。

站点只保留插件文档内容：能力流程、快速开始、冲突恢复、责任注释、贡献分析、可选提交说明、数据隐私、设置与快捷键、常见问题。

## 页面与入口

| 地址 | 内容 |
| --- | --- |
| `#/` | CKK Git 说明文档首页，包含能力流程、安装步骤和全部文档章节 |
| `#/ckk-git` | 重定向到首页，兼容旧链接 |
| 其他路径 | 重定向到首页 |

## 目录结构

```text
public/
  ckk-git/                插件图标与 7 张界面截图
src/
  views/PluginDocsView.vue 文档页主体：首屏、流程、安装、能力展示、隐私、设置、FAQ
  components/plugin/      流程切换、图文展示、设置速查、问答
  components/CodeBlock.vue 代码高亮与复制
  content/plugin.ts       文档文案、设置、快捷键、隐私与常见问题
  content/themes.ts       12 套全站配色
  router/index.ts         单页路由与标题、描述
  styles/                 设计令牌与全局样式
  App.vue                 站点外壳、主题切换与页脚
```

## 内容维护

- 修改功能文案、安装步骤、设置表、快捷键、隐私说明或 FAQ：编辑 `src/content/plugin.ts`。
- 修改能力流程的自动播放与切换交互：编辑 `src/components/plugin/PluginWorkflow.vue`。
- 修改图文展示布局：编辑 `src/components/plugin/PluginShowcase.vue`。
- 修改设置与快捷键表格：编辑 `src/components/plugin/PluginReference.vue`。
- 修改问答折叠列表：编辑 `src/components/plugin/PluginFaq.vue`。
- 替换界面配图：直接覆盖 `public/ckk-git/` 下的同名 PNG，或同步修改 `src/content/plugin.ts` 中的 `image` 字段。

配图为使用插件真实页面与样式、在 VS Code Dark+ 配色下渲染的界面截图，使用示例数据，不包含真实仓库数据。

## 本地命令

需要 Node.js 22.12+ 和 npm 10+。

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## 部署

GitHub Actions 的 `Deploy static content to Pages` 工作流会在推送到 `main` 后上传仓库根目录的静态站点文件。`vite.config.ts` 默认使用根路径 `/`，构建产物输出到 `dist/`；发布时将 `dist/` 下的 `index.html`、`assets/`、`ckk-git/`、`favicon.svg` 和 `README.md` 推送到仓库根目录即可。

站点预期地址：`https://chenyumax.github.io/`。
