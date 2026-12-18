const {ctx,vm}=require('./smoke.js');console.warn=()=>{};
const T=(s,t)=>{try{return vm.runInContext(s,ctx,{timeout:t||20000})}catch(e){console.log('FAIL',s.slice(0,80),'\n  ',e.stack.split('\n').slice(0,6).join('\n   '));process.exit(1)}};
T("initAudio()");T("gmode=7;CAMP.from=+process_ch;INT=0;".replace('+process_ch',process.argv[2]||'6'));T("startGame()");
for(let i=0;i<60&&T('ST.on');i++)T('stNext()');
T("IM=1e6;P.ih=1e6;die=function(m){globalThis.__died=(globalThis.__died||0)+1};");
let now=1000,log=[];
const snap=()=>JSON.parse(T("JSON.stringify({w:wave,en:en.length,rest,zs:CX.zs.length,fx:CX.fx.length,pls:!!CX.pls,hy:Math.round(CX.hy),ova:CX.ova>0,boss:en.filter(e=>e.t=='boss').length,stn:en.filter(e=>e.stn>0).length,k:CX.st.k,dead,st:ST.on,music:CMUS.key})"));
let used={sab:0},maxz=0,sawPulse=0,sawBoss=0,sawStn=0,hacks=0;
T("var __hk=0,__sb=0;{const _h=cxHack;cxHack=function(){__hk++;return _h()};const _s=cxSab;cxSab=function(){__sb++;return _s()}}");
for(let f=0;f<2400;f++){now+=50;T(`loop(${now})`);if(f%6==0)T('cxTick()');if(f%5==0&&T('ST.on')==1){T('stNext()');T('stNext()')}
 if(f%20==0){const s=snap();maxz=Math.max(maxz,s.zs);sawPulse|=s.pls;sawBoss=Math.max(sawBoss,s.boss);sawStn=Math.max(sawStn,s.stn);
  if(s.en>0&&f%200==0){T('cxSab()');used.sab++}
  if(s.en>0&&f%60==0){T("{const e=en.find(e=>e.t!='boss'&&!e.gh);if(e)hurt(e,5)}")}}
 if(f%400==0)console.log('f',f,JSON.stringify(snap()))}
console.log('final',JSON.stringify(snap()),'used',JSON.stringify(used),'maxZones',maxz,'pulse',sawPulse,'boss',sawBoss,'stunned',sawStn,'hacks',T('__hk'),'sab(auto+manual)',T('__sb'));
console.log('died',T('globalThis.__died||0'));console.log('stats',T('JSON.stringify(CX.st)'));
