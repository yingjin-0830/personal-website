const test=require('node:test');
const assert=require('node:assert/strict');
const library=import('../components/chapters.mjs');
const models=import('../components/particle-fields.mjs');
const routes=import('../components/routes.mjs');
const painter=import('../components/particle-painter.mjs');

test('each chapter, the sales case and the cover have a distinct particle field',async()=>{
 const {strokes,passageFor}=await library;
 const {parseRoute:route}=await routes;
 const paths=['home','work','work/skills','work/experience','work/projects','work/education',
  'work/projects/sales-tracking','life','life/coffee','life/photography','life/travel','life/cooking','life/music','life/wellness'];
 const names=new Set(),results=new Set();
 let prior=route('life');
 for(const path of paths){
  const next=route(path);
  const plan=passageFor(prior,next);
  assert.ok(plan);
  assert.equal(plan.reverse,path==='home');
  assert.equal(plan.compact,next.page!=='home'&&prior.page!=='home');
  names.add(plan.id);
  results.add(strokes[plan.id]);
  assert.equal(passageFor(prior,prior),null);
  prior=next;
 }
 assert.equal(names.size,paths.length);
 assert.equal(results.size,paths.length);
 assert.equal(passageFor(null,prior),null);
 assert.equal(passageFor(route('work/experience'),route('work/deloitte')),null);
 for(const pair of [['life/travel','life/travel/collection'],['life/travel/collection','life/travel']])
  assert.equal(passageFor(...pair.map(p=>route(p))),null);
});

test('strokes remain on the page at every aspect ratio, with a fixed maximum pen budget',async()=>{
 const {strokes}=await library;
 const {traceFor,grainTable}=await models;
 for(const [w,h] of [[320,568],[390,844],[844,390],[1024,768],[1440,900],[3840,2160]]){
  const count=grainTable(Math.max(w,h),1.55).length;
  assert.ok(count>500&&count<=2600);
  for(const name of Object.values(strokes))for(const compact of [false,true]){
   const path=traceFor(name,w,h,.43,compact);
   let inside=0;
   for(let i=0;i<25;i++)for(let j=0;j<20;j++){
    const [x,y]=path(i/25,j/20);
    assert.ok([x,y].every(Number.isFinite),name);
    if(x>0&&x<w&&y>0&&y<h)inside++;
   }
   assert.ok(inside>300,name+' '+w+'px');
  }
 }
});

test('the portrait stays registered to its original scene and lands at the actual destination',async()=>{
 const {portraitFrame}=await models;
 const {portraitAt,landPortrait}=await import('../components/chapter-motion.mjs');
 const image={baseURI:'https://example.org/site/',getAttribute:k=>k==='href'?'assets/illustrations/cover-approved/travel_cut.webp':null,
  getBoundingClientRect:()=>({left:40,top:300,width:120,height:180})};
 const start=portraitAt(image,390,844),end={...start,x:274,y:188,width:160};
 assert.equal(start.src,'https://example.org/site/assets/illustrations/cover-approved/travel_cut.webp');
 assert.equal(portraitAt(image,390,250),null);
 const frame=t=>portraitFrame(start,end,390,844,t,240);
 assert.deepEqual(frame(0),{x:100,y:390,width:120,height:180});
 assert.deepEqual(frame(1),{x:274,y:188,width:160,height:240});
 for(let i=0;i<=100;i++){
  const box=frame(i/100);
  assert.equal(box.height,box.width*1.5);
 }
 const art={start};
 landPortrait(art,{...end,src:'other-pose'});
 assert.equal(art.matched,false);
 landPortrait(art,end);assert.equal(art.end,end);
});

test('chapter drawings change over time and keep distinct paths on short and portrait screens',async()=>{
 const {strokes}=await library;
 const {chapterMark}=await import('../components/chapter-print.mjs');
 const colors={ink:'ink',accent:'accent',muted:'muted'};
 for(const [w,h] of [[1024,538],[390,844]])for(const compact of [false,true]){
  const signatures=new Set();
  for(const id of Object.keys(strokes)){
   function render(t){
    const commands=[];
    const ctx=new Proxy({},{get:(obj,k)=>obj[k]??((...args)=>{
     assert.ok(args.flat().every(Number.isFinite),id+' '+k);
     commands.push([k,...args]);
    })});
    chapterMark(ctx,{id,compact},w,h,t,colors,1,1,[]);
    return JSON.stringify(commands);
   }
   const start=render(.20),middle=render(.46);
   assert.ok(start!==middle,id+' must animate');
   assert.ok(!signatures.has(middle),id+' repeats another drawing');
   signatures.add(middle);
  }
 }
});

test('photography advances different local frames, keeping the middle gate for the original figure',async()=>{
 const {chapterMark}=await import('../components/chapter-print.mjs');
 const frames=Array.from({length:5},(_,i)=>({i,naturalWidth:i%2?320:480,naturalHeight:i%2?480:320}));
 for(const [w,h] of [[1440,900],[390,844]]){
  const seen=[];
  const ctx=new Proxy({drawImage(image,...box){
   seen.push(image.i);
   assert.ok(box.every(Number.isFinite));
   assert.ok(box[0]>-1e-6&&box[1]>-1e-6&&box[2]<=image.naturalWidth&&box[3]<=image.naturalHeight);
  }},{get:(obj,k)=>obj[k]??(()=>{})});
  chapterMark(ctx,{id:'photography'},w,h,.46,{},1,1,frames);
  assert.deepEqual(seen.slice(seen.length/2-1,seen.length/2+1),[0,2]);
 }
});

