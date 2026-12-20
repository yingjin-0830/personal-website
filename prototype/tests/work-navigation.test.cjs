const test=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const nav=()=>import(pathToFileURL(path.join(__dirname,'../components/work-navigation.mjs')).href);

test('the glass navigation keeps five real links and exactly one current destination',async()=>{
 const {renderWorkNavigation}=await nav();
 for(const lang of ['en','zh'])for(const current of ['','skills','experience','projects','education']){
  const html=renderWorkNavigation(lang,current);
  assert.equal((html.match(/aria-current="page"/g)||[]).length,1);
  assert.equal((html.match(/<a /g)||[]).length,5);
  assert.match(html,new RegExp(`href="#work${current?'/'+current:''}" aria-current="page"`));
  assert.match(html,/class="section-nav-indicator" aria-hidden="true"/);
 }
});
test('both chapter bars provide localized overflow controls without extra links',async()=>{
 const {renderWorkNavigation}=await nav();
 const {renderLifeNavigation}=await import(pathToFileURL(path.join(__dirname,'../components/life-navigation.mjs')).href);
 for(const render of [renderWorkNavigation,renderLifeNavigation]){
  for(const lang of ['en','zh']){
   const html=render(lang);
   assert.equal((html.match(/class="section-step"/g)||[]).length,2);
   assert.match(html,lang==='zh'?/向右浏览章节/:/Show more sections/);
   assert.match(html,lang==='zh'?/向左浏览章节/:/Show earlier sections/);
  }
 }
});

test('indicator geometry remains correct when the track moves or scrolls',async()=>{
 const {indicatorGeometry}=await nav();
 assert.deepEqual(indicatorGeometry({left:120},{left:350,width:97}),{left:230,width:97});
 assert.deepEqual(indicatorGeometry({left:-80},{left:150,width:97}),{left:230,width:97});
 assert.equal(indicatorGeometry({left:0},{left:0,width:0}),null);
});

test('interrupted navigation captures the painted indicator instead of the target link',async()=>{
 const {captureWorkNavigation}=await import(pathToFileURL(path.join(__dirname,'../components/work-navigation.js')).href);
 const current={getBoundingClientRect:()=>({left:400,width:90}),getAttribute:()=> '#work/projects'};
 const indicator={getBoundingClientRect:()=>({left:220,width:82})};
 const track={querySelector:selector=>selector.includes('aria-current')?current:indicator,getBoundingClientRect:()=>({left:110})};
 const root={querySelector:()=>track};
 assert.deepEqual(captureWorkNavigation(root),{left:220,width:82,href:'#work/projects'});
});
