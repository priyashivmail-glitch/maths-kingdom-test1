/* ---------- live class: video tiles, shared whiteboard, problems, chat, demo tutor ---------- */
// Transport: BroadcastChannel joins tabs on one device; the claude.ai `room` capability joins devices inside claude.ai.
// Video: WebRTC with each device's camera where the browser allows it (the hosted app). STUN only; going live needs TURN + an SFU.
let CALL=null,MSGN=0;const CALLID=Math.random().toString(36).slice(2,10);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const PENS=['#1d2340','#e0453a','#2f74e0','#1d8f4e'];
function humanTutor(){return CALL&&Object.values(CALL.peers).some(p=>p.role==='tutor')}
async function joinCall(id,role){if(!STAFF_SCREENS)return;// no class, camera or microphone while the staff screens are hidden
  const b=bk(id);if(!b)return;if(CALL)leaveCall(true);lessonStop();
  const t=TM[b.tutor];CALL={b,role,name:role==='tutor'?t.name:role==='parent'?'Grown-up':kidName(b.kid),peers:{},strokes:[],prob:null,hint:0,ev:[],t0:Date.now(),mic:true,cam:true,sim:null,local:null,pc:null,seen:new Set(),pen:PENS[role==='tutor'?1:0],marks:{},done:false};
  if(role==='kid'&&b.kid!==ACTIVE)useKid(b.kid);
  b.joined=b.joined||{};b.joined[role]=b.joined[role]||Date.now();saveF();render('call');boardInit();
  CALL.tick=setInterval(callTick,1000);await startMedia();if(!CALL)return;openTransport();
  if(role==='tutor')sysMsg(`You are teaching ${b.type==='group'?'a small group':kidName(b.kid)}. Push problems from the tools panel; the class is recorded.`);
  if(role==='kid')sysMsg(`Waiting for ${first(t)} to join. In this demo you can also start straight away with a demo tutor.`)}
