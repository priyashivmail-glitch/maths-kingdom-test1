const {make,errs}=require('./h.js');const w=make().window;const id=process.argv[2];
const ids=id?[id]:w.__t.SK.map(s=>s.id);
if(!id){console.log(ids.join(' '));process.exit(0)}
for(const d of [1,2,3])for(let i=0;i<400;i++){w.__t.gen(id,d)}
console.log('ok '+id);process.exit(0)
