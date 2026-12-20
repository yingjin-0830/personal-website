// Standalone, deterministic portfolio example. No account, network or storage.
const days=[
 [81,84,444],[78,79,410],[82,83,445],[85,89,476],[83,87,456],[79,82,428],[84,85,449],
 [83,87,466],[81,83,437],[77,75,400],[84,86,455],[86,90,483],[85,88,468],[78,74,410]
].map(([ready,sleep,minutes])=>({ready,sleep,minutes}));
const t=lang=>(en,zh)=>lang==='zh'?zh:en;
const average=(rows,key)=>rows.reduce((total,d)=>total+d[key],0)/rows.length;
const mean=(rows,key)=>Math.round(average(rows,key));
const today=days.at(-1), prior=days.slice(-8,-1);
const delta=days.at(-2).ready-today.ready, shorter=mean(prior,'minutes')-today.minutes;
const tabs=['Today','Insights','Trends','Journal'];
const time=m=>Math.floor(m/60)+'h '+String(m%60).padStart(2,'0')+'m';
const moods=tr=>tr(['Rested','About the same','Tired','Unsure'],['精神不错','和平时一样','有点累','还说不准']);
export function musePage(lang){
 const tr=t(lang);
 return `<div class="book-page notebook-page muse-insert">
 <span class="book-kicker">${tr('PERSONAL AI PROJECT','我的 AI 实验')}</span>
 <strong class="book-title">Oura × Muse</strong>
 <svg viewBox="0 0 240 74" class="muse-illustration" fill="none" aria-hidden="true">
 <g transform="translate(56 36) rotate(-24)" stroke="var(--paper-ink)" stroke-width="1.7">
 <ellipse cy="-7" rx="42" ry="21" fill="var(--paper-line)"/>
 <ellipse cy="-7" rx="36" ry="17" fill="var(--paper-muted)"/>
 <ellipse cy="-2" rx="33" ry="12" fill="var(--paper)"/>
 <path d="M-42-7a42 21 0 0 0 84 0V8a42 21 0 0 1-84 0Z" fill="var(--paper-line)"/>
 <path d="M-26 16v-7m6 10v-7m5 8v-7m32 7v-7" stroke="var(--paper)"/></g>
 <path d="M89 42h23l9-12 10 16 12-30 11 42 14-27 10 9h27" stroke="var(--paper-accent)" stroke-width="2.2" stroke-linejoin="round"/>
 <circle cx="207" cy="40" r="4" fill="var(--paper-accent)"/></svg>
 <span class="muse-question">${tr('I woke up feeling good. Why did my score drop?','明明醒来感觉很好，为什么分数降了？')}</span>
 <button type="button" class="muse-launch" data-life-object="wellness:muse" aria-haspopup="dialog">${tr('Try the dashboard','体验健康看板')} <span aria-hidden="true">↗</span></button></div>`;
}
const next=(i,label)=>`<button type="button" class="muse-next" data-muse-go="${i}">${label} <span aria-hidden="true">→</span></button>`;
export const museLabel=lang=>t(lang)('Personal prototype · Sample data','个人原型 · 演示数据');
export function museChart(lang,range,missing){
 const tr=t(lang);
 const rows=days.slice(-range);
 const skip=range===14&&missing;
 const available=skip?rows.filter((_,index)=>index!==2):rows;
 const values=key=>rows.map((r,i)=>skip&&i===2?tr('missing','缺失'):r[key]).join(', ');
 const line=key=>rows.map((d,i)=>{
  if(skip&&i===2)return '';
  return `${i===0||(skip&&i===3)?'M':'L'}${28+i*260/(range-1)},${(95-d[key])*4+4}`;
 }).join(' ');
 return `<svg class="muse-chart" viewBox="0 0 300 124" role="img" aria-label="Readiness ${values('ready')}. ${tr('Sleep','睡眠')} ${values('sleep')}">
 ${skip?`<g class="muse-day-marker" aria-hidden="true"><rect x="59" y="18" width="18" height="88" rx="9"/><text x="68" y="13" text-anchor="middle">${tr('Day 3','第 3 天')}</text></g>`:''}
 ${[90,80,70].map(n=>`<g transform="translate(0 ${(95-n)*4+4})"><text y="4">${n}</text><path d="M28 0H289" stroke="var(--muse-line)" stroke-dasharray="3 3"/></g>`).join('')}
 <path d="${line('sleep')}" fill="none" stroke="var(--muse-sleep)" stroke-width="3" stroke-linejoin="round"/>
 <path d="${line('ready')}" fill="none" stroke="var(--muse-score)" stroke-width="3" stroke-linejoin="round"/>
 <text x="28" y="121">${tr('Day 1','第 1 天')}</text><text x="288" y="121" text-anchor="end">${tr('Today','今天')}</text></svg>
 <div class="muse-legend"><span>Readiness · ${average(available,'ready').toFixed(1)}</span><span>${tr('Sleep','睡眠')} · ${average(available,'sleep').toFixed(1)}</span></div>`;
}
function trend(lang,range,missing){
 const tr=t(lang), skip=range===14&&missing;
 return `<div class="muse-row"><strong>${tr('Daily scores','每日评分')}</strong><span>${[7,14].map(n=>`<button type="button" data-range="${n}" aria-pressed="${range===n}">${n}${tr('d',' 天')}</button>`).join('')}</span></div>
 ${museChart(lang,range,missing)}
 <small>${skip?tr('13 readings in 14 days. The missing day stays blank and is left out of both averages.','14 天里有 13 天记录。缺失那天留空，不计入两项均值。'):tr(`Averages for the last ${range} days, including today.`,`近 ${range} 天均分，含今天。`)}</small>
 ${range===14?`<button type="button" class="muse-gap" data-gap>${skip?tr('Restore day 3','恢复第 3 天数据'):tr('Try a missing day','模拟缺失一天')}</button>`:''}
 ${next(3,tr('Add a journal entry','补上自己的感受'))}`;
}
export function musePanel(lang,{tab=0,range=7,mood=null,missing=false}={}){
 const tr=t(lang);
 if(tab===1)return `<small>${tr('TODAY VS. PREVIOUS 7 DAYS','今天与此前 7 天均值对比')}</small>
 <strong>${tr(`I slept ${shorter} minutes less than usual.`,`昨晚比平时少睡了 ${shorter} 分钟。`)}</strong>
 ${[['Readiness','ready'],[tr('Sleep score','睡眠分数'),'sleep'],[tr('Time asleep','睡眠时长'),'minutes']].map(([label,key])=>{
 const fmt=key==='minutes'?time:String;
 return `<div class="muse-row">${label}<b>${fmt(today[key])} / ${fmt(mean(prior,key))}</b></div>`;}).join('')}
 <span>${tr('Both scores dipped after a shorter night. One night can’t tell me why. Has this happened before?','睡得短的这一晚，两项分数也低了。单凭这一晚，原因还说不准。过去也有过吗？')}</span>
 ${next(2,tr('Look back over two weeks','回看两周的变化'))}`;
 if(tab===2)return trend(lang,range,missing);
 if(tab===3)return `<small>${tr('A MORNING NOTE','晨间手记')}</small>
 <strong>${tr('How did I feel before I saw the score?','看到分数之前，我感觉怎么样？')}</strong>
 <div class="muse-choices">${moods(tr).map((label,i)=>`<button type="button" data-mood="${i}" aria-pressed="${mood===i}">${label}</button>`).join('')}</div>
 <span>${tr('Try a response. It appears alongside the score and clears when you close the demo.','试选一种感受。它会出现在分数旁边，关闭演示后清空。')}</span>
 ${next(0,tr('See my morning summary','回到今日摘要'))}`;
 const reflection=[tr('I felt rested, even with a lower score.','分数低了，我醒来却很有精神。'),tr('My score changed. My morning felt much the same.','分数变了，醒来的感觉和平时一样。'),tr('I woke up tired after a shorter night.','昨晚睡得短，醒来时也有点累。'),tr('I’ll check in again later today.','我还说不准，晚些再感受一下。')];
 return `<div class="muse-today"><small>${tr('TODAY  /  MORNING','今天  /  早晨')}</small>
 <strong>${reflection[mood]??tr(`Readiness fell ${delta} points after a shorter night.`,`昨晚睡得短，今天 Readiness 低了 ${delta} 分。`)}</strong>
 <div class="muse-numbers"><span>Readiness<b>${today.ready}</b></span><span>${tr('Sleep','睡眠分数')}<b>${today.sleep}</b></span><span>${tr('Time asleep','睡眠时长')}<b>${time(today.minutes)}</b></span></div></div>
 <div class="muse-focus"><small>${tr('ONE THING TO NOTICE','今天只留意一件事')}</small>
 ${mood===null?tr('How did I feel before checking my ring?','看戒指数据之前，我感觉怎么样？'):tr(`Morning note · ${moods(tr)[mood]}. How does that compare with this afternoon?`,`早上记下了「${moods(tr)[mood]}」。到了下午，感觉有没有变化？`)}</div>
 ${next(1,tr('What changed overnight?','看看哪些指标变了'))}`;
}
function startState(source){
 return {tab:source==='work'?2:0,range:source==='work'?14:7,mood:null,missing:false};
}
export function museProject(lang,source='life'){
 const tr=t(lang), fromWork=source==='work', initial=startState(source);
 return `<article class="muse-project">
 <header><p class="kicker">${fromWork?museLabel(lang):tr('A PERSONAL AI PROJECT','个人 AI 项目')}</p>
 <h2 id="detail-title">Oura × Muse<span class="accent-period">.</span></h2>
 ${fromWork?`<p>${tr('Remove day 3, then restore it. Watch what happens to the lines and the two averages.','试着移除第 3 天的记录再恢复，看看两条曲线和两项均值会怎样变化。')}</p>`:`<p>${tr('Sometimes I’d wake up feeling great. Then I’d see my Readiness score and start worrying. Six months into wearing my Oura Ring, I connected it to Muse, my AI assistant, and built a dashboard around a different question.','有时醒来明明感觉很好，看完 Readiness 分数，反而开始担心。戴了半年 Oura Ring 后，我把它接到自己的 AI 助手 Muse 上，围绕一个问题做了这个私人看板。')}</p>
 <strong>${tr('What’s worth paying attention to today?','今天，有什么值得我留意？')}</strong>`}</header>
 <div class="muse-demo" data-entry="${fromWork?'work':'life'}">
 <div class="muse-nav" role="group" aria-label="${tr('Explore the dashboard','体验健康看板')}">${tabs.map((name,i)=>`<button type="button" data-muse-tab="${i}" aria-pressed="${i===initial.tab}">${tr(name,['今天','洞察','趋势','日志'][i])}</button>`).join('')}</div>
 <div class="muse-panel" aria-live="polite" aria-atomic="true">${musePanel(lang,initial)}</div>
 <small>${tr('Fictional data · Scripted examples · No live sync','虚构数据 · 预设解读 · 未连接私人账户')}</small></div>
 <div class="muse-notes">
 <p>${tr('Try changing the Journal entry. The numbers stay put, but the morning summary changes.','试试在「日志」里选一种感受。回到「今天」，分数没变，摘要却会跟着变。')}</p>
 <details><summary>${tr('How I built it with AI','我怎样和 AI 一起做这个看板')}</summary>
 <p>${tr('I wanted my health data in context. Muse compares my mornings with my own history. I gave the home screen room for one observation, then added a journal so I could disagree with the score.','我让 Muse 把每天的数据放回自己的历史记录里看。首页只留一件值得关注的事，再用日志记下真实感受，哪怕它和分数不一致。')}</p>
 <p>${tr('I translate an everyday worry into a rule I can test with code. For example, a night without a reading should leave a gap in the chart and stay out of the average. Try removing a day in the 14-day view.','我把日常的担心写成能用代码验证的规则。例如，少戴一晚戒指，曲线就要断开，算均值时也要跳过这一天。在 14 天趋势图里，可以试试移除一天。')}</p>
 <p>${tr(`The code calculates ${time(mean(prior,'minutes'))} minus ${time(today.minutes)}. That’s ${shorter} minutes. The summary can point to a shorter night without claiming it explains all ${delta} points.`,`代码算出此前七晚平均 ${time(mean(prior,'minutes'))}，昨晚 ${time(today.minutes)}，相差 ${shorter} 分钟。摘要可以提醒我睡得短了，但不能断言少睡就解释了全部 ${delta} 分的变化。`)}</p>
 </details></div></article>`;
}
export function mountMuse(root,lang){
 const demo=root.querySelector('.muse-demo');
 if(!demo)return;
 const state=startState(demo.dataset.entry);
 const panel=demo.querySelector('.muse-panel');
 demo.addEventListener('click',event=>{
  const button=event.target.closest('button'); if(!button)return;
  const {museTab,museGo,range,mood}=button.dataset;
  if(museTab!==undefined||museGo!==undefined){
   state.tab=Number(museTab??museGo);
   if(state.tab===2&&museGo!==undefined)state.range=14;
   demo.querySelectorAll('[data-muse-tab]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===state.tab)));
  }else if(range!==undefined)state.range=Number(range);
  else if(button.hasAttribute('data-gap'))state.missing=!state.missing;
  else if(mood!==undefined){
   state.mood=Number(mood);
   panel.querySelectorAll('[data-mood]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===state.mood)));
   return;
  }else return;
  panel.toggleAttribute('data-gap-change',button.hasAttribute('data-gap'));
  panel.innerHTML=musePanel(lang,state);
  if(museGo!==undefined)demo.querySelector(`[data-muse-tab="${state.tab}"]`).focus({preventScroll:true});
  if(range!==undefined)panel.querySelector(`[data-range="${range}"]`).focus({preventScroll:true});
  if(button.hasAttribute('data-gap'))panel.querySelector('[data-gap]').focus({preventScroll:true});
 });
}
