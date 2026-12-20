import {courseLabel} from './course-study.mjs?v=22.2-education';
import {museChart,museLabel} from './muse.mjs?v=22.3-detail';
import {SAMPLE,salesTitle,samplePreview} from './work-case.mjs?v=22.0-portfolio';

const choose=(language,en,zh)=>language==='zh'?zh:en;
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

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
