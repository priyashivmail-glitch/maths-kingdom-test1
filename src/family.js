/* ---------- family accounts and storage (v2: one family, several children, tutors) ---------- */
const FDEF=()=>({v:2,parent:null,kids:[],bookings:[],avail:{},vet:{},flags:[],concerns:[],upd:0,dev:'',demo:false,plan:'pro',bill:'year',clog:[],verify:null,purposes:null,classCode:'',rt:[]});
let F=FDEF(),KIDS={},ROLE='',TUTOR_ID='',ACTIVE='',ONBCOL='blue';
let DBOK=false,syncMsg='Saved on this device',DB=null,UID=null;const SAVING={},AGAIN={},TIMERS={},REMOTE={};
function fmerge(o){const f=Object.assign(FDEF(),o||{});for(const k of ['kids','bookings','flags','concerns'])if(!Array.isArray(f[k]))f[k]=[];return f}
function lsGet(k){try{const j=localStorage.getItem(k);return j?JSON.parse(j):null}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function lsDel(k){try{localStorage.removeItem(k)}catch(e){}}
function docName(key){return key==='family'?'family':key==='k1'?'state':'kid_'+key}
function objOf(key){return key==='family'?F:KIDS[key]}
function PPIN(){return (F.parent&&F.parent.pin)||''}
function setSync(m){syncMsg=m;const el=document.getElementById('sync');if(el)el.textContent=m}
function save(){if(!ACTIVE||!S||!S.profile)return;trim();KIDS[ACTIVE]=S;persist(ACTIVE)}
function saveF(){persist('family')}
function persist(key){const o=objOf(key);if(!o)return;o.upd=Date.now();o.dev=DEV;lsSet('mk2_'+key,o);if(!DBOK)return;clearTimeout(TIMERS[key]);TIMERS[key]=setTimeout(()=>flush(key),1000)}
async function flush(key){const o=objOf(key);if(!o||!DB)return;if(SAVING[key]){AGAIN[key]=1;return}SAVING[key]=1;
  try{await DB.doc('data/users/'+UID+'/'+docName(key)).set({j:JSON.stringify(o),upd:o.upd,dev:DEV});REMOTE[key]=o.upd;setSync('Saved to your Claude account')}catch(e){setSync('Saved on this device')}
  SAVING[key]=0;if(AGAIN[key]){AGAIN[key]=0;flush(key)}}
function saveLocal(){lsSet('mk2_local',{role:ROLE,active:ACTIVE,tutor:TUTOR_ID})}
function useKid(id){if(ACTIVE&&S&&S.profile)KIDS[ACTIVE]=S;ACTIVE=id;S=KIDS[id]||DEF();saveLocal()}
function migrateFrom(old){F=FDEF();F.parent={name:'',pin:(old.profile&&old.profile.pin)||'',consent:null,made:Date.now()};F.kids=['k1'];KIDS.k1=merge(old);delete KIDS.k1.profile.pin}
function loadAll(){const l=lsGet('mk2_local')||{};const f=lsGet('mk2_family');
  if(f){F=fmerge(f);for(const id of F.kids)KIDS[id]=merge(lsGet('mk2_'+id)||{})}
  else{const old=lsGet('mk_state_v1');if(old&&old.profile){migrateFrom(old);persist('family');persist('k1')}}
  F.kids=F.kids.filter(id=>KIDS[id]&&KIDS[id].profile);
  ROLE=l.role||'';TUTOR_ID=l.tutor||'';ACTIVE=F.kids.includes(l.active)?l.active:(F.kids[0]||'');S=ACTIVE?KIDS[ACTIVE]:DEF();
  if(ROLE==='parent'||ROLE==='ops')ROLE='';// grown-up areas ask for the PIN again on each visit
  sweep()}
function newKid(profile,o={}){const id=(F.kids.length||KIDS.k1)?'k'+Date.now().toString(36)+R(100,999):'k1';const k=DEF();k.profile=profile;k.wear.color=o.color||'blue';k.set.olymp=o.olymp!==false;KIDS[id]=k;F.kids.push(id);persist(id);saveF();return id}
async function dropDoc(key){lsDel('mk2_'+key);if(DB&&DBOK){try{await DB.doc('data/users/'+UID+'/'+docName(key)).delete()}catch(e){}}}
function deleteKid(id){F.kids=F.kids.filter(x=>x!==id);F.bookings=F.bookings.filter(b=>b.kid!==id);F.flags=(F.flags||[]).filter(x=>x.kid!==id);delete KIDS[id];dropDoc(id);saveF();
  ACTIVE='';useKid(F.kids[0]||'')}
function deleteFamily(){for(const id of F.kids.slice())dropDoc(id);lsDel('mk_state_v1');dropDoc('family');KIDS={};F=FDEF();ACTIVE='';S=DEF();ROLE='';PARENT_OK=false;saveLocal()}

/* cloud copy inside claude.ai: one private document for the family, one per child */
async function bootDB(){try{const [db,user]=await Promise.all([use('db'),use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;DB=db;UID=id;
  const get=n=>Promise.race([db.doc('data/users/'+id+'/'+n).get(),new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),10000))]);
  const fs=await get('family');const cached=fs.metadata&&fs.metadata.fromCache;let changed=false;
  if(fs.exists){const r=fs.data();REMOTE.family=r.upd||0;if(r&&r.j&&(r.upd||0)>(F.upd||0)){F=fmerge(JSON.parse(r.j));changed=true}}
  else if(cached)return;
  else if(!F.kids.length){const ss=await get('state');if(ss.exists){const r=ss.data();const k=JSON.parse(r.j||'{}');if(k.profile){migrateFrom(k);REMOTE.k1=r.upd||0;changed=true}}}
  for(const kid of F.kids){try{const s=await get(docName(kid));if(s.exists){const r=s.data();REMOTE[kid]=r.upd||0;if(r&&r.j&&(!KIDS[kid]||(r.upd||0)>(KIDS[kid].upd||0))){KIDS[kid]=merge(JSON.parse(r.j));changed=true}}}catch(e){}}
  DBOK=true;setSync('Saved to your Claude account');
  for(const key of ['family'].concat(F.kids)){const o=objOf(key);if(o&&(o.upd||0)>(REMOTE[key]||0)&&(key!=='family'||F.parent))flush(key)}
  if(changed){F.kids=F.kids.filter(k=>KIDS[k]&&KIDS[k].profile);if(!F.kids.includes(ACTIVE))ACTIVE=F.kids[0]||'';S=ACTIVE?KIDS[ACTIVE]:DEF();sweep();if(VIEW!=='quest'&&VIEW!=='call')route()}
  const watch=key=>{const ref=db.doc('data/users/'+id+'/'+docName(key));if(typeof ref.onSnapshot!=='function')return;ref.onSnapshot(sn=>{if(!sn||!sn.exists)return;const r=sn.data();if(!r||r.dev===DEV)return;const o=objOf(key);if(o&&(r.upd||0)<=(o.upd||0))return;
    if(key==='family'){F=fmerge(JSON.parse(r.j));for(const k of F.kids)if(!KIDS[k])watchKid(k)}else{KIDS[key]=merge(JSON.parse(r.j));if(key===ACTIVE)S=KIDS[key]}
    if(VIEW!=='quest'&&VIEW!=='call'&&VIEW!=='lesson'&&!document.activeElement.closest('form'))render()},()=>{})};
  const seen=new Set();const watchKid=k=>{if(seen.has(k))return;seen.add(k);watch(k)};watch('family');F.kids.forEach(watchKid);
 }catch(e){setSync('Saved on this device')}}

