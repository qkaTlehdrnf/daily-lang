// 앱에 넣을 웹 파일을 www/ 로 모읍니다. (웹 버전은 저장소 루트를 그대로 GitHub Pages로 씁니다.)
import { cpSync, rmSync, mkdirSync } from 'node:fs';

const files = ['index.html', 'style.css', 'app.js', 'native.js', 'sw.js', 'manifest.webmanifest', 'icons', 'languages', 'vendor'];
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of files) cpSync(f, `www/${f}`, { recursive: true });
console.log('www/ 준비 완료');
