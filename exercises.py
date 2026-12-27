"""Browser exercises for lecture 02. Sections without a cell here reuse the notes."""
# %% 01
# 在同一计算预算下，找出验证损失最低的模型（示例数据）
runs = {1: 2.86, 3: 2.61, 7: 2.53, 13: 2.64}
best = min(runs, key=runs.get)
print("最佳模型", best, "B，验证损失", runs[best])
# %% 02
N, T = 7e9, 150e9
print("训练计算量", 6 * N * T, "FLOPs")
print("每参数 12 字节时，训练状态占", 12 * N / 1e9, "GB")
# %% 05
from math import prod
shape = (2, 4, 8)
print("维度数", len(shape), "元素数", prod(shape))
# %% 06
import struct
bits = int.from_bytes(struct.pack(">f", -3.25), "big")
s = f"{bits:032b}"
print("符号位", s[0], "指数", s[1:9], "尾数", s[9:])
# %% 07
rows, cols = 12288 * 4, 12288
for size in (4, 2, 1):
    print(size, "字节/元素 →", rows * cols * size / 2**20, "MiB")
# %% 08
import struct
for x in (1e-4, 1e-7, 1e-8):
    half = struct.unpack("e", struct.pack("e", x))[0]
    print(x, "→ FP16", half)
# %% 09
import struct
# 有限正数，从 FP32 舍入到 BF16，恰好居中时取偶数
for x in (1e-8, 1.001, 1.01):
    bits = int.from_bytes(struct.pack(">f", x), "big")
    hi = (bits + 32767 + ((bits >> 16) & 1)) >> 16
    print(x, "→ BF16", struct.unpack(">f", (hi << 16).to_bytes(4, "big"))[0])
# %% 10
# 每个参数对应权重、梯度、两份 Adam 状态
for sizes in [(4, 4, 4, 4), (2, 2, 4, 4)]:
    print(sizes, "→", sum(sizes) * 7e9 / 1e9, "GB")
# %% 11
for exponent, mantissa in [(4, 3), (5, 2)]:
    print("总位数", 1 + exponent + mantissa, "在 1 附近的步长", 2**-mantissa)
# %% 12
# 每 16 个 4 位值共用一个 8 位缩放因子
block, scale_bits = 16, 8
print("平均每个值占", 4 + scale_bits / block, "位（不计全局缩放）")
# %% 13
# 只计算数据，忽略显存分配器的额外开销
rows, cols, copies = 32, 32, 2
print("搬到 GPU 的数据", rows * cols * copies * 4, "字节")
# %% 14
batch, seq, hidden = 2, 3, 4
x = [[[100*b + 10*s + h for h in range(hidden)]
      for s in range(seq)] for b in range(batch)]
y = [list(zip(*sample)) for sample in x]
print("交换后", len(y), len(y[0]), len(y[0][0]))
print(x[0][1][2], y[0][2][1])
# %% 15
x, w = [[1, 2], [3, 4]], [[5, 6], [7, 8]]
def dot(a, b):
    return sum(i*j for i, j in zip(a, b))
print([[dot(row, col) for col in zip(*w)] for row in x])
# %% 16
q = [[1, 2], [0, 1]]
k = [[2, 0], [1, 1], [0, 3]]
scores = [[sum(a*b for a, b in zip(u, v)) for v in k] for u in q]
print("Q @ K.T =", scores)
# %% 17
x = [[1, 2, 3], [4, 5, 6]]
print("按行求和", [sum(row) for row in x])
print("按列取平均", [sum(col)/len(col) for col in zip(*x)])
# %% 18
x, heads = list(range(8)), 2
assert len(x) % heads == 0
d = len(x) // heads
parts = [x[i:i+d] for i in range(0, len(x), d)]
print("拆头", parts, "合并", sum(parts, []))
# %% 19
work, speed = 6e15, 300e12
print(work, "FLOPs ÷", speed, "FLOP/s =", work / speed, "秒")
# %% 20
h100_flop_per_sec = 1979e12 / 2
total_flops = 8 * (60 * 60 * 24 * 7) * h100_flop_per_sec
print("8 张卡一周的稠密理论上限", total_flops, "FLOPs")
# %% 21
B, D, K = 1024, 256, 64
print("精确乘加次数", B * K * (2 * D - 1))
print("近似 FLOPs", 2 * B * D * K)
# %% 22
D, K, T = 256, 64, 1024
N = D * K
print("参数量", N, "前向计算量", 2 * N * T, "FLOPs")
# %% 23
# 用 CPU 演示预热和重复计时。CUDA 同步实验见 Colab。
from time import perf_counter
def work():
    return sum(i*i for i in range(10000))
