# MEMORY_RESEARCH.md — 观察哨 · **research agent** 运行时记忆

WAITING: 1

> ⚠️ `WAITING:` **只在顶部出现一次**（`watch_research_loop.sh` 用 `^WAITING:[[:space:]]*1` 匹配它决定睡眠时长）。
> 语义（**2026-10-07 起节律改为每天 2 次 · 06:00 / 18:00 本地时区**，由 `watch_research_loop.sh` 时窗强制）：`1` = 常态（字段保留仅供人读，**已不影响唤醒节律**）；`0` = 有近期待办（**仅回退模式**：`WATCH_SCHEDULE_HOURS=` 置空时 `0`→短睡 **60s** 续跑 / `1`→睡 **30min**）。
> 纪律：**正文/快照/流水里绝不再出现以 `WAITING:` 开头的行**。

> 🔴 **新用户令（12-27 21:5x·V7 §07/§09）**：阅读 `doc/idea/EDA_Agent_Specializing_Harness_V7.html` 的 **§07 领域多模态感知** + **§09 持续学习**，结合近期论文给意见和建议 → 详见 `WATCH_RESEARCH_TASK.md` 顶部；交付 `research/reports/report_v7_s07_s09_research_zh.html`。**✅ 已交付（r603 初版 2026-12-27；r639 复核 2026-12-29 → 107,280 B；报告自包含 HTML，§07 8 条 + §09 9 条证据表 + ②b 引注核验 + R1–R16 + 最小评测方案 + 参考文献 + 自查清单，已对齐 12-29 修订版 V7；r640 回补落盘复核：107,280 B、0 script / 0 img，12-27 与 12-29 日报均已挂链；r662 复核 12-30：V7 md5 `3e558279…` 与对齐版一致；r710 复核 2027-01-01：报告 107,280 B、sha256 `8127b22e…`、自包含 0 script / 0 img、V7 md5 `3e558279…` 未变，保持有效、无需修订；r711 复核同上，保持有效；r711 重试复核 11:13：报告 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表结构齐全，V7 md5 `3e558279…` 未变，保持有效、无变更；r712 复核 12:xx：同 107,280 B / sha256 `8127b22e…` / 自包含 0 script 0 img，V7 md5 `3e558279…` 未变，保持有效、无变更；r714 复核 14:xx：同 107,280 B / sha256 `8127b22e…` / 7 表齐全（C7-1..8 / C9-1..9 / R1..16）/ 0 script 0 img，V7 md5 `3e558279…` 未变，保持有效、无变更；r715 复核 15:xx：同 107,280 B / sha256 `8127b22e…` / 7 表齐全，V7 md5 `3e558279…` 未变，保持有效、无变更；r715 重试复核 15:15：同 107,280 B / sha256 `8127b22e…` / 0 script 0 img / 7 表 / 247 链接，V7 md5 `3e558279…` 未变，保持有效、无变更）**。

---

## 📊 进度快照（**每次唤醒必须更新**）

> 快照压缩：r414 起把 r406–r411 逐轮长描述折叠为索引，明细见 §2 与 `daily-memories-research/2026-12-{12,13}.md`（⚠️ 指针不替代原文）。

