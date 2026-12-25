/* ---------- actions for accounts, lessons, tutors and live classes ---------- */
let WHOGO='parent',TDIFF=2;
function inline(sel,html){const el=$(sel);if(el)el.innerHTML=html}
Object.assign(ACT,{
 who(){if(CALL)leaveCall(true);WHO='';ROLE='';PARENT_OK=false;Q=null;saveLocal();render('who')},
 whoback(){WHO='';render('who')},
 kidgo(id){useKid(id);ROLE='kid';PARENT_OK=false;saveLocal();render('map')},
 addkid(){WHO='addkid';render('who')},parentgo(){WHO='pin';WHOGO='parent';render('who')},opsgo(){WHO='pin';WHOGO='ops';render('who')},tutorgo(){WHO='tutor';render('who')},
 tsign(id){if(!approved(id))return;ROLE='tutor';TUTOR_ID=id;WHO='';saveLocal();render('tday');toast(`Signed in as ${TM[id].name} (demo)`)},
 demofam(){seedDemo(($('#s_name')&&$('#s_name').value.trim())||'');ROLE='';WHO='';PARENT_OK=false;saveLocal();render('who');toast('Demo family ready. The parent PIN is 1234.')},
 demofam2(){inline('#famc',`<p><b>Replace your family with the demo family?</b> Your children's progress and classes on this account will be deleted.</p><button class="danger sm" data-act="demofam2yes">Yes, replace</button> <button class="ghost sm" data-act="clr" data-arg="#famc">Keep mine</button>`)},
 demofam2yes(){deleteFamily();seedDemo();WHO='';render('who');toast('Demo family ready. The parent PIN is 1234.')},
 clr(sel){inline(sel,'')},
 lesson(id){if(!SKM[id])return;Q=null;lessonStart(id)},
 lclose(){lessonStop();LP=null;render('lessons')},
 lprev(){if(LP.i>0){LP.i--;render();lessonGo()}},lnext(){if(LP.i<LP.L.sc.length-1){LP.i++;render();lessonGo()}},
 lplay(){LP.play=!LP.play;if(!LP.play)lessonStop();render();if(LP.play){if(LP.i===LP.L.sc.length-1)LP.i=0;render();lessonGo()}},
 lcap(){LP.cap=!LP.cap;render()},lsnd(){LP.snd=!LP.snd;if(!LP.snd)try{speechSynthesis.cancel()}catch(e){}render()},lspeed(){LP.sp=LP.sp===1?1.25:LP.sp===1.25?.75:1;render();lessonGo()},
 join(id){joinCall(id,'kid')},watch(id){joinCall(id,'parent')},tstart(id){joinCall(id,'tutor')},
 cmic(){if(!CALL)return;CALL.mic=!CALL.mic;if(CALL.local)CALL.local.getAudioTracks().forEach(t=>t.enabled=CALL.mic);$('#bmic').textContent=CALL.mic?'Mute':'Unmute'},
 ccam(){if(!CALL)return;CALL.cam=!CALL.cam;if(CALL.local)CALL.local.getVideoTracks().forEach(t=>t.enabled=CALL.cam);$('#bcam').textContent=CALL.cam?'Camera off':'Camera on';$('#vself').classList.toggle('off',!CALL.cam)},
 chand(){CALL.hand=!CALL.hand;send('hand',{up:CALL.hand});$('#bhand').textContent=CALL.hand?'Lower hand':'Raise hand';sysMsg(CALL.hand?'You raised your hand.':'You lowered your hand.');if(CALL.sim&&CALL.hand)simChat('help')},
 csim(){startSim()},cend(){leaveCall(false)},cleave(){leaveCall(false)},
 cdone(){const r=CALL?CALL.role:'kid';CALL=null;render(r==='parent'?'sessions':r==='tutor'?'tday':'classes')},
 cpen(c,b){CALL.pen=c;document.querySelectorAll('.pen').forEach(x=>x.classList.toggle('on',x===b))},
 cclear(){if(!CALL||CALL.role==='parent')return;CALL.strokes=[];redraw();send('clear')},
 csel(x,b){document.querySelectorAll('#cprob .choice').forEach(c=>c.classList.toggle('on',c===b));sendAnswer(x)},
 cquick(x){chatSend(x)},
 cinfo(){const el=$('#cinfo');el.hidden=!el.hidden;el.textContent=`Camera: ${CALL.local?'on':'not available here'}. Peer video: ${rtcOK()?'supported in this browser':'blocked here'}. Inside claude.ai the page cannot use cameras or WebRTC, so the class runs with the shared board, problems and chat, and a drawn tutor tile. In the web app or Android app, the camera works. To try two people with video, open the same class as tutor in a second tab on the same computer. Joining from two different devices outside claude.ai needs a video service, which is part of going live.`},
 tdiff(d,b){TDIFF=+d;document.querySelectorAll('#tdiff button').forEach(x=>x.classList.toggle('on',x===b))},
 tpush(){const id=$('#tsk').value;pushProb(gen(id,TDIFF));sysMsg('Problem sent to the board.')},
 thint(){if(!CALL.prob){toast('Push a problem first');return}const h=CALL.prob.hints[Math.min(2,CALL.hint++)];send('hint',{x:h});sysMsg('Hint sent: '+h)},
 twork(){workedExample($('#tsk').value)},
 tbriefc(){let box=$('#tbriefbox');if(!box){box=document.createElement('div');box.id='tbriefbox';box.className='tbriefbox';$('.ttools').appendChild(box)}else{box.remove();return}ARG=CALL.b.id;box.innerHTML=vTBrief().replace(/<button[^>]*>Back<\/button>/,'')},
 pkid(a){const[id,v]=a.split('|');useKid(id);render(v)},
 ttype(t){TF.type=t;render()},tpage(id){ARG=id;render('tutor')},
 tintro(id){const t=TM[id];const x=`Hi, I'm ${first(t)}. ${t.bio} I teach in ${t.langs.join(', ')}. I look forward to meeting you!`;const el=$('#tintro');el.hidden=false;el.textContent=x;speak(x);talk('.tpage svg',x.split(' ').length*380)},
 slot(t){const st=+t;BK={tutor:ARG,start:st,dur:30,demoNow:st<=Date.now()+2*MIN};render('book')},
 gbook(g){const G=GM[g];BK={tutor:G.tutor,group:g,start:nextAt(G.wd,G.h),dur:G.dur};render('book')},
 bdur(m){const s=$('#b_sk');if(s)BK.skill=s.value;BK.dur=+m;render()},
 bcancel(id){inline('#bc_'+id,`<p><b>Cancel this class?</b> ${bk(id).price?'In the live app the payment is refunded in full.':''}</p><button class="danger sm" data-act="bcancelyes" data-arg="${id}">Yes, cancel</button> <button class="ghost sm" data-act="clr" data-arg="#bc_${id}">Keep it</button>`)},
 bcancelyes(id){cancelBooking(id);render();toast('Class cancelled')},
 ccopy(id){const b=bk(id);copy(`Maths Kingdom class: ${kidName(b.kid)} with ${TM[b.tutor].name}\n${fmtT(b.start)}, ${b.dur} minutes\nFocus: ${SKM[b.skill].n}\nJoin from the Classes tab in Maths Kingdom.`)},
 brate(a){const[id,r]=a.split('|');bk(id).rating=+r;saveF();render();toast('Thanks for rating the class')},
 concern(id){inline('#cc_'+id,`<form class="concf" data-bk="${id}"><label>What worried you? Our safety team reads every report the same day.<textarea id="conc_${id}" rows="3" maxlength="400" required></textarea></label><button class="sm">Send to the safety team</button></form>`)},
 kdel(id){inline('#kdelc',`<p><b>Delete ${esc(kidName(id))} and all their progress and classes?</b> This cannot be undone.</p><button class="danger sm" data-act="kdelyes" data-arg="${id}">Yes, delete</button> <button class="ghost sm" data-act="clr" data-arg="#kdelc">Keep</button>`)},
 kdelyes(id){const n=kidName(id);deleteKid(id);render('family');toast(`${n} was deleted.`)},
 addkid2(){render('onboard')},
 copyfam(){copy(JSON.stringify({family:Object.assign({},F,{parent:Object.assign({},F.parent,{pin:'(hidden)'})}),children:KIDS},null,1))},
 famdel(){inline('#famc',`<p><b>Delete the whole family account?</b> All children, progress, classes and notes are removed from this ${DBOK?'Claude account':'device'}.</p><button class="danger sm" data-act="famdelyes">Yes, delete everything</button> <button class="ghost sm" data-act="clr" data-arg="#famc">Keep it</button>`)},
 famdelyes(){deleteFamily();render('who');toast('Everything was deleted.')},
 tbrief(id){ARG=id;render('tbrief')},tnote(id){ARG=id;render('tnotes')},
 tav(a){const[d,h]=a.split('|').map(Number);F.avail=F.avail||{};const p=JSON.parse(JSON.stringify(patOf(TUTOR_ID)));p[d]=p[d]||[];p[d]=p[d].includes(h)?p[d].filter(x=>x!==h):p[d].concat(h).sort((x,y)=>x-y);F.avail[TUTOR_ID]=p;saveF();render()},
 vet(a){const[id,k]=a.split('|');F.vet=F.vet||{};F.vet[id]=Object.assign({},F.vet[id]);F.vet[id][k]=vetOf(id)[k]?0:1;F.vet[id].ok=0;saveF();render()},
 vetok(id){F.vet[id]=Object.assign({},F.vet[id],{ok:1});saveF();render();toast(`${TM[id].name} can now teach`)}});
