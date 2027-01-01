# personal-watch · 观察哨（research + news 双线）

> **独立仓库**：`foamliu/personal-watch` · 运行主机 `106.54.228.191`（`~/personal-watch`）
> **2027-01-01** 从 `super_intelligence_2035/doc/personal-watch` 迁移而来。
> 迁移原因：原仓库被 `baize/data` 的例行巡检 commit 反复「恢复旧快照」误删（12-21 删掉 27,240 个文件，含两个 skill）。**独立成库，互不污染。**

---

## 这是什么

一条「观察哨」自动化产线，**两个 agent 各跑一个 loop**：

| 线 | 干什么 | 任务书 | 记忆 |
|:--|:--|:--|:--|
| **research** | 每天从 arXiv 采 5 篇论文 → 中文日报 → 经典论文台账 → 作者关系网 → 作者请教信 → 每日中文译介上先论 → 每日 1 条论文视频上头条 | `run/WATCH_RESEARCH_TASK.md` | `run/MEMORY_RESEARCH.md` |
| **news** | 每天采集 AI/科技新闻 → 图文文章 → 发布头条 → 先论引流 → 评论互动 | `run/WATCH_NEWS_TASK.md` | `run/MEMORY_NEWS.md` |

两条线都是 **opencode CLI 循环**：loop 脚本每隔一段时间把「任务书全文 + 本轮任务卡」当 prompt 喂给 opencode，让 agent 自己干活、自己 commit。**每次唤醒只做一轮**，做完就睡到下一个时窗。

---

## 目录结构

```
personal-watch/
├── README.md                  # 本文件
├── .gitignore                 # 只留核心（见下）
├── run/                       # ★ 两条线的全部工作区
│   ├── WATCH_RESEARCH_TASK.md      # research 任务书（只读，用户资产）
│   ├── WATCH_NEWS_TASK.md          # news 任务书
│   ├── MEMORY_RESEARCH.md          # research 运行时记忆（每轮刷新，≤32KB）
│   ├── MEMORY_NEWS.md              # news 运行时记忆
│   ├── RESEARCH_MAIL_SPEC.md       # 作者请教信规范
│   ├── NEWS_PRICE_SIGNAL_SPEC.md   # 新闻线信号规范
│   ├── watch_research_loop.sh      # ★ research loop（唤醒器）
│   ├── watch_news_loop.sh          # ★ news loop
│   ├── research/                   # research 产物（日报 / SEEN / papers.jsonl / classic / mail / video / raw / reports）
│   ├── news/                       # news 产物（toutiao drafts / signal / policy …）
│   ├── daily-memories-research/    # research 逐日流水（归档）
│   ├── daily-memories-news/        # news 逐日流水
│   └── skills/                     # 两个 skill 的执行手册
│       ├── xianlun-paper-translate-upload/  # 论文译中文 + 上传先论（SKILL.md + scripts/）
│       └── paper2video/                     # 论文 → 2–3 分钟科普视频（SKILL.md + scripts/ + web/）
└── xianlun_papers/             # 先论空间译稿工程（research 线的译稿台账）
    ├── LEDGER.md               # ★ 译稿台账（去重源：译之前先查这里）
    ├── <arXiv-id>/             # 每篇一个工程目录（tex_src / tex_zh / zh_map.py / build_zh.py / NOTES_ZH.md）
    └── site_patch_2026-12-19/  # xianlun 站补丁
```

---

## 跑起来（在 `106.54.228.191` 上）

两条 loop 用 `screen` 保活（**别用 `nohup`，screen 才不会被工具超时杀掉**）：

```bash
# research
screen -L -Logfile /tmp/watch_research_loop_screen.log -dmS pw_research \
  bash -lc 'export PATH=/home/liuyang/.nvm/versions/node/v24.21.0/bin:$PATH; \
            cd /home/liuyang/personal-watch; \
            exec bash run/watch_research_loop.sh'

# news
screen -L -Logfile /tmp/watch_news_loop_screen.log -dmS pw_news \
  bash -lc 'export PATH=/home/liuyang/.nvm/versions/node/v24.21.0/bin:$PATH; \
            cd /home/liuyang/personal-watch; \
            exec bash run/watch_news_loop.sh'
```

查 / 停：

```bash
screen -ls                                    # 看见 pw_research / pw_news
pgrep -af 'watch_.*_loop.sh'                  # loop 进程
tail -60 /tmp/watch_research_loop_screen.log  # 日志（screen -L 记的）
pkill -f watch_research_loop.sh               # 停 research（news 同理）
```

