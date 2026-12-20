import {mix,ease,stageFor,heights,routePoint,pulse,coffeeLayout} from './particle-fields.mjs?v=23.2';

const {PI,cos,sin,min,max,abs}=Math,tau=PI*2;
function drawingTools(ctx,colors,unit,alpha){
 // Pens use the current foreground, secondary ink, and the full stop colour.
 const {accent,ink,muted}=colors;
 const draw=(color,opacity,width=0)=>{
  ctx.globalAlpha=alpha*opacity;
  if(width){ctx.strokeStyle=color;ctx.lineWidth=unit*width;ctx.stroke();}
  else{ctx.fillStyle=color;ctx.fill();}
 };
 const path=(fn,color=accent,opacity=.75,width=1.55)=>{
  ctx.beginPath();fn();draw(color,opacity,width);
 };
 function segment(x,y,x2,y2,...style){
  path(()=>{ctx.moveTo(x,y);ctx.lineTo(x2,y2)},...style);
 }
 function arc(x,y,r,from=0,to=tau,...style){
  path(()=>ctx.arc(x,y,r,from,to),...style);
 }
 function bead(x,y,r=4,color=accent,alpha=1){
  arc(x,y,r*unit,0,tau,color,alpha,0);
 }
 function stroke(point,from,to,color=accent,opacity=.75,width=1.55,n=80){
  if(to<=from)return;
  path(()=>{
   for(let i=0;i<=n;i++){
    const [x,y]=point(mix(from,to,i/n));
    if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);
   }
  },color,opacity,width);
 }
 return {ctx,unit,alpha,accent,ink,muted,path,arc,segment,bead,stroke};
}

// Projects grows from the baseline. The line waits for the top of each column.
// This is transition artwork only and is never drawn on the real sales chart.
function columns({ctx,a,b,t,unit,bead,segment,ink,alpha,accent,muted}){
 const left=-a*.90,step=-2*left/(heights.length-1),base=b*.85;
 segment(left,base,-left,base,muted,.4,1);
 const points=heights.map((height,i)=>{
  const delay=i*.018,p=ease(.04+delay,.27+delay,t);
  const x=left+i*step,y=base-b*1.83*height*p;
  const pitch=max(unit*5.7,step*.073);
  // Batch the dots by ink so even a tall column only costs two fills.
  for(const parity of [0,1]){
   ctx.beginPath();
   for(let k=-2+parity;k<=2;k+=2)for(let py=base-pitch;py>y;py-=pitch){
    const px=x+k*pitch,r=1.35*unit;
    ctx.moveTo(px+r,py);ctx.arc(px,py,r,0,tau);
   }
   ctx.fillStyle=parity?ink:accent;ctx.globalAlpha=.36*alpha*p;ctx.fill();
  }
  return [x,y];
 });
 const head=ease(.09,.45,t)*(heights.length-1);
 for(let i=0;i<=head;i++){
  const [x,y]=points[i];
  if(i+1<points.length){
   const s=min(1,head-i),[x2,y2]=points[i+1];
   segment(x,y,mix(x,x2,s),mix(y,y2,s),accent,.91,2);
  }
  bead(x,y,4.6*ease(i-.3,i+.17,head));
 }
}

// The Experience track stops at four milestones, with an alternating rhythm.
function timeline({a,b,t,arc,segment,bead,stroke,accent,muted,unit}){
 const point=u=>[a*(u*2-1)*.97,b*(.61-1.22*u+.11*sin(2*tau*u))];
 const head=ease(.04,.49,t);
 stroke(point,0,head,accent,.87,2);
 for(let i=0;i<4;i++){
  const u=[.10,.302,.698,.90][i],p=ease(u-.08,u+.07,head);
  if(!p)continue;
  const [x,y]=point(u),side=i%2?1:-1;
  const y1=y+side*b*.43*p;
  segment(x,y,x,y1,muted,.68,1);
  arc(x,y,12*p*unit,0,tau,accent,.83,1.6);bead(x,y,5*p);
  for(let j=0;j<3;j++){
   const r=(3-j)*a*.023*p,dy=y1+side*j*5*unit;
   segment(x-r,dy,x+r,dy,j?muted:accent,j?.45:.9,j?1:2);
  }
 }
}