```
PHASE:        双轨（A 最新论文 50% / B 经典论文 50% + 作者关系网 + 回信跟踪 + 每日中文译介上先论 + 每日 1 条论文视频上头条）；loop 按 0–23 每小时唤醒（2026-12-19 用户令；每日发信上限 36）
已完成:      r716 复核轮（2027-01-01 16:00 时窗）：复核 V7 §07/§09 报告 `research/reports/report_v7_s07_s09_research_zh.html` 107,280 B（sha256 `8127b22e5f8f212c29b939b1b3d4c93bcfb71d7267810085bd485d43a5184037`、自包含 0 script / 0 img / 1 内联 style / 7 表 / 247 链接 / 69 唯一 arXiv abs；①摘要 10 行 · ②§07 8 条 C7-1..8 · ②b 引注核验 · ③§09 9 条 C9-1..9 · ④R1–R16 · ⑤最小评测方案 · ⑥参考文献 · ⑦自查清单 3 处 TODO(BLOCKED)；头部/尾部署名路径）、V7 输入 md5 `3e5582792604945c88424572d0b00293`（66,280 B）未变 ⇒ 保持有效、无需修订；A 今日 5/5（r699）· B 1703 · 作者网 5121（X 252）· 发信 413 · IMAP 126 · 译介 0/2 待办 · 视频 0/1 待办均不变；未跑外网、未发信。
  上轮（r715 重试复核 · 15:15）: 复核 V7 §07/§09 报告 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表 / 247 链接）、V7 md5 `3e558279…` 未变 ⇒ 保持有效、无变更。
  上轮（r715 · 15:00 时窗 · 今日第十七轮）: 共享工作区 `~/personal-watch/run`（仅提交本线文件）；A 今日 5/5 已满（r699）⇒ 0 新收（SEEN 5911 / papers 587 不变）；B 轨 **+3 → 1703**（#1701 Are Transformers Effective for Time Series Forecasting? / #1702 Memory Aware Synapses / #1703 Chronos；条目级查重 0；OpenAlex 3/3 `200`〔6,890 / 2,595 / 2,419〕；Crossref DOI 2/3 `200`〔3,517 / 1,208〕+ Chronos arXiv DOI `404`；Crossref arXiv DOI 3/3 `404`；S2 `429` / `200` 2,338 / `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔42,686 / 44,396 / 45,224 B〕；PDF 3/3 取得〔15 / 24 / 43 页；9,585 / 12,089 / 23,426 词；1,584,902 / 1,346,118 / 2,919,325 B，均 <5 MiB 仅 /tmp〕）；作者网 **+19 → 5121**（X 252；新 #5103–#5121；既有 #3544/#438/#519/#3071/#3909/#3914/#5089/#2792 增补代表作）；发信 **413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v4` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）；IMAP 只读 **126**（与 r712 一致、无增；0 新实质回信）；每日译介 0 新（今日 0/2 待办）；每日视频今日 0/1 待办；归档 #1695–#1697 后 `PAPERS.md` **5,233,837 B** < 5 MiB（余 9,043 B）；`AUTHORS.md` **5,210,606 B** < 5 MiB（余 32,274 B）；`PAPERS_SNAPSHOTS_ARCHIVE.md` **2,184,842 B**；`AUTHORS_SNAPSHOTS_ARCHIVE.md` **689,453 B**；V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img / 7 表；V7 md5 `3e558279…` 未变）。
  上轮（r714 · 14:00 时窗）: V7 §07/§09 报告复核有效（107,280 B / sha256 `8127b22e…` / 自包含 0 script / 0 img / 7 表齐全；V7 md5 `3e558279…` 未变），A 今日 5/5 已满（r699）⇒ 0 新收（papers 587 不变），B/作者网/发信/译介/视频未变更。
  上轮（r712 · 12:00 时窗）: B +3 → 1700；作者网 +8 → 5102；IMAP 126；PAPERS 5,231,673 B；AUTHORS 5,194,643 B。
  上轮（r711 · 11:00 时窗）: B +3 → 1697；作者网 +12 → 5094；IMAP 122；PAPERS 5,230,318 B；AUTHORS 5,219,120 B。
  下一步:        （下一时窗 17:00 · 2027-01-01 第十九轮 r717）：① A 今日 5/5 已满 ⇒ 0 新收；② B +3（PAPERS 余 9,043 B，先归档旧条目再追加；AUTHORS 余 32,274 B，先滚动/归档再增补）；③ 作者网随 B 补档；④ 发信 ≤3（今日 0/36；先核 xianlun + DO_NOT_EMAIL）；⑤ IMAP 只读复核；⑥ 每日译介 0/2 待办（0807.3917v1 BLOCKED）；⑦ 每日视频 0/1 待办；⑧ 仅提交本线文件。
  本轮新增:     r716 复核（0 新增；V7 §07/§09 报告复核有效，V7 md5 未变）
  阻塞:         ① SMTP 只发不收 ⇒ 每轮 IMAP 只读；② WATCH_RESEARCH_TASK.md 超 40KB 红线且只读 ⇒ 需运维瘦身授权；③ 退信累计 27（不重发不猜）；④ 回信率 27/413 ≈6.54%（实质；含婉拒+自动 31/413 ≈7.51%）；⑤ 发件显示名仍 recruit 默认（H2）；⑥ 0807.3917v1 仍 BLOCKED 缺 pstricks.tex；⑦ 共享工作区曾被并发 pull --rebase abort 回退至旧态（隔离 worktree 为准）；⑧ PAPERS.md 5,233,837 B < 5 MiB（余 9,043 B）；AUTHORS.md 5,210,606 B < 5 MiB（余 32,274 B）；⑨ OpenAlex 搜索接口经代理 429 daily_budget（--noproxy 直连 200）；S2 部分 429；⑩ 磁盘 /tmp 曾 100% 满 ⇒ 已清理旧 worktree r699–r704（释放 ~6GB）。
  ERROR_COUNT:  216（r715：磁盘满一次，清理旧 worktree 后恢复；无数据损失）
