// The staff screens must keep working when the switch is on (make's second argument)
const {make,api,errs}=require('./h.js');const dom=make(null,true);const A=api(dom);const {w,d,T,act,submit,txt,$,$$}=A;
const step=(n,f)=>{try{const r=f();const e=errs.splice(0);console.log((e.length?'ERR ':'ok  ')+n+' -> '+String(r).slice(0,300)+(e.length?' '+e.join(' || ').slice(0,600):''))}catch(x){errs.splice(0);console.log('FAIL '+n+' '+(x.stack||x).split('\n').slice(0,3).join(' | '))}};
setTimeout(()=>{act('demofam');
 step('tutor sign-in',()=>{act('tutorgo');const b=$$('[data-act=tsign]').filter(b=>!b.disabled)[0];act('tsign',b.dataset.arg);for(const v of ['tday','tavail','tprofile'])act('go',v);return T().VIEW});
 step('kid lesson',()=>{act('who');act('kidgo',T().F.kids[0]);act('go','lessons');const b=$('[data-act=lesson]');act('lesson',b.dataset.arg);act('lnext');act('lnext');act('lclose');return T().VIEW});
 step('kid join class',()=>{act('go','classes');const b=$('[data-act=join]');if(!b)return 'no join';act('join',b.dataset.arg);const v=T().VIEW;act('cleave');return v+' -> '+T().VIEW});
 step('parent book tutor',()=>{act('who');act('parentgo');submit('gpinf',{gpin:'1234'});act('go','tutors');const b=$('[data-act=tpage],[data-act=topic]');return T().VIEW+' '+(b?b.dataset.act:'')});
 step('parent watch',()=>{act('go','sessions');const b=$('[data-act=watch]');if(b){act('watch',b.dataset.arg);const v=T().VIEW;act('cleave');return v}return 'no live class'});
 step('ops desk old',()=>{act('who');act('opsgo');submit('gpinf',{gpin:'1234'});act('go','ops');return txt().slice(0,150)});
 step('wipe',()=>{act('who');return T().VIEW});
 process.exit(0)},300);
