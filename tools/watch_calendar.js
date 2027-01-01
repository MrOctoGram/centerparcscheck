#!/usr/bin/env node
// Schritt B: Anreisepreise (5 Nächte) für die Favoriten aus watch.json.
// Aufruf: node tools/watch_calendar.js JJJJ-MM-TT MONATE ausgabe.json [park ...]
// Hintergrund (seit ca. 22.12.2026): „Mehr Info“ zeigt keinen Kalender mehr. Der Kalender
// steht nur auf den Detailseiten /ferienhaus/<Code> (laut Sitemap, ohne „?“, robots.txt erlaubt).
// Diese Seiten zeigen aber ein zufälliges Haus des Parks. Deshalb: Detailseiten des Parks
// nacheinander laden, bis „Referenz Ferienhaus <Code>“ das gesuchte Haus nennt; der Kalender
// gehört immer zum angezeigten Referenz-Haus. Nach 10 Fehlversuchen wird auch ein anderes
// passendes Haus (3–4 Zimmer, max. 8 Pers., mit 5-Nächte-Option) akzeptiert und als Ersatz vermerkt.
// Seit 1.1.2027: Jede geladene Detailseite nennt Typ, Personen und Zimmer des gezeigten Hauses.
// Das Skript liest dabei den Kalender JEDER Ferienhausvariante mit (ab watch.persons Personen),
// die ihm unterkommt, einmal pro Lauf. So entstehen pro Park Preise für mehrere Varianten.
// Umgebung: MAXTRY (Seitenaufrufe je Park, 25), HARV (mind. Aufrufe zum Sammeln, 15), CONC (Parks parallel, 3).
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.dirname(__dirname);
const [,,TODAY,MONTHS,OUT,...SEL]=process.argv;
const W=JSON.parse(fs.readFileSync(path.join(ROOT,'watch.json'),'utf8'));
const PARKS=Object.fromEntries(fs.readFileSync(path.join(__dirname,'parks.txt'),'utf8').trim().split('\n').map(l=>l.split(' ')));
const parks=SEL.length?SEL:W.parks;
const end=new Date(TODAY+'T12:00:00Z');end.setUTCMonth(end.getUTCMonth()+(+MONTHS));const END=end.toISOString().slice(0,10);
const MAXTRY=+(process.env.MAXTRY||25),HARV=+(process.env.HARV||15),CONC=+(process.env.CONC||3);
const res={watch:[],log:[],used:{}};
const save=()=>fs.writeFileSync(OUT,JSON.stringify(res,null,1));
async function newCtx(b){const c=await b.newContext({locale:'de-DE',viewport:{width:1366,height:900}});
 await c.route(/\.(jpg|jpeg|png|webp|gif|woff2?|svg|mp4)(\?|$)/i,r=>r.abort());await c.route(/googletagmanager|facebook|doubleclick|googlesyndication|go-mpulse/,r=>r.abort());return c;}
async function listCards(b,url){const ctx=await newCtx(b);const p=await ctx.newPage();
 try{await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(4000);
  for(let i=0;i<15;i++){const btn=p.locator('button.js-seeMoreCottage:visible');if(!(await btn.count()))break;await btn.first().click().catch(()=>{});await p.waitForTimeout(2000);}
  return await p.$$eval('.accCart',cs=>cs.map(c=>{const t=c.innerText;const h=c.querySelector('h2.accCart-housingTitle');const btn=c.querySelector('.js-housingMoreInfo');
   const pr=[...t.matchAll(/^\s*([\d.]+)\s*€\s*$/gm)].map(x=>+x[1].replace(/\./g,''));
   return {name:h?h.innerText.trim().replace(/\s+/g,' '):null,pers:+((t.match(/(\d+) Pers\./)||[])[1]||0),rooms:+((t.match(/(\d+) Schlafzimmer/)||[])[1]||0),price:pr.length?pr[pr.length-1]:null,code:btn&&btn.dataset.housingcode};}));
 }finally{await ctx.close();}}