```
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
- **B 轨（经典论文 · 2026-11-11 新增）**：`research/classic/PAPERS.md`（滚动清单，**1703 篇**，8 字段 + OpenAlex/Crossref/S2 被引 + DOI/arXiv 口径 + 首次收录日；**累计，必读清单 37/37 全覆盖**；历史「本轮快照」已归档 `research/classic/PAPERS_SNAPSHOTS_ARCHIVE.md`）· `research/classic/AUTHORS.md`（**5121 人**关系网，X 已核验 **252** + 发信/回信记录；`AUTHORS_SNAPSHOTS_ARCHIVE.md` 689,453 B）；**B 轨不占 5 篇额度、不进 `SEEN.md`**。作者信草稿 `research/mail/drafts/<arXiv_ID>.md`；正文一律落 `research/mail/bodies/`。**回信摘录 `research/mail/replies/<arXiv_ID>.md`（2026-11-26 起真实落盘；现含 32 份）**。发信 **413**（今日 0/36；#415 Jiaqi Wang 2026-12-25 01:15）；回信 **0 新（IMAP INBOX 126；较 r711 +4；msg123–126 GitHub/cla-bot PR #2607 与 OAuth 通知，非回信）** ⇒ 实质 **27 封/26 人 ≈6.54%** + 婉拒 4 + 自动 1 = **31 封/30 人 ≈7.51%**（31/413），退信 27、无应答(>14d) 31、未到期 323（27+4+1+27+31+323=413 ✔）。

---

## 2. 流水（倒序，保留最近 ~20 条）

- **2027-01-01（本地 15:15 · 15:00 时窗重试 · r715 复核轮，已提交 r715 后在途）**：loop 判定上一轮日志含致命错样式并触发同窗重试；经核 r715 工作已完整提交（`467e3a9`），本轮无新收、无状态变更。仅复核 V7 §07/§09 报告 `research/reports/report_v7_s07_s09_research_zh.html`：107,280 B、sha256 `8127b22e5f8f212c29b939b1b3d4c93bcfb71d7267810085bd485d43a5184037`、自包含（0 script / 0 img / 1 内联 `<style>`）、7 表 / 247 链接 / 69 唯一 arXiv abs，C7-1..8 / C9-1..9 / R1–R16 齐全；输入 V7 md5 `3e5582792604945c88424572d0b00293`（66,280 B）未变，保持有效、无需修订。状态不变：A 今日 5/5（r699 已满）· B 1703 · 作者网 5121（X 252）· 发信 413 · IMAP 126 · 每日译介 0/2 待办 · 每日视频 0/1 待办；未跑外网、未发信。

- **2027-01-01（本地 15:xx · 15:00 时窗 · r715 · 今日第十七轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 5/5 已满（r699）⇒ 0 新收；SEEN 5911 / papers 587 不变。② B **+3 → 1703**（#1701 Are Transformers Effective for Time Series Forecasting? / #1702 Memory Aware Synapses / #1703 Chronos；条目级查重 0；OpenAlex 3/3 `200`〔6,890 / 2,595 / 2,419；W4382203079 / W2768412495 / W4392781393〕；Crossref DOI 2/3 `200`〔3,517 / 1,208〕+ Chronos arXiv DOI `404`；Crossref arXiv DOI 3/3 `404`；S2 `429` / `200` 2,338（influential 249）/ `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔42,686 / 44,396 / 45,224 B〕；PDF 3/3 取得〔15 / 24 / 43 页；9,585 / 12,089 / 23,426 词；1,584,902 / 1,346,118 / 2,919,325 B；均 <5MiB 仅 /tmp〕）。③ 作者网 **+19 → 5121**（X 252）：新 #5103 Ailing Zeng / #5104 Muxi Chen / #5105 Francesca Babiloni / #5106–#5121（Chronos 16 位：Abdul Fatir Ansari / Lorenzo Stella / Caner Turkmen / Xiyuan Zhang / Pedro Mercado / Huibin Shen / Oleksandr Shchur / Syama Sundar Rangapuram / Sebastian Pineda Arango / Shubham Kapoor / Jasper Zschiegner / Danielle C. Maddix / Kari Torkkola / Andrew Gordon Wilson / Michael Bohlke-Schneider / Yuyang Wang）；既有 #3544/#438/#519/#3071/#3909/#3914/#5089/#2792 增补 #1701–#1703 代表作；均只建档、X 未找到（不猜）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v4` 全 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读 **126**（与 r712 一致、无增；msg122 PyPI 2FA / msg123–126 GitHub/cla-bot/OAuth 通知，非回信）⇒ 0 新实质回信/婉拒/退信；实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办；0807.3917v1 仍 BLOCKED）；每日视频今日 0/1 待办。⑦ 体积滚动：归档 #1695–#1697 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,165,707 → **2,184,842 B**）；`PAPERS.md` **5,233,837 B** < 5 MiB（余 9,043 B）；`AUTHORS.md` **5,210,606 B** < 5 MiB（余 32,274 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img；V7 md5 `3e558279…` 未变）。⑨ 发送记录 / replies README / research 2027-01-01.md / daily HTML+index / INDEX 更新；已提交并推送。

