const {ctx,vm,timers}=require('./smoke.js');console.warn=()=>{};
const T=(s)=>{try{return vm.runInContext(s,ctx,{timeout:20000})}catch(e){console.log('FAIL',s.slice(0,90),'\n ',e.stack.split('\n').slice(0,6).join('\n  '));process.exit(1)}};
T("initAudio();gmode=0;INT=0;startGame()");let now=1000;
for(let i=0;i<500;i++){now+=50;T(`loop(${now})`);if(i%10==0){timers.slice().forEach(([f,ms,iv])=>{try{f()}catch(e){console.log('timer err',String(e.message).slice(0,100))}})}}
console.log('normal mode ok; wave',T('wave'),'en',T('en.length'),'CMUS.on',T('CMUS.on'),'cxB display',T("$('cxB').style.display"));
// режимы 2,3 тоже
for(const m of [2,3,6]){T(`gmode=${m};startGame()`);for(let i=0;i<150;i++){now+=50;T(`loop(${now})`)}console.log('mode',m,'ok')}
