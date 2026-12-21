import {courseLabel} from './course-study.mjs?v=22.2-education';
import {museChart,museLabel} from './muse.mjs?v=22.3-detail';
import {SAMPLE,salesTitle,samplePreview} from './work-case.mjs?v=22.0-portfolio';

const choose=(language,en,zh)=>language==='zh'?zh:en;
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function hillstromProject(c){
 // Full-sample means from output_main_results.csv, displayed to the nearest cent.
 const groups=[
  [c('No email','不发邮件'),0.6527893551,'available'],
  [c('Menswear email','男装邮件'),1.4226165110,'confirmed'],
  [c('Womenswear email','女装邮件'),1.0772015710,'out']
 ];
 const peak=Math.max(...groups.map(([,mean])=>mean));
 const bars=groups.map(([label,mean,color])=>`<div class="hillstrom-arm">
   <dt>${label}</dt><dd>$${mean.toFixed(2)}</dd>
   <dd class="preview-project-track" aria-hidden="true"><span class="preview-segment" style="--preview-share:${100*mean/peak}%;background:var(--chart-${color})"></span></dd>
  </div>`).join('');
 return `<article class="work-featured" id="hillstrom" aria-labelledby="hillstrom-title">
  <div class="featured-story">
   <p class="kicker">${c('HILLSTROM / PUBLIC DATA','HILLSTROM / 公开数据')}</p>
   <h2 id="hillstrom-title" tabindex="-1">${c('Email A/B testing &amp; uplift modeling','邮件 A/B 测试与增量建模')}</h2>
   <p class="featured-description">${c('I analyzed a randomized experiment with 64,000 customers. The menswear email generated $0.77 more per customer than sending no email. None of the targeting strategies I tested had higher estimated revenue.','我分析了一项覆盖 64,000 名顾客的随机实验。与不发邮件相比，男装邮件让人均收入增加了 0.77 美元。在我测试的策略中，向所有顾客发送男装邮件的估算收入最高。')}</p>
   <p class="work-methods">Python · XGBoost · ${c('Causal inference','因果推断')}</p>
   <div class="work-actions">
    <a class="work-action work-action-primary" href="assets/docs/Hillstrom-Results.pdf" target="_blank" rel="noopener noreferrer">${c('Read report (PDF)','查看报告（英文 PDF）')}</a>
    <a class="work-action" href="https://github.com/yingjin-0830/Hillstrom-AB-Test-Uplift" target="_blank" rel="noopener noreferrer" aria-label="${c('View the Hillstrom project on GitHub','在 GitHub 查看 Hillstrom 项目')}">GitHub</a>
   </div>
  </div>
  <figure class="sample-preview">
   <figcaption class="preview-eyebrow">${c('Revenue per customer over two weeks','两周人均收入（美元）')}</figcaption>
   <dl class="hillstrom-chart">${bars}</dl>
  </figure>
 </article>`;
}

export function renderWorkProjects(language,experiences){
 const c=(en,zh)=>choose(language,en,zh);
 const projects=[
  {id:'walmart',art:'retail-risk'},
  {id:'vision',art:'vegetable'},
  {id:'household',art:'household'},
  {id:'horses',art:'horse-health'}
 ];
 const cards=projects.map(project=>{
  const record=window.YingI18n.localize(experiences[project.id],language);
  const action=c('View project','查看项目');
  return `<article class="work-project" data-project="${project.id}"><figure class="project-visual"><img src="assets/projects/method-studies/${project.art}.webp" width="640" height="640" loading="lazy" decoding="async" alt="${escape(c(`Concept illustration for ${record.title}`,`${record.title}的方法示意`))}"></figure><div class="project-content"><p class="kicker">${courseLabel(language)}</p><h3>${escape(record.title)}</h3><p class="project-summary">${escape(record.summary)}</p><ul class="academic-method" aria-label="${c('Methods and focus','方法与关注点')}">${record.chips.slice(0,2).map(method=>`<li>${escape(method)}</li>`).join('')}</ul><button type="button" class="work-project-link" data-experience="${project.id}" aria-haspopup="dialog" aria-label="${escape(`${action} ${record.title}`)}">${action}</button></div></article>`;
 }).join('');
 return `<div class="projects-gallery"><article class="work-featured"><div class="featured-story"><p class="kicker">${c('SUNLIGHT / APPLIED CASE','SUNLIGHT / 工作案例')}</p><h2>${salesTitle(language)}</h2><p class="featured-description">${c('Compare six developments and nearly 1,000 units, with a separate count for contracts still awaiting signatures.','按统一口径比较 6 个楼盘、近 1,000 套房源的销售进度，单独列出已发出、待签署的合同。')}</p><p class="work-methods">Google Sheets · Claude &amp; Gemini</p><div class="work-actions"><a class="work-action work-action-primary" href="${SAMPLE.route}">${c('View case','查看案例')}</a><a class="work-action" href="${SAMPLE.repository}" target="_blank" rel="noopener noreferrer" aria-label="${c('Read the full sales-tracking project on GitHub','在 GitHub 查看销售追踪项目完整详情')}">GitHub</a></div></div>${samplePreview(language)}</article>
 ${hillstromProject(c)}
 <article class="work-featured">
  <div class="featured-story">
   <p class="kicker">${museLabel(language)}</p>
   <h2>Oura × Muse</h2>
   <p class="featured-description">${c('What happens when a day is missing? Try removing one reading. The chart leaves a gap, and the average uses only recorded days.','如果缺了一天记录呢？试着移除一次读数。图表会留出断点，均值只按有记录的天数计算。')}</p>
   <div class="work-actions"><button type="button" class="work-action work-action-primary" data-life-object="wellness:muse" aria-haspopup="dialog">${c('Explore trends','体验趋势图')}</button></div>
  </div>
  <figure class="muse-preview">
   <figcaption class="preview-eyebrow">${c('13 readings in 14 days','14 天里有 13 天记录')}</figcaption>
   ${museChart(language,14,true)}
  </figure>
 </article>
 <div class="work-projects">${cards}</div></div>`;
}
