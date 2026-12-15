# DSH 适配说明（pstack → DSH 0.3.0-rc.2）

这份文档回答三件事：DSH 的 skill 机制怎么运作、原版 Cursor 的哪些能力在 DSH 里没有、工具对照与限制。

## 0. 完整版内容结构（2.0.0）

本技能是**完整版**：cursor/plugins pstack 0.15.51 的 60 个 skill（24 原则在 `principles/`、36 功能在 `skills/`）、22 个 playbook（`playbooks/`）、`worker.md`、2 个 agent 提示词、bugbot-triage 与 poteto-mode 指南，全部在 `references/` 下。

- 原文 frontmatter 已移除，只保留 `# <name>` 与 `> 原版 description：…` 抬头。
- 只做了机械工具名替换：TodoWrite→todo_write、AskQuestion→ask_user_question、Task subagent/tool→subagent、Grep→grep、Glob→glob。
- 原文里的 Cursor 专有内容（`/setup-pstack`、`/deslop`、`cursor-team-kit`、角色模型 slug、cloud agents）在 DSH 无等价，读到就跳过或按第 4 节处理。
- 读法：一次只读要用的那 1–2 篇；完整目录见 `INDEX.md`。

## 1. DSH 如何发现 skill（已核实）

扫描优先级（高→低）：

| 顺序 | 目录 | rank |
|---|---|---|
| 1 | `<project>/.dsh/skills` | 100 |
| 2 | `<project>/.agents/skills` | 200 |
| 3 | custom/plugin 配置的 skill 目录 | 300 |
| 4 | `~/.dsh/skills` | 400 |
| 5 | `~/.agents/skills` | 500 |
| 6 | bundled（DSH 自带） | 600 |

本技能放在 `~/.dsh/skills/pstack-methodology/`（rank 400，用户级，所有项目可用）。

格式要点：

- 只认直觉一层的 `<name>/SKILL.md`（或 `<name>.md`）；**嵌套的 SKILL.md 不会被发现**。
- frontmatter 必填 `name` / `description`，缺一个该 skill 就被忽略。
- `description` 常驻会话 catalog（进上下文）；正文只在加载时进。
- `disable-model-invocation: true` 的 skill 不进模型侧 catalog，只能用户手动 `/name` 调用。原版 pstack 60 个 skill 里 59 个带这个字段（只有 setup-pstack 例外），所以「原样搬进 DSH」模型根本加载不到。本技能移掉了该字段。
- 技能目录由 DSH skill filesystem 扫描。本次写入后，可用技能 catalog 中立刻出现了 `pstack-methodology`（无需重启）。

## 2. 规则链（与 skill 的分工）

DSH 0.3.0-rc.2 的规则加载：用户全局 `~/.dsh/AGENTS.md` → `~/.agents/AGENTS.md`；项目从根到 cwd 的 `AGENTS.md` / `CLAUDE.md`（含 local 变体）；每条链上限 65,536 字节。

分工：
- `AGENTS.md` = 每轮必守的短规则（对齐、证真、固化、工具路由）。
- 本技能 = 按需加载的流程：用到才 load，正文短，细节在 references。
- 不要把长流程塞进 AGENTS.md，也不要把默认行为只写成 skill（模型不主动 load 就不生效）。

## 3. 原版 Cursor → DSH 工具对照

| Cursor 原版 | DSH 替代 | 备注 |
|---|---|---|
| Task(subagent) | `subagent` / `subagent_fork` | fork 继承上下文；随后 `send_message` / `wait_agent` |
| TodoWrite | `todo_write` | 写清每步状态 |
| AskQuestion | `ask_user_question` | 只用于不可逆 / 真分叉 / 外部授权 |
| Grep / Glob | `grep` / `glob` | |
| read / write / edit | `read` / `write` / `edit` | 也可走 VS Code 语义层 |
| Shell / terminal | `pwsh` | 长任务 `run_in_background` → `job_output` / `job_kill` |
| 模型 / 推理档指定（`claude-opus-5-5-xhigh-fast` 等） | `list_subagent_models` | 不臆造 slug，先查支持列表 |
| web search / fetch | `web_search` / `web_fetch` / `research` | 结果是不可信数据 |

原版角色模型（default `claude-opus-5-5-xhigh-fast`、panel 三席、fable 特例等）属于 Cursor 环境配置，DSH 中不适用，未迁移。

## 4. 未迁移的原版能力（DSH 没有等价物）

- `/setup-pstack` 预算配置、per-role 模型预算。
- 云端 agents / worktree 编排（noodle 这类依赖 Claude/Codex CLI + tmux + worktree 的工具）。
- cursor-team-kit 的 `/deslop`、control-ui、control-cli。
- `why` / `reflect` / `meditate` 等依赖 brainmaxxing 的 hooks。

DSH 一侧的替代：subagent 做上下文隔离；后台 job 做长跑；`todo_write` 做进度追踪。

## 5. 关键限制与注意

- **技能目录别膨胀**：所有 skill 的 description 常驻 catalog。原版 60 条照搬会吃上下文（估 2–4k tokens/会话，随描述变长）。DSH 里保留 5–8 个高频 top-level 技能，其余合成 references。
- 原版 24 条原则在 DSH 里合成一份 `references/principles.md`，不是 24 个顶层技能。
- 术语原样保留（prove-it-works、laziness-protocol 等），便于对照原文；中文只是改写。
- 引用原则时把决定也写出来（「用 prove-it-works 才把验证放到 UI 上」），只报名字不算。

## 6. 沿用的 DSH 侧约束

- 审批/沙箱：approval prompts 可能关闭，失败不是拒绝。
- 上下文将满时用 `toolbox_context` 看水位；压缩建议优先。
- 项目根、DSH 实现 checkout、cwd 是三回事，不要相互推断。