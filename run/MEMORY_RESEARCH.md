# MEMORY_RESEARCH.md — 观察哨 · **research agent** 运行时记忆

WAITING: 1

> ⚠️ `WAITING:` **只在顶部出现一次**（`watch_research_loop.sh` 用 `^WAITING:[[:space:]]*1` 匹配它决定睡眠时长）。
> 语义（**2026-10-07 起节律改为每天 2 次 · 06:00 / 18:00 本地时区**，由 `watch_research_loop.sh` 时窗强制）：`1` = 常态（字段保留仅供人读，**已不影响唤醒节律**）；`0` = 有近期待办（**仅回退模式**：`WATCH_SCHEDULE_HOURS=` 置空时 `0`→短睡 **60s** 续跑 / `1`→睡 **30min**）。
> 纪律：**正文/快照/流水里绝不再出现以 `WAITING:` 开头的行**。

> 🔴 **新用户令（12-27 21:5x·V7 §07/§09）**：阅读 `doc/idea/EDA_Agent_Specializing_Harness_V7.html` 的 **§07 领域多模态感知** + **§09 持续学习**，结合近期论文给意见和建议 → 详见 `WATCH_RESEARCH_TASK.md` 顶部；交付 `research/reports/report_v7_s07_s09_research_zh.html`。**✅ 已交付（r603 初版 2026-12-27；r639 复核 2026-12-29 → 107,280 B；报告自包含 HTML，§07 8 条 + §09 9 条证据表 + ②b 引注核验 + R1–R16 + 最小评测方案 + 参考文献 + 自查清单，已对齐 12-29 修订版 V7；r640 回补落盘复核：107,280 B、0 script / 0 img，12-27 与 12-29 日报均已挂链；r662 复核 12-30：V7 md5 `3e558279…` 与对齐版一致；r710 复核 2027-01-01：报告 107,280 B、sha256 `8127b22e…`、自包含 0 script / 0 img、V7 md5 `3e558279…` 未变，保持有效、无需修订；r711 复核同上，保持有效；r711 重试复核 11:13：报告 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表结构齐全，V7 md5 `3e558279…` 未变，保持有效、无变更；r712 复核 12:xx：同 107,280 B / sha256 `8127b22e…` / 自包含 0 script 0 img，V7 md5 `3e558279…` 未变，保持有效、无变更；r714 复核 14:xx：同 107,280 B / sha256 `8127b22e…` / 7 表齐全（C7-1..8 / C9-1..9 / R1..16）/ 0 script 0 img，V7 md5 `3e558279…` 未变，保持有效、无变更；r715 复核 15:xx：同 107,280 B / sha256 `8127b22e…` / 7 表齐全，V7 md5 `3e558279…` 未变，保持有效、无变更；r715 重试复核 15:15：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接，V7 md5 `3e558279…` 未变，保持有效、无变更；r716 复核 16:xx：同 107,280 B / sha256 `8127b22e…` / 7 表 / 247 链接 / 69 唯一 arXiv abs，V7 md5 `3e558279…` 未变；r717 复核 17:xx：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接，V7 md5 `3e558279…` 未变，保持有效、无变更；r721 复核 21:xx：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接，V7 md5 `3e558279…` 未变，保持有效、无变更；r722 复核 22:xx：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接，V7 md5 `3e558279…` 未变，保持有效、无变更；r723 复核 23:xx：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接，V7 源原路径未见（上次核 md5 `3e558279…`），保持有效、无变更）**。

---

## 📊 进度快照（**每次唤醒必须更新**）

> 快照压缩：r414 起把 r406–r411 逐轮长描述折叠为索引，明细见 §2 与 `daily-memories-research/2026-12-{12,13}.md`（⚠️ 指针不替代原文）。

