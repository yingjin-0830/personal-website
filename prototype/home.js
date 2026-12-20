import { tileGeometry, magnification, ARC, PHONE_ARC } from './components/arc-model.mjs?v=22.0-portfolio';
import { typewriter, reducedMotion } from './components/typewriter.js';

const ns = 'http://www.w3.org/2000/svg';
const artRoot = 'assets/illustrations/cover-approved';
export const HOME_TILES = [
  { name: 'skills', art: 'data-analytics', title: 'Skills', zh: '技能', subtitle: 'Applied AI · Analytics · Business thinking', subtitleZh: 'AI 应用 · 数据分析 · 商业思考', href: '#work/skills' },
  { name: 'experience', art: 'sales-marketing-presentation', title: 'Experience', zh: '工作经历', subtitle: 'Roles, decisions & contribution', subtitleZh: '职业经历、业务判断与贡献', href: '#work/experience' },
  { name: 'projects', art: 'sales-marketing', title: 'Projects', zh: '项目', subtitle: 'Working tools & analytical studies', subtitleZh: '业务工具与分析项目', href: '#work/projects' },
  { name: 'education', title: 'Education', zh: '教育', subtitle: 'Duke Fuqua · MQM', subtitleZh: 'Duke Fuqua · MQM', href: '#work/education' },
  { name: 'coffee', title: 'Coffee', zh: '咖啡与饮品', subtitle: 'A ritual, a little curiosity', subtitleZh: '日常仪式与好奇心', href: '#life/coffee' },
  { name: 'cooking', title: 'Cooking', zh: '料理', subtitle: 'A little room to experiment', subtitleZh: '在厨房里，留一点实验的空间', href: '#life/cooking' },
  { name: 'photography', art: 'photography-seated', title: 'Photography', zh: '摄影', subtitle: 'Light, streets & everyday details', subtitleZh: '光影、街道与日常细节', href: '#life/photography' },
  { name: 'travel', title: 'Travel', zh: '旅行', subtitle: 'The world, one place at a time', subtitleZh: '一点一点，解锁世界', href: '#life/travel' }
];
const make = (tag, attributes = {}) => { const el = document.createElementNS(ns, tag); for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value); return el; };

export function renderHome(language = 'en') {
  const zh = language === 'zh',positioning=zh?'我把销售数据做成<span>团队用得上的工具。</span>':'I turn sales data into tools teams use.';
  const lifeTitle=zh?'我的探索':'What I explore';
  const workName=zh?'我的工作 — 职业篇章与工作总览':'What I do — Professional / Work overview',lifeName=`${lifeTitle} — ${zh?'生活篇章与生活总览':'Personal / Life overview'}`;
  const chapters=(items,label)=>`<nav aria-label="${label}">${items.map(tile=>`<a href="${tile.href}" data-home-chapter="${tile.name}">${zh?tile.zh:tile.title}</a>`).join('')}</nav>`;
  return `<section class="home-stage" id="home-stage" data-side="none" aria-labelledby="home-title"><h1 id="home-title" class="sr-only">Ying Jin.</h1>

  <div class="arc-wrap"><nav class="mobile-corners" aria-label="${zh?'工作与生活':'Work and Life'}"><a class="mobile-pro" href="#work" aria-label="${workName}"><span class="kicker">${zh?'职业篇章':'Professional'}</span><strong>${zh?'我的工作':'What I do'}</strong></a><a class="mobile-per" href="#life" aria-label="${lifeName}"><span class="kicker">${zh?'生活篇章':'Personal'}</span><strong>${lifeTitle}</strong></a></nav><svg class="home-svg" viewBox="0 0 1200 840" role="group" aria-label="${zh?'选择职业或生活篇章。':'Choose a professional or personal chapter.'}"><defs id="arc-clips"></defs>
  <g class="arc-label arc-label-pro" aria-hidden="true"><text class="arc-kicker" x="24" y="78">${zh?'职业篇章':'PROFESSIONAL'}</text><text class="arc-label-title" x="22" y="122">${zh?'← 我的工作':'← What I do'}</text></g>
  <g class="arc-label arc-label-per" aria-hidden="true"><text class="arc-kicker" x="1176" y="78" text-anchor="end">${zh?'生活篇章':'PERSONAL'}</text><text class="arc-label-title" x="1178" y="122" text-anchor="end">${lifeTitle} →</text></g>
  <text class="home-greeting" x="600" y="262" text-anchor="middle" id="home-greeting"></text><g aria-hidden="true"><text class="home-name" x="600" y="392" text-anchor="middle">YING</text><text class="home-name" x="600" y="520" text-anchor="middle">JIN<tspan class="accent-period">.</tspan></text></g><g id="arc-tiles"></g><g id="arc-figures" aria-hidden="true" pointer-events="none"></g></svg>
  <div class="home-identity"><p class="home-role">${zh?'市场分析师 · 纽约':'Marketing Analyst · New York'}</p><p class="home-positioning">${positioning}</p></div>
  <div class="arc-tooltip" role="tooltip" id="arc-tooltip" hidden></div></div>
  <div class="home-chapters">${chapters(HOME_TILES.slice(0,4),zh?'职业主题':'Professional chapters')}${chapters(HOME_TILES.slice(4),zh?'生活主题':'Personal chapters')}</div></section>`;
}

