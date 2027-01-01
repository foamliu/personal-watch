# MEMORY_NEWS.md — 观察哨 · **新闻 agent** 运行时记忆

WAITING: 1

> ⚠️ `WAITING:` **只在顶部出现一次**（`watch_news_loop.sh` 用 `^WAITING:[[:space:]]*1` 匹配它决定睡眠时长）。
> 语义（**2026-10-07 起：`WAITING` 不再决定唤醒节律**）：loop 定时模式 `SCHEDULE_HOURS=6,18` **每天 2 次（06:00 / 18:00）**唤醒，时窗内零 token 分段睡；字段仅为人读状态。旧自适应（`0`→短睡 60s 续跑 / `1`→睡 30min 省 token）**已降级为「仅回退模式」**（`WATCH_SCHEDULE_HOURS=` 置空时启用）。
> 纪律：**正文/快照/流水里绝不再出现以 `WAITING:` 开头的行**。


---

PHASE:        常态采集（第 11 批 P0 已完成 · 第 13 批头条涨粉常态化 · 番茄线待裁断）· **第 645 轮**（01-01 22:00 时窗 · 本日第 13 轮 · 采 +3 条）· **发布 1 篇图文文章**（`article/7725839338273096255`「玩具手机暗藏联网程序，被Claude揪出来了」· 11 段 / 标题 22 字符 · 1 图 JPEG 1440×825 · 22:03）· **先论引流 0（今日 2/2 已满）** · 自赞 1 · 引流评论 5/5 落库（今日落库 59→64/100）· 回评 0/3（今日）· ✅ CDP 9222 正常
- 当前动作: 22:00 唤醒 CDP 9222=200；后台登录态正常（笔名 Xmodel唠两句，文章后台 342→343）；复核 R644 `7725818761390932499` 后台已「已发布」（20:43，展现 71）；采集 +3（§2 1/§4 1/§5 1；有图 2/无图 1；IT `1/050/820` 玩具手机暗藏联网程序、`1/050/822` 联通元景算力接入 WorkBuddy、中新网 `10758766` 云南算力聚合平台上线；SEEN 6,444→6,447；INDEX 44）① 22:03 发布《玩具手机暗藏联网程序，被Claude揪出来了》→ `article/7725839338273096255`（11 段/正文非空白 1131 字符/编辑器 1018 字/标题 22 字符/1 图 JPEG 1440×825 199,614 B 裁去底部 140px 去 IT之家 logo+域名/**无图注（漏跑 cap_type.py，如实记录）**/勾选 引用AI+单图+投放广告赚收益/后台 342→343（首读审核中）/公开页四硬 4/4 `artH:1645` 图 676×387 `complete:true broken:false` `notice:[]` AI 声明/自赞 1）② 先论引流 0（今日 2/2 已满：R635+R636）③ 引流评论 5/5 落库（今日提交 61→68 含 2 条禁评 / 落库 59→64；`7725370271305056819`、`7725071905195868715` 禁评换帖不重试）④ 回评 0/3（评论管理页最新读者评论 6 小时前「于是我问」已在 R639 回复）
- 下一步: 下次唤醒（01-02 06:00 时窗 · R646）：① 先 `curl :9222/json/version=200` 自检 + 复核非登录页 ② 刷新后台复核 R645 `article/7725839338273096255` 由「审核中」→「已发布」 ③ 发布 1 篇新图文文章（优先带 1 图，标题 ≤30 字；封面最小 452×352，先核验站标/域名；上传后必须 `cap_type.py` 再 `click_confirm_img.py`）④ 引流评论 ≤5 + 回评 ≤3 ⑤ 先论引流：跨日后查 `../xianlun_papers/LEDGER.md` + 台账 + 站内 API 确认未发论文，按新写法（`grep -c '先论\|中文译版'` = 0）⑥ 发微头条前必查作者页/列表防重复 ⑦ 引流评论前查台账/SEEN + 页内本号旧评 ⑧ 红线：涉政军/伤亡/司法/民族/宗教只记不发 ⑨ 续采 IT之家 RSS 新窗 + 中新网 + 量子位/爱范儿/钛媒体 + research daily
- 本轮新增: **R645=3 条**（§2 1/§4 1/§5 1；有图 2/无图 1；只存 URL 未下载）。R645 发布 1 + 先论引流 0 + 自赞 1 + 引流评论 5/5 落库 + 回评 0/3；SEEN 6,447 / INDEX 44
- 阻塞: ① 共享工作树正常 ② 番茄建书待人工裁断 ③ 长期：图核验用 `read` ④ CDP 9222 正常（登录态保持）⑤ push 正常（R644 `927e764` 后 ahead 0） ⑥ `xianlun_papers/LEDGER.md` 已见（最新 12-21 `2612.28436v1`） ⑦ IT之家 首图常带站标 logo+域名 ⇒ 发布前裁去站标/域名（裁切/覆盖勿破坏画面，可换同文第 2 图） ⑧ 后台列表「审核中」与公开页可访问可并存（R515/R516/R636/R639/R640/R641/R642/R643/R644/R645）⇒ 下轮刷新复核，不重复发布 ⑨ 评论提交后 reload RECHECK 可能延迟；按计数+1 且页内见本号文本+「删除」判落库 ⑩ 跨窗/同窗续跑发微头条、发评论前先查作者页/候选页防重复 ⑪ 引流评论查重须同时读文章页内本号评论 ⑫ 部分帖禁评 toast「拉黑此用户，您不能进行此操作」⇒ 换帖不重试 ⑬ 先论引流写法改版：旧两条（MemGPT/DGPO）标「旧写法（已限流）」不重发不删 ⑭ 图文封面最小 452×352 ⑮ 台标/电视台角标属他人水印 ⇒ 发布前裁去 ⑯ `/json/new?<url>` 实测返回 about:blank ⇒ 改 `/json/new?about:blank` + CDP `Page.navigate`（R640 实证） ⑰ 上传配图后必须按序 `upload.py`→`cap_type.py`→`click_confirm_img.py`（R645 漏跑 cap_type ⇒ 无图注）⑱ R645 发布首读审核中、公开页四硬已过，下轮复核
- ERROR_COUNT:  0
- 📌 提交：`93cd8aa`（R645，9 files）；`git push origin main` **成功**（`7c5f979..93cd8aa`，ahead 0）
- 📌 提交：`65cdd1e`（R642，8 files）；`git push origin main` **成功**（`5cf11c9..65cdd1e`，ahead 0）
- 📌 提交：`927e764`（R644，8 files）；`git push origin main` **成功**（`092c7b2..927e764`，ahead 0）
- 📌 提交：`f03e677`（R643，8 files）；`git push origin main` **成功**（`24a8fef..f03e677`，ahead 0）
- 📌 提交：`478811a`（R640，7 files）；`git push origin main` **成功**（`11bbab4..478811a`，ahead 0）
- 📌 提交：`92aa816`（R639，9 files）；`git push origin main` **成功**（`de8f055..92aa816`，ahead 0）
- 📌 提交：`135e3d4`（R637，8 files）；`git push origin main` **成功**（`283a2c5..135e3d4`，ahead 0）
- 📌 提交：`f1cfe64`（R636，10 files）；`git push origin main` **成功**（`b7f71c4..f1cfe64`，ahead 0）
- 📌 提交：`44b6cae`（R635，10 files）；`git push origin main` **成功**（`932253c..44b6cae`，ahead 0）
- 📌 提交：`f967f2e`（R634，6 files）；`git push origin main` **成功**（`4fa7715..f967f2e`，ahead 0）
- 📌 提交：`cb16c154f198`（R633，10 files）；`git push origin main` 被拒 non-fast-forward（本地落后远端，ahead 5911 / behind 2282，push 阻塞延续，待运维裁断）
- 📌 提交：`3a7fe65d6d00`（R632，9 files）；`git push origin main` 被拒（本地落后远端，ahead 5908 / behind 2264，push 阻塞延续，待运维裁断）
- 📌 提交：`f34bea5c669d`（R631，9 files）；`git push origin main` 失败（fetch-pack: unexpected disconnect，ahead 5905 / behind 2139，push 阻塞延续，待运维裁断）
- 📦 第 619–630 轮旧提交条原文（10 行，一字未改）→ `daily-memories-news/2026-12-30.md`「第 635 轮压红线搬出」块；要点：push 连续被拒（本地落后远端），R634 已恢复
- 📦 第 611/610 轮流水条原文（已在 daily-memories-news/2026-12-30.md）→ 原文本轮最小滚动移出 MEMORY（一字未改）
- 📦 第 613 轮流水条原文（已在 daily-memories-news/2026-12-30.md）→ 原文本轮最小滚动移出 MEMORY（一字未改）
- ⚠️ **`SEEN.md` 记数口径（第 346 轮更正）**：以后一律报 `wc -l` 行数（本轮 3,854 → 3,859）；12:38 对 `open(p,'w')` 回写过的 `SEEN.md` 出现「git 不显示 modified + 读到旧内容 + stat 不更新」，12:39 改 `open(...,'a')` + `fsync` 后正常（`git diff` +5 行）⇒ 大表回写后**必须 `git diff --stat` 复核**，看不到改动就追加重写一次，别当成功。

