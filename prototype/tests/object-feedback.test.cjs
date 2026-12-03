const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const moduleAt=async name=>{
 const file=path.join(__dirname,'../components',name);
 return fs.existsSync(file)?import(pathToFileURL(file).href):{};
};

function environment(reduced=false){
 const animations=[],clones=[],listeners=new Set();
 const preference={matches:reduced,addEventListener:(_,fn)=>listeners.add(fn),removeEventListener:(_,fn)=>listeners.delete(fn),set(value){this.matches=value;listeners.forEach(fn=>fn());}};
 const values={'--duration-medium':'350ms','--duration-fast':'200ms','--dialog-motion-duration':'200ms','--dialog-motion-scale':'.97','--dialog-motion-x':'32px','--dialog-motion-y':'24px','--ease':'cubic-bezier(.2,.8,.2,1)','--detail-motion-fade':'.65','--detail-return-scale':'1.025','--image-reveal-distance':'8px','--image-reveal-opacity':'.5'};
 global.matchMedia=()=>preference;
 global.getComputedStyle=element=>({objectFit:element.fit||'contain',getPropertyValue:name=>values[name]||''});
 global.innerWidth=1440;global.innerHeight=900;
 global.document={documentElement:{}};
 function image(rect={left:20,top:30,width:80,height:80}){
  const item={style:{visibility:'',opacity:''},complete:true,naturalWidth:100,naturalHeight:100,isConnected:true,src:'same-art.webp',attributes:{},
   getBoundingClientRect:()=>({...rect,right:rect.left+rect.width,bottom:rect.top+rect.height}),
   setAttribute(name,value){this.attributes[name]=value;},removeAttribute(name){delete this.attributes[name];},
   cloneNode(){const clone=image(rect);clones.push(clone);return clone;},remove(){this.removed=true;},
   animate(frames,options){
    let resolve,reject;const entry={target:this,frames,options,state:'running',currentTime:0,playbackRate:1,reverseCount:0,
     renew(){this.finished=new Promise((yes,no)=>{resolve=yes;reject=no;});},
     reverse(){this.reverseCount++;this.playbackRate=-1;if(this.state==='finished'){this.renew();this.state='running';}},
     finish(){if(this.state!=='running')return;this.currentTime=this.playbackRate<0?0:options.duration;this.state='finished';resolve();},
     cancel(){if(this.state!=='running')return;this.state='cancelled';reject(new Error('cancelled'));}};entry.renew();
    animations.push(entry);return entry;
   }
  };return item;
 }
 const source=image(),hero=image({left:350,top:200,width:280,height:280});
 const trigger={isConnected:true,querySelector:()=>source,getBoundingClientRect:()=>source.getBoundingClientRect()};
 const dialog=Object.assign(image({left:350,top:200,width:760,height:480}),{open:true,append(){},close(){this.open=false;}});
 const finish=()=>animations.filter(item=>item.state==='running').forEach(item=>item.finish());
 return{animations,clones,preference,source,hero,trigger,dialog,image,finish};
}

test('reduced-motion details leave final artwork visible without a travelling image',async()=>{
 const {createDetailMotion}=await moduleAt('detail-motion.js');assert.equal(typeof createDetailMotion,'function');
 const env=environment(true),motion=createDetailMotion(env.dialog);let closed=0;
 await motion.open(env.trigger,env.hero);await motion.close(()=>closed++);
 assert.equal(env.clones.length,0);assert.equal(env.source.style.visibility,'');assert.equal(env.hero.style.opacity,'');assert.equal(closed,1);motion.destroy();
});

test('closing mid-open reverses the same card animation from its current progress',async()=>{
 const {createDetailMotion}=await moduleAt('detail-motion.js');assert.equal(typeof createDetailMotion,'function');
 const env=environment(),motion=createDetailMotion(env.dialog);let closed=0;
 const opened=motion.open(env.trigger,env.hero);
 assert.equal(env.animations.length,1);assert.equal(env.animations[0].target,env.dialog);
 env.animations[0].currentTime=80;
 const closing=motion.close(()=>closed++),duplicate=motion.close(()=>closed++);
 assert.equal(env.animations.length,1);assert.equal(env.animations[0].currentTime,80);assert.equal(env.animations[0].reverseCount,1);
 env.finish();await Promise.all([opened,closing,duplicate]);
 assert.equal(closed,1);assert.equal(env.source.style.visibility,'');assert.equal(env.hero.style.opacity,'');assert.equal(env.clones.length,0);motion.destroy();
});

