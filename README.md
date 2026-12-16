# 🧠 poteto pstack 研究 · DSH 适配（v2.0.0）

[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

> 🎯 把 Lauren Tan（poteto / 土豆姐）的 pstack 工程方法论完整拆出来，落成可安装的 DSH 技能与工作区规则。
> 📦 6 份调研报告 + 1 份成熟度档案 + `pstack-methodology` 技能（60 skill · 24 原则 · 22 playbook，94 文件）+ AGENTS.md v6.2 规则 + 4 个校验脚本。
> 🔗 先看 [`research/00_SUMMARY.md`](research/00_SUMMARY.md) 与 [`research/07_技能规则成熟度档案.md`](research/07_技能规则成熟度档案.md)。

## 📏 实测客户端版本

| 🧪 项目 | 📏 版本 | ✅ 实测程度 |
|---|---|---|
| 本仓库 | v2.0.0 | 纯文档 + 技能 + Node 校验脚本，无 UI |
| DSH 技能扫描 | 0.3.0-rc.2 | ✅ 技能被宿主扫描进入 available-skills（既有实测） |
| 校验脚本 | Node ≥18 | ✅ 本仓库相对路径下 `node scripts/audit-pstack-health.js` → **4/4 通过**，退出码 0 |
| DSH 其他版本 | — | ⚠️ 未实测 |

## 📖 这是什么

对 Lauren Tan（poteto / 土豆姐）公开的 pstack 工程方法论的调研档案，以及适配 DeepSeekRuntime（DSH 0.3.0-rc.2）的完整技能与规则。

**v2.0.0 相对 v1.0.0 的实质变化**：技能目录 94 个文件与 v1 全部不同（v1 是初版转换，v2 是逐轮打磨后的定稿：Cursor 路径硬映射、可回退纪律、断链修复、子代理参数适配）；规则从 v6 升到 **v6.2**；新增可复跑的完整性/内容/断链/规则四项校验。

## ⚡ 30 秒看懂

1. `research/00_SUMMARY.md`：调研总览与结论
2. `research/07_技能规则成熟度档案.md`：11 个打磨锚点、验收与诚实边界
3. `skill/pstack-methodology/SKILL.md`：主回路「先对齐 → 再证真 → 后固化」
4. `rules/AGENTS.md`：pstack 原则整合进 DSH 的中文规则 v6.2

## 🧰 能力面

| 📁 路径 | 📦 内容 |
|---|---|
| `research/` | 6 份调研报告 + 成熟度档案 + 原版文件树清单（`raw/cursor-plugins-tree.json`，校验基准） |
| `skill/pstack-methodology/` | DSH 技能定稿：`SKILL.md` + `references/` 94 个 .md —— 60 skill（36 功能 + 24 原则）、22 playbook、worker 与 subagent 提示词 |
| `rules/AGENTS.md` | 工作区规则 v6.2：三铁律 + 四执行律 + 工具路由 + 验证/纪律 |
| `scripts/` | 4 个校验脚本 + 幂等发版脚本；`npm run check` 一条命令跑完四项验收 |

## 🖥 使用

安装到 DSH（用户级技能）：

```powershell
Copy-Item -Recurse skill\pstack-methodology $env:USERPROFILE\.dsh\skills\
```

之后非平凡任务开工时加载 `pstack-methodology`。验证安装：

```bash
node scripts/audit-pstack-health.js   # 期望：总验收 4/4 通过，EXIT=0
```

（无 UI、无截图 —— 见「⚠️ 诚实缺口」。）

## 🔁 来源与归属

- 原始资料：Lauren Tan（poteto）的 pstack —— `cursor/plugins` v0.15.51、`poteto/plugins` v0.9.0，以及公开帖子、演讲与项目。
- 本仓库是对公开资料的整理、翻译、分析与 DSH 适配；**原始内容版权归原作者**。
- 本仓库不包含第三方仓库的完整副本，仅含原版文件树清单用于完整性校验。
- 本仓库原创部分按 MIT 许可发布，见 [LICENSE](LICENSE) 与 [NOTICE.md](NOTICE.md)。

## 🧪 测试现状

- `node scripts/audit-pstack-health.js`：完整性、技能内容、断链体检、规则体检 **4/4 通过**（退出码 0）。
- 技能曾被 DSH 0.3.0-rc.2 扫描并进入 available-skills。

## ⚠️ 诚实缺口

| ⚠️ 缺口 | 状态 |
|---|---|
| 无 UI / 无截图 | ⚠️ 不适用（纯文档 + 技能仓库） |
| 除 DSH 0.3.0-rc.2 外的宿主版本未测试 | ⚠️ 未实测 |
| 原文全文未随仓库发布（仅文件树清单） | ⚠️ 无法逐字核对内容一致性，只证实文件名一一对应 |
| references 残余 15 处断链 | ⚠️ 指向未收录的 docs/README，主 SKILL.md 断链 = 0 |
| 运行时模型行为 | ⚠️ 验收为离线文件/脚本层，不等于证明模型运行时按主回路走 |

## 📄 许可

MIT（原创整理部分）；原文版权归原作者，见 [NOTICE.md](NOTICE.md)。

## 📅 版本与变更

见 [CHANGELOG.md](CHANGELOG.md)。