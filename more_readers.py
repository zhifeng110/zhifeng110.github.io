"""Build the first and third lecture using the shared wide reader and Python lab."""
import base64
import json
import re
from html import escape, unescape
from pathlib import Path
import labs
from wide import PAIR, write_reader

HERE=Path(__file__).resolve().parent
FIRST=HERE/'lesson01'
VIDEO='https://www.youtube.com/watch?v=JuoVZkPBiKk'
TRACE='https://cs336.stanford.edu/lectures/?trace=lecture_01'
SITE='https://zhifeng110.github.io/cs336/'
GROUPS={
    '01':{1:'从零开始',7:'模型发展与开放性',10:'课程与作业',13:'训练语言模型',
          16:'硬件与推理',20:'缩放规律',24:'数据与对齐',28:'分词基础',31:'从头实现 BPE'},
    '03':{1:'架构选择',4:'归一化',8:'前馈层与并行',11:'位置与 RoPE',
          14:'模型形状',18:'训练稳定性',23:'高效注意力'}
}
TITLES={'01':'课程概览与分词','03':'Transformer 架构与超参数'}
CAPTIONS={'course-staff':'2026 春季课程教学团队','gpt4-no-details':'技术报告中关于训练细节的说明',
'roller-flops':'不同规模下的计算量分布','divine-benevolence':'SwiGLU 论文中的实验观察',
'tokenized-example':'同一段文本的分词示例','transformer-architecture':'原始 Transformer 架构',
'compute-memory':'存储器与计算单元之间的数据搬运','prefill-decode':'提示处理和逐步生成',
'chinchilla-isoflop':'每条曲线对应同一训练计算预算'}
def figure(path,alt):
    mime='png' if path.suffix=='.png' else 'jpeg'
    uri=f'data:image/{mime};base64,'+base64.b64encode(path.read_bytes()).decode('ascii')
    return f'<figure><button class="zoom" title="查看大图"><img src="{uri}" alt="{alt}"></button><figcaption>{alt}</figcaption></figure>'

def exercises(path):
    return {int(i):s.strip() for i,s in re.findall(r'^# %% (\d+)\n(.*?)(?=^# %% |\Z)',path.read_text(),re.M|re.S)}

def anchor(href,label):
    return f'<a rel="noopener" target="_blank" href="{escape(href)}">{escape(label)}</a>'

def clock(seconds):
    return f'{seconds//60:02}:{seconds%60:02}'

def first_lecture():
    raw=(FIRST/'english.srt').read_text(encoding='utf-8-sig').strip().split('\n\n')
    starts=list(map(int,(FIRST/'breaks.txt').read_text().split()))
    zh=(FIRST/'chinese.txt').read_text().splitlines()
    assert len(raw)==1509 and len(zh)==len(starts)==71 and starts[0]==0
    def seconds(t):
        h,m,s=map(int,t[:8].split(':'))
        return h*3600+m*60+s
    times=[seconds(raw[n].splitlines()[1]) for n in starts]+[seconds(raw[-1].split('--> ')[1])+1]
    pairs=[]
    for k,(a,b) in enumerate(zip(starts,starts[1:]+[len(raw)])):
        en=' '.join(' '.join(entry.splitlines()[2:]) for entry in raw[a:b])
        stamp=anchor(f'{VIDEO}&t={times[k]}s','▶ '+clock(times[k]))
        pairs.append(f'<section class="pair"><div class="stamp">{stamp}</div><blockquote lang="en"><p>{escape(en)}</p></blockquote><p class="zh">{escape(zh[k])}</p></section>')
    rows=[line.split('|') for line in (FIRST/'sections.txt').read_text().splitlines()]
    steps=(FIRST/'lecture_01.py.txt').read_text().splitlines()
    examples=exercises(FIRST/'practice.txt')
    names=(FIRST/'headings.txt').read_text().splitlines()
    for i,(first,title,ranges,img,explain,tryit,recap) in enumerate(rows,1):
        left=int(first)
        right=int(rows[i][0]) if i<len(rows) else len(zh)
        meta=anchor(f'{VIDEO}&t={times[left]}s',f'▶ {clock(times[left])}–{clock(times[right])}')+anchor(TRACE,'原讲义 ↗')
        blocks=[]
        labels=names[i-1].split('|')
        assert len(labels)==len(ranges.split(','))
        for j,span in enumerate(ranges.split(','),1):
            lo,hi=map(int,span.split('-'))
            code='\n'.join(x.rstrip() for x in steps[lo-1:hi]).rstrip()
            blocks.append(f'<details class="step" open><summary><span>{j:02} · {escape(labels[j-1])}</span><small>L{lo}–{hi}</small></summary><pre><code class="language-python">{escape(code)}</code></pre></details>')
        body=''.join(pairs[left:right])
        if img!='–':body+=figure(FIRST/'images'/f'{img}.png',CAPTIONS[img])
        body+=f'<h2 class="extra">中文补充</h2><p>{escape(explain)}</p><p><strong>动手验证</strong>　{escape(tryit)}</p><p class="recap"><strong>用英语复述</strong>　{escape(recap)}</p>'
        yield title,meta,''.join(blocks),body,examples[i]

