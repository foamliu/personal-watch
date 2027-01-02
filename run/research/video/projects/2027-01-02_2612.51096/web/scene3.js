'use strict';
/* 场景 3 · 方法：GRPO 预算课程 */
function scene_s3(t) {
  const s = SC.s3;
  const l1 = L('l3_1').start, l2 = L('l3_2').start, l3 = L('l3_3').start, l4 = L('l3_4').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('方法：只在答对时罚长度，预算分三段收紧', 960, 148, { size: 37, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  // 奖励函数卡
  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.55));
  panel(100, 210, 760, 330, { r: 22, alpha: a1, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
  text('奖励：防坍缩的 GRPO 奖励', 140, 258, { size: 27, color: C.blue, alpha: a1, weight: 700 });
  text('没有合法答案框 → 0.0', 160, 322, { size: 25, color: C.red, alpha: a1 });
  text('答错 → 不超过 0.1', 160, 374, { size: 25, color: C.orange, alpha: a1 });
  text('答对 → 1.0 − 超出预算的惩罚（最多 0.5）', 160, 426, { size: 25, color: C.green, alpha: a1 });
  text('⇒ 任何正确答案都严格优于错误答案', 160, 492, { size: 23, color: C.muted, alpha: a1 });

  // 三段课程
  const a2 = aT * ease(prog(t, l2 - 0.05, l2 + 0.55));
  panel(920, 210, 900, 330, { r: 22, alpha: a2, fill: '#14110c', stroke: hexA(C.yellow, 0.5), lw: 2 });
  text('预算课程：目标词元 160 → 25', 960, 258, { size: 27, color: C.yellow, alpha: a2, weight: 700 });
  const phases = [
    ['阶段 A', '步 0–24', '目标 160 · 上限 320', C.green],
    ['阶段 B', '步 25–59', '目标 80 · 上限 288', C.yellow],
    ['阶段 C', '步 60–89', '目标 25 · 上限 224', C.orange],
  ];
  phases.forEach((ph, i) => {
    const a = a2 * ease(prog(t, l2 + 0.05 + i * 0.14, l2 + 0.35 + i * 0.14));
    const y = 314 + i * 66;
    panel(960, y - 28, 820, 54, { r: 14, alpha: a, fill: '#101622', stroke: hexA(ph[3], 0.45), lw: 2 });
    text(ph[0], 990, y + 8, { size: 23, color: ph[3], alpha: a, weight: 700 });
    text(ph[1], 1120, y + 8, { size: 21, color: C.muted, alpha: a });
    text(ph[2], 1330, y + 8, { size: 22, color: C.ink, alpha: a, weight: 600 });
  });

  // 深度范围
  const a3 = aT * ease(prog(t, l3 - 0.05, l3 + 0.55));
  panel(100, 570, 1720, 180, { r: 22, alpha: a3, fill: '#0f1a12', stroke: hexA(C.green, 0.55), lw: 2 });
  text('训练到 12 跳，评估包括没见过的 16 跳', 140, 618, { size: 27, color: C.green, alpha: a3, weight: 700 });
  const ds = ['2', '4', '6', '8', '10', '12', '16'];
  ds.forEach((d, i) => {
    const a = a3 * ease(prog(t, l3 + 0.05 + i * 0.09, l3 + 0.32 + i * 0.09));
    const x = 170 + i * 230;
    const ood = d === '16';
    panel(x, 648, 190, 78, { r: 16, alpha: a, fill: ood ? '#1a1010' : '#101622', stroke: hexA(ood ? C.red : C.green, 0.55), lw: 2 });
    text('d = ' + d, x + 95, 684, { size: 26, color: ood ? C.red : C.ink, align: 'center', alpha: a, weight: 700 });
    if (ood) text('分布外 OOD', x + 95, 712, { size: 20, color: C.red, align: 'center', alpha: a });
  });

  // 收尾
  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  panel(360, 786, 1200, 92, { r: 20, alpha: a4, fill: '#151022', stroke: hexA(C.purple, 0.55), lw: 2 });
  text('90 步 × 3 组对照 → 比较词元数、准确率、循环消融与线性探针', 960, 842, { size: 26, color: C.purple, align: 'center', alpha: a4, weight: 700 });
  text('据论文 §2 Anti-Collapse GRPO Curriculum / 式 (1) 自绘', 960, 980, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
