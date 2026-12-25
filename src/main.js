/* ---------- router and rendering ---------- */
const NAVS={kid:[['map','Map'],['lessons','Lessons'],['games','Games'],['helper','Helper'],['oly','Olympiad'],['classes','Classes'],['home','Pip'],['trophy','Trophies']],parent:[['parent','Dashboard'],['syllabus','Syllabus'],['tutors','Tutors'],['sessions','Classes'],['family','Family'],['privacy','Privacy'],['plans','Plans']],tutor:[['tday','Schedule'],['tavail','Availability'],['tprofile','Profile']],ops:[['ops','Safety desk'],['opsai','AI checks'],['opscontent','Content']],teacher:[['tclass','Class'],['thw','Homework'],['tgroups','Groups'],['tboard','Smartboard'],['treport','Reports']]};
const VROLE={map:'kid',lessons:'kid',lesson:'kid',oly:'kid',classes:'kid',home:'kid',trophy:'kid',quest:'kid',summary:'kid',sleep:'kid',games:'kid',game:'kid',helper:'kid',parent:'parent',tutors:'parent',tutor:'parent',book:'parent',sessions:'parent',family:'parent',onboard:'parent',grand:'parent',syllabus:'parent',privacy:'parent',plans:'parent',tday:'tutor',tbrief:'tutor',tnotes:'tutor',tavail:'tutor',tprofile:'tutor',ops:'ops',opsai:'ops',opscontent:'ops',tclass:'teacher',thw:'teacher',tgroups:'teacher',tboard:'teacher',treport:'teacher',who:'',call:'',about:''};
const NEEDKID=['parent','tutors','tutor','book','map','lessons','lesson','oly','classes','home','trophy','games','game','helper','grand','syllabus'];
const VFN={who:vWho,onboard:vOnboard,map:()=>hwStrip()+teacherStrip()+vMap(),lessons:vLessons,lesson:vLesson,oly:()=>vOly()+olyMore(),classes:vClasses,home:vHome,trophy:()=>vTrophy()+vLeague(),quest:vQuest,summary:vSummary,sleep:vSleep,games:vGames,game:()=>G?vGame():vGames(),helper:vHelper,
 parent:()=>alertCard()+kidChips('parent')+parentFull(),tutors:vTutors,tutor:vTutorPage,book:vBook,sessions:vSessions,family:vFamily,tday:vTDay,tbrief:vTBrief,tnotes:vTNotes,tavail:vTAvail,tprofile:vTProfile,ops:vOps,call:vCall,
 grand:vGrand,syllabus:()=>kidChips('syllabus')+vSyllabus(),privacy:vPrivacy,plans:vPlans,opsai:vOpsAI,opscontent:vOpsContent,tclass:vTClass,thw:vTHw,tgroups:vTGroups,tboard:vTBoard,treport:vTReport,about:vCover};
const HASHV=['map','lessons','oly','classes','home','trophy','games','helper','parent','syllabus','tutors','sessions','family','privacy','plans','tday','tavail','tprofile','ops','opsai','opscontent','tclass','thw','tgroups','tboard','treport','about','who'];
function teacherStrip(){return teacherHW().filter(x=>!x.done).map(x=>`<div class="strip"><b>Homework from ${esc(x.teacher)}:</b> ${esc(skillName(x.skill))}, ${x.n} questions <button class="sm" data-act="play" data-arg="${x.skill}">Do it now</button></div>`).join('')}
// messages Pip stopped: always at the top of the dashboard, on every plan
function alertCard(){const l=(F.flags||[]).filter(f=>f.kind!=='Problem report').slice().reverse();if(!PARENT_OK||!l.length)return '';const hi=l.filter(f=>f.sev==='high'),lo=l.filter(f=>f.sev!=='high').slice(0,10);
  const row=f=>`<li><b>${esc(KIDS[f.kid]?kidName(f.kid):'Your child')}</b> · ${esc(fmtT(f.t))}<br>${esc(f.kind==='chat'?'A class message was stopped because it looked like '+f.why+'.':f.why)}</li>`;
  return `<section class="card" id="alerts"><h2>${hi.length?'Please read: safety alert':'Messages Pip stopped'}</h2>${hi.length?`<ul class="plain">${hi.map(row).join('')}</ul><p>Please talk with your child today. For help, you can call 1098 (Childline) any time.</p>`:''}
   ${lo.length?`<details ${hi.length?'':'open'}><summary>Other messages Pip stopped (${lo.length})</summary><ul class="plain small">${lo.map(row).join('')}</ul></details>`:''}
   <p class="mut small">${LOCALNOTE()}</p></section>`}
