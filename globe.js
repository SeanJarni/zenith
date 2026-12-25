/* Spinning globes. Every surface is a real spacecraft map wrapped on a ball; nothing outside the maps is drawn except a gray grid where no one has photographed the ground.
   lon/lat: the point that faces you first. flat: how squashed the planet is. */
const GL_JP=['Celestia Project map by Askaniy Anpilogov, from USGS, Voyager, Galileo and Juno data','by3','https://github.com/CelestiaProject/CelestiaContent'],N3=n=>[n,'','https://github.com/nasa/NASA-3D-Resources'],CASS=(id)=>nasa(id,'NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute');
const MM=['Phil Stooke, NASA Planetary Data System, and Askaniy Anpilogov, on the shape measured by Ernst et al. 2023','by4','https://doi.org/10.1186/s40623-023-01814-7'];
const SCH='Cassini mapped it over ten years. The colors are enhanced.',V2='Voyager 2 passed once, in January 1986, with only the southern half in sunlight. The gray grid is ground nobody has photographed.';
const GLOBES={
mercury:{n:'Mercury',lon:-60,lat:5,c:'The whole planet, mapped by MESSENGER. The colors are exaggerated to show different kinds of rock. To your eye it would be gray.',by:nasa('PIA17386','NASA/Johns Hopkins APL/Carnegie Institution of Washington')},
venus:{n:'Venus',lon:30,lat:5,rim:[1,.8,.5,.25],c:'The ground beneath the clouds, mapped by Magellan\'s radar. The color is added. From space you would see only pale cloud.',by:N3('NASA/JPL')},
earth:{n:'Earth',lon:-80,lat:25,flat:.0034,rim:[.45,.7,1,.55],c:'Earth without its clouds, built from NASA satellite pictures.',by:['NASA Goddard, Reto Stöckli and Robert Simmon','sa3','https://commons.wikimedia.org/wiki/File:Land_ocean_ice_2048.jpg']},
moon:{n:'The Moon',lon:0,lat:0,c:'All of it, far side included, from the Lunar Reconnaissance Orbiter. Turn it halfway round to see what no one on Earth ever sees.',by:['NASA Scientific Visualization Studio','','https://svs.gsfc.nasa.gov/4720']},
mars:{n:'Mars',lon:-70,lat:5,flat:.0059,rim:[1,.7,.5,.2],c:'The whole planet, from the Viking orbiters.',by:N3('NASA/JPL/USGS')},
jupiter:{n:'Jupiter',lon:-50,lat:-8,flat:.0649,c:'Pieced together from Cassini\'s pictures as it flew past in December 2000. The clouds have moved since.',by:nasa('PIA07782','NASA/JPL/Space Science Institute')},
saturn:{n:'Saturn',lon:0,lat:17,roll:-12,flat:.098,rings:1,c:'Clouds and rings from spacecraft pictures. The rings are shown at their true size against the planet.',by:['Björn Jónsson and Askaniy Anpilogov, from NASA/JPL-Caltech data','by3','https://github.com/CelestiaProject/CelestiaContent']},
uranus:{n:'Uranus',lon:0,lat:-15,flat:.0229,rim:[.7,.95,1,.25],c:'From Voyager 2 and Hubble. It really is this plain.',by:['Askaniy Anpilogov and Björn Jónsson, from NASA/JPL-Caltech and Hubble (Simon et al. 2015)','nc3','https://github.com/CelestiaProject/CelestiaContent']},
neptune:{n:'Neptune',lon:155,lat:-15,flat:.0171,rim:[.5,.75,1,.3],c:'From Voyager 2 in 1989, with the Great Dark Spot that has since vanished. Voyager saw the far north poorly, so it is left plain.',by:['ItzImcool, from NASA/JPL','by4','https://github.com/CelestiaProject/CelestiaContent']},
pluto:{n:'Pluto',lon:0,lat:22,c:'From New Horizons, July 2015, in enhanced color. One side is sharp and the other blurry because the spacecraft flew past only once. The gray grid was in darkness.',by:['NASA/Johns Hopkins APL/Southwest Research Institute','','https://commons.wikimedia.org/wiki/File:Pluto_color_mapmosaic.jpg']},
phobos:{n:'Phobos',s:1,lon:-25,lat:8,tint:[1,.92,.84],c:'Its true lumpy shape, measured from spacecraft pictures, with a photo map wrapped over it. The great bowl is Stickney Crater. It is brightened here so you can see it.',by:MM},
deimos:{n:'Deimos',s:.72,lon:-20,lat:8,tint:[1,.93,.86],c:'Its true shape, measured from spacecraft pictures. Smoother than Phobos. Where the map looks soft, the photographs were poor. It is brightened here so you can see it.',by:MM},
milkyway:{n:'Milky Way',s:1,vol:1,lon:0,lat:32,tag:'Simulation',c:"Our own galaxy, about 100,000 light-years wide. No one has seen it from outside, so its face is an artist's map drawn from star surveys. The thickness is modeled.",by:['Face: NASA/JPL-Caltech/R. Hurt. Modeled in 3-D by Zenith','','https://images.nasa.gov/details/PIA10748']},
andromeda:{n:'Andromeda',s:1,vol:1,lon:0,lat:13,roll:24.5,tag:'Simulation',c:'It opens the way we see it, tipped 77 degrees. Its face is unrolled from an ultraviolet photo, so the fine detail is smoothed. The yellow center and the thickness are modeled.',by:['Face: NASA/JPL-Caltech, GALEX. Modeled in 3-D by Zenith','','https://images.nasa.gov/details/PIA15416']},
whirlpool:{n:'Whirlpool',s:1,vol:1,lon:0,lat:85,tag:'Simulation',c:'We see this one face-on, and its face is a real Hubble photo. Turn it sideways: the small yellow galaxy is not attached. It is passing behind. How far behind is a guess here.',by:['Face: NASA, ESA, S. Beckwith (STScI) and the Hubble Heritage Team. Modeled in 3-D by Zenith','','https://commons.wikimedia.org/wiki/File:Messier51_sRGB.jpg']},
sombrero:{n:'Sombrero',s:1,vol:1,lon:0,lat:6,tag:'Simulation',c:'It opens the way we see it, 6 degrees from edge-on. Nobody has seen its face, so that part is imagined. Infrared pictures did show that the dark brim is a ring of dust.',by:['Modeled in 3-D by Zenith. Compare the Hubble photo','','https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-104/']},
cartwheel:{n:'Cartwheel',s:1,vol:1,lon:0,lat:48,roll:-102.8,tag:'Simulation',c:'A smaller galaxy punched through the middle and sent rings outward, like a stone in a pond. The face is a real Hubble photo with the tilt removed. The thickness is modeled.',by:['Face: ESA/Hubble and NASA. Modeled in 3-D by Zenith','by4','https://commons.wikimedia.org/wiki/File:Cartwheel_Galaxy.jpg']},
ring:{n:'Ring Nebula',s:1,vol:1,lon:0,lat:84,tag:'Simulation',c:'It opens the way we see it, straight down the middle. Turn it sideways. The blue gas is shaped like a football, and the ring wraps around its waist. The fine texture is invented.',by:['Modeled in 3-D by Zenith from NASA\'s Hubble findings','','https://science.nasa.gov/missions/hubble/hubble-reveals-the-ring-nebulas-true-shape/']},
helix:{n:'Helix Nebula',s:1,vol:1,lon:0,lat:0,tag:'Simulation',c:"From Earth it looks like an eye. Hubble's team found two disks of gas, nearly at right angles. Turn it until you can pick them apart. The fine texture is invented.",by:['Modeled in 3-D by Zenith from NASA\'s Hubble findings','','https://science.nasa.gov/missions/hubble/a-new-twist-on-an-old-nebula']},
crab:{n:'Crab Nebula',s:1,vol:1,lon:0,lat:0,tag:'Simulation',c:'The wreck of a star seen exploding in 1054. A cage of gas strands surrounds a blue glow, and the crushed core at the center powers it all. The strands are placed by chance, not mapped.',by:['Modeled in 3-D by Zenith after NASA\'s own 3-D visualization','','https://chandra.si.edu/photo/2020/crab3d/']},
homunculus:{n:'Homunculus Nebula',s:1,vol:1,lon:0,lat:0,tag:'Simulation',c:'Two huge bubbles of gas and dust, thrown off by the star Eta Carinae in the 1800s. The cloud is about a light-year long and still growing. A ragged skirt spreads from the middle.',by:['Modeled in 3-D by Zenith after NASA Goddard\'s shape study','','https://svs.gsfc.nasa.gov/11568']},
orion:{n:'Orion Nebula',s:1,vol:1,lon:0,lat:0,tag:'Simulation',c:'Bright young stars have carved a bowl into a dark cloud, and we look into the open side. The picture is a real Hubble photo, wrapped on a modeled bowl. From behind you see only cloud.',by:['Photo: NASA, ESA, M. Robberto (STScI/ESA) and the Hubble Orion Treasury Team. Modeled in 3-D by Zenith','','https://commons.wikimedia.org/wiki/File:Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg']},
near:{n:'The nearest stars',map:'near',lon:-28,lat:22,tag:'Stars',c:'',by:['OpenStax Astronomy and the HYG star database (CC BY-SA 4.0). Sky: ESO/S. Brunier, O. Frohn','','https://openstax.org/books/astronomy/pages/i-the-nearest-stars-brown-dwarfs-and-white-dwarfs']},
web:{n:'The great clusters',map:'web',lon:35,lat:24,tag:'Galaxies',c:'',by:['2MASS Redshift Survey, Huchra and others, with distances from the NANOGrav galaxy catalog','','https://github.com/nanograv/nanograv_galaxy_catalog_2MRS']},
lg:{n:'The Local Group',map:1,lon:31,lat:24,tag:'Positions',c:'',by:['Local Volume Database, A. B. Pace','','https://github.com/apace7/local_volume_database']},
bh:{n:'Black hole',sim:1,lon:0,lat:9,tag:'Simulation',c:'A simulation, not a photo. Your phone bends each ray of light around a black hole that does not spin. The disk is flat. The arch over the top is its far side, seen because gravity bends that light up and over. The colors and stars are invented.',by:['worked out by Zenith. See NASA Goddard\'s own version','','https://svs.gsfc.nasa.gov/13326/']},
io:{n:'Io',s:.84,lon:100,lat:5,c:'From Voyager and Galileo. The dark dots are volcanoes.',by:N3('NASA/JPL/USGS')},
europa:{n:'Europa',s:.76,lon:85,lat:-5,c:'From Voyager and Galileo, with the contrast raised to bring out the cracks in the ice.',by:['USGS Astrogeology, from Voyager and Galileo data. Color tint added','','https://commons.wikimedia.org/wiki/File:Europa_Voyager_GalileoSSI_global_mosaic.jpg']},
ganymede:{n:'Ganymede',s:1,lon:-20,lat:10,c:'The largest moon there is, from Voyager, Galileo and Juno. The contrast is raised a little.',by:GL_JP},
callisto:{n:'Callisto',s:.94,lon:-60,lat:10,c:'From Voyager and Galileo. Nearly every bright dot is a crater.',by:['USGS Astrogeology, from Voyager and Galileo data. Color tint added','','https://commons.wikimedia.org/wiki/File:Callisto_USGS_map.jpg']},
titan:{n:'Titan',s:1,lon:-20,lat:15,rim:[1,.65,.25,.5],c:'The ground beneath the haze, from 9,873 Cassini pictures taken in infrared light. The orange is added. The black shapes near the north pole are seas.',by:nasa('PIA22770','NASA/JPL-Caltech/University of Arizona')},
rhea:{n:'Rhea',s:.7,lon:40,lat:5,c:SCH,by:CASS('PIA18438')},
iapetus:{n:'Iapetus',s:.68,lon:-15,lat:5,c:'One half bright, one half dark, and no trick of the light. '+SCH,by:CASS('PIA18436')},
dione:{n:'Dione',s:.62,lon:-70,lat:5,c:'The pale streaks are cliffs of ice. '+SCH,by:CASS('PIA18434')},
tethys:{n:'Tethys',s:.6,lon:50,lat:15,c:'The giant ring is Odysseus Crater. '+SCH,by:CASS('PIA18439')},
enceladus:{n:'Enceladus',s:.5,lon:-60,lat:-45,c:'The blue-green cracks near the south pole are where the water sprays out. '+SCH,by:CASS('PIA18435')},
mimas:{n:'Mimas',s:.46,lon:62,lat:5,c:'The huge bowl is Herschel Crater. '+SCH,by:CASS('PIA18437')},
titania:{n:'Titania',s:1,lon:0,lat:-40,c:V2,by:N3('NASA/JPL/USGS')},
oberon:{n:'Oberon',s:.97,lon:0,lat:-40,c:V2,by:N3('NASA/JPL/USGS')},
umbriel:{n:'Umbriel',s:.8,lon:-60,lat:-40,c:V2,by:N3('NASA/JPL/USGS')},
ariel:{n:'Ariel',s:.8,lon:-30,lat:-40,c:V2,by:N3('NASA/JPL/USGS')},
miranda:{n:'Miranda',s:.55,lon:40,lat:-50,c:V2,by:N3('NASA/JPL/USGS')},
triton:{n:'Triton',lon:0,lat:-20,c:'From Voyager 2, August 1989, in enhanced color. The gray grid in the north was in darkness.',by:nasa('PIA18668','NASA/JPL-Caltech/Lunar and Planetary Institute')},
charon:{n:'Charon',lon:0,lat:25,c:'From New Horizons, July 2015. One side is sharp because the spacecraft flew past only once. The gray grid was in darkness.',by:nasa('PIA19866','NASA/Johns Hopkins APL/Southwest Research Institute')}
};
/* which stop shows what: one globe you can turn on the page, or a row of moons to tap */
const SPIN={mercury:'mercury',venus:'venus',earth:'earth',moon:'moon',mars:'mars',jupiter:'jupiter',saturn:'saturn',uranus:'uranus',neptune:'neptune',neptunemoons:'triton',pluto:'pluto',plutomoons:'charon'};
/* simulations that sit below the introduction: one to turn in place, or a row to tap */
const LG={h:'How far apart are they?',one:'lg',hint:'Tap for full screen, then tap any galaxy to measure from it.',note:'Every dot is a real galaxy in its measured place. Triangulum is drawn as a plain glow. The three big ones are drawn to the same scale as the gaps between them. The grid is the flat plane of our own galaxy, with a ring every million light-years.'};
const SUN={uv:0};
/* the 6-foot person beside spacecraft. Remembered on this phone. */
const MAN={on:false,t:-1e4,set(v){if(v===this.on)return;this.on=v;this.t=performance.now();if(matchMedia('(prefers-reduced-motion:reduce)').matches)this.t-=1e3;try{localStorage.setItem('zenith.person',v?'1':'')}catch(e){}this.poke?.();dispatchEvent(new Event('person'))}};try{MAN.on=localStorage.getItem('zenith.person')==='1'}catch(e){}
const manBtn=()=>`<button class="man" aria-pressed="${MAN.on}" style="--c:#ff9a40"><i></i>6-foot person</button>`;
GLOBES.moonhd={...GLOBES.moon};
GLOBES.sun3={n:'The Sun',sim:2,lon:0,lat:7,tag:'Simulation',c:'Ordinary light shows the bubbling surface and its dark, cooler spots. Ultraviolet shows the hot gas above it, looped along lines of magnetism. The equator turns in about 25 days, the poles in about 36, sped up here to one turn every two and a half minutes. Spots are placed by chance. The color is added.',by:['Modeled in 3-D by Zenith. See the real Sun today','','https://sdo.gsfc.nasa.gov/data/']};
const SIMS={sun:[{h:'Spin the Sun',one:'sun3',hint:'Tap for full screen, then switch between ordinary and ultraviolet light.',note:'A simulation, not a photo. The spin follows the real Sun: faster at the equator than at the poles. The spots and loops are placed by chance, and the grain is drawn far too large so you can see it move.'}],blackholes:[{h:'Spin one yourself',one:'bh',hint:'Tap for full screen, then drag up and down to tilt it.',note:'A simulation, not a photo. Your phone bends every ray of light around the hole. The colors and stars are invented.'}],
galaxies:[{h:'Spin a galaxy',row:['milkyway','andromeda','whirlpool','sombrero','cartwheel'],note:'Simulations built from real pictures and measurements. Each caption says what is known and what is modeled.'},LG],
intergalactic:[LG,{h:'Zoom out: the great clusters',one:'web',tile:'Zoom out from the Local Group to 42,000 galaxies.',note:'Every dot is a real galaxy. Gold marks the crowded places, blue the lonely ones. The dark wedges are not empty: our own galaxy blocks the view there. The map also thins toward the edges, because only bright galaxies show up from that far. Distances to clusters are good to roughly 10 percent. Inside a cluster the depth of each galaxy cannot be measured, so there they are spread to match the width.'}],
interstellar:[{h:'Who lives next door?',one:'near',hint:'Tap for full screen, then tap any star to measure from it.',note:'The 28 nearest star systems, in their measured places. Colors follow the kind of star, and the dots are far bigger than the stars would be. The grid is the flat plane of our galaxy, with rings at 5 and 10 light-years. Zoom out for stars you know by name.'}],
nebulae:[{h:'Spin a nebula',row:['ring','helix','crab','homunculus','orion'],note:'Simulations based on published studies of their 3-D shapes. Each caption says what is known and what is invented.'}]};
const MOONS={marsmoons:['phobos','deimos'],jupitermoons:['io','europa','ganymede','callisto'],saturnmoons:['titan','rhea','iapetus','dione','tethys','enceladus','mimas'],uranusmoons:['titania','oberon','umbriel','ariel','miranda']};

