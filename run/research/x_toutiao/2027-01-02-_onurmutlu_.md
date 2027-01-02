# 2027-01-02 X 线图文 · @_onurmutlu_

## 元信息
- 作者：Onur Mutlu（ETH Zurich / Carnegie Mellon University 教授，SAFARI 组）
- handle：@_onurmutlu_（AUTHORS.md 已核验）
- 推文：https://x.com/_onurmutlu_/status/2136167993512276072 （2026-12-25）
- 截图：`research/x_toutiao/2027-01-02-_onurmutlu_.png`（1196×970，PIL 裁空白后；无二维码/微信号/外链；`read` 目视通过）
- 选题依据：与存储/内存系统方向相关（DRAM 调度、多核公平性）

## 标题
19年前的内存调度论文，为何拿下MICRO时间检验奖

## 正文

计算机体系结构学者、ETH Zurich 与卡耐基梅隆大学教授 Onur Mutlu，12 月 25 日在 X 分享：他与 Thomas Moscibroda 19 年前发表于 MICRO 2007 的内存调度论文，获得今年 MICRO Test of Time Award（时间检验奖）。

他在推文中写道：“I am honored & humbled to have received the MICRO Test of Time Award for the Stall-Time Fair Memory Scheduling work we published w/ Thomas Moscibroda 19 years ago at MICRO 2007.”

译文：“我很荣幸，也很谦卑地得知，我们 19 年前在 MICRO 2007 发表的内存调度工作获得了 MICRO 时间检验奖。”

论文题为《Stall-Time Fair Memory Scheduling for Chip Multiprocessors》。据颁奖词，它开创“停顿时间感知”的 DRAM 调度：让多核上并行线程承受更均衡的访存拖慢，为公平、QoS 感知的内存资源管理打底。

我们的观察：多核共用内存控制器时，若调度只看请求数、不看谁被拖慢多久，线程间就容易不公平；盯住“停顿时间”，等于盯住程序实际被拖慢的时间，这对多租户数据中心的内存 QoS 仍有参考价值。

图注：图：@_onurmutlu_ 的 X（2026-12-25）

原文：@_onurmutlu_ 在 X 的发言（x.com/_onurmutlu_/status/2136167993512276072）。如原作者认为引用不当，请通过头条私信联系，我们将立即删除。

## 发布记录
- 状态：已发布
- 头条链接：https://www.toutiao.com/article/7726044354934014500/
- 发布实测（2027-01-02 17:2x，CDP 9222 新 target）：标题 26/30 → 正文 6 段 / 470 字 → 图 1196×970（可见 1 张，另一张隐藏 templ）→ 图注「图：@_onurmutlu_ 的 X（2026-12-25）」→ 勾选 `引用AI` + `单图` + `投放广告赚收益`（头条首发未勾）→ 预览并发布 → 确认发布一次 → 后台 352 条内容。
- 四硬复核（公开页）：① `GET /article/7726044354934014500/` 200，artH 3722；② 图 1196×970 渲染 676×548 `complete:true broken:false`；③ `notice:[]`；④ 「作品声明：内容由AI生成」+ 图注可见。
