# pstack 深度拆解报告（poteto / cursor/plugins）

- 撰写：pstack-deep（子代理）
- 抓取时间：2026-12-15 09:40–10:15（Asia/Shanghai）
- 报告路径：`work/refs/poteto/02_pstack_deepdive.md`
- 原始证据目录：`work/refs/poteto/raw/plugins/`
- 结构化清单：`work/refs/poteto/raw/plugins/pstack-inventory.json`（60+24+22 条，含 description）

核实级别标记：【已核实】= 我本人读了原文或跑了命令；【二手】= 媒体/博客/他人转述，未读到一手；【未核实】= 有说法但没有证据；【没拿到】= 尝试后失败。

## 0. 结论摘要

1. **pstack 是一套「Markdown 技能资产 + 单入口路由 + 多模型 subagent 约定」，不是插件运行时。** 它由一组 SKILL.md（流程技能 + 原则技能）、poteto-mode 的 playbooks、少量 scripts、以及 Cursor 的 rules/模型配置组成；仓库里没有 hooks、没有插件代码逻辑（statechart 目录下有一批 TypeScript/Lean 工具脚本是例外）。【已核实：读了 README、poteto-mode/SKILL.md、plugin.json、目录树】
2. **数字随版本变动，且公开说法互相打架。** cursor/plugins 在 2026-12-15 的主线实测为：60 个 SKILL.md（36 功能 + 24 原则）、22 个 playbook 文件、2 个 subagent（另有 automations/benny 3 个 SKILL.md 不计入）；plugin.json 版本 0.15.51。poteto/plugins 的 pstack 实测为 34 个 SKILL.md（14 功能 + 20 原则）、16 个 playbook 文件、1 个 subagent；plugin.json 版本 0.9.0。【已核实：脚本计数 + 读 plugin.json】
3. **「四层防御」不是官方仓库里的词。** 它最可能对应三类二手说法之一：① 纠错层级（hierarchy of corrections，4 层，价值递减）；② 信任倒金字塔（Trust Inverted Pyramid，4 层：代码/架构 → 类型/lint/CI → 运行时/形式化验证 → 自然语言 rules/skills）；③ 中文博客的「pstack 四层架构」（单入口路由 → playbooks → skills/原则 → subagents）。详见 §6.2。【二手】
4. **数字出处已定位：** 58 skills 只在 Ottea marketplace 的页面标题里看到（抓取失败，未核实）；59 skills / 22 playbooks 来自 SunSky 2026-11-26 博客；51 skills / 24 原则 / 23 playbooks 来自 t-nakatani 日文翻译 README；36 skills 出现在 qiwihui 参考站的搜索摘要（与实测 36 个功能 skill 对上）；~1,150 PRs in 4 days 来自 poteto 的 X 帖搜索摘要（未读原帖）；3000 PRs 来自量子位 2026-11-21 文章（已读全文）。详见 §7。【分级见 §7】
5. **官方仓库支持的「四层」结构是：** /poteto-mode（路由）→ playbooks（22 个流程）→ skills（36 功能 + 24 原则）→ subagents（poteto-agent、comment-sicko）。此说法见 SunSky 博客，与仓库目录一致。【已核实：目录结构一致】

## 1. 快照与版本（已核实）

| 项 | poteto/plugins | cursor/plugins |
|---|---|---|
| pstack 路径 | https://github.com/poteto/plugins/tree/main/pstack | https://github.com/cursor/plugins/tree/main/pstack |
| HEAD commit（2026-12-15 抓取） | `74dd2291e8e37b12fd6dc49b2acbd655c6bdaf12` | `7ec19946f5c1ff5b82155f0b52f60f3c57781abe` |
| HEAD 提交时间 | 2026-06-06T20:56:05-07:00（异常，见 §10） | 2026-12-14T15:43:04-08:00 |
| plugin.json version | 0.9.0 | 0.15.51 |
| pstack 目录文件数 / 字节（git tree） | 85 blobs / 289,408 B | 643 blobs / 6,598,249 B |
| 克隆后磁盘字节 | 293,588 B | 6,643,521 B |
| SKILL.md | 34（14 功能 + 20 原则） | 60（36 功能 + 24 原则） |
| playbooks .md | 16 | 22 |
| agents | poteto-agent | poteto-agent、comment-sicko |
| 其他 | 无 | automations/benny（3 个 SKILL.md，不计入 60）；docs/guide 10 章；docs/harness/claude-code.md |

计数命令见 §9。说明：`cursor/plugins` 的 `automations/benny/**/SKILL.md`（3 个）不属于 `skills/` 目录，不计入 60；同理 docs 不算。

## 2. 目录结构（已核实）

### 2.1 poteto/plugins pstack（85 文件）

```
pstack/
├── .cursor-plugin/plugin.json   (name=pstack, version=0.9.0)
├── .gitignore
├── LICENSE (MIT)
├── README.md
├── agents/poteto-agent.md
└── skills/
    ├── poteto-mode/{SKILL.md, playbooks/16 md, references/plan.md}
    ├── architect/{SKILL.md, references/rationale-template.md, references/runner-prompt.md}
    ├── arena/SKILL.md
    ├── automate-me/SKILL.md
    ├── figure-it-out/SKILL.md
    ├── how/{SKILL.md, references/4 md}
    ├── interrogate/{SKILL.md, references/4 md}
    ├── reflect/{SKILL.md, references/4 md}
    ├── setup-pstack/SKILL.md
    ├── show-me-your-work/{SKILL.md, references/decision-log-template.tsv, scripts/log.sh}
    ├── tdd/SKILL.md
    ├── typescript-best-practices/{SKILL.md, references/patterns.md}
    ├── unslop/SKILL.md
    ├── why/{SKILL.md, references/5 md + synthesizer-prompt.md, references/sources/8 md}
    └── principle-*/SKILL.md × 20
```

