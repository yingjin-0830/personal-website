import {mix,ease,portraitFrame,traceFor,grainTable} from './particle-fields.mjs?v=23.2';
import {strokes} from './chapters.mjs?v=23.2';

import {chapterMark,windowPath,rim} from './chapter-print.mjs?v=23.2';

const {PI,sin,cos,min,max}=Math,tau=2*PI;
const dot=(ctx,x,y,r)=>{
 ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
};
const ready=image=>image?.naturalWidth>0;
const center=(w,h)=>({x:w/2,y:h/2});
export const swapAt=compact=>compact?.24:.35;
export function sectionOpacity(t){
 return 1-ease(0,.24,t)+ease(.35,.83,t);
}

// Grains follow the motion of the scene, rising with steam or turning with the record.
function trace(ctx,stroke,w,h,t,colors,grains,unit,compact,reverse,start,end,strength){
 const ambient=['steam','swirl','grooves','iris','weave','silk'].includes(stroke);
 const head=ambient?1:ease(.005,.5,t),tail=ambient?0:ease(.49,.95,t);
 if(head<=tail)return;
 const curve=traceFor(stroke,w,h,t,compact);
 const begin=ease(.015,.30,t),finish=ease(.54,.93,t);
 const spread=unit*(compact?38:stroke==='steam'?51:70)*strength;
 ctx.save();
 for(const g of grains){
  const u=(g.distance+t*(stroke==='steam'?.98:.12+.23*g.drift))%1;
  if(u<=tail||u>=head)continue;
  const [x,y]=curve(reverse?1-u:u,g.lane);
  const fade=ease(tail,tail+.1,u)*(1-ease(head-.15,head,u));
  const off=spread*g.spray;
  ctx.globalAlpha=g.weight*strength*fade*(ambient?.77:.86);
  ctx.fillStyle=g.drift<.62?colors.accent:g.drift<.86?colors.ink:colors.muted;
  dot(ctx,mix(mix(start.x,x,begin),end.x,finish)+off*sin(5*u+g.drift),
   mix(mix(start.y,y,begin),end.y,finish)+off*cos(5*u+g.drift),g.size*unit);
 }
 ctx.restore();
}

export function filmPhotos(){
 if(typeof Image==='undefined')return [];
 return ['5296','0187','4908','0180','0041'].map(id=>{
  const frame=new Image();
  frame.src=new URL('../assets/personal-photos/field-notes/'+id+'-thumb.webp',import.meta.url).href;
  return frame;
 });
}

function portrait(ctx,art,frame,t,colors,unit,id){
 const {x,y,width:w,height:h}=frame;
 const box=[x-w/2,y-h/2,w,h];
 const pose=art.matched?1:1-ease(.48,.66,t);
 const envelope=ease(.09,.40,t)*(1-ease(.5,.84,t))*pose;
 const radius=w*.478*envelope;
 ctx.save();
 if(radius>1){
  ctx.save();windowPath(ctx,id,x,y,radius,unit);ctx.clip();
  ctx.fillStyle=colors.paper;ctx.fillRect(...box);
  if(ready(art.scene)){
   ctx.globalAlpha=Number(colors.strength);
   ctx.drawImage(art.scene,...box);
  }
  ctx.restore();
  rim(ctx,id,x,y,radius,unit,colors,envelope,t);
 }
 ctx.globalAlpha=pose;
 ctx.drawImage(art.cut,...box);
 ctx.restore();
}

// Some background scenes already contain Ying. Clear that area locally
// while the cutout moves, so there is never a second figure underneath.
function clearScene(ctx,box,paper,amount){
 if(!box||amount<=0)return;
 const {x,y,width}=box;
 const edge=width*1.04;
 const wash=ctx.createRadialGradient(x,y,width*.69,x,y,edge);
 wash.addColorStop(0,paper);wash.addColorStop(1,paper+'00');
 ctx.globalAlpha=amount;ctx.fillStyle=wash;
 ctx.fillRect(x-edge,y-edge,2*edge,2*edge);
}

export function createPainter(ctx,plan,w,h,style,art,frames=plan.id==='photography'?filmPhotos():[]){
 const {id,compact,reverse}=plan;
 const token=name=>style.getPropertyValue('--'+name).trim();
 const colors={paper:token('bg'),ink:token('ink'),muted:token('muted'),accent:token('accent'),
  strength:token('work-overview-scene-opacity')};
 const unit=max(.74,min(1.42,min(w,h)/720))*(compact?.78:1);
 const density={photography:.22,travel:.34,projects:.48,work:.40,experience:.50,coffee:.62,cooking:.63};
 const grains=grainTable(max(w,h),Number(token('scene-density'))*(compact?.48:1)*(density[id]||.78));
 const width=min(w*Number(token('scene-portrait-mobile')),h*Number(token('scene-portrait-span')));
 return (t,start=center(w,h),end=start)=>{
  ctx.clearRect(0,0,w,h);
  if(t<=0||t>=1)return;
  ctx.save();
  const hasArt=ready(art?.cut);
  if(!compact){
   const reveal=hasArt&&!art.matched?.64:.50;
   ctx.fillStyle=colors.paper;
   ctx.globalAlpha=ease(0,.29,t)*(1-ease(reveal,.94,t));
   ctx.fillRect(0,0,w,h);
   if(hasArt&&t<.29)clearScene(ctx,art.start,colors.paper,ease(.015,.115,t));
   if(hasArt&&t>.50&&(reverse||id==='education'||id==='work')){
    clearScene(ctx,art.end,colors.paper,1-ease(.84,.975,t));
   }
  }
  ctx.globalAlpha=1;
  const strength=ease(.015,.20,t)*(1-ease(compact?.39:.53,compact?.72:.80,t));
  if(strength>0){
   trace(ctx,strokes[id],w,h,t,colors,grains,unit,compact,reverse,start,end,strength);
   chapterMark(ctx,plan,w,h,t,colors,unit,strength,frames);
  }
  if(hasArt){
   const frame=portraitFrame(art.start,art.end||art.start,w,h,t,width,id);
   portrait(ctx,art,frame,t,colors,unit,id);
  }
  ctx.restore();
 };
}