```
PHASE:        双轨（A 最新论文 50% / B 经典论文 50% + 作者关系网 + 回信跟踪 + 每日中文译介上先论 + 每日 1 条论文视频上头条）；loop 按 0–23 每小时唤醒（2026-12-19 用户令；每日发信上限 36）
已完成:      r723（2027-01-01 23:xx 时窗 · 今日第二十五轮）: 共享工作区 `~/personal-watch/run`（仅提交本线文件）；A 今日 5/5 已满（r699）⇒ 0 新收（SEEN 5911 / papers 587 不变）；B 轨 **+3 → 1721**（#1719 Task-Free Continual Learning〔Aljundi/Kelchtermans/Tuytelaars；KU Leuven；arXiv:1812.03596v3；CVPR 2019；OA 611〕/ #1720 Lifelong Learning with Dynamically Expandable Networks〔Yoon/Yang/Lee/Hwang；KAIST/UNIST/AITrics；arXiv:1708.01547v11；ICLR 2018；OA 1,587〕/ #1721 An Empirical Study of Example Forgetting during Deep Neural Network Learning〔Toneva/Sordoni/Tachet des Combes 等 6 位；CMU/MSR Montreal/MILA；arXiv:1812.05159v3；ICLR 2019；OA 1,112〕；条目级查重 0；OpenAlex 3/3 `200`；Crossref arXiv DOI 3/3 `404` + 题名查询 3/3 `200`〔最近匹配无关，不采用〕；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔42,264 / 43,534 / 43,068 B〕；PDF 3/3 取得〔14 / 11 / 19 页；9,240 / 6,878 / 8,767 词；5,641,099 / 573,601 / 1,731,989 B，Task-Free >5 MiB 仅 /tmp〕）；作者网 **+7 → 5180**（X 252 不变；新 #5174–#5180；归档 r722 计数快照 → `AUTHORS_SNAPSHOTS_ARCHIVE.md` 732,808 → **733,857 B**）；发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v5` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）；IMAP 只读 **129**（较 r722 +3：msg127–129 GitHub Actions 通知，非回信；0 新实质回信）；每日译介 0 新（今日 0/2 待办）；每日视频今日 0/1 待办；归档 #1716–#1718 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,298,733 → **2,317,187 B**），`PAPERS.md` **5,222,647 B** < 5 MiB（余 20,233 B）；`AUTHORS.md` **5,229,893 B** < 5 MiB（余 12,987 B）；V7 §07/§09 报告 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表 / 247 链接；V7 源原路径未见、上次核 md5 `3e558279…`）复核有效未改。
  上轮（r722 · 22:00 时窗）: A 0 新收；B +3 → 1718（#1716 HNET / #1717 VCL / #1718 GPM）；作者网 +11 → 5173；IMAP 126；归档 #1713–#1715 → PAPERS ARCHIVE 2,298,733 B；PAPERS 5,221,300 B；AUTHORS 5,222,562 B。
  上轮（r720 · 20:00 时窗）: A 0 新收；B +3 → 1712（#1710 Goodfellow / #1711 Piggyback / #1712 GSS）；作者网 +3 → 5148；IMAP 126；归档 #1704–#1709 → PAPERS ARCHIVE 2,260,494 B。
  上轮（r719 · 19:00 时窗 · 复核轮）: V7 §07/§09 与 V4 报告复核有效（V7 107,280 B / sha256 `8127b22e…`；V4 58,759 B / sha256 `7be25cad…`）；A 0 新收；B/作者网/发信/IMAP 无变更。
  上轮（r718 · 18:00 时窗）: B +3 → 1709（#1707 HAT / #1708 ReST / #1709 DER）；作者网 +17 → 5145；IMAP 126；归档 r717 计数快照 → AUTHORS ARCHIVE 728,887 B。
  下一步:        （下一时窗 00:00 · 2027-01-02 第一轮 r724）：① A 新日 5/5 目标（06:00/18:00 节律，若 00:00 时窗可先巡检不改）；② B +3（PAPERS 余 20,233 B ⇒ 追加前先归档；AUTHORS 余 12,987 B）；③ 作者网随 B 补档；④ 发信 ≤3（今日额度将重置；先核 xianlun + DO_NOT_EMAIL）；⑤ IMAP 只读复核；⑥ 每日译介 0/2 待办（0807.3917v1 BLOCKED）；⑦ 每日视频 0/1 待办；⑧ 仅提交本线文件。
  本轮新增:     r723（A 0；B +3 → 1721；作者网 +7 → 5180；发信 0 → 413；IMAP 129）
  阻塞:         ① SMTP 只发不收 ⇒ 每轮 IMAP 只读；② WATCH_RESEARCH_TASK.md 超 40KB 红线且只读 ⇒ 需运维瘦身授权；③ 退信累计 27（不重发不猜）；④ 回信率 27/413 ≈6.54%（实质；含婉拒+自动 31/413 ≈7.51%）；⑤ 发件显示名仍 recruit 默认（H2）；⑥ 0807.3917v1 仍 BLOCKED 缺 pstricks.tex；⑦ 共享工作区曾被并发 pull --rebase abort 回退至旧态（隔离 worktree 为准）；⑧ PAPERS.md 5,222,647 B < 5 MiB（余 20,233 B）；AUTHORS.md 5,229,893 B < 5 MiB（余 12,987 B）；⑨ OpenAlex 搜索接口经代理 429 daily_budget（--noproxy 直连 200）；S2 部分 429；⑩ 磁盘 /tmp 曾 100% 满 ⇒ 已清理旧 worktree r699–r704（释放 ~6GB）；⑪ V7 源文件原路径本轮未见（上次核 md5 `3e558279…`）⇒ 报告 107,280 B 保持不变。
  ERROR_COUNT:  216（r722：无新事故）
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
- **累计收录**：`papers.jsonl` 现 **587 条**（A 轨结构化台账；`SEEN.md` 为唯一防重台账；本日（2027-01-01）A 轨 5/5 已于 r699 一次收满）
- **B 轨（经典论文 · 2026-11-11 新增）**：`research/classic/PAPERS.md`（滚动清单，**1718 篇**，8 字段 + OpenAlex/Crossref/S2 被引 + DOI/arXiv 口径 + 首次收录日；**累计，必读清单 37/37 全覆盖**；历史「本轮快照」已归档 `research/classic/PAPERS_SNAPSHOTS_ARCHIVE.md`）· `research/classic/AUTHORS.md`（**5173 人**关系网，X 已核验 **252** + 发信/回信记录；`AUTHORS_SNAPSHOTS_ARCHIVE.md` 730,252 B）；**B 轨不占 5 篇额度、不进 `SEEN.md`**。作者信草稿 `research/mail/drafts/<arXiv_ID>.md`；正文一律落 `research/mail/bodies/`。**回信摘录 `research/mail/replies/<arXiv_ID>.md`（2026-11-26 起真实落盘；现含 32 份）**。发信 **413**（今日 0/36；#415 Jiaqi Wang 2026-12-25 01:15）；回信 **0 新（IMAP INBOX 126；较 r711 +4；msg123–126 GitHub/cla-bot PR #2607 与 OAuth 通知，非回信）** ⇒ 实质 **27 封/26 人 ≈6.54%** + 婉拒 4 + 自动 1 = **31 封/30 人 ≈7.51%**（31/413），退信 27、无应答(>14d) 31、未到期 323（27+4+1+27+31+323=413 ✔）。

