// Render the original Python segments in the same order as the lesson notes.
function mountLessonCode(host, source) {
  const label = [...host.children].find(node => node.textContent.trim() === '课堂代码');
  if (!label) return;
  const container = document.createElement('div');
  container.className = 'lesson-code';
  label.before(container);
  // Highlight only text nodes so that copying preserves the original Python.
  function colorize(node) {
    const tokens = /#[^\n]*|"""[^\n]*?"""|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:def|class|for|in|is|and|or|not|return|if|else|raise|assert|True|False|None|lambda|import|from)\b|\b\d+(?:\.\d+)?(?:e[-+]?\d+)?\b/g;
    const raw=node.textContent;
    let offset=0;
    const fragment=document.createDocumentFragment();
    for (const t of raw.matchAll(tokens)) {
      const span=document.createElement('span');
      span.className=t[0][0]==='#'?'comment':/^["']/.test(t[0])?'str':/^\d/.test(t[0])?'num':'kw';
      span.textContent=t[0];
      fragment.append(raw.slice(offset,t.index),span);
      offset=t.index+t[0].length;
    }
    fragment.append(raw.slice(offset));
    node.replaceChildren(fragment);
  }
  const blocks = [];
  while (label.nextElementSibling?.nextElementSibling?.tagName === 'PRE') {
    const heading = label.nextElementSibling, pre = heading.nextElementSibling;
    const range = heading.textContent.match(/L(\d+)–(\d+)$/);
    if(!range) break;
    const block = document.createElement('div');
    block.className = 'lesson-step';
    const title = document.createElement('div');
    title.className = 'lesson-heading';
    const name = document.createElement('b');
    name.textContent = heading.querySelector('strong').textContent;
    const loc = document.createElement('span');
    loc.textContent=range[0];
    title.append(name,loc);
    heading.remove();
    colorize(pre.querySelector("code"));
    block.append(title,pre);
    block.hidden = !!blocks.length;
    blocks.push(block);
    container.append(block);
  }
  if(!blocks.length){container.remove();return}
  label.remove();
  const bar=document.createElement('div');
  bar.className='lesson-bar';
  bar.innerHTML='<strong>课堂代码</strong><span aria-live="polite"></span><button type="button" class="view-source">完整源码</button>';
  container.prepend(bar);
  const controls=document.createElement('div');
  controls.className='lesson-controls';
  controls.innerHTML='<button type="button" class="step-forward">下一段 ↓</button><button type="button" class="step-all">展开全部</button><button type="button" class="copy-code">复制本页代码</button>';
  container.append(controls);
  let count=1;
  const [forward,all,copy]=controls.querySelectorAll('button');
  function update(n,scroll=false){
    const prev=count;
    count=n;
    const end=count===blocks.length;
    blocks.forEach((b,i)=>b.hidden=i>=n);
    bar.querySelector('span').textContent=count+' / '+blocks.length+' 段';
    forward.hidden=end;
    all.hidden=blocks.length===1;
    all.textContent=end?'收起后续段落':'展开全部';
    if(scroll) (n<prev ? container : blocks[prev]).scrollIntoView({block:'start'});
  }
  forward.onclick=()=>update(count+1,true);
  all.onclick=()=>update(count===blocks.length?1:blocks.length,true);
  copy.onclick=async()=>{
    const raw=blocks.map(b=>b.querySelector('code').textContent).join('\n');
    try{
      await navigator.clipboard.writeText(raw);
      copy.textContent='已复制 '+blocks.length+' 段';
    }catch{
      update(blocks.length);
      copy.textContent='请长按代码复制';
    }
    setTimeout(()=>copy.textContent='复制本页代码',1800);
  };
  bar.querySelector('button').onclick=()=>{
    const modal=document.createElement('dialog');
    modal.className='script-dialog';
    modal.setAttribute('aria-label','完整课堂源码');
    modal.innerHTML='<div><b>lecture_02.py</b><button type="button">关闭 ×</button></div><pre tabindex="0"></pre>';
    const pre=modal.querySelector('pre');
    const start=Number(blocks[0].querySelector('.lesson-heading span').textContent.match(/\d+/)[0]);
    const ranges=blocks.map(b=>b.querySelector('.lesson-heading span').textContent.match(/\d+/g).map(Number));
    const lines=source.split('\n');
    let target;
    lines.forEach((line,index)=>{
      const num=index+1;
      const elem=document.createElement('span');
      elem.textContent=line+'\n';
      elem.dataset.number=num;
      if(ranges.some(([a,b])=>a<=num&&num<=b))elem.className='selected-line';
      if(num===start)target=elem;
      pre.append(elem);
    });
    modal.querySelector('button').onclick=()=>modal.close();
    modal.onclose=()=>modal.remove();
    document.body.append(modal);
    modal.showModal();
    if(target)pre.scrollTop=target.offsetTop-55;
  };
  update(1);
}
