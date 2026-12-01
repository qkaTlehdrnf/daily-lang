/* 하루한입 — 매일 조금씩, 게임처럼 배우는 언어 앱 */
'use strict';

const APP_VERSION = '0.2.0';
const STORE_KEY = 'daily-lang:v2';
// 간격 반복: 상자 번호가 오를수록 다음 복습까지의 날짜가 길어집니다.
const INTERVALS = [0, 1, 2, 4, 8, 16, 32, 60];
const KNOWN_BOX = 5;
const LESSONS_PER_UNIT = 5;

const $app = document.getElementById('app');

/* ================= 저장 ================= */
const defaultState = () => ({
  settings: { lang: 'zh', dailyGoal: 20, sound: true, autoSpeak: true },
  langs: {},           // { [lang]: { words: {id: srs}, lessons: {key: {stars, plays}} } }
  streak: { count: 0, last: null, best: 0 },
  xp: { total: 0, days: {} },  // days: { [date]: xp }
});
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY));
    if (!s) return defaultState();
    const d = defaultState();
    return { ...d, ...s, settings: { ...d.settings, ...s.settings }, xp: { ...d.xp, ...s.xp }, streak: { ...d.streak, ...s.streak } };
  } catch (e) { return defaultState(); }
}
let state = load();
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {} }
function L() {
  const c = state.settings.lang;
  if (!state.langs[c]) state.langs[c] = { words: {}, lessons: {} };
  return state.langs[c];
}

/* ================= 날짜 ================= */
function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function addDays(key, n) { const [y, m, d] = key.split('-').map(Number); return dayKey(new Date(y, m - 1, d + n)); }
const todayXp = () => state.xp.days[dayKey()] || 0;
function currentStreak() {
  const t = dayKey();
  return (state.streak.last === t || state.streak.last === addDays(t, -1)) ? state.streak.count : 0;
}

/* ================= 언어 데이터 ================= */
let languages = [], lang = null, words = [], units = [], lexicon = new Set();

async function loadLanguage() {
  languages = await (await fetch('languages/index.json')).json();
  lang = languages.find(l => l.code === state.settings.lang) || languages[0];
  state.settings.lang = lang.code;
  const tsv = await (await fetch(lang.words)).text();
  words = tsv.split('\n').filter(l => l.trim() && !l.startsWith('#')).map(line => {
    const [word, reading, meaning, ex, exReading, exMeaning] = line.split('\t');
    return { id: word, word, reading, meaning, ex, exReading, exMeaning };
  });
  lexicon = new Set(words.map(w => w.word));
  if (lang.extraWords) {
    try { (await (await fetch(lang.extraWords)).text()).split(/\s+/).filter(Boolean).forEach(w => lexicon.add(w)); } catch (e) {}
  }
  const per = lang.wordsPerUnit || 10;
  units = [];
  for (let i = 0; i * per < words.length; i++) {
    const meta = (lang.units && lang.units[i]) || { title: `단원 ${i + 1}`, emoji: '📘' };
    units.push({ index: i, ...meta, words: words.slice(i * per, (i + 1) * per) });
  }
}
const byId = id => words.find(w => w.id === id);

/* 단원 하나 = 레슨 5개 */
function lessonsOf(unit) {
  const ws = unit.words, half = Math.ceil(ws.length / 2);
  return [
    { kind: 'new', title: '새 단어 1', icon: '🌱', words: ws.slice(0, half) },
    { kind: 'new', title: '새 단어 2', icon: '🌿', words: ws.slice(half) },
    { kind: 'sound', title: lang.tones ? '소리와 성조' : '듣기', icon: '🎧', words: ws },
    { kind: 'sentence', title: '문장 만들기', icon: '🧩', words: ws },
    { kind: 'checkpoint', title: '단원 마무리', icon: '🏆', words: ws },
  ].map((l, i) => ({ ...l, key: `${unit.index}-${i}`, unit: unit.index, idx: i }));
}
function allLessons() { return units.flatMap(lessonsOf); }
function isDone(lesson) { return !!L().lessons[lesson.key]; }
function currentLesson() { return allLessons().find(l => !isDone(l)) || null; }
function isUnlocked(lesson) {
  const all = allLessons(), i = all.findIndex(l => l.key === lesson.key);
  return i === 0 || isDone(all[i - 1]) || isDone(lesson);
}
function dueWords() {
  const t = dayKey(), p = L().words;
  return words.filter(w => p[w.id] && p[w.id].due <= t).sort((a, b) => p[a.id].due.localeCompare(p[b.id].due));
}

