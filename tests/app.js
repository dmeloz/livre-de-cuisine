// Parcours de l'app dans les positions du Duo. Usage : node tests/app.js <dossier de captures>
const {chromium}=require('playwright'); const fs=require('fs');
const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch({args:['--no-proxy-server']});
// Un vrai petit serveur, comme en ligne : ouvrir le fichier directement fait parfois perdre les données au rechargement dans le navigateur de test.
const http=require('http'), fsx=require('fs'), pathx=require('path'); const srv=http.createServer((q,r)=>{let f=q.url.split('?')[0]; if(f==='/')f='/index.html'; const p=pathx.join(process.cwd(),f); if(!fsx.existsSync(p)){r.writeHead(404); return r.end()} r.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'}); r.end(fsx.readFileSync(p))}); await new Promise(ok=>srv.listen(0,'127.0.0.1',ok)); const BASE='http://127.0.0.1:'+srv.address().port;
 let bad=0; const F=m=>{bad++;console.log('ÉCHEC',m)};
const st=pg=>pg.evaluate(()=>JSON.parse(localStorage.getItem('ldc-app-v1')));
const R=pg=>pg.evaluate(()=>JSON.parse(localStorage.getItem('ldc-recettes-v1')||'null'));
const CASES=[['fp',461,678,''],['fl',678,461,''],['fl-etape',678,461,'fl=etape'],['op',951,669,''],['ov-feuille',669,869,''],['ov-pose',669,869,'ov=pose']];
for(const [name,w,h,q] of CASES){
 console.log('—',name);
 const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,acceptDownloads:true}); const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto(BASE+'/index.html?'+q); await pg.waitForTimeout(400);
 const lay=()=>pg.evaluate(()=>document.getElementById('view').className);
 if(w===678&&(await pg.locator('#view .pane').count())!==1)F(name+' accueil en deux parties');
 if(await pg.locator('.signet').count())F(name+' « reprendre » sans recette ouverte');
 // accueil : catégorie, puis recette
 await pg.locator('.tile[data-cat="1"]').first().click(); await pg.waitForTimeout(350);
 if(!(await pg.locator('.row[data-rid="blanquette"]').first().isVisible()))F(name+' liste des plats');
 await pg.locator('.row[data-rid="blanquette"]').first().click(); await pg.waitForTimeout(350);
 if((await st(pg)).scr!=='rec')F(name+' ouvrir une recette');
 await pg.click('#r-prev'); await pg.waitForTimeout(350); if((await st(pg)).scr!=='home')F(name+' retour');
 // sommaire en carrousel
 await pg.click('#r-menu'); await pg.waitForTimeout(400);
 const nb=await pg.evaluate(()=>{const n=document.getElementById('nav').getBoundingClientRect(), r=document.getElementById('rail').getBoundingClientRect(); return n.left<-1||n.right>innerWidth+1||n.bottom>innerHeight+1||!(n.right<=r.left+1||n.left>=r.right-1||n.top>=r.bottom-1||n.bottom<=r.top+1)});
 if(nb)F(name+' sommaire mal placé');
 await pg.click('[data-nav="rid:focaccia"]'); await pg.waitForTimeout(400);
 const L=await lay();
 const want={fp:'one',fl:'two','fl-etape':'big',op:'two','ov-feuille':'sheet','ov-pose':'pose'}[name];
 if(!L.includes(want))F(name+' mise en page '+L);
 await pg.screenshot({path:`${OUT}/a-${name}-recette.png`});
 if(want==='two'){ const t0=await pg.locator('.st b').first().innerText(); await pg.locator('.coin:not(.prev)').click(); await pg.waitForTimeout(700);
  const t1=await pg.locator('.st b').first().innerText(); if(t0===t1)F(name+' la préparation ne tourne pas');
  if(!(await pg.locator('.ing').first().isVisible()))F(name+' les ingrédients ne restent pas');
  const bx=await pg.locator('.pane.turn').last().boundingBox(); await pg.mouse.move(bx.x+40,bx.y+120); await pg.mouse.down(); for(let i=1;i<=10;i++){await pg.mouse.move(bx.x+40+i*14,bx.y+120); await pg.waitForTimeout(10);} await pg.mouse.up(); await pg.waitForTimeout(700);
  if((await pg.locator('.st b').first().innerText())!==t0)F(name+' glisser ne revient pas'); }
 if(want==='one'){ await pg.locator('.coin:not(.prev)').click(); await pg.waitForTimeout(700);
  if(await pg.locator('.st.solo').count()!==1)F(name+' une étape par écran'); if(await pg.locator('.ing').count())F(name+' volet non tourné'); await pg.locator('.coin.prev').click(); await pg.waitForTimeout(700); }
 if(want==='sheet'){ if(await pg.locator('.st').count()!==10)F(name+' toutes les étapes'); if(!(await pg.locator('.ing.cols').isVisible()))F(name+' ingrédients en colonnes'); }
 if(want==='pose'){ const o=await pg.evaluate(()=>{const a=document.querySelector('.read').getBoundingClientRect(), z=document.querySelector('.tz').getBoundingClientRect(); return a.bottom<=z.top+1&&a.bottom<innerHeight/2+10&&z.top>innerHeight/2-60});
  if(!o)F(name+' lire en haut, toucher en bas'); await pg.locator('.tz [data-act=done]').click(); await pg.locator('.tz [data-act=undo]').click(); if((await st(pg)).prog.focaccia.done[0])F(name+' revenir'); }
 // étape faite, rendement au bouton et au clavier
 const done=name==='fl-etape'?'.big [data-act=done]':'#r-done'; await pg.click(done); await pg.waitForTimeout(200); if((await st(pg)).prog.focaccia.done[0]!==true)F(name+' étape faite');
 if(want!=='big'){ await pg.locator('[data-ys="1"]').first().click(); if((await st(pg)).y.focaccia!==3)F(name+' rendement +');
  await pg.locator('.ynum').first().fill('12'); await pg.locator('.ynum').first().blur(); await pg.waitForTimeout(200); if((await st(pg)).y.focaccia!==12)F(name+' rendement tapé');
  if(!(await pg.locator('.ing li b').first().innerText()).includes('600'))F(name+' quantités non recalculées'); }
 // disposition
 await pg.click('#r-arr'); await pg.waitForTimeout(300); const L2=await lay(); if(name!=='fp'&&name!=='op'&&L2===L)F(name+' disposition inchangée'); await pg.click('#r-arr'); await pg.waitForTimeout(300);
 // « reprendre » à l'accueil
 await pg.click('#r-menu'); await pg.waitForTimeout(350); await pg.click('[data-nav="home"]'); await pg.waitForTimeout(350);
 if(!(await pg.locator('.signet').first().innerText()).includes('Focaccia'))F(name+' reprendre');
 // nouvelle recette
 await pg.click('#r-add'); await pg.waitForTimeout(400); if((await st(pg)).scr!=='edit')F(name+' ouvrir la saisie');
 await pg.click('#r-save'); await pg.waitForTimeout(200); if((await st(pg)).scr!=='edit')F(name+' enregistrée sans nom');
 await pg.fill('[data-ed=name]','Sauce test'); await pg.selectOption('[data-ed=cat]','5'); await pg.fill('[data-ed=base]','4'); await pg.fill('[data-ed=unit]','portions');
 await pg.fill('[data-ed=ing]','250 g beurre\n0,5 l fond blanc\n# Finition\n2 c. à s. de vinaigre\nSel (à vue)');
 await pg.fill('[data-ed=steps]','Réduire : de moitié, à feu doux [15 min]\nMonter au beurre');
 await pg.screenshot({path:`${OUT}/a-${name}-saisie.png`});
 await pg.click('#r-save'); await pg.waitForTimeout(500);
 let rs=await R(pg), n=rs.find(r=>r.name==='Sauce test');
 if(!n)F(name+' recette non enregistrée'); else { const g=n.groups;
  if(n.cat!==5||n.base!==4||g.length!==2||g[0][1][0][0]!=='Beurre'||g[0][1][0][1]!==250||g[0][1][1][1]!==0.5||g[0][1][1][2]!=='l'||g[1][0]!=='Finition'||g[1][1][0][0]!=='Vinaigre'||g[1][1][1][2]!=='à vue')F(name+' ingrédients mal lus '+JSON.stringify(g));
  if(n.steps.length!==2||n.steps[0].t!=='Réduire'||n.steps[0].m!==15||n.steps[1].p!=='')F(name+' étapes mal lues '+JSON.stringify(n.steps)); }
 if((await st(pg)).scr!=='rec'||(await st(pg)).rid!==(n&&n.id))F(name+' pas ouverte après enregistrement');
 // favori, modifier, dupliquer, supprimer
 if(want==='big'){await pg.click('#r-arr'); await pg.waitForTimeout(400);}
 const seek=async sel=>{for(let i=0;i<8&&!(await pg.locator(sel).count());i++){ if(!(await pg.locator('.coin:not(.prev)').count())){F(name+' introuvable : '+sel); break} await pg.locator('.coin:not(.prev)').click(); await pg.waitForTimeout(700);} };
 await seek('[data-act=fav]');
 await pg.locator('[data-act=fav]').first().click(); await pg.waitForTimeout(200); if(!(await st(pg)).fav[n.id])F(name+' favori');
 await pg.locator('[data-act=edit]').first().click(); await pg.waitForTimeout(400);
 if((await pg.inputValue('[data-ed=ing]'))!=='250 g Beurre\n0,5 l Fond blanc\n# Finition\n2 c. à s. Vinaigre\nSel (à vue)')F(name+' relecture des ingrédients : '+JSON.stringify(await pg.inputValue('[data-ed=ing]')));
 await pg.fill('[data-ed=name]','Sauce test 2'); await pg.click('[data-act=edsave]'); await pg.waitForTimeout(500);
 rs=await R(pg); if(!rs.find(r=>r.name==='Sauce test 2')||rs.find(r=>r.name==='Sauce test'))F(name+' modification');
 await seek('[data-act=dup]');
 await pg.locator('[data-act=dup]').first().click(); await pg.waitForTimeout(500); rs=await R(pg); if(rs.length!==6)F(name+' dupliquer '+rs.length);
 await seek('[data-act=edit]');
 await pg.locator('[data-act=edit]').first().click(); await pg.waitForTimeout(400); await pg.click('[data-act=eddel]'); await pg.waitForTimeout(200); if((await R(pg)).length!==6)F(name+' supprimée au premier toucher');
 await pg.click('[data-act=eddel]'); await pg.waitForTimeout(500); if((await R(pg)).length!==5)F(name+' suppression');
 // favoris à l'accueil, recherche sans accent
 if(!(await pg.locator('[data-cat="-1"]').count()))F(name+' ligne des favoris');
 await pg.fill('#q','vinaigre'); await pg.press('#q','Enter'); await pg.waitForTimeout(400); {const tx=await pg.locator('#view').innerText(); if(!tx.includes('Sauce test 2'))F(name+' recherche : '+tx.replace(/\n/g,' | ').slice(0,200));} if(!(await pg.locator('#q').count())){await pg.click('#r-prev'); await pg.waitForTimeout(500);}
 // sauvegarde : exporter, puis importer
 await pg.fill('#q',''); await pg.click('#r-menu'); await pg.waitForTimeout(350); await pg.click('[data-nav="tid:reglages"]'); await pg.waitForTimeout(400);
 const [dl]=await Promise.all([pg.waitForEvent('download'),pg.click('[data-act=export]')]); const file=`${OUT}/export-${name}.json`; await dl.saveAs(file);
 const ex=JSON.parse(fs.readFileSync(file,'utf8')); if(ex.recettes.length!==5)F(name+' export');
 ex.recettes=[{id:'imp1',name:'Importée',cat:0,base:2,unit:'pers.',groups:[['Ingrédients',[['Œufs',4,'pièces']]]],steps:[{t:'Cuire',p:''}]}]; fs.writeFileSync(file,JSON.stringify(ex));
 if(want!=='one'&&want!=='two'||await pg.locator('#imp').count()){} else { await pg.locator('.coin.prev').click(); await pg.waitForTimeout(600); }
 await pg.setInputFiles('#imp',file); await pg.waitForTimeout(500); if(!(await R(pg)).find(r=>r.name==='Importée'))F(name+' import');
 // page technique, boutons, débordement
 await pg.click('#r-menu'); await pg.waitForTimeout(350); await pg.click('[data-nav="tid:cuissons"]'); await pg.waitForTimeout(350); if(!(await pg.locator('.reg').isVisible()))F(name+' page technique');
 const rb=await pg.evaluate(()=>{const bs=[...document.querySelectorAll('#rail button')].map(e=>e.getBoundingClientRect()); return {last:Math.max(...bs.map(r=>r.bottom)), left:Math.min(...bs.map(r=>r.left)), top:Math.min(...bs.map(r=>r.top)), small:bs.some(r=>r.height<44), n:bs.length}});
 if(rb.small||rb.n>5)F(name+' boutons '+JSON.stringify(rb)); if(w===461&&rb.last<h-120)F(name+' boutons pas ancrés en bas'); if(w>600&&w!==678&&!(rb.left<30&&rb.top<12&&rb.last<80))F(name+' barre pas couchée en haut à gauche '+JSON.stringify(rb));
 if(await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))F(name+' débordement');
 // rechargement : tout est gardé
 await pg.reload(); await pg.waitForTimeout(400); if((await R(pg)).length!==6||!(await st(pg)).fav[n.id])F(name+' données perdues au rechargement');
 if(errs.length)F(name+' '+errs.join(';')); await ctx.close();}
