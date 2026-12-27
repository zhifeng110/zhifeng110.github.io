# CS336 第 2 讲 · PyTorch 与资源核算 · 中英课堂逐字稿

Stanford · 2026 春季 · Percy Liang · 77 分 25 秒

[课堂录像](https://www.youtube.com/watch?v=kuYAsz7zspQ) · [带课堂代码的学习页](https://zhifeng110.github.io/#/cs336/02/1) · [英文字幕](https://zhifeng110.github.io/assets/pytorch.srt)

英文采用 [xuhu0115 整理的 SRT](https://github.com/xuhu0115/CS336_2026_Spring_learning_notes/tree/HEAD/caption)，并对照 [crycryout 整理的 VTT](https://github.com/crycryout/cs336ScriptsAndDoc/blob/HEAD/subtitles/L02/lecture.en-US.vtt)。英文按时间顺序收录全部 1,425 条课堂字幕，保留口语重复和课堂问答。中文按意思分成 183 段，逐段对照。点击时间可回看原课。字幕未经音频逐字核对，8 处听不清的内容保留原标记。校注由编者添加。

## 01　训练之前，怎么预测结果？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/1)

**[▶ 00:05](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=5s)**

> I hope everyone is staying dry. I'm not. So as I mentioned last time, the Marin project had a 1e23 FLOPs which was running, and it finished. And it actually matched the forecast. So remember we were running this. Each of these curves is essentially IsoFLOPs curve, which is a bunch of smaller model runs.

希望你们都没淋到雨。我反正是淋到了。上次我提到，Marin 项目正在跑一次计算量为 10²³ FLOPs 的训练。现在跑完了，结果真的和预测吻合。还记得我们当时在跑的实验吧？图中每条曲线基本上都是一条等计算量曲线，由许多较小模型的实验结果组成。

**[▶ 00:28](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=28s)**

> And you try to find the compute optimal point. You fit a scaling law. And this was the point where we predicted the loss, and we ran the model and it got loss within 0.05. So I thought that was pretty cool. And if you extrapolate out to GPT-5 level performance, this is the loss you get. Of course, your mileage might vary depending on how these scaling loss are. OK, I just wanted to share that news.

你要找出给定计算量下最优的那个点，再拟合一条缩放定律。这里是我们预测的损失值。实际跑完后，损失和预测相差不到 0.05，我觉得挺酷的。再往外推到 GPT-5 的性能水平，就会得到这个损失值。当然，具体结果取决于你的缩放定律有多准。好了，我就是想跟大家分享这个消息。

## 02　先算两笔账，再启动训练

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/2)

**[▶ 01:00](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=60s)**

> So last lecture I gave an overview of the entire class. And we are talking about tokenization, which is going to be on the first assignment. Today, I want to talk about resource accounting, which is going to be more on the systems side of things. So to recall, the main thing we're trying to do is train the best model we can given a finite set of resources, which could be compute, memory, sometimes data.

上一讲我概述了整门课，还讲了分词，这是第一次作业的内容。今天我想讲资源核算，更偏向系统。回想一下，我们主要想做的，是用有限的资源训练出尽可能好的模型。资源可以是算力、内存，有时也包括数据。

**[▶ 01:34](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=94s)**

> But that's not really going to be a limiting factor for us in this class. And our goal is to simply to maximize the computational efficiency of our training. So before you can optimize the computational efficiency, we need to understand the efficiency of a given computation. And for that, we need to understand the compute and memory characteristics.

不过对我们这门课来说，数据算不上主要限制。我们的目标很简单，就是尽量提高训练的计算效率。要优化效率，得先知道一项给定的计算效率如何。为此，我们需要了解它在运算和内存方面的特点。

## 03　70B 模型要训练多少天？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/3)

**[▶ 01:58](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=118s)**

> Just to give you a taste of the type of questions you will hopefully be able to answer by the end of the class, so here's a question. How long would it take to train a 70 billion parameter model on 15 trillion tokens on 1024-- actually, this should be H100. So how do you answer that? Well, there's a formula, which we'll talk about how you can get the number of FLOPs to be 6 times the number of parameters times the number of tokens.

先让你们感受一下，希望学完之后你们能回答什么样的问题。比如，用 1,024 张——这里其实应该写 H100——训练一个 700 亿参数的模型，让它读 15 万亿个 token，要花多久？怎么答呢？有一个公式，后面会讲它的来历。浮点运算次数约为 6 乘以参数个数，再乘以 token 数。

**[▶ 02:26](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=146s)**

> We can look up the spec sheet to see how fast the H100 is. We have this thing which called MFU, which we'll talk about 0.5. Then you can estimate the number of FLOPs that you need that the hardware gives you per day. And then you can compute the number of days. So the number of days is 143.

可以查规格表，看看 H100 有多快。还有一个叫 MFU 的指标，稍后会讲，这里取 0.5。这样就能估算硬件每天能提供多少次浮点运算，再算出需要的天数。这里算出来是 143 天。

## 04　8 张 80 GB 的卡能训练多大模型？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/4)

**[▶ 02:50](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=170s)**

> Here's another question. What's the largest model you can train on H100s using AdamW? So you can look at, well, H100s have 80 gigabytes of each VM memory, the number of bytes per parameter, which is 2 plus 2 plus 4 plus 4.

再问一个问题。用 H100 和 AdamW，最大能训练多大的模型？每张 H100 有 80 GB 显存，每个参数占用的字节数是 2 加 2 加 4 加 4。

**[▶ 03:17](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=197s)**

> We'll explain where that comes from. And then the number of parameters is that you can get is going to be about 53 billion. So there's some caveats here that we don't count the activations which depends on batch size and the sequence length. So this is all very rough back-of-the-envelope calculations. But hopefully by the end of this class you'll understand where these come from.

这些数字怎么来的，我们会解释。这样算出来大概能装下 530 亿个参数。有些前提要注意，我们没算激活值，它跟批大小和序列长度有关。这只是非常粗略的随手估算。希望这节课结束时，你们能明白这些数字的来历。

**[▶ 03:43](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=223s)**

> And the point is not to precisely calculate every single thing, but just get the rough shape of things. OK. So last time I talked about knowledge and what you can take away from this class-- mechanics, which are how things work. So today, that would be pretty straightforward.

重点在于对整体的数量级有个概念，用不着每件事都精确计算。上次我讲过，你能从这门课带走哪些知识。首先是机制，也就是东西怎么运转。今天这部分会相当直观。

**[▶ 04:05](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=245s)**

> The mechanics are just how PyTorch work, how tensors work. It should be fairly-- there's no magic here. The mindset I want to impart on you is that resource accounting is going to be very crucial. And I want everyone to get in the habit whenever you write this line of code, think about the performance characteristics.

机制就是 PyTorch 怎么工作、张量怎么工作。这里没什么魔法。我更想让你们建立一种思维习惯，资源核算非常关键。希望大家以后每写下一行代码，就想想它的性能特点。

**[▶ 04:30](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=270s)**

> And then finally intuitions. Here we're just going to get a sense of the resources, how they're spent. There's going to be no ML magic today. I'll leave that to Tatsu for the next lecture. OK.

最后是直觉。我们会感受一下这些资源是怎么花出去的。今天不讲机器学习的神奇之处，那部分留到下一讲交给 Tatsu。好。

## 05　张量里装的是什么？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/5)

**[▶ 04:43](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=283s)**

> So let's get into things. So let's start bottom up and start building up. So what is at the bottom? At the bottom are tensor. So tensors are the building block of storing everything. If you have parameters gradients, optimizer states, data activation, everything essentially is a tensor. So for example, you can take a look at the DeepSeek 3.2 model.

那我们开始吧。从底层一点点往上搭。最底层是什么？是张量。张量是存放一切的基本单元。参数、梯度、优化器状态、数据、激活值，基本都是张量。举个例子，你可以去看 DeepSeek 3.2 的模型。

**[▶ 05:10](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=310s)**

> And you see that the model itself is a bunch of different tensors. Each tensor has some shapes and also some precision, which I'll talk about later. And so as you know, tensor is subsume vectors, matrices, and can generalize to any number of entities.

你会发现，模型本身就是许多不同的张量。每个张量都有自己的形状和精度，精度我等会儿讲。你们知道，向量、矩阵都属于张量，还可以推广到任意多个维度。

## 06　读懂 FP32 的 32 个比特

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/6)

**[▶ 05:33](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=333s)**

> OK. So let's talk about how much tensors take to store. So it depends on the type of tensor. So in general, we're going to be dealing with tensors that store floating point, but tensors can also store integers and other types.

好，来谈谈存一个张量要多少空间。这取决于张量的类型。通常我们会处理存浮点数的张量，不过张量也能存整数和其他类型。

**[▶ 05:56](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=356s)**

> So for floating point, typically whenever you talk about float, I think the standard people refer to as float what is called float32. So a float32, if you break it down, has 32 bits. One of the bits is a sign, 8 bits are the exponent, which gives you dynamic range.

说到浮点数，平时大家说 float，通常指的是 float32。把 float32 拆开看，一共 32 位。其中 1 位是符号，8 位是指数，指数决定了动态范围。

**[▶ 06:19](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=379s)**

> And the rest is the mantissa or the fraction, which gives you variation. This is also known as fp32 or single precision. And the term single precision comes from the fact that back in the day when you were doing scientific computing, float32 was like a baseline.

剩下的是尾数，或者说小数部分，决定了数值能有多细的变化。这个格式也叫 FP32 或单精度。之所以叫单精度，是因为以前做科学计算时，float32 基本就是基准。

**[▶ 06:42](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=402s)**

> It was just like you would expect if someone gave you a float, you would expect it to be at least single precision. And if you want more precision, then you can get double precision as that's float64. But in deep learning, we're going the other way, because even 32 is a lot. And the types of computations that we want to do don't demand the high precision that some kind of numeric simulations do. OK.

别人给你一个浮点数，你会预期它至少是单精度。如果需要更高的精度，可以用双精度，也就是 float64。深度学习正往另一个方向走，因为连 32 位都挺多了。我们想做的这类计算，用不到某些数值模拟所要求的那么高的精度。好。

## 07　一块权重矩阵占多少显存？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/7)

**[▶ 07:11](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=431s)**

> So before we get to other types, let's just look at float32. So let's construct a 4 by 8 matrix. By default, the type of tensor you create is float32. So if you want something else, you should declare it. And the memory usage is just the number of elements times the element size here, which is 4 bytes for a 32-bit number.

看其他类型之前，先看 float32。构造一个 4 行 8 列的矩阵。默认创建出来的张量是 float32，想用别的类型就要声明。内存占用等于元素个数乘以每个元素的大小。这里一个 32 位的数占 4 字节。

**[▶ 07:36](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=456s)**

> And that's going to be 128 bytes. So just to give you a kind of perspective, so in GPT-3, which is a fairly old model one of the matrix in the feedforward layer is about 2.3 gigabytes. So these tensors can get quite big. And this is not even the biggest one that one can imagine.

所以一共是 128 字节。让大家感受一下规模，GPT-3 已经是个相当老的模型了，它前馈层里单独一个矩阵就有大约 2.3 GB。张量可以非常大，这甚至还远没到你能想象的最大规模。

## 08　FP16 省了一半空间，小数去哪了？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/8)

**[▶ 08:04](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=484s)**

> OK. So since we're interested in efficiency, we want to generally reduce the amount of storage. And we'll see that as you reduce the precision, you actually save memory. And you also save time because operating on 16 bits is going to be faster, let's say, twice as fast, but not always.

既然关心效率，我们一般就想减少存储用量。降低精度确实能省内存，也能省时间，因为做 16 位运算更快。比如说，可能快一倍，不过并不总是这样。

**[▶ 08:31](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=511s)**

> It depends. And then memory, by reducing memory, we'll see later that actually reducing memory can save time as well, which is maybe less obvious. But it will hopefully become clear. So the obvious thing is you say, OK, let's take away half the bits. Now you have float16. So float16 says you have a sign.

这要看情况。后面还会看到，光是减少内存用量本身也能省时间。这一点可能没那么直观，希望一会儿就清楚了。最容易想到的办法是什么？好，把位数砍掉一半。这样就有了 float16。它有一个符号位。

