/* ---------- human tutors: sample catalogue, slots, bookings, safety helpers ---------- */
// All tutor profiles below are sample people made up for the demo. Real tutors join only after the vetting checks in VET.
const VET=[['id','ID checked (Aadhaar or passport, masked)'],['police','Police verification certificate'],['safe','Child-safeguarding training'],['assess','Maths subject test (Class 1 to 5)'],['demo','Demo class reviewed by our team']];
const SKIN=['#f1c7a0','#d9a27a','#b57b55','#8d5a3b','#6b4129'],HAIRC=['#1f1a17','#3b2a20','#5a3a22','#2a2a33'];
const TUTORS=[
 {id:'t1',name:'Ananya Rao',col:'#2f74e0',skin:1,hair:1,hc:0,langs:['English','Kannada','Hindi'],boards:['CBSE','ICSE','Karnataka'],cls:[1,5],spec:['Foundations','Fractions','Word problems'],yrs:6,fee:499,taught:212,
  bio:'Former primary teacher who teaches with rotis, coins and paper folding. Patient with children who think they are "bad at maths".',pat:{1:[17,18],2:[17],3:[17,18],4:[17],5:[16,17],6:[10,11]}},
 {id:'t2',name:'Imran Shaikh',col:'#13a39a',skin:2,hair:0,hc:0,langs:['English','Hindi','Marathi','Urdu'],boards:['CBSE','Maharashtra','ICSE'],cls:[3,5],spec:['Olympiad','Mental maths','Logical reasoning'],yrs:9,fee:599,taught:340,
  bio:'Coaches IMO and NSTSE batches. Loves puzzles and teaches shortcuts only after the idea is clear.',pat:{1:[18,19],3:[18,19],5:[18,19],6:[9,10,11],0:[10,11]}},
 {id:'t3',name:'Priya Venkatesh',col:'#d9467f',skin:1,hair:2,hc:1,langs:['English','Tamil','Telugu'],boards:['CBSE','Tamil Nadu','Telangana','Andhra Pradesh'],cls:[1,4],spec:['Foundations','Place value','Times tables'],yrs:4,fee:399,taught:96,
  bio:'Early-years specialist. Uses songs and games for Classes 1 and 2, and number lines for everyone.',pat:{1:[16,17],2:[16,17],4:[16,17],6:[15,16]}},
 {id:'t4',name:'Rohan Mehta',col:'#ef7d1a',skin:0,hair:3,hc:2,langs:['English','Hindi','Gujarati'],boards:['CBSE','ICSE','Gujarat'],cls:[2,5],spec:['Word problems','Fractions','Decimals'],yrs:7,fee:549,taught:188,
  bio:'Engineer turned teacher. Breaks every word problem into "what do we know, what do we need".',pat:{2:[19,20],3:[19,20],4:[19,20],0:[11,12]}},
 {id:'t5',name:'Farah Khan',col:'#7c58e8',skin:2,hair:1,hc:3,langs:['English','Hindi','Bengali'],boards:['CBSE','West Bengal','ICSE'],cls:[1,5],spec:['Foundations','Geometry','Measurement'],yrs:5,fee:449,taught:131,
  bio:'Makes shapes and measurement hands-on with rulers, string and paper cut-outs.',pat:{1:[15,16],2:[15,16],3:[15],5:[15,16],6:[12]}},
 {id:'t6',name:'Suresh Iyer',col:'#c99512',skin:3,hair:0,hc:3,langs:['English','Tamil','Malayalam'],boards:['CBSE','Tamil Nadu','Kerala'],cls:[3,5],spec:['Olympiad','Factors and HCF','Data handling'],yrs:12,fee:649,taught:420,
  bio:'Olympiad coach for over a decade. Builds speed only after accuracy.',pat:{1:[20],2:[20],3:[20],4:[20],6:[8,9],0:[8,9]}},
 {id:'t7',name:'Meenal Joshi',col:'#3f9f44',skin:0,hair:2,hc:1,langs:['English','Marathi','Hindi'],boards:['Maharashtra','CBSE'],cls:[1,3],spec:['Foundations','Money','Time'],yrs:3,fee:349,taught:64,
  bio:'Teaches money and time with real shopping lists and the family calendar.',pat:{2:[11,12,17],4:[11,12,17],6:[11]}},
 {id:'t8',name:'Arjun Das',col:'#0b97ab',skin:4,hair:3,hc:0,langs:['English','Bengali','Hindi','Odia'],boards:['CBSE','West Bengal','Odisha'],cls:[2,5],spec:['Mental maths','Times tables','Division'],yrs:8,fee:499,taught:255,
  bio:'Mental-maths coach. Every class ends with a two-minute speed game.',pat:{1:[17,18],3:[17,18],5:[17,18],0:[17]}},
 {id:'t9',name:'Kavya Nair',col:'#c4502a',skin:2,hair:1,hc:1,langs:['English','Malayalam'],boards:['Kerala','CBSE'],cls:[1,3],spec:['Foundations'],yrs:2,fee:349,taught:0,pending:true,
  bio:'New applicant. Not visible to families until every check is done.',pat:{1:[16],3:[16]}}];
