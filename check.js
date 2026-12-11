(() => {
'use strict';
const photos = [
['Sumit · 01','the birthday boy'],['Sumit · 02','main character energy'],['Sumit · 03','a classic portrait'],
['Sumit · 04','good times by the water'],['Sumit · 05','the candid collection'],['Sumit · 06','effortlessly cool'],
['Sumit · 07','a little throwback'],['Sumit · 08','lights, camera, Sumit'],['Sumit · 09','moments worth keeping'],
['Sumit · 10','golden hour memories'],['Sumit · 11','the casual side'],['Sumit · 12','no bad angles'],
['Sumit · 13','just being iconic'],['Sumit · 14','the formal era'],['Sumit · 15','school-day legend'],
['Sumit · 16','a quiet moment'],['Sumit · 17','black & white mood'],['Sumit · 18','the signature look'],
['Sumit · 19','one for the memories']
];
const stage=document.getElementById('photoStage');
const lightbox=document.getElementById('photoLightbox');
const lightboxImage=document.getElementById('lightboxImage');
const lightboxCaption=document.getElementById('lightboxCaption');
let lastFrame=null;
photos.forEach(([name,caption],i)=>{
  const frame=document.createElement('button');
  frame.type='button';frame.className='photo-frame';
  frame.setAttribute('aria-label','Open photograph: '+caption);
  const picture=document.createElement('div');picture.className='frame-photo';
  const img=document.createElement('img');img.src=`photos/sumit-${String(i+1).padStart(2,'0')}.jpg`;img.alt=name;img.loading=i<4?'eager':'lazy';
  img.onerror=()=>{picture.style.background='linear-gradient(145deg,#d4b9d9,#f7c4d2 52%,#a7a2d6)';};
  picture.appendChild(img);
  const label=document.createElement('div');label.className='frame-caption';label.textContent=caption;
  frame.append(picture,label);frame.addEventListener('click',()=>openPhoto(img.src,name,caption,frame));stage.appendChild(frame);
});
function openPhoto(src,name,caption,frame){lastFrame=frame;lightboxImage.src=src;lightboxImage.alt=name;lightboxCaption.textContent=caption;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closePhoto(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';if(lastFrame){lastFrame.focus({preventScroll:true});lastFrame=null;}}
document.getElementById('closeLightbox').addEventListener('click',closePhoto);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closePhoto();});
const room=document.getElementById('birthdayRoom'),intro=document.getElementById('roomIntro'),reveal=document.getElementById('cakeReveal');
let timers=[],raf=0,particles=[],endAt=0;
const canvas=document.getElementById('fireworksCanvas'),ctx=canvas.getContext('2d');
function resize(){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
resize();addEventListener('resize',resize);
function burst(x,y){const colors=['#ffd99b','#ff9fc8','#bca7ff','#a5eedc','#fff2de'];for(let i=0;i<64;i++){const a=Math.PI*2*i/64,s=1.2+Math.random()*3.2;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,color:colors[i%colors.length],size:1.5+Math.random()*2});}}
function draw(now){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.life>0);particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.life-=.012;ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;if(now<endAt||particles.length)raf=requestAnimationFrame(draw);else{ctx.clearRect(0,0,innerWidth,innerHeight);raf=0;}}
function fireworks(){endAt=performance.now()+3600;for(let i=0;i<8;i++)setTimeout(()=>burst(innerWidth*(.1+Math.random()*.8),innerHeight*(.12+Math.random()*.48)),i*380);if(!raf)raf=requestAnimationFrame(draw);}
function balloons(){const layer=document.getElementById('balloonLayer');layer.innerHTML='';const colors=['#ff9fc8','#bca7ff','#ffd99b','#a5eedc','#f5d9ff'];for(let i=0;i<22;i++){const b=document.createElement('i');b.className='balloon';b.style.left=Math.random()*94+'%';b.style.background=colors[i%colors.length];b.style.setProperty('--duration',6+Math.random()*5+'s');b.style.setProperty('--drift',-35+Math.random()*70+'px');b.style.animationDelay=Math.random()*1.8+'s';layer.appendChild(b);}}
function clearTimers(){timers.forEach(clearTimeout);timers=[];}
function openRoom(e){if(e)e.preventDefault();clearTimers();room.classList.add('active');room.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';intro.classList.remove('hide');reveal.classList.remove('show');reveal.setAttribute('aria-hidden','true');balloons();fireworks();timers.push(setTimeout(()=>intro.classList.add('hide'),1900));timers.push(setTimeout(()=>{reveal.classList.add('show');reveal.setAttribute('aria-hidden','false');},2500));}
function resetCake(){document.querySelectorAll('#birthdayRoom .flame').forEach(f=>f.classList.remove('off'));blow.disabled=false;cut.disabled=true;cake.classList.remove('cake-cut');note.textContent='Close your eyes. Think of something good.';wish.textContent='May this year be your best plot twist yet.';}
function closeRoom(){clearTimers();room.classList.remove('active');room.setAttribute('aria-hidden','true');document.body.style.overflow='';if(raf){cancelAnimationFrame(raf);raf=0;}particles=[];ctx.clearRect(0,0,innerWidth,innerHeight);resetCake();}
document.getElementById('openBirthdayRoom').addEventListener('click',openRoom);
document.getElementById('navBirthdayRoom').addEventListener('click',openRoom);
document.getElementById('closeBirthdayRoom').addEventListener('click',closeRoom);
const candles=[...document.querySelectorAll('#birthdayRoom .flame')],blow=document.getElementById('blowBtn'),cut=document.getElementById('cutBtn'),cake=document.getElementById('birthdayCake'),note=document.getElementById('cakeNote'),wish=document.getElementById('wishLine');
blow.addEventListener('click',()=>{candles.forEach(f=>f.classList.add('off'));for(let i=0;i<3;i++){const smoke=document.createElement('span');smoke.className='cake-smoke';smoke.style.left=(30+i*18)+'%';smoke.style.top='4px';cake.appendChild(smoke);setTimeout(()=>smoke.remove(),1600);}blow.disabled=true;cut.disabled=false;note.textContent='Wish made. Now for the best part…';fireworks();});
cut.addEventListener('click',()=>{cake.classList.add('cake-cut');cut.disabled=true;note.textContent='A slice of happiness, coming right up.';wish.textContent='HAPPY BIRTHDAY, SUMIT! ✦';fireworks();for(let i=0;i<5;i++)setTimeout(()=>burst(innerWidth*(.2+Math.random()*.6),innerHeight*(.2+Math.random()*.4)),i*180);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(lightbox.classList.contains('open'))closePhoto();else if(room.classList.contains('active'))closeRoom();}});
})();