**[▶ 08:54](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=534s)**

> You have only 5 bits of exponent, and then the rest is the mantissa. So float16 is good, except for its dynamic range is poor. So even if you have, let's say, try to construct 1e minus 8 tensor, then that is actually just 0.

指数只剩 5 位，余下的都是尾数。float16 挺好，问题是动态范围比较窄。比如试着创建一个值为 10⁻⁸ 的张量，结果实际上就成了 0。

**[▶ 09:19](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=559s)**

> So you can't really represent very big numbers, and you can't represent very small numbers. And the reason is that this exponent it's only 5 bits of exponent compared to 8. So if you train with fp16, which people did back in the day, you will get instability. You will get underflow. You get overflow. You'll get NaNs. It's pretty challenging.

所以特别大的数和特别小的数都表示不了。原因就是指数只有 5 位，原来有 8 位。早些年大家确实用 FP16 训练过，会遇到不稳定、下溢、上溢，还会出现 NaN。处理起来挺有挑战性。

## 09　BF16 为什么能保留更小的数？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/9)

**[▶ 09:53](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=593s)**

> So bfloat16 was invented. So this was developed in actually 2018 to address this issue. And the observation was that well, let's not compromise on the number of bits. The number of bits is going to be the same as fp16. But we're going to shift some of the bits from the mantissa to the exponent.

于是就有了 bfloat16。它是 2018 年为解决这个问题开发出来的。思路是，总位数别变，仍跟 FP16 一样，但把尾数的几位挪给指数。

**[▶ 10:18](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=618s)**

> So that means it has more dynamic range than float16. And it actually has the same dynamic range as float32. But of course, the resolution is worse because there's no free lunch here. But it turns out that in a lot of deep learning applications, this is well worth the trade-off.

这意味着它比 float16 的动态范围大，实际上和 float32 的动态范围相当。当然，天下没有免费的午餐，分辨率会变差。可是在许多深度学习应用里，这样取舍很值得。

**[▶ 10:40](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=640s)**

> You want the dynamic range to not overflow and underflow. And because things are kind of sloppy and stochastic anyway, you don't need that much resolution. So let me actually skip over this part.

你想要的是有足够的动态范围，别上溢或下溢。反正整个过程本来就带有随机性，也没那么精细，所以不需要那么高的分辨率。这一部分我就先跳过了。

## 10　混合精度怎么分工？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/10)

**[▶ 11:00](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=660s)**

> So OK. So to summarize, what are the implications for training? So you can absolutely train with float32. And if you're training a small model, you probably just-- and you don't want to worry about it, just float32 is fine. But it requires 4 bytes of-- sorry, 4 bytes of memory per float.

好，总结一下，这对训练有什么影响？完全可以用 float32 训练。如果模型很小，又不想操心这些事，用 float32 就行。但它需要 4 个字节的——抱歉，每个浮点数需要 4 字节内存。

**[▶ 11:25](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=685s)**

> And that can take up a lot of memory. And if you train with float16, then that's going to be too risky. So bf16 is the sweet spot. Even bf16 can be risky as well. Maybe [INAUDIBLE] a little bit.

这样会占去大量内存。用 float16 训练，风险又太高。所以比较合适的折中是 BF16。即使用 BF16 也有风险，可能还会有一点［听不清］。

**[▶ 11:49](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=709s)**

> One thing that people have-- has become common practice is to use mixed precision training. And the actually let me-- OK, let me compile this again. I think these are stale. So mixed precision training is where some of the computations use some precision, and for other computations use other precision.

现在很普遍的一种做法叫混合精度训练。等我一下，好，我再编译一次，这些内容好像是旧的。混合精度训练就是说，有些计算用一种精度，另一些计算用另一种精度。

**[▶ 12:18](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=738s)**

> So in general, as a general rule, bf16 is what you would use for parameters, activations, and gradients. And for optimizer states, you would use fp32. And we'll discuss a little bit more about that later. And to do invoke mixed precision training, so PyTorch has an AMP library.

一般有条经验，参数、激活值和梯度用 BF16，优化器状态用 FP32。后面我们会再多讲一点。要启用混合精度训练，PyTorch 有个 AMP 库。

**[▶ 12:40](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=760s)**

> We're not going to talk too much about this, but you basically wrap your code, and PyTorch has-- the library takes care of it automatically for you in the sense that it tries to cast things into a bf16 when it's safe. So, for example, MatMuls are generally safe. But if you try to do exponentiation, then it will try to leave things as fp32.

我们不会深入讲这个库。基本上你把代码包起来，它就会自动替你处理。在安全的情况下，它会尽量把计算转成 BF16。比如矩阵乘法通常就很安全。但如果你做指数运算，它就会尽量保留 FP32。

## 11　FP8 的 E4M3 和 E5M2 怎么读？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/11)

**[▶ 13:06](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=786s)**

> OK. So we could do bf16 I think is probably where this class will end. But if you're feeling very adventurous, you can go farther. So fp8, this was introduced four years ago. It actually has been standardized. So if you look at fp8, there's actually two versions because depending on if you need more dynamic range or more resolution.

好，我想这门课讲精度大概到 BF16 就够了。要是你很有探索精神，还能继续往下。FP8 是四年前推出的，已经标准化了。仔细看会发现它有两个版本，取决于你更需要动态范围还是分辨率。

**[▶ 13:32](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=812s)**

> And there's two versions of them. And so we're not going to talk about that. But NVIDIA has some-- the transformer engine supports fp8.

所以有两种。这里就不展开讲了。NVIDIA 有一些相关支持，它的 Transformer Engine 支持 FP8。

## 12　NVFP4 只有 4 位，如何表示不同量级？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/12)

**[▶ 13:43](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=823s)**

> And most recently, you can actually go down to fp4. So last year, NVIDIA developed nvfp4, and there's only 4 bits per value. So if you just to-- so we're on the same page. 4 bits is not a lot. I can write all the values down on a single line here between minus 6 and 6. So that's not very much precision. Now there's a little bit of a cheat here.

最近甚至可以降到 FP4。去年 NVIDIA 开发出 NVFP4，每个数只有 4 位。为了让大家有共同的概念，4 位真的很少。所有可能的值我一行就能写完，范围在 −6 到 6 之间。精度相当有限。这里其实用了一个小技巧。

**[▶ 14:07](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=847s)**

> Because if you just naively only use these values, you're not going to be able to train very well. So what actually this means is that every value you can have this 4 bits of freedom, but there are blocks. And each block can be scaled up and down accordingly. So you can actually represent more values but you can't represent the full dynamic range for every single value.

直接只用这些值，很难把模型训练好。实际做法是，每个值都有这 4 位的选择空间，但我们会把数值分块。每块都可以按需放大或缩小。这样能表示更多数值，不过同一块里的每个数没法各自独享全部动态范围。

**[▶ 14:35](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=875s)**

> And there is a model released actually this year, the Nemotron 3 Super, which was trained in fp4, which I think is pretty cool. OK. So some of this it's just good to know. And some of this you can't even touch. It's not like you create a tensor and you call it fp-- you can make it fp4.

今年发布了一个模型，叫 Nemotron 3 Super，用 FP4 训练，我觉得挺酷的。好，有些东西知道就行，有些你根本接触不到。并非创建一个张量，指定一下类型，就能让它按 FP4 运行。

**[▶ 14:58](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=898s)**

> A lot of this is done under the hood by NVIDIA's software stack. OK. This was a bit of a long digression, but it's maybe helpful to appreciate that the intricacies of precision here. Any questions before I move on? Yeah. Sorry. It was a question like, when you have a block, you're scaling all those same things in tensor by that block.

很多工作在底层由 NVIDIA 的软件栈完成。好，刚才岔开讲了挺久，或许能帮助你体会精度问题的复杂之处。往下讲之前有问题吗？好，请说。抱歉，是在问分块之后，张量里这一块的所有数是不是一起按同一个比例缩放吗？

**[▶ 15:25](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=925s)**

> So then the ratios of all that will still be in fp4. Yeah. So the question is to just-- [INAUDIBLE] maximum value is to have more specificity. Yeah, so the question is, OK, just to explain the block a bit more. So you have, let's say a block. Within that block, you can vary up within the 4 bits.

那么这些值之间的比例仍然受 FP4 限制。对，所以问题是——［听不清］最大值，以便分得更细。好，问题是想再解释一下分块。假设有一个块，在这个块里面，每个值都能在 4 位允许的范围内变化。

**[▶ 15:47](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=947s)**

> And in addition, all those values can be scaled up and down according to how many bits you're scaling factor is. So if you look at an individual value, you actually get more than 4 bits of dynamic range. But it's just like you can't have this value be way over here and the neighboring value way down here. One question about, what about 1 bits [INAUDIBLE] affect 1 bit [INAUDIBLE]?

此外，所有这些值可以一起放大缩小，能调多大取决于缩放因子占几位。单看一个值，实际获得的动态范围就超过 4 位。但同一块里没法让这个数特别大，紧挨着的数又特别小。有人问，1 位怎么样，［听不清］会影响 1 位［听不清］吗？

**[▶ 16:16](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=976s)**

> Yeah, so there's a lot of training obviously. So maybe this is a good point. So the question is about 1 bit because you can't really go lower than that. So there's a difference between training and inference. So a lot of the low bit stuff, if we talk about-- I think we'll talk about quantization later, is that you train a model on and maybe even bf16.

嗯，这牵涉到训练。这个问题提得好。说到 1 位，基本不能再低了。训练和推理之间有区别。关于低位宽，后面应该还会讲量化。很多做法是在训练时用比如 BF16 的精度。

**[▶ 16:41](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1001s)**

> And then you quantize into, let's say, 1 or 2 bits. And that is much easier than training a 1-bit language model, which I don't think anyone has done. Maybe it's possible, but I don't think anyone has trained anything credible there. OK. Let us go on then.

然后把模型量化到 1 位或 2 位。这比直接训练一个 1 位的语言模型容易多了。我印象里还没人做到后者。也许做得到，但我还没见过特别有说服力的训练结果。好，继续。

## 13　张量现在住在 CPU 还是 GPU？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/13)

**[▶ 17:02](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1022s)**

> So we talked about tensors. And the memory calculus is pretty simple, just the number of elements times however much memory each element takes up. So by default, the tensors you create in PyTorch are going to be on CPU. And of course, you have to-- if you want things to go fast, you want to move them to GPU.

我们刚才讲了张量。内存怎么算很简单，元素个数乘以每个元素占的空间。默认在 PyTorch 里创建的张量位于 CPU 上。想让计算跑得快，当然就得把它们移到 GPU 上去。

**[▶ 17:27](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1047s)**

> And actually, so there's a bit of a-- I have a slight issue with the slides that they were executed on my laptop, which means that I don't have GPU. So some of the code I'll just show but not execute. OK. Let's see. This is maybe not that interesting, but I think everyone knows how to move tensors to GPU.

这里我的课件出了点小问题。课件是在我的笔记本电脑上执行的，也就是说我这里没有 GPU。有些代码我只会展示，不会执行。好，我看看。这可能没那么有意思，大家应该都知道怎么把张量移到 GPU 上。

**[▶ 17:52](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1072s)**

> But just remember to do that. Otherwise you won't get your speed-ups. OK, so we talked about memory of tensors, which is very straightforward. Now let's talk about computing with tensors.

但一定要记得做这一步，否则就得不到加速。好，我们刚才讲了张量的内存，这很直观。现在来谈谈怎样用张量做计算。

## 14　einops 为什么要给维度起名字？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/14)

**[▶ 18:05](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1085s)**

> So before talking about FLOPs accounting for the tensor operations, let's take a little bit of a digression to talk about einops. So how many of you are familiar used einops before? OK. So maybe 2/3. OK. Good. So the motivation behind einops, for those of you who might not be indoctrinated is, it's very easy to mess up.

在给张量运算统计 FLOPs 之前，我们先岔开一下，讲讲 einops。以前了解或用过 einops 的有多少人？好，大概三分之二。不错。对还没接触过它的人，先说说为什么要有 einops。因为维度真的很容易搞错。

