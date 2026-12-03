const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const moduleAt=name=>import(pathToFileURL(path.join(__dirname,'..',name)).href);
const routes=moduleAt('components/routes.mjs');

test('Projects result preview is static, readable without loading and links to the interactive case',async()=>{
 const {samplePreview}=await moduleAt('components/work-case.mjs');
 for(const lang of ['en','zh']){
  const html=samplePreview(lang);
  assert.doesNotMatch(html,/<button|<select|data-dashboard|aria-busy/);
  assert.match(html,/href="#work\/projects\/sales-tracking"/);
  assert.match(html,/633/);assert.match(html,/983/);assert.match(html,/678\.4M/);
  assert.match(html,/The Alder/);assert.match(html,/Sycamore Yards/);
  assert.match(html,lang==='zh'?/演示数据/:/Illustrative data/);
 }
});

test('the sales-tracking case has its own route and malformed case paths stay on the Work overview',async()=>{
 const {parseRoute,routeKey}=await routes;
 const expected={page:'work',anchor:'',collection:false,project:'sales-tracking'};
 assert.deepEqual(parseRoute('#work/projects/sales-tracking'),expected);
 assert.deepEqual(parseRoute('#professional/projects/sales-tracking'),expected);
 assert.notEqual(routeKey(expected),routeKey(parseRoute('#work/projects')));
 for(const hash of ['#work/projects/unknown','#work/projects/sales-tracking/extra','#work/projects/sales-tracking?x=1']){
  assert.equal(parseRoute(hash).project,undefined);
  assert.equal(parseRoute(hash).page,'work');
 }
});

test('the case explains real scope separately from illustrative screenshots and loads no remote frame on entry',async()=>{
 const {renderWorkCase}=await moduleAt('components/work-case.mjs');
 for(const lang of ['en','zh']){
  const html=renderWorkCase(lang);
  assert.match(html,/assets\/work-sample\/portfolio-complete-v2.webp/);
  assert.match(html,/assets\/work-sample\/project-complete-v2.webp/);
  assert.match(html,/data-dashboard/);
  assert.match(html,/aria-current="page"/);
  assert.match(html,/href="#work\/projects"/);
  assert.match(html,/Claude/);assert.match(html,/Gemini/);
  assert.match(html,lang==='zh'?/演示数据/:/Illustrative data/);
  assert.doesNotMatch(html,/<iframe/);
  assert.doesNotMatch(html,/\$678\.4M/);
 }
});

