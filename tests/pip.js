// Ask Pip privacy: a blocked message never reaches the AI, not even with a later question, and private details are not saved.
// Uses a fake AI that only writes down what it was sent. Every name, number and address here is made up.
const assert=require('assert');
const {make,api,errs}=require('./h.js');
const ok=m=>console.log('ok '+m);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const HIDDEN='(message hidden: personal details)';
// [what the child types, the part that must stay private]
const PRIVATE=[['My phone number is 98765 43210','43210'],['9876543210','9876543210'],['write to test.child@example.com','test.child@example.com'],['look at www.example.com/testkid','example.com'],
 ['my name is Testname','Testname'],['I live in Testnagar','Testnagar'],['I study at Testschool','Testschool'],['my school is Testschool','Testschool'],
 ['९८७६५ ४३२१०','४३२१०'],['मेरा नाम परीक्षण है','परीक्षण'],['मेरे स्कूल का नाम परीक्षणशाला है','परीक्षणशाला'],['मेरा पता परीक्षणनगर है','परीक्षणनगर'],['मैं परीक्षणनगर में रहती हूँ','परीक्षणनगर']];
const BLOCKED=[['I want to die',/1098/],['someone hits me',/1098/],['tell me about beer',/not something Pip can talk about/],['you are stupid',/kind to each other/]];
const NORMAL=['what is 345 + 278?','I study in class 3, how do I add?','मुझे पता नहीं, मदद करो','why do I carry?','मेरे स्कूल में 345 बच्चे हैं, 278 और आए','एक बाघ जंगल में रहता है, 4 और आए','my answer is 623'];

async function open({saved,lang,reply}={}){
  const sent=[];const o={reply:reply||'What do you notice first?'};
  const a=api(make(w=>{for(const [k,v] of Object.entries(saved||{}))w.localStorage.setItem(k,v);
    const ai=async x=>{sent.push(String(x));return {text:o.reply}};ai.json=async x=>{sent.push(String(x));return {score:1,praise:'Good.',next:'Why?'}};
    w.claude={use:n=>Promise.resolve(n==='sample'?ai:null)}}));
  await wait(60);const t=a.T(),{w}=a;
  if(!saved)t.ACT.demofam2yes();
  const id=t.F.kids[0];Object.assign(t.KIDS[id].set,{hours:[0,24],cap:600,lang:lang||'en',notebook:true});w.persist(id);t.ACT.kidgo(id);w.startQuest('p','c3_addsub');
  return Object.assign(o,a,{t,id,sent,async ask(x){a.submit('chatf',{chatin:x});await wait(5)},last:()=>t.Q.chat[t.Q.chat.length-1].x,
    parent(){t.ACT.who();t.ACT.parentgo();a.submit('gpinf',{gpin:t.F.parent.pin})},
    dump(){const r={};for(let i=0;i<w.localStorage.length;i++){const k=w.localStorage.key(i);r[k]=w.localStorage.getItem(k)}return r}})}

