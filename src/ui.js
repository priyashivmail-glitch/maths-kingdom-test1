/* ---------- Claude capabilities (all optional; the app works without them) ---------- */
let SAMPLE=null,AIOFF=false,TTS=null,DICT=null,dictTarget=null;
const use=n=>(window.claude&&window.claude.use)?window.claude.use(n).catch(()=>null):Promise.resolve(null);
async function ai(input,opts){if(!SAMPLE||AIOFF)return null;try{const r=await SAMPLE(input,Object.assign({modelTier:'quick',cache:false},opts||{}));return r&&r.text?String(r.text).trim():null}
  catch(e){if(e&&e.code==='not_granted')AIOFF=true;return null}}
function sayable(t){return String(t).replace(/₹\s?(\d[\d,]*)/g,'$1 rupees').replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/−/g,' minus ').replace(/(\d+)\/(\d+)/g,'$1 over $2').replace(/\?/g,'?')}
function speak(t){t=sayable(tr(t));const hi=LANG==='hi';ev('read_aloud',{lang:LANG});if(TTS){TTS.speak(t,{language:hi?'hi':'en'}).catch(()=>{});return}try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=hi?'hi-IN':'en-IN';u.rate=.95;speechSynthesis.speak(u)}catch(e){}}

/* ---------- Pip, the companion pet ---------- */
const PCOL={blue:'#3d7bf5',coral:'#ff7a59',mint:'#22b892',sunny:'#f2b21b',violet:'#9466ff',rose:'#f2609c'};
const SHOP=[['color','coral','Coral coat',20],['color','mint','Mint coat',20],['color','sunny','Sunny coat',25],['color','violet','Violet coat',30],['color','rose','Rose coat',30],
 ['hat','party','Party hat',15],['hat','cap','Explorer cap',25],['hat','flower','Flower crown',30],['hat','crown','Gold crown',60],['hat','helmet','Space helmet',80],
 ['item','kite','Kite',20],['item','books','Book pile',30],['item','rangoli','Rangoli mat',40],['item','telescope','Telescope',70]];
function stage(){const n=Object.keys(S.sk).filter(id=>['mastered','secure','review'].includes(status(id))).length;return n>=10?3:n>=5?2:n>=2?1:0}
const STAGE=['Baby Pip','Little Pip','Clever Pip','Wise Pip'];
function petSVG(o={}){const c=PCOL[o.color||S.wear.color]||PCOL.blue,st=o.stage??stage(),hat=o.hat??S.wear.hat,item=o.item??S.wear.item,mood=o.mood||'happy';
  const sc=.78+st*.08;let s=`<g transform="translate(100 118) scale(${sc}) translate(-100 -118)">`;
  if(item==='rangoli')s+=`<g transform="translate(100 188)"><ellipse rx="78" ry="14" fill="#f2609c"/><ellipse rx="56" ry="9" fill="#f2b21b"/><ellipse rx="30" ry="5" fill="#22b892"/></g>`;
  s+=`<ellipse cx="100" cy="186" rx="52" ry="8" fill="#000" opacity=".12"/>`;
  s+=`<path d="M100 40 c-6-18 6-30 20-30 c-2 14-8 22-20 30z" fill="#3f9f44"/>`+(st>=2?`<path d="M100 40 c4-14-6-26-18-26 c2 12 6 20 18 26z" fill="#57b85b"/>`:'');
  s+=`<ellipse cx="100" cy="112" rx="64" ry="70" fill="${c}"/><ellipse cx="100" cy="136" rx="40" ry="38" fill="#fff" opacity=".28"/>`;
  s+=`<ellipse cx="70" cy="178" rx="16" ry="9" fill="${c}"/><ellipse cx="130" cy="178" rx="16" ry="9" fill="${c}"/>`;
  if(mood==='sleep')s+=`<path d="M70 100 q10 8 20 0 M110 100 q10 8 20 0" stroke="#1d2340" stroke-width="5" fill="none" stroke-linecap="round"/><text x="150" y="60" font-size="22" font-weight="800" fill="#1d2340">z z</text>`;
  else s+=`<circle cx="78" cy="98" r="13" fill="#fff"/><circle cx="122" cy="98" r="13" fill="#fff"/><circle cx="${mood==='think'?82:80}" cy="${mood==='think'?94:100}" r="7" fill="#1d2340"/><circle cx="${mood==='think'?126:124}" cy="${mood==='think'?94:100}" r="7" fill="#1d2340"/><circle cx="82" cy="97" r="2.4" fill="#fff"/><circle cx="126" cy="97" r="2.4" fill="#fff"/>`;
  s+=`<circle cx="62" cy="124" r="8" fill="#ff8fa3" opacity=".6"/><circle cx="138" cy="124" r="8" fill="#ff8fa3" opacity=".6"/>`;
  s+=mood==='sleep'?`<path d="M92 128 q8 5 16 0" stroke="#1d2340" stroke-width="4" fill="none" stroke-linecap="round"/>`:mood==='think'?`<circle cx="100" cy="130" r="5" fill="#1d2340"/>`:`<path d="M86 124 q14 16 28 0" stroke="#1d2340" stroke-width="5" fill="#ff7a59" stroke-linecap="round"/>`;
  const H={party:`<path d="M80 50 L100 4 L120 50z" fill="#f2609c"/><circle cx="100" cy="4" r="6" fill="#f2b21b"/><path d="M86 36 l26 0 M92 22 l14 0" stroke="#fff" stroke-width="4"/>`,
   cap:`<path d="M58 60 q42-40 84 0z" fill="#ef7d1a"/><rect x="120" y="54" width="40" height="8" rx="4" fill="#c4502a"/>`,
   flower:[0,1,2,3,4].map(i=>`<circle cx="${62+i*19}" cy="${52-(i===2?8:i%2?4:0)}" r="9" fill="${['#f2609c','#f2b21b','#fff','#9466ff','#22b892'][i]}"/>`).join(''),
   crown:`<path d="M66 58 L70 22 L86 42 L100 16 L114 42 L130 22 L134 58z" fill="#f2b21b" stroke="#b8860b" stroke-width="3"/>`,
   helmet:`<ellipse cx="100" cy="106" rx="80" ry="86" fill="#cfe8ff" opacity=".35" stroke="#9fc6ef" stroke-width="5"/>`};
  if(hat&&H[hat])s+=H[hat];
  if(item==='kite')s+=`<g transform="translate(168 30)"><path d="M0 -22 L18 0 L0 22 L-18 0z" fill="#ef7d1a"/><path d="M0 22 q-6 20 6 40 q-10 16 0 30" stroke="#1d2340" stroke-width="2" fill="none"/></g><path d="M150 120 L168 52" stroke="#1d2340" stroke-width="2"/>`;
  if(item==='books')s+=`<g transform="translate(18 150)"><rect width="42" height="11" rx="2" fill="#2f74e0"/><rect y="-11" x="4" width="36" height="11" rx="2" fill="#e0453a"/><rect y="-22" x="2" width="40" height="11" rx="2" fill="#3f9f44"/></g>`;
  if(item==='telescope')s+=`<g transform="translate(160 150) rotate(-35)"><rect x="-6" y="-8" width="44" height="16" rx="4" fill="#9466ff"/><rect x="34" y="-10" width="10" height="20" rx="3" fill="#1d2340"/></g><path d="M164 160 l-8 26 M164 160 l8 26" stroke="#1d2340" stroke-width="3"/>`;
  return `<svg viewBox="0 0 200 200" class="pet" role="img" aria-label="${esc(STAGE[st])}">${s}</g></svg>`}

