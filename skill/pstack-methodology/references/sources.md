# 来源与可信度（pstack-methodology）

## 调研档案

- 主档案：`C:\Users\SGY666\Desktop\Note11Tpro\work\refs\poteto\00_SUMMARY.md`
- 报告：`01_github_inventory.md`、`02_pstack_deepdive.md`、`03_other_skill_repos.md`、`05_posts_talks.md`、`06_dsh_fit.md`
- 原始材料：`raw/plugins/cursor-plugins/pstack/`（60 skill + 24 原则 + 22 playbook，v0.15.51）；`raw/plugins/poteto-plugins/pstack/`（34 skill + 20 原则 + 16 playbook，v0.9.0）；`raw/repos/`（how、noodle、brainmaxxing、verification-skill-example）。
- 调研日期：2026-12-15（Asia/Shanghai），5 个子代理 + 主线抓取，curl.exe 直连（web_fetch 对 github.com 被 SSRF 拦）。

## 版本与数据（已核实）

- cursor/plugins pstack：60 个 SKILL.md（36 功能 + 24 原则）、22 playbook、2 subagent；59/60 带 `disable-model-invocation: true`，仅 setup-pstack 例外。
- poteto/plugins pstack 0.9.0：34 个 SKILL.md（14 功能 + 20 原则）、16 playbook、1 subagent。
- DSH 0.3.0-rc.2 机制：读包 README 核实（技能目录优先级、frontmatter、规则链、65,536 字节上限）。

## 可信度标签

- **已核实**：仓库元数据（85 repos 分类）、pstack 两版本结构、how/noodle/brainmaxxing/verification-skill-example 核心文件、DSH 机制。
- **二手**：X 帖子（经 poteto.fyi 第三方汇编）、媒体转述数字（2,500 / 3,000 / 4,000 PR 每月是不同口径，别混用）。
- **未核实**：noodle 只读了 67/678 个 md；poteto/plugins HEAD 提交时间异常（2026-06-06 早于公开时间，疑镜像/时间戳问题）；未运行 watcher/重启实测。

## 本技能

- 名称：pstack-methodology；版本：2.0.0（2026-12-15，完整版）。
- 位置：`~/.dsh/skills/pstack-methodology/`。
- 完整版结构：24 原则 `references/principles/`、36 功能技能 `references/skills/`、22 playbook `references/playbooks/`、`worker.md`、`agents/`、`bugbot-triage.md`、`guide/`、`INDEX.md`；均取自 cursor pstack 0.15.51 原文（frontmatter 去掉，只做工具名替换）。
- 中文速查：`references/principles.md`（24 条短表）、`references/playbooks.md`（10 条常用流程）。
- 未迁移 Cursor 专属能力（见 dsh-adaptation.md 第 4 节）。