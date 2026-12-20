import {musePage,museProject} from './muse.mjs?v=22.3-detail';
import {renderFilm,travelAlbum,photoViewer} from './film.mjs?v=22.4-postmarks';
import {collectionProgress} from './travel-keepsakes.mjs?v=22.4-postmarks';
import {renderLifeNavigation} from './life-navigation.mjs?v=21.2-field-notes';
import {LIFE_CHAPTERS,COFFEE_ITEMS,DISHES,NOTEBOOK,SPOTIFY_PLAYLIST,local,getLifeItem} from './life-content.mjs?v=21.2-field-notes';
import {renderMusic} from './music.mjs?v=21.2-field-notes';
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const choose=(lang,en,zh)=>lang==='zh'?zh:en;
const img=(src,alt,cls='',extra='')=>`<img src="${escape(src)}" alt="${escape(alt)}" class="${cls}" loading="lazy" decoding="async" ${extra}>`;
const objectButton=(kind,item,lang,content,cls='')=>`<button type="button" class="${cls}" data-life-object="${kind}:${escape(item.id)}" aria-haspopup="dialog" aria-label="${escape(choose(lang,`Explore ${local(item.title,lang)}`,`查看${local(item.title,lang)}详情`))}">${content}</button>`;
function actor(name,cls,lang) {
 const paths={coffee:'illustrations/cover-approved/coffee_cut.webp',photography:'illustrations/cover-approved/photography-seated_cut.webp',travel:'illustrations/cover-approved/travel_cut.webp',cooking:'life-objects/cooking-noodles-cut.webp',music:'illustrations/inner-approved/music_cut.webp',wellness:'life-objects/wellness-notes-cut.webp'};
 return img(`assets/${paths[name]}`,choose(lang,`Ying’s ${name} illustration`,`Ying 的${name==='coffee'?'咖啡':name==='photography'?'摄影':name==='travel'?'旅行':name==='cooking'?'料理':name==='music'?'听歌':'营养手记'}插画`),`life-actor life-actor--${cls}`,name==='wellness'?'width="1254" height="1254"':'width="1024" height="1536"');
}
function coffee(lang) {
 return `<div class="life-object coffee-object">${actor('coffee','coffee',lang)}<div class="receipt-collection"><div class="object-toolbar"><span class="object-imprint">${choose(lang,'HOMEMADE DRINKS','手作饮品')}</span><div class="receipt-controls"><button class="object-arrow" data-receipt-step="-1" aria-label="${choose(lang,'Previous drink ticket','上一张饮品小票')}" disabled><span class="life-icon icon-left" aria-hidden="true"></span></button><span class="receipt-count" data-receipt-count aria-live="polite">01 / ${String(COFFEE_ITEMS.length).padStart(2,'0')}</span><button class="object-arrow" data-receipt-step="1" aria-label="${choose(lang,'Next drink ticket','下一张饮品小票')}"><span class="life-icon icon-right" aria-hidden="true"></span></button></div></div><div class="receipt-rail" tabindex="0" role="region" aria-label="${choose(lang,'Drink tickets, scroll horizontally','饮品小票，可左右滑动')}" data-receipt-rail>${COFFEE_ITEMS.map((item,i)=>objectButton('coffee',item,lang,`<span class="ticket-brand">${escape(item.ticketBrand||'Ying’s Café')}</span><span class="ticket-photo">${img(item.ticketImage||item.image,'','', `width="${item.ticketWidth||item.width}" height="${item.ticketHeight||item.height}"`)}</span><span class="ticket-number">NO. ${String(i+1).padStart(3,'0')} <span>${choose(lang,'HOMEMADE','手作')}</span></span><strong>${escape(local(item.title,lang))}</strong><span class="ticket-note">${escape(local(item.caption,lang))}</span><span class="ticket-open">${choose(lang,'Read the note','打开笔记')} <span aria-hidden="true">+</span></span>`,`coffee-ticket${item.cutout?' coffee-ticket--cutout':''}`)).join('')}</div><p class="object-caption">${choose(lang,'Slide to browse. Tap a ticket to look closer.','左右滑动浏览，点开小票阅读。')}</p></div></div>`;
}
function photography(lang) {
 return `<div class="life-object photography-object">${renderFilm(lang)}${actor('photography','photography',lang)}</div>`;
}
function magnetBoard(lang) {
 return `<div class="magnet-frame" role="group" aria-label="${choose(lang,'Ying’s travel magnet collection','Ying 的旅行冰箱贴收藏')}"><div class="magnet-surface" id="magnet-board">${Object.entries(window.YingContent.places).map(([id,place])=>{const item=window.YingI18n.localize(place,lang);const name=place.locked?choose(lang,'A little mystery','一枚小小的未知'):item.title;return `<button type="button" class="magnet${place.locked?' magnet-locked':''}" data-place="${escape(id)}" aria-haspopup="dialog" aria-label="${escape(choose(lang,`Explore ${name}`,`查看${name}`))}">${img(`assets/magnets/${id}.svg`,'','','width="256" height="256"')}<span class="magnet-tooltip">${escape(name)}</span></button>`;}).join('')}</div></div>`;
}
function travel(lang) {return `<div class="life-object life-travel-object">${actor('travel','travel',lang)}<div class="life-magnet-board">${magnetBoard(lang)}${collectionProgress(lang)}</div></div>`;}
function cooking(lang) {
 const dish=DISHES[0];
 return `<div class="life-object cooking-object">${actor('cooking','cooking',lang)}<div class="book-spread menu-book"><div class="book-page menu-page"><p class="book-kicker">${choose(lang,'FROM MY KITCHEN','我的厨房')}</p><h3 class="book-title">Ying’s Kitchen</h3><p class="book-small">${choose(lang,`${DISHES.length} DISHES · SCROLL`,`${DISHES.length} 道料理 · 上下浏览`)}</p><div class="dish-list" role="group" aria-label="${choose(lang,'Choose a dish; scroll the menu to browse all dishes','选择一道菜，可上下滚动浏览全部料理')}">${DISHES.map((item,i)=>`<button type="button" data-menu-select="${item.id}" aria-pressed="${i===0}"><span>${escape(local(item.shortTitle||item.title,lang))}</span><span aria-hidden="true">${i===0?'•':'+'}</span></button>`).join('')}</div><p class="book-note">${choose(lang,'A little kitchen creativity.','把一点创造力，端上餐桌。')}</p><span class="book-small">${choose(lang,'HOMEMADE','亲手制作')}</span></div><div class="book-page dish-page">${objectButton('cooking',dish,lang,`${img(dish.image,local(dish.title,lang),'',`width="${dish.width}" height="${dish.height}" data-dish-image`)}<strong data-dish-title>${escape(local(dish.title,lang))}</strong><span>${choose(lang,'Open the kitchen note','打开厨房笔记')} +</span>`,'dish-photo')}<span class="book-small" data-dish-note>${escape(local(dish.photoNote,lang))}</span></div></div></div>`;
}
function music(lang) { return renderMusic(lang,actor('music','music',lang)); }
function wellness(lang) {
 return `<div class="life-object wellness-object"><div class="book-spread wellness-book"><div class="book-page notebook-page"><p class="book-kicker">${choose(lang,'NUTRITION NOTES','营养与健康手记')}</p><h3 class="book-title">${choose(lang,'A curious mind.','带着好奇，慢慢了解。')}</h3><div class="notebook-links">${NOTEBOOK.map((item,i)=>objectButton('wellness',item,lang,`<span class="note-number">0${i+1}</span><span><strong>${escape(local(item.short,lang))}</strong><span>${escape(local(item.title,lang))}</span></span><span aria-hidden="true">+</span>`,'notebook-entry')).join('')}</div></div>${musePage(lang)}</div>${actor('wellness','wellness',lang)}</div>`;
}
export function renderLife(language='en',current='coffee') {
 const renderers={coffee,photography,travel,cooking,music,wellness};
 return `${renderLifeNavigation(language,current)}<div class="life-list">${LIFE_CHAPTERS.map((chapter,i)=>`<section class="life-block life-chapter--${chapter.id}" id="${chapter.id}" aria-labelledby="life-${chapter.id}-title"><div class="life-copy"><p class="kicker sr-only">${String(i+1).padStart(2,'0')} / ${escape(local(chapter.label,language))}</p><h2 id="life-${chapter.id}-title" class="section-title" tabindex="-1">${escape(local(chapter.title,language))}<span class="accent-period">.</span></h2><p class="life-lead">${escape(local(chapter.lead,language))}</p>${chapter.id==='travel'?`<a class="text-link" href="#life/travel/collection">${choose(language,'Open the magnet collection','打开完整冰箱贴收藏')}</a>${travelAlbum(language)}`:''}</div>${renderers[chapter.id](language)}<details class="life-story"><summary>${choose(language,'A little more','多一点故事')}</summary><p>${escape(local(chapter.text,language))}</p></details></section>`).join('')}</div>`;
}
export function renderLifeDetail(kind,id,language='en',source='life') {
 if(kind==='photography'||kind==='album')return photoViewer(kind,id,language);
 if(kind==='wellness'&&id==='muse')return museProject(language,source);
 const item=getLifeItem(kind,id,language); if(!item)return null;
 const sample=item.sample?`<p class="detail-image-note">${choose(language,'Illustrative image / sample entry','示意图片 / 展示条目')}</p>`:item.photoNote?`<p class="detail-image-note">${escape(item.photoNote)}</p>`:'';
 const sections=item.sections || [{title:choose(language,'Behind the frame','画面背后'),text:item.sample?choose(language,'An illustrative image study used to explore this contact sheet. These are not presented as my own photographs.','这是一张用于探索印样排版的示意影像，并非我的实际摄影作品。'):item.caption}];
 return `<article class="life-detail life-detail--${kind}">${item.image?`<figure class="life-detail-image">${img(item.image,item.title,'',`width="${item.width||1024}" height="${item.height||1024}" data-detail-object`)}${sample}</figure>`:''}<div><p class="kicker">${escape(choose(language,{coffee:'DRINK NOTE',photography:'THROUGH THE LENS',cooking:'FROM THE KITCHEN',wellness:'NUTRITION & HEALTH'}[kind],{coffee:'饮品手记',photography:'镜头里的细节',cooking:'厨房笔记',wellness:'营养与健康'}[kind]))}</p><h2 id="detail-title">${escape(item.title)}<span class="accent-period">.</span></h2>${item.lead||item.caption?`<p class="life-detail-lead">${escape(item.lead||item.caption)}</p>`:''}${sections.map(section=>`<section><h3>${escape(section.title)}</h3><p>${escape(section.text)}</p></section>`).join('')}</div></article>`;
}