const LOCALNOTE=()=>`Saved ${DBOK?'on this device and in your Claude account':'on this device'} only. It is not sent to a safety team, and nobody else is watching.`;
function parentFull(){const nx=upcoming(kidBookings(ACTIVE))[0],last=past(kidBookings(ACTIVE)).find(b=>b.notes);const lw=Object.entries(S.vid||{}).filter(([id])=>SKM[id]).sort((a,b)=>b[1].t-a[1].t);
  const live=!STAFF_SCREENS?'':`<div><h3>Next class</h3>${nx?`<p><b>${esc(fmtDay(nx.start))} ${esc(fmtH(nx.start))}</b> with ${esc(TM[nx.tutor].name)} · ${esc(SKM[nx.skill].n)}</p>${joinable(nx)?`<button class="sm" data-act="watch" data-arg="${nx.id}">Watch live</button>`:''}`:`<p class="mut">None booked.</p><button class="sm" data-act="go" data-arg="tutors">Find a tutor</button>`}</div>
   <div><h3>Last tutor note</h3>${last?`<p>${esc(last.notes.next)}</p><p class="mut small">${esc(TM[last.tutor].name)}, ${esc(fmtDay(last.start))}</p>`:'<p class="mut">No classes yet.</p>'}</div>`;
  const card=`<article class="card wide"><h2>${STAFF_SCREENS?'Live classes and video lessons':'Video lessons'}</h2><div class="lc3">${live}
   <div><h3>Lessons watched</h3>${lw.length?`<p>${lw.slice(0,3).map(([id,v])=>esc(SKM[id].n)+(v.done?'':' (part)')).join(', ')}</p><p class="mut small">${lw.length} lesson${lw.length>1?'s':''} in total</p>`:'<p class="mut">None yet.</p>'}</div></div></article>`;
  const h=vParent();if(!h.includes('<div class="pgrid">'))return h;if(!canUse('dashboard'))return parentBasic(h);return h.replace('<div class="pgrid">','<div class="pgrid">'+card).replace(/<\/div>\s*$/,parentMore()+ccCard()+'</div>')}
