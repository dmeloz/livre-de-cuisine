const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--no-proxy-server']}); let bad=0; const F=m=>{bad++;console.log('ÉCHEC',m)};
for(const [w,h] of [[461,678],[678,461],[951,669],[669,869]]){
 const pg=await b.newPage({viewport:{width:w,height:h},hasTouch:true}); const errs=[]; pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto('file:///home/user/livre-de-cuisine/proto/index.html'); await pg.waitForTimeout(400);
 await pg.click('#r-open'); if(await pg.getAttribute('#view','data-screen')!=='fiche')F(w+' ouvrir');
 await pg.click('#r-style'); if(await pg.evaluate(()=>document.documentElement.dataset.t)!=='passe')F(w+' style');
 await pg.click('#r-done'); await pg.click('#r-done');
 if(await pg.evaluate(()=>JSON.parse(localStorage.getItem('ldc-proto-v1')).done[1])!==true)F(w+' étapes faites');
 if(h>w&&w<600){await pg.click('#r-next'); if(await pg.getAttribute('#view','data-pg')!=='1')F(w+' page suivante'); await pg.click('#r-next');}
 await pg.locator('[data-act=timer]:visible').first().click(); await pg.waitForTimeout(700);
 const tm=await pg.evaluate(()=>JSON.parse(localStorage.getItem('ldc-proto-v1')).tm); if(!tm||tm.i!==2)F(w+' minuteur '+JSON.stringify(tm));
 const ck=await pg.locator('[data-clock]:visible').first().textContent(); if(!/^(20:00|19:5\d)$/.test(ck))F(w+' horloge '+ck);
 if(h>w&&w>=600||w>h&&h>480){await pg.click('[data-n="4"]'); const t=await pg.locator('.ing li b').first().textContent(); if(!/200/.test(t))F(w+' quantités '+t);}
 await pg.setViewportSize({width:h,height:w}); await pg.waitForTimeout(500);
 const tm2=await pg.evaluate(()=>JSON.parse(localStorage.getItem('ldc-proto-v1'))); if(!tm2.tm||tm2.done[0]!==true||tm2.t!=='passe')F(w+' continuité');
 await pg.evaluate(()=>{const s=JSON.parse(localStorage.getItem('ldc-proto-v1')); s.tm.end=Date.now()+600; localStorage.setItem('ldc-proto-v1',JSON.stringify(s))}); await pg.reload(); await pg.waitForTimeout(1800);
 if(await pg.locator('#alarm').isHidden())F(w+' alarme'); else await pg.click('#alarmok');
 await pg.click('#r-home'); if(await pg.getAttribute('#view','data-screen')!=='home')F(w+' accueil');
 if(errs.length)F(w+' erreurs '+errs.join(';')); await pg.close();}
await b.close(); console.log(bad?bad+' échecs':'Parcours : tout est bon');})();
