import {indicatorGeometry} from './section-navigation.mjs?v=16.5-visual-balance';
export function captureSectionNavigation(root){
 const track=root.querySelector('.section-nav-track'),current=track?.querySelector('[aria-current]');
 if(!current)return null;
 const indicator=track.querySelector('.section-nav-indicator'),rect=(indicator||current).getBoundingClientRect();
 return {left:rect.left,width:rect.width,href:current.getAttribute('href')};
}
export function mountSectionNavigation(root,previous=null){
 const nav=root.querySelector('.section-nav'),track=nav?.querySelector('.section-nav-track'),indicator=track?.querySelector('.section-nav-indicator'),scroller=nav?.querySelector('.section-nav-scroll');
 let current=track?.querySelector('[aria-current]');
 if(!nav||!current||!indicator){const noop=()=>{};noop.select=()=>false;return noop;}
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let disposed=false,animation=null,placed=null;
 const [before,after]=nav.querySelectorAll('.section-step');
 const updateSteps=()=>{
  before.disabled=scroller.scrollLeft<=1;
  after.disabled=scroller.scrollLeft+scroller.clientWidth>=scroller.scrollWidth-1;
 };
 const step=event=>{
  const distance=scroller.clientWidth*.75*Number(event.currentTarget.dataset.step);
  scroller.scrollBy({left:distance,behavior:motion.matches?'instant':'smooth'});
 };
 before.addEventListener('click',step);
 after.addEventListener('click',step);
 scroller.addEventListener('scroll',updateSteps,{passive:true});
 const place=(from=null)=>{
  if(disposed)return;
  // Compare to the full nav, independent of the space taken by the two buttons.
  const fits=track.scrollWidth+scroller.offsetWidth-scroller.clientWidth<=nav.clientWidth;
  before.hidden=after.hidden=fits;
  const item=current.getBoundingClientRect(),viewport=scroller.getBoundingClientRect();
  if(item.left<viewport.left)scroller.scrollLeft-=viewport.left-item.left;
  else if(item.right>viewport.right)scroller.scrollLeft+=item.right-viewport.right;
  const trackRect=track.getBoundingClientRect(),next=indicatorGeometry(trackRect,current.getBoundingClientRect());if(!next)return;
  const start=from?indicatorGeometry(trackRect,from):null;
  if(!placed||next.left!==placed.left||next.width!==placed.width){
   animation?.cancel();indicator.style.width=`${next.width}px`;indicator.style.transform=`translateX(${next.left}px)`;
   const style=getComputedStyle(document.documentElement),duration=parseFloat(style.getPropertyValue('--duration-medium'))||0;
   if(start&&Number.isFinite(start.left)&&!motion.matches&&duration)animation=indicator.animate([{transform:`translateX(${start.left}px)`,width:`${start.width}px`},{transform:`translateX(${next.left}px)`,width:`${next.width}px`}],{duration,easing:style.getPropertyValue('--ease').trim()});
   placed=next;
  }
  updateSteps();
  nav.dataset.highlight='ready';
 };
 place(previous&&previous.href!==current.getAttribute('href')?previous:null);
 const resize=()=>place(),reduce=()=>{if(motion.matches)animation?.cancel();};
 const observer=new ResizeObserver(resize);observer.observe(track);observer.observe(scroller);
 document.fonts.ready.then(()=>place());
 window.addEventListener('resize',resize);motion.addEventListener('change',reduce);
 const dispose=()=>{
  disposed=true;animation?.cancel();observer.disconnect();
  window.removeEventListener('resize',resize);motion.removeEventListener('change',reduce);
  before.removeEventListener('click',step);after.removeEventListener('click',step);
  scroller.removeEventListener('scroll',updateSteps);
 };
 dispose.select=href=>{
  if(disposed||current.getAttribute('href')===href)return false;
  const next=[...track.querySelectorAll('a')].find(link=>link.getAttribute('href')===href);if(!next)return false;
  const from=indicator.getBoundingClientRect();
  current.removeAttribute('aria-current');next.setAttribute('aria-current',nav.dataset.currentType||'page');current=next;
  place(from);return true;
 };
 return dispose;
}
