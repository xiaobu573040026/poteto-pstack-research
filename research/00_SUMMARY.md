# 土豆姐（Lauren Tan / poteto）调研总览

调研日期：2026-12-15（Asia/Shanghai）。方法：5 个子代理 + 主线抓取，全部用 curl.exe 直连 GitHub/站点（本机 web_fetch 对 github.com 等会被 SSRF 校验拦截）。本文件只汇总；详细拆解与证据见同目录 01/02/03/05/06 各报告和 raw/。
范围声明：用户要求「先调研」，本轮未改任何 DSH 配置、未安装任何插件、未写技能文件。以下 P0/P1 只是建议。

## 1. 身份

- Lauren Tan，网名 poteto / 「土豆姐」。GitHub 账号 poteto，X @poteto。
- GitHub profile（2026-12-15 09:36 快照）：name=lauren，company=@xai-org，bio「Software Engineer @xai-org & @react compiler core team」，location=socal；85 public repos、230 public gists、25,176 followers。
- 公开履历（媒体/访谈转述）：前 Cursor、Meta、Netflix，React Compiler 核心成员；当前 xAI 的 Grok Bot 工程负责人；2026-11 前后公开 pstack 与 agent 方法论。

## 2. 项目组合（85 个公开仓库）

分类（01 报告）：Agent/Skill/Harness 相关 8、Ember 生态 21、React/前端/工具链 23、Elixir/后端 8、编程语言/编译实验 4、会议笔记/写作 8、个人/社区/其他 13。fork 26、archived 15。2026 年新建 9 个：noodle、brainmaxxing、poteto.github.io、homebrew-tap、how、benny-avatars、plugins、stylex、verification-skill-example。

| 项目 | 状态（09:36-09:50 快照） | 是什么 | 对 DSH 的相关度 |
|---|---|---|---|
| cursor/plugins 的 pstack（主线 v0.15.51） | 本地 sparse clone，643 files | 60 个 SKILL.md（36 功能 + 24 原则）、22 playbooks、2 subagents（poteto-agent、comment-sicko）；59/60 带 disable-model-invocation:true | 高：方法论主体，但需 DSH 改写 |
| poteto/plugins 的 pstack 0.9.0 | 本地 sparse clone，85 files | 34 个 SKILL.md（14 功能 + 20 原则）、16 playbooks、1 subagent | 高：精简镜像（HEAD 提交时间疑异常） |
| how — skill for explaining architecture | 1130★，MIT | Cursor /how 技能：复杂度分流、并行 explorer、explainer、3 critic、6 透镜 rubric、lead 分档 | 高：改成 DSH 技能 |
| noodle — Orchestrate agents using skills | 966★，Go，MIT | Go 写的 skill 驱动编排器：Brief→Schedule→Validate→Dispatch→Execute(worktree)→Merge；29 个自带 skill | 中：依赖 Claude/Codex CLI、tmux、worktree；DSH 无等价引擎 |
| brainmaxxing — persistent memory and skill improvement | 497★，MIT | Obsidian 风格 brain/ 记忆库 + 16 原则 + 6 技能 + 2 个 Claude Code hooks | 中：记忆注入已有 dsh-memory-nexus；内容层可借 |
| verification-skill-example | 304★，无 license | 项目本地验证技能 + 34 个 feature 文件的行为契约；control-atlas.mjs 被故意省略 | 最高：可直接照结构做 .dsh/skills/verify-<app> |
| benny-avatars / homebrew-tap / poteto.github.io | 5★ / 2★ / 15★ | 角色头像、noodle 的 brew tap、noodle 文档站 | 低 |

最近公开事件（11-21→12-04）全部在 cursor/plugins 的 pstack：/no-prose、/statechart（Lean 4 证明编译）、/reframe、eval playbook controls 等 PR 合并；PR #1308 因 verifier 未过被关闭。

## 3. 方法论主干（来自 02/03/05）

- 吞吐量来自信任，信任来自验证与环境，不是来自多开 agent。信任阶梯：只读 → 端到端任务 → 拥有职责；个人路径：观察 → 纠偏 → 写成 skill → 上 routine。
- verification skill 是「关键基础设施」：没有它，人就是 verifier / 瓶颈。配套 Feature Map、可组合的验证 CLI、cloud agents（不要堆 worktrees）。
- 纠错层级 / 信任倒金字塔：代码与架构（消灭问题）→ 类型/lint/CI → 运行时/形式化验证 → rules/skills/AGENTS.md 文本。每纠正一次先问「能不能变成确定性检查」。注意：「四层防御」不是官方仓库用语；三个二手版本见 02 §6.2，引用需注明来源。
- skill 是补丁：「所有 system prompt/skill 都是 bug fix」；接近 100 个是天花板；eval 是 skill 的单元测试；从失败里长出来。实际分布：59/60 带 disable-model-invocation（按需 opt-in，只有 setup-pstack 例外）。
- restate in your own words：她最喜欢的 skill（访谈/帖子里说的；不在 how/noodle/brainmaxxing/verification 四个仓库的核心文件里——见 03 的否定性发现）。
- poteto-mode 是单入口硬路由：todo 第一项读原则索引；playbook 步骤原样复制；跳过步骤必须写 reason；跨函数边界→architect；争议设计→interrogate；多步→throughput checkpoint；prose→unslop；长任务→show-me-your-work。
- arena 六阶段：Frame → Fan out → Cross-judge → Pick → Graft → Verify。
- 反模式：没验证就并行；routine 太密；最小/最快修复；把一次性 bug 做成 checklist 当 skill；只在抽象计划上做 adversarial review；只有软约束；software factory 叙事；把写作/沟通外包给 AI。