- **2027-01-01（本地 14:xx · 14:00 时窗 · r714 · 今日第十六轮）**：复核轮（无新增数据；共享工作区 `~/personal-watch/run`，仅提交本线文件）。① V7 §07/§09 报告 `research/reports/report_v7_s07_s09_research_zh.html`：107,280 B，sha256 `8127b22e5f8f212c29b939b1b3d4c93bcfb71d7267810085bd485d43a5184037`，自包含（0 script / 0 img / 1 内联 style），7 张表齐全（①摘要 · ②§07 C7-1..8 · ②b 引注核验 · ③§09 C9-1..9 · ④R1..R16 · ⑤最小评测方案 · ⑥参考文献 247 链接 · ⑦自查清单 3 处 TODO(BLOCKED)）；头部/尾部均写明报告路径；V7 输入 md5 `3e5582792604945c88424572d0b00293`（66,280 B）未变，保持有效、无需修订。② A 今日 5/5 已满（r699）⇒ 0 新收（SEEN 5911 / papers 587 不变）。③ B/作者网/发信/IMAP/译介/视频本轮未变更（B 1700 · 作者网 5102 · 发信 413 · IMAP 126 · 译介 0/2 待办 · 视频 0/1 待办）。④ 更新 MEMORY 快照、research 2027-01-01.md、daily-memories-research 并提交推送。

