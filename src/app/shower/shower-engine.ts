// @ts-nocheck
// Petal showers for the doors and section arrivals, soft fireworks at the end.
export function startShower() {
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return ()=>{};
const listeners=new AbortController(),observers=[];
const cv=document.createElement('canvas');cv.id='shower';cv.setAttribute('aria-hidden','true');document.body.append(cv);
const g=cv.getContext('2d'),$=id=>document.getElementById(id),R=(a,b)=>a+Math.random()*(b-a);
let W=0,H=0,d=1,col=0,left=0,bits=[],sparks=[],raf=0,last=0,timers=[];
function size(){d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;col=Math.min(W,H*.527,480);left=(W-col)/2}
addEventListener('resize',size,{signal:listeners.signal});size();
const later=(ms,f)=>timers.push(setTimeout(f,ms)),stop=()=>{timers.forEach(clearTimeout);timers=[];bits=[];sparks=[]};
const KINDS=['gold','ivory','jas','gold','peony','ivory','gold'];
function bit(x,y,vx,vy,delay){const k=KINDS[Math.random()*KINDS.length|0];bits.push({k,x,y,vx,vy,a:R(0,6.3),va:R(-4,4),f:R(0,6.3),s:col*(R(.008,.018)),w:-delay,life:R(4,6)})}
function rain(n,spread){for(let i=0;i<n;i++)bit(left+R(0,col),R(-60,-10),R(-18,18),R(40,130),R(0,spread));go()}
function cannon(n){for(const side of [-1,1])for(let i=0;i<n;i++)bit(left+(side<0?0:col),H*.8,-side*R(40,col*.95),-R(H*.45,H*1.05),R(0,.25));go()}
function burst(x,y){const hue=['#c9a14e','#b8903f','#dcbb6c','#a9843f'][Math.random()*4|0];for(let i=0;i<34;i++){const a=i/34*6.283,v=R(.55,1)*col*(i%2?.5:.34);sparks.push({x,y,px:x,py:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:i%3?hue:'#f6d98a',life:R(.8,1.4)})}go()}
function draw(b){g.save();g.translate(b.x,b.y);g.rotate(b.a);g.scale(1,.35+.65*Math.abs(Math.cos(b.f)));g.globalAlpha=Math.min(1,b.life);const s=b.s;
 if(b.k==='jas'){g.fillStyle='#fffdf4';g.strokeStyle='#c2ac70';g.lineWidth=.6;for(let i=0;i<5;i++){g.rotate(1.2566);g.beginPath();g.ellipse(0,-s*.6,s*.3,s*.62,0,0,7);g.fill();g.stroke()}g.fillStyle='#e8a51f';g.beginPath();g.arc(0,0,s*.22,0,7);g.fill()}

 else if(b.k==='gold'){g.fillStyle='#d9a93e';g.beginPath();for(let i=0;i<8;i++){const r=i%2?s*.22:s*.9;g.lineTo(Math.cos(i*.785)*r,Math.sin(i*.785)*r)}g.fill()}
 else{g.fillStyle=b.k==='peony'?'#eda7b3':b.k==='wine'?'#8d1f38':b.k==='ivory'?'#f7e6bd':'#9aab7c';g.beginPath();g.moveTo(-s,0);g.bezierCurveTo(-s*.5,-s,s*.8,-s*.9,s,0);g.bezierCurveTo(s*.8,s*.9,-s*.5,s,-s,0);g.fill()}
 g.restore()}
function frame(now){const dt=Math.min(.05,(now-last)/1000||.016);last=now;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);
 bits=bits.filter(b=>b.life>0&&b.y<H+40);sparks=sparks.filter(s=>s.life>0);
 for(const b of bits){if(b.w<0){b.w+=dt;continue}b.life-=dt;b.vy+=(b.vy<110?190:-b.vy*1.6)*dt;if(b.vy<0)b.vy*=1-dt*.9;b.vx*=1-dt*.9;b.f+=dt*5;b.a+=b.va*dt;b.x+=(b.vx+Math.sin(b.f*.6)*22)*dt;b.y+=b.vy*dt;draw(b)}
 for(const s of sparks){s.life-=dt;s.px=s.x;s.py=s.y;s.vx*=1-dt*2.4;s.vy=s.vy*(1-dt*2.4)+70*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;g.globalAlpha=Math.max(0,Math.min(1,s.life));g.strokeStyle=s.c;g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(s.x-s.vx*.06,s.y-s.vy*.06);g.lineTo(s.x,s.y);g.stroke();g.beginPath();g.arc(s.x,s.y,1.5,0,7);g.fillStyle=s.c;g.fill()}
 g.globalAlpha=1;raf=bits.length||sparks.length?requestAnimationFrame(frame):0}
function go(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
const fire=(ms,x,y)=>later(ms,()=>burst(left+col*x,H*y));
function watch(el,name,on,off){let had=el.classList.contains(name);const m=new MutationObserver(()=>{const has=el.classList.contains(name);if(has!==had){had=has;has?on():off&&off()}});m.observe(el,{attributes:true,attributeFilter:['class']});observers.push(m)}
watch($('gate'),'opened',()=>later(1300,()=>rain(30,1.4)),stop);
for(const id of ['fest','story','loc'])watch($(id),'seen',()=>rain(9,1.4));
let bye=0;const io=new IntersectionObserver(([e])=>{clearInterval(bye);if(e.isIntersecting&&$('gate').classList.contains('opened')){const go1=()=>burst(left+col*R(.15,.85),H*R(.08,.3));go1();rain(12,2);bye=setInterval(go1,3200)}},{threshold:.6});io.observe($('bye'));
return ()=>{listeners.abort();observers.forEach(o=>o.disconnect());io.disconnect();clearInterval(bye);stop();cancelAnimationFrame(raf);cv.remove()};
}