for(const [name,w,h,q] of CASES.filter(c=>c[0]!=='fl-etape')){const pg=await b.newPage({viewport:{width:w,height:h}}); await pg.goto(BASE+'/index.html?'+q); await pg.waitForTimeout(300); await pg.screenshot({path:`${OUT}/a-${name}-accueil.png`}); await pg.close();}
// pages techniques ajoutées : bases, portions, conversions
{const pg=await b.newPage({viewport:{width:669,height:869}}); const errs=[]; pg.on('pageerror',e=>errs.push(String(e)));
 for(const k of ['bases','portions','conversions']){ await pg.goto(BASE+'/index.html?scr=home'); await pg.waitForTimeout(300); await pg.locator('.tool[data-tid="'+k+'"]').first().click(); await pg.waitForTimeout(400); if(!(await pg.locator('#view table').count()))F('page '+k); await pg.screenshot({path:`${OUT}/a-tech-${k}.png`}); }
 await pg.fill('#cv','1,5'); await pg.selectOption('#cu','kg'); await pg.waitForTimeout(200); let o=await pg.locator('#cvo').innerText(); if(!o.includes('1500 g')||!o.includes('52,91 oz'))F('conversion de poids : '+o);
 await pg.selectOption('#cu','°C'); await pg.fill('#cv','180'); await pg.waitForTimeout(200); o=await pg.locator('#cvo').innerText(); if(!o.includes('356 °F'))F('conversion de température : '+o);
 if(errs.length)F('pages techniques '+errs.join(';')); await pg.close();}
