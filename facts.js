/* Every fact in the app. Each names its source (key in SRC).
   chg: true = this figure changes; it leaves the quiz a year after it was checked.
   q = questions. a = accepted answers. t = how it is graded:
   text | num (5% full, 15% half) | exact | year | date | set (name n of them) */
const CHECKED = '2026-12-23';
const SRC = {
  sheet:{o:'NASA',n:'Mars Fact Sheet, NSSDC',u:'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html',copy:'2026-12-22'},
  mars:{o:'NASA',n:'Mars: Facts',u:'https://science.nasa.gov/mars/facts/',copy:'2026-12-22'},
  chron:{o:'NASA',n:'Chronology of Mars Exploration, NSSDC',u:'https://nssdc.gsfc.nasa.gov/planetary/chronology_mars.html',copy:'2026-12-21'},
  index:{o:'NASA',n:'Mars mission index, NSSDC',u:'https://nssdc.gsfc.nasa.gov/planetary/planets/marspage.html',copy:'2026-11-14'},
  moons:{o:'NASA',n:'Mars moons: Facts',u:'https://science.nasa.gov/mars/moons/facts/',copy:'2026-12-20'},
  m4:{o:'NASA',n:'Mariner 4',u:'https://science.nasa.gov/mission/mariner-4/'},
  m9:{o:'NASA',n:'50 Years Ago: Mariner 9 Enters Mars Orbit',u:'https://www.nasa.gov/history/50-years-ago-mariner-9-enters-mars-orbit/'},
  hist:{o:'NASA',n:'25 Years of Continuous Robotic Mars Exploration',u:'https://www.nasa.gov/history/25-years-of-continuous-robotic-mars-exploration-from-pathfinder-to-perseverance/'},
  v1:{o:'NASA',n:'Viking 1',u:'https://science.nasa.gov/mission/viking-1/'},
  vik:{o:'NASA',n:'Viking Project and Astrobiology',u:'https://science.nasa.gov/astrobiology/missions/viking-project/'},
  mer:{o:'NASA',n:'Spirit and Opportunity',u:'https://science.nasa.gov/mission/mars-exploration-rovers-spirit-and-opportunity/'},
  opp:{o:'NASA',n:'Opportunity',u:'https://science.nasa.gov/mission/mer-opportunity/'},
  jpl:{o:'NASA JPL',n:'Perseverance sets off-world distance record',u:'https://www.jpl.nasa.gov/news/nasas-perseverance-sets-off-world-record-for-total-distance-driven/'},
  dist:{o:'NASA',n:'Perseverance blog, 12 Oct 2026',u:'https://science.nasa.gov/blogs/perseverance-mars-rover/2026/10/12/nasas-perseverance-sets-off-world-record-for-total-distance-driven/'},
  jez:{o:'NASA',n:'Perseverance location map',u:'https://science.nasa.gov/mission/mars-2020-perseverance/location-map/'},
  heli:{o:'NASA',n:'Ingenuity Mars Helicopter',u:'https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/'},
  oly:{o:'NASA JPL',n:'Color Mosaic of Olympus Mons, PIA02982',u:'https://images.nasa.gov/details/PIA02982'},
  sun:{o:'NASA JPL',n:"Sunset in Mars' Gale Crater, PIA19400",u:'https://images.nasa.gov/details/PIA19400'},
  cloth:{o:'NASA JPL',n:'Pride of the West and Mars',u:'https://science.nasa.gov/photojournal/pride-of-the-west-and-mars/'},
  clothd:{o:'NASA',n:'Ingenuity makes final landing',u:'https://www.nasa.gov/wp-content/uploads/2025/09/appel-nasas-ingenuity-rotorcraft-makes-final-landing-on-mars.pdf'},
  song:{o:'NASA',n:'Happy Birthday, Curiosity!',u:'https://svs.gsfc.nasa.gov/11331'},
  mtri:{o:'NASA',n:'Triumph of Mariner 4',u:'https://science.nasa.gov/mars/triumph-of-mariner-4/'},
  vfoto:{o:'NASA JPL',n:'First photograph on Mars, PIA00381',u:'https://images.nasa.gov/details/PIA00381'},
  self:{o:'NASA JPL',n:"Perseverance's selfie with Ingenuity, PIA24542",u:'https://images.nasa.gov/details/PIA24542'},
  la3:{o:'Los Alamos Lab',lab:1,n:'Lithium',u:'https://periodic.lanl.gov/3.shtml'},
  la4:{o:'Los Alamos Lab',lab:1,n:'Beryllium',u:'https://periodic.lanl.gov/4.shtml'},
  la5:{o:'Los Alamos Lab',lab:1,n:'Boron',u:'https://periodic.lanl.gov/5.shtml'},
  la6:{o:'Los Alamos Lab',lab:1,n:'Carbon',u:'https://periodic.lanl.gov/6.shtml'},
  la9:{o:'Los Alamos Lab',lab:1,n:'Fluorine',u:'https://periodic.lanl.gov/9.shtml'},
  la10:{o:'Los Alamos Lab',lab:1,n:'Neon',u:'https://periodic.lanl.gov/10.shtml'},
  esc:{o:'NASA',n:'ESCAPADE blog, 2 Nov 2026',u:'https://science.nasa.gov/blogs/escapade/2026/11/02/nasas-twin-escapade-spacecraft-to-slingshot-past-earth-on-way-to-mars/'},
  escl:{o:'NASA',n:'ESCAPADE launch release 25-068',u:'https://www.nasa.gov/news-release/nasa-blue-origin-launch-two-spacecraft-to-study-mars-solar-wind/'},
  core25:{o:'Peer-reviewed',n:'Bi et al., Nature 645, 2025',u:'https://www.nature.com/articles/s41586-025-09361-9'},
  spin:{o:'Peer-reviewed',n:'Spin state and deep interior structure of Mars, Nature, 2023',u:'https://pubmed.ncbi.nlm.nih.gov/37316663/'},
  m4j:{o:'NASA JPL',n:'Advances in NASA imaging',u:'https://www.jpl.nasa.gov/news/advances-in-nasa-imaging-changed-how-world-sees-mars/'},
  core23:{o:'Peer-reviewed',n:'Evidence for a liquid silicate layer, Nature, 2023',u:'https://www.nature.com/articles/s41586-023-06586-4'},
  nistpt:{o:'NIST',n:'Periodic Table: Atomic Properties of the Elements, 2024',u:'https://www.nist.gov/system/files/documents/2024/06/25/NIST_periodictable_August24-print.pdf'},
  iso:{o:'NIST',n:'Atomic Weights and Isotopic Compositions',u:'https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl?ele=&ascii=html&isotype=some',copy:'2026-12-11'},
  nistb:{o:'NIST',n:"The Periodic Table: It's More than Just Chemistry and Physics",u:'https://www.nist.gov/blogs/taking-measure/periodic-table-its-more-just-chemistry-and-physics'},
  iupac:{o:'IUPAC',n:'Abridged Standard Atomic Weights 2024 (CIAAW)',u:'https://ciaaw.org/abridged-atomic-weights.htm',copy:'2026-12-22'},
  bnl:{o:'Brookhaven Lab',lab:1,n:'Origin of the Elements and Their Discoverers',u:'https://www.nndc.bnl.gov/content/elements.html',copy:'2026-12-23'},
  nih:{o:'NIH PubChem',lab:1,n:'Periodic table data',u:'https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV',copy:'2026-10-30'},
  la1:{o:'Los Alamos Lab',lab:1,n:'Hydrogen',u:'https://periodic.lanl.gov/1.shtml'},
  la2:{o:'Los Alamos Lab',lab:1,n:'Helium',u:'https://periodic.lanl.gov/2.shtml'},
  la7:{o:'Los Alamos Lab',lab:1,n:'Nitrogen',u:'https://periodic.lanl.gov/7.shtml'},
  la8:{o:'Los Alamos Lab',lab:1,n:'Oxygen',u:'https://periodic.lanl.gov/8.shtml'}
};
const T=(q,...a)=>({q,t:'text',a}), Y=(q,y)=>({q,t:'year',a:[y]}), X=(q,...a)=>({q,t:'exact',a}),
  D=(q,d)=>({q,t:'date',a:[d]}), S=(q,n,items)=>({q,t:'set',n,a:items}),
  /* N(question, value, unit words, [other value, other unit words]) */
  N=(q,v,u,alt)=>({q,t:'num',a:[{v,u},...(alt?[{v:alt[0],u:alt[1]}]:[])]});
