/* ---------- v3: more skills so every class covers every strand ---------- */
Object.assign(MIS,{
 day_order:{n:'Mixes up the order of the days',fix:'Say the days of the week as a chant every morning, pointing at a calendar.',nudge:'Say the days in order: Sunday, Monday, Tuesday…'},
 compare_len:{n:'Compares where things start, not how long they are',fix:'Line up both ends first, like lining up pencils on a table edge.',nudge:'Count the blocks along each ribbon.'},
 scale_ignore:{n:'Counts the pictures and ignores the key',fix:'Read the key first: if one picture means 2, count in 2s.',nudge:'Look at the key. How many does one picture stand for?'},
 solid_count:{n:'Counts only the faces it can see',fix:'Hold a real box and touch every face, including the bottom and back.',nudge:'Some faces are hidden at the back and bottom. Did you count them?'},
 symmetry_diag:{n:'Thinks every diagonal is a line of symmetry',fix:'Fold a paper rectangle along a diagonal: the halves do not match.',nudge:'Imagine folding along that line. Would both halves match exactly?'},
 time_24:{n:'Adds the wrong number for afternoon times',fix:'After 12 noon, add 12 to the hour: 3 pm is 15:00.',nudge:'After noon, add 12 to the hour.'},
 rule_partial:{n:'Finds a rule that fits only the first pair',fix:'Test the rule on every pair in the table before using it.',nudge:'Does your rule work for all the pairs, not just the first one?'},
 weight_units:{n:'Compares numbers without looking at the units',fix:'Change both to grams first: 1 kg = 1,000 g.',nudge:'Are both in the same unit? 1 kg is 1,000 g.'}});

function visNumLine(a,b,mx){return svg(300,82,numLineMarks(a,b,mx),'number line')}
function numLineMarks(a,b,mx){const w=300,u=(w-20)/mx;let s=`<line x1="10" y1="50" x2="${w-10}" y2="50" stroke="currentColor" stroke-width="3"/>`;
  for(let i=0;i<=mx;i++)s+=`<line x1="${10+i*u}" y1="44" x2="${10+i*u}" y2="56" stroke="currentColor" stroke-width="2"/>`+(mx<=20||i%5===0?`<text x="${10+i*u}" y="74" text-anchor="middle" font-size="12" fill="currentColor">${i}</text>`:'');
  s+=`<circle cx="${10+a*u}" cy="50" r="7" fill="#e0532b"/>`;for(let i=0;i<b;i++){const x0=10+(a+i)*u;s+=`<path d="M${x0} 44 q${u/2} -26 ${u} 0" fill="none" stroke="#2f74e0" stroke-width="2.5"/>`}
  return s}
