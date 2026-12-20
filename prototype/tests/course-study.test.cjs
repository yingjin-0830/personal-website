const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const {pathToFileURL} = require('node:url');

const root = path.join(__dirname,'..');
const moduleAt = name => import(pathToFileURL(path.join(root,'components', name)).href);
global.window = {};
for (const file of ['editorial-content.js','i18n.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),{window});
}
const {experiences} = window.YingContent;
const ids = ['vision','household','horses','walmart'];
const studyModule = moduleAt('course-study.mjs');
const record = (id,lang) => window.YingI18n.localize(experiences[id],lang);

test('four academic entries use the team voice and localized summaries after the two featured cases',async()=>{
  const {renderWorkProjects} = await moduleAt('work-projects.mjs');
  const {renderStudy} = await studyModule;
  for (const lang of ['en','zh']) {
    const gallery = renderWorkProjects(lang,experiences);
    assert.ok(gallery.indexOf('Oura × Muse') > gallery.indexOf('sales-tracking'));
    assert.ok(gallery.indexOf('data-project="walmart"') > gallery.indexOf('Oura × Muse'));
    assert.deepEqual([...gallery.matchAll(/data-project="([^"]+)"/g)].map(match=>match[1]),
      ['walmart','vision','household','horses']);
    for (const id of ids) {
      const item = record(id,lang);
      const html = renderStudy(id,item,lang);
      assert.ok(gallery.includes(item.summary));
      assert.ok(gallery.includes(item.title) && html.includes(item.title));
      const label = lang==='zh'?'团队课程项目':'Academic team project';
      assert.ok(html.includes(label));
      assert.equal(gallery.split(label).length-1,4);
      assert.match(html,lang==='zh'?/我们/:/\b(we|We|Our team)\b/);
      assert.doesNotMatch(html,/\b(I|my|My)\b|我参与|我的工作|我的分工|\.pdf|\.ipynb|\.csv|\.docx|\/Users\//);
      assert.equal((html.match(/data-study-view=/g)||[]).length,2);
      assert.match(html,/aria-live="polite"/);
      if (lang==='zh') {
        for (const value of [item.title,item.summary,item.lead,...item.sections.flatMap(s=>[s.title,s.text])]) {
          assert.match(value,/[\u4e00-\u9fff]/);
        }
      }
    }
  }
  assert.equal(renderStudy('sunlight',experiences.sunlight,'en'),'');
  assert.equal(renderStudy('unknown',null,'zh'),'');
});

// Exercise the same click handlers as the dialog without adding a DOM dependency.
function switchViews(mountStudy,id,lang) {
  const output = {};
  const buttons = ['0','1'].map((value,i)=>({
    dataset:{studyView:value}, pressed:String(i===0),
    getAttribute(){return this.pressed;},
    setAttribute(name,v){assert.equal(name,'aria-pressed');this.pressed=v;},
    addEventListener(type,click){assert.equal(type,'click');this.click=click;}
  }));
  const study = {dataset:{study:id},querySelectorAll:()=>buttons,querySelector:()=>output};
  mountStudy({querySelector:()=>study},lang);
  buttons[1].click();
  const second = output.innerHTML;
  assert.deepEqual(buttons.map(b=>b.pressed),['false','true']);
  buttons[0].click();
  assert.deepEqual(buttons.map(b=>b.pressed),['true','false']);
  return [output.innerHTML,second];
}

const cases = {
  vision:[['66.70%','90.17%','97.60%','99.87%','99.93%'],['999','295','72','4','2']],
  household:[['$24,130','$21,698'],['$24,796','$22,207']],
  horses:[['23','212'],['235']],
  walmart:[['17','10'],['99.83%','99.90%']]
};
for (const id of ids) test(id+' shows the verified values in both views and both languages',async()=>{
  const {mountStudy,renderStudy} = await studyModule;
  for (const lang of ['en','zh']) {
    const [first,second] = switchViews(mountStudy,id,lang);
    assert.ok(renderStudy(id,record(id,lang),lang).includes(first));
    const values = html=>Array.from(html.matchAll(/<strong>(.*?)<\/strong>/g),m=>m[1]);
    assert.deepEqual([values(first),values(second)],cases[id]);
    if (id==='household') {
      for (const n of ['753','2,432','428','325']) assert.ok(first.includes(n));
      for (const n of ['550','2,589','309','241']) assert.ok(second.includes(n));
    }
    if (id==='horses') assert.match(first,/None[^]*none/);
    if (id==='walmart') {
      assert.match(first,/10,000/);
      assert.match(second,/0\.07/);
    }
  }
});