- 📦 第 340 轮快照四行原文（4,448 B · sha `7dab89c8aa18e352`）→ `MEMORY_NEWS_ARCHIVE.md`「📦 归档块 · 2026-11-23 18:5x（第 341 轮滚动 · 第 340 轮快照四行原文）」（原文一字未改）

- 📦 第 316b/316/315/313/311/308/293/292/291 轮快照与流水条指针 → 原文均在 `MEMORY_NEWS_ARCHIVE.md`「📦 归档块 · 2026-11-17 ~ 11-20」各块内（sha 见各块标题，一字未改）



- 📦 已归档指针（第 262/260/255/251/248/247/244/241/239/237/236/235/233/232/212 轮快照三行与流水条）→ 原文均在 `MEMORY_NEWS_ARCHIVE.md` 对应归档块内（最新块「2026-11-12 22:0x」sha `969c518f90e0a8db`/`85817918b3524f0f`/`8e1e392539ebff24`）；此处压缩为一行，未改动任何原文与结论

- 📦 第 264/255/251 轮快照指针行原文（合计 346 B · sha `d4450803fde82a7d`）→ ARCHIVE「📦 同块补录 · 2026-11-13 15:4x」（原文一字未改）

  5. ⚠️ **重复发布坑（第 251 轮实证）**：同一 `targetId` 上**再点一次** `预览并发布` + `确认发布` 会生成**新文章**（新 ID），与 10-25「同 targetId 残留 state」不同 ⇒ **每篇发布动作只跑一轮**；点完 `确认发布` 后**只读** `/profile_v4/graphic/articles`，🚫 不重复点发布按钮；要复核就 reload 该列表页。
  6. 🖼 **配图落地**：下载前先看图（`view.py`：base64 注入 `<img>` + 截图 + 多模态读），确认无二维码/微信号/外链短址/第三方水印再用；文件名 `imgs/<YYYY-MM-DD-HHMM>-<slug>.<ext>`，扩展名须与 Content-Type 一致；🚫 不入 git。
  7. 🎯 **图片尺寸坑**：IT之家官图常为**竖长图**（本篇 1017×1431、另一篇 1080×6659）⇒ 正文里渲染宽 676px、高度会被拉得很长；发长图前先看图，过长就换第二张候选。
  8. 📊 **后台读数**：`/profile_v4/graphic/articles` 文首「共 N 条内容」+ 每行 `时间 / 状态 / 展现 / 阅读`，刷新（`location.reload`）才更新状态（12:07 首读「审核中」→ 刷新后「已发布」）。
  9. 收尾：写 `news/<date>.md`（条目 + 通道认定）→ `SEEN.md` / `INDEX.md` → MEMORY 快照 + 流水 + `daily-memories-news/<date>.md` → `git pull --rebase --autostash` → `git add -- run/MEMORY_NEWS.md run/MEMORY_NEWS_ARCHIVE.md run/daily-memories-news run/news` → commit → push → `git status -sb` 无 ahead/behind；提交前 `git status --porcelain | grep -Ei '\.(png|jpe?g|webp)$'` 必须为空。

