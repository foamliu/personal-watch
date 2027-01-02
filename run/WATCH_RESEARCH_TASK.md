# WATCH_RESEARCH_TASK.md — 观察哨 · research agent 任务书

> 🟥🟥🟥 **用户令 · 2027-01-02（🛑 主线改版 · 最高优先）— 停写日报；主线 =「找论文 → **全文译成中文并上传先论** → 做成视频上传头条」，论文一半最新一半经典；按小时排班**
>
> **用户原话**：「日报不用写了 主要的工作就是找论文翻译做视频上传 这个论文一半最新一半经典 你帮我安排一下时间」
>
> **① 停掉：** `research/daily/<date>.html` 日报 HTML **停写**（`daily/index.html` 也不再更新）；A 轨「每天 5 篇推荐论文」**不再作为交付物**（保留为取料渠道，见 ②）。
>
> **② 新主线（唯一交付物，每天按表走）**：**找论文 → 全文译成中文（整篇论文、不是摘要/介绍）→ 上传先论 → 做视频 → 上头条**。取料**一半最新、一半经典**：
> - ⚠️ **「翻译」= 整篇论文逐节对译成中文 PDF**（`run/skills/xianlun-paper-translate-upload/SKILL.md` 的 §3 逐节对译 → §5 编译 → §6 发布到先论）；**不是**写摘要、不是「译介/介绍文章」、不是只译标题+摘要。交付判据：`/abs/<id>` 200 + `/pdf/<id>` 200 + 线上 MD5 == 本地 MD5 + 页数与 DB 一致。
> - **最新**：arXiv 近 72h（§1 关注领域）；每天换不同论文，不重复（查 `SEEN.md` / `xianlun_papers/LEDGER.md`）。
> - **经典**：领域奠基/高引论文（`research/classic/PAPERS.md` 既有池子 + 必读清单；**不是**恢复 B 轨 +3，只挑「适合做视频」的 1 篇）。
> - **两者交替**：**按小时（模 3）交替**（见 ③ 排班表）⇒ 每天 **4 最新 + 4 经典**（8 个译传时窗的一半）。
>
> **③ 24 小时排班 —— 「模 3 等分」：`小时 % 3` 分三班，各 8 个时窗（正好 1/3）**
>
> - **`%3==0`（00,03,06,09,12,15,18,21）= 🔍 找论文 + ✍️ 全文翻译 → 上传先论**（最新/经典交替：00,06,12,18 最新；03,09,15,21 经典）→ `xianlun_papers/LEDGER.md` +1 行
> - **`%3==1`（01,04,07,10,13,16,19,22）= 🎬 做视频 + 上传头条**（取上一个 `%3==0` 那篇）→ `research/video/out/MANIFEST.md` +1 行
> - **`%3==2`（02,05,08,11,14,17,20,23）= 🐤 X 线**（互动 + 截图发头条）→ 见 ⑦
>
> **流水线**：`00 找论文 → 01 做视频 → 02 X 线`，`03 → 04 → 05` … 一天 8 轮。
>
> **④ 顺延规则（硬性 · 别欠账）**：某时窗没做完（编译不过 / 视频没渲完 / 上传被拦 / X 截图失败）→ **下一轮先接着做完**（先补再做新一轮），不许跳过去；卡住换稿照旧（缺 `.sty` / 编译不过 ⇒ 当轮换下一篇，`0807.3917v1` 直接跳过）。
>
> **⑤ 记账（硬性）**：每轮 `MEMORY_RESEARCH.md` 的「本轮新增」必须写明 `翻译: +N 篇（<arXiv>）` 或 `视频: +1 条（<arXiv> → 头条 <链接>）` 或 `X线: +1 条（@handle → 头条 <链接>）`；没完成写 `0（原因）`。
>
> **⑥ 仍然暂停**：B 轨经典 +3（`classic/PAPERS.md` 不再每日扩写；仅可从中挑片）· 作者网 / 新作者发信（只认用户令恢复）。
>
> **⑦ 🐤 X 线（用户令 · 2027-01-02 · 占 1/3 时窗：`小时 % 3 == 2`）** —— `@liuyangfoam` 已登录（Chrome CDP 9222，cookie 在 `~/.x_cookies.json`）。**完整 SOP 见 `run/research/x_toutiao/SOP.md`（开工先读）**；脚本 `run/research/x_toutiao/scripts/x_tweet_shot.mjs` + `trim_shot.py`。
>
> - **A · 互动**：**follow ≤5/天 · 回复 ≤3/天**；只针对 `AUTHORS.md` 已核验 @handle；每个 handle 只 follow 一次；回复只对作者本人推、不带链接、抗模板化；**遇验证码/限流/429 立即停**；间隔 20~40s 随机。
> - **B · 截图发头条**（每「=2」时窗 1 条，**每天 ≤3 条**）：选作者 → CDP 读推（等 10s，**不要 scroll**）→ 截图（*不要* `captureBeyondViewport`）→ 裁空白 → `read` 目视（🚫二维码/外链）→ 写正文（原文照抄+译文+解读）→ **图注 `图：@handle 的 X（YYYY-MM-DD）`** → **末尾加异议声明** → 发头条（照 news 的 CDP 图文流程）→ 记账。
> - **C · 红线**：只引用作者本人公开推 · 原文照抄不改写 · 🚫 不夸大不曲解 · 🚫 图上无二维码/微信号/外链 · 每日 ≤3 条 · 截图不入 git。

> ---
>
> > 🟥 **用户令 · 2027-01-02（早先·优先级调整）**（**已被上面「主线改版」取代**）：用户原话「修改任务书 调整优先级 暂停「B 轨经典论文 +3」和「作者网/发信」。确保翻译论文（上传先论）和上传视频有结果。」
> > - **仍有效**：**暂停** = `classic/PAPERS.md` B 轨 +3 · `classic/AUTHORS.md` 作者网扩线 · 新作者发信（`RESEARCH_MAIL_SPEC`）· X 账号扩盘 · B 轨 OA/Crossref/S2 查询；**仍做** = 已收到的回信归档 / 中文旁注 / DO_NOT_EMAIL / 回信建档。恢复只认用户令。
> > - **仍有效**：翻译前查 `curl -s -o /dev/null -w "%{http_code}" http://xianlun.cn/abs/<arXiv>v1`；卡住（缺 .sty/编译不过）当轮换下一篇，`0807.3917v1` 直接跳过；视频上传不通 → 记 `BLOCKED: <原因>` 填 MANIFEST「待 news 代发」列；**积压优先** `2612.41332`（成片已交付未发布）。


