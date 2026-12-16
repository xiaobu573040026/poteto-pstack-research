#!/usr/bin/env node
// pstack-methodology 完整性校验：
//  1) 原版 tree.json 的 60 skill/principle + 22 playbook 是否逐名收录；
//  2) SKILL.md description 的数字/文件声明是否属实（常驻上下文的广告不能夸大）。
// 判据：文件名一一对应 + 声明对象真实存在（不做逐字内容比对——原版全文不在本机）。
const fs=require('fs');
const treePath=require('path').join(__dirname,'..','research','raw','cursor-plugins-tree.json');
const skRoot=require('path').join(__dirname,'..','skill','pstack-methodology');
const sk=skRoot+'/references';
const tree=JSON.parse(fs.readFileSync(treePath,'utf8'));
const paths=tree.tree.map(x=>x.path);
const origSkill=paths.filter(p=>p.startsWith('harness/pstack/claude-code/skills/')&&p.endsWith('/SKILL.md')).map(p=>p.split('/').slice(-2,-1)[0]);
const origPlay=paths.filter(p=>p.startsWith('harness/pstack/claude-code/skills/poteto-mode/playbooks/')&&p.endsWith('.md')).map(p=>p.split('/').pop().replace('.md',''));
const ourSkill=[...fs.readdirSync(sk+'/skills').filter(f=>f.endsWith('.md')).map(f=>f.replace('.md','')),...fs.readdirSync(sk+'/principles').filter(f=>f.endsWith('.md')).map(f=>f.replace('.md',''))];
const ourPlay=fs.readdirSync(sk+'/playbooks').filter(f=>f.endsWith('.md')&&!['playbooks.md','INDEX.md'].includes(f)).map(f=>f.replace('.md',''));
let ok=true;
function check(label,orig,our){const miss=orig.filter(n=>!our.includes(n));console.log((miss.length?'FAIL':'ok  ')+' '+label+' 原版='+orig.length+' 我方='+our.length+(miss.length?' 缺:'+miss.join(','):''));if(miss.length)ok=false;}
check('skill+principle',origSkill,ourSkill);
check('playbook',origPlay,ourPlay);

// description 声明核对
const SKILL=fs.readFileSync(skRoot+'/SKILL.md','utf8');
const desc=(SKILL.split('---')[1]||'');
const claims=[
  {name:'worker.md',test:()=>fs.existsSync(sk+'/worker.md')},
  {name:'poteto-agent.md',test:()=>fs.existsSync(sk+'/agents/poteto-agent.md')},
  {name:'comment-sicko.md',test:()=>fs.existsSync(sk+'/agents/comment-sicko.md')},
  {name:'description 声明 60 个 skill',test:()=>/60 个 skill/.test(desc)&&ourSkill.length===60},
  {name:'description 声明 22 个 playbook',test:()=>/22 个 playbook/.test(desc)&&ourPlay.length===22},
];
for(const c of claims){const good=c.test();console.log((good?'ok  ':'FAIL')+' 声明属实: '+c.name);if(!good)ok=false;}
// 无空/占位文件（worker.md 无标题是原版形态，不算缺陷；只查字节数）
const allMd=[];(function w(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const q=d+'/'+e.name;if(e.isDirectory())w(q);else if(/\.md$/.test(e.name))allMd.push(q);}})(sk);
const empty=allMd.filter(q=>fs.statSync(q).size<100);
console.log((empty.length?'FAIL':'ok  ')+' 无空/占位文件 (md总数='+allMd.length+(empty.length?' 空:'+empty.map(q=>q.split('/').pop()).join(','):'')+')');if(empty.length)ok=false;
process.exit(ok?0:1);
