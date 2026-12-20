const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const model=()=>import(pathToFileURL(path.join(__dirname,'../components/work-dashboard-model.mjs')).href);
const projects=[{id:'a',name:'A',units:[{unit:'1',floor:1,status:'Closed',price:100},{unit:'2',floor:1,status:'Contract Out',price:200},{unit:'3',floor:2,status:'Executed Contract',price:300}]},{id:'b',name:'B',units:[{unit:'1',floor:1,status:'Confirmed to Close',price:500},{unit:'2',floor:2,status:'Available',price:400},{unit:'3',floor:2,status:'Reserved',price:600}]}];

test('signed totals exclude contracts that were only sent, in both count and value measures',async()=>{
 const {summarizeUnits}=await model();
 const s=summarizeUnits(projects,{});
 assert.equal(s.totalUnits,6);assert.equal(s.totalValue,2100);
 assert.equal(s.signedUnits,3);assert.equal(s.signedValue,900);
 assert.equal(s.groups[0].total,3);
 const value=summarizeUnits(projects,{measure:'value'});
 assert.equal(value.groups[0].total,600);
 assert.equal(value.groups[1].total,1500);
 assert.equal(value.signedValue,s.signedValue);
});
test('project and status filters recompute the rows and summary from the same units, including empty matches',async()=>{
 const {summarizeUnits}=await model();
 const s=summarizeUnits(projects,{project:'a',status:'Closed'});
 assert.equal(s.totalUnits,1);assert.equal(s.signedValue,100);assert.equal(s.rows[0].unit,'1');
 const empty=summarizeUnits(projects,{project:'b',status:'Contract Out'});
 assert.equal(empty.totalUnits,0);assert.equal(empty.signedValue,0);assert.equal(empty.rows.length,0);
 assert.equal(empty.groups.length,1);assert.equal(empty.groups[0].total,0);
});
test('one-project mode uses real floor rollups while preserving source project identity',async()=>{
 const {summarizeUnits}=await model();
 const s=summarizeUnits(projects,{project:'a',view:'project'});
 assert.equal(s.groups.length,2);assert.equal(s.groups[0].name,'1');
 assert.equal(s.groups[0].total,2);assert.equal(s.groups[1].total,1);
 assert.equal(s.rows[0].project,'a');
});
test('switching view or project never leaves a hidden or missing project filter',async()=>{
 const {transitionDashboard}=await model();
 const initial={view:'portfolio',project:'all',status:'all',measure:'units'};
 const single=transitionDashboard(initial,{type:'view',value:'project'},projects);
 assert.equal(single.project,'a');assert.equal(single.view,'project');
 const portfolio=transitionDashboard(single,{type:'view',value:'portfolio'},projects);
 assert.equal(portfolio.project,'all');assert.equal(portfolio.view,'portfolio');
 const selected=transitionDashboard(initial,{type:'project',value:'b'},projects);
 assert.equal(selected.view,'project');assert.equal(selected.project,'b');
 assert.deepEqual(initial,{view:'portfolio',project:'all',status:'all',measure:'units'});
});
test('the local sample preserves the published 983 units and 633 signed units',async()=>{
 const {summarizeUnits}=await model();
 const source=JSON.parse(fs.readFileSync(path.join(__dirname,'../assets/work-sample/sample-data.json'),'utf8'));
 const s=summarizeUnits(source,{});
 assert.equal(s.totalUnits,983);assert.equal(s.signedUnits,633);
 assert.equal((s.signedValue/1e6).toFixed(1),'678.4');
 assert.equal(source.find(p=>p.id==='the_alder').units.length,122);
 assert.equal(source.find(p=>p.id==='sycamore_yards').units.length,313);
});

