/* Atoms as clouds of dots. Each dot is a spot where an electron is likely to turn up, drawn at random from the Slater-type clouds of
   Clementi and Raimondi, J. Chem. Phys. 38, 2686 (1963). Their effective nuclear charges for 1s, 2s and 2p: */
const ZEFF=[[1],[1.688],[2.691,1.279],[3.685,1.912],[4.68,2.576,2.421],[5.673,3.217,3.136],[6.665,3.847,3.834],[7.658,4.492,4.453],[8.65,5.128,5.1],[9.642,5.758,5.758]],NEUT=[0,2,4,5,6,6,7,8,10,10],
ATOMN=['Hydrogen','Helium','Lithium','Beryllium','Boron','Carbon','Nitrogen','Oxygen','Fluorine','Neon'],
ACOL=['#ffb347','#5fd0ff','#b68cff','#ff8fc0','#8fe3a8'];
const ATOM={off:new Set(),same:false,made:{},dot:{}};
const atomPop=z=>{const p=Math.max(0,z-4),l=[0,0,0];for(let i=0;i<p;i++)l[i%3]++;return[Math.min(2,z),Math.max(0,Math.min(2,z-2)),...l]};
/* radius in Bohr radii. The chance of finding the electron at r goes as r^2n times exp(-2 zeta r), which is a sum of 2n+1 exponentials */
function atomSpot(z,k){const q=ZEFF[z-1],n=k?2:1,s=2*q[Math.min(k,2)]/n;let r=0;for(let i=0;i<2*n+1;i++)r-=Math.log(1-Math.random());r/=s;
  let c=2*Math.random()-1;if(k>1)c=Math.cbrt(c);const a=Math.random()*2*Math.PI,h=Math.sqrt(1-c*c)*r,u=[h*Math.cos(a),h*Math.sin(a)],w=c*r;return k===2?[w,u[0],u[1]]:k===3?[u[0],w,u[1]]:k===4?[u[0],u[1],w]:[h*Math.cos(a),w,h*Math.sin(a)]}
const atomR=z=>{const q=ZEFF[z-1];return z<3?7.3/2/q[0]:10.2/Math.min(q[1],q[2]||99)};
function atomMake(z){if(ATOM.made[z])return ATOM.made[z];const e=atomPop(z),per=Math.max(250,900/z),D=[];e.forEach((n,k)=>{for(let i=0;i<Math.round(n*per);i++)D.push({k,p:atomSpot(z,k),f:Math.random(),c:0})});
  const N=z+NEUT[z-1],B=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,a=i*2.39996,h=Math.sqrt(1-y*y),r=N<2?0:N<3?.95:Math.cbrt(N)*.8*(i%3?1:.62);B.push({p:[h*Math.cos(a)*r,y*r,h*Math.sin(a)*r],q:0})}
  for(let t=0;t<200;t++)for(let i=0;i<N;i++){for(let j=0;j<i;j++){const a=B[i].p,b=B[j].p,d=a.map((v,q)=>v-b[q]),l=Math.hypot(...d)||.01;if(l<1.75)d.forEach((v,q)=>{a[q]+=v/l*(1.75-l)/2;b[q]-=v/l*(1.75-l)/2})}B[i].p=B[i].p.map(v=>v*.985)}
  B.map((b,i)=>[i*.7549%1,b]).sort((a,b)=>a[0]-b[0]).forEach(([,b],i)=>b.q=i<z?1:0);return ATOM.made[z]={D,B,N}}
