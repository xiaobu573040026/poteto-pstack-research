# pstack 24 条原则（短表）

来源：cursor/plugins 的 pstack 0.15.51，24 个 `principle-*` 目录（原文每条是独立 SKILL.md，位于 `work/refs/poteto/raw/plugins/cursor-plugins/pstack/skills/principle-*/SKILL.md`）。
DSH 版合成这一份短表：名字保留原文，一句话是按原文改写的触发条件与做法；不是逐字翻译。

| 原则 | 何时适用 | 做法 |
|---|---|---|
| **attack-the-premise** | 两个以上修复共享同一前提却反复失败 | 写下前提，直接验证它，再决定是否修 |
| **boundary-discipline** | 要跨函数边界改动 | 先钉清契约与数据形状，再动内部 |
| **build-the-lever** | 任何非平凡工作 | 先造能自动做成 / 自动证明的工具、脚本或检查 |
| **encode-lessons-in-structure** | 每次纠正 | 教训落到类型 / 测试 / CI / 架构；文字规则只是补丁 |
| **exhaust-the-design-space** | 无先例的新交互或架构决策 | 先造 2-3 个原型对比再选 |
| **experience-first** | 产品、UX、功能范围取舍 | 用户愉悦优先于实现便利 |
| **explain-the-number** | 要报任何数字 | 带口径、时间、出处；不同口径不混用 |
| **fix-root-causes** | 修 bug | 找根因，不做最快症状补丁 |
| **foundational-thinking** | 写逻辑之前 | 先定核心类型、数据结构、并发共享什么、骨架与特性顺序 |
| **guard-the-context-window** | 大输出、长日志、上下文将满 | 交 subagent；主线只留摘要与文件指针 |
| **laziness-protocol** | 重构、定 diff 大小、想加抽象 | 偏删除与最小改动；能删就删 |
| **make-operations-idempotent** | 设计写操作或批处理 | 让操作可重跑、重试安全 |
| **migrate-callers-then-delete-legacy-apis** | 改 API | 同波迁移全部调用方并删除旧 API，不留兼容层 |
| **minimize-reader-load** | 代码难以追踪 | 数层数与隐藏状态；收缩单调用 wrapper；缩小可变作用域 |
| **model-the-domain** | 写代码前 | 先建领域模型 / 状态机 / 表，别用散落布尔或重复假设 |
| **never-block-on-the-human** | 需要人类才能继续 | 可逆的先做；不可逆、真偏好分叉、外部授权才问 |
| **outcome-oriented-execution** | 重写、迁移 | 直奔目标架构，不保留一次性兼容状态 |
| **prove-it-works** | 准备声明完成 | 要运行时 / 真实对象证据；编译、lint、推断不算 |
| **redesign-from-first-principles** | 新需求并入旧设计 | 按「第一天就是这样设计」重设计 |
| **separate-before-serializing-shared-state** | 并发与共享状态 | 先拆共享可变状态，再考虑串行 |
| **sequence-verifiable-units** | 多步工作 | 切成可验证的小单元，逐个验证与提交 |
| **subtract-before-you-add** | 要加新东西 | 先删死重，在更简单的基座上建 |
| **test-behavior-not-implementation** | 写测试 | 测契约 / 行为，不锁实现细节 |
| **type-system-discipline** | 状态与数据建模 | 用类型让非法状态不可表示，不靠注释与约定 |

## 使用方式

- 回复里引用原则时，写清是哪条原则改变了你的哪个决定（只点名、没改变决定 = 没有用）。
- 极少数情况下复数原则冲突：常见冲突是 laziness-protocol vs exhaust-the-design-space（先问要比较还是可直接删）；以及 minimise-reader-load vs boundary-discipline。冲突时写下取舍与理由。

## 原版要点（已核实）

- 24 条原则同时出现在 cursor/plugins pstack 0.15.51 与 poteto/plugins 0.9.0（后者 20 条）。
- 原版 60 个 skill 里 59 个带 `disable-model-invocation: true`，只有 setup-pstack 例外；这些原则只能靠 slash 命令加载。DSH 里本技能改写成一份普通可加载的 reference。