/* ---------- small UI helpers ---------- */
const $=s=>document.querySelector(s);
let VIEW='map',Q=null,PARENT_OK=false,toastT=null,MODE='p';
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,2800)}
const pct=x=>Math.round(x*100)+'%';
const secs=ms=>Math.round(ms/1000)+' s';
function chip(st){return `<span class="chip ${st}">${STLAB[st]}</span>`}
function boardLabel(){const p=S.profile;if(p.board==='CBSE')return p.cls<=2?'CBSE · NCERT Joyful Mathematics':'CBSE · NCERT Maths Mela';if(p.board==='ICSE')return 'ICSE (CISCE) syllabus';return p.board+' State Board'}
function setHash(v){if(location.hash!=='#'+v)history.replaceState(null,'','#'+v)}

/* ---------- views ---------- */
function vOnboard(){const p={};OCLS=3;return `<section class="onb">
 <div class="onb-art">${petSVG({stage:1,color:'blue',hat:'party'})}<h1>Welcome to Maths Kingdom</h1><p>Practise your school's maths through quests, with Pip as your helper.</p></div>
 <form id="onbf" class="card onb-form">
  <h2>Add a child</h2><p class="mut">Only a nickname, class and board are stored. No ads, no chat with strangers.${STAFF_SCREENS?' Tutors see the nickname only.':''}</p>
  <label>Child's nickname<input id="o_name" maxlength="16" value="${esc(p.name||'Aarav')}" autocomplete="off"></label>
  <div class="lab">Class</div><div class="seg" id="o_cls">${[1,2,3,4,5].map(c=>`<button type="button" data-act="ocls" data-arg="${c}" class="${(p.cls||3)===c?'on':''}">Class ${c}</button>`).join('')}</div>
  <label>Board<select id="o_board">${BOARDS.map(b=>`<option ${p.board===b?'selected':''}>${b}</option>`).join('')}</select></label>
  <label class="row"><input type="checkbox" id="o_oly" checked> Turn on Olympiad practice (IMO style)</label>
  <div class="lab">Pick Pip's colour</div><div class="seg">${['blue','coral','mint'].map(c=>`<button type="button" data-act="ocol" data-arg="${c}" class="sw ${ONBCOL===c?'on':''}" style="--sw:${PCOL[c]}" aria-label="${c}"></button>`).join('')}</div>
  <button class="big" type="submit">Start the adventure</button>${F.kids.length?`<button type="button" class="ghost" data-act="go" data-arg="family">Cancel</button>`:''}
 </form></section>`}

