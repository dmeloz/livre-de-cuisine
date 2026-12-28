const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--no-proxy-server']});let bad=0;
for(const [w,h] of [[461,678],[678,461],[951,669],[669,869]]){const pg=await b.newPage({viewport:{width:w,height:h},hasTouch:true});const er=[];pg.on('pageerror',e=>er.push(String(e)));
await pg.goto('file:///home/user/livre-de-cuisine/outils/essais.html');await pg.waitForTimeout(300);
await pg.click('#perm');await pg.click('[data-pose=plat]');
await pg.locator('#book').scrollIntoViewIfNeeded();const bx=await pg.locator('#book').boundingBox();await pg.mouse.move(bx.x+bx.width-20,bx.y+80);await pg.mouse.down();for(let i=0;i<25;i++){await pg.mouse.move(bx.x+bx.width-20-i*10,bx.y+80);await pg.waitForTimeout(16)}await pg.mouse.up();
await pg.locator('#edge').scrollIntoViewIfNeeded();const ex=await pg.locator('#edge').boundingBox();await pg.mouse.move(ex.x+3,ex.y+40);await pg.mouse.down();await pg.mouse.move(ex.x+200,ex.y+40);await pg.mouse.up();
for(let i=0;i<3;i++)await pg.click('#corner');await pg.click('#strip [data-s="1"]');
await pg.click('#kb');await pg.click('#kbn');for(const q of await pg.locator('.q .y').all())await q.click();
const r=await pg.locator('#rep').innerText();const ov=await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
const ok=/en (portrait|paysage) : (avant|capteur)/.test(r)&&/images par seconde \d+/.test(r)&&/Coin 3 touches/.test(r)&&/0 \/ 1 \/ 0/.test(r)&&/fluide : oui/.test(r)&&!/non noté\n6/.test(r)&&!ov&&!er.length;
if(!ok){bad++;console.log('ÉCHEC',w,h,er,ov,'\n'+r)}
await pg.screenshot({path:process.argv[2]+'/essais-'+w+'.png'});await pg.close()}
await b.close();console.log(bad?bad+' échecs':'Essais : tout est bon')})();
