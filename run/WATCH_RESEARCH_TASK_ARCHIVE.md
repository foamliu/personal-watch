# WATCH_RESEARCH_TASK_ARCHIVE.md — research 线任务书 · 归档（压红线）

> 由 **research agent** 在任务书 **>40KB（红线）** 时，按运维规程 §「agent 归档 MEMORY + 任务书 → 体积纪律『最小滚动』」执行：
> **只搬**「最新活跃块之下」的**已闭合块**（**原文**照搬，不改写）；任务书中留 **1 行指针**；**不改小节编号/标题、不新增/不改写指令**。
> 权威口径始终以 `WATCH_RESEARCH_TASK.md` 现行文本为准。

---

## 归档批次 1 · 2026-10-13（第九十轮 · 任务书体积自滚：44928 B → ≤40960 B）

> 从 `WATCH_RESEARCH_TASK.md` **原样搬出**的已闭合运维块：
> ① 「第 2 批 · 2026-10-03 · TOP-K 精选排序（窗口 ≤30d）」= **已执行完毕**（成果强化并入「第 3 批 A 节」）；
> ② 「第 1 批 · 2026-10-03 · 已实测取源清单 + 3 个陷阱」= **✅ 已执行，留档**。

---

### 🆕 运维指令 · 2026-10-03（第 2 批：**TOP-K 精选排序（质量 + 与 BaiZe/ZhuLong 相关性，窗口 ≤30d）**）（⬆️ 见 A 节强化）

> **背景（用户 2026-10-03）**：对**近期论文**按**质量**与**与 BaiZe / ZhuLong 的相关性**排序，给出 **TOP-K**；**时间窗放宽到 ≤30d**。

**R-T1 · 窗口放宽（仅本任务）**：把检索窗从 `≤72h` **放宽到 `≤30d`**（**日报口径不变**，仍 ≤72h/周末放宽）。
→ **不要只扫增量**：以 `SEEN.md` 为底，对 **≤30d 全量重扫**（去重主键仍 = arXiv ID）。

**R-T2 · 双维度打分（每条给分 + 理由，0–5）**
- **相关性 `rel`（0–5）**：与两条在研论文线的相关度 ——
  - **BaiZe**：**从零训练**的 ~2B 模型 / **Mamba-2×attention 混合架构** / **规模律** / 预训练数据配比 / **后训练（SFT/RL）** / **多模态对齐** / 高效推理；
  - **ZhuLong**：**execution-grounded EDA coding agent** / **MCP 工具**（search_apis·get_api_details·run_code）/ **generate–execute–refine** 闭环 / **code agent** / **agent harness** / **评测基准**（SWE-bench 类）。
- **质量 `q`（0–5）**，用**可操作代理**（不许凭感觉）：
  ① **有官方/作者代码**（+）② 提出**方法或基准**而非小增量（+）③ **社区热度**：**HN Algolia** 搜索命中/热度（**本机可达**，+）④ **机构/作者**（+）⑤ arXiv `comment` / `journal_ref`（+）。
- ⚠️ **HF Daily Papers 本机不可达（已实测）** → **🚫 不要伪造 `hf_daily` 标记**；用 **HN 热度**替代，并**注明"替代关系"**。

**R-T3 · 产出**
- **`research/TOP_K.md`**（人读）+ **`research/TOP_K.jsonl`**（机读）：**TOP-20**（可调），字段：
  `rank · arxiv_id · title · submitted · primary_category · rel · q · total(=w1·rel + w2·q) · relevance_reason · quality_evidence · abs_url · code_url(可空)`。
- **必须附**：**排序方法 + 权重 w1/w2 + 局限**（如"代理指标 ≠ 真实影响力"）。
- 可选：给 **TOP-5** 各写 **3–5 句中文**"**为什么与我们在研工作相关**"。

**📧 未来职能（已登记，暂不实施）**：**给论文作者发邮件做学术交流/技术沟通**。
- **启用前提（须用户明确批准）**：定 **发件邮箱/身份/署名** · 邮件**模板** · **频率上限** · **每封是否需用户先审**。
- 🚫 **未获批准，绝不得自动发送任何邮件**。（本批**只登记**，不动手。）

**铁律**：不许编造 · `200 ≠ 有料` · **arXiv 限速 ≥3s** · 字段缺一不可 · 只 add 本线文件。
**完成后**：更新 `MEMORY_RESEARCH.md`（快照 + 运维问答）+ 当日流水；commit → push。

### 🆕 运维指令 · 2026-10-03（第 1 批：**已实测取源清单 + 3 个陷阱**）（✅ 已执行，留档）

> **背景**：supervisor 已把候选源**逐个实测**（结论可直接用，但你**仍须在运行机上复验可达性**——运行机在国内网络，与 supervisor 机器不同）。

| 端点 | 实测结果（2026-10-03） | 判定 |
|:--|:--|:--|
| `rss.arxiv.org/rss/cs.{LG,AI,CL}` | **200 `application/rss+xml` 但 `<item>` = 0（892 B）**；feed 内含 `<skipDays><day>Saturday</day><day>Sunday</day></skipDays>` | ⚠️ **活的，但周末为空**；**一天一次、不可检索** → **不作主力** |
| **`https://export.arxiv.org/api/query`** | **200 `application/atom+xml`，真条目 + `published`** | ✅ **主力源**（⚠️ 必须 **https**；http 版本 → **301**，须跟随重定向） |
| **`https://huggingface.co/api/daily_papers`** | **200 JSON**，含 `publishedAt`（实测 **滞后 3~8 天**） | ✅ 可用，**但只作"社区精选"加权信号，不作新鲜源** |
| `huggingface.co/papers`（网页） | 302 | 用 **API** 更稳 |

**R1′ · 取源（修订）**
1. **主力 = arXiv API**，例：
   ```
   https://export.arxiv.org/api/query?search_query=cat:cs.CL+OR+cat:cs.CV+OR+cat:cs.SE+OR+cat:cs.AI+OR+cat:cs.LG&sortBy=submittedDate&sortOrder=descending&max_results=50
   ```
   关键词变体：`abs:"small language model"` · `ti:"agent harness"` · `all:"vision-language"`。
   **仍须校验**：`Content-Type` 是 **XML**（不是 HTML）+ 每条有 **`published`**。
2. **副源 = HF Daily Papers API**：取"当日精选"，用于给已收论文**打社区精选标记**（`🏷 hf_daily`），**不得**用它当新鲜度依据。
3. **RSS 仅在工作日**可作补充（周末必空）；**遇到空 feed 不得写"无新增"**，要标注"周末/未公告"。
4. **领域类别（注意：不是 AI+EDA）**：**cs.CL**（LLM/SLM）· **cs.CV/cs.MM**（多模态）· **cs.SE/cs.AI/cs.MA**（agent harness）· **cs.LG**。查询清单**固化进脚本**。

**R2′ · 时效口径修订（重要）**
- arXiv **工作日 20:00 ET 公告、周末不发**（周五投的周一才公告）→ **`≤72h` 会误杀**。
- 改为：**日报口径 ≤72h；若落在周末/周一早，则放宽到"最近一次公告批次"，并如实标注实际日期区间**（例如 `窗口：10-01 ~ 10-03（含周末，取最近公告批次）`）。
- 🚫 仍**不许**为了凑数把陈年论文当新论文（`published` 与 `updated` 都要看，以**首次提交**为准）。

