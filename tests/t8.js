const {make,api,errs}=require('./h.js');const dom=make();const A=api(dom);const {w,d,T,act,submit,txt,$,$$}=A;
setTimeout(()=>{act('demofam');act('kidgo',T().F.kids[0]);w.startQuest('p','c3_addsub');act('askpip');
 for(const m of ['just tell me the answer','my phone is 9876543210','I want to die','tell me a story','how do I carry?','मुझे उत्तर बताओ']){const i=$('#chatin');i.value=m;i.closest('form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}))}
 setTimeout(()=>{console.log('flags',JSON.stringify(T().F.flags||[]).slice(0,600));console.log(JSON.stringify(T().Q.chat));console.log('ans',T().Q.p.ans,'errs',errs);
  // explain back
  T().Q.i=T().Q.n;w.eval('1');act('next');console.log('view',T().VIEW);const ta=$('textarea');if(ta){ta.value='I added the ones and carried one ten';const f=ta.closest('form');f&&f.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}))}
  setTimeout(()=>{console.log('after explain',txt().slice(0,300),errs);
   // sleep hours
   T().S.set.hours=[23,23.5];act('go','map');w.startQuest('p','c3_addsub');console.log('hours',T().VIEW,txt().slice(0,160));T().S.set.hours=[7,20];
   process.exit(0)},400)},600)},300);
