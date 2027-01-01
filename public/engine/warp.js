(()=>{
const hint=document.createElement('div');hint.id='hint';hint.textContent='Tap to enter';document.body.appendChild(hint);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(calm)return;
let busy=false;
const drawSky=back.render.bind(back);
back.render=(a,b)=>{if(!busy)drawSky(a,b)};
addEventListener('click',e=>{
  if(menu||e.target!==renderer.domElement)return;
  e.stopImmediatePropagation();if(busy)return;busy=true;hint.style.visibility='hidden';
  uni.uTap.value.set(0,0);uni.uTapT.value=uni.uTime.value;
  const W=innerWidth,H=innerHeight,c=document.createElement('canvas');c.id='warp';c.width=W;c.height=H;document.body.appendChild(c);
  const g=c.getContext('2d'),R=Math.hypot(W,H)/2,T=1300;
  const st=Array.from({length:110},(_,n)=>({x:Math.cos(n*2.39996),y:Math.sin(n*2.39996),p:(n*.618)%1,v:.7+Math.random()*.6}));
  const zoom=[back.domElement,renderer.domElement].map((el,n)=>el.animate(
    [{transform:'scale(1)',opacity:1},{transform:'scale('+(n?1.5:1.2)+')',opacity:.9,offset:.5},{transform:'scale('+(n?3:1.8)+')',opacity:0}],
    {duration:T,easing:'cubic-bezier(.45,0,.75,.6)',fill:'forwards'}));
  let t0=0,opened=false;
  requestAnimationFrame(function fly(t){
    t0=t0||t;const k=Math.min((t-t0)/T,1),speed=k*k*(3-2*k);
    g.clearRect(0,0,W,H);g.lineCap='round';
    const alpha=Math.min(1,k*3,(1-k)*3.5);
    for(let col=0;col<2;col++){
      g.strokeStyle=col?'#c9a0ff':'#fff';g.lineWidth=col?2.4:1.4;g.globalAlpha=alpha;g.beginPath();
      for(let n=col;n<st.length;n+=2){
        const o=st[n],q=(o.p+speed*1.6*o.v)%1,r=20+q*q*R,len=2+q*q*150*Math.sin(Math.PI*k);
        g.moveTo(W/2+o.x*r,H/2+o.y*r);g.lineTo(W/2+o.x*(r+len),H/2+o.y*(r+len));
      }
      g.stroke();
    }
    if(k>.72&&!opened){opened=true;setMenu(true)}
    if(k<1)return requestAnimationFrame(fly);
    c.remove();busy=false;hint.style.visibility='';
    zoom.forEach((a,n)=>{const el=n?renderer.domElement:back.domElement;a.cancel();el.animate([{opacity:0},{opacity:getComputedStyle(el).opacity}],{duration:500,easing:'ease-out'})});
  });
},true);
let tx=0,ty=0,x=0,y=0;
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5});
addEventListener('deviceorientation',e=>{if(e.gamma===null)return;tx=Math.max(-.5,Math.min(.5,e.gamma/50));ty=Math.max(-.5,Math.min(.5,(e.beta-50)/60))});
(function tilt(){
  requestAnimationFrame(tilt);
  x+=(tx-x)*.06;y+=(ty-y)*.06;
  const logo=scene.children[0];
  if(logo&&logo.name!=='icons'){logo.rotation.y=x*.55;logo.rotation.x=y*.4}
  backScene.rotation.y=-x*.16;backScene.rotation.x=-y*.12;
})();
})();
