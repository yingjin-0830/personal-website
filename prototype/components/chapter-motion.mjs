import {passageFor} from './chapters.mjs?v=23.2';
import {createPainter,sectionOpacity,swapAt} from './particle-painter.mjs?v=23.2';
import {punctuation} from './ink-motion.mjs?v=22.5';

export function portraitAt(image,w,h){
 if(!image)return null;
 const {left,top,width,height}=image.getBoundingClientRect();
 if(!width||!height||left>=w||left+width<=0||top>=h||top+height<=0)return null;
 const path=image.getAttribute('href')||image.getAttribute('src');
 if(!path)return null;
 const src=new URL(path,image.baseURI).href;
 return {src,x:left+width/2,y:top+height/2,width};
}

export function liftPortrait(start){
 if(!start?.src?.includes('/cover-approved/'))return null;
 const cut=new Image(),scene=new Image();
 cut.src=start.src;
 scene.src=start.src.replace('_cut.webp','_full.webp');
 return {cut,scene,start,matched:false};
}

export function landPortrait(art,end){
 if(!art)return;
 art.matched=!!end&&end.src===art.start.src;
 // An alternative pose or a saved scroll position can put the corresponding
 // figure out of view. In that case release the old drawing on the paper.
 art.end=art.matched?end:null;
}

export function playChapter(root,from,to,update,finish,study=false,findPortrait){
 const plan=passageFor(from,to);
 if(!plan)return null;
 const html=document.documentElement,style=getComputedStyle(html);
 const duration=parseFloat(style.getPropertyValue(plan.reverse?'--scene-home-time':
  plan.compact?'--scene-tab-time':'--scene-time'))*(study?3:1);
 if(!duration)return null;
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)return null;
 const w=innerWidth,h=innerHeight;
 const ratio=Math.min(2,devicePixelRatio||1,Math.sqrt(2600000/(w*h)));
 canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
 canvas.className='ink-passage';
 canvas.setAttribute('aria-hidden','true');
 canvas.setAttribute('data-chapter',plan.id);
 ctx.scale(ratio,ratio);
 const source=findPortrait?.(from);
 const art=liftPortrait(portraitAt(source,w,h));
 const draw=createPainter(ctx,plan,w,h,style,art);
 const start=punctuation(root,from,w,h);
 let end=start,committed=false,frame,done=false,epoch,hidden;
 function commit(){
  if(committed)return;
  committed=true;
  update(true);
  if(done)return;
  end=punctuation(root,to,w,h);
  if(art){
   const dest=findPortrait(to);
   landPortrait(art,portraitAt(dest,w,h));
   if(art.matched&&art.cut.naturalWidth&&!plan.reverse){
    hidden=dest;
    hidden.setAttribute('data-in-passage','');
    hidden.loading='eager';
   }
  }
 }
 function clean(){
  if(done)return;
  done=true;
  cancelAnimationFrame(frame);
  canvas.remove();
  hidden?.removeAttribute('data-in-passage');
  html.removeAttribute('data-scene');
  html.removeAttribute('data-section-shift');
  html.style?.removeProperty('--section-opacity');
  document.removeEventListener('visibilitychange',skip);
  for(const name of ['keydown','pointerdown','wheel'])window.removeEventListener(name,skip,true);
 }
 function skip(){if(done)return;clean();commit();finish();}
 function tick(now){
  if(done)return;
  epoch??=now;
  const t=(now-epoch)/duration;
  if(t>=1)return skip();
  if(t>=swapAt(plan.compact))commit();
  if(done)return;
  if(plan.compact)html.style.setProperty('--section-opacity',sectionOpacity(t));
  try{draw(t,start,end);}
  catch(error){skip();console.warn('Chapter animation skipped',error);return;}
  frame=requestAnimationFrame(tick);
 }
 html.setAttribute('data-scene',plan.id);
 if(plan.compact)html.setAttribute('data-section-shift','');
 document.body.append(canvas);
 document.addEventListener('visibilitychange',skip);
 for(const name of ['keydown','pointerdown','wheel'])window.addEventListener(name,skip,{capture:true,passive:true});
 frame=requestAnimationFrame(tick);
 return {commit,clean};
}