export function renderTravelCollection(language = 'en') {
  const {translate,localize} = window.YingI18n;
  const t = (key,vars) => translate(key,language,vars);
  const entries = Object.entries(window.YingContent.places);
  const magnets = entries.map(([id,place]) => {
    const item = localize(place,language), name = place.locked ? t('unwritten') : item.title;
    const label = place.locked ? `${name} — ${t('chooseSecret')}` : t('chooseMagnet',{place:name});
    return `<button type="button" class="magnet${place.locked?' magnet-locked':''}" data-place="${escape(id)}" aria-haspopup="dialog" aria-label="${escape(label)}"><img src="assets/magnets/${escape(id)}.svg" alt="" aria-hidden="true" loading="lazy" decoding="async"><span class="magnet-tooltip">${escape(name)}</span></button>`;
  }).join('');
  const index = entries.map(([id,place],position) => {
    const item = localize(place,language), name = place.locked ? t('unwritten') : item.title;
    return `<button type="button" aria-haspopup="dialog" data-place="${escape(id)}"><span class="magnet-index-number" aria-hidden="true">${String(position+1).padStart(2,'0')}</span><span class="place-name">${escape(name)}</span><span aria-hidden="true">+</span></button>`;
  }).join('');
  return `${renderLifeNavigation(language,'travel')}<div class="travel-collection"><a class="text-link collection-back" href="#life/travel">${choose(language,'Back to Life','返回生活篇章')}</a><header class="collection-heading"><p class="kicker">${choose(language,'THE MAGNET COLLECTION','冰箱贴收藏')}</p><h1 class="collection-title" tabindex="-1">${choose(language,'Places, kept','把走过的地方留下')}<span class="accent-period">.</span></h1></header><div class="collection-layout expanded-collection"><div class="collection-display"><div class="magnet-frame" role="group" aria-label="${escape(t('boardLabel'))}"><div class="magnet-surface" id="magnet-board">${magnets}</div></div>${collectionProgress(language)}</div><aside class="collection-index"><h2 class="kicker">${escape(t('collectionKicker'))}</h2><div class="magnet-index" id="place-index">${index}</div></aside></div></div>`;
}

export function mountTravelCollection(root, language = 'en') {
  root.innerHTML = renderTravelCollection(language);
}
