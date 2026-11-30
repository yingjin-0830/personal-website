import {projectProgress} from './work-dashboard-model.mjs?v=16.5-visual-balance';
const c=(lang,en,zh)=>lang==='zh'?zh:en;
const money=value=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',notation:'compact',maximumFractionDigits:1}).format(value);
export function renderProjectProgress(projects,state,lang='en'){
 const data=projectProgress(projects,state);
 if(!data.months.length)return `<p class="dashboard-empty">${c(lang,'No dated contracts are available for this project.','这个项目暂无可显示的已签约日期。')}</p>`;
 const max=Math.max(1,...data.months.map(m=>m.amount)),benchmark=state.measure==='value'?data.allValue:data.allUnits;
 const label=month=>new Intl.DateTimeFormat(lang==='zh'?'zh-CN':'en-US',{month:'short',year:'2-digit',timeZone:'UTC'}).format(new Date(month+'-01T00:00:00Z'));
 const bars=data.months.map((month,index)=>{
  const full=`${label(month.month)}: ${month.units} ${c(lang,'signed units','套已签约房源')}, ${money(month.value)}`;
  return `<button type="button" class="progress-month" data-dashboard-action="month" data-value="${month.month}" aria-pressed="${state.month===month.month}" aria-label="${full}"><span class="progress-month-value" aria-hidden="true">${state.measure==='value'?money(month.value):month.units}</span><span class="progress-month-stack" aria-hidden="true">${[...month.slices].reverse().map(s=>`<span class="status-${s.key}" style="--month-height:${((state.measure==='value'?s.value:s.units)/max*100).toFixed(5)}%"></span>`).join('')}</span><span class="progress-month-label" aria-hidden="true">${month.month.slice(2).replace('-','.')}</span></button>`;
 }).join('');
 const total=state.measure==='value'?data.signedValue:data.signedUnits;
 const points=data.months.map((m,i)=>`${16+i*268/Math.max(1,data.months.length-1)},${166-(state.measure==='value'?m.cumulativeValue:m.cumulativeUnits)/Math.max(1,benchmark)*144}`).join(' ');
 return `<div class="project-progress"><section class="progress-panel"><h2>${c(lang,'Monthly sales progress','月度销售进度')}</h2><p>${c(lang,'Select a month to inspect its units.','点击月份，查看对应房源。')}</p><div class="progress-bars" data-measure="${state.measure}" style="--month-count:${data.months.length}">${bars}</div></section><section class="progress-panel"><h2>${c(lang,'Cumulative progress','累计销售进度')}</h2><p>${state.measure==='value'?money(total):total} / ${state.measure==='value'?money(benchmark):benchmark} ${state.measure==='value'?'':c(lang,'units','套')}</p><svg class="progress-line" viewBox="0 0 300 190" role="img" aria-label="${c(lang,'Cumulative signed contracts over time','按月份累计的已签约记录')}"><path class="progress-reference" d="M16 22H284"/><path class="progress-baseline" d="M16 166H284"/><polyline class="progress-curve" points="${points}"/></svg><div class="progress-range"><span>${label(data.months[0].month)}</span><span>${label(data.months.at(-1).month)}</span></div></section></div>${state.month&&state.month!=='all'?`<p class="progress-selection">${c(lang,'Selected month','已选月份')}: ${label(state.month)} <button type="button" data-dashboard-action="month" data-value="${state.month}">${c(lang,'Clear month','清除月份筛选')}</button></p>`:''}`;
}