async function readCalendar(q){
 const cal=q.locator('#js-cotDet-calendar');await cal.waitFor({timeout:20000});await cal.scrollIntoViewIfNeeded();await q.waitForTimeout(2000);
 const opts=await cal.locator('li.js-customSelectOption').evaluateAll(l=>l.map(e=>e.dataset.value));
 if(!opts.includes('5'))return null;
 const clk=async l=>{try{await l.click({timeout:8000});}catch(e){await l.evaluate(el=>el.click());}};
 await q.keyboard.press('Escape').catch(()=>{});
 await clk(cal.locator('.js-customSelectOpener').first());await q.waitForTimeout(400);
 await clk(cal.locator('li.js-customSelectOption[data-value="5"]').first());await q.waitForTimeout(3500);
 const cells={};let last='';
 for(let m=0;m<(+MONTHS)+2;m++){
  const r=await q.evaluate(()=>[...document.querySelectorAll('#js-cotDet-calendar [data-date]')].map(e=>[e.getAttribute('data-date'),e.getAttribute('data-price'),e.getAttribute('data-duration')]));
  for(const [d,pr,du] of r) if(pr&&du==='5') cells[d]=+pr;
  const mx=r.map(x=>x[0]).sort().pop();if(!mx||mx>END||mx===last)break;last=mx;
  const nx=cal.locator('.price-calendar-nav--next');if(!(await nx.count()))break;try{await clk(nx.first());}catch(e){break;}await q.waitForTimeout(2500);}
 return cells;}
function shown(t){ // gezeigtes Haus: Code, Typ, Personen, Zimmer
 const m=t.match(/Referenz Ferienhaus (\w+)\s*\n+\s*([^\n]+)/);if(!m)return null;
 const c=t.slice(m.index,m.index+1500).match(/(\d+)\s*Personen\s+(\d+)\s*Schlafzimmer/);
 return {ref:m[1],name:m[2].trim().replace(/\s+/g,' '),pers:c?+c[1]:0,rooms:c?+c[2]:0};}
