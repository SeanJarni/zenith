/* Galaxies and nebulae as glowing clouds. Each pixel looks through the cloud and adds up the light, dimmed by the dust in front.
   A galaxy's face comes from a real picture where one exists; its thickness is modeled. A nebula's shape follows the published 3-D studies; its fine texture is invented. */
const VCOM=`#version 300 es
precision highp float;precision highp sampler3D;uniform sampler2D T;uniform sampler3D V;uniform mat3 M;uniform vec2 S;uniform float r,lod;out vec4 o;
float H(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float N(vec3 p){return textureLod(V,p,0.).r;}
float F(vec3 p){return .55*N(p)+.3*N(p*2.13+.3)+.15*N(p*4.7+.7);}
float ridge(vec3 p){float a=1.-abs(2.*N(p)-1.),b=1.-abs(2.*N(p*2.1+.4)-1.);return a*a*(.6+.4*b*b);}
float G(float x){return exp(-x*x);}
vec3 stars(vec3 d){vec3 c=vec3(0),p=d*30.,i=floor(p);float h=H(i);if(h>.9){vec3 s=normalize(i+.25+.5*vec3(H(i+3.),H(i+5.),H(i+9.)))*30.;c=vec3(.8,.87,1)*exp(-dot(p-s,p-s)*170.)*(h-.88)*4.;}return c;}
`,VMAIN=(steps,bound)=>`
void main(){vec2 p=(gl_FragCoord.xy-S*.5)/r;vec3 O=vec3(0,0,5.)*M,d=normalize(vec3(p*.25,-1.))*M;vec3 c=vec3(0);float A=1.;${bound}
 if(t1>t0){float n=${steps}.,ds=(t1-t0)/n,j=H(vec3(gl_FragCoord.xy,1.));for(float i=0.;i<n;i++){vec4 e=f(O+d*(t0+(i+j)*ds),d);c+=A*e.rgb*ds;A*=exp(-e.a*ds);if(A<.02)break;}}
 c+=glow(O,d)*A;o=vec4(1.-exp(-c)+A*stars(d),1.);}`;
const BALL=R=>`float b=dot(O,d),q=b*b-dot(O,O)+${R};float t0=1.,t1=0.;if(q>0.){q=sqrt(q);t0=-b-q;t1=-b+q;}`,
/* a disk needs fine steps inside its thin sheet and only a few outside it */
DMAIN=k=>`
void main(){vec2 p=(gl_FragCoord.xy-S*.5)/r;vec3 O=vec3(0,0,5.)*M,d=normalize(vec3(p*.25,-1.))*M;vec3 c=vec3(0);float A=1.;float b=dot(O,d),q=b*b-dot(O,O)+${k.S||'1.6'};
 if(q>0.){q=sqrt(q);float t0=-b-q,t1=-b+q,y=abs(d.y)<1e-4?1e-4:d.y,Y=${k.h}*5.5,a=(-Y-O.y)/y,e=(Y-O.y)/y,ta=clamp(min(a,e),t0,t1),tb=clamp(max(a,e),t0,t1),j=H(vec3(gl_FragCoord.xy,1.));
  for(int s=0;s<3;s++){float u=s==0?t0:s==1?ta:tb,v=s==0?ta:s==1?tb:t1,n=s==1?56.:14.,ds=(v-u)/n;if(ds<1e-5)continue;for(float i=0.;i<n;i++){vec4 e=f(O+d*(u+(i+j)*ds),d);c+=A*e.rgb*ds;A*=exp(-e.a*ds);if(A<.02)break;}}}
 o=vec4(1.-exp(-c)+A*stars(d),1.);}`,
/* k: R disk radius in view units, h thickness, B thickening at the center, w its width, u dust strength, extra: more light */
DISK=(k,extra='')=>VCOM+`vec4 f(vec3 p,vec3 d){vec3 p0=p;vec2 u=p.xz/${k.R}*.5+.5;float R=length(p.xz)/${k.R},see=mix(${k.edge||'.16'},1.,smoothstep(0.,.75,abs(d.y)));vec4 e=vec4(0);
 if(R<1.){vec3 c=textureLod(T,vec2(u.x,u.y*.5),lod).rgb;float D=textureLod(T,vec2(u.x,.5+u.y*.5),lod).r;c=-log(1.-min(c,.97));float h=${k.h}+${k.B}*exp(-R*R/${k.w}),y=abs(p.y)/h;e.rgb=c*exp(-y)/(2.*h)*see;
  float g=p.y/(${k.h}*.42);float n=.55+.9*N(vec3(p.x,p.y*3.,p.z)*3.);e.a=(D*.9+.10*smoothstep(1.,.55,R)*smoothstep(.0,.3,R))*n*exp(-g*g)*${k.u};}
 ${extra} return e;}`+DMAIN(k);
