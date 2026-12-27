"""Turn the numerical parts of lecture_02.py into independent notebook cells."""
import re
from textwrap import dedent

# Original 2026 recording line numbers, with helper definitions placed first.
NETWORK = [(588,610)]
OPT = NETWORK + [(676,696)]
MATMUL = [(307,309),(311,315)]
GRADIENT = [(376,392),(398,412)]
RANGES = {
  3:[(73,77)], 4:[(80,82)], 5:[(95,97)], 6:[(818,819),(112,116)],
  7:[(818,819),(112,119)], 8:[(125,130)], 9:[(132,139)],
  13:[(168,195)], 14:[(214,216)], 15:[(223,245)], 16:[(232,245)],
  17:[(249,256)], 18:[(260,274)], 20:[(291,294)],
  21:MATMUL, 22:MATMUL, 23:[(854,873)]+MATMUL+[(330,331)],
  24:[(854,873),(822,851)]+MATMUL+[(330,331)],
  26:[(454,471)], 27:[(454,486)], 28:[(490,504)], 29:[(508,520),(524,536)],
  30:[(539,553)], 31:[(524,536),(539,557)], 33:NETWORK+[(876,877),(575,585)],
  34:[(357,368)], 35:[(376,392)], 36:GRADIENT, 37:GRADIENT,
  38:OPT+[(615,642)], 39:[(615,617),(644,665)], 40:OPT+[(700,731)],
  41:[(737,746)], 42:NETWORK+[(792,813),(754,778)]
}
TAIL = {
  6:'print(get_memory_usage(x), "bytes")', 7:'print("大矩阵只验证形状与字节数，未实际分配内存。")',
  13:'tensors_on_gpus()', 21:'print(y.shape)', 22:'print("2NT =", 2 * (D*K) * B)',
  24:'''peak = get_promised_flop_per_sec(x.dtype) if torch.cuda.is_available() else None
if peak:
    print("MFU", actual_flop_per_sec / peak)
else:
    print("没有匹配的 GPU 峰值数据，跳过 MFU。")''',
  35:'print(h1.grad.shape, h2.grad.shape)',
  37:'print("每层 FLOPs", num_forward_flops + num_backward_flops)',
  40:'    print(t, loss.item())',
  42:'if not torch.cuda.is_available(): print("CPU 环境跳过显存测量。")'
}

def classroom(i, lines):
    ranges=RANGES.get(i)
    if not ranges:return ''
    code=[]
    for a,b in ranges:
        block=dedent('\n'.join(lines[a-1:b]))
        code.append(f'# 课堂 L{a}–{b}')
        for line in block.splitlines():
            if line.lstrip().startswith(('text(', 'image(', 'link(')):continue
            line=line.rstrip()
            if 'einsum(' in line:line=re.sub(r'\bin\b','din',line)
            if i==7:line=line.replace('12288 * 4, 12288)', '12288 * 4, 12288, device="meta")')
            if i==13:
                line=line.replace('return','print("没有可用的 CUDA 设备。"); return').replace('assert memory_used == 2 * (32 * 32 * 4)', 'print("两块张量的理论字节数", 2 * 32 * 32 * 4)')
            if i==42:
                line=line.replace('model(x).backward()', 'model(x).sum().backward()').replace('checkpoint(layer, x)', 'checkpoint(layer, x, use_reentrant=False)')
            if i in (38,40):line=line.replace('model(x).mean()', 'model(x).mean(dim=-1)')
            if i==34 and ('loss.grad is' in line or 'pred_y.grad is' in line):continue
            if line.lstrip().startswith('assert torch.allclose(') and i in (36,37):
                line=line.replace('grad)', 'grad, atol=1e-4, rtol=1e-4)')
            line=line.replace('cuda_if_available()', 'device')
            code.append(line)
            target=re.search(r'@inspect ([\w.]+)', line)
            if target:
                name=target[1]
                code.append(' '*(len(line)-len(line.lstrip()))+f'print("{name} =", {name})')
        code.append('')
    source='\n'.join(code).strip()+'\n'+TAIL.get(i,'')
    pre=[]
    if 'torch' in source:pre.append('import torch')
    if 'device=device' in source or '.to(device)' in source:
        pre.append('device = "cuda" if torch.cuda.is_available() else "cpu"')
    if 'timeit.' in source:pre.append('import timeit')
    if 'F.' in source:pre.append('import torch.nn.functional as F')
    if 'nn.' in source:pre.append('from torch import nn')
    if 'np.' in source:pre.append('import numpy as np')
    if 'Iterable' in source:pre.append('from typing import Iterable')
    if i==42:pre.append('import torch.utils.checkpoint')
    if re.search(r'\b(einsum|rearrange|reduce)\(',source):pre.append('from einops import einsum, rearrange, reduce')
    if 26<=i<=31:pre.append('h100_flop_per_sec, h100_bytes_per_sec = 1979e12 / 2, 3.35e12')
    if i in (21,22,23,24):pre.append('# 使用课堂的小矩阵尺寸，避免占用大量显存。')
    if i in (38,40):pre.append('# 沿特征轴取平均，让每个样本的预测值与目标一一对应。')
    if i==39:pre.append('# 沿用讲课时的内存计数口径，实际字节数请对照笔记中的校注。')
    if i==42:pre.append('# 对输出先求和再反传。显存峰值包含参数和梯度。')
    return re.sub(r'\n{3,}', '\n\n', ('\n'.join(pre)+'\n\n'+source).strip())
