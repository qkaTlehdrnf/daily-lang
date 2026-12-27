// 언어팩 목록(packs/index.json)을 만듭니다.
// 언어팩 = "학습자 언어 → 배우는 언어" 한 쌍 (예: ko-zh = 한국어 화자가 배우는 중국어).
// 각 팩 폴더의 pack.json(직접 쓰는 설명)을 읽어 파일 목록, 크기, git 해시, 단어 수를 붙입니다.
// 앱은 이 목록을 보고 사용자가 고른 팩만 내려받고, 해시가 바뀐 파일만 다시 받습니다.
//   node scripts/build-packs.mjs          → packs/index.json 다시 쓰기
//   node scripts/build-packs.mjs --check  → 최신이 아니면 실패 (CI용)
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { posix } from 'node:path';

const blobSha = buf => createHash('sha1').update(`blob ${buf.length}\0`).update(buf).digest('hex');
const packs = [];
for (const dir of readdirSync('packs', { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort()) {
  const metaPath = `packs/${dir}/pack.json`;
  if (!existsSync(metaPath)) continue;
  const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
  if (meta.id !== dir) throw new Error(`${metaPath}: id(${meta.id})가 폴더 이름과 달라요`);
  // ../ko-zh/strokes.json 처럼 다른 팩의 파일을 같이 쓸 수도 있습니다(앱은 경로가 같으면 한 번만 받음)
  const p = f => posix.normalize(`packs/${dir}/${f}`);
  const out = { ...meta };
  out.courses = meta.courses.map(c => ({ ...c, file: p(c.file) }));
  out.sentences = (meta.sentences || []).map(p);
  if (meta.extraWords) out.extraWords = p(meta.extraWords);
  if (meta.strokes) out.strokes = p(meta.strokes);
  if (meta.phrases) out.phrases = p(meta.phrases);
  if (meta.exam) out.exam = p(meta.exam);
  const list = [...out.courses.map(c => c.file), ...out.sentences, out.extraWords, out.strokes, out.phrases, out.exam].filter(Boolean);
  out.files = {};
  let size = 0, words = 0, units = 0, sentences = 0;
  for (const f of list) {
    const buf = readFileSync(f);
    out.files[f] = { sha: blobSha(buf), size: buf.length };
    size += buf.length;
  }
  for (const c of out.courses) {
    for (const line of readFileSync(c.file, 'utf8').split('\n')) {
      if (line.startsWith('## ')) units++;
      else if (line.trim() && !line.startsWith('#')) { words++; sentences++; }
    }
  }
  for (const f of out.sentences) sentences += readFileSync(f, 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).length;
  Object.assign(out, { words, units, sentenceCount: sentences, size });
  packs.push(out);
}
packs.sort((a, b) => (a.order || 99) - (b.order || 99) || a.id.localeCompare(b.id));
const json = JSON.stringify({ schema: 1, packs }, null, 1) + '\n';
if (process.argv.includes('--check')) {
  const cur = existsSync('packs/index.json') ? readFileSync('packs/index.json', 'utf8') : '';
  if (cur !== json) { console.error('packs/index.json 이 최신이 아니에요. node scripts/build-packs.mjs 를 실행해 주세요.'); process.exit(1); }
  console.log('packs/index.json 최신');
} else {
  writeFileSync('packs/index.json', json);
  console.log(packs.map(x => `${x.id}: 단어 ${x.words}, 단원 ${x.units}, 예문 ${x.sentenceCount}, ${(x.size / 1024).toFixed(0)}KB`).join('\n'));
}