test('status summaries use the unfiltered inventory and clearly label illustrative availability',async()=>{
 const {renderDashboardContent}=await import(pathToFileURL(path.join(__dirname,'../components/work-dashboard.mjs')).href);
 const source=JSON.parse(fs.readFileSync(path.join(__dirname,'../assets/work-sample/sample-data.json'),'utf8'));
 const state={view:'portfolio',project:'all',status:'Available',measure:'units',month:'all'};
 for(const lang of ['en','zh']){
  const html=renderDashboardContent(source,state,lang);
  assert.match(html,/304<span> \/ 983/);
  assert.match(html,/30\.9%/);
  assert.match(html,/\$413\.95M/);
  assert.match(html,/Sycamore Yards[^<]*122/);
  assert.match(html,/The Wren[^<]*58\.2%/);
  assert.doesNotMatch(html,/Signed value|已签约金额/);
  const one=renderDashboardContent(source,{...state,view:'project',project:'the_wren'},lang);
  assert.match(one,/57<span> \/ 98/);
  assert.match(one,/58\.2%/);
  assert.doesNotMatch(one,/class="progress-month"/);
  const reset=renderDashboardContent(source,{...state,status:'all'},lang);
  assert.match(reset,/633<span> \/ 983/);
  assert.match(reset,/\$678\.4M/);
 }
});

test('portfolio shares use the inventory for each project and clear when leaving the comparison',async()=>{
 const {transitionDashboard}=await model();
 const {renderDashboardContent}=await import(pathToFileURL(path.join(__dirname,'../components/work-dashboard.mjs')).href);
 const source=JSON.parse(fs.readFileSync(path.join(__dirname,'../assets/work-sample/sample-data.json'),'utf8'));
 const start={view:'portfolio',project:'all',status:'all',month:'all',measure:'units'};
 const available=transitionDashboard(start,{type:'availability'},source);
 assert.equal(available.status,'Available');
 const share={type:'measure',value:'share'};
 const compared=transitionDashboard(available,share,source);
 assert.equal(compared.measure,'share');
 const html=renderDashboardContent(source,compared);
 assert.match(html,/The Wren: Available: 58\.2%/);
 assert.match(html,/Sycamore Yards: Available: 39\.0%/);
 assert.match(html,/--segment-width:58\.16327%/);
 assert.match(html,/data-value="share" aria-pressed="true"/);
 assert.match(renderDashboardContent(source,compared,'zh'),/The Wren: 可售: 58\.2%/);
 assert.equal(transitionDashboard(start,share,source).measure,'units');
 assert.equal(transitionDashboard(compared,{type:'project',value:'the_wren'},source).measure,'units');
 assert.equal(transitionDashboard(compared,{type:'status',value:'all'},source).measure,'units');
 assert.equal(transitionDashboard(compared,{type:'status',value:'Closed'},source).measure,'share');
 const empty=renderDashboardContent(projects,compared);
 assert.match(empty,/A: Available: 0\.0%/);
 assert.doesNotMatch(empty,/NaN|Infinity/);
});

test('choosing an unsigned status clears a stale signing month and reports zero matches safely',async()=>{
 const {transitionDashboard}=await model();
 const {renderDashboardContent}=await import(pathToFileURL(path.join(__dirname,'../components/work-dashboard.mjs')).href);
 const state=transitionDashboard({view:'project',project:'a',month:'2025-02',status:'all',measure:'units'},{type:'status',value:'Available'},projects);
 assert.equal(state.month,'all');
 const html=renderDashboardContent(projects,state);
 assert.match(html,/0<span> \/ 3/);
 assert.match(html,/No units match/);
 assert.doesNotMatch(html,/NaN|Infinity/);
});