---

## 2. 流水（倒序，保留最近 ~20 条）

- **2027-01-01（本地 23:xx · 23:00 时窗 · r723 · 今日第二十五轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 5/5 已满（r699）⇒ 0 新收；SEEN 5911 / papers 587 不变。② B **+3 → 1721**（#1719 Task-Free Continual Learning / #1720 Lifelong Learning with Dynamically Expandable Networks / #1721 An Empirical Study of Example Forgetting during Deep Neural Network Learning；条目级查重 0；OpenAlex 3/3 `200`〔611 / 1,587 / 1,112；W2904063889 / W2744654301 / W2903996579〕；Crossref arXiv DOI 3/3 `404` + 题名查询 3/3 `200`〔最近匹配均非原文，不采用〕；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔42,264 / 43,534 / 43,068 B〕；PDF 3/3 取得〔14 / 11 / 19 页；9,240 / 6,878 / 8,767 词；5,641,099 / 573,601 / 1,731,989 B，Task-Free >5 MiB 仅 /tmp〕）。③ 作者网 **+7 → 5180**（X 252 不变；新 #5174–#5180；归档 r722 计数快照 → `AUTHORS_SNAPSHOTS_ARCHIVE.md` 733,857 B）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v5` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读 **129**（较 r722 +3：msg127–129 GitHub Actions 通知，非回信；0 新实质回信）⇒ 实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办；`0807.3917v1` 仍 BLOCKED 缺 `pstricks.tex`）；每日视频今日 0/1 待办。⑦ 体积：归档 #1716–#1718 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,298,733 → **2,317,187 B**）；`PAPERS.md` **5,222,647 B** < 5 MiB（余 20,233 B）；`AUTHORS.md` **5,229,893 B** < 5 MiB（余 12,987 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表 / 247 链接；V7 源原路径未见、上次核 md5 `3e558279…`）保持有效未改；V4 报告 58,759 B 保持有效。⑨ 交付：PAPERS/AUTHORS/ARCHIVE/INDEX/research 2027-01-01.md/MEMORY/本文件。
- **2027-01-01（本地 22:xx · 22:00 时窗 · r722 · 今日第二十四轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 5/5 已满（r699）⇒ 0 新收；SEEN 5911 / papers 587 不变。② B **+3 → 1718**（#1716 Continual learning with hypernetworks / #1717 Variational Continual Learning / #1718 Gradient Projection Memory for Continual Learning；条目级查重 0；OpenAlex 3/3 `200`〔468 / 492 / 617；W2946894912 / W2963577698 / W3123155632〕；Crossref arXiv DOI 3/3 `404` + 题名查询 3/3 `200`〔最近匹配均非原文，不采用〕；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔44,898 / 40,035 / 41,995 B〕；PDF 3/3 取得〔28 / 18 / 18 页；15,499 / 9,763 / 10,427 词；3,272,642 / 1,756,849 / 602,736 B，均 <5 MiB 仅 /tmp〕）。③ 作者网 **+11 → 5173**（X 252 不变；新 #5163–#5173；归档 r721 计数快照 → `AUTHORS_SNAPSHOTS_ARCHIVE.md` 732,808 B）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v4` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读 **126**（与 r712/r715/r717/r718/r719/r720/r721 一致、无增；0 新实质回信）⇒ 实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办；`0807.3917v1` 仍 BLOCKED 缺 `pstricks.tex`）；每日视频今日 0/1 待办。⑦ 体积：归档 #1713–#1715 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,278,904 → **2,298,733 B**）；`PAPERS.md` **5,221,300 B** < 5 MiB（余 21,580 B）；`AUTHORS.md` **5,222,562 B** < 5 MiB（余 20,318 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表 / 247 链接；V7 源 md5 `3e558279…` 一致）保持有效未改；V4 报告 58,759 B 保持有效。⑨ 交付：PAPERS/AUTHORS/ARCHIVE/INDEX/research 2027-01-01.md/MEMORY/本文件。

