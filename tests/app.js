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
const ONLY=(process.argv[3]||'').split(',').filter(Boolean); // positions, ou « divers » pour les contrôles communs ; tout par défaut
for(const [name,w,h,q] of CASES.filter(c=>!ONLY.length||ONLY.includes(c[0]))){
 console.log('—',name);
 const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,acceptDownloads:true}); const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto(BASE+'/index.html?'+q); await pg.waitForTimeout(400);
 const lay=()=>pg.evaluate(()=>document.getElementById('view').className.replace(/ go-\w+/,''));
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
 if(await pg.locator('[data-nav^="rid:"]').count()!==1||!(await pg.locator('[data-nav="rid:blanquette"]').count()))F(name+' sommaire : seule la fiche déjà ouverte doit y être');
 await pg.click('[data-nav="cat:4"]'); await pg.waitForTimeout(400); await pg.locator('.row[data-rid="focaccia"]').first().click(); await pg.waitForTimeout(400);
 const L=await lay();
 const want={fp:'one',fl:'two','fl-etape':'big',op:'two','ov-feuille':'sheet','ov-pose':'pose'}[name];
 if(!L.includes(want))F(name+' mise en page '+L);
 await pg.screenshot({path:`${OUT}/a-${name}-recette.png`});
 if(want==='two'){ const t0=await pg.locator('.st b').first().innerText(); await pg.locator('#r-next:not([disabled])').click(); await pg.waitForTimeout(700);
  const t1=await pg.locator('.st b').first().innerText(); if(t0===t1)F(name+' la préparation ne tourne pas');
  if(!(await pg.locator('.ing').first().isVisible()))F(name+' les ingrédients ne restent pas');
  const bx=await pg.locator('.pane').last().boundingBox(); for(const d of [140,-140]){await pg.mouse.move(bx.x+bx.width/2-d/2,bx.y+120); await pg.mouse.down(); for(let i=1;i<=10;i++)await pg.mouse.move(bx.x+bx.width/2-d/2+i*d/10,bx.y+120); await pg.mouse.up(); await pg.waitForTimeout(250); if((await pg.locator('.st b').first().innerText())!==t1)F(name+' un glissement ne doit plus changer de page');}
  if(await pg.locator('.coin').count())F(name+' coin de page encore là'); await pg.click('#r-prev'); await pg.waitForTimeout(250); if((await pg.locator('.st b').first().innerText())!==t0)F(name+' page précédente'); }
 if(want==='one'){ await pg.locator('#r-next:not([disabled])').click(); await pg.waitForTimeout(700);
  if(await pg.locator('.st.solo').count()!==1)F(name+' une étape par écran'); if(await pg.locator('.ing').count())F(name+' volet non tourné'); await pg.locator('#r-prev').click(); await pg.waitForTimeout(700); }
 if(want==='sheet'){ if(await pg.locator('.st').count()!==10)F(name+' toutes les étapes'); if(!(await pg.locator('.ing.cols').isVisible()))F(name+' ingrédients en colonnes'); }
 if(want==='pose'){ const o=await pg.evaluate(()=>{const a=document.querySelector('.read').getBoundingClientRect(), z=document.querySelector('.tz').getBoundingClientRect(); return a.bottom<=z.top+1&&a.bottom<innerHeight/2+10&&z.top>innerHeight/2-60});
  if(!o)F(name+' lire en haut, toucher en bas'); await pg.locator('.tz [data-act=done]').click(); await pg.locator('.tz [data-act=undo]').click(); if((await st(pg)).prog.focaccia.done[0])F(name+' revenir'); }
 // étape faite, rendement au bouton et au clavier
 const done=name==='fl-etape'?'.big [data-act=done]':'#r-done'; await pg.click(done); await pg.waitForTimeout(200); if((await st(pg)).prog.focaccia.done[0]!==true)F(name+' étape faite');
 if(want!=='big'){ await pg.locator('[data-ys="1"]').first().click(); if((await st(pg)).y.focaccia!==3)F(name+' rendement +');
  await pg.locator('.ynum').first().fill('12'); await pg.locator('.ynum').first().blur(); await pg.waitForTimeout(200); if((await st(pg)).y.focaccia!==12)F(name+' rendement tapé');
  if(!(await pg.locator('.ing li b').first().innerText()).includes('600'))F(name+' quantités non recalculées'); }
 // disposition
 const arr=async()=>{await pg.click('#r-arr'); await pg.waitForTimeout(300); if(await pg.locator('.arrb').count()!==2||await pg.locator('.arrb[aria-pressed=true]').count()!==1)F(name+' choix de disposition'); await pg.screenshot({path:`${OUT}/a-${name}-choix.png`}); await pg.locator('.arrb[aria-pressed=false]').click(); await pg.waitForTimeout(300);};
 if(name==='fp'){ if(await pg.locator('#r-arr').count())F(name+' bouton de disposition sans choix possible'); }
 else { const side=()=>pg.evaluate(()=>{const i=document.querySelector('#view .ing'), s=document.querySelector('#view .st'); return i&&s?i.getBoundingClientRect().left<s.getBoundingClientRect().left:null}); const s0=await side(); await arr(); if((await lay())===L&&(await side())===s0)F(name+' disposition inchangée'); await arr(); if((await lay())!==L)F(name+' disposition non revenue'); }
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
 if(want==='big'){await arr();}
 const seek=async sel=>{for(let i=0;i<8&&!(await pg.locator(sel).count());i++){ if(!(await pg.locator('#r-next:not([disabled])').count())){F(name+' introuvable : '+sel); break} await pg.locator('#r-next:not([disabled])').click(); await pg.waitForTimeout(700);} };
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
 if(want!=='one'&&want!=='two'||await pg.locator('#imp').count()){} else { await pg.locator('#r-prev').click(); await pg.waitForTimeout(600); }
 await pg.setInputFiles('#imp',file); await pg.waitForTimeout(500); if(!(await R(pg)).find(r=>r.name==='Importée'))F(name+' import');
 // page technique, boutons, débordement
 await pg.click('#r-menu'); await pg.waitForTimeout(350); await pg.click('[data-nav="tid:cuissons"]'); await pg.waitForTimeout(350); if(!(await pg.locator('.reg').isVisible()))F(name+' page technique');
 const rb=await pg.evaluate(()=>{const bs=[...document.querySelectorAll('#rail button')].map(e=>e.getBoundingClientRect()); return {last:Math.max(...bs.map(r=>r.bottom)), left:Math.min(...bs.map(r=>r.left)), top:Math.min(...bs.map(r=>r.top)), small:bs.some(r=>r.height<44), n:bs.length}});
 if(rb.small||rb.n>5)F(name+' boutons '+JSON.stringify(rb)); if(w===461&&rb.last<h-120)F(name+' boutons pas ancrés en bas'); if(w>600&&w!==678&&!(rb.left<30&&rb.top<12&&rb.last<80))F(name+' barre pas couchée en haut à gauche '+JSON.stringify(rb));
 if(await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))F(name+' débordement');
 // rechargement : tout est gardé
 await pg.reload(); await pg.waitForTimeout(400); if((await R(pg)).length!==6||!(await st(pg)).fav[n.id])F(name+' données perdues au rechargement');
 if(errs.length)F(name+' '+errs.join(';')); await ctx.close();}
