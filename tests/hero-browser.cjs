const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'../dist');
const types={'.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.js':'text/javascript','.css':'text/css','.mp4':'video/mp4','.woff2':'font/woff2'};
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
  const origin='http://127.0.0.1:'+server.address().port;
  const hasCinematic=fs.existsSync(path.join(root,'site-anterior.html'));
  const url=origin+(hasCinematic?'/site-anterior.html':'');
  try{
    if(hasCinematic){
      for(const [width,height] of [[1648,928],[1440,900],[1366,607],[390,844],[320,650]]){
        const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
        const errors=[];page.on('pageerror',e=>errors.push(e.message));
        await page.goto(origin,{waitUntil:'domcontentloaded'});
        await page.waitForFunction(()=>document.querySelector('.stage').dataset.state==='paused');
        await page.evaluate(()=>document.fonts.ready);
        assert.equal(await page.locator('.stage').getAttribute('data-frame'),'20');
        assert.equal(await page.locator('.panel').count(),6);
        assert.equal(await page.locator('.after').count(),0);
        const bg=await page.locator('.stage').boundingBox(),media=await page.locator('.media').boundingBox();
        assert.ok(bg&&Math.abs(bg.width-width)<2&&Math.abs(bg.height-height)<2,'Background fills viewport');
        assert.ok(media&&Math.abs(media.width/media.height-16/9)<.02&&media.height<height,'Original video proportions and contained scale');
        if(width>1000)assert.ok(media.width<=width*.59+2,'Original desktop video width');
        assert.equal(await page.locator('.media canvas').evaluate(el=>getComputedStyle(el).objectFit),'contain');
        assert.equal(await page.locator('.stage').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 255, 255)');
        assert.equal(await page.locator('.media canvas').evaluate(el=>getComputedStyle(el).maskImage),'none','No rectangular fading mask');
        const matte=await page.locator('.media canvas').evaluate(el=>{const p=el.getContext('2d').getImageData(0,0,el.width,el.height).data;let bright=0,white=0;for(let i=0;i<p.length;i+=4){let lo=Math.min(p[i],p[i+1],p[i+2]),hi=Math.max(p[i],p[i+1],p[i+2]);if(lo>=225&&hi-lo<=15){bright++;if(lo===255)white++;}}return {bright,white};});
        assert.ok(matte.bright>0&&matte.white/matte.bright>.95,'Bright neutral matte normalized to white');
        const hero=page.locator('.panel.hero');
        assert.equal(await hero.locator('.hero-accent').textContent(),'clínica');
        await page.locator('.hero-liquid').evaluate(el=>el.decode());
        assert.equal(await page.locator('.hero-liquid').evaluate(el=>getComputedStyle(el).opacity),'1');
        const liquid=await page.locator('.hero-liquid').boundingBox();assert.ok(liquid&&Math.abs(liquid.width-width)<2&&Math.abs(liquid.y+liquid.height-height)<2,'Foreground fills the lower viewport');
        assert.equal(await page.locator('.hero-liquid').evaluate(el=>getComputedStyle(el).pointerEvents),'none');
        assert.equal(await page.locator('.hero-next').isVisible(),true);
        assert.equal(await page.locator('.bottom').getAttribute('aria-hidden'),'false');
        for(const sel of ['.hero .first','.hero .second','.hero .copy','.hero-next','.hero .primary','.hero .secondary']){
          const box=await page.locator(sel).boundingBox();assert.ok(box&&box.x>=-1&&box.y>=-1&&box.x+box.width<=width+1&&box.y+box.height<=height+1,'Hero bounds '+sel+' '+width);
        }
        const cp=await hero.locator('.copy').boundingBox(),strip=await page.locator('.bottom').boundingBox();
        assert.ok(cp.y+cp.height<=strip.y+2,'Copy overlaps feature strip '+width);
        await page.screenshot({path:'hero-wireframe-'+width+'.png'});
        await page.locator('.chat-launch').click();
        assert.equal(await page.locator('#sl-chat').evaluate(el=>el.open),true);
        await page.locator('.chat-topic').first().click();
        assert.ok((await page.locator('#chat-message').inputValue()).includes('cotação'));
        assert.ok(decodeURIComponent(await page.locator('.chat-send').getAttribute('href')).includes('cotação'));
        await page.screenshot({path:'chat-'+width+'.png'});
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('#sl-chat').evaluate(el=>el.open),false);
        assert.equal(await page.locator('.stage').getAttribute('data-frame'),'20');
        await page.locator('.stage').focus();

        for(const [i,f] of [20,65,97,136,173,239].entries()){
          if(i===1)await page.locator('.hero-next').click();else if(i>1)await page.keyboard.press('ArrowDown');
          await page.waitForFunction(i=>document.querySelector('.stage').dataset.stop===String(i)&&document.querySelector('.stage').dataset.state==='paused',i);
          assert.equal(await page.locator('.stage').getAttribute('data-frame'),String(f));
          assert.equal(await page.locator('.panel.visible').count(),1);
          assert.equal(await page.locator('.hero-liquid').evaluate(el=>getComputedStyle(el).opacity),i===0?'1':'0','Foreground confined to Hero');
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
          assert.equal(await page.locator('.stage').getAttribute('data-media-error'),null);
          await page.screenshot({path:'cinematic-'+width+'-'+i+'.png'});
        }
        await page.keyboard.press('ArrowUp');
        await page.waitForFunction(()=>document.querySelector('.stage').dataset.stop==='4');
        assert.deepEqual(errors,[]);
        await page.close();
      }
    }
    for(const [width,height] of [[1440,900],[1366,768],[1366,607],[1024,900],[768,844],[390,844],[320,844]]){
      const id=width===1366&&height===607?"1366-607":String(width);
      const page=await browser.newPage({viewport:{width,height}});
      const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await page.addInitScript(()=>{window.heroEntry=[];document.addEventListener('animationstart',e=>{if(e.animationName==='d-reveal')window.heroEntry.push(e.target.className);},true);});
      await page.goto(url,{waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>document.documentElement.classList.contains('journey-ready'));
      await page.waitForFunction(()=>document.querySelector('.journey-layer').dataset.frame==='0');
      await page.waitForFunction(()=>window.heroEntry.includes('d-first')&&window.heroEntry.includes('d-second')&&window.heroEntry.includes('d-copy'));
      await page.waitForFunction(()=>[...document.fonts].some(f=>f.family.replace(/["']/g,'')==='SL Inter'&&f.status==='loaded'));
      await page.waitForFunction(()=>['.d-first','.d-second','.d-copy','.d-bottom','.d-header-inner'].every(sel=>{const el=document.querySelector(sel);return getComputedStyle(el).opacity==='1'&&el.getAnimations().every(a=>a.playState!=='running');}));
      const font=await page.locator('.d-copy p').evaluate(el=>({family:getComputedStyle(el).fontFamily,size:parseFloat(getComputedStyle(el).fontSize)}));
      assert.ok(font.family.includes('SL Inter')&&font.size>=15,'Hero font fallback or too small');
      assert.ok(await page.locator('.d-cta').evaluate(el=>parseFloat(getComputedStyle(el).fontSize)>=13));
      if(width>900)assert.ok(await page.locator('#hero-nav a').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize)>=12));
      assert.equal(await page.locator('.d-headline').count(),1);
      assert.equal(await page.locator('#hero-nav a[aria-current="page"]').getAttribute('href'),'#inicio');
      assert.equal(await page.locator('.d-hero .showcase').count(),0);
      assert.equal(await page.locator('.d-catalog').getAttribute('href'),'#produtos');
      assert.ok((await page.locator('.d-cta').getAttribute('href')).startsWith('https://wa.me/'));
      assert.equal((await page.locator('.d-cta').textContent()).trim(),'Fale com nossa equipe');
      assert.equal(await page.locator('.d-actions :is(a,button) svg,.d-actions :is(a,button) [aria-hidden="true"]').count(),0);
      for(const sel of ['.d-cta','.d-catalog','.d-scroll']){const box=await page.locator(sel).boundingBox();assert.ok(box&&box.height>=44,sel+' touch target');}
      assert.equal(await page.locator('.d-scroll').getAttribute('href'),'#empresa');
      assert.equal(await page.locator('.d-journey-controls button').count(),0);
      assert.equal(await page.locator('.d-pause').count(),0);
      assert.equal(await page.locator('.d-journey-controls').textContent(),'Explore a jornada nutricionalRole para acompanhar');
      assert.equal(await page.locator('.d-region-names').textContent(),'Pará · Maranhão · Piauí · Amapá');
      assert.equal(await page.locator('.d-brand-names strong').count(),2);
      assert.equal(await page.locator('.d-header').evaluate(e=>getComputedStyle(e).backgroundColor),'rgba(0, 0, 0, 0)');
      assert.equal(await page.locator('.d-header-contact span').count(),0);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('.d-skip').evaluate(e=>document.activeElement===e),true,'Skip link must be first');
      await page.keyboard.press('Enter');
      await page.waitForFunction(()=>document.activeElement.id==='hero-stage');
      await page.evaluate(()=>{document.activeElement.blur();window.scrollTo({top:0,behavior:'instant'});});
      await page.waitForFunction(()=>document.querySelector('.journey-layer').dataset.frame==='0');
      if(width<=1000){await page.locator('.hero-menu-toggle').click();assert.equal(await page.locator('#hero-nav').isVisible(),true);assert.equal(await page.locator('#hero-nav .d-mobile-contact').getAttribute('href'),'#contato');await page.screenshot({path:'menu-'+id+'.png'});await page.keyboard.press('Escape');assert.equal(await page.locator('#hero-nav').isVisible(),false);assert.equal(await page.locator('.hero-menu-toggle').evaluate(e=>document.activeElement===e),true);}else{
        assert.equal(await page.locator('.d-glass-marker').isVisible(),true);
        const rail=await page.locator('.d-glass-rail').boundingBox(),brand=await page.locator('.d-header .brand').boundingBox(),contact=await page.locator('.d-header-contact').boundingBox();
        assert.ok(brand.x+brand.width<=rail.x&&rail.x+rail.width<=contact.x,'Header overlaps');
      }
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'Horizontal overflow at '+width);
      if(width===320){const a=await page.locator('.d-cta').boundingBox(),b=await page.locator('.d-catalog').boundingBox();assert.ok(Math.abs(a.y-b.y)<2,'Mobile CTAs must share a row');assert.ok(a.x+a.width<=b.x,'Mobile CTAs overlap');}
      if(width===1366&&height===768||width===390){
        await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
        const audit=await page.evaluate(async()=>{const r=await axe.run('.d-hero',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>({id:v.id,nodes:v.nodes.length})),passes:r.passes.length};});
        console.log('HERO_AXE '+width+' '+JSON.stringify(audit));
        assert.equal(audit.violations.length,0,'Hero axe violations: '+JSON.stringify(audit.violations));
      }
      const bounds=await page.locator('.d-hero').boundingBox();if(width>=1200)assert.ok(bounds.height<=await page.evaluate(()=>innerHeight+2),'Hero exceeds first screen: '+bounds.height);
      const geometry=await page.evaluate(()=>{const r=JSON.parse(document.querySelector('.journey-layer').dataset.drawRect),b=document.querySelector('.d-scene').getBoundingClientRect();return {r,sceneHeight:b.height,sceneCenter:b.top+b.height/2};});
      assert.ok(Math.abs(geometry.r.y+geometry.r.height*.32-geometry.sceneCenter)<3,'Initial subject optical center');
      assert.ok(geometry.r.height>=geometry.sceneHeight*1.25,'Initial subject too small: '+JSON.stringify(geometry));
      const light=page.locator('.d-ambient i').first();
      const before=await light.evaluate(el=>getComputedStyle(el).transform);
      const fluid=page.locator('.d-fluid-right');
      const fluidBefore=await fluid.evaluate(el=>getComputedStyle(el).transform);
      const optical=await page.locator('.d-fluid-wing').evaluateAll(els=>els.map(e=>({opacity:Number(getComputedStyle(e).opacity),duration:parseFloat(getComputedStyle(e).animationDuration),keyframes:e.getAnimations()[0]?.effect.getKeyframes().map(k=>({transform:k.transform,opacity:k.opacity}))})));
      for(const v of optical){assert.ok(v.opacity<=.4&&v.duration>=18,'Peripheral shape too dominant or fast');assert.ok(v.keyframes.every(k=>Number(k.opacity)<=.4),'Excess opacity during loop');assert.deepEqual(v.keyframes[0],v.keyframes.at(-1),'Loop endpoints differ');}

      assert.equal(await page.locator('.d-fluid-field').evaluate(el=>getComputedStyle(el).pointerEvents),'none');
      const checkPixels=width===1366&&height===768;
      const beforeShot=checkPixels?(await page.screenshot()).toString('base64'):null;
      await page.waitForTimeout(checkPixels?2200:1000);
      if(checkPixels){
        const afterShot=(await page.screenshot()).toString('base64');
        const diff=await page.evaluate(async({a,b})=>{
          async function pixels(base64){const im=new Image();im.src='data:image/png;base64,'+base64;await im.decode();const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);return x.getImageData(0,0,c.width,c.height);}
          const first=await pixels(a),second=await pixels(b);let count=0,changed=0,total=0;
          for(let y=110;y<first.height-95;y+=4)for(let x=8;x<first.width-8;x+=4){if(x>first.width*.36&&x<first.width*.64)continue;const p=(y*first.width+x)*4;const delta=(Math.abs(first.data[p]-second.data[p])+Math.abs(first.data[p+1]-second.data[p+1])+Math.abs(first.data[p+2]-second.data[p+2]))/3;count++;total+=delta;if(delta>=5)changed++;}
          return {mean:total/count,changed:changed/count};
        },{a:beforeShot,b:afterShot});
        console.log('AMBIENT_PIXEL_DIFF '+JSON.stringify(diff));
        assert.ok(diff.changed>.025&&diff.mean>.55,'Background changes are too weak: '+JSON.stringify(diff));
      }
      assert.notEqual(await light.evaluate(el=>getComputedStyle(el).transform),before,'Ambient is static');
      assert.notEqual(await fluid.evaluate(el=>getComputedStyle(el).transform),fluidBefore,'Fluid layer is static');
      assert.equal(await page.locator('.journey-layer').getAttribute('data-frame'),'0','Idle background must not advance the video');
      await page.evaluate(()=>document.activeElement?.blur());
      console.log('GEOMETRY '+id+' '+JSON.stringify(geometry));
      await page.screenshot({path:'hero-'+id+'.png'});
      if([1440,1366,390,320].includes(width)){const shot=await page.screenshot({type:'jpeg',quality:56});const b64=shot.toString('base64');for(let p=0;p<b64.length;p+=6000)console.log('HERO_CAPTURE '+id+' '+(p/6000)+' '+b64.slice(p,p+6000));}
      await page.evaluate(()=>window.scrollTo({top:(document.querySelector('main').getBoundingClientRect().bottom+scrollY-innerHeight)*.55,behavior:'instant'}));
      await page.waitForFunction(()=>Number(document.querySelector('.journey-layer').dataset.frame)>100,{},{timeout:15000});
      await page.waitForFunction(()=>document.querySelector('.d-header').classList.contains('compact'));
      await page.waitForFunction(()=>document.querySelector('.d-hero').dataset.ambientPaused==='true');
      assert.equal(await light.evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
      await page.waitForTimeout(70);
      const paused=await light.evaluate(el=>getComputedStyle(el).transform);
      const fluidPaused=await fluid.evaluate(el=>getComputedStyle(el).transform);
      assert.equal(await page.locator('.d-fluid-field :is(.d-fluid-wing,.d-fluid-droplet)').evaluateAll(els=>els.every(e=>getComputedStyle(e).animationPlayState==='paused')),true);
      await page.waitForTimeout(150);
      assert.equal(await light.evaluate(el=>getComputedStyle(el).transform),paused,'Pause must stop motion');
      assert.equal(await fluid.evaluate(el=>getComputedStyle(el).transform),fluidPaused,'Pause must stop fluid motion');
      assert.equal(await page.locator('.d-ambient i').evaluateAll(els=>els.every(e=>getComputedStyle(e).animationPlayState==='paused')),true);
      if(width===1366&&height===768){await page.waitForTimeout(450);const shot=await page.screenshot({type:'jpeg',quality:56});const b64=shot.toString('base64');for(let p=0;p<b64.length;p+=6000)console.log('HEADER_COMPACT '+(p/6000)+' '+b64.slice(p,p+6000));}
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      await page.waitForFunction(()=>document.querySelector('.journey-layer').dataset.frame==='0',{},{timeout:15000});
      await page.waitForFunction(()=>!document.querySelector('.d-header').classList.contains('compact'));
      await page.waitForFunction(()=>document.querySelector('.d-hero').dataset.ambientPaused==='false');
      assert.equal(await page.locator('#hero-nav a[aria-current="page"]').getAttribute('href'),'#inicio');
      assert.deepEqual(errors,[]);
      console.log('PASS '+width+'×'+height+': headline, CTA targets, menu, automatic offscreen pause, forward/reverse scroll and no overflow/errors');
      await page.close();
    }
    const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
    await page.goto(url,{waitUntil:'domcontentloaded'});
    assert.equal(await page.locator('.journey-layer').isVisible(),false);
    await page.waitForFunction(()=>{const img=document.querySelector('.d-scene img');return img.complete&&img.naturalWidth>0;});
    assert.equal(await page.locator('.d-scene img').isVisible(),true);
    assert.equal(await page.locator('.d-ambient i').first().evaluate(el=>getComputedStyle(el).animationName),'none');
    assert.equal(await page.locator('.d-first').evaluate(el=>getComputedStyle(el).opacity),'1');
    assert.equal(await page.locator('.d-journey-controls button').count(),0);
    assert.equal(await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior),'auto');
    assert.equal(await page.locator('.d-fluid-field :is(.d-fluid-wing,.d-fluid-droplet)').evaluateAll(els=>els.every(e=>getComputedStyle(e).animationName==='none')),true);
    assert.equal(await page.locator('.d-glass-rail').evaluate(el=>getComputedStyle(el,'::before').animationName),'none');
    await page.close();
    console.log('PASS reduced motion');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());