const Globe=(()=>{
  const FS=`#version 300 es
precision highp float;uniform sampler2D T,G;uniform mat3 M;uniform vec2 S;uniform float r,f,k;uniform vec4 rim;out vec4 o;
uniform vec3 L;uniform float hd;const float A=1.236,B=2.327;
vec4 ring(vec3 q){float d=length(q.xz);if(d<A||d>B)return vec4(0);vec4 c=texture(G,vec2((d-A)/(B-A),.5));return c;}
void main(){vec2 p=(gl_FragCoord.xy-S*.5)/r;vec3 O=vec3(p,0)*M,D=vec3(0,0,-1)*M,l=L*M,q=vec3(1.,1./f,1.),a=O*q,b=D*q;
 float bb=dot(b,b),ab=dot(a,b),h=ab*ab-bb*(dot(a,a)-1.),e=clamp(h/max(fwidth(h),1e-5)+.5,0.,1.);
 float t=(-ab-sqrt(max(h,0.)))/bb;vec3 P=O+D*t,u=normalize(P*q),n=normalize(P*q*q);
 float x=atan(u.x,u.z)/6.2831853+.5,y=.5-asin(clamp(u.y,-1.,1.))/3.14159265,x2=fract(x+.5)-.5;
 vec2 dx=vec2(dFdx(x),dFdx(y)),dy=vec2(dFdy(x),dFdy(y)),ex=vec2(dFdx(x2),dFdx(y)),ey=vec2(dFdy(x2),dFdy(y));
 if(abs(ex.x)<abs(dx.x))dx=ex;if(abs(ey.x)<abs(dy.x))dy=ey;
 vec3 c=textureGrad(T,vec2(x,y),clamp(dx,-.02,.02),clamp(dy,-.02,.02)).rgb;
 float g=dot(n,l),z=clamp(-dot(n,D),0.,1.),w=mix(smoothstep(-.35,.85,g),smoothstep(-.10,.42,g)*(.55+.45*max(g,0.)),hd);
 if(k>.5&&l.y*P.y<0.){vec3 s=P-l*(P.y/l.y);w*=1.-.6*ring(s).a;}
 c*=mix(mix(.2,.10,hd),mix(1.13,1.3,hd),w);c+=rim.rgb*rim.a*pow(1.-z,2.6)*(.25+.75*w);vec4 R=vec4(min(c,1.),1.)*e;
 if(k>.5){float tr=-O.y/D.y;vec3 Q=O+D*tr;vec4 v=ring(Q);float pl=dot(Q,l);vec3 m=(Q-l*pl);float sh=pl<0.?smoothstep(.93,1.02,length(m*vec3(1.,1.06,1.))):1.;
  vec4 V=vec4(v.rgb*mix(.12,1.,sh),1.)*v.a;R=(e<.01||tr<t)?V+R*(1.-V.a):R+V*(1.-R.a);}
 o=R;}`;
  let g,cv,P,U={},tex={},mini={},ringT;const LIT=[-.5,.46,.733];
  function init(){if(g!==undefined)return g;cv=document.createElement('canvas');g=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,depth:true})||null;if(!g)return g;
    const s=(t,c)=>{const x=g.createShader(t);g.shaderSource(x,c);g.compileShader(x);return x};P=g.createProgram();
    g.attachShader(P,s(g.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}'));g.attachShader(P,s(g.FRAGMENT_SHADER,FS));g.linkProgram(P);
    if(!g.getProgramParameter(P,g.LINK_STATUS)){console.warn(g.getProgramInfoLog(P));return g=null}
    RP=g.createProgram();g.attachShader(RP,s(g.VERTEX_SHADER,RV));g.attachShader(RP,s(g.FRAGMENT_SHADER,RF));g.linkProgram(RP);if(!g.getProgramParameter(RP,g.LINK_STATUS)){console.warn(g.getProgramInfoLog(RP));return g=null}for(const n of['M','S','r','tint','L'])RU[n]=g.getUniformLocation(RP,n);
    g.useProgram(P);for(const n of['T','G','M','S','r','f','k','rim','L','hd'])U[n]=g.getUniformLocation(P,n);g.uniform1i(U.T,0);g.uniform1i(U.G,1);
    cv.addEventListener('webglcontextlost',()=>{g=undefined;tex={};mini={};ringT=null;rocks={};BP=SP=MP=null;VP={};meshes={};cube=null;YP=null;WP=null;StandGL.reset()});return g}
  /* Phobos and Deimos are not balls, so they are drawn from their measured shapes instead */
  const RV=`#version 300 es
in vec3 p,n;in vec2 t;uniform mat3 M;uniform vec2 S;uniform float r;out vec3 N;out vec2 v;void main(){vec3 q=M*p;N=M*n;v=t;gl_Position=vec4(q.xy*2.*r/S,-q.z*.5,1);}`,RF=`#version 300 es
precision highp float;in vec3 N;in vec2 v;uniform sampler2D T;uniform vec3 tint,L;out vec4 o;void main(){float g=dot(normalize(N),L),w=smoothstep(-.12,.95,g);vec3 c=texture(T,v).rgb*tint;o=vec4(min(c*mix(.07,1.5,w),1.),1);}`;
  let RP,RU={},rocks={};
  function rock(id){if(rocks[id])return rocks[id];const W=SHAPES.w,H=SHAPES.h,b=atob(SHAPES[id]),R=(i,j)=>{const k=2*(j*W+(i+W)%W);return(b.charCodeAt(k)|b.charCodeAt(k+1)<<8)/65535},P=(i,j)=>{const a=(i/W-.5)*2*Math.PI,l=(.5-j/(H-1))*Math.PI,q=R(i,j),c=Math.cos(l)*q;return[c*Math.sin(a),Math.sin(l)*q,c*Math.cos(a)]};
    const V=[],I=[],sum=new Float32Array((W+1)*H*3),pos=[];for(let j=0;j<H;j++)for(let i=0;i<=W;i++)pos.push(P(i,j));
    for(let j=0;j<H-1;j++)for(let i=0;i<W;i++){const A=j*(W+1)+i,B=A+1,C=A+W+1,D=C+1;for(const t of[[A,C,B],[B,C,D]]){I.push(...t);const[x,y,z]=t.map(k=>pos[k]),e=y.map((q,k)=>q-x[k]),f=z.map((q,k)=>q-x[k]),m=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];for(const k of t)for(let c=0;c<3;c++)sum[k*3+c]+=m[c]}}
    for(let j=0;j<H;j++)for(let c=0;c<3;c++){const a=(j*(W+1))*3+c,z=a+W*3;sum[a]=sum[z]=sum[a]+sum[z]}
    for(const j of[0,H-1])for(let c=0;c<3;c++){let q=0;for(let i=0;i<=W;i++)q+=sum[(j*(W+1)+i)*3+c];for(let i=0;i<=W;i++)sum[(j*(W+1)+i)*3+c]=q}
    pos.forEach((p,k)=>{const n=[sum[k*3],sum[k*3+1],sum[k*3+2]],h=Math.hypot(...n)||1;V.push(...p,...n.map(x=>x/h),(k%(W+1))/W,Math.floor(k/(W+1))/(H-1))});
    const vao=g.createVertexArray();g.bindVertexArray(vao);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);[['p',3,0],['n',3,12],['t',2,24]].forEach(([k,c,o])=>{const l=g.getAttribLocation(RP,k);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,c,g.FLOAT,false,32,o)});
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),g.STATIC_DRAW);g.bindVertexArray(null);return rocks[id]={vao,n:I.length}}
  const pic=async src=>{const i=new Image();i.src=src;await i.decode();return i};
  function up(i,wrap){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,wrap?g.REPEAT:g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
    if(wrap){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const x=g.getExtension('EXT_texture_filter_anisotropic');if(x)g.texParameterf(g.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,8)}else g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);return t}
  /* The black hole. Each pixel's ray is followed backward through curved space (Schwarzschild, no spin), in units of the horizon's radius.
     A thin disk runs from 3 to 10. Its brightness carries the Doppler boost and gravity's dimming. The gas pattern, colors and stars are invented. */
  const BF=`#version 300 es
precision highp float;uniform mat3 M;uniform vec2 S;uniform float r,t;out vec4 o;
float H(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float N(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(H(i),H(i+vec3(1,0,0)),f.x),mix(H(i+vec3(0,1,0)),H(i+vec3(1,1,0)),f.x),f.y),mix(mix(H(i+vec3(0,0,1)),H(i+vec3(1,0,1)),f.x),mix(H(i+vec3(0,1,1)),H(i+vec3(1,1,1)),f.x),f.y),f.z);}
float gas(float R,float a,float s){vec2 c=vec2(cos(a),sin(a));return .5*N(vec3(c*2.2,R*2.3+s))+.32*N(vec3(c*5.,R*6.+s))+.18*N(vec3(c*9.,R*14.+s));}
vec3 sky(vec3 d){vec3 c=vec3(0);for(int k=0;k<2;k++){float q=k==0?24.:46.;vec3 p=d*q,i=floor(p);float h=H(i+7.*float(k));if(h>.8){vec3 s=normalize(i+.25+.5*vec3(H(i+3.),H(i+5.),H(i+9.)))*q;float z=length(p-s)/(q*.0021);c+=mix(vec3(1,.82,.65),vec3(.72,.84,1),H(i+11.))*exp(-z*z)*(h-.78)*(k==0?6.:3.);}}
 float b=dot(d,normalize(vec3(.35,.8,-.45)));float m=exp(-b*b*14.);return c+m*vec3(.10,.085,.105)*(.35+N(d*5.)*.7+N(d*13.)*.35)*.9;}
void main(){vec2 p=(gl_FragCoord.xy-S*.5)/r;vec3 x=vec3(0,0,26.)*M,v=normalize(vec3(p*.43,-1.))*M;vec3 L=cross(x,v);float h2=dot(L,L),R=26.,A=1.,big=0.;vec3 c=vec3(0),a=-1.5*h2*x/pow(R,5.);
 for(int i=0;i<170;i++){float h=R*(R>11.?.16:.075);vec3 y=x+v*h+.5*a*h*h;float Q=length(y);vec3 b=-1.5*h2*y/(Q*Q*Q*Q*Q);v+=.5*(a+b)*h;
  if(x.y*y.y<0.){vec3 q=mix(x,y,x.y/(x.y-y.y));float d=length(q.xz);if(d>2.9&&d<10.2){float w=sqrt(.5/(d*d*d)),ph=atan(q.x,q.z),T=70.,u=t/T,f1=fract(u),f2=fract(u+.5);
    float n=mix(gas(d,ph-w*f1*T,floor(u)*17.),gas(d,ph-w*f2*T,floor(u+.5)*17.+8.),abs(2.*f1-1.));
    float g=sqrt(1.-1.5/d)/(1.+w*dot(cross(q,normalize(v)),vec3(0,1,0)));
    float F=max(0.,1.-sqrt(2.95/d))/(d*d*d)*430.,e=smoothstep(2.9,3.3,d)*smoothstep(10.2,7.,d);
    float I=pow(F,.62)*g*g*g*(.25+2.4*n*n);c+=A*e*(1.-exp(-I*vec3(3.4,1.4,.42)));A*=1.-e*clamp(.55+.8*n,0.,.96);}}
  x=y;a=b;R=Q;if(R<1.03){A=0.;break;}if(R>27.&&dot(x,v)>0.||A<.02)break;}
 if(R<2.)A=0.;c+=A*sky(normalize(v));o=vec4(min(c,1.),1);}`;
  let BP,BU={},Q=1.6;
  function hole(){if(BP)return true;const s=(k,c)=>{const x=g.createShader(k);g.shaderSource(x,c);g.compileShader(x);return x};const q=g.createProgram();g.attachShader(q,s(g.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}'));g.attachShader(q,s(g.FRAGMENT_SHADER,BF));g.linkProgram(q);if(!g.getProgramParameter(q,g.LINK_STATUS)){console.warn(g.getProgramInfoLog(q));return false}for(const n of['M','S','r','t'])BU[n]=g.getUniformLocation(q,n);BP=q;return true}
  /* galaxies and nebulae: one small program each */
  let VP={},cube;
  /* The Sun. Spots, loops and texture are made up on the phone; the spin is real: about 25 days at the equator, slower toward the poles. */
  const SF=`#version 300 es
precision highp float;precision highp sampler3D;uniform sampler3D V;uniform mat3 M;uniform vec2 S;uniform float r,t,uv;uniform vec4 P[10];uniform vec3 Q[10];out vec4 o;
float H(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float N(vec3 p){return textureLod(V,p,0.).r;}
float rg(float n){return 1.-abs(2.*n-1.);}
vec3 roty(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x-s*p.z,p.y,s*p.x+c*p.z);}
float LT;vec3 body(vec3 n,float f){float w=(.0024-.0052*n.y*n.y);return roty(n,.013963*t+w*(f-.5)*300.);}
void main(){vec2 p=(gl_FragCoord.xy-S*.5)/r*1.36;float b=dot(p,p),R=sqrt(b);vec3 O=vec3(p,0)*M,d=vec3(0,0,-1)*M;vec3 c=vec3(0);float aa=1.36/r,disk=1.-smoothstep(1.-aa,1.+aa,R);
 float u=t/300.,f1=fract(u),f2=fract(u+.5),k=abs(2.*f1-1.);
 if(b<1.+2.*aa){float mu=sqrt(max(1.-b,0.));vec3 n=normalize(vec3(p,mu))*M,a1=body(n,f1)+floor(u)*.37,a2=body(n,f2)+floor(u+.5)*.61;float un=0.,pn=0.,near=0.,wob=(N(n*5.)-.5)*.018;
  for(int i=0;i<10;i++){float g=P[i].w;if(g<.01)continue;vec3 e=n-P[i].xyz,e2=n-normalize(P[i].xyz+Q[i]*g*2.6);float q=length(e)+wob,q2=length(e2)+wob;pn=max(pn,max(smoothstep(g,g*.82,q),smoothstep(g*.7,g*.55,q2)));un=max(un,max(smoothstep(g*.52,g*.38,q),smoothstep(g*.32,g*.2,q2)));near=max(near,exp(-min(dot(e,e),dot(e2,e2))/(g*g*9.+.002)));}
  if(uv<.5){float gr=mix(N(a1*2.6+vec3(0,t*.004,0)),N(a2*2.6+vec3(0,t*.004,0)),k),g2=mix(N(a1*1.05),N(a2*1.05),k),I=(.36+.64*pow(mu,.62))*(.90+.26*(gr-.5)*smoothstep(0.,.5,mu)+.10*(g2-.5));
   I+=near*(1.-mu)*.16*(.4+rg(g2));I*=1.-.40*pn-.50*un;c=mix(vec3(.72,.18,.02),mix(vec3(1.,.46,.07),vec3(1.,.76,.30),smoothstep(.45,1.,I)),smoothstep(.0,.6,I))*(.25+.85*I);}
  else{float m1=mix(N(a1*.55),N(a2*.55),k),m2=mix(N(a1*1.6),N(a2*1.6),k),m3=mix(N(a1*3.4+t*.002),N(a2*3.4+t*.002),k),hole=smoothstep(.62,.9,abs(n.y)+(m1-.5)*.3);
   float I=(.20+.26*pow(rg(m2),2.)*(.3+m1)+.34*m3*m1+.40*max(m1-.45,0.)*rg(m3))*(1.-.62*hole)+near*(.55+.6*m3);I*=1.+.55*pow(1.-mu,2.2);c=vec3(1.05,.64,.17)*I;c+=vec3(.5,.45,.3)*max(I-.75,0.);}
  c*=disk;}
 if(uv>.5&&b<2.2){float zf=b<1.?sqrt(1.-b):-sqrt(max(1.75-b,0.)),z0=sqrt(max(1.75-b,0.)),nst=b<1.?18.:34.,ds=(z0-zf)/nst,j=H(gl_FragCoord.xy);float E=0.,L=0.;
  for(float i=0.;i<nst;i++){vec3 x=vec3(p,z0-(i+j)*ds)*M;float q=length(x),h=q-1.;if(h<0.)break;vec3 n=x/q;float w=N(body(n,.5)*.8+vec3(h*.4));E+=ds*exp(-h/.085)*(.25+1.5*w*w)*(1.-.75*smoothstep(.6,.92,abs(n.y)))*1.5+ds*exp(-h/.3)*.09;
   for(int s=0;s<10;s++){float g=P[s].w;if(g<.01||dot(n,P[s].xyz)<.90)continue;vec3 A=Q[s],B=cross(P[s].xyz,A),C=normalize(P[s].xyz+A*g*1.3);float a=dot(n-C,A),bb=dot(n-C,B)+h*.25*(N(C*3.)-.5)*2.,e=sqrt(a*a+h*h*.8)/(g*1.35);
    if(e>3.4)continue;float str=pow(.5+.5*sin(e*8.+3.*sin(bb/g*1.9)),4.)*(.3+.7*pow(.5+.5*sin(bb/g*7.+e*2.),2.));L+=ds*str*exp(-bb*bb/(g*g*(1.1+e*.5)))*smoothstep(.25,.6,e)*smoothstep(3.4,2.2,e)*exp(-h/.16)*30.;}}
  c+=vec3(1.05,.62,.18)*E*(b<1.?.35:1.)+vec3(1.2,.86,.38)*L*(b<1.?.55:1.);}
 if(uv<.5)c+=vec3(1.,.5,.14)*(1.-disk)*(.42*exp(-(R-1.)*26.)+.10*exp(-(R-1.)*7.));
 c=1.-exp(-c*(uv>.5?1.35:1.9));o=vec4(c,max(disk,max(c.r,max(c.g,c.b))));}`;
  let SP,SU={};
  const mkcube=()=>{if(cube)return;cube=g.createTexture();g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_3D,cube);g.texImage3D(g.TEXTURE_3D,0,g.R8,48,48,48,0,g.RED,g.UNSIGNED_BYTE,noiseCube(48));for(const p of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_3D,p,g.LINEAR);for(const p of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T,g.TEXTURE_WRAP_R])g.texParameteri(g.TEXTURE_3D,p,g.REPEAT)};
  const prog=(vs,fs,at)=>{const s=(k,c)=>{const x=g.createShader(k);g.shaderSource(x,c);g.compileShader(x);return x},q=g.createProgram();g.attachShader(q,s(g.VERTEX_SHADER,vs));const f=s(g.FRAGMENT_SHADER,fs);g.attachShader(q,f);(at||[]).forEach((n,i)=>g.bindAttribLocation(q,i,n));g.linkProgram(q);if(!g.getProgramParameter(q,g.LINK_STATUS)){console.warn(g.getShaderInfoLog(f),g.getProgramInfoLog(q));return null}return q};
  function sunMake(){if(SP)return true;SP=prog('#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}',SF);if(!SP)return false;mkcube();for(const n of['M','S','r','t','uv','P','Q','V'])SU[n]=g.getUniformLocation(SP,n);return true}
  /* each spot group is born, drifts with its latitude, and fades */
  function spots(t){const P=[],Q=[];for(let i=0;i<10;i++){const u=t/300+i*.1+(i%2)*.5,f=u%1,n=Math.floor(u),h=k=>{const x=Math.sin((i*37.7+n*91.3+k*12.9)*7.13)*43758.5453;return x-Math.floor(x)},la=(i%2?1:-1)*(.12+.36*h(1)),y=Math.sin(la),w=.0024-.0052*y*y,lo=h(2)*6.2832+i*2.4+.013963*t+w*(f-.5)*300,c=Math.cos(la),g=(.030+.045*h(3)*h(4)+.012)*Math.min(1,Math.sin(f*Math.PI)*2.2);
    P.push(c*Math.sin(lo),y,c*Math.cos(lo),g);const e=[Math.cos(lo),(i%2?-1:1)*.14,-Math.sin(lo)],m=Math.hypot(...e);Q.push(...e.map(v=>v/m))}return[P,Q]}
  /* spacecraft: a lit solid model, colors stored with each corner */
  const MV=`#version 300 es
in vec3 p,n,c;uniform mat3 M;uniform vec2 S;uniform float r,K,D;uniform vec3 T;out vec3 N,C;out vec3 X;void main(){vec3 q=M*p*K+T;N=M*n;C=c;X=q;gl_Position=vec4(q.xy*2.*r/S,-q.z*D,1);}`,MF=`#version 300 es
precision highp float;in vec3 N,C,X;out vec4 o;void main(){vec3 n=normalize(N);if(n.z<0.)n=-n;vec3 L=normalize(vec3(-.45,.62,.64)),h=normalize(L+vec3(0,0,1));float g=max(dot(n,L),0.),s=pow(max(dot(n,h),0.),38.),f=pow(1.-n.z,3.);vec3 a=pow(C,vec3(2.2))*.78;a=max(a,vec3(.012));
 vec3 c=a*(g*1.25+mix(vec3(.10,.11,.15),vec3(.30,.33,.42),n.y*.5+.5)*.75+max(dot(n,normalize(vec3(.8,-.3,.35))),0.)*vec3(.16,.18,.26))+s*.16+f*vec3(.05,.07,.11);o=vec4(pow(min(c,1.),vec3(1./2.2)),1);}`;
  let MP,MU={},meshes={};
  async function mesh(id){id=GLOBES[id]?.mesh||id;if(meshes[id])return;const b=await(await fetch(`craft/${id}.bin`)).arrayBuffer();if(!init())throw 0;if(!MP){MP=prog(MV,MF);if(!MP)throw 0;for(const n of['M','S','r','K','D','T'])MU[n]=g.getUniformLocation(MP,n)}
    const[nv,ni]=new Uint32Array(b,0,2),big=nv>65535,vao=g.createVertexArray();g.bindVertexArray(vao);const vb=g.createBuffer(),ib=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,new Uint8Array(b,16,nv*16),g.STATIC_DRAW);
    [['p',g.SHORT,0],['n',g.BYTE,8],['c',g.UNSIGNED_BYTE,12]].forEach(([k,t,o])=>{const l=g.getAttribLocation(MP,k);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,3,t,true,16,o)});g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint8Array(b,16+nv*16,ni*(big?4:2)),g.STATIC_DRAW);g.bindVertexArray(null);
    const k=Object.keys(meshes).filter(x=>x!=='human');if(k.length>3){const m=meshes[k[0]];g.deleteVertexArray(m.vao);g.deleteBuffer(m.vb);g.deleteBuffer(m.ib);delete meshes[k[0]]}meshes[id]={vao,vb,ib,fit:new Float32Array(b,8,1)[0],n:ni,t:big?g.UNSIGNED_INT:g.UNSIGNED_SHORT}}
  async function cloud(id){const v=VOLS[id],img=v.tex&&!tex[id]?await pic(`maps/${id}.webp`):null;if(!init())throw 0;
    mkcube();
    if(img){const k=Object.keys(tex);if(k.length>9){g.deleteTexture(tex[k[0]]);delete tex[k[0]]}g.activeTexture(g.TEXTURE0);const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,img);g.generateMipmap(g.TEXTURE_2D);for(const[p,q]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,p,q);tex[id]=t}
    if(!VP[v.p||id]){const s=(k,c)=>{const x=g.createShader(k);g.shaderSource(x,c);g.compileShader(x);return x},q=g.createProgram();g.attachShader(q,s(g.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}'));const fs=s(g.FRAGMENT_SHADER,v.fs);g.attachShader(q,fs);g.linkProgram(q);if(!g.getProgramParameter(q,g.LINK_STATUS)){console.warn(id,g.getShaderInfoLog(fs));throw 0}
      const u={};for(const n of['M','S','r','lod','T','V'])u[n]=g.getUniformLocation(q,n);g.useProgram(q);g.uniform1i(u.T,0);g.uniform1i(u.V,2);VP[v.p||id]={q,u}}}
  async function load(id){if(GLOBES[id].atom)return;if(GLOBES[id].sys)return SYS.load(id);if(FAR[GLOBES[id].map]){await skyLoad();if(GLOBES[id].map==='web')webRaw||=await fetch('maps/web.bin').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});return}if(GLOBES[id].map){LMAP.img.deep||=await pic('maps/deep.webp').catch(()=>null);for(const k of['mw','m31'])LMAP.img[k]||=await pic(`cut/lg-${k}.webp`);if(!LMAP.img.m33){const c=LMAP.img.m33=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=x.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,240,215,.95)');q.addColorStop(.35,'rgba(170,195,255,.6)');q.addColorStop(1,'rgba(110,140,230,0)');x.fillStyle=q;x.fillRect(0,0,128,128)}return}if(!init())throw 0;if(GLOBES[id].vol)return cloud(id);if(GLOBES[id].mesh)return mesh(id);if(GLOBES[id].sim===2){if(!sunMake())throw 0;return}if(GLOBES[id].sim){if(!hole())throw 0;return}if(tex[id])return;const[i,r]=await Promise.all([pic(`maps/${id}.webp`),GLOBES[id].rings&&!ringT?pic('maps/rings.png'):null]);if(!init())throw 0;
    const k=Object.keys(tex);if(k.length>3){g.deleteTexture(tex[k[0]]);delete tex[k[0]]}
    g.activeTexture(g.TEXTURE0);if(!tex[id])tex[id]=up(i,true);if(r)ringT=up(r,false)}
  /* The real sky. Stars come from a catalog at their measured places, brightness and color; the soft glow is a photograph of the Milky Way with its stars taken out.
     d9 turns the view into the app's axes (x and z lie in the plane of Earth's orbit). It turns with the view and never zooms, because stars are that far away. */
  const YV=`#version 300 es
in vec3 p;in vec2 q;uniform mat3 M;uniform vec2 F;uniform float d,b;out vec3 c;out float s;void main(){vec3 v=M*p;float m=q.x*8.6-1.6,f=pow(10.,-.4*(m-3.2)),e=q.y*2.4-.4;
 s=d*(1.8+4.6*pow(min(f,40.)/40.,.42));c=mix(mix(vec3(.66,.79,1.),vec3(1.,.97,.93),smoothstep(-.2,.55,e)),vec3(1.,.72,.45),smoothstep(.55,1.75,e))*clamp(.16+.78*pow(f,.5),0.,1.3)*b;
 gl_Position=v.z<-.05?vec4(v.xy/-v.z*F,0,1):vec4(3,3,0,1);gl_PointSize=s;}`,YF=`#version 300 es
precision highp float;in vec3 c;in float s;out vec4 o;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);o=vec4(c*(exp(-r*5.)*1.15)*step(r,1.),0);}`,
  YG=`#version 300 es
precision highp float;uniform sampler2D T;uniform mat3 M;uniform vec2 S,F;uniform float b;out vec4 o;void main(){vec2 n=gl_FragCoord.xy/S*2.-1.;vec3 v=normalize(vec3(n/F,-1.))*M;
 vec3 g=vec3(dot(v,vec3(-.002628,-.058194,.998302)),dot(v,vec3(.479493,.875984,.052325)),dot(v,vec3(-.877541,.478817,.025602)));vec2 u=vec2(.5-atan(g.y,g.x)/6.2831853,.5-asin(clamp(g.z,-1.,1.))/3.1415927);
 vec3 c=textureLod(T,u,0.).rgb;c=c*c*.55+c*.45;float e=smoothstep(0.,.10,1.-abs(n.y)),j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;
 o=vec4(vec3(.0157,.0196,.047)+c*b*e+j/255.,1);}`;
  let YP=null,YQ,YU={},skyTex,skyVao,skyN=0,skyRaw,skyAsk;
  const skyLoad=()=>skyAsk||=(async()=>{const[i,b]=await Promise.all([pic('maps/sky.webp'),fetch('maps/sky.bin').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})]);skyRaw=[i,b]})().catch(()=>{skyAsk=null});
  function skyMake(){if(YP)return true;{YP=prog(YV,YF,['p','q']);YQ=prog('#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}',YG);if(!YP||!YQ){YP=null;return false}for(const n of['M','F','d','b'])YU[n]=g.getUniformLocation(YP,n);for(const n of['T','M','S','F','b'])YU['g'+n]=g.getUniformLocation(YQ,n);
      g.activeTexture(g.TEXTURE0);skyTex=up(skyRaw[0],true);skyVao=g.createVertexArray();g.bindVertexArray(skyVao);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,skyRaw[1],g.STATIC_DRAW);[['p',3,g.SHORT,0],['q',2,g.UNSIGNED_BYTE,6]].forEach(([k,n,t,o])=>{const l=g.getAttribLocation(YP,k);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,t,true,8,o)});g.bindVertexArray(null);skyN=skyRaw[1].byteLength/8}return true}
  function sky(out,m,b,id){if(id)m=skyFor(id,m);const W=out.width,H=out.height,c=out.getContext('2d');c.globalCompositeOperation='source-over';c.globalAlpha=1;if(!skyRaw||!init()){skyLoad();c.fillStyle='#04050c';c.fillRect(0,0,W,H);return false}
    if(!skyMake())return false;
    if(cv.width<W||cv.height<H){cv.width=Math.max(W,cv.width);cv.height=Math.max(H,cv.height)}
    const h=Math.min(W,H)/2/.66,F=[2*h/W,2*h/H],M9=[0,1,2].flatMap(j=>m.map(r=>r[j]));g.viewport(0,0,W,H);
    g.useProgram(YQ);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,skyTex);g.uniform1i(YU.gT,0);g.uniformMatrix3fv(YU.gM,false,M9);g.uniform2f(YU.gS,W,H);g.uniform2f(YU.gF,...F);g.uniform1f(YU.gb,b);g.drawArrays(g.TRIANGLES,0,3);
    g.useProgram(YP);g.uniformMatrix3fv(YU.M,false,M9);g.uniform2f(YU.F,...F);g.uniform1f(YU.d,W/Math.max(1,out.clientWidth||W));g.uniform1f(YU.b,b);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.bindVertexArray(skyVao);g.drawArrays(g.POINTS,0,skyN);g.bindVertexArray(null);g.disable(g.BLEND);
    c.drawImage(cv,0,cv.height-H,W,H,0,0,W,H);return true}
  /* tens of thousands of galaxies as points of light, for the big map */
  let WP=null,WU,webRaw,webVao;
  const WV=`#version 300 es
in vec3 p;in vec2 q;uniform mat3 M;uniform vec3 Q;uniform vec2 S;uniform float s,D,d,R,z;out vec3 c;void main(){vec3 r=M*(p*R-Q);float k=D/max(.12*D,D-r.z);gl_Position=r.z>.86*D?vec4(3,3,0,1):vec4(r.xy*s*k*2./S,0,1);
 float w=q.y*q.y,b=(.20+.55*q.x)*clamp(k*k,.25,1.7)*mix(.62,1.,w);c=mix(mix(vec3(.30,.44,1.),vec3(.78,.70,.98),smoothstep(.15,.6,q.y)),vec3(1.,.80,.48),smoothstep(.55,.95,q.y))*b;gl_PointSize=d*(1.5+1.7*q.x*q.x)*clamp(pow(k,.7),.7,2.2)*clamp(pow(z,.18),.85,1.8);}`;
  function dots(out,m,Q,s,D,d,R,z){const W=out.width,H=out.height,c=out.getContext('2d');c.globalCompositeOperation='source-over';c.globalAlpha=1;c.fillStyle='#04050c';c.fillRect(0,0,W,H);if(!webRaw||!init())return false;
    if(!WP){WP=prog(WV,YF.replace('in float s;','').replace('exp(-r*5.)*1.15','exp(-r*4.)*1.25'),['p','q']);if(!WP)return false;WU=Object.fromEntries('M Q S s D d R z'.split(' ').map(n=>[n,g.getUniformLocation(WP,n)]));webVao=g.createVertexArray();g.bindVertexArray(webVao);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,webRaw,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.SHORT,true,8,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,2,g.UNSIGNED_BYTE,true,8,6);g.bindVertexArray(null)}
    if(cv.width<W||cv.height<H){cv.width=Math.max(W,cv.width);cv.height=Math.max(H,cv.height)}
    g.viewport(0,0,W,H);g.enable(g.SCISSOR_TEST);g.scissor(0,0,W,H);g.clearColor(.0157,.0196,.047,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.disable(g.SCISSOR_TEST);g.disable(g.DEPTH_TEST);g.useProgram(WP);g.uniformMatrix3fv(WU.M,false,[0,1,2].flatMap(j=>m.map(r=>r[j])));g.uniform3fv(WU.Q,Q);g.uniform2f(WU.S,W,H);g.uniform1f(WU.s,s);g.uniform1f(WU.D,D);g.uniform1f(WU.d,d);g.uniform1f(WU.R,R);g.uniform1f(WU.z,z);
    g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.bindVertexArray(webVao);g.drawArrays(g.POINTS,0,webRaw.byteLength/8);g.bindVertexArray(null);g.disable(g.BLEND);c.drawImage(cv,0,cv.height-H,W,H,0,0,W,H);return true}
  /* around a single world the direction is ours to pick: each opens on its own stretch of the Milky Way */
  const skyAt={},skyFor=(id,m)=>{let a=skyAt[id];if(a===undefined){let h=7;for(const x of id)h=(h*31+x.charCodeAt(0))%997;a=skyAt[id]=-GLOBES[id].lon*Math.PI/180+Math.PI+(h%2?1:-1)*(.35+h/997*.75)}const c=Math.cos(a),s=Math.sin(a);return m.map(r=>[r[0]*c+r[2]*s,r[1],-r[0]*s+r[2]*c])};
  const starry=id=>{const b=GLOBES[id];return!!b.sys||!b.vol&&!b.map&&!b.atom&&b.sim!==1&&b.sim!==true&&!NOSKY.has(id)};
  /* a light copy of a world's map, for when it is small on screen: there can be a dozen at once */
  async function small(id){const b=GLOBES[id];if(mini[id]||b.sim||!init())return;const[i,r]=await Promise.all([pic(`maps/${id}.webp`),b.rings&&!ringT?pic('maps/rings.png'):null]);const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,512,256);if(!init())return;g.activeTexture(g.TEXTURE0);if(!mini[id])mini[id]=up(c,true);if(r&&!ringT)ringT=up(r,false)}
  const size=(id,W,H)=>GLOBES[id].vol||GLOBES[id].map||GLOBES[id].atom||GLOBES[id].sim===2?Math.min(W,H)/2*.98:GLOBES[id].sim?Math.min(W,H*1.25)/2:GLOBES[id].rings?Math.min(W*.485/2.327,H*.47):Math.min(W,H)/2*.94;
  function draw(id,st,out){if(GLOBES[id].sys){st.more=SYS.draw(id,st,out);return true}if(GLOBES[id].atom){atomDraw(GLOBES[id].atom,st,out);return true}if(FAR[GLOBES[id].map]){st.more=farDraw(GLOBES[id].map,st,out);return true}if(GLOBES[id].map){st.more=lgDraw(st,out);return true}if(!init()||(GLOBES[id].vol?!VP[VOLS[id].p||id]||VOLS[id].tex&&!tex[id]:GLOBES[id].mesh?!meshes[GLOBES[id].mesh]:GLOBES[id].sim?!(GLOBES[id].sim===2?SP:BP):!(tex[id]||st.small&&mini[id])))return false;const W=out.width,H=out.height,b=GLOBES[id];if(cv.width<W||cv.height<H){cv.width=Math.max(W,cv.width);cv.height=Math.max(H,cv.height)}
    const cy=Math.cos(st.yaw),sy=Math.sin(st.yaw),cp=Math.cos(st.pitch),sp=Math.sin(st.pitch),z=(b.roll||0)*Math.PI/180,cz=Math.cos(z),sz=Math.sin(z);
    const X=[[cy,0,sy],[sp*sy,cp,-sp*cy],[-cp*sy,sp,cp*cy]],m=[X[0].map((v,i)=>cz*v-sz*X[1][i]),X[0].map((v,i)=>sz*v+cz*X[1][i]),X[2]];if(st.m)[0,1,2].forEach(i=>m[i]=st.m[i]);
    /* where the middle of the view sits on the model: st.c, in model radii. ox, oy: how far that moves the picture, in pixels. */
    const PX=size(id,W,H)*(st.zoom||1),cc=st.c||[0,0,0],ox=-(m[0][0]*cc[0]+m[0][1]*cc[1]+m[0][2]*cc[2])*PX,oy=-(m[1][0]*cc[0]+m[1][1]*cc[1]+m[1][2]*cc[2])*PX;st.px=PX;st.M=m;const back=!!st.sky&&(sky(out,m,.95,id),true);
    g.viewport(0,0,W,H);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);if(!b.sim&&!b.mesh){g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tex[id]||mini[id])}if(ringT){g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,ringT)}
    const u=b.sim?BU:b.tint?RU:U;if(b.vol){const{q,u}=VP[VOLS[id].p||id],R=size(id,W,H)*(st.zoom||1);g.useProgram(q);g.uniformMatrix3fv(u.M,false,[m[0][0],m[1][0],m[2][0],m[0][1],m[1][1],m[2][1],m[0][2],m[1][2],m[2][2]]);g.uniform2f(u.S,W+2*ox,H+2*oy);g.uniform1f(u.r,R);g.uniform1f(u.lod,Math.max(0,Math.log2(480/R)));g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_3D,cube);g.activeTexture(g.TEXTURE0);g.drawArrays(g.TRIANGLES,0,3);const c=out.getContext('2d');c.drawImage(cv,0,cv.height-H,W,H,0,0,W,H);return true}
    const M9=[m[0][0],m[1][0],m[2][0],m[0][1],m[1][1],m[2][1],m[0][2],m[1][2],m[2][2]],fin=()=>{const c=out.getContext('2d');if(!back)c.clearRect(0,0,W,H);c.drawImage(cv,0,cv.height-H,W,H,0,0,W,H);return true};
    if(b.mesh){const k=meshes[b.mesh],Z=st.zoom||1,q=PERSON.at[id.slice(2)],now=performance.now(),mul=v=>[0,1,2].map(r=>m[r][0]*v[0]+m[r][1]*v[1]+m[r][2]*v[2]);
      /* the person: grows in from the feet, and the view widens to hold both. Zooming in on a big craft drifts toward the person. */
      let e=q?Math.min(1,Math.max(0,(now-MAN.t)/450)):0;if(q&&!MAN.on)e=1-e;e=e*e*(3-2*e);if(e>0&&!meshes.human){e=0;if(!MAN.busy){MAN.busy=1;mesh('human').then(()=>{MAN.busy=0;MAN.t=performance.now();MAN.poke?.()},()=>MAN.busy=2)}}
      st.more=!!q&&now-MAN.t<520;const r0=k.fit*(b.z||1);let C=[0,0,0],rr=r0,Hc;
      if(e>0){const f=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},hu=.98*q[0]/q[7],w=f(1.3,3.6,Z)*(1-f(.14,.34,hu));Hc=[q[1],q[2]+.914*q[0],q[3]];C=[0,1,2].map(i=>(q[4+i]*(1-w)+Hc[i]*w)*e);rr=1/(1/r0+(q[7]-1/r0)*e)}
      const px=size(id,W,H)*Z*rr,T=mul(C).map(v=>-v);T[0]+=ox/px;T[1]+=oy/px;g.useProgram(MP);g.uniform2f(MU.S,W,H);g.uniform1f(MU.r,px);g.uniform1f(MU.D,e>0?.9/(1+Math.hypot(...C)+Math.hypot(...Hc)+q[0]):.9);g.enable(g.DEPTH_TEST);
      g.uniformMatrix3fv(MU.M,false,M9);g.uniform1f(MU.K,1);g.uniform3fv(MU.T,T);g.bindVertexArray(k.vao);g.drawElements(g.TRIANGLES,k.n,k.t,0);
      if(e>0){const y0=-b.lon*Math.PI/180,c=Math.cos(y0),n=Math.sin(y0),h=meshes.human,K=PERSON.r*q[0]*e,a=[1,2,3].map(i=>q[i]),F=mul(a.map((v,i)=>v+(i===1?-PERSON.y*K:0)-C[i])).map((v,i)=>v+[ox/px,oy/px,0][i]),B=m.map(r=>[r[0]*c+r[2]*n,r[1],-r[0]*n+r[2]*c]);
        g.uniformMatrix3fv(MU.M,false,[0,1,2].flatMap(j=>B.map(r=>r[j])));g.uniform1f(MU.K,K);g.uniform3fv(MU.T,F);g.bindVertexArray(h.vao);g.drawElements(g.TRIANGLES,h.n,h.t,0);
        g.bindVertexArray(null);g.disable(g.DEPTH_TEST);fin();if(e>.6){const x=out.getContext('2d'),d=W/(out.clientWidth||W),t=mul([a[0]-C[0],a[1]+1.86*q[0]*e-C[1],a[2]-C[2]]),hx=W/2+t[0]*px+ox,hy=H/2-t[1]*px-oy,up=(14+8*(1-Math.min(1,q[0]*px/30/d)))*d;x.save();x.globalAlpha=(e-.6)/.4;x.font=`600 ${13*d}px Jost,system-ui,sans-serif`;const tw=x.measureText('6 ft').width+14*d,ly=Math.max(12*d,hy-up-9*d),lx=Math.min(W-tw/2-4*d,Math.max(tw/2+4*d,hx));
          x.strokeStyle='#ffb066';x.lineWidth=1.5*d;x.beginPath();x.moveTo(lx,ly+9*d);x.lineTo(hx,hy-1*d);x.stroke();x.fillStyle='rgba(20,14,8,.82)';x.beginPath();x.roundRect(lx-tw/2,ly-10*d,tw,20*d,10*d);x.fill();x.stroke();x.fillStyle='#ffd9b0';x.textAlign='center';x.textBaseline='middle';x.fillText('6 ft',lx,ly+.5*d);x.restore()}return true}
      g.bindVertexArray(null);g.disable(g.DEPTH_TEST);return fin()}
    if(b.sim===2){const[P,Q]=spots(st.t||30);g.useProgram(SP);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_3D,cube);g.uniform1i(SU.V,2);g.uniformMatrix3fv(SU.M,false,M9);g.uniform2f(SU.S,W+2*ox,H+2*oy);g.uniform1f(SU.r,size(id,W,H)*(st.zoom||1));g.uniform1f(SU.t,st.t||30);g.uniform1f(SU.uv,SUN.uv);g.uniform4fv(SU.P,P);g.uniform3fv(SU.Q,Q);g.drawArrays(g.TRIANGLES,0,3);return fin()}
    g.useProgram(b.sim?BP:b.tint?RP:P);if(!b.sim){g.uniform3fv(u.L,st.l||LIT);if(!b.tint)g.uniform1f(U.hd,st.hard?1:0)}g.uniformMatrix3fv(u.M,false,[m[0][0],m[1][0],m[2][0],m[0][1],m[1][1],m[2][1],m[0][2],m[1][2],m[2][2]]);
    if(b.sim){g.uniform2f(u.S,W+2*ox,H+2*oy);g.uniform1f(u.r,size(id,W,H)*(st.zoom||1));g.uniform1f(u.t,st.t||0);g.drawArrays(g.TRIANGLES,0,3)}else if(b.tint){const k=rock(id);g.viewport(Math.round(ox),Math.round(oy),W,H);g.uniform2f(u.S,W,H);g.uniform1f(u.r,size(id,W,H)*(st.zoom||1));g.uniform3fv(u.tint,b.tint);g.enable(g.DEPTH_TEST);g.bindVertexArray(k.vao);g.drawElements(g.TRIANGLES,k.n,g.UNSIGNED_SHORT,0);g.bindVertexArray(null);g.disable(g.DEPTH_TEST)}else{
    g.uniform2f(U.S,W+2*ox,H+2*oy);g.uniform1f(U.r,size(id,W,H)*(st.zoom||1));g.uniform1f(U.f,1-(b.flat||0));g.uniform1f(U.k,b.rings?1:0);g.uniform4fv(U.rim,b.rim||[0,0,0,0]);
    g.drawArrays(g.TRIANGLES,0,3)}
    const c=out.getContext('2d');if(!back)c.clearRect(0,0,W,H);c.drawImage(cv,0,cv.height-H,W,H,0,0,W,H);return true}
  const start=id=>({yaw:-GLOBES[id].lon*Math.PI/180,pitch:GLOBES[id].lat*Math.PI/180,zoom:1,c:[0,0,0],focus:-1});
  /* one live globe on one canvas. full: free turning and pinch zoom; otherwise sideways drags turn it and up-down drags still scroll the page.
     go is where the finger has put the globe, st is what is drawn. st follows go closely, which hides the unevenness of touch reports. */
  function live(out,id,full,onTap){
    const sys=GLOBES[id].sys,sim=!!(GLOBES[id].sim||GLOBES[id].atom),heavy=!!(GLOBES[id].sim||GLOBES[id].vol),fr=FAR[GLOBES[id].map],top=fr?fr.top:GLOBES[id].map?16:GLOBES[id].atom?12:GLOBES[id].mesh?14:sys?SYS.top(id):6;let slip=false,slow=0,cnt=0,rate=0,st=Object.assign(start(id),{sky:full&&starry(id)}),go={...st,c:[...st.c]},fly=null,move=false,mid=null,v=0,vp=0,raf=0,last=0,idle=performance.now(),dead=false,paused=false,seen=true,spin=1,ease=28,easeTo=0,lock=false,moved=0,gap=0,from=null,way=0,log=[];
    const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,pts=new Map(),roll=(GLOBES[id].roll||0)*Math.PI/180,cr=Math.cos(roll),sr=Math.sin(roll),lim=x=>Math.max(-1.5,Math.min(1.5,x)),low=fr?fr.low:GLOBES[id].mesh?.3:sys?.03:.6,clampZ=z=>Math.max(low,Math.min(GLOBES[id].mesh&&!MAN.on?6:top,z));
    const kick=()=>{if(!raf&&!dead&&!paused){raf=requestAnimationFrame(frame)}};
    if(st.sky)skyLoad().then(()=>kick());
    const paint=()=>{if(!draw(id,st,out)&&!dead)load(id).then(kick,()=>{})};
    const fit=()=>{const d=Math.min(devicePixelRatio||1,heavy?Q:full?2.5:3),W=Math.round(out.clientWidth*d),H=Math.round(out.clientHeight*d);if(!W||!H||(out.width===W&&out.height===H))return;out.width=W;out.height=H;paint();kick()};
    function frame(now){raf=0;if(dead||!out.isConnected)return stop();const raw=now-last,dt=Math.min(40,Math.max(1,raw));last=now;
      /* the black hole's gas keeps moving on its own; if the phone can't keep up, draw it a little coarser */
      if(heavy){if(raw<400){slow+=raw;if(++cnt===20){if(slow/cnt>27&&Q>.7){Q=Math.max(.7,Q*.8);fit()}slow=cnt=0}}}
      if(sim){
        const on=!calm&&now-idle<60000?1:0;rate=on+(rate-on)*Math.exp(-dt/400);st.t=(st.t||30)+dt*(GLOBES[id].sim===2?.003:.009)*rate}
      if(sys){const on=now-idle<18e4&&(full||!calm)?1:0;rate=on+(rate-on)*Math.exp(-dt/300);SYS.day+=dt/1000*SYS.rate(id)*rate}
      const rest=!calm&&!move&&go.zoom<1.2&&!go.c.some(v=>v)&&go.focus<0&&now-idle<30000?spin*.00004:0;
      if(!pts.size){v=rest+(v-rest)*Math.exp(-dt/330);vp*=Math.exp(-dt/260);go.yaw+=v*dt;go.pitch=lim(go.pitch+vp*dt)}
      const k=1-Math.exp(-dt/(now<easeTo?ease:28));let far=0;for(const n of['yaw','pitch']){const g=go[n]-st[n];st[n]+=g*k;far=Math.max(far,Math.abs(g))}
      if(fly){const u=Math.min(1,(now-fly.t)/fly.T),s=u*u*u*(u*(6*u-15)+10),w=fly.dip>0?1-Math.min(1,Math.max(0,(u-.22)/.56))**2*(3-2*Math.min(1,Math.max(0,(u-.22)/.56))):fly.flat?1-s:0;
        st.zoom=Math.exp(fly.a+(fly.b-fly.a)*s-fly.dip*Math.sin(Math.PI*u)**2);const e=fly.dip>0||fly.flat?w:(1/st.zoom-1/fly.z1)/(1/fly.z0-1/fly.z1);st.c=fly.c1.map((v,i)=>v+(fly.c0[i]-v)*e);go.zoom=st.zoom;go.c=[...st.c];if(u>=1){go.zoom=st.zoom=fly.z1;st.c=[...fly.c1];go.c=[...fly.c1];fly=null}far=1}
      else{const z=Math.log(go.zoom/st.zoom);st.zoom*=Math.exp(z*k);far=Math.max(far,Math.abs(z));for(let i=0;i<3;i++){const g=go.c[i]-st.c[i];st.c[i]+=g*k;far=Math.max(far,Math.abs(g)*(sys?(st.px||0)/200:1))}}
      paint();if(seen&&!document.hidden&&(far>2e-5||st.more||rate>.003||(!pts.size&&(rest||Math.abs(v)>1e-6||Math.abs(vp)>1e-6))))kick()}
    const wake=()=>{idle=performance.now();if(!raf)last=idle;kick()};
    /* slide the view by a finger's travel, and zoom around a point under the fingers */
    const dpr=()=>out.width/Math.max(1,out.clientWidth),span=()=>sys?1.6*(sys==='line'?SMAP.line.Rt:SMAP[sys].R):fr?fr.span:GLOBES[id].map?6:1.25,shift=(dx,dy)=>{const M=st.M;if(!M||!st.px)return;const q=st.px/st.zoom*go.zoom/dpr();go.c=go.c.map((v,i)=>v+(-dx*M[0][i]+dy*M[1][i])/q);const h=Math.hypot(...go.c),L=span();if(h>L)go.c=go.c.map(v=>v*L/h)},
    pinch=(f,x,y)=>{const z=go.zoom;go.zoom=clampZ(z*f);const r=out.getBoundingClientRect(),q=1-z/go.zoom;/* keep what is under the fingers under the fingers */const a=go.zoom;go.zoom=z;shift(-(x-r.left-r.width/2)*q,-(y-r.top-r.height/2)*q);go.zoom=a};
    const flyTo=(z1,c1,f)=>{z1=clampZ(z1);v=vp=0;let c0=[...st.c];if(sys&&f!==undefined&&f!==st.focus){const a=SYS.pos(id,st.focus),b=SYS.pos(id,f);c0=c0.map((v,i)=>v+a[i]-b[i]);st.focus=go.focus=f}
      const z0=st.zoom,D=Math.hypot(...c0.map((v,i)=>v-c1[i]))*(st.px||1)/z0,W=Math.min(out.width,out.height),dip=Math.max(0,Math.log(Math.min(z0,z1)*D/W/.9)),r=Math.abs(Math.log(z1/z0));fly={t:performance.now(),T:calm?1:Math.min(2600,700+190*r+260*dip),a:Math.log(z0),b:Math.log(z1),z0,z1,c0,c1,dip,flat:r<.08};wake()};
    /* turn so that the ground under the finger keeps pace with it, even when the globe is tipped */
    const turn=(dx,dy,t)=>{const R=size(id,out.clientWidth,out.clientHeight)*(sys||GLOBES[id].map?Math.min(1,go.zoom):go.zoom);let y=dx/R,p=0;if(full){const X=cr*dx-sr*dy,Y=sr*dx+cr*dy;y=X/R/Math.max(.45,Math.cos(go.pitch));p=Y/R}
      const q=go.pitch;go.yaw+=y;way+=y;go.pitch=lim(q+p);log.push([t,y,go.pitch-q]);while(log.length&&t-log[0][0]>90)log.shift()};
    out.style.touchAction=full?'none':'pan-y';
    out.onpointerdown=e=>{if(pts.size>1)return;if(fly){fly=null;go.zoom=st.zoom;go.c=[...st.c]}mid=null;slip=full&&(move||e.button===2||e.shiftKey);pts.set(e.pointerId,[e.clientX,e.clientY]);try{out.setPointerCapture(e.pointerId)}catch(_){}if(pts.size===1){moved=0;lock=false;way=0;from=[e.clientX,e.clientY];go.yaw=st.yaw;go.pitch=st.pitch}else moved=99;v=vp=0;gap=0;log=[];wake()};
    out.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p)return;let dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;
      if(pts.size===1){const ax=Math.abs(e.clientX-from[0]),ay=Math.abs(e.clientY-from[1]);moved=Math.max(moved,ax+ay);
        if(!lock){if(full?ax+ay<4:ax<6||ax<ay*1.2)return;lock=true;return}
        if(slip)shift(dx,dy);else turn(dx,dy,e.timeStamp)}
      else{const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);const x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;if(gap&&full){shift(x-mid[0],y-mid[1]);pinch(d/gap,x,y)}gap=d;mid=[x,y]}wake()};
    const up=e=>{if(!pts.delete(e.pointerId))return;gap=0;
      if(!pts.size){if(Math.abs(way)>.04)spin=Math.sign(way);const t=e.timeStamp,r=log.filter(x=>t-x[0]<90);if(e.type==='pointerup'&&r.length>1&&t-r[r.length-1][0]<60){const w=Math.max(30,t-r[0][0]),c=x=>Math.max(-.012,Math.min(.012,x));v=c(r.slice(1).reduce((s,x)=>s+x[1],0)/w);vp=full?c(r.slice(1).reduce((s,x)=>s+x[2],0)/w):0;if(Math.abs(v)>.0002)spin=Math.sign(v)}
        if(moved<8&&e.type==='pointerup'&&onTap)onTap(e)}
      log=[];wake()};
    const glide=(o,ms)=>{Object.assign(go,o);v=vp=0;ease=ms;easeTo=performance.now()+ms*7;wake()};
    out.onpointerup=up;out.onpointercancel=up;out.onwheel=full?e=>{e.preventDefault();fly=null;go.c=[...st.c];pinch(Math.exp(-e.deltaY*.0015),e.clientX,e.clientY);wake()}:null;out.oncontextmenu=full?e=>e.preventDefault():null;
    out.onkeydown=e=>{if(full&&e.shiftKey&&/^Arrow/.test(e.key)){e.preventDefault();e.stopPropagation();const s=40;shift(...{ArrowLeft:[s,0],ArrowRight:[-s,0],ArrowUp:[0,s],ArrowDown:[0,-s]}[e.key]);return wake()}const k={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,-.15],ArrowDown:[0,.15]}[e.key];if(k&&(full||k[0])){e.preventDefault();e.stopPropagation();glide({yaw:go.yaw+k[0],pitch:lim(go.pitch+k[1])},70)}else if((e.key==='Enter'||e.key===' ')&&onTap){e.preventDefault();onTap()}};
    const ro=new ResizeObserver(fit);ro.observe(out);const io=new IntersectionObserver(x=>{seen=x[0].isIntersecting;if(seen)wake()});io.observe(out);const vis=()=>{if(!document.hidden)wake()};document.addEventListener('visibilitychange',vis);
    function stop(){dead=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',vis)}
    fit();paint();wake();return{stop,pause:x=>{paused=x;if(x){cancelAnimationFrame(raf);raf=0}else wake()},wake,zoom:f=>glide({zoom:clampZ(go.zoom*f)},90),reset:()=>{if(sys&&sys!=='line'){SYS.lock(id,st,0);st.mo=0}const s=start(id),T=2*Math.PI;spin=1;glide({yaw:s.yaw+Math.round((st.yaw-s.yaw)/T)*T,pitch:s.pitch},130);flyTo(1,[0,0,0],-1)},st:()=>st,
      fly:z=>flyTo(z,[0,0,0]),move:x=>{move=x;v=vp=0;wake()},focus:(f,z)=>z?flyTo(Math.min(top,z),[0,0,0],f):f===-2?flyTo(SMAP[sys].view[1],[0,0,0],-1):flyTo(f<0?1:Math.min(top,SYS.zoomTo(id,f,out.width,out.height)),[0,0,0],f),
      /* a tap brings that spot to the middle: globes turn to face it, everything else slides over */
      center:e=>{const r=out.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,b=GLOBES[id],R=st.px/dpr();if(!R)return;if(!b.mesh&&!b.vol&&!b.sim&&!b.atom&&!b.sys&&!b.map){const m=st.M,X=x/R+m[0].reduce((a,v,i)=>a+v*st.c[i],0),Y=-y/R+m[1].reduce((a,v,i)=>a+v*st.c[i],0),q=X*X+Y*Y;if(q<.96){const ax=cr*X+sr*Y,ay=-sr*X+cr*Y;glide({yaw:go.yaw-Math.atan2(ax,Math.sqrt(1-q)),pitch:lim(go.pitch+Math.asin(ay)*-1)},130);flyTo(go.zoom,[0,0,0])}return}
        const M=st.M;flyTo(go.zoom,st.c.map((v,i)=>v+(x*M[0][i]-y*M[1][i])/R))}}}
  return{dots,stand:(out,sc,v)=>!!init()&&!!skyRaw&&skyMake()&&StandGL.draw({g,cv,prog,tex,ringT,skyTex,skyVao,skyN},out,sc,v),sky,skyLoad,starry,ok:()=>!!init(),load,draw,live,start,size,small,hasSmall:id=>!!(mini[id]||tex[id]),has:id=>GLOBES[id].sim===2?!!SP:!!tex[id]}
})();
let pageGlobe=null;
const globeOff=()=>{pageGlobe?.stop();pageGlobe=null};
/* full screen */
/* rovers and landers stand on Mars, where the daytime sky has no stars */
const NOSKY=new Set(['c-perseverance','c-curiosity','c-opportunity','c-ingenuity','c-viking']),
skyNote=b=>`. Sky: ${b.sys==='solar'?'real stars, in their true directions':'real stars, aimed for looks'} (ESO/S. Brunier, O. Frohn)`,
DEEPBY='. Far galaxies: from the Hubble Ultra Deep Field (NASA/ESA), scattered for looks';
const FR=b=>b&&FAR[b.map];
function globeView(ids,i,credit,esc){
  const d=document.createElement('dialog');d.className='view orb';d.setAttribute('aria-label','Globe');
  d.innerHTML=`<div class="top"><b></b><button class="x" aria-label="Close">&#10005;</button></div><div class="ball"><canvas tabindex="0" role="img"></canvas><p class="wait">Loading the map</p><div class="hold" hidden></div></div><div class="shells" hidden></div><div class="sysbar" hidden></div><div class="mv zm"><button aria-label="Zoom out">&#8722;</button><button>Reset</button><button aria-label="Zoom in">+</button><button class="slide" aria-pressed="false">Slide</button></div><div class="cap2" aria-live="polite"></div>${ids.length>1?`<div class="mv go2"><button></button><button></button></div>`:''}`;
  document.body.append(d);d.tabIndex=-1;d.showModal();d.focus();pageGlobe?.pause(true);
  const cv=d.querySelector('canvas'),w=d.querySelector('.wait'),z=d.querySelectorAll('.zm button'),nv=d.querySelectorAll('.go2 button'),sl=d.querySelector('.slide');let L=null;
  const cap=(t,b)=>d.querySelector('.cap2').innerHTML=`<p>${t}</p><p class="small dim">${b.sys?'':'Pinch to zoom, two fingers to slide, tap to center. '}${credit(b.by).replace('Photo:',(b.tag||'Map')+':').replace(', cropped',', resized')}${Globe.starry(GLOBES[ids[i]]===b?ids[i]:'')?skyNote(b):b.map===1?DEEPBY:''}</p>`,say=t=>d.querySelector('.cap2 p').innerHTML=t;
  const hd=d.querySelector('.hold');const sysBar=(id,sh)=>{let at=-1,mo=0,lk=false;const S=SMAP[GLOBES[id].sys],fx=()=>L?L.st().focus??-1:-1,f=()=>at===-2?-2:mo||fx(),ln=!!S.line,paint=()=>{const x=sh.scrollLeft;sh.innerHTML=(ln?LINE.map(b=>`<button data-s="${b[0]}" aria-pressed="${SYS.sel.includes(b[0])}" style="--c:#ffd58a"><i></i>${b[1]}</button>`):[`<button data-f="-1" class="${f()===-1?'cur':''}">Whole view</button>`,S.view?`<button data-f="-2" class="${f()===-2?'cur':''}">${S.view[0]}</button>`:'',...S.B.map((b,i)=>`<button data-f="${i}" class="${f()===i?'cur':''}">${b.n}</button>`)]).join('');sh.scrollLeft=x;
      sb.innerHTML=ln?'':`<button data-a="big" aria-pressed="${!SYS.big}" style="--c:#ffd58a"><i></i>True size</button><button data-a="run">${SYS.time(id)}</button>`;sb.hidden=ln;hd.hidden=!mo;if(mo){const on=fx()===0?0:mo;hd.innerHTML=[mo,0].map(k=>`<button data-h="${k}" class="${on===k?'cur':''}" aria-pressed="${on===k}">Fix on ${S.B[k].n.replace('The','the')}</button>`).join('')+`<button data-h="l" aria-pressed="${lk}" style="--c:#ffd58a"><i></i>Lock</button>`}};
    hd.onclick=e=>{const x=e.target.closest('button');if(!x||!L)return;const h=x.dataset.h;if(h==='l'){lk=!lk;SYS.lock(id,L.st(),lk?mo:0)}else{at=+h;L.focus(at,at?0:SYS.around(id,mo))}say(SYS.hold(id,mo,at,lk));paint();L.wake()};
    const to=k=>{if(!L)return;at=k;const m=k>0&&!ln?k:0;if(lk&&m!==mo){lk=!!m;SYS.lock(id,L.st(),m)}mo=L.st().mo=m;L.focus(k);say(SYS.say(id,k));paint()};
    sh.onclick=e=>{const x=e.target.closest('button');if(!x)return;if(ln){const k=x.dataset.s,on=SYS.sel.includes(k);if(on&&SYS.sel.length<2)return;SYS.sel=on?SYS.sel.filter(v=>v!==k):[...SYS.sel,k];SYS.lineUp();if(L){L.st().focus=-1;L.focus(-1)}say(SYS.say(id,-1));paint();return}to(+x.dataset.f)};
    sb.onclick=e=>{const x=e.target.closest('button');if(!x)return;if(x.dataset.a==='big'){SYS.big=SYS.big?0:1;SYS.t=performance.now();const k=f();if(k>=0)fx()===0&&mo?L.focus(0,SYS.around(id,mo)):L?.focus(k)}else SYS.run=(SYS.run+1)%4;say(SYS.say(id,f()));paint();L?.wake()};
    paint();return to};let to=null;const sb=d.querySelector('.sysbar');
  async function show(k){i=(k+ids.length)%ids.length;const id=ids[i],b=GLOBES[id];L?.stop();L=null;w.hidden=false;w.textContent=b.sim===2?'Lighting the Sun':b.mesh?'Bringing in the model':b.sim?'Bending the light':b.vol?'Filling the cloud':'Loading the map';cv.style.opacity=0;d.querySelector('.top b').textContent=b.n;cv.setAttribute('aria-label',b.n+'. Drag or use the arrow keys to turn it.');
    d.classList.toggle('sys',!!b.sys);hd.hidden=true;d.classList.toggle('night',Globe.starry(id)||!!b.map);sl.setAttribute('aria-pressed',false);cap(b.sys?SYS.say(id,-1):FR(b)?FR(b).say(FR(b).I[FR(b).from],FR(b).I[FR(b).to]):b.map?lgSay():esc(b.c),b);
    const sh=d.querySelector('.shells');sh.hidden=!b.atom&&b.sim!==2&&!b.mesh&&!b.sys&&!FR(b);if(FR(b)){const K=FR(b);K.piv=null;K.at=id==='web'?2:1;sh.innerHTML=farChips(K);sh.onclick=e=>{const x=e.target.closest('button');if(!x||!L)return;const q=K.chips[K.at=+x.dataset.k];K.from=0;K.to=q[2];say(K.say(K.I[0],K.I[K.to]));sh.innerHTML=farChips(K);L.fly(q[1]);L.wake()}}sb.hidden=!b.sys;to=null;if(b.sys){if(b.sys!=='line')SYS.day=0;to=sysBar(id,sh);sh.scrollLeft=0;SYS.poke=()=>L?.wake()}if(b.mesh){sh.innerHTML=manBtn();sh.onclick=e=>{if(!e.target.closest('button'))return;MAN.set(!MAN.on);sh.innerHTML=manBtn();sh.firstChild.focus();if(!MAN.on)L?.zoom(1)}}if(b.sim===2){const say=()=>sh.innerHTML=['Ordinary light','Ultraviolet'].map((n,k)=>`<button data-k="${k}" aria-pressed="${SUN.uv===k}" style="--c:${['#ffd98a','#ff9e3d'][k]}"><i></i>${n}</button>`).join('');say();sh.onclick=e=>{const x=e.target.closest('button');if(!x)return;SUN.uv=+x.dataset.k;say();L?.wake()}}if(b.atom){sh.innerHTML=atomChips(b.atom);sh.onclick=e=>{const x=e.target.closest('button');if(!x)return;const k=x.dataset.k;if(k==='same')ATOM.same=!ATOM.same;else if(!ATOM.off.delete(+k))ATOM.off.add(+k);sh.querySelectorAll('button').forEach(y=>y.setAttribute('aria-pressed',y.dataset.k==='same'?ATOM.same:!ATOM.off.has(+y.dataset.k)));L?.wake()}}
    nv.forEach((x,j)=>{const n=GLOBES[ids[(i+(j?1:-1)+ids.length)%ids.length]].n;x.innerHTML=j?`${n} &#8594;`:`&#8592; ${n}`});
    try{await Globe.load(id)}catch(e){if(ids[i]===id)w.textContent='This globe could not load on this phone.';return}
    if(!d.open||ids[i]!==id)return;w.hidden=true;L=Globe.live(cv,id,true,e=>{if(!e)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
      if(b.sys){const k=SYS.pick(x,y);if(k!==null&&to)to(k);else L.center(e);return}
      if(FR(b)){const K=FR(b),k=farPick(K,x,y);if(k<0)return L.center(e);K.from=K.to;K.to=k;say(K.say(K.I[K.from],K.I[k]));L.wake();return}
      if(b.map){const k=lgPick(LMAP,x,y);if(k<0)return L.center(e);LMAP.from=LMAP.to;LMAP.to=k;say(lgSay());L.wake();return}L.center(e)});cv.style.opacity=1;if(b.mesh)MAN.poke=()=>L?.wake()}
  z[0].onclick=()=>L?.zoom(1/1.5);z[1].onclick=()=>{const K=FR(GLOBES[ids[i]]);if(K){K.from=0;K.to=1;K.at=K===FAR.web?2:1;say(K.say(K.I[0],K.I[1]));d.querySelector('.shells').innerHTML=farChips(K);L?.reset();return}if(GLOBES[ids[i]].map){LMAP.from=0;LMAP.to=1;say(lgSay())}if(GLOBES[ids[i]].sys&&GLOBES[ids[i]].sys!=='line')SYS.day=0;L?.reset();if(GLOBES[ids[i]].sys&&to)setTimeout(()=>to&&d.open&&(say(SYS.say(ids[i],-1)),sysBar(ids[i],d.querySelector('.shells'))),0)};z[2].onclick=()=>L?.zoom(1.5);nv.forEach((x,j)=>x.onclick=()=>show(i+(j?1:-1)));
  sl.onclick=()=>{const v=sl.getAttribute('aria-pressed')!=='true';sl.setAttribute('aria-pressed',v);L?.move(v)};const off=()=>{if(d.open)d.close()};d.querySelector('.x').onclick=off;addEventListener('hashchange',off);d.onclose=()=>{MAN.poke=()=>pageGlobe?.wake();SYS.poke=null;ATOM.off.clear();ATOM.same=false;L?.stop();pageGlobe?.pause(false);removeEventListener('hashchange',off);d.remove()};show(i)}
