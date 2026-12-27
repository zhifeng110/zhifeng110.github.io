"""Print one variable-height PDF page per section with Playwright Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parent/'docs/cs336/01'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=browser.new_page()
    p.goto((root/'index.html').as_uri())
    p.emulate_media(media='print')
    p.add_style_tag(content="""
    body,main,article{width:210mm;margin:0}main{container-type:normal}
    article,article+article{margin:0;padding:10mm 11mm 8mm}
    .pair{grid-template-columns:1fr 1fr;column-gap:16px;align-items:start}
    blockquote,.zh,article p{font-size:13px;line-height:1.65}
    h1{font-size:24px}h2{font-size:16px}pre{font-size:12px;line-height:1.52}
    .meta{margin-bottom:15px}figure img{max-height:320px!important}
    .print-end{display:flex;justify-content:space-between;border-top:1px solid #b9cfd2;
               padding-top:10px;color:#53677a;margin-top:20px;font-size:11px}
    """)
    p.evaluate('document.fonts.ready')
    p.evaluate("""()=>{
        const all=[...document.querySelectorAll('article')];
        for(const el of all){
            const url='https://zhifeng110.github.io/cs336/01/#'+el.id;
            el.insertAdjacentHTML('beforeend','<div class="print-end"><a href="'+url+'">打开本节网页 · 运行 Python 练习 ↗</a><span>英文依字幕，中文为意译　·　'+el.id.slice(1)+' / 35</span></div>');
        }
        const css=document.createElement('style');
        css.textContent=all.map(el=>'@page '+el.id+'{size:210mm '+(Math.ceil(el.getBoundingClientRect().height)+8)+'px;margin:0}#'+el.id+'{page:'+el.id+'}').join(' ');
        document.head.append(css);
        document.title='CS336 第 1 讲 · 课程概览与分词';
    }""")
    p.pdf(path=str(root/'bilingual.pdf'),prefer_css_page_size=True,print_background=True,outline=True)
    browser.close()
