addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ')&&!menu&&e.target===document.body){e.preventDefault();setMenu(true);document.getElementById('home').focus()}
  else if(e.key==='Escape'||e.key==='GoBack'){if(document.body.classList.contains('paged'))showPage(null);else setMenu(false)}
});
