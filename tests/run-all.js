// Runs the Maths Kingdom checks with one command: npm test
// 1. Builds test.html from src/ (python3 src/build.py --test).
// 2. Runs each check below and says in plain words what passed and failed.
// Add new test files to CHECKS so they run every time.
const {spawnSync}=require('child_process');
const path=require('path');
const root=path.join(__dirname,'..');

function python(args){
  for(const py of ['python3','python','py']){
    const r=spawnSync(py,args,{cwd:root,encoding:'utf8'});
    if(!r.error)return r;
  }
  return {status:1,stdout:'',stderr:'Python was not found. Install Python 3 and try again.'};
}

let failed=0;
function report(name,ok,detail){
  console.log((ok?'PASS ':'FAIL ')+name+(detail?'\n     '+detail.trim().split('\n').slice(0,12).join('\n     '):''));
  if(!ok)failed++;
}
function node(file,args=[],timeout=120000){
  return spawnSync(process.execPath,[path.join(__dirname,file),...args],{cwd:root,encoding:'utf8',timeout});
}

// Build check: the app and the test copy both build from src/
const b=python(['src/build.py']);
report('app builds (index.html and web/index.html)',b.status===0,b.status===0?'':b.stderr);
const t=python(['src/build.py','--test']);
report('test copy builds (test.html)',t.status===0,t.status===0?'':t.stderr);
if(t.status!==0){console.log('\nStopped: the test copy did not build.');process.exit(1)}

// Every skill's question generator makes 1,200 questions without crashing or looping
const list=node('g1.js');
const skills=(list.stdout||'').trim().split(/\s+/).filter(Boolean);
const bad=[];
for(const s of skills){const r=node('g1.js',[s],60000);if(r.status!==0||!/^ok /m.test(r.stdout))bad.push(s+(r.signal?' (timed out)':''))}
report(`question generators work for all ${skills.length} skills`,skills.length>0&&bad.length===0,bad.length?'Problem skills: '+bad.join(', '):'');

// Every generated question has an answer, the answer is among the choices, and worked explanations pass the maths checker
const g2=node('g2.js',[],300000);
const g2bad=(g2.stdout||'').trim().split('\n').filter(l=>l&&l!=='checked');
report('generated questions and explanations are consistent',g2.status===0&&/checked/.test(g2.stdout)&&g2bad.length===0,g2bad.join('\n')||g2.stderr);

// Main journeys open without errors: tutor, lesson, class, booking, safety desk
const t10=node('t10.js');
const t10bad=(t10.stdout||'').trim().split('\n').filter(l=>l&&!l.startsWith('ok '));
report('staff screens still work with the switch on',t10.status===0&&t10bad.length===0,t10bad.join('\n')||t10.stderr);

// The Class 1 laddoo story sum in Number Valley: comes first until answered right, for new and existing children
const lad=node('laddoo.js');
report('laddoo question works in English and Hindi',lad.status===0&&/^ok laddoo/m.test(lad.stdout),lad.status===0?'':lad.stdout+lad.stderr);

// Ask Pip privacy, with a fake AI: blocked messages and private details are never sent or saved
const pip=node('pip.js');
report('Ask Pip: blocked messages and private details stay out of the AI and the log',pip.status===0&&/^ok pip/m.test(pip.stdout),pip.status===0?'':pip.stdout+pip.stderr);

// Switch off (what families get): every button on every screen, old links, alerts, consent, camera, saved progress
const scr=node('screens.js',[],300000);
report('self-paced app: no hidden or blank screens, protections kept',scr.status===0&&/^ok screens/m.test(scr.stdout),scr.status===0?'':scr.stdout+scr.stderr);

// Add new checks above this line.
console.log(failed?`\n${failed} check(s) failed.`:'\nAll checks passed.');
process.exit(failed?1:0);