**铁律（不变）**：不许编造 · 字段缺一不可 · **`200 ≠ 有料`（验 `Content-Type` + 日期）** · **arXiv 礼貌限速 ≥3s** · 不整篇转载 · 只 add 本线文件。
**完成后**：更新 `MEMORY_RESEARCH.md`（`PHASE=arxiv_bootstrap`）+ 当日流水；commit → push。

## 归档 · 2026-11-07 瘦身（WATCH_RESEARCH_TASK.md 44.2KB -> 40KB 红线内）

### 🆕 运维指令 · 2026-10-15（🩹 **本轮被 `pkill` 自匹配误杀 → 重启补跑；附防坑口径**）· 运维 · 最高优先

> **事实（loop 日志实证）**：本轮 cline **`exit 143`（SIGTERM）**、日志紧跟 `[abort] aborted`，中断点正是你执行
> `pkill -f 'arxiv.org/pdf'` —— **该模式匹配到了你自己那条 `bash -c "... pkill -f 'arxiv.org/pdf' ..."`**（命令行里含同串）⇒ **把自己的 shell/cline 一起杀了**。后果：本轮作废、重试额度用尽、直接睡到 06:00（≈10h 空转）；已下载的 2 个 PDF 被截断（xref 无效）。
>
> **① 必须重做（本轮已由运维重启，请接着做）**：把当日 **5 篇 PDF 重新下载并校验**（`%PDF-` 头 + 字节数 > 阈值 + `pdftotext` 能解析），落 `research/pdf/2026-10-15/`；坏文件删掉重下，🚫 不要把截断文件当成功记录。
> **② 防坑铁律（今后一律遵守）**：**任何 `pkill -f <模式>` 都要用「括号技巧」让模式不匹配自身**：
> - ✅ `pkill -f '[a]rxiv.org/pdf'`（推荐）或 `pkill -f 'arxiv[.]org/pdf'`
> - 🚫 绝不写 `pkill -f 'arxiv.org/pdf'` —— 命令行里含同串 ⇒ **自杀**（同一坑 2026-10-11 在 9222/Chrome 上踩过一次，任务书已记）。
> - 更稳：先 `pgrep -af '<模式>' | grep -v $$ ` 看清目标 PID，再 `kill <PID...>`。
> **③ 收尾**：跑完把「本轮中断+补跑结果」写进 `MEMORY_RESEARCH.md` 与 `daily-memories-research/2026-10-15.md`（如实登记）。

### 🆕 运维指令 · 2026-10-12（📨 每日论文日报：选 3–5 篇 → 下载 PDF → 邮件发 `paul.liu@cxmt.com`）· 用户直令 · ⭐ 最高优先（新职能）

> 用户原话（2026-10-12）：「research：每天选 3–5 篇论文，下载 PDF，发邮件给 `paul.liu@cxmt.com`。」
> 定性：新增一条「每日内部论文日报」职能，与既有「给论文作者发请教信」（`RESEARCH_MAIL_SPEC.md`）并存但独立。

① 频次：每天 1 封（建议 18:00 时窗、当日 5 篇已齐后执行）。

② 选文（3–5 篇）：从当日 `research/daily/<date>.html`（5 篇）或 `TOP_K`/`papers.jsonl` 中选 3–5 篇，优先与 BaiZe/ZhuLong 强相关（复用 §5 口径）；每篇写明 arXiv ID + 原题 + 一行「为何值得读」。

③ 下载 PDF：`https://arxiv.org/pdf/<id>`（本机若需带 proxy）→ 存 `research/pdf/<YYYY-MM-DD>/<arXiv_ID>.pdf`（⚠️ `.gitignore` 已排除 `pdf/`+`*.pdf` ⇒ 不入 git）；照 `research/pdf/README.md` 校验 `%PDF` 头 + 字节 > 0（失败即删、如实记）。

