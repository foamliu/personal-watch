# 2612.51150 中文译版记录（GraphMeta：智能体团队静默交接失败的蜕变测试）

## 原文

| 项 | 值 |
|:--|:--|
| 标题 | Can We Catch Silent Handoff Failures in Agent Teams Before Code Exists? A Metamorphic Testing Approach |
| 译名 | 我们能在代码出现之前捕获智能体团队中的静默交接失败吗？——一种蜕变测试方法 |
| arXiv | arXiv:2612.51150v1（cs.SE，cross-list cs.MA），提交 2026-12-31 |
| 作者 | Ruiyang Huang, Chenxi Wang, Lei Wei, Fengrui Liu, Haoyu Wang, Junxiang Wu, Tinghe Zhang, Yifan Wu, Ying Li（东南大学 / 北京大学 / 华东师范大学 / 香港中文大学（深圳） / 中科院自动化所） |
| 许可 | **CC BY 4.0**（可翻译；原文 abs 页含 CC BY 4.0 链接） |
| e-print | arXiv 源码包（`main.tex` + `experimental_plots.tex` + `references.bib` + `acmart.cls` + `figures/`） |

## 为何做这一篇

- 2027-01-02 主线改版：本轮为 18:00 重试唤醒（`%3==0`，补 12:00 最新欠账）→ 找 1 篇近 72h 最新论文全文逐节对译上传先论。
- 候选去重（SEEN / papers.jsonl / LEDGER / MANIFEST 均 0 命中）；主题命中关注领域 #4 agent harness（多智能体交接 / 蜕变测试），CC BY 4.0，9 作者，原始 20 页。

## 模版与规模

- 原模版：`\documentclass[acmsmall,screen,nonacm]{acmart}` 逐字保留未改；未改 `.cls/.bst`；`experimental_plots.tex` 与 `figures/` 未改。
- 中文适配（唯一新增）：`xeCJK` + `Noto Serif/Sans/Mono CJK SC` + `CJKecglue` + 段首缩进 2em + 摘要/图/表/参考文献标题中文化。
- 原文 20 页 → 译版 **20 页**。
- 逐节对译：标题、摘要、引言、背景、方法、GraphMeta-Bench、评估、实验结果、讨论、相关工作、结论、数据可用性、全部图注/表标题/表头/表注、算法标题与注释、RQ 回答框；`\cite`/`\ref`/`\label` 键名、数学公式、数字/百分比/单位、模型名与数据集名保留原文。图内文字为原图（fig1/fig2）与 TikZ 图内标签，未改。

## 构建（xelatex，本地 TeX Live）

```bash
cd /home/liuyang/xianlun_work/2612.51150/tex_zh
xelatex -interaction=nonstopmode main.tex
bibtex main
xelatex -interaction=nonstopmode main.tex
xelatex -interaction=nonstopmode main.tex
```

## 校验结果

| 指标 | 值 |
|:--|:--|
| `^!` 行 | **0** |
| `Missing character` | **0** |
| `Overfull` | **1**（`\maketitle` 标题区 3.88pt，版面未越界） |
| `??` 未解析引用 / undefined | **0** |
| `pdfinfo` 页数 | **20** |
| 模版守护 | `\documentclass` 与原文逐字一致；无 `.cls/.sty/.bst` 改动；`experimental_plots.tex` 未改 |
| 本地 MD5 | `70ca145802dd00b8b422df78f17eb4cd`（1,439,112 B） |
| 目视 | P1（标题/作者/摘要/teaser）、P2（引言）、P10（主表）、P20（参考文献）均正常 |

## 发布与线上核对

| 项 | 值 |
|:--|:--|
| 站点链接 | http://106.54.228.191/abs/2612.51150v1 |
| 发布方式 | `submit_form.py` 首发（提交前 `/abs/2612.51150v1` 404），identifier 自填 `2612.51150v1` |
| 分类 / 许可 | cs.SE / CC BY 4.0 |
| 本地/线上 MD5 | `70ca145802dd00b8b422df78f17eb4cd` 一致（1,439,112 B） |
| `/abs` / `/pdf` | 均 200；`application/pdf` |
| 页面页数 | DB `page_count=20`（与 PDF 实际页数一致） |
| 备注 | 「中文译版，20 页；原文 arXiv:2612.51150v1（CC BY 4.0）」 |

## 说明

- 译版正文关键数字逐字保留原文：892 / 814 / 78 / 85 / 51 of 152 / 39.90 → 142.75 / 46 / 53.85 / 59.42 / 188 of 256 / 28→5 / 143 of 384 / 46,579 / 1,613,947 等。