const vkey=x=>`${x.name}|${x.pers}|${x.rooms}`;
const dow=d=>new Date(d+'T12:00:00Z').getUTCDay();
async function doPark(b,sitemap,pid){const url=PARKS[pid];const L=[];
 try{
  let cards=await listCards(b,url).catch(()=>[]);
  if(!cards.some(c=>c.name&&c.price&&c.rooms>=W.rooms)){await new Promise(r=>setTimeout(r,5000));cards=await listCards(b,url).catch(()=>[]);} // zweiter Versuch
  const cand=cards.filter(c=>c.name&&c.price&&c.code&&c.rooms>=W.rooms&&c.pers>=W.persons).sort((a,b)=>a.price-b.price);
  if(!cand.length){L.push(`${pid}: kein Haustyp mit ${W.rooms}+ Zimmern/${W.persons}+ Pers.`);return L;}
  const primary=cand[0],pk=vkey(primary);
  const byKey={};for(const c of cards)if(c.name&&c.pers)byKey[vkey(c).toLowerCase()]=byKey[vkey(c).toLowerCase()]||c;
  const byCode=Object.fromEntries(cards.filter(c=>c.code).map(x=>[x.code,x]));
  const want=new Set(cards.filter(c=>c.name&&c.pers>=W.persons).map(vkey));
  const fp=url.match(/\/(fp_\w+?_)/)[1];
  const pool=sitemap.filter(u=>u.includes('/'+fp)&&/\/[A-Z]{2}\w+$/.test(u));
  const first=pool.find(u=>u.endsWith('/'+primary.code))||url.replace(/\/ferienhaeuser$/,'/ferienhaus/'+primary.code);
  const urls=[first,...pool.filter(u=>u!==first)];
  const got={},noopt=new Set(),seen=[];
  for(let a=0;a<MAXTRY;a++){
   if(got[pk]&&(a>=HARV||[...want].every(k=>got[k]||noopt.has(k))))break;
   const ctx=await newCtx(b);const q=await ctx.newPage();
   try{await q.goto(urls[a%urls.length],{waitUntil:'domcontentloaded',timeout:45000});
    const s=shown(await q.evaluate(()=>document.body.innerText));seen.push(s&&s.ref);
    let c=s&&(byCode[s.ref]||byKey[vkey(s).toLowerCase()]);
    if(!c&&s&&/-$/.test(s.name))c=cards.find(x=>x.name&&x.name.startsWith(s.name)&&x.pers===s.pers&&x.rooms===s.rooms); // Seite kürzt z. B. auf „Comfort-“
    if(!c&&s&&s.pers>=W.persons&&s.rooms)c={name:/-$/.test(s.name)?s.name+'Ferienhaus':s.name,pers:s.pers,rooms:s.rooms,code:s.ref};
    const k=c&&vkey(c);
    if(c&&c.pers>=W.persons&&!got[k]&&!noopt.has(k)){const cells=await readCalendar(q);
     if(cells===null){noopt.add(k);L.push(`${pid}: ${c.name} ${c.pers}/${c.rooms} (${s.ref}) ohne 5-Nächte-Option`);}else got[k]={c,cells};}
   }catch(e){L.push(`${pid} Versuch ${a+1}: ${e.message.split('\n')[0].slice(0,80)}`);}
   await ctx.close();}
  let main=got[pk];
  if(!main){const alt=Object.values(got).filter(g=>g.c.rooms>=W.rooms&&g.c.rooms<=W.rooms+1&&g.c.pers<=8);
   main=alt.sort((x,y)=>Math.min(...Object.values(x.cells),1e9)-Math.min(...Object.values(y.cells),1e9))[0];}
  if(!Object.keys(got).length){L.push(`${pid}: keine Variante erwischt (gesucht ${primary.name} ${primary.pers}/${primary.rooms} ${primary.code}; gezeigt: ${[...new Set(seen)].join(',')})`);return L;}
  const vs=[];let mode=null;
  // Modus (So–Fr oder Mo–Sa) vom Haupthaus bzw. der ersten Variante mit Terminen
  for(const g of [main,...Object.values(got)].filter(Boolean)){const days=Object.keys(g.cells).filter(d=>d>=TODAY&&d<=END);
   if(days.some(d=>dow(d)===0)){mode='So–Fr';break;}if(days.some(d=>dow(d)===1)){mode='Mo–Sa';break;}}
  mode=mode||'So–Fr';const wd=mode==='So–Fr'?0:1;
  for(const g of Object.values(got)){const c=g.c;
   const sel=Object.entries(g.cells).filter(([d])=>d>=TODAY&&d<=END&&dow(d)===wd);
   for(const [d,pr] of sel)res.watch.push({park:pid,name:c.name,pers:c.pers,rooms:c.rooms,arrive:d,nights:5,price:pr,mode});
   vs.push(`${c.name} ${c.pers}/${c.rooms}: ${sel.length}`);}
  if(main){const c=main.c,n=res.watch.filter(w=>w.park===pid&&vkey(w)===vkey(c)).length;
   res.used[pid]={name:c.name,pers:c.pers,rooms:c.rooms,code:c.code,ersatz:c!==primary&&vkey(c)!==pk,mode,n,variants:Object.keys(got)};
   L.push(`${pid}: ${c.name} ${c.pers}/${c.rooms}${res.used[pid].ersatz?` (Ersatz für ${primary.name} ${primary.pers}/${primary.rooms})`:''}: ${n} Termine ${mode}`);}
  else{res.used[pid]={mode,variants:Object.keys(got)};L.push(`${pid}: passendes Haus nicht erwischt (gesucht ${primary.name} ${primary.pers}/${primary.rooms} ${primary.code}; gezeigt: ${[...new Set(seen)].join(',')})`);}
  L.push(`${pid}: ${Object.keys(got).length} Varianten gelesen (${seen.length} Aufrufe, ${new Set(seen).size} Häuser) – ${vs.join(" · ")}`);
 }catch(e){L.push(`${pid}: Fehler ${e.message.split('\n')[0].slice(0,80)}`);}
 return L;}
(async()=>{const b=await chromium.launch();
 let sitemap=[];try{const ctx=await newCtx(b);const r=await ctx.request.get('https://www.centerparcs.de/sitemap/fiche-produit');sitemap=[...(await r.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);await ctx.close();}catch(e){res.log.push('Sitemap nicht lesbar');}
 const todo=parks.slice();
 await Promise.all(Array.from({length:Math.max(1,CONC)},async()=>{while(todo.length){const pid=todo.shift();const L=await doPark(b,sitemap,pid);res.log.push(...L);save();L.forEach(l=>console.log(l));}}));
 res.log.sort((x,y)=>parks.indexOf(x.split(/[: ]/)[0])-parks.indexOf(y.split(/[: ]/)[0]));save();
 await b.close();})();
