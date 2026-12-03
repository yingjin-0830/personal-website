import {SAMPLE} from './work-case.mjs?v=20.2-refined-release';
import {renderWorkNavigation} from './work-navigation.mjs?v=16.5-visual-balance';
import {renderWorkProjects} from './work-projects.mjs?v=20.2-refined-release';
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

const copy = {
  en: {
    navigation: 'Work sections',
    intro: 'I connect business questions, structured data and AI-assisted workflows — turning analysis into tools people can use.',
    experience: 'Experience', projects: 'Projects', skills: 'Skills', education: 'Education',
    role: 'Role', companyWebsite: 'Company website',
    analytics: 'Commercial analytics', data: 'Data & tools', operations: 'Business operations',
    educationAlt: "Fashion illustration of Ying in master's graduation attire",
    bullets: {
      sunlight: [
        'Rebuilt sales tracking across 6 development projects and nearly 1,000 units, with dynamic dashboards for deal pipelines, unit counts and sales values.',
        'Connect broker and sales updates with research into competitors’ pricing, inventory and positioning to inform commercial decisions.',
        'Use AI-assisted workflows for recurring research and document extraction, while coordinating offering plans, construction draws and purchasing across teams.'
      ],
      kuaishou: [
        'Produced 9 weekly reports covering 65+ automotive brands, supporting 20% GMV growth and approximately $5M+ in incremental revenue.',
        'Combined platform datasets to shape merchant tools and incentives, contributing to 50%+ EV-brand GMV growth during the “618” shopping event.',
        'Automated an XGBoost merchant-rating model with 90%+ accuracy. Cut the reporting workflow from 4 hours to 2 hours.'
      ],
      deloitte: [
        'Analyzed retail web-portal and marketing-system data in SQL, producing 4 reports to guide product fixes and rollout decisions.',
        'Designed and executed 50+ user acceptance testing scenarios.',
        'Contributed to 20% fewer reported issues and an estimated 15% increase in user retention.'
      ],
      accenture: [
        'Built a SQL Server ETL pipeline processing 1.5M+ records, saving approximately 10 hours of manual work each week.',
        'Created 4+ Tableau dashboards and led a team of 6 in presenting findings to project leadership.'
      ]
    }
  },
  zh: {
    navigation: '职业篇章导航',
    intro: '连接业务问题、数据分析与 AI 辅助工作流，把分析转化为可用的工具。',
    experience: '工作经历', projects: '项目', skills: '技能', education: '教育',
    role: '职位', companyWebsite: '公司官网',
    analytics: '商业分析', data: '数据与工具', operations: '业务运营',
    educationAlt: '穿着硕士毕业礼服的 Ying 时装插画',
    bullets: {
      sunlight: [
        '重建覆盖 6 个开发项目、近 1,000 套房源的销售追踪系统，以动态仪表盘呈现交易管线、房源数量与销售金额。',
        '结合经纪人与销售更新，研究竞品定价、库存及市场定位，为商业决策提供依据。',
        '通过 AI 辅助流程开展定期研究与文档提取，并协调发售计划、工程提款及跨团队采购事项。'
      ],
      kuaishou: [
        '产出 9 份周度行业报告，覆盖 65+ 汽车品牌，支持 20% GMV 增长及约 $5M+ 的增量收入。',
        '整合平台数据，支持商家工具及激励建议，推动“618”期间电动车品牌 GMV 增长 50%+。',
        '自动化构建准确率达 90%+ 的 XGBoost 商家评级模型，将报告流程从 4 小时缩短至 2 小时。'
      ],
      deloitte: [
        '使用 SQL 分析零售客户的门户与营销系统数据，撰写 4 份报告，为产品修复和上线决策提供依据。',
        '设计并执行 50+ 用户验收测试场景。',
        '支持问题反馈减少 20%，用户留存率预计提升 15%。'
      ],
      accenture: [
        '搭建处理 1.5M+ 条记录的 SQL Server ETL 管线，每周节省约 10 小时人工工作。',
        '构建 4+ 个 Tableau 仪表盘，并带领 6 人团队向项目管理层汇报分析发现。'
      ]
    }
  }
};

