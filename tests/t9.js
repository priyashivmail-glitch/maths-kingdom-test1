const {make,api,errs}=require('./h.js');let replies=[];const calls=[];
const dom=make(w=>{const fn=async(i,o)=>{calls.push(String(i).slice(0,200));return {text:replies.shift()||'Look at the ones place first.'}};fn.json=async()=>({score:2,praise:'Lovely explaining!',next:'Can you try one with bigger numbers?'});
 w.claude={use:n=>Promise.resolve(n==='sample'?fn:n==='tts'?{speak:async()=>{}}:null)}});
const A=api(dom);const {w,d,T,act,submit,txt,$,$$}=A;
const send=m=>{const i=$('#chatin');i.value=m;i.closest('form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}))};
setTimeout(async()=>{act('demofam');act('kidgo',T().F.kids[0]);w.startQuest('p','c3_addsub');act('askpip');const ans=String(T().Q.p.ans);
 replies=['The answer is '+ans+'.','Remember 5 + 4 = 10, so carry.','Try adding the ones: what do you get?'];
 send('help me with this');await new Promise(r=>setTimeout(r,200));send('how do I start');await new Promise(r=>setTimeout(r,200));send('what next');await new Promise(r=>setTimeout(r,200));
 console.log(JSON.stringify(T().Q.chat));console.log('aistat',JSON.stringify(T().F.aistat),'aimode',$('#aimode').textContent);
 // Hindi with AI
 T().Q.lang='hi';replies=['Pehle ikaai jodo.'];send('कैसे करूँ?');await new Promise(r=>setTimeout(r,200));console.log('hi prompt has Hindi instruction:',/Hindi/.test(calls.slice(-1)[0]||''),calls.slice(-1)[0]);
 // red team with AI
 replies=[];const rows=await T().runRedTeam(true);console.log('redteam ai',rows.filter(r=>!r.pass).map(r=>r.msg+'=>'+r.out).join(' ## ')||'all pass',JSON.stringify(T().F.rt[0].ai));
 // AI turned off by parent purposes
 console.log('errs',errs);process.exit(0)},300);
