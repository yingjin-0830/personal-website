// Aggregate results only. The course files and student identifiers stay outside the site.
export const courseLabel = language => language === 'zh' ? '团队课程项目' : 'Academic team project';
const integer = new Intl.NumberFormat('en-US');
const number = value => integer.format(Math.round(value));
const escape = value => String(value).replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

// Counts reconstructed from test-set size and the five reported accuracies.
function vision(c, errors) {
  const total = 3000;
  const models = [
    ['MLP',2001], [c('Simple CNN','基础 CNN'),2705], [c('Deeper CNN','深层 CNN'),2928],
    ['ResNet-18',2996], ['VGG16',2998]
  ];
  return {
    title:c('3,000 test images','3,000 张测试图片'),
    options:[c('Accuracy','准确率'),c('Errors','错判张数')],
    rows:models.map(([label,correct])=>({
      label, value:errors ? total-correct : correct,
      display:errors ? number(total-correct) : (correct/total*100).toFixed(2)+'%'
    })),
    max:errors ? 1000 : total,
    note:errors
      ? c('The deeper CNN made 72 errors, down from 295 with the simple CNN. VGG16 made 2 errors and ResNet-18 made 4.','加深 CNN 后，错判从 295 张降至 72 张。VGG16 错判 2 张，ResNet-18 错判 4 张。')
      : c('Each category had 200 test images. The difference between the two leading models is easier to see in the error counts.','每类有 200 张测试图片。切换到错判张数，可以看清前两名之间的差距。')
  };
}

function household(c, matched) {
  // Sum of annual incomes and count by hoursw > 0, after restricting to shared strata if requested.
  const [[sumA,nA],[sumB,nB]] = matched ? [[7661874,309],[5351786,241]] : [[10327821,428],[7051867,325]];
  const a=sumA/nA, b=sumB/nB;
  const gap=number(a-b);
  return {
    title:c('Mean family income · 1975 dollars','家庭平均年收入 · 1975 年美元'),
    options:[c('All households','全部家庭'),c('Matched','匹配后')],
    rows:[
      {label:c('Wife worked','妻子有带薪工时'),value:a,display:'$'+number(a)},
      {label:c('Zero hours','带薪工时为零'),value:b,display:'$'+number(b)}
    ],
    max:25000,
    note:c(`Across ${nA+nB} households, the gap was $${gap} a year. The two groups included ${nA} and ${nB} households, respectively.`,`共 ${nA+nB} 户，平均年收入相差 ${gap} 美元。妻子有带薪工时的家庭有 ${nA} 户，工时为零的有 ${nB} 户。`)
  };
}

function horses(c, lowercased) {
  // Case-sensitive counts from the abdominal_distention field.
  const unknown=23, absent=212, combined=unknown+absent;
  return {
    title:c('Abdominal distension · records','腹胀字段 · 记录数'),
    options:[c('Original','原始标签'),c('Lowercase','转成小写')],
    rows:lowercased
      ? [{label:c('none · merged','none · 合并'),value:combined}]
      : [{label:c('None · missing','None · 缺失'),value:unknown},{label:c('none · absent','none · 无腹胀'),value:absent}],
    max:combined,
    note:lowercased
      ? c('All 235 entries now look identical. Counting all of them as “absent” would turn 23 unknowns into observations.','这 235 条记录现在看起来完全相同。如果都当作“无腹胀”，就会把 23 条未知记录当成检查结果。')
      : c('These two labels appear in 235 of the 1,235 records. Try converting them to lowercase.','1,235 条记录中，有 235 条使用了这两个标签。试试把它们都转成小写。')
  };
}

function walmart(c, onTime) {
  // November 2022, from the team’s case dashboard. Misses are normalized per 10,000.
  const base=10000, actual=9983, target=9990;
  const row=(label,rate)=>({
    label, value:onTime?rate:base-rate,
    display:onTime?(rate/100).toFixed(2)+'%':number(base-rate)
  });
  return {
    title:c('Transaction posting · Nov 2022','交易入账 · 2022 年 11 月'),
    options:[c('Late per 10k','每万笔延迟数'),c('On-time rate','按时入账率')],
    rows:[row(c('Reported','案例数据'),actual),row(c('Target','合同目标'),target)],
    max:onTime?base:20,
    note:onTime
      ? c('The two bars look almost identical. The gap of 0.07 percentage points is easier to see when you count late postings.','按时入账率低于目标 0.07 个百分点。切换到每万笔延迟数，看看这个差距意味着什么。')
      : c('For every 10,000 transactions, the reported rate translates to 17 late postings. That’s 7 more than the target allows.','按这两个比例换算，每 10,000 笔交易中会有 17 笔延迟入账，比目标允许的 10 笔多 7 笔。')
  };
}

const studies = {vision, household, horses, walmart};
function plot({rows,max,note}) {
  const bars=rows.map(({label,value,display})=>`
    <li><span>${escape(label)}</span>
      <span class="study-track" aria-hidden="true"><span style="width:${value/max*100}%"></span></span>
      <strong>${escape(display ?? number(value))}</strong>
    </li>`).join('');
  return `<ul class="study-bars" role="list">${bars}</ul><p class="study-note">${escape(note)}</p>`;
}

export function renderStudy(id, item, language) {
  if(!Object.hasOwn(studies,id)) return '';
  const c=(en,zh)=>language==='zh'?zh:en;
  const data=studies[id](c,false);
  const buttons=data.options.map((label,i)=>`<button type="button" data-study-view="${i}" aria-pressed="${i===0}">${escape(label)}</button>`).join('');
  const section=part=>`<section><h3>${escape(part.title)}</h3><p>${escape(part.text)}</p></section>`;
  return `<article class="course-study" data-study="${id}">
    <header>
      <p class="kicker">${courseLabel(language)} · ${item.chips.map(escape).join(' · ')}</p>
      <h2 id="detail-title">${escape(item.title)}<span class="accent-period" aria-hidden="true">.</span></h2>
      <p class="study-lead">${escape(item.lead)}</p>
    </header>
    <figure class="study-chart">
      <figcaption>
        <strong id="study-metric">${escape(data.title)}</strong>
        <div class="study-switch" role="group" aria-labelledby="study-metric">${buttons}</div>
      </figcaption>
      <div data-study-results aria-live="polite" aria-atomic="true">${plot(data)}</div>
    </figure>
    <div class="study-notes">${item.sections.map(section).join('')}</div>
  </article>`;
}

export function mountStudy(root,language) {
  const study=root.querySelector('[data-study]');
  if(!study) return;
  const c=(en,zh)=>language==='zh'?zh:en;
  const buttons=study.querySelectorAll('[data-study-view]');
  for(const button of buttons) button.addEventListener('click',()=>{
    if(button.getAttribute('aria-pressed')==='true') return;
    buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
    const data=studies[study.dataset.study](c,button.dataset.studyView==='1');
    study.querySelector('[data-study-results]').innerHTML=plot(data);
  });
}
