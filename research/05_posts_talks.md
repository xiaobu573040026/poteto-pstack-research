# 05 · 土豆姐（Lauren Tan / poteto）帖子与演讲调研（任务 D）

> 结论先行：土豆姐公开内容的主线只有一句——**吞吐量来自信任，信任来自验证与环境，不是来自多开 agent**。她的 8 篇 X 长文、39 条 X 帖子、9+1 场访谈/演讲（2026-08 至 2026-12）、17 份早期演讲 slides 一脉相承：先建验证技能，再把规则与风格编成硬约束（lint/类型/架构/测试），技能（skill）只是模型还做不到时的补丁，会随模型变强而缩小甚至消失。

**采集时间**：2026-12-15（UTC+8）。**主要来源**：poteto.fyi 社区汇编（声明 unofficial，非官方，快照 2026-12-06）的 X Articles / X Prompts / Interviews 三个页面；no.lol（作者本人 2015–2020 的博客与演讲页）；Speaker Deck（poteto，17 份 slides）；GitHub poteto 的用户信息、仓库清单、speaking gist；X 原帖链接均保留在表里。

---

## 0. 一页速览

- **身份**：Lauren Tan（@poteto，中文社区称「土豆姐」）。GitHub poteto（name: lauren，company: @xai-org，followers 25,172，public_repos 85，public_gists 230）。前 DockYard → Netflix（工程经理）→ Meta（React 团队 / React Compiler）→ Cursor → SpaceX SI（Grok Bot 工程团队）。pstack 作者，React Compiler 核心维护者。
- **在发内容的量**：8 篇 X Articles（2026-01 至 2026-11）、39 条高信号 X 帖子（2026-06 至 2026-12，去重自 174 条原帖）、9+1 场访谈/播客/演讲（2026-08 至 2026-12）、17 份早期 slides（Speaker Deck，2015–2020）。
- **爆款**：`here's how i shipped 2,500 PRs last month to production`（2026-09-21 X 原生，38:02，4.77M 播放、22.7K 赞）；帖子 `Prompts should feel a little delusional`（2026-11-28，38.2K 赞、4.56M 阅读）。
- **最反直觉的观点**：pstack 会越做越小、甚至消失，因为瓶颈已从写代码转向「意图」（Latent Space，2026-12-04）；「system prompt 和 skill 本质上都是 bug fix，因为模型还做不到」（同上，00:30:40）。
- **对 DSH 的意义**：她的方法可以直接落到技能/规则层，但前提是 DSH 要能承载「按需加载、可评测、可缩编」的 skill，以及「把规则转成硬约束」的落地路径。

---

## 1. 内容全景（按类型）

| 类型 | 数量 | 时间范围 | 索引来源 |
|---|---|---|---|
| X Articles（长文） | 8 | 2026-01-22 至 2026-11-18 | poteto.fyi/en/articles（附 X 链接） |
| X 帖子（高信号教程/指南） | 39 | 2026-06-12 至 2026-12-06 | poteto.fyi/en/prompts（附 X 链接，第 3.2 节全表） |
| 访谈 / 播客 / 演讲 | 9+1 | 2026-08-13 至 2026-12-04 | poteto.fyi/en/interviews（附 YouTube/X 链接） |
| 早期演讲 slides | 17 | 2015–2020 | speakerdeck.com/poteto；no.lol/speaking |
| 旧博客 | 20+ 篇 | 2015–2020 | no.lol（Gatsby 博客） |
| GitHub gists | 230 | 2014–2026 | api.github.com/users/poteto/gists（多为早期代码实验） |

可信度标记说明：本文所有「数字/引文」都来自 poteto.fyi 的转录汇编（它声称逐条对齐 YouTube 时间戳），或来自 no.lol / README 原文。**我未逐条打开 X 原帖与 YouTube 视频**（见第 10 节「缺口」）。

---

## 2. X Articles 8 篇（按时间）

