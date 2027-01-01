// 하루한입 업데이트 검수: 폰처럼 꾸민 브라우저에서 새 버전이 나온 상황을 만들어, 팝업이 뜨고 업데이트가 끝까지 되는지 봅니다. (설명은 qa/README.md)
//   node qa/update.mjs            → 통과/실패만
//   SHOT=폴더 node qa/update.mjs  → 팝업 화면도 저장
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { extname, normalize } from 'node:path';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };
const type = p => TYPE[extname(p)] || 'text/plain; charset=utf-8';
const sha = b => createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex');
const web = execFileSync('git', ['ls-files', 'index.html', 'style.css', 'app.js', 'native.js', 'sw.js', 'manifest.webmanifest', 'icons', 'vendor', 'langs/index.json', 'packs/index.json'], { encoding: 'utf8' }).trim().split('\n');
const now = /^const APP_VERSION = '([^']+)'/m.exec(readFileSync('app.js', 'utf8'))[1];

// 폰에 깔린 것 = 지금 파일, GitHub main = 같은 파일에서 버전만 올린 것
const NOTE = ['새 버전 설명', 'What’s new', '新しい点', 'Nouveautés', 'Neuigkeiten', 'Novedades', '更新说明'];
function release(version) {
  const files = Object.fromEntries(web.map(p => [p, readFileSync(p)]));
  files['app.js'] = Buffer.from(readFileSync('app.js', 'utf8').replace(/^const APP_VERSION = '[^']+'/m, `const APP_VERSION = '${version}'`).replace(/^const CHANGES = \[\n/m, m => `${m}  ['${version}', ${NOTE.map(n => `'${n} ${version} it\\'s'`).join(', ')}],\n`));
  files['package.json'] = Buffer.from(JSON.stringify({ ...JSON.parse(readFileSync('package.json', 'utf8')), version }));
  return files;
}
const installed = Object.fromEntries(web.map(p => [p, sha(readFileSync(p))]));

