// Run: node _src/build.mjs. Builds every page of the site.
import fs from 'node:fs';import{createHash}from'node:crypto';import path from 'node:path';import{fileURLToPath}from'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),cfg=JSON.parse(fs.readFileSync(path.join(root,'_src/site.json')));
const cat=fs.readFileSync(path.join(root,'_src/cat.js'),'utf8'),{catSVG,LZ}=new Function(cat+';return{catSVG,LZ}')();
const HOOD=['#1c1d21','#3a3d44','#ffffff'],lz=`<svg viewBox="80 95 840 1065" fill="currentColor" aria-hidden="true"><path d="${LZ}"/></svg>`;
const ver=createHash('sha256').update(fs.readFileSync(path.join(root,'_src/style.css'))).update(fs.readFileSync(path.join(root,'_src/reviews.js'))).digest('hex').slice(0,8); // a new address after each style change, so browsers do not show the old look
const S={instagram:['Instagram','<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3"/><path d="M16.500 7.500v.01"/>'],youtube:['YouTube','<rect x="2.500" y="5.500" width="19" height="13" rx="4"/><path d="M10 9.500l5 2.500-5 2.500z"/>'],x:['X','<path d="M4 4l11.700 16H20L8.300 4zM4 20l6.800-6.800M13.200 10.800L20 4"/>']};
const soc=`<div class="soc">${Object.keys(S).filter(k=>cfg[k]).map(k=>`<a href="${cfg[k]}" aria-label="Looper Zone on ${S[k][0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${S[k][1]}</svg></a>`).join('')}</div>`;
const pet=(m,hold)=>`<button class="pet" aria-label="Pat Loopy the cat">${catSVG(m,HOOD,'',hold)}</button>`;
const phone=(r,n,alt,lazy)=>`<div class="phone"><img src="${r}assets/${n}.webp" width="780" height="1600" alt="${alt}"${lazy?' loading="lazy"':''}></div>`;
const page=(file,r,title,desc,share,body)=>{const url=cfg.base+file.replace(/index\.html$/,'');
  const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#f0f1f3">
<link rel="canonical" href="${url}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${cfg.base}assets/${share}.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/lz.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${r}assets/lz-180.png"><link rel="preload" href="${r}assets/fredoka-500.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${r}assets/style.css?v=${ver}"></head><body>
<header class="w top"><a class="brand" href="${r||'./'}">${lz}Looper Zone</a><div class="nav">${RV?`<a class="t" href="${r}reviews.html"${file==='reviews.html'?' aria-current="page"':''}>Reviews</a>`:''}${soc}</div></header>
<main class="w">${body}</main>
<footer><div class="w"><div>${apps.map(a=>`<a class="t" href="${r}${a.id}/">${a.name}</a>`).join('')}${RV?`<a class="t" href="${r}reviews.html">Reviews</a>`:''}<a class="t" href="${r}privacy.html">Privacy</a></div>${soc}</div></footer>
<script>document.querySelectorAll('.pet').forEach(b=>b.onclick=()=>{b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');setTimeout(()=>b.classList.remove('hop'),1800)});
if(/Android/.test(navigator.userAgent))document.documentElement.classList.add('on-android');
else if(!/iPhone|iPad|iPod/.test(navigator.userAgent)&&navigator.maxTouchPoints<2&&matchMedia('(pointer: fine)').matches)document.querySelectorAll('[data-desk]').forEach(a=>{a.href=a.dataset.desk;a.textContent=a.dataset.deskLabel;if(a.dataset.deskName)a.setAttribute('aria-label',a.dataset.deskName)});
if(/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)){document.documentElement.classList.add('on-ios');document.querySelectorAll('[data-ios]').forEach(a=>{a.href=a.dataset.ios;a.textContent=a.dataset.label;if(a.dataset.name)a.setAttribute('aria-label',a.dataset.name);a.removeAttribute('download')})}</script>${cfg.counter?`<script data-goatcounter="https://${cfg.counter}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`:''}</body></html>`;
  fs.writeFileSync(path.join(root,file),html)};
// apps.json holds everything about each app. "apk" is the download link of the signed app. On an iPhone the button leads to the iPhone steps instead.
const apps=JSON.parse(fs.readFileSync(path.join(root,'_src/apps.json')));
const dl=(a,r)=>`<a class="btn" href="${a.apk}" data-ios="${r}${a.id}/#iphone" data-label="Get it on iPhone" data-desk="${r}${a.id}/app/" data-desk-label="Use it on this computer">Download for Android</a>`;
// Every app gets the same card: a row on phones, a tall card on wide screens. The whole card opens the app's page, the button downloads.
const card=(a,r)=>`<div class="card"><span class="pic"><img src="${r}assets/${a.id}.svg" width="96" height="96" alt=""></span><div class="tx"><h2><a href="${r}${a.id}/">${a.name}</a></h2><p>${a.line}</p></div><a class="btn" href="${a.apk}" data-ios="${r}${a.id}/#iphone" data-label="Get it" data-desk="${r}${a.id}/app/" data-desk-label="Open" data-desk-name="Open ${a.name} on this computer" aria-label="Download ${a.name} for Android" data-name="Get ${a.name} on iPhone">Download</a></div>`;
// Reviews: site.json "reviews" is the web address of the Google script in _src/reviews.gs. While it is empty, the form is left out. "--reviews" builds it anyway, to look at.
const RV=cfg.reviews||(process.argv.includes('--reviews')?'https://script.google.com/macros/s/DEMO/exec':'');
const starPath='M12 3.200l2.700 5.600 6.100.850-4.450 4.250 1.100 6.050L12 17l-5.450 2.950 1.100-6.050L3.200 9.650l6.100-.850z';
const reviews=(r,only,all)=>!RV?'':`<section class="sec rv" id="reviews" data-url="${RV}" data-app="${only?only.id:''}"${all?' data-all':''}>${all?`<h1>Reviews</h1><p class="rv-sub">What people say, good and bad.</p><div class="rv-tabs" role="group" aria-label="Show reviews of">${[['','All apps'],...apps.map(a=>[a.id,a.name])].map(([k,n])=>`<button type="button" data-tab="${k}" aria-pressed="${!k}">${n}</button>`).join('')}</div><p class="rv-msg" aria-live="polite">Loading reviews...</p>`:'<h2 class="rv-h" hidden>What people say</h2>'}<div class="rvs" hidden></div>${all?'':`<a class="btn alt rv-all" href="${r}reviews.html" hidden>See all reviews</a>`}
<div class="rv-box" id="write"><div class="rv-in"><h2>${only?'Tried '+only.name+'?':'Tried one of our apps?'}</h2><p>Tell us what is good and what is not. Loopy reads every one.</p>${catSVG(1,HOOD,'','page')}</div>
<form novalidate>${only?`<input type="hidden" name="app" value="${only.id}">`:`<fieldset><legend>Which app?</legend><div class="rv-apps">${apps.map(a=>`<label><input type="radio" name="app" value="${a.id}" data-name="${a.name}"><span><img src="${r}assets/${a.id}.svg" width="40" height="40" alt="">${a.name}</span></label>`).join('')}</div></fieldset>`}
<fieldset><legend>How is it?</legend><div class="rv-st">${[5,4,3,2,1].map(n=>`<input type="radio" name="stars" value="${n}" id="st${n}" aria-label="${n} ${n===1?'star':'stars'}"><label for="st${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${starPath}"/></svg></label>`).join('')}</div><span class="rv-w" aria-live="polite"></span></fieldset>
<label class="rv-l" for="rvt">Your review</label><textarea id="rvt" name="text" rows="4" maxlength="500"></textarea>
<label class="rv-l" for="rvn">Your name (optional)</label><input id="rvn" name="name" maxlength="30" autocomplete="given-name">
<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="rv-x">
<p class="rv-err" role="alert"></p><button class="btn">Send review</button><p class="rv-n">We may show your name and review on this website. <a href="${r}privacy.html#reviews">How we keep it</a></p></form>
<div class="rv-ok" tabindex="-1" hidden>${catSVG(2,HOOD,'')}<h2>Thank you!</h2><p>We got it. Good reviews and bad ones both help us make the app better.</p><button class="btn alt rv-more" type="button">Write another</button></div></div></section><script defer src="${r}assets/reviews.js?v=${ver}"></script>`;
const next=`<div class="next"><h2>More apps are on the way</h2><p>Is there an app you use that is full of ads, or asks you to pay for simple things? <a href="${cfg.instagram}">Tell us on Instagram</a> and we may build it next.</p></div>`;
page('index.html','','Looper Zone: free apps with no ads','Free everyday apps with no ads, no login and no hidden charges: Habit Planner, Money and PDF Tools, for Android, iPhone and computers.','share',`
<section class="hero"><div><h1>Free apps that stay out of your way</h1><p>No ads, no login, no hidden charges.</p></div><div class="sit"><i></i>${pet(1)}</div></section>
<section class="cards" id="apps">${apps.map(a=>card(a,'')).join('')}</section>
${next}
<section class="why"><h2>How can it be free?</h2><div><p>Our apps run fully on your own phone or computer. What you type or open in them is never sent to us, so we have no big servers to pay for.</p><p>That is why we don't need ads, accounts or subscriptions.</p></div></section>
${reviews('')}`);
for(const a of apps)page(a.id+'/index.html','../',a.title,a.desc,'share-'+a.id,`
<section class="app"><div><div class="id"><img class="icon" src="../assets/${a.id}.svg" width="72" height="72" alt=""><h1>${a.name}</h1></div><p class="lead">${a.lead}</p><div class="btns">${dl(a,'../')}<a class="btn alt" href="#iphone" data-desk="#install" data-desk-label="Get it on your phone">Use it on iPhone</a></div><p class="meta">Version ${a.version}. ${a.size}. Android 8 or newer.</p></div>
<div class="stagebox">${phone('../',...a.hero)}${pet(2,a.hold)}</div></section>
<section class="sec"><h2>What you can do with it</h2><div class="shots">
${a.shots.map(([n,alt,b,t])=>`<figure>${phone('../',n,alt,1)}<figcaption><b>${b}</b>${t}</figcaption></figure>`).join('\n')}</div></section>
<section class="sec" id="install"><h2>How to install</h2><div class="how"><div id="android"><h3>Android</h3><ol><li>Tap the download button and open the file.</li><li>If your phone asks, allow your browser to install apps.</li><li>Tap Install, then open ${a.name}.</li></ol><a class="btn" href="${a.apk}">Download for Android</a><p class="n">Android may show a warning because the app comes from our website and not from the Play Store.</p></div>
<div id="iphone"><h3>iPhone</h3><ol><li>Open the app in Safari with the button below.</li><li>Tap the three dots, then Share, then Add to Home Screen. On older iPhones the Share button is at the bottom of the screen.</li><li>Open it from your home screen. It works without internet.</li></ol><a class="btn" href="app/">Open the app</a><p class="n">${a.iphone}</p></div>
<div id="computer"><h3>Windows and Mac</h3><ol><li>Open the app in Chrome, Edge or Safari with the button below.</li><li>Click Install at the top of the app. In Safari, open the File menu and choose Add to Dock.</li><li>Open it like any other app. It works without internet.</li></ol><a class="btn" href="app/">Open the app</a><p class="n">${a.computer}</p></div></div></section>
<section class="sec"><h2>Questions</h2><div class="faq">${a.faq.map(([q,t])=>`
<details><summary>${q}</summary><p>${t}</p></details>`).join('')}</div></section>
${reviews('../',a)}
<section class="sec"><h2>More free apps</h2><div class="cards">${apps.filter(x=>x!==a).map(x=>card(x,'../')).join('')}</div></section>`);
if(RV)page('reviews.html','','Reviews: Looper Zone','What people say about Habit Planner, Money and PDF Tools. Write your own review, no login needed.','share',reviews('',null,true));
page('privacy.html','','Privacy: Looper Zone','What Looper Zone apps and this website do with your data.','share',`<article class="doc"><h1>Privacy</h1><p>Our apps do not collect your data. This page explains what that means for each app.</p>
${apps.map(a=>`<h2 id="${a.id}">${a.name}</h2>${a.privacy.map(t=>`<p>${t}</p>`).join('')}`).join('\n')}
<h2>iPhone and computer</h2><p>There the apps run in your browser. What you save stays in that browser on that device, and it is gone if you clear the browser's data.</p>
<h2>Phone backups</h2><p>On Android, your phone may include data from ${apps.filter(a=>a.backup).map(a=>a.name).join(' and ')} in its own backup to your Google account, if you have turned that on in your phone settings. A backup file you save yourself goes only where you choose to save it.</p>
${RV?`<h2 id="reviews">Reviews</h2><p>When you send a review on this website, we keep the app, your stars, your words, the date and the name you typed in a Google Sheet that belongs to Looper Zone. We do not ask for your email or phone number. We may show the review with that name on this website. To remove it, message us on Instagram.</p><p>The review part of our pages is loaded from Google, and Google may record visitor IP addresses for security.</p>`:''}
<h2>This website</h2><p>We do not use cookies here.${cfg.counter?` We count visits with <a href="https://www.goatcounter.com/help/privacy">GoatCounter</a>, so we know how many people come and which pages they open. It keeps the page, the link you came from, the type of browser and system, the screen width, the language and the country or region. It does not keep your IP address, and we cannot see who you are. Only this website is counted, not the apps.`:''}</p><p>The site is hosted on GitHub Pages, and GitHub may record visitor IP addresses for security.</p>
<h2>Contact</h2><p>Questions? <a href="${cfg.instagram}">Message us on Instagram</a>.</p></article>`);
fs.copyFileSync(path.join(root,'_src/style.css'),path.join(root,'assets/style.css'));
fs.copyFileSync(path.join(root,'_src/reviews.js'),path.join(root,'assets/reviews.js'));
