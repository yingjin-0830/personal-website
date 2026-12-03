const test=require('node:test');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const fs=require('node:fs');
const vm=require('node:vm');
const window={};
for(const file of ['editorial-content.js','i18n.js']) vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),{window});
global.window=window;
const life=import(pathToFileURL(path.join(__dirname,'../components/life.js')).href);

test('each compact Life chapter keeps its full bilingual story in a native disclosure',async()=>{
 const {renderLife}=await life;
 const {LIFE_CHAPTERS,local}=await import(pathToFileURL(path.join(__dirname,'../components/life-content.mjs')).href);
 const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 for(const language of ['en','zh']){
  const html=renderLife(language);
  for(const chapter of LIFE_CHAPTERS){
   const section=html.match(new RegExp(`<section[^>]*id="${chapter.id}"[^>]*>([\\s\\S]*?)</section>`))?.[1];
   assert.ok(section,chapter.id);
   const story=section.match(/<details class="life-story">([\s\S]*?)<\/details>/)?.[1];
   assert.ok(story,`${chapter.id} needs a keyboard/touch-operable story disclosure`);
   assert.match(story,/<summary>/);
   assert.ok(story.includes(escape(local(chapter.text,language))),`${chapter.id} lost its original story`);
   assert.ok(section.includes(escape(local(chapter.lead,language))));
  }
 }
});

test('each receipt resolves its own detail and an unknown object cannot open unrelated content',async()=>{
 const {renderLifeDetail}=await life;
 const latte=renderLifeDetail('coffee','tiramisu-latte','en');
 const pour=renderLifeDetail('coffee','coconut-latte','en');
 assert.ok(latte.includes('Tiramisu Latte'));
 const {PERSONAL_PHOTOS}=await import(pathToFileURL(path.join(__dirname,'../assets/personal-photos/foods-drinks/catalog.mjs')).href);
 assert.doesNotMatch(JSON.stringify(PERSONAL_PHOTOS.P04),/Coconut Water Americano|椰青美式/);
 assert.ok(latte.includes('My photo · AI-assisted edit'));
 assert.ok(pour.includes('Rich Coconut Latte'));
 assert.ok(!pour.includes('<h2 id="detail-title">Tiramisu Latte'));
 assert.equal(renderLifeDetail('coffee','missing','en'),null);
 assert.equal(renderLifeDetail('unknown','tiramisu-latte','en'),null);
});

test('the menu detail matches the selected beef noodles in both languages',async()=>{
 const {renderLifeDetail}=await life;
 assert.ok(renderLifeDetail('cooking','beef-noodles','en').includes('Braised Beef Shank Noodles'));
 assert.ok(renderLifeDetail('cooking','beef-noodles','zh').includes('卤牛腱子面'));
 assert.ok(renderLifeDetail('cooking','beef-noodles','zh').includes('我的作品照 · AI 辅助轻修'));
 assert.ok(!renderLifeDetail('cooking','strawberry-sandwich','zh').includes('AI 辅助轻修'));
});

test('notebook chapters contain the confirmed interests without presenting a current qualification',async()=>{
 const {renderLifeDetail}=await life;
 assert.ok(renderLifeDetail('wellness','health-data','en').includes('health data'));
 assert.ok(renderLifeDetail('wellness','future','en').includes('considering'));
 assert.ok(renderLifeDetail('wellness','future','zh').includes('考虑'));
});

const model=import(pathToFileURL(path.join(__dirname,'../components/life-model.mjs')).href);
test('playlist embedding strips tracking and rejects unrelated hosts and non-playlist content',async()=>{
 const {playlistEmbedUrl}=await model;
 assert.equal(playlistEmbedUrl('https://open.spotify.com/playlist/2CTFMXgaDFbYEtfuEjBd1k?si=tracking'),'https://open.spotify.com/embed/playlist/2CTFMXgaDFbYEtfuEjBd1k?theme=0');
 for(const input of ['javascript:alert(1)','https://example.com/playlist/2CTFMXgaDFbYEtfuEjBd1k','https://open.spotify.com.evil.test/playlist/2CTFMXgaDFbYEtfuEjBd1k','https://open.spotify.com/track/2CTFMXgaDFbYEtfuEjBd1k',null,'']) assert.equal(playlistEmbedUrl(input),null);
});
test('carousel controls clamp overdrag, disable at boundaries and handle a collection that fits',async()=>{
 const {carouselState}=await model;
 const metrics={itemWidth:200,gap:20,viewportWidth:440,itemCount:6};
 assert.deepEqual(carouselState({...metrics,scrollLeft:-90}),{index:0,count:6,previous:false,next:true,maxScroll:860});
 assert.deepEqual(carouselState({...metrics,scrollLeft:9999}),{index:4,count:6,previous:true,next:false,maxScroll:860});
 assert.deepEqual(carouselState({...metrics,itemCount:2}),{index:0,count:2,previous:false,next:false,maxScroll:0});
 assert.deepEqual(carouselState({itemCount:0}),{index:0,count:0,previous:false,next:false,maxScroll:0});
});
test('the record never claims playback from readiness, buffering or malformed player data',async()=>{
 const {isSpotifyPlaying}=await model;
 assert.equal(isSpotifyPlaying({data:{isPaused:false,isBuffering:false,position:1200}}),true);
 for(const event of [null,{}, {data:{}},{data:{isPaused:true,position:12}},{data:{isPaused:false,isBuffering:true,position:12}},{data:{isPaused:false,position:NaN}}]) assert.equal(isSpotifyPlaying(event),false);
});

test('prototype property names cannot become detail kinds',async()=>{
 const {renderLifeDetail}=await life;
 for(const kind of ['__proto__','constructor','toString']) assert.equal(renderLifeDetail(kind,'tiramisu-latte','en'),null);
});

test('carousel uses the actual native scroll boundary even when the painted ticket width differs',async()=>{
 const {carouselState}=await model;
 assert.deepEqual(carouselState({itemWidth:200,gap:20,viewportWidth:440,itemCount:6,scrollWidth:1293,scrollLeft:853}),{index:4,count:6,previous:true,next:false,maxScroll:853});
});

test('a released or cancelled mouse cannot restart receipt scrolling just by hovering',async()=>{
 const {createReceiptDrag}=await model;const drag=createReceiptDrag();
 drag.start({pointerType:'mouse',button:0,pointerId:1,clientX:100},40);
 drag.end();
 assert.equal(drag.move({pointerId:1,clientX:60,buttons:0}),null);
 drag.start({pointerType:'mouse',button:0,pointerId:2,clientX:100},40);
 assert.equal(drag.move({pointerId:2,clientX:60,buttons:0}).dragging,false);
 assert.equal(drag.move({pointerId:2,clientX:20,buttons:0}),null);
});
test('a completed mouse drag suppresses its synthetic click but not later touch or keyboard activation',async()=>{
 const {createReceiptDrag}=await model;const drag=createReceiptDrag();
 drag.start({pointerType:'mouse',button:0,pointerId:1,clientX:100},40);
 assert.equal(drag.move({pointerId:1,clientX:70,buttons:1}).scrollLeft,70);
 drag.end();assert.equal(drag.suppressClick(1),true);assert.equal(drag.suppressClick(0),false);
 drag.start({pointerType:'touch',button:0,pointerId:2,clientX:80},70);
 assert.equal(drag.suppressClick(1),false);
 assert.equal(drag.move({pointerId:2,clientX:20,buttons:1}),null);
});
