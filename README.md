# 🧠 poteto pstack 研究 · DSH 适配

[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

> 🎯 把 Lauren Tan（poteto）的 pstack 工程方法论完整拆出来，并落成可安装的 DSH 技能。
> 📦 6 份调研报告 + 93 个 .md 的 `pstack-methodology` 技能（60 skill · 24 原则 · 22 playbook）+ `rules/AGENTS.md` v6。
> 🔗 直接读 `research/00_SUMMARY.md`；或把 `skill/pstack-methodology` 复制到 `~/.dsh/skills`。

## 📏 实测客户端版本

| 🧪 项目 | 📏 版本 | ✅ 实测程度 |
| --- | --- | --- |
| 本仓库 | — | 纯文档 + 技能，无可执行客户端代码、无 UI 截图 |
| DSH 技能扫描 | 0.3.0-rc.2（开发机） | 技能被宿主扫描进入 available-skills（单次实测） |
| DSH 其他版本 | — | ⚠️ 未实测 |

## 📖 这是什么

对 **Lauren Tan（poteto / 土豆姐）** 公开的 pstack 工程方法论的调研档案，以及适配 **DeepSeekRuntime（DSH 0.3.0-rc.2）** 的完整版技能。

调研日期：2026-12-15（Asia/Shanghai）。方法：5 个子代理 + 主线抓取，`curl.exe` 直连 GitHub / 站点。

## ⚡ 30 秒看懂

1. `research/00_SUMMARY.md`：总览与结论
2. `skill/pstack-methodology/SKILL.md`：主回路「先对齐 → 再证真 → 后固化」
3. `rules/AGENTS.md`：把 pstack 原则整合进 DSH 全局行为规则的中文版（v6）

## 🧰 能力面

| 📁 路径 | 📦 内容 |
| --- | --- |
| `research/` | 6 份调研报告：00 总览、01 GitHub 盘点、02 pstack 深读、03 其他技能仓库、05 帖子与演讲、06 DSH 适配 |
| `skill/pstack-methodology/` | DSH 技能完整版：`SKILL.md` 索引 + `references/` 93 个 .md（约 308 KB）—— 60 skill（36 功能 + 24 原则）、22 playbook、worker 与 subagent 提示词 |
| `rules/AGENTS.md` | pstack 原则整合进 DSH 全局行为规则的中文版（v6） |

## 🖥 使用

安装到 DSH（用户级技能）：

```powershell
Copy-Item -Recurse skill\pstack-methodology $env:USERPROFILE\.dsh\skills\
```

之后非平凡任务开工时加载 `pstack-methodology`。

（无 UI、无截图 —— 见「⚠️ 诚实缺口」。）

## 🔁 来源与归属

- 原始资料：Lauren Tan（poteto）的 pstack —— `cursor/plugins` 的 pstack v0.15.51、`poteto/plugins` 的 pstack 0.9.0，以及公开帖子、演讲与项目（详见 `research/` 与 `skill/pstack-methodology/references/sources.md`）。
- 本仓库是对公开资料的整理、翻译、分析与 DSH 适配；**原始内容的版权归原作者**。
- 本仓库**不包含** `raw/` 原始抓取快照（第三方仓库副本）。
- 本仓库原创部分按 MIT 许可发布，见 [LICENSE](LICENSE) 与 [NOTICE.md](NOTICE.md)。

## 🧪 测试现状

- 无自动化测试（文档 + 技能）。
- 技能曾被 DSH 0.3.0-rc.2 扫描并进入 available-skills。

## ⚠️ 诚实缺口

| ⚠️ 缺口 | 状态 |
| --- | --- |
| 无 UI / 无截图 | ⚠️ 不适用（纯文档仓库） |
| 除 DSH 0.3.0-rc.2 外的宿主版本未测试 | ⚠️ 未实测 |
| 无自动化校验/CI | ⚠️ 未提供 |
| 原文引用版权归原作者（MIT 仅覆盖原创整理） | ✅ 已在 NOTICE 声明 |

## 📄 许可

MIT（原创整理部分）；原文版权归原作者，见 [NOTICE.md](NOTICE.md)。

## 📅 版本与变更

见 [CHANGELOG.md](CHANGELOG.md)。