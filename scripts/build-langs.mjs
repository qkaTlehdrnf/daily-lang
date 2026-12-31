// 언어별 원본(langs/)으로 조합별 언어팩(packs/<아는 언어>-<배우는 언어>/)을 만듭니다.
//
// 조합은 언어 수의 제곱으로 늘어나므로, 사람이 고치는 원본은 언어마다 한 벌만 둡니다. 문장과 뜻에는 번호가 있고
// 모든 언어가 같은 번호를 씁니다. 두 언어를 번호로 이어 붙이면 조합 하나가 됩니다.
//   langs/<언어>/lang.json            이 언어로 쓴 다른 언어 이름(names), 이 언어를 가르치는 과정 정보(course, 없으면 뜻만 제공)
//   langs/<언어>/course/<급수>.tsv    단어 \t 읽기 \t 뜻 번호 \t 대표 예문 번호 \t 추가 예문 번호…   (## 단원 제목 번호 이모지)
//   langs/<언어>/sentence/*.tsv       예문 번호 \t 이 언어로 쓴 예문
//   langs/<언어>/reading/*.tsv        예문 번호 \t 예문 읽기 (병음·가나·로마자)
//   langs/<언어>/meaning/*.tsv        뜻 번호(g…)·단원 제목 번호(t…) \t 이 언어로 쓴 뜻
// 번호는 저장소 전체에서 하나뿐이고 바꾸지 않습니다. 파일은 보기 좋게 나눈 것일 뿐, 어느 파일에 있든 번호로 찾습니다.
// 일본어 예문의 띄어쓰기는 배우는 쪽에서 타일을 나누는 자리라서, 뜻으로 보여 줄 때는 붙입니다.
// 같은 번호는 모든 언어에서 같은 이름의 파일(예: common-1.tsv, zh-hsk1.tsv)에 둡니다. 앱이 급수마다 필요한 파일만 받기 위해서예요.
//
// 만드는 것: ① langs/index.json: 앱이 읽는 언어 목록(파일·크기·git 해시, 급수마다 필요한 파일 이름). 앱은 이것을 보고 두 언어의 파일을 받아 직접 이어 붙입니다.
//            ② packs/<조합>/: v0.25 까지의 앱이 읽는 이어 붙인 파일. 옛 앱이 남아 있는 동안만 같이 만듭니다.
//   node scripts/build-langs.mjs          → 다시 쓰기
//   node scripts/build-langs.mjs --check  → 최신이 아니거나 빠진 번호가 있으면 실패 (CI용)
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { posix } from 'node:path';

const check = process.argv.includes('--check');
const errors = [], warnings = [];
const readLines = p => readFileSync(p, 'utf8').replace(/\r/g, '').split('\n').filter(l => l.trim());
const fail = list => { console.error(list.slice(0, 40).join('\n') + (list.length > 40 ? `\n… 외 ${list.length - 40}개` : '')); process.exit(1); };

const poolOf = new Map();  // 번호 → 파일 이름 (모든 언어가 같아야 함)
// 번호 → 글. 한 언어 안에서 같은 번호가 두 번 나오면 오류
function readTable(dir) {
  const table = new Map();
  if (!existsSync(dir)) return table;
  for (const f of readdirSync(dir).filter(f => f.endsWith('.tsv')).sort()) readLines(`${dir}/${f}`).forEach((l, i) => {
    if (l.startsWith('#')) return;
    const [id, text, ...rest] = l.split('\t');
    const where = `${dir}/${f} ${i + 1}번째 줄`;
    if (!/^[sgt][0-9a-z]+$/.test(id) || !text || !text.trim() || rest.length) errors.push(`${where}: "번호 ⇥ 글" 두 칸이어야 해요: ${l}`);
    else if (table.has(id)) errors.push(`${where}: 번호 ${id} 가 두 번 나와요`);
    else {
      table.set(id, text);
      if (!poolOf.has(id)) poolOf.set(id, f);
      else if (poolOf.get(id) !== f) errors.push(`${where}: 번호 ${id} 는 다른 언어에서 ${poolOf.get(id)} 에 있어요. 같은 이름의 파일에 넣어 주세요`);
    }
  });
  return table;
}
// 급수 파일 → { packHead, sentHead, rows: [{ title, emoji } | { word, reading, gloss, sents }] }
function readCourse(path) {
  const out = { packHead: '', sentHead: '', rows: [] };
  const seen = new Set();
  readLines(path).forEach((l, i) => {
    const where = `${path} ${i + 1}번째 줄`;
    if (l.startsWith('#pack ')) out.packHead = l.slice(6);
    else if (l.startsWith('#sentences ')) out.sentHead = l.slice(11);
    else if (l.startsWith('## ')) {
      const [title, emoji = ''] = l.slice(3).trim().split(/\s+/);
      if (!/^t[0-9a-z]+$/.test(title)) errors.push(`${where}: 단원 제목 번호(t…)가 와야 해요: ${l}`);
      out.rows.push({ title, emoji, where });
    } else if (!l.startsWith('#')) {
      const [word, reading, gloss, ...sents] = l.split('\t');
      if (!word || reading == null || !/^g[0-9a-z]+$/.test(gloss || '') || !sents.length || sents.some(s => !/^s[0-9a-z]+$/.test(s))) { errors.push(`${where}: "단어 ⇥ 읽기 ⇥ 뜻 번호 ⇥ 예문 번호…" 여야 해요: ${l}`); return; }
      if (seen.has(word)) errors.push(`${where}: ${word} 가 같은 급수에 두 번 나와요`);
      seen.add(word);
      out.rows.push({ word, reading, gloss, sents, where });
    }
  });
  return out;
}

