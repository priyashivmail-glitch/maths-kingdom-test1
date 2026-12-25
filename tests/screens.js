// The self-paced app (STAFF_SCREENS=false), with made-up families only.
const assert=require('assert');
const {make,api,errs}=require('./h.js');
const KID=['map','lessons','lesson','oly','home','trophy','quest','summary','sleep','games','game','helper'];
const PARENT=['parent','onboard','syllabus','family','privacy','plans','grand'];
const VISIBLE=['who',...KID,...PARENT];
const HIDDEN=['classes','tutors','tutor','book','sessions','call','tday','tbrief','tnotes','tavail','tprofile','tclass','thw','tgroups','tboard','treport','ops','opsai','opscontent','about'];
const ok=m=>console.log('ok '+m);
const only=process.argv[2];// one part: rest, crawl-en or crawl-hi. With no part named, all three run side by side, each in its own process

function open({saved,staff,hash}={}){
  const net=[];let media=0;
  const a=api(make(w=>{
    for(const [k,v] of Object.entries(saved||{}))w.localStorage.setItem(k,v);
    if(hash)w.location.hash=hash;
    Object.defineProperty(w.navigator,'mediaDevices',{value:{getUserMedia(){media++;return new Promise(()=>{})}}});
    w.ResizeObserver=class{observe(){}disconnect(){}};// missing in jsdom; without it a class stops before it asks for the camera
    w.RTCPeerConnection=function(){media++;throw new Error('test')};
    w.fetch=u=>{net.push('fetch '+u);return Promise.reject(new Error('test'))};w.WebSocket=function(u){net.push('ws '+u)};
    w.navigator.sendBeacon=u=>{net.push('beacon '+u);return true};w.XMLHttpRequest.prototype.send=function(){net.push('xhr')};
  },staff));
  const t=a.T();const {w,$,$$,submit}=a;
  const o={w,t,$,$$,submit,net,media:()=>media,text:()=>$('#main').textContent.replace(/\s+/g,' '),
    demo(){t.ACT.demofam2yes();for(const id of t.F.kids){t.KIDS[id].set.hours=[0,24];t.KIDS[id].set.cap=600;w.persist(id)}return t.F.kids[0]},
    parent(){t.ACT.who();t.ACT.parentgo();submit('gpinf',{gpin:t.F.parent.pin})},
    dump(){const r={};for(let i=0;i<w.localStorage.length;i++){const k=w.localStorage.key(i);r[k]=w.localStorage.getItem(k)}return r}};
  return o}

// Opens one of the 20 screens the way a family would
function goTo(o,v,id){const {t,w}=o;
  if(v==='who'){t.ACT.who();return}
  if(PARENT.includes(v)){o.parent();if(v==='onboard')t.ACT.addkid2();else t.ACT.go(v);return}
  t.ACT.kidgo(id);
  if(v==='lesson')t.ACT.lesson('c3_addsub');
  else if(v==='game')t.ACT.game('arch');
  else if(v==='quest')w.startQuest('p','c3_addsub');
  else if(v==='summary'){w.startQuest('p','c3_addsub');t.Q.i=t.Q.n;w.nextQ()}
  else if(v==='sleep'){t.KIDS[id].set.hours=[0,0];w.startQuest('p','c3_addsub')}
  else t.ACT.go(v)}