- **2027-01-01（本地 12:xx · 12:00 时窗 · r712 · 今日第十四轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 5/5 已满（r699）⇒ 0 新收；SEEN 5911 / papers 587 不变。② B **+3 → 1700**（#1698 Don't Stop Pretraining / #1699 PackNet / #1700 TimesNet；条目级查重 0；OpenAlex 3/3 `200`〔4,146 / 2,266 / 4,670〕；Crossref DOI 2/3 `200`〔1,192 / 1,069〕+ TimesNet arXiv DOI `404`；Crossref arXiv DOI 2/2 `404`；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔43,245 / 40,736 / 43,844 B〕；PDF 3/3 取得〔19 / 9 / 23 页；11,214 / 7,116 / 16,607 词；1,758,388 / 357,553 / 3,290,626 B，均 <5 MiB 仅 /tmp〕；TimesNet v4 勘误仅改极小数值）。③ 作者网 **+8 → 5102**（X 252）：`#1698` 新 #5095 Ana Marasović / #5096 Swabha Swayamdipta / #5097 Doug Downey（既有 #3866/#3973/#145/#202 增补代表作）；`#1699` 新 #5098 Arun Mallya / #5099 Svetlana Lazebnik；`#1700` 新 #5100 Tengge Hu / #5101 Yong Liu / #5102 Hang Zhou（既有 #4275/#4277/#4278 增补代表作）；均只建档、X 未找到（不猜）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs`、`v1`–`v3` 均 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读 **126**（较 r711 +4；msg123–126 GitHub/cla-bot PR #2607 与 OAuth 通知，非回信）⇒ 0 新实质回信/婉拒/退信；实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办；0807.3917v1 仍 BLOCKED）；每日视频今日 0/1 待办。⑦ 体积滚动：归档 #1692–#1694 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,146,546 → 2,165,707 B）；`PAPERS.md` **5,231,673 B** < 5 MiB（余 11,207 B）；归档 35 条早期作者条目（#1771–#1805）→ `AUTHORS_SNAPSHOTS_ARCHIVE.md`（657,163 → 689,453 B）；`AUTHORS.md` **5,194,643 B** < 5 MiB（余 48,237 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img；V7 md5 `3e558279…` 未变）。⑨ 发送记录 / replies README / research 2027-01-01.md / daily HTML+index / INDEX 更新；已提交并推送。

- **2027-01-01（本地 11:13 · 11:00 时窗重试 · r711 复核轮，无新增）**：loop 判定上一轮日志含致命错样式并触发同窗重试；经核 r711 工作已完整提交（`a95c445`），本轮无新收、无状态变更。仅复核 V7 §07/§09 报告 `research/reports/report_v7_s07_s09_research_zh.html`：107,280 B、sha256 `8127b22e5f8f212c29b939b1b3d4c93bcfb71d7267810085bd485d43a5184037`、自包含（0 script / 0 img / 0 link / 无 @import、1 个内联 `<style>`），7 张表结构齐全（①摘要 10 行 / ②§07 8 条 C7-1..8 / ②b 引注核验 / ③§09 9 条 C9-1..9 / ④R1–R16 含优先级 / ⑤最小评测方案 / ⑥参考文献 / ⑦自查清单 3 处 TODO(BLOCKED)）；输入 V7 md5 `3e5582792604945c88424572d0b00293` 未变。状态不变：A 今日 5/5（r699 已满）· B 1697 · 作者网 5094（X 252）· 发信 413 · IMAP 122 · 每日译介 0/2 待办 · 每日视频 0/1 待办；未再跑外网/未发信。

- **2027-01-01（本地 11:xx · 11:00 时窗 · r711 · 今日第十三轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 5/5 已满（r699）⇒ 0 新收；SEEN 5911 / papers 587 不变。② B **+3 → 1697**（#1695 Continual Learning of Large Language Models: A Comprehensive Survey / #1696 A Comprehensive Survey of Continual Learning: Theory, Method and Application / #1697 FUNSD: A Dataset for Form Understanding in Noisy Scanned Documents；条目级查重 0；OpenAlex 3/3 `200`〔535 / 2,838 / 813〕；Crossref DOI 3/3 `200`〔97 / 1,222 / 322〕+ arXiv DOI 3/3 `404`；S2 #1695 `200` 443、#1696/#1697 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔44,669 / 44,116 / 42,081 B〕；PDF 3/3 取得〔44 / 33 / 6 页；30,177 / 33,349 / 3,607 词；均 <5 MiB 仅 /tmp〕）。③ 作者网 **+12 → 5094**（X 252）：`#1695` 新 #5083–#5089（7；既有 Zifeng Wang #3819 / Sayna Ebrahimi #4206 增补代表作；#5089 Hao Wang〔Rutgers〕与 #188/#3024 同名不同人、不合并）；`#1696` 新 #5090–#5091（2；既有 Hang Su #3545 / Jun Zhu #3118 增补代表作）；`#1697` 新 #5092–#5094（3）；均只建档、X 未找到（不猜）；归档 35 条早期作者条目（#1736–#1770）→ `AUTHORS_SNAPSHOTS_ARCHIVE.md`（621,071 → 657,163 B）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 与 `v1`–`v3` 均 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读 INBOX **122**（与 r699–r710 一致、无增）⇒ 0 新实质回信/婉拒/退信；实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办；0807.3917v1 仍 BLOCKED）；每日视频今日 0/1 待办。⑦ 体积滚动：归档 #1689–#1691 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,129,216 → 2,146,546 B）；`PAPERS.md` **5,230,318 B** < 5 MiB（余 12,562 B）；`AUTHORS.md` **5,219,120 B** < 5 MiB（余 23,760 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img；V7 md5 `3e558279…` 未变）。⑨ 发送记录 / replies README / research 2027-01-01.md / daily HTML+index / INDEX 更新；已提交并推送。

