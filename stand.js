/* Stand there: the sky from one spot on the ground. Everything in the sky is worked out at its true size and place. The ground is made up.
   Two kinds of scene: on a moon, facing its planet; and on Stone Mountain, Georgia, with our Moon pulled in over Miami.
   Lengths are in kilometers. Orbits and sizes: JPL, the same numbers the space maps use. */
const STAND={over:0,x:{}},MILE=.621371,
STANDS=[
 {id:'st-moon',m:'moon',p:'earth',s:'earth',i:1,g:[.52,.51,.49],T:.27,ti:23,fov:28,t:.275},
 {id:'st-phobos',m:'phobos',p:'mars',s:'mars',i:1,g:[.42,.37,.33],T:.18,fov:84,t:.275},
 {id:'st-deimos',m:'deimos',p:'mars',s:'mars',i:2,g:[.50,.44,.38],T:.18,fov:62,t:.275},
 {id:'st-io',m:'io',p:'jupiter',s:'jupiter',i:1,g:[.86,.72,.44],T:.05,fov:62,t:.275,ice:1},
 {id:'st-europa',m:'europa',p:'jupiter',s:'jupiter',i:2,g:[.80,.80,.80],T:.05,fov:54,t:.275,ice:1},
 {id:'st-ganymede',m:'ganymede',p:'jupiter',s:'jupiter',i:3,g:[.52,.50,.47],T:.05,fov:44,t:.275},
 {id:'st-callisto',m:'callisto',p:'jupiter',s:'jupiter',i:4,g:[.36,.34,.32],T:.05,fov:34,t:.275},
 {id:'st-mimas',m:'mimas',p:'saturn',s:'saturn',i:1,g:[.72,.72,.73],T:.03,ring:1,fov:88,t:.275},
 {id:'st-enceladus',m:'enceladus',p:'saturn',s:'saturn',i:2,g:[.90,.92,.95],T:.03,ring:1,fov:84,t:.275,ice:1},
 {id:'st-iapetus',m:'iapetus',p:'saturn',s:'saturn',i:7,g:[.40,.36,.31],T:.03,ring:2,ti:15.5,fov:22,t:.275},
 {id:'st-miranda',m:'miranda',p:'uranus',s:'uranus',i:1,g:[.55,.55,.56],T:.014,fov:62,t:.275},
 {id:'st-triton',m:'triton',p:'neptune',s:'neptune',i:2,g:[.74,.66,.62],T:.009,ti:23,fov:48,t:.275},
 {id:'st-charon',m:'charon',p:'pluto',s:'pluto',i:1,g:[.48,.46,.45],T:.007,fov:48,t:.275}];
