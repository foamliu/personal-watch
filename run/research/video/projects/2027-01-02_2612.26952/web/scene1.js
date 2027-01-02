'use strict';
/* 场景 1 · 同一模型，换个 GPU 答案就变 */
function scene_s1(t) {
  const s = SC.s1;
  const l1 = L('l1_1').start, l2 = L('l1_2').start, l3 = L('l1_3').start, l4 = L('l1_4').start, l5 = L('l1_5').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('同一个模型，换个 GPU，答案会变吗？', 960, 150, { size: 40, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.55));
  panel(180, 232, 700, 190, { r: 24, alpha: a1, fill: '#101622', stroke: hexA(C.blue, 0.55), lw: 2 });
  text('同一个模型', 530, 282, { size: 30, color: C.blue, align: 'center', alpha: a1, weight: 700 });
  text('FP8 / MXFP4 相同量化格式', 530, 330, { size: 24, color: C.ink, align: 'center', alpha: a1 });
  text('固定软件与权重', 530, 376, { size: 22, color: C.muted, align: 'center', alpha: a1 });

  const a2 = aT * ease(prog(t, l2 - 0.05, l2 + 0.45));
  if (a2 > 0.001) {
    text('会', 960, 330, { size: 92, color: C.red, align: 'center', alpha: a2, weight: 800 });
  }

  const a3 = aT * ease(prog(t, l3 - 0.05, l3 + 0.55));
  panel(1040, 232, 700, 190, { r: 24, alpha: a3, fill: '#101622', stroke: hexA(C.orange, 0.55), lw: 2 });
  text('换一块 GPU', 1390, 282, { size: 30, color: C.orange, align: 'center', alpha: a3, weight: 700 });
  text('Hopper (H100) ↔ Blackwell', 1390, 330, { size: 24, color: C.ink, align: 'center', alpha: a3 });
  text('同一套推理代码', 1390, 376, { size: 22, color: C.muted, align: 'center', alpha: a3 });

  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  if (a4 > 0.001) {
    panel(300, 468, 1320, 220, { r: 26, alpha: a4, fill: '#1a1010', stroke: hexA(C.red, 0.55), lw: 2 });
    text('WinoGrande 预测翻转率', 960, 522, { size: 28, color: C.muted, align: 'center', alpha: a4 });
    text('5.2%', 960, 608, { size: 96, color: C.red, align: 'center', alpha: a4, weight: 800 });
    text('同一道题，两个 GPU 给出不同答案', 960, 668, { size: 23, color: C.ink, align: 'center', alpha: a4 });
  }

  const a5 = aT * ease(prog(t, l5 - 0.05, l5 + 0.55));
  if (a5 > 0.001) {
    const items = [['PIQA 1.6%', C.blue], ['ARC-C 5.1%', C.purple], ['WinoGrande 5.2%', C.red]];
    let total = 0, widths = [];
    items.forEach((it) => { ctx.save(); ctx.font = `600 25px ${FZH}`; const w = ctx.measureText(it[0]).width + 40; widths.push(w); total += w + 18; ctx.restore(); });
    let cx = 960 - (total - 18) / 2;
    items.forEach((it, i) => {
      const a = a5 * ease(prog(t, l5 + 0.05 + i * 0.12, l5 + 0.35 + i * 0.12));
      chip(it[0], cx, 742, it[1], { size: 25, alpha: a, padX: 20, padY: 12 });
      cx += widths[i] + 18;
    });
    text('翻转是双向的：不是精度高就一定赢', 960, 836, { size: 27, color: C.yellow, align: 'center', alpha: a5, weight: 700 });
  }
  text('画面均为自绘 · 示意 · 论文解读（非官方）', 960, 978, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
