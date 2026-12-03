/* Decode completion may arrive out of order when a menu is selected quickly. */
export function createImageReveal(image){
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 let revision=0,animation=null,destroyed=false;
 const settle=()=>{if(preference.matches)animation?.finish();};
 preference.addEventListener('change',settle);
 return{
  async reveal(){
   const selected=++revision;animation?.cancel();animation=null;
   if(destroyed||preference.matches)return;
   try{await image.decode();}catch{return;}
   if(destroyed||selected!==revision||preference.matches||!image.isConnected)return;
   const css=getComputedStyle(document.documentElement),duration=parseFloat(css.getPropertyValue('--duration-fast'))||0;
   if(!duration)return;
   animation=image.animate([{opacity:parseFloat(css.getPropertyValue('--image-reveal-opacity')),transform:`translateY(${css.getPropertyValue('--image-reveal-distance').trim()})`},{opacity:1,transform:'none'}],{duration,easing:css.getPropertyValue('--ease').trim()});
   animation.finished.catch(()=>{});
  },
  destroy(){destroyed=true;revision++;animation?.cancel();preference.removeEventListener('change',settle);}
 };
}