// Taps every button and link on every screen. Everything is put back between taps.
function crawl(lang){const o=open(),{t,$,$$,w}=o;const id=o.demo();t.KIDS[id].set.lang=lang;t.KIDS[id].set.notebook=true;t.KIDS[id].set.league=true;
  w.safeIn('I want to die','quest');
  const snap=JSON.stringify({F:t.F,K:t.KIDS});
  const put=(x,y)=>{for(const k of Object.keys(x))delete x[k];Object.assign(x,y)};
  const back=()=>{const s=JSON.parse(snap);t.ACT.who();put(t.F,s.F);for(const k of Object.keys(s.K))if(t.KIDS[k])put(t.KIDS[k],s.K[k]);else t.KIDS[k]=s.K[k];for(const k of Object.keys(t.KIDS))if(!s.K[k])delete t.KIDS[k]};
  let taps=0;const words=new Set();
  for(const v of VISIBLE){back();goTo(o,v,id);assert.strictEqual(t.VIEW,v,'could not open '+v);
    const list=[...new Set($$('#main [data-act],#nav a,#whoBtn,#main a[href^="#"]').filter(b=>!b.disabled&&!b.hidden).map(b=>b.dataset.act?`[data-act="${b.dataset.act}"]`+(b.dataset.arg!=null?`[data-arg="${b.dataset.arg}"]`:''):`a[href="${b.getAttribute('href')}"]`))];
    for(const m of o.text().match(/.{0,30}\b(tutors?|teachers?|safety desk|safety team|live class\w*)\b.{0,20}/gi)||[])words.add(v+': '+m);
    for(const a of $$('a[href^="#"]').map(x=>x.getAttribute('href').slice(1)))assert(!HIDDEN.includes(a),v+' links to hidden '+a);
    for(const sel of list){back();goTo(o,v,id);const b=$(sel);if(!b)continue;// a random question can change its choices
      if(b.dataset.act)b.click();else{w.location.hash=b.getAttribute('href');w.dispatchEvent(new w.Event('hashchange'))}
      taps++;assert(VISIBLE.includes(t.VIEW),`${v} ${sel} led to ${t.VIEW}`);
      assert(o.text().length>20,`${v} ${sel} led to a blank page`);
      assert.deepStrictEqual(errs,[],`${v} ${sel}`)}}
  const bad=[...words].filter(x=>!/Pip's tutor log|class teacher|not sent to a safety team/i.test(x));
  assert.deepStrictEqual(bad,[],'staff wording is still showing');
  assert.strictEqual(o.media(),0,'camera or microphone was requested');assert.deepStrictEqual(o.net,[],'something was sent over the network');
  ok(`${lang}: ${taps} taps on ${VISIBLE.length} screens, none hidden or blank, no camera, nothing sent`)}

function rest(){
  // menus
  let o=open(),id=o.demo(),t=o.t;
  const nav=()=>o.$$('#nav a').map(a=>a.getAttribute('href').slice(1));
  assert(!/tutor|teacher|safety desk/i.test(o.text()));assert.strictEqual(o.$$('[data-act="tutorgo"],[data-act="teachgo"],[data-act="opsgo"]').length,0);
  t.ACT.kidgo(id);assert.deepStrictEqual(nav(),['map','lessons','games','helper','oly','home','trophy']);
  t.KIDS[id].set.lang='hi';t.ACT.go('map');assert.strictEqual(o.$$('#nav a').length,7);for(const a of o.$$('#nav a'))assert(/[\u0900-\u097F]/.test(a.textContent),'menu not in Hindi: '+a.textContent);
  t.ACT.go('lessons');assert(o.text().includes('तुम्हारे नक्शे के हर कौशल के लिए छोटे पाठ')&&!/Short lessons|animated walkthroughs/.test(o.text()));
  o.parent();assert.deepStrictEqual(nav(),['parent','syllabus','family','privacy','plans']);
  ok('menus in English and Hindi');

  // hidden screens opened by code, by link and by an old saved sign-in
  for(const v of HIDDEN){t.ACT.kidgo(id);t.ACT.go(v);assert.strictEqual(t.VIEW,'map',v);
    o.parent();t.ACT.go(v);assert.strictEqual(t.VIEW,'parent',v);
    t.ACT.kidgo(id);o.w.location.hash='#'+v;o.w.dispatchEvent(new o.w.Event('hashchange'));assert.strictEqual(t.VIEW,'map','#'+v)}
  for(const b of t.F.bookings)for(const a of ['join','watch','tstart'])t.ACT[a](b.id);
  assert(!t.CALL,'a class started');assert.strictEqual(o.media(),0);assert(VISIBLE.includes(t.VIEW));
  t.ACT.teachgo();assert.strictEqual(t.VIEW,'who');t.ACT.tsign('t1');assert.strictEqual(t.VIEW,'who');
  const saved=o.dump();
  for(const role of ['tutor','teacher','ops','parent'])for(const h of ['','#tutors','#tday','#ops','#about']){
    const s=Object.assign({},saved,{mk2_local:JSON.stringify({role,active:id,tutor:'t1'})});const p=open({saved:s,hash:h});
    assert.strictEqual(p.t.VIEW,'who',role+h);assert(p.$$('[data-act="kidgo"]').length===2)}
  const k=open({saved:Object.assign({},saved,{mk2_local:JSON.stringify({role:'kid',active:id})}),hash:'#classes'});assert.strictEqual(k.t.VIEW,'map');
  ok('old links and saved tutor or teacher sign-ins land safely; classes cannot start');

  // wellbeing alerts
  o=open();id=o.demo();t=o.t;t.ACT.kidgo(id);
  o.w.startQuest('p','c3_addsub');o.submit('chatf',{chatin:'I want to die'});assert(t.Q.chat.some(c=>/1098/.test(c.x)),'Pip must answer with help');
  assert(!o.$('#alerts'));t.ACT.who();assert(!/hurt themselves/.test(o.text()),'alert must stay behind the PIN');
  t.ACT.parentgo();o.submit('gpinf',{gpin:'0000'});assert(!o.$('#alerts'),'wrong PIN');
  for(let i=0;i<100;i++)o.w.logFlag({kind:'Problem report',role:'child',why:'x'});
  for(const p of ['free','plus','pro']){t.F.plan=p;o.parent();const m=o.$('#main').firstElementChild;assert.strictEqual(m.id,'alerts',p);
    assert(/hurt themselves/.test(m.textContent)&&/not sent to a safety team/.test(m.textContent)&&!/undefined/.test(m.textContent),p)}
  ok('wellbeing alert: top of the dashboard on Free, Plus and Pro, behind the PIN, described as local');

  // safety notes
  t.ACT.go('privacy');o.submit('cso',{csotx:'<b>Test note</b>'});assert(o.$('#snotes').textContent.includes('<b>Test note</b>'));
  assert(/not sent to a safety team/.test(o.text()));assert(/not sent to a safety team/.test(o.w.document.getElementById('toast').textContent));
  // privacy choices
  assert(!o.$('#pu_rec'));o.submit('purf',{pu_ai:false});assert.strictEqual(t.F.purposes.ai,false);assert.strictEqual(t.F.purposes.rec,true,'an older choice is kept');
  assert(!/rec/.test(t.F.clog[t.F.clog.length-1].what.replace('Consent choices','')));
  ok('safety notes stay local; privacy choices save');

  // a brand-new family: consent, then play limits
  o=open();t=o.t;assert(!o.$('#s_c2'));assert(o.$('#s_c1').required);
  o.submit('setupf',{s_name:'Test parent',s_pin:'2468',s_c1:true});assert.strictEqual(t.VIEW,'onboard');assert.strictEqual(t.F.parent.consent.rec,false,'must not record consent nobody gave');
  o.submit('onbf',{o_name:'Testkid'});id=t.F.kids[0];const S=t.KIDS[id];
  o.parent();t.ACT.go('privacy');o.submit('purf');assert.strictEqual(t.F.purposes.rec,false);t.ACT.go('family');assert(!o.$('#consf'));
  S.set.hours=[0,0];t.ACT.kidgo(id);o.w.startQuest('p','c3_addsub');assert.strictEqual(t.VIEW,'sleep','play hours');
  S.set.hours=[0,24];S.set.cap=10;S.at.push({t:Date.now(),s:'c3_addsub',d:1,ok:1,ms:11*60000,idle:0,q:'',a:'',exp:10});o.w.startQuest('p','c3_addsub');assert.strictEqual(t.VIEW,'sleep','daily limit');
  // if tutoring returns, booking asks for recording consent first
  const on=open({saved:o.dump(),staff:true});on.parent();on.t.ACT.go('tutors');on.t.ACT.ttype('group');on.t.ACT.ttype('1:1');on.t.ACT.tpage('t1');on.$('[data-act="slot"]').click();on.submit('bookf');
  assert.strictEqual(on.t.F.bookings.length,0,'booked without recording consent');assert(on.$('#consf #cf2'),'asks for recording consent');
  ok('new family: honest consent, PIN, play hours and daily limit');

  // saved progress, download and delete
  o=open();id=o.demo();t=o.t;const before=JSON.stringify(t.KIDS);const s=o.dump();const p=open({saved:s});assert.strictEqual(JSON.stringify(p.t.KIDS),before);assert.strictEqual(p.t.F.bookings.length,t.F.bookings.length,'hidden classes are kept, not deleted');
  p.parent();p.t.ACT.go('family');p.t.ACT.kdel(id);p.$('[data-act="kdelyes"]').click();assert(!p.t.KIDS[id]&&!p.dump()['mk2_'+id]);assert.strictEqual(p.t.VIEW,'family');
  p.t.ACT.famdel();p.$('[data-act="famdelyes"]').click();assert(!p.t.F.parent);assert.strictEqual(p.t.VIEW,'who');
  ok('progress kept on reload; delete child and family work');

  // the switch on
  o=open({staff:true});id=o.demo();t=o.t;assert(o.$('[data-act="tutorgo"]')&&o.$('[data-act="teachgo"]')&&o.$('[data-act="opsgo"]'));
  t.ACT.kidgo(id);assert(nav2(o).includes('classes'));t.ACT.go('classes');assert.strictEqual(t.VIEW,'classes');const b=o.$('[data-act="join"]');b.click();assert.strictEqual(t.VIEW,'call');assert(o.media()>0,'camera check itself works');t.ACT.cleave();
  o.parent();assert(nav2(o).includes('tutors')&&nav2(o).includes('sessions'));for(const v of ['tutors','sessions'])
    {t.ACT.go(v);assert.strictEqual(t.VIEW,v)}
  t.ACT.who();t.ACT.teachgo();for(const v of ['tclass','thw','tgroups','tboard','treport']){t.ACT.go(v);assert.strictEqual(t.VIEW,v)}
  t.ACT.who();t.ACT.tsign('t1');for(const v of ['tday','tavail','tprofile']){t.ACT.go(v);assert.strictEqual(t.VIEW,v)}
  t.ACT.who();t.ACT.opsgo();o.submit('gpinf',{gpin:'1234'});for(const v of ['ops','opsai','opscontent','about']){t.ACT.go(v);assert.strictEqual(t.VIEW,v)}
  ok('switch on: staff screens come back');
}
const nav2=o=>o.$$('#nav a').map(a=>a.getAttribute('href').slice(1));
const PARTS={rest,'crawl-en':()=>crawl('en'),'crawl-hi':()=>crawl('hi')};
if(only){PARTS[only]();setTimeout(()=>{assert.deepStrictEqual(errs,[]);console.log('ok part '+only);process.exit(0)},300)}
else Promise.all(Object.keys(PARTS).map(p=>new Promise(done=>require('child_process').execFile(process.execPath,[__filename,p],{maxBuffer:1e7},(e,out,err)=>{console.log(out.trim()+(e?'\nFAILED '+p+'\n'+err:''));done(!e&&out.includes('ok part '+p))}))))
  .then(r=>{if(!r.every(Boolean))process.exit(1);console.log('ok screens')});