test('each figure follows its own arc without changing the source and destination',async()=>{
 const {portraitFrame}=await models;
 const start={x:97,y:264,width:100},end={x:284,y:325,width:145};
 const poses=new Set();
 for(const id of ['skills','experience','education','projects','coffee','cooking','photography','travel']){
  const pose=t=>portraitFrame(start,end,390,844,t,280,id);
  for(const [t,expected] of [[0,start],[1,end]]){
   const frame=pose(t);
   for(const key of ['x','y','width'])assert.ok(Math.abs(frame[key]-expected[key])<1e-6,id);
  }
  poses.add(JSON.stringify(pose(.28)));
 }
 assert.equal(poses.size,8);
});

test('only the selected palette and registered scene are painted, never a second title or a panel over tabs',async()=>{
 const {strokes}=await library;
 const {createPainter,sectionOpacity,swapAt}=await painter;
 const styles={getPropertyValue:k=>({'--bg':'paper','--ink':'ink','--accent':'accent','--muted':'muted',
  '--scene-density':'1.55','--work-overview-scene-opacity':'.62','--scene-portrait-span':'.49','--scene-portrait-mobile':'.74'})[k]};
 for(const id of Object.keys(strokes))for(const compact of [false,true]){
  let saves=0,fills=0,letters=0,frames=[];
  const context=new Proxy({
   save(){saves++},restore(){saves--},
   arc(x,y,r){assert.ok(Number.isFinite(x+y+r)&&r>=0)},
   createRadialGradient:()=>({addColorStop(i,value){assert.equal(value,i?'paper00':'paper')}}),
   fillRect(){fills++},fillText(){letters++},drawImage(image,...bounds){frames.push(bounds)}
  },{get:(obj,k)=>obj[k]??(()=>{}),set(obj,k,value){
   if(typeof value==='string'&&(k==='fillStyle'||k==='strokeStyle'))assert.ok(['paper','ink','accent','muted'].includes(value));
   obj[k]=value;return true;
  }});
  const art=compact?null:{start:{x:100,y:250,width:154},cut:{naturalWidth:1024},scene:{naturalWidth:1024}};
  const draw=createPainter(context,{id,compact},390,844,styles,art);
  for(const t of [0,.21,.46,.82,1]){draw(t);assert.equal(saves,0)}
  assert.equal(letters,0);
  if(compact)assert.equal(fills,0);
  else {assert.ok(fills>0&&frames.length>1);assert.deepEqual(frames[0],frames[1]);}
 }
 assert.equal(sectionOpacity(0),1);
 assert.equal(sectionOpacity(swapAt(true)),0);
 assert.equal(sectionOpacity(1),1);
});

test('default chapter navigation supports early skip, superseding taps and reduced motion',async t=>{
 const {createPageJourney}=await import('../components/page-journey.mjs');
 const preference=Object.assign(new EventTarget(),{matches:false});
 let layers=0,frame=0;
 const frames=new Map(),attrs=new Map();
 const ctx={scale(){},createRadialGradient:()=>({addColorStop(){}}),measureText:()=>({width:200})};
 const layer=()=>({getContext:()=>ctx,setAttribute(){},remove(){layers--}});
 const document=Object.assign(new EventTarget(),{documentElement:{
  toggleAttribute(){},setAttribute:(k,v)=>attrs.set(k,v),removeAttribute:k=>attrs.delete(k)
 },createElement:layer,body:{append(){layers++}}});
 const mocks={document,window:new EventTarget(),innerWidth:390,innerHeight:844,devicePixelRatio:3,
  getComputedStyle:()=>({getPropertyValue:()=> '920ms'}),location:{search:''},matchMedia:()=>preference,
  requestAnimationFrame:fn=>{frames.set(++frame,fn);return frame;},cancelAnimationFrame:id=>frames.delete(id)};
 for(const [key,value] of Object.entries(mocks)){
  const original=Object.getOwnPropertyDescriptor(global,key);
  Object.defineProperty(global,key,{value,configurable:true});
  t.after(()=>{if(original)Object.defineProperty(global,key,original);else delete global[key]});
 }
 const {parseRoute}=await routes;
 const journey=createPageJourney({querySelector:()=>null}),calls=[];
 const go=dest=>journey.run(parseRoute('work/skills'),parseRoute(dest),a=>calls.push([dest,a]));
 go('work/projects');go('work/education');
 assert.equal(attrs.get('data-scene'),'education');
 assert.equal(layers,1);
 window.dispatchEvent(new Event('wheel'));
 assert.equal(layers,0);
 assert.equal(attrs.size,0);
 go('life/travel');
 preference.matches=true;
 preference.dispatchEvent(new Event('change'));
 go('life/coffee');
 assert.deepEqual(calls,[['work/education',true],['life/travel',true],['life/coffee',false]]);
 assert.equal(layers+frames.size,0);
});
