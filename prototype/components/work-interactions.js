import {mountDashboard} from './work-dashboard.js?v=20.2-refined-release';
import {mountWorkNavigation} from './work-navigation.js?v=16.5-visual-balance';
export function mountToolsetMotion(root){
 const preference=matchMedia('(prefers-reduced-motion: reduce)'),animations=new Set(),listeners=[];
 const reduced=()=>{if(preference.matches)animations.forEach(animation=>animation.finish());};
 for(const details of root.querySelectorAll('.work-toolset')){
  let current=null;
  const toggle=()=>{
   current?.cancel();current=null;if(!details.open||preference.matches)return;
   const content=details.querySelector('.work-tools'),css=getComputedStyle(document.documentElement),duration=parseFloat(css.getPropertyValue('--duration-fast'))||0;
   if(!content||!duration)return;
   try{current=content.animate([{opacity:parseFloat(css.getPropertyValue('--image-reveal-opacity')),transform:`translateY(${css.getPropertyValue('--image-reveal-distance').trim()})`},{opacity:1,transform:'none'}],{duration,easing:css.getPropertyValue('--ease').trim()});animations.add(current);const animation=current;animation.finished.then(()=>animations.delete(animation),()=>animations.delete(animation));}catch{}
  };
  details.addEventListener('toggle',toggle);listeners.push(()=>details.removeEventListener('toggle',toggle));
 }
 preference.addEventListener('change',reduced);
 return()=>{listeners.forEach(remove=>remove());animations.forEach(animation=>animation.cancel());animations.clear();preference.removeEventListener('change',reduced);};
}
export function mountWork(root,language='en',snapshot=[],previousNavigation=null){
 const dashboard=mountDashboard(root,language,snapshot),navigation=mountWorkNavigation(root,previousNavigation),tools=mountToolsetMotion(root);
 // Filters can be re-rendered and refocused with preventScroll.
 const uncover=({target})=>{
  if(!target.closest('[data-dashboard]')||!target.matches(':focus-visible'))return;
  const nav=root.querySelector('.work-index');
  if(!nav)return;
  const floor=nav.getBoundingClientRect().bottom+parseFloat(getComputedStyle(nav).paddingBottom);
  const top=target.getBoundingClientRect().top;
  if(top<floor)window.scrollBy({top:top-floor,behavior:'instant'});
 };
 root.addEventListener('focusin',uncover);
 const dispose=()=>{root.removeEventListener('focusin',uncover);dashboard();navigation();tools();};dispose.snapshot=dashboard.snapshot;return dispose;
}