const km=['km','kilometers','kilometres'], mi=['mi','mile','miles'], degC=['c','°c','celsius'], degF=['f','°f','fahrenheit'];

/* id, page, section, label, value, detail, source, questions, extra */
const FACTS = [
 // MARS: overview
 ['m-name','mars','overview','Named for','Roman god of war','Its reddish color called blood to mind.','mars',[T('Mars takes its name from the Roman god of what?','war')]],
 ['m-egypt','mars','overview','Egyptian name','Her Desher','It meant "the red one."','mars',[T('The Egyptians called Mars "Her Desher." What did it mean?','the red one','red one','red')]],
 ['m-rad','mars','overview','Mean radius','3,389.5 km','About 2,106 miles, roughly half of Earth\'s. At the equator it is 3,396.2 km, at the poles 3,376.2 km.','sheet+mars',[N('What is the mean radius of Mars, in km?',3389.5,km,[2106,mi])]],
 ['m-dist','mars','overview','Average distance from the Sun','1.5 AU','228 million km, or 142 million miles.','mars',[N('On average, how far is Mars from the Sun, in AU (Earth\'s distance = 1)?',1.5,['au'])]],
 ['m-light','mars','overview','Sunlight travel time','13 minutes','','mars',[N('How many minutes does sunlight take to reach Mars?',13,['min','mins','minutes','minute'])]],
 ['m-year','mars','overview','Length of year','687 Earth days','That is 669.6 Martian days.','mars',[N('How long is a Martian year, in Earth days?',687,['days','day','earth days'])]],
 ['m-sol','mars','overview','Length of day','24.6 hours','A Martian day is called a sol.','mars',[T('What is a Martian day called?','sol','a sol')]],
 ['m-tilt','mars','overview','Axial tilt','25.19°','Earth\'s is 23.4°.','sheet+mars',[N('What is the axial tilt of Mars, in degrees?',25.19,['deg','degrees','°'])]],
 ['m-season','mars','overview','Longest season','Northern spring','It lasts 194 sols.','mars',[T('In the northern hemisphere of Mars, which season lasts longest?','spring','northern spring')]],
 // composition
 ['m-co2','mars','composition','Main gas','Carbon dioxide, 95.1%','','sheet',[T('Which gas makes up most of the atmosphere of Mars?','carbon dioxide','co2')]],
 ['m-n2','mars','composition','Next most common gases','Nitrogen 2.59%, argon 1.94%','Oxygen is only 0.16%.','sheet',[T('What is the second most common gas in the atmosphere of Mars?','nitrogen','n2')]],
 ['m-avgt','mars','composition','Average temperature','-59 °C','About 214 K.','sheet',[N('What is the average temperature of Mars, in °C?',-59,degC)]],
 ['m-ext','mars','composition','Temperature extremes','20 °C to -153 °C','70 °F down to about -225 °F.','mars',[N('What is the coldest temperature NASA lists for Mars, in °C?',-153,degC,[-225,degF])]],
 ['m-red','mars','composition','Why it is red','Rusting iron','Iron in the rocks and dust oxidizes.','mars',[T('Mars looks red because which metal in its soil has rusted?','iron','fe')]],
 ['m-core','mars','composition','What the core is made of','Iron, nickel and sulfur','','mars',[S('Name the three elements NASA lists in the core of Mars.',3,[['iron','fe'],['nickel','ni'],['sulfur','sulphur','s']])]],
 ['m-inner','mars','composition','Solid inner core','About 613 km in radius','Give or take 67 km. Reported in 2025 from quakes recorded by NASA\'s InSight lander.','core25+spin',[T('Which NASA lander recorded the quakes that revealed the solid inner core of Mars?','insight')],{chg:1,note:'New science. An earlier study of InSight data argued against a solid inner core.'}],
 ['m-mag','mars','composition','Magnetic field','No global field today','Strongly magnetized crust in the south points to one about 4 billion years ago.','mars',[N('Magnetized crust suggests Mars had a magnetic field about how many billion years ago?',4,['billion','billion years','bn'])]],
 // surface
 ['m-oly','mars','surface','Largest volcano in the solar system','Olympus Mons','Its base is about the size of Arizona.','mars',[T('What is the largest volcano in the solar system?','olympus mons','mount olympus mons'),T('The base of Olympus Mons is about the size of which US state?','arizona','az')]],
 ['m-val','mars','surface','Largest canyon in the solar system','Valles Marineris','About 3,870 km (2,400 miles) long, up to 600 km wide and 9.3 km deep.','mars',[T('What is the largest canyon in the solar system?','valles marineris','mariner valley'),N('About how long is Valles Marineris, in miles?',2400,mi,[3870,km])]],
 ['m-area','mars','surface','Surface area','Close to Earth\'s dry land','','mars',[T('The surface area of Mars nearly equals the area of what on Earth?','dry land','land','all dry land','its dry land','earths dry land','landmass','the continents','continents')]],
 ['m-water','mars','surface','Water','Ice near the poles','Old river valleys and flood marks date to about 3.5 billion years ago.','mars',[N('Ancient floods on Mars happened about how many billion years ago?',3.5,['billion','billion years','bn'])]],
 ['m-dust','mars','surface','Dust storms','Can last for months','Winds in a dust storm run 17 to 30 m/s.','mars+sheet',[]],
 // moons
 ['m-moons','mars','moons','Known moons','2: Phobos and Deimos','','moons',[X('How many known moons does Mars have?',2),S('Name both moons of Mars.',2,[['phobos'],['deimos']])],{chg:1}],
 ['m-hall','mars','moons','Discovered by','Asaph Hall, 1877','He found Deimos first, and Phobos six nights later.','moons',[T('Who discovered the moons of Mars?','asaph hall','hall'),Y('In what year were the moons of Mars discovered?',1877),T('Which moon of Mars was discovered first?','deimos')]],
 ['m-mean','mars','moons','What the names mean','Phobos: fear. Deimos: dread.','They were sons of Ares, the Greek counterpart of Mars.','moons',[T('What does the name Phobos mean?','fear'),T('What does the name Deimos mean?','dread','terror'),T('Phobos and Deimos were sons of which Greek god?','ares')]],
 ['m-size','mars','moons','Larger moon','Phobos','Radii of 13.0 × 11.4 × 9.1 km, against 7.8 × 6.0 × 5.1 km for Deimos.','sheet',[T('Which is the larger moon of Mars?','phobos')]],
 ['m-pho','mars','moons','Orbit of Phobos','Three times a day','It flies about 6,000 km above the surface, closer than any other known moon is to its planet.','moons',[T('Which moon orbits closer to its planet than any other known moon?','phobos'),X('About how many times a day does Phobos circle Mars?',3)]],
 ['m-dei','mars','moons','Orbit of Deimos','About 30 hours','','moons',[N('About how many hours does Deimos take to orbit Mars?',30,['hours','hour','h','hr','hrs'])]],
 ['m-fate','mars','moons','Fate of Phobos','Doomed within about 50 million years','It sinks about 1.8 meters a century, and will hit Mars or break up into a ring.','moons',[N('Within about how many million years will Phobos crash or break apart?',50,['million','million years','m'])]],
 ['m-stick','mars','moons','Largest crater on Phobos','Stickney','About 10 km wide, named for the maiden name of Angelina Hall.','moons',[T('What is the name of the giant crater on Phobos?','stickney','stickney crater')]],
 // crewed
 ['m-crew','mars','crewed','Crewed missions to Mars','None','NASA\'s chronology of Mars exploration lists only robotic missions.','chron',[X('How many crewed missions have reached Mars?',0)],{chg:1}],
 // milestones
 ['m-m4','mars','missions','First flyby','Mariner 4, 14 July 1965','It returned the first close-up images of another planet, 21 complete frames.','m4+m4j',[T('Which spacecraft made the first successful flyby of Mars?','mariner 4','mariner iv'),D('On what date did that first flyby of Mars happen? (Mariner 4)','1965-07-14')],{note:'One heading on this NASA page says June 14. Its own text, and JPL, say July 14.'}],
 ['m-m9','mars','missions','First to orbit another planet','Mariner 9, 13 November 1971','A dust storm hid the surface when it arrived.','m9',[T('Which spacecraft was the first to orbit a planet other than Earth?','mariner 9','mariner ix'),Y('In what year did Mariner 9 enter orbit around Mars?',1971)],{note:'US date.'}],
 ['m-m3','mars','missions','First to survive a landing','Mars 3, 1971','The Soviet lander fell silent seconds after touching down.','v1',[T('Which Soviet lander reached the surface of Mars in 1971 but went silent within seconds?','mars 3','mars iii')]],
 ['m-v1','mars','missions','First truly successful landing','Viking 1, 20 July 1976','It set down in Chryse Planitia, the Plains of Gold.','vik',[T('Which spacecraft made the first truly successful landing on Mars?','viking 1','viking i'),D('On what date did Viking 1 land on Mars?','1976-07-20'),T('On which Martian plain did Viking 1 land?','chryse planitia','chryse','plains of gold')]],
 ['m-v2','mars','missions','Second Viking landing','Viking 2, 3 September 1976','It set down in Utopia Planitia.','vik',[T('On which Martian plain did Viking 2 land?','utopia planitia','utopia')]],
 ['m-spi','mars','missions','Twin rovers land','Spirit 3 Jan 2004, Opportunity 24 Jan 2004','Spirit finished in 2010.','mer',[S('Name the twin NASA rovers that landed on Mars in January 2004.',2,[['spirit'],['opportunity','oppy']])],{note:'US dates.'}],
 ['m-opl','mars','missions','Last contact with Opportunity','10 June 2018','A planet-wide dust storm covered the solar-powered rover.','mer',[T('What ended the Opportunity rover\'s mission in 2018?','dust storm','a dust storm','global dust storm','planet wide dust storm','storm')]],
 ['m-cur','mars','missions','Curiosity lands','Gale Crater, 2012','','jpl',[T('In which crater did the Curiosity rover land?','gale crater','gale'),Y('In what year did Curiosity land on Mars?',2012)]],
 ['m-per','mars','missions','Perseverance lands','Jezero Crater, 18 February 2021','The site holds an ancient river delta.','jez',[T('In which crater did the Perseverance rover land?','jezero crater','jezero'),D('On what date did Perseverance land on Mars?','2021-02-18')]],
 ['m-heli','mars','missions','First powered flight on another planet','Ingenuity, 19 April 2021','','heli',[T('What was the name of the first helicopter to fly on Mars?','ingenuity')]],
 ['m-escl','mars','missions','ESCAPADE launch','13 November 2025','Two identical orbiters, launched on Blue Origin\'s New Glenn rocket.','escl',[T('Which rocket launched NASA\'s twin ESCAPADE spacecraft?','new glenn')],{chg:1}],
 ['m-esca','mars','missions','ESCAPADE arrival','Planned for 7 and 9 September 2027','','esc',[Y('In what year are the ESCAPADE orbiters due at Mars?',2027)],{chg:1}],
 ['m-hope','mars','missions','Nations with their own Mars orbiters','UAE, India, China','Hope (UAE), Mangalyaan (India) and Tianwen-1 (China, which also carried a rover).','index',[T('Which country sent the Hope orbiter to Mars?','united arab emirates','uae','the uae','emirates'),T('Which country sent the Mangalyaan orbiter to Mars?','india'),T('Which country sent Tianwen-1 to Mars?','china')]],
 ['m-olh','mars','surface','How tall is Olympus Mons?','24 km above the plains around it','About 15 miles up and 600 km across.','oly',[N('How high does Olympus Mons rise above the plains around it, in km?',24,km,[15,mi])],{note:'NASA\'s Mars page says 40 km. NASA\'s own Viking orbiter image notes say 24 km, so I use that.'}],
 ['m-blue','mars','surface','Color of a Martian sunset','Blue','Fine dust lets blue light through better than red.','sun',[T('What color is the sky around a sunset on Mars?','blue','light blue','bluish')]],
 ['m-wright','mars','records','Cargo aboard Ingenuity','A scrap of the Wright brothers\' first airplane','A half-inch square of cotton muslin from the wing of the 1903 Flyer.','cloth',[T('Ingenuity carried a scrap of cloth to Mars from which famous aircraft?','wright flyer','wright brothers flyer','the wright brothers plane','wright brothers plane','wright brothers airplane','flyer 1','flyer','1903 flyer','kitty hawk flyer','kitty hawk')]],
 ['m-song','mars','records','First birthday song on Mars','Happy Birthday, played by Curiosity','It hummed the tune with a lab instrument one year after landing.','song',[T('Which rover played Happy Birthday to itself on Mars?','curiosity')]],
 ['m-ghoul','mars','records','The spacecraft-eating monster','The Great Galactic Ghoul','A joke at NASA\'s JPL, after so many Mars missions vanished.','hist',[T('What did JPL staff jokingly blame for lost Mars missions?','great galactic ghoul','the great galactic ghoul','galactic ghoul','ghoul')]],
 ['m-unit','mars','missions','Lost to a units mix-up','Mars Climate Orbiter, 23 September 1999','Metric and English units got crossed, and it flew too low.','hist',[T('Which spacecraft was lost at Mars in 1999 because metric and English units got mixed up?','mars climate orbiter','climate orbiter')]],
 ['m-soj','mars','missions','First wheels on Mars','Sojourner, July 1997','The 23-pound rover rode in on Mars Pathfinder, which bounced down on airbags on 4 July.','hist',[T('What was the first rover to drive on Mars?','sojourner'),D('On what date did Mars Pathfinder land?','1997-07-04')]],
 ['m-phx','mars','missions','Farthest-north landing','Phoenix, 25 May 2008','It confirmed water ice near the north pole.','hist',[T('Which lander made the northernmost landing on Mars and confirmed water ice?','phoenix')]],
 ['m-zhu','mars','missions','Second nation to drive on Mars','China, May 2021','Its rover Zhurong rolled across Utopia Planitia.','hist',[T('What was the name of China\'s first Mars rover?','zhurong'),T('Which country was second to drive a rover on Mars?','china')]],
 ['m-mox','mars','records','Air made on Mars','Oxygen, from carbon dioxide','An experiment called MOXIE, riding on Perseverance, did it first.','hist',[T('What gas did the MOXIE experiment make on Mars?','oxygen','o2')]],
 ['m-hand','mars','records','First TV picture of Mars','Colored in by hand','The team could not wait for the computers, so they colored strips of printed numbers.','m4j',[]],
 // records
 ['m-drive','mars','records','Farthest drive on another world','Perseverance, 28.10 miles','45.22 km as of 11 October 2026, the day it passed Opportunity.','dist',[T('Which rover holds the record for distance driven on another world?','perseverance','percy')],{chg:1,asof:'2026-10-11',note:'Older trivia lists still say Opportunity.'}],
 ['m-oppd','mars','records','Opportunity\'s final distance','28.06 miles','45.16 km, driven from 2004 to 2018.','dist',[T('Which rover held the off-world driving record until October 2026?','opportunity','oppy'),N('How far did Opportunity drive, in miles?',28.06,mi,[45.16,km])]],
 ['m-opy','mars','records','Opportunity\'s working life','Almost 15 years','','opp',[N('About how many years did Opportunity operate on Mars?',15,['years','year','yrs'])]],
 ['m-72','mars','records','Ingenuity\'s flights','72','It was built for no more than five. Its last was on 18 January 2024.','heli',[N('How many flights did Ingenuity complete on Mars?',72,['flights'])]],
 ['m-head','mars','records','Warm feet, cold head','24 °C at your feet, 0 °C at your head','That is noon at the equator: about 75 °F and 32 °F.','mars',[]]
];