/* ================= 소리 ================= */
let voice = null;
function pickVoice() {
  if (!('speechSynthesis' in window) || !lang) return;
  const vs = speechSynthesis.getVoices(), want = lang.speechLang.toLowerCase(), base = want.split('-')[0];
  voice = vs.find(v => v.lang.replace('_', '-').toLowerCase() === want) || vs.find(v => v.lang.toLowerCase().startsWith(base)) || null;
}
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = pickVoice;
const canSpeak = () => 'speechSynthesis' in window;
function speak(text, rate = 0.85) {
  if (!canSpeak() || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang.speechLang; if (voice) u.voice = voice; u.rate = rate;
  speechSynthesis.speak(u);
}
let actx = null;
function sfx(kind) {
  if (!state.settings.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { good: [660, 880], bad: [220, 180], done: [523, 659, 784, 1047] }[kind];
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.09;
      o.type = kind === 'bad' ? 'square' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(kind === 'bad' ? 0.05 : 0.15, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.2);
    });
  } catch (e) {}
  if (navigator.vibrate) navigator.vibrate(kind === 'bad' ? [40, 40, 40] : 15);
}

/* ================= 유틸 ================= */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const pick = a => a[Math.floor(Math.random() * a.length)];
function render(html) { $app.innerHTML = html; window.scrollTo(0, 0); }
function on(sel, ev, fn) { $app.querySelectorAll(sel).forEach(el => el.addEventListener(ev, fn)); }
function bindSpeak(root = $app) { root.querySelectorAll('[data-say]').forEach(el => el.addEventListener('click', e => { e.stopPropagation(); speak(el.dataset.say); })); }

/* 성조 표시 바꾸기: 'nǐ hǎo' → 성조 하나를 바꾼 헷갈리는 보기 */
const TONES = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
const MARKED = {};
for (const [base, marks] of Object.entries(TONES)) [...marks].forEach((m, i) => { MARKED[m] = { base, tone: i }; });
function toneVariants(reading) {
  const chars = [...reading];
  const pos = chars.map((c, i) => (MARKED[c.toLowerCase()] ? i : -1)).filter(i => i >= 0);
  const out = new Set();
  if (!pos.length) return [];
  for (let tries = 0; tries < 40 && out.size < 3; tries++) {
    const c2 = chars.slice();
    const n = pos.length > 1 && Math.random() < 0.4 ? 2 : 1;
    shuffle(pos).slice(0, n).forEach(p => {
      const lower = c2[p].toLowerCase(), { base, tone } = MARKED[lower];
      let t; do { t = Math.floor(Math.random() * 4); } while (t === tone);
      const m = TONES[base][t];
      c2[p] = c2[p] === lower ? m : m.toUpperCase();
    });
    const v = c2.join('');
    if (v !== reading) out.add(v);
  }
  return [...out];
}

/* 문장을 단어 타일로 나누기 (가장 긴 단어부터 맞추기) */
function tokenize(sentence) {
  if (lang.spaced) return sentence.replace(/[，。！？、,.!?¿¡]/g, '').split(/\s+/).filter(Boolean);
  const s = sentence.replace(/[，。！？、,.!?\s]/g, '');
  const out = []; let i = 0;
  while (i < s.length) {
    let len = Math.min(4, s.length - i);
    for (; len > 1; len--) if (lexicon.has(s.slice(i, i + len))) break;
    out.push(s.slice(i, i + len)); i += len;
  }
  return out;
}
const stripPunct = s => tokenize(s).join(lang.spaced ? ' ' : '');

/* ================= 문제 만들기 ================= */
function distractors(w, n, key) {
  return shuffle(words.filter(x => x.id !== w.id && x[key] !== w[key])).slice(0, n);
}
function exChoice(w, mode) {
  // mode: meaning(한자→뜻), word(뜻→한자), listen(소리→한자), tone(성조 고르기)
  if (mode === 'tone') {
    const vs = toneVariants(w.reading);
    if (vs.length < 2) mode = 'listen';
    else return { type: 'choice', mode, w, options: shuffle([w.reading, ...vs.slice(0, 3)]), answer: w.reading };
  }
  if (mode === 'listen' && !canSpeak()) mode = 'word';
  const key = mode === 'meaning' ? 'meaning' : 'word';
  const opts = shuffle([w, ...distractors(w, 3, key)]);
  return { type: 'choice', mode, w, options: opts.map(o => o[key]), answer: w[key] };
}
function exMatch(ws) {
  const set = shuffle(ws).slice(0, 5);
  return { type: 'match', words: set };
}
function exBuild(w, listen = false) {
  const tiles = tokenize(w.ex);
  const extra = shuffle(words.filter(x => !tiles.includes(x.word) && x.word.length <= 2)).slice(0, Math.min(3, Math.max(2, 7 - tiles.length))).map(x => x.word);
  return { type: 'build', w, listen: listen && canSpeak(), answer: tiles, tiles: shuffle([...tiles, ...extra]) };
}
function exIntro(w) { return { type: 'intro', w }; }

