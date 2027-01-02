'use strict';
/* 场景 5 · 结论与边界：读已校验的对象 */
function scene_s5(t) {
  const s = SC.s5;
  const l1 = L('l5_1').start, l2 = L('l5_2').start, l3 = L('l5_3').start, l4 = L('l5_4').start, l5 = L('l5_5').start, l6 = L('l5_6').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('结论：检查要看到工具真正执行的那一次', 960, 148, { size: 38, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  // 安全位置
  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.55));
  panel(100, 214, 820, 230, { r: 22, alpha: a1, fill: '#0f1a12', stroke: hexA(C.green, 0.55), lw: 2 });
  checkBadge(170, 280, 30, C.green, { alpha: a1 });
  text('读取「工具已校验的参数对象」', 220, 280, { size: 29, color: C.green, alpha: a1, weight: 700 });
  text('• 3 个钩子位置：每次观测都等于执行值', 230, 336, { size: 23, color: C.ink, alpha: a1 });
  text('• 工具级 Tenuo 配置：60 / 60 单元格一致', 230, 382, { size: 23, color: C.ink, alpha: a1 });

  // 证据/否定
  const a2 = aT * ease(prog(t, l2 - 0.05, l2 + 0.55));
  panel(960, 214, 860, 230, { r: 22, alpha: a2, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
  text('作者对治理层建设者的四条建议', 996, 258, { size: 26, color: C.blue, alpha: a2, weight: 700 });
  const recs = [
    '优先读已校验对象；早读的网关只作参考或在工具处复核',
    '在执行工具的运行时里解析；大整数当字符串传',
    '检查钩子读的属性是否真有值；先解码再匹配',
    '显式决定：解析不了的调用 fail-open 还是 fail-closed',
  ];
  recs.forEach((r, i) => {
    const a = a2 * ease(prog(t, l2 + 0.05 + i * 0.14, l2 + 0.35 + i * 0.14));
    dot(1010, 318 + i * 36, 5, C.blue, { alpha: a });
    text(r, 1034, 318 + i * 36, { size: 21, color: C.ink, alpha: a });
  });

  // 边界
  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  panel(100, 470, 1720, 210, { r: 22, alpha: a4, fill: '#14110c', stroke: hexA(C.yellow, 0.5), lw: 2 });
  text('边界（作者自述 + 我们的观察）', 140, 514, { size: 27, color: C.yellow, alpha: a4, weight: 700 });
  const b = [
    '样本是手工构造的，所有计数都属于这批样本与这条策略，不是发病率或流行率估计',
    '只测可观测差异，不证明在真实部署中可被利用；模型与投递被 mock，单机 Windows 11 + 固定版本',
    '作者自己的系统只测了参数规则组；作者自报、未复现（预印本 v1）',
  ];
  b.forEach((ln, i) => {
    const a = a4 * ease(prog(t, l4 + 0.05 + i * 0.14, l4 + 0.35 + i * 0.14));
    dot(150, 566 + i * 40, 4, C.yellow, { alpha: a });
    text(ln, 174, 566 + i * 40, { size: 21, color: C.ink, alpha: a });
  });

  // 金句
  const a5 = aT * ease(prog(t, l5 - 0.05, l5 + 0.55));
  if (a5 > 0.001) {
    panel(260, 712, 1400, 104, { r: 22, alpha: a5, fill: '#151022', stroke: hexA(C.purple, 0.6), lw: 2 });
    text('安全不是多设一层检查，而是确认检查看到的 = 真正执行的那次', 960, 764, { size: 31, color: C.purple, align: 'center', alpha: a5, weight: 800 });
  }
  const a6 = aT * ease(prog(t, l6 - 0.05, l6 + 0.5));
  if (a6 > 0.001) {
    text('论文解读 · 非官方 · 非结论 · 作者自报数字，未复现 · 链接在简介', 960, 862, { size: 24, color: C.muted, align: 'center', alpha: a6 });
    text('arXiv:2612.50997v1 · Two Parsers, One Tool Call · Animesh Shaw', 960, 904, { size: 22, color: C.dim, align: 'center', alpha: a6 });
  }
  text('据论文 §5–§7 自绘 · 画面均为自绘示意', 960, 980, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
