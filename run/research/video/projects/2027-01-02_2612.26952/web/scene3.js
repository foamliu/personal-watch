'use strict';
/* 场景 3 · 方法：位精确模拟 + 跨硬件互换 */
function scene_s3(t) {
  const s = SC.s3;
  const l1 = L('l3_1').start, l2 = L('l3_2').start, l3 = L('l3_3').start, l4 = L('l3_4').start, l5 = L('l3_5').start, l6 = L('l3_6').start, l7 = L('l3_7').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('方法：位精确 MMA 模拟核 + 跨硬件互换配置', 960, 150, { size: 37, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.55));
  panel(100, 226, 780, 250, { r: 22, alpha: a1, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
  text('① 位精确模拟核', 140, 272, { size: 28, color: C.blue, alpha: a1, weight: 700 });
  text('在 CUDA 核里复现商用 MMA 内部累加算术', 140, 322, { size: 23, color: C.ink, alpha: a1 });
  const steps = ['输入矩阵', '可配置累加 (F, CS, G, GS)', '输出位精确结果'];
  let yy = 366;
  steps.forEach((st, i) => {
    const a = a1 * ease(prog(t, l1 + 0.05 + i * 0.12, l1 + 0.35 + i * 0.12));
    panel(140, yy, 480, 30, { r: 8, alpha: 0, fill: null, stroke: null });
    text(st, 140, yy + 10, { size: 21, color: i === 1 ? C.yellow : C.ink, alpha: a, weight: i === 1 ? 700 : 400 });
    if (i < 2) arrow(170, yy + 15, 170, yy + 40, { color: C.dim, lw: 2, head: 8, alpha: a });
    yy += 46;
  });

  const a2 = aT * ease(prog(t, l2 - 0.05, l2 + 0.55));
  panel(940, 226, 420, 250, { r: 22, alpha: a2, fill: '#0f1a12', stroke: hexA(C.green, 0.55), lw: 2 });
  text('② 接进 vLLM', 980, 272, { size: 28, color: C.green, alpha: a2, weight: 700 });
  text('端到端评估 LLM / VLM', 980, 322, { size: 23, color: C.ink, alpha: a2 });
  text('7 个模型 · 5 个家族', 980, 380, { size: 24, color: C.green, alpha: a2, weight: 700 });
  text('7B – 70B · 语言 + 视觉', 980, 428, { size: 21, color: C.muted, alpha: a2 });

  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  panel(1420, 226, 400, 250, { r: 22, alpha: a4, fill: '#14110c', stroke: hexA(C.yellow, 0.5), lw: 2 });
  text('③ 硬件综合', 1460, 272, { size: 28, color: C.yellow, alpha: a4, weight: 700 });
  text('RTL 完整累加数据通路', 1460, 322, { size: 22, color: C.ink, alpha: a4 });
  text('28 nm · 500 MHz', 1460, 380, { size: 25, color: C.yellow, alpha: a4, weight: 700 });
  text('算面积与能耗', 1460, 428, { size: 22, color: C.muted, alpha: a4 });

  // 互换实验
  const a3 = aT * ease(prog(t, l3 - 0.05, l3 + 0.55));
  panel(100, 520, 1720, 310, { r: 24, alpha: a3, fill: '#101622', stroke: hexA(C.purple, 0.5), lw: 2 });
  text('关键实验：把两边的累加配置互换来跑', 140, 566, { size: 28, color: C.purple, alpha: a3, weight: 700 });

  const rows = [
    ['Hopper 原生 (H100)', 'F = 13', 'Hopper 配置，跑在 Blackwell 硬件', C.orange],
    ['Blackwell 原生', 'F = 25', 'Blackwell 配置，跑在 Hopper 硬件', C.green],
  ];
  rows.forEach((r, i) => {
    const a = a3 * ease(prog(t, l3 + 0.05 + i * 0.18, l3 + 0.4 + i * 0.18));
    const y = 620 + i * 86;
    panel(140, y, 500, 62, { r: 14, alpha: a, fill: '#0f1420', stroke: hexA(r[3], 0.5), lw: 2 });
    text(r[0], 166, y + 31, { size: 23, color: r[3], alpha: a, weight: 700 });
    arrow(660, y + 31, 760, y + 31, { color: C.dim, lw: 3, head: 12, alpha: a });
    panel(780, y, 640, 62, { r: 14, alpha: a, fill: '#0f1420', stroke: hexA(C.ink, 0.35), lw: 2 });
    text(r[2], 806, y + 31, { size: 22, color: C.ink, alpha: a });
  });

  // 结果逐位一致
  const a5 = aT * ease(prog(t, l5 - 0.05, l5 + 0.55));
  if (a5 > 0.001) {
    panel(1460, 620, 320, 148, { r: 20, alpha: a5, fill: '#0f1a12', stroke: hexA(C.green, 0.6), lw: 2 });
    checkBadge(1508, 666, 22, C.green, { alpha: a5 });
    text('逐位一致', 1542, 666, { size: 26, color: C.green, alpha: a5, weight: 800 });
    text('对数概率完全相同', 1620, 724, { size: 20, color: C.ink, align: 'center', alpha: a5 });
  }

  const a6 = aT * ease(prog(t, l6 - 0.05, l6 + 0.55));
  if (a6 > 0.001) {
    const bs = ['ARC-C', 'ARC-E', 'PIQA', 'WinoGrande', 'LAMBADA', 'WikiText-2 PPL'];
    let cx = 140, cy = 780;
    text('6 个基准全部精确匹配：', 140, 762, { size: 21, color: C.muted, alpha: a6 });
    bs.forEach((b, i) => {
      const a = a6 * ease(prog(t, l6 + 0.02 + i * 0.08, l6 + 0.3 + i * 0.08));
      cx += chip(b, cx, 744, C.green, { size: 18, alpha: a, padX: 12, padY: 7 }) + 8;
    });
  }

  const a7 = aT * ease(prog(t, l7 - 0.05, l7 + 0.55));
  if (a7 > 0.001) {
    text('⇒ 跨架构差异只来自 MMA 累加配置', 960, 870, { size: 34, color: C.yellow, align: 'center', alpha: a7, weight: 800 });
  }
  text('据论文 §3 / §4.3 Table 3 自绘 · 作者自报', 960, 980, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