**[▶ 18:32](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1112s)**

> Or I find it very confusing to look at code such as this. And you have x and y. And then you have transpose minus 2 and minus 1. And you're trying to figure out what minus 2 and minus 1 is. And so this is maybe the motivation for using variable and names rather than indices.

至少我看到这种代码会觉得很费解。这里有 x 和 y，接着是 transpose，参数为 −2 和 −1。你得想，−2 和 −1 到底指什么？这就是为什么考虑用有名字的变量来代替下标。

**[▶ 19:02](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1142s)**

> So einops is a library for manipulating tensors where the dimensions are named. And this is inspired by Einstein summation notation. There's a nice tutorial which you can go through. I'm just going to cover some of the basics.

einops 是一个用命名维度操作张量的库，灵感来自爱因斯坦求和约定。有一份很好的教程，大家可以去看看。我这里只介绍一些基础用法。

## 15　einsum 中消失的轴去了哪里？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/15)

**[▶ 19:17](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1157s)**

> So basically, the way to think about einsum is a generalized matrix multiplication with good bookkeeping. So here's an example. So I have a matrix 3 by 4. I have a 4 by 3 matrix. And if I do the MatMul, this is actually pretty nice. It's pretty easy to understand.

可以把 einsum 看成一种推广了的矩阵乘法，它把各维度之间的对应关系记得很清楚。举个例子，我有一个 3 行 4 列的矩阵，还有一个 4 行 3 列的矩阵。直接做矩阵乘法就挺好，很容易理解。

**[▶ 19:41](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1181s)**

> In einops, basically you say x has two dimensions, the row and the column, which I'm going to name seq1 and hidden. I'm going to have y. That's a matrix which has also rows and columns, which I'm going to name hidden and seq2. And I'm going to produce tensor or here a matrix, where the dimensions are indexed by seq1 and seq2.

在 einops 里，你说 x 有两个维度，行和列，我给它们取名 seq1 和 hidden。y 也是个有行有列的矩阵，我给它的两维取名 hidden 和 seq2。然后我要生成一个张量，在这里是矩阵，它的两个索引是 seq1 和 seq2。

**[▶ 20:08](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1208s)**

> And anything that is not mentioned here, the hidden gets summed out. So the way this works is I'm going to sum over-- enumerate over all possible values of all the variables that occur here, which are seq1's hidden and seq2. And I'm going to basically index into x, index into y, multiply them and dump them, accumulate them into the result z sub seq1 and seq2.

没在输出里提到的维度，也就是 hidden，会被求和消去。具体怎么做？遍历这里出现的所有变量，seq1、hidden 和 seq2 的全部可能取值。按下标从 x 和 y 分别取出数，相乘，再把乘积累加到结果 z 的第 seq1 行、第 seq2 列。

## 16　注意力为什么要把 K 转置？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/16)

**[▶ 20:43](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1243s)**

> All right. So you say this is-- come on. This is much easier than this, Right OK, let's try a more complicated example. So here's the example I showed before. Now we have a tensor. It's 2 by 3 by 4, another tensor 2 by 3 by 4. And if I were doing things the old way, basically what I'm doing is transposing these last two.

好。你可能要说，这个——拜托，这个明明比那个简单多了，对不对？好，试一个复杂点的例子。就是之前展示过的。现在有两个张量，都是 2×3×4。按原来的方法做，我得把最后两维转置。

**[▶ 21:12](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1272s)**

> And then because at implicitly batches the dimensions that are not the MatMul dimensions, then you get the answer. So you have to reason about this a bit. Einops makes this very clear. It says there's a batch dimension. There's seq1 hidden, seq2 hidden. And I'm just going to produce batch seq1 and seq2.

接着，@ 运算符会把不属于矩阵乘法的那些维度隐式当成批量维，于是就得到了结果。这得琢磨一下。einops 把它写得很清楚，有一个 batch 维，然后分别是 seq1、hidden 和 seq2、hidden。我想得到 batch、seq1 和 seq2。

**[▶ 21:38](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1298s)**

> And notice that there's no transpose because I just-- in some sense I've done the transpose by the naming. If I had hidden and seq2, then it would be no transpose. I always get confused by transposes. And the fact I don't have to think about transposing it makes me happy. OK. So if you want to get fancy, you can say, well, batch-- I'm just going to replace with dot, dot, dot.

注意这里没有 transpose，因为从某种意义上讲，我通过命名已经完成了转置。如果顺序本来就是 hidden、seq2，就不用转置了。我总是搞混转置，不用想这件事让我很开心。想再玩点花样的话，可以把 batch 换成三个点。

**[▶ 22:07](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1327s)**

> And this means that if I had, let's say, rank 10 tensor with eight different batching dimensions, I can just write dot dot, dot without enumerating all of them. And this comes up in language modeling because you might have a batch dimension. You might have a sequence dimension. You might have a head dimension. And you're trying to do this matrix operation for all of them.

这表示即使有一个十维张量，其中八个维度都作为批量维，我也只需写三个点，用不着挨个列出。语言建模经常遇到这种情况，有批次维、序列维，还可能有头的维度。你希望对这些维度的每个组合都做同样的矩阵运算。

**[▶ 22:31](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1351s)**

> And you might not want to have to just worry about this. And the nice thing is that you can write modular code where you can write this dot, dot, dot without worrying about even the shape of the tensor that comes in. All right. So that's eisum which is in the einops library.

你可能不想操心这些细节。好处是你可以写出模块化代码，用省略号，甚至不用关心传进来的张量具体是什么形状。好，这就是 einops 库里的 einsum。

## 17　reduce 怎样把一根轴汇总掉？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/17)

**[▶ 22:55](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1375s)**

> There's a reduce. So this is a generalization of sum, mean, max, and min. So for example, if you have, let's say, this tensor and you want to sum according to dimension of dim minus 1, which means sum along the last dimension here.

还有 reduce，它把 sum、mean、max、min 这些操作推广到同一个接口。假设有这样一个张量，你想按 dim 等于 −1 的维度求和，也就是沿最后一维求和。

**[▶ 23:19](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1399s)**

> So again, I don't like this notation. But what you can do is call reduce. And basically what you say is that there's some batching dimensions. In this case, it would be these first two. And then there's some hidden dimension which doesn't appear on the right side, which means that it gets summed. And here, I put sum, which means that the aggregation reduction operation is sum.

我还是不喜欢这种记号。你可以调用 reduce，告诉它前面有若干批量维，在这个例子里就是头两维。后面有一根 hidden 轴，没有出现在右边，所以它会被汇总。这里我填了 sum，表示使用的归约操作是求和。

**[▶ 23:44](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1424s)**

> But you can replace it with mean or max or min. Yeah. Is there some speed-up to this? This basically reduces to the same type of primitive operations. You can think about it as just sugar. So it should be the same. OK.

还可以换成 mean、max 或 min。嗯？这么做会加速吗？它最终会落到同一类底层运算上。你可以把它理解成语法糖，所以速度应该差不多。好。

## 18　rearrange 怎样拆头再合并？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/18)

**[▶ 24:03](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1443s)**

> So the final thing I'll talk about is rearrange. So this is, I think, a pretty powerful tool. I think it will come up in an assignment once. So sometimes you have a dimension that actually represents two dimensions, and you want to operate on one of them. And the reason this happens is that sometimes you have a matrix and you flatten it.

最后讲讲 rearrange。我觉得它很强大，应该会在一次作业里用到。有时一个维度其实代表两个维度，而你只想操作其中一个。这是怎么发生的？有时你会把一个矩阵压平。

**[▶ 24:25](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1465s)**

> And then you want to maybe unflatten and flatten. So this is the way that it works here. So imagine I have a matrix 3 by 8 but where this dimension, 8 actually represents a 2 by 4 matrix. So I want to multiply that 2 by 4 matrix by this 4 by 4 matrix.

然后你可能想把它拆开，再压回去。具体是这样。假设有个 3×8 的矩阵，其中长度为 8 的那一维，其实代表一块 2×4 的矩阵。我想把这块 2×4 的矩阵和这个 4×4 的矩阵相乘。

**[▶ 24:53](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1493s)**

> So what I'm going to do, actually, is to call rearrange. And what I am doing here is saying, look, this is some number of batch dimensions, which here just corresponds to the first element here. And then here, I use parentheses to say that this h actually represents the product of heads and hidden1, where I have to-- obviously there's multiple ways to decompose this.

我会调用 rearrange。我在这里说，前面有若干批量维，在这个例子里就对应第一维。接着用括号说明，这个 h 实际上等于 heads 乘以 hidden1。显然，分解方式有好几种。

**[▶ 25:22](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1522s)**

> It could be 2 by 4, 4 by 2. So I said the number of heads is 2, which means that hidden1 is 4. And then I can break that up into two dimensions, heads and hidden. OK. So this creates this. So before x looked like this, and now x looks like this.

可以拆成 2×4，也可以拆成 4×2。所以我指定头数为 2，这就意味着 hidden1 是 4。这样就把一维拆成了 heads 和 hidden 两维。好，结果在这儿。原来 x 长这样，现在成了这样。

**[▶ 25:45](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1545s)**

> So I guess this might be a little bit hard to see. So then you can perform your operation transformation on w. And this is what we've seen before where you have just a standard MatMul where there's some number of batching dimensions for x here. And this is hidden times hidden by hidden2.

这里可能有点看不清。然后就可以用 w 做变换了。前面见过，这就是标准的矩阵乘法，x 前面带着一些批量维，最后是 hidden 这一维，乘以 hidden×hidden2 的矩阵。

**[▶ 26:12](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1572s)**

> And then once you've done that transformation, you can rearrange it back. And this is straightforward. You basically look at two dimensions, and then you can group them into one dimension. Yeah. Could you take a two-dimensional thing and shape it into one dimension, aren't there two ways?

变换做完后，可以再用 rearrange 还原。很直观，拿两根轴，把它们合并成一根。嗯？把二维的东西变成一维，岂不是有两种方式？

**[▶ 26:35](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1595s)**

> Like, you can do it row major or column major? Yeah, so the question is if you have a one-dimensional thing and you shift it into-- sorry, you have a two-dimensional thing and you shift it into one-dimensional thing, which way do you do it? Well, the order you do it is specified in the order here. OK. Yeah. So sometimes I find it takes a bit of time to get it used to, but it's well worth it because once you have an einsum, you just think in a different way.

比如按行优先或者按列优先？对，问题是把一维的东西变成——抱歉，把二维的东西变成一维，用哪种顺序？你在这里写下的轴顺序就指定了展开顺序。好。有时我觉得要花点时间才能习惯，但很值得，一旦用上 einsum，思考方式都会变。

**[▶ 27:07](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1627s)**

> And all the transposes and reductions, all that, it's just it becomes more fluid. You have to think through these more bespoke primitives. All right. So OK. We're going to use einops. We'll see a little bit later.

转置、归约之类的操作都会更顺手。那些专门的基础操作原本需要你一个个去琢磨。好，我们会用到 einops，等会儿还会再看到。

## 19　FLOPs 和 FLOP/s 差一个斜线

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/19)

**[▶ 27:27](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1647s)**

> So now let's go return back to the resource accounting question. So I have tensors. We've talked about how they take memory. So how much compute do they take? So the thing we're going to use to measure computation cost is the number of FLOPs. A FLOP is a floating-point operation. And we're going to assume it's a basic operation like addition or multiplication.

现在回到资源核算。我有一些张量，已经讨论过它们占多少内存，那么它们要花多少计算量呢？我们用 FLOPs 的数量衡量计算成本。一个 FLOP 就是一次浮点运算，这里假定是加法、乘法这样的基本运算。

**[▶ 27:50](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1670s)**

> So now there's other things that GPUs can do. But for the most part, we're just going to ignore them because these are the bread and butter, and are going to eat up most of your time. So one thing that is a pet peeve is that if I say the word FLOPs, it's actually ambiguous what I mean. So there's FLOPs, which is saying the number of floating-point operations, usually written FLOPs with a lowercase s.

