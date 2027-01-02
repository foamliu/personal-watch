'use strict';
/* 场景 1 · 多跑的循环，把推理藏起来了吗 */
function scene_s1(t) {
  const s = SC.s1;
  const l1 = L('l1_1').start, l2 = L('l1_2').start, l3 = L('l1_3').start, l4 = L('l1_4').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('多跑的循环，会把推理藏进隐藏层吗？', 960, 150, { size: 40, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  // 左：水平更长的思维链
  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.55));
  panel(140, 226, 740, 300, { r: 22, alpha: a1, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
  text('水平：更长的思维链（CoT）', 180, 272, { size: 28, color: C.blue, alpha: a1, weight: 700 });
  const hops = ['1', '2', '3', '4', '5', '…', '12'];
  let hx = 180;
  hops.forEach((h, i) => {
    const a = a1 * ease(prog(t, l1 + 0.05 + i * 0.09, l1 + 0.35 + i * 0.09));
    const w = chip(h === '…' ? '……' : (h === '12' ? '第 12 跳' : '第 ' + h + ' 跳'), hx, 322, C.blue, { size: 21, alpha: a, padX: 14, padY: 10 });
    hx += w + 12;
  });
  text('词元越写越长，时延与 KV 缓存线性涨', 180, 430, { size: 23, color: C.muted, alpha: a1 });

  // 右：垂直循环块
  const a2 = aT * ease(prog(t, l1 + 0.15, l1 + 0.75));
  panel(1040, 226, 740, 300, { r: 22, alpha: a2, fill: '#0f1a12', stroke: hexA(C.green, 0.55), lw: 2 });
  text('垂直：循环块跑 L 遍', 1080, 272, { size: 28, color: C.green, alpha: a2, weight: 700 });
  for (let i = 0; i < 3; i++) {
    const a = a2 * ease(prog(t, l1 + 0.2 + i * 0.15, l1 + 0.5 + i * 0.15));
    const y = 306 + i * 56;
    panel(1120, y, 420, 44, { r: 12, alpha: a, fill: '#101622', stroke: hexA(C.green, 0.5), lw: 2 });
    text('12 层核心（第 ' + (i + 1) + ' 遍）', 1340, y + 29, { size: 21, color: C.ink, align: 'center', alpha: a });
    if (i > 0) arrow(1560, y - 8, 1560, y + 4, { color: C.green, lw: 3, head: 9, alpha: a });
  }
  text('同一个词元，多花循环算力', 1600, 352, { size: 22, color: C.muted, alpha: a2 });
  text('L = 1 / 3 / 5 / 7', 1600, 392, { size: 23, color: C.green, alpha: a2, weight: 700 });

  // 问题
  const a3 = aT * ease(prog(t, l2 - 0.05, l2 + 0.55));
  panel(360, 556, 1200, 112, { r: 22, alpha: a3, fill: '#151022', stroke: hexA(C.purple, 0.6), lw: 2 });
  text('压短思维链后，多出的循环把中间推理藏进隐藏层了吗？', 960, 620, { size: 32, color: C.purple, align: 'center', alpha: a3, weight: 700 });

  // 回答
  const a34 = aT * ease(prog(t, l3 - 0.05, l3 + 0.55));
  if (a34 > 0.001) {
    cross(360, 752, 34, C.red, { alpha: a34 });
    text('没有', 420, 762, { size: 44, color: C.red, alpha: a34, weight: 800 });
  }
  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  if (a4 > 0.001) {
    panel(620, 700, 1120, 120, { r: 22, alpha: a4, fill: '#0f1a12', stroke: hexA(C.green, 0.6), lw: 2 });
    text('压缩的是说话的脚手架，不是把推理搬进隐状态', 1180, 766, { size: 32, color: C.green, align: 'center', alpha: a4, weight: 700 });
  }
  text('画面均为自绘 · 示意 · 论文解读（非官方）', 960, 978, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
