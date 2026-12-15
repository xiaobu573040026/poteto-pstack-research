# pstack 完整索引

本目录是 pstack（cursor/plugins 0.15.51）全部 60 个 skill、22 个 playbook 的 DSH 适配版。
每篇正文取自原版，frontmatter 已移除，仅保留原版 description 作抬头。

## 24 条原则（references/principles/<name>.md）

| 名字 | 原文 description |
|---|---|
| principle-attack-the-premise | Apply when two or more fixes that share one premise have failed the same gate. Write the premise down and test |
| principle-boundary-discipline | Apply when wiring validation, error handling, or framework adapters. Concentrate guards at system boundaries ( |
| principle-build-the-lever | Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks. Build the tool that do |
| principle-encode-lessons-in-structure | Apply when you catch yourself writing the same instruction a second time, or notice a recurring correction. En |
| principle-exhaust-the-design-space | Apply when facing a novel UI interaction or architectural decision with no precedent in the codebase. Build 2- |
| principle-experience-first | Apply when product, UX, or feature-scope tradeoffs come up. Choose user delight over implementation convenienc |
| principle-explain-the-number | Apply before you measure, and before you trust, report, or act on a number you measured: a speedup, a regressi |
| principle-fix-root-causes | Apply when debugging. Trace each symptom back to the first place the system went wrong and fix it there. A gua |
| principle-foundational-thinking | Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, aski |
| principle-guard-the-context-window | Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning. Route bulk to s |
| principle-laziness-protocol | Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading. Bia |
| principle-make-operations-idempotent | Apply when designing commands, lifecycle steps, or processing loops that run amid crashes, restarts, and retri |
| principle-migrate-callers-then-delete-legacy-apis | Apply when introducing a new internal API while old callers still exist. Migrate callers and delete the old AP |
| principle-minimize-reader-load | Apply when reviewing or shaping code that's hard to trace. Count layers between question and answer, and hidde |
| principle-model-the-domain | Apply when writing stateful logic, or when code branches a lot or repeats a shape assumption across files. |
| principle-never-block-on-the-human | Apply when tempted to ask 'should I do X?' on reversible work. |
| principle-outcome-oriented-execution | Apply during planned rewrites and migrations with explicit phase boundaries. Converge on the target architectu |
| principle-prove-it-works | Apply after completing a task, before declaring done. Verify against the real artifact (run the feature, read  |
| principle-redesign-from-first-principles | Apply when integrating a new requirement into an existing design. |
| principle-separate-before-serializing-shared-state | Apply when concurrent actors might write to the same file, branch, key, or state object. Eliminate the sharing |
| principle-sequence-verifiable-units | Apply to multi-step work (sweeps, migrations, runs of similar edits) and to how you stack commits and PRs. Bre |
| principle-subtract-before-you-add | Apply when sequencing an addition, refactor, or rewrite. Remove dead code, redundant validators, and stub refe |
| principle-test-behavior-not-implementation | Apply when you write, change, or keep a test. Assert what the code's users can observe, so that the test fails |
| principle-type-system-discipline | Apply when designing types, reviewing a function signature, or writing code in any statically-typed language.  |

## 36 个功能技能（references/skills/<name>.md）

| 名字 | 原文 description |
|---|---|
| architect | Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills i |
| arena | Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it. Us |
| automate-me | Use for \"automate me\", \"create/update/refresh my -mode skill\", \"turn/capture my preferences or working st |
| benchmark-checklist | Vet a perf measurement (limiter, tuning, limits, errors, repeatability, relevance, and whether the work happen |
| blast-radius | Find what a change could break somewhere else before it ships, beyond the diff, and prove the one fact it's sa |
| bro | Restate the last message in plain human language, with no jargon. |
| correct | Find the mistakes agents keep repeating in this repo and make each one impossible. Try architecture first, the |
| create-formal-verification-skill | Generate a project-local skill that formally verifies the code where a bug costs the most and tests reach the  |
| create-verification-skill | Generate a project-local verification skill that drives your app the way a user does — any language, framework |
| figure-it-out | Design an auditable playbook when no narrower one fits: a large migration, an ambitious multi-part change, or  |
| how | Use for \"how does X work\", code walkthroughs before changing something, and placement / ownership / layering |
| in-your-own-words | Restate in your own words what you think the user's goals are and what problem they're trying to solve. Use fo |
| interrogate | Use for \"interrogate\", \"adversarial review\", \"multi-model review\", \"challenge this\", \"stress test thi |
| ketchup | Catch the user up on what changed in this chat since their last message, in plain words and small visuals. Lis |
| ketchup-video | Catch the user up like /ketchup, with a short subtitled video of slides for what happened and the waiting call |
| maintain-formal-verification-skill | Bring a project's formal verification back in line with the code after the code changes: find the commits that |
| maintain-verification-skill | Periodic pass that keeps a project's verification skill and feature map honest: parallel source readers per fe |
| make-bot-ui | Use when building a custom UI (page, dashboard, buttons) that should wake a Grok Bot over a webhook, when the  |
| no-comments | Spawn Comment Sicko, fix accepted findings, and offer encodings for claimed constraints. |
| no-prose | Audit unstructured agent-facing prose, replace enforceable rules with code, types, lints, and tests, and prune |
| poteto-help | Guides users through pstack setup, /poteto-mode, and picking the skill, playbook, or principle for a task. Typ |
| poteto-mode | poteto's agent style for concise, detailed responses, deliberate subagents, unslopped prose, simple code, and  |
| recall | Reconstruct your recent working context from your own chat history, live state, and the shared record (user re |
| reflect | Mine the active transcript for durable learnings and route each to a concrete edit on an existing skill. Use w |
| reframe | Teach the expert words for what the operator is building, borrow words from neighboring fields that solved the |
| setup-pstack | Configure which models pstack uses per role and at what reasoning budget. Detects your available models and wr |
| sharpen | Make a task deeper, not bigger, then rewrite the prompt. Use for /sharpen. |
| show-me-your-work | Keep a reviewable decision trail for long-running or unattended work: a TSV log with one row per decision (wha |
| statechart | Check a TLA+ model with TLC or a Lean 4 proof and draw it as Mermaid. Report shortest bug paths for TLA+, and  |
| swarm | Fan out N parallel workers, drain them, and return one report. Use for /swarm, 'swarm this', or parallel cover |
| tdd | Use only when the user explicitly asks for TDD, a failing test, or a regression test, OR when the bug has an o |
| teach | Explain a body of work plainly so a person actually understands it. Runs the `how` and `why` skills and weaves |
| technical-writing | Layered technical-writing standard: Diátaxis structure, Google developer style sentences, STE instruction rule |
| typescript-best-practices | TypeScript best practices. Use when reading or editing any .ts or .tsx file. |
| unslop | Cut AI tells from any writing. |
| why | Use for 'why does X work this way', 'why we picked Y', design rationale, regressions, postmortems, or data-bac |

## 22 个 playbook（references/playbooks/<name>.md）

| 名字 | 原文标题 |
|---|---|
| authoring-a-skill | Authoring or modifying a skill |
| autonomous-run | Autonomous run |
| autopilot-full | Autopilot-full |
| autopilot-stack | Autopilot-stack |
| babysit | Babysit |
| bug-fix | Bug fix |
| eval | Eval |
| feature | Feature |
| hillclimb | Hillclimb |
| investigation | Investigation |
| multi-phase-plan | Multi-phase or multi-PR plan |
| opening-a-pr | Opening a PR |
| pause-safely | Pause safely |
| perf-issue | Perf issue |
| prototype | Prototype |
| refactoring | Refactoring |
| runtime-forensics | Runtime forensics |
| session-pickup | Session pickup |
| shipping | Shipping |
| trace-forensics | Trace forensics |
| visual-parity | Visual parity |
| worktree-cleanup | Worktree and simulator cleanup |
