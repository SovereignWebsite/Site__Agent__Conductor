import {open,B} from './lib.mjs'
import {readFileSync} from 'node:fs'
const {b,c,out}=await open(); const p=await c.newPage(); p.setDefaultTimeout(15000); p.on('pageerror',e=>console.log('ERR',e.message))
const file={name:'trip-to-lisbon.pdf',mimeType:'application/pdf',buffer:readFileSync('trip.pdf')}
const shot=async(pg,n,at)=>{if(at)await pg.evaluate(s=>{const e=document.querySelector(s);if(e){const y=e.getBoundingClientRect().top+scrollY-110;scrollTo(0,y)}},at);await pg.waitForTimeout(900);await pg.screenshot({path:`w${n}.png`});console.log(n,pg.url().replace(B,''))}
const list=async pg=>console.log(await pg.evaluate(()=>[...document.querySelectorAll('button,a,h1,h2,h3,p')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.top>-50&&r.top<1100&&e.getClientRects().length}).map(e=>e.tagName+'#'+e.id+' '+e.textContent.trim().replace(/\s+/g,' ').slice(0,90)).slice(0,45).join('\n')))
await p.goto(B+'/'); await p.waitForTimeout(1500); await shot(p,1)
const [fc]=await Promise.all([p.waitForEvent('filechooser'),p.click('#m-file')]); await fc.setFiles(file); await p.waitForTimeout(2000)
await p.getByText('In a picture',{exact:true}).first().click(); await shot(p,2); 
console.log('go:',await p.innerText('#go')); await p.click('#go'); await p.waitForTimeout(6000); await shot(p,3); await list(p)

const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#give-save')]); console.log('saved',dl.suggestedFilename()); await dl.saveAs('got.webp'); await shot(p,4); await list(p)
const two=await open(), q=await two.c.newPage(); q.setDefaultTimeout(15000)
await q.goto(B+'/open/'); await q.waitForTimeout(1500); await shot(q,5); await list(q)
await q.setInputFiles('#open-picture','got.webp'); await q.waitForTimeout(4000); await shot(q,6); await list(q); await q.screenshot({path:'w6full.png',fullPage:true})
console.log([...new Set(out.concat(two.out))]); await two.b.close(); await b.close()