- **2027-01-01（本地 10:xx · 10:00 时窗 · r710 · 今日第十二轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 5/5 已满（r699）⇒ 0 新收；SEEN 5911 / papers 587 不变。② B **+3 → 1694**（#1692 InternVL 2.5 / #1693 DeltaNet 并行化 / #1694 Orca 2；条目级查重 0；OpenAlex 3/3 `200`〔2,334 / 721 / 349〕；Crossref arXiv DOI 3/3 `404`；S2 #1693 `200` 622、#1692/#1694 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔48,549 / 43,103 / 43,843 B〕；PDF 3/3 取得〔46 / 25 / 53 页；29,142 / 14,123 / 25,173 词；均 <5 MiB 仅 /tmp〕）。③ 作者网 **+39 → 5082**（X 252）：`#1692` 新 #5044–#5067（24）；`#1693` 新 #5082 Yu Zhang（Soochow Univ；与 #2001 同名不同人、不合并；既有 #3930/#5021/#1820/#1935 增补代表作）；`#1694` 新 #5068–#5081（14；既有 Kriti Aggarwal 增补代表作）；既有 #183/#181/#182/#3351 增补 #1692 代表作；均只建档、X 未找到（不猜）；归档 35 条早期作者条目（#1701–#1735）→ `AUTHORS_SNAPSHOTS_ARCHIVE.md`（585,610 → 621,071 B）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs` 均 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读 INBOX **122**（与 r699–r709 一致、无增）⇒ 0 新实质回信/婉拒/退信；实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办；0807.3917v1 仍 BLOCKED）；每日视频今日 0/1 待办。⑦ 体积滚动：归档 #1686–#1688 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,109,603 → 2,129,216 B）；`PAPERS.md` **5,227,683 B** < 5 MiB（余 15,197 B）；`AUTHORS.md` **5,239,488 B** < 5 MiB（余 3,392 B）。⑧ V7 §07/§09 报告复核 107,280 B（sha256 `8127b22e…`、自包含 0 script / 0 img；V7 md5 `3e558279…` 未变）。⑨ 发送记录 / replies README / research 2027-01-01.md / daily HTML+index / INDEX 更新；已提交并推送。

