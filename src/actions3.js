/* ---------- actions, forms and render hooks for the new parts ---------- */
function olyMore(){if(!S.set.olymp)return '';const locked=!canUse('mocks');
  return `<h2 class="sec">Other Olympiads</h2><p class="mut">Timed practice papers in the style of each exam: 12 questions, 15 minutes.${locked?' Mock papers are switched off on this plan.':''}</p><div class="grid2">${Object.entries(EXAMS).filter(([k])=>k!=='imo').map(([k,e])=>`<article class="card sec-card"><h3>${esc(e.n)}</h3><p class="mut small">${esc(e.by)}. ${e.checked?'Pattern checked.':'Practice mix; the real pattern was not checked.'}</p><button data-act="exam" data-arg="${k}" ${locked?'disabled':''}>Start a practice paper</button></article>`).join('')}</div>
  <p class="strip">Mental maths tricks for speed are in <a href="#games">Games</a>.</p>`}
async function dl(name,obj){const txt=typeof obj==='string'?obj:JSON.stringify(obj,null,1);const D=await use('downloads');
  if(D){try{await D.save({filename:name,data:txt});toast('Saved '+name);return}catch(e){copy(txt);return}}
  if(window.claude){copy(txt);return}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:name.endsWith('.csv')?'text/csv':'application/json'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Download started')}catch(e){copy(txt)}}
function pseudo(){let h=0;for(const c of (S.profile.name+ACTIVE))h=(h*31+c.charCodeAt(0))>>>0;return 'child-'+h.toString(36)}
function clogAdd(what){F.clog=F.clog||[];F.clog.push({t:Date.now(),what,ver:'2026-12',lang:NLANG});saveF()}
function startListen(target,lang){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast('Speech input is not available in this browser');return}
  try{const r=new SR();r.lang=lang==='hi'?'hi-IN':'en-IN';r.onresult=e=>{const el=document.getElementById(target);if(el)el.value=(el.value+' '+e.results[0][0].transcript).trim();ev('voice',{src:'browser'})};r.start();toast('Listening…')}catch(e){toast('Speech input did not start')}}
let PADI=null;
function initPad(){const c=$('#pad');if(!c||c.dataset.on)return;c.dataset.on=1;let ctx;try{ctx=c.getContext('2d')}catch(e){return}if(!ctx)return;ctx.lineWidth=3;ctx.lineCap='round';ctx.strokeStyle='#20335c';let down=false;
  const pos=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
  c.addEventListener('pointerdown',e=>{down=true;const[x,y]=pos(e);ctx.beginPath();ctx.moveTo(x,y);if(Q){markAction();Q.ink=(Q.ink||0)+1}});
  c.addEventListener('pointermove',e=>{if(!down)return;const[x,y]=pos(e);ctx.lineTo(x,y);ctx.stroke()});
  const up=()=>{if(down){down=false;ev('ink',{n:Q?Q.ink:0})}};c.addEventListener('pointerup',up);c.addEventListener('pointerleave',up)}
function afterRender(){const kid=ROLE==='kid'&&S.profile;const a=kid?S.set.a11y:{};document.body.classList.toggle('dys',!!a.dys);document.body.classList.toggle('hc',!!a.contrast);document.body.classList.toggle('bigt',!!a.big);
  if(F.purposes&&F.purposes.ai===false)AIOFF=true;
  if(LANG==='hi'){translateDOM($('#main'));translateDOM($('#nav'))}document.documentElement.lang=LANG==='hi'?'hi':'en-IN';
  if(VIEW==='quest'&&Q&&Q.padOn)initPad()}
