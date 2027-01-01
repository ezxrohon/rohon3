(()=>{
const WB='/assets/4ff5e38a28.webp',WT='/assets/b2bea316f1.webp',ARM='/assets/43c384066b.webp',SHUT='/assets/cf05de788d.webp',TALK='/assets/79ca9a34dd.webp',BULB='/assets/32f5669509.webp';
const body=document.getElementById('body');
let timers=[];
const later=(ms,f)=>timers.push(setTimeout(f,ms)),stop=()=>{timers.forEach(clearTimeout);timers=[]};
new MutationObserver(()=>{
  stop();body.classList.remove('dark');
  const stage=body.querySelector('#stage');if(!stage||stage.querySelector('#lamp'))return;
  const card=stage.querySelector('#card'),img=card.querySelector('img');
  const who=document.createElement('div');who.className='who';
  who.innerHTML='<div class="breath"><img class="open" alt="My character" src="'+img.src+'"><img class="shut" alt="" src="'+SHUT+'"><img class="talk" alt="" src="'+TALK+'"><img class="wb" alt="" src="'+WB+'"><img class="wt" alt="" src="'+WT+'"><img class="arm" alt="" src="'+ARM+'"></div>';
  img.replaceWith(who);
  for(let k=4;k>0;k--){const d=document.createElement('div');d.className='slab';d.style.transform='translateZ('+(-k*6)+'px)';card.insertBefore(d,card.querySelector('.face'))}
  who.insertAdjacentHTML('beforebegin','<div class="pillow"></div>');
  card.insertAdjacentHTML('beforeend','<b class="z">Z</b><b class="z" style="animation-delay:.8s">z</b><b class="z" style="animation-delay:1.6s">Z</b><div class="hi">Hyy! \u{1F44B}</div>');
  const hi=card.querySelector('.hi');
  const lamp=document.createElement('button');lamp.id='lamp';lamp.type='button';lamp.setAttribute('aria-label','Light switch');
  lamp.innerHTML='<i></i><em></em><span class="bx"><img alt="" src="'+BULB+'"></span><small>Pull me</small>';stage.appendChild(lamp);
  let y0=null,asleep=false,pulled=false;
  let y=-320,vy=0,a=.22,va=0,drag=0,last=0;
  const vol=document.createElement('div');vol.id='vol';vol.innerHTML='<i></i><b></b>';document.body.appendChild(vol);
  const glass=lamp.querySelector('span');
  requestAnimationFrame(function step(t){
    if(!lamp.isConnected){vol.remove();return}
    const h=Math.min((t-(last||t))/1000,.033);last=t;
    for(let n=0;n<4;n++){
      const d=h/4;
      vy+=(y<0&&y0===null?2200:-170*(y-drag)-(y0===null?7:30)*vy)*d;y+=vy*d;
      va+=(-38*Math.sin(a)-.9*va)*d;a+=va*d;
    }
    lamp.style.translate='0 '+y.toFixed(1)+'px';lamp.style.rotate=a.toFixed(4)+'rad';
    const r=glass.getBoundingClientRect();
    vol.style.setProperty('--lx',(r.left+r.width/2)+'px');vol.style.setProperty('--ly',(r.top+r.height*.66)+'px');
    vol.style.setProperty('--la',(a*57.3).toFixed(2)+'deg');
    requestAnimationFrame(step);
  });
  lamp.onpointerdown=e=>{y0=e.clientY;pulled=false;lamp.setPointerCapture(e.pointerId);drag=10};
  lamp.onpointermove=e=>{
    if(y0===null)return;
    drag=Math.max(10,Math.min(70,e.clientY-y0));
    if(drag>30&&!pulled){pulled=true;toggle()}
  };
  const release=tap=>{if(y0===null)return;y0=null;drag=0;va+=.9;if(tap&&!pulled){vy+=260;toggle()}pulled=false};
  lamp.onpointerup=()=>release(true);lamp.onpointercancel=()=>release(false);
  lamp.onclick=e=>{if(e.detail===0)toggle()};
  function toggle(){
    navigator.vibrate&&navigator.vibrate(30);
    stop();asleep=!asleep;hi.classList.remove('show');who.classList.remove('say','nod','wave');
    if(asleep){
      body.classList.add('dark');vol.classList.add('off');
      who.classList.add('say');later(600,()=>who.classList.remove('say'));
      later(700,()=>who.classList.add('closed'));later(900,()=>who.classList.remove('closed'));
      later(1150,()=>who.classList.add('closed','lie'));
      return;
    }
    [0,90,190,330,420].forEach((ms,i)=>later(ms,()=>{body.classList.toggle('dark',i%2===1);vol.classList.toggle('off',i%2===1)}));
    later(700,()=>who.classList.remove('closed'));later(850,()=>who.classList.add('closed'));later(1000,()=>who.classList.remove('closed'));
    later(1100,()=>who.classList.remove('lie'));
    later(2100,()=>{hi.classList.add('show');who.classList.add('nod','wave')});
    for(let i=0;i<8;i++)later(2100+i*150,()=>who.classList.toggle('say',i%2===0));
    later(4300,()=>{hi.classList.remove('show');who.classList.remove('nod','wave')});
  }
}).observe(body,{childList:true});
})();
