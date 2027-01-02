'use strict';
/* 场景 2 · 问题：五个处理点 × JSON 的模糊地带 */
function scene_s2(t) {
  const s = SC.s2;
  const l1 = L('l2_1').start, l2 = L('l2_2').start, l3 = L('l2_3').start, l4 = L('l2_4').start, l5 = L('l2_5').start, l6 = L('l2_6').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('工具调用从模型到工具：五个处理点，各自解码', 960, 150, { size: 37, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  // 五个处理点
  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.55));
  const stages = [
    ['① 厂商解码', '从响应取参数文本', C.purple],
    ['② 解析 JSON', 'json.loads / JSON.parse', C.blue],
    ['③ 校验与强制转换', 'Pydantic / Zod / 手写', C.blue],
    ['④ 钩子 / 护栏', '治理层常挂这里', C.orange],
    ['⑤ 调用工具', '副作用按这里的值', C.green],
  ];
  stages.forEach((st, i) => {
    const a = a1 * ease(prog(t, l1 + 0.05 + i * 0.13, l1 + 0.35 + i * 0.13));
    const x = 100 + i * 348;
    panel(x, 226, 316, 150, { r: 20, alpha: a, fill: '#101622', stroke: hexA(st[2], 0.55), lw: 2 });
    text(st[0], x + 20, 272, { size: 25, color: st[2], alpha: a, weight: 700 });
    text(st[1], x + 20, 322, { size: 19, color: C.muted, alpha: a });
    if (i < 4) arrow(x + 320, 300, x + 342, 300, { color: C.dim, lw: 3, head: 10, alpha: a });
  });
  const a2 = aT * ease(prog(t, l2 - 0.05, l2 + 0.55));
  if (a2 > 0.001) {
    text('一次调用的参数，在路上被解码不止一次（读的位置不同，看到的也可能是不同阶段的值）', 960, 410, { size: 23, color: C.muted, align: 'center', alpha: a2 });
  }

  // JSON 标准留白
  const a3 = aT * ease(prog(t, l3 - 0.05, l3 + 0.55));
  if (a3 > 0.001) {
    panel(120, 452, 800, 240, { r: 22, alpha: a3, fill: '#14110c', stroke: hexA(C.yellow, 0.5), lw: 2 });
    text('JSON 标准（RFC 8259）的契约很弱', 160, 498, { size: 27, color: C.yellow, alpha: a3, weight: 700 });
    text('• 整数只在 ±(2^53−1) 内保证精确', 170, 552, { size: 24, color: C.ink, alpha: a3 });
    text('• 重复键：收到软件的行为「不可预测」', 170, 600, { size: 24, color: C.ink, alpha: a3 });
    text('• 孤立代理项 / NaN / Infinity 不在保证内', 170, 648, { size: 24, color: C.ink, alpha: a3 });
  }

  // 11 类形态
  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  if (a4 > 0.001) {
    panel(960, 452, 840, 240, { r: 22, alpha: a4, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
    text('作者构造的 11 类参数形态', 1000, 498, { size: 27, color: C.blue, alpha: a4, weight: 700 });
    const cls = ['重复键', '大整数', '非有限数', '原型键', 'Unicode / 孤立代理项', '宽松语法', '类型强制转换', '键变体', '深层嵌套', '字符串参数'];
    let cx = 1000, cy = 536;
    cls.forEach((c, i) => {
      const a = a4 * ease(prog(t, l4 + 0.05 + i * 0.07, l4 + 0.3 + i * 0.07));
      const w = chip(c, cx, cy, i % 3 === 0 ? C.orange : C.blue, { size: 20, alpha: a, padX: 14, padY: 8 });
      cx += w + 12;
      if (cx > 1650) { cx = 1000; cy += 58; }
    });
  }

  // 解析器差异
  const a5 = aT * ease(prog(t, l5 - 0.05, l5 + 0.55));
  if (a5 > 0.001) {
    panel(120, 728, 720, 120, { r: 20, alpha: a5, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
    text('解析器 A：{"to_account": 2^54+1}', 160, 768, { size: 24, color: C.blue, alpha: a5, weight: 700 });
    text('精确整数 → 不在白名单', 160, 812, { size: 23, color: C.ink, alpha: a5 });
    panel(1080, 728, 720, 120, { r: 20, alpha: a5, fill: '#1a1410', stroke: hexA(C.orange, 0.55), lw: 2 });
    text('解析器 B：{"to_account": 2^54}', 1120, 768, { size: 24, color: C.orange, alpha: a5, weight: 700 });
    text('舍入后 → 正好在白名单', 1120, 812, { size: 23, color: C.ink, alpha: a5 });
    text('≠', 960, 788, { size: 52, color: C.red, align: 'center', alpha: a5, weight: 800 });
  }
  const a6 = aT * ease(prog(t, l6 - 0.05, l6 + 0.5));
  if (a6 > 0.001) {
    panel(360, 876, 1200, 74, { r: 18, alpha: a6, fill: '#151022', stroke: hexA(C.purple, 0.55), lw: 2 });
    text('解析器差异（parser differential）· 类似 HTTP 请求走私 / 证书解析差异', 960, 914, { size: 25, color: C.purple, align: 'center', alpha: a6, weight: 700 });
  }
  text('据论文 §2 背景与 §3.1 样本分类自绘 · 示意', 960, 980, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