function book({ctx,a,b,t,path,segment,accent,muted}){
 const fold=b*.75;
 for(const dir of [-1,1]){
  for(let page=0;page<7;page++){
   const p=ease(.065+.028*page,.33+.028*page,t);
   const x=dir*a*(.94-.032*page)*sin(p*PI/2);
   const y=b*(.48-.15*page)-.62*b*(1-p);
   if(!p)continue;
   path(()=>{
    ctx.moveTo(0,fold);
    ctx.bezierCurveTo(.32*x,y-.21*b,.7*x,y-.12*b,x,y);
    ctx.lineTo(x,y-b*.69);
    ctx.bezierCurveTo(.68*x,y-b*.89,.4*x,y-.78*b,0,fold-b*.66);
   },page===6?accent:muted,p*(page===6?.9:.38),page===6?1.9:1);
  }
 }
 segment(0,fold,0,fold-b*.69,accent,.6,1.4);
}

function briefing({a,b,t,segment,arc,unit,accent,muted}){
 const p=ease(.03,.42,t),w=a*.85*p,h=b*.77;
 for(let i=-4;i<=4;i++){
  const x=i*w/4;
  segment(x,-h*p,x,h*p,muted,i%4?.20:.52,1);
  segment(-w,h*i/4,w,h*i/4,muted,i%4?.20:.52,1);
 }
 for(const dir of [-1,1]){
  const x=dir*w;
  for(const y of [h,-h]){
   segment(x-7*unit,y,x+7*unit,y,accent,.85,1.7);
   segment(x,y-7*unit,x,y+7*unit,accent,.85,1.7);
  }
  arc(0,0,min(abs(w)*.8,b*1.27*p),dir*PI/2-1.03,dir*PI/2-1.03+p*2.06,accent,.65,1.2);
 }
 segment(-w,h,w,-h,accent,p*.8,1.7);
}

function sales({a,b,t,segment,accent,muted,unit}){
 const base=-a*.60;
 for(let i=0;i<6;i++){
  const y=b*(i-2.5)*.30,k=ease(.04+.035*i,.28+.035*i,t);
  segment(base,y,a*.6,y,muted,.20,1.4);
  const stop=base+a*k*[.54,.88,.75,1.16,.65,.93][i];
  segment(base,y,stop,y,accent,.80,min(9,b*.13/unit));
  segment(stop,y-b*.092,stop,y+b*.092,accent,.87,1.5);
 }
}

function loops({a,b,t,stroke,bead,accent,ink,muted},petals){
 const n=petals?7:3;
 for(let i=0;i<n;i++){
  const p=ease(.018*i,.34+.018*i,t),rotation=petals?i*tau/n+.58*t:(i-1)*.61+.26*t;
  const extent=petals?.84*a:Math.hypot(.76*a*sin(rotation),.69*b*cos(rotation));
  const fit=min(1,1.26*b/extent);
  const at=u=>{
   const angle=tau*u,x=(petals?.42*(1+cos(angle)):.76*cos(angle))*a,
    y=b*sin(angle)*(petals?.34:.69);
   return [x*cos(rotation)-y*sin(rotation),(x*sin(rotation)+y*cos(rotation))*fit];
  };
  stroke(at,0,p,i%2?muted:accent,i%2?.56:.74,i%2?1:1.65);
  bead(...at((t*.96+i/n)%1),i%2?3:4.6,i%2?ink:accent);
 }
}

function travel({a,b,ctx,t,unit,accent,muted,arc,bead,stroke,path}){
 const at=u=>routePoint(a,b,u);
 const head=ease(.02,.54,t);
 ctx.setLineDash([6*unit,7*unit]);
 stroke(at,0,head,accent,.95,2.15,140);
 ctx.setLineDash([]);
 for(const u of [0,.46,1]){
  if(head<u)continue;
  const [x,y]=at(u);
  arc(x,y,10*unit,0,tau,accent,.86,1.6);
  arc(x,y,16*unit,0,tau,muted,.40,1);bead(x,y,4.3);
 }
 const [x,y]=at(head),[x0,y0]=at(head-.004);
 ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(y-y0,x-x0));
 ctx.scale(unit*1.35,unit*1.35);
 path(()=>{
  for(const [x,y] of [[18,0],[13,-2],[5,-2],[-5,-14],[-8,-14],[-3,-2],[-11,-1.6],[-15,-6],[-17,-6],[-15,0],[-17,6],[-15,6],[-11,1.6],[-3,2],[-8,14],[-5,14],[5,2],[13,2]])ctx.lineTo(x,y);
  ctx.closePath();
 },accent,1,0);
 ctx.restore();
}