### 2.2 cursor/plugins pstack（643 文件）

```
pstack/
├── plugin.json                 (name=pstack, version=0.15.51)
├── .cursor-plugin/plugin.json
├── README.md                   (29,239 B)
├── agents/{poteto-agent.md, comment-sicko.md}
├── assets/logo.png
├── automations/benny/{FOR_AGENTS.md, README.md, skills/3, templates/2, references/2}
├── docs/guide/{README.md, 01-setup.md … 10-recipes-and-pitfalls.md, images/6 jpg}
├── docs/harness/claude-code.md
└── skills/
    ├── poteto-mode/{SKILL.md, playbooks/22 md, references/plan.md}
    ├── 36 个功能 skill（含 poteto 版 14 个）
    ├── principle-*/SKILL.md × 24
    └── statechart/{SKILL.md, references/render.md, scripts/…}（含 443 个 test/corpus 文件）
```

## 3. cursor 主线全部 60 个 skill（已核实）

### 3.1 36 个功能 skill（一句话职责，由 SKILL.md 的 description 归纳）

| skill | 一句话 |
|---|---|
| architect | 写代码前先画两套类型/签名/模块边界，选状态单一主人、调用者知道最少的方案。 |
| arena | 同任务并行 N 个候选，交叉评审后选 base，把落选者最强处手工嫁接进去。 |
| automate-me | 从 transcript 挖掘用户习惯，生成/更新个人 `<name>-mode` skill（create-skill + unslop，PR 落地）。 |
| benchmark-checklist | 上报/采用任何性能数字前用 7 个问题审测量（limiter、调优、物理上限、错误、可复现、端到端、计时区内是否真干活）。 |
| blast-radius | 在 diff 之外找改动可能弄坏的地方，并用真实运行代码证明「安全所依赖的那一个事实」。 |
| bro | 用大白话复述上一条消息，不带术语。 |
| correct | 找出本仓库 agent 反复犯的错并让它不可能再犯（架构→类型→带修复提示的 lint→测试→文档）。 |
| create-formal-verification-skill | 为「出错代价最高、测试够不着」的代码生成项目内形式化验证 skill（TLA+/Lean 等）。 |
| create-verification-skill | 生成项目级 `verify-<app>` skill：像用户一样驱动应用，含 Launch/Doctor/Drive/Evidence/Cleanup 与 features/ 功能地图。 |
| figure-it-out | 没有现成 playbook 时，按任务设计一份可审计的 playbook（大迁移、复合改动、离开后要信任的工作）。 |
| how | 解释子系统如何工作（代码走查），回答归属/分层问题。 |
| in-your-own-words | 先让 agent 用自己的话复述你的目标与要解决的问题。 |
| interrogate | 多个独立模型对同一 diff 做对抗评审，找盲点与薄弱处。 |
| ketchup | 用白话+小图总结「上次发言以来这轮聊天的变化」，并列出等你决定的事项。 |
| ketchup-video | 同 ketchup，但输出带字幕的短视频幻灯片。 |
| maintain-formal-verification-skill | 代码变更后把形式化验证（模型/证明/属性）更新到与代码一致。 |
| maintain-verification-skill | 周期性让 verify skill 与 feature map 保持诚实（按 feature 并行读源码 + 实跑一遍）。 |
| make-bot-ui | 做一个可点击页面，通过 webhook 唤醒 Grok Bot（sender key 留服务端，可经 Tailscale 暴露）。 |
| no-comments | 生成 Comment Sicko 审查、修复被接受的发现，并为必须留下的约束提出可执行编码。 |
| no-prose | 审计面向 agent 的非结构化文字，把可执行规则换成代码/类型/lint/测试，并用盲法消融删剩余文字。 |
| poteto-help | 新手引导：搞清你想做什么，推荐 skill/playbook/principle，并给出可直接输入的 prompt。 |
| poteto-mode | 默认入口：读请求→选 playbook→按需调用其他 skill 的主路由。 |
| recall | 从聊天历史、实时状态与共享记录重建最近上下文，交一份当前状态 brief。 |
| reflect | 从本次 transcript 挖掘可复用学习，并把每条路由到对现有 skill 的具体修改。 |
| reframe | 帮用户找到领域词：给 8–12 个专家术语并说明各自如何改变你造的东西，再重写你的描述。 |
| setup-pstack | 探测可用模型，按角色（code/prose/judgment/review panels）写一份 always-applied 模型配置 rule。 |
| sharpen | 把 prompt 变深不变大：补上「顶级专家会做但你没想到的」、素材、方法与外部检验，并改写 prompt。 |
| show-me-your-work | 为长/无人值守任务留决策轨迹：TSV 每行一条（what/why/evidence/result）。 |
| statechart | 用 TLC 检查 TLA+ 模型或用 Lean 4 检查证明并画成 Mermaid，报告最短 bug 路径/引理图等。 |
| swarm | 扇出 N 个并行 worker，收齐后回一份集中报告（并行覆盖/竞态/gauntlet/探索）。 |
| tdd | 先写失败测试再修；只在用户明确要求或本地测试路径便宜时使用。 |
| teach | 跑 how+why 并把发现编织成让普通人真正听懂的解释。 |
| technical-writing | 分层技术写作规范（Diátaxis 结构、Google 开发者文档句子、STE 指令规则、Global English 语法）。 |
| typescript-best-practices | TypeScript 最佳实践（读写 .ts/.tsx 时用）。 |
| unslop | 去除 AI 写作腔（任何写作都应适用）。 |
| why | 从「记录」回答为什么这样设计/定阈值：提交与 PR 讨论、按证据类别查 MCP；标注推断与未答部分。 |

