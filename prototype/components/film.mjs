import {PHOTO_ITEMS as photos,ROLLS,local} from './life-content.mjs?v=21.2-field-notes';
const tr=(lang,en,zh)=>lang==='zh'?zh:en;
const number=n=>String(n).padStart(2,'0');
const byPlace=id=>photos.filter(photo=>photo.place===id);
const travel=['0839','4908','3525','6272','8295','0180','0041','0187','7180','8224','5296','7094','7182','3805'].map(id=>photos.find(photo=>photo.id===id));
const arrows=(lang,kind)=>[-1,1].map((step,i)=>`<button type="button" class="object-arrow" data-${kind}-step="${step}" aria-label="${kind==='film'?tr(lang,i?'Next roll':'Previous roll',i?'下一卷':'上一卷'):tr(lang,i?'Next photo':'Previous photo',i?'下一张照片':'上一张照片')}"><span class="life-icon icon-${i?'right':'left'}" aria-hidden="true"></span></button>`).join('');
// This frame was stored sideways. Display it upright without altering the photograph.
const orientation=photo=>photo.id==='0041'?' data-turn-left':'';
function grid(index,lang){
 return photos.slice(index*6,index*6+6).map((item,i)=>`<button type="button" class="contact-frame" data-life-object="photography:${item.id}" aria-haspopup="dialog" aria-label="${local(item.title,lang)}"><img${orientation(item)} src="${item.thumb}" alt="" width="${item.width}" height="${item.height}" loading="lazy" decoding="async"><span class="frame-number">${number(index*6+i+1)}</span></button>`).join('');
}
export function renderFilm(lang){
 return `<div class="contact-sheet" role="group" aria-label="${tr(lang,'Photographs by Ying Jin','Ying Jin 的摄影集')}"><div class="film-toolbar"><span class="film-label" aria-live="polite">01 / 03　${local(ROLLS[0],lang)}</span>${arrows(lang,'film')}</div><div class="film-gate"><div class="contact-grid">${grid(0,lang)}</div></div>
 <span class="film-label film-label-bottom">${tr(lang,'16 FRAMES BY YING JIN','摄影 / YING JIN · 共 16 张')}</span></div>`;
}
export function travelAlbum(lang){
 return `<button type="button" class="travel-album text-link" data-life-object="album:0839" aria-haspopup="dialog"><span aria-hidden="true">${[travel[2],travel[5],travel[0]].map(p=>`<img src="${p.thumb}" alt="" loading="lazy">`).join('')}</span>${tr(lang,'Travel photos','翻阅旅行相册')} ↗</button>`;
}
export function placePhotos(id,lang){
 const frames=byPlace(id);
 if(!frames.length)return '';
 return `<div class="souvenir-photos">${frames.map(p=>`<figure><span class="place-photo"><img${orientation(p)} width="${p.width}" height="${p.height}" src="${p.image}" alt="${local(p.caption,lang)}"></span><figcaption>${local(p.title,lang)}</figcaption></figure>`).join('')}</div>`;
}
function bindSwipe(el,advance){
 let start=null,swiped=false;
 el.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  swiped=false;
  start={x:e.clientX,y:e.clientY,id:e.pointerId};
  // Keep taps on their individual button, even when the finger leaves the frame.
  e.target.setPointerCapture(e.pointerId);
 });
 el.addEventListener('pointercancel',()=>{start=null;});
 el.addEventListener('pointerup',e=>{
  if(!start||e.pointerId!==start.id)return;
  const x=e.clientX-start.x,y=e.clientY-start.y;start=null;
  swiped=Math.hypot(x,y)>8;
  if(Math.abs(x)>el.clientWidth*.13&&Math.abs(x)>Math.abs(y)*1.4)advance(x<0?1:-1);
 });
 el.addEventListener('click',e=>{
  if(swiped&&e.detail!==0){e.preventDefault();e.stopPropagation();}
 },{capture:true});
}
// Move the previous and incoming rolls together. Keep the original buttons live
// until their replacements are decoded, including when taps outpace loading.
export function stepIndex(position,step,length){
 return ((position+step)%length+length)%length;
}
export function mountFilm(root,lang){
 const film=root.querySelector('.contact-sheet');
 if(!film)return ()=>{};
 const gate=film.querySelector('.film-gate');
 const toolbar=film.querySelector('.film-label');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let roll=0,latest=0;
 function settle(){
  gate.querySelector('[inert]')?.remove();
  gate.removeAttribute('data-turn');
 }
 async function turn(step){
  const pending=++latest;
  roll=stepIndex(roll,step,ROLLS.length);
  const next=document.createElement('div');
  next.className='contact-grid';
  next.innerHTML=grid(roll,lang);
  const loads=[...next.querySelectorAll('img')].map(img=>{
   img.loading='eager';
   return img.decode?.().catch(()=>{});
  });
  await Promise.all(loads);
  if(pending!==latest||!film.isConnected)return;
  settle();
  const prior=gate.firstElementChild;
  const focus=[...prior.children].indexOf(document.activeElement);
  if(reduced.matches)gate.replaceChildren(next);
  else{
   prior.inert=true;
   prior.setAttribute('aria-hidden','true');
   gate.append(next);
   gate.dataset.turn=step>0?'next':'previous';
   next.addEventListener('animationend',event=>{
    if(event.target===next&&gate.lastElementChild===next)settle();
   });
  }
  toolbar.textContent=number(roll+1)+' / '+number(ROLLS.length)+'　'+local(ROLLS[roll],lang);
  if(focus!==-1)next.children[Math.min(focus,next.childElementCount-1)].focus({preventScroll:true});
 }
 film.querySelectorAll('[data-film-step]').forEach(b=>b.addEventListener('click',()=>turn(Number(b.dataset.filmStep))));
 film.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||!['ArrowRight','ArrowLeft'].includes(e.key))return;
  e.preventDefault();turn(e.key==='ArrowRight'?1:-1);
 });
 gate.addEventListener('pointerdown',settle,true);
 reduced.addEventListener('change',settle);
 bindSwipe(gate,turn);
 return ()=>{latest++;settle();reduced.removeEventListener('change',settle);};
}
function print(photo,lang){
 return `<img data-detail-object${orientation(photo)} src="${photo.image}" width="${photo.width}" height="${photo.height}" alt="${local(photo.caption,lang)}" draggable="false">`;
}
export function photoViewer(kind,id,lang){
 const items=kind==='album'?travel:photos,i=items.findIndex(p=>p.id===id);
 if(i<0)return null;
 const photo=items[i];
 return `<article class="film-viewer" data-album="${kind}" data-index="${i}">
 <figure class="film-print">${print(photo,lang)}</figure>
 <div class="film-footer"><div aria-live="polite" aria-atomic="true">
 <small>${number(i+1)} / ${items.length}</small>
 <h2 id="detail-title">${local(photo.title,lang)}</h2></div>
 ${arrows(lang,'photo')}</div><p>${local(photo.caption,lang)}</p></article>`;
}
export function mountViewer(root,lang){
 const viewer=root.querySelector('.film-viewer');if(!viewer)return;
 const items=viewer.dataset.album==='album'?travel:photos;
 const figure=viewer.querySelector('.film-print');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const clear=()=>figure.querySelector('[aria-hidden]')?.remove();
 reduced.addEventListener('change',clear);
 let index=Number(viewer.dataset.index),ticket=0;
 async function show(step){
  index=stepIndex(index,step,items.length);
  const frame=items[index],pending=++ticket;
  const swap=document.createElement('div');
  swap.innerHTML=print(frame,lang);
  const img=swap.firstElementChild;
  try{await img.decode();}catch{}
  if(ticket!==pending||!viewer.isConnected)return;
  clear();
  if(reduced.matches)figure.replaceChildren(img);
  else{
   const previous=figure.firstElementChild;
   previous.setAttribute('aria-hidden','true');
   previous.removeAttribute('data-detail-object');
   figure.append(img);
   img.addEventListener('animationend',()=>previous.remove(),{once:true});
  }
  viewer.querySelector('small').textContent=number(index+1)+' / '+items.length;
  viewer.querySelector('h2').textContent=local(frame.title,lang);
  viewer.querySelector('p').textContent=local(frame.caption,lang);
 }
 bindSwipe(figure,show);
 const dialog=viewer.closest('dialog');
 const keys=e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||!['ArrowRight','ArrowLeft'].includes(e.key))return;
  e.preventDefault();show(e.key==='ArrowRight'?1:-1);
 };
 dialog.addEventListener('keydown',keys);
 dialog.addEventListener('close',()=>{
  ++ticket;
  dialog.removeEventListener('keydown',keys);
  reduced.removeEventListener('change',clear);
  clear();
 },{once:true});
 viewer.querySelectorAll('[data-photo-step]').forEach(b=>b.addEventListener('click',()=>show(Number(b.dataset.photoStep))));
}
