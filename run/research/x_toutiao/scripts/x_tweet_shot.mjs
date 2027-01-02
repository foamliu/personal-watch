// x_tweet_shot.mjs —— 用 CDP 9222（已登录 X 的 Chrome）打开某作者主页、截第 N 条推文卡片
//
// 用法:  node x_tweet_shot.mjs [port=9222] [handle=sainingxie] [out=/tmp/x_shot.png] [idx=0]
// 依赖:  Node >= 22（内置 WebSocket / fetch）
// 实测:  2027-01-02 @sainingxie 首条 → 1196x580 → trim 后 1196x292
//
// ⚠️ 三条硬规矩（踩过的坑）:
//   ① 不要先 scrollIntoView 再量 —— X 是虚拟列表，滚走元素会被卸载（article 数变 0）
//   ② 不要用 captureBeyondViewport:true —— 会截出白图（3-4KB）
//   ③ 要等约 10s 让它渲染（14s 也一样，不是没加载完）

import fs from 'node:fs';

const PORT = process.argv[2] || '9222';
const HANDLE = process.argv[3] || 'sainingxie';
const OUT = process.argv[4] || '/tmp/x_shot.png';
const IDX = Number(process.argv[5] || 0);

async function main() {
  const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
  const page =
    list.find((t) => t.type === 'page' && new RegExp(`x\\.com/${HANDLE}$`, 'i').test(t.url)) ||
    list.find((t) => t.type === 'page' && /https?:\/\/(www\.)?x\.com\//.test(t.url)) ||
    list.find((t) => t.type === 'page' && /x\.com/.test(t.url));
  if (!page) { console.log('no x.com page target on', PORT); process.exit(1); }
  console.log('target:', page.url);

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  await new Promise((res) => ws.addEventListener('open', res));
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  });
  const send = (method, params = {}) => {
    const i = ++id;
    return new Promise((r) => { pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  };
  await send('Page.enable');
  await send('Runtime.enable');

  await send('Page.navigate', { url: `https://x.com/${HANDLE}` });
  await new Promise((r) => setTimeout(r, 10000));

  const probe = await send('Runtime.evaluate', {
    expression: `JSON.stringify({n: document.querySelectorAll('article[data-testid="tweet"]').length, sy: scrollY})`,
    returnByValue: true,
  });
  console.log('probe after load:', probe.result && probe.result.result && probe.result.result.value);

  const box = await send('Runtime.evaluate', {
    expression: `(() => {
      const a = document.querySelectorAll('article[data-testid="tweet"]')[${IDX}];
      if (!a) return 'null';
      const r = a.getBoundingClientRect();
      return JSON.stringify({x:r.x, y:r.y, w:r.width, h:r.height});
    })()`,
    returnByValue: true,
  });
  console.log('box:', box.result && box.result.result && box.result.result.value);
  if (box.result.result.value === 'null') { ws.close(); process.exit(2); }
  const b = JSON.parse(box.result.result.value);

  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    clip: { x: b.x, y: b.y, width: b.w, height: b.h, scale: 2 },
  });
  const data = shot.result && shot.result.data;
  if (!data) { console.log('no screenshot data'); ws.close(); process.exit(3); }
  fs.writeFileSync(OUT, Buffer.from(data, 'base64'));
  console.log('saved', OUT, fs.statSync(OUT).size, 'bytes');
  ws.close();
}
main().catch((e) => { console.error('ERR', e); process.exit(1); });
