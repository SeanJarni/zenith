{
const $=s=>document.querySelector(s),page=$('#page'),view=$('#view');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const F=FACTS.map(f=>({id:f[0],page:f[1],sec:f[2],label:f[3],value:f[4],detail:f[5],src:f[6].split('+'),qs:f[7],...(f[8]||{})}));
const Q=F.flatMap(f=>f.qs.map((q,i)=>({...q,id:f.id+':'+i,f})));
const QM=new Map(Q.map(q=>[q.id,q]));
/* dates: always the phone's own calendar day */
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const nice=s=>{const[y,m,d]=s.split('-');return +d+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1]+' '+y};
const age=s=>Math.round((new Date(day()+'T12:00')-new Date(s+'T12:00'))/864e5);

/* saved on this phone only */
const KEY='zenith.v1',fresh=()=>({v:1,cards:{},log:[],disputes:[],labs:true,len:10,scope:'all',run:null,seen:{}});
let db=fresh(),canSave=true;
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)db={...fresh(),...s}}catch(e){canSave=false}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db));canSave=true}catch(e){canSave=false}};

const stale=f=>f.chg&&age(CHECKED)>365;
const usable=q=>!stale(q.f)&&(db.labs||!SRC[q.f.src[0]].lab)&&!q.f.src.every(s=>SRC[s].wiki);
const due=()=>Q.filter(q=>usable(q)&&db.cards[q.id]?.due&&db.cards[q.id].due<=day());
const STEPS=[1,3,7];                       // miss: back tomorrow, then 3 days, then 7, then cleared
function record(q,score){
  const c=db.cards[q.id]||={n:0,pts:0};c.n++;c.pts+=score;c.last=day();
  if(score===0)c.step=0;else if(score===.5)c.step=1;else if(c.due)c.step=(c.step??0)+1;else c.step=null;
  if(c.step===null||c.step>2){delete c.due;c.step=null}else c.due=day(STEPS[c.step]);
  const L=db.log[db.log.length-1];if(L&&L.d===day()){L.n++;L.p+=score}else db.log.push({d:day(),n:1,p:score})}

const old=s=>s.copy&&(new Date(CHECKED)-new Date(s.copy))/864e5>30;
const srcLine=f=>'<div class="src">Source: '+f.src.map(k=>{const s=SRC[k];return`<a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.o)}</a>${s.wiki?' (unverified - Wikipedia only)':''}${old(s)?` (page as of ${nice(s.copy)})`:''}`}).join(', ')+`. Checked ${nice(CHECKED)}.</div>`;
const srcList=k=>`<div class="src" style="margin-top:22px">Sources, checked ${nice(CHECKED)}:<br>${k.map(x=>`<a href="${esc(SRC[x].u)}" target="_blank" rel="noopener">${esc(SRC[x].o)}: ${esc(SRC[x].n)}</a>`).join('<br>')}</div>`;
const credit=b=>`Photo: <a href="${esc(b[2])}" target="_blank" rel="noopener">${esc(b[0])}</a>${b[1]?', '+(CC[b[1]][1]?`<a href="${CC[b[1]][1]}" target="_blank" rel="noopener">${CC[b[1]][0]}</a>, cropped`:CC[b[1]][0]):''}`;
const photo=(img,cap,by)=>`<figure><img src="img/${img}.jpg" alt="${esc(cap)}"><figcaption>${esc(cap)} <span class="dim">${credit(by)}</span></figcaption></figure>`;
const paras=a=>a.map(x=>`<p>${esc(x)}</p>`).join('');
/* a new issue every Monday; issue 1 was the week of 21 Dec 2026 */
const monday=()=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d};
const issueNow=()=>Math.max(1,Math.round((monday()-new Date(2026,11,21,12))/6048e5)+1);
const PM=new Map(PLACES.map(p=>[p.id,p]));
const cover=n=>{const[k,id]=COVERS[(n-1)%COVERS.length];if(k==='story')return{...STORIES.find(s=>s.id===id),href:'story-'+id};
  const p=PM.get(id);return{id,t:p.n,hook:p.k,img:p.a.img,cap:p.a.cap,q:p.q,href:id,ids:F.filter(f=>f.page===id).map(f=>f.id)}};
const issue=n=>{const st=cover(n),z=[9,3,6,10,2,5,8,1,4,7][(n-1)%10];
  const pool=F.filter(f=>['records','oddities','notes','missions','surface','history'].includes(f.sec)&&f.qs.length&&!st.ids.includes(f.id)&&f.page!=='el-'+z),k=[];
  for(let i=0;k.length<5&&i<pool.length*2;i++){const f=pool[((n-1)*7+i*53)%pool.length];if(!k.some(x=>x===f||x.page===f.page))k.push(f)}
  return{n,st,z,bits:k,ids:[...st.ids,...F.filter(f=>f.page==='el-'+z).map(f=>f.id),...k.map(f=>f.id)]}};
const factHTML=f=>`<article class="fact" id="f-${f.id}"><h3>${esc(f.label)}</h3><div class="v">${esc(f.value)}</div>${f.detail?`<p>${esc(f.detail)}</p>`:''}${f.chg?`<span class="tag">${stale(f)?'Needs a recheck':'Can change'} · as of ${nice(f.asof||CHECKED)}</span>`:''}${f.note?`<p class="note">${esc(f.note)}</p>`:''}${srcLine(f)}</article>`;

const MARS={overview:'Overview',composition:'Air and insides',surface:'Landscape',missions:'Missions',crewed:'Crewed',records:'Oddities'};