test('floor breakdowns have an operable disclosure and an accurately named chart in both languages',async()=>{
 const {renderDashboardContent}=await import(pathToFileURL(path.join(__dirname,'../components/work-dashboard.mjs')).href);
 const state={view:'project',project:'a',status:'all',measure:'units'};
 const en=renderDashboardContent(projects,state,'en'),zh=renderDashboardContent(projects,state,'zh');
 assert.match(en,/<details class="dashboard-floor"/);
 assert.match(en,/<summary class="dashboard-row"[^>]*aria-label="Floor 1:/);
 assert.match(en,/aria-label="Sales status by floor"/);
 assert.match(zh,/aria-label="按楼层查看销售状态"/);
 assert.match(zh,/title="已交割: 1"/);
});

test('Back restores each history entry before considering a legacy anchor or route fallback',async()=>{
 const {createReadingMemory}=await import(pathToFileURL(path.join(__dirname,'../components/reading-state.mjs')).href);
 const memory=createReadingMemory();
 memory.save('old-job','work/experience',1007);
 memory.save('overview','work',500);
 assert.deepEqual(memory.restore({entry:'old-job',route:'work/experience',anchor:'kuaishou',section:'experience',work:true}),{top:1007});
 assert.deepEqual(memory.restore({entry:'new-job',route:'work/experience',anchor:'kuaishou',section:'experience',work:true}),{anchor:'kuaishou'});
 assert.deepEqual(memory.restore({entry:'overview',route:'work',anchor:'',work:true}),{top:500});
 assert.deepEqual(memory.restore({entry:'new-overview',route:'work',work:true}),{top:500});
});

test('single-project progress uses signed-contract dates and fills empty months without counting unsent signatures',async()=>{
 const {projectProgress}=await model();
 const dated=[{id:'a',name:'A',units:[{unit:'1',status:'Closed',price:100,contractSigned:'2025-01-02'},{unit:'2',status:'Executed Contract',price:300,contractSigned:'2025-03-15'},{unit:'3',status:'Contract Out',price:200,contractSigned:''},{unit:'4',status:'Reserved',price:400,contractSigned:''}]}];
 const s=projectProgress(dated,{project:'a'});
 assert.deepEqual(s.months.map(m=>[m.month,m.units,m.cumulativeUnits,m.cumulativeValue]),[['2025-01',1,1,100],['2025-02',0,1,100],['2025-03',1,2,400]]);
 assert.equal(s.allUnits,4);assert.equal(s.allValue,1000);
 const value=projectProgress(dated,{project:'a',measure:'value'});
 assert.deepEqual(value.months.map(m=>m.amount),[100,0,300]);
 const empty=projectProgress(dated,{project:'a',status:'Available'});
 assert.equal(empty.months.length,3);assert.equal(empty.months[2].cumulativeUnits,0);
});
test('month inspection filters matching records and is cleared when the selected project changes',async()=>{
 const {summarizeUnits,transitionDashboard}=await model();
 const dated=[{id:'a',name:'A',units:[{unit:'1',floor:1,status:'Closed',price:100,contractSigned:'2025-01-02'},{unit:'2',floor:1,status:'Closed',price:200,contractSigned:'2025-02-02'}]}];
 const state={view:'project',project:'a',status:'all',measure:'units',month:'all'};
 const selected=transitionDashboard(state,{type:'month',value:'2025-01'},dated);
 assert.equal(summarizeUnits(dated,selected).signedUnits,1);assert.equal(summarizeUnits(dated,selected).signedValue,100);
 assert.equal(transitionDashboard(selected,{type:'view',value:'portfolio'},dated).month,'all');
 assert.equal(transitionDashboard(selected,{type:'month',value:'2025-01'},dated).month,'all');
});


test('chart scroll restoration keeps a late selected month visible without moving the document',async()=>{
 const {chartScrollPosition}=await import(pathToFileURL(path.join(__dirname,'../components/work-chart-scroll.mjs')).href);
 assert.equal(chartScrollPosition(574,{width:350,total:924}),574);
 assert.equal(chartScrollPosition(0,{width:350,total:924},{left:880,width:44}),574);
 assert.equal(chartScrollPosition(574,{width:350,total:924},{left:-530,width:44}),44);
 assert.equal(chartScrollPosition(574,{width:350,total:220}),0);
});
test('every project month exposes a visible date and amount in either measure and language',async()=>{
 const {renderProjectProgress}=await import(pathToFileURL(path.join(__dirname,'../components/work-progress.mjs')).href);
 const rows=[{id:'a',units:[{status:'Closed',price:1500,contractSigned:'2025-01-01'},{status:'Closed',price:2000,contractSigned:'2025-03-01'}]}];
 for(const lang of ['en','zh'])for(const measure of ['units','value']){
  const html=renderProjectProgress(rows,{project:'a',measure},lang);
  assert.equal((html.match(/class="progress-month-value"/g)||[]).length,3);
  assert.match(html,/class="progress-month-label"[^>]*>25.02/);
  assert.match(html,measure==='value'?/class="progress-month-value"[^>]*>\$1.5K/:/class="progress-month-value"[^>]*>1/);
 }
});
