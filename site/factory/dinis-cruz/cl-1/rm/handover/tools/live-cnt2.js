const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const u of ['/privacy.html','/','/claude.html','/chatgpt.html','/what-can-your-agent-do.html','/see-inside.html']){const c=await b.newContext({viewport:{width:1100,height:900}});await c.route('https://dev.send.sgraph.ai/**',r=>r.fulfill({status:204}));await c.grantPermissions(['clipboard-read','clipboard-write'],{origin:'https://riskmandate.ai'});const p=await c.newPage();const o=[],bad=[];p.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url());if(r.request().method()=='POST')o.push(new URL(r.url()).host+' '+r.status())});p.on('pageerror',e=>bad.push(e.message));
await p.goto('https://riskmandate.ai'+u);await p.waitForTimeout(2000);let n=o.length;
const e=p.locator('[data-event]').first();let t='';if(await p.locator('[data-event]').count()){t=await e.getAttribute('data-event')+':'+await e.getAttribute('data-value');await e.click().catch(x=>bad.push('click'));await p.waitForTimeout(1500)}
const w=u=='/privacy.html'?await p.evaluate(()=>{const s=JSON.stringify(window.SGObs&&SGObs.sent?SGObs.sent():null);return s&&s.slice(0,900)}):'';
console.log(u,'open',n,'after',t,o.length-n,'cookies',(await c.cookies()).length,bad,w||'');await c.close()}
await b.close()})()