function hero(){const r=recommend();const w=weekQuests(),rw=S.set.reward;const sk=streak();const mast=Object.keys(S.badges).length;
  return `<section class="hero"><div class="hero-pet">${petSVG()}<div class="bubble">${S.at.length?`Ready for today's quest, ${esc(S.profile.name)}?`:`Hi ${esc(S.profile.name)}! I'm Pip. Let's explore the kingdom together.`}</div></div>
  <div class="hero-txt"><p class="mut">${esc(boardLabel())} · Class ${S.profile.cls}</p><h1>Today's quest: ${esc(r.s.n)}</h1><p>${esc(r.why)} · ${esc(LANDS[r.s.st].n)}</p>
  <div class="btns"><button class="big" data-act="play" data-arg="${r.s.id}">Play quest</button>${status(r.s.id)==='new'?`<button class="ghost" data-act="learn" data-arg="${r.s.id}">Learn it first</button>`:''}${!S.diag?`<button class="ghost" data-act="diag">Quick placement game</button>`:''}</div>
  <div class="goals"><div class="goal"><b>${Math.min(w,4)} of 4</b><span>quests this week</span><div class="bar"><i style="width:${Math.min(100,w/4*100)}%"></i></div></div>
  <div class="goal"><b>${sk.n}</b><span>week streak</span></div><div class="goal"><b>${sk.shields}</b><span>streak shields</span></div><div class="goal"><b>${mast}</b><span>skills mastered</span></div></div>
  ${rw?`<div class="reward"><b>Family reward:</b> ${esc(rw.text)} <span class="mut">(master ${rw.n} skill${rw.n>1?'s':''}: ${Math.min(mast-(rw.base||0),rw.n)} done)</span></div>`:''}</div></section>`}

function vMap(){const cls=S.profile.cls,list=classSkills(cls);const lands={};for(const s of list)(lands[s.st]=lands[s.st]||[]).push(s);
  const prev=SK.filter(s=>s.cls===cls-1);const ch=S.set.chapter||[];
  const ap=S.set.autopilot&&!ch.length?apNow():null;
  return hero()+(ch.length?`<div class="strip">This week at school: ${ch.map(c=>`<b>${esc(c)}</b>`).join(', ')}. Pip will mix these in first.</div>`:ap&&ap.ch?`<div class="strip">This week at school: <b>${esc(ap.ch.title)}</b> (${esc(ap.book)}, chapter ${ap.ch.no} of ${ap.total}). Pip will mix it in first.</div>`:'')+
  `<div class="modes"><button class="mode ${MODE==='l'?'on':''}" data-act="pickmode" data-arg="l"><b>Learn</b><span>See it step by step</span></button><button class="mode ${MODE==='p'?'on':''}" data-act="pickmode" data-arg="p"><b>Practise</b><span>Quests at your level</span></button><button class="mode ${MODE==='c'?'on':''}" data-act="pickmode" data-arg="c"><b>Challenge</b><span>Beat the clock on skills you have mastered</span></button></div><p class="mut small" id="modehint">${MODE==='p'?'Tap a village to play a quest.':MODE==='l'?'Tap a village to watch a worked example first.':'Challenge opens on villages that are mastered or almost mastered.'}</p>`+
  `<h2 class="sec">The kingdom map</h2><div class="lands">${Object.entries(lands).map(([k,arr])=>{const done=arr.filter(s=>['mastered','review','secure'].includes(status(s.id))).length;
   return `<article class="land" style="--lc:${LANDS[k].c}"><header><h3>${LANDS[k].n}</h3><span>${done} of ${arr.length} lit up</span></header>
   <div class="villages">${arr.map(s=>{const st=status(s.id);return `<button class="vil ${st}" data-act="vil" data-arg="${s.id}" ${MODE==='c'&&!['mastered','secure','review'].includes(st)?'disabled':''}><span class="dot"></span><span class="vn">${esc(s.n)}${s.cls>cls?' <em>stretch</em>':''}${inChapter(s)?' <em>school</em>':''}</span><small>${STLAB[st]}</small></button>`}).join('')}</div></article>`}).join('')}</div>`+
  (prev.length?`<details class="card prev"><summary>Warm-up lands from Class ${cls-1}</summary><div class="villages">${prev.map(s=>`<button class="vil ${status(s.id)}" data-act="play" data-arg="${s.id}"><span class="dot"></span><span class="vn">${esc(s.n)}</span><small>${STLAB[status(s.id)]}</small></button>`).join('')}</div></details>`:'')}

function vOly(){if(!S.set.olymp)return `<section class="card center"><h1>Olympiad Arena</h1><p>Olympiad practice is turned off. A grown-up can turn it on in the Grown-ups page.</p></section>`;
  const st=olyStats();const unlocked=Object.keys(S.olyDone).length>=2;const marks=S.profile.cls>=5?'50 questions, 60 marks':'35 questions, 40 marks';
  return `<section class="oly-hero"><div><h1>Olympiad Arena</h1><p>IMO-style practice for Class ${S.profile.cls}. The real SOF IMO paper for this class has ${marks} in 1 hour. Practice here is untimed; speed comes after understanding.</p></div></section>
  <div class="grid2">${Object.entries(OSEC).map(([k,n])=>{const x=st[k];return `<article class="card sec-card"><h3>${n}</h3><p class="mut">${x.n?`${x.c} of ${x.n} right`:'Not tried yet'}</p><div class="bar"><i style="width:${x.n?x.c/x.n*100:0}%"></i></div><button data-act="olysec" data-arg="${k}">Practise 6 questions</button></article>`}).join('')}</div>
  <article class="card mock ${unlocked?'':'locked'}"><h3>Mock test: 12 questions, 15 minutes</h3><p>${unlocked?'Timed like the real exam, with a section-wise score at the end.':'Unlocks after you practise any two sections.'}</p><button class="big" data-act="mock" ${unlocked?'':'disabled'}>Start mock test</button>
  ${S.mocks.length?`<h4>Past mock tests</h4><ul class="plain">${S.mocks.slice(-5).reverse().map(m=>`<li>${new Date(m.t).toLocaleDateString('en-IN',{day:'numeric',month:'short'})}: <b>${m.score} of ${m.total}</b> in ${Math.round(m.ms/60000)} min</li>`).join('')}</ul>`:''}</article>`}

function vHome(){const left=S.stars-S.spent;const rw=S.set.reward;const mast=Object.keys(S.badges).length;
  return `<section class="home"><div class="home-pet">${petSVG()}<h1>${STAGE[stage()]}</h1><p>Pip grows as you master skills, not by playing longer.</p></div>
  <div class="home-side"><div class="stars-big"><b>${left}</b> stars to spend</div>
  <div class="shop">${SHOP.map(([type,id,name,cost])=>{const own=S.owned.includes(id),on=S.wear[type]===id;return `<button class="item ${on?'on':''}" data-act="${own?'wear':'buy'}" data-arg="${type}:${id}" ${!own&&left<cost?'disabled':''}>
   <span class="ico">${type==='color'?`<i class="sw" style="--sw:${PCOL[id]}"></i>`:petSVG({stage:1,color:S.wear.color,hat:type==='hat'?id:'',item:type==='item'?id:''})}</span><span>${name}</span><small>${on?'Wearing':own?'Tap to use':cost+' stars'}</small></button>`}).join('')}
   ${S.wear.hat||S.wear.item?`<button class="item" data-act="unwear"><span class="ico"></span><span>Take off extras</span><small>Free</small></button>`:''}</div>
  <p class="mut small">Stars come from correct answers, with a bonus for solving without hints. Nothing here costs real money.</p>
  ${rw?`<div class="reward"><b>Family reward:</b> ${esc(rw.text)}<div class="bar"><i style="width:${Math.min(100,(mast-(rw.base||0))/rw.n*100)}%"></i></div></div>`:''}</div></section>`}

const MEDALS={bounce:['Bounce back','Got it right after a mistake'],hint:['Hint hero','Used hints well and solved it'],steady:['Steady thinker','5 right in a row in one quest'],explain:['Great explainer','Taught Pip how you solved it'],curious:['Curious mind','Asked Pip a question'],boss:['Gate opener','Solved a puzzle gate']};
function vTrophy(){const list=classSkills();return `<h1 class="sec">Trophy wall</h1><h2 class="sec">Mastery badges</h2><p class="mut">A badge means the skill was solved well on two different days, so it really sticks.</p>
  <div class="badges">${list.map(s=>{const got=S.badges[s.id];return `<div class="badge ${got?'got':''}" style="--lc:${LANDS[s.st].c}"><span class="medal">${got?'★':''}</span><b>${esc(s.n)}</b><small>${got?'Mastered':STLAB[status(s.id)]}</small></div>`}).join('')}</div>
  <h2 class="sec">Effort medals</h2><div class="badges">${Object.entries(MEDALS).map(([k,[n,d]])=>`<div class="badge ${S.medals[k]?'got':''}" style="--lc:#ef7d1a"><span class="medal">${S.medals[k]||''}</span><b>${n}</b><small>${d}</small></div>`).join('')}</div>`}

/* ---------- quest player: Learn, Practise, Challenge, placement, mental maths, Olympiad and exam mocks ---------- */
let SLEEPWHY='cap';
const QNOHINT=['mock','diag','x','c'];
function startQuest(mode,arg){const why=blocked(mode);if(why){SLEEPWHY=why;render('sleep');return}
  const cls=S.profile.cls;Q={mode,focus:arg,i:0,res:[],stars:0,t0:Date.now(),newBadges:[],streak:0,boss:null,lang:null,rep:0};
  if(mode==='p'){Q.n=cls<=2?7:9}
  else if(mode==='l'){Q.n=5}
  else if(mode==='c'){Q.n=8;Q.deadline=Date.now()+4*60000}
  else if(mode==='v'){Q.n=6}
  else if(mode==='diag'){Q.n=cls<=1?12:16;Q.est={};Q.tried=[]}
  else if(mode==='o'){Q.n=6;Q.sec=arg}
  else if(mode==='mock'){Q.n=12;Q.secs=shuf(['lr','lr','lr','mr','mr','mr','em','em','em','ach','ach','ach']);Q.deadline=Date.now()+15*60000;Q.exam='imo'}
  else if(mode==='x'){const ex=EXAMS[arg]||EXAMS.imo;Q.exam=arg;Q.n=12;const tot=Object.values(ex.mix).reduce((a,b)=>a+b,0);let l=[];for(const[k,v]of Object.entries(ex.mix))for(let i=0;i<Math.round(v/tot*12);i++)l.push(k);while(l.length<12)l.push('mr');Q.secs=shuf(l.slice(0,12));Q.deadline=Date.now()+15*60000}
  ev('quest_start',{mode,arg:arg||''});nextQ()}
function nextQ(){if(Q.i>=Q.n){finishQuest();return}
  if(!['mock','x'].includes(Q.mode)&&Q.i>0&&minutesToday()>=capToday()){finishQuest(true);return}
  let p,note='';const cls=S.profile.cls;
  if(Q.mode==='p'){let id=Q.focus;const last2=Q.res.slice(-2);
    if(last2.length===2&&last2.every(r=>!r.ok&&r.s===Q.focus)){// root-cause walk-back after two misses
      const pre=rootWalk(Q.focus).map(x=>SKM[x]).filter(Boolean).sort((a,b)=>(S.sk[a.id]||{p:.15}).p-(S.sk[b.id]||{p:.15}).p)[0];
      if(pre&&(S.sk[pre.id]||{p:.15}).p<.85){id=pre.id;note=`Pip is warming up with a helper skill first: ${pre.n}.`;ev('walkback',{from:Q.focus,to:pre.id})}}
    else if(Q.i%4===3){const rv=classSkills().filter(s=>s.id!==Q.focus&&['mastered','review','secure'].includes(status(s.id)));if(rv.length){id=pick(rv).id;note='Quick review from another land.'}}
    const boss=Q.i===Q.n-1;p=Q.i===0&&firstDue(id)?gen(id,1,true):gen(id,boss?3:pickDiff(id));if(boss){p.boss=true;note='Puzzle gate! The last one is a little harder.'}}
  else if(Q.mode==='l'){if(Q.i===0){p=gen(Q.focus,1);p.worked=true;p.steps=p.hints.concat([p.why]);Q.ws=1;note='Worked example: watch each step, then it is your turn.'}
    else{p=gen(Q.focus,Q.i<3?1:2);note=Q.i<3?'Guided: the first hint is already showing.':'Now try one on your own.'}}
  else if(Q.mode==='c'){p=gen(Q.focus,3);note='Challenge: no hints, beat the clock. Speed only counts once a skill is mastered.'}
  else if(Q.mode==='v'){p=genVM(Q.focus);if(Q.i===0)note='Trick: '+VMM[Q.focus].trick}
  else if(Q.mode==='diag'){const s=diagNext();Q.tried.push(s.id);p=gen(s.id,2);note='Placement game: there are no wrong answers here, just do your best.'}
  else if(Q.mode==='o')p=olymp(Q.sec,cls);
  else p=olymp(Q.secs[Q.i],cls);
  while(p.once&&Q.seenOnce)p=gen(p.skill,p.d);if(p.once)Q.seenOnce=true;// a fixed question shows at most once in a quest
  Q.p=p;Q.note=note;Q.sel='';Q.input='';Q.tries=0;Q.h=0;Q.ch=0;Q.first=0;Q.shown=performance.now();Q.idle=0;Q.hidAt=0;Q.chat=[];Q.done=false;Q.fb='';Q.say='';Q.showRep=false;Q.sim=null;Q.steps=[];Q.lastStep=0;Q.ink=0;
  Q.col=p.kind==='num'&&/^\d{2,4} [+−] \d{2,4} = \?$/.test(p.text)&&cls>=2;Q.colOn=false;
  if(Q.mode==='l'&&Q.i>0&&Q.i<3){Q.h=1;Q.say=p.hints[0]}
  ev('shown',{s:p.skill||p.sec,d:p.d||1,exp:p.exp});
  S.live={t:Date.now(),s:skillName(p.skill)||OSEC[p.sec]||'Olympiad'};render('quest')}
function qTimeLeft(){return Q&&Q.deadline?Math.max(0,Q.deadline-Date.now()):0}
function qLabel(p){return ['o','mock','x'].includes(Q.mode)?OSEC[p.sec]:skillName(p.skill)}
function colView(p){const m=/^(\d+) ([+−]) (\d+)/.exec(p.text);const a=m[1],b=m[3],w=Math.max(a.length,b.length)+1;const cell=s=>s.padStart(w,' ').split('').map(c=>`<span>${c===' '?'':esc(c)}</span>`).join('');
  const ans=Q.input.padStart(w,' ');return `<div class="colgrid" style="--w:${w}"><div>${cell(a)}</div><div class="op"><b>${m[2]}</b>${cell(b)}</div><div class="ans">${ans.split('').map((c,i)=>`<span class="${c===' '&&i===w-1-Q.input.length?'cur':''}">${c===' '?'':esc(c)}</span>`).join('')}</div></div><p class="mut small">Column mode: type the ones digit first, then tens, then hundreds.</p>`}
function vWorked(){const p=Q.p;return `<section class="quest" style="--lc:${SKM[p.skill]?LANDS[SKM[p.skill].st].c:'#2f5bd3'}"><div class="qtop"><button class="ghost sm" data-act="quit">Leave</button><div class="dots">${Array.from({length:Q.n},(_,i)=>`<i class="${i===0?'cur':''}"></i>`).join('')}</div><button class="ghost sm" data-act="qlang">${LANG==='hi'?'English':'हिंदी'}</button><button class="ghost sm" data-act="read">Read aloud</button></div>
  <div class="qwrap"><article class="qcard"><p class="qlabel">${esc(skillName(p.skill))} · Learn</p><p class="note">${esc(Q.note)}</p><h2 class="qtext">${esc(p.text)}</h2>${p.vis?`<div class="qvis">${p.vis}</div>`:''}
   <ol class="wsteps">${p.steps.slice(0,Q.ws).map((x,i)=>`<li class="${i===p.steps.length-1?'final':''}">${esc(x)}</li>`).join('')}</ol>
   <div class="qact">${Q.ws<p.steps.length?`<button class="big" data-act="wstep">Next step</button>`:`<button class="big" data-act="wdone">I understand, my turn</button>`}<button class="ghost" data-act="wrep">Show me another way</button></div>
   ${Q.showRep&&Q.repv?`<div class="altrep"><p>${esc(Q.repv.say)}</p>${Q.repv.vis}</div>`:''}</article>
  <aside class="pipside"><div class="pipsm">${petSVG()}</div><div id="pipsay" class="say">${esc(tr('Watch each step. Then it is your turn.'))}</div></aside></div></section>`}
function vQuest(){const p=Q.p;if(p.worked)return vWorked();const lc=SKM[p.skill]?LANDS[SKM[p.skill].st].c:'#2f5bd3';const label=qLabel(p);
  const dots=Array.from({length:Q.n},(_,i)=>`<i class="${i<Q.res.length?(Q.res[i].ok?'ok':'no'):i===Q.i?'cur':''}"></i>`).join('');
  const ans=p.kind==='mc'?`<div class="choices">${p.choices.map(c=>`<button class="choice ${Q.sel===c?'on':''}" data-act="sel" data-arg="${esc(c)}" ${Q.done?'disabled':''}>${esc(c)}</button>`).join('')}</div>`
   :`<div class="numin">${Q.colOn?colView(p):`<output id="numout" class="${Q.input?'':'ph'}">${Q.input?esc(Q.input):'Your answer'}</output>`}<div class="pad">${['1','2','3','4','5','6','7','8','9','/','0','.','⌫'].map(k=>`<button data-act="key" data-arg="${k}" ${Q.done?'disabled':''} aria-label="${k==='⌫'?'delete':k}">${k}</button>`).join('')}</div></div>`;
  const canHint=!QNOHINT.includes(Q.mode);const maxH=4;
  return `<section class="quest" style="--lc:${lc}"><div class="qtop"><button class="ghost sm" data-act="quit">Leave</button><div class="dots">${dots}</div>${Q.deadline?`<b id="clock" class="clock"></b>`:''}<button class="ghost sm" data-act="qlang" title="Mother tongue">${LANG==='hi'?'English':'हिंदी'}</button><button class="ghost sm" data-act="read" aria-label="Read aloud">Read aloud</button></div>
  <div class="qwrap"><article class="qcard ${p.boss?'boss':''}"><p class="qlabel">${esc(label||'')}${p.boss?' · Puzzle gate':''}${Q.mode==='c'?' · Challenge':Q.mode==='l'?' · Learn':Q.mode==='x'?' · '+esc(EXAMS[Q.exam].n)+' style':''}</p>${Q.note?`<p class="note">${esc(Q.note)}</p>`:''}<h2 class="qtext">${esc(p.text)}</h2>${p.vis?`<div class="qvis">${p.vis}</div>`:''}
   ${Q.showRep&&Q.repv?`<div class="altrep"><p>${esc(Q.repv.say)}</p>${Q.repv.vis}</div>`:''}
   ${Q.sim?`<div class="simex"><p class="lab">Worked example on a similar problem</p><p><b>${esc(Q.sim.text)}</b></p><p>${esc(Q.sim.why)}</p><p class="mut">Your turn: do the last step.</p></div>`:''}
   ${ans}
   <div class="qact">${Q.done?`<button class="big" data-act="next">${Q.i+1>=Q.n?'Finish':'Next'}</button>`:`<button class="big" data-act="check" ${(p.kind==='mc'?Q.sel:Q.input)?'':'disabled'}>Check</button>`}
   ${canHint&&!Q.done?`<button class="ghost" data-act="hint" ${Q.h>=maxH?'disabled':''}>${Q.h>=maxH?'No more hints':`Hint ${Q.h+1} of ${maxH}`}</button><button class="ghost" data-act="rep">Another way</button><button class="ghost" data-act="askpip">Ask Pip</button>`:''}
   ${Q.col&&!Q.done?`<button class="ghost sm" data-act="colmode">${Q.colOn?'Normal answer box':'Column mode'}</button>`:''}<button class="ghost sm" data-act="padtog">Working space</button><button class="ghost sm" data-act="reportq">Report a problem</button></div>
   <div id="padbox" class="padbox" ${Q.padOn?'':'hidden'}><canvas id="pad" width="520" height="220" aria-label="Working space for rough work"></canvas><div class="btns"><button class="ghost sm" data-act="padclr">Clear</button><span class="mut small">Rough work stays on this device and is not sent anywhere.</span></div></div></article>
  <aside class="pipside"><div class="pipsm">${petSVG({mood:Q.fb==='no'?'think':'happy'})}</div><div id="pipsay" class="say ${Q.fb}" aria-live="polite">${Q.say?esc(tr(Q.say)):(['mock','x'].includes(Q.mode)?'You can do this. Skip none, check each one.':Q.mode==='c'?'Fast and careful. You have mastered this!':'Take your time. There is no clock here.')}</div></aside></div>
  <div id="drawer" class="drawer" hidden><header><b>Ask Pip</b><span class="mut small" id="aimode">${SAMPLE&&!AIOFF?'Pip uses Claude to give hints':'Pip is using built-in hints'}</span><button class="ghost sm" data-act="closepip">Close</button></header>
   <div id="chat" class="chat"></div><div class="quick">${["I don't get it",'Why?','Show me another way'].map(x=>`<button class="ghost sm" data-act="quick" data-arg="${x}">${x}</button>`).join('')}</div>
   <form id="chatf" class="chatf"><input id="chatin" maxlength="200" placeholder="Ask about this problem" autocomplete="off"><button type="button" class="ghost sm mic" data-act="mic" data-arg="chatin" hidden>Speak</button><button class="sm">Send</button></form></div></section>`}
function pipSay(t,cls){Q.say=t;Q.fb=cls||'';const el=$('#pipsay');if(el){el.textContent=tr(t);el.className='say '+(cls||'')}}
function markAction(){if(!Q.first){Q.first=performance.now()-Q.shown;ev('first_action',{ms:Math.round(Q.first)})}}
function check(){const p=Q.p;const given=p.kind==='mc'?Q.sel:Q.input;if(!given)return;markAction();const ok=same(given,p.ans);
  const ms=performance.now()-Q.shown;Q.tries++;ev('answer',{ok:ok?1:0,try:Q.tries,ms:Math.round(ms),a:String(given).slice(0,12)});
  if(Q.tries===1){const r=record(p,{ok,ms,f:Q.first,ch:Q.ch,h:Q.h,ans:given,idle:Q.idle,mode:Q.mode==='diag'?'d':Q.mode});Q.rec=r.a;if(LANG==='hi')r.a.lg='hi';if(Q.steps.length)r.a.st=Q.steps.slice(0,6);if(Q.ink)r.a.ink=Q.ink;if(Q.colOn)r.a.col=1;if(r.badge)Q.newBadges.push(r.badge);
    if(Q.mode==='diag'){diagUpdate(p.skill,ok)}
    Q.res.push({ok,s:p.skill,ms,sec:p.sec})}
  if(ok&&p.once)S.once[p.once]=Date.now();
  if(ok){let st=Q.tries>1?1:Q.h?2:3;if(Q.mode==='c')st*=2;const bonus=p.boss?5:0;if(!['mock','x'].includes(Q.mode)){S.stars+=st+bonus;Q.stars+=st+bonus}
    if(Q.tries>1){S.medals.bounce=(S.medals.bounce||0)+1;Q.rec.r=1}if(Q.h>=2&&Q.tries===1)S.medals.hint=(S.medals.hint||0)+1;if(p.boss)S.medals.boss=(S.medals.boss||0)+1;
    Q.streak=Q.tries===1?Q.streak+1:0;if(Q.streak===5)S.medals.steady=(S.medals.steady||0)+1;
    Q.done=true;save();render('quest');pipSay(['mock','x'].includes(Q.mode)?'Saved. On to the next one.':pick(['Yes!','Brilliant!','You got it!','Super!'])+(Q.mode==='diag'?' ':` +${st+bonus} stars. `)+(p.why||''),'ok');return}
  Q.streak=0;save();
  if(['mock','x','diag','c'].includes(Q.mode)){Q.done=true;render('quest');pipSay(['mock','x'].includes(Q.mode)?'Saved. On to the next one.':Q.mode==='c'?`Good try. Here is how it works: ${p.why}`:'Thanks! On to the next one.','');return}
  const tag=misOf(p,given);if(Q.tries===1){Q.sel='';Q.input='';render('quest');pipSay((tag?MIS[tag].nudge:'Not quite. Have another look.')+' Try once more!','no');return}
  Q.done=true;render('quest');pipSay(`Good try. Here is how it works: ${p.why}`,'no')}
// hint ladder: 1 nudge, 2 a picture, 3 a worked step, 4 a full worked example on a similar problem (the child still does the last step)
function hint(){if(Q.h>=4||QNOHINT.includes(Q.mode))return;markAction();Q.h++;const p=Q.p;let t='';ev('hint',{rung:Q.h});
  if(Q.h===1)t=p.hints[0];
  else if(Q.h===2){Q.repv=altRep(p);Q.showRep=!!Q.repv;t=(p.hints[1]||p.hints[0])}
  else if(Q.h===3)t=p.hints[2]||p.hints[1];
  else{const sim=SKM[p.skill]?gen(p.skill,p.d||1):VMM[p.skill]?genVM(p.skill):null;if(sim&&sim.text!==p.text){Q.sim=sim;t='Here is a worked example on a similar problem. Now you do the last step for yours.'}else t=p.hints[2]||p.hints[0]}
  Q.chatLog=1;logT('pip',`(hint ${Q.h}) ${t}`,false);render('quest');pipSay(t,'')}
function showRep(){const p=Q.p;Q.rep=(Q.rep||0)+(Q.showRep?1:0);Q.repv=altRep(p);if(!Q.repv){pipSay('Try drawing it in the working space: make groups or a number line.','');return}Q.showRep=true;ev('represent',{kind:Q.repv.kind});logT('pip','(another way) '+Q.repv.say,false);if(Q.p.worked){render('quest');return}render('quest');pipSay(Q.repv.say,'')}
function logT(who,x,isAI){if(who==='kid')x=hidePrivate(x);S.tutor.push({t:Date.now(),q:(Q&&Q.p?Q.p.text:'').slice(0,90),who,x:String(x).slice(0,400),ai:!!isAI})}
// off=true marks a blocked message (and Pip's reply to it): the child sees it, the AI never does
function addChat(who,x,off){Q.chat.push({who,x,off:!!off});const c=$('#chat');if(!c)return;const d=document.createElement('div');d.className='msg '+who;d.textContent=who==='pip'?tr(x):x;c.appendChild(d);c.scrollTop=c.scrollHeight}
function leaks(text,ans){const a=String(ans).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return new RegExp('(^|[^0-9./:])'+a+'($|[^0-9/:])','i').test(text.replace(/,/g,''))}
function ruleReply(msg){const p=Q.p,m=msg.toLowerCase();
  if(!/[0-9]|math|add|plus|minus|take away|times|multipl|divid|share|fraction|half|quarter|clock|time|rupee|₹|shape|angle|carry|borrow|tens|ones|hundred|pattern|answer|number|sum|count|why|how do|how to|help|don'?t get|dont get|stuck|hint|another way|explain|understand|confus|not sure|what does|what is (this|that|the)|समझ|क्यों|मदद|कैसे|उत्तर|जवाब|संकेत|जोड़|घटा|गुणा|भाग/.test(m))return "Let's keep our minds on this problem! What do you notice in the question?";
  if(/another way|different|दूसरा/.test(m)){const r=altRep(p);if(r){Q.repv=r;Q.showRep=true;setTimeout(()=>{if(VIEW==='quest'&&!Q.done){const say=Q.say;render('quest');pipSay(say,'')}},50);return r.say}return p.hints[2]||p.hints[0]}
  if(/answer|उत्तर|जवाब/.test(m)&&!/how|कैसे/.test(m)){const h=p.hints[Math.min(Q.h,2)];return "I can't tell you the answer, but here is a clue: "+h}
  if(/why|क्यों/.test(m))return 'Good question! '+(p.hints[Math.min(Q.h,2)]);
  const h=p.hints[Math.min(Q.h,2)];if(Q.h<3){Q.h++;}return h}
// earlier chat that may go to the AI: no blocked messages, and nothing that adds up to a private detail (a phone number typed in two halves)
function chatForAI(){const l=Q.chat.filter(c=>!c.off&&c.x!=='Thinking…').slice(-7);if(privateIn(l.filter(c=>c.who==='kid').map(c=>c.x).join(' ')))return '';
  return l.slice(0,-1).map(c=>(c.who==='kid'?'Child: ':'Pip: ')+c.x).join('\n')}
async function askPip(msg){msg=msg.trim().slice(0,200);if(!msg)return;markAction();const safe=safeIn(msg,'quest');addChat('kid',msg,safe);logT('kid',msg);S.medals.curious=(S.medals.curious||0)+1;ev('ask',{len:msg.length});
  if(safe){addChat('pip',safe,true);logT('pip',safe,false);save();return}
  if(pipTurnsLeft()<=0){addChat('pip',PLAN_MSG);save();return}usePipTurn();
  const p=Q.p,cls=S.profile.cls;let reply=null,usedAI=false;
  if(SAMPLE&&!AIOFF){addChat('pip','Thinking…');const thinking=$('#chat').lastChild;
    const sys=`You are Pip, a kind maths buddy in a learning app for a Class ${cls} child in India. Rules: Reply with ONE short guiding question or nudge (${cls<=2?'one sentence, simple words':'at most two short sentences'}). ${LANG==='hi'?'Reply in simple Hindi written in Devanagari script. ':''}Never say the final answer or any number equal to it, even if asked. Only talk about this maths problem; if the child asks about anything else, gently bring them back. Never ask for their name, school, address, photos or any personal details. Be warm and encouraging. Plain text only.
Problem: ${p.text}
Correct answer (secret, never reveal): ${p.ans}
Worked solution (for you only): ${p.why}
Hints already shown: ${Q.h}
Child's current answer: ${Q.sel||Q.input||'none'}`;
    const hist=chatForAI();
    const conv=sys+(hist?'\n\nConversation so far:\n'+hist:'')+'\n\nChild says: '+msg+'\nReply as Pip:';
    reply=await ai(conv);thinking.remove();Q.chat.pop();
    if(reply){usedAI=true;const bad=leaks(reply,p.ans)||reply.length>320||!checkMath(reply).ok||!safeOut(reply);if(bad){aiStat(false);reply=ruleReply(msg);usedAI=false}else aiStat(true)}}
  if(!reply)reply=ruleReply(msg);const am=$('#aimode');if(am)am.textContent=usedAI?'Pip uses Claude to give hints':'Pip is using built-in hints';
  addChat('pip',reply);logT('pip',reply,usedAI);save()}
