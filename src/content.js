/* ---------- helpers ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>a/gcd(a,b)*b;
const fr=(a,b)=>{const g=gcd(a,b);return (a/g)+'/'+(b/g)};
const inr=n=>Number(n).toLocaleString('en-IN');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BOARDS=['CBSE','ICSE','Maharashtra','Uttar Pradesh','Karnataka','Tamil Nadu','Kerala','Telangana','Andhra Pradesh','West Bengal','Gujarat','Rajasthan','Madhya Pradesh','Bihar','Odisha','Punjab'];
const NAMES=['Riya','Aarav','Meera','Kabir','Anaya','Ishaan','Zoya','Arjun','Sana','Dev','Tara','Vihaan'];
const nm=()=>pick(NAMES);
function val(s){s=String(s).replace(/,/g,'').replace(/\s+/g,'').replace(/^rs\.?/i,'');
  if(/^-?\d+(\.\d+)?\/\d+(\.\d+)?$/.test(s)){const[a,b]=s.split('/').map(Number);return b?a/b:NaN}
  if(/^-?\d*\.?\d+$/.test(s))return Number(s);return NaN}
function same(a,b){const x=val(a),y=val(b);if(!isNaN(x)&&!isNaN(y))return Math.abs(x-y)<1e-9;
  return String(a).trim().toLowerCase()===String(b).trim().toLowerCase()}

/* ---------- strands (lands of the kingdom) ---------- */
const LANDS={
 num:{n:'Number Valley',c:'#13a39a'},ops:{n:'Operation Hills',c:'#ef7d1a'},
 frac:{n:'Fraction Forest',c:'#3f9f44'},shape:{n:'Shape City',c:'#7c58e8'},
 meas:{n:'Measure Meadow',c:'#d9467f'},money:{n:'Money Bazaar',c:'#c99512'},
 time:{n:'Time Tower',c:'#2f74e0'},data:{n:'Data Docks',c:'#0b97ab'},pat:{n:'Pattern Peaks',c:'#c4502a'}};

/* ---------- misconception catalogue ---------- */
const MIS={
 offbyone:{n:'Counts one too many or too few',fix:'Touch-and-count each object once, moving it aside as you count.',nudge:'Count again slowly. Touch each one only once.'},
 compare:{n:'Picks the smaller number when comparing',fix:'Compare tens first, then ones, using bundles of 10 sticks.',nudge:'Look at the tens first. Which number has more tens?'},
 bigger_digit:{n:'Compares ones digits before tens',fix:'Practise "tens first" with a place-value chart.',nudge:'The tens digit matters more than the ones digit. Look at the tens!'},
 op_confuse:{n:'Uses the wrong operation',fix:'Act out the story with real objects: do we get more or fewer?',nudge:'Read the story again. Do we end up with more or fewer?'},
 shape_props:{n:'Mixes up squares and rectangles',fix:'Measure sides with a string: a square has all four sides equal.',nudge:'Check the sides. Are all four the same length?'},
 pattern_repeat:{n:'Loses track of the repeating unit',fix:'Clap the pattern aloud, then circle each repeating group.',nudge:'Find the part that repeats. Say the pattern out loud.'},
 count_coins:{n:'Counts coins instead of their value',fix:'Sort coins by value and skip-count: 5, 10, 12, 13…',nudge:'Each coin has a value. Add the values, not the number of coins.'},
 facevalue:{n:'Confuses face value with place value',fix:'Use a place-value chart: a digit in the tens place is worth tens.',nudge:'Where is the digit standing? Its place changes its value.'},
 place_shift:{n:'Reads the wrong place',fix:'Write the number in a place-value chart, one digit per box.',nudge:'Count the places from the right: ones, tens, hundreds…'},
 carry:{n:'Forgets to carry in addition',fix:'Add with place-value blocks: 10 ones become 1 ten.',nudge:'Check the ones column. Did it make a new ten to carry?'},
 borrow:{n:'Subtracts the smaller digit from the bigger in each column',fix:'Use blocks to "break a ten" before taking away.',nudge:'If the top digit is smaller, you need to borrow a ten first.'},
 mult_add:{n:'Adds instead of multiplying',fix:'Draw equal groups and count them together.',nudge:'These are equal groups. How many in all the groups together?'},
 skip_count:{n:'Skip-counts one step too few or too many',fix:'Skip-count on a number line, marking each jump.',nudge:'Count the jumps again. How many groups are there?'},
 clockhands:{n:'Swaps the hour and minute hands',fix:'The short hand tells the hour. Practise with a paper clock.',nudge:'The short hand is the hour. The long hand shows minutes.'},
 ruler_zero:{n:'Reads a ruler without starting at zero',fix:'Measure from where the object starts, not from the ruler edge.',nudge:'Where does the object start? Count the centimetres from there.'},
 frac_count:{n:'Counts unshaded parts instead of shaded',fix:'Fold paper strips and colour the parts named on top.',nudge:'The top number counts the shaded parts.'},
 frac_partwhole:{n:'Compares parts with parts, not parts with the whole',fix:'The bottom number is ALL the equal parts together.',nudge:'The bottom number is how many parts in the whole.'},
 frac_equiv:{n:'Adds the same number to top and bottom',fix:'Make equivalent fractions by multiplying, using fraction strips.',nudge:'To keep a fraction the same, multiply top and bottom by the same number.'},
 fracadd:{n:'Adds tops and bottoms of fractions',fix:'Use pizza slices: you can only add slices of the same size.',nudge:'Can you add slices of different sizes? Make the bottoms the same first.'},
 decimal_len:{n:'Thinks a longer decimal is bigger',fix:'Compare 0.5 and 0.25 as 50 paise and 25 paise.',nudge:'Think of rupees: is 0.5 (50 paise) more than 0.25 (25 paise)?'},
 decimal_align:{n:'Misaligns decimal points when adding',fix:'Line up the decimal points and fill gaps with zeros.',nudge:'Line up the decimal points first.'},
 area_perim:{n:'Mixes up area and perimeter',fix:'Walk around a table edge (perimeter), cover its top with books (area).',nudge:'Perimeter goes AROUND the edge. Area fills the INSIDE.'},
 half_perim:{n:'Adds only two sides for perimeter',fix:'Trace all four sides with a finger and add each one.',nudge:'A rectangle has four sides. Did you add all of them?'},
 unit_conv:{n:'Uses the wrong conversion factor',fix:'Remember: 1 m = 100 cm, 1 kg = 1000 g, 1 L = 1000 mL.',nudge:'How many small units make one big unit here?'},
 placeholder:{n:'Forgets the zero when multiplying by tens',fix:'Multiply by the tens digit as tens: write a 0 first.',nudge:'When you multiply by the tens digit, it is really tens. Did you add the 0?'},
 remainder:{n:'Mishandles the remainder',fix:'Share real objects and look at what is left over.',nudge:'How many full groups can you make? What is left over?'},
 time_decimal:{n:'Subtracts times like ordinary numbers',fix:'Count on in hours and minutes on a clock: 60 minutes make an hour.',nudge:'An hour has 60 minutes, not 100. Count on to the next hour first.'},
 lcm_product:{n:'Multiplies numbers to get the LCM',fix:'List multiples of both numbers and find the first common one.',nudge:'List some multiples of each number. Which one comes first in both lists?'},
 percent:{n:'Treats percent as dividing by the number',fix:'Percent means "out of 100": 25% is 25 out of every 100.',nudge:'25% means 25 out of every 100. What part of the whole is that?'},
 percent_part:{n:'Finds the discount but forgets to subtract it',fix:'Draw the price bar, cut off the discount, and read what is left.',nudge:'You found the discount. What do you actually pay?'},
 mean_sum:{n:'Gives the total instead of the average',fix:'Share the total equally, like sharing sweets between friends.',nudge:'You found the total. Now share it equally among all the numbers.'},
 data_read:{n:'Reads a single value instead of comparing',fix:'Ask "how many more?" by counting the gap between two bars.',nudge:'The question asks how many MORE. Compare two bars.'},
 angle_type:{n:'Mixes up acute and obtuse angles',fix:'Compare with the corner of a book: smaller is acute, bigger is obtuse.',nudge:'Compare it with a square corner. Is it smaller or bigger?'},
 rounding:{n:'Rounds in the wrong direction',fix:'Look at the next digit: 5 or more rounds up.',nudge:'Look at the digit to the right. Is it 5 or more?'}
};

