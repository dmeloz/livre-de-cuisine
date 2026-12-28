// Règles de base : aucun texte ne sort de sa case, ne se chevauche, ni n'est coupé. Usage : node tests/texte.js
const {chromium}=require('playwright');
const CASES=[['fp',461,678,''],['fl',678,461,''],['fl-etape',678,461,'fl=etape'],['op',951,669,''],['ov',669,869,''],['ov-pose',669,869,'ov=pose']];
const SCREENS=['scr=home','scr=home&p=1','scr=rec','scr=rec&p=1','scr=rec&p=3','scr=rec&rid=blanquette','scr=rec&rid=poulet&p=1','scr=tech&tid=saisons','scr=tech&tid=cuissons','scr=tech&tid=decoupes','scr=tech&tid=decoupes&p=1'];
(async()=>{const b=await chromium.launch({args:['--no-proxy-server']}); let bad=0;
for(const [name,w,h,q] of CASES)for(const sc of SCREENS)for(const y of [2,8]){
 const pg=await b.newPage({viewport:{width:w,height:h}});
 await pg.goto('file://'+process.cwd()+'/proto/index.html?'+sc+'&'+q); await pg.evaluate(y=>{const s=JSON.parse(localStorage.getItem('ldc-proto-v4')||'{}'); s.y={focaccia:y,blanquette:24,poulet:30}; localStorage.setItem('ldc-proto-v4',JSON.stringify(s))},y); await pg.reload(); await pg.waitForTimeout(700);
 const out=await pg.evaluate(()=>{const R=[], vis=e=>{const r=e.getBoundingClientRect(); return r.width>0&&r.height>0};
  const txt=e=>(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,40);
  // 1. un texte ne dépasse pas la case qui le contient
  document.querySelectorAll('#view button,#view .card,#view .st,#view li,#view td,#view .info,#view .read,#view .big .l,#view .big .r,#view .stepper b,#view .chipx,#view .folio,#view .h1,#view .rep,#rail button').forEach(e=>{ if(!vis(e))return;
   if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflowX!=='auto')R.push('déborde en largeur : '+txt(e));
   const r=e.getBoundingClientRect(); [...e.querySelectorAll('*')].forEach(c=>{ if(!vis(c)||c.classList.contains('lb'))return; const q=c.getBoundingClientRect(); if(q.right>r.right+1.5||q.left<r.left-1.5)R.push('sort de sa case : '+txt(c)+' dans '+txt(e)); }); });
  // 2. deux textes voisins ne se chevauchent pas
  document.querySelectorAll('#view .st,#view li,#view .row,#view .tile,#view .signet,#view .meal,#view .tz,#view .stepper,#view tr,#view .cal').forEach(e=>{ if(!vis(e))return; const ks=[...e.children].filter(vis).map(c=>({c,r:c.getBoundingClientRect()}));
   for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){const a=ks[i].r,b=ks[j].r; const ox=Math.min(a.right,b.right)-Math.max(a.left,b.left), oy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top); if(ox>2&&oy>2&&txt(ks[i].c)&&txt(ks[j].c))R.push('se chevauchent : '+txt(ks[i].c)+' / '+txt(ks[j].c));} });
  // 3. rien n'est coupé à droite de son volet ; un mot n'est pas cassé en deux
  document.querySelectorAll('#view .pane').forEach(p=>{const r=p.getBoundingClientRect(); p.querySelectorAll('b,span,p,small,time,h1,h2,td,button,input').forEach(c=>{ if(!vis(c))return; const q=c.getBoundingClientRect(); if(q.right>r.right+1.5&&!c.closest('.car'))R.push('coupé au bord du volet : '+txt(c)); }); });
  return [...new Set(R)]});
 if(out.length){bad+=out.length; console.log(name,sc,'×'+y,'\n  '+out.slice(0,8).join('\n  '));}
 await pg.close();}
await b.close(); console.log(bad?bad+' défauts de texte':'Texte : tout tient dans sa case');})();