function finishQuest(sleepy){const n=Q.res.length,c=Q.res.filter(r=>r.ok).length;let extra='';
  if(['p','diag','l','c','v'].includes(Q.mode)){const wk=weekNo();S.weeks[wk]=S.weeks[wk]||{q:0};S.weeks[wk].q++;countQuest();if(S.weeks[wk].q===WEEK_GOAL){S.shields++;S.stars+=10;extra='Weekly target reached! +1 streak shield and 10 bonus stars.'}}
  if(Q.mode==='diag'){S.diag=true;Q.placed=diagFinish()}if(Q.mode==='o')S.olyDone[Q.sec]=1;
  if(Q.mode==='v'){S.games[Q.focus]=Math.max(S.games[Q.focus]||0,c)}
  if(Q.mode==='mock'||Q.mode==='x'){const secs={};Q.res.forEach(r=>{secs[r.sec]=secs[r.sec]||[0,0];secs[r.sec][1]++;secs[r.sec][0]+=r.ok?1:0});S.mocks.push({t:Date.now(),score:c,total:n,ms:Date.now()-Q.t0,secs,exam:Q.exam||'imo'})}
  ev('quest_end',{mode:Q.mode,n,c});S.live=null;Q.summary={n,c,extra,sleepy};save();flushEv();render('summary')}
