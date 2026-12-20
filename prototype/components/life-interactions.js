import {mountFilm} from './film.mjs?v=22.4-postmarks';
import {DISHES,local} from './life-content.mjs?v=21.2-field-notes';
import {carouselState,createReceiptDrag} from './life-model.mjs?v=21.2-field-notes';
import {mountMusic} from './music.mjs?v=21.2-field-notes';
import {createImageReveal} from './image-reveal.js?v=20.2-refined-release';
const remembered={coffee:0,dish:'beef-noodles'};
const choose=(lang,en,zh)=>lang==='zh'?zh:en;
export function mountLife(root,lang='en') {
 const removals=[];
 const listen=(el,type,fn,options)=>{el?.addEventListener(type,fn,options);removals.push(()=>el?.removeEventListener(type,fn,options));};
 const rail=root.querySelector('[data-receipt-rail]');
 let resize=null,frame=0;
 if(rail){
  if(document.documentElement.hasAttribute('data-ink')){
   const hover=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
   for(const ticket of rail.querySelectorAll('.coffee-ticket')){
    let pending=0;
    const reset=()=>{
     cancelAnimationFrame(pending);
     ticket.style.removeProperty('--tilt-x');
     ticket.style.removeProperty('--tilt-y');
    };
    listen(ticket,'pointermove',event=>{
     if(!hover.matches||event.pointerType==='touch'||event.buttons)return;
     cancelAnimationFrame(pending);
     pending=requestAnimationFrame(()=>{
      const box=ticket.getBoundingClientRect();
      const fraction=p=>Math.max(-1,Math.min(1,2*p-1));
      ticket.style.setProperty('--tilt-x',fraction((event.clientY-box.top)/box.height));
      ticket.style.setProperty('--tilt-y',-fraction((event.clientX-box.left)/box.width));
     });
    });
    listen(ticket,'pointerdown',reset);
    listen(ticket,'pointerleave',reset);
    listen(hover,'change',reset);
    removals.push(reset);
   }
  }
  const previous=root.querySelector('[data-receipt-step="-1"]'),next=root.querySelector('[data-receipt-step="1"]'),counter=root.querySelector('[data-receipt-count]');
  const metrics=()=>({scrollLeft:rail.scrollLeft,itemWidth:rail.firstElementChild?.offsetWidth||1,gap:parseFloat(getComputedStyle(rail).columnGap)||0,viewportWidth:rail.clientWidth,itemCount:rail.children.length,scrollWidth:rail.scrollWidth});
  const update=()=>{
   const state=carouselState(metrics()); remembered.coffee=state.index;
   previous.disabled=!state.previous;next.disabled=!state.next;
   const text=`${String(state.index+1).padStart(2,'0')} / ${String(state.count).padStart(2,'0')}`;
   if(counter.textContent!==text)counter.textContent=text;
  };
  const advance=direction=>{
   const m=metrics(),state=carouselState(m);
   rail.scrollTo({left:Math.max(0,Math.min(state.maxScroll,(state.index+direction)*(m.itemWidth+m.gap))),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
  listen(previous,'click',()=>advance(-1));listen(next,'click',()=>advance(1));
  listen(rail,'scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update);},{passive:true});
  listen(rail,'keydown',event=>{if(event.target===rail&&(event.key==='ArrowLeft'||event.key==='ArrowRight')){event.preventDefault();advance(event.key==='ArrowLeft'?-1:1);}});
  const drag=createReceiptDrag();
  listen(rail,'pointerdown',event=>drag.start(event,rail.scrollLeft));
  const release=()=>{drag.end();rail.classList.remove('is-dragging');};
  listen(rail,'pointermove',event=>{
   const movement=drag.move(event);if(!movement)return;
   if(!movement.dragging){release();return;}
   if(movement.started){rail.setPointerCapture(event.pointerId);rail.classList.add('is-dragging');}
   event.preventDefault();rail.scrollLeft=movement.scrollLeft;
  });
  listen(window,'pointerup',release);listen(window,'blur',release);
  listen(rail,'pointercancel',release);listen(rail,'lostpointercapture',release);
  listen(rail,'click',event=>{if(drag.suppressClick(event.detail)){event.preventDefault();event.stopPropagation();}},{capture:true});
  resize=new ResizeObserver(update);resize.observe(rail);
  const m=metrics();rail.scrollLeft=remembered.coffee*(m.itemWidth+m.gap);update();
 }
 const dishImage=root.querySelector('[data-dish-image]'),imageReveal=dishImage?createImageReveal(dishImage):null;
 const setDish=(id,animate=true)=>{
  const item=DISHES.find(dish=>dish.id===id);if(!item)return;
  remembered.dish=id;
  root.querySelectorAll('[data-menu-select]').forEach(button=>{const selected=button.dataset.menuSelect===id;button.setAttribute('aria-pressed',String(selected));button.lastElementChild.textContent=selected?'•':'+';});
  const photo=root.querySelector('.dish-photo'),image=root.querySelector('[data-dish-image]');
  photo.dataset.lifeObject=`cooking:${id}`;
  photo.setAttribute('aria-label',choose(lang,`Explore ${local(item.title,lang)}`,`查看${local(item.title,lang)}详情`));
  image.src=item.image;image.alt=local(item.title,lang);
  image.width=item.width;image.height=item.height;
  root.querySelector('[data-dish-title]').textContent=local(item.title,lang);
  root.querySelector('[data-dish-note]').textContent=local(item.photoNote,lang);
  if(animate)imageReveal?.reveal();
 };
 listen(root,'click',event=>{const button=event.target.closest('[data-menu-select]');if(button&&root.contains(button))setDish(button.dataset.menuSelect);});
 if(root.querySelector('.menu-book'))setDish(remembered.dish,false);
 const disposeFilm=mountFilm(root,lang);
 const disposeSpotify=mountMusic(root,lang);
 return()=>{cancelAnimationFrame(frame);resize?.disconnect();imageReveal?.destroy();removals.forEach(remove=>remove());disposeFilm();disposeSpotify();};
}