- **2027-01-01（本地 09:xx · 09:00 时窗 · r709 · 今日第十一轮）**：共享工作区 `~/personal-watch/run`（仅提交本线文件）。① A 今日 5/5 已满（r699）⇒ 0 新收；SEEN 5911 / papers 587 不变。② B **+3 → 1691**（#1689 Prometheus: Inducing Fine-grained Evaluation Capability in Language Models / #1690 JudgeLM: Fine-tuned Large Language Models are Scalable Judges / #1691 ORB-SLAM: a Versatile and Accurate Monocular SLAM System；条目级查重 0；OpenAlex 3/3 `200`〔944 / 560 / 9,211；W4387635896 / W4387994739 / W1612997784〕；Crossref ORB-SLAM DOI `200`〔6,900〕+ Prometheus/JudgeLM arXiv DOI `404`；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔44,780 / 42,143 / 43,780 B〕；PDF 3/3 取得〔37 / 40 / 18 页；16,146 / 18,510 / 14,427 词；35,824,528 B〔>5 MiB 仅 /tmp〕/ 2,919,221 B / 4,202,706 B〕）。③ 作者网 **+11 → 5043**（X 252）：`#1689` 新 #5033–#5040（8：Seungone Kim / Jamin Shin / Yejin Cho / Joel Jang / Shayne Longpre / Hwaran Lee / Seongjin Shin / Sungdong Kim；既有 Sangdoo Yun / James Thorne #63 / Minjoon Seo 增补 #1689 代表作）；`#1690` 0 新（既有 Lianghui Zhu / Xinggang Wang / Xinlong Wang 增补 #1690 代表作）；`#1691` 新 #5041–#5043（3：Raul Mur-Artal / J. M. M. Montiel / Juan D. Tardós）；均只建档、X 未找到（不猜）；归档 r708 计数快照 + 早期作者条目全文 12 条（#1689–#1700）→ `AUTHORS_SNAPSHOTS_ARCHIVE.md`（573,714 → 585,610 B）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs`、`v1`–`v3` 均 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读 INBOX **122**（与 r699–r708 一致、无增；msg115 Ultralytics 营销 / msg116–122 PyPI 通知，非回信）⇒ 0 新实质回信/婉拒/退信；实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办；0807.3917v1 仍 BLOCKED）；每日视频今日 0/1 待办。⑦ 体积滚动：归档 #1683–#1685 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,087,426 → 2,109,603 B）；`PAPERS.md` **5,226,884 B** < 5 MiB（余 15,996 B）；`AUTHORS.md` **5,241,570 B** < 5 MiB（余 1,310 B）；`AUTHORS_SNAPSHOTS_ARCHIVE.md` **585,610 B**。⑧ 发送记录 / replies README / research 2027-01-01.md / daily HTML+index / INDEX 更新；已提交并推送。V7 §07/§09 报告（107,280 B）保持有效、V7 md5 未变。

- **r706–r707**：原文已按 §5 体积滚动归档 → `daily-memories-research/2027-01-01.md`（B +3 → 1682/1685 · 作者网 5020/5028 · 发信 413 · IMAP 122；结论不变，勿以指针替代原文）
- **2027-01-01（本地 08:xx · 08:00 时窗 · r708 · 今日第十轮）**：08:12 首跑超时 25min 退出（已落 PAPERS #1686–#1688 与归档），08:43 重试补完（共享工作区 `~/personal-watch/run`；仅提交本线文件）。① A 今日 5/5 已满（r699）⇒ 0 新收；SEEN 5911 / papers 587 不变。② B **+3 → 1688**（#1686 FEVER / #1687 PIQA / #1688 OpenBookQA；条目级查重 0；OpenAlex 3/3 `200`〔3,549 / 3,840 / 3,437；W2789566302 / W2989588035 / W2890894339〕；Crossref 3/3 DOI `200`〔751 / 470 / 392〕+ arXiv DOI `404`；S2 3/3 `429`；arXiv API 3/3 `200` + atom；abs 3/3 `200`〔42,518 / 42,489 / 42,436 B〕；PDF 3/3 取得〔20 / 9 / 14 页；10,157 / 6,385 / 9,548 词；均 <5MiB 仅 /tmp：1,208,342 / 1,065,406 / 481,873 B〕）。③ 作者网 **+4 → 5032**（X 252）：`#1686` 新 #5029 Andreas Vlachos / #5030 Christos Christodoulopoulos / #5031 Arpit Mittal（既有 #63 James Thorne 增补）；`#1687` 0 新（既有 #1441/#510/#2937/#1907/#2939 增补）；`#1688` 新 #5032 Todor Mihaylov（既有 #511/#3328/#3334 增补）；均只建档、X 未找到（不猜）；归档 r707 计数快照 + 早期作者条目全文 3 条 → `AUTHORS_SNAPSHOTS_ARCHIVE.md`（569,981 → 573,714 B）。④ 发信 **+0 → 413**（今日 0/36；三篇 xianlun `/abs`、`v1`–`v5` 均 404 ⇒ 不发信；DO_NOT_EMAIL 0 命中）。⑤ IMAP 只读 INBOX **122**（与 r699–r707 一致、无增；msg119–122 PyPI 通知，非回信）⇒ 0 新实质回信/婉拒/退信；实质 27/413 ≈6.54% + 婉拒 4 + 自动 1 = 31/413 ≈7.51%。⑥ 每日译介 0 新（今日 0/2 待办；0807.3917v1 仍 BLOCKED）；每日视频今日 0/1 待办。⑦ 体积滚动：归档 #1680–#1682 全文 → `PAPERS_SNAPSHOTS_ARCHIVE.md`（2,066,893 → 2,087,426 B）；`PAPERS.md` **5,230,516 B** < 5 MiB（余 12,364 B）；`AUTHORS.md` **5,242,646 B** < 5 MiB（余 234 B）；`AUTHORS_SNAPSHOTS_ARCHIVE.md` **573,714 B**。⑧ 复核 V7 §07/§09 报告 107,280 B（sha256 `8127b22e…`，自包含 0 script / 0 img；V7 md5 `3e558279…` 一致）。⑨ 更新 PAPERS/AUTHORS/ARCHIVE/发送记录/replies README/INDEX/research 2027-01-01.md/daily HTML+index/MEMORY/本文件。



