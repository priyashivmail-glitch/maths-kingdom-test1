// The Class 1 laddoo story sum in Number Valley ("Jumping on the number line").
// Plays like real children, over several quests, and never resets their progress.
const assert=require('assert');
const {make,api,errs}=require('./h.js');
const ID='c1_numline';
const EN='Riya has 3 laddoos and gets 2 more. How many laddoos now?';
const HI='रिया के पास 3 लड्डू हैं और उसे 2 और मिलते हैं। अब उसके पास कितने लड्डू हैं?';
const ok=m=>console.log('ok '+m);

// Opens the app. saved = what an earlier visit left in the browser's storage.
function open(saved){
  const a=api(make(w=>{for(const [k,v] of Object.entries(saved||{}))w.localStorage.setItem(k,v)}));
  const t=a.T(),{w,$,click}=a;
  const o={w,$,click,t,
    dump(){const r={};for(let i=0;i<w.localStorage.length;i++){const k=w.localStorage.key(i);r[k]=w.localStorage.getItem(k)}return r},
    // the play-hours setting is widened so the test also works at night; progress is untouched
    kid(name,cls){const id=w.newKid({name,cls,board:'CBSE'});t.KIDS[id].set.hours=[0,24];return id},
    go(id){t.ACT.kidgo(id)},
    start(){w.startQuest('p',ID);assert.strictEqual(t.VIEW,'quest')},
    text:()=>$('#main').textContent,
    tap(n){click(`[data-act="sel"][data-arg="${n}"]`);click('[data-act="check"]')},
    next(){click('[data-act="next"]')},
    // answers the rest of the quest correctly; returns the questions seen
    finish(){const seen=[];while(t.VIEW==='quest'){assert(seen.length<20,'quest never ended');seen.push(t.Q.p.text);if(!t.Q.done)o.tap(t.Q.p.ans);o.next()}return seen}};
  return o}

// ---- the question itself ----
const A=open();A.t.ACT.demofam2yes();
const q=A.t.gen(ID,1,true);
const [a,b]=q.text.match(/\d+/g).map(Number);
assert.strictEqual(q.text,EN);assert(A.t.same(q.ans,a+b));
assert.deepStrictEqual([...q.choices].sort(),['1','4','5','6']);
for(const x of ['1','4','6'])assert(!A.t.same(x,q.ans));
const GREEN='#13a39a',PINK='#d9467f',LINE=/#2f74e0|numline/;
const pic=s=>{const d=A.w.document.createElement('div');d.innerHTML=s;return d.firstElementChild};
const cups=el=>[...el.querySelectorAll('.laddoo')].map(g=>g.lastElementChild.getAttribute('fill'));
const label=x=>x.$('.qvis svg').getAttribute('aria-label');
// Number Valley: 3 green, plus, 2 pink, then the unchanged number line
const v=pic(q.vis);
assert.deepStrictEqual([...v.firstElementChild.children].map(e=>e.getAttribute('class')),['laddoo','laddoo','laddoo','addsign','laddoo','laddoo']);
assert.deepStrictEqual(cups(v),[GREEN,GREEN,GREEN,PINK,PINK]);
assert.strictEqual(v.lastElementChild.getAttribute('class'),'numline');
assert.strictEqual(v.querySelectorAll('.numline path').length,2,'2 jumps forward');
assert.strictEqual(v.querySelectorAll('.numline text').length,11,'numbers 0 to 10');
assert.strictEqual(v.getAttribute('aria-label'),'3 laddoos plus 2 more, above a number line');
// No page style may share these names: it would recolour the picture (a clash once hid the plus sign in dark mode)
const css=[...A.w.document.querySelectorAll('style')].map(e=>e.textContent).join('');
for(const c of ['laddoo','addsign','numline'])assert(!new RegExp('\\.'+c+'\\b').test(css),'page style clash: '+c);
// Operation Hills: the right groups for every sum, no plus sign and no number line
for(let i=0;i<600;i++){const p=A.t.gen('c1_add',1+i%3);if(!p.vis)continue;const [x,y]=p.text.match(/\d+/g).map(Number),h=pic(p.vis),c=cups(h);
  assert.strictEqual(c.filter(k=>k===GREEN).length,x);assert.strictEqual(c.filter(k=>k===PINK).length,y);
  assert(!h.querySelector('.addsign')&&!LINE.test(p.vis));assert.strictEqual(h.getAttribute('aria-label'),`${x} laddoos and ${y} more`)}