const nameOf=f=>PM.has(f.page)?PM.get(f.page).n:f.page==='lists'?'Elements':ELS[f.page.slice(3)-1].n;
function home(n=issueNow()){
  const I=issue(n),now=n===issueNow(),e=ELS[I.z-1],E=ELSTORY[I.z],d=new Date(2026,11,21+7*(n-1),12);
  page.innerHTML=`<header class="mast"><b>Zenith</b><span>Issue ${n} · week of ${nice(d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate())}</span></header>
  <a class="cover" href="#${I.st.href}"><img src="img/${I.st.img}.jpg" alt="${esc(I.st.cap)}"><h1>${esc(I.st.t)}</h1><p>${esc(I.st.hook)}</p></a>
  <a class="feat" href="#el-${I.z}"><img src="img/el${I.z}.jpg" alt=""><div><h2>${esc(E.t)}</h2></div></a>
  <h2>Five quick ones</h2><ul class="bits">${I.bits.map(f=>`<li><span>${esc(nameOf(f))}: ${esc(f.label.replace(/\?$/,''))}</span><b>${esc(f.value)}</b>${f.detail?esc(f.detail):''}${srcLine(f)}</li>`).join('')}</ul>
  <h2>Something to chew on</h2><p class="chew">${esc(I.st.q)}</p>
  <div class="row"><button class="go" id="iq">Quiz me on this issue</button></div>
  <div class="row" style="margin-top:10px">${n>1?`<a class="btn" href="#issue-${n-1}">Last issue</a>`:''}${now?'':`<a class="btn" href="#home">This week</a>`}</div>`;
  $('#iq').onclick=()=>{db.run=null;start(I.ids);location.hash='quiz'}}
function story(id){
  const s=STORIES.find(x=>x.id===id);if(!s)return home();const i=STORIES.indexOf(s),nx=STORIES[(i+1)%STORIES.length];
  page.innerHTML=`<article class="read">${photo(s.img,s.cap,s.by)}<h1>${esc(s.t)}</h1>${paras(s.p)}<h2>Something to chew on</h2><p class="chew">${esc(s.q)}</p>${srcList(s.src)}</article>
  <div class="row" style="margin-top:22px"><button class="go" id="iq">Quiz me on this</button><a class="btn" href="#story-${nx.id}">Next story</a></div>`;
  $('#iq').onclick=()=>{db.run=null;start(s.ids);location.hash='quiz'}}
/* space maps */
const mapTile=id=>`<button data-id="${id}"><img src="cut/m-${id}.webp" alt="" loading="lazy"><b>${GLOBES[id].n}</b></button>`,mapsGo=()=>document.querySelectorAll('.maps').forEach(x=>x.onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.id)globeView([...SYSROW,'near','lg','web'],[...SYSROW,'near','lg','web'].indexOf(b.dataset.id),credit,esc)});
function systems(){page.innerHTML=`<article class="read"><h1>Space maps</h1><p class="kick">Moving maps you can fly around in.</p><p>Every orbit has its real size, shape and pace, sped up so you can watch. Tap a world to fly to it, and the view rides along.</p><p>One finger turns the map. Two fingers slide it and zoom. If you only have a thumb free, tap <b>Slide</b> first.</p></article><div class="maps">${SYSROW.map(mapTile).join('')}</div><h2>What if the Moon came closer?</h2><div class="maps one">${standTile('here','Watch it grow over Stone Mountain, Georgia, until it touches Miami.')}</div><h2>Stand there</h2><p class="small dim">One spot on each moon, with its planet just above the horizon at its true size. Titan is missing because its haze would hide Saturn.</p><div class="maps three">${STANDS.map(s=>standTile(s.id)).join('')}</div><h2>Farther out</h2><div class="maps">${['near','lg','web'].map(id=>`<button data-id="${id}"><img src="cut/m-${id}.webp" alt="" loading="lazy"><b>${GLOBES[id].n}</b></button>`).join('')}</div><h2>About the sky</h2><p>The stars are real: 15,544 of them, each at its measured place, brightness and color. The glow is a photograph of the Milky Way. In the solar system map they sit in their true directions, so you see the sky behind each planet as it is.</p><p class="small dim">Milky Way: <a href="https://www.eso.org/public/images/eso0932a/" target="_blank" rel="noopener">ESO/S. Brunier</a>, stars removed. Stars: <a href="https://github.com/ofrohn/d3-celestial" target="_blank" rel="noopener">d3-celestial</a>, &copy; 2015 Olaf Frohn (<a href="maps/stars-license.txt" target="_blank">license</a>). Far galaxies behind the Local Group: <a href="https://commons.wikimedia.org/wiki/File:Hubble_ultra_deep_field_high_rez_edit1.jpg" target="_blank" rel="noopener">Hubble Ultra Deep Field</a>, NASA/ESA, scattered for looks. Close-up Moon: <a href="https://commons.wikimedia.org/wiki/File:Solarsystemscope_texture_8k_moon.jpg" target="_blank" rel="noopener">Solar System Scope</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, from NASA data with small gaps filled in, contrast raised.</p>
  <p class="small dim" style="margin-top:18px">In the solar system map the planets are where they are today, and each one is lit by the Sun in the middle. Around a single planet the sunlight comes from one side, so the moons show phases. Around each planet, the moons start in made-up spots, and the compass direction each path leans is simplified. Planets turn slower here than they really do, so they don't blur.</p>`;mapsGo();document.querySelector('[data-id=lg]').onclick=e=>{e.stopPropagation();globeView(['lg'],0,credit,esc)}}
