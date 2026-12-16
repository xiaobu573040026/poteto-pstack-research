# 📜 变更记录 · poteto-pstack-research

格式：Keep a Changelog 2.0.0；版本判据 SemVer 2.0.0。

---

## v2.0.0 — 2026-12-16（清空重建 · 最新成果完整同步）

**这一版改变了什么行为**：把本地逐轮打磨后的 pstack 技能（94 文件）与规则 v6.2 全量发布到仓库，并让校验脚本在新仓库相对路径下可复跑。

**旧配置还能用吗**：能。这是文档 + 技能仓库，无 state.json、无 preset id、无工具改名，旧版技能目录结构完全兼容；覆盖安装即可。

**怎么退回去**：见文末「回退机制」。

### Added
- 新增 `research/07_技能规则成熟度档案.md`：11 个打磨锚点、4/4 验收、可回退点与诚实边界。
  证据：`research/07_技能规则成熟度档案.md`；`node scripts/audit-pstack-health.js` → 4/4 通过。
  原因：v1 只有调研报告，没有「规则与技能逐轮打磨到什么程度」的可追溯档案。
  影响：读者可据此判断成熟度，不影响旧文件。
- 新增 4 个可复跑校验脚本 + `npm run check` 入口。
  证据：`scripts/audit-pstack-health.js` 等；本仓库根运行退出码 0。
  原因：v1 声称「无自动化校验」，无法证伪完整性声明。
  影响：新增 Node ≥18 依赖（仅校验时）；不影响技能安装。
- 新增原版文件树清单 `research/raw/cursor-plugins-tree.json`（1.2 MB / 4847 项）。
  证据：完整性脚本据此逐名核对 60+22。
  原因：没有基准清单就无法证明「60 skill / 22 playbook 收齐」。
  影响：仓库体积增加约 1.2 MB。

### Changed
- 技能目录 `skill/pstack-methodology/` 94 个文件全部更新为本地定稿版。
  证据：逐文件 SHA256 对比，旧仓库副本 vs 本地 = **94/94 不同**（`Get-FileHash -Algorithm SHA256`）。
  原因：v1 发布后本地又完成路径映射、可回退纪律、断链修复、子代理参数适配等打磨，从未同步。
  影响：覆盖安装后技能内容变化；旧版可从 tag v1.0.0 恢复。
- `rules/AGENTS.md` 从 v6 升到 **v6.2**。
  证据：文件首行版本号 + 变更历史末行 v6.2；规则体检脚本通过。
  原因：新增 A3 可回退纪律、C2 工作区外文件例外。
  影响：规则常驻内容变化，需重启 DSH 让 watcher 刷新。
- README / ABOUT 按交付模板 v2 重写（实测声明、诚实缺口表、数字加粗）。
  证据：本版 README.md / ABOUT.md。
  原因：v1 文档缺模板强制节。
  影响：仅文档。

### Fixed
- `scripts/release.mjs` 的仓库名从错误的 `dsh-skill-mcp-manager` 修正为 `poteto-pstack-research`。
  证据：`release.mjs` 第 7 行。
  原因：v1 从其他仓库复制脚本时漏改，发版会打到错误仓库。
  影响：修复后才能用脚本发版本仓库。
- 校验脚本的本机绝对路径改为仓库相对路径。
  证据：4 个脚本内 `require('path').join(__dirname,...)`；在本仓库根实测 4/4 通过。
  原因：硬编码本机路径导致他人下载后脚本无法运行，且违反模板「不提交本机路径」。
  影响：脚本可移植；不影响技能。

### Removed / Deprecated / Security / Performance
（无）

### 验证（v2.0.0）
- `node scripts/audit-pstack-health.js` → `[PASS]` ×4，`总验收: 4/4 通过`，`EXIT=0`。
  - 完整性：原版 60 skill+principle / 22 playbook 逐名对应；92 个 md 无空文件。
  - 技能内容：9 条硬约束断言全 ok；poteto-agent DSH 覆盖说明存在。
  - 断链：总数 15，主 SKILL.md = 0（符合预期残余）。
  - 规则：v6.2 = 历史末行。
- 敏感信息：发布目录内 `SGY666` 仅存在于历史调研记录（research/06 快照、成熟度档案命令示例）与 CHANGELOG 旧条目描述，脚本中的可执行路径已全部改为相对路径。
- 本仓库无运行时代码；DSH 技能扫描为既有实测（0.3.0-rc.2）。

### 时间线（v2.0.0）
| 🕐 时间 | 事件 | 结果 / 证据 |
|---|---|---|
| 2026-12-15 | v1.0.0 发布（初版转换） | 远端 commit 26f219a，tag v1.0.0 |
| 2026-12-15~16 | 本地逐轮打磨技能与规则（11 锚点） | 94 文件更新，AGENTS 升 v6.2，4/4 校验脚本成型 |
| 2026-12-16 21:xx | 发现智能体忘记同步仓库 | 逐文件 SHA256：94/94 不同 |
| 2026-12-16 21:xx | 克隆旧仓库做回退点 + 清空重建 | 本地备份 commit 26f219a 可一键恢复 |
| 2026-12-16 21:xx | 发布 v2.0.0 | 本 CHANGELOG + tag + release + 附件 |

### 回退机制
三件套：tag `v2.0.0` + release + 附件 `.tgz`；旧版 tag `v1.0.0` 仍在远端历史。

```bash
# 1) 回到 v1（源码 checkout）
git clone <repo> && git checkout v1.0.0

# 2) 用 release 附件覆盖技能
# 下载 v1.0.0 附件，按 README 的 Copy-Item 步骤覆盖 ~/.dsh/skills

# 3) 本版出问题的回退验证三步
# 覆盖安装后：重启 DSH → 技能列表出现 pstack-methodology → node scripts/audit-pstack-health.js 4/4
```
回退前检查：本仓库无 state.json，无需迁移状态；若本地技能目录被改过，先备份 `~/.dsh/skills/pstack-methodology`。

### 旧版本
- v1.0.0 — 2026-12-15：初版发布（见 git tag v1.0.0）。