import { tileGeometry, ARC, PHONE_ARC } from './components/arc-model.mjs?v=22.0-portfolio';
import { advance, arcFrames, arcTarget, neutral } from './components/arc-motion.mjs?v=23.5';
import { typewriter } from './components/typewriter.js';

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
      }
    });
  }
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const labels = svg.querySelectorAll('.arc-label');
  const state = neutral(), velocity = neutral();
  let target = neutral(), originals, request = 0, previous = 0;
  let locked = null, focused = null, touch = null, blockClick = false;
  let press = 0, pressedIndex = -1, down = false, tipTimer = 0, tipEntry = null;

  function clearTip() {
    clearTimeout(tipTimer);
    tipEntry?.link.removeAttribute('aria-describedby');
    tipEntry = null;
    tooltip.hidden = true;
    tooltip.classList.remove('is-visible');
  }
  function describe(entry, immediate = false) {
    clearTip();
    if (phone.matches) return;
    const show = () => {
      tipEntry = entry;
      const title = document.createElement('strong'), subtitle = document.createElement('span');
      title.textContent = entry.label;
      subtitle.textContent = entry.subtitle;
      tooltip.replaceChildren(title, subtitle);
      tooltip.hidden = false;
      tooltip.classList.add('is-visible');
      entry.link.setAttribute('aria-describedby', tooltip.id);
    };
    if (immediate) show();
    else tipTimer = setTimeout(show, 125);
  }
  function schedule() {
    if (!request && !preference.matches) request = requestAnimationFrame(frame);
  }
  function aim(point, keyboard = false) {
    if (preference.matches) {
      stage.dataset.side = locked || (point ? sideAt(point) : 'none');
      return;
    }
    target = arcTarget(point, phone.matches, locked, keyboard);
    schedule();
  }
  function frame(now) {
    request = 0;
    const dt = previous ? Math.max(.001, Math.min((now - previous) / 1000, .045)) : 1 / 60;
    previous = now;
    const moving = advance(state, velocity, target, dt);
    press += (Number(down) - press) * (1 - Math.exp(-dt * 36));
    if (Math.abs(press - Number(down)) < .002) press = Number(down);
    const frames = arcFrames(state, phone.matches, originals, pressedIndex, press);
    const shade = [Math.max(0, state[1]), Math.max(0, -state[1])];
    const light = document.documentElement.dataset.mode === 'light';
    labels.forEach((label, i) => { label.style.opacity = 1 - .54 * shade[i]; });
    entries.forEach(({ link, pop, mask, edge }, i) => {
      const { d, image } = frames[i];
      mask.setAttribute('d', d);
      edge.setAttribute('d', d);
      const dim = shade[i < 4 ? 0 : 1];
      const filter = dim < .003 ? 'none' : 'saturate(' + (1 - dim * .73).toFixed(3)
        + ') brightness(' + (1 - dim * (light ? .19 : .4)).toFixed(3) + ')';
      for (const layer of [link, pop]) {
        layer.style.filter = filter;
        for (const [key, value] of Object.entries(image)) layer.firstElementChild.setAttribute(key, value);
      }
    });
    if (moving || press !== Number(down)) schedule();
    else previous = 0;
  }
  const pointAt = event => {
    const matrix = svg.getScreenCTM();
    return matrix && new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  };
  const center = entry => {
    const [x, y] = entry.geometry.center;
    return { x, y };
  };
  function leave() {
    touch = null;
    down = false;
    clearTip();
    aim(focused ? center(focused) : null, Boolean(focused));
  }
  // Keep native single-tap links. A drag previews adjacent chapters without
  // navigating, even when it ends over the same link where it started.
  listen(stage, 'pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    blockClick = false;
    const index = entries.findIndex(entry => entry.link.contains(event.target));
    if (index < 0 || preference.matches) return;
    clearTip();
    if (event.pointerType === 'touch') {
      focused = locked = null;
      stage.dataset.locked = 'none';
      touch = { id: event.pointerId, x: event.clientX, y: event.clientY };
      aim(center(entries[index]));
    } else {
      pressedIndex = index;
      down = true;
      schedule();
    }
  });
  listen(stage, 'pointermove', event => {
    if (event.pointerType === 'touch') {
      if (event.pointerId !== touch?.id) return;
      if (Math.hypot(event.clientX - touch.x, event.clientY - touch.y) > 9) blockClick = true;
      if (!blockClick) return;
    } else if (touch || down) return;
    focused = null;
    aim(pointAt(event));
  });
  listen(stage, 'click', event => {
    if (blockClick && event.detail) {
      blockClick = false;
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
  listen(window, 'pointerup', event => {
    if (event.pointerId === touch?.id) leave();
    else if (down) { down = false; schedule(); }
  });
  listen(stage, 'pointerleave', event => { if (event.pointerType !== 'touch' && !touch) leave(); });
  listen(stage, 'pointercancel', leave);
  listen(window, 'blur', leave);
  listen(stage, 'click', event => {
    if (event.target.closest('a,button')) return;
    const point = pointAt(event);
    if (!point) return;
    const side = sideAt(point);
    locked = locked === side ? null : side;
    stage.dataset.locked = locked || 'none';
    aim(locked ? point : null);
  });
  listen(stage, 'keydown', event => {
    if (event.key !== 'Escape') return;
    locked = focused = null;
    stage.dataset.locked = 'none';
    leave();
  });
  for (const entry of entries) {
    listen(entry.link, 'pointerenter', event => {
      if (event.pointerType === 'touch' || down || touch || focused) return;
      describe(entry);
    });
    listen(entry.link, 'pointerleave', () => { if (!focused) clearTip(); });
    listen(entry.link, 'focus', () => {
      if (down || phone.matches || !entry.link.matches(':focus-visible')) return;
      focused = entry;
      aim(center(entry), true);
      describe(entry, true);
    });
    listen(entry.link, 'blur', () => {
      if (focused === entry) { focused = null; leave(); }
    });
    listen(entry.link, 'keydown', event => {
      if (event.key === ' ') { event.preventDefault(); location.hash = entry.tile.href.slice(1); }
    });
  }
  for (const side of ['pro', 'per']) {
    const link = root.querySelector(`.mobile-${side}`);
    listen(link, 'focus', () => {
      if (!link.matches(':focus-visible')) return;
      clearTip();
      aim(phone.matches ? { x: PHONE_ARC.cx, y: side === 'pro' ? 0 : 1360 } : { x: side === 'pro' ? 0 : 1200, y: 0 });
    });
    listen(link, 'blur', () => aim(null));
  }
  function reset() {
    cancelAnimationFrame(request);
    request = previous = press = 0;
    touch = focused = locked = null;
    blockClick = down = false;
    target = neutral();
    state.fill(0);
    velocity.fill(0);
    clearTip();
    stage.dataset.side = stage.dataset.locked = 'none';
    layoutArc();
    originals = entries.map(entry => entry.geometry);
    labels.forEach(label => label.style.removeProperty('opacity'));
    for (const { link, pop } of entries) {
      link.style.removeProperty('filter');
      pop.style.removeProperty('filter');
    }
    const order = (phone.matches ? PHONE_ARC : ARC).figureOrder;
    for (const i of order) figures.append(entries[i].pop);
    // Paint the same resting crop before the first gesture and after settling.
    if (!preference.matches) frame(0);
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
  }
  reset();
  listen(phone, 'change', reset);
  listen(preference, 'change', reset);
  cleanup.push(typewriter(root.querySelector('#home-greeting'), zh ? '你好，我是' : "Hi, I'm"));
  return () => {
    cancelAnimationFrame(request);
    clearTip();
    cleanup.forEach(fn => fn());
  };
}
