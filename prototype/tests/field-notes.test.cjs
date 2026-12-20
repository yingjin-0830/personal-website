const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const component=name=>import('../components/'+name+'.mjs');
test('all 16 original frames have thumbnail and full WebP exports with no metadata',async()=>{
 const {PHOTO_ITEMS}=await component('life-content');
 assert.equal(new Set(PHOTO_ITEMS.map(p=>p.id)).size,16);
 for(const photo of PHOTO_ITEMS){
  assert.equal(photo.sample,false);
  for(const [file,long] of [[photo.thumb,520],[photo.image,1800]]){
   const data=fs.readFileSync(path.join(__dirname,'..',file));
   assert.equal(data.toString('ascii',8,16),'WEBPVP8 ');
   const width=data.readUInt16LE(26)&16383,height=data.readUInt16LE(28)&16383;
   assert.equal(Math.max(width,height),long);
   if(long===1800)assert.deepEqual([width,height],[photo.width,photo.height]);
   assert.equal(data.readUInt32LE(16)+20+(data.readUInt32LE(16)%2),data.length);
  }
 }
});
test('film controls cycle in both directions across rolls and single frames',async()=>{
 const {stepIndex,renderFilm}=await component('film');
 const {ROLLS,PHOTO_ITEMS}=await component('life-content');
 assert.equal(ROLLS.length,3);
 for(const length of [ROLLS.length,PHOTO_ITEMS.length]){
  assert.equal(stepIndex(0,-1,length),length-1);
  assert.equal(stepIndex(length-1,1,length),0);
  assert.equal(stepIndex(1,-length-1,length),0);
 }
 for(const lang of ['en','zh']){
  const film=renderFilm(lang);
  assert.equal((film.match(/class="contact-frame"/g)||[]).length,6);
  assert.match(film,/class="film-label" aria-live="polite">01 \/ 03/);
  assert.match(film,/class="film-gate"><div class="contact-grid"/);
 }
});
test('albums and location links reference the same photographs',async()=>{
 const {photoViewer,placePhotos,renderFilm}=await component('film');
 for(const lang of ['en','zh']){
  assert.match(renderFilm(lang),/5296-thumb.webp/);
  assert.match(photoViewer('album','0839',lang),/01 \/ 14/);
  assert.match(photoViewer('photography','3805',lang),/16 \/ 16/);
  assert.equal(photoViewer('album','4851',lang),null);
  assert.match(placePhotos('seattle',lang),/0180.webp.*data-turn-left.*0041.webp/);
  for(const kind of ['photography','album']){
   assert.match(photoViewer(kind,'0041',lang),/data-turn-left/);
   assert.doesNotMatch(photoViewer(kind,'0180',lang),/data-turn-left/);
  }
  assert.match(placePhotos('newyork',lang),/4908.webp/);
  assert.equal(placePhotos('exploring',lang),'');
 }
});
test('the wellness walkthrough labels examples, preserves scores, and omits missing days',async()=>{
 const {museProject,musePanel}=await component('muse');
 assert.match(museProject('zh'),/虚构数据/);
 assert.match(museProject('en'),/Fictional data/);
 assert.match(musePanel('zh',{tab:1}),/少睡了 41 分钟/);
 const rested=musePanel('en',{mood:0}),tired=musePanel('en',{mood:2});
 assert.notEqual(rested,tired);
 assert.equal(rested.match(/class="muse-numbers".*?<\/div>/)[0],tired.match(/class="muse-numbers".*?<\/div>/)[0]);
 const gap=musePanel('en',{tab:2,range:14,missing:true});
 assert.match(gap,/13 readings/);
 assert.match(gap,/81, 78, missing, 85/);
 assert.match(gap,/Readiness · 81.8/);
 assert.equal((gap.match(/<path d="M[^"]+M/g)||[]).length,2);
 assert.doesNotMatch(musePanel('en',{tab:2,range:7,missing:true}),/missing|13 readings/);
});
test('cueing an album changes the provider entity without playback',async()=>{
 const {requestSpotifyPlayback}=await component('spotify-api');
 const commands=[];
 const controller={pause(){commands.push('pause')},loadEntity(){commands.push('load')},play(){commands.push('play')}};
 assert.deepEqual(requestSpotifyPlayback(controller,{loadedId:'old',id:'new',cueOnly:true}),{ok:true,loadedId:'new'});
 assert.deepEqual(commands,['pause','load']);
});
test('interrupted and reduced-motion palette changes settle only once',async()=>{
 const {createThemeMotion}=await component('theme-motion');
 const data={mode:'dark'},sessions=[],updates=[];
 const preference={matches:false,addEventListener(){}};
 const host={innerWidth:390,innerHeight:844,matchMedia:()=>preference,addEventListener(){}};
 const doc={documentElement:{dataset:data,style:{setProperty(){},removeProperty(){}}},startViewTransition(commit){
  let done;
  const finished=new Promise(resolve=>{done=resolve});
  sessions.push({commit,done});
  return {finished,ready:Promise.resolve(),skipTransition:done};
 }};
 const theme=createThemeMotion(mode=>{data.mode=mode;updates.push(mode)},doc,host);
 const button={getBoundingClientRect:()=>({top:10,left:320,width:44,height:44})};
 theme.toggle(button);theme.toggle(button);
 sessions[0].commit();sessions[1].commit();sessions[1].done();await Promise.resolve();
 assert.deepEqual(updates,['light','dark']);
 assert.equal(data.themeShift,undefined);
 preference.matches=true;theme.toggle(button);
 assert.equal(sessions.length,2);assert.equal(data.mode,'light');
 preference.matches=false;doc.startViewTransition=undefined;theme.toggle(button);
 assert.equal(data.mode,'dark');
});
