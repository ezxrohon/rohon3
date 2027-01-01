const NAME=SITE.name, LOGO='/assets/c5364d4c1e.jpg';
const ICONS='/assets/a6a509c734.png';
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
const dpr=Math.min(devicePixelRatio,2);
renderer.setPixelRatio(dpr);document.body.appendChild(renderer.domElement);
const back=new THREE.WebGLRenderer({antialias:true,alpha:true}), backScene=new THREE.Scene();
back.setPixelRatio(1);document.body.insertBefore(back.domElement,renderer.domElement);
back.domElement.style.filter='blur(.8px) brightness(.8)';
const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(45,1,1,4000);
const uni={uTime:{value:0},uMouse:{value:new THREE.Vector2(9999,9999)},uScale:{value:1},uTap:{value:new THREE.Vector2()},uTapT:{value:-99},uForce:{value:0},uTop:{value:0},uRight:{value:0},uSway:{value:0},
  uStarA:{value:[new THREE.Vector2(),new THREE.Vector2()]},uStarD:{value:[new THREE.Vector2(1,0),new THREE.Vector2(1,0)]},uStarT:{value:[-99,-99]}};
const SPEED=380;
let force=0;
const P=[],C=[],S=[],Z=[],D=[],T=[];
function add(x,y,z,col,size,delay,top=0){
  T.push(top);
  P.push(x,y,z);C.push(...col);Z.push(size);D.push(delay);
  const a=Math.random()*6.283,r=350+Math.random()*600;
  S.push(Math.cos(a)*r,Math.sin(a)*r,(Math.random()-.5)*900);
}
function sample(draw,w,h,n,cb){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d');draw(g);
  const d=g.getImageData(0,0,w,h).data,hit=[];
  for(let i=0;i<d.length;i+=4) if(Math.max(d[i],d[i+1],d[i+2])>110) hit.push(i);
  for(let k=0;k<n;k++){
    const i=hit[Math.random()*hit.length|0];
    cb((i/4)%w+Math.random()-w/2, h/2-((i/4)/w|0)-Math.random(), [d[i]/255,d[i+1]/255,d[i+2]/255]);
  }
}
const sky={t:{value:0},dpr:{value:1},s:{value:400},h:{value:100},at:{value:new THREE.Vector3()}};
const SOFT='varying vec4 c; void main(){float d=length(gl_PointCoord-.5)*2.; if(d>1.)discard; gl_FragColor=vec4(c.rgb,c.a*pow(1.-d,1.4));}';
function cloud(attrs,vs){
  const g=new THREE.BufferGeometry();
  for(const [n,a,k] of attrs) g.setAttribute(n,new THREE.Float32BufferAttribute(a,k));
  const m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:sky,vertexShader:'uniform float t,dpr,s,h; uniform vec3 at; varying vec4 c;'+vs,fragmentShader:SOFT,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
  m.frustumCulled=false;backScene.add(m);
}
{
  const p=[],q=[];
  for(let i=0;i<3000;i++){p.push((Math.random()-.5)*4200,(Math.random()-.5)*3200,-400-Math.random()*1200);q.push(Math.random()*6.28,Math.pow(Math.random(),5))}
  cloud([['position',p,3],['q',q,2]],`attribute vec2 q; void main(){
    vec3 p=position; p.x=mod(p.x+t*(4.+q.x*2.)+2100.,4200.)-2100.; p.y+=sin(t*.2+q.x)*6.;
    c=vec4(.9,.93,1.,.45+.25*sin(t*1.4+q.x*5.)+.3*q.y);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); gl_PointSize=dpr*(3.+q.y*7.);}`);
}
{
  const p=[],q=[],col=[],rnd=()=>Math.random()+Math.random()+Math.random()-1.5;
  const star=(r,an,th,size,c,a)=>{p.push(0,0,0);q.push(r,an,th,size);col.push(...c,a)};
  const N=innerWidth<700?24000:40000;
  for(let c=0;c<150;c++){
    const r=.15+Math.random()*.8, an=(c%4)*Math.PI/2+r*7.5+rnd()*.25;
    const hue=[[.45,.7,1],[1,.45,.65],[.75,.85,1],[1,.8,.55]][c%4];
    for(let i=0;i<60;i++) star(r+rnd()*.025,an+rnd()*.09,rnd()*.018,1+Math.random()*2.2,hue,.55);
    star(r,an,0,5+Math.random()*5,hue,.12);
  }
  for(let i=0;i<N*.3;i++){
    const r=.2+Math.random()*.75;
    star(r,(i%2)*Math.PI+Math.PI/2+r*7.5+rnd()*.35,rnd()*.03,1+Math.random()*1.4,[.65,.75,1],.4*(1-r*.5));
  }
  for(let i=0;i<180;i++) star(Math.random()*1.25,Math.random()*6.283,rnd()*.15,3+Math.random()*3,[1,.97,.9],.85);
  for(const [x,z,k] of [[1.05,.55,.11],[-1.0,-.5,.07]])
    for(let i=0;i<900;i++){
      const dx=x+rnd()*k, dz=z+rnd()*k*.6;
      star(Math.hypot(dx,dz),Math.atan2(dz,dx),rnd()*k*.3,1+Math.random()*1.6,[1,.9,.8],.4);
    }
  for(let i=0;i<N;i++){
    const r=.08+Math.pow(Math.random(),1.3)*.92, off=rnd()*(.75-r*.25);
    const an=(i%2)*Math.PI+r*7.5+off, lane=off>.12&&off<.34;
    const pink=Math.random()<.025;
    star(r,an,rnd()*.05*(1-r*.6),1.4+Math.random()*1.8,pink?[1,.5,.7]:[1-r*.4,.93-r*.23,.85+r*.15],(lane?.12:.6)*(1-r*.55));
  }
  for(let i=0;i<N*.25;i++) star(Math.sqrt(Math.random()),Math.random()*6.283,rnd()*.06,1.2+Math.random(),[.7,.75,.9],.25);
  for(let i=0;i<N*.2;i++){const r=Math.pow(Math.abs(rnd()),1.4)*.3;star(r,Math.random()*6.283,rnd()*.12*(1-r*2),1.5+Math.random()*2,[1,.9,.75],.4)}
  star(0,0,0,-.75,[.8,.7,1],.16); star(0,0,0,-.3,[1,.93,.8],.5);
  cloud([['position',p,3],['q',q,4],['col',col,4]],`attribute vec4 q,col; void main(){
    float an=q.y+t*.045, ti=.4;
    vec3 g=vec3(cos(an)*q.x, q.z, sin(an)*q.x);
    g=vec3(g.x, g.y*cos(ti)-g.z*sin(ti), g.y*sin(ti)+g.z*cos(ti));
    float ro=.55+sin(t*.07)*.05;
    g.xy=mat2(cos(ro),sin(ro),-sin(ro),cos(ro))*g.xy;
    vec4 mv=modelViewMatrix*vec4(at+g*s,1.);
    gl_Position=projectionMatrix*mv; c=col;
    gl_PointSize=(q.w<0. ? -q.w*h : q.w)*dpr;}`);
}
function placeSpace(tan,h){
  const H=(cam.position.z+500)*tan, W=H*cam.aspect, tall=cam.aspect<1;
  sky.s.value=tall?W*.95:H*.75;
  sky.h.value=Math.min(h,innerWidth)*.8;
  sky.at.value.set(tall?0:W*.55, H*(tall?-.72:.45), -500);
}
function spin(t){sky.t.value=t}
const img=new Image();
const ico=new Image();
img.onload=()=>{ico.src=ICONS};
ico.onload=()=>{
  const cv=document.createElement('canvas');cv.width=240;cv.height=48;
  const cg=cv.getContext('2d');cg.drawImage(ico,0,0);
  const px=cg.getImageData(0,0,240,48).data;
  for(let i=0;i<px.length;i+=4){
    if(px[i+3]<128) continue;
    const x=(i/4)%240, y=(i/4)/240|0, n=x/48|0;
    add((n-4)*44+(x%48-24)*.72,(24-y)*.72,0,[px[i]/255,px[i+1]/255,px[i+2]/255],1.5,.6+n*.15+Math.random()*.5,1);
  }
  const mobile=innerWidth<700;
  sample(g=>g.drawImage(img,0,0),480,430,mobile?14000:24000,(x,y,c)=>
    add(x,y+60,(Math.random()-.5)*14,c,1.6+Math.random()*1.6,Math.random()*1.2));
  sample(g=>{
    g.font='800 88px system-ui,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.fillStyle='#fff';g.fillText(NAME,300,65,580);
  },600,130,mobile?4500:7000,(x,y,c)=>{
    const t=(x+240)/480;
    add(x,y-230,(Math.random()-.5)*6,[.75+.25*(1-t),.35+.4*(1-t),1],1.3+Math.random()*1.1,1.4+Math.random()*.9);
  });
  for(let i=0;i<900;i++){
    add((Math.random()-.5)*1600,(Math.random()-.5)*1400,(Math.random()-.5)*600,[.35,.15,.6],1+Math.random()*2,0);
  }
  const geo=new THREE.BufferGeometry();
  const attr=(n,a,s)=>geo.setAttribute(n,new THREE.Float32BufferAttribute(a,s));
  attr('position',P,3);attr('aStart',S,3);attr('aColor',C,3);attr('aSize',Z,1);attr('aDelay',D,1);attr('aTop',T,1);
  const mat=new THREE.ShaderMaterial({
    uniforms:uni,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`
      attribute vec3 aStart,aColor; attribute float aSize,aDelay,aTop; uniform float uTop,uRight,uSway; uniform vec2 uStarA[2],uStarD[2]; uniform float uStarT[2];
      uniform float uTime,uScale,uTapT,uForce; uniform vec2 uMouse,uTap; varying vec3 vC;
      void main(){
        float t=clamp((uTime-aDelay)/2.6,0.,1.);
        float e=1.-pow(1.-t,3.);
        vec3 p=mix(aStart,position+vec3(aTop*uRight,aTop*uTop,0.),e);
        float sy=uSway*(1.-aTop);
        p.xz=vec2(p.x*cos(sy)+p.z*sin(sy), p.z*cos(sy)-p.x*sin(sy));
        float sw=(1.-e)*3.5, c=cos(sw), s=sin(sw);
        p.xy=mat2(c,s,-s,c)*p.xy;
        p.x+=sin(uTime*1.3+position.y*.05+aDelay*9.)*1.3*(1.-aTop);
        p.y+=cos(uTime*1.1+position.x*.05+aDelay*7.)*1.3*(1.-aTop);
        vec2 d=p.xy-uMouse; float l=length(d);
        float f=smoothstep(70.,0.,l)*uForce;
        float a=max(uTime-uTapT,0.);
        float k=smoothstep(0.,.18,a)*exp(-a*2.4);
        vec2 q=p.xy-uTap; float ql=length(q);
        float rnd=fract(sin(dot(position.xy,vec2(12.99,78.23)))*43758.55);
        p.xy+=q/(ql+.001)*k*(25.+70.*rnd)/(1.+ql/400.);
        p.z+=k*(rnd-.5)*120.;
        p.xy+=d/(l+.001)*f*45.; p.z+=f*60.;
        for(int i=0;i<2;i++){ // shooting star impact, heals over time
          vec2 w=p.xy-uStarA[i], dir=uStarD[i];
          float along=dot(w,dir), side=dir.x*w.y-dir.y*w.x;
          float age=uTime-uStarT[i]-along/380.;
          if(along>0. && age>0.){
            float hit=smoothstep(55.,0.,abs(side))*smoothstep(0.,.07,age)*exp(-age*2.)*(1.-aTop);
            float n=fract(sin(dot(position.xy,vec2(41.3,17.9)))*24634.63);
            p.xy+=(vec2(-dir.y,dir.x)*sign(side)*(30.+60.*n)+dir*70.*n)*hit;
            p.z+=(n-.5)*160.*hit;
          }
        }
        vC=aColor*(1.+2.2*(1.-aTop)*step(4.,uTime)*smoothstep(50.,0.,abs(p.x+p.y*.5-(mod(uTime,4.)*520.-650.))));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=aSize*uScale/-mv.z;
      }`,
    fragmentShader:`
      varying vec3 vC;
      void main(){
        float d=length(gl_PointCoord-.5);
        if(d>.5) discard;
        gl_FragColor=vec4(vC,smoothstep(.5,.1,d)*.85);
      }`
  });
  const pts=new THREE.Points(geo,mat);pts.frustumCulled=false;scene.add(pts);
  const nIco=T.lastIndexOf(1)+1, iconGeo=geo.clone();
  iconGeo.setDrawRange(0,nIco);geo.setDrawRange(nIco,T.length-nIco);
  const icons=new THREE.Points(iconGeo,new THREE.ShaderMaterial({uniforms:uni,vertexShader:mat.vertexShader,transparent:true,depthWrite:false,
    fragmentShader:'varying vec3 vC; void main(){gl_FragColor=vec4(vC,1.);}'}));
  icons.name='icons';icons.frustumCulled=false;scene.add(icons);
  resize();
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock=new THREE.Clock();
  const dot=document.createElement('canvas');dot.width=dot.height=32;
  const dg=dot.getContext('2d'),gr=dg.createRadialGradient(16,16,0,16,16,16);
  gr.addColorStop(0,'#fff');gr.addColorStop(1,'transparent');dg.fillStyle=gr;dg.fillRect(0,0,32,32);
  const N=80, map=new THREE.CanvasTexture(dot);
  const fc=document.createElement('canvas');fc.width=fc.height=128;
  const fg=fc.getContext('2d'),glow=fg.createRadialGradient(64,64,0,64,64,64);
  glow.addColorStop(0,'#fff');glow.addColorStop(.12,'rgba(255,240,255,.9)');glow.addColorStop(.35,'rgba(170,90,255,.35)');glow.addColorStop(1,'rgba(120,0,255,0)');
  fg.fillStyle=glow;fg.fillRect(0,0,128,128);
  for(const [w,h] of [[128,3],[3,128]]){
    const ray=fg.createRadialGradient(64,64,0,64,64,64);
    ray.addColorStop(0,'#fff');ray.addColorStop(1,'rgba(255,255,255,0)');
    fg.fillStyle=ray;fg.fillRect(64-w/2,64-h/2,w,h);
  }
  const flare=new THREE.CanvasTexture(fc);
  const stars=[0,1].map(i=>{
    const hg=new THREE.BufferGeometry();hg.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0],3));
    const head=new THREE.Points(hg,new THREE.PointsMaterial({size:90,map:flare,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
    head.frustumCulled=false;
    const g=new THREE.BufferGeometry(),col=[];
    for(let j=0;j<N;j++){const f=Math.pow(1-j/N,2);col.push(f,f*(.5+.5*f),f)}
    g.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(N*3),3));
    g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
    const m=new THREE.Points(g,new THREE.PointsMaterial({size:14,map,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
    m.frustumCulled=false;m.visible=false;scene.add(m);m.add(head);
    return {m,head,next:4+i*2.4};
  });
  function fly(t){
    stars.forEach((s,i)=>{
      const A=uni.uStarA.value[i],d=uni.uStarD.value[i];
      if(t>s.next){
        const side=Math.random()<.5?1:-1, ang=-.25-Math.random()*.7;
        d.set(side*Math.cos(ang),Math.sin(ang));
        A.set((Math.random()-.5)*300,-220+Math.random()*420).addScaledVector(d,-560);
        uni.uStarT.value[i]=t;s.next=t+3.6+Math.random()*2.6;s.m.visible=true;
      }
      const a=s.m.geometry.attributes.position,head=(t-uni.uStarT.value[i])*SPEED;
      for(let j=0;j<N;j++) a.setXYZ(j,A.x+d.x*(head-j*4.2),A.y+d.y*(head-j*4.2),20);
      a.needsUpdate=true;
      s.head.position.set(A.x+d.x*head,A.y+d.y*head,22);
      s.head.material.size=85+25*Math.sin(t*22+i*3);
    });
  }
  renderer.setAnimationLoop(()=>{
    const t=clock.getElapsedTime();
    uni.uTime.value=still?t+10:t;
    uni.uForce.value+=(force-uni.uForce.value)*.09;
    uni.uSway.value=still?0:Math.sin(t*.4)*.12;
    if(!still) fly(t);
    spin(still?0:t);
    back.render(backScene,cam);
    renderer.render(scene,cam);
  });
};
img.src=LOGO;
function resize(){
  const w=innerWidth,h=innerHeight;
  renderer.setSize(w,h);back.setSize(w,h);cam.aspect=w/h;
  const tan=Math.tan(cam.fov*Math.PI/360);
  cam.position.z=Math.max(780/2/tan, 560/2/(tan*cam.aspect));
  cam.updateProjectionMatrix();
  const k=2*cam.position.z*tan/h;
  uni.uTop.value=cam.position.z*tan-28*k;
  uni.uRight.value=cam.position.z*tan*cam.aspect-14*k-18;
  placeSpace(tan,h);
  uni.uScale.value=h*dpr/(2*tan);
}
addEventListener('resize',resize);
let menu=false;
function move(e){
  const k=2*cam.position.z*Math.tan(cam.fov*Math.PI/360)/innerHeight;
  uni.uMouse.value.set((e.clientX-innerWidth/2)*k,(innerHeight/2-e.clientY)*k);
}
const away=()=>{force=0};
addEventListener('pointermove',e=>{if(menu)return;move(e);force=1});
addEventListener('pointerdown',e=>{if(menu)return;move(e);force=1;uni.uTap.value.copy(uni.uMouse.value);uni.uTapT.value=uni.uTime.value});
addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')away()});
addEventListener('pointercancel',away);document.addEventListener('mouseleave',away);
const LINKS=SITE.socials;
const bar=document.getElementById('bar');
Object.entries(LINKS).forEach(([name,url],i)=>{
  const a=document.createElement('a'),ic=document.createElement('i');
  a.setAttribute('aria-label',name);a.tabIndex=0;if(url){a.href=url;a.target='_blank';a.rel='noopener'}
  ic.style.backgroundImage='url('+ICONS+')';ic.style.backgroundPosition=i*25+'% 0';
  a.appendChild(ic);bar.appendChild(a);
});
function setMenu(on){
  menu=on;document.body.classList.toggle('menu',on);
  if(on){force=0;uni.uTapT.value=-99}
  const galaxy=backScene.children[1], icons=scene.children.find(o=>o.name==='icons');
  if(galaxy) galaxy.visible=!on;
  if(icons) icons.visible=!on;
}
renderer.domElement.addEventListener('click',()=>{if(!menu)setMenu(true)});
const PAGES={"Home": "CARD<h2 class=\"rise\" style=\"--i:2\">About me</h2><div class=\"rise\" style=\"--i:3\"><p>{{intro}}</p><p>{{about}}</p></div><div class=\"box rise\" style=\"--i:4\"><i>“{{quote}}”</i></div><div class=\"box rise\" style=\"--i:5\"><div class=\"stats\"><div><b>{{age}}</b>Age</div><div><b>&lt;/&gt;</b>Developer</div></div></div><div class=\"box rise\" style=\"--i:6\"><b>What I do</b><p>I create modern and useful solutions for the digital world.</p><div class=\"grid icons\"><span><svg viewBox=\"0 0 24 24\" role=\"img\" aria-label=\"Web development\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c3.5 3 3.5 15 0 18M12 3c-3.5 3-3.5 15 0 18\"/></svg></span><span><svg viewBox=\"0 0 24 24\" role=\"img\" aria-label=\"Telegram bots\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"8\" width=\"16\" height=\"12\" rx=\"3\"/><path d=\"M12 8V4M9 17h6M2 13v3M22 13v3\"/><circle cx=\"9\" cy=\"13\" r=\"1\"/><circle cx=\"15\" cy=\"13\" r=\"1\"/></svg></span><span><svg viewBox=\"0 0 24 24\" role=\"img\" aria-label=\"Game development\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 7h10a5 5 0 0 1 5 6l-1 4c-1 3-3 2-5-1H8c-2 3-4 4-5 1l-1-4a5 5 0 0 1 5-6zM7 10v4M5 12h4M16 11h.01M18 13h.01\"/></svg></span><span><svg viewBox=\"0 0 24 24\" role=\"img\" aria-label=\"Trader\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 3v18h18\"/><path d=\"M8 9v2M8 16v2M13 6v2M13 13v2M18 3v2M18 10v2\"/><rect x=\"6.5\" y=\"11\" width=\"3\" height=\"5\"/><rect x=\"11.5\" y=\"8\" width=\"3\" height=\"5\"/><rect x=\"16.5\" y=\"5\" width=\"3\" height=\"5\"/></svg></span></div></div><div class=\"box rise\" style=\"--i:7\"><b>Tech stack</b><p></p><div class=\"grid icons\"><span><img src=\"/assets/16d07e8682.svg\" alt=\"HTML\" title=\"HTML\"></span><span><img src=\"/assets/a55118403c.svg\" alt=\"CSS\" title=\"CSS\"></span><span><img src=\"/assets/0c1f700da1.svg\" alt=\"JavaScript\" title=\"JavaScript\"></span><span><img src=\"/assets/4f81f37c8c.svg\" alt=\"React\" title=\"React\"></span><span><img src=\"/assets/36c4b961c9.svg\" alt=\"Three.js\" title=\"Three.js\" class=\"inv\"></span><span><img src=\"/assets/71374043d9.svg\" alt=\"Python\" title=\"Python\"></span><span><img src=\"/assets/6c6026d853.svg\" alt=\"Unity\" title=\"Unity\" class=\"inv\"></span></div></div>", "About me": "<h2 class=\"rise\" style=\"--i:2\">About me</h2><div class=\"rise\" style=\"--i:3\"><p>{{intro}}</p><p>{{about}}</p></div><div class=\"box rise\" style=\"--i:4\"><i>“{{quote}}”</i></div><div class=\"box rise\" style=\"--i:5\"><div class=\"stats\"><div><b>{{age}}</b>Age</div><div><b>&lt;/&gt;</b>Developer</div></div></div>", "Skills": "<h2>Skills</h2><div class=\"box rise\" style=\"--i:6\"><b>What I do</b><p>I create modern and useful solutions for the digital world.</p><div class=\"grid icons\"><span><svg viewBox=\"0 0 24 24\" role=\"img\" aria-label=\"Web development\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c3.5 3 3.5 15 0 18M12 3c-3.5 3-3.5 15 0 18\"/></svg></span><span><svg viewBox=\"0 0 24 24\" role=\"img\" aria-label=\"Telegram bots\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"8\" width=\"16\" height=\"12\" rx=\"3\"/><path d=\"M12 8V4M9 17h6M2 13v3M22 13v3\"/><circle cx=\"9\" cy=\"13\" r=\"1\"/><circle cx=\"15\" cy=\"13\" r=\"1\"/></svg></span><span><svg viewBox=\"0 0 24 24\" role=\"img\" aria-label=\"Game development\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 7h10a5 5 0 0 1 5 6l-1 4c-1 3-3 2-5-1H8c-2 3-4 4-5 1l-1-4a5 5 0 0 1 5-6zM7 10v4M5 12h4M16 11h.01M18 13h.01\"/></svg></span><span><svg viewBox=\"0 0 24 24\" role=\"img\" aria-label=\"Trader\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 3v18h18\"/><path d=\"M8 9v2M8 16v2M13 6v2M13 13v2M18 3v2M18 10v2\"/><rect x=\"6.5\" y=\"11\" width=\"3\" height=\"5\"/><rect x=\"11.5\" y=\"8\" width=\"3\" height=\"5\"/><rect x=\"16.5\" y=\"5\" width=\"3\" height=\"5\"/></svg></span></div></div><div class=\"box rise\" style=\"--i:7\"><b>Tech stack</b><p></p><div class=\"grid icons\"><span><img src=\"/assets/16d07e8682.svg\" alt=\"HTML\" title=\"HTML\"></span><span><img src=\"/assets/a55118403c.svg\" alt=\"CSS\" title=\"CSS\"></span><span><img src=\"/assets/0c1f700da1.svg\" alt=\"JavaScript\" title=\"JavaScript\"></span><span><img src=\"/assets/4f81f37c8c.svg\" alt=\"React\" title=\"React\"></span><span><img src=\"/assets/36c4b961c9.svg\" alt=\"Three.js\" title=\"Three.js\" class=\"inv\"></span><span><img src=\"/assets/71374043d9.svg\" alt=\"Python\" title=\"Python\"></span><span><img src=\"/assets/6c6026d853.svg\" alt=\"Unity\" title=\"Unity\" class=\"inv\"></span></div></div>", "Projects": "", "Contact": "<h2>Contact</h2><div class=\"box rise\" style=\"--i:2\">Reach me through the social icons on the menu.</div>"};
PAGES.Contact='<h2 class="rise" style="--i:1">Contact</h2><p class="rise" style="--i:2">Let’s build something together.</p><div class="deck"><div class="c3d" style="--i:1;--c:42,171,238"><span class="ic"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#2aabee"/><path fill="#fff" d="M10 23.5l24-9.5c1.8-.7 3.2.4 2.7 3l-4 19c-.3 1.4-1.2 1.7-2.4 1.1l-6.2-4.6-3 2.9c-.4.4-.7.6-1.3.6l.4-6.3L31.7 19c.5-.4-.1-.7-.8-.3l-14.2 9-6.1-1.9c-1.3-.4-1.3-1.3-.6-2.3"/></svg></span><small>Telegram</small><b>{{contactUser}}</b><a href="{{contactUrl}}" target="_blank" rel="noopener">Message me</a></div></div>';
for(const k in PAGES)PAGES[k]=PAGES[k].replace(/\{\{(\w+)\}\}/g,(m,v)=>SITE[v]??m);
const page=document.getElementById('page'),panel=document.getElementById('panel'),body=document.getElementById('body'),tabs=document.getElementById('tabs');
document.querySelector('#logo img').src=LOGO;
Object.keys(PAGES).forEach(n=>{const t=document.createElement('button');t.textContent=n;t.onclick=()=>showPage(n);tabs.appendChild(t)});
const icon=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const IC={
  flag:'<path d="M5 21V4M5 4h13l-3 4.5 3 4.5H5"/>',
  friends:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M18 8v6M15 11h6"/>',
  sliders:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/>',
  chat:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/><path d="M8.5 12h.01M12.5 12h.01M16.5 12h.01"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.500l6 3.500-6 3.500z"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>',
  film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 12h18"/>',
  save:'<path d="M6 3h12v18l-6-4-6 4z"/>',
  music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'
};
const PROJECTS=SITE.projects;
const BOTS=SITE.bots;
const fx=document.getElementById('fx');
PROJECTS.forEach(p=>{const l=document.createElement('i');l.style.setProperty('--c',p.c);l.style.setProperty('--d',p.d);fx.appendChild(l)});
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let raf=0,cur=0,sliding=0,scenes=[];
const acts=document.createElement('div');acts.id='acts';
acts.innerHTML='<button id="bk" type="button" aria-label="Back to menu" onclick="document.getElementById(&quot;back&quot;).click()">←</button><button id="next" type="button">Next'+icon('<path d="M5 12h14M13 6l6 6-6 6"/>')+'</button><a id="go" target="_blank" rel="noopener">Explore now'+icon('<path d="M7 17L17 7M8 7h9v9"/>')+'</a>';
document.body.appendChild(acts);
const buddy=()=>'<div class="buddy"><img src="/assets/991da5f0eb.webp" alt=""><img class="arm" src="/assets/a09bfa5b45.webp" alt=""></div>';
function projectHTML(p,n){
  if(p.kind==='bots')return '<article class="scene bots" style="--c:'+p.c+';--d:'+p.d+'"><div class="pcard glassbox"><div class="info"><div class="num" style="--t:.3s">PROJECT 0'+(n+1)+' / 0'+PROJECTS.length+'</div><h3 style="--t:.45s">'+p.name+'</h3></div><div class="orbs">'+
    BOTS.map((b,k)=>'<a class="orb" style="--k:'+k+'" href="https://t.me/'+b[0]+'" target="_blank" rel="noopener"><span class="ball"><img src="'+b[1]+'" alt=""></span><span class="un">@'+b[0]+'</span></a>').join('')+'</div></div></article>';
  const t=s=>'style="--t:'+s.toFixed(2)+'s"';
  const sparks=[4,16,30,70,84,95].map((x,k)=>'<i class="spark" style="left:'+x+'%;animation-delay:'+(k*.53%2.8).toFixed(2)+'s"></i>').join('');
  const car=p.kind==='car';
  const toon=p.kind==='toon';
  const streaks=car?[30,58,80].map((y,k)=>'<i class="streak" style="top:'+y+'%;animation-delay:'+(.55+k*.17)+'s"></i>').join(''):'';
  const hero=car
    ?'<div class="road"></div><div class="ride"><div class="shake"><img class="car-img" src="/assets/f52ee7263c.webp" alt="'+p.name+'"><b class="wheel" style="left:48.42%;top:50.17%;width:10.35%;height:42.95%;--k:0.703"><img src="/assets/2a5a6cf013.webp" alt=""></b><b class="wheel" style="left:89.36%;top:38.76%;width:7.13%;height:35.91%;--k:0.579"><img src="/assets/2cfcbc26c2.webp" alt=""></b></div></div>'
    :toon?'<div class="rays"></div><div class="hero"><img class="logo" src="/assets/a579af9042.webp" alt="AnimeToons"></div><i class="frame f1"></i><i class="frame f2"></i><i class="frame f3"></i>'
    :'<div class="hero">'+buddy()+'</div><div class="bubble">Welcome!</div>';
  return '<article class="scene '+p.kind+'" style="--c:'+p.c+';--d:'+p.d+'">'+
    '<div class="mover"><div class="pcard"><div class="aura"></div><div class="face"></div><div class="word">'+p.word+'</div>'+streaks+hero+
    sparks+'<div class="ring"></div><div class="tag">'+p.tag+'</div></div></div>'+
    '<div class="info"><div class="num" '+t(.7)+'>PROJECT 0'+(n+1)+' / 0'+PROJECTS.length+'</div><h3 '+t(.85)+'>'+p.name+'</h3><p '+t(1)+'>'+p.about+'</p>'+
    '<ul>'+p.list.map((a,k)=>'<li '+t(1.2+k*.18)+'>'+icon(IC[a[0]])+'<span>'+a[1]+'</span></li>').join('')+'</ul></div></article>';
}
function paint(n){
  const p=PROJECTS[n], go=document.getElementById('go');
  [...fx.children].forEach((l,i)=>l.style.opacity=i===n?1:0);
  document.getElementById('logo').style.setProperty('--lc',p.c);go.href=p.url;go.style.display=p.kind==='bots'?'none':'';go.style.setProperty('--c',p.c);
}
function enter(s){s.classList.add('on');s.offsetWidth;s.classList.add('live')}
function next(){
  if(sliding||scenes.length<2)return;
  const from=scenes[cur];cur=(cur+1)%scenes.length;const to=scenes[cur];
  page.scrollTo({top:0,behavior:calm?'auto':'smooth'});
  paint(cur);
  if(calm){from.classList.remove('on','live');enter(to);return}
  sliding=1;
  from.classList.add('out');from.classList.remove('on');
  const back=from.animate([
    {transform:'none',opacity:1},
    {transform:'translateX(-22%) translateZ(-260px) rotateY(38deg)',opacity:.7,offset:.55},
    {transform:'translateX(-75%) translateZ(-700px) rotateY(65deg)',opacity:0}
  ],{duration:950,delay:150,easing:'cubic-bezier(.5,0,.6,1)',fill:'forwards'});
  back.onfinish=()=>{from.classList.remove('out','live');back.cancel();sliding=0};
  setTimeout(()=>{
    enter(to);
    to.animate([
      {transform:'translateX(80%) translateZ(-500px) rotateY(-60deg)',opacity:0},
      {transform:'none',opacity:1}
    ],{duration:900,easing:'cubic-bezier(.15,.85,.25,1)',fill:'backwards'});
  },500);
}
document.getElementById('next').addEventListener('click',next);
function projects(on){
  cancelAnimationFrame(raf);
  page.classList.toggle('proj',on);acts.classList.toggle('show',on);
  sliding=0;cur=window.startAt||0;window.startAt=0;scenes=[];
  if(!on)return;
  body.innerHTML='<div class="stage">'+PROJECTS.map(projectHTML).join('')+'</div>';
  scenes=[...body.querySelectorAll('.scene')];
  paint(cur);setTimeout(()=>scenes[cur]&&enter(scenes[cur]),60);
  if(calm)return;
  let px=0,py=0;
  (function frame(t){
    raf=requestAnimationFrame(frame);
    px+=(tx+Math.sin((t||0)/1700)*.16-px)*.05;py+=(ty-py)*.05;
    const c=scenes[cur].querySelector('.pcard');
    c.style.setProperty('--x',px.toFixed(4));c.style.setProperty('--y',py.toFixed(4));
  })();
}
function showPage(name){
  document.body.classList.toggle('paged',!!name);panel.inert=!!name;
  if(!name){projects(false);return}
  page.dataset.p=name;
  body.innerHTML=PAGES[name].replace('CARD',document.getElementById('card-t').innerHTML);
  page.scrollTop=0;
  projects(name==='Projects');
  [...tabs.children].forEach(t=>t.textContent===name?t.setAttribute('aria-current','page'):t.removeAttribute('aria-current'));
}
document.getElementById('logo').onclick=()=>{showPage(null);setMenu(false)};
let tx=0,ty=0,cx=0,cy=0;
const aim=(x,y)=>{tx=(x/innerWidth-.5);ty=(y/innerHeight-.5)};
page.addEventListener('pointermove',e=>aim(e.clientX,e.clientY));
page.addEventListener('touchmove',e=>aim(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
(function tilt(t){
  requestAnimationFrame(tilt);
  const card=document.getElementById('card');if(!card||!document.body.classList.contains('paged'))return;
  cx+=(tx+Math.sin(t/1700)*.12-cx)*.04;cy+=(ty-cy)*.04;
  card.style.setProperty('--x',cx.toFixed(4));card.style.setProperty('--y',cy.toFixed(4));
})(0);
let busy=false;
document.querySelectorAll('.nav').forEach(btn=>btn.addEventListener('click',()=>{
  if(busy)return;busy=true;btn.classList.add('go');
  setTimeout(()=>{
    const name=btn.textContent.trim();
    showPage(name);
    btn.classList.remove('go');busy=false;
  },600);
}));
document.getElementById('back').addEventListener('click',()=>showPage(null));
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('selectstart',e=>{if(!e.target.closest||!e.target.closest('textarea'))e.preventDefault()});
bar.querySelectorAll('i').forEach((ic,i)=>ic.style.setProperty('--d',(.2+i*.09)+'s'));
document.querySelectorAll('.nav').forEach(btn=>btn.addEventListener('pointerdown',e=>{
  const r=btn.getBoundingClientRect(),d=document.createElement('span');
  d.className='rip';d.style.left=e.clientX-r.left+'px';d.style.top=e.clientY-r.top+'px';
  btn.appendChild(d);setTimeout(()=>d.remove(),600);
}));