GPU 还会做别的事，但大部分先忽略，因为这些基本运算是主力，会占去大部分时间。有件事我一直觉得很烦，就是我说 FLOPs 时，听起来有歧义。一种是浮点运算的总次数，通常写作 FLOPs，最后的 s 小写。

**[▶ 28:20](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1700s)**

> This is a measured amount of computation done. And then there's FLOP/s, which is floating-point operations per second. Sometimes it's also very confusing and written as FLOPS with uppercase S, which-- but I'm going to always write /s to make it clear that this is measuring the speed of hardware. So if you go and see that H100s have 800, 989 teraflops, it's the second.

它衡量完成了多少计算。另一种是 FLOP/s，即每秒浮点运算次数。有时也写作 FLOPS，最后的 S 大写，更容易混淆。我会一直写成斜线加 s，明确告诉你这是硬件速度。比如你看到 H100 有八百——989 太次浮点运算每秒，说的就是第二种。

**[▶ 28:46](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1726s)**

> And when I say that GPT-3 took 325 or whatever it is FLOPs, that's the former. So just to get that out of the way.

当我说 GPT-3 训练总共用了 325 还是多少 FLOPs 时，说的就是前一种。先把这个区别讲清楚。

## 20　H100 的峰值为什么要除以 2？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/20)

**[▶ 28:58](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1738s)**

> So just to give you an order of magnitude. So the number of FLOPs when I talk about 1e22 or 23 or 25, these are referring implicitly to the amount of compute or the scale of some of these models. And so if you look at H100s-- if you look at this glossy spec sheet-- actually it's not on this page.

给你们一个数量级的概念。我提到 10²²、10²³ 或 10²⁵ FLOPs 的时候，实际上是在说某些模型花了多少计算量、规模有多大。看一下 H100，翻到这张印得很漂亮的规格表——哎，这页上没有。

**[▶ 29:25](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1765s)**

> OK. Forget it. There is a spec sheet and I'll tell you that for bf16, the number of FLOP/s is 1979. And then you go and you benchmark it, and it's like wait a minute, that's not actually what I'm getting. And then you go read the fine print.

好吧，不找了。规格表上 BF16 的吞吐率那个数字是 1,979。你兴冲冲跑了基准测试，结果发现，等一下，我实际根本没跑到这个数。然后你就去读小字。

**[▶ 29:47](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1787s)**

> And there's a footnote that says this is with sparsity. So sparse matrix and for dense over 2. So you always have to take these numbers divide by 2. So that's why you see these divide by 2. OK. So this allows us to-- just for intuition, so if you have 8 H100s so there's one node for two weeks.

脚注说这个数字包含稀疏加速。那是稀疏矩阵，稠密计算要除以 2。所以遇到这里的这类数字，得除以 2。代码里的除以 2 就是这么来的。再给个直观的例子，假如有 8 张 H100，也就是一个节点，跑两个星期。

**[▶ 30:15](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1815s)**

> That's 8 times the number of seconds per in two weeks. Actually, this looks like it's one week. OK fine. It's one week times the number of FLOPs you get per second. So that's about 5e 21. OK. So this is just of building intuition for the number of FLOPs that certain types of hardware have and how many FLOPs certain types of models require. It's nothing fancy. It's just math and napkin math. OK.

等于 8 乘以两周里的秒数。等等，这里写的好像是一周。好，那就按一周，乘以每秒能完成的浮点运算量。结果大约是 5×10²¹。这个例子是想帮你建立直觉，什么硬件能提供多少运算量，什么模型又需要多少。没什么花哨的，就是算一算，随手估个数。好。

## 21　矩阵乘法的 2BDK 从哪来？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/21)

**[▶ 30:50](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1850s)**

> So now let's do something more mechanical. So suppose you have a linear model. It turns out that a lot of this calculus of counting FLOPs is actually going to be at the core it's like linear MatMuls. So this is actually not without too much loss of generality. So you have n points.

现在做点更具体的。假设有一个线性模型。统计 FLOPs 的许多计算，核心其实就是线性层里的矩阵乘法，所以从这里入手也很有代表性。你有 n 个点。

**[▶ 31:12](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1872s)**

> Each point is d-dimensional. And we're going to map each of these d-dimensional vectors to a k-dimensional output. So B is going to be the number of points. D is the number of dimension, input dimensions, and K is the number of output dimensions. OK. So let's construct some x, which is the data matrix B by D. The weight matrix is D by K.

每个点是 d 维的，我们要把每个 d 维向量映射到 k 维输出。这里 B 表示点的个数，D 是输入维度，K 是输出维度。好，构造数据矩阵 x，大小为 B×D。权重矩阵是 D×K。

**[▶ 31:42](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1902s)**

> And when you do the MatMul, the question is how many FLOPs that is. And it turns out that this is going to be 2 times basically the product of all the three dimensions. And the way to see that is that we have one multiplication for each triple and then also one addition.

做矩阵乘法时，问题是需要多少次浮点运算？答案基本上是三个维度相乘再乘 2。为什么？每一个下标三元组都对应一次乘法和一次加法。

**[▶ 32:11](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1931s)**

> So there's a minus 1, because if you don't have to actually add like in this case D minus 1 times. But let's ignore that. OK. I'll come back to this. If this was a bit fast, I think there's another way to derive this. So what about the FLOPs of other operations?

严格说还有个减 1，因为在这里实际只需要加 D−1 次。先忽略它。好，一会儿会回到这里。如果刚才讲快了，我觉得还有另一种推导方式。那别的操作要多少 FLOPs 呢？

**[▶ 32:34](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1954s)**

> So elementwise operations are just the size of a matrix. I think that's fairly clear. So addition also requires m n FLOPs. So in general, no other operation you'll encounter as expensive as matrix multiplication for large enough matrices. So in general, we're just going to focus on what MatMuls are doing, with important caveat of when we talk about memory. Yeah.

逐元素运算的工作量就是矩阵的大小，这应该很清楚。矩阵相加也要 m×n 次浮点运算。通常矩阵足够大时，你碰到的其他运算都没矩阵乘法这么贵。因此我们主要关注矩阵乘法在做什么。等到讨论内存时，有一个重要的例外。请说。

## 22　前向传播为什么约为 2NT？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/22)

**[▶ 33:00](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=1980s)**

> Just from interest, there are some other algorithms for doing matrix multiplication. Is this only for just doing it normally? So the question is that there are other algorithms of doing matrix multiplication. You mean like sub cubic algorithms? Yes. So in general, that's-- the optimization, the algorithms that people are going to explore for multiple matrix multiplications are going to be much more about how you co-design with the systems, rather than these more asymptotic algorithms.

纯粹出于好奇，矩阵乘法还有其他算法，这个估计是否只适用于普通算法？你是说那些复杂度低于三次方的算法吗？对。一般来说，人们实际探索的矩阵乘法优化，更多集中在如何让算法与计算系统协同设计，较少关注这类渐近复杂度上的改进。

**[▶ 33:32](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2012s)**

> Yeah. Yeah. We're considering additional multiplication in the same way is not possible to do division more efficiently than multiplication. Yeah, so I think the way the hardware is built, the two are basically the same. But yeah, intuitively it seems like I can do addition faster than I do multiplication. But the way the hardware is kind of the same.

嗯，嗯。我们把加法、乘法一样计算，那有没有可能比乘法更高效地做除法？我想按硬件的构造，这两种运算基本一样。直觉上好像做加法应该比乘法快，但在硬件上差不多。

**校注**　这段提问的英文字幕不连贯，回答谈的是加法和乘法。

**[▶ 33:59](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2039s)**

> OK. So you can think about this MatMul as B is the number of data points. And D K is the number of parameters. So remember x is B by D and w is D by K. So another way to think about this formula is that the number of FLOPs in order to do a forward pass of this linear matrix is actually 2 times the number of tokens or data points times the number of parameters.

好。再来看这个矩阵乘法。B 是数据点个数，D×K 是参数个数。记住，x 是 B×D，w 是 D×K。换个角度看，线性层做一次前向所需的 FLOPs，实际上等于 2 乘以 token 数或者数据点个数，再乘以参数量。

**[▶ 34:33](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2073s)**

> So it turns out that this actually generalizes to transformers, which if you remember the 6 times n times d formula, we can see the shape of that forming. OK. So unfortunately these calculations are not going to be very meaningful because I'm doing this on CPU. But I'll just walk through the code here.

这个关系也能推广到 Transformer。如果你还记得 6 乘 N 乘 D 那个公式，现在应该能看出它的雏形了。遗憾的是，我用 CPU 跑，这些测速数字没有太大意义。我还是带你们过一遍代码。

**[▶ 34:58](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2098s)**

> So what we've so far done is measured FLOPs. So this is independent of hardware. It's just like the number of calculations you need to do for your model.

到目前为止，我们计算的是 FLOPs。这个数字与硬件无关，表示模型需要完成多少次计算。

## 23　GPU 计时为什么要等待同步？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/23)

**[▶ 35:12](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2112s)**

> So now the question is, how long does it actually take on hardware? So one way to find out is you just time it. So in this class, I think in the few lectures, we're going to talk more about benchmarking. But here's a little preview. So in general, when you time especially on GPU, you have to call cuda synchronize to make sure that-- because the GPU is running asynchronously, you want to make sure that you have this synchronization point.

现在的问题是，放到实际硬件上需要多久？一种办法就是计时。再过几讲我们会更深入地谈基准测试，先预览一下。一般计时，尤其是在 GPU 上计时时，要调用 CUDA 的 synchronize。因为 GPU 异步工作，你得确保这里有个同步点。

**[▶ 35:46](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2146s)**

> And then you perform the operation. And after operation, then you also have to have the synchronization barrier. If you omit this, you're going to find that wow, your timings are really fast. And that's because this is a non-blocking call. It just returns. And often it's general good practice to try this multiple times and take the average. So the actual FLOPs per second is basically the number of FLOPs you did times the time that you recorded on your hardware.

然后执行运算。运算之后，还得有一个同步屏障。如果漏掉，你会发现，哇，怎么这么快！因为这是非阻塞调用，提交完就返回了。通常最好重复多次再求平均值。然后用所做的 FLOPs 和硬件上记录的时间计算实际吞吐率。

**校注**　字幕这里说的是乘，课上代码第 331 行实际是除以用时。

**[▶ 36:24](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2184s)**

> And so remember, there's also another number, which is the GPU has a spec sheet. Let's see if I can pull it up on this link. I feel like maybe I have the wrong link. I'll have to fix that after class. --that it gives you some number of FLOPs, which was 989 teraflops. And so in general, the number of actual FLOPs per second is going to be different from the promised FLOPs per second.

别忘了，还有一个数来自 GPU 的规格表。我看看这个链接能不能打开。感觉链接可能给错了，下课后得改一下。它给了一个浮点运算速率，之前说的是 989 TFLOP/s。通常，你实测到的每秒速率会跟标称速率不同。

## 24　MFU 和任务管理器里的 GPU 利用率一样吗？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/24)

**[▶ 37:07](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2227s)**

> OK. Oops, sorry. And the way to directly think about the discrepancy is something called Model FLOPs Utilization, or MFU. And the definition of MFU is the actual FLOPs per second divided by the promise of FLOPs per second. And here this is ignoring the communication and other overhead.

好。哦，抱歉。直接刻画这种差距的量叫模型浮点运算利用率，简称 MFU。定义就是实际每秒完成的浮点运算数，除以标称每秒的浮点运算数。这里先不把通信和其他额外工作算进模型运算量。

**[▶ 37:34](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2254s)**

> So you basically take the actual and divide by the promise. So in general, it's rare that you get more than was-- I mean, it's-- yeah, you just never get anything more than what you were promised. Often you get less. And in general, if you get about MFU of 0.5 for modern models, you should be pretty happy with yourself.

基本就是实际值除以标称值。一般来说，很少能超过——我是说，实际上你不可能超过标称峰值，通常还要低一些。对于现代模型，MFU 能到 0.5 左右，你就应该挺满意了。

**[▶ 38:01](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2281s)**

> If you have just like a straight up MatMul, you can get maybe potentially like 80.8 even, but you usually can't get that high. And sometimes if you have really-- something's really wrong, you'll get something like 0.1, which means that you should do something. OK. So whenever you write your model, you can calculate.