const VOLS={
milkyway:{tex:1,fs:DISK({R:'1.15',h:'.02',B:'.06',w:'.045',u:'13.',Y:'.55'})},
andromeda:{tex:1,fs:DISK({R:'1.15',h:'.02',B:'.0',w:'.05',u:'16.',Y:'.7'},'float s=length(vec3(p.x,p.y*1.6,p.z));e.rgb+=vec3(1.,.83,.6)*(9./(1.+pow(s/.07,2.7))*exp(-s*s/.10)+.35*exp(-s*s/.05));')},
whirlpool:{tex:1,fs:DISK({R:'.98',h:'.02',B:'.05',w:'.035',u:'14.',Y:'1.',S:'2.3'},'p-=vec3(1.09,-.55,-.22);float s=length(vec3(p.x,p.y*1.1,p.z)*vec3(1.,1.,.85));e.rgb+=vec3(1.,.82,.58)*(13./(1.+pow(s/.07,2.3)))*(1.-smoothstep(.2,.42,s))*(.75+.6*N(p*2.6));e.a+=9.*smoothstep(.5,.72,F(p*1.7+.2))*exp(-s*s/.03)*step(0.,p.y+.1);')},
sombrero:{tex:1,fs:DISK({R:'1.15',h:'.016',B:'.03',w:'.05',u:'60.',Y:'.8',edge:'.22'},'float s=length(vec3(p.x,p.y*1.45,p.z));e.rgb+=vec3(1.,.9,.74)*(12./(1.+pow(s/.085,2.05))*(1.-smoothstep(.45,1.0,s)));')},
cartwheel:{tex:1,fs:DISK({R:'1.12',h:'.02',B:'.04',w:'.02',u:'5.',Y:'.5',edge:'.3'})},
ring:{fs:VCOM+`vec4 f(vec3 p,vec3 d){vec4 e=vec4(0);float a=atan(p.x,p.z),R=length(p.xz*vec2(1.,1.22)),n=F(vec3(p.x,p.y*.25,p.z)*1.7),m=ridge(vec3(p.x,p.y*.2,p.z)*1.9+.2);
 float w=.62-.10*p.y*p.y+(n-.5)*.10,q=R-w,y=p.y/.36,wall=exp(-y*y);
 e.rgb+=wall*(vec3(.25,1.05,.85)*G((q+.075)/.055)*2.1+vec3(1.05,.95,.25)*G((q-.0)/.045)*1.7+vec3(1.5,.32,.10)*G((q-.075)/.055)*2.5)*(.25+2.6*n*m);
 float s=length(vec3(p.x,p.y*.47,p.z*1.22))/.54;e.rgb+=vec3(.10,.34,.62)*(1.-smoothstep(.72,1.04,s))*(.35+1.1*n)*.95;e.rgb+=vec3(.12,.5,.6)*G((s-.95)/.10)*.38;
 float h=length(p);e.rgb+=vec3(.75,.12,.10)*G((h-1.02-.10*(N(p/h*1.5)-.5))/.07)*.30*(.4+m);
 e.a=wall*smoothstep(.62,.8,n)*G((q+.03)/.06)*9.+wall*.5*G(q/.12);return e;}
vec3 glow(vec3 O,vec3 d){float b=dot(O,d),q=dot(O,O)-b*b;return vec3(.95,.97,1.)*exp(-q/.00022)*3.;}`+VMAIN(72,BALL('1.35'))},
helix:{fs:VCOM+`const vec3 A1=normalize(vec3(.10,.36,.93)),A2=normalize(vec3(.12,-.86,.45));
vec4 f(vec3 p,vec3 d){vec4 e=vec4(0);float n=F(p*1.2);
 {float y=dot(p,A1);vec3 q=p-A1*y;float R=length(q),t=y/.15;vec3 u=q/max(R,.01);float ray=N(vec3(u*2.6)+R*.12)*.6+N(vec3(u*5.5)+R*.2)*.4;ray=smoothstep(.34,.66,ray);
  e.rgb+=exp(-t*t)*(vec3(.16,.62,.85)*(1.-smoothstep(.34,.54,R))*(1.1+1.6*G((R-.36)/.10))*(.6+.8*n)+vec3(1.3,.62,.18)*G((R-.50)/.07)*2.1*(.35+ray*1.1)+vec3(1.4,.22,.12)*G((R-.63)/.09)*2.1*(.25+ray*1.2));
  e.a+=exp(-t*t*2.)*ray*G((R-.43)/.05)*4.;}
 {float y=dot(p,A2);vec3 q=p-A2*y;float R=length(q),t=y/.13;vec3 u=q/max(R,.01);float ray=smoothstep(.3,.78,N(u*2.4+.4+R*.15)*.6+N(u*5.+R*.2)*.4);
  e.rgb+=exp(-t*t)*(vec3(1.3,.30,.14)*G((R-.93)/.12)*1.5+vec3(.5,.35,.4)*G((R-.80)/.09)*.5)*(.2+1.1*ray)*(.5+n);}
 return e;}
vec3 glow(vec3 O,vec3 d){float b=dot(O,d),q=dot(O,O)-b*b;return vec3(.85,.93,1.)*exp(-q/.0002)*3.;}`+VMAIN(72,BALL('1.35'))},
crab:{fs:VCOM+`vec4 f(vec3 p,vec3 d){vec4 e=vec4(0);vec3 q=p*vec3(.86,1.22,1.18);float s=length(q),n=F(p*.9+.1);s+=(n-.5)*.42;
 vec3 k3=p+.10*(vec3(N(p*1.3),N(p*1.3+.3),N(p*1.3+.6))-.5);float a=1.-abs(2.*N(k3*.62+.13)-1.),b=1.-abs(2.*N(k3*.62+vec3(.57,.21,.83))-1.),a2=1.-abs(2.*N(k3*1.15+.5)-1.),b2=1.-abs(2.*N(k3*1.15+vec3(.11,.4,.77))-1.);
 float w=1.3*smoothstep(.80,.97,a)*smoothstep(.80,.97,b)+.35*smoothstep(.86,.99,a2)*smoothstep(.86,.99,b2);w*=.45+1.1*N(p*3.1);
 float sh=smoothstep(.40,.72,s)*(1.-smoothstep(.93,1.06,s)),k=N(p*1.4+.6);vec3 c=mix(mix(vec3(1.5,.38,.12),vec3(1.4,.95,.3),smoothstep(.35,.55,k)),vec3(.35,1.05,.6),smoothstep(.58,.72,k));
 e.rgb+=c*w*sh*13.;e.a+=w*sh*6.;e.rgb+=vec3(.34,.50,.86)*(1.-smoothstep(.1,.95,s))*(.45+1.5*n*n)*1.25;
 vec3 ax=normalize(vec3(.62,.42,.66));float y=dot(p,ax),R=length(p-ax*y);e.rgb+=vec3(.6,.8,1.3)*(G((R-.15)/.022)*G(y/.03)*7.+G((R-.075)/.015)*G(y/.03)*6.+G(R/(.012+.05*abs(y)))*(1.-smoothstep(.22,.42,abs(y)))*2.2);return e;}
vec3 glow(vec3 O,vec3 d){float b=dot(O,d),q=dot(O,O)-b*b;return vec3(.95,.97,1.2)*exp(-q/.00018)*4.;}`+VMAIN(84,BALL('1.35'))},
homunculus:{fs:VCOM+`const vec3 X=normalize(vec3(.62,.50,.60));
float lobe(vec3 p){float y=abs(dot(p,X));vec3 q=p-X*dot(p,X);float R=length(q);vec2 v=vec2(R*1.02,(y-.50)*(y<.5?.93:1.));return length(v)-.455-.05*(N(p*.9)-.5)-.035*(F(p*1.9+.3)-.5);}
vec4 f(vec3 p,vec3 d){vec4 e=vec4(0);float s=lobe(p),y=dot(p,X);
 if(abs(s)<.12){float g=G(s/.028),n=F(p*1.25),m=F(p*2.3+.4);vec3 N3=normalize(vec3(lobe(p+vec3(.02,0,0)),lobe(p+vec3(0,.02,0)),lobe(p+vec3(0,0,.02)))-s);float fc=max(dot(N3,-d),0.);
  float lit=.30+.75*fc;vec3 c=mix(vec3(.50,.42,.66),vec3(1.12,.95,.90),smoothstep(.34,.60,n))*mix(.55,1.2,smoothstep(.32,.66,m))*lit*mix(1.,1.25,smoothstep(.9,.1,abs(y)));
  c+=vec3(.9,.35,.3)*G((abs(y)-.12)/.10)*.6;e.rgb+=c*g*34.*.8;e.a+=g*34.;}
 vec3 q=p-X*y;float R=length(q);vec3 u=q/max(R,.01);float ray=N(u*1.6+.2)*.6+N(u*3.7)*.4,far=.40+.45*smoothstep(.35,.75,ray);
 float k=G(y/(.022+.02*R))*smoothstep(.06,.16,R)*(1.-smoothstep(far-.16,far,R))*(.6+1.6*N(p*2.6));e.rgb+=mix(vec3(1.5,.62,.5),vec3(1.1,.28,.42),R/.8)*k*5.5;e.a+=k*4.;
 float h=length(p);e.rgb+=vec3(.9,.16,.20)*(1.-smoothstep(.75,1.15,h))*smoothstep(.45,.8,h)*pow(N(p*1.6+.7),4.)*1.1;return e;}
vec3 glow(vec3 O,vec3 d){return vec3(0);}`+VMAIN(96,BALL('1.35'))},
orion:{tex:1,fs:VCOM+`vec4 f(vec3 p,vec3 d){vec4 e=vec4(0);vec2 u=vec2(p.x,-p.y)/1.12*.5+.5;float R=length(p.xy)/1.1;if(R>1.)return e;vec3 c=textureLod(T,u,lod).rgb,b=textureLod(T,u,4.5).rgb;float L=dot(b,vec3(.33));
 vec2 q=p.xy-vec2(-.14,.10);float z=-.50+.62*(1.-exp(-dot(q,q)*1.9))+.16*(N(vec3(p.xy*1.1,.3))-.5)*2.+.10*(dot(c,vec3(.33))-L);
 float h=.045+.05*N(p*1.7),y=(p.z-z)/h,m=1.-smoothstep(.78,1.,R);float see=mix(.4,1.,abs(d.z));c=-log(1.-min(c,.97));e.rgb=c*exp(-abs(y))/(2.*h)*m*see*(.7+.6*N(p*2.4))*1.05;
 float back=smoothstep(0.,1.5,-y)*(1.-smoothstep(3.,7.,-y))*m;float n=F(p*1.2+.4);e.a+=back*7.*(.3+n);e.rgb+=vec3(.42,.20,.13)*back*n*n*5.;
 float v=G((p.z-.38-.15*(N(vec3(p.xy,.8))-.5))/.05)*m;e.rgb+=vec3(.10,.17,.26)*v*n*n*2.2;return e;}
float st(vec3 O,vec3 d,vec3 s){vec3 k=O-s;float b=dot(k,d);return exp(-(dot(k,k)-b*b)/.00012);}
vec3 glow(vec3 O,vec3 d){return d.z>-.1?vec3(0):vec3(.8,.9,1.2)*3.*(st(O,d,vec3(-.128,.112,-.30))+st(O,d,vec3(-.152,.098,-.30))+st(O,d,vec3(-.118,.086,-.29))+st(O,d,vec3(-.142,.128,-.31)));}`+VMAIN(84,BALL('1.45'))}
};
/* A nebula built from one photo. The lower half of its picture says how far forward and back the gas sits at each spot, and whether it is clear gas or a thick cloud.
   Looked at head-on it gives back the photo. The depths are modeled. */
