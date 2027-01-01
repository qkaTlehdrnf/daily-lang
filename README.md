# 하루한입 (daily-lang)

매일 5분, 게임처럼 조금씩 새 언어를 배우는 설치형 웹앱입니다. 한국어·영어·중국어·일본어·프랑스어·독일어·스페인어 7개 언어를 서로 배울 수 있습니다(42개 조합 모두, 앱 화면도 7개 언어).

| 언어팩 | 범위 | 단어 | 크기 |
| --- | --- | --- | --- |
| 🇨🇳 중국어 (`ko-zh`) | HSK 1~4급 + 4+, 491단원 | 4,551 | 1.2MB (한자 획순 6.1MB는 선택) |
| 🇺🇸 영어 (`ko-en`) | CEFR A1~B2 + B2+, 511단원 | 4,711 | 777KB |
| 🇯🇵 일본어 (`ko-ja`) | JLPT N5~N3 + N3+, 500단원 | 4,606 | 1.3MB |
| 🇫🇷 프랑스어 (`ko-fr`) | CEFR A1~B2 + B2+, 498단원 | 4,535 | 795KB |
| 🇩🇪 독일어 (`ko-de`) | CEFR A1~B2 + B2+, 492단원 | 4,526 | 815KB |
| 🇪🇸 스페인어 (`ko-es`) | CEFR A1~B2 + B2+, 486단원 | 4,477 | 785KB |
| 🇰🇷 한국어 (`en-ko` 등) | A1~B2 + B2+, 503단원 | 4,701 | 1.0MB |

다른 언어 화자용(`en-zh`, `zh-en`, `ja-fr` 등)은 위 팩과 단어·예문·단원이 같고, 뜻과 예문 번역만 그 언어입니다. 처음 켤 때 "내가 쓰는 언어"를 고르면 그 언어로 된 팩과 화면이 나옵니다. 한국어 팩은 영어 화자용 `en-ko`가 원본이고 나머지 다섯 언어 화자용은 번역으로 만듭니다.

**앱에는 언어 데이터가 들어 있지 않습니다.** 처음 켜면 "무엇을 배울까요?"에서 배우고 싶은 언어만 골라 내려받고, 나중에 설정 → 배울 언어에서 더 받거나 지울 수 있습니다(지워도 학습 기록은 남아서 다시 받으면 이어집니다). 받아 둔 언어끼리는 홈 왼쪽 위 국기를 눌러 바로 바꿉니다. 새 언어나 급수는 데이터 파일만 추가하면 붙습니다.

**바로 쓰기:** https://qkatlehdrnf.github.io/daily-lang/

## 핸드폰에 설치하기

### 안드로이드 앱 (APK)

