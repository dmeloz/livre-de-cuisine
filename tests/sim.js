/* Simulation des cinq positions de l’iPhone Duo : node tests/sim.js [dossier des captures]. Clique chaque bouton. */
const {chromium}=require('playwright'); const fs=require('fs'), path=require('path');
const ROOT=path.join(__dirname,'..'), OUT=process.argv[2]||require('os').tmpdir();
const UA='Mozilla/5.0 (iPhone; CPU iPhone OS 27_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Mobile/15E148 Safari/604.1';
// nom, w, h, zones [haut,droite,bas,gauche], caméra [cx,cy,zoneY0,zoneY1] ou null, téléphone ouvert, id position
// La barre latérale est attendue partout : pas de barre du bas, même téléphone ouvert.
// Tailles relevées sur le téléphone le 27 décembre 2026 (page de mesure v0.1).
const CASES=[
 ['ferme-portrait',461,678,[0,84,34,0],[413.2,47.8,0,164],false,'fp'],
 ['ferme-paysage-gauche',678,461,[0,0,34,84],[47.8,47.8,0,82],false,'flg'],
 ['ferme-paysage-droite',678,461,[0,84,34,0],[630.2,413.2,379,461],false,'fld'],
 ['ouvert-paysage',951,587,[0,84,34,0],null,true,'op'],
 ['ouvert-paysage-669',951,669,[0,84,34,0],null,true,'op'],
 ['ouvert-portrait',669,869,[0,0,34,0],null,true,'ov']];
