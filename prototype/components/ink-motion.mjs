// A single, short-lived layer. The dots are decorative, never project values.
const ramp=(a,b,t)=>{
 const p=Math.min(1,Math.max(0,(t-a)/(b-a)));
 return p*p*(3-2*p);
};
const mix=(a,b,p)=>a+(b-a)*p;
const noise=i=>{const n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n);};
const levels=[.12,.02,.075,-.115,-.075,-.22];

export function inkShape(work,width,height){
 const span=Math.min(width*.68,height*1.06);
 const count=Math.max(2,Math.ceil(span*.42));
 const dots=[];
 function place(u,index,node=false){
  const phase=u*(levels.length-1),part=Math.min(levels.length-2,Math.floor(phase));
  const profile=work?mix(levels[part],levels[part+1],phase-part):.19-.54*Math.pow(2*u-1,2);
  const fringe=!node&&index%3!==0;
  const scale=fringe?Math.pow(noise(index+2),2)*(.08+.18*Math.sin(Math.PI*u)):0;
  const dx=scale*(noise(index+3)-.5),dy=scale*(noise(index+4)-.5);
  dots.push({
   x:width*.5+span*(u-.5+dx),y:height*.5+span*(profile+dy),
   lag:node?0:noise(index+5)*.14,
   lift:span*(noise(index+8)-.5)*.37,
   radius:node?Math.max(3,Math.min(5,span*.008)):fringe ? .6+noise(index+9)*1.4 : 1.35,
   color:node?0:fringe?Math.floor(noise(index+7)*4):work?1:0,
   opacity:fringe ? .2+.58*noise(index+1) : 1,node
  });
 }
 for(let i=0;i<count;i++)place(i/(count-1),i);
 if(work)levels.forEach((_,i)=>place(i/(levels.length-1),count+i,true));
 return dots;
}

export function inkPoint(dot,origin,target,t){
 const out=ramp(dot.lag,.29+dot.lag,t);
 const back=ramp(.53+dot.lag,1,t);
 const x=mix(mix(origin.x,dot.x,out),target.x,back);
 const y=mix(mix(origin.y,dot.y,out),target.y,back);
 const sweep=4*(out*(1-out)-back*(1-back));
 return {x,y:y+sweep*dot.lift,alpha:dot.opacity*ramp(0,.12,out)*(1-ramp(.86,1,back))};
}

export function punctuation(root,route,width,height){
 const selector=route.page==='home'?'.home-name .accent-period':
  route.anchor?'#life-'+route.anchor+'-title .accent-period':'h1 .accent-period';
 const anchor=root.querySelector(selector)||root.querySelector('h1 .accent-period');
 const box=anchor?.getBoundingClientRect();
 if(!box||box.top>height||box.bottom<0||!box.width)return {x:width/2,y:height/2};
 return {x:box.left+box.width*.5,y:box.top+box.height*.73};
}

export function playInk(root,from,to,update,finish,study){
 const style=getComputedStyle(document.documentElement);
 const token=name=>style.getPropertyValue('--'+name).trim();
 const duration=parseFloat(token('ink-passage-time'))*(study?4:1);
 if(!duration)return null;
 const canvas=document.createElement('canvas');
 const ctx=canvas.getContext('2d');
 if(!ctx)return null;
 canvas.className='ink-passage';
 canvas.setAttribute('aria-hidden','true');
 const width=innerWidth,height=innerHeight,ratio=Math.min(2,devicePixelRatio||1);
 canvas.width=Math.round(width*ratio);
 canvas.height=Math.round(height*ratio);
 ctx.scale(ratio,ratio);
 const work=from.page==='work'||to.page==='work';
 const colors=['accent','ink','skill-data-ink','chart-executed'].map(token);
 const paper=token('bg');
 const dots=inkShape(work,width,height);
 const origin=punctuation(root,from,width,height);
 let target=origin,frame,committed=false;
 function commit(){
  if(committed)return;
  committed=true;
  update(true);
  target=punctuation(root,to,width,height);
 }
 function clean(){
  cancelAnimationFrame(frame);
  canvas.remove();
  document.removeEventListener('visibilitychange',skip);
  window.removeEventListener('keydown',skip,true);
  window.removeEventListener('pointerdown',skip,true);
  window.removeEventListener('wheel',skip,true);
 }
 function skip(){clean();commit();finish();}
 const start=performance.now();
 function draw(now){
  const t=(now-start)/duration;
  if(t>=1)return skip();
  if(t>=.34)commit();
  ctx.clearRect(0,0,width,height);
  ctx.fillStyle=paper;
  ctx.globalAlpha=ramp(0,.32,t)*(1-ramp(.38,.83,t));
  ctx.fillRect(0,0,width,height);
  for(const dot of dots){
   const {x,y,alpha}=inkPoint(dot,origin,target,t);
   if(alpha<.015)continue;
   ctx.globalAlpha=alpha;
   ctx.fillStyle=colors[dot.color];
   ctx.beginPath();
   ctx.arc(x,y,dot.radius,0,Math.PI*2);
   ctx.fill();
  }
  frame=requestAnimationFrame(draw);
 }
 document.body.append(canvas);
 document.addEventListener('visibilitychange',skip);
 window.addEventListener('keydown',skip,true);
 window.addEventListener('pointerdown',skip,true);
 window.addEventListener('wheel',skip,{capture:true,passive:true});
 frame=requestAnimationFrame(draw);
 return {commit,clean};
}
