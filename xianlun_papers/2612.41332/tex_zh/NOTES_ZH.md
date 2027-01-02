# 2612.41332 中文译版记录（CADFlow）

## 原文

| 项 | 值 |
|:--|:--|
| 标题 | CADFlow: Evaluating Multimodal Agents on Productivity Tasks via Professional CAD Workflows |
| 译名 | CADFlow：通过专业 CAD 工作流评估多模态智能体的生产力任务表现 |
| arXiv | arXiv:2612.41332v1（cs.CL；cross-list cs.AI / cs.CV），提交 2026-12-24 |
| 作者 | Yuchi Wang, Xinyu Fang, Rongyao Fang, Tiancheng Gu, Weihao Yu, Xilin Wei, Yizhou Wang, Dayiheng Liu, Hongsheng Li, Shuai Bai（MMLab, CUHK / Alibaba Token Foundry / Zhejiang University / University of Sydney / Chinese University of Hong Kong / Fudan University） |
| 许可 | **arXiv 永久许可**（nonexclusive-distrib 1.0） |
| e-print | https://arxiv.org/e-print/2612.41332（gzip 7,482,110 B；`main.tex` + `sections/` + `tables/` + `figures/` + `main.bbl`） |

## 为何做这一篇

- 2026-12-26 成片 `research/video/out/2026-12-26_2612.41332.mp4` 已交付但待发布（积压）；2027-01-02 用户令「积压优先 `2612.41332`」；
- 视频发布硬前置 = 先论中文版 `/abs/2612.41332v1` 200；实查 404 ⇒ 先补译全文并上传先论，再发布成片；
- 2027-01-02 10:00 时窗（`%3==1` 视频窗口）完成：译传 24 页 + 头条视频发布（审核中）。

## 模版与规模

- 原模版：`\documentclass{article}` + `colm2024_conference.sty`（未改一字；`.cls/.sty/.bst` 未改；`main.bbl` / `figures/` 未改）；
- 导言区新增仅中文适配块（`xeCJK` + Noto Serif/Sans/Mono CJK SC + `CJKecglue` + 段首缩进 + 4 个标签中文化）及 1 行 XeLaTeX 兼容垫片（`\DeclareFontFamily{T1}{cmtt}{}`，原导言区在当前 TeX Live 下缺 `t1cmtt.fd` 预声明）；
- 原文 25 页 → 译版 **24 页**（A4，单栏）；
- 逐节对译：摘要、正文 §1–§6、附录 A–D、图表标题/表头、附录概览、LLM 使用声明均译中文；公式、`\cite`/`\ref`/`\label` 键名、数字、模型名、作业编号、作者名与机构保留原文；
- 编译环境：本机 xelatex（TeX Live 2023 / Debian；用户树补装 TeX Gyre Pagella 字体包以满足 `colm2024_conference.sty` 的 `tgpagella` 依赖，未改模板）。

## 校验结果

| 指标 | 值 |
|:--|:--|
| `grep -c '^!'` | **0** |
| `Missing character` | **0** |
| `Overfull` | 1 条（`figures/overview` 跨宽 20pt；目视版面正常） |
| `undefined` | 仅 `TU/lmr/b/sc` 与 `NotoSerifCJKSC/m/it` 字体形状回退（无害） |
| `pdfinfo` 页数 | **24** |
| 模版守护 | `\documentclass{article}` 与原文逐字一致；`.cls/.sty/.bst` 未改 |
| 摘要字数 | 510 字符（表单要求 50–5000） |
| 本地 MD5 | `c868265123600415d0469cbe36a0679d`（8,583,836 B） |

## 发布与线上核对

| 项 | 值 |
|:--|:--|
| 站点链接 | http://106.54.228.191/abs/2612.41332v1 |
| 发布方式 | `submit_form.py` 首发（提交前 `/abs/2612.41332v1` 404），identifier 自填 `2612.41332v1` |
| 许可 | `arXiv 永久许可`（与 arXiv 页面一致） |
| 本地/线上 MD5 | `c868265123600415d0469cbe36a0679d`（8,583,836 B）一致 |
| `/abs` / `/pdf` | 均 200；`application/pdf`；`Content-Length=8583836` |
| 页面页数 | DB `page_count=24`（与 PDF 实际页数一致） |

## 说明

- 全部画面/数字均来自原论文；作者自报、未复现。中文版为全文对译；原论文图件为英文标签，未改图数据。
