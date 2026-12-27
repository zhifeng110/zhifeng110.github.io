"""Generate the responsive readers from a shared standalone template."""
import labs
import base64
import mimetypes
import re
from html import escape
from pathlib import Path

GROUPS = {1:'训练预算',5:'张量与精度',14:'einops',19:'运算量与测速',
          25:'算力与带宽',33:'梯度与优化器',40:'训练与显存优化'}
STEP = re.compile(r'<p><strong>(\d+) · (.+?)</strong>　(L\d+–\d+)</p>\n(<pre>.*?</pre>)', re.S)
PAIR = re.compile(r'<p><strong>(<a [^>]+>▶ [^<]+</a>)</strong></p>\n<blockquote>\n<p>(.*?)</p>\n</blockquote>\n<p>(.*?)</p>', re.S)

def build_wide(out, pages, prep, sources, lines):
    def embed(match):
        src=out / match[1]
        mime=mimetypes.guess_type(src.name)[0]
        uri='data:'+mime+';base64,'+base64.b64encode(src.read_bytes()).decode('ascii')
        return f'<figure><button class="zoom" title="查看大图"><img src="{uri}" alt="{match[2]}"></button><figcaption>{match[2]}</figcaption></figure>'

    dest=out/'cs336'/'02'
    dest.mkdir(parents=True,exist_ok=True)
    examples=labs.prepare(pages,dest,lines)
    toc,articles=[],[]
    for i,(title,body) in enumerate(pages,1):
        num=f'{i:02}'
        if i in GROUPS:
            group=GROUPS[i]
            if toc:toc.append('</div>')
            toc.append(f'<div class="group"><h3>{group}</h3>')
        title=escape(title)
        toc.append(f'<a href="#p{num}"><span>{num}</span>{title}</a>')
        meta,body=body.split('\n',1)
        meta=meta.replace('<p>', '<p class="meta">').replace('　·　','')
        code,body=body.split('<p><strong>课堂逐字稿 · 英文字幕与中文翻译</strong></p>')
        steps=STEP.findall(code)
        assert steps and len(steps)==code.count('<pre>')
        blocks=''.join(f'<details class="step" open><summary><span>{s} · {t}</span><small>{r}</small></summary>{pre}</details>' for s,t,r,pre in steps)
        body=PAIR.sub(r'<section class="pair"><div class="stamp">\1</div><blockquote lang="en"><p>\2</p></blockquote><p class="zh">\3</p></section>',body)
        body=re.sub(r'<p><img src="(assets/images/[^"]+)" alt="([^"]*)" /></p>',embed,body)
        body=body.replace('<p><strong>用英语复述</strong>', '<p class="recap"><strong>用英语复述</strong>')
        body=body.replace('<p><strong>校注</strong>', '<p class="correction"><strong>校注</strong>')
        body=body.replace('<p><strong>中文补充</strong>　','<h2 class="extra">中文补充</h2><p>')
        link,practice_link,lab=examples[i]
        if '<pre>' in body:
            action=practice_link if 'torch' in body.split('<pre>')[1].split('</pre>')[0] else f'<button class="try" data-practice="lab{num}">编辑并运行 ↑</button>'
            body=body.replace('</pre>',f'</pre><div class="practice">{action}</div>')
        articles.append(f"""<article id="p{num}" data-title="{title}">
<div class="folio"><span>CS336　/　02　·　{group}</span><span>STANFORD　/　SPRING 2026</span></div>
<h1><span>{num}</span>{title}</h1>{meta}
<div class="heading"><h2>课堂代码</h2><button class="skip" data-jump=".spoken">逐字稿 ↓</button><button class="skip" data-jump=".extra">中文补充 ↓</button></div>
<div class="modes"><button class="original" aria-pressed="true">课堂原码</button><button class="experiment" aria-pressed="false" aria-controls="lab{num}">▷ 动手运行</button>{link}</div>
<div class="source">{blocks}</div>{lab}
<h2 class="spoken">课堂逐字稿 <span>英文字幕与中文翻译</span></h2>
{body}

</article>""")
    write_reader(dest, '02', 'PyTorch 与模型训练的资源估算', 'assets/pytorch.pdf',
                 articles, toc, prep, sources, (183, 9, 90))


def write_reader(dest, lecture, title, pdf, articles, toc, prep, sources, counts):
    template=Path(__file__).with_name('wide.html').read_text()
    params={'NUM':str(int(lecture)), 'ID':lecture, 'TITLE':title, 'COUNT':str(len(articles)),
            'PDF':'https://zhifeng110.github.io/'+pdf, 'TOC':''.join(toc)+'</div>',
            'ARTICLES':''.join(articles), 'PREP':prep, 'SOURCES':sources, 'SCRIPTS':labs.scripts()}
    html=re.sub(r'@@([A-Z]+)@@',lambda m:params[m[1]],template)
    for key,n in zip(('class="pair"','<figure>','class="step"'),counts):
        if n is not None:assert html.count(key)==n,(lecture,key,html.count(key),n)
    (dest/'index.html').write_text(html)
