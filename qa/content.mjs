// 하루한입 내용 검수: 앱에 나가는 모든 단어·예문·뜻을 규칙과 공개 사전에 견줍니다. (설명은 qa/README.md)
//   node qa/content.mjs           → 문제가 하나라도 있으면 실패 (PR마다 자동 실행)
//   node qa/content.mjs --todo    → 문제를 qa/todo.tsv 로도 저장. 고치거나, 맞는 것이면 이유를 적어 qa/approved.tsv 로 옮깁니다
//   node qa/content.mjs --lang en → 한 언어만
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { latinChecker, checkPinyin, pinyinPlain, kanaChecker, kana } from './readings.mjs';
import { romanize } from './romanize.mjs';
import { MUST_REVIEW, SOUND_REVIEW } from './homographs.mjs';

const only = process.argv.includes('--lang') ? process.argv[process.argv.indexOf('--lang') + 1] : '';
const lines = p => readFileSync(p, 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('# '));
const table = dir => {
  const m = new Map();
  if (existsSync(dir)) for (const f of readdirSync(dir)) for (const l of lines(`${dir}/${f}`)) { const [id, t] = l.split('\t'); m.set(id, t); }
  return m;
};
const LANGS = readdirSync('langs').filter(l => existsSync(`langs/${l}/lang.json`));
const D = Object.fromEntries(LANGS.map(l => [l, { sentence: table(`langs/${l}/sentence`), meaning: table(`langs/${l}/meaning`), reading: table(`langs/${l}/reading`), words: [] }]));
for (const l of LANGS) for (const f of readdirSync(`langs/${l}/course`)) for (const x of lines(`langs/${l}/course/${f}`)) {
  if (x.startsWith('#')) continue;
  const [word, reading, gloss, ...sents] = x.split('\t');
  D[l].words.push({ word, reading, gloss, sents, file: `langs/${l}/course/${f}` });
}
const ko = id => D.ko.meaning.get(id) || D.en.meaning.get(id) || '';

/* 사람이 확인한 것: 언어 ⇥ 단어나 예문 번호 ⇥ 읽기 ⇥ 뜻 ⇥ 확인한 내용. 읽기나 뜻이 바뀌면 다시 확인해야 합니다 */
const approved = new Map(), usedApprovals = new Set();
const key = (...a) => a.join('\t');
lines('qa/approved.tsv').forEach((l, i) => {
  const [lang, what, reading, meaning, note, ...rest] = l.split('\t');
  if (!note?.trim() || rest.length) { console.error(`qa/approved.tsv: "언어 ⇥ 단어 ⇥ 읽기 ⇥ 뜻 ⇥ 확인한 내용" 다섯 칸이어야 해요: ${l}`); process.exit(1); }
  const k = key(lang, what, reading, meaning);
  if (approved.has(k)) { console.error(`qa/approved.tsv: 두 번 적혔어요: ${l}`); process.exit(1); }
  approved.set(k, note);
});
const problems = [];
function report(lang, what, reading, meaning, why, expect, where) {
  const k = key(lang, what, reading, meaning);
  if (approved.has(k)) { usedApprovals.add(k); return; }
  problems.push({ lang, what, reading, meaning, why, expect, where });
}

/* 1. 단어 발음: 사전과 다르거나, 사전에 없거나, 발음이 둘 이상이면 사람이 뜻과 견줘 확인한 것만 통과 */
/* 2. 예문 읽기: 사전과 다르면, 그리고 단어의 읽기와 어긋나면 걸립니다 */
const counts = {};
for (const l of LANGS) {
  if (only && l !== only) continue;
  const { words, sentence, reading } = D[l];
  const sents = new Set(words.flatMap(w => w.sents));
  counts[l] = `단어 ${words.length}, 예문 ${sents.size}`;
  let checkWord, checkSent = null;
  if (l === 'zh') { checkWord = checkPinyin; checkSent = checkPinyin; }
  else if (l === 'ja') { const f = await kanaChecker(new Map(words.map(w => [w.word, w.reading]))); checkWord = (t, r) => f(t, r, true); checkSent = (t, r) => f(t, r, false); }
  else if (l === 'ko') { const f = (t, r) => { const e = romanize(t); return e.toLowerCase() === r.toLowerCase() ? { ok: true } : { why: '로마자가 규칙과 다름', expect: e }; }; checkWord = f; checkSent = f; }
  else checkWord = await latinChecker(l);
  for (const w of words) {
    let r = checkWord(w.word, w.reading);
    if (r.ok && MUST_REVIEW[l]?.has(w.word)) r = { why: '뜻에 따라 소리가 다른 말', expect: '' };
    if (!r.ok) report(l, w.word, w.reading, ko(w.gloss), r.why, r.expect, w.file);
    if (SOUND_REVIEW[l]?.has(w.word)) {
      const k = key(l, w.word, w.reading, ko(w.gloss)), note = approved.get(k);
      if (note?.includes('소리:')) usedApprovals.add(k);
      else problems.push({ lang: l, what: w.word, reading: w.reading, meaning: ko(w.gloss), why: "뜻에 따라 소리가 갈리는 말: 확인한 내용에 '소리:'가 있어야 함", expect: '', where: w.file });
    }
  }
  if (!checkSent) continue;
  for (const id of sents) {
    const t = sentence.get(id), r = checkSent(t, reading.get(id));
    if (!r.ok) report(l, id, reading.get(id), t, r.why, r.expect, `langs/${l}/reading`);
  }
  // 예문에 단어가 그대로 있는데 예문의 읽기에는 그 단어의 읽기가 없으면 둘 중 하나가 틀린 것입니다
  if (l === 'zh' || l === 'ja') for (const w of words) for (const id of w.sents) {
    const t = sentence.get(id).replace(/ /g, '');
    if (!t.includes(w.word) || [...w.word].length < 2) continue;
    const flat = l === 'zh' ? s => pinyinPlain(s).normalize('NFD').replace(/[̄́̌̀]/g, '') : kana;
    if (!flat(reading.get(id)).includes(flat(w.reading))) report(l, id, reading.get(id), sentence.get(id), `단어 ${w.word}(${w.reading})의 읽기와 어긋남`, w.reading, `langs/${l}/reading`);
  }
}

