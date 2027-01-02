'use strict';
/* 场景 5 · 结论与边界：写进标准 */
function scene_s5(t) {
  const s = SC.s5;
  const l1 = L('l5_1').start, l2 = L('l5_2').start, l3 = L('l5_3').start, l4 = L('l5_4').start, l5 = L('l5_5').start, l6 = L('l5_6').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('结论：MMA 累加语义该写进规范', 960, 148, { size: 39, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.5));
  if (a1 > 0.001) {
    text('一篇论文，一个被忽略的硬件参数', 960, 224, { size: 26, color: C.muted, align: 'center', alpha: a1 });
  }

  const a2 = aT * ease(prog(t, l2 - 0.05, l2 + 0.55));
  panel(140, 280, 1640, 170, { r: 24, alpha: a2, fill: '#0f1a12', stroke: hexA(C.green, 0.6), lw: 2 });
  text('OCP MX 规范应明确写出：', 184, 326, { size: 26, color: C.green, alpha: a2, weight: 700 });
  const items = ['小数位宽 F', 'Dot 微架构（CoFDA / GDFS）', '块/组大小 CS / GS / G', '累加器耦合模式'];
  let cx = 184;
  items.forEach((it, i) => {
    const a = a2 * ease(prog(t, l2 + 0.05 + i * 0.12, l2 + 0.35 + i * 0.12));
    cx += chip(it, cx, 376, C.green, { size: 23, alpha: a, padX: 18, padY: 11 }) + 14;
  });

  const a3 = aT * ease(prog(t, l3 - 0.05, l3 + 0.55));
  if (a3 > 0.001) {
    panel(140, 482, 1640, 110, { r: 22, alpha: a3, fill: '#1a1010', stroke: hexA(C.red, 0.55), lw: 2 });
    text('否则：同一模型、同一格式，跨 GPU 平台无法复现低精度推理结果', 960, 537, { size: 29, color: C.red, align: 'center', alpha: a3, weight: 700 });
  }

  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  panel(140, 626, 1640, 170, { r: 22, alpha: a4, fill: '#14110c', stroke: hexA(C.yellow, 0.5), lw: 2 });
  text('边界（作者自述）', 184, 670, { size: 25, color: C.yellow, alpha: a4, weight: 700 });
  const b = [
    '注意力部分仍保留 BF16；若开 FP8 attention，翻转率还会升到 6.8%',
    '硬件综合基于 28 nm 工艺、500 MHz；RTL 面积/能耗为作者自报，未复现',
  ];
  b.forEach((ln, i) => {
    const a = a4 * ease(prog(t, l4 + 0.05 + i * 0.14, l4 + 0.35 + i * 0.14));
    dot(190, 724 + i * 42, 4, C.yellow, { alpha: a });
    text(ln, 214, 724 + i * 42, { size: 22, color: C.ink, alpha: a });
  });

  const a5 = aT * ease(prog(t, l5 - 0.05, l5 + 0.55));
  if (a5 > 0.001) {
    text('数字均为论文作者自报，未经我们复现', 960, 838, { size: 24, color: C.muted, align: 'center', alpha: a5 });
  }
  const a6 = aT * ease(prog(t, l6 - 0.05, l6 + 0.5));
  if (a6 > 0.001) {
    text('论文解读 · 非官方 · 非结论 · 链接在简介', 960, 892, { size: 24, color: C.muted, align: 'center', alpha: a6 });
    text('arXiv:2612.26952 · Not All Dot Products Are Equal · Jongyeop Kim 等', 960, 932, { size: 21, color: C.dim, align: 'center', alpha: a6 });
  }
  text('画面均为自绘示意 · 据论文 §6–§7 自绘', 960, 980, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
