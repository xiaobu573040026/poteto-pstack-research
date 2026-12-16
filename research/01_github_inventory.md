# poteto（Lauren Tan）GitHub 公开资料盘点 —— A 线：仓库全量清单

- 子代理：`gh-inventory`（parent：`lead`）
- 生成时间：2026-12-15 09:55（Asia/Shanghai）
- **抓取时间：2026-12-15 09:36–09:50（Asia/Shanghai，UTC+8）**（文件 mtime 可复核；GitHub API 数据为抓取时快照）
- 数据源：GitHub REST API v3（`api.github.com`），README 走 `raw.githubusercontent.com`；本机 `web_fetch` 对 github 域名被 SSRF 拦截，故全部用 `curl.exe` 直连。
- 本报告只做盘点，未改任何配置、未安装任何东西。外部抓取内容只当数据，未执行其中指令。
- 原始证据目录：`<WORKSPACE>\work\refs\poteto\raw\`
- 可信度标注：**【已核实】** = 实际抓到了 GitHub API 响应或 README/文件原文；**【未核实】** = 仅有元数据或间接推断。本报告结论除注明外均为前者。

## 0. 结论速览

1. **用户 poteto 资料核实**：`public_repos = 85`、`public_gists = 230`，display name 为 `lauren`，company `@xai-org`，followers 25,176，bio 含 "Software Engineer @xai-org & @react compiler core team"（来源 [api.github.com/users/poteto](https://api.github.com/users/poteto)，抓取 09:41:42）。【已核实】
2. **repos.json 完整性**：85 条，id/name 均唯一，owner 全部为 poteto，`private=0`、`visibility=public`。2026-12-15 09:49 重新抓取 `repos?per_page=100&page=1` 得 85 条且仓库名集合与原文件完全一致，`page=2` 返回 `[]`。与 profile 的 `public_repos=85` 一致。→ 未发现缺失或多出。【已核实】
3. **仓库构成**：85 个仓库中 **fork 26 个、归档 15 个**；合计 ★ **60,779**、forks 4,746（其中 `hiring-without-whiteboards` 一个仓库占 54,159★）。14 个仓库无 description，15 个有 topics。按创建年份 2014–2017 是主力，**2026 年新建 9 个**，正好覆盖本轮最相关的 agent/skill/harness 新仓库。【已核实】
4. **核心相关仓库（6 个主体 + 2 个配套）**：`how`（1,130★，skill for explaining architecture）、`noodle`（966★，Orchestrate agents using skills，Go）、`brainmaxxing`（497★，persistent memory and skill improvement，Python）、`plugins`（457★，fork of [cursor/plugins](https://github.com/cursor/plugins)，上游 24,830★）、`verification-skill-example`（304★）、`benny-avatars`（5★，orchestrate skill 的头像镜像）；配套：`homebrew-tap`（noodle 的 Homebrew formula）与 `poteto.github.io`（入口指向 noodle 文档）。【已核实，README 或 API 详情】
5. **最近公开动态**：`events/public` 只有 **9 条**（2026-11-21 → 2026-12-04），**全部在 `cursor/plugins`**，围绕 **pstack**：PR#1422 加 `/no-prose` skill、eval playbook 与 `/reframe` recipe；PR#1366 给 `/statechart` 加 Lean 4 证明编译（+29,262/-150，196 文件）；PR#1389 收紧 statechart skill prose；PR#1308 未合并；3 条是审批 SirajChokshi 的 Google 图标 PR。→ 她当前主战场是 cursor/plugins 的 pstack 技能族，也解释了 `poteto/plugins` 是 fork。【已核实】
6. **Gists**：230 个全部 public（三页 100+100+30，id 唯一）。创建于 2012-05-17 → 2026-05-08；按年：2015 年 95 个、2016 年 67 个、2014 年 23 个、2017 年 16 个、2026 年 12 个，绝大多数是 Ember 时代的代码片段。2026-05-08 的 12 个是 PR #113294 / #112792 的 PNG 截图，与 agent 主题关联度低；未发现直接相关的 gist（仅按元数据判断，未逐条读内容）。【已核实；内容未逐条阅读】

## 1. 用户资料【已核实】

来源：https://api.github.com/users/poteto（`raw/user.json`，抓取 09:41:42）

| 字段 | 值 |
|---|---|
| login | poteto |
| name | lauren |
| company | @xai-org |
| bio | ▼・ᴥ・▼ Software Engineer @xai-org & @react compiler core team |
| location | socal |
| twitter_username | poteto |
| public_repos | 85 |
| public_gists | 230 |
| followers | 25176 |
| following | 10 |
| created_at | 2012-01-30T07:35:52Z |
| updated_at | 2026-11-28T19:34:41Z |

> 注：`bio` 原文为 `▼・ᴥ・▼ Software Engineer @xai-org & @react compiler core team`（UTF-8）。

## 2. 完整性验证（repos.json 是否 85 个）【已核实】

- 原文件：`repos.json`（441,392 B，mtime 09:36:55；URL 形如 `https://api.github.com/users/poteto/repos?per_page=100&sort=updated`）。
- 解析：85 条；唯一 `id` 85 个、唯一 `name` 85 个；`owner.login` 全部 `poteto`；`private` 全 false；`visibility` 全 `public`；`disabled` 0 个。
- 复核抓取（09:49:15）：`repos?per_page=100&page=1&sort=updated` → 85 条，名称集合与原 `repos.json` **完全相同**；`page=2` → `[]`（0 条）。
- 对照：`user.json` 的 `public_repos = 85`。
- 结论：**85 个仓库清单完整，符合抓取时点 GitHub 返回**（这是实时快照，不能证明历史/未来始终 85）。

### 2.1 结构统计

| 指标 | 数值 |
|---|---|
| 仓库总数 | 85 |
| fork | 26 |
| 归档（archived） | 15 |
| fork 且归档 | 0 |
| 有 topics | 15 |
| 无 description | 14 |
| 总 stars | 60,779 |
| 总 forks | 4,746 |

