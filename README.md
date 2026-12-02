# 하루한입 (daily-lang)

매일 5분, 게임처럼 조금씩 새 언어를 배우는 설치형 웹앱입니다. 첫 언어는 중국어이고, HSK 1~3급 단어 594개를 59개 단원으로 나눠 담았습니다. 다른 언어도 데이터 파일만 추가하면 붙일 수 있게 만들었습니다.

**바로 쓰기:** https://qkatlehdrnf.github.io/daily-lang/

## 핸드폰에 설치하기

- **아이폰 (Safari):** 위 주소를 Safari로 연다 → 공유 버튼 → "홈 화면에 추가"
- **안드로이드 (Chrome):** 위 주소를 Chrome으로 연다 → 메뉴(⋮) → "앱 설치" 또는 "홈 화면에 추가"

설치하면 일반 앱처럼 전체 화면으로 열리고, 한 번 연 화면은 인터넷 없이도 동작합니다.
발음이 안 나오면 휴대폰 설정의 "텍스트 음성 변환(TTS)"에서 중국어 음성을 내려받아 주세요.

## 업데이트하는 법

`main` 브랜치에 푸시하면 GitHub Pages가 1~2분 안에 다시 배포하고, 앱은 다음에 열 때 새 버전을 받습니다(서비스 워커가 네트워크 우선으로 동작). 앱스토어 심사는 필요 없습니다. 학습 기록은 브라우저에 저장되며 버전이 바뀌어도 자동으로 옮겨집니다.

## 앱 구성

- **학습 경로:** 단원마다 레슨 6개. 새 단어 1·2 → 소리와 성조 → 쓰고 말하기 → 문장 만들기 → 단원 마무리. 앞 레슨을 끝내야 다음이 열립니다.
- **문제 유형 10가지:** 새 단어 소개, 뜻 고르기, 단어 고르기, 듣고 고르기, 성조 고르기, 짝 맞추기, 병음 입력, 한자 획순 쓰기, 소리 내어 말하기(음성 인식), 단어 타일로 문장 조립.
- **복습:** 단어마다 "지금 기억하고 있을 확률"을 계산해서, 90% 아래로 떨어질 즈음 복습에 올립니다. 이미 끝낸 단원도 잊어 가는 단어가 생기면 🔁 표시가 붙습니다.
- **게임 요소:** XP, 하루 목표, 🔥 연속 학습일, 별점, 레벨, 연속 정답 콤보, 효과음과 진동.
- **미니 사전:** 예문의 단어를 누르면 병음과 뜻이 뜹니다.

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
| **고빈도 어휘 먼저** | Nation (2006) | HSK 1 → 2 → 3 순서, 급수 안에서는 주제별 단원 |
| **교차 연습:** 문제 유형과 단어를 섞어 풀면 구별 능력이 좋아진다 | Brunmair & Richter (2019) | 단원 마무리와 복습은 모든 유형을 섞어 낸다 |
| **즉각적이고 자세한 피드백** | Hattie & Timperley (2007) | 답하자마자 정답, 병음, 뜻, 발음을 보여 주고, 틀린 단어는 다른 형태의 문제로 레슨 끝에 다시 낸다 |
| **게임화는 효과가 있지만 설계가 중요하다** | Sailer & Homner (2020); Hosseini Mogavi et al. (2022) | XP·연속 학습·별점은 유지하되, 끝낸 레슨 반복은 XP 절반, 하트 같은 처벌 없음. 점수 쌓기보다 학습이 앞서게 했다 |

### 참고 문헌

- Brunmair, M., & Richter, T. (2019). Similarity matters: A meta-analysis of interleaved learning and its moderators. *Psychological Bulletin, 145*(11), 1029–1052.
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin, 132*(3), 354–380.
- Guan, C. Q., Liu, Y., Chan, D. H. L., Ye, F., & Perfetti, C. A. (2011). Writing strengthens orthography and alphabetic-coding strengthens phonology in learning to read Chinese. *Journal of Educational Psychology, 103*(3), 509–522.
- Hattie, J., & Timperley, H. (2007). The power of feedback. *Review of Educational Research, 77*(1), 81–112.
- Hosseini Mogavi, R., Guo, B., Zhang, Y., Haq, E.-U., Hui, P., & Ma, X. (2022). When gamification spoils your learning: A qualitative case study of gamification misuse in a language-learning app. *Proceedings of ACM Learning @ Scale 2022*. arXiv:2203.16175.
- Karpicke, J. D., & Roediger, H. L. (2008). The critical importance of retrieval for learning. *Science, 319*(5865), 966–968.
- Kim, S. K., & Webb, S. (2022). The effects of spaced practice on second language learning: A meta-analysis. *Language Learning, 72*(1), 269–319.
- MacLeod, C. M., Gopie, N., Hourihan, K. L., Neary, K. R., & Ozubko, J. D. (2010). The production effect: Delineation of a phenomenon. *Journal of Experimental Psychology: Learning, Memory, and Cognition, 36*(3), 671–685.
- Nation, I. S. P. (2006). How large a vocabulary is needed for reading and listening? *Canadian Modern Language Review, 63*(1), 59–82.
- Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science, 17*(3), 249–255.
- Sailer, M., & Homner, L. (2020). The gamification of learning: A meta-analysis. *Educational Psychology Review, 32*, 77–112. https://doi.org/10.1007/s10648-019-09498-w
- Settles, B., & Meeder, B. (2016). A trainable spaced repetition model for language learning. *Proceedings of ACL 2016*, 1848–1858. https://aclanthology.org/P16-1174/
- Slamecka, N. J., & Graf, P. (1978). The generation effect: Delineation of a phenomenon. *Journal of Experimental Psychology: Human Learning and Memory, 4*(6), 592–604.
- Wang, Y., Spence, M. M., Jongman, A., & Sereno, J. A. (1999). Training American listeners to perceive Mandarin tones. *Journal of the Acoustical Society of America, 106*(6), 3649–3658.
- Ye, J., Su, J., & Cao, Y. (2022). A stochastic shortest path algorithm for optimizing spaced repetition scheduling. *Proceedings of KDD 2022*. https://doi.org/10.1145/3534678.3539081

