// SITE=<a built checkout of the site> SEND_API=<the API> OUT=<an empty folder> node run.mjs
const M = await import(process.env.SITE + '/tests/browser.mjs')
import { writeFileSync, readdirSync, readFileSync } from 'node:fs'; import { execFileSync } from 'node:child_process'
const d = process.env.OUT, HERE = import.meta.dirname
await M.start(); const v=await M.visitor({viewport:{width:1280,height:900}}); await v.context.addInitScript(()=>{try{localStorage.setItem('send.sgit.ai.first.test','1')}catch{}}); const {page}=v
await M.go(page,'/'); await page.waitForSelector('#your-key[data-state=ready]',{timeout:20000})
const b=await page.evaluate(async()=>{const i=document.querySelector('#k-pic'),c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);return c.toDataURL('image/png').split(',')[1]})
writeFileSync(d+'/card.png',Buffer.from(b,'base64')); const want=await page.evaluate(()=>btoa(String.fromCharCode(...sendFirst.card())))
execFileSync('python3',[HERE+'/shoot.py',d])
const out={},files=readdirSync(d).filter(f=>/#\d\.jpg$/.test(f)).sort(),p2=await v.context.newPage();await M.go(p2,'/');
const one=async(pg,f)=>{const r=await pg.evaluate(async([b,w])=>{const f=new File([Uint8Array.from(atob(b),c=>c.charCodeAt(0))],'x',{type:'image/jpeg'});try{const g=await (await import('/assets/app/picture.js')).inPicture(f);return g.card&&btoa(String.fromCharCode(...g.card))===w?'READ':'OTHER'}catch(e){return e.code||e.message}},[readFileSync(d+'/'+f).toString('base64'),want]);(out[f.split('#')[0]]??=[]).push(r)}
await Promise.all([page,p2].map(async pg=>{while(files.length)await one(pg,files.shift())}));for(const[k,x]of Object.entries(out).sort())console.log(k.padEnd(24),x.filter(y=>y==='READ').length+' of '+x.length,x.filter(y=>y!=='READ').join(' '));process.exit(0)
