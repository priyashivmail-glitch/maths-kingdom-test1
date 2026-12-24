const {make}=require('./h.js');const w=make().window;const t=w.__t;const bad={};
const add=(id,m)=>{(bad[id]=bad[id]||new Set()).add(m)};
const chk=(id,p)=>{const s=JSON.stringify(p);if(/undefined|NaN|null|Infinity/.test(p.text+p.ans+p.why+JSON.stringify(p.hints)))add(id,'bad token: '+p.text+' | '+p.ans+' | '+p.why);
 if(p.ans==null||String(p.ans)==='')add(id,'no ans');
 if(p.mis&&Object.keys(p.mis).includes(String(p.ans)))add(id,'mis key equals ans '+p.ans);
 if(p.choices&&!p.choices.map(String).includes(String(p.ans)))add(id,'ans not in choices '+p.ans+' '+p.choices);
 if(p.why){const c=t.checkMath(p.why);if(c&&c.ok===false)add(id,'checkMath fails: '+p.why+' bad='+JSON.stringify(c.bad))}
 try{t.tr(p.text);(p.hints||[]).forEach(h=>t.tr(h))}catch(e){add(id,'tr err '+e.message)}
};
for(const s of t.SK)for(const d of [1,2,3])for(let i=0;i<150;i++){try{chk(s.id,t.gen(s.id,d))}catch(e){add(s.id,'throw '+e.message)}}
for(const k of t.VM.map(v=>v.id))for(let i=0;i<150;i++){try{chk(k,t.genVM(k))}catch(e){add(k,'throw '+e.message)}}
for(const[k,v] of Object.entries(bad))console.log(k,[...v].slice(0,4).join(' ## ').slice(0,700));
console.log('checked');process.exit(0);