if(!ONLY.length||ONLY.includes('divers')){
for(const [w,h] of [[461,678],[678,461],[951,669],[669,869]])for(const q of ['scr=home&ov=pose','scr=tech&tid=bases&ov=pose']){const pg=await b.newPage({viewport:{width:w,height:h}}); await pg.goto(BASE+'/index.html?'+q); await pg.waitForTimeout(200); if(await pg.locator('#r-arr').count())F('bouton de disposition hors d\u2019une fiche : '+w+' '+q); if(await pg.locator('.split').count())F('écran coupé hors d\u2019une fiche : '+q); await pg.close();}
for(const [w,h,n] of [[951,669,''],[951,669,'&normal=1'],[461,678,''],[461,678,'&normal=1']]){const pg=await b.newPage({viewport:{width:w,height:h}}); await pg.goto(BASE+'/index.html?scr=rec&rid=focaccia'+n); await pg.waitForTimeout(250); const o=await pg.evaluate(()=>{const p=document.getElementById('r-prev').getBoundingClientRect(), q=document.getElementById('r-next').getBoundingClientRect(); return Math.abs(p.top-q.top)<5?q.left>p.left:q.top>p.top}); if(!o)F('flèches inversées dans la barre : '+w+n); await pg.close();}
// sommaire : reste court avec un gros carnet, noms douteux affichés tels quels
{const ctx=await b.newContext({viewport:{width:461,height:678}}); const pg=await ctx.newPage(); await pg.goto(BASE+'/index.html'); await pg.evaluate(()=>{const L=[]; for(let i=0;i<300;i++)L.push({id:'n'+i,name:i===7?'<i>Fiche</i> au nom vraiment très long qui ne tient pas dans une carte':'Fiche '+i,cat:i%6,base:4,unit:'pers.',rep:'',groups:[['Ingrédients',[['Eau',1,'l']]]],steps:[],info:[]}); localStorage.setItem('ldc-recettes-v1',JSON.stringify(L))});
 for(const id of ['n1','n2','n3','n4','n5','n7','n2']){await pg.goto(BASE+'/index.html?scr=rec&rid='+id); await pg.waitForTimeout(150);} await pg.click('#r-menu'); await pg.waitForTimeout(350);
 const nv=await pg.locator('#nav [data-nav]').evaluateAll(l=>l.map(e=>e.dataset.nav)); if(nv.filter(k=>k.startsWith('rid:')).join()!=='rid:n7,rid:n5,rid:n4,rid:n3'||nv.length!==18)F('sommaire d\u2019un gros carnet : '+nv.join(' ')); if(!(await pg.locator('[data-nav="rid:n7"]').innerText()).includes('<i>Fiche</i>'))F('sommaire : nom interprété comme du code');
 if(await pg.evaluate(()=>[...document.querySelectorAll('.tabx')].some(e=>e.scrollHeight>e.clientHeight+1)))F('sommaire : texte hors de sa carte'); await pg.locator('[data-nav="rid:n7"]').scrollIntoViewIfNeeded(); await pg.screenshot({path:`${OUT}/a-sommaire.png`}); await ctx.close();}
for(const [name,w,h,q] of CASES.filter(c=>c[0]!=='fl-etape')){const pg=await b.newPage({viewport:{width:w,height:h}}); await pg.goto(BASE+'/index.html?'+q); await pg.waitForTimeout(300); await pg.screenshot({path:`${OUT}/a-${name}-accueil.png`}); await pg.close();}
// modèle de fiche : repères en cases, contrôle, point critique, brut, pourcentages, mise en place, anciennes recettes
{const ctx=await b.newContext({viewport:{width:669,height:869},acceptDownloads:true}); const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto(BASE+'/index.html?scr=rec&rid=focaccia'); await pg.waitForTimeout(400);
 let tx=(await pg.locator('#view').innerText()).replace(/\u00a0/g,' '); if(!/points critiques/i.test(tx)||/points d.attention/i.test(tx))F('modèle : rubrique non renommée');
 await pg.locator('details.more summary').first().click(); let pc=await pg.locator('details.more').first().innerText(); if(!/Farine\s+100 %/.test(pc)||!/Eau\s+80 %/.test(pc)||!/Sel\s+2 %/.test(pc)||!/Levure\s+0,8 %/.test(pc))F('modèle : pourcentages de la focaccia : '+pc.replace(/\n/g,' | '));
 await pg.goto(BASE+'/index.html?scr=home'); await pg.waitForTimeout(300); await pg.click('#r-add'); await pg.waitForTimeout(300);
 await pg.fill('[data-ed=name]','Pâte test'); await pg.selectOption('[data-ed=cat]','4'); await pg.selectOption('[data-ed=diff]','3'); await pg.fill('[data-ed=ttot]','2 h'); await pg.fill('[data-ed=tact]','20 min'); await pg.fill('[data-ed=cuis]','four 240 °C'); await pg.fill('[data-ed=cons]','2 jours');
 await pg.fill('[data-ed=ing]','500 g farine\n350 g eau\n10 g sel\n2 kg épaule de veau [brut]\n1 c. à s. huile'); await pg.fill('[data-ed=method]','Pétrissage long.');
 const ST='Pétrir : jusqu\u2019à lisse [1 h 30] [prêt : la pâte se décolle] [attention : pas plus de 26 °C]\nCuire : avec {350 g} d\u2019eau et {0,5 l} de lait [avant 3 h 45]'; await pg.fill('[data-ed=steps]',ST);
 await pg.locator('details.more summary').click(); await pg.fill('[data-ed="info:Mise en place"]','Peser\nBeurrer le moule'); await pg.fill('[data-ed=xk]','Variante'); await pg.fill('[data-ed=xv]','Au levain.');
 await pg.click('#r-save'); await pg.waitForTimeout(500);
 const n=(await R(pg)).find(r=>r.name==='Pâte test'); if(!n)F('modèle : recette non enregistrée'); else{
  const s0=n.steps[0], s1=n.steps[1], g=n.groups[0][1];
  if(s0.m!==90||s0.ok!=='la pâte se décolle'||s0.at!=='pas plus de 26 °C'||s0.t!=='Pétrir'||s0.p!=='jusqu\u2019à lisse')F('modèle : étape 1 mal lue '+JSON.stringify(s0));
  if(s1.b!==225||s1.m)F('modèle : étape 2 mal lue '+JSON.stringify(s1));
  if(g[3][3]!=='b'||g[3][1]!==2||g[3][2]!=='kg'||g[0][3])F('modèle : brut mal lu '+JSON.stringify(g));
  if(n.diff!==3||n.ttot!=='2 h'||!n.maj||!n.info.find(i=>i[0]==='Variante')||!n.info.find(i=>i[0]==='Mise en place'))F('modèle : champs manquants '+JSON.stringify(n).slice(0,300)); }
 tx=(await pg.locator('#view').innerText()).replace(/\u00a0/g,' ');
 if(!tx.includes('3 sur 5 · 4 pers. · 2 h, dont 20 min actif · four 240 °C · 2 jours'))F('modèle : ligne de repères : '+tx.slice(0,160).replace(/\n/g,' | '));
 if(!/prêt quand/i.test(tx)||!tx.includes('la pâte se décolle')||!/attention/i.test(tx)||!/brut/i.test(tx))F('modèle : contrôle, point critique ou brut non affiché');
 if(await pg.locator('.mp .box').count()!==2)F('modèle : mise en place à cocher'); if(!/procédé en bref/i.test(tx)||!/variante/i.test(tx))F('modèle : procédé ou rubrique libre');
 if(tx.toLowerCase().indexOf('mise en place')>tx.indexOf('Pétrir')||tx.toLowerCase().indexOf('mise en place')<0)F('modèle : la mise en place doit venir avant la préparation');
 if(!tx.includes('350 g d\u2019eau')||!tx.includes('0,5 l de lait'))F('modèle : quantités dans le texte : '+tx.slice(tx.indexOf('Cuire'),tx.indexOf('Cuire')+80));
 await pg.locator('.ynum').first().fill('8'); await pg.locator('.ynum').first().blur(); await pg.waitForTimeout(300); tx=(await pg.locator('#view').innerText()).replace(/\u00a0/g,' '); if(!tx.includes('700 g d\u2019eau')||!tx.includes('1 l de lait'))F('modèle : quantités du texte non recalculées');
 await pg.locator('details.more summary').first().click(); pc=await pg.locator('details.more').first().innerText(); if(!/Eau\s+70 %/.test(pc)||!/Sel\s+2 %/.test(pc))F('modèle : pourcentages : '+pc.replace(/\n/g,' | '));
 await pg.screenshot({path:`${OUT}/a-modele-feuille.png`,fullPage:false});
 await pg.locator('[data-act=edit]').first().click(); await pg.waitForTimeout(400);
 const back=await pg.inputValue('[data-ed=steps]'); if(back!=='Pétrir : jusqu\u2019à lisse [90 min] [prêt : la pâte se décolle] [attention : pas plus de 26 °C]\nCuire : avec {350 g} d\u2019eau et {0,5 l} de lait [avant 225]')F('modèle : relecture des étapes : '+back);
 if(!(await pg.inputValue('[data-ed=ing]')).includes('2 kg Épaule de veau [brut]'))F('modèle : relecture du brut');
 await pg.click('[data-act=edcancel]'); await pg.waitForTimeout(300);
 // posé comme un ordinateur : dressage et conservation à la fin
 await pg.goto(BASE+'/index.html?scr=rec&rid=focaccia&ov=pose'); await pg.waitForTimeout(400); for(let i=0;i<12;i++){ if(!(await pg.locator('.tz [data-act=done]').count()))break; await pg.locator('.tz [data-act=done]').click(); await pg.waitForTimeout(60); }
 tx=(await pg.locator('.read').innerText()).replace(/\u00a0/g,' '); if(!tx.includes('terminée')||!/conservation/i.test(tx))F('modèle : fin de recette posée : '+tx.replace(/\n/g,' | ').slice(0,120));
 // un fichier de l'ancien format se relit
 const old=`${OUT}/ancien.json`; fs.writeFileSync(old,JSON.stringify({app:'livre-de-cuisine',format:1,recettes:[{id:'vieux1',name:'Vieille fiche',cat:1,base:4,unit:'pers.',rep:'1 sur 5 · 10 min',groups:[['Ingrédients',[['Œufs',4,'pièces']]]],steps:[{t:'Battre',p:'{4 pièces} œufs'}],info:[['Points d\u2019attention','Feu doux.']]}]}));
 await pg.goto(BASE+'/index.html?scr=tech&tid=reglages'); await pg.waitForTimeout(300); await pg.setInputFiles('#imp',old); await pg.waitForTimeout(500);
 const v=(await R(pg)).find(r=>r.id==='vieux1'); if(!v||v.info[0][0]!=='Points critiques')F('modèle : ancien fichier mal relu');
 await pg.goto(BASE+'/index.html?scr=rec&rid=vieux1'); await pg.waitForTimeout(300); tx=(await pg.locator('#view').innerText()).replace(/\u00a0/g,' '); if(!tx.includes('1 sur 5 · 10 min')||!tx.includes('4 pièces œufs'))F('modèle : ancienne fiche mal affichée');
 if(errs.length)F('modèle '+errs.join(';')); await ctx.close();}
// photos : ajouter, afficher, agrandir, garder au rechargement, exporter, réimporter, retirer
{const zlib=require('zlib'); const png=(w,h,rgb)=>{const crc=b=>{let c,t=[];for(let n=0;n<256;n++){c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}let r=0xffffffff;for(const v of b)r=t[(r^v)&255]^(r>>>8);return (r^0xffffffff)>>>0};
  const ch=(ty,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(ty),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c])};
  const ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=2; const row=Buffer.concat([Buffer.from([0]),Buffer.concat(Array.from({length:w},()=>Buffer.from(rgb)))]);
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',ih),ch('IDAT',zlib.deflateSync(Buffer.concat(Array.from({length:h},()=>row)))),ch('IEND',Buffer.alloc(0))])};
 fs.writeFileSync(`${OUT}/plat.png`,png(1800,1200,[200,90,30])); fs.writeFileSync(`${OUT}/carnet.png`,png(300,400,[240,235,220]));
 const ctx=await b.newContext({viewport:{width:669,height:869},acceptDownloads:true}); const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e)));
 const keys=()=>pg.evaluate(()=>new Promise(ok=>{const q=indexedDB.open('ldc-photos',1); q.onupgradeneeded=()=>q.result.createObjectStore('p'); q.onsuccess=()=>{const g=q.result.transaction('p').objectStore('p').getAllKeys(); g.onsuccess=()=>ok(g.result)}}));
 await pg.goto(BASE+'/index.html?scr=rec&rid=focaccia'); await pg.waitForTimeout(300); await pg.locator('[data-act=edit]').first().click(); await pg.waitForTimeout(300);
 await pg.setInputFiles('[data-phin=plat]',`${OUT}/plat.png`); await pg.waitForTimeout(900); await pg.setInputFiles('[data-phin=carnet]',`${OUT}/carnet.png`); await pg.waitForTimeout(900);
 if(await pg.locator('.phe img').count()!==2)F('photos : aperçus dans la saisie'); if((await pg.inputValue('[data-ed=name]'))!=='Focaccia ligure')F('photos : la saisie en cours est perdue');
 await pg.click('#r-save'); await pg.waitForTimeout(700); let r=(await R(pg)).find(r=>r.id==='focaccia'); if(!r.ph||!r.ph.plat||!r.ph.carnet)F('photos : non rattachées à la fiche'); if((await keys()).length!==2)F('photos : pas deux photos gardées, '+(await keys()).length);
 const loaded=()=>pg.evaluate(()=>[...document.querySelectorAll('#view img.ph')].map(i=>i.complete&&i.naturalWidth)); let L=await loaded(); if(L.length!==2||L.some(w=>!(w>0)))F('photos : non affichées dans la fiche '+JSON.stringify(L)); if(L[0]>1400)F('photos : non réduite ('+L[0]+')');
 await pg.locator('.phb').first().click(); await pg.waitForTimeout(400); if(await pg.locator('#photo').isHidden()||!(await pg.evaluate(()=>document.getElementById('photoi').naturalWidth>0)))F('photos : agrandissement'); await pg.click('#photox'); if(!(await pg.locator('#photo').isHidden()))F('photos : fermer');
 await pg.screenshot({path:`${OUT}/a-photos.png`}); await pg.reload(); await pg.waitForTimeout(700); L=await loaded(); if(L.length!==2||L.some(w=>!(w>0)))F('photos : perdues au rechargement');
 await pg.goto(BASE+'/index.html?scr=tech&tid=reglages'); await pg.waitForTimeout(300); const [dl]=await Promise.all([pg.waitForEvent('download'),pg.click('[data-act=export]')]); const file=`${OUT}/export-photos.json`; await dl.saveAs(file);
 const ex=JSON.parse(fs.readFileSync(file,'utf8')); if(ex.format!==2||Object.keys(ex.photos||{}).length!==2||!String(Object.values(ex.photos)[0]).startsWith('data:image/jpeg'))F('photos : absentes du fichier exporté');
 // sur un téléphone vide, le fichier ramène les recettes et leurs photos
 const ctx2=await b.newContext({viewport:{width:669,height:869}}); const p2=await ctx2.newPage(); await p2.goto(BASE+'/index.html?scr=tech&tid=reglages'); await p2.waitForTimeout(300); await p2.setInputFiles('#imp',file); await p2.waitForTimeout(900);
 await p2.goto(BASE+'/index.html?scr=rec&rid=focaccia'); await p2.waitForTimeout(800); const L2=await p2.evaluate(()=>[...document.querySelectorAll('#view img.ph')].map(i=>i.complete&&i.naturalWidth)); if(L2.length!==2||L2.some(w=>!(w>0)))F('photos : non revenues à l\u2019import '+JSON.stringify(L2)); await ctx2.close();
 // dupliquer recopie les photos, retirer puis enregistrer les efface
 await pg.goto(BASE+'/index.html?scr=rec&rid=focaccia'); await pg.waitForTimeout(400); await pg.locator('[data-act=dup]').first().click(); await pg.waitForTimeout(900); if((await keys()).length!==4)F('photos : la copie n\u2019a pas ses propres photos, '+(await keys()).length);
 await pg.locator('[data-act=edit]').first().click(); await pg.waitForTimeout(300); await pg.click('[data-phrm=plat]'); await pg.waitForTimeout(200); await pg.click('#r-save'); await pg.waitForTimeout(900); if((await keys()).length!==3)F('photos : photo retirée non effacée, '+(await keys()).length);
 if(errs.length)F('photos '+errs.join(';')); await ctx.close();}
