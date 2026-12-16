# 03 — poteto 的其他技能仓库与方法论（任务 C）

- 抓取时间：2026-12-15 09:38–09:52（Asia/Shanghai）= 2026-12-15 01:38–01:52 UTC。
- 任务范围：逐一读 poteto 的 how、noodle、brainmaxxing、verification-skill-example 的 README 与 SKILL.md，做机制拆解，并归纳跨仓库方法论与「规则 / 技能 / 程序插件」形态判定。
- 结论一句话：这四个仓库分别展示了四种层次——how 是纯 prompt 技能（并行探索 + 多模型批评）；noodle 是「技能即唯一扩展点」的 Go 编排框架（LLM 调度 + worktree + 合并队列）；brainmaxxing 是 markdown 记忆库 + 6 个技能 + Claude Code hooks 的记忆/自我改进包；verification-skill-example 是「项目本地验证 skill + 行为级 feature map」示例（驱动脚本被故意省略）。
- 证据等级约定：已核实 = 读了原文（下文引用路径均可回查）；二手 = 来自第三方转述；未核实 = 无法确认；没拿到 = 获取失败。本报告的所有结论若未特别标注，均为已核实（读了原文）。

## 0. 方法与证据

- GitHub API 元数据：https://api.github.com/repos/poteto/<repo>，抓取到 work/refs/poteto/raw/repos/<repo>.repo.json（mtime 01:41 UTC）。
- 文件树：https://api.github.com/repos/poteto/<repo>/git/trees/main?recursive=1，保存为 <repo>.tree.json；四个仓库均 truncated: false。
- 原文内容：https://raw.githubusercontent.com/poteto/<repo>/main/<path>，用 curl.exe 逐文件保存到 work/refs/poteto/raw/repos/<repo>/<path>。
- 抓取清单：work/refs/poteto/raw/repos/download-list.json，共 138 个文件：how 7、noodle 61、brainmaxxing 33、verification-skill-example 37。另补抓 noodle 的 CHANGELOG.md、docs/concepts/{adapters,runtimes,events}.md、docs/reference/configuration.md、docs/getting-started.md 6 个文件，合计 144 个。
- 依任务说明本机对 github.com 的 web_fetch 会被 SSRF 拦截；本次没有使用 web_fetch，全部 GitHub 内容均通过 curl.exe 获取。没有修改任何 DSH 配置、没有安装任何东西。
- 已核实到的主要数字（抓取时 API 值）：how 1130 star / 61 fork；noodle 966 star / 104 fork；brainmaxxing 497 star / 25 fork；verification-skill-example 304 star / 31 fork；四个默认分支均为 main。

| 仓库 | 抓取时 star | 默认分支 | 抓到的原文范围 | 覆盖说明 |
|---|---|---|---|---|
| how | 1130 | main | 6 个 .md + .cursor-plugin/plugin.json | 全部 .md（6）均读到 |
| noodle | 966 | main | 61 个核心文件，另补 6 个文档 = 67 | 仓库共 678 个 .md / 1367 个 blob；未全量抓（大量 react-best-practices references 等） |
| brainmaxxing | 497 | main | 28 个 .md + 5 个 hook/脚本/配置 = 33 | 全部 .md（28）均读到 |
| verification-skill-example | 304 | main | 37 个 .md | 全部 .md（37）均读到 |

## 1. poteto/how

### 1.1 一句话定位

一个 Cursor 插件，添加 /how 技能：回答「这个子系统 / 功能 / 流程是怎么工作的」，让 agent 以「刚加入团队的高级工程师」为读者产出架构解释；可选再跑一轮多模型架构批评。作者署名 Lauren Tan，版本 0.1.0，MIT。

### 1.2 目录结构（已核实）

~~~text
how/
├── .agents/                     # .agents/skills 是指向 skills 的符号链接（tree 中 mode=120000, size=9）
├── .cursor-plugin/
│   └── plugin.json              # name=how, version=0.1.0, keywords=[explanation, architecture, ...]
├── LICENSE
├── README.md                    # 1834 字节
└── skills/how/
    ├── SKILL.md                 # 7543 字节
    └── references/
        ├── explainer-prompt.md
        ├── explorer-prompt.md
        ├── critic-prompt.md
        └── critique-rubric.md
~~~

### 1.3 机制拆解

- 两种模式：Explain（默认）与 Critique；由用户问题自动判定。
- 复杂度分流（SKILL.md Step 1）：单模块 / 小工具 / 窄问题判为 Simple → 不派 explorer，单个 agent 直接探索并解释（Step 2b）；跨文件/跨服务的子系统、横切功能、整体架构判为 Complex → 先并行 explore 再合成（Step 2a）；原文「When in doubt, lean toward the simple path」。
- Complex 拆解：把问题拆成 2–4 个并行的探索角度（例如数据模型、渲染管线、滚动/测量基础设施），同一条消息里发出所有 explorer；每个 explorer 都拿 references/explorer-prompt.md 的基础 prompt + 自己的角度。
- explorer 子代理参数：subagent_type: generalPurpose、model: gpt-5.4、readonly: true；输出固定结构：Components Found / Flow / Files Read / Boundaries / Non-Obvious Things / Open Questions。
- explorer 的硬性要求：先 Glob/Grep 找入口，沿调用链读实际代码，不靠文件名猜；「直到能不加含糊地讲清 input→output 全路径才停」；追不到就明说，不许编。
- 合成：explorer 全部返回后，再派一个 generalPurpose 子代理（claude-opus-4.6、readonly），把重叠与矛盾合并、必要时自己读代码校验，产出人读的解释（Step 3）。
- 输出格式（explainer-prompt.md）：Overview → Key Concepts → How It Works → Where Things Live → Gotchas；说明「不是每节都需要」；How It Works 最长；可用 mermaid/ASCII 图但「diagram should clarify, not decorate」；沟通风格要求具体（例如「Say 'the ComposerService calls StreamHandler.begin()' not 'the service delegates to the handler'」）。
- Critique 模式：先完整跑 Explain（理解先于批评），然后并行派 Critic A/B/C，分别用 claude-opus-4.6、composer-2、gpt-5.4（原文注明这是起点，可升级到同模型家族更高推理档）；每个 critic 拿到解释、文件路径与 critique-rubric.md。
- Critique rubric 的 6 个透镜：Abstraction Fit、Data Model、Boundary Discipline、Evolution Readiness、Complexity vs. Value、Consistency；每个 finding 必须给出严重级（structural / concern / observation）、组件、证据（指具体代码，禁止空断言）、影响。
- Lead 判定：把发现分到 Act on / Consider / Noted / Dismissed 四档，并先呈现解释再呈现批评结论（「解释应能独立成立」）。
- 整个机制没有一行代码：没有循环、没有 driver、没有 hook；纯 SKILL.md + 4 个 prompt 模板，靠宿主的 Task/subagent 能力运行。

