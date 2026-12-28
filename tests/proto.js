const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--no-proxy-server']}); let bad=0; const F=m=>{bad++;console.log('ÉCHEC',m)};
for(const d of ['reliure','etabli'])for(const [w,h] of [[461,678],[678,461],[951,669],[669,869]]){
 const pg=await b.newPage({viewport:{width:w,height:h},hasTouch:true}); const errs=[]; pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto('file:///home/user/livre-de-cuisine/proto/index.html?d='+d); await pg.waitForTimeout(300); const id=d+' '+w+'×'+h;
 await pg.click('#r-menu'); if(await pg.locator('#nav').isHidden())F(id+' sommaire'); await pg.waitForTimeout(400);
 const nb=await pg.evaluate(()=>{const n=document.getElementById('nav').getBoundingClientRect(), r=document.getElementById('rail').getBoundingClientRect(); return {out:n.left<-1||n.right>innerWidth+1||n.bottom>innerHeight+1, rail:!(n.right<=r.left+1||n.left>=r.right-1), fold:innerWidth>800&&n.left<innerWidth/2+35&&n.right>innerWidth/2-35&&false}});
 if(nb.out||nb.rail)F(id+' sommaire mal placé '+JSON.stringify(nb));
 await pg.screenshot({path:`${process.argv[2]}/nav-${d}-${w}.png`});
 await pg.click('[data-nav="rid:focaccia"]'); await pg.waitForTimeout(300);
 if(await pg.evaluate(()=>JSON.parse(localStorage.getItem('ldc-proto-v3')).scr)!=='rec')F(id+' ouvrir recette');
 if(w===669){await pg.click('#r-arr'); await pg.waitForTimeout(200);} const two=Math.min(w,h)>=520;
 if(h>480){ const ing0=await pg.locator('.ing').first().isVisible(); await pg.locator('.coin:not(.prev)').click(); await pg.waitForTimeout(300);
  const ing1=await pg.locator('.ing').first().isVisible().catch(()=>false);
  if(two&&!(ing0&&ing1))F(id+' les ingrédients ne restent pas'); if(!two&&ing1)F(id+' volet non tourné');
  if(two){const o=await pg.evaluate(()=>{const a=document.querySelector('.ing').getBoundingClientRect(), s=document.querySelector('.st').getBoundingClientRect(); return innerWidth>innerHeight? a.left<s.left : s.top<a.top}); if(!o)F(id+' ordre des volets');}
  if(w!==669){await pg.click('#r-arr'); await pg.waitForTimeout(200); await pg.click('#r-arr');} }
 await pg.click('#r-done'); if(await pg.evaluate(()=>JSON.parse(localStorage.getItem('ldc-proto-v3')).done[0])!==true)F(id+' étape faite');
 const rb=await pg.evaluate(()=>{const bs=[...document.querySelectorAll('#rail button')].map(e=>e.getBoundingClientRect()); return {last:Math.max(...bs.map(r=>r.bottom)), first:Math.min(...bs.map(r=>r.top)), h:innerHeight}});
 if(w!==678&&rb.last<h-120)F(id+' boutons pas ancrés en bas '+JSON.stringify(rb)); if(w===461&&rb.first<170)F(id+' boutons trop hauts '+rb.first);
 await pg.screenshot({path:`${process.argv[2]}/rec-${d}-${w}.png`});
 await pg.click('#r-dir'); if(errs.length)F(id+' '+errs.join(';')); await pg.close();}
await b.close(); console.log(bad?bad+' échecs':'Parcours : tout est bon');})();