function buildLesson(lesson) {
  const ws = lesson.words, ex = [];
  if (lesson.kind === 'new') {
    // 새 단어: 소개 → 바로 떠올리기(인출) → 섞어서 다시
    ws.forEach(w => { ex.push(exIntro(w)); ex.push(exChoice(w, 'meaning')); });
    const learned = words.filter(w => L().words[w.id]);
    shuffle(ws).forEach(w => ex.push(exChoice(w, pick(['word', 'listen']))));
    ex.push(exMatch(ws.length >= 4 ? ws : ws.concat(shuffle(learned).slice(0, 5 - ws.length))));
  } else if (lesson.kind === 'sound') {
    shuffle(ws).slice(0, 6).forEach(w => ex.push(exChoice(w, lang.tones ? 'tone' : 'listen')));
    shuffle(ws).slice(0, 4).forEach(w => ex.push(exChoice(w, 'listen')));
    ex.splice(5, 0, exMatch(ws));
  } else if (lesson.kind === 'sentence') {
    shuffle(ws).slice(0, 6).forEach((w, i) => ex.push(exBuild(w, i % 3 === 2)));
    ex.splice(3, 0, exMatch(ws));
  } else {
    // 단원 마무리: 모든 유형을 섞어서(교차 연습)
    shuffle(ws).forEach((w, i) => {
      if (i % 3 === 2) ex.push(exBuild(w, i % 2 === 0));
      else ex.push(exChoice(w, pick(['meaning', 'word', 'listen', lang.tones ? 'tone' : 'meaning'])));
    });
    ex.splice(6, 0, exMatch(ws));
  }
  return ex;
}
function buildReview(limit = 12) {
  const ws = dueWords().slice(0, limit);
  const ex = ws.map(w => (Math.random() < 0.25 && w.ex ? exBuild(w) : exChoice(w, pick(['meaning', 'word', 'listen', lang.tones ? 'tone' : 'word']))));
  if (ws.length >= 4) ex.splice(Math.min(4, ex.length), 0, exMatch(ws));
  return { ex, words: ws };
}
function buildPractice() {
  const known = shuffle(words.filter(w => L().words[w.id])).slice(0, 10);
  const ex = known.map(w => exChoice(w, pick(['meaning', 'word', 'listen', lang.tones ? 'tone' : 'word'])));
  if (known.length >= 4) ex.splice(3, 0, exMatch(known));
  return { ex, words: known };
}

/* ================= 홈: 학습 경로 ================= */
let tab = 'learn';
function navBar() {
  const t = (id, icon, label) => `<button class="${tab === id ? 'on' : ''}" data-tab="${id}"><span>${icon}</span>${label}</button>`;
  return `<nav class="bottom-nav">${t('learn', '🗺️', '학습')}${t('words', '📖', '단어장')}${t('me', '📊', '기록')}${t('settings', '⚙️', '설정')}</nav>`;
}
function topStats() {
  const goal = state.settings.dailyGoal, xp = todayXp(), pct = Math.min(100, Math.round(xp / goal * 100));
  return `
    <header class="top-stats">
      <span class="pill">${lang.flag} ${esc(lang.level)}</span>
      <span class="pill ${state.streak.last === dayKey() ? 'lit' : ''}" title="연속 학습">🔥 ${currentStreak()}</span>
      <span class="pill goal" title="오늘 목표"><i style="--p:${pct}%"></i>⚡ ${xp}/${goal}</span>
    </header>`;
}
function go(t) { tab = t; ({ learn: home, words: wordList, me: profile, settings })[t](); }
function bindNav() { on('[data-tab]', 'click', e => go(e.currentTarget.dataset.tab)); }