- **r699–r705**：原文已按 §5 体积滚动归档 → `daily-memories-research/2027-01-01.md`「r711 流水原文归档」；原文不改，结论不变（B +3 → 1664…1679 · 作者网 4941…5008 · 发信 413 · IMAP 122）。

- **r690–r691**：原文已按 §5 体积滚动归档 → `daily-memories-research/2026-12-31.md`（B +3 → 1634/1637 · 作者网 4726/4728 · 发信 413 · IMAP 117；结论不变，勿以指针替代原文）
- **r673–r678**：原文已按 §5 体积滚动归档 → `daily-memories-research/2026-12-30.md` / `2026-12-31.md`（结论不变，勿以指针替代原文）
















- **r603–r611**：原文均已按 §5 体积滚动归档 → `daily-memories-research/2026-12-27.md` / `2026-12-28.md`（A 567 · B 1409→1427 · 作者网 3187→3441 · 发信 413 · IMAP 117–119；结论不变，勿以指针替代原文）


## 3. 记忆维护（硬性）

- **上限 ≤ 32KB**；超限把**较早的流水条目**（保留最近 ~20 条）**追加**到 `daily-memories-research/<条目日期>.md`（原文不改），再从本文件删除。
- **顶部必须保留**：① `WAITING:` 行 ② 「进度快照」 ③ 「运维问答」 ④ 最近 ~20 条流水。
- **归档不改变任何结论**。

- **2027-01-01（本地 16:00 · 16:00 时窗 · r716 · 今日第十八轮）**：复核轮（共享工作区 `~/personal-watch/run`，仅提交本线文件；无外网请求、未发信）。① V7 §07/§09 报告 `research/reports/report_v7_s07_s09_research_zh.html`：107,280 B，sha256 `8127b22e5f8f212c29b939b1b3d4c93bcfb71d7267810085bd485d43a5184037`，自包含（0 script / 0 img / 1 内联 style），7 表齐全（①摘要 10 行 · ②§07 C7-1..8 · ②b 引注核验 · ③§09 C9-1..9 · ④R1..R16 含优先级 · ⑤最小评测方案 · ⑥参考文献 247 链接 · ⑦自查清单 3 处 TODO(BLOCKED)）；头部/尾部署名报告路径；输入 V7 md5 `3e5582792604945c88424572d0b00293`（66,280 B）未变 ⇒ 保持有效、无需修订。② A 今日 5/5 已满（r699）⇒ 0 新收（SEEN 5911 / papers 587 不变）。③ B/作者网/发信/IMAP/译介/视频本轮未变更（B 1703 · 作者网 5121（X 252）· 发信 413 · IMAP 126 · 译介 0/2 待办 · 视频 0/1 待办）。④ 更新 MEMORY 快照、research 2027-01-01.md、daily-memories-research 并提交推送。