function parentBasic(h){const i=h.indexOf('<div class="pgrid">');const I=insights();return h.slice(0,i)+`<div class="pgrid"><article class="card wide"><h2>This week</h2><p>${esc(I.report[0]||'The summary appears after the first quest.')}</p><p class="mut">The free plan shows a basic summary. The full dashboard, weekly report and controls for leagues, languages and photos are in Plus and Pro.</p><button class="sm" data-act="go" data-arg="plans">See plans</button></article></div>`}
function ccCard(){if(!STAFF_SCREENS)return '';const T=TT();return `<article class="card"><h2>School class link</h2>${F.classCode?`<p>Linked to <b>${esc(T.name)}</b> (${esc(T.teacher)}). Teacher homework shows on ${esc(S.profile.name)}'s map.</p>`:`<p class="mut small">Type the class code from the teacher. Demo code: ${esc(T.code)}.</p><form id="ccf" class="row-f"><input id="ccin" maxlength="14" placeholder="MK-3B-2741" autocomplete="off"><button class="sm">Link</button></form>`}</article>`}
function render(v){if(v)VIEW=v;
  if(hiddenRole(ROLE)){ROLE='';PARENT_OK=false;WHO='';saveLocal()}// a device last used by a tutor or teacher starts at the first screen
  if(hiddenView(VIEW))VIEW=home();// old bookmarks and links land on the map, the dashboard or the first screen
  if(!F.parent&&VIEW!=='about')VIEW='who';
  let need=VROLE[VIEW];if(need===undefined){VIEW='who';need=''}
  if(need&&(need!==ROLE||((need==='parent'||need==='ops')&&!PARENT_OK))){VIEW='who';need=''}
  if(NEEDKID.includes(VIEW)&&!S.profile)VIEW=ROLE==='parent'?'onboard':'who';
  LANG=ROLE==='kid'&&S.profile&&VROLE[VIEW]==='kid'?((VIEW==='quest'&&Q&&Q.lang)||S.set.lang||'en'):'en';
  if(VIEW!=='lesson')lessonStop();
  document.body.dataset.view=VIEW;document.body.dataset.role=ROLE;
  const nav=$('#nav');const items=NAVS[ROLE]||[];nav.hidden=!items.length||['quest','onboard','call','lesson','who','game','about'].includes(VIEW);
  nav.innerHTML=items.filter(([k])=>!hiddenView(k)&&(k!=='oly'||S.set.olymp)).map(([k,n])=>`<a href="#${k}" class="${VIEW===k?'on':''}" ${VIEW===k?'aria-current="page"':''}>${n}</a>`).join('');
  $('#starn').textContent=S.profile?(S.stars-S.spent):0;$('#starbox').hidden=!(ROLE==='kid'&&S.profile);
  const wb=$('#whoBtn');wb.hidden=VIEW==='who'||VIEW==='call'||!F.parent;wb.textContent=ROLE==='teacher'?'Teacher · switch':ROLE==='kid'&&S.profile?`${S.profile.name} · switch`:ROLE==='tutor'&&TM[TUTOR_ID]?`${first(TM[TUTOR_ID])} · switch`:ROLE==='parent'?'Grown-up · switch':'Switch';
  $('#main').innerHTML=(VFN[VIEW]||vWho)();
  if(HASHV.includes(VIEW))setHash(VIEW);
  if(VIEW==='quest'){const c=$('#chat');if(c)Q.chat.forEach(m=>{const d=document.createElement('div');d.className='msg '+m.who;d.textContent=m.x;c.appendChild(d)});tick()}
  if(VIEW==='call'&&CALL&&!CALL.done){const c=$('#clog');if(c&&!c.children.length)for(const m of CALL.b.chat.slice(-30)){const d=document.createElement('div');d.className='msg '+(m.who===CALL.role?'kid':'pip');d.textContent=(m.who===CALL.role?'':(m.who==='kid'?kidName(CALL.b.kid):m.who==='tutor'?first(TM[CALL.b.tutor]):'Grown-up')+': ')+m.x;c.appendChild(d)}}
  document.querySelectorAll('.mic').forEach(b=>b.hidden=!DICT);
  afterRender();
  if(!['quest','summary','lesson','call','game'].includes(VIEW))window.scrollTo(0,0)}
function home(){return ROLE==='kid'&&S.profile?'map':ROLE==='parent'&&PARENT_OK?'parent':ROLE==='tutor'&&TM[TUTOR_ID]?'tday':ROLE==='ops'&&PARENT_OK?'ops':ROLE==='teacher'?'tclass':'who'}
function route(){const h=location.hash.slice(1);if(!F.parent){render('who');return}if(Q&&['quest','summary','sleep'].includes(VIEW)&&!h)return;if(VIEW==='call'&&CALL)return;
  if(HASHV.includes(h)&&(VROLE[h]===''||VROLE[h]===ROLE)){if(VIEW==='quest'){Q=null;S.live=null}render(h)}else render(home())}
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h!==VIEW&&VIEW!=='call')route()});
let tickT=null;function tick(){clearTimeout(tickT);if(VIEW!=='quest'||!Q||!Q.deadline)return;const c=$('#clock');const ms=qTimeLeft();if(c)c.textContent=Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
  if(ms<=0){while(Q.res.length<Q.n){Q.res.push({ok:false,sec:Q.secs?Q.secs[Q.res.length]:undefined})}finishQuest();return}tickT=setTimeout(tick,1000)}
document.addEventListener('visibilitychange',()=>{if(!Q||VIEW!=='quest')return;if(document.hidden)Q.hidAt=performance.now();else if(Q.hidAt){Q.idle+=performance.now()-Q.hidAt;Q.hidAt=0}});

