const {ctx,vm}=require('./smoke.js');const run=(c)=>vm.runInContext(c,ctx,{timeout:8000});
console.warn=()=>{};const out=[];
try{
run(`var __done=0;`);
const keys=JSON.parse(run('JSON.stringify(Object.keys(STORY))'));
for(const k of keys){
 run(`story('${k}',()=>{__done++})`);
 for(let f=0;f<4;f++)run(`cnLoop(${1000+f*40})`);
 let n=0;while(run('ST.on')==1&&n<200){run('stNext()');n++;run(`cnLoop(${2000+n*40})`)}
 out.push(k+':'+n);
}
console.log('stories ok',out.join(' '),'done',run('__done'),'/',keys.length);
run(`credits(()=>{__done+=100})`);console.log('credits ST.on',run('ST.on'),'html len',String(run("$('stCr').firstElementChild.innerHTML")).length);
for(let f=0;f<5;f++)run(`cnLoop(${9000+f*40})`);console.log('credits frames ok');
}catch(e){console.log('ERR',e.stack.split('\n').slice(0,6).join('\n'))}
