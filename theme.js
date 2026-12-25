/* The sky behind every screen: [top, bottom, glow, accent]. Stars are drawn from the screen's own name, so each screen keeps its own pattern. */
const THEME={
 systems:['#1E2A5A','#070A18','#8FA8F2','#CBD6FF'],
 craft:['#2A4358','#0A121A','#7FB2D6','#BFE0F5'],
 home:['#1F5C99','#0B1B30','#64B5F6','#A9D4FF'],library:['#14263F','#09111E','#FFC857','#FFC857'],search:['#143642','#08161C','#4DB6AC','#80CBC4'],lists:['#3B1E4A','#120A1E','#BA68C8','#E1BEE7'],progress:['#0F4C3A','#071A15','#34D399','#6EE7B7'],
 quiz:['#5B238C','#1B0A2E','#A78BFA','#FFD166'],right:['#1B6B52','#072A33','#34D399','#6EE7A0'],half:['#7E5410','#2B1A05','#F5B942','#FFC64D'],missed:['#8A2432','#2E0C22','#F87171','#FFA79E'],score:['#1F4E94','#1C1250','#60A5FA','#7CCBFF'],
 sun:['#B84A0A','#240902','#FF9E1B','#FFD166'],mercury:['#3D3A35','#121110','#9E9589','#D6CFC5'],venus:['#7A5628','#1F1408','#E6BE8A','#F5DEB3'],earth:['#154A8A','#071529','#3B9EFF','#90CAF9'],moon:['#2C3038','#0D0F12','#9AA0A6','#D1D5DB'],
 mars:['#9E3316','#240B05','#E06D44','#FFC3A3'],marsmoons:['#5A2F17','#140B07','#C08A63','#EBCBB2'],belt:['#4A3B1E','#121314','#BFA46A','#E6D3A3'],jupiter:['#8C4B27','#241008','#D4916A','#F2C6A0'],jupitermoons:['#5E5549','#1D1915','#D9C27A','#F0DC9A'],
 saturn:['#7D5A1C','#1F1606','#E5C168','#F6D98B'],saturnmoons:['#66572A','#0C1433','#DDBB62','#F3DE9F'],uranus:['#1F6875','#071C21','#7AD3E0','#B2EBF2'],uranusmoons:['#2F6A88','#0D2130','#86C5DE','#C4E4F0'],neptune:['#1B3AB0','#060E30','#4D7CFF','#C6D6FF'],neptunemoons:['#2F3587','#170F2B','#D3A3B4','#E8CBD6'],
 pluto:['#4A3F3B','#14100F','#A1887F','#D7CCC8'],plutomoons:['#4F5B6E','#171B26','#C48A70','#E9CDBF'],kuiper:['#154654','#06161D','#5FB3C4','#B4DEE6'],oort:['#35195E','#0F0820','#9C7BE0','#D3C2F7'],interstellar:['#0F3D5E','#071722','#4A9CCB','#B0DCF2'],intergalactic:['#173258','#0A1020','#5F86C9','#BFD2F5'],
 galaxies:['#53195A','#1A091C','#C07BE0','#E8C6F5'],nebulae:['#6E1F3C','#0B2430','#F0896B','#FFC4AE'],quasars:['#5C2B52','#1C0830','#F2A64A','#FFD59A'],blackholes:['#1A120A','#050403','#FF922B','#FFD8A8'],
 el1:['#3A2A7E','#110A2C','#A48BFF','#D6C9FF'],el2:['#6A2A72','#1D0A22','#F0A3EE','#F8CFF6'],el3:['#6B2A34','#1F0C11','#FF8A8A','#FFC4C0'],el4:['#1F5743','#081A14','#7FD6A4','#BCEBD0'],el5:['#38601F','#0F1C08','#96DC62','#CBEFAE'],el6:['#33383F','#0E1013','#A9BAC6','#D8E2E9'],el7:['#1E5676','#081A25','#8CCDF0','#C3E5F8'],el8:['#1A5594','#07182D','#7CC6FF','#BFE1FF'],el9:['#6B6214','#1D1A05','#EDE25C','#F5EE9E'],el10:['#6A1748','#062530','#FF6A5C','#FFB9A6']
};
/* cutouts that float in front of the sky; stops without one show a framed photo */
const HERO={sun:['sun'],mercury:['mercury'],venus:['venus'],earth:['earth'],moon:['moon'],mars:['mars'],marsmoons:['phobos','deimos'],belt:['belt'],jupiter:['jupiter'],jupitermoons:['io','europa-s','ganymede','callisto'],saturn:['saturn'],uranus:['uranus'],uranusmoons:['miranda'],neptune:['neptune'],pluto:['pluto'],plutomoons:['charon']};
const HNAME={phobos:'Phobos',deimos:'Deimos',io:'Io','europa-s':'Europa',ganymede:'Ganymede',callisto:'Callisto',miranda:'Miranda',charon:'Charon',belt:'Vesta'};
const sky=(()=>{
  const box=document.getElementById('sky'),cv=box.querySelector('canvas'),root=document.documentElement;let id='';
  const rng=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
  function stars(){
    const w=box.clientWidth,h=box.clientHeight,d=Math.min(devicePixelRatio||1,3),g=cv.getContext('2d'),r=rng('zenith/'+id);if(!w||!g)return;
    cv.width=w*d;cv.height=h*d;g.scale(d,d);g.fillStyle='#fff';
    const n=40+Math.floor(r()*26);
    for(let i=0;i<n;i++){const x=r()*w,y=(r()<.55?r()*.45:r())*h,s=.5+r()*.5;g.globalAlpha=.15+r()*.7;g.beginPath();g.arc(x,y,s,0,7);g.fill()}
    for(let i=0,k=3+Math.floor(r()*4);i<k;i++){const x=r()*w,y=(.03+r()*.4)*h,s=3+r()*2.5,q=s*.13;g.globalAlpha=.45+r()*.4;g.beginPath();g.moveTo(x,y-s);g.lineTo(x+q,y-q);g.lineTo(x+s,y);g.lineTo(x+q,y+q);g.lineTo(x,y+s);g.lineTo(x-q,y+q);g.lineTo(x-s,y);g.lineTo(x-q,y-q);g.fill()}
  }
  const ro=new ResizeObserver(stars);ro.observe(box);
  return(name,look,calm)=>{
    const t=THEME[look]||THEME.home;['--top','--bg','--glow','--mars'].forEach((v,i)=>root.style.setProperty(v,t[i]));
    root.style.setProperty('--g',calm?'22%':'45%');document.querySelector('meta[name=theme-color]').content=t[0];
    if(name!==id){id=name;stars()}}
})();
{const v=document.getElementById('view'),r=document.documentElement;v.addEventListener('scroll',()=>r.style.setProperty('--s',Math.min(1,v.scrollTop/300).toFixed(3)),{passive:true})}
