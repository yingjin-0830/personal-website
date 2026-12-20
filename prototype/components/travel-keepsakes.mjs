const key='ying-travel-magnets-v1';
const text=(lang,en,zh)=>lang==='zh'?zh:en;
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const count=n=>String(n).padStart(2,'0');

// Order matters: the two ends of the visitor's route become the postmarks.
export function createCollection(places,storage){
 const ids=new Set(Object.keys(places).filter(id=>!places[id].locked));
 const seen=new Set();
 function restore(){
  try{
   const saved=JSON.parse(storage.getItem(key));
   if(Array.isArray(saved))for(const id of saved)if(ids.has(id))seen.add(id);
  }catch{/* Storage can be blocked. Keep this visit in memory. */}
 }
 restore();
 return {
  total:ids.size,
  get complete(){return seen.size===ids.size&&ids.size>0;},
  stops:()=>[...seen],
  visit(id){
   if(!ids.has(id)||seen.has(id))return false;
   restore();
   if(seen.has(id))return false;
   seen.add(id);
   try{storage.setItem(key,JSON.stringify([...seen]));}catch{}
   return true;
  }
 };
}

export function collectionProgress(lang='en'){
 return `<div class="souvenir-tools"><div class="souvenir-progress" data-collection-progress role="status" aria-live="polite" aria-atomic="true"></div>${bookLink(lang)}</div>`;
}

function progressText(collection,lang){
 const n=collection.stops().length;
 const number=`${count(n)} / ${count(collection.total)}`;
 return text(lang,number+' collected','已收藏 '+number);
}

function destination(id,lang){
 return window.YingI18n.localize(window.YingContent.places[id],lang).title;
}

export function syncCollection(root,collection,lang){
 const progress=root.querySelector('[data-collection-progress]');
 if(!progress)return;
 const stops=collection.stops(),done=collection.complete;
 const hint=done?text(lang,'Open the envelope','打开信封，查收明信片')
  :text(lang,'Tap a magnet to collect it','点开冰箱贴，集齐后有惊喜');
 const label=progressText(collection,lang);
 progress.innerHTML=`<span>${label}</span><span class="souvenir-track" aria-hidden="true">${Array.from({length:collection.total},(_,i)=>`<i${i<stops.length?' data-filled':''}></i>`).join('')}</span><span>${hint}</span>`;
 for(const button of root.querySelectorAll('[data-place]')){
  const id=button.dataset.place,secret=window.YingContent.places[id].locked;
  const collected=stops.includes(id);
  button.toggleAttribute('data-collected',collected);
  const check=button.querySelector('.place-name + span');
  if(check)check.textContent=collected?'✓':'+';
  if(secret&&done){
   const title=text(lang,'Your postcard','你的明信片');
   button.setAttribute('data-unlocked','');
   button.querySelector('.magnet-tooltip,.place-name').textContent=title;
   button.setAttribute('aria-label',text(lang,'Open your postcard','打开你的明信片'));
   const image=button.querySelector('img');
   if(image)image.src='assets/illustrations/letter.svg';
  }else if(collected){
   const name=destination(id,lang);
   button.setAttribute('aria-label',text(lang,`Explore ${name}, collected`,`查看${name}，已收藏`));
  }
 }
}

export function collectionNote(id,collection,lang){
 const secret=window.YingContent.places[id].locked;
 const left=collection.total-collection.stops().length;
 const status=secret
  ? text(lang,`Collect ${left} more ${left===1?'magnet':'magnets'} to open a postcard.`,`再收集 ${left} 枚冰箱贴，就能打开一张明信片。`)
  : progressText(collection,lang);
 const open=collection.complete&&!secret
  ? `<button type="button" class="text-link postcard-open" data-open-postcard>${text(lang,'Open your postcard','打开你的明信片')} <span aria-hidden="true">→</span></button>`:'';
 return `<div class="souvenir-note"><span>${secret?'':postmark()}${status}</span>${bookLink(lang)}${open}</div>`;
}

function postmark(){
 return '<svg class="souvenir-seal" viewBox="0 0 32 32" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="16" cy="16" r="14"/><circle cx="16" cy="16" r="11" stroke-dasharray="2 2"/><path stroke-width="2" d="m10 16 4 4 8-9"/></svg>';
}

