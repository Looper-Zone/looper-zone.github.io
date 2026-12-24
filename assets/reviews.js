// Review form and the reviews the owner has ticked. The address of the Google script is in data-url.
(()=>{const box=document.querySelector('.rv');if(!box)return;const $=s=>box.querySelector(s),url=box.dataset.url,only=box.dataset.app,f=$('form'),list=$('.rvs'),err=$('.rv-err'),M=['January','February','March','April','May','June','July','August','September','October','November','December'];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const star=on=>`<svg viewBox="0 0 24 24" class="${on?'on':''}" aria-hidden="true"><path d="M12 3.200l2.700 5.600 6.100.850-4.450 4.250 1.100 6.050L12 17l-5.450 2.950 1.100-6.050L3.200 9.650l6.100-.850z"/></svg>`;
function show(all){const l=all.filter(r=>r&&r.text&&r.stars>=1&&r.stars<=5&&(!only||r.app===only)).slice(0,only?12:9);if(l.length<(only?1:3))return;
  l.forEach(r=>{const c=el('figure'),s=el('div','st'),n=Math.round(r.stars),b=[...box.querySelectorAll('[name=app]')].find(i=>i.value===r.app),d=/^(\d{4})-(\d\d)$/.exec(r.date||'');s.innerHTML=[1,2,3,4,5].map(i=>star(i<=n)).join('');s.setAttribute('role','img');s.setAttribute('aria-label',n+' of 5 stars');
    c.append(s,el('blockquote','',r.text),el('figcaption','',[r.name,only||!b?'':b.dataset.name,d?M[d[2]-1]+' '+d[1]:''].filter(Boolean).join(', ')));list.append(c)});list.hidden=false;$('.rv-h').hidden=false}
const get=()=>fetch(url).then(r=>r.json()).then(show).catch(()=>{});
'IntersectionObserver'in window?new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();get()}},{rootMargin:'600px'}).observe(box):get();
const W=['','Did not work for me','Needs work','It is okay','Good','Love it'];
f.addEventListener('change',e=>{if(e.target.name==='stars')$('.rv-w').textContent=W[e.target.value];err.textContent=''});f.addEventListener('input',()=>err.textContent='');
const bad=(m,e)=>{err.textContent=m;if(e)e.focus()};
f.addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),b=f.querySelector('button');d.text=(d.text||'').trim();
  if(!d.app)return bad('Choose the app.',f.elements.app[0]);if(!d.stars)return bad('Tap the stars to rate it.',f.elements.stars[0]);if(d.text.length<3)return bad('Write a few words.',f.elements.text);
  b.disabled=true;b.textContent='Sending...';let ok=false;
  try{const r=await fetch(url,{method:'POST',body:JSON.stringify({...d,stars:+d.stars})});ok=(await r.json()).ok}catch(x){}
  b.disabled=false;b.textContent='Send review';if(!ok)return bad('It was not sent. Check your internet and try again.');
  f.hidden=true;const t=$('.rv-ok');t.hidden=false;t.focus()});
$('.rv-more').addEventListener('click',()=>{f.reset();$('.rv-w').textContent='';f.hidden=false;$('.rv-ok').hidden=true;if(only)f.elements.app.value=only;f.querySelector('[name=stars]').focus()})})();
