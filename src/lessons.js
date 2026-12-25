/* ---------- recorded video lessons, one per skill ---------- */
// In this build each lesson is an animated, narrated walkthrough generated from the skill's own worked example.
// To use real recordings, put an https video address against a skill id here; the player then shows that video instead.
const LESSON_SRC={};
function lessonTutor(s){const pool=liveTutors().filter(t=>t.cls[0]<=s.cls&&t.cls[1]>=s.cls);const i=SK.indexOf(s)%Math.max(1,pool.length);return pool[i]||TUTORS[0]}
function lessonScript(id){const s=SKM[id];const p=gen(id,2);const t=lessonTutor(s);const tag=Object.values(p.mis||{}).find(m=>m&&m!=='offbyone')||Object.values(p.mis||{})[0];
  const sc=[{k:'title',say:`Hello! I'm ${first(t)}. In this lesson we'll learn ${s.n.toLowerCase()}.`},
   {k:'prob',say:`Here is our question. ${p.text}`,p},
   ...p.hints.map((h,i)=>({k:'step',n:i+1,say:h,p})),
   {k:'ans',say:`${p.why} So the answer is ${p.ans}.`,p}];
  if(tag&&MIS[tag])sc.push({k:'tip',say:`Watch out for one common mistake: ${MIS[tag].n.toLowerCase()}. ${MIS[tag].nudge}`,mis:MIS[tag]});
  sc.push({k:'end',say:`Now it's your turn. Try a quest on ${s.n.toLowerCase()}, and Pip will help if you get stuck.`});
  return {id,s,t,sc}}
let LP=null;
function lessonMins(id){return Math.max(2,Math.round(lessonScript(id).sc.reduce((a,x)=>a+x.say.split(' ').length,0)/150*60/60+1))}
function vLessons(){const cls=S.profile.cls,list=classSkills(cls);const r=recommend();const lands={};for(const s of list)(lands[s.st]=lands[s.st]||[]).push(s);
  const card=s=>{const w=(S.vid||{})[s.id];return `<button class="lcard" data-act="lesson" data-arg="${s.id}" style="--lc:${LANDS[s.st].c}"><span class="lthumb">${tutorSVG(lessonTutor(s),{cls:'tav sm'})}<i>▶</i></span><span><b>${esc(s.n)}</b><small>${esc(first(lessonTutor(s)))} · about ${lessonMins(s.id)} min${w&&w.done?' · watched':''}</small></span></button>`};
  return `<section class="lhero"><div><p class="mut">Video lessons · Class ${cls}</p><h1>Watch, then play</h1><p>Short lessons ${STAFF_SCREENS?'by our tutors ':''}for every skill on your map. Each one ends with a quest so you can try it yourself.</p>
   <div class="btns"><button class="big" data-act="lesson" data-arg="${r.s.id}">Watch: ${esc(r.s.n)}</button></div></div>${tutorSVG(lessonTutor(r.s),{cls:'tav xl'})}</section>
   ${Object.entries(lands).map(([st,l])=>`<h2 class="sec">${esc(LANDS[st].n)}</h2><div class="lgrid">${l.map(card).join('')}</div>`).join('')}
   <p class="mut small sec">These lessons are animated walkthroughs built from the app's worked examples, voiced by your device.${STAFF_SCREENS?' Recorded tutor videos can replace them skill by skill.':''}</p>`}