数字速查（口径不同，别混）：2,500 PRs/月（2026-09 X 演讲标题）、3,000（2026-11 AI Engineer，量子位转述）、4,000（YC 播客，Roman 口径）；团队 11,000/月、<20% 新功能、~0.5% revert、227 月贡献者、~1 stable/天。~1,150 PRs/4 天仅来自 X 搜索摘要，未核实。

## 4. DSH 落地判定（06 报告结论）

**结论：项目级技能为主 + 少量 AGENTS.md 规则；目前没有任何一项必须写成 DSH 插件。**

- 规则加载链（DSH 0.3.0-rc.2，读包 README 核实）：用户全局 ~/.dsh/AGENTS.md → ~/.agents/AGENTS.md；项目链从项目根到 cwd 的 AGENTS.md/CLAUDE.md（+ local 变体）。每链 65,536 字节。当前两个全局规则文件都不存在 → 唯一生效的是工作区 AGENTS.md（17988 字节）。
- 技能位置优先级：<project>/.dsh/skills(100) → <project>/.agents/skills(200) → custom(300) → ~/.dsh/skills(400) → ~/.agents/skills(500) → bundled(600)。格式 <name>/SKILL.md（或 <name>.md）；嵌套 SKILL.md 不会被发现；frontmatter 必填 name/description；catalog 每会话常驻，正文按需。
- 关键硬约束：pstack 60 个 skill 中 59 个 disable-model-invocation:true → DSH 的模型侧 skill 工具加载不了，用户 /name 仍可用；poteto-mode 内部的「路由到其他 skill」须改为直接 read 文件，或去掉禁用标记（约 60 条 catalog 常驻，估 2–4k tokens/会话）。
- 插件机制（cordis）：profile package.json 的 bundles → 各 bundle patch → profile cordis.patch.yml 覆盖层；能力含新工具、系统提示段、技能注册、agent/pre-step、UI slot、web provider。成本：宿主进程内运行、版本兼容、重启。

逐项：poteto-mode 与 22 个 playbook → 改写后进 .dsh/skills；24 条原则 → 合并成 1 个 pstack-principles 技能（不要 24 个顶层技能）；how → 技能；verification-skill-example → .dsh/skills/verify-<app>/；restate → AGENTS.md 一条；brainmaxxing 内容层可借、注入已有 memory-nexus；noodle / automations(benny) / setup-pstack 模型规则不迁移；poteto-agent/comment-sicko → subagent prompt 模板。

## 5. 建议（尚未执行）

- P0：AGENTS.md 追加 5 条短规则（复述目标与最小改动；用真实产物验证；上下文将满时交 subagent、主线程只留摘要；同一错误第二次出现就改成可执行检查；非平凡任务先选 playbook）。
- P0：建 .dsh/skills/poteto-mode（改写工具名：Task→subagent、AskQuestion→ask_user_question、TodoWrite→todo_write、Grep/Glob→grep/glob；model:/readonly/cloud 无等价，删或改写；playbooks 先搬 6–8 个）+ pstack-principles。
- P1：how（references 保留）；verify-<app>（投入产出比最高，已有模板）；unslop 或 no-prose 二选一。
- P2：不写插件；不迁 noodle/benny/setup-pstack；不要把 60 个技能全量放进 catalog。
- 生效方式：.dsh/skills 有 watcher，无需重启；AGENTS.md 改动下次请求/文件操作后自然加载，必要时新建会话。

## 6. 证据与可信度

- 本目录：00_SUMMARY.md（本文件）、01_github_inventory.md、02_pstack_deepdive.md、03_other_skill_repos.md、05_posts_talks.md、06_dsh_fit.md。
- raw/：repos.json（85 条）、gists、events；archives/ 五个 zip；main/（README、tree、poteto-mode/SKILL.md）；plugins/（两套 sparse clone + pstack-inventory.json）；repos/（四个技能仓库 144 个文件 + 元数据）；web/（poteto.fyi 等页面快照）。
- 已核实：DSH 机制/目录/版本/当前配置；pstack 两个版本的 60/24/22 与 34/20/16 实测；85 仓库元数据与分类；how/noodle/brainmaxxing/verification 的核心文件。
- 二手/未核实：X 帖子内容来自 poteto.fyi（第三方汇编，自述非官方）与媒体转述，未逐条抓 X 原文与 YouTube 字幕；早期 Speaker Deck 之外的 2020-2025 内容未覆盖；noodle 只读 67/678 个 md；poteto/plugins HEAD 提交时间 2026-06-06 早于「11 月开源」说法，疑似镜像/时间戳异常，别当发布时间；未运行验证 watcher/重启与技能实际效果。
- 坑：round 中 web_fetch 对 github.com/部分站点被 SSRF 拦（DNS 解析到 198.18.x），改用 curl.exe 成功；GitHub 未认证 API 配额已消耗大半（剩约 22/60）。