function contentWindow(){
 const window={};
 for(const name of ['editorial-content.js','i18n.js'])vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..',name),'utf8'),{window});
 return window;
}
test('Work has a quiet overview and focused views preserving case, academic, career and education destinations',async()=>{
 global.window=contentWindow();
 const {renderWork}=await moduleAt('components/work.js');
 for(const lang of ['en','zh']){
  const overview=renderWork(lang);
  assert.doesNotMatch(overview,/data-case-preview|data-workspace|class="work-role/);
  for(const id of ['skills','experience','projects','education'])assert.match(overview,new RegExp(`href="#work/${id}"`));
  const views=Object.fromEntries(['skills','experience','projects','education'].map(id=>[id,renderWork(lang,'',id)]));
  const html=Object.values(views).join('');
  for(const [id,view] of Object.entries(views)){
   assert.match(view,new RegExp(`id="${id}"`));
   assert.match(view,new RegExp(`href="#work/${id}"[^>]*aria-current="page"`));
   for(const other of Object.keys(views).filter(v=>v!==id))assert.ok(!view.includes(`id="${other}"`),`${id} leaks ${other} content`);
  }
  assert.ok((html.match(/href="#work\/projects\/sales-tracking"/g)||[]).length>=2);
  for(const word of ['Claude','Gemini','UIBE'])assert.ok(html.includes(word),word);
  for(const id of ['sunlight','real-estate','sales-marketing','data-analytics','kuaishou','deloitte','accenture','duke','uibe'])assert.ok(html.includes(`id="${id}"`),`Legacy/deep-link destination ${id} must exist`);
  for(const key of ['household','vision','horses','walmart'])assert.match(html,new RegExp(`data-experience="${key}"`));
  assert.match(html.replace(/<[^>]*>/g,''),lang==='zh'?/预计提升 15%/:/estimated 15%/);
  assert.match(html,lang==='zh'?/用 AI/:/Applied AI/);
  assert.doesNotMatch(html,/↗|←|→/);
 }
});

test('the approved Work overview presents the original matched scene and four unnumbered destinations',async()=>{
 global.window=contentWindow();const {renderWork}=await moduleAt('components/work.js');
 for(const lang of ['en','zh']){
  const html=renderWork(lang);
  const pair=[...html.matchAll(/<img[^>]+src="([^"]*data-analytics_(?:full|cut)\.webp)"[^>]*>/g)];
  assert.equal(pair.length,2,'Both original registered scene layers must be in the native overview');
  for(const image of pair){assert.match(image[0],/width="1024"/);assert.match(image[0],/height="1536"/);}
  for(const section of ['skills','experience','projects','education'])assert.match(html,new RegExp(`href="#work/${section}"`));
  assert.match(html,/data-resume/);assert.doesNotMatch(html,/<span class="kicker">0[1-4]<\/span>|qa\//);
 }
});

test('demo loading is user initiated, duplicate activation is ignored, and a retry rejects old callbacks',async()=>{
 const {createDemoState}=await moduleAt('components/work-case.mjs');
 const state=createDemoState();assert.equal(state.snapshot().phase,'idle');
 const first=state.begin();assert.equal(state.snapshot().phase,'loading');
 assert.equal(state.begin(),null);
 assert.equal(state.complete(first,false),true);assert.equal(state.snapshot().phase,'error');
 const retry=state.begin();assert.notEqual(first,retry);
 assert.equal(state.complete(first,true),false);assert.equal(state.snapshot().phase,'loading');
 assert.equal(state.complete(retry,true),true);assert.equal(state.snapshot().phase,'loaded');
 const reload=state.begin();assert.ok(Number.isInteger(reload),'A frame load must leave reload available, including a browser error document');
 assert.notEqual(reload,retry);assert.equal(state.complete(retry,true),false);
 state.dispose();assert.equal(state.complete(reload,true),false);assert.equal(state.begin(),null);
});

test('education displays the user-confirmed attendance ranges and actual school logos in both languages',async()=>{
 global.window=contentWindow();const {renderWork}=await moduleAt('components/work.js');
 const en=renderWork('en','','education'),zh=renderWork('zh','','education');
 for(const html of [en,zh]){
  assert.match(html,/<time datetime="2023-07">/);assert.match(html,/<time datetime="2024-05">/);
  assert.match(html,/<time datetime="2019-09">/);assert.match(html,/<time datetime="2023-06">/);
  assert.match(html,/src="assets\/logos\/duke[^\"]*"/);assert.match(html,/src="assets\/logos\/uibe[^\"]*"/);
 }
 assert.match(en,/Jul 2023/);assert.match(en,/Sep 2019/);
 assert.match(zh,/2023年7月/);assert.match(zh,/2019年9月/);
});

test('the career timeline exposes chronological company headings and current context in both languages',async()=>{
 global.window=contentWindow();const {renderWork}=await moduleAt('components/work.js');
 for(const lang of ['en','zh']){
  const html=renderWork(lang,'','experience');
  assert.match(html,/<ol class="work-timeline"/);
  const companies=[...html.matchAll(/<h2 class="role-company"[^>]*>(.*?)<\/h2>/g)].map(m=>m[1]);
  assert.equal(companies.length,4);
  assert.equal(companies[0],'Sunlight Development');
  assert.ok(html.indexOf('id="real-estate"')<html.indexOf('id="kuaishou"'));
  assert.ok(html.indexOf('id="kuaishou"')<html.indexOf('id="deloitte"'));
  assert.ok(html.indexOf('id="deloitte"')<html.indexOf('id="accenture"'));
  assert.equal((html.match(/class="role-current"/g)||[]).length,1);
  assert.match(html,lang==='zh'?/class="role-current">当前/:/class="role-current">Current/);
  const readable=html.replace(/<[^>]*>/g,'');
  assert.match(readable,/10\+/);assert.match(readable,/6/);assert.match(readable,/1,000/);
  assert.match(readable,lang==='zh'?/预计提升 15%/:/estimated 15%/);
  assert.match(html,/data-experience="sunlight"/);
 }
});

test('capability groups retain readable bilingual headings, keywords and evidence destinations',async()=>{
 global.window=contentWindow();const {renderWork}=await moduleAt('components/work.js');
 for(const lang of ['en','zh']){
  const html=renderWork(lang,'','skills');
  assert.equal((html.match(/<h2 class="capability-title"/g)||[]).length,3);
  assert.doesNotMatch(html,/capability-number/);
  assert.match(html,/href="#work\/projects\/sales-tracking"/);
  assert.match(html,/href="#work\/projects"/);assert.match(html,/href="#work\/experience"/);
  for(const word of ['Claude','Gemini','SQL','Python','Tableau'])assert.ok(html.includes(word));
  assert.match(html,/<details class="work-toolset"/);
 }
});

test('legacy Work links resolve to the section that owns their destination',async()=>{
 const {parseRoute,routeKey}=await routes;
 for(const [anchor,section] of [['sunlight','experience'],['real-estate','experience'],['sales-marketing','experience'],['data-analytics','skills'],['kuaishou','experience']]){
  const route=parseRoute('#professional/'+anchor);
  assert.equal(route.section,section);assert.equal(route.anchor,anchor);
  assert.equal(routeKey(route),'work/'+section);
 }
});

test('the preview names every category represented in its project bars',async()=>{
 const {renderWorkPreview}=await moduleAt('components/work-preview.mjs');
 assert.match(renderWorkPreview('en'),/aria-label="The Alder: 65 signed, 5 in progress, 52 available; 122 total units"/);
 assert.match(renderWorkPreview('zh'),/aria-label="The Alder: 已签约 65，进行中 5，可售 52；共 122 套"/);
});

test('sample context precedes the illustrative totals and personal contribution is in the case introduction',async()=>{
 const {renderWorkPreview}=await moduleAt('components/work-preview.mjs');
 const {renderWorkCase}=await moduleAt('components/work-case.mjs');
 for(const lang of ['en','zh']){
  const preview=renderWorkPreview(lang);
  assert.match(preview.split('<dl')[0],lang==='zh'?/演示数据/:/DEMO/);
  const intro=renderWorkCase(lang).split('</header>')[0];
  assert.match(intro,lang==='zh'?/我重建了/:/I rebuilt/);
  assert.match(intro,/6/);assert.match(intro,/1,000/);
  assert.match(intro,lang==='zh'?/演示数据/:/Illustrative data/);
  assert.match(intro,/Claude/);assert.match(intro,/Gemini/);
 }
});
