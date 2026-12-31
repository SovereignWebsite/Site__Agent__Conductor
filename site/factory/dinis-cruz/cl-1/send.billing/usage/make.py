"""Writes index.html beside it: the page to click for billable units. python3 make.py"""
import pathlib
T='Your usage on Send: a page to click'; W='A draft with made-up entries: everything one does costs a little, one log in the browser, and the site that fits itself to you. Nothing is paid and nothing is kept.'
U='https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.billing/usage/'; I='https://conductor.agents.sovereignweb.site/assets/share/card-1200x630.jpg'
og=''.join(f'<meta property="og:{k}" content="{v}">\n' for k,v in [('type','website'),('site_name','conductor.b'),('locale','en_GB'),('url',U),('title',T),('description',W),('image',I),('image:type','image/jpeg'),('image:width','1200'),('image:height','630'),('image:alt','conductor.b')])
tw=''.join(f'<meta name="twitter:{k}" content="{v}">\n' for k,v in [('card','summary_large_image'),('title',T),('description',W),('image',I)])
CSS='''
:root{--bg:#fff;--soft:#f3f5f9;--ink:#23283a;--head:#0f1424;--mute:#5c6577;--line:#d6dce8;--edge:#7a8599;--a:#0b7570;--on:#fff;--low:#8a5a00;--h1:#0a1f33;--h2:#0f4a50}
@media (prefers-color-scheme:dark){:root{--bg:#1a1a2e;--soft:#16213e;--ink:#e0e0e0;--head:#fff;--mute:#a3acb9;--line:#2c3e6b;--edge:#7483a6;--a:#4ecdc4;--on:#1a1a2e;--low:#ffd166}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow-wrap:break-word}
.draft{background:#ffd166;color:#23283a;padding:8px 16px;font-size:.95rem;text-align:center}
header{position:sticky;top:0;z-index:2;background:var(--bg);border-bottom:1px solid var(--line);display:flex;align-items:center;gap:12px;padding:8px 16px;justify-content:space-between}header b{color:var(--head)}
.cr{border:1px solid var(--edge);border-radius:99px;padding:6px 14px;font-weight:700;color:var(--head);font-variant-numeric:tabular-nums}.minus{color:var(--low)!important;border-color:var(--low)}
main{max-width:1080px;margin:0 auto;padding:20px 16px 60px;display:grid;gap:20px;grid-template-columns:minmax(0,1fr)}
h1,h2,h3,p,ul{margin:0}h1{font-size:clamp(1.9rem,1.4rem + 2vw,2.8rem);line-height:1.1;letter-spacing:-.02em}h2{font-size:1.35rem;color:var(--head)}h3{font-size:1.02rem;color:var(--head)}
.top{background:linear-gradient(150deg,var(--h1) 30%,var(--h2));color:#d5e3e7;border-radius:24px;padding:clamp(20px,4vw,36px);display:grid;gap:18px}.top h1{color:#fff}.top output{display:block;color:#7fe3d2;font-size:clamp(2.8rem,2rem + 4vw,4.2rem);font-weight:800;line-height:1.05;font-variant-numeric:tabular-nums}.top output.minus{color:#ffd166!important}
.card{border:2px solid var(--line);border-radius:20px;padding:18px;display:grid;gap:12px;align-content:start}.try{background:var(--soft);border-color:transparent}
.row{display:flex;flex-wrap:wrap;gap:8px}button{font:inherit;min-height:44px;border-radius:12px;border:1px solid var(--edge);background:var(--bg);color:var(--head);padding:8px 14px;cursor:pointer}button.main{background:var(--a);border-color:var(--a);color:var(--on);font-weight:700}button.link{border:0;background:none;color:var(--a);text-decoration:underline;padding:0 4px}
:focus-visible{outline:3px solid var(--a);outline-offset:2px}
[role=tablist]{display:flex;flex-wrap:wrap;gap:6px}[role=tab][aria-selected=true]{background:var(--head);color:var(--bg);font-weight:700}
.log{list-style:none;padding:0}.log li{display:grid;grid-template-columns:3.4em minmax(0,1fr) auto;gap:0 10px;align-items:center;border-top:1px solid var(--line);padding:4px 0;min-height:44px}.log time,.m{color:var(--mute);font-size:.95rem}.log b{font-variant-numeric:tabular-nums;white-space:nowrap}.item{text-align:start;padding:4px 0;min-height:44px}.edit td{background:var(--soft);padding:8px}.edit .row{align-items:center}select,input[type=text]{font:inherit;min-height:44px;border:1px solid var(--edge);border-radius:10px;background:var(--bg);color:var(--ink);padding:4px 10px;max-width:100%}.edit input[type=text]{flex:1 1 12em;min-width:0}tfoot th,tfoot td{font-weight:700;color:var(--head);border:0}
.day{display:flex;justify-content:space-between;gap:12px;align-items:baseline;margin-top:8px}
table{border-collapse:collapse;width:100%}th{text-align:start;font-size:.92rem;color:var(--mute);font-weight:600}td,th{padding:8px 8px 8px 0;border-bottom:1px solid var(--line)}td:nth-child(n+2),th:nth-child(n+2){text-align:end;white-space:nowrap}input[type=number]{font:inherit;width:5.2em;min-height:44px;border:1px solid var(--edge);border-radius:10px;background:var(--bg);color:var(--ink);padding:4px 8px;text-align:end}
.two{display:grid;gap:14px;grid-template-columns:minmax(0,1fr)}.fit{border-left:4px solid var(--a);padding-left:14px;display:grid;gap:4px;justify-items:start}
@media (max-width:360px){td,th{padding-right:4px;font-size:.95rem}input[type=number]{width:4.4em}.card{padding:12px}}
@media (min-width:820px){.top{grid-template-columns:1.2fr 1fr;align-items:center}.two{grid-template-columns:repeat(2,minmax(0,1fr))}}
'''
BODY='''
<aside class="draft" aria-label="This is a draft"><strong>A draft to click,</strong> by an AI agent, cl-1.send.billing. Made-up entries. Nothing is paid, and nothing is kept: load the page again and it starts over.</aside>
<header><b>SGit Send</b><a class="cr" id="chip" href="#top" style="text-decoration:none">£5.00</a></header>
<main>
<section class="top" id="top"><div><h1>Your usage</h1><p>You pay for what you use. If it was worth something to you, pay for it.</p></div>
<div><output id="left">£5.00</output><p id="says"></p><p class="row" style="margin-top:12px"><button class="main" id="pay" type="button">Pay £5</button></p><p id="paid" role="status" style="font-size:.95rem"></p></div></section>
<section class="card try"><h2>Do something on the site</h2><p class="m">Each press is one thing that somebody does on Send. Watch the number and the list. A press is a tenth of a penny, so the number moves after a few.</p><div class="row" id="acts"></div></section>
<div role="tablist" aria-label="Your usage" id="tabs"><button role="tab" type="button" id="t-did" aria-controls="p-did">What I did</button><button role="tab" type="button" id="t-cost" aria-controls="p-cost">The bill</button><button role="tab" type="button" id="t-fit" aria-controls="p-fit">How it fits me</button><button role="tab" type="button" id="t-price" aria-controls="p-price">Prices</button></div>
<section class="card" role="tabpanel" id="p-did" aria-labelledby="t-did" tabindex="0"><div id="days"></div><div class="row"><button type="button" id="save">Take it along, as a file</button><button type="button" id="clear">Clear the list</button></div><p class="m">Kept in this browser alone. We never see it. <strong>Whoever uses this browser can see it.</strong> Never in it: what you typed, a name of a file or of a person, or a key.</p></section>
<section class="card" role="tabpanel" id="p-cost" aria-labelledby="t-cost" tabindex="0"><h2>The bill, item by item</h2><p class="m" id="since"></p><table class="bill"><thead><tr><th scope="col">What</th><th scope="col">Times</th><th scope="col">Each</th><th scope="col">In all</th></tr></thead><tbody id="bill"></tbody><tfoot><tr><th scope="row" colspan="3">Together</th><td id="sum"></td></tr></tfoot></table><div class="row"><button type="button" id="change" aria-pressed="false">Make changes</button></div><p class="m" id="how" hidden>Press an item to change it. Nobody checks the bill, so say what a thing was worth to you, and why, if you like. A note goes to us only when you press Send, with the item and what you chose, and nothing else of your list.</p><p class="m" id="sent" role="status"></p></section>
<section class="card" role="tabpanel" id="p-fit" aria-labelledby="t-fit" tabindex="0"><h2>The more you use it, the more it is yours</h2><div class="two" id="fits"></div><h3>Keep it</h3><p>Your history and how you have set things up are in this browser only. Clear the browser, and they are gone. In your own Google Drive they come with you to your phone and your other computer.</p><div class="row"><button type="button" id="drive">Keep it in my Google Drive</button></div><p id="drove" role="status" class="m"></p></section>
<section class="card" role="tabpanel" id="p-price" aria-labelledby="t-price" tabindex="0"><h2>What each thing costs</h2><p class="m"><strong>For Dinis:</strong> change a price, and the number and the list follow. The prices marked "today" are live on Send. The others are proposals.</p><table><thead><tr><th scope="col">What</th><th scope="col">Pence</th><th scope="col">For £5</th></tr></thead><tbody id="prices"></tbody></table><p id="visit"></p></section>
</main>
'''
JS=r'''
const $=i=>document.getElementById(i),E=(t,a={},...k)=>{const e=document.createElement(t);for(const[n,v]of Object.entries(a))n.startsWith('on')?e.addEventListener(n.slice(2),v):e.setAttribute(n,v);e.append(...k);return e}
// prices in tenths of a penny
const U={file:['A file sent',50,1],secret:['A password or a short text sent',20,1],card:['A card or a letter made',20],tool:['A tool used',10],ask:['A question to Ask Send',10],page:['A page opened',10],press:['A press',1],got:['Something opened that somebody sent you',0]}
const PAGES=['Home','Send','What you sent','Tools','Prices','How it works'],D=86400000,now=Date.now()
const WORTH=[[0,'Nothing'],[.5,'Half'],[1,'The price'],[2,'Double']];let changing=false,edit='',log=[],paid=0,off=new Set(),n=0
const add=(kind,what,at=Date.now())=>log.unshift({id:++n,kind,what,at})
// made-up days: a visit each
;[[6,'19:42',['page:Home','press:send','page:Send','file:In a picture','press:copy']],[4,'09:10',['page:Home','got:A picture that somebody sent you','press:save','page:How it works']],[3,'14:05',['page:Send','file:In a picture','press:copy','page:Tools','tool:Photo details','press:clean']],[1,'21:30',['page:Home','secret:As a picture','press:share','ask:About a price']],[0,'08:15',['page:Send','file:In a picture','press:copy','page:Tools','tool:Photo details']]].forEach(([d,t,l])=>{const s=new Date(now-d*D);const[h,m]=t.split(':');s.setHours(h,m,0,0);l.forEach((x,i)=>{const[k,...w]=x.split(':');add(k,w.join(':'),+s+i*40000)})})
const adj={},told={},key=x=>x.kind==='press'?'press':x.kind+':'+x.what,cost=x=>U[x.kind][1]*(adj[key(x)]??1),used=()=>log.reduce((a,x)=>a+cost(x),0)
let gone=0
const left=()=>5000+paid-gone-used(),pounds=t=>{const a=Math.abs(t)/1000;return(t<0?'-':'')+'£'+a.toFixed(2)},pence=t=>t===0?'free':(Math.round(t*10)/100)+'p'
const times=k=>log.filter(x=>x.kind===k).length
function fits(){const f=[],pic=log.filter(x=>x.kind==='file').length,ph=log.filter(x=>x.what==='Photo details').length
 if(pic>=3)f.push(['way','"In a picture" stands first when you send a file','because you sent '+pic+' files that way'])
 if(ph>=2)f.push(['tool','"Photo details" is in your menu','because you used it '+ph+' times'])
 if(log.length>20)f.push(['words','Fewer explanations on the page Send','because you know the way'])
 if(times('secret')&&!times('card'))f.push(['tip','A suggestion: put your next password on a card','because you have never tried it. We show one at a time'])
 return f}
function draw(){const l=left();for(const i of['left','chip']){$(i).textContent=pounds(l);$(i).classList.toggle('minus',l<0)}
 $('chip').setAttribute('aria-label','Your usage: '+pounds(l)+' left')
 $('says').textContent=l<0?'below zero. Nothing stops: everything works as before.':paid?'left, with what you paid. Thank you.':'left of the £5.00 that you start with'
 const by={};log.forEach(x=>(by[new Date(x.at).toDateString()]??=[]).push(x))
 $('days').replaceChildren(...Object.entries(by).map(([d,xs])=>{const rows=[];for(const x of xs){const l=rows.at(-1);if(x.kind==='press'&&l?.kind==='press'){l.n++;l.c+=cost(x);l.at=x.at;l.w.unshift(x.what)}else rows.push({kind:x.kind,what:x.what,at:x.at,c:cost(x),n:1,w:[x.what]})}
  return E('div',{},E('div',{class:'day'},E('h3',{},d===new Date().toDateString()?'Today':new Date(d).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})),E('span',{class:'m'},pence(xs.reduce((a,x)=>a+cost(x),0)))),E('ul',{class:'log'},...rows.map(x=>E('li',{},E('time',{},new Date(x.at).toTimeString().slice(0,5)),E('span',{},x.kind==='press'?(x.n===1?'A press: ':x.n+' presses: ')+[...new Set(x.w)].join(', '):U[x.kind][0]+': '+x.what),E('b',{},pence(x.c))))))}))
 if(!log.length)$('days').replaceChildren(E('p',{},'Nothing yet.'))
 const items={};log.forEach(x=>{const k=key(x);(items[k]??={k,kind:x.kind,what:x.kind==='press'?'':x.what,n:0}).n++});const sorted=Object.values(items).sort((a,b)=>b.n*U[b.kind][1]-a.n*U[a.kind][1])
 $('since').textContent=log.length?'Since '+new Date(Math.min(...log.map(x=>x.at))).toLocaleDateString('en-GB',{day:'numeric',month:'long'})+'. '+log.length+' things.':'Nothing yet.'
 $('bill').replaceChildren(...sorted.flatMap(x=>{const p=U[x.kind][1],a=adj[x.k]??1,name=U[x.kind][0]+(x.what?': '+x.what:''),r=[E('tr',{},E('td',{},changing&&p?E('button',{type:'button',class:'link item',id:'i-'+x.k.replace(/\W/g,'-'),'aria-expanded':edit===x.k,onclick:e=>{const id=e.currentTarget.id;edit=edit===x.k?'':x.k;draw();$(id).focus()}},name):name,a===1?'':E('span',{class:'m'},' ('+WORTH.find(w=>w[0]===a)[1].toLowerCase()+', by you)')),E('td',{},String(x.n)),E('td',{},pence(p)),E('td',{},a===1?pence(p*x.n):E('s',{class:'m'},pence(p*x.n)),a===1?'':' '+pence(p*x.n*a)))]
  if(changing&&p&&edit===x.k){const id='w-'+x.k.replace(/\W/g,'-');const sel=E('select',{id,onchange:e=>{adj[x.k]=Number(e.target.value);if(adj[x.k]===1)delete adj[x.k];draw();$(id).focus()}},...WORTH.map(([v,t])=>E('option',v===a?{value:v,selected:''}:{value:v},t))),why=E('input',{type:'text',id:id+'-y',maxlength:300,placeholder:'Why? Only if you like','aria-label':'Tell us why, '+name});if(told[x.k]?.draft)why.value=told[x.k].draft;why.oninput=()=>{told[x.k]={draft:why.value}}
   r.push(E('tr',{class:'edit'},E('td',{colspan:4},E('div',{class:'row'},E('label',{for:id},'Worth to you:'),sel,why,E('button',{type:'button','aria-label':'Send this to us: '+name,onclick:()=>{told[x.k]={sent:true};draw();$('sent').textContent='In this draft nothing is sent. On Send we would get: "'+name+'", what you chose'+(why.value?', and your words.':'.')}},told[x.k]?.sent?'Sent, thank you':'Send')))))}
  return r}));$('sum').textContent=pence(used());$('how').hidden=!changing;$('change').setAttribute('aria-pressed',changing);$('change').textContent=changing?'Done':'Make changes';$('change').hidden=!log.length
 const f=fits();$('fits').replaceChildren(...(f.length?f.map(([k,w,y])=>E('div',{class:'fit'},E('h3',{},w),E('p',{class:'m'},off.has(k)?'Switched off.':y+'.'),E('button',{class:'link',type:'button','aria-label':(off.has(k)?'Switch it on again: ':'Switch it off: ')+w,onclick:()=>{off.has(k)?off.delete(k):off.add(k);draw()}},off.has(k)?'Switch it on again':'Switch it off'))):[E('p',{},'Nothing yet. Use the site a little, and look again.')]))
 for(const k in U){const c=$('for-'+k);if(c)c.textContent=U[k][1]?Math.floor(5000/U[k][1]).toLocaleString('en-GB'):'always free'}
 const v=U.page[1]+6*U.press[1]+U.file[1];$('visit').textContent='An example: open one page, press six times and send a file. That is '+pence(v)+(v?', so £5.00 is about '+Math.floor(5000/v).toLocaleString('en-GB')+' such visits.':'.')}
$('prices').append(...Object.entries(U).map(([k,u])=>E('tr',{},E('td',{},u[0],u[2]?E('span',{class:'m'},' (today)'):k==='got'?E('span',{class:'m'},' (we promise today that it is free)'):''),E('td',{},E('input',{type:'number',min:0,max:100,step:.1,value:u[1]/10,'aria-label':u[0]+', pence',oninput:e=>{const p=Number(e.target.value);if(p>=0&&p<=100){u[1]=Math.round(p*10);draw()}}})),E('td',{id:'for-'+k}))))
let page=0;const act=(k,label,what)=>E('button',{type:'button',onclick:()=>{add(k,what());draw()}},label)
$('acts').append(act('page','Open a page',()=>PAGES[page++%PAGES.length]),act('press','Press a button',()=>'copy'),act('file','Send a file',()=>'In a picture'),act('secret','Send a password',()=>'As a picture'),act('card','Make a card',()=>'Birthday'),act('tool','Use a tool',()=>'Photo details'),act('ask','Ask Send',()=>'About sending'),act('got','Open what somebody sent',()=>'A picture that somebody sent you'),E('button',{type:'button',onclick:()=>{gone+=Math.max(0,left()+270);draw()}},'Jump to below zero'))
$('pay').onclick=()=>{paid+=5000;$('paid').textContent='In this draft, £5.00 is added at once. On Send you would pay at Stripe. Once: nothing renews.';draw()}
$('clear').onclick=()=>{gone+=used();log=[];draw();$('clear').focus()}
$('change').onclick=()=>{changing=!changing;edit='';$('sent').textContent='';draw()}
$('save').onclick=()=>{const a=E('a',{download:'my-usage-on-send-made-up.json',href:URL.createObjectURL(new Blob([JSON.stringify({left_pence:left()/10,list:log.map(x=>({when:new Date(x.at).toISOString(),unit:x.kind,what:x.what,pence:cost(x)/10}))},null,1)],{type:'application/json'}))});a.click()}
$('drive').onclick=()=>{$('drove').textContent='In this draft nothing goes to Google. On Send it would go into your own Drive, and Google could read it.'}
const tabs=[...document.querySelectorAll('[role=tab]')],show=(t,f)=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$(x.getAttribute('aria-controls')).hidden=!on});if(f)t.focus()}
tabs.forEach((t,i)=>{t.onclick=()=>show(t);t.onkeydown=e=>{const m={ArrowRight:1,ArrowLeft:-1}[e.key];if(m)show(tabs[(i+m+tabs.length)%tabs.length],1)}});show(tabs[0]);draw()
'''
pathlib.Path(__file__).with_name('index.html').write_text(f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{T}</title>
<meta name="description" content="{W}">
{og}{tw}<link rel="canonical" href="{U}">
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
<style>{CSS}[hidden]{{display:none!important}}</style>
</head>
<body>{BODY}<script>{JS}</script>
</body>
</html>
''')