### 3.2 24 条 principles（分组来自 README 表，已用脚本解析核对）

| 原则 | 组 | 一句话 |
|---|---|---|
| laziness-protocol | core | 偏向删除与最小改动；警惕抽象、分层、信号透传。 |
| foundational-thinking | core | 写逻辑前先定核心类型/数据结构、脚手架与功能的顺序、并发共享。 |
| redesign-from-first-principles | core | 接新需求时当作「第一天就存在」来重新设计，而不是外挂。 |
| attack-the-premise | core | 共享同一前提的多个修复都失败时，先写下前提并直接检验它。 |
| subtract-before-you-add | core | 先删死重量、冗余校验、stub 引用，再在更简单的基础上加。 |
| minimize-reader-load | core | 数清「问题到答案之间」的层数与读者脑中的隐藏状态；合并单调用者包装、缩小可变作用域。 |
| outcome-oriented-execution | core | 面向目标架构收敛；不保留一次性兼容态。 |
| experience-first | core | 用户体验优先于实现便利；少而精胜过多而糙。 |
| exhaust-the-design-space | core | 没有先例时做 2–3 个原型对比再定。 |
| build-the-lever | core | 造工具（codemod/脚本/生成器/给 subagent 的 skill）而不是手工做；工具才是可复跑的产物。 |
| model-the-domain | architecture | 用结构表达领域，而不是散落的条件判断。 |
| boundary-discipline | architecture | 校验集中在系统边界（CLI、配置、网络、外部 API），内部信任类型。 |
| type-system-discipline | architecture | 让非法状态不可表示；边界解析外部数据；类型系统当纪律。 |
| make-operations-idempotent | architecture | 无论中途跑到哪，都收敛到同一终态。 |
| migrate-callers-then-delete-legacy-apis | architecture | 同一波迁移调用者并删旧 API，不留兼容层。 |
| separate-before-serializing-shared-state | architecture | 先消除共享；只有「单一写者」是真不变量时才结构化串行。 |
| prove-it-works | verification | 完成后对真实产物验证（跑功能/读真实值/看 diff），而不是代理、自述或「能编译」。 |
| fix-root-causes | verification | 追溯症状到根因并修在那里；复现先行。 |
| sequence-verifiable-units | verification | 把工作拆成每个都以可验证状态收尾的小单元，逐个检查后再做下一个。 |
| test-behavior-not-implementation | verification | 断言用户可观察的行为，让测试在行为坏时失败、只换内部实现时保持通过。 |
| explain-the-number | verification | 相信/报告/采用一个测量数字之前，先找出限制它的因素并排除测错对象。 |
| guard-the-context-window | delegation | 大块输出路由给 subagent，主线程留摘要不留原始负载。 |
| never-block-on-the-human | delegation | 可逆工作直接做、事后让人类纠偏；确认只留给不可逆动作。 |
| encode-lessons-in-structure | meta | 同一教训不要写第二遍：编码为 lint、元数据标志、运行时检查或脚本。 |

## 4. poteto/plugins 版本的 34 个 skill 与差异（已核实）

- 功能 skill（14）：architect, arena, automate-me, figure-it-out, how, interrogate, poteto-mode, reflect, setup-pstack, show-me-your-work, tdd, typescript-best-practices, unslop, why。
- 原则（20）：core 9（laziness-protocol, foundational-thinking, redesign-from-first-principles, subtract-before-you-add, minimize-reader-load, outcome-oriented-execution, experience-first, exhaust-the-design-space, build-the-lever）；architecture 5（boundary-discipline, type-system-discipline, make-operations-idempotent, migrate-callers-then-delete-legacy-apis, separate-before-serializing-shared-state）；verification 3（prove-it-works, fix-root-causes, sequence-verifiable-units）；delegation 2（guard-the-context-window, never-block-on-the-human）；meta 1（encode-lessons-in-structure）。
- 相对 cursor 主线缺少的 22 个功能 skill：benchmark-checklist, blast-radius, bro, correct, create-formal-verification-skill, create-verification-skill, in-your-own-words, ketchup, ketchup-video, maintain-formal-verification-skill, maintain-verification-skill, make-bot-ui, no-comments, no-prose, poteto-help, recall, reframe, sharpen, statechart, swarm, teach, technical-writing。
- 相对 cursor 主线缺少的 4 条原则：attack-the-premise, model-the-domain, test-behavior-not-implementation, explain-the-number。
- poteto 版 README 自述：twenty short skills（20 条原则）、fifteen playbooks（15 个主 playbook + opening-a-pr 收尾步骤 = 目录 16 个文件）。
- poteto 版 plugin.json：version 0.9.0，category developer-tools，tags workflow/principles/review/planning（注意 tags 里有 planning，但 README 的「why are there no planning skills?」表明作者不主张计划）。

## 5. Playbooks

### 5.1 cursor 主线 22 个（已核实：目录内 22 个 .md，标题来自文件首个 heading）