## LibreLingo에서 참고한 것

[LibreLingo](https://github.com/LibreLingo/LibreLingo)는 듀오링고를 대신하려고 만든 오픈소스 언어 학습 플랫폼입니다(AGPLv3). 2026년 현재 저장소는 유지보수가 중단되어 보관 처리되었고, 포크인 LibreLingoRelive가 이어 가고 있습니다. 코드는 가져오지 않고(라이선스가 다름) 설계 아이디어만 참고했습니다.

| LibreLingo의 방식 | 하루한입에 적용한 것 |
| --- | --- |
| 코스를 코드와 분리된 YAML 데이터로 관리하고, 문제는 데이터에서 자동으로 만든다 | 단어·예문을 TSV 파일로 관리(`## 제목` 줄이 단원). 문제 10종은 앱이 자동으로 만든다 |
| 같은 단어의 문제는 쉬운 것(그림 카드) → 어려운 것(직접 입력) 순서로 낸다 | 새 단어 레슨은 소개 → 뜻 고르기 → 단어 고르기/듣기 → 짝 맞추기, 이후 레슨에서 입력·쓰기·말하기로 난도를 올린다 |
| 문장 조립 타일의 헷갈리는 보기를 정답과 비슷한 단어로 고른다 | 보기를 고를 때 같은 급수, 같은 글자를 쓰는 단어, 소리가 같은 단어를 우선한다 |
| 오래 안 한 스킬은 "시든(stale)" 상태로 표시해 다시 연습하게 한다 | 끝낸 단원에 잊어 가는 단어가 생기면 🔁 개수를 띄우고, 누르면 그 단원만 복습한다 |
| 문장 속 단어를 눌러 뜻을 보는 미니 사전 | 예문 단어를 누르면 병음과 뜻이 뜬다 |
| 입력 문제에서 여러 정답을 허용한다 | 병음 입력은 성조 숫자(ni3)·성조 부호(nǐ)·성조 생략(ni) 모두 받고, ü는 v나 u로 써도 된다 |

LibreLingo에 없거나 약했던 부분(중국어 성조 훈련, 한자 쓰기, 음성 인식 말하기, 단어별 기억 모델, 연속 학습·XP 같은 동기 부여)은 하루한입에서 새로 만들었습니다.

## 구조

```
index.html, style.css, app.js   앱 전체 (빌드 과정 없음, 순수 HTML/CSS/JS)
sw.js                           오프라인 캐시
manifest.webmanifest, icons/    설치용 정보
languages/index.json            언어 목록과 급수별 파일
languages/zh/hsk1.tsv ~ hsk3.tsv  중국어 단어 (한자 / 병음 / 뜻 / 예문 / 예문 병음 / 예문 뜻)
languages/zh/extra.txt          문장 조립 타일을 나눌 때만 쓰는 보조 단어
vendor/                         Hanzi Writer와 한자 획순 데이터
```

단어 파일에서 `## 단원 제목 😀` 줄이 새 단원을 시작하고, `#`으로 시작하는 줄은 주석입니다. 단원마다 레슨 6개가 자동으로 만들어집니다.

## 언어 추가하기

1. `languages/<코드>/` 폴더에 같은 6열 형식의 TSV 파일을 만든다(급수별로 나눠도 된다).
2. `languages/index.json`에 항목을 추가한다. `speechLang`은 `ja-JP`, `es-ES`처럼 브라우저 음성 코드. 성조 언어가 아니면 `"tones": false`, 한자 쓰기가 없으면 `"writing": false`.
3. 영어·스페인어처럼 띄어쓰기가 있는 언어는 `"spaced": true`를 넣으면 문장 조립 타일이 띄어쓰기 단위로 나뉜다.

## 데이터 출처와 라이선스

- 앱 코드: MIT
- HSK 단어 목록 대조: [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (MIT). 한국어 뜻과 예문은 이 프로젝트에서 새로 썼습니다.
- 한자 쓰기: [Hanzi Writer](https://github.com/chanind/hanzi-writer) (MIT), 획순 데이터 [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) (Make Me a Hanzi 기반, Arphic Public License, `vendor/hanzi-data/ARPHICPL.TXT`)

## 로컬에서 실행

```
python3 -m http.server 8000
```
그다음 http://localhost:8000 을 연다.