document.addEventListener('change',e=>{const id=e.target.id;if(!id||!id.startsWith('tf_'))return;if(id==='tf_cls')TF.cls=+e.target.value;if(id==='tf_lang')TF.lang=e.target.value;if(id==='tf_spec')TF.spec=e.target.value;render('tutors')});
document.addEventListener('submit',e=>{const f=e.target;e.preventDefault();const v=s=>{const el=$(s);return el?el.value.trim():''};
  if(f.id==='setupf'){const pin=v('#s_pin').replace(/\D/g,'');if(pin.length!==4){toast('Please choose a 4-digit PIN');return}F=FDEF();KIDS={};F.parent={name:v('#s_name').slice(0,30),pin,consent:{at:Date.now(),ver:'2026-12',rec:STAFF_SCREENS},made:Date.now()};saveF();ROLE='parent';PARENT_OK=true;saveLocal();render('onboard');toast('Family created. Now add your child.')}
  else if(f.id==='gpinf'){if(v('#gpin')!==PPIN()){toast('That PIN did not match');$('#gpin').value='';return}PARENT_OK=true;const w=WHO;WHO='';
    if(w==='addkid'){ROLE='parent';saveLocal();render('onboard')}else if(WHOGO==='ops'){ROLE='ops';saveLocal();render('ops')}else{ROLE='parent';saveLocal();render(F.kids.length?'parent':'onboard')}}
  else if(f.id==='bookf'){const kid=v('#b_kid')||ACTIVE;const note=v('#b_note').slice(0,200);const bad=piiCheck(note);if(bad){toast(`Please remove ${bad} from the note`);return}
    if(!F.parent.consent||!F.parent.consent.rec){toast('Please give consent in Family first');render('family');return}const t=TM[BK.tutor],g=BK.group?GM[BK.group]:null;
    if(!g&&!BK.demoNow&&busy(t.id,BK.start,BK.dur||30)){toast('That time was just taken. Please pick another.');ARG=t.id;render('tutor');return}
    const dur=g?g.dur:(BK.dur||30);const b=makeBooking({type:g?'group':'1:1',group:g?g.id:'',tutor:t.id,kid,start:BK.demoNow?demoSlot():BK.start,dur,skill:g?g.skill:(v('#b_sk')||focusFor(kid).id),note,price:BK.demoNow?0:g?g.fee:dur===45?Math.round(t.fee*1.4):t.fee,demoNow:!!BK.demoNow,consent:{rec:true,at:Date.now()}});
    useKid(kid);render('sessions');toast(`Booked: ${kidName(kid)} with ${first(t)}, ${fmtDay(b.start)} ${fmtH(b.start)}`)}
  else if(f.id==='consf'){F.parent.consent={at:Date.now(),ver:'2026-12',rec:STAFF_SCREENS};saveF();render();toast('Thank you. Consent saved.')}
  else if(f.id==='famf'){const pin=v('#f_pin').replace(/\D/g,'');F.parent.name=v('#f_name').slice(0,30);if(pin.length===4)F.parent.pin=pin;saveF();toast('Saved')}
  else if(f.id==='tnotef'){const b=bk(ARG);const n={did:v('#n_did'),well:v('#n_well'),next:v('#n_next')};for(const x of Object.values(n)){const bad=piiCheck(x);if(bad){toast(`Notes can't include ${bad}`);return}}
    b.notes=Object.assign(n,{by:TUTOR_ID,at:Date.now()});b.hw=v('#n_hw');if(b.status==='booked')b.status='done';
    if($('#n_flag').checked){F.concerns=F.concerns||[];F.concerns.push({t:Date.now(),from:'tutor',bk:b.id,tutor:b.tutor,x:'Tutor flagged this class for review.'})}saveF();render('tday');toast('Notes saved. The family can see them now.')}
  else if(f.id==='cchatf'){const i=$('#cchatin');chatSend(i.value);i.value=''}
  else if(f.id==='cansf'){sendAnswer($('#cansin').value)}
  else if(f.classList.contains('concf')){const id=f.dataset.bk;const x=$('#conc_'+id).value.trim().slice(0,400);if(!x)return;F.concerns=F.concerns||[];F.concerns.push({t:Date.now(),from:'parent',bk:id,tutor:bk(id).tutor,x});saveF();inline('#cc_'+id,'<p class="strip">Sent. The safety team will look at the recording and reply in your Family page in the live app.</p>')}},true);
