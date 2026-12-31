const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:1400}});
await p.route('https://dev.send.sgraph.ai/**',r=>r.fulfill({status:204}));const errs=[],hosts=new Set();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()=='error'&&errs.push(m.text()));p.on('request',r=>{try{hosts.add(new URL(r.url()).host||r.url().slice(0,12))}catch{}});
await p.goto('https://riskmandate.ai/see-inside.html',{waitUntil:'networkidle'});console.log(await p.title());
const btn=await p.$$eval('button',a=>a.map(x=>x.innerText.trim()).filter(Boolean));console.log(btn);
const f=await p.$('input[type=file]');console.log('file input',!!f);
if(f){await f.setInputFiles(process.argv[2]);await p.waitForTimeout(2500);console.log((await p.innerText('main')).slice(0,900));}
await p.screenshot({path:process.argv[3]});console.log('errors',errs,'hosts',[...hosts]);await b.close()})()