function vLesson(){if(!LP)return vLessons();const L=LP.L,x=L.sc[LP.i];const src=LESSON_SRC[L.id];
  const body=src?`<video src="${esc(src)}" controls playsinline class="lvid"></video>`:sceneHTML(L,x);
  return `<section class="lesson" style="--lc:${LANDS[L.s.st].c}"><div class="qtop"><button class="ghost sm" data-act="lclose">Back to lessons</button><b>${esc(L.s.n)}</b><span class="mut small">with ${esc(L.t.name)}</span></div>
   <div class="lstage" id="lstage"><div class="lscene" id="lscene">${body}</div><div class="lpip" id="lpip">${tutorSVG(L.t,{bg:'#1b2546'})}<span>${esc(first(L.t))}</span></div>
    <div class="lcap" id="lcap" ${LP.cap?'':'hidden'}>${esc(x.say)}</div></div>
   <div class="lbar" aria-hidden="true">${L.sc.map((_,i)=>`<i class="${i<LP.i?'d':i===LP.i?'c':''}"></i>`).join('')}</div>
   <div class="btns lctl"><button class="ghost sm" data-act="lprev" ${LP.i?'':'disabled'}>Back</button><button data-act="lplay">${LP.play?'Pause':'Play'}</button><button class="ghost sm" data-act="lnext" ${LP.i<L.sc.length-1?'':'disabled'}>Next</button>
    <button class="ghost sm" data-act="lcap">${LP.cap?'Hide':'Show'} captions</button><button class="ghost sm" data-act="lsnd">Sound ${LP.snd?'on':'off'}</button>
    <button class="ghost sm" data-act="lspeed">Speed ${LP.sp}×</button>${LP.i===L.sc.length-1?`<button class="big" data-act="play" data-arg="${L.id}">Play the quest</button>`:''}</div></section>`}
function sceneHTML(L,x){const P=x.p;
  if(x.k==='title')return `<div class="ltitle"><small>${esc(LANDS[L.s.st].n)} · Class ${L.s.cls}</small><h2>${esc(L.s.n)}</h2></div>`;
  if(x.k==='tip')return `<div class="ltip"><b>Watch out</b><p>${esc(x.mis.n)}</p><p class="small">${esc(x.mis.fix)}</p></div>`;
  if(x.k==='end')return `<div class="ltitle"><h2>Your turn!</h2><p>Play the quest to practise ${esc(L.s.n.toLowerCase())}.</p></div>`;
  const steps=L.sc.filter(y=>y.k==='step'&&y.n<=(x.k==='ans'?9:x.k==='step'?x.n:0));
  return `<div class="lwork"><p class="lq">${esc(P.text)}</p>${P.vis?`<div class="lvis">${P.vis}</div>`:''}<ol class="lsteps">${steps.map(y=>`<li>${esc(y.say)}</li>`).join('')}</ol>${x.k==='ans'?`<p class="lans">Answer: <b>${esc(P.ans)}</b></p>`:''}</div>`}
let lT=null,mouthT=null;
function lessonStart(id){LP={L:lessonScript(id),i:0,play:true,cap:true,snd:true,sp:1};S.vid=S.vid||{};S.vid[id]=Object.assign(S.vid[id]||{},{t:Date.now(),n:((S.vid[id]||{}).n||0)+1});save();render('lesson');lessonGo()}
function lessonGo(){clearTimeout(lT);if(!LP||VIEW!=='lesson')return;const x=LP.L.sc[LP.i];const dur=Math.max(3200,x.say.split(' ').length*400)/LP.sp;
  if(LP.play){if(LP.snd)speak(x.say);talk('#lpip svg',dur);lT=setTimeout(()=>{if(!LP||VIEW!=='lesson')return;if(LP.i<LP.L.sc.length-1){LP.i++;render();lessonGo()}else{LP.play=false;S.vid[LP.L.id].done=1;save();render()}},dur+500)}}
function talk(sel,dur){clearInterval(mouthT);const end=Date.now()+dur;let k=0;mouthT=setInterval(()=>{const m=document.querySelector(sel+' .mouth');if(!m||Date.now()>end){if(m){m.setAttribute('ry','1.6');m.setAttribute('rx','6')}clearInterval(mouthT);return}
  const o=[0,2,1,3,0,2][k++%6];m.setAttribute('ry',String(1.6+o*3));m.setAttribute('rx',String(6+o*1.5))},130)}
function lessonStop(){clearTimeout(lT);clearInterval(mouthT);try{speechSynthesis.cancel()}catch(e){}}
