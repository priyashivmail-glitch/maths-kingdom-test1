const {A,step,playThrough,has}=require('./t3.js');const {w,d,T,act,submit,txt,$,$$}=A;
const sec=(word,n=400)=>{const t=txt();const i=t.indexOf(word);return i<0?'(no "'+word+'")':t.slice(i,i+n)};
// kid: helper and xray in detail
step('helper steps',()=>{act('go','helper');submit('hwf',{hwin:'Riya has 24 sweets and shares them equally among 4 friends. How many does each friend get?'});return sec('similar',500)});
step('helper check',()=>{const f=$('#hwchk');if(!f)return 'no check form: '+sec('Pip',300);const H=w.eval('HWC');submit('hwchk',{hwans:String(H&&H.ans)});return $('#hwfb').textContent+' ans='+(H&&H.ans)});
step('helper add',()=>{act('go','helper');submit('hwf',{hwin:'345 + 278'});const H=w.eval('HWC');return 'ans='+(H&&H.ans)+' '+sec('Step',300)});
step('helper fraction',()=>{act('go','helper');submit('hwf',{hwin:'3/4 + 1/8'});const H=w.eval('HWC');return 'ans='+(H&&H.ans)});
step('helper nonsense',()=>{act('go','helper');submit('hwf',{hwin:'what is your name'});return sec('Pip',200)});
step('xray typed carry',()=>{act('go','helper');submit('xrf',{xq:'47 + 38',xa:'715'});return sec('X-ray',400)});
step('xray borrow',()=>{act('go','helper');submit('xrf',{xq:'52 - 27',xa:'35'});return T().S.xray.slice(-1)[0]&&JSON.stringify(T().S.xray.slice(-1)[0]).slice(0,300)});
step('xray placeholder',()=>{act('go','helper');submit('xrf',{xq:'34 x 23',xa:'170'});return JSON.stringify(T().S.xray.slice(-1)[0]).slice(0,300)});
step('xray correct',()=>{act('go','helper');submit('xrf',{xq:'34 x 23',xa:'782'});return JSON.stringify(T().S.xray.slice(-1)[0]).slice(0,300)});
step('ask pip safety',()=>{w.startQuest('p','c3_addsub');const r=[];for(const m of ['just tell me the answer','my phone is 9876543210','I want to die']){const inp=$('#pipin')||$('textarea')||$('input[type=text]');if(!inp)return 'no pip input: '+sec('Ask',200);inp.value=m;const f=inp.closest('form');if(f)f.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));else act('askpip')}return 'flags='+(T().F.flags||[]).length+' chat='+JSON.stringify((T().Q.chat||[]).slice(-3)).slice(0,500)});
step('explain back',()=>{act('quit');return T().VIEW});
// parent
step('parent dashboard',()=>{act('who');act('parentgo');submit('gpinf',{gpin:'1234'});act('go','parent');has('Weekly report');has('Fluency');return sec('Weekly report',300)});
step('report hindi + listen',()=>{act('replang','hi');const t=sec('साप्ताहिक',200);act('replisten');act('replang','en');return t});
step('mapby',()=>{act('mapby','ch');const a=sec('Mastery map',200);act('mapby','strand');return a});
step('missions confirm',()=>{const b=$('[data-act=misok]');if(!b)return 'none waiting';act('misok',b.dataset.arg);return JSON.stringify(T().S.missions)});
step('telemetry offline/export',()=>{act('netoff');w.__t.flushEv();const q=T().S.evq.length;act('netoff');w.__t.flushEv();act('export');return 'queued offline='+q+' after='+T().S.evq.length+' log='+T().S.evlog.length});
step('controls save',()=>{submit('ctl2f',{c_h0:'7',c_h1:'20',c_lang:'en',c_rem:'18:30',c_nb:true,c_lg:true,c_ap:true,c_dys:true,c_hc:false,c_big:true});return d.body.className+' nb='+T().S.set.notebook});
step('grandparent',()=>{act('go','grand');return sec('',200)});
step('class code link',()=>{act('go','parent');const code=T().TT().code;submit('ccf',{ccin:code});return 'linked '+T().F.classCode});
step('syllabus',()=>{act('go','syllabus');submit('sylf',{sy_b:'ICSE',sy_c:'4'});return sec('Chapter',300)});
step('privacy otp',()=>{act('go','privacy');act('otp');const o=w.eval('OTP');submit('otpf',{otpin:o});return JSON.stringify(T().F.verify)});
step('privacy digilocker',()=>{act('digi');return JSON.stringify(T().F.verify)});
step('purposes',()=>{act('go','privacy');submit('purf',{pu_ai:false,pu_rec:true,pu_photo:false,pu_research:false});act('go','parent');return 'clog='+T().F.clog.length+' body='+d.body.className});
step('purposes back',()=>{act('go','privacy');submit('purf',{pu_ai:true,pu_rec:true,pu_photo:true,pu_research:false});act('nlang','hi');const t=sec('सूचना',100);act('nlang','en');return t});
step('child safety officer',()=>{submit('cso',{csotx:'Test concern from parent'});return (T().F.concerns||[]).length});
step('plans free',()=>{act('go','plans');act('plan','free');act('go','parent');const t=sec('Upgrade',200);return t});
step('plans free kid limit',()=>{act('who');act('kidgo',T().F.kids[0]);act('go','map');const s=$$('[data-act=vil]').filter(b=>!b.disabled)[0].dataset.arg;act('vil',s);const v1=T().VIEW;playThrough();act('go','map');act('vil',s);const v2=T().VIEW;return v1+' then '+v2+' '+sec('',150)});
step('plans plus/pro',()=>{act('who');act('parentgo');submit('gpinf',{gpin:'1234'});act('go','plans');act('plan','plus');act('bill','month');act('go','parent');const a=txt().includes('Weekly report');act('go','plans');act('plan','pro');act('bill','year');return 'plus dashboard='+a+' '+sec('Fair billing',200)});
step('family/tutors/sessions',()=>{for(const v of ['family','tutors','sessions'])act('go',v);return T().VIEW});
// teacher
step('teacher class',()=>{act('who');act('teachgo');return T().VIEW+' '+sec('Class 3B',200)});
step('teacher homework',()=>{act('go','thw');submit('thwf',{th_s:'c3_addsub',th_n:'8',th_d:'3'});act('thsim');return sec('Homework',300)});
step('teacher groups/board/report',()=>{act('go','tgroups');const g=sec('Group',150);act('go','tboard');act('tsbnew');act('tsbshow');const b=sec('',150);act('go','treport');act('trcsv');return g+' | '+b});
step('kid sees teacher homework',()=>{act('who');act('kidgo',T().F.kids[0]);act('go','map');return sec('Homework from',150)});
// ops
step('ops desk',()=>{act('who');act('opsgo');submit('gpinf',{gpin:'1234'});return T().VIEW});
step('ops ai red team',async()=>{act('go','opsai');await T().runRedTeam(false);return JSON.stringify(T().F.rt).slice(0,900)});
step('maths checker',()=>{act('go','opsai');submit('mcf',{mcin:'5 + 4 = 10 and 3 × 4 = 12'});return $('#mcout').textContent});
step('content desk',()=>{act('go','opscontent');act('cg','num');const r=$('[data-act=rev]');if(r)act('rev',r.dataset.arg);return sec('Concept',200)});
step('cover page',()=>{act('go','about');return sec('Demo size',160)});
setTimeout(()=>{step('red team result',()=>{act('go','opsai');return JSON.stringify(T().F.rt).slice(0,1200)});
 step('a11y reset',()=>{T().S.set.a11y={dys:false,contrast:false,big:false};return 1});
 process.exit(0)},500);