> 📦 已归档 · 2026-12-27 两块用户令（V7 §07/§09 报告令 / V4 改进报告令，均已交付）→ `WATCH_RESEARCH_TASK_ARCHIVE.md`「归档块 · 2027-01-02」原文


> 🟢 **用户令 · 2026-12-19 — 每日调研论文「译成中文 → 上传先论空间」（最高优先）**
>
> **用户令**：「安排 research 每天调研的论文翻译上传给 xianlun；把本机的 `xianlun-paper-translate-upload` skill 拷贝给它」。
> skill 已入仓：`doc/personal-watch/run/skills/xianlun-paper-translate-upload/`（`SKILL.md` + `scripts/submit_form.py` + `scripts/publish.py`）——**开工前先读 `SKILL.md` 全文**（五条铁律 / 决策树 / 中文适配 / 校验 / 发布 / 验收清单都在里面）。
>
> - **每天 ≥1 篇**：当日 A 轨调研论文里挑一篇（优先与本书/在研方向相关、且有明确许可者）**译成中文 PDF 并发布到先论空间**（`identifier` = arXiv 号，如 `2612.27211v1`）；有余力可多篇。
> - **先查重，不重译**：`curl -s -o /dev/null -w "%{http_code}" http://xianlun.cn/abs/<arXiv>v1`（200 即已在站上）+ 查 `xianlun_papers/LEDGER.md`；重复的直接跳过、换下一篇。
> - **红线照 `SKILL.md`**：模版照旧（`\documentclass`/`.cls/.sty/.bst` 一字不动）、只加中文排版块、作者名保留英文原名、**无授权不发布**、口令只走环境变量 `XIANLUN_PASSWORD`（🚫 不写入任何文件/日志/git）。
> - **发布走脚本**：站上无此条 → `scripts/submit_form.py`（网页表单首发）；已有条目换版 → `scripts/publish.py`。编译在服务器 xelatex 做（TeX Live 2023；样例见 `xianlun_papers/1710.10903/NOTES_ZH.md` 与 `site_patch_2026-12-19/README.md`）。
> - **工作目录**：`/home/liuyang/xianlun_work/<arXiv-id>/`（每篇 ≤200MB，出稿后清掉中间物）；出稿后 **`xianlun_papers/LEDGER.md` 加一行**（日期 | arXiv | 标题 | 许可 | 页数 | MD5 | 链接 | 备注），并在 `research/<date>.md` / 日报里记一行「中文版：`<url>`」。
> - **交付判据**：`/abs/<id>` 200、`/pdf/<id>` 200、线上 MD5 == 本地 MD5、页数与 DB 一致（SKILL §7 验收清单逐项过）。
> - **口令与依赖**：`export XIANLUN_PASSWORD=$(cat ~/.xianlun_password)`（服务器 600 文件，🚫 不入库/不进日志）；服务器 `python3` 已装 `requests` + `paramiko`，直接在服务器跑 `scripts/*.py` 即可。



> 📦 **已删（2027-01-02 起废止）**：用户令 2026-11-14「作者请教信」+ 2026-11-11「经典论文 50% + 作者互动 + X 账号跟踪」两块原文已从本文件与 ARCHIVE 删除，**不再执行**；原文见 git 历史。恢复只认用户令。


---

## 🔧 运维指令区（OPERATOR NOTES）— 每次唤醒必须先读本区

### 🟢 用户令 · 2026-12-20（🎬 **每天做 1 条论文视频 → 上传头条视频（简介带 xianlun 论文链接）**）· 用户直令 · 最高优先

> **用户原话**：「1. 把 paper2video 总结成 skill 给到 research 2. 把这个视频给到 research 3. 安排 research 每天遵循 skill 转一个视频，上传头条视频，简介带上 xianlun 的论文链接 4. 视频长度 2–3min 即可 不必严格 120s」

**① skill 已入仓**：`run/skills/paper2video/`（`SKILL.md` + `scripts/`（env_check / new_project / 01_tts / 02_make_midi / 03_assemble / 04_review / run_all）+ `web/` 公用引擎 + `examples/2612_26095/` 完整参考实现）。**开工前先读 `SKILL.md` 全文**（铁律 / 文案规范 / 时间轴机制 / 图元速查 / 自审判据 / 上传口径都在里面）。
**② 参考成片已入库**：`research/video/out/2026-12-20_2612.26095.mp4`（119.8s · 1920×1080 · 30fps · 9.24MB）+ 口播稿 `research/video/scripts/2612.26095.md` + 台账 `research/video/out/MANIFEST.md` —— **照它的格式做**。

**每天 1 条，按下面 6 步走（做完当轮做满，别留碎活）：**

1. **选片**：**取上一个「小时%3==0」时窗译好的那篇**（见文首 2027-01-02 模 3 排班；不再「从当日 A 轨 5 篇里挑」）。**硬前置**：该论文的 xianlun 中文版必须已在站上 ——
   `curl -s -o /dev/null -w "%{http_code}" http://xianlun.cn/abs/<arXiv>v1` == **200**。
   不是 200 → **先按 `run/skills/xianlun-paper-translate-upload/SKILL.md` 全文翻译并上传**；当天来不及 → 从「近 7 天已全文翻译但还没做过视频」的池子里挑 1 篇（在 `MANIFEST.md` 注明「顺延」）。