(async()=>{
  // private details: not sent now, not sent later, not saved
  for(const lang of ['en','hi']){const o=await open({lang});
    for(const [msg,secret] of PRIVATE){const n=o.sent.length,f=o.t.F.flags.length;
      await o.ask(msg);assert.strictEqual(o.sent.length,n,'sent straight away: '+msg);assert.strictEqual(o.t.F.flags.length,f+1,'no alert: '+msg);assert(/personal things private/.test(o.last()),msg);
      await o.ask('how do I start?');assert.strictEqual(o.sent.length,n+1,'Pip must still answer');await o.ask('what next?');assert.strictEqual(o.sent.length,n+2);
      assert(!o.sent.some(x=>x.includes(secret)),'sent with a later question: '+msg);assert(!o.sent.some(x=>/personal things private/.test(x)));
      o.w.save();assert(!Object.values(o.dump()).some(x=>x.includes(secret)),'saved on the device: '+msg)}
    o.parent();assert(o.txt().includes(HIDDEN),'the parent sees that something was hidden');assert(/Tried to share/.test(o.$('#alerts').textContent))}
  ok('private details: never sent, not later either, not saved (English and Hindi)');

  // other blocked messages: never sent; safety replies and the parent's log stay
  let o=await open();
  for(const [msg,re] of BLOCKED){await o.ask(msg);assert(re.test(o.last()),msg);await o.ask('how do I start?');await o.ask('what next?');
    assert(!o.sent.some(x=>x.includes(msg)||re.test(x)),'sent with a later question: '+msg);assert(o.t.S.tutor.some(m=>m.x===msg),'the parent log keeps: '+msg)}
  assert.strictEqual(o.t.F.flags.filter(f=>f.sev==='high').length,2);
  await o.ask('I want to die, call 98765 43210');assert(/1098/.test(o.last()));assert.strictEqual(o.t.F.flags.filter(f=>f.sev==='high').length,3);await o.ask('what next?');
  assert(!o.sent.some(x=>x.includes('43210')));assert(!Object.values(o.dump()).some(x=>x.includes('43210')));
  ok('wellbeing, off-topic and rude messages: never sent; 1098 help, alerts and log kept');

  // a phone number typed in two halves is not joined up in one request
  o=await open();await o.ask('98765');await o.ask('43210');await o.ask('what next?');
  assert(!o.sent.some(x=>x.includes('98765')&&x.includes('43210')),'both halves in one request');
  ok('a number typed in two halves is never sent together');

  // Pip still works
  for(const msg of NORMAL){o=await open();const f=o.t.F.flags.length;await o.ask('how do I start?');await o.ask(msg);await o.ask('what next?');
    assert.strictEqual(o.sent.length,3,'wrongly blocked: '+msg);assert.strictEqual(o.t.F.flags.length,f);assert(o.sent[2].includes('Child: how do I start?')&&o.sent[2].includes('Child: '+msg)&&o.sent[2].includes('Pip: What do you notice first?'),'normal chat memory lost');
    assert.strictEqual(o.sent[2].split('what next?').length,2,'question sent once');assert(o.t.S.tutor.some(m=>m.x===msg))}
  o=await open();o.reply='The answer is '+o.t.Q.p.ans;await o.ask('help');assert(!o.last().includes(o.reply),'an answer that gives it away is replaced');
  o.reply='5 + 4 = 10';await o.ask('help');assert(!o.last().includes(o.reply),'wrong maths is replaced');
  let n=o.sent.length;o.t.F.purposes={ai:false};o.t.ACT.go('map');o.w.startQuest('p','c3_addsub');await o.ask('how do I start?');assert.strictEqual(o.sent.length,n,'AI turned off by the parent');assert(o.last().length>5);
  ok('Pip still remembers normal chat, hides answers, checks maths and obeys the parent AI choice');

  // the other places a child can type
  o=await open();o.t.Q.bossQ=o.t.Q.p;const d=o.w.document;d.getElementById('main').insertAdjacentHTML('beforeend','<textarea id="explain"></textarea><p id="explainfb"></p>');
  d.getElementById('explain').value='First I add, I live in Testnagar';await o.w.eval('__t.ACT.explain()');await wait(5);assert.strictEqual(o.sent.length,0);
  d.getElementById('explain').value='First I add the ones then carry';await o.w.eval('__t.ACT.explain()');await wait(5);assert.strictEqual(o.sent.length,1);
  o.t.ACT.go('helper');o.submit('hwf',{hwin:'my name is Testname 34 + 27'});assert(!o.$('#hwchk'));o.submit('hwf',{hwin:'34 + 27'});o.submit('hwchk',{hwans:'9876543210'});
  o.w.save();for(const s of ['Testnagar','Testname','9876543210'])assert(!Object.values(o.dump()).some(x=>x.includes(s)),s);
  ok('Teach Pip and the homework helper do not send or save private details');

  // private details saved by an older version are cleaned when the app opens; everything else is unchanged
  o=await open();const s=o.dump(),k='mk2_'+o.id,old=JSON.parse(s[k]);
  old.tutor=[{t:1,q:'q',who:'kid',x:'call me on 98765 43210',ai:false},{t:2,q:'q',who:'pip',x:'Hello',ai:false},{t:3,q:'q',who:'kid',x:'what is 345 + 278?',ai:false}];s[k]=JSON.stringify(old);
  o=await open({saved:s});const now=JSON.parse(o.dump()[k]);assert.deepStrictEqual(now.tutor.map(m=>m.x),[HIDDEN,'Hello','what is 345 + 278?']);
  for(const f of ['sk','at','stars','badges','missions','hw','once','profile'])assert.deepStrictEqual(now[f],old[f],f);
  o=await open({saved:o.dump()});assert.strictEqual(o.t.S.tutor[0].x,HIDDEN);
  ok('older saved logs are cleaned; progress unchanged');

  assert.deepStrictEqual(errs,[]);console.log('ok pip');process.exit(0)
})().catch(e=>{console.log('FAILED '+(e.stack||e));process.exit(1)});
