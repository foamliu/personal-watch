'use strict';
/* 场景 2 · 问题与设置：三组对照 */
function scene_s2(t) {
  const s = SC.s2;
  const l1 = L('l2_1').start, l2 = L('l2_2').start, l3 = L('l2_3').start, l4 = L('l2_4').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('实验设置：一个可变循环模型，三组对照', 960, 148, { size: 38, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  // 模型卡
  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.55));
  panel(100, 210, 760, 250, { r: 22, alpha: a1, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
  text('TML-d24-varloop-research', 140, 256, { size: 27, color: C.blue, alpha: a1, weight: 700 });
  const nums = [['26.4B', '参数 · MoE'], ['12 层', '可循环核心'], ['L', '循环遍数']];
  nums.forEach((n, i) => {
    const a = a1 * ease(prog(t, l1 + 0.05 + i * 0.12, l1 + 0.35 + i * 0.12));
    panel(140 + i * 235, 290, 215, 100, { r: 16, alpha: a, fill: '#101622', stroke: hexA(C.blue, 0.4), lw: 2 });
    text(n[0], 247 + i * 235, 344, { size: 34, color: C.ink, align: 'center', alpha: a, weight: 800 });
    text(n[1], 247 + i * 235, 378, { size: 18, color: C.muted, align: 'center', alpha: a });
  });
  text('Thinking Machines Lab 开源 · 4-bit QLoRA · 单张 A100-40GB', 140, 432, { size: 20, color: C.muted, alpha: a1 });

  // 任务：d 跳指针追踪
  const a2 = aT * ease(prog(t, l2 - 0.05, l2 + 0.55));
  panel(920, 210, 900, 250, { r: 22, alpha: a2, fill: '#0f1a12', stroke: hexA(C.green, 0.55), lw: 2 });
  text('任务：d 跳有向指针追踪', 960, 256, { size: 27, color: C.green, alpha: a2, weight: 700 });
  const nd = ['s0', 's1', 's2', '…', 'sd'];
  nd.forEach((n, i) => {
    const a = a2 * ease(prog(t, l2 + 0.05 + i * 0.1, l2 + 0.3 + i * 0.1));
    const x = 980 + i * 165;
    if (i > 0) arrow(x - 28, 330, x - 6, 330, { color: C.green, lw: 3, head: 9, alpha: a });
    dot(x + 24, 330, 22, C.green, { alpha: a * 0.9 });
    text(n, x + 24, 338, { size: 20, color: '#0b0e14', align: 'center', alpha: a, weight: 800 });
  });
  text('终点 s_d 写进 \\boxed{} · 打乱边表 + 干扰边', 960, 402, { size: 21, color: C.muted, alpha: a2 });
  text('d ∈ {2, 4, 6, 8, 12, 16} · 16 为分布外', 960, 438, { size: 21, color: C.green, alpha: a2 });

  // 固定变量
  const a3 = aT * ease(prog(t, l3 - 0.05, l3 + 0.55));
  panel(100, 490, 1720, 96, { r: 20, alpha: a3, fill: '#14110c', stroke: hexA(C.yellow, 0.5), lw: 2 });
  text('三组对照严格固定：', 140, 546, { size: 24, color: C.yellow, alpha: a3, weight: 700 });
  const fixes = ['基座权重', '提示流', 'LoRA 结构', '随机种子'];
  let fx = 400;
  fixes.forEach((f, i) => {
    const a = a3 * ease(prog(t, l3 + 0.05 + i * 0.1, l3 + 0.32 + i * 0.1));
    fx += chip(f, fx, 520, C.yellow, { size: 22, alpha: a, padX: 18, padY: 10 }) + 18;
  });

  // 三组
  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  const groups = [
    ['R0', 'L = 3 · 不压缩', '无约束对照', C.orange],
    ['R1', 'L = 1 · 压缩', '单循环压缩', C.blue],
    ['R2', 'L = 3 · 压缩', '三循环压缩', C.green],
  ];
  groups.forEach((g, i) => {
    const a = a4 * ease(prog(t, l4 + 0.03 + i * 0.14, l4 + 0.33 + i * 0.14));
    const x = 140 + i * 580;
    panel(x, 618, 540, 190, { r: 22, alpha: a, fill: '#101622', stroke: hexA(g[3], 0.6), lw: 2 });
    text(g[0], x + 36, 684, { size: 44, color: g[3], alpha: a, weight: 800 });
    text(g[1], x + 160, 670, { size: 27, color: C.ink, alpha: a, weight: 700 });
    text(g[2], x + 160, 718, { size: 22, color: C.muted, alpha: a });
    text(i === 0 ? '30 步 GRPO' : '90 步 GRPO', x + 36, 778, { size: 20, color: g[3], alpha: a });
  });
  text('据论文 §2 Experimental Setup / Table 2 自绘 · 示意', 960, 980, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