- **2027-01-01（本地 21:xx · 21:00 时窗 · r721 · 今日第二十三轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 5/5 已满（r699）⇒ 0 新收；SEEN 5911 / papers 587 不变。② B **+3 → 1715**（#1713 MER / #1714 LAMOL / #1715 DER++；条目级查重 0；OpenAlex 3/3 `200`〔1,019 / 280 / 1,961；W2898290017 / W2995409942 / W3017160304〕；Crossref arXiv DOI 3/3 `404` + 题名查询 3/3 `429`；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔43,814 / 41,091 / 40,759 B〕；PDF 3/3 取得〔31 / 15 / 24 页；16,804 / 7,045 / 12,473 词；3,352,380 / 2,176,602 / 6,576,272 B；DER++ >5MiB 仅 /tmp〕）。③ 作者网 **+14 → 5162**（X 252 不变）：新 #5149 Matthew Riemer / #5150 Ignacio Cases / #5151 Robert Ajemian / #5152 Miao Liu（IBM，与 #3465 同名不同人、不合并）/ #5153 Irina Rish / #5154 Yuhai Tu / #5155 Fan-Keng Sun / #5156 Cheng-Hao Ho / #5157 Hung-Yi Lee / #5158 Pietro Buzzega / #5159 Matteo Boschini / #5160 Angelo Porrello / #5161 Davide Abati / #5162 Simone Calderara；既有 #54 Gerald Tesauro 增补 #1713 代表作；归档 r720 计数快照 → `AUTHORS_SNAPSHOTS_ARCHIVE.md`（730,252 → **731,423 B**）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v5` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读 **126**（与 r712/r715/r717/r718/r719/r720 一致、无增；0 新实质回信/婉拒/退信）⇒ 实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办；`0807.3917v1` 仍 BLOCKED）；每日视频今日 0/1 待办。⑦ 体积：归档 #1710–#1712 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,260,494 → **2,278,904 B**）；`PAPERS.md` **5,221,159 B** < 5 MiB（余 21,721 B）；`AUTHORS.md` **5,213,190 B** < 5 MiB（余 29,690 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表 / 247 链接；V7 源 md5 `3e558279…` 一致）保持有效未改；V4 报告 58,759 B 保持有效。⑨ 交付：PAPERS/AUTHORS/ARCHIVE/INDEX/research 2027-01-01.md/MEMORY/本文件。