function vSummary(){const s=Q.summary;const bossQ=Q.mode==='p'&&Q.p&&Q.p.boss?Q.p:null;Q.bossQ=bossQ;const pl=Q.placed;
  return `<section class="summary card center">${petSVG({mood:s.sleepy?'sleep':'happy'})}<h1>${s.sleepy?'Pip is getting sleepy':Q.mode==='diag'?'Pip found your starting point!':'Quest complete!'}</h1>
  <div class="tiles"><div><b>${s.c} of ${s.n}</b><span>right</span></div>${!['mock','x'].includes(Q.mode)?`<div><b>+${Q.stars}</b><span>stars</span></div>`:''}<div><b>${Math.max(1,Math.round((Date.now()-Q.t0)/60000))} min</b><span>played</span></div></div>
  ${pl?`<p>Pip checked ${pl.total} skills. ${pl.known} look already known.</p><p class="strip">Your first quest: <b>${esc(skillName(pl.start))}</b></p>`:''}
  ${['mock','x'].includes(Q.mode)?`<div class="secbars">${Object.entries(S.mocks[S.mocks.length-1].secs).map(([k,v])=>`<div class="srow"><span>${OSEC[k]}</span><div class="bar"><i style="width:${v[0]/v[1]*100}%"></i></div><b>${v[0]} of ${v[1]}</b></div>`).join('')}</div>`:''}
  ${Q.mode==='l'?`<p>Ready to practise ${esc(skillName(Q.focus))} on your own?</p>`:''}
  ${s.extra?`<p class="strip">${esc(s.extra)}</p>`:''}${Q.newBadges.map(b=>`<p class="strip">New mastery badge: <b>${esc(skillName(b))}</b></p>`).join('')}
  ${s.sleepy?`<p>You played your time for today. Come back tomorrow for more quests!</p>`:''}
  ${bossQ&&!s.sleepy?`<div class="teach"><h3>Teach Pip!</h3><p>How did you solve the puzzle gate? Explain it in your own words.</p><p class="mut">${esc(bossQ.text)}</p><textarea id="explain" rows="3" maxlength="400" placeholder="First I…"></textarea><div class="btns"><button type="button" class="ghost mic" data-act="mic" data-arg="explain" hidden>Speak</button><button data-act="explain">Teach Pip</button></div><p id="explainfb" class="say" aria-live="polite"></p></div>`:''}
  <div class="btns">${s.sleepy?'':Q.mode==='l'?`<button class="big" data-act="play" data-arg="${Q.focus}">Practise it</button>`:`<button class="big" data-act="again">Play another quest</button>`}<button class="ghost" data-act="go" data-arg="map">Back to the map</button></div></section>`}
