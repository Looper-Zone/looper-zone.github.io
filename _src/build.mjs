// Run: node _src/build.mjs. Builds every page of the site.
import fs from 'node:fs';import{createHash}from'node:crypto';import path from 'node:path';import{fileURLToPath}from'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),cfg=JSON.parse(fs.readFileSync(path.join(root,'_src/site.json')));
const cat=fs.readFileSync(path.join(root,'_src/cat.js'),'utf8'),{catSVG,LZ}=new Function(cat+';return{catSVG,LZ}')();
const HOOD=['#1c1d21','#3a3d44','#ffffff'],lz=`<svg viewBox="80 95 840 1065" fill="currentColor" aria-hidden="true"><path d="${LZ}"/></svg>`;
const ver=createHash('sha256').update(fs.readFileSync(path.join(root,'_src/style.css'))).digest('hex').slice(0,8); // a new address after each style change, so browsers do not show the old look
const S={instagram:['Instagram','<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3"/><path d="M16.500 7.500v.01"/>'],youtube:['YouTube','<rect x="2.500" y="5.500" width="19" height="13" rx="4"/><path d="M10 9.500l5 2.500-5 2.500z"/>'],x:['X','<path d="M4 4l11.700 16H20L8.300 4zM4 20l6.800-6.800M13.200 10.800L20 4"/>']};
const soc=`<div class="soc">${Object.keys(S).filter(k=>cfg[k]).map(k=>`<a href="${cfg[k]}" aria-label="Looper Zone on ${S[k][0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${S[k][1]}</svg></a>`).join('')}</div>`;
const pet=(m,hold)=>`<button class="pet" aria-label="Pat Loopy the cat">${catSVG(m,HOOD,'',hold)}</button>`;
const phone=(r,n,alt,lazy)=>`<div class="phone"><img src="${r}assets/${n}.webp" width="780" height="1600" alt="${alt}"${lazy?' loading="lazy"':''}></div>`;
const page=(file,r,title,desc,share,body)=>{const url=cfg.base+file.replace(/index\.html$/,'');
  const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#f0f1f3">
<link rel="canonical" href="${url}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${cfg.base}assets/${share}.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/lz.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${r}assets/lz-180.png"><link rel="preload" href="${r}assets/fredoka-500.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${r}assets/style.css?v=${ver}"></head><body>
<header class="w top"><a class="brand" href="${r||'./'}">${lz}Looper Zone</a>${soc}</header>
<main class="w">${body}</main>
<footer><div class="w"><div>${apps.map(a=>`<a class="t" href="${r}${a.id}/">${a.name}</a>`).join('')}<a class="t" href="${r}privacy.html">Privacy</a></div>${soc}</div></footer>
<script>document.querySelectorAll('.pet').forEach(b=>b.onclick=()=>{b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');setTimeout(()=>b.classList.remove('hop'),1800)});
if(/Android/.test(navigator.userAgent))document.documentElement.classList.add('on-android');
if(/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)){document.documentElement.classList.add('on-ios');document.querySelectorAll('[data-ios]').forEach(a=>{a.href=a.dataset.ios;a.textContent=a.dataset.label;a.removeAttribute('download')})}</script></body></html>`;
  fs.writeFileSync(path.join(root,file),html)};
// apps.json holds everything about each app. "apk" is the download link of the signed app. On an iPhone the button leads to the iPhone steps instead.
const apps=JSON.parse(fs.readFileSync(path.join(root,'_src/apps.json')));
const dl=(a,r)=>`<a class="btn" href="${a.apk}" data-ios="${r}${a.id}/#iphone" data-label="Get it on iPhone">Download for Android</a>`;
// The first app gets the big card. Every other app gets a tile below it.
const shelf=a=>`<section class="shelf" id="apps"><div class="txt"><div class="id"><img class="icon" src="assets/${a.id}.svg" width="72" height="72" alt=""><h2>${a.name}<small>Android and iPhone</small></h2></div><p>${a.line}</p><div class="btns">${dl(a,'')}<a class="btn alt" href="${a.id}/">Learn more</a></div></div>
<div class="show"><div class="sunny"></div>${phone('',a.shot,a.alt)}${pet(1,a.hold)}</div></section>`;
const tile=a=>`<a class="tile" href="${a.id}/"><span class="pic"><img src="assets/${a.id}.svg" width="96" height="96" alt=""></span><h2>${a.name}</h2><p>${a.line}</p><span class="get">Get the app</span></a>`;
const next=`<div class="next"><h2>More apps are on the way</h2><p>Is there an app you use that is full of ads, or asks you to pay for simple things? <a href="${cfg.instagram}">Tell us on Instagram</a> and we may build it next.</p></div>`;
page('index.html','','Looper Zone: free apps with no ads','Free everyday apps with no ads, no login and no hidden charges: Habit Planner, Money and PDF Tools, for Android and iPhone.','share',`
<section class="hero"><h1>Free apps that stay out of your way</h1><p>No ads, no login, no hidden charges.</p></section>
${shelf(apps[0])}
<section class="more">${apps.slice(1).map(tile).join('')}${next}</section>
<section class="why"><h2>How can it be free?</h2><div><p>Our apps run fully on your phone. What you type or open in them is never sent to us, so we have no big servers to pay for.</p><p>That is why we don't need ads, accounts or subscriptions.</p></div></section>`);
for(const a of apps)page(a.id+'/index.html','../',a.title,a.desc,'share-'+a.id,`
<section class="app"><div><div class="id"><img class="icon" src="../assets/${a.id}.svg" width="72" height="72" alt=""><h1>${a.name}</h1></div><p class="lead">${a.lead}</p><div class="btns">${dl(a,'../')}<a class="btn alt" href="#iphone">Use it on iPhone</a></div><p class="meta">Version ${a.version}. ${a.size}. Android 8 or newer.</p></div>
<div class="stagebox">${phone('../',...a.hero)}${pet(2,a.hold)}</div></section>
<section class="sec"><h2>What you can do with it</h2><div class="shots">
${a.shots.map(([n,alt,b,t])=>`<figure>${phone('../',n,alt,1)}<figcaption><b>${b}</b>${t}</figcaption></figure>`).join('\n')}</div></section>
<section class="sec" id="install"><h2>How to install</h2><div class="how"><div id="android"><h3>Android</h3><ol><li>Tap the download button and open the file.</li><li>If your phone asks, allow your browser to install apps.</li><li>Tap Install, then open ${a.name}.</li></ol><a class="btn" href="${a.apk}">Download for Android</a><p class="n">Android may show a warning because the app comes from our website and not from the Play Store.</p></div>
<div id="iphone"><h3>iPhone</h3><ol><li>Open the app in Safari with the button below.</li><li>Tap the Share button, then Add to Home Screen.</li><li>Open it from your home screen. It works without internet.</li></ol><a class="btn" href="app/">Open the app</a><p class="n">${a.iphone}</p></div></div></section>
<section class="sec"><h2>Questions</h2><div class="faq">${a.faq.map(([q,t])=>`
<details><summary>${q}</summary><p>${t}</p></details>`).join('')}</div></section>
<section class="sec"><h2>More free apps</h2><div class="more two">${apps.filter(x=>x!==a).map(x=>tile(x).replace(`href="${x.id}/"`,`href="../${x.id}/"`).replace('src="assets/','src="../assets/')).join('')}</div></section>`);
page('privacy.html','','Privacy: Looper Zone','What Looper Zone apps and this website do with your data.','share',`<article class="doc"><h1>Privacy</h1><p>Our apps do not collect your data. This page explains what that means for each app.</p>
${apps.map(a=>`<h2 id="${a.id}">${a.name}</h2>${a.privacy.map(t=>`<p>${t}</p>`).join('')}`).join('\n')}
<h2>Phone backups</h2><p>On Android, your phone may include data from ${apps.filter(a=>a.backup).map(a=>a.name).join(' and ')} in its own backup to your Google account, if you have turned that on in your phone settings. A backup file you save yourself goes only where you choose to save it.</p>
<h2>This website</h2><p>We do not use cookies or tracking here. The site is hosted on GitHub Pages, and GitHub may record visitor IP addresses for security.</p>
<h2>Contact</h2><p>Questions? <a href="${cfg.instagram}">Message us on Instagram</a>.</p></article>`);
fs.copyFileSync(path.join(root,'_src/style.css'),path.join(root,'assets/style.css'));