export function mountHome(root, language = 'en') {
  const stage = root.querySelector('#home-stage'), svg = root.querySelector('.home-svg');
  const defs = root.querySelector('#arc-clips'), tiles = root.querySelector('#arc-tiles'), figures = root.querySelector('#arc-figures'), tooltip = root.querySelector('#arc-tooltip');
  const cleanup = [], entries = [];
  const listen = (el, name, fn, options) => { el.addEventListener(name, fn, options); cleanup.push(() => el.removeEventListener(name, fn, options)); };
  const zh = language === 'zh';
  const phone = matchMedia('(max-width: 700px)');
  const sideAt = point => (phone.matches ? point.y < PHONE_ARC.cy : point.x < ARC.cx) ? 'pro' : 'per';
  HOME_TILES.forEach((tile, index) => {
    const art = tile.art || tile.name, side = index < 4 ? 'pro' : 'per';
    const clip = make('clipPath', { id: `arc-clip-${index}` });
    const mask = make('path', {}), edge = make('path', { class: 'arc-edge' });
    clip.append(mask); defs.append(clip);
    const label = zh ? tile.zh : tile.title, subtitle = zh ? tile.subtitleZh : tile.subtitle;
    const link = make('a', { class: 'arc-tile', href: tile.href, tabindex: '0', role: 'link', 'aria-label': `${label} — ${subtitle}`, 'data-side': side, 'data-tile': tile.name });
    link.append(make('image', { href: `${artRoot}/${art}_full.webp`, preserveAspectRatio: 'xMidYMid slice', 'clip-path': `url(#arc-clip-${index})` }), edge);
    const [x,y,width,height] = PHONE_ARC.portraits[index];
    link.append(make('rect', { class:'phone-portrait-hit', x, y, width, height, rx:width/2 }));
    const pop = make('g', { class: 'arc-pop', 'data-side': side, 'data-figure': tile.name });
    pop.append(make('image', { href: `${artRoot}/${art}_cut.webp`, preserveAspectRatio: 'xMidYMid slice' }));
    tiles.append(link); figures.append(pop);
    entries.push({ tile, link, pop, label, subtitle, mask, edge });
  });
  // Keep the same anchors and artwork across breakpoints, including focus and loaded images.
  function layoutArc() {
    const portrait = phone.matches;
    svg.setAttribute('viewBox', portrait ? '0 0 700 1360' : '0 0 1200 840');
    const titles = svg.querySelectorAll('.home-greeting, .home-name');
    titles.forEach((text,i) => {
      text.setAttribute('x', portrait ? 470 : 600);
      text.setAttribute('y', (portrait ? [508, 629, 734] : [262, 392, 520])[i]);
    });
    entries.forEach((entry,index) => {
      const { link, pop, mask, edge } = entry;
      const geometry = tileGeometry(index, portrait ? PHONE_ARC : ARC);
      entry.geometry = geometry;
      mask.setAttribute('d', geometry.d);
      edge.setAttribute('d', geometry.d);
      const frame = geometry.image;
      for (const layer of [link, pop]) {
        for (const [key,value] of Object.entries(frame)) layer.firstElementChild.setAttribute(key,value);
        layer.style.transformOrigin = `${frame.x + frame.width / 2}px ${frame.y + frame.height / 2}px`;
      }
    });
  }
  let locked = null, pointer = null, frameRequest = 0, focused = null;
  const setSide = side => { stage.dataset.side = side || 'none'; };
  const toSVG = event => {
    const matrix = svg.getScreenCTM();
    if (!matrix) return null;
    return new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  };
  function dock(point) {
    const promoted = [];
    for (const entry of entries) {
      const active = !reducedMotion() && point && entry.geometry.side === stage.dataset.side;
      const distance = point ? Math.hypot(entry.geometry.center[0] - point.x, entry.geometry.center[1] - point.y) : Infinity;
      const scale = magnification(distance, Boolean(active));
      entry.link.style.transform = entry.pop.style.transform = `scale(${scale})`;
      if (scale > 1.12) promoted.push({ entry, scale });
    }
    promoted.sort((a, b) => a.scale - b.scale);
    // Preserve anchor focus; the decorative figures can always be restacked.
    if (!focused) promoted.forEach(({ entry }) => tiles.append(entry.link));
    const raised = new Set(promoted.map(({ entry }) => entry));
    const order = (phone.matches ? PHONE_ARC : ARC).figureOrder.map(index => entries[index]).filter(entry => !raised.has(entry));
    order.push(...promoted.map(({ entry }) => entry));
    order.forEach((entry, index) => {
      if (figures.children[index] !== entry.pop) figures.insertBefore(entry.pop, figures.children[index] || null);
    });
  }
  function hideTip() { tooltip.hidden = true; tooltip.classList.remove('is-visible'); }
  function showTip(entry) {
    tooltip.replaceChildren();
    const title = document.createElement('strong'), subtitle = document.createElement('span');
    title.textContent = entry.label; subtitle.textContent = entry.subtitle; tooltip.append(title, subtitle);
    tooltip.hidden = false; tooltip.classList.add('is-visible');
    const wrap = tooltip.parentElement.getBoundingClientRect(), bounds = entry.link.getBoundingClientRect();
    const half = tooltip.offsetWidth / 2;
    tooltip.style.left = `${Math.max(half, Math.min(wrap.width - half, bounds.x + bounds.width / 2 - wrap.x))}px`;
    // The two bottom sectors would otherwise place their tooltips over the name.
    const bottomSector = entry.geometry.start === 90 || entry.geometry.end === 90;
    const anchor = bottomSector ? svg.getBoundingClientRect().bottom : bounds.top;
    tooltip.style.top = `${Math.max(tooltip.offsetHeight, anchor - wrap.y - 8)}px`;
    entry.link.setAttribute('aria-describedby', 'arc-tooltip');
  }
  listen(stage, 'pointermove', event => {
    if (event.pointerType === 'touch' || phone.matches) return;
    pointer = toSVG(event); if (!pointer) return;
    setSide(locked || sideAt(pointer));
    if (!frameRequest) frameRequest = requestAnimationFrame(() => { frameRequest = 0; dock(pointer); });
  });
  listen(stage, 'pointerleave', () => { pointer = null; if (!focused) setSide(locked); dock(null); hideTip(); });
  listen(stage, 'click', event => {
    if (event.target.closest('a,button')) return;
    const point = toSVG(event); if (!point) return;
    const side = sideAt(point);
    locked = locked === side ? null : side; setSide(locked); dock(phone.matches ? null : point);
    stage.dataset.locked = locked || 'none';
  });
  for (const entry of entries) {
    listen(entry.link, 'pointerenter', event => { if (!phone.matches && event.pointerType !== 'touch') showTip(entry); });
    listen(entry.link, 'pointerleave', () => { entry.link.removeAttribute('aria-describedby'); hideTip(); });
    listen(entry.link, 'focus', () => {
      if (phone.matches) return;
      focused = entry; setSide(entry.geometry.side); dock({ x: entry.geometry.center[0], y: entry.geometry.center[1] }); showTip(entry);
    });
    listen(entry.link, 'blur', () => { focused = null; setSide(locked); dock(null); hideTip(); entry.link.removeAttribute('aria-describedby'); });
    listen(entry.link, 'keydown', event => {
      if (event.key === ' ') { event.preventDefault(); location.hash = entry.tile.href.slice(1); }
      else if (event.key === 'Escape') { locked = null; setSide(null); dock(null); hideTip(); }
    });
  }
  const syncPhoneNavigation=()=>{
    layoutArc();
    pointer = locked = null;
    stage.dataset.locked = 'none';
    setSide(null); dock(null); hideTip();
    const active=document.activeElement;
    const focusedTile=entries.find(entry=>entry.link===active);
    const focusedText=entries.find(entry=>root.querySelector(`[data-home-chapter="${entry.tile.name}"]`)===active);
    if(phone.matches&&focusedTile)root.querySelector(`[data-home-chapter="${focusedTile.tile.name}"]`).focus({preventScroll:true});
    if(phone.matches)tiles.setAttribute('aria-hidden','true');else tiles.removeAttribute('aria-hidden');
    for(const entry of entries){
      entry.link.setAttribute('tabindex',phone.matches?'-1':'0');
      if(phone.matches)entry.link.setAttribute('aria-hidden','true');else entry.link.removeAttribute('aria-hidden');
    }
    if(!phone.matches&&focusedText)focusedText.link.focus({preventScroll:true});
  };
  syncPhoneNavigation();listen(phone,'change',syncPhoneNavigation);
  for(const side of ['pro','per']){
    const link=root.querySelector(`.mobile-${side}`);
    listen(link,'focus',()=>{setSide(side);dock(null);hideTip();});
    listen(link,'blur',()=>{if(!focused){setSide(locked);dock(null);}});
  }
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  listen(preference, 'change', () => dock(null));
  cleanup.push(typewriter(root.querySelector('#home-greeting'), zh ? '你好，我是' : "Hi, I'm"));
  return () => { cancelAnimationFrame(frameRequest); cleanup.forEach(fn => fn()); };
}