async function explainBack(){const t=$('#explain').value.trim();const fb=$('#explainfb');if(t.split(/\s+/).length<3){fb.textContent=tr('Tell Pip a little more. What did you do first?');return}
  const p=Q.bossQ;fb.textContent=tr('Pip is listening…');let res=null;const sf=safeIn(t,'explain');if(sf){fb.textContent=tr(sf);return}
  if(SAMPLE&&!AIOFF){try{res=await SAMPLE.json(`A Class ${S.profile.cls} child in India explains how they solved a maths problem. Judge understanding kindly. Reply as JSON {"score":0|1|2,"praise":"one short encouraging sentence","next":"one short follow-up question that deepens understanding, without giving the answer"}${LANG==='hi'?' with praise and next in simple Hindi (Devanagari)':''}. Score 2 = explains the key step correctly, 1 = partly, 0 = not yet. Problem: ${p.text}. Correct method: ${p.why}. Child wrote: """${t.slice(0,400)}"""`,{modelTier:'quick',cache:false})}catch(e){if(e&&e.code==='not_granted')AIOFF=true;res=null}}
  if(!res||typeof res.score!=='number'){const nums=(p.text.match(/\d+/g)||[]);const hits=nums.filter(n=>t.includes(n)).length;const words=/(add|carry|borrow|take|minus|times|multiply|share|divide|tens|ones|hundreds|first|then|because|same|equal|parts|half|count|longer|bigger|smaller|जोड़|घटा|गुणा|भाग|दहाई|इकाई|पहले|फिर|क्योंकि)/i.test(t);
    res={score:hits&&words?2:(hits||words)?1:0,praise:hits&&words?'You explained your steps clearly!':'Nice start!',next:words?'Can you say why that step works?':'Which step did you do first, and with which numbers?'}}
  fb.textContent=`${tr(res.praise)} ${tr(res.next)}`;if(res.score>=1){S.medals.explain=(S.medals.explain||0)+1;S.stars+=2;toast(tr('Great explainer medal! +2 stars'))}
  S.tutor.push({t:Date.now(),q:p.text.slice(0,90),who:'kid',x:'(explain-it-back) '+t.slice(0,300)},{t:Date.now(),q:p.text.slice(0,90),who:'pip',x:`${res.praise} ${res.next}`,ai:!!(SAMPLE&&!AIOFF)});save()}
function vSleep(){const h=S.set.hours||[7,20];const fmt=x=>{const hh=Math.floor(x),ap=hh>=12?'pm':'am';return ((hh+11)%12+1)+(x%1?':30':'')+' '+ap};
  const msg=SLEEPWHY==='hours'?`Pip sleeps outside play time. Play time is ${fmt(h[0])} to ${fmt(h[1])}, set by a grown-up.`:SLEEPWHY==='plan'?`Today's quest is done. Pip will have a new quest for you tomorrow!`:`${esc(S.profile.name)} has played ${Math.round(minutesToday())} minutes today, which is the limit set by a grown-up. Come back tomorrow!`;
  return `<section class="card center summary">${petSVG({mood:'sleep'})}<h1>Pip is asleep</h1><p>${esc(msg)}</p>
  ${SLEEPWHY==='cap'?`<form id="moref" class="row-f"><label>Grown-up PIN to add 10 minutes<input id="morepin" inputmode="numeric" maxlength="4"></label><button>Add 10 minutes</button></form>`:''}<button class="ghost" data-act="go" data-arg="map">Back to the map</button></section>`}
