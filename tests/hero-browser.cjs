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
    for(const width of [1440,1366,1024,768,390]){
      const page=await browser.newPage({viewport:{width,height:width===1366?607:width<900?844:900}});
      const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await page.goto(url,{waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>document.documentElement.classList.contains('journey-ready'));
      const snapshot=()=>page.evaluate(()=>[...document.querySelectorAll('.hero .showcase > .product')].map(x=>({role:x.className,src:x.querySelector('img').getAttribute('src'),flavor:x.querySelector('.flavor').textContent})));
      const initial=await snapshot();assert.equal(initial.length,4);
      assert.equal(await page.locator('.hero .topbar a[aria-current="page"]').getAttribute('href'),'#inicio');
      assert.equal(await page.locator('.hero-showcase-title').isVisible(),true);
      assert.equal(await page.locator('.hero .showcase .carousel-arrow').count(),0);
      assert.equal(await page.locator('.hero .showcase .pager').isVisible(),true);
      assert.equal(await page.locator('.hero .showcase .pager button').count(),4);
      const expected=initial.map(({src,flavor})=>({src,flavor}));
      for(let i=0;i<12;i++){
        await page.locator('.hero .showcase .pager button').nth((i+1)%4).evaluate(x=>x.click());
        if(i%3===0)await page.locator('.hero .showcase .pager button').nth(i%4).evaluate(x=>x.click());
        const state=await snapshot();
        assert.equal(state.filter(x=>x.role==='product center').length,1);
        assert.equal(state.filter(x=>x.role==='product parked').length,3);
        assert.deepEqual(state.map(({src,flavor})=>({src,flavor})),expected);
      }
      if(width<=900){
        await page.locator('.hero-menu-toggle').click();
        assert.equal(await page.locator('#hero-nav').isVisible(),true);
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('#hero-nav').isVisible(),false);
      }
      await page.locator('.hero-pause').evaluate(x=>x.click());
      assert.equal(await page.locator('.hero-pause').getAttribute('aria-pressed'),'true');
      assert.equal(await page.locator('.hero').getAttribute('data-ambient-paused'),'true');
      const before=await snapshot();
      await page.evaluate(()=>window.scrollTo({top:document.querySelector('main').offsetHeight/2,behavior:'instant'}));
      await page.waitForTimeout(850);
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      await page.waitForTimeout(700);
      assert.equal(await page.locator('.hero .topbar a[aria-current="page"]').getAttribute('href'),'#inicio');
      assert.deepEqual(await snapshot(),before);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'Horizontal overflow at '+width);
      assert.deepEqual(errors,[]);
      assert.equal(await page.locator('.hero .showcase .product.center img').evaluate(img=>img.complete&&img.naturalWidth>0),true);
      if(width>=1200){const bounds=await page.locator('.hero').boundingBox();assert.ok(bounds.height<=await page.evaluate(()=>innerHeight+2),'Hero exceeds first screen');}
      await page.screenshot({path:'hero-'+width+'.png'});
      if(width===1440||width===1366||width===390){const shot=await page.screenshot({type:'jpeg',quality:48});const b64=shot.toString('base64');for(let p=0;p<b64.length;p+=6000)console.log('HERO_CAPTURE '+width+' '+(p/6000)+' '+b64.slice(p,p+6000));}
      console.log('PASS '+width+'px: carousel roles, metadata, pause, scroll, mobile navigation and no page errors');
      await page.close();
    }
    const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
    await page.goto(url,{waitUntil:'domcontentloaded'});
    assert.equal(await page.locator('.journey-layer').isVisible(),false);
    await page.close();
    console.log('PASS reduced motion');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());