// outils de l'accueil : repliés au départ, déroulés au toucher et visibles en entier, choix retenu, pas de doublon avec le bandeau
for(const [name,w,h] of [['fp',461,678],['fl',678,461],['op',951,669],['ov',669,869]]){const ctx=await b.newContext({viewport:{width:w,height:h}}); const pg=await ctx.newPage(); await pg.goto(BASE+'/index.html'); await pg.waitForTimeout(300);
 if(await pg.locator('.tool').count())F('outils '+name+' : pas repliés au départ'); await pg.screenshot({path:`${OUT}/a-outils-${name}-0.png`});
 await pg.click('.oth'); await pg.waitForTimeout(300); if(await pg.locator('.tool').count()!==6)F('outils '+name+' : six attendus'); if(await pg.locator('.tool[data-tid=saisons]').count())F('outils '+name+' : Saisons en double');
 if(!(await pg.evaluate(()=>{const e=[...document.querySelectorAll('.tool')].pop(), r=e.getBoundingClientRect(), t=document.elementFromPoint(r.left+r.width/2,r.bottom-4); return !!t&&!!t.closest('.tool')})))F('outils '+name+' : le dernier est caché'); await pg.screenshot({path:`${OUT}/a-outils-${name}-1.png`});
 await pg.reload(); await pg.waitForTimeout(300); if(await pg.locator('.tool').count()!==6)F('outils '+name+' : choix non retenu'); await pg.click('.oth'); await pg.waitForTimeout(200); if(await pg.locator('.tool').count())F('outils '+name+' : ne se replient pas');
 await pg.click('.ban'); await pg.waitForTimeout(400); if(!(await pg.locator('.cal').first().isVisible()))F('outils '+name+' : le bandeau n\u2019ouvre pas les saisons'); await ctx.close();}
// pages techniques ajoutées : bases, portions, conversions
{const pg=await b.newPage({viewport:{width:669,height:869}}); const errs=[]; pg.on('pageerror',e=>errs.push(String(e)));
 for(const k of ['bases','portions','conversions']){ await pg.goto(BASE+'/index.html?scr=home'); await pg.waitForTimeout(300); if(!(await pg.locator('.tool').count()))await pg.click('.oth'); await pg.waitForTimeout(200); await pg.locator('.tool[data-tid="'+k+'"]').first().click(); await pg.waitForTimeout(400); if(!(await pg.locator('#view table').count()))F('page '+k); await pg.screenshot({path:`${OUT}/a-tech-${k}.png`}); }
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
}
await b.close(); srv.close(); console.log(bad?bad+' échecs':'Parcours : tout est bon');})();
