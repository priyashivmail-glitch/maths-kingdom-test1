const {make,api,errs}=require('./h.js');
const dom=make();const A=api(dom);const {w,d,T,act,submit,txt,$,$$}=A;
let fails=0;const step=(n,f)=>{try{const r=f();const e=errs.splice(0);if(e.length)fails++;console.log((e.length?'ERR ':'ok  ')+n+(r!==undefined?' -> '+String(r).slice(0,220):'')+(e.length?' '+e.join(' || ').slice(0,800):''))}catch(x){fails++;console.log('FAIL '+n+': '+String(x&&x.stack||x).split('\n').slice(0,4).join(' | '));errs.splice(0)}};
const has=(s)=>{if(!txt().includes(s))throw new Error('missing text "'+s+'" in: '+txt().slice(0,300))};
function playThrough(maxN=40,wrongFirst=false){let n=0;while(T().VIEW==='quest'&&n++<maxN){const Q=T().Q;if(!Q||!Q.p)throw new Error('no Q.p');
  if(Q.p.worked&&Q.mode==='l'&&Q.i===0){for(let k=0;k<6;k++)if(T().ACT.wstep&&Q.ws<Q.p.steps.length)act('wstep');act('wdone');continue}
  if(Q.done){act('next');continue}
  const a=String(Q.p.ans);if(wrongFirst&&Q.tries===0){if(Q.p.kind==='mc'){const o=(Q.p.choices||[]).map(String).find(c=>c!==a);if(o)act('sel',o)}else{Q.input='9999'}T().ACT.check();continue}
  if(Q.p.kind==='mc')act('sel',a);else Q.input=a;T().ACT.check();if(!T().Q.done)throw new Error('not done after correct answer: '+Q.p.text+' ans='+a+' kind='+Q.p.kind);
  act('next')}
 return T().VIEW+' after '+n}
setTimeout(()=>{
 step('demofam',()=>{act('demofam');has("Who's learning")});
 const kids=()=>T().F.kids;
 step('kidgo',()=>{act('kidgo',kids()[0]);return T().VIEW});
 step('map has autopilot + modes',()=>{act('go','map');has('Learn');has('Challenge');return $$('[data-act=vil]').length+' villages'});
 const sk=()=>T().S.profile.cls?$$('[data-act=vil]').filter(b=>!b.disabled)[0].dataset.arg:null;
 step('practise quest',()=>{act('pickmode','p');act('vil',sk());return playThrough()});
 step('summary', ()=>{has('');return txt().slice(0,150)});
 step('practise with wrong first + hints + altrep',()=>{act('go','map');act('pickmode','p');act('vil',sk());for(let i=0;i<4;i++)act('hint');act('rep');act('qlang');act('qlang');act('padtog');act('padclr');return playThrough(40,true)});
 step('learn mode',()=>{act('go','map');act('pickmode','l');act('vil',sk());return playThrough()});
 step('challenge mode',()=>{act('go','map');act('pickmode','c');const b=$$('[data-act=vil]').filter(b=>!b.disabled)[0];if(!b)return 'no mastered skills';act('vil',b.dataset.arg);return playThrough()});
 step('placement diag',()=>{w.startQuest('diag');return playThrough(80,true)+' placed='+JSON.stringify(T().S.placed).slice(0,150)});
 step('column mode',()=>{w.startQuest('p','c3_addsub');let n=0;while(T().VIEW==='quest'&&!T().Q.col&&n++<20){const Q=T().Q;if(Q.p.kind==='mc')act('sel',String(Q.p.ans));else Q.input=String(Q.p.ans);T().ACT.check();act('next')}if(T().VIEW!=='quest')return 'no column problem seen';act('colmode');const a=String(T().Q.p.ans);for(const ch of a.split('').reverse())act('key',ch);const inp=T().Q.input;T().ACT.check();const ok=T().Q.res.slice(-1)[0];return 'input='+inp+' ans='+a+' ok='+(ok&&ok.ok)+' '+playThrough()});
 step('olympiad section',()=>{act('go','oly');const k=$('[data-act=olysec]');act('olysec',k.dataset.arg);return playThrough()});
 step('mock',()=>{act('go','oly');w.startQuest('mock');return playThrough()});
 step('other exams',()=>{act('go','oly');const b=$$('[data-act=exam]');return b.length+' exam buttons; '+(b[0]?(act('exam',b[0].dataset.arg),playThrough()):'')});
 step('hindi toggle on map',()=>{T().S.set.lang='hi';act('go','map');const t=txt();T().S.set.lang='en';return t.slice(0,200)});
 step('hindi quest',()=>{T().S.set.lang='hi';act('go','map');act('pickmode','p');act('vil',sk());const t=txt();const r=playThrough();T().S.set.lang='en';return t.slice(0,250)+' | '+r});
 step('games list',()=>{act('go','games');return $$('[data-act=game]').map(b=>b.dataset.arg).join(',')+' vm:'+$$('[data-act=vm]').length+' missions forms:'+$$('form.misf').length});
 for(const g of ['arch','pizza','bank','shape','bazaar'])step('game '+g,()=>{act('go','games');act('game',g);let n=0,log=[];while(T().G&&n++<30){const G=T().G;if(G.done||T().VIEW!=='game')break;
   // try generic solve via exposed answer
   const t=txt();log.push((G.r||'')+':'+(G.fb||''));if(G.fb){act('gnext');continue}
   if(G.id==='arch'){const b=$('[data-act=gpick][data-arg="'+G.tgt+'"]');if(!b)throw new Error('no arrow target '+G.tgt);b.click()}
   else{const acts=G.id==='bazaar'?'gpay':'gadd';let guard=0;while(T().G.cur!==T().G.tgt&&guard++<200){const g=T().G;const diff=g.tgt-g.cur;const all=$$('[data-act='+acts+']').map(b=>+b.dataset.arg);const opts=all.filter(v=>v!==0&&(diff>0?v>0&&v<=diff:v<0&&-v<=-diff)).sort((a,b)=>Math.abs(b)-Math.abs(a));if(!opts.length)throw new Error('no move for '+g.id+' cur='+g.cur+' tgt='+g.tgt+' btns='+all);$('[data-act='+acts+'][data-arg="'+opts[0]+'"]').click()}}
   act('gcheck');if(!T().G||!T().G.fb){act('gquit');break}}
   return T().VIEW+' '+log.slice(0,8).join(' ')+' best='+JSON.stringify(T().S.games)});
 step('vm trick',()=>{act('go','games');const b=$('[data-act=vm]');act('vm',b.dataset.arg);return playThrough()});
 step('mission submit',()=>{act('go','games');const f=$('form.misf');if(!f)return 'no mission form';const inp=f.querySelector('input,textarea');if(inp)inp.value='I counted 12 cars and 4 buses outside';f.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));return JSON.stringify(T().S.missions).slice(0,200)});
 step('helper parse/solve',()=>{act('go','helper');const ids=$$('form').map(f=>f.id).join(',');return ids});
 step('homework helper',()=>{submit('hwf',{hwin:'347 + 285'});return txt().match(/Step.{0,200}/)?.[0]||txt().slice(0,300)});
 step('xray',()=>{act('go','helper');const b=$('[data-act=nbpick]');if(b)act('nbpick',b.dataset.arg);return txt().slice(txt().indexOf('X-ray'),txt().indexOf('X-ray')+300)});
 step('trophy+league',()=>{act('go','trophy');has('League');return ''});
 step('lessons/classes/home',()=>{for(const v of ['lessons','classes','home'])act('go',v);return T().VIEW});
 module.exports={A,step,playThrough,has};
 require('./t4.js');
},300);
