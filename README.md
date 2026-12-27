# Zhifeng 的学习笔记

**[打开学习首页](https://zhifeng110.github.io/)**　·　[CS336 课程笔记仓库](https://github.com/zhifeng110/stanford-cs336-2026-notes)

## Stanford CS336 · 从零开始训练语言模型

[从第 1 讲开始](https://zhifeng110.github.io/#/cs336/01)　·　[第 2 讲 PyTorch 课堂代码与中英逐字稿](https://zhifeng110.github.io/#/cs336/02/1)　·　[中文讲义合订本](docs/assets/course.pdf)

**第 3 讲**　[Transformer 架构 · 25 页](https://zhifeng110.github.io/#/cs336/03/1) · [双语详解](https://github.com/zhifeng110/stanford-cs336-2026-notes/blob/main/lectures/03/bilingual.md) · [逐字稿](https://github.com/zhifeng110/stanford-cs336-2026-notes/blob/main/lectures/03/transcript.md) · [PDF](https://github.com/zhifeng110/stanford-cs336-2026-notes/blob/main/lectures/03/bilingual.pdf)

**第 4 讲**　[长上下文与 MoE · 29 页](https://zhifeng110.github.io/#/cs336/04/1) · [双语详解](https://github.com/zhifeng110/stanford-cs336-2026-notes/blob/main/lectures/04/bilingual.md) · [逐字稿](https://github.com/zhifeng110/stanford-cs336-2026-notes/blob/main/lectures/04/transcript.md) · [PDF](https://github.com/zhifeng110/stanford-cs336-2026-notes/blob/main/lectures/04/bilingual.pdf)

**[第 2 讲 · 连续阅读与动手运行](https://zhifeng110.github.io/cs336/02/)**　·　[在 Colab 运行 PyTorch](https://colab.research.google.com/github/zhifeng110/zhifeng110.github.io/blob/main/docs/cs336/02/lab.ipynb)

第二讲的 44 节可以连续阅读。点「动手运行」可编辑 Python 练习，首次运行从 jsDelivr 加载 Pyodide 0.27.7。练习在浏览器的 Web Worker 内运行，每次使用独立的变量空间，刷新将丢弃修改。阅读和语法高亮可离线使用。PyTorch 示例可在 Colab 或本地 Jupyter 运行。课堂计算版合并了原文件中的相关片段，补齐导入和输出，网页「课堂原码」保留原文。

电脑端从左侧目录选择课程，手机端点右上角的“选课”。每讲都可以直接分享链接，浏览器会记住上次打开的课次。

## 更新站点

网页从本仓库的 `main` 分支 `docs/` 发布。将笔记仓库和本站检出在同一级目录，安装 Python 的 `markdown-it-py` 后运行 `python3 build.py`，检查并提交更新后的 `docs/`。运行 `python3 -m http.server -d docs` 可在本机预览。
