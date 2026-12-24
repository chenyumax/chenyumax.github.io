# 陈宇的小宇宙

前端开发工程师的个人网站，后端内容沿 Java / Spring Boot 主线积累。首页介绍个人方向，前端和后端案例库负责按技术查找用法、查看实现。

## 页面入口

| 页面 | 地址 | 能力 |
| --- | --- | --- |
| 首页 | `#/` | 个人介绍、学习路线、前端 / 后端案例入口、CKK Git 插件入口 |
| CKK Git 插件文档 | `#/ckk-git` | 能力流程、快速开始、冲突恢复、责任注释、贡献分析、设置与常见问题 |
| 前端案例库 | `#/cases/frontend` | 搜索、技术依赖下拉、分页、交互案例入口 |
| 后端案例库 | `#/cases/backend` | Java / Spring Boot 案例、搜索与技术筛选 |
| 案例详情 | `#/cases/模块/案例标识` | 演示或接口说明、源码、使用或运行步骤 |

使用 Vue Router 哈希路由，兼容 GitHub Pages 的项目目录。全站主题仍在 `App.vue` 中写入文档根节点，不随页面跳转重置。

本轮优先完善前端案例库，后端保留已有 Spring Boot 示例，暂不新增后端内容。

## 前端案例（9 个）

源码位于 `src/examples/frontend/`，所有案例均提供演示、源码与使用说明。

| 案例 | 重点 |
| --- | --- |
| Day.js 日期格式化 | 格式预设、中文显示、严格解析 |
| Day.js 日期区间 | 边界包含规则、日期差值 |
| Day.js 时区转换 | UTC、IANA 时区、夏令时 |
| ECharts 折线图 | 数据更新、尺寸适配与实例清理 |
| Lodash 防抖与节流 | 执行时机、flush、cancel、卸载清理 |
| Axios 请求控制 | 取消、超时、错误与竞态隔离 |
| Zod 表单校验 | Schema、类型转换、字段错误映射 |
| VueUse 本地设置 | useStorage、偏好持久化与存储边界 |
| CSS Grid 自适应卡片 | auto-fit、minmax、容器宽度与换列 |

后端示例仍位于 `examples/backend/spring-boot-validation/`，本轮未扩展。

演示日期、图表和布局数据均明确标注为教学数据。Axios 案例使用本地适配器，不发出真实网络请求；Java 页面提供文档响应，不运行在线服务。

## CKK Git 插件文档

`#/ckk-git` 是 VS Code 扩展 CKK Git 2.0.1 的独立说明页，与案例库共享全站主题和版心。

- 页面由 `src/views/PluginDocsView.vue` 组合，`src/content/plugin.ts` 维护功能流程、安装步骤、冲突流程、设置、快捷键、隐私说明与常见问题。
- `src/components/plugin/PluginWorkflow.vue` 提供可点击、可自动播放并在悬停或聚焦时暂停的能力流程切换；减少动态效果时不自动播放。
- `PluginShowcase.vue` 负责图文交错的能力展示，`PluginReference.vue` 汇总设置项与快捷键，`PluginFaq.vue` 使用原生 `details` 折叠问答。
- `public/ckk-git/*.svg` 为根据插件真实能力绘制的界面示意插图，`icon.png` 来自插件资源；页面不包含真实仓库数据。
- 首页在案例入口下方增加 CKK Git 入口卡片，顶部导航增加文档入口；路由、标题与描述在 `src/router/index.ts` 维护。

## 查询与浏览

