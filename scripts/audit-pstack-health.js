#!/usr/bin/env node
// pstack-methodology + AGENTS.md 健康总验收：一串跑完所有可复跑校验，给统一退出码。
// 用法: node scripts/audit-pstack-health.js （仓库根目录运行）
const cp=require('child_process'), path=require('path'), fs=require('fs');
const dir=__dirname;
let failed=0, passed=0;

// 1) 三个子校验脚本
const checks=[
  {name:'完整性(60 skill/principle + 22 playbook 逐名对应)',file:'verify-pstack-completeness.js'},
  {name:'技能内容(硬约束/路径映射/可回退/审计范围)',file:'verify-pstack-skill.js'},
  {name:'断链体检(主技能=0, 残余<=20)',file:'check-pstack-brokenlinks.js'},
];
for(const c of checks){
  const r=cp.spawnSync(process.execPath,[path.join(dir,c.file)],{encoding:'utf8'});
  const out=(r.stdout||'')+(r.stderr||'');
  const ok=r.status===0;
  console.log('['+(ok?'PASS':'FAIL')+'] '+c.name);
  for(const line of out.trim().split('\n'))if(line.trim())console.log('      '+line);
  if(ok)passed++;else failed++;
}

// 2) 规则体检：AGENTS.md 版本行 == 变更历史末行，且关键纪律都在
const ag=fs.readFileSync(require('path').join(__dirname,'..','rules','AGENTS.md'),'utf8');
const ver=(ag.match(/版本：(v[\d.]+)/)||[])[1]||'';
const lastHist=[...ag.matchAll(/^\| (v[\d.]+) \|/gm)].map(m=>m[1]).pop()||'';
const must=['每次改动必须留可回退点','工作区外文件','先对齐','再证真','后固化'];
const missing=must.filter(x=>!ag.includes(x));
const ruleOk=ver!==''&&ver===lastHist&&missing.length===0;
console.log('['+(ruleOk?'PASS':'FAIL')+'] 规则体检(版本'+ver+'=历史末行'+lastHist+', 关键纪律齐全)');
if(!ruleOk){failed++;console.log('      版本不一致或缺纪律: '+missing.join(', '));}
else passed++;

const total=checks.length+1;
console.log('\n总验收: '+passed+'/'+total+' 通过');
process.exit(failed?1:0);