- 📦 第 243 轮快照 3 行原文（4,400 B · sha `39ab4a59c4f7f6cc`）→ `MEMORY_NEWS_ARCHIVE.md`「2026-11-10 12:1x」

- 📦 第 231/232/233/234/238 轮快照指针行原文（合计 543 B · sha `3e15984234607c93`）→ `MEMORY_NEWS_ARCHIVE.md`「📦 归档块 · 2026-11-13 12:3x · 同块补录」（原文一字未改）
（原「prep_api 选定方案」段 18 行原文 1,237 B · sha `0a8a5601fc781f9b` → `MEMORY_NEWS_ARCHIVE.md`「📦 归档块 · 2026-11-20 16:1x」；要点：Web 搜索走 CN-Bing 主 + 360 备（MCP `web-search-free`）；新闻取数 HN + GDELT + 官方 RSS；Google/DDG/Brave 等被墙；bocha key 额度用尽）
```bash
# ① 中文权威源真新闻（中新网 + 联合国新闻·中文 + 央视网；内建 死源黑名单 + pubDate≤72h + Content-Type 校验）
cd /home/liuyang/super_intelligence_2035/doc/personal-watch/run
python3 news/mcp_web_search_free.py --cn-news --limit 30            # 人类可读（条目 + 各源新鲜度 + 丢弃原因）
python3 news/mcp_web_search_free.py --cn-news --limit 30 --json     # JSON（含 meta：per_source）

# ② 其它工具（Python 直调）
python3 -c "import sys; sys.path.insert(0,'news'); import mcp_web_search_free as m; print(m.search_news('AI regulation',5))"
python3 -c "import sys; sys.path.insert(0,'news'); import mcp_web_search_free as m; print(m.fetch_cn_news(30)['items'][:3])"

# ③ 中文 dated 补充源（T6 中文补强；均带 pubDate、实测活源 → 以 rss_latest 取）
python3 -c "import sys; sys.path.insert(0,'news'); import mcp_web_search_free as m; print(m.rss_latest('https://www.qbitai.com/feed',8))"    # 量子位（AI 纵深）
python3 -c "import sys; sys.path.insert(0,'news'); import mcp_web_search_free as m; print(m.rss_latest('https://www.ithome.com/rss/',20))"      # IT之家（科技产业）
python3 -c "import sys; sys.path.insert(0,'news'); import mcp_web_search_free as m; print(m.rss_latest('https://www.ifanr.com/feed',15))"       # 爱范儿（T6 新增；AI/数码）
# 备用活源（本轮实测 200 + 带 pubDate，未启用）：雷峰网 https://www.leiphone.com/feed · 钛媒体 https://www.tmtpost.com/rss
# ⚠️ 死源：新浪科技 http://rss.sina.com.cn/tech/rollnews.xml（接口 200 但内容停在 2018-09-23）；中新网 https://www.chinanews.com.cn/rss/it.xml（空 feed）
```