1. 핸드폰으로 [최신 릴리스](https://github.com/qkaTlehdrnf/daily-lang/releases/latest)를 열고 `daily-lang-v….apk`를 내려받는다.
2. 파일을 열면 "출처를 알 수 없는 앱" 설치 허용을 물어본다. 이번 한 번만 허용하고 설치한다.
3. 앱 서랍에 생긴 **하루한입**을 연다.

앱은 스토어를 거치지 않고 GitHub에서 바로 받습니다. 설치는 한 번만 하면 되고, 그 뒤 새 버전은 GitHub 페이지를 거치지 않고 앱 안에서 바뀐 파일만 받아 바로 적용합니다.

### 아이폰이나 다른 기기 (웹 앱)

- **아이폰 (Safari):** https://qkatlehdrnf.github.io/daily-lang/ 을 Safari로 연다 → 공유 버튼 → "홈 화면에 추가"
- **안드로이드 Chrome:** 같은 주소를 열고 메뉴(⋮) → "앱 설치"

발음이 안 나오면 휴대폰 설정의 "텍스트 음성 변환(TTS)"에서 배우는 언어의 음성을 내려받아 주세요.

## 업데이트되는 방식

앱은 이 오픈소스 저장소를 직접 보고 스스로 업데이트합니다.

| 무엇이 바뀌었나 | 어떻게 반영되나 |
| --- | --- |
| **단어·예문·단원·새 언어** (`langs/` 폴더) | `main`에 합쳐지면 앱이 다음에 열릴 때 언어 목록(`langs/index.json`)을 받아, 사용자가 받아 둔 언어의 파일 중 **git 해시가 바뀐 파일만** 다시 받는다. 받지 않은 언어는 건드리지 않는다. 인터넷이 없으면 기기에 저장해 둔 데이터를 쓴다 |
| **앱 화면·기능** (`app.js` 등) | `main`에 푸시하면 앱이 GitHub의 파일 목록(git 해시)을 자기 `bundle.json`과 비교해 **바뀐 파일만** 내려받는다. 해시를 확인한 뒤 앱 저장공간에 넣고 배너를 눌러 바로 적용한다(다음에 켤 때도 적용). APK를 다시 설치할 필요 없음. GitHub API가 막히면(IP당 1시간 60회) `v버전` 태그의 raw 파일로 대신 받는다 |
| **새 기기 기능** (Capacitor 플러그인 추가 등) | 플러그인이 있을 때만 그 기능을 켜고(`native.js`의 `hasNotify`, `hasDrive`처럼) `nativeMin`은 올리지 않는다. 옛 APK도 나머지 업데이트는 앱 안에서 계속 받고, 그 기능을 쓰고 싶을 때만 설정 화면의 버튼으로 새 APK를 받아 설치한다. 새 코드가 옛 APK에서 아예 돌지 않을 때만 `package.json`의 `nativeMin`을 올린다 |
| **웹 버전** | `main`에 푸시하면 GitHub Pages가 1~2분 안에 다시 배포한다 |

설정 화면의 "지금 업데이트 확인" 버튼으로 바로 확인할 수도 있습니다.

### APK 서명 키

같은 키로 서명해야 덮어 설치가 됩니다. 기본으로는 저장소에 든 공개 키(`android/app/daily-lang-public.keystore`, 비밀번호 `daily-lang`)로 서명합니다. 누구나 같은 키로 서명할 수 있으니 **APK는 이 저장소의 Releases에서만 받으세요.** Play 스토어에 올리거나 키를 따로 관리하려면 저장소 Settings → Secrets에 `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`를 넣으면 그 키를 씁니다(키를 바꾸면 한 번은 지우고 새로 설치해야 함).

## 학습 기록 동기화 (구글 드라이브 · OneDrive)

안드로이드 앱의 설정 → **클라우드 동기화**에서 구글 드라이브나 OneDrive 중 하나를 연결하면, 학습 기록 전체를 그 클라우드의 **이 앱 전용 폴더**에 `daily-lang-progress.json` 하나로 저장합니다. 같은 계정으로 연결한 기기끼리는 모두 이 파일을 받아 합치고 다시 올려서 같은 기록이 됩니다.

| | 구글 드라이브 | OneDrive |
| --- | --- | --- |
| 저장 위치 | 숨은 앱 폴더(`appDataFolder`), 드라이브 목록에 안 보임. 드라이브 설정 → 앱 관리에서 지울 수 있음 | `앱/하루한입` 폴더(`approot`) |
| 권한 | `drive.appdata` 하나 | `Files.ReadWrite.AppFolder`, `offline_access` |
| 로그인 | 폰의 구글 계정으로 Play 서비스 Authorization API (`android/.../DriveAuthPlugin.java`). 토큰은 저장하지 않고 동기화마다 받음 | 브라우저에서 마이크로소프트 로그인(PKCE) → `io.github.qkatlehdrnf.dailylang://auth`로 앱이 다시 열림. 갱신 토큰은 이 기기에만 저장 |

- **언제**: 앱을 켤 때, 30분 넘게 내려 뒀다 다시 열 때, 공부하고 20초쯤 지났을 때, 공부 중 앱을 내릴 때, "지금 동기화" 버튼. 레슨 도중에는 기록을 바꾸지 않고 끝난 뒤에 합칩니다.
- **합치는 방법**(`mergeStates`, 어느 기기가 먼저 올렸는지 몰라도 결과가 같게): 단어마다 더 많이 연습한 쪽(같으면 더 최근), 레슨 별·횟수와 60초 퀴즈 최고점은 큰 쪽, 날짜별 XP는 큰 쪽, 연속 학습은 두 기간이 이어지면 붙임. 소리·알림 같은 설정은 기기마다 따로 둡니다. 공부 기록이 없는 새 기기는 클라우드의 기록(설정 포함)을 그대로 받습니다. "학습 기록 초기화"를 하면 그 시각(`epoch`)이 기록돼 다른 기기에도 초기화가 퍼집니다.
- 웹 버전은 아직 지원하지 않습니다(내보내기·가져오기 사용).

### 구글 클라우드 설정 (저장소 주인이 한 번만)

구글은 등록된 앱에만 드라이브 권한을 줍니다. [Google Cloud 콘솔](https://console.cloud.google.com/)에서:

1. 새 프로젝트를 만들고 **API 및 서비스 → 라이브러리**에서 **Google Drive API**를 사용 설정.
2. **OAuth 동의 화면**(Google 인증 플랫폼): 사용자 유형 **외부**, 앱 이름 "하루한입", 데이터 액세스(범위)에 `.../auth/drive.appdata` 추가. 게시 상태가 **테스트**면 **테스트 사용자**에 쓸 구글 계정을 넣어야 합니다(최대 100명). 누구나 쓰게 하려면 **앱 게시**(`drive.appdata`는 민감하지 않은 범위).
3. **사용자 인증 정보 → OAuth 클라이언트 ID 만들기 → Android**: 패키지 이름 `io.github.qkatlehdrnf.dailylang`, SHA-1 `71:3E:72:7F:BD:27:20:FE:67:7A:82:D4:88:65:CA:E6:9B:1B:9F:D4` (저장소의 공개 서명 키. 저장소 비밀값으로 다른 키를 쓰면 `keytool -list -v -keystore <키>`로 나온 SHA-1).

코드에 넣을 값은 없습니다. 패키지 이름과 서명 키로 앱을 알아봅니다.

### 마이크로소프트(OneDrive) 앱 등록 (저장소 주인이 한 번만)

[Microsoft Entra 관리 센터](https://entra.microsoft.com/) 또는 Azure Portal → **앱 등록 → 새 등록**:

1. 이름 "하루한입", 지원되는 계정 유형 **모든 조직 디렉터리의 계정 및 개인 Microsoft 계정**.
2. 리디렉션 URI: 플랫폼 **공용 클라이언트/네이티브(모바일 및 데스크톱)**, 값 `io.github.qkatlehdrnf.dailylang://auth`.
3. **API 사용 권한**에 Microsoft Graph 위임 권한 `Files.ReadWrite.AppFolder`, `offline_access` 추가(관리자 동의 필요 없음).
4. 개요의 **애플리케이션(클라이언트) ID**를 `app.js`의 `MS_CLIENT_ID`에 넣습니다. 비밀값이 아니라 공개돼도 되는 값입니다. 비어 있으면 설정에서 OneDrive 버튼이 꺼져 있습니다.

## 언어팩 구조

언어팩은 **"학습자 언어 → 배우는 언어"** 한 쌍입니다. 폴더 이름이 `<학습자>-<배우는 언어>` 이고(예: `ko-ja` = 한국어 화자가 배우는 일본어), `ja-ko`(일본어 화자가 배우는 한국어)처럼 반대 방향도 같은 방식입니다. 앱은 "내가 쓰는 언어"와 `from`이 같은 팩만 보여 주고, 화면 글자도 그 언어로 바꿉니다(번역은 `app.js`의 `UI_TEXT`. 번역이 없는 언어는 영어로 나옵니다).

- 저장소에는 조합이 아니라 언어마다 한 벌(`langs/<언어>/`)만 두고, 앱이 두 언어의 파일을 받아 문장 번호로 이어 붙입니다(`app.js`의 `joinPack`). 같은 언어를 쓰는 사람이 두 번째 언어를 받을 때는 이미 있는 파일을 다시 받지 않습니다.
- 앱 본체(APK, 웹)에는 언어 목록 `langs/index.json`만 들어 있습니다(`packs/index.json`은 업데이트 직후 새 목록을 못 받았을 때의 대비용).
- 고른 언어팩은 GitHub(앱) 또는 GitHub Pages(웹)에서 받아 기기의 IndexedDB에 저장합니다. 받는 동안 진행률이 보입니다.
- 한자 획순(`strokes.json`)은 중국어 팩의 대부분을 차지해서 팩과 함께 받지 않습니다. 설정의 "한자 쓰기 연습 (선택)"이나 "쓰고 말하기" 레슨에서 원하는 사람만 받고, 그것만 지울 수도 있습니다. 받지 않으면 한자 쓰기 문제 자리에 다른 문제가 나옵니다.
- 학습 기록은 언어팩마다 따로 저장됩니다(`langs['ko-zh']` 등). 연속 학습일과 XP는 모든 언어 합산입니다.
- v0.25까지 받아 둔 조합별 파일(`packs/<조합>/`)은 그대로 쓰다가, 인터넷이 되면 뒤에서 `langs/` 파일로 바꾸고 옛 파일을 지웁니다. 학습 기록은 단어로 저장돼서 바뀌지 않습니다.

문자 체계(`script`)마다 문제가 조금씩 다르게 만들어집니다.

| script | 언어 | 읽기 열 | 직접 쓰기 문제 | 문장 조립 타일 |
| --- | --- | --- | --- | --- |
| `hanzi` | 중국어 | 병음 | 병음 입력(ni3 → nǐ 자동 변환), 한자 획순 쓰기, 성조 문제 | 아는 단어 중 가장 긴 것부터 |
| `kana` | 일본어 | 히라가나 | 히라가나 입력. 로마자로 치면 바로 가나로 바뀜(taberu → たべる, kitte → きって, nn → ん). 가타카나 단어도 히라가나로 쳐도 정답 | 예문에서 띄어 쓴 곳(화면에는 붙여서 보여 줌) |
| `latin` | 영어·프랑스어·독일어·스페인어 | 발음기호(IPA) | 철자 입력. 대소문자 무시, 악센트를 빼도 정답(악센트까지 알려 줌), 독일어는 ae·oe·ue·ss도 정답, 관사 없이 써도 정답(관사까지 알려 줌) | 띄어쓰기 |
| `hangul` | 한국어 | 로마자(소리대로) | 한글이나 로마자 입력, 띄어쓰기 무시 | 띄어쓰기(어절) |

명사는 관사와 함께 외우도록 단어에 관사를 붙였습니다(`der Bahnhof`, `la gare`, `el tren`). 문장 속에서 단어를 찾을 때(빈칸, 문장 속 뜻)는 관사를 뗀 형태로 찾습니다. 한국어는 조사와 어미가 붙은 꼴(학교에서, 더워요)도 같은 단어로 찾고, 빈칸 문제는 단어가 그대로 나오는 문장에서만 냅니다(`app.js`의 `koFind`).

## 앱 구성

- **학습 경로:** 단원마다 레슨 6개. 새 단어 1·2 → 소리와 성조 → 쓰고 말하기 → 문장 만들기 → 단원 마무리. 앞 레슨을 끝내야 다음이 열립니다.
- **단어마다 예문 여러 개:** 단어 파일의 대표 예문에 더해 `packs/<팩>/sentences/`의 추가 예문(중국어는 단어당 2개, 다른 언어는 1개), 다른 단어 예문 중 그 단어가 쓰인 문장까지 모아 단어당 최대 8개를 보여 줍니다. 새 단어 카드와 단어장에서 ‹ › 로 넘겨 보고, 문장 문제는 매번 다른 예문으로 나옵니다.
- **문제 유형 23가지:** 같은 단어를 여러 방향으로 묻습니다. 문제 위쪽에 어느 방향인지(예: "한국어 → 중국어") 작게 표시됩니다.
  - 고르기: 중국어 → 뜻, 한국어 → 중국어, 듣고 중국어 고르기, 듣고 뜻 고르기, 병음 → 한자, 한국어 → 병음, 성조가 맞는 병음 고르기, 듣고 몇 성인지 고르기, O/X(뜻이 맞나요?)
  - 문장: 문장 속 단어 뜻(문장에 표시한 단어의 뜻 고르기), 빈칸 채우기, 문장 → 뜻, 문장 듣고 뜻 고르기, 한국어 → 중국어 문장 고르기, 단어 타일로 문장 조립, 듣고 문장 조립
  - 직접 만들어 내기(병음은 ni3처럼 숫자로 쳐도 바로 nǐ로 바뀝니다): 한자 보고 병음 쓰기, 듣고 병음 받아쓰기, 한국어 보고 중국어(병음) 쓰기, 한자 획순 쓰기, 소리 내어 말하기, 문장 따라 말하기(음성 인식)
  - 그 밖에: 새 단어 소개, 짝 맞추기
- **실력 테스트로 건너뛰기:** 이미 아는 단원은 차례로 하지 않아도 됩니다. 학습 화면 위의 "⏩ 이미 아는 부분은 실력 테스트로 건너뛰기"(다음 단원이나 다음 급수부터 고르기) 또는 앞 단원 머리의 ⏩ 버튼을 누르면, 건너뛸 단원들에서 고르게 뽑은 문제(단원 수 × 3, 12~30문제)를 풉니다. 85% 이상 맞히면 통과(❤️ 수만큼 틀려도 됨)이고, 그보다 많이 틀리면 그 자리에서 끝납니다. 통과하면 건너뛴 레슨은 ⏩ 표시로 완료되고, 시험에서 맞힌 단어는 4일 뒤, 틀린 단어는 내일, 시험에 안 나온 단어는 7~30일 사이에 흩어서 복습에 나옵니다. 모든 언어 과정에서 똑같이 동작합니다.
- **60초 스피드 퀴즈:** 배운 단어가 8개를 넘으면 홈과 기록 탭에 나타납니다. 60초 동안 O/X, 뜻, 단어, 듣기 문제를 빠르게 풉니다. 틀리면 3초가 줄고, 최고 기록이 남습니다.
- **예문 매번 5개 이상:** 레슨·복습·연습을 한 번 할 때마다 "문장의 뜻 고르기"(보고 또는 듣고)와 "뜻에 맞는 문장 고르기"가 합쳐서 5문제 이상 나옵니다. 하루에 한 번만 공부해도 서로 다른 예문 5개를 만나게 됩니다. 실력 테스트와 60초 퀴즈에는 넣지 않습니다.
- **시험:** 아래쪽 📝 시험 탭에서 HSK 1~5급, JLPT N5~N3, TOEIC, DELF, Goethe, DELE, TOPIK의 문제 유형을 따라 새로 만든 617문제를 유형별로 풀거나, 시간을 재는 모의고사로 풉니다. 틀린 문제만 모아 다시 풀 수도 있습니다. 기출문제가 아니고, 원어민 검수는 받지 않았습니다. 실제 시험에는 보기가 3~4개인 유형도 있지만 여기서는 모두 5개로 냅니다(O/X 제외). 풀이와 해석은 한국어로 되어 있고(한국어 시험만 영어), 다른 언어 화면에서는 정답만 보여 줍니다.
- **5지선다와 "모르겠어요":** 고르기 문제는 보기가 5개이고(O/X 제외), 찍지 않도록 "모르겠어요" 버튼이 있습니다. 누르면 틀린 것으로 기록하고 답을 보여 준 뒤 곧 다시 냅니다.
- **듣기·말하기 건너뛰기:** 소리를 듣거나 낼 수 없을 때 "⏭️ 건너뛰기"를 누르면 틀린 것으로 치지 않고 넘어갑니다. 정답률·기억 기록에 넣지 않고, 시험에서는 점수에서 뺍니다. 실력 테스트에서는 같은 단어를 소리 없는 문제로 바꿔 냅니다.
- **이해 못한 문장:** 정답을 맞혔어도 결과창에서 이해 못한 문장을 골라 둘 수 있습니다. 바로 뜻을 보여 주고, 단어와 같은 기억 모델로 다시 볼 날을 정해 복습·연습마다 최대 6문제, 레슨마다 최대 4문제씩 끼워 냅니다. 시험 탭에서 이 문장만 모아 복습할 수도 있습니다.
- **뜻을 보고 문장 고르기 (5지선다):** 한국어 뜻을 보고 맞는 문장을 다섯 개 중에서 고릅니다. 보기마다 병음·히라가나·로마자 같은 읽기와 🔊 발음 버튼이 붙고, 틀리면 3~5문제 뒤에 같은 문장이 맞힐 때까지 다시 나옵니다. 반복 문제에 끼워 냅니다: 레슨마다 2개, 복습·연습마다 3개(전에 배운 단어의 예문 1개 + 실전 표현 1~2개).
- **실전 표현:** 식당·호텔·택시·쇼핑·직장·약속·공항·도움 요청 8개 주제 96문장(`packs/phrases.tsv`). 표현마다 단어와 같은 기억 모델로 다시 볼 날을 정하고, 틀린 표현을 먼저 냅니다. 원어민 검수는 받지 않았습니다.
- **복습:** 단어마다 "지금 기억하고 있을 확률"을 계산해서, 90% 아래로 떨어질 즈음 복습에 올립니다. 이미 끝낸 단원도 잊어 가는 단어가 생기면 🔁 표시가 붙습니다. 아무리 잘 외운 단어도 다음 복습까지 최대 90일이라 복습에서 빠지지 않고(빈도만 줄어요), 레슨마다 섞어 내는 이전 단어 중 4자리에 1자리는 가장 오래 안 본 단어에 줍니다. 틀리면 안정도가 크게 줄어 곧 다시 나오고, 그 세션 안에서도 3~5문제 뒤에 다른 방향으로 다시 묻습니다.
- **새 학습보다 복습을 더 많이:** 새 단어 레슨은 새 단어 문제 수만큼 전에 배운 단어를 섞고 예문도 배운 단어에서 뽑아, 문제의 절반 이상이 복습입니다(배운 단어가 아직 없는 첫 레슨은 빼고). 나머지 레슨에는 8문제를 섞습니다. 복습할 단어가 5개 이상 쌓이면 새 단어 레슨을 열 때와 세션을 끝낼 때 복습을 먼저 권하고, 원하면 그냥 새 단어로 갈 수도 있습니다. 복습 한 번에 최대 20단어를 봅니다. 같은 날 여러 번 맞힌 것은 한 번으로 쳐서 복습 간격이 지나치게 벌어지지 않습니다.
- **실력 분석:** 기록 탭에서 능력별(뜻 이해·떠올려 쓰기·듣기·발음과 읽기·문장) 정답률과 단원별 기억률을 보여 주고, 가장 약한 능력·단원을 골라 집중 연습을 추천합니다. 능력별 정답률은 문제를 풀 때마다 지수이동평균(acc ← acc + 0.1·(정답 − acc), 최근 약 20문제)으로 갱신하고, 단원 점수는 배운 단어의 평균 기억 확률 × 배운 비율에서 틀린 횟수만큼 조금 깎습니다. 학습 화면 위에도 오늘의 추천이 한 줄 뜹니다.
- **취약한 단어와 문장:** 문제를 풀 때마다 단어별(푼 횟수·틀린 횟수·마지막으로 틀린 날·틀린 문제 방향)·문장별로 기록을 계속 모읍니다. 취약도 = (틀린 횟수 + 1) / (푼 횟수 + 3) × 최근성(마지막 오답 뒤 30일마다 절반, 최소 0.4) × 반복 오답 가중. 기록 탭에 상위 단어·문장을 보여 주고, 그 단어로 집중 연습하거나 그 문장 그대로 다시 풀 수 있습니다. 예문·복습 알림도 이 단어·문장을 먼저 보냅니다.
- **알림(안드로이드 앱):** 그날 공부를 안 했으면 정한 시각(기본 18시)부터 밤 10시까지 정한 간격(기본 1시간)마다 계속 알립니다. 알림은 중요도 높은 채널로 보내 화면 위에 배너(헤드업)로 뜹니다. 한입이라도 하면 그날 알림은 멈춥니다. 따로, 정한 시각이나 몇 시간마다 잊어 가는 단어의 예문·뜻 문제·약한 부분 안내를 보내고, 누르면 그 단어로 바로 연습합니다. 앱이 꺼져 있어도 울리도록 앞으로 며칠 치를 미리 예약하고, 앱을 열 때마다 다시 짭니다(설정 → 알림).
- **틀린 문제 다시 풀기:** 틀린 단어는 레슨 끝에 다른 방향의 문제로 한 번 더 나옵니다.
- **게임 요소:** XP, 하루 목표, 🔥 연속 학습일, 별점, 레벨, 연속 정답 콤보, 효과음과 진동.
- **미니 사전:** 예문의 단어를 누르면 병음과 뜻이 뜹니다. 채점한 뒤에는 문제 카드·보기·타일·정답 문장·시험 지문까지 모두 눌러 볼 수 있습니다. 단어 목록에 없는 조사·관사·불규칙 동사는 `app.js`의 `GLOSS_TEXT`(뜻은 한국어·영어)에서 찾고, 모양이 바뀐 말은 기본형으로 되돌려 찾습니다(went → go, 食べました → 食べる). 한자말은 글자마다 뜻이나 그 글자가 든 단어를 함께 보여 줍니다. 그래도 없으면 문장 뜻을 보여 줍니다.
- **눌러 본 단어·문장은 더 자주 복습:** 문제를 풀다가 뜻을 찾아본 단어는 맞혔더라도 기억 안정도를 반으로 줄여 내일 복습에 올리고, 2주 동안 레슨·연습에 섞일 확률을 높입니다. 그 단어가 있던 문장은 "이해 못한 문장"에 들어갑니다. 하루에 한 번만 반영하고, 뜻 창에서 바로 되돌릴 수 있습니다.

## 학습 방식과 근거 논문

아래 연구에서 효과가 확인된 원리를 하나씩 기능으로 옮겼습니다.

| 원리 | 연구 | 앱에서 쓰는 방식 |
| --- | --- | --- |
| **인출 연습(테스트 효과):** 다시 보는 것보다 직접 떠올려 보는 것이 훨씬 오래 남는다 | Roediger & Karpicke (2006); Karpicke & Roediger (2008) | 레슨 대부분이 문제 풀이. 새 단어도 한 번 보여 준 직후 바로 떠올리게 한다 |
| **간격 반복:** 잊어 갈 즈음 다시 보면 같은 시간으로 더 오래 기억한다. 제2언어 학습에서도 효과가 확인됨 | Cepeda et al. (2006); Kim & Webb (2022) | 단어마다 기억 안정도를 두고, 기억 확률이 90%로 떨어지는 날 복습에 올린다 |
| **기억 모델로 복습 시점 계산** | Settles & Meeder (2016, 듀오링고의 반감기 회귀); Ye, Su & Cao (2022, FSRS) | FSRS의 망각 곡선 R(t) = (1 + t/9S)⁻¹을 단순화해 사용. 잊기 직전에 맞힐수록 안정도가 크게 늘고, 틀리면 곧 다시 나온다 |
| **알아보기보다 만들어 내기(생성 효과)** | Slamecka & Graf (1978) | 고르기 문제 뒤에 병음 직접 입력, 문장 조립, 한자 쓰기처럼 더 어려운 "만들어 내기" 문제를 배치 |
| **소리 내어 말하기(산출 효과):** 소리 내어 말한 단어가 더 잘 기억된다 | MacLeod et al. (2010) | 음성 인식으로 확인하는 말하기 문제. 말할 수 없을 때는 감점 없이 건너뛴다 |
| **성조 지각 훈련, 여러 목소리로 듣기** | Wang, Spence, Jongman & Sereno (1999) | "소리와 성조" 레슨에서 성조가 다른 병음 중 맞는 것 고르기. 기기에 중국어 목소리가 여러 개 있으면 매번 다른 목소리로 들려준다 |
| **한자 직접 쓰기:** 손으로 써 본 한자가 읽기와 기억에 더 도움이 된다 | Guan, Liu, Chan, Ye & Perfetti (2011) | 획순 쓰기 문제(Hanzi Writer). 두 번 틀리면 다음 획을 힌트로 보여 준다 |
| **고빈도 어휘 먼저** | Nation (2006) | HSK 1 → 2 → 3 → 4 → 4+ 순서, 급수 안에서는 주제별 단원 |
| **양방향 학습:** 외국어 → 모국어로만 익히면 알아보기만 늘고, 모국어 → 외국어로 떠올려야 말하고 쓸 수 있게 된다 | Griffin & Harley (1996); Webb (2009) | 같은 단어를 중→한, 한→중, 소리→글자, 소리→뜻, 한국어→병음 쓰기 등 여러 방향으로 번갈아 묻는다 |
| **유창성 연습:** 이미 아는 것을 시간 압박 속에서 빠르게 꺼내 보는 연습이 따로 필요하다 | Nation (2007) | 배운 단어만으로 하는 60초 스피드 퀴즈 |
| **여러 문맥에서 만나기:** 같은 단어를 서로 다른 문장에서 여러 번 만날수록 뜻과 쓰임을 더 정확히 익힌다 | Webb (2007); Nagy, Herman & Anderson (1985) | 단어마다 예문 여러 개, "문장 속 단어 뜻" 문제, 문장 문제마다 다른 예문 |
| **교차 연습:** 문제 유형과 단어를 섞어 풀면 구별 능력이 좋아진다 | Brunmair & Richter (2019) | 단원 마무리와 복습은 모든 유형을 섞어 낸다. 새 단어 레슨에도 전에 배운 단어를 새 단어 문제만큼 반드시 끼워 넣는데, 틀린 적 있거나 최근에 틀린 단어, 잊어 가는 단어가 먼저 뽑힌다 |
| **이미 아는 것은 건너뛰기(숙달 학습, 전문성 역전 효과):** 숙달한 내용을 처음부터 반복하면 시간이 낭비되고, 초보자에게 맞춘 설명은 이미 아는 학습자에게 오히려 방해가 된다 | Bloom (1968); Kalyuga, Ayres, Chandler & Sweller (2003) | 건너뛸 범위에서 표본을 뽑아 시험을 보고(85% 이상), 통과하면 그 단원들을 끝낸 것으로 친다. 대신 건너뛴 단어도 복습 일정에 넣어 빈틈을 메운다 |
| **즉각적이고 자세한 피드백** | Hattie & Timperley (2007) | 답하자마자 정답, 병음, 뜻, 발음을 보여 주고, 틀린 단어는 다른 형태의 문제로 레슨 끝에 다시 낸다 |
| **게임화는 효과가 있지만 설계가 중요하다** | Sailer & Homner (2020); Hosseini Mogavi et al. (2022) | XP·연속 학습·별점은 유지하되, 끝낸 레슨 반복은 XP 절반, 하트 같은 처벌 없음. 점수 쌓기보다 학습이 앞서게 했다 |

### 참고 문헌

- Bloom, B. S. (1968). Learning for mastery. *Evaluation Comment, 1*(2), 1–12.
- Brunmair, M., & Richter, T. (2019). Similarity matters: A meta-analysis of interleaved learning and its moderators. *Psychological Bulletin, 145*(11), 1029–1052.
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin, 132*(3), 354–380.
- Griffin, G., & Harley, T. A. (1996). List learning of second language vocabulary. *Applied Psycholinguistics, 17*(4), 443–460.
- Guan, C. Q., Liu, Y., Chan, D. H. L., Ye, F., & Perfetti, C. A. (2011). Writing strengthens orthography and alphabetic-coding strengthens phonology in learning to read Chinese. *Journal of Educational Psychology, 103*(3), 509–522.
- Hattie, J., & Timperley, H. (2007). The power of feedback. *Review of Educational Research, 77*(1), 81–112.
- Hosseini Mogavi, R., Guo, B., Zhang, Y., Haq, E.-U., Hui, P., & Ma, X. (2022). When gamification spoils your learning: A qualitative case study of gamification misuse in a language-learning app. *Proceedings of ACM Learning @ Scale 2022*. arXiv:2203.16175.
- Kalyuga, S., Ayres, P., Chandler, P., & Sweller, J. (2003). The expertise reversal effect. *Educational Psychologist, 38*(1), 23–31.
- Karpicke, J. D., & Roediger, H. L. (2008). The critical importance of retrieval for learning. *Science, 319*(5865), 966–968.
- Kim, S. K., & Webb, S. (2022). The effects of spaced practice on second language learning: A meta-analysis. *Language Learning, 72*(1), 269–319.
- MacLeod, C. M., Gopie, N., Hourihan, K. L., Neary, K. R., & Ozubko, J. D. (2010). The production effect: Delineation of a phenomenon. *Journal of Experimental Psychology: Learning, Memory, and Cognition, 36*(3), 671–685.
- Nagy, W. E., Herman, P. A., & Anderson, R. C. (1985). Learning words from context. *Reading Research Quarterly, 20*(2), 233–253.
- Nation, I. S. P. (2006). How large a vocabulary is needed for reading and listening? *Canadian Modern Language Review, 63*(1), 59–82.
- Nation, I. S. P. (2007). The four strands. *Innovation in Language Learning and Teaching, 1*(1), 2–13.
- Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science, 17*(3), 249–255.
- Sailer, M., & Homner, L. (2020). The gamification of learning: A meta-analysis. *Educational Psychology Review, 32*, 77–112. https://doi.org/10.1007/s10648-019-09498-w
- Settles, B., & Meeder, B. (2016). A trainable spaced repetition model for language learning. *Proceedings of ACL 2016*, 1848–1858. https://aclanthology.org/P16-1174/
- Slamecka, N. J., & Graf, P. (1978). The generation effect: Delineation of a phenomenon. *Journal of Experimental Psychology: Human Learning and Memory, 4*(6), 592–604.
- Wang, Y., Spence, M. M., Jongman, A., & Sereno, J. A. (1999). Training American listeners to perceive Mandarin tones. *Journal of the Acoustical Society of America, 106*(6), 3649–3658.
- Webb, S. (2007). The effects of repetition on vocabulary knowledge. *Applied Linguistics, 28*(1), 46–65.
- Webb, S. (2009). The effects of receptive and productive learning of word pairs on vocabulary knowledge. *RELC Journal, 40*(3), 360–376.
- Ye, J., Su, J., & Cao, Y. (2022). A stochastic shortest path algorithm for optimizing spaced repetition scheduling. *Proceedings of KDD 2022*. https://doi.org/10.1145/3534678.3539081

## LibreLingo에서 참고한 것

[LibreLingo](https://github.com/LibreLingo/LibreLingo)는 듀오링고를 대신하려고 만든 오픈소스 언어 학습 플랫폼입니다(AGPLv3). 2026년 현재 저장소는 유지보수가 중단되어 보관 처리되었고, 포크인 LibreLingoRelive가 이어 가고 있습니다. 코드는 가져오지 않고(라이선스가 다름) 설계 아이디어만 참고했습니다.

| LibreLingo의 방식 | 하루한입에 적용한 것 |
| --- | --- |
| 코스를 코드와 분리된 YAML 데이터로 관리하고, 문제는 데이터에서 자동으로 만든다 | 단어·예문을 TSV 파일로 관리(`## 제목` 줄이 단원). 문제 23종은 앱이 자동으로 만든다 |
| 같은 단어의 문제는 쉬운 것(그림 카드) → 어려운 것(직접 입력) 순서로 낸다 | 새 단어 레슨은 소개 → 뜻 고르기 → 단어 고르기/듣기 → 짝 맞추기, 이후 레슨에서 입력·쓰기·말하기로 난도를 올린다 |
| 문장 조립 타일의 헷갈리는 보기를 정답과 비슷한 단어로 고른다 | 보기를 고를 때 같은 급수, 같은 글자를 쓰는 단어, 소리가 같은 단어를 우선한다 |
| 오래 안 한 스킬은 "시든(stale)" 상태로 표시해 다시 연습하게 한다 | 끝낸 단원에 잊어 가는 단어가 생기면 🔁 개수를 띄우고, 누르면 그 단원만 복습한다 |
| 문장 속 단어를 눌러 뜻을 보는 미니 사전 | 예문 단어를 누르면 병음과 뜻이 뜬다 |
| 입력 문제에서 여러 정답을 허용한다 | 병음 입력은 성조 숫자(ni3)·성조 부호(nǐ)·성조 생략(ni) 모두 받고, ü는 v나 u로 써도 된다 |

LibreLingo에 없거나 약했던 부분(중국어 성조 훈련, 한자 쓰기, 음성 인식 말하기, 단어별 기억 모델, 연속 학습·XP 같은 동기 부여)은 하루한입에서 새로 만들었습니다.

## 구조

```
index.html, style.css, app.js   앱 전체 (빌드 과정 없음, 순수 HTML/CSS/JS)
native.js                       안드로이드 앱에서만 쓰는 기능(음성 읽기·인식, 외부 링크, 앱 안 업데이트) 연결
android/                        Capacitor 안드로이드 프로젝트
capacitor.config.json, scripts/build-web.mjs   앱에 넣을 웹 파일 준비 (언어팩은 넣지 않음)
scripts/build-packs.mjs         옛 앱(v0.25까지)용 목록 packs/index.json 만들기
.github/workflows/android.yml   APK 자동 빌드와 릴리스
.github/workflows/qa.yml        검수: PR마다 발음·예문·화면·버전 검사 (아래 "검수")
qa/                             검수 도구와 확인해 둔 목록 (앱에는 들어가지 않음)
sw.js                           오프라인 캐시
manifest.webmanifest, icons/    설치용 정보
vendor/                         Hanzi Writer
packs/index.json                옛 앱용 조합별 목록 (자동 생성)
packs/phrases.tsv               실전 표현 (한 줄 = 한 문장의 일곱 언어 번역과 읽기, 모든 팩이 같이 씀)
packs/exam/<언어>.txt            시험 문제 (같은 언어를 배우는 모든 팩이 같이 씀)
packs/ko-zh/                    한국어 → 중국어
  pack.json                       팩 설명 (이름, 국기, 음성 코드, 문자 체계, 급수별 파일)
  hsk1.tsv ~ hsk4.tsv             단어 (한자 / 병음 / 뜻 / 예문 / 예문 병음 / 예문 뜻)
  sentences/hsk1.tsv ~ hsk4.tsv   단어별 추가 예문 (단어 / 예문 / 예문 병음 / 예문 뜻)
  extra.txt                       문장 조립 타일을 나눌 때만 쓰는 보조 단어
  strokes.json                    한자 획순 데이터 (hanzi-writer-data에서 이 팩의 글자만)
packs/ko-en, ko-ja, ko-fr, ko-de, ko-es/
  pack.json, a1.tsv (일본어 n5.tsv), sentences/   같은 6열 / 4열 형식
langs/<언어>/                    사람이 고치는 원본. 언어마다 한 벌 (아래 "언어별 원본")
langs/index.json                앱이 읽는 언어 목록 (자동 생성: 파일·크기·git 해시, 급수마다 필요한 파일)
scripts/build-langs.mjs         langs/index.json 과 옛 앱용 packs/<아는 언어>-<배우는 언어>/ 42개 만들기
```

### 언어별 원본 (`langs/`)

조합은 언어 수의 제곱으로 늘어나므로 원본은 언어마다 한 벌만 둡니다. 문장과 뜻마다 번호가 있고 모든 언어가 같은 번호를 씁니다. 앱은 `langs/`를 직접 읽습니다. `packs/`의 조합 폴더는 v0.25까지의 앱을 위해 자동으로 만든 것이라 직접 고치지 않습니다. 옛 앱이 남아 있는 동안만 둡니다.

- `lang.json`: 이 언어로 쓴 다른 언어 이름(`names`)과 이 언어를 가르치는 과정 정보(`course`: 국기, 음성 코드, 문자 체계, 급수별 파일)
- `course/<급수>.tsv`: `단어 ⇥ 읽기 ⇥ 뜻 번호 ⇥ 대표 예문 번호 ⇥ 추가 예문 번호…`, 단원은 `## 제목 번호 😀`
- `sentence/*.tsv`: `예문 번호 ⇥ 이 언어로 쓴 예문`, `reading/*.tsv`: `예문 번호 ⇥ 병음·가나·로마자`
- `meaning/*.tsv`: `뜻 번호 ⇥ 이 언어로 쓴 뜻`(단원 제목도 여기에)

문장을 고칠 때는 `langs/<언어>/sentence/`에서 한 줄만 고치면 그 문장을 쓰는 모든 조합에 반영됩니다. 단어를 추가할 때는 안 쓰는 새 번호를 정해 `course`에 적고, 모든 언어의 `sentence`와 `meaning`에 같은 번호로 한 줄씩 넣습니다. 이미 있는 번호는 다른 뜻으로 다시 쓰지 않고, 같은 번호는 모든 언어에서 같은 이름의 파일에 둡니다(앱이 급수마다 필요한 파일만 받습니다).

`node scripts/build-langs.mjs` → `node scripts/build-packs.mjs` 순서로 실행해 함께 커밋합니다. CI가 둘 다 `--check`로 확인합니다. 단어나 발음을 고쳤으면 검수도 돌려 봅니다([qa/README.md](qa/README.md)).

### 검수 (`qa/`)

PR을 올릴 때마다 단어·예문의 발음을 공개 사전과 견주고, 앱을 실제로 띄워 문제를 풀고, 버전 번호를 확인합니다. 하나라도 걸리면 실패합니다. 하는 일과 걸렸을 때 고치는 방법은 [qa/README.md](qa/README.md)에 있습니다.

만들어진 단어 파일에서 `## 단원 제목 😀` 줄이 새 단원을 시작하고, `#`으로 시작하는 줄은 주석입니다. 단원마다 레슨 6개가 자동으로 만들어집니다.

### 시험 문제 파일

`packs/exam/<배우는 언어>.txt`를 `pack.json`의 `"exam"`이 가리킵니다. 고친 뒤 `node scripts/build-packs.mjs`를 실행합니다.

- 머리: `! exam HSK`(시험 이름), `! explain ko`(풀이와 해석의 언어)
- `@ 급수 | 영역 | 유형 이름 | spoken`: 유형 하나의 시작. 영역은 `listen` `vocab` `read` `write`, 끝의 `spoken`은 선택
- 그 아래 빈 줄로 나눈 덩어리가 문제 하나(또는 한 지문에 딸린 여러 문제)
  - `A:` 들려주는 대본(말하는 사람은 `男：` `W:` `남자:`처럼 앞에 표시), `T:` 지문, `K:` 문장별 해석(` | `로 나눔, 문장 수와 같아야 함)
  - `Q:` 화면에 보이는 질문, `S:` 소리로만 나오는 질문, `E:` 풀이
  - `C:` 보기(맨 앞이 정답, 화면에서는 섞임), `O:` 순서 맞추기 조각, `W:` 직접 쓰는 답
- 빈칸은 `（　）` `( )` `___`, 한 지문에 여러 개면 `（1）`처럼 번호, 밑줄은 `【 】`

## 언어팩 추가하기 (기여 방법)

1. `langs/<언어>/lang.json`을 쓴다. 다른 언어 것을 복사해서 고치고, 다른 언어들의 `names`에도 새 언어 이름을 넣는다.
   - `script`: `hanzi` / `kana` / `latin` / `hangul`, `speechLang`: `it-IT`처럼 음성 코드, `hello`: 발음 테스트 문장, `articles`: 관사 목록(알파벳 언어)
   - 이 언어를 가르치는 과정이 아직 없으면 `course`를 빼면 된다. 그러면 이 언어를 **아는** 사람용 팩만 만들어진다.
2. `sentence`와 `meaning`에 기존 번호를 이 언어로 옮긴다. 옮기는 동안 `lang.json`에 `"partial": true`를 두면 다 옮긴 급수만 팩에 들어간다. 끝나면 지워서 빠진 줄을 CI가 잡게 한다.
3. 가르치는 과정은 `course/<급수>.tsv`에 쓴다. 이미 모든 언어로 옮겨진 `common-*` 문장을 쓰면 다른 언어로 다시 번역하지 않아도 된다.
   - 빈칸·문장 속 뜻 문제가 나오려면 예문에 단어가 그대로 들어가야 한다(알파벳 언어는 관사를 뗀 형태).
   - 일본어처럼 띄어쓰지 않는 언어는 예문에서 타일로 나눌 곳을 띄어 쓴다. 화면에는 붙여서 나온다.
4. `node scripts/build-langs.mjs`와 `node scripts/build-packs.mjs`를 실행해 함께 커밋한다(잊으면 CI가 알려 준다).

## 데이터 출처와 라이선스

- 앱 코드: MIT
- HSK 단어 목록 대조: [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (MIT). 한국어 뜻과 예문은 이 프로젝트에서 새로 썼습니다.
- 한자 쓰기: [Hanzi Writer](https://github.com/chanind/hanzi-writer) (MIT), 획순 데이터 [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) 2.0.1 (Make Me a Hanzi 기반, Arphic Public License, `packs/ko-zh/STROKES-LICENSE-ARPHICPL.TXT`). 중국어 팩에 든 1,104자만 `strokes.json` 한 파일로 묶었습니다.
- 영어·일본어·프랑스어·독일어·스페인어 단어(각 약 4,500~4,700개)와 예문(단어당 2개), 한국어 뜻은 이 프로젝트에서 새로 썼습니다(MIT). 단어는 각 언어 교재·시험의 급수(CEFR A1~B2, JLPT N5~N3)에서 다루는 주제(인사, 숫자, 가족, 음식, 시간, 장소, 날씨, 교통, 몸, 취미, 일, 사회, 환경, 과학 등)로 골랐습니다. 급수는 대략적인 구분이며 공식 단어 목록을 그대로 옮긴 것은 아닙니다.
- "4+", "N3+", "B2+" 단계(`plus1.tsv`~`plus6.tsv`, 급수 이름 ①~⑥, 언어마다 약 3,300~3,500단어)는 모든 언어에 같은 주제로 새로 쓴 단어와 예문(단어당 2개)입니다(MIT). 앞 급수에 없는 생활·사회·감정·자연·정치·법·의학·경제·과학·관용 표현을 모은 것으로, HSK 5~6급·N2~N1·C1 공식 목록이 아니고 원어민 검수도 받지 않았습니다.

## 로컬에서 실행

웹: `python3 -m http.server 8000` 후 http://localhost:8000 을 연다.

안드로이드: Node 22, JDK 21, Android SDK가 있으면

```
npm ci
npm run sync          # www/ 준비 + Capacitor 동기화
cd android && ./gradlew assembleRelease
```
