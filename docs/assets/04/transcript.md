# CS336 第 04 讲　长上下文与混合专家 MoE · 中英逐字稿

**Stanford · 2026 春季 · Tatsunori Hashimoto**　·　[在线分节阅读](https://zhifeng110.github.io/#/cs336/04/1) · [课堂录像](https://www.youtube.com/watch?v=cKSwj_qZ8Jg) · [课程讲义](https://cs336.stanford.edu/lectures/lecture_04.pdf)

英文按时间收录 1,938 条字幕。中文分 122 段意译，合并重复和语气词。英文保留 21 处 [INAUDIBLE]，未逐字听校。时间为累计分秒，点击可跳到 YouTube 对应位置。

| 学习页 | 主题 | 时间 | 课件页 |
|---|---|---|---|
| 01 | [上下文变长，哪一笔开销增长最快](https://zhifeng110.github.io/#/cs336/04/1) | [00:05](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=5s) | 1–2 |
| 02 | [FlashAttention 为什么快，能省掉平方项吗](https://zhifeng110.github.io/#/cs336/04/2) | [03:18](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=198s) | 3 |
| 03 | [交换乘法顺序，为什么能从平方降到线性](https://zhifeng110.github.io/#/cs336/04/3) | [04:48](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=288s) | 4 |
| 04 | [怎么把历史压进一个能递推的矩阵](https://zhifeng110.github.io/#/cs336/04/4) | [08:04](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=484s) | 5 |
| 05 | [MiniMax 为什么保留一部分全注意力](https://zhifeng110.github.io/#/cs336/04/5) | [09:54](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=594s) | 6 |
| 06 | [Mamba-2 的遗忘门控制什么](https://zhifeng110.github.io/#/cs336/04/6) | [11:11](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=671s) | 7–8 |
| 07 | [Gated DeltaNet 怎样只改某一方向的记忆](https://zhifeng110.github.io/#/cs336/04/7) | [14:56](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=896s) | 9 |
| 08 | [混合模型为何要单独测长文检索](https://zhifeng110.github.io/#/cs336/04/8) | [18:21](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1101s) | 10–11 |
| 09 | [并行训练和递推解码的结果能一样吗](https://zhifeng110.github.io/#/cs336/04/9) | [20:41](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1241s) | 5–11 |
| 10 | [DSA 怎么从很多历史 token 里选出少量候选](https://zhifeng110.github.io/#/cs336/04/10) | [22:54](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1374s) | 12–13 |
| 11 | [索引也要看全部位置，筛选还划算吗](https://zhifeng110.github.io/#/cs336/04/11) | [27:24](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1644s) | 12–13 |
| 12 | [MoE 为什么能有很多参数，却只用一部分](https://zhifeng110.github.io/#/cs336/04/12) | [34:23](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2063s) | 14–15 |
| 13 | [相同算力下，增加专家可能带来什么](https://zhifeng110.github.io/#/cs336/04/13) | [36:54](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2214s) | 16–18 |
| 14 | [专家并行到底在传什么](https://zhifeng110.github.io/#/cs336/04/14) | [39:51](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2391s) | 19–23 |
| 15 | [为什么有些团队仍然选择稠密模型](https://zhifeng110.github.io/#/cs336/04/15) | [45:40](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2740s) | 24–26 |
| 16 | [让 token 选专家，还是让专家挑 token](https://zhifeng110.github.io/#/cs336/04/16) | [47:30](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2850s) | 26–30 |
| 17 | [Top-k 选出专家后，输出怎么算](https://zhifeng110.github.io/#/cs336/04/17) | [52:56](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3176s) | 31 |
| 18 | [细粒度专家和共享专家分别解决什么](https://zhifeng110.github.io/#/cs336/04/18) | [54:20](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3260s) | 32–35 |
| 19 | [Top-k 的名次不可微，路由器怎么学](https://zhifeng110.github.io/#/cs336/04/19) | [58:31](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3511s) | 36–39 |
| 20 | [为什么路由越训越偏](https://zhifeng110.github.io/#/cs336/04/20) | [63:13](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3793s) | 40 |
| 21 | [DeepSeek 为什么还要平衡设备和专家](https://zhifeng110.github.io/#/cs336/04/21) | [66:00](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3960s) | 41–43 |
| 22 | [多卡 MoE 为什么需要两次通信](https://zhifeng110.github.io/#/cs336/04/22) | [71:38](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4298s) | 44–46 |
| 23 | [相同请求为何可能受同批其他请求影响](https://zhifeng110.github.io/#/cs336/04/23) | [75:07](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4507s) | 47 |
| 24 | [路由器为什么常保留较高精度](https://zhifeng110.github.io/#/cs336/04/24) | [76:35](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4595s) | 48–49 |
| 25 | [小数据微调为什么容易过拟合](https://zhifeng110.github.io/#/cs336/04/25) | [78:11](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4691s) | 50 |
| 26 | [能把现成的稠密模型改造成 MoE 吗](https://zhifeng110.github.io/#/cs336/04/26) | [79:40](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4780s) | 51–53 |
| 27 | [读懂 DeepSeek-V3 的 671B 和 37B](https://zhifeng110.github.io/#/cs336/04/27) | [82:12](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4932s) | 54–56 |
| 28 | [MLA 为什么能减少 KV 缓存](https://zhifeng110.github.io/#/cs336/04/28) | [83:50](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=5030s) | 57–58 |
| 29 | [MTP 怎样把训练目标和推测解码联系起来](https://zhifeng110.github.io/#/cs336/04/29) | [85:04](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=5104s) | 59–60 |

## 01　上下文变长，哪一笔开销增长最快

[▶ 00:05–03:18](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=5s)　·　[课件第 1–2 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=1)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/1)

**[▶ 00:05](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=5s)**

> All right. We'll get started. Sorry, the lecture slides for this lecture was not up earlier today, but it is now up. So if you want to have that at your fingertips to look at, you should be able to get it through the course website. But if not, it's definitely up there on the GitHub. Today, we're going to talk about what I think of as more advanced architecture ideas. So last lecture was really about the basic transformer and how we might tweak different parts of the basic transformer to get to a modern language model. Now, I want to talk about things that I think are much more advanced, much more complex developments on top of the usual transformer.

好，开始上课。抱歉今天课件上传晚了，现在可以到课程网站或 GitHub 找到。上一讲我们从基本 Transformer 出发，改动几个部件，得到现代语言模型。今天看两类更复杂的架构进展。

**[▶ 00:49](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=49s)**

> And the two things I'll talk about today-- the first one is attention alternatives, ways of going to much longer contexts using architectural changes that, for the most part, generally allow for linear time dependence on the length of the sequence rather than quadratic. The second thing I want to talk about is the idea of mixture of experts. So the first part is modifying the attention block. The second part is going to be modifying the MLP part. A mixture of experts are going to give us significantly better utilization in terms of our hardware, in terms of having more parameters relative to the compute that we have to spend on these models. So those are the two parts and the two ideas for today.

第一类改注意力，让模型有机会以随序列长度近似线性增长的开销处理更长的上下文。第二类改 MLP，引入混合专家，让我们在给定计算预算下使用更多参数。这就是今天的两大主题。

**[▶ 01:32](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=92s)**

> So I'm going to start with attention. And I'm going to set the stage. It's clear now that people want longer context length. You want to pack a lot of things into the context, so that your model has more knowledge. Maybe it's an agent and operates on lots of things. If you look at different models over time on the x-axis over here, and the context window size, this is in log scale, there's really a clear rush by a lot of the top LLM vendors that provide larger and larger context sizes to support these kinds of more complex workloads. Now, how do we control these costs? Not yet. The right plot also shows the ratio between how much compute cost is spent in the feed forward part of the network versus the attention part of the network as you increase the sequence length.

先讲注意力。大家都想往上下文里塞更多知识，尤其是要处理大量信息的智能体。左图的上下文尺度是对数刻度，可以看到各家都在竞相扩大窗口。右图比较了序列变长时前馈和注意力的计算成本。

**[▶ 02:21](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=141s)**

> And you see that the feed forward, fairly large at the start, but grows linearly attention. It's an all to all connection between all the different positions, quadratic, so quickly outpaces feed forward as the sequence length grows. So it used to be that for big models, that smaller sequence lengths, feed forward was the dominant cost. As you go to these longer sequence lengths, attention increasingly becomes more and more of a problem. Now, what's the basic toolkit by which we can control these? We've already talked about these. Well, we talked about one of these, and we will talk about another one of these. We can basically take things like local attention and combine them in different kinds of hybrid ways to control the very high cost of global attention. If you're only doing global attention once every eight layers, and all the other ones are these very local attentions, you've very much controlled the cost.

短序列里前馈计算占比很大。全注意力要让各位置彼此交互，配对数量随长度平方增长，很快就会超过前馈部分。上讲提过，可以混合局部和全局层。例如每八层只有一层看全局，就能控制相当一部分成本。

**校注**　原字幕在描述增长趋势时有口误。固定宽度看总计算量，前馈部分随长度线性增长，全注意力的两两交互随长度平方增长。


## 02　FlashAttention 为什么快，能省掉平方项吗

[▶ 03:18–04:48](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=198s)　·　[课件第 3 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=3)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/2)

**[▶ 03:18](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=198s)**

> The other thing you can do is systems engineering. I think a very underappreciated fact is, constant factors really, really matter. Part of the theme of this course is, you need to pay attention to the details. And it's very easy for people trained in a more classical theory-oriented computer science tradition to be like, yes, it's the big O that matters, linear or quadratic. But I think one of the biggest things that has happened to context and attention cost is flash attention. Flash attention, we'll talk about this in a lot more detail once we get to the systems lecture and as you do, the systems assignments. But flash attention is really just a very clever way of rearranging the attention operation into a much more systems-friendly way, to minimize memory transfer overhead.

另一条路是系统工程。学理论计算机科学的人习惯先分线性和平方，但常数因子真的重要。FlashAttention 就是典型，重新组织注意力的执行顺序，减少数据搬运。系统课和后续作业会仔细讲。

**[▶ 04:07](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=247s)**

> And by doing so, you can get truly, truly dramatic improvements in the performance of your attention. So base PyTorch is this blue. You can just look at some of the shorter sequence lengths. You're doing 30 to 40 teraflops per second. And then you do flash attention, which is really a constant factor systems improvement. And you're getting these big, big improvements, factors of 2 improvements. And at some sizes, you can't even fit this in memory anymore. But with flash attention, where you're not materializing these big attention matrices anymore, you can continue to run these, albeit somewhat slowly. This doesn't fix any of the quadratic cost issues, but constant factors are very, very powerful.

看图里的普通 PyTorch 实现，吞吐只有每秒三四十万亿次浮点运算左右。系统优化可以让性能成倍提升。长序列下原来的实现甚至会放不进显存，FlashAttention 还能继续跑。平方项仍在，改变常数已经非常有用。


## 03　交换乘法顺序，为什么能从平方降到线性

[▶ 04:48–08:04](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=288s)　·　[课件第 4 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=4)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/3)

**[▶ 04:48](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=288s)**

> Now, that said, if we're going to 5, 10 million tokens, these tricks might not be enough. We want much more radical, much larger gains in our ability to handle long context. So this leads us to the question, is there ways for us to have linear time or linear dependence on the length of the sequence? And what would those kinds of things look like? There you go. It turns out that a lot of people have tried a lot of different things over the years. And I think there are a few false starts. But in the recent years, I would say, the last two-ish years, there's been an emergence of a set of recipes that are fairly effective in linear time attention, that are now battle-tested at scale.

但如果要把上下文扩到五百万、一千万个 token，仅靠这些办法可能还不够。能不能让成本随长度线性增长？这条路尝试了很多年，中间也走过弯路，最近两年终于出现了一些在大规模模型上验证过的做法。

**[▶ 05:36](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=336s)**

> And that's why this is finally the first year when I'm talking about linear time attention, because it's clear now that these things really work at scale, and in production, and so on. To really explain all of these different methods that work well, I think you need to really only understand one core idea to start with, and then we're going to elaborate and build upon that idea. And that idea to start with is the associativity of multiplication. So let's think about how attention works. We can write it in this compact notation, where we say, the attention operation is going to be of Q, Ks, and Vs, with these matrix dimensions up here. And I'm going to take my Qs and the Ks, and I'm going to have an all to all interaction.

所以今年我第一次在这门课里正式讲线性时间注意力。要理解接下来这些变体，先抓住一个想法，就是矩阵乘法的结合律。把注意力写成 Q、K、V 三个矩阵的运算，从 Q 与 K 开始。

**[▶ 06:18](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=378s)**

> All the n positions are going to interact with each other by matrix multiplication. And then I'll normalize them through a softmax, this row over here. And then I will multiply it with my values V to get the attention outputs. This is a classic self-attention or whatever other attention operation. Now, for the moment, let's forget that attention has a softmax. And then I'm just going to drop the row. Forget it for the moment. Now, if we didn't have a row, maybe we can actually change the complexity of this operation. So if you look at attention, it's n squared dk, because we're taking this QK transpose multiplication. But if Rho was the identity, I can just move the parentheses around a little bit.

所有 n 个位置相互打分，通过 softmax 归一化，再乘 V。这是常见的自注意力。现在暂且拿掉图里的归一化函数 ρ。剩下的只有矩阵乘法，我们就有机会重新安排括号。

**[▶ 07:02](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=422s)**

> And I can say, all right, instead of QK transpose V, really, what I'm going to have is QK transpose V. And if we do this reordering, well, we've changed which part is quadratic. Instead of having the n squareds, which were pretty terrible, because these n's are very big. They're millions. It's the context length. Instead, I can have dependence on ndvdk. So now, we're multiplying essentially, the key and the value dimensions. These could be big, in principle. I can have a big model. But these are usually on the order of thousands, tens of thousands. No one has a million coordinates in their hidden dimensions.

原本先算 QKᵀ，现在先算 KᵀV。原来有 n² 项，n 可能是几百万。换序之后出现的是 n 乘键维度再乘值维度，模型的特征维度相对上下文长度通常小得多。

**[▶ 07:43](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=463s)**

> And so this is a much more favorable term to be dependent on compared to this n squared term when we were doing this original attention operation. So this is the first thing that you should know, which is like, associativity of multiplication allows us to change the dependence on the sequence length.

在长上下文里，这个表达式要有利得多。这是第一件该记住的事，矩阵乘法的结合律能改变计算量对序列长度的依赖。


## 04　怎么把历史压进一个能递推的矩阵

[▶ 08:04–09:54](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=484s)　·　[课件第 5 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=5)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/4)

**[▶ 08:04](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=484s)**

> Now, the other thing that we can do now is, if we consider this reordering, this QK transpose V, something that's even nicer about this, and I think this has led to really, a lot of the research that I'm going to mention in the next couple of slides, is that this matrix multiply on the right, in the self-attention case, looks just like an RNN. Instead of writing it in this dense form up here, I can write it incrementally. As I sweep left to right on my context, I can multiply my Ks and Vs, and I can update this thing S, which is a state, and I can add it to my previous state. This is incrementally multiplying and accumulating my KVs.

更妙的是，换序得到的右边那个乘积，在自注意力中很像一个循环神经网络。我们可以逐步计算，每次拿到当前的键和值，把它们的外积加进已有的矩阵里。

**[▶ 08:47](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=527s)**

> And I can multiply it with my Q to get my output. And this dense operation up here and this RNN form are equivalent. And so what have we done? Well, we've started from linear attention on the top left. And then we've somehow gotten something that looks very much like an RNN. And what's nice about RNNs? Well, RNNs are quite nice, because at inference time, I have this S, which is my state, it's fixed in size. And I'm just carrying that forward and forward. So RNNs are very nice for inference reasons. They are not nice for training reasons. But nice thing about linear attention is, you can use them in either way. You can have it in this dense form, which will be great for training.

用 Q 去乘这个状态就得到输出。这样写和左上角的线性注意力等价。RNN 推理时只需带着状态向前走，训练时的顺序依赖却很麻烦。这里的好处是同一个运算有两种写法。

**[▶ 09:28](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=568s)**

> Its parallel. Or you can have it in this serial form, like an RNN, which is great for inference. So you can get the best of both worlds. Now, at least in terms of dependence of all these objects, this is great. This is lovely. Unfortunately, this is linear, which is not very good. This is really the starting point of our discussion. Any questions so far? This is really the basics.

可以在训练时选便于并行的形式，推理时像 RNN 一样运行。单从计算依赖看这很漂亮。问题在于这个模型太简单了，严格线性有局限。它只是我们讨论的起点。


## 05　MiniMax 为什么保留一部分全注意力

[▶ 09:54–11:11](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=594s)　·　[课件第 6 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=6)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/5)

**[▶ 09:54](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=594s)**

> One cool thing is, there have been people that have basically used this linear attention as part of their attention mechanism. So Minimax M1, which is a fairly large scale, fairly high-performance Chinese open model, uses a 7 to 1 hybrid, so seven linear attention layers plus one full softmax attention. Performance, generally strong. You can compare it to a number of strong models like OpenAI's O3 or DeepSeek-R1, fairly competitive. And then since it's linear attention, most of the dependence on context length is linear.

已经有团队把这样的线性注意力用进了模型。比如 MiniMax M1，七层线性注意力配一层完整的 softmax 注意力。它和不少强模型对比，表现不错；长上下文时也能看到线性层带来的收益。

**[▶ 10:36](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=636s)**

> It's not fully linear, because you've got these softmaxes, but the dependence is much, much milder. So this is one example, where people have shown that even this basic linear attention, which is very, very simple to understand, can be used fairly effectively at scale, as long as you've got some full quadratic connections involved. No one has, thus far, really proven out fully linear time attention mechanisms at scale. Everything that I'm going to talk about in the next couple of slides is a hybrid.

只要还保留 softmax 全注意力层，整体就不完全是线性的。这说明哪怕很简单的线性层，搭配少量全连接层也能在大规模上工作。就课上讨论的案例而言，接下来几页全都是混合模型。


## 06　Mamba-2 的遗忘门控制什么

[▶ 11:11–14:56](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=671s)　·　[课件第 7–8 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=7)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/6)

**[▶ 11:11](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=671s)**

> So now, we've done linear attention. But you might say, linear attention is too naive and simple for me. This is not what I want. I want some more serious complex neural network stuff to be happening. Well, what you can now do is-- oh, sorry, I went a little too far, look at the RNN form of linear attention. So I've put the linear attention equation right here, just so you don't have to keep going back and forth. And we can add a small elaboration to linear attention in order to get more expressive updates. And this is how you end up getting Mamba-2. Some of you may have heard of Mamba, Mamba-2, Mamba-3 now, I think.

如果觉得普通线性注意力太朴素，可以回到它的 RNN 写法，改一下状态更新，让模型更有表达能力。由此就能理解 Mamba-2。你们可能也听过 Mamba 系列的其他版本。

**[▶ 11:53](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=713s)**

> These are a family of state space models by Albert Gu, and Tri Dao, and friends. And they're derived, originally, from this state space theory and view. But actually, if you look at the mechanics of what is being done, you can actually see it as a very simple elaboration of the linear attention mechanism. And so the idea is the following. So we start with linear attention. And you might say, really, the main problem with linear attention is that I'm always passing my state forward. We know, from the olden days of LSTMs, that it's important to when to pass information forward and when to just not pass information forward, to forget things and send them to 0.

这一家来自状态空间理论。只看具体计算，可以把它看作在线性注意力基础上的扩展。原来我们总是累加。早年的 LSTM 告诉我们，能决定什么时候把信息传下去、什么时候忘掉，是很有价值的。

**[▶ 12:34](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=754s)**

> So what I'm going to do is, I'm going to be inspired by that. And I'm going to add a gate, gamma of t. Gamma of t is not stateful. Gamma of t only depends on my current inputs x of t. And gamma of t is going to modulate how much of my state I'm going to carry forward into the future. Now, if you think about this, the state-dependent terms are all these Ss. This gamma is not state-dependent at all, so this means that this is very simple to compute. And there's still this duality. You can compute this Mamba-2 term, either as a big dense matrix multiply or at inference time, use it in this recurrent form to get nice inference improvements.

所以加一个 γₜ，控制旧状态有多少可以传下去。这里 γₜ 由当前输入决定，无须等循环状态出来才知道。这样的结构还保留两种计算形式，可以用较大的矩阵运算训练，也能在推理时递推。

**[▶ 13:17](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=797s)**

> So that's the core conceit or view of this idea that you can either use it in parallel or sequence, just like linear attention. And people have now used this at scale. So Nemotron-3, I mentioned briefly last lecture, uses this idea of combining Mamba-2 as their lightweight layer. And of course, you've got your big softmax attention every now and then. And they alternate this in various ways to manage their inference cost, expressiveness trade-off. Nemotron-3 achieves pretty good performance compared to Qwen3 thinking as compared to GPT OSS.

这就是从线性注意力理解 Mamba-2 的思路。上一讲提到的 Nemotron-3 用 Mamba-2 作为较轻的层，隔几层插入一次全注意力，在推理成本和表达能力之间找平衡。图上还和 Qwen、GPT-OSS 等做了对比。

**[▶ 13:58](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=838s)**

> And because of all these Mamba-2 layers, has pretty good throughput at fairly large context length. So you can see that it works. At least, these are small frontier models, not really big frontier models, but small frontier models that are open source. Cool. So now, we've built on this gating idea, which is cool. You might say, though, can we just keep pushing this idea further, and taking this recurrence, and making it increasingly more complex? And the rule of thumb, in some sense, for what you can do with your operations here is, as long as you're getting the various terms in your RNN, so to speak, with only input-dependent terms, so no state dependence, then you will still have this fairly nice duality between parallel operations, which you can use for training, and serial operations, which you are going to use for inference.

它在上下文很长时仍保持了不错的吞吐。能否再复杂一些？一条经验是，让递推里的系数只依赖输入，避开对前一状态的额外非线性依赖，往往就能同时保留并行训练和顺序推理的形式。


## 07　Gated DeltaNet 怎样只改某一方向的记忆

[▶ 14:56–18:21](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=896s)　·　[课件第 9 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=9)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/7)

**[▶ 14:56](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=896s)**

> So gated delta net is probably among the most widely used, I would say, state space model now. I think it's been tested in quite a few papers. And there's a very nice large scale scale up in 3.5 for these models. So let me talk you through what gated delta net is in comparison to Mamba-2. So Mamba-2 is, as I have at the top here, we take the linear recurrence, this state update. And what I'm going to do is I'm going to gate it with my gamma. Oh, I forgot to explain this vt. Sorry. I apologize for that. I added this for completeness.

下面看 Gated DeltaNet。研究中已经有不少测试，Qwen3.5 也做了大规模应用。为了和 Mamba-2 对比，我把刚才的递推式放在上面。还有个 vₜ 项，刚才忘了说。

**[▶ 15:38](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=938s)**

> Mamba-2 also has a modification, where they add what is basically a residual layer to the yt update. It's not really core to the state update or their arguments for why this is a good idea, but I put it in for completeness, just to make sure I'm actually giving the true Mamba-2 updates rather than a more abridged version that only gets the core ideas across. But you can ignore the vt for now. This is really just like an architectural improvement that's not core to the state updates. Gated delta net takes this idea in some sense and adds a second gate, beta t. So what does beta t do? Beta t, I think of as a no input operation gate.

Mamba-2 在输出端还让当前值通过一条直接路径。把它写出来是为了把公式交代完整，状态更新的主要逻辑不受它影响。Gated DeltaNet 在前面的思路上再加了第二个门 βₜ。它做什么？

**[▶ 16:19](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=979s)**

> If beta t is 0, that basically means, don't take any of my current information, don't add it into my state. And I think, most or all of you are probably familiar with LSTMs. This is very reminiscent of the ideas in LSTM. You've got gates that control whether to forget and whether to put in information from the current time step. So it operates in a very similar set of principles, although, of course, derived, I think, originally in a very different way. Now, the other thing that's interesting about gated delta net, and this comes from the delta net rather than the gated delta net, is this update direction. So instead of just gating things, you could have made this 1 minus beta t, for example.

βₜ 为零表示这次不往状态写新内容。熟悉 LSTM 的同学会想到遗忘门和输入门。还有一个更有意思的变化来自 DeltaNet 本身，就是更新方向。这里原本也可以只用一个标量控制旧状态。

**[▶ 17:01](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1021s)**

> What they do is, if you're going to do an update, where you're putting in this beta, what you're going to do is, you're going to try to project out, in some sense, my current key direction. So the intuition here is, I'm going to be writing in information from my current key, k of t. And when doing that, not only do I want to put in new information, I also want to erase any previous keys that have gone into it. That's one way that you can think about updates-- not just put stuff in, I want to clear out the current key that has gone in. And that's why there's this blue term, this identity minus beta tktkt transpose, which is essentially acting as a projector that is projecting out things in the kt dimension. That's not exactly right, because you're not doing things like unit normalization, but you get roughly the intuition here.

作者选择有方向地移除信息。写入新键值时，希望先清掉旧状态在当前键方向上记录的内容。图中蓝色的单位阵减去一项，就起到类似投影的作用。一般的门值下它只是部分擦除，不能严格当成完整的正交投影。

**[▶ 17:46](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1066s)**

> The other thing I'll mention before-- oops, sorry, I have this blue box here, I'll move on with beta delta net, is that this has been reinvented, in some ways, in various settings. This update, this projector appears if you try to solve certain kinds of meta learning least squares problems. It's been reinvented in other forms in fast weight programming or test time training, where essentially, through very different design principles, researchers from those areas have basically ended up with the exact same kinds of solutions.

再补充一个联系。解某些元学习的最小二乘问题，也会出现这类更新。快速权重编程、测试时训练等方向从很不一样的原理出发，最后得到了相近的式子。


## 08　混合模型为何要单独测长文检索

[▶ 18:21–20:41](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1101s)　·　[课件第 10–11 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=10)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/8)

**[▶ 18:21](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1101s)**

> And the thing that I'll say here is, the Qwen 3.5 and the Qwen Next models that were predecessors to that, some of the best open source models available today. And they use exactly this architecture. They use a 3 to 1 gated delta net attention hybrid. Very reasonable performance, strong inference characteristics that you can see on the right there. Qwen Next has much higher decoding throughput relative to Qwen 3 as the context length goes up and up and up. The middle panel is a comparison of performance versus various closed source models and previous generation models. This hybrid architecture doesn't seem to hurt performance very much at all. The last thing that I will say is, there hasn't been that many great controlled studies of how hybrid architectures perform.

Qwen3.5 和之前的 Qwen Next 采用三比一的 Gated DeltaNet 与注意力混合方案。看右图，随着上下文增长，Qwen Next 相比 Qwen3 的解码吞吐有优势。中间图是效果对比。严格控制其他变量的研究仍然有限。

**[▶ 19:13](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1153s)**

> There's maybe one by ByteDance Seed and UC Santa Cruz folks, where they compared things like Mamba-2, and gated delta net, and other architectures as a function of how many hybrid layers you have. Some of the results, I would say, are messy, but the things that I would point at is, this dashed line over here on this right panel, this guy is full attention performance. And as you go from left to right, this is increasing the number of non-full attention layers. So the RNN layers, let's call them, you increase them as you go to the right, and you see performance degradation. But maybe the thing to see here is that for some of the best architectures that you have-- the yellow, the orange, the blue, these are like the gated delta nets and various other variants.

有项工作比较不同混合比例下的多种架构。图中曲线不太整齐，读的时候要看右图的虚线和横轴。从左到右，递推层比例不断增加。即使是 Gated DeltaNet 等表现较好的变体，也要看不同任务。

**[▶ 19:57](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1197s)**

> You see that at the low ratios, there's basically no hit. And then once you pass a certain point, you start to see more significant degradation in long context performance, in this case. Basically, at the end, as you go to full RNN, you have very noticeable performance degradation in all these architectures. The same is true at various different other kinds of evaluations. Some of these, I think, have been optimized by the architectures themselves. Single key retrieval is a task that, I think, all of these long context architectures explicitly optimize for. But if you look at QA performance, we see a same story that as we increase the amount of hybrid ratio, we see decreases in performance, fairly steadily and fairly clearly, ending up at this pure point.

较低比例下可能几乎没有损失。进一步增加，长文性能开始下降，纯循环模型尤其明显。只检索一个键的测试可能已被专门优化过；再看问答任务，随着递推层增多，下降趋势就比较清楚了。


## 09　并行训练和递推解码的结果能一样吗

[▶ 20:41–22:54](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1241s)　·　[课件第 5–11 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=5)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/9)

**[▶ 20:41](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1241s)**

> Any questions for the linear time attention stuff? I have one last efficient attention thing to talk about, but yes. [INAUDIBLE] look like the parallel form of attention versus the linear form. [INAUDIBLE] Shouldn't they be mathematically equivalent? Yes. Why do you see degradation in performance if you [INAUDIBLE]? Sorry. By recurrent, I meant RNN in general, any recurrent formulation. So gated delta net would be a recurrence. That is not equivalent to this top one. This is full softmax attention with the row. The first step is lossy, where we drop the row, and then we become linear.

有同学追问，并行形式和线性形式真的等价吗？要从第一步说起。拿掉 ρ，也就是原来的 softmax，这一步已经改变了模型，不能说和最上面的标准注意力等价。

**[▶ 21:24](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1284s)**

> That's the very, very first step of any of these. So this part is going to be lossy. And then after that, this linear form to this recurrent form, this equivalence, that is exact. Good. Yes. [INAUDIBLE] Oh, yes. Yes. Yes. Yeah, this term, right? Yeah. So in the linear attention form, what we're really doing is, we're taking these kv's, and we're accumulating them with queues. In the dual form, that's how this operates. But you might actually want in your outputs to also have some value from your current time step.

但做了这一步之后，线性注意力与后面的递推写法就是等价的。又有人问公式里的这一项。我们把键和值累积到状态里，再用查询读取；有时还希望输出直接利用当前时刻的值。

**[▶ 22:05](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1325s)**

> You might think that, oh, the value for my current time step for my token is actually useful for various things downstream. And so this acts a little bit like a residual connection, where the value of my current inputs directly pass through to the outputs of my attention. And D is another modulated gate, where you can control the amount of pass through that happens. Good. OK. So that's linear time attention. There's a lot of really interesting stuff. It's also interesting that a lot of the methods that have gotten tested out really have this nice, simple, linear attention style, recurrent form. There's a few exceptions, but for the most part, a lot of this has converged to almost very LSTM-like objects in the end. What do I want to say? OK.

当前 token 的值本身就可能对后面有用，可以用 D 那条路径直接把它传到输出。线性注意力先讲到这里。有意思的是，许多从不同思路出发的改动，最后都很像带门的 LSTM。


## 10　DSA 怎么从很多历史 token 里选出少量候选

[▶ 22:54–27:24](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1374s)　·　[课件第 12–13 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=12)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/10)

**[▶ 22:54](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1374s)**

> So there's another alternative. What I talked about was linear attention, which has this very nice complexity theoretic flavor to it. I want to talk about another attention optimization, which I did not talk about, but falls into this family of efficient attention things that are important. So DeepSeek in DeepSeek 3.2, I think, had DSA, not Do Sparse Attention, that's DeepSeek Attention, where what they do is, instead of computing attention-- that was not intentional part, instead of computing attention over all the tokens, what you're going to do is you're going to first have a lightweight indexer that's going to subset a bunch of tokens.

接下来换一种高效注意力。刚才的方法从复杂度入手，这里看 DeepSeek-V3.2 的 DSA。它会先安排一个很轻的索引器，避免在所有位置上都做完整的注意力运算。

**[▶ 23:38](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1418s)**

> So you're going to look at your very long context. And the indexer is going to pick out some subset of these, much smaller than the full sequence. And then you're going to do full attention on that smaller subset. So the mechanics of this are pretty simple, at least in the forward pass, where what you do is you have your normal Qs and Ks, but then you pass this through this indexer. And what the indexer does is, it takes the qk inner products, it takes a ReLU. And then it's going to have these weights that are derived from the preceding tokens. And then this is going to give you the activations for each of the positions.

在很长的上下文中，先挑出小得多的子集。向前计算时，索引器利用查询和键的内积，经过 ReLU 和若干输入相关的权重，为历史位置给出重要性分数。

**[▶ 24:18](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1458s)**

> And then you're going to take this through a top k, where some number of these top positions get included into my attention computation. And I'm going to do my usual attention computation that emits a key value. The nice thing about this is it's very, very sparse. And if this indexer is lightweight, now, this bottom term, where you're doing full attention, can be done on a very small subset. Another thing that both DSA and I think, GLM show is that, you don't actually have to train the model with this, because training with this indexer thing is maybe pretty annoying and very complex. What you do is you just train a normal transformer.

根据分数挑前 k 个位置，让这些位置提供实际注意力使用的键和值。如果索引足够便宜，贵的运算就只需要覆盖很小一部分。训练时也可以先训练普通 Transformer，省掉早期的索引开销。

**[▶ 24:59](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1499s)**

> And when you do your long context extension, you actually then drop in this lightning indexer, and then you train the model to handle this indexer in a extension stage that's separate from pretraining. So actually, the computational cost of doing this is itself, pretty light. And I want to highlight in DeepSeek's v3.2, where they proposed DSA, this model is quite good. The v3.2 matches all the other frontier models at the time, like Claude 4.5 Sonnet or Gemini 3. And they also have this very nice plot, where they're showing, well, our prefill, which is the attending to the input, and also decoding, where you're actually generating, both of these are very favorable scaling compared to the previous generation of DeepSeek models that did not use sparse attention.

到扩展长上下文时，再加入索引器，让模型学会配合它。DeepSeek-V3.2 的结果展示了任务效果，以及输入预填充和逐步解码两段的成本。相比没有稀疏注意力的版本，长上下文下的变化很有吸引力。

**[▶ 25:47](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1547s)**

> And that makes sense. If you're only paying attention to a very small subset, you're going to dramatically be reducing your costs of doing attention. And I think another nice orthogonal validation of this is GLM5, which came out last year. I think GLM5 is one of the best open models that are available, like period. And they also adopted this DSA approach. And they have actually, fairly nice ablations in their paper here, if you're curious, where they end up comparing with, oh, what happens if we do DSA with some warm up or just do DSA or don't do DSA at all? The main thing that they're showing is, if they do full DSA training, you don't lose very much in performance relative to full attention, even at long context retrieval tasks that are fairly difficult to do with RNN style architectures.

这很合理，因为代价高的计算被大幅压缩。GLM-5 也采用了 DSA，提供了另一组验证。感兴趣的话可以看它的消融，比较不同训练方案，以及完整训练 DSA 与全注意力在长文检索上的表现。

**[▶ 26:42](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1602s)**

> So this is a totally alternative view of how to reduce attention costs. Notice, I'll go back one slide, this is not linear time. The indexer still has to operate on full all to all attention, because you got these qk inner products that are not going to be linear in cost. But you can make this indexer much, much cheaper, for example, by making this lower dimensional or making this w very small. All of this can be made much cheaper in its cost. So that's a totally alternative view, works very well. I won't talk much about this. But it turns out that this idea of top k selection is going to be core to the next part of this lecture.

注意，这条路仍有全位置比较。索引器的 Q、K 内积不会自动变成线性开销，但可以压低维度，让它便宜得多。这里按分数选前 k 名的操作，也会成为下半讲的核心。

**校注**　DSA 全称为 DeepSeek Sparse Attention，详见 [DeepSeek-V3.2 报告](https://arxiv.org/abs/2512.02556)。


## 11　索引也要看全部位置，筛选还划算吗

[▶ 27:24–34:23](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1644s)　·　[课件第 12–13 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=12)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/11)

**[▶ 27:24](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1644s)**

> I'll stop here for any efficient attention questions before I move on to MoEs. Yes. So the indexer, the time complexity for that, is it n squared? [INAUDIBLE] [INAUDIBLE] Yeah. I mean, in order to know what to select, it does have to look at everything. And there's no clever state transition stuff that happens here. It is really brute force inner products. So if you're going through all of it, then the step afterwards is also quadratic as well. How are we getting time like [INAUDIBLE]? I mean, it's like a system z trick, almost. You're going to do the indexer much more lightweight.

有同学问，索引器的时间复杂度还是 n² 吗？是的，为了知道挑哪些，它要先看过所有候选。这里没有巧妙的状态递推，主要就是算内积。省下的时间来自把索引步骤做得很轻。

**[▶ 28:04](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1684s)**

> And there are many ways to do that. You can do that in much lower precision, which they talk about. You can do it in ways that are lower dimensional by projecting the q's and k's further, just for the indexing. So there are lots of tricks that you can do here, that you can imagine, but the indexer is going to be much more lightweight. So the constant factors are very good. And then for the second one, even though it's quadratic, it's quadratic on a shorter context length, because it's top k, we can control k. So now, this is expensive but small. So this is another one of these things of, sometimes, don't get too stuck up on the quadratic versus not. Sometimes, the constant factors are really, really important. There's another question? Yeah. [INAUDIBLE] That's right.

比如索引用低精度，或把 Q 和 K 进一步投影到较低维。第一次要看得广但便宜，后面做昂贵运算时范围已经很小。所以别只盯着线性和平方，常数很重要。

**[▶ 28:44](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1724s)**

> That's right. That's right. Or it's part of a continued pretraining style thing, because all the models, you don't train long contexts from scratch for compute and various other reasons, you train a short-ish context model first, and then you've got these long context extension stages. And so the nice idea here is that, we're going to do the second phase anyway. Why don't we bolt the long context cost savings on at the same stage? And it's surprising that it works. Honestly, they can bolt on this frankly scary-looking TopK non-differentiable object. But as you'll see in the next part, maybe you shouldn't be so scared of TopK selection. [INAUDIBLE] So this is also part of the post with other post-training steps?

还有人问在训练的哪个阶段加入它。通常先做预训练，再做长上下文扩展。既然本来就有这个阶段，能否一起把索引功能加进去？实际还真能把看起来很麻烦的 Top-k 选择加进来。

**[▶ 29:28](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1768s)**

> Yeah. The usual recipe that I am familiar with, when a lot of the open source models, is it usually goes like short context pre-training, long context extension, then post-training. Yes. Is the k here, similar in length [INAUDIBLE]? Yeah, that's right. You would pick values that are much closer to short context performance. And you would bound it. So regardless of the input size, they would be bounded. Any questions? OK. Does the removal of softmax for [INAUDIBLE] causing training instability? Training stability issues. That's a good question. I don't think so. I'm not aware of documented linear softmax causing lots of attention.

关于扩展和后训练的先后，各家流程要分别看。有人问 k 取多大，一般会把它限制在更接近短上下文的数量级，输入再长也设上限。还有人担心，拿掉 softmax 会不会使训练不稳定？

**[▶ 30:12](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1812s)**

> If anything, softmaxes are usually more of the problems for various reasons. So I think this will actually improve the stability properties of the architecture. Can you predict the next [INAUDIBLE] attention. Consider the [INAUDIBLE] attention mechanism requests, because the low computing cost and the low latency. Given that you predict, I mean, in high level, what kind of features that will be [INAUDIBLE] the [INAUDIBLE]. Yeah. I don't know if I have good predictions for what the future attention architecture looks like.

我没见过这方面明确的负面证据。相反，softmax 本身常带来数值问题，去掉它可能反而有利。有同学问下一代低成本、低延迟注意力会是什么样。有几个词没听清，我也没把握作准确预测。

**[▶ 30:56](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1856s)**

> I mean, my somewhat cop out answer to this is, I think a lot of this will look like we throw all of these tricks in. In the same way as the architectures have gotten very complex by taking all of these successful recipes and throwing them in, I think also that there's an even broader layer or a higher level layer of basically using post-training to have the model manage its own context. Compaction, retrieval, all of these things are basically an added layer on top. I think a lot of the work that I imagine will be integration of these different layers, because we've seen that, at least the linear time attention stuff has converged a lot into LSTM-like or linear attention-like architectures.

一个不那么冒险的回答是，可能把已经奏效的多种办法组合起来。再往上一层，模型也可以管理自己的上下文。今后可能要把这些层次结合起来。底层许多方法已经逐渐接近带门的循环结构。

**[▶ 31:36](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1896s)**

> And I don't really see that changing too much in the near future. Cool. Oh, yes. One last question. Can you speak about lower precision attention? Is FP4 attention possible? I think the indexer is partially motivated by things like this. FP4 attention, definitely possible. I think the drawback is that the loss of precision for things like softmaxes, where small, underflow, overflow, these kinds of things can really start to matter, can, sometimes, be pretty problematic. And so I think this motivation of saying like, OK, let's do selection with low precision and then do a full precision computation afterwards, because then the value vectors can be more finely added together and weighted together.

我暂时没看到这个趋势会突然改变。还有人问能不能做 FP4 注意力。原则上可以，但 softmax 对上下溢很敏感。用低精度做筛选，再用较高精度细致地给值向量加权，是有道理的。

**[▶ 32:21](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1941s)**

> It's an approach that makes sense. I don't know if there's really good ways of doing full attention in FP4 or even lower precision of some kind. Yeah. OK. OK, one last question then, then I'll move on. So compared to transformers, compared to state space models, what's the downside of training more complicated state space models? Yeah. So that's a good question. There have to be some downside or otherwise everybody-- Well, the downside, I think, is expressive power. The all to all connection in softmax attention is incredibly powerful.

全部注意力都用 FP4 甚至更低精度，有没有特别好的办法，我还说不准。最后一个问题，复杂状态空间模型有什么缺点？我觉得主要是表达能力。softmax 注意力能够直接把任意可见位置联系起来，这非常强。

**[▶ 33:01](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=1981s)**

> It's also very easy to train. It used to be, I think, compared to say, an LSTM. Attention had the very strong advantage of hardware efficiency. You could train in parallel. I think the reason why the state space models have caught on, despite their similarity to LSTMs and similar drawbacks in terms of representational power, is that now, there's this kind of well-understood duality because of the linear attention thing that I talked about, where you can go from this RNN form to the more dense matrix multiply form. And the matrix multiply form allows for computational efficiency. So that trade-off has now been checked off. But you've still got the trade-off of, if you have a finite state and you have to carry everything through, you're going to be losing some information relative to just carrying everything.

注意力还有易于并行训练的优点。现在状态空间模型也能把递推写成矩阵乘法，缓解了早期循环网络的训练难题。剩下的问题是，把历史压进有限大小的状态时，和直接保留历史相比会丢掉一些信息。

**[▶ 33:47](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2027s)**

> [INAUDIBLE] is going to be a problem in state space. So [INAUDIBLE] the context itself, [INAUDIBLE]. Well, in the state space, you have to basically think about the context length relative to the size of your state. I mean, if you have a state the size of your context, then you're good to go, but then you're paying these very large costs. So really, the point is, the free lunches, if you want a really tiny state, it's really hard to compress all the information in a big context. It might be possible one day to not have any trade-offs, but I think, thus far, that's where the trade-offs are showing up. Cool. OK.

这取决于状态相对上下文有多大。状态和上下文一样大当然能保留很多，但又付出了很高的成本。想用极小的状态压下长文里的全部信息，目前仍然很难。好，接下来换个主题。


## 12　MoE 为什么能有很多参数，却只用一部分

[▶ 34:23–36:54](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2063s)　·　[课件第 14–15 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=14)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/12)

**[▶ 34:23](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2063s)**

> So now, I'm going to talk about mixture of experts. And I think mixture of experts are important to talk about. Conceptually, they don't really change the game. One way of thinking about mixture of experts is, they are just a more efficient MLP. You take your MLP. And somehow, someone gives you just a more efficient MLP. That is what mixture of experts is. But I think you need to understand what mixture of experts is, I think, for two reasons-- one is this slide of everyone's doing MoEs these days, everyone's shipping MoEs these days. You should understand what it is if you're going to want to be people who deeply understand language models and how they work. So that's one reason. The other reason is that MoEs actually has some really interesting mechanical components to them.

现在讲混合专家。概念上你可以把它看成一种更高效的 MLP。花时间学它有两个理由。第一，现在很多团队都在发布 MoE，你们需要深入理解这些模型。第二，它里面有一些很有意思的计算机制。

**[▶ 35:09](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2109s)**

> If you look at how MoEs are built and what primitives they use, you will quickly see MoE like primitives in many places. And you'll realize, wow, I can do more interesting things with neural networks. So there's a broader reason why I think MoEs are interesting and cool, and you should learn about them. So what is an MoE? MoEs are very simple things in some ways, they're just replacements of your MLP. So on the left is your usual MLP for a transformer. You've got your attention. You've got some normalization. And then you've got a feed forward right after that. This is where a lot of the dense, big information processing happens. Now, what I can do instead is, let's say, I take my big FFN.

一旦理解 MoE，你会在许多网络里认出相似的操作。普通 Transformer 中，注意力之后通常是一个前馈层，很多逐位置的信息处理发生在这里。MoE 常用来替换这部分。

**[▶ 35:51](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2151s)**

> And I'm going to cut them up into smaller FFNs. So I now have four feed forward networks. And actually, let's say, I don't cut them up into smaller pieces. Let's say, they're the same size as my original FFN. And somehow, by some magic, I have a system that tells me which FFN to pick for every input. Now, what I've done is, I have 4x the parameters, or at least for my FFN, I have four FFNs worth of parameters. But on any forward or backward pass, I'm only going to pay one FFN worth of cost. That's great. So in some sense, the original motivations for MoEs, if you read the original papers, have this very parameter-centric view.

假设把原来的 FFN 换成四个，每个和原来一样大。再假设有个办法能为每个输入挑出一个。这样这部分参数变为四倍，但一次前向或反向只执行其中一个。早期论文很看重这种扩大参数量的方式。

**[▶ 36:33](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2193s)**

> If you start something like, well, let's say, you just wanted more parameters, because you believe more parameters are good. OK. Good. If we want more parameters, and we don't want to pay the cost for more parameters, you need something on the right. So this is the mental model that you should have for MoEs. You want to increase parameters without affecting your flops.

如果你相信增加参数有价值，又不想让每次计算都随全部参数增长，就需要像右图那样的稀疏结构。先记住这个直觉，就知道为什么大家要研究 MoE。


## 13　相同算力下，增加专家可能带来什么

[▶ 36:54–39:51](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2214s)　·　[课件第 16–18 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=16)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/13)

**[▶ 36:54](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2214s)**

> Now, why are they so popular? Every model that you get on Hugging Face or whatever these days are MoEs past a certain size. Past a certain size, everything that you get seems to be an MoE. And the reason is because it seems to be the case that for whatever reason, if you keep the total compute the same, but you just increase the number of sparse parameters, somehow, the models are generally getting better. So this is evidence, maybe in favor of the view that more parameters are, in fact, generally good, even if only a subset of them are active at a time. And I'm going to refer to some of the original Google papers extensively throughout this lecture.

为什么这类模型受欢迎？看看近来的模型发布，超过一定规模，很多都是 MoE。固定计算量、增加可供选择的稀疏参数，模型往往能变得更好。即便一次只激活一部分参数，更多参数仍可能有价值。

**[▶ 37:36](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2256s)**

> This one's from Fedus, et al, in 2022, where they were doing, I think, the switch transformer for this one. And they're showing, oh, as you increase the number of experts, so this is active parameter stays the same, number of experts increases, your test loss for language modeling is just decreasing, decreasing, decreasing. That's lovely if all you care about is your forward pass flops. On the right, you see similar things as you train faster. As you increase your training compute on the x-axis, if you have more experts for the same amount of training compute, you just get better performance. So for both training and inference, MoEs just give you a free win. This is pretty wonderful. It's pretty great.

看 Fedus 等人的 Switch Transformer 实验。保持激活参数量相近，增加专家，测试损失持续下降。再沿横轴比较训练计算量，同样的预算下，更多专家有机会得到更好的结果。从训练和推理运算量看都很有吸引力。

**[▶ 38:18](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2298s)**

> And this is really something that's been seen many times. This is the same plot from before on the left from the Fedus paper. Last year. I think, AIQ folks put out this OlMoE paper, which was their open source mixture of experts analysis and training paper. And they see the same thing as well. If you look at training loss, or validation loss, or downstream benchmark performance, you see that in training time, these models are doing much better as MoEs compared to their dense counterparts. So something like two times faster or something like that, training a MoE relative to a dense model. So you can really see the benefits of sparsity here.

这种现象在不同研究里反复出现。再看 OLMoE，我很推荐读这篇训练和分析工作。对照稠密模型，无论看训练损失还是验证损失，稀疏模型都表现出了训练效率上的优势。

**[▶ 39:02](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2342s)**

> And I think the proof is in the pudding. But if you look at all the MoEs that got released, they are much stronger than dense models in terms of activated parameters, which is what matters if you care about inference flops, or really, even just in general, the cost to train and serve these systems, the all-in cost. So in DeepSeek v2 and the earlier DeepSeekMoEs came out, it was really a big shift from a lot of these dense models that everyone else was training. You saw that, wow, we have much fewer active parameters, just as good, if not better MoE performance compared to everyone else. This is some really good stuff happening with MoEs. Good. OK. So hopefully, I've convinced you that MoEs are an interesting thing that you should spend your time thinking about and studying. Oh, great.

真正有说服力的是模型的实际表现。按激活参数量比较，早期 DeepSeekMoE 和 DeepSeek-V2 用更少的活跃参数获得了接近甚至更好的效果。要关注训练和服务的整体开销，这也是为什么值得研究 MoE。


## 14　专家并行到底在传什么

[▶ 39:51–45:40](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2391s)　·　[课件第 19–23 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=19)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/14)

**[▶ 39:51](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2391s)**

> And then one last thing that I'll say for why this is important is, MoEs give you another axis of parallelization. We'll talk about parallelization in systems in three more lectures, I think. But parallelization is actually one of the really big important things in LLMs. LLMs are very big. They don't fit in single devices, either to train or inference. So you want many different ways of cutting up your model to efficiently serve or train them. Mixture of experts have this additional nice thing that you can do, where your experts within each FFN naturally come in different chunks. Each expert is a natural chunk. You can put them on different devices. And then you can route the activations to different devices.

还有一个重要原因，MoE 提供了新的并行维度。大模型经常没法放在一张卡上，我们需要多种拆分方式。专家天然就是独立的块，可以把它们放到不同设备，再把激活向量送过去。

**[▶ 40:31](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2431s)**

> We'll talk about expert parallel later, which is what this is. But this gives you an additional systems thing that you can optimize, which is very helpful if you want to optimize your serving. In the West, I think there's been several open source releases that are big, strong MoEs. On the big model side, there was Llama 4 and GPT OSS from OpenAI. Unfortunately, I guess, open source model releases in the West have stalled, for the most part. So there aren't quite as many being released now, but there's at least two good examples of this, both top tier models in their own right.

后面会具体讲专家并行。这给服务优化多提供了一个选择。近来的开放模型里，有 Llama 4 和 OpenAI 的 GPT-OSS 等大规模 MoE 案例。

**[▶ 41:12](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2472s)**

> But I think a lot of the action for both MoE research and training has happened in China. Qwen, and DeepSeek, and some others, like mini CPM, did some of the earliest work training and popularizing MoEs. They continue to do really great work on MoEs. If you look at some of the early Qwen MoE models, this was Qwen 1.5 MoE. They showed that their like small 2.7 billion parameter active model was doing better than many of the 7B models at the time. And I think some of this early proof of work from DeepSeek and Qwen really convinced everyone else in the open source community that this was the right way to go.

中国团队在研究和训练 MoE 方面也做了很多工作，比如 Qwen、DeepSeek、MiniCPM。早期 Qwen 1.5 MoE 只激活较少的参数，却超过了当时不少 7B 模型。这些结果让开放模型社区开始认真考虑这条路线。

**[▶ 41:54](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2514s)**

> Speaking of DeepSeek-- was there a question? Yes. I guess one question I had about the expert parallel, isn't there like a communication bottleneck that's built up because these experts are communicating with each other? Yes. So in some sense, you pay the communication cost of shipping an activation over. And I will not explain, but I will show you one trick of how you reduce that. But in general, you're trading certain things off. You're getting more aggregate flops. You're reducing your memory use. And in exchange, you're going to pay for comms. So it's highly dependent on your topology and all these other things, whether this is going to be a net win. Cool. Oh, yeah. So during training [INAUDIBLE].

有同学问，专家并行会不会卡在通信上？会，你需要把激活送过去。换来的是多台设备合起来的算力，代价是通信。后面会讲怎么降低它，实际是否划算要看具体环境。

**[▶ 42:37](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2557s)**

> OK. This is the important part. During training, they are also sparse. This is really the key thing that makes MoEs hard. I mean, I'm spoilering the key idea from a few slides down, but it would be very easy if we activated all the experts during training. Because then we get to see, oh, which expert is good for my input? So you get to learn how to route. The hard thing about MoE is that during training, you only have one or k experts active. So you don't what happened with the rest of them. You only know the ones that activated. Despite this, you must somehow learn to route. So it's got this RL bandit flavor to the problem, but we're not going to solve it with either RL or bandits. We're going to solve it with the power of heuristics and deep learning magic.

训练阶段也保持稀疏。困难就在这里，你只知道被选中的专家做得怎么样，看不到其余专家会给出什么结果，却还得学会怎么选。这听起来很像强化学习或多臂老虎机问题，实践中却经常靠一些简单技巧解决。

**[▶ 43:19](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2599s)**

> Yes. What is the granularity of switching between experts? So the granularity, as in the scale at which we route experts, is at token level. I don't know if-- OK, good. Good. That was the question. Yes, at the token level. So every token gets an expert. And the routers, just to get your mental model correct, the routers are super naive. They're a single matrix multiply between your input and your whatever. And so you're not going to do anything complicated. You don't know it's like a medical question or not. You're like, oh, this is a token that looks like it's in, I don't know, Japanese. Let's route it to expert 7. Yes. Yeah. So is there an upper limit to parallelizing these MoE models in training or inference?

专家切换的粒度有多细？通常按 token。路由器可能就是输入乘一张矩阵，操作非常简单。它未必知道这是个医学问题，也许只是某个 token 看起来像日文，于是送到专家 7。又有同学问并行规模有没有上限。

**[▶ 44:00](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2640s)**

> Yeah, in general, there's an upper limit to parallelization, because as you shard over more and more devices, the communication cost explodes. Well, if we get the assignment to design done correctly, you will have to deal with some of these in your assignment. We will ask you to figure out the networking topology and things like this that will make sharding make sense, or it's the reverse. Given a networking topology, you'll have to figure out how to shard models and things like this. Yeah. Good. DeepSeek, now known for DeepSeek R1 and so on. But I think the thing I really like about DeepSeek-- and originally, this lecture was, let's just go through a DeepSeek paper lecture, the very first iteration, is that they've done actually really good architecture in LLM science work for a long time.

有。设备拆得越多，通信成本越可能急剧增加。给定网络拓扑，一些切分方式才有意义。你们在作业里也会遇到。接着说 DeepSeek，大家现在熟悉 R1，早期的研究其实也很值得看。

**[▶ 44:47](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2687s)**

> And DeepSeek were one of the earlier ones going through and showing why MoEs are good. And they have a ton of good ablation work on, oh, what happens if we use the dense layer? What if we use hash routing? What if we use a switch router? All these different kinds of design decisions, you can see in some of their earlier DeepSeekMoE papers. So if you're interested in a lot of these questions, like architecture, design and so on, I would suggest you read the earlier DeepSeek papers. There's a lot to learn from all of these. And of course, progress hasn't stopped. DeepSeek v3, and v3.2, and GLM, and so on, have built these wonderful, very strong MoE models. It's quite clear that this is where the future of these big models are going to be for the foreseeable future. At least the next couple of years, I imagine, will be MoEs. OK. So now, the question is, why haven't they been more popular?

他们做过许多消融，包括专家数量、哈希路由等。如果你对这些设计问题有兴趣，建议读早期 DeepSeek 论文。后来还有 V3、V3.2、GLM 等很强的模型。我预计大模型还会继续采用 MoE。那为什么它没有更早流行？


## 15　为什么有些团队仍然选择稠密模型

[▶ 45:40–47:30](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2740s)　·　[课件第 24–26 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=24)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/15)

**[▶ 45:40](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2740s)**

> In many different ways, I feel like MoEs caught on pretty slowly. You look at some of these papers. They're like in 2022. Google was studying and really trying to push MoEs. But it's only in 2024 onwards that MoEs really started to catch on why. Also, if you're doing LLM research of various kinds, you're probably mostly working with dense models, like why not MoE models if they're so nice? We can save on compute. There's a lot of complexities that come from MoEs. It's not easy to train at MoE, or to use that MoE, or to do many things. The infrastructure is very complex. I mean, there were a couple questions about parallelization, but this is generally right, that it's hard to parallelize experts in ways that are efficient in utilization.

Google 在 2022 年前后就很积极地研究 MoE，到 2024 年之后才逐渐普及。今天做语言模型研究也经常先拿稠密模型做。原因之一是基础设施复杂，把专家并行起来同时保持高利用率很不容易。

**[▶ 46:26](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2786s)**

> MoEs have a lot of parameters. It's hard to fit them on a single device. And if you're training them, the MoEs can really blow up on you. And you'll see why in a few slides, why MoEs are just really hard to deal with, but they're just not easy objects to work with. I mean, there's good rules of thumb now, but it's not easy. I'll briefly mention with one slide that there are people that also mixture of experts, the attention block in transformers. There have been a couple of papers, but they are much less common. And I think the things that I have seen is that they haven't been quite as easy to tame or to get to work compared to just replacing the FFN or the MLP layer.

参数太多，单设备难以容纳，训练也容易出现不稳定。现在有了经验，仍然不轻松。也有人给注意力模块做混合专家，论文相对少，我看到的结果里，它比直接替换 FFN 更难调好。

**[▶ 47:10](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2830s)**

> So I'm only going to talk about the left. This is basically what all the big models do. People are not, for the most part, sharding or sorry, splitting up attention heads into experts. OK. So that was the broad industrial overview of MoE and what the state of things are.

所以今天主要看图左边的方案，把前馈层换成专家层。到这里，我们对当前行业里的 MoE 大致有了整体认识。


## 16　让 token 选专家，还是让专家挑 token

[▶ 47:30–52:56](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2850s)　·　[课件第 26–30 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=26)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/16)

**[▶ 47:30](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2850s)**

> But now, let's talk about how you design an MoE, how you think about an MoE. So to do that, I'm going to talk about three different kind of axes of variation. So what kinds of things can change for MoEs? Well, you can change the routing function. We know that MoEs have this core thing of a router has to send tokens to experts. So we can change that. We can change the sizes of the different experts. For a given budget, you might have more experts with fewer parameters or fewer experts with more parameters. And then finally, we're going to talk about training, because training is going to be really difficult. Once you start to realize how MoEs work, you realize, wow, it is not easy to train something that routes tokens to different places.

现在看如何设计。可以从三个角度改变 MoE。第一是路由函数，怎样把 token 分发出去。第二是专家尺寸，在固定预算里做较多的小专家，还是较少的大专家。最后是训练，怎样把路由到不同地方的网络训好。

**[▶ 48:15](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2895s)**

> OK. So in all cases, we don't want to activate all the experts. We want to only have some subset of experts active. And so we are going to always be choosing some TopK. There is different kinds of choices that you can do. You can have the token choose the expert. You can have the expert choose the token. So each expert picks their favorite tokens, or you can have each token pick their favorite experts. Or you can, somehow, have this very complicated router that globally decides, oh, yes, you, token, should go to this expert. And this other token should go to that other experts to try to globally optimize assignments.

我们希望只激活专家的一个子集，通常要选前 k 名。可以让每个 token 选自己最喜欢的专家，也可以让专家挑最喜欢的 token。还可以由一个全局路由器统一决定每对分配，整体求最优。

**[▶ 48:55](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2935s)**

> So basically, almost all the MoE do token choice TopK. And so the token is going to be the one to choose the experts. And there's going to be k different experts that get selected to be in the pool. And you can see, this is from the OlMoE paper, differences between token choice and expert choice. You see that token choice is going to get lower validation losses, higher downstream benchmark scores compared to expert choice. There have been successful expert choice models. I mean, this also trains fine. But token choice has generally been much easier to get working and has been the standard for all of the models that we see today.

主流做法是 token 自己选 k 个专家。看 OLMoE 的比较，不同选择方法在评估分数上有差异。专家选 token 也能训练，但 token 选专家通常更容易实现和调好，因此成了常见方案。

**[▶ 49:36](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=2976s)**

> I think one of the four models was maybe expert choice. But I don't think that's necessarily a strong vote of confidence. I think that was one of the unreleased Llama 4 models in my defense. OK. So I think there's many different ways that you can do routing. So one of the ways that you can do routing is, you can actually have a small, small linear projection that says, OK, I'm going to get my input. My router is going to compute an inner product. Each expert has a vector direction. And the closest in inner product space will get selected. This is, by far, the most common router. It's used in the classic switch transformer, the Gshard.

也有个别模型可能采用专家选择。说回最常见的做法，每个专家有一个代表它的向量。输入进来后，路由器与各向量计算内积，分数靠前的专家被选中。

**[▶ 50:19](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3019s)**

> Those two are the early Google papers. It's used in Grok, Mixtral plan, DBRX, DeepSeek, and others. The number of k that you choose varies, depending on which paper you're looking at. But for the most part, you're just taking inner products. One thing that has always been a little mysterious to me is that, many, many papers have shown that actually, you don't need to do any learned routing. You can just take your X's, you can hash them and send them to different feedforward networks. And actually, this is fine too. This gives gains, not as much as TopK, but somehow, hashing-based expert routing is also something that people do. Common baseline in papers, not used in deployment for many reasons.

表中前两个是 Google 早期工作，各模型的 k 不尽相同。另一个有趣的结果是，甚至可以直接对输入做哈希，再按哈希值分到专家。效果未必最好，但它能工作，论文常把它当作基线，部署时较少采用。

**[▶ 51:05](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3065s)**

> You can do RL to learn the routes. You can basically have a router that's an inner product router. And you can use reinforcement learning to try to treat this router as a kind of policy and then learn it. If you're a machine learning classic learning theory-type oriented person, I think this should be the natural way to think about the problem. You're like, OK, what am I doing? It's a bandit problem. I'm selecting one out of k or k out of n. And I don't observe all of them. This is a bandit problem. I will use a bandit or an RL algorithm. Used in some of the earliest work, because this is the natural way to think about the problem, like Bengio in 2013.

还可以用强化学习学路由。偏理论的同学可能马上想到，从多个候选里挑一个或几个，再根据反馈学习，这不就是多臂老虎机吗？很早的工作里就有人尝试过。

**[▶ 51:45](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3105s)**

> But it is not a common approach. And I think the reason why it's not common is because the approaches needed to do RL introduce a lot of overhead in terms of both the RL algorithm and the stochasticity. And what people have figured out is, there's a good set of heuristics, these recipes that you can apply to this very simple classic TopK routing scheme that basically just has it working right. And so there's no reason to do something much more complicated. I will finally mention an idea that I think is really cool and that I love as a person that likes things that make sense. You can solve a linear assignment problem, where you say, OK, I'm going to globally compute the score that says like, oh, it would be this good for this token to go to that expert.

但这条路线会引入随机性和额外的训练复杂度。后来大家发现，在普通 Top-k 上配一套简单的训练方法就很好用。还有个我很喜欢的想法，把每个 token 交给每个专家的收益写出来，解线性指派问题。

**[▶ 52:33](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3153s)**

> So you compute this all pairwise scores of how good the assignments are. And you can use linear assignment to exactly solve for the optimal assignment from experts to tokens. It's been shown to do good things in some cases, hasn't been seen at scale at all. I would think, because it's extremely expensive relative to the others to get working.

先算所有配对的分数，再通过指派算法求最优分配。在有些设置下结果不错，但大规模训练里很少见，我猜主要是相对其他方法，它的求解开销太高。


## 17　Top-k 选出专家后，输出怎么算

[▶ 52:56–54:20](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3176s)　·　[课件第 31 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=31)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/17)

**[▶ 52:56](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3176s)**

> So TopK routing, as I said, is basically the consensus routing mechanism. How does this work? It's very, very simple. And if you were paying attention in the DSA slide, this looks a lot like DSA. You will also notice this if you were reading some other papers like H-Nets or these other kinds of things. This will appear in many different places. So this is a good kind of pattern to be able to recognize. So what you're doing is, you are going to take in your inputs. And you're going to take it through a feed forward. And then I'm going to compute some sort of scores. And the scores that I'm going to compute is going to be the softmax between the experts and my inputs u.

来看最常见的 Top-k。留意它和前面的 DSA 很像，读别的架构论文也能看到这种模式。把输入送进简单的线性打分层，计算它和不同专家的匹配程度，再用 softmax 得到各专家分数。

**[▶ 53:42](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3222s)**

> And then this s is going to be the scores. And I'm going to select the TopK of those guys. And that's going to be the gate that's going to control each of my experts. So this is like input. This is the residual term. This is the FFN. I've got gates. And the gates are controlled TopK. This is the equation form of what you would imagine of a TopK router. And the only detail that you're probably learning here is, how do I learn my gates? My gates are just learned by taking inner product between a weight for each expert and the inputs that I have. Very, very lightweight. So there's nothing complicated about the ways that I'm going to select my gates.

挑出前 k 个作为门，决定哪些 FFN 的结果参与加权输出。门怎么学？给每个专家配一个可学习的权重向量，与输入做内积即可。这个路由器很轻量。

**校注**　第 31 页展示的是简化的 Top-k 示意。DeepSeek-V3 使用 sigmoid 亲和分数以及选择偏置，详见技术报告第 2.1.2 节。


## 18　细粒度专家和共享专家分别解决什么

[▶ 54:20–58:31](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3260s)　·　[课件第 32–35 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=32)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/18)

**[▶ 54:20](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3260s)**

> Even within this simple thing, there's been some innovation and variation from DeepSeek and friends. DeepSeekMoE pioneered this idea, which is now very widely used, called Shared Experts. This is a very intuitive idea, where in the classic TopK router, you would have k different-- or sorry, in this case, n different experts. And these experts, you would select amongst them. But sometimes, you might say, well, there's some very common processing that I want to apply to all tokens. Maybe you don't want experts to be different every time. You want some experts to always be applied and then some other experts to be applied conditionally.

这么简单的结构也能继续改。DeepSeekMoE 推广了共享专家。普通路由从 n 个专家里选几个，但有些常见处理可能所有 token 都需要。能不能让一部分专家始终工作，其余按输入选择？

**[▶ 55:03](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3303s)**

> So what DeepSeekMoE did was, they took the original expert design. They cut up the experts into smaller, finer grained chunks. And some subset of those fine grained experts were as shared experts that are always on. So these bypass the router. They always process our inputs. And they go back on the outputs. Sorry. And this is a nice idea, because it turned out that if you had this classic expert design, you were just reusing a lot of these weights to do common modeling. And so you can offload this into the one shared expert, letting these guys specialize even more. And as I was kind of saying, DeepSeek is really nice in that they do careful ablations in a lot of their papers.

他们把专家拆得更细，并指定一些共享专家，每个输入都经过它们。直觉是，原来多个专家可能都学了一遍公共处理，把共性移到共享专家里，其他专家就有机会进一步分工。

**[▶ 55:50](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3350s)**

> And so they have this very nice ablation, where they look at zero shared experts and then you have these big experts, 16 rooted experts. And this is really the old GShard Google design, compared to, they have very fine grained segmentation of experts and one shared expert amongst these. And as you make the experts smaller and smaller, and you have one shared expert, you see significant gains from both of those interventions. And for some of these, the shared expert has very significant improvements, like TriviaQA, NaturalQuestions. This blue to yellow gap right is shared experts or not. So more experts, shared experts, all generally seem to help. And if you want more validation of these claims and ideas, you see this from OlMoE as well.

论文对这些选择分别做了消融，从没有共享专家、使用较大专家的配置，换成更细的专家，并增加共享分支。看图中不同颜色之间的差距，有些设置下两种改动都有明显收益。

**[▶ 56:35](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3395s)**

> OlMoE is, I think, the nice Western carefully controlled MoE study. They do things like, oh, do shared experts help? They conclude that shared experts don't help very much. And number of experts, they show, doing fine-grained, many experts is helpful. So they disagree a little bit on the shared expert point, but they also have very nice, carefully controlled ablations. Many of the recent MoE do follow essentially the DeepSeek design. There were a couple of early MoEs up until this point. The first three, I keep giving Google praise for doing lots of interesting things.

OLMoE 也做了仔细的对照。它支持细分出更多小专家的做法，但没有发现共享专家带来同样明显的收益。两篇论文的结论在共享专家这点上有所分歧。再看近来的模型表。

**[▶ 57:15](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3435s)**

> The first three were from Google, Mixtral, DBRX, and Grok were some of the early MoE attempts in the West. DeepSeek v1 comes up with both the fine-grained and shared expert design. And then that catches on, and everyone else follows from DeepSeek. I mean, it's a similar, I would say, phenomenon to the Llama design for dense transformers being essentially, the standard DeepSeekMoE and DeepSeek v3 are the standard design that people have copied for the MoE side of things. And if you look at Qwen 3.5, or GLM, or any of these modern models, you continue to see both shared experts and fine-grained experts in widespread use amongst all of these people. And so that's been a very battle-tested design.

前几项是 Google 的工作，后来有 Mixtral、DBRX、Grok。DeepSeek 把细粒度和共享专家结合起来，影响很像 Llama 对稠密模型的影响。在不少 Qwen 和 GLM 系列模型里都能看到这两种设计。

**[▶ 57:59](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3479s)**

> Any questions? Oh, yes. Good. Yeah. If there is a shared expert or there are few shared experts, how would parallelization work in that case? Yeah. So in the shared expert case, you wouldn't get any parallelization savings. Every activation has to route through those. You can copy the shared expert to basically eat memory savings to reduce comms cost. Cool. All right. So that's the design space of routers.

有人问共享专家该怎样并行。所有激活都要经过它，所以这条支路没有条件分配的那种收益。可以在多张设备上复制共享专家，用额外显存换更少的通信。路由设计先讲到这里。


## 19　Top-k 的名次不可微，路由器怎么学

[▶ 58:31–63:13](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3511s)　·　[课件第 36–39 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=36)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/19)

**[▶ 58:31](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3511s)**

> Now, I want to talk about training MoEs. And it gets into really surprising, and I would say, very deep learning things about this. I think, initially, when I was learning about MoEs, I thought, there's no way that we can train these things well or reasonably. But it turns out, there are lots of tricks that when combined together, just really work well and robustly for some reason. So as we'll raise in the previous question, we don't want to activate all the experts during training, because if we do that, we're going to pay the full flops cost of all of our experts. And we have a lot of experts. So we need sparsity for efficiency at training time. But if we have sparsity, then gating decisions are no longer differentiable.

现在看训练。刚接触 MoE 时，我觉得这东西怎么可能训好？后来发现许多简单做法合起来还挺可靠。训练时得维持稀疏，否则就要为所有专家买单。但选择哪些专家这件事又不能直接求导。

**[▶ 59:14](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3554s)**

> And we also don't see all of the different counterfactual experts we could have picked. So these are both big problems. So there are different solutions. We could use RL to optimize our gating policies. I already mentioned this, not super popular. You could do things like stochastic perturbations. So if you're familiar with explore, exploit, bandit style stuff, you could do some of that. Now, the third one is, you could have a whole bunch of weird heuristics that deal with the fact that the gating decisions are sparse to balance out which experts go where. Guess which one people use in practice? I've been hinting at this. It's number 3. It's a collection of really interesting heuristics that end up working.

我们还看不到那些没有被选中的专家会做得怎样。可以用强化学习优化门控策略，也可以加随机扰动。今天更常见的答案是使用 Top-k，再配合若干让专家负载更均衡的经验办法。

**[▶ 59:56](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3596s)**

> I'll talk about the other two first. They're not widely used. I would open with that. But I think it's useful to know. So some people have done, this is from Clark 2020, research on things like, can you use RL to learn routers? So it does work. You can use RL, this is the green line over here. That's one of the baseline approaches. It works fine. But because of the gradient variance and complexity, it's not actually the optimal thing to do. And even some of the approaches that are proposed in this paper handily beat using reinforced gradients for routing decisions. Now, something that's very close to the idea of RL but starts to move more towards this heuristic world of write down objectives and try things is this idea of a stochastic approximation.

先看不那么常见的方法。这里绿色的线是用强化学习学路由，它能工作。问题在于梯度方差和复杂度，一些更简单的方案反而能超过这种做法。另一类思路是随机近似。

**[▶ 60:49](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3649s)**

> And it comes from the earliest MoE paper from Noam, Shazier, and others, where what you do is, you don't really make a hard decision during training. What you do is you make stochastic decisions. So what you do is, you still have this routing setup. So this H is, you have the inner product between your parameters and your inputs. This is your standard routing inner product. But then, instead of just doing this, I'm going to inject some noise that's dependent on the scale of the input. And then that's going to be my H. And now, I'm going to keep the TopK and softmax, just like I was explaining with TopK.

Shazeer 等人的早期论文里，训练时给路由决策增加随机性。先照常算输入与权重的内积，然后加入尺度依赖输入的噪声，对加噪后的分数执行 Top-k 和 softmax。

**[▶ 61:29](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3689s)**

> And then that's going to be the output that goes in to my TopK function. Now, if you look at this, what is this doing? Well, it just means that if you have two experts that are closely tied or it's very close to each other, then stochastically, you'll pick one of them and not the other. And as you backprop, you're going to backprop in a way that the experts that are helpful will get high weights. So this perturbation allows you to tie break and explore a little bit more. And hopefully, the gradient structure is such that, if an expert is helpful, it's going to emphasize that expert more, and it will get higher and higher weights in general. So this is one reasonable thing that you can do. It leads to experts that are a bit more robust.

当两个专家的分数很接近时，噪声可以打破平局，让它们都有被尝试的机会。反向传播再根据实际表现调整权重。希望真正适合这个输入的专家逐渐得到更大的分数。

**[▶ 62:12](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3732s)**

> And the softmax allows you to learn how to rank all these k experts. Rather than just doing a hard selection of TopK, you're weighting by these elements. There's another scheme that's very closely related that's done in Fedus, et al, in 2022, which does a uniform, multiplicative perturbation. They do this for the reason of hardening the experts, making them robust. This was a useful thing to do, but this was later removed in later Google papers that do routing. And it's not really clear that this is necessary at all. You see later ablation, showing that not doing any of these stochastic or robustness tricks actually helps with both stability and overall quality of the final trained MoE. So this suggests, you don't need necessarily the stochastic exploration terms.

softmax 还提供了连续权重。Fedus 等人的相关方案用均匀的乘性扰动，希望让专家更稳健。后来有工作去掉了这种抖动，消融中稳定性和质量甚至都得到改善。随机探索并非必需。


## 20　为什么路由越训越偏

[▶ 63:13–66:00](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3793s)　·　[课件第 40 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=40)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/20)

**[▶ 63:13](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3793s)**

> So this takes us to what you actually do, which is a series of heuristics that, in the end, is going to give us a working MoE. And a lot of these have to do with essentially, balancing. So what's the problem if you just do normal gradient descent, ignoring any of these exploration, exploitation concerns? Well, what's going to happen is, you're going to first route your TopK experts. And then the strongest of those experts will get more signal. Your backprop is going to say, that expert was good. You increase the weight of that expert, move that parameter closer to that. So you get this rich gets richer effect, where experts that are chosen get very strong weights. Strong weights means that they're selected more often.

现在来讲真正常用的办法。直接做梯度下降有什么问题？先选 Top-k，某个被选专家表现不错，反向传播就会进一步鼓励路由器把类似输入送给它。少数被选中的专家会获得越来越高的权重。

**[▶ 63:55](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3835s)**

> And they run away, taking on everything. And so this expert collapse phenomenon or expert starvation phenomenon is a very, very real problem. And in some sense, this is the core issue that you have to solve with heuristic training of MoEs. And so what do you do? Well, what you do is, you add a heuristic loss to the total modeling loss. And this loss is supposed to balance out the tokens that go to different experts. And one approach, which is done in the switch transformer over here, you can look at what this does. You have different experts going from 1 to n And you have a batch of tokens.

接着它们可能接走几乎所有任务。这个现象是训练稀疏专家必须处理的问题。办法之一是加一个损失项，鼓励 token 分配得均衡一些。看 Switch Transformer 的例子，假设专家编号为 1 到 N。

**[▶ 64:37](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3877s)**

> And what you want to do is, you want to make sure that these two inner products are small. OK. So what is happening here? F is the fraction of tokens that are dispatched to any single expert. And then P of I is the softer version. This is not just whether the token is dispatched to an expert, this is the total probability mass of the router that's allocated. And you multiply these two terms. And this is, at least to me, not a thing, where you would derive it from first principles. I think the easiest way to see what this thing is doing is to take the derivative of this object. So if you take the derivative of this with respect to P of I-- and P of I, remember is the probability mass allocated to an expert, well, the derivative is going to be the fraction of tokens that are allocated.

fᵢ 表示实际发给第 i 个专家的 token 比例，Pᵢ 是对应的软量，也就是路由器平均给它的概率。两者相乘再求和。这个公式乍看很难直接推出来，看看它对软概率的导数，里面就出现了该专家得到的 token 比例。

**[▶ 65:26](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3926s)**

> So in some sense, you can think of this as a penalty in the gradient space, where the more tokens you get, the more negative gradient you get. So this is trying to push down the probability mass on very popular experts proportional to their fraction. And that's the action of this loss. That's the way to think about it. So the objective itself in equation 4 might not be clear to start with, but once you reason about the action of the gradient, it becomes clear what this is trying to do, which is to push down popular experts.

因此可以把它理解成对热门专家施加的惩罚。实际接收比例越高，沿梯度下降方向压低其概率的作用就越强。读这类损失时，弄清楚梯度更新会推动什么，常比盯着式子本身更有帮助。


## 21　DeepSeek 为什么还要平衡设备和专家

[▶ 66:00–71:38](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3960s)　·　[课件第 41–43 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=41)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/21)

**[▶ 66:00](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=3960s)**

> So then we can actually take these ideas and essentially reconstruct DeepSeek v1 and 2s MoE system. So what do you do to build DeepSeekMoE? Well, you're going to do your normal losses. And you're just going to backprop straight through the experts, ignoring all this nondifferentiability and exploration concerns. But you're going to add per expert balancing that's identical to the switch transformer, what I just showed you. So you're going to have this loss that multiplies F, which is the fraction, and P, which is the total mass. But DeepSeek folks, they're very savvy with their systems design, so they don't just balance the experts, they also want to balance by device.

现在可以用这些想法重建早期 DeepSeekMoE 的做法。先按常规任务损失反向传播，再加与 Switch 类似的均衡项，使用实际分配比例与概率质量。他们还多考虑了一层，除了专家，也要平衡设备。

**[▶ 66:40](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4000s)**

> So if your experts are allocated to some devices-- so let's say, my machine over here has four experts, this machine over here has another four experts, you want those two machines to be balanced, so both of them are running at full utilization. So you don't want to just make the experts even, you also want to ensure that the devices are even. So this is a secondary objective. It acts in exactly the same way. If you look at the function here instead of experts, you're just operating on each device's fraction, you apply the secondary device balancing loss, just for utilization reasons. In DeepSeek v3, they have a per expert bias term that they use. And they use an online learning trick to balance out experts, getting rid of some of these auxiliary losses, but they do, in the end, have to add some of these auxiliary losses in order to ensure extreme imbalances don't happen.

假设两台设备各放四个专家，希望两台设备的总任务量接近。把刚才公式里的统计量按设备聚合，就能加设备均衡目标。V3 又为专家维护动态偏置，通过在线调整减少对部分辅助项的依赖，同时防止出现极端失衡。

**[▶ 67:35](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4055s)**

> So I think, I add this as a side note that DeepSeek v3 and others have started to get rid of some of these, I would say, uglier auxiliary losses, but there's no solution that fully gets rid of them so far. The last thing I'll talk about with load balancing losses is, you might ask, do I need to deal with this? It's all a bunch of complicated heuristics. I wish I could just get rid of the load balancing loss. But if you remove the load balancing loss, the effects are pretty catastrophic. These Are both from the OlMoE paper, where they do this nice ablation of removing the load balancing loss entirely. If you have the load balancing loss, you get this pink line at the top, very nice normal curves.

所以即使有些较复杂的辅助损失可以去掉，仍有少量约束保留下来。有人会问，能不能把这些麻烦的东西全删掉？看 OLMoE 的消融，直接去掉负载均衡，结果就很糟。

**[▶ 68:19](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4099s)**

> Remove the load balancing loss, your losses significantly increase, and your training loss also is not doing so well. Maybe more tellingly, if you look at which experts are doing what, with load balancing and without load balancing, that's these bottom panels over here, you see a really, really stark difference. Without load balancing, almost all the tokens are going to two experts-- the yellow expert and the pinkish expert that you see here. Whereas if you have the load balancing loss, even though we had this kind of heuristic thing going on, all of these experts are being utilized across the token. So we have this nice, even utilization. So we do see that the load balancing loss does what we expect.

损失明显上升。更直观的是看各专家的使用量，几乎所有 token 都跑到少数几个专家那里了。保留均衡项时，不同专家都能分到任务。这说明它确实发挥了作用。

**[▶ 69:00](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4140s)**

> And without it, we've thrown away a ton of parameters. Those experts are doing absolutely nothing for most of training. So this is how MoEs are trained. And I think, just to go back, this is pretty surprising to me, that you've got this thing that's nondifferentiable, you're doing this TopK selection. And it is, honestly, a pretty complicated object, and all you really need to do is to just add this balancing loss to even out the experts. And then the rest of it, you treat it as if you can just pump gradients through the system, and the model trains very nicely. And I think a big part of this is, this dynamic that if an expert is useful, you're going to reinforce it. And that's a positive reinforcement cycle that's nicely balanced out by evening things out.

大部分专家长期闲置，就等于浪费了许多参数。让我意外的是，看起来很难学的 Top-k 路由，加上均衡项之后，其他部分照常训练就能运转。任务损失会不断强化已经好用的专家。

**[▶ 69:45](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4185s)**

> Those two dynamics cancel each other out. Cool. Oh, and the final thing I'll say is, that same trick is used in DSA. We already saw the TopK thing. It's used in things like H-Nets. If you're familiar with that, that was a temp to remove tokenizers. And so I think you'll see this trick more often in the future, where this idea of TopK selection and using load balancing or other kinds of auxiliary losses to enable that nondifferentiability will be an ingredient of future architecture design. Yes. [INAUDIBLE] mixture of experts is like a systems optimization. But if you actually exploit, can you look at them?

均衡项给这种正反馈加了反向作用。DSA 等方法中也有 Top-k，甚至尝试摆脱传统分词器的研究也出现了类似机制。我觉得以后还会经常见到稀疏选择与辅助目标的组合。

**[▶ 70:28](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4228s)**

> Are they actually doing something in different domains? Yeah. So some papers have a visualization of which tokens are activated by which experts. And because the routers are so simple, it's not like, experts are like smart experts. They're not like medical experts, legal experts, or whatever. You do see that certain tokens are routed to different things, like punctuations might be routed to one expert or other symbols might be routed to one expert, non-English language character sets might be routed to another expert. But it's not really something where you can look at it and be like, oh, this is the Wall Street Journal expert or something, nothing like that. There's no semantics of maybe one way of putting it. Yeah. [INAUDIBLE] Yeah, the per expert loss, in principle, if it's perfectly enforced, will also enforce a per device balancing if your experts are evenly split.

有同学问，专家会不会分别擅长不同领域？可以看到某些专家更常接标点、符号或某些语言的字符。但路由器很简单，很难把专家稳定地说成医生、律师或某一家报纸的专家。另一个问题是，若专家完全均衡且均匀分卡，设备原则上也会均衡。

**[▶ 71:18](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4278s)**

> But I think, at least my interpretation of that is, you don't want to crank up the per expert loss so high that you get true full uniformity, because that has deleterious effects on training dynamics. But per device is important enough that you're willing to add on a little bit of extra loss to encourage per device balancing over others. Cool. OK.

但你未必愿意把专家均衡约束调得那么强，追求绝对均匀可能损害训练。设备利用率又很重要，所以可以额外加一点设备层面的压力。好。


## 22　多卡 MoE 为什么需要两次通信

[▶ 71:38–75:07](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4298s)　·　[课件第 44–46 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=44)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/22)

**[▶ 71:38](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4298s)**

> So now, I'm going to talk a little bit about the system side of things before we wrap up. So training MoEs has additional fun systems dynamics that are introduced. When I talk about parallelism, I'm mostly going to talk about the standard, let's call it, forms of parallelism. You can split up your data over many small chunks. You can take your one data set and split it up over many machines. You can do model parallelism, where you can take your model, and maybe you can split up your model over different machines. And you can combine those two in various ways, you can, of course, do that. But I think the thing that we realize is that each of those parallelism techniques has some limit.

最后谈系统。通常讲并行会先讲数据并行，把一批数据切给多台机器；以及模型并行，把模型本身拆开。两者还能组合。困难是每种切分都有规模上限。

**[▶ 72:22](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4342s)**

> For data parallelism, you're maxed out your batch size. Once you hit your batch size, you can't parallelize by data anymore. For model size, there's natural cut points, where you can cut your model. Once you exhaust those, you can't parallelize anymore. If you combine this with expert parallelism, you get another additional nice access to parallelize on. And when you do this, a lot of the underlying implementations for this allow you to take advantage of sparse matrix multiply that has been built into GPUs. So another thing that I'll mention is, if you have multiple experts, let's say, on one GPU, one way of thinking about it is to say, I'm going to have multiple small matrix multiplies.

数据并行会受可用批量限制，模型也只能拆到一定程度。加上专家并行，多了一种切法。不过一张 GPU 上若有好几个专家，就要做多组大小不同的小矩阵乘法。

**[▶ 73:04](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4384s)**

> But this is not nice, because you ideally want these bigger matrix multiplies, where you can reuse caches and do all sorts of things. So instead, what you can do is, you can nicely leverage sparsity. And block diagonal, of course, is the most basic form, but you can use much more of complicated forms of structured sparsity that are natively supported in hardware to allow you to essentially multiply experts and inputs in very, very clean ways, very fast. So this is another reason why MoEs are nice. If you think about the computation patterns of MoEs, they almost correspond to these kinds of structured matrix multiplications that are very easy and efficient to support in hardware.

硬件更喜欢能复用缓存的大块运算。可以利用结构化稀疏和更合适的矩阵运算，把这些工作组织起来。MoE 恰好提供了一种可以利用的结构，体现了硬件和模型共同设计的价值。

**[▶ 73:47](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4427s)**

> So there's this hardware architecture codesign that's happening with MoEs. And in terms of parallelism, one thing I'll mention, this is a very recent development. This is from Nemotron-3. I forgot who asked this question. When we do this expert parallelism, we have to be shipping activations from device to device in order to say like, oh, you belong in that expert, I need to ship you over. That can result in significant communications overhead. So some of the things that people have started to think about is to say, well, my shared expert, which I'm not going to communicate, this can be in big dimensions.

再介绍 Nemotron-3 的一个思路。前面有人问专家并行需要在设备间传激活，这笔通信很大，怎么降下来？可以把共享专家与需要跨设备通信的路由专家分开处理。

**[▶ 74:28](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4468s)**

> But my experts, I need to communicate those activations, I want those to be in smaller lower dimensional vectors. So you might actually take your residual stream and downproject it first, and then decide to do the collective communication call of sending this activation out. And that will significantly save on communication without fully having the drawbacks of having a smaller hidden dimension size. So you can actually do these kind of projection tricks to nicely control the trade-off of communication and having your MoEs parallelized.

对需要通信的激活，先把残差流里的高维向量投影到更小的空间，再进行集合通信。这样不必让模型所有地方都使用较小的隐藏维度，也可以降低跨设备传输开销。


## 23　相同请求为何可能受同批其他请求影响

[▶ 75:07–76:35](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4507s)　·　[课件第 47 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=47)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/23)

**[▶ 75:07](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4507s)**

> One final trivia, let's call it detail of MoEs that I think is fun, but it has been solved in recent years, is stochasticity. If you do MoE infrastructure naively, what you'll find is that, unless your experts are perfectly balanced on your input distribution, you'll find that certain experts might be much more popular than others. And if some expert like, let's say, in this case, expert 0 is just a really popular expert, you're going to actually start running into situations where this expert queue of tokens just starts building up, and building up, and building up. And eventually, you'll get to a point, where you say, my queue is so long, I have to start dropping tokens.

MoE 还有一种有意思的随机性。假设某个专家格外受欢迎，排队的 token 越来越多，总会碰到容量限制。最朴素的实现会开始丢掉超出容量的任务。

**[▶ 75:48](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4548s)**

> And the earlier generation of MoE inference infrastructure and code, a lot of what happened was, you would just actually silently drop this expert. And you just proceed on with your computation as if nothing had happened. You just send a zero back and pretend that that was fine. And this means that you can have these weird stochasticities, where if other users sent in queries that hit the experts that you're using, then you could actually get a worse result, because they would bump you out of the expert queue. These kinds of very strange things can happen. But these days, they drop less architectures that have gotten rid of a lot of these issues. So this is no longer really an issue. So mega blocks and other very common open source MoE frameworks don't have this issue anymore.

早期有的系统悄悄把该专家的返回值置零，继续计算。于是同批其他用户如果也挤到这个专家，可能影响你的输出。后来 MegaBlocks 等实现提供了无须这样丢弃的处理方式。


## 24　路由器为什么常保留较高精度

[▶ 76:35–78:11](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4595s)　·　[课件第 48–49 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=48)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/24)

**[▶ 76:35](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4595s)**

> So the last thing that I'll talk about in terms of the design of MoEs is this issue of stability. We've already talked about stability issues in the context of architecture design last lecture. But if you remember what I said then, I said exponentials are bad, divisions are bad, which means softmaxes are danger zone for stability issues. Now, what we done with mixture of experts? Well, we have introduced yet another softmax in the routing, because we're going to do TopK. We're going to do softmax. And that's going to be how we route to experts. Now, people have long noticed that the softmax operation in MoEs are potentially very, very dangerous.

最后一个设计问题是稳定性。上讲我们说指数和除法都可能惹麻烦，softmax 是重点。MoE 的路由里又有一处 Top-k 和 softmax，这给训练增加了新的数值风险。

**[▶ 77:19](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4639s)**

> Barret Zoph and others, in the early days of Google MoE design, had an entire paper on MoE stability. And this was one of the things that they noticed. And I'm going to go into some of the details. You'll see the solution fairly often for some of the more sensitive and tricky parts. You might end up using something like Float 32 for just the expert router. You might have a z-loss as well here. We've talked about z-loss before in order to control the softmax stability issues that we saw. Z-loss, I think, was quite popular, actually, to do MoE router stability even in the early days. OlMoE, which I've been talking about extensively, has done ablations on adding or removing z-loss. It's quite clear, from these very spiky training loss curves, that z-loss on the router can be quite helpful.

Zoph 等人专门研究过这件事。对路由器这样敏感的部分，可以使用 FP32，还可以加上节课讲过的 z-loss。看移除与保留 z-loss 的损失曲线，那些尖峰说明它可能很有帮助。


## 25　小数据微调为什么容易过拟合

[▶ 78:11–79:40](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4691s)　·　[课件第 50 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=50)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/25)

**[▶ 78:11](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4691s)**

> There are other issues with MoEs that you can end up with. And I think you probably all have experienced this maybe recently if you work with language models, which is that MoEs can be pretty annoying to fine tune. They have so many parameters that if you're trying to fine tune the experts, you actually end up with very serious overfitting issues. So you can see that if you have your dense models, train and val are fairly close, they don't overfit crazily. But if you look at the sparse, train and val gap is extremely large, as you fine tune these models, or, in this case, downstream task. I think it was one of the glue benchmark tasks.

MoE 微调也挺棘手。参数很多，数据量很小时，很容易明显过拟合。看课件里一个 GLUE 任务的曲线，普通模型的训练和验证差距较小，微调专家时两者可能拉得很开。

**[▶ 78:51](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4731s)**

> Now, you could have a case, where you fine tune non-MoE feed forwards. You could also fine tune just attention. These are pretty common interventions that people do, especially the attention fine-tuning is something that I see quite often with MoE works recently. But if your model has non-MoE layers, then, of course, you can also just fine tune those. And there is often others, we're kind of arguing for those. And of course, there's also the bitter lesson version of this, which is, maybe you should just use 1.4 million examples instead of whatever number you have. If you have a lot of data, you can retrain, basically, the MoE entirely during your fine-tuning stage. And you won't have quite as much of a generalization gap. OK.

可以比较不同微调范围，比如只调注意力，或者只调整非 MoE 层。若有足够多的任务数据，也可以更全面地重新训练，这时泛化差距可能没那么大。


## 26　能把现成的稠密模型改造成 MoE 吗

[▶ 79:40–82:12](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4780s)　·　[课件第 51–53 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=51)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/26)

**[▶ 79:40](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4780s)**

> The last MoE-specific trick that I'll mention is this idea of upcycling. This has actually become a lot less popular in the last year. I don't think I've seen a single upcycled model this year. But it's a cool idea. And also, there were some very nice models earlier on using this trick. So I want to mention this. So upcycling is this idea that if you want a MoE, maybe you can just take a dense model that you've trained, and then you can instantiate a MoE based on that dense model. And the idea is, you just copy everything, including the MLPs. You just make a whole bunch of copies from these MLPs. You have a router, which have a random initialization.

最后讲一种过去用得较多的方法，叫 upcycling。已经训练好了一个稠密模型，能不能从它初始化 MoE？一种办法是把原先各层的 MLP 复制出好几份。

**[▶ 80:22](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4822s)**

> And then you just train this model. And if you do this, then because of the stochasticity of which inputs go to where and the MLP, you're going to get these experts that start to specialize. And in the end, you'll actually end up with MoE. And in some of the earliest papers that proposed upcycling, they show that an upcycled method could get much better language modeling, in this case, accuracy, performance, upcycling a dense model rather than continuing to train the same model, which is a cool thing that you can show. People have validated this at scale in many ways.

接着训练路由器，让不同输入走向不同副本，各个 MLP 逐步分化。早期工作发现，在相同的额外训练预算下，这样转换再训练，有时比继续训练原稠密模型获得更好的准确率。

**[▶ 81:03](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4863s)**

> So many CPM is another Chinese model that I quite like, because they do a lot of carefully controlled ablations. They had a MoE, where they took their miniCPM 2.4b model. They upcycled it to a 13.4 billion parameter model. And they got a bunch of almost free wins from doing that. Qwen also, when they did their Qwen MoE, initialize from there 1.8B Qwen model. They upcycled that to a Qwen 1.5.A, 2.7B model. And they ended up with one of the first and one of the very high performance models. It's, I think, one of the first larger scale upcycling successes.

MiniCPM 就试过从 2.4B 模型出发搭建 MoE。Qwen 也曾从 1.8B 稠密模型初始化，得到较早的一批大规模成功案例。复用原有稠密权重可以带来可观收益。

**[▶ 81:46](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4906s)**

> Of course, these days, I don't think anyone's really upcycling anymore, because you don't really train dense models and then convert them. You might as well just train your big hero run on an MoE to start with. So I don't think we see this quite as much, but I wanted to mention this, because I think it's an important thing to know in the action space of mixture of experts models. OK.

现在相对少见了，因为如果一开始就计划做大型 MoE，往往会直接训练它。即便如此，知道有这样一种从既有模型出发的选择仍然很有用。


## 27　读懂 DeepSeek-V3 的 671B 和 37B

[▶ 82:12–83:50](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4932s)　·　[课件第 54–56 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=54)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/27)

**[▶ 82:12](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4932s)**

> So the last thing I want to end with is, I want to just walk us through the DeepSeek models-- v1, v2, and v3. I think there's a lot to learn from the evolution of DeepSeek models. And also, if you're interested, just in general about MoEs or architecture design, I would encourage that you read the DeepSeek papers. I think they're very well written. I think they have a lot of details that are worth digging into. So the DeepSeekMoE architecture at v1 is already, actually, the prototype of a lot of different modern MoE. It's got the shared and fine-grained expert structure. It uses standard TopK routing with the auxiliary loss balancing. I mean, in some ways, I would say, this is like the prototypical platonic ideal of MoE model.

最后沿着 DeepSeek 的几个版本回顾一下。我推荐读他们的技术论文，细节很丰富。早期 DeepSeekMoE 已经有了今天常见的基本结构，包括共享专家、细粒度专家以及负载均衡。

**[▶ 82:55](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=4975s)**

> DeepSeekMoE v2 scales this guy up. So you've got two shared experts, many more fine-grained experts. And you've got this device routing component, and you've got a communication balancing component. Both of these are essentially adding auxiliary losses to optimize systems. I think it's important to realize that successful language model training is not just about deep learning, it's also about really respecting your systems. So DeepSeek v2 is really a reflection, I think, of this philosophy. And then in DeepSeekMoE v3, they've still got the shared and fine-grained experts design, but they've got different ways of doing balancing. They've gotten aux-loss-free ways of balancing the different experts. And they've switched to using sigmoid plus softmax, which is a different way of weighting their experts, but really, mostly similar.

V2 把模型做大，限制路由涉及的设备，并加入通信均衡的设计。训练模型也要解决系统问题。到 V3，主体结构延续下来，专家选择及权重的处理变了，均衡方法也有更新。

**校注**　第 56 页正文把版本写成 V2、路由专家数写成 258。对照第 35 页及 [V3 官方配置](https://huggingface.co/deepseek-ai/DeepSeek-V3/blob/main/config.json)，应读作 V3 和 256。


## 28　MLA 为什么能减少 KV 缓存

[▶ 83:50–85:04](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=5030s)　·　[课件第 57–58 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=57)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/28)

**[▶ 83:50](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=5030s)**

> Finally, since we're already here, we might as well just walk through the rest of DeepSeekMoE V3. They've got lots of other cool things. I'm a big fan of how they think about systems. They've got multihead latent attention, where instead of doing QKV directly, what you're going to do is you're going to represent them as this lower dimensional latent c. So you have your hidden input. Instead of directly producing your Qs, Ks, and Vs, you're going to first produce the c. And then you're going to produce your Q, Ks, and Vs as a function of that. And that allows you to get significantly improved savings. Instead of KB cashing all your Ks and Vs, I only need to store these Cs.

既然讲到 V3，再看看它的其他部分。我很喜欢他们的系统思路。多头潜在注意力先从隐藏输入生成低维表示 c，再从压缩表示得到需要的投影。做 KV 缓存时就有机会只存更紧凑的内容。

**[▶ 84:30](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=5070s)**

> And the Cs are hopefully, lower dimensional. And that's why it's called MLA, latent activation, because the Cs, which are latent, are the KB cache quantities that you need to save. The only complexity that you might need to worry about is that this is going to conflict with rope when you do KB caching. So you have to be a little bit careful about how you rotate different dimensions and so on. And so the trick is, you have nonlatent dimensions that encode positions, but I'm not going to go into too much more details about that.

c 的维度比展开后小，可以省下不少缓存。麻烦在旋转位置编码，它会影响缓存和投影的合并方式。做法是留出单独的、没有压进潜变量的维度来编码位置，细节今天不展开。


## 29　MTP 怎样把训练目标和推测解码联系起来

[▶ 85:04–86:16](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=5104s)　·　[课件第 59–60 页](https://cs336.stanford.edu/lectures/lecture_04.pdf#page=59)

[本节课件与算例](https://zhifeng110.github.io/#/cs336/04/29)

**[▶ 85:04](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=5104s)**

> Finally, something that I thought was a very cool idea for MoE, actually, DeepSeekMoE v3, but hasn't caught on very much, is the idea of MTP or multitoken prediction. Instead of predicting one future token, you predict multiple tokens all at once. That has a statistical arguments for why that's a good idea. Maybe it lets you predict the future a little bit better. But also, there's this nice systems argument that you now have a speculative decoder built in. Percy will talk about that when he talks about inference later, but it's just a trick that you can use to speed up your decoding from your model. OK. I think we're roughly at time. So to put everything together right, MoEs are this very clever idea to take advantage of sparsity, so that you can have more parameters than you're paying for.

最后是多 token 预测 MTP。除了下一个 token，还要预测更远的内容。统计上可能让模型学到更多，系统上则相当于自带提出候选的推测解码模块。Percy 在推理课会继续讲。差不多到时间了，总结一下，MoE 巧妙地利用了稀疏性。

**[▶ 85:53](https://www.youtube.com/watch?v=cKSwj_qZ8Jg&t=5153s)**

> So you don't pay for the compute cost of all of your parameters, but you are getting the parameter benefits. You might initially think that this kind of routing problem is very hard, but it turns out that very simple things work well, even at scale. And at this point, it's clear that MoEs are here to stay, so you should understand how they work and what they are. Thanks.

你能利用更多参数的容量，同时每次只为其中一部分支付计算成本。路由看着难，简单办法在大规模下也能奏效。MoE 已经是需要认真理解的架构了。谢谢。

## 资料与延伸阅读

- [斯坦福课程表](https://cs336.stanford.edu/) · [录像](https://www.youtube.com/watch?v=cKSwj_qZ8Jg) · [原版幻灯片](https://cs336.stanford.edu/lectures/lecture_04.pdf)
- [英文字幕 SRT · xuhu0115](https://github.com/xuhu0115/CS336_2026_Spring_learning_notes/tree/HEAD/caption) · [交叉核对 VTT · crycryout](https://github.com/crycryout/cs336ScriptsAndDoc/blob/HEAD/subtitles/L04/lecture.en-US.vtt) · [社区对照稿 · Romanrose](https://github.com/Romanrose/llm_learn/tree/28ae2b2d7810c61c76c208f0efc1ce040d616cc6/courses/models-agents/cs336-2026/notes/lecture-04)
- 英文按时间收录 1,938 条字幕。中文分 122 段意译，合并重复和语气词。英文保留 21 处 [INAUDIBLE]，未逐字听校。时间为累计分秒，点击可跳到 YouTube 对应位置。 两份英文存档相差 3 条重复的短句，采用 SRT 的完整顺序。原课内容及插图归原作者。题目、算例、中文补充、跟练和校注由编者整理。
- [线性注意力](https://arxiv.org/abs/2006.16236) · [FlashAttention](https://arxiv.org/abs/2205.14135) · [Mamba-2](https://arxiv.org/abs/2405.21060) · [Gated DeltaNet](https://arxiv.org/abs/2412.06464) · [Switch Transformer](https://arxiv.org/abs/2101.03961) · [DeepSeek-V3](https://arxiv.org/abs/2412.19437) · [V3 配置](https://huggingface.co/deepseek-ai/DeepSeek-V3/blob/main/config.json)
