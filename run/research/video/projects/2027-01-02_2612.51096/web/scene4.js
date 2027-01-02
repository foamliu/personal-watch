'use strict';
/* 场景 4 · 结果：省词元，但没藏进隐藏层 */
function scene_s4(t) {
  const s = SC.s4;
  const l1 = L('l4_1').start, l2 = L('l4_2').start, l3 = L('l4_3').start, l4 = L('l4_4').start,
        l5 = L('l4_5').start, l6 = L('l4_6').start, l7 = L('l4_7').start, l8 = L('l4_8').start,
        l9 = L('l4_9').start, l10 = L('l4_10').start, l11 = L('l4_11').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('结果：三循环更省词元，但推理没藏进隐藏层', 960, 140, { size: 36, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  // 卡 1：320 词元上限下的准确率
  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.55));
  panel(100, 190, 790, 250, { r: 20, alpha: a1, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
  text('320 词元上限下的准确率', 136, 232, { size: 25, color: C.blue, alpha: a1, weight: 700 });
  const rows = [
    ['R0', '12.5%', '0%', C.orange],
    ['R1', '100%', '100%', C.blue],
    ['R2', '95.8%', '95.8%', C.green],
  ];
  text('模型', 150, 274, { size: 18, color: C.muted, alpha: a1 });
  text('d = 12', 420, 274, { size: 18, color: C.muted, alpha: a1 });
  text('d = 16（OOD）', 610, 274, { size: 18, color: C.muted, alpha: a1 });
  rows.forEach((r, i) => {
    const a = a1 * ease(prog(t, l2 - 0.05 + i * 0.1, l2 + 0.25 + i * 0.1));
    const y = 330 + i * 42;
    text(r[0], 150, y, { size: 24, color: r[3], alpha: a, weight: 800 });
    text(r[1], 420, y, { size: 24, color: C.ink, alpha: a, weight: 600 });
    text(r[2], 610, y, { size: 24, color: C.ink, alpha: a, weight: 600 });
  });

  // 卡 2：词元数对比
  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  panel(930, 190, 890, 250, { r: 20, alpha: a4, fill: '#0f1a12', stroke: hexA(C.green, 0.55), lw: 2 });
  text('每道题的平均词元数：R2 比 R1 少 30–37%', 966, 232, { size: 25, color: C.green, alpha: a4, weight: 700 });
  const bars = [
    ['d = 12', 148.5, 93.9, '30–37%'],
    ['d = 16', 185.5, 129.8, ''],
  ];
  bars.forEach((b, i) => {
    const a = a4 * ease(prog(t, l5 - 0.05 + i * 0.15, l5 + 0.35 + i * 0.15));
    const y = 282 + i * 78;
    text(b[0], 966, y + 22, { size: 21, color: C.muted, alpha: a, weight: 700 });
    text('R1 ' + b[1], 1070, y + 6, { size: 19, color: C.blue, alpha: a });
    panel(1070, y + 14, 360 * (b[1] / 200), 16, { r: 8, alpha: a * 0.85, fill: hexA(C.blue, 0.5), stroke: hexA(C.blue, 0.8), lw: 1 });
    text('R2 ' + b[2], 1070, y + 46, { size: 19, color: C.green, alpha: a });
    panel(1070, y + 54, 360 * (b[2] / 200), 16, { r: 8, alpha: a * 0.9, fill: hexA(C.green, 0.55), stroke: hexA(C.green, 0.85), lw: 1 });
  });

  // 卡 3：循环消融
  const a6 = aT * ease(prog(t, l6 - 0.05, l6 + 0.55));
  panel(100, 466, 790, 220, { r: 20, alpha: a6, fill: '#14110c', stroke: hexA(C.yellow, 0.5), lw: 2 });
  text('把 R2 从 L=3 降到 L=1：思维链立刻膨胀 +63%', 136, 508, { size: 24, color: C.yellow, alpha: a6, weight: 700 });
  text('93.9 → 153.1 词元（d=12）', 136, 556, { size: 26, color: C.ink, alpha: a6, weight: 600 });
  const a7 = aT * ease(prog(t, l7 - 0.05, l7 + 0.55));
  if (a7 > 0.001) {
    panel(136, 580, 718, 84, { r: 16, alpha: a7, fill: '#0f1a12', stroke: hexA(C.green, 0.5), lw: 2 });
    text('外推 L=5,7：d=12 稳住，未见过的 d=16 准确率 → 100%', 160, 632, { size: 23, color: C.green, alpha: a7, weight: 700 });
  }

  // 卡 4：探针
  const a8 = aT * ease(prog(t, l8 - 0.05, l8 + 0.55));
  panel(930, 466, 890, 220, { r: 20, alpha: a8, fill: '#151022', stroke: hexA(C.purple, 0.55), lw: 2 });
  text('线性探针：隐藏层里解码了什么？', 966, 508, { size: 25, color: C.purple, alpha: a8, weight: 700 });
  const probe = [
    ['起始节点 s0 · 第 2 轮循环', '字母 +21 pp · 数字 +16 pp', C.green],
    ['后续节点 s1 … s6 · 每一轮', '随机水平（无多跳组合）', C.red],
  ];
  probe.forEach((p, i) => {
    const a = a8 * ease(prog(t, l8 + 0.05 + i * 0.16, l8 + 0.35 + i * 0.16));
    const y = 552 + i * 44;
    dot(982, y, 6, p[2], { alpha: a });
    text(p[0], 1004, y + 7, { size: 21, color: C.ink, alpha: a, weight: 600 });
    text(p[1], 1400, y + 7, { size: 21, color: p[2], alpha: a, weight: 700 });
  });
  const a9 = aT * ease(prog(t, l9 - 0.05, l9 + 0.5));
  if (a9 > 0.001) text('⇒ 没有潜空间多跳组合；文字里仍逐跳打印', 966, 648, { size: 21, color: C.muted, alpha: a9 });

  // 卡 5：时延
  const a10 = aT * ease(prog(t, l10 - 0.05, l10 + 0.55));
  panel(100, 708, 1720, 150, { r: 20, alpha: a10, fill: '#101622', stroke: hexA(C.orange, 0.5), lw: 2 });
  text('A100-40GB 实际耗时：省词元 ≠ 省墙钟时间', 140, 752, { size: 25, color: C.orange, alpha: a10, weight: 700 });
  const lat = [
    ['每词元解码', '三循环约慢 2.45×', C.orange],
    ['R0 → R2（d=12）', '21.12s → 6.73s（快 3.14×）', C.green],
    ['R1 vs R2（d=12）', '4.35s 对 6.73s · 单循环仍更快', C.blue],
  ];
  lat.forEach((it, i) => {
    const a = a10 * ease(prog(t, (i === 2 ? l11 : l10) - 0.05 + i * 0.06, (i === 2 ? l11 : l10) + 0.3 + i * 0.06));
    const x = 140 + i * 570;
    panel(x, 774, 530, 64, { r: 14, alpha: a, fill: '#0b0e14', stroke: hexA(it[2], 0.45), lw: 2 });
    text(it[0], x + 20, 800, { size: 19, color: C.muted, alpha: a });
    text(it[1], x + 20, 826, { size: 21, color: it[2], alpha: a, weight: 700 });
  });
  text('据论文 §3 / Table 1–4 / Figure 3–5 自绘 · 作者自报，未复现', 960, 980, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