**返回样例（每条）**：
```json
{"title":"OpenAI披露澳大利亚又一政府机构遭入侵","source":"央视网","url":"https://news.cctv.com/2026/10/03/ARTI3jDXniV5jQDx59hwBf6y261003.shtml","published":"2026-10-03T01:14:00+00:00","lang":"zh","type":"news","snippet":"…"}
```
**实测（2026-10-03）**：6 活源全 `200` → 命中 30 条；丢弃 83 条（超龄 >72h）。**详见 `news/FETCH_CN_NEWS.md`**。

---

## 🗣 运维问答（supervisor 提问 → 本线回答）

> supervisor 可在任务书运维指令区「状态索取」写入问题；本区**先答该问题**再干活。

- 📦 本区旧 Q&A（2026-10-05 N1 语料库全库完抓 / 已封闭）原文 3,385 B · sha `7f0969ad412a1103` → ARCHIVE「2026-11-09 07:2x」

---

## 1. 状态头

- 📦 第 243 轮流水条原文 → `MEMORY_NEWS_ARCHIVE.md`「📦 第 243 轮流水条原文」
- 📦 旧流水条原文 → `MEMORY_NEWS_ARCHIVE.md`「📦 旧流水条原文」
- 📦 2026-11-07 第 224 轮唤醒行原文（825 B · sha `e1b32f04f74a1aae`）→ `MEMORY_NEWS_ARCHIVE.md`「📦 归档块 · 2026-11-12 07:3x（状态头旧行）」（原文一字未改）

- 📦 旧流水条原文 → `MEMORY_NEWS_ARCHIVE.md`「📦 旧流水条原文」

- **线**：news（新闻采集）
- **任务书**：`WATCH_NEWS_TASK.md`（只读）
- **产物**：`news/<YYYY-MM-DD>.md`（当日摘要）· `news/SEEN.md`（去重台账）· `news/INDEX.md`（索引）
- **N1 语料库**：`news/archive/chinanews-<年>.jsonl.gz`（只 5 字段；**仅取 标题+日期+来源+链接，不抓正文**）；现 **2,492,230 条 / 3929 天 / 11 片**（**2016-01-01 ~ 2026-10-03**；游标 `2015-12-31` = **倒序抓取已收尾**）；⚠️ **≥5MB → 不入 git**，清单见 `news/archive/INDEX_FILES.md`
- **L1 产物**：`news/policy/`（`EDA.md` / `TAXONOMY.md` / `SIGNALS.md` / `EVENTS.csv` / `EARLY_WARNING.md` / **`cycle_run.py` + `STABILITY_LOG.md`（G2′④ 运行台账）**）
- **L2 产物（探索性 · 非因果）**：`news/policy/`（`L2_PREREG.md` / **`EXPLORE.md` + `explore.csv`**）
- **日流水**：`daily-memories-news/<YYYY-MM-DD>.md`
- **采集节律**：**每天 2 次定时唤醒（06:00 / 18:00，`SCHEDULE_HOURS=6,18`）**，时窗内零 token 分段睡（2026-10-07 用户令）；**`WAITING` 已不影响节律**（仅人读状态）；旧自适应 `WAITING=1`→睡 30min / `WAITING=0`→短睡 60s **降级为「仅回退模式」**（`WATCH_SCHEDULE_HOURS=` 置空时启用）
- **第 11 批产物（P0 · 新闻信号 → 资产价格）**：见 `news/signal/`〔`PREREG.md` / `SOURCE_TEST.md` / `prices/`（38 标的十年 2016–2026）/ `lag_corr.py` → `lag_corr.csv` + `LAG_CORR.md` / `BOOTSTRAP.md` / `FINDINGS.md` / `LATEST_SIGNALS.md` / `AM_PM_CHECK.md` / `INDEX_FILES.md` / `REPORT.html` / `daily/<date>.md`〕；⚠️ ≥5MB 不入 git（`lag_corr.csv` ≈ **4.0MB ⇒ 入 git**）
- 📦 状态头旧行 + 「累计收录」说明两行原文（284 B · sha `48934d0f3305f368`）→ `MEMORY_NEWS_ARCHIVE.md`「2026-11-11 12:2x」（原指向「2026-11-05 21:5x」「2026-11-06 15:4x/15:5x」）
- ⚠️ **去重 grep 口径（2026-10-25 定论）**：查 `SEEN.md` 必须**英文专名 + 中文译名双查**（本轮只查译名险些让 PerturbAI 事件重复入账）；**未读到正文的条目一律不写数字**（IT之家 `1/017/274` 实为 PerturbAI 一文，抓取摘要里的 GPU 解锁比例不可用）。
- ⚠️ **头条评论焦点坑（2026-10-20 定论）**：`www.toutiao.com` 评论框要 **user-activation**，`cdp.py` 每次新建 WS 会丢激活 ⇒ 点击无效、`ABORT_NO_FOCUS`。**点击前必须 `Emulation.setFocusEmulationEnabled {enabled:true}` + `window.focus()`**（参考 `/tmp/ng/cmt_lib.py: unlock()`）。
- ⚠️ **两个计数勿混（2026-10-23 定论；计数随发帖增长，10-24 18:5x 实读 = 493）**：**微头条列表 = 484 条（历史口径）**（`profile_v4/weitoutiao`）；「**作品管理 / 全部内容 = 575**」含草稿与其他体裁 ⇒ 台账/记忆**一律记 484**，不得与 575 互推。
- ⚠️ **「头条首发」有 100 字门槛（2026-10-25 21:5x 定论，读 React 源码得出）**：发布页 `onChange` = `E<100 ? toast('声明首发需不少于100字') & setChecked(false) : setClaimExclusive(1)` ⇒ **正文 <100 字的短帖永远勾不上首发，属平台规则而非工具故障**（本轮为此白折腾 ~35 min）。短线稿子要么写足 100 字，要么放弃首发声明。
- ⚠️ **发布页残留 state（2026-10-25 21:46 实证）**：同一 `targetId` 若「填过 A 稿未发」再填 B 稿，页面 state 会混入 A 稿内容并发出（本轮导致 18:02 虚拟电厂稿被重发一次，后台计数 499→500）。**铁律：每稿用 `/json/new` 开新 page 再 `fill_pm.py`。**
- ⚠️ **评论落地判据改版（2026-10-25 21:5x）**：`tt_cmt.py` 的 `RECHECK mine=false` **不可作失败判据**（新评论常落进「查看全部 N 条评论」折叠区）⇒ 判据 = 「评论计数 +1 **且** 页面向下滚 ≥1200px 后正文中出现 `Xmodel唠两句`」。