如果只是单纯的矩阵乘法，可能能到八成左右，但一般达不到那么高。有时如果哪里真的出了大问题，可能只有 0.1，那就说明该想办法改进了。好，所以你们每次写模型都可以算一下。

**[▶ 38:27](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2307s)**

> You now know how to calculate the MFU through a combination of counting the number of logical FLOPs that your model needs to do, and then looking at the wall clock time and essentially dividing. Yeah. Was there a question over there? Oh. [INAUDIBLE] Yeah.

现在你们知道怎么算 MFU 了。把模型在逻辑上需要完成的 FLOPs 算出来，看看实际经过的时间，做除法。嗯，那边有人想提问吗？哦，［听不清］。好。

**[▶ 38:49](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2329s)**

> So is the promise-- what is the promise FLOPs number? That is in the spec sheet, it is already divided by 2 of the 989 number. And then on top of that, you only get 0.5 of that in general depending on your computation. [INAUDIBLE] you're getting 50% MFU?

那标称值是什么？标称 FLOPs 取哪个数字？就是规格表里那个数已经除以 2 后的 989。在这个基础上，通常实际只能达到它的 0.5，具体取决于你做的计算。［听不清］为什么 MFU 只有 50%？

**[▶ 39:15](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2355s)**

> Yeah, so why are you getting only 50% MFU? Actually, that's a good question. I'll come back to that when we talk about memory bottlenecks. OK. So to summarize here, matrix multiplications dominate generally the computations. And that's by design.

对，为什么只能达到 50%？其实问得很好。讲到内存瓶颈时我会回来解释。先总结一下，通常矩阵乘法占了大部分计算量，这是有意设计的。

**[▶ 39:41](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2381s)**

> And the number of FLOPs per second depends on the hardware. So better hardware leads to more FLOPs and also it depends on the data type. Which means that if you look at the spec sheet, different data types will have different FLOPs. If you try to do float32 nowadays, it's going to be really, really slow because they're not really optimizing for that workload.

每秒浮点运算次数取决于硬件。硬件更好，吞吐率就更高。另外它也取决于数据类型。看规格表你就会发现，不同数据类型对应的数字不同。如今如果你用 float32，会非常慢，因为厂商没有重点针对这种负载做优化。

**[▶ 40:07](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2407s)**

> Whereas now bf16 or fp8 are going to be much faster. And MFU-- now you know what MFU is. It's the actual FLOPs divided by promised FLOPs. All right.

相比之下，现在 BF16 或 FP8 会快得多。至于 MFU，你们现在知道它是什么了，实际吞吐率除以标称吞吐率。好。

## 25　显存容量够，为什么还会慢？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/25)

**[▶ 40:28](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2428s)**

> So to go back to the question of why is MFU 0.5. And to understand that, I'm going to have to introduce this idea of arithmetic intensity. And the reason is that, well, it's not just doing a bunch of MatMuls and then you're done and looking at how long the MatMuls take.

回到刚才的问题，为什么 MFU 是 0.5？要理解这件事，我得引入算术强度这个概念。原因是我们不能只做一堆矩阵乘法，看一看矩阵乘法用时就算完了。

**[▶ 40:50](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2450s)**

> This is my very cartoon version of what hardware looks like. You have high bandwidth memory. And then you have where the compute cores are, the accelerators chips are. And then how do you compute? Well, you have to send your inputs, your matrices-- the tensors are sitting down here-- from the memory to the accelerator.

这是我画的一张非常简化的硬件示意图。这里是高带宽内存，那里是计算核心，是加速器芯片。那么怎么算？输入矩阵、张量都在下边，你得先把它们从内存送到加速器。

**[▶ 41:17](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2477s)**

> You do the computation, and then you send it back. So if you want to measure how long this takes, this depends on two things. One is the accelerator speed, which is what we've talked about just now. But the other thing that matters is the memory bandwidth of your hardware, which we haven't talked about.

做完计算，再把结果送回去。想知道整个过程要多久，就得看两件事。一是加速器的速度，刚讲过。另一件同样重要的是这套硬件的内存带宽，这个我们还没讲。

**[▶ 41:39](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2499s)**

> And if you look at the spec sheet, we talked about how the FLOPs per second was 1979e12 divided by 2. And the bytes per second, which is the memory bandwidth, this is 3.3 terabytes per second. And remember why we were looking at memory, how much things took to store.

看规格表时我们说过，每秒 FLOPs 是 1,979×10¹² 再除以 2。每秒能传输的字节数，也就是内存带宽，大约为每秒 3.3 TB。回想一下，之前为什么要关心内存，为什么算每样东西占多少空间？

**[▶ 42:07](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2527s)**

> It's most obviously that, well, if you have a model that's too big it doesn't fit in your memory, that's not going to be fun. But also it turns out that memory-- you need to move this memory, which takes time. So actually the size of how large things actually influences speed as well.

最显而易见的原因是，模型太大，内存装不下，会很麻烦。但还有一点，这些数据得来回搬，搬运要花时间。所以数据的大小实际上也会影响速度。

## 26　ReLU 只做一次比较，为什么还要等？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/26)

**[▶ 42:27](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2547s)**

> OK. So I'm going to talk through some operations, and I'm going to basically compute how long things are going to take and introduce this idea of arithmetic intensity. OK, so suppose I have a million dimensional vector of bf16. And I'm going to just compute a ReLU on this.

好，我来逐一讲几个运算，估算它们要花多长时间，同时引入算术强度。假设有一个一百万维的 BF16 向量，我只对它做一次 ReLU。

**[▶ 42:49](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2569s)**

> So remember ReLU is just max of x and 0 done elementwise on the entire vector here. So I count two things, one is the number of bytes that were moved. So I have to read x in-- copy it into the accelerators.

记得 ReLU 吧？就是对整个向量里的每个元素分别取 x 和 0 中的较大值。我统计两样东西。第一样是搬了多少字节。得读入 x，把它复制到加速器。

**[▶ 43:14](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2594s)**

> And each of this is going to be 2 because bf16 is 2 bytes per float times n floats. So that's 2n. And then I'm going to write y back. So that's another 2n. OK. So that's the number of bytes that have to be moved. And then how many FLOPs were done? Well, each of these elements, I'm just comparing it with zero, and that's it.

每个 BF16 浮点数占 2 字节，乘以 n 个浮点数，就是 2n。然后把 y 写回，又是 2n。好，这就是需要搬的字节数。做了多少次运算？每个元素只跟 0 比较一次，就这样。

**[▶ 43:38](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2618s)**

> So that's n comparisons. So now I look at the communication time, which is the number of bytes that I needed to move divided by the speed of that movement. And that gives me the time, which is 1e minus 6 seconds.

所以是 n 次比较。再看通信时间，等于要搬的字节数除以搬运速度。算出来大约是 10⁻⁶ 秒。

**[▶ 44:01](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2641s)**

> And what about the computation time? That's the FLOPs divided by FLOPs per second. So that's 1 minus 9. OK. So there's also going to be another important assumption which generally, we try to hold is that we overlap communication and computation. We're going to talk more about that when we talk more deeply about GPUs.

那计算时间呢？FLOPs 除以 FLOP/s，大概是 10⁻⁹ 秒。这里还有个重要假设，也是我们通常希望做到的，让通信和计算重叠进行。以后深入讲 GPU 时还会详细谈。

**[▶ 44:23](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2663s)**

> But the idea is that in this case as we don't sit here waiting for the things to move. As soon as they're there, we start computing them, and then we move them back. So this movement and also the compute is happening at the same time. So mathematically, we're just going to assume that the total time is the max of the two, because we're going to assume that we can perfectly overlap them.

思路是，我们不坐在这里等所有数据搬完。数据一到就开始算，算好再送回去。这样，搬运和计算同时进行。从数学上说，我们暂且假设二者能完美重叠，所以总时间取它们中较大的那个。

**[▶ 44:52](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2692s)**

> In practice, it's not going to be perfectly overlapped. There's going to be some overhead. But this is good enough for now. OK. So the total time, as we see here, is 1e minus 6. OK. So if you ask what is the bottleneck here? So when the communication time is greater than the computation time, then we call it the algorithm memory bound, because you're spending most of your time just waiting for bits to show up.

实际上不会完美重叠，还会有额外开销。但眼下这样估算足够了。这里的总时间就是 10⁻⁶ 秒。瓶颈在哪儿？通信时间比计算时间长，就称这个算法受内存带宽限制，因为大部分时间都花在等数据到达。

**[▶ 45:19](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2719s)**

> And when the computation time is greater and the communication time, that's compute bound, because then you're actually-- your bottleneck is actually doing the compute. And so in this case, what is ReLU? Rectified Linear Unit. Oh, sorry. Is it memory bound or compute bound? Memory bound. Memory bound. Yeah. And it's clear, because the compute is way less than the communication.

计算时间长于通信时间，就叫算力受限，因为瓶颈在真正执行运算。那这里的 ReLU 是什么？修正线性单元。哦，抱歉，我是问它受带宽限制还是算力限制？带宽。对，带宽。很明显，计算花的时间比通信少得多。

## 27　怎么一眼判断算力瓶颈和带宽瓶颈？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/27)

**[▶ 45:53](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2753s)**

> So here's another way to see it. And this is where I'm going to define the intensity. So what is the intensity of an accelerator is essentially how much work can the accelerator do per byte transferred. And for any given accelerator based on the spec sheet, you basically have the FLOPs per second divided by the bytes per second.

换个角度看，现在我要定义强度。加速器的强度，本质上是每传送一字节，硬件能做多少工作。对任何给定的加速器，查一下规格表，用每秒浮点运算次数除以每秒传输的字节数。

**[▶ 46:20](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2780s)**

> So how much useful work can you do per byte that's moved for each 100? That's 295. So that means for every byte of-- you can do 295 floating point operations. So that's an intuitive number to have in your head, about 300.

H100 每搬一字节能做多少有用的工作？295。意思是每个字节对应 295 次浮点运算。心里可以记个大概，差不多 300。

**[▶ 46:43](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2803s)**

> OK. So now the arithmetic intensity of algorithm is how much actual work was done per byte for this workload. And if you look at it for the ReLU computation, it's FLOPs over bytes and it's actually-- so this is actually a quarter, I guess, not half. So the point is that it's very small, 0.25.

好，那算法的算术强度，就是这项工作每传一字节实际做了多少运算。对 ReLU 来说，FLOPs 除以字节数，实际上是——我想应该是四分之一，不是二分之一。重点是它非常小，只有 0.25。

**[▶ 47:07](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2827s)**

> OK. So now we can talk about bottlenecks through the language of intensity. So something is memory bound if the arithmetic intensity is smaller than the accelerator intensity and compute bound if it's greater than accelerator intensity. So these are equivalent. And if you look at the algebra, it's basically you have two fractions. And then you just multiply and divide to-- you basically switch the terms around.

现在可以用强度来描述瓶颈。算术强度小于硬件强度，就是带宽受限。大于硬件强度，就是算力受限。这和之前的判断等价。看看代数式，原本就是两个分数，乘除几下，把各项换个位置就得到了。

**[▶ 47:35](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2855s)**

> OK. So in this case, we're memory bound. So in general, we're going to find ourselves in a situation where we're memory bound because data movement is expensive. And so if you can get higher arithmetic intensity, that's good. So 0.25, if you see that number, if someone tells you arithmetic density is 0.25, you should say, oh, this is really bad.

所以这里受带宽限制。一般而言，由于数据搬运成本高，我们经常会遇到带宽瓶颈。能提高算术强度是件好事。假如有人对你说，算术强度是 0.25，你看到这个数字，就应该意识到，哎，这可很不理想。

**[▶ 48:03](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2883s)**

> Yeah. What's some typical arithmetic intensity for some transformer [INAUDIBLE]? Yeah, so we'll get to that. OK. All right. So OK. So one way to think about increasing arithmetic intensity is that let's just try to do more stuff per unit of byte moved.

嗯，Transformer 里某些［听不清］的算术强度一般是多少？好，我们马上会讲。提高算术强度的一种想法是，每搬一字节，就设法多做点工作。

