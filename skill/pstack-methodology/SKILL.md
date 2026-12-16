---
name: pstack-methodology
description: 土豆姐（Lauren Tan / poteto）的 pstack 工程方法论完整版，已适配 DSH：收齐原版 60 个 skill（36 功能 + 24 原则）、22 个 playbook、worker 与 subagent 提示词。非平凡任务开工时加载：先复述目标与最小改动，按任务选 playbook，用真实产物证真，把教训固化成结构，守上下文窗口，不阻塞人类。涉及写代码、修 bug、调查、重构、验证、性能、迁移，或用户提到 pstack / poteto-mode / 土豆姐方法时使用。
---

# pstack 方法论（DSH 适配 · 完整版）

来源：Lauren Tan（poteto / 土豆姐）的 pstack（cursor/plugins 0.15.51）。原文共 60 个 skill（36 功能 + 24 原则）、22 个 playbook、2 个 subagent prompt，以及 worker.md、bugbot-triage 等。
本技能把**全部原文**收进 `references/`（DSH 工具名已替换），主文件保留 poteto-mode 的主回路与总路由。一条技能，内容完整。

## 何时加载
- 非平凡任务开工：多步、跨文件、写代码、修 bug、重构、调查、性能、验证、迁移。
- 用户提到 pstack / poteto-mode / 土豆姐方法。
- 准备宣布「完成」「已修复」「已验证」。

## 硬约束：references 里的 Cursor 专有路径 → DSH 映射（读到即换算，别照抄）

references/ 收的是原版 Cursor 原文，里面残留的 Cursor 专有路径在本机 DSH **不存在**；执行任何一条前先按此表换算，照抄会生成 DSH 加载不到/调用不了的东西：

| 原文里的写法 | DSH 里正确做法 |
|---|---|
| `.cursor/skills/verify-<app>/`、`.cursor/skills/<name>/` | `.dsh/skills/verify-<app>/`、`.dsh/skills/<name>/`（DSH 只扫 <project>/.dsh/skills 与 ~/.dsh/skills，不扫 .cursor） |
| `~/.cursor/skills/*` | `~/.dsh/skills/*` |
| `~/.cursor/rules/pstack-models.mdc`、model/role 预算配置 | DSH 无等价：读到 setup-pstack / arena / swarm 里"从该文件取模型行"时，跳过该步，改用当前会话可用模型，不要去找这个文件 |
| `/deslop`（cursor-team-kit）、`control-ui` / `control-cli` | DSH 无等价插件：跳过；用本技能已有的 unslop / no-prose 等替代思路，别尝试调用不存在的命令 |
| `agent-transcripts/`、`~/.cursor/projects/<slug>/...` 读历史 | DSH 会话历史走 dsh-toolbox 的 toolbox_history，不要 glob .cursor 路径 |
| `.cursor/rules/**`、`.cursor/skills/**`（no-prose 的审计范围） | DSH 的 agent-facing 文本在 `AGENTS.md`/`CLAUDE.md`、`.dsh/`、`.agents/`、以及本技能的 `SKILL.md`/`references/`；审计这些，而不是跳过——这是土豆姐招牌「audit unstructured agent-facing text」在 DSH 的等价动作 |
| Task subagent / TodoWrite / AskQuestion 等 | 见 references/dsh-adaptation.md 工具对照表（subagent / todo_write / ask_user_question） |
| subagent 的 `subagent_type: generalPurpose`、`readonly: true`（how/poteto-mode 等） | DSH 的 `subagent` 只接受 description/name/prompt/provider/model/reasoning_effort——没有 readonly 开关、没有 subagent_type。照抄会传错参数：去掉这两个字段，用 prompt 写明「只读探索、不改文件」即可 |

判据：任何一步若要求读写 `.cursor/` 路径、或调用 `/deslop` 等 DSH 不存在的命令，先换算或跳过，并在交付里写明；不要因为"原文这么写"就让产物落到一个 DSH 扫不到的目录。

