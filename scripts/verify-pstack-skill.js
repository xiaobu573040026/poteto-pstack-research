#!/usr/bin/env node
// 校验 pstack-methodology 技能的 DSH 适配硬约束块仍在（防止后续改编时被删）。
const fs=require('fs');
const p=require('path').join(__dirname,'..','skill','pstack-methodology','SKILL.md');
const s=fs.readFileSync(p,'utf8');
const required=['## 硬约束：references 里的 Cursor 专有路径','.dsh/skills/verify-<app>','~/.dsh/skills/*','/deslop','toolbox_history','no-prose 的审计范围','AGENTS.md','subagent_type: generalPurpose'];
let ok=true;
for(const t of required){const has=s.includes(t);console.log((has?'ok  ':'FAIL')+' 含: '+t);if(!has)ok=false;}
const pa=fs.readFileSync(require('path').join(__dirname,'..','skill','pstack-methodology','references','agents','poteto-agent.md'),'utf8');
const paOk=pa.includes('DSH 适配覆盖')&&pa.includes('不搜 ~/.cursor');console.log((paOk?'ok  ':'FAIL')+' poteto-agent DSH 覆盖说明');if(!paOk)ok=false;
const fm=s.split('---')[1]||'';
const noDisable=!/disable-model-invocation/.test(fm);console.log((noDisable?'ok  ':'FAIL')+' frontmatter 无 disable');if(!noDisable)ok=false;
process.exit(ok?0:1);