## 28　GELU 算得更多，耗时也会成倍增加吗？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/28)

**[▶ 48:23](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2903s)**

> So the GELU is another activation. It looks like this, some formula that is more-- doesn't have zeros. And if you do this calculation, the number of bytes are moved back and forth is still 2n plus 2n. And the FLOPs here it's about 20 FLOPs per elementwise scalar operation, so it's 20n.

GELU 是另一个激活函数，长这样，公式更复杂一些，没有那一段全为零的部分。算一下，来回搬的字节数仍是 2n 加 2n。这里每个标量大约做 20 次浮点运算，合起来就是 20n。

**[▶ 48:54](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2934s)**

> So the arithmetic intensity is, let's say, 5. This is a crude estimate. And in this case, are we memory bound or compute bound? Memory bound. Memory bound, because 5 is still smaller than 295, way smaller.

所以算术强度大概是 5。这只是粗略估计。这里是带宽受限还是算力受限？带宽受限。对，因为 5 仍然比 295 小得多。

**[▶ 49:17](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2957s)**

> So even though GELU does a lot of work, more work than ReLU, in the way that things are structured, it's still memory bound. Which means that if you were just computing ReLU and GELU, you think that, well, GELU is so complicated, it must be really expensive. But actually it's exactly the same, because that's not where the bottleneck is.

GELU 做了很多计算，比 ReLU 多，但按照这里的执行方式，它仍受内存带宽限制。单独算 ReLU 和 GELU，你可能想，GELU 这么复杂，一定特别贵。可按这里的分析，两者用时是一样的，因为瓶颈并不在运算这边。

## 29　点积和矩阵乘向量慢在哪里？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/29)

**[▶ 49:46](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=2986s)**

> OK, so now let's look at some linear operations, so dot product. So dot product, you have a vector x. You have a vector w, size n, and you take the dot product. So how many bytes are moved? So you read x, which is 2n; read w, which is 2n; and then you write y, which is a scalar, which is 2. And the number of FLOPs is you do the n multiplications and n minus 1 additions.

好，接下来看几个线性运算。先看点积。有一个向量 x，另一个向量 w，长度都是 n，取它们的点积。搬多少字节？读 x 需要 2n，读 w 需要 2n，写出 y 是一个标量，只要 2 字节。浮点运算有 n 次乘法和 n−1 次加法。

**[▶ 50:13](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3013s)**

> So that's 2n minus 1. OK. So what's the arithmetic intensity? Oh, for this one, it's about half, which is also pretty bad. Which means that-- hopefully you get the idea-- it's memory bound. So what about a matrix vector product?

所以一共 2n−1 次。算术强度是多少？大约是二分之一，也挺差。这就说明，希望大家已经看出来了，它受带宽限制。那矩阵乘向量呢？

**[▶ 50:36](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3036s)**

> So I have this x is a vector. w is an n by n matrix. And you form this product. How many of you think this will be compute bound? How many of you think memory bound? OK. So let's see. So I'm going to read x read, which is 2n; read w, which is 2n squared; and write y, which is 2n.

这里 x 是向量，w 是 n×n 的矩阵，把它们乘起来。觉得会受算力限制的有多少人？觉得受带宽限制呢？好，来算算。读 x 是 2n，读 w 是 2n²，写 y 是 2n。

**[▶ 50:59](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3059s)**

> And there's the number of FLOPs is basically you're doing n dot products. So that's n times the cost of doing a dot product. And the arithmetic intensity is barely, barely higher. So this is also memory bound.

浮点运算方面，基本上就是做 n 次点积，即一次点积的成本乘以 n。算术强度只提高了那么一点点。所以它也受带宽限制。

## 30　矩阵乘矩阵为什么更能用足 GPU？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/30)

**[▶ 51:21](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3081s)**

> OK. So now let's talk about matrix multiplication. So this is where things get interesting. So I have an n by m matrix, another m by n matrix. And I multiply them. And the number of bytes that were moved was 2n squared plus 2n squared. And then I have to write 2n squared bytes back to y.

好，现在讲矩阵乘法，事情开始有意思了。一个 n×m 的矩阵，另一个 m×n 的矩阵，两者相乘。这里读入的数据量是 2n² 加 2n²，然后还要往 y 写回 2n² 字节。

**校注**　代码示例用的是两个 n×n 方阵。

**[▶ 51:43](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3103s)**

> And the number of FLOPs here is n squared dot products. And then what's arithmetic intensity? It's 300. Whew. OK, so 340. And in general, it's roughly n over 3. And intuitively this makes sense because you're sending n squared things, but you're computing n cubed things.

运算量相当于做 n² 次点积。算术强度是多少？三百。呼，好，340。一般来说，大约是 n 除以 3。从直觉上看也合理，你要传 n² 量级的数据，却要做 n³ 量级的运算。

**[▶ 52:10](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3130s)**

> So the number of things you're computing over a number of things you're sending is order n. And this gets better the larger you make the matrices.

所以计算量除以传输量，是 n 这个量级。矩阵做得越大，这个比值就越好。

## 31　为什么训练和逐字生成的速度不同？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/31)

**[▶ 52:19](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3139s)**

> So in general, this is why when you hear people talk about, oh, we need to make large batch sizes or have large matrices, it's exactly this. If you're under the accelerator intensity, making things smaller doesn't actually speed things up. It's all the same. Whereas if you get to a point where you're over this, then you're actually saturating your GPUs.

所以你经常听人说，需要更大的批次或者更大的矩阵，就是这个原因。如果还没到硬件强度的分界线，缩减计算不一定会加速，时间可能还是一样。跨过这条线，才有机会把 GPU 真正用满。

**[▶ 52:47](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3167s)**

> OK. So finally, this is compute bound. OK. So as long as we have large matrices, we're actually pretty good. We're in a compute bound saturating the accelerator. And the question earlier about what about transformers? Well, it turns out we'll see in both your assignment, but also in the next lecture that transformers are essentially big matrix multiplications with some things sprinkled in between.

终于看到算力受限的例子了。好，只要矩阵够大，情况就很好，我们能让加速器饱和。刚才有同学问 Transformer 怎么样。你们在作业里、下一讲里都会看到，Transformer 本质上就是一系列大矩阵乘法，中间穿插一些其他操作。

**[▶ 53:14](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3194s)**

> So that's good news from arithmetic intensity. And this is, by design, transformer is designed in a certain way to have high arithmetic intensity. And one comment here, just to foreshadow the inference lecture, is that matrix vector products is essentially what goes on when you're doing transformer inference. Because inference, you're generating one token at a time.

对算术强度而言，这是个好消息。这样的高算术强度是有意设计出来的。这里顺便预告一下推理那一讲。Transformer 推理时，基本操作常常成了矩阵乘向量，因为生成时一次只产生一个 token。

**[▶ 53:39](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3219s)**

> And so you only get to-- it's like a vector that you're trying to dot product with a matrix. And that's as we saw with memory bound. Whereas at training time, you get this whole sequence and you're processing all at once. OK. So note also that the intensity depends on the precision.

所以你只能拿到一个向量，去和矩阵做点积。刚才看到，这会受带宽限制。训练时却能拿到整个序列，一次处理完。好，还要注意，强度和使用的精度有关。

**[▶ 54:03](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3243s)**

> So by default everything we're doing here is fp16. OK. So also to tie it to the other question about MFU, and the reason you might be getting low MFU is that while you might be doing-- so MFU is a promise FLOPs-- sorry, actual over promise.

这里我们默认都在做 FP16 的计算。好，把它和刚才 MFU 的问题联系起来。你可能得到很低的 MFU，因为——MFU 是标称 FLOPs，抱歉，是实际值除以标称值。

**校注**　本段课件实例使用的是 BF16，同样每个数占 2 字节。

**[▶ 54:28](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3268s)**

> So if you have really large memory bottlenecks, then you're not actually going to get very good throughput, even though you-- the promise is if you didn't have memory bottlenecks, you were just like going through and doing all the computations of your model. OK. Final thing on arithmetic intensity roofline plots.

如果有很严重的内存瓶颈，吞吐率就好不到哪儿去。标称数值对应的是没有内存瓶颈、可以一直执行模型计算的情形。好，关于算术强度，最后要讲屋顶线图。

**[▶ 54:53](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3293s)**

> So there's a nice way to-- yeah. [INAUDIBLE] generally speaking, these models tend to be memory bound, as they say for most of the computation. But yet the accelerators are 50% is not as good. And maybe you get 70, maybe you get 80 that's really good, meaning that the accelerator is outsized compared to memory bandwidth.

有一种很好的办法——嗯，请说。［听不清］通常说这些模型在很多计算中受内存限制。可是加速器的利用率，50% 不太理想，70% 或 80% 就很好了。是不是说明相比内存带宽，加速器的计算能力配得过大了？

**[▶ 55:18](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3318s)**

> Why is it like that? Why do these accelerators-- are just big while they're just idling or waiting for memory? So the question is, could you design maybe accelerators that had better characteristics? Yeah. Maybe when we talk about GPUs and understand a bit more how they work, we can talk about why this is. But if you have an answer, you should tell Jensen. And maybe you can design a better hardware.

为什么会这样？为什么把加速器做得这么强，却让它闲着等内存呢？所以问题是，能不能设计特性更合适的加速器？等我们讲了 GPU、更了解它的工作原理，可以再聊聊原因。要是你已经知道答案，应该告诉 Jensen。也许你能设计出更好的硬件。

## 32　Roofline 图应该从哪儿读？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/32)

**[▶ 55:49](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3349s)**

> OK, so let's visualize the relationship between arithmetic intensity and performance. So this plot basically plots the arithmetic intensity on the x-axis. So every slice here corresponds to a particular, let's say, algorithm. And then we have these lines here. And each of these lines corresponds to, let's say, a particular accelerator.

好，用图看一下算术强度和性能的关系。图的横轴是算术强度，这里的每个横坐标都可以对应某个特定算法。还有这些线，每条线对应一种特定的加速器。

**[▶ 56:13](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3373s)**

> Maybe H100 or B200 or so. And so what this shows is-- and then on the y-axis is the FLOPs per second that are realized. So if your algorithm has low arithmetic intensity, like, ReLU or dot products, you're going to be over here, which means that the FLOPs per second realize is going to be not as high as your peak accelerator.

比如 H100 或 B200。纵轴是实际达到的每秒浮点运算次数。如果算法的算术强度低，比如 ReLU 或点积，你就在这边。这意味着实际每秒完成的运算数达不到加速器的峰值。

**[▶ 56:42](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3402s)**

> And as you increase the memory arithmetic intensity, that's going to-- things are going to be better. You're going to be able to saturate your hardware up until a certain point. And after a certain point your compute bound. And obviously you can't exceed the peak FLOPs. All right.

随着算术强度提高，情况会改善。你会越来越接近用满硬件的那个点。超过一定程度以后，就变成算力受限了。显然，你不能超过浮点运算峰值。好。

## 33　把单个矩阵乘法堆成网络

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/33)

**[▶ 57:05](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3425s)**

> So let's go on here. OK. So now I'm going to go back and talk about memory and compute for the operations that we need in training. So far we've done tensor operations, basically MatMuls. And we saw basically how much memory it took and how much compute it took and the interaction between them.

接着讲。好，我现在要回过头，讨论训练所需的那些操作各自要多少内存和计算量。到目前为止我们做的是张量运算，主要是矩阵乘法。我们看过它需要多少内存、做多少计算，以及二者之间的关系。

**[▶ 57:34](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3454s)**

> So now let's actually think about what it takes to train. So here is our running example here. Actually it's not a linear network, just a deep network. So I'm going to consider a case where I have an input, which is a B by D input, and a number of layers where each layer is a D by D MatMul.

现在认真想想训练需要什么。这是我们一直用的例子。其实它并非线性网络，就是一个深层网络。假设输入是 B×D，然后有若干层，每层用一个 D×D 的权重矩阵做矩阵乘法。

**[▶ 57:59](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3479s)**

> And then that produces some set of preactivations and then element wise ReLU that produces some activations of the first layer. And then this is repeated again and again. And the output is just going to be the same size. So the deep network, I mean, just to see what it looks like in PyTorch, just so it's basically a set of blocks.

