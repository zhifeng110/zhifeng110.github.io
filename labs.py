"""Prepare browser examples and independent runnable Colab cells."""
from classroom import classroom
import json
import re
from html import escape, unescape
from pathlib import Path

HERE = Path(__file__).parent
COLAB = 'https://colab.research.google.com/github/zhifeng110/zhifeng110.github.io/blob/main/docs/cs336/02/lab.ipynb'
EXAMPLES = {int(n): code.strip() for n, code in re.findall(
    r'^# %% (\d+)\n(.*?)(?=^# %% |\Z)', (HERE/'exercises.py').read_text(), re.M | re.S)}

# Add explicit observations to examples which would otherwise only assert.
OBSERVE = {
    10: 'else:\n    print("本环境没有支持 BF16 的 CUDA 设备，已跳过。")',
    14:'print(y.shape)', 15:'print(z)', 16:'print(scores.shape)', 18:'print(y)',
    23:'else:\n    print("未检测到 CUDA，已跳过 GPU 同步计时。")',
    33:'print(sum(p.numel() for p in net.parameters()))',
    36:'print(x.grad.shape, w.grad.shape)', 40:'print("更新前的损失", loss.item())',
    41:'print("更新后的权重", model.weight.detach())', 42:'print(x.grad.shape)'
}

def prepare(pages, dest, lines):
    cells=[]
    def cell(kind, key, content):
        item=dict(cell_type=kind, id=key, metadata={'id':key}, source=content.splitlines(True))
        if kind=='code':
            compile(content, key, 'exec')
            item.update(execution_count=None, outputs=[])
        cells.append(item)
    cell('markdown','intro02',"""# CS336 · 第 2 讲动手实验
每一节可以独立运行。点代码左侧的 ▶，或按 Shift + Enter。含张量的跟练需要 PyTorch 2.x 和 einops ≥ 0.6，部分实验需要在「运行时」选择支持 CUDA 的 GPU。没有 GPU 时会提示跳过对应操作。

课堂计算版按原行号合并依赖，移除演示工具，用 print 展示观察点。独立练习紧跟其后。第 41 节补齐了上一节的初始化。网页上的改动不会同步到此处。

[返回中英讲义](https://zhifeng110.github.io/cs336/02/) · [完整课程源码](https://github.com/zhifeng110/stanford-cs336-2026-notes/blob/main/lectures/02/lecture_02.py.txt)""")
    labs={}
    for i,(title,body) in enumerate(pages,1):
        num=f'{i:02}'
        match=re.search(r'<pre><code class="language-python">(.*?)</code></pre>', body.split('课堂逐字稿 · ')[1], re.S)
        practice=unescape(match[1]).strip() if match else ''
        demo=EXAMPLES.get(i,practice)
        assert demo
        compile(demo, num, 'exec')
        source=practice or demo
        if 'torch' in source:
            setup='import torch\n'
            if 14<=i<=18:
                setup+='from einops import einsum, reduce, rearrange\n'
            if i==41:
                setup+='model = torch.nn.Linear(3, 1)\nopt = torch.optim.SGD(model.parameters(), lr=0.01)\n'
            source=setup+'\n'+source
        if i in OBSERVE: source+='\n'+OBSERVE[i]
        cell('markdown','topic02'+num,f'## {num} · {title}')
        lesson=classroom(i,lines)
        if lesson:
            cell('code','lesson02'+num,lesson)
            cell('markdown','label02'+num,'**独立练习**')
        cell('code','practice02'+num,source)
        link=f'<a class="colab" href="{COLAB}#scrollTo=practice02{num}" rel="noopener" target="_blank">{"PyTorch · " if "torch" in source else ""}Colab ↗</a>'
        label='跟练示例' if practice==demo else '配套练习'
        primary=link
        if lesson:
            primary=f'<a class="colab" href="{COLAB}#scrollTo=lesson02{num}" rel="noopener" target="_blank" title="打开本节课堂计算版">{"PyTorch · " if "torch" in lesson else ""}Colab ↗</a>'
        label_html=f'<b>Python · {label}</b>'
        if lesson and 'torch' not in lesson:
            label_html=f'<select aria-label="选择运行内容"><option>{label}</option><option data-code="{escape(lesson)}">课堂计算版</option></select>'
        labs[i]=(primary,link,editor(num,label_html,demo,"torch" in source+lesson))
    notebook=dict(cells=cells,metadata={'kernelspec':{'name':'python3','language':'python','display_name':'Python 3'}},nbformat=4,nbformat_minor=5)
    (dest/'lab.ipynb').write_text(json.dumps(notebook,ensure_ascii=False,indent=1)+'\n')
    return labs

def scripts():
    vendor=HERE/'vendor'
    license_text=(vendor/'prism-LICENSE').read_text()
    parts=[f'/* PrismJS 1.30.0\n{license_text} */', 'window.Prism={manual:true};']
    parts.extend((vendor/f'prism-{part}.min.js').read_text() for part in ['core','python'])
    return '\n'.join([*parts, (HERE/'runner.js').read_text()])


def editor(num,label_html,demo,torch=False):
    return f"""<div class="lab" id="lab{num}" hidden>
<div class="controls">{label_html}<button class="reset">重置</button><button class="run">▶ 运行</button></div>
<div class="editor"><pre aria-hidden="true"></pre><textarea aria-label="编辑第 {num} 节的 Python 练习" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" maxlength="12000">{escape(demo)}</textarea></div>
<output role="status" hidden></output>
<div class="hint">在本机浏览器运行，首次需联网加载 Python。可改代码后按 Ctrl / ⌘ + Enter。{"张量示例请打开 Colab。" if torch else ""}</div></div>"""
