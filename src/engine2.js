/* ---------- engine additions: play windows, fluency, weekly streaks, leagues, telemetry, plans, placement ---------- */
// allowed hours and daily caps (anti-addiction safeguards)
function inHours(t=Date.now()){const h=S.set.hours||[7,20];const d=new Date(t);const x=d.getHours()+d.getMinutes()/60;return x>=h[0]&&x<h[1]}
function blocked(mode){if(mode==='mock'||mode==='x')return '';if(!inHours())return 'hours';if(minutesToday()>=capToday())return 'cap';if(planOf()==='free'&&questsToday()>=1&&mode!=='diag')return 'plan';return ''}
function questsToday(){const d=dayNo();return Object.values(S.usage.q||{}).length?(S.usage.q[d]||0):0}
function countQuest(){S.usage.q=S.usage.q||{};const d=dayNo();S.usage.q[d]=(S.usage.q[d]||0)+1}
// subscription plan (demo: switching plans never takes money)
const PLANS={free:{n:'Free',y:0,m:0,pip:5,quests:1},plus:{n:'Plus',y:2999,m:349,pip:30,quests:99},pro:{n:'Pro',y:5999,m:599,pip:999,quests:99}};
function planOf(){return (F&&F.plan)||'pro'}
function canUse(feat){const p=planOf();const need={xray:'pro',mocks:'pro',readiness:'pro',voice:'pro',dashboard:'plus',report:'plus',games:'plus',curriculum:'plus',helper:'plus',league:'plus'}[feat]||'free';return ['free','plus','pro'].indexOf(p)>=['free','plus','pro'].indexOf(need)}
function pipTurnsLeft(){S.usage.pip=S.usage.pip||{};const d=dayNo();return PLANS[planOf()].pip-(S.usage.pip[d]||0)}
function usePipTurn(){S.usage.pip=S.usage.pip||{};const d=dayNo();S.usage.pip[d]=(S.usage.pip[d]||0)+1}
const PLAN_MSG='Pip has used up today\'s helper turns. The hint button still works, and Pip will be back tomorrow.';
// fluency: accuracy plus speed against the expected time, only counted after a skill is secure
function fluency(id){const at=S.at.filter(a=>a.s===id).slice(-12);if(at.length<4)return null;const acc=at.filter(a=>a.ok).length/at.length;
  const sp=at.filter(a=>a.ok).map(a=>Math.min(1.5,(a.exp*1000)/Math.max(800,a.ms-a.idle)));const speed=sp.length?sp.reduce((x,y)=>x+y,0)/sp.length:0;
  const noHint=at.filter(a=>!a.h).length/at.length;return Math.round(Math.min(100,(acc*55+Math.min(1,speed)*30+noHint*15)))}
// weekly streaks: 4 quests in a week keeps the streak; a missed week uses a shield instead of breaking it; never daily
const WEEK_GOAL=4;
function streak(){const wks=Object.keys(S.weeks).map(Number).sort((a,b)=>a-b);const cur=weekNo();if(!wks.length)return {n:0,shields:S.shields,used:0,thisWeek:0};
  let n=0,earned=0,used=0;for(let w=wks[0];w<cur;w++){const q=(S.weeks[w]||{q:0}).q;if(q>=WEEK_GOAL){n++;earned++}else if(earned-used>0){used++}else n=0}
  const q=(S.weeks[cur]||{q:0}).q;if(q>=WEEK_GOAL)n++;return {n,shields:Math.max(0,S.shields-used),used,thisWeek:q}}
// opt-in leagues: 12 children of the same class, weekly mastery points, reset each week, no global ranking
const LNAMES=['Ishaan','Diya','Kabir','Anaya','Vihaan','Saanvi','Arjun','Myra','Reyansh','Kiara','Aditya','Zara','Rohan','Tara','Neel','Pari'];
function masteryPoints(wk=weekNo()){let pts=0;for(const[id,t]of Object.entries(S.badges))if(weekNo(t)===wk)pts+=20;
  const at=S.at.filter(a=>weekNo(a.t)===wk);const sk=new Set(at.filter(a=>a.ok&&a.d>=2).map(a=>a.s));pts+=sk.size*5;pts+=at.filter(a=>a.ok&&a.mode==='p').length;return pts}
function league(){const wk=weekNo();let seed=(wk*7919+(S.profile.name.length*31))%9973;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const others=LNAMES.slice().sort(()=>rnd()-.5).slice(0,11).map(n=>({n,pts:Math.round(10+rnd()*70),you:false}));
  const me={n:S.profile.name,pts:masteryPoints(wk),you:true};const all=others.concat(me).sort((a,b)=>b.pts-a.pts);const rank=all.indexOf(me)+1;
  return {all,rank,zone:rank<=3?'up':rank>=11?'stay':'mid',days:7-((dayNo()+3)%7)}}
