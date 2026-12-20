import {renderSectionNavigation} from './section-navigation.mjs?v=16.5-visual-balance';
export {indicatorGeometry} from './section-navigation.mjs?v=16.5-visual-balance';
const labels={en:['Overview','Skills','Experience','Projects','Education'],zh:['总览','技能','工作经历','项目','教育']};
export function renderWorkNavigation(language='en',current=''){
 const locale=language==='zh'?'zh':'en';
 return renderSectionNavigation({language:locale,entries:['','skills','experience','projects','education'].map((id,i)=>({href:`#work${id?'/'+id:''}`,label:labels[locale][i]})),current:`#work${current?'/'+current:''}`,label:locale==='zh'?'职业篇章导航':'Work sections',className:'work-index'});
}