| playbook | 一句话 |
|---|---|
| authoring-a-skill | 写或改一个 SKILL.md。 |
| autonomous-run | 长任务不停机跑到完成。 |
| autopilot-full | 自动巡航全流程：你拥有裁决、不拥有 PR；每个 PR 一个 owner；合并前由没写代码的 swarm 证明。 |
| autopilot-stack | 跑 Autopilot-full 但不合并；验证+green 后交 operator；只有叠在别的 PR 上时才 stack。 |
| babysit | 盯一个 PR 到可合（drive / threads-only / check 三种模式）。 |
| bug-fix | 复现缺陷→根因→带运行时证据的修复。 |
| eval | 盲测评 skill/structure/prompt 改动对 agent 行为的影响。 |
| feature | 新功能或行为变更，从命名的数据形状开始。 |
| hillclimb | 对单一可测指标做迭代改进：一次一改一测，keep 或 revert。 |
| investigation | 只读问题调查（how/why/are we sure）。 |
| multi-phase-plan | 跨阶段/堆叠 PR 的计划。 |
| opening-a-pr | 每个其他 playbook 结束时被调用：开 PR。 |
| pause-safely | 干净暂停在途工作以便以后恢复。 |
| perf-issue | 追踪已测到的慢，相对基线改进。 |
| prototype | 一次性原型：便宜地做设计/行为决策，或让实验裁决分歧。 |
| refactoring | 行为保持的结构/形状改动（rename/extract/inline/dedupe/move）。 |
| runtime-forensics | 从活体仪器诊断运行时症状（泄漏、空转 CPU、glitch）；交付诊断不是修复。 |
| session-pickup | 从 transcript/cloud-agent URL/分支恢复或接手之前的在途工作。 |
| shipping | 你负责落地：独立验证每个 PR，只从 root 落地已验证的 run，之后不动 stack。 |
| trace-forensics | 诊断已捕获的 profile 产物（cpuprofile/trace/spindump/heap snapshot）。 |
| visual-parity | 两套实现/样式迁移的像素级 UI 等价。 |
| worktree-cleanup | 清理 worktree 与模拟器（按大小/年龄/merge 状态/未提交工作/PR 状态分类审计）。 |

### 5.2 poteto 版 16 个

authoring-a-skill, autonomous-run, bug-fix, eval, feature, investigation, multi-phase-plan, opening-a-pr, pause-safely, perf-issue, prototype, refactoring, runtime-forensics, session-pickup, trace-forensics, visual-parity。

即 cursor 22 个里去掉：autopilot-full, autopilot-stack, babysit, hillclimb, shipping, worktree-cleanup。

## 6. 机制拆解

### 6.1 poteto-mode（单入口路由）【已核实：读了 poteto-mode/SKILL.md 全文 124 行】

- **非协商项（Non-negotiables）。** 每个多步任务以 todo 开头，第一项就是读 `Principles` 整节；回复里要点名「哪条原则影响了你、改变了什么决定」，引用必须能追溯到一个真实的选择（不是装饰性引用）。
- **触发表。** 非平凡改动/架构决定/「are we sure」→ **how**；会在 AskQuestion 上卡住的分叉先分类：能通过运行观察到的事实（行为、时序、布局、输出、性能）不算人类的决策，用 **Prototype** playbook 去试，结果说话；只有真正的产品/偏好选择才问人；任何代码 → 先命名数据形状；跨函数边界 → **architect**（并行设计探索）；有争议的设计 → **interrogate**（四模型对抗评审）；多步非平凡 → 写 throughput checkpoint；任何文字表面 → **unslop**；开 PR 后 → Cursor 内置 **babysit**；Bugbot/安全评审评论 → 怀疑姿态逐条评估；长/自主/多阶段任务 → **show-me-your-work** 决策轨迹。
- **Principles 索引。** SKILL.md 内联 5 组原则（Core / Architecture / Verification / Delegation / Meta），每条给「何时适用」的一句话，并指向原则的独立 SKILL.md；应用时读对应叶 skill。
- **Playbooks 的硬规则。** 匹配到 playbook 后，把步骤**原文照抄**进 todo（在任务相关 todo 之前）；不做的步骤要留在列表里写一行 `skip: <reason>`，不允许静默跳过；大/跨切任务（迁移很多调用点、复合大改动、离开后要信任的工作）直接走 **figure-it-out**。第一个 todo 动作永远是匹配的 playbook 步骤。
- **Subagents。** playbook 步骤里派生的子代理用 `subagent_type: "poteto-agent"`；默认 `run_in_background: true`、agent 模式（readonly 会剥掉 MCP）、给文件指针不内联上下文、每个角色显式指定模型（poteto 版 README：`composer-2.5-fast` 给代码，`claude-opus-4-8-thinking-xhigh` 给文字与判断；cursor 0.15.51 README：代码委派、文字、判断默认 `opus 5.5 xhigh`，review panel 默认 `fable 5.2 / opus 5.5 / gemini 4 neon`，可用 `/setup-pstack` 改）。你拥有 subagent 的工作：审 diff、自己写摘要，不能把它的「done」当结论；链式 resume 会静默丢指令，宁可重新派一个 consolidated scope 的子代理。
- **Writing the reply。** 短陈述句、一句一意；长破折号（em dash）禁用；冒号不能当句中连接词（列表前的冒号可以）；文字是产品表面，同样走 unslop；不得编造链接或引用。
- **Autonomy。** 可逆工作与外部动作（团队聊天、ticket 更新、触发 eval）直接做；不可逆写入（force-push 共享分支、部署、删数据、给客户发消息）必须停。用户说「going to bed」「run until done」→ 持续干。
- **其它。** 「No is an acceptable answer」：该拒绝就拒绝、该反对就反对。

### 6.2 「四层防御」到底指什么【二手；官方仓库中 grep 不到这个词】

poteto/plugins 与 cursor/plugins 的 pstack 文档里**没有**「四层防御」这一说法（我对两个 pstack 目录的 .md 做了关键词搜索，没有找到 defense/defence/four layers 的对应表述）。公开中文资料中有三种「分层」说法，最可能对应：