// telemetry: every event is queued on the device and sent in small batches every 5 seconds when online
let NET_OFF=false;
function ev(type,o){if(!S||!S.profile)return;S.evq.push(Object.assign({t:Date.now(),e:type},o||{}))}
function flushEv(){if(!S||!S.profile||!S.evq.length)return 0;if(NET_OFF||(typeof navigator!=='undefined'&&navigator.onLine===false))return 0;const b=S.evq.splice(0,S.evq.length);S.evlog=S.evlog.concat(b);S.evn+=b.length;S.evb=(S.evb||0)+1;save();return b.length}
// placement diagnostic: 16 adaptive items over the skill graph, about 10 minutes
function diagPool(cls){return SK.filter(s=>s.cls>=Math.max(1,cls-1)&&s.cls<=cls)}
function diagNext(){const pool=diagPool(S.profile.cls);const est=Q.est;const tried=Q.tried;
  const cand=pool.filter(s=>!tried.includes(s.id));if(!cand.length)return pool[Q.i%pool.length];
  // most uncertain skill first (estimate nearest 0.5), current class preferred, simpler skills first on ties
  return cand.slice().sort((a,b)=>(Math.abs((est[a.id]??.5)-.5)-Math.abs((est[b.id]??.5)-.5))||((b.cls===S.profile.cls)-(a.cls===S.profile.cls))||(a.pre.length-b.pre.length))[0]}
function diagUpdate(id,ok){const est=Q.est;est[id]=ok?.9:.15;
  if(ok)for(const p of rootWalk(id))est[p]=Math.max(est[p]??.5,.85);// knowing a skill suggests its prerequisites are known too
  else{const walk=(x,dep)=>{for(const d of dependents(x)){if(dep>3)return;est[d]=Math.min(est[d]??.5,.25);walk(d.id,dep+1)}};walk(id,0)}}
function diagFinish(){const est=Q.est;let known=0,gaps=[];for(const[id,v]of Object.entries(est)){if(!SKM[id])continue;const s=skS(id);if(!s.n){s.p=Math.max(.05,Math.min(.9,v));s.est=1}if(v>=.8)known++;else if(v<=.3&&SKM[id].cls<=S.profile.cls)gaps.push(id)}
  S.placed={t:Date.now(),known,total:Object.keys(est).length,gaps:gaps.slice(0,5),start:recommend().s.id};return S.placed}
// gentle extra-support signal (never a diagnosis): number sense errors and slow counting that persist over 3 or more weeks
function supportSignal(){const W=7*86400000,now=Date.now();const ns=S.at.filter(a=>SKM[a.s]&&['num','ops'].includes(SKM[a.s].st)&&SKM[a.s].cls<=Math.max(1,S.profile.cls-1));
  const weeks=new Set(ns.map(a=>Math.floor((now-a.t)/W)));if(ns.length<30||weeks.size<3)return {show:false,why:`Needs at least 3 weeks of play (${weeks.size} so far).`};
  const acc=ns.filter(a=>a.ok).length/ns.length,slow=ns.filter(a=>a.ms>a.exp*2000).length/ns.length;const show=acc<.6&&slow>.4;
  return {show,acc,slow,why:show?'Below-class number sense stayed hard for 3 or more weeks, even with hints.':'No sign of persistent difficulty with number sense.'}}
// a picture that shows the same problem another way (blocks, number line, equal groups or a fraction strip)
function altRep(p,kind){const t=p.text.replace(/,/g,'');const nums=(t.match(/\d+(\.\d+)?/g)||[]).map(Number);const [a,b]=nums;
  const opts=[];if(/\+|more|in all|together|both/.test(t)&&a<=60&&b<=40)opts.push(['line',`Start at ${a} and jump ${b} forward.`,visNumLine(a,b,a+b+2)],['blocks',`${a} is ${Math.floor(a/10)} tens and ${a%10} ones.`,vbN(Math.min(a,999))]);
  if(/−|-|left|away|change/.test(t)&&a<=60&&b<=a)opts.push(['line',`Start at ${a} and jump ${b} back.`,visNumLine(a-b,b,a+2)]);
  if(/×|rows|groups|each|boxes|tickets/.test(t)&&a<=10&&b<=10)opts.push(['groups',`${a} rows of ${b}.`,visArray(a,b)]);
  if(/÷|shared|share|packed/.test(t)&&b<=10&&a<=60)opts.push(['groups',`Make ${b} equal groups.`,visArray(b,Math.max(1,Math.floor(a/b)))]);
  const fm=t.match(/(\d+)\/(\d+)/);if(fm&&+fm[2]<=12)opts.push(['strip',`The whole is cut into ${fm[2]} equal parts.`,visStrip(+fm[2],+fm[1])]);
  if(/₹|rupee|cost|price/.test(t)&&a<=100)opts.push(['story',`Think of ₹${a} as coins on a table.`,vbN(Math.min(a,999))]);
  if(!opts.length&&a&&a<=99)opts.push(['blocks',`${a} as tens and ones.`,vbN(a)]);
  if(!opts.length)return null;const i=kind?Math.max(0,opts.findIndex(o=>o[0]===kind)):((Q.rep||0)%opts.length);return {kind:opts[i][0],say:opts[i][1],vis:opts[i][2],n:opts.length}}
const vbN=n=>visBlocks(Math.floor(n/100),Math.floor(n%100/10),n%10);