// affichage normal : barre en bas, en deux groupes, rien au milieu, contenu au-dessus
for(const [name,w,h] of [['fp',461,678],['fl',678,461],['op',951,669],['ov',669,869]]){const pg=await b.newPage({viewport:{width:w,height:h}}); const errs=[]; pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto(BASE+'/index.html?normal=1&scr=rec'); await pg.waitForTimeout(500);
 const r=await pg.evaluate(()=>{const rl=document.getElementById('rail').getBoundingClientRect(), bs=[...document.querySelectorAll('#rail button')].map(e=>e.getBoundingClientRect()), ps=[...document.querySelectorAll('#view .pane')].map(e=>e.getBoundingClientRect());
  return {bas:rl.bottom>=innerHeight-1&&rl.top>innerHeight-110, large:rl.width>=innerWidth-1, milieu:bs.some(q=>q.left<innerWidth/2+36&&q.right>innerWidth/2-36), sous:ps.some(q=>q.bottom>rl.top+1), petit:bs.some(q=>q.height<44), deb:document.documentElement.scrollWidth>innerWidth+1}});
 if(!r.bas||!r.large||r.milieu||r.sous||r.petit||r.deb)F('affichage normal '+name+' '+JSON.stringify(r));
 await pg.click('#r-menu'); await pg.waitForTimeout(350); if(await pg.evaluate(()=>{const n=document.getElementById('nav').getBoundingClientRect(), rl=document.getElementById('rail').getBoundingClientRect(); return n.bottom>rl.top+1}))F('affichage normal '+name+' : sommaire sur la barre');
 await pg.screenshot({path:`${OUT}/a-normal-${name}.png`}); if(errs.length)F('affichage normal '+name+' '+errs.join(';')); await pg.close();}
await b.close(); srv.close(); console.log(bad?bad+' échecs':'Parcours : tout est bon');})();
