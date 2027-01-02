// 하루한입 실사용 검수: 사람이 겪는 상황을 만들어 놓고, 폰처럼 손가락으로 눌러 가며 불편한 점을 찾습니다. (설명은 qa/README.md)
//   node qa/scenarios.mjs              → 모든 상황
//   node qa/scenarios.mjs 알림 뒤로     → 이름에 그 말이 든 상황만
//   node qa/scenarios.mjs --shots 폴더  → 직접 볼 화면을 폴더에 저장 (코드로 판단하기 애매한 것을 눈으로 볼 때)
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const args = process.argv.slice(2), at = args.indexOf('--shots');
const shots = at < 0 ? '' : args.splice(at, 2)[1];
if (shots) mkdirSync(shots, { recursive: true });

const TYPE = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', png: 'image/png' };
const local = (p = '') => { p = p || 'index.html'; try { return { status: 200, contentType: TYPE[p.split('.').pop()] || 'text/plain; charset=utf-8', body: readFileSync('./' + p) }; } catch (e) { return { status: 404, body: '' }; } };
const browser = await chromium.launch();

// 안드로이드 앱인 척: 뒤로 가기·알림·음성을 흉내 내고, 말한 것을 적어 둡니다
function fakePhone() {
  const on = {}, listen = (name, fn) => { (on[name] = on[name] || []).push(fn); return Promise.resolve({ remove() {} }); };
  window.phone = { spoken: [], exited: false, fire: (name, e) => (on[name] || []).forEach(f => f(e)) };
  const ok = v => () => Promise.resolve(v);
  window.Capacitor = {
    isNativePlatform: () => true, isPluginAvailable: n => n === 'LocalNotifications',
    Plugins: {
      App: { addListener: listen, getInfo: ok({ version: '0.16.1' }), getLaunchUrl: ok(null), exitApp() { window.phone.exited = true; } },
      TextToSpeech: { speak(o) { window.phone.spoken.push(o.text); return Promise.resolve(); }, stop: ok(), getSupportedVoices: ok({ voices: [] }) },
      SpeechRecognition: { available: ok({ available: false }), stop: ok() },
      LocalNotifications: { addListener: listen, checkPermissions: ok({ display: 'granted' }), createChannel: ok(), getPending: ok({ notifications: [] }), cancel: ok(), schedule: ok() },
    },
  };
}