def third_lecture(out,lesson):
    examples=exercises(HERE/'practice03.txt')
    for i,(title,page) in enumerate(lesson['pages'],1):
        meta,rest=page.split('\n',1)
        meta=meta.removeprefix('<p>').removesuffix('</p>').replace('　·　','')
        head,body=rest.split('<p><strong>课堂逐字稿 · 英文字幕与中文意译</strong></p>')
        head=re.sub(r'<p><img src="(assets/03/images/[^"]+)" alt="([^"]*)" /></p>',lambda m:figure(out/m[1],m[2]),head)
        body=PAIR.sub(r'<section class="pair"><div class="stamp">\1</div><blockquote lang="en"><p>\2</p></blockquote><p class="zh">\3</p></section>',body)
        body=body.replace('<p><strong>中文补充</strong>　','<h2 class="extra">中文补充</h2><p>')
        body=body.replace('<p><strong>用英语复述 · 编者练习</strong>','<p class="recap"><strong>用英语复述 · 编者练习</strong>')
        body=body.replace('<p><strong>校注</strong>', '<p class="correction"><strong>校注</strong>')
        demo=examples.get(i)
        if not demo:
            match=re.search(r'<pre><code class="language-python">(.*?)</code></pre>',body,re.S)
            demo=unescape(match[1]).strip()
            body=body.replace(match[0],match[0]+f'<div class="practice"><button class="try" data-practice="lab{i:02}">编辑并运行 ↑</button></div>')
        assert '<h2 class="extra">' in body and 'class="pair"' in body
        yield title,meta,head,body,demo

def notebook(dest,lecture,items):
    cells=[]
    for i,(title,_,_,_,code) in enumerate(items,1):
        compile(code,title,'exec')
        key=f'{lecture}{i:02}'
        for kind,prefix,src in [('markdown','topic',f'## {i:02} · {title}\n[返回讲义]({SITE}{lecture}/#p{i:02})'),('code','practice',code)]:
            tag=prefix+key
            cell=dict(cell_type=kind,id=tag,metadata={'id':tag},source=src.splitlines(True))
            if kind=='code':cell.update(execution_count=None,outputs=[])
            cells.append(cell)
    data=dict(cells=cells,metadata={'kernelspec':{'name':'python3','language':'python','display_name':'Python 3'}},nbformat=4,nbformat_minor=5)
    (dest/'lab.ipynb').write_text(json.dumps(data,ensure_ascii=False,indent=1)+'\n')

def build_more(out,third):
    for lecture in ('01','03'):
        first=lecture=='01'
        dest=out/'cs336'/lecture
        dest.mkdir(exist_ok=True,parents=True)
        if first:
            items=list(first_lecture())
            prep='<p>原始 Python 讲义中的 text、link、image 和 @inspect 供课堂演示工具使用。「动手运行」提供可独立运行的编者练习，可更改输入后重试。首次运行需要联网加载 Python。</p><p>N 表示参数量，D 表示训练 token 数，C 表示训练计算量。B 和 T 作数量后缀时分别表示十亿和万亿。</p>'
            sources='<p>Stanford CS336 · 2026 春季 · Percy Liang。英文收录 1,509 条字幕，按 71 段配中文意译，压缩口语重复和部分细节，未逐字听校。原讲义代码与配图归原作者。中文补充及练习由编者整理。</p><ul>'
            for href,label in [(VIDEO,'课堂视频'),(TRACE,'斯坦福可执行讲义'),('https://github.com/xuhu0115/CS336_2026_Spring_learning_notes/tree/HEAD/caption','英文 SRT 存档 · xuhu0115'),('https://github.com/crycryout/cs336ScriptsAndDoc/blob/HEAD/subtitles/L01/lecture.en-US.vtt','英文 VTT 核对 · crycryout'),('https://github.com/Romanrose/llm_learn/tree/28ae2b2d7810c61c76c208f0efc1ce040d616cc6/courses/models-agents/cs336-2026/notes/lecture-01','断段与双语参照 · Romanrose'),('https://arxiv.org/abs/1508.07909','子词分词 · Sennrich 等'),('https://arxiv.org/abs/2203.15556','Chinchilla 缩放规律')]:
                sources+='<li>'+anchor(href,label)+'</li>'
            sources+='</ul>'
        else:
            items=list(third_lecture(out,third))
            prep,sources=third['prep'],third['sources']
        assert len(items)==(35 if first else 25)
        notebook(dest,lecture,items)
        toc,articles=[],[]
        for i,(title,meta,blocks,body,demo) in enumerate(items,1):
            num=f'{i:02}'
            if i in GROUPS[lecture]:
                group=GROUPS[lecture][i]
                if toc:toc.append('</div>')
                toc.append(f'<div class="group"><h3>{group}</h3>')
            title=escape(title)
            toc.append(f'<a href="#p{num}"><span>{num}</span>{title}</a>')
            lab=labs.editor(num,'<b>Python · 配套练习</b>',demo)
            colab=labs.COLAB.replace('/02/','/'+lecture+'/')+'#scrollTo=practice'+lecture+num
            articles.append(f"""<article id="p{num}" data-title="{title}">
<div class="folio"><span>CS336　/　{lecture}　·　{group}</span><span>STANFORD　/　SPRING 2026</span></div>
<h1><span>{num}</span>{title}</h1><p class="meta">{meta}</p>
<div class="heading"><h2>{"课堂代码" if first else "课堂课件"}</h2><button class="skip" data-jump=".spoken">逐字稿 ↓</button><button class="skip" data-jump=".extra">中文补充 ↓</button></div>
<div class="modes"><button class="original" aria-pressed="true">{"课堂原码" if first else "原版课件"}</button><button class="experiment" aria-pressed="false" aria-controls="lab{num}">▷ 动手运行</button><a class="colab" href="{colab}" rel="noopener" target="_blank">Colab ↗</a></div>
<div class="source">{blocks}</div>{lab}
<h2 class="spoken">课堂逐字稿 <span>英文字幕与中文意译</span></h2>
{body}
</article>""")
        pdf='cs336/01/bilingual.pdf' if first else 'assets/03/bilingual.pdf'
        write_reader(dest,lecture,TITLES[lecture],pdf,articles,toc,prep,sources,(71,9,None) if first else (124,25,0))
