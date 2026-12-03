import {SAMPLE,samplePreview} from './work-case.mjs?v=20.2-refined-release';

const choose=(language,en,zh)=>language==='zh'?zh:en;
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function renderWorkProjects(language,experiences){
 const c=(en,zh)=>choose(language,en,zh);
 const projects=[
  {id:'vision',art:'vegetable',summary:c('Comparing models for vegetable image classification.','比较不同模型在蔬菜图像分类中的表现。'),methods:['Python',c('Computer vision','计算机视觉')]},
  {id:'household',art:'household',summary:c('Exploring household roles and income.','探索家庭角色与收入之间的关系。'),methods:['R',c('Econometrics','计量经济学')]},
  {id:'horses',art:'horse-health',summary:c('Using health data to inform treatment decisions.','用健康数据支持治疗策略分析。'),methods:['R','Tableau']},
  {id:'walmart',art:'retail-risk',summary:c('Examining risks in retail financial services.','分析零售金融服务中的风险。'),methods:['PESTEL','ERM']}
 ];
 const cards=projects.map(project=>{
  const record=window.YingI18n.localize(experiences[project.id],language);
  const action=c('View project','查看项目');
  return `<article class="work-project" data-project="${project.id}"><figure class="project-visual"><img src="assets/projects/method-studies/${project.art}.webp" width="640" height="640" loading="lazy" decoding="async" alt="${escape(c(`Concept illustration for ${record.title}`,`${record.title}的方法示意`))}"></figure><div class="project-content"><p class="kicker">${c('Academic project','学术项目')}</p><h3>${escape(record.title)}</h3><p class="project-summary">${escape(project.summary)}</p><ul class="academic-method" aria-label="${c('Methods and focus','方法与关注点')}">${project.methods.map(method=>`<li>${escape(method)}</li>`).join('')}</ul><button type="button" class="work-project-link" data-experience="${project.id}" aria-label="${escape(`${action} ${record.title}`)}">${action}</button></div></article>`;
 }).join('');
 return `<div class="projects-gallery"><article class="work-featured"><div class="featured-story"><p class="kicker">${c('SUNLIGHT / APPLIED CASE','SUNLIGHT / 工作案例')}</p><h2>${c('AI-assisted Sales Tracking','AI 辅助销售追踪')}</h2><p class="featured-description">${c('Shared statuses, formula-driven rollups, and a clear view of sales.','统一销售状态，用公式驱动汇总，让销售表现清晰可见。')}</p><p class="work-methods">Google Sheets · Claude &amp; Gemini</p><div class="work-actions"><a class="work-action work-action-primary" href="${SAMPLE.route}">${c('View case','查看案例')}</a><a class="work-action" href="${SAMPLE.repository}" target="_blank" rel="noopener noreferrer" aria-label="${c('Read the full sales-tracking project on GitHub','在 GitHub 查看销售追踪项目完整详情')}">GitHub</a></div></div>${samplePreview(language)}</article><div class="work-projects">${cards}</div></div>`;
}
