const notes = {
 "lectures": [
  {
   "num": "01",
   "label": "课程概览与分词",
   "title": "课程概览与分词",
   "video": "https://www.youtube.com/watch?v=JuoVZkPBiKk",
   "slide": "https://cs336.stanford.edu/lectures/?trace=lecture_01",
   "teacher": "Percy Liang",
   "heading": "语言模型在学什么？",
   "intro": "<p>语言模型训练的基本任务是给前缀预测下一个 token。训练时，序列 <code>[x₀, x₁, x₂, x₃]</code> 切成输入 <code>[x₀, x₁, x₂]</code> 和监督标签 <code>[x₁, x₂, x₃]</code>。模型为每个位置输出一整个词表的分数。文本怎样变成 token，决定了模型看到的序列长度、词表大小和训练数据的计量方式。</p>\n",
   "body": "<p>字节级 BPE 先把文本转成 UTF‑8 字节，用 256 种基础字节覆盖任意合法文本，再反复统计相邻 token 对，把高频的对合并为新 token。训练产物包括字节序列到 ID 的映射与有序合并表。编码时通常先根据预分词规则切开文本，按已学到的合并优先级处理每个片段，并单独处理约定的特殊 token。解码时先把所有 token 对应的字节拼回来，再做 UTF‑8 解码。单个 token 的字节可能只是一个汉字的前半段。</p>\n",
   "demo": "<p>两条玩具序列分别为 <code>low</code> 和 <code>lower</code>，都先按单字节拆开。若并列时先选 <code>l+o</code>，二者分别变成 <code>[lo,w]</code> 与 <code>[lo,w,e,r]</code>。再合并 <code>lo+w</code>，两条序列从共 8 个 token 降为 4 个。真实分词器还要固定并列处理、空格和预分词规则，否则同一份数据可能训练出不同的词表。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>上下文上限写的是 token。英文、中文、代码在同一词表下的压缩表现可以不同，因此“8K 上下文”没有固定的字数换算。扩大词表有机会缩短序列，但也会扩大嵌入表与输出层。A1 先测文本往返和特殊 token，再考虑让训练算法跑得更快。</p>\n",
   "quiz": "<p>手头有两个分词器，读同一个中文文件得到 600 和 850 个 token。除了 token 数，还应检查哪两件事？</p>\n",
   "source": "<p>原课件定位　<code>tokenization_examples</code>、<code>train_bpe</code>、<code>merge</code>。<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_01\">官方交互讲义</a></p>\n",
   "answer": "<p>检查解码能否还原输入，以及空格、特殊 token、乱码和不同语言的处理是否符合预期。</p>\n"
  },
  {
   "num": "02",
   "label": "PyTorch 与资源核算",
   "title": "PyTorch、einops 与资源核算",
   "video": "https://www.youtube.com/watch?v=kuYAsz7zspQ",
   "slide": "https://cs336.stanford.edu/lectures/?trace=lecture_02_recording",
   "teacher": "Percy Liang",
   "heading": "从张量形状估算计算量",
   "intro": "<p>先用形状追踪张量。批量序列用 <code>[B,T,D]</code> 表示，线性层权重若存成 <code>[O,D]</code>，输出就是 <code>[B,T,O]</code>。在 einops 中可把缩并维写在式子里，例如 <code>einsum(x, w, &quot;b t d, o d -&gt; b t o&quot;)</code>。每个输出元素有约 D 次乘法与 D 次加法，所以前向约需 <code>2×B×T×D×O</code> FLOPs。若输入和权重都需要梯度，线性层完整训练约是前向的三倍。以参数矩阵乘法为主的稠密模型粗估为 <code>6×N×D_tokens</code>，长序列注意力和激活重算会让估计偏离实测。</p>\n",
   "body": "<p>显存要分开算权重、梯度、优化器状态、激活和临时缓冲。BF16 与 FP16 都占 2 字节，BF16 保留与 FP32 相同的指数位宽，但有效精度较低。混合精度通常按算子选择输入、累加和保存精度。梯度累积用多个微批次凑出一次参数更新，等大小微批次的平均损失通常还要除以累积步数。激活检查点在反向时补算部分前向，换取显存。</p>\n",
   "demo": "<p>1B 参数若使用 BF16 权重和梯度，二者各约 2 GB。若再保存两个 FP32 Adam 状态，它们共 8 GB。若有 FP32 主权重，再加 4 GB。此配置合计约 16 GB，尚未计激活或运行时缓冲。同为 AdamW，状态与参数的实际 dtype 会改变账单。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>同一个程序可能在短序列时受权重限制，在长序列时受激活限制。发现显存告急，先测峰值和各项体积。缩微批次与开检查点主要缓解激活压力，分片参数和优化器状态属于第 8 讲的办法。</p>\n",
   "quiz": "<p>批量 token 数为 128，线性层为 1024 → 4096。一次前向约多少 FLOPs？</p>\n",
   "source": "<p>原课件定位　<code>tensors_memory</code>、<code>tensor_operations_flops</code>、<code>arithmetic_intensity</code>、<code>activation_checkpointing</code>。<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02\">官方交互讲义</a></p>\n",
   "answer": "<p>约 <code>2×128×1024×4096 = 1,073,741,824</code>，即 1.07 GFLOPs。</p>\n"
  },
  {
   "num": "03",
   "label": "Transformer 架构",
   "title": "Transformer 架构与超参数",
   "video": "https://www.youtube.com/watch?v=lVynu4bo1rY",
   "slide": "https://github.com/stanford-cs336/lectures/blob/main/lecture_03.pdf",
   "teacher": "Tatsunori Hashimoto",
   "heading": "解码器如何处理上下文？",
   "intro": "<p>现代 decoder-only Transformer 通常交替堆叠因果注意力和前馈层，每层都有残差连接。训练用因果遮罩让位置 t 只读取位置不晚于 t 的 K/V。注意力先将 QK 转成分数，再除以头维度的平方根，屏蔽未来位置后沿键位置做 softmax，最后按权重汇总 V。残差允许每层只学习对当前表示的增量。Pre-Norm 把归一化放在子层输入处，有利于梯度沿残差路径传递。</p>\n",
   "body": "<p>RMSNorm 用 <code>x / sqrt(mean(x²)+ε)</code> 缩放后再乘可学习参数。LayerNorm 还会减去均值。SwiGLU 先得到两条投影，将一条做 SiLU 门控后逐元素乘上另一条，再投影回模型维度。RoPE 将每对 Q/K 通道按位置旋转，点积由两位置的相对旋转关系决定。GQA 让多个 Q 头共享一组 K/V 头，常用来降低解码缓存。</p>\n",
   "demo": "<p>d 是模型宽度，普通双矩阵 FFN 的中间层若为 4d，矩阵参数约为 <code>8d²</code>。带门控的 FFN 有三个矩阵，若想维持相近参数量，中间层可取约 <code>8d/3</code>，再按硬件与分片要求取整。这解释了为什么不能直接把普通 FFN 的 4 倍宽度抄到 SwiGLU。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>在 PyTorch 写注意力时先用小张量打印 causal mask。若把 softmax 轴设错，形状可能完全正确，训练损失也可能下降，但每个 query 的注意力权重不再沿键归一。测试应包含未来 token 变化不影响更早位置输出的检查。</p>\n",
   "quiz": "<p>32 个 Q 头、8 个 K/V 头，其余条件相同。缓存量是 32 个 K/V 头方案的多少？</p>\n",
   "source": "<p>原课件定位　第 4 页现代变体，第 10 页 Pre/Post-Norm，第 22 页门控，第 31—34 页 RoPE，第 58 页 GQA/MQA。<a rel=\"noopener\" target=\"_blank\" href=\"https://github.com/stanford-cs336/lectures/blob/de53a9f979a6ee35f7d13a5e1aadee5ea1afc58e/lecture_03.pdf\">原版 PDF</a></p>\n",
   "answer": "<p>四分之一。Q 头保持不变，缓存按 K/V 头计。</p>\n"
  },
  {
   "num": "04",
   "label": "长上下文与 MoE",
   "title": "长上下文与混合专家 MoE",
   "video": "https://www.youtube.com/watch?v=cKSwj_qZ8Jg",
   "slide": "https://github.com/stanford-cs336/lectures/blob/main/lecture_04.pdf",
   "teacher": "Tatsunori Hashimoto",
   "heading": "长序列与稀疏计算",
   "intro": "<p>全注意力需要每个位置与所有可见历史交互，长度为 T 时，注意力打分通常有平方级成本。滑窗把部分层的可见范围缩到最近 W 个位置，使对应层接近 <code>T×W</code> 次配对。全局层可以补充远距离访问。线性注意力用可重排或可递推的聚合形式降低增长速度。例如对不含 softmax 的点积注意力，<code>(QKᵀ)V = Q(KᵀV)</code>。因果情形可用随时间更新的累积状态。但 softmax 依赖每个 query 的归一化，不能直接套这个等式。</p>\n",
   "body": "<p>MoE 主要改的是 FFN。路由器给每个 token 选 top-k 个专家，执行相应专家后按权重聚合。它可以让总参数增长，而每 token 只激活部分专家。并行系统需要先把 token 发给拥有相应专家的设备，算完再收回。负载不均会使某些专家拥堵，常用负载均衡约束、路由偏置或容量策略。激活参数的统计应把共享层也计进去。</p>\n",
   "demo": "<p>64 个等大的路由专家，单 token 选 2 个，路由专家部分仅激活约 3.125% 的参数。若共享层也很大，整个模型的激活参数比例会高于 3.125%。推理部署还需为全部专家安排内存或跨设备访问。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>读模型规格时把“总参数”“每 token 激活参数”“请求实际开销”分三列。只有前两个数字，仍然算不出延迟。批里的 token 路由分散、专家间通信和小矩阵利用率都可能成为瓶颈。</p>\n",
   "quiz": "<p>需要在长文档中找开头的单条证据时，为什么纯滑窗可能不如加入全局层的混合方案？</p>\n",
   "source": "<p>原课件定位　第 4 页线性注意力，第 13 页稀疏注意力，第 25—31 页专家与路由，第 40—49 页均衡和稳定性。<a rel=\"noopener\" target=\"_blank\" href=\"https://github.com/stanford-cs336/lectures/blob/de53a9f979a6ee35f7d13a5e1aadee5ea1afc58e/lecture_04.pdf\">原版 PDF</a></p>\n",
   "answer": "<p>远距离证据必须跨若干局部层才能传过来。全局层能直接建立更远的交互路径。</p>\n"
  },
  {
   "num": "05",
   "label": "GPU、TPU 与注意力",
   "title": "GPU、TPU 与 FlashAttention",
   "video": "https://www.youtube.com/watch?v=izZba4UA7iY",
   "slide": "https://github.com/stanford-cs336/lectures/blob/main/lecture_05.pdf",
   "teacher": "Tatsunori Hashimoto",
   "heading": "GPU 与 TPU 怎样加速计算？",
   "intro": "<p>把硬件看成计算单元和多级存储。GPU 从片外 HBM 取数据，在更快但更小的片上缓存、共享存储和寄存器里复用，矩阵乘法可由专用矩阵单元加速。TPU 也围绕高效矩阵运算设计，具体编程方式和互连由平台决定。算术强度是完成的 FLOPs 除以搬运的字节数。Roofline 给出性能上界 <code>min(计算峰值, 带宽×算术强度)</code>。</p>\n",
   "body": "<p>分块让一块数据在片上参与多次运算。融合让中间值留在片上，少写回一次大张量。FlashAttention 对 Q/K/V 分块，在线维护每行分数的最大值和归一化累计量，避免把完整 T×T 权重矩阵物化到 HBM。常规全注意力的计算量仍随 T 平方增长，收益主要来自控制中间量搬运。低精度可减小数据流量，但要按数值范围选择缩放和累加精度。</p>\n",
   "demo": "<p>假设加速卡峰值 300 TFLOP/s、带宽 1.5 TB/s，分界强度约 200 FLOP/byte。强度 20 的算子，其上限约 30 TFLOP/s。若实际只有 3 TFLOP/s，要进一步看 kernel 启动、访存模式、占用率和数据规模。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>很多性能优化看起来做了额外工作。反向时重算一块注意力分数，就可能比前向把整张分数矩阵写回显存、反向再读一遍更省时间。判断依据是额外计算的代价和省下搬运的代价。</p>\n",
   "quiz": "<p>在上述硬件上，一个强度只有 5 的算子将计算峰值翻倍后，理论带宽上限有变化吗？</p>\n",
   "source": "<p>原课件定位　第 10—13 页存储与 TPU，第 22—49 页性能手段，第 52 页附近 FlashAttention 分块。<a rel=\"noopener\" target=\"_blank\" href=\"https://github.com/stanford-cs336/lectures/blob/de53a9f979a6ee35f7d13a5e1aadee5ea1afc58e/lecture_05.pdf\">原版 PDF</a></p>\n",
   "answer": "<p>假设带宽不变，带宽上限仍是约 7.5 TFLOP/s。</p>\n"
  },
  {
   "num": "06",
   "label": "Triton 与算子融合",
   "title": "基准测试、Triton 与算子融合",
   "video": "https://www.youtube.com/watch?v=xnDHaNUvHBg",
   "slide": "https://cs336.stanford.edu/lectures/?trace=lecture_06",
   "teacher": "Percy Liang",
   "heading": "怎样测量一个算子？",
   "intro": "<p>GPU 操作通常异步。用 CPU 计时器包住一次 GPU 调用，会主要量到提交工作所花的时间。基准应先预热，把编译和初始化成本单独记录，再用 CUDA event 或显式同步量执行时间。固定输入形状、精度、预热方式和设备状态。用 profiler 看 kernel 数量、访存和等待。大矩阵乘与小矩阵乘的瓶颈可能不同，逐元素方法还可能受 launch 固定开销限制。</p>\n",
   "body": "<p>Triton 代码常按一段元素、一行或一个矩阵块划分工作。通过 program ID 算索引，通过 mask 处理末尾不足整块的情况。对一行 softmax，稳定算法先求最大值 m，再算 <code>exp(x−m)</code> 和并行求和，最后归一化。一个 block 装得下整行时，中间结果可在 kernel 内复用。行变长以后，资源压力和跨块归约需要重新设计。矩阵乘接 ReLU 时，可以在输出块写回前施加 ReLU。</p>\n",
   "demo": "<p>N=1000，BLOCK=256。启动 4 个 program，最后一个处理下标 768—1023，用 <code>idx &lt; 1000</code> 保护 load/store。对 softmax 等归约，mask 的填充值也必须符合运算含义，最大值归约时通常填负无穷。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>作业做法是保留一份 PyTorch 参考，先验证正常输入、非整块尺寸和极端数值，再测性能。CUDA 和 Triton 样例依赖相应后端。换到其他加速器时仍能沿着“定位搬运、写分块、验证数值”的路线做，编译器语法和工具需要适配。</p>\n",
   "quiz": "<p>用未预热的一次计时比较 <code>torch.compile</code> 版和 eager 版 GELU，会混进哪类成本？</p>\n",
   "source": "<p>原课件定位　<code>benchmark</code>、<code>profiling</code>、<code>triton_softmax_kernel</code>、<code>matmul_relu_kernel</code>。<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_06\">官方交互讲义</a></p>\n",
   "answer": "<p>可能量进图捕获、编译、初始化或自动调优成本，异步计时也可能漏掉设备运行时间。</p>\n"
  },
  {
   "num": "07",
   "label": "集合通信与并行",
   "title": "集合通信与并行基本形式",
   "video": "https://www.youtube.com/watch?v=SzpOcwdIL0Y",
   "slide": "https://cs336.stanford.edu/lectures/?trace=lecture_07",
   "teacher": "Percy Liang",
   "heading": "多张卡如何交换数据？",
   "intro": "<p>rank 指进程在通信组中的编号。All-reduce 对各 rank 的数据逐元素归约，并把完整结果交给每个 rank。Reduce-scatter 也是归约，每个 rank 只保留结果的一个分片。All-gather 把各 rank 持有的片段汇集到所有 rank。All-to-all 则让每个 rank 都能把不同片段发给不同对端，常见于 MoE 的 token 分发。</p>\n",
   "body": "<p>数据并行在各副本处理不同输入，聚合梯度后同步更新。若每个 rank 的有效 token 个数不同，应按有效样本总量加权，简单平均各卡的平均损失可能有偏。张量并行把一个层内的矩阵切开，各卡算局部结果再通信。流水线并行按层分阶段，把微批次依次传给下一阶段，填充和排空时会产生等待。通信时间受链路带宽、延迟、消息尺寸和分组共同影响。</p>\n",
   "demo": "<p>rank 0 持有 <code>[1,2,3,4]</code>，rank 1 持有 <code>[10,20,30,40]</code>。求和的 all-reduce 给两边同一个 <code>[11,22,33,44]</code>。按前后两半 reduce-scatter 后，两边分别只保留 <code>[11,22]</code>、<code>[33,44]</code>。再 all-gather 可恢复完整结果。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>分布式训练突然卡住时，先逐 rank 核对 collective 的顺序、组、形状和 dtype。某个 rank 提前异常退出或跳过同步，其他 rank 可能仍在等。分析耗时时，要分清整组共同的通信时间和某个 rank 因为自身准备慢而产生的等待。</p>\n",
   "quiz": "<p>每卡仅需要更新自己负责的梯度分片，哪一种 collective 更贴近需求？</p>\n",
   "source": "<p>原课件定位　<code>collective_operations</code>、<code>data_parallelism_main</code>、<code>tensor_parallelism_main</code>、<code>pipeline_parallelism_main</code>。<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_07\">官方交互讲义</a></p>\n",
   "answer": "<p>Reduce-scatter，会完成归约并直接留下各 rank 对应的结果分片。</p>\n"
  },
  {
   "num": "08",
   "label": "ZeRO 与 FSDP",
   "title": "ZeRO、FSDP 与多机组合",
   "video": "https://www.youtube.com/watch?v=6-cXp-aOmdg",
   "slide": "https://github.com/stanford-cs336/lectures/blob/main/lecture_08.pdf",
   "teacher": "Tatsunori Hashimoto",
   "heading": "训练状态如何分片？",
   "intro": "<p>普通数据并行保留完整权重、梯度和优化器状态。ZeRO-1 主要分片优化器状态，ZeRO-2 再分片梯度，ZeRO-3 进一步分片参数。FSDP 的全分片思路与 ZeRO-3 相近，按层或封装单元临时 all-gather 参数，计算后按策略释放，再对梯度做 reduce-scatter。真实峰值需计当前聚合单元、预取和激活，不能简单把所有显存都除以卡数。</p>\n",
   "body": "<p>张量并行在每层都有通信，通常优先考虑高速域内互连。流水线阶段间主要传激活与反传梯度，可以考虑跨节点，但需控制气泡和阶段不均。在固定流水调度下，增加微批次数通常有助于摊薄填充与排空开销，同时改变激活峰值和调度复杂度。上下文并行沿序列处理长上下文，专家并行把专家放到不同 rank。最终组合由显存、通信拓扑、每级并行的效率一起决定。</p>\n",
   "demo": "<p>模型状态按 80 GB 粗估，8 路全分片的常驻状态可理想化为每卡 10 GB。若最大的一个参数聚合单元有 6 GB，还要考虑这一层的临时完整参数和预取重叠，以及从第 2 讲算出的激活。单看 10 GB 会低估显存需求。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>先决定显存卡在哪里，再决定并行手段。状态太大优先看分片；单层大到临时 all-gather 也压不住，才需要进一步考虑张量切分或缩小封装单元。上线前测真实机器的节点内与跨节点链路，不能把课程里的某组 GPU 配置直接套上去。</p>\n",
   "quiz": "<p>已知 ZeRO-2 仍然因为完整参数副本超显存，哪类改变可直接减少驻留参数？</p>\n",
   "source": "<p>原课件定位　第 16—28 页 ZeRO，第 31—43 页流水与张量并行，第 46—55 页激活、专家和并行表。<a rel=\"noopener\" target=\"_blank\" href=\"https://github.com/stanford-cs336/lectures/blob/de53a9f979a6ee35f7d13a5e1aadee5ea1afc58e/lecture_08.pdf\">原版 PDF</a></p>\n",
   "answer": "<p>进一步分片参数，例如 ZeRO-3 或 FSDP 全分片，并检查临时聚合显存。</p>\n"
  },
  {
   "num": "09",
   "label": "缩放定律与计算预算",
   "title": "缩放定律与计算预算",
   "video": "https://www.youtube.com/watch?v=Q15rhEWZPQ4",
   "slide": "https://github.com/stanford-cs336/lectures/blob/main/lecture_09.pdf",
   "teacher": "Tatsunori Hashimoto",
   "heading": "如何分配计算预算？",
   "intro": "<p>缩放定律用小规模实测拟合损失随参数量、训练 token 或计算量变化的规律。一种常见近似是 <code>L(N,D)=E + A/N^α + B/D^β</code>。E 是拟合的损失下限项，N 是模型参数，D 是训练 token。用 <code>C≈6ND</code> 做稠密训练预算时，增大 N 会压缩可训练的 D。在一个算力预算下测量多组 N 和 D，形成等算力切片（IsoFLOP），再拟合每条切片的最优点。</p>\n",
   "body": "<p>把 <code>D=C/(6N)</code> 代回损失，可得到随 N 下降的参数项和随 N 上升的数据项。若在拟合区间内存在内部最优点，边际条件是 <code>αA/N^α = βB/D^β</code>。由此得到最优规模约按 <code>N∝C^(β/(α+β))</code>、<code>D∝C^(α/(α+β))</code> 增长。相近指数让两者一起近似按算力平方根增长，常数和指数需要数据校准。</p>\n",
   "demo": "<p>若 α=β，其他拟合条件固定，训练算力增 4 倍时，模型大小和训练 token 各增约 2 倍。若部署目标是低推理成本，可能选择比纯训练损失最优更小的模型，配更多训练 token 再比较实际表现。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>记录每次试验的 tokenizer、数据配比、上下文长度和学习率日程。它们改了，曲线可能跟着变。也要留出较大规模的验证点。拟合的小模型误差小，未必就能放心外推两三个数量级。</p>\n",
   "quiz": "<p>固定计算预算下把参数量翻倍，近似需要如何调整 token 数？验证损失一定会降低吗？</p>\n",
   "source": "<p>原课件定位　第 13 页幂律，第 43—55 页 Chinchilla 与 IsoFLOP。<a rel=\"noopener\" target=\"_blank\" href=\"https://github.com/stanford-cs336/lectures/blob/de53a9f979a6ee35f7d13a5e1aadee5ea1afc58e/lecture_09.pdf\">原版 PDF</a></p>\n",
   "answer": "<p>近似减半。参数项变好、数据项可能变差，应由拟合或验证试验判断。</p>\n"
  },
  {
   "num": "10",
   "label": "推理与 KV 缓存",
   "title": "推理、KV 缓存与请求调度",
   "video": "https://www.youtube.com/watch?v=EfM546A79aM",
   "slide": "https://cs336.stanford.edu/lectures/?trace=lecture_10",
   "teacher": "Percy Liang",
   "heading": "推理的两个阶段",
   "intro": "<p>推理分两段。Prefill 一次处理已有的输入 token，可以并行处理多个位置，长输入会拉长首 token 等待时间。Decode 每轮生成一个 token，再拿它进入下一轮。使用 KV cache 后，每一层历史位置的 K/V 可以复用。小批量解码经常需要反复读模型权重，长上下文又会增加读缓存的流量。</p>\n",
   "body": "<p>缓存体积可近似为 <code>2 × 层数 × 已缓存 token × KV 头数 × 头维 × 每元素字节数</code>，每个请求都要算，2 代表 K 和 V。GQA 减少 KV 头，MLA 缓存经过压缩的潜在表示，滑窗层只保留窗口需要的历史。PagedAttention 把缓存分成物理块，减少预留浪费，并为共享前缀提供分块基础。Continuous batching 每个调度轮可以接入新请求和移除已完成请求。推测解码先用草稿模型提议若干 token，再用目标模型验证，配合正确的接受和拒绝规则可保持目标采样分布。</p>\n",
   "demo": "<p>32 层、8192 token、8 个 KV 头、头维 128、BF16 缓存。单请求共 <code>2×32×8192×8×128×2</code> 字节，正好 1 GiB。16 条同长度的请求约 16 GiB，暂不计权重、预留空间及共享前缀。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>接触 vLLM 或 vLLM-Omni 时，可拿同一个模型做两组基线：固定输出长度、逐步增加输入长度，再固定输入长度、逐步增加并发。对照首 token 时间（TTFT）、输出 token 间隔（ITL）和总吞吐，再定位是 prefill、decode，还是排队拖慢请求。</p>\n",
   "quiz": "<p>同模型放大批量后，整体吞吐上升，为什么单请求的 token 间隔仍可能变长？</p>\n",
   "source": "<p>原课件定位　<code>arithmetic_intensity_of_inference</code>、<code>reduce_kv_cache_size</code>、<code>speculative_sampling</code>、<code>continuous_batching</code>、<code>paged_attention</code>。<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_10\">官方交互讲义</a></p>\n",
   "answer": "<p>单轮要服务更多序列，读取更多缓存，也可能受调度与计算量影响，导致每轮时间变长。</p>\n"
  },
  {
   "num": "11",
   "label": "缩放与超参数迁移",
   "title": "工程中的缩放与超参数迁移",
   "video": "https://www.youtube.com/watch?v=vTfEyOyzV9E",
   "slide": "https://github.com/stanford-cs336/lectures/blob/main/lecture_11.pdf",
   "teacher": "Tatsunori Hashimoto",
   "heading": "缩放实验怎么设计？",
   "intro": "<p>第 9 讲选模型大小和训练 token，这一讲再看学习率、批量、初始化与优化器随规模如何变化。直接在最大模型上网格搜索费用很高，通常先在代理规模跑多个候选，再用少量较大模型验证排序。Warmup–Stable–Decay（WSD）先预热、再稳定训练、最后衰减。设计实验时可以复用共同的稳定训练前缀，在多个点分支衰减，减少为每个 token 预算重复训练的开销。用来拟合的损失最好取可比较的完成点。</p>\n",
   "body": "<p>μP（最大更新参数化）研究如何随宽度设定不同参数的初始化、学习率和输出缩放，使各层的有效更新保持合理。在一些架构和优化器组合下，小模型的合适超参数更容易迁移到大模型。它依赖具体参数化。改深度、数据或换优化器之后，要重新验证。原课件用 MiniCPM、DeepSeek 等公开实例看这些方法怎样落地。</p>\n",
   "demo": "<p>拿 4 个宽度和 3 个学习率，至少保留一个较大的宽度做迁移验证。记录每条曲线的 token 步数、结束学习率和多个随机种子，比较预测最佳点与实测最佳点。算力只够再跑一次时，用于验证预计要投入长期训练的配置。</p>\n",
   "labelDemo": "动手练习",
   "aside": "<p>若两个配置一条已衰减、一条仍在高学习率平台，用它们当前损失拟合会把学习率阶段差异也当成规模效应。比较前检查训练预算、数据和结束方式是否一致。</p>\n",
   "quiz": "<p>用小模型找到最优 AdamW 学习率，切换到 Muon 后应做什么再外推？</p>\n",
   "source": "<p>原课件定位　第 7—22 页公开缩放实例，第 31—43 页优化器，第 46—55 页 μP。<a rel=\"noopener\" target=\"_blank\" href=\"https://github.com/stanford-cs336/lectures/blob/de53a9f979a6ee35f7d13a5e1aadee5ea1afc58e/lecture_11.pdf\">原版 PDF</a></p>\n",
   "answer": "<p>在代理规模复测合适的学习率与参数化，至少用一个较大规模检查迁移效果。</p>\n"
  },
  {
   "num": "12",
   "label": "评估语言模型",
   "title": "评估语言模型",
   "video": "https://www.youtube.com/watch?v=JpAxdTWQJxM",
   "slide": "https://cs336.stanford.edu/lectures/?trace=lecture_12",
   "teacher": "Percy Liang",
   "heading": "如何衡量模型表现？",
   "intro": "<p>预训练模型常用平均负对数似然和困惑度。若平均交叉熵按自然对数计算，PPL 就是 <code>exp(平均交叉熵)</code>。PPL 依赖评测语料、分词与 token 计数。分词不同时，可以在相同语料和约定下用每字节比特数等指标辅助比较。能力测试则按任务选评分方式，多选题、交互对话、代理任务、纯推理和安全测试各自覆盖不同能力。排名前要检查样本与训练数据有无重叠，题目是否有效，评分是否稳定。</p>\n",
   "body": "<p>对生成类任务，固定 prompt、是否启用工具、采样参数、输出长度和判分器版本。由模型当裁判时，可以交换答案顺序、用一部分人工对照，检查是否偏好特定风格。代理任务还要记录环境版本和工具预算。成功率之外，可报告中位成本、耗时、失败位置和困难子集成绩。多次抽样允许的 <code>pass@k</code> 对应不同使用场景，比较时要明确 k。</p>\n",
   "demo": "<p>四个正确标签的概率分别是 1/2、1/4、1/2、1/4，平均负对数是 <code>1.5×ln(2)</code>，PPL 约 2.83。若 A 跑一次、B 跑十次取最好结果，两组命中率回答的是不同问题。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>给业务团队做模型选型时，准备一份与实际工作相近的小评测集。例如将“文档问答”拆成找证据、引用准确和证据不足时的处理，再保存失败样本。分数接近时，失败样本更能指导下次改系统。</p>\n",
   "quiz": "<p>换了 tokenizer 后 PPL 降了，可以直接宣布模型变强吗？还需控制什么？</p>\n",
   "source": "<p>原课件定位　<code>perplexity</code>、<code>chat_benchmarks</code>、<code>agentic_benchmarks</code>、<code>validity</code>。<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_12\">官方交互讲义</a></p>\n",
   "answer": "<p>不宜直接比较。可以固定文本和计数口径，报告每字节损失，并补上同样设置下的任务测试。</p>\n"
  },
  {
   "num": "13",
   "label": "预训练数据来源",
   "title": "预训练数据从哪里来",
   "video": "https://www.youtube.com/watch?v=-qm0ln33G24",
   "slide": "https://cs336.stanford.edu/lectures/?trace=lecture_13",
   "teacher": "Percy Liang",
   "heading": "选择预训练语料",
   "intro": "<p>Common Crawl 提供网页抓取记录，维基、代码仓库和论文站则各有不同的内容分布、元数据、格式与许可。原始抓取量与可供训练的 token 数量之间隔着正文抽取、语言识别、许可判断、个人信息处理、质量过滤和去重。课程用 C4、The Pile、RefinedWeb、Dolma、DCLM 等例子展示不同来源与处理策略怎样塑造语料。前期要留一份来源清单，记录 URL 或 ID、抓取时间、许可提示、提取方法和清洗版本。</p>\n",
   "body": "<p>网页内容公开可读，与它在具体用途下能否收集、训练或再分发是几件事。代码仓库中的文档、依赖和样例可能有不同许可。基础语料的占比也影响覆盖面，例如网页文本多并不表示代码、多语言、专业术语和结构化文档都覆盖充分。过滤时应该按语言、站点和文本类型抽样检查，比较留下与被剔除的内容。</p>\n",
   "demo": "<p>随机选几类公开样本，分别记录抓取内容大小、正文提取后字符数和最终 token 数。抽出标题、正文、来源、日期和许可信息。用一条固定的处理规则重跑，确认同一文档的 ID 和决策可追溯。</p>\n",
   "labelDemo": "动手练习",
   "aside": "<p>工程上的数据版本最好能回答“这个样本从哪里来、为什么被保留、哪一版处理了它”。以后发现污染、版权问题或大量模板内容时，才可以回查并重建受影响的数据集。</p>\n",
   "quiz": "<p>预训练语料增加了 1 TB 网页原始数据，为什么不能据此推算训练步骤会增加多少？</p>\n",
   "source": "<p>原课件定位　<code>raw_sources</code>、<code>copyright</code>、<code>common_crawl</code>、<code>t5_c4</code>、<code>refinedweb</code>、<code>dclm</code>。<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_13\">官方交互讲义</a></p>\n",
   "answer": "<p>还需知道正文抽取、过滤和去重的保留量，以及 tokenizer 与每步消耗的有效 token 数。</p>\n"
  },
  {
   "num": "14",
   "label": "过滤、去重与合成",
   "title": "过滤、去重、混合与合成",
   "video": "https://www.youtube.com/watch?v=5sxHosTLPF8",
   "slide": "https://cs336.stanford.edu/lectures/?trace=lecture_14",
   "teacher": "Percy Liang",
   "heading": "从原始文本到训练数据",
   "intro": "<p>网页流水线通常先抽正文，再做语言、个人信息和质量过滤。过滤可结合启发式规则和分类器。精确去重用规范化后的文本哈希找完全相同的内容。近似去重先把文档转成词或字符 n-gram 集合，再估计 Jaccard 相似度 <code>|A∩B| / |A∪B|</code>。MinHash 提供简短的概率签名，LSH 分桶找候选对，再做更精细的相似度比较，避免把所有文档两两比一遍。</p>\n",
   "body": "<p>混合阶段决定不同来源的采样比例。按原始规模采样会让大源占主导，给小而优质的源更高权重又可能重复过多，导致过拟合。小模型可以用来试混合比例，扩大训练规模时仍需验证。合成数据可用于控制任务难度和格式，需要关注模型生成内容的错误、重复、分布偏差与评测污染。</p>\n",
   "demo": "<p>A 的词片段集合为 <code>{ab,bc,cd}</code>，B 为 <code>{ab,bc,ce}</code>，交集 2 个、并集 4 个，Jaccard 为 0.5。阈值 0.8 时它们不会被判重复。实践中，规范化和 n-gram 的定义改变后，同样的阈值含义也会变。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>检查去重效果时，把训练与测试跨集合查一遍，只在训练集内部去重仍可能留下泄漏。对多语言库，逐语言记录过滤前后数量与人工误杀率，避免短段落或少数语言因阈值不合适被批量清掉。</p>\n",
   "quiz": "<p>新闻被多站转载，仅有标题和尾部格式不同。精确哈希为什么可能查不到？下一步用什么？</p>\n",
   "source": "<p>原课件定位　<code>filtering</code>、<code>exact_deduplication</code>、<code>jaccard_minhash</code>、<code>locality_sensitive_hashing</code>、<code>data_mixing</code>。<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_14\">官方交互讲义</a></p>\n",
   "answer": "<p>任一字节差异就会产生不同哈希。可以规范化文本，再用 n-gram、MinHash 和 LSH 找近似转载。</p>\n"
  },
  {
   "num": "15",
   "label": "SFT、RLHF 与 DPO",
   "title": "SFT、RLHF 与 DPO",
   "video": "https://www.youtube.com/watch?v=2oH6PWPrYFo",
   "slide": "https://github.com/stanford-cs336/lectures/blob/main/lecture_15.pdf",
   "teacher": "Tatsunori Hashimoto",
   "heading": "从预训练到对齐",
   "intro": "<p>监督微调（SFT）用提示与示范答案继续做 token 预测，常把提示部分的 loss 屏蔽掉，只监督期望模型生成的回答。仍然保留提示在上下文里。数据需要覆盖目标任务、答案风格、多轮对话、安全和事实校验。格式模板、终止符以及标注质量都会影响输出。第一步先对齐 tokenizer、训练模板和推理模板，再观察模型变化。</p>\n",
   "body": "<p>典型 RLHF 流程先收集对同一提示的成对偏好，拟合奖励模型，再用奖励驱动策略优化，并约束策略偏离参考模型的程度。奖励模型只是偏好代理，极端优化时容易偏好冗长、迎合或其他可得分特征。DPO 用偏好对直接优化策略相对参考模型的对数概率差。可把核心量写为 <code>β × [(logπ赢−logπ输) − (logπref赢−logπref输)]</code>，再对它做二元对数似然。这样可用静态偏好对训练，无需在该优化过程中单独训练奖励模型或在线采样。</p>\n",
   "demo": "<p>参考模型给优选与劣选答案的对数概率差为 0.2，训练模型给出的差为 0.8，则相对差为 0.6。它表达的是训练策略更偏向优选答案，单凭这个数看不出某个答案本身的概率提高了多少。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>做数据检查时随机打印几条训练样本的 token 和 loss mask。尤其检查 assistant 开头、用户后续消息、终止符和截断位置。偏好训练效果也应回到独立的提示和人工核验，避免只看模型自己学出来的分数。</p>\n",
   "quiz": "<p>屏蔽用户提示 token 的 loss 后，模型还能利用提示里的信息吗？为什么？</p>\n",
   "source": "<p>原课件定位　第 7—28 页 SFT 数据与训练，第 34—52 页偏好与 RLHF，第 55—64 页 DPO 与风险。<a rel=\"noopener\" target=\"_blank\" href=\"https://github.com/stanford-cs336/lectures/blob/de53a9f979a6ee35f7d13a5e1aadee5ea1afc58e/lecture_15.pdf\">原版 PDF</a></p>\n",
   "answer": "<p>能。屏蔽提示的 loss 只是不在这些位置直接计入训练损失，回答位置仍可通过因果注意力读取前文。</p>\n"
  },
  {
   "num": "16",
   "label": "推理强化学习",
   "title": "推理强化学习、PPO 与 GRPO",
   "video": "https://www.youtube.com/watch?v=dIFAi87Ws4E",
   "slide": "https://github.com/stanford-cs336/lectures/blob/main/lecture_16.pdf",
   "teacher": "Tatsunori Hashimoto",
   "heading": "用可验证的奖励训练模型",
   "intro": "<p>可验证奖励强化学习（RLVR）从外部验证器获得奖励，例如数学答案比对或单元测试通过情况。训练先对同一个提示采样候选，再打分、更新策略。PPO 用当前策略与采样策略的概率比，通过裁剪目标限制单步更新的激进程度，并常借助价值估计降低方差。GRPO 可以用同一道题的一组回答估计基线，例如从每个奖励减去组内均值，并按标准差缩放，避免单独训练一个价值模型。实现时还需关注 token mask、长度权重、采样与训练策略的版本，以及是否使用 KL 约束。</p>\n",
   "body": "<p>奖励能驱动什么，取决于验证器测到什么。答案对但过程乱写，仍可能拿到准确奖励。测试覆盖稀疏时，训练也可能找到绕开要求的办法。全组奖励相同时，组相对基线没有提供区分信号。遇到训练停滞，可查题目难度、采样多样性、验证器质量与分组策略。课程用 R1、Kimi、Qwen 等实例讨论训练预算与长度控制。</p>\n",
   "demo": "<p>同题四个答案奖励为 <code>[1,0,1,0]</code>，组均值为 0.5，去均值优势为 <code>[0.5,−0.5,0.5,−0.5]</code>。再按总体标准差 0.5 缩放，得到 <code>[1,−1,1,−1]</code>。不同实现选样本标准差或加稳定项，具体值会略有不同。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>每次训练都应跟踪正确率、输出长度与格式合规率，并人工抽查高分失败样本。推理任务上分后再看简单题是否变长，单位 token 的收益如何，以及增益能否迁移到独立数据集。</p>\n",
   "quiz": "<p>某题一组样本的奖励全为 0。去组均值后的优势是多少？这对训练有什么影响？</p>\n",
   "source": "<p>原课件定位　第 7—19 页 PPO 到 GRPO，第 22 页目标，第 28—52 页案例与长度控制。<a rel=\"noopener\" target=\"_blank\" href=\"https://github.com/stanford-cs336/lectures/blob/de53a9f979a6ee35f7d13a5e1aadee5ea1afc58e/lecture_16.pdf\">原版 PDF</a></p>\n",
   "answer": "<p>全为 0。该组失去了相对优势信号，这类题过多时应检查难度、采样与验证器。</p>\n"
  },
  {
   "num": "17",
   "label": "多模态语言模型",
   "title": "多模态语言模型",
   "video": "https://www.youtube.com/watch?v=26FtD08ZpOU",
   "slide": "https://cs336.stanford.edu/lectures/?trace=lecture_17",
   "teacher": "Percy Liang",
   "heading": "把图像送进语言模型",
   "intro": "<p>CLIP 用图像编码器与文本编码器，将匹配的图文映射到靠近的向量位置，训练时让正确配对的相似度高于批内其他配对。SigLIP 用每对图文的 sigmoid 二元目标代替整行或整列的 softmax 对比。LLaVA 一类视觉语言模型把图像转成一串视觉特征，再通过投影器映射到语言模型输入空间。课程还对照了 Qwen‑VL 系列的动态分辨率与多层视觉特征注入，以及 Chameleon 把离散视觉 token 与文本 token 混在同一序列做建模的思路。</p>\n",
   "body": "<p>分辨率越高，视觉 token 通常越多，文字识别、表格、小目标读取可能受益，同时增加 prefill、缓存和调度成本。实用模型常按图片内容和尺寸选择缩放、切块和合并策略。视频还要决定采帧率和保留多少时序信息。若部署到多模态推理框架，可把图像预处理、视觉编码和语言生成分别计时，观察首 token 延迟由哪一段主导。</p>\n",
   "demo": "<p>简化假设中不做填充或 token 合并。以 16×16 patch 切 448×448 图片，得到 784 个网格 token。宽高都翻倍，增加到 3136 个。真实模型的额外 token、压缩倍率与多图拼接规则需按处理器核对。</p>\n",
   "labelDemo": "举个例子",
   "aside": "<p>做文档识别时别只测一张高清截图。拿同一份表格分别用整页缩放、重点区域裁剪和切块，比较字段准确率、视觉 token 数和首 token 时间。这样才能判断是否需要更高分辨率，或者只需要更好的输入布局。</p>\n",
   "quiz": "<p>图片宽高各翻倍，固定 patch 尺寸下视觉 token 数大约怎么变？为什么服务端需要设上限？</p>\n",
   "source": "<p>原课件定位　<code>clip</code>、<code>siglip</code>、<code>llava</code>、<code>qwen2_vl</code>、<code>qwen3_vl</code>、<code>chameleon</code>。<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_17\">官方交互讲义</a></p>\n",
   "answer": "<p>约 4 倍。图片占用更多算力与显存，还可能挤压文本上下文和并发容量。</p>\n"
  },
  {
   "num": "18",
   "label": "Daniel Selsam",
   "title": "Daniel Selsam"
  },
  {
   "num": "19",
   "label": "Dan Fu",
   "title": "Dan Fu",
   "video": "https://www.youtube.com/watch?v=9EEm4iMAF5s"
  }
 ],
 "pages": [
  [
   "训练之前，怎么预测结果？",
   "<p><strong>Scaling laws</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=0s\">▶ 00:00–01:00</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=6\">课堂代码 L23</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Marin 1e23 FLOPs run finished and matched forecasts</p>\n</blockquote>\n<p><strong>中文对照</strong>　Marin 项目完成了计算量为 10²³ FLOPs 的训练，结果与预测接近。</p>\n<p><img src=\"assets/images/figure-01.jpg\" alt=\"Marin 的等计算量曲线与预测结果\" /></p>\n<p><strong>中文补充</strong>　先在同一份计算预算下，分别训练几个大小不同的模型。横轴看参数量，纵轴看损失，曲线最低处对应这份预算下表现最好的配置。增加预算，重复实验，就能估计下一次该训练多大的模型。</p>\n<p><strong>例子与应用</strong>　假设计算量固定且近似等于 6NT，把参数量 N 翻倍，能训练的 token 数 T 约减半。</p>\n<p><strong>留意</strong>　老师提到实测损失与预测值相差不到 0.05。这是损失值的绝对差，不能读成“准确率差 5%”。</p>\n<p><strong>用英语复述</strong>　At a fixed compute budget, a bigger model leaves room for fewer training tokens.<br />\n计算预算固定，模型越大，能用于训练的 token 就越少。</p>\n"
  ],
  [
   "先算两笔账，再启动训练",
   "<p><strong>Resource accounting</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=60s\">▶ 01:00–02:03</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=10\">课堂代码 L29、30</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Recall: what's the best model one can train given fixed resources (compute, memory)? In other words: maximize (computational) efficiency.</p>\n</blockquote>\n<p><strong>中文对照</strong>　计算能力和显存有限时，能训练出的最佳模型是什么？换句话说，如何提高计算效率？</p>\n<p><strong>中文补充</strong>　看到一段 PyTorch 代码，先问两个问题。第一，峰值时有多少数据必须同时留在显存里？第二，实际每秒能做多少运算？前者决定会不会报显存不足，后者影响什么时候能跑完。</p>\n<p><strong>例子与应用</strong>　固定训练目标时，先估算总运算量，再除以实测吞吐率。磁盘上的模型文件大小只能回答一部分容量问题。</p>\n<p><strong>留意</strong>　一张卡能放下模型参数，训练仍可能在第一次反向传播或更新时失败。梯度和优化器的历史记录也需要空间。</p>\n<p><strong>用英语复述</strong>　Estimate peak memory and training time separately.<br />\n峰值显存和训练时间需要分开估算。</p>\n"
  ],
  [
   "70B 模型要训练多少天？",
   "<p><strong>Training time</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=123s\">▶ 02:03–02:50</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=15\">课堂代码 L72</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Question: How long would it take to train a 70B parameter model on 15T tokens on 1024 B100s?</p>\n</blockquote>\n<p><strong>中文对照</strong>　用 1,024 张卡，给 700 亿参数的模型训练 15 万亿个 token，需要多久？原文写 B100，老师在 02:12 更正为 H100。</p>\n<p><strong>中文补充</strong>　B 在 70B 中指十亿，T 在 15T 中指万亿。先用全课后半段会推导的 6NT 估算训练量。H100 按课堂采用的 BF16 稠密峰值计算，实际按峰值的 50% 估算。</p>\n<p><strong>算一遍</strong>　总量 ≈ 6 × 70×10⁹ × 15×10¹² = 6.3×10²⁴ FLOPs。全机每秒约 1,024 × 989.5×10¹² × 0.5 = 5.066×10¹⁷ FLOP/s。相除再除以 86,400，约 <strong>143.93 天</strong>。</p>\n<pre><code class=\"language-python\">N, T = 70e9, 15e12\nspeed = 1024 * 989.5e12 * 0.5\nprint(round(6*N*T / speed / 86400, 2))  # 143.93\n</code></pre>\n<p><strong>留意</strong>　如果有效利用率从 50% 降到 25%，训练时间约翻倍。换成另一款卡时，必须重新查对应精度的峰值。</p>\n<p><strong>用英语复述</strong>　Divide total work by sustained throughput across all GPUs.<br />\n总运算量除以所有 GPU 的持续有效吞吐率，就得到所需时间。</p>\n"
  ],
  [
   "8 张 80 GB 的卡能训练多大模型？",
   "<p><strong>Memory budget</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=170s\">▶ 02:50–04:43</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=21\">课堂代码 L79、83</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Question: What's the largest model that can you can train on 8 H100s using AdamW (naively)? Caveat: activations are not accounted for (depends on batch size and sequence length).</p>\n</blockquote>\n<p><strong>中文对照</strong>　按简化的 AdamW 训练方式，8 张 H100 最多能训练多大模型？这里还没计入激活值，它取决于批大小和序列长度。</p>\n<p><strong>中文补充</strong>　假设每个参数占 2 字节、梯度占 2 字节，AdamW 再存两份各 4 字节的状态。若所有这些数据都能在 8 张卡间均匀分摊，每个参数合计 12 字节。</p>\n<p><strong>算一遍</strong>　640×10⁹ ÷ 12 ≈ <strong>533 亿参数</strong>，是这组假设下的理论上限。若状态全复制，单卡上限约 67 亿，实际还得更小。</p>\n<pre><code class=\"language-python\">budget = 8 * 80e9\nprint(budget / (2+2+4+4) / 1e9)  # 53.33 B\n</code></pre>\n<p><strong>留意</strong>　普通数据并行通常会在各卡复制一整套模型状态。只有相应状态被切分，才能把多卡容量加起来算。这里还忽略了临时工作区和可能存在的 FP32 主权重。</p>\n<p><strong>用英语复述</strong>　Replicating the model on every GPU limits you to the memory of one GPU.<br />\n若各卡完整复制模型，就要按单卡容量判断能否装下。</p>\n"
  ],
  [
   "张量里装的是什么？",
   "<p><strong>Tensors</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=283s\">▶ 04:43–05:33</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=34\">课堂代码 L89、90</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Tensors are the basic building block for storing everything: parameters, gradients, optimizer state, data, activations.</p>\n</blockquote>\n<p><strong>中文对照</strong>　张量是存放参数、梯度、优化器状态、输入数据和激活值的基本单元。</p>\n<p><strong>中文补充</strong>　张量可以理解为带形状的数字表。一个数是零维，一排数是一维，一张表是二维，一叠表是三维。读陌生代码时，先用自己的话给每根轴命名。</p>\n<p><strong>例子与应用</strong>　若输入形状为 (2, 4, 8)，可以解读成 2 条句子，每条 4 个位置，每个位置用 8 个数表示。总共 64 个数。</p>\n<pre><code class=\"language-python\">x = torch.zeros(2, 4, 8)\nprint(x.ndim, x.numel())  # 3 64\n</code></pre>\n<p><strong>留意</strong>　训练中同样是形状相同的表，权重记录当前模型，梯度记录损失对各个权重的变化率，二者含义不同。</p>\n<p><strong>用英语复述</strong>　Shape tells you how many entries lie along each axis.<br />\n形状告诉你每根轴上有多少个元素。</p>\n"
  ],
  [
   "读懂 FP32 的 32 个比特",
   "<p><strong>Floating point</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=333s\">▶ 05:33–07:11</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=48\">课堂代码 L106</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>The float32 data type (also known as fp32 or single precision) is the default.</p>\n</blockquote>\n<p><strong>中文对照</strong>　float32 也叫 FP32 或单精度，是 PyTorch 默认的浮点类型。</p>\n<p><img src=\"assets/images/figure-02.png\" alt=\"FP32 的符号、指数和尾数\" /></p>\n<p><strong>中文补充</strong>　可以把二进制浮点数类比为科学记数法。符号位决定正负，指数决定量级，尾数部分影响能分清多细的差别。FP32 的三部分分别占 1、8、23 位。</p>\n<p><strong>例子与应用</strong>　32 bit ÷ 8 = 4 byte。模型有 10 亿个 FP32 权重，单存权重就需要约 4 GB。</p>\n<p><strong>留意</strong>　默认浮点类型适用于常见的浮点构造。用纯整数列表创建张量时，PyTorch 通常会推断为 int64。看实际 dtype 最可靠。</p>\n<p><strong>用英语复述</strong>　The exponent controls the scale of a floating-point number.<br />\n指数决定浮点数的数量级。</p>\n"
  ],
  [
   "一块权重矩阵占多少显存？",
   "<p><strong>Storage</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=431s\">▶ 07:11–08:04</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=52\">课堂代码 L111</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Memory is determined by the (i) number of values and (ii) data type of each value.</p>\n</blockquote>\n<p><strong>中文对照</strong>　存储量取决于元素个数，以及每个元素使用的数据类型。</p>\n<p><strong>中文补充</strong>　把各维相乘得到元素个数，再乘每个元素的字节数。这个结果描述张量的逻辑数据量。切片可能与原张量共享底层存储，统计进程占用时不要简单重复相加。</p>\n<p><strong>算一遍</strong>　小矩阵 4 × 8 × 4 = 128 字节。课堂里的 GPT-3 前馈层单块矩阵为 49,152 × 12,288 × 4 = 2,415,919,104 字节，即 <strong>2.25 GiB</strong>。</p>\n<pre><code class=\"language-python\">x = torch.ones(4, 8, dtype=torch.float32)\nprint(x.numel() * x.element_size())  # 128\n</code></pre>\n<p><strong>留意</strong>　硬件宣传常用十进制 GB，即 10⁹ 字节。系统工具还常显示二进制 GiB，即 2³⁰ 字节。相同数据用两种单位会得到不同数字。</p>\n<p><strong>用英语复述</strong>　Multiply the number of elements by the bytes per element.<br />\n把元素总数乘以单个元素的字节数。</p>\n"
  ],
  [
   "FP16 省了一半空间，小数去哪了？",
   "<p><strong>Underflow</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=484s\">▶ 08:04–09:53</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=66\">课堂代码 L124、127</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>The float16 data type (also known as fp16 or half precision) cuts down the memory. However, the dynamic range (especially for small numbers) isn't great.</p>\n</blockquote>\n<p><strong>中文对照</strong>　半精度 FP16 减少了存储占用，不过它能表示的数值范围有限，特别是很小的数。</p>\n<p><img src=\"assets/images/figure-03.png\" alt=\"FP16 的位分配\" /></p>\n<p><strong>中文补充</strong>　FP16 只给指数 5 位。它能表示的最小正次正规数约为 5.96×10⁻⁸。按常见的就近舍入规则，10⁻⁸ 离 0 更近，转换后就变成了 0。</p>\n<p><strong>例子与应用</strong>　把 10⁻⁸ 转成 FP16 再转回 FP32，结果仍是 0。已经丢掉的信息不会因为换回更高精度而恢复。</p>\n<pre><code class=\"language-python\">x = torch.tensor([1e-8])\nprint(x.half().float())  # tensor([0.])\n</code></pre>\n<p><strong>留意</strong>　如果很多微小梯度都变成 0，训练信号就会丢失。FP16 训练常把损失临时放大，反向后再把梯度缩回去，这叫损失缩放。</p>\n<p><strong>用英语复述</strong>　A very small gradient may round to zero.<br />\n很小的梯度可能被舍入为零。</p>\n"
  ],
  [
   "BF16 为什么能保留更小的数？",
   "<p><strong>Range and precision</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=593s\">▶ 09:53–11:00</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=77\">课堂代码 L136、137</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>bfloat16 uses the same memory as float16 but has the same dynamic range as float32! The only catch is that the resolution is worse, but this matters less for deep learning.</p>\n</blockquote>\n<p><strong>中文对照</strong>　BF16 和 FP16 占用同样多的内存，动态范围接近 FP32，代价是分辨细小差异的能力更弱。</p>\n<p><img src=\"assets/images/figure-04.png\" alt=\"BF16 的位分配\" /></p>\n<p><strong>中文补充</strong>　BF16 把 16 位分成 1 位符号、8 位指数和 7 位尾数。指数位数和 FP32 一样，所以数量级覆盖很广。尾数比 FP16 少 3 位，因此同一量级内的刻度更疏。</p>\n<p><strong>例子与应用</strong>　从 1 到下一个更大的可表示数，BF16 间隔是 1/128，FP16 是 1/1024。两种格式都占 2 字节。</p>\n<pre><code class=\"language-python\">x = torch.tensor([1e-8, 1.001])\nprint(x.bfloat16().float())  # 约 [1.001e-8, 1.0]\n</code></pre>\n<p><strong>留意</strong>　范围和精度要分开看。BF16 可以表示接近 10⁻⁸ 的数，但在 1 附近，1.001 和 1 可能会被存成同一个值。</p>\n<p><strong>用英语复述</strong>　A wider range does not guarantee finer precision.<br />\n能表示更大的范围，并不保证能分辨更细微的差别。</p>\n"
  ],
  [
   "混合精度怎么分工？",
   "<p><strong>Mixed precision</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=660s\">▶ 11:00–13:04</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=85\">课堂代码 L146、147</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Use bf16 for parameters, activations, and gradients · Use fp32 for optimizer states</p>\n</blockquote>\n<p><strong>中文对照</strong>　一种配置是让参数、激活和梯度使用 BF16，优化器状态使用 FP32。</p>\n<p><strong>中文补充</strong>　矩阵乘法处理的数据量大，适合利用低精度硬件。优化器的状态需要跨许多步持续累加，一次很小的变化如果被舍入，后面就再也看不到了，因此常用更高精度保存。</p>\n<p><strong>例子与应用</strong>　先检查环境是否支持 BF16，再看权重、算子输出和梯度各自的 dtype。如果有数值异常，先用 FP32 跑一个小批次对照。</p>\n<pre><code class=\"language-python\">if torch.cuda.is_available() and torch.cuda.is_bf16_supported():\n    x = torch.randn(128, 128, device=&quot;cuda&quot;)\n    with torch.autocast(&quot;cuda&quot;, dtype=torch.bfloat16):\n        y = x @ x\n    print(x.dtype, y.dtype)  # float32, bfloat16\n</code></pre>\n<p><strong>留意</strong>　PyTorch 的 autocast 按算子选择计算类型。进入这个上下文并不意味着所有参数、梯度和优化器状态都永久改成了 BF16。</p>\n<p><strong>用英语复述</strong>　The compute type of an operation may differ from the storage type of its inputs.<br />\n算子的计算类型可能与输入的存储类型不同。</p>\n"
  ],
  [
   "FP8 的 E4M3 和 E5M2 怎么读？",
   "<p><strong>FP8 formats</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=784s\">▶ 13:04–13:44</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=92\">课堂代码 L155</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>H100s support two variants of FP8: E4M3 (range [-448, 448]) and E5M2 ([-57344, 57344]).</p>\n</blockquote>\n<p><strong>中文对照</strong>　H100 支持两种 FP8 格式。E4M3 的最大有限绝对值为 448，E5M2 为 57,344。</p>\n<p><img src=\"assets/images/figure-05.png\" alt=\"两种 FP8 格式的位分配\" /></p>\n<p><strong>中文补充</strong>　E 表示指数位数，M 表示尾数位数，此外还有 1 个符号位。E4M3 留给尾数的位更多，适合在较窄范围内区分相近的值。E5M2 给指数多一位，可以覆盖更宽的量级。</p>\n<p><strong>例子与应用</strong>　如果某组数的最大绝对值是 896，直接交给 E4M3 会超出有限范围。先整体除以 2，最大值就落到 448，读取时再按比例恢复。</p>\n<p><strong>留意</strong>　实际使用 FP8 时通常会额外存缩放因子。单个数只用 1 字节，整个系统的显存和耗时却不会自动减半。</p>\n<p><strong>用英语复述</strong>　An extra exponent bit increases the range of representable magnitudes.<br />\n多一位指数就可以覆盖更宽的数量级。</p>\n"
  ],
  [
   "NVFP4 只有 4 位，如何表示不同量级？",
   "<p><strong>Block scaling</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=824s\">▶ 13:44–17:02</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=96\">课堂代码 L160、162</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Only 4 bits per value! Use a separate scale factor per block</p>\n</blockquote>\n<p><strong>中文对照</strong>　每个值只有 4 位，每个数据块另外使用一个缩放因子。</p>\n<p><strong>中文补充</strong>　可以把低精度值当成有限的刻度，把缩放因子当成每格代表的实际数值。邻近的一小组数据共用一把尺子。分块后，某块里特别大的值不会把所有其他块的刻度也拉得很粗。</p>\n<p><strong>例子与应用</strong>　若刻度为 0、0.5、1、1.5、2 等，比例为 0.2，则 1.5 代表 0.3。换到比例为 20 的另一块，同一个编码代表 30。</p>\n<p><strong>留意</strong>　下面用单层缩放解释原理。真实 NVFP4 还有块级与张量级的缩放细节。还原后通常是近似值，不能指望任意实数都无损恢复。</p>\n<p><strong>用英语复述</strong>　A scale factor lets a block of values share a local unit of measurement.<br />\n缩放因子让一组数共用一个适合自己的计量单位。</p>\n"
  ],
  [
   "张量现在住在 CPU 还是 GPU？",
   "<p><strong>Device placement</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=1022s\">▶ 17:02–18:03</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=104\">课堂代码 L169、190</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>By default, tensors are stored in CPU memory. Or create a tensor directly on the GPU:</p>\n</blockquote>\n<p><strong>中文对照</strong>　默认情况下张量位于 CPU 内存。你也可以直接在 GPU 上创建张量。</p>\n<p><img src=\"assets/images/figure-06.png\" alt=\"CPU 和 GPU 的内存位置\" /></p>\n<p><strong>中文补充</strong>　设备和数据类型是两个独立属性。张量可以是 CPU 上的 FP32，也可以是 GPU 上的 FP32。要用 GPU 做矩阵乘法，通常需要让输入和权重都在同一张卡上。</p>\n<p><strong>例子与应用</strong>　调试设备报错时，同时打印输入的 x.device 和模型的 next(model.parameters()).device。机器没有 CUDA 也可以做后面的形状练习。</p>\n<pre><code class=\"language-python\">device = &quot;cuda&quot; if torch.cuda.is_available() else &quot;cpu&quot;\nx = torch.ones(3, 4, device=device)\nprint(x.device)\n</code></pre>\n<p><strong>留意</strong>　常见错误是写了 x.to(device) 却没有接住返回值。跨设备复制还会占用传输时间，循环里频繁搬动大张量会拖慢训练。</p>\n<p><strong>用英语复述</strong>　Create tensors where you intend to use them.<br />\n尽量直接在准备执行计算的设备上创建张量。</p>\n"
  ],
  [
   "einops 为什么要给维度起名字？",
   "<p><strong>Named axes</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=1083s\">▶ 18:03–19:17</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=124\">课堂代码 L202、212</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Einops is a library for manipulating tensors where dimensions are named. Easy to mess up the dimensions (what is -2, -1?)...</p>\n</blockquote>\n<p><strong>中文对照</strong>　einops 用有名字的维度操作张量。只看到 -2、-1 这样的数字，很容易弄错每根轴的含义。</p>\n<p><strong>中文补充</strong>　如果一个张量的形状是 (2, 3, 4)，你很难仅靠数字判断哪一维是词的位置。把它写成 batch、seq、hidden 后，就能明确说出要保留什么、交换什么。</p>\n<p><strong>例子与应用</strong>　把 (2, 3, 4) 的后两轴交换，得到 (2, 4, 3)。现在每条样本有 4 行，每一行对应一个特征在 3 个位置上的取值。</p>\n<pre><code class=\"language-python\">x = torch.ones(2, 3, 4)\ny = rearrange(x, &quot;batch seq hidden -&gt; batch hidden seq&quot;)\nassert y.shape == (2, 4, 3)\n</code></pre>\n<p><strong>留意</strong>　轴名属于当前表达式。einops 不会永久把名字贴到张量上。两个轴碰巧一样长时，即使弄反，代码也可能照样执行。</p>\n<p><strong>用英语复述</strong>　Give each axis a name that describes what it represents.<br />\n根据每根轴代表的实际含义给它起名。</p>\n"
  ],
  [
   "einsum 中消失的轴去了哪里？",
   "<p><strong>Contraction</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=1157s\">▶ 19:17–20:45</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=129\">课堂代码 L221、242</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Einsum is generalized matrix multiplication with good bookkeeping. Dimensions that are not named in the output are summed over.</p>\n</blockquote>\n<p><strong>中文对照</strong>　einsum 是一种方便追踪维度的广义矩阵乘法。未出现在输出里的输入维度会被求和。</p>\n<p><strong>中文补充</strong>　先读箭头右边，确定输出要哪几根轴。再看左边，同名轴把对应位置配起来。矩阵乘法里共享的 hidden 只出现在输入端，所以沿它把乘积加起来。</p>\n<p><strong>例子与应用</strong>　一个 3×4 矩阵乘一个 4×3 矩阵，结果是 3×3。若两边全是 1，每个结果都是 4，因为相加了四个 1。</p>\n<pre><code class=\"language-python\">x, w = torch.ones(3, 4), torch.ones(4, 3)\nz = einsum(x, w, &quot;row d, d col -&gt; row col&quot;)\nassert torch.equal(z, x @ w)\n</code></pre>\n<p><strong>留意</strong>　这里使用 einops.einsum，表达式放最后，轴名可以是单词。torch.einsum 一般把表达式放最前面，常用单字母表示轴。</p>\n<p><strong>用英语复述</strong>　A dot product multiplies matching elements and sums the products.<br />\n点积先把对应位置的元素相乘，再把乘积加起来。</p>\n"
  ],
  [
   "注意力为什么要把 K 转置？",
   "<p><strong>Attention scores</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=1245s\">▶ 20:45–22:55</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=138\">课堂代码 L241、242</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>einsum(x, y, &quot;batch seq1 hidden, batch seq2 hidden -&gt; batch seq1 seq2&quot;) — Dimensions that are not named in the output are summed over.</p>\n</blockquote>\n<p><strong>中文对照</strong>　保留批次和两组位置，对没有写在输出中的特征维度求和。</p>\n<p><strong>中文补充</strong>　每个查询向量 Q 都要和每个键向量 K 做点积。两个位置轴分别叫 q 和 k，不能合并。特征轴 d 负责逐元素相乘再求和，批次轴 b 则要原样留下。</p>\n<p><strong>例子与应用</strong>　故意让 Q 有 3 个位置、K 有 5 个位置，这样容易看出方向。若各向量有 4 个特征，输出应为 (2, 3, 5)，每条样本有 15 个分数。</p>\n<pre><code class=\"language-python\">q, k = torch.randn(2, 3, 4), torch.randn(2, 5, 4)\nscores = einsum(q, k, &quot;... q d, ... k d -&gt; ... q k&quot;)\nassert scores.shape == (2, 3, 5)\nassert torch.allclose(scores, q @ k.transpose(-2, -1))\n</code></pre>\n<p><strong>留意</strong>　省略号代表前面任意数量的兼容维度，可以把同一条写法扩展到多头。这里只算原始分数，完整注意力还要缩放、按需遮罩、做 softmax 并乘 V。</p>\n<p><strong>用英语复述</strong>　Each query gets one score for every key.<br />\n每个查询和每个键之间都会得到一个分数。</p>\n"
  ],
  [
   "reduce 怎样把一根轴汇总掉？",
   "<p><strong>Reduction</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=1375s\">▶ 22:55–24:04</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=144\">课堂代码 L249</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>You can reduce a single tensor via some operation (e.g., sum, mean, max, min).</p>\n</blockquote>\n<p><strong>中文对照</strong>　可以用求和、均值、最大值、最小值等操作，把一个张量沿指定维度汇总。</p>\n<p><strong>中文补充</strong>　形状是 (批次, 位置, 特征) 时，想给每个位置算一个分数，就汇总特征轴。想给每条句子算一个表示，则汇总位置轴。二者保留的信息不同。</p>\n<p><strong>例子与应用</strong>　对 (2, 3, 4) 的全 1 张量沿特征轴求和，会得到 (2, 3)，每项为 4。若沿位置轴取均值，则得到 (2, 4)，每项为 1。</p>\n<pre><code class=\"language-python\">x = torch.ones(2, 3, 4)\na = reduce(x, &quot;b s d -&gt; b s&quot;, &quot;sum&quot;)\nb = reduce(x, &quot;b s d -&gt; b d&quot;, &quot;mean&quot;)\nprint(a.shape, b.shape)  # (2, 3), (2, 4)\n</code></pre>\n<p><strong>留意</strong>　对补齐到同一长度的句子做平均时，要把填充位置排除掉。即便填充值是 0，把填充位置也计入分母，结果仍会偏小。</p>\n<p><strong>用英语复述</strong>　The axes you keep determine what the output describes.<br />\n留下哪些轴，决定了输出描述的对象。</p>\n"
  ],
  [
   "rearrange 怎样拆头再合并？",
   "<p><strong>Multi-head layout</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=1444s\">▶ 24:04–27:30</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=151\">课堂代码 L260、261</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Sometimes, a dimension represents two dimensions ...and you want to operate on one of them.</p>\n</blockquote>\n<p><strong>中文对照</strong>　有时一根轴合并了两个维度，而你只想操作其中一个。</p>\n<p><strong>中文补充</strong>　把 8 个特征分成 2 个头，每个头分到 4 个特征。接着对每个头的 4 维向量使用同一块 4×4 权重。最后把头和特征合回去，外部仍看到 8 个特征。</p>\n<p><strong>例子与应用</strong>　形状依次是 (3, 8) → (3, 2, 4) → (3, 2, 4) → (3, 8)。若改成 3 个等宽的头，8 无法整除 3，拆分会失败。</p>\n<pre><code class=\"language-python\">x, w = torch.ones(3, 8), torch.ones(4, 4)\na = rearrange(x, &quot;s (h d) -&gt; s h d&quot;, h=2)\nb = einsum(a, w, &quot;s h d, d k -&gt; s h k&quot;)\ny = rearrange(b, &quot;s h k -&gt; s (h k)&quot;)\nassert y.shape == (3, 8) and (y == 4).all()\n</code></pre>\n<p><strong>留意</strong>　拆分只重排已有元素。示例里的中间矩阵乘法才会修改数值。若要每个头使用自己的权重，权重还需要一个 head 轴。</p>\n<p><strong>用英语复述</strong>　Splitting an axis preserves the total number of elements.<br />\n拆分一根轴不会改变元素总数。</p>\n"
  ],
  [
   "FLOPs 和 FLOP/s 差一个斜线",
   "<p><strong>Work and throughput</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=1650s\">▶ 27:30–28:45</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=166\">课堂代码 L283、284</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>FLOPs: floating-point operations (measure of computation done) · FLOP/s: floating-point operations per second (also written as FLOPS), which is used to measure the speed of hardware.</p>\n</blockquote>\n<p><strong>中文对照</strong>　FLOPs 表示做了多少次浮点运算。FLOP/s 表示每秒能完成多少次浮点运算，用来衡量速度。</p>\n<p><strong>中文补充</strong>　把浮点运算想成要处理的任务。任务总量除以处理速度才得到时间。读论文时如果看到 FLOPS 的大写 S，先从上下文确认作者说的是运算量还是每秒速率。</p>\n<p><strong>例子与应用</strong>　任务需要 6×10¹² FLOPs，设备实际达到 2×10¹² FLOP/s。相除得到 3 秒。只换设备，算法本身需要的运算量没有变。</p>\n<p><strong>留意</strong>　一次乘加常按一次乘法和一次加法计为 2 FLOPs。即便硬件能用一条指令执行，统计计算量时仍通常记作两次。</p>\n<p><strong>用英语复述</strong>　Work divided by throughput gives elapsed time.<br />\n工作量除以吞吐率就是耗时。</p>\n"
  ],
  [
   "H100 的峰值为什么要除以 2？",
   "<p><strong>Dense peak</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=1725s\">▶ 28:45–30:50</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=171\">课堂代码 L290</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>H100 has a peak performance of 1979 teraFLOP/s with sparsity, 50% without</p>\n</blockquote>\n<p><strong>中文对照</strong>　讲义使用的 H100 在满足特定稀疏条件时峰值为 1,979 TFLOP/s，普通稠密计算按它的一半估算。</p>\n<p><strong>中文补充</strong>　读取规格表要同时看卡的型号、数值格式、计算单元和稀疏条件。课堂以 H100 SXM 的稠密 BF16 Tensor Core 峰值约 989.5 TFLOP/s 为例。</p>\n<p><strong>算一遍</strong>　8 张卡按该稠密峰值连续运行 7 天，理论上约完成 4.79×10²¹ FLOPs。若利用率 50%，约为 2.39×10²¹ FLOPs。</p>\n<p><strong>留意</strong>　这里的减半与第 3 页的 50% 利用率含义不同。第一次是选择适用的峰值，第二次才是估计实际训练能发挥多少。</p>\n<p><strong>用英语复述</strong>　Match the advertised peak to the precision and sparsity of your workload.<br />\n选择与当前精度和稀疏条件相符的标称峰值。</p>\n"
  ],
  [
   "矩阵乘法的 2BDK 从哪来？",
   "<p><strong>Matrix multiplication</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=1850s\">▶ 30:50–33:00</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=187\">课堂代码 L314</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>We have one multiplication (x[i][j] * w[j][k]) and one addition per (i, j, k) triple.</p>\n</blockquote>\n<p><strong>中文对照</strong>　每组行号、求和下标和列号，都对应一次乘法和一次累加。</p>\n<p><strong>中文补充</strong>　输入 X 为 B×D，权重 W 为 D×K。输出一共有 B×K 个格子，每个格子都要做一次长度为 D 的点积。于是总运算量约为 B×K×2D。</p>\n<p><strong>算一遍</strong>　取 B=2、D=3、K=4。输出共 8 格，每格需 3 乘 2 加。手算是 40 次，常用估算是 48 FLOPs。D 变大后相对误差会缩小。</p>\n<p><strong>留意</strong>　严格按手算，一个长度 D 的点积用 D 次乘法、D−1 次加法。做性能估计时通常用 2D，方便和硬件乘加峰值比较。</p>\n<p><strong>用英语复述</strong>　Each output entry is a dot product of one row and one column.<br />\n输出的每一个元素都来自一行与一列的点积。</p>\n"
  ],
  [
   "前向传播为什么约为 2NT？",
   "<p><strong>Forward pass</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=1980s\">▶ 33:00–35:12</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=196\">课堂代码 L325、326</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>FLOPs for forward pass is 2 (# tokens) (# parameters) It turns out this generalizes to Transformers (to a first-order approximation).</p>\n</blockquote>\n<p><strong>中文对照</strong>　前向传播的计算量约为 2 × token 数 × 参数量。这个估算也能一阶近似 Transformer。</p>\n<p><strong>中文补充</strong>　把上页的 D×K 看作这层的参数量 N。每来一个 token，它的特征会与这些参数做乘加。各层的参数加起来，就得到整个模型的大致运算量。</p>\n<p><strong>算一遍</strong>　4 条序列各有 512 个有效位置，共 2,048 个 token。若每个位置经过 10 亿个稠密参数，前向约需 4.096×10¹² FLOPs。</p>\n<p><strong>留意</strong>　长上下文里，位置两两交互的注意力开销会变得显著。稀疏专家模型还要看每个 token 实际激活的参数，不能无条件代入全模型参数。</p>\n<p><strong>用英语复述</strong>　A dense weight is typically used once per token in a linear layer.<br />\n在线性层中，每个 token 通常会用到各个稠密权重一次。</p>\n"
  ],
  [
   "GPU 计时为什么要等待同步？",
   "<p><strong>GPU timing</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=2112s\">▶ 35:12–37:05</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=198\">课堂代码 L328、329</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>How do our FLOPs calculations translate to wall-clock time (seconds)? Let us time it!</p>\n</blockquote>\n<p><strong>中文对照</strong>　怎样把估算的 FLOPs 换成实际经过的秒数？直接计时试试。</p>\n<p><strong>中文补充</strong>　CPU 往往把计算提交给 GPU 后就继续运行。若提交后立刻停止计时，你可能只量到了排队用时。先预热，清掉前一轮尚未完成的工作，再计时并等待本轮结束。</p>\n<p><strong>例子与应用</strong>　把同一个矩阵乘法连续执行 50 次，整组前后各同步一次，再用总时长除以 50。不要为方便测速把频繁同步塞进正式训练循环。</p>\n<pre><code class=\"language-python\">import time\nif torch.cuda.is_available():\n    a = torch.randn(1024, 1024, device=&quot;cuda&quot;)\n    for _ in range(5):\n        y = a @ a\n    torch.cuda.synchronize()\n    start = time.perf_counter()\n    for _ in range(50):\n        y = a @ a\n    torch.cuda.synchronize()\n    print((time.perf_counter() - start) / 50, &quot;s&quot;)\n</code></pre>\n<p><strong>留意</strong>　用于测速的输入应提前准备好。如果把随机初始化和 CPU 到 GPU 的传输也算进去，测到的就不再是单独的矩阵乘法时间。</p>\n<p><strong>用英语复述</strong>　Wait for queued work to finish before stopping the timer.<br />\n停止计时前，要等排队的任务真正完成。</p>\n"
  ],
  [
   "MFU 和任务管理器里的 GPU 利用率一样吗？",
   "<p><strong>Model FLOPs utilization</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=2225s\">▶ 37:05–40:28</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=234\">课堂代码 L340、342</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Definition: (actual FLOP/s) / (promised FLOP/s) [ignore communication/overhead] Usually, MFU of ≥ 0.5 is quite good (and will be higher if matmuls dominate)</p>\n</blockquote>\n<p><strong>中文对照</strong>　模型浮点运算利用率等于实际有效运算速率除以理论峰值。课堂认为能达到 50% 往往已相当不错。</p>\n<p><strong>中文补充</strong>　GPU 持续忙碌时，可能在搬数据，也可能在运行许多小算子。MFU 只问模型需要的有效运算，每秒完成了多少，占对应硬件峰值的几成。</p>\n<p><strong>算一遍</strong>　假设一张卡每秒完成 400 TFLOPs 的有效模型运算，稠密峰值是 989.5 TFLOP/s，那么 MFU 约为 <strong>40.4%</strong>。</p>\n<p><strong>留意</strong>　多卡峰值要乘卡数。端到端计时里有通信、等待和重算等开销，它们会拉低有效吞吐率。模型 FLOPs 的计算口径也要一致。</p>\n<p><strong>用英语复述</strong>　A busy GPU may still deliver low model throughput.<br />\n即便 GPU 很忙，模型的有效吞吐率也可能很低。</p>\n"
  ],
  [
   "显存容量够，为什么还会慢？",
   "<p><strong>Memory bandwidth</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=2428s\">▶ 40:28–42:27</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=251\">课堂代码 L438、439</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Accelerator speed (FLOP/s) · Memory bandwidth (bytes/s)</p>\n</blockquote>\n<p><strong>中文对照</strong>　两个关键速度是加速器每秒能做多少运算，以及显存每秒能搬多少字节。</p>\n<p><img src=\"assets/images/figure-07.png\" alt=\"显存与计算单元之间的数据搬运\" /></p>\n<p><strong>中文补充</strong>　容量决定能放多少数据，带宽决定每秒能读写多少数据。这里讨论 GPU 的显存与计算单元之间的数据搬运，和第 13 页 CPU 到 GPU 的复制是两条不同的路径。</p>\n<p><strong>例子与应用</strong>　读取 3.35 GB 数据，若能用满 3.35 TB/s 带宽，光读取约需 1 毫秒。再多写回 3.35 GB，总流量翻倍。</p>\n<p><strong>留意</strong>　假设计算与搬运能充分重叠，总时间至少受两者中较慢的一项限制。实际还包含启动、调度等开销，所以该估计更接近理想下界。</p>\n<p><strong>用英语复述</strong>　Count bytes transferred as well as bytes stored.<br />\n既要算存放了多少字节，也要算传输了多少字节。</p>\n"
  ],
  [
   "ReLU 只做一次比较，为什么还要等？",
   "<p><strong>ReLU</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=2547s\">▶ 42:27–45:52</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=267\">课堂代码 L468、469</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Memory-bound: communication time &gt; computation time · Compute-bound: computation time &gt; communication time</p>\n</blockquote>\n<p><strong>中文对照</strong>　搬数据比做计算耗时，就受内存带宽限制。做计算耗时更长，则受算力限制。</p>\n<p><strong>中文补充</strong>　ReLU 会把负数置零，正数原样保留。每个 BF16 输入读 2 字节，结果写 2 字节，一共 4 字节。课堂把一次比较近似记作一个操作。</p>\n<p><strong>算一遍</strong>　对 1,048,576 个元素，流量约为 4 MiB。操作强度约等于 n ÷ (4n) = <strong>0.25 次操作/字节</strong>。</p>\n<p><strong>留意</strong>　只算读取会得到 1/2，漏掉了写回。老师在约 46:59 更正为 1/4。这里按独立算子估计，实际融合执行可能省掉中间读写。</p>\n<p><strong>用英语复述</strong>　Count both the input read and the output write.<br />\n别漏算输入读取和输出写回中的任何一项。</p>\n"
  ],
  [
   "怎么一眼判断算力瓶颈和带宽瓶颈？",
   "<p><strong>Arithmetic intensity</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=2752s\">▶ 45:52–48:23</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=271\">课堂代码 L474、477</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Accelerator intensity: how much work can the accelerator do per byte transferred? Arithmetic intensity: how much actual work per byte for this workload?</p>\n</blockquote>\n<p><strong>中文对照</strong>　硬件强度衡量硬件每搬一字节最多能做多少运算。算术强度衡量这项任务每搬一字节实际要做多少运算。</p>\n<p><strong>中文补充</strong>　先把硬件的峰值算力除以峰值带宽，得到分界值。再把算法的运算量除以读写总字节数，得到任务强度。用相同单位比较这两个量。</p>\n<p><strong>算一遍</strong>　课堂 H100 的分界值约为 989.5×10¹² ÷ (3.35×10¹²) = <strong>295.4 FLOP/字节</strong>。ReLU 的 0.25 远在它左边。</p>\n<pre><code class=\"language-python\">threshold = 989.5e12 / 3.35e12\nfor intensity in (0.25, 5, 1024/3):\n    print(&quot;偏带宽&quot; if intensity &lt; threshold else &quot;偏算力&quot;)\n</code></pre>\n<p><strong>留意</strong>　低于分界值时，优先减少数据搬运或提高复用。高于分界值时，再优先检查矩阵计算效率。实际瓶颈仍需实测验证。</p>\n<p><strong>用英语复述</strong>　Compare work per byte against the hardware threshold.<br />\n用每字节的工作量与硬件分界值比较。</p>\n"
  ],
  [
   "GELU 算得更多，耗时也会成倍增加吗？",
   "<p><strong>GELU</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=2903s\">▶ 48:23–49:45</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=291\">课堂代码 L502、503</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Note that GeLU does more work than ReLU per byte moved, so it has higher arithmetic intensity. But still memory-bound!</p>\n</blockquote>\n<p><strong>中文对照</strong>　GELU 每搬一字节做的运算比 ReLU 多，因此算术强度更高，但仍可能受带宽限制。</p>\n<p><strong>中文补充</strong>　GELU 在 0 附近比较平滑，计算比简单截断复杂。若输入和输出都是 BF16，两者仍然都是每个元素读写约 4 字节。</p>\n<p><strong>算一遍</strong>　按每元素约 20 次运算估算，GELU 强度为 20 ÷ 4 = 5 FLOP/字节。它高于 ReLU，但仍远小于 295.4。</p>\n<p><strong>留意</strong>　20 次运算是课堂为理解数量级采用的假设，具体次数与实现有关。即便同属带宽受限，两者实测时间也未必完全相同。</p>\n<p><strong>用英语复述</strong>　Extra arithmetic may have little effect when memory traffic dominates.<br />\n数据搬运主导耗时时，多做一些运算可能影响很小。</p>\n"
  ],
  [
   "点积和矩阵乘向量慢在哪里？",
   "<p><strong>Dot product and GEMV</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=2985s\">▶ 49:45–51:21</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=303\">课堂代码 L516、520、532、536</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Dot product · arithmetic_intensity = flops / bytes  # ~1/2. Matrix-vector product · arithmetic_intensity = flops / bytes  # ~1. Memory-bound!</p>\n</blockquote>\n<p><strong>中文对照</strong>　点积的算术强度约为 0.5，矩阵乘向量约为 1。两者都容易受到内存带宽限制。</p>\n<p><strong>中文补充</strong>　长度为 n 的两个 BF16 向量做点积，要读 4n 字节，约做 2n 次运算。换成 n×n 的矩阵乘一个向量，向量可以多次复用，但权重矩阵大多只读一次、用一次。</p>\n<p><strong>算一遍</strong>　点积强度约 2n/(4n+2) → 0.5。矩阵乘向量约 2n²/(2n²+4n) → 1。它们都远低于课堂的硬件分界值。</p>\n<p><strong>留意</strong>　输出也需要写回。点积输出只有一个数，矩阵乘向量输出 n 个数。n 足够大时，权重的读取量占了大头。</p>\n<p><strong>用英语复述</strong>　A single vector offers little opportunity to reuse matrix weights.<br />\n只处理一个向量时，矩阵中的权重很少能重复利用。</p>\n"
  ],
  [
   "矩阵乘矩阵为什么更能用足 GPU？",
   "<p><strong>Data reuse</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=3081s\">▶ 51:21–52:25</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=332\">课堂代码 L551、553</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Finally, compute-bound! As long as we have large matrices, we're compute-bound (saturating the accelerator).</p>\n</blockquote>\n<p><strong>中文对照</strong>　矩阵足够大时，计算可能成为主要限制。</p>\n<p><strong>中文补充</strong>　两张 n×n 的 BF16 矩阵相乘，若各从显存读取一次，结果写回一次，流量约为 6n² 字节。运算量却有约 2n³ FLOPs。矩阵越大，每次读进来的数越有机会反复使用。</p>\n<p><strong>算一遍</strong>　强度约为 2n³/(6n²) = n/3。n=256 时约 85，n=1,024 时约 341。后者已经跨过 295.4 这条线。</p>\n<pre><code class=\"language-python\">for n in (256, 512, 1024, 2048):\n    flops = 2 * n**3\n    traffic = 3 * n**2 * 2\n    print(n, round(flops / traffic, 1))\n</code></pre>\n<p><strong>留意</strong>　这是理想数据复用下的模型。缓存容量、分块方式、矩阵形状和硬件指令都会影响实际表现。超过分界值并不保证一定跑满。</p>\n<p><strong>用英语复述</strong>　Large matrix products can reuse values across many output entries.<br />\n大型矩阵乘法可以在多个输出元素之间重复利用输入值。</p>\n"
  ],
  [
   "为什么训练和逐字生成的速度不同？",
   "<p><strong>Prefill and decode</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=3145s\">▶ 52:25–55:49</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=334\">课堂代码 L554、555</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Training Transformers involves big matrix multiplications Matrix-vector product is what happens during inference, which is why inference is memory-bound.</p>\n</blockquote>\n<p><strong>中文对照</strong>　训练 Transformer 常做大型矩阵乘法。生成时常遇到矩阵乘向量，因此容易受到显存带宽限制。</p>\n<p><strong>中文补充</strong>　训练时很多位置可以一起乘同一块权重。生成新 token 时，单个请求通常要等上一个 token 确定后才能继续。读取大块权重后，可能只为这一个位置做运算。</p>\n<p><strong>例子与应用</strong>　同一份权重一次服务 16 条请求，可以增加复用，提高总吞吐量。但如果需要等待凑批，单个用户的等待时间也可能增加。</p>\n<p><strong>留意</strong>　推理也分阶段。处理整段提示词叫 prefill，通常更像大矩阵乘法。逐步输出叫 decode，小批量时更容易受带宽限制。长上下文还需关注 KV 缓存的读写。</p>\n<p><strong>用英语复述</strong>　Batching lets several requests share a read of the same weights.<br />\n批处理能让多条请求共用一次权重读取。</p>\n"
  ],
  [
   "Roofline 图应该从哪儿读？",
   "<p><strong>Roofline model</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=3349s\">▶ 55:49–57:05</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=340\">课堂代码 L561、565</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>We can visualize the relationship between arithmetic intensity and performance using roofline plots. Kink is the accelerator intensity (transition from memory-bound to compute-bound)</p>\n</blockquote>\n<p><strong>中文对照</strong>　屋顶线图展示算术强度和性能之间的关系。曲线折点对应硬件从带宽受限转向算力受限的分界。</p>\n<p><img src=\"assets/images/figure-08.webp\" alt=\"屋顶线与算术强度\" /></p>\n<p><strong>中文补充</strong>　先在横轴找到任务每个字节能做的运算数，再向上看到对应硬件曲线。斜线部分的上限等于带宽乘算术强度，水平部分的上限由峰值算力决定。</p>\n<p><strong>算一遍</strong>　假设任务强度为 10 FLOP/字节，带宽 3.35 TB/s 对应 33.5 TFLOP/s。它小于 989.5 TFLOP/s，取较小值作为理论上限。</p>\n<p><strong>留意</strong>　图中的具体硬件曲线用来学习读图。下面的数值另用本讲 H100 参数计算。若实测点远低于上限，可能还存在并行度不足或调度开销。</p>\n<p><strong>用英语复述</strong>　The lower of the two ceilings sets the performance bound.<br />\n两个性能上限中较低的那个决定最终上限。</p>\n"
  ],
  [
   "把单个矩阵乘法堆成网络",
   "<p><strong>Network depth</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=3425s\">▶ 57:05–59:10</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=351\">课堂代码 L572</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Consider a deep network with L layers and D-dimensional inputs, activations, and outputs.</p>\n</blockquote>\n<p><strong>中文对照</strong>　考虑一个有 L 层的深度网络。输入、各层激活和输出都是 D 维。</p>\n<p><img src=\"assets/images/figure-09.png\" alt=\"课堂使用的多层神经网络\" /></p>\n<p><strong>中文补充</strong>　课堂网络每层先乘一块 D×D 的权重，再做 ReLU。每层都有自己的权重，ReLU 本身没有可训练参数。输入有 B 行时，每层输出仍是 B×D。</p>\n<p><strong>算一遍</strong>　D=8、L=3 时，不带偏置的网络共有 3×8×8 = <strong>192 个参数</strong>。把批大小从 4 改到 8，参数量不变，激活数据量约翻倍。</p>\n<pre><code class=\"language-python\">from torch import nn\nnet = nn.Sequential(*[\n    nn.Sequential(nn.Linear(8, 8, bias=False), nn.ReLU())\n    for _ in range(3)\n])\nassert sum(p.numel() for p in net.parameters()) == 192\n</code></pre>\n<p><strong>留意</strong>　PyTorch 中把多个模块放进 nn.ModuleList，框架才能通过父模型找到它们的参数。只放进普通 Python 列表，可能导致优化器遗漏这些层。</p>\n<p><strong>用英语复述</strong>　Adding layers increases the number of weights in this network.<br />\n这个网络的层数增加时，权重数量也会增加。</p>\n"
  ],
  [
   "调用 backward 后，梯度怎么来的？",
   "<p><strong>Autograd</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=3550s\">▶ 59:10–60:08</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=396\">课堂代码 L357、363</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Forward pass: compute loss · Backward pass: compute gradients</p>\n</blockquote>\n<p><strong>中文对照</strong>　前向传播计算损失，反向传播计算梯度。</p>\n<p><strong>中文补充</strong>　输入 x=(1,2,3)，权重 w=(1,1,1)。点积得到预测值 6，目标是 5。损失为 0.5×(6−5)²=0.5。预测比目标高 1，损失对预测的导数就是 1。</p>\n<p><strong>例子与应用</strong>　若把目标改成 7，预测仍为 6，误差变成 −1，梯度变成 (−1,−2,−3)。损失大小和刚才一样，更新方向却相反。</p>\n<pre><code class=\"language-python\">x = torch.tensor([1., 2., 3.])\nw = torch.ones(3, requires_grad=True)\nloss = 0.5 * (x @ w - 5)**2\nloss.backward()\nprint(w.grad)  # tensor([1., 2., 3.])\n</code></pre>\n<p><strong>留意</strong>　再乘上预测对各个权重的导数，也就是对应输入值，就得到 w.grad。默认情况下，需要梯度的叶子张量会保留梯度，中间结果一般不会自动保留。</p>\n<p><strong>用英语复述</strong>　The gradient tells us how a small change in a weight affects the loss.<br />\n梯度说明权重发生微小变化时，损失会怎样变化。</p>\n"
  ],
  [
   "反向传播为什么要保留中间结果？",
   "<p><strong>Saved activations</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=3608s\">▶ 60:08–62:00</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=414\">课堂代码 L379、395</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Define a simplified model (2-layer linear network): Let's focus on the second layer h1 --w2--&gt; h2.</p>\n</blockquote>\n<p><strong>中文对照</strong>　先定义一个简化的两层线性网络，再把注意力放到从 h1 经过 w2 得到 h2 的第二层。</p>\n<p><strong>中文补充</strong>　设第一层 h1=XW1，第二层 h2=h1W2。反向时，已知最终损失对 h2 的影响，还得知道当时输入了什么 h1，才能算 W2 应该往哪个方向调整。</p>\n<p><strong>例子与应用</strong>　若 h1 的形状为 (4,8)，W2 为 (8,3)，则 h2 为 (4,3)。更新 W2 需要得到同样为 (8,3) 的梯度，继续往前传还要得到 (4,8) 的梯度。</p>\n<p><strong>留意</strong>　这就是激活值占显存的原因之一。推理通常无需为反向保留整条计算链，但自回归推理可能另外保存 KV 缓存。</p>\n<p><strong>用英语复述</strong>　The backward pass needs information from the forward pass.<br />\n反向传播需要用到前向传播留下的信息。</p>\n"
  ],
  [
   "用形状推导两个梯度公式",
   "<p><strong>Matrix gradients</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=3720s\">▶ 62:00–65:00</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=429\">课堂代码 L402、403、404</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>We need to compute: · h1.grad = d loss / d h1 · w2.grad = d loss / d w2</p>\n</blockquote>\n<p><strong>中文对照</strong>　要算两样东西，分别是损失对输入激活 h1 的梯度，以及损失对权重 w2 的梯度。</p>\n<p><strong>中文补充</strong>　把当前层写成 Y=XW，令 G 为损失对 Y 的梯度。每个输入特征会影响多个输出，所以用 G 乘 W 的转置汇总。每个权重在多条样本中共用，所以还要沿批次把贡献加起来。</p>\n<p><strong>例子与应用</strong>　输入梯度 dX = G @ W.T，形状 (B,K)×(K,D) → (B,D)。权重梯度 dW = X.T @ G，形状 (D,B)×(B,K) → (D,K)。</p>\n<pre><code class=\"language-python\">x = torch.randn(4, 8, requires_grad=True)\nw = torch.randn(8, 3, requires_grad=True)\ng = torch.randn(4, 3)\n(x @ w).backward(g)\nassert torch.allclose(x.grad, g @ w.T)\nassert torch.allclose(w.grad, x.T @ g)\n</code></pre>\n<p><strong>留意</strong>　X 是 B×D，W 是 D×K，G 是 B×K。梯度一定和被求导的对象同形。先检查形状，再依据链式法则确认数值。</p>\n<p><strong>用英语复述</strong>　A gradient has the same shape as the quantity it belongs to.<br />\n梯度和被求导的张量形状一致。</p>\n"
  ],
  [
   "终于能解释训练公式 6NT",
   "<p><strong>Training FLOPs</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=3900s\">▶ 65:00–67:05</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=441\">课堂代码 L420、421、422</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Forward pass: 2 (# data points) (# parameters) FLOPs · Backward pass: 4 (# data points) (# parameters) FLOPs · Total: 6 (# data points) (# parameters) FLOPs</p>\n</blockquote>\n<p><strong>中文对照</strong>　前向约需 2 倍数据量乘参数量。反向约需 4 倍，合计约为 6 倍。</p>\n<p><strong>中文补充</strong>　前向做一次矩阵乘法，反向分别为输入和权重做两次规模相近的矩阵乘法。于是每个参数、每个 token 的主要工作约为 2+2+2=6 次浮点运算。</p>\n<p><strong>算一遍</strong>　10 亿参数的模型训练 20 亿个 token，计算量约为 6×10⁹×2×10⁹ = 1.2×10¹⁹ FLOPs。回看第 3 页，就能从头复算训练天数。</p>\n<p><strong>留意</strong>　估算单步时，T 指该步实际处理的 token 数。估算整次训练时，T 才指整个训练过程的 token 数。长序列注意力、激活重算和优化器更新等可能带来额外工作。</p>\n<p><strong>用英语复述</strong>　Two backward matrix products usually accompany one forward product.<br />\n一次前向矩阵乘法通常对应两次反向矩阵乘法。</p>\n"
  ],
  [
   "优化器为什么也要占显存？",
   "<p><strong>Optimizer state</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=4025s\">▶ 67:05–69:05</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=458\">课堂代码 L624、657</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Adam = RMSProp + momentum Customary to use fp32 for stability (accumulating averages over powers over many steps)</p>\n</blockquote>\n<p><strong>中文对照</strong>　Adam 结合了类似 RMSProp 的自适应缩放和动量。为了长期稳定地累积统计量，常用 FP32 保存状态。</p>\n<p><strong>中文补充</strong>　普通 SGD 根据当前梯度更新参数。AdaGrad 为每个参数累积过去的梯度平方和。Adam 则记两份会随时间衰减的统计量，分别追踪梯度的方向和平方的大小。</p>\n<p><strong>算一遍</strong>　一个参数的一份 FP32 历史记录占 4 字节。10 亿个参数保存两份这样的记录就需要约 8 GB，可能比低精度权重本身大得多。</p>\n<p><strong>留意</strong>　Adam 还包含偏差修正等细节。讲义里的短式用于解释思路。AdamW 把权重衰减和梯度更新解耦，通常仍要保留这两份状态。</p>\n<p><strong>用英语复述</strong>　Adam tracks a moving average of gradients and of squared gradients.<br />\nAdam 分别跟踪梯度和梯度平方的移动平均值。</p>\n"
  ],
  [
   "怎样列一张不会重复计费的显存表？",
   "<p><strong>Memory breakdown</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=4145s\">▶ 69:05–72:04</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=506\">课堂代码 L658</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>4 bytes/parameter for storing second moments, Adam requires 8 bytes/parameter for storing first and second moments</p>\n</blockquote>\n<p><strong>中文对照</strong>　每个参数保存一份二阶统计量需要 4 字节。Adam 保存一阶和二阶两份统计量，共需 8 字节。</p>\n<p><strong>中文补充</strong>　令 N 是参数个数。按 BF16 权重和梯度计算，两者各为 2N 字节。再加 FP32 状态，AdaGrad 总计约 8N 字节，Adam 约 12N 字节。激活值另算。</p>\n<p><strong>算一遍</strong>　简化网络若每层存一份 BF16 激活，再加约 2BDL 字节。取 B=4、D=8、L=3，N=192，Adam 状态连同权重和梯度占 2,304 字节，激活另占约 192 字节。</p>\n<pre><code class=\"language-python\">B, D, L = 4, 8, 3\nN = D * D * L\nprint((2+2+4+4)*N + 2*B*D*L)  # 2496 字节\n</code></pre>\n<p><strong>留意</strong>　讲义代码中 parameter_memory 已经是字节数，后面又乘了系数，与文字的每参数口径有出入。这里统一从参数个数 N 起算。若实际梯度是 FP32，要把梯度一项改为 4N。</p>\n<p><strong>用英语复述</strong>　Use the parameter count as the starting point for every term.<br />\n对每一类与参数有关的存储，都从参数个数重新算起。</p>\n"
  ],
  [
   "串起来看一次完整的参数更新",
   "<p><strong>Training loop</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=4324s\">▶ 72:04–72:30</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=548\">课堂代码 L723、727、730、731</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Forward (compute loss) → Backward (compute gradients) → Update parameters</p>\n</blockquote>\n<p><strong>中文对照</strong>　前向计算损失，反向计算梯度，再由优化器更新参数。</p>\n<p><strong>中文补充</strong>　老师在这里略过了完整循环。补看最小流程，先清除上一次更新留下的梯度，再预测和计算损失，调用 backward 计算梯度，最后由优化器执行 step 更新参数。</p>\n<p><strong>例子与应用</strong>　先用单个样本反复训练，观察损失是否整体下降。若始终不变，检查参数是否交给了优化器，梯度是否为空，以及是否真的执行了 step。</p>\n<pre><code class=\"language-python\">model = torch.nn.Linear(3, 1)\nopt = torch.optim.SGD(model.parameters(), lr=0.01)\nx, y = torch.ones(4, 3), torch.ones(4, 1)\nopt.zero_grad(set_to_none=True)\nloss = (model(x) - y).square().mean()\nloss.backward()\nopt.step()\n</code></pre>\n<p><strong>留意</strong>　只调用 backward 不会替你改权重。相反，如果在 backward 和 step 之间先清空梯度，优化器可能没有任何可以使用的更新信号。</p>\n<p><strong>用英语复述</strong>　The optimizer applies the update after gradients have been computed.<br />\n梯度算完后，优化器才执行参数更新。</p>\n"
  ],
  [
   "显存一次只放得下 256 条，怎么训练 1,024 条？",
   "<p><strong>Gradient accumulation</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=4350s\">▶ 72:30–73:35</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=952\">课堂代码 L742、743、744</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Compute gradient on micro batches · Accumulate the gradients (don't zero it out) · Every batch_size / micro_batch_size steps, update the parameters and zero out the gradients</p>\n</blockquote>\n<p><strong>中文对照</strong>　分别计算各个微批次的梯度。中间保留梯度，攒够一整个批次后才更新参数并清空梯度。</p>\n<p><strong>中文补充</strong>　把 1,024 条样本分为 4 组，每组 256 条。每组算完就反向，释放这组计算图的中间值，参数梯度则继续累加。最终只更新一次。</p>\n<p><strong>例子与应用</strong>　若四组平均梯度分别为 2、4、6、8，大批次平均梯度是 5。直接相加得到 20，除以 4 才能恢复正确尺度。</p>\n<pre><code class=\"language-python\"># 沿用第 40 页的 model 和 opt\nx, y = torch.randn(1024, 3), torch.randn(1024, 1)\nopt.zero_grad(set_to_none=True)\nfor a, b in zip(x.chunk(4), y.chunk(4)):\n    loss = (model(a) - b).square().mean()\n    (loss / 4).backward()\nopt.step()\n</code></pre>\n<p><strong>留意</strong>　当四组等大且每组损失都已取均值，每次反向前把损失除以 4。若每组有效 token 数不同，应按有效数量加权。批归一化等跨样本操作也会影响等价性。</p>\n<p><strong>用英语复述</strong>　Four smaller backward passes can feed a single optimizer step.<br />\n四次小批次反向传播可以合并为一次优化器更新。</p>\n"
  ],
  [
   "激活检查点到底省了什么？",
   "<p><strong>Activation checkpointing</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=4415s\">▶ 73:35–75:06</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=974\">课堂代码 L769、770、771</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Forward pass: keep only activations at subset of layers · Backward pass: recompute the missing activations from the last checkpoint · Philosophy: tradeoff memory for compute</p>\n</blockquote>\n<p><strong>中文对照</strong>　前向只保留部分层的激活，反向时从上一个检查点重算缺少的值。这样能用额外计算换取显存空间。</p>\n<p><strong>中文补充</strong>　想象有 12 道连续的算式。每做完 4 道才记一次结果。回头需要第 7 道的中间数时，就从第 4 道的结果开始往前重算。</p>\n<p><strong>例子与应用</strong>　如果显存主要花在大批量激活上，先试梯度累积。若单个微批次也被网络深度压垮，再考虑重算。两种方法可以组合使用。</p>\n<pre><code class=\"language-python\">from torch.utils.checkpoint import checkpoint\nblock = torch.nn.Sequential(torch.nn.Linear(8, 8),\n                            torch.nn.ReLU())\nx = torch.randn(4, 8, requires_grad=True)\ny = checkpoint(block, x, use_reentrant=False)\ny.sum().backward()\n</code></pre>\n<p><strong>留意</strong>　这里的 checkpoint 是训练过程中暂存的中间激活。用来断电恢复的模型存档则会写入权重、优化器状态等，二者用途不同。</p>\n<p><strong>用英语复述</strong>　Recompute selected intermediate results when they are needed.<br />\n需要用到某些中间结果时，再重新计算它们。</p>\n"
  ],
  [
   "检查点隔几层存一次？",
   "<p><strong>Checkpoint spacing</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=4506s\">▶ 75:06–76:16</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=980\">课堂代码 L786、787</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>How frequently to checkpoint? If store each layer's activations, then activation memory is O(L) and no recomputation.</p>\n</blockquote>\n<p><strong>中文对照</strong>　应该以多高的频率保存检查点？若保留每层的激活，内存需求随层数线性增长，反向时无需重算。</p>\n<p><strong>中文补充</strong>　假设 L 层的激活大小都差不多，每 k 层保存一个边界。长期保留约 L/k 份，反向处理一段时临时保留约 k 份。把两部分加起来，得到 L/k+k。</p>\n<p><strong>算一遍</strong>　L=100 时，每 10 层存一次，约需 10 份边界和 10 份段内激活。若每 2 层存一次，则约需 50+2 份。实际分段还要考虑层大小和耗时。</p>\n<pre><code class=\"language-python\">from math import ceil\nfor k in (2, 5, 10, 20, 50):\n    print(k, ceil(100/k) + k)  # 边界数 + 段长\n</code></pre>\n<p><strong>留意</strong>　当 k 接近 √L 时，两项大致相等。这里的 √L 描述存储规模和单段长度。若各段各重算一次，所有段合计的额外前向工作仍约随 L 线性增长。</p>\n<p><strong>用英语复述</strong>　Shorter segments require more saved boundaries.<br />\n分段越短，需要保存的边界就越多。</p>\n"
  ],
  [
   "遇到新模型，先问哪四个问题？",
   "<p><strong>Review</strong>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ&amp;t=4576s\">▶ 76:16–77:25</a>　·　<a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording&amp;step=986\">课堂代码 L63、66、68</a></p>\n<p><strong>讲义英文节选</strong></p>\n<blockquote>\n<p>Everything is operations on tensors (parameters, gradients, activations, optimizer states, data) · Arithmetic intensity / roofline analysis: compute-bound or memory-bound? · Gradient accumulation, activation checkpointing: reduce memory to use bigger batch sizes</p>\n</blockquote>\n<p><strong>中文对照</strong>　模型训练围绕张量运算展开。用算术强度和屋顶线判断瓶颈。用梯度累积与激活检查点减少显存占用。</p>\n<p><strong>中文补充</strong>　第一，输入和权重各是什么形状？第二，峰值时哪些张量同时存在？第三，运算量和读写量各是多少？第四，当前困难是放不下、搬不动，还是算得太慢？</p>\n<p><strong>例子与应用</strong>　自测一个 7B 稠密模型训练 100B 个 token。按本讲假设，训练量约 <strong>4.2×10²¹ FLOPs</strong>，Adam 常驻状态连同权重、梯度约 <strong>84 GB</strong>。一张 80 GB 卡在加入激活之前就已放不下。</p>\n<p><strong>留意</strong>　回顾路线可以按问题选择。估算训练预算看第 3、4、37、39 页。读注意力代码看第 14 至 18 页。排查性能看第 23 至 32 页。显存不足看第 39 至 43 页。</p>\n<p><strong>用英语复述</strong>　Check shapes, storage, data movement and computation together.<br />\n把形状、存储、数据搬运和计算放在一起分析。</p>\n"
  ]
 ],
 "prep": "<p>计算示例使用 Python 3。张量示例需要 PyTorch 2.x 与 einops 0.6 或更高版本。请先运行以下导入。第 10、23 页的 GPU 示例在没有 CUDA 时会跳过。</p>\n<pre><code class=\"language-python\">import torch\nfrom einops import einsum, reduce, rearrange\n</code></pre>\n<p><strong>符号速查</strong>　N 表示参数个数，T 表示处理的 token 总数，B 表示批次中的样本数或展平后矩阵的行数，D 表示输入特征数，K 表示输出特征数，L 表示层数。token 是分词器切出的单位，可能是一个字、一个词的一部分或标点。</p>\n",
 "sources": "<ul>\n<li><a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/\">Stanford CS336 课程表</a> · <a rel=\"noopener\" target=\"_blank\" href=\"https://www.youtube.com/watch?v=kuYAsz7zspQ\">第 2 讲录像</a> · <a rel=\"noopener\" target=\"_blank\" href=\"https://cs336.stanford.edu/lectures/?trace=lecture_02_recording\">录课版讲义及配图</a> · <a rel=\"noopener\" target=\"_blank\" href=\"https://github.com/stanford-cs336/lectures\">课程代码仓库</a></li>\n<li>分段时间参考 <a rel=\"noopener\" target=\"_blank\" href=\"https://github.com/xuhu0115/CS336_2026_Spring_learning_notes/tree/HEAD/caption\">xuhu0115 整理的英文字幕</a>，部分时间取在话题切换处。英文引文取自录课版讲义，保留原有用词，省去部分列表标记和链接。第 16、29、40 页结合代码和注释整理。</li>\n<li><a rel=\"noopener\" target=\"_blank\" href=\"https://docs.pytorch.org/docs/stable/tensors.html\">PyTorch 张量</a> · <a rel=\"noopener\" target=\"_blank\" href=\"https://docs.pytorch.org/docs/stable/amp.html\">混合精度 AMP</a> · <a rel=\"noopener\" target=\"_blank\" href=\"https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html\">自动求导</a> · <a rel=\"noopener\" target=\"_blank\" href=\"https://docs.pytorch.org/docs/stable/checkpoint.html\">激活重算</a></li>\n<li><a rel=\"noopener\" target=\"_blank\" href=\"https://einops.rocks/1-einops-basics/\">einops 官方教程</a> · <a rel=\"noopener\" target=\"_blank\" href=\"https://www.nvidia.com/en-us/data-center/h100/\">NVIDIA H100 规格</a> · <a rel=\"noopener\" target=\"_blank\" href=\"https://jax-ml.github.io/scaling-book/roofline/\">Roofline 图与性能分析</a></li>\n<li><a rel=\"noopener\" target=\"_blank\" href=\"https://arxiv.org/abs/1710.03740\">混合精度训练论文</a> · <a rel=\"noopener\" target=\"_blank\" href=\"https://arxiv.org/abs/2209.05433\">FP8 格式论文</a> · <a rel=\"noopener\" target=\"_blank\" href=\"https://arxiv.org/abs/1604.06174\">减少训练显存的重算方法</a></li>\n</ul>\n"
};