**references 内部链接绝大多数已修复（拍平目录导致的断链 55 处已按正确相对路径重连；剩 15 处指向原版未收录的 docs/README，属预期）。可用 work/refs/check-pstack-brokenlinks.js 复测**：若仍遇到断链——按文件名在本技能内定位：功能技能读 `references/skills/<name>.md`，原则读 `references/principles/principle-<name>.md`，playbook 读 `references/playbooks/<name>.md`，指南读 `references/guide/`；指向 docs/guide/0x 或 README 的属未收录原文，跳过即可。主技能 SKILL.md 及其直接引用均无断链，主回路不受影响。

## 主回路：先对齐 → 再证真 → 后固化

1. **对齐（in-your-own-words）**
   第一条响应用自己的话复述：目标｜要解决的真实问题｜最小改动。不复述用户原话，不等确认，接着开工（原文：references/skills/in-your-own-words.md）。
2. **选 playbook**
   按任务对类型（见下方 playbook 表）；把选中的步骤写进 `todo_write`，跳过的步骤写理由。没有匹配的 playbook，先用 figure-it-out 造一个可审计的步骤表。
3. **证真（prove-it-works）**
   完成 = 验收标准逐项满足 + 可复现证据。编译通过、文件时间戳、「我以为」、缓存结果、代理指标都不算。在匹配的表面上验证（改 UI 就看 UI；改 CLI 就跑 CLI）。「inconclusive」「wrong surface」不算通过。失败输出也留下。
4. **固化（encode-lessons-in-structure）**
   纠错层级（从强到弱）：架构/数据结构 → 类型/lint/测试/CI → 运行时验证 → rules/skills/AGENTS.md 文字。每纠正一次先问：能不能变成确定性检查？同一错误第二次出现 = 文字规则失效，必须做成检查、测试或流程。一次性 bug 不写成 checklist 技能，蒸馏成原则。
   **可回退是成熟的标志**：任何改动前先留备份或 git 基线，改完验证能还原；交付写明回退方式（tag / 备份文件 / 命令）。无法回答"怎么退回去"就不算完整。

## 六条核心原则（完整 24 条见 principles/）

| 原则 | 一句话 | 全文 |
|---|---|---|
| in-your-own-words | 复述目标与最小改动后开工 | skills/in-your-own-words.md |
| prove-it-works | 没有运行时证据不算修好 | principles/principle-prove-it-works.md |
| laziness-protocol | 先删后加；最小改动；不乱加抽象 | principles/principle-laziness-protocol.md |
| encode-lessons-in-structure | 教训落在结构里，不靠反复提醒 | principles/principle-encode-lessons-in-structure.md |
| guard-the-context-window | 大材料进 subagent，主线只留摘要与文件指针 | principles/principle-guard-the-context-window.md |
| never-block-on-the-human | 可逆的先做；不可逆 / 真分叉 / 外部授权才问 | principles/principle-never-block-on-the-human.md |

## 完整目录（全部在 references/ 下）

### 24 条原则 — `references/principles/principle-*.md`

`attack-the-premise` · `boundary-discipline` · `build-the-lever` · `encode-lessons-in-structure` · `exhaust-the-design-space` · `experience-first` · `explain-the-number` · `fix-root-causes` · `foundational-thinking` · `guard-the-context-window` · `laziness-protocol` · `make-operations-idempotent` · `migrate-callers-then-delete-legacy-apis` · `minimize-reader-load` · `model-the-domain` · `never-block-on-the-human` · `outcome-oriented-execution` · `prove-it-works` · `redesign-from-first-principles` · `separate-before-serializing-shared-state` · `sequence-verifiable-units` · `subtract-before-you-add` · `test-behavior-not-implementation` · `type-system-discipline`

（每个文件名为 `principle-<name>.md`；中文速查表：`references/principles.md`）

### 36 个功能技能 — `references/skills/<name>.md`