const StandGL=(()=>{
 const D=Math.PI/180,dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const h=Math.hypot(...a);return a.map(v=>v/h)},add=(a,b,k=1)=>a.map((v,i)=>v+k*b[i]),
 mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
 /* one shader draws sky, world and ground. The view is stereographic, which keeps round things round even in a very wide view. */
 const FS=`#version 300 es
precision highp float;uniform sampler2D T,K,G;uniform mat3 V,B,Q;uniform vec2 S;uniform vec3 C,s,up,gc,E,ns;uniform float k,mode,ring,sr,er,seed,ice,ecl;out vec4 o;
float H2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031+seed*.013);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H2(i),H2(i+vec2(1,0)),f.x),mix(H2(i+vec2(0,1)),H2(i+vec2(1,1)),f.x),f.y);}
float F(vec2 p){return .5*N(p)+.27*N(p*2.1+7.)+.15*N(p*4.3+3.)+.08*N(p*8.7+1.);}
float bowls(vec2 p){float h=0.;for(int l=0;l<3;l++){float z=l==0?.16:l==1?.5:1.5;vec2 q=p*z,i=floor(q);for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 c=i+vec2(a,b);float r=H2(c+17.);if(r<.45)continue;vec2 e=q-c-vec2(H2(c+3.),H2(c+9.));float R=.12+.33*r*r,x=length(e)/R;h+=(x<1.?(x*x-1.)*.42+.16:.16*exp(-(x-1.)*(x-1.)*9.))*R/z*step(x,2.2);}}return h;}
float hgt(vec2 p){return ice>.5?F(p*.35)*1.5+.35*abs(N(vec2(p.x*.7+p.y*.4,p.y*.18))-.5):F(p*.45)*.8+bowls(p)*.75;}
vec4 rg(float d){if(d<1.236||d>2.327)return vec4(0);return texture(G,vec2((d-1.236)/1.091,.5));}
vec3 sun(float a){return vec3(1.,.97,.9)*(1.-smoothstep(sr*.9,sr*1.1+.0006,a))*2.+vec3(1.,.93,.8)*(.55*exp(-a*26.)+.16*exp(-a*5.));}
void main(){vec2 p=(gl_FragCoord.xy-S*.5)/(min(S.x,S.y)*.5)*k;float rr=dot(p,p);vec3 d=normalize(V*vec3(2.*p,1.-rr));float px=2.6*k/min(S.x,S.y)*2./(1.+rr);
 float al=dot(d,up),cd=length(C),b=dot(C,d),ang=acos(clamp(b/cd,-1.,1.)),ar=asin(min(1.,1./cd));vec3 c=vec3(0);float sa=dot(s,up),as=acos(clamp(dot(d,s),-1.,1.));
 vec3 g=d*Q;vec2 u=vec2(.5-atan(g.y,g.x)/6.2831853,.5-asin(clamp(g.z,-1.,1.))/3.1415927);
 float day=mode>.5?1.:0.;
 if(day<.5){vec3 m=textureLod(K,u,0.).rgb;c=vec3(.006,.008,.018)+(m*m*.55+m*.45)*.8;c+=sun(as)*ecl;}
 /* evening air, thicker toward the horizon */
 vec3 air=vec3(0);float T1=1.;if(day>.5){float h=max(al,0.);float w=pow(max(dot(normalize(d-up*al),normalize(s-up*sa)),0.),2.);vec3 z=mix(vec3(.15,.27,.52),vec3(.06,.12,.29),smoothstep(0.,.8,h)),hz=mix(vec3(.44,.42,.50),vec3(1.05,.58,.28),w);air=mix(z,hz,exp(-h*7.5));T1=exp(-.10/(h+.10));c=air;}
 /* the world in the sky */
 float cov=clamp((ar-ang)/px+.5,0.,1.);vec3 wc=vec3(0);float front=0.;
 if(cov>0.){float q=max(b*b-(cd*cd-1.),0.),t=b-sqrt(q);vec3 n=normalize(d*t-C),e=B*n;float lo=atan(e.x,e.z)/6.2831853+.5,la=.5-asin(clamp(e.y,-1.,1.))/3.1415927;float lod=log2(max(1.,px*t*2048./6.28/max(.18,-dot(n,d))));
  wc=textureLod(T,vec2(lo,la),lod).rgb;float li=dot(n,s),L=day>.5?smoothstep(-.015,.10,li)*(.55+.45*li):smoothstep(-.10,.75,li);
  if(ring>.5){vec3 A=B[0]*0.+vec3(B[0].y,B[1].y,B[2].y);float sl=dot(s,A),sn=dot(n,A);if(sl*sn<0.){vec3 f=n-s*(sn/sl);L*=1.-.65*rg(length(f)).a;}}
  /* Earth's own shadow on a close Moon */
  if(er>0.){vec3 r=C+n-E;float v=dot(r,s),h=length(r-s*v);if(v<0.)L*=smoothstep(er*.985,er*1.02,h);}
  wc=wc*(day>.5?mix(.012,1.45,L):mix(.018,1.18,L));front=t;}
 if(day>.5)c=mix(c,wc*mix(vec3(1.,.72,.5),vec3(1),T1)*T1+air*.62,cov);else c=mix(c,wc,cov);
 /* rings: a true plane for a tilted path, a thin line when we stand in the plane itself */
 if(ring>.5){vec3 A=vec3(B[0].y,B[1].y,B[2].y);float dn=dot(d,A);
  if(ring>1.5){float t=dot(C,A)/dn;if(t>0.){vec3 q=d*t-C;vec4 v=rg(length(q));float f=(cov<.5||t<front)?1.:1.-cov;float pl=dot(q,s),sh=pl<0.?smoothstep(.93,1.02,length(q-s*pl)):1.;c=mix(c,v.rgb*sh*.95,v.a*f);}}
  else{float w=1.-smoothstep(px*.5,px*1.5,abs(dn)),x=cd*tan(ang);if(ang<1.4&&x<2.27)c=mix(c,vec3(.78,.72,.60),w*.75*(x>1.236||cov>.5?1.:.25));}}
 /* the ground */
 vec3 f0=normalize(d-up*al);vec3 e1=normalize(cross(abs(up.z)<.9?vec3(0,0,1):vec3(1,0,0),up)),e2=cross(up,e1);vec2 az=vec2(dot(f0,e1),dot(f0,e2));
 float lit=smoothstep(-.02,.02,sa)*ecl;
 if(day<.5){float r1=.006+.052*pow(F(az*3.1+11.),1.6)+.006*F(az*23.),r2=-.028+.045*F(az*4.3+31.)+.010*F(az*31.);vec3 sl=normalize(s-up*sa+1e-4);float bk=.5+.5*dot(f0,-sl);
  float a1=clamp((r1-al)/px+.5,0.,1.);if(a1>0.){float sh=F(az*52.+vec2(al*90.));vec3 h=gc*(.030+lit*(.18+.75*bk)*(.45+.8*sh)*.62)+gc*ns*.10;c=mix(c,h,a1);}
  float a2=clamp((r2-al)/px+.5,0.,1.);if(a2>0.){float z=max(-al+r2+.012,.004);vec2 q=az*(1./z)*.55;float w=exp(-px/(z*z)*3.5),e=.03+px/(z*z)*.4;float h0=hgt(q),hx=hgt(q+vec2(e,0)),hy=hgt(q+vec2(0,e));vec3 n=normalize(vec3(-(hx-h0)/e*w,-(hy-h0)/e*w,1.));vec3 ls=vec3(dot(s,e1),dot(s,e2),max(sa,.16));float g1=max(dot(n,normalize(ls)),0.);
   vec3 h=gc*(.72+.4*F(q*2.3)*w+.24*(F(q*19.)-.5)*exp(-px/(z*z)*26.)+.08)*(.028+lit*g1*.95)+gc*ns*.15*(.5+n.z);h*=1.35;c=mix(c,h,a2);}}
 else{float dip=-.0127,r1=dip+.0035*F(az*9.)+.0012*F(az*60.),a1=clamp((r1-al)/px+.5,0.,1.);vec3 mu=mix(vec3(1.05,.85,.62),vec3(.55,.62,.85),.35);
  if(a1>0.){float z=max(dip-al+.004,.003);vec2 q=az/z;float tr=F(q*3.2),hz=exp(-z*13.);vec3 h=mix(vec3(.020,.034,.022),vec3(.055,.075,.04),tr)*(1.+.5*N(q*13.))*1.1;h=mix(h,vec3(.30,.32,.42),hz*.8);h+=ns*.02;c=mix(c,h,a1);}
  float r2=-.20-.10*(1.-pow(abs(dot(az,normalize(vec2(dot(ns,vec3(1)),1.)))),2.))*0.+.030*F(az*2.3+5.)+.006*F(az*17.),a2=clamp((r2-al)/px+.5,0.,1.);
  if(a2>0.){float z=max(-al-.05,.05);vec2 q=az/z*1.5;float w=exp(-px/(z*z)*12.),e=.04;float h0=F(q*1.2)+.35*F(q*5.),hx=F((q+vec2(e,0))*1.2)+.35*F((q+vec2(e,0))*5.),hy=F((q+vec2(0,e))*1.2)+.35*F((q+vec2(0,e))*5.);vec3 n=normalize(vec3(-(hx-h0)/e*.16*w,-(hy-h0)/e*.16*w,1.));float g1=max(dot(n,normalize(vec3(dot(s,e1),dot(s,e2),.35))),0.),st=smoothstep(.55,.75,F(vec2(q.x*.8+q.y*.3,q.y*.25)*2.));
   vec3 h=gc*mix(1.,.78,st*w)*(.86+.3*N(q*22.)*w)*(.22+.62*g1)*mu+ns*.05;h=mix(h,vec3(.05,.07,.035),smoothstep(.66,.72,F(q*.55+40.))*.8);c=mix(c,h,a2);}}
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;o=vec4(clamp(c,0.,1.),1);}`,
 /* real stars, in the same wide view, hidden by the world and the ground in the shader's place */
 PV=`#version 300 es
in vec3 p;in vec2 q;uniform mat3 V,A;uniform vec2 S;uniform vec3 C,up;uniform float k,d,b;out vec3 c;void main(){vec3 w=A*p,v=w*V;float cd=length(C),hid=dot(w,C)/cd>sqrt(max(0.,1.-1./(cd*cd)))||dot(w,up)<.035?1.:0.;
 float m=q.x*8.6-1.6,f=pow(10.,-.4*(m-3.2)),e=q.y*2.4-.4;gl_PointSize=d*(1.7+4.4*pow(min(f,40.)/40.,.42));c=mix(mix(vec3(.66,.79,1.),vec3(1.,.97,.93),smoothstep(-.2,.55,e)),vec3(1.,.72,.45),smoothstep(.55,1.75,e))*clamp(.13+.7*pow(f,.5),0.,1.3)*b;
 vec2 x=v.xy/(1.+v.z)/k*min(S.x,S.y)/S;gl_Position=hid>.5||v.z<-.8?vec4(3,3,0,1):vec4(x,0,1);}`,PF=`#version 300 es
precision highp float;in vec3 c;out vec4 o;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);o=vec4(c*exp(-r*5.)*1.15*step(r,1.),0);}`;
 /* scene on a moon. x points at the planet, z is the north of the path. Pick the spot where the planet's lower edge clears the horizon. */
 function moonScene(q,t){const S=SMAP[q.s],pl=S.B[0],b=S.B[q.i],R=pl.r,r=b.r,Dk=b.a;let lo=.02,hi=Math.PI/2;const alt=f=>{const P=[r*Math.cos(f),0,r*Math.sin(f)],v=add([Dk,0,0],P,-1),h=Math.hypot(...v);return[Math.asin(dot(v,[Math.cos(f),0,Math.sin(f)])/h),Math.asin(R/h),h]};
  for(let n=0;n<40;n++){const f=(lo+hi)/2,[a,w]=alt(f);if(a>w+5.5*D)lo=f;else hi=f}const f=lo,[a,w,h]=alt(f),up=[Math.cos(f),0,Math.sin(f)],P=up.map(v=>v*r),C=add([Dk,0,0],P,-1).map(v=>v/R);
  const th=(t-.5)*2*Math.PI,s=[Math.cos(th),Math.sin(th),0],ti=(q.ti||0)*D,n=nrm([Math.sin(ti)*Math.cos(.9-th),Math.sin(ti)*Math.sin(.9-th),Math.cos(ti)]),laps=Math.min(24,b.P/Math.abs(pl.spin)),spin=-(laps-1)*th;/* the planet turns under us */
  let e0=[-Math.cos(spin),-Math.sin(spin),0];e0=nrm(add(e0,n,-dot(e0,n)));const e90=cross(n,e0),fw=[Math.sin(f),0,-Math.cos(f)];
  /* sunlight blocked while the planet passes in front of the Sun */const as=Math.acos(Math.min(1,dot(nrm(C),s))),sr=q.T*D*.98,ecl=Math.min(1,Math.max(0,(as-w+sr)/(2*sr)));
  return{C,s,up,fw,B:[e90,n,e0],w:2*w/D,alt:a,mode:0,ring:q.ring||0,sr,ecl,gc:q.g,ice:q.ice||0,tex:q.p,seed:q.i*7+q.m.length*3,sky:th,P:b.P,E:[0,0,0],er:0,
   ns:[1,1,1].map(()=>Math.min(1.2,(w/D)*(w/D)/420)*Math.max(0,.5-.5*Math.cos(as)))}}
 /* Stone Mountain, with the Moon straight above Miami. gap: miles between the two surfaces. */
 const geo=(la,lo)=>[Math.cos(la*D)*Math.cos(lo*D),Math.cos(la*D)*Math.sin(lo*D),Math.sin(la*D)],SM=geo(33.8062,-84.1458),MI=geo(25.7617,-80.1918),RE=6371,RM=1737.4,GAP=384400-RE-RM;
 function hereScene(x){const K=9.2,gap=x<=0?0:GAP*(Math.exp(K*x)-1)/(Math.exp(K)-1),P=SM.map(v=>v*(RE+.514)),C=add(MI.map(v=>v*(RE+RM+gap)),P,-1),h=Math.hypot(...C),east=nrm(cross([0,0,1],SM)),north=cross(SM,east),az=a=>add(north.map(v=>v*Math.cos(a*D)),east,Math.sin(a*D));
  const flat=nrm(add(C,SM,-dot(C,SM))),s=nrm(add(az(298),SM,Math.tan(3*D)));let n=nrm(add([0,0,1],MI,-MI[2])),e0=MI.map(v=>-v);const w=Math.asin(RM/h);
  return{C:C.map(v=>v/RM),s,up:SM,fw:flat,B:[cross(n,e0),n,e0],w:2*w/D,alt:Math.asin(dot(C,SM)/h),mode:1,ring:0,sr:.27*D,ecl:1,gc:[.86,.83,.79],ice:0,tex:'moon',seed:5,sky:0,E:P.map(v=>-v/RM),er:RE/RM,ns:[1,1,1].map(()=>.25*(1-Math.cos(w))),gap,fill:fill(w,Math.asin(dot(C,SM)/h))}}
 /* share of the sky above a flat horizon that the disk covers */
 function fill(w,a){let n=0,N=0;for(let i=0;i<200;i++){const z=(i+.5)/200,q=Math.sqrt(1-z*z);for(let j=0;j<200;j++){const t=(j+.5)/200*Math.PI;N++;if(z*Math.sin(a)+q*Math.cos(t)*Math.cos(a)>Math.cos(w))n++}}return n/N}
 let prg=null;
 return{D,dot,cross,nrm,add,moonScene,hereScene,GAP,reset(){prg=null},src:[FS,PV,PF],
  draw(X,out,sc,v){/* X: what globe.js lends us */const{g,cv,prog,tex,ringT,skyTex,skyVao,skyN}=X,W=out.width,H=out.height;if(!tex[sc.tex]||!skyTex)return false;
   if(!prg){const a=prog('#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}',FS),b=prog(PV,PF,['p','q']);if(!a||!b)return false;const u=(p,s)=>Object.fromEntries(s.split(' ').map(n=>[n,g.getUniformLocation(p,n)]));prg={a,b,u:u(a,'T K G V B Q S C s up gc E ns k mode ring sr er seed ice ecl'),w:u(b,'V A S C up k d b')}}
   if(cv.width<W||cv.height<H){cv.width=Math.max(W,cv.width);cv.height=Math.max(H,cv.height)}
   const f=nrm(add(add(sc.fw.map(q=>q*Math.cos(v.yaw)),cross(sc.fw,sc.up),Math.sin(v.yaw)).map(q=>q*Math.cos(v.pitch)),sc.up,Math.sin(v.pitch))),r=nrm(cross(f,sc.up)),u=cross(r,f),V=[...r,...u,...f],k=Math.tan(v.fov*D/4),{u:U,w:Y}=prg;
   /* the stars turn with the moon's lap */const c=Math.cos(sc.sky),n=Math.sin(sc.sky),A=[[c,-n,0],[n,c,0],[0,0,1]].map(q=>[q[0],q[2],-q[1]]),/* app axes to scene */GL=[[-.002628,-.058194,.998302],[.479493,.875984,.052325],[-.877541,.478817,.025602]],Qr=GL.map(q=>A.map(a=>dot(a,q)));
   g.viewport(0,0,W,H);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.useProgram(prg.a);[[0,tex[sc.tex],'T'],[1,ringT,'G'],[3,skyTex,'K']].forEach(([i,t,n])=>{g.activeTexture(g.TEXTURE0+i);if(t)g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(U[n],i)});g.activeTexture(g.TEXTURE0);
   g.uniformMatrix3fv(U.V,false,V);g.uniformMatrix3fv(U.B,false,[0,1,2].flatMap(j=>sc.B.map(q=>q[j])));g.uniformMatrix3fv(U.Q,false,Qr.flat());g.uniform2f(U.S,W,H);for(const q of['C','s','up','gc','E','ns'])g.uniform3fv(U[q],sc[q]);
   g.uniform1f(U.k,k);g.uniform1f(U.mode,sc.mode);g.uniform1f(U.ring,ringT?sc.ring:0);for(const q of['sr','er','seed','ice','ecl'])g.uniform1f(U[q],sc[q]);g.drawArrays(g.TRIANGLES,0,3);
   if(!sc.mode){g.useProgram(prg.b);g.uniformMatrix3fv(Y.V,false,V);g.uniformMatrix3fv(Y.A,false,[0,1,2].flatMap(j=>A.map(q=>q[j])));g.uniform2f(Y.S,W,H);g.uniform3fv(Y.C,sc.C);g.uniform3fv(Y.up,sc.up);g.uniform1f(Y.k,k);g.uniform1f(Y.d,W/Math.max(1,out.clientWidth||W));g.uniform1f(Y.b,.95);
    g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.bindVertexArray(skyVao);g.drawArrays(g.POINTS,0,skyN);g.bindVertexArray(null);g.disable(g.BLEND)}
   const x=out.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(cv,0,cv.height-H,W,H,0,0,W,H);x.globalCompositeOperation='source-over';
   /* our own full Moon, at the size it looks from home, for scale */
   if(STAND.over){const im=STAND.img;if(im&&im.complete&&im.naturalWidth){const d=W/Math.max(1,out.clientWidth||W),R=Math.tan(.26*D/2)/k*Math.min(W,H)/2,at=STAND.at(sc,v,W,H,k,d);if(R>4*d)x.drawImage(im,at[0]-R/.944,at[1]-R/.944,2*R/.944,2*R/.944);else{x.fillStyle='#fffdf2';x.beginPath();x.arc(at[0],at[1],Math.max(R,.6*d),0,7);x.fill()}x.strokeStyle='#ffd58a';x.lineWidth=1.2*d;x.beginPath();x.arc(at[0],at[1],Math.max(R+5*d,9*d),0,7);x.stroke();x.font=`600 ${13*d}px Jost,system-ui,sans-serif`;x.textAlign='center';x.lineWidth=3.5*d;x.strokeStyle='rgba(4,5,12,.8)';x.lineJoin='round';const y=at[1]+Math.max(R+5*d,9*d)+16*d;x.strokeText('Our full Moon',at[0],y);x.fillStyle='#ffd58a';x.fillText('Our full Moon',at[0],y)}}
   return true}}})();