function callStatus(){const t=TM[CALL.b.tutor];if(CALL.sim)return 'Demo tutor';const h=Object.values(CALL.peers);if(CALL.role==='tutor')return h.some(p=>p.role==='kid')?`${kidName(CALL.b.kid)} is here`:`Waiting for ${kidName(CALL.b.kid)}`;return humanTutor()?`${first(t)} is here`:`Waiting for ${first(t)}`}
function vCall(){if(!CALL)return `<section class="card center"><h1>No class open</h1><button data-act="go" data-arg="${ROLE==='tutor'?'tday':ROLE==='parent'?'sessions':'classes'}">Back</button></section>`;
  const b=CALL.b,t=TM[b.tutor],sk=SKM[b.skill],g=b.group?GM[b.group]:null,me=CALL.role;
  if(CALL.done)return callSummary();
  const remoteName=me==='tutor'?kidName(b.kid):t.name;
  return `<section class="call" data-role="${me}"><div class="rec"><span class="rdot"></span> Recording · grown-ups can watch this class <span class="mut2" id="ctimer">0:00</span><span class="cstat" id="cstat">${esc(callStatus())}</span></div>
  <div class="cgrid"><div class="cvids">
   <div class="vtile main" id="vremote"><video id="vrem" playsinline autoplay></video><div class="vph" id="vremph">${me==='tutor'?petSVG({stage:2,color:(KIDS[b.kid]||S).wear.color}):tutorSVG(t,{bg:'#1b2546'})}<p id="vremmsg">${esc(callStatus())}</p></div><span class="vname">${esc(remoteName)}${me==='tutor'?'':' · tutor'}</span><div class="vcap" id="vcap" hidden></div></div>
   <div class="vrow"><div class="vtile self" id="vself"><video id="vlocal" muted playsinline autoplay></video><div class="vph">${me==='tutor'?tutorSVG(t,{bg:'#1b2546'}):me==='parent'?'<b class="gup">G</b>':petSVG({stage:1})}<p id="vselfmsg">${me==='parent'?'Watching':'Camera starting…'}</p></div><span class="vname">You</span></div>
   ${g?Array.from({length:g.others},(_,i)=>`<div class="vtile mate"><div class="vph"><b class="gup">${'RSKT'[i]}</b><p>Classmate (sample)</p></div></div>`).join(''):''}</div>
   <div class="cctl">${me!=='parent'?`<button class="ghost sm" data-act="cmic" id="bmic">Mute</button><button class="ghost sm" data-act="ccam" id="bcam">Camera off</button>`:''}${me==='kid'?`<button class="ghost sm" data-act="chand" id="bhand">Raise hand</button>`:''}
    ${me==='kid'?`<button class="sm" data-act="csim" id="bsim">Start with demo tutor</button>`:''}${me==='tutor'?`<button class="sm danger" data-act="cend">End class</button>`:`<button class="sm danger" data-act="cleave">Leave</button>`}</div>
   <p class="mut small">${b.type==='group'?esc(g.title)+' · ':''}Focus: ${esc(sk.n)} · ${b.dur} min · <a href="#" data-act="cinfo">How video works here</a></p><div id="cinfo" class="strip small" hidden></div></div>
  <div class="cboard"><div class="btool">${PENS.map(c=>`<button class="pen ${c===CALL.pen?'on':''}" data-act="cpen" data-arg="${c}" style="--sw:${c}" aria-label="Pen colour"></button>`).join('')}<button class="ghost sm" data-act="cpen" data-arg="erase">Eraser</button><button class="ghost sm" data-act="cclear">Clear board</button></div>
   <canvas id="board" aria-label="Shared whiteboard"></canvas><div id="cprob" class="cprob" hidden></div></div>
  <div class="cside">${me==='tutor'?tutorTools():''}<div class="card cchat"><h3>Class chat</h3><p class="mut small">Saved with the class. Phone numbers, emails and links are blocked.</p><div id="clog" class="chat"></div>
   <form id="cchatf" class="chatf"><input id="cchatin" maxlength="200" autocomplete="off" placeholder="Type a message" aria-label="Message"><button>Send</button></form>
   ${me==='kid'?`<div class="quick"><button class="ghost sm" data-act="cquick" data-arg="I don't get it">I don't get it</button><button class="ghost sm" data-act="cquick" data-arg="Got it!">Got it!</button><button class="ghost sm" data-act="cquick" data-arg="Can you show me again?">Show me again</button></div>`:''}</div></div></div></section>`}
function tutorTools(){const b=CALL.b,cls=(KIDS[b.kid]&&KIDS[b.kid].profile.cls)||SKM[b.skill].cls;return `<div class="card ttools"><h3>Tutor tools</h3>
  <label>Skill<select id="tsk">${SK.filter(s=>s.cls===cls).map(s=>`<option value="${s.id}" ${s.id===b.skill?'selected':''}>${esc(s.n)}</option>`).join('')}</select></label>
  <div class="seg" id="tdiff">${[1,2,3].map(d=>`<button type="button" class="${d===2?'on':''}" data-act="tdiff" data-arg="${d}">Level ${d}</button>`).join('')}</div>
  <div class="btns"><button class="sm" data-act="tpush">Push a problem</button><button class="ghost sm" data-act="thint">Send a hint</button><button class="ghost sm" data-act="twork">Worked example</button></div>
  <div id="tans" class="strip small">No problem on the board yet.</div><button class="ghost sm" data-act="tbriefc">Open the child's brief</button></div>`}

/* ---------- transport ---------- */
function openTransport(){const name='class-'+CALL.b.id;const tr={bc:null,room:null};CALL.tr=tr;
  try{const bc=new BroadcastChannel('mk-'+name);bc.onmessage=e=>onMsg(e.data);tr.bc=bc}catch(e){}
  send('hello',{cam:!!CALL.local});
  use('room').then(async r=>{if(!r||!CALL||CALL.tr!==tr)return;try{const rm=typeof r.join==='function'?await r.join(name):r;if(!CALL||CALL.tr!==tr){rm.leave&&rm.leave();return}tr.room=rm;
    rm.on('m',(a,c)=>onMsg(a&&a.type?a:c&&c.type?c:a&&a.data));send('hello',{cam:!!CALL.local})}catch(e){}})}
function send(type,d){if(!CALL||!CALL.tr)return;const m={id:CALLID+'-'+(++MSGN),bk:CALL.b.id,type,d:d||{},from:CALLID,role:CALL.role,name:CALL.name,t:Date.now()};
  try{CALL.tr.bc&&CALL.tr.bc.postMessage(m)}catch(e){}try{CALL.tr.room&&CALL.tr.room.emit('m',m)}catch(e){}}
function onMsg(m){if(!CALL||!m||typeof m!=='object'||m.bk!==CALL.b.id||m.from===CALLID||typeof m.type!=='string')return;if(m.id){if(CALL.seen.has(m.id))return;CALL.seen.add(m.id)}
  const d=(m.d&&typeof m.d==='object')?m.d:{},role=['kid','tutor','parent'].includes(m.role)?m.role:'kid',nm=String(m.name||'').slice(0,40);
  switch(m.type){
   case 'hello':{const isNew=!CALL.peers[m.from];CALL.peers[m.from]={role,name:nm,t:Date.now()};if(!d.reply)send('hello',{reply:1,cam:!!CALL.local});
     if(isNew)sysMsg(`${nm||'Someone'} joined${role==='parent'?' to watch':''}.`);if(role==='tutor'&&CALL.sim){stopSim();sysMsg('Your real tutor has joined, so the demo tutor has stepped out.')}
     if(CALL.role==='tutor'&&CALL.prob)send('prob',probMsg(CALL.prob));if(CALL.strokes.length&&CALL.role==='tutor')send('board',{s:CALL.strokes.slice(-300)});statusUI();maybeRTC();break}
   case 'bye':delete CALL.peers[m.from];sysMsg(`${nm||'Someone'} left.`);statusUI();break;
   case 'chat':addMsg(role,String(d.x||'').slice(0,200),nm);break;
   case 'stroke':if(validStroke(d.s)){CALL.strokes.push(d.s);drawStroke(d.s)}break;
   case 'board':if(Array.isArray(d.s)&&!CALL.strokes.length){d.s.filter(validStroke).forEach(s=>CALL.strokes.push(s));redraw()}break;
   case 'clear':CALL.strokes=[];redraw();break;
   case 'prob':if(CALL.role!=='tutor')showProb({pid:String(d.pid||''),text:String(d.text||'').slice(0,300),vis:safeSVG(d.vis),kind:d.kind==='mc'?'mc':'num',choices:Array.isArray(d.choices)?d.choices.slice(0,6).map(c=>String(c).slice(0,20)):[]});break;
   case 'ans':if(CALL.role==='tutor'&&CALL.prob&&d.pid===CALL.prob.pid)gotAnswer(String(d.x||'').slice(0,20),nm);break;
   case 'mark':if(CALL.role!=='tutor')markUI(!!d.ok,String(d.why||'').slice(0,200));break;
   case 'hint':if(CALL.role!=='tutor')hintUI(String(d.x||'').slice(0,200));break;
   case 'hand':sysMsg(`${nm} ${d.up?'raised a hand':'lowered their hand'}.`);if(CALL.role==='tutor'&&d.up)toast(`${nm} raised a hand`);break;
   case 'rtc':handleRTC(m.from,d);break;
   case 'end':if(CALL.role!=='tutor'){sysMsg('The tutor ended the class.');finishCall(false)}break}}

/* ---------- camera and peer video ---------- */
async function startMedia(){const msg=$('#vselfmsg');if(CALL.role==='parent')return;
  try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('none');
    const st=await Promise.race([navigator.mediaDevices.getUserMedia({video:{width:640,height:360},audio:true}),sleep(8000).then(()=>{throw new Error('slow')})]);
    if(!CALL){st.getTracks().forEach(x=>x.stop());return}CALL.local=st;const v=$('#vlocal');if(v){v.srcObject=st;$('#vself').classList.add('on')}}
  catch(e){CALL.noCam=true;if(msg)msg.textContent='Camera not available here'}}