/* spacecraft */
const lamp=c=>`<i class="lamp ${c.st}"></i>`,shipTile=c=>`<a href="#craft-${c.id}"><img src="cut/s-${c.id}.webp" alt="" loading="lazy"><b>${esc(c.n)}</b><span>${lamp(c)}${esc(c.b)}</span></a>`;
function fleet(){const on=CRAFTS.filter(c=>c.st==='on').length;
  page.innerHTML=`<article class="read"><h1>Spacecraft</h1><p class="kick">The machines we sent, and where they are now.</p><p>${on} of these are still working today. Some have been at it longer than most people hold a job. Tap one to turn it around in your hands and see what it is up to.</p></article>${CRAFT.map(g=>`<h2>${esc(g.g)}</h2><div class="ships">${g.a.map(shipTile).join('')}</div>`).join('')}<p class="small dim" style="margin-top:22px">Status looked up ${nice(CRAFTDAY)}. It can change any day. Distances and day counts are worked out fresh each time you open a page.</p>`}
function ship(id){const i=CRAFTS.findIndex(c=>c.id===id);if(i<0)return fleet();const c=CRAFTS[i],pv=CRAFTS[i-1],nx=CRAFTS[i+1],g='c-'+id,rows=a=>`<dl class="gl">${a.map(r=>`<div>${icon(r[0],r[1])}<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl>`;
  page.innerHTML=`<article class="read"><div class="step"><span>${pv?`<a href="#craft-${pv.id}">&#8592; ${esc(pv.n)}</a>`:''}</span><span><a href="#craft">All</a></span><span>${nx?`<a href="#craft-${nx.id}">${esc(nx.n)} &#8594;</a>`:''}</span></div>
  <div class="orbit ship"><img src="cut/s-${id}.webp" alt="${esc(c.n)}"><canvas tabindex="0" role="button" aria-label="${esc(c.n)}. Drag sideways to spin, tap for full screen."></canvas></div><p class="hint">Drag to spin. Tap for full screen.</p><div class="shells mans">${manBtn()}</div>
  <h1>${esc(c.n)}</h1><p class="badge">${lamp(c)}${esc(c.b)}</p><p class="kick">${esc(c.k)}</p>${paras(c.p)}
  ${c.now?`<h2>Right now</h2>${rows(c.now())}<p class="small dim">Worked out on your phone from today's date. ${c.est||''}</p>`:''}<h2>At a glance</h2>${rows(c.f)}
  <p class="cap">${esc(GLOBES[g].c)} ${credit(GLOBES[g].by).replace('Photo:','Model:')}</p><div class="src" style="margin-top:18px">Status as of ${nice(CRAFTDAY)}. Sources:<br>${c.s.map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join('<br>')}</div></article>
  <div class="row" style="margin-top:24px">${pv?`<a class="btn" href="#craft-${pv.id}">&#8592; ${esc(pv.n)}</a>`:''}${nx?`<a class="btn next" href="#craft-${nx.id}">${esc(nx.n)} &#8594;</a>`:''}</div>`;
  const mb=$('.mans'),sync=()=>{if(!mb.isConnected)return removeEventListener('person',sync);mb.firstChild.setAttribute('aria-pressed',MAN.on)};mb.onclick=e=>{if(e.target.closest('button'))MAN.set(!MAN.on)};addEventListener('person',sync);
  const cv=$('.orbit canvas'),open=()=>globeView(CRAFTS.map(x=>'c-'+x.id),i,credit,esc);Globe.load(g).then(()=>{if(!cv.isConnected)return;pageGlobe=Globe.live(cv,g,false,open);MAN.poke=()=>pageGlobe?.wake();cv.parentElement.classList.add('on')}).catch(()=>{cv.onclick=open})}
function library(){
  page.innerHTML=`<h1>Explore</h1><label for="find">Search everything</label><input id="find" type="search" autocomplete="off" placeholder="A name, date or place"><div id="hits"></div><div id="rest">
  <h2>Space maps</h2><p class="small dim">Moons, planets and the real distances between them.</p><div class="maps three">${['s-solar','s-line','s-earth'].map(mapTile).join('')}</div><div class="row" style="margin-top:12px"><a class="btn" href="#systems">See all ${SYSROW.length+3}</a></div>
  <h2>Spacecraft</h2><p class="small dim">Who is still flying, and where they are today.</p><div class="ships">${['voyager1','webb','curiosity','hubble','iss','parker'].map(id=>shipTile(CRAFTS.find(c=>c.id===id))).join('')}</div><div class="row" style="margin-top:12px"><a class="btn" href="#craft">See all ${CRAFTS.length}</a></div>
  <h2>Stand there</h2><p class="small dim">The sky from other ground, at its true size.</p><div class="maps three">${['here','st-europa','st-phobos'].map(x=>standTile(x)).join('')}</div>
  <h2>The solar system</h2><p class="small dim">Slide from the Sun outward.</p>${rail('solar')}
  <h2>Beyond it</h2>${rail('deep')}
  <h2>Elements</h2><div class="els">${ELS.map(e=>`<a href="#el-${e.z}"><img src="img/el${e.z}.jpg" alt="" loading="lazy"><b>${e.s}</b>${e.n}</a>`).join('')}</div>
  <h2>Lists worth knowing</h2><ul class="list">${F.filter(f=>f.page==='lists').map(f=>`<li><a href="#lists">${esc(f.label)} <span>${esc(f.value.replace(/,.*| elements| of them/,''))}</span></a></li>`).join('')}</ul>
  <h2>Stories</h2><ul class="list">${STORIES.map(s=>`<li><a href="#story-${s.id}">${esc(s.t)}</a></li>`).join('')}</ul>
  <h2>Still to come</h2><p class="soon">Comets, kinds of stars, neutron stars, and 108 more elements</p></div>`;railGo();mapsGo();
  $('#find').oninput=e=>{const w=norm(e.target.value).split(' ').filter(Boolean);
    const r=w.length?F.filter(f=>{const t=norm([f.label,f.value,f.detail,nameOf(f)].join(' '));return w.every(x=>t.includes(x))}):[];
    const pl=w.length?PLACES.filter(p=>{const t=norm([p.n,p.k,...p.p,...p.gl.flat()].join(' '));return w.every(x=>t.includes(x))}).sort((a,b)=>w.every(x=>norm(b.n).includes(x))-w.every(x=>norm(a.n).includes(x))):[];
    $('#rest').hidden=!!w.length;sky(w.length?'search':'library',w.length?'search':'library',true);
    const cr=w.length?CRAFTS.filter(c=>{const t=norm([c.n,c.k,c.b,...c.p].join(' '));return w.every(x=>t.includes(x))}).sort((a,b)=>w.every(x=>norm(b.n).includes(x))-w.every(x=>norm(a.n).includes(x))):[];
    const m=w.length?LOG.filter(l=>w.every(x=>norm(l.join(' ')).includes(x))):[];
    $('#hits').innerHTML=w.length?(pl.slice(0,6).map(p=>`<a class="hit" href="#${p.id}">${thumb(p)}<span><b>${esc(p.n)}</b><i>Stop ${PLACES.indexOf(p)+1} of ${PLACES.length}</i>${esc(p.k)}</span></a>`).join('')+cr.slice(0,6).map(c=>`<a class="hit" href="#craft-${c.id}"><img class="cut" src="cut/s-${c.id}.webp" alt=""><span><b>${esc(c.n)}</b><i>${esc(c.b)}</i>${esc(c.k)}</span></a>`).join('')+r.slice(0,20).map(f=>`<p class="small dim" style="margin:12px 0 -8px">${nameOf(f)}</p>`+factHTML(f)).join('')+m.slice(0,10).map(logRow).join('')||'<p class="dim">Nothing matches.</p>'):''}}
function lists(){
  page.innerHTML=`<h1>Lists worth knowing</h1><p>Try each one from memory before you open it.</p>`+F.filter(f=>f.page==='lists').map(f=>`<section class="card"><h2>${esc(f.label)}</h2><p>${esc(LISTINTRO[f.id])}</p><details><summary>Show the answer</summary>${factHTML(f)}</details></section>`).join('')+`<div class="row" style="margin-top:24px"><button class="go" id="iq">Quiz me on the lists</button></div>`;
  $('#iq').onclick=()=>{db.run=null;start(F.filter(f=>f.page==='lists').map(f=>f.id));location.hash='quiz'}}
const logRow=m=>`<div class="log"><time>${nice(m[1])}</time><div><b>${esc(m[0])}</b>${esc(m[2])}${m[3]?' · '+esc(m[3]):''}${ARRIVED[m[0]]?`<br><span class="dim">${esc(ARRIVED[m[0]])}</span>`:''}</div></div>`;

const thumb=p=>SPIN[p.id]||MOONS[p.id]?`<img class="cut" src="cut/m-${SPIN[p.id]||MOONS[p.id][0]}.webp" alt="" loading="lazy">`:HERO[p.id]?`<img class="cut" src="cut/${HERO[p.id][0]}.webp" alt="" loading="lazy">`:`<img src="img/${p.a.img}.jpg" alt="" loading="lazy">`;
const rail=g=>`<div class="railbox"><div class="rail" tabindex="0" role="group" aria-label="Stops, left to right">${PLACES.filter(p=>!g||p.g===g).map(p=>`<a href="#${p.id}" id="s-${p.id}" >${thumb(p)}<b>${esc(p.n)}</b><span>${esc(p.d)}</span></a>`).join('')}</div><div class="arrows"><button aria-label="Slide left">&#8592;</button><button aria-label="Slide right">&#8594;</button></div></div>`;
const railGo=()=>page.querySelectorAll('.railbox').forEach(b=>{const t=b.firstElementChild,[l,m]=b.querySelectorAll('button'),go=d=>t.scrollBy({left:d*t.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});l.onclick=()=>go(-1);m.onclick=()=>go(1);t.onkeydown=e=>{if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}if(e.key==='ArrowRight'){e.preventDefault();go(1)}}});
const marsLog=()=>`<h2>Launch log</h2><p class="small">Every Mars launch in NASA's chronology, by launch date, with arrival dates where a NASA page gives one.</p>`+
  [['Flybys',/^(Flyby|Moon flyby)/],['Orbiters',/^Orbiter/],['Landers, rovers and probes',/^(Lander|Rover|Penetrator|Phobos)/]].map(([t,re])=>`<h2>${t}</h2>`+LOG.filter(m=>re.test(m[2])).map(logRow).join('')).join('')+
  `<p class="note">NASA's chronology calls Mariner 8 a flyby. NASA's own history says it was meant to orbit, so it is filed under orbiters.</p>`+srcLine({src:['chron','hist']});
