const {ctx,vm,timers}=require('./smoke.js');console.warn=()=>{};
const T=s=>{try{return vm.runInContext(s,ctx,{timeout:8000})}catch(e){console.log('FAIL',s.slice(0,80),e.stack.split('\n').slice(0,4).join('|'));process.exit(1)}};
const flush=()=>{const q=timers.splice(0);q.forEach(([f,ms,iv])=>{try{f()}catch(e){console.log('timer err',String(e.message).slice(0,80))}if(iv)timers.push([f,ms,iv])})};
const sl=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
T("initAudio()");
T("HFV.S.fake=async(i,t)=>({sr:22050,f:new Float32Array(22050*(.4+t.length*.02)).fill(.3)});HFV.enable(1,'p')");
await sl(60);
console.log('HFV ready',T('HFV.ready'),'st',T('HFV.st'));
T("story('pro',()=>{})");
let n=0,waited=0;while(T('ST.on')==1&&n<80){T('stNext()');n++;for(let k=0;k<6;k++){flush();await sl(15)}}
console.log('story with neural voice stepped',n,'; cached',T('HFV.S.mem.size'),'queue',T('HFV.S.q.length'));
T("cxVoiceWarm()");for(let i=0;i<40;i++){flush();await sl(15)}console.log('after warm: cached',T('HFV.S.mem.size'),'queue',T('HFV.S.q.length'));
})();
