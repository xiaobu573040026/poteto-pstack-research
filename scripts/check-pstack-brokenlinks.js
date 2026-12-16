#!/usr/bin/env node
// pstack-methodology 断链体检：统计 references 内部断链总数，并断言主 SKILL.md 直接引用无断链。
// 用途：SKILL.md 已声明『内部链接约 80 处断链，按文件名定位』；此脚本让该声明可复现、可证伪。
const fs=require('fs'), path=require('path');
const sk=require('path').join(__dirname,'..','skill','pstack-methodology');
const refs=sk+'/references';
const files=[];
(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=d+'/'+e.name;if(e.isDirectory())walk(p);else if(/\.md$/.test(e.name))files.push(p);}})(refs);
files.push(sk+'/SKILL.md');
function brokenOf(f){const t=fs.readFileSync(f,'utf8'),dir=path.dirname(f),out=[];
  for(const m of t.matchAll(/\]\(([^)#]+\.md)(?:#[^)]*)?\)/g)){const l=m[1];if(/^https?:/.test(l))continue;
    const target=l.startsWith('references/')?path.join(sk,l):path.resolve(dir,l);if(!fs.existsSync(target))out.push(l);}
  return out;}
let total=0;for(const f of files)total+=brokenOf(f).length;
const mainBroken=brokenOf(sk+'/SKILL.md').length;
console.log('断链总数:',total,' 主 SKILL.md 断链:',mainBroken);
if(mainBroken!==0){console.error('FAIL 主技能有断链，SKILL.md 的兜底说明不成立');process.exit(1);}
if(total>20){console.error('FAIL 断链数回升，linkfix 可能失效，请检查');process.exit(1);}
console.log('ok   声明可复现：主技能无断链 + 断链已降至预期残余（未收录 docs）');