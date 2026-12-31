const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const run=async(name,url,opt={},act)=>{const c=await b.newContext(opt.ctx||{});await c.route('https://dev.send.sgraph.ai/**',r=>r.fulfill({status:204}));if(opt.dnt)await c.addInitScript(()=>Object.defineProperty(Navigator.prototype,'doNotTrack',{get:()=>'1'}));const p=await c.newPage();const posts=[],errs=[];p.on('response',r=>{if(!r.url().startsWith('https://riskmandate.ai')&&/^http/.test(r.url()))posts.push(r.request().method()+' '+new URL(r.url()).host+' '+r.status())});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()=='error'&&errs.push(m.text()));
await p.goto('https://riskmandate.ai'+url,{waitUntil:'load'});await p.waitForTimeout(3000);if(act)await act(p);
const st=await p.evaluate(()=>({vid:!!localStorage.getItem('sg.obs.vid'),off:localStorage.getItem('sg.obs.off')}));
console.log(name,'|',JSON.stringify(posts),'| cookies',(await c.cookies()).length,'|',JSON.stringify(st),'| errors',errs);await c.close()};
await run('open /privacy','/privacy.html');
await run('DNT','/privacy.html',{dnt:true});
await run('contact','/contact.html');
await run('pause','/privacy.html',{},async p=>{const x=p.getByRole('button',{name:/pause/i}).first();console.log('button:',await x.innerText());await x.click();await p.waitForTimeout(800);await p.reload();await p.waitForTimeout(2500)});
await b.close()})()