const ICON={w:'M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4',t:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3.500 2',m:'M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500Z',h:'M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0ZM12 9v8',s:'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z',f:'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13M15.500 15.500 21 21'};
const icon=(l,v)=>{const k=/moon/i.test(l)?'m':/°F|temp/i.test(v+l)?'h':/width|edge|belt$|across|distance|to andromeda/i.test(l)||/miles (wide|long)|light-years$/i.test(v)?'w':/day|year|turn|orbit|phobos|deimos|age/i.test(l)?'t':/found|first|seen|proposed|second|catalog/i.test(l)?'f':'s';return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`};
const hero=(id,p)=>{if(SPIN[id]||MOONS[id])return globeHTML(id);const h=HERO[id];if(!h)return`<div class="frame"><img src="img/${p.a.img}.jpg" alt="${esc(p.a.cap)}"></div>`;
  return`<div class="hero n${h.length} h-${id}">${h.map((x,i)=>`<div><img src="cut/${x}.webp" alt="${esc(i||h.length>2?HNAME[x]:p.a.cap)}">${h.length>1?`<span>${HNAME[x]}</span>`:''}</div>`).join('')}</div>`};
function place(id,sec){
  if(sec==='overview'&&!db.seen[id]){db.seen[id]=day();save()}
  const p=PM.get(id),i=PLACES.indexOf(p),pv=PLACES[i-1],nx=PLACES[i+1],fs=F.filter(f=>f.page===id),ph=x=>photo(x.img,x.cap,x.by);
  const step=`<div class="step"><span>${pv?`<a href="#${pv.id}">&#8592; ${esc(pv.n.replace(/^The /,''))}</a>`:''}</span><span>${i+1} of ${PLACES.length}</span><span>${nx?`<a href="#${nx.id}">${esc(nx.n.replace(/^The /,''))} &#8594;</a>`:''}</span></div>`;
  const tabs=id==='mars'?`<div class="tabs" role="navigation" aria-label="More on Mars">${Object.entries(MARS).map(([k,v])=>`<a href="#mars${k==='overview'?'':'-'+k}" ${k===sec?'aria-current="page"':''}>${v}</a>`).join('')}</div>`:'';
  const quizB=`<div class="row" style="margin-top:22px"><button class="go" id="iq">Quiz me on ${esc(p.n.replace(/^The /,'the '))}</button></div>`;
  if(sec!=='overview'){
    page.innerHTML=step+`<h1>Mars</h1>${tabs}`+fs.filter(f=>f.sec===sec).map(factHTML).join('')+(sec==='missions'?marsLog():'')+quizB}
  else{
    const notes=fs.filter(f=>id==='mars'?f.sec==='overview':f.sec==='notes'),vis=id==='mars'?[]:fs.filter(f=>f.sec==='missions');
    const st=STORIES.filter(s=>s.ids.some(x=>fs.some(f=>f.id===x))&&(id==='mars'||s.id==='phobos'));
    page.innerHTML=`<article class="read">${step}${hero(id,p)}<h1>${esc(p.n)}</h1><p class="kick">${esc(p.k)}</p>${paras(p.p)}${SYSAT[id]?`<div class="maps one"><button data-id="${SYSAT[id]}"><img src="cut/m-${SYSAT[id]}.webp" alt="" loading="lazy"><span><b>${GLOBES[SYSAT[id]].n}</b>${SYSAT[id]==='s-line'?'Put the planets side by side.':'Open the moving map.'}</span></button></div>`:''}${STANDAT[id]?`<div class="maps one">${standTile(...STANDAT[id])}</div>`:''}${simHTML(id)}${GAL[id]?strip(p):''}<dl class="gl">${p.gl.map(g=>`<div>${icon(g[0],g[1])}<dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd></div>`).join('')}</dl>${SPIN[id]?`<p class="cap">${esc(GLOBES[SPIN[id]].c)} ${credit(GLOBES[SPIN[id]].by).replace('Photo:','Map:').replace(', cropped',', resized')}</p>`:''}<p class="cap" ${SPIN[id]||MOONS[id]?'hidden':''}>${HERO[id]?'Edges and shading softened for this page. ':''}${[p.a,...(id==='marsmoons'?[p.b]:[])].map(x=>esc(x.cap)+' '+credit(x.by)).join('<br>')}</p>${srcList(p.s)}</article>`+
    quizB+(p.b&&!GAL[id]?`<div style="margin-top:44px">${ph(p.b)}</div>`:'')+
    (st.length?`<h2>Stories</h2><ul class="list">${st.map(s=>`<li><a href="#story-${s.id}">${esc(s.t)}</a></li>`).join('')}</ul>`:'')+
    (id==='mars'?`<h2>More on Mars</h2>${tabs}`:'<h2>Worth knowing</h2>')+notes.map(factHTML).join('')+
    (vis.length?`<h2>${['belt','moon','earth','sun'].includes(id)||p.g==='deep'?'Missions':'Visitors from Earth'}</h2>`+vis.map(factHTML).join(''):'')+
    `<h2>Something to chew on</h2><p class="chew">${esc(p.q)}</p><div class="row" style="margin-top:24px">${pv?`<a class="btn" href="#${pv.id}">&#8592; ${esc(pv.n)}</a>`:''}${nx?`<a class="btn next" href="#${nx.id}">${esc(nx.n)} &#8594;</a>`:''}</div>`}
  $('#iq').onclick=()=>{db.run=null;start(fs.map(f=>f.id));location.hash='quiz'};
  if(sec==='overview'&&GAL[id])viewer(p,credit,esc);
  if(sec==='overview')globeGo(id,credit,esc);mapsGo();
  if(id==='mars'&&sec!=='overview'){const t=$('.tabs'),c=t.querySelector('[aria-current]');t.scrollLeft=c.offsetLeft-t.clientWidth/2+c.offsetWidth/2}}

function element(z){
  const e=ELS[z-1],E=ELSTORY[z],p='el-'+z,l=F.filter(f=>f.page===p);
  page.innerHTML=`<article class="read">${photo('el'+z,E.look,E.by)}<h1>${esc(E.t)}</h1><p class="dim">Symbol ${e.s} · number ${z} · ${e.k.toLowerCase()}, ${e.st.toLowerCase()} at room temperature</p>${paras(E.p)}${simHTML(p)}<h2>What happens when it meets others</h2><p>${esc(E.mix)}</p><h2>Something to chew on</h2><p class="chew">${esc(E.q)}</p>${srcList(E.src)}</article>
  <div class="row" style="margin-top:22px"><button class="go" id="iq">Quiz me on ${e.n.toLowerCase()}</button></div>
  <h2>The facts</h2>${l.map(factHTML).join('')}
  <div class="row" style="margin-top:20px">${z>1?`<a class="btn" href="#el-${z-1}">${ELS[z-2].n}</a>`:''}${z<10?`<a class="btn" href="#el-${z+1}">${ELS[z].n}</a>`:''}</div>`;globeGo(p,credit,esc);
  $('#iq').onclick=()=>{db.run=null;start(l.map(f=>f.id));location.hash='quiz'}}

/* quiz */
const scopeOf=f=>PM.has(f.page)?PM.get(f.page).g:'el';
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function start(ids){
  const only=Array.isArray(ids)?new Set(ids):null;
  const inScope=q=>only?only.has(q.f.id):db.scope==='all'||db.scope==='due'||scopeOf(q.f)===db.scope||(db.scope==='mars'&&/^mars/.test(q.f.page));
  const C=q=>db.cards[q.id]||{},cmp=(x,y)=>x<y?-1:x>y?1:0;
  const d=mix(due().filter(inScope)).sort((a,b)=>cmp(C(a).due,C(b).due)),D=new Set(d);
  const rest=!only&&db.scope==='due'?[]:mix(Q.filter(q=>usable(q)&&inScope(q)&&!D.has(q)&&(only||!C(q).due))).sort((a,b)=>cmp(C(a).last||'',C(b).last||''));
  const run=[...d,...rest].slice(0,only?10:db.len).map(q=>q.id);
  if(!run.length)return quiz('Nothing is due. Pick another set.');
  db.run={ids:run,i:0,res:[],draft:'',shown:null};save();if(!only)quiz()}
function quiz(msg){
  const r=db.run;if(r){if(r.ids[r.i]&&!QM.has(r.ids[r.i])){r.shown=null;r.draft=''}r.res=r.res.filter(x=>QM.has(x.id));const gone=r.ids.slice(0,r.i).filter(id=>!QM.has(id)).length;r.ids=r.ids.filter(id=>QM.has(id));r.i-=gone}
  if(!r){
    sky('quiz-setup','quiz',true);const n=due().length;
    page.innerHTML=`<h1>Quiz</h1><p>You type every answer. A near-miss in spelling earns half credit. Miss one and it is back tomorrow, then again after 3 days and 7 days, until you clear it.</p>
    <div class="nums"><div><b>${n}</b>due today</div><div><b>${Q.filter(q=>usable(q)&&!db.cards[q.id]).length}</b>never asked</div></div>
    ${msg?`<p class="note">${esc(msg)}</p>`:''}
    <fieldset class="card"><legend>Questions from</legend><div class="chips">${[['all','Everything'],['solar','The solar system'],['deep','Deep space'],['mars','Mars'],['el','Elements'],['due','Only what is due']].map(o=>`<label><input type="radio" name="scope" id="sc-${o[0]}" value="${o[0]}" ${db.scope===o[0]?'checked':''}><span>${o[1]}</span></label>`).join('')}</div></fieldset>
    <fieldset class="card"><legend>How many</legend><div class="chips">${[5,10,20,40].map(o=>`<label><input type="radio" name="len" id="ln-${o}" value="${o}" ${db.len===o?'checked':''}><span>${o}</span></label>`).join('')}</div></fieldset>
    <div class="row" style="margin-top:20px"><button class="go" id="start">Start</button></div>
    <h2>How answers are graded</h2><p>Numbers: within 5% is full credit, within 15% is half. Counts and atomic numbers must be exact. A year off by one earns half, and so does a date with the right month and year. A different real name, such as chlorine for fluorine, is a miss.</p>`;
    page.onchange=e=>{if(e.target.name==='scope')db.scope=e.target.value;else if(e.target.name==='len')db.len=+e.target.value;else return;save()};$('#start').onclick=()=>start();return}
  if(r.i>=r.ids.length){
    const s=r.res.reduce((a,x)=>a+x.s,0),miss=r.res.filter(x=>x.s<1);
    sky('quiz-score','score',true);const pc=r.res.length?s/r.res.length:0;
    page.innerHTML=`<div class="verdict"><svg class="dial" viewBox="0 0 120 120" role="img" aria-label="${s} of ${r.res.length}"><circle cx="60" cy="60" r="50"/><circle class="on" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="${pc*100} 100" ${pc?'':'visibility="hidden"'}/><text x="60" y="68">${s} / ${r.res.length}</text></svg><h1>${pc===1?'Clean sheet':'Quiz done'}</h1></div><p>${miss.length?`${miss.length} to work on. Before you look anything up, ask yourself what would make each one stick: a picture, a story, or a link to something you already know.`:'Nothing to bring back this time.'}</p>${miss.map(x=>{const q=QM.get(x.id);return q?`<p class="big" style="font-size:20px;margin:20px 0 0">${esc(q.q)}</p>`+factHTML(q.f):''}).join('')}<div class="row"><button class="go" id="done">Done</button></div>`;
    $('#done').onclick=()=>{db.run=null;save();quiz();view.scrollTop=0};return}
  const q=QM.get(r.ids[r.i]),num=q.t==='num'||q.t==='exact'||q.t==='year';
  const top=`<div class="bar" role="img" aria-label="Question ${r.i+1} of ${r.ids.length}"><i style="width:${r.i/r.ids.length*100}%"></i></div><p class="small dim" style="margin:8px 0 0">${r.i+1} of ${r.ids.length}${db.cards[q.id]?.due&&!r.shown?' · you missed this one before':''}</p><p class="big">${esc(q.q)}${q.f.chg?` <span class="tag">as of ${nice(q.f.asof||CHECKED)}</span>`:''}</p>`;
  if(!r.shown){
    sky('quiz-question','quiz',true);
    page.innerHTML=top+`<form id="f"><label for="ans">${q.t==='set'?`Your ${q.n} answers, separated by commas`:q.t==='date'?'Your answer: month, day and year':'Your answer'}</label><input id="ans" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" ${num&&q.a[0].v>=0||q.t==='year'||q.t==='exact'?'inputmode="decimal"':''}><div class="row" style="margin-top:14px"><button class="go">Check</button><button type="button" id="idk">I don't know</button></div></form><p style="margin-top:28px"><button id="quit" style="font-weight:500">End quiz</button></p>`;
    const a=$('#ans');a.value=r.draft||'';a.oninput=()=>{r.draft=a.value;save()};a.focus({preventScroll:true});
    const answer=t=>{const s=grade(q,t);record(q,s);r.shown={t,s};r.res.push({id:q.id,s});r.draft='';save();quiz();view.scrollTop=0};
    $('#f').onsubmit=e=>{e.preventDefault();if(a.value.trim())answer(a.value);else a.focus()};$('#idk').onclick=()=>answer('');
    $('#quit').onclick=()=>{if(r.res.length)r.ids=r.ids.slice(0,r.i);else db.run=null;save();quiz()};return}
  const x=r.shown,c=db.cards[q.id],shownAns=q.t==='set'?q.a.map(a=>a[0]).join(', ')+(x.s<1&&x.t&&q.n>3?'. Look at which ones slipped, and whether they share something':''):q.t==='num'?q.a[0].v+' '+(q.a[0].u[0]):q.t==='date'?nice(q.a[0]):q.a[0];
  const vk=x.s===1?'right':x.s?'half':'missed';sky('quiz-'+vk,vk,true);
  page.innerHTML=top+`<div class="verdict" role="status"><svg class="mark" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="${{right:'M14 25l7 7 13-15',half:'M14 24h20',missed:'M16 16l16 16M32 16 16 32'}[vk]}"/></svg><b>${{right:'Right',half:'Half credit',missed:'Missed'}[vk]}</b><p>${x.t?`You typed: ${esc(x.t)}`:'No answer given'}</p>${x.s<1?`<p>Answer: <strong>${esc(String(shownAns).replace(/^[a-z]/,c=>c.toUpperCase()))}</strong></p>`:''}<p>${c?.due?`Back on ${nice(c.due)}`:'Cleared for now'}</p></div>${factHTML(q.f)}<div class="row"><button class="go" id="next">${r.i+1<r.ids.length?'Next question':'See results'}</button>${x.s<1&&x.t?`<button id="disp">Grading looks wrong</button>`:''}</div>`;
  $('#next').onclick=()=>{r.i++;r.shown=null;save();quiz();view.scrollTop=0};$('#next').focus({preventScroll:true});
  if($('#disp'))$('#disp').onclick=e=>{db.disputes.push({q:q.q,t:x.t,s:x.s,d:day()});save();e.target.disabled=true;e.target.textContent='Logged under Progress'}}

