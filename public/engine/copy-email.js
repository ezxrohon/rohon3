document.addEventListener('click',e=>{
  if(!e.target.closest('#send'))return;
  const t=document.createElement('textarea');t.value='gojo@drxnet.site';document.body.appendChild(t);t.select();
  let ok=false;try{ok=document.execCommand('copy')}catch(_){}
  t.remove();
  document.querySelector('.c3d output').textContent=ok?'Email address copied':'Long-press the address to copy it';
});