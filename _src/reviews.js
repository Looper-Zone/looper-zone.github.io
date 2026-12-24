// Review form and the reviews the owner has ticked. The address of the Google script is in data-url.
(()=>{const box=document.querySelector('.rv');if(!box)return;const $=s=>box.querySelector(s),url=box.dataset.url,only=box.dataset.app,f=$('form'),list=$('.rvs'),err=$('.rv-err'),M=['January','February','March','April','May','June','July','August','September','October','November','December'];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const star=on=>`<svg viewBox="0 0 24 24" class="${on?'on':''}" aria-hidden="true"><path d="M12 3.200l2.700 5.600 6.100.850-4.450 4.250 1.100 6.050L12 17l-5.450 2.950 1.100-6.050L3.200 9.650l6.100-.850z"/></svg>`;
const all='all'in box.dataset,msg=$('.rv-msg');let got=[],tab='';
function card(r){const c=el('figure'),s=el('div','st'),n=Math.round(r.stars),b=[...box.querySelectorAll('[name=app]')].find(i=>i.value===r.app),d=/^(\d{4})-(\d\d)$/.exec(r.date||'');s.innerHTML=[1,2,3,4,5].map(i=>star(i<=n)).join('');s.setAttribute('role','img');s.setAttribute('aria-label',n+' of 5 stars');
  c.append(s,el('blockquote','',r.text),el('figcaption','',[r.name,only||tab||!b?'':b.dataset.name,d?M[d[2]-1]+' '+d[1]:''].filter(Boolean).join(', ')));return c}
function draw(){const w=only||tab,l=got.filter(r=>!w||r.app===w).slice(0,all?60:only?12:9);
  if(all){msg.textContent=l.length?'':tab?'No reviews for this app yet. Write the first one below.':'No reviews yet. Write the first one below.';msg.hidden=!!l.length}else if(l.length<(only?1:3))return;
  list.replaceChildren(...l.map(card));list.hidden=!l.length;if(!all)$('.rv-h').hidden=$('.rv-all').hidden=false}
const show=a=>{got=a.filter(r=>r&&r.text&&r.stars>=1&&r.stars<=5);draw()};
if(all)$('.rv-tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tab=b.dataset.tab;box.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x===b));if(got.ready)draw();const i=[...f.elements.app].find(i=>i.value===tab);if(i)i.checked=true});
const get=()=>fetch(url).then(r=>r.json()).then(a=>{show(a);got.ready=true}).catch(()=>{if(all)msg.textContent='The reviews could not be loaded. Check your internet and open this page again.'});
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
