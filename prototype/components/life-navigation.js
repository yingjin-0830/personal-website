import {mountSectionNavigation} from './section-navigation.js?v=16.5-visual-balance';
import {activeLifeChapter} from './life-navigation.mjs?v=18.2-strawberry-bar';
export function mountLifeNavigation(root){
 const navigation=mountSectionNavigation(root),sections=[...root.querySelectorAll('.life-block')],nav=root.querySelector('.life-index');
 if(!sections.length||!nav)return navigation;
 let frame=0,disposed=false;
 const update=()=>{
  frame=0;if(disposed)return;
  const line=Math.min(innerHeight/2,nav.getBoundingClientRect().bottom+innerHeight*.18);
  const active=activeLifeChapter(sections.map(section=>({id:section.id,top:section.getBoundingClientRect().top})),line,{atEnd:scrollY+innerHeight>=document.documentElement.scrollHeight-1});
  if(active)navigation.select(`#life/${active}`);
 };
 const queue=()=>{if(!frame)frame=requestAnimationFrame(update);};
 window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);
 const observer=new ResizeObserver(queue);observer.observe(root.querySelector('.life-list'));
 return()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);navigation();};
}