const globeHTML=id=>{if(MOONS[id])return`<div class="moons m${MOONS[id].length}">${MOONS[id].map((m,i)=>`<button data-i="${i}" aria-label="Open ${GLOBES[m].n}"><img src="cut/m-${m}.webp" alt="" style="--z:${GLOBES[m].s}"><span>${GLOBES[m].n}</span></button>`).join('')}</div><p class="hint">Tap a moon to spin it. Sizes not to scale.</p>`;
  const g=SPIN[id];return g?`<div class="orbit ${GLOBES[g].rings?'wide':''}"><img src="cut/m-${g}.webp" alt="${GLOBES[g].n}"><canvas tabindex="0" role="button" aria-label="${GLOBES[g].n}. Drag sideways to spin, tap for full screen."></canvas></div><p class="hint">Drag to spin. Tap for full screen.</p>`:''};
const simHTML=id=>(SIMS[id]||[]).map((s,k)=>`<h2>${s.h}</h2>`+(s.row?`<div class="moons skies" data-k="${k}">${s.row.map((m,i)=>`<button data-i="${i}" aria-label="Open ${GLOBES[m].n}"><img src="cut/m-${m}.webp" alt="" loading="lazy"><span>${GLOBES[m].n.replace(' Nebula','')}</span></button>`).join('')}</div>${k?"":`<p class="hint">Tap one to fill the screen and spin it.</p>`}`:s.tile?`<div class="maps one"><button data-far="${s.one}"><img src="cut/m-${s.one}.webp" alt="" loading="lazy"><span><b>${GLOBES[s.one].n}</b>${s.tile}</span></button></div>`:`<div class="orbit sim"><img src="cut/m-${s.one}.webp" alt="${GLOBES[s.one].n}"><canvas tabindex="0" role="button" aria-label="${GLOBES[s.one].n}. Drag sideways to spin, tap for full screen."></canvas></div><p class="hint">${s.hint}</p>`)+(s.note?`<p class="small dim">${s.note}</p>`:'')).join('');
function globeGo(id,credit,esc){
  if(MOONS[id]){document.querySelector('.moons').onclick=e=>{const b=e.target.closest('button');if(b)globeView(MOONS[id],+b.dataset.i,credit,esc)};return}
  document.querySelectorAll('.skies').forEach(x=>{const r=SIMS[id][+x.dataset.k].row;x.onclick=e=>{const b=e.target.closest('button');if(b)globeView(r,+b.dataset.i,credit,esc)}});
  document.querySelectorAll('[data-far]').forEach(b=>b.onclick=()=>globeView(['lg','web'],1,credit,esc));
  const g=SPIN[id]||(SIMS[id]||[]).find(s=>s.one)?.one;if(!g)return;const box=document.querySelector('.orbit'),cv=box.querySelector('canvas'),ten=GLOBES[g].atom,open=()=>ten?globeView([...Array(10)].map((_,i)=>'a'+(i+1)),ten-1,credit,esc):globeView([g],0,credit,esc);
  Globe.load(g).then(()=>{if(!cv.isConnected)return;pageGlobe=Globe.live(cv,g,false,open);box.classList.add('on')}).catch(()=>{cv.onclick=open})}
