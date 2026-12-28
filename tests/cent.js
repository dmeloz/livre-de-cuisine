// Cent utilisateurs simulés, chacun avec sa façon de se servir de l'app. Chaque geste est suivi de contrôles.
// Usage : node tests/cent.js [nombre d'utilisateurs] [gestes par utilisateur] [première graine]
// Un défaut se rejoue avec sa graine : node tests/cent.js 1 60 <graine>
const {chromium}=require('playwright');
const N=+process.argv[2]||100, STEPS=+process.argv[3]||45, SEED0=+process.argv[4]||1, PAR=+process.argv[5]||6;
const POS=[['fermé portrait',461,678],['fermé paysage',678,461],['ouvert paysage',951,669],['ouvert portrait',669,869]];
const PROFILS=['cuisine en suivant les étapes','saisit et corrige des recettes','cherche et feuillette','change de position sans arrêt','touche à tout très vite','recalcule les quantités','fouille les outils et les réglages'];
const MOTS=['farine','œuf','crème brûlée','PÂTE','  ','xyz introuvable','<b>gras</b>','"guillemets"',"l'huile",'🍞','a','sel poivre beurre farine eau levure sucre','%','é','veau  '];
const NOMBRES=['0','-3','1','2,5','7','12','250','99999','abc','','1e3','0,0001','３'];
const LIGNES_ING=['150 g farine','0,5 l lait','2 œufs','# Garniture','sel','1 c. à s. de sucre','3 pièces citron','# ','g','100','1/2 l eau','250g beurre','1,5kg veau','Poivre (au moulin)','<i>x</i>','12 gousses d\u2019ail','0 g rien','2 kg veau [brut]','500 g farine *','[brut]','*','1 kg sucre [brut] *'];
const LIGNES_ETAPE=['Mélanger','Cuire : à feu doux [15 min]','Repos [30 min x3]','Trop : de : deux-points','[5 min]','Servir [avant 10]','Veille [quand Veille]','   ',' : sans titre','Une très longue étape '+'qui continue '.repeat(18),'<script>alert(1)</script>','Cuire [1 h 30] [prêt : doré] [attention : pas d\u2019ébullition]','[prêt : seul]','Verser {250 g} de lait et {2} œufs [avant 3 h 45]','{} {abc} {0 g}','[attention : ]','Repos [0 min]'];
function rng(seed){let a=seed>>>0; return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const CHECK=()=>{const o=[], de=document.documentElement, v=document.getElementById('view'), rail=document.getElementById('rail'), nav=document.getElementById('nav');
 const vis=e=>{const r=e.getBoundingClientRect(); return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
 if(de.scrollWidth>innerWidth+1)o.push('la page déborde en largeur');
 if(!v||!v.innerText.trim())o.push('écran vide');
 const txt=[v,rail,nav,document.getElementById('toast'),document.getElementById('alarm')].map(e=>e&&vis(e)?e.innerText:'').join(' ');
 const m=txt.match(/\bundefined\b|\bNaN\b|\[object |\bnull\b|Infinity/); if(m)o.push('texte anormal à l\u2019écran : « '+m[0]+' » dans « '+txt.slice(Math.max(0,m.index-40),m.index+30).replace(/\s+/g,' ')+' »');
 const bs=[...rail.querySelectorAll('button')].filter(vis); if(!bs.length)o.push('barre d\u2019outils vide'); if(bs.length>5)o.push('plus de cinq boutons dans la barre');
 bs.forEach(b=>{const r=b.getBoundingClientRect(); if(r.height<43.5||r.width<43.5)o.push('bouton de la barre trop petit : '+b.getAttribute('aria-label')); if(r.right>innerWidth+1||r.bottom>innerHeight+1||r.left<-1||r.top<-1)o.push('bouton de la barre hors de l\u2019écran : '+b.getAttribute('aria-label'))});
 [...v.querySelectorAll('button,input,select,textarea,a')].filter(vis).forEach(e=>{const r=e.getBoundingClientRect(); if(r.height<43.5&&r.bottom>0&&r.top<innerHeight)o.push('cible trop basse ('+Math.round(r.height)+') : '+((e.innerText||e.getAttribute('aria-label')||e.id||e.className)+'').trim().slice(0,30))});
 const app=document.querySelector('.app'); if(app.scrollTop||app.scrollLeft||v.scrollTop||v.scrollLeft||document.scrollingElement.scrollTop||scrollY||scrollX)o.push('la page entière a glissé de sa place');
 [...v.querySelectorAll('.pane')].forEach(p=>{const tf=getComputedStyle(p).transform; if(tf&&tf!=='none'&&tf!=='matrix(1, 0, 0, 1, 0, 0)')o.push('une feuille est restée de travers')});
 if(!nav.hidden&&document.getElementById('navbg').hidden)o.push('sommaire ouvert sans son fond');
 [...v.querySelectorAll('.pane')].forEach(p=>{const r=p.getBoundingClientRect(); if(r.right>innerWidth+1)o.push('volet hors de l\u2019écran'); if(r.height<60&&vis(p))o.push('volet écrasé ('+Math.round(r.height)+' de haut)')});
 // les boutons de la barre ne recouvrent pas le contenu
 if(!de.classList.contains('normal'))bs.forEach(b=>{const r=b.getBoundingClientRect(); [...v.querySelectorAll('button,input,b,h1,td')].filter(vis).forEach(e=>{const q=e.getBoundingClientRect(); if(Math.min(q.right,r.right)-Math.max(q.left,r.left)>4&&Math.min(q.bottom,r.bottom)-Math.max(q.top,r.top)>4&&q.top<innerHeight&&q.bottom>0){const top=document.elementFromPoint((Math.max(q.left,r.left)+Math.min(q.right,r.right))/2,(Math.max(q.top,r.top)+Math.min(q.bottom,r.bottom))/2); const pn=e.closest('.pane'), pr=pn&&pn.getBoundingClientRect(), cx=(Math.max(q.left,r.left)+Math.min(q.right,r.right))/2, cy=(Math.max(q.top,r.top)+Math.min(q.bottom,r.bottom))/2; /* un élément qui a défilé hors de son volet n'est pas affiché : la barre ne le recouvre pas */ if(pr&&(cy<pr.top||cy>pr.bottom||cx<pr.left||cx>pr.right))return; if(top&&(top===e||e.contains(top)||top.closest('#rail')))o.push('la barre recouvre : '+(e.innerText||e.id||e.className).trim().slice(0,30))}})});
 let S=null,R=null; try{S=JSON.parse(localStorage.getItem('ldc-app-v1')); R=JSON.parse(localStorage.getItem('ldc-recettes-v1'))}catch(e){o.push('données illisibles')}
 if(S){ if(!['home','rec','tech','edit'].includes(S.scr))o.push('écran inconnu : '+S.scr); if(R){ if(!Array.isArray(R)||!R.length)o.push('carnet vide'); else{ R.forEach(r=>{ if(!r.id||typeof r.name!=='string'||!r.name.trim()||!Array.isArray(r.groups)||!Array.isArray(r.steps)||!(r.base>0)||!(r.cat>=0&&r.cat<=5))o.push('recette mal formée : '+JSON.stringify(r).slice(0,80))}); const ids=R.map(r=>r.id); if(new Set(ids).size!==ids.length)o.push('deux recettes avec le même identifiant'); if(S.scr==='rec'&&!ids.includes(S.rid))o.push('fiche ouverte sur une recette disparue'); } } }
 return {o:[...new Set(o)],scr:S&&S.scr,n:R?R.length:-1}};
(async()=>{const b=await chromium.launch({args:['--no-proxy-server']});
 // Un vrai petit serveur, comme en ligne : ouvrir le fichier directement fait parfois perdre les données au rechargement dans le navigateur de test.
 const http=require('http'), fs=require('fs'), path=require('path'); const srv=http.createServer((q,r)=>{let f=q.url.split('?')[0]; if(f==='/')f='/index.html'; const p=path.join(process.cwd(),f); if(!fs.existsSync(p)){r.writeHead(404); return r.end()} r.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.js')?'text/javascript':f.endsWith('.png')?'image/png':'application/json'}); r.end(fs.readFileSync(p))}); await new Promise(ok=>srv.listen(0,'127.0.0.1',ok)); const BASE='http://127.0.0.1:'+srv.address().port+'/'; const found=new Map(); let done=0;
 const note=(type,seed,pos,profil,trail)=>{const k=type.replace(/\d+/g,'#').slice(0,90); if(!found.has(k))found.set(k,{n:0,ex:type,seed,pos,profil,trail:trail.slice(-6)}); found.get(k).n++};
 async function user(seed){const r=rng(seed*7919+13), pick=a=>a[Math.floor(r()*a.length)], profil=PROFILS[seed%PROFILS.length]; let pos=POS[Math.floor(r()*POS.length)]; const trail=[];
  const ctx=await b.newContext({viewport:{width:pos[1],height:pos[2]},hasTouch:true,acceptDownloads:true}); const pg=await ctx.newPage(); const errs=[];
  pg.on('pageerror',e=>errs.push(String(e).split('\n')[0])); pg.on('console',m=>{if(m.type()==='error')errs.push('console : '+m.text().slice(0,120))});
  const q=r()<.15?'?normal=1':''; await pg.goto(BASE+q); await pg.waitForTimeout(250);
  const w={clic:5,retour:1,glisse:1,tape:1,position:.4,recharge:.25,menu:.6};
  if(profil.startsWith('cuisine'))Object.assign(w,{clic:7,glisse:2}); if(profil.startsWith('saisit'))Object.assign(w,{tape:5}); if(profil.startsWith('cherche'))Object.assign(w,{tape:2,menu:2,glisse:2});
  if(profil.startsWith('change'))Object.assign(w,{position:3,recharge:1}); if(profil.startsWith('touche'))Object.assign(w,{clic:10}); if(profil.startsWith('recalcule'))Object.assign(w,{tape:3}); if(profil.startsWith('fouille'))Object.assign(w,{menu:3});
  const keys=Object.keys(w), tot=keys.reduce((s,k)=>s+w[k],0);
  for(let i=0;i<STEPS;i++){ let x=r()*tot, act=keys[0]; for(const k of keys){ if((x-=w[k])<=0){act=k;break} } let what=act;
   try{
    if(act==='clic'){ const els=await pg.$$('#view button:not([disabled]), #view a.row, #view label.btn, #nav:not([hidden]) button, #rail button:not([disabled]), #alarm:not([hidden]) button, #navbg:not([hidden])'); const vis=[]; for(const e of els){ if(await e.isVisible())vis.push(e) }
     if(vis.length){const e=pick(vis); what='touche « '+((await e.evaluate(n=>(n.getAttribute('aria-label')||n.innerText||n.id||n.className||'').trim().replace(/\s+/g,' ').slice(0,28))))+' »'; const href=await e.getAttribute('href'); if(href){what+=' (lien non suivi)'} else if(await e.evaluate(n=>n.tagName==='LABEL')){what+=' (choix de fichier non suivi)'} else await e.click({timeout:1500,force:r()<.1}).catch(()=>{}) } }
    else if(act==='retour'){ what='retour'; await pg.click('#r-prev',{timeout:800}).catch(()=>{}) }
    else if(act==='menu'){ what='sommaire'; await pg.click('#r-menu',{timeout:800}).catch(()=>{}); await pg.waitForTimeout(120); const cs=await pg.$$('#nav:not([hidden]) button'); if(cs.length&&r()<.8){const c=pick(cs); what+=' → '+(await c.innerText()).replace(/\s+/g,' ').slice(0,24); await c.click({timeout:1500}).catch(()=>{})} }
    else if(act==='glisse'){ const vb=await pg.locator('#view').boundingBox(); if(vb){const y=vb.y+40+r()*(vb.height-80), d=(r()<.5?-1:1)*(40+r()*220), x0=vb.x+vb.width/2-d/2; what='glisse de '+Math.round(d); await pg.mouse.move(x0,y); await pg.mouse.down(); for(let k=1;k<=6;k++)await pg.mouse.move(x0+d*k/6,y+(r()-.5)*10); if(r()<.85)await pg.mouse.up(); else {await pg.mouse.move(x0,y+200); await pg.mouse.up(); what+=' puis part en travers'} } }
    else if(act==='tape'){ const els=await pg.$$('#view input:not([type=file]), #view textarea, #view select'); const vis=[]; for(const e of els){ if(await e.isVisible())vis.push(e) }
     if(vis.length){const e=pick(vis), info=await e.evaluate(n=>({tag:n.tagName,type:n.type,id:n.id,ed:n.dataset.ed||'',yin:n.dataset.yin!=null}));
      if(info.tag==='SELECT'){const opts=await e.$$eval('option',o=>o.map(x=>x.value)); const v=pick(opts); what='choisit « '+v+' »'; await e.selectOption(v).catch(()=>{}) }
      else if(info.type==='time'){const v=pick(['00:00','23:59','12:30','07:05']); what='heure du repas '+v; await e.fill(v).catch(()=>{}); await e.evaluate(n=>n.blur()).catch(()=>{}) }
      else{ let v; if(info.yin||info.type==='number'||info.id==='cv'||info.ed==='base')v=pick(NOMBRES); else if(info.ed==='ing')v=Array.from({length:1+Math.floor(r()*7)},()=>pick(LIGNES_ING)).join('\n'); else if(info.ed==='steps')v=Array.from({length:Math.floor(r()*6)},()=>pick(LIGNES_ETAPE)).join('\n'); else v=pick(MOTS);
       what='tape « '+v.replace(/\n/g,' ⏎ ').slice(0,40)+' » dans '+(info.id||info.ed||(info.yin?'rendement':info.tag)); await e.fill(v,{timeout:1500}).catch(async()=>{ await e.evaluate((n,v)=>{n.value=v; n.dispatchEvent(new Event('input',{bubbles:true})); n.dispatchEvent(new Event('change',{bubbles:true}))},v).catch(()=>{}) }); if(r()<.6)await pg.keyboard.press('Enter').catch(()=>{}); else await e.evaluate(n=>n.blur()).catch(()=>{}) } } }
    else if(act==='position'){ let np=pick(POS); pos=np; what='passe en '+np[0]; await pg.setViewportSize({width:np[1],height:np[2]}); await pg.waitForTimeout(350) }
    else if(act==='recharge'){ const before=await pg.evaluate(CHECK); what='ferme et rouvre l\u2019app'; await pg.reload(); await pg.waitForTimeout(300); const after=await pg.evaluate(CHECK); if(after.scr==null&&process.env.DEBUG)console.log('DEBUG',pg.url(),await pg.evaluate(()=>JSON.stringify(Object.keys(localStorage))+' '+document.title)); if(before.n!==after.n)note('recettes perdues en rouvrant l\u2019app ('+before.n+' puis '+after.n+')',seed,pos[0],profil,trail.concat(what)); if(before.scr!==after.scr&&before.scr!=='edit')note('l\u2019app ne rouvre pas sur le même écran ('+before.scr+' puis '+after.scr+')',seed,pos[0],profil,trail.concat(what)) }
   }catch(e){ errs.push('geste impossible : '+String(e).split('\n')[0].slice(0,100)) }
   trail.push(what); await pg.waitForTimeout(r()<.2?700:90); await pg.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.effect&&a.effect.getComputedTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{})))).catch(()=>{}); await pg.waitForTimeout(260);
   let c; try{c=await pg.evaluate(CHECK)}catch(e){errs.push('page cassée : '+String(e).split('\n')[0].slice(0,100)); c={o:[]}}
   for(const m of c.o)note(m,seed,pos[0],profil,trail); while(errs.length)note('erreur : '+errs.shift(),seed,pos[0],profil,trail);
  }
  // on doit toujours pouvoir revenir à l'accueil
  await pg.evaluate(()=>{const n=document.getElementById('alarm'); if(n&&!n.hidden)document.getElementById('alarmok').click(); const b=document.getElementById('navbg'); if(b&&!b.hidden)b.click()});
  for(let k=0;k<14;k++){ if((await pg.evaluate(()=>{const s=JSON.parse(localStorage.getItem('ldc-app-v1'))||{scr:'home',p:0}; return s.scr+'/'+s.p}))==='home/0')break; await pg.click('#r-prev',{timeout:800}).catch(()=>{}); await pg.waitForTimeout(120); if(k===13)note('impossible de revenir à l\u2019accueil par le bouton retour',seed,pos[0],profil,trail) }
  await ctx.close(); done++; if(done%10===0)console.log(done+' utilisateurs passés, '+found.size+' sortes de défauts');
 }
 const seeds=Array.from({length:N},(_,i)=>SEED0+i); await Promise.all(Array.from({length:PAR},async()=>{ while(seeds.length){const sd=seeds.shift(); try{await user(sd)}catch(e){note('l\u2019outil de test a calé : '+String(e).split('\n')[0].slice(0,110),sd,'','',[]); done++} } }));
 await b.close(); srv.close();
 const L=[...found.values()].sort((a,c)=>c.n-a.n);
 console.log('\n'+N+' utilisateurs, '+STEPS+' gestes chacun, soit '+N*STEPS+' gestes.'); if(!L.length){console.log('Aucun défaut trouvé.'); return}
 console.log(L.length+' sortes de défauts :\n'); for(const f of L)console.log('× '+f.n+'  '+f.ex+'\n     utilisateur '+f.seed+' ('+f.profil+', '+f.pos+')\n     derniers gestes : '+f.trail.join(' → ')+'\n');
})();