class Phone {
  constructor(name) { this.name = name; this.bad = []; this.notes = []; this.taps = 0; this.offline = false; }
  async open({ pack = 'ko-en', learned = 0, due = 0, lessons = 0, width = 360, height = 740, big = 1, dark = false, fresh = false } = {}) {
    this.ctx = await browser.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true, deviceScaleFactor: shots ? 2 : 1, serviceWorkers: 'block', locale: 'ko-KR', colorScheme: dark ? 'dark' : 'light' });
    await this.ctx.addInitScript(fakePhone);
    await this.ctx.route('**/*', r => {
      const u = new URL(r.request().url());
      if (u.host === 'phone.test') {
        const f = local(u.pathname.slice(1));
        if (big !== 1 && u.pathname === '/style.css') f.body = String(f.body).replace(/font-size: (\d+)px/g, (_, n) => `font-size: ${n * big}px`).replace('body {', `body { font-size: ${16 * big}px;`);
        return r.fulfill(f);  // 앱 파일은 폰 안에 있어 인터넷이 없어도 열립니다
      }
      if (this.offline || u.host !== 'raw.githubusercontent.com') return r.abort();
      r.fulfill(local(decodeURIComponent(u.pathname.split('/').slice(4).join('/'))));
    });
    this.page = await this.ctx.newPage();
    this.page.setDefaultTimeout(3000);
    this.page.on('pageerror', e => this.bad.push(`앱 오류: ${e.message}`));
    this.asked = []; this.say = true;
    this.page.on('dialog', d => { this.asked.push(d.message()); return this.say ? d.accept() : d.dismiss(); });
    await (await this.ctx.newCDPSession(this.page)).send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 40, bottom: 24 } });
    await this.page.goto('https://phone.test/');
    await this.page.waitForFunction(() => document.getElementById('app')?.textContent.trim());
    await this.quick();
    if (fresh) return;
    await this.run(async ({ pack, learned, due, lessons }) => {
      state.settings.native = 'ko'; setUiLang('ko'); state.settings.lang = pack;
      await installPack(pack); await loadLanguage(false);
      const t = dayKey();
      words.slice(0, learned).forEach((w, i) => { L().words[w.id] = { s: 4, d: 5, reps: 3, lapses: 0, last: addDays(t, -4), due: addDays(t, i < due ? 0 : 5) }; });
      allLessons().slice(0, lessons).forEach(l => { L().lessons[l.key] = { stars: 2, plays: 1 }; });
      state.streak = { count: 3, last: addDays(t, -1), best: 3 };
      localStorage.setItem('daily-lang:seen-version', APP_VERSION);
      save();
    }, { pack, learned, due, lessons });
    await this.reopen();
  }
  run(fn, arg) { return this.page.evaluate(fn, arg); }
  // 앱이 꺼졌다가 다시 켜짐 (전화나 다른 앱 때문에 안드로이드가 끈 것도 이렇습니다)
  async reopen() { await this.page.reload(); await this.page.waitForFunction(() => typeof lang !== 'undefined' && lang && document.getElementById('app').textContent.trim()); await this.page.waitForTimeout(150); await this.quick(); }
  // 두 번 누름을 막는 짧은 멈춤은 그것을 보는 상황에서만 둡니다 (나머지는 빨리 돌도록 끔)
  quick() { return this.calm ? null : this.run(() => { calm = () => {}; }); }
  async back() { await this.run(() => window.phone.fire('backButton', {})); await this.page.waitForTimeout(60); }
  // 진짜로 누를 수 있어야 눌립니다: 다른 것에 가리거나 화면에 없으면 실패
  async tap(sel, why) {
    this.taps++;
    try { await this.page.locator(sel).first().tap({ timeout: 2000 }); return true; }
    catch (e) { this.bad.push(`${why || sel} 을(를) 누를 수 없음 (없거나 가려짐)`); return false; }
  }
  has(sel) { return this.page.locator(sel).first().isVisible(); }
  check(ok, msg) { if (!ok) this.bad.push(msg); return ok; }
  // 고장은 아니지만 사람이 써 보고 정해야 하는 것
  note(msg) { this.notes.push(msg); }
  async shot(label) { if (shots) { await this.page.waitForTimeout(350); await this.page.screenshot({ path: `${shots}/${this.name.split(':')[0]}-${label}.png` }); } }
  now() { return this.run(() => (S ? { kind: S.kind, i: S.i, n: S.ex.length, type: S.ex[S.i]?.type, mode: S.ex[S.i]?.mode, sound: LISTEN_MODES.has(S.ex[S.i]?.mode) || S.ex[S.i]?.type === 'speak' } : null)); }
  // 지금 문제를 손으로 풀기. how: right | wrong | idk
  async solve(how = 'right') {
    const e = await this.run(() => { const e = S.ex[S.i]; return { type: e.type, mode: e.mode, answer: e.answer, ids: (e.words || []).map(w => w.id) }; });
    if (e.type === 'intro') return this.tap('#next', '새 단어의 "알겠어요"');
    if (e.type === 'match') {
      for (const id of e.ids) { const q = CSSescape(id); await this.tap(`.option[data-side=l][data-id=${q}]`, '짝맞추기 왼쪽'); await this.tap(`.option[data-side=r][data-id=${q}]`, '짝맞추기 오른쪽'); }
      return this.page.waitForTimeout(500);
    }
    if (e.type === 'choice' && how !== 'idk') {
      const v = await this.run(how => { const e = S.ex[S.i]; return e.options.find(o => (o.v === e.answer) === (how === 'right')).v; }, how);
      await this.tap(`.option[data-v=${CSSescape(v)}]`, `${e.mode} 보기`);
    } else if (e.type === 'type' && how === 'right') {
      await this.page.fill('#ans', await this.run(() => { const w = S.ex[S.i].w; return lang.typing === 'spelling' || lang.typing === 'hangul' ? w.word : w.reading; })); await this.tap('#check', '확인');
    } else if (e.type === 'build' && how === 'right') {
      for (const t of e.answer) { const i = await this.run(t => [...document.querySelectorAll('#bank .tile:not(.used)')].find(b => b.textContent === t)?.dataset.i, t); await this.tap(`#bank [data-i="${i}"]`, '문장 조각'); }
      await this.tap('#check', '확인');
    } else if (e.type === 'speak') return this.tap('#pass', '말하기 건너뛰기');
    else await this.tap('#idk', '모르겠어요');
    await this.tap('#cont', '계속');
  }
  async finishSession(how = () => 'right', max = 120) {
    let n = 0;
    while (n++ < max && await this.now()) await this.solve(how(n));
    this.check(n <= max, '아무리 풀어도 끝나지 않음');
    return n - 1;
  }
}
const CSSescape = s => JSON.stringify(s);