/* ---------- demo family: two children, a finished class, a class you can join now ---------- */
function seedDemo(pname){const keep={role:ROLE};F=FDEF();KIDS={};F.demo=true;F.parent={name:pname||'Demo parent',pin:'1234',consent:{at:Date.now(),ver:'2026-12',rec:true},made:Date.now()};
  const a=newKid({name:'Aarav',cls:3,board:'CBSE'},{color:'blue'}),m=newKid({name:'Meera',cls:5,board:'ICSE'},{color:'violet'});
  for(const id of [a,m]){useKid(id);simulateWeek()}
  const fa=focusFor(a),fm=focusFor(m);const now=Date.now();
  const done=makeBooking({type:'1:1',tutor:'t1',kid:a,start:now-2*DAY-2*HOUR,dur:30,skill:fa.id,price:499,status:'done',consent:{rec:true,at:now-3*DAY},
    joined:{kid:now-2*DAY-2*HOUR,tutor:now-2*DAY-2*HOUR},ev:[{t:0,k:'prob',x:'Warm-up problem',ok:1},{t:0,k:'prob',x:'Main problem',ok:0},{t:0,k:'prob',x:'Try again',ok:1}],
    chat:[{who:'tutor',x:`Hi ${'Aarav'}! Ready for some maths?`},{who:'kid',x:'yes'},{who:'tutor',x:'Start with the ones column. What do you get?'}],
    notes:{did:`Worked on ${SKM[fa.id].n.toLowerCase()} with place-value blocks on the board.`,well:'Explained his steps out loud and fixed one mistake by himself.',next:'Two short quests on the homework skill before the next class.',by:'t1',at:now-2*DAY-HOUR},hw:fa.id,dur_actual:29});
  done.rating=0;
  makeBooking({type:'1:1',tutor:'t2',kid:m,start:nextAt((new Date().getDay()+1)%7,17),dur:45,skill:fm.id,price:Math.round(TM.t2.fee*1.4),consent:{rec:true,at:now},note:'Preparing for the school Olympiad round.'});
  makeBooking({type:'1:1',tutor:'t1',kid:a,start:demoSlot(),dur:30,skill:fa.id,price:0,demoNow:true,consent:{rec:true,at:now},note:'Demo class you can join straight away.'});
  const g=GROUPS.find(x=>x.cls===3)||GROUPS[0];makeBooking({type:'group',group:g.id,tutor:g.tutor,kid:a,start:nextAt(g.wd,g.h),dur:g.dur,skill:g.skill,price:g.fee,consent:{rec:true,at:now}});
  useKid(a);saveF();ROLE=keep.role;saveLocal()}