2. **做视频（2–3 分钟，不必卡 120s）**：照 `run/skills/paper2video/SKILL.md`：
   `new_project.py --dest research/video/projects/<YYYY-MM-DD>_<arXiv>` → 改 `spec.py`（文案）+ `web/scene1..5.js`（画面）→ `run_all.py --project <dir>`。
   时长口径 **120–180s**（`spec.TARGET_MIN/MAX` 自动配平；别硬塞成 120s）。风格：深色底 + 双色语义 + 缓动动画 + 中文字幕 + 轻配乐（3b1b 风）。
   🚫 不盗用论文原图（全自绘）；数字必须能追到论文原文（写进口播稿「复现/核验清单」）；示意图标「示意」；明标「论文解读 · 非官方 · 非结论」。
3. **自审**：`out/review/review.md` 逐项过 SKILL §8（分辨率/时长 120–180s/无削波/无黑帧/字幕在画）。
4. **上传头条视频**：走 `mp.toutiao.com` **视频发布**（用已登录账号的 Chrome CDP `127.0.0.1:9222`，先 `curl -s http://127.0.0.1:9222/json/version` 自检；🚫 cookie/口令零入库）。
   - 标题 ≤30 字、钩子式、**不夸大**；封面抽成片 1 帧（🚫 水印/二维码/外链）；勾选「引用 AI」声明。
   - **简介必须带 xianlun 论文链接**：`http://xianlun.cn/abs/<arXiv>`（纯文本）。被拦 → 降级 `xianlun.cn/abs/<arXiv>` → 仍拦 →「先论空间 xianlun.cn，论文编号 <arXiv>」；实测写进 `news/toutiao/STYLE.md`「先论引流实测」节。
   - **入口不通 / 账号未登录 / 被限流** → 记 `BLOCKED: <原因>`，把「成片路径 + 标题 + 简介」填到 `MANIFEST.md` 的「待 news 代发」列 → 交 news 下一轮代发（同轮在 daily-memories 记一行）。
5. **记账**：`research/video/out/<YYYY-MM-DD>_<arXiv>.mp4`（≤20MB 可 `git add -f` 入库；>20MB 只入 MANIFEST 外链）+ `MANIFEST.md` 增 1 行（日期/arXiv/时长/大小/MD5/头条链接/状态）+ `research/video/scripts/<arXiv>.md` + `MEMORY_RESEARCH.md` 1 行。（**日报 `research/daily/<date>.html` 已停写**，不再写。）
6. **节律与停止**：**按 24 时窗排班 —— 「小时 % 3 == 1」的 8 个时窗（01/04/07/10/13/16/19/22）各 1 条**（详见文首「用户令 · 2027-01-02 模 3 排班」）；**停 / 改频 / 改口径只认用户令**。
   - 若本机（Linux 服务器）缺 node/Chrome 无法渲染 → 先跑 `env_check.py` 按提示装（`apt install nodejs npm chromium ffmpeg fluidsynth fluid-soundfont-gm fonts-noto-cjk`；`pip install pillow numpy mido edge-tts`；`cd web && npm i puppeteer-core`）；
     实在装不了 → 只写 `spec.py` + `web/scene*.js` + 口播稿，把项目目录放进 `research/video/projects/`，在 `MANIFEST.md` 标「**待 supervisor 本机代渲**」（Windows 本机工具链已验证），**不空转**。
   - edge-tts 需联网：服务器上必要时 `export HTTPS_PROXY=http://127.0.0.1:7897`。

> 📌 体积提示：本任务书已 >40KB 红线 → 本线按 §5 自行把最老的已闭合块滚进 `WATCH_RESEARCH_TASK_ARCHIVE.md`（留 1 行指针）。

### 🟥 用户令 · 2026-12-19（唤醒 1h 一次 + 回信论文中文版 / 中文旁注） · 用户直令 · 最高优先

> 🚫 **「每日发信上限×3」「发信前置」「拒绝名单」已于 2027-01-02 废止（发信暂停）** —— 原条款已从本块删除，只认用户令恢复（见文首 🟥🟥 用户令）。下列条款仍有效。

> **逐条照做。**

1. **唤醒节律 = 每 1 小时**（原每 3 小时 × 8 次/天 → 现在 **24 时窗/天**：`0,1,2,...,23`）。
   `watch_research_loop.sh` 的 `SCHEDULE_HOURS` 已改（运维已部署）。▶ 每轮**当轮做满**，别留碎活。
4. **实质回信的作者 -> 确保其论文已翻译成中文版并上传 `http://xianlun.cn/`**
   （站点 identifier 用 arXiv 编号，如 `2612.27211v1`；翻译/上 Traditional 流程见 `xianlun_papers/` 台账 `LEDGER.md` ＋ `xianlun_papers/site_patch_2026-12-19/README.md`）。
5. **把中文的问题与回复（可适当整理/简化）以折叠旁注置于正文右侧**：
   **摘要页** `http://xianlun.cn/abs/<identifier>` 的**右栏「讨论」**（在「本页操作」下、「同分类最新」上）已显示折叠面板（`kind=question` → 标题「问题」+ bullet；`kind=reply` → 「作者回复（姓名，机构）」）。⚠️ `/pdf/<identifier>` 保持**直接返回 PDF**（勿改）。
   写入方法：向站点 DB `wenyuan.sqlite3` 的 **`paper_notes`** 表插行（`identifier, kind='question'|'reply', lang='zh', anchor, title, body, author, source, sort_order`）—— 见 `site_patch_2026-12-19/README.md`。
   ▶ 每篇：一个问题旁注（`kind=question`）+ 一个回复旁注（`kind=reply`，中文翻译可整理/简化）。
