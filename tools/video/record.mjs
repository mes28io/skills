// Deterministic frame capture with headless Chrome over DevTools (no npm installs).
// node record.mjs <dropDir> <outDir> [fps=30] [scale=2] [onlyTimesCsv]   (or PAGE=page.html node record.mjs . <outDir> ...)
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const [, , dropDir, outDir, fpsArg = '30', scaleArg = '2', only] = process.argv;
const here = dirname(fileURLToPath(import.meta.url));
const fps = +fpsArg, scale = +scaleArg;
const W = +(process.env.W || 1080), H = +(process.env.H || 1080);
mkdirSync(outDir, { recursive: true });
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9300 + Math.floor(Math.random() * 500);
const prof = resolve(outDir, '.chrome-' + port);
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`,
  `--user-data-dir=${prof}`, '--allow-file-access-from-files', `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let targets;
for (let i = 0; i < 60; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); if (targets.find(t => t.type === 'page')) break; } catch {}
  await sleep(200);
}
const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalv = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.result?.value;

await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: scale, mobile: false });
const rel = relative(here, resolve(dropDir));
// PAGE=/path/to/page.html renders any page that sets window.READY, TOTAL and render(t).
const url = process.env.PAGE ? 'file://' + resolve(process.env.PAGE) : 'file://' + resolve(here, 'stage.html') + '?drop=' + encodeURIComponent(rel);
await send('Page.navigate', { url });
for (let i = 0; i < 100 && !(await evalv('window.READY === true')); i++) await sleep(100);
if (!(await evalv('window.READY === true'))) { console.error('stage never became READY — check drop.js'); chrome.kill(); process.exit(1); }
const total = await evalv('TOTAL');
const times = only ? only.split(',').map(Number) : Array.from({ length: Math.round(total * fps) }, (_, f) => f / fps);
console.log('duration', total.toFixed(2), 'frames', times.length);
let f = 0;
for (const t of times) {
  await evalv(`render(${t})`);
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(`${outDir}/f_${String(f++).padStart(4, '0')}.png`, Buffer.from(shot.result.data, 'base64'));
  if (f % 150 === 0) console.log('frame', f);
}
ws.close(); chrome.kill(); await sleep(300); rmSync(prof, { recursive: true, force: true });
console.log('done');