const browser = await chromium.launch();
let failed = 0;
const queue = [], phone = (...a) => queue.push(a);
async function run(name, fn, { ui = 'ko', pack = 'ko-en', main = '99.0.0', due = true, api = true } = {}) {
  const bad = [], check = (ok, m) => { if (!ok) bad.push(m); };
  const sim = { main: release(main), live: {}, useLive: false, opened: [] };
  const server = createServer((q, s) => {
    const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).slice(1) || 'index.html';
    let b = sim.useLive ? sim.live[p] : p === 'bundle.json' ? Buffer.from(JSON.stringify({ commit: 'old', files: installed })) : existsSync(p) ? readFileSync(p) : null;
    if (!b) { s.statusCode = 404; return s.end(); }
    s.setHeader('content-type', type(p)); s.end(b);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: process.env.SHOT ? 2 : 1, serviceWorkers: 'block' });
  const json = o => ({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(o) });
  await ctx.route(/^https:\/\//, r => {
    const u = new URL(r.request().url());
    if (u.host === 'api.github.com') {
      if (!api) return r.fulfill({ status: 403, body: '' });
      if (u.pathname.endsWith('/branches/main')) return r.fulfill(json({ commit: { sha: 'new', commit: { tree: { sha: 'tree' } } } }));
      if (u.pathname.includes('/git/trees/')) return r.fulfill(json({ tree: Object.entries(sim.main).map(([path, b]) => ({ path, type: 'blob', sha: sha(b) })) }));
    }
    if (u.host === 'raw.githubusercontent.com') {
      const p = decodeURIComponent(u.pathname).split('/').slice(4).join('/'), b = sim.main[p] || (existsSync(p) ? readFileSync(p) : null);
      return r.fulfill(b ? { status: 200, contentType: type(p), headers: { 'access-control-allow-origin': '*' }, body: b } : { status: 404, body: '' });
    }
    return r.abort();
  });
  await ctx.exposeBinding('simWrite', (_, p, data) => { sim.live[p.replace('web/live/', '')] = Buffer.from(data, 'base64'); });
  await ctx.exposeBinding('simLive', (_, set) => { if (set) sim.useLive = true; return sim.useLive; });
  await ctx.exposeBinding('simOpen', (_, u) => { sim.opened.push(u); });
  await ctx.addInitScript(({ now }) => {
    const on = window.simEvents = {};
    const P = {
      App: { getInfo: async () => ({ version: now }), getLaunchUrl: async () => ({}), addListener: (e, f) => { (on[e] = on[e] || []).push(f); }, exitApp: () => { window.simExited = true; } },
      Filesystem: { getUri: async () => ({ uri: 'file:///live' }), rmdir: async () => {}, writeFile: o => window.simWrite(o.path, o.data) },
      WebView: { getServerBasePath: async () => ({ path: await window.simLive(false) ? '/live' : '/public' }), setServerBasePath: async () => { await window.simLive(true); location.reload(); }, persistServerBasePath: async () => {} },
      Browser: { open: o => window.simOpen(o.url), close: async () => {} },
    };
    window.Capacitor = { isNativePlatform: () => true, isPluginAvailable: n => !!P[n], Plugins: P, registerPlugin: () => null };
  }, { now });
  const page = await ctx.newPage(), errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await (await ctx.newCDPSession(page)).send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 40, bottom: 24 } });
  const url = `http://127.0.0.1:${server.address().port}/`;
  // 쓰던 사람으로 만들기: 언어팩을 받고, 복습할 단어를 쌓아 둡니다. 이때는 새 버전이 아직 없어요
  const next = sim.main; sim.main = {};
  await page.goto(url);
  await page.waitForFunction(() => typeof installPack === 'function' && document.getElementById('app')?.textContent.trim());
  await page.evaluate(async ({ ui, pack, due }) => {
    state.settings.native = ui; state.settings.lang = pack; await installPack(pack); await loadLanguage(false);
    if (due) L().words = Object.fromEntries(words.slice(0, 30).map(w => [w.id, { s: 1, d: 5, reps: 1, lapses: 0, last: addDays(dayKey(), -3), due: dayKey() }]));
    save(); localStorage.removeItem('daily-lang:update-checked');
  }, { ui, pack, due });
  sim.main = next;
  const start = async () => { await page.goto(url); await page.waitForFunction(() => typeof home === 'function' && lang && document.querySelector('.dock')); };
  const pop = page.locator('.update-pop'), gate = page.locator('.review-gate');
  const shown = () => pop.waitFor({ timeout: 15000 }).then(() => true, () => false);
  const settled = () => page.waitForFunction(() => updateInfo, null, { timeout: 15000 }).then(() => page.waitForTimeout(200));
  const shot = f => process.env.SHOT && page.waitForTimeout(300).then(() => page.screenshot({ path: `${process.env.SHOT}/${f}.png` }));
  const back = () => page.evaluate(() => window.simEvents.backButton.forEach(f => f()));
  try { await fn({ page, sim, start, pop, gate, shown, settled, shot, back, check }); } catch (e) { bad.push(e.message.split('\n')[0]); }
  bad.push(...errs.map(e => `앱 오류: ${e}`));
  console.log(`${bad.length ? '✗' : '✓'} ${name}`);
  bad.forEach(b => console.error('    ' + b)); failed += bad.length;
  await ctx.close(); server.close();
}