这样会产生一组激活前的值，再逐元素做 ReLU，就得到第一层的激活值。接着一层层重复，最后输出的尺寸不变。我们看看这个深层网络用 PyTorch 写出来是什么样子。基本上就是一组模块。

**[▶ 58:25](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3505s)**

> Each block has a weight vector-- sorry, a weight matrix associated with it. And so when you the number of parameters here is D squared times the number of layers L. And when you run the model on the batch of data, what we're doing is we're going through the layers, and each layer we basically apply the linear transformation and then a pointwise ReLU activation. And then we do that for all the layers. So this is hopefully straightforward very simple model. OK.

每个模块都有自己的权重向量，抱歉，是权重矩阵。这里的参数量等于 D 的平方乘以层数 L。把一个批次的数据交给模型时，就依次走过这些层。每层先执行线性变换，再逐点做 ReLU 激活，所有层都这样做。希望这很容易理解，就是个很简单的模型。好。

## 34　调用 backward 后，梯度怎么来的？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/34)

**[▶ 59:10](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3550s)**

> So now let's talk about gradients. So let's use actually even simpler example. So this is just a simple linear model regression. So we have a vector 1, 2, 3, a weight vector 1, 1, 1.

现在来讲梯度。换一个更简单的例子。这就是简单的线性回归模型。我们有个向量 (1, 2, 3)，还有个权重向量 (1, 1, 1)。

**[▶ 59:33](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3573s)**

> And we take the dot product, and we form this MSE loss. OK. And what happens when we take the-- do the backward pass is that each of the variables involved in this computation graph has a gradient that is either set or not set. So the w.grad gets set to 1, 2, 3. So this is just basic mechanics of PyTorch. I think it should be familiar to all of you.

做点积，构造这个均方误差损失。反向传播之后会发生什么？参与这张计算图的每个变量，它的梯度可能被赋值，也可能没有。这里 w.grad 被设成了 (1, 2, 3)。这就是 PyTorch 的基本工作方式，我想大家都应该很熟悉。

## 35　反向传播为什么要保留中间结果？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/35)

**[▶ 60:08](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3608s)**

> So now the question is, how much compute does gradients take? OK. So let's count FLOPs for computing gradients. So let's take a simplified model where you have an x, which is BID and times w1 matrix.

现在的问题是，算梯度需要多少计算量？来数一数需要的 FLOPs。考虑一个简化模型，先拿一个 B×D 的 x 去乘矩阵 w1。

**[▶ 60:33](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3633s)**

> We're going to ignore this ReLU for now just for simplicity times w2, which is the same D by D-- same shape D by D matrix. OK. I'm going to use einsum here for reasons that will become clear. So the first thing you do in this linear network is you take x and you take w1. x is batch by input dimension.

为了简单，暂时忽略 ReLU。然后再乘 w2，它和 w1 形状相同，也是 D×D。这里我会用 einsum，马上就知道为什么了。在线性网络里，第一件事是取 x 和 w1。x 的形状是批大小乘输入维度。

**[▶ 60:55](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3655s)**

> w1 is as in buy out, and you get a batch buy out. And h2 takes h1 and w2, and it's the same story. These are just MatMuls. And then you form a loss. I'm just sending it to some arbitrary just to get a number out. OK. So what happens in the backward pass, I'm going to call these retain gradients for debugging purposes, which you'll see later.

w1 是输入维度乘输出维度，乘完得到批大小乘输出维度。h2 则由 h1 和 w2 得到，道理一样，都只是矩阵乘法。然后构造一个损失。这里随便选了个目标，只是为了得到一个数。好，反向时会怎样？我要调用这些 retain_grad 来保留梯度，方便调试，过会儿你就看到了。

**[▶ 61:23](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3683s)**

> You take the backward pass on the loss. And the question is, how much work did that-- how many floating point operations was that? So let's zoom in on one layer. Let's focus on the second layer here, so this layer. And so the second layer takes h1 and just multiplies it by a matrix w2 to get h2.

对损失做反向传播。问题是这做了多少工作，具体做了多少次浮点运算？放大其中一层来看。我们关注第二层，就是这一层。它接收 h1，乘以矩阵 w2，得到 h2。

**[▶ 61:45](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3705s)**

> And that's it. So if you look at the FLOPs in the forward pass, this is just a MatMul. And we just take the three dimensions, and we multiply them together and bf16. That's 2 bytes. Sorry, that's irrelevant. This is just 2 because it's an addition and a multiplication.

就这么简单。前向的 FLOPs 就是一遍矩阵乘法。取这三个维度，乘起来，再考虑 BF16，那个是两字节——抱歉，这跟字节无关。这里之所以要乘 2，是因为有一次加法和一次乘法。

## 36　用形状推导两个梯度公式

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/36)

**[▶ 62:08](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3728s)**

> So in the backward pass, what does this look like? So in the backward pass, if you remember your chain rule and your backprop algorithm, you have to compute two things. You have to compute the backward message, the gradient of the loss with respect to your input.

那反向传播是什么样？如果还记得链式法则和反向传播算法，你要算两个东西。一个是往前一层传回去的信息，也就是损失对这一层输入的梯度。

**[▶ 62:30](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3750s)**

> And you also have to compute the gradient with respect to your parameters. And what do those gradients look like? This is just by the definition of these-- I guess this is just the chain rule here written in einsum notation. You take the d loss d h2, which is h2 grad.

另一个是损失对参数的梯度。这两个梯度长什么样？按定义来就好。我想这就是把链式法则写成 einsum 记号。先取损失对 h2 的导数，也就是 h2.grad。

**[▶ 62:54](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3774s)**

> That's a batch by Alt matrix, and you multiply it by w2, which is in by out. And then that gives you h1 grad, which is d loss d h1 and which is batch n.

它是一个 batch×out 的矩阵。再和形状为 in×out 的 w2 相乘求和，就得到 h1.grad，也就是损失对 h1 的导数，形状是 batch×in。

**[▶ 63:16](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3796s)**

> So I always get this confused whenever if you see-- learn calculus, there's like, one of them has a transpose, and I forget which order to put them in. And einsum I think makes it very clear, because you can remember even just looking at the scalar case that it has to look like h1 grad is h2 grad times w2. And the only question is, how do you index things?

我老会弄混这一点。学微积分的时候，其中有一个矩阵要转置，我总忘记乘法顺序。einsum 写得很清楚。即便只想一下标量的情况，也能记住 h1.grad 应该等于 h2.grad 乘以 w2。剩下的问题只是哪几个下标相配。

**[▶ 63:40](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3820s)**

> And you index things by basically looking at the shape of these-- and the named dimensions. And in this case, it's just a matrix multiplication where you are summing over the output dimension. And when you do that, we can check that. So h1.grad was the thing that was computed by loss.backward. And this is actually indeed the same thing that I wrote out here just as a sanity check.

看它们的形状和命名维度就能写出下标。这个例子里就是沿输出维度求和的矩阵乘法。算完可以检查一下，h1.grad 是 loss.backward 算出来的。它跟我这里写的结果确实相同，做个基本校验。

**[▶ 64:07](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3847s)**

> So the other thing you have to compute is w, the gradient with respect to the parameters. And that's d loss d h2 times h1. So it's the same kind of backward message that's coming back but multiplying with the other thing that you're not taking the gradient with respect to. And you just write out the dimensions.

另一件要算的是 w，也就是损失对参数的梯度。它是损失对 h2 的导数乘以 h1。从后面传回来的还是同一份信息，只是这次要乘上另一个量，也就是你没有对它求导的那个量。把维度写出来就行。

**[▶ 64:30](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3870s)**

> And in this case, you're summing over the batch dimension. But the nice thing is that if you just look at this, we know how expensive this is. The number of FLOPs is essentially the product of all the dimensions. It doesn't matter which ones you're batching or not.

这次沿批次维求和。妙就妙在，只要看看这个表达式，就知道计算代价。浮点运算次数基本上正比于所有维度大小的乘积，具体哪些维度用来做批处理并不重要。

**[▶ 64:55](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3895s)**

> It's basically you enumerate over the i, j, k, and you aggregate. The way that you aggregate is different, but the FLOPs is the same.

本质上就是枚举 i、j、k，再做汇总。汇总方式变了，FLOPs 没变。

## 37　终于能解释训练公式 6NT

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/37)

**[▶ 65:05](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3905s)**

> OK. So notice that the backward pass is exactly twice as expensive as the forward pass. And this is because you have to take-- compute two gradients, one with respect to the parameters for each parameter, and then one with respect to the input, the other thing that's not the parameter.

好，注意看，反向传播的计算成本正好是前向的两倍。因为要算两个梯度，一份是对每个参数的梯度，另一份是对输入的梯度，也就是乘法里除了参数之外的那个量。

**[▶ 65:27](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3927s)**

> Maybe I'll pause. Any questions about that. OK. So now that was just for w2. And you just need to apply this to all the parameters in the network. And you put it all together, you will see that for this network, the forward pass is 2 times the number of data points, which is b times the number of parameters FLOPs.

我停一下。这里有问题吗？好。刚才我们只算了 w2。接下来对网络中的所有参数做同样的事。合起来看，这个网络做一遍前向需要的 FLOPs 就是 2 乘以数据点个数 B，再乘以参数个数。

**[▶ 65:59](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3959s)**

> And the backward pass is twice of that, which is 4 times the number of data points times the number of parameters FLOPs. And so the grand total is 2 plus 4 is 6 and 6 times the number of data points and parameters. So this is where the 6 nd comes from that you might have seen in various places. It's just by counting forward and backward.

反向是前向的两倍，也就是 4 乘以数据点个数，再乘以参数个数。总共 2 加 4 等于 6，所以就是 6 乘数据点个数乘参数量。你可能在许多地方见过 6ND，这就是它的来历。把前向、反向分别数一遍就出来了。

**[▶ 66:24](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=3984s)**

> So we did this for just these deep networks. But it turns out that this is actually a good approximation for transformers as well-- as long as the context length isn't too large. If the context length is too large, then you get the context length squared, and that's more FLOPs that isn't in this kind of accounting. OK. So let's talk a bit about-- so now we have gradients.

我们刚才只给这类深层网络算了一遍。实际上，只要上下文不太长，对 Transformer 这也是个很好的近似。上下文过长时，会出现与上下文长度平方成正比的工作量，那部分 FLOPs 没算进来。好，接着说——现在我们有梯度了。

## 38　优化器为什么也要占显存？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/38)

**[▶ 66:52](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4012s)**

> Now we have to-- the other piece when you do training is we have to do optimization. So here's our deep network. Just so that I'm not just giving you what's in assignment 1, I'm going to use the AdaGrad optimizer, which this from-- this is from 2011. This is predates Adam. It's where you can think about it as somewhere in between SGD and Adam.

训练还要做另一件事，就是优化。这里是我们的深层网络。为了不直接把第一次作业的内容都讲给你们，我用 AdaGrad 来举例。它是 2011 年的，比 Adam 还早。可以把它看成介于 SGD 和 Adam 之间的东西。

**[▶ 67:18](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4038s)**

> And basically it's SGD where you look at the second moments of the gradient. Momentum is what you look at the first moment gradients. And Adam is where combine the two of them. I'm not going to have time to go into the optimizer details here, since we're focusing mostly on the usage.

它基本上是在 SGD 的基础上考虑了梯度的二阶矩。动量看的是梯度的一阶矩。Adam 把两者结合在一起。这里没有时间深入讲优化器细节，我们主要看它怎样使用资源。

**[▶ 67:42](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4062s)**

> So we can define an optimizer. And when you compute the gradients and you compute the gradients and then when you take an optimizer step, if you're defining a new optimizer, so in the assignment 1, you're going to implement Adam.

我们可以定义一个优化器。等你把梯度算完，再执行一次优化器更新。假如你自己定义一个新优化器——第一次作业里，你们要实现 Adam。

**[▶ 68:06](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4086s)**

> For each of the parameter groups which are, in this case w1 or w2, we look at-- there's something called optimizer state, which is of storage that you can-- the optimizer uses while it's running. And what we're computing in AdaGrad is something-- is the squared gradients, the sum of the squared gradients.

