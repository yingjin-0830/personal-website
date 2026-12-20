import {chartScrollPosition} from './work-chart-scroll.mjs?v=16.5-visual-balance';
import {renderDashboardContent} from './work-dashboard.mjs?v=20.2-refined-release';
import {transitionDashboard} from './work-dashboard-model.mjs?v=16.5-visual-balance';
import {createChartMotion} from './chart-motion.js?v=20.2-refined-release';
export function mountDashboard(root,language='en',initialSnapshots=[]){
 const controller=new AbortController();let disposed=false;
 const cleanups=[],snapshots=[];
 for(const [index,host] of [...root.querySelectorAll('[data-dashboard]')].entries()){
  const compact=host.hasAttribute('data-dashboard-compact');
  const motion=createChartMotion(host);let hasRendered=false;
  cleanups.push(()=>motion.destroy());
  let projects=[],state={view:'portfolio',project:'all',status:'all',measure:'units',month:'all',...initialSnapshots[index]?.state},unitsOpen=initialSnapshots[index]?.unitsOpen||false,floorOpen=initialSnapshots[index]?.floorOpen||false;
  let renderedProject=state.project,chartScroll={...initialSnapshots[index]?.chartScroll};
  const captureScroll=()=>{const chart=host.querySelector('.progress-bars');if(chart)chartScroll[renderedProject]=chart.scrollLeft;};
  snapshots.push(()=>{captureScroll();return {state:{...state},chartScroll:{...chartScroll},unitsOpen:host.querySelector('.dashboard-unit-details')?.open??unitsOpen,floorOpen:host.querySelector('.dashboard-floor-details')?.open??floorOpen};});
  const revealSelected=()=>{
   const chart=host.querySelector('.progress-bars'),selected=chart?.querySelector('[aria-pressed="true"]');
   if(!chart||!selected)return;
   const a=chart.getBoundingClientRect(),b=selected.getBoundingClientRect();
   chart.scrollLeft=chartScrollPosition(chart.scrollLeft,{width:chart.clientWidth,total:chart.scrollWidth},{left:b.left-a.left,width:b.width});
  };
  const chartResize=new ResizeObserver(()=>{if(!disposed)revealSelected();});chartResize.observe(host);
  cleanups.push(()=>chartResize.disconnect());
  const render=(focus)=>{
   const geometry=motion.capture();
   captureScroll();
   unitsOpen=host.querySelector('.dashboard-unit-details')?.open??unitsOpen;floorOpen=host.querySelector('.dashboard-floor-details')?.open??floorOpen;
   host.innerHTML=renderDashboardContent(projects,state,language,{compact});host.setAttribute('aria-busy','false');
   const details=host.querySelector('.dashboard-unit-details');if(details)details.open=unitsOpen;
   const floors=host.querySelector('.dashboard-floor-details');if(floors)floors.open=floorOpen;
   const chart=host.querySelector('.progress-bars');
   if(chart){
    chart.scrollLeft=chartScrollPosition(chartScroll[state.project],{width:chart.clientWidth,total:chart.scrollWidth});
    revealSelected();
   }
   renderedProject=state.project;
   if(hasRendered)motion.play(geometry);hasRendered=true;
   if(focus==='project')host.querySelector('[data-dashboard-project]')?.focus({preventScroll:true});
   else if(focus)[...host.querySelectorAll('[data-dashboard-action]')].find(el=>el.dataset.dashboardAction===focus.type&&el.dataset.value===focus.value)?.focus({preventScroll:true});
  };
  const onClick=event=>{
   const target=event.target.closest('[data-dashboard-action]');if(!target||!host.contains(target)||!projects.length)return;
   const action={type:target.dataset.dashboardAction,value:target.dataset.value};
   let focus=action;
   if(action.type==='availability')focus={type:'status',value:'all'};
   if(action.type==='status'&&action.value==='all')focus=state.view==='portfolio'?{type:'availability',value:'Available'}:{type:'status',value:state.status};
   state=transitionDashboard(state,action,projects);render(action.type==='project'?'project':focus);
  };
  const onChange=event=>{if(event.target.matches('[data-dashboard-project]')){state=transitionDashboard(state,{type:'project',value:event.target.value},projects);render('project');}};
  if(!compact){host.addEventListener('click',onClick);host.addEventListener('change',onChange);}
  cleanups.push(()=>{host.removeEventListener('click',onClick);host.removeEventListener('change',onChange);});
  fetch(new URL('../assets/work-sample/sample-data.json',import.meta.url),{signal:controller.signal}).then(response=>{if(!response.ok)throw Error('Sample unavailable');return response.json();}).then(data=>{if(disposed)return;projects=data;render();}).catch(error=>{
   if(disposed||error.name==='AbortError')return;
   host.setAttribute('aria-busy','false');host.innerHTML=`<p role="status">${language==='zh'?'演示暂时无法加载。':'The sample could not be loaded.'}</p>${compact?'':`<a class="text-link" href="https://yingjin-0830.github.io/sales-tracking-dashboard-sample/" target="_blank" rel="noopener noreferrer">${language==='zh'?'打开完整演示':'Open full demo'}</a>`}`;
  });
 }
 const dispose=()=>{disposed=true;controller.abort();cleanups.forEach(clean=>clean());};
 dispose.snapshot=()=>snapshots.map(capture=>capture());return dispose;
}