| 名字 | 做什么 |
|---|---|
| architect | 先写类型、签名、模块结构再写代码 |
| arena | 并行跑 N 个候选，选 base 后嫁接 |
| automate-me | 自动生成/刷新你的「-mode」技能 |
| benchmark-checklist | 审查一次性能测量（limiter、调参、可复现性） |
| blast-radius | 找出一次改动可能打断的其它地方 |
| bro | 用人话说清上一条消息（去术语） |
| correct | 找出 agent 在本仓库反复犯的错并逐个固化 |
| create-formal-verification-skill | 生成项目级形式化验证技能 |
| create-verification-skill | 生成项目级「驱动应用验证」技能 |
| figure-it-out | 没有合适 playbook 时设计可审计的流程 |
| how | 「X 是怎么运作的」— 改前先走一遍代码 |
| in-your-own-words | 复述用户目标与最小改动 |
| interrogate | 对抗式评审 / 多模型评审 |
| ketchup | 把上次以来的变化讲清楚 |
| ketchup-video | 带字幕视频版的 /ketchup |
| maintain-formal-verification-skill | 代码变动后维护形式化验证 |
| maintain-verification-skill | 定期维护验证技能与特征图 |
| make-bot-ui | 做 bot UI |
| no-comments | 生成 Comment Sicko、处理意见并给固化建议 |
| no-prose | 审计面向 agent 的散文，能变成可执行规则的就替换 |
| poteto-help | pstack 使用引导 |
| poteto-mode | 主路由：原则、playbook、subagent 的全部入口 |
| recall | 从自己的会话历史重建近期工作上下文 |
| reflect | 从当前对话里挖可复用的学习并归类 |
| reframe | 用更准确的专业词重构提问 |
| setup-pstack | 配置 pstack 每角色用的模型与推理预算 |
| sharpen | 把任务做得更深而不是更大，然后重写提示词 |
| show-me-your-work | 长跑任务留可审查的决策轨迹 |
| statechart | 用 TLC / Lean 4 检查 TLA+ 模型并画 Mermaid 状态图 |
| swarm | 并发 fan-out N 个 worker，收口成一份报告 |
| tdd | 仅在用户明确要求 TDD 时走失败测试先行 |
| teach | 把一份工作讲明白到他人真懂 |
| technical-writing | 分层技术写作标准（Diátaxis 等） |
| typescript-best-practices | TypeScript 最佳实践（改 .ts/.tsx 时） |
| unslop | 去掉写作里的 AI 味 |
| why | 「为什么是这样 / 为什么选它」的设计缘由 |

### 22 个 playbook — `references/playbooks/<name>.md`

| playbook | 何时 |
|---|---|
| investigation | 只读调查 / 对比 |
| bug-fix | 修 bug |
| feature | 新功能 |
| refactoring | 重构（行为不变） |
| perf-issue | 性能问题 |
| prototype | 先造原型比较 |
| multi-phase-plan | 多阶段 / 迁移 |
| autonomous-run | 长跑 / 无人值守 |
| pause-safely | 必须中断时安全暂停 |
| session-pickup | 接手别人的会话 |
| shipping | 把 stack 送到 main |
| babysit | 盯 PR 状态与评审 |
| opening-a-pr | 开 PR |
| eval | 做 eval |
| hillclimb | 性能/质量爬坡 |
| autopilot-full | 全自动驾驶式长任务 |
| autopilot-stack | 自动处理 PR stack |
| worktree-cleanup | 清理 worktree |
| runtime-forensics | 运行时取证 |
| trace-forensics | trace 取证 |
| visual-parity | 视觉对齐核对 |
| authoring-a-skill | 写技能 |

（中文速查版 10 条：`references/playbooks.md`；完整 22 条在 `references/playbooks/`）

### 其它原文

- `references/worker.md` — 给每个 subagent 的 worker 规则（worker.md 是每个 subagent 的第一句要读的文件）
- `references/agents/poteto-agent.md` — poteto subagent 提示词模板
- `references/agents/comment-sicko.md` — Comment Sicko 提示词模板
- `references/bugbot-triage.md` — Bugbot 评论分类处理规则
- `references/guide/02-poteto-mode.md` — poteto-mode 指南
- `references/INDEX.md` — 全部 60 个 skill + 22 个 playbook 的完整索引表

