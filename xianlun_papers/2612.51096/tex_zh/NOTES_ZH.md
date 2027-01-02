# 2612.51096 中文译版记录（Scaffolding Compression, Not Latent Composition）

## 原文

| 项 | 值 |
|:--|:--|
| 标题 | Scaffolding Compression, Not Latent Composition: Controlled GRPO Token Squeezing on a Variable-Loop Transformer |
| 译名 | 脚手架压缩，而非潜空间组合：在可变循环 Transformer 上的受控 GRPO 词元压缩 |
| arXiv | arXiv:2612.51096v1（cs.CL），提交 2026-12-31 |
| 作者 | Shivesh Rane（Independent Researcher） |
| 许可 | **CC BY 4.0**（可翻译；原文页含 CC BY 4.0 链接） |
| e-print | arXiv 源码包（`workshop.tex` + `references.bib` + `figures/fig1..fig5.png`） |

## 为何做这一篇

- 2027-01-02 主线改版：18:00 时窗（`%3==0`，18 = 最新班）找 1 篇近 72h 最新论文全文逐节对译上传先论。
- 候选去重（SEEN / papers.jsonl / LEDGER / MANIFEST 均 0 命中）；主题命中关注领域 #1 LLM（RL/GRPO、推理、循环 Transformer），单作者、6 页、CC BY 4.0，适合完整逐节对译。

## 模版与规模

- 原模版：`\documentclass[10pt]{article}` + `geometry` 页边距 + `lmodern`/`microtype`/`natbib`/`caption`/`tcolorbox` 等，**逐字保留未改**；未改任何 `.sty`/`.bst`；`\documentclass` 与原文逐行一致。
- 中文适配（唯一新增）：`xeCJK` + `Noto Serif/Sans/Mono CJK SC` + `CJKecglue` + 段首缩进 2em + 摘要/图/表/参考文献标题中文化。
- 原文 6 页 → 译版 **6 页**（参考文献在第 6 页）。
- 逐节对译：标题、摘要、引言、实验设置、结果（3.1–3.3）、讨论/局限/结论、全部图注与表标题/表头；`\cite`/`\ref`/`\label` 键名、数学公式、数字/百分比/单位、模型名（TML-d24-varloop-research、R0/R1/R2 等）与基准名保留原文。图内嵌文字为原图不改；tcolorbox 中的模型原始 CoT 转录保留英文（证据原文），仅译标注说明。

## 构建（xelatex，本地 TeX Live）

```bash
cd /home/liuyang/xianlun_work/2612.51096/tex_zh
xelatex -interaction=nonstopmode workshop.tex
bibtex workshop
xelatex -interaction=nonstopmode workshop.tex
xelatex -interaction=nonstopmode workshop.tex
```

## 校验结果

| 指标 | 值 |
|:--|:--|
| `^!` 行 | **0** |
| `Missing character` | **0** |
| `Overfull` | **0** |
| `??` 未解析引用 | **0** |
| 字体形状告警 | 1（`NotoSerifCJKSC/m/it` 粗斜体回退，无害） |
| `pdfinfo` 页数 | **6** |
| 模版守护 | `\documentclass` 与原文逐字一致；无 `.sty/.bst` 改动 |
| 本地 MD5 | `6247b5dd6b6128cc1554667b6e994405`（1,704,735 B） |
| 目视 | P1（标题/摘要/引言）、P2–P3（图 1–3 + 表 1）、P5（图 5 + 表 3 + 讨论）、P6（参考文献）均正常 |

## 发布与线上核对

| 项 | 值 |
|:--|:--|
| 站点链接 | http://106.54.228.191/abs/2612.51096v1 （`xianlun.cn/abs/2612.51096v1` 亦 200） |
| 发布方式 | `submit_form.py` 首发（提交前 `/abs/2612.51096v1` 404），identifier 自填 `2612.51096v1` |
| 分类 / 许可 | cs.CL / CC BY 4.0 |
| 本地/服务器/线上 MD5 | `6247b5dd6b6128cc1554667b6e994405`（1,704,735 B）三方一致 |
| `/abs` / `/pdf` | 均 200；`application/pdf` |
| 页面页数 | DB `page_count=6`（与 PDF 实际页数一致） |
| 备注 | 「中文译版，6 页；原文 arXiv:2612.51096v1（CC BY 4.0）」 |

## 说明

- 译版正文关键数字逐字保留原文：30-37% / 93.9 对 148.5 / 129.8 对 185.5 / 95.8-100% / 320 词元上限 / +63.0% / +21 pp / +16 pp / 3.14× / 6.73 s / 2.45×。
