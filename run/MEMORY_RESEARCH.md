# MEMORY_RESEARCH.md — 观察哨 · **research agent** 运行时记忆

WAITING: 1

> ⚠️ `WAITING:` **只在顶部出现一次**（`watch_research_loop.sh` 用 `^WAITING:[[:space:]]*1` 匹配它决定睡眠时长）。
> 语义（**2026-10-07 起节律改为每天 2 次 · 06:00 / 18:00 本地时区**，由 `watch_research_loop.sh` 时窗强制）：`1` = 常态（字段保留仅供人读，**已不影响唤醒节律**）；`0` = 有近期待办（**仅回退模式**：`WATCH_SCHEDULE_HOURS=` 置空时 `0`→短睡 **60s** 续跑 / `1`→睡 **30min**）。
> 纪律：**正文/快照/流水里绝不再出现以 `WAITING:` 开头的行**。

> 🔴 **新用户令（12-27 21:5x·V7 §07/§09）**：阅读 `doc/idea/EDA_Agent_Specializing_Harness_V7.html` 的 **§07 领域多模态感知** + **§09 持续学习**，结合近期论文给意见和建议 → 详见 `WATCH_RESEARCH_TASK.md` 顶部；交付 `research/reports/report_v7_s07_s09_research_zh.html`。**✅ 已交付（r603 初版 2026-12-27；r639 复核 2026-12-29 → 107,280 B；报告自包含 HTML，§07 8 条 + §09 9 条证据表 + ②b 引注核验 + R1–R16 + 最小评测方案 + 参考文献 + 自查清单，已对齐 12-29 修订版 V7；r640 回补落盘复核：107,280 B、0 script / 0 img，12-27 与 12-29 日报均已挂链；r662 复核 12-30：V7 md5 `3e558279…` 与对齐版一致；r710 复核 2027-01-01：报告 107,280 B、sha256 `8127b22e…`、自包含 0 script / 0 img、V7 md5 `3e558279…` 未变，保持有效、无需修订；r711 复核同上，保持有效；r711 重试复核 11:13：报告 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表结构齐全，V7 md5 `3e558279…` 未变，保持有效、无变更；r712 复核 12:xx：同 107,280 B / sha256 `8127b22e…` / 自包含 0 script 0 img，V7 md5 `3e558279…` 未变，保持有效、无变更；r714 复核 14:xx：同 107,280 B / sha256 `8127b22e…` / 7 表齐全（C7-1..8 / C9-1..9 / R1..16）/ 0 script 0 img，V7 md5 `3e558279…` 未变，保持有效、无变更；r715 复核 15:xx：同 107,280 B / sha256 `8127b22e…` / 7 表齐全，V7 md5 `3e558279…` 未变，保持有效、无变更；r715 重试复核 15:15：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接，V7 md5 `3e558279…` 未变，保持有效、无变更；r716 复核 16:xx：同 107,280 B / sha256 `8127b22e…` / 7 表 / 247 链接 / 69 唯一 arXiv abs，V7 md5 `3e558279…` 未变；r717 复核 17:xx：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接，V7 md5 `3e558279…` 未变，保持有效、无变更；r721 复核 21:xx：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接，V7 md5 `3e558279…` 未变，保持有效、无变更；r722 复核 22:xx：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接，V7 md5 `3e558279…` 未变，保持有效、无变更；r724 复核 00:xx：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接 / 3 处 TODO(BLOCKED)，V7 源原路径本轮未见（上次核 md5 `3e558279…`），保持有效、无变更；r724 重试复核 00:15：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接 / 3 处 TODO(BLOCKED)，V7 源 `/tmp/wt_research_r706/doc/idea/EDA_Agent_Specializing_Harness_V7.html` md5 `3e558279…` 未变，保持有效、无变更；r727 重试复核 03:15：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接 / 3 处 TODO(BLOCKED)，V7 源 copy md5 `3e558279…` 未变，保持有效、无变更；r728 复核 04:xx：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接 / 3 处 TODO(BLOCKED)，V7 md5 `3e558279…` 未变，保持有效、无变更；r729 复核 05:xx：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接 / 3 处 TODO(BLOCKED)，V7 md5 `3e558279…` 未变，保持有效、无变更）**。

---

## 📊 进度快照（**每次唤醒必须更新**）

> 快照压缩：r414 起把 r406–r411 逐轮长描述折叠为索引，明细见 §2 与 `daily-memories-research/2026-12-{12,13}.md`（⚠️ 指针不替代原文）。