对每个参数组，这里比如 w1 或 w2，我们要看一种叫优化器状态的东西。它是优化器运行过程中使用的存储。AdaGrad 计算的是梯度的平方，更准确地说，是历次梯度平方的累加和。

**[▶ 68:36](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4116s)**

> So here we're getting it from the optimizer state. We're updating it with the current gradient, and we're storing it back. And then after you update the g2, then you update the parameters. So in AdaGrad, it's you basically divide by the square root of the average gradient squared or sum of gradient squared, rather. OK. So let's see.

这里先从优化器状态里取出它，用当前梯度更新，然后存回去。更新完 g2 才更新参数。AdaGrad 基本就是把梯度除以梯度平方平均值的平方根，准确说，是平方和的平方根。好，我们看一下。

## 39　怎样列一张不会重复计费的显存表？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/39)

**[▶ 69:06](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4146s)**

> So I'm actually going to maybe skip the training loop. Actually, wait. Hold on. I think I actually skipped something I didn't mean to. OK. So that was the optimizer state, and now let's look at how much memory the optimizer is using. Or in general what is the memory usage?

我想也许可以跳过训练循环。等等，先停一下。好像不小心跳过了一段不该跳的内容。好，刚才讲的是优化器状态，现在看看优化器用了多少内存。或者更一般地说，整个训练占多少内存？

**[▶ 69:29](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4169s)**

> So for parameters in this network, there's D squared parameters per each of the L layers. And each parameter takes 2 bytes if we're storing it in fp16. So that's the number of parameters. Activations-- this is 2 times-- which is for bf16 batch times D times the number of layers.

这个网络有 L 层，每一层有 D² 个参数。如果用 FP16 存，每个参数需要 2 字节。这是参数那一项。激活值呢？BF16 每个数占 2 字节，所以是 2 乘以批大小，再乘 D，再乘层数。

**[▶ 69:55](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4195s)**

> For every layer you have activation. You have gradients which is basically a copy of all the parameters. And this is also bf16. And the optimizer state is for every-- actually this should be the-- I think this should be-- sorry, I'll fix this. This is a typo. This should be the number of parameters, not parameter memory. And this should be number of parameters, so number of parameters times 2, and then this is 4 times the number of parameters.

每一层都有激活值。梯度的规模基本相当于把所有参数再复制一份，这里也是 BF16。优化器状态这儿——其实这里应该是，我想应该是——抱歉，之后我来改，这是笔误。这里应该是参数个数，而不是参数占用的内存。这里也应该用参数个数。所以一项是参数个数乘 2，另一项是参数个数乘 4。

**[▶ 70:24](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4224s)**

> And the reason for this is that it's customary to use fp32 for the optimizer states for stability reasons. Obviously people have tried using bf16. And what ends up happening is that you're taking squares, and you're averaging multiple steps, and it doesn't-- it's not very stable. And for AdaGrad, it's here-- we have 4 bytes per parameter for storing the optimizer state.

这么算的原因是，出于数值稳定性的考虑，惯例是用 FP32 存优化器状态。显然也有人试过 BF16。可你要做平方，又要跨多个步骤求平均，结果不太稳定。这里 AdaGrad 存优化器状态，每个参数用 4 字节。

**[▶ 70:50](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4250s)**

> Adam-- you store the first order bit and the second order moments, so that's 8 bytes. So if you think about the optimizer states is actually a lot of the memory used. One note is that remember memory serves two purposes. One is how much-- you have to store this thing in your HBM.

Adam 要存一阶矩和二阶矩，所以是 8 字节。想想看，优化器状态其实占了很大一部分内存。提醒一下，内存有两方面的作用。其一，你必须把这些东西放进高带宽内存 HBM。

**[▶ 71:12](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4272s)**

> But the other thing is that it has to be shipped to the accelerators. And in general, the optimizer state is not really the bottleneck for compute. So the amount of memory here is not really so important for performance in terms of speed, but it means that you can't fit large models in your memory.

其二，它们还得送到加速器。通常优化器状态并不是计算速度上的瓶颈。所以这里的内存用量对运行速度影响没那么大，却会让你没法在内存里放下更大的模型。

**[▶ 71:42](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4302s)**

> OK. So to put it together, as we mentioned, the number of parameters here is D times D times L, and the number of FLOPs is D times number of tokens or number of data points times number of parameters. So for transformers, this is going to be a bit more complicated. But you're going to do that in assignment 1. And you do it more carefully. OK.

好，把各项合起来。说过了，参数个数是 D×D×L，FLOPs 是一个系数乘 token 数或数据点个数，再乘参数量。对 Transformer 来说会更复杂一些。你们会在第一次作业里更仔细地算。好。

**校注**　英文字幕把系数记作 D，课堂代码第 665 行写的是 6。

## 40　串起来看一次完整的参数更新

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/40)

**[▶ 72:04](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4324s)**

> I'm going to skip the training loop. This is just a general review. Two things I want to quickly touch on before we conclude. One is that as we see, memory does have an important effect both on the ability to store large models, but also sometimes on your speed. And so in general, you want to reduce your memory usage. So there's two things that people typically do.

我会跳过训练循环，这只是一般性的复习。结束前想快速提两件事。刚才我们看到，内存既影响能否存下大模型，有时也影响速度。所以通常希望减少内存用量。大家常用两种办法。

## 41　显存一次只放得下 256 条，怎么训练 1,024 条？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/41)

**[▶ 72:30](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4350s)**

> One is gradient accumulation. So in general, you want to use batch sizes that are large enough to improve stability up to a critical batch size, which Tatsu will talk about later. And as we saw that activation memory scales with batch size. So you might want to run out of memory at some point if you have two large batch sizes.

一种是梯度累积。通常，希望批次够大，可以提高稳定性，直到达到某个临界批大小。Tatsu 后面会讲这个。刚才也看到了，激活占用随批大小一起增长。如果批次太大，到某个点就会用光内存。

**[▶ 72:54](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4374s)**

> So gradient accumulation says, well, you compute. You have these micro batches, and you compute the gradient on the micro batches. And then you just accumulate the gradients. You don't zero out the gradients. And every batch size over microbatch size steps, you update the parameters and zero out the gradients. OK, so this is actually a very simple code change which allows you to save on compute.

梯度累积的做法是，先划分出微批次，分别在微批次上计算梯度。接着把梯度累积起来，中间不要清零。每经过完整批大小除以微批大小那么多步，就更新一次参数，再清空梯度。好，代码只需很简单的改动，就能节省计算。

**校注**　英文字幕如此。这里直接节省的主要是激活的峰值显存。

## 42　激活检查点到底省了什么？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/42)

**[▶ 73:19](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4399s)**

> So the other thing I'll quickly mention is activation checkpointing. So in training, we need to store in general the activations of all the layers. This is done by default. Actually, interestingly, for inference we don't need to compute the gradient, so we only need to store the current layer's activations. But for training, the memory usage is B times D times 2 times L.

另一件我快速提一下的是激活检查点。训练时，通常得保存所有层的激活值，默认就是这样做的。有意思的是，推理不用计算梯度，所以只需要当前层的激活值。训练时，这一项的内存占用是 B×D×2×L。

**[▶ 73:52](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4432s)**

> And the question is, can you reduce this? So activation checkpointing, also known as gradient checkpointing or rematerialization-- the key idea here is that in the forward pass, you just keep activations for only a subset of the layers. And in the backward pass, you recompute the missing activations from the last checkpoint. That's why it's called checkpointing. And this is a general trick that you see in systems which is trading off.

问题是，能减少它吗？激活检查点，也叫梯度检查点或重新物化，核心思路是前向时只保留部分层的激活值。反向时，从上一个检查点出发，重新算出缺失的激活值。这就是它叫检查点的原因。系统里经常看到这样的取舍。

**[▶ 74:19](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4459s)**

> If you want to reduce memory, you can just recompute things. So here we're going to define this to operationalize this. This is actually fairly easy. Actually, I didn't-- OK, maybe I didn't see the-- OK, so basically what you do here is you have the same model, except for you just add Torch utils at checkpoint on a layer.

想减少内存用量，就可以把一些东西重算一遍。这里我们把它具体实现一下。其实很容易。我好像没——好，也许刚才没看到——基本上，你保留同一个模型，只给其中一层加上 torch.utils.checkpoint。

**[▶ 74:47](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4487s)**

> So that means do this computation, but don't store any of the intermediate activations. Only store what is needed. So this means that if you store all the activations, remember in your deep network, you have the thing that's pre the ReLU and the thing that's after the ReLU right.

意思是照常做这次计算，但中间产生的激活值不要全都存下来，只存必要的部分。回忆一下，如果存全部激活值，深层网络里有进入 ReLU 之前的值，也有经过 ReLU 之后的值，对吧？

**[▶ 75:10](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4510s)**

> So that's a lot of storage. And instead if you do activation checkpointing on those blocks where each block has a linear and ReLU, you don't store the pre ReLU, and you save basically half. You can get away with half the memory. And then when you're doing the backward pass, you need g3, but you can compute g3 easily from h2. OK.

这就占了很多空间。如果对每个包含线性层和 ReLU 的模块做激活检查点，就不需要存 ReLU 之前的值，基本上能省一半。用一半内存就能完成。等反向传播需要 g3 时，很容易从 h2 再算出 g3。好。

## 43　检查点隔几层存一次？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/43)

**[▶ 75:33](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4533s)**

> You can go further than this. You can say, well, I can store all the layers, but in the extreme case, I can just store no layers. And so that will be maximally memory efficient. The only thing is that the compute is going to be L squared. Because for every one of these layers, you have to start from the beginning.

还能继续往下想。可以存所有层，在另一个极端也可以一层都不存。这样内存用得最省，代价是计算量会变成 L 的平方。因为对每一层，都得从最开始算起。

**[▶ 75:57](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4557s)**

> And maybe a sweet spot is if you store the checkpoints at square root L layers, that means your activation memory is square root of L, and your recomputation overhead is also square root of L. So that's balanced. OK.

一个比较合适的折中，也许是每隔 √L 层保留一个检查点。这样激活内存是 √L，重算开销也是 √L，两边得到平衡。好。

**校注**　这里要区分单段重算长度和全部段的总工作量，参见第 43 页中文补充。

## 44　遇到新模型，先问哪四个问题？

[本节代码与知识点](https://zhifeng110.github.io/#/cs336/02/44)

**[▶ 76:16](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4576s)**

> So to summarize this lecture, everything is operating on tensors-- parameters, gradients, activations, optimization states, data. We introduced this einops, which hopefully you guys can embrace as a way to think about tensor operations. 6 times number of data points times number of parameters is a formula which now we have demystified as the number of FLOPs per-- for training step.

总结一下这节课。一切都在对张量做运算，参数、梯度、激活值、优化器状态、数据都是张量。我们介绍了 einops，希望大家能接受这种思考张量运算的方式。6 乘数据点数量乘参数量这个公式，现在已经弄明白了，它表示一次训练步骤的浮点运算次数。

**[▶ 76:41](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4601s)**

> And actually if this is training step, this should be batch size. And then we talked about arithmetic intensity and roofline analysis, which allows us to diagnose whether a computation is memory bound or compute bound. Matrix multiplications are compute bound. Basically everything else is memory bound. And then finally, gradient accumulation, activation, checkpointing are ways to reduce the memory.

其实如果说的是单个训练步骤，这里的数据点数就应该取批大小。然后我们讲了算术强度和屋顶线分析，它们能帮我们判断一项计算是受内存带宽限制还是受算力限制。矩阵乘法受算力限制，其他操作基本受带宽限制。最后，梯度累积和激活检查点是降低内存用量的两种方法。

**[▶ 77:07](https://www.youtube.com/watch?v=kuYAsz7zspQ&t=4627s)**

> And by reducing the memory, that allows you to use bigger batch sizes. OK. So that's it for today's lecture. So next week, Tatsu will talk about architectures.

把内存占用降下来，就能用更大的批次。好，今天的课就到这里。下周 Tatsu 会讲模型架构。
