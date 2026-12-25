/* Stand there: the sky from one spot on the ground. Everything in the sky is worked out at its true size and place. The ground is made up.
   Two kinds of scene: on a moon, facing its planet; and on Stone Mountain, Georgia, with our Moon pulled in over Miami.
   Lengths are in kilometers. Orbits and sizes: JPL, the same numbers the space maps use. */
const STAND={over:0,x:{}},MILE=.621371,
STANDS=[
 {id:'st-moon',m:'moon',p:'earth',s:'earth',i:1,g:[.80,.79,.76],T:.27,ti:23,fov:36,t:.275,l:['hadley',.236,360]},
 {id:'st-phobos',m:'phobos',p:'mars',s:'mars',i:1,g:[.62,.50,.42],T:.18,fov:84,t:.275,l:['wild',.42,180]},
 {id:'st-deimos',m:'deimos',p:'mars',s:'mars',i:2,g:[.78,.66,.55],T:.18,fov:62,t:.275,l:['wild',.10,180]},
 {id:'st-io',m:'io',p:'jupiter',s:'jupiter',i:1,g:[1.0,.88,.58],T:.05,fov:62,t:.275,l:['wild',.23,180]},
 {id:'st-europa',m:'europa',p:'jupiter',s:'jupiter',i:2,g:[.86,.84,.80],T:.05,fov:58,t:.275,l:['ice',.23,90]},
 {id:'st-ganymede',m:'ganymede',p:'jupiter',s:'jupiter',i:3,g:[.80,.76,.70],T:.05,fov:44,t:.275,l:['wild',.68,180]},
 {id:'st-callisto',m:'callisto',p:'jupiter',s:'jupiter',i:4,g:[.60,.56,.52],T:.05,fov:38,t:.275,l:['wild',.73,180]},
 {id:'st-mimas',m:'mimas',p:'saturn',s:'saturn',i:1,g:[.84,.84,.86],T:.03,ring:1,fov:88,t:.275,l:['wild',.36,180]},
 {id:'st-enceladus',m:'enceladus',p:'saturn',s:'saturn',i:2,g:[.90,.95,1.02],T:.03,ring:1,fov:84,t:.275,l:['ice',.80,90]},
 {id:'st-iapetus',m:'iapetus',p:'saturn',s:'saturn',i:7,g:[.62,.52,.42],T:.03,ring:2,ti:15.5,fov:27,t:.275,l:['wild',.12,180]},
 {id:'st-miranda',m:'miranda',p:'uranus',s:'uranus',i:1,g:[.76,.78,.80],T:.014,fov:62,t:.275,l:['wild',.62,180]},
 {id:'st-triton',m:'triton',p:'neptune',s:'neptune',i:2,g:[1.0,.84,.80],T:.009,ti:23,fov:48,t:.275,l:['ice',.62,90]},
 {id:'st-charon',m:'charon',p:'pluto',s:'pluto',i:1,g:[.70,.67,.65],T:.007,fov:48,t:.275,l:['wild',.22,180]}];