/* Mission log: name, launch date, what it was. All launch data from NASA's NSSDC chronology. */
const LOG = [
 ['Mars 1960A','1960-10-10','Flyby attempt','Launch failed'],['Mars 1960B','1960-10-14','Flyby attempt','Launch failed'],
 ['Sputnik 22','1962-10-24','Flyby attempt',''],['Mars 1','1962-11-01','Flyby','Contact lost'],['Sputnik 24','1962-11-04','Lander attempt',''],
 ['Mariner 3','1964-11-05','Flyby attempt',''],['Mariner 4','1964-11-28','Flyby',''],['Zond 2','1964-11-30','Flyby','Contact lost'],
 ['Zond 3','1965-07-18','Moon flyby','Mars test vehicle'],['Mariner 6','1969-02-25','Flyby',''],['Mariner 7','1969-03-27','Flyby',''],
 ['Mars 1969A','1969-03-27','Orbiter attempt','Launch failed'],['Mars 1969B','1969-04-02','Orbiter attempt','Launch failed'],
 ['Mariner 8','1971-05-09','Orbiter attempt','Launch failed'],['Cosmos 419','1971-05-10','Orbiter and lander attempt',''],
 ['Mars 2','1971-05-19','Orbiter','Lander attempt'],['Mars 3','1971-05-28','Orbiter and lander',''],['Mariner 9','1971-05-30','Orbiter',''],
 ['Mars 4','1973-07-21','Flyby','Orbiter attempt'],['Mars 5','1973-07-25','Orbiter',''],['Mars 6','1973-08-05','Lander','Contact lost'],
 ['Mars 7','1973-08-09','Flyby','Lander attempt'],['Viking 1','1975-08-20','Orbiter and lander',''],['Viking 2','1975-09-09','Orbiter and lander',''],
 ['Phobos 1','1988-07-07','Orbiter attempt','Phobos landers'],['Phobos 2','1988-07-12','Orbiter','Phobos lander attempt'],
 ['Mars Observer','1992-09-25','Orbiter attempt','Contact lost'],['Mars Global Surveyor','1996-11-07','Orbiter',''],
 ['Mars 96','1996-11-16','Orbiter and lander attempt',''],['Mars Pathfinder','1996-12-04','Lander and rover',''],['Nozomi','1998-07-03','Orbiter',''],
 ['Mars Climate Orbiter','1998-12-11','Orbiter attempt',''],['Mars Polar Lander','1999-01-03','Lander attempt',''],['Deep Space 2','1999-01-03','Penetrator attempt',''],
 ['2001 Mars Odyssey','2001-04-07','Orbiter',''],['Mars Express','2003-06-02','Orbiter and lander',''],['Spirit','2003-06-10','Rover',''],
 ['Opportunity','2003-07-08','Rover',''],['Mars Reconnaissance Orbiter','2005-08-12','Orbiter',''],['Phoenix','2007-08-04','Lander',''],
 ['Phobos-Grunt','2011-11-08','Phobos lander attempt',''],['Yinghuo-1','2011-11-08','Orbiter attempt',''],['Mars Science Laboratory (Curiosity)','2011-11-26','Rover',''],
 ['Mangalyaan','2013-11-05','Orbiter',''],['MAVEN','2013-11-18','Orbiter',''],['ExoMars 2016','2016-03-14','Orbiter and lander',''],
 ['InSight','2018-05-05','Lander',''],['Hope','2020-07-19','Orbiter',''],['Tianwen-1','2020-07-23','Orbiter and rover',''],
 ['Mars 2020 (Perseverance)','2020-07-30','Rover and helicopter','']
];

