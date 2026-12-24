// Run: node _src/build.mjs. Builds every page of the site.
import fs from 'node:fs';import path from 'node:path';import{fileURLToPath}from'node:url';
const demo=process.argv.includes('--demo');
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),cfg=JSON.parse(fs.readFileSync(path.join(root,'_src/site.json')));
const cat=fs.readFileSync(path.join(root,'_src/cat.js'),'utf8'),{catSVG,LZ}=new Function(cat+';return{catSVG,LZ}')();
const HOOD=['#1c1d21','#3a3d44','#ffffff'],lz=`<svg viewBox="80 95 840 1065" fill="currentColor" aria-hidden="true"><path d="${LZ}"/></svg>`;
const S={instagram:['Instagram','<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3"/><path d="M16.500 7.500v.01"/>'],youtube:['YouTube','<rect x="2.500" y="5.500" width="19" height="13" rx="4"/><path d="M10 9.500l5 2.500-5 2.500z"/>'],x:['X','<path d="M4 4l11.700 16H20L8.300 4zM4 20l6.800-6.800M13.200 10.800L20 4"/>']};
const soc=`<div class="soc">${Object.keys(S).filter(k=>cfg[k]).map(k=>`<a href="${cfg[k]}" aria-label="Looper Zone on ${S[k][0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${S[k][1]}</svg></a>`).join('')}</div>`;
const pet=m=>`<button class="pet" aria-label="Pat Loopy the cat">${catSVG(m,HOOD,'')}</button>`;
const phone=(r,n,alt,lazy)=>`<div class="phone"><img src="${r}assets/${n}.webp" width="780" height="1600" alt="${alt}"${lazy?' loading="lazy"':''}></div>`;
const page=(file,r,title,desc,body)=>{const url=cfg.base+file.replace(/index\.html$/,'');
  const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#f0f1f3">
<link rel="canonical" href="${url}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${cfg.base}assets/share.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/lz.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${r}assets/lz-180.png"><link rel="preload" href="${r}assets/fredoka-500.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${r}assets/style.css"></head><body>
<header class="w top"><a class="brand" href="${r||'./'}">${lz}Looper Zone</a>${soc}</header>
<main class="w">${body}</main>
<footer><div class="w"><div><a class="t" href="${r}habit-planner/">Habit Planner</a><a class="t" href="${r}privacy.html">Privacy</a></div>${soc}</div></footer>
<script>document.querySelectorAll('.pet').forEach(b=>b.onclick=()=>{b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');setTimeout(()=>b.classList.remove('hop'),1800)});
if(/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))document.querySelectorAll('[data-ios]').forEach(a=>{a.href=a.dataset.ios;a.textContent=a.dataset.label;a.removeAttribute('download')})</script></body></html>`;
  fs.writeFileSync(path.join(root,file),html)};
// site.json: set "apk" to true once habit-planner/habit-planner.apk is signed and uploaded
const dl=(r,c='')=>!cfg.apk?`<a class="btn" href="${r}habit-planner/#iphone">Use it on iPhone</a>`:`<a class="btn ${c}" href="${r}habit-planner/habit-planner.apk" download data-ios="${r}habit-planner/#iphone" data-label="Get it on iPhone">Download for Android</a>`;
// The first app in apps.json gets the big card. Every other app gets a tile below it.
const apps=JSON.parse(fs.readFileSync(path.join(root,'_src/apps.json')));
if(demo)apps.push(...JSON.parse(fs.readFileSync(path.join(root,'_src/demo-apps.json'))));
const shelf=a=>`<section class="shelf" id="apps"><div class="txt"><div class="id"><img class="icon" src="assets/${a.id}.svg" width="72" height="72" alt=""><h2>${a.name}<small>${cfg.apk?a.for:'On iPhone now, Android soon'}</small></h2></div><p>${a.line}</p><div class="btns">${dl('')}<a class="btn alt" href="${a.id}/">Learn more</a></div></div>
<div class="show"><div class="sunny"></div>${phone('',a.shot,a.alt)}${pet(1)}</div></section>`;
const tile=a=>`<a class="tile" href="${a.id}/"><span class="pic"><img src="assets/${a.id}.svg" width="96" height="96" alt=""></span><h2>${a.name}</h2><p>${a.line}</p><span class="get">Get ${a.name}</span></a>`;
const next=`<div class="next"><h2>The next app is on the way</h2><p>Is there an app you use that is full of ads, or asks you to pay for simple things? <a href="${cfg.instagram}">Tell us on Instagram</a> and we may build it next.</p></div>`;
page(demo?'demo.html':'index.html','','Looper Zone: free apps with no ads','Free everyday apps with no ads, no login and no hidden charges. Start with Habit Planner for Android and iPhone.',`
<section class="hero"><h1>Free apps that stay out of your way</h1><p>No ads, no login, no hidden charges.</p></section>
${shelf(apps[0])}
${apps.length>1?`<section class="more">${apps.slice(1).map(tile).join('')}${next}</section>`:next}
<section class="why"><h2>How can it be free?</h2><div><p>Our apps run fully on your phone. Your habits and tasks are never sent to us, so we have no big servers to pay for.</p><p>That is why we don't need ads, accounts or subscriptions.</p></div></section>`);
page('habit-planner/index.html','../','Habit Planner: free habit tracker, no ads','A free habit planner with a study timer, to-do list and reminders. No ads, no login. For Android and iPhone.',`
<section class="app"><div><div class="id"><img class="icon" src="../assets/habit-planner.svg" width="72" height="72" alt=""><h1>Habit Planner</h1></div><p class="lead">Habits you do every day, tasks you do once, and a cat who cheers for both.</p><div class="btns">${cfg.apk?dl('../')+'<a class="btn alt" href="#iphone">Use it on iPhone</a>':'<a class="btn" href="app/">Try it in your browser</a><a class="btn alt" href="#iphone">Add it to iPhone</a>'}</div><p class="meta">${cfg.apk?`Version ${cfg.version}. Under 1 MB. Android 8 or newer.`:'The Android app is coming soon.'}</p></div>
<div class="stagebox">${phone('../','habits-dark','The Habits screen in dark mode')}${pet(2)}</div></section>
<section class="sec"><h2>What you can do with it</h2><div class="shots">
<figure>${phone('../','habits','Habits grouped by morning and night, each with a progress ring',1)}<figcaption><b>Follow a routine</b>Tick a habit, count glasses of water or run a study timer.</figcaption></figure>
<figure>${phone('../','tasks','Tasks grouped into today, tomorrow and later',1)}<figcaption><b>Clear your tasks</b>Add a day, a reminder, a star or a checklist.</figcaption></figure>
<figure>${phone('../','progress','A month calendar with finished days marked',1)}<figcaption><b>See your month</b>Streaks, perfect days and total study hours.</figcaption></figure>
<figure>${phone('../','themes','The settings screen with six colour themes',1)}<figcaption><b>Make it yours</b>Six themes, light or dark, and a cat you can name.</figcaption></figure></div></section>
<section class="sec" id="install"><h2>How to install</h2><div class="how"><div id="android"><h3>Android</h3>${cfg.apk?`<ol><li>Tap the download button and open the file.</li><li>If your phone asks, allow your browser to install apps.</li><li>Tap Install, then open Habit Planner.</li></ol><a class="btn" href="habit-planner.apk" download>Download for Android</a><p class="n">Android may show a warning because the app comes from our website and not from the Play Store.</p>`:`<p class="n" style="font-size:17px">The Android app, with reminders, is almost ready. The download will be on this page.</p><a class="btn alt" href="${cfg.instagram}">Follow us on Instagram</a>`}</div>
<div id="iphone"><h3>iPhone</h3><ol><li>Open the app in Safari with the button below.</li><li>Tap the Share button, then Add to Home Screen.</li><li>Open it from your home screen. It works without internet.</li></ol><a class="btn" href="app/">Open the app</a><p class="n">Reminders do not work on iPhone. Everything else does.</p></div></div></section>
<section class="sec"><h2>Questions</h2><div class="faq">
<details><summary>Do I have to pay for anything?</summary><p>No. Every feature is free, and there are no ads.</p></details>
<details><summary>Where is my data kept?</summary><p>Only on your phone. We cannot see it. This also means we cannot bring it back if you lose your phone, so save a backup from Settings now and then.</p></details>
<details><summary>How do I get a new version?</summary><p>Come back to this page, download the new file and install it over the old one. Your habits stay as they are.</p></details>
<details><summary>My reminders do not ring. What can I do?</summary><p>Allow notifications for Habit Planner. On some phones, such as Xiaomi, Vivo, Oppo and Realme, also turn off battery saving for the app.</p></details></div></section>`);
page('privacy.html','','Privacy: Looper Zone','What Looper Zone apps and this website do with your data.',`<article class="doc"><h1>Privacy</h1><p>Our apps do not collect your data. This page explains what that means.</p>
<h2>Habit Planner</h2><p>Your habits, tasks and settings are saved on your phone. The app has no ads, no login and no tracking, and it does not send your data to us or to anyone else.</p><p>On Android, your phone may include app data in its own backup to your Google account, if you have turned that on in your phone settings. A backup file you save yourself goes only where you choose to save it.</p>
<h2>Permissions</h2><p>The Android app asks to show notifications, so it can remind you. It also uses alarms, so reminders ring on time, and it sets them again after your phone restarts.</p>
<h2>This website</h2><p>We do not use cookies or tracking here. The site is hosted on GitHub Pages, and GitHub may record visitor IP addresses for security.</p>
<h2>Contact</h2><p>Questions? <a href="${cfg.instagram}">Message us on Instagram</a>.</p></article>`);
fs.copyFileSync(path.join(root,'_src/style.css'),path.join(root,'assets/style.css'));
