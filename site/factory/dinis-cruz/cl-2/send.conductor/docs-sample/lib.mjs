import { createRequire } from 'node:module'
const { chromium, devices } = createRequire('/opt/node22/lib/node_modules/')( 'playwright')
export const B='http://127.0.0.1:8084'
export async function open(){ const b=await chromium.launch({args:['--proxy-server=http://127.0.0.1:9','--proxy-bypass-list=127.0.0.1']}); const c=await b.newContext({...devices['iPhone 14'],defaultBrowserType:undefined,acceptDownloads:true}); const out=[]; await c.route('**/*',r=>{const u=r.request().url(); if(u.startsWith(B)||/^(data|blob):/.test(u))return r.continue(); out.push(u.slice(0,80)); return r.abort()}); return {b,c,out} }