**说法 A：纠错层级（hierarchy of corrections，4 层，价值递减）**——FiroYu 学习库引她 2026-08-17 的 X 帖原文（二手转述）：
1. 通过更好的架构或数据结构选择，一劳永逸地消灭问题；
2. 把它变成 lint 规则或测试，让 CI 抓住它；
3. 把它变成技能或规则；
4. 让人类评审代码来抓它（ngmi，意为没救了）。
背景：每次介入纠正 agent，都应想「怎样让这次纠正彻底消失」。她认为最有价值的是第 1、2 层（架构与机器检查），第 4 层（靠人读码）是失败。

**说法 B：信任倒金字塔（Trust Inverted Pyramid，4 层）**——量子位 2026-11-21 对她 AI Engineer CODE 演讲的报道（已读全文）：
- 顶层最宽（投入最多）：代码本身——API 设计、软件架构、代码重构；
- 下一层：Lint 规则、类型系统、编译器、自动化测试等确定性检查；
- 再往下：运行时验证、形式化验证；
- 最底下：Rules、Skills、AGENTS.md 等自然语言指导。
她认为最值得投入的是最上方两层（代码/架构 + 确定性检查）。

**说法 C：「pstack 的四层架构」**——SunSky 2026-11-26 博客的说法（不是「防御」，是调度结构）：
- 单入口路由（`/poteto-mode`）→
- 流程剧本（22 个 playbooks）→
- skills（含 24 条工程原则）→
- subagents（`poteto-agent`、`comment-sicko`）。

**判断：** 如果「四层防御」来自中文解读，最接近 A（纠错层级）或 B（倒金字塔）；C 只是 pstack 的职责分层。建议向 lead/用户确认来源，再决定引用哪一说。

### 6.3 verification（验证机制）【已核实：读了 docs/guide/06-verify-and-ship.md 前 80 行与相关 SKILL.md 元数据】

- 核心立场：**「It compiles」不是证据**。先写清完成条件（finish condition），再要求 agent 对真实产物验证，拿回可检查的证据：命令+输出、先失败后通过的测试、修复前后视频/截图、trace、状态图、形式化验证结果；不能跑就写 inconclusive，自信但无证据是警告信号。
- 证据按改动类型匹配：CLI 跑真实命令；UI 在运行的应用里走一遍（像素级时用 visual-parity playbook 对冻结基线 diff 截图）；parser/迁移重放已保存的输入；性能对比 before/after profile；存储改回读写入值。
- **benchmark-checklist**：7 问（limiter 是什么、两边是否按生产调优、是否违反物理上限、是否报错/输出错、交替复跑是否可复现（中位数+范围）、端到端是否影响用户路径、计时区内是否真的干活）。结论：faster / slower / no measurable difference / inconclusive，并带 run 数、范围、limiter。
- **create-verification-skill**：喂给仓库、不喂给人。它自己回答「用户会碰什么、怎么本地启动、能驱动它的是什么（已有 harness / 浏览器+CDP / PTY / HTTP）、什么证据能证明行为、能否并行跑两份」；写出 `.cursor/skills/verify-<app>/`，含 Launch、Doctor、Drive、Evidence、Cleanup 各节，加 `features/` 功能地图（每个 feature 一个文件，四个必填 H2）；交付前自己端到端跑一次（launch→doctor→drive 一个 feature→抓证据→清理→确认证据还在），失败就别用。
- **maintain-verification-skill**：周期性按 feature 并行读源码 + 一次真实会话驱动每个 feature，最多一个 PR 的修正。
- **create-formal-verification-skill**：在 bug 代价最高、测试覆盖最少的地方生成项目内形式化验证 skill（TLA+/Lean 等任意合适工具）；**maintain-formal-verification-skill** 负责代码变更后的同步；**statechart** 用 TLC 检查 TLA+ 或 Lean 4 证明并渲染 Mermaid，报告最短 bug 路径/引理图/缺口。
- **swarm** 可按 feature-map 分工跑全量验证或 fuzz；**blast-radius** 在 diff 之外找可能弄坏的地方，并用真实代码证明「安全所依赖的那一个事实」。
- 相关原则：prove-it-works（对真实产物验证）、fix-root-causes、sequence-verifiable-units（可验证小单元）、test-behavior-not-implementation、explain-the-number。
- 相关 skill：benchmark-checklist、blast-radius、correct、create/maintain-verification-skill、create/maintain-formal-verification-skill、statechart、swarm。poteto 版**没有**这些验证 skill（验证只有 3 条原则）。

### 6.4 arena【已核实：读了 arena/SKILL.md 全文】

六阶段：**A. Frame**（任务契约 + 3–6 条可评分 rubric；默认 runners：`claude-fable-5-2-high`、`claude-opus-5-5-high-fast`、`gemini-4-neon-xhigh`；每个候选独立输出目录/worktree）→ **B. Fan out**（一条消息里后台并发派 N 个，各自产出产物+简短 rationale 说明考虑与拒绝了哪些替代方案）→ **C. Cross-judge**（用另一厂商的只读 judge，默认 `claude-opus-5-5-high-fast`、`gemini-4-neon-xhigh`，绝不与父模型同厂；按 rubric 逐条打分并推荐 base）→ **D. Pick a base**（逐个候选全文读完；按 rubric 逐条打分而不是整体感觉；与 judge 对照；分歧意味着 biased 或 rubric 模糊）→ **E. Graft**（对每个落选者只挑 1–2 处最强的，手工并入 base；不机械粘贴；若候选收敛为同一形态则直接采用共识）→ **F. Verify**（像别的产物一样按 prove-it-works 验证；若验证发现 arena 漏掉的问题，回到 A 或 E）。
产出：一个合成产物 + 一段合成说明，写明 base 及原因、judge 结论（或跳过说明）、每处 graft 的来源、拒绝了什么及原因、收敛/掉线情况、验证结果。