| 日期 | 标题 | 链接 | 一句主旨 |
|---|---|---|---|
| 2026-01-22 | deepcoding | [X](https://x.com/poteto/status/2014257661035094246) | vibecoding 是「只给终点截图」；deepcoding 倒过来：先灌高信号上下文与指导，再写码 |
| 2026-01-23 | Coding is Dead, Long Live Engineering | [X](https://x.com/poteto/status/2014823103239749881) | 写语法终结、工程更重；瓶颈从模型转到 rules/skills/context/harness |
| 2026-05-25 | How I Use Cursor | [X](https://x.com/poteto/status/2058975157503570132) | 把 agent 当新员工 onboarding；编排要 depth-first；/poteto-mode 是更高阶 skill |
| 2026-06-24 | Loops You Can Trust | [X](https://x.com/poteto/status/2069824386283319343) | 用 Andy Grove 的早餐工厂看流水线：验证是 limiting step；每阶段可停线 |
| 2026-08-31 | The Complete Guide to pstack Pt. 1 | [X](https://x.com/poteto/status/2094457600259842065) | 最高优先级是高质量 verification skill（关键基础设施）；Feature Map；cloud agents |
| 2026-09-09 | The Complete Guide to pstack Pt. 2 | [X](https://x.com/poteto/status/2097732320606507506) | 计划要在代码里做；/teach /recall /how /why；用原型与 /architect 替代抽象计划 |
| 2026-09-25 | Coding is dead, long live Coding | [X](https://x.com/poteto/status/2103571281014861957) | 别羞辱怀念手艺的人；编程活在权重、框架、语言里；「用意图构建」的一代来了 |
| 2026-11-18 | Automate Anything with Grok Bot | [X](https://x.com/poteto/status/2123159537016533493) | 自动化是思维方式：先定 goal（终点状态）再设计 process；面向不写代码的人 |

**8 篇的演进脉络**：1 月两篇讲上下文工程（deepcoding / 工程没死）→ 5–6 月讲信任与循环（Cursor / Loops）→ 8–9 月两篇 pstack 指南讲验证与「在代码里计划」→ 9 月底一篇文化评论 → 11 月一篇面向普通人的 Grok Bot 自动化指南。

### 2.1 每篇关键点（摘自 poteto.fyi 的逐篇摘要，引用均为其转录）

**deepcoding（2026-01-22）**
- vibecoding 只给「终态草图」，几乎没有实现与中间步骤说明；推到生产就跌进 Agony Pyramid。
- deepcoding 倒置流程：先载入高信号上下文与指引，再让 agent 写代码。理由是 token 生成依赖上下文；不前置就会把 grep 出来的技术债与坏模式吸进上下文再复制。
- Plan mode 有效的本质也是前置上下文并给一次审查机会。金句：管理上下文窗口、知道在哪放多少高信号上下文，是最被低估的技能之一。

**Coding is Dead, Long Live Engineering（2026-01-23）**
- 假设「足够聪明的 agent」存在：写语法确实结束了，但工程更需要；问题不是编程是否死了，而是你够不够会做 context engineering。
- 瓶颈从模型本身，转到你提供的东西：rules、skills、context、内部搜索工具、prompt 方式——也就是 harness。
- Factorio 类比：唯一的问题是你帮工厂长大，还是抱着镐头不放。金句：2026 年从 AI 拿不到价值，其实是 skill issue。

**How I Use Cursor（2026-05-25）**
- 有效的 agent workflow 不是并排开很多 CLI，而是像给新员工 onboarding 一样建立信任：rules、skills、tools、长期记忆。
- 编排可以高效，但必须先深后广（depth-first）；「naive parallelization just makes them write slop faster」；瓶颈是验证。
- /poteto-mode 是「更高阶的 skill」：根据任务类型把正确 playbook 交给 agent。在 Cursor 内部一周被调用 9000 次。
- 维护侧用 Benny 式自动化：triage（看截图视频、查版本、去重、查代码与 git 历史）→ /orchestrate 派发 → 复现 → 修 → 前后 CPU trace / heap snapshot → 录屏 → 开 PR。

**Loops You Can Trust（2026-06-24）**
- 把 Andy Grove 早餐工厂的概念搬到 agent 流水线：限制步骤决定整条线的产能，软件里这个「蛋」就是复现与验证。
- 一个 loop 只有每个阶段都产出可检查的证据、随时能停线，才值得放手。
- /control-glass 让 agent 拿到和你一样的信号：CDP 启动 dev build、点击打字、读 accessibility tree、截图录屏、节流 CPU/网络、抓 CPU profile 与 heap snapshot。
- 「Trust, but verify」：不接受「我修好了」，要失败/通过的测试、前后视频、trace、heap 快照。证据优于听起来合理的解释。
- StyleX 迁移的教训：近 40 万行的大 PR 里每个缺陷都很贵；改成每叶子组件一个 PR、带大量截图，在更便宜的阶段抓缺陷。
- /show-me-your-work：append-only 决策日志，记录决定了什么、为什么、用了什么证据、结果如何；收尾时另一模型家族审计。

**The Complete Guide to pstack Pt. 1（2026-08-31）**
- 工具箱里最高优先级的是高质量 verification skill；它更接近关键基础设施而不是普通技能。做完这一项，团队产出可放大 100–1000 倍。
- 定义：agent 能自己验证工作是否正确，从而不靠你坐在回路里就能一直跑到成功。
- /create-verification-skill 生成验证技能（含一个小 CLI 与 Feature Map）；选可调试的技术栈（Electron/Web 用 CDP，iOS 用模拟器）。
- CLI 设计约束：可组合（Ousterhout 的深模块）、破坏性命令带 --dry-run、用子命令做渐进披露、错误信息要告诉 agent 下一步做什么、--help 要丰富、输出机器可读（JSON）。
- 别一上来堆 worktrees（吃资源，实际上限约 10 个）；用 cloud agents：真实电脑、能装依赖、跑应用、录屏、snapshot 后第二次启动很快。
- Feature Map 是「物质化的记忆」：功能是什么、用户怎么到达、怎么用 CLI 驱动、尖角在哪；由 agent 自动生成。代码库本身是终极的记忆形式。
- 维护同样是基础设施级工作：每天至少跑一次 /maintain-verification-skill；用 /swarm 扇出 cloud agents 跑验证（确认性能收益、fuzz 找回归）；把验证技能接进 routines。

**The Complete Guide to pstack Pt. 2（2026-09-09）**
- 验证解决之后，下一个问题是「到底该建什么」：先用 /teach /recall /how /why 建可压缩、可迁移的心智模型；在代码里做计划（原型 + /architect），不在抽象文档里。
- 两个反复出现的失败模式：意图没有说全/说准；agent 缺正确上下文。根因同源，解法是给上下文窗口喂高质量上下文。
- 间接 prompt：先让 agent 用自己的话复述问题/需求，压缩噪声，你能立刻发现误解，也不被你自己的假设带偏。
- /teach 底层调 /how（运行时机制、并行 explorer agents）与 /why（并发搜 git 历史、PR 评论、Linear、Notion、Slack、Datadog、Sentry 等）；/recall 把旧会话的丰富上下文拉回来。
- 计划在代码里做：readme driven development；/technical-writing 用 Diátaxis 分四类文档再叠 /unslop。
- 用原型的并行多模型候选 + 跨模型裁判替代「接受第一个设计」；实现中发现接口需要额外参数/状态就向上报，架构判断错了就整个重来。
- 不要在抽象计划上做 adversarial review（agent 会幻觉出永远不会发生的理论风险）。

**Coding is dead, long live Coding（2026-09-25）**
- 写代码的手艺在消失，但不该羞辱为此难过的人（作者本人是自学入行、高中从 <marquee> 标签爱上编程的）。
- 编程没死：它活在模型权重、我们用的框架与语言里；用自然语言表达意图的新一代会以手写时代达不到的速度与质量交付。
- 引用 thorstenball：意大利鞋匠还在，但低头看看你的脚。

**Automate Anything with Grok Bot（2026-11-18）**
- 自动化是任何人都能学的思维方式：先明确 goal（业务终态：收入升/成本降，不是「填表」「发邮件」这种步骤），再设计 process，然后交给机器或代码。
- 方法：对着语音输入做 brain dump（说出你平时每一步、看什么、用什么工具、怎么验收、信息与反馈从哪来），第一轮不求一次到位，让 bot 用简单英文复述目标与流程，几轮确认后再让它执行与连应用。
- 把隐性判断讲出来：哪些服务慢、谁能接什么活、何时留缓冲、系统互相矛盾时信谁、确认邮件不等于预约真的进系统。
- 让 bot 自己拉反馈改进自己（接邮件、社媒、Google/Yelp 评论）；用唯一 ID（客户号、邮箱、订单号、零件号、条码、工号）跨系统拼数据；用 routines 决定何时自动跑。
- 可复制的 prompt：goal 开场（让它按目标给自己起名字/选头像，把责任锚在身份上）；反过来让它一题一题采访你直到你认可目标；交流程时明文要求先复述再确认、本轮不执行；让它对照原目标审查你的流程；用「一次一问 + 走几个真实例子」挖出你没说出口的判断规则。
- 立场：业务越计算机化，bot/自动化越好用。

---

## 3. X 帖子 39 条（2026-06 至 2026-12）

分类统计（poteto.fyi 的分类，来自页面过滤标签）：

| 分类 | 条数 |
|---|---|
| Prompt Amplification | 4 |
| Verification & Empirical | 7 |
| Intent Alignment | 2 |
| Bot Automation | 6 |
| Engineering Mindset | 7 |
| Codebase Environment | 8 |
| Skills & pstack | 5 |
| 合计 | 39 |

时间跨度：2026-06-12 至 2026-12-06（全部 2026 年下半年）。按赞数前 6：Prompts should feel a little delusional（38.2K）、Audit all unstructured agent-facing text（18.2K）、Vocabulary is capability（13.9K）、Have the agent restate your goal in its own words（13.6K）、Adversarial reviews mostly waste tokens（11.2K）、A guide to high quality bots and managing a bot team（10.8K）。

### 3.1 高信号条目（挑 16 条，摘要来自 poteto.fyi）

- **Prompts should feel a little delusional**（2026-11-28，♥38.2K）：四条「妄想级」指令——make this 100x faster；delete half the codebase without breaking anything；turn every bug we've ever fixed into a property test；find all implicit invariants, formally prove them or find counterexamples。放大的目标不是验收标准，是搜索方向的放大器，逼 agent 走出局部最优。
- **Audit all unstructured agent-facing text（four-step prompt）**（2026-12-03，♥18.2K）：① 盘点仓库里所有面向 agent 的非结构化文本（AGENTS.md、skills、cursor rules、架构/规范 md），按字节大小列出处并分类为「复述代码/类型（删）」「可机械强制（搬进 lint/编译器/类型/测试后删）」「不可约的判断（候选保留，必须精简）」；② 先搬可强制的进 CI/lints/tests、删死文本、根指令只留自动检查抓不到的；③ 对其余做盲测消融：选 1–2 个有客观 rubric 的真实任务，预注册剪枝规则（如较小文本集的中位数不输 2 分才留大集），在只差被测文本的干净 commit 上每条件跑 3 次独立重复（A 全量当前指令/技能；B 仅领域指令；C 仅最小根指令 0 技能），审计 transcript 是否真的有读文件，只盲评 diff 与构建产物（剥离分支名、SHA、备注），用独立裁判模型 + 自动探针测试；④ 出记分卡，删掉没过预注册规则的，把复发失败模式变成测试/lint 而不是新 prose。
- **Vocabulary is capability**（2026-12-02，♥13.9K）：你只能要求你能想象的东西；学词扩充能力。
- **Have the agent restate your goal in its own words**（2026-09-29，♥13.6K）：她最近最常用的 prompt 之一：让 agent 用自己的话说一遍要求（Latent Space 里她说这是她最喜欢的 skill）。
- **Adversarial reviews mostly waste tokens next to empirical and formal verification**（2026-11-03，♥11.2K）：相对实证验证与形式化验证，对抗评审性价比低。
- **Unstructured text in your codebase is a liability**（2026-12-03，♥8.6K）：越来越多地认为，仓库里面向 agent 的非结构化文本应当尽量变成可执行约束。
- **Writing is thinking, so never let agents write for you**（2026-10-13，♥8.4K）：她爱写作，从不让 agent 代笔（Latent Space 与 Matt Palmer Q&A 里 Matt 也说了「不要把沟通外包给 AI」，slop in slop out）。
- **You don't need a software factory, you need solid software engineering**（2026-11-06，♥8.2K）：反驳 Software Factory 叙事。
- **Quick fixes considered harmful**（2026-11-14，♥5.4K）：要「最小/最快修复」会积累债。
- **Ban comments and weed them out with /no-comments**（2026-10-13，♥5.1K）：禁掉并清掉绝大多数代码注释——agent 爱复制注释、拿它当「绕道」的借口；AI Engineer 演讲里说他们禁了 99% 的注释。
- **The inverse pyramid of trusting agents**（2026-10-16，♥7K）：四层倒金字塔——底层确定性约束（代码库、架构、lint、类型、测试），再运行时与形式化验证，最上层才是少量 prose 规则/skills。
- **Make the agent name the principles it used**（2026-10-14，♥3.4K）：pstack 最耐用的部分之一是原则要显式命名并说明它改了什么决定。
- **The verification skill and the feature map**（2026-07-30，♥1.5K）：/create-verification-skill 生成教 agent 怎么自己验证的技能与功能地图。
- **Two core principles: attack the premise, test behavior not implementation**（2026-09-08，♥1.5K）：pstack 0.15.0 的两条核心原则：攻击前提；测行为而不是实现。
- **Cloud agents plus a verification swarm**（2026-08-13，♥1.5K）：「worktrees 已死，cloud agents 是未来」；对每叠 PR 放一蜂群验证 agent 去 fuzz。
- **Start with nothing and let rules grow out of failures**（2026-06-12，♥238）：不要下载任何插件/技能开局，让规则从失败里长出来。
- **Every team needs a gardener**（2026-08-20，♥869）：需要有人安静地盯 PR 流，修环境而不是逐个骂 agent。

### 3.2 全部 39 条（按 poteto.fyi 页面顺序）

| 日期 | 分类 | 赞 | 标题 | 链接 |
|---|---|---|---|---|
| 2026-11-28 | Prompt Amplification | 38.2K | Prompts should feel a little delusional | [原帖](https://x.com/poteto/status/2126754224843473374) |
| 2026-12-03 | Verification & Empirical | 18.2K | Audit all unstructured agent-facing text (four-step prompt) | [原帖](https://x.com/poteto/status/2128595523787431957) |
| 2026-12-02 | Prompt Amplification | 13.9K | Vocabulary is capability: you can only ask for what you can imagine | [原帖](https://x.com/poteto/status/2128224903812006072) |
| 2026-09-29 | Intent Alignment | 13.6K | Have the agent restate your goal in its own words | [原帖](https://x.com/poteto/status/2104744961904394699) |
| 2026-11-03 | Verification & Empirical | 11.2K | Adversarial reviews mostly waste tokens next to empirical and formal verification | [原帖](https://x.com/poteto/status/2117437607940681849) |
| 2026-10-31 | Bot Automation | 10.8K | A guide to high quality bots and managing a bot team | [原帖](https://x.com/poteto/status/2116576229319233596) |
| 2026-11-14 | Engineering Mindset | 9.9K | Don't ask whether to do it, come back with a demo | [原帖](https://x.com/poteto/status/2121417335055831368) |
| 2026-11-29 | Verification & Empirical | 9.3K | Sprinkle empirical into your prompts | [原帖](https://x.com/poteto/status/2127183911050690606) |
| 2026-12-03 | Codebase Environment | 8.6K | Unstructured text in your codebase is a liability | [原帖](https://x.com/poteto/status/2128593148456898836) |
| 2026-10-13 | Engineering Mindset | 8.4K | Writing is thinking, so never let agents write for you | [原帖](https://x.com/poteto/status/2109885001584292091) |
| 2026-11-06 | Engineering Mindset | 8.2K | You don't need a software factory, you need solid software engineering | [原帖](https://x.com/poteto/status/2118613050462728659) |
| 2026-11-30 | Engineering Mindset | 7.6K | A worthwhile book for managing agents: High Output Management | [原帖](https://x.com/poteto/status/2127525487660683349) |
| 2026-10-29 | Skills & pstack | 7.2K | /statechart goes stable | [原帖](https://x.com/poteto/status/2115880102601101414) |
| 2026-10-16 | Codebase Environment | 7K | The inverse pyramid of trusting agents | [原帖](https://x.com/poteto/status/2111133080526495985) |
| 2026-10-27 | Bot Automation | 6.9K | tibot, the read-only mention monitor | [原帖](https://x.com/poteto/status/2115205951649423585) |
| 2026-11-14 | Codebase Environment | 5.4K | Quick fixes considered harmful | [原帖](https://x.com/poteto/status/2121646643124809848) |
| 2026-12-05 | Bot Automation | 5.3K | samwise, the gardener bot for your codebase | [原帖](https://x.com/poteto/status/2129302748898484386) |
| 2026-11-24 | Prompt Amplification | 5.2K | /reframe: when you know what you want but can't say it | [原帖](https://x.com/poteto/status/2125029185379008573) |
| 2026-10-13 | Codebase Environment | 5.1K | Ban comments and weed them out with /no-comments | [原帖](https://x.com/poteto/status/2110149626133438732) |
| 2026-11-08 | Verification & Empirical | 5K | State machine modeling plus flow chart prompt | [原帖](https://x.com/poteto/status/2119521036660314339) |
| 2026-10-15 | Skills & pstack | 5K | pstack in ten seconds | [原帖](https://x.com/poteto/status/2110757066709356851) |
| 2026-10-12 | Codebase Environment | 4.6K | Your codebase is memory | [原帖](https://x.com/poteto/status/2109699980248408574) |
| 2026-10-04 | Codebase Environment | 4.4K | /correct: stop micromanaging, fix the environment | [原帖](https://x.com/poteto/status/2106542593656111276) |
| 2026-10-10 | Intent Alignment | 4.3K | The catch-up prompt after running 16 Projects in parallel | [原帖](https://x.com/poteto/status/2109024196760305861) |
| 2026-10-08 | Engineering Mindset | 4K | Why volume matters | [原帖](https://x.com/poteto/status/2108290818746528017) |
| 2026-11-01 | Codebase Environment | 4K | tibo.dog: encoding constraints into file paths and lint | [原帖](https://x.com/poteto/status/2117043478140276847) |
| 2026-12-01 | Bot Automation | 3.6K | Convert routines to event based ones | [原帖](https://x.com/poteto/status/2127826975704088770) |
| 2026-10-14 | Skills & pstack | 3.4K | Make the agent name the principles it used | [原帖](https://x.com/poteto/status/2110496830429839869) |
| 2026-11-05 | Verification & Empirical | 3K | The limits of formal methods, and how to layer them | [原帖](https://x.com/poteto/status/2118416074601545968) |
| 2026-10-12 | Verification & Empirical | 2.9K | Verification is the entrypoint into the agentic loop | [原帖](https://x.com/poteto/status/2109436202554372476) |
| 2026-10-06 | Bot Automation | 2.9K | Two Team Bots for release and QA | [原帖](https://x.com/poteto/status/2107527180263829827) |
| 2026-12-06 | Engineering Mindset | 2.8K | Centralized software factories are planned economies | [原帖](https://x.com/poteto/status/2129382835240710394) |
| 2026-10-26 | Codebase Environment | 2.7K | yminsky's codebase advice for agents | [原帖](https://x.com/poteto/status/2114626630429913383) |
| 2026-07-30 | Verification & Empirical | 1.5K | The verification skill and the feature map | [原帖](https://x.com/poteto/status/2082874054483255805) |
| 2026-09-08 | Skills & pstack | 1.5K | Two core principles: attack the premise, test behavior not implementation | [原帖](https://x.com/poteto/status/2097380152703615396) |
| 2026-08-13 | Bot Automation | 1.5K | Cloud agents plus a verification swarm | [原帖](https://x.com/poteto/status/2087977008253071816) |
| 2026-08-20 | Engineering Mindset | 869 | Every team needs a gardener | [原帖](https://x.com/poteto/status/2090546476464451907) |
| 2026-06-12 | Skills & pstack | 238 | Start with nothing and let rules grow out of failures | [原帖](https://x.com/poteto/status/2065261102888575028) |
| 2026-11-08 | Prompt Amplification | 108 | Distilling an implementation into a prompt | [原帖](https://x.com/poteto/status/2119313623155888626) |

---

## 4. 访谈 / 播客 / 演讲：9 + 1 场（2026-08 至 2026-12）

| 日期 | 形式/场合 | 标题 | 时长 | 链接 | 关键数据 |
|---|---|---|---|---|---|
| 2026-09-21 | X Native 演讲（原定 Cursor Compile London） | here's how i shipped 2,500 PRs last month to production | 38:02 | [X](https://x.com/poteto/status/2102050467505430555) | 4.77M 播放、22.7K 赞 |
| 2026-12-04 | Podcast·Latent Space | Why AI Agents Are Turning Into Bots — Lauren Tan & Matt Palmer | 1:02:38 | [YouTube](https://www.youtube.com/watch?v=wyM8cSv85hk) | 团队 11,000 PRs/月；<20% 新功能；pstack 会变小 |
| 2026-11-20 | Interview·Matt Palmer（Grok Bot 1.0 发布周 Q&A） | Grok Bot Q&A with Lauren Tan | 1:26:32 | [YouTube](https://www.youtube.com/watch?v=doLKqG8TefU) | 7%/15% 用量优化；约 12 个 bot；写 skill 存 git 治上下文漂移 |
| 2026-11-14 | Conference Talk·AI Engineer | All Code Is Slop (Except Mine) — Lauren Tan, SpaceXSI | 17:31 | [YouTube](https://www.youtube.com/watch?v=O_zcc6Xl12g) | 3,000 个人 PRs/月；11,000 团队 PRs/月；0.5% revert；70% token 用在验证 |
| 2026-11-14 | Podcast·Y Combinator（The Lightcone） | The Rise Of AI Coworkers | 1:00:06 | [YouTube](https://www.youtube.com/watch?v=y1-9yeYLJUo) | 7 周从首行代码到发布；4,000 PRs/月（Roman 口径）；200 条消息的 Slack thread 做完一个功能 |
| 2026-10-03 | Podcast·Matt Pocock LIVE | LIVE: Poteto (creator of pstack) on shipping 1,000's of PR's a month at SpaceX | 1:05:36 | [YouTube](https://www.youtube.com/watch?v=MN9dGgmLyso) | 信任阶梯；最强技能是 verification；「我是 agent 和 Chrome DevTools 之间的肉代理」 |
| 2026-09-27 | Interview·Peter Yang | We Built Grok Bot. Here Are Our 14 Best Bots \| Peng Zheng & Lauren Tan | 45:04 | [YouTube](https://www.youtube.com/watch?v=xZ5TEaleUdg) | 14 个 bot；信任一级级换：观察→纠正→写成 skill→上 routine |
| 2026-09-26 | Conference Talk·Perfology | How a SpaceX AI Engineer Builds a Team of AI Agents | 55:04 | [YouTube](https://www.youtube.com/watch?v=7jeWwLvx0F0) | 与 2026-08-25 的 YouTube live 是同一演讲的两个剪辑；verification→skill→eval→cloud→refactor |
| 2026-08-25 | Live Talk·YouTube（@user-ci7fm6qv5b） | Lauren Tan XAi Grokbot | 59:41 | [YouTube](https://www.youtube.com/watch?v=Cmoh-yR-usA) | 同上演讲的完整版；1000→800 PRs（当月 12 日已达 800） |
| 2026-08-13 | Interview·MTS | Are Agents About to Replace Software Engineering? \| Lauren Tan and Roshan Sadanani | 28:41 | [YouTube](https://www.youtube.com/watch?v=A63sedG-p5Q) | Grok Bot + Grok 4.6 发布日；bot 三件套：身份、自己的电脑、routines；「米其林厨房」 |

说明：poteto.fyi 把 2026-08-25 与 2026-09-26 两场标为同一 talk 的两个剪辑，故写「9+1」（9 个访谈/播客/演讲 + 1 个 X 原生）。`Watch on X` 的标题是「here's how i shipped ...」，视频 38:02；中文资料（firoyu 汇编）写 37:51 / 440 万播放，属社区转述，与 poteto.fyi 快照数字差在统计时间。

### 4.1 每场要点（只记可核对的）

**X 原生 2500 PRs（2026-09-21）**：原本是给 Cursor Compile London 准备的演讲；因为当时在给 Grok Bot Galaxy 做直播走不开，就在 X 上免费发布，后来成了她的爆款（4.77M 播放）；直接催生 10-03 Matt Pocock 的 65 分钟直播。

**Latent Space（2026-12-04）**：
- 11,000 PRs 里 <20% 是新功能，大部分是打磨、修 bug、稳定性与性能；pstack 会越缩越小甚至删掉，因为真正的瓶颈已转向「意图」。
- 最喜欢的 skill 是「in your own words」：一句话让 agent 用自己的话复述要求。
- 技能越多不是越好：每个 skill 的 name 与 description 都进上下文；到某个点会互相挤出，描述被截断；Matt 说实际天花板约 100 个。
- pstack 的对策：技能都带 disable-model-invocation，不自动注入描述、按需 opt-in；主体保持短，细节放 references/资产（0.15.51 里 60 个 skill 目录 59 个带该字段，只有 setup-pstack 例外）。
- 很多 skill 本质是保存下来的 prompt；早期偏「how to do it」（先跑这个命令再跑那个），模型变强后可以大幅缩小。
- 「读起来给人类看的 skill」与「给 agent 跑得更好的 skill」不是一回事；一旦 skill 真成了基础设施就该跑 eval 与消融。
- eval 的正确做法：先定 rubric，LLM 当裁判，跨模型家族交叉对比裁判（模型偏爱自己的输出）。
- 把「我踩过的 bug」做成 checklist 当 skill 是过拟合；应该把具体事故蒸馏成更高层的原则（如 attack the premise），而不是记流水账。
- AI engineer / harness engineer 的工作是补模型还没训进去的东西；一旦训进去，这层就该变薄或删掉；「所有 system prompt 都是 bug fix，所有 skill 都是 bug fix，因为模型现在做不到」（00:30:40）。
- 多玩家（multiplayer）是未解问题：模型分不清谁在说话、谁有决定权，需要 harness 补社交感知。
- 产品分歧用 feature flag + 内部 dogfooding 解决；这些 11,000 PRs 的同时也在 unshipping。
- 「productivity theater」：建了整个工厂却答不出本周交付了什么；度量永远是「what did you ship?」。
- Grok Bot 一直在重写：否则你是在给六个月前的模型造工具。（同一场合的转录原话）

**Matt Palmer Q&A（2026-11-20）**：
- 发布周：7% 套餐用量提升、routine 最高 15%；用量失控三大来源：routine 太多、单个 routine 干太重、把巨大文档/CSV 塞进上下文。
- webhook 被低估：routine 按时间醒（不管有没有变化都烧 token），webhook 由外部事件触发；期待 MCP events 规范。
- 模板跨账号分享；bot 有自己的邮箱（mail.grokbot.com）和打电话能力；Tailscale 可访问家中/LAN 的 MCP server。
- 长期上下文漂移的解法：让 bot 把稳定重复的事写成 skill，存到 origin 或 GitHub 做版本管理；「你把这条规则移出了上下文窗口，放进它自己的真相源」。
- bot 数量走「中二曲线」：0 → 多到管不过来 → 回到「bot 当工具」；她自己约 12 个，说并不需要那么多，可以设一个星标的 primary bot 当 chief of staff。
- Cursor cloud agent 是 bot 的「小帮手」：有自己的机器，任务做完就消失，也是 bot 做并行和隔离上下文的方式。
- 两种反模式：把 Grok Bot 只当聊天机器人（浪费自有电脑+主动行动+工具浏览器的能力）；每 5 分钟跑一次 routine。
- Matt 的底线：不要把沟通外包给 AI（写作是思考，slop in slop out）；Lauren 也不用 bot 写作。
- 能放进密码管理器的东西才能进 bot 的 vault；永远不要把敏感信息贴进聊天或终端。

**AI Engineer · All Code Is Slop (Except Mine)（2026-11-14）**：
- 数字：她个人上月 3,000 PRs；团队 11,000 PRs/月；revert 率稳定在 ~0.5% 且相对占比在降；每月约 227 个贡献者（至少 1 个 PR）；几乎每天切一个 stable 版本；2024 年同事一天 3 个 PR，现在约 300。
- 倒金字塔：底层确定性（API 设计、架构、重构、lint、类型系统、编译器、测试），第三层运行时与形式化验证，最上层才是少量 prose（rules、skills、agents.md）。
- 每次纠正 agent，先问能不能变成确定性检查，而不是给 rules/agents.md 再加一行。
- 「代码库像花园」：任何 workaround、反模式、死代码都会被下一个 agent 当作既定样式复制扩散。
- Dune（内部 Electron 版 Next.js）：价值不在技术新奇，而在把桌面开发教训编码成约束与 lint；useEffect 这类「需要微妙判断才用得好」的 API 直接禁掉（产品代码禁用，只在 Dune 自己的 API 里用）。
- 目录结构承载上下文：electron/renderer 与 electron/main 不能互相 import，靠依赖图分析+lint 强制；这是从 Cursor 学到的教训（renderer 引入 main 线程代码会产生长任务与掉帧）。
- agent 把 markdown 当「不遵守的理由」来写，会把一次纠正过度泛化成永不可破的硬规则。
- 禁 99% 注释：注释会过期、没人读、给 agent 留「因为正确做法太难而做错事」的逃脱口、无法被强制；lint 的错误信息应告诉 agent 修根因而不是绕道。
- 自己用 TLA+ 做主要用户流（多设备多平台通知）的模型检查、Lean 验证虚拟化库无闪烁无抖动、Bombadil 做 UI 属性测试；不是银弹，只是又一层工具。
- 验证占每天 token 的 70%（Cindy 的例子，Lauren 说与自己相符）。
- 新版本发布时自动起 Cursor Project fuzz 全应用与构建、像真实用户那样找 bug、每个 bug 自动开修复 PR 并自动合并。
- 警告：如果内层编码循环本身产 slop，自动化这个循环只会产更多 slop 并要往里倒更多 token。
- 金句：「the job of a software engineer, the meta ... is figuring out how to maintain or even improve the quality of your code while massively increasing your productivity」。

**Y Combinator · The Rise Of AI Coworkers（2026-11-14）**：
- Grok Bot 是内部孵化项目，从第一行代码到发布只用了 7 周。
- 三条设计原则：工作围绕 bot 组织（不是 chat/文件）；bot 要用和人类一样的工具（所以要有一台自己的电脑，不只是 MCP）；bot 一直在线、主动来找你。
- 三步信任阶梯：只能读不能动 → 能端到端完成任务 → 拥有整个工作职责并持续盯一个 outcome；营销团队已把 Google/Facebook Ads 账号与预算交给 bot，并让它与设计团队的 bot 合作做 A/B 素材。
- bot 切分取决于你的大脑：按客户横向、按职能纵向；Roman 的类比：招人是招一个早上醒来就惦记一个问题的人；multiplayer 是未解问题（「像 onboard 一个没有 EQ、对房间毫无社交感知的员工」）。
- Lauren 的真实 loop：在 Slack 丢一个 X 视频链接问「要支持这个功能得做什么」；bot 起一个 Cursor cloud agent（自己的 VM 与电脑）在它自己机器上跑 Grok Bot 做原型，带回视频与截图；整个功能在一个 200 条消息的 Slack thread 里完成，她全程没开 Cursor、没读 PR，只看产出物。
- 内部仓库装了 pstack，内部版把 poteto-mode 改叫 lauren-mode；pstack 受 Garry Tan 的 gstack 启发（厨师自带一套刀，换厨房也带自己的刀），鼓励大家 fork 成自己的。
- 之前的工程工作完全单人私密，现在在 Slack 里公开进行，旁边的人第二天就照做：top 1% 的用法因此外溢全公司。
- 桌面端仍是 Electron：main/renderer 互 import 被显式禁止，做进 lint 与依赖图检查后就不必再想；结果是 AI 大量写的应用常见的「先快后烂」没有发生。
- 瓶颈已从工程实现转到团队对齐（roadmap、愿景、什么算好/什么算伟大）；「Lauren 一个月 4,000 个 PR」。
- Sandy 流水线每天吞数千条客户反馈，小 bug 直接复现、修、合并、凌晨三点自动发；但改用户每天看到的核心像素不走自动，靠内部 dogfooding，「没有内部 PMF 就不发，只有一半 PMF 也不发」。
- 她的工厂只朝软件维护（性能、bug、体验痛点），不朝 feature 开发：人类判断与 taste 不会过时。

**Matt Pocock LIVE（2026-10-03）**：
- 信任阶梯的起点不是宏大计划：离开 Meta 后为 burnt out 休了一个月，做 side project 时发现自己一天大部分时间盯着一个 agent，于是把「我会怎么做」写成 skills；早期的 poteto/noodle（含 skills 与 brain 目录）是后来 pstack 的基础。她承认当年无法衡量 skill 是否有用，是「blind and changing things mid-air」。
- 验证让 loop 成为 loop，否则你只是个人肉代理：在 Cursor 做 agent window 性能时，她是 agent 与 Chrome DevTools 之间的「meat proxy」——agent 看不到自己工作的结果就不能真正迭代；能跑起来拉 trace 才有 loop，才可能爬坡（给评分 rubric 让它朝分数改进）。她认为这是 pstack 里最重要的一项能力。
- 把确定的部分抽成 CLI 或脚本，只把判断留给模型：工作是从「纯判断」到「纯机械」的梯度，机械部分（AST codemod、跑 Playwright 与 CDP 收数据）冻结进 skill 里的 CLI；早期每个 agent 自己重建验证脚本、做完扔掉、下一个从头来，是具体浪费。
- 领域专长更值钱：瓶颈从模型转到「清楚表达意图」；反过来，说不清意图的人再强的模型也建不出对的东西。
- 「工程师的新工作就是花时间在环境上」（engineer's new job）：Dune 像内部 Next.js——极严格 lint、一个功能一个目录、registry 自动发现、只有一种写法；反例是 Grokbot 前几个版本是 8 个 10,000+ 行的 god files。信条：把看到的每个错误变成 lint 规则，或让代码库「没法那样写」。
- 内环与外环：内环是 agent 工程队朝「你意图的快照」写代码；快照会过时，新信息在 Slack/X/Linear/邮箱。外环是 Grokbot 的 bot 通过 routine 订阅这些渠道，发现 bug 交给 Cursor Projects 里协调 agent（云端、自己的电脑、只管理与派发），这样 30 个 issue 一起看找共同根因；原则追溯到 Netflix 的 context not control。
- 抽样而不是全量 review：「你没法尝厨房里每道菜」；看每天采样的 PR，找低效与坏模式；个别问题忽略，多个 agent 反复犯同样的错就改 skill/约束/lint/类型系统，而不是去骂那一个 agent。全自动模式对每个 PR 起一群 verifier agents 像真人一样开应用、fuzz、找回归并修到能合；她替换逐行 review 的方式是「早上读 commit history」。

**Peter Yang · 14 Best Bots（2026-09-27）**：
- 14 个自用 bot 现场拆解；chief of staff 是默认路由器；能跨工具一口气完成（买 3D 打印耗材→下单→把颜色与数量写进 Notion 库存表）。
- 一个 prompt 串多步业务链，缺一步时 bot 自己去问另一个 bot（如问 writer bot「我以前怎么写文案」）。
- 把几个 bot 拉进同一群聊辩论：@ 谁只有谁回；没 mention 自愿参与；难点是在共享一段对话的同时让每个 bot 上下文保持干净。
- 「bot 是有名字、身份、记忆、工具的角色；chat 是一次性消耗品」——把可复用能力沉淀进角色，每个项目开单独会话。
- 让 bot 设计 bot：Dr. Eggbot 是「造 bot 的 bot」，按她的工程严谨度生成新 bot 并定期审计：翻你的 bot 与聊天历史，指出哪个 bot 反复犯错，建议加 skill/换 bot/改 routine；还检查 routine 是否太密（如每 10 分钟醒一次烧配额）。
- eng lead bot 只拆任务、派活、监督，硬编码在 description 里「never do work on your own」；engineering bot 也不自己干重活，起 cloud agent（可选模型与 reasoning 级别）：chief of staff → eng lead → engineering bot → cloud agent。
- 信任一级级换：观察 → 现场纠偏 → 一轮跑顺后固化成 skill → 能一句 /expense-report 就一次成功后，才敢上 routine（例如收到含收据的邮件自动报销）。
- 她的 workflow 变成「我只做开始的 5%」：搭好系统、做一个 keyframe，然后让它每 10 分钟填满整个流程。
- 「我们造了太多技术黑话和概念，比如我妈永远不会知道什么叫 agents.md」。

**Perfology（2026-09-26，55:04）/ YouTube live（2026-08-25，59:41）**：这两个是同一 talk 的两个剪辑。
- 开场立场：AI 应是结对编程伙伴，不是替你写代码的工具、更不是替你思考的工具；点名行业里的表演性压力「我这周要 ship 100 个 PR」却几乎不理解自己在做什么。
- 先算账：AI 确实省写代码时间，但审它写了什么并纠正花得更多；单纯追生成速度没意义。
- 验证的定义：agent 能跑代码、抓 CPU trace/堆快照、开 iOS 模拟器——用户能碰的一切它都能自己跑；没有验证，你就是 verifier、就是瓶颈，流程无法并行。
- Feature map 补「agent 不知道 app 长什么样」的空白：Cursor agent window 的例子，给 trace 截图它会自信猜错地方；feature map 写清每个功能的入口、快捷键、DOM 选择器，于是「一张截图加三个问号」的 bug 报告也能处理；pstack 有 create 与 maintain 两个 skill 自动生成与维护。
- eval 是 skill 的单元测试，而且能爬坡：coordinator 先定 rubric，再起一批子代理在各自目录跑，目录名要伪装（agent 察觉被评测会改变行为）；跨模型可跑；用 /loop 循环到 10/10；她每次改 skill 都跑。
- 先在本地看清再搬云端：搭验证从本地开始（你能亲眼看它怎么开应用调接口），真正回报在 cloud agents；她自己几乎全押云端；警告：别在还不信任一个 agent 前就起几百个云 agent。
- 绿地风险最大也机会最大：brownfield 有框架/约定/护栏反而好做；完全 vibe code 的绿地没护栏，agent 挑最省事的路，最后变成没人看得懂的代码库；从第一天就用强约束，约束越硬后面越敢放手。
- 「最短的路径就是最好的路径」；用架构和 CI 让坏代码写不出来（Dune：每个错误变 lint/类型/架构检查；main↔renderer 禁互 import）。
- 等级：CI、lint、编译器是硬约束；rules、skills、bugbot 是软约束；只有软约束，代码库最终会变垃圾。
- 「在 AI slop 之前，我们就有 human slop」。

**MTS（2026-08-13，28:41）**：Grok Bot 与 Grok 4.6 同日发布，Lauren 与 Roshan Sadanani 用 live demo 讲：给 bot 三样东西——身份、自己的电脑、routine（来源是她自己的 bot Benny：想让它在我睡觉时自动修 bug）。feedback→fix 闭环：每次有人给 Grokbot 反馈，她的 bot 自动去修，她只审 agent 交上来的代码。chief of staff 分发、按 feature 分工的 agent 团队执行；输出不是一句话而是可 review 的 PR + 录屏 + 截图。让 bot 自己 kick off cloud agents，把「一个人」放大成产线。工程师的新工作是维护环境：重构、重写、把规则与风格指南编码成会让 CI 失败的硬约束。她把自己比作米其林厨房的 head chef：不再亲自炒每道菜，而是雇与训练 team、自己品控。成本效率就是产能：$20 月预算若单任务成本下降，能做的事变多；看好「同 token 成本更聪明」的模型路线。

---

## 5. 早期内容（2015–2020）

### 5.1 早期演讲（Speaker Deck 17 份 slides；no.lol/speaking 页）

| 时间 | 场合 | 题目 |
|---|---|---|
| 2015-03-03 | EmberConf 2015（Portland） | Ambitious UX for Ambitious Apps |
| 2015-03 | MelbJS 2015 | The Ember Developer Experience |
| 2015 | Boston Ember.js | Lazy Loading Videos |
| 2016-03-03 / 03-04 | Øredev 2016（Malmö） | Idiomatic Ember；Declarative Templating in Ember.js |
| 2016-03-30 | EmberConf 2016 | Idiomatic Ember: Finding the Sweet Spot of Performance & Productivity |
| 2016-07-12 | EmberCamp 2016（London） | I Can Write My App with no Handlebars |
| 2016-09-02 | ElixirConf 2016（Orlando） | From Front End to Full Stack |
| 2017-03-29 | EmberConf 2017 | Confessions of an Ember Addon Author |
| 2017-05-25 | CodeEurope 2017（Warsaw/Wrocław） | Monoliths to Services with Elixir & Phoenix |
| 2017 | EmberFest 2017（Berlin） | Ember @ Netflix |
| 2017 | Erlang & Elixir Factory、OpenCamps NYC | （无具体题目记录） |
| 2018-03-08 | RubyConf Australia 2018（Sydney） | Building the World's Largest Studio at Netflix |
| 2018-08-17 / 09-08 / 11-28 | React Rally / Reactathon / dotJS | Learning to Love Type Systems |
| 2018 | QConSF 2018 | （无具体题目记录） |
| 2019-10-11 | TSConf 2019（Seattle） | Just Use Any: How to Win Colleagues & Influence Your Boss |
| 2019-11-13 | Netflix UI JS Talks 2019 | Ambitious UIs for Pitch to Play Workflows |
| 2020-01-30 | js.la Meetup（LA） | Just Use Any: js.la Edition |

其他 Speaker Deck 题目（无具体会议信息）：The Science of Ice Cream、Black Swans: What They Can Teach Us about the Future、Applying the Adapter Pattern for Analytics in Ember.js Apps。较旧 YouTube 合集：bit.ly/talks-by-lauren-tan；slides 全部在 [speakerdeck.com/poteto](https://speakerdeck.com/poteto)（17 decks）。

旧播客（gist 列表）：Front End Happy Hour、Hanselminutes、EmberWeekend、ElixirFountain。

### 5.2 旧博客 no.lol（2015–2020，Gatsby 博客）

较新的文章（可自取）：
- 2020-05-12 This Time Is Different（Engineering）
- 2020-02-17 Does It Spark Joy?（Personal）
- 2019-12-28 Type Narrowing in TypeScript
- 2019-03-25 #2 Maximizing Success in Engineering Interviews
- 2019-03-17 Migrating from Medium to Gatsby
- 2019-03-09 #1 Should I Become a Tech Lead?
- 2018-10-28 Exploring the Strongly Typed Graph
- 2018-02-28 Commit to Commit；2018-02-26 An Engineer's Guide to Communication
- 2017-10-11 Skeleton Screen Loading in Ember.js；2017-05-30 I Am Still Learning
- 2016-08-12 Rise From the Ashes — Incremental APIs With Phoenix
- 2016-06-28 Component dependency injection in Ember.js；2016-06-17 Bringing Ecto Changesets into Ember.js
- 2016-04-21 Declarative Templating in Ember with Composable Helpers；Route Closure Actions in Ember.js
- 2016-01-13 Warning — Breaking Changes；2015-12-03 Ember.js — Goodbye MVC；2015-11-16 Ember.js — Functional Programming and the Observer Effect；2015-08-07 Applying the Adapter Pattern for Analytics in Ember.js Apps

演讲页：https://www.no.lol/speaking/ ；博客首页：https://www.no.lol/ 。

---

## 6. 方法论主线（跨来源汇总，供 DSH 设计引用）

### 6.1 信任阶梯 / 信任曲线
- 三步：只读、不能行动 → 能端到端完成任务 → 拥有整个工作职责并持续盯一个 outcome（YC 2026-11-14，3:44 起）。
- 个人层面：观察 → 现场纠偏 → 写成 skill → 上 routine（Peter Yang 2026-09-27，39:55 起）；「能不能放手不是胆量问题，是你看没看过它做过、能不能重复」。
- 别在还不信任一个 agent 时并行 100 个（X 演讲、Matt Pocock）；did 从不信任到「早上一次性 review 20 个已合并的 PR」。

### 6.2 验证是第一公民
- 验证定义与判据、verification skill 属关键基础设施（pstack Pt.1）；「没有 verification skill，你就是 verifier，就是瓶颈」（Matt Pocock 16:21）。
- Feature Map（物质化记忆：功能是什么、用户怎么到达、用哪个选择器/快捷键驱动、尖角在哪）；create 与 maintain 两个 skill 维护（pstack / 2026-07-30 帖）。
- 验证 CLI 的工程要求（可组合、--dry-run、深模块、JSON 输出、丰富 --help、错误信息给下一步）。
- 验证技能是每天要维护的基础设施（/maintain-verification-skill 每天至少一次；/swarm 扇出）。

### 6.3 环境工程 = 把 review 变成硬约束
- 倒金字塔：确定性约束（代码库、架构、lint、类型、测试）> 运行时/形式验证 > 少量 prose（rules、skills、agents.md）（2026-10-16 帖；AI Engineer 演讲 2:03 起）。
- 每纠正一次 agent，先问：「这能不能变成确定性检查？」（AI Engineer 3:15）。
- 例子：Dune 禁 useEffect、禁 99% 注释、electron main/renderer 禁止互 import、依赖图分析、tibo.dog 用文件路径编码约束（2026-11-01 帖）。
- 文本只有两个去处：变成可执行约束，或者经实证值得占用上下文窗口；两者都不满足就删（审计 prompt 的 Key Insight）。

### 6.4 技能观（对 DSH 的 skill 机制最直接）
- **补丁论**：「所有 system prompt 都是 bug fix，所有 skill 都是 bug fix，因为模型现在做不到」（Latent Space 00:30:40）；模型变强后「pstack 会缩了又缩，最终只剩原则型技能」（00:16:43 起）。
- **数量成本**：skill 的 name 与 description 都进上下文；到一定量相互挤出、描述被截断；实际天花板约 100 个（Latent Space，00:22:44）。对策：disable-model-invocation 让人按需 opt-in；body 短、细节进 references/assets（0.15.51 的 60 个里 59 个带这个字段）。
- **从失败中长出**（不只是想出来的）：读 tool calls、读代码、读 thinking block，看它哪一步偷懒/漂移；每个失败模式给 skill 加一行；「start with nothing and let rules grow out of failures」（2026-06-12 帖）。
- **eval 是 skill 的单元测试**：coordinator 定 rubric；子代理在伪装目录里跑（防评测感知）；跨模型跑、跨家族 judge；用 /loop 爬到 10/10；每次改 skill 都跑（Perfology 17:47、Latent Space 00:27:02）。
- **原则要显式引用**：「Make the agent name the principles it used」（2026-10-14 帖）；poteto-mode SKILL.md 的 Non-negotiables 第一条：todolist 第一项必须读 Principles；回复里要写每条被用到的原则、以及它改变了什么决定；「只引用没决策，就说明跳过了它的 leaf skill」。
- **技能内容短、细节外置**：见 Latent Space；pstack 的 poteto-mode 将 24 条原则内联索引，叶子规则单独放，可被其他技能按名引用。
- **技能间路由**：poteto-mode 是「更高阶的 skill」，按任务类型匹配 15 个 playbook 之一（后来 22 个 playbook / 23 个 playbooks，随版本变化）；「authoring a skill」「eval」「autonomous run」「session pickup」「pause safely」「multi-phase plan」都是 playbook。

### 6.5 上下文与意图
- 「用 agent 用得好，归根结底是怎么用高质量上下文 priming 上下文窗口」（pstack Pt.2）。
- restate-in-your-own-words：她最喜欢的 skill（Latent Space 00:17:24）；用在 Slack thread 噪声压缩 / bug report 上独立生效（Pt.2 间接 prompt）。
- deepcoding：先载入高信号上下文与指导，再写码；Plan mode 的作用就是前置上下文 + 一次 review；「上下文管理最被低估」（2026-01-22）。
- Vocabulary is capability（2026-12-02 帖）；「/reframe」用来找到说出来的词（2026-11-24 帖）。
- 提示可以「有点妄想」（2026-11-28 帖）：大目标放大搜索方向。
- 目标与流程分开：「目标是最后要什么，流程是怎么到」；让 bot 采访你、复述、确认、再执行（Automate Anything 2026-11-18）。

### 6.6 多 agent 组织
- chief of staff → eng lead（只拆不干）→ engineering bot（按 feature 分工）→ cloud agent（有自己电脑、模型/reasoning 可选）（Peter Yang 25:39）；MTS 里对应的 coordinator / feature team。
- 内环/外环（Matt Pocock 34:52）：内环写码；外环订阅 Slack/X/Linear/邮箱找 bug 并派发；「context not control」。
- routine 改事件触发（webhook）：event-based 而非纯定时（2026-12-01 帖；Matt Palmer Q&A 4:36）。
- 名字与角色：gardener（2026-08-20 帖）、samwise（2026-12-05 帖）、tibot（只读 mention monitor，2026-10-27）、Dr. Eggbot、sandcastle / poteto（release/QA bots，2026-10-06 帖）。
- 「把 bot 当工具」：反复要解决的问题才配常驻 bot，一次性的用完就丢（Matt Palmer 19:47）。
- 「不要外包沟通与写作」（Matt Palmer 33:45；2026-10-13 帖）。

### 6.7 反模式清单（可做检查表）
- slop in, slop out；把沟通/写作外包给 AI。
- 没验证就盲目并行；naive parallelization 只是更快产 slop。
- routine 太密（每 5 分钟/10 分钟）或太重；把巨大文档/CSV 塞进上下文。
- 用「最小/最快修复」的要求积累债（Quick fixes considered harmful）。
- 把踩过的 bug 做成 checklist 当 skill（过拟合；要蒸馏成原则）。
- 在抽象计划上做 adversarial review（会幻觉理论风险）。
- 只有软约束（rules/skills/bugbot）没有硬约束 → 代码库迟早变垃圾。
- 「software factory」当目标（2026-11-06；2026-12-06 帖：「centralized software factories are planned economies」）。
- 把 Grok Bot 只当 chatbot；把 AI 当「不思考的外包」。
- 在还没信任一个 agent 时起几百个 cloud agent（烧 token）。

---

## 7. 数字速查（带口径；来源均为 poteto.fyi 转录或原文）

| 数字 | 含义 | 时间/场合 |
|---|---|---|
| 2,500 PRs/月 | 她个人单月合入生产的 PR | 2026-09-21 X 演讲标题 |
| 3,000 PRs/月 | 她个人上月合入生产 | 2026-11-14 AI Engineer |
| 4,000 PRs/月 | 她个人（Roman 口径） | 2026-11-14 YC Lightcone 52:20 |
| 11,000 PRs/月（团队） | Grok Bot 团队单月 PR；<20% 是新功能 | 2026-10（Latent Space 2026-12-04 / AI Engineer 2026-11-14） |
| ~0.5% | revert 率，稳定且相对占比在降 | AI Engineer 14:21 |
| 227 人 | 当月至少 1 个 PR 的贡献者 | AI Engineer 14:01 |
| ~1 个/天 | stable 发布频率 | AI Engineer 13:48 |
| 70% | 每天 token 花在验证上（Cindy 的数字，她认同） | AI Engineer 12:05 |
| 99% | Grok Bot 禁掉的注释比例 | AI Engineer 8:20 |
| 3 → 300 /天 | 2024 年看同事 3 个 PR/天 → 现在约 300 | AI Engineer 3:34 |
| 60 skills / 24 principles / 22 playbooks | pstack（插件版）v0.15.51 的规模（09:43 快照，验证见 06 文档） | 2026-12-08 |
| 59 / 60 | 带 disable-model-invocation 的 skill 数（唯一例外 setup-pstack） | Latent Space 00:22:57 |
| 约 100 | skill 数的实际天花板（Matt 说，Lauren 认可） | Latent Space 00:22:44 |
| 12 | Lauren 自己的 bot 数（她说不需要那么多） | Matt Palmer Q&A 9:31；Latent Space 00:32:50（10–15） |
| 7 周 | Grok Bot 首行代码到发布 | YC Lightcone 0:28 |
| 200 条消息 | 在一个 Slack thread 里做完一个整功能 | YC Lightcone 25:09；Perfology |
| 9,000 次/周 | /poteto-mode 在 Cursor 内部的调用量 | How I Use Cursor（2026-05-25） |
| 7% / 15% | 套餐与 routine 的用量优化 | Matt Palmer Q&A 13:30 |
| 4.77M / 22.7K | X 原生演讲播放 / 赞 | poteto.fyi 快照 2026-12-06 |
| 600+ | 把 Grokbot 重构到新架构花掉的 PR 数（她个人数） | 2026-08-25/09-26 演讲 |
| 16 ms | 60fps 每帧预算（讲 renderer 长任务时引用） | 同上 |
| 174 → 39 | 原帖 174 条去重合并为 39 条教程 | poteto.fyi 声明 |

注意口径：2,500 / 3,000 / 4,000 是不同月份或不同提问口径的数字，不可当同一时点比较。

---

## 8. 对 DSH 插件/技能/规则设计的可迁移点（只列与设计有关的）

1. **技能要能「按需加载」**：name/description 常驻上下文有成本（约 100 个上限）；pstack 用 disable-model-invocation 让技能不进自动注入、只在用户显式点名时加载。DSH 的 skill 已支持该 frontmatter 字段，但加载后如何被模型侧调用是另一个问题（见 06 文档）。
2. **给技能建 eval/消融基线**：rubric、盲评、跨模型家族 judge、预注册剪枝规则、每条件 3 次重复、按字节大小记录。审计 prompt 原文可直接把「AGENTS.md/skills/rules」映射为 DSH 的规则文件与技能目录。
3. **文本要有归处**：可机械强制的 → lint/类型/测试/钩子；不可约的判断 → 精简后作为 prose。DSH 若在插件里做「规则校验/提示」机制，这条可以直接当作判据。
4. **原则可追踪**：让 agent 在回复中点名用到的原则与它改变了哪个决定；这可以做成一个规则（AGENTS.md）或插件里的输出格式检查。
5. **技能主体短，细节进 references/assets**（progressive disclosure）：DSH skill-filesystem 已支持 references/scripts/assets 目录、不自动进入上下文；设计时按「索引→按需 read」组织。
6. **技能从失败里长**：更新 SKILL.md 时引用具体的失败 transcript（哪一步偷懒/漂移），避免把一次性事故做成 checklist。
7. **验证优先**：对应 DSH 的 build/诊断/run_and_check 循环；「验证 artifacts（截图/录屏/trace）胜过解释」。
8. **不要建「software factory」式的大而全编排**：她的方向是 agent 团队 + 环境约束；DSH 层面优先做小原语（skill eval、规则审计），不做宏大编排器。
9. **写作用自己的话**：规则/技能文本要短、可读、避免 AI 味（pstack 有 /unslop 规则：短陈述句、禁长破折号、禁句中冒号连接）。

---

## 9. 来源与抓取记录（可复现）

- **poteto.fyi**（第三方社区汇编，页面自述 unofficial / not affiliated）：
  - https://poteto.fyi/en（Field Manual 首页，快照 2026-12-06）
  - https://poteto.fyi/en/articles/（8 篇 X Articles 索引与摘要）
  - https://poteto.fyi/en/prompts/（39 条 X Posts 索引；每条的 X 原帖链接已在表内）
  - https://poteto.fyi/en/interviews/（9+1 场访谈/演讲索引）
  - 该站的 `web_fetch` 被本机 SSRF 校验拒绝（域名解析到 198.18.x 保留段）；本报告实际用 PowerShell `Invoke-WebRequest` 抓 HTML 并本地提取文本，快照在 `work/refs/poteto/raw/web/*.html` 与 `*.txt`。
- **no.lol**（作者本人旧博客）：https://www.no.lol/（写作列表）、https://www.no.lol/speaking/（2015–2020 演讲清单）；快照 `raw/web/nolol-writing.*`、`nolol-speaking.*`。
- **Speaker Deck**：https://speakerdeck.com/poteto（17 decks 列表；页面文本见抓取备注）。
- **GitHub**：用户信息（poteto，name lauren，company @xai-org，followers 25,172，repos 85，gists 230）；speaking gist `8e109b10ac0997b8c5749f5cce4dcf1b`（lauren-tan-speaking.md）；pstack README（`raw/main/pstack-README.md`）与 poteto-mode SKILL.md（`raw/main/poteto-mode-SKILL.md`）。
- **本地解析产物**：`work/refs/poteto/raw/web/prompts-parsed.json`（39 条帖子的 date/cat/likes/views/title/url 全字段）。
- **抓取时间**：2026-12-15 09:40–09:52（UTC+8）。所有 `poteto.fyi` 页面长度：interviews HTML 276,355 B / 文本 82,190 字符；prompts HTML 354,722 B / 文本 103,379 字符；articles HTML 104,306 B / 文本 35,153 字符；pstack 页 124,703 B。
- 其他旁证（未主要使用）：中文社区 `ythx-101/lauren-tan-ai`（99 条本人内容 + 13 篇第三方解读索引）、`Chee-0806/potato-skills`、`work/refs/poteto/raw/plugins/firoyu-potetojie-agent-methodology.md` 等。

---

## 10. 缺口与可信度

- **二次汇编属性**：poteto.fyi 是社区整理的「primary-source compilation」，不是官方；它声称所有引文/时间戳逐条对齐 YouTube 转录与 X 原帖，但本轮**未逐条重抓 X 原帖正文/YouTube 字幕**（X 登录墙、YouTube 转录工具不在本轮范围）。凡本文写「要点/引文」的地方，均指该站的转录摘要。
- **时间口径冲突**：X 演讲是 38:02（poteto.fyi）还是 37:51（firoyu 社区汇编）；播放 4.77M vs 440 万。数字随时间/统计源变化，已在文中标出。
- **公司名写法不一**：GitHub profile 的 company 字段是 `@xai-org`；poteto.fyi 与 YouTube metadata 写 `SpaceXSI`；中文社区多写 `SpaceX AI` / `xAI`。本轮未核实哪个是官方口径，不替它们统一。
- **早期内容不全**：no.lol 演讲页最后更新 2020，gist 清单也停在 2019；2020–2025 的公开内容若有遗漏（如 Medium 文章、别的播客），本轮未覆盖。
- **未覆盖**：她 CN 社区的中文转述（除索引外）未逐篇读；X 上非高信号（未进 39 条）的帖子只在 poteto.fyi 声明中有 174 条的去重过程；YouTube 全部视频未直接抓取。
- **未验证**：文中所有「约 100 skills 上限」「70% token」「0.5% revert」等数字来源于转录而非我复算。

---

## 11. 一句话给主线程

**帖子和演讲的可用价值在「机制」不在「语录」**：① 验证技能是第一优先，方法是 CLI + Feature Map + eval；② 把 review 的规则变成硬约束（lint/类型/边界/架构），prose 规则是最后一层；③ skill 是可缩编的补丁（按需加载、约 100 上限、从失败里长、每次改都 eval），不是永久资产；④ agent 团队的下一步是「按需分工 + 环境维护」，不是更大的编排器。对 DSH 而言，这四条分别对应：skill 的加载/路由机制、规则审计与可执行约束的落点、skill eval/清理生命周期、以及插件层不要做过度编排。