const langs = new Map();
for (const id of readdirSync('langs').sort()) {
  const dir = `langs/${id}`;
  if (!existsSync(`${dir}/lang.json`)) continue;
  const meta = JSON.parse(readFileSync(`${dir}/lang.json`, 'utf8'));
  if (meta.id !== id) errors.push(`${dir}/lang.json: id(${meta.id})가 폴더 이름과 달라요`);
  const L = { id, dir, ...meta, meaning: readTable(`${dir}/meaning`), sentence: readTable(`${dir}/sentence`), reading: readTable(`${dir}/reading`) };
  L.levels = meta.course ? meta.course.levelFiles.map(c => ({ ...c, ...readCourse(`${dir}/course/${c.file}`) })) : [];
  langs.set(id, L);
}
if (errors.length) fail(errors);

const outputs = new Map();  // 경로 → 내용
const wanted = new Set();   // 만들어질 팩 폴더
const used = new Set();     // 과정에서 쓰인 번호
const without = new Map();  // 언어 → 아직 다 옮기지 않아 뜻을 보여 줄 수 없는 급수 ["zh/hsk1.tsv", …]
const native = (L, id) => { const t = L.sentence.get(id); return t && L.id === 'ja' ? t.replaceAll(' ', '') : t; };

for (const to of langs.values()) {
  if (!to.course) continue;
  // 배우는 쪽: 과정에 나온 예문과 읽기가 이 언어에 있어야 합니다
  for (const c of to.levels) for (const r of c.rows) {
    for (const id of r.sents || [r.title]) used.add(id);
    if (r.gloss) used.add(r.gloss);
    for (const s of r.sents || []) {
      if (!to.sentence.has(s)) errors.push(`${r.where}: 예문 ${s} 가 ${to.dir}/sentence 에 없어요`);
      if (to.reading.size && !to.reading.has(s)) errors.push(`${r.where}: 예문 ${s} 의 읽기가 ${to.dir}/reading 에 없어요`);
    }
  }
  const { base, levelFiles, order, extraWords, strokes, phrases, exam, ...info } = to.course;
  for (const from of langs.values()) {
    if (from === to) continue;
    const id = `${from.id}-${to.id}`, dir = `packs/${id}`, isBase = from.id === base;
    const courses = [];
    for (const c of to.levels) {
      const ids = c.rows.flatMap(r => (r.title ? [r.title] : [r.gloss, ...r.sents]));
      const missing = ids.filter(i => !(i[0] === 's' ? from.sentence : from.meaning).has(i));
      // 아직 안 옮긴 급수는 이 조합에서 뺍니다. 일부만 옮긴 급수는 실수로 보되, 옮기는 중인 새 언어(lang.json 의 "partial": true)는 봐줍니다
      if (missing.length && (from.partial || missing.length === ids.length)) { without.set(from.id, [...(without.get(from.id) || []), `${to.id}/${c.file}`]); continue; }
      if (missing.length) { errors.push(`${id} ${c.file}: ${from.dir} 에 없는 번호 ${missing.length}개 (${missing.slice(0, 5).join(', ')}…)`); continue; }
      courses.push(c);
      // 첫 줄 설명은 예전 생성기가 쓰던 글을 그대로 둡니다. 한 글자라도 달라지면 git 해시가 바뀌어서 모든 사용자가 팩을 다시 받게 됩니다.
      const src = `packs/${base}-${to.id}/${c.file}`;
      const words = [isBase ? c.packHead : `# ${c.level} · ${from.names[to.id]} (${from.id}) — scripts/build-pairs.mjs 가 ${src} + trans/${to.id}/${from.id}/${c.file} 로 만든 파일입니다. 직접 고치지 마세요.`];
      const more = [isBase ? c.sentHead : `# ${c.level} · extra examples — scripts/build-pairs.mjs 가 만든 파일입니다.`];
      for (const r of c.rows) {
        if (r.title) { words.push(`## ${from.meaning.get(r.title)}${r.emoji ? ` ${r.emoji}` : ''}`); continue; }
        const ex = r.sents.map(s => [to.sentence.get(s), to.reading.get(s) || '', native(from, s)]);
        words.push([r.word, r.reading, from.meaning.get(r.gloss), ...ex[0]].join('\t'));
        for (const e of ex.slice(1)) more.push([r.word, ...e].join('\t'));
      }
      outputs.set(`${dir}/${c.file}`, words.join('\n') + '\n');
      outputs.set(`${dir}/sentences/${c.file}`, more.join('\n') + '\n');
    }
    if (!courses.length) continue;
    if (!from.names[to.id]) errors.push(`${from.dir}/lang.json: names 에 ${to.id} 가 없어요`);
    wanted.add(id);
    // 획순과 보조 단어는 아는 언어와 상관없으니 기준 팩에 한 벌만 두고 같이 씁니다
    const shared = f => f && (isBase ? f : `../${base}-${to.id}/${f}`);
    outputs.set(`${dir}/pack.json`, JSON.stringify({
      id, from: from.id, to: to.id, order, name: from.names[to.id], ...info,
      courses: courses.map(c => ({ level: c.level, file: c.file })),
      sentences: courses.map(c => `sentences/${c.file}`),
      extraWords: shared(extraWords), strokes: shared(strokes), phrases, exam,
      generated: isBase ? undefined : true,
    }, null, 2) + '\n');
  }
}
if (errors.length) fail(errors);
for (const L of langs.values()) {
  const unused = [...L.meaning.keys(), ...L.sentence.keys(), ...L.reading.keys()].filter(i => !used.has(i));
  if (unused.length) warnings.push(`${L.dir}: 어느 과정에서도 안 쓰는 번호 ${unused.length}개 (${unused.slice(0, 5).join(', ')})`);
}
if (warnings.length) console.warn(warnings.join('\n'));