test('closing before the first painted frame dismisses without rewinding to a full card',async t=>{
 const {createDetailMotion}=await moduleAt('detail-motion.js');
 const env=environment(),motion=createDetailMotion(env.dialog);t.after(()=>motion.destroy());let closed=0;
 const opened=motion.open(env.trigger);env.animations[0].pending=true;
 const closing=motion.close(()=>closed++);
 await Promise.resolve();await Promise.resolve();
 assert.equal(closed,1,'A zero-progress card must dismiss without waiting for a reverse animation');
 assert.equal(env.animations[0].reverseCount,0);
 await Promise.all([opened,closing]);
});

test('closing observes completion after a pending reverse becomes ready',async t=>{
 const {createDetailMotion}=await moduleAt('detail-motion.js');
 const env=environment(),motion=createDetailMotion(env.dialog);t.after(()=>motion.destroy());let closed=0,ready;
 const opened=motion.open(env.trigger);env.finish();await opened;
 const animation=env.animations[0],reverse=animation.reverse.bind(animation);
 animation.ready=new Promise(resolve=>ready=()=>{animation.renew();resolve();});
 animation.reverse=()=>{reverse();animation.finished=new Promise(()=>{});};
 const closing=motion.close(()=>closed++);
 ready();await Promise.resolve();await Promise.resolve();
 env.finish();await new Promise(setImmediate);
 assert.equal(closed,1,'The reverse completion handle must be read after its pending play task');
 await closing;
});

test('a lost native completion cannot keep a transparent modal open beyond its motion duration',async t=>{
 t.mock.timers.enable({apis:['setTimeout']});
 const {createDetailMotion}=await moduleAt('detail-motion.js');
 const env=environment(),motion=createDetailMotion(env.dialog);t.after(()=>motion.destroy());let closed=0;
 const opened=motion.open(env.trigger);env.finish();await opened;
 env.animations[0].ready=new Promise(()=>{});
 const closing=motion.close(()=>closed++);
 t.mock.timers.tick(200);await Promise.resolve();await Promise.resolve();
 assert.equal(closed,1,'Closing must not rely exclusively on a native animation promise');
 await closing;
});

test('reset settles a lost close deadline without dismissing a newer reading session',async t=>{
 t.mock.timers.enable({apis:['setTimeout']});
 const {createDetailMotion}=await moduleAt('detail-motion.js');
 const env=environment(),motion=createDetailMotion(env.dialog);t.after(()=>motion.destroy());let closed=0,settled=false;
 const opened=motion.open(env.trigger);env.finish();await opened;
 env.animations[0].ready=new Promise(()=>{});
 motion.close(()=>closed++).then(()=>settled=true);motion.reset();
 const next=motion.open(env.trigger);env.finish();await next;
 await new Promise(setImmediate);
 assert.equal(settled,true,'Reset must release the old wait before its deadline');
 t.mock.timers.tick(200);await new Promise(setImmediate);
 assert.equal(closed,0);
});

test('reduced motion settles a lost native close without waiting for its deadline',async t=>{
 t.mock.timers.enable({apis:['setTimeout']});
 const {createDetailMotion}=await moduleAt('detail-motion.js');
 const env=environment(),motion=createDetailMotion(env.dialog);t.after(()=>motion.destroy());let closed=0;
 const opened=motion.open(env.trigger);env.finish();await opened;
 env.animations[0].ready=new Promise(()=>{});
 const closing=motion.close(()=>closed++);env.preference.set(true);
 await new Promise(setImmediate);
 assert.equal(closed,1,'A changed motion preference must settle the current close immediately');
 t.mock.timers.tick(200);await closing;assert.equal(closed,1);
});

test('route reset cancels an old close without closing a newly reused dialog',async()=>{
 const {createDetailMotion}=await moduleAt('detail-motion.js');assert.equal(typeof createDetailMotion,'function');
 const env=environment(),motion=createDetailMotion(env.dialog);let closed=0;
 const opened=motion.open(env.trigger,env.hero);env.finish();await opened;
 const closing=motion.close(()=>closed++);motion.reset();
 const nextSource=env.image(),nextHero=env.image({left:400,top:200,width:200,height:200});
 const next=motion.open({isConnected:true,querySelector:()=>nextSource,getBoundingClientRect:()=>nextSource.getBoundingClientRect()},nextHero);env.finish();await Promise.all([closing,next]);
 assert.equal(closed,0);assert.equal(env.source.style.visibility,'');assert.equal(env.hero.style.opacity,'');assert.equal(nextSource.style.visibility,'');
 motion.reset();assert.equal(nextSource.style.visibility,'');motion.destroy();
});

