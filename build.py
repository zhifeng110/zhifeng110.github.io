"""Build a static copy of the notes. Run next to a checkout of the notes repository."""
import json,re,shutil,sys
from html import escape
from pathlib import Path
from markdown_it import MarkdownIt
from wide import build_wide
from more_readers import build_more

here=Path(__file__).resolve().parent
out=here/'docs'
root=Path(sys.argv[1]) if len(sys.argv)>1 else here.parent/'stanford-cs336-2026-notes'
md=MarkdownIt('commonmark',{'html':False}).enable('table')
def render(text):
    return md.render(text.strip()).replace('<a href=', '<a rel="noopener" target="_blank" href=')
syllabus=(root/'README.md').read_text()
headings=['语言模型在学什么？','从张量形状估算计算量','解码器如何处理上下文？','长序列与稀疏计算','GPU 与 TPU 怎样加速计算？','怎样测量一个算子？','多张卡如何交换数据？','训练状态如何分片？','如何分配计算预算？','推理的两个阶段','缩放实验怎么设计？','如何衡量模型表现？','选择预训练语料','从原始文本到训练数据','从预训练到对齐','用可验证的奖励训练模型','把图像送进语言模型']
short=['课程概览与分词','PyTorch 与资源核算','Transformer 架构','长上下文与 MoE','GPU、TPU 与注意力','Triton 与算子融合','集合通信与并行','ZeRO 与 FSDP','缩放定律与计算预算','推理与 KV 缓存','缩放与超参数迁移','评估语言模型','预训练数据来源','过滤、去重与合成','SFT、RLHF 与 DPO','推理强化学习','多模态语言模型','Daniel Selsam','Dan Fu']
rows=[s for s in syllabus.splitlines() if re.match(r'^\| \d\d \|',s)]
assert len(rows)==len(short)
lectures=[]
for n,row in enumerate(rows,1):
    item={'num':f'{n:02}','label':short[n-1],'title':short[n-1]}
    for key,caption in [('video','观看'),('slide','讲义')]:
        a=re.search(r'\['+caption+r'\]\((https://[^)]+)\)',row)
        if a:item[key]=a[1]
    if n<=17:
        data=(root/f'lectures/{n:02}/README.md').read_text().strip()
        parts=data.split('\n\n')
        item['title']=parts[0].split('　',1)[1]
        item['teacher']='Percy Liang' if n in [1,2,6,7,10,12,13,14,17] else 'Tatsunori Hashimoto'
        start=4 if n in (2,3,4) else 2
        body,answer=data.split('<details>',1)
        ps=body.strip().split('\n\n')[start:]
        example=next(j for j,v in enumerate(ps) if v.startswith(('**算例','**练习')))
        item['heading']=headings[n-1]
        item['intro']=render(ps[0])
        item['body']=render('\n\n'.join(ps[1:example]))
        item['demo']=render(ps[example].replace('**算例。**','').replace('**练习。**',''))
        item['labelDemo']='动手练习' if ps[example].startswith('**练习') else '举个例子'
        item['aside']=render(ps[example+1].removeprefix('> 旁白　').removeprefix('> '))
        item['quiz']=render(re.sub(r'^\*\*自测 \d+。\*\*','',ps[example+2]))
        item['source']=render('\n\n'.join(ps[example+3:]))
        item['answer']=render(answer.split('</summary>',1)[1].split('</details>')[0])
    lectures.append(item)
bi=(root/'lectures/02/bilingual.md').read_text()
pages=[]
for entry in re.split(r'(?m)^## (?=\d\d　)',bi)[1:]:
    title,details=entry.strip().split('\n',1)
    content=re.split(r'(?m)^---\s*$|^## 资料与延伸阅读',details)[0]
    pages.append([title[3:],render(content.replace('](images/','](assets/images/'))])
assert len(pages)==44
prep=render(bi.split('**跟练准备**')[1].split('---')[0])
sources=render(bi.split('## 资料与延伸阅读')[-1])
# Slides and time-aligned bilingual notes use their own images and assets.
lessons={}
for num in ('03','04'):
    folder=root/'lectures'/num
    dest=out/'assets'/num
    src=(folder/'bilingual.md').read_text()
    topics=[]
    for chunk in re.split(r'(?m)^## (?=\d\d　)',src)[1:]:
        title,details=chunk.strip().split('\n',1)
        content=re.split(r'(?m)^---\s*$|^## 资料与延伸阅读',details)[0]
        topics.append([title[3:],render(content.replace('](images/',f'](assets/{num}/images/'))])
    assert topics and all('<blockquote>' in html and '中文补充' in html for _,html in topics)
    intro=src.split('**阅读说明**')[1].split('| 学习页')[0]
    lessons[num]={'pages':topics,'prep':render(intro),'sources':render(src.split('## 资料与延伸阅读')[-1])}
    shutil.copytree(folder/'images',dest/'images',dirs_exist_ok=True)
    for file in ('english.srt','bilingual.pdf','transcript.md','study.html'):
        shutil.copyfile(folder/file,dest/file)
    print(num, len(topics), 'bilingual pages')
(out/'notes.js').write_text('const notes = '+json.dumps(dict(lessons=lessons,lectures=lectures,pages=pages,prep=prep,sources=sources,lectureSource=(root/'lectures/02/lecture_02.py.txt').read_text()),ensure_ascii=False,indent=1)+';\n')
shutil.copytree(root/'lectures/02/images',out/'assets/images',dirs_exist_ok=True)
for src,name in [('guide/CS336-zh.pdf','course.pdf'),('lectures/02/bilingual.pdf','pytorch.pdf'),('lectures/02/english.srt','pytorch.srt'),('lectures/02/study.html','pytorch-study.html'),('lectures/02/transcript.md','transcript.md')]:
    shutil.copyfile(root/src,out/'assets'/name)
(out/'.nojekyll').touch()
print(f'{len(lectures)} entries, {len(pages)} bilingual pages')

build_wide(out,pages,prep,sources,(root/'lectures/02/lecture_02.py.txt').read_text().splitlines())
build_more(out,lessons['03'])
