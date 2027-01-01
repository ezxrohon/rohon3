(()=>{
const box=document.createElement('div');box.id='bubs';document.body.appendChild(box);
const pick=(n,q)=>{const d=document.createElement('div');d.innerHTML=projectHTML(PROJECTS[n],n);return d.querySelector(q).src};
const art=[['GT Racer','<img src="'+pick(0,'.car-img')+'" alt="">'],['3D Room','<img src="'+pick(1,'.buddy img')+'" alt="">'],['AnimeToons','<img src="'+pick(2,'.hero .logo')+'" alt="">'],['Telegram Bots','<b></b>']];
const col=['255,60,75','135,115,255','255,145,45','55,180,245'];
const me=document.getElementById('me'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function drop(cv,inner,col,seed){
  const S=128,R=39,TAU=Math.PI*2,x=cv.getContext('2d');
  const q=Math.min(devicePixelRatio||1,2)*1.5;cv.width=cv.height=S*q;
  let ex=0,ey=0,vx=0,vy=0,lx=0,ly=0,lvx=0,lvy=0,wait=0;
  const air=[];
  const add=(px,py,r,life)=>{if(air.length<14)air.push({x:px,y:py,r,a:0,life,age:0,p:Math.random()*TAU})};
  return(mx,my,s,t,dt,held)=>{
    const f=Math.min(dt*60,2)||1,sp=Math.hypot(mx,my),dir=Math.atan2(my,mx);
    const want=Math.min(sp/45,.22);
    vx+=((want*Math.cos(2*dir)-ex)*.11-vx*.11)*f;vy+=((want*Math.sin(2*dir)-ey)*.11-vy*.11)*f;
    ex=Math.max(-.25,Math.min(.25,ex+vx*f));ey=Math.max(-.25,Math.min(.25,ey+vy*f));
    const tx=Math.max(-9,Math.min(9,-mx/s*.9)),ty=Math.max(-9,Math.min(9,-my/s*.9));
    lvx+=((tx-lx)*.08-lvx*.16)*f;lvy+=((ty-ly)*.08-lvy*.16)*f;lx+=lvx*f;ly+=lvy*f;
    const bx=ex+Math.sin(t*1.7+seed*2)*.04,by=ey+Math.cos(t*1.3+seed)*.035;
    inner.style.transform='translate('+lx+'px,'+(ly+Math.sin(t*2+seed)*1.6)+'px) rotate('+(lx*1.4+Math.sin(t*1.1+seed)*4)+'deg)';
    const rad=a=>R*(1+.022*Math.sin(3*a-t*2.3+seed)+.012*Math.sin(4*a+t*3.1)+(sp>1?.018*Math.cos(3*(a-dir)):0));
    const path=()=>{x.beginPath();for(let n=0;n<=48;n++){const a=n/48*TAU,r=rad(a);x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath()};
    const glint=(a0,a1,gap,w,style)=>{
      x.beginPath();const N=16;
      for(let n=0;n<=N;n++){const a=a0+(a1-a0)*n/N,r=rad(a)-gap;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
      for(let n=N;n>=0;n--){const a=a0+(a1-a0)*n/N,r=rad(a)-gap-w*Math.sin(Math.PI*n/N);x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
      x.fillStyle=style;x.fill();
    };
    const near=Math.max(0,Math.min(1,(s-1)/.9));
    const lit=col.split(',').map(v=>Math.round(+v+(255-v)*.12)).join();
    const c=a=>'rgba('+lit+','+a+')';
    x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,S,S);
    x.translate(S/2,S/2);x.transform(1+bx,by,by,1-bx,0,0);
    x.save();x.beginPath();x.rect(-S,-S,S*2,S*2);
    for(let n=0;n<=48;n++){const a=n/48*TAU,r=rad(a)-.6;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
    x.clip('evenodd');
    const h=x.createRadialGradient(0,0,R-3,0,0,R+13);
    h.addColorStop(0,c(.6));h.addColorStop(.4,c(.2));h.addColorStop(1,c(0));
    x.fillStyle=h;x.fillRect(-S,-S,S*2,S*2);x.restore();
    x.save();path();x.clip();
    const g=x.createRadialGradient(-2,-3,0,0,0,R*1.04);
    g.addColorStop(0,c(.04));g.addColorStop(.48,c(.1));g.addColorStop(.63,c(.2));
    g.addColorStop(.8,c(.65+near*.15));g.addColorStop(.93,c(.95));g.addColorStop(1,c(1));
    x.fillStyle=g;x.fillRect(-S,-S,S*2,S*2);
    const p=x.createRadialGradient(6,R*.95,0,6,R*.95,R*.9);
    p.addColorStop(0,'rgba(255,255,255,.3)');p.addColorStop(1,'rgba(255,255,255,0)');
    x.fillStyle=p;x.fillRect(-S,-S,S*2,S*2);
    path();x.lineWidth=2.2;x.strokeStyle='rgba(255,255,255,.22)';x.stroke();
    x.restore();
    glint(3.45,4.6,2.6,3.6,'rgba(255,255,255,.72)');
    glint(4.75,5.0,3,1.8,'rgba(255,255,255,.6)');
    glint(.35,1.5,2.2,2.4,'rgba(255,255,255,.42)');
    wait-=dt;
    if(wait<0){wait=.5+Math.random()*.7;add((Math.random()-.5)*44,8+Math.random()*18,.8+Math.random()*1.4,1.8)}
    if(sp>3&&Math.random()<Math.min(.8,sp/18))
      add(-Math.cos(dir)*22+(Math.random()-.5)*20,-Math.sin(dir)*22+(Math.random()-.5)*20,1.3+Math.random()*2.6,.9+Math.random()*.7);
    for(let n=air.length-1;n>=0;n--){
      const b=air[n];b.age+=dt;
      b.y-=(6+b.r*4)*dt;b.x+=Math.sin(t*5+b.p)*.18-mx/s*.05;b.y-=my/s*.05;
      const d=Math.hypot(b.x,b.y),lim=R-b.r-4;
      if(d>lim){b.x*=lim/d;b.y*=lim/d}
      const a=Math.min(1,b.age*5,(b.life-b.age)*2.5);
      if(a<=0){air.splice(n,1);continue}
      x.lineWidth=.75;x.strokeStyle='rgba(255,255,255,'+a*.75+')';
      x.beginPath();x.arc(b.x,b.y,b.r,0,TAU);x.stroke();
      x.fillStyle='rgba(255,255,255,'+a*.9+')';
      x.beginPath();x.arc(b.x-b.r*.35,b.y-b.r*.35,b.r*.3,0,TAU);x.fill();
    }
    for(let n=0;n<2;n++){
      const a=2.6+n*.45+seed*.1,r=R*.72;
      x.fillStyle='rgba(255,255,255,'+(.25+.35*Math.abs(Math.sin(t*2+n*2+seed)))+')';
      x.beginPath();x.arc(Math.cos(a)*r,Math.sin(a)*r,.9,0,TAU);x.fill();
    }
  };
}
const list=art.map((a,k)=>{
  const el=document.createElement('div');el.className='bub';el.setAttribute('aria-label',a[0]);el.style.setProperty('--c',col[k]);
  el.innerHTML='<i>'+a[1]+'</i><canvas></canvas><span class="hit"></span>';box.appendChild(el);
  const hit=el.querySelector('.hit');
  if(k===3)el.querySelector('b').style.backgroundImage='url('+ICONS+')';
  const lb=document.createElement('span');lb.className='bname';lb.textContent=a[0];el.firstChild.appendChild(lb);
  const water=drop(el.querySelector('canvas'),el.firstChild,col[k],k);
  const o={el,k,water,trail:[],fly:null,dead:false,x:0,y:0,s:1,ox:0,oy:0,os:0,vx:0,vy:0,vs:0,held:null};
  hit.addEventListener('pointerdown',e=>{e.preventDefault();hit.setPointerCapture(e.pointerId);o.held={dx:o.x-e.clientX,dy:o.y-e.clientY,y:o.y,s:o.s,px:o.x,py:o.y};o.vx=o.vy=o.vs=0;o.trail=[[e.clientX,e.clientY,e.timeStamp]]});
  hit.addEventListener('pointermove',e=>{const h=o.held;if(!h)return;h.px=e.clientX+h.dx;h.py=e.clientY+h.dy;o.trail.push([e.clientX,e.clientY,e.timeStamp]);if(o.trail.length>12)o.trail.shift()});
  const up=e=>{
    if(!o.held)return;o.held=null;if(e.type!=='pointerup')return;
    const n=o.trail.length;if(n<2)return;
    const L=o.trail[n-1];if(e.timeStamp-L[2]>150)return;
    let p=o.trail.find(q=>L[2]-q[2]<120);if(p===L)p=o.trail[n-2];
    const dt=Math.max(16,L[2]-p[2]),vx=(L[0]-p[0])/dt,vy=(L[1]-p[1])/dt,v=Math.hypot(vx,vy);
    if(v>.7){const m=Math.max(1,v)/v;o.fly={vx:vx*m*16,vy:vy*m*16,n:0}}
  };hit.addEventListener('pointerup',up);hit.addEventListener('pointercancel',up);
  return o;
});
let a=0,last=0;
(function frame(t){
  requestAnimationFrame(frame);
  const dt=Math.min((t-last)/1000||0,.05);last=t;
  if(!document.body.classList.contains('menu')||document.body.classList.contains('paged')){list.forEach(o=>{o.held=o.fly=null;if(o.dead){o.dead=false;o.ox=o.oy=o.os=o.vx=o.vy=o.vs=0;o.el.style.visibility=''}});return}
  if(!calm)a+=dt*.55;
  const r=me.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,R=r.width/2,rx=Math.min(innerWidth*.39,R+75);
  for(const o of list){
    const g=a+o.k*Math.PI/2,d=Math.sin(g),bx=cx+Math.cos(g)*rx,by=cy+d*R*.55,bs=.92+d*.28;
    let mx,my;
    if(o.dead)continue;
    if(o.fly){
      const f=o.fly,rad=38*o.s;mx=f.vx;my=f.vy;o.x+=mx;o.y+=my;f.n++;o.s=Math.min(2.4,o.s+.025);
      if(f.n>22||o.x<rad*.6||o.x>innerWidth-rad*.6||o.y<rad*.6||o.y>innerHeight-rad*.6){
        o.fly=null;o.dead=true;o.el.style.visibility='hidden';
        const x=Math.max(20,Math.min(innerWidth-20,o.x)),y=Math.max(20,Math.min(innerHeight-20,o.y));
        burst(x,y,col[o.k]);if(navigator.vibrate)navigator.vibrate(40);
        setTimeout(()=>{if(document.body.classList.contains('paged'))return;window.startAt=o.k;showPage('Projects')},420);
        continue;
      }
    }else if(o.held){
      const h=o.held;mx=h.px-o.x;my=h.py-o.y;o.x=h.px;o.y=h.py;
      o.s=Math.max(.45,Math.min(2.4,h.s+(o.y-h.y)/170));
      o.vx=mx*.7;o.vy=my*.7;o.ox=o.x-bx;o.oy=o.y-by;o.os=o.s-bs;
    }else{
      o.vx=(o.vx-o.ox*.008)*.94;o.vy=(o.vy-o.oy*.008)*.94;o.vs=(o.vs-o.os*.008)*.92;
      o.ox+=o.vx;o.oy+=o.vy;o.os+=o.vs;
      const x=Math.max(20,Math.min(innerWidth-20,bx+o.ox)),y=Math.max(20,Math.min(innerHeight-20,by+o.oy));
      mx=x-o.x;my=y-o.y;o.x=x;o.y=y;o.s=Math.max(.45,bs+o.os);
    }
    o.el.style.transform='translate('+o.x+'px,'+o.y+'px) scale('+o.s+')';
    o.water(mx,my,o.s,calm?0:t/1000,dt,!!o.held);
    const behind=!o.held&&d<0&&Math.hypot(o.ox,o.oy)<30;
    const m=behind?'radial-gradient(circle at '+(64+(cx-o.x)/o.s)+'px '+(64+(cy-o.y)/o.s)+'px,#0000 '+R/o.s+'px,#000 '+(R/o.s+1)+'px)':'';
    o.el.style.webkitMaskImage=o.el.style.maskImage=m;o.el.style.maskClip='no-clip';
    o.el.style.zIndex=o.held?20:behind?1:10;

  }
})(0);
})()