function steam({ctx,tall,a,b,t,accent,muted,stroke,path}){
 // Rim and saucer sit level on a phone too.
 if(tall)ctx.rotate(-PI/2);
 const {x:cx,y:cy,r,plume,bean}=coffeeLayout(a,b,tall,t);
 const k=ease(.04,.3,t);
 ctx.save();ctx.translate(cx,cy);ctx.scale(k,k);
 path(()=>ctx.ellipse(0,0,r,r*.16,0,0,tau),accent,.84,1.8);
 path(()=>{ctx.moveTo(-r,0);ctx.bezierCurveTo(-.93*r,1.18*r,.93*r,1.18*r,r,0)},accent,.83,2);
 path(()=>{ctx.moveTo(.97*r,.14*r);ctx.bezierCurveTo(1.54*r,-.26*r,1.61*r,.63*r,.77*r,.60*r)},accent,.83,1.8);
 path(()=>ctx.ellipse(0,.89*r,r*1.34,r*.13,0,0,tau),muted,.64,1.4);
 ctx.restore();
 for(let j=0;j<3;j++){
  const length=ease(.02*j,.41+.02*j,t);
  stroke(u=>plume(u,j),0,length,j===1?accent:muted,j===1?.86:.52,j===1?1.85:1.1);
  const p=ease(.08+j*.07,.29+j*.07,t),radius=r*(j===1?.52:.39)*p;
  ctx.save();ctx.translate(...bean(j));ctx.rotate((j===1?-1:.6)+.4*sin(6*t+j));
  path(()=>ctx.ellipse(0,0,radius*.68,radius,0,0,tau),accent,.84*p,1.7);
  path(()=>{
   ctx.moveTo(0,-radius);
   ctx.bezierCurveTo(-radius*.7,0,radius*.7,0,0,radius);
  },accent,.84*p,1.45);
  ctx.restore();
 }
 if(tall)ctx.rotate(PI/2);
}

function stir({a,b,t,ctx,stroke,path,accent,muted}){
 for(let i=0;i<3;i++){
  const angle=4.4*t+i*.85;
  stroke(u=>[a*(.6+i*.055)*cos(u),b*(.93+i*.09)*sin(u)],angle,angle+tau*.71*ease(0,.45,t),i?muted:accent,i?.45:.85,i?1:2);
 }
 // Two small olive sprigs unfurl in opposite corners.
 for(const dir of [-1,1]){
  ctx.save();ctx.translate(a*.72*dir,-dir*b*.18);ctx.rotate(dir<0?PI:0);
  const p=ease(.12,.45,t);
  const stem=u=>[a*(.125*u-.053*u*u),b*(.76-1.5*u)];
  stroke(stem,0,p,accent,.82,1.7);
  for(let j=0;j<7;j++){
   const pos=.095+j*.139,open=ease(pos-.09,pos+.05,p),[x,y]=stem(pos);
   if(!open)continue;
   const len=dir*(j%2?1:-1)*min(.078*a,.23*b)*open;
   path(()=>{
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x+len*.24,y-abs(len)*.79,x+len,y-abs(len)*.81);
    ctx.quadraticCurveTo(x+len*.78,y-abs(len)*.05,x,y);
   },j%2?muted:accent,.69,1.25);
  }
  ctx.restore();
 }
}