const PHOTO=VCOM+`vec4 f(vec3 p,vec3 d){vec4 e=vec4(0);vec2 w0=p.xy*5./(5.-p.z),u=vec2(w0.x,-w0.y)*.5+.5;if(max(abs(w0.x),abs(w0.y))>.995)return e;float L=max(lod,0.);
 vec3 c=textureLod(T,vec2(u.x,min(u.y*.5,.498)),L).rgb,k=textureLod(T,vec2(u.x,max(.5+u.y*.5,.502)),max(L,1.)).rgb;float a=k.r*2.-1.,b=k.g*2.-1.,n=N(p*2.4),h=.035+.03*n,see=mix(.42,1.,abs(d.z));
 vec3 C=-log(1.-min(c,.97));float w=max(a-b,.05),s=smoothstep(.55,.75,k.b),fl=clamp(k.b*2.,0.,1.),q=p.z-.5*(a+b);
 float g=.5*(exp(-abs(p.z-a)/h)+exp(-abs(p.z-b)/h))/(2.*h),box=smoothstep(.5*w+.03,.5*w-.03,abs(q))/w;
 e.rgb=C*mix(g,box,fl)*(1.-s)*see*(.55+.9*n);
 if(s>0.){float m=1.-smoothstep(.86,.99,pow(pow(abs(w0.x),5.)+pow(abs(w0.y),5.),.2)),in1=smoothstep(.0,.05,a-p.z)*smoothstep(.0,.05,p.z-b)*s*m,dn=in1*42.;
  vec3 back=textureLod(T,vec2(u.x,min(u.y*.5,.49)),5.).rgb*(.25+.8*N(p*2.1)*N(p*4.3));e.rgb+=dn*mix(-log(1.-min(back,.97)),C,smoothstep(-.10,.05,p.z-a+.16));e.a=dn;}
 return e;}
vec3 glow(vec3 O,vec3 d){return vec3(0);}`+VMAIN(96,`vec3 v=1./(d+step(abs(d),vec3(1e-4))*1e-4),a1=(-vec3(1.18,1.18,.95)-O)*v,a2=(vec3(1.18,1.18,.95)-O)*v,lo=min(a1,a2),hi=max(a1,a2);float t0=max(max(lo.x,lo.y),lo.z),t1=min(min(hi.x,hi.y),hi.z);`);
const DK=o=>({tex:1,fs:DISK({R:'1.12',h:'.02',B:'.05',w:'.03',u:'12.',edge:'.2',...o[0]},o[1]||'')}),BUL=(c,a,r,e,cut)=>`{float s=length(vec3(p.x,p.y*${e},p.z));e.rgb+=vec3(${c})*(${a}/(1.+pow(s/${r},2.4))*(1.-smoothstep(${cut}*.5,${cut},s)));}`;
for(const[k,...o]of[['bode',{},BUL('1.,.88,.68','5.','.07','1.2','.5')],['southern',{}],['pinwheel',{B:'.03'}],['phantom',{}],['ngc1300',{B:'.06'}],['triangulum',{B:'.02'}],['blackeye',{u:'14.'},BUL('1.,.9,.75','5.','.07','1.2','.5')],['m106',{},BUL('1.,.88,.62','5.','.06','1.3','.45')],
 ['hoag',{B:'.03'},BUL('1.,.86,.45','14.','.07','1.05','.34')],['tadpole',{h:'.025',edge:'.4'}],['ngc2841',{},BUL('1.,.88,.66','6.','.07','1.2','.5')],['ngc1365',{B:'.06'}],['sculptor',{u:'18.'},BUL('1.,.92,.8','3.','.05','1.5','.4')],['lmc',{h:'.05',B:'.02',edge:'.4'}],
 ['needle',{h:'.014',u:'55.',edge:'.22'},BUL('1.,.86,.6','8.','.06','1.35','.55')],
 ['cigar',{R:'1.05',h:'.045',B:'.03',u:'30.',edge:'.25'},'{float y=abs(p.y),R2=length(p.xz),w=.13+.42*y,n=ridge(vec3(p.x*1.3,p.y*.45,p.z*1.3)+.2)*F(p*2.);e.rgb+=vec3(1.7,.16,.10)*smoothstep(.05,.16,y)*exp(-y*2.6)*G(R2/w)*n*5.5;}']])VOLS[k]=DK(o);
