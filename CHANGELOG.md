# 📜 变更记录 · poteto-pstack-research

格式：Keep a Changelog 2.0.0；版本判据 SemVer 2.0.0。

---

## v1.0.0 — 2026-12-16（清空重建后按 GitHub 交付模板 v2 首发）

### Added
- 仓库清空重建：旧历史不再保留，`main` 仅含本版。
  证据：本次提交为新的首提交（旧 `2bf7a1d` 不在新 `main` 祖先链上）。
  原因：用户要求「先把这个项目清空 按模版重新发布」。
  影响：旧 commit / 旧链接不可回退；本地备份在 `work/tmp/publish/_poteto_backup_20261216`。
- 新增 `CHANGELOG.md`、`ABOUT.md`、模板化 `README.md`、`docs/github-交付模板.md`、`scripts/release.mjs`。
  证据：本仓库文件。
  原因：GitHub 交付模板 v2 的强制项。
  影响：无行为变化（文档仓库）。

### Changed
- README 改为模板骨架：实测客户端声明、诚实缺口表、版本与变更。
  证据：`README.md`。
  原因：旧 README 无模板要求的强制节。
  影响：无。

### Fixed / Removed / Deprecated / Security / Performance
（无）

### 验证（v1.0.0）
- 文件数：104 个（6 份报告 + 93 个技能 .md + rules/README/LICENSE/NOTICE）
- 敏感信息：无 `SGY666` 残留（发布前检查）
- 本仓库无代码运行验证；DshSkill 扫描为既有实测。

### 时间线（v1.0.0）
| 🕐 时间 | 事件 | 结果 / 证据 |
|---|---|---|
| 2026-12-15 | 完成 pstack 调研与技能落盘 | 93 个 .md / 6 份报告 |
| 2026-12-16 | 按用户要求清空仓库并重建 | 新 orphan 首提交；旧历史移除 |
| 2026-12-16 | 按模板补 CHANGELOG / ABOUT / README | 本文件 + README.md |

### 回退（v1.0.0）
- 这是清空后的首个公开版本，无上一版可退；旧版只存在于本地备份 `_poteto_backup_20261216`。
- 若需回退到清空前的状态：从本地备份恢复并 force push（需人工确认）。
