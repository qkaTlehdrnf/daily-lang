// 하루한입 배포 검수: 버전 번호가 서로 맞는지, 앱을 고쳤으면 버전과 캐시 번호를 올렸는지 봅니다. (설명은 qa/README.md)
//   node qa/release.mjs               → origin/main 과 갈라진 곳과 견줌
//   QA_BASE=HEAD^1 node qa/release.mjs → 견줄 커밋을 직접 정함 (빈칸이면 견주지 않음)
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });
const bad = [], read = p => readFileSync(p, 'utf8');
const versionOf = s => /^const APP_VERSION = '([^']+)'/m.exec(s)?.[1], cacheOf = s => Number(/const CACHE = 'daily-lang-v(\d+)'/.exec(s)?.[1]);
const app = read('app.js'), version = versionOf(app), cache = cacheOf(read('sw.js'));

if (!version) bad.push('app.js에서 APP_VERSION을 찾지 못했어요');
if (!cache) bad.push('sw.js에서 캐시 번호를 찾지 못했어요');
const pkg = JSON.parse(read('package.json')), lock = JSON.parse(read('package-lock.json'));
for (const [name, v] of [['package.json', pkg.version], ['package-lock.json', lock.version], ['package-lock.json packages[""]', lock.packages[''].version]]) {
  if (v !== version) bad.push(`${name}의 버전 ${v} 이 app.js의 ${version} 과 달라요`);
}
const block = /^const CHANGES = (\[[\s\S]*?^\]);/m.exec(app)?.[1];
const changes = block ? Function(`return ${block}`)() : [];
if (changes[0]?.[0] !== version) bad.push(`CHANGES 맨 윗줄이 ${version} 이 아니라 ${changes[0]?.[0]} 예요 (업데이트 완료 팝업에 나올 말)`);
const LANG = ['한국어', '영어', '일본어', '프랑스어', '독일어', '스페인어', '중국어'];
LANG.forEach((l, i) => { if (!changes[0]?.[i + 1]?.trim()) bad.push(`CHANGES 맨 윗줄에 ${l} 설명이 없어요`); });
if (new Set(changes.map(c => c[0])).size !== changes.length) bad.push('CHANGES에 같은 버전이 두 번 있어요');

let base = process.env.QA_BASE;
if (base === undefined) { try { base = git('merge-base', 'HEAD', 'origin/main').trim(); } catch (e) { base = ''; } }
if (base) {
  // 언어 데이터만 고친 것은 앱이 파일마다 견줘 스스로 받으므로 버전을 안 올려도 됩니다
  const changed = git('diff', '--name-only', base).split('\n').filter(f => /^(index\.html|style\.css|app\.js|native\.js|manifest\.webmanifest|(icons|vendor)\/.*)$/.test(f));
  if (changed.length) {
    const v0 = versionOf(git('show', `${base}:app.js`)), c0 = cacheOf(git('show', `${base}:sw.js`));
    const num = v => v.split('.').map(Number), [a, b] = [num(version), num(v0)], i = a.findIndex((n, j) => n !== b[j]);
    if (i < 0 || a[i] < b[i]) bad.push(`앱 파일(${changed.join(', ')})을 고쳤는데 APP_VERSION ${version} 이 앞 버전 ${v0} 보다 크지 않아요`);
    if (!(cache > c0)) bad.push(`앱 파일(${changed.join(', ')})을 고쳤는데 sw.js 캐시 번호 v${cache} 가 앞의 v${c0} 보다 크지 않아요`);
  }
}
if (bad.length) { console.error(bad.map(b => `✗ ${b}`).join('\n')); process.exit(1); }
console.log(`배포 검수 통과: v${version}, 캐시 v${cache}${base ? `, ${git('rev-parse', '--short', base).trim()} 과 견줌` : ''}`);
