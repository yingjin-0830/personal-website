import {mountLifeNavigation} from './components/life-navigation.js?v=18.2-strawberry-bar';
import './editorial-content.js?v=17.0-project-gallery';
import './i18n.js?v=17.0-project-gallery';
import './magnet-art.js';
import { renderHome, mountHome } from './home.js?v=20.2-refined-release';
import { renderWork } from './components/work.js?v=20.2-refined-release';
import { renderWorkCase } from './components/work-case.mjs?v=20.2-refined-release';
import { mountWork } from './components/work-interactions.js?v=20.2-refined-release';
import {captureWorkNavigation} from './components/work-navigation.js?v=16.5-visual-balance';
import { renderLife, renderTravelCollection, renderLifeDetail } from './components/life.js?v=20.2-refined-release';
import { mountLife } from './components/life-interactions.js?v=20.2-refined-release';
import {createDetailMotion} from './components/detail-motion.js?v=20.2-refined-release';
import { renderHeader, renderFooter, syncModeLabel } from './components/site-chrome.js?v=16.5-visual-balance';
import { reducedMotion } from './components/typewriter.js?v=16.5-visual-balance';
import {createReadingMemory} from './components/reading-state.mjs?v=16.5-visual-balance';
import { parseRoute, routeKey } from './components/routes.mjs?v=16.5-visual-balance';

const $ = selector => document.querySelector(selector);
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let language = 'en';
try { language = window.YingI18n.normalizeLocale(localStorage.getItem('ying-language')); } catch {}
const copy = (en, zh) => language === 'zh' ? zh : en;
const t = (key, variables) => window.YingI18n.translate(key, language, variables);
const localize = value => window.YingI18n.localize(value, language);
let current = null, dispose = () => {}, previousFocus = null;
const readingMemory=createReadingMemory();
let currentEntry=null,entrySequence=0;
if('scrollRestoration' in history)history.scrollRestoration='manual';
function historyEntry(){
 let key=history.state?.yingEntry;
 if(!key||history.state?.yingHash!==location.hash){key=Date.now().toString(36)+'-'+(++entrySequence);history.replaceState({...history.state,yingEntry:key,yingHash:location.hash},'',location.href);}
 return key;
}
const main = $('#main'), dialog = $('#detail');
const detailMotion=createDetailMotion(dialog);