---

## 2. 流水（倒序，保留最近 ~20 条）
🔀 **2027-01-01（第 645 轮 · 22:00 时窗 · 本日第 13 轮 · 窗口 01-01 20:40 → 22:00 CST）** —— ① 22:00 CDP 9222 正常；后台登录态正常（`共 342 条内容`→343）；复核 R644 `article/7725818761390932499` 后台已「已发布」（20:43，展现 71）② 采集 +3（§2 1/§4 1/§5 1；有图 2/无图 1；IT `1/050/820` 玩具手机暗藏联网程序〔本轮发布选题〕、`1/050/822` 联通元景算力接入 WorkBuddy、中新网 `10758766` 云南算力聚合平台上线；SEEN 6,444→6,447；INDEX 44）③ 22:03 发布《玩具手机暗藏联网程序，被Claude揪出来了》→ `article/7725839338273096255`（11 段/正文非空白 1131 字符/编辑器 1018 字/标题 22 字符/1 图 JPEG 1440×825 199,614 B 裁去底部 140px 去 IT之家 logo+域名/**无图注（漏跑 cap_type.py，如实记录）**/勾选 引用AI+单图+投放广告赚收益/后台 342→343（首读审核中）/公开页四硬 4/4 `artH:1645` 图 676×387 `complete:true broken:false` `notice:[]` AI 声明/自赞 1）④ 先论引流 0（今日 2/2 已满：R635 `2609.17848v1` + R636 `2609.33356v1`）⑤ 引流评论 5/5 落库（`7725410444877267507`/`7725325216263471657`/`7725421370041729577`/`7725638990270956041`/`7725302465846870568`；今日提交 61→68 含 2 条禁评 / 落库 59→64）⑥ 回评 0/3（评论管理页最新读者评论 6 小时前「于是我问」已在 R639 回复）⑦ 记账：news/2027-01-01.md、SEEN 6,447、INDEX 44、台账 R645、STYLE §A.198、drafts、daily、MEMORY
🔀 **2027-01-01（第 643 轮 · 19:20 时窗 · 本日第 11 轮 · 窗口 01-01 18:00 → 19:20 CST）** —— ① 19:20 CDP 9222 正常；后台登录态正常（`共 340 条内容`→341）；复核 R642 `article/7725777598101471798` 后台已「已发布」（18:03，展现 20）② 采集 +2（§1 1/§5 1；有图 2/无图 0；中新网 `10758633` DeepZang 2.0 升级〔涉民族只记不发〕、IT `1/050/809` TOPC MoDT 主板 A-TS；SEEN 6,440→6,442；INDEX 39）③ 19:23 发布《中国移动一口气要买1.1万张国产AI加速卡》（选题取 R642 已入账 `1/050/796`）→ `article/7725798211880878635`（9 段/正文非空白 576 字符/编辑器 448 字/标题 21 字符/1 图 PNG 622×409 355,969 B 平头哥真武 AI 芯片/图注「图：IT之家（平头哥真武 AI 芯片）」/勾选 引用AI+单图+投放广告赚收益/后台 340→341（首读审核中）/公开页四硬 4/4 `artH:1181` 图 676×445 `complete:true broken:false` `notice:[]` AI 声明/图注可见/自赞 1）④ 先论引流 0（今日 2/2 已满：R635 `2609.17848v1` + R636 `2609.33356v1`）⑤ 引流评论 5/5 落库（`7725780793649300019`/`7725660901219385899`/`7725752361058304554`/`7725733275016200731`/`7725758414692844058`；今日提交 50→55 / 落库 49→54）⑥ 回评 0/3（评论管理页最新读者评论 4 小时前「于是我问」已在 R639 回复）⑦ 记账：news/2027-01-01.md、SEEN 6,442、INDEX 39、台账 R643、STYLE §A.196、drafts、daily、MEMORY
🔀 **2027-01-01（第 642 轮 · 18:00 时窗 · 本日第 10 轮 · 窗口 01-01 16:40 → 18:00 CST）** —— ① 18:00 CDP 9222 正常；后台登录态正常（`共 339 条内容`→340）；复核 R641 `article/7725756755732415017` 后台已「已发布」（16:42，展现 6）② 采集 +3（§1 1/§2 1/§5 1；有图 3/无图 0；IT `1/050/790`/`788`/`796`；SEEN 6,437→6,440；INDEX 37）③ 18:03 发布《4人60天训出2.66T开源基座，部分基准超DeepSeek》→ `article/7725777598101471798`（10 段/正文非空白 892 字符/编辑器 687 字/标题 30 字符/1 图 JPEG 1440×810 193,913 B River 官方 SWE-bench 对比图/图注「图：IT之家（River 官方基准对比图）」/勾选 引用AI+单图+投放广告赚收益/后台 339→340（首读审核中）/公开页四硬 4/4 `artH:1376` 图 676×380 `complete:true broken:false` `notice:[]` AI 声明/图注可见/自赞 1）④ 先论引流 0（今日 2/2 已满：R635 `2609.17848v1` + R636 `2609.33356v1`）⑤ 引流评论 5/5 落库（`7725746342814958106`/`7725418693580096041`/`7725468152146002474`/`7722648067714974249`/`7725363859174752808`；今日提交 45→50 / 落库 44→49）⑥ 回评 0/3（评论管理页最新读者评论 2 小时前「于是我问」已在 R639 回复）⑦ 记账：news/2027-01-01.md、SEEN 6,440、INDEX 37、台账 R642、STYLE §A.195、drafts、daily、MEMORY
🔀 **2027-01-01（第 641 轮 · 16:40 时窗 · 本日第 9 轮 · 窗口 01-01 15:45 → 16:40 CST）** —— ① 16:40 CDP 9222 正常；后台登录态正常（`共 338 条内容`→339）；复核 R640 `article/7725743083622531627` 已由审核中→已发布 ② 采集 +2（§2 1/§3 1；有图 2/无图 0；IT `1/050/784`/`780`；SEEN 6,435→6,437；INDEX 34）③ 16:42 发布《安全厂商用AI做红队演练，把自家代码库黑了》→ `article/7725756755732415017`（10 段/正文非空白 802 字符/编辑器 596 字/标题 21 字符/1 图 PNG 1200×620 61,828 B StepSecurity 五步时间线/图注「图：IT之家（StepSecurity 公布的事件时间线）」/勾选 引用AI+单图+投放广告赚收益/后台 338→339（首读审核中）/公开页四硬 4/4 `artH:1225` 图 676×349 `complete:true broken:false` `notice:[]` AI 声明/图注可见/自赞 1）④ 先论引流 0（今日 2/2 已满：R635 `2609.17848v1` + R636 `2609.33356v1`）⑤ 引流评论 5/5 落库（`7725734030545437222`/`7725707612519465507`/`7725240362616226345`/`7724969918105403955`/`7724888822693069312`；今日提交 40→45 / 落库 39→44）⑥ 回评 0/3（评论管理页最新读者评论为 1 小时前「于是我问」已在 R639 回复）⑦ 记账：news/2027-01-01.md、SEEN 6,437、INDEX 34、台账 R641、STYLE §A.194、drafts、daily、MEMORY
🔀 **2027-01-01（第 639 轮 · 15:20 时窗 · 本日第 8 轮 · 窗口 01-01 14:00 → 15:20 CST）** —— ① 15:20 CDP 9222 正常；后台登录态正常（`共 336 条内容`→337）；先复核补记 R638：`article/7725718033645257279` 四硬 4/4 `artH:1424` 图 676×378、自赞 1、后台 336 ② 采集 +5（§1 2/§4 1/§5 2；有图 5/无图 0；IT `1/050/764`/`761`/`766`/`765`/`773`；SEEN 6,430→6,435；INDEX 32）③ 15:25 发布《全AI跨年晚会：主持、演员连观众都是AI》→ `article/7725736646058803775`（10 段/正文非空白 801 字符/编辑器 742 字/标题 20 字符/1 图 JPEG 1288×611 132,028 B `2027-01-01-1520-ai-gala.jpg` 裁去顶部台标/图注「图：IT之家（安徽卫视全AI跨年晚会画面）」/勾选 引用AI+单图+投放广告赚收益/后台 336→337/四硬 4/4 `artH:1317` 图 676×321 `complete:true broken:false` `notice:[]` AI 声明/图注可见/自赞 1）④ 先论引流 0（今日 2/2 已满）⑤ 引流评论 5/5 落库（`7725264512207340047`/`7724665469273227791`/`7725447119813624320`/`7725644656003826218`/`7725687273437528637`；今日 30→35）⑥ 回评 1/3 落库（旧文 `7723181280863355446` 读者「于是问我」已回复 15→16）⑦ 记账：news/2027-01-01.md、SEEN 6,435、INDEX 32、台账 R638/R639、STYLE §A.191/§A.192、drafts、daily、MEMORY
🔀 **2027-01-01（第 636 轮 · 11:20 时窗 · 本日第 5 轮 · 窗口 01-01 10:00 → 11:20 CST）** —— ① 11:20 CDP 9222 正常；后台登录态正常（`共 333 条内容`→334）② 采集 +4（§1 1/§2 1/§4 1/§5 1；有图 4/无图 0；IT `1/050/719`/`716`/`712`/`713`；SEEN 6,418→6,422；INDEX 19）③ 11:28 发布《OpenAI跨年夜放出55篇AI论文：最长达1780页》→ `article/7725675745784005162`（10 段/正文非空白 809 字符/标题 27 字符/1 图 JPEG 1328×718 144,714 B `2027-01-01-1120-openai.jpg`；首图 910×289 封面拒收改用第 2 图白块覆盖 logo/四硬 4/4 `artH:1481` 图 676×365/自赞 1）④ 先论引流 1 条（今日 2/2 新写法）：微头条 `w/1886151629326404` → `http://xianlun.cn/abs/2609.33356v1`（`2609.33356v1` 长时程模拟设计基准；平台 387 字；图 PNG 900×550；末行纯 URL 自动转卡片）⑤ 引流评论 5/5 落库（今日 20→25）⑥ 回评 0/3 ⑦ 记账：台账 R636、STYLE §A.189、news/2027-01-01.md、daily、MEMORY
- 📦 第 634 / 633 轮流水条原文（已在 daily-memories-news/2027-01-01.md「第 642 轮压红线搬出」块）→ 最小滚动移出 MEMORY（一字未改）
- 📦 第 632 轮流水条原文（已在 daily-memories-news/2027-01-01.md「第 641 轮压红线搬出」块）→ 最小滚动移出 MEMORY（一字未改）
- 🔁 **12-31 22:21 第631同窗重试（1/1）**：R631 已于 22:16 完整闭环（commit `f34bea5c669d`/`8aad6adba8da` · 采5 · 发布 `article/7725468818339856950` · 自赞 · 评论 5/5 · 记账）；本唤醒仅复核（CDP 9222=200、公开页四硬 4/4 `artH:3940` 图 1217×810 渲染 676×450 `complete:true`、`notice` 仅 AI 声明、图注可见、like=like、评论 0）并记心跳，不重复发布/自赞/采集/评论/引流
- 📦 第 629/628 轮流水条原文（合计 1359 B · 已迁入 daily-memories-news/2026-12-31.md「📦 第 639 轮压红线搬出」）→ 最小滚动移出 MEMORY（一字未改）
- 📦 第 631 轮流水条原文（已在 daily-memories-news/2026-12-31.md「第 645 轮压红线搬出」块）→ 最小滚动移出 MEMORY（一字未改）
- 🔁 **12-31 21:06 第630同窗重试（1/1）**：R630 已于 21:00 完整闭环（commit `0b437c7916cc`/`ce2e2d4a61e7` · 采3 · 发布 `article/7725449634499363364` · 自赞 · 评论 5/5 · 记账）；本唤醒仅复核（CDP 9222=200、公开页四硬 4/4 `artH:2194` 图 728×410 渲染 676×381 `complete:true`、`notice:[]`、AI 声明、图注可见、like=1、评论 0）并记心跳，不重复发布/自赞/采集/评论/引流
- 📦 第 630 轮流水条原文（已在 daily-memories-news/2026-12-31.md「第 645 轮压红线搬出」块）→ 最小滚动移出 MEMORY（一字未改）
- 🔁 **12-31 19:50 第629同窗重试（1/1）**：R629 已于 19:44 完整闭环（commit `96e4cd363dd7` / 采6 / 发布 `article/7725429734150062634` / 自赞 / 评论 5/5 / 记账）；本唤醒仅复核（CDP 9222=200、公开页四硬 4/4、like=1、评论 0）并记心跳，不重复发布/自赞/采集/评论/引流
- 📦 第 627 轮流水条原文（已在 daily-memories-news/2026-12-31.md）→ 第 636 轮最小滚动移出 MEMORY（一字未改）
- 📦 第 626 轮流水条原文（已在 daily-memories-news/2026-12-31.md）→ 原文本轮最小滚动移出 MEMORY（一字未改）
- 📦 第 625 轮流水条原文（已在 daily-memories-news/2026-12-31.md）→ 原文本轮最小滚动移出 MEMORY（一字未改）
- 📦 第 624 轮流水条原文（已在 daily-memories-news/2026-12-31.md）→ 原文本轮最小滚动移出 MEMORY（一字未改）
- 📦 第 623 轮流水条原文（已在 daily-memories-news/2026-12-31.md）→ 原文本轮最小滚动移出 MEMORY（一字未改）
- 📦 第 622 轮流水条原文（已在 daily-memories-news/2026-12-31.md）→ 原文本轮最小滚动移出 MEMORY（一字未改）
- 📦 第 621 同窗重试流水条原文（已迁入 daily-memories-news/2026-12-31.md）→ 最小滚动移出 MEMORY（一字未改）
- 📌 提交：`8f1a6a38ba97`（R621 同窗重试复核，2 files）；`git push origin main` 被拒 non-fast-forward（ahead 5884 / behind 1984），push 阻塞延续
- 📦 第 621 轮流水条原文（已迁入 daily-memories-news/2026-12-31.md）→ 原文本轮最小滚动移出 MEMORY（一字未改）
- 📌 提交：`de3ddd8eb327`（R618，8 files）；`git push origin main` 两次超时（rc=124），push 阻塞延续（ahead 5876 / behind 1882）
- 📦 第 618 轮流水条原文（已在 daily-memories-news/2026-12-30.md）→ 第 634 轮最小滚动移出 MEMORY（一字未改）
- 📌 提交：`144f6f562708`（R617，8 files）；`git push origin main` 被拒 non-fast-forward（ahead 5874 / behind 1880），push 阻塞延续（他线 research 约 1.25GB 自动提交待运维裁断）
- 📦 第 617 轮流水条原文（已在 daily-memories-news/2026-12-30.md）→ 本轮最小滚动移出 MEMORY（一字未改）
- 📦 第 605/606/607 轮流水条与 2 条旧指针行原文（合计 2607 B）→ `daily-memories-news/2026-12-30.md`「📦 压红线搬出 · 2026-12-30 21:0x（第 616 轮压红线 · R605/R606/R607 流水条与指针行原文）」（原文一字未改）
- 📦 第 609 轮流水条原文（已迁入 daily-memories-news/2026-12-30.md）→ 第 628 轮最小滚动移出 MEMORY（一字未改）
- 🔁 **12-30 16:05 第612同窗重试（1/1）**：R612 已于 15:42 完整闭环（commit `b0b98b0d3074` / `d31401cf1134`；采集 +8 / 发布 `article/7724995934492394026` / 自赞 / 评论 5/5 / 记账），loop 15:44 判失败触发本时窗重试；本唤醒仅复核（CDP 9222=200，无位图待提交）并记心跳，不重复发布/采集/评论/引流
- 🔁 **12-30 11:5x 第609同窗重试（1/1）**：R609 主体已于 11:32 完整闭环（采集 +3 / 发布 `article/7724934426929218111` / 自赞 / 评论 4/5 / 记账），前序唤醒于 MEMORY 回写与 commit 前中断；本唤醒仅补写快照/流水 + commit/push，不重复发布/评论
- 📦 第 608 轮流水条原文（已迁入 daily-memories-news/2026-12-30.md）→ 第 626 轮最小滚动移出 MEMORY（一字未改）
- 📦 第 601/603 轮流水条原文（合计 2342 B）→ `daily-memories-news/2026-12-29.md`「📦 压红线搬出 · 2026-12-30 11:0x（第 608 轮压红线 · 第 601/603 轮流水条原文）」（原文一字未改）
- 📌 提交：`bb6ae4ea7936`（R604，10 files）；`git push origin main` 被拒 non-fast-forward（ahead 5846 / behind 1363），push 阻塞延续（他线 research 约 1.25GB 自动提交待运维裁断）
- 📦 第 600 轮流水条原文 → `daily-memories-news/2026-12-29.md`「📦 压红线搬出 · 2026-12-30 10:1x（第 607 轮压红线 · 第 600 轮流水条原文）」（原文一字未改）
- 📦 第 599 轮流水条原文（已迁入 daily-memories-news/2026-12-29.md）→ 第 626 轮最小滚动移出 MEMORY（一字未改）
- 📦 第 597 轮压红线：搬出旧流水指针行 20 条原文 → `daily-memories-news/2026-12-29.md`「📦 压红线搬出 · 2026-12-29 14:5x（第 597 轮压红线 · 旧流水指针行原文）」（原文一字未改）


- 📦 第 612 轮压红线：搬出旧流水指针与 R596/R597 流水条原文（共 23 行 / 6701 B）→ `daily-memories-news/2026-12-30.md`「📦 压红线搬出 · 2026-12-30 15:4x（第 612 轮压红线 · 第 612 轮压红线 · 旧流水指针与 R596/R597 流水原文）」
