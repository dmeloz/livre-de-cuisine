// Parcours de la maquette Établi dans les positions du Duo. Usage : node tests/proto.js <dossier de captures>
const {chromium}=require('playwright');
const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch({args:['--no-proxy-server']}); let bad=0; const F=m=>{bad++;console.log('ÉCHEC',m)};
const st=pg=>pg.evaluate(()=>JSON.parse(localStorage.getItem('ldc-proto-v4')));
const CASES=[['fp',461,678,''],['fl',678,461,''],['fl-etape',678,461,'fl=etape'],['op',951,669,''],['ov-feuille',669,869,''],['ov-pose',669,869,'ov=pose']];
for(const [name,w,h,q] of CASES){
 const pg=await b.newPage({viewport:{width:w,height:h},hasTouch:true}); const errs=[]; pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto('file://'+process.cwd()+'/proto/index.html?'+q); await pg.waitForTimeout(400);
 const lay=()=>pg.evaluate(()=>document.getElementById('view').className);
 if(w===678&&(await pg.locator('#view .pane').count())!==1)F(name+' accueil en deux parties');
 // accueil : catégorie, puis recette
 await pg.locator('.tile[data-cat="1"]').first().click(); await pg.waitForTimeout(350);
 if(!(await pg.locator('.row[data-rid="blanquette"]').first().isVisible()))F(name+' liste des plats');
 await pg.locator('.row[data-rid="blanquette"]').first().click(); await pg.waitForTimeout(350);
 if((await st(pg)).scr!=='rec')F(name+' ouvrir une recette');
 await pg.click('#r-prev'); await pg.waitForTimeout(350); if((await st(pg)).scr!=='home')F(name+' retour');
 // sommaire en carrousel
 await pg.click('#r-menu'); await pg.waitForTimeout(400);
 const nb=await pg.evaluate(()=>{const n=document.getElementById('nav').getBoundingClientRect(), r=document.getElementById('rail').getBoundingClientRect(); return n.left<-1||n.right>innerWidth+1||n.bottom>innerHeight+1||!(n.right<=r.left+1||n.left>=r.right-1)});
 if(nb)F(name+' sommaire mal placé');
 await pg.click('[data-nav="rid:focaccia"]'); await pg.waitForTimeout(400);
 const L=await lay();
 const want={fp:'one',fl:'two','fl-etape':'big',op:'two','ov-feuille':'sheet','ov-pose':'pose'}[name];
 if(!L.includes(want))F(name+' mise en page '+L);
 await pg.screenshot({path:`${OUT}/m-${name}-recette.png`});
 if(want==='two'){ // les ingrédients restent, la préparation tourne par le coin
  const t0=await pg.locator('.st b').first().innerText(); await pg.locator('.coin:not(.prev)').click(); await pg.waitForTimeout(700);
  const t1=await pg.locator('.st b').first().innerText(); if(t0===t1)F(name+' la préparation ne tourne pas');
  if(!(await pg.locator('.ing').first().isVisible()))F(name+' les ingrédients ne restent pas');
  // glisser pour revenir
  const bx=await pg.locator('.pane.turn').last().boundingBox(); await pg.mouse.move(bx.x+40,bx.y+120); await pg.mouse.down(); for(let i=1;i<=10;i++){await pg.mouse.move(bx.x+40+i*14,bx.y+120); await pg.waitForTimeout(10);} await pg.mouse.up(); await pg.waitForTimeout(700);
  if((await pg.locator('.st b').first().innerText())!==t0)F(name+' glisser ne revient pas');
 }
 if(want==='one'){ await pg.locator('.coin:not(.prev)').click(); await pg.waitForTimeout(700);
  if(await pg.locator('.st.solo').count()!==1)F(name+' une étape par écran'); if(await pg.locator('.ing').count())F(name+' volet non tourné'); await pg.locator('.coin.prev').click(); await pg.waitForTimeout(700); }
 if(want==='sheet'){ if(await pg.locator('.st').count()!==10)F(name+' toutes les étapes'); if(!(await pg.locator('.ing.cols').isVisible()))F(name+' ingrédients en colonnes'); if(await pg.locator('.coin').count())F(name+' coin inutile'); }
 if(want==='pose'){ const o=await pg.evaluate(()=>{const a=document.querySelector('.read').getBoundingClientRect(), z=document.querySelector('.tz').getBoundingClientRect(); return a.bottom<=z.top+1&&a.bottom<innerHeight/2+10&&z.top>innerHeight/2-60});
  if(!o)F(name+' lire en haut, toucher en bas'); await pg.locator('.tz [data-act=done]').click(); await pg.locator('.tz [data-act=undo]').click(); if((await st(pg)).done[0])F(name+' revenir'); }
 // étape faite, minuteur, rendement
 const done=name==='fl-etape'?'.big [data-act=done]':'#r-done'; await pg.click(done); await pg.waitForTimeout(200); if((await st(pg)).done[0]!==true)F(name+' étape faite');
 if(want!=='big'){ await pg.locator('[data-ys="1"]').first().click(); if((await st(pg)).y.focaccia!==4)F(name+' rendement'); }
 // disposition
 await pg.click('#r-arr'); await pg.waitForTimeout(300); const L2=await lay(); if(name!=='fp'&&name!=='op'&&L2===L)F(name+' disposition inchangée'); await pg.click('#r-arr');
 // boutons : ancrés à l'opposé de l'île, cibles d'au moins 44
 const rb=await pg.evaluate(()=>{const bs=[...document.querySelectorAll('#rail button')].map(e=>e.getBoundingClientRect()); return {last:Math.max(...bs.map(r=>r.bottom)), first:Math.min(...bs.map(r=>r.top)), small:bs.some(r=>r.height<44), n:bs.length}});
 if(rb.small||rb.n>5)F(name+' boutons '+JSON.stringify(rb)); if(w!==678&&rb.last<h-120)F(name+' boutons pas ancrés en bas');
 const ov=await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1); if(ov)F(name+' débordement');
 // page technique
 await pg.click('#r-menu'); await pg.waitForTimeout(350); await pg.click('[data-nav="tid:cuissons"]'); await pg.waitForTimeout(350); if(!(await pg.locator('.reg').isVisible()))F(name+' page technique');
 await pg.screenshot({path:`${OUT}/m-${name}-technique.png`});
 if(errs.length)F(name+' '+errs.join(';')); await pg.close();}
// accueil dans chaque position
for(const [name,w,h,q] of CASES.filter(c=>c[0]!=='fl-etape')){const pg=await b.newPage({viewport:{width:w,height:h}}); await pg.goto('file://'+process.cwd()+'/proto/index.html?'+q); await pg.waitForTimeout(300); await pg.screenshot({path:`${OUT}/m-${name}-accueil.png`}); await pg.close();}
await b.close(); console.log(bad?bad+' échecs':'Parcours : tout est bon');})();