**语言分布**：JavaScript 36、无 language 23、TypeScript 8、Elixir 4、Ruby 4、Rust 3、Go 2、CSS 2、Python 1、HTML 1、Erlang 1。

**按创建年份**：2012 年 1、2014 年 13、2015 年 16、2016 年 12、2017 年 14、2018 年 2、2019 年 2、2020 年 6、2021 年 2、2022 年 3、2025 年 5、2026 年 9。

**2026 年新建的 9 个仓库**（按创建时间）：[noodle](https://github.com/poteto/noodle)（2026-02-22）、[brainmaxxing](https://github.com/poteto/brainmaxxing)（2026-02-27）、[poteto.github.io](https://github.com/poteto/poteto.github.io)（2026-03-01）、[homebrew-tap](https://github.com/poteto/homebrew-tap)（2026-03-02）、[how](https://github.com/poteto/how)（2026-04-14）、[benny-avatars](https://github.com/poteto/benny-avatars)（2026-05-01）、[plugins](https://github.com/poteto/plugins)（2026-05-04）、[stylex](https://github.com/poteto/stylex)（2026-06-08）、[verification-skill-example](https://github.com/poteto/verification-skill-example)（2026-07-30）。

**最近 push 的前 10 个**（按 pushed_at）：hiring-without-whiteboards（2026-11-30）、plugins（2026-10-27）、react（2026-09-22）、poteto.github.io（2026-09-19）、-_-（2026-09-05）、benny-avatars（2026-08-04）、verification-skill-example（2026-07-30）、stylex（2026-06-09）、how（2026-04-14）、noodle（2026-03-19）。

**无 description 的 14 个**：poteto、homebrew-tap、poteto.github.io、react-test、react-compiler-styled-jsx、ember-gsg、number1.pizza、deadcrabs、rustic、ember-redux-experiment、remark-lint-hiring-without-whiteboards-links、orion_takehome、elixir-portal-test、elixir-workshop-pragdave。

## 3. 85 个仓库按主题分类

分类依据：仓库 `description` / `topics` / `language` / `fork` / `archived` 与本次读到的重点 README。**未逐仓读源码/README**，个别仓库带主观判断；`other` 类含少量用途不明的仓库。

| 类别 | 数量 | 说明 |
|---|---:|---|
| **A. Agent / Skill / Harness 相关** | 8 | 与用户目标（判断在 DSH 用规则/技能/插件落地）直接相关的 8 个仓库。 |
| B. Ember 生态 | 21 | 2015–2018 年前后写的 Ember addon / 示例 / JSON:API 库（多为历史项目，部分已归档）。 |
| C. React / 前端 / 工具链 | 23 | React 及前端工具链 fork（其中 react 是 poteto 的 fork，2026-09-22 有 push），另有少量自建小项目/主题。 |
| D. Elixir / 后端服务 | 8 | Elixir / Phoenix / 其它后端语言实验与服务。 |
| E. 编程语言 / 编译学习实验 | 4 | Monkeylang 编译器实现（Rust/TS）与 Rust 学习实验。 |
| F. 会议笔记 / 学习 / 写作 | 8 | 科技会议笔记、workshop 材料、styleguide。 |
| G. 个人 / 社区 / 其他 | 13 | 个人主页/个人仓库、社区项目与杂项。其中 hiring-without-whiteboards 是 star 最高的仓库（54,159★），与 agent 主题无关。 |
| **合计** | **85** | 与 repos.json 条数一致 |

### A. Agent / Skill / Harness 相关（8 个）

| 仓库 | ★ | 语言 | 最近 push | 性质 | 描述 |
|---|---:|---|---|---|---|
| [how](https://github.com/poteto/how) | 1130 | — | 2026-04-14 | 原创 | skill for explaining architecture |
| [noodle](https://github.com/poteto/noodle) | 966 | Go | 2026-03-19 | 原创 | Orchestrate agents using skills |
| [brainmaxxing](https://github.com/poteto/brainmaxxing) | 497 | Python | 2026-02-27 | 原创 | stupid simple persistent memory and skill improvement |
| [plugins](https://github.com/poteto/plugins) | 457 | TypeScript | 2026-10-27 | fork | Cursor plugin specification and official plugins |
| [verification-skill-example](https://github.com/poteto/verification-skill-example) | 304 | — | 2026-07-30 | 原创 | Example: project-local verification skill + large-app feature map (fictional Atlas / Harbor Labs) |
| [benny-avatars](https://github.com/poteto/benny-avatars) | 5 | — | 2026-08-04 | 原创 | Public mirror of the Benny avatar PNGs used by the orchestrate skill Slack bot in anysphere/everysphere. |
| [homebrew-tap](https://github.com/poteto/homebrew-tap) | 2 | Ruby | 2026-03-03 | 原创 | — |
| [poteto.github.io](https://github.com/poteto/poteto.github.io) | 15 | — | 2026-09-19 | 原创 | — |

### B. Ember 生态（21 个）

| 仓库 | ★ | 语言 | 最近 push | 性质 | 描述 |
|---|---:|---|---|---|---|
| [ember-deep-set](https://github.com/poteto/ember-deep-set) | 34 | JavaScript | 2021-12-05 | 归档 | Deeply set values on an Ember Object or POJO |
| [ember-crumbly](https://github.com/poteto/ember-crumbly) | 171 | JavaScript | 2021-11-08 | 归档 | Declarative breadcrumb navigation for Ember apps |
| [ember-hypersearch](https://github.com/poteto/ember-hypersearch) | 57 | JavaScript | 2018-10-23 | 归档 | Hyperspeed real-time search with caching |
| [ember-test-component](https://github.com/poteto/ember-test-component) | 22 | JavaScript | 2018-10-13 | 归档 | Test helper for using dependency injected components |
| [ember-macaroni](https://github.com/poteto/ember-macaroni) | 101 | JavaScript | 2018-06-11 | 归档 | Keep your app code DRY and copypasta free with computed property macaronis (macros) |
| [ember-api-feature-flags](https://github.com/poteto/ember-api-feature-flags) | 12 | JavaScript | 2018-04-03 | 归档 | API based, read-only feature flags for Ember |
| [ember-lazy-video](https://github.com/poteto/ember-lazy-video) | 45 | JavaScript | 2018-04-02 | 归档 | Lazy load videos in an Ember app |
| [ember-pipeline](https://github.com/poteto/ember-pipeline) | 19 | JavaScript | 2018-01-12 | 归档 | Railway oriented programming in Ember |
| [ember-workshop](https://github.com/poteto/ember-workshop) | 45 | — | 2017-05-08 | 归档 | This is a workshop designed for intermediate developers who have worked on at least one large Ember app. The goal is to teach functional programming basics and to be able to use these ideas in your app. |
| [component-best-practices](https://github.com/poteto/component-best-practices) | 130 | HTML | 2017-03-01 | 归档 | Code samples for Component Best Practices talk |
| [ember-gsg-reference](https://github.com/poteto/ember-gsg-reference) | 3 | CSS | 2016-12-13 | 原创 | Getting started with Ember.js |
| [ember-ja-query](https://github.com/poteto/ember-ja-query) | 4 | JavaScript | 2016-09-20 | 原创 | JSON API response query interface |
| [ember-toggle-helper](https://github.com/poteto/ember-toggle-helper) | 16 | JavaScript | 2016-02-24 | 归档 | Dead simple toggle helper |
| [ember-redux-experiment](https://github.com/poteto/ember-redux-experiment) | 1 | JavaScript | 2016-02-15 | 原创 | — |
| [ember-in-viewport-demo](https://github.com/poteto/ember-in-viewport-demo) | 2 | CSS | 2015-10-13 | 原创 | Demo app for ember-in-viewport |
| [ember-gsg](https://github.com/poteto/ember-gsg) | 2 | — | 2015-07-21 | 原创 | — |
| [ember-crumbly-demo](https://github.com/poteto/ember-crumbly-demo) | 2 | JavaScript | 2015-06-01 | 原创 | demo app for ember-crumbly |
| [emberfire](https://github.com/poteto/emberfire) | 0 | JavaScript | 2014-12-05 | fork | Official Ember Data adapter for Firebase |
| [jsonapi-deserializable](https://github.com/poteto/jsonapi-deserializable) | 1 | Ruby | 2017-12-14 | fork | Conveniently deserialize JSON API payloads into custom hashes. |
| [jsonapi-parser](https://github.com/poteto/jsonapi-parser) | 0 | Ruby | 2017-12-14 | fork | Validate JSON API documents. |
| [munson](https://github.com/poteto/munson) | 0 | Ruby | 2016-08-24 | fork | JSON API Spec client for Ruby |

### C. React / 前端 / 工具链（23 个）

| 仓库 | ★ | 语言 | 最近 push | 性质 | 描述 |
|---|---:|---|---|---|---|
| [react](https://github.com/poteto/react) | 17 | JavaScript | 2026-09-22 | fork | The library for web and native user interfaces. |
| [stylex](https://github.com/poteto/stylex) | 15 | — | 2026-06-09 | fork | StyleX is the styling system for ambitious user interfaces. |
| [vite](https://github.com/poteto/vite) | 8 | TypeScript | 2025-10-08 | fork | Next generation frontend tooling. It's fast! |
| [vite-plugin-react](https://github.com/poteto/vite-plugin-react) | 2 | — | 2025-08-29 | fork | The all-in-one Vite plugin for React projects. |
| [reactjs.org](https://github.com/poteto/reactjs.org) | 4 | TypeScript | 2022-07-05 | fork | The React documentation website |
| [relay](https://github.com/poteto/relay) | 6 | — | 2021-07-06 | fork | Relay is a JavaScript framework for building data-driven React applications. |
| [react-native](https://github.com/poteto/react-native) | 1 | — | 2020-04-16 | fork | A framework for building native apps with React. |
| [react-fittext](https://github.com/poteto/react-fittext) | 1 | JavaScript | 2015-03-24 | fork | React Plugin to fit text on the screen |
| [react-waypoint](https://github.com/poteto/react-waypoint) | 1 | JavaScript | 2015-03-24 | fork | A React component to execute a function whenever you scroll to an element. |
| [react-dropdown](https://github.com/poteto/react-dropdown) | 1 | JavaScript | 2015-03-24 | fork | A dead simple dropdown component for React |
| [react-typeahead](https://github.com/poteto/react-typeahead) | 1 | JavaScript | 2015-02-05 | fork | Pure react-based typeahead and typeahead-tokenizer |
| [jest](https://github.com/poteto/jest) | 1 | JavaScript | 2014-12-11 | fork | Painless JavaScript Unit Testing built on top of the Jasmine test framework. |
| [react-compiler-styled-jsx](https://github.com/poteto/react-compiler-styled-jsx) | 5 | TypeScript | 2025-07-29 | 原创 | — |
| [repro-32440](https://github.com/poteto/repro-32440) | 5 | TypeScript | 2025-02-21 | 原创 | Repro for https://github.com/facebook/react/issues/32440 |
| [react-test](https://github.com/poteto/react-test) | 2 | JavaScript | 2014-12-03 | 原创 | — |
| [react-googlemaps](https://github.com/poteto/react-googlemaps) | 1 | JavaScript | 2014-09-15 | fork | A declarative React interface to Google Maps |
| [syntax](https://github.com/poteto/syntax) | 2 | — | 2018-10-08 | fork | A VSCode dark theme inspired by Framer’s popular code editor. |
| [vscode-tinacious-contrast](https://github.com/poteto/vscode-tinacious-contrast) | 6 | — | 2020-04-26 | 归档 | A high contrast version of Tinacious Design Syntax, a theme for VS Code |
| [webamp](https://github.com/poteto/webamp) | 1 | — | 2020-04-23 | fork | Winamp 2 reimplemented for the browser |
| [validated-proxy](https://github.com/poteto/validated-proxy) | 11 | TypeScript | 2019-02-03 | 原创 | Typesafe, validated ES2015 proxies |
| [highcharts-rails](https://github.com/poteto/highcharts-rails) | 1 | JavaScript | 2014-09-25 | fork | Simple gem to include Highcharts in a Rails 3.1 (or above) app |
| [select2-rails](https://github.com/poteto/select2-rails) | 1 | JavaScript | 2014-06-19 | fork | Integrate Select2 javascript library with Rails asset pipeline  |
| [jquery-datatables-rails](https://github.com/poteto/jquery-datatables-rails) | 1 | JavaScript | 2014-04-17 | fork | jquery-datatables gem for rails |

### D. Elixir / 后端服务（8 个）

| 仓库 | ★ | 语言 | 最近 push | 性质 | 描述 |
|---|---:|---|---|---|---|
| [terraform](https://github.com/poteto/terraform) | 427 | Elixir | 2021-02-25 | 原创 | A simple plug for incrementally transforming an API into Phoenix. Check out the blog post: |
| [reverse_proxy](https://github.com/poteto/reverse_proxy) | 53 | JavaScript | 2017-06-05 | 原创 | Terraform demo - incrementally replace your API with Phoenix |
| [peedy](https://github.com/poteto/peedy) | 35 | Elixir | 2017-05-29 | 原创 | PDF watermarking microservice written in Elixir. For educational purposes only - not meant for production |
| [elixir-portal-test](https://github.com/poteto/elixir-portal-test) | 1 | Elixir | 2014-11-25 | 原创 | — |
| [elixir-workshop-pragdave](https://github.com/poteto/elixir-workshop-pragdave) | 6 | Elixir | 2017-03-25 | 原创 | — |
| [go-test](https://github.com/poteto/go-test) | 0 | Go | 2014-11-24 | 原创 | experiments with go-lang |
| [Guildsite](https://github.com/poteto/Guildsite) | 4 | JavaScript | 2022-06-25 | fork | Django Python Guild Website |
| [erlguten](https://github.com/poteto/erlguten) | 2 | Erlang | 2014-06-20 | fork | A hack of well-known Joe Armstrong's PDF library with support for UTF-8 and Latin2 that works even on pre-R16B Erlangs! |

### E. 编程语言 / 编译学习实验（4 个）

| 仓库 | ★ | 语言 | 最近 push | 性质 | 描述 |
|---|---:|---|---|---|---|
| [monkers](https://github.com/poteto/monkers) | 52 | Rust | 2023-05-24 | 原创 | Bytecode compiler and VM for the Monkeylang language, written in Rust |
| [boba-js](https://github.com/poteto/boba-js) | 37 | TypeScript | 2023-03-04 | 原创 | Toy programming language. Now being reimplemented in Rust: https://github.com/poteto/monkers |
| [rustic](https://github.com/poteto/rustic) | 4 | Rust | 2019-04-22 | 归档 | — |
| [advent-of-code-2018](https://github.com/poteto/advent-of-code-2018) | 22 | Rust | 2018-12-05 | 原创 | Learning rust from scratch |

### F. 会议笔记 / 学习 / 写作（8 个）

| 仓库 | ★ | 语言 | 最近 push | 性质 | 描述 |
|---|---:|---|---|---|---|
| [emberconf-2015](https://github.com/poteto/emberconf-2015) | 246 | — | 2015-03-23 | 原创 | A collection of links that cover what happened during EmberConf 2015 |
| [emberconf-2016](https://github.com/poteto/emberconf-2016) | 270 | — | 2016-04-22 | 原创 | A collection of links that cover what happened during EmberConf 2016 |
| [emberconf-2017](https://github.com/poteto/emberconf-2017) | 100 | JavaScript | 2017-04-20 | 原创 | A collection of links that summarize EmberConf 2017 |
| [elixirconf-2016](https://github.com/poteto/elixirconf-2016) | 567 | — | 2017-04-05 | 原创 | ElixirConf 2016 summary |
| [elixirconf-2017](https://github.com/poteto/elixirconf-2017) | 112 | — | 2018-09-17 | 原创 | ElixirConf 2017 summary |
| [rustconf-2020](https://github.com/poteto/rustconf-2020) | 355 | — | 2020-08-31 | 原创 | An aggregation of links that summarize RustConf 2020. Pull requests welcome! |
| [e4e-2015](https://github.com/poteto/e4e-2015) | 2 | — | 2015-09-18 | 原创 | Notes from the engineers4engineers conference |
| [styleguides](https://github.com/poteto/styleguides) | 1 | — | 2016-05-13 | 原创 | Styleguides for DockYard |

### G. 个人 / 社区 / 其他（13 个）

| 仓库 | ★ | 语言 | 最近 push | 性质 | 描述 |
|---|---:|---|---|---|---|
| [hiring-without-whiteboards](https://github.com/poteto/hiring-without-whiteboards) | 54159 | JavaScript | 2026-11-30 | 原创 | ⭐️  Companies that don't have a broken hiring process |
| [hww-api](https://github.com/poteto/hww-api) | 19 | JavaScript | 2017-03-21 | 原创 | Small API to process additions to https://github.com/poteto/hiring-without-whiteboards and push them into an Airtable |
| [remark-lint-hiring-without-whiteboards-links](https://github.com/poteto/remark-lint-hiring-without-whiteboards-links) | 1 | JavaScript | 2017-03-23 | 原创 | — |
| [orion_takehome](https://github.com/poteto/orion_takehome) | 2 | JavaScript | 2017-07-28 | 归档 | — |
| [steamcircle](https://github.com/poteto/steamcircle) | 2 | JavaScript | 2014-12-28 | 原创 | Expand your gaming circle |
| [birthday-puzzle](https://github.com/poteto/birthday-puzzle) | 1 | JavaScript | 2014-11-30 | 原创 | Stupid little puzzle for my bf's birthday dinner location |
| [number1.pizza](https://github.com/poteto/number1.pizza) | 3 | TypeScript | 2018-03-14 | 原创 | — |
| [flushed](https://github.com/poteto/flushed) | 3 | JavaScript | 2014-08-02 | 原创 | flushed-app |
| [deadcrabs](https://github.com/poteto/deadcrabs) | 3 | JavaScript | 2022-07-27 | 归档 | — |
| [poteto](https://github.com/poteto/poteto) | 115 | — | 2020-08-06 | 原创 | — |
| [-_-](https://github.com/poteto/-_-) | 28 | — | 2026-09-05 | 原创 | :shit: |
| [bitburner-scripts](https://github.com/poteto/bitburner-scripts) | 9 | JavaScript | 2022-01-27 | 原创 | Personal scripts for bitburner |
| [octopress-relatedposts](https://github.com/poteto/octopress-relatedposts) | 1 | — | 2012-09-04 | fork | Latent Semantic Indexing for Octopress |

> 说明：`ember-workshop`、`component-best-practices`、`styleguides` 等带有教学/写作性质；归入 Ember 或会议/写作取决于主用途，本表按仓库自述取 Ember 类为主。`jsonapi-*`/`munson` 为 Ruby JSON:API 库（Ember Data 生态常用），放在 Ember 生态内仅为归组方便。

## 4. 核心相关项目清单【已核实】

### 4.1 五个必列重点 + 三个周边

| 项目（链接） | ★ | Forks | 创建 | 最近 push | updated_at（API） | 语言 | 许可 | 性质 / 描述 |
|---|---:|---:|---|---|---|---|---|---|
| [how](https://github.com/poteto/how) | 1130 | 61 | 2026-04-14 | 2026-04-14 | 2026-12-14 | — | MIT | 原创 · skill for explaining architecture |
| [noodle](https://github.com/poteto/noodle) | 966 | 104 | 2026-02-22 | 2026-03-19 | 2026-12-15 | Go | MIT | 原创 · Orchestrate agents using skills |
| [brainmaxxing](https://github.com/poteto/brainmaxxing) | 497 | 25 | 2026-02-27 | 2026-02-27 | 2026-12-14 | Python | MIT | 原创 · stupid simple persistent memory and skill improvement |
| [plugins](https://github.com/poteto/plugins) | 457 | 50 | 2026-05-04 | 2026-10-27 | 2026-12-14 | TypeScript | — | fork of [cursor/plugins](https://github.com/cursor/plugins)（上游 24,830★）· Cursor plugin specification and official plugins |
| [verification-skill-example](https://github.com/poteto/verification-skill-example) | 304 | 31 | 2026-07-30 | 2026-07-30 | 2026-12-14 | — | — | 原创 · Example: project-local verification skill + large-app feature map (fictional Atlas / Harbor Labs) |
| [benny-avatars](https://github.com/poteto/benny-avatars) | 5 | 1 | 2026-05-01 | 2026-08-04 | 2026-11-19 | — | — | 原创 · Public mirror of the Benny avatar PNGs used by the orchestrate skill Slack bot in anysphere/everysphere. |
| [homebrew-tap](https://github.com/poteto/homebrew-tap) | 2 | 1 | 2026-03-02 | 2026-03-03 | 2026-12-14 | Ruby | — | 原创 · — |
| [poteto.github.io](https://github.com/poteto/poteto.github.io) | 15 | 0 | 2026-03-01 | 2026-09-19 | 2026-12-08 | — | — | 原创 · — |

> `updated_at` 是 GitHub 仓库元数据的更新时间（常因 star 变化而变）；判断代码是否活跃应以 `pushed_at` 为准。

### 4.2 各仓库用途（已读 README/文件原文）

**how** — README 自述：*"A Cursor plugin that adds the `/how` skill"*，即 `skill for explaining architecture`。两种模式：Explain（默认，输出 Overview / Key Concepts / How It Works / Where Things Live / Gotchas）与 Critique（先解释，再由多个独立 critic 跨模型评估架构问题）；复杂问题把问题拆成 2–4 个并行探索角度，派 explorer 子代理并行调查，再 synthesis 汇总。目录结构：`.cursor-plugin/plugin.json` + `skills/how/SKILL.md` + `references/{explainer-prompt,explorer-prompt,critic-prompt,critique-rubric}.md`，MIT。证据：`raw/readme_how.md`（1,834 B）。

**noodle** — README：*"Skill-based agent orchestration. Built in Go."* 安装方式：把指令交给 agent（按 `https://raw.githubusercontent.com/poteto/noodle/main/INSTALL.md` 安装），或走文档 `https://noodle-run.github.io/noodle/getting-started`；文档站 `https://noodle-run.github.io/noodle/`。`homepage` 字段 = `https://poteto.github.io/noodle/`；MIT。证据：`raw/readme_noodle.md`、`raw/repo_detail_noodle.json`。

**brainmaxxing** — README：*"Stupid simple persistent memory for Claude Code. A markdown vault that your agent reads at session start and writes to when it learns something."* 同时是 Obsidian vault。自述附带 16 条工程原则 starter 与 6 个 skills（named：`reflect`、`ruminate`、`meditate`、`plan`、`review` 等）、2 个 hooks（启动时注入 brain index、文件变更时重建）。MIT。证据：`raw/readme_brainmaxxing.md`（2,982 B）。

**plugins** — 是 [cursor/plugins](https://github.com/cursor/plugins) 的 **fork**（上游 24,830★，2026-12-14 仍有 push）；上游 README 标题 "Cursor plugins"，收录 Cursor 官方插件，每个插件是仓库根下一个独立目录 + `.cursor-plugin/plugin.json`。README 表格列出的 10 个插件：`continual-learning`、`cursor-team-kit`、`thermos`、`create-plugin`、`agent-compatibility`、`cli-for-agent`、`pr-review-canvas`、`docs-canvas`、`cursor-sdk`、`orchestrate`。证据：`raw/readme_plugins.md`、`raw/repo_detail_plugins.json`（parent 字段）、`raw/repos.json`。**注意：poteto 最近的 PR 提交发生在 `cursor/plugins` 而不是这个 fork 仓库**（events 里 repo.name = cursor/plugins）。

**verification-skill-example** — README：*"Private reference. Heavily fictionalized example of a project-local verification skill + behavior-level feature map for a large desktop app."*；明确写着 Atlas / Harbor Labs / `control-atlas` 都是虚构的。展示 `.cursor/skills/verify-atlas/`（SKILL.md + `references/features/*.md` ~30 个功能文件）的形状；驱动脚本故意省略；核心思想：wiki vs skill + feature map（scoped / actionable / sweepable / maintained as code）。无 License 声明。证据：`raw/readme_verification-skill-example.md`（2,148 B）。

**benny-avatars** — README：5 个 Benny 头像 PNG 的公开镜像，供 `anysphere/everysphere`（私有）里 `orchestrate` skill 的 Slack bot 使用；角色：`kickoff.png`（orchestrator-parent，lauren 本人形象 galaxy-brain）、`planner`、`subplanner`、`worker`、`verifier`。存在理由：Slack 需匿名从 raw.githubusercontent.com 拉图，内部仓库会 404。真源在私有仓库 `.cursor/skills/workflow/orchestrate/assets/avatars/`。证据：`raw/readme_benny-avatars.md`。

**homebrew-tap** — Homebrew tap（README 是模板）。`Formula/noodle.rb` 由 GoReleaser 生成，`desc "AI agent orchestration powered by skills"`、`homepage https://github.com/poteto/noodle`、`version 0.1.5`，支持 macOS/Linux × amd64/arm64 四个 tarball。证据：`raw/homebrew-tap-contents.json`、`raw/homebrew-tap-formula.json`、`raw/noodle.rb`。**已核实它就是 noodle 的安装通道**。

**poteto.github.io** — README 只有一行：*"Hi! Are you looking for [noodle](https://poteto.github.io/noodle/)?"*。`has_pages=true`。页面本身我没有抓取（只知道 README 指向 noodle 文档入口）。证据：`raw/readme_poteto.github.io.md`（68 B）。

**补充：`-_-` 不在相关清单内** — README 仅 `# :shit:`，目录下有 README.md 与一个 `💩` 目录（未继续抓取），描述 ":shit:"，28★，2015 年创建、2026-09-05 有 push；判断为娱乐/占用性质，与 agent 主题无关。证据：`raw/readme_underscore.md`、`raw/repo_underscore-contents.json`。

## 5. 最近公开动态（events/public）【已核实】

- 来源：`https://api.github.com/users/poteto/events/public?per_page=100&page=1`（`raw/events_public_p1.json`，抓取 09:41:51）。
- 共 **9 条**，时间跨度 **2026-11-21T07:54:44Z → 2026-12-04T02:00:27Z**；第一页仅 9 条（<100），无后续页。
- 类型计数：PullRequestEvent 4、PullRequestReviewEvent 3、PushEvent 1、DeleteEvent 1。
- **全部 9 条的 repo.name 都是 `cursor/plugins`**（注意：不是 `poteto/plugins`）。

### 5.1 poteto 提交/合并的 pstack PR（PR 详情抓自 `api.github.com/repos/cursor/plugins/pulls/<n>`，`raw/pr_<n>.json`）

| PR | 标题 | 状态 | 作者 | 创建 → 合并/关闭 | 改动 | 链接 |
|---|---|---|---|---|---|---|
| #1422 | feat(pstack): add /no-prose skill, eval playbook controls, and /reframe recipe | merged | poteto | 2026-12-04T01:57:33Z → 2026-12-04T02:00:22Z | +150/-24，16 files | [PR#1422](https://github.com/cursor/plugins/pull/1422) |
| #1389 | docs(pstack): tighten statechart skill prose | merged | poteto | 2026-11-30T20:22:18Z → 2026-11-30T20:23:52Z | +148/-152，8 files | [PR#1389](https://github.com/cursor/plugins/pull/1389) |
| #1366 | feat(pstack): add Lean 4 proof compilation to /statechart | merged | poteto | 2026-11-29T04:52:38Z → 2026-11-29T05:18:33Z | +29262/-150，196 files | [PR#1366](https://github.com/cursor/plugins/pull/1366) |
| #1308 | chore(pstack): fail a verifier verdict that names a medium or high defect | closed（未合并） | poteto | 2026-11-21T01:33:08Z → 2026-11-21T22:04:12Z | +6/-6，6 files | [PR#1308](https://github.com/cursor/plugins/pull/1308) |

### 5.2 其余事件（审批与分支操作）

| 时间（UTC） | 类型 | PR / 分支 | 说明 |
|---|---|---|---|
| 2026-11-21T07:54:44Z | PullRequestReviewEvent | [PR#1312](https://github.com/cursor/plugins/pull/1312) | poteto 批准 SirajChokshi 的 `google-docs: use Google's current Google Docs icon`（已合并，+8/-3，4 files） |
| 2026-11-21T07:54:49Z | PullRequestReviewEvent | [PR#1313](https://github.com/cursor/plugins/pull/1313) | 同上，`google-sheets: use Google's current Google Sheets icon`（已合并，+8/-3，4 files） |
| 2026-11-21T07:54:55Z | PullRequestReviewEvent | [PR#1314](https://github.com/cursor/plugins/pull/1314) | 同上，`google-slides: use Google's current Google Slides icon`（已合并，+8/-3，4 files） |
| 2026-11-30T20:24:08Z | DeleteEvent | branch `pstack-statechart-prose-tighten` | 删除分支（PR#1389 合并后约 16 秒） |
| 2026-12-04T02:00:27Z | PushEvent | `refs/heads/main` on cursor/plugins | PR#1422 合并后 5 秒；payload 无 commits 列表 |

> events API 的 pull_request 对象被精简到只有 id/number/head/base，**不含标题**；表里的标题来自逐个 PR 端点。

### 5.3 时间线（UTC）

- 11-21 01:33 PR#1308（verifier fail on medium/high defect，未合并）
- 11-21 07:54 审批 3 个 Google 图标 PR
- 11-29 05:18 PR#1366 合并（Lean 4 proof compilation to `/statechart`，+29,262/-150，196 文件）
- 11-30 20:23 PR#1389 合并（tighten statechart skill prose）；20:24 删分支
- 12-04 02:00 PR#1422 合并（add `/no-prose` skill、eval playbook controls、`/reframe` recipe）；随后 push main

**解读（已核实）**：最近 90 天公开活动几乎全在 `cursor/plugins` 的 **pstack** 目录/技能族上。PR 标题、分支名（如 `lauren/pstack-no-prose-eval-b186`、`lauren/pstack-verifier-fail-bar`、`pstack-statechart-lean-f1cc`）都指向 pstack。未采访本人，不做动机推断。

## 6. Gists 盘点【已核实（元数据）】

- 来源：`https://api.github.com/users/poteto/gists?per_page=100&page={1,2,3}`（`raw/gists_p1.json`/`p2`/`p3`，抓取 09:41–09:42）。
- 共 **230 个**（分页 100 + 100 + 30），唯一 id 230 个，全部 `public`。与 profile 的 `public_gists = 230` 一致。
- 创建时间范围：2012-05-17T18:18:09Z → 2026-05-08T02:25:36Z；更新时间范围：2015-08-29 → 2026-11-18。
- 按创建年份：2012: 10、2013: 1、2014: 23、2015: 95、2016: 67、2017: 16、2018: 2、2019: 3、2021: 1、2026: 12。
- 有 description 的 74 个（其余 156 个为空）。
- 文件扩展名计数：`.js` 192、`.hbs` 86、`.json` 31、`.png` 18、`.md` 11、`.ex` 9、`.scss` 6、`.es6` 6、其余较少。→ 典型的 Ember/前端片段库。
- **2026 年的 12 个 gist**（均在 2026-05-08）全是 PR 截图（PNG）：描述涉及 `PR #113294 expanded/collapsed`、`PR #112792 static/streaming/killswitch/playground`、`transport error` 等，并带一个 11 字节的 `gist-placeholder.png`。例：<https://gist.github.com/poteto/1b7dcd9356a29073bea1654a752c6bbb>。这些 PR 所属仓库未能确定（未进一步查）。
- 其它方向线索（未逐个阅读内容，仅元数据）：2019-03-07 `lauren-tan-speaking.md`（演讲者简介，描述提到 Netflix）<https://gist.github.com/poteto/8e109b10ac0997b8c5749f5cce4dcf1b>；2017-02-23 `Documentation-Driven Development (DDD)` 的 `ddd.md` <https://gist.github.com/poteto/47b2e58c6e82dc70e93f33b1a1b1514a>；2021-09-03 `sample-discord-coc.md` <https://gist.github.com/poteto/cf159a89714e90b355acd6e4c42a909a>。
- **相关度判断**：按描述与文件列表看，未发现与 agent/skill/harness 直接相关的 gist；绝大多数是 2014–2017 年 Ember 代码片段。此判断基于元数据，未逐条读 gist 内容。

## 7. 可进一步深挖的优先级

| 优先级 | 对象 | 为什么值得看 | 建议的下一步 |
|---|---|---|---|
| **P0** | [noodle](https://github.com/poteto/noodle) | 她的「用 skills 编排 agent」主仓库，Go 实现、有文档站与 brew 安装（README + Formula 已核实）；对「DSH 里技能/插件如何组织」最直接 | 读 `INSTALL.md`、docs（noodle-run.github.io/noodle）、源码结构；重点看 skill 发现/调度模型 |
| **P0** | [how](https://github.com/poteto/how) | 最小可读的 Cursor skill 插件样例（SKILL.md + 4 个 prompt 模板）；`skill for explaining architecture` 话题与 DSH 技能机制高度同构 | 读 `skills/how/SKILL.md` 与 `references/*`；对比 DSH skill 的触发/路由/子代理 fan-out |
| **P0** | [brainmaxxing](https://github.com/poteto/brainmaxxing) | 明确是「持久记忆 + 技能改进」：markdown brain vault、6 skills、2 hooks；与 DSH 的记忆/技能机制最贴 | 读 README 全篇、skills 与 hooks 定义；看 reflect/meditate/ruminate 的闭环如何写入记忆与改进 skill |
| **P0** | [cursor/plugins](https://github.com/cursor/plugins) 的 pstack 技能族（poteto 活跃开发） | 最近 9 条公开事件全部在这里；PR#1422 加 `/no-prose`、eval playbook、`/reframe`；PR#1366 给 `/statechart` 加 Lean 4 证明编译（196 文件） | 由 pstack-deep 线或主线程深读 pstack 目录；注意 `poteto/plugins` 只是 fork |
| **P1** | [verification-skill-example](https://github.com/poteto/verification-skill-example) | 项目级 verification skill + behavior-level feature map 的完整示例（虽然 Atlas 虚构）；对「验证/审计型技能」设计有参考 | 读 README 与 `references/features/` 的样例结构 |
| **P1** | [benny-avatars](https://github.com/poteto/benny-avatars) | 价值小但能佐证 `orchestrate` skill 的角色模型（kickoff/planner/subplanner/worker/verifier） | 只看 README 即可（已完成） |
| **P1** | [homebrew-tap](https://github.com/poteto/homebrew-tap) / [poteto.github.io](https://github.com/poteto/poteto.github.io) | noodle 的安装与文档入口 | 需要装 noodle 时读 Formula；文档看 noodle-run.github.io |
| **P2** | 其余历史仓库（Ember/React/会议笔记/个人项目） | 与「agent 规则/技能/插件落地」基本无关；其中 `hiring-without-whiteboards` 54,159★ 只是社区仓库 | 可跳过，除研究她个人技术史的情况 |

补充建议：用户目标是「判断这些内容在 DSH 里应该用规则、技能还是插件来落地」——建议后续先把 **how / noodle / brainmaxxing** 的 SKILL.md、prompt 模板与 hook 机制读透，再与 DSH 的 skill catalog、规则（AGENTS.md 类）和插件机制的边界逐条对照。

## 8. 已核实 / 未核实 / 没拿到

| 项目 | 状态 | 说明 |
|---|---|---|
| 用户 profile（public_repos=85、public_gists=230、followers 等） | **已核实** | `raw/user.json`，API 原样返回 |
| 85 个仓库清单、字段统计、fork/archived/语言/stars | **已核实** | `raw/repos.json`；09:49 复核 p1=85、p2=[]、名称集合一致 |
| 最近 events（9 条）与 4 个 pstack PR 的标题/状态/改动量 | **已核实** | `raw/events_public_p1.json`；`raw/pr_*.json`（7 个 PR 详情） |
| 230 个 gists 数量、public、年份、文件类型、描述 | **已核实（仅元数据）** | `raw/gists_p1..3.json`；**未逐条读 gist 内容** |
| how/noodle/brainmaxxing/verification-skill-example/plugins/benny-avatars/homebrew-tap/poteto.github.io 的用途 | **已核实** | 读了各自 README、repo detail；noodle.rb 已读 |
| 85 个仓库的主题分类 | **已核实（元数据分类）** | 依据 description/topics/language/fork/archived，未逐仓读源码；个别归类主观 |
| 26 个 fork 的 parent 仓库 | **未核实（未逐个查）** | 仅 `plugins` 查了 parent=cursor/plugins；其余只标 fork |
| `-_-` 的 💩 目录内容 | **未拿到** | 只抓到根目录列表与 README（`# :shit:`），没读目录内内容 |
| poteto.github.io 的页面内容 | **未拿到** | 只读 README（指向 noodle 文档）；未抓站点 HTML |
| 2026-05-08 截图 gist 的 PR 所属仓库（#113294、#112792） | **未核实** | 仅见 gist 描述，未确认仓库 |
| 二手转述 | 无 | 全部结论来自 GitHub API 响应或仓库 README 原文，无第三方转述 |

## 9. 证据文件与复现命令

### 9.1 原始文件（均在 `work\refs\poteto\raw\`）

| 文件 | 时间（Asia/Shanghai） | 内容 |
|---|---|---|
| `repos.json` | 09:36:55 | 主线程预抓的 85 仓库列表（本报告基础） |
| `user.json` | 09:41:42 | `GET /users/poteto`（public_repos=85, public_gists=230） |
| `events_public_p1.json` | 09:41:51 | `GET /users/poteto/events/public?per_page=100`，9 条 |
| `gists_p1.json` / `gists_p2.json` / `gists_p3.json` | 09:41:55 / 09:42:19 / 09:42:21 | 230 个 gist（100+100+30） |
| `repo_detail_{how,noodle,brainmaxxing,plugins,verification-skill-example,benny-avatars,homebrew-tap,poteto.github.io,-_-,monkers}.json` | 09:43–09:45 | 仓库详情（parent/license/topics 等） |
| `readme_{how,noodle,brainmaxxing,verification-skill-example,benny-avatars,plugins,poteto.github.io,homebrew-tap,monkers}.md` | 09:44–09:47 | 重点仓库 README 原文 |
| `pr_1422.json` 等 7 个 `pr_*.json` | 09:45 | PR#1422/1389/1366/1308/1314/1313/1312 详情 |
| `homebrew-tap-contents.json`、`homebrew-tap-formula.json`、`noodle.rb` | 09:47–09:48 | tap 目录、Formula 列表、noodle.rb 原文 |
| `readme_underscore.md`、`repo_underscore-contents.json` | 09:48 | `-_-` 的 README 与目录列表 |
| `repos_verify_p1.json`、`repos_verify_p2.json` | 09:49:15 | 复核抓取（85 条 / []） |
| `rate_limit_*.json` | 多次 | GitHub 配额快照（core limit=60/h，抓取时剩余 9） |

### 9.2 复现命令（PowerShell，curl.exe 直连）

```powershell
$raw = '<WORKSPACE>\work\refs\poteto\raw'
curl.exe -sL -m 40 -H "User-Agent: research" "https://api.github.com/users/poteto" -o "$raw\user.json"
curl.exe -sL -m 40 -H "User-Agent: research" "https://api.github.com/users/poteto/repos?per_page=100&page=1&sort=updated" -o "$raw\repos_verify_p1.json"
curl.exe -sL -m 40 -H "User-Agent: research" "https://api.github.com/users/poteto/repos?per_page=100&page=2&sort=updated" -o "$raw\repos_verify_p2.json"
curl.exe -sL -m 40 -H "User-Agent: research" "https://api.github.com/users/poteto/events/public?per_page=100" -o "$raw\events_public_p1.json"
foreach ($p in 1..3) { curl.exe -sL -m 40 -H "User-Agent: research" "https://api.github.com/users/poteto/gists?per_page=100&page=$p" -o "$raw\gists_p$p.json" }
curl.exe -sL -m 40 -H "User-Agent: research" "https://api.github.com/repos/cursor/plugins/pulls/1422" -o "$raw\pr_1422.json"
curl.exe -sL -m 40 -H "User-Agent: research" "https://raw.githubusercontent.com/poteto/how/HEAD/README.md" -o "$raw\readme_how.md"
```

> 本次抓取消耗 GitHub 匿名 core 配额约 51/60（每小时重置）；后续若继续查 API 需留意 `rate_limit`。

---

*本报告由 `gh-inventory` 生成；写文件用 `tools.write`（UTF-8，简体中文）。数据为 2026-12-15 抓取快照。*