## 常用路由（原版 poteto-mode 的触发）

- 首条消息 → 先 in-your-own-words；每个 subagent brief、PR Why、最终报告都以目标开头。
- 写代码 → 先命名 data shape；跨函数边界 → **architect**；fan-out → **swarm**；bakeoff → **arena**；有争议的设计 → **interrogate**。
- 散文（回复也算）→ **unslop**；文档 / PR 描述 / commit message → **technical-writing**。
- 测得一个数字 → **benchmark-checklist**；问「为什么」→ **why**；「怎么运作」→ **how**。
- 长任务 / 无人值守 → **show-me-your-work**；PR 状态 → **babysit**；把绿的 stack 送走 → **shipping**。
- 生成或维护验证 → create-verification-skill / maintain-verification-skill / create-formal-verification-skill / maintain-formal-verification-skill。
- 写技能 → playbooks/authoring-a-skill.md；触发词拼写 → sharpen / reframe。

## DSH 工具映射
| 原版（Cursor） | DSH |
|---|---|
| Task / 子代理 | `subagent` / `subagent_fork`，接 `send_message` / `wait_agent` |
| TodoWrite | `todo_write` |
| AskQuestion | `ask_user_question` |
| Grep / Glob | `grep` / `glob` |
| 读 / 写 / 改文件 | `read` / `write` / `edit` |
| Shell | `pwsh`（长任务 `run_in_background` → `job_output` / `job_kill`） |
| 模型选择 | `list_subagent_models`（只按支持列表，不臆造 slug） |
| 搜索取证 | `web_search` / `web_fetch` / `research` |

原文里出现的 Cursor 专有命令（/setup-pstack、/deslop、cursor-team-kit）与角色模型 slug 在 DSH 无等价，读到就跳过；细则见 `references/dsh-adaptation.md`。

## 上下文纪律
- 大输出、长日志、重复读 → subagent；主线只保留结论 + 文件路径。
- 一次回复算完成，不留「略」「同上」「参照上文」。
- 上下文将满：把状态写进文件，交 subagent 或开新会话接续。
- 按需读 references：一次只读你要用的那 1–2 篇（其余不要整体加载）。

## 不卡人类
- 可逆 / 能测 → 直接做，做完再呈现。
- 不可逆（force-push、删数据、外发消息、花钱）、真偏好分叉、外部授权 → `ask_user_question`。
- 不把能跑的检查丢给用户；能跑就自己跑并贴输出。

## 完成前检查单
- [ ] 目标复述过；没做范围外的事。
- [ ] 选了 playbook，步骤进了 `todo_write`；跳过项有理由。
- [ ] 验收标准逐项有匹配表面的证据（命令输出 / 页面 / 文件）。
- [ ] 失败与反例检查过，不只留成功证据。
- [ ] 教训固化到结构，或写明为何做不到。
- [ ] 未验证的标「未验证」；给出回滚方式。
- [ ] 未省略回滚或下一步。

## 反模式（来自原版）
- 没验证就并行；并行只会更快产 slop。
- 只做「最小/最快修复」，不问根因。
- 只在抽象计划上做 adversarial review。
- 只有软约束，没有硬约束。
- 把踩过的 bug 做成 checklist 当 skill；把一次性事故写成长期规则。
- 把写作 / 沟通外包给 AI；把 agent 当作不思考的外包。
- 把全部技能丢进 catalog。

## references 结构
- `references/principles.md` — 24 条原则中文速查表
- `references/principles/principle-*.md` — 24 条原则原文（DSH 适配）
- `references/skills/<name>.md` — 36 个功能技能原文
- `references/playbooks.md` — 10 条常用流程中文速查
- `references/playbooks/<name>.md` — 22 个 playbook 原文
- `references/worker.md`、`references/agents/`、`references/bugbot-triage.md`、`references/guide/`
- `references/INDEX.md` — 完整索引（60 skill + 22 playbook 的原文描述）
- `references/dsh-adaptation.md` — DSH 机制差异与能力边界
- `references/sources.md` — 出处、版本、可信度