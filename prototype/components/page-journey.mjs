import {playInk} from './ink-motion.mjs?v=22.5';
import {playChapter} from './chapter-motion.mjs?v=23.2';

// A route is a candidate only if the two pages share a real piece of artwork.
export function journeyFor(from,to){
 if(!from||!to)return null;
 if(from.page==='life'&&to.page==='life'&&from.collection!==to.collection&&(to.collection||to.anchor==='travel'))return {board:true};
 if((from.page==='home')===(to.page==='home'))return null;
 const inside=from.page==='home'?to:from;
 if(inside.project||inside.collection)return null;
 if(inside.page==='work')return {figure:inside.section||'skills'};
 const figure=inside.anchor||'coffee';
 return ['coffee','photography','travel','cooking'].includes(figure)?{figure}:null;
}

const visible=element=>{
 if(!element)return false;
 const box=element.getBoundingClientRect();
 return box.width>0&&box.height>0&&box.top<innerHeight&&box.bottom>0&&box.left<innerWidth&&box.right>0;
};

function findArt(root,route,plan){
 if(plan.board)return root.querySelector('.magnet-frame');
 if(route.page==='home')return root.querySelector(`[data-figure="${plan.figure}"] image`);
 if(route.page==='life')return root.querySelector(`.life-actor--${plan.figure}`);
 return [...root.querySelectorAll('.work-chapter-actor,.work-overview-cut,.work-education-cut')].find(visible);
}

// A nested SVG image has no CSS layout box for the shared-element snapshot.
// Register its exact painted canvas at viewport coordinates until capture ends.
function register(art,plan,cleanup){
 let layer=art;
 if(art instanceof SVGImageElement){
  const rect=art.getBoundingClientRect();
  layer=new Image();
  layer.className='journey-canvas';
  layer.alt='';
  layer.src=art.href.baseVal;
  for(const key of ['top','left','width','height'])layer.style[key]=rect[key]+'px';
  document.body.append(layer);
  art.setAttribute('data-in-passage','');
  cleanup.push(()=>{layer.remove();art.removeAttribute('data-in-passage');});
 }
 layer.style.viewTransitionName=plan.board?'travel-board':'travel-figure';
 cleanup.push(()=>layer.style.removeProperty('view-transition-name'));
 return layer;
}

async function ready(layer,budget){
 const pictures=layer instanceof HTMLImageElement?[layer]:[...layer.querySelectorAll('img')];
 let timer;
 const loaded=pictures.map(image=>{
  image.loading='eager';
  return image.decode().catch(()=>{});
 });
 try{
  await Promise.race([Promise.all(loaded),new Promise(resolve=>{timer=setTimeout(resolve,budget);})]);
 }finally{clearTimeout(timer);}
}

export function createPageJourney(root){
 const options=new URLSearchParams(location.search);
 const inkEnabled=options.get('motion')!=='classic';
 const chapters=inkEnabled&&options.get('motion')!=='ink';
 document.documentElement.toggleAttribute('data-ink',inkEnabled);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let active=null;
 function cancel(discard=false){
  if(!active)return;
  const old=active;
  active=null;
  old.transition?.skipTransition();
  old.clean();
  if(discard!==true)old.commit?.();
 }
 reduced.addEventListener('change',cancel);
 window.addEventListener('pagehide',cancel);
 window.addEventListener('resize',cancel);
 function run(from,to,update){
  cancel(true);
  const plan=journeyFor(from,to);
  if(reduced.matches||document.hidden)return update(false);
  if(chapters){
   const scene=playChapter(root,from,to,update,()=>{if(active===scene)active=null;},options.get('pace')==='study',
    plan?.figure?route=>findArt(root,route,plan):null);
   if(scene){active=scene;return;}
  }
  if(!plan)return update(false);
  if(plan.figure&&inkEnabled){
   const ink=playInk(root,from,to,update,()=>{if(active===ink)active=null;},options.get('pace')==='study');
   if(ink){active=ink;return;}
  }
  const origin=findArt(root,from,plan);
  if(!visible(origin))return update(false);
  const html=document.documentElement,style=getComputedStyle(html);
  const duration=parseFloat(style.getPropertyValue('--journey-time'));
  if(!duration)return update(false);
  if(!document.startViewTransition){
   const a=origin.getBoundingClientRect();
   update(true);
   const target=findArt(root,to,plan);
   if(!visible(target)||!target.animate||target instanceof SVGImageElement)return;
   const b=target.getBoundingClientRect();
   const dx=a.left-b.left+(a.width-b.width)/2,dy=a.top-b.top+(a.height-b.height)/2;
   const animation=target.animate([{transform:`translate(${dx}px,${dy}px) scale(${a.width/b.width})`},{transform:'none'}],{duration,easing:style.getPropertyValue('--journey-ease').trim()});
   const session={clean:()=>animation.cancel()};
   active=session;
   animation.finished.catch(()=>{}).then(()=>{if(active===session)active=null;});
   return;
  }
  const cleanup=[];
  const session={clean(){
   cleanup.splice(0).forEach(fn=>fn());
   delete html.dataset.passage;
  }};
  active=session;
  html.dataset.passage=plan.board?'board':'figure';
  register(origin,plan,cleanup);
  const budget=parseFloat(style.getPropertyValue('--journey-decode-budget'))||0;
  let committed=false;
  const commit=()=>{
   if(committed)return;
   committed=true;
   update(true);
  };
  session.commit=commit;
  try{
   const transition=document.startViewTransition(async()=>{
    // A second navigation can supersede this callback while capture is pending.
    if(active!==session)return;
    commit();
    const target=findArt(root,to,plan);
    if(!visible(target)){session.transition.skipTransition();return;}
    await ready(register(target,plan,cleanup),budget);
   });
   session.transition=transition;
   transition.ready.catch(()=>{});
   const finish=()=>{
    if(active!==session)return;
    active=null;
    session.clean();
    commit();
   };
   transition.finished.then(finish,finish);
  }catch{cancel();commit();}
 }
 return {run,cancel};
}