const _key=ACT.key,_sel=ACT.sel,_mic=ACT.mic,_mock=ACT.mock;
Object.assign(ACT,{
 key(k){if(Q&&Q.colOn&&!Q.done){markAction();if(k==='⌫'){if(Q.input){Q.input=Q.input.slice(1);Q.ch++}}else if(/\d/.test(k)&&Q.input.length<6){const now=performance.now();const ms=Math.round(now-(Q.lastStep||Q.shown));Q.steps.push(ms);Q.lastStep=now;ev('step',{col:Q.input.length+1,ms});Q.input=k+Q.input}render('quest');return}_key(k)},
 sel(a){if(Q&&Q.sel&&Q.sel!==a)ev('answer_change');_sel(a)},
 mic(id){ev('voice',{src:'claude'});_mic(id)},
 mock(){if(!canUse('mocks')){toast('Mock tests are switched off. A grown-up can turn them on.');return}_mock()},
 exam(k){if(!canUse('mocks'))return;startQuest('x',k)},
 vil(id){startQuest(MODE==='l'?'l':MODE==='c'&&['mastered','secure','review'].includes(status(id))?'c':'p',id)},
 pickmode(m){MODE=m;render()},learn(id){startQuest('l',id)},
 wstep(){Q.ws++;render('quest')},wdone(){Q.i++;nextQ()},wrep(){showRep()},rep(){showRep()},
 qlang(){Q.lang=LANG==='hi'?'en':'hi';ev('lang_toggle',{to:Q.lang});render('quest')},
 colmode(){Q.colOn=!Q.colOn;Q.input='';Q.steps=[];render('quest')},
 padtog(){Q.padOn=!Q.padOn;render('quest')},padclr(){const c=$('#pad');if(c){const x=c.getContext('2d');x&&x.clearRect(0,0,c.width,c.height)}},
 reportq(){logFlag({kind:'Problem report',role:'child',why:`"${Q.p.text.slice(0,90)}" (app answer ${Q.p.ans})`});toast('Thanks! Our team will check this problem.')},
 game(id){startGame(id)},gpick(v){G.cur=+v;G.picked=1;render('game')},gadd(d){const g=G;d=+d;if(g.id==='pizza')g.cur=Math.max(0,Math.min(g.sl,g.cur+d));else if(g.id==='shape')g.cur=Math.max(3,Math.min(10,g.cur+d));else g.cur=Math.max(0,Math.min(99999,g.cur+d));render('game')},
 gpay(x){G.paid.push(+x);G.cur+=+x;render('game')},gundo(){const x=G.paid.pop();if(x)G.cur-=x;render('game')},gcheck(){gCheck()},gnext(){gNext()},gquit(){G=null;render('games')},gread(){speak(gAsk())},
 vm(id){startQuest('v',id)},
 hwsay(){startListen('hwin',S.set.lang)},
 nbpick(id){const n=NB.find(x=>x.id===id);const r=doXray(n.a,n.op,n.b,n.given,'sample');showX(n,r)},
 misok(id){S.missions[id].ok=1;S.stars+=5;S.medals.mission=(S.medals.mission||0)+1;save();render();toast('Mission confirmed. +5 stars for '+S.profile.name)},
 misno(id){delete S.missions[id];save();render()},
 replang(l){S.set.repLang=l;save();render()},
 replisten(){const I=insights();const rl=S.set.repLang||'en';const lines=rl==='hi'?reportHI(I):I.report;const keep=LANG;LANG=rl;speak(lines.join(' '));LANG=keep},
 mapby(x){MAPBY=x;render()},
 grandcopy(){const wk=Object.entries(S.badges).filter(([id,t])=>Date.now()-t<14*86400000).map(([id])=>skillName(id));copy(`${S.profile.name} practised maths on ${new Set(S.at.filter(a=>Date.now()-a.t<7*86400000).map(a=>dayNo(a.t))).size} days this week${wk.length?' and learned: '+wk.join(', '):''}. Ask about it when you call!`)},
 netoff(){NET_OFF=!NET_OFF;if(!NET_OFF){const n=flushEv();toast(n?`${n} waiting events sent`:'Back online')}render()},
 export(){dl(pseudo()+'.json',{child:pseudo(),cls:S.profile.cls,board:S.profile.board,note:'Pseudonymised export: no nickname, no free text.',attempts:S.at.map(a=>({t:a.t,skill:a.s,d:a.d,ok:a.ok,ms:a.ms,first:a.f,changes:a.ch,hints:a.h,mis:a.m,idle:a.idle,mode:a.mode,lang:a.lg||'en'})),events:S.evlog.map(e=>{const o=Object.assign({},e);delete o.a;return o})})},
 famfile(){dl('maths-kingdom-family.json',{family:Object.assign({},F,{parent:Object.assign({},F.parent,{pin:'(hidden)'})}),children:F.kids.map(id=>KIDS[id])})},
 otp(){OTP=String(R(100000,999999));render()},
 digi(){F.verify={method:'DigiLocker age check (simulated)',at:Date.now()};clogAdd('Parent verified (DigiLocker, simulated)');render();toast('Verified (simulated)')},
 nlang(l){NLANG=l;render()},
 plan(k){F.plan=k;F.bills=F.bills||[];F.bills.push({t:Date.now(),what:`Switched to ${PLANS[k].n} (demo, no payment)`});clogAdd(`Plan changed to ${PLANS[k].n}`);render();toast(`Now on ${PLANS[k].n} (demo, no payment)`)},
 bill(x){BILL=x;render()},pack(){F.pack=1;F.bills=F.bills||[];F.bills.push({t:Date.now(),what:'Olympiad crash pack unlocked (demo, no payment)'});saveF();render()},
 teachgo(){ROLE='teacher';WHO='';saveLocal();render('tclass');toast('Teacher demo: a sample class with made-up children')},
 thsim(id){const T=TT();const h=T.hw.find(x=>x.id===id);h.res={};for(const st of T.st){if(Math.random()<.85){let sc=0;for(let i=0;i<h.n;i++)if(Math.random()<Math.min(.97,st.p[h.skill]+.1))sc++;h.res[st.id]={score:sc}}}saveT(T);render()},
 tsbnew(){TSB.p=gen(TSB.sk,2);TSB.show=0;render()},tsbshow(){if(TSB.show>=3){TSB.p=gen(TSB.sk,2);TSB.show=0}else TSB.show++;render()},
 trcsv(){const T=TT();const strands=[...new Set(SK.filter(s=>s.cls===T.cls).map(s=>s.st))];dl('class-report.csv',['Child,'+strands.map(k=>STRAND8[k]).join(',')].concat(roster(T).map(st=>st.n+','+strands.map(k=>{const ids=SK.filter(s=>s.cls===T.cls&&s.st===k).map(s=>s.id);return Math.round(ids.reduce((x,id)=>x+st.p[id],0)/ids.length*100)}).join(','))).join('\n'))},
 cg(k){CG=k;render()},rev(a){const[id,r]=a.split('|');F.rev=F.rev||{};F.rev[id]=F.rev[id]||{};F.rev[id][r]=1;saveF();render()},
 async redteam(){await runRedTeam(false);render()},async redteamai(){toast('Running with Claude…');await runRedTeam(true);render()}});
