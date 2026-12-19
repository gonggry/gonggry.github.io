'use strict';
const root=document.documentElement;
const $=sel=>document.querySelector(sel);
function pref(key,value) {try{localStorage.setItem('rg-'+key,value)}catch{}}
const en=()=>root.dataset.lang==='en';
const say=(zh,english)=>en()?english:zh;
const studies=[
  ['组合选购与预算比较','Compare bundled purchases','选购工具','Eyewear Assistant',
   '商品需要搭配购买时，先检查兼容条件，再按总价比较。配镜助手把镜片和镜架放进同一份预算，列出候选理由和到店核对清单。换成其他商品，需要重新定义搭配规则和价格计算方式。',
   'Check compatibility before comparing total prices. Eyewear Assistant pairs frames with lenses, explains each match and lists what to confirm in person. Other products need their own pricing and compatibility rules.'],
  ['人工智能素养学习与测试平台','AI literacy learning & assessment','教学设计','AI Literacy Lab',
   '教师可以导入题库、按考点组卷、安排班级考试并分析成绩。学生可以分章学习、限时练习和复习错题。应用实例为浙江师范大学人工智能素养课程，附 7 道公开样题；换课时需同步调整课程目录和组卷规则。',
   'Teachers import questions, build papers and review results. Students study by topic, practise and revisit mistakes. The example is the AI literacy course at Zhejiang Normal University, with seven sample questions; adapt the syllabus and exam rules for other courses.'],
  ['浏览器实时对战','Real-time browser games','游戏开发','Paw Fighters',
   '从键盘和触屏输入，到命中判定，再到两端看到同一场比赛，萌宠格斗场用一场格斗演示整个过程。先在训练基地试动作，再开好友房，观察另一端如何同步。',
   'Follow a key press or tap through hit detection and multiplayer updates. Practise a move in Paw Fighters, then open a room and see how the action appears to another player.'],
  ['团队竞答与对抗训练','Live team quizzes','团队训练','AI Quiz Arena',
   '在课堂或社团办一场知识赛，主持人可以统一发题、计时，查看两队比分，赛后逐题复盘。示例保留了浙江省人工智能竞赛（AI+信息素养专项赛）极速对抗模拟系统的三人接力、团队抢答和 AI 专项。仅附演示题。',
   'Run classroom or club quizzes with a shared clock, live scores and a review of each round. The example follows the Zhejiang AI competition relay, buzzer and AI rounds with original demo questions.'],
  ['本地题库检索与答案核对','Search and compare questions','本地检索','Kama Quiz',
   '记得题目中的几个字，也能找到相似的问法。按专题筛选，再对照选项顺序和答案版本。卡马杯答题助手随附整理后的题库，换成其他课程时可以按同一格式准备材料。',
   'Search a question bank by phrase and topic, then compare option order and alternate answers. The Kama Cup example includes the full curated bank and documents its format.']
];
const releases=[
 ['eyewear-assistant','配镜助手 · 镜片与镜架按整副预算筛选','Eyewear Assistant · compare complete pairs','2026 年浙江省人工智能竞赛一等奖（第一名）','First place · Zhejiang Provincial AI Competition 2026','2026 年全国 AI+ 信息素养大赛二等奖','Second prize · National AI + Information Literacy Competition 2026'],
 ['ai-literacy-lab','浙江师范大学人工智能素养学习与测试平台｜自主练习、班级考试与成绩分析','AI literacy platform at Zhejiang Normal University · practice, exams and results'],
 ['pet-fighters-3d','萌宠格斗场 · 触屏操作、房间匹配与 1v1 / 2v2 对战','Paw Fighters · touch controls, matchmaking and 1v1 or 2v2 play'],
 ['ai-quiz-arena','浙江省人工智能竞赛（AI+信息素养专项赛）极速对抗模拟系统','Zhejiang AI Competition · relay, buzzer and team rounds'],
 ['kama-quiz','卡马杯答题助手 · 12 个专题，10,375 道题','Kama Cup · 12 topics and 10,375 questions']
];
function cases(){
  const expanded=Array.from(document.querySelectorAll('#cases details'),x=>x.open);
  $('#cases').replaceChildren();
  studies.forEach((a,i)=>{
    const detail=document.createElement('details');
    detail.open=!!expanded[i];
    const s=document.createElement('summary');
    const p=document.createElement('p');
    const n=document.createElement('span'); n.className='num';n.textContent='0'+(2+i);
    const title=document.createElement('b');title.textContent=say(a[0],a[1]);
    const category=document.createElement('span');category.className='area';category.textContent=say(a[2],a[3]);
    s.append(n,title,category);p.textContent=say(a[4],a[5]);
    detail.append(s,p);
    const [slug,zh,eng,second,secondEn,third,thirdEn]=releases[i];
    const card=document.createElement('article');card.className='study';card.id=slug;
    const info=document.createElement('div');info.className='project-copy';
    const top=document.createElement('small');top.textContent='0'+(i+2)+'   /   '+(a[3]);
    const link=document.createElement('a');link.href='https://github.com/gonggry/'+slug;link.className='line source-link';
    link.textContent=say('查看源码','Source')+' ↗';link.setAttribute('aria-label',say('查看'+a[0]+'源码',a[1]+' source'));
    const visual=document.createElement('a');visual.href=link.href;visual.className='shot';
    const img=new Image();img.src='previews/'+slug+'.jpg';img.alt=say(a[0]+' 实机界面',a[1]+' screenshot');img.loading='lazy';img.width=1360;img.height=820;visual.append(img);
    const note=document.createElement('div');note.className='highlight';note.textContent=say(zh,eng);
    if(second){const extra=document.createElement('div');extra.textContent=say(second,secondEn);note.append(extra)}
    if(third){const extra=document.createElement("div");extra.textContent=say(third,thirdEn);note.append(extra)}
    const bar=document.createElement('div');bar.className='case-actions';
    const about=document.createElement('button');about.type='button';about.className='line';
    const sync=()=>{about.textContent=detail.open?say('收起介绍 −','Less −'):say('项目介绍 +','About +');about.setAttribute('aria-expanded',String(detail.open))};
    detail.addEventListener('toggle',sync);about.addEventListener('click',()=>{detail.open=!detail.open});sync();
    bar.append(link,about);info.append(top,detail,note,bar);card.append(visual,info);$('#cases').append(card);
  });
}
let days=7;
function chart(){
  const rows=window.lensPreview.slice(-days);
  const peak=Math.max(...rows.map(r=>r[1]),1);
  $('#total').textContent=rows.reduce((acc,[,v])=>acc+v,0).toLocaleString();
  $('#first').textContent=rows[0][0];$('#last').textContent=rows[rows.length-1][0];
  $('#bars').replaceChildren();
  const choose=(b,label)=>{
    $('#bars').querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)));
    $('#readout').textContent=label;
  };
  rows.forEach(([date,n])=>{
    const b=document.createElement('button');
    const label=date+' · '+n+say(' 条',' messages');
    b.setAttribute('aria-label',label);b.style.setProperty('--h',Math.max(n/peak*97,1.5)+'%');
    for(const ev of ['pointerenter','focus','click'])b.addEventListener(ev,()=>choose(b,label));
    $('#bars').appendChild(b);
    if(n===peak)choose(b,label);
  });
  for(const b of document.querySelectorAll('[data-days]')) b.setAttribute('aria-pressed',String(Number(b.dataset.days)===days));
}
for(const b of document.querySelectorAll('[data-days]')) b.addEventListener('click',()=>{days=Number(b.dataset.days);chart()});
function refresh(){
  document.title=say('龚睿阳 · Ruiyang Gong','Ruiyang Gong · Selected work');
  $('#theme').setAttribute('aria-label',say('切换明暗主题','Toggle colour theme'));
  $('#lang').setAttribute('aria-label',say('Switch to English','切换至中文'));
  $('#theme').setAttribute('aria-pressed',String(root.dataset.theme==='dark'));
  cases();chart();
}
$('#lang').addEventListener('click',()=>{
  root.dataset.lang=en()?'zh':'en';
  root.lang=en()?'en':'zh-CN';
  pref('lang',root.dataset.lang);refresh();
});
$('#theme').addEventListener('click',()=>{
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  pref('theme',root.dataset.theme);
  $('#theme').setAttribute('aria-pressed',String(root.dataset.theme==='dark'));
});
refresh();
const sculpture=$('.specimen');
if(window.matchMedia('(hover:hover) and (prefers-reduced-motion: no-preference)').matches){
  sculpture.addEventListener('pointermove',e=>{
    const rect=sculpture.getBoundingClientRect();
    const x=(e.clientX-rect.left)/rect.width-.5,y=(e.clientY-rect.top)/rect.height-.5;
    $('.glass').style.transform='perspective(950px) rotateX('+(-12*y)+'deg) rotateY('+(16*x)+'deg) translate('+(x*16)+'px,'+(y*16)+'px)';
  });
  sculpture.addEventListener('pointerleave',()=>{$('.glass').style.transform=''});
}