VOLS.warped={tex:1,fs:DISK({R:'1.1',h:'.02',B:'.02',w:'.05',u:'60.',edge:'.3'},BUL('1.,.86,.62','9.','.11','1.25','1.0')).replace('vec4 f(vec3 p,vec3 d){vec3 p0=p;','vec4 f(vec3 p,vec3 d){float wr=length(p.xz);p.y-=.30*wr*wr*sin(atan(p.z,p.x)+1.15*wr-.3);').replace('.02*5.5','.02*14.')};
VOLS.centaurus={tex:1,fs:DISK({R:'.62',h:'.05',B:'.0',w:'.05',u:'34.',edge:'.35'},'float s=length(vec3(p.x*.95,p.y*.86,p.z));e.rgb+=vec3(1.,.86,.66)*(7./(1.+pow(s/.13,2.2))*(1.-smoothstep(.45,.95,s)));').replace('+DMAIN','')};
VOLS.centaurus.fs=VCOM+VOLS.centaurus.fs.slice(VCOM.length,VOLS.centaurus.fs.indexOf('void main')).replace('return e;}',`{vec3 ax=normalize(vec3(.18,.95,.22));float y=dot(p,ax),R2=length(p-ax*y),a=abs(y);e.rgb+=vec3(.35,.6,1.5)*G(R2/(.012+.035*a))*step(0.,y)*(1.-smoothstep(.5,.62,a))*7.*(.4+N(vec3(y*6.)));
 vec3 q=p-ax*sign(y)*.86;float s2=length(q*vec3(1.,.8,1.)),n=F(p*1.6+.2);e.rgb+=vec3(1.35,.52,.16)*smoothstep(.36,.08,s2+(n-.5)*.35)*ridge(p*1.5)*2.6;} return e;}`)+'vec3 glow(vec3 O,vec3 d){return vec3(0);}'+VMAIN(110,BALL('1.6'));
