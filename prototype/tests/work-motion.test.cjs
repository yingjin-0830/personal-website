const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const moduleAt=async name=>{const file=path.join(__dirname,'../components',name);return fs.existsSync(file)?import(pathToFileURL(file).href):{};};

function environment(reduced=false){
 const animations=[],listeners=new Set(),preference={matches:reduced,addEventListener:(_,fn)=>listeners.add(fn),removeEventListener:(_,fn)=>listeners.delete(fn),set(value){this.matches=value;listeners.forEach(fn=>fn());}};
 const values={'--duration-fast':'200ms','--ease':'cubic-bezier(.2,.8,.2,1)','--image-reveal-distance':'8px','--image-reveal-opacity':'.5'};
 global.document={documentElement:{}};global.matchMedia=()=>preference;
 global.getComputedStyle=element=>({width:`${element.painted??element.size??0}px`,height:`${element.painted??element.size??0}px`,getPropertyValue:name=>values[name]||''});
 function mark(key,size,dimension='width'){
  return{dataset:{chartMotion:key,chartDimension:dimension},size,isConnected:true,getBoundingClientRect(){return{width:this.size,height:this.size};},animate(frames,options){
   let resolve,reject;const animation={target:this,frames,options,state:'running',finished:new Promise((yes,no)=>{resolve=yes;reject=no;}),finish(){if(this.state!=='running')return;this.state='finished';resolve();},cancel(){if(this.state!=='running')return;this.state='cancelled';reject(new Error('cancelled'));}};animations.push(animation);return animation;
  }};
 }
 const host={marks:[],curves:[],querySelectorAll(selector){return selector==='[data-chart-motion]'?this.marks:selector==='.progress-curve'?this.curves:[];}};
 return{animations,preference,host,mark};
}

test('chart filters start from the currently painted value and finish at the new real geometry',async()=>{
 const {createChartMotion}=await moduleAt('chart-motion.js');assert.equal(typeof createChartMotion,'function');
 const env=environment(),motion=createChartMotion(env.host),old=env.mark('same-row:closed',100);old.painted=60;env.host.marks=[old];
 const snapshot=motion.capture();const latest=env.mark('same-row:closed',200);env.host.marks=[latest];motion.play(snapshot);
 assert.equal(env.animations.length,1);assert.equal(env.animations[0].frames[0].width,'60px');assert.equal(env.animations[0].frames.at(-1).width,'200px');assert.equal(latest.size,200);motion.destroy();
});

test('repeated chart changes cancel earlier effects and retain the latest interrupted size',async()=>{
 const {createChartMotion}=await moduleAt('chart-motion.js');assert.equal(typeof createChartMotion,'function');
 const env=environment(),motion=createChartMotion(env.host);env.host.marks=[env.mark('same',100)];const first=motion.capture();
 const middle=env.mark('same',200);env.host.marks=[middle];motion.play(first);middle.painted=140;const interrupted=motion.capture();
 assert.equal(env.animations[0].state,'cancelled');env.host.marks=[env.mark('same',300)];motion.play(interrupted);await Promise.resolve();
 assert.equal(env.animations[1].frames[0].width,'140px');assert.equal(env.animations[1].state,'running');motion.destroy();assert.equal(env.animations[1].state,'cancelled');
});

test('chart updates measure every target before starting geometry effects',async()=>{
 const {createChartMotion}=await moduleAt('chart-motion.js');
 const env=environment(),motion=createChartMotion(env.host),order=[];
 env.host.marks=['a','b'].map(key=>{const mark=env.mark(key,100),animate=mark.animate;mark.getBoundingClientRect=()=>{order.push('read-'+key);return{width:100,height:100};};mark.animate=function(...args){order.push('animate-'+key);return animate.apply(this,args);};return mark;});
 motion.play(new Map());assert.deepEqual(order,['read-a','read-b','animate-a','animate-b']);motion.destroy();
});

test('reduced motion and disposed charts expose final values without starting new effects',async()=>{
 const {createChartMotion}=await moduleAt('chart-motion.js');assert.equal(typeof createChartMotion,'function');
 const env=environment(true),motion=createChartMotion(env.host);env.host.marks=[env.mark('one',100)];motion.play(new Map());assert.equal(env.animations.length,0);
 env.preference.set(false);motion.play(new Map());assert.equal(env.animations.length,1);env.preference.set(true);assert.equal(env.animations[0].state,'finished');
 motion.destroy();env.preference.set(false);motion.play(new Map());assert.equal(env.animations.length,1);
});

test('selecting a month does not replay an unchanged cumulative curve',async()=>{
 const {createChartMotion}=await moduleAt('chart-motion.js');
 const env=environment(),motion=createChartMotion(env.host),curve=env.mark('curve',100);curve.points='0,0 1,1';curve.getAttribute=()=>curve.points;env.host.curves=[curve];
 const before=motion.capture();motion.play(before);assert.equal(env.animations.length,0);
 curve.points='0,0 1,2';motion.play(before);assert.equal(env.animations.length,1);motion.destroy();
});

test('native Tools disclosure feedback cancels on close and cannot restart after disposal',async()=>{
 const {mountToolsetMotion}=await moduleAt('work-interactions.js');assert.equal(typeof mountToolsetMotion,'function');
 const env=environment(),content=env.mark('tools',100),details=Object.assign(new EventTarget(),{open:false,querySelector:()=>content});
 const dispose=mountToolsetMotion({querySelectorAll:()=>[details]});
 details.open=true;details.dispatchEvent(new Event('toggle'));assert.equal(env.animations.length,1);
 details.open=false;details.dispatchEvent(new Event('toggle'));assert.equal(env.animations[0].state,'cancelled');
 details.open=true;details.dispatchEvent(new Event('toggle'));assert.equal(env.animations.length,2);dispose();assert.equal(env.animations[1].state,'cancelled');
 details.dispatchEvent(new Event('toggle'));assert.equal(env.animations.length,2);
});

test('Tools disclosure remains immediately readable with reduced motion',async()=>{
 const {mountToolsetMotion}=await moduleAt('work-interactions.js');assert.equal(typeof mountToolsetMotion,'function');
 const env=environment(true),content=env.mark('tools',100),details=Object.assign(new EventTarget(),{open:true,querySelector:()=>content});
 const dispose=mountToolsetMotion({querySelectorAll:()=>[details]});details.dispatchEvent(new Event('toggle'));
 assert.equal(details.open,true);assert.equal(env.animations.length,0);dispose();
});
