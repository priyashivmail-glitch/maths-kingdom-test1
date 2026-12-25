/* ---------- state and storage ---------- */
const DEF=()=>({v:1,profile:null,set:{cap:0,chapter:[],reward:null,olymp:true,lang:'en',hours:[7,20],notebook:false,league:false,autopilot:true,remind:'18:30',exam:'imo',a11y:{dys:false,contrast:false,big:false},repLang:'en'},sk:{},at:[],stars:0,spent:0,owned:['blue'],wear:{color:'blue',hat:'',item:''},
  badges:{},medals:{},tutor:[],mocks:[],weeks:{},shields:0,live:null,demo:false,upd:0,dev:'',extra:{},olyDone:{},diag:false,vid:{},evq:[],evlog:[],evn:0,games:{},missions:{},xray:[],hw:[],usage:{},flags:[],placed:null,once:{}});
let S=DEF();
const DEV=Math.random().toString(36).slice(2,9);
const dayNo=(t=Date.now())=>{const o=new Date(t).getTimezoneOffset();return Math.floor((t-o*60000)/86400000)};
const weekNo=(t=Date.now())=>Math.floor((dayNo(t)+3)/7);
function merge(st){const d=DEF();const o=Object.assign(d,st||{});o.set=Object.assign(DEF().set,(st&&st.set)||{});o.wear=Object.assign(DEF().wear,(st&&st.wear)||{});o.set.a11y=Object.assign(DEF().set.a11y,(st&&st.set&&st.set.a11y)||{});
  o.tutor=o.tutor.map(m=>m.who==='kid'?Object.assign({},m,{x:hidePrivate(m.x)}):m);return o}// also cleans logs saved by older versions
function trim(){if(S.at.length>600)S.at=S.at.slice(-600);if(S.tutor.length>120)S.tutor=S.tutor.slice(-120);if(S.mocks.length>20)S.mocks=S.mocks.slice(-20);if(S.evlog.length>300)S.evlog=S.evlog.slice(-300);if(S.evq.length>500)S.evq=S.evq.slice(-500);if(S.hw.length>30)S.hw=S.hw.slice(-30);if(S.xray.length>30)S.xray=S.xray.slice(-30)}

/* ---------- learning engine: Bayesian knowledge tracing + mastery rules ---------- */
function skS(id){return S.sk[id]||(S.sk[id]={p:0.15,n:0,c:0,days:[],last:0,ms:0,h:0,mis:{},wr:0,rev:0,lastDay:0})}
const REVIEW=[2,7,21,60];
function status(id){const s=S.sk[id];if(!s||!s.n)return 'new';
  if(s.p>=0.95&&s.days.length>=2){return (dayNo()-s.lastDay)>=REVIEW[Math.min(s.rev,3)]?'review':'mastered'}
  return s.p>=0.95?'secure':'learning'}
const STLAB={new:'Not started',learning:'Learning',secure:'Almost mastered',mastered:'Mastered',review:'Needs review'};
function predict(id,d){const p=(S.sk[id]||{p:.15}).p;const slip=[0,.06,.12,.2][d],guess=.15;return p*(1-slip)+(1-p)*guess}
// is this skill's opening question still waiting for this child? (only for children in the skill's own class)
function firstDue(id){const s=SKM[id];return !!(s&&s.first&&S.profile.cls===s.cls&&!S.once[s.firstId])}
function pickDiff(id){let best=1,bd=9;for(const d of [1,2,3]){const x=Math.abs(predict(id,d)-0.78);if(x<bd){bd=x;best=d}}return best} // aim for about 70 to 85% success
function bkt(s,ok,p,h,ms){const guess=p.kind==='mc'?1/((p.choices&&p.choices.length)||4):0.05,slip=0.1,learn=0.12,q=s.p;
  let post=ok?q*(1-slip)/(q*(1-slip)+(1-q)*guess):q*slip/(q*slip+(1-q)*(1-guess));
  if(ok&&(h>0||ms>p.exp*2500))post=q+(post-q)*0.5; // slow or hinted answers count as weaker evidence
  s.p=Math.max(0.02,Math.min(0.995,post+(1-post)*(ok?learn:learn/3)))}
function misOf(p,a){for(const k of Object.keys(p.mis||{}))if(same(a,k))return p.mis[k];return ''}
// record one attempt (used by live play and by the sample-week simulator)
function record(p,o){const t=o.t||Date.now();const id=p.skill;const isSk=!!SKM[id];
  const a={t,s:id,d:p.d||1,ok:o.ok?1:0,ms:Math.round(o.ms),f:Math.round(o.f||0),ch:o.ch||0,h:o.h||0,m:o.ok?'':(o.m||misOf(p,o.ans)),idle:Math.round(o.idle||0),mode:o.mode||'p',q:p.text.slice(0,90),a:String(o.ans||'').slice(0,12),exp:p.exp,r:o.retry?1:0};
  if(p.sec)a.sec=p.sec;S.at.push(a);
  if(isSk){const s=skS(id);const before=status(id);s.n++;s.ms+=a.ms;s.h+=a.h;s.last=t;if(a.ok){s.c++;s.wr=0;const dn=dayNo(t);if(!s.days.includes(dn))s.days.push(dn);if(before==='review')s.rev++;s.lastDay=dn}else{s.wr++;if(a.m)s.mis[a.m]=(s.mis[a.m]||0)+1}
    bkt(s,a.ok,p,a.h,a.ms);const after=status(id);if((after==='mastered')&&!S.badges[id]){S.badges[id]=t;return {a,badge:id}}}
  return {a}}