### 1.4 适用场景

接手陌生 codebase 的架构理解、子系统/功能流程讲解、onboarding 文档化、架构评审前的理解阶段；Complex 且有并行探索价值时收益最大。

### 1.5 依赖与限制

- 依赖 Cursor 的 plugin 机制（.cursor-plugin/plugin.json）与 Task 子代理能力：原文指定了 subagent_type: generalPurpose、readonly: true 与具体模型 id（gpt-5.4、claude-opus-4.6、composer-2）。
- 限制：模型名与参数是宿主/时点相关的硬编码（2026-12）；在没有对应模型或多模型并行能力的宿主里需要改 prompt。
- 纯文本，无脚本；不提供任何验证/测试工具，也不保证引用正确（靠 explorer 读代码）。
- critique-rubric 明确要求「If the architecture is sound, say so. An empty critique is a valid outcome」，以及避免 line-level review、避免「could use more abstraction」这类无证据建议。

### 1.6 可复用点（对 DSH 的启发，判断性）

- 「80/20 分流」：简单问题不并行，复杂问题才拆 2–4 个角度 —— 可直接借鉴为探索型 skill 的成本控制。
- explorer/explainer/critic 三角色的 prompt 模板分文件存放（references），按需加载，避免主 SKILL.md 膨胀。
- 批评的 rubric、严重级、证据要求、四档 lead 判定，可作为「多视角评审」技能骨架；但跨模型评测在 DSH 需宿主支持多个 subagent 模型。
- 输出格式（Overview/Key Concepts/How It Works/Where Things Live/Gotchas）可直接作为解释类技能模板。

### 1.7 证据链接

- https://github.com/poteto/how/blob/main/README.md
- https://github.com/poteto/how/blob/main/skills/how/SKILL.md
- https://github.com/poteto/how/blob/main/skills/how/references/explainer-prompt.md
- https://github.com/poteto/how/blob/main/skills/how/references/explorer-prompt.md
- https://github.com/poteto/how/blob/main/skills/how/references/critic-prompt.md
- https://github.com/poteto/how/blob/main/skills/how/references/critique-rubric.md
- https://github.com/poteto/how/blob/main/.cursor-plugin/plugin.json

## 2. poteto/noodle

### 2.1 一句话定位

「skill-based agent orchestration」框架，用 Go 写：你只写技能（markdown 流程），Noodle 的 loop 负责调度、在隔离 git worktree 中执行、串行合并。定位是「让技能自己跑起来」。

### 2.2 目录结构（顶层，已核实）

~~~text
noodle/
├── .agents/skills/          # 29 个技能，每个 <name>/SKILL.md（含 noodle 本体、schedule、execute、quality、reflect、plan、review、ruminate、meditate、skill-creator 等）
├── .noodle.toml             # 仓库自己的配置（routing/skills/agents/adapters/runtime）
├── INSTALL.md               # 9 步安装向导
├── README.md
├── CLAUDE.md                # 项目级规则（brain、worktree、构建、跨平台、无兼容垫片）
├── CHANGELOG.md             # 107KB
├── docs/                    # VitePress 文档：concepts / cookbook / reference
├── defaults/                # 默认 backlog 适配器脚本
├── adapter/ adapters/       # 适配器
├── loop/ dispatcher/ runtime/ server/ skill/ ...  # Go 实现
├── brain/                   # 记忆库（本仓库自用）
├── cmd_*.go / main.go       # CLI
└── pnpm-lock.yaml / package.json  # 文档站与脚本
~~~

（.agents/skills 下 29 个 SKILL.md；整个仓库 678 个 .md、1367 个 blob。）

### 2.3 机制拆解（核心）

#### 2.3.1 Loop 六步（docs/concepts/scheduling.md）

1. Brief：把当前项目状态收集成 mise（法餐术语 mise en place；.noodle/mise.json）：backlog、active_summary、resources、recent_history、task_types、routing、warnings。
2. Schedule：调度本身是 skill（.agents/skills/schedule/SKILL.md）；调度 agent 读 mise，把决定写成 orders 到 .noodle/orders-next.json。
3. Validate：校验 orders 是否符合技能注册表，原子提升为 .noodle/orders.json。
4. Dispatch：每个 pending stage 派生一个 agent 会话。
5. Execute：agent 在隔离 worktree 中读 skill prompt 执行。
6. Merge：完成后改动合并回主分支；合并串行化避免冲突；失败标 failed 可重试。

loop 持续运行并响应文件变化（orders-next.json 或 control.ndjson 变更立即触发一轮）。

#### 2.3.2 技能是唯一扩展点

- 技能 = 含 SKILL.md 的目录；body 就是 agent 的指令，frontmatter 是元数据。
- 两类技能（docs/concepts/skills.md）：无 schedule: = 通用技能，由 agent 直接调用；有 schedule: = 任务类型（task type），会被调度 agent 在 task_types 里看到并排进流水线。
- schedule 的值是散文，不是 cron：调度 agent 用判断评估条件（如「When backlog items with linked plans are ready for implementation」）。
- 技能发现：默认扫 .agents/skills/；[skills] paths 按顺序匹配，first match wins（可覆盖内置技能）。
- 技能组合：可在技能里调用其他技能（Skill(name)）；顺序通过 schedule 表达，不靠硬编码编排。
- 技能解剖（skill-authoring.md）：SKILL.md（frontmatter + 正文）+ 可选 references/、scripts/、assets/；三层加载：元数据常驻、触发后读 body、references/scripts 按需加载。建议 SKILL.md < 500 行。