function updateChrome(home) {
  $('#site-header').innerHTML = renderHeader(language, home);
  $('#site-footer').innerHTML = renderFooter(language);
  syncModeLabel(language);
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  $('.skip-link').textContent = copy('Skip to content','跳至正文');
  $('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
}
function pageHeading(page) {
  const work = page === 'work';
  return `<header class="page-header"><p class="kicker">${work ? copy('Professional','职业篇章') : copy('Personal','生活篇章')}</p><h1 class="page-title" tabindex="-1">${work ? 'WORK' : 'LIFE'}<span class="accent-period">.</span></h1>${work?`<p class="accent-line">${copy('Applied AI. Grounded in business.','AI 应用，落在业务里。')}</p>`:`<details class="life-intro-story"><summary class="accent-line">${copy('A curious life, still unfolding.','保持好奇，持续展开。')}</summary><p class="life-intro">${copy('A few current interests, with room for whatever comes next.','一些当下的热爱，和更多尚未遇见的可能。')}</p></details>`}</header>`;
}
function goToAnchor(anchor, { instant = false } = {}) {
  if (!anchor) { window.scrollTo({ top: 0, behavior: 'instant' }); return; }
  const target = document.getElementById(anchor);
  target?.querySelector('h2[tabindex],h3[tabindex]')?.focus({preventScroll:true});
  target?.scrollIntoView({ block: 'start', behavior: instant || reducedMotion() ? 'instant' : 'smooth' });
}
function renderRoute({ force = false, focus = false } = {}) {
  const next = parseRoute(location.hash),nextEntry=historyEntry();
  document.documentElement.dataset.page=next.page;
  document.documentElement.dataset.workspace=next.project?'wide':'default';
  previousFocus=null;detailMotion.navigate();
  if(current)readingMemory.save(currentEntry,routeKey(current),window.scrollY);
  const changed = !current || routeKey(next) !== routeKey(current) || force;
  if (changed) {
    const snapshot=force&&next.page==='work'&&current&&routeKey(current)===routeKey(next)?dispose.snapshot?.():undefined;
    const previousNavigation=!force&&current?.page==='work'&&next.page==='work'?captureWorkNavigation(main):null;
    dispose(); dispose = () => {};
    updateChrome(next.page === 'home');
    document.body.dataset.page = next.page;
    if (next.page === 'home') {
      main.innerHTML = renderHome(language);
      dispose = mountHome(main, language);
    } else {
      const body = next.page === 'work' ? next.project ? renderWorkCase(language) : renderWork(language,pageHeading('work'),next.section) : next.collection ? renderTravelCollection(language) : pageHeading('life') + renderLife(language,next.anchor);
      main.innerHTML = `<div class="page content-frame">${body}</div>`;
      const disposeLifeNav=next.page==='life'?mountLifeNavigation(main):()=>{};
      const disposeLife = next.page === 'life' && !next.collection ? mountLife(main, language) : () => {};
      const disposeWork = next.page === 'work' ? mountWork(main, language,snapshot,previousNavigation) : () => {};
      dispose = () => { disposeLifeNav(); disposeLife(); disposeWork(); };
      dispose.snapshot=disposeWork.snapshot;
    }
    main.classList.remove('page-enter'); void main.offsetWidth; main.classList.add('page-enter');
    if (focus) main.focus({ preventScroll: true });
  }
  current = next;currentEntry=nextEntry;
  document.title = `Ying Jin — ${next.page === 'home' ? 'Work & Life' : next.collection ? copy('The Travel Collection','旅行收藏') : next.project ? copy('Sales Tracking Case','销售追踪系统案例') : next.page === 'work' ? copy('Work','职业篇章') : copy('Life','生活篇章')}`;
  requestAnimationFrame(() => {
    const destination=readingMemory.restore({entry:nextEntry,route:routeKey(next),anchor:next.anchor,section:next.section,work:next.page==='work',collection:next.collection});
    if(destination.anchor)goToAnchor(destination.anchor,{instant:changed});
    else window.scrollTo({top:destination.top,behavior:'instant'});
    if(focus&&next.page==='work'&&!(destination.anchor&&next.anchor!==next.section))main.querySelector('h1')?.focus({preventScroll:true});
  });
  $('#status').textContent = copy(`Opened ${next.page === 'home' ? 'home' : next.page}`, `已打开${next.page === 'home' ? '封面' : next.page === 'work' ? '职业篇章' : '生活篇章'}`);
}
function experienceBody(id) {
  const item = localize(window.YingContent.experiences[id]);
  return `<p class="kicker">${escapeHTML(item.organization)}</p><h2 id="detail-title">${escapeHTML(item.title)}<span class="accent-period">.</span></h2><p class="detail-meta">${escapeHTML([item.dates,item.location].filter(Boolean).join(' · '))}</p><p>${escapeHTML(item.lead)}</p><div class="detail-chips">${item.chips.map(c=>`<span>${escapeHTML(c)}</span>`).join('')}</div>${item.stats ? `<div class="detail-stats">${item.stats.map(s=>`<div><strong>${escapeHTML(s.value)}</strong><span>${escapeHTML(s.label)}</span></div>`).join('')}</div>` : ''}${item.sections.map(s=>`<section><h3>${escapeHTML(s.title)}</h3>${s.text?`<p>${escapeHTML(s.text)}</p>`:''}${s.items?`<ul>${s.items.map(i=>`<li>${escapeHTML(i)}</li>`).join('')}</ul>`:''}</section>`).join('')}${item.website?`<a class="text-link" href="${escapeHTML(item.website)}" target="_blank" rel="noopener noreferrer">${t('companyWebsite')}</a>`:''}`;
}
function placeBody(id) {
  const place = localize(window.YingContent.places[id]);
  return `<article class="place-detail"><div class="place-detail-art" data-detail-object aria-hidden="true">${window.YingMagnets.svg(id)}</div><div><p class="kicker">${escapeHTML(place.region)}</p><h2 id="detail-title">${escapeHTML(place.title)}<span class="accent-period">.</span></h2><p>${escapeHTML(place.line)}</p><p>${escapeHTML(place.description)}</p>${place.locked?'':`<p class="muted">${t('topicContentNote')}</p>`}</div></article>`;
}
function openDialog(kind, id, trigger) {
  const lifeBody = kind === 'life' ? renderLifeDetail(...id.split(':'), language) : null;
  if (kind === 'life' && !lifeBody) return;
  detailMotion.reset();
  previousFocus = trigger; dialog.dataset.kind = kind;
  $('#resume-save').hidden = kind !== 'resume';
  $('#resume-save').textContent = copy('Download','下载');
  $('[data-close-detail]').textContent = copy('Close','关闭');
  $('#detail-kicker').textContent = kind === 'resume' ? copy('Resume','简历') : kind === 'place' ? copy('Travel collection','旅行收藏') : kind === 'life' ? copy('Life, in the details','生活里的细节') : copy('Selected work','职业篇章');
  $('#detail-content').innerHTML = kind === 'resume' ? `<h2 id="detail-title" class="sr-only">${t('resumePreview')}</h2><a class="text-link resume-open" href="assets/docs/Ying-Jin-Resume.pdf" target="_blank" rel="noopener noreferrer">${copy('Open PDF','打开 PDF')}</a><a class="resume-document" href="assets/docs/Ying-Jin-Resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="${t('resumeOpen')}"><img src="assets/docs/Ying-Jin-Resume-preview.webp" width="1323" height="1871" alt="${t('resumePreview')}"></a>` : kind === 'place' ? placeBody(id) : kind === 'life' ? lifeBody : experienceBody(id);
  $('#detail-content').querySelectorAll('img').forEach(image=>image.loading='eager');
  if (!dialog.open) dialog.showModal();
  const shell=$('.dialog-shell');shell.scrollTop=0;shell.classList.remove('page-enter');
  $('[data-close-detail]').focus({ preventScroll: true });
  if(kind!=='resume')detailMotion.open(trigger);
  if(kind==='resume'){void shell.offsetWidth;shell.classList.add('page-enter');}
}
function closeDialog(){if(dialog.open)detailMotion.close(()=>dialog.close());}
function toggleMode() {
  const next = document.documentElement.dataset.mode === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.mode = next;
  try { localStorage.setItem('yj-mode',next); } catch {}
  syncModeLabel(language);
  $('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
}
document.addEventListener('click', event => {
  const target = event.target.closest('a,button'); if (!target) return;
  if (target.matches('.skip-link')) { event.preventDefault(); main.focus({preventScroll:true}); main.scrollIntoView({block:'start',behavior:'instant'}); }
  else if (target.matches('a[href^="#life/"],a[href^="#work/"]') && target.getAttribute('href') === location.hash) { event.preventDefault(); const route=parseRoute(location.hash); if(route.section===route.anchor)window.scrollTo({top:0,behavior:reducedMotion()?'instant':'smooth'});else goToAnchor(route.anchor); }
  else if (target.matches('[data-mode-toggle]')) toggleMode();
  else if (target.matches('[data-language-toggle]')) {
    const scroll = window.scrollY;
    language = language === 'en' ? 'zh' : 'en';
    try { localStorage.setItem('ying-language',language); } catch {}
    renderRoute({ force: true });
    requestAnimationFrame(() => { window.scrollTo({ top: scroll, behavior:'instant' }); document.querySelector('[data-language-toggle]')?.focus({preventScroll:true}); });
  } else if (target.matches('[data-resume]')) { event.preventDefault(); openDialog('resume', null, target); }
  else if (target.matches('[data-close-detail]')) closeDialog();
  else if (target.matches('[data-experience]')) openDialog('experience',target.dataset.experience,target);
  else if (target.matches('[data-life-object]')) openDialog('life',target.dataset.lifeObject,target);
  else if (target.matches('[data-place]')) openDialog('place',target.dataset.place,target);
});
dialog.addEventListener('cancel',event=>{event.preventDefault();closeDialog();});
dialog.addEventListener('close', () => { if(!detailMotion.closed())return;previousFocus?.isConnected && previousFocus.focus({ preventScroll:true });previousFocus=null; });
dialog.addEventListener('click', event => { const box = dialog.getBoundingClientRect(); if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) closeDialog(); });
window.addEventListener('hashchange', () => renderRoute({ focus: true }));
window.addEventListener('storage', event => { if (event.key === 'yj-mode' && ['dark','light'].includes(event.newValue)) { document.documentElement.dataset.mode = event.newValue; syncModeLabel(language); } });
renderRoute();
