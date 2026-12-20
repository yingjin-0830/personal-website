import {renderWorkNavigation} from './work-navigation.mjs?v=16.5-visual-balance';
import {renderDashboard} from './work-dashboard.mjs?v=20.2-refined-release';
import {renderWorkPreview} from './work-preview.mjs?v=16.5-visual-balance';
const choose=(lang,en,zh)=>lang==='zh'?zh:en;
export const salesTitle=lang=>choose(lang,'Sales tracking dashboard','销售追踪看板');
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
 <header class="case-introduction">
  <div>
   <p class="kicker">SUNLIGHT · ${c('MARKETING ANALYST','市场分析师')}</p>
   <h1 class="case-title" tabindex="-1">${salesTitle(lang)}<span aria-hidden="true" class="accent-period">.</span></h1>
  </div>
  <div class="case-intro-aside">
   <p class="case-lead">${c('I standardized sales tracking for six developments and nearly 1,000 units. I kept sent contracts separate from signed deals so teams could compare projects using the same definition.','我统一了 6 个楼盘、近 1,000 套房源的销售统计口径。合同发出后单独列示，签署后才计入已签约，这样各项目能按同一标准比较。')}</p>
   <p class="case-methods">${c('Claude and Gemini helped standardize the data and build the dashboard. Google Sheets formulas roll up unit counts and sales values.','Claude 和 Gemini 协助整理数据、统一格式并搭建看板。Google Sheets 公式负责汇总房源套数和销售金额。')}</p>
   <div class="case-meta"><p class="case-demo-label">${c('Interactive sample · Illustrative data','可交互示例 · 演示数据')}</p><a class="text-link case-repository" href="${SAMPLE.repository}" target="_blank" rel="noopener noreferrer" aria-label="${c('Read the full sales-tracking project on GitHub','在 GitHub 查看销售追踪项目完整详情')}">GitHub</a></div>
  </div>
 </header>
 ${renderDashboard(lang)}
 <div class="case-supporting">
 <details class="case-more"><summary>${c('My contribution','我的工作')}</summary><div class="case-detail-body">
  <div><p class="kicker">${c('ORIGINAL WORK','实际工作')}</p><h2>${c('One structure across six projects.','六个项目，一套数据结构。')}</h2>
   <p>${c('I defined the deal stages each team would use in Google Sheets. A unit with a contract out for signature stays in the pipeline until the contract is signed.','我在 Google Sheets 里统一了各团队使用的销售阶段。合同发出后，房源仍列在跟进中，签署后才转入已签约。')}</p></div>
  <div><p class="kicker">${c('WEB DEMO','网页演示')}</p><h2>${c('The same rules with sample data.','用演示数据复现计算规则。')}</h2>
   <p>${c('The original spreadsheet uses COUNTIF and SUMIFS to count units and add up sales values. This page runs those calculations in the browser using fictional unit records.','实际工作表用 COUNTIF 统计套数，用 SUMIFS 汇总销售金额。这个网页使用虚构的房源明细，在浏览器中按相同口径计算。')}</p></div>
 </div></details>
 <details class="case-more"><summary>${c('How the numbers work','数字如何计算')}</summary><div class="case-detail-body">
  <div><h2>${c('One row per unit.','每套房源，一条记录。')}</h2>
   <p>${c('Each unit contributes to one status in its project. Signed units include Executed Contract, Confirmed to Close and Closed. Contract Out stays separate.','每套房源在所属项目中只对应一个状态。已签约包括合同已签署、已确认交割和已交割。合同已发出单独列示。')}</p></div>
  <div><h2>${c('Check the sample total.','核对演示数据。')}</h2>
   <p>${c('In the sample, The Alder has 56 closed units, 2 confirmed to close and 7 with executed contracts. That adds up to 65 signed units. The 3 contracts still out for signature stay separate.','以演示项目 The Alder 为例，56 套已交割、2 套已确认交割、7 套已签署合同，合计 65 套已签约。另有 3 套合同已发出，单独列示。')}</p>
   <p class="sample-disclosure">${c('Project names, units, prices and dates are fictional. All figures here are for demonstration only.','项目名、房源、价格和日期均为虚构，数字仅供演示。')}</p></div>
 </div></details>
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