let bad=0; const fail=(n,m)=>{bad++; console.log('  ÉCHEC',n,':',m)};
(async()=>{
 const b=await chromium.launch({args:['--no-proxy-server']});
 for(const [name,w,h,sa,cam,open,pid] of CASES){ const rail=true;
  const ctx=await b.newContext({viewport:{width:w,height:h},screen:{width:w,height:h},userAgent:UA,hasTouch:true,permissions:['clipboard-read','clipboard-write']});
  // Chrome ne connaît pas la bande hors fenêtre : on lui donne la taille de l'écran relevée sur le téléphone.
  const outer=pid==='op'?[951,669]:pid==='ov'?[669,951]:[w,h], g=pid==='ov'?Math.round((h-951)/2):0;
  await ctx.addInitScript(o=>{Object.defineProperty(window,'outerWidth',{get:()=>o[0]});Object.defineProperty(window,'outerHeight',{get:()=>o[1]});},outer);
  const pg=await ctx.newPage(); const errs=[];
  pg.on('pageerror',e=>errs.push(String(e))); pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  const srv=require('http').createServer((q,r)=>{
   let f=q.url.split('?')[0]; if(f==='/')f='/outils/mesure.html';
   const p=path.join(ROOT,f); if(!fs.existsSync(p)){r.writeHead(404);return r.end();}
   let body=fs.readFileSync(p);
   if(f.endsWith('.html')){let s=body.toString(); ['top','right','bottom','left'].forEach((k,i)=>{s=s.split('env(safe-area-inset-'+k+')').join(sa[i]+'px')}); body=s;}
   const ct=f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.js')?'text/javascript':f.endsWith('.png')?'image/png':'application/json';
   r.writeHead(200,{'content-type':ct}); r.end(body);
  }); await new Promise(ok=>srv.listen(0,'127.0.0.1',ok)); const URL0='http://localhost:'+srv.address().port+'/';
  await pg.goto(URL0); await pg.waitForTimeout(3000);
  console.log(name);
  const st=await pg.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,duo:__duo,cls:document.documentElement.className,
    rail:getComputedStyle(document.getElementById('rail')).display,bar:getComputedStyle(document.getElementById('bar')).display,
    done:[...document.querySelectorAll('#pos li')].map(l=>l.className),now:document.getElementById('now').textContent}));
  if(st.sw>st.iw)fail(name,'débordement horizontal '+st.sw+' > '+st.iw);
  if((st.rail!=='none')!==rail)fail(name,'barre latérale '+st.rail);
  if((st.bar==='none')!==rail)fail(name,'barre du bas '+st.bar);
  const idx=['fp','flg','fld','op','ov'].indexOf(pid);
  if(!/done/.test(st.done[idx])||!/cur/.test(st.done[idx]))fail(name,'position non cochée : '+st.done.join('|'));
  if(open){const cs=await pg.evaluate(()=>{const b=document.querySelector('#rail button').getBoundingClientRect();return {cls:document.documentElement.classList.contains('clock-side'),top:b.top,cx:(b.left+b.right)/2}});
   const want=pid==='op'&&sa[1]>=50&&h===669; if(cs.cls!==want||(want&&cs.top<164)||Math.abs(cs.cx-(w-(sa[1]>=84?48:36)))>1)fail(name,'colonne ouverte : '+JSON.stringify(cs));}
  if(pid==='fp'&&(st.duo.mode!=='shrink'||st.duo.strip!==84))fail(name,'réglage Duo '+JSON.stringify(st.duo));
  console.log('  ',st.now,'| duo',st.duo.mode||'-','| html.'+st.cls);
  // Contenu hors de la colonne et hors du pli
  const geo=await pg.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
    const rail=document.getElementById('rail'), rr=rail.getBoundingClientRect(), on=getComputedStyle(rail).display!=='none';
    const leaf=[...document.querySelectorAll('.app h1,.app h2,.app p,.app li,.app button,.app input,.app textarea,.app .calbar,.bar-b button')].filter(vis);
    const out=[]; for(const e of leaf){const r=e.getBoundingClientRect();
      if(on&&r.right>rr.left+0.5&&r.left<rr.right-0.5)out.push('sous la colonne : '+(e.id||e.textContent.slice(0,30)));
      if(r.left<-0.5||r.right>innerWidth+0.5)out.push('hors écran : '+(e.id||e.textContent.slice(0,30)));
      if(innerWidth>800&&innerWidth>innerHeight&&r.left<innerWidth/2+24&&r.right>innerWidth/2-24)out.push('dans le pli : '+(e.id||e.textContent.slice(0,30)));
      if(e.tagName==='BUTTON'&&(r.height<44||r.width<44))out.push('cible trop petite '+Math.round(r.width)+'×'+Math.round(r.height)+' : '+(e.id||e.textContent.slice(0,30)));}
    return {out,maxRight:Math.max(...leaf.filter(e=>!e.closest('.bar-b')).map(e=>e.getBoundingClientRect().right))};});
  geo.out.forEach(m=>fail(name,m));
  if(pid==='fp'&&geo.maxRight>w-84+0.5)fail(name,'contenu sous la colonne : '+geo.maxRight);
  // Caméra
  if(cam){const bs=await pg.evaluate(()=>[...document.querySelectorAll('#rail button')].filter(e=>e.offsetParent).map(e=>{const i=e.querySelector('.ic').getBoundingClientRect(),q=e.getBoundingClientRect();return [e.id,(i.left+i.right)/2,q.top,q.bottom]}));
    const off=Math.max(...bs.map(x=>Math.abs(x[1]-cam[0]))), hit=bs.filter(x=>x[3]>cam[2]&&x[2]<cam[3]).map(x=>x[0]);
    if(off>1||hit.length)fail(name,'caméra : écart '+off.toFixed(1)+', dans la zone '+hit); else console.log('   caméra OK, écart '+off.toFixed(1));}
  await pg.evaluate(c=>{if(!c)return;const d=document.createElement('div');d.id='camdot';d.style.cssText='position:fixed;z-index:99;pointer-events:none;left:'+(c[0]-18.5)+'px;top:'+(c[1]-18.5)+'px;width:37px;height:37px;border-radius:50%;background:#000;outline:2px solid red';document.body.appendChild(d)},cam);
  await pg.screenshot({path:`${OUT}/${name}-1.png`});
  // Chaque bouton
  const t=async(sel)=>{const l=pg.locator(sel).first(); await l.scrollIntoViewIfNeeded(); await l.click();};
  const txt=id=>pg.locator('#'+id).textContent();
  await t('#ref-regle'); await t('[data-cal="10"]'); await t('[data-cal="-1"]'); await t('[data-cal="1"]'); await t('[data-cal="-10"]');
  let v=await txt('calv'); if(!/302 points pour 50 mm, soit 6,04/.test(v))fail(name,'calibrage règle : '+v);
  await t('#ref-carte'); await t('[data-cal="1"]'); v=await txt('calv'); if(!/327 points pour 53,98 mm/.test(v)||/pas encore/.test(v))fail(name,'calibrage carte : '+v);
  if(await pg.locator('#calchk').isHidden())fail(name,'carré de contrôle caché');
  await t('#t-wake'); await pg.waitForTimeout(300); const wk=await txt('r-wake'); await t('#t-wake');
  await t('#t-sona'); await t('#t-sonb'); await t('#t-sonc'); await t('#t-store'); await pg.waitForTimeout(500);
  const rs=[wk,await txt('r-sona'),await txt('r-sonb'),await txt('r-sonc'),await txt('r-store')]; console.log('   tests :',rs.join(' | '));
  if(rs.some(x=>!x))fail(name,'un test sans résultat');
  { // colonne des boutons
   const top0=await pg.evaluate(()=>document.querySelector('#rail button').getBoundingClientRect().top), act=!(await pg.locator('[data-rail="4"]').isDisabled());
   const want=pid==='fp'||pid==='flg'||(pid==='op'&&h===669);
   if(pid==='fld'){ if(!act)fail(name,'réglage de colonne inactif'); else { const b0=await pg.evaluate(()=>{const b=[...document.querySelectorAll('#rail button')].pop().getBoundingClientRect();return b.bottom}); await t('[data-rail="20"]'); const b1=await pg.evaluate(()=>{const b=[...document.querySelectorAll('#rail button')].pop().getBoundingClientRect();return b.bottom}); if(Math.abs(b0-b1-20)>1)fail(name,'colonne : '+b0+' → '+b1); await t('[data-rail="-4"]'); await t('[data-rail="-4"]'); await t('[data-rail="-4"]'); await t('[data-rail="-4"]'); await t('[data-rail="-4"]'); } }
   else if(act!==want)fail(name,'réglage de colonne actif : '+act);
   else if(act){ await t('[data-rail="20"]'); await t('[data-rail="4"]'); const top1=await pg.evaluate(()=>document.querySelector('#rail button').getBoundingClientRect().top); if(Math.abs(top1-top0-24)>1)fail(name,'colonne : '+top0+' → '+top1);
     if(!/ réglé/.test(await pg.locator('#report').inputValue()))fail(name,'colonne absente du rapport'); for(let i=0;i<6;i++)await t('[data-rail="-4"]'); const top2=await pg.evaluate(()=>document.querySelector('#rail button').getBoundingClientRect().top); if(Math.abs(top2-top0)>1)fail(name,'colonne, retour : '+top2); }
  }
  await pg.locator('#field').fill('sel 5 g'); if(await pg.locator('#field').inputValue()!=='sel 5 g')fail(name,'saisie');
  const n=await pg.locator('[data-chk]').count();
  for(let i=0;i<n;i+=2)await t(`[data-chk] >> nth=${i+(i%4?1:0)}`);
  const pressed=await pg.locator('[data-chk][aria-pressed=true]').count(); if(pressed!==n/2)fail(name,'constats cochés '+pressed+'/'+(n/2));
  await t('[data-chk][aria-pressed=true] >> nth=0'); if(await pg.locator('[data-chk][aria-pressed=true]').count()!==n/2-1)fail(name,'décocher un constat');
  if(rail){await t('#r-copy');}else{await t('#b-copy');}
  await pg.waitForTimeout(300); let clip=await pg.evaluate(()=>navigator.clipboard.readText());
  if(!/POSITIONS/.test(clip)||!/TAILLE RÉELLE\n327 pt/.test(clip))fail(name,'copie : '+clip.slice(0,80));
  if(!/Mesures copiées/.test(await txt('toast')))fail(name,'message de copie');
  const tg=await pg.evaluate(()=>{const r=document.getElementById('toast').getBoundingClientRect(); const hit=[...document.querySelectorAll('#rail button,.bar-b button')].filter(e=>e.offsetParent).some(e=>{const q=e.getBoundingClientRect();return !(q.right<r.left||q.left>r.right||q.bottom<r.top||q.top>r.bottom)});
    return {hit,fold:innerWidth>800&&innerWidth>innerHeight&&r.left<innerWidth/2+24&&r.right>innerWidth/2-24,out:r.left<0||r.right>innerWidth}});
  if(tg.hit||tg.fold||tg.out)fail(name,'message mal placé '+JSON.stringify(tg));
  await pg.screenshot({path:`${OUT}/${name}-toast.png`});
  await t('#b-copy2'); 
  await pg.waitForTimeout(2800); await t('#b-cadre');
  const cg=await pg.evaluate(()=>{const c=document.getElementById('cadre'),r=c.getBoundingClientRect(),q=c.querySelector('p').getBoundingClientRect();return {hid:c.hidden,full:r.width===innerWidth&&r.height===innerHeight,txt:c.querySelector('p').textContent,fold:innerWidth>800&&innerWidth>innerHeight&&q.left<innerWidth/2+24&&q.right>innerWidth/2-24,out:q.left<0||q.right>innerWidth}});
  if(cg.hid||!cg.full||!new RegExp(w+' × '+h+' points').test(cg.txt)||cg.fold||cg.out)fail(name,'cadre : '+JSON.stringify(cg));
  await pg.screenshot({path:`${OUT}/${name}-cadre.png`});
  await pg.locator('#cadre').click({position:{x:30,y:h-60}}); if(!await pg.locator('#cadre').isHidden())fail(name,'cadre encore ouvert');
  if(!/JOURNAL/.test(await pg.locator('#report').inputValue())||!/hauteurs vh/.test(await pg.locator('#report').inputValue()))fail(name,'rapport sans journal');
  if(open){ // pli
    await t('#b-fold'); if(await pg.locator('#mire').isHidden())fail(name,'mire fermée');
    await t('[data-fold="w2"]'); await t('[data-fold="w2"]'); await t('[data-fold="w-2"]'); await t('[data-fold="o1"]'); await t('[data-fold="o1"]'); await t('[data-fold="o-1"]');
    await pg.waitForTimeout(2800);
    const mg=await pg.evaluate(()=>{const b=document.getElementById('band').getBoundingClientRect(),c=document.getElementById('mctl').getBoundingClientRect();return {b:[b.left,b.top,b.width,b.height],c:[c.left,c.top,c.right,c.bottom],val:document.getElementById('mval').textContent,
      over:!(c.right<b.left||c.left>b.right||c.bottom<b.top||c.top>b.bottom)||(()=>{const x=document.querySelector('#mire .cross').getBoundingClientRect();return !(c.right<x.left||c.left>x.right||c.bottom<x.top||c.top>x.bottom)})(),small:[...document.querySelectorAll('#mctl button')].filter(x=>x.getBoundingClientRect().height<44).length}});
    if(!new RegExp('Largeur 26 points · décalage '+(g+1)+' points').test(mg.val))fail(name,'mire valeurs : '+mg.val);
    if(mg.over)fail(name,'le panneau de la mire recouvre la bande'); if(mg.small)fail(name,'boutons de mire trop petits');
    const exp=pid==='op'?[w/2+1-13,0,26,h]:[0,h/2+g+1-13,w,26]; if(mg.b.some((x,i)=>Math.abs(x-exp[i])>1))fail(name,'bande '+mg.b+' attendu '+exp);
    await pg.screenshot({path:`${OUT}/${name}-mire.png`});
    await t('#m-done'); if(!await pg.locator('#mire').isHidden())fail(name,'mire encore ouverte');
    const fr=await txt('foldres'); if(!new RegExp((pid==='op'?'Paysage':'Portrait')+' : largeur 26 pt, décalage '+(g+1)+' pt').test(fr))fail(name,'résultat pli : '+fr);
    if(!/modifiée à la main · validée/.test(await pg.locator('#report').inputValue()))fail(name,'pli non validé dans le rapport');
  } else if(!await pg.locator('#b-fold').isDisabled())fail(name,'réglage du pli actif téléphone fermé');
  if(rail){await t('#r-top'); await pg.waitForTimeout(1500); if(await pg.evaluate(()=>document.getElementById('top').scrollTop)>2)fail(name,'haut de page');}
  await pg.evaluate(()=>{const a=document.getElementById('top'); a.scrollTop=a.scrollHeight; if(scrollY!==0||document.documentElement.scrollHeight>innerHeight)throw new Error('la page défile encore')}); await pg.waitForTimeout(200); await pg.screenshot({path:`${OUT}/${name}-2.png`});
  // Affichage normal
  await t('#b-normal'); await pg.waitForTimeout(1500);
  const nm=await pg.evaluate(()=>({n:__duo.normal,rail:getComputedStyle(document.getElementById('rail')).display,bar:getComputedStyle(document.getElementById('bar')).display,cls:document.documentElement.className,sw:document.documentElement.scrollWidth,iw:innerWidth,lab:document.getElementById('b-normal').textContent}));
  if(!nm.n||nm.rail!=='none'||nm.bar==='none'||/duowide/.test(nm.cls)||nm.sw>nm.iw||!/activé$/.test(nm.lab))fail(name,'affichage normal : '+JSON.stringify(nm));
  await pg.screenshot({path:`${OUT}/${name}-normal.png`});
  await t('#b-normal'); await pg.waitForTimeout(1500);
  if(await pg.evaluate(()=>__duo.normal))fail(name,'retour de l’affichage normal');
  // Effacer (deux appuis)
  const cl=rail?'#r-clear':'#b-clear'; await t(cl); if(!/confirmer/.test(await txt('toast')))fail(name,'confirmation d’effacement');
  if(await pg.locator('[data-chk][aria-pressed=true]').count()===0)fail(name,'effacé dès le premier appui');
  await t(cl); await pg.waitForTimeout(200);
  if(await pg.locator('[data-chk][aria-pressed=true]').count()!==0||!/pas encore réglée/.test(await txt('calv')))fail(name,'effacement incomplet');
  if(errs.length)fail(name,'erreurs : '+errs.join(' ; '));
  await ctx.close(); srv.close();
 }
 // Continuité : fermé → ouvert → tourné, mêmes données
 const ctx=await b.newContext({viewport:{width:461,height:678},screen:{width:461,height:678},userAgent:UA,hasTouch:true});
 const pg=await ctx.newPage(); await pg.goto('file://'+ROOT+'/outils/mesure.html'); await pg.waitForTimeout(1500);
 await pg.locator('[data-chk="zoom"][data-v="oui"]').click();
 for(const [w,h] of [[951,587],[669,869],[678,461],[461,678]]){await pg.setViewportSize({width:w,height:h}); await pg.waitForTimeout(3200);}
 const fin=await pg.evaluate(()=>({done:[...document.querySelectorAll('#pos li.done')].length,chk:document.querySelectorAll('[data-chk][aria-pressed=true]').length,duo:__duo.mode,cls:document.documentElement.className,sw:document.documentElement.scrollWidth,iw:innerWidth}));
 console.log('continuité',JSON.stringify(fin)); if(fin.done<3||fin.chk!==1||fin.sw>fin.iw)fail('continuité',JSON.stringify(fin));
 await b.close(); console.log(bad?bad+' ÉCHEC(S)':'TOUT EST BON'); process.exit(bad?1:0);
})();
