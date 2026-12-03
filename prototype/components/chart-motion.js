/* Animate painted bar geometry only; the rendered values and controls stay current. */
export function createChartMotion(host){
 const preference=matchMedia('(prefers-reduced-motion: reduce)'),animations=new Set();let disposed=false;
 const cancel=()=>{animations.forEach(animation=>animation.cancel());animations.clear();};
 const track=animation=>{animations.add(animation);animation.finished.then(()=>animations.delete(animation),()=>animations.delete(animation));};
 const reduced=()=>{if(preference.matches)animations.forEach(animation=>animation.finish());};
 preference.addEventListener('change',reduced);
 return{
  capture(){
   const snapshot=new Map();if(disposed)return snapshot;
   for(const mark of host.querySelectorAll('[data-chart-motion]')){
    const dimension=mark.dataset.chartDimension;if(!['width','height'].includes(dimension))continue;
    snapshot.set(mark.dataset.chartMotion,{dimension,value:parseFloat(getComputedStyle(mark)[dimension])||0});
   }
   [...host.querySelectorAll('.progress-curve')].forEach((curve,index)=>snapshot.set(`curve:${index}`,{points:curve.getAttribute('points')}));
   cancel();return snapshot;
  },
  play(snapshot){
   if(disposed)return;cancel();if(preference.matches)return;
   const css=getComputedStyle(document.documentElement),duration=parseFloat(css.getPropertyValue('--duration-fast'))||0;
   if(!duration)return;const options={duration,easing:css.getPropertyValue('--ease').trim()};
   const targets=[];
   for(const mark of host.querySelectorAll('[data-chart-motion]')){
    const dimension=mark.dataset.chartDimension;if(!['width','height'].includes(dimension))continue;
    const target=mark.getBoundingClientRect()[dimension],previous=snapshot.get(mark.dataset.chartMotion),from=previous?.dimension===dimension?previous.value:0;
    if(Math.abs(from-target)>=.5)targets.push({mark,dimension,target,from});
   }
   for(const {mark,dimension,target,from} of targets){
    try{track(mark.animate([{[dimension]:`${from}px`},{[dimension]:`${target}px`}],options));}catch{}
   }
   for(const [index,curve] of [...host.querySelectorAll('.progress-curve')].entries()){
    if(snapshot.get(`curve:${index}`)?.points===curve.getAttribute('points'))continue;
    try{track(curve.animate([{opacity:parseFloat(css.getPropertyValue('--image-reveal-opacity'))},{opacity:1}],options));}catch{}
   }
  },
  destroy(){disposed=true;cancel();preference.removeEventListener('change',reduced);}
 };
}