VOLS.m87={fs:VCOM+`vec4 f(vec3 p,vec3 d){vec4 e=vec4(0);float s=length(p);e.rgb+=vec3(1.,.82,.5)*(4.2/(1.+pow(s/.12,2.1))*(1.-smoothstep(.75,1.18,s)));
 vec3 ax=normalize(vec3(.80,-.42,.42));float y=dot(p,ax),R=length(p-ax*y),w=.008+.045*y,k=.35+1.5*pow(N(vec3(y*3.2,.3,.1)),2.)+1.2*G((y-.30)/.02)+1.*G((y-.62)/.05);if(y>0.)e.rgb+=vec3(.45,.65,1.6)*G(R/w)*smoothstep(.02,.06,y)*(1.-smoothstep(.72,.9,y))*k*17.;return e;}
vec3 glow(vec3 O,vec3 d){vec3 c=vec3(0);for(int i=0;i<46;i++){float k=float(i);vec3 s=vec3(H(vec3(k,1.,2.)),H(vec3(k,5.,3.)),H(vec3(k,9.,7.)))*2.-1.;s*=.75*length(s)*.62;vec3 o=O-s;float b=dot(o,d),q=dot(o,o)-b*b;c+=vec3(1.,.9,.7)*exp(-q/.00003)*.55;}float b=dot(O,d),q=dot(O,O)-b*b;return c+vec3(1.,.95,.85)*exp(-q/.0009)*2.5;}`+VMAIN(90,BALL('1.5'))};
VOLS.sn1987a={fs:VCOM+`const vec3 X=normalize(vec3(.12,.70,.70));
vec4 f(vec3 p,vec3 d){vec4 e=vec4(0);float y=dot(p,X);vec3 q=p-X*y;float R=length(q);vec3 u=q/max(R,.01);float kn=.35+2.2*pow(N(u*2.6+.2),2.);
 e.rgb+=vec3(1.6,.75,.55)*G((R-.33)/.018)*G(y/.018)*kn*46.;for(float s=-1.;s<2.;s+=2.){float z=(y-s*.55)/.016;e.rgb+=vec3(1.3,.30,.26)*G((R-.80-.02*(N(u*1.4)-.5))/.018)*G(z)*(.6+.8*N(u*3.))*11.;}
 float a=abs(y),w=.33+.86*a;e.rgb+=vec3(.5,.14,.16)*G((R-w)/.035)*(1.-smoothstep(.5,.56,a))*.30*(.4+N(p*2.));
 vec3 g=p*vec3(1.,.8,1.);float s=length(vec3(dot(p,X)*.7,q.x,q.z)*1.)/.13;e.rgb+=vec3(.9,.35,.45)*(1.-smoothstep(.4,1.1,s+(F(p*4.)-.5)*.8))*7.;return e;}
vec3 glow(vec3 O,vec3 d){return vec3(0);}`+VMAIN(130,BALL('1.2'))};
for(const k of'antennae catseye butterfly eskimo dumbbell southernring spirograph egg boomerang casa horsehead pillars mystic cone lagoon omega tarantula cliffs trifid bubble'.split(' '))VOLS[k]={tex:1,p:'photo',fs:PHOTO};
/* a cube of smooth random texture that the clouds are carved from */
function noiseCube(n=48){let a=7;const rnd=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},o=new Float32Array(n*n*n);
  for(const[c,w]of[[6,.55],[12,.3],[24,.15]]){const g=Float32Array.from({length:c*c*c},rnd),s=c/n,L=[];for(let i=0;i<n;i++){const x=i*s,k=Math.floor(x),f=x-k;L.push([k%c,(k+1)%c,f*f*(3-2*f)])}
    let q=0;for(const[z0,z1,fz]of L)for(const[y0,y1,fy]of L){const A=(z0*c+y0)*c,B=(z0*c+y1)*c,C=(z1*c+y0)*c,D=(z1*c+y1)*c;for(const[x0,x1,fx]of L){const m=(p)=>g[p+x0]+(g[p+x1]-g[p+x0])*fx,a=m(A),b=m(B),e=m(C),h=m(D),u=a+(b-a)*fy,v=e+(h-e)*fy;o[q++]+=w*(u+(v-u)*fz)}}}
  let lo=1,hi=0;for(const v of o){if(v<lo)lo=v;if(v>hi)hi=v}return Uint8Array.from(o,v=>Math.max(0,Math.min(255,((v-lo)/(hi-lo)-.5)*1.25*255+127.5)))}
