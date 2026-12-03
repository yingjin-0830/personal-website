import {renderWorkNavigation} from './work-navigation.mjs?v=16.5-visual-balance';
import {renderDashboard} from './work-dashboard.mjs?v=20.1-refined-release';
import {renderWorkPreview} from './work-preview.mjs?v=16.5-visual-balance';
const choose=(lang,en,zh)=>lang==='zh'?zh:en;
export const SAMPLE=Object.freeze({
 route:'#work/projects/sales-tracking',
 demo:'https://yingjin-0830.github.io/sales-tracking-dashboard-sample/',
 repository:'https://github.com/yingjin-0830/sales-tracking-dashboard-sample',
 views:{portfolio:{src:'assets/work-sample/portfolio-complete-v2.webp',width:1440,height:1050},project:{src:'assets/work-sample/project-complete-v2.webp',width:1440,height:1040}}
});
export function samplePreview(lang='en'){return renderWorkPreview(lang);}
function screenshot(lang,kind){
 const view=SAMPLE.views[kind];
 return `<figure class="case-screenshot"><a href="${view.src}" target="_blank" rel="noopener noreferrer" aria-label="${choose(lang,'Open full-size dashboard image','打开完整尺寸的仪表盘图片')}"><img src="${view.src}" width="${view.width}" height="${view.height}" alt="${choose(lang,kind==='portfolio'?'Sample portfolio dashboard':'Sample single-project dashboard',kind==='portfolio'?'演示版项目组合仪表盘':'演示版单项目仪表盘')}" loading="lazy" decoding="async"></a><figcaption>${choose(lang,'Illustrative data · select the image to see it full size.','演示数据 · 点击图片可查看完整尺寸。')}</figcaption></figure>`;
}
export function renderWorkCase(lang='en'){
 const c=(en,zh)=>choose(lang,en,zh);
 return `<article class="work-case">${renderWorkNavigation(lang,'projects')}
 <header class="case-introduction"><div><p class="kicker">SUNLIGHT · ${c('MARKETING ANALYST','市场分析师')}</p><h1 class="case-title" tabindex="-1">${c('Sales tracking','销售追踪系统')}<span class="accent-period">.</span></h1></div><div class="case-intro-aside"><p class="case-lead">${c('I rebuilt shared sales tracking for 6 projects and nearly 1,000 units.','我重建了覆盖 6 个项目、近 1,000 套房源的共享销售追踪系统。')}</p><p class="case-methods">${c('Shared statuses · Formula-driven rollups · Claude & Gemini','统一状态 · 公式汇总 · Claude 与 Gemini')}</p><p class="case-demo-label">${c('Interactive sample · Illustrative data','可交互示例 · 演示数据')}</p><a class="text-link case-repository" href="${SAMPLE.repository}" target="_blank" rel="noopener noreferrer" aria-label="${c('Read the full sales-tracking project on GitHub','在 GitHub 查看销售追踪项目完整详情')}">GitHub</a></div></header>
 ${renderDashboard(lang)}
 <div class="case-supporting">
 <details class="case-more"><summary>${c('My contribution','我的工作')}</summary><div class="case-detail-body"><div><p class="kicker">${c('ORIGINAL WORK','实际工作')}</p><h2>${c('One structure across six projects.','六个项目，一套数据结构。')}</h2><p>${c('Rebuilt Google Sheets sales tracking across 6 projects and nearly 1,000 units, with shared statuses and formula-driven rollups.','重建覆盖 6 个项目、近 1,000 套房源的 Google Sheets 销售追踪系统，统一销售状态，并用公式驱动汇总。')}</p></div><div><p class="kicker">${c('AI IN THE WORKFLOW','AI 如何参与')}</p><h2>${c('From definitions to a working tool.','从业务定义，到可用工具。')}</h2><p>${c('Claude and Gemini assisted with standardization and dashboard implementation. Business definitions, source data and validation remained part of the work.','Claude 和 Gemini 辅助数据标准化与仪表盘实施，同时明确业务口径、整理源数据并检查汇总结果。')}</p></div></div></details>
 <details class="case-more"><summary>${c('How the numbers work','数字如何计算')}</summary><div class="case-detail-body"><div><h2>${c('One row per unit.','每套房源，一条记录。')}</h2><p>${c('Unit records feed project and portfolio totals. The original Sheets workflow uses COUNTIF and SUMIFS; this native sample recomputes from the same illustrative CSV rows.','房源明细汇总为单项目与项目组合视图。原始 Sheets 流程使用 COUNTIF 和 SUMIFS；此页面直接从同一组演示 CSV 明细重新计算。')}</p></div><div><h2>${c('Signed has a clear definition.','已签约，有明确口径。')}</h2><p>${c('Signed includes Executed Contract, Confirmed to Close and Closed. Contract Out remains separate because sending a contract is not the same as signing it.','已签约包括合同已签署、已确认交割和已交割。合同已发出单独列示，因为发出合同还不等于完成签署。')}</p><p class="sample-disclosure">${c('Illustrative data: project names, unit records, prices and dates are generated for demonstration. These sample totals are not résumé outcomes.','演示数据：项目名、房源明细、价格和日期均为演示生成；示例数字并非简历业绩。')}</p></div></div></details>
 <details class="case-more"><summary>${c('Original sample views','原始演示视图')}</summary><div class="case-original-views">${screenshot(lang,'portfolio')}${screenshot(lang,'project')}</div></details>
 </div>
 <footer class="case-end"><a class="text-link" href="#work/projects">${c('All projects','返回项目')}</a><a class="text-link" href="${SAMPLE.repository}" target="_blank" rel="noopener noreferrer">GitHub</a></footer>
 </article>`;
}

export function createDemoState(){
 let phase='idle',request=0;
 return {
  begin(){if(phase==='loading'||phase==='disposed')return null;phase='loading';return ++request;},
  complete(ticket,ok){if(phase==='disposed'||ticket!==request||phase==='idle'||phase==='loaded')return false;phase=ok?'loaded':'error';return true;},
  snapshot(){return {phase};},
  dispose(){phase='disposed';++request;}
 };
}
