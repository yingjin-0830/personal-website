const serial=index=>String(index+1).padStart(2,'0');
const tr=(lang,en,zh)=>lang==='zh'?zh:en;
export function recordStep(dx,dy,width,index,count){
 if(!(width>0)||Math.abs(dx)<width*.16||Math.abs(dx)<=Math.abs(dy)*1.2)return 0;
 const step=dx<0?1:-1;
 return index+step>=0&&index+step<count?step:0;
}
// Alternate sleeves are custom prints for this playlist.
const motifs=[
 '',
 '<circle cx="68" cy="40" r="30"/><path d="M0 69Q24 44 48 69T96 69T144 69V112H0Z" fill="var(--vinyl-ink)"/>',
 '<path d="M16 104V54A54 54 0 0 1 124 54V104H100V54A30 30 0 0 0 40 54V104Z"/><circle cx="70" cy="70" r="22" fill="var(--vinyl-ink)"/>',
 '<circle cx="70" cy="55" r="50"/><path d="M34 55a36 36 0 0 0 72 0Z" fill="var(--vinyl-ink)"/>',
 '<path d="M0 0H140V100H0Z"/><path d="M0 80L48 15 72 52 92 36 140 96V100H0Z" fill="var(--vinyl-ink)"/><circle cx="108" cy="20" r="12" fill="var(--paper)"/>',
 '<circle cx="49" cy="54" r="43"/><circle cx="90" cy="54" r="43" fill="var(--vinyl-ink)"/><circle cx="90" cy="54" r="22"/>',
 '<path d="M70 0 80 34 120 10 100 43 140 54 100 65 120 98 80 76 70 108 60 76 20 98 40 65 0 54 40 43 20 10 60 34Z"/><circle cx="70" cy="54" r="15" fill="var(--vinyl-ink)"/>'
];
const arm=`<svg class="tonearm" viewBox="0 0 200 200" fill="none" stroke="var(--metal-ink)" aria-hidden="true">
 <circle cx="192" cy="32" r="11" fill="var(--metal-mid)"/><circle cx="192" cy="32" r="8" fill="var(--metal-light)"/>
 <g class="arm-shaft" stroke-linejoin="round"><path d="M192 21V84L201 106V116" stroke-width="5"/><path d="M192 21V84L201 106V116" stroke="var(--metal-mid)" stroke-width="3.8"/><path d="M191 21V84L200 106V116" stroke="var(--metal-light)" stroke-width="1.4"/>
 <rect x="187" y="15" width="10" height="10" rx="2" fill="var(--metal-mid)"/>
 <path d="M189 18H195M189 21H195" stroke="var(--metal-light)"/>
 <rect x="197" y="105" width="8" height="15" rx="1.5" fill="var(--metal-ink)"/>
 <path d="M198 118H204" stroke="var(--vinyl-press-1)" stroke-width="3"/>
 <path d="M205 110H209V115" stroke="var(--metal-mid)" stroke-width="2"/>
 <circle cx="192" cy="32" r="5" fill="var(--metal-mid)"/><circle cx="192" cy="32" r="2" fill="var(--metal-light)"/></g></svg>`;
export function deckHTML(lang){
 return `<div class="record-deck">
 <button type="button" class="record-sleeve" data-playlist-toggle aria-expanded="false" aria-controls="ying-playlist" aria-label="${tr(lang,'Explore playlist','展开歌单')}">
 <img src="assets/life-objects/record-sleeve.webp" width="1254" height="1254" alt="" draggable="false" loading="lazy" decoding="async"><span class="record-print" aria-hidden="true"></span></button>
 <div class="disc-tray"><button type="button" class="vinyl-pocket" data-disc-toggle aria-describedby="disc-hint" aria-keyshortcuts="ArrowLeft ArrowRight" aria-label="${tr(lang,'Play record','播放唱片')}" disabled>
 <span class="disc-grip" aria-hidden="true"><span class="vinyl-disc"><img src="assets/life-objects/vinyl-record.webp" width="1024" height="1024" alt="" loading="lazy" decoding="async" draggable="false">
 <span class="vinyl-label"><span>YING JIN</span><b>01</b></span></span></span></button></div>
 ${arm}
 <div class="record-caption"><strong></strong><span id="disc-hint">${tr(lang,'Drag to change tracks · Tap to play','左右拖动换曲，轻点播放')}</span></div></div>`;
}
export function mountDeck(record,tracks,lang,on,change,toggle){
 const disc=record.querySelector('[data-disc-toggle]');
 const caption=record.querySelector('.record-caption strong');
 let index=-1,start=null,dragged=false;
 function release(){
  start=null;
  delete disc.dataset.dragging;
  disc.style.removeProperty('--drag-distance');
 }
 on(disc,'pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  dragged=false;
  start={id:e.pointerId,x:e.clientX,y:e.clientY,width:disc.getBoundingClientRect().width};
  disc.setPointerCapture(e.pointerId);
 });
 on(disc,'pointermove',e=>{
  if(!start||e.pointerId!==start.id)return;
  const dx=e.clientX-start.x,dy=e.clientY-start.y;
  if(Math.hypot(dx,dy)<7&&!dragged)return;
  dragged=true;
  if(Math.abs(dx)<Math.abs(dy))return;
  disc.dataset.dragging='true';
  disc.style.setProperty('--drag-distance',Math.max(-.85,Math.min(.85,dx/start.width)));
 });
 on(disc,'pointerup',e=>{
  if(!start||e.pointerId!==start.id)return;
  const step=recordStep(e.clientX-start.x,e.clientY-start.y,start.width,index,tracks.length);
  release();
  if(step){dragged=true;change(index+step);}
 });
 on(disc,'pointercancel',release);
 on(disc,'lostpointercapture',release);
 on(window,'blur',release);
 on(disc,'click',e=>{if(!e.detail||!dragged)toggle();});
 on(disc,'keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  const next=index+(e.key==='ArrowRight'?1:-1);
  if(tracks[next])change(next);
 });
 return (view,i)=>{
  if(index!==i){
   index=i;
   record.style.setProperty('--press-color',`var(--vinyl-press-${i+1})`);
   record.querySelector('.vinyl-label b').textContent=serial(i);
   record.querySelector('.record-print').innerHTML=i===0?'':`<span class="record-edition"><span>ON REPEAT　 /　 ${serial(i)}</span><svg viewBox="0 0 140 108">${motifs[i]}</svg><b></b></span>`;
   if(i)record.querySelector('.record-edition b').textContent=tracks[i].artist;
   caption.textContent=tracks[i].title;
  }
  const action=view.playing?tr(lang,'Pause','暂停'):tr(lang,'Play','播放');
  disc.setAttribute('aria-label',action+' · '+tracks[i].title);
  record.querySelector('#disc-hint').textContent=view.playing?tr(lang,'Drag to change tracks · Tap to pause','左右拖动换曲，轻点暂停'):tr(lang,'Drag to change tracks · Tap to play','左右拖动换曲，轻点播放');
 };
}
