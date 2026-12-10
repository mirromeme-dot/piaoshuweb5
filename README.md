# piaoshu_v3 · 飄叔主权协议桌面

一个「Win9x 桌面」风格的个人作品集：纯原生 HTML/CSS/JS，零框架、零构建、无后端。双击即开，一个窗口对应一个协议模块。

线上地址：<https://driftwalker.xyz/>

## 本地运行

- 最简单：直接双击 `index.html`（`file://` 协议即可运行，数据层用 `.js` 而非 `.json` 正是为此）。
- 需要模拟线上环境时：

```bash
python -m http.server 8000
# 打开 http://localhost:8000
```

## 目录结构

| 路径 | 作用 |
| --- | --- |
| `index.html` | 唯一页面：桌面骨架、窗口模板、全部静态文案挂载点 |
| `css/` | `reset` / `variables` / `win9x` / `desktop` / `windows` / `responsive` 分层样式 |
| `js/` | `app` 启动、`i18n` 双语、`utils` 工具、`windows` 窗口管理、`works` 渲染、`taskbar`、`ticker` |
| `data/` | 内容层：`works.js` 作品、`books.js` 作品专栏目录、`timeline.js` 履历、`now.js` 状态快照 |
| `assets/` | `fonts/` 本地 woff2、`works/` 作品封面 SVG、favicon、og 图 |
| `tools/` | `check.py` 一条命令跑完的静态自检 |
| `docs/` | 内部文档（改进计划等），不参与线上渲染 |

## 内容维护

所有内容都在 `data/` 与 `js/i18n.js`，改完刷新即可，无需编译。

### 新增 / 修改一条作品

编辑 `data/works.js` 的 `works` 数组，一条记录字段如下：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 唯一标识，同时用于详情深链，勿重复 |
| `index` | string | 展示序号（如 `"09"`），勿重复 |
| `cat` | string | 必须是 `categories` 里已有的 `id`（如 `protocol`） |
| `title` | `{zh,en}` | 作品标题，双语必填 |
| `role` | `{zh,en}` | 承担角色 |
| `client` | `{zh,en}` | 委托方 / 项目归属 |
| `duration` | `{zh,en}` | 周期 |
| `summary` | `{zh,en}` | 摘要正文 |
| `highlight` | `{zh,en}` | 一句话金句 |
| `tags` | string[] | 标签数组 |
| `cover` | string | 封面相对路径，文件必须真实存在（如 `assets/works/xxx.svg`） |

新增分类则在 `categories` 中补 `{id,label:{zh,en}}`；`cat` 引用不存在的分类会被自检拦下。

### 履历与状态

- `data/timeline.js`：`columns` 定义表格列，`rows` 为履历行，双语字段同作品规则。
- `data/now.js`：手写的状态快照（在线状态、地点、档期等），未接任何自动化 API。

### 文案（双语）

- 文案集中在 `js/i18n.js` 的 `dict.zh` 与 `dict.en` 两个块，键名必须完全对称。
- HTML 中用 `data-i18n="key"` 写文本、`data-i18n-attr="title"` 写属性、`data-i18n-html="key"` 写含标签的段落。
- 只改中文会让英文回退到中文，务必两边同步；`dict.en` 里出现中文会被自检判为失败。

## 发布

- 托管在 GitHub Pages，`main` 分支根目录发布，自定义域名 `driftwalker.xyz`（CNAME）。
- 本机 `git clone` / `git push` 直连 GitHub 会 502（代理隧道失败）。改用 `gh api` 的 Git Data API 提交：
  依次创建 blob → tree → commit → 更新 ref。
- 关键坑：创建 blob 时必须传 `{"content": <base64>, "encoding": "base64"}`。
  漏掉 `encoding` 会把 base64 字符串当成正文写进去，线上文件变乱码（踩过一次）。
- apex 域名（裸域 `driftwalker.xyz`）需要同时配置 A 与 AAAA 记录，GitHub Pages 现在对 IPv6 有强制要求；仅 A 记录会 404。
  - A：`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
  - AAAA：`2606:50c0:8000::153`、`2606:50c0:8001::153`、`2606:50c0:8002::153`、`2606:50c0:8003::153`

## 验收

一条命令：

```bash
python tools/check.py
```

覆盖 9 项：JS 语法、i18n 键对称、英文词典无中文、断点一致、版本号一致、本地资源存在、作品数据完整性、作品专栏目录、字体魔数。全部 `[PASS]` 退出码 0，有 `[FAIL]` 退出码 1。

人工清单：

- 中英切换后无残留中文 / 无漏译。
- 500 / 768 / 1024 / 1440 四档宽度均无横向滚动。
- 直接访问 `#works` 等深链能定位到对应窗口。
- 断网（或屏蔽 Google Fonts）时本地字体生效，排版不塌。

## 设计边界

- 零构建：不引入打包器、不装依赖，浏览器直接跑源码。
- 深链只用 hash，不需要服务端路由。
- 只读展示，无后端、无写入、无登录。
- 不做明暗主题切换。
- 不接链上实时数据，所有「状态」均为人工维护。