- 搜索匹配标题、摘要、标签、技术名称与别名，忽略大小写。
- 技术下拉内可以继续输入关键词，选项只来自当前模块的已发布案例。
- 搜索与技术条件共同生效；一个案例关联多个依赖，选中任意一个都能检索到。
- 结果按更新时间倒序展示。
- 列表每页 PC 10 条，640px 及以下 8 条。
- URL 保存 `q`、`tech`、`page`；进入详情与返回列表时保留条件。改变搜索或技术条件会回到第一页。
- 详情页签使用 `tab` 参数，可用键盘左右方向键、Home、End 切换。
- 前端演示第一次打开时加载依赖，切换源码 / 说明页签时保留演示状态；离开案例时释放组件与图表资源。
- 源码来自实际文件的 `?raw` 导入，支持文件选择、语法高亮与复制，不另外维护演示代码副本。
- 卡片提供独立的「演示 / 源码 / 用法说明」入口，可直接打开对应页签。
- 代码高亮独立异步加载；着色失败时显示安全转义的纯文本，不再阻断详情路由。
- 案例页使用紧凑导航，将返回、标题和模块切换放在同一区域，减少顶部重复占位。

## 内容维护

| 文件 | 用途 |
| --- | --- |
| `src/content/site.ts` | 个人介绍、首页文案与学习路线 |
| `src/content/cases/catalog.ts` | 模块入口、后端元信息、统一案例索引 |
| `src/content/cases/frontend.ts` | 前端案例元信息与依赖版本 |
| `src/content/cases/technologies.ts` | 技术名称、别名与官方文档 |
| `src/content/cases/types.ts` | 元信息、源文件、使用说明和接口示例类型 |
| `src/content/cases/loaders.ts` | 案例详情的懒加载注册 |
| `src/content/cases/details/*.ts` | 使用说明、运行步骤、原始源码引用、请求响应示例 |
| `src/components/cases/DemoHost.vue` | 前端演示组件的懒加载注册 |
| `src/content/themes.ts` | 12 套全站配色 |

### 新增前端案例

1. 在 `src/examples/frontend/` 添加一个独立的 Vue 演示组件。
2. 在 `technologies.ts` 添加需要的新技术及别名。
3. 在 `frontend.ts` 添加元信息，填写标题、摘要、依赖版本、标签和实际更新时间。先用 `status: 'draft'` 可隐藏未完成内容。
4. 交互案例使用 `mode: 'interactive'`，在 `types.ts` 的 `DemoId` 和 `DemoHost.vue` 注册演示。
5. 在 `details/` 添加说明，使用 `?raw` 导入真实组件作为 `sources`，不要复制一份容易过期的代码字符串。
6. 在 `loaders.ts` 注册详情，完成后再将状态改为 `published`。
7. 若使用共享样式或辅助模块，详情的 `sources` 也应提供对应文件；新增案例的通用演示样式位于 `src/examples/frontend/example.css`。
8. 新增需要预构建的依赖时，同步维护 `vite.config.ts` 的 `optimizeDeps.include`。修改配置前应停止开发服务，之后手动启动，避免运行中的旧缓存干扰验证。

### 新增后端案例

1. 把本地项目放入 `examples/backend/`，明确 JDK、构建工具和依赖版本。
2. 在案例目录中以 `scope: 'backend'`、`mode: 'local'` 维护元信息。
3. 在详情模块提供 `api`、`guide`、`sources`；源码路径以对应示例项目为根。
4. 标清哪些内容是文档响应、哪些可以本地运行，不加入尚未部署的在线接口按钮。

草稿隐藏只是展示控制，不是隐私保护。不要把密钥或敏感内容放入会被前端导入的文件。

## 运行 Java 示例

要求 JDK 17+、Maven 3.6.3+；Spring Boot 固定为 3.5.7。完整说明位于 `examples/backend/spring-boot-validation/README.md`。

```bash
cd examples/backend/spring-boot-validation
mvn spring-boot:run
```

另开终端进入同一目录，Windows PowerShell 手动调用：

```powershell
curl.exe --request POST "http://localhost:8080/api/profiles/preview" --header "Content-Type: application/json" --data-binary "@request.json"
```

