export const STATUSES=Object.freeze([
 {key:'closed',name:'Closed',zh:'已交割',signed:true},
 {key:'confirmed',name:'Confirmed to Close',zh:'已确认交割',signed:true},
 {key:'executed',name:'Executed Contract',zh:'合同已签署',signed:true},
 {key:'out',name:'Contract Out',zh:'合同已发出'},
 {key:'reserved',name:'Reserved',zh:'已预订'},
 {key:'available',name:'Available',zh:'可售'}
]);
const signed=new Set(STATUSES.filter(s=>s.signed).map(s=>s.name));
export function summarizeUnits(projects,{project='all',status='all',measure='units',view='portfolio',month='all'}={}){
 const selected=projects.filter(p=>project==='all'||p.id===project);
 // Keep the inventory denominator independent of status and signing month.
 const inventoryUnits=selected.reduce((count,p)=>count+p.units.length,0);
 const rows=selected.flatMap(p=>p.units.filter(u=>(status==='all'||u.status===status)&&(month==='all'||u.contractSigned?.slice(0,7)===month)).map(u=>({...u,project:p.id,projectName:p.name})));
 const signedRows=rows.filter(u=>signed.has(u.status));
 const entries=view==='project'&&selected.length===1
  ? [...new Set(selected[0].units.map(u=>u.floor))].sort((a,b)=>a-b).map(f=>({id:String(f),name:String(f),units:rows.filter(u=>u.floor===f)}))
  : selected.map(p=>({id:p.id,name:p.name,inventory:p.units.length,units:rows.filter(u=>u.project===p.id)}));
 const groups=entries.map(p=>{
  const slices=STATUSES.map(s=>{const units=p.units.filter(u=>u.status===s.name);return {status:s.name,key:s.key,units:units.length,value:units.reduce((sum,u)=>sum+u.price,0)};});
  return {id:p.id,name:p.name,inventory:p.inventory,slices,total:slices.reduce((sum,s)=>sum+(measure==='value'?s.value:s.units),0)};
 });
 return {rows,groups,inventoryUnits,totalUnits:rows.length,totalValue:rows.reduce((s,u)=>s+u.price,0),signedUnits:signedRows.length,signedValue:signedRows.reduce((s,u)=>s+u.price,0)};
}
export function transitionDashboard(state,action,projects){
 const next={...state};
 if(action.type==='view'){
  next.view=action.value==='project'?'project':'portfolio';
  next.project=next.view==='portfolio'?'all':state.project!=='all'?state.project:projects[0]?.id||'all';
  next.month='all';
 }else if(action.type==='project'){
  next.project=projects.some(p=>p.id===action.value)?action.value:'all';
  next.view=next.project==='all'?'portfolio':'project';
  next.month='all';
 }else if(action.type==='availability'){
  next.status='Available';
  next.month='all';
  next.measure='units';
 }else if(action.type==='status'){
  const status=STATUSES.find(s=>s.name===action.value);
  next.status=status&&status.name!==state.status?status.name:'all';
  if(next.status!=='all'&&!status.signed)next.month='all';
 }
 else if(action.type==='measure')next.measure=['value','share'].includes(action.value)?action.value:'units';
 else if(action.type==='month')next.month=state.month===action.value||!/^\d{4}-(0[1-9]|1[0-2])$/.test(action.value)?'all':action.value;
 if(next.measure==='share'&&(next.status==='all'||next.view!=='portfolio'))next.measure='units';
 return next;
}
export function projectProgress(projects,{project='all',status='all',measure='units'}={}){
 const all=projects.filter(p=>project==='all'||p.id===project).flatMap(p=>p.units);
 const dated=all.filter(u=>signed.has(u.status)&&/^\d{4}-(0[1-9]|1[0-2])-\d{2}$/.test(u.contractSigned||''));
 const domain=dated.map(u=>{const [year,month]=u.contractSigned.split('-').map(Number);return year*12+month-1;});
 const filtered=dated.filter(u=>status==='all'||u.status===status);
 let cumulativeUnits=0,cumulativeValue=0;
 const months=[];
 if(domain.length)for(let index=Math.min(...domain),last=Math.max(...domain);index<=last;index++){
  const month=`${Math.floor(index/12)}-${String(index%12+1).padStart(2,'0')}`;
  const rows=filtered.filter(u=>u.contractSigned.slice(0,7)===month);
  const units=rows.length,value=rows.reduce((sum,u)=>sum+u.price,0);
  cumulativeUnits+=units;cumulativeValue+=value;
  const slices=STATUSES.filter(s=>s.signed).map(s=>{const matching=rows.filter(u=>u.status===s.name);return {key:s.key,name:s.name,units:matching.length,value:matching.reduce((sum,u)=>sum+u.price,0)};});
  months.push({month,units,value,slices,amount:measure==='value'?value:units,cumulativeUnits,cumulativeValue});
 }
 return {months,allUnits:all.length,allValue:all.reduce((sum,u)=>sum+u.price,0),signedUnits:cumulativeUnits,signedValue:cumulativeValue};
}
