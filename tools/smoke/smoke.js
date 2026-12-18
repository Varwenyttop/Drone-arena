const vm=require('vm'),fs=require('fs'),THREE=require('three');const {createCanvas}=require('@napi-rs/canvas');
const html=fs.readFileSync(__dirname+'/../../www/index.html','utf8'),src=[...html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].pop()[1];
function mk(name){const store={};const f=function(){};return new Proxy(f,{
 get(t,k){if(k===Symbol.toPrimitive)return()=>0;if(k in store)return store[k];if(k=='length')return 0;
  if(k=='style'){return store.style=store.style||new Proxy({}, {get:(a,b)=>b=='setProperty'?()=>{}:(a[b]!==undefined?a[b]:''),set:(a,b,v)=>{a[b]=v;return true}})}
  if(k=='classList')return {add(){},remove(){},toggle(){},contains(){return false}};
  if(k=='children')return [mk(),mk(),mk()];if(k=='firstElementChild'||k=='lastElementChild')return store[k]||(store[k]=mk());
  if(k=='getContext')return ()=>mk();if(k=='getBoundingClientRect')return()=>({left:0,top:0,width:800,height:450});
  return store[k]=mk(name+'.'+String(k))},
 set(t,k,v){store[k]=v;return true},apply(){return mk()},construct(){return mk()}})}
const els={};
const doc={getElementById:id=>els[id]||(els[id]=(id=='stBG'?(()=>{const c=createCanvas(640,300);c.style={};c.addEventListener=()=>{};return c})():mk(id))),createElement:t=>t=='canvas'?(()=>{const c=createCanvas(64,64);c.style={};return c})():mk(t),addEventListener(){},body:mk('body'),documentElement:mk('de'),querySelector:()=>mk(),querySelectorAll:()=>[],exitPointerLock(){},fullscreenElement:null};
const raf=[];const timers=[];
const win={innerWidth:800,innerHeight:400,devicePixelRatio:1,addEventListener(){},removeEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}}),requestAnimationFrame:cb=>{raf.push(cb);return raf.length},cancelAnimationFrame(){},setTimeout:(f,ms)=>{timers.push([f,ms]);return timers.length},clearTimeout(){},setInterval:(f,ms)=>{timers.push([f,ms,1]);return timers.length},clearInterval(){},
 localStorage:{},navigator:{userAgent:'node',maxTouchPoints:0,vibrate(){},getGamepads:()=>[]},performance:{now:()=>Date.now()},screen:{},location:{href:'',search:'',hash:''},THREE,document:doc,
 AudioContext:class{constructor(){return mk('AC')}},WebGLRenderer:class{constructor(){this.domElement=mk('canvas');this.shadowMap={};this.capabilities={getMaxAnisotropy:()=>1}}setSize(){}setPixelRatio(){}render(){}setClearColor(){}getContext(){return mk()}},Image:class{},fetch:()=>Promise.reject(new Error('no net')),indexedDB:undefined,alert(){},open(){},history:{},crypto:{getRandomValues:a=>a},prompt(){}};
THREE.WebGLRenderer=win.WebGLRenderer;
const ctx=vm.createContext(Object.assign(win,{window:win,self:win,globalThis:win,console,Math,JSON,Date,Promise,Float32Array,Int16Array,Uint8Array,Map,Set,WeakSet,Array,Object,Number,String,parseInt,parseFloat,isNaN,Error,RegExp,Symbol,Proxy,Uint32Array,Int32Array,ArrayBuffer,Float64Array,Uint16Array,Uint8ClampedArray,TextEncoder,TextDecoder,setTimeout:win.setTimeout,clearTimeout:win.clearTimeout,setInterval:win.setInterval,clearInterval:win.clearInterval,requestAnimationFrame:win.requestAnimationFrame,performance:win.performance,localStorage:win.localStorage,navigator:win.navigator,document:doc,THREE,atob:s=>Buffer.from(s,'base64').toString('binary'),btoa:s=>Buffer.from(s,'binary').toString('base64'),Blob:class{},URL:{createObjectURL:()=>''},addEventListener(){}}));
let err=0;
try{vm.runInContext(src,ctx,{filename:'game.js'});console.log('TOP-LEVEL OK')}catch(e){console.log('TOP-LEVEL ERR',e.stack.split('\n').slice(0,4).join('\n'));err=1}
module.exports={ctx,raf,timers,vm,err};
if(require.main===module){
 const run=c=>vm.runInContext(c,ctx);
 const tests=process.argv.slice(2);
 for(const t of tests){try{const r=run(t);console.log('>',t.slice(0,70),'=>',typeof r=='object'?'[obj]':r)}catch(e){console.log('ERR in',t.slice(0,70),'\n',e.stack.split('\n').slice(0,4).join('\n'))}}
}