- **2027-01-01（本地 20:xx · 20:00 时窗 · r720 · 今日第二十二轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 5/5 已满（r699）⇒ 0 新收；SEEN 5911 / papers 587 不变。② B **+3 → 1712**（#1710 An Empirical Investigation of Catastrophic Forgetting in Gradient-Based Neural Networks / #1711 Piggyback: Adapting a Single Network to Multiple Tasks by Learning to Mask Weights / #1712 Gradient based sample selection for online continual learning；条目级查重 0；OpenAlex 3/3 `200`〔1,881 / 1,001 / 1,274；W2113839990 / W2791091755 / W2952571470〕；Crossref：Piggyback 会议 DOI `200`〔429〕+ arXiv DOI 3/3 `404`；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔40,979 / 41,050 / 43,501 B〕；PDF 3/3 取得〔9 / 16 / 13 页；4,692 / 7,014 / 7,041 词；690,262 / 897,530 / 629,007 B；均 <5MiB 仅 /tmp〕）。③ 作者网 **+3 → 5148**（X 252 不变）：新 #5146 Da Xiao / #5147 Dillon Davis / #5148 Baptiste Goujaud；既有 #98/#110/#420/#2069/#3909/#3915/#5098/#5099 增补 #1710–#1712 代表作；归档 r718 计数快照 → `AUTHORS_SNAPSHOTS_ARCHIVE.md`（728,887 → **730,252 B**）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v5` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读 **126**（与 r712/r715/r717/r718/r719 一致、无增；0 新实质回信/婉拒/退信）⇒ 实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办；`0807.3917v1` 仍 BLOCKED）；每日视频今日 0/1 待办。⑦ 体积：归档 #1704–#1709 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,223,985 → **2,260,494 B**）；`PAPERS.md` **5,218,353 B** < 5 MiB（余 24,527 B）；`AUTHORS.md` **5,200,523 B** < 5 MiB（余 42,357 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表；V7 源文件原路径本轮未见、上次核 md5 `3e558279…`）保持有效未改；V4 报告 58,759 B 保持有效。⑨ 交付：PAPERS/AUTHORS/ARCHIVE/发送记录/replies README/INDEX/research 2027-01-01.md/daily HTML+index/MEMORY/本文件。