STAND.at=(sc,v,W,H,k,d)=>[W-62*d,46*d];

/* the full-screen view */
const HERE=[['Where it is',1],['22,236 mi',22236],['5,000 mi',5000],['Space station',250],['Touching Miami',0]],hereX=mi=>mi===0?0:mi===1?1:Math.log(1+mi/MILE/StandGL.GAP*(Math.exp(9.2)-1))/9.2,
standName=id=>id==='here'?'Over Stone Mountain':'From '+GLOBES[STANDS.find(s=>s.id===id).m].n.replace('The','the'),
standTile=(id,sub)=>`<button data-stand="${id}"><img src="cut/m-${id==='here'?'st-here':id}.webp" alt="" loading="lazy">${sub?`<span><b>${id==='here'?'What if the Moon came closer?':standName(id)}</b>${sub}</span>`:`<b>${standName(id)}</b>`}</button>`,
STANDAT={moon:['here','Watch it grow over Stone Mountain, Georgia.'],marsmoons:['st-phobos','Stand there and look up at Mars.'],jupitermoons:['st-europa','Stand there and look up at Jupiter.'],saturnmoons:['st-enceladus','Stand there and look up at Saturn.'],uranusmoons:['st-miranda','Stand there and look up at Uranus.'],neptunemoons:['st-triton','Stand there and look up at Neptune.'],plutomoons:['st-charon','Stand there and look up at Pluto.']};
function standView(id){
  const row=['here',...STANDS.map(s=>s.id)],d=document.createElement('dialog');let i=row.indexOf(id);d.className='view orb night stand';d.setAttribute('aria-label','Sky view');
  d.innerHTML=`<div class="top"><b></b><button class="x" aria-label="Close">&#10005;</button></div><div class="ball"><canvas tabindex="0" role="img"></canvas><p class="wait">Setting the scene</p></div><div class="shells"></div><label class="day"><span></span><input type="range" min="0" max="1000" step="1"></label><div class="cap2" aria-live="polite"></div><div class="mv go2"><button></button><button></button></div>`;
  document.body.append(d);d.tabIndex=-1;d.showModal();d.focus();pageGlobe?.pause(true);
  const $=q=>d.querySelector(q),cv=$('canvas'),sl=$('input'),sh=$('.shells'),nv=d.querySelectorAll('.go2 button'),pts=new Map();let q=null,sc=null,x=1,gx=1,v=null,go=null,raf=0,last=0,Q=2,slow=0,cnt=0,ok=false,from=null,gap=0;
  if(!STAND.img){STAND.img=new Image();STAND.img.onload=()=>wake();STAND.img.src='cut/m-moon.webp'}
  const num=n=>(n>=1e4?Math.round(n/100)*100:n>=1000?Math.round(n/10)*10:Math.round(n)).toLocaleString('en-US'),times=w=>{const n=w/.518;return n<1.15?'as wide as the one you know':`${n<10?+n.toFixed(1):Math.round(n)} times as wide as the one you know`},
  text=()=>{if(q){const p=SMAP[q.s].B[0].n,m=GLOBES[q.m].n,n=sc.w/.518,Y={earth:365.25,mars:687,jupiter:4333,saturn:10759,uranus:30687,neptune:60190,pluto:90560}[q.p],P=1/(1/sc.P-1/Y);return`<b>${p.replace(/^The/,'The')} looks ${n<10?+n.toFixed(1):Math.round(n)} times as wide as our full Moon.</b> It never rises or sets here. One day on ${m.replace('The','the')} lasts ${P<2?`${+(P*24).toPrecision(3)} hours`:`${+P.toPrecision(3)} days`}, and ${p} stays put while the light and stars move.`}
    const mi=sc.gap*MILE,f=sc.fill*100;if(gx>.999)return`<b>The Moon where it really is,</b> ${num(mi)} miles above the ground. That pale speck is its true size in this view. Slide left to pull it in.`;
    return`<b>${mi<1?'Resting on Miami.':`${num(mi)} miles above Miami.`}</b> The Moon is ${times(sc.w)}${f>=1?` and covers ${Math.round(f)} percent of your sky`:''}.${mi<1?' Its bottom edge is below your horizon, and its top is past straight overhead.':''}${mi<800?' This close, Earth\'s gravity would tear the real one apart.':''}`},
  note=()=>q?'Drag to look, pinch to zoom. Size, place and stars are true. The ground is invented, and real glare would hide most stars.':'Drag to look, pinch to zoom. You are on the summit at sunset, facing Miami, 600 miles off. Sizes and angles are true. The ground and sky colors are drawn.',
  say=()=>{$('.cap2').innerHTML=`<p>${text()}</p><p class="small dim">${note()} Sky: ESO/S. Brunier, O. Frohn. ${q?GLOBES[q.p].by[0].replace(/^Photo: /,''):'Moon map: NASA Scientific Visualization Studio'}.</p>`},
  chips=()=>{sh.innerHTML=(q?'':HERE.map(([n,m],k)=>`<button data-x="${k}" class="${Math.abs(hereX(m)-gx)<.004?'cur':''}">${n}</button>`).join(''))+`<button data-o="1" aria-pressed="${!!STAND.over}" style="--c:#ffd58a"><i></i>${q?'Our full Moon':'Usual Moon'}</button><button data-z="-1" aria-label="Zoom out">&#8722;</button><button data-z="1" aria-label="Zoom in">+</button><button data-z="0">Reset</button>`},
  scene=()=>{sc=q?StandGL.moonScene(q,x):StandGL.hereScene(x)},
  home=()=>({yaw:0,pitch:q?Math.max(.04,sc.alt*.8):.80,fov:q?q.fov:104}),
  wake=()=>{if(!raf&&d.open){last=performance.now();raf=requestAnimationFrame(frame)}};
  function fit(){const p=Math.min(devicePixelRatio||1,Q),W=Math.round(cv.clientWidth*p),H=Math.round(cv.clientHeight*p);if(W&&H&&(cv.width!==W||cv.height!==H)){cv.width=W;cv.height=H}}
  function frame(now){raf=0;if(!d.open||!v)return;const raw=now-last,dt=Math.min(120,Math.max(1,raw));last=now;let far=0;const e=1-Math.exp(-dt/60);for(const k of['yaw','pitch','fov']){const g=go[k]-v[k];v[k]+=g*e;far=Math.max(far,Math.abs(g)*(k==='fov'?.02:1))}
    if(fly){const u=Math.min(1,(now-fly.t)/fly.T),e=u*u*(3-2*u);x=fly.a+(gx-fly.a)*e;far=1;if(u>=1)fly=null}else{const g=gx-x;x+=g*e;if(Math.abs(g)<2e-4)x=gx;else far=1}scene();if(raw<400&&raw>5){slow+=raw;if(++cnt===12){if(slow/cnt>40&&Q>.9)Q=Math.max(.9,Q*.8);slow=cnt=0}}
    fit();if(!Globe.stand(cv,sc,v)){Globe.load(sc.tex).then(wake,()=>{});return}if(far>1e-4)wake()}
  let fly=null;const lim=()=>{go.pitch=Math.max(-.6,Math.min(1.5,go.pitch));go.fov=Math.max(8,Math.min(130,go.fov))},setX=(k,f)=>{gx=k;fly=f?{t:performance.now(),a:x,T:matchMedia('(prefers-reduced-motion:reduce)').matches?1:900+2600*Math.abs(k-x)}:null;const o=sc;sc=q?StandGL.moonScene(q,gx):StandGL.hereScene(gx);say();sc=o||sc;chips();wake()};
  async function show(k){i=(k+row.length)%row.length;const me=row[i];q=STANDS.find(s=>s.id===me)||null;ok=false;v=null;cv.style.opacity=0;$('.wait').hidden=false;$('.top b').textContent=standName(me);cv.setAttribute('aria-label',standName(me)+'. Drag or use the arrow keys to look around.');x=gx=q?q.t:1;scene();v=home();go={...v};sl.value=Math.round(x*1000);
    $('.day span').textContent=q?'Time of day':'Moon distance';chips();sh.scrollLeft=0;say();nv.forEach((b,j)=>{const n=standName(row[(i+(j?1:-1)+row.length)%row.length]).replace(/^(From|Over) /,'').replace('the','The');b.innerHTML=j?`${n} &#8594;`:`&#8592; ${n}`});
    try{await Promise.all([Globe.skyLoad(),Globe.load(sc.tex)])}catch(e){$('.wait').textContent='This view could not load on this phone.';return}if(!d.open||row[i]!==me)return;$('.wait').hidden=true;cv.style.opacity=1;wake()}
  sl.oninput=()=>setX(sl.value/1000);
  sh.onclick=e=>{const b=e.target.closest('button');if(!b||!v)return;if(b.dataset.z){const n=+b.dataset.z;if(!n)return reset();go.fov*=n<0?1.3:1/1.3;lim();wake();return}if(b.dataset.o){STAND.over=!STAND.over;chips();wake();return}const k=hereX(HERE[+b.dataset.x][1]);sl.value=Math.round(k*1000);setX(k,true)};
  const reset=()=>{const k=q?q.t:1;sl.value=Math.round(k*1000);setX(k,true);const o=sc;sc=q?StandGL.moonScene(q,k):StandGL.hereScene(k);go=home();sc=o;wake()};nv.forEach((b,j)=>b.onclick=()=>show(i+(j?1:-1)));
  const rate=()=>go.fov*StandGL.D/Math.min(cv.clientWidth,cv.clientHeight),look=(dx,dy)=>{go.yaw-=dx*rate()/Math.max(.45,Math.cos(go.pitch));go.pitch+=dy*rate();lim();wake()};
  cv.style.touchAction='none';cv.onpointerdown=e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);gap=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}};cv.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p||!v)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;if(pts.size===1)look(dx,dy);else{const[a,b]=[...pts.values()],h=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap){go.fov*=gap/h;lim();look(dx/2,dy/2)}gap=h}};
  cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);gap=0};cv.onwheel=e=>{e.preventDefault();go.fov*=Math.exp(e.deltaY*.001);lim();wake()};
  cv.onkeydown=e=>{const k={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];if(k){e.preventDefault();look(...k)}};
  const ro=new ResizeObserver(wake);ro.observe(cv);const off=()=>{if(d.open)d.close()};$('.x').onclick=off;addEventListener('hashchange',off);d.onclose=()=>{ro.disconnect();cancelAnimationFrame(raf);pageGlobe?.pause(false);removeEventListener('hashchange',off);d.remove()};show(i)}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-stand]');if(b){e.preventDefault();standView(b.dataset.stand)}});
