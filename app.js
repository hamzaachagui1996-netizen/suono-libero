const pages = [...document.querySelectorAll('.page')];
const navItems = [...document.querySelectorAll('.nav-item')];
function showPage(name){
  pages.forEach(p=>p.classList.toggle('active',p.id===name));
  navItems.forEach(n=>n.classList.toggle('selected',n.dataset.page===name));
  window.scrollTo({top:0,behavior:'smooth'});
}
navItems.forEach(n=>n.addEventListener('click',()=>showPage(n.dataset.page)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
document.querySelectorAll('[data-genre]').forEach(b=>b.addEventListener('click',()=>{
  showPage('search');
  document.getElementById('searchInput').value=b.dataset.genre;
  document.getElementById('resultsTitle').textContent='Genere: '+b.dataset.genre;
  document.getElementById('searchResults').textContent='Stiamo preparando una selezione autorizzata di musica '+b.dataset.genre+'.';
}));
document.getElementById('searchInput').addEventListener('input',e=>{
  const q=e.target.value.trim();
  document.getElementById('resultsTitle').textContent=q?'Risultati per “'+q+'”':'Per te';
  document.getElementById('searchResults').textContent=q?'Il catalogo non è ancora collegato. Questa ricerca sarà attiva quando inseriremo i brani con licenza.':'Il catalogo musicale arriverà qui. Stiamo preparando una selezione di musica utilizzabile legalmente e anche in un’app con pubblicità.';
});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
