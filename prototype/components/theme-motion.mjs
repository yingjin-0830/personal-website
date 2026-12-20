// Only the two browser snapshots change. The underlying page (including audio) stays mounted.
export function revealCircle({x,y},width,height){
 const radius=Math.ceil(Math.hypot(Math.max(x,width-x),Math.max(y,height-y)))+1;
 return {x,y,radius};
}
export function createThemeMotion(apply,doc=document,host=window){
 const root=doc.documentElement, reduced=host.matchMedia('(prefers-reduced-motion: reduce)');
 let active=null;
 function finish(session){
  if(active!==session)return;
  session.commit();
  active=null;
  delete root.dataset.themeShift;
  for(const key of ['x','y','radius'])root.style.removeProperty('--theme-'+key);
 }
 function settle(){
  const session=active;
  if(!session)return;
  session.transition?.skipTransition();
  finish(session);
 }
 function toggle(button){
  settle();
  const next=root.dataset.mode==='dark'?'light':'dark';
  if(reduced.matches||!doc.startViewTransition||doc.hidden)return apply(next);
  const {left,top,width,height}=button.getBoundingClientRect();
  const circle=revealCircle({x:left+width/2,y:top+height/2},host.innerWidth,host.innerHeight);
  for(const [key,value] of Object.entries(circle))root.style.setProperty('--theme-'+key,value+'px');
  root.dataset.themeShift=next;
  const session={commit(){
   if(active!==session||session.committed)return;
   session.committed=true;
   apply(next);
  }};
  active=session;
  try{
   const vt=session.transition=doc.startViewTransition(session.commit);
   vt.ready.catch(()=>{}); // a resize or another click can skip the transition
   vt.finished.then(()=>finish(session),()=>finish(session));
  }catch{finish(session);}
 }
 // Some browsers hit only <html> while compositing a snapshot. If a tap
 // starts and ends on the same header control, let that tap finish once.
 let pending=null;
 function contains(button,event){
  const box=button.getBoundingClientRect();
  return event.clientX>=box.left&&event.clientX<box.right&&event.clientY>=box.top&&event.clientY<box.bottom;
 }
 host.addEventListener('pointerdown',event=>{
  pending=null;
  if(!active)return;
  if(event.target===root&&event.isPrimary&&event.button===0){
   pending=[...doc.querySelectorAll('header [data-language-toggle],header [data-mode-toggle]')].find(b=>contains(b,event));
  }
  settle();
 },true);
 host.addEventListener('pointercancel',()=>{pending=null;},true);
 host.addEventListener('click',event=>{
  const button=pending;
  pending=null;
  if(!button||event.target!==root||!event.detail||!button.isConnected||!contains(button,event))return;
  button.focus({preventScroll:true});
  button.click();
 },true);
 host.addEventListener('keydown',settle,true);
 host.addEventListener('resize',settle);
 host.addEventListener('pagehide',settle);
 reduced.addEventListener('change',settle);
 return {toggle,settle};
}
