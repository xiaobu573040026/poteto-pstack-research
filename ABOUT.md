# 60 个 skill + 22 个 playbook：把土豆姐的 pstack 完整落成 DSH 技能

## 3 行说完

- 痛点：pstack 原文散在 60 个 skill、22 个 playbook、2 个 subagent 里，读不完也记不住。
- 怎么做：全部收进 `references/`，做一个 DSH 技能（`pstack-methodology`）+ 6 份调研报告 + AGENTS.md v6。
- 一个数字：**93 个 .md**，约 308 KB。

## 为什么会有这个

Lauren Tan（poteto）的 pstack 提倡「先对齐 → 再证真 → 后固化」。原文分散、工具名是 Cursor 的，直接拿来在 DSH 里用不了。

## 我怎么做的

- 5 个子代理 + 主线抓取做完调研（`research/` 6 份）
- 60 个 skill 全部转换（去 frontmatter、替换 DSH 工具名）
- 规则落到 `rules/AGENTS.md` v6

## 和别人的差别

| 🧩 维度 | 🧠 本仓库 | 📦 直接看原文 |
| --- | --- | --- |
| 语言 | 中文索引 + 原文 references | 英文原文 |
| 工具名 | 已换 DSH | Cursor |
| 调研 | 6 份报告 + 可信度标签 | 无 |

## 现在到哪一步

- ✅ 60 skill / 24 原则 / 22 playbook 已收齐（93 个 .md）
- ✅ DSH 技能扫描通过（0.3.0-rc.2 单次实测）
- ⚠️ 无 UI、无截图、无 CI

## 下一步

- 增加自动化检查；补更多宿主版本实测。