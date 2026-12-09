// Daten für den Center-Parcs-Vergleich. Stand: Dezember 2026.
// s = Sterne 1–5: [Wildwasserbahn, Aqua Mundo, Zustand Häuser, Besondere Häuser, Entfernung, Preis (mehr = günstiger), Veggie-Essen]; null = unbekannt
// pf = Preisfaktor für den Kostenrechner (1 = typischer NL-Park), kt = Kurtaxe in € pro Person und Nacht (Schätzung)
// scene = Motiv der Illustration. Eigenes Foto: Datei img/<id>.jpg ins Repo legen, dann wird es statt der Illustration gezeigt.
const CP = 'https://www.centerparcs.de/de-de/';
const PV = 'https://www.parkvakanties.nl/blog/center-parcs/';

window.PARKS = [
{id:'kempervennen',n:'De Kempervennen',c:'NL',loc:'Westerhoven, Nordbrabant',d:'1:50 h',s:[5,5,4,5,4,3,3],g:'6,0',pr:'€€',pf:1.05,kt:2,scene:'lake',
 url:CP+'niederlande/fp_KV_ferienpark-de-kempervennen',vid:PV+'alle-glijbanen-in-het-zwembad-van-center-parcs-de-kempervennen-video/',
 v:'Passt am besten: geschwungene Bahn statt steiler, großes Bad, die meisten besonderen Häuser für 6.',
 ww:'120 m, drinnen und draußen, durch Höhlen und Kurven, endet in einer Schikane. Dazu Aqua Loop (Looping) und Aqua Racer.',
 h:'Hausboot (4–6), Abenteuer-Haus (4–6), Eden- und Wellness-Haus mit Sauna und Whirlpool. Komplett renoviert.',
 p:['Bahn passt perfekt','Hausboot und Wellness-Haus','Unter 2 h Fahrt'],cn:['Service mittelmäßig bewertet','Hohe Preise vor Ort'],
 t:'Mitte Januar, Anfang März, Juni, Mitte September',e:'4 N. ca. 500–750 €, 7 N. ca. 750–1.150 €',
 food:[['Family Kitchen','Buffet (Frühstück und Abend), ab Oktober 2026'],['Fuego','Grill: Fisch, Fleisch, Veggie-Gerichte, Burger nach Wahl','v'],['Nonna\'s','Italienisch: frische Pasta und Pizza','p'],['Montana','Regional, mit Blick auf die Skipiste'],['Grand Café Central','Café: Kaffee, Lunch, Abendessen'],['Frites Affairs','Pommes, Burger, Snacks'],['The Pool Bar','Snacks, Burger, Salate'],['Factory Café','Snacks und Getränke']],
 foodNote:'Pizza-Lieferung ins Haus möglich.'},
{id:'meerdal',n:'Het Meerdal',c:'NL',loc:'America, Nordlimburg',d:'1:30 h',s:[4,4,3,2,5,4,3],g:'5,5',pr:'€€',pf:.95,kt:2,scene:'forest',
 url:CP+'niederlande/fp_MD_ferienpark-het-meerdal',vid:PV+'video-het-aqua-mundo-zwembad-van-center-parcs-het-meerdal/',
 v:'Der nächste Park mit echter Wildwasserbahn, eher entspannt als steil. Häuser renoviert, aber schwach bewertet.',
 ww:'Draußen, Stromschnellen zwischen Palmen; nicht als schnell beschrieben, Länge unbekannt. Dazu eine 103 m lange Rutsche vom Dach.',
 h:'Normale Premium und VIP; ein VIP-Typ mit rund 103 m² und Kamin. Besondere Häuser (Pony, Baby, Hund) nur für 4–5.',
 p:['Nur 1:25 h Fahrt','Entspannte Bahn','Alle Cottages renoviert'],cn:['Häuser mit 4,8/10 bewertet','Kaum besondere 6er-Häuser'],
 t:'November, Mitte Januar, Anfang März',e:'4 N. ca. 450–700 €, 7 N. ca. 700–1.050 €',
 food:[['Evergreenz','Buffet (Frühstück und Abend)'],['Fuego','Grill: Fisch, Fleisch, Veggie-Gerichte','v'],['Nonna\'s','Italienisch: Pasta und Pizza','p'],['Grand Café','Café: Kaffee, Lunch, Abendessen'],['Frites Affairs','Pommes, Burger, Snacks'],['Grabber Joe\'s','Sandwiches und Paninis im Bad']],
 foodNote:'Pizza-Lieferung ins Haus möglich.'},
{id:'portzelande',n:'Port Zélande',c:'NL',loc:'Ouddorp, Grevelingenmeer',d:'3:00 h',s:[5,4,3,4,2,3,3],g:'5,5',pr:'€€',pf:.95,kt:2,scene:'sea',
 url:CP+'niederlande/fp_PZ_ferienpark-port-zelande',vid:PV+'video-het-aqua-mundo-zwembad-van-center-parcs-port-zelande/',
 v:'Der Park für Tunnel-Fans: lange Wildwasserbahn plus „Turbo Tunnel“. Häuser nur teils renoviert, lange Fahrt.',
 ww:'125 m, teils draußen. Turbo Tunnel: Reifenrutsche durch einen langen, kurvigen, teils dunklen Tunnel (eher schnell).',
 h:'Lodge-Zelte für 4–6 mit 3 Schlafzimmern und Bad; über 120 VIP-Häuser mit Kamin, Sauna und Whirlpool-Wanne.',
 p:['Lange Bahn plus Tunnel','Strand in der Nähe','Lodge-Zelt mit 3 Zimmern'],cn:['3:40 h Fahrt','Renovierung nur teilweise'],
 t:'Mitte September bis Anfang Oktober, Juni',e:'4 N. ca. 450–700 €, 7 N. ca. 700–1.100 €',
 food:[['Evergreenz','Buffet (Frühstück und Abend)'],['The Grill','Steakhouse: Steaks, Spareribs, Grillplatten','m'],['Nonna\'s','Italienisch: Pasta und Pizza','p'],['Grand Café','Café: Kaffee, Lunch, Abendessen'],['Frites Affairs','Pommes, Burger, Snacks'],['Grabber Joe\'s','Sandwiches und Paninis im Bad'],['Factory Café','Snacks und Getränke']],
 foodNote:'Lieferservice ins Haus, auch mit Grill-, Fondue- und Pierrade-Sets.'},
{id:'vossemeren',n:'De Vossemeren',c:'BE',loc:'Lommel, Belgisch-Limburg',d:'1:50 h',s:[3,4,4,2,4,3,3],g:'5,7',pr:'€€',pf:.95,kt:2,scene:'lake',
 url:CP+'belgien/fp_VM_ferienpark-de-vossemeren',vid:null,
 v:'Renovierter Park an zwei Seen mit gutem Bad und der größten Restaurantauswahl. Über die Wildwasserbahn ist wenig bekannt.',
 ww:'„Wild Water Rapids“ draußen mit Stromschnellen, Details unbekannt. Highlight: Monkey Splash (15 m, 30 km/h), Rafting extra.',
 h:'Renovierte Comfort, Premium und VIP, VIP mit Sauna; Naturwunder-Haus (4–6) für Familien.',
 p:['Alle Häuser renoviert','11 Restaurants und Bars'],cn:['Bahn kaum dokumentiert','Kaum besondere Häuser'],
 t:'Juni, Mitte September',e:'4 N. ca. 450–700 €, 7 N. ca. 700–1.050 €',
 food:[['Fonkeling','Restaurant: Ribeye, vegetarische Ravioli, Weine','v'],['Family Kitchen','Buffet, wahlweise Grilltisch oder Käsefondue'],['Da Nonna','Italienisch: Pasta, Steinofenpizza','p'],['Pancakes & Waffles','Süß und herzhaft'],['Grand Café Central','Café: Kaffee, Lunch, Abendessen'],['Frites Affairs','Pommes, Burger, Snacks'],['The Pool Bar','Snacks, Burger, Salate'],['Jolly Roger Bar','Snacks, Paninis'],['Watersport & Beach Bar','Getränke und Snacks am See'],['Time Out','Sportsbar'],['Coffeecompany','Kaffee to go']],
 foodNote:''},
{id:'zandvoort',n:'Park Zandvoort',c:'NL',loc:'Zandvoort, Nordholland',d:'2:50 h',s:[4,4,4,4,2,2,3],g:'5,4',pr:'€€€',pf:1.2,kt:2.5,scene:'sea',
 url:CP+'niederlande/fp_ZV_ferienpark-park-zandvoort',vid:PV+'nieuwe-wildwaterbaan-in-center-parcs-park-zandvoort-getest-fotos/',
 v:'Neueste Bahn mit Licht- und Wassereffekten, Dünenhäuser. Teuer, weit und schwach bewertet.',
 ww:'116 m, neu, mit Luftblasen, Düsen, Wasserfällen und wechselnder Wassertemperatur; flott durch die Kurven.',
 h:'6er-Cottages mit 3 Schlafzimmern; BeachChilla-Dünenhaus (4–6) mit Kamin. Komplett renoviert.',
 p:['Bahn mit Effekten','BeachChilla','Strand zu Fuß'],cn:['Service 4,5/10','Teuer'],
 t:'September, Juni (ohne Rennwochenenden)',e:'4 N. ca. 550–850 €, 7 N. ca. 850–1.300 €',
 food:[['Market Restaurant','Buffet, auch Pizza/Pasta- und Grill-Arrangement'],['The Grill','Steakhouse: Steaks, Spareribs','m'],['Grand Café','Café, abends Pizza','p'],['Rise & Shine','Frühstücksbuffet'],['Family Kitchen','Frühstücksbuffet, neu ab Januar 2027'],['FlipFlop Café','Kaffee und Snacks'],['Frites Affairs','Pommes, Burger, Snacks'],['Grabber Joe\'s','Sandwiches und Paninis im Bad']],
 foodNote:'Pizza zum Mitnehmen und Lieferservice.'},
{id:'huttenheugte',n:'De Huttenheugte',c:'NL',loc:'Dalen, Drenthe',d:'2:40 h',s:[2,3,3,2,2,4,4],g:'5,8',pr:'€€',pf:.9,kt:2,scene:'lake',
 url:CP+'niederlande/fp_HH_ferienpark-de-huttenheugte',vid:PV+'video-het-aqua-mundo-zwembad-van-center-parcs-de-huttenheugte/',
 v:'Bestes Essen laut Gästen, aber die Bahn gilt als sehr schnell.',
 ww:'Draußen, „razendsnel“, mündet durch einen Wasserfall ins Gebäude.',
 h:'Renovierte Premium und VIP; 5-Zimmer-VIP mit Jacuzzi; Naturwunder-Haus (4–6).',
 p:['Gastro 6,3/10, die beste','Oft günstige Aktionen'],cn:['Bahn sehr schnell','Klagen über kühles Wasser'],
 t:'Mitte Januar, Anfang März, Mitte September',e:'4 N. ca. 450–700 €, 7 N. ca. 700–1.050 €',
 food:[['Evergreenz','Buffet (Frühstück und Abend)'],['Fuego','Grill: Fisch, Fleisch, Veggie-Gerichte','v'],['Nonna\'s','Italienisch: Pasta und Pizza','p'],['Pfannkuchenhaus','Süß und herzhaft, Waffeln'],['Grand Café Central','Café: Kaffee, Lunch, Abendessen'],['Frites Affairs','Pommes, Burger, Snacks'],['Grabber Joe\'s','Sandwiches und Paninis im Bad'],['Factory Café','Snacks und Getränke']],
 foodNote:'Lieferservice und Kochboxen („Table Cooking“) fürs Haus.'},
{id:'bostalsee',n:'Park Bostalsee',c:'DE',loc:'Nohfelden, Saarland',d:'2:40 h',s:[3,3,4,3,3,3,null],g:'–',pr:'€€',pf:.95,kt:2.3,scene:'hills',
 url:CP+'deutschland/fp_BT_ferienpark-park-bostalsee',vid:null,
 v:'Park am See, alle Häuser seit Frühjahr 2026 im neuen Design. Wildwasserbahn vorhanden, aber kaum beschrieben.',
 ww:'Wildwasserbahn vorhanden, Länge und Verlauf unbekannt; dazu Aqua Racer und Familienrutsche.',
 h:'Zweistöckige Häuser am Hang, viele mit Seeblick, bis 10 Personen; neu eingerichtet.',
 p:['Seeblick','Neu eingerichtete Häuser'],cn:['Bahn unbekannt','Nur 5 Restaurants'],
 t:'Mai/Juni, Herbst',e:'4 N. ca. 450–700 €, 7 N. ca. 700–1.050 € plus Kurtaxe',
 food:[['Market Restaurant','Buffet, auch Pizza/Pasta- und Grill-Arrangement'],['Market Café & Bistro','Pizza, Pasta, Hauptgerichte, Kuchen','p'],['Aqua Café','Burger, Snacks, Salate'],['Pfannkuchenhaus','Süß und herzhaft, Waffeln'],['Snack Corner','Burger, Pommes, Currywurst']],
 foodNote:''},
{id:'allgaeu',n:'Park Allgäu',c:'DE',loc:'Leutkirch, Baden-Württemberg',d:'5:30 h',s:[5,5,5,5,1,2,3],g:'–',pr:'€€€',pf:1.35,kt:2.5,scene:'mountains',
 url:CP+'deutschland/fp_AG_ferienpark-park-allgaeu',vid:null,
 v:'Längste Bahn, größtes Bad, luxuriöse Häuser. Aber über 5 Stunden Fahrt: nur für eine ganze Woche.',
 ww:'„Rapid River“, 165 m: die längste bei Center Parcs. Dazu 15 Rutschen und eine Kletterwand im Bad.',
 h:'Exklusive Häuser mit Sauna und Fußbodenheizung, Wellness-Häuser mit Whirlpool.',
 p:['Längste Bahn','Bestes Bad','Luxus-Häuser'],cn:['5–6 h Fahrt','Teuer'],
 t:'Juni, September',e:'7 N. ca. 1.000–1.600 € plus Kurtaxe',
 food:[['Market Restaurant','Buffet (Frühstück und Abend)'],['Südstüble','Deutsche Küche mit Fleisch, Fisch und Veggie-Gerichten','v'],['Oachkatzl','Regionale Küche, à la carte'],['Auszeid Hüttn','Salatbar im Spa','v'],['Rocket\'s','Snacks im Aqua Mundo'],['BALUBA Bar','Snacks']],
 foodNote:'Insgesamt 10 Restaurants und Bars, dazu dreimal pro Woche ein Bauernmarkt.'},
{id:'eifel',n:'Park Eifel',c:'DE',loc:'Gunderath, Vulkaneifel',d:'1:15 h',s:[1,3,5,4,5,4,4],g:'–',pr:'€',pf:.85,kt:2.3,scene:'hills',
 url:CP+'deutschland/fp_HE_ferienpark-park-eifel',vid:null,
 v:'Nah (1:30 h), modernste Häuser, vegane Gerichte. Keine Wildwasserbahn, aber ideal für ein Spiele-Wochenende.',
 ww:'Keine Wildwasserbahn gefunden; Aqua-Racer-Rutsche und Wasserspielplatz.',
 h:'2023 komplett erneuert; neue VIP-Häuser (2025) für 6 mit 4,20 m Deckenhöhe.',
 p:['Nur 1:30 h Fahrt','Neue VIP-Häuser','Vegan im Market Café'],cn:['Keine Wildwasserbahn','Wenig Restaurants'],
 t:'Spontan im November oder Januar',e:'4 N. ca. 400–650 €, 7 N. ca. 600–1.000 €; Aktion 7 N. 376 €',
 food:[['Market Restaurant','Buffet, abends regional oder international'],['Market Café','Regionale Weine; laut HappyCow vegane Pasta, Pizza und Dessert','v'],['Aqua Café','Burger, Snacks, Salate'],['BALUBA Bar','Snacks und Pfannkuchen'],['Family Bar','Burger, Pommes (April–Oktober)']],
 foodNote:''},
{id:'hochsauerland',n:'Park Hochsauerland',c:'DE',loc:'Medebach bei Winterberg',d:'2:00 h',s:[1,3,3,2,4,4,3],g:'–',pr:'€',pf:.85,kt:2.3,scene:'hills',
 url:CP+'deutschland/fp_SL_ferienpark-park-hochsauerland',vid:null,
 v:'Schöne Lage zum Wandern, aber nur ein Strömungskanal statt Wildwasserbahn.',
 ww:'Strömungskanal „Wilde Welle“ und Rutsche „Sauerland Splash“ mit Lichtshow.',
 h:'Comfort, Premium und VIP, Kinderferienhäuser, Hotelzimmer.',
 p:['Günstig','Wandern'],cn:['Keine Wildwasserbahn','Ski-Wochenenden voll'],
 t:'Mai/Juni, September',e:'4 N. ca. 400–650 €, 7 N. ca. 600–1.000 € plus Kurtaxe',
 food:[['Market Restaurant','Buffet (Frühstück und Abend)'],['Il Giardino','Italienisch: Antipasti, Pasta, Pizza','p'],['Harding\'s Family Grill','Grill','m'],['Factory Café','Snacks und Getränke']],
 foodNote:'Insgesamt 7 Restaurants und Bars; Pizza- und Frühstückslieferung.'},
{id:'eemhof',n:'De Eemhof',c:'NL',loc:'Zeewolde, Flevoland',d:'2:30 h',s:[4,5,3,5,3,3,2],g:'–',pr:'€€',pf:1,kt:2,scene:'lake',known:1,
 url:CP+'niederlande/fp_EH_ferienpark-de-eemhof',vid:PV+'aqua-mundo-zwembad-center-parcs-de-eemhof-video/',
 v:'Eines der schönsten Bäder der Niederlande, Bahn von draußen nach drinnen. Häuser nicht im großen Renovierungsprogramm.',
 ww:'Startet im Außenbecken und führt durch Stromschnellen ins Gebäude. Dazu der Turbo Twister (154 m).',
 h:'Hausboot, Abenteuer- und Wellness-Haus.',
 p:['Top-Bad','Hausboot'],cn:['Häuser gemischt bewertet','Restaurants werden umgebaut'],
 o:'Kennen wir schon.',t:'Mitte Januar, Anfang März',e:'4 N. ca. 450–750 €',
 food:[['Zuiderzoet','Brasserie mit Blick aufs Eemmeer'],['Da Nonna','Italienisch: Pasta, Steinofenpizza','p'],['Family Kitchen','Buffet, wahlweise Grilltisch oder Käsefondue'],['Eemhof Beachclub','Lunch, Abendessen, Snacks am See'],['Pancakes & Waffles','Süß und herzhaft'],['Grand Café Central','Café: Kaffee, Lunch, Abendessen'],['Frites Affairs','Pommes, Burger, Snacks'],['The Pool Bar','Snacks, Burger, Salate'],['Time Out','Sportsbar']],
 foodNote:'Die Restaurants werden laut Parkseite gerade renoviert.'},
{id:'heijderbos',n:'Het Heijderbos',c:'NL',loc:'Heijen, Nordlimburg',d:'1:40 h',s:[2,5,3,4,4,3,3],g:'6,1',pr:'€€',pf:1,kt:2,scene:'forest',known:1,
 url:CP+'niederlande/fp_HB_ferienpark-het-heijderbos',vid:null,
 v:'Bestes Gästeurteil aller Parks und ein tolles Bad, aber die Bahn war uns zu steil.',
 ww:'145 m, draußen, gilt als schnellste in den Niederlanden, mit steilen Abschnitten.',
 h:'Abenteuer- und Eden-Häuser; Gäste nennen manche Häuser veraltet.',
 p:['Gästenote 6,1','Nah','10 Restaurants'],cn:['Bahn zu steil','Häuser teils veraltet'],
 o:'Kennen wir: Die Bahn war uns zu steil.',t:'Mitte Januar, Anfang März',e:'4 N. ca. 450–700 €',
 food:[['Evergreenz','Buffet (Frühstück und Abend)'],['Fuego','Grill: Fisch, Fleisch, Veggie-Gerichte','v'],['Nonna\'s','Italienisch: Pasta und Pizza','p'],['Grand Café Central','Café, auch Pizza'],['Pfannkuchenhaus','Süß und herzhaft, Waffeln'],['Safari Camp','Lunch und Eis am Jungle Dome'],['Frites Affairs','Pommes, Burger, Snacks'],['Grabber Joe\'s','Sandwiches und Paninis im Bad'],['Old Barn','Bowling-Bar mit Snacks'],['Factory Café','Snacks und Getränke']],
 foodNote:''},
{id:'bispingen',n:'Bispinger Heide',c:'DE',loc:'Bispingen, Lüneburger Heide',d:'3:45 h',s:[3,4,2,5,1,3,1],g:'–',pr:'€€',pf:.95,kt:2.3,scene:'heath',known:1,
 url:CP+'deutschland/fp_BS_ferienpark-bispinger-heide',vid:null,
 v:'Tolle besondere Häuser, aber weit weg – und für uns abgenutzte Häuser und wenig Auswahl für Vegetarier.',
 ww:'Draußen, schnell, mit Bodenwellen und Kurven.',
 h:'Hausboot, Baumhaus, Eden- und Waldtiere-Haus. Offiziell komplett renoviert.',
 p:['Hausboote und Baumhäuser','Aqua Racer'],cn:['3:45 h Fahrt','Brauhaus: nur veggie Schnitzel'],
 o:'Hier waren wir zuletzt: Häuser etwas runtergekommen, Restaurants schwach für Vegetarier.',t:'Herbst',e:'4 N. ca. 450–700 € plus Kurtaxe',
 food:[['Market Restaurant','Buffet mit Themenabenden'],['Brauhaus','Deutsche Küche, frisches Bier','m'],['Il Giardino','Italienisch: Antipasti, Pasta, Pizza','p'],['Pfannkuchenhaus','Süß und herzhaft'],['Aqua Café','Snacks, Burger, Salate'],['Break-point','Burger'],['Sportsbar','Bier und Cocktails']],
 foodNote:''},
{id:'nordsee',n:'Nordseeküste',c:'DE',loc:'Butjadingen',d:'3:30 h',s:[1,3,4,2,1,4,null],g:'–',pr:'€',pf:.8,kt:2.3,scene:'sea',known:1,
 url:CP+'deutschland/fp_BK_ferienpark-park-nordseekueste',vid:null,
 v:'Schöne Häuser und ein Bad über vier Etagen, aber keine richtige Wildwasserbahn.',
 ww:'Laut Parkbeschreibung eine kurze, schnelle Bahn; für uns nicht der Rede wert.',
 h:'Ferienhäuser und Apartments.',
 p:['Schöne Häuser','Günstige Aktionen'],cn:['Keine echte Wildwasserbahn','Nur 4 Restaurants'],
 o:'Kennen wir: schöne Häuser, keine Wildwasserbahn.',t:'Herbst, Advent',e:'3 N. ab ca. 189 € (Aktion)',
 food:[['Market Restaurant','Buffet mit Themenabenden'],['Market Café','Burger, Pizza, Pasta','p'],['Market Café & Bistro','Snacks, Pizza, Pasta'],['Aqua Café','Snacks, Burger, Salate']],
 foodNote:''}
];