- **2027-01-01（本地 19:xx · 19:00 时窗 · r719 · 今日第二十一轮 · 复核轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件；无外网请求、未发信）。① V7 §07/§09 报告 `research/reports/report_v7_s07_s09_research_zh.html`：107,280 B，sha256 `8127b22e5f8f212c29b939b1b3d4c93bcfb71d7267810085bd485d43a5184037`，自包含（0 script / 0 img / 0 link / 1 内联 style），7 表齐全（①摘要 10 行 · ②§07 C7-1..8 · ②b 引注核验 · ③§09 C9-1..9 · ④R1–R16 含优先级 · ⑤最小评测方案 · ⑥参考文献 247 链接 · ⑦自查清单 3 处 TODO(BLOCKED)）；V4 报告 `research/reports/report_v4_improve_research_zh.html`：58,759 B，sha256 `7be25cad…`，自包含（0 script / 0 img / 2 表 / 36 链接）；输入 V7 md5 `3e558279…` 未变 ⇒ 两报告保持有效、无需修订。② A 今日 5/5 已满（r699）⇒ 0 新收（SEEN 5911 / papers 587 不变）。③ B 1709 / 作者网 5145（X 252）/ 发信 413（今日 0/36）/ IMAP 126 / 每日译介 0/2 待办 / 每日视频 0/1 待办本轮无变更。④ 更新 MEMORY 快照、research 2027-01-01.md、daily-memories-research 并提交推送。

- **2027-01-01（本地 18:xx · 18:00 时窗 · r718 · 今日第二十轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 5/5 已满（r699）⇒ 0 新收；SEEN 5911 / papers 587 不变。② B **+3 → 1709**（#1707 Overcoming catastrophic forgetting with hard attention to the task / #1708 Reinforced Self-Training (ReST) for Language Modeling / #1709 DER: Dynamically Expandable Representation for Class Incremental Learning；条目级查重 0；OpenAlex 3/3 `200`〔1,127 / 742 / 1,339；W2963813679 / W4386080611 / W3180392831〕；Crossref arXiv DOI 3/3 `404`；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔42,717 / 43,168 / 42,401 B〕；PDF 3/3 取得〔17 / 23 / 12 页；10,993 / 11,149 / 7,978 词；2,938,874 / 1,404,121 / 725,235 B；均 <5MiB 仅 /tmp〕）。③ 作者网 **+17 → 5145**（X 252 不变）：新 #5129–#5145；既有 #3044/#1926/#2578/#480 增补 #1708 代表作；归档 r717 计数快照 → `AUTHORS_SNAPSHOTS_ARCHIVE.md`（727,547 → **728,887 B**）；均只建档、X 未找到（不猜）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v4` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读 **126**（与 r712/r715/r717 一致、无增；msg122 PyPI 2FA / msg123–126 GitHub/cla-bot/OAuth 通知，非回信）⇒ 0 新实质回信/婉拒/退信；实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办；0807.3917v1 仍 BLOCKED）；每日视频今日 0/1 待办。⑦ 体积：`PAPERS.md` **5,233,499 B** < 5 MiB（余 9,381 B）；`AUTHORS.md` **5,196,639 B** < 5 MiB（余 46,241 B）；`PAPERS_SNAPSHOTS_ARCHIVE.md` **2,223,985 B**；`AUTHORS_SNAPSHOTS_ARCHIVE.md` **728,887 B**。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表；V7 源文件原路径本轮未见、上次核 md5 `3e558279…`）保持有效未改。⑨ 发送记录 / replies README / research 2027-01-01.md / daily HTML+index / INDEX 更新；已提交并推送。

