const {make,api,errs}=require('./h.js');const dom=make();const A=api(dom);const {w,d,T,act,$,$$,txt}=A;
const seen=new Map();
function scan(tag){const tw=d.createTreeWalker(d.querySelector('main')||d.body,4);let n;while(n=tw.nextNode()){const t=n.nodeValue.trim();if(!t||!/[A-Za-z]{3,}.*[A-Za-z]{3,}/.test(t))continue;const p=n.parentElement;if(p.closest('[data-notr],script,style,textarea,svg'))continue;if(!seen.has(t))seen.set(t,tag)}}
setTimeout(()=>{act('demofam');act('kidgo',T().F.kids[0]);T().S.set.lang='hi';
 for(const v of ['map','lessons','games','helper','oly','classes','home','trophy']){act('go',v);scan(v)}
 act('go','map');act('pickmode','l');scan('map-l');act('pickmode','c');scan('map-c');act('pickmode','p');
 const sk=$$('[data-act=vil]').filter(b=>!b.disabled)[0].dataset.arg;
 for(let r=0;r<3;r++){w.startQuest('p',sk);for(let i=0;i<9&&T().VIEW==='quest';i++){scan('quest');for(let h=0;h<4;h++){act('hint');scan('hint')}act('rep');scan('rep');const Q=T().Q;if(Q.p.kind==='mc')act('sel',String(Q.p.ans));else Q.input=String(Q.p.ans);T().ACT.check();scan('fb');act('next')}scan('summary')}
 w.startQuest('l',sk);scan('learn');act('wstep');scan('learn');
 act('go','games');act('game','bank');scan('game');act('gcheck');scan('game');
 for(const[t,v] of seen)console.log(v+'\t'+t.slice(0,160));console.log(errs);process.exit(0)},300);