phone('앱을 켰더니 새 버전이 있어 바로 업데이트', async t => {
  await t.start();
  t.check(await t.shown(), '새 버전 팝업이 안 뜸');
  t.check(await t.gate.count() === 0, '복습 팝업과 겹침');
  const s = await t.pop.innerText();
  t.check(s.includes(`v${now} → v99.0.0`) && s.includes("새 버전 설명 99.0.0 it's"), `버전이나 바뀐 점이 안 나옴: ${s}`);
  t.check(await t.pop.locator('.changes li').count() === 1, '이미 받은 버전의 설명까지 나옴');
  await t.shot('update-popup');
  await t.page.click('#up-go');
  await t.page.waitForFunction(() => typeof APP_VERSION === 'string' && APP_VERSION === '99.0.0' && document.querySelector('#upd-ok'), null, { timeout: 15000 });
  await t.shot('update-done');
  t.check(await t.page.evaluate(() => Object.keys(L().words).length) === 30, '업데이트 뒤 학습 기록이 달라짐');
  await t.page.click('#upd-ok'); await t.page.waitForTimeout(500);
  t.check(await t.pop.count() === 0, '업데이트했는데 팝업이 또 뜸');
});
phone('"나중에"를 누르면 그날은 다시 묻지 않고, 다음 날과 더 새 버전에는 다시 묻기', async t => {
  await t.start(); await t.shown(); await t.page.click('#up-later');
  t.check(await t.pop.count() === 0 && await t.gate.count() === 1, '복습 팝업으로 넘어가야 함');
  await t.start(); await t.settled();
  t.check(await t.pop.count() === 0, '같은 날 다시 켰더니 또 물음');
  t.check(await t.page.locator('#gate-update').count() === 1, '복습 팝업의 업데이트 버튼이 없어짐');
  await t.page.evaluate(() => { const k = 'daily-lang:update-later'; localStorage.setItem(k, `99.0.0 ${addDays(dayKey(), -1)}`); });
  await t.start(); t.check(await t.shown(), '다음 날 다시 권하지 않음');
  await t.page.click('#up-later'); t.sim.main = release('99.0.1');
  await t.start(); t.check(await t.shown(), '더 새 버전인데 권하지 않음');
});
phone('뒤로 가기는 앱을 끄지 않고 팝업만 닫기', async t => {
  await t.start(); await t.shown(); await t.back();
  t.check(await t.pop.count() === 0 && !(await t.page.evaluate(() => window.simExited)), '뒤로 가기가 팝업만 닫지 않음');
}, { due: false });
phone('문제를 푸는 중에는 기다렸다가 첫 화면에서 권하기', async t => {
  await t.start(); await t.shown(); await t.page.evaluate(() => { updatePopup().remove(); startSession('review'); });
  await t.page.evaluate(() => { localStorage.removeItem('daily-lang:update-checked'); window.simEvents.resume.forEach(f => f()); }); await t.page.waitForTimeout(1000);
  t.check(await t.pop.count() === 0 && await t.page.evaluate(() => !!S), '문제를 푸는 중에 끼어듦');
  await t.page.evaluate(() => { S = null; home(); });
  t.check(await t.pop.count() === 1, '끝낸 뒤 첫 화면에서 안 뜸');
  await t.page.evaluate(() => { updatePopup().remove(); startSpeed(); localStorage.removeItem('daily-lang:update-checked'); window.simEvents.resume.forEach(f => f()); }); await t.page.waitForTimeout(1000);
  t.check(await t.pop.count() === 0 && await t.page.evaluate(() => !!SQ && !document.querySelector('.dock')), '60초 퀴즈 중에 끼어듦');
});
phone('다른 창을 보고 있으면 닫은 뒤에 권하기', async t => {
  await t.start(); await t.shown(); await t.page.evaluate(() => { updatePopup().remove(); showCourseSheet(); showUpdatePopup(); });
  t.check(await t.pop.count() === 0, '다른 창 위에 겹침');
  await t.page.evaluate(() => document.querySelector('.sheet-bg').remove());
  t.check(await t.shown(), '창을 닫은 뒤에 안 뜸');
}, { due: false });
phone('GitHub API가 막힌 통신사 망에서도 권하기', async t => { await t.start(); t.check(await t.shown(), '새 버전 팝업이 안 뜸'); }, { api: false });
phone('최신 버전이면 안 뜨기', async t => { t.sim.main = Object.fromEntries(web.map(p => [p, readFileSync(p)])); t.sim.main['package.json'] = readFileSync('package.json'); await t.start(); await t.settled(); t.check(await t.pop.count() === 0, '최신인데 팝업이 뜸'); });
phone('설치 파일이 필요한 때는 설치 파일 받기로 안내', async t => {
  await t.start(); await t.shown();
  await t.page.evaluate(() => { updatePopup().remove(); updateInfo = { version: '99.0.0', newer: true, url: 'https://example.com/a.apk' }; home(); });
  await t.page.click('#up-go'); await t.page.waitForTimeout(200);
  t.check(t.sim.opened[0] === 'https://example.com/a.apk' && await t.pop.count() === 0, '설치 파일을 열지 않음');
});
for (const [ui, pack] of [['en', 'en-zh'], ['ja', 'ja-en'], ['fr', 'fr-en'], ['de', 'de-en'], ['es', 'es-en'], ['zh', 'zh-en']]) {
  phone(`화면 언어 ${ui}`, async t => {
    await t.start(); t.check(await t.shown(), '새 버전 팝업이 안 뜸');
    const s = await t.pop.innerText(); t.check(!/[가-힣]|undefined|\{/.test(s), `번역 안 된 글자: ${s}`);
    // 바뀐 점이 아주 길어도 업데이트 버튼이 화면 안에 있어야 합니다
    await t.page.evaluate(() => { const li = document.querySelector('.update-pop li'); for (let i = 0; i < 30; i++) li.after(li.cloneNode(true)); });
    await t.page.waitForTimeout(300);
    for (const id of ['#up-go', '#up-later']) { const b = await t.page.locator(id).boundingBox(); t.check(b.y > 40 && b.y + b.height < 740, `${id} 버튼이 화면 밖`); }
  }, { ui, pack });
}
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await run(...queue.shift()); }));  // 넷씩 나란히
await browser.close();
if (failed) process.exit(1);
console.log('업데이트 검수 통과');
