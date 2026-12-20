(()=>{
 const e=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function messages(language){return {t:(key,vars)=>window.YingI18n.translate(key,language,vars),l:value=>window.YingI18n.localize(value,language)};}
 function topicCards(language){
  const {t,l}=messages(language);
  return Object.entries(window.YingContent.topics).map(([id,value],i)=>{const topic=l(value);return `<button class="floating-topic" data-topic="${id}" style="--order:${i}" aria-label="${e(t('chooseMagnet',{place:topic.title}))}"><span class="floating-topic-inner"><span class="object-art" aria-hidden="true"></span><span class="sr-only">${e(topic.title)}</span></span></button>`;}).join('');
 }
 function topicBody(id,language){
  const {t,l}=messages(language),topic=l(window.YingContent.topics[id]);
  const portrait=`<div class="themed-portrait" data-theme="${id}" role="img" aria-label="${e(t('topicPortrait',{topic:topic.title}))}"><span class="theme-pose theme-pose-calm"></span><span class="theme-pose theme-pose-active"></span><span class="portrait-caption" aria-hidden="true">YING / ${e(topic.title.toUpperCase())}</span></div>`;
  return `<div class="place-story topic-story">${portrait}<div class="topic-prose"><p class="micro">${e(topic.label)}</p><h2 id="detail-title">${e(topic.title)}</h2><p class="detail-lead">${e(topic.lead)}</p><div class="place-notes">${topic.sections.map(section=>`<h3>${e(section.title)}</h3><p>${e(section.text)}</p>`).join('')}</div>${id==='travel'?`<button class="travel-collection-action" data-travel-collection>${t('viewTravel')} <span aria-hidden="true">+</span></button>`:''}</div></div>`;
 }
 function placeBody(id,language){
  const {t,l}=messages(language),p=l(window.YingContent.places[id]);
  return `<div class="place-story"><div class="place-art">${window.YingMagnets.svg(id)}</div><div><h2 id="detail-title">${e(p.title)}</h2><p class="detail-lead">${e(p.line)}</p><div class="place-notes"><h3>${t(p.locked?'explorationKicker':'placeLocation')}</h3><p>${e(p.region)}</p><h3>${t(p.locked?'explorationNote':'magnetDescription')}</h3><p>${e(p.description)}</p></div></div></div>`;
 }
 window.YingPersonalView={topicCards,topicBody,placeBody};
})();