### 6.5 architect【已核实：读了 architect/SKILL.md 全文】

写代码前先 trace 改动触及的每个系统，然后画**两种不同形状**（类型、签名、模块边界），选满足「每块状态有一个主人、每件事只有一种做法、调用者需要知道的最少」的那个。如有重复的 workaround，就重构而不是继续打补丁。大或有争议的设计直接跑 **arena** 而不是独自草图。属于原则的落地：foundational-thinking / boundary-discipline / type-system-discipline / exhaust-the-design-space。

### 6.6 automate-me【已核实：读了 automate-me/SKILL.md 全文】

把用户的工作惯例变成一本 agent 会遵守的 `-mode` skill（如 `jay-mode`、`priya-mode`）。六步：
0. **查已有 skill**：递归找 `.cursor/skills/**/*-mode/SKILL.md` 与 `~/.cursor/skills/*-mode/SKILL.md`；存在就问是更新还是重来。
1. **挖历史**：只在当前 workspace 的 transcript 路径里找（不要跨项目 glob），可切成 2–4 周、3 个切片并行挖；找 6 类信号（回复偏好、委派习惯、验证姿态、代码/文字纪律、流程惯例、元偏好）；2 个以上切片复现才算高置信，孤立信号丢弃。
2. **直接问用户**：结构化多选题（1–2 题、每题 4–6 个选项，类别题可多选），先从宽到窄，最后一题自由补充；别一次抛 20 个问题。
3. **聚类**：按 Response style / Autonomy / Understand first / Subagents / Prose-code discipline / Review and verify / Process / Skills 分组，只用适用的。
4. **起草**：借用 Cursor 内置 `create-skill` 写；放在 `.cursor/skills/<handle>-mode/SKILL.md` 或用户希望的个人目录；frontmatter 的 description 用「名字 + /<handle>-mode + work in their style」触发，**默认 `disable-model-invocation: true`**（只有用户明确要始终生效才去掉）。
5. **迭代打磨**：用 **unslop** 与 create-skill 的写作规范逐行改；展示草稿、多轮改；「mode skill 不是手册」。
6. **落地**：在 worktree 上开 PR，不直推 main。
护栏：不要过拟合一次对话（至少多次出现才写）；不写比喻/poetic 文字；引用其他 skill 用路径不要复述；章节宁缺勿滥；含义用「the user」而不是作者名字；不要为了对称强造段落。eval 用 vibe-check 人的反馈，不搞 create-skill 式测试基准。

### 6.7 其他值得记录的点

- **subagents 定义**：`poteto-agent` 在工作前必须完整读 `poteto-mode/SKILL.md`（含内联 Principles 索引），否则会漂移；cursor 版还有 `comment-sicko`（只读的评论猎手，只留 license/外部依赖强制/公开 API 文档/issue 链接等极少例外，其余注释一律删）。
- **why**（21KB 的大 skill）：答案来自「记录」而不是代码——引入它的提交与 PR 讨论、每次后续改动，必要时按证据类别（版本控制、issue tracker、长文文档、实时聊天、基础设施可观测、错误跟踪、分析仓库）并行查 MCP；引用作者原话、标注自己的推断、说明记录没回答的部分。
- **how**：代码走查与归属/分层问题；**interrogate**：多模型对抗评审（含严格代码质量视角）；**reflect**：从 transcript 挖持久学习并路由到现有 skill 的具体修改；**figure-it-out**：没有适配 playbook 时设计可审计 playbook（假设回路 + 决策日志）。
- **setup-pstack**：探测可用模型 → 按角色（code / prose / judgment / 各 review panel / arena runners / judge）写 always-applied 规则，默认写到 `~/.cursor/rules/pstack-models.mdc`；各 skill 读它，缺失时回退默认。
- **show-me-your-work**：长/无人值守任务的决策轨迹 TSV（what / why / evidence / result），本地默认，需要审计时提交；模板 `references/decision-log-template.tsv` 与 `scripts/log.sh`。
- **no-comments / no-prose / correct / comment-sicko**：把「agent 反复犯的错」从文字规则推向可执行结构（lint、类型、测试、架构）；no-prose 用盲法消融（ablation）判断一段文字是否真的改变行为。
- **automations/benny**：triage-issue-reports、reproduce-and-fix-issues、setup-benny 三个 skill + 模板与配置示例，面向 issue 自动分诊与修复。
- **docs/guide** 十章：01-setup、02-poteto-mode、03-understand、04-design、05-build-and-clean、06-verify-and-ship、07-overnight、08-principles、09-make-it-yours、10-recipes-and-pitfalls；另 `docs/harness/claude-code.md` 讲 Claude Code 适配（模型名映射，如 Gemini 角色会话模型替代）。
- **「不装 planning skill」**：作者认为最好的 spec 是代码；`/poteto-mode` 能覆盖计划但不默认。cursor 主线新增了 autopilot-* / shipping / hillclimb / worktree-cleanup 等 playbook。

## 7. 数字核实表

