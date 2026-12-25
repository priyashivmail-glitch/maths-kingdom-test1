/* ---------- parent dashboard ---------- */
const ACTIVITY={num:'Read prices in a shop flyer together and ask which is more.',ops:'Make up sums from your grocery bill on the way home.',frac:'Cut a roti into equal parts and name each share.',shape:'Hunt for shapes around the house and count corners.',
 meas:'Measure a table with a ruler, then with hand spans.',money:'Let your child count the change at the shop.',time:'Ask your child to read the clock before each meal.',data:'Make a tally of family members\' favourite fruits and draw bars.',pat:'Clap and continue a rhythm pattern together.'};
function insights(){const name=S.profile.name;const stats=skillStats();const played=stats.filter(x=>x.n>=3);
  const strengths=played.filter(x=>x.k.p>=.7).sort((a,b)=>b.k.p-a.k.p||b.acc-a.acc).slice(0,3);
  const stuck=played.filter(x=>x.k.p<.6).sort((a,b)=>a.k.p-b.k.p).slice(0,3);
  const fp=fingerprint();const today=S.at.filter(a=>dayNo(a.t)===dayNo());const wk=S.at.filter(a=>Date.now()-a.t<7*86400000);
  const masteredWk=Object.entries(S.badges).filter(([id,t])=>Date.now()-t<7*86400000).map(([id])=>SKM[id].n);
  let head;if(!S.at.length)head=`No play yet. When ${name} plays a quest, this page fills in live.`;
  else if(stuck.length)head=`${name} is ${strengths.length?'strong in '+strengths[0].s.n.toLowerCase()+' and ':''}stuck on ${stuck[0].s.n.toLowerCase()}${stuck[0].mis?': '+MIS[stuck[0].mis].n.toLowerCase():''}.`;
  else head=`${name} is doing well${strengths.length?', especially in '+strengths[0].s.n.toLowerCase():''}.`;
  const worry=stuck[0]||null;const topMis=fp[0]?fp[0][0]:'';
  const report=wk.length?[`This week ${name} solved ${wk.length} problems (${pct(wk.filter(a=>a.ok).length/wk.length)} right)${masteredWk.length?' and mastered '+masteredWk.join(', '):''}.`,
   worry?`One worry: ${worry.s.n}${worry.mis?`. ${name} often ${MIS[worry.mis].n.toLowerCase().replace(/^counts/,'counts').replace(/^(\w)/,c=>c)}`:''}.`:`No worries this week. ${name} is keeping up well.`,
   `5-minute home activity: ${worry&&worry.mis?MIS[worry.mis].fix:ACTIVITY[(worry||stats[0]).s.st]}`]:[];
  const recs=[];if(worry)recs.push(`Practise ${worry.s.n.toLowerCase()} for 10 minutes. ${worry.mis?MIS[worry.mis].fix:''}`);
  const due=stats.filter(x=>x.st==='review');if(due.length)recs.push(`Review ${due.map(x=>x.s.n.toLowerCase()).join(', ')} so it sticks before tests.`);
  const flagged=played.filter(x=>x.sessions>3&&x.k.p<.6);if(flagged.length)recs.push(`${flagged[0].s.n} has been tricky for more than three sessions. A short chat with the class teacher may help.`);
  const os=olyStats();const ow=Object.entries(os).filter(([k,v])=>v.n>=3).sort((a,b)=>a[1].c/a[1].n-b[1].c/b[1].n)[0];if(S.set.olymp&&ow)recs.push(`For Olympiad, practise ${OSEC[ow[0]].toLowerCase()} next (${pct(ow[1].c/ow[1].n)} right so far).`);
  if(strengths.length&&recs.length<3)recs.push(`Praise ${name} for ${strengths[0].s.n.toLowerCase()}: effort is paying off.`);
  if(!recs.length)recs.push(`Ask ${name} to play today's quest, or load a sample week below to see how this page works.`);
  return {head,strengths,stuck,fp,today,report,recs,stats}}

