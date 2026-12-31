#!/usr/bin/env node
// Schritt B: Anreisepreise (5 Nächte) für die Favoriten aus watch.json.
// Aufruf: node tools/watch_calendar.js JJJJ-MM-TT MONATE ausgabe.json [park ...]
// Hintergrund (seit ca. 22.12.2026): „Mehr Info“ zeigt keinen Kalender mehr. Der Kalender
// steht nur auf den Detailseiten /ferienhaus/<Code> (laut Sitemap, ohne „?“, robots.txt erlaubt).
// Diese Seiten zeigen aber ein zufälliges Haus des Parks. Deshalb: Detailseiten des Parks
// nacheinander laden, bis „Referenz Ferienhaus <Code>“ das gesuchte Haus nennt; der Kalender
// gehört immer zum angezeigten Referenz-Haus. Nach 10 Fehlversuchen wird auch ein anderes
// passendes Haus (3–4 Zimmer, max. 8 Pers., mit 5-Nächte-Option) akzeptiert und als Ersatz vermerkt.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.dirname(__dirname);
const [,,TODAY,MONTHS,OUT,...SEL]=process.argv;
const W=JSON.parse(fs.readFileSync(path.join(ROOT,'watch.json'),'utf8'));
const PARKS=Object.fromEntries(fs.readFileSync(path.join(__dirname,'parks.txt'),'utf8').trim().split('\n').map(l=>l.split(' ')));
const parks=SEL.length?SEL:W.parks;
const end=new Date(TODAY+'T12:00:00Z');end.setUTCMonth(end.getUTCMonth()+(+MONTHS));const END=end.toISOString().slice(0,10);
const MAXTRY=+(process.env.MAXTRY||25);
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
(async()=>{const b=await chromium.launch();
 let sitemap=[];try{const ctx=await newCtx(b);const r=await ctx.request.get('https://www.centerparcs.de/sitemap/fiche-produit');sitemap=[...(await r.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);await ctx.close();}catch(e){res.log.push('Sitemap nicht lesbar');}
 for(const pid of parks){const url=PARKS[pid];
  try{
   const cards=await listCards(b,url);
   const cand=cards.filter(c=>c.name&&c.price&&c.code&&c.rooms>=W.rooms&&c.pers>=W.persons).sort((a,b)=>a.price-b.price);
   if(!cand.length){res.log.push(`${pid}: kein Haustyp mit ${W.rooms}+ Zimmern/${W.persons}+ Pers.`);save();continue;}
   const primary=cand[0];const byCode=Object.fromEntries(cand.map(x=>[x.code,x]));const bad=new Set();
   const fp=url.match(/\/(fp_\w+?_)/)[1];
   const pool=sitemap.filter(u=>u.includes('/'+fp)&&/\/[A-Z]{2}\w+$/.test(u));
   const first=pool.find(u=>u.endsWith('/'+primary.code))||url.replace(/\/ferienhaeuser$/,'/ferienhaus/'+primary.code);
   const urls=[first,...pool.filter(u=>u!==first)];
   let got=null,c=null,seen=[];
   for(let a=0;a<MAXTRY&&!got;a++){const ctx=await newCtx(b);const q=await ctx.newPage();
    try{await q.goto(urls[a%urls.length],{waitUntil:'domcontentloaded',timeout:45000});
     const ref=((await q.evaluate(()=>document.body.innerText)).match(/Referenz Ferienhaus (\w+)/)||[])[1];seen.push(ref);
     const h=byCode[ref];
     const ok=ref===primary.code||(a>=10&&h&&h.rooms<=W.rooms+1&&h.pers<=8&&!bad.has(ref));
     if(ok){const cells=await readCalendar(q);if(cells===null){bad.add(ref);res.log.push(`${pid}: ${h.name} ${h.pers}/${h.rooms} (${ref}) ohne 5-Nächte-Option`);}else{got=cells;c=h;}}
    }catch(e){res.log.push(`${pid} Versuch ${a+1}: ${e.message.split('\n')[0].slice(0,80)}`);}
    await ctx.close();}
   if(!got){res.log.push(`${pid}: passendes Haus nicht erwischt (gesucht ${primary.name} ${primary.pers}/${primary.rooms} ${primary.code}; gezeigt: ${[...new Set(seen)].join(',')})`);save();continue;}
   const days=Object.entries(got).filter(([d])=>d>=TODAY&&d<=END);
   const dow=d=>new Date(d+'T12:00:00Z').getUTCDay();
   let sel=days.filter(([d])=>dow(d)===0),mode='So–Fr';
   if(!sel.length){sel=days.filter(([d])=>dow(d)===1);mode='Mo–Sa';}
   for(const [d,pr] of sel) res.watch.push({park:pid,name:c.name,pers:c.pers,rooms:c.rooms,arrive:d,nights:5,price:pr,mode});
   res.used[pid]={name:c.name,pers:c.pers,rooms:c.rooms,code:c.code,ersatz:c!==primary,mode,n:sel.length};
   res.log.push(`${pid}: ${c.name} ${c.pers}/${c.rooms}${c!==primary?` (Ersatz für ${primary.name} ${primary.pers}/${primary.rooms})`:''}: ${sel.length} Termine ${mode}`);
  }catch(e){res.log.push(`${pid}: Fehler ${e.message.split('\n')[0].slice(0,80)}`);}
  save();console.log(res.log[res.log.length-1]);}
 await b.close();})();
