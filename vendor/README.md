# vendor

- `hanzi-writer.min.js` — [Hanzi Writer](https://github.com/chanind/hanzi-writer) 3.7.3, MIT License (`hanzi-writer.LICENSE`)

한자 획순 데이터는 앱 본체가 아니라 중국어 언어팩(`packs/ko-zh/strokes.json`)에 들어 있습니다.
새 단어를 추가해 글자가 늘면 [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) 2.0.1 패키지에서 그 글자의 `strokes`, `medians`를 `strokes.json`에 추가하고 `node scripts/build-packs.mjs`를 실행하세요. 없는 글자는 앱이 CDN에서 찾아 씁니다.