function sectionHeading(id,index,title,description=''){
 return `<header class="work-section-heading"><span class="kicker section-index" aria-hidden="true">${index}</span><div><h2 class="section-title" id="${id}-title" tabindex="-1">${escapeHTML(title)}</h2>${description?`<p>${escapeHTML(description)}</p>`:''}</div></header>`;
}
function roleResult(value){
 return String(value).split(/((?:\$)?\d+(?:[,.]\d+)*(?:[MK])?[+%]*)/g).map((part,index)=>index%2?`<strong>${escapeHTML(part)}</strong>`:escapeHTML(part)).join('');
}
export function renderWork(language='en',heading='',section=''){
 const locale=language==='zh'?'zh':'en',text=copy[locale],c=(en,zh)=>locale==='zh'?zh:en;
 const {experiences,skills}=window.YingContent,localize=value=>window.YingI18n.localize(value,locale);
 const nav=renderWorkNavigation(locale,section);
 const roles=['sunlight','kuaishou','deloitte','accenture'].map(id=>{
  const job=localize(experiences[id]),metric=job.stats?.[0],website=experiences[id].website;
  return `<li class="work-role focus-item${id==='sunlight'?' is-current':''}" id="${id==='sunlight'?'real-estate':id}"><div class="role-date"><p class="role-date-label">${escapeHTML(job.dates)}${id==='sunlight'?`<span class="role-current">${c('Current','当前')}</span>`:''}</p></div><article class="role-content">${id==='sunlight'?'<span id="sunlight" class="section-anchor" aria-hidden="true"></span>':''}<header class="role-heading"${id==='sunlight'?' id="sales-marketing"':''}><h2 class="role-company" tabindex="-1">${escapeHTML(job.organization)}</h2><p class="role-title">${escapeHTML(job.title)}</p><p class="role-location">${escapeHTML(job.location)}</p></header><ul class="role-results" role="list">${text.bullets[id].map(b=>`<li>${roleResult(b)}</li>`).join('')}</ul>${metric?`<p class="role-metric"><strong>${escapeHTML(metric.value)}</strong> <span>${escapeHTML(metric.label)}</span></p>`:''}<div class="role-actions">${id==='sunlight'?`<a class="text-link" href="${SAMPLE.route}">${c('Explore the sales-tracking case','查看销售追踪系统案例')}</a>`:''}<button type="button" class="work-source-link" data-experience="${id}">${c('Role details','职责详情')}</button>${website?`<a class="work-source-link" href="${escapeHTML(website)}" target="_blank" rel="noopener noreferrer">${escapeHTML(text.companyWebsite)}</a>`:''}</div></article></li>`;
 }).join('');
 const capabilities=[
  {title:c('Applied AI','用 AI 改进工作'),description:c('Use AI to support research, structure information and build useful workflows.','用 AI 支持研究、整理信息，并构建可用的工作流程。'),tags:['Claude','Gemini',c('Document extraction','文档提取')],href:SAMPLE.route,link:c('See it in the sales-tracking case','在销售追踪案例中查看')},
  {title:c('Data & analytics','数据与分析'),description:c('Connect consistent data, analysis and dashboards to the question a team needs to answer.','把一致的数据、分析与仪表盘，连接到团队需要回答的业务问题。'),tags:['SQL','Python','R','Tableau'],href:'#work/projects',link:c('Explore analytical projects','浏览分析项目')},
  {title:c('Business & product thinking','商业与产品思考'),description:c('Translate business needs into definitions, processes and testable requirements.','把业务需求转化为清楚的定义、流程与可检验的要求。'),tags:[c('Market research','市场研究'),'UAT',c('Stakeholder coordination','跨团队协作')],href:'#work/experience',link:c('Read the experience behind it','查看对应工作经历')}
 ];
 const capabilityHTML=capabilities.map((item,i)=>{const category=['ai','data','business'][i];return `<article class="work-capability" data-capability="${category}" aria-labelledby="capability-${category}"><h2 class="capability-title" id="capability-${category}">${item.title}</h2><p>${item.description}</p><ul class="skill-tags">${item.tags.map(t=>`<li>${escapeHTML(t)}</li>`).join('')}</ul><a class="text-link" href="${item.href}">${item.link}</a></article>`;}).join('');
 const tools=['analytics','data','operations'].map(id=>`<div><h4>${escapeHTML(text[id])}</h4><ul class="skill-tags">${skills[id].map(skill=>`<li>${escapeHTML(window.YingI18n.translate(skill,locale))}</li>`).join('')}</ul></div>`).join('');
 const education=['duke','uibe'].map(id=>{
  const school=localize(experiences[id]);
  const dates=school.attendance;
  const format=value=>{const [year,month]=value.split('-');return locale==='zh'?`${year}年${Number(month)}月`:`${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][Number(month)-1]} ${year}`;};
  const logo=id==='duke'?'duke-wordmark.svg':'uibe-emblem.png';
  return `<article class="work-school focus-item" id="${id}"><div class="school-logo school-logo--${id}">${id==='uibe'?`<img class="school-logo-dark" src="assets/logos/uibe-mark-3.png" width="1194" height="197" alt="${escapeHTML(school.organization)} ${c('logo','校标')}" loading="lazy" decoding="async"><img class="school-logo-light" src="assets/logos/uibe-mark-2.png" width="1194" height="197" alt="${escapeHTML(school.organization)} ${c('logo','校标')}" loading="lazy" decoding="async">`:`<img src="assets/logos/${logo}" width="101" height="34" alt="${escapeHTML(school.organization)} ${c('logo','校标')}" loading="lazy" decoding="async">`}</div><div class="school-content"><p class="kicker">${id==='duke'?'DUKE / FUQUA':'UIBE'}</p><p class="school-dates"><time datetime="${dates.start}">${format(dates.start)}</time><span aria-hidden="true"> — </span><span class="sr-only">${c(' to ',' 至 ')}</span><time datetime="${dates.end}">${format(dates.end)}</time></p><h3>${escapeHTML(school.organization)}</h3><p class="school-degree">${escapeHTML(school.title)}</p><p class="school-description">${escapeHTML(school.lead)}</p><p class="school-location">${escapeHTML(school.location)}</p></div></article>`;
 }).join('');
 const descriptions={skills:c('AI, analysis and business thinking.','AI、数据分析与商业思考。'),experience:c('The work, and my contribution.','我的职责与贡献。'),projects:c('Tools and studies, built around real questions.','围绕问题，构建工具与分析。'),education:c('A foundation in business and analytics.','商业与分析的学习基础。')};
 const sections={
 skills:`<span id="data-analytics" class="section-anchor" aria-hidden="true"></span><div class="work-capabilities">${capabilityHTML}</div><details class="work-toolset"><summary>${c('Tools & working methods','工具与工作方法')}</summary><div class="work-tools">${tools}</div></details>`,
 experience:`<ol class="work-timeline" role="list" aria-label="${c('Career timeline, most recent first','工作经历时间线，最近在前')}">${roles}</ol>`,
 projects:renderWorkProjects(locale,experiences),
 education:`<div class="work-education-layout"><div class="work-education">${education}</div><figure class="work-education-illustration"><div class="work-education-scene"><img src="assets/illustrations/cover-approved/education_full.webp" alt="" width="1024" height="1536" loading="lazy" decoding="async"></div><img class="work-education-cut" src="assets/illustrations/cover-approved/education_cut.webp" alt="${escapeHTML(text.educationAlt)}" width="1024" height="1536" loading="lazy" decoding="async"></figure></div>`
 };
 if(sections[section])return `<div class="work-page${section==='projects'?' work-page--projects':''}">${nav}<header class="work-view-header"><div><p class="kicker">${c('PROFESSIONAL','职业篇章')}</p><h1 class="work-view-title" id="${section}-title" tabindex="-1">${escapeHTML(text[section])}<span class="accent-period">.</span></h1></div><p class="work-view-lead">${escapeHTML(descriptions[section])}</p></header><section class="work-section" id="${section}" aria-labelledby="${section}-title">${sections[section]}</section></div>`;
 const title=heading||`<header class="page-header"><p class="kicker">${c('PROFESSIONAL','职业篇章')}</p><h1 class="page-title">WORK<span class="accent-period">.</span></h1><p class="accent-line">${c('Applied AI. Grounded in business.','AI 应用，落在业务里。')}</p></header>`;
 const entries={skills:c('AI, data & business thinking','AI、数据与商业思考'),experience:c('Roles & contributions','职责与贡献'),projects:c('Working tools & analytical studies','业务工具与分析项目'),education:c('Business & analytics foundation','商业与分析的学习基础')};
 const illustration=`<figure class="work-overview-art"><div class="work-overview-scene"><img src="assets/illustrations/cover-approved/data-analytics_full.webp" width="1024" height="1536" alt=""></div><img class="work-overview-cut" src="assets/illustrations/cover-approved/data-analytics_cut.webp" width="1024" height="1536" alt="${c('Ying with business charts','Ying 与业务图表')}"></figure>`;
 return `<div class="work-page work-overview">${nav}<div class="work-overview-panel"><div class="work-overview-copy"><div class="work-overview-intro">${title}<div class="work-overview-aside"><p class="work-intro">${escapeHTML(text.intro)}</p><a class="text-link work-resume" href="assets/docs/Ying-Jin-Resume.pdf" data-resume>${c('Resume','简历')}</a></div></div><div class="work-entry-grid">${Object.keys(entries).map(id=>`<a class="work-entry" href="#work/${id}"><h2>${text[id]}</h2><p>${entries[id]}</p></a>`).join('')}</div></div>${illustration}</div></div>`;
}