function rtcOK(){return typeof RTCPeerConnection==='function'}
function maybeRTC(){if(!CALL||!rtcOK()||CALL.pc||CALL.role!=='tutor')return;const kid=Object.entries(CALL.peers).find(([,p])=>p.role==='kid');if(!kid)return;CALL.rpeer=kid[0];const pc=makePC();if(!pc)return;
  pc.createOffer().then(o=>pc.setLocalDescription(o)).then(()=>send('rtc',{to:CALL.rpeer,sdp:pc.localDescription.toJSON()})).catch(()=>{})}
function makePC(){let pc;try{pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]})}catch(e){CALL.rtcFail=1;return null}CALL.pc=pc;
  if(CALL.local)CALL.local.getTracks().forEach(t=>pc.addTrack(t,CALL.local));else{try{pc.addTransceiver('video',{direction:'recvonly'});pc.addTransceiver('audio',{direction:'recvonly'})}catch(e){}}
  pc.onicecandidate=e=>{if(e.candidate)send('rtc',{to:CALL.rpeer,ice:e.candidate.toJSON()})};
  pc.ontrack=e=>{const v=$('#vrem');if(v&&e.streams&&e.streams[0]){v.srcObject=e.streams[0];$('#vremote').classList.add('on')}};
  pc.onconnectionstatechange=()=>{if(!CALL)return;const s=pc.connectionState;if(s==='connected')sysMsg('Video connected.');if(s==='failed')sysMsg('Video could not connect on this network. Board, problems and chat still work.')};return pc}
