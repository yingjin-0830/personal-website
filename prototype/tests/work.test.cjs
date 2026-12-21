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

test('the credential is separate from degrees, dated from the certificate and verifiable in both languages',async()=>{
 global.window=contentWindow();
 const {renderWork}=await moduleAt('components/work.js');
 for(const lang of ['en','zh']){
  const view=renderWork(lang,'','education');
  assert.ok(view.indexOf('id="google-ai"')>view.indexOf('id="uibe"'));
  assert.match(view,/Google AI Professional Certificate/);
  assert.match(view,/datetime="2026-05-10"/);
  assert.ok(view.includes('https://coursera.org/verify/professional-cert/YYZTL5URW1IU'));
  assert.match(view,lang==='en'?/7 courses/:/7 门课程/);
  assert.doesNotMatch(view,/<p class="school-description">University of International Business and Economics<\/p>/);
  assert.ok(fs.existsSync(path.join(__dirname,'../assets/docs/google-ai-certificate.png')));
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

test('the overview features real scope and direct demo and resume actions before the chapter links',async()=>{
 global.window=contentWindow();
 const {renderWork}=await moduleAt('components/work.js');
 for(const lang of ['en','zh']){
  const html=renderWork(lang).split('</nav>').at(-1);
  assert.match(html,lang==='zh'?/纽约.*市场分析师/:/marketing analyst in New York/i);
  assert.match(html,/Sunlight Development/);
  assert.match(html,/6[\s\S]+1,000/);
  assert.match(html,lang==='zh'?/查看销售看板/:/Explore the dashboard/);
  assert.match(html,/href="#work\/projects\/sales-tracking"[\s\S]+data-resume[\s\S]+class="work-entry-grid"/);
  assert.doesNotMatch(html,/983|678\.4M|data-dashboard|<iframe/);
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
  assert.match(intro,lang==='zh'?/我统一了 6 个楼盘/:/I standardized sales tracking for six developments/);
  assert.match(intro,/1,000/);
  assert.match(intro,lang==='zh'?/合同发出后单独列示，签署后才计入已签约/:/I kept sent contracts separate from signed deals/);
  assert.match(intro,lang==='zh'?/Google Sheets 公式负责汇总/:/Google Sheets formulas roll up unit counts and sales values/);
  assert.match(intro,lang==='zh'?/演示数据/:/Illustrative data/);
  assert.match(intro,/Claude/);assert.match(intro,/Gemini/);
 }
});

test('Projects follows the sales case with the shared Muse prototype before the academic studies', async()=>{
 global.window=contentWindow();
 const {renderWork}=await moduleAt('components/work.js');
 const {renderWorkCase}=await moduleAt('components/work-case.mjs');
 const {renderLifeDetail}=await moduleAt('components/life.js');
 for(const lang of ['en','zh']){
  const title=lang==='zh'?'销售追踪看板':'Sales tracking dashboard';
  const projects=renderWork(lang,'','projects');
  for(const page of [renderWork(lang),projects,renderWorkCase(lang)])assert.ok(page.includes(title));
  const muse=projects.indexOf('data-life-object="wellness:muse"');
  assert.ok(projects.indexOf(title)<muse && muse<projects.indexOf('data-project="vision"'));
  assert.match(projects,lang==='zh'?/个人原型 · 演示数据/:/Personal prototype · Sample data/);
  assert.match(projects,lang==='zh'?/如果缺了一天记录呢/:/What happens when a day is missing/);
  assert.match(projects,/class="muse-chart"[^>]+(missing|缺失)/);
  assert.match(renderWork(lang,'','education'),/Duke Fuqua · MQM/);
  const work=renderLifeDetail('wellness','muse',lang,'work');
  const life=renderLifeDetail('wellness','muse',lang);
  assert.match(work,/data-muse-tab="2" aria-pressed="true"/);
  assert.match(work,/data-range="14" aria-pressed="true"/);
  assert.match(work,/data-gap/);
  assert.match(life,/data-muse-tab="0" aria-pressed="true"/);
  assert.match(life,lang==='zh'?/戴了半年/:/Six months into wearing/);
 }
});

test('The Alder example agrees with the dashboard sample records',async()=>{
 const {summarizeUnits}=await moduleAt('components/work-dashboard-model.mjs');
 const {renderWorkCase}=await moduleAt('components/work-case.mjs');
 const data=JSON.parse(fs.readFileSync(path.join(__dirname,'../assets/work-sample/sample-data.json'),'utf8'));
 const summary=summarizeUnits(data,{project:'the_alder'});
 const counts=Object.fromEntries(summary.groups[0].slices.map(s=>[s.key,s.units]));
 const expected=[counts.closed,counts.confirmed,counts.executed,summary.signedUnits,counts.out];
 for(const lang of ['en','zh']){
  const paragraph=renderWorkCase(lang).split('The Alder ').at(-1).split('</p>')[0];
  assert.deepEqual(paragraph.match(/\d+/g).map(Number),expected);
 }
});

test('Hillstrom shows two-week revenue by arm and links to the report and repository in both languages',async()=>{
 global.window=contentWindow();
 const {renderWork}=await moduleAt('components/work.js');
 for(const lang of ['en','zh']){
  const html=renderWork(lang,'','projects');
  const card=html.match(/<article[^>]*id="hillstrom"[^>]*>[\s\S]*?<\/article>/)?.[0];
  assert.ok(card);
  assert.ok(card.includes(lang==='zh'?'两周人均收入':'Revenue per customer over two weeks'));
  for(const value of ['$0.65','$1.42','$1.08',lang==='zh'?'0.77 美元':'$0.77','64,000'])assert.ok(card.includes(value),value);
  assert.match(card,/href="https:\/\/github.com\/yingjin-0830\/Hillstrom-AB-Test-Uplift"/);
  const report='assets/docs/Hillstrom-Results.pdf';
  assert.ok(card.includes('href="'+report+'"'));
  assert.equal(fs.readFileSync(path.join(__dirname,'..',report)).subarray(0,5).toString(),'%PDF-');
 }
});

test('experimentation skills link to the Hillstrom card on the Projects page',async()=>{
 global.window=contentWindow();
 const {renderWork}=await moduleAt('components/work.js');
 const {parseRoute,routeKey}=await routes;
 const route=parseRoute('#work/projects/hillstrom');
 assert.equal(routeKey(route),'work/projects');
 assert.equal(route.anchor,'hillstrom');
 for(const lang of ['en','zh']){
  const html=renderWork(lang,'','skills');
  const card=html.match(/<article[^>]*data-capability="data"[^>]*>[\s\S]*?<\/article>/)[0];
  const tools=html.split('<details class="work-toolset">')[1];
  for(const label of lang==='en'?['A/B testing','Uplift modeling']:['A/B 测试','增量建模']){
   assert.ok(card.includes(label));assert.ok(tools.includes(label));
  }
  assert.ok(card.includes('href="#work/projects/hillstrom"'));
  assert.match(renderWork(lang,'',route.section),/id="hillstrom"[\s\S]*?<h2 id="hillstrom-title" tabindex="-1"/);
 }
});