> ⚠️ **loop 脚本里的 `REL` 必须是 `run`**（不是旧仓库时代的 `doc/personal-watch/run`）。
> 因为 `git add -- "$REL/..."` 用的就是它 —— 写错了 commit 会 add 不到东西。
> 新仓库已改好：`watch_research_loop.sh:37`、`watch_news_loop.sh:29` 都是 `REL="run"`。

**心跳**：`/tmp/watch_research_loop.hb`、`/tmp/watch_news_loop.hb`（零 token 存活标记，超 30min 没刷新 = loop 卡死）。
**唤醒节律**：research = 每小时 1 次（24 时窗）；news = 每天 13 次（06:00–22:00 每 80 分钟）。
（可用 `WATCH_SCHEDULE_HOURS` 覆盖；置空 ⇒ 回退 WAITING 自适应模式）

---

## 入库规则（`.gitignore`，2027-01-01 用户令）

**只留核心**：任务书 · 记忆 · loop 脚本 · skill · 日报 · 台账 · drafts · replies · SPEC · 索引。

**不入库**（可再生的、体量大的、非人读的）：

| 类别 | 例子 |
|:--|:--|
| 图片 | `*.png *.jpg *.jpeg *.webp *.gif *.bmp`（视频帧、截图、证据图） |
| 音视频 | `*.mp4 *.mov *.mkv *.webm *.avi *.wav *.mp3 *.flac *.m4a` |
| 大文件 / 归档 / 模型 | `*.zip *.tar *.gz *.pdf *.docx *.pptx *.xlsx *.safetensors *.ckpt *.pt *.pth *.onnx *.bin *.gguf` |
| 构建产物 | `node_modules/` `__pycache__/` `*.pyc` |
| 中间产物 | `run/research/raw/`（原始抓取 47MB）· `run/research/video/projects/*/out/`（视频工程中间物）· `run/news/**/shots/` · `run/news/**/evidence/` |

> **为什么**：12-21 那次事故就是「大文件 / 中间产物混进 git」导致的（被 `git add -A` 卷进一个
> 27,240 文件的 commit）。此外旧仓库还误入库了 2484 个 `node_modules` 文件。
>
> 需要强制入库被 ignore 的文件（比如一张关键配图）：`git add -f <path>`。

---

## Agent 怎么工作（循环）

1. loop 醒来 → 读 `WATCH_*_TASK.md`（任务书全文）+ 注入「本轮任务卡」（预算 / 时限）
2. 调 `opencode run --dir run -m <model> --agent build --auto "<prompt>"`
3. agent 干活（采集 / 写日报 / 发信 / 译稿 / 做视频…），**自己 `git add` + commit + push**
4. 本轮结束 → loop 按 `WAITING:` 决定睡多久

**任务书是用户资产（只读）** —— agent 不能改它；要改只能由用户 / 运维写进去。
**记忆文件 `MEMORY_*.md` 每轮刷新** —— 顶部有 `WAITING:` 字段（`1`=无近期待办 / `0`=有）；
正文 ≤32KB，超了往 `daily-memories-*/` 归档。

---

## ⚠️ 踩过的坑（读一下少走弯路）

| 坑 | 说明 |
|:--|:--|
| **别用 `git add -A`** | 会把别线在途文件、`.nfs` 残留、大文件一起卷进 commit（12-21 事故） |
| **`REL` 写错** | loop 的 `git add -- "$REL/..."` 会 add 不到东西，静默失败 |
| **任务书被回滚** | 历史上 auto-commit 用陈旧副本覆盖过任务书；每次唤醒先 `git pull` |
| **脚本被删** | `watch_research_loop.sh` 曾被删过（进程还在跑、文件已没了，靠 `/proc/<pid>/fd/255` 才捞回来）→ **现在它已被 git tracked，不会再无声消失** |
| **译介/视频 0 产出** | 12-21 之后连挂 13 天（skill 被误删），日报里写「今日 0/N 待办」而非「BLOCKED」→ 没人发现。**skill 已 restore** |
| **PDF / 图 入库** | 见上面入库规则；`run/research/video/projects/*/out/` 里全是中间物 |

---

## 当前状态（2027-01-01）

- 迁移：`super_intelligence_2035/doc/personal-watch` → 本仓库（`run/` + `xianlun_papers/`）
- 旧副本已从 `super_intelligence_2035` 移除（`origin/main` 里 0 个 `doc/personal-watch`、0 个 `doc/xianlun_papers`）
- 两条 loop 重启在新路径（screen `pw_research` / `pw_news`，cwd = `~/personal-watch`）
- 任务书里的 `doc/xianlun_papers/` 引用已改成 `xianlun_papers/`

---

*仓库：`git@github.com:foamliu/personal-watch.git` · 主分支 `main`*
