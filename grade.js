/* Grading: returns 1 (right), .5 (half credit) or 0. */
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’`]/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim().replace(/^(its|it is|it was|the|a|an) /,'').replace(/^(the|a|an) /,'');
function gap(a,b){ // letters added, dropped, changed or swapped
  const d=[...Array(a.length+1)].map((_,i)=>[i,...Array(b.length).fill(0)]);for(let j=0;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]));
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}
  return d[a.length][b.length]}
const slack=n=>n<4?0:n<7?1:n<12?2:3;
const REAL=new Set(LOOKALIKES);
for(const f of FACTS)for(const q of f[7])if(q.t==='text')q.a.forEach(x=>REAL.add(norm(x)));else if(q.t==='set')q.a.flat().forEach(x=>REAL.add(norm(x)));
function gradeText(typed,ok){
  const t=norm(typed),A=ok.map(norm);if(!t)return 0;if(A.includes(t))return 1;
  if(REAL.has(t))return 0;                              // a different real name is wrong, not a typo
  const dg=s=>(s.match(/\d+/g)||[]).join();
  return A.some(a=>dg(a)===dg(t)&&gap(a,t)<=slack(a.length))?.5:0}
const WORDS=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen'];
function readNum(s){
  let t=String(s).toLowerCase().replace(/[−–]/g,'-').replace(/(\d),(?=\d{3})/g,'$1').replace(/^\s*(about|around|roughly|approximately|~)\s*/,'').trim();
  if(/^(none|no|never)\b/.test(t))return{v:0,u:''};
  t=t.replace(/^(minus|negative)\s+/,'-');
  const w=t.split(/[\s]+/)[0].replace(/^-/,''),i=WORDS.indexOf(w);if(i>=0)t=t.replace(w,i);
  const m=t.match(/^(-?\d*\.?\d+)\s*(.*)$/);return m?{v:+m[1],u:m[2].trim().replace(/\.$/,'')}:null}
const MON=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
function readDate(s){
  const t=String(s).toLowerCase(),y=(t.match(/\b(\d{4})\b/)||[])[1],mi=MON.findIndex(m=>new RegExp('\\b'+m).test(t));
  let m,d;if(mi>=0){m=mi+1;d=+(t.replace(/\b\d{4}\b/,'').match(/\d{1,2}/)||[])[0]||0}
  else{let p=t.match(/^\s*(\d{4})-(\d{1,2})-(\d{1,2})/);if(p){m=+p[2];d=+p[3]}else if(p=t.match(/(\d{1,2})[\/.-](\d{1,2})[\/.-]\d{4}/)){m=+p[1];d=+p[2]}}
  return{y:+y||0,m:m||0,d:d||0}}
function grade(q,typed){
  if(!String(typed).trim())return 0;
  if(q.t==='symbol')return norm(typed)===norm(q.a[0])?1:0;
  if(q.t==='text')return gradeText(typed,q.a);
  if(q.t==='set'){
    const parts=String(typed).split(/,|;|\/|&|\n|\+|\band\b/i).map(x=>x.trim()).filter(Boolean);
    let bits=parts;if(parts.length===1&&q.a.every(a=>a.some(x=>!x.includes(' '))))bits=parts[0].split(/\s+/);
    const best=q.a.map(a=>Math.max(0,...bits.map(b=>gradeText(b,a)))),sum=best.reduce((x,y)=>x+y,0);
    if(bits.length>Math.max(q.n,q.a.length)+(parts.length===1?2:0))return Math.min(.5,sum>0?.5:0);   // listing extra guesses caps at half
    return sum>=q.n?1:sum>=q.n/2?.5:0}
  if(q.t==='date'){
    const g=readDate(typed),[y,m,d]=q.a[0].split('-').map(Number);
    return g.y===y&&g.m===m&&g.d===d?1:g.y===y&&(g.m===m||!g.m)?.5:0}
  const n=readNum(typed);if(!n)return 0;
  if(q.t==='exact')return n.v===q.a[0]?1:0;
  if(q.t==='year')return n.v===q.a[0]?1:Math.abs(n.v-q.a[0])===1?.5:0;
  let a=q.a[0];
  if(n.u){const u=n.u.replace(/^°\s*/,'°'),f=q.a.find(x=>x.u.includes(u)||x.u.includes(u.replace('°','')));if(f)a=f;else if(/^[a-z°%]/.test(u)&&OTHER.test(u))return 0}
  const e=Math.abs(n.v-a.v)/Math.abs(a.v)+0;return e<=.05+1e-9?1:e<=.15+1e-9?.5:0}
/* units that would make a bare number mean something else */
const OTHER=/^(km|mi|miles?|kilomet|m|met|feet|ft|k|kelvin|°?[cf]|hours?|days?|years?|months?|weeks?|million|billion|thousand)\b/;