#### 2.3.3 Orders / Stages / 并发分组

- order = id、title、rationale、可选 plan、stages[]。
- stage = do（任务键/技能名）、prompt、with（provider）、model、runtime（process/sprites）、group、extra_prompt。
- 默认串行；同 group 的 stage 并行，全部完成再进入下一组。
- 路由：每个 stage 可指定 provider/model/runtime；调度 agent 可为不同 stage 选不同模型（分析用强模型、跑测试用便宜模型）。
- One Plan at a Time（schedule SKILL.md）：优先完成一个 plan 的所有剩余 phase；被阻塞就空转而不是切 plan；共享基础设施订单可并行。

#### 2.3.4 并发与隔离

- 多个 agent 并行，各在自己的 git worktree；[concurrency] max_concurrency 控制上限。
- 完成后进入 merge queue，串行合并；失败阶段标 failed 可重试。
- execute 技能强调：绝不在 main 上编辑；noodle worktree create/merge；不在 worktree 里 cd（worktree 被删会导致会话死亡）。

#### 2.3.5 三种模式 = 信任旋钮（docs/concepts/modes.md）

| | Schedule | Dispatch | Merge |
|---|---|---|---|
| auto | 自动 | 自动 | 自动 |
| supervised | 自动 | 自动 | 人 |
| manual | 人 | 人 | 人 |

同一套 loop/skill/agent，只是谁触发不同；成熟项目 auto，新项目 supervised，关键设施 manual。

#### 2.3.6 安装 / 配置依赖（INSTALL.md、.noodle.toml）

- 安装 Go 二进制（macOS brew poteto/tap/noodle；Linux/Windows 下载 release），noodle --version 验证。
- 安装 noodle 技能 3 个文件到 .agents/skills/noodle/...；生成 .noodle.toml（Claude 或 Codex 二选一）；下载 defaults/adapters/backlog-{sync,add,done,edit} 到 adapters/；把 .noodle/ 加入 .gitignore；写 schedule 与 execute 技能；建 todos.md；可选安装 brainmaxxing。
- 仓库自身 .noodle.toml：provider = claude，model = claude-opus-4-6；agents.claude.args = [--dangerously-skip-permissions, --verbose]；agents.codex.path = ~/.codex；runtime.default = process；sprites 被注释、sprite_name = noodle-dev；backlog 适配器是 go run adapters/main.go ...。
- schedule 技能原文明确：所有 stage 都设 runtime 为 process；「The sprites runtime is still WIP and should not be used yet.」
- 依赖：Claude Code / Codex CLI（agents 配置目录）、git worktree、tmux（docs 的调试表用 tmux ls 查会话）；云 runtime sprites 为 WIP。

#### 2.3.7 技能库清单（29 个，SKILL.md 都在已抓范围内）

adversarial-review、ast-grep、brain、codex、commit、debugging、execute、find-skills、frontend-design、go-best-practices、interaction-design、make-interfaces-feel-better、meditate、noodle、oops、plan、quality、react-best-practices、refine、reflect、review、ruminate、schedule、skill-creator、testing、todo、ts-best-practices、unslop、worktree。

其中 skill-creator 的开头与措辞（Guide for creating or updating skills — specialized knowledge, workflows, and tool integrations packaged for Claude）与 Anthropic 的 skill-creator 高度相似；noodle 的 thinking-in-noodle.md 也推荐安装 Anthropic 的 skill-creator（npx skills add https://github.com/anthropics/skills --skill skill-creator）。来源是否逐字一致未核实，此处只记录相似。

#### 2.3.8 关键技能行为要点（原文）

- schedule：Read .noodle/mise.json, write .noodle/orders-next.json；绝不直接写 orders.json；noodle schema mise / schema orders 是 schema 真源；「Operate fully autonomously. Never ask the user」；无活可干也要写空的 orders 数组（防止 hot-loop）；按 recent_events 判断（事件是 context，不是 command）；失败 2 次以上要拆/撤；每个 order 必须写 rationale 引用原则；默认设 runtime。
- execute：Scope → Decompose（一个函数/类型 + 测试，或一个 bug fix，独立可编译，一个 conventional commit）→ Implement（worktree 优先）→ Verify（完整套件，见 references/verification.md）→ Commit（<type>(<scope>): <description>，可带 Refs: #<id>）→ Yield（noodle event emit ... stage_yield，否则中断的工作会丢）；委派规则：单改动自己干、2+ 独立改动派 sub-agent、2+ 可并行 phase 用 team、机械性工作可交 Codex（不做架构决策）；范围纪律：只改范围内，发现写进 quality 备注。
- quality：读 brain/principles.md；检查范围（对照 plan phase 的 diff）；跑 go vet/go test；原则合规；新行为必须有新测试且断言结果；运行时验证；通过 noodle event emit stage_message 输出 blocking: false/true 和可行动的自然语言；非阻塞问题落 backlog。
- plan：Step 0 复杂度分诊（1–2 文件 obvious → 不用计划）；读 principles（不凭记忆）；AskUserQuestion 明确范围；用子代理探索；找/装领域技能；写 brain/plans/NN-slug/overview.md + phase 文件；phase 大小：每个 phase 1 个函数/类型+测试、最多 2–3 文件，偏好 8–10 个小 phase；overview 必须含 Context/Scope/Constraints/Applicable skills/Phases/Verification；phase 必须有 Back-link/Goal/Changes/Data structures/Verification；不用 plan mode 做 plan-only 技能；写好后自检：至少引用 2 条 brain 原则、phase 不超 3 文件/5 测试、phase 里不出现代码块；不实现。
- testing：bug 优先：复现 → 写失败测试 → 先提交失败测试（test: reproduce #issue）→ 修 → 验证 → 再提交修复；使用目录式 fixture；命令 pnpm test / pnpm check / pnpm lint:arch / go test -race 等。
- debugging：复现 → 读错误 → 重启 bug 先疑状态而不是代码 → 二分隔离 → 找到根因 → 修复并验证 → 「Check for the pattern」同类修复/使其不可能；反模式：绕过 flag、重试循环、散弹式调试、无理由加 guard；修完要沉淀（brain/skill/todo）。
- brain/meditate/reflect/ruminate：noodle 自带了一版与 brainmaxxing 高度同构的记忆循环（brain SKILL 3.5KB、reflect 2.9KB、meditate 4.3KB、ruminate 5.7KB），并接上 schedule: 字段使其自动运行。