test('a detached source closes immediately and a changed motion preference settles active movement',async()=>{
 const {createDetailMotion}=await moduleAt('detail-motion.js');assert.equal(typeof createDetailMotion,'function');
 const env=environment(),motion=createDetailMotion(env.dialog);let closed=0;
 const opening=motion.open(env.trigger,env.hero);env.preference.set(true);await opening;
 assert.ok(env.clones.every(item=>item.removed));assert.equal(env.hero.style.opacity,'');
 env.trigger.isConnected=false;await motion.close(()=>closed++);
 assert.equal(closed,1);assert.equal(env.source.style.visibility,'');motion.destroy();
});

test('chapter navigation dismisses the detail and restores its source before the next anchor',async()=>{
 const {createDetailMotion}=await moduleAt('detail-motion.js');
 const env=environment(),motion=createDetailMotion(env.dialog),opening=motion.open(env.trigger,env.hero);
 assert.equal(typeof motion.navigate,'function');assert.equal(motion.navigate(),true);await opening;
 assert.equal(env.dialog.open,false);assert.equal(env.source.style.visibility,'');assert.equal(env.hero.style.opacity,'');assert.ok(env.clones.every(item=>item.removed));motion.destroy();
});

test('a stale native close event cannot reset the newly opened detail',async()=>{
 const {createDetailMotion}=await moduleAt('detail-motion.js');
 const env=environment(),motion=createDetailMotion(env.dialog),opening=motion.open(env.trigger,env.hero);env.finish();await opening;
 assert.equal(typeof motion.closed,'function');assert.equal(motion.closed(),false);
 assert.equal(env.animations.length,1);assert.equal(env.animations[0].state,'finished');
 env.dialog.open=false;assert.equal(motion.closed(),true);assert.equal(env.source.style.visibility,'');motion.destroy();
});

test('detail opening leaves rectangular thumbnails and the actual full photo untouched',async()=>{
 const {createDetailMotion}=await moduleAt('detail-motion.js');
 const env=environment();env.source.naturalWidth=400;env.source.naturalHeight=300;env.source.fit='cover';
 env.hero.src='full-original-photo.webp';
 const motion=createDetailMotion(env.dialog),opening=motion.open(env.trigger,env.hero);
 assert.equal(env.clones.length,0);assert.equal(env.source.style.visibility,'');assert.equal(env.hero.style.opacity,'');assert.equal(env.hero.src,'full-original-photo.webp');
 env.finish();await opening;motion.destroy();
});

test('a text-only Experience trigger receives the same restrained card motion',async()=>{
 const {createDetailMotion}=await moduleAt('detail-motion.js');
 const env=environment(),motion=createDetailMotion(env.dialog);
 const opening=motion.open({isConnected:true,querySelector:()=>null,getBoundingClientRect:()=>({left:100,top:500,width:100,height:44})});
 assert.equal(env.animations.length,1);assert.equal(env.animations[0].target,env.dialog);
 env.finish();await opening;motion.destroy();
});

test('out-of-order menu image decodes animate only the latest selection',async()=>{
 const {createImageReveal}=await moduleAt('image-reveal.js');assert.equal(typeof createImageReveal,'function');
 const env=environment(),image=env.image(),pending=[];image.decode=()=>new Promise(resolve=>pending.push(resolve));
 const reveal=createImageReveal(image);image.src='first.webp';const first=reveal.reveal();image.src='latest.webp';const latest=reveal.reveal();
 pending[1]();await latest;assert.equal(env.animations.length,1);pending[0]();await first;
 assert.equal(env.animations.length,1);assert.equal(image.src,'latest.webp');reveal.destroy();
});

test('disposing a menu before image decoding finishes cannot start a later animation',async()=>{
 const {createImageReveal}=await moduleAt('image-reveal.js');assert.equal(typeof createImageReveal,'function');
 const env=environment(),image=env.image();let ready;image.decode=()=>new Promise(resolve=>ready=resolve);
 const reveal=createImageReveal(image),pending=reveal.reveal();reveal.destroy();ready();await pending;
 assert.equal(env.animations.length,0);assert.equal(image.style.opacity,'');
});

test('failed decoding and reduced motion expose menu content without hiding it',async()=>{
 const {createImageReveal}=await moduleAt('image-reveal.js');assert.equal(typeof createImageReveal,'function');
 const env=environment(),image=env.image();image.decode=()=>Promise.reject(new Error('unavailable'));
 const reveal=createImageReveal(image);await reveal.reveal();assert.equal(env.animations.length,0);assert.equal(image.style.opacity,'');
 env.preference.set(true);image.decode=()=>Promise.resolve();await reveal.reveal();assert.equal(env.animations.length,0);reveal.destroy();
});