work()
start = perf_counter()
for _ in range(50):
    work()
print("平均用时", round((perf_counter() - start) / 50 * 1000, 3), "ms")
# %% 24
# 示例值，改成自己的吞吐量和对应精度的理论峰值
actual, peak = 320e12, 989.5e12
print(f"MFU = {actual / peak:.2%}")
# %% 25
peak, bandwidth = 989.5e12, 3.35e12
print("计算与带宽的分界点", round(peak / bandwidth, 2), "FLOPs/字节")
# %% 26
n = 1024 * 1024
communication_time = (2*n + 2*n) / 3.35e12
computation_time = n / 989.5e12
print("完全重叠时的理论下限", max(communication_time, computation_time)*1e6, "微秒")
# %% 28
n = 1024
for name, flops in [("ReLU", n), ("GELU", 20*n)]:
    print(name, flops / (4*n), "FLOPs/字节")
# %% 29
n = 1024
print("点积", (2*n-1) / (4*n+2), "FLOPs/字节")
print("矩阵乘向量", n*(2*n-1) / (2*n*n+4*n), "FLOPs/字节")
# %% 31
n = 1024
for batch in [1, 16, 256, 1024]:
    flops = batch * n * (2*n - 1)
    traffic = 2 * (n*n + 2*batch*n)
    print("批量", batch, "计算强度", round(flops / traffic, 2))
# %% 32
peak, bandwidth = 989.5e12, 3.35e12
for intensity in (1, 10, 100, 300, 1000):
    limit = min(peak, bandwidth * intensity)
    print(intensity, "FLOPs/字节 →", round(limit/1e12, 2), "TFLOP/s")
# %% 33
D, L = 8, 3
print("无偏置的方阵网络", D * D * L, "个参数")
# %% 34
x, w = [1, 2, 3], [1, 1, 1]
error = sum(a*b for a, b in zip(x, w)) - 5
print("损失", 0.5 * error**2)
print("手算梯度", [error*a for a in x])
# %% 35
# 标量例子，用链式法则从后往前计算
x, w1, w2 = 2, 3, 4
h1 = x * w1
h2 = h1 * w2
print("损失", h2**2, "对 h1 的梯度", 2*h2*w2)
# %% 36
B, D, K = 4, 8, 3
print("dX = dY @ W.T，形状", (B, D))
print("dW = X.T @ dY，形状", (D, K))
print("两次矩阵乘法约需", 4 * B * D * K, "FLOPs")
# %% 37
N, T = 7e9, 1e12
forward = 2 * N * T
backward = 2 * forward
print("前向", forward, "反向", backward, "合计", forward + backward)
# %% 38
from math import sqrt
w, g2, lr = 1.0, 0.0, 0.1
for grad in [2, 2, 2]:
    g2 += grad**2
    w -= lr * grad / sqrt(g2 + 1e-5)
    print("累积平方", g2, "新权重", round(w, 5))
# %% 40
w, x, y, lr = 0.0, 2.0, 6.0, 0.1
for step in range(5):
    error = w*x - y
    print(step, "权重", round(w, 4), "损失", round(error**2, 4))
    w -= lr * 2 * error * x
# %% 41
# 四个等大的微批次，累积其平均梯度
grads = [1.0, 2.0, 4.0, 5.0]
acc = 0
for g in grads:
    acc += g / len(grads)
    print("当前累积梯度", acc)
# %% 42
B, L, D = 64, 16, 1024
for interval in (1, 2, 4):
    saved = (L + interval - 1) // interval
    print("每", interval, "层保存一次，边界激活约", B * D * 2 * saved / 2**20, "MiB")
# %% 44
N, T, cards, mfu = 7e9, 1e12, 8, 0.5
print("训练状态", 12*N/1e9, "GB，不含激活")
print("计算量", 6*N*T, "FLOPs")
print("有效吞吐", cards * mfu * 989.5, "TFLOP/s")
print("预计训练", round(6*N*T / (cards*mfu*989.5e12) / 86400, 2), "天")