### 2.4 适用场景

多 agent 并行开发、把 backlog 自动拆解/调度、需要「技能自己跑」且想要隔离 worktree + 串行合并的项目；适合已用 Claude Code/Codex 并想放大规模的开发者（FAQ 原话）。

### 2.5 限制与未核实

- 不能脱离宿主 CLI：需要 Claude Code 或 Codex 的 adapter/配置；自然语言 schedule: 的判定由 LLM 完成，不可严格预测（文档也建议从模糊开始、观察后再收紧）。
- sprites 云 runtime 明确 WIP（原文）。
- 我没有运行 noodle（不安装、不改配置）——行为描述均来自原文，不是实测。
- 仓库有 678 个 .md，我只读了核心 67 个；未读的大部分是 react-best-practices 的引用文件。

### 2.6 可复用点（判断性）

- 「调度也是 skill」+「loop 必须由程序提供」的分层非常清楚：声明式 schedule 字段 → LLM 调度 → 程序执行/隔离/合并。这可以直接对照 DSH 的 skill/工具边界。
- schedule: 三定位模式（Primary / Follow-up / Standalone）与 stages/groups 依赖图，比传统 workflow 语法更轻；但代价是不可预测与调试靠 trace（recent_events）。
- 「One Plan at a Time」「失败 2 次就拆」「每个 phase ≤2–3 文件」「8–10 小 phase」是可直接引用的经验阈值（原文数字）。
- 「技能正文教怎么做，order 说明做什么」的分工，以及 extra_prompt 注入 phase 上下文，适合大型任务分解。

### 2.7 证据链接

- https://github.com/poteto/noodle/blob/main/README.md
- https://github.com/poteto/noodle/blob/main/INSTALL.md
- https://github.com/poteto/noodle/blob/main/docs/introduction.md
- https://github.com/poteto/noodle/blob/main/docs/thinking-in-noodle.md
- https://github.com/poteto/noodle/blob/main/docs/concepts/skills.md
- https://github.com/poteto/noodle/blob/main/docs/concepts/scheduling.md
- https://github.com/poteto/noodle/blob/main/docs/concepts/modes.md
- https://github.com/poteto/noodle/blob/main/docs/concepts/brain.md
- https://github.com/poteto/noodle/blob/main/docs/cookbook/self-learning.md
- https://github.com/poteto/noodle/blob/main/docs/cookbook/minimal-noodle-loop.md
- https://github.com/poteto/noodle/blob/main/.agents/skills/noodle/SKILL.md
- https://github.com/poteto/noodle/blob/main/.agents/skills/noodle/references/skill-authoring.md
- https://github.com/poteto/noodle/blob/main/.agents/skills/schedule/SKILL.md
- https://github.com/poteto/noodle/blob/main/.agents/skills/execute/SKILL.md
- https://github.com/poteto/noodle/blob/main/.agents/skills/quality/SKILL.md
- https://github.com/poteto/noodle/blob/main/.agents/skills/plan/SKILL.md
- https://github.com/poteto/noodle/blob/main/.agents/skills/testing/SKILL.md
- https://github.com/poteto/noodle/blob/main/.agents/skills/debugging/SKILL.md
- https://github.com/poteto/noodle/blob/main/.noodle.toml

## 3. poteto/brainmaxxing

### 3.1 一句话定位

「stupid simple persistent memory and skill improvement」：一个 Obsidian 兼容的 markdown 记忆库（brain/），16 条工程原则 + 6 个技能（brain、reflect、meditate、ruminate、plan、review）+ 2 个 Claude Code hooks，让 agent 跨会话记住项目知识并持续改进技能。

### 3.2 目录结构（已核实）

