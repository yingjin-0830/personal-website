import {STATUSES,summarizeUnits} from './work-dashboard-model.mjs?v=16.5-visual-balance';
import {renderProjectProgress} from './work-progress.mjs?v=20.2-refined-release';
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const c=(lang,en,zh)=>lang==='zh'?zh:en;
const demo='https://yingjin-0830.github.io/sales-tracking-dashboard-sample/';
const preciseMoney=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',notation:'compact',maximumFractionDigits:2});
const rate=(units,total)=>total?(units/total*100).toFixed(1)+'%':'—';

function renderSummary(s,status,lang,compact){
 const count=status?s.totalUnits:s.signedUnits;
 const countLabel=status?c(lang,status.name,status.zh):c(lang,'Signed units','已签约房源');
 const valueLabel=status?c(lang,'Total value','房源总金额'):c(lang,'Signed value','已签约金额');
 const value=status?preciseMoney.format(s.totalValue):money(s.signedValue);
 const share=rate(count,s.inventoryUnits);
 return `<dl class="dashboard-summary">
  <div class="dashboard-demo-note"><dt class="sr-only">${c(lang,'Data','数据')}</dt><dd>${c(lang,'Illustrative demo','演示数据')}</dd></div>
  <div><dt>${countLabel}</dt><dd>${count}<span> / ${s.inventoryUnits}</span></dd>
   ${compact?'':`<dd class="dashboard-rate">${c(lang,share+' of inventory','占全部房源 '+share)}</dd>`}
  </div>
  <div><dt>${valueLabel}</dt><dd>${value}</dd></div>
 </dl>`;
}

