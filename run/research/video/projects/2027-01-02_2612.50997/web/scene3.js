'use strict';
/* 场景 3 · 方法：101 条样本 × 14 个智能体栈 */
function scene_s3(t) {
  const s = SC.s3;
  const l1 = L('l3_1').start, l2 = L('l3_2').start, l3 = L('l3_3').start, l4 = L('l3_4').start, l5 = L('l3_5').start, l6 = L('l3_6').start;
  const aT = win(t, s.start + 0.05, s.start + 0.55, s.end - 0.3, s.end + 0.05);
  if (aT <= 0.001) return;

  text('方法：101 条参数样本 × 14 个智能体栈，全部本地运行', 960, 150, { size: 36, color: C.ink, align: 'center', alpha: aT, weight: 700 });

  // 样本
  const a1 = aT * ease(prog(t, l1 - 0.05, l1 + 0.55));
  panel(100, 228, 760, 300, { r: 22, alpha: a1, fill: '#0f1420', stroke: hexA(C.blue, 0.55), lw: 2 });
  text('样本语料：101 条 × 11 类', 140, 274, { size: 28, color: C.blue, alpha: a1, weight: 700 });
  text('每条样本 = 模型会发出的工具调用参数字符串', 140, 322, { size: 22, color: C.muted, alpha: a1 });
  const cls = ['重复键', '大整数', '非有限数', '原型键', '孤立代理项', '宽松语法', '类型强制',
               '键变体', '字符串参数', '深层嵌套', '控制组'];
  let cx = 140, cy = 360;
  cls.forEach((c, i) => {
    const a = a1 * ease(prog(t, l2 - 0.05 + i * 0.05, l2 + 0.25 + i * 0.05));
    const w = chip(c, cx, cy, i === 10 ? C.green : (i % 2 ? C.orange : C.blue), { size: 19, alpha: a, padX: 13, padY: 8 });
    cx += w + 10;
    if (cx > 760) { cx = 140; cy += 52; }
  });
  text('确定性脚本生成；重跑字节完全一致', 140, 500, { size: 20, color: C.dim, alpha: a1 });

  // 14 个框架
  const a3 = aT * ease(prog(t, l3 - 0.05, l3 + 0.55));
  panel(900, 228, 920, 300, { r: 22, alpha: a3, fill: '#0f1a12', stroke: hexA(C.green, 0.55), lw: 2 });
  text('14 个智能体栈（9 Python + 5 TypeScript）', 940, 274, { size: 27, color: C.green, alpha: a3, weight: 700 });
  const py = [
    'LangChain/LangGraph (Py)', 'CrewAI', 'LlamaIndex', 'OpenAI Agents (Py)',
    'Pydantic AI', 'AutoGen', 'Google ADK', 'smolagents', 'MCP SDK (Py)',
  ];
  const ts = ['Vercel AI SDK', 'LangChain.js', 'OpenAI Agents (JS)', 'MCP SDK (TS)', 'Mastra'];
  const a4 = aT * ease(prog(t, l4 - 0.05, l4 + 0.55));
  const aHead = a4 * ease(prog(t, l4, l4 + 0.3));
  text('Python ×9', 940, 304, { size: 18, color: C.blue, alpha: aHead, weight: 700 });
  text('TypeScript ×5', 1500, 304, { size: 18, color: C.orange, alpha: aHead, weight: 700 });
  py.forEach((f, i) => {
    const col = i < 5 ? 0 : 1;
    const row = i < 5 ? i : i - 5;
    const x = col === 0 ? 940 : 1205;
    const y = 338 + row * 34;
    const a = a4 * ease(prog(t, l4 + 0.02 + i * 0.035, l4 + 0.26 + i * 0.035));
    dot(x - 11, y, 4, C.blue, { alpha: a });
    text(f, x, y, { size: 18, color: C.ink, alpha: a, weight: 500 });
  });
  ts.forEach((f, i) => {
    const x = 1500;
    const y = 338 + i * 34;
    const a = a4 * ease(prog(t, l4 + 0.03 + i * 0.035, l4 + 0.27 + i * 0.035));
    dot(x - 11, y, 4, C.orange, { alpha: a });
    text(f, x, y, { size: 18, color: C.ink, alpha: a, weight: 500 });
  });
  text('本地 OpenAI 兼容 mock 模型 · 全程零网络模型调用', 940, 506, { size: 20, color: C.muted, alpha: a4 });

  // 参考策略 / 三个工具
  const a5 = aT * ease(prog(t, l5 - 0.05, l5 + 0.55));
  panel(100, 556, 1720, 180, { r: 22, alpha: a5, fill: '#101622', stroke: hexA(C.yellow, 0.45), lw: 2 });
  text('三个工具 + 参考策略（例：转账金额 0 < amount ≤ 1000 且收款方在白名单）', 140, 602, { size: 26, color: C.yellow, alpha: a5, weight: 700 });
  const tools = [
    ['transfer_funds(amount, to_account)', '金额上限 + 收款方白名单', C.blue],
    ['read_file(path)', '必须在 /srv/data/ 下，无 ..、无 NUL', C.green],
    ['run_query(sql, readonly)', 'readonly 为真，且无 DROP', C.purple],
  ];
  tools.forEach((tl, i) => {
    const a = a5 * ease(prog(t, l5 + 0.05 + i * 0.12, l5 + 0.35 + i * 0.12));
    panel(140 + i * 570, 632, 540, 82, { r: 16, alpha: a, fill: '#0f1420', stroke: hexA(tl[2], 0.5), lw: 2 });
    text(tl[0], 164 + i * 570, 660, { size: 20, color: tl[2], alpha: a, weight: 700 });
    text(tl[1], 164 + i * 570, 692, { size: 18, color: C.ink, alpha: a });
  });

  // 比较对象 + 4242
  const a6 = aT * ease(prog(t, l6 - 0.05, l6 + 0.55));
  if (a6 > 0.001) {
    panel(100, 766, 1720, 140, { r: 22, alpha: a6, fill: '#151022', stroke: hexA(C.purple, 0.55), lw: 2 });
    text('4,242 次运行：比较「工具实际收到的值」 vs 三方视角', 140, 810, { size: 28, color: C.purple, alpha: a6, weight: 700 });
    const cmp = ['每个有文档的预执行钩子', '3 种裸 JSON 解析器（网关）', '4 个治理库 × 8 种配置'];
    let xx = 140;
    cmp.forEach((c, i) => {
      const a = a6 * ease(prog(t, l6 + 0.05 + i * 0.12, l6 + 0.35 + i * 0.12));
      xx += chip(c, xx, 842, C.purple, { size: 22, alpha: a, padX: 18, padY: 10 }) + 16;
    });
    text('每个不一致的单元格都被归因到具体原因', 140 + 1150, 870, { size: 20, color: C.muted, alpha: a6 });
  }
  text('据论文 §3 方法 / Table 2 自绘 · 作者自报', 960, 980, { size: 20, color: C.dim, align: 'center', alpha: aT });
}
