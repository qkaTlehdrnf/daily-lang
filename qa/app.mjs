// 하루한입 화면 검수: 실제 앱을 브라우저로 띄워 레슨·복습·시험을 풀어 봅니다. (설명은 qa/README.md)
//   node qa/app.mjs              → 일곱 언어를 한 번씩 배우고 한 번씩 화면 언어로 쓰는 묶음, 레슨은 띄엄띄엄
//   node qa/app.mjs --every 1 ko-en → 그 언어팩의 모든 레슨
//   node qa/app.mjs settings     → 설정 눌러 보기만
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { extname, normalize } from 'node:path';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');

const args = process.argv.slice(2);
const at = args.indexOf('--every');
const every = at < 0 ? 40 : Number(args.splice(at, 2)[1]) || 1;
const packs = args.length ? args : ['ko-en', 'en-zh', 'zh-ja', 'ja-ko', 'fr-de', 'de-es', 'es-fr'];

const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };
const server = createServer((q, s) => {
  const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname));
  try { const b = readFileSync('.' + (p === '/' ? '/index.html' : p)); s.setHeader('content-type', TYPE[extname(p === '/' ? '.html' : p)] || (p === '/' ? 'text/html' : 'text/plain; charset=utf-8')); s.end(b); }
  catch (e) { s.statusCode = 404; s.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/`;

// 확인해 둔 목록에 "SAY_AS로 X"라고 적은 단어는 앱이 정말 X로 읽히게 하는지 봅니다
const sounds = readFileSync('qa/approved.tsv', 'utf8').split('\n').map(l => l.split('\t')).filter(c => /SAY_AS로 (\S+)/.test(c[4] || '')).map(c => [c[0], c[1], c[4].match(/SAY_AS로 (\S+)/)[1]]);

const browser = await chromium.launch();
let failed = 0;
const queue = packs.filter(p => p !== 'settings');
await Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) await check(queue.shift()); }));  // 셋씩 나란히
async function check(id) {
  const page = await (await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block' })).newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  // 요즘 안드로이드는 앱이 상태 표시줄 밑까지 그려집니다. 폰처럼 위 40px, 아래 24px을 가려진 곳으로 둡니다
  await (await page.context().newCDPSession(page)).send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 40, bottom: 24 } });
  await page.goto(url);
  await page.waitForFunction(() => typeof installPack === 'function' && document.getElementById('app')?.textContent.trim());
  const r = await page.evaluate(async ({ id, every, sounds }) => {
    const out = { bad: [], lessons: 0, questions: 0, exam: 0 };
    const bad = m => out.bad.push(m);
    state.settings.native = id.split('-')[0]; state.settings.autoSpeak = false; state.settings.lang = id;
    setUiLang(state.settings.native);
    await installPack(id); await loadLanguage(false);
    speak = () => {}; speakLines = async () => {}; sfx = () => {};
    const look = where => {
      const t = document.body.innerText, m = /undefined|NaN|\[object|\{[a-z]+\}/.exec(t);
      if (m) bad(`${where}: 화면에 "${t.slice(Math.max(0, m.index - 20), m.index + 25)}"`);
      const k = uiLang !== 'ko' && lang.to !== 'ko' && /[가-힣]+/.exec(t.replace(/하루한입/g, ''));
      if (k) bad(`${where}: 번역 안 된 한국어 "${k[0]}"`);
      if (document.documentElement.scrollWidth > innerWidth) bad(`${where}: 화면이 옆으로 넘침`);
    };
    for (const [l, word, to] of sounds) if (l === lang.to && sayAs(word) !== to) bad(`소리: ${word} 를 "${to}"로 읽어야 하는데 "${sayAs(word)}"`);
    home(); look('첫 화면');
    // 스크롤해도 위에 붙어 있는 버튼이 상태 표시줄에 가리지 않는지
    const frame = () => new Promise(r => setTimeout(r, 50));
    for (const t of ['learn', 'exam', 'words', 'me']) {
      go(t); await frame(); document.body.style.minHeight = '3000px';
      for (const y of [0, 500]) {
        scrollTo(0, y); await frame();
        if (scrollY !== y) bad(`${t}: 스크롤이 안 됨`);
        const b = document.getElementById('course').getBoundingClientRect();
        if (b.top < 40) bad(`${t}: ${y}px 내렸을 때 언어 바꾸기 버튼이 상태 표시줄에 가림(위 ${Math.round(b.top)}px)`);
      }
      document.body.style.minHeight = '';
    }
    showCourseSheet();
    const sheet = document.querySelector('.sheet'), item = sheet.querySelector('#more-langs');
    for (let i = 0; i < 12; i++) item.after(item.cloneNode(true));  // 언어를 많이 받은 사람
    await Promise.all(sheet.getAnimations().map(a => a.finished));
    if (sheet.getBoundingClientRect().top < 40) bad('언어 고르는 창이 상태 표시줄에 가림');
    document.querySelector('.sheet-bg').remove(); home();
    const ls = allLessons().filter((_, i) => i % every === 0);
    for (const l of ls) {
      try {
        startSession('lesson', l); out.lessons++;
        let n = 0;
        while (S && n++ < 90) {
          const e = S.ex[S.i], where = `${l.key} ${e.mode} ${e.w?.word || ''}`; out.questions++;
          look(where);
          // 듣기·말하기는 건너뛸 수 있어야 하고, 건너뛴 것은 푼 문제로도 틀린 문제로도 세지 않아야 합니다
          const sound = LISTEN_MODES.has(e.mode) || e.type === 'speak', skip = document.getElementById('pass');
          if (sound !== !!skip) bad(`${where}: 건너뛰기 버튼이 ${skip ? '있으면 안 됨' : '없음'}`);
          if (skip && n % 3 === 0) {
            const before = [S.total, S.missed.size, S.i + 1].join(), s = S; skip.click();
            if ([s.total, s.missed.size, s.i].join() !== before) bad(`${where}: 건너뛰기가 기록을 바꾸거나 넘어가지 않음`);
          } else if (e.type === 'choice') {
            const v = e.options.map(o => o.v), right = v.filter(x => x === e.answer).length;
            if (new Set(v).size !== v.length || right !== 1) bad(`${where}: 보기에 정답이 ${right}개, 보기 ${v.join(' / ')}`);
            const wrong = n % 6 === 0, btn = [...$app.querySelectorAll('.option')].find(b => (b.dataset.v === e.answer) !== wrong);
            const before = S.right; btn.click(); look(`${where} 채점`);
            if (!document.querySelector('.result')) bad(`${where}: 채점 화면이 안 나옴`);
            if ((S.right > before) === wrong) bad(`${where}: ${wrong ? '틀린 답을 맞다고' : '맞는 답을 틀렸다고'} 함`);
            document.getElementById('cont').click();
          } else if (e.type === 'build') {
            const bank = [...e.tiles];
            for (const t of e.answer) { const i = bank.indexOf(t); if (i < 0) bad(`${where}: 타일 "${t}" 이 없음`); else bank.splice(i, 1); }
            document.getElementById('idk').click(); look(`${where} 채점`); document.getElementById('cont').click();
          } else next();
        }
        if (S) { bad(`${l.key}: 레슨이 끝나지 않음`); S = null; }
        look(`${l.key} 마침`);
      } catch (x) { bad(`${l.key}: ${x.message}`); S = null; }
    }
    // 단원 시험: 창, 떨어진 화면, 다시 배우기, 통과 화면까지
    for (const miss of [true, false]) {
      const l = unitTestOf(units[1]); openLesson(l.key); look('단원 시험 창'); document.querySelector('.sheet-bg').remove();
      startSession('lesson', l); let n = 0;
      while (S && n++ < 60) {
        const e = S.ex[S.i]; if (e.type !== 'choice') { bad(`단원 시험에 ${e.type} 문제가 나옴`); S = null; break; }
        look(`단원 시험 ${e.mode}`); const no = miss && n === 1;
        if (no) document.getElementById('idk').click(); else [...$app.querySelectorAll('.option')].find(b => b.dataset.v === e.answer).click();
        look('단원 시험 채점'); document.getElementById('cont').click(); out.questions++;
      }
      look('단원 시험 결과');
      if (!!document.getElementById('learn') !== miss) bad(`단원 시험: ${miss ? '떨어졌는데 다시 배우기가 없음' : '다 맞혔는데 통과하지 못함'}`);
      else if (miss) { document.getElementById('learn').click(); look('다시 배우기'); S.i = S.ex.length; step(); look('다시 배우기 마침'); if (!document.getElementById('then')) bad('다시 배운 뒤 시험으로 이어지지 않음'); }
    }
    home(); look('단원 시험 뒤 첫 화면');
    // 가장 긴 낱말들은 어쩌다 나오므로 따로 모아 좁은 폰(360px)에서도 넘치지 않는지 봅니다
    const longest = t => Math.max(...t.split(/[ ,;/]/).map(x => x.length));
    for (const key of ['word', 'reading', 'meaning']) {
      const ws = [...words].sort((a, b) => longest(b[key]) - longest(a[key])).slice(0, 10);
      const s = ex => { S = { kind: 'practice', ex, i: 0, words: ws, missed: new Set(ws.map(w => w.id)), right: 0, total: 1, combo: 0, bestCombo: 0, start: Date.now() }; };
      for (const w of ws) for (const e of [exIntro(w), ...['word', 'meaning', 'listen', 'type'].map(k => makeEx(w, k))]) {
        s([e]); step(); look(`긴 낱말 ${e.mode} ${w.word}`);
        if (e.type === 'choice') { document.getElementById('idk').click(); look(`긴 낱말 ${e.mode} 채점 ${w.word}`); }
      }
      for (const half of [ws.slice(0, 5), ws.slice(5)]) { s([exMatch(half)]); step(); look(`긴 낱말 짝맞추기 ${half.map(w => w.word)}`); }
      s([exIntro(ws[0])]); finish(); S = null; look(`긴 낱말 헷갈린 단어 목록(${key})`);
    }
    for (const g of exams.groups) {
      startExam(g.qs); let n = 0;
      while (X && X.list[X.i] && n++ < 300) {
        const pz = X.list[X.i], q = pz.q, where = `시험 ${g.title} ${q.answer}`; out.exam++;
        look(where);
        if (q.type === 'C') { const i = pz.options.indexOf(q.answer); if (i < 0 || new Set(pz.options).size !== pz.options.length) bad(`${where}: 보기 이상`); [...$app.querySelectorAll('.exam-opt')][Math.max(0, i)].click(); if (!pz.ok) bad(`${where}: 맞는 답을 틀렸다고 함`); }
        else document.getElementById('idk').click();
        look(`${where} 채점`); document.getElementById('cont').click();
      }
    }
    profile(); look('기록 화면');
    // 앱을 켜면 복습 팝업: 그날 첫 복습을 끝내기 전에는 못 닫고, 끝내면 사라지고, 다시 켜면 "나중에"가 생깁니다
    const gate = () => document.querySelector('.review-gate');
    L().words = Object.fromEntries(words.slice(0, 30).map(w => [w.id, { s: 1, d: 5, reps: 1, lapses: 0, last: addDays(dayKey(), -3), due: dayKey() }]));
    delete L().reviewed; gateOn = true; home(); look('복습 팝업');
    if (!gate()) bad('복습 팝업이 안 뜸');
    else {
      gate().click(); if (!gate() || gate().querySelector('#gate-later')) bad('복습 팝업이 첫 복습 전에 닫힘');
      gate().querySelector('#gate-go').click();
      if (gate() || !S || S.kind !== 'review') bad('복습 팝업에서 복습이 시작되지 않음');
      S = null; home(); if (!gate()) bad('복습을 그만두면 팝업이 다시 떠야 함');
      startSession('review'); S.i = S.ex.length; step(); home();
      if (gate()) bad('복습을 끝냈는데 팝업이 남음');
      gateOn = true; home(); look('복습 팝업(두 번째)');
      if (!gate()?.querySelector('#gate-later')) bad('복습을 끝낸 날인데 "나중에"가 없음'); else gate().querySelector('#gate-later').click();
      if (gate()) bad('"나중에"를 눌러도 팝업이 남음');
    }
    return out;
  }, { id, every, sounds }).catch(e => ({ bad: [e.message], lessons: 0, questions: 0, exam: 0 }));
  const bad = [...r.bad, ...errs.map(e => `앱 오류: ${e}`)];
  if (!r.lessons || !r.questions) bad.push('레슨을 하나도 못 풀었어요');
  console.log(`${bad.length ? '✗' : '✓'} ${id}: 레슨 ${r.lessons}, 문제 ${r.questions}, 시험 ${r.exam}`);
  bad.slice(0, 15).forEach(b => console.error('    ' + b));
  if (bad.length > 15) console.error(`    … 외 ${bad.length - 15}개`);
  failed += bad.length;
  await page.context().close();
}
await useSettings();
await browser.close(); server.close();
if (failed) process.exit(1);
console.log('화면 검수 통과');

// 실제로 쓰는 것처럼: 안드로이드 앱(알림·드라이브가 있는 척)의 설정을 내려 가며 단추를 하나씩 손으로 누르고, 누른 단추가 그 자리에 그대로 있는지 봅니다
async function useSettings() {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, serviceWorkers: 'block' });
  // 앱이 GitHub에서 받는 언어팩은 이 폴더의 파일로 주고, 나머지 바깥 주소는 막습니다
  await ctx.route(u => !u.href.startsWith(url), r => {
    const f = /^https:\/\/raw\.githubusercontent\.com\/[^/]+\/[^/]+\/main\/((?:langs|packs)\/[^?]+)/.exec(r.request().url());
    return f ? r.fulfill({ path: normalize(decodeURIComponent(f[1])), headers: { 'access-control-allow-origin': '*' } }) : r.abort();
  });
  const page = await ctx.newPage(), bad = [];
  page.on('pageerror', e => bad.push(`앱 오류: ${e.message}`));
  page.on('dialog', d => d.accept());
  await page.addInitScript(() => {
    const P = {
      LocalNotifications: { checkPermissions: async () => ({ display: 'granted' }), requestPermissions: async () => ({ display: 'granted' }), createChannel: async () => {}, getPending: async () => ({ notifications: [] }), cancel: async () => {}, schedule: async () => {}, addListener() {} },
      DriveAuth: { authorize: async () => { throw Object.assign(new Error('offline'), { code: 'OFFLINE' }); } },
    };
    window.Capacitor = { isNativePlatform: () => true, isPluginAvailable: n => n in P, Plugins: P };
  });
  await page.goto(url);
  await page.waitForFunction(() => typeof installPack === 'function' && document.getElementById('app')?.textContent.trim());
  await page.evaluate(async () => {
    state.settings.native = 'ko'; state.settings.lang = 'ko-zh'; setUiLang('ko');
    await installPack('ko-zh'); await loadLanguage(false); await installPack('ko-en'); speak = () => {}; sfx = () => {}; gateOn = false;
  });
  const settle = () => page.evaluate(() => new Promise(r => setTimeout(r, 60)));
  const top = sel => page.evaluate(q => { const e = document.querySelector(q); return e && Math.round(e.getBoundingClientRect().top); }, sel);
  // 단추를 화면 가운데에 놓고 눌러 봅니다
  const tap = async (where, sel, same = sel) => {
    await page.evaluate(q => document.querySelector(q).scrollIntoView({ block: 'center' }), sel); await settle();
    const y = await page.evaluate(() => scrollY), before = await top(same);
    await page.tap(sel); await settle();
    const after = await top(same);
    if (after === null || Math.abs(after - before) > 2) bad.push(`${where}: ${sel} 를 누르니 화면이 튐(${y}px 내려 둔 화면에서 단추 위치 ${before} → ${after})`);
    return y;
  };
  let taps = 0, low = 0;
  const count = y => { taps++; if (y > 100) low++; };
  await page.evaluate(() => go('settings'));
  // 클라우드 연결은 누른 단추가 다른 모양으로 바뀌므로 바로 위 알림 단추의 자리를 봅니다
  for (const s of ['[data-goal="30"]', '[data-sound="0"]', '[data-auto="0"]', '[data-speaking="0"]', '[data-remind="0"]', '[data-remind="1"]', '[data-rstart="12"]', '[data-revery="3"]', '[data-push="every"]', '[data-pevery="3"]', '[data-push="off"]', '[data-push="times"]', '[data-phour="22"]', '[data-cloud="gdrive"]']) {
    if (!await page.$(s)) { bad.push(`설정: ${s} 단추가 없음`); continue; }
    count(await tap('설정', s, s === '[data-cloud="gdrive"]' ? '[data-phour="22"]' : s));
  }
  count(await tap('설정', '[data-del="ko-en"]', '[data-pack="ko-en"]'));
  // 보고 있는 동안 뒤에서 동기화가 끝나 화면을 다시 그릴 때
  for (const t of ['settings', 'learn', 'words', 'exam', 'me']) {
    await page.evaluate(x => { document.body.style.minHeight = '3000px'; go(x); }, t); await settle();
    await page.evaluate(() => scrollTo(0, 400)); await page.evaluate(() => go(tab)); await settle();
    const y = await page.evaluate(() => scrollY);
    if (y !== 400) bad.push(`${t}: 보는 중에 다시 그리니 400px → ${y}px`);
    // 다른 탭으로 가면 맨 위부터 (첫 화면은 지금 레슨이 가운데로)
    await page.evaluate(x => document.querySelector(`[data-tab="${x}"]`).click(), t === 'settings' ? 'me' : 'settings'); await settle();
    if (await page.evaluate(() => scrollY)) bad.push(`${t}: 다른 탭으로 갔는데 맨 위가 아님`);
  }
  await page.evaluate(() => { document.body.style.minHeight = ''; go('learn'); }); await settle();
  // 첫 화면: 지금 레슨이 보여야 하고, 아래로 더 보기를 누르면 보던 단원이 그대로 있어야 합니다
  const seen = await top('.node.current');
  if (seen === null || seen < 0 || seen > 740) bad.push('첫 화면을 열었는데 지금 레슨이 안 보임');
  await page.evaluate(() => document.querySelector('#more-after').scrollIntoView({ block: 'center' })); await settle();
  const y = await page.evaluate(() => scrollY); await page.tap('#more-after'); await settle();
  if (Math.abs(await page.evaluate(() => scrollY) - y) > 2) bad.push('첫 화면: 다음 단원 더 보기를 누르니 화면이 튐');
  if (low < 10) bad.push(`설정을 내려서 누른 단추가 ${low}개뿐이라 검사가 안 됨`);
  console.log(`${bad.length ? '✗' : '✓'} 설정 눌러 보기: 단추 ${taps}개`);
  bad.forEach(b => console.error('    ' + b));
  failed += bad.length;
  await ctx.close();
}