const TM=Object.fromEntries(TUTORS.map(t=>[t.id,t]));
const first=t=>t.name.split(' ')[0];
const GROUPS=[
 {id:'g1',tutor:'t1',title:'Fraction Fun Club',cls:4,skill:'c4_frac',wd:6,h:10,dur:45,seats:4,others:2,fee:199},
 {id:'g2',tutor:'t2',title:'Olympiad Puzzle Hour',cls:5,skill:'c5_factors',wd:0,h:10,dur:45,seats:5,others:3,fee:249},
 {id:'g3',tutor:'t3',title:'Times Tables Party',cls:3,skill:'c3_mult',wd:6,h:15,dur:45,seats:4,others:1,fee:179},
 {id:'g4',tutor:'t7',title:'Money and Time Bazaar',cls:2,skill:'c2_money',wd:3,h:11,dur:45,seats:4,others:2,fee:149},
 {id:'g5',tutor:'t8',title:'Speed Maths Sprint',cls:4,skill:'c4_mult',wd:5,h:17,dur:45,seats:5,others:3,fee:199},
 {id:'g6',tutor:'t5',title:'Shape Detectives',cls:3,skill:'c3_frac',wd:2,h:16,dur:45,seats:4,others:1,fee:179}];
const GM=Object.fromEntries(GROUPS.map(g=>[g.id,g]));

/* vetting status: sample tutors are fully checked except the pending applicant */
function vetOf(id){const t=TM[id];const o=(F.vet||{})[id]||{};const r={};for(const[k]of VET)r[k]=o[k]!=null?o[k]:(t.pending?(k==='id'||k==='assess'?1:0):1);return r}
function approved(id){const t=TM[id];if(!t)return false;const v=vetOf(id);return VET.every(([k])=>v[k])&&(!t.pending||((F.vet||{})[id]||{}).ok)}
function liveTutors(){return TUTORS.filter(t=>approved(t.id))}
function patOf(id){return (F.avail||{})[id]||TM[id].pat}