export function postcard(collection,lang){
 if(!collection.complete)return '';
 const stops=collection.stops(),first=stops[0],last=stops.at(-1);
 const from=esc(destination(first,lang)),to=esc(destination(last,lang));
 const title=text(lang,'Wish you were here.','见字如面。');
 const route=text(lang,`From ${from} to ${to}`,`从${from}到${to}`);
 const message=text(lang,`You found all ${collection.total} little pieces of my travels. I left one more spot on the fridge for wherever life takes us next.`,`谢谢你陪我走过这 ${collection.total} 站。冰箱上还留了一个位置，等下一次出发。`);
 return `<article class="souvenir-letter">
  <h2 class="sr-only" id="detail-title">${text(lang,'Your travel postcard','你的旅行明信片')}</h2>
  <div class="postcard-stage">
   <div class="postcard-sheet">
    <div class="postcard-face postcard-front">
     <span class="postcard-edition">YING JIN &nbsp; / &nbsp; TRAVEL NOTES &nbsp; · &nbsp; Nº ${count(collection.total+1)}</span>
     <strong>${title}</strong>
     <img class="postcard-landscape" alt="" src="assets/illustrations/postcard-valley.svg" width="900" height="420">
    </div>
    <div class="postcard-face postcard-back" aria-hidden="true">
     <div class="postcard-message"><span class="postcard-edition">${text(lang,'A note from Ying','来自 Ying 的一张卡片')}</span>
      <strong>${route}</strong><p>${message}</p><span class="postcard-signature">Ying<span>.</span></span>
     </div>
     <div class="postcard-address" aria-hidden="true">
      <img src="assets/magnets/${last}.svg" alt="" width="96" height="96">
      <svg viewBox="0 0 180 90" fill="none" stroke="currentColor">
       <circle cx="128" cy="44" r="40"/><circle cx="128" cy="44" r="35"/>
       <path d="M2 33q15-8 30 0t30 0t30 0m-90 10q15-8 30 0t30 0t30 0m-90 10q15-8 30 0t30 0t30 0"/>
       <path d="m111 45 30-15-7 27-9-10-6 6 2-9zM121 44l20-14"/>
      </svg>
     </div>
    </div>
   </div>
  </div>
  <button type="button" data-turn-card class="text-link" aria-pressed="false">
   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 7V2m0 5h5M5 7a9 9 0 1 1-1.5 8"/></svg>
   <span>${text(lang,'Turn over','翻到背面')}</span>
  </button>
 </article>`;
}

export function turnPostcard(button,lang){
 const reverse=button.getAttribute('aria-pressed')!=='true';
 const letter=button.closest('.souvenir-letter');
 button.setAttribute('aria-pressed',String(reverse));
 button.querySelector('span').textContent=reverse?text(lang,'See the front','翻回正面'):text(lang,'Turn over','翻到背面');
 letter.toggleAttribute('data-reverse',reverse);
 letter.querySelector('.postcard-front').setAttribute('aria-hidden',String(reverse));
 letter.querySelector('.postcard-back').setAttribute('aria-hidden',String(!reverse));
}

// Small line drawings for the circular marks. Numbering follows the visitor,
// so the artwork never implies a date or the photographer's itinerary.
const landmarks={
 seattle:'M60 36v8m-15 8q15-13 30 0l-5 3H50zM54 56l-4 23m16-23 4 23m-10-23v23M39 78V67h6v11m30 0V63h6v15M35 79h50',
 boston:'M35 78h50M40 74V57h40v17M36 56l24-13 24 13zM44 60v11m8-11v11m8-11v11m8-11v11m8-11v11M51 47q2-12 9-12t9 12M60 35v-4',
 newyork:'M33 78h54M38 77V55h11v22m5 0V47h3v-7h6v7h3v30m-6-37v-8m11 45V51l5-5 5 5v26M43 60v4m17-10v15m16-12v8',
 shenzhen:'M33 78h54M36 73V58l9-6v21m6 0 4-27 5-12 5 12 4 27m-9-27v27m14 0V52q8-7 9 5v16M38 83h44',
 chicago:'M31 78h57M38 77V58h9v19m5 0V42h13v35M54 41V34m9 7V34m-6 14v21m14 8V58l4-8 5 8v19M36 83q12-5 24 0t24 0',
 florida:'M34 73h52M42 68a18 18 0 1 1 36 0zM60 36v-6m-15 11-4-6m34 6 4-6M36 51l-5-3m53 3 5-3M37 79q6-4 12 0t12 0t12 0t12 0M48 85h24',
 beijing:'M33 77h54M40 76V61h40v15M31 57q19 0 29-14 10 14 29 14l-8 4H39zM41 45q15-2 19-11 4 9 19 11l-6 3H47zM60 35v-5M49 64v9m22-9v9m-15 3v-7a4 4 0 0 1 8 0v7',
 northcarolina:'M31 72l18-24 20 24M54 54l13-15 23 33M41 59l8-2 7 3M32 77h56M38 83h44M72 60l7-9 7 9m-7-3v15',
 sandiego:'M60 35v35H38zM65 47l14 22H65zM33 73h54l-7 7H40zM35 86q6-4 12 0t12 0t12 0t12 0M60 36l8 3-8 3',
 sanfrancisco:'M30 72h60M44 78V41h5v37m22 0V41h5v37M30 64q11-4 14-20m5 0q11 37 22 0m5 0q3 16 14 20M37 61v10m19-11v11m8-11v11m19-10v10M34 83q6-4 12 0t12 0t12 0t12 0',
 losangeles:'M33 77h54M47 76q11-17 5-30m0 0q-15-11-21 2 12-4 21-2-13 1-14 14l14-14q11 1 13 11l-13-11q7-15 17-6l-17 6q2-16-9-13l9 13M75 76q-5-11-1-20m0 0q-9-6-12 2l12-2q8-9 14 0H74l8 8M43 82h34'
};

