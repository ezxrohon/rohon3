(()=>{
const old=document.createElement('div');old.innerHTML=PAGES.Skills;
const grids=old.querySelectorAll('.grid');
const doing=SITE.skills;
const items=[...grids[0].children].map((s,i)=>({ring:0,art:s.querySelector('svg,img').outerHTML,name:doing[i][0],info:doing[i][1],go:doing[i][2]}))
 .concat([...grids[1].querySelectorAll('img')].map(m=>({ring:1,art:m.outerHTML,name:m.alt,info:'Part of my tech stack'})));
const sk=t=>'<div class="box sk"><b>'+t+'</b><div class="orbit"><div class="core"></div></div><div class="say" aria-live="polite"></div></div>';
items.push({ring:1,art:'<img src="/assets/459bbae2e9.svg" alt="Java">',name:'Java',info:'Part of my tech stack'},{ring:1,art:'<img src="/assets/453a6aeb81.svg" alt="Blender">',name:'Blender',info:'Part of my tech stack'});
PAGES.Skills='<h2>Skills</h2>'+sk('What I do')+sk('Tech stack');
const body=document.getElementById('body'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function setup(){
  body.querySelectorAll('.sk').forEach(wheel);
}
function wheel(box,ring){
  const o=box.querySelector('.orbit');
  const list=items.filter(it=>it.ring===ring);
  const core=o.querySelector('.core'),say=box.querySelector('.say');
  const home=()=>{core.innerHTML='<img data-logo alt="" src="'+LOGO+'">';say.innerHTML='<p>Tap any icon to explore</p>'};
  let picked=null,a=0,last=0;
  const btns=list.map(it=>{
    const b=document.createElement('button');b.type='button';b.innerHTML=it.art;b.setAttribute('aria-label',it.name);b.setAttribute('aria-pressed','false');
    b.onclick=()=>{
      btns.forEach(x=>x.setAttribute('aria-pressed','false'));
      if(picked===it){picked=null;home();return}
      picked=it;b.setAttribute('aria-pressed','true');core.innerHTML=it.art;
      say.innerHTML='<b>'+it.name+'</b>'+(it.info?'<p>'+it.info+'</p>':'')+(it.go!==undefined?'<button type="button">View project</button>':'');
      const g=say.querySelector('button');if(g)g.onclick=()=>{window.startAt=it.go;showPage('Projects')};
    };
    o.appendChild(b);return b;
  });
  home();
    (function frame(t=0){
    if(!o.isConnected)return;
    if(!picked&&!still&&last)a+=(t-last)*.00025;last=t;
    const w=o.clientWidth;
    btns.forEach((b,i)=>{
      const an=i/list.length*6.283+(ring?-a*.7:a),d=w*.39;
      b.style.translate=Math.cos(an)*d+'px '+Math.sin(an)*d+'px';
    });
    requestAnimationFrame(frame);
  })();
}
new MutationObserver(setup).observe(body,{childList:true});
})();