/* ---------- recommendations ---------- */
function classSkills(cls){cls=cls||S.profile.cls;let l=SK.filter(s=>s.cls===cls);if(S.profile&&S.profile.board==='ICSE'&&cls<5&&cls>=3)l=l.concat(SK.filter(s=>s.cls===cls+1).slice(0,2).map(s=>s));return l}
let APC=null;function apNow(){const k=S.profile.board+S.profile.cls+dayNo();if(!APC||APC.k!==k)APC={k,a:autopilot(S.profile.board,S.profile.cls)};return APC.a}
function inChapter(s){if(S.set.autopilot&&!(S.set.chapter||[]).length){const a=apNow();return !!(a&&a.ch&&a.ch.sk.includes(s.id))}return (S.set.chapter||[]).includes(s.topic)&&s.cls===S.profile.cls}
function recommend(){const list=classSkills();const due=list.filter(s=>status(s.id)==='review');if(due.length)return {s:due[0],why:'Time for a quick review so it sticks'};
  const sc=s=>{const k=S.sk[s.id];const p=k?k.p:.15;let v=p;if(status(s.id)==='mastered')v+=2;if(inChapter(s))v-=.5;
    const preOk=s.pre.every(x=>!SKM[x]||SKM[x].cls<S.profile.cls||(S.sk[x]&&S.sk[x].p>.6));if(!preOk)v+=.6;return v};
  const s=list.slice().sort((a,b)=>sc(a)-sc(b))[0];return {s,why:inChapter(s)?'Matches this week\'s school chapter':(S.sk[s.id]?'Keep growing this skill':'A new land to explore')}}
function minutesToday(){const d=dayNo();return S.at.filter(a=>dayNo(a.t)===d).reduce((x,a)=>x+Math.max(0,a.ms-a.idle),0)/60000}
function capToday(){const base=S.set.cap||(S.profile&&S.profile.cls<=2?20:30);return base+((S.extra.more||{})[dayNo()]||0)}
function weekQuests(){return (S.weeks[weekNo()]||{q:0}).q}

/* ---------- analytics for the parent dashboard ---------- */
function sessions(list){const a=list.slice().sort((x,y)=>x.t-y.t);const out=[];let cur=null;for(const x of a){if(!cur||x.t-cur.end>10*60000){cur={start:x.t-x.ms,end:x.t,at:[]};out.push(cur)}cur.end=x.t;cur.at.push(x)}return out}
function fatigue(){const b=[0,0,0,0,0].map(()=>({n:0,c:0}));for(const s of sessions(S.at.filter(a=>a.mode!=='m')))for(const a of s.at){const m=(a.t-s.start)/60000;const i=Math.min(4,Math.floor(m/5));b[i].n++;b[i].c+=a.ok}return b}
function skillStats(cls){return classSkills(cls).map(s=>{const k=S.sk[s.id];const at=S.at.filter(a=>a.s===s.id);const top=k?Object.entries(k.mis).sort((a,b)=>b[1]-a[1])[0]:null;
  return {s,k,st:status(s.id),n:at.length,acc:at.length?at.filter(a=>a.ok).length/at.length:0,avg:at.length?at.reduce((x,a)=>x+a.ms,0)/at.length/1000:0,mis:top?top[0]:'',misN:top?top[1]:0,sessions:new Set(at.map(a=>dayNo(a.t))).size}})}
function fingerprint(){const now=Date.now(),W=7*86400000;const m={};for(const a of S.at){if(!a.m||now-a.t>2*W)continue;const r=m[a.m]||(m[a.m]={n:0,recent:0,old:0});r.n++;if(now-a.t<W)r.recent++;else r.old++}
  return Object.entries(m).sort((a,b)=>b[1].n-a[1].n)}
function readiness(skills){if(!skills.length)return null;const ps=skills.map(s=>(S.sk[s.id]||{p:.15}).p);const n=skills.reduce((x,s)=>x+((S.sk[s.id]||{}).n||0),0);
  const mean=ps.reduce((a,b)=>a+b,0)/ps.length;const lo=Math.max(0,Math.round(mean*100-26/Math.sqrt(1+n/6))),hi=Math.min(100,Math.round(mean*100+18/Math.sqrt(1+n/6)));return {mean,lo,hi,n}}