/* progress and backup */
let dl=null;try{self.claude?.use?.('downloads').then(d=>dl=d).catch(()=>{})}catch(e){}
function progress(msg){
  const all=Object.values(db.cards),n=all.reduce((a,c)=>a+c.n,0),p=all.reduce((a,c)=>a+c.pts,0);
  const wait=Q.filter(q=>db.cards[q.id]?.due).sort((a,b)=>db.cards[a.id].due<db.cards[b.id].due?-1:1);
  const seen=PLACES.filter(p=>db.seen[p.id]).length,sect=[['The solar system','solar'],['Deep space','deep'],['Elements and lists','el']].map(([t,k])=>{const a=Q.filter(q=>scopeOf(q.f)===k),ok=a.filter(q=>db.cards[q.id]&&!db.cards[q.id].due&&db.cards[q.id].pts>0).length;return[t,Math.round(ok/a.length*100)]});
  let run=0;{const L=new Set(db.log.map(l=>l.d));let i=L.has(day())?0:-1;while(L.has(day(i))){run++;i--}}
  page.innerHTML=`<h1>Progress</h1>${canSave?'':'<p class="note">This browser is not letting the app save. Your progress will be lost when you close it.</p>'}
  <div class="nums"><div><b>${n?Math.round(p/n*100)+'%':'0'}</b>${n?'average score':'answered so far'}</div><div><b>${all.length}</b>of ${Q.length} questions tried</div></div>
  <section class="card"><div class="split"><span><b>${seen} / ${PLACES.length}</b> stops visited</span><span>${run?`Quizzed ${run} day${run>1?'s':''} running`:'No streak yet'}</span></div><div class="bar"><i style="width:${seen/PLACES.length*100}%"></i></div></section>
  <section class="card"><h2>What you know</h2><p class="small dim">Questions you got right and that are not waiting to come back.</p>${sect.map(([t,v])=>`<div class="split"><span>${t}</span><span>${v}%</span></div><div class="bar"><i style="width:${v}%"></i></div>`).join('')}</section>
  <h2>Coming back</h2>${wait.length?wait.map(q=>`<div class="log"><time>${db.cards[q.id].due<=day()?'Due now':nice(db.cards[q.id].due)}</time><div>${esc(q.q)}</div></div>`).join(''):'<p>Nothing is waiting. Missed questions line up here.</p>'}
  <h2>Last seven days of quizzing</h2>${db.log.length?db.log.slice(-7).reverse().map(l=>`<div class="log"><time>${nice(l.d)}</time><div>${l.p} of ${l.n}</div></div>`).join(''):'<p>No quizzes yet.</p>'}
  ${db.disputes.length?`<h2>Grading you questioned</h2>${db.disputes.map(d=>`<div class="log"><time>${nice(d.d)}</time><div>${esc(d.q)}<br><span class="dim">You typed: ${esc(d.t)}</span></div></div>`).join('')}<div class="row" style="margin-top:12px"><button id="clr">Clear this list</button></div>`:''}
  <h2>Sources</h2><label class="chk" for="labs"><input type="checkbox" id="labs" ${db.labs?'checked':''}> Quiz me from US government lab sources too</label><p class="small dim">Los Alamos, Brookhaven and NIH were not on your source list. They supply most of the element stories and the lists. Turn this off to use only NASA, JPL, NIST, IUPAC and peer-reviewed papers.</p>
  <h2>Backup</h2><p>Progress lives only on this phone. Save a file now and then.</p>${msg?`<p class="note" role="status">${esc(msg)}</p>`:''}
  <div class="row"><button class="go" id="bk">Save backup</button><button id="rs">Restore from file</button></div><input id="file" type="file" accept=".json,application/json" hidden aria-label="Backup file">`;
  $('#labs').onchange=e=>{db.labs=e.target.checked;save()};
  if($('#clr'))$('#clr').onclick=()=>{db.disputes=[];save();progress()};
  $('#bk').onclick=async()=>{const name='zenith-backup-'+day()+'.json',blob=new Blob([JSON.stringify(db)],{type:'application/json'});
    try{if(dl)await dl.save({filename:name,data:blob});
      else{const f=new File([blob],name,{type:'application/json'});
        if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});
        else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2e4)}}
    }catch(e){if(e?.name!=='AbortError')progress('The backup was not saved. Try again.')}};
  $('#rs').onclick=()=>$('#file').click();
  $('#file').onchange=async e=>{const f=e.target.files[0];if(!f)return;let o;
    try{o=JSON.parse(await f.text());if(o.v!==1||typeof o.cards!=='object'||!Array.isArray(o.log))throw 0}catch(_){return progress('That file is not a Zenith backup. Nothing was changed.')}
    $('#rs').parentElement.insertAdjacentHTML('afterend',`<div class="note"><p>Replace the progress on this phone with this backup (${Object.keys(o.cards).length} questions)?</p><div class="row"><button class="go" id="yes">Replace</button><button id="no">Cancel</button></div></div>`);
    $('#no').onclick=()=>progress();$('#yes').onclick=()=>{db={...fresh(),...o,run:null};save();progress('Backup restored.')}}}

