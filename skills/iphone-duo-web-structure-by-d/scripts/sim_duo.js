#!/usr/bin/env node
/* Simulation d'une page web sur l'iPhone Duo, dans les sept cas du skill iphone-duo-web-structure-by-d.
   Usage : node sim_duo.js <dossier du site> [page=index.html] [dossier des captures] [marge du pli en points=72]
   Chrome ne connaît pas env(safe-area-inset-*) : la page est servie avec les zones réservées écrites en dur.
   Il faut Playwright (require('playwright')). Sortie 1 s'il y a un échec. */
const {chromium}=require('playwright'); const fs=require('fs'), path=require('path'), http=require('http'), os=require('os');
const ROOT=path.resolve(process.argv[2]||'.'), PAGE=process.argv[3]||'index.html';
const OUT=path.resolve(process.argv[4]||fs.mkdtempSync(path.join(os.tmpdir(),'duo-'))), FOLD=+(process.argv[5]||72);
const UA='Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.3.1 Mobile/15E148 Safari/604.1';
// nom, largeur, hauteur, zones [haut,droite,bas,gauche], caméra [cx,cy,y0,y1] ou null. Relevé du 27 décembre 2026.
const CASES=[
 ['ferme-portrait',461,678,[0,84,34,0],[413.2,47.8,0,164]],
 ['ferme-paysage-gauche',678,461,[0,0,34,84],[47.8,47.8,0,82]],
 ['ferme-paysage-droite',678,461,[0,84,34,0],[630.2,413.2,379,461]],
 ['ouvert-paysage',951,669,[0,84,34,0],null],
 ['ouvert-paysage-bandeau',951,587,[0,84,34,0],null],
 ['ouvert-paysage-bandeau-sans-zone',951,587,[0,0,34,0],null],
 ['ouvert-portrait',669,869,[0,0,34,0],null]];
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.json':'application/json','.webmanifest':'application/manifest+json'};
let bad=0;
(async()=>{
 fs.mkdirSync(OUT,{recursive:true});
 const b=await chromium.launch({args:['--no-sandbox','--no-proxy-server']});
 for(const [name,w,h,sa,cam] of CASES){
  const srv=http.createServer((q,r)=>{
   let f=decodeURIComponent(q.url.split('?')[0]); if(f.endsWith('/'))f+='index.html';
   const p=path.join(ROOT,f); if(!p.startsWith(ROOT)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){r.writeHead(404);return r.end();}
   let body=fs.readFileSync(p); const ext=path.extname(p);
   if(ext==='.html'||ext==='.css'){let s=body.toString(); ['top','right','bottom','left'].forEach((k,i)=>{s=s.split('env(safe-area-inset-'+k+')').join(sa[i]+'px')}); body=s;}
   r.writeHead(200,{'content-type':TYPES[ext]||'application/octet-stream'}); r.end(body);
  });
  await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));
  const ctx=await b.newContext({viewport:{width:w,height:h},screen:{width:461,height:678},userAgent:UA,hasTouch:true});
  // Chrome ne connaît pas le bandeau du haut : on lui donne la taille de l'écran relevée sur le téléphone.
  const outer=w===951?[951,669]:w===669?[669,951]:[w,h];
  await ctx.addInitScript(o=>{Object.defineProperty(window,'outerWidth',{get:()=>o[0]});Object.defineProperty(window,'outerHeight',{get:()=>o[1]});},outer);
  const pg=await ctx.newPage(), errs=[];
  pg.on('pageerror',e=>errs.push(String(e))); pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await pg.goto('http://localhost:'+srv.address().port+'/'+PAGE); await pg.waitForTimeout(1800);
  const out=await pg.evaluate(({sa,fold,cam})=>{
   const o=[], iw=innerWidth, ih=innerHeight, de=document.documentElement;
   if(de.scrollWidth>iw)o.push('débordement horizontal : '+de.scrollWidth+' > '+iw);
   const vis=e=>{const r=e.getBoundingClientRect(), c=getComputedStyle(e); return r.width>0&&r.height>0&&c.visibility!=='hidden'&&c.display!=='none'&&+c.opacity>0};
   const lab=e=>(e.id?'#'+e.id+' ':'')+(e.getAttribute('aria-label')||e.textContent||e.tagName).trim().slice(0,32);
   const inRail=e=>e.closest('#rail,.rail');
   const els=[...document.querySelectorAll('button,a,input,select,textarea,label,h1,h2,h3,h4,p,li,img')].filter(vis);
   const closed=Math.min(iw,ih)<520, wide=iw>=800&&iw>ih;
   const railEl=document.querySelector('#rail,.rail'), railBox=railEl&&vis(railEl)?railEl.getBoundingClientRect():null;
   for(const e of els){ const r=e.getBoundingClientRect();
    if(r.left<-0.5||r.right>iw+0.5)o.push('hors écran : '+lab(e));
    if(closed&&!inRail(e)){ if(sa[1]&&r.right>iw-sa[1]+0.5)o.push('sous la colonne de l\u2019heure : '+lab(e)); if(sa[3]&&r.left<sa[3]-0.5)o.push('sous la colonne de l\u2019heure : '+lab(e)); }
    if(railBox&&!inRail(e)&&r.right>railBox.left+0.5&&r.left<railBox.right-0.5&&r.bottom>railBox.top&&r.top<railBox.bottom)o.push('sous la barre latérale : '+lab(e));
    if(wide&&!e.closest('[data-pli-ok]')&&r.left<iw/2+fold/2-0.5&&r.right>iw/2-fold/2+0.5)o.push('dans la marge du pli : '+lab(e));
    if(e.tagName==='BUTTON'&&(r.width<44||r.height<44))o.push('bouton trop petit '+Math.round(r.width)+'×'+Math.round(r.height)+' : '+lab(e));
   }
   const rb=[...document.querySelectorAll('#rail button')].filter(vis);
   if(cam&&rb.length){ for(const e of rb){ const i=(e.querySelector('.ic')||e).getBoundingClientRect(), q=e.getBoundingClientRect();
     if(Math.abs((i.left+i.right)/2-cam[0])>1)o.push('bouton pas aligné sous la caméra ('+((i.left+i.right)/2-cam[0]).toFixed(1)+' pt) : '+lab(e));
     if(q.bottom>cam[2]&&q.top<cam[3])o.push('bouton dans la zone de la caméra : '+lab(e)); }
     const d=document.createElement('div'); d.style.cssText='position:fixed;z-index:99999;pointer-events:none;left:'+(cam[0]-18.5)+'px;top:'+(cam[1]-18.5)+'px;width:37px;height:37px;border-radius:50%;background:#000;outline:2px solid red'; document.body.appendChild(d); }
   return [...new Set(o)];
  },{sa,fold:FOLD,cam});
  errs.forEach(e=>out.push('erreur : '+e));
  await pg.screenshot({path:path.join(OUT,name+'.png')});
  console.log((out.length?'ÉCHEC ':'OK    ')+name+' '+w+'×'+h+' zones '+sa.join('/')); out.slice(0,12).forEach(m=>console.log('   '+m)); if(out.length>12)console.log('   … et '+(out.length-12)+' autres');
  bad+=out.length?1:0; await ctx.close(); srv.close();
 }
 await b.close(); console.log((bad?bad+' cas en échec':'Tout est bon')+'. Captures : '+OUT); process.exit(bad?1:0);
})();
