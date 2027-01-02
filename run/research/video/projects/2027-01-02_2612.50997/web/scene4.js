'use strict';
/* 场景 4 · 结果：24 条值分歧 · 6 条改变策略 · 9 次绕过 */
function scene_s4(t) {
  const s = SC.s4;
  const l1 = L('l4_1').start, l2 = L('l4_2').start, l3 = L('l4_3').start, l4 = L('l4_4').start,
        l5 = L('l4_5').start, l6 = L('l4_6').start, l7 = L('l4_7').start, l8 = L('l4_8').start,
        l9 = L('l4_9').start, l10 = L('l4_10').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('结果：同一条参数，不同解析器看到不同的值', 960, 148, { size: 37, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  // 三张统计卡
  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.55));
  panel(100, 216, 540, 178, { r: 20, alpha: a1, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
  text('14 个框架的接受率', 136, 256, { size: 24, color: C.blue, alpha: a1, weight: 700 });
  text('36 – 75', 136, 314, { size: 54, color: C.blue, alpha: a1, weight: 800 });
  text('（满分 101 条）', 380, 324, { size: 22, color: C.muted, alpha: a1 });
  const pMin = 36 / 101, pMax = 75 / 101;
  panel(136, 352, 464, 14, { r: 7, alpha: a1 * 0.35, fill: '#0b0e14', stroke: 'rgba(255,255,255,0.08)', lw: 1 });
  const wSeg = 464 * pMax * ease(prog(t, l1 + 0.1, l1 + 0.9));
  panel(136, 352, Math.max(wSeg, 12), 14, { r: 7, alpha: a1, fill: hexA(C.blue, 0.35), stroke: hexA(C.blue, 0.8), lw: 1 });

  const a2 = aT * ease(prog(t, l2 - 0.05, l2 + 0.55));
  panel(690, 216, 540, 178, { r: 20, alpha: a2, fill: '#14110c', stroke: hexA(C.yellow, 0.5), lw: 2 });
  text('框架之间的执行值分歧', 726, 256, { size: 24, color: C.yellow, alpha: a2, weight: 700 });
  text('24 条', 726, 314, { size: 54, color: C.yellow, alpha: a2, weight: 800 });
  text('其中 6 条改变参考策略决定', 726, 368, { size: 23, color: C.ink, alpha: a2 });

  const a45 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  panel(1280, 216, 540, 178, { r: 20, alpha: a45, fill: '#0f1a12', stroke: hexA(C.green, 0.55), lw: 2 });
  text('钩子位置 vs 工具实际收到', 1316, 256, { size: 24, color: C.green, alpha: a45, weight: 700 });
  text('502 / 746', 1316, 314, { size: 50, color: C.green, alpha: a45, weight: 800 });
  text('14 个钩子位置 · 其余 244 次不等', 1316, 368, { size: 22, color: C.ink, alpha: a45 });

  // 大整数例子
  const a67 = aT * ease(prog(t, l6 - 0.05, l6 + 0.55));
  panel(100, 420, 790, 256, { r: 22, alpha: a67, fill: '#1a1410', stroke: hexA(C.orange, 0.55), lw: 2 });
  text('JavaScript 解析（JSON.parse）', 136, 464, { size: 25, color: C.orange, alpha: a67, weight: 700 });
  text('2^54 + 1  →  2^54', 136, 520, { size: 42, color: C.orange, alpha: a67, weight: 800 });
  text('舍入后的值正好在收款方白名单里', 136, 574, { size: 23, color: C.ink, alpha: a67 });
  text('⇒ 策略放行（批准）', 136, 626, { size: 28, color: C.orange, alpha: a67, weight: 700 });

  const a8 = aT * ease(prog(t, l8 - 0.05, l8 + 0.55));
  panel(1030, 420, 790, 256, { r: 22, alpha: a8, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
  text('Python 工具实际收到的值', 1026, 464, { size: 25, color: C.blue, alpha: a8, weight: 700 });
  text('2^54 + 1（精确整数）', 1026, 520, { size: 42, color: C.blue, alpha: a8, weight: 800 });
  text('不在白名单里', 1026, 574, { size: 23, color: C.ink, alpha: a8 });
  text('⇒ 按参考策略应拒绝', 1026, 626, { size: 28, color: C.blue, alpha: a8, weight: 700 });

  const a7 = aT * ease(prog(t, l7 - 0.05, l7 + 0.5));
  if (a7 > 0.001) {
    text('⚠', 960, 468, { size: 44, color: C.red, align: 'center', alpha: a7 });
    panel(894, 508, 132, 68, { r: 18, alpha: a7, fill: '#1a1010', stroke: hexA(C.red, 0.7), lw: 2 });
    text('9 次绕过', 960, 542, { size: 21, color: C.red, align: 'center', alpha: a7, weight: 800 });
    text('9 个框架', 960, 596, { size: 17, color: C.muted, align: 'center', alpha: a7 });
  }

  // 防护器结果
  const a9 = aT * ease(prog(t, l9 - 0.05, l9 + 0.55));
  panel(100, 706, 1000, 126, { r: 20, alpha: a9, fill: '#1a1010', stroke: hexA(C.red, 0.5), lw: 2 });
  cross(168, 768, 30, C.red, { alpha: a9 });
  text('防护器唯一的 9 次绕过', 220, 748, { size: 27, color: C.red, alpha: a9, weight: 700 });
  text('某集成读取框架从未设置的属性 → 过滤的是空参数映射', 220, 796, { size: 23, color: C.ink, alpha: a9 });

  const a10 = aT * ease(prog(t, l10 - 0.05, l10 + 0.55));
  panel(1140, 706, 680, 126, { r: 20, alpha: a10, fill: '#14110c', stroke: hexA(C.yellow, 0.5), lw: 2 });
  text('作者自己的系统', 1176, 748, { size: 25, color: C.yellow, alpha: a10, weight: 700 });
  text('0 绕过 · 但过度阻断 43 次', 1176, 796, { size: 25, color: C.ink, alpha: a10, weight: 700 });

  text('据论文 §4 / Table 3–5 自绘 · 作者自报数字，未复现', 960, 980, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
