/* Spacecraft. Status was looked up on the date in CRAFTDAY. Anything under "Right now" is worked out on the phone from today's date. */
var CRAFTDAY,CRAFT,CRAFTS;{
CRAFTDAY='2026-12-24';const AU=92.9558,NASAM='NASA 3-D Resources';
const since=d=>(Date.now()-new Date(d))/864e5,num=(x,n=0)=>x.toLocaleString('en-US',{maximumFractionDigits:n,minimumFractionDigits:n}),
yrs=d=>{const a=new Date(d+'T12:00'),b=new Date();let y=b.getFullYear()-a.getFullYear(),m=b.getMonth()-a.getMonth();if(b.getDate()<a.getDate())m--;if(m<0){y--;m+=12}return(y?y+(y===1?' year':' years'):'')+(y&&m?', ':'')+(m||!y?m+(m===1?' month':' months'):'')},
sols=d=>num(Math.floor(since(d)/1.02749125)+1);
/* straight-line coasting: distance from the Sun on a known date, yearly gain, and direction, minus where Earth is */
const coast=(r0,date,v,lon,lat)=>{const r=r0+v*since(date)/365.25,L=(since('2026-09-23T00:05Z')/365.25*360)*Math.PI/180,a=lon*Math.PI/180,b=lat*Math.PI/180,e=[r*Math.cos(b)*Math.cos(a)-Math.cos(L),r*Math.cos(b)*Math.sin(a)-Math.sin(L),r*Math.sin(b)];return{sun:r,earth:Math.hypot(...e)}};
const far=(o,est)=>{const p=coast(...o),t=p.earth*499.005/60,h=Math.floor(t/60),m=Math.round(t%60);return[['From Earth',num(p.earth*AU/1000,est?1:2)+' billion miles'],['From the Sun',num(p.sun)+' times as far as we are'],['A radio signal takes',`${h} hours ${m} minutes`]]};
const VY1=[172.376,'2026-11-18T10:16Z',3.57,256,35],VY2=[144.66,'2026-12-06T00:00Z',3.2,290,-38],NH=[65.55,'2026-12-24T00:00Z',2.9,287,2],P10=[81.8,'2003-01-23T00:00Z',2.52,72,3];
const nextPass=()=>{const n=Math.floor(since('2026-12-02T01:00Z')/88)+1;return new Date(new Date('2026-12-02T01:00Z').getTime()+n*88*864e5).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})};
const SN=(p,n)=>[n,'https://science.nasa.gov/'+p];
/* id, name, model, turn, tilt, state (on, quiet, done), badge, one line, paragraphs, right-now rows, size or fact rows, sources */
CRAFT=[
{g:'Leaving the solar system',a:[
{id:'voyager1',n:'Voyager 1',m:'voyager',lon:200,lat:22,st:'on',b:'Talking, science paused',k:'The farthest thing people have ever made.',
p:['It left in 1977 to look at Jupiter and Saturn, and never stopped. In August 2012 it crossed into the space between the stars. On 18 November 2026 it became the first machine to get one light-day away, so far that a radio call takes a full day to arrive.','In November 2026 it stopped sending data. Since 8 December it has been reporting its health again, and engineers are checking it over before science resumes. Two of its instruments were still on.'],
now:()=>[...far(VY1),['Out there for',yrs('1977-09-05')]],
f:[['Size','Main dish 12 feet across'],['Launched','5 September 1977'],['On board','A gold-plated record of sounds from Earth']],
s:[SN('blogs/voyager/2026/12/10/nasas-voyager-1-sending-data-to-earth-again/','NASA: Voyager 1 sending data again, 10 Dec 2026'),SN('mission/voyager/where-are-voyager-1-and-voyager-2-now/','NASA: where the Voyagers are, live')]},
{id:'voyager2',n:'Voyager 2',m:'voyager',lon:40,lat:20,st:'on',b:'Working',k:'The only visitor Uranus and Neptune have ever had.',
p:['It launched first, sixteen days before its twin, but took the scenic route: Jupiter, Saturn, Uranus and Neptune. Nothing has been back to the last two since.','It reached interstellar space on 5 November 2018. Three of its instruments are still on. The rest were shut off, most of them to save its fading power. It should reach one light-day from Earth in November 2035.'],
now:()=>[...far(VY2),['Out there for',yrs('1977-08-20')]],f:[['Size','Main dish 12 feet across'],['Launched','20 August 1977'],['Seen on this trip','Uranus in 1986, Neptune in 1989']],
s:[SN('mission/voyager/where-are-voyager-1-and-voyager-2-now/','NASA: where the Voyagers are, live'),SN('mission/voyager/fast-facts','NASA: Voyager fast facts')]},
{id:'newhorizons',n:'New Horizons',m:'newhorizons',lon:30,lat:20,st:'on',b:'Working',k:'It showed us Pluto.',
p:['Nine years of flying bought one quick pass of Pluto on 14 July 2015. On New Year\'s Day 2019 it flew by Arrokoth, a small, frozen world farther out.','It has slept through much of the trip since, to save wear. Its longest nap yet, 321 days, ended in June 2026. It woke in good health.'],
now:()=>[...far(NH),['Out there for',yrs('2006-01-19')]],f:[['Size','Dish nearly 7 feet across'],['Launched','19 January 2006'],['Covers','About 300 million miles a year']],
s:[SN('mission/new-horizons/','NASA: New Horizons'),['NASA, by way of Phys.org: awake after 321 days, July 2026','https://phys.org/news/2026-07-nasa-horizons-spacecraft-hibernation-good.html']]},
{id:'pioneer10',n:'Pioneer 10',m:'pioneer',lon:30,lat:20,st:'quiet',b:'Silent since 2003',k:'First to Jupiter, now drifting in the dark.',
p:['It passed Jupiter in December 1973, about 81,000 miles above the clouds. Its last faint signal came on 23 January 2003, from 7.6 billion miles away.','It is still going. It coasts toward the red star Aldebaran, which it should pass in about two million years. It carries a plaque showing a man, a woman, and where we live, in case anyone finds it.'],
now:()=>[...far(P10,1).slice(0,2),['Out there for',yrs('1972-03-02')]],est:'The distances are estimates. Nobody can track it anymore, so this assumes it kept coasting at the same speed.',f:[['Size','Dish 9 feet across'],['Launched','2 March 1972'],['Last heard','23 January 2003']],
s:[SN('mission/pioneer-10/','NASA: Pioneer 10')]}]},
{g:'At Mars',a:[
{id:'perseverance',n:'Perseverance',m:'perseverance',lon:40,lat:14,st:'on',b:'Working',k:'The farthest-driven vehicle on another world.',
p:['It landed in Jezero Crater, an old lake bed, to look for signs of ancient life and to collect rock in sealed tubes. In October 2026 it passed Opportunity\'s driving record of about 28 miles.','A radio fault paused its science from 30 October to 1 December 2026. By 9 December it was back on its main radio.'],
now:()=>[['Martian days on the ground',sols('2021-02-18T20:55Z')],['Earth time there',yrs('2021-02-18')]],f:[['Size','10 feet long, 9 wide, 7 tall'],['Landed','18 February 2021'],['Power','Heat from plutonium']],
s:[SN('mission/mars-2020-perseverance/','NASA: Perseverance'),['GSM News on NASA\'s 11 Dec 2026 update','https://gsmglobalnews.com/article/d20261211-gap1412-persev1.html']]},
{id:'curiosity',n:'Curiosity',m:'curiosity',lon:40,lat:14,st:'on',b:'Working',k:'It has outlasted every other machine on Mars.',
p:['On 23 December 2026 it reached its 5,112th Martian day at work. That broke the record Opportunity had held.','It has been climbing Mount Sharp, a mountain of old layered rock inside Gale Crater, and in August 2026 it had gained a full kilometer of height. It took a selfie to mark the record.'],
now:()=>[['Martian days on the ground',sols('2012-08-06T05:17Z')],['Earth time there',yrs('2012-08-06')]],f:[['Size','10 feet long, 9 wide, 7 tall'],['Landed','6 August 2012'],['Power','Heat from plutonium']],
s:[SN('mission/msl-curiosity/','NASA: Curiosity'),['NASA, by way of Phys.org: the record, 23 Dec 2026','https://phys.org/news/2026-12-nasa-curiosity-mars-rover-longest.html']]},
{id:'mro',n:'Mars Reconnaissance Orbiter',m:'mro',lon:30,lat:14,st:'on',b:'Working',k:'The sharpest eyes around Mars.',
p:['One of its cameras is the largest ever flown to another planet, able to pick out things as small as a dinner table. It has photographed the rovers from above, and even their parachutes.','It is also the switchboard. Pictures from the rovers go up to it, and it passes them on to Earth. When NASA retired the older Mars Odyssey on 7 December 2026, that job got more important.'],
now:()=>[['Circling Mars for',yrs('2006-03-10')]],f:[['Size','21 feet tall, 45 feet across the panels'],['Launched','12 August 2005'],['Arrived','10 March 2006']],
s:[SN('mission/mars-reconnaissance-orbiter/','NASA: Mars Reconnaissance Orbiter')]}]},
{g:'Telescopes',a:[
{id:'hubble',n:'Hubble',m:'hubble',lon:30,lat:14,st:'on',b:'Working, on one gyroscope',k:'Thirty-six years of pictures, and slowly sinking.',
p:['Astronauts carried it up in 1990 and visited to repair it, the last time in 2009. It finished its 200,000th trip around Earth on 19 September 2026.','It has no engine. The thin air at the edge of space is dragging it down, and NASA expects it to fall between 2033 and 2034 unless something lifts it. In October 2026 NASA asked companies for ideas. It has steered with a single gyroscope since 2024.'],
now:()=>[['Trips around Earth, about',num(Math.round((2e5+since('2026-09-19')*15.3)/100)*100)],['In orbit for',yrs('1990-04-24')]],f:[['Size','43.5 feet long'],['Launched','24 April 1990'],['Sees','Visible and ultraviolet light']],
s:[SN('mission/hubble/','NASA: Hubble'),['Orbital Radar: Hubble tracker and re-entry estimate','https://orbitalradar.com/hubble-tracker']]},
{id:'webb',n:'James Webb',m:'webb',lon:20,lat:8,st:'on',b:'Working',k:'A gold mirror behind a sunshade the size of a tennis court.',
p:['It sees infrared light, which is heat, so it has to stay bitterly cold. Five thin layers of shade hide it from the Sun, and the mirror side sits below minus 370 degrees Fahrenheit.','It was too big for its rocket, so it flew folded and opened itself on the way. It works about a million miles from Earth, four times farther than the Moon. That is too far for a repair visit.'],
now:()=>[['Out there for',yrs('2021-12-25')],['Distance from Earth','About 1 million miles']],f:[['Size','Sunshade 69.5 feet long'],['Launched','25 December 2021'],['Mirror','21 feet across, in 18 pieces']],
s:[SN('mission/webb/fact-sheet','NASA: Webb fact sheet'),['NASA: Where is Webb?','https://science.nasa.gov/mission/webb/whereiswebb/']]},
{id:'chandra',n:'Chandra',m:'chandra',lon:35,lat:16,st:'on',b:'Working',k:'It sees the hottest things there are.',
p:['X-rays pour out of exploded stars and the gas around black holes, but our air blocks them. So the telescope has to be in space. Its mirrors are polished to within the thickness of a few atoms.','It swings far out from Earth and back on a long, stretched loop. It can spot X-ray sources more than 20 times fainter than any telescope before it.'],
now:()=>[['In orbit for',yrs('1999-07-23')]],f:[['Size','45 feet long, 64 across the panels'],['Launched','23 July 1999'],['Sees','X-rays']],s:[SN('mission/chandra/','NASA: Chandra')]}]},
{g:'Out among the planets',a:[
{id:'parker',n:'Parker Solar Probe',m:'parker',lon:30,lat:18,st:'on',b:'Working',k:'The fastest thing ever built, and the closest to the Sun.',
p:['It dives through the Sun\'s outer atmosphere, 3.8 million miles above the surface, at about 430,000 miles an hour. A heat shield takes the blast while the instruments ride in its shadow.','It made its 30th dive on 1 December 2026 and checked in healthy four days later.'],
now:()=>[['Next dive, about',nextPass()]],est:'The date is an estimate, from its 88-day lap.',f:[['Size','Heat shield 8 feet across'],['Launched','12 August 2018'],['Top speed','About 430,000 miles an hour']],s:[SN('blogs/parker-solar-probe/2026/12/09/nasas-parker-solar-probe-marks-30th-solar-encounter/','NASA: 30th solar encounter, 9 Dec 2026')]},
{id:'juno',n:'Juno',m:'juno',lon:30,lat:24,st:'on',b:'Working past its deadline',k:'Jupiter\'s stubborn visitor.',
p:['It loops over Jupiter\'s poles, close to the cloud tops, on nothing but sunlight. It has flown past the moons Ganymede, Europa and Io along the way.','Its mission was due to end in September 2025. It kept going, and in May 2026 it photographed Thebe, one of the small inner moons, from about 3,000 miles away.'],
now:()=>[['Circling Jupiter for',yrs('2016-07-04')]],f:[['Size','Body 11.5 feet wide, before the panels'],['Launched','5 August 2011'],['Arrived','4 July 2016']],s:[SN('mission/juno/','NASA: Juno'),['Orbital Radar: where Juno is now','https://orbitalradar.com/deep-space/juno']]},
{id:'osiris',n:'OSIRIS-APEX',m:'osiris',lon:35,lat:18,st:'on',b:'On its way to Apophis',k:'It mailed home a piece of an asteroid, then kept flying.',
p:['As OSIRIS-REx it scooped up part of the asteroid Bennu, and in September 2023 it dropped the sample over Utah: 4.29 ounces, the most ever brought back from an asteroid.','Then it got a new name and a new target. In April 2029 the asteroid Apophis will pass within 20,000 miles of Earth, closer than some satellites, and this will go and meet it.'],
now:()=>[['Days until Apophis passes Earth',num(Math.max(0,Math.ceil(-since('2029-04-13T21:46Z'))))]],f:[['Size','More than 20 feet across the panels'],['Launched','8 September 2016'],['Sample landed','24 September 2023']],s:[SN('mission/osiris-rex/in-depth','NASA: OSIRIS-REx and OSIRIS-APEX')]}]},
{g:'Circling Earth',a:[
{id:'iss',n:'International Space Station',m:'iss',lon:30,lat:26,st:'on',b:'People aboard',k:'Someone has been living up there since 2000.',
p:['It was built in pieces, in orbit, and rides about 260 miles up. It goes around roughly 16 times a day, so the crew sees a sunrise about every hour and a half.','Seven people are spending Christmas 2026 aboard as part of Expedition 75. A spacewalk was planned for Christmas Eve. The station is due to be brought down around the end of 2030.'],
now:()=>[['Lived in without a break for',yrs('2000-11-02')]],f:[['First piece launched','20 November 1998'],['See it yourself','NASA\'s Spot the Station lists when it crosses your sky']],s:[['NASA: space station blog, Dec 2026','https://www.nasa.gov/blogs/spacestation/'],['NASA: Spot the Station','https://spotthestation.nasa.gov/']]}]},
{g:'Finished, but not forgotten',a:[
{id:'mariner4',n:'Mariner 4',m:'mariner4',lon:30,lat:24,st:'done',b:'Ended 1967',k:'The first close-up pictures of another planet.',hand:1,
p:['It flew past Mars in July 1965 and took 21 pictures and part of another. It sent them home so slowly that they took until 3 August to arrive. They showed craters, not canals, and ended a good many daydreams.','The four pale squares at the panel tips are vanes that used the push of sunlight to help steady it.'],
f:[['Launched','28 November 1964'],['Closest to Mars','6,118 miles'],['Width','Nearly 23 feet, tip to tip']],s:[['NASA: Mariner 4 description','https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1964-077A'],SN('mission/mariner-4/','NASA: Mariner 4')]},
{id:'mariner10',n:'Mariner 10',m:'mariner10',lon:30,lat:22,st:'done',b:'Ended 1975',k:'First to use one planet to reach another.',hand:1,
p:['It let Venus bend its path toward Mercury in February 1974, a trick many missions have used since. It then flew past Mercury three times, the last time only 203 miles up.','No other spacecraft saw Mercury up close until 2008. The white skirt at the bottom is its sunshade. It ran out of steering gas on 24 March 1975.'],
f:[['Launched','3 November 1973'],['Width','26 feet across the panels']],s:[['NASA: Mariner 10 description','https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1973-085A']]},
{id:'viking',n:'Viking landers',m:'viking',lon:30,lat:14,st:'done',b:'Ended 1980 and 1982',k:'The first to work on Mars.',
p:['Two landers, two sides of the planet. Viking 1 touched down on 20 July 1976 and took the first photograph from the surface. Viking 2 followed on 3 September.','They scooped up soil and tested it for life, and found no clear sign of any. They were meant to last 90 days. Viking 1 worked for more than six years.'],
f:[['Size','10 feet at its widest'],['Viking 1','Chryse Planitia, 1976 to 1982'],['Viking 2','Utopia Planitia, 1976 to 1980']],s:[SN('mission/viking/','NASA: Viking')]},
{id:'lm',n:'Apollo Lunar Module',m:'lm',lon:25,lat:10,st:'done',b:'Last flown 1972',k:'The only ship that has landed people on another world.',
p:['It never flew in air, so it never had to look like it could. It carried twelve astronauts to the surface in six landings, from 1969 to 1972.','Only the top half came back up. It used the bottom half as a launch pad, so six of those gold-wrapped bases are still standing on the Moon.'],
f:[['Size','23 feet tall, 31 feet across the legs'],['Landings with people','6'],['People carried down','12']],s:[['NASA: Apollo 17','https://www.nasa.gov/feature/50-years-ago-apollo-17-lands-at-taurus-littrow'],['NASA history (SP-4541): Apollo spacecraft','https://american-spacecraft.org/documents/sp-4541/apollo.html']]},
{id:'galileo',n:'Galileo',m:'galileo',lon:30,lat:18,st:'done',b:'Ended 2003',k:'It did the job with a jammed antenna.',recolor:1,
p:['Its umbrella-like main antenna never opened all the way, so it had to whisper everything home through a tiny one. It still circled Jupiter 34 times and dropped a probe into the clouds.','It found good reason to think Europa hides an ocean. So at the end, on 21 September 2003, NASA flew it into Jupiter, to be sure it could never crash there and leave a germ behind.'],
f:[['Size','Main dish 16 feet across, had it opened'],['Launched','18 October 1989'],['Reached Jupiter','7 December 1995']],s:[SN('mission/galileo/','NASA: Galileo')]},
{id:'cassini',n:'Cassini',m:'cassini',lon:30,lat:18,st:'done',b:'Ended 2017',k:'Thirteen years at Saturn.',
p:['It found jets of ice and gas spraying from the moon Enceladus, fed by an ocean under the ice, and seas of liquid methane on Titan. It carried a small probe, Huygens, that landed on Titan.','With its fuel nearly gone, it was steered into Saturn on 15 September 2017, to keep those moons clean.'],
f:[['Size','22 feet tall, 13 feet wide'],['Launched','15 October 1997'],['Reached Saturn','2004']],s:[SN('mission/cassini/','NASA: Cassini')]},
{id:'opportunity',n:'Opportunity',m:'opportunity',lon:40,lat:14,st:'done',b:'Ended 2018',k:'Built for 90 days. It lasted 14 years.',
p:['It drove just over 28 miles, more than a marathon, and held the record for driving on another world until October 2026.','In June 2018 a dust storm darkened the sky over its solar panels, and it never woke up. It rests in a place called Perseverance Valley. Its record for days worked stood until 23 December 2026, when Curiosity passed it.'],
f:[['Size','5.2 feet long'],['Landed','January 2004'],['Martian days worked','5,111']],s:[SN('mission/mer-opportunity/','NASA: Opportunity')]},
{id:'ingenuity',n:'Ingenuity',m:'ingenuity',lon:30,lat:10,st:'done',b:'Grounded 2024',k:'The first aircraft on another planet.',
p:['It weighed four pounds and rode to Mars on Perseverance\'s belly. It was meant to try five flights in 30 days. It made 72, over nearly three years.','The air on Mars is so thin that its blades had to spin many times faster than a helicopter\'s on Earth. One of them broke in a rough landing on 18 January 2024.'],
f:[['Size','1.6 feet tall, rotors 4 feet across'],['First flight','19 April 2021'],['Flown in all','11 miles']],s:[['NASA JPL: Thanks, Ingenuity','https://www.jpl.nasa.gov/videos/thanksingenuity-nasas-mars-helicopter-team-says-goodbye/']]},
{id:'messenger',n:'MESSENGER',m:'messenger',lon:30,lat:16,st:'done',b:'Ended 2015',k:'The first to orbit Mercury.',
p:['It took nearly seven years to get there, and settled into orbit in March 2011. It mapped the whole planet, and showed that the shadowed craters at the poles hold mostly water ice, on the planet nearest the Sun.','When it ran out of fuel, on 30 April 2015, it hit Mercury at about 8,750 miles an hour and made a crater of its own.'],
f:[['Size','Sunshade 8 feet tall'],['Launched','3 August 2004'],['Reached orbit','18 March 2011']],s:[SN('mission/messenger/','NASA: MESSENGER')]},
{id:'dawn',n:'Dawn',m:'dawn',lon:30,lat:20,st:'done',b:'Ended 2018',k:'It orbited two different worlds.',recolor:1,
p:['It reached the giant asteroid Vesta in 2011, circled it for more than a year, then left and went into orbit around the dwarf planet Ceres.','Its engine pushed gently but for a very long time, which is how it could stop at one place, leave, and stop at another. The long wings are its solar panels.'],
f:[['Size','65 feet, wing tip to wing tip'],['Launched','27 September 2007'],['Visited','Vesta and Ceres']],s:[SN('mission/dawn/','NASA: Dawn'),SN('solar-system/asteroids/exploration','NASA: asteroid missions')]}]}];
CRAFTS=CRAFT.flatMap(g=>g.a.map(c=>({...c,g:g.g})));
for(const c of CRAFTS)GLOBES['c-'+c.id]={n:c.n,mesh:c.m,z:c.m==='voyager'?1.65:c.m==='juno'?1.15:1,lon:c.lon,lat:c.lat,tag:'Model',c:(c.hand?'NASA has no 3-D model of this one, so Zenith built it from the measurements in NASA\'s own description. The small details are simplified. ':c.recolor?'NASA\'s own 3-D model, thinned out so it runs on a phone. Its working colors were replaced with more natural ones. ':'NASA\'s own 3-D model, thinned out so it runs on a phone. ')+'Pinch or tap + to look closer. The 6-foot person is drawn to the same scale.',
  by:c.hand?['Zenith, from NASA\'s description','',c.s[0][1]]:[NASAM,'','https://github.com/nasa/NASA-3D-Resources']};

}
