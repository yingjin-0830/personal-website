const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function renderSectionNavigation({entries,current,label,language='en',className='',currentType='page'}){
 const active=entries.some(e=>e.href===current)?current:entries[0]?.href;
 const earlier=language==='zh'?'向左浏览章节':'Show earlier sections';
 const later=language==='zh'?'向右浏览章节':'Show more sections';
 return `<nav class="section-nav ${className}" aria-label="${esc(label)}" data-current-type="${currentType}">
  <button type="button" class="section-step" data-step="-1" aria-label="${earlier}" hidden></button>
  <div class="section-nav-scroll"><div class="section-nav-track"><span class="section-nav-indicator" aria-hidden="true"></span>${entries.map(entry=>`<a href="${esc(entry.href)}"${entry.href===active?` aria-current="${currentType}"`:''}>${esc(entry.label)}</a>`).join('')}</div></div>
  <button type="button" class="section-step" data-step="1" aria-label="${later}" hidden></button>
 </nav>`;
}
export function indicatorGeometry(track,item){
 if(!track||!item||!Number.isFinite(item.width)||item.width<=0)return null;
 return {left:item.left-track.left,width:item.width};
}
