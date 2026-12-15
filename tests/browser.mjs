import assert from 'node:assert/strict';
import { existsSync, mkdirSync } from 'node:fs';
import { preview } from 'vite';
import { chromium } from 'playwright-core';
const edge = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
assert(existsSync(edge), 'Set EDGE_PATH to Edge or Chrome.');
const server = await preview({preview:{host:'127.0.0.1',port:4177}});
const url = server.resolvedUrls.local[0];
let browser;
try {
  browser=await chromium.launch({executablePath:edge,headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1,reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const failed=[];
  page.on('response',r=>{if(r.url().startsWith(url)&&r.status()>=400)failed.push(r.status()+' '+r.url());});
  const response=await page.goto(url,{waitUntil:'networkidle'});
  assert.equal(response.status(),200);
  await page.locator('.lh-stage canvas').first().waitFor();
  assert.match(await page.locator('h1').innerText(),/Na.im Fakhrudin/);
  assert.match(await page.locator('.lh-term').innerText(),/Portfolio loaded/);
  assert.equal(await page.locator('#work article').count(),5);
  assert.equal(await page.locator('footer .portfolio-logo').innerText(),'Naim');
  assert.equal(await page.locator('header .ln-navbar-logo').innerText(),'Naim');
  const contact = page.locator('#contact');
  assert.equal(await contact.getByRole('link',{name:'WhatsApp',exact:true}).getAttribute('href'),'https://wa.me/6289652180429');
  assert.equal(await contact.getByRole('link',{name:'Instagram',exact:true}).getAttribute('href'),'https://www.instagram.com/naimn366/');
  assert.doesNotMatch(await contact.innerText(),/6289652180429|089652180429/);
  assert.equal(await contact.getByRole('link',{name:'LinkedIn',exact:true}).getAttribute('href'),'https://www.linkedin.com/in/naim-fakhrudin-528363277/');
  assert.equal(await contact.getByRole('link',{name:'GitHub',exact:true}).getAttribute('href'),'https://github.com/NaimFr0132');
  assert.equal(await page.locator('#about .profile-list').count(),2);
  assert.equal(await page.locator('#credentials .credential-card').count(),6);
  assert.match(await page.locator('#credentials').innerText(),/Cloud Web Application Builder/);
  await contact.screenshot({path:'.qa/contact.png'});
  assert.equal(await page.locator('a[href^="https://github.com/NaimFr0132/"]').count(),3);
  await page.getByRole('radio',{name:/Ocean/}).click();
  assert.equal(await page.getByRole('radio',{name:/Ocean/}).getAttribute('aria-checked'),'true');
  const slider=page.getByRole('slider',{name:'Amplitude'});
  await page.waitForFunction(() => Math.abs(Number(document.querySelector('[aria-label=Amplitude]').getAttribute('aria-valuenow')) - 1.8) < 0.001);
  const before=Number(await slider.getAttribute('aria-valuenow'));
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await page.waitForFunction(initial => Number(document.querySelector('[aria-label=Amplitude]').getAttribute('aria-valuenow')) > initial,before);
  await page.getByRole('button',{name:'Switch to light mode'}).click();
  assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
  await page.reload({waitUntil:'networkidle'});
  assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
  await page.getByRole('button',{name:'Switch to dark mode'}).click();
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  mkdirSync('.qa',{recursive:true});
  await page.screenshot({path:'.qa/desktop.png'});
  await page.getByRole('link',{name:'Explore projects',exact:true}).click();
  assert.equal(new URL(page.url()).hash,'#work');
  await page.screenshot({path:'.qa/projects.png'});
  for(const width of [1024,800,390,320]){
    await page.setViewportSize({width,height:850});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow at '+width);
    const bounding = await page.locator('#work article').first().boundingBox();
    assert(bounding.width<=width,'project card exceeds viewport at '+width);
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(url,{waitUntil:'networkidle'});
  await page.screenshot({path:'.qa/mobile.png'});
  await page.getByRole('button',{name:'Menu',exact:true}).click();
  let mobile=page.getByRole('navigation',{name:'Mobile navigation'});
  assert(await mobile.isVisible());
  await mobile.getByRole('link',{name:'Selected work',exact:true}).click();
  assert.equal(new URL(page.url()).hash,'#work');
  assert.equal(await mobile.count(),0);
  await page.goto(url,{waitUntil:'networkidle'});
  const fallback = page.getByRole('img',{name:/Portrait of Na/});
  await fallback.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('.profile-portrait-photo').naturalWidth === 900);
  assert.equal(await page.locator('.lanyard-canvas').count(),0);
  assert.equal(await fallback.evaluate(el => getComputedStyle(el).opacity),'1');

  const interactive = await browser.newPage({viewport:{width:1280,height:900}});
  interactive.on('pageerror',e=>errors.push(e.message));
  interactive.on('console',msg=>{if(msg.type()==='error') errors.push(msg.text());});
  await interactive.goto(url,{waitUntil:'networkidle'});
  const stage = interactive.locator('.profile-portrait-stage');
  await stage.scrollIntoViewIfNeeded();
  await interactive.locator('.lanyard-canvas').waitFor({timeout:12000});
  await stage.scrollIntoViewIfNeeded({timeout:12000}).catch(error=>{throw new Error(error.message+"; console: "+JSON.stringify(errors));});
  await interactive.waitForFunction(() => document.querySelector('.profile-portrait-photo').naturalWidth === 900);
  assert.equal(await interactive.locator('.lh-top .profile-portrait').count(),1);
  assert.equal(await interactive.locator('#about .profile-portrait').count(),0);
  assert.deepEqual(await interactive.locator('.profile-portrait-stage').evaluate(el => {
    const s=getComputedStyle(el);
    return [s.backgroundColor,s.backgroundImage,s.borderTopWidth];
  }),['rgba(0, 0, 0, 0)','none','0px']);
  const hit = interactive.locator('.lanyard-hit');
  async function cardPoint() {
    const bounds = await hit.boundingBox();
    for (const yFactor of [0.55,0.45,0.65,0.35,0.75]) {
      for (const xFactor of [0.5,0.45,0.55,0.4,0.6]) {
        const x=bounds.x+bounds.width*xFactor, y=bounds.y+bounds.height*yFactor;
        await interactive.mouse.move(x,y);
        if (await hit.evaluate((el, point) => document.elementFromPoint(point.x,point.y)===el, {x,y})) return {x,y};
      }
    }
    assert.fail('Could not find the draggable card.');
  }
  let point = await cardPoint();
  await interactive.mouse.down();
  assert.equal(await hit.evaluate(el => getComputedStyle(el).cursor),'grabbing');
  const home = await stage.boundingBox();
  assert((await hit.boundingBox()).height >= home.height * 0.73, 'desktop card should be visibly larger');
  const below = home.y + home.height + 120;
  await interactive.mouse.move(point.x-100,below,{steps:12});
  await interactive.waitForFunction(limit => {
    const hit = document.querySelector('.lanyard-hit').getBoundingClientRect();
    const canvas = document.querySelector('.lanyard-canvas').getBoundingClientRect();
    return hit.top + hit.height * .35 > limit && hit.bottom < canvas.bottom;
  },home.y+home.height,{timeout:5000});
  await interactive.mouse.up();
  assert.notEqual(await hit.evaluate(el => getComputedStyle(el).cursor),'grabbing');
  await interactive.setViewportSize({width:390,height:844});
  await stage.scrollIntoViewIfNeeded({timeout:12000}).catch(error=>{throw new Error(error.message+"; console: "+JSON.stringify(errors));});
  await interactive.waitForFunction(() => {
    const el=document.querySelector('.lanyard-hit'); const r=el.getBoundingClientRect();
    return r.height>160 && document.elementFromPoint(r.left+r.width*.5,r.top+r.height*.5)===el;
  });
  point = await cardPoint();
  const device = await interactive.context().newCDPSession(interactive);
  await device.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
  assert.equal(await hit.evaluate(el => getComputedStyle(el).cursor),'grabbing');
  await device.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:point.x+25,y:point.y-16}]});
  await device.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  assert.notEqual(await hit.evaluate(el => getComputedStyle(el).cursor),'grabbing');
  assert(await interactive.evaluate(() => document.documentElement.scrollWidth<=innerWidth+1));
  await interactive.close();
  assert.deepEqual(errors,[]);
  assert.deepEqual(failed,[]);
  console.log('Rendered preview: HTTP 200, canvas, 5 projects, themes, presets, keyboard, nav, mobile 390/320, portrait fallback, desktop and touch dragging, no page errors.');
} finally { await browser?.close(); await new Promise(resolve=>server.httpServer.close(resolve)); }