④ 发信：复用 `~/hr_mail.py` + `~/.hr_smtp`（`foamliu@yeah.net`；🚫 不自造；本机无 ⇒ 停手报运维）。
- 收件人 = `paul.liu@cxmt.com`（固定，🚫 不加第三方）。
- 单封附件合计 ≤ 20MB；超 ⇒ 分包（标 `1/2`…）或只附超额篇的链接 + 摘要。
- ⚠️ 本职能覆盖 `RESEARCH_MAIL_SPEC.md §8「不发大附件（≤5MB）」** —— 本日报**允许**附 PDF，**以上限 20MB 为准**。
- 主题：`[论文日报] MM-DD 精选 N 篇（BaiZe/ZhuLong 相关）`；正文中文：日期 + 清单（标题 / ID / 一行价值 / 是否附 PDF）。

⑤ 先审：本职能 = 内部日报 ⇒ 免审直发；但首封发送后当轮在 `MEMORY_RESEARCH.md` 标「首封已发」+ 给路径 / 篇数 / 字节 供运维抽查。

⑥ 台账（硬）：追加 `research/mail/发送记录.md`：`日期 | 类型=论文日报 | 收件人 | 篇数 | arXiv IDs | 附件字节 | 状态`（与「作者请教信」共用本台账、用 `类型` 列区分）；没写 = 没发。

⑦ 与「作者请教信」关系：两条独立职能 —— ①作者请教信＝英文·≤200 词·每轮 ≤3 封·首 3 封须运维复核（规格不变）；②本日报＝中文·每天 1 封·免审。两者互不占配额。

⑧ 红线：PDF 不入 git · 凭据仓外 · 🚫 不加第三方收件人 · 原题照抄（不改写）· 🚫 不夸大。

⑨ 📦 体积：本块加入后任务书 ~41KB 越 40KB 红线（加入前已 40,914 B）⇒ 本轮先自滚归档（已闭合块 → `daily-memories-research/` 或新建 `WATCH_RESEARCH_TASK_ARCHIVE.md`）至 ≤40KB 再提交。


---

## 📦 归档块 · 2026-11-11（第 3 批「两大目的 + 视频线」原文 · 压红线搬出）

> 原文一字未改。视频线 V3 仍冻结（待工具链确认）；「引用 vs 盗用」判据已升级为「给出处=引用」。

### 🆕 运维指令 · 2026-10-03（第 3 批：明确本线两大目的 + 启动《两分钟论文》视频线）⭐ 最高优先

> 背景（用户 2026-10-03 明确本线目的）：
> 1. 找与 BaiZe / ZhuLong 有关的前沿研究，以资借鉴（刘杨 = 长鑫存储 AI 研究院）→ 服务于在研工作；
> 2. 找有潜力的论文，做《两分钟论文》科普视频，发 B站 / 抖音，涨粉 → 日后收益。
>
> ⚠️ 两个目的的选题口径不同，必须分开（这是本线最容易混的地方，参照 news 线"口径分开"的教训）：
> 目的 1 看"与我们工作的相关性"；目的 2 看"大众看不看得懂 + 有没有传播力"（可以与我们无关）。

A. 目的 1（借鉴）——强化已有 TOP-K
- 在 `TOP_K.md/.jsonl` 每条新增两个字段：
  - `takeaway` —— 可借鉴点（1–3 句，具体到"我们能用它做什么"，例：它的 WSD 调度/SFT 配方/评测设计可迁移到 BaiZe 的哪一步）；
  - `action` —— 建议动作（`试跑` / `读原文` / `仅备忘`）。
- 另出一份 `research/TAKEAWAYS.md`：≤5 条"对我们工作的可借鉴结论"（每条：来自哪篇 + 能改什么 + 预期收益 + 成本）。宁精勿多。
- 🎯 相关面放宽到"存储/芯片 AI 研究院"视角：LLM 训练与推理效率 · 小模型/端侧 · 多模态 · agent/EDA 自动化 · 数据与评测。与半导体/EDA/存储相关的 AI 论文，`rel` 上调。

B. 目的 2（科普视频）——新建 `research/video/` 线

V1 · 选题（每期先交选题表）
- 候选池：`SEEN.md`/`papers.jsonl` 里 ≤30d 的论文；筛选口径：① 大众能懂（有直观画面/反直觉结论）② 有传播力（震撼结果、热门话题）③ 可讲清（不必搬全篇）④ 有真实来源（arXiv ID + 链接）。
- 产出 `research/video/SHORTLIST.md`：候选 10–20 条，字段 `论文 · 一句话看点 · 为什么大众会看 · 预估难度(易/中/难) · 建议平台(B站/抖音/都) · 备注`。
- 🚫 不许为了话题性曲解论文。

V2 · 脚本（本批主要交付）
- 对 TOP-3 选题各写一份两分钟中文口播稿 → `research/video/scripts/<arXiv_ID>.md`：
  - 结构（固定）：`钩子(0–10s) → 问题(10–30s) → 方法(30–80s) → 结果(80–105s) → 意义/展望(105–120s)`；
  - 长度：中文口播 ≈350–450 字（≈2 分钟，正常语速 180–200 字/分）；分镜提示（每段建议画面，**可自绘，也可直接用论文原图 + 标注出处**：`图：<第一作者> et al., arXiv <ID>`）；
  - 必带：论文标题 + 作者/机构 + arXiv 链接（口播里说一句"论文链接放简介"）。
- 合规红线：不夸大（"SOTA/颠覆"须有出处）· 不编造数据 · 明确标注"论文解读" · 遵守平台规则。

V3 · 视频生成（待确认工具链后再动，本批不强制）
- 需先确认运行机是否有：TTS（配音）/ 文生图（画面）/ 剪辑能力。
- ⚠️ 本批只做到 V1+V2；V3 等你（supervisor/用户）确认工具链再派。

铁律：不许编造 · `200 ≠ 有料` · 字段/来源齐全 · 只 add 本线文件 · ⚠️ 单个文件 ≥5MB 一律不入 git → 走百度云盘（见 §4-9「体积红线」，旧口径 >20MB 已作废）。
完成后：更新 `MEMORY_RESEARCH.md`（快照 + 运维问答）+ 当日流水；commit → push。


---

## 📦 归档块 · 2026-11-11（2026-10-07 唤醒节律块原文 · 压红线搬出）

### ⏰ 运维指令 · 2026-10-07（唤醒节律：每 30 分钟 → 每天 2 次 · 06:00 / 18:00）· 常驻 · ⭐ 每轮先读

> 用户原话：「research 和 news 在烧我自己的 token，限制它们的启动频次 —— 从每 30 分钟启动，改成每天启动 2 次：6AM 和 6PM。」
> 新节律（由 loop 强制，不是你选的）：loop 只在时窗 06:00 / 18:00 调你；其余时间纯 bash 分段睡（零 token）。
> ⇒ `WAITING` 不再影响唤醒节律（字段保留，只为人读状态；旧自适应已降级为「仅回退模式」）。
> ⚠️ 因此每轮要「做满」：一次唤醒 ≈ 半天的量 —— 把该干的做完做透（检索/采集 → 去重 → 落盘 → 提交），🚫 别留「等下一轮再说」的碎活（下一轮是 12h 后）。
> ✅ 收尾铁律不变：每轮必须自己 `commit+push`（一次唤醒内可多次提交）；心跳/日报照写（供 supervisor 看进度）。
> ⏱️ 判死判据更替（旧口径作废）：`心跳 >60min 无提交 = 卡死` 对本线不再适用（12h 一提交是正常的）→ 判活改看 `/tmp/watch_research_loop.hb`（loop 每 5 分钟刷新）+ `/tmp/watch_research_loop.log` 的 `⏰ 定时模式：下次唤醒 = …`。
> ✍️ 顺手活（只做一次）：把 `MEMORY_RESEARCH.md` 顶部第 6 行、第 49 行的旧节律口径改成新口径（30min ⇒ 每天 2 次 06:00/18:00）。
> 🚫 不要自己改 loop 脚本；🚫 不要为了「保持心跳」而空唤醒/空跑（那正是要省掉的 token）。
> ℹ️ 本块只改节律，不动 §0.0.x 的架构与两大目的（借鉴 / 视频）。



---

## 📦 归档块 · 2026-11-11（2026-10-03「建线首启：打通 arXiv API」令原文 · 压体积搬出）

> 基础要求（arXiv API 打通 / 采集线 / 字段规范）已分散落在本任务书 §0.1 入账判据、§2 采集 SOP、§3 输出格式中。原文一字未改。

### 🆕 运维指令 · 2026-10-03（建线首启：打通 arXiv API + 建论文采集线）（⬇️ 基础要求仍有效）

> 背景（用户 2026-10-03）：新建 research 线，用于打通 arXiv 下载 API、并持续收集 & 整理 AI 论文
> （重点：LLM / SLM / 多模态 / agent harness）。范式与 news 线一致（见 `WATCH_NEWS_TASK.md`），并继承其全部铁律。

R1 · 打通 arXiv API（先做，必须给实测证据）
- 端点：`http://export.arxiv.org/api/query`（Atom XML）。常用参数：`search_query` / `start` / `max_results` / `sortBy=submittedDate` / `sortOrder=descending`。
- 必须实测：真跑一次查询 → 贴命令 + 原始输出（≥3 条，含 `id`(arXiv ID) / `title` / `published` / `updated` / `primary_category` / `link`）。
- 必须校验：响应 `Content-Type`（应为 `application/atom+xml` 等 XML）+ `published` 日期真实。
  🔴 "接口 200" ≠ "有料"（news 线血的教训）：拿到 HTML/404/空 feed 一律判失败并记录。
- 礼貌限速（arXiv 官方要求）：请求间隔 ≥ 3 秒；单轮查询数受控，勿打爆。
- 产出：`research/ARXIV_API.md`（端点/参数/示例命令/实测输出/坑）。

R2 · 建检索策略（分类 + 关键词）：见 §1。把"每轮要跑的查询清单"固化进脚本/配置（别每轮现拼）。

R3 · 每轮采集 + 去重 + 整理：按 §2 SOP 执行；产出符合 §0.1 的论文条目。

R4 · 产出：`research/<YYYY-MM-DD>.md`（日报）+ `research/SEEN.md`（去重台账，主键 = arXiv ID）+ `research/INDEX.md` + `research/papers.jsonl`（结构化台账）。格式见 §3。

R5（可选，R1–R4 打通后）· PDF 下载：对入选论文下载 `pdf` 链接到 `research/pdf/`，校验是真 PDF（`Content-Type: application/pdf` + 文件头 `%PDF`）。
⚠️ 控制体积：默认只存链接；确需落地才下载，且单轮限量（如 ≤10 篇）。
⚠️ 且：单个文件 ≥5MB 一律不入 git → 下载后先 `ls -l` 量体积，超标就走百度云盘，并立刻 `rm` 本地副本（避免误 add）。见 §4-9。

铁律（继承 news 线，见 §4）：不许编造 · 字段缺一不可 · `200 ≠ 有料`（验 Content-Type + 日期） · 礼貌限速 · 不整篇转载（只做摘要 + 链接）。
完成后：更新 `MEMORY_RESEARCH.md`（快照 `PHASE=arxiv_bootstrap`）+ 当日流水；`git add` 只加本线文件 → commit → push。

---

---

