# 2612.50997 中文译版记录（Two Parsers, One Tool Call）

## 原文

| 项 | 值 |
|:--|:--|
| 标题 | Two Parsers, One Tool Call: Measuring Whether Agent Governance Layers See the Arguments the Tool Receives |
| 译名 | 两套解析器，一次工具调用：测量智能体治理层能否看到工具实际收到的参数 |
| arXiv | arXiv:2612.50997v1（cs.CR；cross-list cs.SE），提交 2026-12-31 |
| 作者 | Animesh Shaw（Golden Gate University） |
| 许可 | **CC BY 4.0**（arXiv abs 页面 `licenses/by/4.0/`） |
| e-print | https://arxiv.org/e-print/2612.50997（gzip 329,300 B；`p1.tex` + `p1.bbl` + `figures/` + `anc/` 附件） |

## 为何做这一篇

- 2027-01-02 用户令「主线改版」：奇数时窗（09:00 = 最新）找 1 篇 arXiv 近 72h 论文，整篇逐节对译成中文 PDF 并上传先论；
- 选题领域 = agent harness / 安全（§1 关注领域 4），结论清晰、适合下一偶数时窗做 2–3 分钟视频；
- 去重：`SEEN.md` / `papers.jsonl` / `LEDGER.md` / `MANIFEST.md` 均无命中；提交前 `/abs/2612.50997v1` 404。

## 模版与规模

- 原模版：`\documentclass[sigconf,nonacm]{acmart}`（未改一字；`.cls/.sty/.bst` 未改；`p1.bbl` / `figures/` 未改）；
- 仅加中文适配块（`xeCJK` + Noto Serif/Sans/Mono CJK SC + `CJKecglue` + 段首缩进 + 4 个标签中文化）；
- 首行 `\pdfoutput=1` 加 `\ifdefined` 垫片以兼容 XeLaTeX（不改版式）；
- 原文 9 页 → 译版 **8 页**（letter，612×792 pt）；
- 逐节对译：正文、摘要、`\section`/`\subsection`/`\paragraph`、表题/表头、图注、`\Description`、伦理/产物/AI 使用声明均译中文；
  公式、`\cite`/`\ref`/`\label` 键名、数字、样本/类名/工具名/框架名、作者名与机构保留原文。

## 构建（本机 xelatex，TeX Live 2023 / Debian）

```bash
cd /home/liuyang/xianlun_work/2612.50997/tex_zh
xelatex -interaction=nonstopmode p1.tex   # ×3（沿用 arXiv 自带 p1.bbl，未跑 bibtex）
```

## 校验结果

| 指标 | 值 |
|:--|:--|
| `grep -c '^!'` | **0** |
| `Missing character` | **0** |
| `Overfull` | 仅 2 条页面级 `\vbox`（1.33pt / 6.87pt）；正文 `\hbox` 0 |
| `undefined` | 仅 `NotoSerifCJKSC(0)/m/it` 字体形状回退（无害） |
| `pdfinfo` 页数 | **8** |
| 模版守护 | `\documentclass` 与原文逐字一致；`p1.bbl`/`figures/` 未改 |
| 摘要字数 | 766 字符（表单要求 50–5000） |
| 本地 MD5 | `a5928e752b0b0445ce818ec56ceae12f`（385,290 B） |

## 发布与线上核对

| 项 | 值 |
|:--|:--|
| 站点链接 | http://106.54.228.191/abs/2612.50997v1 |
| 发布方式 | `submit_form.py` 首发（提交前 `/abs/2612.50997v1` 404），identifier 自填 `2612.50997v1` |
| 许可 | `CC BY 4.0`（与 arXiv 页面一致） |
| 本地/线上 MD5 | `a5928e752b0b0445ce818ec56ceae12f`（385,290 B）一致 |
| `/abs` / `/pdf` | 均 200；`application/pdf`；`Content-Length=385290` |
| 页面页数 | DB `page_count=8`（与 PDF 实际页数一致） |

## 说明

- 译版中的关键数字（101 条样本 / 11 类 / 14 个智能体栈 / 4,242 次运行 / 36–75 条 / 24 条多值 / 6 条改变策略 / 746 次观测中 502 次一致 / 9 次绕过 / 43 次过度阻断等）均逐字保留原文并由原文宏展开；
- `anc/` 附件（4.6 MB 语料与运行器）未入仓，仅保留编译所需源文件（arXiv e-print 可获取）。
