// 다른 언어 화자용 언어팩(packs/<from>-<to>/)을 만듭니다. 예: en-ja = 영어를 쓰는 사람이 배우는 일본어.
//
// 배울 언어 쪽 데이터(단어, 읽기, 예문)는 한국어 화자용 팩 packs/ko-<to>/ 하나만 직접 고치고,
// 다른 언어 화자에게 필요한 "뜻"만 번역 파일 trans/<to>/<from>/<급수>.tsv 에 적습니다.
// 이 스크립트가 둘을 합쳐 packs/<from>-<to>/ 를 만들어서, 단어를 고칠 곳이 한 군데로 유지됩니다.
// 한국어를 배우는 팩은 한국어 화자용이 있을 수 없으니 영어 화자용 packs/en-ko/ 가 원본입니다(번역은 trans/ko/<from>/).
//
// 번역 파일 형식 (한국어 팩의 같은 급수 파일과 같은 순서):
//   ## 단원 제목            ← 단원 제목 번역 (이모지는 한국어 팩 것을 그대로 붙입니다)
//   단어 \t 뜻 \t 대표 예문 뜻 \t 추가 예문 뜻 …   ← 단어는 한국어 팩과 똑같이, 예문 뜻은 예문 순서대로
//   예문 뜻 칸에 ^ 만 쓰면 같은 팩 어딘가에서 이미 옮긴 똑같은 예문의 뜻을 가져옵니다(겹치는 예문이 많아서).
//
// 한자 획순(strokes.json)과 중국어 추가 어휘(extra.txt)는 언어와 상관없으니 ko-zh 것을 같이 씁니다(앱도 한 번만 받음).
//   node scripts/build-pairs.mjs          → packs/<from>-<to>/ 다시 쓰기
//   node scripts/build-pairs.mjs --check  → 최신이 아니거나 번역이 어긋나면 실패 (CI용)
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';

// 각 언어로 쓴 언어 이름 (팩 이름으로 씁니다)
const NAMES = {
  en: { zh: 'Chinese', en: 'English', ja: 'Japanese', fr: 'French', de: 'German', es: 'Spanish', ko: 'Korean' },
  ja: { zh: '中国語', en: '英語', ja: '日本語', fr: 'フランス語', de: 'ドイツ語', es: 'スペイン語', ko: '韓国語' },
  fr: { zh: 'chinois', en: 'anglais', ja: 'japonais', fr: 'français', de: 'allemand', es: 'espagnol', ko: 'coréen' },
  de: { zh: 'Chinesisch', en: 'Englisch', ja: 'Japanisch', fr: 'Französisch', de: 'Deutsch', es: 'Spanisch', ko: 'Koreanisch' },
  es: { zh: 'chino', en: 'inglés', ja: 'japonés', fr: 'francés', de: 'alemán', es: 'español', ko: 'coreano' },
  zh: { zh: '中文', en: '英语', ja: '日语', fr: '法语', de: '德语', es: '西班牙语', ko: '韩语' },
};
const check = process.argv.includes('--check');
const lines = t => t.replace(/\r/g, '').split('\n');
const emojiOf = title => { const last = title.trim().split(/\s+/).pop(); return /\p{L}|\p{N}/u.test(last) ? '' : last; };
const errors = [];
const outputs = new Map();  // 경로 → 내용
const wanted = new Set();   // 만들어질 팩 폴더