| 说法 | 出处（抓取/阅读时间 2026-12-15） | 我实测/核实 | 判定 |
|---|---|---|---|
| 58 skills | Ottea marketplace 页面标题「pstack: 58 agent skills from cursor/plugins」（web_search 摘要） | 页面 curl 失败（SSL exit 35），未读到正文；当前 cursor 主线 60 个 SKILL.md | 【未核实】且与当前主线不一致 |
| 59 skills / 35 功能 + 24 原则 | SunSky 博客 2026-11-26（已读 HTML 文本） | 实测 60 = 36 功能 + 24 原则（差 1，可能是快照时间差） | 【二手】 |
| 22 playbooks | 同上 | 实测 22 个 playbook 文件 | 【二手但一致】 |
| 51 skills（含原则）/ 24 原则 / 23 playbooks | t-nakatani/pstack-jp README（日文翻译快照，已下载全文 35,879 B） | 该仓库是翻译快照，不是当前主线 | 【二手】旧版本数字 |
| 36 skills | qiwihui 参考站搜索摘要「36 on-demand workflow packages + 2 built-in subagents，v0.15.51」 | 实测 cursor 主线 36 个功能 skill + 24 原则；v0.15.51 对上 | 【二手但一致（口径为功能 skill）】 |
| 24 principles | SunSky / t-nakatani | 实测 cursor 主线 24；poteto 版 20 | 【已核实】 |
| 20 principles / 15 playbooks | poteto/plugins pstack README 自述 | 实测 poteto 版 20 原则；16 个 playbook 文件（15 主 + opening-a-pr） | 【已核实】 |
| 1150 PRs in 4 days | X 帖 https://x.com/poteto/status/2117043478140276847 的搜索摘要：「started working on the game as a side project 4 days ago, landing ~1,150 PRs」；SunSky 说这是生存游戏 tibo.dog | 未读 X 原帖 | 【二手（搜索摘要）】 |
| 3000 PRs | 量子位 2026-11-21 文章《全网疯传！Grok一姐教你如何月提交3000个PR》（已读全文）：她说上月一人提交 3000 个 PR；团队上月 1.1 万 PR，撤回率 0.5% | 媒体转述 | 【已读二手报道】 |
| 2500 PRs last month | FiroYu 文档 6.4 引她 2026-09-21 的演讲「here's how i shipped 2,500 PRs last month to production」 | 未读演讲原视频 | 【二手】 |
| 4 天 1,150 PR 完成 tibo.dog | SunSky 博客 | 与 X 帖摘要一致 | 【二手】 |

注：以上数字是不同时间点的快照，不能叠加使用；引用时必须带日期与统计口径。

## 8. 二手复刻仓库（均为第三方，非官方）