function availabilityNote(groups,lang){
 const stats=groups.map(group=>({
  name:group.name,units:group.slices.find(slice=>slice.key==='available').units,total:group.inventory
 })).filter(item=>item.units);
 if(stats.length<2)return '';
 const most=stats.reduce((a,b)=>a.units>=b.units?a:b);
 const highest=stats.reduce((a,b)=>a.units/a.total>=b.units/b.total?a:b);
 const share=rate(highest.units,highest.total);
 return `<p class="dashboard-insight">${esc(c(lang,
  `${most.name} has the most available units (${most.units}). ${highest.name} has the highest availability rate (${share}).`,
  `${most.name} 的可售房源最多，共 ${most.units} 套。${highest.name} 的可售比例最高，达到 ${share}。`))}</p>`;
}
const money=value=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',notation:'compact',maximumFractionDigits:1}).format(value);
export function renderDashboard(language='en',{compact=false}={}){
 return `<div class="dashboard${compact?' dashboard--compact':''}" data-dashboard${compact?' data-dashboard-compact':''} aria-busy="true"><p class="dashboard-loading" role="status">${c(language,'Loading illustrative sample…','正在加载演示数据…')}</p></div>`;
}
export function renderDashboardContent(projects,state,lang='en',{compact=false}={}){
 const s=summarizeUnits(projects,state),max=Math.max(1,...s.groups.map(g=>g.total));
 const action=(type,value,label,active)=>`<button type="button" data-dashboard-action="${type}" data-value="${value}" aria-pressed="${active}">${label}</button>`;
 const toolbar=compact?'':`<div class="dashboard-toolbar"><div class="dashboard-views" role="group" aria-label="${c(lang,'Dashboard view','仪表盘视图')}">${action('view','portfolio',c(lang,'Portfolio','项目总览'),state.view==='portfolio')}${action('view','project',c(lang,'One project','单个项目'),state.view==='project')}</div><div class="dashboard-controls"><label><span class="sr-only">${c(lang,'Select project','选择项目')}</span><select data-dashboard-project><option value="all">${c(lang,'All projects','全部项目')}</option>${projects.map(p=>`<option value="${p.id}"${state.project===p.id?' selected':''}>${esc(p.name)}</option>`).join('')}</select></label><a href="${demo}" target="_blank" rel="noopener noreferrer">${c(lang,'Full view','完整演示')}</a></div></div>`;
 const status=STATUSES.find(item=>item.name===state.status);
 const summary=renderSummary(s,status,lang,compact);
 const insight=status?.key==='available'&&state.view==='portfolio'&&state.project==='all'&&!compact
  ? availabilityNote(s.groups,lang):'';
 const legend=compact?'':`<div class="dashboard-legend" role="group" aria-label="${c(lang,'Filter by sales status','按销售状态筛选')}">${STATUSES.map(status=>`<button type="button" class="dashboard-legend-item${state.status!=='all'&&state.status!==status.name?' is-dimmed':''}" data-dashboard-action="status" data-value="${status.name}" aria-pressed="${state.status===status.name}"><span class="status-dot status-${status.key}" aria-hidden="true"></span>${c(lang,status.name,status.zh)}</button>`).join('')}</div>`;
 const portfolio=state.view==='portfolio';
 const shortcut=status
  ? `<button type="button" data-dashboard-action="status" data-value="all">${c(lang,'All statuses','全部状态')}</button>`
  : portfolio?`<button type="button" data-dashboard-action="availability" data-value="Available">${c(lang,'Compare availability','比较可售房源')}</button>`:'';
 const measures=compact?'':`<div class="dashboard-comparison">
  <div class="dashboard-measure" role="group" aria-label="${c(lang,'Measure','统计口径')}">
   ${action('measure','units',c(lang,'Units','数量'),state.measure==='units')}
   ${action('measure','value',c(lang,'Value','金额'),state.measure==='value')}
   ${portfolio&&status?action('measure','share',c(lang,'Share','占比'),state.measure==='share'):''}
  </div>
  ${shortcut}
 </div>`;
 const rows=s.groups.map(group=>{
  const name=state.view==='project'?c(lang,`Floor ${group.name}`,`${group.name} 层`):group.name;
  const byShare=state.measure==='share';
  const scale=byShare?Math.max(1,group.inventory):max;
  const format=amount=>byShare?rate(amount,group.inventory):state.measure==='value'?money(amount):amount;
  const amount=slice=>state.measure==='value'?slice.value:slice.units;
  const sliceLabel=slice=>c(lang,slice.status,STATUSES.find(st=>st.name===slice.status).zh)+': '+format(amount(slice));
  const description=group.slices.filter(slice=>slice.units||slice.status===state.status).map(sliceLabel).join(', ');
  const tag=!compact?(state.view==='project'?'summary':'button'):'div';
  const row=`<${tag} class="dashboard-row"${tag==='button'?` type="button" data-dashboard-action="project" data-value="${group.id}"`:''} ${tag==='div'?'role="img" ':''}aria-label="${esc(name+': '+(description||'0'))}"><span class="dashboard-row-name">${esc(name)}</span><span class="dashboard-track" aria-hidden="true">${group.slices.map(slice=>`<span class="dashboard-segment status-${slice.key}" data-chart-motion="${esc(`${state.view}:${state.view==='project'?state.project+':':''}${group.id}:${slice.key}`)}" data-chart-dimension="width" style="--segment-width:${(amount(slice)/scale*100).toFixed(5)}%" title="${esc(sliceLabel(slice))}"></span>`).join('')}</span>${compact?'':`<span class="dashboard-row-total" aria-hidden="true">${format(group.total)}</span>`}</${tag}>`;
  return tag==='summary'?`<details class="dashboard-floor">${row}<dl class="dashboard-floor-values">${group.slices.map(slice=>`<div><dt>${c(lang,slice.status,STATUSES.find(st=>st.name===slice.status).zh)}</dt><dd>${state.measure==='value'?money(slice.value):slice.units}</dd></div>`).join('')}</dl></details>`:row;
 }).join('');
 const details=compact?'':`<details class="dashboard-unit-details"><summary>${c(lang,'View matched units','查看筛选明细')} <span>(${s.totalUnits})</span></summary><p class="dashboard-table-note">${c(lang,`Showing ${Math.min(25,s.rows.length)} of ${s.rows.length} matched units. Full data is available in the original demo.`,`显示 ${s.rows.length} 条匹配结果中的前 ${Math.min(25,s.rows.length)} 条；完整数据可在原始演示中查看。`)}</p><div class="dashboard-table-wrap" tabindex="0" role="region" aria-label="${c(lang,'Matched unit records','匹配的房源明细')}"><table><thead><tr>${[c(lang,'Project','项目'),c(lang,'Unit','房源'),c(lang,'Status','状态'),c(lang,'Price','金额')].map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead><tbody>${s.rows.slice(0,25).map(u=>`<tr><td>${esc(u.projectName)}</td><td>${esc(u.unit)}</td><td>${c(lang,u.status,STATUSES.find(st=>st.name===u.status)?.zh||u.status)}</td><td>${money(u.price)}</td></tr>`).join('')}</tbody></table></div></details>`;
 const byFloor=state.view==='project';
 const groupLabel=byFloor?c(lang,'Sales status by floor','按楼层查看销售状态'):state.measure==='share'
  ? c(lang,'Share of each project’s inventory','占各项目房源总数的比例')
  : c(lang,'Sales status by project','各项目销售状态');
 const bars=`<div class="dashboard-rows" role="group" aria-label="${groupLabel}">${rows}</div>`;
 // Unsigned inventory has no signing date. Show floors directly.
 const chart=!byFloor?bars:status&&!status.signed
  ? `<p class="dashboard-chart-label">${groupLabel}</p>${bars}`
  : `${renderProjectProgress(projects,state,lang)}<details class="dashboard-floor-details"><summary>${groupLabel}</summary>${bars}</details>`;
 const announcement=status
  ? c(lang,`${status.name} · ${s.totalUnits} of ${s.inventoryUnits} units, ${preciseMoney.format(s.totalValue)}`,`${status.zh} · 共 ${s.inventoryUnits} 套，筛选出 ${s.totalUnits} 套，合计 ${preciseMoney.format(s.totalValue)}`)
  : c(lang,`${s.totalUnits} units, ${s.signedUnits} signed.`,`${s.totalUnits} 套房源，${s.signedUnits} 套已签约。`);
 return `${toolbar}<div class="dashboard-layout">${summary}<div class="dashboard-chart">${legend}${measures}${chart}${insight}${!s.totalUnits?`<p class="dashboard-empty" role="status">${c(lang,'No units match this selection.','当前筛选没有匹配的房源。')}</p>`:''}<p class="dashboard-caption">${c(lang,'Illustrative data · recreated from my sales-tracking workflow.','演示数据 · 根据我的销售追踪工作流程重建。')}</p></div></div>${details}<p class="sr-only" role="status" aria-live="polite">${announcement}</p>`;
}