// 앱이 읽는 언어 목록. 조합이 아니라 언어마다 한 칸이라 언어가 늘어도 그만큼만 커집니다
const fileInfo = p => { const buf = readFileSync(p); return [createHash('sha1').update(`blob ${buf.length}\0`).update(buf).digest('hex'), buf.length]; };
const index = { schema: 2, langs: {}, shared: {} };
for (const L of langs.values()) {
  const out = index.langs[L.id] = { names: L.names };
  if (without.has(L.id)) out.without = without.get(L.id);
  if (L.course) {
    const { base, levelFiles, ...info } = L.course;
    // 여러 조합이 같이 쓰는 파일(획순·보조 단어·실전 표현·시험)은 packs/ 에 있습니다
    for (const k of ['extraWords', 'strokes', 'phrases', 'exam']) if (info[k]) {
      info[k] = posix.normalize(`packs/${base}-${L.id}/${info[k]}`);
      index.shared[info[k]] = fileInfo(info[k]);
    }
    out.course = { ...info, courses: L.levels.map(c => ({
      level: c.level, file: c.file, words: c.rows.filter(r => r.word).length, units: c.rows.filter(r => r.title).length,
      pools: [...new Set(c.rows.flatMap(r => (r.title ? [r.title] : [r.gloss, ...r.sents])).map(i => poolOf.get(i)))].sort(),
    })) };
  }
  out.files = {};
  for (const kind of ['course', 'meaning', 'reading', 'sentence']) if (existsSync(`${L.dir}/${kind}`)) for (const f of readdirSync(`${L.dir}/${kind}`).sort()) out.files[`${kind}/${f}`] = fileInfo(`${L.dir}/${kind}/${f}`);
}
outputs.set('langs/index.json', JSON.stringify(index, null, 1).replace(/\[\s+("[0-9a-f]{40}"),\s+(\d+)\s+\]/g, '[$1, $2]') + '\n');

// 이 스크립트가 만드는 종류의 파일 중 이제 필요 없는 것 (strokes.json, extra.txt 같은 공용 파일은 건드리지 않습니다)
const stale = [];
for (const d of readdirSync('packs', { withFileTypes: true }).filter(d => d.isDirectory() && existsSync(`packs/${d.name}/pack.json`))) {
  for (const sub of ['', 'sentences/']) {
    const dir = `packs/${d.name}/${sub}`;
    if (existsSync(dir)) for (const f of readdirSync(dir)) if ((f.endsWith('.tsv') || f === 'pack.json') && !outputs.has(dir + f)) stale.push(dir + f);
  }
}
if (check) {
  const bad = [...outputs].filter(([p, t]) => !existsSync(p) || readFileSync(p, 'utf8') !== t).map(([p]) => p).concat(stale);
  if (bad.length) fail([`언어팩이 langs/ 와 달라요 (${bad.length}개): ${bad.slice(0, 10).join(', ')}`, 'packs/ 는 직접 고치지 말고 langs/ 를 고친 뒤 node scripts/build-langs.mjs 를 실행해 주세요.']);
  console.log(`언어 ${langs.size}개, 언어팩 ${wanted.size}개 최신`);
} else {
  for (const p of stale) rmSync(p);
  for (const [p, t] of outputs) { mkdirSync(p.slice(0, p.lastIndexOf('/')), { recursive: true }); writeFileSync(p, t); }
  console.log(`언어 ${langs.size}개 → 언어팩 ${wanted.size}개: ${[...wanted].join(', ')}`);
}