```
PHASE:        主线（2027-01-02 改版）：%3==0 找 1 篇（最新/经典交替）+ 全文逐节对译上传先论；%3==1 做视频上传头条；%3==2 X 线；24 小时唤醒；日报 HTML 停写
已完成:      r736（2027-01-02 18:xx 时窗 · %3==0 最新翻译窗）：全文译传先论 `2612.51096v1`（Scaffolding Compression, Not Latent Composition；Shivesh Rane；cs.CL；2026-12-31；CC BY 4.0；6 页）——article 10pt 原版式 + xeCJK 中文适配；逐节对译（标题/摘要/引言/实验/结果/讨论/图表注）；`^!`=0 / Missing=0 / Overfull=0 / `??`=0；译版 6 页 / 1,704,735 B / MD5 `6247b5dd6b6128cc1554667b6e994405`；`submit_form.py` 首发（identifier `2612.51096v1`）→ `/abs` 200 · `/pdf` 200 · 线上 MD5 一致 · DB `page_count=6`；台账：LEDGER +1、xianlun_papers/2612.51096/ 快照、SEEN +1（5915→5916）、papers.jsonl +1（591→592）、research/2027-01-02.md、INDEX。
  上轮（r735 · 17:00 X 线窗）: 补 2612.26952 视频发布 + @_onurmutlu_ X 线头条；今日 X 线头条 1/3。
  上轮（r734 · 10:00 视频窗）: 2612.50997 视频已发布；积压 2612.41332 全文译传先论（24 页）+ 成片发布。
  上轮（r733 · 09:00 翻译窗）: 2612.50997v1 全文译传先论（8 页）。
  下一步:        （下一时窗 19:00 = `%3==1` 视频窗）：以 18:00 译好的 2612.51096 做 paper2video（2–3 分钟）→ 上传头条；简介带 `xianlun.cn/abs/2612.51096v1`。随后 20:00 `%3==2` X 线（今日截图发头条 1/3，可再 1 条）；欠账 12:00/15:00 翻译视窗（%3==0）与 13:00 视频窗仍待顺延补齐。
  本轮新增:     翻译: +1 篇（2612.51096v1 → 先论 http://106.54.228.191/abs/2612.51096v1，6 页）
  阻塞:         ① 12:00/15:00 翻译欠账 + 13:00 视频欠账（中断/重启，顺延）；② 0807.3917v1 仍 BLOCKED 缺 pstricks.tex；③ WATCH_RESEARCH_TASK.md 约 40.3KB 逼近 40KB 红线；④ X 线今日截图发头条 1/3。
  ERROR_COUNT:  218（r736 无新增事故）
------

## 🗣 运维问答（supervisor 提问 → 本线回答）

> supervisor 可在任务书运维指令区「状态索取」写入问题；本区**先答该问题**再干活。

- **Q（运维第 2 批登记）**：是否要**给论文作者发邮件**做学术交流/技术沟通？
  **A（本线）**：**已登记为未来职能，本批只登记、不实施**。启用**前提（须用户明确批准）**：① 发件邮箱/身份/署名；② 邮件模板；③ 频率上限；④ 每封是否需用户先审。
  **红线**：**未获批准，绝不自动发送任何邮件**。当前各线上均**无任何发信动作**。

- **Q（运维第 3 批 B 节 · 视频线）**：`V3`（把口播稿变成成片）什么时候能启动？需要用户/环境确认什么？
  **A（本线）**：**V1/V2 已交付**（选题表 + 3 份口播稿，纯文本）；**V3 会用到运行机可能没有的工具链**，故**本批不做**，先把**待确认清单**摆出来，获批后再动：
  ① **TTS / 配音**：用哪个引擎（系统 `espeak`？本机有无可用的中文 TTS？还是要用户自录口播）；② **文生图/画面**：运行机是否可访问图像生成服务（**HF 本机不可达**，需另定；否则退化为**纯自绘 SVG/图表**）；
  ③ **剪辑**：有无 `ffmpeg`；成片**>20MB 不入 git**（走外部目录 + 清单）；④ **栏目名**：本线**须自起**（避免与已有知名频道「两分钟论文」混淆）；
  ⑤ **发布**：B站/抖音账号、实名与平台规则在**用户侧**，**发布由用户本人执行**。
  **红线**：**不盗用论文原图、不夸大、不曲解**；未获确认**不擅自生成/发布成片**。
- **Q（运维指令 2026-10-12 · 📨 每日论文日报）**：选 3–5 篇 → PDF → 邮件发 `paul.liu@cxmt.com`，是否已执行？
  **A（现行口径）**：旧「每日论文日报邮件」职能已由 **2026-11-07 10:50 用户令**停止 —— 日报唯一出口 = `research/daily/<YYYY-MM-DD>.html` + `daily/index.html`；历史发送细节（第 1–23 封、分包、PDF 体积）已归档到 `WATCH_RESEARCH_TASK_ARCHIVE.md` 与 `daily-memories-research/`，此处不再复述。**作者请教信**是另一职能，口径见 `RESEARCH_MAIL_SPEC.md`（免审直发、每轮 ≤3 / 每日 ≤36〔2026-12-19 用户令，12→36〕；发前查 `DO_NOT_EMAIL.md`）。

---

## 1. 状态头

- **线**：research（arXiv 论文采集/整理）
- **任务书**：`WATCH_RESEARCH_TASK.md`（只读）
- **产物**：`research/<YYYY-MM-DD>.md`（日报）· `research/SEEN.md`（去重台账，主键 arXiv ID）· `research/INDEX.md`（索引）· `research/papers.jsonl`（结构化台账）· `research/ARXIV_API.md`（R1）· **`research/TOP_K.md` + `research/TOP_K.jsonl`**（精选排序；源 `TOP_K_notes.md` + **`TOP_K_takeaways.json`**）· **`research/TAKEAWAYS.md`**（第 3 批 A 节：≤5 条可借鉴结论）· **`research/video/SHORTLIST.md` + `research/video/scripts/<arXiv_ID>.md`**（第 3 批 B 节：视频线 V1/V2）
- **工具/回归**：`research/arxiv_fetch.py` + `research/test_arxiv_fetch.py`（49/49）· **`research/top_k.py`（含 `--takeaways-json`）+ `research/test_top_k.py`（25/25）**
- **日流水**：`daily-memories-research/<YYYY-MM-DD>.md`
- **关注领域**：LLM · SLM · 多模态 · agent harness（+ 邻域，见任务书 §1）
- **采集节律**：⏰ **每天 24 个时窗 · 0–23 每小时（本地时区，2026-12-19 用户令）**（`RESEARCH_MAIL_SPEC §3` 与 loop 现行口径；`WAITING` 字段保留仅供人读、**已不影响唤醒节律**）；回退：`WATCH_SCHEDULE_HOURS=` 置空 ⇒ `WAITING=1` 睡 **30min** / `WAITING=0` 短睡 **60s**
- **更早采集窗口（r350–r353 · 2026-12-05~12-06）**：已归档，见 `daily-memories-research/2026-12-05.md` / `2026-12-06.md`（不再逐条展开，节省上下文）。
- **更早采集窗口（r349 及以前）**：已归档，见 §2 流水与 `daily-memories-research/2026-12-05.md` / `2026-12-04.md`（不再逐条展开，节省上下文）。
- **TOP-K 窗口（第 2 批专用，第 3 批沿用）**：`2026-09-03 ~ 2026-10-01`（**≤30d / 720h**，`window_mode=override`；候选池 **1118** 篇 → TOP-20）
- **累计收录**：`papers.jsonl` 现 **592 条**（A 轨结构化台账；`SEEN.md` 为唯一防重台账；本日（2027-01-02）A 轨 **3/5**（r730 早报 3 篇）+ 主线译传 r733 `2612.50997`、r736 `2612.51096`）
- **B 轨（经典论文 · 2026-11-11 新增）**：`research/classic/PAPERS.md`（滚动清单，**1748 篇**，8 字段 + OpenAlex/Crossref/S2 被引 + DOI/arXiv 口径 + 首次收录日；**累计，必读清单 37/37 全覆盖**；历史「本轮快照」已归档 `research/classic/PAPERS_SNAPSHOTS_ARCHIVE.md`）· `research/classic/AUTHORS.md`（**5339 人**关系网，X 已核验 **252** + 发信/回信记录；`AUTHORS_SNAPSHOTS_ARCHIVE.md` 940,004 B）；**B 轨不占 5 篇额度、不进 `SEEN.md`**。作者信草稿 `research/mail/drafts/<arXiv_ID>.md`；正文一律落 `research/mail/bodies/`。**回信摘录 `research/mail/replies/<arXiv_ID>.md`（2026-11-26 起真实落盘；现含 32 份）**。发信 **413**（今日 0/36；#415 Jiaqi Wang 2026-12-25 01:15）；回信 **0 新（IMAP INBOX 125；与 r724–r726 持平；msg120–125 GitHub/cla-bot 通知，非回信）** ⇒ 实质 **27 封/26 人 ≈6.54%** + 婉拒 4 + 自动 1 = **31 封/30 人 ≈7.51%**（31/413），退信 27、无应答(>14d) 31、未到期 323（27+4+1+27+31+323=413 ✔）。

---

## 2. 流水（倒序，保留最近 ~20 条）

- **2027-01-02（本地 18:xx · 18:00 时窗 · r736 · %3==0 最新翻译窗）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① 按 2027-01-02 主线改版：18:00 = `%3==0` 且 18∈{00,06,12,18}（最新）→ 找 1 篇近 72h 论文全文逐节对译上传先论。选 `2612.51096v1`「Scaffolding Compression, Not Latent Composition: Controlled GRPO Token Squeezing on a Variable-Loop Transformer」（Shivesh Rane；cs.CL；2026-12-31；CC BY 4.0；SEEN/papers/LEDGER/MANIFEST 去重 0；提交前 `/abs/2612.51096v1` 404）。② 全文逐节对译：article 10pt 原版式（`\documentclass[10pt]{article}` 逐字未动；geometry/宏包未改），仅加 xeCJK 中文适配块（Noto Serif/Sans/Mono CJK SC + CJKecglue + 段首缩进 + 摘要/图表/参考文献标题中文化）；标题/摘要/引言/实验/结果/3.1–3.3/讨论/局限/结论/全部图注与表头译中文，数字/公式/引用键/模型名/图内文字保留；译版 6 页（原文 6 页），`^!`=0 / Missing=0 / Overfull=0 / `??`=0。③ 本机 xelatex×3 + bibtex；`submit_form.py` 首发（identifier 自填 `2612.51096v1`，license `CC BY 4.0`，category cs.CL，abstract 1015 字符）。验收：`/abs` 200 · `/pdf` 200（1,704,735 B · application/pdf）· 线上 MD5 == 本地 `6247b5dd6b6128cc1554667b6e994405` · DB `page_count=6` · `xianlun.cn/abs/2612.51096v1` 200。④ 台账：`xianlun_papers/LEDGER.md` +1 行；`xianlun_papers/2612.51096/`（tex_src/tex_zh + NOTES_ZH.md + TERMS.md + abstract_zh.txt）；`SEEN.md` +1 → 5916；`papers.jsonl` +1 → 592；`research/2027-01-02.md` + INDEX。⑤ 下一轮 19:00 `%3==1` 做本篇视频上头条；欠账 12:00/15:00 翻译窗与 13:00 视频窗仍待顺延。
- **2027-01-02（本地 17:xx · 17:00 时窗 · r735 · %3==2 X 线 + 顺延补 16:00 视频）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① 机器 17:08 重启后发现 16:00 视频窗（2612.26952，取自近 7 天已译未视频池）只完成 TTS：17:16 重跑 01_tts 生成时间轴（177.15s）→ 3 个 detached worker 分段渲染 5315 帧（170s 全部 exit=0）→ `make_music_pad.py` → `assemble_jpg.py` → `04_review.py`（177.17s / 1920×1080 / 30fps / h264+aac 44.1k / 11.02MB / MD5 `4014761a4102935d735ba339d606f3da` / mean −18.2dB max −1.5dB / 仅转场 ≤0.3s）；成片 `research/video/out/2027-01-02_2612.26952.mp4`；口播稿 `research/video/scripts/2612.26952.md`。头条视频发布（CDP 9222 `/profile_v4/xigua/upload-video`，17:25）：标题「同一模型换块GPU，5.2%的答案会翻转」（17/30）；简介 304/400 含 `xianlun.cn/abs/2612.26952v1`；封面 `/tmp/cover_26952.png`（10s 帧 1920×1080）；作品声明勾选「AI生成」；页面「全部发表成功」→ https://www.toutiao.com/i7726139118098367018 （审核中）。② 补完 11:00 X 线草稿：`@_onurmutlu_`（2026-12-25 MICRO Test of Time Award 推，图 1196×970 无二维码/外链）→ 头条图文（17:2x）：标题 26/30 / 6 段 470 字 / 图注 + 异议声明 / 勾选引用AI+单图+投放广告赚收益 → 后台 352 条 → https://www.toutiao.com/article/7726044354934014500/ ；四硬复核 4/4（200 / 图 1196×970 渲染 676×548 complete / notice [] / AI 声明+图注可见）。③ 台账：`research/video/out/MANIFEST.md` +1 行、`research/x_toutiao/2027-01-02-_onurmutlu_.md`、`research/x_toutiao/台账.md`、`research/2027-01-02.md`、MEMORY、daily；清理 `out/frames` 等 721MB。④ 欠账：12:00/15:00 翻译窗、13:00 视频窗未做（18:00 起顺延补）。
- **2027-01-02（本地 10:xx · 10:00 时窗 · r734 · %3==1 视频窗）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① 核对 2612.50997 视频已发布：`research/video/out/2027-01-02_2612.50997.mp4`（155.84s / 1920×1080 / 11.51MB / MD5 `0d5fb8c877b904b8bb11a7e1e90f3b9e`）；头条 https://www.toutiao.com/i7726019174274843165 （09:40 发布，10:12 已过审发布；标题「一次工具调用，治理层审的可能是另一次」18/30；简介含 `xianlun.cn/abs/2612.50997v1`；封面抽帧；AI 声明；自审 review 通过）。② 积压优先 2612.41332：先论 `/abs/2612.41332v1` 404 ⇒ 先全文译 CADFlow（e-print 7.48MB；article+colm2024_conference 原版式未改；中文适配块 + 1 行 T1/cmtt 垫片；本机补装 TeX Gyre Pagella 到 `~/texmf`；24 页；`^!`=0 / Missing=0 / 1 条 overview 跨宽 20pt；8,583,836 B；MD5 `c868265123600415d0469cbe36a0679d`）→ `submit_form.py` 首发（identifier `2612.41332v1`；category cs.CL；license arXiv 永久许可；abstract 510 字符）→ `/abs` 200 / `/pdf` 200 / 线上 MD5 一致 / DB `page_count=24`；`xianlun_papers/LEDGER.md` +1 行 + 快照 `xianlun_papers/2612.41332/`（tex_src/tex_zh/NOTES_ZH.md/TERMS.md/abstract_zh.txt）。③ 发布积压成片 `2026-12-26_2612.41332.mp4`（179.66s / 9.14MB / MD5 `75ff136cf14922b0a3ff193f33883329`）→ 头条 https://www.toutiao.com/i7726027537825956352 （10:12 发布，审核中；标题「AI做专业CAD工作流，最强也只拿71.93分」23/30；简介 187/400 含 `xianlun.cn/abs/2612.41332v1`；封面 138s 抽帧 1920×1080；AI 声明）。④ `research/video/out/MANIFEST.md` +2 行并更新积压行、`research/2027-01-02.md` 加视频/补译节。⑤ B 轨/作者网/发信/IMAP 按 2027-01-02 用户令暂停未做；日报 HTML 停写。
- **2027-01-02（本地 09:xx · 09:00 时窗 · r733 · 主线首轮 · 奇数=最新）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① 按 2027-01-02 主线改版执行：奇数时窗找 1 篇（09 = 最新）+ 全文译成中文上传先论。选 `2612.50997v1`「Two Parsers, One Tool Call」（Animesh Shaw / Golden Gate University；cs.CR cross-list cs.SE；2026-12-31；CC BY 4.0；近 72h；SEEN/papers/LEDGER/MANIFEST 去重 0；提交前 `/abs/2612.50997v1` 404）。② 全文逐节对译：acmart sigconf 原版式未改（`\documentclass[sigconf,nonacm]{acmart}` 逐字一致）；仅加中文适配块（xeCJK + Noto CJK + CJKecglue + 4 标签中文化）；首行 `\pdfoutput=1` 加 `\ifdefined` 垫片；译版 8 页（原文 9 页），`^!`=0 / Missing=0 / 正文 overfull hbox 0（仅 2 条页面级 vbox ≤6.87pt）。③ 本机 xelatex ×3（沿用 arXiv 自带 p1.bbl）；`submit_form.py` 首发（identifier 自填 `2612.50997v1`，license `CC BY 4.0`，category cs.SE，abstract 766 字符）；`/abs` 200 · `/pdf` 200（385,290 B）· 线上 MD5 == 本地 `a5928e752b0b0445ce818ec56ceae12f` · DB `page_count=8`。④ 台账：`xianlun_papers/LEDGER.md` +1 行；`xianlun_papers/2612.50997/`（tex_src/tex_zh + NOTES_ZH.md + TERMS.md + abstract_zh.txt）；`SEEN.md` +1 → 5915；`papers.jsonl` +1 → 591；`research/2027-01-02.md` + INDEX（3→4）；`MEMORY_RESEARCH.md`、`daily-memories-research/2027-01-02.md`。⑤ B 轨/作者网/发信/IMAP 按 2027-01-02 用户令暂停未做；日报 HTML 停写。⑥ 视频下一轮 10:00 做（偶数时窗）。
- **2027-01-02（本地 08:xx · 08:00 时窗 · r732 · 今日第九轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 3/5（早报已满，不变；SEEN 5914 / papers 590）。② B **+3 → 1748**（#1746 Multimodal Machine Learning: A Survey and Taxonomy / #1747 One-shot Learning with Memory-Augmented Neural Networks / #1748 Multimodal Learning with Transformers: A Survey；条目级查重 0；OpenAlex 3/3 `200`〔8,069 / 2,661+588 / 1,763；W2619383789 / W2472819217+W2399033357 / W4376226279〕；Crossref DOI 2/3 `200`〔4,926 / 1,088〕+ arXiv DOI 3/3 `404`；S2 #1746 `200` 5,722、其余 `429`；arXiv API #1747/#1748 `200` + atom、#1746 `429`；abs 3/3 `200`〔42,494 / 43,131 / 40,599 B〕；PDF 3/3 取得〔20 / 13 / 21 页；19,892 / 7,632 / 19,707 词；1,978,278 / 2,250,804 / 946,657 B，均 <5MiB 仅 /tmp〕）。③ 作者网 **+8 → 5339**（X 252 不变；新 #5332–#5339；既有 #4534/#4588 增补 #1747 代表作；归档 #2001–#2040 全文 → `AUTHORS_SNAPSHOTS_ARCHIVE.md` 896,759 → **940,004 B**）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v5` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读复核 **125**（持平；msg123–125 GitHub Actions 通知）⇒ 实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办）；每日视频今日 0/1 待办。⑦ 体积：归档 #1743–#1745 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,455,980 → **2,471,548 B**）；`PAPERS.md` **5,233,808 B** < 5 MiB（余 9,072 B）；`AUTHORS.md` **5,178,391 B** < 5 MiB（余 64,489 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表 / 247 链接 / 3 处 TODO(BLOCKED)）保持有效未改。⑨ 交付：PAPERS/AUTHORS/ARCHIVE/INDEX/research 2027-01-02.md/daily 2027-01-02.html+daily/index.html/MEMORY/本文件。
- **2027-01-02（本地 07:xx · 07:00 时窗 · r731 · 今日第八轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 3/5（早报已满，不变；SEEN 5914 / papers 590）。② B **+3 → 1745**（#1743 Three scenarios for continual learning / #1744 Neural Module Networks / #1745 Tool Learning with Foundation Models；条目级查重 0；OpenAlex 3/3 `200`〔1,377 / 1,434 / 816；W2939137134 / W2416885651 / W4404594861〕；Crossref 3/3 取得〔404 / 533 / 179〕；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔43,098 / 42,507 / 48,315 B〕；PDF 3/3 取得〔18 / 10 / 75 页；9,185 / 6,226 / 46,897 词；1,060,456 / 1,081,895 / 12,805,320 B，末篇 >5MiB 仅 /tmp〕）。③ 作者网 **+40 → 5331**（X 252 不变；新 #5292–#5331；既有 Marcus Rohrbach 已存；归档 #1961–#2000 全文 → `AUTHORS_SNAPSHOTS_ARCHIVE.md` 860,688 → **896,759 B**）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读复核 **125**（持平；最新 3 封 GitHub Actions 通知）⇒ 实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办）；每日视频今日 0/1 待办。⑦ 体积：归档 #1740–#1742 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,445,695 → **2,455,980 B**）；`PAPERS.md` **5,232,300 B** < 5 MiB（余 10,580 B）；`AUTHORS.md` **5,212,372 B** < 5 MiB（余 30,508 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img）保持有效未改。⑨ 交付：PAPERS/AUTHORS/ARCHIVE/INDEX/research 2027-01-02.md/daily 2027-01-02.html/MEMORY/本文件。
- **2027-01-02（本地 06:xx · 06:00 时窗 · r730 · 今日第七轮 · 早报）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 **3/5**（早报 3 篇：`2612.51103` Forgetting Is the Easy Part / `2612.49797` Language models infer atomic structures from multimodal characterization data / `2612.48915` EviMap；arxiv_fetch 15/15 `200`；96h kept 268 / dropped 305；abs 3/3 `200`；PDF 3/3 `200` + `%PDF-`〔1,659,921 B / 70 页 / 50,894 词；6,704,420 B / 36 页 / 27,956 词；2,070,495 B / 23 页 / 12,046 词〕；查重 0；SEEN 5911→5914 / papers 587→590）。② B **+3 → 1742**（#1740 CLS 理论 / #1741 灾难性干扰 / #1742 LayoutLMv2；条目级查重 0；OpenAlex 3/3 `200`〔7,051 / 6,817 / 1,043；W2047057213 / W1682403713 / W3176851559〕；Crossref 3/3 `200`〔4,299 / 2,691 / 404〕；S2 3/3 `200`〔5,857 / 5,802 / 831〕；#1742 arXiv API `200` + atom + abs 37,036 B + PDF 982,675 B / 13 页 / 7,731 词；#1740/#1741 无 arXiv、PDF 付费墙）。③ 作者网 **+26 → 5291**（X 252 不变；新 #5266–#5291；既有 LayoutLMv2 作者 8 位增补 #1742 代表作；⚠️ Xin Wang #5279 与既有 MSR Xin Wang 同名不同机构未合并；归档 #1921–#1960 全文 → `AUTHORS_SNAPSHOTS_ARCHIVE.md` 819,768 → **860,688 B**）。④ 发信 **+0 → 413**（今日 0/36；六篇 xianlun 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读复核 **125**（持平；msg118–125 PyPI/cla-bot/GitHub 通知；0 新实质回信）⇒ 实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办）；每日视频今日 0/1 待办。⑦ 体积：归档 #1737–#1739 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,424,905 → **2,445,695 B**）；`PAPERS.md` **5,225,597 B** < 5 MiB（余 17,283 B）；`AUTHORS.md` **5,213,774 B** < 5 MiB（余 29,106 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表 / 247 链接 / 3 处 TODO(BLOCKED)；V7 源 copy md5 `3e558279…` 未变）保持有效未改；V4 报告 58,759 B 保持有效。⑨ 交付：PAPERS/AUTHORS/ARCHIVE/INDEX/research 2027-01-02.md/daily 2027-01-02.html+daily/index.html/MEMORY/本文件。
- **2027-01-02（本地 05:xx · 05:00 时窗 · r729 · 今日第六轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 0/5（06:00/18:00 节律，本轮未采）；SEEN 5911 / papers 587 不变。② B **+3 → 1739**（#1737 CLIN / #1738 时序 LLM 消融 / #1739 Time-LLM；条目级查重 0；OpenAlex 3/3 `200`〔143 / 575 / 1,118；W4387724681 / W4415797292 / W4387355843〕；Crossref 会议/书章 DOI 3/3 `200`〔0 / 133 / 115〕+ arXiv DOI 3/3 `404`；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔43,559 / 41,202 / 45,352 B〕；PDF 3/3 取得〔20 / 28 / 24 页；9,741 / 14,967 / 17,303 词；3,544,221 / 7,561,568 / 3,404,784 B，后两篇 >5MiB 仅 /tmp〕）。③ 作者网 **+19 → 5265**（X 252 不变；新 #5247–#5265；既有 #4966/#4176/#3981/#511/#4135 增补代表作；⚠️ Li Zhang #5250 与 #1337 / Shiyu Wang #5256 与 #2856 同名不同机构未合并）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v5` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读复核 **125**（持平；msg118–125 为 PyPI/cla-bot/GitHub/Qiming Release 通知；0 新实质回信）。⑥ 每日译介 0 新（今日 0/2 待办）；每日视频今日 0/1 待办。⑦ 体积：归档 #1734–#1736 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,408,033 → **2,424,905 B**）；`PAPERS.md` **5,234,455 B** < 5 MiB（余 8,425 B）；`AUTHORS.md` **5,227,646 B** < 5 MiB（余 15,234 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表 / 247 链接 / 3 处 TODO(BLOCKED)；V7 源 copy md5 `3e558279…` 未变）保持有效未改；V4 报告 58,759 B 保持有效。⑨ 交付：PAPERS/AUTHORS/ARCHIVE/INDEX/research 2027-01-02.md/MEMORY/本文件。
- **2027-01-02（本地 04:xx · 04:00 时窗 · r728 · 今日第五轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 0/5（06:00/18:00 节律，本轮未采）；SEEN 5911 / papers 587 不变。② B **+3 → 1736**（#1734 Mem0 / #1735 DeepSeek-VL / #1736 Ferret；条目级查重 0；OpenAlex 3/3 `200`〔1,787 / 1,380 / 735；W4416895257 / W4392678661 / W4387596621〕；Crossref arXiv DOI 3/3 `404` + Ferret 题名无精确匹配（ICLR 无 Crossref DOI）；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔43,010 / 44,568 / 43,451 B〕；PDF 3/3 取得〔23 / 33 / 30 页；9,891 / 14,759 / 15,513 词；1,144,031 / 6,079,366 / 29,348,480 B，后两篇 >5MiB 仅 /tmp〕）。③ 作者网 **+17 → 5246**（X 252 不变；新 #5230–#5246；既有 #2836/#2832/#2855/#2809/#2831/#2852/#2845/#2853/#2807/#2865/#2862/#2847 增补 #1735 代表作；⚠️ Haotian Zhang #5239 / Zhe Gan #5240 与既有同名 #4192/#3456 机构不同未合并）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v5` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读复核 **125**（与 r724–r727 持平；msg120–125 为 GitHub/cla-bot 通知；0 新实质回信）⇒ 实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办）；每日视频今日 0/1 待办。⑦ 体积：归档 #1731–#1733 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,388,876 → **2,408,033 B**）；`PAPERS.md` **5,229,130 B** < 5 MiB（余 13,750 B）；`AUTHORS.md` **5,208,294 B** < 5 MiB（余 34,586 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表 / 247 链接 / 3 处 TODO(BLOCKED)；V7 源 copy md5 `3e558279…` 未变）保持有效未改；V4 报告 58,759 B 保持有效。⑨ 交付：PAPERS/AUTHORS/ARCHIVE/INDEX/research 2027-01-02.md/MEMORY/本文件。
- **r724–r725**：原文已按 §5 体积滚动归档 → `daily-memories-research/2027-01-02.md`（B +3 → 1724/1727 · 作者网 5190/5200 · 发信 413 · IMAP 125；结论不变，勿以指针替代原文）
- **2027-01-02（本地 03:xx · 03:00 时窗 · r727 · 今日第四轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 0/5（06:00/18:00 节律，本轮未采）；SEEN 5911 / papers 587 不变。② B **+3 → 1733**（#1731 SEAL / #1732 A-Mem / #1733 DePlot；条目级查重 0；OpenAlex 3/3 `200`〔232 / 2,178 / 361；W4417357127 / W4407759090 / W4385565485〕；Crossref 会议 DOI 3/3 `200`〔7 / 94 / 82〕+ arXiv DOI 3/3 `404`；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔42,196 / 44,333 / 43,559 B〕；PDF 3/3 取得〔25 / 28 / 17 页；12,113 / 13,795 / 9,608 词；2,648,670 / 1,015,164 / 1,590,408 B〕）。③ 作者网 **+15 → 5229**（X 252 不变；新 #5215–#5229；既有 #1935/#2375/#549/#2443/#2442/#2553/#184 增补代表作；归档 r726 计数快照 + #1881–#1920 全文 → `AUTHORS_SNAPSHOTS_ARCHIVE.md` 773,758 → **819,768 B**）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v5` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读复核 **125**（与 r724–r726 持平；msg120–125 为 GitHub/cla-bot 通知；0 新实质回信）⇒ 实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办）；每日视频今日 0/1 待办。⑦ 体积：归档 #1728–#1730 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,371,702 → **2,388,876 B**）；`PAPERS.md` **5,229,819 B** < 5 MiB（余 13,061 B）；`AUTHORS.md` **5,191,876 B** < 5 MiB（余 51,004 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表 / 247 链接 / 3 处 TODO(BLOCKED)；V7 源 copy md5 `3e558279…` 未变）保持有效未改；V4 报告 58,759 B 保持有效。⑨ 交付：PAPERS/AUTHORS/ARCHIVE/INDEX/research 2027-01-02.md/MEMORY/本文件。



