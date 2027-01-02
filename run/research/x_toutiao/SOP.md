# X 线 SOP · 从 X 作者推文到头条图文

> 用户令 2027-01-02 · X 线（占 24 时窗的 1/3：`小时 % 3 == 2` 的 8 个时窗）
> 前置：Chrome CDP 9222 已登录 X（`@liuyangfoam`），cookies 在 `~/.x_cookies.json`；
> 同一 Chrome 也登录着头条（news 线在用）。

## 0. 一句话流程

**挑作者 → 打开他 X 主页 → 选一条推 → 截图卡片 → 写解读 → 发头条图文 → 记账**

## 1. 挑选作者

- 来源：`run/research/classic/AUTHORS.md` 里**有已核验 @handle** 的（行含 `| X 账号 | **@handle**`）
- 优先：当天/近几天**译介或视频**涉及的那篇论文作者（线内联动）
- 同日不重复同一人（查 `台账.md`）
- 每人每周最多 1 条

## 2. 读推（CDP 9222）

```
GET http://127.0.0.1:9222/json/list   → 找 type=page 的 x.com target（或 /json/new 开一个）
Runtime.evaluate: document.querySelectorAll('article[data-testid="tweet"]')
```
- **等 10 秒**再读（X 渲染慢）
- ⚠️ **不要先 scroll**：X 是虚拟列表，一滚元素就没了
- 选推标准：**有干货 / 反直觉结论 / 跟我方方向相关**；🚫 不要纯转发/纯 congrats

## 3. 截图（已在 2027-01-02 实测通过）

```js
// 1) 量卡片（视口坐标，不滚动）
const a = document.querySelectorAll('article[data-testid="tweet"]')[0];
const r = a.getBoundingClientRect();

// 2) 截
Page.captureScreenshot({ format:'png',
  clip: { x:r.x, y:r.y, width:r.width, height:r.height, scale:2 } })
  // 🚫 不要 captureBeyondViewport:true（出白图）
  // 🚫 不要 scrollIntoView 再量（元素会被卸载）
```

实测：`@sainingxie` 首条 → 598×290 @2x → 1196×580 PNG → PIL 裁掉底部空白 → **1196×292 / 66 KB**。

**裁空白**（PIL）：
```python
im = Image.open(src).convert('RGB'); w,h = im.size
last = h-1
for y in range(h-1,-1,-1):
    if any(px[x,y] != (255,255,255) for x in range(0,w,7)): last = y; break
im.crop((0,0,w,last+1)).save(dst)
```

## 4. 目视复核（必做）

- `read` 看截图：🚫 二维码 / 微信号 / 外链短址
- 有 X 的 logo / 作者头像 → **正常**（说明来源，可留）
- 有二维码/外链 → 换一张推或换作者

## 5. 写正文（≤600 字）

模板（顺序固定）：
1. **开头**：作者姓名 + 身份 + 他在讲什么
2. **英文原文**：照抄一句（🚫 不改写）
3. **中文翻译**
4. **一段解读/评论**（要有信息量，不是复述；可连到我方方向）
5. **图注**：`图：@handle 的 X（YYYY-MM-DD）`
6. **末尾必带**：
   `原文：@handle 在 X 的发言（x.com/handle/status/xxx）。如原作者认为引用不当，请通过头条私信联系，我们将立即删除。`

## 6. 发头条（照 news 的 CDP 流程）

news 线已验证的「图文文章」链路（见 `run/news/toutiao/STYLE.md` 的 §A 各轮）：

| 步 | 动作 | 关键 |
|:--|:--|:--|
| 1 | `/json/new` 开 `mp.toutiao.com/profile_v4/graphic/publish` | 新 target |
| 2 | 填标题（≤30 字） | `TITLE_FILL` |
| 3 | 填正文（多段） | `BODY_FILL`（React state 注入） |
| 4 | 上传图（CDP `DOM.setFileInputFiles`）→ 确定 | 「已上传 1 张图片」 |
| 5 | 填图注 | `CAP`：`图：@handle 的 X（YYYY-MM-DD）` |
| 6 | 勾选 **引用AI** + **单图** + **投放广告赚收益** | 真实鼠标点；`头条首发` 不勾 |
| 7 | 预览 → **确认发布**（只点一次） | ⚠️ 首读列表可能延迟 → **reload 再看**，勿重复发布 |
| 8 | 四硬复核 | ① 公开页可访问 ② 图 `complete:true broken:false` ③ `notice:[]` ④ AI 声明+图注可见 |

## 7. 记账

- 草稿：`research/x_toutiao/<YYYY-MM-DD>-<handle>.md`（含原文、翻译、解读、图注、发布链接）
- 台账：`research/x_toutiao/台账.md`（日期 / @handle / 推链接 / 头条链接 / 状态）
- `MEMORY_RESEARCH.md` 快照：「本轮新增」写 `X线: +1 条（@handle → 头条 <链接>）`

## 8. X 互动（同轮可做，quota 见任务书 ⑦A）

- **follow ≤5/天 · 回复 ≤3/天**
- 只针对 AUTHORS.md 已核验 @handle
- 每个 handle 只 follow 一次（查台账）
- 回复只针对作者本人的推、不带链接、抗模板化
- **遇验证码 / 限流 / 429 → 立即停**
- 每次操作间隔 20~40s 随机

## 9. 红线（硬）

- 只引用**作者本人公开推**（不截私信、不截第三方）
- 原文照抄不改写；🚫 不夸大不曲解
- 🚫 图上不得有二维码 / 微信号 / 外链短址
- 每天 ≤3 条 X 线头条
- 遇验证码/限流立刻停 → 写 `BLOCKED: <原因>`
- **截图不入 git**（位图，`.gitignore` 已覆盖）
