const burst=(()=>{
  const c=document.createElement('canvas');c.id='sparkfx';document.body.appendChild(c);
  const x=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let bits=[],rings=[],run=0,last=null;
  const size=()=>{c.width=innerWidth;c.height=innerHeight};size();addEventListener('resize',size);
  function draw(){
    x.clearRect(0,0,c.width,c.height);x.globalCompositeOperation='lighter';
    bits=bits.filter(p=>(p.a-=p.f)>0);rings=rings.filter(r=>(r.a-=.04)>0);
    for(const p of bits){p.x+=p.vx;p.y+=p.vy;p.vx*=.94;p.vy=p.vy*.94+p.g;x.fillStyle='rgba('+p.c+','+p.a+')';x.beginPath();x.arc(p.x,p.y,p.r*p.a,0,7);x.fill()}
    for(const r of rings){r.r+=11;x.strokeStyle='rgba('+r.c+','+r.a+')';x.lineWidth=12*r.a;x.beginPath();x.arc(r.x,r.y,r.r,0,7);x.stroke()}
    run=bits.length||rings.length?requestAnimationFrame(draw):0;
  }
  const go=()=>{if(!run)run=requestAnimationFrame(draw)};
  const move=(px,py)=>{
    if(calm)return;
    if(last){const dx=px-last[0],dy=py-last[1],n=Math.min(8,Math.hypot(dx,dy)/6|0);
      for(let i=0;i<n;i++)bits.push({x:last[0]+dx*i/n,y:last[1]+dy*i/n,vx:(Math.random()-.5)*1.2,vy:(Math.random()-.5)*1.2,g:-.02,r:6,a:.75,f:.04,c:i%3?'170,90,255':'220,190,255'})}
    last=[px,py];go();
  };
  addEventListener('touchstart',e=>{last=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
  addEventListener('touchmove',e=>move(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
  addEventListener('mousemove',e=>{if(e.buttons)move(e.clientX,e.clientY);else last=null});
  return(px,py,col)=>{
    for(let i=0;i<70;i++){const a=Math.random()*6.28,v=3+Math.random()*11;bits.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.18,r:3+Math.random()*7,a:1,f:.022,c:i%4?col:'255,255,255'})}
    rings.push({x:px,y:py,r:12,a:1,c:col},{x:px,y:py,r:0,a:.7,c:'255,255,255'});go();
  };
})();
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.icons span');if(!t)return;t.classList.remove('glow');t.offsetWidth;t.classList.add('glow');const r=t.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,'170,90,255')});
