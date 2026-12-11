(() => {
'use strict';

const musicAudio=document.getElementById('birthdayAudio');
const musicSelect=document.getElementById('musicSelect');
const musicToggle=document.getElementById('musicToggle');
const musicTrackName=document.getElementById('musicTrackName');
const musicStatus=document.getElementById('musicStatus');
const musicBase='https://catgotyourtonguelilmouse-dev.github.io/Happy-Birthday-birthday-boy/';
const musicTracks={
  english:{src:musicBase+'sumit-birthday-english.mp3',title:"This One's for You, Sumit"},
  hindi:{src:musicBase+'sumit-birthday-hindi.mp3',title:'Janamdin Mubarak, Sumit'}
};
const entryGate=document.getElementById('entryGate');
const enterSite=document.getElementById('enterSite');
const stayOutside=document.getElementById('stayOutside');
enterSite.addEventListener('click',()=>{
  entryGate.classList.add('hidden');
  document.body.style.overflowX='hidden';
  musicStatus.textContent='Starting birthday music…';
  musicAudio.src=musicTracks[musicSelect.value] ? musicTracks[musicSelect.value].src : musicTracks.english.src;
  musicAudio.load();
  const start=musicAudio.play();
  if(start&&typeof start.then==='function'){
    start.then(()=>{musicButton('Ⅱ','Pause birthday song');musicStatus.textContent='Now playing';})
      .catch(error=>{musicButton('▶','Play birthday song');musicStatus.textContent='Tap play if music does not start: '+(error&&error.message?error.message:'audio unavailable');});
  }
});
stayOutside.addEventListener('click',()=>{
  const question=document.querySelector('.entry-question');
  question.textContent='Whenever you’re ready.';
  stayOutside.textContent='Stay here';
});

function musicButton(state,label){musicToggle.textContent=state;musicToggle.setAttribute('aria-label',label);}
function setMusicTrack(key){
  const track=musicTracks[key]||musicTracks.english;
  musicAudio.pause();musicAudio.src=track.src;musicAudio.load();
  musicTrackName.textContent=track.title;musicButton('▶','Play birthday song');
  musicStatus.textContent='Ready — tap play';
}
musicSelect.addEventListener('change',()=>setMusicTrack(musicSelect.value));
musicToggle.addEventListener('click',()=>{
  if(!musicAudio.paused){musicAudio.pause();return;}
  musicStatus.textContent='Loading song…';musicButton('…','Loading birthday song');
  const attempt=musicAudio.play();
  if(attempt&&typeof attempt.then==='function'){
    attempt.then(()=>{musicButton('Ⅱ','Pause birthday song');musicStatus.textContent='Now playing';})
    .catch(error=>{musicButton('▶','Play birthday song');musicStatus.textContent='Could not play: '+(error&&error.message?error.message:'audio unavailable');});
  }
});
musicAudio.addEventListener('playing',()=>{musicButton('Ⅱ','Pause birthday song');musicStatus.textContent='Now playing';});
musicAudio.addEventListener('pause',()=>{if(musicAudio.ended)return;musicButton('▶','Play birthday song');if(musicAudio.currentTime>0)musicStatus.textContent='Paused';});
musicAudio.addEventListener('waiting',()=>{musicStatus.textContent='Buffering…';});
musicAudio.addEventListener('error',()=>{const code=musicAudio.error?musicAudio.error.code:'unknown';musicButton('▶','Play birthday song');musicStatus.textContent='Audio error '+code+' — check Pages audio URL';});
musicAudio.addEventListener('ended',()=>{musicButton('▶','Play birthday song');musicStatus.textContent='Track ended';});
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
function fireworks(intense=false){
  endAt=performance.now()+(intense?4300:3600);
  const count=intense?42:8,spacing=intense?100:380;
  for(let i=0;i<count;i++){
    setTimeout(()=>{
      const x=innerWidth*(intense?.035+Math.random()*.93:.1+Math.random()*.8);
      const y=innerHeight*(intense?.035+Math.random()*.88:.12+Math.random()*.48);
      burst(x,y);
      if(intense){
        burst(Math.min(innerWidth-8,Math.max(8,x+(Math.random()-.5)*130)),
              Math.min(innerHeight-8,Math.max(8,y+(Math.random()-.5)*110)));
      }
    },i*spacing);
  }
  if(!raf)raf=requestAnimationFrame(draw);
}
function balloons(){
  const layer=document.getElementById('balloonLayer');
  layer.innerHTML='';
  layer.className='balloon-layer';
  const colors=['#ff9fc8','#bca7ff','#ffd99b','#a5eedc','#f5d9ff','#ffc5a8','#c6b5ff'];
  const columns=12,rows=10,cellW=100/columns,cellH=100/rows;
  for(let row=0;row<rows;row++){
    for(let col=0;col<columns;col++){
      const b=document.createElement('i');
      b.className='balloon';
      const width=cellW*1.24;
      const height=cellH*1.22;
      b.style.width=width+'vw';
      b.style.height=height+'vh';
      b.style.left=(col*cellW-cellW*.12)+'%';
      b.style.top=(row*cellH-cellH*.10)+'%';
      b.style.background=colors[(row*3+col)%colors.length];
      b.style.animationDelay=(row*.035+col*.006)+'s';
      layer.appendChild(b);
    }
  }
  // Force style calculation before adding the animation class so every balloon
  // starts its shutter entrance, including on mobile Safari/Chrome.
  void layer.offsetWidth;
  layer.classList.add('curtain-active');
}
function clearTimers(){timers.forEach(clearTimeout);timers=[];}
function openRoom(e){
  if(e)e.preventDefault();
  clearTimers();
  room.classList.add('active','shutter-show');
  room.classList.remove('cake-uncovered');
  room.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  intro.classList.remove('hide');
  reveal.classList.remove('show');
  reveal.setAttribute('aria-hidden','true');
  const layer=document.getElementById('balloonLayer');
  layer.className='balloon-layer';
  layer.innerHTML='';
  fireworks(true);
  // Fireworks fill the whole screen first.
  timers.push(setTimeout(()=>{
    balloons();
  },4300));
  // Keep the complete balloon curtain on screen briefly, then lift it upward.
  timers.push(setTimeout(()=>{
    layer.classList.remove('curtain-active');
    void layer.offsetWidth;
    layer.classList.add('curtain-lift');
  },6100));
  // Reveal the cake only after the balloon curtain has travelled off-screen.
  timers.push(setTimeout(()=>{
    room.classList.remove('shutter-show');
    room.classList.add('cake-uncovered');
    intro.classList.add('hide');
    reveal.classList.add('show');
    reveal.setAttribute('aria-hidden','false');
  },9000));
}
function resetCake(){document.querySelectorAll('#birthdayRoom .flame').forEach(f=>f.classList.remove('off'));blow.disabled=false;cut.disabled=true;cut.textContent='Cut the cake';cake.classList.remove('cake-cut');knife.classList.remove('show');cakeScene.classList.remove('knife-ready');knifeMode=false;swipes=0;pointerStart=null;swipeHint.textContent='Swipe down across the cake twice to cut it.';[...swipeProgress.children].forEach(dot=>dot.classList.remove('done'));sliceLine.classList.remove('visible');slicePiece.classList.remove('leaving');sliceGap.style.opacity='0';slicePiece.style.opacity='0';slicePiece.style.left='70%';sliceGap.style.opacity='0';knife.style.left='50%';sliceX=null;note.textContent='Close your eyes. Think of something good.';wish.textContent='May this year be your best plot twist yet.';}
function closeRoom(){clearTimers();room.classList.remove('active','shutter-show','cake-uncovered');room.setAttribute('aria-hidden','true');document.body.style.overflow='';const layer=document.getElementById('balloonLayer');layer.className='balloon-layer';layer.innerHTML='';if(raf){cancelAnimationFrame(raf);raf=0;}particles=[];ctx.clearRect(0,0,innerWidth,innerHeight);resetCake();}
document.getElementById('openBirthdayRoom').addEventListener('click',openRoom);
document.getElementById('navBirthdayRoom').addEventListener('click',openRoom);
document.getElementById('closeBirthdayRoom').addEventListener('click',closeRoom);
const candles=[...document.querySelectorAll('#birthdayRoom .flame')],blow=document.getElementById('blowBtn'),cut=document.getElementById('cutBtn'),cake=document.getElementById('birthdayCake'),note=document.getElementById('cakeNote'),wish=document.getElementById('wishLine');
blow.addEventListener('click',()=>{candles.forEach(f=>f.classList.add('off'));for(let i=0;i<3;i++){const smoke=document.createElement('span');smoke.className='cake-smoke';smoke.style.left=(30+i*18)+'%';smoke.style.top='4px';cake.appendChild(smoke);setTimeout(()=>smoke.remove(),1600);}blow.disabled=true;cut.disabled=false;note.textContent='Wish made. Now for the best part…';fireworks();});


const cakeScene=document.getElementById('cakeScene');
const knife=document.getElementById('cakeKnife');
const swipeHint=document.createElement('p');swipeHint.className='swipe-hint';swipeHint.id='swipeHint';swipeHint.textContent='Swipe down twice through the same spot to cut a slice.';
const swipeProgress=document.createElement('div');swipeProgress.className='swipe-progress';swipeProgress.setAttribute('aria-label','Cake cutting progress');
for(let i=0;i<2;i++){const dot=document.createElement('i');swipeProgress.appendChild(dot);}
document.querySelector('.cake-controls').after(swipeHint,swipeProgress);
let knifeMode=false,swipes=0,pointerStart=null,sliceX=null;
const sliceLine=document.createElement('div');sliceLine.className='cake-slice-line';cake.appendChild(sliceLine);
const sliceGap=document.createElement('div');sliceGap.className='cake-cut-gap';cake.appendChild(sliceGap);
const slicePiece=document.createElement('div');slicePiece.className='cake-slice-piece';slicePiece.setAttribute('aria-hidden','true');cake.appendChild(slicePiece);
function finishCakeCut(){
  cake.classList.add('cake-cut');
  slicePiece.classList.add('leaving');
  knife.classList.remove('show');knifeMode=false;cakeScene.classList.remove('knife-ready');
  swipeHint.textContent='A slice for you, Sumit. Enjoy! ✦';cut.disabled=true;cut.textContent='Cake cut!';
  wish.textContent='HAPPY BIRTHDAY, SUMIT! ✦';fireworks();
  for(let i=0;i<5;i++)setTimeout(()=>burst(innerWidth*(.2+Math.random()*.6),innerHeight*(.2+Math.random()*.4)),i*180);
}
cut.addEventListener('click',()=>{
  if(!blow.disabled || cut.disabled)return;
  knifeMode=true;swipes=0;pointerStart=null;sliceX=null;
  slicePiece.classList.remove('leaving');slicePiece.style.opacity='0';
  cake.classList.remove('cake-cut');sliceLine.classList.remove('visible');sliceGap.style.opacity='0';
  knife.classList.add('show');cakeScene.classList.add('knife-ready');
  cut.disabled=true;cut.textContent='Knife ready';
  swipeHint.textContent='Swipe down across the cake. Repeat in exactly the same place.';
  [...swipeProgress.children].forEach(dot=>dot.classList.remove('done'));
});
cakeScene.addEventListener('pointerdown',e=>{
  if(!knifeMode || e.target.closest('button'))return;
  const r=cake.getBoundingClientRect();
  if(e.clientX<r.left+20 || e.clientX>r.right-20 || e.clientY<r.top+45 || e.clientY>r.bottom-20)return;
  pointerStart={x:e.clientX,y:e.clientY,id:e.pointerId};
  if(cakeScene.setPointerCapture){try{cakeScene.setPointerCapture(e.pointerId);}catch(_){}}
});
cakeScene.addEventListener('pointerup',e=>{
  if(!knifeMode || !pointerStart || pointerStart.id!==e.pointerId)return;
  const dx=e.clientX-pointerStart.x,dy=e.clientY-pointerStart.y;
  const startX=pointerStart.x,startY=pointerStart.y;
  pointerStart=null;
  const r=cake.getBoundingClientRect();
  const valid=dy>35 && dy<r.height+30 && Math.abs(dx)<42 &&
    startX>=r.left+25 && startX<=r.right-25 &&
    startY>=r.top+48 && startY<=r.bottom-35;
  if(!valid){swipeHint.textContent='Start on the cake and swipe straight down.';return;}
  if(sliceX===null){
    sliceX=startX;
  }else if(Math.abs(startX-sliceX)>34){
    swipeHint.textContent='Keep the second cut in the same place as the first one.';return;
  }
  swipes++;
  const dot=swipeProgress.children[swipes-1];if(dot)dot.classList.add('done');
  const cakeRect=cake.getBoundingClientRect();
  const localX=Math.max(0,Math.min(cakeRect.width,startX-cakeRect.left));
  knife.style.left=(localX/cakeRect.width*100)+'%';
  knife.animate([
    {transform:'translate(-50%,0) rotate(-28deg)'},
    {transform:'translate(-50%,135px) rotate(-18deg)'},
    {transform:'translate(-50%,0) rotate(-28deg)'}
  ],{duration:480,easing:'ease-out'});
  sliceLine.style.left='70%';
  sliceLine.classList.add('visible');
  if(swipes===1){
    swipeHint.textContent='First cut made. Repeat the swipe in the same place!';
  }
  if(swipes>=2){
    swipeHint.textContent='The slice is coming out…';
    setTimeout(finishCakeCut,520);
  }
});
cakeScene.addEventListener('pointercancel',()=>{pointerStart=null;});

document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(lightbox.classList.contains('open'))closePhoto();else if(room.classList.contains('active'))closeRoom();}});
})();