const StandGL=(()=>{
 const D=Math.PI/180,dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const h=Math.hypot(...a);return a.map(v=>v/h)},add=(a,b,k=1)=>a.map((v,i)=>v+k*b[i]),
 mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
 /* one shader draws sky, world and ground. The view is stereographic, which keeps round things round even in a very wide view. */
 const FS=`#version 300 es
precision highp float;uniform sampler2D T,K,G;uniform mat3 V,B,Q;uniform vec2 S;uniform vec3 C,s,up,gc,E,ns;uniform float k,sh,mode,ring,sr,er,seed,ice,ecl;uniform sampler2D R;out vec4 o;
uniform sampler2D Ph;uniform vec4 lp;uniform vec3 fw;uniform float tw;
/* the ground is a photograph wrapped around us, joined end to end so it has no seam.
   Below the edge of the picture, near our feet, bands of the same ground are laid one under another, each from a different spot, fading into the next. */
vec4 land(vec3 d,float px){float al=dot(d,up),a=asin(clamp(al,-1.,1.));if(a>lp.z)return vec4(0);vec2 q=vec2(dot(d,fw),dot(d,cross(fw,up)));float b=lp.w-lp.z,T=-a;
 float u0=lp.x+atan(q.y,q.x)/lp.y,l=log2(max(1.,px*tw/lp.y)),L=b*.36,u=(T-b*.5)/L;if(u<1.)return textureLod(Ph,vec2(u0,(lp.z-a)/lp.w),l);
 float n=floor(u),f=u-n;vec4 c=textureLod(Ph,vec2(u0+n*.37,(lp.z+b*.5+f*L)/lp.w),l);if(f<.35)c=mix(textureLod(Ph,vec2(u0+(n-1.)*.37,(lp.z+b*.5+(f+1.)*L)/lp.w),l),c,smoothstep(0.,.35,f));return c;}
float H2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031+seed*.013);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H2(i),H2(i+vec2(1,0)),f.x),mix(H2(i+vec2(0,1)),H2(i+vec2(1,1)),f.x),f.y);}
float F(vec2 p){return .5*N(p)+.27*N(p*2.1+7.)+.15*N(p*4.3+3.)+.08*N(p*8.7+1.);}
/* ground height, from a baked tile of craters or cracked ice, used at three sizes. l: how blurred, by distance */
float hA(vec2 p,float l){return textureLod(R,p/46.+seed*.137,l).r*1.0+textureLod(R,p.yx/390.+seed*.071+.31,max(l-3.1,0.)).r*(ice>.5&&ice<1.5?2.2:5.2);}
float hB(vec2 p,float l){return textureLod(R,p.yx/6.3+.4,l+2.9).r*.11;}
/* Stone Mountain: a bare dome of rock above a plain of trees */
float hS(vec2 p,float l){float r2=dot(p,p),d=-r2/900.+textureLod(R,p/26.,l+1.4).r*.07+textureLod(R,p.yx/190.,max(l-1.6,0.)+1.).r*.30;return d;}
float hh(vec2 p,float l){return mode>.5?hS(p,l):hA(p,l);}
vec4 rg(float d){if(d<1.236||d>2.327)return vec4(0);return texture(G,vec2((d-1.236)/1.091,.5));}
vec4 rw(float d,float w){vec4 a=vec4(0);for(int i=-3;i<4;i++)a+=rg(d+w*float(i)/3.5);return a/7.;}
vec3 sun(float a){return vec3(1.,.97,.9)*(1.-smoothstep(sr*.9,sr*1.1+.0006,a))*2.+vec3(1.,.93,.8)*(.55*exp(-a*26.)+.16*exp(-a*5.));}
void main(){vec2 p=(gl_FragCoord.xy-S*.5)/(min(S.x,S.y)*.5)*k+vec2(0.,sh);float rr=dot(p,p);vec3 d=normalize(V*vec3(2.*p,1.-rr));float px=2.6*k/min(S.x,S.y)*2./(1.+rr);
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
 if(day>.5)c=mix(c,wc*mix(vec3(1.,.72,.5),vec3(1),T1)*T1*1.12+air*.42,cov);else c=mix(c,wc,cov);
 /* rings: a true plane for a tilted path, a thin line when we stand in the plane itself */
 if(ring>.5){vec3 A=vec3(B[0].y,B[1].y,B[2].y);float dn=dot(d,A);
  if(ring>1.5){float t=dot(C,A)/dn;if(t>0.){vec3 q=d*t-C;vec4 v=rw(length(q),min(.5,.55*px*t/max(abs(dn),.05)));float f=(cov<.5||t<front)?1.:1.-cov;float pl=dot(q,s),sh=pl<0.?smoothstep(.93,1.02,length(q-s*pl)):1.;c=mix(c,v.rgb*sh*.95,v.a*f);}}
  else{float w=1.-smoothstep(px*.5,px*1.5,abs(dn)),x=cd*tan(ang);if(ang<1.4&&x<2.27)c=mix(c,cov>.5?wc*.42+vec3(.05,.045,.035):vec3(.80,.74,.62),w*(cov>.5?.85:x>1.236?.8*smoothstep(2.27,1.9,x)+.12:.15));}}
 /* the ground: walk along the line of sight until it meets the land */
 vec3 e1=normalize(cross(abs(up.z)<.9?vec3(0,0,1):vec3(1,0,0),up)),e2=cross(up,e1);vec3 D=vec3(dot(d,e1),dot(d,e2),al);
 float lit=smoothstep(-.02,.02,sa)*ecl;
 if(day<.5){vec4 h=land(d,px);if(h.a>0.){vec3 r=h.rgb*h.rgb*.5+h.rgb*.5;c=mix(c,gc*r*(lit*.96+.035+ns*.30),h.a);}}
 if(day>.5&&al<.02){float px1=px*(day>.5?17.:11.1),z0=hh(vec2(0),0.)+(day>.5?1.8:2.1),t=.6,tm=day>.5?420.:1500.,pt=t,hit=0.;vec3 q;
  for(int i=0;i<120;i++){q=vec3(D.xy*t,z0+D.z*t);float lo=log2(max(1.,t*px1)),dh=q.z-hh(q.xy,lo);if(dh<.0008*t){hit=1.;break;}if(t>tm||day<.5&&D.z>0.&&q.z>z0+9.)break;pt=t;t+=max(dh*(day>.5?.5:.42),t*.012+.01);}
  /* past the rock's edge: the plain of trees, 825 feet down, curving away with the Earth */
  if(day>.5&&hit<.5){float H=250.,B=D.z*D.z-4.*H/1.27e7;if(D.z<0.&&B>0.){t=2.*H/(-D.z+sqrt(B));vec2 m=D.xy*t;float l=log2(max(1.,t*px*4.)),e=max(9.,t*px*1.5),A=textureLod(R,m/700.,max(l-3.,0.)).r,A1=textureLod(R,(m+vec2(e,0))/700.,max(l-3.,0.)).r,A2=textureLod(R,(m+vec2(0,e))/700.,max(l-3.,0.)).r;vec3 n=normalize(vec3((A-A1)*24.,(A-A2)*24.,e)),ls=normalize(vec3(dot(s,e1),dot(s,e2),.22));float g1=max(dot(n,ls),0.),far=1.-exp(-t/15000.),tr=mix(F(m*.016),.5,smoothstep(3000.,16000.,t)),op=smoothstep(.62,.70,mix(F(m*.0021+9.),.5,smoothstep(9000.,40000.,t)));
    vec3 k0=mix(mix(vec3(.030,.052,.026),vec3(.085,.115,.050),tr),vec3(.20,.18,.11),op*.7);c=mix(k0*(vec3(1.25,.82,.52)*(.12+g1*1.2)+vec3(.30,.36,.52)*.9+ns*.2),mix(air,vec3(.36,.36,.47),.4),far*.93);}}
  if(hit>.5){float a=pt,b=t;for(int i=0;i<5;i++){t=.5*(a+b);q=vec3(D.xy*t,z0+D.z*t);if(q.z-hh(q.xy,log2(max(1.,t*px1)))<.0004*t)b=t;else a=t;}
   float lo=log2(max(1.,t*px1)),e=max(day>.5?.09:.13,t*px*1.3),nr=exp(-t/14.);vec2 m=q.xy;float h0=hh(m,lo),hx=hh(m+vec2(e,0),lo),hy=hh(m+vec2(0,e),lo);
   if(nr>.02){h0+=hB(m,lo)*nr;hx+=hB(m+vec2(e,0),lo)*nr;hy+=hB(m+vec2(0,e),lo)*nr;}
   vec3 n=normalize(vec3(h0-hx,h0-hy,e)),ls=normalize(vec3(dot(s,e1),dot(s,e2),max(sa,day>.5?.20:.17)));float g1=max(dot(n,ls),0.);
   if(day<.5){float sw=1.;if(g1>0.&&lit>0.){float w=.25+t*.01;for(int i=0;i<26;i++){vec3 r=vec3(m,h0)+ls*w;sw=min(sw,.5+(r.z-hh(r.xy,lo+.5))*9./w);if(sw<0.||r.z>z0+9.)break;w*=1.22;}sw=smoothstep(0.,1.,clamp(sw,0.,1.));}
    float al2=.80+.26*(textureLod(R,m/71.+.2,lo).r+.3)+.18*(F(m*3.1)-.5)*nr;vec3 cl=vec3(dot(normalize(C),e1),dot(normalize(C),e2),dot(normalize(C),up));
    c=gc*al2*(lit*pow(g1,.85)*sw*1.25+.042+ns*(.045+.22*max(dot(n,cl),0.)));}
   else{vec3 sky2=vec3(.30,.36,.52),w=vec3(1.25,.82,.52);
    {float so=smoothstep(.62,.72,F(m*.23+3.))*smoothstep(40.,8.,t)*.7,st=smoothstep(.45,.75,F(vec2(m.x*.5+m.y*.2,m.y*.12)));vec3 k0=gc*mix(1.,.74,st)*(.86+.28*(F(m*4.7)-.5)*nr*2.);k0=mix(k0,vec3(.17,.19,.10),so);c=k0*(w*(.10+g1*1.15)+sky2*(.36+.2*n.z)+ns*.10);}}}}
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;o=vec4(clamp(c,0.,1.),1);}`,
 /* real stars, in the same wide view, hidden by the world and the ground in the shader's place */
 PV=`#version 300 es
in vec3 p;in vec2 q;uniform mat3 V,A;uniform vec2 S;uniform vec3 C,up;uniform float k,sh,d,b;out vec3 c;
uniform sampler2D Ph;uniform vec4 lp;uniform vec3 fw;uniform float tw;
/* the ground is a photograph wrapped around us, joined end to end so it has no seam.
   Below the edge of the picture, near our feet, bands of the same ground are laid one under another, each from a different spot, fading into the next. */
vec4 land(vec3 d,float px){float al=dot(d,up),a=asin(clamp(al,-1.,1.));if(a>lp.z)return vec4(0);vec2 q=vec2(dot(d,fw),dot(d,cross(fw,up)));float b=lp.w-lp.z,T=-a;
 float u0=lp.x+atan(q.y,q.x)/lp.y,l=log2(max(1.,px*tw/lp.y)),L=b*.36,u=(T-b*.5)/L;if(u<1.)return textureLod(Ph,vec2(u0,(lp.z-a)/lp.w),l);
 float n=floor(u),f=u-n;vec4 c=textureLod(Ph,vec2(u0+n*.37,(lp.z+b*.5+f*L)/lp.w),l);if(f<.35)c=mix(textureLod(Ph,vec2(u0+(n-1.)*.37,(lp.z+b*.5+(f+1.)*L)/lp.w),l),c,smoothstep(0.,.35,f));return c;}
void main(){vec3 w=A*p,v=w*V;float cd=length(C),hid=dot(w,C)/cd>sqrt(max(0.,1.-1./(cd*cd)))||dot(w,up)<-.3||land(w,.002).a>.4?1.:0.;
 float m=q.x*8.6-1.6,f=pow(10.,-.4*(m-3.2)),e=q.y*2.4-.4;gl_PointSize=d*(1.7+4.4*pow(min(f,40.)/40.,.42));c=mix(mix(vec3(.66,.79,1.),vec3(1.,.97,.93),smoothstep(-.2,.55,e)),vec3(1.,.72,.45),smoothstep(.55,1.75,e))*clamp(.13+.7*pow(f,.5),0.,1.3)*b;
 vec2 x=(v.xy/(1.+v.z)-vec2(0.,sh))/k*min(S.x,S.y)/S;gl_Position=hid>.5||v.z<-.8?vec4(3,3,0,1):vec4(x,0,1);}`,PF=`#version 300 es
precision highp float;in vec3 c;out vec4 o;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);o=vec4(c*exp(-r*5.)*1.15*step(r,1.),0);}`;
 /* scene on a moon. x points at the planet, z is the north of the path. Pick the spot where the planet's lower edge clears the horizon. */
 function moonScene(q,t){const S=SMAP[q.s],pl=S.B[0],b=S.B[q.i],R=pl.r,r=b.r,Dk=b.a;let lo=.02,hi=Math.PI/2;const alt=f=>{const P=[r*Math.cos(f),0,r*Math.sin(f)],v=add([Dk,0,0],P,-1),h=Math.hypot(...v);return[Math.asin(dot(v,[Math.cos(f),0,Math.sin(f)])/h),Math.asin(R/h),h]};
  for(let n=0;n<40;n++){const f=(lo+hi)/2,[a,w]=alt(f);if(a>w+5.5*D)lo=f;else hi=f}const f=lo,[a,w,h]=alt(f),up=[Math.cos(f),0,Math.sin(f)],P=up.map(v=>v*r),C=add([Dk,0,0],P,-1).map(v=>v/R);
  const th=(t-.5)*2*Math.PI,s=[Math.cos(th),Math.sin(th),0],ti=(q.ti||0)*D,n=nrm([Math.sin(ti)*Math.cos(.9-th),Math.sin(ti)*Math.sin(.9-th),Math.cos(ti)]),laps=Math.min(24,b.P/Math.abs(pl.spin)),spin=-(laps-1)*th;/* the planet turns under us */
  let e0=[-Math.cos(spin),-Math.sin(spin),0];e0=nrm(add(e0,n,-dot(e0,n)));const e90=cross(n,e0),fw=[Math.sin(f),0,-Math.cos(f)];
  /* sunlight blocked while the planet passes in front of the Sun */const as=Math.acos(Math.min(1,dot(nrm(C),s))),sr=q.T*D*.98,ecl=Math.min(1,Math.max(0,(as-w+sr)/(2*sr)));
  return{C,s,up,fw,B:[e90,n,e0],w:2*w/D,alt:a,mode:0,ring:q.ring||0,sr,ecl,gc:q.g,ice:0,l:q.l,tex:q.p,seed:q.i*7+q.m.length*3,sky:th,P:b.P,E:[0,0,0],er:0,
   ns:[1,1,1].map(()=>Math.min(1.2,(w/D)*(w/D)/420)*Math.max(0,.5-.5*Math.cos(as)))}}
 /* Stone Mountain, with the Moon straight above Miami. gap: miles between the two surfaces. */
 const geo=(la,lo)=>[Math.cos(la*D)*Math.cos(lo*D),Math.cos(la*D)*Math.sin(lo*D),Math.sin(la*D)],SM=geo(33.8062,-84.1458),MI=geo(25.7617,-80.1918),RE=6371,RM=1737.4,GAP=384400-RE-RM;
 function hereScene(x){const K=9.2,gap=x<=0?0:GAP*(Math.exp(K*x)-1)/(Math.exp(K)-1),P=SM.map(v=>v*(RE+.514)),C=add(MI.map(v=>v*(RE+RM+gap)),P,-1),h=Math.hypot(...C),east=nrm(cross([0,0,1],SM)),north=cross(SM,east),az=a=>add(north.map(v=>v*Math.cos(a*D)),east,Math.sin(a*D));
  const flat=nrm(add(C,SM,-dot(C,SM))),s=nrm(add(az(298),SM,Math.tan(3*D)));let n=nrm(add([0,0,1],MI,-MI[2])),e0=MI.map(v=>-v);const w=Math.asin(RM/h);
  return{marks:[['N',az(0)],['E',az(90)],['S',az(180)],['W',az(270)],['Miami',flat]],C:C.map(v=>v/RM),s,up:SM,fw:flat,B:[cross(n,e0),n,e0],w:2*w/D,alt:Math.asin(dot(C,SM)/h),mode:1,ring:0,sr:.27*D,ecl:1,gc:[.86,.83,.79],ice:0,tex:'moonhd',seed:0,sky:0,E:P.map(v=>-v/RM),er:RE/RM,ns:[1,1,1].map(()=>.25*(1-Math.cos(w))),gap,fill:fill(w,Math.asin(dot(C,SM)/h))}}
 /* share of the sky above a flat horizon that the disk covers */
 function fill(w,a){let n=0,N=0;for(let i=0;i<200;i++){const z=(i+.5)/200,q=Math.sqrt(1-z*z);for(let j=0;j<200;j++){const t=(j+.5)/200*Math.PI;N++;if(z*Math.sin(a)+q*Math.cos(t)*Math.cos(a)>Math.cos(w))n++}}return n/N}
 let prg=null,land={};
 /* photographs: height of the skyline in the middle of the view, as a share of the picture */
 const need=async sc=>{if(!sc.l)return;const n=sc.l[0],L=STAND.L||={};if(L[n]?.ok)return;const i=L[n]=new Image();i.src=`maps/land-${n}.webp`;await i.decode();i.ok=true;const c=document.createElement('canvas'),w=c.width=240,h=c.height=Math.round(240*i.naturalHeight/i.naturalWidth),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,w,h);const a=x.getImageData(0,0,w,h).data;i.sky=Array.from({length:w},(_,u)=>{for(let y=0;y<h;y++)if(a[(y*w+u)*4+3]>120)return y/h;return 1})},
 lens=([n,u,sp])=>{const i=STAND.L[n],H=sp*i.naturalHeight/i.naturalWidth,y=Math.min(...[-7,-4,-2,0,2,4,7].map(k=>i.sky[((Math.round(u*240)+Math.round(k*240/sp))%240+240)%240]));return[u,sp*D,(3.6+y*H)*D,H*D]},
 photo=(g,sc)=>{const n=sc.l[0];if(land[n])return land[n];const t=land[n]=g.createTexture();g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,(()=>{const i=STAND.L[n],M=g.getParameter(g.MAX_TEXTURE_SIZE);if(i.naturalWidth<=M)return i;const c=document.createElement('canvas');c.width=M;c.height=Math.round(M*i.naturalHeight/i.naturalWidth);c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c})());g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);return t};
 /* one square of land, made once: hills plus craters of every age, or cracked ice. Edges meet, so it can repeat. */
 function bake(ice){const n=512,h=new Float32Array(n*n);let a=ice?77:31;const rnd=()=>{a=(a*16807)%2147483647;return a/2147483647};
  for(const[f,w]of ice===2?[[2,.8],[5,.4],[11,.16],[23,.07],[47,.035],[97,.018]]:ice?[[3,.42],[7,.16],[17,.07],[41,.035],[89,.02]]:[[3,.8],[6,.45],[13,.2],[29,.09],[61,.045],[127,.02]]){const g=Float32Array.from({length:f*f},rnd),s=f/n;for(let y=0;y<n;y++){const v=y*s,j=Math.floor(v),q=v-j,b=q*q*(3-2*q),j0=j*f,j1=(j+1)%f*f;for(let x=0;x<n;x++){const u=x*s,i=Math.floor(u),p=u-i,c=p*p*(3-2*p),i1=(i+1)%f,A=g[j0+i]+(g[j0+i1]-g[j0+i])*c,B=g[j1+i]+(g[j1+i1]-g[j1+i])*c;h[y*n+x]+=w*(A+(B-A)*b-.5)}}}
  if(ice===2)for(let k=0;k<5;k++){const r=14+26*rnd(),cx=rnd()*n,cy=rnd()*n;for(let y=-90;y<=90;y++)for(let x=-90;x<=90;x++){const t=Math.hypot(x,y)/r,X=Math.floor(cx)+x,Y=Math.floor(cy)+y;if(t<2.2)h[((Y%n+n)%n)*n+(X%n+n)%n]+=t<.34?-.30:.30*Math.exp(-t*t*1.1)*1}}
  if(!ice)for(let k=0;k<1500;k++){const r=Math.min(74,3.2*Math.pow(1-rnd()*.9985,-.52)),cx=rnd()*n,cy=rnd()*n,old=.25+.75*rnd(),dp=r*.0125*old,R=Math.ceil(r*2);for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const X=Math.floor(cx)+x,Y=Math.floor(cy)+y,t=Math.hypot(X-cx,Y-cy)/r;if(t>2)continue;const i=((Y%n+n)%n)*n+(X%n+n)%n;h[i]+=dp*(t<1?Math.max(-1,(t*t-1)*1.45+.32*t*t):.32*Math.exp(-(t-1)*3.6)*(1-(t-1)))}}
  if(ice===1)for(let k=0;k<15;k++){const A=Math.round(rnd()*6-3),B=Math.round(rnd()*6-3);if(!A&&!B)continue;const o=rnd(),L=Math.hypot(A,B),w=(3.2+6*rnd()*rnd())/n,am=.03+.045*rnd(),ph=rnd()*6.28;for(let y=0;y<n;y++)for(let x=0;x<n;x++){let t=(A*x+B*y)/n+o+.012*Math.sin(6.2832*(B*x-A*y)/n+ph);t=Math.abs(t-Math.round(t))/L/w;if(t<3)h[y*n+x]+=am*(Math.exp(-(t-1)*(t-1)*3)-.75*Math.exp(-t*t*5))}}
  return h}
 function ground(g,ice){const t=g.createTexture();g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,t);let h=bake(ice),n=512,l=0;for(;;){g.texImage2D(g.TEXTURE_2D,l++,g.R16F,n,n,0,g.RED,g.FLOAT,h);if(n===1)break;const m=n>>1,o=new Float32Array(m*m);for(let y=0;y<m;y++)for(let x=0;x<m;x++){const i=2*y*n+2*x;o[y*m+x]=(h[i]+h[i+1]+h[i+n]+h[i+n+1])/4}h=o;n=m}
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.REPEAT);return t}
 return{need,D,dot,cross,nrm,add,moonScene,hereScene,GAP,reset(){prg=null;land={}},src:[FS,PV,PF],
  draw(X,out,sc,v){/* X: what globe.js lends us */const{g,cv,prog,tex,ringT,skyTex,skyVao,skyN}=X,W=out.width,H=out.height;if(!tex[sc.tex]||!skyTex||sc.l&&!STAND.L?.[sc.l[0]]?.ok)return false;
   if(!prg){const a=prog('#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}',FS),b=prog(PV,PF,['p','q']);if(!a||!b)return false;const u=(p,s)=>Object.fromEntries(s.split(' ').map(n=>[n,g.getUniformLocation(p,n)]));prg={a,b,u:u(a,'T K G V B Q S C s up gc E ns k sh R Ph lp fw tw mode ring sr er seed ice ecl'),w:u(b,'V A S C up k sh d b Ph lp fw tw')}}
   if(cv.width<W||cv.height<H){cv.width=Math.max(W,cv.width);cv.height=Math.max(H,cv.height)}
   const f=nrm(add(sc.fw.map(q=>q*Math.cos(v.yaw)),cross(sc.fw,sc.up),Math.sin(v.yaw))),sh=Math.tan(v.pitch/2),r=nrm(cross(f,sc.up)),u=cross(r,f),V=[...r,...u,...f],k=Math.tan(v.fov*D/4),{u:U,w:Y}=prg;
   /* the stars turn with the moon's lap */const c=Math.cos(sc.sky),n=Math.sin(sc.sky),A=[[c,-n,0],[n,c,0],[0,0,1]].map(q=>[q[0],q[2],-q[1]]),/* app axes to scene */GL=[[-.002628,-.058194,.998302],[.479493,.875984,.052325],[-.877541,.478817,.025602]],Qr=GL.map(q=>A.map(a=>dot(a,q)));
   g.viewport(0,0,W,H);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.useProgram(prg.a);[[0,tex[sc.tex],'T'],[1,ringT,'G'],[3,skyTex,'K'],[4,sc.mode?(land[sc.ice]||=ground(g,sc.ice)):photo(g,sc),'R'],[5,sc.mode?land[sc.ice]:photo(g,sc),'Ph']].forEach(([i,t,n])=>{g.activeTexture(g.TEXTURE0+i);if(t)g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(U[n],i)});g.activeTexture(g.TEXTURE0);
   g.uniformMatrix3fv(U.V,false,V);g.uniformMatrix3fv(U.B,false,[0,1,2].flatMap(j=>sc.B.map(q=>q[j])));g.uniformMatrix3fv(U.Q,false,Qr.flat());g.uniform2f(U.S,W,H);for(const q of['C','s','up','gc','E','ns'])g.uniform3fv(U[q],sc[q]);
   g.uniform1f(U.k,k);const lp=sc.l?lens(sc.l):[0,1,0,1],tw=sc.l?STAND.L[sc.l[0]].naturalWidth:1;g.uniform4fv(U.lp,lp);g.uniform3fv(U.fw,sc.fw);g.uniform1f(U.tw,tw);g.uniform1f(U.sh,sh);g.uniform1f(U.mode,sc.mode);g.uniform1f(U.ring,ringT?sc.ring:0);for(const q of['sr','er','seed','ice','ecl'])g.uniform1f(U[q],sc[q]);g.drawArrays(g.TRIANGLES,0,3);
   if(!sc.mode){g.useProgram(prg.b);g.uniformMatrix3fv(Y.V,false,V);g.uniformMatrix3fv(Y.A,false,[0,1,2].flatMap(j=>A.map(q=>q[j])));g.uniform2f(Y.S,W,H);g.uniform3fv(Y.C,sc.C);g.uniform3fv(Y.up,sc.up);g.uniform1f(Y.k,k);g.uniform4fv(Y.lp,lp);g.uniform3fv(Y.fw,sc.fw);g.uniform1f(Y.tw,tw);g.uniform1i(Y.Ph,5);g.uniform1f(Y.sh,sh);g.uniform1f(Y.d,W/Math.max(1,out.clientWidth||W));g.uniform1f(Y.b,.95);
    g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.bindVertexArray(skyVao);g.drawArrays(g.POINTS,0,skyN);g.bindVertexArray(null);g.disable(g.BLEND)}
   const x=out.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(cv,0,cv.height-H,W,H,0,0,W,H);x.globalCompositeOperation='source-over';
   /* where straight up is, and which way is which, so a huge world overhead makes sense */
   {const d=W/Math.max(1,out.clientWidth||W),m=Math.min(W,H)/2/k,P=q=>{const z=1+dot(q,f);return z<.25?null:[W/2+dot(q,r)/z*m,H/2-(dot(q,sc.up)/z-sh)*m]},T=(t,X,Y,c)=>{x.font=`600 ${12.5*d}px Jost,system-ui,sans-serif`;x.textAlign='center';x.lineJoin='round';x.lineWidth=3.5*d;x.strokeStyle='rgba(4,5,12,.75)';x.strokeText(t,X,Y);x.fillStyle=c;x.fillText(t,X,Y)};
    const z=P(sc.up);if(z&&z[1]>8*d&&z[1]<H-8*d){const a=9*d;for(const[w,c]of[[3.5*d,'rgba(4,5,12,.6)'],[1.4*d,'#fff']]){x.lineWidth=w;x.strokeStyle=c;x.beginPath();x.moveTo(z[0]-a,z[1]);x.lineTo(z[0]+a,z[1]);x.moveTo(z[0],z[1]-a);x.lineTo(z[0],z[1]+a);x.stroke()}T('Straight up',z[0],z[1]+a+14*d,'#fff');if(z[1]>90*d)T('\u2191 Behind you',z[0],24*d,'#ffd58a')}
    for(const[t,q]of sc.marks||[]){const p=P(q);if(p&&p[0]>8*d&&p[0]<W-8*d&&p[1]>0&&p[1]<H-26*d)T(t,p[0],p[1]+20*d,t==='Miami'?'#ffd58a':'#fff')}}
   /* our own full Moon, at the size it looks from home, for scale */
   if(STAND.over){const im=STAND.img;if(im&&im.complete&&im.naturalWidth){const d=W/Math.max(1,out.clientWidth||W),R=Math.tan(.26*D/2)*(1+Math.tan(sc.alt/2)**2)/k*Math.min(W,H)/2,at=STAND.at(sc,v,W,H,k,d);if(R>4*d)x.drawImage(im,at[0]-R/.944,at[1]-R/.944,2*R/.944,2*R/.944);else{x.fillStyle='#fffdf2';x.beginPath();x.arc(at[0],at[1],Math.max(R,.6*d),0,7);x.fill()}x.strokeStyle='#ffd58a';x.lineWidth=1.2*d;x.beginPath();x.arc(at[0],at[1],Math.max(R+5*d,9*d),0,7);x.stroke();x.font=`600 ${13*d}px Jost,system-ui,sans-serif`;x.textAlign='center';x.lineWidth=3.5*d;x.strokeStyle='rgba(4,5,12,.8)';x.lineJoin='round';const y=at[1]+Math.max(R+5*d,9*d)+16*d;x.strokeText('Our full Moon',at[0],y);x.fillStyle='#ffd58a';x.fillText('Our full Moon',at[0],y)}}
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
  const num=n=>(n>=1e4?Math.round(n/100)*100:n>=1000?Math.round(n/10)*10:Math.round(n)).toLocaleString('en-US'),times=w=>{const n=w/.518;return n<1.15?'As wide as usual':`${n<10?+n.toFixed(1):Math.round(n)} times as wide as usual`},
  text=()=>{if(q){const p=SMAP[q.s].B[0].n,n=sc.w/.518,Y={earth:365.25,mars:687,jupiter:4333,saturn:10759,uranus:30687,neptune:60190,pluto:90560}[q.p],P=1/(1/sc.P-1/Y);return`<b>${p} looks ${n<10?+n.toFixed(1):Math.round(n)} times as wide as our full Moon.</b> It never sets here. One day lasts ${P<2?`${+(P*24).toPrecision(3)} hours`:`${+P.toPrecision(3)} days`}.`}
    const mi=sc.gap*MILE,f=sc.fill*100;if(gx>.999)return`<b>Where it really is,</b> ${num(mi)} miles up. That speck is its true size in this wide view. Slide left to pull it in.`;
    return`<b>${mi<1?'Resting on Miami.':`${num(mi)} miles above Miami.`}</b> ${times(sc.w)}${f>=1?`, filling ${Math.round(f)} percent of your sky`:''}.${sc.alt/StandGL.D+sc.w/2>92?` It reaches ${Math.round(sc.alt/StandGL.D+sc.w/2-90)} degrees past straight up, so its far edge hangs behind you too.`:''}${mi<800?' Earth\'s gravity would tear it apart.':''}`},
  note=()=>q?`Drag to look, pinch to zoom. Size, place and stars are true, though real glare would hide most stars. ${q.m==='moon'?'The ground is Apollo 15\'s landing site, from the crew\'s photos, filled out with others from Apollo 15 and 17. From there Earth really stands higher in the sky.':q.l[0]==='ice'?'No one has stood here, so the ground is a stand-in: Antarctic sea ice, tinted to match.':`No one has stood here, so the ground is a stand-in: Apollo photos of our own Moon, joined and tinted to match.`} Ground: NASA.`:'Drag to look, pinch to zoom. You are on the summit at sunset, facing Miami, 600 miles off. Sizes and angles are true. The ground and sky colors are drawn.',
  say=()=>{$('.cap2').innerHTML=`<p>${text()}</p><p class="small dim">${note()} Sky: ESO/S. Brunier, O. Frohn. ${q?GLOBES[q.p].by[0].replace(/^Photo: /,''):'Moon map: Solar System Scope, from NASA data, with small gaps filled in by hand'}.</p>`},
  chips=()=>{sh.innerHTML=(q?'':HERE.map(([n,m],k)=>`<button data-x="${k}" class="${Math.abs(hereX(m)-gx)<.004?'cur':''}">${n}</button>`).join(''))+`<button data-o="1" aria-pressed="${!!STAND.over}" style="--c:#ffd58a"><i></i>${q?'Our full Moon':'Usual Moon'}</button><button data-z="-1" aria-label="Zoom out">&#8722;</button><button data-z="1" aria-label="Zoom in">+</button><button data-z="0">Reset</button>`},
  scene=()=>{sc=q?StandGL.moonScene(q,x):StandGL.hereScene(x)},
  home=()=>({yaw:0,pitch:q?Math.max(.03,sc.alt*.72):.78,fov:q?q.fov:122}),
  wake=()=>{if(!raf&&d.open){last=performance.now();raf=requestAnimationFrame(frame)}};
  function fit(){const p=Math.min(devicePixelRatio||1,Q),W=Math.round(cv.clientWidth*p),H=Math.round(cv.clientHeight*p);if(W&&H&&(cv.width!==W||cv.height!==H)){cv.width=W;cv.height=H}}
  function frame(now){raf=0;if(!d.open||!v)return;const raw=now-last,dt=Math.min(120,Math.max(1,raw));last=now;let far=0;const e=1-Math.exp(-dt/60);for(const k of['yaw','pitch','fov']){const g=go[k]-v[k];v[k]+=g*e;far=Math.max(far,Math.abs(g)*(k==='fov'?.02:1))}
    if(fly){const u=Math.min(1,(now-fly.t)/fly.T),e=u*u*(3-2*u);x=fly.a+(gx-fly.a)*e;far=1;if(u>=1)fly=null}else{const g=gx-x;x+=g*e;if(Math.abs(g)<2e-4)x=gx;else far=1}scene();if(raw<400&&raw>5){slow+=raw;if(++cnt===12){if(slow/cnt>40&&Q>.9)Q=Math.max(.9,Q*.8);slow=cnt=0}}
    fit();if(!Globe.stand(cv,sc,v)){Globe.load(sc.tex).then(wake,()=>{});return}if(far>1e-4)wake()}
  let fly=null;const lim=()=>{go.pitch=Math.max(-.7,Math.min(Math.PI/2,go.pitch));go.fov=Math.max(8,Math.min(140,go.fov))},setX=(k,f)=>{gx=k;fly=f?{t:performance.now(),a:x,T:matchMedia('(prefers-reduced-motion:reduce)').matches?1:900+2600*Math.abs(k-x)}:null;const o=sc;sc=q?StandGL.moonScene(q,gx):StandGL.hereScene(gx);say();sc=o||sc;chips();wake()};
  async function show(k){i=(k+row.length)%row.length;const me=row[i];q=STANDS.find(s=>s.id===me)||null;ok=false;v=null;cv.style.opacity=0;$('.wait').hidden=false;$('.top b').textContent=standName(me);cv.setAttribute('aria-label',standName(me)+'. Drag or use the arrow keys to look around.');x=gx=q?q.t:1;scene();v=home();go={...v};sl.value=Math.round(x*1000);
    $('.day span').textContent=q?'Time of day':'Moon distance';chips();sh.scrollLeft=0;say();nv.forEach((b,j)=>{const n=standName(row[(i+(j?1:-1)+row.length)%row.length]).replace(/^(From|Over) /,'').replace('the','The');b.innerHTML=j?`${n} &#8594;`:`&#8592; ${n}`});
    try{await Promise.all([Globe.skyLoad(),Globe.load(sc.tex),StandGL.need(sc)])}catch(e){$('.wait').textContent='This view could not load on this phone.';return}if(!d.open||row[i]!==me)return;$('.wait').hidden=true;cv.style.opacity=1;wake()}
  sl.oninput=()=>setX(sl.value/1000);
  sh.onclick=e=>{const b=e.target.closest('button');if(!b||!v)return;if(b.dataset.z){const n=+b.dataset.z;if(!n)return reset();go.fov*=n<0?1.3:1/1.3;lim();wake();return}if(b.dataset.o){STAND.over=!STAND.over;chips();wake();return}const k=hereX(HERE[+b.dataset.x][1]);sl.value=Math.round(k*1000);setX(k,true)};
  const reset=()=>{const k=q?q.t:1;sl.value=Math.round(k*1000);setX(k,true);const o=sc;sc=q?StandGL.moonScene(q,k):StandGL.hereScene(k);go=home();sc=o;wake()};nv.forEach((b,j)=>b.onclick=()=>show(i+(j?1:-1)));
  const rate=()=>go.fov*StandGL.D/Math.min(cv.clientWidth,cv.clientHeight),look=(dx,dy)=>{go.yaw-=dx*rate();go.pitch+=dy*rate();lim();wake()};
  cv.style.touchAction='none';cv.onpointerdown=e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);gap=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}};cv.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p||!v)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;if(pts.size===1)look(dx,dy);else{const[a,b]=[...pts.values()],h=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap){go.fov*=gap/h;lim();look(dx/2,dy/2)}gap=h}};
  cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);gap=0};cv.onwheel=e=>{e.preventDefault();go.fov*=Math.exp(e.deltaY*.001);lim();wake()};
  cv.onkeydown=e=>{const k={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];if(k){e.preventDefault();look(...k)}};
  const ro=new ResizeObserver(wake);ro.observe(cv);const off=()=>{if(d.open)d.close()};$('.x').onclick=off;addEventListener('hashchange',off);d.onclose=()=>{ro.disconnect();cancelAnimationFrame(raf);pageGlobe?.pause(false);removeEventListener('hashchange',off);d.remove()};show(i)}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-stand]');if(b){e.preventDefault();standView(b.dataset.stand)}});