function olyStats(){const r={};for(const k of Object.keys(OSEC))r[k]={n:0,c:0,ms:0};for(const a of S.at)if(a.sec&&r[a.sec]){r[a.sec].n++;r[a.sec].c+=a.ok;r[a.sec].ms+=a.ms}return r}

/* ---------- sample week (demo data, clearly labelled) ---------- */
function simulateWeek(){const cls=S.profile.cls;const list=classSkills(cls);const prev=SK.filter(s=>s.cls===cls-1);
  const ability={};list.concat(prev).forEach((s,i)=>ability[s.id]=Math.min(.95,Math.max(.25,(i%5===2?.35:.55)+Math.random()*.4)));
  const weakSkill=list.find(s=>/add|sub|frac|mult/.test(s.id))||list[1];ability[weakSkill.id]=.3;
  const tags={};for(let i=0;i<20;i++)for(const t of Object.values(gen(weakSkill.id,2).mis))if(t!=='offbyone')tags[t]=(tags[t]||0)+1;const weakTag=Object.entries(tags).sort((a,b)=>b[1]-a[1])[0]?.[0]||'carry';
  const now=Date.now();const order=[];
  for(let day=6;day>=0;day--){if(day===4)continue;const nS=day===0?1:R(1,2);
    for(let s=0;s<nS;s++){let t=now-day*86400000-(day===0?50*60000:R(3,9)*3600000)+s*2*3600000;if(t>now-60000)t=now-60000*30;
      const focus=pick(list);const len=R(11,17);let minute=0;
      for(let i=0;i<len;i++){const sk=i%4===3&&prev.length?pick(prev):(Math.random()<.3?weakSkill:focus);const d=sk===weakSkill?2:pickDiff(sk.id);const p=gen(sk.id,d);
        let pr=ability[sk.id]-(d-2)*.08-(minute>7?.22:0);pr=Math.max(.1,Math.min(.95,pr));const ok=Math.random()<pr;
        const ms=p.exp*1000*(ok?(.6+Math.random()*.9):(1.1+Math.random()*1.4))*(sk===weakSkill?1.4:1);const h=ok?(Math.random()<.2?1:0):(Math.random()<.5?R(1,2):0);
        let ans=p.ans;if(!ok){const ks=Object.keys(p.mis);const tagged=ks.find(k=>p.mis[k]===weakTag);ans=sk===weakSkill&&tagged?tagged:(ks.length&&Math.random()<.7?pick(ks):String(Number(p.ans)+R(2,6)))}
        t+=ms+R(3,8)*1000;minute+=ms/60000+.1;
        record(p,{ok,ms,f:ms*(.2+Math.random()*.3),ch:Math.random()<.2?1:0,h,ans,idle:Math.random()<.08?R(10,40)*1000:0,mode:'p',t});ability[sk.id]=sk===weakSkill?Math.min(.5,ability[sk.id]+.003):Math.min(.97,ability[sk.id]+.015)}
      const wk=weekNo(t);S.weeks[wk]=S.weeks[wk]||{q:0};S.weeks[wk].q++;S.stars+=R(12,22)}}
  // olympiad practice
  for(const sec of Object.keys(OSEC)){for(let i=0;i<6;i++){const p=olymp(sec,cls);const ok=Math.random()<({lr:.75,mr:.6,em:.7,ach:.4})[sec];record(p,{ok,ms:p.exp*1000*(.7+Math.random()),ans:ok?p.ans:p.choices.find(c=>!same(c,p.ans)),mode:'o',t:now-R(1,5)*86400000})}S.olyDone[sec]=1}
  S.mocks.push({t:now-2*86400000,score:R(6,9),total:12,ms:11*60000,secs:{lr:[3,3],mr:[2,3],em:[2,3],ach:[1,3]}});
  // tutor log sample
  const tp=gen(weakSkill.id,2);const tt=now-86400000;
  S.tutor.push({t:tt,q:tp.text,who:'kid',x:'I don\'t get it'},{t:tt+5000,q:tp.text,who:'pip',x:tp.hints[0],ai:false},{t:tt+20000,q:tp.text,who:'kid',x:'is it the ones first?'},{t:tt+26000,q:tp.text,who:'pip',x:'Yes! Start with the ones column. What do you get there?',ai:false});
  S.medals.bounce=(S.medals.bounce||0)+3;S.medals.hint=(S.medals.hint||0)+2;S.demo=true;S.at.sort((a,b)=>a.t-b.t);save()}
function pretendDay(){const D=86400000;for(const a of S.at)a.t-=D;for(const s of Object.values(S.sk)){s.days=s.days.map(d=>d-1);s.last-=D;s.lastDay-=1}for(const m of S.mocks)m.t-=D;for(const x of S.tutor)x.t-=D;
  const w={};for(const[k,v]of Object.entries(S.weeks))w[k]=v;S.weeks=w;save()}