const SCENARIOS = {
  '첫날: 앱을 처음 깔고 바로 배워 보려 한다': async p => {
    await p.open({ fresh: true });
    await p.tap('[data-native=ko]', '한국어'); await p.shot('언어고르기');
    await p.tap('[data-get=ko-en]', '영어 받기');
    await p.page.waitForSelector('.node.current', { timeout: 15000 }).catch(() => p.bad.push('받은 뒤 학습 화면이 안 나옴'));
    await p.page.waitForTimeout(200); await p.shot('첫화면');
    p.check(!await p.has('.review-gate'), '배운 것도 없는데 복습 팝업이 뜸');
    await p.tap('.node.current', '첫 레슨'); await p.tap('#go', '시작하기');
    p.check((await p.now())?.kind === 'lesson', '레슨이 시작되지 않음');
    p.check(p.taps <= 6, `첫 문제까지 ${p.taps}번 눌러야 함`);
    await p.finishSession(); await p.shot('첫레슨끝');
    await p.tap('#home', '계속하기');
    p.check(!await p.has('.review-gate'), '첫 레슨을 마치자마자 복습 팝업에 막힘');
  },
  '지하철: 소리를 끈 채 복습하고 레슨 하나를 한다': async p => {
    await p.open({ learned: 60, due: 12, lessons: 12 });
    await p.shot('복습팝업');
    await p.tap('#gate-go', '복습 시작');
    for (const kind of ['복습', '레슨']) {
      let skips = 0, all = 0;
      while (await p.now() && all++ < 120) {
        if (!(await p.now()).sound) { await p.solve(all % 7 ? 'right' : 'wrong'); continue; }  // 틀려서 다시 나온 문제도 소리 없이
        skips++; await p.shot(`${kind}-소리문제`); if ((await p.now()).mode === 'listen') p.check(await p.run(() => [...document.querySelectorAll('#pass, #pass-all')].every(b => b.getBoundingClientRect().bottom <= innerHeight - 24)), `${kind}: 건너뛰기 버튼이 화면 아래로 밀려 안 보임`); await p.tap(await p.has('#pass-all') ? '#pass-all' : '#pass', '소리 문제 모두 건너뛰기');
      }
      p.check(skips <= 1, `${kind}에서 소리 문제를 ${skips}번이나 건너뛰어야 함`);
      await p.shot(`${kind}-끝`);
      await p.tap('#home', '계속하기');
      if (kind === '복습') { p.check(!await p.has('.review-gate'), '복습을 끝냈는데 팝업이 또 막음'); await p.tap('.node.current', '다음 레슨'); await p.tap(await p.has('#go') ? '#go' : '#go-review', '시작하기'); }
    }
    // 시험과 60초 퀴즈도 한 번이면 됩니다
    await p.tap('[data-tab=exam]', '시험'); await p.tap('#mock', '모의고사'); await p.shot('모의고사');
    await p.tap('#pass-all', '모의고사의 소리 문제 모두 건너뛰기');
    const ex = await p.run(() => ({ left: X.list.filter(x => !x.passed && x.q.it.audio.length).length, done: X.list.some(x => x.done), i: X.i, n: X.list.length }));
    p.check(!ex.left && !ex.done && ex.i < ex.n, `모의고사의 소리 문제가 남거나 푼 것으로 침: ${JSON.stringify(ex)}`);
    await p.run(() => { examStop(); home(); startSpeed(); SQ.cur = null; while (SQ.cur?.mode !== 'listen') speedStep(); });
    await p.shot('60초'); await p.tap('#pass-all', '60초 퀴즈의 소리 문제 모두 건너뛰기');
    p.check(await p.run(() => { for (let i = 0; i < 40; i++) { speedStep(); if (SQ.cur.mode === 'listen') return false; } return SQ.wrong === 0; }), '60초 퀴즈에 소리 문제가 또 나옴');
    // 실력 테스트는 같은 단어의 소리 없는 문제로 바뀌고 문제 수는 그대로여야 합니다
    const test = await p.run(() => { clearInterval(SQ.timer); SQ = null; startSession('test', null, null, { target: 5 }); S.ex[0] = makeEx(S.ex[0].w, 'listen'); S.ex[1] = makeEx(S.ex[1].w, 'listen'); const n = S.ex.length; step(); return n; });
    await p.tap('#pass-all', '실력 테스트의 소리 문제 모두 건너뛰기');
    p.check(await p.run(n => S.ex.length === n && S.i === 0 && !isSound(S.ex[0]), test), '실력 테스트에서 건너뛴 문제가 그냥 사라짐');
  },
  '전화: 레슨을 반쯤 풀다 전화가 와서 앱이 꺼졌다': async p => {
    await p.open({ learned: 40, due: 0, lessons: 9 });
    await p.tap('.node.current', '다음 레슨'); await p.tap('#go', '시작하기');
    for (let i = 0; i < 10; i++) await p.solve(i === 4 ? 'wrong' : 'right');
    const before = await p.now();
    await p.reopen(); await p.shot('다시켬');
    if (p.check(await p.has('#resume'), `${before.n}문제 가운데 ${before.i}문제를 풀었는데 이어서 할 방법이 없음`)) {
      await p.tap('#resume', '이어서 하기');
      const after = await p.now();
      p.check(after && after.i === before.i && after.n === before.n && after.kind === before.kind, `이어서 했더니 자리가 다름: ${JSON.stringify([before, after])}`);
      await p.finishSession();
      p.check(await p.run(() => Object.keys(L().lessons).length) === 10, '이어서 끝낸 레슨이 기록되지 않음');
      await p.tap('#home', '계속하기');
      p.check(!await p.has('#resume'), '다 끝낸 레슨을 또 이어 하라고 함');
    }
    // 필수 복습을 하다 꺼진 것이면 복습 팝업에서 이어서
    await p.run(() => { words.slice(0, 15).forEach(w => { L().words[w.id].due = dayKey(); }); delete L().reviewed; save(); }); await p.reopen();
    await p.tap('#gate-go', '복습 시작'); for (let i = 0; i < 6; i++) await p.solve();
    await p.reopen(); await p.shot('복습중꺼짐');
    if (await p.tap('#gate-resume', '복습 팝업의 이어서 하기')) { p.check((await p.now())?.i === 6, '복습을 이어서 했더니 자리가 다름'); await p.finishSession(); await p.tap('#home', '계속하기'); p.check(!await p.has('.review-gate'), '이어서 끝낸 복습을 끝낸 것으로 안 침'); }
  },
  '뒤로 가기: 폰의 뒤로 가기를 습관처럼 누른다': async p => {
    await p.open({ learned: 40, due: 0, lessons: 9 });
    const left = async where => { const out = await p.run(() => { const x = window.phone.exited; window.phone.exited = false; return x; }); p.check(!out, `${where}에서 뒤로 가기를 누르면 앱이 꺼짐`); };
    await p.tap('.node.current', '레슨'); await p.back(); await left('레슨 시작 창'); p.check(!await p.has('.sheet-bg'), '뒤로 가기로 창이 안 닫힘');
    for (const t of ['exam', 'words', 'me', 'settings']) { await p.tap(`[data-tab=${t}]`, t); await p.back(); await left(`${t} 탭`); p.check(await p.has('.node.current'), `${t} 탭에서 뒤로 가기를 눌러도 학습 화면으로 안 감`); }
    // 문제를 푸는 중: 물어보고, 아니라고 하면 그대로
    await p.tap('.node.current', '레슨'); await p.tap('#go', '시작하기'); await p.solve(); await p.solve(); p.say = false; p.asked = [];
    await p.back(); await left('문제'); p.check(p.asked.length === 1 && await p.now(), '문제를 풀다 뒤로 가기를 누르면 묻지 않고 나감');
    // 채점 창이 떠 있을 때 그만두기
    while (['intro', 'match', 'speak'].includes((await p.now()).type)) await p.solve();
    await p.tap('#idk', '모르겠어요'); p.say = true; await p.back(); await left('채점 창');
    p.check(!await p.has('.result'), '채점 창에서 그만두면 첫 화면 위에 채점 창이 남음');
    await p.shot('채점중그만둠');
    await p.run(() => { document.querySelectorAll('.result').forEach(x => x.remove()); document.body.style.paddingBottom = ''; home(); });
    await p.tap('#speed', '60초 퀴즈'); await p.back(); await left('60초 퀴즈');
    await p.run(() => { if (SQ) { clearInterval(SQ.timer); SQ = null; } home(); startSession('practice'); });
    await p.run(() => { S.i = S.ex.length; step(); }); await p.back(); await left('레슨을 마친 화면');
    p.check(await p.has('.node.current'), '마친 화면에서 뒤로 가기를 눌러도 학습 화면으로 안 감');
  },
  '빨리 누름: 답을 급하게 두 번 누른다': async p => {
    p.calm = true;
    await p.open({ learned: 40, due: 0, lessons: 9 });
    let n = 0, lost = 0, twice = 0;
    for (let k = 0; k < 3; k++) {
      await p.run(() => startSession('practice'));
      while (await p.now() && n < 40) {
        const e = await p.now();
        if (e.type !== 'choice') { await p.solve(); continue; }
        const box = await p.page.locator('.option').last().boundingBox();
        const y = Math.min(box.y + box.height / 2, 700); n++;
        await p.page.touchscreen.tap(box.x + box.width / 2, y); await p.page.waitForTimeout(140); await p.page.touchscreen.tap(box.x + box.width / 2, y);
        await p.page.waitForTimeout(60);
        if ((await p.now())?.i !== e.i) lost++; else if (await p.has('.result')) {
          // "계속"도 두 번: 다음 문제의 버튼까지 눌리면 안 됩니다
          await p.page.waitForTimeout(450); const c = await p.page.locator('#cont').boundingBox(), x = c.x + c.width / 2, cy = c.y + c.height / 2;
          await p.page.touchscreen.tap(x, cy); await p.page.waitForTimeout(140); await p.page.touchscreen.tap(x, cy); await p.page.waitForTimeout(60);
          if (await p.now() && ((await p.now()).i !== e.i + 1 || await p.has('.result'))) twice++;
          await p.run(() => { if (document.querySelector('.result')) document.getElementById('cont').click(); });
        } else await p.solve();
      }
    }
    p.check(!lost, `맨 아래 보기를 두 번 누르면 정답을 보기도 전에 넘어감 (${n}번 가운데 ${lost}번)`);
    p.check(!twice, `"계속"을 두 번 누르면 다음 문제의 버튼까지 눌림 (${n}번 가운데 ${twice}번)`);
  },
  '알림: 뜬 알림을 눌러 앱으로 들어온다': async p => {
    await p.open({ learned: 40, due: 0, lessons: 9 });
    const tap = async extra => { await p.run(extra => window.phone.fire('localNotificationActionPerformed', { notification: { extra } }), extra); await p.page.waitForTimeout(450); };
    const id = await p.run(() => words[3].id);
    await tap({ go: 'word', id }); p.check((await p.now())?.kind === 'focus', '단어 알림을 눌러도 그 단어 연습이 안 열림');
    await tap({ go: 'word', id }); p.check((await p.now())?.kind === 'focus', '푸는 중에 알림을 누르면 하던 것이 사라짐');
    await p.run(() => { S = null; go('exam'); }); await p.tap('#mock', '모의고사'); await tap({ go: 'word', id });
    p.check(!await p.now(), '모의고사를 보는 중에 알림을 누르면 시험이 사라지고 연습이 시작됨');
    await p.run(() => { S = null; examStop(); home(); }); await p.tap('#speed', '60초 퀴즈'); await tap({ go: 'word', id });
    p.check(!await p.now(), '60초 퀴즈 중에 알림을 누르면 퀴즈가 사라짐');
    await p.run(() => { S = null; if (SQ) { clearInterval(SQ.timer); SQ = null; } home(); showWordSheet(words[0]); }); await tap({ go: 'word', id });
    p.check(!await p.has('.sheet-bg'), '단어 창을 열어 둔 채 알림을 누르면 창이 문제를 가림');
  },
  '비행기: 인터넷이 안 되는 곳에서 켠다': async p => {
    await p.open({ learned: 40, due: 6, lessons: 9 });
    p.offline = true; await p.reopen();
    await p.tap('#gate-go', '복습 시작'); await p.finishSession(); await p.tap('#home', '계속하기');
    await p.tap('.node.current', '다음 레슨'); await p.tap('#go', '시작하기'); await p.finishSession();
    await p.tap('#home', '계속하기'); await p.tap('[data-tab=exam]', '시험'); await p.tap('#mock', '모의고사');
    await p.shot('모의고사');
  },
  '큰 글씨: 폰 글씨를 크게 해 둔 작은 폰으로 쓴다': async p => {
    await p.open({ pack: 'ko-de', learned: 60, due: 8, lessons: 9, width: 320, height: 640, big: 1.3 });
    const wide = async w => p.check(await p.run(() => document.documentElement.scrollWidth <= innerWidth), `${w}: 화면이 옆으로 넘침`);
    const inside = async w => p.check(!await p.run(() => [...document.querySelectorAll('.card *, .list-item *')].some(x => { const b = (x.closest('.card') || x).getBoundingClientRect(), r = x.getBoundingClientRect(); return r.width && (r.right > b.right + 1 || r.left < b.left - 1); })), `${w}: 글이나 버튼이 칸 밖으로 삐져나옴`);
    const thin = async w => p.check(!await p.run(() => [...document.querySelectorAll('.list-item .grow, .pack-row .grow')].some(x => x.offsetParent && x.offsetWidth < 70)), `${w}: 글이 너무 좁은 칸에 세로로 쪼개짐`);
    await p.shot('복습팝업'); await wide('복습 팝업'); await p.tap('#gate-go', '복습 시작');
    let n = 0; while (await p.now() && n++ < 60) { const m = (await p.now()).mode; await wide(m); if (n < 4) await p.shot(`문제${n}`); await p.solve(n % 5 ? 'right' : 'wrong'); }
    await wide('마친 화면'); await p.tap(await p.has('#home') ? '#home' : '#more-review', '계속하기');
    for (const t of ['learn', 'exam', 'words', 'me', 'settings']) { await p.tap(`[data-tab=${t}]`, t); await wide(t); await inside(t); await thin(t); await p.shot(t); }
  },
  '단어 찾기: 며칠 전에 본 단어를 다시 찾아본다': async p => {
    await p.open({ learned: 300, due: 0, lessons: 60 });
    const t = Date.now(); await p.tap('[data-tab=words]', '단어장'); await p.page.waitForSelector('[data-word]');
    const ms = Date.now() - t, { n, screens, search } = await p.run(() => ({ n: document.querySelectorAll('[data-word]').length, screens: Math.round(document.documentElement.scrollHeight / innerHeight), search: !!document.querySelector('#app input') }));
    await p.shot('단어장');
    await p.run(() => scrollTo(0, 400)); await p.run(() => document.querySelectorAll('[data-filter]')[1].click());
    p.check(await p.run(() => scrollY) === 400, '단어장에서 급수를 바꾸면 보던 자리를 잃음'); await p.run(() => document.querySelector('[data-filter=all]').click());
    p.check(ms < 2500, `단어장 여는 데 ${ms}ms`);
    if (p.check(search || screens < 30, `단어 ${n}개가 ${screens}화면 길이인데 찾기 칸이 없음`) && search) {
      for (const q of ['yester', '어제']) { await p.page.fill('#app input', q); await p.page.waitForTimeout(250); p.check(await p.run(() => { const v = [...document.querySelectorAll('[data-word]')].filter(x => x.offsetParent); return v.length > 0 && v.length < 30 && v.some(x => /yesterday/.test(x.textContent)); }), `"${q}"로 yesterday를 못 찾음`); }
      await p.shot('찾기'); await p.tap('[data-word]:visible', '찾은 단어'); p.check(await p.has('.word-sheet'), '찾은 단어가 안 열림');
    }
  },
  '업데이트: 새 버전이 깔린 뒤 처음 켠다': async p => {
    await p.open({ learned: 40, due: 8, lessons: 9 });
    await p.run(() => localStorage.setItem('daily-lang:seen-version', '0.25.0')); await p.reopen(); await p.shot('첫화면');
    p.check(await p.has('.updated-sheet'), '업데이트 안내가 안 뜸');
    await p.tap('#upd-ok', '업데이트 안내의 "알겠어요"'); await p.tap('#gate-go', '복습 시작');
  },
  '받아쓰기: 글자판이 올라온 채로 답을 쓴다': async p => {
    for (const pack of ['ko-en', 'ko-zh']) {
      await p.open({ pack, learned: 40, due: 0, lessons: 9 });
      for (const mode of ['koType', 'dictation', pack === 'ko-zh' ? 'type' : 'koType']) {
        await p.run(mode => { const w = words[5]; S = { kind: 'practice', ex: [makeEx(w, mode), makeEx(w, 'word')], i: 0, words: [w], missed: new Set(), right: 0, total: 0, combo: 0, bestCombo: 0, start: Date.now() }; step(); }, mode);
        await p.page.setViewportSize({ width: 360, height: 430 });  // 글자판이 아래를 차지
        await p.page.waitForTimeout(150); await p.shot(`${pack}-${mode}`);
        const see = await p.run(() => { const r = document.getElementById('ans').getBoundingClientRect(); return { top: r.top, bottom: r.bottom, h: innerHeight, focus: document.activeElement.id }; });
        p.check(see.focus === 'ans', `${mode}: 글자판이 저절로 안 올라옴`);
        p.check(see.top >= 0 && see.bottom <= see.h, `${pack} ${mode}: 글자판이 올라오면 쓰는 칸이 안 보임 (${Math.round(see.bottom)}/${see.h}px)`);
        await p.page.keyboard.type('abc'); await p.page.keyboard.press('Enter');
        p.check(await p.has('.result'), `${mode}: 글자판의 완료를 눌러도 채점이 안 됨`);
        await p.page.setViewportSize({ width: 360, height: 740 }); await p.page.waitForTimeout(400); await p.tap('#cont', '계속');
        await p.run(() => { S = null; });
      }
      await p.ctx.close();
    }
  },
  '오래 쉼: 두 달 만에 돌아와 복습이 잔뜩 쌓였다': async p => {
    await p.open({ learned: 400, due: 400, lessons: 80 });
    await p.shot('팝업'); await p.tap('#gate-go', '복습 시작'); const n = await p.finishSession(i => (i % 3 ? 'right' : 'idk'), 150); await p.shot('끝');
    p.note(`필수 복습 한 번에 ${n}문제 (셋 중 하나를 모를 때)`);
    p.check(await p.has('#home'), '복습을 끝내고 나갈 버튼이 없음'); await p.tap('#home', '계속하기'); p.check(!await p.has('.review-gate'), '한 번 복습했는데도 못 나감');
  },
  '단원 시험: 단어를 다 모르는데 단원 끝까지 왔다': async p => {
    await p.open({ learned: 20, due: 0, lessons: 11 });  // 둘째 단원 시험 앞
    const st = () => p.run(() => { const u = units[1]; return { cur: currentLesson().key, ok: u.words.filter(wordPassed).length, n: u.words.length, next: isUnlocked(lessonsOf(units[2])[0]) }; });
    await p.shot('첫화면'); await p.tap('.node.current', '단원 시험'); await p.shot('창'); await p.tap('#go', '시험 보기');
    // 단원 단어 둘을 모르고 나머지는 다 맞힘
    const bad = await p.run(() => units[1].words.slice(0, 2).map(w => w.id)), unsure = () => p.run(bad => bad.includes(S.ex[S.i].w.id), bad);
    const asked = await p.run(() => { const c = {}; S.ex.forEach(e => { c[e.w.id] = (c[e.w.id] || 0) + 1; }); return units[1].words.every(w => c[w.id] === 2); });
    p.check(asked, '단원의 단어를 모두 두 번씩 묻지 않음');
    let n = 0; while (await p.now() && n++ < 60) { const k = await unsure(); if (k && n < 20) await p.shot('문제'); await p.solve(k ? 'wrong' : 'right'); }
    await p.shot('떨어짐'); let s = await st();
    p.check(s.cur === '1-5' && !s.next, `모르는 단어가 있는데 다음 단원으로 넘어감: ${JSON.stringify(s)}`);
    p.check(s.ok === s.n - 2, `맞힌 단어가 통과로 남지 않음: ${JSON.stringify(s)}`);
    // 그 단어만 다시 배우고 시험
    await p.tap('#learn', '모르는 단어 배우기');
    p.check(await p.run(bad => bad.every(id => S.ex.some(e => e.type === 'intro' && e.w.id === id)) && S.ex.filter(e => e.type === 'intro').length === 2, bad), '틀린 단어의 단어 카드가 안 나옴');
    await p.finishSession(); await p.shot('다시배움'); await p.tap('#then', '시험 보기');
    const again = await p.run(() => ({ gate: units[1].words.filter(w => S.gate.includes(w.id)).length, n: S.ex.length })); p.note(`다시 보는 시험 ${again.n}문제`);
    p.check(again.gate === 2, `다시 보는 시험에서 이미 맞힌 단어까지 물음: ${again.gate}개`);
    await p.finishSession(); await p.shot('통과'); s = await st();
    p.check(s.cur === '2-0' && s.next, `다 맞혔는데 다음 단원이 안 열림: ${JSON.stringify(s)}`);
    // 통과한 단어를 나중에 복습에서 틀리면 다음 단원 시험에 다시 나옴
    await p.run(id => { S = null; L().words[id].due = dayKey(); startSession('review'); }, bad[0]);
    await p.finishSession(n => (n < 8 ? 'idk' : 'right'));
    p.check(await p.run(id => { startSession('lesson', unitTestOf(units[2])); return S.gate.includes(id); }, bad[0]), '복습에서 틀린 앞 단원 단어가 다음 단원 시험에 안 나옴');
    // 앱이 꺼져도 시험을 이어서
    await p.solve(); await p.reopen(); await p.tap('#resume', '시험 이어서 하기'); p.check((await p.now())?.kind === 'unitTest', '단원 시험을 이어서 할 수 없음');
  },
  '건너뜀: 실력 테스트로 건너뛴 단원의 단어를 배운 적이 없다': async p => {
    await p.open({ learned: 0, due: 0, lessons: 0 });
    await p.run(() => startSession('test', null, null, { target: 4 })); await p.finishSession(); await p.tap('#home', '계속하기');
    const left = await p.run(() => skippedWords().length); await p.shot('첫화면');
    p.check(left > 0, '시험에 안 나온 단어까지 배운 것으로 침');
    p.check(await p.run(() => { const t = dayKey(); skippedWords().forEach(w => { L().words[w.id].due = t; }); startSession('review'); const seen = new Set(); const ok = S.ex.every(e => { if (e.type === 'intro') { seen.add(e.w.id); return true; } return (e.words || [e.w]).every(w => !needsCard(w) || seen.has(w.id)); }); S = null; home(); closeReviewGate(); gateOn = false; return ok; }), '배운 적 없는 단어를 카드 없이 바로 물음');
    await p.tap('#learn-skipped', '건너뛴 단어 배우기'); p.check((await p.now())?.type === 'intro', '건너뛴 단어 배우기가 단어 카드로 시작하지 않음');
    await p.finishSession(); await p.shot('끝'); p.check(await p.run(() => skippedWords().length) === left - 8, '배운 단어가 안 배운 단어에서 빠지지 않음');
    // v0.29까지 건너뛴 기록(fresh 표시가 없음)도 똑같이
    p.check(await p.run(() => { Object.values(L().words).forEach(c => delete c.fresh); const n = Object.values(L().words).filter(c => !c.reps).length; return n > 0 && skippedWords().length === n; }), '예전에 건너뛴 단어를 못 알아봄');
    // 바로 다음 단원으로만 건너뛰면 단원 시험
    await p.run(() => { home(); openSkipTest(5); }); await p.tap('#go', '시험 보기'); p.check((await p.now())?.kind === 'unitTest', '한 단원 건너뛰기가 단원 시험이 아님');
    await p.finishSession(); p.check(await p.run(() => currentLesson().key) === '5-0', '시험을 통과했는데 단원이 안 넘어감');
  },
};

let failed = 0;
const queue = Object.entries(SCENARIOS).filter(([n]) => !args.length || args.some(a => n.includes(a)));
if (!queue.length) { console.error('그런 이름의 상황이 없어요'); process.exit(1); }
await Promise.all(Array.from({ length: 5 }, async () => {
  while (queue.length) {
    const [name, play] = queue.shift(), p = new Phone(name);
    try { await play(p); } catch (e) { p.bad.push(`도중에 멈춤: ${e.message.split('\n')[0]}`); }
    await p.ctx?.close().catch(() => {});
    console.log([`${p.bad.length ? '✗' : '✓'} ${name}`, ...[...new Set(p.bad)].slice(0, 12).map(b => `    불편: ${b}`), ...p.notes.map(n => `    참고: ${n}`)].join('\n'));
    failed += p.bad.length;
  }
}));
await browser.close();
if (failed) process.exit(1);
console.log('실사용 검수 통과');