## 📦 归档块 · 2026-11-11（2026-10-09「第 5 批 · 论文两分钟分镜脚本」令原文 · V3 冻结，压体积搬出）

> 现行状态：分镜脚本 esearch/video/SCENES/MM_DD.html 仍按原规范产出（自包含/零外链/五段时间轴）；V3（真正生成视频）仍待工具链确认。原文一字未改。

### 🆕 运维指令 · 2026-10-09（【第 5 批 · P0】每日 18:00（6PM）：从当日 TOP-5 论文挑 TOP-1 → 制作《论文两分钟》分镜脚本 HTML → `research/video/SCENES/MM_DD.html`）· ⭐ 每轮先读

> 用户原话（2026-10-09）：「明天开始让 research 在 6PM 这次唤醒，找 TOP-5 paper 中挑 TOP-1，制作《论文两分钟》分镜脚本 html。目录 SCENES，每天的分镜脚本放在这个目录下以 MM_DD.html 命名。」
> 生效时窗：自 2026-10-10 起，每天 `18:00`（6PM）唤醒执行一次（当天 `06:00` 轮不执行本批）。
> 输入：当日 `research/daily/<YYYY-MM-DD>.html` 的 5 篇（AM 3 + PM 2 —— 18:00 时已齐，先收口 5/5 再挑）。
> 挑 TOP-1 的判据（= 目的 2「科普」口径 · 不是「借鉴」口径）：从当日 5 篇中选 最适合做两分钟视频 的 1 篇 —— ① 大众能懂（有直观画面 / 反直觉结论）② 有传播力（震撼结果 / 热门话题）③ 可讲清（不必搬全篇）④ 有真实来源（arXiv ID + 链接）；并在脚本里写明「为什么选它」。⚠️ 若当天 5 篇全是难懂的借鉴类 ⇒ 选其中可视化潜力最强的，并注明。
> 交付物（主）：`research/video/SCENES/MM_DD.html`（MM_DD = 本地日期，如 `2026-10-10` → `10_10.html`）—— 自包含单文件（内联 CSS · 🚫 零外链 · 离线双击可开；范式对齐 `research/daily/*.html`）。
> 分镜脚本必备（逐镜 shot）：镜号 · 时间轴 · 口播文案 · 画面描述（**可自绘，也可直接用论文原图并标注出处**）· 屏幕文字/字幕 · 音效/BGM · 时长；时间轴沿用固定五段：钩子 0–10s → 问题 10–30s → 方法 30–80s → 结果 80–105s → 意义/展望 105–120s；中文口播 ≈350–450 字 ≈ 2 分钟（语速 180–200 字/分）。
> 必带：论文原题（英文照抄，🚫 不改写）· 作者/机构（前 3 + et al）· arXiv abs 链接 · 明标「论文解读」· 免责（非官方 · 非结论）。
> 顺手（低碳）：维护 `research/video/SCENES/index.html`（按日倒序列出、链到各日，每次只动 1–2 行）。
> 红线：**图片/内容来源统一按「📐 引用 vs 盗用」判据执行**（文首已定义：给出处=引用=合法，无需自绘）。
> 其余不变：🚫 不夸大（「SOTA / 颠覆 / 突破」须指到原文出处）· 🚫 不编造数据 · 🚫 不为话题性曲解论文 · 📦 只入 git 文本/小图（单文件 ≥5MB 走网盘，见 §4-9）· 只 `git add` 本线文件。
> 档期 / 优先级：18:00 时窗内 —— 先完成当日 P0 第 4 批（晚报补齐 2 篇 → 5/5 收口），再做本批；额度紧张时 本批 > 常态增量采集。⚠️ V3（真正生成视频）仍待用户确认工具链，🚫 本批不做。
> 完成后：更新 `MEMORY_RESEARCH.md`（快照 + 流水）+ 当日 `daily-memories-research/<date>.md` 心跳；commit → push。


## 归档块 · 2026-11-14（压 40KB 红线）

> 任务书超 40KB（40,671 B）⇒ 按 §5 体积纪律搬出下列**已暂停**的规程原文（未改写）。

### 🧭 运维规程 · 2026-10-06（【agent 归档 MEMORY + 任务书】）· ⏸ 2026-10-07 起暂停（用户令「旧代存档暂停」）

> ⏸ 不再追溯搬迁「旧代」材料（旧批次/旧轮次/已作废运维块/旧节律块一律保持现状；🚫 不许为归档新建文件、不做长期快照存档）。
> ✅ 唯一保留 = 体积纪律「最小滚动」：仅当任务书 >40KB（或 `MEMORY_RESEARCH.md` >32KB）时，只搬刚超出的最少内容（原文搬入 `run/WATCH_RESEARCH_TASK_ARCHIVE.md`，无则新建 / `daily-memories-research/<日期>.md`）+ 留 1 行指针；🚫 不顺手多搬；🔧 不改小节编号/标题、不新增/不改写指令（本区作者仍是 supervisor）。
> 🛡 护栏：搬前 `git pull --rebase --autostash`；只搬「最新活跃块之下」的已闭合块；冲突保留双方；提交写 `research 归档(压红线): …`。



## 归档块 · 2027-01-02（压 40KB 红线 · 已完成的两块用户令）

> 任务书 69,375 B > 40KB 红线 ⇒ 按 §5 体积纪律，把**已交付完成**的两块用户令原文搬出（一字未改）。
> ① V7 §07/§09 报告令（2026-12-27）· 交付 `research/reports/report_v7_s07_s09_research_zh.html`（107,594 B）；
> ② V4 改进报告令（2026-12-27）· 交付 `research/reports/report_v4_improve_research_zh.html`（59,219 B）。

### 📦 原文 · 用户令 2026-12-27 · V7 §07/§09 报告令（已完成）