- **2027-01-01（本地 17:xx · 17:00 时窗 · r717 · 今日第十九轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 5/5 已满（r699）⇒ 0 新收；SEEN 5911 / papers 587 不变。② B **+3 → 1706**（#1704 Efficient Lifelong Learning with A-GEM / #1705 Progress & Compress / #1706 Large Scale Incremental Learning；条目级查重 0；OpenAlex 3/3 `200`〔2,232 / 1,250 / 2,027；W2902625698 / W2804175194 / W2954929116〕；Crossref：BiC DOI `200`〔1,115〕+ A-GEM/P&C arXiv DOI `404`；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔44,470 / 41,316 / 42,994 B〕；PDF 3/3 取得〔20 / 13 / 9 页；10,491 / 8,441 / 7,047 词；3,218,684 / 2,007,093 / 1,657,187 B；均 <5MiB 仅 /tmp〕）。③ 作者网 **+7 → 5128**（X 252）：新 #5122 Arslan Chaudhry / #5123 Jelena Luketina / #5124 Yinpeng Chen / #5125 Yuancheng Ye / #5126 Yandong Guo / #5127 Yun Fu / #5128 Yue Wu（Northeastern；与 #2648/#3735 同名不同人、不合并）；既有 #519/#600/#677/#2357/#2391/#2925/#3071/#3268/#3269/#3903/#4526 增补 #1704–#1706 代表作；归档 #1806–#1840 + r712 计数快照 → `AUTHORS_SNAPSHOTS_ARCHIVE.md`（689,453 → **727,547 B**）；均只建档、X 未找到（不猜）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v4` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读 **126**（与 r712/r715 一致、无增；msg122 PyPI 2FA / msg123–126 GitHub/cla-bot/OAuth 通知，非回信）⇒ 0 新实质回信/婉拒/退信；实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办；0807.3917v1 仍 BLOCKED）；每日视频今日 0/1 待办。⑦ 体积滚动：归档 #1698–#1703 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,184,842 → **2,223,985 B**）；`PAPERS.md` **5,216,261 B** < 5 MiB（余 26,619 B）；`AUTHORS.md` **5,182,119 B** < 5 MiB（余 60,761 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表；V7 md5 `3e558279…` 未变）。⑨ 发送记录 / replies README / research 2027-01-01.md / daily HTML+index / INDEX 更新；已提交并推送。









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

- **2027-01-01（本地 16:00 · 16:00 时窗 · r716 · 今日第十八轮）**：复核轮（共享工作区 `~/personal-watch/run`，仅提交本线文件；无外网请求、未发信）。① V7 §07/§09 报告 `research/reports/report_v7_s07_s09_research_zh.html`：107,280 B，sha256 `8127b22e5f8f212c29b939b1b3d4c93bcfb71d7267810085bd485d43a5184037`，自包含（0 script / 0 img / 1 内联 style），7 表齐全（①摘要 10 行 · ②§07 C7-1..8 · ②b 引注核验 · ③§09 C9-1..9 · ④R1..R16 含优先级 · ⑤最小评测方案 · ⑥参考文献 247 链接 · ⑦自查清单 3 处 TODO(BLOCKED)）；头部/尾部署名报告路径；输入 V7 md5 `3e5582792604945c88424572d0b00293`（66,280 B）未变 ⇒ 保持有效、无需修订。② A 今日 5/5 已满（r699）⇒ 0 新收（SEEN 5911 / papers 587 不变）。③ B/作者网/发信/IMAP/译介/视频本轮未变更（B 1703 · 作者网 5121（X 252）· 发信 413 · IMAP 126 · 译介 0/2 待办 · 视频 0/1 待办）。④ 更新 MEMORY 快照、research 2027-01-01.md、daily-memories-research 并提交推送。