function atomSprite(col){if(ATOM.dot[col])return ATOM.dot[col];const c=ATOM.dot[col]=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.35,col);g.addColorStop(.72,col);g.addColorStop(.8,'rgba(5,6,13,.75)');g.addColorStop(1,'rgba(5,6,13,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return c}
function atomDraw(z,st,out){const c=out.getContext('2d'),W=out.width,H=out.height,d=W/Math.max(1,out.clientWidth||W),{D,B,N}=atomMake(z),fit=atomR(ATOM.same?3:z),s=Math.min(W,H*1.12)/2*.96/fit*st.zoom,t=(st.t||0)/70,
  cy=Math.cos(st.yaw),sy=Math.sin(st.yaw),cp=Math.cos(st.pitch),sp=Math.sin(st.pitch),rot=([x,y,z])=>[cy*x+sy*z,sp*sy*x+cp*y-sp*cy*z,-cp*sy*x+sp*y+cp*cy*z],E=4*fit;
  const oc=rot(st.c||[0,0,0]),cx=W/2-oc[0]*s,cY=H/2+oc[1]*s;st.px=s;st.M=[[cy,0,sy],[sp*sy,cp,-sp*cy],[-cp*sy,sp,cp*cy]];c.globalCompositeOperation='source-over';c.fillStyle='#05060d';c.fillRect(0,0,W,H);const all=[];
  for(const o of D){if(ATOM.off.has(Math.min(o.k,2)))continue;const a=t+o.f,n=Math.floor(a);if(n!==o.c){o.c=n;if(n)o.p=atomSpot(z,o.k)}const q=rot(o.p),l=E/(E-q[2]);if(l<0||l>6)continue;all.push([cx+q[0]*s*l,cY-q[1]*s*l,l,o.k,Math.min(1,Math.sin((a-n)*Math.PI)*2.4)])}
  all.sort((a,b)=>a[2]-b[2]);
  const sz=(ATOM.same&&z>3?1.5:z>4?2.6:3.1)*d*Math.pow(st.zoom,.3),put=L=>{for(const[x,y,l,k,a]of L){const r=sz*l*(k?1:.8);if(x<-r||y<-r||x>W+r||y>H+r)continue;c.globalAlpha=a*Math.max(.22,Math.min(1,.8*l*l*l));c.drawImage(atomSprite(ACOL[k]),x-r,y-r,2*r,2*r)}c.globalAlpha=1};
  put(all);
  const nr=Math.max(1.5*d,Math.min(.055*Math.min(W,H)/2*Math.sqrt(st.zoom),.55/ZEFF[z-1][0]*s))/(N<2?1.3:Math.cbrt(N)*.95+.2);
  for(const b of B.map(b=>[rot(b.p),b.q]).sort((a,b)=>a[0][2]-b[0][2])){const x=cx+b[0][0]*nr,y=cY-b[0][1]*nr,g=c.createRadialGradient(x-nr*.35,y-nr*.4,0,x,y,nr);g.addColorStop(0,b[1]?'#ffd9c9':'#e6ecf5');g.addColorStop(.35,b[1]?'#ff6b45':'#8d9db8');g.addColorStop(1,b[1]?'#a32a14':'#414e66');c.fillStyle=g;c.beginPath();c.arc(x,y,nr,0,7);c.fill()}
  /* ruler: 1 Bohr radius is 52.918 picometers */
  const pm=s/52.918,L=[2,5,10,20,50,100,200].filter(v=>v*pm<W*.34).pop()||2,x=14*d,y=H-16*d;c.strokeStyle=c.fillStyle='rgba(225,232,250,.85)';c.lineWidth=1.5*d;c.beginPath();c.moveTo(x,y-4*d);c.lineTo(x,y);c.lineTo(x+L*pm,y);c.lineTo(x+L*pm,y-4*d);c.stroke();c.font=`500 ${13*d}px Jost,system-ui,sans-serif`;c.fillText(L+' trillionths of a meter',x,y-9*d);return false}
const atomSay=z=>{const n=NEUT[z-1],w=(a,b)=>`${a} ${b}${a===1?'':'s'}`;return`${w(z,'electron')} around ${w(z,'proton')}${n?` and ${w(n,'neutron')}`:' and no neutrons'}, the most common kind. The dots are not electrons. Each marks a spot where one is likely to turn up. ${z===3?'The far-out one is loosely held, and easily lost. ':''}${[5,6,8,9].includes(z)?'The lobes could point any way. ':''}${[7,10].includes(z)?'The three pairs of lobes add up to a perfect ball. ':''}The nucleus is drawn far too large, or you would never see it.`};
const atomShort=z=>`${ATOMN[z-1]}: ${z} electron${z>1?'s':''}, ${z} proton${z>1?'s':''}, ${NEUT[z-1]||'no'} neutrons. Dots mark where an electron is likely to be. ${z>2?`Zoom in for the inner pair${z>4?', or turn a layer off':''}. `:''}Nucleus drawn far too large. ${z>1?"Compare shows every atom at one scale.":""}`;
const atomChips=z=>atomPop(z).slice(0,2).concat(Math.max(0,z-4)).map((n,k)=>n?`<button data-k="${k}" aria-pressed="${!ATOM.off.has(k)}" style="--c:${ACOL[k]}"><i></i>${['1s','2s','2p'][k]} &middot; ${n}</button>`:'').join('')+`<button data-k="same" aria-pressed="${ATOM.same}" style="--c:#dfe6f5"><i></i>Compare</button>`;
for(let z=1;z<11;z++){GLOBES['a'+z]={n:ATOMN[z-1],atom:z,lon:z===5?-35:-25,lat:18,tag:'Simulation',c:atomShort(z),by:['Electron clouds from Clementi and Raimondi, 1963','','https://doi.org/10.1063/1.1733573']};
  SIMS['el-'+z]=[{h:'Inside the atom',one:'a'+z,hint:'Drag to spin. Tap for full screen.',note:atomSay(z)}]}