async function handleRTC(from,d){if(!CALL||d.to!==CALLID||!rtcOK())return;try{
  if(d.sdp&&d.sdp.type==='offer'){CALL.rpeer=from;if(!CALL.pc&&!makePC())return;await CALL.pc.setRemoteDescription(d.sdp);const a=await CALL.pc.createAnswer();await CALL.pc.setLocalDescription(a);send('rtc',{to:from,sdp:CALL.pc.localDescription.toJSON()})}
  else if(d.sdp&&d.sdp.type==='answer'&&CALL.pc)await CALL.pc.setRemoteDescription(d.sdp);
  else if(d.ice&&CALL.pc)await CALL.pc.addIceCandidate(d.ice)}catch(e){}}

/* ---------- whiteboard ---------- */
function validStroke(s){return s&&typeof s==='object'&&(s.k==='t'?typeof s.s==='string'&&s.s.length<=120&&isFinite(s.x)&&isFinite(s.y):Array.isArray(s.p)&&s.p.length<=2000)&&/^(#[0-9a-f]{6}|erase)$/i.test(String(s.c))}
function boardInit(){const c=$('#board');if(!c)return;CALL.cv=c;const fit=()=>{if(!CALL||!document.body.contains(c))return;const r=c.getBoundingClientRect(),dpr=window.devicePixelRatio||1;c.width=Math.max(300,r.width*dpr);c.height=Math.max(200,r.height*dpr);redraw()};
  CALL.ro=new ResizeObserver(fit);CALL.ro.observe(c);fit();let cur=null;
  const pt=e=>{const r=c.getBoundingClientRect();return [+((e.clientX-r.left)/r.width).toFixed(4),+((e.clientY-r.top)/r.height).toFixed(4)]};
  c.addEventListener('pointerdown',e=>{if(CALL.role==='parent')return;c.setPointerCapture(e.pointerId);cur={c:CALL.pen,w:CALL.pen==='erase'?.03:.006,p:[pt(e)]}});
  c.addEventListener('pointermove',e=>{if(!cur)return;cur.p.push(pt(e));drawStroke({c:cur.c,w:cur.w,p:cur.p.slice(-2)})});
  const up=()=>{if(!cur)return;if(cur.p.length===1)cur.p.push([cur.p[0][0]+.001,cur.p[0][1]]);CALL.strokes.push(cur);send('stroke',{s:cur});cur=null};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
function drawStroke(s){const c=CALL&&CALL.cv;if(!c)return;const x=c.getContext('2d');const W=c.width,H=c.height;
  if(s.k==='t'){x.fillStyle=s.c==='erase'?'#fff':s.c;x.font=`600 ${Math.round((s.z||.055)*H)}px 'Baloo 2',system-ui,sans-serif`;x.textBaseline='top';x.fillText(s.s,s.x*W,s.y*H,W*(1-s.x)-8);return}
  x.lineCap='round';x.lineJoin='round';x.strokeStyle=s.c==='erase'?'#fffdf6':s.c;x.lineWidth=Math.max(2,s.w*W);x.beginPath();s.p.forEach(([a,b],i)=>i?x.lineTo(a*W,b*H):x.moveTo(a*W,b*H));x.stroke()}
function redraw(){const c=CALL&&CALL.cv;if(!c)return;const x=c.getContext('2d');x.fillStyle='#fffdf6';x.fillRect(0,0,c.width,c.height);x.strokeStyle='#efe6cf';x.lineWidth=1;for(let y=c.height/12;y<c.height;y+=c.height/12){x.beginPath();x.moveTo(0,y);x.lineTo(c.width,y);x.stroke()}CALL.strokes.forEach(drawStroke)}
function boardText(s,line,col){const st={k:'t',s:String(s).slice(0,120),x:.04,y:.05+line*.085,c:col||'#2f74e0',z:.055};CALL.strokes.push(st);drawStroke(st);send('stroke',{s:st})}
function snapshot(){try{const c=CALL.cv,o=document.createElement('canvas');o.width=360;o.height=Math.round(360*c.height/c.width);o.getContext('2d').drawImage(c,0,0,o.width,o.height);return o.toDataURL('image/jpeg',.55)}catch(e){return ''}}
async function workedExample(id){const p=gen(id,1);const lines=[`Example: ${p.text}`].concat(p.hints.map((h,i)=>`${i+1}. ${h}`)).concat([`So: ${p.why}`]);
  CALL.strokes=[];redraw();send('clear');for(let i=0;i<lines.length&&CALL;i++){boardText(lines[i],i,i===0?'#1d2340':i===lines.length-1?'#1d8f4e':'#2f74e0');await sleep(900)}}

/* ---------- problems ---------- */
function probMsg(P){return {pid:P.pid,text:P.text,vis:P.vis||'',kind:P.kind,choices:P.choices||[]}}
function pushProb(p){CALL.prob=Object.assign({pid:'p'+(++MSGN)},p);CALL.hint=0;if(CALL.role==='tutor'){send('prob',probMsg(CALL.prob));const el=$('#tans');if(el)el.innerHTML=`<b>On the board:</b> ${esc(p.text)}<br>Answer: <b>${esc(p.ans)}</b> · waiting for the child…`}
  else showProb(Object.assign({},probMsg(CALL.prob),{vis:p.vis||''}))}
function showProb(P){CALL.kprob=P;CALL.kans='';const el=$('#cprob');if(!el)return;el.hidden=false;
  el.innerHTML=`<p class="qlabel">Problem from your tutor</p><p class="cq">${esc(P.text)}</p>${P.vis?`<div class="qvis">${P.vis}</div>`:''}
   ${P.kind==='mc'?`<div class="choices">${P.choices.map(c=>`<button class="choice" data-act="csel" data-arg="${esc(c)}">${esc(c)}</button>`).join('')}</div>`:`<form id="cansf" class="row-f"><input id="cansin" inputmode="decimal" autocomplete="off" aria-label="Your answer" placeholder="Your answer"><button>Send answer</button></form>`}
   <div id="cfb" class="say"></div>`}
function sendAnswer(x){x=String(x).trim();if(!x||!CALL.kprob)return;$('#cfb').textContent='Sent. Waiting for your tutor…';$('#cfb').className='say';
  if(CALL.sim&&CALL.sim.wait){CALL.sim.wait(x);return}send('ans',{pid:CALL.kprob.pid,x})}
function gotAnswer(x,nm){const P=CALL.prob;const ok=same(x,P.ans);CALL.ev.push({t:Date.now(),k:'prob',x:P.text.slice(0,90),a:x,ok:ok?1:0,s:P.skill});
  const el=$('#tans');if(el)el.innerHTML=`<b>${esc(nm||'Child')} answered ${esc(x)}</b> · ${ok?'correct':'not yet'} (answer ${esc(P.ans)})${!ok&&P.mis&&P.mis[x]?`<br>Likely: ${esc(MIS[P.mis[x]].n)}`:''}`;
  send('mark',{ok,why:ok?P.why:''})}
function markUI(ok,why){const el=$('#cfb');if(!el)return;el.className='say '+(ok?'ok':'no');el.textContent=ok?`Correct! ${why}`:'Not quite. Have another look, your tutor will help.';if(ok){S.stars+=2;save()}}
function hintUI(x){const el=$('#cfb');if(el){el.className='say';el.textContent='Hint: '+x}}

/* ---------- chat ---------- */
function sysMsg(x){addMsg('sys',x,'')}
function addMsg(role,x,nm){if(!CALL)return;if(role!=='sys'){CALL.b.chat.push({who:role,x,t:Date.now()});if(CALL.b.chat.length>200)CALL.b.chat.shift()}
  const c=$('#clog');if(!c)return;const d=document.createElement('div');d.className='msg '+(role===CALL.role?'kid':role==='sys'?'sys':'pip');d.textContent=(role==='sys'||role===CALL.role?'':(nm||role)+': ')+x;c.appendChild(d);c.scrollTop=c.scrollHeight;
  if(role==='tutor'&&CALL.role!=='tutor'){const cap=$('#vcap');if(cap){cap.hidden=false;cap.textContent=x}}}
function chatSend(x){x=String(x||'').trim().slice(0,200);if(!x||!CALL)return;const bad=piiCheck(x);
  if(bad){sysMsg(`That message was not sent: it looks like ${bad}. Sharing contact details is not allowed in class, and a grown-up can see this.`);logFlag({kind:'chat',why:bad,bk:CALL.b.id,kid:CALL.b.kid,role:CALL.role,x:x.replace(/\d/g,'•').slice(0,80)});return}
  addMsg(CALL.role,x,CALL.name);send('chat',{x});if(CALL.sim)simChat(x)}

/* ---------- demo tutor (a simulation so the class can be tried without a second person) ---------- */
async function startSim(){if(!CALL||CALL.sim||humanTutor())return;const b=CALL.b,t=TM[b.tutor],sk=SKM[b.skill];CALL.sim={t};statusUI();
  const ph=$('#vremph');if(ph){ph.querySelector('p').textContent='Demo tutor (simulation)';$('#vremote').classList.add('sim')}const bs=$('#bsim');if(bs)bs.hidden=true;
  const say=async x=>{if(!CALL||!CALL.sim)throw new Error('stop');addMsg('tutor',x,first(t));speak(x);const dur=Math.max(2200,x.split(' ').length*380);talk('#vremph svg',dur);await sleep(dur+300);if(!CALL||!CALL.sim)throw new Error('stop')};
  const ask=ms=>new Promise(res=>{const to=setTimeout(()=>{if(CALL&&CALL.sim)CALL.sim.wait=null;res(null)},ms);CALL.sim.wait=x=>{clearTimeout(to);CALL.sim.wait=null;res(x)}});
  try{await say(`Namaste ${kidName(b.kid)}! I'm ${first(t)}. Today we're working on ${sk.n.toLowerCase()}.`);
    await say('First, watch me solve one on the board.');await workedExample(sk.id);await say('Did you see each step? Now you try.');
    let right=0;for(let i=0;i<3;i++){const p=gen(sk.id,Math.min(3,i+1));CALL.sim.p=p;pushProb(p);await say(i?'Here is the next one.':'Send me your answer when you are ready.');
      let x=await ask(75000);if(x===null){await say(`Take your time. Here's a hint: ${p.hints[0]}`);x=await ask(60000)}
      if(x===null){CALL.ev.push({t:Date.now(),k:'prob',x:p.text.slice(0,90),a:'',ok:0,s:sk.id});await say(`Let's look at it together. ${p.why}`);continue}
      const ok=same(x,p.ans);CALL.ev.push({t:Date.now(),k:'prob',x:p.text.slice(0,90),a:x,ok:ok?1:0,s:sk.id});markUI(ok,ok?p.why:'');
      if(ok){right++;await say(pick(['Excellent!','Well done!','Super, that is right!'])+' '+p.why)}
      else{const tag=p.mis&&Object.keys(p.mis).find(k=>same(k,x));await say(tag?MIS[p.mis[tag]].nudge:p.hints[1]||p.hints[0]);const y=await ask(60000);
        if(y!==null&&same(y,p.ans)){right++;CALL.ev.push({t:Date.now(),k:'prob',x:p.text.slice(0,90),a:y,ok:1,s:sk.id,r:1});markUI(true,p.why);await say('Yes! You fixed it yourself. That is how we learn.')}else await say(`Good try. ${p.why}`)}}
    CALL.b.hw=sk.id;await say(`Great work today, you got ${right} of 3. Your homework is two short quests on ${sk.n.toLowerCase()}. See you next time!`);
    CALL.b.notes={did:`Worked example and three problems on ${sk.n.toLowerCase()}.`,well:right>=2?'Solved most problems and explained answers in chat.':'Kept trying after mistakes.',next:`Homework: two quests on ${sk.n.toLowerCase()}.`,by:'demo',at:Date.now()};
    finishCall(true)}catch(e){}}
function simChat(x){if(!CALL||!CALL.sim)return;const m=x.toLowerCase(),p=CALL.sim.p;setTimeout(()=>{if(!CALL||!CALL.sim)return;let r;
  if(/don.?t|help|stuck|hint|again|show/.test(m))r=p?`Here's a hint: ${p.hints[Math.min(2,CALL.hint++)]}`:'Watch the board, I will show you step by step.';
  else if(/got it|yes|ok/.test(m))r='Great! Send me your answer when you are ready.';else if(m.includes('?'))r='Good question! Try the first step and tell me what you get.';else r='I see! Keep going.';
  addMsg('tutor',r,first(CALL.sim.t));speak(r)},900)}
function stopSim(){if(CALL&&CALL.sim){if(CALL.sim.wait)CALL.sim.wait=null;CALL.sim=null;try{speechSynthesis.cancel()}catch(e){}const r=$('#vremote');if(r)r.classList.remove('sim')}}

/* ---------- ending ---------- */
function callTick(){if(!CALL)return;const s=Math.floor((Date.now()-CALL.t0)/1000);const el=$('#ctimer');if(el)el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  if(!CALL.over&&Date.now()>CALL.b.start+CALL.b.dur*MIN&&!CALL.b.demoNow){CALL.over=1;sysMsg('Class time is up. The tutor can end the class.')}}
function statusUI(){const t=callStatus();const a=$('#cstat'),b=$('#vremmsg');if(a)a.textContent=t;if(b&&!CALL.sim)b.textContent=t}
function cleanup(){if(!CALL)return;clearInterval(CALL.tick);try{CALL.ro&&CALL.ro.disconnect()}catch(e){}if(CALL.local)CALL.local.getTracks().forEach(t=>t.stop());try{CALL.pc&&CALL.pc.close()}catch(e){}
  send('bye');try{CALL.tr.bc&&CALL.tr.bc.close()}catch(e){}try{CALL.tr.room&&CALL.tr.room.leave&&CALL.tr.room.leave()}catch(e){}stopSim();clearInterval(mouthT)}
function finishCall(complete){if(!CALL||CALL.done)return;const b=CALL.b;b.ev=(b.ev||[]).concat(CALL.ev);const snap=snapshot();if(snap)b.board=snap;b.dur_actual=Math.max(1,Math.round((Date.now()-CALL.t0)/MIN));
  if(complete||CALL.role==='tutor'){b.status='done';b.ended=Date.now()}
  if(CALL.role==='kid'&&!b.stars&&(complete||b.status==='done')){b.stars=1;S.stars+=20;save()}
  saveF();CALL.done=true;CALL.summary={n:CALL.ev.length,c:CALL.ev.filter(e=>e.ok).length};const role=CALL.role;cleanup();
  if(role==='tutor'){const id=b.id;CALL=null;ARG=id;render('tnotes');return}render()}
function leaveCall(silent){if(!CALL)return;if(CALL.role==='tutor'&&!silent){send('end');finishCall(true);return}
  if(CALL.ev.length||CALL.sim){finishCall(false);return}cleanup();CALL=null;if(!silent)render(ROLE==='parent'?'sessions':'classes')}
function callSummary(){const b=CALL.b,s=CALL.summary,t=TM[b.tutor];const hw=b.hw&&SKM[b.hw];
  return `<section class="card center summary">${CALL.role==='kid'?petSVG({mood:'happy'}):tutorSVG(t,{cls:'tav xl'})}<h1>${b.status==='done'?'Class finished!':'You left the class'}</h1>
   <div class="tiles"><div><b>${s.c}/${s.n}</b>problems right</div><div><b>${b.dur_actual||1} min</b>in class</div>${CALL.role==='kid'&&b.stars?'<div><b>+20</b>stars</div>':''}</div>
   ${b.notes?`<div class="teach"><b>${esc(first(t))}'s note:</b> ${esc(b.notes.next)}</div>`:''}
   <div class="btns">${hw&&CALL.role==='kid'?`<button class="big" data-act="play" data-arg="${hw.id}">Do the homework quest</button>`:''}<button class="ghost" data-act="cdone">${CALL.role==='parent'?'Back to classes':'Back to my classes'}</button></div></section>`}