/* ---------- time helpers (device local time) ---------- */
const MIN=60000,HOUR=3600000,DAY=86400000;
function fmtT(t,o){return new Date(t).toLocaleString('en-IN',Object.assign({weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'},o||{}))}
function fmtH(t){return new Date(t).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'})}
function fmtDay(t){const d=new Date(t),n=new Date();const dd=Math.round((new Date(d.toDateString())-new Date(n.toDateString()))/DAY);return dd===0?'Today':dd===1?'Tomorrow':dd===-1?'Yesterday':d.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'short'})}
function until(t){const m=Math.round((t-Date.now())/MIN);if(m<=0)return 'now';if(m<60)return `in ${m} min`;const h=Math.round(m/60);return h<24?`in ${h} h`:`in ${Math.round(h/24)} days`}
function nextAt(wd,h){const d=new Date();d.setHours(h,0,0,0);let add=(wd-d.getDay()+7)%7;if(add===0&&d.getTime()<Date.now()+30*MIN)add=7;d.setDate(d.getDate()+add);return d.getTime()}

/* ---------- slots and bookings ---------- */
function busy(tid,start,dur){return F.bookings.some(b=>b.tutor===tid&&b.status==='booked'&&start<b.start+b.dur*MIN&&b.start<start+dur*MIN)}
function slots(tid,days=7){const pat=patOf(tid),out=[];const d0=new Date();d0.setHours(0,0,0,0);
  for(let i=0;i<days;i++){const d=new Date(d0.getTime()+i*DAY+2*HOUR);d.setHours(0,0,0,0);for(const h of (pat[d.getDay()]||[]))for(const m of [0,30]){const t=new Date(d);t.setHours(h,m,0,0);const s=t.getTime();
    if(s>Date.now()+60*MIN&&!busy(tid,s,30))out.push(s)}}
  return out}
function demoSlot(){const t=new Date();t.setSeconds(0,0);t.setMinutes(t.getMinutes()+1);return t.getTime()}
function bk(id){return F.bookings.find(b=>b.id===id)}
function joinable(b){return b&&b.status==='booked'&&Date.now()>=b.start-10*MIN&&Date.now()<=b.start+b.dur*MIN+15*MIN}
function kidName(id){const k=KIDS[id];return k&&k.profile?k.profile.name:'Child'}
function makeBooking(o){const b=Object.assign({id:'b'+Date.now().toString(36)+R(10,99),status:'booked',made:Date.now(),chat:[],ev:[],board:'',notes:null,hw:'',rating:0,flags:0,joined:{}},o);F.bookings.push(b);saveF();return b}
function cancelBooking(id){const b=bk(id);if(!b)return;b.status='cancelled';b.cancelled=Date.now();saveF()}
function kidBookings(kid){return F.bookings.filter(b=>b.kid===kid).sort((a,b)=>a.start-b.start)}
function tutorBookings(tid){return F.bookings.filter(b=>b.tutor===tid).sort((a,b)=>a.start-b.start)}
function upcoming(list){return list.filter(b=>b.status==='booked'&&b.start+b.dur*MIN+15*MIN>Date.now())}
function past(list){return list.filter(b=>b.status==='done'||b.status==='missed'||(b.status==='booked'&&b.start+b.dur*MIN+15*MIN<=Date.now())).sort((a,b)=>b.start-a.start)}
function sweep(){let ch=false;for(const b of F.bookings)if(b.status==='booked'&&b.start+b.dur*MIN+15*MIN<Date.now()){b.status=b.joined&&b.joined.kid?'done':'missed';ch=true}if(ch)saveF()}
function groupSeats(g){const t=nextAt(g.wd,g.h);return g.seats-g.others-F.bookings.filter(b=>b.group===g.id&&b.start===t&&b.status==='booked').length}

/* weakest skill to suggest as a class focus */
function focusFor(kid){const k=KIDS[kid];if(!k||!k.profile)return {id:SK[0].id,why:''};const cls=k.profile.cls;const list=SK.filter(s=>s.cls===cls);
  const sc=s=>{const x=k.sk[s.id];if(!x||!x.n)return .5;const acc=x.c/x.n;return x.p*.6+acc*.4-(Object.keys(x.mis).length?.1:0)};
  const played=list.filter(s=>k.sk[s.id]&&k.sk[s.id].n>=3).sort((a,b)=>sc(a)-sc(b));
  if(played.length&&sc(played[0])<.7){const x=k.sk[played[0].id];const top=Object.entries(x.mis).sort((a,b)=>b[1]-a[1])[0];return {id:played[0].id,why:`${Math.round(x.c/x.n*100)}% right so far${top?`, often: ${MIS[top[0]].n.toLowerCase()}`:''}`}}
  const fresh=list.find(s=>!k.sk[s.id]);return {id:(fresh||list[0]).id,why:'Not started yet'}}

/* ---------- what a tutor may see about a child (a projection, nothing else leaves the family) ---------- */
function tutorBrief(b){const k=KIDS[b.kid];if(!k||!k.profile)return null;const p=k.profile;const sk=SKM[b.skill];
  const st=id=>{const x=k.sk[id];const at=k.at.filter(a=>a.s===id);const top=x?Object.entries(x.mis).sort((a,c)=>c[1]-a[1]).slice(0,2):[];
    return {id,n:SKM[id].n,status:x&&x.n?(x.p>=.95?'secure':'learning'):'new',p:x?x.p:0,tries:at.length,acc:at.length?at.filter(a=>a.ok).length/at.length:0,avg:at.length?at.reduce((s,a)=>s+a.ms,0)/at.length/1000:0,mis:top.map(([m,n])=>({n:MIS[m].n,fix:MIS[m].fix,count:n}))}};
  const prev=F.bookings.filter(x=>x.kid===b.kid&&x.tutor===b.tutor&&x.notes&&x.id!==b.id).sort((a,c)=>c.start-a.start)[0];
  return {first:p.name,cls:p.cls,board:p.board,focus:st(b.skill),pre:(sk.pre||[]).filter(x=>SKM[x]).map(st),
    classMap:SK.filter(s=>s.cls===p.cls).map(s=>({n:s.n,st:(k.sk[s.id]&&k.sk[s.id].n)?(k.sk[s.id].p>=.95?'secure':'learning'):'new'})),
    note:b.note||'',lastNotes:prev?prev.notes:null,lessons:Object.keys(k.vid||{}).filter(id=>SKM[id]).map(id=>SKM[id].n)}}

/* ---------- safety: contact-detail filter for class chat and notes ---------- */
function piiCheck(t){const s=String(t||'');const digits=s.replace(/[\s\-().+]/g,'');
  if(/\d{7,}/.test(digits))return 'a phone number';
  if(/[\w.+-]+@[\w-]+\.[\w.]+/.test(s))return 'an email address';
  if(/(https?:\/\/|www\.|\.com\b|\.in\b|bit\.ly)/i.test(s))return 'a link';
  if(/\b(whats\s?app|insta(gram)?|snap(chat)?|facebook|telegram|discord|my number|phone number|call me|my address|where do you live|which school)\b/i.test(s))return 'contact or location details';
  return ''}
function logFlag(o){F.flags=F.flags||[];F.flags.push(Object.assign({t:Date.now(),id:'f'+Date.now().toString(36)},o));while(F.flags.length>80){const i=F.flags.findIndex(f=>f.sev!=='high');F.flags.splice(Math.max(0,i),1)}saveF()}

/* ---------- sanitise SVG pictures that arrive from another device in class ---------- */
const SVG_OK=new Set(['svg','g','rect','circle','ellipse','line','polyline','polygon','path','text','tspan','title']);
function safeSVG(markup){try{const doc=new DOMParser().parseFromString(String(markup||''),'image/svg+xml');const root=doc.documentElement;if(!root||root.nodeName!=='svg')return '';
  const walk=n=>{for(const c of [...n.children]){if(!SVG_OK.has(c.nodeName)){c.remove();continue}for(const a of [...c.attributes]){const nm=a.name.toLowerCase();if(nm.startsWith('on')||nm.includes('href')||/url\(|javascript:/i.test(a.value))c.removeAttribute(a.name)}walk(c)}};
  for(const a of [...root.attributes])if(a.name.toLowerCase().startsWith('on'))root.removeAttribute(a.name);walk(root);return new XMLSerializer().serializeToString(root)}catch(e){return ''}}

/* ---------- drawn avatar for tutors (no photos of real people) ---------- */
function tutorSVG(t,o={}){const sk=SKIN[t.skin||0],hc=HAIRC[t.hc||0],m=o.mouth||0;const hair=[
  `<path d="M34 46c0-18 12-28 26-28s26 10 26 28c-6-8-16-12-26-12s-20 4-26 12z" fill="${hc}"/>`,
  `<path d="M30 52c0-22 13-34 30-34s30 12 30 34v30c-4-14-4-30-6-34-6-8-14-10-24-10s-18 2-24 10c-2 4-2 20-6 34z" fill="${hc}"/>`,
  `<circle cx="60" cy="17" r="10" fill="${hc}"/><path d="M33 48c0-18 12-28 27-28s27 10 27 28c-6-9-16-13-27-13s-21 4-27 13z" fill="${hc}"/>`,
  `<g fill="${hc}">${[34,42,50,58,66,74,82].map((x,i)=>`<circle cx="${x+2}" cy="${30-(i%2)*4}" r="9"/>`).join('')}<circle cx="34" cy="42" r="8"/><circle cx="86" cy="42" r="8"/></g>`][t.hair||0];
  return `<svg viewBox="0 0 120 120" class="${o.cls||'tav'}" role="img" aria-label="${esc(t.name)}"><circle cx="60" cy="60" r="60" fill="${o.bg||t.col}" opacity="${o.bg?1:.22}"/>
  <path d="M18 120c4-24 20-34 42-34s38 10 42 34z" fill="${t.col}"/><rect x="52" y="74" width="16" height="16" rx="6" fill="${sk}"/>
  <ellipse cx="60" cy="54" rx="24" ry="27" fill="${sk}"/>${hair}
  <circle cx="51" cy="54" r="3.2" fill="#1d2340"/><circle cx="69" cy="54" r="3.2" fill="#1d2340"/>
  <ellipse class="mouth" cx="60" cy="68" rx="${6+m*1.5}" ry="${1.6+m*3}" fill="#7a2b2b"/></svg>`}