/* ---------- visuals (SVG) ---------- */
const svg=(w,h,inner,lab)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(lab||'picture')}" class="vis">${inner}</svg>`;
// one laddoo in a paper cup, drawn around (x, y); cup is the cup's colour. No gradients: the live class safety filter removes them.
const CUPS=['#13a39a','#d9467f'];
function laddoo(x,y,cup){return `<g class="laddoo"><circle cx="${x}" cy="${y}" r="15" fill="#d97a0b"/><circle cx="${x-1}" cy="${y-1.5}" r="13" fill="#f9a825"/>`
  +[[-7,-4,'#ffd54f'],[-1,-9,'#e65100'],[5,-6,'#ffd54f'],[9,0,'#e65100'],[1,-2,'#ffe082'],[-9,2,'#e65100'],[-4,3,'#ffd54f'],[5,3,'#ffd54f']].map(([p,q,c])=>`<circle cx="${x+p}" cy="${y+q}" r="2.2" fill="${c}"/>`).join('')
  +`<path d="M${x-3} ${y-13} q4 -5 8 0 q-4 3 -8 0" fill="#7cb342"/><path d="M${x-16} ${y+5} l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l4 3 l4 -3 l-5 12 q-11 4 -22 0 z" fill="${cup}"/></g>`}
// one group = mangoes to count; two groups = laddoos (the colours are then the paper cups), used by the laddoo sums in Operation Hills
function visDots(n,col,n2,col2){let s='',i=0;const tot=n+(n2||0),per=5,st=n2?44:40,rows=Math.ceil(tot/per)+(n2?1:0);
  const put=(k,c,r0)=>{for(let j=0;j<k;j++){const r=r0+Math.floor(j/per),x=22+(j%per)*40,y=22+r*st;
    s+=n2?laddoo(x,y,c):`<circle cx="${x}" cy="${y}" r="15" fill="${c}"/><path d="M${x} ${y-15} q5 -9 11 -6" stroke="#3a7d2b" stroke-width="4" fill="none" stroke-linecap="round"/>`}};
  put(n,col||'#f4a62a',0);let r1=Math.ceil(n/per);if(n2)put(n2,col2||'#e0532b',r1+0.15);
  return svg(210,22+(Math.ceil(n/per)+(n2?Math.ceil(n2/per)+0.2:0))*st,s,n2?`${n} laddoos and ${n2} more`:tot+' fruits')}
function visBlocks(h,t,o){let s='',x=6;for(let i=0;i<h;i++){s+=`<rect x="${x}" y="6" width="60" height="60" rx="3" fill="#7c58e8"/>`;for(let k=1;k<10;k++)s+=`<line x1="${x+k*6}" y1="6" x2="${x+k*6}" y2="66" stroke="#fff" stroke-opacity=".35"/>`;x+=66}
  for(let i=0;i<t;i++){s+=`<rect x="${x}" y="6" width="9" height="60" rx="2" fill="#13a39a"/>`;x+=13}
  x+=6;for(let i=0;i<o;i++){s+=`<rect x="${x+(i%3)*12}" y="${48-Math.floor(i/3)*12}" width="9" height="9" rx="2" fill="#ef7d1a"/>`}
  x+=40;return svg(Math.max(x,120),72,s,`${h} hundreds ${t} tens ${o} ones`)}
function visClock(h,m){const a=(m/60)*360,b=((h%12)+m/60)*30;let s=`<circle cx="70" cy="70" r="62" fill="#fff" stroke="#1d2340" stroke-width="5"/>`;
  for(let i=1;i<=12;i++){const t=i*30*Math.PI/180;s+=`<text x="${70+48*Math.sin(t)}" y="${76-48*Math.cos(t)}" text-anchor="middle" font-size="15" font-weight="700" fill="#1d2340">${i}</text>`}
  const hand=(ang,len,w,c)=>{const t=ang*Math.PI/180;return `<line x1="70" y1="70" x2="${70+len*Math.sin(t)}" y2="${70-len*Math.cos(t)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`};
  s+=hand(b,30,7,'#1d2340')+hand(a,50,4,'#e0532b')+`<circle cx="70" cy="70" r="5" fill="#1d2340"/>`;return svg(140,140,s,'clock')}
function visPizza(n,k){let s='';for(let i=0;i<n;i++){const a0=i/n*2*Math.PI-Math.PI/2,a1=(i+1)/n*2*Math.PI-Math.PI/2,r=62;
  const p=`M70 70 L${70+r*Math.cos(a0)} ${70+r*Math.sin(a0)} A${r} ${r} 0 ${a1-a0>Math.PI?1:0} 1 ${70+r*Math.cos(a1)} ${70+r*Math.sin(a1)} Z`;
  s+=`<path d="${p}" fill="${i<k?'#f4a62a':'#fff3d6'}" stroke="#8a4b12" stroke-width="3"/>`}return svg(140,140,s,`circle in ${n} parts, ${k} shaded`)}
function visStrip(n,k){let s='',w=240/n;for(let i=0;i<n;i++)s+=`<rect x="${4+i*w}" y="6" width="${w}" height="44" fill="${i<k?'#3f9f44':'#e8f5e4'}" stroke="#1d5b22" stroke-width="2"/>`;return svg(248,56,s,`strip in ${n} parts`)}
function visShape(t){const c='#7c58e8';const m={circle:`<circle cx="70" cy="60" r="48" fill="${c}"/>`,triangle:`<polygon points="70,10 125,110 15,110" fill="${c}"/>`,
  square:`<rect x="22" y="12" width="96" height="96" fill="${c}"/>`,rectangle:`<rect x="5" y="30" width="130" height="64" fill="${c}"/>`,
  oval:`<ellipse cx="70" cy="60" rx="62" ry="38" fill="${c}"/>`};return svg(140,120,m[t],t)}
