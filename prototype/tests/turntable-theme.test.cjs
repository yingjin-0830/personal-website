const test=require('node:test');
const assert=require('node:assert/strict');
const load=name=>import('../components/'+name);
test('a reveal from any button position reaches all four viewport corners',async()=>{
 const {revealCircle}=await load('theme-motion.mjs');
 for(const [width,height] of [[1440,900],[1024,700],[390,844],[320,568]]){
  for(const [x,y] of [[width-36,32],[0,0],[width/2,height/2],[14,height-23]]){
   const circle=revealCircle({x,y},width,height);
   assert.equal(circle.x,x);assert.equal(circle.y,y);
   for(const a of [0,width])for(const b of [0,height])assert.ok(circle.radius>=Math.hypot(x-a,y-b));
  }
 }
});

test('a header tap intercepted by the theme snapshot finishes once and never crosses controls',async()=>{
 const {createThemeMotion}=await load('theme-motion.mjs');
 const root={dataset:{mode:'light'},style:{setProperty(){},removeProperty(){}}};
 let clicks=0;
 const button={getBoundingClientRect:()=>({top:10,left:10,right:54,bottom:54,width:44,height:44}),isConnected:true,focus(){},click(){clicks++}};
 const listeners={};
 const host={innerWidth:390,innerHeight:844,addEventListener:(key,callback)=>listeners[key]=callback,matchMedia:()=>new EventTarget()};
 const doc={documentElement:root,querySelectorAll:()=>[button],startViewTransition:commit=>{
  commit();return {skipTransition(){},ready:Promise.resolve(),finished:Promise.resolve()};
 }};
 const theme=createThemeMotion(mode=>{root.dataset.mode=mode;},doc,host);
 const tap={clientX:32,clientY:20,isPrimary:true,button:0,detail:1,target:root};
 theme.toggle(button);listeners.pointerdown(tap);listeners.click(tap);listeners.click(tap);
 assert.equal(clicks,1);
 theme.toggle(button);listeners.pointerdown(tap);listeners.click({...tap,clientX:80});
 theme.toggle(button);listeners.pointerdown(tap);listeners.pointercancel();listeners.click(tap);
 theme.toggle(button);listeners.pointerdown(tap);listeners.click({...tap,target:button});
 assert.equal(clicks,1);
});
test('the record follows horizontal gestures, ignores vertical scroll, rejects accidental taps and respects track boundaries',async()=>{
 const {recordStep}=await load('turntable.mjs');
 for(const width of [156,230,360]){
  assert.equal(recordStep(-width*.3,3,width,0,7),1);
  assert.equal(recordStep(width*.3,3,width,6,7),-1);
  assert.equal(recordStep(5,0,width,2,7),0);
  assert.equal(recordStep(-50,85,width,2,7),0);
  assert.equal(recordStep(75,0,width,0,7),0);
  assert.equal(recordStep(-75,0,width,6,7),0);
 }
});
test('the arm tracks only confirmed playback of the selected recording, and does not jump on stale events',async()=>{
 const {createMusicPlaybackState}=await load('life-model.mjs');
 const {TRACKS}=await load('music.mjs');
 const state=createMusicPlaybackState(TRACKS);
 const data=(index,position,duration)=>({data:{playingURI:'spotify:track:'+TRACKS[index].id,isPaused:false,isBuffering:false,position,duration}});
 state.select(TRACKS[1].id);
 assert.equal(state.snapshot().progress,0);
 state.update(data(1,500,1000));
 assert.equal(state.snapshot().progress,.5);
 state.update(data(0,900,1000));
 assert.equal(state.snapshot().progress,.5);
 state.pause();
 assert.equal(state.snapshot().progress,.5);
 state.select(TRACKS[2].id);
 assert.equal(state.snapshot().progress,0);
 state.update(data(2,30000,29713));
 assert.equal(state.snapshot().progress,1);
 assert.equal(state.snapshot().playing,false);
});
test('the turntable keeps the original jacket, seven songs, bilingual controls and the Spotify fallback',async()=>{
 const {renderMusic,TRACKS}=await load('music.mjs');
 for(const lang of ['en','zh']){
  const html=renderMusic(lang,'<i>actor</i>');
  assert.match(html,/record-sleeve.webp/);
  assert.match(html,/vinyl-record.webp/);
  assert.match(html,/data-disc-toggle/);
  assert.match(html,/class="tonearm"/);
  assert.match(html,/open.spotify.com\/playlist/);
  assert.ok(html.includes('data-spotify-track href="https://open.spotify.com/track/'+TRACKS[0].id+'"'));
  assert.doesNotMatch(html,/<details[^>]*class="spotify-playback"/);
  assert.equal((html.match(/data-track="/g)||[]).length,TRACKS.length);
  assert.match(html,lang==='zh'?/左右拖动/:/Drag/);
 }
});
test('a blocked start releases the record for retry and still accepts native Spotify controls',async()=>{
 const {createMusicPlaybackState}=await load('life-model.mjs');
 const {TRACKS}=await load('music.mjs');
 const state=createMusicPlaybackState(TRACKS);
 state.select(TRACKS[1].id);
 assert.equal(state.snapshot().pending,true);
 state.waitForUser();
 assert.equal(state.snapshot().pending,false);
 const update=i=>state.update({data:{playingURI:'spotify:track:'+TRACKS[i].id,isPaused:false,isBuffering:false,position:100,duration:1000}});
 update(0);
 assert.equal(state.snapshot().playing,false);
 update(1);
 assert.equal(state.snapshot().playing,true);
 assert.equal(state.snapshot().progress,.1);
});