function vParent(){if(PPIN()&&!PARENT_OK)return `<section class="card center pin"><h1>Grown-ups only</h1><p>Enter the parent PIN to open the dashboard.</p><form id="pinf" class="row-f"><input id="pinin" inputmode="numeric" maxlength="4" aria-label="PIN" autocomplete="off"><button>Open</button></form><p class="mut small">Forgot it? This is a prototype: the PIN is only a child gate.</p></section>`;
  const I=insights(),name=S.profile.name,cls=S.profile.cls;const live=S.live&&Date.now()-S.live.t<3*60000;
  const tAcc=I.today.length?I.today.filter(a=>a.ok).length/I.today.length:0;const mastered=Object.keys(S.badges).length,almost=classSkills().filter(s=>status(s.id)==='secure').length;
  const last=S.at.filter(a=>a.mode!=='m').slice(-15).reverse();const mx=Math.max(1,...last.map(a=>Math.max(a.ms,a.exp*1000)));
  const lands={};for(const x of I.stats)(lands[x.s.st]=lands[x.s.st]||[]).push(x);
  const topics=[...new Set(SK.filter(s=>s.cls===cls).map(s=>s.topic))];const chSk=SK.filter(s=>s.cls===cls&&(S.set.chapter||[]).includes(s.topic));const rd=readiness(chSk.length?chSk:classSkills().filter(s=>s.cls===cls));
  const os=olyStats();const oN=Object.values(os).reduce((a,b)=>a+b.n,0),oC=Object.values(os).reduce((a,b)=>a+b.c,0);const maxM=cls>=5?60:40;
  const fat=fatigue();const f0=fat[0].n?fat[0].c/fat[0].n:0;const drop=fat.findIndex((b,i)=>i>1&&b.n>=4&&f0-b.c/b.n>.15);
  const tut=S.tutor.slice(-14);
  return `<section class="phead"><div><p class="mut">${esc(name)} · Class ${cls} · ${esc(boardLabel())}${S.demo?' · <span class="tag">includes sample data</span>':''}</p><h1>${esc(I.head)}</h1></div>
   <div class="live ${live?'on':''}"><i></i>${live?`Playing now: ${esc(S.live.s)}`:'Not playing right now'}</div></section>
  <div class="kpis"><div><b>${Math.round(minutesToday())} min</b><span>played today (limit ${capToday()})</span></div><div><b>${I.today.length}</b><span>problems today</span></div><div><b>${I.today.length?pct(tAcc):'–'}</b><span>right today</span></div><div><b>${mastered}</b><span>skills mastered${almost?`, ${almost} almost`:''}</span></div></div>
  <div class="pgrid">
  <article class="card wide"><h2>Weekly report</h2>${I.report.length?`<ol class="report">${I.report.map(l=>`<li>${esc(l)}</li>`).join('')}</ol><button class="ghost sm" data-act="copyrep">Copy report</button> <span class="mut small">Ready to paste into WhatsApp.</span>`:`<p class="mut">The report appears after the first quest.</p>`}
   <h3>What to do next</h3><ul class="recs">${I.recs.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></article>
  <article class="card"><h2>Strengths</h2>${I.strengths.length?`<ul class="plain">${I.strengths.map(x=>`<li><b>${esc(x.s.n)}</b><span class="mut"> · ${pct(x.acc)} right, about ${Math.round(x.avg)} s each</span></li>`).join('')}</ul>`:'<p class="mut">Needs a few more quests (3 or more problems per skill).</p>'}
   <h2>Stuck points</h2>${I.stuck.length?`<ul class="plain">${I.stuck.map(x=>`<li><b>${esc(x.s.n)}</b>${x.mis?`<br><span class="mut">Why: ${esc(MIS[x.mis].n)} (${x.misN} times). Fix: ${esc(MIS[x.mis].fix)}</span>`:''}</li>`).join('')}</ul>`:'<p class="mut">Nothing stuck right now.</p>'}</article>
  <article class="card"><h2>Misconception fingerprint</h2><p class="mut small">Wrong ideas behind mistakes in the last 2 weeks, found from the exact wrong answer.</p>${I.fp.length?I.fp.slice(0,6).map(([k,v])=>`<div class="srow"><span>${esc(MIS[k].n)}</span><div class="bar warn"><i style="width:${Math.min(100,v.n/I.fp[0][1].n*100)}%"></i></div><b>${v.n}</b><small class="mut">${v.old===0?'new':v.recent<v.old?'falling':v.recent>v.old?'rising':'steady'}</small></div>`).join(''):'<p class="mut">None spotted yet.</p>'}</article>
  <article class="card wide"><h2>Mastery map</h2><div class="mmap">${Object.entries(lands).map(([k,arr])=>`<div class="mrow" style="--lc:${LANDS[k].c}"><b>${LANDS[k].n}</b><div class="mchips">${arr.map(x=>`<span class="mchip ${x.st}" title="${esc(STLAB[x.st])}">${esc(x.s.n)} <small>${x.n?Math.round(x.k.p*100)+'%':''}</small></span>`).join('')}</div></div>`).join('')}</div>
   <p class="legend">${['new','learning','secure','mastered','review'].map(s=>`<span class="mchip ${s}">${STLAB[s]}</span>`).join(' ')}</p><p class="mut small">Mastered means at least 95% estimated mastery and correct answers on two different days.</p></article>
  <article class="card wide"><h2>Time per problem</h2><p class="mut small">Last ${last.length} problems, newest first. The line marks the expected time; amber bars took over 1.5 times as long.</p>
   ${last.length?`<div class="tpp">${last.map(a=>{const slow=a.ms>a.exp*1500;return `<div class="trow"><span class="tq" title="${esc(a.q)}">${esc(SKM[a.s]?SKM[a.s].n:OSEC[a.sec]||a.s)}</span><div class="tbar"><i class="${slow?'slow':''} ${a.ok?'':'wrong'}" style="width:${a.ms/mx*100}%"></i><u style="left:${a.exp*1000/mx*100}%"></u></div><span class="tv">${secs(a.ms)}${a.ok?'':' · wrong'}${a.h?` · ${a.h} hint${a.h>1?'s':''}`:''}${a.ch?' · changed answer':''}${a.idle>5000?` · away ${secs(a.idle)}`:''}</span></div>`}).join('')}</div>`:'<p class="mut">No problems yet.</p>'}</article>
  <article class="card"><h2>School sync</h2><p class="mut small">Pick this week's school chapter. The app mixes these skills in first.</p><div class="chips">${topics.map(t=>`<button class="tchip ${(S.set.chapter||[]).includes(t)?'on':''}" data-act="topic" data-arg="${esc(t)}">${esc(t)}</button>`).join('')}</div>
   ${rd&&!canUse('readiness')?'<p class="mut small">The predicted test score band is part of Pro.</p>':''}${rd&&canUse('readiness')?`<p class="big-num">${rd.lo} to ${rd.hi}<small> / 100</small></p><p>Predicted ${chSk.length?'unit-test':'term'} score band for ${chSk.length?esc(S.set.chapter.join(', ')):'Class '+cls+' maths'}${rd.n<20?' (low confidence: few attempts so far)':''}.</p>`:''}</article>
  ${S.set.olymp?`<article class="card"><h2>Olympiad tracker</h2>${Object.entries(OSEC).map(([k,n])=>`<div class="srow"><span>${n}</span><div class="bar"><i style="width:${os[k].n?os[k].c/os[k].n*100:0}%"></i></div><b>${os[k].n?pct(os[k].c/os[k].n):'–'}</b></div>`).join('')}
   ${oN>=8?`<p>Estimated IMO score band: <b>${Math.max(0,Math.round(oC/oN*maxM-6))} to ${Math.min(maxM,Math.round(oC/oN*maxM+4))}</b> of ${maxM} marks.</p>`:'<p class="mut small">The score estimate appears after 8 Olympiad questions.</p>'}
   ${S.mocks.length?`<p class="mut small">Mock tests: ${S.mocks.slice(-4).map(m=>m.score+'/'+m.total).join(', ')}</p>`:''}</article>`:''}
  <article class="card"><h2>Focus and tiredness</h2><p class="mut small">Accuracy by minute within a session.</p>${fat.map((b,i)=>`<div class="srow"><span>${['0–5','5–10','10–15','15–20','20+'][i]} min</span><div class="bar"><i style="width:${b.n?b.c/b.n*100:0}%"></i></div><b>${b.n?pct(b.c/b.n):'–'}</b></div>`).join('')}
   <p>${drop>0?`Accuracy drops after about minute ${drop*5}. Shorter sessions may help.`:'No sign of tiredness so far.'}</p></article>
  <article class="card"><h2>Pip's tutor log</h2><p class="mut small">Every conversation with Pip, so you can see what was asked. Messages with personal details are hidden.</p>${tut.length?`<div class="tlog">${tut.map(m=>`<p class="${m.who}"><b>${m.who==='kid'?esc(name):'Pip'}${m.ai?' (Claude)':''}:</b> ${esc(m.x)}</p>`).join('')}</div>`:'<p class="mut">No conversations yet.</p>'}</article>
  <article class="card"><h2>Explain it at home</h2><p class="mut small">A two-minute script for explaining a concept to ${esc(name)}.</p>
   <div class="row-f"><select id="coachsk">${(I.stuck.length?I.stuck.map(x=>x.s):[]).concat(classSkills().filter(s=>!I.stuck.some(x=>x.s===s))).map(s=>`<option value="${s.id}">${esc(s.n)}</option>`).join('')}</select><select id="coachlang"><option>English</option><option>Hindi</option><option>Marathi</option><option>Tamil</option><option>Bengali</option></select></div>
   <button data-act="coach">Get a script</button><div id="coachout" class="coach" aria-live="polite"></div></article>
  <article class="card"><h2>Controls</h2><form id="ctlf" class="ctl">
   <label>Daily time limit<select id="c_cap">${[10,15,20,30,45,60].map(m=>`<option value="${m}" ${capToday()-((S.extra.more||{})[dayNo()]||0)===m?'selected':''}>${m} minutes</option>`).join('')}</select></label>
   <label class="row"><input type="checkbox" id="c_oly" ${S.set.olymp?'checked':''}> Olympiad practice on</label>
   <label>Class<select id="c_cls">${[1,2,3,4,5].map(c=>`<option ${c===cls?'selected':''}>${c}</option>`).join('')}</select></label>
   <label>Board<select id="c_board">${BOARDS.map(b=>`<option ${S.profile.board===b?'selected':''}>${b}</option>`).join('')}</select></label>
   <label>Family reward<input id="c_rw" maxlength="60" placeholder="e.g. a trip to the park" value="${esc(S.set.reward?S.set.reward.text:'')}"></label>
   <label>for mastering<select id="c_rwn">${[1,2,3,5].map(n=>`<option ${S.set.reward&&S.set.reward.n===n?'selected':''} value="${n}">${n} more skill${n>1?'s':''}</option>`).join('')}</select></label>
   <label>Parent PIN<input id="c_pin" inputmode="numeric" maxlength="4" value="${esc(PPIN())}"></label>
   <button>Save settings</button></form></article>
  <article class="card"><h2>Data and demo</h2><p class="mut small">${esc(syncMsg)}. Only a nickname, class, board and learning data are kept.</p>
   <div class="btns"><button class="ghost sm" data-act="copydata">Copy all data</button><button class="ghost sm" data-act="sim">Load a sample week</button><button class="ghost sm" data-act="day">Pretend a day has passed</button><button class="ghost sm danger" data-act="wipe">Delete everything</button></div>
   <p class="mut small">"Pretend a day has passed" lets you test spaced review and the two-day mastery rule without waiting.</p><div id="confirm"></div></article>
  </div>`}

