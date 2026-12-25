const {JSDOM,VirtualConsole}=require('jsdom');
const fs=require('fs');
const html=fs.readFileSync(require('path').join(__dirname,'..','test.html'),'utf8');
const errs=[];
function switchOn(h){const off='const STAFF_SCREENS=false;';if(h.split(off).length!==2)throw new Error('src/features.js must ship with STAFF_SCREENS=false');return h.replace(off,'const STAFF_SCREENS=true;')}
// staff=true opens the app with the tutor, teacher and safety-desk switch on (only in this pretend browser; src/features.js is not changed)
function make(stub,staff){
 const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push('jsdom: '+(e.stack||e.message).split('\n').slice(0,4).join(' | ')));vc.on('error',e=>errs.push('console.error: '+e));
 const dom=new JSDOM(staff?switchOn(html):html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.test/',virtualConsole:vc,beforeParse(w){
  w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){},addListener(){}});w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};
  w.HTMLCanvasElement.prototype.getContext=function(){return new Proxy({},{get:(t,k)=>k==='getImageData'?()=>({data:new Uint8ClampedArray(4)}):()=>{} ,set:()=>true})};
  if(stub)stub(w);
  w.addEventListener('error',e=>errs.push('win: '+e.message+' @'+(e.error&&e.error.stack||'').split('\n').slice(0,3).join(' | ')));
  w.addEventListener('unhandledrejection',e=>errs.push('rej: '+(e.reason&&e.reason.stack||e.reason)));
 }});
 return dom;
}
function api(dom){const w=dom.window,d=w.document,T=()=>w.__t;
 const $=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)];
 const act=(a,arg)=>{const f=T().ACT[a];if(!f)throw new Error('no ACT '+a);const b=arg!=null?$(`[data-act="${a}"][data-arg="${arg}"]`):$(`[data-act="${a}"]`);f(arg!=null?String(arg):(b&&b.dataset.arg),b||d.createElement('button'))};
 const click=sel=>{const b=typeof sel==='string'?$(sel):sel;if(!b)throw new Error('missing '+sel);b.click()};
 const submit=(id,vals={})=>{const f=d.getElementById(id);if(!f)throw new Error('no form '+id);for(const[k,v] of Object.entries(vals)){const el=d.getElementById(k)||f.querySelector(`[name="${k}"]`);if(!el)throw new Error('no field '+k+' in '+id);if(el.type==='checkbox')el.checked=!!v;else el.value=v;el.dispatchEvent(new w.Event('input',{bubbles:true}));el.dispatchEvent(new w.Event('change',{bubbles:true}))}f.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}))};
 const txt=()=>($('main')||d.body).textContent.replace(/\s+/g,' ');
 return {w,d,T,$,$$,act,click,submit,txt};}
module.exports={make,api,errs};