// Schulferien und Feiertage 2027 (erster und letzter Tag, jeweils einschließlich)
window.HOLIDAYS = [
 {k:'nw',name:'Nordrhein-Westfalen',grp:'DE',col:'#ff6b57',on:true,r:[['2027-01-01','2027-01-06'],['2027-03-22','2027-04-03'],['2027-05-18','2027-05-18'],['2027-07-19','2027-08-31'],['2027-10-23','2027-11-06'],['2027-12-24','2027-12-31']]},
 {k:'bw',name:'Baden-Württemberg',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-09'],['2027-03-25','2027-03-25'],['2027-03-30','2027-04-03'],['2027-05-18','2027-05-29'],['2027-07-29','2027-09-11'],['2027-11-02','2027-11-06'],['2027-12-23','2027-12-31']]},
 {k:'by',name:'Bayern',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-08'],['2027-02-08','2027-02-12'],['2027-03-22','2027-04-02'],['2027-05-18','2027-05-28'],['2027-08-02','2027-09-13'],['2027-11-02','2027-11-05'],['2027-11-17','2027-11-17'],['2027-12-24','2027-12-31']]},
 {k:'be',name:'Berlin',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-02'],['2027-02-01','2027-02-06'],['2027-03-22','2027-04-02'],['2027-05-07','2027-05-07'],['2027-05-18','2027-05-19'],['2027-07-01','2027-08-14'],['2027-10-11','2027-10-23'],['2027-12-22','2027-12-31']]},
 {k:'bb',name:'Brandenburg',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-02'],['2027-02-01','2027-02-06'],['2027-03-22','2027-04-03'],['2027-05-07','2027-05-07'],['2027-05-18','2027-05-18'],['2027-07-01','2027-08-14'],['2027-10-11','2027-10-23'],['2027-12-23','2027-12-31']]},
 {k:'hb',name:'Bremen',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-09'],['2027-02-01','2027-02-02'],['2027-03-22','2027-04-03'],['2027-05-07','2027-05-07'],['2027-05-18','2027-05-18'],['2027-07-08','2027-08-18'],['2027-10-18','2027-10-30'],['2027-12-23','2027-12-31']]},
 {k:'hh',name:'Hamburg',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-01'],['2027-01-29','2027-01-29'],['2027-03-01','2027-03-12'],['2027-05-07','2027-05-15'],['2027-07-01','2027-08-11'],['2027-10-11','2027-10-22'],['2027-12-20','2027-12-31']]},
 {k:'he',name:'Hessen',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-12'],['2027-03-22','2027-04-02'],['2027-06-28','2027-08-06'],['2027-10-04','2027-10-16'],['2027-12-23','2027-12-31']]},
 {k:'mv',name:'Mecklenburg-Vorpommern',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-02'],['2027-02-08','2027-02-19'],['2027-03-24','2027-04-02'],['2027-05-07','2027-05-07'],['2027-05-14','2027-05-18'],['2027-07-05','2027-08-14'],['2027-10-14','2027-10-23'],['2027-12-22','2027-12-31']]},
 {k:'ni',name:'Niedersachsen',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-09'],['2027-02-01','2027-02-02'],['2027-03-22','2027-04-03'],['2027-05-07','2027-05-07'],['2027-05-18','2027-05-18'],['2027-07-08','2027-08-18'],['2027-10-16','2027-10-30'],['2027-12-23','2027-12-31']]},
 {k:'rp',name:'Rheinland-Pfalz',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-08'],['2027-03-22','2027-04-02'],['2027-06-28','2027-08-06'],['2027-10-04','2027-10-15'],['2027-12-23','2027-12-31']]},
 {k:'sl',name:'Saarland',grp:'DE',col:'#ff6b57',on:false,r:[['2027-02-08','2027-02-12'],['2027-03-30','2027-04-09'],['2027-06-28','2027-08-06'],['2027-10-04','2027-10-15'],['2027-12-20','2027-12-31']]},
 {k:'sn',name:'Sachsen',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-02'],['2027-02-08','2027-02-19'],['2027-03-26','2027-04-02'],['2027-05-07','2027-05-07'],['2027-05-15','2027-05-18'],['2027-07-10','2027-08-20'],['2027-10-11','2027-10-23'],['2027-12-23','2027-12-31']]},
 {k:'st',name:'Sachsen-Anhalt',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-02'],['2027-02-01','2027-02-06'],['2027-03-22','2027-03-27'],['2027-05-15','2027-05-22'],['2027-07-10','2027-08-20'],['2027-10-18','2027-10-23'],['2027-12-20','2027-12-31']]},
 {k:'sh',name:'Schleswig-Holstein',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-06'],['2027-02-01','2027-02-02'],['2027-03-30','2027-04-10'],['2027-05-07','2027-05-07'],['2027-07-03','2027-08-14'],['2027-10-11','2027-10-23'],['2027-12-23','2027-12-31']]},
 {k:'th',name:'Thüringen',grp:'DE',col:'#ff6b57',on:false,r:[['2027-01-01','2027-01-02'],['2027-02-01','2027-02-06'],['2027-03-22','2027-04-03'],['2027-05-07','2027-05-07'],['2027-07-10','2027-08-20'],['2027-10-09','2027-10-23'],['2027-12-23','2027-12-31']]},
 {k:'nln',name:'Region Nord',grp:'NL',col:'#f2a541',on:true,r:[['2027-01-01','2027-01-03'],['2027-02-20','2027-02-28'],['2027-04-24','2027-05-02'],['2027-07-10','2027-08-22'],['2027-10-16','2027-10-24'],['2027-12-25','2027-12-31']]},
 {k:'nlm',name:'Region Mitte',grp:'NL',col:'#f2a541',on:true,r:[['2027-01-01','2027-01-03'],['2027-02-20','2027-02-28'],['2027-04-24','2027-05-02'],['2027-07-17','2027-08-29'],['2027-10-16','2027-10-24'],['2027-12-25','2027-12-31']]},
 {k:'nls',name:'Region Süd',grp:'NL',col:'#f2a541',on:true,r:[['2027-01-01','2027-01-03'],['2027-02-13','2027-02-21'],['2027-04-24','2027-05-02'],['2027-07-24','2027-09-05'],['2027-10-23','2027-10-31'],['2027-12-25','2027-12-31']]},
 {k:'vl',name:'Flandern',grp:'BE',col:'#b58cd8',on:true,r:[['2027-01-01','2027-01-03'],['2027-02-08','2027-02-14'],['2027-03-29','2027-04-11'],['2027-05-06','2027-05-07'],['2027-05-17','2027-05-17'],['2027-07-01','2027-08-31'],['2027-11-01','2027-11-07'],['2027-12-27','2027-12-31']]},
 {k:'wb',name:'Wallonie und Brüssel',grp:'BE',col:'#b58cd8',on:false,r:[['2027-01-01','2027-01-03'],['2027-02-22','2027-02-28'],['2027-04-26','2027-05-09'],['2027-05-17','2027-05-17'],['2027-07-03','2027-08-29'],['2027-10-23','2027-11-07'],['2027-12-25','2027-12-31']],est:'Herbst und Weihnachten 2027 noch nicht amtlich'},
 {k:'fra',name:'Zone A',sub:'u. a. Bordeaux, Lyon, Poitiers',grp:'FR',col:'#5b8def',on:false,r:[['2027-01-01','2027-01-03'],['2027-02-13','2027-02-28'],['2027-04-10','2027-04-25'],['2027-05-06','2027-05-09'],['2027-07-03','2027-08-31'],['2027-10-23','2027-11-07'],['2027-12-18','2027-12-31']]},
 {k:'frb',name:'Zone B',sub:'u. a. Lille, Amiens, Nancy-Metz, Straßburg',grp:'FR',col:'#5b8def',on:false,r:[['2027-01-01','2027-01-03'],['2027-02-20','2027-03-07'],['2027-04-17','2027-05-02'],['2027-05-06','2027-05-09'],['2027-07-03','2027-08-31'],['2027-10-23','2027-11-07'],['2027-12-18','2027-12-31']]},
 {k:'frc',name:'Zone C',sub:'Paris, Créteil, Versailles, Toulouse',grp:'FR',col:'#5b8def',on:false,r:[['2027-01-01','2027-01-03'],['2027-02-06','2027-02-21'],['2027-04-03','2027-04-18'],['2027-05-06','2027-05-09'],['2027-07-03','2027-08-31'],['2027-10-23','2027-11-07'],['2027-12-18','2027-12-31']]},
 {k:'lu',name:'Luxemburg',grp:'LU',col:'#19b3b8',on:false,r:[['2027-01-01','2027-01-03'],['2027-02-06','2027-02-14'],['2027-03-27','2027-04-11'],['2027-05-29','2027-06-06'],['2027-07-16','2027-09-14'],['2027-10-30','2027-11-07'],['2027-12-18','2027-12-31']]},
 {k:'dk',name:'Dänemark',sub:'Kommune Sønderborg',grp:'DK',col:'#d94f6b',on:false,r:[['2027-01-01','2027-01-04'],['2027-02-13','2027-02-21'],['2027-03-20','2027-03-29'],['2027-05-06','2027-05-09'],['2027-06-26','2027-08-08'],['2027-10-16','2027-10-24'],['2027-12-20','2027-12-31']],est:'Herbst und Weihnachten 2027 geschätzt; je Kommune verschieden'}
];
window.HGROUPS = [['DE','Deutschland'],['NL','Niederlande'],['BE','Belgien'],['FR','Frankreich'],['LU','Luxemburg'],['DK','Dänemark']];
window.FEAST = [['2027-01-01','Neujahr'],['2027-02-08','Rosenmontag'],['2027-03-26','Karfreitag'],['2027-03-29','Ostermontag'],['2027-05-01','1. Mai'],['2027-05-06','Christi Himmelfahrt'],['2027-05-17','Pfingstmontag'],['2027-05-27','Fronleichnam'],['2027-10-03','Tag der Deutschen Einheit'],['2027-11-01','Allerheiligen'],['2027-12-25','1. Weihnachtstag'],['2027-12-26','2. Weihnachtstag']];

// ---------- Ergänzungen: Supermärkte, Fotos, Lage und Größe ----------
// sm: [Name, Ort, km Luftlinie vom Park] laut OpenStreetMap (Stand Dezember 2026), smS = Sterne für „Supermarkt in der Nähe“
// img: [Dateiname auf Wikimedia Commons, Urheber oder null, Lizenz]
// geo: [Breite, Länge] des Parks, houses: Anzahl Unterkünfte laut Quellen
const EXTRA = {
 kempervennen:{smS:5,geo:[51.3278,5.4190],houses:'739 Cottages',sm:[['Aldi','Dommelen',3],['PLUS','Dommelen',3.2],['Nettorama','Dommelen',3.5],['Albert Heijn','Dommelen',3.9],['Lidl','Valkenswaard',4.1],['Jumbo','Valkenswaard',4.4]],
  smNote:'Discounter in Dommelen und Valkenswaard, rund 5–10 Minuten mit dem Auto.',
  img:[['Kempervennen 1.jpg','Joris','CC BY-SA 4.0'],['Kempervennen 2.jpg','Joris','CC BY-SA 4.0'],['Kempervennen 3.jpg','Joris','CC BY-SA 4.0'],['Bungalow op De Kempervennen.jpg','Joris','CC BY-SA 4.0'],['Kempervennen, interieur cottage 2.jpg','Joris','CC BY-SA 4.0'],['Center Parcs De Kempervennen (80515613).jpeg','Dennis Lamczak','CC BY-SA 3.0']]},
 meerdal:{smS:3,geo:[51.4569,5.9521],houses:'über 600 Cottages',sm:[['Jumbo, Albert Heijn, Lidl, PLUS','Horst',7],['Albert Heijn, Jumbo','Sevenum',7.6],['Boon\'s Dagmarkt (klein)','Ysselsteyn',5.4]],
  smNote:'Größere Supermärkte erst in Horst oder Sevenum, gut 10 Minuten mit dem Auto.',
  img:[['WildwaterbaanMD.jpg','DreCube','CC BY-SA 3.0'],['Het Meerdal.jpg','Joris','CC BY-SA 4.0'],['Het Meerdal 2.jpg','Joris','CC BY-SA 4.0'],['Het Meerdal 3.jpg','Joris','CC BY-SA 4.0'],['Centerparcs Het Meerdal, Blick aus Bungalow - panoramio.jpg','Helfmann','CC BY-SA 3.0']]},
 portzelande:{smS:4,geo:[51.7560,3.8600],houses:'rund 700 Häuser',sm:[['PLUS','Scharendijke',2.8],['Aldi','Ouddorp',7.4],['Albert Heijn','Ouddorp',7.8],['Jumbo','Ouddorp',8.2]],
  smNote:'PLUS jenseits des Brouwersdams; die Discounter liegen im Ort Ouddorp.',
  img:[['Port Zélande1.jpg','Michiel1972','CC BY-SA 3.0'],['PortZelande.jpg','Hajotthu','CC BY-SA 3.0'],['Portzelandemarketdome.jpg',null,'gemeinfrei'],['Port Zélande de Marina (2460370217).jpg','Bert Kaufmann','CC BY 2.0']]},
 vossemeren:{smS:5,geo:[51.2576,5.3205],houses:null,sm:[['Colruyt','Lommel',3.1],['Carrefour','Lommel',3.1],['Jumbo','Lommel',3.2],['Delhaize','Lommel',3.5],['Lidl','Lommel',3.8],['Aldi','Lommel',4]],
  smNote:'Große Auswahl in Lommel; Colruyt gilt in Belgien als besonders günstig.',
  img:[['See (Center Parcs De Vossemeren 2014-03) - panoramio.jpg','Professor Phisigma','CC BY-SA 3.0'],['Brückenpanorama (Center Parcs De Vossemeren 2014-03) - panoramio.jpg','Professor Phisigma','CC BY-SA 3.0'],['Vossemeren - Plaza 1.jpg','Joris','CC BY-SA 4.0'],['De Vossemeren - Bungalow.jpg','Joris','CC BY-SA 4.0']]},
 zandvoort:{smS:5,geo:[52.3799,4.5366],houses:'428 Cottages und 116 Hotelzimmer',sm:[['Vomar','Zandvoort',0.8],['Dirk','Zandvoort',0.9],['Albert Heijn','Zandvoort',1],['DekaMarkt','Zandvoort',1.1]],
  smNote:'Mitten im Ort: Vomar und Dirk sind zu Fuß erreichbar und günstiger als Albert Heijn.',
  img:[['Eingang zum Sun Parcs - panoramio.jpg','Helfmann','CC BY-SA 3.0']],imgNote:'Älteres Foto vor der Renovierung.'},
 huttenheugte:{smS:5,geo:[52.6740,6.7757],houses:null,sm:[['Jumbo','Coevorden',2.7],['Albert Heijn','Coevorden',2.8],['Aldi, Lidl','Coevorden',3.1],['PLUS','Dalen',3.1]],
  smNote:'Alle großen Ketten in Coevorden, etwa 5 Minuten mit dem Auto.',
  img:[['Center Parcs De Huttenheugte.JPG','Spacekid','CC0'],['De Huttenheugte 1.jpg','Joris','CC BY-SA 4.0'],['De Huttenheugte 2.jpg','Joris','CC BY-SA 4.0'],['Huttenheugte 4.jpg','Joris','CC BY-SA 4.0']]},
 bostalsee:{smS:5,geo:[49.5698,7.0828],houses:'500 Unterkünfte',sm:[['Edeka','Türkismühle',2.9],['Netto','Türkismühle',3.1],['Frische-Markt (klein)','Sötern',3.7]],
  smNote:'Edeka und Netto in Türkismühle, rund 5 Minuten mit dem Auto.',img:[]},
 allgaeu:{smS:4,geo:[47.7842,10.0629],houses:null,sm:[['Nahkauf','an der Allgäuallee, beim Park',0],['Aldi Süd, Norma','Leutkirch',5],['Rewe','Leutkirch',5.5],['Lidl','Leutkirch',5.6],['Feneberg','Leutkirch',5.9]],
  smNote:'Ein Nahkauf liegt direkt an der Parkstraße; die Discounter in Leutkirch.',
  img:[['Die Aussenbecken im Aqua Mundo Park Allgäu.jpg','Einfachkartoffel','CC BY-SA 4.0'],['Das Wellenbad im Center Parcs Park Allgäu.jpg','Einfachkartoffel','CC BY-SA 4.0'],['Park Allgäu 100.jpg','UNTERMVIERENBERGE-2','CC BY-SA 4.0']]},
 eifel:{smS:4,geo:[50.2574,6.9771],houses:'rund 470 Häuser',sm:[['Edeka (klein)','Uersfeld',2.5],['Edeka','Kelberg',5.4],['Lidl','Kelberg',5.8]],
  smNote:'Kleiner Edeka im Nachbardorf, größere Märkte in Kelberg (gut 5 km).',
  img:[['Aqua Mundo CP PE.jpg','Tomhouben','CC BY-SA 4.0'],['HE212NEW1.jpg','Tomhouben','CC BY-SA 4.0'],['HE751 (1).jpg','Tomhouben','CC BY-SA 4.0']]},
 hochsauerland:{smS:5,geo:[51.2088,8.6904],houses:'561 Häuser',sm:[['Rewe','Medebach',1.1],['Aldi','Medebach',1.6],['Edeka','Medebach',1.8],['Netto','Medebach',2]],
  smNote:'Medebach liegt direkt neben dem Park: vier Supermärkte in 1–2 km.',
  img:[['Center Parcs Hochsauerland Ferienhaus am See.jpg','Einfachkartoffel','CC BY-SA 4.0'],['Center Parcs Hochsauerland VIP Ferienhaus.jpg','Einfachkartoffel','CC BY-SA 4.0'],['Center Parcs Hochsauerland Waterplayhouse in Aqua Mundo.jpg','Einfachkartoffel','CC BY-SA 4.0']]},
 eemhof:{smS:3,geo:[52.2606,5.4012],houses:null,sm:[['Lidl, Jumbo, Albert Heijn, Vomar','Spakenburg',2],['Lidl, Jumbo, PLUS','Nijkerk',6.4],['Albert Heijn, Lidl, Vomar','Zeewolde',12]],
  smNote:'Spakenburg liegt nur 2 km Luftlinie entfernt, aber auf der anderen Seite des Eemmeers – die Fahrt ist deutlich länger.',
  img:[['Eemhof - Bungalow.jpg','Joris','CC BY-SA 4.0'],['Bungalows am See - panoramio.jpg','Helfmann','CC BY-SA 3.0'],['Eemhof - Zwembad.jpg','Joris','CC BY-SA 4.0'],['Eemhof - Turbo Twister.jpg','Joris','CC BY-SA 4.0']]},
 heijderbos:{smS:5,geo:[51.6744,5.9972],houses:null,sm:[['Albert Heijn','Gennep',3],['Lidl','Gennep',3.1],['Jumbo, Aldi','Gennep',3.3]],
  smNote:'Alle großen Ketten in Gennep, etwa 5 Minuten mit dem Auto.',
  img:[['Het Heijderbos 1.jpg','Joris','CC BY-SA 4.0'],['Het Heijderbos 2.jpg','Joris','CC BY-SA 4.0'],['Centerparcs aquamundo.jpg',null,'gemeinfrei'],['Centerparcs cottage.jpg','Ralphitz','gemeinfrei']]},
 bispingen:{smS:5,geo:[53.0714,10.0059],houses:null,sm:[['Penny','Bispingen',1.2],['Lidl','Bispingen',1.3],['Edeka','Bispingen',1.5]],
  smNote:'Penny, Lidl und Edeka im Ort Bispingen, nur gut 1 km vom Park.',
  img:[['Center Park Bispingen Hausboote.jpg',null,'CC BY 3.0'],['Centerparcs Bungalow "Bispinger Heide" - panoramio.jpg',null,'CC BY-SA 3.0'],['Centerparcs Bungalow "Bispinger Heide" - panoramio (1).jpg',null,'CC BY-SA 3.0']]},
 nordsee:{smS:4,geo:[53.5728,8.2613],houses:null,sm:[['Markant','Tossens (Nordseeallee)',1],['Nah & Frisch','Eckwarden',4]],
  smNote:'Ein Markant liegt im Ort Tossens an derselben Straße wie der Park.',img:[]}
};
window.PARKS.forEach(p => { Object.assign(p, EXTRA[p.id]); p.s = [...p.s, p.smS]; });

// ---------- Rutschen-Steckbrief und Aktivitäten ----------
// slide: len = Meter (null = unbekannt), lauf = Verlauf, tunnel, tempo 0–3 (0 = keine Wildwasserbahn), fit 0–3 = passt zu „lang, kurvig, Tunnel, nicht steil“
// act: [Aktivität im Park, true = auch bei Regen], near: Ausflugsziele laut Parkseite
const SLIDE = {
 kempervennen:{len:120,lauf:'drinnen und draußen',tunnel:'Höhlen-Abschnitte',tempo:2,fit:3,also:'Aqua Loop (Looping), Aqua Racer',txt:'Lang, kurvig und mit Höhlen – kommt eurem Wunsch nahe, ohne steil zu sein.'},
 meerdal:{len:null,lauf:'draußen',tunnel:'nein',tempo:1,fit:1,also:'103 m lange Röhre vom Dach',txt:'Gemütliche Stromschnellen zwischen Palmen; die Röhre ist das eigentliche Highlight.'},
 portzelande:{len:125,lauf:'teils draußen',tunnel:'Turbo Tunnel extra',tempo:2,fit:3,also:'Turbo Tunnel: Reifenrutsche durch langen, kurvigen, dunklen Tunnel',txt:'Der Turbo Tunnel ist dem langen, geschwungenen Tunnel am nächsten – allerdings eher flott.'},
 vossemeren:{len:null,lauf:'draußen',tunnel:'nein',tempo:2,fit:1,also:'Monkey Splash (Trichter, 15 m), Duo Racer, Flowrider',txt:'Wildwasserbahn eher Nebensache; die anderen Rutschen sind die Stars.'},
 zandvoort:{len:116,lauf:'neu gebaut',tunnel:'unbekannt',tempo:2,fit:2,also:'zweite, ältere Wildwasserbahn',txt:'Neu, mit Luftblasen, Düsen und Wasserfällen – flott, aber nicht als steil beschrieben.'},
 huttenheugte:{len:null,lauf:'draußen, durch Wasserfall rein',tunnel:'nein',tempo:3,fit:1,also:'Rafting auf der Bahn möglich',txt:'Als „razendsnel“ beschrieben – eher Richtung Het Heijderbos.'},
 bostalsee:{len:null,lauf:'unbekannt',tunnel:'unbekannt',tempo:null,fit:1,also:'Aqua Racer, Familienrutsche',txt:'Kaum Infos zur Bahn; vor der Buchung Video anschauen.'},
 allgaeu:{len:165,lauf:'drinnen und draußen',tunnel:'nicht bekannt',tempo:2.5,fit:2,also:'15 Rutschen, Kletterwand',txt:'Die längste bei Center Parcs. Man ist lange unterwegs, aber es geht flott zur Sache.'},
 eifel:{len:0,lauf:'–',tunnel:'–',tempo:0,fit:0,also:'Aqua Racer',txt:'Keine Wildwasserbahn.'},
 hochsauerland:{len:0,lauf:'–',tunnel:'–',tempo:0,fit:0,also:'Strömungskanal „Wilde Welle“, Röhre „Sauerland Splash“ mit Lichtshow',txt:'Keine echte Wildwasserbahn, nur ein Strömungskanal.'},
 eemhof:{len:null,lauf:'draußen, endet drinnen',tunnel:'nein',tempo:2,fit:2,also:'Turbo Twister (154 m), Duo Racer, Flowrider',txt:'Kennt ihr schon: guter Maßstab für „flott, aber okay“.'},
 heijderbos:{len:145,lauf:'draußen',tunnel:'nein',tempo:3,fit:0,also:'Duo Racer',txt:'Kennt ihr: die schnellste der Niederlande, euch zu steil.'},
 bispingen:{len:null,lauf:'draußen',tunnel:'nein',tempo:2.5,fit:1,also:'drei große Rutschen',txt:'Kennt ihr: Bodenwellen und Kurven, eher schnell.'},
 nordsee:{len:null,lauf:'drinnen',tunnel:'nein',tempo:2,fit:0,also:'zwei Rutschen über mehrere Etagen',txt:'Kennt ihr: nicht der Rede wert.'}
};
const ACT = {
 kempervennen:{n:92,act:[['Indoor-Skipiste mit echtem Schnee',1],['Action Factory: Ninja- und Battle-Parcours',1],['Wasserski und Wakeboard',0],['Tauchen im See',0]],near:['Eindhoven']},
 meerdal:{n:79,act:[['Ponyreiten',0],['Erlebnisbauernhof',0],['Hundestrand am See',0]],near:['Mind Mystery (Escape Room)','Toverland','Zoo Overloon','Venlo']},
 portzelande:{n:109,act:[['Kitesurfen',0],['Segeln',0],['Tauchen',0],['Bodyboarding',0],['Action Factory',1]],near:['Strand Brouwersdam','Deltapark Neeltje Jans','Zierikzee','Bootstour Grevelingenmeer']},
 vossemeren:{n:120,act:[['Discovery Bay: Indoor-Piratenwelt',1],['Wasserski und Flyboarding',0],['Outdoor Activity Center',0],['Naturpfad (2,5 km)',0]],near:['Lommel Sahara','Freilichtmuseum Bokrijk','Safaripark Beekse Bergen','Plopsa Indoor Hasselt']},
 zandvoort:{n:66,act:[['Action Factory: Bowling, Kletterparadies, Spielhalle',1]],near:['Strand und Dünen','Circuit Zandvoort','Haarlem','Amsterdam','Keukenhof (Frühling)']},
 huttenheugte:{n:86,act:[['Erlebnisbauernhof',0],['Hünengräber',0]],near:['Plopsa Indoor Coevorden','Wildlands Emmen','Freizeitpark Slagharen','Hunebedcentrum']},
 bostalsee:{n:88,act:[['Windsurfen',0],['Draisinentour',0]],near:['Baumwipfelpfad Saarschleife','Trier','Völklinger Hütte','Sternwarte Peterberg']},
 allgaeu:{n:null,act:[['Deep Nature Spa',1],['Doppel-Seilrutsche',0],['Familien-Rafting auf der Iller',0]],near:['Skywalk Allgäu','Ravensburger Spieleland','Neuschwanstein','Bodensee']},
 eifel:{n:null,act:[['BALUBA Allwetter-Spielwelt',1],['Abenteuer-Minigolf',0],['Wandern',0]],near:['Burg Eltz','Cochem','Nürburgring','Maare','Phantasialand']},
 hochsauerland:{n:null,act:[['Action Factory',1],['AVENTURA 2.0 Allwetter-Spielwelt',1],['Deep Nature Spa',1],['Mountainbiken',0],['Skifahren (Winter)',0]],near:['Winterberg','Willingen','Fort Fun','Edersee']},
 eemhof:{n:null,act:[['Action Factory mit Kletterparadies',1],['Wakeboarden und Windsurfen',0],['Boot fahren auf dem Eemmeer',0]],near:['Walibi Holland','Aviodrome','Amsterdam','Spakenburg']},
 heijderbos:{n:null,act:[['Bowling in der Old Barn',1],['Jungle Dome',1],['Action Factory',1],['Kletterwald',0]],near:['Mind Mystery (Escape Room)','Toverland','Nijmegen']},
 bispingen:{n:null,act:[['BALUBA Allwetter-Spielwelt',1],['Wellness-Center',1],['Outdoor Activity Center',0]],near:['Snow Dome Bispingen','Heide-Park','Lüneburg','Hamburg']},
 nordsee:{n:null,act:[['Geführte Wattwanderung',0]],near:['Klimahaus Bremerhaven','Marinemuseum Wilhelmshaven','Jaderpark']}
};
window.PARKS.forEach(p => { p.slide = SLIDE[p.id]; p.acts = ACT[p.id]; });

// ---------- Weitere Parks (alle 28 Center Parcs in NL, BE, DE, FR, DK) ----------
// Daten aus den Parkseiten von centerparcs.de (Dezember 2026); Fahrzeiten geschätzt; Supermärkte © OpenStreetMap-Mitwirkende
const MORE = [
{
"id": "terhills",
"n": "Terhills Resort",
"c": "BE",
"loc": "Dilsen-Stokkem, Belgisch-Limburg",
"d": "1:20 h",
"s": [
1,
2,
5,
5,
5,
1,
3,
4
],
"pf": 1.7,
"kt": 2,
"scene": "lake",
"pr": "€€€",
"url": "belgien/fp_TH_ferienpark-terhills-resort",
"v": "Luxus-Park am See, sehr nah – aber ohne Rutschen. Häuser mit eigenem Bad pro Schlafzimmer, ideal zum Spielen.",
"ww": "Keine Wildwasserbahn und keine großen Rutschen: kleines Aqua Mundo plus Außenbad mit Infinity-Becken.",
"h": "Exclusive- und VIP-Häuser für 2–12 direkt am See, teils mit Sauna und Bootssteg; jedes Schlafzimmer mit eigenem Bad.",
"p": [
"Nur 1:30 h Fahrt",
"Sehr hochwertige Häuser am See",
"Riesiges Deep-Nature-Spa"
],
"cn": [
"Keine Wildwasserbahn",
"Teuer",
"Kleiner Park, wenig Trubel"
],
"t": "Ganzjährig ruhig; Nebensaison deutlich günstiger",
"houses": null,
"food": [
[
"Terland",
"Restaurant mit beheizter Seeterrasse"
],
[
"Beach House",
"Cocktails und Snacks mit Seeblick"
]
],
"foodNote": "Supermarkt im Country Club; Maasmechelen Village (Outlet) direkt nebenan.",
"geo": [
51.0074,
5.6885
],
"smNote": "Jumbo und Lidl in Eisden, knapp 3 km; ein Supermarkt im Park.",
"img": [
[
"Terhills Resort 18-10-2021 12-19-17.jpg",
"Paul Hermans",
"CC BY-SA 4.0"
],
[
"Terhills Resort 18-10-2021 12-19-21.jpg",
"Paul Hermans",
"CC BY-SA 4.0"
],
[
"Terland Restaurant & Beach, Terhills Resort by Center Parcs, Dilsen-Stokkem, 2025.jpg",
"DimiTalen",
"CC0"
]
],
"slide": {
"len": 0,
"lauf": "–",
"tunnel": "–",
"tempo": 0,
"fit": 0,
"also": "Außenbad mit Flussbecken",
"txt": "Keine Wildwasserbahn."
},
"acts": {
"n": null,
"act": [
[
"Deep Nature Spa (7.500 m²)",
1
],
[
"Action Factory und BALUBA",
1
],
[
"Wasserski und Wakeboard im Cable Park",
0
]
],
"near": [
"Nationalpark Hoge Kempen",
"Maasmechelen Village",
"Maastricht",
"Aachen"
]
},
"sm": [
[
"Jumbo, Lidl",
"Eisden (Maasmechelen)",
2.8
],
[
"AD Delhaize",
"Mechelen-aan-de-Maas",
4.7
],
[
"Colruyt",
"Opgrimbie",
7.3
]
],
"e": "4 N. ca. 800–1.200 €, 7 N. ca. 1.200–1.850 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 4
},
{
"id": "limburgsepeel",
"n": "Limburgse Peel",
"c": "NL",
"loc": "America, Nordlimburg",
"d": "1:30 h",
"s": [
1,
2,
3,
2,
5,
4,
2,
3
],
"pf": 0.85,
"kt": 2,
"scene": "forest",
"pr": "€",
"url": "niederlande/fp_LH_ferienpark-limburgse-peel",
"v": "Kleiner, günstiger Waldpark neben Het Meerdal – nur eine interaktive Rutsche, keine Wildwasserbahn.",
"ww": "Keine Wildwasserbahn; eine interaktive Rutsche und Kinderbecken.",
"h": "Comfort-Häuser für 4–8 (z. B. 5 Pers. mit 3 Schlafzimmern), VIP nur bis 4, Hunde-Ferienhaus.",
"p": [
"Sehr nah",
"Günstig",
"Ruhig im Wald"
],
"cn": [
"Keine Wildwasserbahn",
"Kaum besondere Häuser",
"Wenig fürs Veggie-Essen"
],
"t": "Nebensaison; für Rutschen-Tage nach Het Meerdal (5 Minuten)",
"houses": null,
"food": [
[
"Market Restaurant",
"Buffet (Frühstück und Abend)"
],
[
"The Grill",
"Steakhouse, nur abends",
"m"
],
[
"Grand Café",
"Café: Kaffee, Lunch, Abendessen"
],
[
"Frites Affairs",
"Pommes, Burger, Snacks"
],
[
"Grabber Joe's",
"Sandwiches und Paninis im Bad"
]
],
"foodNote": "Daily Foodstore im Park.",
"geo": [
51.4485,
5.9627
],
"smNote": "Lidl und Albert Heijn in Horst, gut 6 km; im Park ein teurer Daily Foodstore.",
"img": [
[
"Domaine Center Parcs Limburgse Peel, America, Netherlands (Unsplash).jpg",
"Zara Walker",
"CC0"
],
[
"Park Loohorst Limburgse Peel.jpg",
"Justinrtw5",
"FAL"
],
[
"2007-Loohorst 001.jpg",
"Nylezboy",
"CC BY-SA 3.0"
]
],
"imgNote": "Teils ältere Fotos aus der Loohorst-Zeit.",
"slide": {
"len": 0,
"lauf": "–",
"tunnel": "–",
"tempo": 0,
"fit": 0,
"also": "interaktive Rutsche",
"txt": "Keine Wildwasserbahn."
},
"acts": {
"n": null,
"act": [
[
"Hundespielplatz und Hundeauslauf",
0
],
[
"Golf beim Kempense Golfclub",
0
]
],
"near": [
"Mind Mystery (Escape Room)",
"Toverland",
"Het Meerdal nebenan",
"Venlo"
]
},
"sm": [
[
"Lidl, Albert Heijn",
"Horst",
6.2
],
[
"Albert Heijn",
"Sevenum",
6.5
],
[
"Boon's Dagmarkt (klein)",
"Ysselsteyn",
6.6
],
[
"Jumbo, Aldi",
"Venray-Veltum",
7.9
]
],
"e": "4 N. ca. 400–600 €, 7 N. ca. 600–950 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 3
},
{
"id": "erperheide",
"n": "Erperheide",
"c": "BE",
"loc": "Peer, Belgisch-Limburg",
"d": "1:40 h",
"s": [
3,
3,
3,
3,
4,
4,
3,
4
],
"pf": 0.9,
"kt": 2,
"scene": "forest",
"pr": "€€",
"url": "belgien/fp_EP_ferienpark-erperheide",
"v": "Nah und günstig, mit Wildwasserbahn und Premium-Häusern bis 8 – aber stark auf kleine Kinder ausgerichtet.",
"ww": "Wildwasserbahn vorhanden, Details unbekannt; dazu eine 84-m-Rutsche und das Water Playhouse.",
"h": "Premium für 4–8 (z. B. 8 Pers., 4 Schlafzimmer, 2 Bäder, 103 m²), Pony- und Waldtiere-Häuser.",
"p": [
"Unter 2 h Fahrt",
"Wildwasserbahn",
"Supermärkte in Peer"
],
"cn": [
"Sehr kinderlastig",
"Bahn kaum beschrieben"
],
"t": "Nebensaison außerhalb der flämischen Ferien",
"houses": null,
"food": [
[
"Da Nonna",
"Italienisch: Pasta und Pizza",
"p"
],
[
"Family Kitchen",
"Buffet (Frühstück und Abend)"
],
[
"Grand Café Central",
"Café: Kaffee, Lunch, Abendessen"
],
[
"Frites Affairs",
"Pommes, Burger, Snacks"
],
[
"Time Out",
"Sportsbar"
],
[
"The Pool Bar",
"Snacks, Burger, Salate"
]
],
"foodNote": "Pizza-Lieferung und Table-Cooking ins Haus.",
"geo": [
51.1266,
5.5057
],
"smNote": "Lidl, Aldi und Spar in Peer, 2,5–3,5 km.",
"img": [
[
"Erperheide - Entree plaza.jpg",
"Joris",
"CC BY-SA 4.0"
],
[
"Erperheide - Exterieur plaza.jpg",
"Joris",
"CC BY-SA 4.0"
],
[
"Erperheide - Indoor speeltuin 1.jpg",
"Joris",
"CC BY-SA 4.0"
]
],
"slide": {
"len": null,
"lauf": "unbekannt",
"tunnel": "unbekannt",
"tempo": null,
"fit": 1,
"also": "84-m-Rutsche, Water Playhouse",
"txt": "Bahn vorhanden, aber kaum beschrieben – vorher Video anschauen."
},
"acts": {
"n": null,
"act": [
[
"BALUBA Indoor-Spielwelt (2.400 m²)",
1
],
[
"Pony-Urlaub",
0
],
[
"Naturlehrpfad",
0
]
],
"near": [
"Nationalpark Bosland",
"Freilichtmuseum Bokrijk",
"Maasmechelen Village",
"Hasselt"
]
},
"sm": [
[
"Lidl",
"Peer",
2.5
],
[
"Spar, Aldi, Okay",
"Peer",
3.3
],
[
"Aldi",
"Bree",
6.0
],
[
"Jumbo",
"Bree",
6.5
]
],
"e": "4 N. ca. 450–650 €, 7 N. ca. 650–1.000 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 4
},
{
"id": "ardennes",
"n": "Les Ardennes",
"c": "BE",
"loc": "Vielsalm, Ardennen",
"d": "1:50 h",
"s": [
1,
2,
3,
2,
4,
4,
3,
5
],
"pf": 0.85,
"kt": 2,
"scene": "hills",
"pr": "€",
"url": "belgien/fp_AR_ferienpark-les-ardennes",
"v": "Hügelpark in den Ardennen, nah und günstig – Supermärkte fast vor der Tür, aber keine Wildwasserbahn.",
"ww": "Keine Wildwasserbahn; Duo Racer als größte Rutsche.",
"h": "Premium-Häuser bis 18 Personen, Comfort 4–8; alle Häuser werden bis März 2027 renoviert.",
"p": [
"Nah",
"Spar, Aldi, Carrefour in Vielsalm",
"Schöne Wander-Region"
],
"cn": [
"Keine Wildwasserbahn",
"Renovierung läuft bis März 2027"
],
"t": "Ab Frühjahr 2027, wenn die Renovierung fertig ist",
"houses": null,
"food": [
[
"La Trattoria",
"Italienisch",
"p"
],
[
"Tasty",
"Buffet"
],
[
"Grand Café",
"Café"
],
[
"Sports Café",
"Sportsbar"
],
[
"Frituur",
"Pommes und Snacks"
]
],
"foodNote": null,
"geo": [
50.2936,
5.9129
],
"smNote": "Spar, Aldi und Carrefour Market in Vielsalm, 0,5–1,2 km.",
"img": [],
"slide": {
"len": 0,
"lauf": "–",
"tunnel": "–",
"tempo": 0,
"fit": 0,
"also": "Duo Racer",
"txt": "Keine Wildwasserbahn."
},
"acts": {
"n": null,
"act": [
[
"BALUBA in der Action Factory (1.500 m²)",
1
],
[
"Kletterparcours in den Bäumen",
0
],
[
"Hundepfad",
0
]
],
"near": [
"Wasserfall von Coo",
"Plopsa Coo",
"Brauerei La Chouffe",
"Hohes Venn",
"Grotten von Han"
]
},
"sm": [
[
"Spar",
"Vielsalm",
0.5
],
[
"Aldi",
"Vielsalm",
1.0
],
[
"Carrefour Market",
"Vielsalm",
1.2
],
[
"Delhaize",
"Trois-Ponts",
8.3
]
],
"e": "4 N. ca. 400–600 €, 7 N. ca. 600–950 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 5
},
{
"id": "parcsandur",
"n": "Parc Sandur",
"c": "NL",
"loc": "Emmen, Drenthe",
"d": "2:40 h",
"s": [
1,
2,
5,
3,
3,
3,
3,
3
],
"pf": 1,
"kt": 2,
"scene": "lake",
"pr": "€€",
"url": "niederlande/fp_SR_ferienpark-parc-sandur",
"v": "Neuer, ruhiger Park mit freistehenden Häusern auf Halbinseln – das Bad hat aber nur eine Rutsche.",
"ww": "Keine Wildwasserbahn; eine Rutsche und Kinderbecken.",
"h": "Freistehende Häuser auf eigenen Halbinseln: Comfort 4–10, Premium 4–8, VIP 2–12.",
"p": [
"Sehr moderne, freistehende Häuser",
"Wildlands Zoo nebenan",
"Ruhig am See"
],
"cn": [
"Bad sehr klein",
"Keine Wildwasserbahn"
],
"t": "Nebensaison; Wildlands Emmen lohnt im Frühling",
"houses": null,
"food": [
[
"Beach House",
"À-la-carte-Restaurant"
],
[
"Grille Company",
"Grillrestaurant",
"m"
],
[
"Pizza Company",
"Pizzeria",
"p"
],
[
"Snack & Go",
"Snackbar"
]
],
"foodNote": "Sandur Market im Park mit Lieferservice.",
"geo": [
52.7302,
6.9048
],
"smNote": "PLUS in Nieuw-Amsterdam (3,8 km), Jumbo und Aldi in Klazienaveen (6 km).",
"img": [],
"slide": {
"len": 0,
"lauf": "–",
"tunnel": "–",
"tempo": 0,
"fit": 0,
"also": "eine Rutsche",
"txt": "Keine Wildwasserbahn."
},
"acts": {
"n": null,
"act": [
[
"BALUBA und Action Factory",
1
],
[
"18-Loch-Abenteuergolf",
0
],
[
"Boot fahren und Angeln",
0
]
],
"near": [
"Wildlands Emmen",
"Plopsa Indoor Coevorden",
"Bargerveen",
"Slagharen"
]
},
"sm": [
[
"PLUS",
"Nieuw-Amsterdam",
3.8
],
[
"Dirk",
"Emmen",
5.8
],
[
"Jumbo",
"Klazienaveen",
5.9
],
[
"PLUS",
"Klazienaveen",
6.1
],
[
"Aldi",
"Klazienaveen",
6.3
]
],
"e": "4 N. ca. 500–700 €, 7 N. ca. 700–1.100 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 3
},
{
"id": "dehaan",
"n": "Park De Haan",
"c": "BE",
"loc": "De Haan, Westflandern",
"d": "3:15 h",
"s": [
3,
3,
4,
3,
1,
3,
3,
3
],
"pf": 0.9,
"kt": 2,
"scene": "sea",
"pr": "€€",
"url": "belgien/fp_HA_ferienpark-park-de-haan",
"v": "Kleiner Küstenpark, 1 km zum Strand, mit neuer Wildwasserbahn (2020) – weit und eher familiär.",
"ww": "Wildwasserbahn seit 2020, drinnen gestartet, endet draußen; als kurvig und familientauglich beschrieben. Dazu Black-Hole-Rutsche.",
"h": "Lakeside-VIP für 6 mit Seeblick, Premium bis 12, VIP teils mit Sauna.",
"p": [
"Strand 1 km",
"Brügge 30 Minuten",
"Lakeside-VIP für 6"
],
"cn": [
"Über 3 h Fahrt",
"Bad eher klein"
],
"t": "Frühling und Frühherbst für Strandtage",
"houses": null,
"food": [
[
"Il Giardino",
"Italienisch",
"p"
],
[
"Tasty",
"Buffet"
],
[
"Grand Café",
"Snacks und Getränke"
],
[
"Frituur",
"Pommes und Snacks"
]
],
"foodNote": null,
"geo": [
51.2846,
3.0633
],
"smNote": "Delhaize und Carrefour Market in Blankenberge, Colruyt und Lidl in Uitkerke, je gut 5 km.",
"img": [],
"slide": {
"len": null,
"lauf": "drinnen, endet draußen",
"tunnel": "nein",
"tempo": 2,
"fit": 2,
"also": "Black-Hole-Rutsche",
"txt": "Neue, kurvige Bahn, eher gemütlich – ein Video zeigt mehr."
},
"acts": {
"n": null,
"act": [
[
"BALUBA Indoor-Spielwelt",
1
],
[
"Küstentram",
0
],
[
"Strand",
0
]
],
"near": [
"Brügge",
"Ostende",
"Plopsaland",
"Sea Life Blankenberge"
]
},
"sm": [
[
"Delhaize, Carrefour Market",
"Blankenberge",
5.5
],
[
"Colruyt, Lidl",
"Uitkerke (Blankenberge)",
5.9
],
[
"Lidl, Delhaize",
"Bredene",
8.0
]
],
"e": "4 N. ca. 450–650 €, 7 N. ca. 650–1.000 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 3
},
{
"id": "troisforets",
"n": "Les Trois Forêts",
"c": "FR",
"loc": "Hattigny, Moselle (Lothringen)",
"d": "4:00 h",
"s": [
4,
5,
4,
5,
1,
3,
4,
2
],
"pf": 1.05,
"kt": 1.5,
"scene": "forest",
"pr": "€€",
"url": "frankreich/fp_TF_ferienpark-les-trois-forets",
"v": "Riesiger Waldpark mit dem Master Blaster: 190 m im Reifen durch eine lange, kurvige Röhre – am nächsten an eurem Wunschtunnel.",
"ww": "Keine klassische Wildwasserbahn, aber der Master Blaster: 190 m lang, 12 m hoch, im Reifen mit Steigungen – längste Rutsche bei Center Parcs. Dazu 6 weitere Rutschen.",
"h": "Exclusive 2–12, VIP 4–12, Waldtiere-, Abenteuer- und Märchen-Häuser für 4–6.",
"p": [
"Master Blaster (190 m)",
"12 Restaurants, viel Auswahl",
"Größtes Deep-Nature-Spa Europas"
],
"cn": [
"4 h Fahrt",
"Supermärkte weit weg"
],
"t": "Mai/Juni, September; französische Ferien beachten",
"houses": "435 ha Waldgelände",
"food": [
[
"Il Giardino",
"Italienisch",
"p"
],
[
"Le Marché",
"Buffet mit regionalen Speisen"
],
[
"Forest Lodge",
"Französische Saisonküche"
],
[
"Mokki",
"Raclette, Pierrade und Fondue",
"v"
],
[
"Suzette",
"Crêperie"
],
[
"Cocoon Bistrot",
"Gerichte zum Teilen"
],
[
"Bowling Bar",
"Tapas und Waffeln"
],
[
"Colibri Café",
"Cocktails, Smoothies, Tapas"
],
[
"Quick",
"Fastfood"
]
],
"foodNote": "Carrefour Express im Park.",
"geo": [
48.6278,
6.9684
],
"smNote": "Nur ein kleiner Carrefour Contact in Cirey-sur-Vezouze (5,7 km); im Park ein Carrefour Express.",
"img": [
[
"Center Parcs - Les-Trois-Forêts - 2018-12-01 - IMG 9178.jpg",
"Poudou99",
"CC BY 4.0"
],
[
"Center Parcs - Les-Trois-Forêts - 2018-12-01 - IMG 9179.jpg",
"Poudou99",
"CC BY 4.0"
],
[
"Center Parcs - Les-Trois-Forêts - 2018-12-01 - IMG 9144.jpg",
"Poudou99",
"CC BY 4.0"
],
[
"Center Parcs - Les-Trois-Forêts - 2018-12-01 - IMG 9145.jpg",
"Poudou99",
"CC BY 4.0"
]
],
"slide": {
"len": 190,
"lauf": "Röhre, im Reifen, mit Steigungen",
"tunnel": "ja, fast durchgehend",
"tempo": 2,
"fit": 3,
"also": "6 weitere Rutschen",
"txt": "Keine Wildwasserbahn, aber der lange, kurvige Tunnel, den ihr sucht – im Reifen statt im Wasserlauf."
},
"acts": {
"n": 112,
"act": [
[
"Ze Place: Klettern, Autoscooter, Laser-Challenge",
1
],
[
"Spa Deep Nature",
1
],
[
"Bowling",
1
],
[
"Paintball",
0
]
],
"near": [
"Straßburg",
"Nancy",
"Centre Pompidou Metz",
"Waldeisenbahn Abreschviller"
]
},
"sm": [
[
"Carrefour Contact",
"Cirey-sur-Vezouze",
5.7
]
],
"e": "4 N. ca. 500–750 €, 7 N. ca. 750–1.150 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 2
},
{
"id": "ailette",
"n": "Le Lac d'Ailette",
"c": "FR",
"loc": "Chamouille bei Laon, Picardie",
"d": "3:45 h",
"s": [
3,
5,
4,
3,
1,
3,
3,
1
],
"pf": 0.95,
"kt": 1.5,
"scene": "lake",
"pr": "€€",
"url": "frankreich/fp_LA_ferienpark-le-lac-d-ailette",
"v": "Großes Bad mit 13 Rutschen und Wildwasserbahn an einem 140-ha-See – Supermärkte erst in Laon.",
"ww": "Wildwasserbahn und 13 Rutschen (4 im Wasserbaum); Länge der Bahn unbekannt.",
"h": "Comfort 4–6, Premium und Lakeside-Premium bis 8, VIP nur für 4; neues Design.",
"p": [
"13 Rutschen plus Wildwasserbahn",
"See mit Strand",
"Champagne in der Nähe"
],
"cn": [
"4:35 h Fahrt",
"VIP nur bis 4",
"Supermarkt 10 km"
],
"t": "Mai/Juni, September",
"houses": null,
"food": [
[
"Côté Lac",
"Restaurant mit Seeterrasse"
],
[
"Embarcadère",
"Mit Seeblick"
],
[
"Il Giardino",
"Italienisch",
"p"
],
[
"McDonald's",
"Fastfood"
]
],
"foodNote": null,
"geo": [
49.4691,
3.6811
],
"smNote": "Carrefour, Aldi, Lidl und Leclerc in Laon, 10–13 km.",
"img": [
[
"Center Parcs Lac de l'Ailette - IMG 2704.jpg",
"Poudou99",
"CC BY-SA 3.0"
],
[
"Center Parcs Lac de l'Ailette - IMG 2705.jpg",
"Poudou99",
"CC BY-SA 3.0"
],
[
"Center Parcs Lac de l'Ailette - IMG 2707.jpg",
"Poudou99",
"CC BY-SA 3.0"
]
],
"slide": {
"len": null,
"lauf": "unbekannt",
"tunnel": "unbekannt",
"tempo": null,
"fit": 1,
"also": "13 Rutschen, Wasserbaum",
"txt": "Viel Rutschspaß, Bahn selbst kaum beschrieben."
},
"acts": {
"n": 100,
"act": [
[
"Deep Nature Spa",
1
],
[
"Stand-up-Paddeln und Kanu",
0
],
[
"Hochseilgarten",
0
]
],
"near": [
"Reims (Champagner)",
"Laon",
"Chemin des Dames",
"Caverne du Dragon"
]
},
"sm": [
[
"Carrefour",
"Laon",
10.0
],
[
"Supeco",
"Laon",
10.9
],
[
"Aldi, Lidl, Intermarché",
"Laon",
12.9
]
],
"e": "4 N. ca. 450–700 €, 7 N. ca. 700–1.050 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 1
},
{
"id": "villagesnature",
"n": "Villages Nature Paris",
"c": "FR",
"loc": "Marne-la-Vallée bei Paris",
"d": "4:45 h",
"s": [
null,
4,
4,
3,
1,
2,
3,
4
],
"pf": 1.2,
"kt": 2,
"scene": "lake",
"pr": "€€€",
"url": "frankreich/fp_VN_ferienpark-villages-nature-paris",
"v": "Moderner Park neben Disneyland Paris mit geothermisch beheizter Außenlagune – eher Städtetrip als Rutschen-Urlaub.",
"ww": "7 Rutschen; ob es eine echte Wildwasserbahn gibt, ist unklar (nur in allgemeinen Texten erwähnt).",
"h": "Premium 4–8 (neu, teils Maisonette), VIP 4–12, Apartments.",
"p": [
"Disneyland und Paris nah",
"Beheizte Außenlagune",
"Neue Premium-Häuser"
],
"cn": [
"5:20 h Fahrt",
"Teuer",
"Wildwasserbahn unklar"
],
"t": "Nebensaison außerhalb französischer Ferien",
"houses": null,
"food": [
[
"Restaurant",
"Italienische und regionale Küche",
"p"
],
[
"Weinbar",
"Wein und Kleinigkeiten"
],
[
"Selbstbedienung",
"Schnelle Gerichte"
]
],
"foodNote": null,
"geo": [
48.8322,
2.8272
],
"smNote": "Auchan und Lidl in Serris, gut 4 km.",
"img": [
[
"Cascade maçonnée, Jardin de l’Eau, Jardins Extraordinaires, Center Parcs Villages Nature Paris.jpg",
"Florent Pécassou",
"CC BY-SA 4.0"
],
[
"Chapiteau, Jardin de l’Air, Jardins Extraordinaires, Center Parcs Villages Nature Paris.jpg",
"Florent Pécassou",
"CC BY-SA 4.0"
],
[
"Cheptel, ferme Bellevie, Center Parcs Villages Nature Paris.jpg",
"Florent Pécassou",
"CC BY-SA 4.0"
]
],
"slide": {
"len": null,
"lauf": "unbekannt",
"tunnel": "unbekannt",
"tempo": null,
"fit": 1,
"also": "7 Rutschen",
"txt": "Unklar, ob es eine Wildwasserbahn gibt."
},
"acts": {
"n": 66,
"act": [
[
"Lehr-Bauernhof",
0
],
[
"BALUBA",
1
],
[
"Wald der Legenden",
0
]
],
"near": [
"Disneyland Paris",
"Paris (32 km)",
"Vaux-le-Vicomte",
"Provins"
]
},
"sm": [
[
"Auchan, Lidl",
"Serris",
4.4
],
[
"Monop'",
"Serris",
4.6
]
],
"e": "4 N. ca. 600–850 €, 7 N. ca. 850–1.300 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 4
},
{
"id": "nordborg",
"n": "Nordborg Resort",
"c": "DK",
"loc": "Nordborg, Insel Als",
"d": "5:30 h",
"s": [
3,
4,
5,
3,
1,
3,
3,
5
],
"pf": 1.05,
"kt": 0,
"scene": "sea",
"pr": "€€",
"url": "danemark/fp_NO_ferienpark-nordborg-resort",
"v": "Brandneu (Juni 2025) direkt an der Ostsee, mit Wildwasserbahn – aber über 6 h entfernt.",
"ww": "Wildwasserbahn und mehrere Rutschen in 7.200 m² Aqua Mundo; Länge unbekannt.",
"h": "Comfort 4–6, Premium 6–8, VIP 2–8 – alles neu im skandinavischen Design.",
"p": [
"Alles neu",
"Ostsee und Pier",
"Supermärkte 1,5 km"
],
"cn": [
"6:20 h Fahrt",
"Bahn noch kaum beschrieben"
],
"t": "Mai/Juni, September; im Winter sehr ruhig",
"houses": null,
"food": [
[
"Market Restaurant",
"Buffet, Pizza, Pasta, Grill",
"p"
],
[
"Market Café",
"Kaffee, Salate, dänische Gerichte"
],
[
"Fratelli Strandcafé",
"Italienisch-dänisch, mit Eisdiele",
"p"
],
[
"Pfannkuchenhaus",
"Süß und herzhaft"
],
[
"Rocket's",
"Burger, Pommes, Shakes"
]
],
"foodNote": "Supermarkt im Park, täglich geöffnet.",
"geo": [
55.0448,
9.8152
],
"smNote": "365discount und REMA 1000 in 1,3–1,5 km; Kvickly in Nordborg.",
"img": [],
"slide": {
"len": null,
"lauf": "unbekannt",
"tunnel": "unbekannt",
"tempo": null,
"fit": 1,
"also": "mehrere Rutschen",
"txt": "Neue Bahn, Details fehlen noch."
},
"acts": {
"n": 71,
"act": [
[
"Indoor-Wikinger-Spielplatz",
1
],
[
"Pier ins Meer",
0
],
[
"Kinderbauernhof",
0
]
],
"near": [
"Universe Science Park",
"Sønderborg",
"Flensburg",
"Gendarmenpfad"
]
},
"sm": [
[
"365discount",
"Gildbro",
1.3
],
[
"REMA 1000",
"Havnbjerg",
1.5
],
[
"Kvickly",
"Nordborg",
4.8
]
],
"e": "4 N. ca. 500–750 €, 7 N. ca. 750–1.150 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 5
},
{
"id": "boisfrancs",
"n": "Les Bois-Francs",
"c": "FR",
"loc": "Verneuil-sur-Avre, Normandie",
"d": "6:00 h",
"s": [
3,
3,
3,
4,
1,
3,
2,
3
],
"pf": 0.95,
"kt": 1.5,
"scene": "lake",
"pr": "€€",
"url": "frankreich/fp_BF_ferienpark-les-bois-francs",
"v": "Waldpark mit Seen in der Normandie, Wildwasserbahn und Pagoden-Häusern – sehr weit.",
"ww": "Wildwasserbahn vorhanden, Details unbekannt; Wellenbad und Rutschen für alle Altersgruppen.",
"h": "Pagode-VIP für 4–6, Comfort und Premium bis 8.",
"p": [
"Pagoden-Häuser",
"Bowling und Game Town",
"Paris 1,5 h"
],
"cn": [
"7 h Fahrt",
"Fotos teils alt"
],
"t": "Mai/Juni, September",
"houses": null,
"food": [
[
"Jungle Circus",
"Buffet"
],
[
"Cocoon",
"Bistro"
],
[
"Quick",
"Fastfood"
]
],
"foodNote": null,
"geo": [
48.7284,
0.8401
],
"smNote": "Intermarché, Aldi und Lidl in Verneuil-sur-Avre, 6–7 km.",
"img": [
[
"Center Parcs - Bois Francs - 2016-06-13 - IMG 1064.jpg",
"Poudou99",
"CC BY-SA 4.0"
],
[
"Center Parcs - Bois Francs - 2016-06-13 - IMG 1065.jpg",
"Poudou99",
"CC BY-SA 4.0"
]
],
"imgNote": "Fotos von 2016.",
"slide": {
"len": null,
"lauf": "unbekannt",
"tunnel": "unbekannt",
"tempo": null,
"fit": 1,
"also": "Rutschen für alle Altersgruppen",
"txt": "Bahn vorhanden, kaum beschrieben."
},
"acts": {
"n": null,
"act": [
[
"Bowling Bar und Game Town",
1
],
[
"Action Factory",
1
],
[
"9-Loch-Golf",
0
]
],
"near": [
"Rouen",
"Giverny (Monet)",
"Schloss Gaillard",
"Paris"
]
},
"sm": [
[
"Intermarché",
"Verneuil-sur-Avre",
5.8
],
[
"Aldi",
"Verneuil-sur-Avre",
5.8
],
[
"Lidl",
"Verneuil-sur-Avre",
7.0
]
],
"e": "4 N. ca. 450–700 €, 7 N. ca. 700–1.050 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 3
},
{
"id": "hautsbruyeres",
"n": "Les Hauts de Bruyères",
"c": "FR",
"loc": "Chaumont-sur-Tharonne, Sologne",
"d": "6:30 h",
"s": [
3,
4,
4,
4,
1,
3,
3,
2
],
"pf": 0.95,
"kt": 1.5,
"scene": "forest",
"pr": "€€",
"url": "frankreich/fp_CH_ferienpark-les-hauts-de-bruyeres",
"v": "Erneuerter Pinienwald-Park bei den Loire-Schlössern, 4 Rutschen plus Wildwasserfluss – sehr weit.",
"ww": "Wildwasserfluss mit Kurven und Bodenwellen, dazu Aqua Scooter, Aqua Speed und Aqua Slide.",
"h": "Holz-VIP bis 12, „In die Wildnis“- und Miniwelt-Häuser für 4–6.",
"p": [
"Erneuerte Häuser",
"Loire-Schlösser",
"Experience Factory"
],
"cn": [
"7:15 h Fahrt",
"Supermarkt 8 km"
],
"t": "Mai/Juni, September",
"houses": null,
"food": [
[
"Buffet-Restaurant",
"All you can eat"
],
[
"Italiener",
"Pizza und Pasta",
"p"
]
],
"foodNote": null,
"geo": [
47.6202,
1.9353
],
"smNote": "Intermarché und Lidl in Lamotte-Beuvron, knapp 8 km.",
"img": [
[
"Les-Hauts-de-Bruyères - 2017-11-14 - IMG 1507.jpg",
"Poudou99",
"CC BY-SA 4.0"
],
[
"Les-Hauts-de-Bruyères - 2017-11-14 - IMG 1508.jpg",
"Poudou99",
"CC BY-SA 4.0"
],
[
"Les-Hauts-de-Bruyères - 2017-11-14 - IMG 1317.jpg",
"Poudou99",
"CC BY-SA 4.0"
]
],
"imgNote": "Fotos von 2017, vor der Erneuerung.",
"slide": {
"len": null,
"lauf": "Kurven und Bodenwellen",
"tunnel": "unbekannt",
"tempo": 2,
"fit": 2,
"also": "Aqua Scooter, Aqua Speed, Aqua Slide",
"txt": "Klassischer Wildwasserfluss, flott – Länge unbekannt."
},
"acts": {
"n": null,
"act": [
[
"Experience Factory mit Klettern",
1
],
[
"BALUBA-Minigolf",
1
],
[
"Radtour zu den Loire-Schlössern",
0
]
],
"near": [
"Chambord",
"Cheverny",
"Orléans",
"Blois"
]
},
"sm": [
[
"Intermarché, Lidl",
"Lamotte-Beuvron",
7.8
]
],
"e": "4 N. ca. 450–700 €, 7 N. ca. 700–1.050 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 2
},
{
"id": "boisauxdaims",
"n": "Le Bois aux Daims",
"c": "FR",
"loc": "Les Trois-Moutiers, Vienne",
"d": "8:00 h",
"s": [
1,
4,
4,
4,
1,
3,
3,
1
],
"pf": 0.95,
"kt": 1.5,
"scene": "forest",
"pr": "€€",
"url": "frankreich/fp_BD_ferienpark-le-bois-aux-daims",
"v": "Moderner Park mit freilaufendem Damwild und Baumhäusern – 8 Rutschen, aber keine Wildwasserbahn und sehr weit.",
"ww": "Keine Wildwasserbahn; 8 Rutschen und ein Cenote-Becken.",
"h": "Baumhäuser für 4–6, VIP bis 12.",
"p": [
"Baumhäuser",
"Damwild im Park",
"8 Rutschen"
],
"cn": [
"9 h Fahrt",
"Keine Wildwasserbahn",
"Supermarkt 11 km"
],
"t": "Mai/Juni, September",
"houses": "260 ha",
"food": [
[
"Crêperie",
"Crêpes"
],
[
"Italiener",
"Pizza und Pasta",
"p"
],
[
"Bistro",
"Neu"
],
[
"Buffet",
"All you can eat"
]
],
"foodNote": null,
"geo": [
47.0924,
0.0104
],
"smNote": "Leclerc, Aldi und Super U erst in Loudun, gut 11 km.",
"img": [],
"slide": {
"len": 0,
"lauf": "–",
"tunnel": "–",
"tempo": 0,
"fit": 0,
"also": "8 Rutschen, Cenote",
"txt": "Keine Wildwasserbahn."
},
"acts": {
"n": null,
"act": [
[
"Indoor-Kletterparcours",
1
],
[
"Tierbeobachtung",
0
]
],
"near": [
"Futuroscope",
"Saumur",
"Chinon",
"Abtei Fontevraud"
]
},
"sm": [
[
"E.Leclerc, Aldi",
"Loudun",
11.2
],
[
"Super U",
"Loudun",
11.2
]
],
"e": "4 N. ca. 450–700 €, 7 N. ca. 700–1.050 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 1
},
{
"id": "landes",
"n": "Les Landes de Gascogne",
"c": "FR",
"loc": "Beauziac, Lot-et-Garonne",
"d": "10:30 h",
"s": [
1,
3,
5,
4,
1,
3,
3,
3
],
"pf": 0.95,
"kt": 1.5,
"scene": "forest",
"pr": "€€",
"url": "frankreich/fp_LG_ferienpark-les-landes-de-gascogne",
"v": "Neuester französischer Park (2022) im Kiefernwald mit Baumhäusern – für eine Woche Pen & Paper viel zu weit.",
"ww": "Keine Wildwasserbahn; Wellenbecken, Außenpools und 3 Rutschen.",
"h": "Baumhäuser für 4–6, Bauernhof-Haus für 6 mit Gemüsebeet, VIP bis 12.",
"p": [
"Sehr neu",
"Baumhäuser",
"Bordeaux erreichbar"
],
"cn": [
"12 h Fahrt",
"Keine Wildwasserbahn"
],
"t": "Frühling und Herbst",
"houses": null,
"food": [
[
"Bistrot",
"Regionale Küche in den Markthallen"
],
[
"Theken-Restaurant",
"In den Markthallen"
]
],
"foodNote": "Carrefour Express im Park.",
"geo": [
44.2938,
0.0416
],
"smNote": "Leclerc und Intermarché in Casteljaloux, 4–5 km.",
"img": [],
"slide": {
"len": 0,
"lauf": "–",
"tunnel": "–",
"tempo": 0,
"fit": 0,
"also": "3 Rutschen",
"txt": "Keine Wildwasserbahn."
},
"acts": {
"n": null,
"act": [
[
"Indoor-Kletterparcours",
1
],
[
"Tierbeobachtung",
0
]
],
"near": [
"Bordeaux",
"Lac de Clarens",
"Schloss Duras"
]
},
"sm": [
[
"E.Leclerc",
"Casteljaloux",
3.9
],
[
"Intermarché",
"Casteljaloux",
5.0
]
],
"e": "4 N. ca. 450–700 €, 7 N. ca. 700–1.050 €",
"g": "–",
"known": false,
"o": null,
"vid": null,
"smS": 3
}
];
MORE.forEach(p => { p.url = CP + p.url; p.food = p.food.map(f => f[2] ? f : [f[0], f[1]]); window.PARKS.push(p); });

// ---------- Prüfung Dezember 2026: korrigierte und belegte Angaben ----------
// Fahrzeiten: OpenStreetMap-Routing (OSRM) ab Leverkusen ohne Stau; Unterkünfte: offizielle Angaben von Center Parcs (Meetings & Events)
const DRIVE = {"kempervennen": "1:50 h", "meerdal": "1:25 h", "portzelande": "3:40 h", "vossemeren": "2:10 h", "zandvoort": "3:15 h", "huttenheugte": "2:35 h", "bostalsee": "2:25 h", "allgaeu": "5:30 h", "eifel": "1:30 h", "hochsauerland": "2:10 h", "eemhof": "2:35 h", "heijderbos": "1:20 h", "bispingen": "3:45 h", "nordsee": "3:45 h", "terhills": "1:30 h", "limburgsepeel": "1:20 h", "erperheide": "1:45 h", "ardennes": "1:55 h", "parcsandur": "2:20 h", "dehaan": "3:40 h", "troisforets": "4:05 h", "ailette": "4:35 h", "villagesnature": "5:20 h", "nordborg": "6:20 h", "boisfrancs": "7:00 h", "hautsbruyeres": "7:15 h", "boisauxdaims": "8:55 h", "landes": "12:20 h"}, KM = {"kempervennen": 144, "meerdal": 118, "portzelande": 309, "vossemeren": 177, "zandvoort": 273, "huttenheugte": 243, "bostalsee": 218, "allgaeu": 549, "eifel": 122, "hochsauerland": 184, "eemhof": 220, "heijderbos": 128, "bispingen": 363, "nordsee": 350, "terhills": 126, "limburgsepeel": 112, "erperheide": 133, "ardennes": 162, "parcsandur": 232, "dehaan": 331, "troisforets": 353, "ailette": 427, "villagesnature": 488, "nordborg": 627, "boisfrancs": 620, "hautsbruyeres": 677, "boisauxdaims": 818, "landes": 1178};
const HOUSES = {kempervennen:'743 Unterkünfte',meerdal:'619 Unterkünfte',portzelande:'705 Unterkünfte',vossemeren:'646 Cottages und 60 Hotelzimmer',zandvoort:'430 Cottages und 112 Hotelzimmer',huttenheugte:'668 Unterkünfte',bostalsee:'500 Unterkünfte',allgaeu:'1.000 Unterkünfte',eifel:'440 Unterkünfte',hochsauerland:'561 Häuser und 120 Hotelzimmer',eemhof:'806 Unterkünfte',heijderbos:'771 Unterkünfte',bispingen:'678 Cottages und 69 Hotelzimmer',nordsee:'423 Unterkünfte',terhills:'250 Cottages',limburgsepeel:'500 Unterkünfte',erperheide:'576 Cottages und 40 Apartments',ardennes:'350 Cottages',parcsandur:'301 Unterkünfte',dehaan:'517 Cottages',troisforets:'1.098 Cottages auf 435 ha',ailette:'792 Cottages auf 140 ha',villagesnature:'1.061 Cottages und Apartments',boisfrancs:'849 Cottages und 86 Hotelzimmer',hautsbruyeres:'732 Cottages auf 110 ha',boisauxdaims:'800 Cottages und 9 Baumhäuser auf 260 ha',landes:'418 Cottages'};
const FIX = {
 kempervennen:{ww:'Wildwasserbahn mit Innen- und Außenteil (seit 1988), Länge nicht veröffentlicht. Dazu Aqua Loop (80 m, mit Looping) und Aqua Racer (130 m, Reifenrutsche).',
  slide:{len:null,lauf:'drinnen und draußen',tunnel:'nein',tempo:2,fit:2,also:'Aqua Loop (80 m, Looping), Aqua Racer (130 m, Reifen)',txt:'Klassische, kurvige Bahn mit Innen- und Außenteil; die Länge nennt Center Parcs nicht. Dazu die 130-m-Reifenrutsche.'}},
 portzelande:{ww:'Wildwasserbahn mit schneller Strömung und scharfen Kurven, Länge nicht veröffentlicht. Highlight: Turbo Tunnel, eine Reifenrutsche mit Drag-Race-Start, Master-Blaster-Abschnitt und dunkler Röhre.',
  slide:{len:null,lauf:'drinnen',tunnel:'Turbo Tunnel extra',tempo:2,fit:3,also:'Turbo Tunnel: Reifenrutsche mit Master-Blaster-Abschnitt und dunkler Röhre',txt:'Der Turbo Tunnel kommt einem langen, kurvigen Tunnel nahe – im Reifen statt im Wasserlauf.'}},
 allgaeu:{ww:'Die längste Wildwasserbahn von Center Parcs (165 m), flott. Dazu 4 große Rutschen; insgesamt über 15 Rutschen einschließlich der Kinderrutschen.',
  food:[['Market Restaurant','Buffet (Frühstück und Abend)'],['Südstüble','Deutsche Küche, mit Veggie-Gerichten','v'],['Oachkatzl','Regionale Küche, Fondue, vegetarische Gerichte','v'],['Alpenblick','Snacks, Kuchen, Pizza, Pasta, Cocktails','p'],['Biergarten','Terrasse mit Getränken'],['Pfannkuchenhaus','Süß und herzhaft'],['Auszeid Hüttn','Leichte Erfrischungen im Hüttenstil'],['Rocket\'s im Aqua Mundo','Burger, Snacks, Salate, Eis'],['Rockets','Burger, Pommes, Chicken, Shakes','m'],['BALUBA Bar','Snacks, Pizza, Waffeln']],
  foodNote:'Insgesamt 10 Restaurants und Bars.'},
 hochsauerland:{ww:'Keine Wildwasserbahn; 4 große Rutschen und ein Wasserspielplatz.',
  food:[['Market Restaurant','Buffet (Frühstück und Abend)'],['Il Giardino','Italienisch: Antipasti, Pasta, Pizza','p'],['Harding\'s Family Grill','Steakhouse, auch Fisch','m'],['Pfannkuchenhaus','Süß und herzhaft, Waffeln'],['Aqua Café','Snacks, Burger, Salate, Eis'],['Biergarten','Süddeutsche Biergarten-Küche'],['Factory Café','Kaffee, Lunch, Abendessen']],
  foodNote:'Pizza- und Frühstückslieferung ins Haus.',
  slide:{len:0,lauf:'–',tunnel:'–',tempo:0,fit:0,also:'4 große Rutschen',txt:'Keine Wildwasserbahn.'}},
 bostalsee:{ww:'Center Parcs nennt 3 große Rutschen (die längste 142 m) und einen Wasserspielplatz; ob es eine echte Wildwasserbahn gibt, ist unklar.',
  slide:{len:null,lauf:'unklar',tunnel:'unbekannt',tempo:null,fit:1,also:'3 große Rutschen, längste 142 m',txt:'Unklar, ob es eine Wildwasserbahn gibt – vor der Buchung Video anschauen.'}},
 nordsee:{ww:'Keine Wildwasserbahn (so habt ihr es erlebt; die Parkseite nennt auch keine). Zwei große Rutschen über mehrere Etagen.',
  slide:{len:0,lauf:'–',tunnel:'–',tempo:0,fit:0,also:'zwei Rutschen über mehrere Etagen',txt:'Kennt ihr: keine Wildwasserbahn.'}},
 hochsauerland_dummy:{}
};
const distStars = d => { const m = +d.split(':')[0] * 60 + +d.slice(-4, -2); return m <= 105 ? 5 : m <= 135 ? 4 : m <= 165 ? 3 : m <= 225 ? 2 : 1; };
window.PARKS.forEach(p => {
  Object.assign(p, FIX[p.id] || {});
  if (DRIVE[p.id]) { p.d = DRIVE[p.id]; p.km = KM[p.id]; p.s[4] = distStars(p.d); }
  if (HOUSES[p.id]) p.houses = HOUSES[p.id];
});
