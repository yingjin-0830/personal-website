const test=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const nav=()=>import(pathToFileURL(path.join(__dirname,'../components/life-navigation.mjs')).href);

test('Life has six real chapter links and one current location in either language',async()=>{
 const {renderLifeNavigation}=await nav();
 const chapters=['coffee','photography','travel','cooking','music','wellness'];
 for(const lang of ['en','zh'])for(const chapter of chapters){
  const html=renderLifeNavigation(lang,chapter);
  assert.equal((html.match(/<a /g)||[]).length,6);
  assert.equal((html.match(/aria-current="location"/g)||[]).length,1);
  assert.match(html,new RegExp(`href="#life/${chapter}" aria-current="location"`));
  assert.match(html,/class="section-nav-indicator" aria-hidden="true"/);
 }
 assert.match(renderLifeNavigation('en','unknown'),/href="#life\/coffee" aria-current="location"/);
});
test('chapter tracking follows reading position through long chapters and the page end',async()=>{
 const {activeLifeChapter}=await nav();
 const sections=[{id:'coffee',top:-1200},{id:'photography',top:-400},{id:'travel',top:300},{id:'cooking',top:1200},{id:'music',top:2100},{id:'wellness',top:4000}];
 assert.equal(activeLifeChapter(sections,220),'photography');
 assert.equal(activeLifeChapter(sections,300),'travel');
 assert.equal(activeLifeChapter([{id:'coffee',top:500}],100),'coffee');
 assert.equal(activeLifeChapter(sections.map(s=>({...s,top:s.top-4400})),180),'wellness');
 assert.equal(activeLifeChapter([],100),null);
});

test('the final chapter becomes current at maximum scroll in a tall window',async()=>{
 const {activeLifeChapter}=await nav();
 const sections=[{id:'music',top:-400},{id:'wellness',top:380}];
 assert.equal(activeLifeChapter(sections,290,{atEnd:false}),'music');
 assert.equal(activeLifeChapter(sections,290,{atEnd:true}),'wellness');
});
test('fresh collections start at the top while Back keeps their saved reading position',async()=>{
 const {createReadingMemory}=await import(pathToFileURL(path.join(__dirname,'../components/reading-state.mjs')).href);
 const memory=createReadingMemory();
 const route={entry:'new',route:'life/collection',anchor:'travel',collection:true};
 assert.deepEqual(memory.restore(route),{top:0});
 memory.save('known','life/collection',640);
 assert.deepEqual(memory.restore({...route,entry:'known'}),{top:640});
});

test('the standalone Travel collection owns one meaningful h1 and retains the chapter navigation',async()=>{
 const fs=require('node:fs'),vm=require('node:vm');const window={};
 for(const file of ['editorial-content.js','i18n.js'])vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),{window});
 global.window=window;
 const {renderTravelCollection}=await import(pathToFileURL(path.join(__dirname,'../components/life.js')).href);
 for(const lang of ['en','zh']){
  const html=renderTravelCollection(lang);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert.match(html,lang==='zh'?/<h1[^>]*>把走过的地方留下/:/<h1[^>]*>Places, kept/);
  assert.match(html,/href="#life\/travel" aria-current="location"/);
  assert.equal((html.match(/class="magnet(?: magnet-locked)?"/g)||[]).length,12);
 }
});