/* Elements. m/b = melting and boiling point in kelvin (NIH PubChem). iso = natural isotopes (NIST). */
const ELS = [
 {z:1,s:'H',n:'Hydrogen',w:'1.0080',st:'Gas',k:'Nonmetal',m:13.81,b:20.28,cfg:'1s¹',en:'2.20',iso:'Hydrogen-1 99.9885%, hydrogen-2 0.0115%'},
 {z:2,s:'He',n:'Helium',w:'4.0026',st:'Gas',k:'Noble gas',m:.95,b:4.22,cfg:'1s²',iso:'Helium-4 99.999866%, helium-3 0.000134%',mn:'Melting point needs high pressure. At normal pressure helium never freezes.'},
 {z:3,s:'Li',n:'Lithium',w:'6.94',st:'Solid',k:'Alkali metal',m:453.65,b:1615,cfg:'[He] 2s¹',en:'0.98',iso:'Lithium-7 92.41%, lithium-6 7.59%'},
 {z:4,s:'Be',n:'Beryllium',w:'9.0122',st:'Solid',k:'Alkaline earth metal',m:1560,b:2744,cfg:'[He] 2s²',en:'1.57',iso:'Beryllium-9 100%'},
 {z:5,s:'B',n:'Boron',w:'10.81',st:'Solid',k:'Metalloid',m:2348,b:4273,cfg:'[He] 2s² 2p¹',en:'2.04',iso:'Boron-11 80.1%, boron-10 19.9%'},
 {z:6,s:'C',n:'Carbon',w:'12.011',st:'Solid',k:'Nonmetal',m:3823,b:4098,cfg:'[He] 2s² 2p²',en:'2.55',iso:'Carbon-12 98.93%, carbon-13 1.07%'},
 {z:7,s:'N',n:'Nitrogen',w:'14.007',st:'Gas',k:'Nonmetal',m:63.15,b:77.36,cfg:'[He] 2s² 2p³',en:'3.04',iso:'Nitrogen-14 99.636%, nitrogen-15 0.364%'},
 {z:8,s:'O',n:'Oxygen',w:'15.999',st:'Gas',k:'Nonmetal',m:54.36,b:90.2,cfg:'[He] 2s² 2p⁴',en:'3.44',iso:'Oxygen-16 99.757%, oxygen-18 0.205%, oxygen-17 0.038%'},
 {z:9,s:'F',n:'Fluorine',w:'18.998',st:'Gas',k:'Halogen',m:53.53,b:85.03,cfg:'[He] 2s² 2p⁵',en:'3.98',iso:'Fluorine-19 100%'},
 {z:10,s:'Ne',n:'Neon',w:'20.180',st:'Gas',k:'Noble gas',m:24.56,b:27.07,cfg:'[He] 2s² 2p⁶',iso:'Neon-20 90.48%, neon-22 9.25%, neon-21 0.27%'}
];
for (const e of ELS) {
  const p='el-'+e.z, C=k=>{const c=k-273.15;return c.toFixed(1).replace('-0.0','0.0')+' °C';};
  FACTS.push(
   [p+'-id',p,'identity','Atomic number and symbol',e.z+', '+e.s,'','nistpt',[T('Which element has atomic number '+e.z+'?',e.n.toLowerCase()),X('What is the atomic number of '+e.n.toLowerCase()+'?',e.z),{q:'What is the chemical symbol for '+e.n.toLowerCase()+'?',t:'symbol',a:[e.s]}]],
   [p+'-k',p,'identity','Kind',e.k,e.st+' at room temperature.','nih',e.k==='Nonmetal'?[]:[T('What family or type of element is '+e.n.toLowerCase()+'?',...({'Alkali metal':['alkali metal','alkali','alkali metals'],'Alkaline earth metal':['alkaline earth metal','alkaline earth','alkaline earth metals'],'Noble gas':['noble gas','noble gases','inert gas'],'Halogen':['halogen','halogens'],'Metalloid':['metalloid','semimetal','semi metal']})[e.k])]]
  );
}
FACTS.push(
 ['h-disc','el-1','history','Recognized by','Henry Cavendish, 1766','He was an English physicist.','bnl+la1+nih',[T('Who discovered hydrogen?','henry cavendish','cavendish'),Y('In what year was hydrogen discovered?',1766)],{note:'Los Alamos prints 1776. Brookhaven and NIH both give 1766.'}],
 ['h-name','el-1','history','Name means','Water-forming','From Greek. It makes water when it burns in air.','bnl',[T('The name hydrogen comes from Greek for what?','water forming','water former','water maker','forming water','forms water','water')]],
 ['h-most','el-1','oddities','Most abundant element in the universe','Hydrogen','It makes up three quarters of the universe\'s mass, by Los Alamos\'s estimate.','la1',[T('What is the most abundant element in the universe?','hydrogen','h')]],
 ['he-disc','el-2','history','First seen','In the Sun, 1868','Pierre Janssen saw its light during a solar eclipse. Norman Lockyer found it independently and named it.','bnl',[T('Which element was found in the Sun before it was found on Earth?','helium','he'),Y('In what year was helium first detected?',1868)]],
 ['he-earth','el-2','history','Found on Earth','William Ramsay, 1895','He found it in cleveite, a uranium ore.','bnl',[T('Who identified helium on Earth in 1895?','william ramsay','ramsay','sir william ramsay')]],
 ['he-name','el-2','history','Named for','The Sun','From the Greek helios.','bnl',[T('Helium is named for what?','the sun','sun','helios')]],
 ['he-boil','el-2','oddities','Lowest boiling point of any element','Helium','It is also the only element that cannot be frozen at normal air pressure.','la2',[T('Which element has the lowest boiling point?','helium','he')]],
 ['li-disc','el-3','history','Discovered by','Johan August Arfwedson, 1818','He was Swedish, and found it in the mineral petalite.','bnl+nih',[T('Who discovered lithium?','johan august arfwedson','arfwedson','johan arfwedson')],{note:'NIH lists 1817, so the year stays out of the quiz.'}],
 ['li-name','el-3','history','Name means','Stone','It was thought to occur only in minerals.','bnl',[T('Lithium takes its name from a word for what?','stone','rock')]],
 ['be-disc','el-4','history','Discovered by','Nicolas-Louis Vauquelin, 1797','He found it in beryl and emerald.','bnl',[T('Who discovered beryllium?','vauquelin','nicolas louis vauquelin','nicholas louis vauquelin','louis nicolas vauquelin'),T('Beryllium is named after which mineral?','beryl')]],
 ['be-sweet','el-4','oddities','Old name','Glucinium','Its salts taste sweet. IUPAC settled on beryllium in 1949.','bnl',[T('What was beryllium called before 1949, because its salts taste sweet?','glucinium','glucinum')]],
 ['b-disc','el-5','history','First isolated','1808','Gay-Lussac and Thénard in France got it in impure form. Humphry Davy in England made it by electrolysis the same year.','bnl',[Y('In what year was boron first isolated?',1808),T('Which English chemist isolated boron in 1808 by electrolysis?','humphry davy','davy','sir humphry davy')]],
 ['b-name','el-5','history','Name comes from','Arabic buraq, "white"','','bnl',[T('Boron\'s name traces to an Arabic word for which color?','white')]],
 ['c-known','el-6','history','Known since','Prehistoric times','As charcoal and soot. Its name is from the Latin carbo, charcoal.','bnl',[T('Carbon\'s name comes from the Latin word for what?','charcoal','coal')]],
 ['c-dia','el-6','oddities','Proved diamond is pure carbon','Smithson Tennant, 1797','','bnl',[T('Which English chemist proved diamond is pure carbon?','smithson tennant','tennant')]],
 ['n-disc','el-7','history','Discovered by','Daniel Rutherford, 1772','He was a Scottish physician and chemist.','bnl',[T('Who discovered nitrogen?','daniel rutherford','rutherford'),Y('In what year was nitrogen discovered?',1772)]],
 ['n-air','el-7','oddities','Share of Earth\'s air','About 78%','Yet it is only 0.0019% of Earth\'s crust.','la7',[T('Which gas makes up most of Earth\'s atmosphere?','nitrogen','n2'),N('Nitrogen makes up about what percent of Earth\'s atmosphere?',78,['%','percent'])]],
 ['o-disc','el-8','history','Discovered by','Scheele, 1771, and Priestley, 1774','Priestley usually gets the credit because he published first.','bnl',[T('Which English clergyman is usually credited with discovering oxygen?','joseph priestley','priestley'),T('Which Swedish chemist found oxygen before Priestley but published later?','carl wilhelm scheele','scheele','carl scheele')]],
 ['o-name','el-8','history','Name means','Acid-forming','Lavoisier wrongly thought all acids came from it.','bnl',[T('Oxygen\'s name comes from Greek for forming what?','acid','acids','acid forming')]],
 ['o-crust','el-8','oddities','Share of Earth\'s crust','49.2% by weight','Oxygen is also about two thirds of the human body.','la8',[N('Oxygen makes up about what percent of Earth\'s crust by weight?',49.2,['%','percent'])]],
 ['f-disc','el-9','history','First isolated','Henri Moissan, 1886','Scheele had recognized it in hydrofluoric acid in 1771.','bnl+nih+la9',[T('Who first isolated fluorine?','henri moissan','moissan'),Y('In what year was fluorine first isolated?',1886)],{note:'NIH lists 1670 as the discovery year. Los Alamos gives 1866 for the isolation, where Brookhaven gives 1886.'}],
 ['f-name','el-9','history','Name comes from','Latin fluere, "to flow"','The mineral fluorspar was used to help metals melt and flow.','bnl',[T('Fluorine\'s name comes from the Latin for what?','to flow','flow','flux','flowing')]],
 ['ne-disc','el-10','history','Discovered by','William Ramsay and Morris Travers, 1898','They found it in liquefied air.','bnl',[S('Name the two chemists who discovered neon.',2,[['william ramsay','ramsay','sir william ramsay'],['morris travers','travers','morris william travers']]),Y('In what year was neon discovered?',1898)]],
 ['ne-name','el-10','history','Name means','New','From the Greek neos.','bnl',[T('What does the name neon mean?','new')]],
);
/* added for the magazine */
FACTS.push(
 ['li-light','el-3','oddities','Lightest metal','Lithium','It is about half as dense as water, so it floats.','la3',[T('What is the lightest metal?','lithium','li')]],
 ['li-red','el-3','oddities','Flame color','Crimson','Burn it hard enough and the flame turns bright white.','la3',[T('What color flame does lithium give?','crimson','red','crimson red','deep red')]],
 ['be-spark','el-4','oddities','Tools that never spark','Beryllium mixed with copper','','la4',[T('Which element is mixed with copper to make tools that do not spark?','beryllium','be')]],
 ['b-green','el-5','oddities','Color in fireworks and flares','Green','','la5',[T('What color does boron give a flare?','green')]],
 ['b-hard','el-5','oddities','A rival to diamond','Boron nitride','It can be made as hard as diamond.','la5',[T('Which boron compound can be as hard as diamond?','boron nitride')]],
 ['c-forms','el-6','oddities','Two faces of one element','Diamond and graphite','One is among the hardest materials known, the other among the softest.','la6',[S('Name the two famous solid forms of pure carbon, one very hard and one very soft.',2,[['diamond','diamonds'],['graphite']])]],
 ['c-many','el-6','oddities','Known carbon compounds','Close to ten million','','la6',[N('About how many million carbon compounds are known?',10,['million','m'])]],
 ['f-react','el-9','oddities','Most reactive element','Fluorine','Glass, ceramics and even water burn in it.','la9',[T('What is the most reactive element?','fluorine','f')]],
 ['f-look','el-9','oddities','What it looks like','A pale yellow gas','','la9',[T('What color is fluorine gas?','yellow','pale yellow')]],
 ['ne-glow','el-10','oddities','Color in a glowing tube','Reddish orange','','la10',[T('What color does neon glow in a tube?','reddish orange','red orange','orange red','orange','red','orangish red')]],
 ['l-one','lists','lists','Elements with a one-letter symbol','14 of them','H, B, C, N, O, F, P, S, K, V, Y, I, W, U','nih',[X('How many elements have a one-letter symbol?',14),
  S('Name all 14 elements with a one-letter symbol.',14,[['hydrogen','h'],['boron','b'],['carbon','c'],['nitrogen','n'],['oxygen','o'],['fluorine','f'],['phosphorus','p'],['sulfur','sulphur','s'],['potassium','k'],['vanadium','v'],['yttrium','y'],['iodine','i'],['tungsten','w','wolfram'],['uranium','u']]),
  S('Two elements have a one-letter symbol that does not match the first letter of their English name. Name both.',2,[['potassium'],['tungsten']])]],
 ['l-noble','lists','lists','The noble gases','7, counting oganesson','Helium, neon, argon, krypton, xenon, radon and oganesson. The last is only expected to be a gas.','nih',[S('Name six noble gases.',6,[['helium','he'],['neon','ne'],['argon','ar'],['krypton','kr'],['xenon','xe'],['radon','rn'],['oganesson','og']])],{chg:1}],
 ['l-liq','lists','lists','Liquid at room temperature','2 elements','Mercury and bromine','nih',[S('Name the two elements that are liquid at room temperature.',2,[['mercury','hg'],['bromine','br']])]],
 ['l-hal','lists','lists','The halogens','6 elements','Fluorine, chlorine, bromine, iodine, astatine and tennessine','nih',[S('Name five halogens.',5,[['fluorine','f'],['chlorine','cl'],['bromine','br'],['iodine','i'],['astatine','at'],['tennessine','ts']])]]
);
/* Real names used only so a near-miss never gets credit for a different real answer (chlorine for fluorine). */
const LOOKALIKES='venus earth mars jupiter saturn uranus neptune pluto sodium magnesium aluminum silicon phosphorus sulfur chlorine argon potassium calcium scandium titanium vanadium chromium manganese iron cobalt nickel copper zinc gallium germanium arsenic selenium bromine krypton rubidium strontium yttrium zirconium niobium molybdenum technetium ruthenium rhodium palladium silver cadmium indium tin antimony tellurium iodine xenon cesium barium lanthanum cerium praseodymium neodymium promethium samarium europium gadolinium terbium dysprosium holmium erbium thulium ytterbium lutetium hafnium tantalum tungsten rhenium osmium iridium platinum gold thallium lead bismuth polonium astatine radon francium radium actinium thorium protactinium neptunium plutonium americium curium berkelium californium einsteinium fermium mendelevium nobelium lawrencium rutherfordium dubnium seaborgium bohrium hassium meitnerium darmstadtium roentgenium copernicium nihonium flerovium moscovium livermorium tennessine oganesson'.split(' ');

