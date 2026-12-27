# CS336 第 03 讲　Transformer 架构与超参数 · 中英逐字稿

**Stanford · 2026 春季 · Tatsunori Hashimoto**　·　[在线分节阅读](https://zhifeng110.github.io/#/cs336/03/1) · [课堂录像](https://www.youtube.com/watch?v=lVynu4bo1rY) · [课程讲义](https://cs336.stanford.edu/lectures/lecture_03.pdf)

英文按时间收录 2,020 条字幕。中文分 124 段意译，合并重复和语气词。英文保留 18 处 [INAUDIBLE]，未逐字听校。时间为累计分秒，点击可跳到 YouTube 对应位置。

| 学习页 | 主题 | 时间 | 课件页 |
|---|---|---|---|
| 01 | [这一讲要学会选什么架构](https://zhifeng110.github.io/#/cs336/03/1) | [00:05](https://www.youtube.com/watch?v=lVynu4bo1rY&t=5s) | 1–2 |
| 02 | [从原版 Transformer 到作业里的现代版本](https://zhifeng110.github.io/#/cs336/03/2) | [01:47](https://www.youtube.com/watch?v=lVynu4bo1rY&t=107s) | 3–4 |
| 03 | [用什么证据判断一种设计值得用](https://zhifeng110.github.io/#/cs336/03/3) | [02:57](https://www.youtube.com/watch?v=lVynu4bo1rY&t=177s) | 5–9 |
| 04 | [Pre-Norm 为什么更容易训练深层模型](https://zhifeng110.github.io/#/cs336/03/4) | [07:31](https://www.youtube.com/watch?v=lVynu4bo1rY&t=451s) | 10–12 |
| 05 | [为什么有的模型在分支末尾再做归一化](https://zhifeng110.github.io/#/cs336/03/5) | [12:46](https://www.youtube.com/watch?v=lVynu4bo1rY&t=766s) | 13 |
| 06 | [LayerNorm 和 RMSNorm 到底差哪一步](https://zhifeng110.github.io/#/cs336/03/6) | [13:56](https://www.youtube.com/watch?v=lVynu4bo1rY&t=836s) | 14–17 |
| 07 | [许多模型为什么省掉线性层偏置](https://zhifeng110.github.io/#/cs336/03/7) | [18:02](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1082s) | 18–19 |
| 08 | [为什么 FFN 的两次投影之间要加激活](https://zhifeng110.github.io/#/cs336/03/8) | [20:15](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1215s) | 20–21 |
| 09 | [SwiGLU 怎么让一个投影控制另一个投影](https://zhifeng110.github.io/#/cs336/03/9) | [21:32](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1292s) | 22–26 |
| 10 | [注意力和 FFN 能不能并行算](https://zhifeng110.github.io/#/cs336/03/10) | [27:16](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1636s) | 27–29 |
| 11 | [为什么注意力需要位置线索](https://zhifeng110.github.io/#/cs336/03/11) | [31:04](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1864s) | 30 |
| 12 | [RoPE 的点积为什么主要看相对位置](https://zhifeng110.github.io/#/cs336/03/12) | [32:24](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1944s) | 31–34 |
| 13 | [在注意力代码的哪一步应用 RoPE](https://zhifeng110.github.io/#/cs336/03/13) | [38:15](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2295s) | 35 |
| 14 | [为什么普通 FFN 常用 4d，门控约用 8d/3](https://zhifeng110.github.io/#/cs336/03/14) | [43:40](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2620s) | 36–41 |
| 15 | [头数乘头维为什么常等于模型宽度](https://zhifeng110.github.io/#/cs336/03/15) | [49:53](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2993s) | 42–43 |
| 16 | [想加模型容量，选加宽还是加深](https://zhifeng110.github.io/#/cs336/03/16) | [51:31](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3091s) | 44–46 |
| 17 | [扩大词表是在换什么](https://zhifeng110.github.io/#/cs336/03/17) | [55:11](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3311s) | 47 |
| 18 | [大规模预训练还有必要做正则化吗](https://zhifeng110.github.io/#/cs336/03/18) | [59:18](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3558s) | 48–51 |
| 19 | [为什么数值稳定性也算架构问题](https://zhifeng110.github.io/#/cs336/03/19) | [65:01](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3901s) | 52–53 |
| 20 | [输出 z-loss 为什么惩罚 logsumexp](https://zhifeng110.github.io/#/cs336/03/20) | [67:06](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4026s) | 54 |
| 21 | [QK Norm 是加在哪个位置](https://zhifeng110.github.io/#/cs336/03/21) | [69:27](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4167s) | 55 |
| 22 | [Soft-capping 如何给 logits 设软上限](https://zhifeng110.github.io/#/cs336/03/22) | [72:03](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4323s) | 56 |
| 23 | [为什么解码时 KV Cache 会拖慢速度](https://zhifeng110.github.io/#/cs336/03/23) | [74:08](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4448s) | 57–60 |
| 24 | [MQA 和 GQA 为什么能缩小缓存](https://zhifeng110.github.io/#/cs336/03/24) | [79:32](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4772s) | 61–63 |
| 25 | [滑窗和全局层怎么搭配](https://zhifeng110.github.io/#/cs336/03/25) | [85:08](https://www.youtube.com/watch?v=lVynu4bo1rY&t=5108s) | 64–67 |

## 01　这一讲要学会选什么架构

[▶ 00:05–01:47](https://www.youtube.com/watch?v=lVynu4bo1rY&t=5s)　·　[课件第 1–2 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=1)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/1)

**[▶ 00:05](https://www.youtube.com/watch?v=lVynu4bo1rY&t=5s)**

> So today, we're going to talk about architecture, which, at least to me, has always been pretty inscrutable. And so I'm going to take the approach of just telling you everything. I'm going to go through all of the modern papers. And we're going to just look through what has everyone done. And so I've titled this everything you didn't want to know about architectures and hyperparameters, because I think we all wished we lived in a world, where the only things you had to know were like VC dimension or something, very simple theoretical tools, but that's not really where we are. OK. What we are going to do is, we are going to try to understand architecture from a survey lens. The best thing to do, better than listening to this lecture, even, is for you to go out, and train your own models, and try different architectures.

今天讲架构。对我来说它一直很难解释，所以我干脆把近期的论文拿出来，看看大家都做了什么。我把题目起得有点夸张。我们都希望只懂 VC 维这样的理论工具就够了，可实际情况复杂得多。今天从综述的角度看。比听我讲更好的办法，是你亲手训练模型，试试不同架构。

**[▶ 00:51](https://www.youtube.com/watch?v=lVynu4bo1rY&t=51s)**

> That's, by far, the best thing to do. That's part of the philosophy of the course. But we're not going to be able to cover the whole design space of all the different architectures that are out there. That's not something that we have the compute or the time to do. So my opinion is, the second best thing that we could do is to try to learn from the experience of others. What has everyone else done? What are the choices that they are making? And by looking at a broader, somewhat zoomed out picture, maybe we can start to understand, oh, these are the kinds of parameters and choices that are fixed across all effective architectures. And these other ones can be varied without impacting how the model perform. So I'm going to talk about, basically, transformer variants, like, what is the modern transformer starting with the Vaswani paper? And then as we go to more modern, more recent architectures, what do they have in common? And then what are we allowed to vary or not allowed? But what do people vary as they go through this.

这正是这门课的理念。可我们没有时间和算力穷举所有设计，所以退一步，借鉴别人的经验。把视角拉远，看看成功架构里哪些选择大致相同，哪些改了也不太影响效果。我们从 Vaswani 的论文出发，看看现代 Transformer 有哪些共同点，大家实际上又改了什么。


## 02　从原版 Transformer 到作业里的现代版本

[▶ 01:47–02:57](https://www.youtube.com/watch?v=lVynu4bo1rY&t=107s)　·　[课件第 3–4 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=3)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/2)

**[▶ 01:47](https://www.youtube.com/watch?v=lVynu4bo1rY&t=107s)**

> So I think many of you have taken an NLP course of some kind or at least seen a transformer. So you've probably seen the very vanilla transformer from Vaswani, et al. There's some fairly standard choices that you make. You say, oh, transformers don't have positional dependence, so we're going to add a position embedding. And what do we do, we're going to add some sines and cosines. We're going to have information processing through ReLU. And then we're going to have a post norm. I'll talk about what exactly that is later. And when you look at your assignment, your A1, you're going to notice some differences between the standard or the vanilla transformer and what we've asked you to implement.

你们大概上过自然语言处理课，见过最初的 Transformer。它要引入位置，就加正弦和余弦编码；用 ReLU 处理信息，归一化放在后面。后置是什么意思我稍后再说。你们看第一次作业，会发现我们要求实现的版本和它有些差别。

**[▶ 02:28](https://www.youtube.com/watch?v=lVynu4bo1rY&t=148s)**

> Well, we're going to ask you to move the LayerNorm to the front of each transformer block or the nonresidual layers. We're going to ask you to implement something called RoPE. And we're going to ask you to implement something called SwiGLU GeLU and not ReLU. Why do we pick these? One reason is, we've copied a lot of this over from but Llama, so did everyone else. Really, I think, if you were to train your own language model, I think you'll quickly run into this question, oh, there's so many choices. What do I choose for all of these things?

作业要求把 LayerNorm 移到每个块的计算分支前面，实现 RoPE，激活用 SwiGLU。为什么这么选？一个原因是我们借鉴了 Llama，其他人也这么做。自己训练语言模型时，你很快就会碰到同样的问题。选择这么多，到底用哪一个？

**校注**　字幕中的 “SwiGLU GeLU” 有歧义。作业版本以第 4 页为准，采用 SwiGLU。


## 03　用什么证据判断一种设计值得用

[▶ 02:57–07:31](https://www.youtube.com/watch?v=lVynu4bo1rY&t=177s)　·　[课件第 5–9 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=5)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/3)

**[▶ 02:57](https://www.youtube.com/watch?v=lVynu4bo1rY&t=177s)**

> And so let's now walk through all of these different models? The way I think about architectures is to look at all the different things people have done and say, what are the things that people have done? Can we pick and choose from those? Percy always makes fun of me for this a little bit, but I try to look at all the different models that come out each year to try to make this lecture. And last year, I thought, oh, there's just a couple papers. It's going to be fine. It's going to be fine. And then I look through all the things, and there's a lot of papers. There's Qwen2, and Gemma 3, and InternLM2. And then there were even more. There's Nemotron-4 and Qwen2. And oh, my goodness, there were 19 new dense models. And so last year, I had my work cut out for me.

我备这堂课时，会把每年发布的模型翻一遍，看看哪些做法可以组合起来。Percy 总拿这事开玩笑。去年我以为看几篇论文就够了，结果有 Qwen2、Gemma 3、InternLM2、Nemotron-4……光新的稠密模型就有 19 个，工作量相当大。

**[▶ 03:38](https://www.youtube.com/watch?v=lVynu4bo1rY&t=218s)**

> And this year, I thought, well, there can't be that many new LLM releases. It's got to be slowing down. People can't keep training 20 dense LLMs per year. And that's technically right, there aren't as many dense LLMs. Initially, I was like, oh, there's Qwen3. Gemma 4 just came out last Thursday, so I put that in there, and Olmo 3. There's only a couple. And of course, I have to give a shout out to Percy's own AP model trained with Marin. And I was like, oh, we'll just have a few things to cover. But it turns out, if you start looking, there's a lot of different models. And so the fact that we have so many different models, most of these actually are MoEs, mixtures of experts. And I'll be talking about that tomorrow rather than today. Because we have such a big diversity of models, we actually get a pretty good picture of all the different choices that we can make.

今年我想总该慢下来了吧？稠密模型的确少了，有 Qwen3、刚发布的 Gemma 4、OLMo 3，还有 Percy 团队用 Marin 训练的模型。仔细一找，模型依旧很多，只是大多变成了下次课要讲的 MoE。正好借此观察各种设计选择。

**[▶ 04:24](https://www.youtube.com/watch?v=lVynu4bo1rY&t=264s)**

> So I made this little table. We'll come back to this little table at the end of the lecture. But basically, at this point, starting with the original transformer, there's been actually quite a few autoregressive language models trained on the same class of things. And you can ask questions like, what are the different vocabulary sizes? Or what kind of layer norms do we use? Or what kind of position embeddings do people use? And we see some fairly clear trends. I'll be talking about this as we go. So the goal here is that we're going to cover a couple of different things. We're going to cover common architecture variations. So these are different building blocks of the transformer.

我整理了这张表，下课前还会回来看。从最初的 Transformer 到后来的自回归模型，大家的词表有多大，用哪种归一化和位置嵌入？把它们放在一起，能看到相当清楚的趋势。先从 Transformer 常见的构件讲起。

**[▶ 05:05](https://www.youtube.com/watch?v=lVynu4bo1rY&t=305s)**

> And after we've established what the standard building blocks are, like, what do we use for the nonlinearities? Or what do we use for position embeddings? Then we're going to talk about hyperparameters. We're going to go down even lower detail and say, what is ff_dim? Should we make that a multiple of four or multiply the hidden by four to get ff_dim? How many vocab elements should I have? And then after that, we're going to talk about very low-level tricks of how to get models to train stably. And the reason why I'm going to talk about that in this lecture is because these stability tricks have a pretty close connection with the architecture variation. One of the things that higher level I want to impress upon you is that architectures are actually a very complex set of trade offs.

选好非线性和位置编码，再往下就是超参数。前馈层宽度要设成隐藏维度的四倍吗？词表多大？之后还要谈如何让训练稳定，这些技巧和架构紧密相关。我希望你们记住，一种架构背后往往有很多互相影响的取舍。

**[▶ 05:51](https://www.youtube.com/watch?v=lVynu4bo1rY&t=351s)**

> What does the architecture have to do? Well, it has to learn from data, so it has to generalize. It has to train efficiently on GPUs. And it has to not blow up. Halfway through training, if your training loss is just go down like this and then suddenly blow up, that's no good at all. So all these different requirements end up getting baked straight into the architecture. And that's why these things are a little bit messy and a little bit complex. But you should keep that in mind. And that's why things are, in many ways, not so elegant. So we're going to start with the core architecture piece. And as a high-level view, I think the way that I see a lot of the architecture stuff, looking, basically, historically, is in the early days of starting with a transformer until GPT-3 or so.

架构既要能从数据中学习、泛化到新数据，还要让 GPU 高效运转，并且训练不能崩。损失一路下降，到一半突然爆掉可不行。这些要求都进了架构，设计自然显得复杂。我们先回到最早的 Transformer 到 GPT-3 那段时间。

**[▶ 06:39](https://www.youtube.com/watch?v=lVynu4bo1rY&t=399s)**

> There's a lot of experimentation that happens. People try lots of different things. There's no gold standard that everyone has unified on. And then Llama 2 comes out. And everyone's like, wow, Llama 2 is great, I want my own Llama 2. And so everyone starts training Llama 2 alikes with minor variation that people have. And then finally, last year, we saw really big differences or a trend towards architecture modifications that make training more stable. And this year, we see lots of trends towards architecture variations that enable longer context dependence. So there are these big themes that are happening. But really, I think you see this big point when Llama 2 comes out, and everyone's like, wow, I want to train some of that. And then suddenly, or not suddenly, but after that, people are starting to explore once again. So it's cool to see all of these different changes. OK.

当时大家尝试很多，还没有标准答案。Llama 2 出来之后，很多团队先复现它，只做小改动。后来又开始探索，去年尤其关心怎么让训练更稳，今年则更重视长上下文。回头看，Llama 2 是个很明显的转折点。


## 04　Pre-Norm 为什么更容易训练深层模型

[▶ 07:31–12:46](https://www.youtube.com/watch?v=lVynu4bo1rY&t=451s)　·　[课件第 10–12 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=10)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/4)

**[▶ 07:31](https://www.youtube.com/watch?v=lVynu4bo1rY&t=451s)**

> I think people can disagree about a lot of things on architectures, but there is one thing that everyone agrees on. If you take the transformer paper, I think a lot of people say like, the transformer people got most of the things, except this. And the thing that they really did not get right or I think, most people agree, they did not get right is where you put the layer norm. So in the original transformer paper, the layer norm goes in what you would call the residual path. So in the transformer, you have the residual stream that's x, that runs through the whole network. And then you are going to be applying attention, which does some computation. And it will add back a delta back into the residual stream.

大家对架构有不少分歧，但谈到原始 Transformer，很多人认为最值得改的一点是 LayerNorm 的位置。贯穿网络的 x 就是残差流，注意力算出一份增量，把它加回 x。原论文把归一化放在了这条主路径上。

**[▶ 08:15](https://www.youtube.com/watch?v=lVynu4bo1rY&t=495s)**

> And then, in order to make sure that these gradients are stable across layers, a layer norm is placed at the end of each of these components. Now, instead of putting the layer norms in the residual stream, there's an alternative, I'll refer to this as prenorm, in which you can put the layer norm outside of the residual stream, but before each of the computations. So you can put it before the multihead attention, you can put it before the FFN. We'll call this prenorm. The nomenclature will get a little bit confusing. You can call this postnorm for now, but let's call this residual norm, because you're putting the norm in the residual layer.

原来的做法在每个组件末尾归一化。另一种选择是把它移出残差流，放在多头注意力或前馈计算之前，我们称为 Pre-Norm。暂时把在残差相加后做归一化的版本叫 Post-Norm。

**[▶ 08:56](https://www.youtube.com/watch?v=lVynu4bo1rY&t=536s)**

> Basically, all modern language models push the layer norm outside of the residual stream. This is just like a thing that basically, everybody does. There is one funny exception, but it is OPT350M. And if you all are familiar with language models, we know, OPT, in general, was a mess of a language model. And OPT 350M is even more so because I don't why only that model has a postlayer norm in the residual stream. OK. So this is one of the things that everyone agrees on. And so you might wonder, why is this such a unified thing across all of the different models?

现代模型几乎都把归一化移出了残差主干。还有个别例外，比如 OPT 的 350M 版本，偏偏这个尺寸采用了另一种做法。为什么大家在这点上尤其一致？

**[▶ 09:42](https://www.youtube.com/watch?v=lVynu4bo1rY&t=582s)**

> And if you look at some of the early work, studying, where do you place the layer norm style research, what you really see is that the early motivation for a lot of this was, when you train a transformer, you need to do a warm up. Actually, modern transformer training still does warm up as well. But you definitely need to do warm up when you train. Now, wouldn't it be nice if we could remove the warm up. So that was the initial motivation for a lot of this research. But people quickly realized that removing the warm up had very serious issues in terms of the stability and convergence of these things. So if you did postnorm plus layer norm, which is basically the original transformer thing, you got this purple dashed line, oh, you just don't converge as well compared to doing something like prenorm, you can ignore the other terms, you would get much nicer convergence even without warm up.

早期工作有个出发点，想省掉训练开头逐步提高学习率的 warmup。今天仍然常做预热。研究者很快发现，去掉预热会影响稳定性和收敛。看图中紫色虚线，原来的后置方案在这个设置下收敛得差，前置的曲线好得多。

**[▶ 10:35](https://www.youtube.com/watch?v=lVynu4bo1rY&t=635s)**

> So this was the original motivation. But really, what people quickly realized is that moving the layer norms outside the residual stream has some pretty important implications as you make your network deeper and as you start to grapple with stability issues. To me, I think the gradient attenuation issues are the most clear. When you talk to people who do architecture design, I'm not really one of the people that deeply engages in this. But one of the things that people often say is, keep your residual stream clean. So in this case, you have your x's coming in from the on, the prenorm side. And this x propagates all the way up to the top, all the way up to your final output.

后来大家意识到，模型越深，把 LayerNorm 从主路径挪出去的价值就越明显。我觉得梯度衰减这个解释很直观。做架构的人常说，要让残差流保持通畅。看图里的 x，它可以一路直达最后的输出。

**[▶ 11:20](https://www.youtube.com/watch?v=lVynu4bo1rY&t=680s)**

> And that allows gradients to propagate in the backward pass, straight through this. That makes gradient propagation very simple, which improves both stability and signal propagation. And that's what people realized very, very quickly, that if you do something like prenorm in blue at initialization, the gradient sizes remains the same, because you have this nice, straight through propagation in the backward pass. On the other hand, if you have post LayerNorm, you have these complicated effects that happen, because your LayerNorming, each time, you're going through a transformer block. And that's going to change the norm of your gradients as you go backwards through.

这样反向传播时，梯度也能直接往回走。初始化时蓝色的前置方案各层梯度大小比较稳定。后置方案每经过一个块都要穿过 LayerNorm，往回传播时梯度的范数就会发生较复杂的变化。

**[▶ 12:00](https://www.youtube.com/watch?v=lVynu4bo1rY&t=720s)**

> So you can see, from the principle of keep your residual stream clean, that prenorm makes a lot of sense. People also realized through experimentation that this also improves stability, in general, that the sizes and frequencies of gradient spikes were improved under prenorm compared to postnorm. And this is a figure from Salazar and Ngyuen, who were one of the first ones, I think, to study this phenomena carefully. I think this is the reason why it's stuck around. Stability and the ability to go deep are both very, very important for modern large language models. And so this idea of moving your LayerNorm outside of the residual stream is one that basically everyone has adopted.

实验还发现，前置方案让梯度尖峰的幅度和出现频率都有改善。图中是较早仔细研究这一现象的工作。大语言模型既需要稳定，也需要把网络做深。这可能解释了为什么把 LayerNorm 移出残差流的做法一直沿用下来。


## 05　为什么有的模型在分支末尾再做归一化

[▶ 12:46–13:56](https://www.youtube.com/watch?v=lVynu4bo1rY&t=766s)　·　[课件第 13 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=13)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/5)

**[▶ 12:46](https://www.youtube.com/watch?v=lVynu4bo1rY&t=766s)**

> So now, if putting LayerNorms in residual streams is bad, why does LayerNorm have to be at the start? Of course, we have prenorm, which is before our computation. But we could have it after computation as well. That's equally good, at least under that logic. And that's exactly right. Many recent models, like Grok, or Gemma 2, or OLMo 2, have this structure where they've moved the LayerNorm after the computation. So it's a postnorm of a kind, but it's outside the residual stream. Other models still actually just put LayerNorms everywhere. They put a LayerNorm here. They put a LayerNorm after. I'll get to this later as we talk about stability. But one of the other lessons that seems to have held up very well is, if you have stability issues, you can sprinkle in LayerNorms everywhere.

如果重点是避开残差主干，那一定要放在计算前吗？放在分支计算之后、相加之前也说得通。Grok、Gemma 2、OLMo 2 有这类做法。有些模型干脆在分支前后都放。遇到稳定性问题加几处归一化，这条经验挺管用。

**[▶ 13:33](https://www.youtube.com/watch?v=lVynu4bo1rY&t=813s)**

> And that will generally improve stability. It's almost very strange to be saying this, because it's so ridiculous. And yet, that statement has actually been proven right. Every time people have encountered stability issues, they say, oh, but what if we just throw a LayerNorm into attention? Turns out, that works too. We'll get to that later. OK, that's postnorm or double norm, in this case, where you have two LayerNorms here. OK.

这么说听起来好像太随便了，但实验确实屡次支持这种做法。后来有人把 LayerNorm 加到注意力里，也有效。这个我们后面再讲。这里展示的是分支后置，以及前后各放一个的双重归一化。


## 06　LayerNorm 和 RMSNorm 到底差哪一步

[▶ 13:56–18:02](https://www.youtube.com/watch?v=lVynu4bo1rY&t=836s)　·　[课件第 14–17 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=14)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/6)

**[▶ 13:56](https://www.youtube.com/watch?v=lVynu4bo1rY&t=836s)**

> The other thing that you can do is, in the original transformer, you have the layer norm, which is this operation right here. So you have your activations x, you're going to mean subtract, divide the variance, and then scale it back up. And this works just fine. It's not like this is wrong. And many models have successfully trained on this scheme. But basically, most or all modern models, I think, use RMSNorm, which doesn't subtract the mean or add a bias term. So it's just a scaling down and scaling back up. So you can see this in the equation here. And really, LayerNorm is more expressive than RMSNorm. So there's really representationally no reason why you have to use RMSNorm.

原来的 LayerNorm 把激活减去均值，按标准差归一化，再做缩放。很多模型用它都训练成功了。现在常用的 RMSNorm 省去减均值和加偏置，只按均方根缩放再乘上系数。单从表示能力看，并没有非换不可的理由。

**[▶ 14:38](https://www.youtube.com/watch?v=lVynu4bo1rY&t=878s)**

> But RMSNorm is nice, because in practice, there's really no expressiveness loss. RMSNorm models just as well as LayerNorm. But more importantly, it is faster. This is the part where the systems and architecture codesign starts to come in. Firstly mentioned in the previous lecture, this idea of arithmetic intensity. We want to keep our GPUs hot by doing matrix multiplies and other very intense computations. We do not want to be wasting our GPUs by having them move little tiny bits of memory back and forth. That's a very inefficient use of our very powerful GPU. And so what we want is to remove operations that are small and involve memory movement, but don't give us much expressive power.

RMSNorm 在实际任务里通常和 LayerNorm 表现相近，关键在于速度。这就联系到上讲的算术强度。我们想让 GPU 多做矩阵乘法，少来回搬小块数据。一个操作若计算少、要搬数据、对表达能力又贡献有限，就值得考虑能否省掉。

**[▶ 15:24](https://www.youtube.com/watch?v=lVynu4bo1rY&t=924s)**

> So by that view, what we really want to be doing here is, if the mean subtraction and addition isn't really doing much for us. Just get rid of it. You might think, OK, why does this matter? We're just optimizing this teeny tiny operation that accounts for, in this case, something like 0.17% of the total floating point operations of our system. But as Percy mentioned, it's not really about the flops. The flops are the floating point operations we do, that's multiplying matrices, but that's not runtime. Runtime is a much more complicated object. And statistical normalizations, things like LayerNorm, even though they're only 0.17% of the flops, depending on your workload and depending on the setup, can be up to 25% of the runtime.

如果减均值和加偏移的贡献不大，就省掉它们。你可能会问，只占约 0.17% 浮点操作的东西为什么值得优化？Percy 提醒过大家，浮点操作量与运行时间是两回事。在某些配置和负载里，这类统计归一化的耗时占比能到 25%。

**[▶ 16:13](https://www.youtube.com/watch?v=lVynu4bo1rY&t=973s)**

> That's crazy. On tiny models, this can be really, really big, because you're still having to move all these parameters back and forth from fast to slow memory and vice versa when you're doing these operations. So data movement is really, really important. And RMSNorm can still matter a lot because of this. So you can see the difference here. The arithmetic intensity is in white. And then you can see the flops involved in black. And you see that LayerNorm has a very low arithmetic intensity, which is the operation we try to want to remove as much as possible. Yeah, question over there? The movement for normalization is so disproportionate compared to density [INAUDIBLE].

小模型尤其明显，快慢存储之间来回搬数据仍然很花时间。图里用白色标算术强度、黑色标运算量。LayerNorm 算术强度很低，所以 RMSNorm 仍可能很有价值。有同学问，为什么归一化的数据移动占比这么高？［部分听不清］

**[▶ 16:54](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1014s)**

> So for something like tensor contraction, which is, in this case, matrix multiplies, the majority of the workload is multiplying, whereas for stat normalization, the majority of the workload is memory movement. And memory movement is quite slow. So imagine the case, where moving something is almost all the compute. Then you're still paying quite a bit here, because activations can be quite large. Yeah, I think the percent runtime in this case is quite extreme. This is like in the tiny models with matrices that don't really generally make sense in modern workloads, but this is giving you a sense of why this is a free optimization. And you do see this. This is another paper in which people were evaluating different architecture interventions, Narang et al in 2020.

矩阵乘法主要在做乘加，统计归一化大部分时间花在搬数据上，而激活可能很大。刚才的耗时比例是小模型的极端例子，矩阵尺寸和现代常见负载不同。我们再看 Narang 等人比较不同架构改动的实验。

**[▶ 17:38](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1058s)**

> I think this was a Google paper. And they show, for teeny tiny transformer of a 200 million parameters, you get more steps per second. That's the third column over here when you switch to RMSNorm. And in fact, you actually get better performance, which I don't think is something that you're guaranteed, but it's a nice bonus, regardless. So you get a free systems win by just moving to RMSNorm. And so basically, everyone has decided to move over to this now.

在一个约两亿参数的 Transformer 上，换用 RMSNorm 后，表格第三列的每秒训练步数上升，任务效果也有提高。后者未必总能复现，可以算是额外收获。系统层面的收益让很多人采用这种方案。

**校注**　英文口语中的 “divide the variance” 容易误导。LayerNorm 的分母是加 ε 后的方差开平方。


## 07　许多模型为什么省掉线性层偏置

[▶ 18:02–20:15](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1082s)　·　[课件第 18–19 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=18)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/7)

**[▶ 18:02](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1082s)**

> And in general, there's a more general version of this. There's no guarantee to any of the things I'm saying. But biased terms in transformers and neural networks are generally not that useful. So in the original transformer, the linear terms all have biases, but most implementations actually just drop the biases entirely. Once again, this is another example of something that's not very arithmetically intense, but fairly memory intensive, relatively speaking. And so you might as well just drop these and get the free systems win. There's also some cases, I'll just mention this offhand, where the bias terms can also induce stability issues, so they're useful in other ways. But really, I think the primary reason these are dropped is just to simplify things from a systems perspective.

类似的道理也适用于偏置。原始 Transformer 的线性层有偏置，现在很多实现直接去掉。偏置的加法算术强度低，还可能涉及额外读写；有时也会影响稳定性。我认为主要动机还是简化系统实现。

**[▶ 18:49](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1129s)**

> Cool. OK. So I think layer norms, the story is pretty easy. It's easy in the sense that what people do is fairly standardized. Our understanding, not like a deep theoretical level, but our understanding of what layer norm does is fairly good. Everyone moves the layer norm outside the residual stream, often prenorm. But I think this might partially be because Llama 2 did that. And we roughly have a sense of how to use LayerNorm to control things like gradient spikes and keep signal propagation nice. Related to that, we also now basically always use RMSNorm. And you hopefully understand the general principles here of basically, just dropping bias terms.

总结一下，归一化的实践已经相当统一。大家把它移出残差主干，常放在分支前面，这也许部分受 Llama 2 影响。我们大致知道怎样借它抑制梯度尖峰、改善信号传递，也理解了 RMSNorm 和省去偏置的动机。

**[▶ 19:34](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1174s)**

> And that allows us to keep our system more arithmetically intense while keeping the expressive power the same. I think the unsatisfying thing about a lot of architectures is that, you can't really reason about this beforehand, but we don't beforehand that dropping the bias terms is OK. But from a lot of experimentation and now, collectively acquired knowledge, we roughly that dropping the bias terms on both the linear and RMSNorm is OK for typical language modeling workloads. This is the kind of statement that we can make on the basis of what we do when we look at a variety of different models. Any questions for LayerNorm stuff? Good. OK.

这样做希望维持表达能力，同时提高算术强度。让人不满足的是，很难事先推断省去偏置究竟行不行。经过许多实验，大家才积累起信心，知道典型语言建模任务一般能这么做。归一化还有问题吗？


## 08　为什么 FFN 的两次投影之间要加激活

[▶ 20:15–21:32](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1215s)　·　[课件第 20–21 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=20)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/8)

**[▶ 20:15](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1215s)**

> So now, I'm going to talk about activations. And there's a whole zoo of activations. There's just a lot-- ReLU, GeLU, Swish, ELU, GeGLU, SeLU, SwiGLU, LiGLU. And what are these things? I think, at one point of my more stats ML training, I thought to myself, I will never learn these things. I will make it a point of pride to never know what a SwiGLU is. But now, it's actually very important for us to actually have a general sense of what these objects are and which parts of these names actually matter for performance. So you can build and train a language model on just a fairly vanilla activation.

现在来看激活函数。它们种类繁多，第一次看到这些名字时，我想我永远也记不住。今天你们得知道名称中哪部分代表真正重要的差异。其实只用很简单的激活，你也能训练出语言模型。

**[▶ 20:59](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1259s)**

> I guess, Chinchilla is probably the best model out of that group. But even if you just want a ReLU, you can train a reasonably performant language model using just that activation. There's nothing wrong with that. And if we move to GeLU, which is a Gaussian error unit, and really, the only difference is this tiny divot at the bottom here, which really, for the most of the activation doesn't change anything but changes the gradients right near zero. Then you can train models like GPT 3. That's a perfectly good large language model, not modern by modern standards, but perfectly fine.

只用 ReLU 也有表现很好的模型。再看 GELU，也就是高斯误差线性单元。它在大部分区间的行为和 ReLU 类似，但零附近更平滑，梯度也有差异。这同样是可行的语言模型设计。


## 09　SwiGLU 怎么让一个投影控制另一个投影

[▶ 21:32–27:16](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1292s)　·　[课件第 22–26 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=22)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/9)

**[▶ 21:32](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1292s)**

> But then we get to the gated linear units, like SwiGLU and GeGLU. And these are really where most of the action is. This is very similar to LayerNorm in that, I think almost all credible modern language models use a gated linear unit of some kind. OK. So what is gated linear unit? So these are gated activations. So if we want to look at something like a feed forward layer, we can just look at this first part. This is a very standard ReLU feed forward. I have my x. I hit it with a W1. I entrywise threshold at 0. And then I hit it with another W2. I get my output right. Very straightforward ReLU network. I don't say this as my personal experience, but another thing that is often said in architecture design is that gating is often very helpful.

现在重点来了，现代语言模型大量使用门控线性单元。先看普通前馈层，x 乘 W₁，逐元素把小于零的部分截掉，再乘 W₂。做架构设计时，还有一条大家常用的经验，就是试试加门。

**[▶ 22:21](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1341s)**

> So if you apply that very general heuristic, what you might get is to say, OK, well, instead of just having this entrywise ReLU, why don't we also have a gate? And the second gate, the second term here, this is just going to multiply the output of my ReLU, entrywise. And I have a second matrix V. OK. Now, this is just going to modulate the output of my ReLU. And then I'm going to do everything else the same. So instead of just having xW1, W2, I have xW1, and I'm going to gate that with xV. This is another activation the same size as this. And then I'm going to down project it back with W2.

怎么加？保留逐元素的 ReLU，再多算一个同样形状的投影。两条分支逐元素相乘，新增的那一项就能调节原来 ReLU 的输出。相比只有 W₁、W₂ 的版本，多了一张投影矩阵 V。

**[▶ 23:02](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1382s)**

> OK. So what is this? Now, this is a ReGLU. You make these names by adding the first activation, in this case, ReLU and GLU, so the ReLU gated linear unit. And gating has been a very effective other primitive in architecture design. And it turns out that this is very effective in language modeling as well. So if you take something like a GeLU, we've already talked about that. That's the ReLU, but with a little divot at the bottom here, you will get a GeGLU. And if you take a SwiGLU, which is x times a sigmoid, then you will get a SwiGLU. So this is a squish times the rest of it. And this really covers a lot of the modern models.

这叫 ReGLU，名字就是 ReLU 配上 GLU。你也可以把 ReLU 换成刚才讲的 GELU，得到 GeGLU；换成 Swish 则是 SwiGLU。这样已经能覆盖许多现代模型。

**[▶ 23:47](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1427s)**

> Generally, the Google folks have used GeGLU, so like the Gemma models, the T5 models are those. And everything that's a Llama descendant uses a SwiGLU. So PaLM and the Llama descendants are all SwiGLU models. I would say that SwiGLU is probably the more dominant one, but honestly, amongst the gated units, doesn't really matter. Now, here's a side note that will be a semi-important piece of trivia later. If you look up here, you will notice that there are more parameters for the gated model, because I have this parameter V. And so if you do a little bit of math, I now have three matrices instead of two matrices.

Google 的一些模型采用 GeGLU，很多 Llama 衍生模型用 SwiGLU。后者更流行，不过门控内部选哪个可能差别不大。留意门控多了 V，原来两张矩阵，现在有三张，这一点后面会用到。

**[▶ 24:31](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1471s)**

> What you should do is, you should maybe use a smaller feedforward dimension by a factor of 2/3, in order to keep the parameter count the same. So this is roughly the idea of, well, I want to keep the same number of total parameters as my original MLP, but I now want to make it gated. So I'm going to make the feedforward dimension, which is the output dimension of this W, a little bit smaller by 2/3. So this is a general rule of thumb that people have followed, but it's not really an iron rule. The original Noam Shazeer paper that proposed this had some very small deltas originally, but they're consistent deltas.

为了保持总参数量，可以把前馈层的中间宽度调到原来的三分之二。这是一个常用的比较办法，实际设计仍可调整。最早提出这些变体的实验，结果之间的差异其实很小。

**[▶ 25:12](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1512s)**

> And I think to his credit, I think a lot of his papers have these error bar assessments of training multiple replicates and checking to see if they're better. And if you look, the GLU variants are almost always consistently better than the nonGLU variants. And this is a parameter matched comparison, because Noam Shazeer is always doing this 2/3 adjustment to make sure that all of the models have the same total number of parameters. So this is quite nice. It's, in some ways, a free win. Almost everyone uses a GLU. There have been other more controlled systematic comparisons. This is the same paper I was talking about before, Narang et al in 2020.

Noam Shazeer 的不少工作都会试一批简单的想法，再检查效果。门控版本常常略好于对应的非门控版本。他做了三分之二的宽度调整，因此比较时总参数量接近。后来还有更严格的对照实验。

**[▶ 25:55](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1555s)**

> Google, actually, in the 2020s, did quite a few nice large scale architecture comparison papers, although with a T5 architecture and not an autoregressive language model. And they basically comprehensively compare things like GLU. And you see, once again, if we look at the SwiGLU, or the GeGLU, or the GLUs in general, they do significantly better at loss or the other downstream metrics. Fairly compelling on these papers, also clear from now a lot of model training runs that SwiGLU and GLU are good. So there's a lot of variations in gating, but really, the important single axis to know is that gating for these nonlinearities is actually quite important, gives you a nice boost without much of a computational cost.

Google 当时用 T5 架构做了不少大规模比较，和今天的自回归模型有区别。对照表里，SwiGLU、GeGLU 等门控单元在多个下游指标上都有不错表现。需要记住的关键差异是有没有门控。

**[▶ 26:44](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1604s)**

> That's not to say that gated linear units are necessary. I mean, GPT 3 was that-- I think, the Nemotron 340B model used a Squared ReLU, which is a crazy choice, but that works too. Both of these models are perfectly performant, but it's actually quite rare to see anything that's not trained on a gated linear unit. So evidence is pointing towards consistent gains on using these gating tricks. So those are, I think, the more consensus choices for things that we can do in architecture.

也有模型完全不用门控，比如 Nemotron 340B 采用平方 ReLU，效果也很好。但今天这样的例子少了。多组实验证据仍指向门控比较稳定的收益。以上是架构上比较有共识的选择。


## 10　注意力和 FFN 能不能并行算

[▶ 27:16–31:04](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1636s)　·　[课件第 27–29 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=27)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/10)

**[▶ 27:16](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1636s)**

> Now, this one, I think, is a really fun idea, but one that, I think, now, the test of time has shown maybe is not quite as good or maybe not as popular of an idea. Normally, we do our transformer blocks serially. We compute our attention, then we compute the MLP, one after the other. If you're very systems-minded, you might say, well, this introduces a bottleneck. I have to wait for the computation of one to do the other. If they were, instead, in parallel, I could bring to bear some new and cool systems optimizations, potentially. So you might ask, could we parallelize the transformer block? And this was originally an idea that was in GPTJ, which is an open source attempted replication of GPT 3.

接下来这个想法很有意思，后来却没那么流行。通常先算注意力再算 MLP，后者必须等前者。做系统的人会想，两者能否并行，借机做些优化？GPT-J 很早就试过这种结构。

**[▶ 28:01](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1681s)**

> And very interestingly, I think GPTJ has been surprisingly influential in propagating a lot of ideas. I mean, PaLM as well. Google is actually surprisingly bold with the architectures that they do. But the description in PaLM, which you can see in their report, is the following-- instead of nesting this, which is the sequential firm at the top, you're just going to add together the output of the MLP and the attention layer and just add both of those back into the residual stream. If you implement this right, you can actually share a lot of the components. You can share the LayerNorms. You can fuse the matrix multiplies. This allows you to potentially get additional systems optimizations.

GPT-J 推广过不少设计，PaLM 也很大胆。看 PaLM 的描述，它让注意力和前馈层分别处理同一输入，再把两个结果都加回残差流。这样可以共享一些计算，把矩阵乘法融合起来。

**[▶ 28:45](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1725s)**

> And I think a lot of the people that have been influenced by Google. So Cohere, I know, was founded from one of the former transformer authors. They do a lot of Google-inspired optimizations. They followed this architecture, but not very many others. This has been an approach that has really fallen out of popularity over the past, I think, two years, I think mainly because optimization of the serial form has gotten sufficiently good that the system's gains from the second one just isn't worth the small hits to representation power that you end up getting, going from parallel to serial. Effectively, you can think about it, as you've lost half of your depth. And that can be a deleterious thing to do to your model.

一些团队也沿用了类似的优化。后来串行版本优化得更好了，并行的额外收益就变小。并行还可能损失一部分逐层处理能力，从计算依赖的角度看，相当于少了不少连续的深度。

**[▶ 29:29](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1769s)**

> So in terms of the architecture things, actually, the fact that this is so short should suggest to you how much the original transformer formulation has somewhat stood the test of time, because the only thing I'm really talking about changing here is where the norms go, or whether we have bias terms, or whether we get the MLPs. But those are actually pretty minor changes compared to all the things that you can do. Now, those of you that are carefully paying attention might say, but wait, there's a lot of transformer alternatives that change the attention. Yes, you'll have to wait until next lecture, because today, I'm just only going to cover core attention-based methods.

回头看，原始 Transformer 的结构保留得相当多。我们讨论的主要是归一化放哪儿、选什么激活。有人会问，注意力本身的巨大变化呢？今天只讲标准稠密注意力范围里的变化。

**[▶ 30:12](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1812s)**

> And next lecture, I'll throw in a little bit of state space model stuff. But as long as you're in this dense attention land, actually, the architecture from the original transformer paper is pretty close to what we do. So you see quite a bit of this. So just now going back to this, blue here is RMSNorm, black is LayerNorm. You see most of the modern models are RMSNorm models, serial versus parallel layers. The blue one is parallel, the rest is serial. You see mostly serial layers, prenorm versus postnorm. Some of these ones that I marked as postnorm are actually pre and postnorm. And then these ones on the right, these are GLUs, almost always, with the exception of things like Falcon, which use a gated linear unit. But almost all of these are really gated linear units for modern models. So you can see the trends quite visually from what I'm telling you. OK.

下讲再加入状态空间模型等内容。现在回到表格，最近的模型大量采用 RMSNorm，大部分仍是串行结构。一些标成后置的归一化其实在残差分支内。再看右边，现代模型多数选了门控激活。趋势放在一张图里就很明显。


## 11　为什么注意力需要位置线索

[▶ 31:04–32:24](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1864s)　·　[课件第 30 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=30)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/11)

**[▶ 31:04](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1864s)**

> So really, the thing that is very different across implementations, and I think a place where a lot of the architecture stuff is still in flux is how you do position dependence and incorporate information from other positions. So the core attention component, in some sense. So there are lots of different ways that you can encode position into a transformer. And just to remind you right, this is very, very important, because attention is positionally independent. They're just inner products, so you can just shuffle them. And attention would be the same if you don't have a position embedding. The original transformer had sine and cosine embeddings, a Fourier transform intuition that if you have sines and cosines, then you can recover position from that, no matter what.

各种实现之间仍然差异很大的一个地方，是怎样把位置信息放进模型。单看注意力点积，打乱位置并不会让它自动知道原有顺序。最初的 Transformer 加入正余弦嵌入，直觉来自傅里叶表示。

**[▶ 31:50](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1910s)**

> A number of other large models that followed soon after that used absolute embeddings, where each position had its own different embedding. And then several other Google models like to use relative embeddings. And here, you're not adding embeddings into the word vector embeddings, but instead, you're adding a vector to the attention computation itself. So if you're three positions off, the attention matrix gets a different offset added to it. And models like T5 and Chinchilla use this scheme.

后来的大模型有的给每个位置学习独立的嵌入。还有一些采用相对位置偏置，把距离有关的偏移加到注意力矩阵上。例如相距三个位置就加对应的值。课上举了 T5 和 Chinchilla 的例子。


## 12　RoPE 的点积为什么主要看相对位置

[▶ 32:24–38:15](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1944s)　·　[课件第 31–34 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=31)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/12)

**[▶ 32:24](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1944s)**

> The thing that has really become pretty dominant in terms of position embedding is this class of embeddings called RoPE, which some of you may be familiar with. Most models past 2024 use this type of embedding. And it's remarkable, given that RoPE, in some ways, came out of nowhere. Originally, I think this was also a GPTJ innovation from, I think, not very well-known blog post and paper combination from an author in China. But really, it has some really interesting ideas for why you would do something like RoPE. So RoPE is a relative position embedding. And a relative position embedding, let's make an opinionated stance that I should not care about the absolute position of any words.

后来非常流行的是 RoPE。它从一篇论文和博客中的想法发展成很多现代模型的选择。先接受一个设计目标：我们希望用相对位置描述词之间的关系，同一组词整体移动之后，不应该仅因绝对位置发生变化就得到不同的分数。

**[▶ 33:13](https://www.youtube.com/watch?v=lVynu4bo1rY&t=1993s)**

> So if you A and apple appear together, even if it appears at the start or at the end, in RoPE embeddings, they should get the same result. And we want to represent it in this way. So I have an embedding f, and I have another embedding f. And these are going to take in the identity of the words x and y and the positions absolute of i and j. And I want this to be equal. If I take the inner product of these embeddings to be equal to a function, that only depends on the relative difference. And every existing embedding before it didn't really fulfill this equality.

假设两个词相邻，把它们一起平移，希望结果一样。给两个词向量 x、y 分别施加依赖位置 i、j 的变换 f，再做内积。我们希望结果中的位置信息只依赖 i 与 j 的差。之前的方法未必满足这个等式。

**[▶ 33:54](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2034s)**

> Sine is not relative, because it has these absolute cross terms that are not relative. Absolute position embeddings, just by the name of it, is obviously not relative. And then relative embeddings, technically, these are relative, but they're not embeddings, because they're just adding to the attention matrix. So there's no inner product structure that you can extract out of this guy. So given this, you might ask, is there a nice way that we can truly have this relative embedding? And the idea is very cool. It's really just looking at other properties about angles and cosines. So we want our embeddings to be invariant to absolute positions. And we know that inner products of any kind are invariant to arbitrary rotation.

加法式正弦编码会产生含绝对位置的交叉项。相对偏置虽然使用相对距离，却是直接加到分数上。若要求位置变换后仍能用向量内积来得到分数，怎么办？利用一个几何事实，同时转动两个向量，内积不变。

**[▶ 34:39](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2079s)**

> So the idea is to say, I'm going to take my semantic word vectors, the ones that are independent of any position. So this is my starting point. And then I'm going to rotate each of these vectors, in this case, in 2D, based on the position that the words appear. So just as a simple example, let's say we have the sentence, "We know that." "We" appears as at position 0, so I'm not going to touch that at all. I'm just going to keep that where it is. The word "no" is at position 1, so I'm going to rotate it by some angle. And that's my one position rotation. Now, what happens if I apply the same idea to the following sequence?

从表示语义的词向量开始，根据词所在的位置，在二维平面中旋转。比如“we know that”，we 在位置 0，保持原状；know 在位置 1，就让它转过一个单位角度。换一个句子会怎样？

**[▶ 35:23](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2123s)**

> Of course, we know. In this case, "we" and "no" are still adjacent. They're right next to each other, but their absolute position has shifted. "Of course" comes before "we know now." In this case, I'm going to rotate the word "we" by two positions, because it's two index, 0, 1, 2. So the word "we" is in the second position number 2, so I rotate by two. I rotate "no" by three positions, because it's in position number 3. And what do you know the relative angle between these two is still separated by 1. So this is a very, very simple idea of just using rotations to represent position. And if we do that, then anytime we take an inner product, those inner products are going to be invariant of absolute positions.

在“of course we know”中，这两个词依旧相邻。we 在位置 2，转两个单位；know 在位置 3，转三个单位。它们之间的角度差还是一个单位。这样内积就不会因为整体位置改变而变。

**[▶ 36:06](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2166s)**

> Now, you might say, well, in two dimensions, that's pretty easy, because you've only really got one choice, you've got clockwise and counterclockwise. But in high dimensions, there's an infinite space of ways that you can rotate vectors. So what do you do in D dimensions? Well, you do the simplest possible thing, and it works. The simplest possible thing is to reduce it to the 3D case repeatedly. So you have a D dimensional vector. Just cut it up into chunks of two. And each pair of two dimensions gets rotated. And the theta at which these things rotate vary. Some of them are very low frequency, so they rotate very slowly, so they can capture long range dependence. Some of them rotate very quickly, so they capture things like, are they neighbors to each other?

二维里转动很直观，高维可选的旋转却很多。最简单的方案就是把坐标两两配对，每一对各自在平面上旋转。不同组的旋转频率不同，有的很慢，适合较远距离，有的很快。

**[▶ 36:48](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2208s)**

> And then at the end, after I've rotated every pair of vectors, I get my final embedding. So this is the RoPE approach. The paper, if you read it, has a very complex motivation about complex numbers, but really, I think the intuitive way, at least to me to think about it, is to just, you want to rotate by reducing to the two-dimensional case, and you're just rotating every pair of coordinates. Gemma 4 just came out on Thursday. And they have another different kind of fun thing that they do, which they call, I think, proportional RoPE or p-RoPE, which is a really strange way to just say that the only thing they rotate is the first two coordinates, but that's another valid thing that you can do as well.

所有坐标对转完之后再拼起来，就是 RoPE。原论文也能用复数解释，我觉得按坐标对来想就行。课上还提到部分旋转的做法，只在部分坐标上加入这种旋转。

**[▶ 37:31](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2251s)**

> So there's a lot of different things that you can do in this space that end up working. OK. In practice, what you're going to end up doing is, you can take your vector, and you can make a sparse multiply with sines and cosines. And this is going to be giving you some way of rotating your input vectors x's. So x times w times r, this is going to be your final embedding that you get. And finally, this is a sine and cosine, which looks a little like sine embeddings. But it's really important that I'm multiplying with these sines and cosines rather than using them as embeddings, because that means that there are no cross terms. And this is purely relative. There's no absolute position information that you'll get out of inner products.

实现时只需用正弦余弦做稀疏的乘法，把投影后的向量旋转。虽然同样看到了正弦余弦，这次它们乘在向量上，因此不会出现加法嵌入中的那些交叉项。内积里的位置部分保持相对关系。

**校注**　RoPE 由 Su 等人在 RoFormer 中提出。课堂谈到的 GPT-J 属于早期采用者。


## 13　在注意力代码的哪一步应用 RoPE

[▶ 38:15–43:40](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2295s)　·　[课件第 35 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=35)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/13)

**[▶ 38:15](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2295s)**

> If we really, really wanted to get into low-level details, and you ask, how do I actually implement this thing? You're going to have to do that. You have your usual attention stuff. And then what you do is you generate cosine and sine angles based on the position IDs of where your sequence is. And then you're going to apply those cosines and sines onto both your queries and keys for your attention computation. And you can either apply them as a matrix multiply, or you can go through and apply them manually, just as a rotation. Fairly straightforward. And you would do this at the attention level rather than at the very bottom, to enforce position invariance, every time you're doing attention computations. So that was RoPE. It is a little bit confusing, but once you understand the geometry of just rotating things, it's actually fairly straightforward.

到底怎么写？先做普通注意力的投影，再按序列的位置编号生成余弦和正弦，把旋转应用到 Q 和 K。可以直接乘矩阵，也可以手动写二维旋转。在每层算注意力的地方都做，理解了旋转的几何意义就很直观。

**[▶ 39:02](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2342s)**

> OK. I'm going to pause here for one moment, in case anyone has questions about the various architecture bits. We're going to then talk about even lower level details about hyperparameters, so yes. Do you know of any papers that do a higher dimensional? Higher dimensional rotation. It's a good question. I don't think so. But a higher dimensional rotation, like any 2D rotation in the space would just be a variant of this. You could certainly do any one manifold that is a closed loop. I have not seen that. Yes. [INAUDIBLE] What do you think is the best way to distill this kind of knowledge from papers and technical reports?

我先停一下，接下来要讲超参数。有同学问有没有使用高维旋转的论文。我想这是一种自然的推广，但我还没见过。又有人问，怎样从论文和技术报告里学到真正有用的设计经验？

**[▶ 39:45](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2385s)**

> It's a good question. I don't know if there's a way beyond some combination of looking broadly enough to get a pattern, which is what the procedure I'm trying to do in this lecture here. And then the other one is to try it yourself, even a much smaller scale, to form an intuition in a theory for how these things come together. I think those two are really the right ways. I think reading any single paper in isolation is very, very difficult, especially now, because no single paper seems to give any full detail for a lot of language models these days. Oh, lots of questions now. OK, good. We'll go in. Yeah. So I have a question on the parallel layers and [INAUDIBLE] layers. Yeah, I understand, the modern models are thinking of the resource efficiency, so they use the parallel layers.

一种办法是广泛比较，找出重复出现的规律。另一种是亲自做实验，哪怕规模很小，也能帮助建立直觉。单独一篇论文很难交代所有细节。下面有同学回到刚才的并行层设计。

**[▶ 40:32](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2432s)**

> But there's a difference between accuracy for these two patterns. I want to know what's the degree of accuracy. Is it big enough or also small enough to allow the current model trainers to ignore that, or [INAUDIBLE]? Yeah, I think that's actually really mixed. So if you read the original PaLM paper, I think they're very confident about the use of parallel layers, like no performance drop, 15% systems utilization improvement. So if you read just that, you'll say, oh, it's just as good. But I think a lot of the later Google models have stopped using this, which you can take on as an implicit signal that actually, there might be some losses.

问题是并行和串行的精度差异能否忽略。PaLM 原文给人的印象是效果没下降，还有约 15% 的系统收益。但后来很多人没继续采用，可能存在一些损失。仅凭这一点还不能下定论。

**[▶ 41:13](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2473s)**

> And once again, this one is a little bit hard to get precise numbers on, because no one's done the ablations, as far as I know on parallel versus serial, controlled nice ablations, at least. Yeah. What's the difference between P-RoPE and RoPE if you might have read [INAUDIBLE]? Yeah. Yeah. I mean, this difference is really just, which of the coordinates you rotate? You don't rotate most of them, because a lot of the-- I mean, the argument originally, I think, is that the low frequency parts just aren't rotating very much. And so you can drop them if you're really strapped for of extra space. And this is really an optimization for teeny tiny models, where you don't have very much hidden dimensions to have activations for.

我没见过足够的消融来确定。又有人问部分 RoPE 和完整 RoPE 的差异。部分版本保留若干通道不旋转，因为有些低频分量本来就转得很少。对可用隐藏维度很少的小模型，这是一种可考虑的优化。

**[▶ 42:02](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2522s)**

> Yeah. So the relative embeddings, not having an inner product. Is that because it only applies to keys basically? I was trying to understand. Yeah. So they applied both to the keys and values, which is why you get this relative effect from where you are. You want to not have cross terms. So if you look at the sine and cosine embeddings, then you'll not only get the original vectors, you'll get these weird cross terms between the position embeddings and the word embedding themselves, and so on and so forth. And then you can back out what the absolute position is. So even sine and cosine embeddings are not like pure relative position embeddings.

有同学追问相对编码和内积的关系。这里要避免交叉项。若把位置向量直接加到内容向量，展开内积后会出现词和位置之间的混合项，仍能留下绝对位置的线索，达不到我们刚才设定的纯相对条件。

**[▶ 42:45](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2565s)**

> You have to accept the premise that the relative embedding is what you want. But once you do, you end up at the RoPE solution somewhat naturally. [INAUDIBLE] Yeah, Yeah. So what's the issue? So the issue with this is that it just can't be factorized as a product. That's more of an aesthetic problem. If your constraints are, I need it to be relative, and I need it to factorize as f of xi and f of yj, then this is not a solution in that class. To be fair, there's a lot of embeddings that work this way that do work, like l of i and other kinds of approaches do this inject into the attention matrix. And they do reasonably well. It's not necessarily the one that's become the dominant approach, is what I can say. Cool. OK. Great.

你得先接受这种设计目标。如果同时要求相对位置和可分解为两个向量的内积，旋转是很自然的选择。直接加相对偏置也有能工作的方案，只是它不属于刚才限定的这一类。好，继续。

**校注**　第 35 页的注释与实际张量形状不完全一致。按 view 和 transpose 的执行结果，查询是 [B, Hq, T, Dh]；下面的片段依赖所在类和调用上下文。


## 14　为什么普通 FFN 常用 4d，门控约用 8d/3

[▶ 43:40–49:53](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2620s)　·　[课件第 36–41 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=36)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/14)

**[▶ 43:40](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2620s)**

> Now, we'll talk about hyperparameters. And I think hyperparameters are really something that you start to engage with once you actually have to train a model. When your knowledge about language models are abstract, you don't have to care about any of these. But once you have to instantiate it, you start to ask questions like, well, how big should the feedforward size be? How many heads should I have? What should my vocab size be? And you might also have questions of, what should my weight decay or dropout be? Do I even need to regularize? I have a lot of tokens. So do I need regularization? And do I need very deep models or very wide models? What are the right kinds of things to do here? And all of these, if you start out with no knowledge, it's actually very daunting, because you have to search this very big high-dimensional space.

现在讲超参数。抽象地学模型时，你不用回答这些问题。真正开始训练，就得决定前馈层宽度、头数和词表大小，选择权重衰减和 dropout。语料那么多还要正则化吗？网络做深还是做宽？从零搜索会很吓人。

**[▶ 44:27](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2667s)**

> But the space of things that people try is actually pretty small. And from that, maybe you can start to think about smarter search processes of where you want to vary things. One of the things that's a really consensus hyperparameter is this idea of the ratio between the feedforward size, which is the output of your first matrix multiply in an MLP and the model dimension. So this is really the ratio of the two dimensions of your W1 as well your W2 matrix. This seems like a thing that's very important and controls the richness of your MLPs. So what should it be? Well, for whatever reason, it should maybe be four times your hidden dimension.

好在实际尝试的空间小得多。先看前馈层中间宽度和模型维度的比例。前者是 MLP 第一张矩阵的输出宽度，也是第二张矩阵的输入宽度，影响 MLP 能容纳多少特征。大家通常怎么选？取四倍。

**[▶ 45:10](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2710s)**

> And this is a rule of thumb that works remarkably well. And I will show you some data on why maybe this is a fine number to choose. There's a few exceptions. And funnily enough, the really extreme exceptions backtrack on that. OK. Exception number 1 is variance of the gated linear unit. I already told you about this. So if you were thinking about it, this is probably cached in your head right. GLUs have more parameters if you keep the same dimensions. So if you want to keep the parameter size of your MLPs the same, well, you need to scale down by 2/3. So most GLU variants, this means that you're going to end up with something like 2.67-ish.

这条经验出乎意料地好用。先看已经讲过的一类例外。门控多了一张矩阵，想保持参数量相当，要把中间宽度缩到原先的三分之二。所以大多数门控版本的中间宽度约为模型宽度的 8/3。

**[▶ 45:51](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2751s)**

> So everyone that's down here, 2.67 to 2.5, this is roughly applying this 2/3 correction. And then for whatever reason, the Llama 2 folks decided, well, we actually have very efficient attention heads with MQA, which I'll talk about later. And because of that, we can multiply this ratio by an arbitrary 1.33. And we'll get roughly 3.5. And so the Llama people arbitrarily chose a slightly different ratio, which essentially emphasizes the MLPs a little bit more. But really, if you actually look through all the papers, you'll find either 2.6-ish or 3.5 for GLUs, or 4 if you're doing non-GLU models.

表里 2.5 到 2.67 附近的就是这一类。有的 Llama 2 配置在注意力头上省了开销，又把这个宽度乘了约 1.33，更偏重 MLP。实际会看到 2.6 左右或 3.5 等比例。

**[▶ 46:41](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2801s)**

> OK. There's another exception, which I find to be very funny, but also very, very cool, which is, throughout, as you read these technical reports, you'll find that most people are just very boring in their choice of architectures. They're like, we did Llama, but we changed one thing. But folks at Google are very bold, sometimes. And T5 is one of my favorite ones, because they have some really bold settings. They decided that instead of following this 4x rule of thumb, they decided that they want to have a 64x multiplier, which is way bigger than 4. And they have a reasonable argument for this as well, this another systems-based argument. They said, well, the bigger my matrix multiplies, the more efficient I can keep my hardware.

另一个例外是 T5。许多技术报告只说沿用 Llama，改了一个地方，Google 有时却很大胆。T5 的某些配置把倍数推到了 64。背后也有系统理由，矩阵越大，硬件有机会利用得越充分。

**[▶ 47:27](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2847s)**

> So if I make this multiplier really big, then my matrix multiplies can potentially be more efficiently utilized. And some others, like Gemma 2, have also tried to really push a little bit higher on this. But really, T5 is astounding exception at 64. I don't think any other model has really gone that high in the feed forward multiplier. And empirically, if you look at other works that try to do more controlled comparisons of this ratio, I've taken this one from Kaplan in 2020. This is the classic neural scaling loss paper, where they do various controlled studies on language models.

把倍数做得特别大是为了提高设备利用率。我很少看到其他模型走到这么极端。再看看别的工作怎样做控制实验，比如 Kaplan 等人在 2020 年的那篇经典缩放定律论文。

**[▶ 48:12](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2892s)**

> You'll see, this wasn't the point of the study. It was a scaling law study. But you'll see in one of the panels that they actually have ablation or sweep, where they change the feed forward ratio, and they look at the loss for a very small model here. But what they find in this paper is, there's a basin, where you start at about one, and you end about maybe 10, where this hyperparameter is pretty good and very, very flat. You lose very little relative to the optimal loss down here. And then if you get it really wrong, you get above 10 to 100 or something like that, then your loss starts really shooting up quadratically. And so a lot of these choices that range between 2.6 to 4, they're all falling into this relatively nice basin, so you're fine choosing those numbers right.

虽然这并非论文的主问题，其中一个子图确实扫了前馈宽度比例。从约 1 到 10 有一片相对平坦的区域，偏离最优点的损失很小。再走向极端，损失才明显变差。常见的 2.6 到 4 落在这片区域内。

**[▶ 48:59](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2939s)**

> So what can we learn about this hyperparameter? Well, the default choices have worked very well for nearly all modern language models. So you can safely choose that. T5 was a fine model or the version 1 T5 was a fine model. It wasn't a bad model. And so even radical choices can technically work, but it's probably going to be compute-inefficient. And I think the funniest part of this saga, this is the punchline of the T5 saga to me, is that they have a follow up model T5 v1.1 that's supposed to be the improved version of T5. And they go back to the standard 2.5 multiplier. So there's nothing explicitly stated here. But clearly, when they tried to update T5, they decided that they wanted to go back to a more standard multiplier, which I find to be a little bit funny. So that's the feed forward ratio, which now, you have a rough sense of what the right order of magnitude is.

因此常用值对许多现代模型都有效。激进的选择也可能训练成功，早期 T5 就是例子。有意思的是，后续的 T5 v1.1 又回到了 2.5 倍。作者没明说原因，但更新时确实选了更常见的数值。


## 15　头数乘头维为什么常等于模型宽度

[▶ 49:53–51:31](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2993s)　·　[课件第 42–43 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=42)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/15)

**[▶ 49:53](https://www.youtube.com/watch?v=lVynu4bo1rY&t=2993s)**

> Now, let's talk about a different consensus hyperparameter. I always found this to be very strange when teaching 224n and just teaching students about this, which is, if you have a multihead attention, where you have multiple heads for your attention in your transformer, the canonical thing to do, the thing that almost everyone does is, if you have multiple heads, you make sure that the size of those heads, the head dimension is such that you have the same dimension as a single head transformer. So you always make sure that you divide the hidden dimension to basically, multiply with h. So in this case, you have h the number of heads, and the dimension of each head is d over h.

再看一个大家意见相当一致的参数。教 224n 时我就觉得奇妙，多头注意力通常要求所有头合起来的宽度和单头方案相同。做法是选 h 个头，每个头的维度取 d/h。

**[▶ 50:35](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3035s)**

> So you multiply the two and you get d. For some reason, this is the rule of thumb. Of course, this doesn't have to be true. We can arbitrarily change the ratios between head dimensions and model dimensions. But most models do follow this guideline. And it turns out to work pretty well. And we can look at a variety of different models, classic and new. I have the latest and greatest coin as well. And you find, yeah, the ratios are roughly around one a model head, notable exception of T5 and even lambda, which is another Google model. But really, everyone sticks around one. And I think this is an interesting one. I think the thing about head dimensions that I'll end with here is, I think this is yet another forgiving hyperparameter. There's a couple ablations that people have done. There's, once again, a pretty wide basin around one that you can get away with. But that one's maybe not the most critical hyperparameter.

两者一乘正好是 d。数学上完全可以取不一样的宽度。但从早期到近期，头数乘头维再除以模型维度，多数就在 1 附近。消融也显示 1 周围有一大片可用范围，不必把它当作最敏感的参数。


## 16　想加模型容量，选加宽还是加深

[▶ 51:31–55:11](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3091s)　·　[课件第 44–46 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=44)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/16)

**[▶ 51:31](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3091s)**

> I think maybe one of the most critical and interesting ones, I think, conceptually, is this idea of an aspect ratio. And to add an extra point here, when you scale models up or down, the way you usually do that is you fix an aspect ratio, like how wide your model is versus how deep it is. And then you make the model bigger. So the aspect ratio, in some sense, controls the entire depth to width trade off as you make models bigger. Now, you might wonder how deep should my model be. If you've been following all this stuff on reasoning and so on, you might think I need a really deep model or really shallow model if I want systems utilization. You might think that there's a lot of variation. And there is a lot of variation, much more so than other hyperparameters.

更有意思的选择是宽深比。放大模型时，人们常先定下宽度相对深度的比例，再增加规模。因此这个比例影响整个系列。硬件利用率会不会迫使你选特别深或特别浅的模型？这里的变化确实更大。

**[▶ 52:14](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3134s)**

> But there's actually a fairly clear sweet spot that most modern models fall into. You don't really see models go too deep. And you also don't see models go too wide in either direction. You see, most models have a ratio of about 100 D model over n layers. So about 100s width for every layer that you have. I mean, this is true for GPT 3, or Llama, or any one of these models. And really, I think the considerations are partly a trade off between expressiveness and hardware. If you have an extremely deep model, they get very, very annoying to deal with, systems-wise.

但也有大致的适用区间。很多模型用模型宽度除以层数，结果在一百这个数量级。这里要兼顾表达能力和硬件，网络过深时系统实现会很麻烦。

**[▶ 52:56](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3176s)**

> The deeper your model, what is the ways that you have for parallelizing them? Well, you might have to cut up your layers. If you cut up your layers, we'll talk about this in the systems lecture. Once you start cutting up your layers depth-wise, you have very serious issues in parallelization. Pipeline parallel, which is what this is called, is something that most people really, really do not want to deal with. Whereas width is much easier to parallelize. If you have a really wide model, you can cut that up very easily in your GPUs. Tensor parallel is what it's called. It's much, much simpler to deal with. And so in some sense, there are systems reasons to go wide. And maybe there's expressiveness reasons to go deep. And you end up at roughly 100.

模型很深，就得考虑把不同层拆到设备上，这涉及以后要讲的流水并行等问题。层层等待还会拖长延迟。较宽的矩阵更容易分给 GPU 并行计算。加深也许有表达上的优势，但要权衡。

**[▶ 53:39](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3219s)**

> And I think one of the really interesting things about transformer hyperparameters is, there are a lot of hyperparameters that seem quite important, but they're also fairly forgiving. And people have converged roughly on the minimum. This is yet another plot from Kaplan, et al, which shows another sweep over hyperparameters for differently sized models. And once again, you see, regardless of the size of your model, roughly speaking, the optimum aspect ratio is fairly similar, and they live at about hundreds, maybe a little bit less, depending on how you want to do the accounting. But really, anywhere near 100 is a pretty safe bet for aspect ratios EK and others did a number of really interesting architecture variation experiments, in which their general conclusion on this was that, let's look at the top panel here, you have a lot of different kinds of models that you can have in terms of depth to width trade offs.

有些超参数，大家的选择和实验最优区域相当接近。图中扫了不同规模，最优宽深比变化没有想象中大，大约在百这个量级或稍低。另一组实验也比较了很多模型形状。

**[▶ 54:37](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3277s)**

> But as you sweep the depth to width trade offs, you find that really, the only thing that matters, in some sense, is flops. As you increase the flops, the models get better. And that's really controlling the majority of the effects, not necessarily the aspect ratio. And so I think what has really emerged from this is the sense that there's a general forgiving band of hyperparameters that people tend to choose. And then you really worry about primarily, your system's utilization rather than expressiveness concerns, which are hard to reason about. Cool.

改变深宽搭配时，影响结果很大的一项仍然是总计算量。常用范围内，形状本身的影响没有那么突出。因此可以先从经验范围中选，再着重考虑怎样把系统跑得更充分。


## 17　扩大词表是在换什么

[▶ 55:11–59:18](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3311s)　·　[课件第 47 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=47)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/17)

**[▶ 55:11](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3311s)**

> And then maybe the last hyperparameter thing that I want to mention is vocabulary sizes. And this one's interesting to me, because there's a really clear difference between two classes of models. I think, in the early days of open source model training, there were a lot of monolingual models, whose only goal was to be good on English. And for those models, you had these much smaller vocab sizes, in the 30,000 range. And then post Llama, a lot of people were really interested in multilingual or production systems, these include closed source models like GPT 4. All of these have much, much larger vocab sizes.

还要讲词表大小。早期开放模型很多只追求英语效果，词表在三万左右。后来更多团队希望训练多语言系统，像 GPT-4 这样的产品也要处理大量语言。

**[▶ 55:53](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3353s)**

> And these are roughly in the 100,000 to 200,000 vocab range. And you see, generally, that Google models have a ton more vocab. Llama derivatives roughly range at about 100,000 tokens. And then the monolingual models are about 30,000. This is somewhat clear. The multilingual models really do need much larger vocab to cover the whole space. Generally, the models on the right are also bigger. There have been scaling law studies, showing that the bigger your model, the larger the vocab it can handle. And so this is also partially driven by modern scaling trends, where the models on the right are generally bigger. No ones training large monolingual models anymore. So yeah.

多语言系统常在十万到二十万词元这个量级，部分 Llama 衍生模型也在十万左右。语言覆盖只是一个因素。这些模型通常也更大，缩放研究表明大模型往往适合更大的词表。

**[▶ 56:38](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3398s)**

> [INAUDIBLE] the style stuff. How to use those vocab sizes? Sorry, the question was, if you have multilingual models or-- Multimodal. Multimodal. Yeah. So I guess, it depends on the way that your tokens are encoded. But if you're tokenizing your images and things like that, then you need to have many more tokens to account for those. If you look at various open source releases, they'll have a different image tokenizer with its own vocab, which is quite large. Yeah. How valid is it to compare, I suppose, this provides for different [INAUDIBLE]?

有同学问多模态怎么办。要看具体编码方式。如果图像也离散成 token，就得给它们留出更多符号。有些系统给图像单独配一个分词器，有自己的大词表。接下来有人问不同分词器间怎样比较。

**[▶ 57:21](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3441s)**

> How valid is it to compare bits? Oh, that is a great question. OK. Yeah. That's not a hyperparameter question, but that's a good question. So what is the right way? So let me step back a moment and put us in the right mindset. So if we think about language modeling, language modeling is a generative modeling task. We are modeling the probability of a sequence. Now, as long as your sequence is fixed, you have adulterated it anyway. And you provide a probability over all strings, that's always valid to compare. At that level of things is always valid. Now, when you ask the question, is it valid to compare the bits per byte of two arbitrary tokenizers?

能不能比较比特数？这个问题很有意思。语言模型给整个序列赋予概率。只要比较的是同一段原始内容，就可以考虑描述它需要多少比特。换成两个任意的分词器，要再检查一些条件。

**[▶ 58:02](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3482s)**

> Really, there's two things at play. The one thing is, did you touch the sequence at all? If you look at some tokenizers in the past before subword tokenizers, they would drop some tokens or drop some words. That makes the comparisons invalid. But modern tokenizers are complete. They can model any sequence, so that's not a concern. The other thing that you have to worry about is, are we length normalizing in any way? But for bits per byte, you're always normalizing with the same number, which is the number of bytes. And so this is always a valid comparison. So that's how to think about tokenizer comparisons. So for example, I think there have been results showing that comparing perplexity for a fixed tokenizers always leads to better downstream performance on downstream tasks, as the same thing improving for [INAUDIBLE].

第一，分词有没有改掉原文？旧方法有时会丢词或符号，现代可逆编码通常能还原。第二，比较时分母是否相同？每字节比特数用原文字节数作分母。有同学追问困惑度与下游任务的关系，部分问题没有听清。

**[▶ 58:52](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3532s)**

> Perplexity and BPP are dual to each other. So yes, if that's what you're asking. It's only yes and it's only no, because if you're comparing-- you could train compared to perplexity as [INAUDIBLE], but you're changing a different thing. [INAUDIBLE] OK. We'll have to talk later, because I'm not sure I understand the question. But I think that's an interesting set of questions. OK, good. OK.

困惑度和按单位计的比特数可以换算，但一旦改变比较单位，问题也跟着变了。这里我不确定自己理解了同学的完整问题，课后可以继续讨论。


## 18　大规模预训练还有必要做正则化吗

[▶ 59:18–65:01](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3558s)　·　[课件第 48–51 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=48)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/18)

**[▶ 59:18](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3558s)**

> All right. So we're going through, really, the lowest levels of details of language modeling, which I think really exposes a lot of interesting ideas while we talk through this. And I think dropout is one of the end regularization. I think it's another very interesting class of ideas, also one that I think is very counterintuitive from your Machine Learning 101 intuition. So let's go through what I think is the standard argument for regularization. Well, if I'm doing language modeling, I have a lot of data. I have more data than I can process most of the time. Unless you're at Google, maybe even then, There is more internet data than there is flops.

我们已经讲到很多细节了。Dropout 和正则化也很有意思，因为刚学机器学习时形成的直觉，在这里未必适用。对典型的算力受限训练，互联网语料多到根本算不完。

**[▶ 60:03](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3603s)**

> So I'm probably not even going to see the same data twice. So I'm only going to do a single pass on a corpus. And there's very good reasons and arguments to believe that a single pass of SGD or other optimizers is never really going to memorize my data very much. So this means overfitting is not really a problem, almost ever during compute constrained language modeling. Now, some people even actually only look at training loss, because they believe so strongly that overfitting doesn't happen in single pass SGD. Now, given this, you can sit and think about this. Should I use dropout or weight decay in language model training? You can think about it a bit.

我可能连同一条数据都看不到第二次，只遍历一次语料。这个条件下，我们通常不太担心传统意义上的过拟合。那么训练语言模型时，到底该不该用 dropout 和权重衰减？

**[▶ 60:47](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3647s)**

> One unfortunate thing is that a lot of recent models don't talk about this stuff at all. It's really lower level details than tech reports are willing to expose. But if you look, actually, you find a lot of models do both, especially weight decay actually is a fairly popular intervention even for modern high-performance language models. This is very, very surprising. I mean, some of the dropout things maybe have gone out of favor, but weightdecay actually remains fairly popular. And this is very mystifying. Why is this? And this is one of the reasons why I think deep learning is hard.

很多新模型的技术报告并不披露这些细节。不过查得到的配置里，权重衰减相当常见。Dropout 已经没那么流行了，为什么权重衰减还留着？这正是深度学习难以讲清的一部分。

**[▶ 61:29](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3689s)**

> And this architecture lecture is very strange and hard. It's because these things interact in very strange ways. So there have been papers that have argued and shown nice evidence that weight decay is actually not a regularizer, sometimes. It actually interacts with the optimizer to essentially make optimization better. So if you look at the training versus validation loss across different weight decay settings on language model training for single pass SGD, you don't really see any difference. Weight decay isn't shifting things, so the validation loss is better. There's already no overfitting. Run the x equals y line here.

各项设计以出人意料的方式互相影响。有论文给出证据，权重衰减在某些场景下主要改善优化。看不同设置下的训练损失和验证损失，它们基本落在对角线上，没有明显的过拟合差距可供缩小。

**[▶ 62:10](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3730s)**

> So doesn't control overfitting, but if we look at different levels of weight decay, and not only just different levels of weight decay, we look at weight decay combined with learning rate decay. What we find is that the stronger weight decay runs, these blue dashed lines on the bottom do significantly better, because they start out slow, but they essentially end up converging to a much better minimum later. And this is generally true when we decay learning rate, not necessarily true when we're in constant learning rate, which is maybe somewhat more of where your intuition is coming from. So this is part of why it's very difficult to reason, a priori or from scratch, the behavior of all these different choices and why I think Percy and I have designed this class, so that you interact with stuff, because you might come upon this thing where basically, weight decay is actually an optimization intervention and not necessarily a regularization intervention, which is what you would expect here.

再把学习率调度放进来。在某些衰减调度下，较强的权重衰减起步慢，后来却能到达更好的解；固定学习率时未必如此。你得亲手做实验，才容易发现一个通常用于正则化的手段也能改变优化过程。

**[▶ 63:13](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3793s)**

> So always keep that in mind that these kinds of unexpected effects can really start to kick in for these kinds of settings. Cool. All right. So to put everything together for hyperparameters, there's actually, for a lot of the maybe more hairy looking hyperparameters, actually just fairly standard choices that have worked well for everybody. Factor of 4 rule of thumb, keep your head dim and your number of heads equal to the model dimension. Pick an aspect ratio, roughly around 100. And if you ask about regularization, you want to maybe try a couple of things, because regularization actually does interact with optimizers in ways that are quite counterintuitive.

归纳一下，很多看似棘手的超参数都有可靠的初始值。前馈宽度用常见比例，头数乘头维接近模型宽度，宽深比先看约一百。正则化还要结合优化器和调度考虑。

**[▶ 63:58](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3838s)**

> So this is the thing that some people still do, even though you don't need the regularization at all. Actually, maybe I'll stop here, in case. Yeah. Are there any significant architectural differences maybe for diffusion model? Diffusions. That, I have not looked into enough, to be honest. There aren't that many people training. Big diffusion is one issue. And many of the models that have been trained are retrofitted. So I think the architectures are actually the same as a Llama-like model. But if you're asking the question, what's the optimal architecture if you were to train from scratch, I don't know what that is, actually, off the top of my head. Yeah. Do you have any explanation for why regularization mostly affects [INAUDIBLE]?

有同学问扩散模型的架构。训练这类语言模型的团队还少，很多是在已有模型上改，结构仍像 Llama。从头训练最合适的结构是什么，我暂时说不上来。下一位问到正则化为什么仍有帮助。

**[▶ 64:39](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3879s)**

> Well, I guess, it's not that regularization, in general, affects optimization. I don't think people do dropout anymore, because it doesn't really interact well with optimization. But for example, weight decay, which is shrinkage to 0, that might allow you to use a higher learning rate, or it might allow you to decay faster. There are lots of ways in which all of these terms are interrelated. Cool. OK.

不一定是所有正则化都有效。如今很少有人做 dropout，但把权重往零收缩可能改变有效学习率或允许不同的衰减方式。这些量之间有许多联系。


## 19　为什么数值稳定性也算架构问题

[▶ 65:01–67:06](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3901s)　·　[课件第 52–53 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=52)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/19)

**[▶ 65:01](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3901s)**

> Now, I've talked a lot about how to design expressive models by looking at all these other models that have been trained. One of the things that I'll highlight now is, over the last few years, a really big emphasis has not been on performance alone, it has actually been on stability. And this becomes an increasingly important concern as your models get more and more expensive to train. We've seen that a lot of these choices are forgiving. Everyone's doing similar stuff. And so you can mess with these, but you're not going to get a big performance difference. That's fine. But if your model suddenly blows up some part into training, you get these horrible-looking spikes all over the place, you might end up with a model that is actually not very good quality.

前面讲了怎样做出有表达能力的模型。近年还有个重点是稳定性。训练越昂贵，它越重要。很多参数略微改动都不会明显影响效果，可训练中途突然出现一串尖峰，模型质量就可能受损。

**[▶ 65:48](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3948s)**

> Or it might be unrecoverable. You might have spent millions of dollars in training. And you get to a point where the model is no longer able to be trained any further. That would be a horrible thing to happen if you have a lot of compute that you want to spend. So you don't want to train models that look like this blue curve with spikes everywhere and these big gradient norms happening. So what do we do to fix these stability issues? I mean, this is really, I would say, a core, core issue. And if you have stability issues in language models, or in general, neural networks, there's a few usual suspects that you've got to start looking at. One of them is the softmaxes. And the softmax has two things that are both really bad for stability-- one of them is an exponential.

严重时根本无法恢复。你可能已经投入数百万美元，却没法继续训练。看蓝色曲线上的尖峰和很大的梯度范数。遇到这种问题，我会先查几个常出事的地方，其中之一是 softmax 里的指数。

**[▶ 66:32](https://www.youtube.com/watch?v=lVynu4bo1rY&t=3992s)**

> You can see how that blows up very quickly. You also divide two numbers. And that's also a potentially very dangerous operation. So softmax is one place where you got to be extra, extra careful. And where are the softmaxes in a language model? Well, there's two of them. There's one on the output side, when we output our probability distribution. And then in attention, when we normalize the attention, there's going to be another softmax. So we can think of both of those as really danger zones for our model, especially the attention.

指数增长很快，后面还要做除法，这两处都可能出问题。语言模型一处 softmax 生成词表分布，另一处在注意力内部归一化权重。两处都要小心，尤其是注意力。


## 20　输出 z-loss 为什么惩罚 logsumexp

[▶ 67:06–69:27](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4026s)　·　[课件第 54 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=54)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/20)

**[▶ 67:06](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4026s)**

> Let's start with thinking about the output softmax. The output softmax can blow up on us. And one of the things that we can do is, we can try to control the normalizer problem. So let's think about the softmax calculation. We want to compute a log probability to compute the loss. Now, what is the log probability? Well, it's the output of your model u. And then you've got this log normalizer. This u is well-behaved, because in some sense, this is the output of your model. This is just the output of your residual stream with all the things that are added in. So if u is well-behaved, then the first term is well-behaved, if the model is being OK. Now, the second term, this log z, this might not be so OK.

先看输出端。为了计算损失，要算对数概率，也就是某个输出分数 u 减去对数归一化项。u 直接来自模型，如果残差流状态良好，第一项往往还比较规矩。

**[▶ 67:49](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4069s)**

> If z is really big or really small, even if the output of your model is somewhat well-behaved, it could blow up. And what is z? Well, it's an exponential. So it could potentially blow up very quickly on you. Or if this is 0, it could also blow up on you. So both of those directions are very, very bad. Now, we would ideally like our z to be somewhere near 1 or log z to be somewhere near 0. What can we do? Well, one of the things that you notice, if you thought about the action of the softmax, is, this whole thing is overparametrized. I could push things in and out, so if I add a constant to you, I can manipulate the z's without really affecting the output of the softmax.

第二项 log Z 就不一定了。Z 涉及指数和，太大可能溢出，太小也可能变成零。理想情况下希望 Z 接近 1，也就是 log Z 接近 0。注意，给所有分数加同一个常数并不改变 softmax 输出。

**[▶ 68:31](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4111s)**

> It can cancel out between the normalizer and the output of my model. So because of that property, one thing that I could do is I could add a regularizer. This is from Jacob Devlin's paper, 2024-- sorry, 2014, in which he adds this squared log z term. And what this is doing is it's just penalizing how far away your log z is from 0. And if log z is near 0, that's nice, because this whole expression is numerically stable. This is called the z loss trick. It's been used by a number of papers. Jacob Devlin and others initially pioneered this back in 2014. And then it's become popular again through a number of open source models. Baichuan, I think, was the first open source model to do it, but then DCLM and OLMo, and others have been using this trick to stabilize their output softmaxes. So this is a surprisingly effective thing.

这个常数会在分子和分母中抵消。我们可以对 log Z 偏离零的程度加惩罚，这就是 z-loss。Devlin 等人早在 2014 年就研究过相关方法。后来 PaLM、百川和其他一些模型又用它来稳定输出，效果出乎意料地好。


## 21　QK Norm 是加在哪个位置

[▶ 69:27–72:03](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4167s)　·　[课件第 55 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=55)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/21)

**[▶ 69:27](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4167s)**

> So let's say, we've handled the instability issues on the output softmax. Now, we have to turn our attention towards the other potential problem, which is attention. And this is a place where lots of degeneracies happen. Lots of techniques have been developed to control the instability that attention operations generate. And really, the high level thing that I'll say is, if you have instability, if you can throw a layer norm in there, somehow, it might control it. And that's really, in some sense, the design philosophy behind this idea called the QK norm. So what you do is remember that we have our Qs and Ks that are going to be multiplied together, and then they're going to go into the softmax.

假设已经控制了输出端，现在看注意力。这里也有很多训练不稳定现象。前面那句“遇到问题就试着加归一化”的经验，又引出了 QK Norm。回忆一下，Q 和 K 相乘之后，分数会送入 softmax。

**[▶ 70:12](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4212s)**

> So in the standard attention operation, I'm going to layer norm as a prelayer norm, multiply with a QKV. And I'm going to get my Qs and Ks. Those will get multiplied by a matrix multiply, I'll softmax them, and I'll multiply that with a V to get the weighted average. And then I'll output whatever comes after right. So this is our usual attention. Now, what happens if we just throw in a LayerNorm before we multiply the Qs and Ks? If we do that, then that the inputs to this matrix multiply and therefore, the inputs to the softmax, roughly have the same scale. They're always going to have a scale of roughly one, because we've used the RMSE norm to divide the size of those Qs and Ks.

普通注意力先投影出 Q、K、V，算 Q 和 K 的内积，再得到对 V 的加权平均。倘若先把 Q、K 各自归一化，就能在乘法之前控制两个输入的尺度，让每个分量处在较稳定的数量级。

**[▶ 70:55](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4255s)**

> If we do that, then we're going to keep this softmax operation stable. Tons of different models do this. It's originally from the multimodal world. Some folks who were making multimodal models initially discovered QK norm, Idefcs, and Chameleon really use this and proved it out. And then a number of other open source language models realize that the same tricks are entirely applicable to stabilizing attention for language models. And I think this is now very, very standard. QK norm is actually a very standard intervention that most of the large models now introduce. It doesn't seem to affect performance from lots of different training runs, but it does definitely prevent the kinds of attention degeneracies.

这样有助于控制送给 softmax 的分数。视觉和多模态研究者较早验证了这条路，后来大家发现同样的技巧也适用于语言模型。许多训练实验支持它能缓解注意力里的异常。

**[▶ 71:43](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4303s)**

> And really, the way that I've seen this is, we have layer norms, initially in the prenorm. Now, we add them after the nonlinearities in each block. And now, we're throwing them in both the Qs and the Ks. And really, I think this is getting at the stabilization tricks that people apply to this world.

回顾这一路，先是分支计算前归一化，后来有人在分支末尾也做，现在连 Q、K 各自都加了归一化。可见这些结构变化有很强的稳定性动机。


## 22　Soft-capping 如何给 logits 设软上限

[▶ 72:03–74:08](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4323s)　·　[课件第 56 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=56)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/22)

**[▶ 72:03](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4323s)**

> Now, the final set of things that I'll talk about as a stability intervention, and frankly, this one is not as popular and more of a Google-specific trick that I've seen, but logit soft-capping is a much harder intervention that some people apply. So this one, in QK norm, what we're doing is we are controlling the inputs to the softmax and hoping that the outputs are well-behaved. If we really, really want to enforce well-behaved outputs, what we can do is we can take the logits, the things that go straight into the softmax, and we can just cap them off, so they can never be too large or too small.

最后讲一种在 Google 模型中比较常见的手段。QK Norm 控制向量，希望之后的分数别太离谱。若想施加更直接的限制，可以在分数送进 softmax 之前就压住它们的范围。

**[▶ 72:43](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4363s)**

> This is almost a hard constraint. It's called a soft cap, of course, but a Tanh is bounded at some value. And so this is in the Gemma models. I think Gemma 2, 3, and 4 all use the logit soft cap trick. And what they do is they take all of their logits for the attention layers, and then they soft cap them at some value. Some NVIDIA folks have done actually quite nice work doing systematic comparisons of these stability interventions. And what they find is, if you start with a baseline model, you can do all sorts of different interventions. And QK norm is here.

名字叫软截断，用的是有界的 tanh。课上以 Gemma 系列为例。有 NVIDIA 的研究者比较不同方案，从基线模型出发，单独看 QK Norm 和软截断各自的表现。

**[▶ 73:23](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4403s)**

> And it does slightly better due to the fact that you can crank up the learning rate a little bit. But if you do soft-capping alone, you actually end up losing performance. So there is a quality degradation that happens. This is a very strong intervention. You can never express very confident signals in your softmax beyond a certain point. So it does have some negative consequences, but this is a very safe way of stabilizing the outputs of your attention-- or sorry, the inputs to your attention, the logits that go into the softmax. So that's the end of the stability components. I can pause for a moment here. And I'll talk about various attention things after that. Cool. OK.

这个实验中 QK Norm 略有改善，只做软截断则损失了一些质量。因为分数被封顶，模型很难表达特别强的置信信号。限制尺度也有代价。稳定性部分先讲到这儿。


## 23　为什么解码时 KV Cache 会拖慢速度

[▶ 74:08–79:32](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4448s)　·　[课件第 57–60 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=57)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/23)

**[▶ 74:08](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4448s)**

> All right. So the last thing I want to talk about today is various interventions that you can make to your attention. And as I was saying at the beginning of this lecture, I'm only going to talk about all the things that you can do to dance all by all attention today. So if you were interested in hearing about state space models or linear time attention, sadly, today is not the day for you. The things that I do want to talk about, which are really commonly implemented attention interventions today, are group query attention, which really saves inference costs by reducing the number of heads and sparse or sliding window attention, which really originally came from the GPT 3-ish family, but have now really been adopted widely by most models that are looking to do long context, unless they're doing exotic SSM stuff.

最后谈注意力的改动。今天还在稠密注意力这条线上，状态空间和线性时间注意力放到下次。现在要讲两项常用办法，减少 KV 头的分组查询注意力，以及从 GPT-3 时期就出现的滑动窗口注意力。

**[▶ 75:01](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4501s)**

> So I'll start with group query attention, or GQA, or MQA. I'm going to first set up the need for these kinds of things. And then you'll hopefully see what the trick is and why it's fairly natural. So for the moment, we've been talking about training, and modeling, and all these things, but let's take a pause. And now, let's think about deployment. You've trained this very big model. And now, you need to serve it to lots of users. And you're going to pay a cost for serving. And you're going to have to, in abstract sense, pay for two different resources. You're going to have to pay for your flops, the computation that you're performing. But you also have to pay for another thing.

从 GQA 和 MQA 的动机讲起。先暂时离开训练场景。大模型训好了，要服务用户，这时要为两种资源付出代价。第一项是运算量。

**[▶ 75:42](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4542s)**

> You have to pay for your memory accesses. Because the memory accesses are also going to impact your systems characteristics, your latency, your utilization. So you want both of these things to be small. Now, let's think about what happens during training or alternatively, prefill, when you're looking at your prompt, where someone gives you the stuff. In this case, the total arithmetic operations you have is order of magnitude, batch size, sequence length, hidden dim squared. That's roughly the size of things that you get. And of course, we're doing quadratic attention, so we've got d squared. We've got total memory accesses. What is our memory access that we have here?

第二项是内存访问。两者都会影响延迟，都希望尽量小。训练或整段处理提示词时，在图中给定的长度假设下，投影运算量的数量级是批大小乘序列长度再乘隐藏维度的平方。搬数据要花多少呢？

**[▶ 76:22](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4582s)**

> We have batch times sequence length times hidden dim plus the cost of the softmax, which has an n squared component. And then we've got a d squared component for the projections. So the arithmetic intensity here is pretty good. It's going to be 1 over k. This is the number of heads. So you need to have, sorry, head dims. So your head dims need to be big enough that you're multiplying some reasonably sized matrices. And you've got a 1 over bn, so your sequences need to be long enough or your batch sizes need to be big enough. As long as both of these are true, your GPUs are going to be fully utilized. Great. You're using all of your resources. Now, we have finished training. And now, we're serving our users.

激活有批大小、长度和隐藏维度三个因子，传统注意力矩阵还有长度平方项。头维够大，批量或序列长度也够大时，运算有较高的算术强度，GPU 比较容易忙起来。现在切换到服务端。

**[▶ 77:03](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4623s)**

> How do we serve our users? We're going to generate tokens and send it to them. Now, if we're doing that, I can't parallelize the generation process. What I'm going to do is, I'm going to generate a token. I'm going to condition on it. I'm going to generate the next token. And I'm going to repeat this process one by one. This is just the curse of autoregressive language modeling. We have to do this. In order to do this, the efficient way to do it is to maintain all of the passkeys and queries that I've had in what's called a KV cache. So the KV cache is going to maintain this matrix of Q dot K over the past. And then whenever I need to compute something new, I can reuse the submatrices that I've already had from the past.

要把生成的 token 发给用户，每一步都得等前一步出来，再以它为条件预测下一个。这就是自回归生成的约束。我们可以保留旧位置算好的内容，这便是 KV 缓存的思路。

**[▶ 77:45](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4665s)**

> And I only really need to compute the new query key interactions that I need to fill out the rest of this matrix. So every submatrix I've computed before, I can keep. I only need to compute my new one. So this saves a lot on compute. That's great. But the issue here is, now, our arithmetic intensity is not so good. As you might intuit, this KV cache approach is going to be reading parameters all the time. Each time I have a new step, I'm going to have to read in my parameters. I'm going to have to take these dot products. And I'm going to do this once every step. And so now, what do I have?

新位置只需要算新增的那部分，省去了重复计算。问题在于算术强度变差了。每往前生成一步，都要再读取权重和缓存，步步都要付这笔成本。

**[▶ 78:26](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4706s)**

> Well, you my total memory-- oh, sorry. My total arithmetic operations are the same. I'm multiplying the same matrices still, just incrementally rather than all at once. But because I'm doing this incrementally, now, I have a memory access pattern of batch by sequence, squared by hidden dim plus sequence by hidden dim squared. And the second term is not so pleasant. It used to be that it was just d squared, but now, we've got n times d squared. And if we compute the arithmetic intensity, which is the ratio of these two guys, now, we have n over d plus 1 over b. So now, what we need is large batches plus short sequence length or we need really big model dimensions.

累计来看，依旧在做那些矩阵乘法，只是拆开了。对长度 n 的生成，图中内存访问出现 bn²d 和 nd² 两项。取计算与访存的比值，会看到 n/d 和 1/b 的影响。批量大、序列短或模型宽时更有利。

**[▶ 79:11](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4751s)**

> So if we want to serve a small model efficiently, this is not so good. This is really difficult to deal with. This n over d term, this first term over here, which is sequence length over hidden dim, is very difficult to reduce if we're doing this incremental computation. This is just a hard thing to deal with.

如果要高效地服务一个较小的模型，尤其要应付长序列，就很难处理。增量生成使得“长度除以隐藏维度”这一项很难降下来。

**校注**　英文字幕在这里混用了 Q、K 和打分矩阵。常规 KV Cache 保存历史 K 和 V，当前查询 Q 与缓存的 K 计算分数。


## 24　MQA 和 GQA 为什么能缩小缓存

[▶ 79:32–85:08](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4772s)　·　[课件第 61–63 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=61)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/24)

**[▶ 79:32](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4772s)**

> So this leads to this idea of MQA, or Multi-Query Attention. Normally, you have multiple heads in your attention operation. And you're going to have different keys, different values, and different queries. That's normally how you do things. But one thing that we could do is, maybe we can keep the Ks and the Vs the same across all the heads. And the only thing that's different across the heads are the queries. If we do this, then this drastically removes the amount of items that need to be moved in and out of memory. Because the KV cache are now significantly smaller. These are all shared across all the heads. This significantly reduces the total memory access as well as the arithmetic intensity.

MQA 就从这里来。通常每个头都有各自的 Q、K、V。我们能不能只保留不同的查询，让所有头共享 K 和 V？这样 KV 缓存显著变小，搬运的数据也少了。

**[▶ 80:15](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4815s)**

> And the key term that we were talking about here, we had the n over d term. Now, we have h multiplying this. And so this h term allows us to significantly reduce the-- sorry, increase the arithmetic intensity if we have a lot of heads. This is a significant gain over what we had before. So this gets us significant efficiency improvements, but the issue with MQA, this is on the right here, you have one value and one key for all these queries, you do, in fact, lose significant expressive power if you do this. And so there's this trade off between systems efficiency and expressiveness.

把头数 h 考虑进去，先前导致算术强度不佳的那一项得到了改善。收益很大，但看右图，所有查询只对应一组键和值，也会损失一些表达能力。能否找个折中点？

**[▶ 80:57](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4857s)**

> And you might wonder, is there a sweet spot in which we can avoid trading off quite significantly expressive power and computation? And that's where GQA, or Grouped Query Attention, comes in. The original transformer is multihead. We have queries and keys for each head. In multi-query, we have one key and value for each. For all the heads in grouped query, we reduce the amount of keys and values, but we keep the number of queries the same. So we now have this ratio that we can play with, which is the number key heads or the number of value heads while keeping the total number of heads much larger than that. So this allows us to very simply control the trade offs between expressiveness and inference efficiency.

这就是 GQA。多头方案每个头都有自己的表示，多查询共享一组，中间方案则减少键和值的头数，保留更多查询头。选择每组多少个查询头，就能调节效率和表达能力。

**[▶ 81:40](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4900s)**

> There are other tricks from DeepSeek V2, multihead latent attention that I'll mention briefly next time, which have a different kind of factorization structure and a different set of trade offs. But really, the nice thing about GQA is that, in practice, the trade off is quite favorable. So if you have multihead, your performance, this was in, I think, T5 days, if I remember right. This is your downstream model performance. This is your time per sample. You want to reduce this as much as possible. With multihead attention, you have best performance but very high cost. With MQA, you have lower cost but much lower performance.

DeepSeek-V2 的 MLA 用了另一种分解方法。GQA 的好处可以从这组对比中看出来。一个方向是下游效果，另一个是每个样本耗时。普通多头的效果好，但时间成本也高。

**[▶ 82:22](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4942s)**

> Similarly, if you make your model smaller to try to hit your performance targets, you get much worse performance, GQA really does get the best of both worlds. Very low inference cost, nearly the same performance as your full multihead. And you see this GQA group structure, where if you have a small reduction in the number of heads, you basically have most of the gains in your performance, which allows you to keep most of the expressive power while getting significant inference improvements. And Percy will talk a bunch more about the inference mechanics later, but this should give you a flavor why models today, almost all, adopt this GQA structure, because it gives you a lot of this inference cost, which is really critical, without very much of a expressiveness hit.

直接缩小模型可能让效果明显变差。实验里，GQA 只需较低推理成本，就保留了接近普通多头的表现。只少掉部分 KV 头便获得了不少收益。Percy 会在推理课继续讲这些机制。

**[▶ 83:14](https://www.youtube.com/watch?v=lVynu4bo1rY&t=4994s)**

> Cool. Any questions for GQA or KV cache? Yeah. [INAUDIBLE] given that you have so many rules of thumbs for what hyperparameters are [INAUDIBLE] to what extent are you still searching over hyperparameters versus exploiting these rules of thumb [INAUDIBLE]? I think it's a mix of both. I think every model training run has some thesis about what can be varied. And so you see this in a lot of the reports, where I think the hyperparameters are often not where people are touching too much, but you see architecture changes one at a time in a lot of these reports. But it's very rare to go and change everything up. I think Google is one of the only orgs that seems to really spice things up in a significant way.

有同学问，既然有这么多经验值，各团队究竟会探索多少新东西？一般每次大训练都有一个要验证的主张。很多设置沿用已有方案，在一两个地方做改动，很少把所有东西都换一遍。

**[▶ 83:58](https://www.youtube.com/watch?v=lVynu4bo1rY&t=5038s)**

> The Gemma series has done some pretty interesting things. The most recent Gemma 4 release, for example, now has an individual embedding for every layer in a way to control the trade offs between memory use and flops. It's a very interesting set of things that they've done. Oh, yeah. Back there. [INAUDIBLE] experiments with dynamically altering some of these parameters during training. During training. Let me think. Weight decay, yes. Weight decay, people change in concert with learning rate. That is actually a heuristic that people do. That works very well. Other than that, I don't know if there's a lot of different hypers that people change during training, especially because the architecture ones just make training incompatible.

Gemma 系列有些有趣的变化，比如给每一层单独配嵌入，调节内存和计算的关系。又有人问训练中能不能改超参数。权重衰减可以和学习率一起调整，但许多架构参数一改，已有权重就不匹配了。

**[▶ 84:45](https://www.youtube.com/watch?v=lVynu4bo1rY&t=5085s)**

> So you can't really change them while you're training. So I think weight decay is probably the one that I can think of. The others are usually fixed. Yeah. So [INAUDIBLE] MQA, it's not just inference time, it's a [INAUDIBLE]. That's right. Yeah. You train with a certain number of repeats. Cool.

所以大部分结构参数很难在训练途中直接切换。这里还有一小段关于重复次数的追问，部分听不清。老师确认，训练时可以预先选定一定的重复次数。


## 25　滑窗和全局层怎么搭配

[▶ 85:08–89:10](https://www.youtube.com/watch?v=lVynu4bo1rY&t=5108s)　·　[课件第 64–67 页](https://cs336.stanford.edu/lectures/lecture_03.pdf#page=64)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/03/25)

**[▶ 85:08](https://www.youtube.com/watch?v=lVynu4bo1rY&t=5108s)**

> The last thing I'll talk about is sliding window attention, which is a really old idea. GPT 3 used, actually, this-- if you read the paper, they'll say, we alternate between full attention, where every position can attend to everyone in the past, and a banded matrix style attention, where you can attend to everyone within a fixed window. And OpenAI has some early work on these different kinds of attention patterns that you can use. But actually, this has become really, really popular over the past year. This idea of alternating the big, full attention and a more local attention actually hits a sweet spot for how to manage long context performance while not paying too much for inference.

最后一项是滑动窗口。GPT-3 的论文里就写到，交替使用能看所有历史的全注意力和只能看固定范围的带状注意力。过去一年这种组合又流行起来，因为可以在长上下文效果和推理费用之间取得不错的平衡。

**[▶ 85:57](https://www.youtube.com/watch?v=lVynu4bo1rY&t=5157s)**

> I think the more recent revival in open models, I would maybe say, Cohere Command A was the first one I saw do it, where they had this structure, where every four layers, they would have a full attention that attended to everything. The three layers in between would use a sliding window attention that would only be able to look at local structure. And of course, as you go up, sorry, in this case, down, because they ordered the diagram the other way, as you go down these blocks, you're aggregating local information into global ones. So the local attentions at the end can, of course, access more global information, but this allows you to manage the cost of having a really long context without having to go for something like a state space model or a more exotic intervention.

在近期的开放模型中，我较早看到 Cohere Command A 这样做。每四层有一层读全部历史，另外三层只看局部。局部信息定期汇合到全局层，不用所有层都承担全注意力的成本。

**[▶ 86:44](https://www.youtube.com/watch?v=lVynu4bo1rY&t=5204s)**

> And that's worked quite well. There's also some innovation, where people change the embedding format for the long range information, where they get rid of things like RoPE. So you have no position embeddings at all. So you're really looking, almost, at bags, where the short range information still gets position information. So people do all sorts kinds of interventions involving these both embeddings and alternating local and global structure. I'll say that this is attention and in general, how to manage the trade off between long context cost and performance is still an active area of investigation.

还有人连长距离层的位置编码都改了，甚至不用位置编码。近距离信息保留位置，远处的信息更像一袋内容。局部、全局以及位置编码怎么搭配，仍是很活跃的研究方向。

**[▶ 87:24](https://www.youtube.com/watch?v=lVynu4bo1rY&t=5244s)**

> It's a place, where the most architecture work and changes are still being done. We see, essentially, a bunch of other models adopt this idea-- Llama 4, most recently, Gemma 4, OLMo 3, they all do this combination of sliding window attention and full attention, in their case, using full RoPE instead of NoPE as the embedding. So as I said, this is becoming really, really popular. Qwen3.5, which I've put on the right, they're actually a little bit different, because they alternate a state space model called gated delta net and one full attention for every four layers.

Llama 4、Gemma 4 和 OLMo 3 等也有混合做法，位置编码方案有所不同。右侧的 Qwen3.5 又换了种办法，在全局注意力之间放入 Gated DeltaNet 这样的状态空间层。

**[▶ 88:04](https://www.youtube.com/watch?v=lVynu4bo1rY&t=5284s)**

> So it's the same alternating structure, but they're using a different cheap layer. In their case, they're using a state space model, I'll explain what that is next lecture, instead of a sliding window local attention. But you see, this is like, I think, a new theme over the past year, where open models are really trying to grapple with long context performance. And the way to do that, at least, so far, is to have these hybrid models that aren't just global attention, aren't just cheap attention, they're some of mix in between. And that seems to have worked very well so far in a lot of these models. OK. Cool. So as I was trying to emphasize, when you look across all of these models, you start to see a lot of patterns, and hopefully, a sense of general understanding about what things you can do and what things are good defaults.

交替的思路相同，成本较低的那种层换了。下一讲会解释状态空间模型。长上下文是近期开源模型很关心的问题，混合方案目前表现不错。看到这些反复出现的规律，就知道哪些可以作为默认值。

**[▶ 88:51](https://www.youtube.com/watch?v=lVynu4bo1rY&t=5331s)**

> We also see a lot of differences in how we handle context and how we handle position embeddings. Even tokenization, there's some differences. So there are differences across these models, but there's also commonalities that hopefully, now, give you some intuition as you go out, and do your assignments, and mess with the leaderboard and so on. Thanks.

在上下文处理甚至分词上，各家依然不同。希望学完这些共性和差异后，你们可以动手训练模型，去试试课程排行榜。谢谢。

## 资料与延伸阅读

- [斯坦福课程表](https://cs336.stanford.edu/) · [录像](https://www.youtube.com/watch?v=lVynu4bo1rY) · [原版幻灯片](https://cs336.stanford.edu/lectures/lecture_03.pdf)
- [英文字幕 SRT · xuhu0115](https://github.com/xuhu0115/CS336_2026_Spring_learning_notes/tree/HEAD/caption) · [交叉核对 VTT · crycryout](https://github.com/crycryout/cs336ScriptsAndDoc/blob/HEAD/subtitles/L03/lecture.en-US.vtt) · [社区对照稿 · Romanrose](https://github.com/Romanrose/llm_learn/tree/28ae2b2d7810c61c76c208f0efc1ce040d616cc6/courses/models-agents/cs336-2026/notes/lecture-03)
- 英文按时间收录 2,020 条字幕。中文分 124 段意译，合并重复和语气词。英文保留 18 处 [INAUDIBLE]，未逐字听校。时间为累计分秒，点击可跳到 YouTube 对应位置。 两份英文存档相差 3 条重复的短句，采用 SRT 的完整顺序。原课内容及插图归原作者。题目、算例、中文补充、跟练和校注由编者整理。
- [原始 Transformer](https://arxiv.org/abs/1706.03762) · [Pre-Norm](https://arxiv.org/abs/2002.04745) · [RMSNorm](https://arxiv.org/abs/1910.07467) · [GLU 变体](https://arxiv.org/abs/2002.05202) · [RoFormer](https://arxiv.org/abs/2104.09864) · [GQA](https://arxiv.org/abs/2305.13245)