| 仓库 | 元数据（GitHub API，2026-12-15 抓取） | 说明 |
|---|---|---|
| [finografic/pstack](https://github.com/finografic/pstack) | default_branch master；5 stars / 2 forks；size 2644 KB；pushed 2026-08-23；description：「Harness-neutral fork of poteto's pstack: 18 agent skills and 21 engineering principles for Claude Code, Codex, Cursor, a…」 | 早期 fork，18 skills + 21 principles（数量自述，未逐个核实）；树 172 项 |
| [PickleBoxer/pstack](https://github.com/PickleBoxer/pstack) | main；48 stars / 5 forks；size 5252 KB；pushed 2026-10-08；description：「pstack for Claude Code: poteto's rigorous engineering skills (poteto-mode, how/why, architect, verification), ported fro…」 | 为 Claude Code 移植，含 hooks/、automations/benny 等（树 264 项） |
| [t-nakatani/pstack-jp](https://github.com/t-nakatani/pstack-jp) | main；0 stars；size 5950 KB；pushed 2026-10-09；description：「P-STACK by poteto (Lauren Tan) の非公式日本語訳。スキル・原則・プレイブック・ガイドを収録。MIT License.」 | 日文翻译；README 记录 131 篇 Markdown、51 skills（含原则）、24 原则、23 playbooks、10 章 guide |
| [FiroYu/learning-vault](https://github.com/FiroYu/learning-vault) | main；8 stars；size 36520 KB；pushed 2026-11-29 | 学习笔记库（不是代码复刻）；`2026-11-03_土豆姐Agent方法论/土豆姐Agent方法论_完整版.md`（67,979 B）+ PDF；第四章「纠错层级与技能沉淀」是「四层」说法的来源之一；另有「2500 PR」演讲记录 |

## 9. 来源、URL 与可复现命令

### 9.1 主要来源

- poteto/plugins pstack：https://github.com/poteto/plugins/tree/main/pstack ；README：https://github.com/poteto/plugins/blob/main/pstack/README.md ；raw：https://raw.githubusercontent.com/poteto/plugins/main/pstack/README.md
- cursor/plugins pstack：https://github.com/cursor/plugins/tree/main/pstack ；README：https://github.com/cursor/plugins/blob/main/pstack/README.md ；指南：https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md
- 目录树 API：https://api.github.com/repos/poteto/plugins/git/trees/main?recursive=1 、https://api.github.com/repos/cursor/plugins/git/trees/main?recursive=1
- 量子位：https://www.qbitai.com/2026/11/511830.html （2026-11-21，已读）
- SunSky：https://wanghao-sunsky.github.io/posts/pstack-poteto-guide （2026-11-26，已读）
- X 帖：https://x.com/poteto/status/2117043478140276847 （仅搜索摘要，未读原帖）
- Ottea marketplace：https://ottea.app/marketplace/skills/pstack （搜索标题，页面抓取失败）
- qiwihui 参考站：https://pstack.qiwihui.com/en/reference/01-playbooks-reference.html 、https://pstack.qiwihui.com/en/reference/02-skills-reference.html （curl 失败，仅搜索摘要）
- 二手仓库：见 §8 链接；FiroYu 的土豆姐方法论文档：https://github.com/FiroYu/learning-vault/blob/main/2026-11-03_土豆姐Agent方法论/土豆姐Agent方法论_完整版.md

### 9.2 可复现命令（工作目录 <WORKSPACE>）

```powershell
# 1) 目录树与元数据
curl.exe -sL -m 60 -H "User-Agent: research" "https://api.github.com/repos/poteto/plugins/git/trees/main?recursive=1" -o work/refs/poteto/raw/plugins/poteto-plugins-tree.json
curl.exe -sL -m 60 -H "User-Agent: research" "https://api.github.com/repos/cursor/plugins/git/trees/main?recursive=1" -o work/refs/poteto/raw/plugins/cursor-plugins-tree.json
curl.exe -sL -m 60 -H "User-Agent: research" "https://api.github.com/repos/poteto/plugins" -o work/refs/poteto/raw/plugins/poteto-plugins-repo.json

# 2) 稀疏克隆，取回完整 pstack 目录（不要全仓 clone）
git clone --filter=blob:none --sparse --depth 1 https://github.com/poteto/plugins.git work/refs/poteto/raw/plugins/poteto-plugins
git -C work/refs/poteto/raw/plugins/poteto-plugins sparse-checkout set pstack
git clone --filter=blob:none --sparse --depth 1 https://github.com/cursor/plugins.git work/refs/poteto/raw/plugins/cursor-plugins
git -C work/refs/poteto/raw/plugins/cursor-plugins sparse-checkout set pstack
git -C work/refs/poteto/raw/plugins/poteto-plugins rev-parse HEAD
git -C work/refs/poteto/raw/plugins/cursor-plugins rev-parse HEAD

# 3) 计数与清单（脚本在 tmp\）
node tmp\build_inventory.cjs          # 生成 raw\plugins\pstack-inventory.json
node tmp\cursor_meta.cjs              # 打印 cursor 60 skill 描述 + 22 playbook 标题
node tmp\skill_meta.cjs               # 打印 poteto 34 skill 描述
node tmp\pb_list.cjs                  # 打印 22 playbook 与 README 标题
```

输出文件：`work/refs/poteto/raw/plugins/pstack-inventory.json`（cursor: 60 skills、24 principles 分组、22 playbooks；poteto: 34 skills、20 principles、16 playbooks，每条含 description/title）。

## 10. 未核实与坑

- **「四层防御」在官方仓库不存在**：两个 pstack 目录的 .md 里没有对应表述；§6.2 的三种说法全部来自二手材料（FiroYu 文档、量子位、SunSky）。引用时注明来源与转述属性。
- **Ottea 页面抓取失败**：curl SSL 失败，status 35，只有搜索结果标题，无法核实「58 skills」的构成。
- **X 原帖未读**：「1,150 PRs in 4 days」只有搜索摘要；若必须引用，请标注二手。
- **qiwihui 参考站 curl 失败**（2 个 URL），只有搜索摘要；其「36 skills」与当前实测一致。
- **poteto/plugins 的 HEAD 提交时间是 2026-06-06**，早于用户背景里说的 2026-11 开源时间；可能是镜像/时间戳重写，也可能是 fork 历史。不应拿这个 commit 时间当发布日期；以文件内容和 plugin.json 版本（0.9.0）为准。
- **GitHub API 限流**：未认证 60 次/小时；本次抓取后剩 22 次。后续抓树请用 git clone 或缓存文件，不要重复打 API。
- **文件数量口径**：cursor 643 个 pstack 文件包含 statechart/scripts/test/corpus 的 443 个测试语料、6 张 jpg 图（约 2.3MB）与 logo.png；这些不是文档。62 个 SKILL.md 之外的 3 个 benny SKILL.md 在 automations/ 下，未计入「60」。
- **版本差异**：poteto/plugins 的 pstack 是 0.9.0（精简版），cursor/plugins 是 0.15.51（全量版）；引用任何 skill/playbook/原则名时先说明是哪个仓库的快照。

## 11. 对 DSH 落地的初步判断（只基于本报告事实，供 lead 与 dsh-fit 参考）

- **资产性质决定落地形态**：pstack 是「SKILL.md + playbook Markdown + 原则 SKILL.md + 一个模型配置 rule + 少量脚本」；没有插件运行时逻辑、没有 hooks（除了 statechart 的工具脚本）。因此 DSH 落地应以「技能 + 规则」为主，不必做成 DSH 插件；但具体走规则还是技能，需由 dsh-fit 的判定框架拍板。
- **需要映射的 Cursor 约定**：`/poteto-mode` 等斜杠命令（DSH 的技能调用方式）；`subagent_type: "poteto-agent"`（DSH subagent/模型预设）；`~/.cursor/rules/pstack-models.mdc`（DSH 的规则/配置文件路径）；Task/AskQuestion/Todo 工具名；Cursor 内置的 `create-skill`、`deslop`（cursor-team-kit）、`babysit`/`autopilot`（内置）。这些都不是 pstack 自带，是 Cursor 平台能力。
- **最值得优先迁移的**：24 条 principles（每条独立 SKILL.md，可直接做技能或规则集）、poteto-mode 的路由规则与引用原则的可追溯要求、playbooks 原文（bug-fix / feature / eval / opening-a-pr 等）、verification 家族（benchmark-checklist、blast-radius、create-verification-skill 的产物模板、statechart 思路）、show-me-your-work 决策 TSV、evidence-first 的完成条件写法。
- **需要小心照抄的**：模型名与角色表（composer-2.5-fast、claude-opus-4-8/5-5、fable/gemini 等）、Cursor 专属工具与路径；以及「disable-model-invocation: true」这类 Cursor 语义需要对照 DSH 技能语义重写。
- **尚未读的部分**：docs/guide 其余 9 章、why 全文（21KB）、statechart 工具脚本、automations/benny 的 SKILL.md、poteto 版 why/references 的 8 个 sources 文件。如需要我可继续深读。