/* 3. 글: 다른 언어 글자가 섞였거나, 같은 예문인데 언어끼리 묻는 문장·숫자가 다르면 걸립니다 */
if (!only) {
  const FOREIGN = { ko: /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u, ja: /\p{Script=Hangul}/u, zh: /[\p{Script=Hangul}\p{Script=Hiragana}]|(?![・ー])\p{Script=Katakana}/u, default: /[\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u };
  for (const l of LANGS) for (const kind of ['sentence', 'meaning']) for (const [id, t] of D[l][kind]) {
    const bad = (FOREIGN[l] || FOREIGN.default).exec(t.replace(/な(?=형용사|形容词)/, ''));
    if (bad) report(l, id, t, ko(id), `다른 언어 글자 "${bad[0]}" 가 섞임`, '', `langs/${l}/${kind}`);
    if (/undefined|NaN|�|\s{2}|^\s|\s$/.test(t)) report(l, id, t, ko(id), '깨진 글자나 남는 빈칸', '', `langs/${l}/${kind}`);
  }
  // 부탁이나 맞장구는 언어마다 묻는 꼴로도 쓰므로, 한 언어만 혼자 다를 때 봅니다 (내용이 다른 문장으로 바뀐 것을 잡으려는 것)
  const ask = t => /[?？]/.test(t) || /か。$/.test(t);
  for (const id of D.ko.sentence.keys()) {
    const has = LANGS.filter(l => D[l].sentence.has(id)), q = has.filter(l => ask(D[l].sentence.get(id)));
    if (has.length > 3 && (q.length === 1 || q.length === has.length - 1)) report('*', id, D.ko.sentence.get(id), D.en.sentence.get(id) || '', `묻는 문장인 언어(${q})와 아닌 언어(${has.filter(l => !q.includes(l))})가 갈림`, '', 'langs/*/sentence');
  }
}

const stale = only ? [] : [...approved.keys()].filter(k => !usedApprovals.has(k));
console.log(Object.entries(counts).map(([l, c]) => `${l}: ${c}`).join('\n') + `\n확인해 둔 것 ${usedApprovals.size}개`);
if (process.argv.includes('--todo')) writeFileSync('qa/todo.tsv', problems.map(p => [p.lang, p.what, p.reading, p.meaning, `${p.why}${p.expect ? ` → ${p.expect}` : ''}`].join('\t')).join('\n') + '\n');
if (stale.length) console.error(`\nqa/approved.tsv 에 이제 필요 없는 줄 ${stale.length}개 (읽기나 뜻이 바뀌었으면 다시 확인해 주세요):\n${stale.slice(0, 30).join('\n')}`);
if (problems.length) {
  const by = {};
  for (const p of problems) by[`${p.lang} ${p.why.replace(/ [^ ]+\(.+\)의| ".+?"/, '')}`] = (by[`${p.lang} ${p.why.replace(/ [^ ]+\(.+\)의| ".+?"/, '')}`] || 0) + 1;
  console.error(`\n확인이 필요한 것 ${problems.length}개`);
  console.error(Object.entries(by).map(([k, n]) => `  ${k}: ${n}`).join('\n'));
  for (const p of problems.slice(0, 40)) console.error(`  [${p.lang}] ${p.what} ${p.reading} (${p.meaning}) ${p.why}${p.expect ? ` → ${p.expect}` : ''} · ${p.where}`);
  if (problems.length > 40) console.error(`  … 외 ${problems.length - 40}개`);
}
if (problems.length || stale.length) process.exit(1);
console.log('내용 검수 통과');
