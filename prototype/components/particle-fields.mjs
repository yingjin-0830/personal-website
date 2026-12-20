// Geometry in CSS pixels, with portrait adaptations for the vertical cover.
const {sin,cos,PI,min,max,abs}=Math,turn=2*PI;
export const mix=(a,b,t)=>a+(b-a)*t;
export function ease(a,b,t){
 const p=min(1,max(0,(t-a)/(b-a)));
 return p*p*(3-2*p);
}

// The long axis follows the cover. Round marks keep the same radius in both
// orientations. A compact passage occupies only the space below the switcher.
export function stageFor(w,h,compact){
 const tall=!compact&&h>w;
 const long=tall?h:w,short=tall?w:h;
 const a=min(long*.476,short*(compact?1.18:1.09));
 const b=min(short*(compact?.165:.34),a*.77);
 const cx=.5*w,cy=compact?max(h*.42,min(h*.64,148+b)):.48*h;
 const point=(x,y)=>tall?[cx-y,cy+x]:[cx+x,cy+y];
 return {a,b,cx,cy,tall,point};
}

export const heights=[.32,.56,.46,.71,.56,.63,.52,.71,.64,.80,.69,.94];
export function series(u){
 const i=min(heights.length-2,Math.floor(u*(heights.length-1)));
 return mix(heights[i],heights[i+1],u*(heights.length-1)-i);
}
export function pulse(u){
 const stops=[[0,0],[.18,0],[.23,-.19],[.28,.14],[.34,-.84],[.40,.61],[.46,0],[.60,0],[.69,-.20],[.75,.12],[.83,0],[1,0]];
 const i=stops.findIndex(pair=>pair[0]>=u);
 if(i<=0)return 0;
 const [x,y]=stops[i-1],[xx,yy]=stops[i];
 return mix(y,yy,(u-x)/(xx-x));
}

// One loop in the route traced by the plane, then a longer landing arc.
export function routePoint(a,b,u){
 const loop=ease(.075,.38,u)*turn;
 return [a*(u*1.88-.94+.135*sin(loop)),b*(.33-.84*u+.29*sin(u*3*PI)+.65*(cos(loop)-1)*.5)];
}
// All three vapour paths start at the actual rim, including in portrait mode.
export function coffeeLayout(a,b,tall,t){
 const x=tall?.36*b:-.635*a,y=tall?.78*a:.56*b;
 const r=min(b*.30,a*.15);
 const plume=(u,j)=>[x+r*((j-1)*.45+(.22+.39*u)*sin(u*7.2-t*6+j*.48)),
  y-r*.18-u*b*(1.5-.2*abs(j-1))];
 const bean=j=>tall?[(j-1)*b*.54,-a*(j===1?.77:.68)+r*.16*cos(t*8+j)]:
  [a*(j===1?.69:.56)+r*.3*cos(t*8+j),b*(j-1)*.56];
 return {x,y,r,plume,bean};
}

export function traceFor(stroke,w,h,t,compact){
 const {a,b,point,cx,cy}=stageFor(w,h,compact);
 const spread=min(a*.82,b*1.05);
 if(stroke==='steam'){
  const {plume,bean,r}=coffeeLayout(a,b,h>w&&!compact,t);
  return (u,v)=>{
   if(v<.83){
    const [x,y]=plume(u,Math.floor(v*3/.83));
    return [cx+x,cy+y];
   }
   const [x,y]=bean(min(2,Math.floor((v-.83)*3/.17)));
   return [cx+x+r*.64*cos(u*turn),cy+y+r*.64*sin(u*turn)];
  };
 }
 const curve=(u,v)=>{
  const q=u*turn,side=v<.5?-1:1,f=(v*2)%1,x=(u*2-1)*a;
  switch(stroke){
   case 'swell':return [x*.94,b*(.44-.95*u+.25*sin(PI*u))];
   case 'weave':{
    const k=Math.floor(v*3)-1,th=q+.9*t;
    return [a*.37*k+spread*cos(th),spread*.79*sin(th)+k*b*.15*cos(th)];
   }
   case 'timeline':return [x*.97,b*(.61-1.22*u+.11*sin(2*q))];
   case 'ridge':return [x*.9,b*(.85-1.83*series(u))];
   case 'steps':return [x*.77,b*(Math.floor(v*6)-2.5)*.31];
   case 'folio':return [side*a*.88*u,b*(.71-.65*sin(u*2.03)-(.12+f*.83)*u)];
   case 'silk':{
    const r=.72+.26*cos(6*q+.8*t);
    return [a*.83*r*cos(q),b*1.08*r*sin(q)];
   }
   case 'iris':return [x,b*.68*side-.075*x];
   case 'flight':return routePoint(a,b,u);
   case 'swirl':{
    const angle=2.3*q+3.5*t;
    return [(a*.36+a*.54*u)*cos(angle),(b*.64+b*.40*u)*sin(angle)];
   }
   case 'grooves':{
    const angle=q+3*t;
    return [b*.93*cos(angle),b*.93*sin(angle)];
   }
   case 'breath':return [x*.87,b*pulse(u)];
   case 'bowl':return [x,b*(.66-1.38*(2*u-1)**2)];
   default:throw Error('Unknown stroke '+stroke);
  }
 };
 return (u,v)=>{
  const [x,y]=curve(u,v);
  return point(x,y);
 };
}

export function portraitFrame(start,end,w,h,t,width,id='home'){
 // The aperture and portrait always move as one. Photographs come to a
 // precise stop. Steam rises, the plane banks and the book opens from below.
 const locked=id==='photography'||id==='travel';
 const enter=ease(.095,locked?.35:.45,t),leave=ease(locked?.53:.45,.90,t);
 const through=(a,b,c)=>mix(mix(a,b,enter),c,leave);
 const arc=sin(PI*ease(.1,.85,t)),drift=sin(turn*ease(.12,.82,t));
 const d=min(w,h);
 let dx=0,dy=-.02*arc,scale=1;
 switch(id){
  case 'photography':dx=.075*(1-enter)*arc;dy=0;scale=.87;break;
  case 'travel':dx=.09*drift;dy=-.06*arc;scale=.93+.04*ease(.3,.4,t);break;
  case 'experience':dx=-.17*drift;dy=.06*drift;scale=.86;break;
  case 'education':dy=.135*(1-enter)*arc-.04*arc;break;
  case 'projects':dy=.115*drift-.044*arc;scale=.93;break;
  case 'coffee':dy=.118*drift-.03*arc;scale=.96;break;
  case 'cooking':dx=.08*drift;dy=-.055*arc;scale=.96;break;
  case 'skills':dx=.06*drift;dy=-.046*arc;break;
  case 'life':dy=.04*drift-.03*arc;break;
 }
 const size=through(start.width,width*scale,end.width);
 const x=through(start.x,w/2,end.x)+d*dx;
 const y=through(start.y,h/2,end.y)+d*dy;
 return {x,y,width:size,height:1.5*size};
}

export function grainTable(span,density){
 let seed=17;
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 return Array.from({length:min(2600,Math.ceil(span*density))},()=>({
  distance:random(),lane:random(),spray:(random()-.5)*random()**2,
  size:.52+random()**3*1.82,weight:.28+.65*random(),drift:random()
 }));
}