function home() {
  tab = 'learn';
  const due = dueWords();
  const cur = currentLesson();
  const zig = [0, 1, 2, 1, 0, -1, -2, -1];
  let n = 0;
  const path = units.map(u => {
    const ls = lessonsOf(u);
    const doneCount = ls.filter(isDone).length;
    return `
      <section class="unit ${doneCount === ls.length ? 'complete' : ''}">
        <div class="unit-head">
          <div><p class="small">단원 ${u.index + 1}</p><h2>${u.emoji} ${esc(u.title)}</h2></div>
          <span class="small">${doneCount}/${ls.length}</span>
        </div>
        <div class="path">
          ${ls.map(l => {
            const done = isDone(l), open = isUnlocked(l), isCur = cur && cur.key === l.key;
            const stars = done ? L().lessons[l.key].stars : 0;
            return `<div class="node-wrap" style="--x:${zig[(n++) % zig.length]}">
              ${isCur ? '<span class="bubble">시작!</span>' : ''}
              <button class="node ${done ? 'done' : ''} ${isCur ? 'current' : ''} ${l.kind === 'checkpoint' ? 'chest' : ''}" data-lesson="${l.key}" ${open ? '' : 'disabled'} aria-label="${esc(l.title)}">
                ${open ? l.icon : '🔒'}
              </button>
              <span class="node-label">${esc(l.title)}${done ? ` <span class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span>` : ''}</span>
            </div>`;
          }).join('')}
        </div>
      </section>`;
  }).join('');

  render(`
    ${topStats()}
    ${due.length ? `
      <button class="card review-banner" id="review">
        <span class="big">🔁</span>
        <span class="grow"><b>복습할 단어 ${due.length}개</b><br><span class="small muted">잊어버리기 직전에 복습하면 오래 기억돼요</span></span>
        <span class="go">›</span>
      </button>` : ''}
    ${cur ? '' : `<section class="card center"><h2>모든 레슨 완료! 🎉</h2><p class="muted">복습과 자유 연습으로 실력을 유지하세요.</p></section>`}
    <div class="path-wrap">${path}</div>
    ${navBar()}
  `);
  bindNav();
  on('#review', 'click', () => startSession('review'));
  on('[data-lesson]', 'click', e => openLesson(e.currentTarget.dataset.lesson));
  const curEl = $app.querySelector('.node.current');
  if (curEl) setTimeout(() => curEl.scrollIntoView({ block: 'center' }), 0);
}

function openLesson(key) {
  const l = allLessons().find(x => x.key === key);
  const u = units[l.unit];
  const done = isDone(l);
  const sheet = document.createElement('div');
  sheet.className = 'sheet-bg';
  sheet.innerHTML = `
    <div class="sheet">
      <p class="small muted">단원 ${u.index + 1} · ${esc(u.title)}</p>
      <h2>${l.icon} ${esc(l.title)}</h2>
      <p class="muted small">${{
        new: '새 단어를 배우고 바로 떠올려 보는 연습',
        sound: '귀로 듣고 성조와 발음을 구별하는 연습',
        sentence: '배운 단어로 문장을 직접 조립하는 연습',
        checkpoint: '단원 전체를 섞어서 풀어 보는 마무리',
      }[l.kind]}</p>
      <div class="chips">${l.words.map(w => `<span class="chip zh">${esc(w.word)}</span>`).join('')}</div>
      <button class="btn-block" id="go">${done ? '다시 하기 (+5 XP)' : '시작하기 (+10 XP)'}</button>
    </div>`;
  document.body.appendChild(sheet);
  sheet.addEventListener('click', e => { if (e.target === sheet) sheet.remove(); });
  sheet.querySelector('#go').addEventListener('click', () => { sheet.remove(); startSession('lesson', l); });
}

/* ================= 세션 ================= */
let S = null;
function startSession(kind, lesson) {
  let ex, ws;
  if (kind === 'lesson') { ex = buildLesson(lesson); ws = lesson.words; }
  else if (kind === 'review') ({ ex, words: ws } = buildReview());
  else ({ ex, words: ws } = buildPractice());
  if (!ex.length) return home();
  S = { kind, lesson, ex, i: 0, base: ex.length, words: ws, missed: new Set(), right: 0, total: 0, combo: 0, bestCombo: 0, start: Date.now() };
  step();
}
function header() {
  const pct = Math.round(S.i / S.ex.length * 100);
  return `
    <div class="topbar">
      <button class="btn-icon" id="quit" aria-label="그만하기">✕</button>
      <div class="grow progress"><i style="width:${pct}%"></i></div>
      ${S.combo >= 3 ? `<span class="combo">🔥${S.combo}</span>` : ''}
    </div>`;
}
function bindQuit() {
  on('#quit', 'click', () => {
    if (S.i === 0 || confirm('지금 그만두면 이번 레슨 진행이 사라져요. 그만할까요?')) { S = null; home(); }
  });
}
function step() {
  if (S.i >= S.ex.length) return finish();
  const e = S.ex[S.i];
  ({ intro: showIntro, choice: showChoice, match: showMatch, build: showBuild })[e.type](e);
}
function next() { S.i++; step(); }

function wordBlock(w, withExample = true) {
  return `
    <div class="hanzi">${esc(w.word)}</div>
    <div class="pinyin">${esc(w.reading)}</div>
    <div class="meaning">${esc(w.meaning)}</div>
    <div class="row center-row">
      <button class="btn-icon speak" data-say="${esc(w.word)}">🔊 단어</button>
      ${withExample ? `<button class="btn-icon speak" data-say="${esc(w.ex)}">🔊 예문</button>` : ''}
    </div>
    ${withExample ? `<div class="example"><span class="zh">${esc(w.ex)}</span><span class="muted small">${esc(w.exReading)}</span><span>${esc(w.exMeaning)}</span></div>` : ''}`;
}