export function cityMark(id,lang,order){
 if(!Object.hasOwn(landmarks,id))return '';
 const label=esc(destination(id,lang).toUpperCase());
 const path='seal-'+id;
 return `<svg viewBox="0 0 120 120" class="city-mark" aria-hidden="true" fill="none" stroke="currentColor">
  <circle cx="60" cy="60" r="55" stroke-width="2.2"/><circle cx="60" cy="60" r="51.5" stroke-dasharray="1 2"/>
  <path id="${path}" d="M21 60a39 39 0 0 1 78 0" stroke="none"/>
  <text class="seal-name" text-anchor="middle" fill="currentColor" stroke="none"><textPath href="#${path}" startOffset="50%">${label}</textPath></text>
  <path d="${landmarks[id]}" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5"/>
  <path d="M18 67a43 43 0 0 0 21 30m42 0a43 43 0 0 0 21-30" stroke-width="2"/>
  <text class="seal-no" x="60" y="101" text-anchor="middle" fill="currentColor" stroke="none">${order?'Nº '+count(order):'· · ·'}</text>
 </svg>`;
}

export function visitStamp(id,collection,lang,fresh){
 const order=collection.stops().indexOf(id)+1;
 if(!order)return '';
 return `<span class="visit-mark" data-stamp="${esc(id)}"${fresh?' data-stamped':''}>${cityMark(id,lang,order)}</span>`;
}

function bookLink(lang){
 return `<button type="button" data-stamp-book class="text-link stamp-link" aria-haspopup="dialog">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M7 2v20m3-5h7"/><circle cx="13.5" cy="10" r="3"/></svg>
  ${text(lang,'Stamp book','旅行集章册')}<span aria-hidden="true">↗</span></button>`;
}

export function stampBook(collection,lang){
 const stops=collection.stops();
 const unvisited=Object.keys(window.YingContent.places).filter(id=>!window.YingContent.places[id].locked&&!stops.includes(id));
 const cells=[...stops,...unvisited].map((id,n)=>{
  const placed=n<stops.length;
  const name=esc(destination(id,lang));
  const label=placed?text(lang,`Revisit ${name}, stamp ${n+1}`,`重访${name}，第 ${n+1} 枚章`):text(lang,`Collect ${name}`,`收集${name}`);
  return `<button type="button" data-stamp="${id}" data-visit="${id}" aria-label="${label}"${placed?' data-printed':''}>
   ${cityMark(id,lang,placed?n+1:0)}<span>${name}</span></button>`;
 }).join('');
 const hint=collection.complete?text(lang,'All eleven stamps are yours. A postcard is waiting.','11 枚章已集齐，明信片在等你。')
  :text(lang,'Pick a place. Your stamps appear in the order you visit.','点选地点，印章会按你到访的顺序排好。');
 return `<article class="stamp-book">
  <header><span class="kicker">Ying Jin · Travel</span><span>${count(stops.length)} / ${collection.total}</span></header>
  <h2 id="detail-title">${text(lang,'Your stamp book','你的旅行集章册')}<span>.</span></h2>
  <p>${hint}</p>
  <div class="stamp-grid">${cells}
   ${collection.complete?`<button class="letter-slot" data-open-postcard type="button"><img src="assets/illustrations/letter.svg" alt=""><span>${text(lang,'Open postcard','拆明信片')}</span></button>`:
    `<div class="letter-slot"><img src="assets/illustrations/letter.svg" alt=""><span>${text(lang,'Postcard at 11','集齐 11 枚解锁')}</span></div>`}
  </div>
 </article>`;
}
