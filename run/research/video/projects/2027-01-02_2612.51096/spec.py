# -*- coding: utf-8 -*-
"""《论文解读》arXiv:2612.51096 口播文案（single source of truth）

论文: Scaffolding Compression, Not Latent Composition:
      Controlled GRPO Token Squeezing on a Variable-Loop Transformer
      (arXiv:2612.51096v1, 2026-12-31, cs.CL; 6 页)
作者: Shivesh Rane (Independent Researcher)
所有数字均出自论文摘要/正文/表格（作者自报，未复现）。
"""

VOICE = "zh-CN-XiaoxiaoNeural"
RATE = "+0%"
LEAD_IN = 1.2
GAP_LINE = 0.42
GAP_SCENE = 1.05
TAIL = 2.6
TARGET_MIN = 120.0
TARGET_MAX = 185.0

SCENES = [
    {"id": "s1", "label": "01 · 多跑的循环，把推理藏起来了吗", "lines": [
        ("l1_1", "循环 Transformer 多跑几遍同一组层，把算力垂直花在每个词元上。"),
        ("l1_2", "那强化学习把思维链压短以后，多出的循环会把推理藏进隐藏层吗？"),
        ("l1_3", "这篇论文的回答是：没有。"),
        ("l1_4", "它压缩的是说话的脚手架，不是把推理搬进隐状态。"),
    ]},
    {"id": "s2", "label": "02 · 问题与设置：三组对照", "lines": [
        ("l2_1", "模型是二百六十四亿参数的混合专家，中间十二层可循环一到七遍。"),
        ("l2_2", "任务是 d 跳指针追踪：顺着有向边，从起点走 d 步到终点。"),
        ("l2_3", "三组对照固定权重、提示流、适配器和随机种子。"),
        ("l2_4", "R0 三循环不压缩，R1 单循环压缩，R2 三循环压缩。"),
    ]},
    {"id": "s3", "label": "03 · 方法：GRPO 预算课程", "lines": [
        ("l3_1", "训练用 GRPO，只在答对时惩罚长度。"),
        ("l3_2", "预算分三段收紧，目标词元从一百六十压到二十五。"),
        ("l3_3", "训练深度到十二跳，再测没见过的十六跳。"),
        ("l3_4", "九十步之后，看它们省在哪、省了多少。"),
    ]},
    {"id": "s4", "label": "04 · 结果：省词元，但没藏进隐藏层", "lines": [
        ("l4_1", "结果一：压缩后模型都能把题做完。"),
        ("l4_2", "三百二十词元上限下，R0 十二跳只剩一成二，十六跳是零。"),
        ("l4_3", "R1 和 R2 保持九十五点八到一百的准确率。"),
        ("l4_4", "三循环比单循环少用三成到三成七的词元。"),
        ("l4_5", "十二跳时，九十三点九对一百四十八点五。"),
        ("l4_6", "降到单循环，思维链立刻膨胀百分之六十三。"),
        ("l4_7", "升到五和七循环，十六跳准确率到一百。"),
        ("l4_8", "探针显示，起始节点在第二轮更好解码，字母提升二十一个百分点。"),
        ("l4_9", "但后面六个节点每轮都在随机水平，推理没藏进隐状态。"),
        ("l4_10", "三循环每词元解码慢约二点四五倍。"),
        ("l4_11", "它比 R0 快三点一四倍，但时延仍比单循环慢。"),
    ]},
    {"id": "s5", "label": "05 · 结论与边界：压缩的是脚手架", "lines": [
        ("l5_1", "多给的循环压缩的是脚手架，每跳从九个词元降到五个。"),
        ("l5_2", "它省词元、省缓存，但不直接省墙钟时间。"),
        ("l5_3", "边界：单模型、单任务，作者自报、未复现。"),
        ("l5_4", "这是一期论文解读，链接在简介。"),
    ]},
]

PAPER = {
    "title_en": "Scaffolding Compression, Not Latent Composition: Controlled GRPO Token Squeezing on a Variable-Loop Transformer",
    "authors_short": "Shivesh Rane",
    "arxiv": "arXiv:2612.51096",
    "date": "2026-12-31",
    "url": "https://arxiv.org/abs/2612.51096",
}

if __name__ == "__main__":
    import re
    total = 0
    for sc in SCENES:
        n = sum(len(re.findall(r"[\u4e00-\u9fff]", t)) for _, t in sc["lines"])
        total += n
        print(f"{sc['id']}  {sc['label']:<34} {n:4d} 汉字")
    print("总汉字数:", total)
