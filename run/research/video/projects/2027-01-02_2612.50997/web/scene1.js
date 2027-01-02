'use strict';
/* 场景 1 · 一次工具调用，两套解析器 */
function scene_s1(t) {
  const s = SC.s1;
  const l1 = L('l1_1').start, l2 = L('l1_2').start, l3 = L('l1_3').start, l4 = L('l1_4').start, l5 = L('l1_5').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('一次工具调用，治理层批准的那次，就是真正执行的那次吗？', 960, 150, { size: 38, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  // 模型输出 JSON 文本
  const a2 = aT * ease(prog(t, l2 - 0.05, l2 + 0.55));
  panel(140, 228, 640, 190, { r: 22, alpha: a2, fill: '#101622', stroke: hexA(C.purple, 0.55), lw: 2 });
  text('模型发出：参数是一段文本', 180, 272, { size: 26, color: C.purple, alpha: a2, weight: 700 });
  text('{"amount": 250, "to_account": 1001}', 180, 330, { size: 30, color: C.ink, alpha: a2 });
  text('同一段字节，被多方各自解码', 180, 382, { size: 22, color: C.muted, alpha: a2 });

  // 两条解码路径
  const a3 = aT * ease(prog(t, l3 - 0.05, l3 + 0.55));
  panel(880, 228, 420, 190, { r: 22, alpha: a3, fill: '#0f1420', stroke: hexA(C.blue, 0.6), lw: 2 });
  text('① 智能体框架解码', 920, 276, { size: 27, color: C.blue, alpha: a3, weight: 700 });
  text('→ 把参数交给工具', 920, 330, { size: 24, color: C.ink, alpha: a3 });
  text('= 真正执行的值', 920, 378, { size: 23, color: C.blue, alpha: a3, weight: 700 });
  arrow(790, 300, 868, 300, { color: C.blue, lw: 4, head: 14, alpha: a2 * a3 });

  panel(1340, 228, 440, 190, { r: 22, alpha: a3, fill: '#1a1410', stroke: hexA(C.orange, 0.6), lw: 2 });
  text('② 治理层解码', 1380, 276, { size: 27, color: C.orange, alpha: a3, weight: 700 });
  text('→ 按策略放行或拒绝', 1380, 330, { size: 24, color: C.ink, alpha: a3 });
  text('= 被审的值', 1380, 378, { size: 23, color: C.orange, alpha: a3, weight: 700 });
  arrow(790, 372, 868, 372, { color: C.orange, lw: 4, head: 14, alpha: a2 * a3 });

  // 两者可能不同
  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  if (a4 > 0.001) {
    text('≠', 960, 470, { size: 74, color: C.red, align: 'center', alpha: a4, weight: 800 });
    panel(360, 522, 1200, 124, { r: 22, alpha: a4, fill: '#1a1010', stroke: hexA(C.red, 0.55), lw: 2 });
    text('两次解码不同 ⇒ 策略审的，不是真正执行的那次调用', 960, 584, { size: 32, color: C.red, align: 'center', alpha: a4, weight: 700 });
  }

  // 规模条
  const a5 = aT * ease(prog(t, l5 - 0.05, l5 + 0.55));
  if (a5 > 0.001) {
    panel(180, 690, 1560, 150, { r: 22, alpha: a5, fill: '#101622', stroke: hexA(C.yellow, 0.5), lw: 2 });
    text('测量规模（作者自报，未复现）', 230, 736, { size: 25, color: C.yellow, alpha: a5, weight: 700 });
    const items = [['101 条参数样本', C.blue], ['11 类异常形态', C.purple], ['14 个智能体栈', C.green], ['4,242 次运行', C.orange]];
    let cx = 230;
    items.forEach((it, i) => {
      const a = a5 * ease(prog(t, l5 + 0.05 + i * 0.12, l5 + 0.35 + i * 0.12));
      cx += chip(it[0], cx, 762, it[1], { size: 25, alpha: a, padX: 20, padY: 12 }) + 18;
    });
    text('arXiv:2612.50997 · Animesh Shaw（Golden Gate University）', 230, 812, { size: 21, color: C.muted, alpha: a5 });
  }
  text('画面均为自绘 · 示意 · 论文解读（非官方）', 960, 978, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
