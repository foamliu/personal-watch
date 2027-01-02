# -*- coding: utf-8 -*-
"""《论文解读》arXiv:2612.26952 口播文案（single source of truth）

论文: Not All Dot Products Are Equal: The Hidden MMA Arithmetic Design Space
      Drives Cross-Architecture LLM Inference Gaps
      (arXiv:2612.26952v1, MICRO 2026; 14 页)
作者: Jongyeop Kim, Chaeyeon Kim, Jeongwoo Park (SKKU / Sookmyung Women's Univ.)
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
    {"id": "s1", "label": "01 · 同一模型，换个 GPU 答案就变", "lines": [
        ("l1_1", "同一个模型，同样的量化格式，换一块 GPU，答案会变吗？"),
        ("l1_2", "答案是会。"),
        ("l1_3", "这篇论文在 Hopper 和 Blackwell 上测同一个模型，"),
        ("l1_4", "WinoGrande 上有百分之五点二的预测发生翻转。"),
        ("l1_5", "而且两个方向都有，不是精度高就一定赢。"),
    ]},
    {"id": "s2", "label": "02 · 问题：累加小数位被留成实现定义", "lines": [
        ("l2_1", "问题出在矩阵乘累加，也就是 MMA。"),
        ("l2_2", "OCP 的 MX 规范只规定了存储格式，"),
        ("l2_3", "把点积内部用多少位小数累加，留成实现定义。"),
        ("l2_4", "Hopper 的 FP8 累加用 13 位小数，Blackwell 用 25 位。"),
        ("l2_5", "在 LLaMA-3.1-70B 的一个投影矩阵里，"),
        ("l2_6", "Hopper 的中位误差比 Blackwell 大一万零一百五十三倍。"),
        ("l2_7", "整体误差相差三到四个数量级。"),
    ]},
    {"id": "s3", "label": "03 · 方法：位精确模拟 + 跨硬件互换", "lines": [
        ("l3_1", "为了把它单独拎出来，作者写了一个位精确的 MMA 模拟核。"),
        ("l3_2", "在 CUDA 核里复现不同累加配置，再接进 vLLM。"),
        ("l3_3", "他们在 Blackwell 硬件上跑 Hopper 配置，"),
        ("l3_4", "又在 Hopper 硬件上跑 Blackwell 配置。"),
        ("l3_5", "结果和对方的原生执行逐位一致，"),
        ("l3_6", "六个基准的分数全部对上。"),
        ("l3_7", "说明跨架构差异只来自 MMA 累加配置。"),
    ]},
    {"id": "s4", "label": "04 · 结果：精度阈值与能耗省 16%", "lines": [
        ("l4_1", "然后他们扫了 FP8、MXFP4 和 NVFP4 的设计空间。"),
        ("l4_2", "在 C 融合累加下，FP8 和 NVFP4 要到 13 位小数才算无损，"),
        ("l4_3", "MXFP4 是 11 位；C 解耦则能把阈值降到 7 位。"),
        ("l4_4", "组内组间格式下，组内精度 4 位就够，组间精度再高只涨能耗。"),
        ("l4_5", "硬件综合显示，Pareto 最优点比商用配置"),
        ("l4_6", "面积少百分之十八点六到二十点四，能耗少百分之十六点三到十六点七。"),
        ("l4_7", "但在生成任务里，小数位掉到 7 位，GSM8K 只剩百分之零点六。"),
        ("l4_8", "软件层的 split-K 只能把安全线拉回 9 位。"),
    ]},
    {"id": "s5", "label": "05 · 结论与边界：写进标准", "lines": [
        ("l5_1", "论文的结论很直接："),
        ("l5_2", "MMA 累加语义不该是实现细节，应该在 OCP MX 规范里写清楚。"),
        ("l5_3", "否则低精度推理结果无法跨平台复现。"),
        ("l5_4", "边界：注意力部分仍用 BF16，硬件综合基于 28 纳米工艺；"),
        ("l5_5", "数字来自作者自报，尚未复现。"),
        ("l5_6", "论文与代码链接在简介。"),
    ]},
]

PAPER = {
    "title_en": "Not All Dot Products Are Equal: The Hidden MMA Arithmetic Design Space Drives Cross-Architecture LLM Inference Gaps",
    "authors_short": "Jongyeop Kim et al.",
    "arxiv": "arXiv:2612.26952",
    "date": "2026-12-15",
    "url": "https://arxiv.org/abs/2612.26952",
}

if __name__ == "__main__":
    import re
    total = 0
    for sc in SCENES:
        n = sum(len(re.findall(r"[\u4e00-\u9fff]", t)) for _, t in sc["lines"])
        total += n
        print(f"{sc['id']}  {sc['label']:<34} {n:4d} 汉字")
    print("总汉字数:", total)