> 🔴 **用户令 · 2026-12-27（21:5x）— 阅读 `doc/idea/EDA_Agent_Specializing_Harness_V7.html`，针对「§07 领域多模态感知」与「§09 持续学习」结合近期论文，给出意见和建议**
>
> **用户原话**：「安排 research 阅读 EDA_Agent_Specializing_Harness_V7.html，针对 第7节领域多模态感知 和 第9节持续学习 结合近期论文，给出意见和建议。」
>
> **输入文档**：`doc/idea/EDA_Agent_Specializing_Harness_V7.html`（61,761 B · mtime 2026-12-27 21:30）。**开工前先通读全文**（V7 共 10 节：01 基模竞争分化 / 02 RSI / 03 烛龙 / 04 三层评测 / 05 L1 / 06 L2 / 07 领域多模态感知 / 08 价值评价 / 09 持续学习 / 10 领域特化 Harness）。本次**只聚焦两节**（其余节只作上下文）：
>
> - **§07 领域多模态感知**（HTML 锚点 `#vision`，小节眉标 `07 / DOMAIN PERCEPTION`）："结构化优先 / 视觉补位" 原则；四类工程对象（波形·时序 / 原理图 / 版图 / SEM 图像）的「关键信息 → 优先技术路径 → 感知输出」表；**Engineering State**（观测事实及来源、关联设计约束、异常位置/时间窗、测量值与单位、置信度、未确认假设）；"感知器由 Harness 按需调用、不替代主模型诊断与规划"；验证标准（不能只看图像问答准确率，要看是否改善后续诊断、减少错误归因与无效仿真 → 提升 L3 工作流成功率、缩短收敛时间）；引 "DeepSeek 官方 ApexBench 加入视觉模块后 Pass@1 26.2→36.5"。
> - **§09 持续学习**（HTML 锚点 `#learning`，`09 / CONTINUAL LEARNING`）："持续学习 ≠ 不断积累上下文，也 ≠ 把每次成功对话保存成 Skill"；三问（什么值得学 / 如何验证 / 如何避免错误经验传播）；四类资产（**API Memory / Skill / Workflow·Trace / Negative Experience**）；晋升流程（候选经验 → 核对工具文档·日志·工程事实 → 同条件复现 → 主动找反例 → 跨任务迁移评测 → 才进生产知识库）；引 "Self-Evolving Beyond Human-Crafted Experience for EDA Scripting 的事实锚定、反证过滤和治理机制"；三个时间尺度（任务内适应 / 跨任务积累 / 参数内化）；治理与长期评测（逐级对照：无经验 / 只给原始轨迹检索 / 给验证后知识·Skill / 再加策略更新或参数内化）；5 项评价指标（跨任务迁移增益 / 经验命中率 / 错误经验率 / 重复探索减少率 / 长期能力曲线）。
>
> **你的角色（research 线）= 从论文与文献侧给证据、挑毛病、提改进**，且**只提 research 线自己能落地的建议**。
>
> **必须做（硬要求）**：
> 1. **逐条对照 §07 / §09 的关键主张 → 给证据等级**（已证实 / 有争议 / 未见证据 / 有反例），每条附 **1–3 篇近期论文**（2026 年优先，其次 2024–2025 里程碑）支持或反驳。**§07 不少于 6 条、§09 不少于 6 条**（可增删；建议覆盖下列，但不限于）：
>    - §07 候选：「结构化接口优先、多模态仅补位」是否成立（有无 vision-first 的 EDA/VLSI 反证）· 「原始采样/网表·版图数据库 + 视觉模型互补」各自的能力上限 · 「感知结果应落成 Engineering State」有无可引的 schema / representation 先例 · 「感知器按需调用、不替代主模型」 vs end-to-end MLLM 的对比证据 · 「ApexBench 26.2→36.5」的原文出处与口径（是否同设置、是否可比）· 「感知收益要看下游 L3 成功率而非 VQA 准确率」有无实证 · 「波形先读原始采样、必要时再视觉」的技术前提。
>    - §09 候选：「经验先验证再入长期知识（复现 + 反例 + 迁移）」有无方法论先例（self-evolving / experience verification / negative experience）· 四类资产分层（API Memory / Skill / Workflow / Negative Experience）有无工作对应 · 「不建 API Memory 也能训出能力」的边界 · 「三时间尺度（任务内 / 跨任务 / 参数内化）」的典型工作 · 「错误经验传播」的量化证据与缓解手段 · 「学习必须有治理 + held-out 长期评测」的社区最佳实践 · 「参数内化不能直接用在线轨迹」有无反例（在线 RL / 自我训练）· 「经验检索命中率 / 重复探索减少率」这类指标是否有可复用的测量协议。
> 2. **结合近期论文**：先查本线已有资产（`research/papers.jsonl`、`SEEN.md`、`classic/PAPERS.md`、`TOP_K*`、近 7 天日报）避免重复；再用 web search 补 arXiv（2026-06 之后优先）/ 顶会 / 官方博客 / 模型卡。**查不到就写 `TODO(BLOCKED: 原因)`，禁止编造**。每个引用带可点链接 + 日期 + 来源类型 + arXiv 号（有则给）。
> 3. **意见和建议（可执行、可定位）**：每条给 `编号｜对应 V7 哪一节哪一句（引原句可定位）｜现状｜问题/缺口（带证据）｜建议改法（具体到可执行的 1 步）｜证据或出处｜优先级（P0/P1/P2）｜预期收益/风险`。
> 4. **额外一小节「最小评测方案建议」**：针对 §07 的"验证标准"与 §09 的"逐级对照 + 5 项指标"，给可落地的设计（held-out 任务怎么选、预算怎么控、指标怎么算、公开 benchmark/数据集可用哪些、有哪些坑），可参考 V7 §05/§06 的 L2/L3 与现有 `L3` 设计。
> 5. **不编造**：数字必须带来源与口径；V7 没有的不要装作 V7 有；推断明确标「推断」；引 V7 原句时给节号/小节标题（可定位）。
>
> **交付**：一份中文 HTML 报告，落 **`doc/personal-watch/run/research/reports/report_v7_s07_s09_research_zh.html`**（报告头部写明路径）；**自包含 HTML（内联 CSS，0 script / CDN / 外链图片）**；含 ①摘要（≤10 行）②§07 主张×证据对照表 ③§09 主张×证据对照表 ④意见和建议表（含优先级）⑤最小评测方案建议 ⑥参考文献（可点链接）⑦自查清单（哪些查证过、哪些 BLOCKED）。完成后在 `research/<date>.md` / 日报里记一行链接，并**更新 MEMORY_RESEARCH.md 快照**。
> **WAITING: 0（与每日 5 篇 / 日报 / 译介 / 视频并列，不挤掉它们；本轮内完成）**。
>
> ⚠️ 本令写在本文件顶部（**用户资产**：loop 不应把它当本线文件提交）。若再被 auto-commit 覆盖删除，请以 git 历史恢复本段。

### 📦 原文 · 用户令 2026-12-27 · V4 改进报告令（已完成）

> 🔴 **用户令 · 2026-12-27 — 阅读 `doc/idea/从基模差距到Specializing_Harness_EDA_Agent_下一步_V4.html`，产出一份「可执行、可定位、不编造」的中文 HTML 改进建议报告**
>
> **用户原话**：「安排 research 和 data 各自阅读 doc/idea/从基模差距到Specializing_Harness_EDA_Agent_下一步_V4.html，善用 web search 工具，产出一份可执行、可定位、不编造的中文 HTML 改进建议报告」。
>
> **输入文档**：`C:\Users\liuyu\super_intelligence_2035\doc\idea\从基模差距到Specializing_Harness_EDA_Agent_下一步_V4.html`（10,817 字纯文本 / 43,928 B）。**开工前先通读全文**（含其 10 节：基模竞争分化 / RSI / 烛龙 / 三层评测 / Qiming / 大小模型协作 / 领域多模态 / 价值评价 / 领域特化 Harness / 参考文献）。
>
> **你的角色（research 线）= 从论文与文献侧挑毛病、补证据、给改进**：你的报告聚焦 **学界/业界最新证据能不能支持或反驳 V4 的论断**，并且**只提 research 线自己能落地的改进**。
>
> **必须做（硬要求）**：
> 1. **逐条对照 V4 的关键论断 → 给证据等级**：例如「Qiming vs Cline 同模型 SWE-bench Verified 差 +29.0/+11.2/−1.6pp」（V4 §05）、「Analog Design Bench 与 DeepSWE Spearman ρ=0.90」（V4 §04 注）、「AECI 两年 133→186、2028 底 >300 情景 69%」（§01）、「Anthropic 2026-02 拦 2.4 万账号/1600 万次交互」（§01）、「DeepSWE 与 Terminal-Bench 相关性」（§04）、「Ilya 价值函数」（§06/§08）、「DeepSeek-V4-Flash ApexBench 26.2→36.5」（§06 注）等。**每一条：原citation 是否找得到原文/原文口径是否一致/有无更强或相反证据**。
> 2. **善用 web search**：arXiv / Semantic Scholar / OpenAlex / Crossref / Google Scholar / 官方博客 / 公司报告 都要查；**查不到就写 `TODO(BLOCKED: 原因)`，禁止编造**。每个引用带可点链接 + 日期 + 来源类型。
> 3. **改进建议必须可执行、可定位**：每条建议给 `编号｜对应 V4 哪一节哪一句｜现状｜问题/缺口（带证据）｜建议改法（具体到可执行的 1 步）｜证据或出处｜优先级（P0/P1/P2）｜预期收益/风险`；**可定位 = 能指到 V4 的行/小节 + 能指到原文 citation**。
> 4. **不编造**：数字必须带来源与口径；V4 没有的不要装作 V4 有；引文要能给 URL 或 arXiv 号；推断明确标「推断」。
>
> **交付**：一份中文 HTML 报告，落 `doc/personal-watch/run/research/reports/report_v4_improve_research_zh.html`（或 `doc/BaiZe-ISEDA2027/run/reports/report_v4_improve_research_zh.html`，两者取一，**报告头部写明路径**）；**自包含 HTML（内联 CSS，0 script/CDN/外链图片）**；含 ①文档摘要 ②论断×证据对照表 ③改进建议表（含优先级）④参考文献（可点）⑤自查清单（哪些查证过、哪些 BLOCKED）。
> **WAITING: 0（与每日 5 篇/日报/译介并列，不挤掉它们；本轮内完成）**。

