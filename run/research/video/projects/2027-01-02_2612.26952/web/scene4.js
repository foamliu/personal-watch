'use strict';
/* 场景 4 · 结果：精度阈值与能耗省 16% */
function scene_s4(t) {
  const s = SC.s4;
  const l1 = L('l4_1').start, l2 = L('l4_2').start, l3 = L('l4_3').start, l4 = L('l4_4').start, l5 = L('l4_5').start, l6 = L('l4_6').start, l7 = L('l4_7').start, l8 = L('l4_8').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('结果：精度阈值远低于商用部署', 960, 148, { size: 38, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.55));
  const fmts = [['FP8', C.blue], ['MXFP4', C.green], ['NVFP4', C.purple]];
  fmts.forEach((f, i) => {
    const a = a1 * ease(prog(t, l2 - 0.05 + i * 0.1, l2 + 0.25 + i * 0.1));
    chip(f[0], 140 + i * 150, 200, f[1], { size: 22, alpha: a, padX: 16, padY: 9 });
  });
  text('格式扫描', 420, 218, { size: 20, color: C.muted, alpha: a1 });

  // 阈值卡
  const a2 = aT * ease(prog(t, l2 - 0.05, l2 + 0.55));
  panel(100, 268, 820, 210, { r: 22, alpha: a2, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
  text('C 融合（CoFDA）→ iso-accuracy 阈值', 136, 312, { size: 24, color: C.blue, alpha: a2, weight: 700 });
  text('FP8 / NVFP4 : F ≥ 13 位', 136, 368, { size: 30, color: C.ink, alpha: a2, weight: 700 });
  text('MXFP4 : F ≥ 11 位', 136, 420, { size: 30, color: C.green, alpha: a2, weight: 700 });

  const a3 = aT * ease(prog(t, l3 - 0.05, l3 + 0.55));
  panel(960, 268, 860, 210, { r: 22, alpha: a3, fill: '#0f1a12', stroke: hexA(C.green, 0.55), lw: 2 });
  text('C 解耦（CoFDA）', 996, 312, { size: 24, color: C.green, alpha: a3, weight: 700 });
  text('能把阈值降到 F = 7 位', 996, 368, { size: 30, color: C.ink, alpha: a3, weight: 700 });
  text('3 种格式都成立；F = 3 仍在过渡区', 996, 420, { size: 22, color: C.muted, alpha: a3 });

  // GDFS
  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  if (a4 > 0.001) {
    panel(100, 508, 1720, 128, { r: 22, alpha: a4, fill: '#14110c', stroke: hexA(C.yellow, 0.5), lw: 2 });
    text('组内组间格式（GDFS）：组内精度 G 决定一切', 140, 548, { size: 25, color: C.yellow, alpha: a4, weight: 700 });
    text('G ≥ 4 就够', 160, 598, { size: 30, color: C.green, alpha: a4, weight: 800 });
    text('组间精度 F 再高，只涨能耗、不改善困惑度', 420, 598, { size: 24, color: C.ink, alpha: a4 });
  }

  // Pareto 对比
  const a56 = aT * ease(prog(t, l6 - 0.05, l6 + 0.55));
  panel(100, 666, 1040, 178, { r: 22, alpha: a56, fill: '#101622', stroke: hexA(C.purple, 0.55), lw: 2 });
  text('硬件综合（28 nm · 500 MHz）：Pareto 最优点 vs 商用配置', 136, 708, { size: 24, color: C.purple, alpha: a56, weight: 700 });
  text('面积', 136, 768, { size: 22, color: C.muted, alpha: a56 });
  text('−18.6% ~ −20.4%', 260, 768, { size: 38, color: C.green, alpha: a56, weight: 800 });
  text('能耗', 620, 768, { size: 22, color: C.muted, alpha: a56 });
  text('−16.3% ~ −16.7%', 744, 768, { size: 38, color: C.green, alpha: a56, weight: 800 });
  text('FP8 在 G=4,F=13,GS=8 下面积 −54.1% / 能耗 −51.1%', 136, 814, { size: 20, color: C.muted, alpha: a56 });

  // 生成任务
  const a7 = aT * ease(prog(t, l7 - 0.05, l7 + 0.55));
  if (a7 > 0.001) {
    panel(1180, 666, 640, 178, { r: 22, alpha: a7, fill: '#1a1010', stroke: hexA(C.red, 0.55), lw: 2 });
    text('生成任务（decode）也会崩', 1216, 708, { size: 23, color: C.red, alpha: a7, weight: 700 });
    text('F = 7 时 GSM8K 0.6%', 1216, 760, { size: 30, color: C.red, alpha: a7, weight: 800 });
    text('HumanEval 0%', 1216, 812, { size: 30, color: C.red, alpha: a7, weight: 800 });
  }

  // split-K
  const a8 = aT * ease(prog(t, l8 - 0.05, l8 + 0.55));
  if (a8 > 0.001) {
    panel(100, 868, 1720, 74, { r: 18, alpha: a8, fill: '#151022', stroke: hexA(C.purple, 0.55), lw: 2 });
    text('软件缓解 split-K=8：F=9 的困惑度 11.31 → 8.78（基线 8.75）；但 F=7 仍退化，F≤5 崩溃', 960, 906, { size: 24, color: C.purple, align: 'center', alpha: a8, weight: 600 });
  }
  text('据论文 §5.2–§5.4 / Fig.4–8 / Table 4–5 自绘 · 作者自报，未复现', 960, 980, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