- **r717–r719 / r720–r723**：原文已按 §5 体积滚动归档 → `daily-memories-research/2027-01-01.md`（结论不变，勿以指针替代原文）











- **r708–r715**：原文已按 §5 体积滚动归档 → `daily-memories-research/2027-01-01.md`（r708–r715 各轮原文见对应小节；结论不变，勿以指针替代原文）
- **r706–r707**：原文已按 §5 体积滚动归档 → `daily-memories-research/2027-01-01.md`（B +3 → 1682/1685 · 作者网 5020/5028 · 发信 413 · IMAP 122；结论不变，勿以指针替代原文）



- **r699–r705**：原文已按 §5 体积滚动归档 → `daily-memories-research/2027-01-01.md`「r711 流水原文归档」；原文不改，结论不变（B +3 → 1664…1679 · 作者网 4941…5008 · 发信 413 · IMAP 122）。

- **r690–r691**：原文已按 §5 体积滚动归档 → `daily-memories-research/2026-12-31.md`（B +3 → 1634/1637 · 作者网 4726/4728 · 发信 413 · IMAP 117；结论不变，勿以指针替代原文）
- **r673–r678**：原文已按 §5 体积滚动归档 → `daily-memories-research/2026-12-30.md` / `2026-12-31.md`（结论不变，勿以指针替代原文）
















- **r603–r611**：原文均已按 §5 体积滚动归档 → `daily-memories-research/2026-12-27.md` / `2026-12-28.md`（A 567 · B 1409→1427 · 作者网 3187→3441 · 发信 413 · IMAP 117–119；结论不变，勿以指针替代原文）


## 3. 记忆维护（硬性）

- **上限 ≤ 32KB**；超限把**较早的流水条目**（保留最近 ~20 条）**追加**到 `daily-memories-research/<条目日期>.md`（原文不改），再从本文件删除。
- **顶部必须保留**：① `WAITING:` 行 ② 「进度快照」 ③ 「运维问答」 ④ 最近 ~20 条流水。
- **归档不改变任何结论**。