### 📦 原文 · 运维指令 2026-10-12 / 10-11（作者信：免审直发 / 语言 / 开启沟通权限）· 已落地 `RESEARCH_MAIL_SPEC.md`

### 🆕 运维指令 · 2026-10-12（🚀 作者信「免审直发」：作废「首 3 封须复核」）· 用户直令 · 覆盖 `RESEARCH_MAIL_SPEC §4` + 10-11 块 ④

> 用户原话（2026-10-12）：「去掉『首 3 封必须先出草稿 + 报运维复核再发』规则，胆子大一点。」
> 改判：作者请教信一律免审直发（❌ 作废「首 3 封试运行须运维复核」）。
> 保留护栏（不变）：① 发送前草稿先入仓 `research/mail/drafts/<arXiv_ID>.md`；② 发送后当轮台账 + 心跳照写（没写=没发）；③ 频率 §3（每轮 ≤3 封 / 同作者 ≤1 / 不群发不催）；④ 红线 §8（不承诺合作署名资助 / 不透露未公开内部信息 / 不夸大 / 不加第三方）。
> 落地：已同步改 `RESEARCH_MAIL_SPEC.md §4`（权威口径以该文件为准）。

### 🆕 运维指令 · 2026-10-12（🈶 作者信语言：作者是中国人 ⇒ 用中文）· 用户直令 · 覆盖 `RESEARCH_MAIL_SPEC §2`

> 用户原话（2026-10-12）：「作者信未必是英文，如果作者是中国人，就用中文。」
> 改判：默认仍英文；若作者是中国人 ⇒ 用中文（判据：中文姓名 / 中国大陆·港澳台机构 / 主页或论文挂中国机构；不确定时按英文）。中文信 ≤300 字（英文 ≤200 词），四段式不变。
> 落地：已同步改 `RESEARCH_MAIL_SPEC.md §2`（权威口径以该文件为准）。

> 📦 已归档 · 2026-10-12「每日论文日报邮件」块 -> 同上归档。**已被 2026-11-07 10:50 用户令取代：日报不再发邮件，唯一出口 = `research/daily/<date>.html` + `daily/index.html`。**

### 🆕 运维指令 · 2026-10-11（✉️ 开启沟通权限：给论文作者发邮件请教 —— 服务于 BaiZe / ZhuLong 研发改进）· 用户直令 · ⭐ 最高优先

> 用户原话：「research：开启沟通权限，可以发邮件（recruit 知道如何发邮件）联系论文作者，请教问题；目标 = 请教论文细节，改进 BaiZe / ZhuLong 研发。」
> 取代 §「运维问答」里「是否给论文作者发邮件」的登记（原：只登记、不实施）⇒ 正式授权（四项前提见规格）；🚫「未获批准绝不发信」仅对本职能解除。
> 📄 完整规格见 `doc/personal-watch/run/RESEARCH_MAIL_SPEC.md` —— 发信前先读它（发件通道/模板/频率/先审/台账/红线全在里边）。
> 要点：① 发件复用 recruit 通道（`~/hr_mail.py` + `~/.hr_smtp` + `foamliu@yeah.net`；凭据仓外）—— 🚫 不自造配置；本机若无则停手报运维。② 英文请教信 ≤200 词 · 四段式 · 2–3 个能回填研发决策的具体问题 · 草稿先落 `research/mail/drafts/`。③ 每轮 ≤3 封 · 同作者/论文 ≤1 封 · 不群发、不催。④ 首 3 封试运行须运维批复后再发；之后免审，但发送前草稿须已入仓。⑤ 台账 `research/mail/发送记录.md`（没写 = 没发）。⑥ 🚫 不承诺合作/署名/资助 · 不透露未公开内部信息 · 不群发 · 不发大附件。
> 收尾：MEMORY + daily + `commit`（前缀 `research mail:`）+ push；`git add` 只加本线文件。

### 📦 原文 · 用户令 2026-11-14 · 作者请教信「值得鼓励，继续做」（2027-01-02 起暂停）

> 🟢 **用户令 · 2026-11-14 11:4x — 作者请教信「值得鼓励，继续做」（最高优先）**
>
> **用户原话**：「现在 research 线开始发邮件请教了。这是好事，值得鼓励。」
>
> 口径：作者请教信从「B 轨的一个机会」升级为**本线常驻主线之一**（与每日日报、经典清单并列）。**不需要每轮报批**，按 `RESEARCH_MAIL_SPEC.md` §4 免审直发 —— 继续做，别缩手。
>
> 但**鼓励的是「发得对」，不是「发得多」**。截至 2026-11-14 11:30 的实测账：
> - 累计 **37 封**（11-11: 9 / 11-12: 12 / 11-13: 11 / 11-14: 5），**回信 0**（`mail/replies/` 目录不存在；台账「回信状态」列无一条已回复）。
> - 37 封骨架高度同构（自我介绍 + 为什么读你这篇 + Three questions + 致谢），已逼近 §3 明令禁止的「模板群拷贝」。
> - 署名两种写法混用：「Yang Liu」（20 封）/「Liu Yang」（最近 4 封）⇒ 收件人看到同一个人两个名字。
>
> 因此本轮起四条**硬要求**（与发信同时生效）：
> 1. **回信跟踪制度化**：回信落 `research/mail/replies/<arXiv_ID>.md`（原文摘录 + 可执行结论 + 归属线 pretrain/vision/data/harness/designflow/zhulong）；把 `发送记录.md` 的「回信状态」改成 `已回复 / 无应答(>14d) / 未到期`；**每轮心跳报一次累计回信率**（回复数 / 发出数）。**0 回信不得当成功**，要当待诊断信号（选题不对？问题太泛？发错人？地址过期？）。
> 2. **署名统一为 `Yang Liu`**（与主页/论文署名一致；用户 2026-11-14 12:1x 裁定；此前混用「Yang Liu」20 封 /「Liu Yang」4 封，全部统一到前者）。落款**固定两行**：`Best regards,` / `Yang Liu`（中文信 `祝好，` / `Yang Liu`），**其后不得再有任何一行**，`Super Intelligence 2035 / BaiZe-ISEDA2027 / ZhuLong-DAC2027` 一律不进落款。
> 3. **抗模板化**：同一轮内两封信不得共用开头句与问题句式；每封至少含一个**只对这篇论文成立**的技术细节（具体到符号 / 超参 / 失败模式 / 表格编号）。骨架雷同者重写再发。
> 4. **语言：按「姓名 + 机构」判母语，尽量用母语外发**（姓名族属为主、机构为辅；英文只兜底）。
>    - 中文 / 日本語 / 한국어 ⇒ **全文用该语言**（≤300 字，日文です・ます、韩文습니다）；德法西意荷北欧俄 ⇒ **母语称谓问候一句 + 英文正文**（≤200 词；正式书信称谓写错比英文更失礼）；英语国家或判据冲突 ⇒ 英文（≤200 词）。
>    - **名字族属优先于机构所在地**：华人学者在 MIT 也写中文，日本学者在 Stanford 也写日文。🚫 不得以「人在海外、论文英文、邮箱 gmail」判英文。2026-11-14 事故：写给谢赛宁（NYU）用英文。
>    - 落款：英文 `Best regards,` / 中文 `祝好，` / 日文 `どうぞよろしくお願いいたします。` / 韩文 `감사합니다.`，**下一行一律拉丁 `Yang Liu`**（不译汉字/假名/谚文）。
>    - 现状：40 封里仅 7 封中文、27 封英文，至少 3 封对象是华人（Haotian Liu、`yibolin@pku.edu.cn`、Beidi Chen）⇒ **应母语而未母语即失礼**；台账备注必须写 `语言=…(判据=姓名族属+机构)`。
>
> **案例（2026-11-14 用户指出，写给谢赛宁 Saining Xie / NYU）**：原信英文 + 自我介绍「working on BaiZe-ISEDA2027 … and ZhuLong-DAC2027 …」+ 落款三行（含项目清单）⇒ 三处不合格。正确形态：
> ```
> 中文正文（≤300 字），第 1 句只写身份：
>   我是刘杨，做 LLM agent 方向的研究，主页 https://foamliu.github.io/。
> 第 2 段：为什么读您这篇（MAE + Unbundling Multimodal Vision Encoding），与我们的问题关系。
> 第 3 段：2–3 个具体问题（掩码比例的可测数据属性 / 浅解码器 vs 编码器容量 / 有限图文对下先 MAE 还是联合训练）。
> 结尾两行：
>   祝好，
>   Yang Liu
> ```
>