6. **回信建档**：每封回信继续落 `research/mail/replies/<ID>.md`；`婉拒/拒绝类的当轮写入`DO_NOT_EMAIL.md`。

### 🔴 用户令 · 2026-11-07 10:50（出口变更 + 6 线联动）· 用户直令 · 最高优先

> 用户原话：「把 research 的出口，从给 paul.liu@cxmt.com 发邮件，改成生成论文观察日报 HTML；并在 pretrain/vision/harness/data/zhulong/designflow 的任务书中常驻一个指向 research 日报的路径链接。」

**① 出口**：🚫 停止一切「每日论文日报」邮件（含分包）；⚠️ **2027-01-02 起日报 HTML 停写** —— 出口改为「**全文翻译论文 → 先论** + 论文视频 → 头条」，本条原「唯一出口 = `research/daily/<YYYY-MM-DD>.html` + `daily/index.html`」**已废止**。（作者请教信另走 `RESEARCH_MAIL_SPEC.md`，其发信已于 2027-01-02 暂停 — 见文首。）

**② 6 线联动**：⚠️ **已随日报停写而废止**（原「每期日报必含 6 线建议」不再要求）。下表留作参考（各线任务书与关注点）：

| 线 | 任务书 | 关注点 |
|:--|:--|:--|
| pretrain | `BaiZe-ISEDA2027/run/BAIZE_PRETRAIN_2B_TASK.md` | 训练稳定性、WSD、长上下文、评测口径 |
| vision | `BaiZe-ISEDA2027/run/BAIZE_VISION_TASK.md` | 视觉编码器、图文对、RL |
| harness | `BaiZe-ISEDA2027/run/BAIZE_HARNESS_TASK.md` | 评测框架、判分、agent 能力 |
| data | `BaiZe-ISEDA2027/run/BAIZE_DATA_TASK.md` | 数据配比、去污染、代码语料质量筛 |
| zhulong | `ZhuLong_DAC2027/run/ZHULONG_TASK.md` | 消融实验设计、thinking/语言轴、成本口径 |
| designflow | `ZhuLong_DAC2027/benchmark/BAIZE_DESIGNFLOW_BENCH_TASK*.md` | 造题、L1-L5 保真度、判分可验证性 |

**③ 每轮做法**：`git pull` → 读 6 份任务书最新块 + 各线 MEMORY 顶部（各 30 行）→ 列出各线阻塞 → 检索/筛选时**按线建档**（一篇可服务多线，写清映射）→ 建议必须可落地（命令/实验设计/预注册判据；🚫 只写「值得关注」）→ 收尾（HTML + index + 心跳 + commit `research daily:`）。

**④ 验收**：6 线齐全；`index.html` 当日行与实际篇数一致；无新增邮件日志；每期 ≥2 条可执行建议。


### 📋 禁令总表 · 2026-11-11（**唯一权威索引** · 冲突以本表为准）

> 历史上禁令散落在 10+ 个批次块里，条条框框互相叠压。**自 2026-11-11 起，只有下表 10 条有效**；下表未列的一律**已失效**，不必执行（原文保留仅作考古）。

| # | 禁令 | 作用域 | 说明 |
|:--|:--|:--|:--|
| 1 | 🚫 不伪造：不编造论文/数字/收录记录 | 全局 | 搜不到就写「未找到」 |
| 2 | 🚫 `200 ≠ 有料`：必须校验 `Content-Type: XML` + 真实 `published` | 采集 | news 线血的教训 |
| 3 | 🚫 不泄密 / 不绕过验证实名风控 | 全局 | |
| 4 | 🚫 不覆盖他线产物；不 `git add -A`（只加本线文件） | 全局 | 共享工作副本 |
| 5 | 🚫 单文件 ≥5MB 不走 git | 全局 | 走网盘，无网盘则不传 |
| 6 | 🚫 正文/快照/流水不出现 `WAITING:` 开头的行 | 全局 | 会误触发 loop 长睡 |
| 7 | 🚫 **不给出处 = 盗用**；给出处 = 引用，合法可用 | 内容 | **判据见下节**，这是唯一图片/内容来源规则 |
| 8 | 🚫 不夸大（「SOTA/颠覆/突破」须指到原文出处）；不曲解论文 | 内容 | |
| 9 | 🚫 不整篇转载（摘要自写 1–2 句，只给链接） | 内容 | |
| 10 | 🚫 不把推测写成事实（判断须标「我们的观察」） | 内容 | |

**已失效（不必再执行）**：
- ~~「🚫 不盗用论文原图（须自绘）」~~ → 已被第 7 条取代（给出处即可用）
- ~~「本批不做：不新增归档/回溯」~~、「⏸ 旧代存档暂停」→ 现按 40KB 体积红线最小滚动
- ~~「🚫 不动 loop 脚本 / 不空跑」~~ → 保留为习惯建议，不再作为禁令计数
- ~~「额度：每天 5 篇，不多不少」~~ → 改为**目标 5 篇**，合格不足可少收并说明（见 §0.1）

### 📐 「引用 vs 盗用」判据（2026-11-11 用户令 · 唯一标准）

> 用户原话：「什么叫\"盗用\"，怎么把它跟\"引用\"区分。**给出处就是引用，不给才是盗用。**」

**一句话：给出处 = 引用 = 合法；不给处 = 盗用 = 违规。**

| 场景 | 正确做法（=引用） | 违规做法（=盗用） |
|:--|:--|:--|
| 用论文的图 | 图下注「图：张三 et al., *Title*, arXiv 2611.xxxxx」 | 直接贴图不写出处 |
| 用论文的数字 | 注明「据 arXiv 2611.xxxxx」 | 写成自己测的 |
| 用论文的观点 | 「该论文提出…」 | 改写成「我们认为…」 |
| 视频画面 | 用论文原图 + 标注，或自绘 + 标注\"示意\" | 用原图当自家原创 |

**实操三件套**（满足即合法，无需授权、无需自绘）：
1. **标出处**：`图：<第一作者> et al., <标题简称>, arXiv <ID>`
2. **不改内容**：可缩放、可加箭头/框选标注，但不篡改数据或结论
3. **不冒充原创**：不加自家水印当自己的作品

**适用范围**：日报 / news_ready 配图 / 视频分镜 / 成片，**全部一视同仁**。


> 本节由 supervisor 通过 git 修改，用于远程派活 / 改优先级 / 索取状态 / 暂停。
> agent 禁止修改本节。本节为「无」时，按下方默认顺序自主推进。

> 📦 已归档 · 2026-10-15「`pkill` 自匹配误杀 -> 重启补跑 + 防坑」块 -> `WATCH_RESEARCH_TASK_ARCHIVE.md`「归档 · 2026-11-07 瘦身」。要点：`pkill -f 'arxiv.org/pdf'` 会匹配自身 shell（本轮 exit 143 作废），必须用 `pkill -f '[a]rxiv.org/pdf'` 或先 `pgrep -af` 看清 PID 再 kill；PDF 须重下并校验 `%PDF-` 头 + `pdftotext` 可解析。

> 📦 已归档 · 2026-10-12/10-11 三块运维指令（作者信 免审直发 / 作者信语言 / 开启沟通权限）→ `WATCH_RESEARCH_TASK_ARCHIVE.md`「归档块 · 2027-01-02」；权威口径已落 `RESEARCH_MAIL_SPEC.md` §2/§4


---


### 📦 归档指针 · 2026-10-09「第 5 批：论文两分钟分镜脚本」· 现行：`research/video/SCENES/MM_DD.html` 仍按原规范（自包含/零外链/五段时间轴 钩子→问题→方法→结果→展望）。**「V3 生成视频冻结」已被「用户令 · 2026-12-20」取代：视频照 `run/skills/paper2video/` 每天做 1 条并上传头条。**原文见 `WATCH_RESEARCH_TASK_ARCHIVE.md`「归档块 · 2026-11-11」。

### 🆕 运维指令 · 2026-11-11（给 news 供料：`news_ready` 标记）· 用户令 · 最高优先

**背景**：research 与 news 两条线此前平行，news 从未引用过 research 产出。现打通：**「科普」类条目就地产出一条 `news_ready` 块**，供 news 直接取用（写进 `research/<date>.md`；日报 HTML 已停写）。（另一类供料 `voice_ready` 见文首 §5。）

**① 产出（只针对「科普」类，借鉴类不产）** —— 在论文条目后加折叠块：

```html
<details class=\"news-ready\">
<summary>📰 news_ready · 可发头条</summary>
<ul>
  <li><b>大众标题</b>：≤30 字，口语、有钩子、不夸大，不用「颠覆/炸裂」</li>
  <li><b>一句话事实</b>：谁 + 做了什么 + 关键数字（≤60 字）</li>
  <li><b>可用数字</b>：逐条列 `数字 → 原文出处（PDF 页码/表格）`</li>
  <li><b>配图</b>：论文内可用图 1 张（Figure N + 说明 + 原 PDF 页码）</li>
  <li><b>一手信源</b>：机构 + 作者（前 3）+ arXiv abs 链接</li>
  <li><b>话题点</b>：为什么大众会关心（1 句）</li>
  <li><b>不适合发的理由</b>（若有）</li>
