/* One reversible native card effect keeps interruption continuous and photos intact. */
export function createDetailMotion(dialog){
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 let session=null,sequence=0,closing=null,destroyed=false;
 const current=item=>session===item&&item.sequence===sequence&&!destroyed;
 function reset(){
  sequence++;session?.settleClose?.();session?.animation.cancel();session=null;closing=null;dialog.removeAttribute('data-detail-motion');
 }
 function reverse(item){
  return new Promise(resolve=>{
   let settled=false;
   const settle=()=>{if(settled)return;settled=true;clearTimeout(item.closeTimer);item.settleClose=null;resolve();};
   item.settleClose=settle;item.closeTimer=setTimeout(settle,item.duration);
   try{item.animation.reverse();item.animation.finished.catch(settle);Promise.resolve(item.animation.ready).then(()=>item.animation.finished).then(settle,settle);}catch{settle();}
  });
 }
 async function open(trigger){
  reset();
  const css=getComputedStyle(document.documentElement),duration=parseFloat(css.getPropertyValue('--dialog-motion-duration'))||0;
  if(destroyed||preference.matches||!duration||!trigger?.getBoundingClientRect)return false;
  const source=trigger.getBoundingClientRect(),card=dialog.getBoundingClientRect();
  if(!source.width||!source.height||!card.width||!card.height)return false;
  const limit=name=>parseFloat(css.getPropertyValue(name))||0;
  const clamp=(value,max)=>Math.max(-max,Math.min(max,value));
  const dx=clamp(source.left+source.width/2-card.left-card.width/2,limit('--dialog-motion-x'));
  const dy=clamp(source.top+source.height/2-card.top-card.height/2,limit('--dialog-motion-y'));
  let animation;
  try{
   animation=dialog.animate([{opacity:0,transform:`translate(${dx}px,${dy}px) scale(${limit('--dialog-motion-scale')||1})`},{opacity:1,transform:'none'}],{duration,easing:css.getPropertyValue('--ease').trim(),fill:'both'});
  }catch{return false;}
  const item={sequence,trigger,animation,duration,direction:'opening'};session=item;dialog.setAttribute('data-detail-motion','');
  try{await animation.finished;}catch{return false;}
  return current(item)&&item.direction==='opening';
 }
 function close(callback){
  if(closing)return closing;
  const item=session,started=sequence;
  closing=(async()=>{
   if(item&&current(item)&&item.trigger.isConnected&&!preference.matches&&item.animation.currentTime>0){
    item.direction='closing';
    await reverse(item);
   }
   if(started!==sequence||destroyed)return;
   session?.animation.cancel();session=null;dialog.removeAttribute('data-detail-motion');callback();
  })();
  return closing;
 }
 const reduced=()=>{
  if(!preference.matches)return;
  if(session?.direction==='closing'){session.settleClose?.();return;}
  try{session?.animation.finish();}catch{reset();}
 };
 preference.addEventListener('change',reduced);
 return{open,close,reset,
  navigate(){const wasOpen=dialog.open;reset();if(wasOpen)dialog.close();return wasOpen;},
  closed(){if(dialog.open)return false;reset();return true;},
  destroy(){reset();destroyed=true;preference.removeEventListener('change',reduced);}
 };
}