- 默认端口 8080，示例不保存数据、不创建账号，也不需要数据库。
- 成功返回 HTTP 200；字段校验和请求体解析错误返回 HTTP 400。
- 其他错误保持 Spring Boot 默认行为，不声称覆盖生产系统全部异常。
- 本次未执行 Maven 编译、启动或功能测试。

## 主题、布局与动效

- 12 套背景，包含 7 套浅色与 5 套深色，选择保存在当前浏览器。
- 主题覆盖首页、案例列表、详情、弹层、代码块和 ECharts 演示，不在子页面恢复旧配色。
- 全站复用左右对称的版心；案例列表在窄容器切换单列，搜索区与下拉适配手机。
- 长代码与表格在各自容器内滚动，不撑开整个页面。
- 首页继续使用轻量滚动入场；案例阅读区不设置持续漂浮或自动轮播。
- 支持系统减少动态效果设置；ECharts 动画也跟随该设置。

移动端指浏览器与 App 内嵌 H5，不是原生 App。本轮经授权查看了浏览器截图，没有新增站点图片资源。

## 技术与依赖

Vue 3 + TypeScript、Vite、Vue Router 4、Day.js、ECharts、Lodash ES、Axios、Zod、VueUse、highlight.js 与 `@lucide/vue`。

- 首页只引用案例元信息，不直接导入 Day.js / ECharts 演示。
- 案例页面、说明与演示按路由和需要分别懒加载。
- ECharts 使用模块化注册与 CanvasRenderer。
- 代码高亮按需加载 `highlight.js/lib/common`，避免多个独立语言入口在开发期连续触发预构建。高亮加载失败时仍能查看和复制源码。
- 展示 HTML 由高亮器转义生成；纯文本回退同样进行 HTML 转义，不执行展示源码。
- 说明采用结构化数据，没有重新引入 Markdown 渲染依赖。

```text
src/
  router/
  views/                  首页、CKK Git 插件文档、案例列表、案例详情、未找到页面
  components/cases/       筛选、卡片、代码、说明、演示加载
  components/plugin/      插件文档的流程切换、图文展示、设置速查与问答
  content/cases/          目录、技术字典、详情与加载注册
  examples/frontend/     可交互 Vue 示例
  utils/                  查询参数与代码高亮
examples/backend/        独立 Java 项目
```

## 本地命令与本轮检查边界

需要 Node.js 22.12+ 和 npm 10+。

```bash
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

本轮经授权，在用户手动重建开发缓存并启动已有服务后进行了 Chrome 验证：9 个案例的演示、源码和用法入口；日期边界和夏令时转换；防抖节流；请求取消、超时与旧响应隔离；表单校验、本地设置持久化；搜索筛选、返回恢复以及手机 8＋1 分页。另验证了高亮依赖加载失败时的纯文本回退。

修改文件类型检查与静态引用核对一并完成。未执行生产构建或 Java 编译，助手没有启动或重启服务。临时浏览器工具、截图和测试脚本在验证通过后清理。

### 开发期 504 / Outdated Optimize Dep

本次发现旧开发服务持有过期依赖清单，导致高亮及 Day.js 请求返回 504。处理方式是先由用户停止服务，再清理 `node_modules/.vite`，随后由用户手动启动：

```bash
node node_modules/vite/bin/vite.js --force --port 5173 --strictPort
```

不要在服务仍运行时随意删除依赖缓存；仅刷新浏览器不能修复服务端预构建失败。`optimizeDeps.include` 已明确列出当前懒加载案例的依赖，减少首次进入详情时的依赖发现与缓存失效。

## 部署

现有 GitHub Actions 与生产打包配置保留，仅补充开发期依赖预优化。Pages 地址通过 `VITE_BASE_PATH` 适配；构建保留 `dist/.git`，不要手动删除整个 `dist`。

当前预期地址：`https://chen-yu88.github.io/chenyu.github.io/#/`，最终以 GitHub Pages 设置为准。根目录 README 会输出到构建目录。

本轮没有更新 `dist` 构建产物。