/* Arrival dates, where a NASA page gives one. */
const ARRIVED={'Mariner 4':'Flew by 14 Jul 1965','Mariner 6':'Flew by in 1969','Mariner 7':'Flew by in 1969','Mariner 9':'In orbit 13 Nov 1971','Viking 1':'Landed 20 Jul 1976','Viking 2':'Landed 3 Sep 1976','Phobos 2':'In orbit 29 Jan 1989','Mars Pathfinder':'Landed 4 Jul 1997','Mars Global Surveyor':'In orbit 12 Sep 1997','Nozomi':'Flew by 14 Dec 2003, never made orbit','Mars Climate Orbiter':'Lost 23 Sep 1999','Mars Polar Lander':'Lost 3 Dec 1999','2001 Mars Odyssey':'In orbit Oct 2001','Mars Express':'In orbit 25 Dec 2003','Spirit':'Landed 3 Jan 2004','Opportunity':'Landed 24 Jan 2004','Mars Reconnaissance Orbiter':'In orbit 10 Mar 2006','Phoenix':'Landed 25 May 2008','Mars Science Laboratory (Curiosity)':'Landed Aug 2012','Mangalyaan':'In orbit Sep 2014','MAVEN':'Arrived Sep 2014','ExoMars 2016':'In orbit 19 Oct 2016','InSight':'Landed 26 Nov 2018','Hope':'Arrived 9 Feb 2021','Tianwen-1':'In orbit 10 Feb, landed 14 May 2021','Mars 2020 (Perseverance)':'Landed 18 Feb 2021'};