~~~text
brainmaxxing/
├── README.md
├── CLAUDE.md                       # 8 行：Read first / Write / Structure / Maintain
├── .agents/skills/
│   ├── brain/SKILL.md              # 记笔记的读写规范
│   ├── reflect/SKILL.md            # 每会话反思
│   ├── meditate/SKILL.md + references/agents.md + scripts/snapshot.sh
│   ├── ruminate/SKILL.md + scripts/extract-conversations.py
│   ├── plan/SKILL.md
│   └── review/SKILL.md
├── .claude/
│   ├── settings.json               # hooks 配置
│   └── hooks/
│       ├── inject-brain.sh         # SessionStart 时读入 brain/index.md
│       └── auto-index-brain.sh     # PostToolUse(brain/) 时重建 index
├── brain/
│   ├── index.md                    # 根索引（wikilinks）
│   ├── principles.md               # 原则索引
│   ├── principles/*.md             # 16 条原则
│   ├── plans/index.md
│   └── (codebase/ 等由项目自行生长)
└── brainmaxxing.png
~~~

### 3.3 机制拆解

#### 3.3.1 记忆库结构与规则（brain/SKILL.md）

- brain/ 是 Obsidian vault：index 只放 wikilink、不内联内容；一主题一文件；文件名小写连字符；brain/index.md 是根，所有文件必须可达；每篇 < ~50 行；无 Obsidian frontmatter。
- 「Quality bar」入口：写之前问「Does this genuinely improve how the system operates?」，否就不写。
- Durability Test：问「Would I include this in a prompt for a different task?」——是 → 写 brain；否（计划专属/技能问题/后续工作）→ 分别去计划文档/技能文件/todo。
- 「Read first」写之前读 index 与对应入口；Maintenance：删过时、合并重叠。

#### 3.3.2 六个技能

- brain：读写 brain 的规范（结构、wikilinks、风格、耐久测试、维护）。
- reflect（约 60 行）：读 index → 扫对话找 7 类信号（错误与纠正、用户偏好、代码库知识、工具怪癖、决策与理由、技能执行摩擦、可自动化的重复步骤）→ 跳过琐碎/已记录 → 路由；「若可做成 lint/脚本/元数据/运行时检查就结构化，不写 brain 笔记」（引用 encode-lessons-in-structure）→ 更新 index。输出 Reflect Summary（Brain/Skills/Structural/Todos）。
- meditate（约 75 行）：先 snapshot.sh 把 brain/ 与 .agents/skills/ 各拍成单文件；Auditor 子代理审计陈旧/冗余/低价值/冗长/孤岛（<3 actionable 则跳过下一步）；Reviewer 子代理做 synthesis/distillation/skill review；然后应用修改（删过期、合并冗余、压缩冗长、加 wikilinks、提取新原则、改写 CLAUDE.md、删过期记忆）。新原则要求：独立、有 ≥2 条笔记佐证、可行动。
- ruminate（约 93 行）：定位 ~/.claude/projects/-<cwd-with-dashes>/ 的会话目录 → extract-conversations.py 解析 JSONL 并分批 → 创建 N 个并行分析 agent（TeamCreate；每批一个）→ 按频率/事实正确性/影响过滤 → 呈现表格（finding / frequency-evidence / proposed action）→ 用户批准后应用 → 清理临时目录。
- plan（156 行）：Step 0 复杂度分诊；读取全部 principles（不许凭记忆）；AskUserQuestion 澄清范围；子代理探索；找/装领域技能；写 brain/plans/NN-slug/overview.md + phases；phase 大小同 noodle（1 函数/类型+测试、2–3 文件、8–10 小 phase）；overview/phase 必填字段；验证策略要求 Static + Runtime 两段；不实现；提问用选项。
- review（127 行）：读 principles；按改动大小自动选 BIG/SMALL 模式；BIG 用子代理探索，SMALL 主上下文直接读；按顺序过 Scope → Architecture → Code Quality → Tests → Performance → Principle Compliance；每个 issue 编号、给严重级与 2–3 个带字母的选项（含 do nothing）、推荐并与原则对应；最后 Verdict：Accept / Accept with notes / Revise。

#### 3.3.3 16 条原则（已全部读到）

foundational-thinking（结构决策看 option value；先定数据结构、脚手架先行）、redesign-from-first-principles（不把变化焊上去，按从一开始就有这个需求来设计）、subtract-before-you-add（先减后加）、outcome-oriented-execution（面向可验证终态，允许计划化的中间破坏）、experience-first（体验是产品）、exhaust-the-design-space（无先例时 2–3 个竞争原型）、boundary-discipline（校验/错误处理在边界，业务逻辑纯函数）、make-operations-idempotent（幂等、崩溃重启可收敛）、migrate-callers-then-delete-legacy-apis（先迁调用方再删旧 API；该文件已下载但本报告未逐字引用）、serialize-shared-state-mutations（共享可变状态必须结构化串行/隔离）、prove-it-works（直接验证真实事物，只看产物不看自述）、fix-root-causes（追根因；重启 bug 先疑状态）、cost-aware-delegation（为委派设预算、前置上下文、硬性限范围）、guard-the-context-window（隔离大负载、别读用不上的、常用模板内联）、never-block-on-the-human（可逆就做，不可逆才确认）、encode-lessons-in-structure（重复第二次的指令优先变机制）。

#### 3.3.4 hooks（程序部分，必须是 Claude Code 机制）

- .claude/settings.json：SessionStart（startup|resume）→ inject-brain.sh；PostToolUse，matcher brain/ → auto-index-brain.sh。
- inject-brain.sh：若 brain/index.md 存在，输出标题 + cat index（把「有哪些知识」注入会话）。
- auto-index-brain.sh：cat 掉 hook 输入；比较 brain 下 .md（除 index）与当前 index 的 wikilinks；不同则重建：按顶层目录分组、生成 # Brain / ## <Dir> / - [[path/without/ext]]；无 LLM 描述。
- snapshot.sh：find + sort，把目录下所有 .md 以 === path === 分隔拼成单个快照文件。
- extract-conversations.py：解析 Claude 会话 JSONL 并分批（5513 字节，未逐字读全）。

### 3.4 适用场景

用 Claude Code 做长期项目、需要跨会话记住项目知识与纠正、想让技能/原则随经验演化。README 明说：只需要 /reflect 就有大部分价值，其它可不用。

### 3.5 依赖与限制（已核实）

- 强绑定 Claude Code 的工具名与机制：TaskCreate/TaskUpdate/TaskList、AskUserQuestion、general-purpose 子代理、TeamCreate、~/.claude/projects/... 会话目录、.claude/settings.json hooks。
- hooks 用 bash 脚本（Windows 原生无 bash 时会受限），ruminate 用 python3。
- 安装是「告诉 Claude Code 去装」：复制 brain/、复制 6 个技能、复制 hooks 并 merge settings、把 CLAUDE.md 的 4 条指令 append 到项目 CLAUDE.md —— 不是自带安装脚本/插件清单（无 plugin.json）。
- 没有程序化验证「记忆是否被读到」；注入靠 hook 输出，是否遵守靠模型。
- 依赖用户主动跑 reflect/meditate/ruminate（或另行加 schedule 字段接入 noodle）。

### 3.6 可复用点（判断性）

- 记忆内容与读取动作分离：brain 是纯文件，读取靠 CLAUDE.md 规则 + hook 注入 index；写入靠技能流程；维护靠 meditate。这在任何宿主（含 DSH）都能用纯文件 + 一条「先读 index」的规则 + 一个启动注入钩子实现。
- 学习路由（brain / skill / structural / todo）与 Durability Test 是可直接照搬的判断法。
- 「encode lessons in structure」：重复指令优先变 lint/脚本/元数据/运行时检查 —— 与 DSH 插件/工具边界直接对应。
- 直接可抄的文件：brain 的 5 条写作规则、reflect 的路由表、meditate 的 quality bar 与「≥2 条佐证才能提原则」、ruminate 的过滤三问。

### 3.7 证据链接

- https://github.com/poteto/brainmaxxing/blob/main/README.md
- https://github.com/poteto/brainmaxxing/blob/main/CLAUDE.md
- https://github.com/poteto/brainmaxxing/blob/main/.agents/skills/brain/SKILL.md
- https://github.com/poteto/brainmaxxing/blob/main/.agents/skills/reflect/SKILL.md
- https://github.com/poteto/brainmaxxing/blob/main/.agents/skills/meditate/SKILL.md
- https://github.com/poteto/brainmaxxing/blob/main/.agents/skills/ruminate/SKILL.md
- https://github.com/poteto/brainmaxxing/blob/main/.agents/skills/plan/SKILL.md
- https://github.com/poteto/brainmaxxing/blob/main/.agents/skills/review/SKILL.md
- https://github.com/poteto/brainmaxxing/blob/main/brain/principles.md
- https://github.com/poteto/brainmaxxing/blob/main/brain/principles/prove-it-works.md
- https://github.com/poteto/brainmaxxing/blob/main/brain/principles/encode-lessons-in-structure.md
- https://github.com/poteto/brainmaxxing/blob/main/.claude/settings.json
- https://github.com/poteto/brainmaxxing/blob/main/.claude/hooks/inject-brain.sh
- https://github.com/poteto/brainmaxxing/blob/main/.claude/hooks/auto-index-brain.sh

## 4. poteto/verification-skill-example

### 4.1 一句话定位

一个故意虚构（Atlas / Harbor Labs）的私有参考示例：为一个大型桌面应用写的「项目本地验证技能」+ 行为级 feature map；驱动脚本被故意省略，只保留命令面、流程与证据标准。README 明说「Nothing here is a real product... The shape is what matters」。

### 4.2 目录结构（已核实）

~~~text
verification-skill-example/
├── README.md
└── .cursor/skills/verify-atlas/
    ├── SKILL.md                          # 104 行：launch, doctor, drive, prove, clean up
    └── references/features/
        ├── README.md                     # 索引、约定、sweep 顺序、proof 标准、四段式契约
        ├── <34 个 feature 文件>.md        # 每文件四段 H2
        └── multi-surface-journeys.md
~~~

（37 个 .md 全部读到；references/features/ 下 35 个 .md = 1 个 README + 34 个 feature 文件。）

### 4.3 机制拆解

- README 的立场：为什么不用 wiki？「A wiki is great for humans. Agents pay for every token they reread.」skill + feature map 优点：Scoped（只开受测 feature 文件）、Actionable（每文件回答同样四个问题）、Sweepable（features/README.md 是从上到下的回归顺序）、Maintained as code（漂移与 UI 改动同一 PR 修）。
- SKILL.md frontmatter：name: verify-atlas、disable-model-invocation: true（禁止模型自动调用，必须显式触发）；description 写「Drive the Atlas workspace UI ... via CDP. Use for screenshots、clicks、sending messages、accessibility-tree inspection、JS evaluation、visual-state checks」。
- checkout 隔离：test -f .git && echo checkout 判断隔离 checkout；主工作区用 CDP 9222（共享 user-data-dir）；隔离 checkout 每条命令都要 --checkout，端口与 user-data-dir 自动派生，避免与用户主会话打架/污染登录态；从 checkout 里不带 --checkout 也没有显式 --cdp 会被拒绝。
- doctor 先决条件：报告 checkout context、CDP 端口归属、watcher 是否活着、构建新鲜度；「A video against a stale bundle is not evidence.」
- 命令面：Inspection（info/snapshot/screenshot/components）、Navigation（home/new-session/select-project/select-runtime/scroll）、Interaction（send/click/click-xy/aria-click/type/press/eval/upload-image/add-context/feature-flag）、Performance（trace/profile/record/perf-metrics/wait-settle）、Streaming（console/network-log/network-summary）、Health & cleanup（doctor/cleanup/watch --restart）。
- Proof bar（原文，硬标准）：不交「look, it opens」；必须走生产用户路径并展示怀疑者会接受的可观察结果；用 eval 是在用户路径之后查状态而不是调用内部 handler 作为主证明；同一段录制里展示触发 + 稳定终态；验证副作用（DOM 属性、剪贴板、network/RPC log、文件内容、reload/switch-away round-trip）而不只是像素。
- 覆盖要求：读 features/ 下对应文件；每条可达入口、模式、启用的 gate 变体，以及 change 可能影响的 success / cancel / error / empty / persistence 路径；广域回归自上而下走 README，最后走 multi-surface-journeys.md。
- 驱动约定：优先 ARIA label、data-component、data-action-id、data-message-*，class 是 fallback；流式非确定 → wait-settle 等可观察终态而非固定 sleep；优先 press（注册 chord）而非坐标点击；不要通过 eval 调 atlas.*；gate 用 feature-flag；OS 文件拖放、原生右键菜单、系统浏览器登录视为 manual。
- Feature file 契约（entry contract）：每文件固定四个 H2 —— Sub-features、How to get to it (user POV)、Driving it with control-atlas、Gotchas。文件保持行为级、短到不用读源码就能执行；某一节开始需要自己的前置条件时拆文件。
- features/README.md 还规定：baseline preconditions（已登录构建、doctor 无 STALE BUILD、checkout 必带 --checkout、关 dev overlay、别动无关 feature flag）、proof/skip reporting（不可达路径要指明是账号/OS/授权/原生驱动阻挡，并覆盖最接近的真实路径）、mock 只在「生产边界的同一边」且外部依赖不可用时才算，跳过 renderer/workbench/RPC/persistence/tool path 的不算。
- 样本覆盖（34 个 feature）：account & chrome、left rail & sessions、prompt & replies、layout & navigation、source control、app panes、hosted & remote、preferences & extensibility、system UX + 跨表面 journeys。

### 4.4 适用场景

桌面/大型 UI 应用的行为级回归验证技能；想要「agent 自己用 driver 跑 e2e 并给出可信证据」的团队；也适合作为「把 app 的行为地图写成可被 agent 扫读/执行的文件」的模板。

### 4.5 依赖与限制（已核实）

- 示例性质：README 明说 control-atlas.mjs 被故意省略（「Driver scripts are intentionally omitted... usage only」），所以无法执行任何验证命令；我也没有运行任何东西。
- 依赖 CDP 驱动的桌面应用、--checkout/检查 user-data-dir 的驱动实现、feature flag 系统与稳定的 data-* 测试点。
- 语言/模型无关的约定很硬：proof bar 与四段式是人工可读的规则，但执行依赖外部 driver。
- SKILL.md 使用 disable-model-invocation: true —— 依赖宿主支持这个 frontmatter 字段（Cursor 语义）。

### 4.6 可复用点（判断性）

- 「feature map 不是 wiki」：每文件四问 + 单一索引 + sweep 顺序 + 与 UI 改动同 PR 维护 —— 可以直接作为 DSH 里 UI 验证技能或项目文档的技能结构。
- Proof bar（触发+终态、副作用而非像素、doctor 检查新鲜度、mock 边界）可原文级别复用到验收标准。
- 「stale bundle 不算证据」「固定 sleep 要换成 wait-settle」「eval 只用来查状态不给主证明」是可直接采用的防伪验证规则。
- 34 个 feature 文件证明规模可行（~30 个）；索引只是链接 + 一句话。

### 4.7 证据链接

- https://github.com/poteto/verification-skill-example/blob/main/README.md
- https://github.com/poteto/verification-skill-example/blob/main/.cursor/skills/verify-atlas/SKILL.md
- https://github.com/poteto/verification-skill-example/blob/main/.cursor/skills/verify-atlas/references/features/README.md
- https://github.com/poteto/verification-skill-example/blob/main/.cursor/skills/verify-atlas/references/features/new-session.md
- https://github.com/poteto/verification-skill-example/blob/main/.cursor/skills/verify-atlas/references/features/multi-surface-journeys.md
- https://github.com/poteto/verification-skill-example/blob/main/.cursor/skills/verify-atlas/references/features/live-preview.md
## 5. 跨仓库方法论（poteto 的 agent 工作法）

### 5.1 agent 怎么写代码

1. 先界定范围：execute 先 Scope（读 plan phase / backlog / ad-hoc prompt 得出「改什么、不改什么」）；范围外发现只记录不改。
2. 拆到可独立交付的单位：一个 function/type + tests，或一个 bug fix，独立可编译，一个 conventional commit（noodle execute）；plan 里 preference 8–10 个小 phase，每个 ≤2–3 文件、≤5 测试（noodle plan + brainmaxxing plan 都写）。
3. 隔离：worktree first（noodle）；并发共享可变状态必须结构化串行（serialize-shared-state-mutations）。
4. 上下文纪律：大堆输出给子代理，主上下文拿摘要（guard-the-context-window）；委派要前载上下文并设预算（cost-aware-delegation）。
5. 先协议后实现：数据结构先定（foundational-thinking / boundary-discipline：边界校验、内部信任类型）；「If we were building this from scratch...」（redesign-from-first-principles）；无先例时 2–3 个原型（exhaust-the-design-space）。
6. 不把兼容垫片当默认：noodle CLAUDE.md 明确「No backward compatibility by default... only add compat when explicitly requested」；outcome-oriented-execution 允许计划化的中间断裂，但终态验证不可协商。
7. 提交/交付有信号：conventional commit、stage_yield 事件（否则中断工作会丢）。

### 5.2 agent 怎么验证

- 总原则：prove-it-works ——「Check the real thing, not a proxy」；信任产物不信自述（delegated work 要看 git diff、文件内容、运行行为，不能只读摘要）；「When verification fails, suspect the observation method before suspecting the system」。
- 测试流程：testing 的 bug-first：复现 → 写失败测试 → 提交失败测试 → 修 → 验证 → 提交修复；断言结果不锁实现。
- 质量门：quality 要求 go vet + go test、范围检查、原则合规、新行为新测试、运行时验证；「It compiles is not verification」；结论是结构化事件（blocking true/false），不是口头评价。
- 验收证据：verify-atlas 的 proof bar（用户路径、doctor 新鲜度、触发+终态、副作用、reload round-trip）；mock 只能位于生产边界；不可达路径如实声明。
- 反模式清单：--no-verify/--force/SKIP_CHECK 等绕过、重试循环掩盖间歇 bug、散弹式调试、无理由加 guard（debugging）；「Don't paper over symptoms」（fix-root-causes）。

### 5.3 agent 怎么记忆

- 持久记忆是纯 markdown 文件 + 索引（brain/），一主题一文件、wikilinks 连接、索引只放链接；读在行动之前，写发生在错误/纠正/重要学习之后。
- 三个时间尺度：reflect（每会话，抓取）→ meditate（周期性，剪枝/合并/提炼原则，审查技能）→ ruminate（偶发，挖历史会话补漏）；noodle 里再用 schedule: 把它们接入自动循环。
- 路由与升级：一次性学习 → brain note；技能问题 → 改 SKILL.md；可机制化 → lint/脚本/元数据/运行时检查（最高优先）；后续工作 → todo。
- 质量闸：meditate 的 quality bar（high-signal / high-frequency / high-impact）；新原则需独立、≥2 条证据、可行动；ruminate 按频率/事实/影响过滤并「Discard aggressively」。
- 程序保障：SessionStart 注入 index、PostToolUse 自动重建 index；注入的内容只是索引（省上下文），具体文件按需读。

### 5.4 agent 怎么编排

- noodle：声明式 schedule 字段 → 调度 agent 读 mise 写 orders → 校验 → 分派 → worktree 执行 → 串行合并 → 下一轮。核心洞见写在 introduction.md：「What if a skill could run itself?」「We need a loop」——必须有一个程序化的 loop；scheduler 本身是 agent，但没有 loop 什么都跑不起来。
- how：按复杂度分流；复杂问题拆 2–4 个并行 explorer → 单 explainer 合成 → 多模型 critic → lead 分档。
- 模型路由：stage 粒度选 provider/model/runtime（noodle）；critic 用不同模型家族（how）。
- 信任旋钮：mode = auto/supervised/manual，只变谁触发，不变能力（noodle）。
- 原则驱动：order 必须写 rationale 引用原则（noodle schedule）；plan/review 必须读 principles 且不许凭记忆（noodle/brainmaxxing）。

### 5.5 形态判定：prompt 规则 / skill / 程序或插件（本任务要回答的）

| 内容 | 在 poteto 体系里的形态 | 判断依据 |
|---|---|---|
| 16 条工程原则、CLAUDE.md 4 条、沟通风格、review 严重级、proof bar | 规则 / prompt（放在 CLAUDE.md、principles/*.md 或技能正文/references） | 无代码，纯文本；靠模型阅读遵守 |
| how 的 explain/critique 流程、noodle 的 execute/plan/quality/testing/debugging、brainmaxxing 的 reflect/meditate/ruminate/plan/review | skill（SKILL.md + references + 可选 scripts） | 需要「按需加载的流程知识」，不是常驻约束；由触发条件决定是否加载 |
| noodle 的 loop、dispatch、worktree、merge queue、orders 校验、noodle CLI | 程序（Go 可执行） | 需要持续运行、状态机、并发隔离与串行合并、文件系统事件响应——模型替代不了 |
| brainmaxxing 的 SessionStart 注入与 PostToolUse 自动重建 index | 程序/插件 hooks（bash + settings.json） | 需要在会话生命周期固定时点执行，不能靠模型「记得」 |
| verify-atlas 的 CDP 驱动 control-atlas.mjs、checkout 隔离、端口派生、doctor | 程序（Node driver） | 需要真实驱动 UI、采集证据、隔离状态；skill 只描述命令面与判定标准 |
| how 的 model 选择（gpt-5.4/claude-opus-4.6/composer-2）、noodle 的 provider/model/runtime 路由、subagent_type / readonly / disable-model-invocation | 宿主/插件机制（manifest + 配置 + 子代理 API） | 需要宿主支持才能生效；不是纯文本能决定的 |
| .cursor-plugin/plugin.json、.claude/settings.json、.noodle.toml、schedule: frontmatter | 打包/配置机制 | 让宿主发现技能、注入 hooks、注册 task type |

一句话总结：判断流程/知识走 skill 或规则；需要「持续运行、可重复执行、硬约束」的东西必须落到程序；让 skill 生效的发现、注入、调度、隔离是宿主/插件机制。她也反复用这条线：encode-lessons-in-structure 直接说「Textual instructions are routinely ignored... Structural mechanisms enforce the rule without cooperation」，而 noodle introduction 说「技能要能自己跑，必须有一个 loop」。

## 6. 「常见提醒」原文出处核查

任务要求留意：restate in your own words...、inverted pyramid 等说法是否在 poteto 的原文中有出处。

已核实（限定范围：四个仓库已下载的 138 个文件 + noodle 补抓 6 个文档 = 144 个）：

- 用 grep 搜索 own words、restate、inverted pyramid、pyramid、TL;DR、tldr、BLUF、bottom line —— 0 命中。
- 覆盖：how 全部 6 个 .md、brainmaxxing 全部 28 个 .md、verification-skill-example 全部 37 个 .md、noodle 61 个核心 .md + CHANGELOG + 5 个补充文档（共 67 个）。

未完全核实：noodle 仓库共有 678 个 .md，我只抓了 67 个（其余大多为 react-best-practices/references 的规则文件）；因此「noodle 全库没有这些短语」不能断言。但在核心文档、全部 29 个 SKILL.md 与 CHANGELOG 中均未出现。

结论：就目前证据，不能把这些措辞归因于 poteto 的这四个技能仓库；它们在 poteto 的原文里没有出处（可能的来源是她的帖子/演讲或其他仓库，属于 D 任务范围；未核实）。任何把它写成「土豆姐原文」的转述，都需要另行给出原文链接。

## 7. 限制与未核实清单

1. 所有 star/fork 数是 2026-12-15 01:41 UTC 的 GitHub API 快照；之后会变。
2. 未运行任何代码：没有装 noodle、没有执行任何技能、没有运行 control-atlas（其驱动被省略）。所有机制描述来自原文阅读。
3. how 的 .agents/skills 是符号链接 blob（size 9），未取内容；不影响结论。
4. noodle 的 678 个 .md 只抓了 67 个核心文件；CHANGELOG.md 只做了关键词检索，未逐字通读（107KB）。
5. brainmaxxing 的 extract-conversations.py（5.5KB）已下载但未逐字读；其行为描述来自 ruminate/SKILL.md。
6. brainmaxxing README 写「six skills」，与目录中 6 个技能目录一致（已核实）；README 写「16 条原则」与 brain/principles/ 下 16 个文件一致（已核实）。
7. 未抓到（也不应抓）任何私人数据；只用了公开 GitHub 数据。

## 8. 可复现命令

~~~sh
# 元数据
curl.exe -sL -H "User-Agent: research" -H "Accept: application/vnd.github+json" https://api.github.com/repos/poteto/how -o how.repo.json
curl.exe -sL -H "User-Agent: research" -H "Accept: application/vnd.github+json" "https://api.github.com/repos/poteto/how/git/trees/main?recursive=1" -o how.tree.json
# 原文（示例）
curl.exe -sL -H "User-Agent: research" https://raw.githubusercontent.com/poteto/how/main/skills/how/SKILL.md -o SKILL.md
# 其余 3 个仓库同理（把 repo 换为 noodle / brainmaxxing / verification-skill-example）
~~~

本地原始文件：work/refs/poteto/raw/repos/（清单 download-list.json）；仓库元信息 <repo>.repo.json；文件树 <repo>.tree.json。

## 9. 给主线程的三句话

1. 要落地什么最值得抄：how 的角色分工（2–4 explorer → 1 explainer → 多 critic）可直接做成 DSH 的架构解释/评审技能；verification 的 Proof bar 与四段 feature map 可直接做 UI 验证技能；brainmaxxing 的「路由 + durability test + 结构化优先」适合做记忆规则。
2. 哪些必须写程序/插件：noodle 的 loop（调度、worktree、merge queue、事务化 orders）、brainmaxxing 的两个 hooks（启动注入、索引重建）、verify-atlas 的 CDP driver；这些是 prompt 替代不了的硬约束。
3. 不要误传：「restate in your own words / inverted pyramid」这类提醒没有在 poteto 的这四个仓库原文中找到；要归因需另行找帖子或 pstack 原文（D/B 任务范围）。
