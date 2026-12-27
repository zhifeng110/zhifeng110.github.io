'use strict';
const by=id=>document.getElementById(id),icon=(id)=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const {lectures}=notes,root=document.documentElement,content=by('content');
const store=(k,v)=>{try{localStorage.setItem(k,v)}catch{}},read=k=>{try{return localStorage.getItem(k)}catch{return null}};
const groups={1:'基础与架构',5:'算力与并行',9:'规模与推理',13:'数据与后训练',18:'嘉宾课程'};
const url=(num,p)=>'#/cs336/'+num+(p?'/'+p:'');
const ext=(link,name,i)=>`<a href="${link}" target="_blank" rel="noopener">${icon(i)} ${name}</a>`;
const path=n=>url(lectures[n-1].num);
const reader=by('reader'),drawer=by('catalog'),small=matchMedia('(max-width: 820px)');
let current=1,page=0,toastTimer;
const chapters={'02':notes,...notes.lessons};
let chapter,pages;
function toast(text){
  by('toast').textContent=text;by('toast').hidden=false;clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>by('toast').hidden=true,2200);
}
function menu(open){
  open=!!open&&small.matches;
  drawer.classList.toggle('show',open);
  by('backdrop').hidden=!open;by('open').setAttribute('aria-expanded',open);
  document.body.classList.toggle('freeze',open);
  drawer.inert=small.matches&&!open;
  for(const el of document.querySelectorAll('header,.hero,article,footer'))el.inert=open;
  if(open){by('closeMenu').focus();reveal();}
}
const reveal=()=>{
  const a=by('list').querySelector('[aria-current]');
  if(a&&(a.offsetTop<by('list').scrollTop || a.offsetTop+a.offsetHeight>by('list').scrollTop+by('list').clientHeight))
    by('list').scrollTop=a.offsetTop-100;
};
function catalog(){
  const q=by('query').value.trim().toLowerCase();
  let s='';
  for(const [i,l] of lectures.entries()){
    if(q&&![l.title,l.label,l.num,l.teacher,'第'+(i+1)+'讲'].join(' ').toLowerCase().includes(q))continue;
    if(!q&&groups[i+1])s+='<h3>'+groups[i+1]+'</h3>';
    s+=`<a href="${path(i+1)}" ${i+1===current?'aria-current="page"':''}><span>${l.num}</span>${l.label}${i<3?'<em>互动</em>':chapters[l.num]?'<em>双语</em>':''}</a>`;
  }
  by('list').innerHTML=s||'<p class="muted">没有匹配的课次，换个关键词试试。</p>';
  reveal();
}
function bilingual(){
  const [title,body]=pages[page-1], num=lectures[current-1].num;
  const next=lectures[current].num, count=pages.length;
  return `<div class="jump"><label for="pageSelect">学习页</label><select id="pageSelect">${pages.map(([name],i)=>`<option value="${i+1}" ${page===i+1?'selected':''}>${String(i+1).padStart(2,'0')} / ${count}　${name}</option>`).join('')}</select></div>
    <details><summary>跟练准备与符号说明</summary>${chapter.prep}</details>
    <div class="bilingual"><h3>${title}</h3>${body}</div>
    <div class="edges">${page>1?`<a href="${url(num,page-1)}">← 上一页</a>`:`<a href="${path(current)}">中文笔记</a>`}${page<count?`<a href="${url(num,page+1)}">下一页 →</a>`:`<a href="${url(next,chapters[next]?1:0)}">第 ${next} 讲 →</a>`}</div>
    <details><summary>资料来源与延伸阅读</summary>${chapter.sources}</details>`;
}
function tokens(){
  return `<figure><div><span>输入</span><b>我</b><b>在</b><b>学</b></div><div class="down"><span></span><i>↓</i><i>↓</i><i>↓</i></div><div><span>目标</span><b>在</b><b>学</b><b>习</b></div><figcaption>把「我在学习」按字切分，每个位置预测下一个字。</figcaption></figure>`;
}
function summary(l){
  if(!l.intro)return `<div class="guest"><h3>嘉宾课 · ${l.label}</h3><p>本讲中文笔记尚未整理。${l.video?'可通过上方入口观看录像。':'官方课表未附本讲的课件。'}</p>${ext('https://cs336.stanford.edu/','查看官方课表','ext')}</div>`;
  return `<h3>${l.heading}</h3>${l.intro}${current===1?tokens():''}${l.body}
    <h3>${l.labelDemo}</h3>${l.demo}
    <blockquote><strong>学习提示</strong>${l.aside}</blockquote>
    <h3>课后自测</h3>${l.quiz}<details><summary>查看参考答案</summary>${l.answer}</details>
    <div class="source">${l.source}</div>`;
}
function edges(){
 const a=current>1?`<a href="${path(current-1)}">← 上一讲</a>`:'<span></span>';
 const b=current<19?`<a href="${path(current+1)}">下一讲 · ${lectures[current].label} →</a>`:'<a href="./">返回首页 ↑</a>';
 return `<div class="edges">${a}${b}</div>`;
}
function resume(hash){
  const match=/^#\/cs336\/(0[1-9]|1[0-9])(?:\/(\d{1,2}))?$/.exec(hash);
  by('resume').href=match?hash:path(1);
  by('resume').innerHTML=(match?'继续学习 · 第 '+match[1]+' 讲':'开始学习')+icon('arrow');
}
function show(){
  const m=/^#\/cs336\/(0[1-9]|1[0-9])(?:\/(\d{1,2}))?$/.exec(location.hash);
  current=m?Number(m[1]):1;chapter=chapters[lectures[current-1].num];
  pages=chapter?.pages||[];
  page=m&&m[2]>0&&m[2]<=pages.length?Number(m[2]):0;
  const l=lectures[current-1];
  menu(false);
  if(m){store('zf-last',location.hash);resume(location.hash)}
  document.title=m?`${page?pages[page-1][0]:l.title} · CS336 第 ${l.num} 讲`:'CS336 从零开始训练语言模型 · Zhifeng 的学习笔记';
  by('query').value='';catalog();
  content.innerHTML=`<div class="topline"><div class="kicker">LECTURE ${l.num} <i></i> <span>${l.teacher||'Guest Lecture'}</span></div>
   <button id="share" aria-label="复制笔记链接" title="复制笔记链接">${icon('link')}</button></div>
   <h2>${l.title}</h2>
   ${current<=3?`<a class="wide-entry" href="./cs336/${l.num}/#p${String(page||1).padStart(2,'0')}">${icon('book')}<span>宽屏 HTML</span> · 连续阅读与代码运行 ${icon('arrow')}</a>`:''}
   <div class="links">
    ${current===1?'<a href="./cs336/01/bilingual.pdf" target="_blank" rel="noopener">讲义 PDF</a>':''}
    ${l.video?ext(l.video,'课程录像','video'):''}
    ${l.slide?ext(l.slide,'原版课件','doc'):''}
    ${chapter?`<a href="./assets/${current===2?'pytorch.pdf':l.num+'/bilingual.pdf'}" target="_blank" rel="noopener">${icon('download')} 讲义 PDF</a><a href="./assets/${current===2?'':l.num+'/'}transcript.md" download="CS336-L${l.num}-Transcript.md">逐字稿 MD</a>`:''}
   </div>
   ${chapter?`<div class="tabs"><a class="${!page?'active':''}" href="${path(current)}">中文笔记</a><a class="${page?'active':''}" href="${url(l.num,1)}">中英逐字稿 · ${pages.length} 页</a></div>`:''}
   <div class="prose">${page?bilingual():summary(l)+edges()}</div>`;
  if(page&&current===2){
    const host=content.querySelector('.bilingual');
    mountLessonCode(host,notes.lectureSource);
    const code=host.querySelector('.lesson-code');
    const transcript=code.nextElementSibling;
    transcript.classList.add('transcript-start');
    const skip=document.createElement('button');
    skip.className='skip-code';
    skip.textContent='跳到本页逐字稿 ↓';
    skip.onclick=()=>{
      transcript.tabIndex=-1;
      transcript.focus({preventScroll:true});
      transcript.scrollIntoView({block:'start'});
    };
    code.before(skip);
  }
  if(page&&current!==2){
    const host=content.querySelector('.bilingual');
    const tools=document.createElement('div');
    tools.className='jump-tools';
    for(const [label,match] of [['中英逐字稿 ↓','课堂逐字稿'],['中文补充 ↓','中文补充'],['Python 跟练 ↓','Python 跟练']]){
      const target=[...host.querySelectorAll('p>strong')].find(el=>el.textContent.startsWith(match));
      if(!target)continue;
      const button=document.createElement('button');
      button.textContent=label;
      button.onclick=()=>{target.parentElement.tabIndex=-1;target.parentElement.focus({preventScroll:true});target.parentElement.scrollIntoView({block:'start'})};
      tools.append(button);
    }
    host.querySelector('h3').after(tools);
    const img=host.querySelector('img');
    if(img){
      const zoom=document.createElement('a');
      zoom.href=img.src;zoom.target='_blank';zoom.rel='noopener';zoom.title='打开大图';
      img.before(zoom);zoom.append(img);
    }
  }
  if(page)by('pageSelect').onchange=e=>location.hash=url(l.num,e.target.value);
  by('share').onclick=async()=>{const link=location.origin+location.pathname+url(l.num,page);try{await navigator.clipboard.writeText(link);toast('已复制本页链接')}catch{prompt('复制本页链接',link)}};
  if(m){reader.scrollIntoView({block:'start'});content.focus({preventScroll:true})}else window.scrollTo(0,0);
}
function theme(){const dark=root.dataset.theme==='dark';by('theme').innerHTML=icon(dark?'sun':'moon');by('theme').setAttribute('aria-label',dark?'切换到日间模式':'切换到夜间模式')}
by('theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';store('zf-theme',root.dataset.theme);theme()};
by('resources').onclick=()=>by('downloads').showModal();
by('dismiss').onclick=()=>by('downloads').close();
by('downloads').onclick=e=>{if(e.target===by('downloads')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}};
by('open').onclick=()=>menu(true);by('backdrop').onclick=by('closeMenu').onclick=()=>menu(false);
by('query').oninput=catalog;
small.addEventListener('change',()=>menu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.classList.contains('show')){menu(false);by('open').focus()}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');if(a&&a.hash===location.hash){e.preventDefault();show()}});
window.addEventListener('hashchange',show);
if('scrollRestoration' in history)history.scrollRestoration='manual';
theme();resume(read('zf-last')||'');show();
