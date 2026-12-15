const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'../dist');
const types={'.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.js':'text/javascript','.css':'text/css','.mp4':'video/mp4'};
const server=http.createServer((req,res)=>{
  const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const file=path.resolve(root,'.'+(name==='/'?'/index.html':name));
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return;}
  res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const browser=await chromium.launch({headless:true});
  const url='http://127.0.0.1:'+server.address().port;
  try{
    for(const [width,height] of [[1440,900],[1366,768],[1366,607],[1024,900],[768,844],[390,844],[320,844]]){
      const id=width===1366&&height===607?"1366-607":String(width);
      const page=await browser.newPage({viewport:{width,height}});
      const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await page.goto(url,{waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>document.documentElement.classList.contains('journey-ready'));
      await page.waitForFunction(()=>document.querySelector('.journey-layer').dataset.frame==='0');
      await page.waitForTimeout(850);
      assert.equal(await page.locator('.d-headline').count(),1);
      assert.equal(await page.locator('#hero-nav a[aria-current="page"]').getAttribute('href'),'#inicio');
      assert.equal(await page.locator('.d-hero .showcase').count(),0);
      assert.equal(await page.locator('.d-catalog').getAttribute('href'),'#produtos');
      assert.ok((await page.locator('.d-cta').getAttribute('href')).startsWith('https://wa.me/'));
      if(width<=900){await page.locator('.hero-menu-toggle').click();assert.equal(await page.locator('#hero-nav').isVisible(),true);await page.keyboard.press('Escape');assert.equal(await page.locator('#hero-nav').isVisible(),false);}
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'Horizontal overflow at '+width);
      const bounds=await page.locator('.d-hero').boundingBox();if(width>=1200)assert.ok(bounds.height<=await page.evaluate(()=>innerHeight+2),'Hero exceeds first screen: '+bounds.height);
      const geometry=await page.evaluate(()=>{const r=JSON.parse(document.querySelector('.journey-layer').dataset.drawRect),b=document.querySelector('.d-scene').getBoundingClientRect();return {r,sceneHeight:b.height,sceneCenter:b.top+b.height/2};});
      assert.ok(Math.abs(geometry.r.y+geometry.r.height*.32-geometry.sceneCenter)<3,'Initial subject optical center');
      assert.ok(geometry.r.height>=geometry.sceneHeight*1.25,'Initial subject too small: '+JSON.stringify(geometry));
      const light=page.locator('.d-ambient i').first();
      const before=await light.evaluate(el=>getComputedStyle(el).transform);
      await page.waitForTimeout(1000);
      assert.notEqual(await light.evaluate(el=>getComputedStyle(el).transform),before,'Ambient is static');
      await page.locator('.d-pause').evaluate(x=>x.click());
      assert.equal(await light.evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
      await page.waitForTimeout(70);
      const paused=await light.evaluate(el=>getComputedStyle(el).transform);
      await page.waitForTimeout(150);
      assert.equal(await light.evaluate(el=>getComputedStyle(el).transform),paused,'Pause must stop motion');
      await page.evaluate(()=>document.activeElement?.blur());
      console.log('GEOMETRY '+id+' '+JSON.stringify(geometry));
      await page.screenshot({path:'hero-'+id+'.png'});
      if([1440,1366,390,320].includes(width)){const shot=await page.screenshot({type:'jpeg',quality:56});const b64=shot.toString('base64');for(let p=0;p<b64.length;p+=6000)console.log('HERO_CAPTURE '+id+' '+(p/6000)+' '+b64.slice(p,p+6000));}
      assert.equal(await page.locator('.d-hero').getAttribute('data-ambient-paused'),'true');
      await page.evaluate(()=>window.scrollTo({top:(document.querySelector('main').getBoundingClientRect().bottom+scrollY-innerHeight)*.55,behavior:'instant'}));
      await page.waitForFunction(()=>Number(document.querySelector('.journey-layer').dataset.frame)>100,{},{timeout:15000});
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      await page.waitForFunction(()=>document.querySelector('.journey-layer').dataset.frame==='0',{},{timeout:15000});
      assert.equal(await page.locator('#hero-nav a[aria-current="page"]').getAttribute('href'),'#inicio');
      assert.deepEqual(errors,[]);
      console.log('PASS '+width+'×'+height+': headline, CTA targets, menu, ambient pause, forward/reverse scroll and no overflow/errors');
      await page.close();
    }
    const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
    await page.goto(url,{waitUntil:'domcontentloaded'});
    assert.equal(await page.locator('.journey-layer').isVisible(),false);
    await page.waitForFunction(()=>{const img=document.querySelector('.d-scene img');return img.complete&&img.naturalWidth>0;});
    assert.equal(await page.locator('.d-scene img').isVisible(),true);
    assert.equal(await page.locator('.d-ambient i').first().evaluate(el=>getComputedStyle(el).animationName),'none');
    await page.close();
    console.log('PASS reduced motion');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());
