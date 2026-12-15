# 06 · DSH 侧机制与落地形态判定（任务 E）

> 结论先行：土豆姐（Lauren Tan / poteto）的产出里，**绝大多数应该落成「技能」**，少数几条写成「工作区 AGENTS.md 规则」，**目前没有任何一项必须写成 DSH 插件**。pstack 的 60 个技能中 59 个带 `disable-model-invocation: true`（只给用户斜杠命令用），这决定了它不能原样搬进 DSH：DSH 的模型侧 `skill` 工具加载不了被禁用的技能，`/poteto-mode` 内部“自动路由到其它技能”的机制必须改写为读取文件，或者去掉禁用标记。

**范围与约束**：只调研、只读；未改任何配置、未装插件、未重启。唯一写盘是本报告。

---

## 1. 本机 DSH 实况（2026-12-15，已核实）

| 项 | 值 | 证据 |
|---|---|---|
| DSH 版本 | `@deepseek-ai/dsh-desktop-runtime` **0.3.0-rc.2** | `app.asar/dsh/package.json` |
| 安装根 | `<HOME>\AppData\Local\Programs\deepSeek Harness\resources\app.asar\dsh\`（进程/卸载登记显示为 `DeepSeekRuntime`，可执行文件名也是 `DeepSeekRuntime.exe`；文件系统里目录真实名是 `deepSeek Harness`） | `fs.readdirSync` + 注册表 `InstallLocation` |
| 活动 profile | `<HOME>\.dsh\profiles\desktop`（`dsh-profile-desktop`） | profile `package.json` |
| 活动 agent preset | `ops-ultra-ptc`（OmniHands / PTC），定义在 `dsh-omnihands` 的 bundle patch 里 | `cordis.patch.yml` 的 `agent-preset-registry.selectedDefault` |
| preset 内规则/技能挂载 | `dsh-agent-instructions`（`maxBytes: 65536`）、`dsh-skill-filesystem`、`dsh-tool-skill` 均在 `ops-ultra-ptc` 的 plugins 列表内 | `dsh-omnihands/cordis.patch.yml` |
| 工作区规则 | `<WORKSPACE>\AGENTS.md` 存在，**17988 字节 / 8694 字符**；`CLAUDE.md`、`AGENTS.local.md`、`CLAUDE.local.md` 均不存在 | `fs.statSync` |
| 工作区项目根 | 无 `.git` → 项目根回退为当前工作目录 `Note11Tpro` | `dsh-agent-instructions` README 的根探测规则 + 实际目录检查 |
| 用户级规则 | `~/.dsh/AGENTS.md`、`~/.agents/AGENTS.md` **均不存在** | `fs.existsSync` |
| 用户级技能 | `~/.dsh/skills` 不存在；`~/.agents/skills` 存在，含 `hindsight-coding-agent/SKILL.md`（83008 字符） | 目录枚举 |
| 项目级技能 | 工作区 `.dsh/skills`、`.agents/skills` **均不存在** | 目录枚举 |

当前会话系统提示里列出的技能共 **13 个**：`office`、`official-plugins`、`personalized-pages`、`diagnose-windows-sandbox-acl`、`hindsight-coding-agent`、`ig5-*`（8 个）。其来源分别是：内置包 `dsh-skill-office/assets/office`、`dsh-sandbox-windows-acl/assets/diagnose-windows-sandbox-acl`；官方包 `dsh-plugin-recommendations/skills/official-plugins.md`、`dsh-creation-recommendations/skills/personalized-pages.md`（插件代码用 `ctx.skills.registerProvider` 注册）；已装插件 `dsh-infinite-gen-5/skills/ig5-*`；用户级 `~/.agents/skills/hindsight-coding-agent`。

---

## 2. 三层机制：真实位置、加载方式、能力边界

### 2.1 规则（AGENTS.md / CLAUDE.md）

**加载链**（`@deepseek-ai/dsh-agent-instructions` 0.3.0-rc.2 的 README，已读原文）：

1. **用户全局链**：`$DSH_HOME/AGENTS.md`（默认 `~/.dsh/AGENTS.md`）→ `<agentsHome>/AGENTS.md`（默认 `~/.agents/AGENTS.md`）。
2. **项目链**：从项目根到当前工作目录，逐级读取 `AGENTS.md`、`CLAUDE.md`，以及 `AGENTS.local.md`、`CLAUDE.local.md`（local 为增量覆盖）。项目根 = 最近的含 `.git` 的祖先；没有 `.git` 时用当前工作目录。
3. 每条链独立预算 **65,536 字节**（`dsh-base` 默认；本项目 preset 也显式写 `maxBytes: 65536`）。更宽泛的文件先被整体省略，最后一条截断，并显示预算提示；内容相同的 `CLAUDE.md` 会折叠到 `AGENTS.md`，不重复渲染。
4. 不持续 watch 外部编辑：首次请求加载基线；成功的 `read`/`write`/`edit` 到达更深目录后，下一次请求把新适用的文件补进来；会话恢复时对账；切换工作目录会重载项目链。
5. 注入形态是系统提示中的 `Instructions from: ...` / `<system-reminder>`，每轮对模型可见（只发新增或变化部分）。

**能力边界**：规则只是**模型读到的文字**。它没有执行力、不能调用工具、不能拦截动作、不能自动执行脚本；模型是否遵循是概率性的。优点是总是生效、成本低、任何 profile 都能用。

**当前可写入的位置（按优先级）**：

- 工作区级：`<WORKSPACE>\AGENTS.md`（已有，可追加；剩余预算约 47 KB）。
- 用户全局级：`<HOME>\.dsh\AGENTS.md`（新建）或 `<HOME>\.agents\AGENTS.md`（新建）。**当前两者都没有**，所以现在没有任何全局行为规则在生效；只有工作区 AGENTS.md 生效。

### 2.2 技能（Skill）

**真实位置与优先级**（`@deepseek-ai/dsh-skill-filesystem` README）：

| rank | 来源 | 路径 |
|---|---|---|
| 100 | project-dsh | `<projectRoot>/.dsh/skills` |
| 200 | project-agents | `<projectRoot>/.agents/skills` |
| 300 | custom | `Config.customSkillDirs`（本机未配置） |
| 400 | user-dsh | `<dshHome>/skills`（默认 `~/.dsh/skills`） |
| 500 | user-agents | `<agentsHome>/skills`（默认 `~/.agents/skills`） |
| 600 | bundled | `bundledSkillDir`（可选的包内根） |

**格式**：目录 bundle `<name>/SKILL.md`，或顶层扁平文件 `<name>.md`；**嵌套的 `**/SKILL.md` 不会被发现**。YAML frontmatter 必填 `name`、`description`，可选 `whenToUse`、`metadata`、`disable-model-invocation`、`user-invocable`。技能目录内可以有 `references/`、`scripts/`、`assets/` 等资源；资源不会自动进入上下文，需要模型按路径自己读。

**加载与调用**（`@deepseek-ai/dsh-tool-skill` README）：

- 每个会话在首个请求前收到一份常驻 catalog（user-role 消息），只列 **model-invocable** 技能的 name + description（description 上限 500 字符）。
- 模型调用 `skill` 工具加载完整正文（返回 `<skill_content>`，进入工具历史）；用户在直接输入中用 `/name` 也会把该技能正文注入当步。
- `disable-model-invocation: true`：**不进模型 catalog，`skill` 工具也不能加载**，但用户仍可通过 `/name` 调用（`user-invocable` 默认为 true）。
- `user-invocable: false`：仅模型侧可用。
- 技能根目录有 chokidar watcher：新增/改名/删除技能或改 frontmatter 会刷新 catalog；改正文在每次 load 时重读；根目录不存在时会被轮询直到出现。

**能力边界**：技能 = **按需读取的说明书 + 资源文件**。它不能注册新工具、不能每步自动注入、不能强制拦截、不能写 UI、不能后台运行；技能里的脚本仍然要靠 `pwsh`/`bash` 等工具执行。对“默认就要这样”的行为，技能不可靠——模型不一定会主动去 load。

**本机现状**：项目 `.dsh/skills`、`.agents/skills` 与用户 `~/.dsh/skills` 都还没有；用户 `~/.agents/skills` 只有一个 `hindsight-coding-agent`。所以现在新增技能最省事的位置是 `Note11Tpro\.dsh\skills\<name>\SKILL.md`（项目级，可随项目版本化，优先级最高），无需 npm 包，也无需重启。

### 2.3 插件（Cordis 插件）

**真实组织方式**：DSH 是 Cordis 应用，profile 由 **bundle 栈**组合：

1. `~/.dsh/profiles/desktop/package.json` 的 `dsh.profile.bundles` 按顺序列出 bundle（本机 15 个：`@deepseek-ai/dsh-base`、`dsh-web-app`、`dsh-desktop-host`、`@michengai/dsh-archive-manager`、`dsh-free-search`、`@liustack/modlens`、`dsh-session-auto-resume`、`dsh-experimental-session-titles-bundle`、`dsh-omnihands`、`dsh-memory-nexus`、`dsh-cursor-ui`、`dsh-infinite-gen-5`、`dsh-experimental-terminal-bundle`、`dsh-windows-mcp`、`dsh-better-sidebar`）。
2. 每个 bundle 在 `package.json` 里用 `dsh.bundle.patch` 指向自己的 `cordis.patch.yml`；patch 里是一个 `- insert:` 列表，逐行 `id` + `name` + `config`（还可 `disabled`）把插件装进 Cordis loader。
3. 随后应用 **profile 自己的** `~/.dsh/profiles/desktop/cordis.patch.yml`：按 `id` 覆盖 config、禁用、插入新行；最后应用 `--patch` 覆盖层。`cordis.yml` 是空根，明确写着“改 `cordis.patch.yml`，不要改这个文件”。
4. 插件代码实际位于 `~/.dsh/profiles/desktop/node_modules/<包名>`。本机已装例子：`dsh-omnihands@1.2.0`、`dsh-memory-nexus@3.95.1`、`dsh-free-search@1.1.1`、`dsh-better-sidebar@0.35.1`、`dsh-cursor-ui@5.9.2`、`dsh-windows-mcp@0.2.23`。另有手工/开发目录 `~/.dsh/plugins/dsh-infinite-gen-5@1.6.0`。

**插件能做什么**（从 `@deepseek-ai/dsh-tools`、`dsh-agent`、`dsh-system-prompt`、`dsh-skill` 的 README 与已装插件配置，已核实）：

- **新工具**：`ctx.tools.register(defineTool(...))`，schema 自动进模型工具表；工具的 `guidance` 会作为系统提示段随工具可用性出现。`ctx.tools.guard()` 与 `tools/pre-execute` 通道可以做 allow/deny/ask 的前置门禁。
- **系统提示段/变量**：`ctx.systemPrompt.section({...})`、`ctx.systemPrompt.variable(...)`，可常驻或按条件出现，能改模型看到的提示结构。
- **技能来源**：`ctx.skills.register(...)` 注册内存技能，或 `ctx.skills.registerProvider(...)` 提供一个技能目录（`official-plugins`/`personalized-pages` 就是这么做的；`dsh-infinite-gen-5` 则随包带 `skills/`）。
- **每步注入/hook**：订阅 `agent/pre-step`，可以拒绝或替换进入步骤的消息；`dsh-memory-nexus` 的“每步前自动注入记忆”就是这一层（不是技能能做的）。
- **Web 搜索/fetch provider**：`dsh-free-search` 通过 `ctx.web` 注册搜索后端。
- **客户端 UI**：`dsh.client` 字段 + `exports["./client"]`，用 slots 注入侧栏、设置页、命令等（`dsh-omnihands`、`dsh-better-sidebar`、`dsh-cursor-ui`）。
- **后台与外部集成**：MCP client、子进程、网络请求、定时调度（`dsh-windows-mcp` 挂官方 MCP bridge；内置 `tool-schedule` 提供 schedule）。

**成本与风险（重要）**：插件是**装在宿主进程内执行的代码**（`dsh-plugin-manager` README 原话：installed Host code executes in-process outside the workspace）；必须与当前 DSH 版本（`0.3.0-rc.2`）的插件 API 兼容；需要改 profile 的 bundles/patch，通常要重装/重启；HMR 开启时 profile 配置可热加载，但模块根需显式 opt-in，新包或大改一般仍需重启。升级 DSH 可能破坏插件。相对规则/技能，插件是**最高成本、最高风险**的一层。

### 2.4 三层能力对照（决策时直接看这张表）

| 维度 | 规则 AGENTS.md | 技能 SKILL.md | 插件 Cordis |
|---|---|---|---|
| 生效方式 | 每轮常驻（模型读文字） | 按需 load（模型 `skill` 或用户 `/name`） | 代码执行/事件/hook/工具 |
| 能否强制 | 不能，软约束 | 不能 | 能（pre-execute 门禁、工具校验、注入） |
| 能否新增动作/工具 | 不能 | 不能（只能教模型用现有工具） | 能（`ctx.tools.register`） |
| 能否每步自动发生 | 只能靠模型自觉 | 不能 | 能（`agent/pre-step`、注入） |
| 能否带多文件资源 | 只能内联文字 | **能**（references/scripts/assets） | 能 |
| 上下文成本 | 每轮都占（本机 64 KB/链预算） | catalog 只占 name+desc；正文按需 | 只有注入的段/工具 schema 占 |
| 写入门槛 | 改一个 .md | 建目录 + frontmatter | npm 包/bundle + patch + 重启 |
| 适合 | 短、跨任务、默认行为 | 特定任务、流程、模板、清单 | 新工具、UI、强制、自动化、外部集成 |

---

## 3. 决策标准（可直接复用）

按顺序问四个问题：

1. **“模型只要读到这句话就会照做，而且每次都必须这样”** → 写 **规则**（AGENTS.md）。例：回复开头先复述目标；每次交付前用真实产物验证；默认中文；不要频繁请示。
2. **“只在某类任务才需要，或者步骤多、有模板/清单/参考资料”** → 写 **技能**。例：`/how`、`/verify-atlas`、`/unslop`、playbook。
3. **“必须自动发生，不能靠模型自觉；或者要强制拦截/校验”** → **插件**。例：每步注入记忆、写文件前审计、禁止某些命令、自动索引。
4. **“需要模型做不到的新动作/新界面/外部系统”** → **插件**（或 MCP/connector）。例：浏览器控制、数据库、调试器、设置页。

一句话口诀：**规则 = 每次都要遵守的一句话；技能 = 需要时再翻的手册；插件 = 必须改变系统能力（新动作 / 强制 / 自动）。**

**反模式**（本机历史教训，也对应 `pstack-lite` 的取舍）：

- 把长流程塞进 AGENTS.md：占满预算，模型还容易跳读；
- 把“默认风格”只写成技能：模型不主动 load 就不生效；
- 为了“让规则更可靠”就写插件：维护/兼容成本远高于收益，除非确实需要强制执行；
- 把 Cursor/Claude Code 的插件清单（`.cursor-plugin/plugin.json`）当成 DSH 插件：DSH 不认这种格式，必须改成 bundle patch。

**升级路径**：先用规则或技能做最小闭环 → 同一错误第二次出现时，把检查写成技能里的脚本/清单（`principle-encode-lessons-in-structure` 的实质）→ 只有反复证明“靠自觉不可靠”或“必须自动”时才写插件。

---

## 4. 应用：土豆姐（poteto）已开源的具体产出

### 4.1 先分清她到底开源了什么

| 产出 | 上游 | 形态 | 规模/证据 |
|---|---|---|---|
| **pstack（完整版）** | https://github.com/cursor/plugins/tree/main/pstack；poteto/plugins 也带一份精简版 | Cursor/Claude 插件：60 个 skills、2 个 agents、22 个 playbooks、docs/guide、automations/benny | 本地快照 `raw/plugins/cursor-plugins/pstack`；`plugin.json` v0.15.51；60 个 `SKILL.md`，其中 59 个 `disable-model-invocation: true`；24 条 `principle-*`；`poteto-mode` 带 `playbooks/`、`references/`、`scripts/`、`worker.md` |
| **poteto/plugins 的 pstack** | https://github.com/poteto/plugins | 同一 pstack 的旧/精简快照：34 个 skills，无 playbooks/docs/automations | `raw/plugins/poteto-plugins/pstack/skills` 34 个目录 |
| **how** | https://github.com/poteto/how（1130★） | 1 个 Cursor 插件 + `/how` 技能（explain / critique 模式） | `readme_how.md`；`skills/how/SKILL.md`（1228 字符，`disable-model-invocation: true`） |
| **noodle** | https://github.com/poteto/noodle（966★） | **Go 的 agent 编排器**（多 agent、worktree、TODO、TUI），不是技能包 | `readme_noodle.md`；`.noodle.toml`、`adapters/`、`.agents/skills/` 约 30 个 |
| **brainmaxxing** | https://github.com/poteto/brainmaxxing（497★） | Claude Code 记忆库：markdown vault + 6 个 skills + 2 个 `.claude/hooks` | `readme_brainmaxxing.md`；`brain/principles/*` 16 条；`auto-index-brain.sh`、`inject-brain.sh` |
| **verification-skill-example** | https://github.com/poteto/verification-skill-example（304★） | 项目级 verification skill + 行为级 feature map 的示例（虚构 Atlas） | `readme_verification-skill-example.md`；`.cursor/skills/verify-atlas/SKILL.md` + `references/features/*.md`（约 30 个） |

### 4.2 逐项判定（落规则 / 技能 / 插件）

| 产出 | DSH 落点 | 判定 | 必做改造 |
|---|---|---|---|
| `poteto-mode`（主路由 + 22 playbooks + `worker.md` + `references/` + `scripts/`） | **技能目录**：`Note11Tpro\.dsh\skills\poteto-mode\SKILL.md`，同目录放 `playbooks/`、`references/`、`scripts/`、`worker.md` | **技能**（不是规则；也不足以做插件） | 1）把 Cursor 工具名改成 DSH 工具名（见 4.3）；2）`disable-model-invocation: true` 可以保留，但内部“route to other skills”要改成**用 `read` 读取 `../<name>/SKILL.md`**，因为 DSH 的 `skill` 工具拒绝加载被禁用技能；3）`custom mode` 的“常驻”DSH 没有，只能靠每次 `/poteto-mode` 或把少数默认行为写进 AGENTS.md；4）`poteto-agent` 的“启动子代理先读 worker.md”可以保留——DSH subagent 的 kickoff prompt 第一行写绝对路径即可 |
| 24 条 `principle-*` | 优先合并为 **1 个技能** `pstack-principles`（24 条正文放 references 或直接内联，按需加载）；其中 5–8 条最高频的短规则写进 AGENTS.md | **技能为主，规则为辅** | 不要 24 个顶层技能：虽然它们 `disable-model-invocation: true` 不占 catalog，但用户也不能用 `skill` 工具按需加载；合并后更好维护。若保留 24 个独立目录，主技能只能 `read` 它们 |
| `in-your-own-words`（322 字符）+ `poteto-mode` 首条“restate the goal” | **AGENTS.md 一条规则**（“开工前用一句话复述目标与最小改动，然后继续”）；`/in-your-own-words` 单独技能可选，不必默认安装 | **规则** | 这是“每次都要”的行为，写规则最省；不要做成技能（模型不会主动 load） |
| `how`（1228 字符） | `Note11Tpro\.dsh\skills\how\SKILL.md` + `references/`（explainer/explorer/critic prompts） | **技能** | 其中 spawn `Task`/`readonly` 的部分改成 DSH `subagent`（无 readonly 参数，用 prompt 约束 + 事后 `git status` 检查）；或简单问题直接在主会话读代码，避免子代理开销 |
| 其余 situational skills（`why`、`recall`、`reflect`、`correct`、`unslop`、`no-prose`、`tdd`、`technical-writing`、`show-me-your-work`、`benchmark-checklist` 等） | 按需搬迁到 `.dsh/skills/`；**先选 5–8 个高频**，不要全量 | **技能** | 全量 60 个目录可放，但不建议：维护成本高、多数绑定 Cursor 工具链；按“会不会在 DSH 里真的用到”筛 |
| `verification-skill-example`（`verify-atlas` + feature map） | **直接可用**：`Note11Tpro\.dsh\skills\verify-<app>\SKILL.md` + `references/features/*.md` | **技能（最推荐直接落地）** | 只需把虚构的 Atlas 换成真实项目；DSH 的 skill bundle 原生支持 `references/`，无需插件 |
| `brainmaxxing`（记忆 vault + 6 skills + 2 hooks） | 内容层（principles、brain/index.md 的思路）→ 技能/规则；**自动注入层不要重写**——本机已装 `dsh-memory-nexus`，它用 `agent/pre-step` 做每步注入，等价于 `inject-brain.sh` | **技能 + 已有插件** | `.claude/hooks/*.sh` 是 Claude Code 专属，DSH 没有同名 hook；要“自动注入 + 自动重建索引”只能走插件（或直接用 `dsh-memory-nexus`）。不要为 brainmaxxing 再写一个插件 |
| `noodle`（Go 编排器） | 不落成规则/技能；若要落地只能是**外部 CLI + 插件/子进程**，或把它的 skills 目录挑几个迁成 DSH 技能 | **暂不落地** | DSH 有 `subagent`、`goal`、`schedule`，但没有 noodle 那种多 agent 队列/worktree/状态机/TUI 编排器；把它的技能硬搬过来会得到“没有引擎的说明书” |
| `setup-pstack`（模型/推理预算 rule） | **不落成 AGENTS.md**。DSH 的模型选择在 profile 配置：`agent-default-model`（provider/model/reasoningEffort）与 `subagent-model-selection-settings.allowedModels`（本机只允许 `workbuddy-cn` + `cn:deepseek-v4.1-flash` 一个模型） | **配置层（不是规则/技能/插件）** | pstack 的“角色→模型”与多模型评审 panel 在 DSH 没有等价物：subagent 只允许白名单里的模型；要复刻必须改 profile 配置、放开模型白名单，甚至写插件。**本轮不做** |
| `automations/benny`（Slack/issue triage + reproduce） | Cursor-only（Automations + API + Bugbot）；DSH 有 `schedule`/`goal`，但没有等价集成 | **暂不落地**（将来作为插件/connector 候选） | 不要用规则伪装 automation：没有事件触发与外部 API 就不会自动发生 |
| `poteto-agent` / `comment-sicko` 两个子代理定义 | 作为 **subagent prompt 模板**写进技能/规则；DSH 的 `subagent` 没有“按类型注册子代理”的文件 | **技能/规则**（不是插件） | DSH 的 `subagent` 参数是 name/description/prompt/provider/model；在 prompt 里内联角色说明即可；若想固定成 preset，需改 `dsh-agent-preset` 配置（配置层，不是技能） |
| `/loop`、custom mode、`/deslop`（cursor-team-kit） | DSH 无对应：`/loop` ≈ `goal`/`schedule` 的组合但语义不同；`/deslop` 未随 pstack 发布；custom mode 常驻只能靠 AGENTS.md 或插件注入 | **不迁移/部分替代** | 不要承诺“pstack 全套在 DSH 原样可用” |

### 4.3 Cursor → DSH 适配对照（写技能时必须改的）

| Cursor 里的写法 | DSH 里的写法 | 说明 |
|---|---|---|
| `Task` / `subagent_type: generalPurpose` | `subagent`（异步返回 name，完成后通知）或 `subagent_fork`（继承当前上下文） | DSH 子代理没有 `readonly`、`environment`、`resume`；用 prompt 与事后检查代替 |
| `AskQuestion` | `ask_user_question` | 只在需要用户选择时用 |
| TodoWrite / 复制步骤进 todo | `todo_write` | DSH 有同名工具 |
| `Grep` / `Glob` | `grep` / `glob`（或 `ultra_grep` / `ultra_glob`） | 本机 `dsh-omnihands` 的 `ultra_*` 也可用 |
| `Read` / `Write` / `Edit` | `read` / `write` / `edit`（或 `ultra_files` / `ultra_write`） | 技能里引用文件用绝对路径或相对技能目录的路径 |
| `model:` 指定 Cursor slug | **删掉**；DSH subagent 模型受 `allowedModels` 限制（本机只 1 个） | 不能把 Cursor 模型名传给 DSH |
| `environment: "cloud"` / 云端 agent | DSH 无等价；跳过并说明 | 不要假装有 |
| `/name` 调用技能 | DSH 支持 `/name`（user-invocable 技能） | 但被 `disable-model-invocation: true` 的技能只能这样调用 |
| `~/.cursor/rules/*.mdc` 常驻规则 | `~/.dsh/AGENTS.md` 或工作区 `AGENTS.md` | DSH 不读 `.mdc`；必须转成 AGENTS.md |
| `.cursor-plugin/plugin.json` 的 `skills`/`agents` | DSH 的 `package.json` `dsh.bundle.patch` + `cordis.patch.yml`（若做插件）；若只是技能，直接放 `.dsh/skills` | 两者插件规范不同 |

### 4.4 一个重要的“不能照搬”

pstack 的 60 个技能里 **59 个** 标了 `disable-model-invocation: true`，只有 `setup-pstack` 是模型可调用的。这带来两个直接后果：

1. 在 DSH 里保持原样：它们**不会出现在模型的技能 catalog**，模型也不能用 `skill` 工具加载；用户输入 `/poteto-mode` 仍然可以注入正文（DSH 支持 `/name`）。因此“用户主动用”是可行的。
2. 但 `poteto-mode` 内部写着“route to other skills as the steps fire”——在 Cursor 里它可以让模型加载别的技能；在 DSH 里被禁用的技能**无法用 `skill` 工具加载**。所以必须二选一：**改用 `read` 读取对应 `SKILL.md`**（推荐，保留禁用、不占 catalog），或**去掉子技能的 `disable-model-invocation`**（模型可自动加载，但 60 条 catalog 常驻会占约 2–4k tokens/会话）。

---

## 5. 建议的最小落地包（仅建议，未执行）

### P0（改一个文件 + 建 2–3 个技能）

1. **AGENTS.md 追加**（工作区，约 10 行以内；现有 17988 字节，预算 65536 字节）：
   - 开工前用一句话复述“目标 + 最小改动”，然后继续，不要等确认；
   - 完成前用真实产物验证（运行功能/读实际值/看 diff），不以“编译通过/自述”代替；
   - 上下文将满时把原始材料交给 subagent，主线程只留摘要；
   - 同一错误第二次出现 → 把它改成可执行的检查（脚本/清单），不要只加一句提醒；
   - 非平凡任务先选 playbook（bug fix / feature / refactor / verify），不要直接动手。
2. **`.dsh/skills/poteto-mode/`**：改写版 `SKILL.md` + `playbooks/`（先搬 6–8 个最常用的：bug-fix、feature、refactoring、investigation、prototype、multi-phase-plan、shipping、opening-a-pr）+ `worker.md`；工具名按 4.3 替换；路由改为 `read` 文件。
3. **`.dsh/skills/pstack-principles/`**：把 24 条原则合并为一份正文（或 references 索引），`disable-model-invocation: true` 保留；在 `poteto-mode` 里通过 `read` 引用。

### P1（按需加）

4. **`.dsh/skills/how/`**：`SKILL.md` + `references/`（explain/explorer/critic prompts），改掉 `Task`/`readonly`。
5. **`.dsh/skills/verify-<app>/`**：从 `verification-skill-example` 复制结构，换成本项目真实 feature map；这是投入产出比最高的一项（已有现成模板，DSH 原生支持 `references/`）。
6. **`.dsh/skills/unslop/`** 或 **`no-prose/`**：只保留一个，用于文风清理；不要两个都装。

### P2（明确不建议现在做）

7. **不写插件**：记忆注入已有 `dsh-memory-nexus`；pstack 没有任何一项非它不可。
8. **不迁移 noodle / benny automations / setup-pstack 的模型规则**：成本高、DSH 缺等价引擎或集成；等有真实需求再做插件/外部 CLI。
9. **不把 60 个技能全量放入 catalog**：会稀释上下文；先 5–8 个。

### 生效与回滚（根据 README 的机制）

- 新增/修改 `.dsh/skills` 下的文件：watcher 会自动刷新 catalog，**无需重启 GUI**（根目录不存在时也会被轮询到出现）。
- 修改工作区 `AGENTS.md`：DSH 在下一次成功的文件操作后/下一次请求发现变更（不保证立即）；必要时新建会话或恢复会话对账。
- 以上都不需要改 profile、不需要重启；回滚=删除新增目录/撤销 AGENTS.md 段。

---

## 6. 证据与复现命令

### 6.1 读取/统计命令（PowerShell，可复现）

```powershell
# DSH 版本与安装路径
Get-Content '<HOME>\AppData\Local\Programs\deepSeek Harness\resources\app.asar\dsh\package.json' | ConvertFrom-Json | Select name,version
# profile bundles
Get-Content '<HOME>\.dsh\profiles\desktop\package.json' | ConvertFrom-Json | Select -Expand dsh
# 规则与技能目录
Test-Path '<WORKSPACE>\AGENTS.md'
Get-Item '<WORKSPACE>\AGENTS.md' | Select Length
Test-Path '<HOME>\.dsh\skills'; Test-Path '<HOME>\.agents\skills'
# 已装插件
Get-ChildItem '<HOME>\.dsh\profiles\desktop\node_modules' -Directory | Where-Object Name -match 'dsh-' | Select Name
```

### 6.2 pstack 统计（Node 一行，读本地快照）

```powershell
node -e "const fs=require('fs'),p='<WORKSPACE>/work/refs/poteto/raw/plugins/cursor-plugins/pstack/skills';const d=fs.readdirSync(p).filter(n=>fs.statSync(p+'/'+n).isDirectory());let dis=0;for(const n of d){const t=fs.readFileSync(p+'/'+n+'/SKILL.md','utf8');if(/disable-model-invocation:\s*true/i.test(t))dis++;}console.log({skills:d.length,disabled:dis,principles:d.filter(n=>n.startsWith('principle-')).length,playbooks:fs.readdirSync(p+'/poteto-mode/playbooks').length})"
```

输出（已核实）：`{skills: 60, disabled: 59, principles: 24, playbooks: 22}`。

### 6.3 原始来源与快照时间

- pstack 完整版：https://github.com/cursor/plugins/tree/main/pstack（本地 git 快照，`raw/plugins/cursor-plugins/pstack`，文件落盘时间 **2026-12-15 09:43–09:45 +08:00**）。
- pstack 精简版：https://github.com/poteto/plugins（`raw/plugins/poteto-plugins/pstack`，34 个 skills）。
- poteto 仓库清单：https://api.github.com/users/poteto/repos?per_page=100&sort=updated（`raw/repos.json`，落盘 **09:36:55 +08:00**，85 个仓库；stars：how 1130、noodle 966、elixirconf-2016 567、brainmaxxing 497、plugins 457、verification-skill-example 304）。
- how：https://github.com/poteto/how（`raw/readme_how.md`，09:43:28）。
- brainmaxxing：https://github.com/poteto/brainmaxxing（`raw/readme_brainmaxxing.md`；brain/、.claude/hooks/ 目录快照）。
- noodle：https://github.com/poteto/noodle（`raw/readme_noodle.md`；`raw/repos/noodle-main`）。
- verification-skill-example：https://github.com/poteto/verification-skill-example（`raw/readme_verification-skill-example.md`，09:43:58；tree 42 个条目）。

### 6.4 可信度标记

- **已核实（读了原文）**：DSH 三层机制与预算的 README 原文（0.3.0-rc.2 的 `dsh-agent-instructions`、`dsh-skill-filesystem`、`dsh-tool-skill`、`dsh-skill`、`dsh-system-prompt`、`dsh-plugin-manager`）；本机目录/文件/版本/当前 profile 配置；pstack 的 60/59/24/22 统计；`verify-atlas` 的 42 个条目；`brainmaxxing` 的 hooks 与 6 个 skills；`how` 的 explain/critique 描述。
- **二手转述/本地快照**：pstack、how、brainmaxxing、noodle、verification-skill-example 的正文来自快照（由主线程/其他子代理抓取，落盘 09:36–09:45），我读取的是本地副本；GitHub 上的最新版本可能已变。
- **未核实（未运行验证）**：DSH 插件热重载/重启的实际行为（只读 README）；DSH `/name` 调用在当前 GUI 中的确切体验；在新的 `.dsh/skills` 根目录不存在时 watcher 的轮询间隔；pstack 各技能在 DSH 里的实际效果（需要安装后跑评测）。
- **没拿到**：Cursor 的 `Task`/`AskQuestion`/`TodoWrite` 精确 schema；Cursor Automations/Bugbot 的内部接口；poteto 的 X/Twitter 原文（本轮未抓）；DSH 官方是否提供“技能常驻（custom mode）”的等价机制（目前未发现）。

---

## 7. 一句话给主线程

**pstack 在 DSH 的正确形态是“一套项目级技能 + 少量 AGENTS.md 规则”，不是插件。** 先把 `poteto-mode`（含 playbooks，改为 DSH 工具名、路由改 `read`）、`pstack-principles`（合并 24 条）和 `verify-<app>`（照 verification-skill-example 模板）落到 `Note11Tpro\.dsh\skills\`，把“复述目标 / 真实产物验证 / 上下文交给子代理 / 二次即检查”写进现有 AGENTS.md；`noodle`、`setup-pstack` 的模型规则、`automations/benny` 以及多模型评审面板明确不迁移。插件这一层目前**一项都不需要**。