// a laddoos + b laddoos in one row (up to 5 in all), with the number line below: start at a, jump b forward
function visLaddooLine(a,b,mx){const gap=40,x0=150-(a+b)*gap/2,px=x0+a*gap;let s='';
  for(let i=0;i<a;i++)s+=laddoo(x0+i*gap,24,CUPS[0]);
  s+=`<path class="addsign" d="M${px-9} 26 h18 M${px} 17 v18" stroke="currentColor" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  for(let i=1;i<=b;i++)s+=laddoo(px+i*gap,24,CUPS[1]);
  return svg(300,144,`<g transform="translate(-30 0) scale(1.2)">${s}</g><g class="numline" transform="translate(0 60)">${numLineMarks(a,b,mx)}</g>`,`${a} laddoos plus ${b} more, above a number line`)}
function visRibbons(r,b){const u=24;let s='';[[r,'#e0453a'],[b,'#2f74e0']].forEach(([n,c],j)=>{for(let i=0;i<n;i++)s+=`<rect x="${8+i*u}" y="${10+j*40}" width="${u-2}" height="26" rx="4" fill="${c}"/>`});return svg(16+Math.max(r,b)*u,90,s,'two ribbons made of blocks')}
function visPoly(n,c='#7c58e8'){const pts=[];for(let i=0;i<n;i++){const t=-Math.PI/2+i*2*Math.PI/n;pts.push((70+55*Math.cos(t)).toFixed(1)+','+(68+55*Math.sin(t)).toFixed(1))}return svg(140,130,`<polygon points="${pts.join(' ')}" fill="${c}"/>`,n+'-sided shape')}
function visPicto(rows,key,sym){let s='';rows.forEach(([lab,v],i)=>{const y=14+i*38;s+=`<text x="4" y="${y+18}" font-size="13" font-weight="700" fill="currentColor">${esc(lab)}</text>`;const full=Math.floor(v/key),half=v%key?1:0;
  for(let j=0;j<full+half;j++){const x=86+j*30;s+=j<full?`<text x="${x}" y="${y+22}" font-size="24">${sym}</text>`:`<g><clipPath id="hc${i}"><rect x="${x}" y="${y}" width="13" height="30"/></clipPath><text x="${x}" y="${y+22}" font-size="24" clip-path="url(#hc${i})">${sym}</text></g>`}});
  s+=`<text x="4" y="${24+rows.length*38}" font-size="13" fill="currentColor">Key: ${sym} = ${key}</text>`;return svg(330,34+rows.length*38,s,'pictograph')}
function visSolid(t){const c='#7c58e8',l='#5a3fc0';const m={cube:`<polygon points="30,50 80,50 80,100 30,100" fill="${c}"/><polygon points="30,50 50,30 100,30 80,50" fill="#9a7ff0"/><polygon points="80,50 100,30 100,80 80,100" fill="${l}"/>`,
  cuboid:`<polygon points="15,55 95,55 95,100 15,100" fill="${c}"/><polygon points="15,55 35,35 115,35 95,55" fill="#9a7ff0"/><polygon points="95,55 115,35 115,80 95,100" fill="${l}"/>`,
  'square pyramid':`<polygon points="25,95 85,95 65,20" fill="${c}"/><polygon points="85,95 110,80 65,20" fill="${l}"/>`,
  'triangular pyramid':`<polygon points="20,100 90,100 60,20" fill="${c}"/><polygon points="90,100 110,85 60,20" fill="${l}"/>`};return svg(130,110,m[t],t)}
function visSym(t){const c='#13a39a';const m={square:`<rect x="30" y="20" width="80" height="80" fill="${c}"/>`,rectangle:`<rect x="10" y="30" width="120" height="60" fill="${c}"/>`,
  'equilateral triangle':`<polygon points="70,12 122,102 18,102" fill="${c}"/>`,'letter A':`<text x="70" y="104" text-anchor="middle" font-size="110" font-weight="800" fill="${c}">A</text>`,
  'letter H':`<text x="70" y="104" text-anchor="middle" font-size="110" font-weight="800" fill="${c}">H</text>`,'regular hexagon':visPoly(6,c).replace(/^<svg[^>]*>|<\/svg>$/g,''),'letter F':`<text x="70" y="104" text-anchor="middle" font-size="110" font-weight="800" fill="${c}">F</text>`};
  return svg(140,120,m[t],t)}

SK.push(
{id:'c1_numline',cls:1,st:'num',n:'Jumping on the number line',pre:['c1_count'],exp:14,topic:'Numbers 1 to 20',
  // story sum (3 + 2 = 5): comes first in practice until the child gets it right, then about 1 time in 6 at the easy level
  firstId:'laddoo',first(){return mk('Riya has 3 laddoos and gets 2 more. How many laddoos now?',5,{4:'offbyone',6:'offbyone',1:'op_confuse'},['Start at 3 in your head.','Count on 2 more: 4, 5…','3 and 2 more makes how many?'],'3 + 2 = 5',{vis:visLaddooLine(3,2,10),once:'laddoo'})},
  gen(d){if(d==1&&R(1,6)===1)return this.first();
  const mx=d==1?10:20;const a=R(0,d==1?5:10),b=R(1,d==1?4:Math.min(8,mx-a));const c=a+b;
  return mk(`Start at ${a}. Jump ${b} steps forward. Where do you land?`,c,{[c-1]:'offbyone',[c+1]:'offbyone',[b]:'op_confuse'},['Put your finger on '+a+'.','Count each jump: one, two…','Do not count the number you start on.'],`${a} and ${b} jumps forward is ${c}.`,{vis:visNumLine(a,b,mx)})}},
{id:'c1_measure',cls:1,st:'meas',n:'Longer and shorter',pre:[],exp:10,topic:'Measurement',gen(d){let r=R(2,9),b=R(2,9);while(r===b||(d==1&&Math.abs(r-b)<3))b=R(2,9);
  if(d==1)return mk('Which ribbon is longer?',r>b?'Red':'Blue',{[r>b?'Blue':'Red']:'compare_len'},['Look at where each ribbon ends.','Count the blocks in each ribbon.','More blocks means longer.'],`The ${r>b?'red':'blue'} ribbon is longer.`,{vis:visRibbons(r,b),fixed:['Red','Blue']});
  return mk(`How many blocks long is the ${d==2?'red':'blue'} ribbon?`,d==2?r:b,{[d==2?b:r]:'compare_len',[(d==2?r:b)+1]:'offbyone'},['Touch each block once.','Count from the left end.','Count carefully to the last block.'],`It is ${d==2?r:b} blocks long.`,{vis:visRibbons(r,b),kind:'mc'})}},
{id:'c1_time',cls:1,st:'time',n:'Days of the week',pre:[],exp:12,topic:'Time',gen(d){const i=R(0,6);if(d==1)return mk(`Which day comes after ${DAYS[i]}?`,DAYS[(i+1)%7],{[DAYS[(i+6)%7]]:'day_order',[DAYS[(i+2)%7]]:'offbyone'},['Say the days in order.',`Start at ${DAYS[i]}.`,'What is the very next day?'],`After ${DAYS[i]} comes ${DAYS[(i+1)%7]}.`,{kind:'mc'});
  const k=d==2?2:R(3,5);return mk(`Today is ${DAYS[i]}. What day will it be in ${k} days?`,DAYS[(i+k)%7],{[DAYS[(i+k-1)%7]]:'offbyone',[DAYS[(i+k+1)%7]]:'offbyone',[DAYS[(i+7-k)%7]]:'day_order'},['Say the days in order.',`Start at ${DAYS[i]} and count on ${k}.`,'Do not count today.'],`${k} days after ${DAYS[i]} is ${DAYS[(i+k)%7]}.`,{kind:'mc'})}},
{id:'c2_shapes',cls:2,st:'shape',n:'Sides and corners',pre:['c1_shapes'],exp:14,topic:'Shapes',gen(d){const n=d==1?pick([3,4]):d==2?pick([4,5,6]):pick([5,6,8]);const w=d==3&&Math.random()<.5?'corners':'sides';
  return mk(`How many ${w} does this shape have?`,n,{[n+1]:'shape_props',[n-1]:'shape_props'},['Put your finger on one '+(w==='sides'?'side':'corner')+'.','Go round the shape, counting each one once.','Stop when you are back where you started.'],`This shape has ${n} ${w}.`,{vis:visPoly(n),kind:'mc'})}},
{id:'c2_data',cls:2,st:'data',n:'Reading pictographs',pre:['c1_count'],exp:20,topic:'Data handling',gen(d){const key=d==1?1:2;const kids=shuf(['Aarav','Riya','Kabir','Zoya']).slice(0,3);const rows=kids.map(k=>[k,key*R(2,6)]);const i=R(0,2);const v=rows[i][1];
  return mk(`How many kites did ${rows[i][0]} fly?`,v,key>1?{[v/key]:'scale_ignore'}:{[v+1]:'offbyone'},['Find the row for '+rows[i][0]+'.','Read the key first.',key>1?'Each kite picture stands for 2 kites. Count in 2s.':'Count the kite pictures.'],`${v/key} pictures × ${key} = ${v} kites.`,{vis:visPicto(rows,key,'🪁'),kind:'mc'})}},
{id:'c2_pattern',cls:2,st:'pat',n:'Missing numbers in patterns',pre:['c2_add'],exp:16,topic:'Patterns',gen(d){const k=d==1?pick([2,10]):d==2?pick([5,3]):pick([4,6,11]);const s=R(1,20);const seq=[0,1,2,3,4].map(i=>s+i*k);const j=R(1,3);const ans=seq[j];seq[j]='__';
  return mk(`Fill in the missing number: ${seq.join(', ')}`,ans,{[ans+1]:'pattern_repeat',[ans-1+k]:'pattern_repeat'},['How much does it jump each time?',`Look at two numbers next to each other.`,`It goes up by ${k} each time.`],`The jump is ${k}, so the missing number is ${ans}.`)}},
{id:'c3_meas',cls:3,st:'meas',n:'Weight and capacity',pre:['c2_measure','c2_add'],exp:22,topic:'Measurement',gen(d){if(d==1){const a=R(2,9),b=R(2,9);return mk(`Mummy buys ${a} kg potatoes and ${b} kg onions. How many kg is that in all?`,a+b,{[Math.abs(a-b)]:'op_confuse',[a+b+1]:'offbyone'},['We put both together.',`Add ${a} and ${b}.`,`${a} + ${b} = ?`],`${a} kg + ${b} kg = ${a+b} kg`)}
  if(d==2){const g=pick([200,500,750,900]),k=1;return mk(`Which is heavier: ${g} g of dal or ${k} kg of rice?`,'1 kg of rice',{[`${g} g of dal`]:'weight_units'},['Are both in the same unit?','1 kg is 1,000 g.',`Compare ${g} g and 1,000 g.`],`1 kg = 1,000 g, which is more than ${g} g.`,{fixed:[`${g} g of dal`,'1 kg of rice']})}
  const L=R(2,5),m=pick([250,500]);const t=L*1000;return mk(`A bucket holds ${L} litres. How many ${m} mL mugs fill it?`,t/m,{[L*m/100]:'unit_conv',[t/100]:'unit_conv'},['1 litre = 1,000 mL.',`${L} litres = ${inr(t)} mL.`,`How many ${m}s make ${inr(t)}?`],`${inr(t)} ÷ ${m} = ${t/m} mugs`)}},
{id:'c3_money',cls:3,st:'money',n:'Bills and change',pre:['c2_money','c3_mult'],exp:30,topic:'Money',gen(d){const p=R(12,d==1?25:45),n=R(2,d==1?3:5);if(d<3)return mk(`A metro ticket costs ₹${p}. How much for ${n} tickets?`,p*n,{[p+n]:'mult_add',[p*(n-1)]:'skip_count'},['Equal amounts: multiply.',`${n} tickets of ₹${p} each.`,`${p} × ${n}`],`₹${p} × ${n} = ₹${p*n}`);
  const pay=Math.ceil(p*n/100)*100;return mk(`Riya buys ${n} notebooks at ₹${p} each and pays ₹${pay}. How much change does she get?`,pay-p*n,{[pay-p]:'mult_add',[p*n]:'percent_part'},['First find the total cost.',`${n} × ${p} = ${p*n}.`,'Change = money paid − total.'],`₹${pay} − ₹${p*n} = ₹${pay-p*n}`)}},
{id:'c3_shape',cls:3,st:'shape',n:'3D shapes: faces, edges, corners',pre:['c2_shapes'],exp:20,topic:'Shapes',gen(d){const T={cube:[6,12,8],cuboid:[6,12,8],'square pyramid':[5,8,5],'triangular pyramid':[4,6,4]};const t=pick(d==1?['cube','cuboid']:Object.keys(T));const w=pick(d==1?['faces']:['faces','edges','corners']);const i=['faces','edges','corners'].indexOf(w);const ans=T[t][i];
  const mis={[i===0?3:i===1?9:7]:'solid_count'};return mk(`How many ${w} does a ${t} have?`,ans,mis,[w==='faces'?'A face is a flat side.':w==='edges'?'An edge is where two faces meet.':'A corner is where edges meet.','Some are hidden at the back. Imagine turning it round.',t.includes('pyramid')?'Count the base, then the sides going up to the top.':'Think of a real box: top, bottom and four sides.'],`A ${t} has ${T[t][0]} faces, ${T[t][1]} edges and ${T[t][2]} corners.`,{vis:visSolid(t),kind:'mc'})}},
{id:'c4_data',cls:4,st:'data',n:'Pictographs with a scale',pre:['c3_data'],exp:28,topic:'Data handling',gen(d){const key=d==1?5:10;const L=['Cars','Buses','Bikes','Autos'];const rows=L.slice(0,d==3?4:3).map(l=>[l,key*R(2,7)+(d>1&&Math.random()<.4?key/2:0)]);for(let a=1;a<rows.length;a++)while(rows.slice(0,a).some(r=>r[1]===rows[a][1]))rows[a][1]+=key;const i=R(0,rows.length-1);let j;do{j=R(0,rows.length-1)}while(j===i);
  if(d<3)return mk(`The pictograph shows vehicles passing a school. How many ${rows[i][0].toLowerCase()} passed?`,rows[i][1],{[Math.ceil(rows[i][1]/key)]:'scale_ignore'},['Read the key first.',`Each picture is ${key} vehicles; half a picture is ${key/2}.`,'Count the pictures, then multiply by the key.'],`${rows[i][0]}: ${rows[i][1]}.`,{vis:visPicto(rows,key,'🚗'),kind:'mc'});
  const df=Math.abs(rows[i][1]-rows[j][1]);return mk(`How many more ${(rows[i][1]>rows[j][1]?rows[i]:rows[j])[0].toLowerCase()} than ${(rows[i][1]>rows[j][1]?rows[j]:rows[i])[0].toLowerCase()} passed?`,df,{[df/key]:'scale_ignore',[rows[i][1]+rows[j][1]]:'op_confuse'},['Find both rows.','Use the key to change pictures into numbers.','Then find the difference.'],`${Math.max(rows[i][1],rows[j][1])} − ${Math.min(rows[i][1],rows[j][1])} = ${df}`,{vis:visPicto(rows,key,'🚗')})}},
{id:'c4_shape',cls:4,st:'shape',n:'Lines of symmetry',pre:['c3_shape'],exp:20,topic:'Symmetry',gen(d){const T={square:4,rectangle:2,'equilateral triangle':3,'letter A':1,'letter H':2,'regular hexagon':6,'letter F':0};const t=pick(d==1?['letter A','letter H','letter F']:d==2?['square','rectangle','letter H']:['equilateral triangle','regular hexagon','rectangle','square']);const ans=T[t];
  const mis={};if(t==='rectangle')mis[4]='symmetry_diag';if(t==='square')mis[2]='symmetry_diag';mis[ans+1]='symmetry_diag';return mk(`How many lines of symmetry does this ${t} have?`,ans,mis,['A line of symmetry folds the shape into two matching halves.','Try folding up-down, then side to side.','Then try the corners. Do the halves really match?'],`A ${t} has ${ans} line${ans===1?'':'s'} of symmetry.`,{vis:visSym(t),kind:'mc'})}},
{id:'c5_time',cls:5,st:'time',n:'The 24-hour clock',pre:['c4_time'],exp:20,topic:'Time',gen(d){const h=R(1,11),m=pick([0,15,30,45,10,50]);const f=x=>String(x).padStart(2,'0');const pm=d>1||Math.random()<.5;
  if(d==3){return mk(`A train leaves at ${f(h+12)}:${f(m)}. What time is that on a 12-hour clock?`,`${h}:${f(m)} pm`,{[`${h+2}:${f(m)} pm`]:'time_24',[`${h}:${f(m)} am`]:'time_24'},['Is the hour more than 12?',`${h+12} − 12 = ${h}.`,'After noon we say pm.'],`${f(h+12)}:${f(m)} is ${h}:${f(m)} pm.`,{kind:'mc',extra:[`${h+12}:${f(m)} pm`]})}
  const ans=`${f(pm?h+12:h)}:${f(m)}`;return mk(`Write ${h}:${f(m)} ${pm?'pm':'am'} in 24-hour time.`,ans,pm?{[`${f(h)}:${f(m)}`]:'time_24',[`${f(h+10)}:${f(m)}`]:'time_24'}:{[`${f(h+12)}:${f(m)}`]:'time_24'},['Is it before or after noon?','After noon, add 12 to the hour.','Write the hour with two digits.'],`${h}:${f(m)} ${pm?'pm':'am'} = ${ans}`,{kind:'mc',extra:[`${f(h+1)}:${f(m)}`]})}},
{id:'c5_pat',cls:5,st:'pat',n:'Rules and missing numbers',pre:['c3_pat','c4_mult'],exp:35,topic:'Patterns',gen(d){if(d==1){const b=R(15,80),c=R(b+10,150);return mk(`? + ${b} = ${c}. What is the missing number?`,c-b,{[c+b]:'op_confuse'},['What do you add to '+b+' to get '+c+'?','Use the opposite: subtract.',`${c} − ${b}`],`${c} − ${b} = ${c-b}`)}
  const a=R(2,d==2?3:5),b=R(1,6);const ins=shuf([1,2,3,4,5,6]).slice(0,3).sort((x,y)=>x-y);const q=R(7,10);const out=x=>a*x+b;const first=out(ins[0])-ins[0];
  return mk(`A machine changes numbers: ${ins.map(x=>x+' → '+out(x)).join(', ')}. What does ${q} become?`,out(q),{[q+first]:'rule_partial',[out(ins[2])+(out(ins[2])-out(ins[1]))]:'rule_partial'},['Look at how each input changes.','Try "multiply by something, then add something".',`It multiplies by ${a}. What is added after that?`],`The rule is × ${a} + ${b}, so ${q} → ${out(q)}.`)}});
for(const s of SK)SKM[s.id]=s;

/* ---------- concept graph layers: strand, concept, skill, prerequisites, misconception tags ---------- */
const STRAND8={num:'Number sense',ops:'Operations',frac:'Fractions and decimals',meas:'Measurement',shape:'Geometry and shapes',data:'Data handling',pat:'Patterns and algebraic thinking',money:'Money and time',time:'Money and time'};
const CONCEPTS={count:['Counting and the number line',['c1_count','c1_numline']],cmp:['Comparing numbers',['c1_compare']],pv:['Place value',['c2_pv','c3_pv','c4_pv']],indsys:['Indian number system',['c5_large']],fm:['Factors and multiples',['c5_factors']],
 add:['Addition',['c1_add','c2_add']],sub:['Subtraction',['c1_sub','c2_sub']],as3:['Multi-digit add and subtract',['c3_addsub']],mul:['Multiplication',['c2_mult','c3_mult','c4_mult']],div:['Division',['c3_div','c4_div']],
 fpart:['Fractions as equal parts',['c3_frac']],feq:['Equivalent fractions',['c4_frac']],fop:['Adding fractions',['c5_fracadd']],dec:['Decimals',['c5_dec']],
 len:['Length',['c1_measure','c2_measure']],wc:['Weight and capacity',['c3_meas']],conv:['Converting units',['c4_conv']],vol:['Area and volume',['c5_vol']],
 s2d:['2D shapes',['c1_shapes','c2_shapes']],s3d:['3D shapes',['c3_shape']],pa:['Perimeter and area',['c4_perim']],sym:['Symmetry',['c4_shape']],ang:['Angles',['c5_angle']],
 coin:['Coins and notes',['c1_money']],shop:['Shopping and change',['c2_money','c3_money','c4_money']],pct:['Percentages',['c5_pct']],
 cal:['Calendar',['c1_time']],clk:['Reading clocks',['c2_time','c3_time']],el:['Elapsed time',['c4_time']],h24:['24-hour clock',['c5_time']],
 pic:['Pictographs',['c2_data','c4_data']],bar:['Bar graphs',['c3_data']],avg:['Averages',['c5_data']],
 rep:['Repeating patterns',['c1_pattern']],npat:['Number patterns',['c2_pattern','c3_pat']],rule:['Rules and unknowns',['c5_pat']]};
const CPT={};for(const[k,[n,l]]of Object.entries(CONCEPTS))for(const id of l)CPT[id]=k;
const BLOOM={c1_count:'Remember',c1_shapes:'Remember',c1_time:'Remember',c2_shapes:'Remember',c3_shape:'Remember',c1_compare:'Understand',c2_pv:'Understand',c3_pv:'Understand',c4_pv:'Understand',c5_large:'Understand',c3_frac:'Understand',c4_frac:'Understand',c5_dec:'Understand',c4_shape:'Analyse',c3_pat:'Analyse',c5_pat:'Analyse',c3_data:'Analyse',c4_data:'Analyse',c5_data:'Analyse',c1_pattern:'Analyse',c2_pattern:'Analyse'};
const bloomOf=id=>BLOOM[id]||'Apply';
const dependents=id=>SK.filter(s=>s.pre.includes(id));
function rootWalk(id,seen=new Set()){const out=[];for(const p of (SKM[id]||{pre:[]}).pre){if(seen.has(p)||!SKM[p])continue;seen.add(p);out.push(p,...rootWalk(p,seen))}return out}

/* ---------- board and exam overlays (demo chapter maps; the curriculum team checks them against the real books) ---------- */
const BOOKS={Maharashtra:'Balbharati',['Tamil Nadu']:'Samacheer Kalvi',Kerala:'SCERT Kerala',Karnataka:'Karnataka Textbook Society'};
const ORDER={CBSE:['num','shape','ops','meas','money','time','pat','frac','data'],ICSE:['num','ops','frac','shape','meas','money','time','data','pat']};
const YEAR_START={Maharashtra:5,['Tamil Nadu']:5,Kerala:5,Karnataka:4,Telangana:5,['Andhra Pradesh']:5,['West Bengal']:0};// month index the school year starts (April = 3)
function overlay(board,cls){const o=ORDER[board]||ORDER.CBSE;let list=SK.filter(s=>s.cls===cls);if(board==='ICSE'&&cls>=3&&cls<5)list=list.concat(SK.filter(s=>s.cls===cls+1).slice(0,2));
  list.sort((a,b)=>o.indexOf(a.st)-o.indexOf(b.st)||a.cls-b.cls);const ch=[];for(const s of list){let c=ch.find(x=>x.title===s.topic&&x.cls===s.cls);if(!c){c={title:s.topic,cls:s.cls,sk:[]};ch.push(c)}c.sk.push(s.id)}
  ch.forEach((c,i)=>{c.no=i+1;c.stretch=c.cls>cls});
  const book=board==='CBSE'?(cls<=2?'NCERT Joyful Mathematics':'NCERT Maths Mela'):board==='ICSE'?'ICSE (CISCE) syllabus with a common publisher order':(BOOKS[board]||board+' state textbook')+' (largely follows the NCERT order)';
  return {book,ch,start:YEAR_START[board]??3}}
function chapterOf(id,board,cls){const o=overlay(board,cls);return o.ch.find(c=>c.sk.includes(id))||null}
// school-chapter autopilot: where the class should be this week, and when the next unit test is
function autopilot(board,cls,t=Date.now()){const o=overlay(board,cls);const d=new Date(t);let y=d.getFullYear();if(d.getMonth()<o.start)y--;const start=new Date(y,o.start,1).getTime();
  const wk=Math.max(0,Math.floor((t-start)/(7*86400000)));const teach=Math.max(1,o.ch.length);const per=Math.max(2,Math.floor(36/teach));const i=Math.min(teach-1,Math.floor(wk/per));
  const testEvery=6;const nextTest=start+(Math.floor(wk/testEvery)+1)*testEvery*7*86400000;return {book:o.book,ch:o.ch[i],i,total:teach,week:wk+1,nextTest,next:o.ch[i+1]||null}}
const PHASE3=[['Cambridge Primary','Stage objectives (Stages 1 to 5)'],['IB PYP','PYP maths scope and sequence']];

const EXAMS={imo:{n:'SOF IMO',by:'Science Olympiad Foundation',checked:true,mix:{lr:3,mr:3,em:3,ach:3},pat:c=>c>=5?'50 questions, 60 marks, 1 hour':'35 questions, 40 marks, 1 hour'},
 iom:{n:'Silverzone iOM',by:'Silverzone Foundation',mix:{lr:2,mr:5,em:3,ach:2}},uimo:{n:'Unified Council UIMO',by:'Unified Council',mix:{lr:2,mr:6,em:2,ach:2}},
 hb:{n:'Humming Bird',by:'Humming Bird Education',mix:{lr:3,mr:4,em:4,ach:1}},asset:{n:'ASSET',by:'Educational Initiatives',mix:{lr:3,mr:3,em:5,ach:1}}};

/* ---------- Vedic and mental maths side quests (speed tricks) ---------- */
const VM=[
 {id:'vm_x11',n:'Times 11 trick',cls:3,trick:'To multiply a 2-digit number by 11, split its digits and put their sum in the middle: 23 × 11 → 2 (2+3) 3 = 253.',gen(){let a;do{a=R(12,81)}while(Math.floor(a/10)+a%10>9);return mk(`${a} × 11 = ?`,a*11,{[a*10]:'placeholder',[a+11]:'mult_add'},['Split the digits.','Add the two digits.','Put the sum in the middle.'],`${Math.floor(a/10)} (${Math.floor(a/10)}+${a%10}) ${a%10} = ${a*11}`)}},
 {id:'vm_x5',n:'Times 5: halve and times 10',cls:3,trick:'To multiply an even number by 5, halve it and multiply by 10: 48 × 5 → 24 × 10 = 240.',gen(){const a=2*R(6,49);return mk(`${a} × 5 = ?`,a*5,{[a*10]:'placeholder',[a+5]:'mult_add'},['Halve the number.',`Half of ${a} is ${a/2}.`,'Now multiply by 10.'],`${a} ÷ 2 = ${a/2}; × 10 = ${a*5}`)}},
 {id:'vm_p9',n:'Add 9: add 10, take 1',cls:2,trick:'To add 9, add 10 and then take away 1: 47 + 9 → 57 − 1 = 56.',gen(){const a=R(13,88);return mk(`${a} + 9 = ?`,a+9,{[a+10]:'offbyone',[a+8]:'offbyone'},['Add 10 first.',`${a} + 10 = ${a+10}.`,'Now take away 1.'],`${a} + 10 − 1 = ${a+9}`)}},
 {id:'vm_dbl',n:'Near doubles',cls:2,trick:'For numbers next to each other, double the smaller and add 1: 7 + 8 → 7 + 7 + 1 = 15.',gen(){const a=R(6,45);return mk(`${a} + ${a+1} = ?`,2*a+1,{[2*a]:'offbyone',[2*a+2]:'offbyone'},['The numbers are next-door neighbours.',`Double ${a} first.`,'Then add 1.'],`${a} + ${a} + 1 = ${2*a+1}`)}},
 {id:'vm_sq5',n:'Squares ending in 5',cls:5,trick:'For a number ending in 5, multiply the tens digit by the next number, then write 25: 35 × 35 → 3 × 4 = 12, so 1225.',gen(){const t=R(1,9),a=t*10+5;return mk(`${a} × ${a} = ?`,a*a,{[t*t*100+25]:'placeholder',[a*2]:'mult_add'},['Take the tens digit.',`${t} × ${t+1} = ${t*(t+1)}.`,'Write 25 after it.'],`${t} × ${t+1} = ${t*(t+1)}, then 25: ${a*a}`)}},
 {id:'vm_x9',n:'Times 9: times 10, take one away',cls:4,trick:'To multiply by 9, multiply by 10 and take the number away once: 36 × 9 → 360 − 36 = 324.',gen(){const a=R(12,99);return mk(`${a} × 9 = ?`,a*9,{[a*10]:'op_confuse',[a*9+a]:'op_confuse'},['Multiply by 10 first.',`${a} × 10 = ${a*10}.`,`Now take away ${a}.`],`${a*10} − ${a} = ${a*9}`)}},
 {id:'vm_c100',n:'Make 100',cls:3,trick:'To find what makes 100, make the tens add to 9 and the ones add to 10: 37 + 63 = 100.',gen(){const a=R(11,89);return mk(`${a} + ? = 100`,100-a,{[110-a]:'carry',[90-a+(a%10?0:10)]:'carry'},['Make the ones add to 10.',`${a%10} + ${(10-a%10)%10} = 10.`,'Make the tens add to 9.'],`${a} + ${100-a} = 100`)}}];
const VMM=Object.fromEntries(VM.map(v=>[v.id,v]));
function genVM(id){const v=VMM[id];const p=v.gen();p.skill=id;p.d=2;p.exp=12;p.kind='num';p.vm=1;return p}
const skillName=id=>SKM[id]?SKM[id].n:VMM[id]?VMM[id].n:OSEC[String(id).replace('oly_','')]||GAMES_N[id]||id;
const GAMES_N={};

/* ---------- item metadata: every item carries skill, difficulty, Bloom level, chapter, Olympiad section, language, time, misconceptions ---------- */
const OSEC_OF={num:'mr',ops:'mr',frac:'mr',pat:'lr',data:'lr',shape:'lr',meas:'em',money:'em',time:'em'};
function itemMeta(p,board,cls){const s=SKM[p.skill];const ch=s&&board?chapterOf(p.skill,board,cls||s.cls):null;
  return {skill:skillName(p.skill),concept:s&&CPT[s.id]?CONCEPTS[CPT[s.id]][0]:'',strand:s?STRAND8[s.st]:'',difficulty:p.d||1,bloom:p.boss?'Analyse':bloomOf(p.skill),chapter:ch?`Ch ${ch.no}: ${ch.title}`:'',olympiad:s?OSEC[OSEC_OF[s.st]]:(OSEC[p.sec]||''),language:(typeof LANG!=='undefined'&&LANG==='hi')?'Hindi':'English',expected:p.exp+' s',mis:[...new Set(Object.values(p.mis||{}))].map(t=>MIS[t]?MIS[t].n:t)}}
