// @ts-nocheck
// Canvas engine for the 3D flowers, vines, butterflies and tap petals.
export function startFlora(cv, scroller) {
const g=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const listeners=new AbortController();let raf=0;
// petal layers: count, length, width, lift (closed -> open), colours base->tip
const KIND={
 peony:{edge:'#c4a08e',heart:'#e0b65a',L:[[8,1,.62,1.25,.12,'#caa08f','#fff4ee'],[7,.8,.56,1.38,.34,'#c29282','#fbe8df'],[6,.6,.5,1.46,.62,'#ba8576','#f4dbd0'],[5,.4,.42,1.52,.95,'#b2796b','#edcec2']],point:0},
 lotus:{edge:'#bd9a55',heart:'#c9922e',L:[[11,1.08,.34,1.2,.1,'#dcb36a','#fffdf5'],[10,.88,.32,1.33,.42,'#d3a455','#fdf3da'],[8,.66,.29,1.44,.75,'#c8943f','#f9e8c2'],[6,.44,.24,1.5,1.05,'#bd8530','#f3dba6']],point:1},
 wine:{edge:'#b7a66c',heart:'#d9ad4c',L:[[12,1,.3,1.2,.08,'#b69399','#dfe8da'],[10,.8,.29,1.35,.38,'#d2bfc2','#e8efe2'],[8,.6,.27,1.45,.7,'#f4f1f1','#f0f4ea'],[6,.4,.23,1.5,1.05,'#6d917c','#f7f8f0']],point:1}
};
let W=0,H=0,dpr=1,col=0,left=0,mx=0,my=0,bits=[],flowers=new Map(),last=0;
function size(){dpr=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;col=Math.min(W,H*.527,480);left=(W-col)/2}
addEventListener('resize',()=>{size();if(still)frame(0)},{signal:listeners.signal});size();
function project(p,f){ // spin about the flower axis, then tilt towards the viewer
 let [x,y,z]=p;
 const cx=Math.cos(f.tx),sx=Math.sin(f.tx),cy=Math.cos(f.ty),sy=Math.sin(f.ty);
 [y,z]=[y*cx-z*sx,y*sx+z*cx];[x,z]=[x*cy+z*sy,-x*sy+z*cy];
 const s=520/(520-z);return [f.x+x*s,f.y+y*s,z]}
function flower(f){
 const k=KIND[f.kind],R=f.R,list=[];
 k.L.forEach(([n,len,wid,shut,open,c0,c1],li)=>{
  const lift=shut+(open-shut)*f.bloom+Math.sin(f.t*1.3+li)*.035;
  for(let i=0;i<n;i++){
   const a=f.spin*(li%2?-.6:1)+i*6.2832/n+li*.41,ca=Math.cos(a),sa=Math.sin(a),L=R*len,L2=[],R2=[];
   let mid,tip;
   for(let j=0;j<=7;j++){const t=j/7;
    const wd=L*wid*(k.point?Math.sin(Math.PI*Math.pow(t,.85))*(1-t*.15):Math.sin(Math.PI*Math.min(1,t*.9))+(t===1?-.22:0));
    const el=lift+(t-.5)*(k.point?.35:.75),r=L*t*Math.cos(el),h=L*t*Math.sin(el)*.85+li*R*.035,cup=Math.abs(wd)*.32;
    L2.push(project([ca*r-sa*wd,sa*r+ca*wd,h+cup],f));R2.push(project([ca*r+sa*wd,sa*r-ca*wd,h+cup],f));
    if(j===4)mid=project([ca*r,sa*r,h],f);if(j===7)tip=project([ca*r,sa*r,h],f)}
   list.push({pts:L2.concat(R2.reverse()),base:project([0,0,li*R*.035],f),mid,tip,c0,c1,li,z:mid[2]+li*R*.12})}
 });
 list.sort((a,b)=>a.z-b.z);
 g.save();g.shadowColor='rgba(90,40,30,.28)';g.shadowBlur=7*dpr;g.shadowOffsetY=4*dpr;
 for(const p of list){
  const gr=g.createLinearGradient(p.base[0],p.base[1],p.tip[0],p.tip[1]);gr.addColorStop(0,p.c0);gr.addColorStop(.85,p.c1);
  g.shadowColor=p.li===0?'rgba(90,40,30,.28)':'transparent';
  g.beginPath();p.pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=gr;g.fill();
  g.shadowColor='transparent';g.lineWidth=.7;g.strokeStyle=k.edge;g.stroke();
  g.beginPath();g.moveTo(p.base[0],p.base[1]);g.quadraticCurveTo(p.mid[0],p.mid[1],p.tip[0],p.tip[1]);g.globalAlpha=.35;g.stroke();g.globalAlpha=1}
 g.shadowColor='transparent';
 for(let i=0;i<16;i++){const a=i*2.4+f.spin,r=R*.15*Math.sqrt(i/16),q=project([Math.cos(a)*r,Math.sin(a)*r,R*(.2+.16*f.bloom)],f);
  g.beginPath();g.arc(q[0],q[1],R*.032,0,7);g.fillStyle=i%3?k.heart:'#fff0b8';g.fill()}
 g.restore()}
function leaf(x,y,a,len,flip,c){g.save();g.translate(x,y);g.rotate(a);g.scale(1,flip);const gr=g.createLinearGradient(0,0,len,0);gr.addColorStop(0,'#6f7c55');gr.addColorStop(1,c);g.fillStyle=gr;
 g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(len*.4,-len*.42,len,0);g.quadraticCurveTo(len*.4,len*.42,0,0);g.fill();g.strokeStyle='#f1dfae';g.lineWidth=.7;g.beginPath();g.moveTo(0,0);g.lineTo(len*.82,0);g.stroke();g.restore()}
function bud(x,y,r,a){g.save();g.translate(x,y);g.rotate(a);for(let i=0;i<5;i++){g.rotate(1.2566);g.beginPath();g.ellipse(0,-r*.62,r*.34,r*.66,0,0,7);g.fillStyle='#fffdf5';g.fill();g.strokeStyle='#cdb277';g.lineWidth=.6;g.stroke()}g.beginPath();g.arc(0,0,r*.24,0,7);g.fillStyle='#e0ae45';g.fill();g.restore()}
// a vine that corkscrews down each side as the page scrolls
function vine(side,scroll,t){
 const ex=side<0?left+col*.025:left+col*.975,amp=col*.028,pt=y=>{const ph=(y+scroll)/62+t*.5*side;return [ex+Math.sin(ph)*amp,Math.cos(ph),ph]};
 for(const back of [true,false]){
  g.beginPath();for(let y=-20;y<H+20;y+=6){const [x]=pt(y);y<-19?g.moveTo(x,y):g.lineTo(x,y)}
  if(back){g.strokeStyle='#a98a4c';g.lineWidth=1.3;g.stroke()}
  for(let y=-(scroll%34)-34;y<H+34;y+=34){const [x,d,ph]=pt(y);if((d<0)!==back)continue;const s=.75+d*.25,n=Math.round((y+scroll)/34);
   if(n%3===0)bud(x,y,col*.022*s,ph);else leaf(x,y,(side<0?0:Math.PI)+(n%2?.75:-.75)+Math.sin(t*1.6+n)*.18,col*.062*s,.35+Math.abs(Math.cos(ph*.7))*.65,n%2?'#cdb577':'#b3b98e')}
 }}
function get(side,i){const key=side+':'+i;let f=flowers.get(key);
 if(!f){const o=(((i*2+(side>0?1:0))%3)+3)%3,kinds=['peony','lotus','wine'];f={kind:kinds[(((i+(side>0?1:0))%3)+3)%3],bloom:0,spin:i*1.3,boost:0,big:[1,.74,.86][o]};flowers.set(key,f)}return f}
let live=[];
function frame(now){
 const t=now/1000,dt=Math.min(.05,(now-last)/1000||.016);last=now;
 const st=document.body.style;mx+=((parseFloat(st.getPropertyValue('--px'))||0)-mx)*.08;my+=((parseFloat(st.getPropertyValue('--py'))||0)-my)*.08;
 g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
 const scroll=scroller.scrollTop,gap=col*.72;live=[];
 for(const side of [-1,1]){
  vine(side,scroll*1.08,t);
  const off=side<0?gap*.32:gap*.82,first=Math.floor((scroll*1.15-off-gap)/gap);
  for(let i=first;i<first+H/gap+3;i++){
   const y=i*gap+off-scroll*1.15;if(y<-col*.2||y>H+col*.2)continue;
   const f=get(side,i),near=Math.max(0,1-Math.abs(y-H*.5)/(H*.52));
   const want=still?1:Math.min(1,.12+near*1.5);f.bloom+=(want-f.bloom)*(still?1:.035);f.boost*=.95;
   f.spin+=dt*(.12*side+f.boost*7)+0;f.t=still?0:t+i;
   f.R=col*.14*f.big*(1+f.boost*.35)*(1-.45*Math.max(0,Math.min(1,(y/H-.78)/.12)));f.x=left+(side<0?col*.012:col*.988)+mx*col*.012*side;f.y=y+(still?0:Math.sin(t*.9+i)*4);
   f.tx=-.42+my*.38+(y/H-.5)*.7;f.ty=-side*.62+mx*.42;
   leaf(f.x,f.y,side<0?-.9:Math.PI+.9,f.R*1.35,.7+Math.sin(t+i)*.15,'#c9c394');leaf(f.x,f.y,side<0?1:Math.PI-1,f.R*1.25,.65,'#d6bd7c');
   flower(f);live.push(f)}
 }
 // gilt butterflies
 if(!still)for(let i=0;i<2;i++){const u=t*(.11+i*.025)+i*3.3,x=left+col*(.5+.43*Math.sin(u*1.7+i)),y=H*(.46+.36*Math.sin(u*1.13+i*2)),dir=Math.atan2(Math.cos(u*1.13+i*2)*.5,Math.cos(u*1.7+i)),flap=.18+Math.abs(Math.sin(t*9+i))*.82,s=col*.025;
  g.save();g.translate(x,y);g.rotate(dir+Math.PI/2);g.shadowColor='rgba(110,70,20,.35)';g.shadowBlur=5*dpr;g.shadowOffsetY=10*dpr;
  for(const m of [-1,1]){g.save();g.scale(m*flap,1);const gr=g.createRadialGradient(0,0,1,0,0,s*1.7);gr.addColorStop(0,'#8c6428');gr.addColorStop(.55,'#e4bd6c');gr.addColorStop(1,'#fff3cf');g.fillStyle=gr;
   g.beginPath();g.moveTo(0,-s*.2);g.bezierCurveTo(s*.5,-s*1.5,s*1.9,-s*1.3,s*1.35,-s*.25);g.bezierCurveTo(s*1.15,s*.05,s*.6,s*.05,0,0);g.bezierCurveTo(s*1.4,s*.15,s*1.15,s*1.25,s*.55,s*1.05);g.bezierCurveTo(s*.25,s*.9,s*.05,s*.5,0,s*.2);g.fill();g.strokeStyle='#a87c34';g.lineWidth=.7;g.stroke();g.restore()}
  g.fillStyle='#5a3a16';g.beginPath();g.ellipse(0,s*.1,s*.09,s*.6,0,0,7);g.fill();g.restore()}
 // petals thrown by a tap
 bits=bits.filter(b=>b.life>0);
 for(const b of bits){b.life-=dt*.65;b.vy+=260*dt;b.vx*=.985;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;g.save();g.translate(b.x,b.y);g.rotate(b.a);g.scale(1,Math.cos(b.a*1.7));g.globalAlpha=Math.min(1,b.life*1.6);
  g.fillStyle=b.c;g.beginPath();g.moveTo(-b.s,0);g.quadraticCurveTo(0,-b.s*.95,b.s,0);g.quadraticCurveTo(0,b.s*.95,-b.s,0);g.fill();g.restore()}
 if(!still)raf=requestAnimationFrame(frame)}
addEventListener('pointerdown',e=>{if(still)return;
 const hit=live.find(f=>Math.hypot(e.clientX-f.x,e.clientY-f.y)<f.R*1.05);
 if(hit){hit.boost=1;hit.bloom=.15}
 const n=hit?34:7,cs=hit?[KIND[hit.kind].L[0][6],KIND[hit.kind].L[2][6],'#e9c777']:['#f4c6ca','#fbefd2','#e0b862'];
 for(let i=0;i<n;i++){const a=Math.random()*6.283,v=50+Math.random()*(hit?260:130);bits.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,a:a,va:(Math.random()-.5)*9,s:3+Math.random()*(hit?7:3),c:cs[i%3],life:.7+Math.random()*.6})}
},{passive:true,signal:listeners.signal});
if(still){scroller.addEventListener('scroll',()=>frame(0),{signal:listeners.signal});frame(0)}else raf=requestAnimationFrame(frame);
return ()=>{listeners.abort();cancelAnimationFrame(raf)};
}
