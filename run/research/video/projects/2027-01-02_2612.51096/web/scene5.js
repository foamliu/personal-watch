'use strict';
/* 场景 5 · 结论与边界：压缩的是脚手架 */
function scene_s5(t) {
  const s = SC.s5;
  const l1 = L('l5_1').start, l2 = L('l5_2').start, l3 = L('l5_3').start, l4 = L('l5_4').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('结论：多给的循环压缩的是脚手架', 960, 148, { size: 39, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  // 脚手架压缩
  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.55));
  panel(100, 214, 840, 250, { r: 22, alpha: a1, fill: '#0f1a12', stroke: hexA(C.green, 0.55), lw: 2 });
  text('每跳词元数：约 9 → 约 5', 140, 262, { size: 29, color: C.green, alpha: a1, weight: 700 });
  const lines = ['删掉约 150 个词元的前言', '把「A→B (2)」改成裸编号「2 B」', '每一跳仍然口头打印，不跳过推理'];
  lines.forEach((ln, i) => {
    const a = a1 * ease(prog(t, l1 + 0.05 + i * 0.13, l1 + 0.35 + i * 0.13));
    check(160, 326 + i * 42, 13, C.green, { alpha: a });
    text(ln, 196, 336 + i * 42, { size: 22, color: C.ink, alpha: a });
  });

  // 取舍
  const a2 = aT * ease(prog(t, l2 - 0.05, l2 + 0.55));
  panel(980, 214, 840, 250, { r: 22, alpha: a2, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
  text('取舍：省词元、省缓存，不省时延', 1020, 262, { size: 28, color: C.blue, alpha: a2, weight: 700 });
  text('✓ 输出词元少 30–37%，KV 缓存更省', 1040, 326, { size: 23, color: C.green, alpha: a2 });
  text('✓ 比无约束三循环快 3.14 倍', 1040, 376, { size: 23, color: C.green, alpha: a2 });
  text('✗ 每词元解码慢约 2.45 倍', 1040, 426, { size: 23, color: C.orange, alpha: a2 });

  // 边界
  const a3 = aT * ease(prog(t, l3 - 0.05, l3 + 0.55));
  panel(100, 494, 1720, 186, { r: 22, alpha: a3, fill: '#14110c', stroke: hexA(C.yellow, 0.5), lw: 2 });
  text('边界（作者自述 + 我们的观察）', 140, 538, { size: 26, color: C.yellow, alpha: a3, weight: 700 });
  const bounds = [
    '单模型、单任务、单作者；所有数字为作者自报，未复现（预印本 v1）',
    '只测行为与探针，不证明循环层能替代多跳推理',
    '预算课程为渐进式，不同调度下结论可能变化',
  ];
  bounds.forEach((ln, i) => {
    const a = a3 * ease(prog(t, l3 + 0.05 + i * 0.13, l3 + 0.35 + i * 0.13));
    dot(150, 582 + i * 34, 4, C.yellow, { alpha: a });
    text(ln, 174, 588 + i * 34, { size: 21, color: C.ink, alpha: a });
  });

  // 金句 + 链接
  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  if (a4 > 0.001) {
    panel(260, 690, 1400, 104, { r: 22, alpha: a4, fill: '#151022', stroke: hexA(C.purple, 0.6), lw: 2 });
    text('多给的循环省的是字，不是把推理搬进隐藏层', 960, 742, { size: 31, color: C.purple, align: 'center', alpha: a4, weight: 800 });
    text('论文解读 · 非官方 · 非结论 · 作者自报 · 链接在简介', 960, 846, { size: 24, color: C.muted, align: 'center', alpha: a4 });
    text('arXiv:2612.51096v1 · Shivesh Rane · 先论中文版 xianlun.cn/abs/2612.51096v1', 960, 892, { size: 21, color: C.dim, align: 'center', alpha: a4 });
  }
  text('据论文 §4–§5 自绘 · 画面均为自绘示意', 960, 980, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
