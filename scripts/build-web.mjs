// 앱에 넣을 웹 파일을 www/ 로 모읍니다. (웹 버전은 저장소 루트를 그대로 GitHub Pages로 씁니다.)
// www/bundle.json 에는 커밋과 각 파일의 git 해시를 적어 둡니다. 앱은 이걸로 GitHub의 최신 파일과 비교해
// 바뀐 파일만 내려받습니다(native.js 의 liveUpdate).
import { cpSync, rmSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';

// 언어 데이터(langs/의 단어·예문, packs/의 획순 등)는 넣지 않습니다. 사용자가 앱에서 고른 언어만 내려받아요. 목록만 넣어 둡니다.
const files = ['index.html', 'style.css', 'app.js', 'native.js', 'sw.js', 'manifest.webmanifest', 'icons', 'vendor', 'langs/index.json', 'packs/index.json'];
rmSync('www', { recursive: true, force: true });
mkdirSync('www/packs', { recursive: true });
mkdirSync('www/langs', { recursive: true });
for (const f of files) cpSync(f, `www/${f}`, { recursive: true });

const blobSha = buf => createHash('sha1').update(`blob ${buf.length}\0`).update(buf).digest('hex');
const hashes = {};
const walk = p => {
  if (statSync(p).isDirectory()) { for (const c of readdirSync(p)) walk(`${p}/${c}`); return; }
  hashes[p] = blobSha(readFileSync(p));
};
files.forEach(walk);
let commit = process.env.GITHUB_SHA || '';
if (!commit) { try { commit = execSync('git rev-parse HEAD').toString().trim(); } catch (e) {} }
writeFileSync('www/bundle.json', JSON.stringify({ commit, files: hashes }));
console.log(`www/ 준비 완료 (파일 ${Object.keys(hashes).length}개, ${commit.slice(0, 7)})`);
