/* Space maps: a planet with its moons, the whole solar system, and a line-up of sizes. All share one camera.
   Orbits: JPL Solar System Dynamics, satellite mean elements and planet approximate positions. Sizes: JPL physical parameters. Lengths in km, time in days.
   A body: [globe id or null, name, radius, a, e, inclination, period, k (how much it is enlarged at first), flag]. Flag 'ecl' leans from the planet's path instead of its equator. */
const SYS={big:1,t:-1e4,run:1,day:0,sel:['earth','moon','mars','jupiter'],spots:[],poke:null};
const SMAP={
earth:{n:'Earth and Moon',tilt:23.4,k:12,P:['earth','Earth',6378,.997],rate:2,R:4.3e5,lat:24,M:[['moon','The Moon',1737.4,384400,.0554,5.16,27.322,12,'ecl']],
 c:'Here is the real gap. In true size, about 30 Earths would fit in it.'},
mars:{n:'Mars',tilt:25.2,k:1,P:['mars','Mars',3396,1.026],rate:.05,R:2.6e4,lat:28,M:[['phobos','Phobos',11.08,9375,.015,1.1,.3187,60],['deimos','Deimos',6.2,23457,0,1.8,1.2625,90]],
 c:'Phobos laps Mars in under 8 hours, faster than Mars turns. From the ground it rises in the west.'},
jupiter:{n:'Jupiter',tilt:3.1,k:2,P:['jupiter','Jupiter',71492,.414],rate:.25,R:2.05e6,lat:24,M:[['io','Io',1821.5,421800,.004,0,1.762732,18],['europa','Europa',1560.8,671100,.009,.5,3.525463,18],['ganymede','Ganymede',2631.2,1070400,.001,.2,7.155588,18],['callisto','Callisto',2410.3,1882700,.007,.3,16.69044,18]],
 c:'Watch the inner three. Each time Ganymede goes around once, Europa goes twice and Io four times.'},
saturn:{n:'Saturn',tilt:26.7,k:1,P:['saturn','Saturn',60268,.444],rate:.25,R:1.36e6,lat:12,lon:90,view:['Out to Iapetus',.35,'Iapetus keeps far out, almost three times farther than Titan, on a tilted path of its own.'],M:[['mimas','Mimas',198.2,186000,.02,1.6,.942422,40],['enceladus','Enceladus',252.1,238400,.005,0,1.370218,40],['tethys','Tethys',531.1,295000,.001,1.1,1.887802,30],['dione','Dione',561.4,377700,.002,0,2.736916,30],['rhea','Rhea',763.5,527200,.001,.3,4.517503,30],['titan','Titan',2574.8,1221900,.029,.3,15.945448,20],['iapetus','Iapetus',734.3,3561700,.028,14.8,79.331002,40]],
 c:'Most of the moons crowd in close. Titan, the giant, keeps its distance.'},
uranus:{n:'Uranus',tilt:97.8,k:1.4,P:['uranus','Uranus',25559,-.718],rate:.25,R:6.4e5,lat:22,M:[['miranda','Miranda',235.8,129846,.001,4.4,1.413479,32],['ariel','Ariel',578.9,190929,.001,0,2.520379,22],['umbriel','Umbriel',584.7,265986,.004,.1,4.144177,22],['titania','Titania',788.9,436298,.002,.1,8.705869,22],['oberon','Oberon',761.4,583511,.002,.1,13.463237,22]],
 c:'The whole family is tipped on its side, moons and all, like a wheel rolling along the road.'},
neptune:{n:'Neptune',tilt:28.3,k:2,P:['neptune','Neptune',24764,.671],rate:.25,R:4.2e5,lat:24,view:['Out to Nereid',.042,'Nereid swings in close, then far away, on one of the most stretched paths of any moon. A lap takes almost a year.'],M:[[null,'Proteus',208,117700,.001,.6,1.1229,30],['triton','Triton',1352.6,354800,0,157.3,5.8792,16],[null,'Nereid',170,5513900,.751,5.1,360.133,60,'ecl']],
 c:'Triton runs backward, against Neptune\'s turning, so it was probably captured. Nereid is far out of the frame.'},
pluto:{n:'Pluto',tilt:119.5,k:2.4,P:['pluto','Pluto',1188.3,-6.387],rate:1,R:7.4e4,lat:20,wob:2131,M:[['charon','Charon',606,19600,0,0,6.387222,2.4],[null,'Styx',5.2,43200,.025,0,20.16,130],[null,'Nix',18,49300,.015,0,24.85,75],[null,'Kerberos',6,58300,.01,.4,32.17,130],[null,'Hydra',18.5,65200,.009,.3,38.2,75]],
 c:'Charon is half as wide as Pluto. The two swing around a point in the empty space between them, always showing each other the same face.'},
solar:{n:'The solar system',tilt:0,k:22,P:['sun3','The Sun',695700,25],rate:10,R:4.75e9,lat:30,lon:158,view:['Inner planets',17,'Mercury, Venus, Earth and Mars, all huddled near the Sun. Jupiter is more than three times farther out than Mars.'],real:1,M:[],c:'Each planet is where it is today, or on the date shown.'},
line:{n:'Size them up',line:1,k:1,rate:.02,R:1e5,lat:8,c:''}};
/* JPL approximate positions, 1800 to 2050: a (au), e, I, L, long. of perihelion, long. of node, then L per century */
const AUK=149597870.7;[['mercury','Mercury',2440.5,.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,149472.67411175,2500,.03,58.65],['venus','Venus',6051.8,.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,58517.81538729,1700,177.4,-243],['earth','Earth',6378,1.00000261,.01671123,0,100.46457166,102.93768193,0,35999.37244981,1700,23.4,.997],['mars','Mars',3396,1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,19140.30268499,2300,25.2,1.026],['jupiter','Jupiter',71492,5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,3034.74612775,900,3.1,.414],['saturn','Saturn',60268,9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,1222.49362201,900,26.7,.444],['uranus','Uranus',25559,19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503,428.48202785,1700,97.8,-.718],['neptune','Neptune',24764,30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,218.45945325,1700,28.3,.671]]
.forEach(r=>SMAP.solar.M.push(Object.assign([r[0],r[1],r[2],r[3]*AUK,r[4],r[5],36525*360/r[9],r[10]],{L:r[6],w:r[7],O:r[8],tl:r[11],sp:r[12]})));
const LINE=[['sun3','The Sun',695700,7.25],['mercury','Mercury',2440.5,0],['venus','Venus',6051.8,177.4],['earth','Earth',6378,23.4],['moon','The Moon',1737.4,6.7],['mars','Mars',3396,25.2],['jupiter','Jupiter',71492,3.1],['saturn','Saturn',60268,26.7],['uranus','Uranus',25559,97.8],['neptune','Neptune',24764,28.3],['pluto','Pluto',1188.3,119.5]];
{const D=Math.PI/180,mul=(A,B)=>A.map(r=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j])),ap=(A,v)=>A.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2]),I=[[1,0,0],[0,1,0],[0,0,1]],
 rx=a=>{const c=Math.cos(a),s=Math.sin(a);return[[1,0,0],[0,c,-s],[0,s,c]]},ry=a=>{const c=Math.cos(a),s=Math.sin(a);return[[c,0,s],[0,1,0],[-s,0,c]]},rz=a=>{const c=Math.cos(a),s=Math.sin(a);return[[c,-s,0],[s,c,0],[0,0,1]]},
 cam=st=>{const cy=Math.cos(st.yaw),sy=Math.sin(st.yaw),cp=Math.cos(st.pitch),sp=Math.sin(st.pitch);return[[cy,0,sy],[sp*sy,cp,-sp*cy],[-cp*sy,sp,cp*cy]]},
 now2000=()=>Date.now()/864e5+2440587.5-2451545;
 for(const[k,S]of Object.entries(SMAP)){if(S.line)continue;S.B=[{id:S.P[0],n:S.P[1],r:S.P[2],k:S.k,spin:S.P[3]},...S.M.map((m,i)=>({id:m[0],n:m[1],r:m[2],a:m[3],e:m[4],P:m[6],k:m[7],sp:m.sp,
   /* the direction each path leans, and where a moon starts, are chosen here. Its pace, size, shape and amount of lean are real. */
   F:m.L!==undefined?mul(ry(m.O*D),mul(rx(m[5]*D),ry((m.w-m.O)*D))):mul(m[8]==='ecl'?I:rz(-S.tilt*D),mul(ry((k==='saturn'&&i===6?90:i*70)*D),rx(m[5]*D))),M0:m.L!==undefined?m.L-m.w:(i*137+40)%360,tl:m.tl}))];S.B[0].tl=S.tilt;S.rmin=Math.min(...S.B.map(b=>b.r))}
 const kep=(b,day)=>{const M=(b.M0/360+day/b.P)%1*2*Math.PI;let E=M;for(let i=0;i<8;i++)E-=(E-b.e*Math.sin(E)-M)/(1-b.e*Math.cos(E));return E},at=(b,E)=>ap(b.F,[b.a*(Math.cos(E)-b.e),0,-b.a*Math.sqrt(1-b.e*b.e)*Math.sin(E)]),
 dayOf=S=>S.real?now2000()+SYS.day:SYS.day;
 const lineBodies=()=>{const S=SMAP.line,B=LINE.filter(b=>SYS.sel.includes(b[0]));S.B=B.map(b=>S.all?.[b[0]]||{id:b[0],n:b[1],r:b[2],tl:b[3],k:1,x:null});S.all=Object.assign(S.all||{},Object.fromEntries(S.B.map(b=>[b.id,b])));const w=b=>b.r*(b.id==='saturn'?2.25:1),big=Math.max(...S.B.map(b=>b.r)),g=big*.16;let x=0;for(const b of S.B){x+=w(b);b.tx=x;x+=w(b)+g}x-=g;for(const b of S.B){b.tx-=x/2;b.x??=b.tx}S.Rt=x/2;S.top=big;S.rmin=Math.min(...S.B.map(b=>b.r));return S};lineBodies();
 const K=b=>{let e=Math.min(1,(performance.now()-SYS.t)/800);e=e*e*(3-2*e);return Math.pow(b.k,SYS.big?e:1-e)};
 const pos=(S,i,day)=>{if(i<0)return[0,0,0];const b=S.B[i];if(!b)return[0,0,0];if(S.line)return[b.x,0,0];if(!i)return S.wob?at(S.B[1],kep(S.B[1],day)).map(v=>-v*S.wob/S.B[1].a):[0,0,0];return at(b,kep(b,day))};
 /* locked view: the camera turns about the moon's own orbit at the moon's pace, so both worlds hold still and the stars drift.
    Letting go eases the turn away the short way round. */
 const ang=(b,day)=>{const p=at(b,kep(b,day)),q=[0,1,2].map(j=>b.F[0][j]*p[0]+b.F[1][j]*p[1]+b.F[2][j]*p[2]);return Math.atan2(-q[2],q[0])},wrap=a=>a-2*Math.PI*Math.round(a/2/Math.PI);
 function held(S,st,day){let C=cam(st);if(!st.lk||!st.lk.length)return C;const now=performance.now(),k=Math.exp(-Math.min(60,now-(st.lt||now))/260);st.lt=now;st.lk=st.lk.filter(l=>l.on||Math.abs(l.a)>.0008);
  for(const l of st.lk){const b=S.B[l.i],F=b.F;if(l.on)l.a=wrap(ang(b,day)-l.t0);else l.a*=k;C=mul(C,mul(F,mul(ry(-l.a),[0,1,2].map(i=>F.map(r=>r[i])))))}return C}
 SYS.lock=(id,st,i)=>{const S=SMAP[GLOBES[id].sys];st.lk=(st.lk||[]).map(l=>({...l,on:0}));st.lt=performance.now();if(i>0)st.lk.push({i,on:1,a:0,t0:ang(S.B[i],dayOf(S))})};
 SYS.around=(id,i)=>{const S=SMAP[GLOBES[id].sys],b=S.B[i];return .86*S.R/(b.a*(1+b.e))};
 SYS.hold=(id,m,f,lock)=>{const B=SMAP[GLOBES[id].sys].B,p=B[0].n,n=B[m].n,o=x=>x.replace('The','the');return lock?`<b>Locked.</b> ${n} and ${o(p)} hold still, and the stars drift by instead.`:f?`<b>Fixed on ${o(n)}.</b> You ride along with it, and ${o(p)} swings past.`:`<b>Fixed on ${o(p)}.</b> ${n} goes around it on the gold path.`};
 SYS.pos=(id,i)=>pos(SMAP[GLOBES[id].sys],i,dayOf(SMAP[GLOBES[id].sys]));
 const unit=(S,W,H)=>S.line?Math.min(W*.47/(S.R0||S.Rt),H*.40/S.top):Math.min(W,H)/2*.94/S.R;
 SYS.zoomTo=(id,i,W,H)=>{const S=SMAP[GLOBES[id].sys],b=S.B[i];return Math.min(W,H)*(b.id==='saturn'?.17:.30)/(b.r*(SYS.big?b.k:1)*unit(S,W,H))};
 SYS.top=id=>{const S=SMAP[GLOBES[id].sys];return S.line?Math.max(6,1.5*(S.Rt||S.R)/S.rmin):1.7*S.R/S.rmin};
 const thumbs={},sc=document.createElement('canvas');
 const thumb=id=>{let t=thumbs[id];if(!t){t=thumbs[id]=new Image();t.onload=()=>SYS.poke?.();t.src=`cut/m-${id}.webp`}return t.complete&&t.naturalWidth?t:null};
 SYS.load=async id=>{Globe.skyLoad();const S=SMAP[GLOBES[id].sys],ids=S.line?LINE.map(b=>b[0]):S.B.map(b=>b.id);await Promise.all(ids.filter(Boolean).map(async i=>{const t=thumbs[i]||=new Image();if(!t.src)t.src=`cut/m-${i}.webp`;try{await Promise.all([t.decode(),Globe.small(i)])}catch(e){}}))};
 const asked={};
 const sprites={},FLAT=[-.5,.46,.733];let left=0,late=false;
 function paintBody(c,b,x,y,r,m,d,W,H,t,l){const id=b.id,ext=id==='saturn'?2.45:id==='sun3'?1.6:1.05;if(x+r*ext<0||y+r*ext<0||x-r*ext>W||y-r*ext>H)return;
  if(r<1.4*d){c.fillStyle={sun3:'#ffd98a',earth:'#8fc4ff',mars:'#ff9c6b',neptune:'#7fa8ff',uranus:'#aee9f2'}[id]||'#e6e2d8';c.beginPath();c.arc(x,y,Math.max(r,1.2*d),0,7);c.fill();return}
  if(!id){const g=c.createRadialGradient(x+l[0]*r*.75,y-l[1]*r*.75,0,x+l[0]*r*.35,y-l[1]*r*.35,r*(1.75-.35*Math.abs(l[2])));const f=l[2]<0?1+l[2]*.7:1,G=v=>`rgb(${v.map(q=>Math.round(q*f))})`;g.addColorStop(0,G([172,168,162]));g.addColorStop(.55,G([116,113,107]));g.addColorStop(1,'#25231f');c.fillStyle=g;c.beginPath();c.ellipse(x,y,r*1.04,r*.86,-.4,0,7);c.fill();return}
  if(r>22*d||id==='saturn'&&r>5*d){if(Globe.has(id)){let R=r,k=1;const side=Math.min(2048,Math.ceil(2*r*ext));k=side/(2*r*ext);if(sc.width!==side||sc.height!==side)sc.width=sc.height=side;const z=r*k/Globe.size(id,side,side)*(id==='sun3'?1.36:1);if(Globe.draw(id,{yaw:0,pitch:0,zoom:z,m,l,hard:l!==FLAT,t:30+t},sc)){c.drawImage(sc,x-side/2/k,y-side/2/k,side/k,side/k);return}}
   else if(!asked[id]){asked[id]=1;Globe.load(id).then(()=>{asked[id]=0;SYS.poke?.()},()=>{})}}
  /* small on screen: still a live globe, kept as a sprite and redrawn only when it has visibly turned. A few per frame, so a crowded map stays smooth. */
  if(id!=='sun3'&&Globe.hasSmall(id)){const T=[12,18,26,38,56,84,130].find(v=>v>=r*1.25)||Math.ceil(r*1.25),p=sprites[id]||={};let e=9;if(p.m&&p.T===T){e=0;for(let i=0;i<3;i++){e=Math.max(e,Math.abs(p.l[i]-l[i]));for(let j=0;j<3;j++)e=Math.max(e,Math.abs(p.m[i][j]-m[i][j]))}}
   if(e*r>.5*d){if(left>0){left--;const side=Math.ceil(2*T*ext)+2;p.c||=document.createElement('canvas');if(p.c.width!==side)p.c.width=p.c.height=side;if(Globe.draw(id,{yaw:0,pitch:0,zoom:T/Globe.size(id,side,side),m,l,hard:l!==FLAT,small:1},p.c)){p.m=m.map(v=>[...v]);p.l=[...l];p.T=T}}else late=true}
   if(p.m){const k=r/p.T,w=p.c.width*k;c.drawImage(p.c,x-w/2,y-w/2,w,w);return}}
  const im=thumb(id);if(!im){c.fillStyle='#99a';c.beginPath();c.arc(x,y,r,0,7);c.fill();return}
  const s=id==='saturn'?r/131:id==='sun3'?r/(im.width*.36):r/(im.width*.472);const put=()=>c.drawImage(im,x-im.width*s/2,y-im.height*s/2,im.width*s,im.height*s);if(id!=='sun3')return put();
  /* the Sun's glow is added to the sky; its disk covers it */
  c.save();c.globalCompositeOperation='lighter';put();c.globalCompositeOperation='source-over';c.beginPath();c.arc(x,y,r,0,7);c.clip();put();c.restore()}
 const mi=km=>km*.621371,big=n=>n>=1e9?`${+(n/1e9).toPrecision(3)} billion`:n>=1e6?`${+(n/1e6).toPrecision(3)} million`:(n>=1e4?Math.round(n/100)*100:n>=1e3?Math.round(n/10)*10:Math.round(n)).toLocaleString('en-US');
 SYS.draw=(id,st,out)=>{const S=SMAP[GLOBES[id].sys],c=out.getContext('2d'),W=out.width,H=out.height,d=W/Math.max(1,out.clientWidth||W),day=dayOf(S),C=held(S,st,day),f=st.focus??-1;
  if(S.line){S.R0=S.R0?S.R0+(S.Rt-S.R0)*.16:S.Rt;for(const b of S.B)b.x+=(b.tx-b.x)*.16}
  const L=S.line?I:C,px=unit(S,W,H)*st.zoom,F=pos(S,f,day),o=F.map((v,i)=>v+(st.c?.[i]||0)),pr=p=>{const q=ap(L,[p[0]-o[0],p[1]-o[1],p[2]-o[2]]);return[W/2+q[0]*px,H/2-q[1]*px,q[2]]};st.px=px;st.M=L;
  c.globalCompositeOperation='source-over';c.globalAlpha=1;Globe.sky(out,C,.85,S.real?'':id);
  const B=S.B.map((b,i)=>{const p=pos(S,i,day),q=pr(p);return{b,i,p,x:q[0],y:q[1],z:q[2],r:b.r*(S.line?1:K(b))*px}}),P=B[0];
  /* paths: brighter behind the traveler, and drawn in two layers so the planet can cover the far side */
  const paths=front=>{if(S.line)return;for(const q of B){if(!q.i)continue;const b=q.b,E=kep(b,day),on=(f===q.i||st.mo===q.i);let last=null;const col=on?'255,213,138':'150,178,235';c.lineWidth=(on?1.8:1.2)*d;
    for(let k=-100;k<=100;k++){const u=k/100,p=pr(at(b,E+Math.PI*Math.sign(u)*Math.abs(u)**3));if(last&&(p[2]+last[2]>2*P.z)===front&&!(Math.max(p[0],last[0])<0||Math.min(p[0],last[0])>W||Math.max(p[1],last[1])<0||Math.min(p[1],last[1])>H)){const back=b.P>0?u<=0:u>=0;c.strokeStyle=`rgba(${col},${back?.42+.5*(1-Math.abs(u))**2:.36})`;c.beginPath();c.moveTo(last[0],last[1]);c.lineTo(p[0],p[1]);c.stroke()}last=p}}};
  const orient=q=>{const b=q.b;if(S.line||!q.i||S.real){const sp=(S.line?SYS.day*20:day)/(S.line?1:(b.sp||b.spin||1)),slow=S.line?0:(SYS.day/Math.max(.001,S.rate))*.35*Math.sign(b.sp||b.spin||1);return mul(C,mul(rz(-(b.tl||0)*D),ry(slow-(GLOBES[b.id]?.lon||0)*D)))}
    if(!b.id)return C;const w=q.p.map((v,i)=>P.p[i]-v),h=Math.hypot(...w),z=w.map(v=>v/h);let y=ap(b.F,[0,1,0]);const x=[y[1]*z[2]-y[2]*z[1],y[2]*z[0]-y[0]*z[2],y[0]*z[1]-y[1]*z[0]],g=Math.hypot(...x),X=x.map(v=>v/g);y=[z[1]*X[2]-z[2]*X[1],z[2]*X[0]-z[0]*X[2],z[0]*X[1]-z[1]*X[0]];return mul(C,[0,1,2].map(i=>[X[i],y[i],z[i]]))};
  /* sunlight. Among the planets it comes from the Sun in the middle; around one planet it comes from far off to the side, and creeps around once a year. */
  const far0=(()=>{const a=(S.lon??-20)*-D,t=-a-.6+(day/({earth:365.25,mars:687,jupiter:4333,saturn:10759,uranus:30687,neptune:60190,pluto:90560}[S.P?.[0]]||1e9))*2*Math.PI,v=[Math.sin(t),.10,Math.cos(t)],h=Math.hypot(...v);return v.map(q=>q/h)})(),
   light=q=>{if(S.line||S.real&&!q.i)return FLAT;const v=S.real?q.p.map(p=>-p):far0,h=Math.hypot(...v)||1;return ap(C,v.map(p=>p/h))};left=6;late=false;
  const paint=q=>paintBody(c,q.b,q.x,q.y,q.r,orient(q),d,W,H,SYS.day/S.rate*6,light(q));
  const far=B.slice(1).sort((a,b)=>a.z-b.z);paths(false);far.filter(q=>q.z<P.z).forEach(paint);paint(P);paths(true);far.filter(q=>q.z>=P.z).forEach(paint);
  if(S.wob){const q=pr([0,0,0]);if(P.r>14*d){c.strokeStyle='rgba(255,213,138,.8)';c.lineWidth=1.2*d;c.beginPath();c.moveTo(q[0]-5*d,q[1]);c.lineTo(q[0]+5*d,q[1]);c.moveTo(q[0],q[1]-5*d);c.lineTo(q[0],q[1]+5*d);c.stroke()}}
  /* names, nudged apart */
  const box=[];SYS.spots=[];c.textAlign='left';c.textBaseline='alphabetic';c.lineJoin='round';
  for(const q of[...B].sort((a,b)=>(b.i===f)-(a.i===f)||b.r-a.r)){if(q.x<-20*d||q.x>W+20*d||q.y<-20*d||q.y>H+20*d)continue;SYS.spots.push([q.i,q.x/d,q.y/d,q.r/d]);if(q.r>.42*Math.min(W,H))continue;const on=q.i===f,fs=(on?15:14)*d;c.font=`${on?600:500} ${fs}px Jost,system-ui,sans-serif`;const n=q.b.n,w=c.measureText(n).width,X=Math.max(4*d,Math.min(W-w-4*d,q.x-w/2)),rr=q.r*(q.b.id==='saturn'?1.15:1),hit=Y=>box.some(r=>r[0]<X+w+4*d&&X-4*d<r[0]+r[2]&&r[1]<Y+3*d&&Y-fs<r[1]+r[3]);
    const Y=[rr+17*d,-rr-7*d,rr+33*d,-rr-23*d].map(v=>q.y+v).find(v=>v>fs&&v<H-6*d&&!hit(v));if(Y===undefined)continue;c.lineWidth=3.5*d;c.strokeStyle='rgba(4,5,12,.85)';c.strokeText(n,X,Y);c.fillStyle=on?'#ffd58a':'#e8ecf7';c.fillText(n,X,Y);box.push([X,Y-fs,w,fs*1.25])}
  /* ruler, and the date when it is a real one */
  const pm=px/.621371;let bar=1;for(const e of[1,10,100,1e3,1e4,1e5,1e6,1e7,1e8,1e9])for(const v of[1,2,5])if(v*e*pm<W*.33)bar=v*e;const x=14*d,y=H-14*d;c.strokeStyle=c.fillStyle='rgba(225,232,250,.9)';c.lineWidth=1.5*d;c.beginPath();c.moveTo(x,y-4*d);c.lineTo(x,y);c.lineTo(x+bar*pm,y);c.lineTo(x+bar*pm,y-4*d);c.stroke();c.font=`500 ${13*d}px Jost,system-ui,sans-serif`;c.fillText(big(bar)+(bar===1?' mile':' miles'),x,y-9*d);
  if(S.real){const s=new Date(Date.now()+SYS.day*864e5).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});c.fillText(s,W-c.measureText(s).width-14*d,y)}
  return late||performance.now()-SYS.t<850||(st.lk||[]).some(l=>!l.on)||S.line&&(Math.abs(S.R0-S.Rt)>S.Rt*.002||S.B.some(b=>Math.abs(b.x-b.tx)>S.Rt*.002))};
 SYS.pick=(x,y)=>{let k=null,b=30;for(const s of SYS.spots){const g=Math.max(0,Math.hypot(s[1]-x,s[2]-y)-s[3]);if(g<b||g===b&&k!==null&&s[3]<SYS.spots.find(q=>q[0]===k)[3]){b=g;k=s[0]}}return k};
 const span=P=>P<1?`${+(P*24).toPrecision(3)} hours`:P<700?`${+P.toPrecision(3)} days`:`${+(P/365.25).toPrecision(3)} years`,gap=t=>{const h=t*24;return h<1?`${Math.round(h*60)} minutes`:h<24?`${+h.toPrecision(2)} hour${h===1?'':'s'}`:`${+t.toPrecision(2)} day${t===1?'':'s'}`};
 SYS.rates=id=>[0,.1,.35,1].map(m=>m*SMAP[GLOBES[id].sys].rate);SYS.rate=id=>SYS.rates(id)[SYS.run];
 SYS.time=id=>SYS.run?`1 second = ${gap(SYS.rate(id))}`:'Paused';
 SYS.say=(id,f)=>{const S=SMAP[GLOBES[id].sys],b=S.B[f];
  if(S.line){const B=[...S.B].sort((a,b)=>b.r-a.r);if(b&&f>=0&&B.length>1&&b!==B[0])return`<b>${b.n}</b> is ${big(mi(2*b.r))} miles across. ${+(B[0].r/b.r).toPrecision(3)} of them would fit side by side across ${B[0].n.replace('The','the')}.`;const r=B.slice(1,4).map((x,i)=>`${+(B[0].r/x.r).toPrecision(3)} times ${i?'':'as wide as '}${x.n.replace('The','the')}`);return`<b>${B[0].n}</b> is ${big(mi(2*B[0].r))} miles across.${r.length?` It is ${r.length>1?r.slice(0,-1).join(', ')+' and '+r.at(-1):r[0]}.`:' Add another to compare.'}`}
  if(f===-2)return S.view[2];if(!b||f<0)return`${S.c} ${SYS.big?`Worlds are drawn too big here so you can see them. Tap <b>True size</b> for the real thing.`:'This is the true scale. Tap a name to fly there.'}`;
  const w=`<b>${b.n}</b> is ${big(mi(2*b.r))} miles across`;if(!f)return`${w}.${S.real?'':` It turns once in ${span(Math.abs(b.spin))}.`}`;
  return`${w}, on average ${big(mi(b.a))} miles from ${S.B[0].n.replace('The','the')}. One lap takes ${span(b.P)}.${b.id?'':' No good map of it exists, so it is drawn plain.'}`};
 SYS.lineUp=lineBodies;
 const by=['Orbits and sizes: NASA/JPL Solar System Dynamics','','https://ssd.jpl.nasa.gov/sats/elem/'];
 for(const[k,S]of Object.entries(SMAP))GLOBES['s-'+k]={n:S.n,sys:k,lon:k==='line'?0:S.lon??-20,lat:S.lat,tag:'Map',c:S.c,by:k==='solar'?['Positions: NASA/JPL approximate planet positions','','https://ssd.jpl.nasa.gov/planets/approx_pos.html']:k==='line'?['Sizes: NASA/JPL planet and moon physical parameters','','https://ssd.jpl.nasa.gov/planets/phys_par.html']:by}}
const SYSROW=['s-solar','s-line','s-earth','s-mars','s-jupiter','s-saturn','s-uranus','s-neptune','s-pluto'],
SYSAT={sun:'s-solar',earth:'s-earth',moon:'s-earth',mars:'s-mars',marsmoons:'s-mars',jupiter:'s-jupiter',jupitermoons:'s-jupiter',saturn:'s-saturn',saturnmoons:'s-saturn',uranus:'s-uranus',uranusmoons:'s-uranus',neptune:'s-neptune',neptunemoons:'s-neptune',pluto:'s-pluto',plutomoons:'s-pluto',mercury:'s-line',venus:'s-line'};
