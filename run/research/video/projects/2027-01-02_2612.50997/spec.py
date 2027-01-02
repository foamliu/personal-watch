# -*- coding: utf-8 -*-
"""《论文解读》arXiv:2612.50997 口播文案（single source of truth）

论文: Two Parsers, One Tool Call: Measuring Whether Agent Governance Layers
      See the Arguments the Tool Receives
      (arXiv:2612.50997v1, 2026-12-31, cs.CR; cross-list cs.SE; 9 页)
作者: Animesh Shaw (Golden Gate University)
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
    {"id": "s1", "label": "01 · 一次工具调用，两套解析器", "lines": [
        ("l1_1", "一次工具调用，治理层批准的那次，就是真正执行的那次吗？"),
        ("l1_2", "模型发出的参数是文本，会被解码不止一次。"),
        ("l1_3", "一次在智能体框架，一次在治理层。"),
        ("l1_4", "两次解码不同，策略审的就不是真正执行的那次调用。"),
        ("l1_5", "这篇论文量出了这个差异。"),
    ]},
    {"id": "s2", "label": "02 · 问题：JSON 的契约太弱", "lines": [
        ("l2_1", "工具调用要经过五个处理点。"),
        ("l2_2", "厂商解码、解析 JSON、模式校验、钩子，最后调用工具。"),
        ("l2_3", "JSON 标准本身留了模糊地带。"),
        ("l2_4", "超过九百万亿的整数、重复的键、孤立代理项，"),
        ("l2_5", "不同解析器会给出不同结果。"),
        ("l2_6", "这叫解析器差异。"),
    ]},
    {"id": "s3", "label": "03 · 方法：101 条样本 × 14 个智能体栈", "lines": [
        ("l3_1", "作者造了一百零一条参数样本，分成十一类。"),
        ("l3_2", "包括大整数、原型键、重复键和宽松语法。"),
        ("l3_3", "发给十四个智能体栈，"),
        ("l3_4", "九个 Python，五个 TypeScript，不调用网络模型。"),
        ("l3_5", "共四千二百四十二次运行，比较工具实际收到的值，"),
        ("l3_6", "和钩子、网关解析器、治理库的决策。"),
    ]},
    {"id": "s4", "label": "04 · 结果：24 条值分歧，9 次绕过", "lines": [
        ("l4_1", "十四个框架，接受三十六到七十五条样本。"),
        ("l4_2", "二十四种情况下，执行值不一致，"),
        ("l4_3", "其中六种会改变策略决定。"),
        ("l4_4", "十四个钩子位置，七百四十六次观测，"),
        ("l4_5", "只有五百零二次等于执行值。"),
        ("l4_6", "最危险的是：二的五十四次方加一。"),
        ("l4_7", "JavaScript 把它舍入，正好进了白名单。"),
        ("l4_8", "Python 工具收到精确值，策略却放行九次。"),
        ("l4_9", "防护器唯一的九次绕过，是读了一个空属性。"),
        ("l4_10", "作者自己的系统零绕过，但挡掉四十三次允许的调用。"),
    ]},
    {"id": "s5", "label": "05 · 结论与边界：读已校验的对象", "lines": [
        ("l5_1", "读工具已校验的对象，测得的值处处一致。"),
        ("l5_2", "建议用工具已校验的对象，或在运行时里解析。"),
        ("l5_3", "大整数用字符串传，并检查钩子读的属性有没有值。"),
        ("l5_4", "边界：样本构造，作者自报未复现，不证明可利用。"),
        ("l5_5", "安全要确认检查看到的，是真正执行的那次。"),
        ("l5_6", "链接在简介。"),
    ]},
]

PAPER = {
    "title_en": "Two Parsers, One Tool Call: Measuring Whether Agent Governance Layers See the Arguments the Tool Receives",
    "authors_short": "Animesh Shaw",
    "arxiv": "arXiv:2612.50997",
    "date": "2026-12-31",
    "url": "https://arxiv.org/abs/2612.50997",
}

if __name__ == "__main__":
    import re
    total = 0
    for sc in SCENES:
        n = sum(len(re.findall(r"[\u4e00-\u9fff]", t)) for _, t in sc["lines"])
        total += n
        print(f"{sc['id']}  {sc['label']:<34} {n:4d} 汉字")
    print("总汉字数:", total)