/* ---------- actions ---------- */
let OCLS=3;
const ACT={
 ocls(a){OCLS=+a;document.querySelectorAll('#o_cls button').forEach(b=>b.classList.toggle('on',b.dataset.arg===a))},
 ocol(a,b){ONBCOL=a;document.querySelectorAll('[data-act=ocol]').forEach(x=>x.classList.toggle('on',x===b));$('.onb-art .pet').outerHTML=petSVG({stage:1,color:a,hat:'party'})},
 play(id){startQuest('p',id)},diag(){startQuest('diag')},olysec(k){startQuest('o',k)},mock(){startQuest('mock')},
 sel(a){markAction();if(Q.sel&&Q.sel!==a)Q.ch++;Q.sel=a;document.querySelectorAll('.choice').forEach(b=>b.classList.toggle('on',b.dataset.arg===a));$('[data-act=check]').disabled=false},
 key(k){markAction();if(k==='⌫'){Q.input=Q.input.slice(0,-1);if(Q.input)Q.ch++}else if(Q.input.length<9)Q.input+=k;const o=$('#numout');o.textContent=Q.input||'Your answer';o.classList.toggle('ph',!Q.input);$('[data-act=check]').disabled=!Q.input},
 check(){check()},hint(){hint()},next(){Q.i++;nextQ()},
 read(){speak(Q.p.text)},
 askpip(){const d=$('#drawer');d.hidden=false;$('#chatin').focus()},closepip(){$('#drawer').hidden=true},
 quick(x){askPip(x)},
 quit(){if(Q&&Q.res.length&&Q.mode!=='mock'){finishQuest();return}Q=null;S.live=null;save();render('map')},
 again(){const m=Q.mode,f=Q.focus,sec=Q.sec;if(m==='p'){const r=recommend();startQuest('p',status(f)==='mastered'?r.s.id:f)}else if(m==='o')startQuest('o',sec);else if(m==='mock')startQuest('mock');else{const r=recommend();startQuest('p',r.s.id)}},
 go(v){Q=null;render(v)},
 explain(){explainBack()},
 mic(id){if(!DICT)return;dictTarget=id;DICT.start().catch(e=>{if(e&&e.code==='not_granted'){DICT=null;document.querySelectorAll('.mic').forEach(b=>b.hidden=true)}})},
 buy(a){const[type,id]=a.split(':');const it=SHOP.find(x=>x[1]===id);if(S.stars-S.spent<it[3])return;S.spent+=it[3];S.owned.push(id);S.wear[type]=id;save();render();toast(`${it[2]} is yours!`)},
 wear(a){const[type,id]=a.split(':');S.wear[type]=S.wear[type]===id&&type!=='color'?'':id;save();render()},
 unwear(){S.wear.hat='';S.wear.item='';save();render()},
 topic(t){const c=S.set.chapter||[];S.set.chapter=c.includes(t)?c.filter(x=>x!==t):c.concat(t);save();render()},
 copyrep(){const I=insights();copy(`${S.profile.name}'s maths this week\n`+I.report.map((l,i)=>`${i+1}. ${l}`).join('\n'))},
 copydata(){copy(JSON.stringify(S,null,1))},
 coach(){coach()},
 sim(){simulateWeek();render();toast('Sample week loaded. It is marked as sample data.')},
 day(){pretendDay();render();toast('Moved one day ahead.')},
 wipe(){$('#confirm').innerHTML=`<p><b>Delete all of ${esc(S.profile.name)}'s progress and settings?</b> This cannot be undone.</p><button class="danger sm" data-act="wipeyes">Yes, delete</button> <button class="ghost sm" data-act="wipeno">Keep it</button>`},
 wipeyes(){const n=S.profile.name;Q=null;deleteKid(ACTIVE);render(S.profile?'parent':'onboard');toast(`${n}'s progress was deleted.`)},
 wipeno(){$('#confirm').innerHTML=''}};
function copy(t){(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Copied')).catch(()=>{const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('Copied')}catch(e){toast('Copy did not work here')}ta.remove()})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const f=ACT[b.dataset.act];if(f){e.preventDefault();f(b.dataset.arg,b)}});
document.addEventListener('keydown',e=>{if(VIEW!=='quest'||!Q||Q.done||e.target.closest('input,textarea,select'))return;
  if(Q.p.kind==='num'){if(/^[0-9./]$/.test(e.key))ACT.key(e.key);else if(e.key==='Backspace')ACT.key('⌫');else if(e.key==='Enter'&&Q.input)check()}
  else{const n=Number(e.key);if(n>=1&&n<=Q.p.choices.length)ACT.sel(Q.p.choices[n-1]);else if(e.key==='Enter'&&Q.sel)check()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
  if(f.id==='onbf'){const id=newKid({name:($('#o_name').value.trim()||'Explorer').slice(0,16),cls:OCLS,board:$('#o_board').value},{color:ONBCOL,olymp:$('#o_oly').checked});useKid(id);ROLE='kid';PARENT_OK=false;saveLocal();render('map');toast(`Welcome, ${S.profile.name}!`)}
  else if(f.id==='chatf'){const i=$('#chatin');const v=i.value;i.value='';askPip(v)}
  else if(f.id==='pinf'){if($('#pinin').value===PPIN()){PARENT_OK=true;render()}else{toast('That PIN did not match');$('#pinin').value=''}}
  else if(f.id==='moref'){if(!PPIN()||$('#morepin').value===PPIN()){S.extra.more=S.extra.more||{};S.extra.more[dayNo()]=((S.extra.more||{})[dayNo()]||0)+10;save();toast('10 more minutes added');render('map')}else toast('That PIN did not match')}
  else if(f.id==='ctlf'){S.set.cap=+$('#c_cap').value;S.set.olymp=$('#c_oly').checked;const nc=+$('#c_cls').value;if(nc!==S.profile.cls){S.profile.cls=nc;S.set.chapter=[]}S.profile.board=$('#c_board').value;
    const rw=$('#c_rw').value.trim();S.set.reward=rw?{text:rw,n:+$('#c_rwn').value,base:Object.keys(S.badges).length}:null;const pin=$('#c_pin').value.replace(/\D/g,'');if(pin.length===4){F.parent.pin=pin;saveF()}save();render();toast('Settings saved')}});