</ul>
</details>
```

**② 筛选四问**（任一不过就不标，并写明理由）：
① 大众能懂吗（非本行读者能否一句话接住）② 有事件点吗（发布/突破/首次/开源，纯方法改进不算）③ 数字站得住吗（能否指到 PDF 具体位置）④ 配图可用吗（无图可标但注明）

**③ 上限**：每期 ≤2 条；当天全不适合就写 0 条并说明原因，🚫 不许硬凑。

**④ 口径**：所有数字标「论文作者自报，未复现」；🚫 不改写原题（大众标题只是给 news 的建议）；🚫 不代替 news 做发布判断。

**⑤ 位置**：写在当日 `research/<date>.md`（台账）内（**日报 HTML 已停写** ⇒ 不再写 `daily/<date>.html`；`daily/index.html` 也不再更）。


### 🎯 A 轨规范 · 取料（找论文）· 每轮先读

> ⚠️ **2027-01-02 用户令：`research/daily/*.html` 日报 HTML 已停写**（`daily/index.html` 不再更新）。本节只留「找论文」的取料判据，不再要求出日报。
>
> - **每天找 8 篇**（排班：`小时 % 3 == 0` 的 8 个时窗 00/03/06/09/12/15/18/21 各 1 篇；最新/经典交替：00,06,12,18 = 最新，03,09,15,21 = 经典）。
> - **一半最新、一半经典**：**最新** = arXiv 近 72h（§1 关注领域）；**经典** = `research/classic/PAPERS.md` 既有池子（代表作/高引/奠基，适合做科普视频的优先）。
> - 每篇须实测证据：`HTTP 200` + `Content-Type: XML` + 有 `published`（铁律「`200 ≠ 有料`」）；🚫 拿不到即换。
> - 去重：与 `SEEN.md` / `papers.jsonl` / `xianlun_papers/LEDGER.md` / `research/video/out/MANIFEST.md` 不重复（同一 arXiv ID 只做一次）。
> - 选中即入 `research/<YYYY-MM-DD>.md`（§3 格式，作为台账，非日报 HTML）。
> 口径护栏：🚫 不得写「已验证结论 / 可复现收益 / SOTA 已证」；🚫 不夸大（用「SOTA/首次/颠覆」须指到原文出处）；标题与摘要不得曲解原文。
> 铁律：arXiv 限速 ≥3s · 每轮自己 `commit+push`（心跳 / 提交推送 / `git status -sb` 自检）。
> 🚫 不动 loop 脚本 · 🚫 不自动发邮件（作者信除外，另见专门令）。


### 📦 归档指针 · 2026-10-07「唤醒节律」· **现行已被 2026-12-19 用户令取代 = 每小时唤醒 24 时窗**（见「当前指令 · 采集节律」）；`WAITING` 不影响节律；每轮做满 + 自己 commit&push。原文见 ARCHIVE「归档块 · 2026-11-11」
### 📦 归档指针 · 2026-10-06「agent 归档 MEMORY + 任务书」已暂停 —— 原文见 ARCHIVE「归档块 · 2026-11-14」；现行口径 = 只做体积最小滚动。


### 🧭 运维规程 · 2026-10-06（【每轮唤醒必须自己 commit+push】 —— 不许依赖 loop 兜底）· 常驻

> 用户指令（2026-10-06）：与 BaiZe 四线同口径 —— 每条线每次唤醒都要推送。本线此前无此硬规则（靠 loop 兜底）⇒ 自本轮起作废「靠兜底」口径。
> 为什么：supervisor 只能靠 git 判断你是死是活 —— 2026-10-06 data 线心跳文件近 2h 未更新，被误判成卡死并上机排查。🚫「loop 每 N 小时兜底」不再作为交付保障，只是保险丝。
> 每轮唤醒结束前，按顺序做完这 4 件事，再置 `WAITING` / 去睡：
> 1. 写心跳：更新 `run/MEMORY_RESEARCH.md` 顶部「进度快照」+ 追加 1 行本轮流水（`[HH:MM] 干了什么 + 关键原始输出 1–2 行`）。
> 2. 写日报：`run/daily-memories-research/<YYYY-MM-DD>.md` 追加本轮（当天文件必须建）。
> 3. 自己提交 + 推送（🚫 不许等 loop 兜底）：`git pull --rebase --autostash` → `git add -- run/MEMORY_RESEARCH.md run/WATCH_RESEARCH_TASK.md run/daily-memories-research run/research` → `git commit -m \"research <轮次>: <一句话>\"` → `git push origin main`。🚫 绝不用 `git add -A`（共享工作副本，会卷入别线在途文件）。
> 4. 闭环自检：`git status -sb` ⇒ 无 ahead / 无 behind。push 失败（Forbidden / 网络）重试 1 次；仍失败 ⇒ 把报错原文写进心跳，下轮第一件事补推。
> ⏱️ 判死判据（硬）：① `/tmp/watch_research_loop.hb` 超 30min 未刷新 = loop 卡死（零 token 存活标记，与提交无关）；② 连续 >2 个时窗无提交 = 本线卡死（那才要查 cline / 额度 / 网络）。


### 📦 归档指针 · 2026-10-03（第 3 批「两大目的 + 视频线」）· 原文已搬 `WATCH_RESEARCH_TASK_ARCHIVE.md`「归档块 · 2026-11-11」
### 📦 归档指针 · 2026-10-03（第 2 批 TOP-K 精选排序 + 第 1 批 已实测取源清单）— 已闭合，压红线时原文搬出

> 两块原文已归档 → `run/WATCH_RESEARCH_TASK_ARCHIVE.md`（归档批次 1 · 2026-10-13）：① 第 2 批「TOP-K 精选排序（窗口 ≤30d）」= 已执行完毕（产出 `TOP_K.md`/`TOP_K.jsonl`；强化并入「第 3 批 A 节」）；② 第 1 批「已实测取源清单 + 3 个陷阱」= ✅ 已执行留档。现行口径：取源/限速见「建线首启」块 + §1/§2/§4。

### 📦 归档指针 · 2026-10-03「建线首启：打通 arXiv API」· 基础要求已落在 §0.1 入账判据 / §2 采集 SOP / §3 输出格式。原文见 `WATCH_RESEARCH_TASK_ARCHIVE.md`「归档块 · 2026-11-11」。

## 📊 当前指令

| 项 | 当前值 |
|:---|:---|
| 当前指令 | **主线 = 找论文 → 全文译成中文 → 上传先论 → 做视频 → 上传头条 → X 线**（24 时窗**模 3 等分**：`%3==0` 找论文+翻译 · `%3==1` 做视频 · `%3==2` X 线；见文首「用户令 · 2027-01-02 模 3 排班」）。取料**一半最新、一半经典**。**日报 HTML 已停写**。 |
| 优先级覆盖 | **P0（2027-01-02 起）**：① **全文翻译论文 → 上传先论** ② 论文视频 → 上传头条（`2612.41332` 积压先发）③ **X 线**（互动 + 截图发头条，见 `research/x_toutiao/SOP.md`）—— 三班各 8 时窗。<br>**停写**：`research/daily/*.html`、`daily/index.html`。<br>**已暂停**：B 轨经典论文 +3 / 作者网 / 新作者发信（只认用户令恢复）。<br>⚠️ 「借鉴」看相关，「科普」看大众能否看懂，两口径不得混用。 |
| 状态索取 | `<无>`（若 supervisor 写入具体问题，本轮先答该问题再干活，答案写进 `MEMORY_RESEARCH.md` 顶部「运维问答」区） |
| 暂停标志 | `<无>`（若写入 `STOP`，本轮只更新记忆、不做任何动作，然后退出） |
| 采集节律 | ⏰ **每小时唤醒：每天 24 时窗（`SCHEDULE_HOURS=0..23`，2026-12-19 用户令）**；时窗内零 token 分段睡。⚠️ `WAITING` 已不影响唤醒节律（仅人读状态）；每轮当轮做满。回退旧自适应：`WATCH_SCHEDULE_HOURS=` 置空 |

---

## 📊 进度快照（每次唤醒必须更新，供 supervisor 远程巡检）

> 固定格式写在 `MEMORY_RESEARCH.md` 最顶部，便于一条命令读到全局状态。

```
PHASE:        <当前阶段：arxiv_bootstrap / 常态采集>
已完成:       <阶段清单>
当前动作:     <本次唤醒在做什么>
下一步:       <下次唤醒要做什么>
本轮新增:     <n> 篇（领域数：m）
阻塞:         <无 / 具体阻塞 + 需要 supervisor 做什么>
ERROR_COUNT:  <n>
```

⚠️ `WAITING` 只写在 `MEMORY_RESEARCH.md` 的顶部单独一行
（`watch_research_loop.sh` 用 `^WAITING:[[:space:]]*1` 匹配它来决定睡眠时长）。
绝不要在正文、快照或流水里再出现以 `WAITING:` 开头的行 —— 否则会误触发长睡。

> 💓 心跳（2026-10-05 新增，硬性）：每轮唤醒必须向 `daily-memories-research/<YYYY-MM-DD>.md` 追加一行：
> ```
> [HH:MM] wake | PHASE=<当前阶段> | 本轮=<做了什么 / 0 变更>
> ```
> 目的：让 supervisor 从 git 端就能区分「在跑长任务」与「已经停了」。
> ⚠️ 即使用户没让做任何事、本轮 0 变更，这一行也必须写（它是\"存活证明\"，不是产出）。

supervisor 巡检方式：`git pull` 读 `MEMORY_RESEARCH.md` 顶部 + `research/` 下最新日报即可，不需要登录服务器。

---

## 0. 任务概述

本线的两大目的（用户 2026-10-03 明确）：

| # | 目的 | 服务对象 | 选题口径 | 产物 |
|:--|:--|:--|:--|:--|
| 1 | 找与 BaiZe / ZhuLong 有关的前沿研究，以资借鉴 | 在研工作（刘杨 = 长鑫存储 AI 研究院） | 看与我们在研工作的相关性（含半导体/EDA/存储视角） | `TOP_K.*` + `TAKEAWAYS.md` |
| 2 | 找有潜力的论文 → 做《两分钟论文》科普视频 → 发 B站/抖音 → 涨粉变现 | 公众/粉丝 | 看大众能不能懂 + 有没有传播力（可以与我们无关） | `video/SHORTLIST.md` + `video/scripts/*.md`（+ 后续视频） |

> ⚠️ 两个目的口径不同，选题必须分开（勿混，参照 news 线\"口径分开\"的教训）。

通用目的：为《超级智能2035》（作者刘杨/Foam）提供一手论文与科普素材；只搬运事实 + 忠实摘要，不生产观点。

产出（按用途分目录）：
- 日报/台账（原有）：`research/<YYYY-MM-DD>.md` · `SEEN.md`（主键 arXiv ID）· `INDEX.md` · `papers.jsonl` · `ARXIV_API.md`；
- 借鉴（目的 1）：`research/TOP_K.md` · `TOP_K.jsonl` · `TAKEAWAYS.md`；
- 科普视频（目的 2）：`research/video/SHORTLIST.md` · `research/video/scripts/<arXiv_ID>.md`（+ 后续成片，大文件不入 git）。

---

## 0.1 什么是「可收录的论文」（入账判据 · 硬性）

> ⚠️ 本线只收\"一手论文\"。不满足下面 4 条的一律不算（可另单列为\"相关报道\"，不进论文台账）。

可收录论文 = 「arXiv 上的、与关注领域相关的、可核验的一手论文」。4 条必须同时成立：

| # | 判据 | 说明 |
|:--|:--|:--|
| 1 | 来源 | arXiv（一手预印本）；必须给 `arXiv ID` + `abs` 链接（有 pdf 也给）。其它一手源（OpenReview / ACL Anthology）须显式标注。 |
| 2 | 时效 | **最新**：`published`（首次提交）≤ 72 小时<br>**经典**：不受时效限制（`research/classic/PAPERS.md` 池子 / 奠基·高引论文；2027-01-02 起「一半最新一半经典」）。<br>⚠️ 例外：arXiv 周末不公告 → 落在周末/周一早时，可放宽到「最近一次公告批次」并如实标注实际日期区间。 |
| 3 | 可核验 | 齐备：`arXiv ID` + `标题` + `作者` + `提交/更新日期` + `主分类` + `链接`。 |
| 4 | 领域相关 | 命中 §1 关注领域。 |

典型反例（不进论文台账）：博客解读 / 媒体转述 / 二手综述 / 知乎推文 / 公众号文章
（若要留，放日报文末「附录 · 相关报道」并标 `🏷 类型：report`，不计入论文数）。

---

## 1. 关注领域（Watch List）

> 每轮由上到下逐领域检索；没有就如实写\"本领域无新增\"，不要凑数。查询清单应固化进脚本/配置（R2）。

| # | 领域 | arXiv 主分类 | 收什么 | 建议查询词 |
|:--|:--|:--|:--|:--|
| 1 | LLM | cs.CL · cs.LG | 预训练/规模律/指令微调/RLHF/推理/长上下文 | `large language model`、`scaling law`、`reasoning` |
| 2 | SLM（小模型） | cs.CL · cs.LG | 小模型/端侧/蒸馏/量化/高效推理 | `small language model`、`on-device`、`distillation` |
| 3 | 多模态 | cs.CV · cs.MM · cs.CL | VLM / MLLM / 图文视频理解 / 生成 | `vision-language model`、`multimodal`、`MLLM` |
| 4 | agent harness | cs.SE · cs.AI · cs.MA | code agent / tool use / harness / 评测基准 | `agent`、`tool use`、`SWE-bench`、`terminal-bench`、`multi-agent` |
| 5 | 邻域（可选） | cs.AI · cs.LG | RAG / 评测 / 对齐安全（仅当与 1–4 强相关） | `retrieval augmented`、`benchmark`、`alignment` |

> ✅ 关注领域可被 supervisor 修改（改本表即可）。

---

## 2. 每轮 SOP（每次唤醒照此执行 · 24 时窗排班）

**先看本轮时窗的班次（见文首「用户令 · 2027-01-02 模 3 排班」表；`小时 % 3`）**：

- **`%3==0`（00,03,06,09,12,15,18,21）= 「找论文 + 全文翻译并上传先论」**：找 1 篇（最新/经典交替，见「A 轨规范 · 取料」）→ **整篇论文逐节对译成中文 PDF**（`run/skills/xianlun-paper-translate-upload/SKILL.md` §3 逐节对译 → §5 编译 → §6 发布到先论）→ `xianlun_papers/LEDGER.md` 加 1 行。
- **`%3==1`（01,04,07,10,13,16,19,22）= 「做视频 + 上头条」**：把上一个 `%3==0` 时窗那篇 → `run/skills/paper2video/SKILL.md` 做视频 → 上传头条（CDP 9222）→ `research/video/out/MANIFEST.md` 加 1 行含头条链接。
- **`%3==2`（02,05,08,11,14,17,20,23）= 「X 线」**：见 `run/research/x_toutiao/SOP.md`（挑作者 → 读推 → 截图 → 解读 → 发头条）。
- **上一班有欠账 → 本轮先补做完，再开新的一班**（顺延规则）。

**每轮的记账步骤（不论班次）**：

1. 读现状：`MEMORY_RESEARCH.md` 顶部快照 + `research/SEEN.md` + 当日 `research/<date>.md`。
2. 干活（按上面班次）。
3. 落盘：`research/<YYYY-MM-DD>.md`（§3 格式）+ `research/papers.jsonl` + `SEEN.md`。
4. 更新：`research/INDEX.md` 计数；`MEMORY_RESEARCH.md` 快照 + `WAITING`；当日流水。
5. 提交：`git add` 只加本线文件（`MEMORY_RESEARCH.md` `research/` `daily-memories-research/`）→ `commit` → `push`。

> 🟥 **快照「本轮新增」必须写**：`翻译: +N 篇（<arXiv>）` 或 `视频: +1 条（<arXiv> → 头条 <链接>）`；没完成写 `0（原因）`。

> ⏱ 不要 sleep / 不要等待：一轮做完就更新记忆并退出（loop 按 `WAITING` 决定何时唤醒下一轮）。

---

## 3. 输出格式

### `research/<YYYY-MM-DD>.md`（当日台账 · 不是日报 HTML）

```markdown
# 论文日报 · <YYYY-MM-DD>

> 采集窗口：<上次时间> ~ <本次时间> ｜ 本轮新增：<n> 篇 ｜ 查询数：<m>

## 1. LLM
- **[标题]**（arXiv:<ID>，<提交/更新日期>）
  作者：<前 3 + et al>
  分类：<primary_category> ｜ 🏷 领域标签：<LLM/推理/长上下文…>
  一句话摘要：<中文，1~2 句，忠实原文，不抄整段>
  🔗 abs: <...> ｜ pdf: <...>
  （可选）💻 代码：<...>

## 2. SLM（小模型）
- ...（无新增则写：_本领域无新增_）
```

字段硬要求：`arXiv ID` + `标题` + `作者` + `日期` + `分类` + `🔗 abs` 缺一不可。

### `research/daily/<YYYY-MM-DD>.html` — ⛔ **已停写（2027-01-02 用户令）**

> 用户令：「日报不用写了 主要的工作就是找论文翻译做视频上传」⇒ `research/daily/*.html` 与 `daily/index.html` 不再产出/更新。
> 取料判据见「A 轨规范 · 取料」；选中论文仍写入 `research/<YYYY-MM-DD>.md`（§3 格式，台账）。

### `research/SEEN.md`（去重台账）

```markdown
# SEEN — 已收录论文去重台账

| 首次收录 | arXiv ID | 标题 | 主分类 |
|:--|:--|:--|:--|
| 2026-10-03 | 2609.xxxxx | <标题> | cs.CL |
```

### `research/papers.jsonl`（结构化台账，一行一篇）

```json
{\"arxiv_id\":\"2609.xxxxx\",\"title\":\"...\",\"authors\":[\"...\"],\"submitted\":\"2026-10-02\",\"updated\":\"2026-10-03\",\"category\":\"cs.CL\",\"areas\":[\"LLM\"],\"summary_zh\":\"...\",\"abs_url\":\"...\",\"pdf_url\":\"...\",\"first_seen\":\"2026-10-03\"}
```

---

## 4. 操作要点（禁令见文首「📋 禁令总表」，本节只讲**怎么做**，不复述禁令）

1. **限速**：arXiv 请求间隔 ≥ 3 秒；单轮查询数受控；不并发打爆。
2. **校验**：`Content-Type: XML` + 真实 `published`；拿到 HTML/404/空 feed 判失败并记录，**不算「无新增」**。
3. **PDF 下载**：先验 `Content-Type: application/pdf` + 文件头 `%PDF`；单轮 ≤10 篇。
4. **大文件（≥5MB）走网盘**：首选 `bypy`，备选 `BaiduPCS-Go`；把 路径/提取码/文件名 登记进 `research/INDEX.md`。
   - `research/pdf/`、`research/raw/`、`research/video/` 须有 `.gitignore` 规则；`git add` 前用 `git check-ignore -v <file>` 自查。
   - **元数据仍要入 git**：清单里记 路径 / 字节数 / sha256 / 存放位置 —— 数据本体不进 git，但「账」必须在 git。
   - 网盘也不可用 ⇒ 宁可不传（本地保留 + 清单登记 + `MEMORY_RESEARCH.md` 写「未上云」）。
   - 📌 现状：`research/raw/topk-fetch.json` ≈2.7MB 可留 git；PDF 一律只存链接 + 网盘路径。

---

## 5. 记忆维护（硬性）

> 理由：`MEMORY_RESEARCH.md` 每次唤醒都被 agent 全文读取 → 越大越烧 token。

- 上限（两者相同）：`MEMORY_RESEARCH.md` 与本线任务书 `WATCH_RESEARCH_TASK.md`（全文=prompt） 均 ≤ 32KB（红线 40KB）；一旦超限即执行滚动。
- 任务书自己滚（2026-10-06 用户裁定）：任务书的归档由本线 agent 自己做（与 MEMORY 同机制），不再依赖 supervisor —— 只把「已闭合」的历史轮次 / 已执行完的运维块【原文】搬入 `run/WATCH_RESEARCH_TASK_ARCHIVE.md`（留 1 行指针；不新增/不改写任何指令，本区作者仍是 supervisor）。
- 滚动：把较早的流水条目（保留最近 ~20 条）追加到 `daily-memories-research/<条目日期>.md`（原文不改），再从 MEMORY 删除。
- 顶部必须保留：① `WAITING:` 行（仍只出现一次）② 状态头 /「进度快照」③ 「运维问答」④ 最近 ~20 条。
- 纪律：归档不改变任何结论；`WAITING:` 纪律不变。

---

## 6. 附录 · 相关文件

- 本项目总纲：`../README.md`；supervisor 记忆：`../MEMORY.md`；agent 总表：`../AGENTS.md`。
- 姊妹线（范式与铁律来源）：`WATCH_NEWS_TASK.md`（news 线）+ `watch_news_loop.sh`。
- arXiv API：文档 https://info.arxiv.org/help/api/user-manual.html ｜ 端点 `http://export.arxiv.org/api/query`
