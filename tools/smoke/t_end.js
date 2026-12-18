const {ctx,vm,timers}=require('./smoke.js');const flush=()=>{const q=timers.splice(0);q.forEach(([f,ms,iv])=>{try{f()}catch(e){console.log('timer err',String(e.message).slice(0,80))}if(iv)timers.push([f,ms,iv])})};console.warn=()=>{};
const T=(s)=>{try{return vm.runInContext(s,ctx,{timeout:20000})}catch(e){console.log('FAIL',s.slice(0,90),'\n ',e.stack.split('\n').slice(0,6).join('\n  '));process.exit(1)}};
T("initAudio();gmode=7;CAMP.from=6;INT=0;startGame()");for(let i=0;i<60&&T('ST.on');i++)T('stNext()');
T("IM=1e6;P.ih=1e6;die=function(m){globalThis.__died=1};");
let now=1000;const fr=n=>{for(let i=0;i<n;i++){now+=50;T(`loop(${now})`);if(i%6==0)T('cxTick()')}};
// дойти до последней волны главы 7: wave = индекс последней
T("wave=PLAN.length-1;rest=.1;");fr(80);
console.log('boss spawned?',T("en.filter(e=>e.t=='boss').length"),'wave',T('wave'),'last?',T('PLAN[wave-1].last'));
fr(30);console.log('boss card class',T("$('bc').classList.contains?'ok':'?'"),'cxm set',T("en.filter(e=>e.t=='boss'&&e.cxm).length"));
// фазы: понизим hp боссов
T("en.filter(e=>e.t=='boss').forEach(e=>{e.hp=Math.ceil(e.cxm*.5)})");fr(10);
T("en.filter(e=>e.t=='boss').forEach(e=>{e.hp=Math.ceil(e.cxm*.2)})");fr(10);
console.log('phases p1/p2',T("en.filter(e=>e.t=='boss').map(e=>(e.p1?1:0)+''+(e.p2?1:0)).join(',')"),'enemies now',T('en.length'));
T("[...en].forEach(e=>{try{kill(e)}catch(x){}})");fr(20);for(let i=0;i<10;i++){flush();fr(3)}
console.log('after kills: ST.on',T('ST.on'),'key',T('ST.key'),'fin',T('CAMP.fin'));
const seq=[];let guard=0;
while(guard++<300){const on=T('ST.on');
 if(on==1){const k=T('ST.key');if(seq[seq.length-1]!=k)seq.push(k);T('stNext()');T('stNext()');fr(1)}
 else if(on==2){seq.push('credits');T("$('st').onclick&&0");/* имитируем конец титров */ flush();for(let i=0;i<200&&T('ST.on')==2;i++){flush();fr(1)};if(T('ST.on')==2){console.log('credits still on; forcing');break}}
 else{flush();fr(2);if(T("dead")&&T("$('t3').textContent")=='КАМПАНИЯ ПРОЙДЕНА'){seq.push('campEnd');break}}}
console.log('sequence',seq.join(' > '));
console.log('final panel:',T("$('t3').textContent"),'|',T("$('r3').textContent"));