function showIntro(e) {
  render(`
    ${header()}
    <p class="tag">✨ 새 단어</p>
    <section class="card word-card pop">${wordBlock(e.w)}</section>
    <div class="spacer"></div>
    <button class="btn-block" id="next">알겠어요</button>
  `);
  bindQuit(); bindSpeak();
  if (state.settings.autoSpeak) setTimeout(() => speak(e.w.word), 200);
  on('#next', 'click', next);
}

function showChoice(e) {
  const w = e.w;
  const prompts = {
    meaning: `<p class="q">무슨 뜻일까요?</p><div class="hanzi">${esc(w.word)}</div><button class="btn-icon speak center-self" data-say="${esc(w.word)}">🔊</button>`,
    word: `<p class="q">중국어로 뭘까요?</p><div class="meaning big">${esc(w.meaning)}</div>`,
    listen: `<p class="q">듣고 맞는 단어를 고르세요</p>
      <div class="row center-row"><button class="speaker" id="play">🔊</button><button class="speaker slow" id="slow">🐢</button></div>`,
    tone: `<p class="q">성조가 맞는 발음을 고르세요</p><div class="hanzi">${esc(w.word)}</div>
      <div class="row center-row"><button class="btn-icon speak" id="play">🔊 듣기</button><button class="btn-icon speak" id="slow">🐢 천천히</button></div>`,
  };
  const zh = e.mode === 'word' || e.mode === 'listen';
  render(`
    ${header()}
    <section class="card word-card">${prompts[e.mode]}</section>
    <div class="options ${zh ? 'grid2' : ''}">
      ${e.options.map(o => `<button class="option ${zh ? 'zh' : ''} ${e.mode === 'tone' ? 'py' : ''}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}
    </div>
    <div class="spacer"></div>
  `);
  bindQuit(); bindSpeak();
  if (e.mode === 'listen' || e.mode === 'tone') {
    setTimeout(() => speak(w.word), 250);
    on('#play', 'click', () => speak(w.word));
    on('#slow', 'click', () => speak(w.word, 0.45));
  }
  on('.option', 'click', ev => {
    const btn = ev.currentTarget, ok = btn.dataset.v === e.answer;
    $app.querySelectorAll('.option').forEach(b => { b.disabled = true; if (b.dataset.v === e.answer) b.classList.add('correct'); });
    if (!ok) btn.classList.add('wrong');
    result(ok, w);
  });
}

function showMatch(e) {
  const left = shuffle(e.words), right = shuffle(e.words);
  render(`
    ${header()}
    <p class="q">짝을 맞춰 보세요</p>
    <div class="match">
      <div class="col">${left.map(w => `<button class="option zh" data-side="l" data-id="${esc(w.id)}">${esc(w.word)}</button>`).join('')}</div>
      <div class="col">${right.map(w => `<button class="option" data-side="r" data-id="${esc(w.id)}">${esc(w.meaning)}</button>`).join('')}</div>
    </div>
    <div class="spacer"></div>
  `);
  bindQuit();
  let sel = null, matched = 0, mistakes = 0;
  on('.match .option', 'click', ev => {
    const b = ev.currentTarget;
    if (b.disabled) return;
    if (b.dataset.side === 'l') speak(byId(b.dataset.id).word);
    if (!sel || sel.dataset.side === b.dataset.side) {
      if (sel) sel.classList.remove('sel');
      sel = b; b.classList.add('sel'); return;
    }
    if (sel.dataset.id === b.dataset.id) {
      [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('correct', 'gone'); x.disabled = true; });
      matched++; sfx('good');
      if (matched === e.words.length) {
        const ok = mistakes === 0;
        S.total++; if (ok) { S.right++; S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo); } else S.combo = 0;
        setTimeout(next, 450);
      }
    } else {
      mistakes++; sfx('bad');
      const a = sel; [a, b].forEach(x => x.classList.add('wrong'));
      setTimeout(() => [a, b].forEach(x => x.classList.remove('wrong', 'sel')), 400);
    }
    sel = null;
  });
}

function showBuild(e) {
  const w = e.w;
  render(`
    ${header()}
    <p class="q">${e.listen ? '듣고 문장을 만들어 보세요' : '중국어로 옮겨 보세요'}</p>
    <section class="card build-prompt">
      ${e.listen
        ? `<div class="row center-row"><button class="speaker" id="play">🔊</button><button class="speaker slow" id="slow">🐢</button></div>`
        : `<p class="meaning big">${esc(w.exMeaning)}</p>`}
    </section>
    <div class="answer-line" id="line"></div>
    <div class="bank" id="bank">${e.tiles.map((t, i) => `<button class="tile zh" data-i="${i}">${esc(t)}</button>`).join('')}</div>
    <div class="spacer"></div>
    <button class="btn-block" id="check" disabled>확인</button>
  `);
  bindQuit();
  if (e.listen) {
    setTimeout(() => speak(w.ex), 250);
    on('#play', 'click', () => speak(w.ex));
    on('#slow', 'click', () => speak(w.ex, 0.5));
  }
  const line = document.getElementById('line'), bank = document.getElementById('bank'), check = document.getElementById('check');
  const placed = [];
  const refresh = () => { check.disabled = placed.length === 0; };
  bank.querySelectorAll('.tile').forEach(t => t.addEventListener('click', () => {
    if (t.classList.contains('used')) return;
    t.classList.add('used');
    const c = document.createElement('button');
    c.className = 'tile zh'; c.textContent = t.textContent;
    c.addEventListener('click', () => {
      if (check.dataset.locked) return;
      c.remove(); t.classList.remove('used');
      placed.splice(placed.indexOf(t), 1); refresh();
    });
    line.appendChild(c); placed.push(t); refresh();
    speak(t.textContent, 1);
  }));
  check.addEventListener('click', () => {
    check.dataset.locked = '1';
    const got = placed.map(t => t.textContent).join(lang.spaced ? ' ' : '');
    const ok = got === stripPunct(w.ex);
    bank.querySelectorAll('.tile').forEach(t => { t.disabled = true; });
    check.remove();
    result(ok, w, true);
  });
}

function result(ok, w, sentence = false) {
  S.total++;
  if (ok) { S.right++; S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo); sfx('good'); }
  else {
    S.combo = 0; sfx('bad'); S.missed.add(w.id);
    // 틀린 문제는 레슨 끝에 다시 나옵니다.
    const again = sentence ? exBuild(w) : exChoice(w, pick(['meaning', 'word']));
    S.ex.push(again);
  }
  if (state.settings.autoSpeak) speak(sentence ? w.ex : w.word);
  const cheers = ['좋아요!', '정확해요!', '완벽해요!', '잘했어요!', '훌륭해요!'];
  const panel = document.createElement('div');
  panel.className = `result ${ok ? 'good' : 'bad'}`;
  panel.innerHTML = `
    <div class="result-inner">
      <p class="result-title">${ok ? `✅ ${pick(cheers)}${S.combo >= 3 ? ` ${S.combo}연속!` : ''}` : '❌ 정답은'}</p>
      ${sentence
        ? `<p class="zh result-zh">${esc(w.ex)} <button class="btn-icon speak" data-say="${esc(w.ex)}">🔊</button></p><p class="small">${esc(w.exReading)}</p><p class="small">${esc(w.exMeaning)}</p>`
        : `<p><span class="zh result-zh">${esc(w.word)}</span> <span class="py">${esc(w.reading)}</span> · ${esc(w.meaning)} <button class="btn-icon speak" data-say="${esc(w.word)}">🔊</button></p>`}
      ${ok ? '' : '<p class="small">이 문제는 끝에 한 번 더 나와요.</p>'}
      <button class="btn-block" id="cont">계속</button>
    </div>`;
  document.body.appendChild(panel);
  bindSpeak(panel);
  panel.querySelector('#cont').addEventListener('click', () => { panel.remove(); next(); });
}

/* 간격 반복 기록: 레슨 한 번에 단어당 한 번만 반영 */
function gradeWords(s) {
  const p = L().words, t = dayKey();
  s.words.forEach(w => {
    const c = p[w.id] || (p[w.id] = { box: 0, due: t, right: 0, wrong: 0, added: t });
    if (s.missed.has(w.id)) { c.wrong++; c.box = 1; }
    else { c.right++; c.box = Math.min(c.box + 1, INTERVALS.length - 1); }
    c.due = addDays(t, INTERVALS[c.box]);
  });
}

function finish() {
  const s = S; S = null;
  gradeWords(s);
  const acc = s.total ? s.right / s.total : 1;
  const stars = acc >= 0.95 ? 3 : acc >= 0.8 ? 2 : 1;
  let xp = 10;
  if (s.kind === 'lesson') {
    const prev = L().lessons[s.lesson.key];
    xp = prev ? 5 : 10;
    L().lessons[s.lesson.key] = { stars: Math.max(stars, prev ? prev.stars : 0), plays: (prev ? prev.plays : 0) + 1 };
  } else if (s.kind === 'practice') xp = 5;
  const bonus = stars === 3 ? 5 : 0;
  const comboBonus = s.bestCombo >= 10 ? 3 : 0;
  const gain = xp + bonus + comboBonus;
  const before = todayXp();
  state.xp.total += gain;
  state.xp.days[dayKey()] = before + gain;
  const goalHit = before < state.settings.dailyGoal && before + gain >= state.settings.dailyGoal;
  const t = dayKey();
  let streakUp = false;
  if (state.streak.last !== t) {
    state.streak.count = state.streak.last === addDays(t, -1) ? state.streak.count + 1 : 1;
    state.streak.last = t; streakUp = true;
    state.streak.best = Math.max(state.streak.best || 0, state.streak.count);
  }
  save();
  sfx('done');
  const secs = Math.round((Date.now() - s.start) / 1000);
  render(`
    <div class="spacer"></div>
    <div class="confetti" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
    <div class="big-emoji pop">${stars === 3 ? '🏆' : stars === 2 ? '🎉' : '💪'}</div>
    <h1 class="center">${s.kind === 'lesson' ? '레슨 완료!' : s.kind === 'review' ? '복습 완료!' : '연습 완료!'}</h1>
    ${s.kind === 'lesson' ? `<p class="center stars big-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</p>` : ''}
    <section class="stats">
      <div class="card stat xp"><b>+${gain}</b><span>XP</span></div>
      <div class="card stat"><b>${Math.round(acc * 100)}%</b><span>정답률</span></div>
      <div class="card stat"><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b><span>걸린 시간</span></div>
    </section>
    ${streakUp ? `<section class="card center streak-card pop"><b>🔥 ${state.streak.count}일 연속 학습!</b><p class="small muted">내일도 한입만 하면 이어져요</p></section>` : ''}
    ${goalHit ? `<section class="card center pop"><b>⚡ 오늘 목표 달성!</b></section>` : ''}
    ${s.missed.size ? `<section class="card"><h2>헷갈린 단어</h2><div class="list">
      ${[...s.missed].map(byId).map(w => `<button class="list-item plain" data-say="${esc(w.word)}"><span class="zh">${esc(w.word)}</span><span class="py">${esc(w.reading)}</span><span class="grow">${esc(w.meaning)}</span></button>`).join('')}
    </div><p class="small muted">이 단어들은 내일 복습에 나와요.</p></section>` : ''}
    <div class="spacer"></div>
    <button class="btn-block" id="home">계속하기</button>
  `);
  bindSpeak();
  on('#home', 'click', home);
}

/* ================= 단어장 ================= */
function wordList() {
  tab = 'words';
  const p = L().words;
  const badge = w => { const c = p[w.id]; return !c ? '<span class="badge">아직</span>' : c.box >= KNOWN_BOX ? '<span class="badge known">외움</span>' : '<span class="badge learning">학습 중</span>'; };
  render(`
    ${topStats()}
    <h1>단어장</h1>
    ${units.map(u => `
      <h2 class="section-title">${u.emoji} ${esc(u.title)}</h2>
      <div class="list">${u.words.map(w => `
        <button class="card list-item" data-say="${esc(w.word)}">
          <span class="zh">${esc(w.word)}</span>
          <span class="grow"><span class="py">${esc(w.reading)}</span><br><span class="small">${esc(w.meaning)}</span></span>
          ${badge(w)}
        </button>`).join('')}</div>`).join('')}
    ${navBar()}
  `);
  bindNav(); bindSpeak();
}

/* ================= 기록 ================= */
function profile() {
  tab = 'me';
  const p = L().words, learned = Object.keys(p).length, known = Object.values(p).filter(c => c.box >= KNOWN_BOX).length;
  const days = Array.from({ length: 7 }, (_, i) => addDays(dayKey(), i - 6));
  const max = Math.max(state.settings.dailyGoal, ...days.map(d => state.xp.days[d] || 0));
  const wd = ['일', '월', '화', '수', '목', '금', '토'];
  const level = Math.floor(Math.sqrt(state.xp.total / 25)) + 1;
  const nextAt = 25 * level * level, prevAt = 25 * (level - 1) * (level - 1);
  render(`
    ${topStats()}
    <h1>기록</h1>
    <section class="card level">
      <div class="row spread"><b>레벨 ${level}</b><span class="small muted">${state.xp.total} / ${nextAt} XP</span></div>
      <div class="progress"><i style="width:${Math.round((state.xp.total - prevAt) / (nextAt - prevAt) * 100)}%"></i></div>
    </section>
    <section class="stats">
      <div class="card stat"><b>🔥 ${currentStreak()}</b><span>연속 (최고 ${state.streak.best || 0})</span></div>
      <div class="card stat"><b>${learned}</b><span>배운 단어</span></div>
      <div class="card stat"><b>${known}</b><span>외운 단어</span></div>
    </section>
    <section class="card">
      <h2>이번 주 XP</h2>
      <div class="chart">${days.map(d => {
        const v = state.xp.days[d] || 0, [y, m, dd] = d.split('-').map(Number);
        return `<div class="bar-col"><span class="small">${v || ''}</span><div class="bar ${v >= state.settings.dailyGoal ? 'hit' : ''}" style="height:${Math.round(v / max * 100)}%"></div><span class="small muted">${wd[new Date(y, m - 1, dd).getDay()]}</span></div>`;
      }).join('')}</div>
    </section>
    <button class="btn-block btn-ghost" id="practice" ${learned < 4 ? 'disabled' : ''}>🎯 배운 단어로 자유 연습 (+5 XP)</button>
    ${navBar()}
  `);
  bindNav();
  on('#practice', 'click', () => startSession('practice'));
}

/* ================= 설정 ================= */
function settings() {
  tab = 'settings';
  const st = state.settings;
  const seg = (attr, items, cur) => `<div class="seg">${items.map(([v, label]) => `<button data-${attr}="${v}" class="${String(v) === String(cur) ? 'on' : ''}">${label}</button>`).join('')}</div>`;
  render(`
    <h1>설정</h1>
    <section class="card stack"><h2>배울 언어</h2>
      ${seg('lang', languages.map(l => [l.code, `${l.flag} ${esc(l.name)}`]), st.lang)}
      <p class="small muted">언어는 계속 추가될 예정이에요.</p></section>
    <section class="card stack"><h2>하루 목표</h2>
      ${seg('goal', [[10, '가볍게 10'], [20, '보통 20'], [30, '열심히 30'], [50, '집중 50']], st.dailyGoal)}
      <p class="small muted">레슨 하나에 10~15 XP예요.</p></section>
    <section class="card stack"><h2>소리</h2>
      <div class="row spread"><span>효과음</span>${seg('sound', [[1, '켜기'], [0, '끄기']], st.sound ? 1 : 0)}</div>
      <div class="row spread"><span>자동 발음</span>${seg('auto', [[1, '켜기'], [0, '끄기']], st.autoSpeak ? 1 : 0)}</div>
      ${canSpeak() ? '<button class="btn-ghost" id="testvoice">🔊 발음 테스트 (你好)</button>' : '<p class="small muted">이 브라우저는 음성 읽기를 지원하지 않아요.</p>'}
      ${canSpeak() && !voice ? '<p class="small muted">중국어 음성이 기기에 없을 수 있어요. 휴대폰 설정 → 텍스트 음성 변환에서 중국어 음성을 받아 주세요.</p>' : ''}
    </section>
    <section class="card stack"><h2>기록 백업</h2>
      <p class="small muted">학습 기록은 이 기기에만 저장돼요. 기기를 바꾸기 전에 내보내 두세요.</p>
      <div class="row"><button class="btn-ghost grow" id="export">내보내기</button><button class="btn-ghost grow" id="import">가져오기</button></div>
      <input type="file" id="file" accept="application/json,.json" hidden></section>
    <section class="card stack"><button class="btn-ghost danger" id="reset">학습 기록 초기화</button></section>
    <p class="hint">하루한입 v${APP_VERSION} · <a href="https://github.com/qkaTlehdrnf/daily-lang">GitHub</a></p>
    ${navBar()}
  `);
  bindNav();
  on('[data-lang]', 'click', async e => { state.settings.lang = e.currentTarget.dataset.lang; save(); await loadLanguage(); pickVoice(); settings(); });
  on('[data-goal]', 'click', e => { st.dailyGoal = Number(e.currentTarget.dataset.goal); save(); settings(); });
  on('[data-sound]', 'click', e => { st.sound = e.currentTarget.dataset.sound === '1'; save(); settings(); });
  on('[data-auto]', 'click', e => { st.autoSpeak = e.currentTarget.dataset.auto === '1'; save(); settings(); });
  on('#testvoice', 'click', () => speak('你好'));
  on('#export', 'click', exportData);
  on('#import', 'click', () => document.getElementById('file').click());
  on('#file', 'change', importData);
  on('#reset', 'click', () => { if (confirm('정말 모든 학습 기록을 지울까요? 되돌릴 수 없어요.')) { state = defaultState(); save(); home(); } });
}
async function exportData() {
  const name = `daily-lang-backup-${dayKey()}.json`;
  const blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
  const file = new File([blob], name, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: name }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function importData(e) {
  const f = e.target.files[0]; if (!f) return;
  f.text().then(t => {
    const d = JSON.parse(t);
    if (!d.langs || !d.settings) throw new Error('bad');
    localStorage.setItem(STORE_KEY, JSON.stringify(d)); state = load(); alert('가져왔어요!'); home();
  }).catch(() => alert('백업 파일을 읽지 못했어요.'));
}

/* ================= 시작 ================= */
async function boot() {
  try { await loadLanguage(); }
  catch (e) { render('<div class="spacer"></div><p class="center">단어를 불러오지 못했어요. 인터넷 연결을 확인하고 다시 열어 주세요.</p><div class="spacer"></div>'); return; }
  pickVoice();
  home();
}
boot();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