if (existsSync('trans')) for (const to of readdirSync('trans').sort()) {
  const base = to === 'ko' ? 'en' : 'ko';  // 원본 팩을 쓰는 사람의 언어
  const srcId = `${base}-${to}`, srcDir = `packs/${srcId}`;
  if (!existsSync(`${srcDir}/pack.json`)) { errors.push(`trans/${to}: ${srcDir} 가 없어요`); continue; }
  const src = JSON.parse(readFileSync(`${srcDir}/pack.json`, 'utf8'));
  // 추가 예문: 단어 → [줄, …] (급수 파일 이름별)
  const extras = new Map();
  for (const f of src.sentences || []) {
    const m = new Map();
    for (const l of lines(readFileSync(`${srcDir}/${f}`, 'utf8'))) {
      if (!l.trim() || l.startsWith('#')) continue;
      const cols = l.split('\t');
      if (!m.has(cols[0])) m.set(cols[0], []);
      m.get(cols[0]).push(cols);
    }
    extras.set(f, m);
  }
  for (const from of readdirSync(`trans/${to}`).sort()) {
    if (from === to || from === base) continue;
    const id = `${from}-${to}`, dir = `packs/${id}`, tdir = `trans/${to}/${from}`;
    const courses = src.courses.filter(c => existsSync(`${tdir}/${c.file}`));
    if (!courses.length) continue;
    wanted.add(id);
    const sentOut = new Map();
    const known = new Map();  // 예문 → 옮긴 뜻 (^ 칸 채우기)
    const refs = [];          // [줄 배열, 칸 번호, 예문, 위치]
    const cell = (row, i, sentence, value, where) => {
      if (value.trim() === '^') refs.push([row, i, sentence, where]);
      else { row[i] = value; if (!known.has(sentence)) known.set(sentence, value); }
    };
    for (const c of courses) {
      const level = c.file.replace(/\.tsv$/, '');
      const sentFile = (src.sentences || []).find(f => f.endsWith(`/${level}.tsv`));
      const ex = (sentFile && extras.get(sentFile)) || new Map();
      const tr = lines(readFileSync(`${tdir}/${c.file}`, 'utf8')).filter(l => l.trim() && !l.startsWith('# '));
      const srcLines = lines(readFileSync(`${srcDir}/${c.file}`, 'utf8')).filter(l => l.trim());
      const out = [[`# ${c.level} · ${NAMES[from] ? NAMES[from][to] : to} (${from}) — scripts/build-pairs.mjs 가 ${srcDir}/${c.file} + ${tdir}/${c.file} 로 만든 파일입니다. 직접 고치지 마세요.`]];
      const sOut = [];
      let k = 0;
      for (const l of srcLines) {
        if (l.startsWith('# ')) continue;
        const t = tr[k++];
        const where = `${tdir}/${c.file} ${k}번째 줄`;
        if (t == null) { errors.push(`${where}: 번역이 모자라요 (${l.split('\t')[0]})`); break; }
        if (l.startsWith('## ')) {
          if (!t.startsWith('## ')) { errors.push(`${where}: 단원 제목(${l})이 와야 해요: ${t}`); break; }
          const e = emojiOf(l);
          out.push([`## ${t.slice(3).trim()}${e ? ` ${e}` : ''}`]);
          continue;
        }
        const cols = l.split('\t');
        const [word, reading = '', , sent = '', sentReading = ''] = cols;
        const tc = t.split('\t');
        if (tc[0] !== word) { errors.push(`${where}: 단어가 달라요 (팩: ${word}, 번역: ${tc[0]})`); break; }
        const more = ex.get(word) || [];
        const need = 2 + (sent ? 1 : 0) + more.length;
        if (tc.length !== need || tc.slice(1).some(x => !x.trim())) { errors.push(`${where}: ${word} 칸이 ${need}개여야 해요 (뜻 + 예문 ${need - 2}개), 지금 ${tc.length}개`); continue; }
        if (tc[1].trim() === '^') { errors.push(`${where}: 단어 뜻에는 ^ 를 쓸 수 없어요`); continue; }
        const row = [word, reading, tc[1], sent, sentReading, ''];
        if (sent) cell(row, 5, sent, tc[2], where);
        out.push(row);
        more.forEach((m, i) => { const r = [m[0], m[1], m[2] || '', '']; cell(r, 3, m[1], tc[(sent ? 3 : 2) + i], where); sOut.push(r); });
      }
      if (tr.length > k) errors.push(`${tdir}/${c.file}: 번역이 ${tr.length - k}줄 남아요`);
      outputs.set(`${dir}/${c.file}`, out);
      if (sentFile) sentOut.set(sentFile, [[`# ${c.level} · extra examples — scripts/build-pairs.mjs 가 만든 파일입니다.`], ...sOut]);
    }
    for (const [row, i, sentence, where] of refs) {
      if (known.has(sentence)) row[i] = known.get(sentence);
      else errors.push(`${where}: ^ 로 가져올 예문 뜻이 없어요 (${sentence})`);
    }
    const toText = rows => rows.map(r => r.join('\t')).join('\n') + '\n';
    for (const c of courses) outputs.set(`${dir}/${c.file}`, toText(outputs.get(`${dir}/${c.file}`)));
    for (const [f, rows] of sentOut) outputs.set(`${dir}/${f}`, toText(rows));
    const meta = {
      ...src, id, from, to,
      name: (NAMES[from] && NAMES[from][to]) || src.nativeName,
      courses: courses.map(c => ({ level: c.level, file: c.file })),
      sentences: (src.sentences || []).filter(f => sentOut.has(f)),
    };
    // 언어와 상관없는 파일은 한국어 팩 것을 같이 씁니다
    if (src.extraWords) meta.extraWords = `../${srcId}/${src.extraWords}`;
    if (src.strokes) meta.strokes = `../${srcId}/${src.strokes}`;
    meta.generated = true;
    outputs.set(`${dir}/pack.json`, JSON.stringify(meta, null, 2) + '\n');
  }
}

if (errors.length) { console.error(errors.slice(0, 40).join('\n') + (errors.length > 40 ? `\n… 외 ${errors.length - 40}개` : '')); process.exit(1); }
// 지금 있는 생성 팩 중 번역이 사라진 것은 지웁니다
const stale = readdirSync('packs', { withFileTypes: true }).filter(d => d.isDirectory() && !wanted.has(d.name) && existsSync(`packs/${d.name}/pack.json`) && JSON.parse(readFileSync(`packs/${d.name}/pack.json`, 'utf8')).generated).map(d => d.name);
if (check) {
  const bad = [...outputs].filter(([p, t]) => !existsSync(p) || readFileSync(p, 'utf8') !== t).map(([p]) => p).concat(stale.map(s => `packs/${s}`));
  if (bad.length) { console.error(`생성 언어팩이 최신이 아니에요: ${bad.slice(0, 10).join(', ')}\nnode scripts/build-pairs.mjs 를 실행해 주세요.`); process.exit(1); }
  console.log(`생성 언어팩 ${wanted.size}개 최신`);
} else {
  for (const s of stale) rmSync(`packs/${s}`, { recursive: true, force: true });
  for (const id of wanted) rmSync(`packs/${id}`, { recursive: true, force: true });
  for (const [p, t] of outputs) { mkdirSync(p.slice(0, p.lastIndexOf('/')), { recursive: true }); writeFileSync(p, t); }
  console.log(`생성 언어팩 ${wanted.size}개: ${[...wanted].join(', ') || '없음'}`);
}