async function coach(){const id=$('#coachsk').value,lang=$('#coachlang').value,s=SKM[id],out=$('#coachout');const k=S.sk[id];const mis=k?Object.entries(k.mis).sort((a,b)=>b[1]-a[1])[0]:null;
  out.textContent='Writing a script…';let t=null;
  if(SAMPLE&&!AIOFF)t=await ai(`Write a 2-minute script, in ${lang}, for a parent in India to explain "${s.n}" (Class ${s.cls} maths) to their child at home.${mis?` The child often makes this mistake: ${MIS[mis[0]].n}.`:''} Use everyday household objects (rotis, coins, a clock, rangoli, cricket scores). 5 short numbered steps, each one or two sentences, then one question to ask the child at the end. Plain text, no headings, no markdown symbols.`,{modelTier:'default'});
  if(!t&&lang==='Hindi')t=scriptHI(s,mis?mis[0]:'');
  if(!t){t=`${lang!=='English'?'(Built-in script in English; Claude writes other languages when it is available.)\n':''}1. Sit together with a few real objects: coins, rotis or pencils.\n2. ${s.gen(1).hints[0]}\n3. ${s.gen(2).hints[1]}\n4. ${mis?MIS[mis[0]].fix:ACTIVITY[s.st]}\n5. Let your child do the last step and say it out loud.\nAsk at the end: "How would you explain this to Pip?"`}
  out.textContent=t}
