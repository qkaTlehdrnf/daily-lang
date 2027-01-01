# 하루한입에서 일할 때

- main에 병합하면 사용자 폰의 앱이 바로 받아 갑니다. **"검수"(qa.yml)가 실패한 PR은 병합하지 않습니다.**
- PR을 열기 전에 `node qa/content.mjs`, `node qa/release.mjs`, `node qa/app.mjs`, `node qa/update.mjs`, `node qa/scenarios.mjs`를 통과시킵니다. 걸렸을 때 하는 일은 [qa/README.md](qa/README.md).
- 단어·발음을 자동으로 만들었으면 뜻과 견줘 읽어 본 뒤에만 `qa/approved.tsv`에 적습니다. 검사를 통과시키려고 한꺼번에 옮기거나 검사를 느슨하게 바꾸지 않습니다.
- 내용이 틀렸다는 신고를 받으면 그것만 고치지 말고, 같은 종류를 잡는 검사를 `qa/`에 더합니다.
- 기능을 더하거나 화면을 바꾸면 **실사용 상황을 먼저 만들어 놓고** 불편한 점을 찾습니다. 코드로 점검하고(`qa/scenarios.mjs`에 상황을 더함), 애매하면 `--shots`로 직접 써 봅니다. 순서는 [qa/README.md](qa/README.md)의 "실사용 검수".
- 원본은 `langs/`입니다. `packs/`의 조합 폴더는 `node scripts/build-langs.mjs` → `node scripts/build-packs.mjs`가 만듭니다.
- 앱 파일을 고치면 `app.js`의 `APP_VERSION`과 `CHANGES`(일곱 언어), `package.json`, `package-lock.json`, `sw.js` 캐시 번호를 같이 올립니다.
