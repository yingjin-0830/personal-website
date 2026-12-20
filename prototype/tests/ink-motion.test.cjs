const test=require('node:test');
const assert=require('node:assert/strict');
const ink=import('../components/ink-motion.mjs');

test('the graph has six anchors, the arc has none, and all dots fit the viewport',async()=>{
 const {inkShape}=await ink;
 for(const [width,height] of [[320,568],[390,844],[844,390],[1024,720],[1440,900]]){
  for(const work of [true,false]){
   const dots=inkShape(work,width,height);
   assert.equal(dots.filter(dot=>dot.node).length,work?6:0);
   for(const dot of dots){
    assert.ok(dot.x>=0&&dot.x<=width&&dot.y>=0&&dot.y<=height);
   }
  }
 }
});

test('particles depart from punctuation, hold the complete shape, and vanish at the new title',async()=>{
 const {inkShape,inkPoint}=await ink;
 const origin={x:14,y:30},target={x:800,y:200};
 for(const dot of inkShape(true,1024,720)){
  const at=t=>inkPoint(dot,origin,target,t);
  assert.deepEqual(at(0),{...origin,alpha:0});
  assert.ok(Math.hypot(at(.48).x-dot.x,at(.48).y-dot.y)<1e-6);
  assert.equal(at(.48).alpha,dot.opacity);
  assert.ok(Math.hypot(at(1).x-target.x,at(1).y-target.y)<1e-6);
  assert.equal(at(1).alpha,0);
 }
});

test('reduced motion is instant. Replacing, interrupting and finishing an ink passage never double-commit',async t=>{
 const {createPageJourney}=await import('../components/page-journey.mjs');
 const preference=Object.assign(new EventTarget(),{matches:true});
 let frames=new Map(),count=0,layers=0;
 const layer=()=>({getContext:()=>({scale(){},fillRect(){},clearRect(){},beginPath(){},arc(){},fill(){}}),setAttribute(){},remove(){layers--;}});
 const document=Object.assign(new EventTarget(),{documentElement:{toggleAttribute(){}},createElement:layer,body:{append(){layers++;}}});
 const mocks={document,window:new EventTarget(),innerWidth:390,innerHeight:844,devicePixelRatio:2,
  getComputedStyle:()=>({getPropertyValue:()=> '760ms'}),location:{search:'?motion=ink'},
  matchMedia:()=>preference,requestAnimationFrame:fn=>{frames.set(++count,fn);return count;},cancelAnimationFrame:id=>frames.delete(id)};
 for(const [key,value] of Object.entries(mocks)){
  const original=Object.getOwnPropertyDescriptor(global,key);
  Object.defineProperty(global,key,{value,configurable:true});
  t.after(()=>{if(original)Object.defineProperty(global,key,original);else delete global[key];});
 }
 const journey=createPageJourney({querySelector:()=>null}),calls=[];
 const go=page=>journey.run({page:'home'},{page},animated=>calls.push([page,animated]));
 go('work');
 assert.equal(layers,0);
 preference.matches=false;
 go('work');
 go('life');
 assert.equal(layers,1);
 window.dispatchEvent(new Event('resize'));
 assert.equal(layers,0);
 assert.equal(frames.size,0);
 go('work');
 const tick=time=>{const [id,fn]=frames.entries().next().value;frames.delete(id);fn(performance.now()+time);};
 tick(410);tick(900);
 assert.deepEqual(calls,[['work',false],['life',true],['work',true]]);
 assert.equal(layers,0);
 assert.equal(frames.size,0);
});

test('Day 3 is marked only for a missing observation in a 14-day chart',async()=>{
 const {museChart}=await import('../components/muse.mjs');
 for(const lang of ['en','zh']){
  assert.match(museChart(lang,14,true),lang==='en'?/>Day 3</:/>第 3 天</);
  assert.doesNotMatch(museChart(lang,7,true),/muse-day-marker/);
  assert.doesNotMatch(museChart(lang,14,false),/muse-day-marker/);
 }
});
