import {LIFE_CHAPTERS,local} from './life-content.mjs?v=21.2-field-notes';
import {renderSectionNavigation} from './section-navigation.mjs?v=16.5-visual-balance';
export function renderLifeNavigation(lang='en',current='coffee'){
 return renderSectionNavigation({language:lang,entries:LIFE_CHAPTERS.map(chapter=>({href:`#life/${chapter.id}`,label:local(chapter.title,lang)})),current:`#life/${current}`,label:lang==='zh'?'生活篇章':'Life chapters',className:'life-index',currentType:'location'});
}
export function activeLifeChapter(sections,line,{atEnd=false}={}){
 if(!sections.length)return null;
 if(atEnd)return sections.at(-1).id;
 let current=sections[0].id;
 for(const section of sections){if(section.top>line)break;current=section.id;}
 return current;
}
