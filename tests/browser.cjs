const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../site'),prefix='/range-window-press/';
const files=new Set(fs.readdirSync(root,{recursive:true}).filter(x=>fs.statSync(path.join(root,x)).isFile()));
const mime={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain','.xml':'application/xml'};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  let name=u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):'';
  if(u.pathname===prefix)name='index.html';
  const ok=files.has(name);if(!ok)name='404.html';
  res.writeHead(ok?200:404,{'Content-Type':mime[path.extname(name)]||'text/plain'});
  res.end(fs.readFileSync(path.join(root,name)));
});
async function text(page,id,value){assert.equal(await page.locator('#'+id).textContent(),String(value),id);}
async function receipt(page,dataset,lower,upper,selected,total){await text(page,'selected',selected);await text(page,'total',total);await text(page,'excluded',total-selected);await text(page,'bins',upper-lower+1);await text(page,'interval',lower+'–'+upper);await text(page,'percent',(100*selected/total).toFixed(1)+'%');assert.equal(await page.locator('#lower').inputValue(),String(lower));assert.equal(await page.locator('#upper').inputValue(),String(upper));assert.equal(await page.locator('#lower').getAttribute('max'),String(upper));assert.equal(await page.locator('#upper').getAttribute('min'),String(lower));assert.equal(await page.locator('#dataset').inputValue(),dataset);assert.equal(await page.locator('#selection').getAttribute('x'),String(24+30*lower));assert.equal(await page.locator('#selection').getAttribute('width'),String(30*(upper-lower+1)));assert.equal(await page.locator('rect[data-bin]').count(),16);assert.equal(await page.locator('rect[data-selected=true]').count(),upper-lower+1);await text(page,'form-values','lower='+lower+' / upper='+upper+' / specimen='+dataset);let fd=await page.locator('#range-form').evaluate(e=>Object.fromEntries(new FormData(e)));assert.deepEqual(fd,{dataset,lower:String(lower),upper:String(upper)});}
async function journey(browser,url,width,motion){
 const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:width<=390,reducedMotion:motion});const page=await ctx.newPage(),errors=[],outside=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(url))outside.push(r.url());});
 for(let name of ['', 'archive.html','method.html','privacy.html']){assert.equal((await page.goto(url+name)).status(),200);assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('img').evaluateAll(a=>a.every(e=>e.complete&&e.naturalWidth>0)),true)}
 await page.goto(url+'lab.html');await page.locator('rect[data-bin]').first().waitFor();await receipt(page,'ridge',3,9,41,55);
 await page.locator('#lower').focus();await page.keyboard.press('End');await receipt(page,'ridge',9,9,3,55);await page.keyboard.press('ArrowRight');await text(page,'history',1);assert.equal(await page.locator('#lower').evaluate(e=>document.activeElement===e),true);
 await page.locator('#upper').focus();await page.keyboard.press('End');await receipt(page,'ridge',9,15,14,55);await page.keyboard.press('Home');await receipt(page,'ridge',9,9,3,55);
 await page.locator('#undo').click();await receipt(page,'ridge',9,15,14,55);
 await page.locator('#preset').selectOption({value:'full'});if(width<=390)await page.locator('#preset-load').tap();else await page.locator('#preset-load').click();await receipt(page,'ridge',0,15,55,55);
 await page.locator('#dataset').selectOption({value:'steps'});await receipt(page,'steps',0,15,32,32);
 await page.locator('#lower').focus();await page.keyboard.press('ArrowRight');await page.keyboard.press('ArrowRight');await page.locator('#upper').focus();await page.keyboard.press('Home');await page.keyboard.press('ArrowRight');await receipt(page,'steps',2,3,0,32);
 assert.equal(await page.locator('rect[data-bin="2"]').getAttribute('height'),'0');assert.equal(await page.locator('rect[data-bin="2"]').getAttribute('data-selected'),'true');
 await page.locator('#reset').click();await receipt(page,'ridge',3,9,41,55);await text(page,'history',0);assert.equal(await page.locator('#preset').inputValue(),'opening');assert.equal(await page.locator('#undo').isDisabled(),true);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.equal((await page.goto(url+'unknown')).status(),404);assert.match(await page.locator('h1').innerText(),/missing/);assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH,'Use an existing Chrome executable.');
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+server.address().port+prefix;
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
  try{for(const width of [1280,768,390,320])for(const motion of ['no-preference','reduce']){
    await journey(browser,url,width,motion);console.log('Passed',width,motion);
  }}finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