function record({a,b,t,arc,bead,segment,accent,muted,ink}){
 const r=b*.96*ease(.025,.28,t);
 for(let j=0;j<15;j++){
  const angle=(j%3)*.09+t*5;
  arc(0,0,r*(.37+.045*j),angle,angle+tau*.94,j%3?muted:accent,j%3?.44:.80,j%3?1:1.6);
 }
 arc(0,0,r*.26,0,tau,accent,.94,2);bead(0,0,4);
 segment(.81*r,-1.04*r,r*.62+.18*r*sin(t*6),.15*r,ink,.82,3);
 bead(.81*r,-1.04*r,5);bead(r*.62+.18*r*sin(t*6),.15*r,5);
 for(let i=1;i<=15;i++){
  const amp=.19*b*(.3+abs(sin(i*.5+6*t)));
  for(const side of [-1,1]){
   const x=side*mix(r*1.16,a*.70,i/15);
   segment(x,-amp,x,amp,accent,.78,1.9);
  }
 }
}

function breathe({a,b,t,arc,stroke,bead,muted,accent}){
 const head=ease(.02,.5,t);
 for(let j=0;j<3;j++){
  const r=b*(.39+.19*j+.24*sin((t-.2*j)*PI*1.8));
  arc(0,0,r,0,tau,j?muted:accent,j?.51:.88,j?1.1:2);
 }
 const at=u=>[a*1.74*(u-.5),b*pulse(u)];
 stroke(at,0,head,accent,.96,2.6,160);
 bead(...at(head),5);
}

function film({ctx,a,b,t,tall,frames,alpha,path,accent,muted,ink,compact,segment}){
 // Two real frames advance past the gate and settle briefly beside the portrait.
 const slide=1-ease(.015,.365,t)-ease(.565,.84,t);
 const step=min(a*.57,b*1.52),height=step*.76;
 const rim=height*.18,count=Math.ceil(a/step)+1;
 ctx.save();ctx.rotate(-.075);ctx.translate(step*slide,0);
 for(const dir of [-1,1]){
  segment(-a*1.55,dir*(height*.5+rim),a*1.55,dir*(height*.5+rim),ink,.58,1.3);
  segment(-a*1.55,dir*height*.50,a*1.55,dir*height*.50,muted,.48,1);
  const pitch=step/11;
  for(let i=-11*count;i<=11*count;i++){
   path(()=>ctx.rect((i-.22)*pitch,dir*(height*.5+rim*.5)-pitch*.20,pitch*.44,pitch*.4),muted,.59,0);
  }
 }
 for(let j=-count;j<=count;j++){
  const x=j*step;
  const image=frames.length?frames[(j+frames.length*count+1)%frames.length]:null;
  if((compact||j)&&image?.naturalWidth){
   ctx.save();ctx.translate(x,0);
   if(tall)ctx.rotate(-PI/2);
   const iw=step*.92,ih=height*.92,W=tall?ih:iw,H=tall?iw:ih;
   const s=max(W/image.naturalWidth,H/image.naturalHeight);
   ctx.globalAlpha=alpha*(compact?.32:.55);
   ctx.drawImage(image,(image.naturalWidth-W/s)*.5,(image.naturalHeight-H/s)*.5,W/s,H/s,-W*.5,-H*.5,W,H);
   ctx.restore();
  }
  segment(x-step*.5,-height*.5,x-step*.5,height*.5,muted,.65,1.5);
 }
 ctx.restore();
 if(!compact)return;
 const fw=step*.48,fh=height*.49;
 for(const d of [-1,1])for(const e of [-1,1]){
  segment(d*fw,e*fh,d*fw*.76,e*fh,accent,1,2.4);
  segment(d*fw,e*fh,d*fw,e*fh*.7,accent,1,2.4);
 }
}

function cover({a,b,t,stroke,accent,muted,bead}){
 const head=ease(0,.53,t);
 for(let i=0;i<3;i++){
  const point=u=>[a*.87*cos(u*PI),b*(1.4-i*.09)*sin(u*PI)-b*.54];
  stroke(point,0,head,i?muted:accent,i?.39:.84,i?1:1.85);
  if(i===0)for(let j=0;j<8;j++)if(head>j/7)bead(...point(j/7),3.6);
 }
}

const renderers={projects:columns,experience:timeline,education:book,work:briefing,
 skills:p=>loops(p,false),sales,life:p=>loops(p,true),travel,coffee:steam,
 photography:film,cooking:stir,music:record,wellness:breathe,home:cover};

