const viewer=document.getElementById('photo-viewer');
const shots=Array.from(document.querySelectorAll('.shot'));
const image=document.getElementById('viewer-image');
const caption=document.getElementById('viewer-caption');
const count=document.getElementById('viewer-count');
let current=0,origin;
function show(index){current=(index+shots.length)%shots.length;const src=shots[current].querySelector('img');image.src=src.dataset.full;image.alt=src.alt;caption.textContent=src.alt;count.textContent=`${current+1} of ${shots.length}`;}
for(const [i,shot] of shots.entries())shot.addEventListener('click',()=>{origin=shot;show(i);viewer.showModal();});
document.querySelector('.viewer-close').addEventListener('click',()=>viewer.close());
document.getElementById('previous').addEventListener('click',()=>show(current-1));
document.getElementById('next').addEventListener('click',()=>show(current+1));
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();show(current+1);}if(e.key==='ArrowLeft'){e.preventDefault();show(current-1);}});
viewer.addEventListener('close',()=>origin?.focus());
viewer.addEventListener('click',e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();}});
image.addEventListener('error',()=>{caption.textContent='This photo could not load. Please try the next photo.';});