// Mangoes and ordinary jumps have no laddoos
for(let i=0;i<300;i++){const m=A.t.gen('c1_count',1+i%3);assert(!/laddoo/.test(m.vis)&&/#3a7d2b/.test(m.vis));
  const j=A.t.gen(ID,2+i%2);assert(!/laddoo/.test(j.vis)&&/aria-label="number line"/.test(j.vis))}
// The live class safety filter keeps the whole picture
const safe=pic(A.t.safeSVG(q.vis));assert.strictEqual(safe.querySelectorAll('*').length,v.querySelectorAll('*').length);assert.deepStrictEqual(cups(safe),cups(v));
ok('answer, choices and pictures');

// ---- new child: wrong, hint, right, then five more quests ----
const riya=A.kid('Testkid1',1),dev=A.kid('Testkid2',1);
A.go(riya);A.start();
assert.strictEqual(A.t.Q.p.text,EN,'laddoo question must come first for a new child');
assert(A.text().includes(EN));
assert(!/5|five/i.test(label(A)),'the description must not give the total');
A.click('[data-act="qlang"]');assert(A.text().includes(HI));assert(!A.text().includes('laddoos'));
assert.strictEqual(label(A),'3 लड्डू और 2 और, नीचे संख्या रेखा');A.click('[data-act="qlang"]');
A.tap(4);assert(!A.t.Q.done&&A.t.Q.fb==='no','first wrong answer gets a nudge and a retry');
assert(!A.t.S.once.laddoo,'a wrong answer is not completion');
A.click('[data-act="hint"]');assert(A.text().includes('Start at 3 in your head.'));
A.tap(5);assert(A.t.Q.done&&A.t.Q.fb==='ok');
assert.strictEqual(A.t.S.stars,1,'a right answer on the retry earns 1 star, as before');
assert(A.t.S.once.laddoo,'completion is recorded');
A.next();assert(!A.finish().includes(EN),'not repeated in the same quest');
for(let i=2;i<=6;i++){
  const n=A.t.S.at.length,stars=A.t.S.stars,d=A.w.pickDiff(ID);
  A.start();assert.strictEqual(A.t.Q.p.d,d,'normal adaptive level after completion');
  if(d>1)assert.notStrictEqual(A.t.Q.p.text,EN);
  const seen=A.finish();
  assert.strictEqual(A.t.S.at.length,n+seen.length,'every answer is kept');assert(A.t.S.stars>stars)}
assert(A.t.S.sk[ID].n>20,'progress built up over the quests');
ok('new child: hint, retry, completion, then 5 normal quests');

// ---- first-try reward ----
const zoya=A.kid('Testkid3',1);A.go(zoya);A.start();A.tap(5);assert.strictEqual(A.t.S.stars,3,'first-try reward is still 3 stars');
ok('first-try reward unchanged');

// ---- a sibling who keeps getting it wrong is never trapped ----
A.go(dev);
for(let i=0;i<3;i++){A.start();assert.strictEqual(A.t.Q.p.text,EN,'still first, whatever a sibling did');
  A.tap(4);A.tap(6);assert(A.t.Q.done,'after two wrong answers the child can move on');assert(A.text().includes('3 + 2 = 5'));
  assert(!A.t.S.once.laddoo);A.next();
  const rest=A.finish();assert(rest.length>=6&&!rest.includes(EN),'only once in each quest')}
A.start();A.tap(5);assert(A.t.S.once.laddoo);A.next();A.finish();
ok('two wrong answers: explanation, move on, offered again next quest');

// ---- existing child, saved before this feature, with lots of progress ----
const saved=A.dump(),key='mk2_'+riya,old=JSON.parse(saved[key]);
delete old.once;saved[key]=JSON.stringify(old);
const B=open(saved);
assert.strictEqual(JSON.stringify(B.t.KIDS[riya].sk),JSON.stringify(old.sk));
assert.strictEqual(B.t.KIDS[riya].stars,old.stars);assert.strictEqual(B.t.KIDS[riya].at.length,old.at.length);
B.go(riya);assert(B.w.pickDiff(ID)>1,'this child is past the easy level');
B.start();assert.strictEqual(B.t.Q.p.text,EN,'laddoo question must come first for an existing child');
B.tap(5);assert.strictEqual(B.t.S.stars,old.stars+3);B.next();B.finish();
ok('existing child: progress kept, question shown first');

// ---- completion survives closing and reopening the app, child by child ----
const C=open(B.dump());
assert(C.t.KIDS[riya].once.laddoo&&C.t.KIDS[dev].once.laddoo&&C.t.KIDS[zoya].once.laddoo);
C.go(riya);C.start();assert.notStrictEqual(C.t.Q.p.text,EN);
const fresh=C.kid('Testkid4',1);C.go(fresh);C.start();assert.strictEqual(C.t.Q.p.text,EN);
ok('completion is remembered separately for each child');

// ---- other classes and Learn mode are unchanged ----
const c2=C.kid('Testkid5',2);C.go(c2);assert(!C.w.firstDue(ID));
C.go(fresh);C.w.startQuest('l',ID);assert(C.t.Q.p.worked,'Learn still opens with a worked example');
ok('Class 2 and Learn mode unchanged');

assert.deepStrictEqual(errs,[]);
console.log('ok laddoo');process.exit(0);
