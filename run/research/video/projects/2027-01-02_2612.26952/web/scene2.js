'use strict';
/* 场景 2 · 问题：累加小数位被留成实现定义 */
function scene_s2(t) {
  const s = SC.s2;
  const l1 = L('l2_1').start, l2 = L('l2_2').start, l3 = L('l2_3').start, l4 = L('l2_4').start, l5 = L('l2_5').start, l6 = L('l2_6').start, l7 = L('l2_7').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('问题出在矩阵乘累加（MMA）的内部精度', 960, 150, { size: 38, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  // 点积示意
  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.55));
  panel(120, 226, 1680, 190, { r: 24, alpha: a1, fill: '#101622', stroke: hexA(C.blue, 0.5), lw: 2 });
  text('点积：a × b 的乘积，逐项加到累加器里', 170, 272, { size: 26, color: C.blue, alpha: a1, weight: 700 });
  const terms = ['a₁b₁', 'a₂b₂', 'a₃b₃', '⋯', 'aₖbₖ'];
  terms.forEach((tm, i) => {
    const a = a1 * ease(prog(t, l1 + 0.05 + i * 0.08, l1 + 0.3 + i * 0.08));
    const x = 190 + i * 190;
    panel(x, 306, 150, 74, { r: 16, alpha: a, fill: '#0f1420', stroke: hexA(C.ink, 0.3), lw: 2 });
    text(tm, x + 75, 344, { size: 28, color: C.ink, align: 'center', alpha: a, weight: 700 });
    if (i < 4) text('+', x + 167, 344, { size: 28, color: C.muted, align: 'center', alpha: a });
  });
  arrow(1170, 343, 1290, 343, { color: C.muted, lw: 4, head: 14, alpha: a1 });
  panel(1310, 306, 420, 74, { r: 16, alpha: a1, fill: '#14110c', stroke: hexA(C.yellow, 0.55), lw: 2 });
  text('累加器：每一步保留几位小数？', 1520, 344, { size: 24, color: C.yellow, align: 'center', alpha: a1, weight: 700 });

  // 规范留白
  const a3 = aT * ease(prog(t, l3 - 0.05, l3 + 0.55));
  panel(120, 446, 760, 184, { r: 22, alpha: a3, fill: '#151022', stroke: hexA(C.purple, 0.55), lw: 2 });
  text('OCP MX 规范', 158, 490, { size: 27, color: C.purple, alpha: a3, weight: 700 });
  text('• 规定了存储格式（块缩放）', 166, 540, { size: 23, color: C.ink, alpha: a3 });
  text('• 点积内部精度：留作「实现定义」', 166, 586, { size: 23, color: C.yellow, alpha: a3, weight: 700 });

  // F=13 vs F=25
  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  if (a4 > 0.001) {
    panel(920, 446, 880, 184, { r: 22, alpha: a4, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
    text('FP8 累加的小数位宽 F', 956, 488, { size: 25, color: C.blue, alpha: a4, weight: 700 });
    text('Hopper', 998, 560, { size: 26, color: C.orange, alpha: a4, weight: 700 });
    panel(1090, 542, 180, 36, { r: 10, alpha: a4, fill: hexA(C.orange, 0.32), stroke: hexA(C.orange, 0.8), lw: 2 });
    text('F = 13', 1180, 560, { size: 24, color: C.orange, align: 'center', alpha: a4, weight: 700 });
    text('Blackwell', 1440, 560, { size: 26, color: C.green, alpha: a4, weight: 700 });
    panel(1310, 542, 300, 36, { r: 10, alpha: a4, fill: hexA(C.green, 0.32), stroke: hexA(C.green, 0.8), lw: 2 });
    text('F = 25', 1460, 560, { size: 24, color: C.green, align: 'center', alpha: a4, weight: 700 });
  }

  // 数值误差
  const a6 = aT * ease(prog(t, l6 - 0.05, l6 + 0.55));
  panel(120, 664, 800, 178, { r: 22, alpha: a6, fill: '#1a1410', stroke: hexA(C.orange, 0.6), lw: 2 });
  text('Hopper 中位误差 ÷ Blackwell', 160, 708, { size: 25, color: C.orange, alpha: a6, weight: 700 });
  text('10,153×', 160, 774, { size: 68, color: C.orange, alpha: a6, weight: 800 });
  text('LLaMA-3.1-70B 一个 q-proj GEMM', 160, 818, { size: 20, color: C.muted, alpha: a6 });

  const a7 = aT * ease(prog(t, l7 - 0.05, l7 + 0.55));
  panel(960, 664, 840, 178, { r: 22, alpha: a7, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
  text('整体误差（RMSE，相对 FP64）', 1000, 708, { size: 25, color: C.blue, alpha: a7, weight: 700 });
  text('Hopper 10⁻² – 10⁰', 1000, 764, { size: 32, color: C.orange, alpha: a7, weight: 800 });
  text('Blackwell 10⁻⁵ – 10⁻⁴', 1000, 808, { size: 32, color: C.green, alpha: a7, weight: 800 });
  text('差 3–4 个数量级', 1700, 764, { size: 24, color: C.yellow, align: 'right', alpha: a7, weight: 700 });

  text('据论文摘要 / §4.1 / Fig.3 自绘 · 作者自报，未复现', 960, 980, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
