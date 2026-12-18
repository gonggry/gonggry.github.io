'use strict';
const root=document.documentElement;
const $=sel=>document.querySelector(sel);
function pref(key,value) {try{localStorage.setItem('rg-'+key,value)}catch{}}
const en=()=>root.dataset.lang==='en';
const say=(zh,english)=>en()?english:zh;
const studies=[
  ['配镜助手','Eyewear Guide','选镜信息与预算','Product comparison',
   '家长问一副眼镜多少钱，单看镜片价格往往得不到答案。我把镜片和镜架放在一起比较，方便家长按整副预算筛选，也能回看每个候选项的依据。',
   'A lens price alone cannot tell a family what a pair of glasses costs. The guide compares lenses and frames together, filters options by the total budget and explains the basis for each match.'],
  ['人工智能素养学习平台','AI Literacy Practice','教学设计与反馈','Learning design',
   '同一个知识点，按章节练习和限时做题需要不同的节奏。我把专项练习和模拟考试分开，前者方便回看知识点，后者保留计时和整卷作答的体验。',
   'Topic review and timed practice call for different rhythms. Separate modes allow students to revisit individual concepts or work through a full paper against the clock.'],
  ['萌宠格斗场','Paw Fighters','浏览器游戏与交互','Browser game',
   '浏览器格斗游戏里，手指很容易挡住自己的角色。这个项目把移动和攻击分到屏幕两侧，用练习模式试手感，也提供双人和组队对战。',
   'Touch controls can hide the character you are trying to move. This browser game separates movement and attacks across the screen, with practice, duel and team modes.']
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
    detail.append(s,p);$('#cases').append(detail);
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
