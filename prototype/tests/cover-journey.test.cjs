const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const load=name=>import(pathToFileURL(path.join(__dirname,'../components',name)).href);
const window={};
for(const file of ['editorial-content.js','i18n.js'])vm.runInNewContext(read(file),{window});
global.window=window;
const places=window.YingContent.places;
const ids=Object.keys(places).filter(id=>!places[id].locked);
function memory(value){
 return {getItem(){return value},setItem(key,next){value=next}};
}
test('eleven distinct visits unlock the postcard and persist the actual first and last stops',async()=>{
 const {createCollection}=await load('travel-keepsakes.mjs');
 const storage=memory('["newyork","newyork","exploring","missing"]');
 const collection=createCollection(places,storage);
 assert.deepEqual(collection.stops(),['newyork']);
 assert.equal(collection.visit('exploring'),false);
 assert.equal(collection.visit('newyork'),false);
 assert.equal(collection.visit('toString'),false);
 assert.equal(collection.total,11);
 for(const id of ids.slice(0,-1))collection.visit(id);
 assert.equal(collection.complete,false);
 assert.equal(collection.visit(ids.at(-1)),true);
 assert.equal(collection.complete,true);
 assert.equal(collection.visit(ids.at(-1)),false);
 const restored=createCollection(places,storage);
 assert.equal(restored.complete,true);
 assert.equal(restored.stops()[0],'newyork');
 assert.equal(restored.stops().at(-1),'losangeles');
});
test('storage failures leave the collection playable and corrupt data never unlocks a reward',async()=>{
 const {createCollection}=await load('travel-keepsakes.mjs');
 for(const store of [memory('{}'),memory('oops'),{getItem(){throw Error()},setItem(){throw Error()}}]){
  const collection=createCollection(places,store);
  assert.equal(collection.stops().length,0);
  for(const id of ids)collection.visit(id);
  assert.equal(collection.complete,true);
 }
});
test('both boards show one progress tracker and retain the original individually named souvenirs',async()=>{
 const {renderLife,renderTravelCollection}=await load('life.js');
 for(const lang of ['zh','en'])for(const html of [renderLife(lang),renderTravelCollection(lang)]){
  assert.equal((html.match(/data-collection-progress/g)||[]).length,1);
  assert.equal((html.match(/class="magnet(?: magnet-locked)?"/g)||[]).length,12);
  for(const id of [...ids,'exploring'])assert.match(html,new RegExp('assets/magnets/'+id+'\\.svg'));
 }
});
test('the stamp book renders one unique landmark per real stop without collecting it',async()=>{
 const {createCollection,stampBook,cityMark}=await load('travel-keepsakes.mjs');
 const collection=createCollection(places,memory());
 const book=stampBook(collection,'en');
 assert.equal((book.match(/data-visit=/g)||[]).length,11);
 assert.equal(new Set([...book.matchAll(/id="seal-([^"]+)"/g)].map(m=>m[1])).size,11);
 assert.equal(new Set([...book.matchAll(/<path d="([^"]+)" stroke-linejoin=/g)].map(m=>m[1])).size,11);
 assert.equal(cityMark('exploring','en',0),'');
 assert.deepEqual(collection.stops(),[]);
 assert.doesNotMatch(book,/data-open-postcard|data-printed/);
});
test('only a new visit inks a stamp and its number survives revisits and language changes',async()=>{
 const {createCollection,stampBook,visitStamp}=await load('travel-keepsakes.mjs');
 const storage=memory();
 const collection=createCollection(places,storage);
 const visit=id=>visitStamp(id,collection,'en',collection.visit(id));
 assert.match(visit('newyork'),/data-stamped[\s\S]*Nº 01/);
 assert.match(visit('seattle'),/data-stamped[\s\S]*Nº 02/);
 const again=visit('newyork');
 assert.doesNotMatch(again,/data-stamped/);
 assert.match(again,/Nº 01/);
 const restored=createCollection(places,storage);
 const book=stampBook(restored,'zh');
 assert.match(book,/重访纽约，第 1 枚章[\s\S]*重访西雅图，第 2 枚章/);
 assert.equal((book.match(/data-printed/g)||[]).length,2);
 assert.doesNotMatch(book,/data-open-postcard/);
 for(const id of ids)restored.visit(id);
 assert.match(stampBook(restored,'en'),/data-open-postcard/);
 assert.match(stampBook(restored,'zh'),/拆明信片/);
});
test('postcards require completion and show the visitor’s route on both localized backs',async()=>{
 const {createCollection,postcard}=await load('travel-keepsakes.mjs');
 const collection=createCollection(places,memory());
 assert.equal(postcard(collection,'en'),'');
 for(const id of [...ids].reverse())collection.visit(id);
 for(const lang of ['en','zh']){
  const card=postcard(collection,lang);
  assert.match(card,lang==='en'?/Los Angeles[\s\S]*Seattle/:/洛杉矶[\s\S]*西雅图/);
  assert.match(card,/data-turn-card/);
  assert.equal((card.match(/id="detail-title"/g)||[]).length,1);
 }
});
test('illustration routes are reversible, and unrelated or same-page navigation stays native',async()=>{
 const {journeyFor}=await load('page-journey.mjs');
 const {parseRoute}=await load('routes.mjs');
 const {HOME_TILES}=await load('../home.js');
 const home=parseRoute('#home');
 for(const tile of HOME_TILES){
  const route=parseRoute(tile.href);
  assert.equal(journeyFor(home,route).figure,tile.name);
  assert.equal(journeyFor(route,home).figure,tile.name);
 }
 assert.equal(journeyFor(home,parseRoute('#work')).figure,'skills');
 assert.equal(journeyFor(home,parseRoute('#life')).figure,'coffee');
 assert.equal(journeyFor(parseRoute('#life/travel'),parseRoute('#life/travel/collection')).board,true);
 assert.equal(journeyFor(parseRoute('#life/travel/collection'),parseRoute('#life/travel')).board,true);
 assert.equal(journeyFor(parseRoute('#life/travel'),parseRoute('#life/coffee')),null);
 assert.equal(journeyFor(home,parseRoute('#life/music')),null);
 assert.equal(journeyFor(home,parseRoute('#work/projects/sales-tracking')),null);
 assert.equal(journeyFor(null,home),null);
});