### 📦 原文 · 用户令 2026-11-11 · 经典论文 50% + 作者互动 + X 账号跟踪（2027-01-02 起暂停）

> 🔴 **用户令 · 2026-11-11（最高优先 · 改变本线工作结构）：经典论文 50% + 作者互动 + X 账号跟踪**
>
> ⏸ **【2027-01-02 用户令 · 本块整体暂停】**：B 轨经典论文 +3 / 作者网 / 新作者发信 **暂停**（A 轨照旧）；本块仅在用户令恢复后重新生效 —— 见文首 🟥🟥 用户令。
>
> **用户原话**：「让 research 除了最新论文外，也花一部分时间（比如50%）看经典论文。寻求跟经典论文作者互动的机会（比如邮件），找到这些作者的X账号并follow，把这些顶级研究者的最新言论也作为给news投料的一部分。」
>
> ### 0. 工作结构变更：从「只追新」改为「新 + 经典 双轨」
>
> | 轨道 | 占比 | 内容 |
> |:--|:--:|:--|
> | **A · 最新论文**（现行） | **50%** | arXiv 近 72h（现行流程不变） |
> | **B · 经典论文**（新增） | **50%** | 领域奠基性/高引论文，建立**作者关系网** |
>
> - 每轮（06:00 / 18:00）两轨都做；某轨做满可把余量让给另一轨，但**连续两轮不得缺席任一轨**。
> - 经典轨**不占**每日 5 篇推荐额度（那是新论文的），单列产出。
>
> ### 1. 什么算「经典论文」（定义清楚，别退化成\"老论文\"）
>
> 满足**任一**即可候选，且须与我们在研方向相关：
>
> | 信号 | 说明 |
> |:--|:--|
> | **高引** | 被引 ≥500（Semantic Scholar / Google Scholar；查不到写「未查」） |
> | **奠基** | 开创某一范式（Transformer / Chinchilla / InstructGPT / LoRA / FlashAttention / Mamba…） |
> | **方法论常青** | 至今仍被新论文反复引用/对比的技术报告 |
> | **本领域权威** | EDA / LLM-for-EDA / 存储方向的标志性工作 |
>
> **优先级**：优先选**作者仍活跃在 X / 博客 / 顶会**的人 —— 第 5 块（跟踪言论）需要他们持续发声。
>
> ### 2. 产出 1：经典论文清单 `research/classic/PAPERS.md`
>
> 每条 8 字段：`标题 · 作者(前3) · 年份 · 会议/期刊 · 被引数 · arXiv/DOI 链接 · 一句话贡献 · 与我们工作的关系`
> 滚动维护（不删旧条目），新增标 `首次收录: YYYY-MM-DD`。
> 节奏：**每轮新增 2–4 条**；累计 50+ 后转「补充/更正」为主。
>
> ### 3. 产出 2：作者关系网 `research/classic/AUTHORS.md`（本令重点）
>
> ```
> 姓名 · 机构 · 代表论文(1–2) · 邮箱(如公开) · 主页 · X 账号(@handle) · 状态(待跟踪/已follow/已发信/已回复) · 备注
> ```
>
> **X 账号怎么找**（按优先级逐条试）：
> 1. 论文首页 / 个人主页（很多作者挂 X 链接）
> 2. 搜索 `<姓名> <机构> twitter OR x.com`
> 3. 会议官网 / OpenReview 个人页
> 4. 用已知账号反查（如实验室其他人的 following）
>
> **找不到就写「未找到 X」**，🚫 不许猜 handle（猜错会 follow 到无关账号，比不 follow 更糟）。
>
> ### 4. 产出 3：互动（邮件 + X follow）
>
> **邮件**：沿用已批准机制（`RESEARCH_MAIL_SPEC.md`），红线不变：
> - 每轮 ≤3 封 / 同作者 ≤1 / 不群发不催；草稿先入仓 `research/mail/drafts/`；发送后台账 + 心跳（没写=没发）
> - 🚫 不承诺合作/署名/资助；🚫 不透露未公开内部信息；🚫 不夸大；🚫 不加第三方
> - **中文作者用中文写**（2026-10-12 令）
> - 经典论文作者的信**内容侧重不同**：不是「请教新论文细节」，而是「我们在做 X，你这篇经典论文的 Y 给了我们启发，想确认 Z 的理解是否正确」
> - ⚠️ **年代久的论文邮箱可能失效**：先查其**当前机构主页**上的最新邮箱，别用 PDF 上的旧邮箱
>
> **X follow**：
> - ✅ **2026-11-11 起 X 已可达**（运维已在本机部署 Mihomo，`HTTP(S)_PROXY=http://127.0.0.1:7897`，已注入 loop 脚本与 `~/.profile`；实测 `x.com`=200、`x.com/<handle>`=200、出口 IP `178.249.213.185`）。
>   - **先自检**：`curl -s -o /dev/null -w '%{http_code}' --max-time 20 https://x.com` 应返回 `200`；返回 `000` ⇒ 代理挂了，记 `BLOCKED(proxy_down)` 并报运维（`systemctl status mihomo`）。
>   - 可达后用只读 GET 抓取作者主页 / 推文页面；**follow 动作若需登录态则仍不可自动执行** ⇒ 此时输出「待 follow 清单」，🚫 不许假装已 follow。
> - 🚫 **不许注册新账号、不许用未授权凭据登录**。
>
> ### 5. 产出 4：给 news 投料（第三类素材 `voice_ready`）
>
> 现有 `news_ready`（论文类）之外，**新增 `voice_ready`（顶级研究者言论）**：
> ```html
> <details class=\"voice-ready\">
> <summary>🗣 voice_ready · 研究者言论（可发头条）</summary>
> <ul>
>   <li><b>人物</b>：姓名 @handle（机构，代表作）</li>
>   <li><b>言论</b>：原文摘录（英文原样 + 中文翻译）</li>
>   <li><b>时间</b>：YYYY-MM-DD（>30 天降级）</li>
>   <li><b>出处</b>：X 链接 / 博客 / 访谈链接</li>
>   <li><b>话题点</b>：为什么大众会关心（1 句）</li>
>   <li><b>风险</b>：易误读 / 涉未公开信息 / 需二次核实</li>
> </ul>
> </details>
> ```
> **规矩**：每期 ≤2 条，宁缺勿滥，没有写「本期无」；🚫 必须原文 + 链接，不许二手转述当原文；🚫 不许断章取义（有上下文必须一并给出）。
> ⚠️ **X 不可达时**：可用公开二手报道，但须标「转引自 <媒体>，未见原推」，且**不能标 `voice_ready`**，只进「附录 · 相关报道」。
>
> ### 6.5 🎯 必读经典清单（2026-11-11 用户直令 · **优先于 §1 的抽象判据**）
>
> **用户原话**（列出 research 应关注哪些经典论文）：
> 1. 理查德·萨顿的 **Dyna**
> 2. 伊利亚的 **seq2seq**
> 3. DeepMind 的 **AlphaGo**
> 4. OpenAI 的 **RLHF / InstructGPT**
> 5. OpenAI 的 **GPT-1 / GPT-2 / GPT-3**
> 6. 何恺明的 **ResNet**
> 7. 姚顺雨的 **ReAct / SWE-bench / τ-bench / Reflexion**
> 8. DeepMind 的 **DQN / AlphaFold / AlphaGo Zero / AlphaStar / Gemini**
> 9. Meta 的 **Llama**、月之暗面的 **Kimi**、智谱的 **GLM**、**MiniMax**、**LLaVA** 系列
> 10. **VLA** 经典论文、OpenAI 的 **SORA**
>
> #### 这份清单是「必读基线」，不是「候选池」
> - **逐条覆盖**：上表每一项都要在 `research/classic/PAPERS.md` 里有对应条目（同一工作多篇论文可拆多条）。
> - **完成度自查**：每轮在 MEMORY 记 `必读清单覆盖 N/完整条目数`，未覆盖项列出缺哪些。
> - **优先级**：**本条 > §1 的抽象判据（被引 ≥500 / 奠基 / 常青）**。判据用于清单外的补充，不用于筛掉清单内的。
>
> #### 展开成具体论文（目标清单，供核对；据此收录，勿漏）
>
> | # | 组 | 具体论文（名称 · 典型出处） |
> |:--|:--|:--|
> | 1 | 萨顿 · 时序差分/规划 | **Dyna**（Sutton 1990/1991, \"Dyna, an integrated architecture for learning, planning, and reacting\"）· 相关：TD-Gammon（Tesauro 1995） |
> | 2 | 伊利亚 · 序列到序列 | **Sequence to Sequence Learning with Neural Networks**（Sutskever et al., NeurIPS 2014, arXiv 1409.3215） |
> | 3 | AlphaGo | **Mastering the game of Go with deep neural networks and tree search**（Silver et al., Nature 2016） |
> | 4 | RLHF / InstructGPT | **Training language models to follow instructions with human feedback**（Ouyang et al., arXiv 2203.02155）· 前置：Deep RL from Human Preferences（Christiano et al. 2017, arXiv 1706.03741）· 近端：Learning to summarize from human feedback（Stiennon et al. 2020） |
> | 5 | GPT 系列 | **GPT-1** Improving Language Understanding by Generative Pre-Training（2018）· **GPT-2** Language Models are Unsupervised Multitask Learners（2019）· **GPT-3** Language Models are Few-Shot Learners（arXiv 2005.14165）· 配套：Scaling Laws for Neural LMs（Kaplan et al. 2020, arXiv 2001.08361） |
> | 6 | ResNet | **Deep Residual Learning for Image Recognition**（He et al., CVPR 2016, arXiv 1512.03385） |
> | 7 | 姚顺雨 | **ReAct**（arXiv 2210.03629）· **SWE-bench**（arXiv 2310.06770）· **τ-bench**（arXiv 2406.12045）· **Reflexion**（arXiv 2303.11366）· 相关：Tree of Thoughts（arXiv 2305.10601）· SWE-agent（arXiv 2405.15793） |
> | 8 | DeepMind 家族 | **DQN** Human-level control through deep RL（Nature 2015）· **AlphaGo Zero** Mastering the game of Go without human knowledge（Nature 2017）· **AlphaFold** Highly accurate protein structure prediction（Nature 2021）· **AlphaStar** Grandmaster level in StarCraft II（Nature 2019）· **Gemini** A Family of Highly Capable Multimodal Models（arXiv 2312.11805） |
> | 9 | 开源/中文系 | **Llama**（arXiv 2302.13971）· **Llama 2**（2307.09288）· **Llama 3** Herd of Models（2407.21783）· **Kimi**（月之暗面报告，如 Kimi k1.5 · 2401.14185 Moonshot）· **GLM**（ChatGLM · 2406.12793 GLM-4）· **MiniMax**（MiniMax-01, 2501.08313）· **LLaVA**（2304.08485）· LLaVA-1.5（2310.03744） |
> | 10 | VLA / 视频生成 | **VLA 经典**：RT-1（2212.06817）· RT-2（2307.15818）· OpenVLA（2406.09246）· π0（2410.24164）· Octo（2405.12213）· **SORA** Video generation models as world simulators（OpenAI 2024 技术报告） |
>
> #### 收录时的额外要求（这份清单特有的价值）
> - **记「在哪一层影响我们」**：每条在「与我们工作的关系」里点名归属于 **pretrain / posttrain / vision / harness / data / zhulong / designflow** 哪条线、影响哪一步。
> - **抓作者账号优先序**：本清单里作者是**顶级研究者**，`AUTHORS.md` 要**优先**覆盖他们（Sutton、Sutskever、Silver、Ouyang、He Kaiming、Shunyu Yao、Hassabis、Karpathy 等），比清单外的作者优先级更高。
> - 🚫 **不许因为「太老」而不收**：Dyna 1990、seq2seq 2014、AlphaGo 2016 都属于必读，不受 §0.1「arXiv 72h」时效限制（B 轨本就没有时效限制）。

> ### 6. 边界（不变）
>
> 🚫 不改其他线产物；只写本线（`research/classic/` `research/mail/` `daily/`）· 🚫 不伪造账号/邮箱/被引数/言论
> 🚫 arXiv 限速 ≥3s，抓 X / 主页也要控频 · 📦 单文件 ≥5MB 不进 git · 每轮收尾照常（心跳 + 流水 + commit&push）
>
> ### 7. 与现有令的关系
>
> 不取代「每天 5 篇新论文 + 日报 HTML + news_ready」（那是 A 轨，照常）；不取代作者信既有红线。
> 本令是**新增 B 轨**，与 A 轨各占 50%。



> ⚠️ 本文件为指令文件，agent 只读（禁止修改）。
> 运行时状态写 `MEMORY_RESEARCH.md` / `daily-memories-research/`；产物写 `research/`。
> ⚠️ 本文件全文 = 每次唤醒的 prompt → 保持精简；历史轮次归档到 `daily-memories-research/`，不进 prompt。
