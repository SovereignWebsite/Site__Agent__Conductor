// usage: node shoot.js <dir-with-mock.html>  -> 390/1280 light/dark full + light folds, and measures JSON
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const dir=path.resolve(process.argv[2]);const b=await chromium.launch();const out={};
for(const w of [390,1280]){for(const s of ['light','dark']){
 const vh=w==390?844:800;const p=await b.newPage({viewport:{width:w,height:vh},colorScheme:s,deviceScaleFactor:1});
 const reqs=[];p.on('request',r=>{if(!r.url().startsWith('file:'))reqs.push(r.url())});
 await p.goto('file://'+dir+'/mock.html');await p.waitForTimeout(200);
 await p.screenshot({path:`${dir}/${w}-${s}.png`,fullPage:true});
 if(s=='light'){await p.screenshot({path:`${dir}/${w}-light-fold.png`});
  out[w]=await p.evaluate(vh=>{const L=document.querySelector('[data-lead]');const H=document.documentElement;
   const hb=Math.max(...[...document.querySelectorAll('body > nav.ptsb, body > header')].map(e=>e.getBoundingClientRect().bottom+scrollY));const pic=[...document.querySelectorAll('main svg, main img')].map(e=>e.getBoundingClientRect()).filter(r=>r.width>40&&r.height>40).map(r=>r.top+scrollY).sort((a,b)=>a-b)[0];return {header_bottom_px:Math.round(hb),first_picture_top_px:pic!=null?Math.round(pic):null,lead_story_top_px:L?Math.round(L.getBoundingClientRect().top+scrollY):null,page_height_screens:+(H.scrollHeight/vh).toFixed(1),side_scroll:H.scrollWidth>H.clientWidth,scripts:document.scripts.length}},vh);
  out[w].external_requests=reqs.length;}
 await p.close();}}
out.html_kb=+(fs.statSync(dir+'/mock.html').size/1024).toFixed(1);
console.log(JSON.stringify(out));await b.close();})();
