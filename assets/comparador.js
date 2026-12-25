(()=>{const slider=document.getElementById('comparisonSlider');if(!slider)return;const before=slider.querySelector('.comparison-before'),after=document.getElementById('afterImage'),handle=document.getElementById('sliderHandle');let pos=50,drag=false;function set(v){pos=Math.max(0,Math.min(100,v));before.style.clipPath=`inset(0 ${100-pos}% 0 0)`;slider.querySelector('.before-tag').hidden=pos<23;slider.querySelector('.after-tag').hidden=pos>77;handle.style.left=pos+'%';slider.setAttribute('aria-valuenow',Math.round(pos))}function pointer(e){const r=slider.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)}slider.addEventListener('pointerdown',e=>{drag=true;slider.setPointerCapture(e.pointerId);pointer(e)});slider.addEventListener('pointermove',e=>{if(drag)pointer(e)});slider.addEventListener('pointerup',()=>drag=false);slider.addEventListener('pointercancel',()=>drag=false);slider.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='Home'||e.key==='End'){e.preventDefault();set(e.key==='Home'?0:e.key==='End'?100:pos+(e.key==='ArrowRight'?2:-2))}});
let selection=0;
document.querySelectorAll('.case-button').forEach(button=>button.addEventListener('click',async()=>{
 const ticket=++selection;
 const pair={local:[3,4],vivienda:[1,2],canalones:[5,6],sotano:[7,8],campana:[9,10]}[button.dataset.case];
 const images=pair.map(n=>{const img=new Image();img.src='assets/media/par-'+n+'.webp';return img});
 slider.setAttribute('aria-busy','true');
 try{
  await Promise.all(images.map(i=>i.decode()));
  if(ticket!==selection)return;
  before.src=images[0].src;after.src=images[1].src;
  before.alt=button.textContent+' antes';after.alt=button.textContent+' después';
  document.querySelectorAll('.case-button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  set(50);
 }finally{if(ticket===selection)slider.removeAttribute('aria-busy')}
}));
const dialog=document.querySelector('.photo-dialog'), im=dialog.querySelector('img');
function openPhoto(side){
 const right=side==='after';
 im.src=right?after.src:before.src; im.alt=right?after.alt:before.alt;
 dialog.querySelectorAll('[data-side]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.side===side)));
}
dialog.querySelectorAll('[data-side]').forEach(x=>x.onclick=()=>openPhoto(x.dataset.side));
document.querySelector('.expand-photo').onclick=()=>{openPhoto('after');dialog.showModal()};
dialog.querySelector('.close-photo').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
set(50)})();