/* the Local Group map, drawn with lines and light on a plain canvas */
const LMAP={from:0,to:1,piv:null,img:{}};
const lyText=v=>v<.95?(Math.round(v*1000/10)*10).toLocaleString('en-US')+',000 light-years':v.toFixed(1)+' million light-years';
const lgPick=(L,x,y)=>{let k=-1,b=30;for(const p of L.spots||[]){const d=Math.hypot(p[1]-x,p[2]-y)-(p[0]<3?14:0);if(d<b){b=d;k=p[0]}}return k};
/* galaxies far beyond the Local Group: real ones from the Hubble Ultra Deep Field, put at made-up places */
const DEEP=(()=>{let a=11;const r=()=>{a=(a*16807)%2147483647;return a/2147483647};return Array.from({length:420},(_,i)=>{const z=2*r()-1,t=6.2832*r(),q=Math.sqrt(1-z*z);return[q*Math.cos(t),z,q*Math.sin(t),i<26?.034+.03*r():.008+.016*r()*r(),Math.floor(r()*48),r()*6.2832,i<26?.5:.28+.4*r()]})})();
function deepSky(c,W,H,rot){const im=LMAP.img.deep;if(!im)return;const h=Math.min(W,H)/2/.66;c.globalCompositeOperation='lighter';for(const[x,y,z,s,k,t,a]of DEEP){const q=rot(x,y,z);if(q[2]>-.2)continue;const X=W/2-q[0]/q[2]*h,Y=H/2+q[1]/q[2]*h,R=s*h;if(X<-R||X>W+R||Y<-R||Y>H+R)continue;c.globalAlpha=a;c.setTransform(Math.cos(t),Math.sin(t),-Math.sin(t),Math.cos(t),X,Y);c.drawImage(im,k%8*64,(k>>3)*64,64,64,-R,-R,2*R,2*R)}c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
function lgDraw(st,out){const c=out.getContext('2d'),W=out.width,H=out.height,d=W/Math.max(1,out.clientWidth||W),A=LOCAL[LMAP.from],B=LOCAL[LMAP.to],mid=[1,2,3].map(i=>(A[i]+B[i])/2);
  if(!LMAP.piv)LMAP.piv=[...mid];
  const s=Math.min(W,H)/2/2.05*st.zoom,cy=Math.cos(st.yaw),sy=Math.sin(st.yaw),cp=Math.cos(st.pitch),sp=Math.sin(st.pitch),Q=LMAP.piv,o=st.c||[0,0,0],dst=11/Math.sqrt(st.zoom),
  rot=(x,y,z)=>[cy*x+sy*z,sp*sy*x+cp*y-sp*cy*z,-cp*sy*x+sp*y+cp*cy*z],P=(x,y,z)=>{const r=rot(x-Q[0]-o[0],y-Q[1]-o[1],z-Q[2]-o[2]),k=dst/Math.max(.5,dst-r[2]);return[W/2+r[0]*s*k,H/2-r[1]*s*k,k,r[2]]};
  st.px=s;st.M=[[cy,0,sy],[sp*sy,cp,-sp*cy],[-cp*sy,sp,cp*cy]];c.globalCompositeOperation='source-over';c.fillStyle='#04050c';c.fillRect(0,0,W,H);deepSky(c,W,H,rot);c.lineCap='round';
  for(let i=1;i<=4;i++){c.beginPath();for(let k=0;k<=72;k++){const a=k/36*Math.PI,p=P(Math.sin(a)*i,0,Math.cos(a)*i);k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.strokeStyle=`rgba(120,150,210,${.34-.05*i})`;c.lineWidth=d;c.stroke()}
  const L=[...LOCAL.keys()].map(i=>[i,...P(LOCAL[i][1],LOCAL[i][2],LOCAL[i][3])]).sort((a,b)=>a[4]-b[4]);LMAP.spots=L.map(p=>[p[0],p[1]/d,p[2]/d]);
  c.lineWidth=d;for(const p of L){const g=LOCAL[p[0]],on=p[0]===LMAP.from||p[0]===LMAP.to;if(!on&&p[0]>2&&g[5]>-13)continue;const f=P(g[1],0,g[3]);c.strokeStyle=`rgba(140,170,230,${on?.5:.16})`;c.beginPath();c.moveTo(p[1],p[2]);c.lineTo(f[0],f[1]);c.stroke();c.fillStyle=c.strokeStyle;c.fillRect(f[0]-d,f[1]-d/2,2*d,d)}
  const a=P(A[1],A[2],A[3]),b=P(B[1],B[2],B[3]);if(LMAP.from!==LMAP.to){c.setLineDash([6*d,5*d]);c.strokeStyle='#ffd58a';c.lineWidth=2*d;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.setLineDash([])}
  c.globalCompositeOperation='lighter';
  for(const p of L){const i=p[0],g=LOCAL[i],w=g[4]*s*p[3]/2;
    if(i<3){const e=i?g[5]:[[1,0,0],[0,0,1]],q=e.map(v=>rot(...v)),im=LMAP.img[['mw','m31','m33'][i]],R=Math.max(w,2.2*d);
      const gl=c.createRadialGradient(p[1],p[2],0,p[1],p[2],R*1.7+5*d);gl.addColorStop(0,'rgba(170,195,255,.55)');gl.addColorStop(1,'rgba(90,120,220,0)');c.fillStyle=gl;c.beginPath();c.arc(p[1],p[2],R*1.7+5*d,0,7);c.fill();
      if(im&&w>3*d){c.save();c.transform(q[0][0],-q[0][1],q[1][0],-q[1][1],p[1],p[2]);c.drawImage(im,-w,-w,2*w,2*w);c.restore()}else{c.fillStyle='#fff';c.beginPath();c.arc(p[1],p[2],2.2*d,0,7);c.fill()}}
    else{const m=g[5],R=Math.max(w,(m<-14?1.9:m<-10?1.4:.95)*d),al=m<-14?.95:m<-10?.75:.5;if(w>3*d){const gl=c.createRadialGradient(p[1],p[2],0,p[1],p[2],R*1.4);gl.addColorStop(0,`rgba(255,226,190,${al*.7})`);gl.addColorStop(1,'rgba(255,200,150,0)');c.fillStyle=gl;c.beginPath();c.arc(p[1],p[2],R*1.4,0,7);c.fill()}
      c.fillStyle=`rgba(255,232,205,${al})`;c.beginPath();c.arc(p[1],p[2],Math.min(R,2*d),0,7);c.fill()}}
  c.globalCompositeOperation='source-over';
  const box=[],put=(i,t,big)=>{const p=L.find(q=>q[0]===i),fs=(big?15:12.5)*d;c.font=`${big?600:500} ${fs}px Jost,system-ui,sans-serif`;const w=c.measureText(t).width;let x=p[1]+9*d,y=p[2]-8*d;if(x+w>W-6*d)x=p[1]-9*d-w;if(p[1]<-9*d||p[1]>W+9*d||p[2]<0||p[2]>H)return;const r=[x-3*d,y-fs,w+6*d,fs+5*d];if(!big&&box.some(q=>q[0]<r[0]+r[2]&&r[0]<q[0]+q[2]&&q[1]<r[1]+r[3]&&r[1]<q[1]+q[3]))return;box.push(r);c.lineWidth=3.5*d;c.lineJoin='round';c.strokeStyle='rgba(4,5,12,.85)';c.strokeText(t,x,y);c.fillStyle=big?'#fff':'rgba(200,212,240,.85)';c.fillText(t,x,y)};
  put(LMAP.from,LOCAL[LMAP.from][0],1);if(LMAP.to!==LMAP.from)put(LMAP.to,LOCAL[LMAP.to][0],1);
  for(let i=0;i<3;i++)if(i!==LMAP.from&&i!==LMAP.to)put(i,LOCAL[i][0]);
  if(LMAP.from!==LMAP.to){const t=lyText(Math.hypot(...[1,2,3].map(i=>A[i]-B[i]))),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,fs=14*d;c.font=`600 ${fs}px Jost,system-ui,sans-serif`;const w=c.measureText(t).width,X=Math.max(w/2+8*d,Math.min(W-w/2-8*d,x)),hit=q=>box.some(r=>r[0]<X+w/2&&X-w/2<r[0]+r[2]&&r[1]<q+4*d&&q-fs<r[1]+r[3]),Y=Math.max(20*d,Math.min(H-14*d,[20,38,56,74,-14,-32].map(o=>y+o*d).find(q=>!hit(q))??y+20*d));c.lineWidth=4*d;c.lineJoin='round';c.strokeStyle='rgba(4,5,12,.9)';c.strokeText(t,X-w/2,Y);c.fillStyle='#ffd58a';c.fillText(t,X-w/2,Y);box.push([X-w/2,Y-fs,w,fs*1.3])}
  const lim=st.zoom>5?60:st.zoom>2?26:11;for(let i=3;i<Math.min(lim+3,LOCAL.length);i++)if(i!==LMAP.from&&i!==LMAP.to)put(i,LOCAL[i][0]);
  let far=0;for(let i=0;i<3;i++){const g=mid[i]-Q[i];Q[i]+=g*.12;far=Math.max(far,Math.abs(g))}return far>.002}
const lgSay=()=>{const A=LOCAL[LMAP.from],B=LOCAL[LMAP.to];if(A===B)return`${A[0]}. Now tap another galaxy to measure the gap.`;const g=Math.hypot(...[1,2,3].map(i=>A[i]-B[i])),n=Math.round(g/.1);return`<b>${A[0]} to ${B[0]}: ${lyText(g)}.</b> ${n>1?`About ${n} Milky Ways would fit side by side in the gap. `:''}Light leaving one today arrives in ${g<.95?(Math.round(g*100)*10000).toLocaleString('en-US'):g.toFixed(1)+' million'} years.`};
