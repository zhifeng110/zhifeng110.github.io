// Highlight the original source and the editable exercises with the same grammar.
Prism.languages.insertBefore('python','number',{'call':/\b[a-zA-Z_]\w*(?=\s*\()/});
const paint=source=>Prism.highlight(source,Prism.languages.python,'python');
for(const code of document.querySelectorAll('pre code.language-python'))code.innerHTML=paint(code.textContent);

function showExample(section,active){
  section.querySelector('.source').hidden=active;
  section.querySelector('.lab').hidden=!active;
  section.querySelector('.original').setAttribute('aria-pressed',!active);
  section.querySelector('.experiment').setAttribute('aria-pressed',active);
}
function editorPaint(field){
  field.previousElementSibling.innerHTML=paint(field.value+'\n');
}
for(const lab of document.querySelectorAll('.lab')){
  const field=lab.querySelector('textarea'),section=lab.closest('article');
  section.querySelector('.original').onclick=()=>showExample(section,false);
  section.querySelector('.experiment').onclick=()=>showExample(section,true);
  const jump=section.querySelector('.try');
  if(jump)jump.onclick=()=>{showExample(section,true);section.querySelector('.modes').scrollIntoView()};
  field.oninput=()=>{editorPaint(field);lab.querySelector('output').hidden=true};
  editorPaint(field);
  const choices=lab.querySelector('select');
  if(choices){
    const drafts=[field.defaultValue,choices.options[1].dataset.code];
    let selected=0;
    choices.selectedIndex=0;
    choices.onchange=()=>{
      if(active===lab)stopRunner('已停止');
      drafts[selected]=field.value;
      selected=choices.selectedIndex;
      field.value=drafts[selected];field.oninput();
    };
  }
  field.onkeydown=e=>{
    if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){
      e.preventDefault(); if(active!==lab)runExample(lab);
    }
    if(e.key==='Enter'&&!e.ctrlKey&&!e.metaKey&&!e.isComposing){
      const prev=field.value.slice(0,field.selectionStart).split('\n').pop();
      const indent=prev.match(/^ */)[0]+(prev.trimEnd().endsWith(':')?'    ':'');
      if(indent){e.preventDefault();field.setRangeText('\n'+indent,field.selectionStart,field.selectionEnd,'end');field.oninput()}
    }
  };
  lab.querySelector('.run').onclick=()=>runExample(lab);
  lab.querySelector('.reset').onclick=()=>{
    if(active===lab)stopRunner('已停止');
    field.value=choices?.selectedOptions[0].dataset.code||field.defaultValue;field.oninput();
  };
}

// No Python or remote dependencies are loaded while reading.
function pythonWorker(){
  let py;
  self.onmessage=async({data})=>{
    if(!py){
      const indexURL='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
      try{
        importScripts(indexURL+'pyodide.js');
        py=await loadPyodide({indexURL});
      }catch{postMessage({type:'failed'});return}
    }
    postMessage({type:'ready'});
    let out='';
    const write=line=>{
      if(out.length<12000)out+=(line+'\n').slice(0,12000-out.length);
    };
    py.setStdout({batched:write});
    py.setStderr({batched:write});
    const scope=py.toPy({__name__:'__main__'});
    let error=false;
    try{
      const value=py.runPython(data,{globals:scope,filename:'exercise.py'});
      if(value!==undefined){write(String(value));value?.destroy?.()}
    }catch(e){
      error=true;
      const trace=String(e.message).split('File "exercise.py"');
      write(trace.length>1?'exercise.py'+trace.slice(1).join('File "exercise.py"'):e.message);
    }finally{scope.destroy()}
    postMessage({type:'result',out:out.trimEnd()+(out.length>=12000?'\n… 输出过长，已截断。':''),error});
  };
}
let worker,active,timer;
function feedback(lab,msg,error=false){
  const out=lab.querySelector('output');
  out.hidden=false;out.classList.toggle('error',error);out.textContent=msg;
}
function complete(msg,error=false){
  clearTimeout(timer);
  active.querySelector('.run').textContent='▶ 运行';
  active.querySelector('textarea').readOnly=false;
  feedback(active,msg,error);
  active=null;
}
function stopRunner(msg,error=false){
  if(worker)worker.terminate();
  worker=null;
  if(active)complete(msg,error);
}
function runExample(lab){
  if(active===lab){stopRunner('已停止');return}
  if(active)stopRunner('已切换到其他练习。');
  active=lab;
  const field=lab.querySelector('textarea');
  field.readOnly=true;
  lab.querySelector('.run').textContent='■ 停止';
  feedback(lab,worker?'正在运行…':'首次加载 Python 环境，约 14 MB…');
  const failed=()=>stopRunner('Python 环境加载失败，请检查网络后重试，或打开 Colab。',true);
  try{
    if(!worker){
      const blob=new Blob(['('+pythonWorker.toString()+')()'],{type:'text/javascript'});
      const url=URL.createObjectURL(blob);
      try{worker=new Worker(url)}finally{URL.revokeObjectURL(url)}
    }
    const instance=worker;
    worker.onerror=()=>{if(worker===instance)failed()};
    worker.onmessage=({data})=>{
      if(worker!==instance||active!==lab)return;
      if(data.type==='failed')failed();
      if(data.type==='ready'){
        clearTimeout(timer);
        feedback(lab,'正在运行…');
        timer=setTimeout(()=>stopRunner('运行超过 10 秒，已停止。请检查循环或缩小数据量。',true),10000);
      }
      if(data.type==='result')complete(data.out||'执行完成，无输出。可用 print() 查看变量。',data.error);
    };
    timer=setTimeout(failed,60000);
    worker.postMessage(field.value);
  }catch{failed()}
}