const COLS={Red:'#e0453a',Blue:'#2f74e0',Yellow:'#f2c230',Green:'#3f9f44'};
function visPattern(seq){let s='';seq.forEach((c,i)=>{const x=24+i*40;s+=c?`<circle cx="${x}" cy="26" r="16" fill="${COLS[c]}"/>`:`<rect x="${x-16}" y="10" width="32" height="32" rx="8" fill="none" stroke="#1d2340" stroke-width="3" stroke-dasharray="5 4"/><text x="${x}" y="33" text-anchor="middle" font-size="20" font-weight="800" fill="#1d2340">?</text>`});return svg(24+seq.length*40,52,s,'colour pattern')}
function visCoins(list){let s='';list.forEach((v,i)=>{const x=30+(i%5)*54,y=30+Math.floor(i/5)*54,r=v>=10?24:v>=5?22:v>=2?20:17;
  s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${v>=10?'#d7b24a':'#c9ccd6'}" stroke="#7a6a3a" stroke-width="3"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="16" font-weight="800" fill="#1d2340">₹${v}</text>`});
  return svg(280,30+Math.ceil(list.length/5)*54-24+30,s,'coins')}
function visArray(r,c){let s='';for(let i=0;i<r;i++)for(let j=0;j<c;j++)s+=`<rect x="${8+j*30}" y="${8+i*30}" width="22" height="22" rx="5" fill="#ef7d1a"/>`;return svg(16+c*30,16+r*30,s,`${r} rows of ${c}`)}
function visBars(labels,vals,unit){const mx=Math.max(...vals),H=120;let s='';labels.forEach((l,i)=>{const h=vals[i]/mx*H,x=14+i*62;
  s+=`<rect x="${x}" y="${H-h+18}" width="44" height="${h}" rx="4" fill="${['#13a39a','#ef7d1a','#7c58e8','#d9467f','#2f74e0'][i%5]}"/><text x="${x+22}" y="${H-h+12}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${vals[i]}</text><text x="${x+22}" y="${H+36}" text-anchor="middle" font-size="13" fill="currentColor">${esc(l)}</text>`});
  return svg(20+labels.length*62,H+44,s,'bar chart')}
function visRect(w,h){let s='',u=Math.min(26,220/w,140/h);for(let i=0;i<w;i++)for(let j=0;j<h;j++)s+=`<rect x="${10+i*u}" y="${10+j*u}" width="${u}" height="${u}" fill="#fde3ef" stroke="#d9467f"/>`;
  s+=`<text x="${10+w*u/2}" y="${10+h*u+18}" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">${w} cm</text><text x="${18+w*u}" y="${14+h*u/2}" font-size="14" font-weight="700" fill="currentColor">${h} cm</text>`;return svg(70+w*u,40+h*u,s,`rectangle ${w} by ${h}`)}
function visRuler(start,len){const u=24;let s=`<rect x="10" y="50" width="${u*12+10}" height="34" fill="#f2d98a" stroke="#8a6d12"/>`;
  for(let i=0;i<=12;i++)s+=`<line x1="${15+i*u}" y1="50" x2="${15+i*u}" y2="62" stroke="#5a470d" stroke-width="2"/><text x="${15+i*u}" y="78" text-anchor="middle" font-size="12" fill="#5a470d">${i}</text>`;
  s+=`<rect x="${15+start*u}" y="18" width="${len*u}" height="24" rx="10" fill="#e0453a"/><text x="${15+start*u+len*u/2}" y="35" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">pencil</text>`;return svg(u*12+30,90,s,'ruler')}
function visAngle(d){const t=d*Math.PI/180;const x=40+110*Math.cos(t),y=120-110*Math.sin(t);let s=`<line x1="40" y1="120" x2="160" y2="120" stroke="currentColor" stroke-width="4"/><line x1="40" y1="120" x2="${x}" y2="${y}" stroke="currentColor" stroke-width="4"/>`;
  s+=`<path d="M70 120 A30 30 0 0 0 ${40+30*Math.cos(t)} ${120-30*Math.sin(t)}" fill="none" stroke="#e0532b" stroke-width="3"/>`;return svg(d>90?190:170,130,s,'angle')}

/* ---------- problem builder ---------- */
// mk: text, ans, mis {value:tag}, hints[3], why, opts
function mk(text,ans,mis,hints,why,o={}){mis=mis||{};for(const k in mis){const v=val(k);if(same(k,ans)||k==='NaN'||k==='undefined'||(!isNaN(v)&&v<0))delete mis[k]}return Object.assign({text,ans:String(ans),mis,hints,why,vis:'',kind:'num'},o)}
function choices(p,extra){const out=[p.ans];for(const k of Object.keys(p.mis))if(!out.some(x=>same(x,k)))out.push(k);
  for(const e of (extra||[]))if(out.length<4&&!out.some(x=>same(x,e)))out.push(String(e));
  const a=Number(p.ans);let g=1;while(out.length<4&&!isNaN(a)&&g<30){const c=String(a+(Math.random()<.5?-g:g));if(Number(c)>=0&&!out.some(x=>same(x,c)))out.push(c);g++}
  const fm=/^(\d+)\/(\d+)$/.exec(p.ans);if(fm){const[a,b]=[+fm[1],+fm[2]];for(const c of [`${a}/${b+1}`,`${b}/${a}`,`${a+1}/${b}`,`${Math.max(1,a-1)}/${b}`,`1/${b}`])if(out.length<4&&!out.some(x=>x===c))out.push(c)}
  const tm=/^(\d+):(\d\d)$/.exec(p.ans);if(tm){const h=+tm[1],m=+tm[2];for(const c of [`${h%12+1}:${tm[2]}`,`${h}:${String((m+30)%60).padStart(2,'0')}`,`${(h+10)%12+1}:${tm[2]}`])if(out.length<4&&!out.includes(c))out.push(c)}
  return shuf(out.slice(0,4))}

/* ---------- skills (the concept graph, Classes 1 to 5) ---------- */
const SK=[
/* Class 1 */
{id:'c1_count',cls:1,st:'num',n:'Counting to 20',pre:[],exp:12,topic:'Numbers 1 to 20',gen(d){const n=d==1?R(3,10):d==2?R(8,15):R(12,20);
  return mk('How many mangoes are there?',n,{[n-1]:'offbyone',[n+1]:'offbyone'},['Touch each mango once as you count.','Count a full row of 5 first, then keep counting.',`Each full row has 5. Count on from there.`],`There are ${n} mangoes.`,{vis:visDots(n)})}},
{id:'c1_compare',cls:1,st:'num',n:'Bigger and smaller',pre:['c1_count'],exp:10,topic:'Numbers 1 to 100',gen(d){const mx=d==1?20:d==2?50:99;let a,b;
  do{a=R(1,mx);b=R(1,mx)}while(a===b||(d==3&&Math.floor(a/10)===Math.floor(b/10)));const big=Math.max(a,b),sm=Math.min(a,b);
  return mk(`Which number is bigger: ${a} or ${b}?`,big,{[sm]:(sm%10>big%10?'bigger_digit':'compare')},['Look at the tens digit first.','The number with more tens is bigger.',`Compare ${Math.floor(a/10)} tens and ${Math.floor(b/10)} tens.`],`${big} is bigger than ${sm}.`,{fixed:[String(a),String(b)]})}},
{id:'c1_add',cls:1,st:'ops',n:'Adding within 20',pre:['c1_count'],exp:15,topic:'Addition',gen(d){const s=d==1?10:d==2?15:20;const a=R(1,s-2),b=R(1,s-a),c=a+b,who=nm();
  const p=mk(`${who} has ${a} laddoos and gets ${b} more. How many laddoos now?`,c,{[c-1]:'offbyone',[c+1]:'offbyone'},[`Start at ${a} in your head.`,`Count on ${b} more: ${a+1}, ${a+2}…`,`${a} and ${b} more makes how many?`],`${a} + ${b} = ${c}`);if(a>b)p.mis[a-b]='op_confuse';if(c<=15)p.vis=visDots(a,CUPS[0],b,CUPS[1]);return p}},
{id:'c1_sub',cls:1,st:'ops',n:'Taking away within 20',pre:['c1_add'],exp:16,topic:'Subtraction',gen(d){const s=d==1?10:d==2?15:20;const a=R(3,s),b=R(1,a-1),c=a-b,who=nm();
  return mk(`${who} had ${a} kites. ${b} flew away. How many are left?`,c,{[a+b]:'op_confuse',[c+1]:'offbyone',[c-1]:'offbyone'},['Do we end up with more or fewer kites?',`Start at ${a} and count back ${b}.`,`${a} take away ${b}. Count back: ${a-1}, ${a-2}…`],`${a} − ${b} = ${c}`)}},
{id:'c1_shapes',cls:1,st:'shape',n:'Shapes around us',pre:[],exp:10,topic:'Shapes',gen(d){if(d==3){const t=pick([['triangle',3],['square',4],['rectangle',4]]);
  return mk(`How many corners does a ${t[0]} have?`,t[1],{[t[1]+1]:'shape_props',[t[1]-1]:'shape_props'},['Trace the shape with your finger.','A corner is where two sides meet.','Count each corner as you touch it.'],`A ${t[0]} has ${t[1]} corners.`,{vis:visShape(t[0])})}
  const t=pick(d==1?['circle','triangle','square']:['square','rectangle','oval','triangle']);const mis={};if(t=='square')mis.Rectangle='shape_props';if(t=='rectangle')mis.Square='shape_props';
  const cap=t[0].toUpperCase()+t.slice(1);return mk('What is the name of this shape?',cap,mis,['Look at the sides. Are they straight or curved?','Count the sides.',t=='square'?'All four sides are the same length.':'Think of things at home with this shape.'],`It is a ${t}.`,{vis:visShape(t),extra:['Circle','Triangle','Square','Rectangle','Oval']})}},
{id:'c1_pattern',cls:1,st:'pat',n:'Colour patterns',pre:[],exp:12,topic:'Patterns',gen(d){const cs=shuf(Object.keys(COLS));const unit=d==1?[cs[0],cs[1]]:d==2?[cs[0],cs[1],cs[1]]:[cs[0],cs[1],cs[2]];
  const L=d==1?5:7,seq=[];for(let i=0;i<L;i++)seq.push(unit[i%unit.length]);const ans=seq[L-1];seq[L-1]=null;const prev=seq[L-2];const mis={};if(prev!==ans)mis[prev]='pattern_repeat';
  return mk('Which colour comes next?',ans,mis,['Say the colours out loud.','Find the part that repeats.',`The repeating part is ${unit.join(', ')}.`],`The pattern repeats ${unit.join(', ')}, so it is ${ans}.`,{vis:visPattern(seq),extra:Object.keys(COLS)})}},
{id:'c1_money',cls:1,st:'money',n:'Counting coins',pre:['c1_add'],exp:18,topic:'Money',gen(d){const pool=d==1?[1,2]:d==2?[1,2,5]:[1,2,5,10];const k=d==1?R(2,4):R(3,5);const l=[];for(let i=0;i<k;i++)l.push(pick(pool));l.sort((a,b)=>b-a);const t=l.reduce((a,b)=>a+b,0);
  const mis={};if(k!==t)mis[k]='count_coins';mis[t+1]='offbyone';return mk('How many rupees are there in all?',t,mis,['Look at the number on each coin.','Start with the biggest coin.',`Add: ${l.join(' + ')}`],`${l.join(' + ')} = ₹${t}`,{vis:visCoins(l)})}},
/* Class 2 */
{id:'c2_pv',cls:2,st:'num',n:'Tens and ones',pre:['c1_compare'],exp:14,topic:'Numbers to 100',gen(d){if(d==3){const n=R(101,999),h=Math.floor(n/100),t=Math.floor(n/10)%10,o=n%10;
  return mk('What number do these blocks show?',n,{[`${t}${h}${o}`]:'place_shift',[h+t+o]:'facevalue'},['Big squares are hundreds, rods are tens, small cubes are ones.',`Count hundreds: ${h}. Then tens.`,`${h} hundreds, ${t} tens and ${o} ones.`],`${h} hundreds + ${t} tens + ${o} ones = ${n}`,{vis:visBlocks(h,t,o)})}
  const n=R(21,98),t=Math.floor(n/10),o=n%10;if(o===t||o===0)return this.gen(d);
  if(d==1)return mk(`How many tens are in ${n}?`,t,{[o]:'facevalue',[n]:'place_shift'},['Each rod is one ten.','Count the rods.',`The tens digit of ${n} is on the left.`],`${n} has ${t} tens and ${o} ones.`,{vis:visBlocks(0,t,o)});
  return mk(`What is the value of ${t} in ${n}?`,t*10,{[t]:'facevalue',[t*100]:'place_shift'},[`Where is the ${t} standing: tens or ones?`,`It is in the tens place, so it means ${t} tens.`,`${t} tens = ${t} × 10`],`${t} is in the tens place, so its value is ${t*10}.`)}},
{id:'c2_add',cls:2,st:'ops',n:'Adding 2-digit numbers',pre:['c1_add','c2_pv'],exp:25,topic:'Addition',gen(d){let a,b;do{a=R(12,68);b=R(11,89-a)}while((d>1)!==((a%10+b%10)>=10));const c=a+b;const mis={};
  if(d>1){mis[c-10]='carry';const cc=String(Math.floor(a/10)+Math.floor(b/10))+String((a%10)+(b%10));mis[cc]='carry'}mis[c+1]='offbyone';
  return mk(`${a} + ${b} = ?`,c,mis,['Add the ones first.',`${a%10} + ${b%10} = ${(a%10)+(b%10)}. ${d>1?'That makes a new ten!':'Now add the tens.'}`,d>1?`Write ${((a%10)+(b%10))%10}, carry 1 ten. Then add the tens plus the carry.`:'Add the tens digits.'],`Ones: ${a%10}+${b%10}=${a%10+b%10}. Tens: ${Math.floor(a/10)}+${Math.floor(b/10)}${d>1?'+1 carried':''}. Answer ${c}.`)}},
{id:'c2_sub',cls:2,st:'ops',n:'Subtracting 2-digit numbers',pre:['c1_sub','c2_pv'],exp:28,topic:'Subtraction',gen(d){let a,b;do{a=R(31,98);b=R(11,a-5)}while((d>1)!==((a%10)<(b%10)));const c=a-b;const mis={};
  if(d>1){mis[10*(Math.floor(a/10)-Math.floor(b/10))+Math.abs(a%10-b%10)]='borrow'}mis[a+b]='op_confuse';
  return mk(`${a} − ${b} = ?`,c,mis,['Start with the ones column.',d>1?`Can you take ${b%10} from ${a%10}? If not, borrow a ten.`:'Take away the ones, then the tens.',d>1?`Borrow: ${a%10} becomes ${a%10+10}. Then ${a%10+10} − ${b%10}.`:`${a%10} − ${b%10}, then the tens.`],`${a} − ${b} = ${c}`)}},
{id:'c2_mult',cls:2,st:'ops',n:'Equal groups (tables 2 to 5, 10)',pre:['c2_add'],exp:18,topic:'Multiplication',gen(d){const t=d==1?pick([2,5,10]):d==2?pick([3,4]):pick([2,3,4,5]);const k=d==3?R(6,10):R(2,6);const c=t*k;
  return mk(`There are ${k} rows with ${t} chairs in each row. How many chairs?`,c,{[t+k]:'mult_add',[c-t]:'skip_count',[c+t]:'skip_count'},['These are equal groups.',`Skip-count by ${t}: ${t}, ${2*t}, ${3*t}…`,`${k} groups of ${t} is ${k} × ${t}.`],`${k} × ${t} = ${c}`,{vis:k*t<=40?visArray(k,t):''})}},
{id:'c2_time',cls:2,st:'time',n:'Telling time (hour, half hour)',pre:['c1_count'],exp:16,topic:'Time',gen(d){const h=R(1,12),m=d==1?0:pick([0,30]);const s=`${h}:${m?'30':'00'}`;const mis={};
  if(m===0)mis[`12:${String(h*5).padStart(2,'0')}`]='clockhands';else mis[`6:${String(((h%12)*5)||60).padStart(2,'0')}`]='clockhands';mis[`${(h%12)+1}:${m?'30':'00'}`]='clockhands';
  return mk('What time does the clock show?',s,mis,['The short hand shows the hour.','The long hand at 12 means o\'clock; at 6 means half past.',m?`The short hand is between ${h} and ${h%12+1}.`:`The short hand points at ${h}.`],`It is ${s}.`,{vis:visClock(h,m),extra:[`${h}:15`]})}},
{id:'c2_money',cls:2,st:'money',n:'Shopping with rupees',pre:['c1_money','c2_add'],exp:25,topic:'Money',gen(d){const a=R(5,30),b=R(4,25);if(d<3)return mk(`A pencil costs ₹${a} and a notebook costs ₹${b}. How much for both?`,a+b,{[Math.abs(a-b)]:'op_confuse',[a+b-10]:'carry'},['We buy both, so we put the prices together.',`Add ₹${a} and ₹${b}.`,`${a} + ${b} = ?`],`₹${a} + ₹${b} = ₹${a+b}`);
  const p=R(12,45);return mk(`You pay ₹50 for a toy that costs ₹${p}. How much change do you get?`,50-p,{[50+p]:'op_confuse',[p]:'op_confuse'},['Change is what comes back to you.',`Count up from ₹${p} to ₹50.`,`50 − ${p} = ?`],`₹50 − ₹${p} = ₹${50-p}`)}},
{id:'c2_measure',cls:2,st:'meas',n:'Measuring with a ruler',pre:['c1_count'],exp:15,topic:'Measurement',gen(d){const st=d==3?R(1,4):0,len=R(3,8-(d==3?1:0));const mis={};if(st)mis[st+len]='ruler_zero';mis[len+1]='offbyone';
  return mk('How long is the pencil in centimetres?',len,mis,['Look where the pencil starts and ends.',st?`It starts at ${st}, not at 0.`:'It starts at 0.',st?`Count the centimetres from ${st} to ${st+len}.`:'Read the number where it ends.'],`From ${st} to ${st+len} is ${len} cm.`,{vis:visRuler(st,len)})}},
/* Class 3 */
{id:'c3_pv',cls:3,st:'num',n:'Place value to 1,000',pre:['c2_pv'],exp:15,topic:'Numbers to 1,000',gen(d){const n=R(102,998),ds=String(n).split('').map(Number);if(new Set(ds).size<3)return this.gen(d);
  if(d==3){const m=R(102,998);if(m===n)return this.gen(d);const b=Math.max(n,m),s=Math.min(n,m);return mk(`Which is greater: ${n} or ${m}?`,b,{[s]:'compare'},['Compare hundreds first.','If hundreds are equal, compare tens.','The bigger hundreds digit wins.'],`${b} > ${s}`,{fixed:[String(n),String(m)]})}
  const i=d==1?0:1,dig=ds[i],v=dig*(i==0?100:10);return mk(`What is the value of ${dig} in ${n}?`,v,{[dig]:'facevalue',[i==0?dig*10:dig*100]:'place_shift'},['Find which place the digit is in.',`Places: hundreds, tens, ones.`,`${dig} is in the ${i==0?'hundreds':'tens'} place.`],`${dig} ${i==0?'hundreds':'tens'} = ${v}`)}},
{id:'c3_addsub',cls:3,st:'ops',n:'3-digit add and subtract',pre:['c2_add','c2_sub','c3_pv'],exp:35,topic:'Addition and subtraction',gen(d){if(Math.random()<.5){const a=R(115,599),b=R(108,399),c=a+b;const mis={};if((a%10+b%10)>=10)mis[c-10]='carry';if((Math.floor(a/10)%10+Math.floor(b/10)%10)>=10)mis[c-100]='carry';
  return mk(`${a} + ${b} = ?`,c,mis,['Line up hundreds, tens and ones.','Add ones, then tens, then hundreds.','Remember to carry when a column makes 10 or more.'],`${a} + ${b} = ${c}`)}
  const a=R(402,950),b=R(108,a-50),c=a-b;const bad=Number(String(a).split('').map((x,i)=>Math.abs(x-String(b).padStart(3,'0')[i])).join(''));const mis={};if(bad!==c)mis[bad]='borrow';mis[a+b]='op_confuse';
  return mk(`${a} − ${b} = ?`,c,mis,['Start from the ones.','If the top digit is smaller, borrow from the next place.','Check: your answer + '+b+' should make '+a+'.'],`${a} − ${b} = ${c}`)}},
{id:'c3_mult',cls:3,st:'ops',n:'Times tables and 2-digit × 1-digit',pre:['c2_mult'],exp:20,topic:'Multiplication',gen(d){if(d==1){const a=R(2,10),b=R(2,10);return mk(`${a} × ${b} = ?`,a*b,{[a+b]:'mult_add',[a*b-a]:'skip_count'},['Think of equal groups.',`Skip-count by ${a}, ${b} times.`,`${b} groups of ${a}.`],`${a} × ${b} = ${a*b}`)}
  const a=R(12,d==2?29:79),b=R(3,9),c=a*b;const nc=Math.floor(a/10)*b*10+((a%10)*b)%10;const mis={[a+b]:'mult_add'};if(nc!==c)mis[nc]='carry';
  return mk(`A box holds ${a} pencils. How many pencils in ${b} boxes?`,c,mis,['Equal groups: multiply.',`Split ${a} into ${Math.floor(a/10)*10} and ${a%10}.`,`${Math.floor(a/10)*10} × ${b} = ${Math.floor(a/10)*10*b}, and ${a%10} × ${b} = ${a%10*b}. Add them.`],`${a} × ${b} = ${c}`)}},
{id:'c3_div',cls:3,st:'ops',n:'Sharing equally (division)',pre:['c3_mult'],exp:20,topic:'Division',gen(d){const b=R(2,d==1?5:9),q=R(2,d==3?12:9),a=b*q;
  return mk(`${a} bangles are shared equally among ${b} friends. How many does each friend get?`,q,{[a-b]:'op_confuse',[a*b]:'op_confuse',[q+1]:'skip_count'},['Share them out one by one in your head.',`Which number times ${b} makes ${a}?`,`${b} × ? = ${a}`],`${a} ÷ ${b} = ${q}`)}},
{id:'c3_frac',cls:3,st:'frac',n:'Halves, thirds and quarters',pre:['c3_div'],exp:15,topic:'Fractions',gen(d){const n=d==1?pick([2,4]):d==2?pick([3,4,6]):pick([5,6,8]);const k=R(1,n-1);if(n-k===k&&d>1)return this.gen(d);const mis={};
  if(n-k!==k)mis[`${n-k}/${n}`]='frac_count';if(k!==n-k)mis[`${k}/${n-k}`]='frac_partwhole';
  return mk('What fraction of the pizza is shaded?',`${k}/${n}`,mis,['Count ALL the equal parts first.',`There are ${n} parts in the whole.`,`How many of the ${n} parts are shaded?`],`${k} out of ${n} parts are shaded: ${k}/${n}.`,{vis:visPizza(n,k),kind:'mc'})}},
{id:'c3_time',cls:3,st:'time',n:'Time to 5 minutes',pre:['c2_time'],exp:20,topic:'Time',gen(d){const h=R(1,12),m=pick(d==1?[15,30,45]:[5,10,20,25,35,40,50,55]);const s=`${h}:${String(m).padStart(2,'0')}`;
  const hb=((h%12)*5)||60;const mis={[`${m/5}:${String(hb===60?0:hb).padStart(2,'0')}`]:'clockhands',[`${h}:${String(m/5).padStart(2,'0')}`]:'clockhands'};
  return mk('What time does the clock show?',s,mis,['Short hand for hours, long hand for minutes.','Each number on the clock is 5 minutes for the long hand.',`The long hand is on ${m/5}. Count by 5s.`],`It is ${s}.`,{vis:visClock(h,m),kind:'mc'})}},
{id:'c3_data',cls:3,st:'data',n:'Reading bar graphs',pre:['c2_add'],exp:25,topic:'Data handling',gen(d){const L=['Mango','Banana','Apple','Guava'].slice(0,d==1?3:4);let V;do{V=L.map(()=>R(2,d==3?18:10))}while(new Set(V).size<2);let i=R(0,L.length-1),j;do{j=R(0,L.length-1)}while(j===i||V[i]===V[j]);
  if(V[i]<V[j])[i,j]=[j,i];if(d==1)return mk(`How many children chose ${L[i]}?`,V[i],{[V[j]]:'data_read'},['Find the bar for '+L[i]+'.','Read the number at the top of the bar.','Match the bar to its label.'],`The ${L[i]} bar shows ${V[i]}.`,{vis:visBars(L,V)});
  return mk(`How many more children chose ${L[i]} than ${L[j]}?`,V[i]-V[j],{[V[i]]:'data_read',[V[i]+V[j]]:'op_confuse'},['Find both bars.','"How many more" means find the difference.',`${V[i]} − ${V[j]}`],`${V[i]} − ${V[j]} = ${V[i]-V[j]}`,{vis:visBars(L,V)})}},
{id:'c3_pat',cls:3,st:'pat',n:'Number patterns',pre:['c2_add'],exp:20,topic:'Patterns',gen(d){const s=R(2,30),k=d==1?pick([2,5,10]):d==2?pick([3,4,6,9,11]):0;let seq=[];if(d<3){for(let i=0;i<5;i++)seq.push(s+i*k)}else{let v=R(1,4);for(let i=0;i<5;i++){seq.push(v);v*=2}}
  const ans=seq.pop();const step=d<3?k:'×2';const mis={[seq[3]+(d<3?k+1:2)]:'pattern_repeat'};return mk(`What comes next? ${seq.join(', ')}, ?`,ans,mis,['How does each number change?',d<3?'Find the jump from one number to the next.':'Is it adding the same amount each time?',d<3?`It goes up by ${k} each time.`:'Each number is double the one before.'],`The rule is ${d<3?'+'+k:'×2'}, so next is ${ans}.`)}},
/* Class 4 */
{id:'c4_pv',cls:4,st:'num',n:'5-digit numbers and rounding',pre:['c3_pv'],exp:20,topic:'Large numbers',gen(d){if(d==3){const n=R(1050,98950);const r=Math.round(n/100)*100,wr=n%100>=50?Math.floor(n/100)*100:Math.ceil(n/100)*100;
  return mk(`Round ${inr(n)} to the nearest hundred.`,r,{[wr]:'rounding',[Math.round(n/1000)*1000]:'place_shift'},['Find the hundreds digit.','Look at the tens digit next to it.',`The tens digit is ${Math.floor(n/10)%10}. 5 or more rounds up.`],`${inr(n)} rounds to ${inr(r)}.`)}
  let n=R(10000,99999);const s=String(n);const i=d==1?1:0;const dig=Number(s[i]);if(!dig)return this.gen(d);const v=dig*(i==0?10000:1000);
  return mk(`What is the place value of ${dig} in ${inr(n)}?`,v,{[dig]:'facevalue',[v/10]:'place_shift',[v*10]:'place_shift'},['Write it in a place-value chart.','Places from the left: ten thousands, thousands, hundreds…',`${dig} is in the ${i==0?'ten thousands':'thousands'} place.`],`${dig} × ${inr(i==0?10000:1000)} = ${inr(v)}`)}},
{id:'c4_mult',cls:4,st:'ops',n:'2-digit × 2-digit',pre:['c3_mult'],exp:45,topic:'Multiplication',gen(d){const a=R(12,d==1?25:68),b=d==1?pick([10,20,30]):R(12,d==2?29:49),c=a*b;const nz=a*(b%10)+a*Math.floor(b/10);const mis={};if(nz!==c)mis[nz]='placeholder';mis[a+b]='mult_add';
  return mk(`${a} × ${b} = ?`,c,mis,['Split the second number into tens and ones.',`${a} × ${b%10} and ${a} × ${Math.floor(b/10)*10}.`,`${a} × ${Math.floor(b/10)*10} = ${a*Math.floor(b/10)*10}. Don't forget the zero!`],`${a} × ${b%10} = ${a*(b%10)}; ${a} × ${Math.floor(b/10)*10} = ${a*Math.floor(b/10)*10}; total ${c}.`)}},
{id:'c4_div',cls:4,st:'ops',n:'Long division with remainders',pre:['c3_div'],exp:45,topic:'Division',gen(d){const b=R(3,9),q=R(d==1?12:21,d==1?30:99),r=d==1?0:R(1,b-1),a=b*q+r;
  if(d==3)return mk(`${a} sweets are packed in boxes of ${b}. How many sweets are left over?`,r,{[q]:'remainder',[0]:'remainder'},['How many full boxes can you make?',`${b} × ${q} = ${b*q}.`,`${a} − ${b*q} = ?`],`${a} ÷ ${b} = ${q} remainder ${r}.`);
  return mk(`${a} ÷ ${b} = ? (give the quotient${r?', ignore the remainder':''})`,q,{[q+1]:'remainder',[a-b]:'op_confuse'},['Divide the hundreds or tens first.',`How many ${b}s fit into ${String(a).slice(0,2)}?`,`Check: ${b} × your answer should be close to ${a}.`],`${a} ÷ ${b} = ${q}${r?' remainder '+r:''}`)}},
{id:'c4_frac',cls:4,st:'frac',n:'Equivalent fractions',pre:['c3_frac'],exp:22,topic:'Fractions',gen(d){if(d==3){const n=pick([5,6,8,10,12]);let a=R(1,n-1),b=R(1,n-1);if(a===b)return this.gen(d);const big=Math.max(a,b),sm=Math.min(a,b);
  return mk(`Which is greater: ${a}/${n} or ${b}/${n}?`,`${big}/${n}`,{[`${sm}/${n}`]:'frac_partwhole'},['The bottoms are the same, so the parts are the same size.','Compare the number of parts.','More parts of the same size is more.'],`${big}/${n} > ${sm}/${n}`,{fixed:[`${a}/${n}`,`${b}/${n}`],vis:visStrip(n,big)})}
  const b=pick([2,3,4,5]),a=R(1,b-1),k=R(2,d==1?3:5);return mk(`Fill the box: ${a}/${b} = ?/${b*k}`,a*k,{[a+b*k-b]:'frac_equiv',[a*k+1]:'offbyone'},[`What do you multiply ${b} by to get ${b*k}?`,`${b} × ${k} = ${b*k}.`,`Do the same to the top: ${a} × ${k}.`],`${a}/${b} = ${a*k}/${b*k}`,{vis:visStrip(b,a)})}},
{id:'c4_perim',cls:4,st:'shape',n:'Perimeter and area',pre:['c3_mult'],exp:30,topic:'Perimeter and area',gen(d){const w=R(3,d==1?6:9),h=R(2,d==1?4:6);const area=d!=1&&Math.random()<.5;const P=2*(w+h),A=w*h;
  if(area)return mk(`What is the area of this rectangle (in square cm)?`,A,{[P]:'area_perim',[w+h]:'mult_add'},['Area is the space inside.','Count the squares, or multiply.',`${w} squares in each row, ${h} rows.`],`Area = ${w} × ${h} = ${A} sq cm`,{vis:visRect(w,h)});
  return mk(`What is the perimeter of this rectangle (in cm)?`,P,{[A]:'area_perim',[w+h]:'half_perim'},['Perimeter is the distance all the way around.','A rectangle has 4 sides: two long and two short.',`${w} + ${h} + ${w} + ${h}`],`Perimeter = 2 × (${w} + ${h}) = ${P} cm`,{vis:visRect(w,h)})}},
{id:'c4_conv',cls:4,st:'meas',n:'Converting units',pre:['c2_measure','c3_mult'],exp:20,topic:'Measurement',gen(d){const t=pick(d==1?[['m','cm',100,'a ribbon']]:[['m','cm',100,'a ribbon'],['kg','g',1000,'a bag of rice'],['L','mL',1000,'a bottle of juice'],['km','m',1000,'a walk to the market']]);const n=R(2,9)+(d==3?pick([0.5,0.25]):0);const v=n*t[2];
  return mk(`${t[3][0].toUpperCase()+t[3].slice(1)} measures ${n} ${t[0]}. How many ${t[1]} is that?`,v,{[n*10]:'unit_conv',[n*(t[2]===100?1000:100)]:'unit_conv'},['Big unit to small unit: multiply.',`1 ${t[0]} = ${t[2]} ${t[1]}.`,`${n} × ${t[2]} = ?`],`${n} ${t[0]} = ${inr(v)} ${t[1]}`)}},
{id:'c4_money',cls:4,st:'money',n:'Festival shopping',pre:['c3_addsub'],exp:40,topic:'Money',gen(d){const items=shuf([['diyas',R(40,90)],['rangoli colours',R(30,80)],['sweets',R(90,180)],['a kite',R(25,60)],['flowers',R(20,70)]]).slice(0,d==1?2:3);const t=items.reduce((a,b)=>a+b[1],0);const list=items.map(x=>`${x[0]} for ₹${x[1]}`).join(', ');
  if(d<3)return mk(`For Diwali, Meera buys ${list}. What is the total?`,t,{[t-10]:'carry',[t-100]:'carry'},['Add the prices one by one.','Add the first two, then add the next.','Line up ones, tens and hundreds.'],`Total = ₹${t}`);
  return mk(`Meera buys ${list}. She pays with a ₹500 note. How much change does she get?`,500-t,{[t]:'percent_part',[500+t]:'op_confuse'},['First find the total cost.',`The total is ₹${t}.`,`Change = 500 − ${t}.`],`Total ₹${t}; change ₹${500-t}`)}},
{id:'c4_time',cls:4,st:'time',n:'Elapsed time and timetables',pre:['c3_time'],exp:40,topic:'Time',gen(d){const h=R(6,15),m=pick(d==1?[0,30]:[10,15,20,40,45,50]);const dur=d==1?pick([60,90,120]):R(5,23)*10+pick([0,5]);const e=h*60+m+dur,eh=Math.floor(e/60),em=e%60;const f=x=>String(x).padStart(2,'0');
  const a=`${f(h)}:${f(m)}`,b=`${f(eh)}:${f(em)}`;const naive=(eh*100+em)-(h*100+m);const mis={};if(naive!==dur)mis[naive]='time_decimal';mis[dur+60]='time_decimal';
  return mk(`A train leaves at ${a} and reaches at ${b}. How many minutes is the journey?`,dur,mis,['Count on from the start time.',`From ${a} to the next full hour is ${m?60-m:60} minutes.`,'Add the whole hours as 60 minutes each, then the extra minutes.'],`${a} to ${b} is ${Math.floor(dur/60)} h ${dur%60} min = ${dur} minutes.`)}},
/* Class 5 */
{id:'c5_large',cls:5,st:'num',n:'Lakhs and crores',pre:['c4_pv'],exp:25,topic:'Large numbers',gen(d){if(d==1)return pick([()=>mk('How many thousands make one lakh?',100,{10:'place_shift',1000:'place_shift'},['Write 1,00,000.','Count the zeros.','1,000 × ? = 1,00,000'],'1 lakh = 100 thousands.'),()=>mk('How many lakhs make one crore?',100,{10:'place_shift',1000:'place_shift'},['1 crore = 1,00,00,000.','How many zeros in a lakh?','1,00,000 × ? = 1,00,00,000'],'1 crore = 100 lakhs.')])();
  const n=R(100000,9999999);if(d==2){const r=Math.round(n/1000)*1000,w=n%1000>=500?Math.floor(n/1000)*1000:Math.ceil(n/1000)*1000;return mk(`Round ${inr(n)} to the nearest thousand.`,r,{[w]:'rounding'},['Find the thousands digit.','Look at the hundreds digit after it.','5 or more rounds up.'],`${inr(n)} ≈ ${inr(r)}`)}
  const s=String(n),i=s.length-6,dig=Number(s[i]);if(!dig)return this.gen(d);return mk(`What is the place value of ${dig} in ${inr(n)}?`,dig*100000,{[dig*10000]:'place_shift',[dig*1000000]:'place_shift',[dig]:'facevalue'},['Use the Indian system: ones, tens, hundreds, thousands, ten thousands, lakhs…',`The commas show the groups: ${inr(n)}.`,`${dig} is in the lakhs place.`],`${dig} lakh = ${inr(dig*100000)}`)}},
{id:'c5_factors',cls:5,st:'num',n:'Factors, multiples, HCF and LCM',pre:['c4_div','c4_mult'],exp:35,topic:'Factors and multiples',gen(d){if(d==1){const n=pick([24,36,48,60,72]);const f=pick([3,4,6,8,12].filter(x=>n%x===0));const nf=shuf([5,7,9,11,14].filter(x=>n%x)).slice(0,3);
  return mk(`Which of these is a factor of ${n}?`,f,{},['A factor divides the number exactly.','Try dividing '+n+' by each one.','No remainder means it is a factor.'],`${n} ÷ ${f} = ${n/f}, so ${f} is a factor.`,{fixed:shuf([String(f),...nf.map(String)])})}
  const pairs=[[4,6],[6,8],[6,9],[8,12],[10,15],[12,18],[9,12]];const[a,b]=pick(pairs);if(d==2){const g=gcd(a,b);return mk(`What is the HCF of ${a} and ${b}?`,g,{[lcm(a,b)]:'lcm_product',[1]:'lcm_product'},['List the factors of each number.',`Factors of ${a}: ${[...Array(a).keys()].map(x=>x+1).filter(x=>a%x===0).join(', ')}.`,'Find the biggest one in both lists.'],`HCF(${a}, ${b}) = ${g}`)}
  const l=lcm(a,b);return mk(`What is the LCM of ${a} and ${b}?`,l,{[a*b]:'lcm_product',[gcd(a,b)]:'lcm_product'},['List some multiples of each number.',`Multiples of ${b}: ${b}, ${2*b}, ${3*b}, ${4*b}…`,'Which is the first number in both lists?'],`LCM(${a}, ${b}) = ${l}`)}},
{id:'c5_fracadd',cls:5,st:'frac',n:'Adding unlike fractions',pre:['c4_frac','c5_factors'],exp:45,topic:'Fractions',gen(d){let b,e;do{b=R(2,d==1?4:6);e=R(2,d==1?4:8)}while(b===e||(d==1&&lcm(b,e)>12));let a,c;do{a=R(1,b-1);c=R(1,e-1)}while(gcd(a,b)>1||gcd(c,e)>1);const L=lcm(b,e),n=a*L/b+c*L/e;
  return mk(`${a}/${b} + ${c}/${e} = ? (write it like 5/6)`,fr(n,L),{[`${a+c}/${b+e}`]:'fracadd',[`${a+c}/${L}`]:'frac_equiv'},['Can you add pieces of different sizes?',`Make the bottoms the same. The LCM of ${b} and ${e} is ${L}.`,`${a}/${b} = ${a*L/b}/${L} and ${c}/${e} = ${c*L/e}/${L}.`],`${a*L/b}/${L} + ${c*L/e}/${L} = ${n}/${L}${gcd(n,L)>1?' = '+fr(n,L):''}`)}},
{id:'c5_dec',cls:5,st:'frac',n:'Decimals',pre:['c4_frac','c4_pv'],exp:30,topic:'Decimals',gen(d){if(d<3){const a=pick([[0.5,0.25],[0.4,0.35],[0.7,0.65],[0.3,0.125],[1.2,1.15],[0.8,0.75]]);const o=shuf(a.map(String));
  return mk(`Which is greater: ${o[0]} or ${o[1]}?`,String(a[0]),{[String(a[1])]:'decimal_len'},['Think of it as rupees and paise.',`Write both with two decimal places: ${a[0].toFixed(a[1].toString().length-2)} and ${a[1]}.`,'Compare the tenths digit first.'],`${a[0]} > ${a[1]}`,{fixed:o})}
  const x=R(1,9)+R(1,9)/10,y=R(1,9)+R(10,99)/100;const s=+(x+y).toFixed(2);const xs=x.toFixed(1),ys=y.toFixed(2);const wrong=+(Math.floor(x)+Math.floor(y)+(Number(xs.split('.')[1])+Number(ys.split('.')[1]))/100).toFixed(2);
  return mk(`${xs} + ${ys} = ?`,s,{[wrong]:'decimal_align'},['Line up the decimal points.',`Write ${xs} as ${x.toFixed(2)}.`,`${x.toFixed(2)} + ${ys}`],`${x.toFixed(2)} + ${ys} = ${s}`)}},
{id:'c5_pct',cls:5,st:'money',n:'Percentages and discounts',pre:['c5_dec','c3_div'],exp:35,topic:'Percentage',gen(d){if(d<3){const p=pick([10,25,50,20]),n=pick([40,60,80,120,200,300].filter(x=>x*p%100===0));
  const mis={};const wr=+(n/p).toFixed(1);if(wr!==n*p/100)mis[wr]='percent';mis[n-p]='op_confuse';return mk(`What is ${p}% of ${n}?`,n*p/100,mis,['Percent means "out of 100".',p===50?'50% is half.':p===25?'25% is a quarter.':`10% is one tenth.`,`${n} × ${p} ÷ 100`],`${p}% of ${n} = ${n*p/100}`)}
  const price=pick([200,400,600,800,1200]),p=pick([10,20,25]);const disc=price*p/100;return mk(`A school bag costs ₹${price}. There is ${p}% off. What do you pay?`,price-disc,{[disc]:'percent_part',[price-p]:'percent'},['First find the discount.',`${p}% of ${price} = ${disc}.`,'Take the discount away from the price.'],`₹${price} − ₹${disc} = ₹${price-disc}`)}},
{id:'c5_vol',cls:5,st:'meas',n:'Area and volume',pre:['c4_perim'],exp:35,topic:'Area and volume',gen(d){if(d==1){const w=R(4,12),h=R(3,9);return mk(`A garden is ${w} m long and ${h} m wide. What is its area in square metres?`,w*h,{[2*(w+h)]:'area_perim',[w+h]:'mult_add'},['Area is the space inside.','Multiply length by width.',`${w} × ${h}`],`${w} × ${h} = ${w*h} sq m`)}
  const a=R(2,9),b=R(2,6),c=R(2,5);return mk(`A box is ${a} cm long, ${b} cm wide and ${c} cm high. What is its volume in cubic cm?`,a*b*c,{[a+b+c]:'mult_add',[a*b]:'area_perim'},['Volume is how many unit cubes fit inside.',`One layer has ${a} × ${b} = ${a*b} cubes.`,`There are ${c} layers.`],`${a} × ${b} × ${c} = ${a*b*c} cubic cm`)}},
{id:'c5_angle',cls:5,st:'shape',n:'Angles',pre:['c4_perim'],exp:20,topic:'Shapes and angles',gen(d){if(d==3){const h=pick([3,6,9,2,4]);const ang=Math.min(h*30,360-h*30);return mk(`What is the angle between the clock hands at ${h}:00 (in degrees)?`,ang,{[h*5]:'clockhands',[h*30+30]:'skip_count'},['A full turn is 360 degrees.','The 12 numbers split it into 12 equal parts.','Each number is 30 degrees apart.'],h*30>180?`${h} × 30 = ${h*30}°, and 360 − ${h*30} = ${ang}°`:`${h} × 30 = ${ang}°`,{vis:visClock(h,0)})}
  const deg=pick([35,50,70,90,120,145,160]);const t=deg<90?'Acute':deg==90?'Right':'Obtuse';const mis={};if(t=='Acute')mis.Obtuse='angle_type';if(t=='Obtuse')mis.Acute='angle_type';
  return mk('What kind of angle is this?',t,mis,['Compare it with the corner of a book (90°).','Smaller than a corner is acute.','Bigger than a corner is obtuse.'],`This angle is about ${deg}°, so it is ${t.toLowerCase()}.`,{vis:visAngle(deg),extra:['Acute','Right','Obtuse','Straight']})}},
{id:'c5_data',cls:5,st:'data',n:'Averages from data',pre:['c3_data','c3_div'],exp:40,topic:'Data handling',gen(d){const k=d==1?3:5;let v;do{v=Array.from({length:k},()=>R(2,d==3?40:12))}while(v.reduce((a,b)=>a+b,0)%k);const s=v.reduce((a,b)=>a+b,0);const L=['Mon','Tue','Wed','Thu','Fri'].slice(0,k);
  return mk(`Kabir read these many pages each day. What is the average pages per day?`,s/k,{[s]:'mean_sum',[Math.max(...v)]:'data_read'},['First add all the pages.',`The total is ${s}.`,`Share ${s} equally over ${k} days.`],`(${v.join(' + ')}) ÷ ${k} = ${s/k}`,{vis:visBars(L,v)})}}
];
const SKM=Object.fromEntries(SK.map(s=>[s.id,s]));
// first=true asks for the skill's fixed opening question instead of a random one
function gen(id,d,first){const s=SKM[id];const p=first&&s.first?s.first():s.gen(d);p.skill=id;p.d=d;p.exp=Math.round(s.exp*(0.8+0.2*d));
  if(SKM[id].cls<=2||p.kind==='mc'||p.fixed||p.extra){p.kind='mc';p.choices=p.fixed?p.fixed.slice():choices(p,p.extra)}return p}

/* ---------- Olympiad (IMO-style sections) ---------- */
const OSEC={lr:'Logical reasoning',mr:'Mathematical reasoning',em:'Everyday maths',ach:"Achievers' section"};
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function olymp(sec,cls){const big=cls>=4;let p;
 if(sec==='lr'){const t=R(0,2);
  if(t===0){const a=R(1,9),k=R(2,big?7:4);const seq=[a,a+k,a+3*k,a+6*k,a+10*k];const ans=seq.pop();p=mk(`Find the next number: ${seq.join(', ')}, ?`,ans,{[seq[3]+4*k-k]:'pattern_repeat',[seq[3]+3*k]:'pattern_repeat'},['Look at the gaps between numbers.',`The gaps are ${k}, ${2*k}, ${3*k}…`,'The gap grows by the same amount each time.'],`Gaps grow: +${k}, +${2*k}, +${3*k}, +${4*k}. Next is ${ans}.`)}
  else if(t===1){const m=pick([3,4,5]);const good=shuf([...Array(12).keys()].map(x=>(x+2)*m)).slice(0,3);let odd;do{odd=R(10,big?99:50)}while(odd%m===0);const all=shuf([...good,odd]).map(String);
   p=mk(`Which number is the odd one out? ${all.join(', ')}`,odd,{},['What do most of these numbers have in common?',`Try dividing each by ${m}.`,'One of them does not fit the rule.'],`All except ${odd} are multiples of ${m}.`,{fixed:all})}
  else{const L='ABCDEFGHIJKLMNOPQRSTUVWXYZ';const s=R(0,6),k=R(2,3);const seq=[0,1,2,3].map(i=>L[s+i*k]);const ans=L[s+4*k];p=mk(`Which letter comes next? ${seq.join(', ')}, ?`,ans,{[L[s+4*k-1]]:'pattern_repeat',[L[s+4*k+1]]:'pattern_repeat'},['Count the letters you skip each time.',`From ${seq[0]} to ${seq[1]} is ${k} steps.`,'Keep jumping by the same number of letters.'],`Each step jumps ${k} letters, so ${ans}.`,{extra:[L[s+3*k+2]]})}}
 else if(sec==='mr'){const t=R(0,1);
  if(t===0){const a=R(2,9),b=R(big?20:10,big?80:40),c=a*R(2,9);const ans=(c+b)/a;if(ans%1)return olymp(sec,cls);p=mk(`Find the missing number: ? × ${a} − ${b} = ${c}`,(c+b)/a,{[(c)/a]:'op_confuse',[c+b]:'op_confuse'},['Work backwards from the answer.',`Add ${b} back: ${c} + ${b} = ${c+b}.`,`Then divide by ${a}.`],`(${c} + ${b}) ÷ ${a} = ${(c+b)/a}`)}
  else{const ds=shuf([0,1,2,3,4,5,6,7,8,9]).slice(0,big?4:3);if(!ds.some(x=>x))return olymp(sec,cls);const nz=ds.filter(x=>x).sort((a,b)=>a-b)[0];const rest=ds.slice();rest.splice(rest.indexOf(nz),1);rest.sort((a,b)=>a-b);const ans=Number(String(nz)+rest.join(''));
   const naive=Number(ds.slice().sort((a,b)=>a-b).join(''));const mis={};if(naive!==ans&&String(naive).length===ds.length)mis[naive]='place_shift';
   p=mk(`What is the smallest ${ds.length}-digit number you can make using each of ${ds.join(', ')} once?`,ans,mis,['Put the smallest digits in the biggest places.','A number cannot start with 0.','Use the smallest non-zero digit first, then the rest in order.'],`Smallest is ${ans}.`,{extra:[String(Number(ds.slice().sort((a,b)=>b-a).join('')))]})}}
 else if(sec==='em'){const t=R(0,1);
  if(t===0){const d0=R(0,6),date=R(1,9),add=pick([7,14,10,12,15]);const ans=DAYS[(d0+add)%7];const mis={[DAYS[(d0+add+1)%7]]:'offbyone',[DAYS[(d0+add+6)%7]]:'offbyone'};
   p=mk(`If ${date} May is a ${DAYS[d0]}, what day is ${date+add} May?`,ans,mis,['A week has 7 days.',`${add} days later is ${Math.floor(add/7)} week${add>=14?'s':''} and ${add%7} day${add%7===1?'':'s'}.`,'Whole weeks land on the same day.'],`${add} days = ${Math.floor(add/7)} weeks + ${add%7} days → ${ans}.`,{extra:[DAYS[d0]]})}
  else{const n=R(3,8),pr=R(12,big?95:40),paid=Math.ceil(n*pr/100)*100+(big?100:0);const ans=paid-n*pr;p=mk(`A packet of crayons costs ₹${pr}. Tara buys ${n} packets and pays ₹${paid}. How much change?`,ans,{[paid-pr]:'mult_add',[n*pr]:'percent_part'},['First find the total cost.',`${n} × ${pr} = ${n*pr}.`,'Change = amount paid − total.'],`₹${paid} − ₹${n*pr} = ₹${ans}`)}}
 else{const t=R(0,1);
  if(t===0){const a=R(2,6),b=R(2,6);const k=R(2,5);const tot=(a+b)*k;p=mk(`Riya and Dev share ${tot} marbles in the ratio ${a} : ${b}. How many does Riya get?`,a*k,{[tot/2]:'op_confuse',[b*k]:'data_read'},['Add the parts of the ratio.',`${a} + ${b} = ${a+b} parts.`,`One part is ${tot} ÷ ${a+b} = ${k}.`],`Riya gets ${a} × ${k} = ${a*k}.`)}
  else{const n=R(3,big?8:5);const sq=n*n;const pred=n*n+R(1,3);p=mk(`How many small squares are in a ${n} × ${n} grid made of unit squares?`,sq,{[4*n]:'area_perim',[2*n]:'half_perim'},['Each row has the same number of squares.',`There are ${n} rows.`,`${n} rows of ${n}.`],`${n} × ${n} = ${sq}`,{extra:[String(pred)]})}}
 p.sec=sec;p.skill='oly_'+sec;p.d=3;p.exp=45;p.kind='mc';p.choices=p.fixed?p.fixed.slice():choices(p,p.extra);return p}
