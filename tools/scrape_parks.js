#!/usr/bin/env node
// Schritt A: alle Parks aus tools/parks.txt, günstigster Termin je Haustyp + fehlende Ausstattung (details).
// Aufruf: node tools/scrape_parks.js JJJJ-MM-TT ausgabe.json
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const ROOT=path.dirname(__dirname);
const [,,TODAY,OUTFILE]=process.argv;
const PARKS=Object.fromEntries(fs.readFileSync(path.join(__dirname,'parks.txt'),'utf8').trim().split('\n').map(l=>l.split(' ')));
const old=(fs.existsSync(path.join(ROOT,'prices.json'))?JSON.parse(fs.readFileSync(path.join(ROOT,'prices.json'),'utf8')):{details:{}});
const watch=JSON.parse(fs.readFileSync(path.join(ROOT,'watch.json'),'utf8'));
const have=new Set(Object.keys(old.details||{}));
const MON={'jan':1,'feb':2,'märz':3,'mär':3,'mrz':3,'apr':4,'mai':5,'juni':6,'jun':6,'juli':7,'jul':7,'aug':8,'sept':9,'sep':9,'okt':10,'nov':11,'dez':12};
const today=new Date(TODAY+'T12:00:00Z');
function iso(d,m,y){return `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`}
function parseCard(t){
 const lines=t.split('\n').map(s=>s.trim()).filter(s=>s&&s!=='Virtuelle Tour'&&!/^\d+$/.test(s));
 const o={name:lines[0]};
 let m;if(m=t.match(/(\d+) Pers\./))o.pers=+m[1];if(m=t.match(/(\d+) Schlafzimmer/))o.rooms=+m[1];
 if(m=t.match(/Schlafzimmer\s*(\d+)\s*m(²|2)/))o.m2=+m[1];
 m=t.match(/Von \S+ (\d+)\.?(?: ([A-Za-zä]+)\.?)?(?: (\d{4}))? bis \S+ (\d+)\.? ([A-Za-zä]+)\.?(?: (\d{4}))?/);
 if(m){const m2=MON[m[5].toLowerCase()];let y2=m[6]?+m[6]:(m2<today.getMonth()+1?today.getFullYear()+1:today.getFullYear());
  const m1=m[2]?MON[m[2].toLowerCase()]:m2;let y1=m[3]?+m[3]:(m1>m2?y2-1:y2);
  if(m1&&m2){o.from=iso(+m[1],m1,y1);o.to=iso(+m[4],m2,y2);}}
 const pr=[...t.matchAll(/^\s*([\d.]+)\s*€\s*$/gm)].map(x=>+x[1].replace(/\./g,''));
 if(pr.length>=2){o.was=pr[0];o.price=pr[1];}else if(pr.length==1)o.price=pr[0];
 if(m=t.match(/Nur noch (\d+) verfügbar/))o.left=+m[1];
 return o;}
function parseDetails(t){
 const L=t.split('\n');const d={baths:null,beds:[],living:[],kitchen:[],table:null};let m;
 if(m=t.match(/(\d+) Badezimmer/))d.baths=+m[1];
 let sec=null;const all=[];let inA=false;
 for(const raw of L){const s=raw.trim();if(!s)continue;
  if(s==='Ausstattung'){inA=true;continue;} if(!inA)continue;
  if(/^Die angezeigte Präsentation/.test(s)||/^Immer inklusive/.test(s))break;
  if(raw.startsWith(' ')&&/^(Wohnzimmer|\d+ Schlafzimmer|Schlafzimmer|Badezimmer|Küche|Draußen|Weitere|Sauna|Wellness)/.test(s)){sec=s;continue;}
  all.push(s);
  if(/Schlafzimmer/.test(sec||''))d.beds.push(s);else if(sec==='Wohnzimmer')d.living.push(s);else if(sec==='Küche')d.kitchen.push(s);}
 const tl=all.find(s=>/tisch/i.test(s)&&!/Kochtisch/i.test(s)) ;d.table=tl||null;
 d._ok=inA&&d.beds.length>0;return d;}
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({locale:'de-DE',viewport:{width:1366,height:900}});
 const out={parks:{},details:{},log:[]};let extra=12;
 for(const [pid,url] of Object.entries(PARKS)){
  let ok=false;
  for(let att=0;att<2&&!ok;att++){const p=await ctx.newPage();
   try{await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(5000);
    await p.keyboard.press('Escape').catch(()=>{});
    for(const s of ['#didomi-notice-agree-button','.newsletterPopin .dialog-close','.js-closeNewsletter']){const l=p.locator(s+':visible');if(await l.count())await l.first().click().catch(()=>{});}
    for(let i=0;i<15;i++){const btn=p.locator('button.js-seeMoreCottage:visible');if(!(await btn.count()))break;await btn.first().click().catch(()=>{});await p.waitForTimeout(2500);}
    const cards=p.locator('.accCart');const n=await cards.count();if(!n)throw new Error('no cards');
    const types=[];for(let i=0;i<n;i++){const c=parseCard(await cards.nth(i).innerText());const h=cards.nth(i).locator('h2.accCart-housingTitle');if(await h.count())c.name=(await h.first().innerText()).trim().replace(/\s+/g,' ');else c.name=null;c._i=i;if(c.name&&c.price&&c.pers)types.push(c);}
    if(!types.length)throw new Error('no prices');
    // dedupe
    const best={};for(const t of types){const k=`${t.name}|${t.pers}|${t.rooms}`;if(!best[k]||t.price<best[k].price)best[k]=t;}
    const uniq=Object.values(best);
    // details targets
    const targets=[];
    if(watch.parks.includes(pid)){const c=uniq.filter(t=>t.rooms>=watch.rooms&&t.pers>=watch.persons).sort((a,b)=>a.price-b.price)[0];
     if(c){out.log.push(`${pid} watch-type ${c.name}|${c.pers}|${c.rooms} ${c.price}`);if(!have.has(`${pid}|${c.name}|${c.pers}|${c.rooms}`))targets.push(c);} else out.log.push(`${pid} no watch type`);}
    for(const t of uniq){if(extra<=0)break;if(t.rooms>=3&&!have.has(`${pid}|${t.name}|${t.pers}|${t.rooms}`)&&!targets.includes(t)){targets.push(t);extra--;}}
    for(const t of targets){const k=`${pid}|${t.name}|${t.pers}|${t.rooms}`;
     try{await cards.nth(t._i).locator('.js-housingMoreInfo').first().click();await p.waitForTimeout(6000);
      const d=p.locator('.dialog-content:visible').first();const dt=await d.innerText();const det=parseDetails(dt);
      if(det._ok){delete det._ok;out.details[k]=det;have.add(k);}else out.log.push('details fail '+k);
      await p.keyboard.press('Escape');await p.waitForTimeout(1000);
      const cl=p.locator('.dialog-close:visible');if(await cl.count())await cl.first().click().catch(()=>{});await p.waitForTimeout(800);
     }catch(e){out.log.push('details err '+k+' '+e.message.slice(0,80));}}
    out.parks[pid]={ok:true,types:uniq.map(({_i,...r})=>r)};ok=true;
    out.log.push(`${pid}: ${uniq.length} types`);
   }catch(e){out.log.push(`${pid} attempt ${att} ${e.message.slice(0,100)}`);}
   await p.close();}
  if(!ok)out.parks[pid]={ok:false};
  console.log(out.log.slice(-3).join(' / '));
  fs.writeFileSync(OUTFILE,JSON.stringify(out,null,1));}
 await b.close();})();