export function chapterMark(ctx,plan,w,h,t,colors,unit,strength,frames){
 const stage=stageFor(w,h,plan.compact);
 const alpha=strength*ease(.02,.23,t);
 if(alpha<=0)return;
 ctx.save();
 ctx.translate(stage.cx,stage.cy);
 if(stage.tall)ctx.rotate(PI/2);
 ctx.lineCap='round';ctx.lineJoin='round';
 renderers[plan.id]({...drawingTools(ctx,colors,unit,alpha),...stage,t,compact:plan.compact,frames});
 ctx.restore();
}

// Crop the scenery only, never the figure. Silhouettes echo printed objects.
export function windowPath(ctx,id,x,y,r,unit){
 ctx.beginPath();
 if(id==='travel'){
  const h=r*1.1;
  // Perforations, parametrized so the whole stamp scales as it lands.
  for(let i=0;i<4;i++){
   const a=i%2?h:r,b=i%2?r:h,n=i%2?17:15;
   ctx.save();ctx.translate(x,y);ctx.rotate(i*PI/2);
   for(let k=0;k<n;k++){
    const x0=-a+2*k*a/n;
    ctx.lineTo(x0,-b);
    ctx.quadraticCurveTo(x0+a/n,-b+.102*r,x0+2*a/n,-b);
   }
   ctx.restore();
  }
  ctx.closePath();
 }else if(id==='photography'){
  ctx.rect(x-r,y-.83*r,2*r,r*1.66);
 }else if(id==='education'||id==='experience'){
  ctx.arc(x,y-.13*r,r,PI,tau);
  ctx.lineTo(x+r,y+r);ctx.lineTo(x-r,y+r);ctx.closePath();
 }else if(id==='projects'||id==='work'){
  ctx.roundRect(x-r,y-r,r*2,r*2,[r*.1,r*.84,r*.1,r*.1]);
 }else ctx.arc(x,y,r,0,tau);
}

export function rim(ctx,id,x,y,r,unit,colors,opacity,t){
 const {arc,bead,segment,accent,muted}=drawingTools(ctx,colors,unit,opacity);
 if(['travel','photography','education','experience','projects','work'].includes(id)){
  windowPath(ctx,id,x,y,r+unit*6*opacity,unit);
  ctx.globalAlpha=.83*opacity;ctx.lineWidth=1.5*unit;ctx.strokeStyle=accent;ctx.stroke();
  if(id==='photography'){
   const fw=r+unit*14*opacity,fh=.83*fw;
   for(const d of [-1,1])for(const e of [-1,1]){
    segment(x+d*fw,y+e*fh,x+d*fw*.8,y+e*fh,accent,1,2.2);
    segment(x+d*fw,y+e*fh,x+d*fw,y+e*fh*.76,accent,1,2.2);
   }
  }
  if(id==='travel'){
   const size=r*.35,sx=x+r*.88,sy=y+r*.51;
   const press=ease(.32,.40,t)*(1-ease(.56,.72,t));
   if(press){
    ctx.save();ctx.translate(sx,sy);ctx.rotate(-.25);ctx.scale(press,press);
    for(const n of [1,.8])arc(0,0,size*n,0,tau,accent,.92,1.6);
    for(let j=-1;j<=1;j++){
     const h=size*.22*j;
     ctx.beginPath();ctx.moveTo(-size*.68,h);
     ctx.bezierCurveTo(0,h-size*.36,size*.34,h+size*.26,size*1.6,h);
     ctx.stroke();
    }
    ctx.restore();
   }
  }
  return;
 }
 if(id==='coffee'||id==='cooking'){
  for(let i=0;i<3;i++){
   const angle=(i+1)*t*tau;
   arc(x,y,r+unit*(6+i*4),angle,angle+PI*(1.81-.34*i)*opacity,i?muted:accent,i?.46:.74,i?1:1.8);
  }
  return;
 }
 for(let j=0;j<2;j++){
  const angle=-PI*.75+tau*t+j*PI,length=(j?.65:1.38)*PI*opacity;
  const radius=r+unit*(j?19:9);
  arc(x,y,radius,angle-length,angle,accent,j?.42:.75,j?.9:1.4);
  bead(x+radius*cos(angle),y+radius*sin(angle),j?3:5);
 }
}