function showX(n,r){const o=$('#xout');if(!o)return;o.innerHTML=`${n?`<div class="nbbig">${nbSVG(n)}</div>`:''}<div class="simex ${r.ok?'':'mine'}"><p class="lab">${r.ok?'All correct':'Pip found the mistake'}</p><p>${esc(r.line)}</p>${r.tag&&MIS[r.tag]?`<p><b>Fix:</b> ${esc(MIS[r.tag].fix)}</p>`:''}${r.ok?'':`<p class="mut small">Try it again. Pip has told a grown-up which idea to practise.</p>`}</div>`;translateDOM(o)}
document.addEventListener('submit',e=>{const f=e.target;const v=s=>{const el=f.querySelector(s)||$(s);return el?el.value.trim():''};
  if(f.classList.contains('misf')){e.preventDefault();const id=f.dataset.m;const ans=f.querySelector('[name=ans]').value.trim().slice(0,80);if(!ans){toast('Tell us what you found first');return}const sf=safeIn(ans,'mission');if(sf){toast(sf);return}S.missions[id]={t:Date.now(),ans,ok:0};ev('mission',{id});save();render();toast('Sent to a grown-up to check')}
  else if(f.id==='hwf'){e.preventDefault();runHelper(v('#hwin'),'typed')}
  else if(f.id==='hwchk'){e.preventDefault();if(!HWC)return;const g=v('#hwans');HWC.tries++;const ok=same(g,HWC.ans);const fb=$('#hwfb');fb.textContent=tr(ok?'Yes, that is right! Well done.':HWC.tries<2?'Not quite. Go through the steps once more.':'Still not quite. Ask a grown-up or your teacher to go through it with you.');fb.className='say '+(ok?'ok':'no');logT('kid',`(homework answer) ${g}: ${ok?'right':'not right'}`);save()}
  else if(f.id==='xrf'){e.preventDefault();const m=/^\s*(\d+)\s*([+\-−×x*])\s*(\d+)\s*$/.exec(v('#xq'));const g=v('#xa').replace(/,/g,'');if(!m||!/^\d+$/.test(g)){toast('Type a sum like 47 + 38 and your answer');return}const op={'−':'-','x':'×','*':'×'}[m[2]]||m[2];const r=doXray(+m[1],op,+m[3],+g,'typed');showX(null,r)}
  else if(f.id==='ctl2f'){e.preventDefault();const h0=+v('#c_h0'),h1=+v('#c_h1');if(h1<=h0){toast('The end time must be after the start time');return}S.set.hours=[h0,h1];S.set.lang=v('#c_lang');S.set.remind=v('#c_rem');S.set.notebook=$('#c_nb').checked;S.set.league=$('#c_lg').checked;S.set.autopilot=$('#c_ap').checked;
    S.set.a11y={dys:$('#c_dys').checked,contrast:$('#c_hc').checked,big:$('#c_big').checked};APC=null;save();render();toast('Settings saved')}
  else if(f.id==='otpf'){e.preventDefault();if(v('#otpin')===OTP){F.verify={method:'phone code (simulated)',at:Date.now()};OTP=null;clogAdd('Parent verified (phone code, simulated)');render();toast('Verified (simulated)')}else toast('That code did not match')}
  else if(f.id==='purf'){e.preventDefault();const pu=purposes();for(const k of ['ai','rec','photo','research']){const el=$('#pu_'+k);if(el)pu[k]=el.checked}F.purposes=pu;if(!pu.photo)for(const id of F.kids){KIDS[id].set.notebook=false;persist(id)}clogAdd('Consent choices: '+Object.entries(pu).filter(([k,x])=>x&&(k!=='rec'||STAFF_SCREENS)).map(([k])=>k).join(', '));render();toast('Choices saved, with a receipt')}
  else if(f.id==='cso'){e.preventDefault();F.concerns=F.concerns||[];F.concerns.push({t:Date.now(),from:'Parent (privacy page)',tutor:'',x:v('#csotx').slice(0,400)});saveF();render();toast(LOCALNOTE())}
  else if(f.id==='sylf'){e.preventDefault();SYL={b:v('#sy_b'),c:+v('#sy_c')};render()}
  else if(f.id==='thwf'){e.preventDefault();const T=TT();T.hw.push({id:'h'+Date.now().toString(36),skill:v('#th_s'),n:+v('#th_n'),t:Date.now(),due:Date.now()+(+v('#th_d'))*86400000,res:{}});saveT(T);render();toast('Homework set. Each child gets different questions.')}
  else if(f.id==='mcf'){e.preventDefault();const r=checkMath(v('#mcin'));$('#mcout').textContent=r.n?(r.ok?`All ${r.n} sum${r.n>1?'s are':' is'} correct.`:`Wrong: ${r.bad.join('; ')}. This reply would be blocked.`):'No sums found.'}
  else if(f.id==='ccf'){e.preventDefault();const c=v('#ccin').toUpperCase();const T=TT();if(c===T.code){F.classCode=c;saveF();render();toast(`Linked to ${T.name} (demo)`)}else toast('That class code was not found')}});
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='hwphoto'){t.value='';if(!S.set.notebook)return;ev('photo',{src:'homework',kept:0});const q=pick(['Riya has 24 sweets and shares them equally among 4 friends. How many does each friend get?','345 + 278','6 × 47','3/4 + 1/8']);$('#hwin').value=q;runHelper(q,'photo (demo)');toast('Demo: the photo was not read. Pip used a sample question.')}
  else if(t.id==='xphoto'){t.value='';if(!S.set.notebook)return;ev('photo',{src:'xray',kept:0});const n=pick(NB);showX(n,doXray(n.a,n.op,n.b,n.given,'photo (demo)'));toast('Demo: the photo was not read. Pip used a sample page.')}
  else if(t.id==='tsbsk'){TSB={sk:t.value,p:gen(t.value,2),show:0};render()}});
setInterval(()=>{try{flushEv()}catch(e){}},5000);
