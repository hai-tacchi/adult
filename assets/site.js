(function(){
 const gate=document.getElementById('ageGate');
 if(gate){if(sessionStorage.getItem('la_age_ok')==='1')gate.classList.add('hidden');
 const yes=document.getElementById('ageYes');if(yes)yes.addEventListener('click',()=>{sessionStorage.setItem('la_age_ok','1');gate.classList.add('hidden')});}
 const toggle=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
 if(toggle&&nav)toggle.addEventListener('click',()=>nav.classList.toggle('open'));
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 fetch('/data/content.json').then(r=>r.ok?r.json():Promise.reject()).then(data=>{
  const ranking=document.getElementById('rankingCards');
  if(ranking)ranking.innerHTML=data.rankings.map((x,i)=>`<article class="rank-card"><div class="rank-visual">0${i+1}</div><div class="rank-body"><span class="rank-label">${esc(x.category)}</span><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p><p style="margin-top:12px"><a href="${esc(x.url)}">詳細を見る ↗</a></p></div></article>`).join('');
  const reviews=document.getElementById('reviewCards');
  if(reviews)reviews.innerHTML=data.reviews.map(x=>`<article class="story-card"><div class="story-body"><span class="rank-label">${esc(x.category)}</span><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p><p style="margin-top:12px"><a href="${esc(x.url)}">記事を読む ↗</a></p></div></article>`).join('');
 }).catch(()=>{});
})();