const STHEME={sunset:'home',phobos:'marsmoons'};
function tint(h){
  if(h==='quiz')return;                                  // the quiz sets its own sky for each step
  const el=h.startsWith('el-'),st=h.startsWith('story-'),id=st?h.slice(6):h;
  const look=el?'el'+h.slice(3):st?STHEME[id]||'mars':h==='mars-moons'?'marsmoons':h.startsWith('mars-')?'mars':h.startsWith('issue-')?'home':h.startsWith('craft')?'craft':h;
  sky(h,look,!HERO[h]&&h!=='blackholes')}
function route(){globeOff();
  const h=location.hash.slice(1)||'home';let m;
  if(ELS[h.slice(3)-1]&&/^el-\d+$/.test(h))element(+h.slice(3));
  else if(h==='systems')systems();else if(h==='craft')fleet();else if(h.startsWith('craft-'))ship(h.slice(6));else if(h==='library')library();else if(h==='lists')lists();
  else if(h.startsWith('story-'))story(h.slice(6));
  else if((m=h.match(/^issue-(\d+)$/))&&+m[1]>=1&&+m[1]<=issueNow())home(+m[1]);
  else if(PM.has(h))place(h,'overview');
  else if(h==='mars-moons')place('marsmoons','overview');
  else if(h.startsWith('mars-'))place('mars',MARS[h.slice(5)]?h.slice(5):'overview');
  else if(h==='quiz')quiz();else if(h==='progress')progress();else home();
  const top=h==='quiz'||h==='progress'?h:/^(library|lists|mars|el-|craft|systems)/.test(h)||PM.has(h)?'library':'home';
  if(h!=='quiz')page.onchange=null;tint(h);
  document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+top?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  view.scrollTop=0}
/* outlines only for people using a keyboard */
addEventListener('keydown',()=>document.documentElement.classList.add('kb'),true);addEventListener('pointerdown',()=>document.documentElement.classList.remove('kb'),true);
addEventListener('hashchange',route);route();
/* offline copy, once the app has its own address */
if('serviceWorker'in navigator&&/(^localhost$|\.github\.io$)/.test(location.hostname)){
  /* updates: look for one each time the app is opened or comes back to the front, and switch over by itself as soon as it is ready.
     Never in the middle of a quiz or a full-screen view: then it waits for the next page. */
  const sw=navigator.serviceWorker,had=!!sw.controller;let due=false,seen=Date.now();
  const swap=()=>{if(due&&!document.querySelector('dialog[open]')&&!/^#quiz/.test(location.hash)&&!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName||'')){due=false;location.reload()}};
  sw.addEventListener('controllerchange',()=>{if(had){due=true;swap()}});addEventListener('hashchange',swap);
  sw.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(Date.now()-seen>6e4){seen=Date.now();r.update().catch(()=>{})}swap()}})).catch(()=>{})}
}
