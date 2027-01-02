/* 하루한입 — 매일 조금씩, 게임처럼 배우는 언어 앱 */
'use strict';

const APP_VERSION = '0.30.0';
// 업데이트 완료 팝업에 보여 줄 바뀐 점 (새 버전을 낼 때 맨 위에 한 줄씩 추가: [버전, 한국어, 영어, 일본어, 프랑스어, 독일어, 스페인어, 중국어] — 일본어부터는 없으면 영어로)
const CHANGES = [
  ['0.30.0', '이제 단원 시험을 통과해야 다음 단원이 열려요. 단원의 모든 단어를 두 번씩 묻고, 틀린 단어가 있으면 그 단원에 남아서 그 단어만 다시 배우고 시험 봐요. 앞 단원에서 틀렸던 단어도 시험에 같이 나와요. 실력 테스트로 건너뛰어서 한 번도 배우지 않은 단어는 이제 문제보다 단어 카드가 먼저 나오고, 첫 화면에서 모아 배울 수 있어요. 지금까지의 기록과 자리는 그대로예요', 'You now have to pass a unit test to open the next unit. It asks every word in the unit twice. If you miss any, you stay in the unit, relearn just those words and try again. Words you missed in earlier units come back in the test too. Words you never learned because you skipped ahead now start with a word card, and you can learn them together from the home screen. Your progress and place stay as they are', 'ユニット試験に合格すると次のユニットが開くようになりました。ユニットのすべての単語を2回ずつ出題し、間違えた単語があればそのユニットに残り、その単語だけ学び直して再試験を受けます。前のユニットで間違えた単語も試験に出ます。スキップして一度も学んでいない単語は、問題の前に単語カードが出るようになり、ホームからまとめて学べます。これまでの記録と現在の位置はそのままです', 'Il faut maintenant réussir un test pour ouvrir l’unité suivante. Il porte deux fois sur chaque mot de l’unité. En cas d’erreur, vous restez dans l’unité, réapprenez seulement ces mots et repassez le test. Les mots ratés dans les unités précédentes y reviennent aussi. Les mots jamais appris parce que vous les aviez passés commencent désormais par une carte, et vous pouvez les apprendre ensemble depuis l’accueil. Vos progrès et votre position ne changent pas', 'Die nächste Lektion öffnet sich jetzt erst, wenn du die Lektionsprüfung bestehst. Sie fragt jedes Wort der Lektion zweimal ab. Bei Fehlern bleibst du in der Lektion, lernst nur diese Wörter neu und versuchst es noch einmal. Auch früher falsch beantwortete Wörter kommen wieder vor. Übersprungene, nie gelernte Wörter beginnen jetzt mit einer Wortkarte, und du kannst sie vom Startbildschirm aus gesammelt lernen. Dein Fortschritt und deine Position bleiben erhalten', 'Ahora hay que aprobar el examen de la lección para abrir la siguiente. Pregunta dos veces cada palabra. Si fallas alguna, te quedas en la lección, repasas solo esas palabras y lo intentas de nuevo. También vuelven las palabras que fallaste en lecciones anteriores. Las palabras que nunca aprendiste por saltártelas ahora empiezan con una tarjeta, y puedes aprenderlas juntas desde el inicio. Tu progreso y tu posición no cambian', '现在要通过单元考试才能打开下一个单元。考试会把本单元的每个单词问两遍，如果有答错的，就留在这个单元，只重新学习这些单词后再考。以前单元里答错的单词也会一起出现。因为跳级而从没学过的单词，现在会先出现单词卡片再出题，也可以在首页集中学习。之前的记录和当前位置保持不变'],
  ['0.29.2', '소리를 들을 수 없을 때 “소리 문제 모두 건너뛰기”를 한 번 누르면 그 레슨·복습·시험·60초 퀴즈의 남은 듣기와 말하기 문제가 나오지 않아요. 틀린 것으로 치지 않고, 다음 레슨에서는 다시 나와요', 'Can’t use sound right now? Tap “Skip all sound questions” once and the remaining listening and speaking questions in that lesson, review, exam or 60-second quiz won’t appear. They don’t count as wrong, and they come back in the next lesson', '音を出せないときは「音の問題をすべてスキップ」を一度押すと、そのレッスン・復習・試験・60秒クイズの残りのリスニングとスピーキングが出なくなります。間違いには数えず、次のレッスンではまた出ます', 'Pas de son possible ? Appuyez une fois sur « Passer toutes les questions audio » et les questions d’écoute et d’oral restantes de la leçon, de la révision, de l’examen ou du quiz de 60 secondes n’apparaîtront plus. Elles ne comptent pas comme fausses et reviennent à la leçon suivante', 'Gerade kein Ton möglich? Tippe einmal auf „Alle Audiofragen überspringen“, und die restlichen Hör- und Sprechaufgaben in dieser Lektion, Wiederholung, Prüfung oder im 60-Sekunden-Quiz erscheinen nicht mehr. Sie zählen nicht als falsch und kommen in der nächsten Lektion wieder', '¿No puedes usar sonido ahora? Toca una vez «Saltar todas las preguntas de audio» y no aparecerán las preguntas de escucha y habla que queden en esa lección, repaso, examen o test de 60 segundos. No cuentan como fallo y vuelven en la siguiente lección', '不方便用声音时，点一次“跳过所有声音题”，本次课程、复习、考试或60秒测验中剩下的听力和口语题就不再出现。不算答错，下一课会重新出现'],
  ['0.29.1', '실제로 쓰는 상황대로 써 보며 불편한 점을 고쳤어요. 풀다가 전화 등으로 앱이 꺼져도 그날 안에는 “이어서 하기”로 그 자리부터 풀 수 있고, 단어장에 찾기 칸이 생겼어요. 뒤로 가기를 눌렀을 때 60초 퀴즈나 결과 화면에서 앱이 꺼지던 것, 알림을 누르면 보던 시험이 사라지던 것, 급하게 두 번 누르면 정답을 보기 전에 넘어가던 것도 고쳤어요', 'We tried the app the way people really use it and fixed what got in the way. If a call closes the app mid-lesson, “Continue where you left off” picks it up again that day, and the word list now has search. Back no longer closes the app from the 60-second quiz or results, tapping a notification no longer wipes out an exam in progress, and a quick double tap no longer skips the answer', '実際に使う場面を試して、不便なところを直しました。電話などで途中でアプリが閉じても、その日のうちは「続きから始める」で再開でき、単語帳に検索欄ができました。戻るボタンで60秒クイズや結果画面からアプリが閉じる、通知を押すと試験が消える、急いで2回押すと答えを見る前に進む問題も直しました', 'Nous avons essayé l’application en situation réelle et corrigé ce qui gênait. Si un appel ferme l’application en pleine leçon, « Reprendre où vous en étiez » la relance le jour même, et la liste de mots a une recherche. Le bouton retour ne ferme plus l’application depuis le quiz ou les résultats, une notification n’efface plus un examen en cours et un double appui ne saute plus la réponse', 'Wir haben die App in echten Alltagssituationen ausprobiert und Störendes behoben. Schließt ein Anruf die App mitten in der Lektion, geht es am selben Tag mit „Weitermachen“ weiter, und die Wortliste hat jetzt eine Suche. „Zurück“ beendet die App nicht mehr beim 60-Sekunden-Quiz oder im Ergebnis, eine Benachrichtigung löscht keine laufende Prüfung mehr und doppeltes Tippen überspringt die Lösung nicht mehr', 'Probamos la app en situaciones reales y corregimos lo que molestaba. Si una llamada cierra la app a mitad de lección, ese mismo día puedes seguir con «Seguir donde lo dejaste», y la lista de palabras ya tiene buscador. El botón atrás ya no cierra la app en el test de 60 segundos ni en los resultados, tocar una notificación ya no borra un examen en curso y un doble toque ya no se salta la respuesta', '按照实际使用场景试用并修复了不方便的地方。做题途中因来电等原因应用被关闭，当天可以点“从上次的地方继续”接着做；单词本新增搜索框。还修复了在60秒测验或结果页按返回会退出应用、点通知会让正在做的考试消失、快速连点会跳过答案的问题'],
  ['0.29.0', '새 버전이 나오면 팝업으로 알려 드려요. 무엇이 바뀌었는지 보고 “지금 업데이트”를 누르면 바로 적용돼요. “나중에”를 누르면 그날은 다시 묻지 않아요', 'A popup now tells you when a new version is out. See what changed and tap “Update now” to apply it right away. If you choose “Later”, it won’t ask again that day', '新しいバージョンが出るとポップアップでお知らせします。変更点を見て「今すぐアップデート」を押すとすぐに適用されます。「あとで」を押すと、その日はもう聞きません', 'Une fenêtre vous prévient quand une nouvelle version sort. Regardez ce qui change et touchez « Mettre à jour » pour l’appliquer tout de suite. Avec « Plus tard », elle ne revient pas ce jour-là', 'Ein Fenster meldet jetzt neue Versionen. Sieh dir die Änderungen an und tippe auf „Jetzt aktualisieren“, um sofort zu wechseln. Bei „Später“ wird an dem Tag nicht mehr gefragt', 'Ahora una ventana te avisa cuando hay una versión nueva. Mira qué cambia y toca «Actualizar ahora» para aplicarla al momento. Si eliges «Más tarde», no vuelve a preguntar ese día', '有新版本时会弹窗提醒。看看更新了什么，点“立即更新”马上生效。点“以后再说”，当天就不再提醒'],
  ['0.28.1', '설정을 바꿀 때마다 화면이 맨 위로 올라가던 것을 고쳤어요. 이제 보던 자리에 그대로 있어요. 단어장과 시험에서 급수를 고를 때, 첫 화면에서 다음 단원을 더 볼 때, 뒤에서 동기화가 끝났을 때도 마찬가지예요', 'Changing a setting no longer jumps the page back to the top. You stay where you were. The same goes for picking a level in Words and Exam, showing more units on the home screen, and when a sync finishes in the background', '設定を変えるたびに画面が一番上に戻っていたのを直しました。見ていた場所にそのまま留まります。単語帳や試験で級を選ぶとき、ホームで次の単元を表示するとき、裏で同期が終わったときも同じです', 'Modifier un réglage ne ramène plus la page tout en haut : vous restez où vous étiez. C’est aussi le cas quand vous choisissez un niveau dans Mots ou Examen, affichez plus d’unités à l’accueil ou quand une synchronisation se termine en arrière-plan', 'Beim Ändern einer Einstellung springt die Seite nicht mehr nach oben. Du bleibst, wo du warst. Das gilt auch, wenn du bei Wörtern oder Prüfung eine Stufe wählst, auf der Startseite weitere Lektionen einblendest oder im Hintergrund eine Synchronisierung endet', 'Al cambiar un ajuste, la página ya no salta al principio: te quedas donde estabas. También al elegir un nivel en Palabras o Examen, al mostrar más unidades en el inicio y cuando termina una sincronización en segundo plano', '更改设置时，页面不再跳回顶部，会停在原来的位置。在单词本和考试里选择级别、在首页显示更多单元，以及后台同步完成时也一样'],
  ['0.28.0', '앱을 켜면 복습부터 해요. 복습할 것이 있으면 팝업이 바로 뜨고, 그날 첫 복습(최대 20단어)을 끝내야 다른 학습이 열려요. 앱을 내려 뒀다가 30분 뒤나 다음 날 다시 열어도 똑같이 떠요. 한 번 끝낸 날에는 “나중에”로 넘길 수 있어요', 'The app now starts with your review. If anything is due, a popup appears right away, and the first review of the day (up to 20 words) opens everything else. It also appears when you come back after 30 minutes or on a new day. Once you’ve done one that day, you can choose “Later”', 'アプリを開くと、まず復習から始まります。復習するものがあるとすぐにポップアップが出て、その日最初の復習（最大20語）を終えるとほかの学習が開きます。30分以上たってから、または次の日に戻ったときも出ます。その日に1回終えたあとは「あとで」を選べます', 'L’appli commence maintenant par la révision. S’il y a quelque chose à réviser, une fenêtre s’affiche aussitôt, et la première révision du jour (20 mots au maximum) ouvre tout le reste. Elle s’affiche aussi quand vous revenez après 30 minutes ou un autre jour. Une fois la révision du jour faite, vous pouvez choisir « Plus tard »', 'Die App beginnt jetzt mit der Wiederholung. Ist etwas fällig, erscheint sofort ein Fenster, und die erste Wiederholung des Tages (höchstens 20 Wörter) öffnet alles andere. Es erscheint auch, wenn du nach 30 Minuten oder an einem neuen Tag zurückkommst. Nach der ersten Runde des Tages kannst du „Später“ wählen', 'La app empieza ahora por el repaso. Si hay algo pendiente, aparece enseguida una ventana, y el primer repaso del día (hasta 20 palabras) abre todo lo demás. También aparece al volver después de 30 minutos o en un día nuevo. Cuando ya hiciste uno ese día, puedes elegir «Más tarde»', '现在打开应用会先复习。有要复习的内容时会立刻弹出窗口，完成当天第一次复习（最多20个单词）后，其他学习才会打开。离开30分钟以上或第二天再打开时也会弹出。当天完成一次后，可以选择“以后再说”'],
  ['0.27.0', '듣기와 말하기 문제를 건너뛸 수 있어요. 소리를 듣거나 낼 수 없을 때 ⏭️ 건너뛰기를 누르면 틀린 것으로 치지 않고 넘어가요. 레슨·복습·스피드 퀴즈·시험에서 모두 돼요. 실력 테스트에서는 소리 없이 푸는 문제로 바꿔 줘요', 'You can now skip listening and speaking questions. When you can’t listen or talk, tap ⏭️ Skip to move on without it counting as wrong. It works in lessons, reviews, the speed quiz and exams. In skip-ahead tests you get a question without sound instead', 'リスニングとスピーキングの問題をスキップできるようになりました。音を聞いたり声を出したりできないときに⏭️スキップを押すと、不正解にならずに次へ進みます。レッスン・復習・スピードクイズ・試験で使えます。実力テストでは、音を使わない問題に替わります', 'Vous pouvez maintenant passer les questions d’écoute et d’oral. Si vous ne pouvez pas écouter ou parler, touchez ⏭️ Passer : ce n’est pas compté comme une erreur. Cela marche dans les leçons, les révisions, le quiz rapide et les examens. Dans les tests de niveau, la question est remplacée par une autre sans son', 'Hör- und Sprechaufgaben lassen sich jetzt überspringen. Wenn du gerade nicht hören oder sprechen kannst, tippe auf ⏭️ Überspringen; das zählt nicht als Fehler. Das geht in Lektionen, Wiederholungen, im Schnellquiz und in Prüfungen. Im Einstufungstest bekommst du stattdessen eine Aufgabe ohne Ton', 'Ahora puedes saltar las preguntas de escucha y de habla. Si no puedes escuchar o hablar, toca ⏭️ Saltar y sigues sin que cuente como error. Funciona en lecciones, repasos, el quiz rápido y los exámenes. En las pruebas de nivel se cambia por una pregunta sin sonido', '听力题和口语题现在可以跳过了。不方便听或说的时候，点⏭️跳过就能继续，不算答错。课程、复习、快速测验和考试里都能用。跳级测试中会换成不需要声音的题'],
  ['0.26.3', '화면을 내린 상태에서도 맨 위의 언어 바꾸기 버튼을 누를 수 있어요. 전에는 폰의 상태 표시줄(시계·배터리)과 겹쳐서 맨 위까지 올려야만 눌렸어요', 'The language button at the top now works even when the page is scrolled. Before, it slid under the phone’s status bar (clock and battery) and only worked after scrolling all the way up', '画面を下にスクロールしていても、一番上の言語切り替えボタンを押せるようになりました。これまではスマホのステータスバー（時計・電池）と重なり、一番上まで戻らないと押せませんでした', 'Le bouton de langue en haut fonctionne maintenant même quand la page a défilé. Avant, il passait sous la barre d’état du téléphone (heure et batterie) et il fallait remonter tout en haut', 'Die Sprachtaste oben funktioniert jetzt auch, wenn die Seite gescrollt ist. Vorher rutschte sie unter die Statusleiste des Handys (Uhr und Akku) und ließ sich erst ganz oben antippen', 'El botón de idioma de arriba ahora funciona aunque hayas bajado por la página. Antes quedaba debajo de la barra de estado del teléfono (hora y batería) y había que subir del todo', '页面向下滚动后，也能点击顶部的切换语言按钮了。以前它会被手机状态栏（时间、电量）挡住，必须滚动到最上面才能点'],
  ['0.26.2', '일곱 언어의 단어 약 3만 개를 발음 사전과 견줘 잘못된 발음 기호와 읽기 약 400곳을 바로잡았어요(독일어가 가장 많아요). 독일어 합성어처럼 긴 단어가 화면 밖으로 나가던 것도 고쳤어요. 이제 새 버전을 내기 전에 이런 오류를 자동으로 검사해요', 'Checked about 30,000 words in all seven languages against pronunciation dictionaries and fixed about 400 wrong pronunciations and readings (most in German). Long words such as German compounds no longer run off the screen. These checks now run automatically before every update', '7言語の単語約3万語を発音辞書と照らし合わせ、間違っていた発音記号と読みを約400か所直しました（ドイツ語が一番多いです）。ドイツ語の複合語のような長い単語が画面からはみ出す問題も直しました。これからは更新の前に毎回自動で検査します', 'Environ 30 000 mots des sept langues ont été comparés à des dictionnaires de prononciation et environ 400 erreurs de prononciation ou de lecture ont été corrigées (surtout en allemand). Les mots longs, comme les composés allemands, ne débordent plus de l’écran. Ces contrôles sont désormais automatiques avant chaque mise à jour', 'Rund 30.000 Wörter in allen sieben Sprachen wurden mit Aussprachewörterbüchern verglichen und etwa 400 falsche Lautschriften und Lesungen korrigiert (die meisten im Deutschen). Lange Wörter wie deutsche Komposita ragen nicht mehr über den Bildschirm hinaus. Diese Prüfungen laufen jetzt automatisch vor jedem Update', 'Comparamos unas 30 000 palabras de los siete idiomas con diccionarios de pronunciación y corregimos unos 400 errores de pronunciación y lectura (la mayoría en alemán). Las palabras largas, como los compuestos alemanes, ya no se salen de la pantalla. Ahora estas revisiones se hacen automáticamente antes de cada actualización', '把七种语言约3万个单词与发音词典逐一核对，改正了约400处错误的音标和读音（德语最多）。德语复合词这样的长单词也不再超出屏幕。今后每次更新前都会自动检查这类错误'],
  ['0.26.1', '영어 resume(이력서)를 “레주메이”로 바르게 읽어 줘요. 전에는 철자가 같은 “다시 시작하다(리줌)”로 읽고 발음 기호도 그렇게 적혀 있었어요. recall, torment, coordinate의 발음 기호와 tear(찢다)의 소리도 바로잡았어요', 'English “resume” (CV) is now read and written as “REZ-uh-may”, not like the verb “to resume”. Also fixed: the phonetic spelling of recall, torment and coordinate, and the sound of tear (to rip)', '英語の resume（履歴書）を「レジュメイ」と正しく読むようにしました。以前は同じつづりの動詞（再開する）の発音になっていました。recall・torment・coordinate の発音記号と tear（破る）の音も直しました', 'Le mot anglais « resume » (CV) est maintenant prononcé correctement, et non plus comme le verbe « to resume ». Corrigés aussi : la phonétique de recall, torment et coordinate, et le son de tear (déchirer)', 'Das englische „resume“ (Lebenslauf) wird jetzt richtig ausgesprochen und nicht mehr wie das Verb „to resume“. Ebenfalls korrigiert: die Lautschrift von recall, torment und coordinate sowie der Klang von tear (zerreißen)', 'La palabra inglesa «resume» (currículum) ya se pronuncia bien, y no como el verbo «to resume». También se corrigieron la fonética de recall, torment y coordinate y el sonido de tear (rasgar)', '英语 resume（简历）现在读音正确了，之前读成了同形动词“重新开始”的音。同时修正了 recall、torment、coordinate 的音标，以及 tear（撕）的发音'],
  ['0.26.0', '언어 데이터를 언어마다 한 벌로 정리했어요. 두 번째 언어부터는 이미 받은 파일을 같이 써서 더 적게 받아요. 처음 한 번 뒤에서 새 파일(언어마다 약 1~2MB)을 받아 바꾸고, 학습 기록은 그대로예요', 'Course data is now stored once per language. From your second course on, files you already have are reused, so downloads are smaller. The app switches over once in the background (about 1–2 MB per course), and your progress stays as it is', '言語データを言語ごとに1つにまとめました。2つ目の言語からは、すでに受け取ったファイルを共有するのでダウンロードが小さくなります。最初に一度だけ裏で新しいファイル（1言語あたり約1〜2MB）に切り替わり、学習記録はそのままです', 'Les données sont désormais rangées une seule fois par langue. Dès le deuxième cours, les fichiers déjà reçus sont réutilisés et le téléchargement est plus léger. L’appli fait le changement une fois en arrière-plan (environ 1 à 2 Mo par cours) et votre progression reste intacte', 'Die Sprachdaten liegen jetzt nur noch einmal pro Sprache vor. Ab dem zweiten Kurs werden vorhandene Dateien mitbenutzt, der Download wird also kleiner. Die App stellt einmalig im Hintergrund um (etwa 1–2 MB pro Kurs), dein Fortschritt bleibt erhalten', 'Los datos ahora se guardan una sola vez por idioma. A partir del segundo curso se reutilizan los archivos que ya tienes, así que la descarga es menor. La app hace el cambio una vez en segundo plano (unos 1–2 MB por curso) y tu progreso no cambia', '语言数据改为每种语言只存一份。从第二门语言开始会共用已下载的文件，下载量更小。应用会在后台自动切换一次（每门课程约1～2MB），学习记录保持不变'],
  ['0.25.0', '중국어 언어팩이 약 7MB에서 1MB대로 가벼워졌어요. 한자 획순 데이터는 쓰기 연습을 하고 싶을 때만 따로 받으면 돼요(설정 → 배울 언어, 또는 “쓰고 말하기” 레슨). 받지 않으면 한자 쓰기 대신 다른 문제가 나와요. 이미 받아 둔 획순은 그대로 쓸 수 있고, 필요 없으면 획순만 지울 수 있어요', 'The Chinese course download shrinks from about 7 MB to just over 1 MB. Stroke order data is now optional: get it only if you want to practice writing hanzi (Settings → Courses, or a “Write & speak” lesson). Without it, you get other questions instead. If you already have it, it keeps working, and you can delete just the stroke data', '中国語コースのダウンロードが約7MBから1MB台に軽くなりました。漢字の書き順データは、書く練習をしたいときだけ別に受け取れます（設定 → コース、または書く・話すレッスン）。受け取らない場合は、漢字を書く問題の代わりに別の問題が出ます。すでにある書き順データはそのまま使え、不要ならそれだけ削除できます', 'Le cours de chinois passe d’environ 7 Mo à un peu plus de 1 Mo. L’ordre des traits est désormais facultatif : téléchargez-le seulement si vous voulez vous exercer à écrire les hanzi (dans les réglages ou une leçon d’écriture). Sans lui, d’autres questions prennent le relais. S’il est déjà téléchargé, il reste utilisable et peut être supprimé séparément', 'Der Chinesischkurs schrumpft von etwa 7 MB auf gut 1 MB. Die Strichreihenfolge ist jetzt optional: Lade sie nur, wenn du Hanzi schreiben üben willst (in den Einstellungen oder in einer Schreiblektion). Ohne sie kommen stattdessen andere Aufgaben. Bereits geladene Daten funktionieren weiter und lassen sich einzeln löschen', 'El curso de chino baja de unos 7 MB a poco más de 1 MB. El orden de los trazos ahora es opcional: descárgalo solo si quieres practicar la escritura de hanzi (en Ajustes o en una lección de escritura). Sin él, salen otras preguntas en su lugar. Si ya lo tienes, sigue funcionando y puedes eliminarlo por separado', '中文课程的下载量从约7MB减到1MB多。汉字笔顺数据改为可选：想练习写汉字时再单独下载（在设置或写作课中）。不下载的话，会用其他题目代替写汉字。已经下载的笔顺可以继续使用，不需要时也可以单独删除'],
  ['0.24.0', '채점 화면에서 모르는 단어나 글자를 누르면 바로 뜻이 나와요. 문제 카드, 보기, 정답 문장, 시험 지문까지 모두 눌러 볼 수 있고, 조사·관사나 모양이 바뀐 동사도 뜻을 보여 줘요. 눌러 본 단어와 그 문장은 맞혔더라도 복습에 더 자주 나와요(되돌리기도 돼요)', 'After answering, tap any word or character to see its meaning: in the question, the choices, the answer and exam texts, including small words and changed verb forms. Words you look up, and their sentences, come up more often in reviews even if you were right (you can undo it)', '答え合わせの画面で、知らない単語や文字をタップするとすぐ意味が出ます。問題、選択肢、正解の文、試験の本文まで、助詞や活用した動詞も見られます。調べた単語とその文は、正解でも復習にもっと出ます（元に戻すこともできます）', 'Après la correction, touchez un mot ou un caractère pour voir son sens : question, choix, réponse et textes d’examen, y compris les petits mots et les verbes conjugués. Les mots consultés et leurs phrases reviennent plus souvent en révision, même après une bonne réponse (annulation possible)', 'Nach dem Antworten kannst du jedes Wort oder Zeichen antippen und siehst die Bedeutung: in Frage, Auswahl, Lösung und Prüfungstexten, auch bei kleinen Wörtern und gebeugten Verben. Nachgeschlagene Wörter und ihre Sätze kommen öfter in Wiederholungen, auch wenn du richtig lagst (lässt sich rückgängig machen)', 'Después de responder, toca cualquier palabra o carácter para ver su significado: en la pregunta, las opciones, la respuesta y los textos de examen, incluidas palabras pequeñas y verbos conjugados. Las palabras que consultes y sus frases saldrán más en los repasos, aunque hayas acertado (se puede deshacer)', '判分后，点不认识的单词或汉字就能马上看到意思：题目、选项、正确句子、考试短文都可以点，虚词和变形的动词也有解释。查过的单词和所在的句子，即使答对了也会更常出现在复习里（可以撤销）'],
  ['0.23.0', '시험 탭이 생겼어요! HSK·JLPT·TOEIC·DELF·Goethe·DELE·TOPIK 유형을 따라 새로 만든 문제 617개를 유형별로 풀거나 시간을 재며 모의고사로 풀 수 있어요. 객관식은 모두 5지선다가 되고 “모르겠어요” 버튼이 생겼어요. 맞혔더라도 이해 못한 문장이 있으면 골라 두세요. 뜻을 보여 주고 복습에 자주 다시 내요', 'New Exam tab! 617 new questions modeled on HSK, JLPT, TOEIC, DELF, Goethe, DELE and TOPIK, by question type or as a timed mock test. Multiple choice now has 5 choices and an “I don’t know” button. Even when you’re right, you can mark sentences you didn’t understand, and they come back often in reviews', '「試験」タブができました！HSK・JLPT・TOEIC・DELF・Goethe・DELE・TOPIKの形式にならった新しい問題617問を、形式別にも、時間を計る模擬試験でも解けます。選択問題は5択になり「わかりません」ボタンが付きました。正解でも、わからなかった文を選んでおけば復習で何度も出ます', 'Nouvel onglet Examen ! 617 questions inédites sur le modèle du HSK, JLPT, TOEIC, DELF, Goethe, DELE et TOPIK, par type ou en examen blanc chronométré. Les QCM ont maintenant 5 choix et un bouton « Je ne sais pas ». Même après une bonne réponse, marquez les phrases non comprises : elles reviendront souvent', 'Neuer Tab „Prüfung“! 617 neue Aufgaben nach dem Muster von HSK, JLPT, TOEIC, DELF, Goethe, DELE und TOPIK, nach Aufgabentyp oder als Probeprüfung mit Zeit. Auswahlaufgaben haben jetzt 5 Antworten und einen Knopf „Weiß ich nicht“. Auch bei richtiger Antwort kannst du unverstandene Sätze markieren; sie kommen dann oft wieder', '¡Nueva pestaña Examen! 617 preguntas nuevas según el modelo de HSK, JLPT, TOEIC, DELF, Goethe, DELE y TOPIK, por tipo o como simulacro con tiempo. Las preguntas tienen ahora 5 opciones y un botón «No lo sé». Aunque aciertes, puedes marcar las frases que no entendiste y volverán a menudo en los repasos', '新增“考试”页！617道仿HSK、JLPT、TOEIC、DELF、Goethe、DELE、TOPIK题型的新题，可以按题型练习，也可以计时模拟考试。选择题都改为五选一，并增加“不知道”按钮。即使答对了，也可以选出没看懂的句子，它们会经常出现在复习里'],
  ['0.22.0', '새로 배우는 것보다 복습을 더 많이 해요. 새 단어 레슨도 문제의 절반 이상이 전에 배운 단어이고, 복습할 단어가 쌓이면 새 단어보다 복습을 먼저 권해요. 한 번에 복습하는 단어도 12개에서 20개로 늘었어요', 'You now review more than you learn. Over half the questions in new-word lessons are words you already learned, and when reviews pile up the app suggests them before new words. A review now covers up to 20 words instead of 12', '新しい学習より復習が多くなりました。新しい単語のレッスンでも問題の半分以上が前に習った単語で、復習がたまると新しい単語より先に復習をすすめます。1回の復習も12語から20語に増えました', 'Vous révisez maintenant plus que vous n’apprenez. Dans les leçons de nouveaux mots, plus de la moitié des questions portent sur des mots déjà appris, et si les révisions s’accumulent, l’appli les propose d’abord. Une révision couvre jusqu’à 20 mots au lieu de 12', 'Du wiederholst jetzt mehr, als du neu lernst. Auch in Lektionen mit neuen Wörtern geht es in über der Hälfte der Fragen um bekannte Wörter, und wenn sich Wiederholungen ansammeln, schlägt die App sie zuerst vor. Eine Wiederholung umfasst bis zu 20 statt 12 Wörter', 'Ahora repasas más de lo que aprendes. En las lecciones de palabras nuevas, más de la mitad de las preguntas son de palabras ya aprendidas, y si se acumulan repasos, la app los propone primero. Cada repaso incluye hasta 20 palabras en vez de 12', '现在复习比学新内容更多。新单词课里一半以上的题目是以前学过的单词，待复习的单词积累起来时，会建议先复习再学新词。每次复习的单词也从12个增加到20个'],
  ['0.21.2', '업데이트할 때 깃허브 페이지로 넘어가지 않아요. 바뀐 내용만 앱 안에서 바로 받아 적용해요', 'Updates no longer send you to GitHub. The app downloads just what changed and applies it right here', 'アップデートのときにGitHubのページへ移動しなくなりました。変わった部分だけをアプリ内で受け取ってすぐ適用します', 'Les mises à jour ne vous envoient plus sur GitHub. L’appli télécharge seulement ce qui a changé et l’applique directement', 'Updates führen nicht mehr zu GitHub. Die App lädt nur das Geänderte und wendet es direkt an', 'Las actualizaciones ya no te llevan a GitHub. La app descarga solo lo que cambió y lo aplica aquí mismo', '更新时不再跳转到GitHub页面。应用内只下载有变化的内容并直接应用'],
  ['0.21.1', '문제를 맞힌 뒤에도 정답 화면이 저절로 넘어가지 않아요. 이제 계속 버튼을 눌러야 다음 문제로 가요', 'The answer screen no longer moves on by itself after a correct answer. It stays until you tap Continue', '正解しても答えの画面が自動で進まなくなりました。「続ける」を押すと次の問題へ進みます', 'Après une bonne réponse, l’écran de la solution ne passe plus tout seul. Il reste jusqu’à ce que vous touchiez « Continuer »', 'Nach einer richtigen Antwort geht es nicht mehr von selbst weiter. Die Lösung bleibt stehen, bis du auf „Weiter“ tippst', 'Al acertar, la pantalla de la solución ya no avanza sola. Se queda hasta que toques «Continuar»', '答对后，答案画面不再自动跳过。点“继续”才会进入下一题'],
  ['0.21.0', '반복 문제에 "뜻을 보고 문장 고르기" 5지선다가 섞여 나와요. 보기마다 병음 같은 읽기와 🔊 발음이 붙고, 틀리면 맞힐 때까지 다시 나와요. 식당·호텔·택시·쇼핑·직장·약속·공항처럼 출장과 여행에서 바로 쓰는 문장 96개도 새로 넣었어요', 'Reviews now mix in “choose the sentence” questions with 5 choices. Every choice shows its reading and a 🔊 button, and a sentence you miss comes back until you get it right. Also new: 96 ready-to-use sentences for restaurants, hotels, taxis, shopping, work, appointments and airports', '復習に「意味に合う文を選ぶ」5択問題が混ざって出ます。選択肢ごとに読み方と🔊が付き、間違えると正解するまでまた出ます。レストラン・ホテル・タクシー・買い物・仕事・約束・空港ですぐ使える文も96個増えました', 'Les révisions contiennent maintenant des questions « choisir la phrase » à 5 choix. Chaque choix a un bouton 🔊, et une phrase ratée revient jusqu\'à la bonne réponse. Nouveau aussi : 96 phrases utiles au restaurant, à l\'hôtel, en taxi, pour les achats, le travail, les rendez-vous et l\'aéroport', 'In Wiederholungen kommen jetzt Fragen „Wähle den Satz“ mit 5 Antworten vor. Jede Antwort hat eine 🔊-Taste, und ein falsch beantworteter Satz kommt wieder, bis er stimmt. Neu sind auch 96 Sätze für Restaurant, Hotel, Taxi, Einkaufen, Arbeit, Verabredungen und Flughafen', 'Los repasos ahora incluyen preguntas de «elige la frase» con 5 opciones. Cada opción tiene un botón 🔊, y la frase que falles vuelve a salir hasta que aciertes. También hay 96 frases nuevas para restaurantes, hoteles, taxis, compras, trabajo, citas y aeropuertos', '复习中会穿插“看意思选句子”的五选一题。每个选项都有读音和🔊发音，答错的句子会反复出现，直到答对。还新增了96个餐厅、酒店、出租车、购物、工作、约会、机场等场景的实用句子'],
  ['0.20.0', '단어가 또 두 배로 늘었어요! 일곱 언어 모두 약 2,400개에서 약 4,500~4,700개로, 새 단어마다 예문 2개씩. 정치·법·의학·경제·과학·관용 표현까지 넓혔어요. 새 단원은 과정 맨 뒤(③~⑥)에 붙어서 지금까지의 기록은 그대로예요', 'Twice the words again! All seven languages go from about 2,400 to 4,500–4,700 words, each new word with 2 example sentences, now covering politics, law, medicine, business, science and set phrases. New units come at the end (③–⑥), so your progress is unchanged', '単語がまた2倍になりました！7言語すべて約2,400語から約4,500〜4,700語へ、新しい単語には例文が2つずつ付きます。政治・法律・医学・経済・科学・慣用表現まで広がりました。新しいユニットはコースの最後（③〜⑥）に続くので、記録はそのままです', 'Encore deux fois plus de mots ! Les sept langues passent d’environ 2 400 à 4 500–4 700 mots, avec 2 phrases d’exemple par nouveau mot : politique, droit, médecine, économie, sciences et expressions. Les nouvelles unités sont à la fin (③ à ⑥) : vos progrès ne changent pas', 'Noch einmal doppelt so viele Wörter! Alle sieben Sprachen wachsen von etwa 2.400 auf 4.500–4.700 Wörter, jedes neue Wort mit 2 Beispielsätzen: Politik, Recht, Medizin, Wirtschaft, Wissenschaft und feste Wendungen. Die neuen Lektionen stehen am Ende (③–⑥), dein Lernstand bleibt erhalten', '¡Otra vez el doble de palabras! Los siete idiomas pasan de unas 2400 a entre 4500 y 4700 palabras, cada palabra nueva con 2 frases de ejemplo: política, derecho, medicina, economía, ciencia y expresiones hechas. Las unidades nuevas van al final (③ a ⑥), así que tu progreso no cambia', '单词又翻了一倍！七种语言都从约2400个增加到约4500～4700个，每个新单词配2个例句，涵盖政治、法律、医学、经济、科学和惯用表达。新单元接在课程最后（③～⑥），学习记录保持不变'],
  ['0.19.0', '이제 일곱 언어 모두 서로 배울 수 있어요! 외국인을 위한 한국어 과정(영어·중국어·일본어·프랑스어·독일어·스페인어로 배우는 한국어, 단어 약 2,500개)과 중국어로 배우는 과정·중국어 화면이 생겼어요', 'Learn Korean! A new Korean course for English, Chinese, Japanese, French, German and Spanish speakers (about 2,500 words, with romanization). Chinese speakers can now use the app in Chinese and learn all six other languages', '韓国語が学べるようになりました！約2,500語、ローマ字の読み付きです。中国語で学ぶコースと中国語の画面も加わりました', 'Apprenez le coréen ! Un nouveau cours d’environ 2 500 mots, avec la romanisation. L’app est aussi disponible en chinois, avec des cours pour les sinophones', 'Lerne Koreanisch! Ein neuer Kurs mit etwa 2.500 Wörtern und Umschrift. Die App gibt es jetzt auch auf Chinesisch, mit Kursen für Chinesischsprachige', '¡Aprende coreano! Un curso nuevo de unas 2500 palabras, con romanización. La app también está en chino, con cursos para hablantes de chino', '现在可以用中文学习了！新增用中文学习韩语、英语、日语、法语、德语和西班牙语的课程，应用界面也有中文了'],
  ['0.18.0', '레슨과 복습마다 예문 문제가 5개 이상 나와요. 문장의 뜻 고르기와 뜻에 맞는 문장 고르기가 번갈아 나옵니다', 'Every lesson and review now has at least 5 example sentence questions, alternating between choosing what a sentence means and choosing the sentence that matches a meaning', 'レッスンと復習のたびに例文の問題が5問以上出ます。文の意味を選ぶ問題と、意味に合う文を選ぶ問題が交互に出ます', 'Chaque leçon et chaque révision contient au moins 5 questions sur des phrases : choisir le sens d’une phrase, puis choisir la phrase qui correspond au sens', 'Jede Lektion und jede Wiederholung enthält jetzt mindestens 5 Satzaufgaben: abwechselnd die Bedeutung eines Satzes und den passenden Satz zu einer Bedeutung wählen', 'Cada lección y cada repaso tiene al menos 5 preguntas con frases: elegir qué significa una frase y elegir la frase que corresponde a un significado'],
  ['0.17.0', '단어가 두 배로 늘었어요! 여섯 언어 모두 약 1,200개에서 약 2,400개로, 새 단어마다 예문 2개씩. 새 단원은 기존 과정 뒤(HSK 4+·N3+·B2+)에 붙어서 지금까지의 기록은 그대로예요', 'Twice the words! All six languages go from about 1,200 to about 2,400 words, each new word with 2 example sentences. New units come after the existing course (HSK 4+, N3+, B2+), so your progress is unchanged', '単語が2倍になりました！6言語すべて約1,200語から約2,400語へ、新しい単語には例文が2つずつ付きます。新しいユニットは今までのコースの後（HSK 4+・N3+・B2+）に続くので、記録はそのままです', 'Deux fois plus de mots ! Les six langues passent d’environ 1 200 à environ 2 400 mots, avec 2 phrases d’exemple par nouveau mot. Les nouvelles unités suivent le parcours existant (HSK 4+, N3+, B2+) : vos progrès ne changent pas', 'Doppelt so viele Wörter! Alle sechs Sprachen wachsen von etwa 1.200 auf etwa 2.400 Wörter, jedes neue Wort mit 2 Beispielsätzen. Die neuen Lektionen folgen auf den bisherigen Kurs (HSK 4+, N3+, B2+), dein Lernstand bleibt erhalten', '¡El doble de palabras! Los seis idiomas pasan de unas 1200 a unas 2400 palabras, cada palabra nueva con 2 frases de ejemplo. Las unidades nuevas van después del curso actual (HSK 4+, N3+, B2+), así que tu progreso no cambia'],
  ['0.16.1', '설정의 "지금 업데이트 확인"에서 새 설치 파일이 필요하면 바로 받는 버튼이 나와요. 새 버전을 확인하지 못했을 때 "최신 버전"이라고 잘못 나오던 문제도 고쳤어요', '“Check for updates” in Settings now shows a download button when a new install file is needed, and no longer says “up to date” when the check failed', '設定の「アップデートを確認」で、新しいインストールファイルが必要なときはダウンロードボタンが出ます。確認に失敗したのに「最新です」と表示される問題も直しました', 'Dans les réglages, « Rechercher des mises à jour » affiche un bouton de téléchargement quand un nouveau fichier est nécessaire, et n’indique plus « à jour » si la vérification a échoué', '„Nach Updates suchen“ zeigt jetzt einen Download-Knopf, wenn eine neue Installationsdatei nötig ist, und meldet nicht mehr „aktuell“, wenn die Prüfung fehlgeschlagen ist', '«Buscar actualizaciones» muestra ahora un botón de descarga cuando hace falta un nuevo archivo, y ya no dice «al día» si la comprobación falló'],
  ['0.16.0', '학습 기록을 구글 드라이브나 OneDrive에 자동으로 동기화할 수 있어요(설정 → 클라우드 동기화). 폰을 바꾸거나 여러 기기에서 공부해도 기록이 합쳐져요. 이번엔 새 설치 파일(APK)이 필요해요', 'Sync your progress with Google Drive or OneDrive automatically (Settings → Cloud sync), so it follows you to a new phone or other devices. This update needs the new app file (APK)', 'Google ドライブや OneDrive に学習記録を自動同期できます(設定 → クラウド同期)。機種変更やほかの端末でも記録がまとまります。今回は新しいアプリファイル(APK)が必要です', 'Synchronisez vos progrès avec Google Drive ou OneDrive automatiquement (Réglages → Synchronisation cloud) : ils vous suivent sur un nouveau téléphone ou d’autres appareils. Cette mise à jour nécessite le nouveau fichier de l’appli (APK)', 'Synchronisiere deinen Lernstand automatisch mit Google Drive oder OneDrive (Einstellungen → Cloud-Sync), damit er dir auf ein neues Handy oder andere Geräte folgt. Dieses Update braucht die neue App-Datei (APK)', 'Sincroniza tu progreso con Google Drive u OneDrive automáticamente (Ajustes → Sincronización en la nube) para tenerlo en un móvil nuevo u otros dispositivos. Esta actualización necesita el nuevo archivo de la app (APK)'],
  ['0.15.0', '알림이 생겼어요: 그날 공부를 안 하면 밤 10시까지 계속 알려 드리고, 원하는 시각이나 몇 시간마다 예문·복습 문제를 보내 드려요(설정 → 알림). 알림은 화면 위에 배너로 떠요. 기록 탭의 실력 분석에서 잘하는 부분과 더 연습할 부분을, 취약한 단어와 문장에서 자주 틀리는 단어·문장을 보고 바로 연습할 수 있어요. 오래전에 외운 단어도 최대 90일에 한 번은 다시 나와요. 이번엔 새 설치 파일(APK)이 필요해요', 'Notifications: if you skip a day we keep reminding you until 10 PM, and you can get example sentences and review questions at set times or every few hours (Settings → Notifications). Notifications pop up as banners. Stats now shows a skill analysis plus the words and sentences you miss most, with one-tap practice. Even old words now come back at least every 90 days. This update needs the new APK', '通知が追加されました：その日に勉強しないと夜10時まで通知し、決めた時刻や数時間ごとに例文・復習問題を送ります（設定 → 通知）。通知はバナーで表示されます。記録タブの実力分析と、苦手な単語・文の一覧からすぐ練習できます。昔覚えた単語も最低90日に一度は出てきます。今回は新しいAPKが必要です', 'Notifications : si vous sautez un jour, rappels jusqu\'à 22 h, et phrases ou questions de révision à heures fixes ou toutes les X heures (Paramètres → Notifications). Les notifications s\'affichent en bannière. Stats montre une analyse des compétences et les mots et phrases que vous ratez le plus, avec entraînement en un geste. Même les vieux mots reviennent au moins tous les 90 jours. Cette mise à jour nécessite le nouvel APK', 'Benachrichtigungen: An Tagen ohne Lernen erinnern wir dich bis 22 Uhr, und zu festen Zeiten oder alle paar Stunden kommen Beispielsätze und Wiederholungsfragen (Einstellungen → Benachrichtigungen). Benachrichtigungen erscheinen als Banner. Statistik zeigt eine Fähigkeitsanalyse und die Wörter und Sätze, die du am häufigsten falsch hast, mit Üben per Tipp. Auch alte Wörter kommen mindestens alle 90 Tage wieder. Dieses Update braucht die neue APK', 'Notificaciones: si no estudias un día, te avisamos hasta las 22:00, y puedes recibir frases y preguntas de repaso a horas fijas o cada pocas horas (Ajustes → Notificaciones). Los avisos aparecen como banner. Estadísticas muestra un análisis de habilidades y las palabras y frases que más fallas, con práctica en un toque. Incluso las palabras antiguas vuelven al menos cada 90 días. Esta actualización necesita el nuevo APK'],
  ['0.14.0', '실력 테스트로 건너뛰기: 이미 아는 단원은 테스트를 보고 통과하면 건너뛸 수 있어요(학습 화면 위 ⏩ 버튼이나 단원 옆 ⏩)', 'Skip ahead with a test: pass a quick test to skip units you already know (⏩ at the top of the path or next to a unit)', '実力テストでスキップ：知っているユニットはテストに合格すればスキップできます（学習画面の上の ⏩ か、ユニット横の ⏩）', 'Avancez grâce à un test : réussissez un test rapide pour passer les unités que vous connaissez (⏩ en haut du parcours ou à côté d\'une unité)', 'Mit einem Test überspringen: Bestehe einen kurzen Test, um Lektionen zu überspringen, die du schon kannst (⏩ oben im Pfad oder neben einer Lektion)', 'Salta con una prueba: aprueba una prueba rápida para saltarte las lecciones que ya sabes (⏩ arriba del camino o junto a una lección)'],
  ['0.13.2', '뜻이 같은 단어(我们·咱们 = 우리처럼)나 소리가 같은 단어가 보기로 함께 나오지 않아요. 결과창이 떠도 아래 보기까지 스크롤해서 볼 수 있어요', 'Answer choices no longer include two words with the same meaning or sound, and you can scroll to see every choice while the result panel is open', '意味が同じ単語や発音が同じ単語が選択肢に一緒に出なくなりました。結果パネルが出ていても、下の選択肢までスクロールして見られます', 'Les choix ne contiennent plus deux mots de même sens ou de même son, et on peut faire défiler jusqu’au dernier choix quand le résultat est affiché', 'Die Antworten enthalten keine zwei Wörter mit gleicher Bedeutung oder gleichem Klang mehr, und du kannst bei geöffnetem Ergebnis bis zur letzten Antwort scrollen', 'Las opciones ya no incluyen dos palabras con el mismo significado o sonido, y puedes desplazarte hasta la última opción con el resultado abierto'],
  ['0.13.1', '듣기 문제가 뜨면 🔊를 누르지 않아도 소리가 바로 나요. 앱을 막 켰을 때나 인터넷이 약할 때 소리가 안 나던 문제도 고쳤어요', 'Listening questions now play the sound right away, without tapping 🔊. Fixed silent audio right after opening the app or on a weak connection', '聞き取り問題が出たら🔊を押さなくてもすぐ音が出ます。アプリを開いた直後や通信が弱いときに音が出なかった問題も直しました', 'Les questions d\'écoute jouent le son tout de suite, sans toucher 🔊. Correction du son muet juste après l\'ouverture de l\'app ou avec une connexion faible', 'Hörfragen spielen den Ton jetzt sofort ab, ohne 🔊 zu tippen. Behoben: kein Ton direkt nach dem Öffnen der App oder bei schwacher Verbindung', 'Las preguntas de escucha suenan enseguida, sin tocar 🔊. Arreglado el audio mudo justo al abrir la app o con conexión débil'],
  ['0.13.0', '스페인어를 쓰는 사람도 배울 수 있어요: 스페인어로 배우는 영어·중국어·일본어·프랑스어·독일어 과정과 스페인어 화면. 이제 다섯 언어 모두 서로 배울 수 있어요', 'Spanish speakers can now learn too: English, Chinese, Japanese, French and German courses in Spanish, with the app in Spanish', 'スペイン語でも学べるようになりました：スペイン語で学ぶ英語・中国語・日本語・フランス語・ドイツ語のコースと、スペイン語の画面', 'Les hispanophones peuvent maintenant apprendre aussi : cours d\'anglais, de chinois, de japonais, de français et d\'allemand en espagnol, et l\'app en espagnol', 'Jetzt kann man auch auf Spanisch lernen: Englisch-, Chinesisch-, Japanisch-, Französisch- und Deutschkurse auf Spanisch, und die App auf Spanisch', 'Ahora también puedes aprender en español: cursos de inglés, chino, japonés, francés y alemán en español, y la app en español'],
  ['0.12.0', '독일어를 쓰는 사람도 배울 수 있어요: 독일어로 배우는 영어·중국어·일본어·프랑스어·스페인어 과정과 독일어 화면', 'German speakers can now learn too: English, Chinese, Japanese, French and Spanish courses in German, with the app in German', 'ドイツ語でも学べるようになりました：ドイツ語で学ぶ英語・中国語・日本語・フランス語・スペイン語のコースと、ドイツ語の画面', 'Les germanophones peuvent maintenant apprendre aussi : cours d\'anglais, de chinois, de japonais, de français et d\'espagnol en allemand, et l\'app en allemand', 'Jetzt kannst du auch auf Deutsch lernen: Englisch-, Chinesisch-, Japanisch-, Französisch- und Spanischkurse auf Deutsch, und die App auf Deutsch'],
  ['0.11.0', '프랑스어를 쓰는 사람도 배울 수 있어요: 프랑스어로 배우는 영어·중국어·일본어·독일어·스페인어 과정과 프랑스어 화면', 'French speakers can now learn too: English, Chinese, Japanese, German and Spanish courses in French, with the app in French', 'フランス語でも学べるようになりました：フランス語で学ぶ英語・中国語・日本語・ドイツ語・スペイン語のコースと、フランス語の画面', 'Vous pouvez maintenant apprendre en français : cours d\'anglais, de chinois, de japonais, d\'allemand et d\'espagnol en français, et l\'app en français'],
  ['0.10.0', '일본어를 쓰는 사람도 배울 수 있어요: 일본어로 배우는 영어·중국어·프랑스어·독일어·스페인어 과정과 일본어 화면', 'Japanese speakers can now learn too: English, Chinese, French, German and Spanish courses in Japanese, with the app in Japanese', '日本語でも学べるようになりました：日本語で学ぶ英語・中国語・フランス語・ドイツ語・スペイン語のコースと、日本語の画面'],
  ['0.9.0', '처음 켤 때 내가 쓰는 언어를 먼저 골라요(설정에서 바꿀 수 있어요). 영어를 쓰는 사람도 배울 수 있어요: 영어로 배우는 중국어·일본어·프랑스어·독일어·스페인어 과정과 영어 화면', 'English speakers can now learn too: Chinese, Japanese, French, German and Spanish courses in English, with the app in English. Pick your language in Settings'],
  ['0.8.3', '처음 켤 때 내가 쓰는 언어를 먼저 고르고, 그 다음 배울 언어를 골라요 (설정 → 내가 쓰는 언어에서 바꿀 수 있어요)', 'Pick your own language first, then the language to learn (change it in Settings)'],
  ['0.8.2', '새 로고! 한 언어(学)가 아니라 가·A·あ·学 네 글자로 여러 언어를 담았어요', 'New logo with 가·A·あ·学 for many languages'],
  ['0.8.1', '영어·일본어·프랑스어·독일어·스페인어 단어를 중국어만큼(각 약 1,200개, 예문 2,400개) 늘렸어요'],
  ['0.8.0', '영어·일본어·프랑스어·독일어·스페인어 추가! 배우고 싶은 언어만 골라 내려받아요 (설정 → 배울 언어). 중국어 기록은 그대로예요'],
  ['0.7.6', '한자 쓰기에서 🔍 크게 버튼으로 쓰는 칸을 크게 키울 수 있어요'],
  ['0.7.5', '복습·60초 퀴즈 버튼이 화면 아래에 늘 떠 있어요'],
  ['0.7.4', '업데이트가 끝나면 이렇게 알려 드려요'],
  ['0.7.3', '60초 퀴즈에서도 답한 뒤 정답(한자·병음·뜻)과 발음을 보여 줘요'],
  ['0.7.2', '새 버전을 받는 동안 진행률이 보여요'],
  ['0.7.1', '맞혀도 정답 정보를 크게 보여 주고 발음을 끝까지 들려줘요'],
  ['0.7.0', '앱 안에서 바로 업데이트, 레슨마다 전에 배운 단어(틀린 단어 먼저) 섞기'],
];
// 오픈소스 저장소: 앱은 여기서 단어·언어 데이터와 새 버전 정보를 읽어 옵니다.
const REPO = 'qkaTlehdrnf/daily-lang';
const REPO_BRANCH = 'main';
const NATIVE = !!(window.Native && window.Native.isNative);
const STORE_KEY = 'daily-lang:v2';
const SCHEMA = 4;
const TARGET_RECALL = 0.9;   // 기억할 확률이 90%로 떨어질 즈음 복습
const KNOWN_STABILITY = 21;  // 기억 안정도가 3주를 넘으면 "외움"
// 아무리 잘 외운 단어도 복습에서 빠지지 않게: 다음 복습까지 최대 90일. 간격은 늘어나도(빈도는 줄어도) 없어지지 않아요.
const MAX_INTERVAL = 90;

const $app = document.getElementById('app');

/* ================= 화면 글자 번역 =================
   앱 화면의 글자는 한국어 원문을 열쇠로 삼아, 내가 쓰는 언어(설정 → 내가 쓰는 언어)의 번역을 찾아 씁니다.
   - 한국어 화자: 원문 그대로
   - 번역이 있는 언어: 그 번역 (영어·일본어·프랑스어·독일어·스페인어·중국어)
   - 번역이 아직 없는 언어: 영어 (한국어보다 읽을 수 있는 사람이 많아서)
   (따로 파일로 두지 않는 까닭: 이미 설치된 앱의 바로 업데이트는 정해진 파일만 받아서, 새 파일은 못 받아요)
   새 문구를 넣을 때는 tr('한국어 문구')로 감싸고, 아래 표에 같은 열쇠로 번역을 추가하세요.
   {n} 처럼 중괄호로 쓴 곳은 tr('…', { n: 3 }) 으로 채워집니다. */
const UI_TEXT = {
  en: {
    '단원 시험': 'Unit test',
    '단원 단어를 모두 맞혀야 다음 단원이 열려요': 'Get every word in the unit right to open the next one',
    '단어마다 두 번씩 물어요. 틀린 단어만 배우고 다시 시험 보면 돼요. 앞 단원에서 틀렸던 단어도 몇 개 같이 나와요.': 'Each word is asked twice. If you miss some, relearn just those and try again. A few words you missed in earlier units come up too.',
    '시험 통과 단어 {a}/{b}': 'Words passed {a}/{b}',
    '모르는 단어 {n}개 배우기': 'Learn the {n} words you don’t know yet',
    '시험 보기': 'Take the test',
    '단원 시험 통과!': 'Unit test passed!',
    '이 단원의 단어를 모두 맞혔어요.': 'You got every word in this unit right.',
    '아직 통과하지 못했어요': 'Not passed yet',
    '틀린 단어만 다시 배우고 시험 보면 돼요. 이 단원에서 맞힌 단어는 통과한 것으로 남아요.': 'Just relearn the words you missed and try again. Words you got right in this unit stay passed.',
    '안 배운 단어': 'New words',
    '틀린 단어는 배운 뒤에 시험에 다시 나와요.': 'Words you miss come back in the test after you relearn them.',
    '시험': 'Exam',
    '시험 문제를 아직 받지 못했어요. 인터넷에 연결하고 앱을 다시 열어 주세요.': 'The exam questions haven\'t been downloaded yet. Connect to the internet and reopen the app.',
    '어휘·문법': 'Vocabulary & grammar',
    '읽기': 'Reading',
    '쓰기': 'Writing',
    '푼 문제': 'Answered',
    '틀린 문제': 'Wrong',
    '모의고사 ({n}문제, {m}분)': 'Mock test ({n} questions, {m} min)',
    '틀린 문제 다시 풀기 ({n}개)': 'Retry wrong questions ({n})',
    '이해 못한 문장 복습 ({n}개)': 'Review sentences you didn\'t get ({n})',
    '실제 시험 유형을 따라 새로 만든 연습 문제예요. 시험 기관의 기출문제가 아니고, 보기 수는 5개로 맞췄어요.': 'These are new practice questions modeled on the real exam. They are not past papers from the test organization, and choices are set to 5.',
    '순서에 맞게 놓으세요': 'Put them in the right order',
    '괄호에 들어갈 한자를 쓰세요': 'Write the character for the blank',
    '듣고 질문에 맞는 답을 고르세요': 'Listen and answer the question you hear',
    '듣고 알맞은 대답을 고르세요': 'Listen and choose the best reply',
    '밑줄 친 말에 맞는 것을 고르세요': 'Choose what matches the underlined part',
    '빈칸에 알맞은 것을 고르세요': 'Choose what fits the blank',
    '알맞은 답을 고르세요': 'Choose the best answer',
    '지금 그만두면 이번 문제 묶음이 끝나요. 그만할까요?': 'Leaving now ends this set. Stop?',
    '내가 고른 답': 'Your answer',
    '모의고사 결과': 'Mock test result',
    '문제별 풀이': 'Question by question',
    '눌러서 풀이를 보고, 이해 못한 문장을 고르세요.': 'Tap a question to check it and mark sentences you didn\'t get.',
    '이해 못한 문장': 'Didn\'t get it',
    '이해 못한 문장이 있어요': 'I didn\'t get every sentence',
    '모르는 단어를 누르면 뜻이 보이고, 복습에 더 자주 나와요.': 'Tap a word you don\'t know to see its meaning. It will come up more often in reviews.',
    '복습에 더 자주 나와요': 'More often in reviews',
    '되돌리기': 'Undo',
    '되돌렸어요': 'Undone',
    '이 단어는 아직 사전에 없어요.': 'This word isn\'t in the dictionary yet.',
    '문장 뜻': 'Sentence',
    '이해 못했어요': 'I didn\'t get it',
    '이해하지 못한 문장을 모두 고르세요. 뜻을 보여 주고, 복습에 자주 다시 내요.': 'Pick every sentence you didn\'t understand. They\'ll come back often in your reviews.',
    '경성': 'Neutral tone',
    '병음': 'Pinyin',
    '한자': 'Hanzi',
    '히라가나': 'Hiragana',
    '단어': 'Word',
    '발음기호': 'IPA',
    '로마자': 'Romanization',
    '한글로 직접 쓰고(로마자로 쳐도 돼요) 소리 내어 말하는 연습': 'Type words in Hangul (romanization works too) and say them out loud',
    '한글로 써도, 로마자로 써도 정답이에요. 띄어쓰기는 상관없어요.': 'You can type in Hangul or in romanization. Spacing doesn\'t matter.',
    '예: 학교 또는 hakgyo': 'e.g. 학교 or hakgyo',
    '새 단어 1': 'New words 1',
    '새 단어를 보고 바로 떠올려 보는 연습': 'See new words and practice recalling them right away',
    '새 단어 2': 'New words 2',
    '소리와 성조': 'Sounds & tones',
    '여러 목소리로 듣고 성조와 발음을 구별하는 연습': 'Listen to different voices and tell tones and sounds apart',
    '쓰고 말하기': 'Write & speak',
    '한자를 직접 쓰고, 병음을 입력하고, 소리 내어 말하는 연습': 'Write characters, type pinyin and say words out loud',
    '문장 만들기': 'Build sentences',
    '배운 단어로 문장을 직접 조립하는 연습': 'Put sentences together from the words you learned',
    '듣기': 'Listen',
    '여러 목소리로 듣고 발음을 구별하는 연습': 'Listen to different voices and tell sounds apart',
    '히라가나로 직접 입력하고(로마자로 쳐도 돼요) 소리 내어 말하는 연습': 'Type in hiragana (romaji works too) and say words out loud',
    '철자를 직접 쓰고 소리 내어 말하는 연습': 'Spell words yourself and say them out loud',
    '철자는 맞아요! 성조까지 쓰면 더 좋아요.': 'Spelling is right! Even better with the tones.',
    '철자는 맞아요! 악센트까지: {w}': 'Spelling is right! With accents: {w}',
    '관사까지 같이 외우면 좋아요: {w}': 'Try to learn it with the article: {w}',
    '한국어': 'English',
    '문장': 'Sentence',
    '성조': 'Tone',
    '성조 듣기': 'Hear the tone',
    '문장 속 단어 뜻': 'Word in context',
    '빈칸 채우기': 'Fill in the blank',
    '문장 듣기': 'Sentence audio',
    '{L} 문장': '{L} sentence',
    '{R} 쓰기': 'Write {R}',
    '받아쓰기': 'Dictation',
    '듣고 문장 만들기': 'Listen & build',
    '말하기': 'Speak',
    '따라 말하기': 'Repeat after me',
    '한자 쓰기': 'Write hanzi',
    '짝 맞추기': 'Match pairs',
    '새 단어': 'New word',
    '1성 ¯': '1st tone ¯',
    '2성 ˊ': '2nd tone ˊ',
    '3성 ˇ': '3rd tone ˇ',
    '4성 ˋ': '4th tone ˋ',
    '맞아요': 'True',
    '아니에요': 'False',
    '새 버전 받는 중': 'Downloading update',
    '바꾸는 중…': 'Updating…',
    '앱을 다시 켜 주세요': 'Please restart the app',
    '학습': 'Learn',
    '단어장': 'Words',
    '기록': 'Stats',
    '설정': 'Settings',
    '배울 언어 바꾸기': 'Change course',
    '연속 학습': 'Streak',
    '오늘 목표': 'Daily goal',
    '단원 {n}': 'Unit {n}',
    '잊어 가는 단어 복습': 'Review fading words',
    '시작!': 'Start!',
    '모든 레슨 완료!': 'All lessons done!',
    '복습과 자유 연습으로 실력을 유지하세요.': 'Keep your skills fresh with reviews and free practice.',
    '지난 단원 보기': 'Show earlier units',
    '다음 단원 미리 보기 ({n}개 더)': 'Preview next units ({n} more)',
    'v{v} 적용': 'Apply v{v}',
    '새 버전': 'Update',
    '복습': 'Review',
    '60초': '60s',
    '최고 {n}': 'best {n}',
    '다시 하기 (+5 XP)': 'Practice again (+5 XP)',
    '시작하기 (+10 XP)': 'Start (+10 XP)',
    '단어 {n}개': '{n} words',
    '배우는 중': 'Learning',
    '배우기': 'Learn',
    '받기': 'Download',
    '배운 단어 {n}개': '{n} words learned',
    '다시 받으면 이어서 해요': 'download again to pick up where you left off',
    '지우기': 'Delete',
    '받는 중…': 'Downloading…',
    '다시 시도': 'Try again',
    '내려받지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.': 'Couldn\'t download. Check your internet connection and tap again.',
    '{L} 언어팩을 지울까요? ({size})\n학습 기록은 남아 있어서 다시 받으면 이어서 할 수 있어요.': 'Delete the {L} course? ({size})\nYour progress is kept, so you can continue if you download it again.',
    '무엇을 배울까요?': 'What do you want to learn?',
    '배우고 싶은 언어만 내려받아요. 나중에 설정에서 더 받거나 지울 수 있어요.': 'Download only the languages you want. You can add or remove more later in Settings.',
    '{L}로 배우는 과정': 'Courses for {L} speakers',
    '쓰는 언어 바꾸기': 'Change my language',
    '{L} 계속 배우기': 'Continue {L}',
    '다른 언어 받기': 'Get another language',
    '{L} 언어팩 받는 중…': 'Downloading {L}…',
    '처음 한 번만 받아요 ({size})': 'Only needed the first time ({size})',
    '그만하기': 'Quit',
    '앞에서 본 단어 다시 보기': 'Look back at earlier words',
    '앞에서 본 단어': 'Earlier words',
    '눌러서 발음을 들어 보세요. 지금 문제의 단어는 빠져 있어요.': 'Tap to hear the pronunciation. The word in the current question isn\'t shown.',
    '문제로 돌아가기': 'Back to the question',
    '이어서 하기 ({i}/{n})': 'Continue where you left off ({i}/{n})',
    '단어나 뜻으로 찾기': 'Search words or meanings',
    '찾는 단어가 없어요.': 'No matching words.',
    '{n}개 가운데 {m}개만 보여요. 더 길게 써 보세요.': 'Showing {m} of {n}. Type more to narrow it down.',
    '지금 그만두면 이번 레슨 진행이 사라져요. 그만할까요?': 'If you quit now, this lesson\'s progress will be lost. Quit?',
    '예문': 'Example',
    '단어를 누르면 뜻이 보여요': 'Tap a word to see its meaning',
    '이전 예문': 'Previous example',
    '다음 예문': 'Next example',
    '이전 단어': 'Previous word',
    '다음 단어': 'Next word',
    '지금 단어로 돌아가기': 'Back to the current word',
    '알겠어요': 'Got it',
    '천천히': 'Slow',
    '무슨 뜻일까요?': 'What does it mean?',
    '{L}로 뭘까요?': 'How do you say it in {L}?',
    '듣고 맞는 단어를 고르세요': 'Listen and pick the word',
    '듣고 뜻을 고르세요': 'Listen and pick the meaning',
    '성조가 맞는 발음을 고르세요': 'Pick the pronunciation with the right tones',
    '몇 성일까요? 잘 듣고 고르세요': 'Which tone is it? Listen carefully',
    '이 발음의 한자는?': 'Which characters are pronounced like this?',
    '이렇게 읽는 단어는?': 'Which word is read like this?',
    '어떻게 읽을까요?': 'How is it read?',
    '뜻이 맞을까요?': 'Is this the right meaning?',
    '표시한 단어는 무슨 뜻일까요?': 'What does the highlighted word mean?',
    '빈칸에 들어갈 단어는?': 'Which word fills the blank?',
    '이 문장은 무슨 뜻일까요?': 'What does this sentence mean?',
    '문장을 듣고 뜻을 고르세요': 'Listen to the sentence and pick the meaning',
    '{L}로 맞게 옮긴 문장은?': 'Which is the correct {L} sentence?',
    '짝을 맞춰 보세요': 'Match the pairs',
    '듣고 문장을 만들어 보세요': 'Listen and build the sentence',
    '{L}로 옮겨 보세요': 'Translate into {L}',
    '확인': 'Check',
    '{n}글자': '{n} letters',
    '병음을 입력해 보세요': 'Type the pinyin',
    '어떻게 읽는지 히라가나로 써 보세요': 'Write how it is read in hiragana',
    '듣고 받아쓰세요': 'Listen and write what you hear',
    '듣고 {R}로 받아쓰세요': 'Listen and write it in {R}',
    '{L}로 써 보세요': 'Write it in {L}',
    '{L}로 어떻게 말할까요? {R}로 써 보세요': 'How do you say it in {L}? Write it in {R}',
    '예: ni3 hao3 → nǐ hǎo, 또는 nihao': 'e.g. ni3 hao3 → nǐ hǎo, or nihao',
    '예: taberu → たべる': 'e.g. taberu → たべる',
    '철자를 입력하세요': 'Type the spelling',
    '성조는 숫자(1~4)로 써요. 성조 없이 써도 철자가 맞으면 정답이에요.': 'Type tones as numbers (1–4). Correct spelling without tones also counts.',
    '로마자로 치면 히라가나로 바뀌어요. ん은 nn, 작은 っ는 자음 두 번(kitte), 장음 ー는 -': 'Romaji turns into hiragana. ん is nn, small っ is a double consonant (kitte), long ー is -',
    'ä·ö·ü·ß 대신 ae·oe·ue·ss로 써도 돼요. 대소문자는 상관없어요.': 'You can type ae·oe·ue·ss instead of ä·ö·ü·ß. Capitalization doesn\'t matter.',
    '대소문자는 상관없어요.': 'Capitalization doesn\'t matter.',
    '악센트(é, ñ 등)를 빼고 써도 철자가 맞으면 정답이에요.': 'Correct spelling without accents (é, ñ…) also counts.',
    '모르겠어요': 'I don\'t know',
    '문장을 듣고 따라 말해 보세요': 'Listen and repeat the sentence',
    '소리 내어 말해 보세요': 'Say it out loud',
    '먼저 듣기': 'Listen first',
    '버튼을 누르고 말하세요': 'Tap the button and speak',
    '괜찮아요. 발음을 듣고 한 번 더 따라 해 보세요.': 'That\'s okay. Listen to the pronunciation and try once more.',
    '듣고 있어요…': 'Listening…',
    '들린 말': 'Heard',
    '(없음)': '(nothing)',
    '한 번 더 해 볼까요?': 'Try once more?',
    '마이크 권한이 필요해요. 아래 버튼으로 넘어갈 수 있어요.': 'Microphone permission is needed. You can skip with the button below.',
    '음성 인식을 쓸 수 없어요. 아래 버튼으로 넘어가세요.': 'Speech recognition isn\'t available. Skip with the button below.',
    '획순대로 써 보세요': 'Write it in stroke order',
    '한자 쓰기 연습 (선택)': 'Hanzi writing practice (optional)',
    '획순 데이터를 받으면 손으로 한자를 쓰는 문제가 나와요. 없어도 다른 문제로 다 배울 수 있어요.': 'Get the stroke data to practice writing hanzi by hand. You can learn everything without it, too.',
    '획순 데이터 {size} 받음': 'Stroke data downloaded ({size})',
    '획순 받기 ({size})': 'Get stroke data ({size})',
    '획순 지우기': 'Delete stroke data',
    '획순 데이터를 지울까요? ({size})\n한자 쓰기 문제 대신 다른 문제가 나와요. 언제든 다시 받을 수 있어요.': 'Delete the stroke data? ({size})\nOther questions will replace hanzi writing. You can download it again anytime.',
    '병음을 입력하고 소리 내어 말하는 연습': 'Type pinyin and speak out loud',
    '획순 보기': 'Show strokes',
    '작게': 'Smaller',
    '크게': 'Bigger',
    '칸 안에 손가락으로 한 획씩 그어 보세요': 'Draw one stroke at a time inside the box',
    '획순을 한 번 더 보고 다시 써 보세요.': 'Watch the stroke order again and try once more.',
    '좋아요!': 'Nice!',
    '정확해요!': 'Correct!',
    '완벽해요!': 'Perfect!',
    '잘했어요!': 'Well done!',
    '훌륭해요!': 'Great!',
    '{n}연속!': '{n} in a row!',
    '정답은': 'The answer is',
    '이 단어는 조금 뒤에 한 번 더 나와요.': 'You\'ll see this word again in a moment.',
    '이 문장은 맞힐 때까지 다시 나와요.': 'You\'ll keep seeing this sentence until you get it right.',
    '계속': 'Continue',
    '레슨 완료!': 'Lesson complete!',
    '복습 먼저 하기': 'Review first',
    '새 버전이 나왔어요': 'A new version is ready',
    '벌써 받아 뒀어요. 누르면 바로 바뀌고 학습 기록은 그대로 남아요.': 'It’s already downloaded. Tap to switch right away. Your learning records stay as they are.',
    '지금 업데이트': 'Update now',
    '복습부터 하고 시작해요': 'Let’s review first',
    '복습할 것이 {n}개 있어요. 한 번(최대 20단어)만 끝내면 다른 학습도 열려요.': '{n} items are waiting for review. Finish one short review (up to 20 words) and everything else opens.',
    '오늘 복습은 한 번 했어요. 아직 {n}개가 남아 있어요.': 'You already did today’s review. {n} more are waiting.',
    '복습 시작': 'Start review',
    '나중에': 'Later',
    '복습 완료!': 'Review complete!',
    '연습 완료!': 'Practice complete!',
    '정답률': 'Accuracy',
    '걸린 시간': 'Time',
    '{n}일 연속 학습!': '{n}-day streak!',
    '내일도 한입만 하면 이어져요': 'Just one bite tomorrow keeps it going',
    '오늘 목표 달성!': 'Daily goal reached!',
    '헷갈린 단어': 'Tricky words',
    '이 단어들은 내일 복습에 나와요.': 'These words will come up in tomorrow\'s review.',
    '계속하기': 'Continue',
    '점': 'pts',
    '최고 기록!': 'New record!',
    '시간 끝!': 'Time\'s up!',
    '맞힌 수': 'Correct',
    '최고 기록': 'Best',
    '틀린 단어': 'Missed words',
    '한 판 더': 'Play again',
    '아직': 'New',
    '외움': 'Known',
    '기억': 'Recall',
    '전체': 'All',
    '기억 %는 지금 이 단어를 떠올릴 수 있을 확률을 추정한 값이에요.': 'Recall % is the estimated chance you can remember the word right now.',
    '업데이트 완료!': 'Update complete!',
    '닫기': 'Close',
    '일': 'Sun',
    '월': 'Mon',
    '화': 'Tue',
    '수': 'Wed',
    '목': 'Thu',
    '금': 'Fri',
    '토': 'Sat',
    '레벨 {n}': 'Level {n}',
    '연속 (최고 {n})': 'Streak (best {n})',
    '배운 단어': 'Words learned',
    '외운 단어': 'Words known',
    '지금 기억하고 있을 확률': 'Chance you remember right now',
    '배운 단어 전체의 평균이에요. 복습할수록 오르고, 오래 안 보면 떨어져요.': 'The average over all learned words. It goes up as you review and drops if you don\'t.',
    '이번 주 XP': 'XP this week',
    '배운 단어로 자유 연습 (+5 XP)': 'Free practice with learned words (+5 XP)',
    '60초 스피드 퀴즈': '60-second speed quiz',
    '최고 {n}점': 'best {n}',
    '단어 {n}개부터': 'needs {n} words',
    '내가 쓰는 언어': 'My language',
    '바꾸기': 'Change',
    '배울 언어': 'Courses',
    '{L}로 배우는 과정이에요. 필요한 언어만 받아 두면 앱 용량이 작게 유지돼요. 지워도 학습 기록은 남아요.': 'Courses for {L} speakers. Download only what you need to keep the app small. Your progress stays even if you delete a course.',
    '이 언어로 배우는 과정은 아직 준비 중이에요.': 'Courses for this language aren\'t ready yet.',
    '하루 목표': 'Daily goal',
    '가볍게 10': 'Casual 10',
    '보통 20': 'Regular 20',
    '열심히 30': 'Serious 30',
    '집중 50': 'Intense 50',
    '레슨 하나에 10~15 XP예요.': 'A lesson is worth 10–15 XP.',
    '소리': 'Sound',
    '효과음': 'Sound effects',
    '켜기': 'On',
    '끄기': 'Off',
    '자동 발음': 'Auto pronunciation',
    '말하기 문제': 'Speaking exercises',
    '이 브라우저는 음성 인식을 지원하지 않아 말하기 문제 대신 다른 문제가 나와요.': 'This browser doesn\'t support speech recognition, so other exercises replace speaking.',
    '발음 테스트': 'Test voice',
    '목소리 {n}개': '{n} voices',
    '이 브라우저는 음성 읽기를 지원하지 않아요.': 'This browser doesn\'t support text-to-speech.',
    '{L} 음성이 기기에 없을 수 있어요. 휴대폰 설정 → 텍스트 음성 변환에서 {L} 음성을 받아 주세요.': 'Your device may not have a {L} voice. Install one in phone Settings → Text-to-speech.',
    '콘텐츠와 업데이트': 'Content & updates',
    '단어와 언어는 오픈소스 저장소 {link}에서 받아 와요. 누군가 저장소에 단어나 언어를 추가하면 앱을 다시 설치하지 않아도 반영돼요.': 'Words and languages come from the open-source repository {link}. When someone adds words or languages there, the app picks them up without reinstalling.',
    '지금 쓰는 데이터': 'Data in use',
    'GitHub 최신': 'latest from GitHub',
    '마지막으로 받은 GitHub 데이터': 'last download from GitHub',
    '앱에 들어 있는 데이터': 'built into the app',
    '웹 버전은 항상 GitHub Pages의 최신 내용이에요.': 'The web version always uses the latest from GitHub Pages.',
    '앱 버전': 'App version',
    '최신': 'latest',
    '앱 안에서 바로 업데이트됐어요 (처음 설치한 파일은 v{v}, 다시 설치할 필요 없어요)': 'Updated inside the app (installed file is v{v}; no need to reinstall)',
    '새 버전은 바뀐 파일만 받아서 앱 안에서 바로 적용돼요. 새 기기 기능이 들어갈 때만 설치 파일을 다시 받아요.': 'Updates download only the changed files and apply inside the app. A new install file is only needed for new device features.',
    '지금 업데이트 확인': 'Check for updates',
    '기록 백업': 'Backup',
    '학습 기록은 이 기기에만 저장돼요. 기기를 바꾸기 전에 내보내 두세요.': 'Your progress is stored only on this device. Export it before switching devices.',
    '내보내기': 'Export',
    '가져오기': 'Import',
    '학습 기록 초기화': 'Reset progress',
    '하루한입': 'Daily Bite',
    '확인하는 중…': 'Checking…',
    '단어 {n}개를 최신으로 받았어요.': 'Loaded the latest {n} words.',
    '단어 {n}개를 불러왔어요(GitHub에 연결하지 못함).': 'Loaded {n} words (couldn\'t reach GitHub).',
    '새 버전 v{v}을 받았어요(바뀐 파일 {n}개). 바로 적용할게요…': 'Downloaded v{v} ({n} files changed). Applying now…',
    '새 앱 버전 v{v}이 있어요. 이번엔 설치 파일이 필요해요.': 'App v{v} is available. This one needs a new install file.',
    '앱은 최신 버전이에요.': 'The app is up to date.',
    'v{v} 설치 파일 받기': 'Download v{v} install file',
    '받은 파일을 열어 설치하면 끝이에요. 지금 앱은 지우지 마세요. 그래야 학습 기록이 그대로 남아요.': 'Open the downloaded file to install it. Don’t uninstall the current app, so your progress stays.',
    '새 앱 버전은 확인하지 못했어요. 잠시 뒤 다시 눌러 주세요.': 'Couldn’t check for a new app version. Please try again in a moment.',
    '확인하지 못했어요. 인터넷 연결을 확인해 주세요.': 'Couldn\'t check. Please check your internet connection.',
    '정말 모든 학습 기록을 지울까요? 되돌릴 수 없어요.': 'Really delete all progress? This cannot be undone.',
    '가져왔어요!': 'Imported!',
    '백업 파일을 읽지 못했어요.': 'Couldn\'t read the backup file.',
    '언어 목록을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 열어 주세요.': 'Couldn\'t load the language list. Check your internet connection and reopen the app.',
    // 0.14.0 실력 테스트
    '실력 테스트로 건너뛰기': 'Skip ahead with a test',
    '이미 아는 부분은 테스트를 보고 건너뛸 수 있어요. 어디서부터 시작할까요?': 'You can skip what you already know by taking a test. Where do you want to start?',
    '다음 단원부터': 'From the next unit',
    '{level}부터': 'From {level}',
    '단원 목록에서 원하는 단원의 ⏩ 버튼을 눌러도 돼요.': 'You can also tap ⏩ on any unit in the path.',
    '여기까지 건너뛰기': 'Skip to here',
    '단원 {a}~{b}의 단어 {w}개 중에서 {q}문제를 내요.': '{q} questions drawn from the {w} words in units {a}–{b}.',
    '{n}개까지 틀려도 통과예요(❤️). 통과하면 앞 단원을 끝낸 것으로 치고 이 단원부터 시작해요. 시험에 안 나온 단어는 나중에 단어 카드부터 배워요.': 'You can miss up to {n} and still pass (❤️). If you pass, the earlier units count as done and you start here. Words the test didn\'t ask will start with a word card later.',
    '테스트 시작': 'Start test',
    '테스트를 보고 이 단원으로 건너뛰기': 'Take a test to skip to this unit',
    '건너뛰기': 'Skip',
    '소리 문제 모두 건너뛰기': 'Skip all sound questions',
    '테스트로 건너뜀': 'Skipped with a test',
    '이미 아는 부분은 실력 테스트로 건너뛰기': 'Already know some? Skip ahead with a test',
    '남은 기회': 'Mistakes left',
    '실력 테스트': 'Skill test',
    '테스트 통과!': 'Test passed!',
    '이번엔 아쉬워요': 'Not this time',
    '단원 {n}개를 건너뛰었어요. 이제 단원 {u}부터 시작해요.': 'You skipped {n} units. You\'ll start from unit {u}.',
    '{a}문제 중 {b}개를 틀려서 테스트가 끝났어요. 차례로 배우거나 다시 도전해 보세요.': 'The test ended after {b} mistakes in {a} questions. Keep learning in order or try again.',
    '맞힌 문제': 'Correct',
    '다시 도전': 'Try again',
    // v0.15.0 알림·실력 분석
    '취약한 단어와 문장': 'Weak words & sentences',
    '문제를 풀 때마다 단어별·문장별로 틀린 기록을 모아요. 최근에, 자주 틀릴수록 위에 와요.': 'Every answer is recorded per word and per sentence. The more recently and often you miss one, the higher it ranks.',
    '자주 틀린 문제': 'Often missed',
    '{x}/{n}번 틀림': 'missed {x}/{n}',
    '취약한 단어 집중 연습': 'Practice weak words',
    '자주 틀린 문장': 'Often-missed sentences',
    '자주 틀린 문장 다시 풀기': 'Retry missed sentences',
    '자주 틀리는 단어 {n}개: {w}': '{n} words you often miss: {w}',
    '공부 알림': 'Study reminders',
    '알림은 화면 위에 배너로 떠요. 배너가 안 보이면 휴대폰 설정 → 알림 → 하루한입 → 공부 알림에서 \'팝업으로 표시\'를 켜 주세요.': 'Notifications pop up as banners. If you don\'t see them, turn on pop-up display in phone Settings → Notifications → 하루한입 → Study reminders.',
    '뜻 이해': 'Meaning',
    '떠올려 쓰기': 'Recall & write',
    '발음과 읽기': 'Pronunciation & reading',
    '복습할 단어 {n}개가 기다려요': '{n} words are waiting for review',
    '{s} 정답률이 {p}%로 가장 낮아요. 집중 연습해요': '{s} is your weakest skill ({p}% correct). Practice it',
    '단원 {n} “{t}” 단어를 {p}%만 기억하고 있어요. 다시 볼까요?': 'You remember only {p}% of unit {n} “{t}”. Review it?',
    '다음 레슨: {t}': 'Next lesson: {t}',
    '실력 분석': 'Skill analysis',
    '{n}문제 더 풀면 분석해요': '{n} more questions to analyze',
    '잘하는 부분': 'Strong at',
    '더 연습할 부분': 'Needs practice',
    '오래전에 외운 단어도 최대 {n}일에 한 번은 다시 나와요. 틀리면 곧 다시 물어봐요.': 'Even words you learned long ago come back at least every {n} days. Miss one and it returns soon.',
    '오늘이 얼마 안 남았어요. 자기 전에 한입만 해요 🌙': 'The day is almost over. One bite before bed 🌙',
    '🔥 {n}일 연속 기록이 오늘 끊겨요! 레슨 하나면 이어져요': '🔥 Your {n}-day streak ends today! One lesson keeps it going',
    '{n}일째 쉬고 있어요. 오늘 한입으로 다시 시작해요': '{n} days off. Start again with one bite today',
    '오늘 아직 한입도 안 했어요. 1분이면 충분해요 ✨': 'No bite yet today. One minute is enough ✨',
    '아직 오늘 공부 전이에요. 지금 레슨 하나 어때요?': 'You haven\'t studied yet today. How about one lesson now?',
    '약한 부분: {s}. 눌러서 5분만 집중 연습해요': 'Weak spot: {s}. Tap for 5 minutes of focused practice',
    '오늘의 예문': 'Today\'s sentence',
    '복습 문제': 'Review question',
    '{w} — 무슨 뜻일까요? 눌러서 풀어 봐요': '{w} — what does it mean? Tap to answer',
    '미리 보는 새 단어': 'New word preview',
    '{h}시': '{h}:00',
    '알림': 'Notifications',
    '알림은 안드로이드 앱에서 받을 수 있어요.': 'Notifications are available in the Android app.',
    '알림을 받으려면 새 설치 파일(APK)을 한 번 설치해 주세요.': 'To get notifications, install the new APK once.',
    '공부 안 한 날 계속 알리기': 'Keep reminding me on days I skip',
    '첫 알림': 'First reminder',
    '그 다음': 'Then',
    '{n}시간마다': 'Every {n}h',
    '그날 레슨을 하나도 안 하면 밤 10시까지 계속 알려 드려요. 한입이라도 하면 그날 알림은 멈춰요.': 'If you don\'t do a lesson that day, we keep reminding you until 10 PM. One bite stops them for the day.',
    '예문·복습 문제 알림': 'Sentence & review notifications',
    '정한 시각': 'At set times',
    '몇 시간마다': 'Every few hours',
    '잊어 가거나 오래 안 본 단어의 예문과 뜻 문제를 보내 드려요. 누르면 그 단어로 바로 연습해요.': 'Sends sentences and meaning questions for words you\'re forgetting or haven\'t seen in a while. Tap to practice that word.',
    '휴대폰에서 알림이 꺼져 있어요. 설정 → 앱 → 하루한입 → 알림에서 허용해 주세요.': 'Notifications are off on your phone. Allow them in Settings → Apps → 하루한입 → Notifications.',
    '알림 미리 보기': 'Preview a notification',
    '5초 뒤에 알림이 와요.': 'A notification will arrive in 5 seconds.',
    // v0.16.0 클라우드 동기화
    '클라우드 동기화': 'Cloud sync',
    '학습 기록을 내 구글 드라이브나 OneDrive의 이 앱 전용 폴더에 저장하고, 다른 기기의 기록과 자동으로 합쳐요. 다른 파일은 보지 않아요.': 'Saves your progress in a folder only this app uses in your Google Drive or OneDrive, and merges it with your other devices automatically. It never looks at your other files.',
    '공부를 마치거나 앱을 닫을 때, 다시 열 때 자동으로 동기화해요.': 'Syncs automatically when you finish studying, close the app or open it again.',
    '구글 드라이브': 'Google Drive',
    '구글 드라이브 연결': 'Connect Google Drive',
    'OneDrive 연결': 'Connect OneDrive',
    '{P}에 연결돼 있어요.': 'Connected to {P}.',
    '지금 동기화': 'Sync now',
    '연결 끊기': 'Disconnect',
    '마지막 동기화: {t}': 'Last sync: {t}',
    '아직 동기화하지 않았어요.': 'Not synced yet.',
    '동기화하는 중…': 'Syncing…',
    '동기화하지 못했어요: {e}': 'Could not sync: {e}',
    '{P} 연결이 풀렸어요. 다시 연결해 주세요.': '{P} was disconnected. Please connect again.',
    '클라우드 동기화를 쓰려면 새 설치 파일(v{v} 이상)을 한 번 설치해 주세요.': 'To use cloud sync, install the new app file (v{v} or later) once.',
    '설치 파일 받기': 'Download install file',
    '클라우드 동기화는 안드로이드 앱에서 쓸 수 있어요. 웹에서는 아래 내보내기·가져오기를 써 주세요.': 'Cloud sync works in the Android app. On the web, use Export and Import below.',
    '연결을 끊을까요? 클라우드에 저장된 기록은 지우지 않아요.': 'Disconnect? Your progress saved in the cloud is not deleted.',
    '학습 기록은 {P}와 동기화돼요. 파일로도 따로 보관할 수 있어요.': 'Your progress syncs with {P}. You can also keep a copy as a file.',
    '브라우저에서 마이크로소프트 계정으로 로그인해 주세요…': 'Sign in with your Microsoft account in the browser…',
    'OneDrive 연결은 준비 중이에요(앱 등록이 필요해요).': 'OneDrive is coming soon (the app still needs to be registered).',
  },
  ja: {
    '단원 시험': 'ユニット試験',
    '단원 단어를 모두 맞혀야 다음 단원이 열려요': 'ユニットの単語にすべて正解すると次のユニットが開きます',
    '단어마다 두 번씩 물어요. 틀린 단어만 배우고 다시 시험 보면 돼요. 앞 단원에서 틀렸던 단어도 몇 개 같이 나와요.': '単語ごとに2回ずつ出題します。間違えた単語だけ学び直して、もう一度受ければ大丈夫です。前のユニットで間違えた単語もいくつか出ます。',
    '시험 통과 단어 {a}/{b}': '合格した単語 {a}/{b}',
    '모르는 단어 {n}개 배우기': 'まだ知らない単語{n}個を学ぶ',
    '시험 보기': '試験を受ける',
    '단원 시험 통과!': 'ユニット試験に合格！',
    '이 단원의 단어를 모두 맞혔어요.': 'このユニットの単語にすべて正解しました。',
    '아직 통과하지 못했어요': 'まだ合格していません',
    '틀린 단어만 다시 배우고 시험 보면 돼요. 이 단원에서 맞힌 단어는 통과한 것으로 남아요.': '間違えた単語だけ学び直して、もう一度受ければ大丈夫です。このユニットで正解した単語は合格のまま残ります。',
    '안 배운 단어': '未学習の単語',
    '틀린 단어는 배운 뒤에 시험에 다시 나와요.': '間違えた単語は、学び直したあと試験にもう一度出ます。',
    '시험': '試験',
    '시험 문제를 아직 받지 못했어요. 인터넷에 연결하고 앱을 다시 열어 주세요.': '試験問題をまだ受け取っていません。インターネットにつないでアプリを開き直してください。',
    '어휘·문법': '語彙・文法',
    '읽기': '読解',
    '쓰기': '書く',
    '푼 문제': '解いた問題',
    '틀린 문제': '間違えた問題',
    '모의고사 ({n}문제, {m}분)': '模擬試験（{n}問・{m}分）',
    '틀린 문제 다시 풀기 ({n}개)': '間違えた問題をもう一度（{n}問）',
    '이해 못한 문장 복습 ({n}개)': 'わからなかった文を復習（{n}文）',
    '실제 시험 유형을 따라 새로 만든 연습 문제예요. 시험 기관의 기출문제가 아니고, 보기 수는 5개로 맞췄어요.': '実際の試験形式にならって新しく作った練習問題です。過去問ではなく、選択肢は5つにそろえています。',
    '순서에 맞게 놓으세요': '正しい順に並べてください',
    '괄호에 들어갈 한자를 쓰세요': 'かっこに入る漢字を書いてください',
    '듣고 질문에 맞는 답을 고르세요': '聞いて質問の答えを選んでください',
    '듣고 알맞은 대답을 고르세요': '聞いて合う返事を選んでください',
    '밑줄 친 말에 맞는 것을 고르세요': '下線の言葉に合うものを選んでください',
    '빈칸에 알맞은 것을 고르세요': '空欄に合うものを選んでください',
    '알맞은 답을 고르세요': '合う答えを選んでください',
    '지금 그만두면 이번 문제 묶음이 끝나요. 그만할까요?': '今やめると、この問題セットは終わります。やめますか？',
    '내가 고른 답': '選んだ答え',
    '모의고사 결과': '模擬試験の結果',
    '문제별 풀이': '問題ごとの解説',
    '눌러서 풀이를 보고, 이해 못한 문장을 고르세요.': '押して解説を見て、わからなかった文を選んでください。',
    '이해 못한 문장': 'わからなかった文',
    '이해 못한 문장이 있어요': 'わからない文があります',
    '모르는 단어를 누르면 뜻이 보이고, 복습에 더 자주 나와요.': '知らない単語をタップすると意味が見られ、復習にもっと出ます。',
    '복습에 더 자주 나와요': '復習にもっと出ます',
    '되돌리기': '元に戻す',
    '되돌렸어요': '元に戻しました',
    '이 단어는 아직 사전에 없어요.': 'この単語はまだ辞書にありません。',
    '문장 뜻': '文の意味',
    '이해 못했어요': 'わかりませんでした',
    '이해하지 못한 문장을 모두 고르세요. 뜻을 보여 주고, 복습에 자주 다시 내요.': 'わからなかった文をすべて選んでください。復習で何度も出ます。',
    '경성': '軽声',
    '병음': 'ピンイン',
    '한자': '漢字',
    '히라가나': 'ひらがな',
    '단어': '単語',
    '발음기호': '発音記号',
    '로마자': 'ローマ字',
    '한글로 직접 쓰고(로마자로 쳐도 돼요) 소리 내어 말하는 연습': 'ハングルで書いて(ローマ字でもOK)、声に出して言う練習',
    '한글로 써도, 로마자로 써도 정답이에요. 띄어쓰기는 상관없어요.': 'ハングルでもローマ字でも正解です。分かち書きは気にしなくて大丈夫です。',
    '예: 학교 또는 hakgyo': '例：학교 または hakgyo',
    '새 단어 1': '新しい単語 1',
    '새 단어를 보고 바로 떠올려 보는 연습': '新しい単語を見て、すぐに思い出す練習',
    '새 단어 2': '新しい単語 2',
    '소리와 성조': '音と声調',
    '여러 목소리로 듣고 성조와 발음을 구별하는 연습': 'いろいろな声で聞いて、声調と発音を聞き分ける練習',
    '쓰고 말하기': '書く・話す',
    '한자를 직접 쓰고, 병음을 입력하고, 소리 내어 말하는 연습': '漢字を書き、ピンインを入力し、声に出して言う練習',
    '문장 만들기': '文を作る',
    '배운 단어로 문장을 직접 조립하는 연습': '覚えた単語で文を組み立てる練習',
    '듣기': 'リスニング',
    '여러 목소리로 듣고 발음을 구별하는 연습': 'いろいろな声で聞いて、発音を聞き分ける練習',
    '히라가나로 직접 입력하고(로마자로 쳐도 돼요) 소리 내어 말하는 연습': 'ひらがなで入力し（ローマ字でもOK）、声に出して言う練習',
    '철자를 직접 쓰고 소리 내어 말하는 연습': 'つづりを書き、声に出して言う練習',
    '철자는 맞아요! 성조까지 쓰면 더 좋아요.': 'つづりは正解！声調も書けるともっといいです。',
    '철자는 맞아요! 악센트까지: {w}': 'つづりは正解！アクセント記号つき: {w}',
    '관사까지 같이 외우면 좋아요: {w}': '冠詞といっしょに覚えましょう: {w}',
    '한국어': '日本語',
    '문장': '文',
    '성조': '声調',
    '성조 듣기': '声調を聞く',
    '문장 속 단어 뜻': '文の中の単語',
    '빈칸 채우기': '穴埋め',
    '문장 듣기': '文を聞く',
    '{L} 문장': '{L}の文',
    '{R} 쓰기': '{R}を書く',
    '받아쓰기': '書き取り',
    '듣고 문장 만들기': '聞いて文を作る',
    '말하기': 'スピーキング',
    '따라 말하기': 'まねして言う',
    '한자 쓰기': '漢字を書く',
    '짝 맞추기': 'ペア合わせ',
    '새 단어': '新しい単語',
    '1성 ¯': '第1声 ¯',
    '2성 ˊ': '第2声 ˊ',
    '3성 ˇ': '第3声 ˇ',
    '4성 ˋ': '第4声 ˋ',
    '맞아요': '正しい',
    '아니에요': '違う',
    '새 버전 받는 중': 'アップデートをダウンロード中',
    '바꾸는 중…': '更新中…',
    '앱을 다시 켜 주세요': 'アプリを再起動してください',
    '학습': '学習',
    '단어장': '単語帳',
    '기록': '記録',
    '설정': '設定',
    '배울 언어 바꾸기': 'コースを変える',
    '연속 학습': '連続学習',
    '오늘 목표': '今日の目標',
    '단원 {n}': 'ユニット {n}',
    '잊어 가는 단어 복습': '忘れかけの単語を復習',
    '시작!': 'スタート！',
    '모든 레슨 완료!': 'すべてのレッスン完了！',
    '복습과 자유 연습으로 실력을 유지하세요.': '復習と自由練習で実力をキープしましょう。',
    '지난 단원 보기': '前のユニットを見る',
    '다음 단원 미리 보기 ({n}개 더)': '次のユニットを見る（あと{n}個）',
    'v{v} 적용': 'v{v}を適用',
    '새 버전': '新バージョン',
    '복습': '復習',
    '60초': '60秒',
    '최고 {n}': '最高 {n}',
    '다시 하기 (+5 XP)': 'もう一度 (+5 XP)',
    '시작하기 (+10 XP)': 'はじめる (+10 XP)',
    '단어 {n}개': '{n}語',
    '배우는 중': '学習中',
    '배우기': '学ぶ',
    '받기': 'ダウンロード',
    '배운 단어 {n}개': '覚えた単語 {n}語',
    '다시 받으면 이어서 해요': 'もう一度ダウンロードすると続きから',
    '지우기': '削除',
    '받는 중…': 'ダウンロード中…',
    '다시 시도': '再試行',
    '내려받지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.': 'ダウンロードできませんでした。インターネット接続を確認して、もう一度タップしてください。',
    '{L} 언어팩을 지울까요? ({size})\n학습 기록은 남아 있어서 다시 받으면 이어서 할 수 있어요.': '{L}のコースを削除しますか？（{size}）\n学習記録は残るので、もう一度ダウンロードすれば続きから学べます。',
    '무엇을 배울까요?': '何を学びますか？',
    '배우고 싶은 언어만 내려받아요. 나중에 설정에서 더 받거나 지울 수 있어요.': '学びたい言語だけをダウンロードします。あとで設定から追加・削除できます。',
    '{L}로 배우는 과정': '{L}で学ぶコース',
    '쓰는 언어 바꾸기': '自分の言語を変える',
    '{L} 계속 배우기': '{L}の学習を続ける',
    '다른 언어 받기': 'ほかの言語をダウンロード',
    '{L} 언어팩 받는 중…': '{L}をダウンロード中…',
    '처음 한 번만 받아요 ({size})': '最初の一回だけです（{size}）',
    '그만하기': 'やめる',
    '앞에서 본 단어 다시 보기': '前に出た単語をもう一度見る',
    '앞에서 본 단어': '前に出た単語',
    '눌러서 발음을 들어 보세요. 지금 문제의 단어는 빠져 있어요.': 'タップすると発音が聞けます。今の問題の単語は表示されません。',
    '문제로 돌아가기': '問題に戻る',
    '이어서 하기 ({i}/{n})': '続きから始める（{i}/{n}）',
    '단어나 뜻으로 찾기': '単語や意味で検索',
    '찾는 단어가 없어요.': '見つかりませんでした。',
    '{n}개 가운데 {m}개만 보여요. 더 길게 써 보세요.': '{n}件中{m}件を表示中。もう少し長く入力してください。',
    '지금 그만두면 이번 레슨 진행이 사라져요. 그만할까요?': '今やめると、このレッスンの進み具合は消えます。やめますか？',
    '예문': '例文',
    '단어를 누르면 뜻이 보여요': '単語をタップすると意味が見られます',
    '이전 예문': '前の例文',
    '다음 예문': '次の例文',
    '이전 단어': '前の単語',
    '다음 단어': '次の単語',
    '지금 단어로 돌아가기': '今の単語に戻る',
    '알겠어요': 'わかりました',
    '천천히': 'ゆっくり',
    '무슨 뜻일까요?': 'どういう意味？',
    '{L}로 뭘까요?': '{L}で何と言う？',
    '듣고 맞는 단어를 고르세요': '聞いて正しい単語を選んでください',
    '듣고 뜻을 고르세요': '聞いて意味を選んでください',
    '성조가 맞는 발음을 고르세요': '声調が正しい発音を選んでください',
    '몇 성일까요? 잘 듣고 고르세요': '第何声？よく聞いて選んでください',
    '이 발음의 한자는?': 'この発音の漢字は？',
    '이렇게 읽는 단어는?': 'こう読む単語は？',
    '어떻게 읽을까요?': 'どう読む？',
    '뜻이 맞을까요?': '意味は合っている？',
    '표시한 단어는 무슨 뜻일까요?': '強調された単語の意味は？',
    '빈칸에 들어갈 단어는?': '空欄に入る単語は？',
    '이 문장은 무슨 뜻일까요?': 'この文の意味は？',
    '문장을 듣고 뜻을 고르세요': '文を聞いて意味を選んでください',
    '{L}로 맞게 옮긴 문장은?': '正しい{L}の文は？',
    '짝을 맞춰 보세요': 'ペアを合わせてください',
    '듣고 문장을 만들어 보세요': '聞いて文を作ってください',
    '{L}로 옮겨 보세요': '{L}に訳してください',
    '확인': '確認',
    '{n}글자': '{n}文字',
    '병음을 입력해 보세요': 'ピンインを入力してください',
    '어떻게 읽는지 히라가나로 써 보세요': '読み方をひらがなで書いてください',
    '듣고 받아쓰세요': '聞いて書き取ってください',
    '듣고 {R}로 받아쓰세요': '聞いて{R}で書き取ってください',
    '{L}로 써 보세요': '{L}で書いてください',
    '{L}로 어떻게 말할까요? {R}로 써 보세요': '{L}で何と言う？{R}で書いてください',
    '예: ni3 hao3 → nǐ hǎo, 또는 nihao': '例: ni3 hao3 → nǐ hǎo、または nihao',
    '예: taberu → たべる': '例: taberu → たべる',
    '철자를 입력하세요': 'つづりを入力してください',
    '성조는 숫자(1~4)로 써요. 성조 없이 써도 철자가 맞으면 정답이에요.': '声調は数字（1〜4）で書きます。声調なしでもつづりが合っていれば正解です。',
    '로마자로 치면 히라가나로 바뀌어요. ん은 nn, 작은 っ는 자음 두 번(kitte), 장음 ー는 -': 'ローマ字で打つとひらがなに変わります。んは nn、小さいっは子音を二つ（kitte）、長音ーは -',
    'ä·ö·ü·ß 대신 ae·oe·ue·ss로 써도 돼요. 대소문자는 상관없어요.': 'ä·ö·ü·ß の代わりに ae·oe·ue·ss でもOKです。大文字・小文字は区別しません。',
    '대소문자는 상관없어요.': '大文字・小文字は区別しません。',
    '악센트(é, ñ 등)를 빼고 써도 철자가 맞으면 정답이에요.': 'アクセント記号（é、ñ など）なしでも、つづりが合っていれば正解です。',
    '모르겠어요': 'わかりません',
    '문장을 듣고 따라 말해 보세요': '文を聞いて、まねして言ってください',
    '소리 내어 말해 보세요': '声に出して言ってください',
    '먼저 듣기': 'まず聞く',
    '버튼을 누르고 말하세요': 'ボタンを押して話してください',
    '괜찮아요. 발음을 듣고 한 번 더 따라 해 보세요.': '大丈夫。発音を聞いて、もう一度まねしてみましょう。',
    '듣고 있어요…': '聞いています…',
    '들린 말': '聞こえた言葉',
    '(없음)': '（なし）',
    '한 번 더 해 볼까요?': 'もう一度やってみますか？',
    '마이크 권한이 필요해요. 아래 버튼으로 넘어갈 수 있어요.': 'マイクの許可が必要です。下のボタンでスキップできます。',
    '음성 인식을 쓸 수 없어요. 아래 버튼으로 넘어가세요.': '音声認識が使えません。下のボタンでスキップしてください。',
    '획순대로 써 보세요': '書き順どおりに書いてください',
    '한자 쓰기 연습 (선택)': '漢字を書く練習（任意）',
    '획순 데이터를 받으면 손으로 한자를 쓰는 문제가 나와요. 없어도 다른 문제로 다 배울 수 있어요.': '書き順データを受け取ると、手で漢字を書く問題が出ます。なくても、ほかの問題ですべて学べます。',
    '획순 데이터 {size} 받음': '書き順データ受け取り済み（{size}）',
    '획순 받기 ({size})': '書き順を受け取る（{size}）',
    '획순 지우기': '書き順を削除',
    '획순 데이터를 지울까요? ({size})\n한자 쓰기 문제 대신 다른 문제가 나와요. 언제든 다시 받을 수 있어요.': '書き順データを削除しますか？（{size}）\n漢字を書く問題の代わりに別の問題が出ます。いつでも受け取り直せます。',
    '병음을 입력하고 소리 내어 말하는 연습': 'ピンインを入力し、声に出して話す練習',
    '획순 보기': '書き順を見る',
    '작게': '小さく',
    '크게': '大きく',
    '칸 안에 손가락으로 한 획씩 그어 보세요': '枠の中に指で一画ずつ書いてください',
    '획순을 한 번 더 보고 다시 써 보세요.': '書き順をもう一度見て、書き直してみましょう。',
    '좋아요!': 'いいね！',
    '정확해요!': '正確！',
    '완벽해요!': '完璧！',
    '잘했어요!': 'よくできました！',
    '훌륭해요!': 'すばらしい！',
    '{n}연속!': '{n}連続！',
    '정답은': '正解は',
    '이 단어는 조금 뒤에 한 번 더 나와요.': 'この単語は少しあとでもう一度出ます。',
    '이 문장은 맞힐 때까지 다시 나와요.': 'この文は正解するまでまた出ます。',
    '계속': '続ける',
    '레슨 완료!': 'レッスン完了！',
    '복습 먼저 하기': '先に復習する',
    '새 버전이 나왔어요': '新しいバージョンがあります',
    '벌써 받아 뒀어요. 누르면 바로 바뀌고 학습 기록은 그대로 남아요.': 'ダウンロードは済んでいます。押すとすぐに切り替わり、学習記録はそのまま残ります。',
    '지금 업데이트': '今すぐアップデート',
    '복습부터 하고 시작해요': 'まず復習しましょう',
    '복습할 것이 {n}개 있어요. 한 번(최대 20단어)만 끝내면 다른 학습도 열려요.': '復習が{n}個たまっています。1回分（最大20語）を終えると、ほかの学習も開きます。',
    '오늘 복습은 한 번 했어요. 아직 {n}개가 남아 있어요.': '今日の復習は1回終わりました。あと{n}個あります。',
    '복습 시작': '復習を始める',
    '나중에': 'あとで',
    '복습 완료!': '復習完了！',
    '연습 완료!': '練習完了！',
    '정답률': '正答率',
    '걸린 시간': 'かかった時間',
    '{n}일 연속 학습!': '{n}日連続学習！',
    '내일도 한입만 하면 이어져요': '明日もひとくちで連続記録がつながります',
    '오늘 목표 달성!': '今日の目標達成！',
    '헷갈린 단어': 'まちがえやすい単語',
    '이 단어들은 내일 복습에 나와요.': 'これらの単語は明日の復習に出ます。',
    '계속하기': '続ける',
    '점': '点',
    '최고 기록!': '最高記録！',
    '시간 끝!': '時間切れ！',
    '맞힌 수': '正解数',
    '최고 기록': '最高記録',
    '틀린 단어': 'まちがえた単語',
    '한 판 더': 'もう一回',
    '아직': '未学習',
    '외움': '覚えた',
    '기억': '記憶',
    '전체': 'すべて',
    '기억 %는 지금 이 단어를 떠올릴 수 있을 확률을 추정한 값이에요.': '記憶％は、今この単語を思い出せる確率の推定値です。',
    '업데이트 완료!': 'アップデート完了！',
    '닫기': '閉じる',
    '일': '日',
    '월': '月',
    '화': '火',
    '수': '水',
    '목': '木',
    '금': '金',
    '토': '土',
    '레벨 {n}': 'レベル {n}',
    '연속 (최고 {n})': '連続（最高 {n}）',
    '배운 단어': '学んだ単語',
    '외운 단어': '覚えた単語',
    '지금 기억하고 있을 확률': '今覚えている確率',
    '배운 단어 전체의 평균이에요. 복습할수록 오르고, 오래 안 보면 떨어져요.': '学んだ単語全体の平均です。復習すると上がり、しばらく見ないと下がります。',
    '이번 주 XP': '今週のXP',
    '배운 단어로 자유 연습 (+5 XP)': '学んだ単語で自由練習 (+5 XP)',
    '60초 스피드 퀴즈': '60秒スピードクイズ',
    '최고 {n}점': '最高 {n}点',
    '단어 {n}개부터': '{n}語から',
    '내가 쓰는 언어': '自分の言語',
    '바꾸기': '変更',
    '배울 언어': 'コース',
    '{L}로 배우는 과정이에요. 필요한 언어만 받아 두면 앱 용량이 작게 유지돼요. 지워도 학습 기록은 남아요.': '{L}で学ぶコースです。必要な言語だけダウンロードすれば、アプリの容量を小さく保てます。削除しても学習記録は残ります。',
    '이 언어로 배우는 과정은 아직 준비 중이에요.': 'この言語で学ぶコースはまだ準備中です。',
    '하루 목표': '一日の目標',
    '가볍게 10': '軽め 10',
    '보통 20': 'ふつう 20',
    '열심히 30': 'しっかり 30',
    '집중 50': '集中 50',
    '레슨 하나에 10~15 XP예요.': 'レッスン1回で10〜15 XPです。',
    '소리': '音',
    '효과음': '効果音',
    '켜기': 'オン',
    '끄기': 'オフ',
    '자동 발음': '自動で発音',
    '말하기 문제': 'スピーキング問題',
    '이 브라우저는 음성 인식을 지원하지 않아 말하기 문제 대신 다른 문제가 나와요.': 'このブラウザは音声認識に対応していないため、スピーキングの代わりにほかの問題が出ます。',
    '발음 테스트': '音声テスト',
    '목소리 {n}개': '音声 {n}個',
    '이 브라우저는 음성 읽기를 지원하지 않아요.': 'このブラウザは読み上げに対応していません。',
    '{L} 음성이 기기에 없을 수 있어요. 휴대폰 설정 → 텍스트 음성 변환에서 {L} 음성을 받아 주세요.': '端末に{L}の音声がないかもしれません。スマホの設定 → テキスト読み上げで{L}の音声をダウンロードしてください。',
    '콘텐츠와 업데이트': 'コンテンツとアップデート',
    '단어와 언어는 오픈소스 저장소 {link}에서 받아 와요. 누군가 저장소에 단어나 언어를 추가하면 앱을 다시 설치하지 않아도 반영돼요.': '単語と言語はオープンソースのリポジトリ {link} から取得します。誰かがそこに単語や言語を追加すると、アプリを入れ直さなくても反映されます。',
    '지금 쓰는 데이터': '使用中のデータ',
    'GitHub 최신': 'GitHubの最新',
    '마지막으로 받은 GitHub 데이터': '最後に取得したGitHubのデータ',
    '앱에 들어 있는 데이터': 'アプリ内蔵のデータ',
    '웹 버전은 항상 GitHub Pages의 최신 내용이에요.': 'Web版はいつもGitHub Pagesの最新内容です。',
    '앱 버전': 'アプリのバージョン',
    '최신': '最新',
    '앱 안에서 바로 업데이트됐어요 (처음 설치한 파일은 v{v}, 다시 설치할 필요 없어요)': 'アプリ内でアップデートされました（インストールしたファイルは v{v}、入れ直す必要はありません）',
    '새 버전은 바뀐 파일만 받아서 앱 안에서 바로 적용돼요. 새 기기 기능이 들어갈 때만 설치 파일을 다시 받아요.': '新しいバージョンは変わったファイルだけをダウンロードして、アプリ内ですぐ適用されます。新しい端末機能が入るときだけインストールファイルが必要です。',
    '지금 업데이트 확인': 'アップデートを確認',
    '기록 백업': '記録のバックアップ',
    '학습 기록은 이 기기에만 저장돼요. 기기를 바꾸기 전에 내보내 두세요.': '学習記録はこの端末にだけ保存されます。機種変更の前にエクスポートしておきましょう。',
    '내보내기': 'エクスポート',
    '가져오기': 'インポート',
    '학습 기록 초기화': '学習記録をリセット',
    '하루한입': '一日ひとくち',
    '확인하는 중…': '確認中…',
    '단어 {n}개를 최신으로 받았어요.': '最新の単語 {n}語を読み込みました。',
    '단어 {n}개를 불러왔어요(GitHub에 연결하지 못함).': '単語 {n}語を読み込みました（GitHubに接続できませんでした）。',
    '새 버전 v{v}을 받았어요(바뀐 파일 {n}개). 바로 적용할게요…': 'v{v}をダウンロードしました（変更ファイル {n}個）。すぐに適用します…',
    '새 앱 버전 v{v}이 있어요. 이번엔 설치 파일이 필요해요.': 'アプリ v{v} があります。今回はインストールファイルが必要です。',
    '앱은 최신 버전이에요.': 'アプリは最新です。',
    'v{v} 설치 파일 받기': 'v{v} のインストールファイルをダウンロード',
    '받은 파일을 열어 설치하면 끝이에요. 지금 앱은 지우지 마세요. 그래야 학습 기록이 그대로 남아요.': 'ダウンロードしたファイルを開いてインストールしてください。今のアプリは削除しないでください。学習記録がそのまま残ります。',
    '새 앱 버전은 확인하지 못했어요. 잠시 뒤 다시 눌러 주세요.': 'アプリの新しいバージョンを確認できませんでした。しばらくしてからもう一度お試しください。',
    '확인하지 못했어요. 인터넷 연결을 확인해 주세요.': '確認できませんでした。インターネット接続を確認してください。',
    '정말 모든 학습 기록을 지울까요? 되돌릴 수 없어요.': '本当にすべての学習記録を削除しますか？元に戻せません。',
    '가져왔어요!': 'インポートしました！',
    '백업 파일을 읽지 못했어요.': 'バックアップファイルを読み込めませんでした。',
    '언어 목록을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 열어 주세요.': '言語リストを読み込めませんでした。インターネット接続を確認して、アプリを開き直してください。',
    // 0.14.0 실력 테스트
    '실력 테스트로 건너뛰기': '実力テストでスキップ',
    '이미 아는 부분은 테스트를 보고 건너뛸 수 있어요. 어디서부터 시작할까요?': '知っている部分はテストを受けてスキップできます。どこから始めますか？',
    '다음 단원부터': '次のユニットから',
    '{level}부터': '{level}から',
    '단원 목록에서 원하는 단원의 ⏩ 버튼을 눌러도 돼요.': 'ユニット一覧で好きなユニットの ⏩ ボタンを押してもいいです。',
    '여기까지 건너뛰기': 'ここまでスキップ',
    '단원 {a}~{b}의 단어 {w}개 중에서 {q}문제를 내요.': 'ユニット{a}〜{b}の単語{w}個から{q}問出題します。',
    '{n}개까지 틀려도 통과예요(❤️). 통과하면 앞 단원을 끝낸 것으로 치고 이 단원부터 시작해요. 시험에 안 나온 단어는 나중에 단어 카드부터 배워요.': '{n}問までは間違えても合格です（❤️）。合格すると前のユニットを終えたことにして、このユニットから始めます。試験に出なかった単語は、あとで単語カードから学びます。',
    '테스트 시작': 'テスト開始',
    '테스트를 보고 이 단원으로 건너뛰기': 'テストを受けてこのユニットまでスキップ',
    '건너뛰기': 'スキップ',
    '소리 문제 모두 건너뛰기': '音の問題をすべてスキップ',
    '테스트로 건너뜀': 'テストでスキップ',
    '이미 아는 부분은 실력 테스트로 건너뛰기': '知っている部分は実力テストでスキップ',
    '남은 기회': '残りのチャンス',
    '실력 테스트': '実力テスト',
    '테스트 통과!': 'テスト合格！',
    '이번엔 아쉬워요': '今回は惜しかったです',
    '단원 {n}개를 건너뛰었어요. 이제 단원 {u}부터 시작해요.': 'ユニットを{n}個スキップしました。ユニット{u}から始めます。',
    '{a}문제 중 {b}개를 틀려서 테스트가 끝났어요. 차례로 배우거나 다시 도전해 보세요.': '{a}問中{b}問間違えたのでテストが終わりました。順番に学ぶか、もう一度挑戦してください。',
    '맞힌 문제': '正解数',
    '다시 도전': 'もう一度挑戦',
    // v0.15.0 알림·실력 분석
    '취약한 단어와 문장': '苦手な単語と文',
    '문제를 풀 때마다 단어별·문장별로 틀린 기록을 모아요. 최근에, 자주 틀릴수록 위에 와요.': '問題を解くたびに単語・文ごとの間違いを記録します。最近、よく間違えるものほど上に来ます。',
    '자주 틀린 문제': 'よく間違える問題',
    '{x}/{n}번 틀림': '{n}回中{x}回ミス',
    '취약한 단어 집중 연습': '苦手な単語を集中練習',
    '자주 틀린 문장': 'よく間違える文',
    '자주 틀린 문장 다시 풀기': '間違えた文をもう一度',
    '자주 틀리는 단어 {n}개: {w}': 'よく間違える単語{n}個：{w}',
    '공부 알림': '学習通知',
    '알림은 화면 위에 배너로 떠요. 배너가 안 보이면 휴대폰 설정 → 알림 → 하루한입 → 공부 알림에서 \'팝업으로 표시\'를 켜 주세요.': '通知は画面上部にバナーで表示されます。表示されない場合は、設定 → 通知 → 하루한입 → 学習通知 でポップアップ表示をオンにしてください。',
    '뜻 이해': '意味の理解',
    '떠올려 쓰기': '思い出して書く',
    '발음과 읽기': '発音と読み',
    '복습할 단어 {n}개가 기다려요': '復習する単語が{n}個あります',
    '{s} 정답률이 {p}%로 가장 낮아요. 집중 연습해요': '{s}の正答率が{p}%で一番低いです。集中練習しましょう',
    '단원 {n} “{t}” 단어를 {p}%만 기억하고 있어요. 다시 볼까요?': 'ユニット{n}「{t}」の単語を{p}%しか覚えていません。見直しましょうか？',
    '다음 레슨: {t}': '次のレッスン：{t}',
    '실력 분석': '実力分析',
    '{n}문제 더 풀면 분석해요': 'あと{n}問で分析します',
    '잘하는 부분': '得意な部分',
    '더 연습할 부분': 'もっと練習する部分',
    '오래전에 외운 단어도 최대 {n}일에 한 번은 다시 나와요. 틀리면 곧 다시 물어봐요.': '昔覚えた単語も最低{n}日に一度は出てきます。間違えるとすぐまた出ます。',
    '오늘이 얼마 안 남았어요. 자기 전에 한입만 해요 🌙': '今日もあと少し。寝る前にひとくちだけ 🌙',
    '🔥 {n}일 연속 기록이 오늘 끊겨요! 레슨 하나면 이어져요': '🔥 {n}日連続の記録が今日途切れます！レッスン1つでつながります',
    '{n}일째 쉬고 있어요. 오늘 한입으로 다시 시작해요': '{n}日間お休み中です。今日ひとくちで再開しましょう',
    '오늘 아직 한입도 안 했어요. 1분이면 충분해요 ✨': '今日はまだひとくちもしていません。1分で十分です ✨',
    '아직 오늘 공부 전이에요. 지금 레슨 하나 어때요?': '今日はまだ勉強していません。今レッスンを1つどうですか？',
    '약한 부분: {s}. 눌러서 5분만 집중 연습해요': '苦手な部分：{s}。タップして5分だけ集中練習',
    '오늘의 예문': '今日の例文',
    '복습 문제': '復習問題',
    '{w} — 무슨 뜻일까요? 눌러서 풀어 봐요': '{w} — どういう意味でしょう？タップして解いてみよう',
    '미리 보는 새 단어': '新しい単語の予習',
    '{h}시': '{h}時',
    '알림': '通知',
    '알림은 안드로이드 앱에서 받을 수 있어요.': '通知はAndroidアプリで受け取れます。',
    '알림을 받으려면 새 설치 파일(APK)을 한 번 설치해 주세요.': '通知を受け取るには、新しいインストールファイル（APK）を一度インストールしてください。',
    '공부 안 한 날 계속 알리기': '勉強しない日はくり返し通知',
    '첫 알림': '最初の通知',
    '그 다음': 'その後',
    '{n}시간마다': '{n}時間ごと',
    '그날 레슨을 하나도 안 하면 밤 10시까지 계속 알려 드려요. 한입이라도 하면 그날 알림은 멈춰요.': 'その日にレッスンを1つもしないと夜10時まで通知が続きます。ひとくちでもすればその日の通知は止まります。',
    '예문·복습 문제 알림': '例文・復習問題の通知',
    '정한 시각': '決めた時刻',
    '몇 시간마다': '数時間ごと',
    '잊어 가거나 오래 안 본 단어의 예문과 뜻 문제를 보내 드려요. 누르면 그 단어로 바로 연습해요.': '忘れかけた単語や長く見ていない単語の例文と意味の問題を送ります。タップするとその単語ですぐ練習できます。',
    '휴대폰에서 알림이 꺼져 있어요. 설정 → 앱 → 하루한입 → 알림에서 허용해 주세요.': 'スマホで通知がオフになっています。設定 → アプリ → 하루한입 → 通知 で許可してください。',
    '알림 미리 보기': '通知をプレビュー',
    '5초 뒤에 알림이 와요.': '5秒後に通知が届きます。',
    // v0.16.0 클라우드 동기화
    '클라우드 동기화': 'クラウド同期',
    '학습 기록을 내 구글 드라이브나 OneDrive의 이 앱 전용 폴더에 저장하고, 다른 기기의 기록과 자동으로 합쳐요. 다른 파일은 보지 않아요.': '学習記録を Google ドライブまたは OneDrive のこのアプリ専用フォルダに保存し、ほかの端末の記録と自動でまとめます。ほかのファイルは見ません。',
    '공부를 마치거나 앱을 닫을 때, 다시 열 때 자동으로 동기화해요.': '学習を終えたとき、アプリを閉じたとき、また開いたときに自動で同期します。',
    '구글 드라이브': 'Google ドライブ',
    '구글 드라이브 연결': 'Google ドライブに接続',
    'OneDrive 연결': 'OneDrive に接続',
    '{P}에 연결돼 있어요.': '{P} に接続しています。',
    '지금 동기화': '今すぐ同期',
    '연결 끊기': '接続を解除',
    '마지막 동기화: {t}': '最後の同期: {t}',
    '아직 동기화하지 않았어요.': 'まだ同期していません。',
    '동기화하는 중…': '同期しています…',
    '동기화하지 못했어요: {e}': '同期できませんでした: {e}',
    '{P} 연결이 풀렸어요. 다시 연결해 주세요.': '{P} の接続が切れました。もう一度接続してください。',
    '클라우드 동기화를 쓰려면 새 설치 파일(v{v} 이상)을 한 번 설치해 주세요.': 'クラウド同期を使うには、新しいインストールファイル（v{v}以降）を一度インストールしてください。',
    '설치 파일 받기': 'インストールファイルをダウンロード',
    '클라우드 동기화는 안드로이드 앱에서 쓸 수 있어요. 웹에서는 아래 내보내기·가져오기를 써 주세요.': 'クラウド同期は Android アプリで使えます。Web では下のエクスポート・インポートを使ってください。',
    '연결을 끊을까요? 클라우드에 저장된 기록은 지우지 않아요.': '接続を解除しますか？クラウドに保存された記録は消しません。',
    '학습 기록은 {P}와 동기화돼요. 파일로도 따로 보관할 수 있어요.': '学習記録は {P} と同期されます。ファイルとして別に保存することもできます。',
    '브라우저에서 마이크로소프트 계정으로 로그인해 주세요…': 'ブラウザで Microsoft アカウントにサインインしてください…',
    'OneDrive 연결은 준비 중이에요(앱 등록이 필요해요).': 'OneDrive は準備中です(アプリの登録が必要です)。',
  },
  fr: {
    '단원 시험': 'Test de l’unité',
    '단원 단어를 모두 맞혀야 다음 단원이 열려요': 'Trouvez tous les mots de l’unité pour ouvrir la suivante',
    '단어마다 두 번씩 물어요. 틀린 단어만 배우고 다시 시험 보면 돼요. 앞 단원에서 틀렸던 단어도 몇 개 같이 나와요.': 'Chaque mot est demandé deux fois. En cas d’erreur, réapprenez seulement ces mots et recommencez. Quelques mots ratés dans les unités précédentes reviennent aussi.',
    '시험 통과 단어 {a}/{b}': 'Mots validés {a}/{b}',
    '모르는 단어 {n}개 배우기': 'Apprendre les mots pas encore sus ({n})',
    '시험 보기': 'Passer le test',
    '단원 시험 통과!': 'Test de l’unité réussi !',
    '이 단원의 단어를 모두 맞혔어요.': 'Vous avez trouvé tous les mots de cette unité.',
    '아직 통과하지 못했어요': 'Pas encore réussi',
    '틀린 단어만 다시 배우고 시험 보면 돼요. 이 단원에서 맞힌 단어는 통과한 것으로 남아요.': 'Réapprenez seulement les mots ratés, puis recommencez. Les mots trouvés dans cette unité restent validés.',
    '안 배운 단어': 'Mots à apprendre',
    '틀린 단어는 배운 뒤에 시험에 다시 나와요.': 'Les mots ratés reviennent au test après les avoir réappris.',
    '시험': 'Examen',
    '시험 문제를 아직 받지 못했어요. 인터넷에 연결하고 앱을 다시 열어 주세요.': 'Les questions d\'examen ne sont pas encore téléchargées. Connectez-vous à Internet et rouvrez l\'app.',
    '어휘·문법': 'Vocabulaire et grammaire',
    '읽기': 'Lecture',
    '쓰기': 'Écriture',
    '푼 문제': 'Questions faites',
    '틀린 문제': 'Erreurs',
    '모의고사 ({n}문제, {m}분)': 'Examen blanc ({n} questions, {m} min)',
    '틀린 문제 다시 풀기 ({n}개)': 'Refaire les erreurs ({n})',
    '이해 못한 문장 복습 ({n}개)': 'Revoir les phrases non comprises ({n})',
    '실제 시험 유형을 따라 새로 만든 연습 문제예요. 시험 기관의 기출문제가 아니고, 보기 수는 5개로 맞췄어요.': 'Exercices originaux inspirés du vrai examen. Ce ne sont pas des sujets officiels, et il y a 5 choix par question.',
    '순서에 맞게 놓으세요': 'Remettez dans l\'ordre',
    '괄호에 들어갈 한자를 쓰세요': 'Écrivez le caractère manquant',
    '듣고 질문에 맞는 답을 고르세요': 'Écoutez et répondez à la question',
    '듣고 알맞은 대답을 고르세요': 'Écoutez et choisissez la bonne réponse',
    '밑줄 친 말에 맞는 것을 고르세요': 'Choisissez ce qui correspond au mot souligné',
    '빈칸에 알맞은 것을 고르세요': 'Choisissez ce qui convient',
    '알맞은 답을 고르세요': 'Choisissez la bonne réponse',
    '지금 그만두면 이번 문제 묶음이 끝나요. 그만할까요?': 'Si vous quittez maintenant, cette série s\'arrête. Arrêter ?',
    '내가 고른 답': 'Votre réponse',
    '모의고사 결과': 'Résultat de l\'examen blanc',
    '문제별 풀이': 'Question par question',
    '눌러서 풀이를 보고, 이해 못한 문장을 고르세요.': 'Touchez une question pour la revoir et marquer les phrases non comprises.',
    '이해 못한 문장': 'Phrase non comprise',
    '이해 못한 문장이 있어요': 'Il y a des phrases que je n\'ai pas comprises',
    '모르는 단어를 누르면 뜻이 보이고, 복습에 더 자주 나와요.': 'Touchez un mot inconnu pour voir son sens. Il reviendra plus souvent en révision.',
    '복습에 더 자주 나와요': 'Plus souvent en révision',
    '되돌리기': 'Annuler',
    '되돌렸어요': 'Annulé',
    '이 단어는 아직 사전에 없어요.': 'Ce mot n\'est pas encore dans le dictionnaire.',
    '문장 뜻': 'Sens de la phrase',
    '이해 못했어요': 'Pas compris',
    '이해하지 못한 문장을 모두 고르세요. 뜻을 보여 주고, 복습에 자주 다시 내요.': 'Choisissez toutes les phrases non comprises. Elles reviendront souvent dans vos révisions.',
    '경성': 'Ton neutre',
    '병음': 'Pinyin',
    '한자': 'Hanzi',
    '히라가나': 'Hiragana',
    '단어': 'Mot',
    '발음기호': 'API',
    '로마자': 'Romanisation',
    '한글로 직접 쓰고(로마자로 쳐도 돼요) 소리 내어 말하는 연습': 'Écrire en hangeul (la romanisation marche aussi) et parler à voix haute',
    '한글로 써도, 로마자로 써도 정답이에요. 띄어쓰기는 상관없어요.': 'Vous pouvez écrire en hangeul ou en romanisation. Les espaces ne comptent pas.',
    '예: 학교 또는 hakgyo': 'ex. : 학교 ou hakgyo',
    '새 단어 1': 'Nouveaux mots 1',
    '새 단어를 보고 바로 떠올려 보는 연습': 'Voir de nouveaux mots et s\'entraîner à s\'en souvenir tout de suite',
    '새 단어 2': 'Nouveaux mots 2',
    '소리와 성조': 'Sons et tons',
    '여러 목소리로 듣고 성조와 발음을 구별하는 연습': 'Écouter différentes voix et distinguer les tons et les sons',
    '쓰고 말하기': 'Écrire et parler',
    '한자를 직접 쓰고, 병음을 입력하고, 소리 내어 말하는 연습': 'Écrire les caractères, taper le pinyin et dire les mots à voix haute',
    '문장 만들기': 'Construire des phrases',
    '배운 단어로 문장을 직접 조립하는 연습': 'Assembler des phrases avec les mots appris',
    '듣기': 'Écoute',
    '여러 목소리로 듣고 발음을 구별하는 연습': 'Écouter différentes voix et distinguer les sons',
    '히라가나로 직접 입력하고(로마자로 쳐도 돼요) 소리 내어 말하는 연습': 'Taper en hiragana (le rōmaji marche aussi) et dire les mots à voix haute',
    '철자를 직접 쓰고 소리 내어 말하는 연습': 'Écrire les mots soi-même et les dire à voix haute',
    '철자는 맞아요! 성조까지 쓰면 더 좋아요.': 'L\'orthographe est juste ! Encore mieux avec les tons.',
    '철자는 맞아요! 악센트까지: {w}': 'L\'orthographe est juste ! Avec les accents : {w}',
    '관사까지 같이 외우면 좋아요: {w}': 'Essayez de l\'apprendre avec l\'article : {w}',
    '한국어': 'Français',
    '문장': 'Phrase',
    '성조': 'Ton',
    '성조 듣기': 'Écouter le ton',
    '문장 속 단어 뜻': 'Mot en contexte',
    '빈칸 채우기': 'Texte à trous',
    '문장 듣기': 'Phrase audio',
    '{L} 문장': 'Phrase en {L}',
    '{R} 쓰기': 'Écrire en {R}',
    '받아쓰기': 'Dictée',
    '듣고 문장 만들기': 'Écouter et construire',
    '말하기': 'Parler',
    '따라 말하기': 'Répéter',
    '한자 쓰기': 'Écrire les hanzi',
    '짝 맞추기': 'Associer les paires',
    '새 단어': 'Nouveau mot',
    '1성 ¯': '1er ton ¯',
    '2성 ˊ': '2e ton ˊ',
    '3성 ˇ': '3e ton ˇ',
    '4성 ˋ': '4e ton ˋ',
    '맞아요': 'Vrai',
    '아니에요': 'Faux',
    '새 버전 받는 중': 'Téléchargement de la mise à jour',
    '바꾸는 중…': 'Mise à jour…',
    '앱을 다시 켜 주세요': 'Veuillez redémarrer l\'app',
    '학습': 'Apprendre',
    '단어장': 'Mots',
    '기록': 'Stats',
    '설정': 'Réglages',
    '배울 언어 바꾸기': 'Changer de cours',
    '연속 학습': 'Série',
    '오늘 목표': 'Objectif du jour',
    '단원 {n}': 'Unité {n}',
    '잊어 가는 단어 복습': 'Réviser les mots qui s\'effacent',
    '시작!': 'C\'est parti !',
    '모든 레슨 완료!': 'Toutes les leçons sont finies !',
    '복습과 자유 연습으로 실력을 유지하세요.': 'Entretenez vos acquis avec des révisions et de l\'entraînement libre.',
    '지난 단원 보기': 'Voir les unités précédentes',
    '다음 단원 미리 보기 ({n}개 더)': 'Aperçu des unités suivantes ({n} de plus)',
    'v{v} 적용': 'Installer v{v}',
    '새 버전': 'Mise à jour',
    '복습': 'Révision',
    '60초': '60 s',
    '최고 {n}': 'record {n}',
    '다시 하기 (+5 XP)': 'Refaire (+5 XP)',
    '시작하기 (+10 XP)': 'Commencer (+10 XP)',
    '단어 {n}개': '{n} mots',
    '배우는 중': 'En cours',
    '배우기': 'Apprendre',
    '받기': 'Télécharger',
    '배운 단어 {n}개': '{n} mots appris',
    '다시 받으면 이어서 해요': 'retéléchargez pour reprendre là où vous en étiez',
    '지우기': 'Supprimer',
    '받는 중…': 'Téléchargement…',
    '다시 시도': 'Réessayer',
    '내려받지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.': 'Échec du téléchargement. Vérifiez votre connexion internet et touchez à nouveau.',
    '{L} 언어팩을 지울까요? ({size})\n학습 기록은 남아 있어서 다시 받으면 이어서 할 수 있어요.': 'Supprimer le cours ({L}) ? ({size})\nVotre progression est conservée : vous pourrez continuer en le retéléchargeant.',
    '무엇을 배울까요?': 'Que voulez-vous apprendre ?',
    '배우고 싶은 언어만 내려받아요. 나중에 설정에서 더 받거나 지울 수 있어요.': 'Téléchargez seulement les langues que vous voulez. Vous pourrez en ajouter ou en supprimer plus tard dans les réglages.',
    '{L}로 배우는 과정': 'Cours en {L}',
    '쓰는 언어 바꾸기': 'Changer ma langue',
    '{L} 계속 배우기': 'Continuer : {L}',
    '다른 언어 받기': 'Ajouter une autre langue',
    '{L} 언어팩 받는 중…': 'Téléchargement : {L}…',
    '처음 한 번만 받아요 ({size})': 'Seulement la première fois ({size})',
    '그만하기': 'Quitter',
    '앞에서 본 단어 다시 보기': 'Revoir les mots précédents',
    '앞에서 본 단어': 'Mots précédents',
    '눌러서 발음을 들어 보세요. 지금 문제의 단어는 빠져 있어요.': 'Touchez pour écouter la prononciation. Le mot de la question en cours n\'est pas affiché.',
    '문제로 돌아가기': 'Retour à la question',
    '이어서 하기 ({i}/{n})': 'Reprendre où vous en étiez ({i}/{n})',
    '단어나 뜻으로 찾기': 'Chercher un mot ou un sens',
    '찾는 단어가 없어요.': 'Aucun mot trouvé.',
    '{n}개 가운데 {m}개만 보여요. 더 길게 써 보세요.': '{m} sur {n} affichés. Précisez votre recherche.',
    '지금 그만두면 이번 레슨 진행이 사라져요. 그만할까요?': 'Si vous quittez maintenant, la progression de cette leçon sera perdue. Quitter ?',
    '예문': 'Exemple',
    '단어를 누르면 뜻이 보여요': 'Touchez un mot pour voir son sens',
    '이전 예문': 'Exemple précédent',
    '다음 예문': 'Exemple suivant',
    '이전 단어': 'Mot précédent',
    '다음 단어': 'Mot suivant',
    '지금 단어로 돌아가기': 'Retour au mot actuel',
    '알겠어요': 'Compris',
    '천천히': 'Lent',
    '무슨 뜻일까요?': 'Qu\'est-ce que ça veut dire ?',
    '{L}로 뭘까요?': 'Comment dit-on en {L} ?',
    '듣고 맞는 단어를 고르세요': 'Écoutez et choisissez le mot',
    '듣고 뜻을 고르세요': 'Écoutez et choisissez le sens',
    '성조가 맞는 발음을 고르세요': 'Choisissez la prononciation avec les bons tons',
    '몇 성일까요? 잘 듣고 고르세요': 'Quel ton est-ce ? Écoutez bien',
    '이 발음의 한자는?': 'Quels caractères se prononcent ainsi ?',
    '이렇게 읽는 단어는?': 'Quel mot se lit ainsi ?',
    '어떻게 읽을까요?': 'Comment ça se lit ?',
    '뜻이 맞을까요?': 'Est-ce le bon sens ?',
    '표시한 단어는 무슨 뜻일까요?': 'Que veut dire le mot surligné ?',
    '빈칸에 들어갈 단어는?': 'Quel mot complète le trou ?',
    '이 문장은 무슨 뜻일까요?': 'Que veut dire cette phrase ?',
    '문장을 듣고 뜻을 고르세요': 'Écoutez la phrase et choisissez le sens',
    '{L}로 맞게 옮긴 문장은?': 'Quelle est la bonne phrase en {L} ?',
    '짝을 맞춰 보세요': 'Associez les paires',
    '듣고 문장을 만들어 보세요': 'Écoutez et construisez la phrase',
    '{L}로 옮겨 보세요': 'Traduisez en {L}',
    '확인': 'Vérifier',
    '{n}글자': '{n} lettres',
    '병음을 입력해 보세요': 'Tapez le pinyin',
    '어떻게 읽는지 히라가나로 써 보세요': 'Écrivez la lecture en hiragana',
    '듣고 받아쓰세요': 'Écoutez et écrivez ce que vous entendez',
    '듣고 {R}로 받아쓰세요': 'Écoutez et écrivez en {R}',
    '{L}로 써 보세요': 'Écrivez-le en {L}',
    '{L}로 어떻게 말할까요? {R}로 써 보세요': 'Comment dit-on en {L} ? Écrivez en {R}',
    '예: ni3 hao3 → nǐ hǎo, 또는 nihao': 'ex. ni3 hao3 → nǐ hǎo, ou nihao',
    '예: taberu → たべる': 'ex. taberu → たべる',
    '철자를 입력하세요': 'Tapez l\'orthographe',
    '성조는 숫자(1~4)로 써요. 성조 없이 써도 철자가 맞으면 정답이에요.': 'Tapez les tons en chiffres (1–4). Une orthographe juste sans les tons compte aussi.',
    '로마자로 치면 히라가나로 바뀌어요. ん은 nn, 작은 っ는 자음 두 번(kitte), 장음 ー는 -': 'Le rōmaji devient des hiragana. ん = nn, petit っ = consonne doublée (kitte), ー long = -',
    'ä·ö·ü·ß 대신 ae·oe·ue·ss로 써도 돼요. 대소문자는 상관없어요.': 'Vous pouvez taper ae·oe·ue·ss au lieu de ä·ö·ü·ß. Les majuscules n\'ont pas d\'importance.',
    '대소문자는 상관없어요.': 'Les majuscules n\'ont pas d\'importance.',
    '악센트(é, ñ 등)를 빼고 써도 철자가 맞으면 정답이에요.': 'Une orthographe juste sans les accents (é, ñ…) compte aussi.',
    '모르겠어요': 'Je ne sais pas',
    '문장을 듣고 따라 말해 보세요': 'Écoutez et répétez la phrase',
    '소리 내어 말해 보세요': 'Dites-le à voix haute',
    '먼저 듣기': 'Écouter d\'abord',
    '버튼을 누르고 말하세요': 'Touchez le bouton et parlez',
    '괜찮아요. 발음을 듣고 한 번 더 따라 해 보세요.': 'Pas de souci. Écoutez la prononciation et réessayez.',
    '듣고 있어요…': 'J\'écoute…',
    '들린 말': 'Entendu',
    '(없음)': '(rien)',
    '한 번 더 해 볼까요?': 'On réessaie ?',
    '마이크 권한이 필요해요. 아래 버튼으로 넘어갈 수 있어요.': 'L\'accès au micro est nécessaire. Vous pouvez passer avec le bouton ci-dessous.',
    '음성 인식을 쓸 수 없어요. 아래 버튼으로 넘어가세요.': 'La reconnaissance vocale n\'est pas disponible. Passez avec le bouton ci-dessous.',
    '획순대로 써 보세요': 'Écrivez-le dans l\'ordre des traits',
    '한자 쓰기 연습 (선택)': 'Écriture des hanzi (facultatif)',
    '획순 데이터를 받으면 손으로 한자를 쓰는 문제가 나와요. 없어도 다른 문제로 다 배울 수 있어요.': 'Avec les données de traits, vous écrivez les hanzi à la main. Sans elles, vous pouvez tout apprendre avec les autres questions.',
    '획순 데이터 {size} 받음': 'Données de traits téléchargées ({size})',
    '획순 받기 ({size})': 'Télécharger les traits ({size})',
    '획순 지우기': 'Supprimer les traits',
    '획순 데이터를 지울까요? ({size})\n한자 쓰기 문제 대신 다른 문제가 나와요. 언제든 다시 받을 수 있어요.': 'Supprimer les données de traits ? ({size})\nD’autres questions remplaceront l’écriture des hanzi. Vous pourrez les retélécharger à tout moment.',
    '병음을 입력하고 소리 내어 말하는 연습': 'Saisir le pinyin et parler à voix haute',
    '획순 보기': 'Voir les traits',
    '작게': 'Plus petit',
    '크게': 'Plus grand',
    '칸 안에 손가락으로 한 획씩 그어 보세요': 'Tracez un trait à la fois dans le cadre',
    '획순을 한 번 더 보고 다시 써 보세요.': 'Regardez encore l\'ordre des traits et réessayez.',
    '좋아요!': 'Bien !',
    '정확해요!': 'Exact !',
    '완벽해요!': 'Parfait !',
    '잘했어요!': 'Bien joué !',
    '훌륭해요!': 'Excellent !',
    '{n}연속!': '{n} d\'affilée !',
    '정답은': 'La réponse est',
    '이 단어는 조금 뒤에 한 번 더 나와요.': 'Ce mot reviendra dans un instant.',
    '이 문장은 맞힐 때까지 다시 나와요.': 'Cette phrase reviendra jusqu\'à la bonne réponse.',
    '계속': 'Continuer',
    '레슨 완료!': 'Leçon terminée !',
    '복습 먼저 하기': 'Réviser d\'abord',
    '새 버전이 나왔어요': 'Une nouvelle version est prête',
    '벌써 받아 뒀어요. 누르면 바로 바뀌고 학습 기록은 그대로 남아요.': 'Elle est déjà téléchargée. Touchez pour l’appliquer tout de suite. Vos données d’apprentissage sont conservées.',
    '지금 업데이트': 'Mettre à jour',
    '복습부터 하고 시작해요': 'D’abord, on révise',
    '복습할 것이 {n}개 있어요. 한 번(최대 20단어)만 끝내면 다른 학습도 열려요.': '{n} éléments à réviser. Terminez une courte révision (20 mots au maximum) et tout le reste s’ouvre.',
    '오늘 복습은 한 번 했어요. 아직 {n}개가 남아 있어요.': 'La révision du jour est faite. Il en reste {n}.',
    '복습 시작': 'Commencer la révision',
    '나중에': 'Plus tard',
    '복습 완료!': 'Révision terminée !',
    '연습 완료!': 'Entraînement terminé !',
    '정답률': 'Précision',
    '걸린 시간': 'Temps',
    '{n}일 연속 학습!': 'Série de {n} jours !',
    '내일도 한입만 하면 이어져요': 'Une petite bouchée demain et la série continue',
    '오늘 목표 달성!': 'Objectif du jour atteint !',
    '헷갈린 단어': 'Mots difficiles',
    '이 단어들은 내일 복습에 나와요.': 'Ces mots reviendront dans la révision de demain.',
    '계속하기': 'Continuer',
    '점': 'pts',
    '최고 기록!': 'Nouveau record !',
    '시간 끝!': 'Temps écoulé !',
    '맞힌 수': 'Bonnes réponses',
    '최고 기록': 'Record',
    '틀린 단어': 'Mots ratés',
    '한 판 더': 'Rejouer',
    '아직': 'Nouveau',
    '외움': 'Su',
    '기억': 'Mémoire',
    '전체': 'Tous',
    '기억 %는 지금 이 단어를 떠올릴 수 있을 확률을 추정한 값이에요.': 'La mémoire en % est la probabilité estimée de vous souvenir du mot maintenant.',
    '업데이트 완료!': 'Mise à jour terminée !',
    '닫기': 'Fermer',
    '일': 'dim.',
    '월': 'lun.',
    '화': 'mar.',
    '수': 'mer.',
    '목': 'jeu.',
    '금': 'ven.',
    '토': 'sam.',
    '레벨 {n}': 'Niveau {n}',
    '연속 (최고 {n})': 'Série (record {n})',
    '배운 단어': 'Mots appris',
    '외운 단어': 'Mots sus',
    '지금 기억하고 있을 확률': 'Probabilité de vous en souvenir maintenant',
    '배운 단어 전체의 평균이에요. 복습할수록 오르고, 오래 안 보면 떨어져요.': 'La moyenne de tous les mots appris. Elle monte quand vous révisez et baisse si vous ne révisez pas.',
    '이번 주 XP': 'XP de la semaine',
    '배운 단어로 자유 연습 (+5 XP)': 'Entraînement libre avec les mots appris (+5 XP)',
    '60초 스피드 퀴즈': 'Quiz éclair de 60 secondes',
    '최고 {n}점': 'record {n}',
    '단어 {n}개부터': 'il faut {n} mots',
    '내가 쓰는 언어': 'Ma langue',
    '바꾸기': 'Changer',
    '배울 언어': 'Cours',
    '{L}로 배우는 과정이에요. 필요한 언어만 받아 두면 앱 용량이 작게 유지돼요. 지워도 학습 기록은 남아요.': 'Cours en {L}. Téléchargez seulement ce dont vous avez besoin pour garder l\'app légère. Votre progression reste même si vous supprimez un cours.',
    '이 언어로 배우는 과정은 아직 준비 중이에요.': 'Les cours pour cette langue ne sont pas encore prêts.',
    '하루 목표': 'Objectif du jour',
    '가볍게 10': 'Tranquille 10',
    '보통 20': 'Normal 20',
    '열심히 30': 'Sérieux 30',
    '집중 50': 'Intense 50',
    '레슨 하나에 10~15 XP예요.': 'Une leçon rapporte 10 à 15 XP.',
    '소리': 'Son',
    '효과음': 'Effets sonores',
    '켜기': 'Activé',
    '끄기': 'Désactivé',
    '자동 발음': 'Prononciation automatique',
    '말하기 문제': 'Exercices oraux',
    '이 브라우저는 음성 인식을 지원하지 않아 말하기 문제 대신 다른 문제가 나와요.': 'Ce navigateur ne gère pas la reconnaissance vocale : d\'autres exercices remplacent l\'oral.',
    '발음 테스트': 'Tester la voix',
    '목소리 {n}개': '{n} voix',
    '이 브라우저는 음성 읽기를 지원하지 않아요.': 'Ce navigateur ne gère pas la synthèse vocale.',
    '{L} 음성이 기기에 없을 수 있어요. 휴대폰 설정 → 텍스트 음성 변환에서 {L} 음성을 받아 주세요.': 'Votre appareil n\'a peut-être pas de voix en {L}. Installez-en une dans Réglages du téléphone → Synthèse vocale.',
    '콘텐츠와 업데이트': 'Contenu et mises à jour',
    '단어와 언어는 오픈소스 저장소 {link}에서 받아 와요. 누군가 저장소에 단어나 언어를 추가하면 앱을 다시 설치하지 않아도 반영돼요.': 'Les mots et les langues viennent du dépôt open source {link}. Quand quelqu\'un y ajoute des mots ou des langues, l\'app les récupère sans réinstallation.',
    '지금 쓰는 데이터': 'Données utilisées',
    'GitHub 최신': 'dernière version sur GitHub',
    '마지막으로 받은 GitHub 데이터': 'dernier téléchargement depuis GitHub',
    '앱에 들어 있는 데이터': 'intégrées à l\'app',
    '웹 버전은 항상 GitHub Pages의 최신 내용이에요.': 'La version web utilise toujours la dernière version de GitHub Pages.',
    '앱 버전': 'Version de l\'app',
    '최신': 'à jour',
    '앱 안에서 바로 업데이트됐어요 (처음 설치한 파일은 v{v}, 다시 설치할 필요 없어요)': 'Mise à jour dans l\'app (fichier installé : v{v}, inutile de réinstaller)',
    '새 버전은 바뀐 파일만 받아서 앱 안에서 바로 적용돼요. 새 기기 기능이 들어갈 때만 설치 파일을 다시 받아요.': 'Les mises à jour ne téléchargent que les fichiers modifiés et s\'appliquent dans l\'app. Un nouveau fichier d\'installation n\'est nécessaire que pour de nouvelles fonctions de l\'appareil.',
    '지금 업데이트 확인': 'Rechercher des mises à jour',
    '기록 백업': 'Sauvegarde',
    '학습 기록은 이 기기에만 저장돼요. 기기를 바꾸기 전에 내보내 두세요.': 'Votre progression n\'est enregistrée que sur cet appareil. Exportez-la avant de changer d\'appareil.',
    '내보내기': 'Exporter',
    '가져오기': 'Importer',
    '학습 기록 초기화': 'Réinitialiser la progression',
    '하루한입': 'Une bouchée par jour',
    '확인하는 중…': 'Vérification…',
    '단어 {n}개를 최신으로 받았어요.': 'Les {n} derniers mots sont chargés.',
    '단어 {n}개를 불러왔어요(GitHub에 연결하지 못함).': '{n} mots chargés (GitHub injoignable).',
    '새 버전 v{v}을 받았어요(바뀐 파일 {n}개). 바로 적용할게요…': 'v{v} téléchargée ({n} fichiers modifiés). Installation…',
    '새 앱 버전 v{v}이 있어요. 이번엔 설치 파일이 필요해요.': 'L\'app v{v} est disponible. Elle nécessite un nouveau fichier d\'installation.',
    '앱은 최신 버전이에요.': 'L\'app est à jour.',
    'v{v} 설치 파일 받기': 'Télécharger le fichier d’installation v{v}',
    '받은 파일을 열어 설치하면 끝이에요. 지금 앱은 지우지 마세요. 그래야 학습 기록이 그대로 남아요.': 'Ouvrez le fichier téléchargé pour l’installer. Ne désinstallez pas l’appli actuelle : votre progression sera conservée.',
    '새 앱 버전은 확인하지 못했어요. 잠시 뒤 다시 눌러 주세요.': 'Impossible de vérifier la version de l’appli. Réessayez dans un instant.',
    '확인하지 못했어요. 인터넷 연결을 확인해 주세요.': 'Vérification impossible. Vérifiez votre connexion internet.',
    '정말 모든 학습 기록을 지울까요? 되돌릴 수 없어요.': 'Vraiment supprimer toute la progression ? C\'est irréversible.',
    '가져왔어요!': 'Importé !',
    '백업 파일을 읽지 못했어요.': 'Impossible de lire le fichier de sauvegarde.',
    '언어 목록을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 열어 주세요.': 'Impossible de charger la liste des langues. Vérifiez votre connexion internet et rouvrez l\'app.',
    // 0.14.0 실력 테스트
    '실력 테스트로 건너뛰기': 'Avancer grâce à un test',
    '이미 아는 부분은 테스트를 보고 건너뛸 수 있어요. 어디서부터 시작할까요?': 'Vous pouvez passer ce que vous savez déjà en réussissant un test. Par où voulez-vous commencer ?',
    '다음 단원부터': 'À partir de l\'unité suivante',
    '{level}부터': 'À partir de {level}',
    '단원 목록에서 원하는 단원의 ⏩ 버튼을 눌러도 돼요.': 'Vous pouvez aussi toucher ⏩ sur n\'importe quelle unité du parcours.',
    '여기까지 건너뛰기': 'Avancer jusqu\'ici',
    '단원 {a}~{b}의 단어 {w}개 중에서 {q}문제를 내요.': '{q} questions tirées des {w} mots des unités {a} à {b}.',
    '{n}개까지 틀려도 통과예요(❤️). 통과하면 앞 단원을 끝낸 것으로 치고 이 단원부터 시작해요. 시험에 안 나온 단어는 나중에 단어 카드부터 배워요.': 'Vous pouvez faire jusqu\'à {n} erreurs et réussir quand même (❤️). Si vous réussissez, les unités précédentes comptent comme terminées et vous commencez ici. Les mots non demandés commenceront plus tard par une carte.',
    '테스트 시작': 'Commencer le test',
    '테스트를 보고 이 단원으로 건너뛰기': 'Passer un test pour aller à cette unité',
    '건너뛰기': 'Passer',
    '소리 문제 모두 건너뛰기': 'Passer toutes les questions audio',
    '테스트로 건너뜀': 'Passé grâce à un test',
    '이미 아는 부분은 실력 테스트로 건너뛰기': 'Vous connaissez déjà ? Avancez grâce à un test',
    '남은 기회': 'Erreurs restantes',
    '실력 테스트': 'Test de niveau',
    '테스트 통과!': 'Test réussi !',
    '이번엔 아쉬워요': 'Pas cette fois',
    '단원 {n}개를 건너뛰었어요. 이제 단원 {u}부터 시작해요.': 'Vous avez passé {n} unités. Vous commencez à l\'unité {u}.',
    '{a}문제 중 {b}개를 틀려서 테스트가 끝났어요. 차례로 배우거나 다시 도전해 보세요.': 'Le test s\'est arrêté après {b} erreurs sur {a} questions. Continuez dans l\'ordre ou réessayez.',
    '맞힌 문제': 'Bonnes réponses',
    '다시 도전': 'Réessayer',
    // v0.15.0 알림·실력 분석
    '취약한 단어와 문장': 'Mots et phrases difficiles',
    '문제를 풀 때마다 단어별·문장별로 틀린 기록을 모아요. 최근에, 자주 틀릴수록 위에 와요.': 'Chaque réponse est enregistrée par mot et par phrase. Plus une erreur est récente et fréquente, plus elle monte.',
    '자주 틀린 문제': 'Souvent raté',
    '{x}/{n}번 틀림': '{x}/{n} erreurs',
    '취약한 단어 집중 연습': 'Travailler les mots difficiles',
    '자주 틀린 문장': 'Phrases souvent ratées',
    '자주 틀린 문장 다시 풀기': 'Refaire les phrases ratées',
    '자주 틀리는 단어 {n}개: {w}': '{n} mots souvent ratés : {w}',
    '공부 알림': 'Rappels d\'étude',
    '알림은 화면 위에 배너로 떠요. 배너가 안 보이면 휴대폰 설정 → 알림 → 하루한입 → 공부 알림에서 \'팝업으로 표시\'를 켜 주세요.': 'Les notifications s\'affichent en bannière. Sinon, activez l\'affichage en pop-up dans Paramètres → Notifications → 하루한입 → Rappels d\'étude.',
    '뜻 이해': 'Compréhension',
    '떠올려 쓰기': 'Rappel et écriture',
    '발음과 읽기': 'Prononciation et lecture',
    '복습할 단어 {n}개가 기다려요': '{n} mots attendent une révision',
    '{s} 정답률이 {p}%로 가장 낮아요. 집중 연습해요': '{s} est votre point faible ({p} % de réussite). Entraînez-vous',
    '단원 {n} “{t}” 단어를 {p}%만 기억하고 있어요. 다시 볼까요?': 'Vous ne retenez que {p} % de l\'unité {n} « {t} ». La revoir ?',
    '다음 레슨: {t}': 'Leçon suivante : {t}',
    '실력 분석': 'Analyse des compétences',
    '{n}문제 더 풀면 분석해요': 'Encore {n} questions pour l\'analyse',
    '잘하는 부분': 'Points forts',
    '더 연습할 부분': 'À travailler',
    '오래전에 외운 단어도 최대 {n}일에 한 번은 다시 나와요. 틀리면 곧 다시 물어봐요.': 'Même les mots appris il y a longtemps reviennent au moins tous les {n} jours. Une erreur, et ils reviennent vite.',
    '오늘이 얼마 안 남았어요. 자기 전에 한입만 해요 🌙': 'La journée se termine. Une bouchée avant de dormir 🌙',
    '🔥 {n}일 연속 기록이 오늘 끊겨요! 레슨 하나면 이어져요': '🔥 Votre série de {n} jours s\'arrête aujourd\'hui ! Une leçon suffit',
    '{n}일째 쉬고 있어요. 오늘 한입으로 다시 시작해요': '{n} jours de pause. Reprenez aujourd\'hui avec une bouchée',
    '오늘 아직 한입도 안 했어요. 1분이면 충분해요 ✨': 'Pas encore de bouchée aujourd\'hui. Une minute suffit ✨',
    '아직 오늘 공부 전이에요. 지금 레슨 하나 어때요?': 'Vous n\'avez pas encore étudié aujourd\'hui. Une leçon maintenant ?',
    '약한 부분: {s}. 눌러서 5분만 집중 연습해요': 'Point faible : {s}. Touchez pour 5 minutes d\'entraînement ciblé',
    '오늘의 예문': 'Phrase du jour',
    '복습 문제': 'Question de révision',
    '{w} — 무슨 뜻일까요? 눌러서 풀어 봐요': '{w} — que signifie ce mot ? Touchez pour répondre',
    '미리 보는 새 단어': 'Aperçu d\'un nouveau mot',
    '{h}시': '{h} h',
    '알림': 'Notifications',
    '알림은 안드로이드 앱에서 받을 수 있어요.': 'Les notifications sont disponibles dans l\'app Android.',
    '알림을 받으려면 새 설치 파일(APK)을 한 번 설치해 주세요.': 'Pour recevoir des notifications, installez une fois le nouvel APK.',
    '공부 안 한 날 계속 알리기': 'Me relancer les jours sans étude',
    '첫 알림': 'Premier rappel',
    '그 다음': 'Ensuite',
    '{n}시간마다': 'Toutes les {n} h',
    '그날 레슨을 하나도 안 하면 밤 10시까지 계속 알려 드려요. 한입이라도 하면 그날 알림은 멈춰요.': 'Sans leçon ce jour-là, les rappels continuent jusqu\'à 22 h. Une bouchée suffit à les arrêter pour la journée.',
    '예문·복습 문제 알림': 'Phrases et questions de révision',
    '정한 시각': 'Heures fixes',
    '몇 시간마다': 'Toutes les X heures',
    '잊어 가거나 오래 안 본 단어의 예문과 뜻 문제를 보내 드려요. 누르면 그 단어로 바로 연습해요.': 'Envoie des phrases et des questions sur les mots que vous oubliez ou n\'avez pas vus depuis longtemps. Touchez pour vous entraîner.',
    '휴대폰에서 알림이 꺼져 있어요. 설정 → 앱 → 하루한입 → 알림에서 허용해 주세요.': 'Les notifications sont désactivées. Autorisez-les dans Paramètres → Applications → 하루한입 → Notifications.',
    '알림 미리 보기': 'Aperçu d\'une notification',
    '5초 뒤에 알림이 와요.': 'Une notification arrive dans 5 secondes.',
    // v0.16.0 클라우드 동기화
    '클라우드 동기화': 'Synchronisation cloud',
    '학습 기록을 내 구글 드라이브나 OneDrive의 이 앱 전용 폴더에 저장하고, 다른 기기의 기록과 자동으로 합쳐요. 다른 파일은 보지 않아요.': 'Enregistre vos progrès dans un dossier réservé à cette appli dans votre Google Drive ou OneDrive, et les fusionne automatiquement avec vos autres appareils. Vos autres fichiers ne sont jamais lus.',
    '공부를 마치거나 앱을 닫을 때, 다시 열 때 자동으로 동기화해요.': 'Synchronise automatiquement à la fin d’une séance, à la fermeture et à la réouverture de l’appli.',
    '구글 드라이브': 'Google Drive',
    '구글 드라이브 연결': 'Connecter Google Drive',
    'OneDrive 연결': 'Connecter OneDrive',
    '{P}에 연결돼 있어요.': 'Connecté à {P}.',
    '지금 동기화': 'Synchroniser',
    '연결 끊기': 'Déconnecter',
    '마지막 동기화: {t}': 'Dernière synchro : {t}',
    '아직 동기화하지 않았어요.': 'Pas encore synchronisé.',
    '동기화하는 중…': 'Synchronisation…',
    '동기화하지 못했어요: {e}': 'Synchronisation impossible : {e}',
    '{P} 연결이 풀렸어요. 다시 연결해 주세요.': '{P} a été déconnecté. Reconnectez-le.',
    '클라우드 동기화를 쓰려면 새 설치 파일(v{v} 이상)을 한 번 설치해 주세요.': 'Pour utiliser la synchro cloud, installez une fois le nouveau fichier de l’appli (v{v} ou plus).',
    '설치 파일 받기': 'Télécharger le fichier d’installation',
    '클라우드 동기화는 안드로이드 앱에서 쓸 수 있어요. 웹에서는 아래 내보내기·가져오기를 써 주세요.': 'La synchro cloud fonctionne dans l’appli Android. Sur le web, utilisez Exporter et Importer ci-dessous.',
    '연결을 끊을까요? 클라우드에 저장된 기록은 지우지 않아요.': 'Déconnecter ? Vos progrès enregistrés dans le cloud ne sont pas supprimés.',
    '학습 기록은 {P}와 동기화돼요. 파일로도 따로 보관할 수 있어요.': 'Vos progrès sont synchronisés avec {P}. Vous pouvez aussi en garder une copie en fichier.',
    '브라우저에서 마이크로소프트 계정으로 로그인해 주세요…': 'Connectez-vous avec votre compte Microsoft dans le navigateur…',
    'OneDrive 연결은 준비 중이에요(앱 등록이 필요해요).': 'OneDrive arrive bientôt (l’appli doit encore être enregistrée).',
  },
  de: {
    '단원 시험': 'Lektionsprüfung',
    '단원 단어를 모두 맞혀야 다음 단원이 열려요': 'Beantworte alle Wörter der Lektion richtig, um die nächste zu öffnen',
    '단어마다 두 번씩 물어요. 틀린 단어만 배우고 다시 시험 보면 돼요. 앞 단원에서 틀렸던 단어도 몇 개 같이 나와요.': 'Jedes Wort wird zweimal abgefragt. Lerne nur die falschen neu und versuche es noch einmal. Auch einige früher falsch beantwortete Wörter kommen vor.',
    '시험 통과 단어 {a}/{b}': 'Bestandene Wörter {a}/{b}',
    '모르는 단어 {n}개 배우기': 'Noch unbekannte Wörter lernen ({n})',
    '시험 보기': 'Prüfung starten',
    '단원 시험 통과!': 'Lektionsprüfung bestanden!',
    '이 단원의 단어를 모두 맞혔어요.': 'Du hast alle Wörter dieser Lektion richtig beantwortet.',
    '아직 통과하지 못했어요': 'Noch nicht bestanden',
    '틀린 단어만 다시 배우고 시험 보면 돼요. 이 단원에서 맞힌 단어는 통과한 것으로 남아요.': 'Lerne nur die falschen Wörter neu und versuche es noch einmal. Richtige Wörter dieser Lektion bleiben bestanden.',
    '안 배운 단어': 'Ungelernt',
    '틀린 단어는 배운 뒤에 시험에 다시 나와요.': 'Falsche Wörter kommen nach dem Lernen noch einmal in der Prüfung vor.',
    '시험': 'Prüfung',
    '시험 문제를 아직 받지 못했어요. 인터넷에 연결하고 앱을 다시 열어 주세요.': 'Die Prüfungsaufgaben wurden noch nicht geladen. Verbinde dich mit dem Internet und öffne die App erneut.',
    '어휘·문법': 'Wortschatz & Grammatik',
    '읽기': 'Lesen',
    '쓰기': 'Schreiben',
    '푼 문제': 'Gelöst',
    '틀린 문제': 'Falsch',
    '모의고사 ({n}문제, {m}분)': 'Probeprüfung ({n} Aufgaben, {m} Min.)',
    '틀린 문제 다시 풀기 ({n}개)': 'Falsche Aufgaben wiederholen ({n})',
    '이해 못한 문장 복습 ({n}개)': 'Unverstandene Sätze wiederholen ({n})',
    '실제 시험 유형을 따라 새로 만든 연습 문제예요. 시험 기관의 기출문제가 아니고, 보기 수는 5개로 맞췄어요.': 'Neue Übungsaufgaben nach dem Muster der echten Prüfung. Es sind keine Originalaufgaben, und es gibt immer 5 Antworten.',
    '순서에 맞게 놓으세요': 'Bring sie in die richtige Reihenfolge',
    '괄호에 들어갈 한자를 쓰세요': 'Schreib das fehlende Schriftzeichen',
    '듣고 질문에 맞는 답을 고르세요': 'Höre zu und beantworte die Frage',
    '듣고 알맞은 대답을 고르세요': 'Höre zu und wähle die passende Antwort',
    '밑줄 친 말에 맞는 것을 고르세요': 'Wähle, was zum unterstrichenen Wort passt',
    '빈칸에 알맞은 것을 고르세요': 'Wähle, was in die Lücke passt',
    '알맞은 답을 고르세요': 'Wähle die passende Antwort',
    '지금 그만두면 이번 문제 묶음이 끝나요. 그만할까요?': 'Wenn du jetzt gehst, endet diese Runde. Aufhören?',
    '내가 고른 답': 'Deine Antwort',
    '모의고사 결과': 'Ergebnis der Probeprüfung',
    '문제별 풀이': 'Aufgabe für Aufgabe',
    '눌러서 풀이를 보고, 이해 못한 문장을 고르세요.': 'Tippe auf eine Aufgabe und markiere Sätze, die du nicht verstanden hast.',
    '이해 못한 문장': 'Nicht verstanden',
    '이해 못한 문장이 있어요': 'Ich habe nicht jeden Satz verstanden',
    '모르는 단어를 누르면 뜻이 보이고, 복습에 더 자주 나와요.': 'Tippe auf ein unbekanntes Wort, um seine Bedeutung zu sehen. Es kommt dann öfter in Wiederholungen.',
    '복습에 더 자주 나와요': 'Öfter in Wiederholungen',
    '되돌리기': 'Rückgängig',
    '되돌렸어요': 'Rückgängig gemacht',
    '이 단어는 아직 사전에 없어요.': 'Dieses Wort ist noch nicht im Wörterbuch.',
    '문장 뜻': 'Satzbedeutung',
    '이해 못했어요': 'Nicht verstanden',
    '이해하지 못한 문장을 모두 고르세요. 뜻을 보여 주고, 복습에 자주 다시 내요.': 'Wähle alle Sätze, die du nicht verstanden hast. Sie kommen oft in der Wiederholung vor.',
    '경성': 'Neutraler Ton',
    '병음': 'Pinyin',
    '한자': 'Hanzi',
    '히라가나': 'Hiragana',
    '단어': 'Wort',
    '발음기호': 'IPA',
    '로마자': 'Umschrift',
    '한글로 직접 쓰고(로마자로 쳐도 돼요) 소리 내어 말하는 연습': 'Wörter auf Hangul tippen (Umschrift geht auch) und laut sprechen',
    '한글로 써도, 로마자로 써도 정답이에요. 띄어쓰기는 상관없어요.': 'Du kannst Hangul oder Umschrift tippen. Leerzeichen spielen keine Rolle.',
    '예: 학교 또는 hakgyo': 'z. B. 학교 oder hakgyo',
    '새 단어 1': 'Neue Wörter 1',
    '새 단어를 보고 바로 떠올려 보는 연습': 'Neue Wörter sehen und gleich wieder abrufen',
    '새 단어 2': 'Neue Wörter 2',
    '소리와 성조': 'Laute & Töne',
    '여러 목소리로 듣고 성조와 발음을 구별하는 연습': 'Verschiedene Stimmen hören und Töne und Laute unterscheiden',
    '쓰고 말하기': 'Schreiben & Sprechen',
    '한자를 직접 쓰고, 병음을 입력하고, 소리 내어 말하는 연습': 'Zeichen schreiben, Pinyin tippen und Wörter laut sagen',
    '문장 만들기': 'Sätze bauen',
    '배운 단어로 문장을 직접 조립하는 연습': 'Sätze aus den gelernten Wörtern zusammensetzen',
    '듣기': 'Hören',
    '여러 목소리로 듣고 발음을 구별하는 연습': 'Verschiedene Stimmen hören und Laute unterscheiden',
    '히라가나로 직접 입력하고(로마자로 쳐도 돼요) 소리 내어 말하는 연습': 'In Hiragana tippen (Romaji geht auch) und Wörter laut sagen',
    '철자를 직접 쓰고 소리 내어 말하는 연습': 'Wörter selbst schreiben und laut sagen',
    '철자는 맞아요! 성조까지 쓰면 더 좋아요.': 'Die Schreibweise stimmt! Mit Tönen noch besser.',
    '철자는 맞아요! 악센트까지: {w}': 'Die Schreibweise stimmt! Mit Akzenten: {w}',
    '관사까지 같이 외우면 좋아요: {w}': 'Lerne es am besten mit Artikel: {w}',
    '한국어': 'Deutsch',
    '문장': 'Satz',
    '성조': 'Ton',
    '성조 듣기': 'Ton hören',
    '문장 속 단어 뜻': 'Wort im Kontext',
    '빈칸 채우기': 'Lückentext',
    '문장 듣기': 'Satz hören',
    '{L} 문장': 'Satz auf {L}',
    '{R} 쓰기': '{R} schreiben',
    '받아쓰기': 'Diktat',
    '듣고 문장 만들기': 'Hören & bauen',
    '말하기': 'Sprechen',
    '따라 말하기': 'Nachsprechen',
    '한자 쓰기': 'Hanzi schreiben',
    '짝 맞추기': 'Paare finden',
    '새 단어': 'Neues Wort',
    '1성 ¯': '1. Ton ¯',
    '2성 ˊ': '2. Ton ˊ',
    '3성 ˇ': '3. Ton ˇ',
    '4성 ˋ': '4. Ton ˋ',
    '맞아요': 'Richtig',
    '아니에요': 'Falsch',
    '새 버전 받는 중': 'Update wird geladen',
    '바꾸는 중…': 'Wird aktualisiert…',
    '앱을 다시 켜 주세요': 'Bitte starte die App neu',
    '학습': 'Lernen',
    '단어장': 'Wörter',
    '기록': 'Statistik',
    '설정': 'Einstellungen',
    '배울 언어 바꾸기': 'Kurs wechseln',
    '연속 학습': 'Serie',
    '오늘 목표': 'Tagesziel',
    '단원 {n}': 'Lektion {n}',
    '잊어 가는 단어 복습': 'Verblassende Wörter wiederholen',
    '시작!': 'Los!',
    '모든 레슨 완료!': 'Alle Lektionen geschafft!',
    '복습과 자유 연습으로 실력을 유지하세요.': 'Halte dein Wissen mit Wiederholungen und freiem Üben frisch.',
    '지난 단원 보기': 'Frühere Lektionen anzeigen',
    '다음 단원 미리 보기 ({n}개 더)': 'Nächste Lektionen ansehen (noch {n})',
    'v{v} 적용': 'v{v} anwenden',
    '새 버전': 'Aktualisieren',
    '복습': 'Wiederholen',
    '60초': '60 s',
    '최고 {n}': 'Rekord {n}',
    '다시 하기 (+5 XP)': 'Nochmal üben (+5 XP)',
    '시작하기 (+10 XP)': 'Starten (+10 XP)',
    '단어 {n}개': '{n} Wörter',
    '배우는 중': 'Wird gelernt',
    '배우기': 'Lernen',
    '받기': 'Herunterladen',
    '배운 단어 {n}개': '{n} Wörter gelernt',
    '다시 받으면 이어서 해요': 'lade erneut herunter, um weiterzumachen',
    '지우기': 'Löschen',
    '받는 중…': 'Wird heruntergeladen…',
    '다시 시도': 'Nochmal versuchen',
    '내려받지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.': 'Download fehlgeschlagen. Prüfe deine Internetverbindung und tippe erneut.',
    '{L} 언어팩을 지울까요? ({size})\n학습 기록은 남아 있어서 다시 받으면 이어서 할 수 있어요.': 'Kurs löschen ({L})? ({size})\nDein Fortschritt bleibt erhalten, du kannst nach dem erneuten Herunterladen weitermachen.',
    '무엇을 배울까요?': 'Was möchtest du lernen?',
    '배우고 싶은 언어만 내려받아요. 나중에 설정에서 더 받거나 지울 수 있어요.': 'Lade nur die Sprachen herunter, die du willst. In den Einstellungen kannst du später weitere hinzufügen oder entfernen.',
    '{L}로 배우는 과정': 'Kurse für {L}-Sprechende',
    '쓰는 언어 바꾸기': 'Meine Sprache ändern',
    '{L} 계속 배우기': '{L} fortsetzen',
    '다른 언어 받기': 'Weitere Sprache holen',
    '{L} 언어팩 받는 중…': '{L} wird heruntergeladen…',
    '처음 한 번만 받아요 ({size})': 'Nur beim ersten Mal nötig ({size})',
    '그만하기': 'Beenden',
    '앞에서 본 단어 다시 보기': 'Frühere Wörter ansehen',
    '앞에서 본 단어': 'Frühere Wörter',
    '눌러서 발음을 들어 보세요. 지금 문제의 단어는 빠져 있어요.': 'Tippe, um die Aussprache zu hören. Das Wort der aktuellen Frage wird nicht angezeigt.',
    '문제로 돌아가기': 'Zurück zur Frage',
    '이어서 하기 ({i}/{n})': 'Weitermachen ({i}/{n})',
    '단어나 뜻으로 찾기': 'Wort oder Bedeutung suchen',
    '찾는 단어가 없어요.': 'Keine passenden Wörter.',
    '{n}개 가운데 {m}개만 보여요. 더 길게 써 보세요.': '{m} von {n} angezeigt. Gib mehr ein, um einzugrenzen.',
    '지금 그만두면 이번 레슨 진행이 사라져요. 그만할까요?': 'Wenn du jetzt aufhörst, geht der Fortschritt dieser Lektion verloren. Beenden?',
    '예문': 'Beispiel',
    '단어를 누르면 뜻이 보여요': 'Tippe auf ein Wort, um seine Bedeutung zu sehen',
    '이전 예문': 'Vorheriges Beispiel',
    '다음 예문': 'Nächstes Beispiel',
    '이전 단어': 'Vorheriges Wort',
    '다음 단어': 'Nächstes Wort',
    '지금 단어로 돌아가기': 'Zurück zum aktuellen Wort',
    '알겠어요': 'Verstanden',
    '천천히': 'Langsam',
    '무슨 뜻일까요?': 'Was bedeutet das?',
    '{L}로 뭘까요?': 'Wie sagt man das auf {L}?',
    '듣고 맞는 단어를 고르세요': 'Hör zu und wähle das Wort',
    '듣고 뜻을 고르세요': 'Hör zu und wähle die Bedeutung',
    '성조가 맞는 발음을 고르세요': 'Wähle die Aussprache mit den richtigen Tönen',
    '몇 성일까요? 잘 듣고 고르세요': 'Welcher Ton ist das? Hör genau hin',
    '이 발음의 한자는?': 'Welche Zeichen werden so ausgesprochen?',
    '이렇게 읽는 단어는?': 'Welches Wort wird so gelesen?',
    '어떻게 읽을까요?': 'Wie wird es gelesen?',
    '뜻이 맞을까요?': 'Ist das die richtige Bedeutung?',
    '표시한 단어는 무슨 뜻일까요?': 'Was bedeutet das markierte Wort?',
    '빈칸에 들어갈 단어는?': 'Welches Wort passt in die Lücke?',
    '이 문장은 무슨 뜻일까요?': 'Was bedeutet dieser Satz?',
    '문장을 듣고 뜻을 고르세요': 'Hör dir den Satz an und wähle die Bedeutung',
    '{L}로 맞게 옮긴 문장은?': 'Welcher Satz auf {L} ist richtig?',
    '짝을 맞춰 보세요': 'Finde die Paare',
    '듣고 문장을 만들어 보세요': 'Hör zu und bilde den Satz',
    '{L}로 옮겨 보세요': 'Übersetze auf {L}',
    '확인': 'Prüfen',
    '{n}글자': '{n} Buchstaben',
    '병음을 입력해 보세요': 'Tippe das Pinyin',
    '어떻게 읽는지 히라가나로 써 보세요': 'Schreib die Lesung in Hiragana',
    '듣고 받아쓰세요': 'Hör zu und schreib, was du hörst',
    '듣고 {R}로 받아쓰세요': 'Hör zu und schreib es in {R}',
    '{L}로 써 보세요': 'Schreib es auf {L}',
    '{L}로 어떻게 말할까요? {R}로 써 보세요': 'Wie sagt man das auf {L}? Schreib es in {R}',
    '예: ni3 hao3 → nǐ hǎo, 또는 nihao': 'z. B. ni3 hao3 → nǐ hǎo oder nihao',
    '예: taberu → たべる': 'z. B. taberu → たべる',
    '철자를 입력하세요': 'Tippe die Schreibweise',
    '성조는 숫자(1~4)로 써요. 성조 없이 써도 철자가 맞으면 정답이에요.': 'Töne als Zahlen (1–4) eingeben. Richtige Schreibweise ohne Töne zählt auch.',
    '로마자로 치면 히라가나로 바뀌어요. ん은 nn, 작은 っ는 자음 두 번(kitte), 장음 ー는 -': 'Romaji wird zu Hiragana. ん ist nn, kleines っ ist ein Doppelkonsonant (kitte), langes ー ist -',
    'ä·ö·ü·ß 대신 ae·oe·ue·ss로 써도 돼요. 대소문자는 상관없어요.': 'Statt ä·ö·ü·ß kannst du ae·oe·ue·ss tippen. Groß- und Kleinschreibung ist egal.',
    '대소문자는 상관없어요.': 'Groß- und Kleinschreibung ist egal.',
    '악센트(é, ñ 등)를 빼고 써도 철자가 맞으면 정답이에요.': 'Richtige Schreibweise ohne Akzente (é, ñ…) zählt auch.',
    '모르겠어요': 'Weiß ich nicht',
    '문장을 듣고 따라 말해 보세요': 'Hör zu und sprich den Satz nach',
    '소리 내어 말해 보세요': 'Sag es laut',
    '먼저 듣기': 'Erst anhören',
    '버튼을 누르고 말하세요': 'Tippe auf den Knopf und sprich',
    '괜찮아요. 발음을 듣고 한 번 더 따라 해 보세요.': 'Kein Problem. Hör dir die Aussprache an und versuch es noch einmal.',
    '듣고 있어요…': 'Höre zu…',
    '들린 말': 'Gehört',
    '(없음)': '(nichts)',
    '한 번 더 해 볼까요?': 'Noch einmal versuchen?',
    '마이크 권한이 필요해요. 아래 버튼으로 넘어갈 수 있어요.': 'Mikrofonzugriff wird benötigt. Mit dem Knopf unten kannst du überspringen.',
    '음성 인식을 쓸 수 없어요. 아래 버튼으로 넘어가세요.': 'Spracherkennung ist nicht verfügbar. Überspring mit dem Knopf unten.',
    '획순대로 써 보세요': 'Schreib es in der Strichreihenfolge',
    '한자 쓰기 연습 (선택)': 'Hanzi schreiben üben (optional)',
    '획순 데이터를 받으면 손으로 한자를 쓰는 문제가 나와요. 없어도 다른 문제로 다 배울 수 있어요.': 'Mit den Strichdaten schreibst du Hanzi von Hand. Auch ohne sie lernst du alles mit den anderen Aufgaben.',
    '획순 데이터 {size} 받음': 'Strichdaten geladen ({size})',
    '획순 받기 ({size})': 'Strichdaten laden ({size})',
    '획순 지우기': 'Strichdaten löschen',
    '획순 데이터를 지울까요? ({size})\n한자 쓰기 문제 대신 다른 문제가 나와요. 언제든 다시 받을 수 있어요.': 'Strichdaten löschen? ({size})\nStatt Hanzi zu schreiben, bekommst du andere Aufgaben. Du kannst sie jederzeit erneut laden.',
    '병음을 입력하고 소리 내어 말하는 연습': 'Pinyin tippen und laut sprechen',
    '획순 보기': 'Striche zeigen',
    '작게': 'Kleiner',
    '크게': 'Größer',
    '칸 안에 손가락으로 한 획씩 그어 보세요': 'Zeichne im Feld einen Strich nach dem anderen',
    '획순을 한 번 더 보고 다시 써 보세요.': 'Sieh dir die Strichreihenfolge noch einmal an und versuch es erneut.',
    '좋아요!': 'Gut!',
    '정확해요!': 'Richtig!',
    '완벽해요!': 'Perfekt!',
    '잘했어요!': 'Gut gemacht!',
    '훌륭해요!': 'Super!',
    '{n}연속!': '{n} richtig in Folge!',
    '정답은': 'Die Antwort ist',
    '이 단어는 조금 뒤에 한 번 더 나와요.': 'Dieses Wort kommt gleich noch einmal.',
    '이 문장은 맞힐 때까지 다시 나와요.': 'Dieser Satz kommt wieder, bis du ihn richtig hast.',
    '계속': 'Weiter',
    '레슨 완료!': 'Lektion geschafft!',
    '복습 먼저 하기': 'Zuerst wiederholen',
    '새 버전이 나왔어요': 'Eine neue Version ist da',
    '벌써 받아 뒀어요. 누르면 바로 바뀌고 학습 기록은 그대로 남아요.': 'Sie ist schon geladen. Tippe, um sofort zu wechseln. Dein Lernstand bleibt erhalten.',
    '지금 업데이트': 'Jetzt aktualisieren',
    '복습부터 하고 시작해요': 'Zuerst wird wiederholt',
    '복습할 것이 {n}개 있어요. 한 번(최대 20단어)만 끝내면 다른 학습도 열려요.': '{n} Wiederholungen warten. Nach einer kurzen Runde (höchstens 20 Wörter) ist alles andere offen.',
    '오늘 복습은 한 번 했어요. 아직 {n}개가 남아 있어요.': 'Die heutige Wiederholung ist geschafft. {n} warten noch.',
    '복습 시작': 'Wiederholung starten',
    '나중에': 'Später',
    '복습 완료!': 'Wiederholung geschafft!',
    '연습 완료!': 'Übung geschafft!',
    '정답률': 'Genauigkeit',
    '걸린 시간': 'Zeit',
    '{n}일 연속 학습!': '{n} Tage in Folge!',
    '내일도 한입만 하면 이어져요': 'Morgen nur ein Bissen, und die Serie geht weiter',
    '오늘 목표 달성!': 'Tagesziel erreicht!',
    '헷갈린 단어': 'Knifflige Wörter',
    '이 단어들은 내일 복습에 나와요.': 'Diese Wörter kommen in der Wiederholung morgen dran.',
    '계속하기': 'Weiter',
    '점': 'Pkt.',
    '최고 기록!': 'Neuer Rekord!',
    '시간 끝!': 'Zeit ist um!',
    '맞힌 수': 'Richtig',
    '최고 기록': 'Rekord',
    '틀린 단어': 'Verpasste Wörter',
    '한 판 더': 'Nochmal spielen',
    '아직': 'Neu',
    '외움': 'Gekonnt',
    '기억': 'Erinnerung',
    '전체': 'Alle',
    '기억 %는 지금 이 단어를 떠올릴 수 있을 확률을 추정한 값이에요.': 'Erinnerung in % ist die geschätzte Chance, dass du dich gerade an das Wort erinnerst.',
    '업데이트 완료!': 'Update abgeschlossen!',
    '닫기': 'Schließen',
    '일': 'So',
    '월': 'Mo',
    '화': 'Di',
    '수': 'Mi',
    '목': 'Do',
    '금': 'Fr',
    '토': 'Sa',
    '레벨 {n}': 'Level {n}',
    '연속 (최고 {n})': 'Serie (Rekord {n})',
    '배운 단어': 'Gelernte Wörter',
    '외운 단어': 'Gekonnte Wörter',
    '지금 기억하고 있을 확률': 'Chance, dass du dich gerade erinnerst',
    '배운 단어 전체의 평균이에요. 복습할수록 오르고, 오래 안 보면 떨어져요.': 'Der Durchschnitt über alle gelernten Wörter. Er steigt mit Wiederholungen und sinkt ohne.',
    '이번 주 XP': 'XP diese Woche',
    '배운 단어로 자유 연습 (+5 XP)': 'Freies Üben mit gelernten Wörtern (+5 XP)',
    '60초 스피드 퀴즈': '60-Sekunden-Schnellquiz',
    '최고 {n}점': 'Rekord {n}',
    '단어 {n}개부터': 'braucht {n} Wörter',
    '내가 쓰는 언어': 'Meine Sprache',
    '바꾸기': 'Ändern',
    '배울 언어': 'Kurse',
    '{L}로 배우는 과정이에요. 필요한 언어만 받아 두면 앱 용량이 작게 유지돼요. 지워도 학습 기록은 남아요.': 'Kurse für {L}-Sprechende. Lade nur herunter, was du brauchst, damit die App klein bleibt. Dein Fortschritt bleibt erhalten, auch wenn du einen Kurs löschst.',
    '이 언어로 배우는 과정은 아직 준비 중이에요.': 'Kurse für diese Sprache sind noch nicht fertig.',
    '하루 목표': 'Tagesziel',
    '가볍게 10': 'Locker 10',
    '보통 20': 'Normal 20',
    '열심히 30': 'Ernsthaft 30',
    '집중 50': 'Intensiv 50',
    '레슨 하나에 10~15 XP예요.': 'Eine Lektion bringt 10–15 XP.',
    '소리': 'Ton',
    '효과음': 'Soundeffekte',
    '켜기': 'An',
    '끄기': 'Aus',
    '자동 발음': 'Automatische Aussprache',
    '말하기 문제': 'Sprechübungen',
    '이 브라우저는 음성 인식을 지원하지 않아 말하기 문제 대신 다른 문제가 나와요.': 'Dieser Browser unterstützt keine Spracherkennung, daher ersetzen andere Übungen das Sprechen.',
    '발음 테스트': 'Stimme testen',
    '목소리 {n}개': '{n} Stimmen',
    '이 브라우저는 음성 읽기를 지원하지 않아요.': 'Dieser Browser unterstützt keine Sprachausgabe.',
    '{L} 음성이 기기에 없을 수 있어요. 휴대폰 설정 → 텍스트 음성 변환에서 {L} 음성을 받아 주세요.': 'Auf deinem Gerät fehlt vielleicht eine Stimme für {L}. Installiere eine unter Einstellungen → Text-in-Sprache.',
    '콘텐츠와 업데이트': 'Inhalte & Updates',
    '단어와 언어는 오픈소스 저장소 {link}에서 받아 와요. 누군가 저장소에 단어나 언어를 추가하면 앱을 다시 설치하지 않아도 반영돼요.': 'Wörter und Sprachen kommen aus dem Open-Source-Repository {link}. Wenn dort jemand Wörter oder Sprachen hinzufügt, übernimmt die App sie ohne Neuinstallation.',
    '지금 쓰는 데이터': 'Verwendete Daten',
    'GitHub 최신': 'neueste von GitHub',
    '마지막으로 받은 GitHub 데이터': 'zuletzt von GitHub geladen',
    '앱에 들어 있는 데이터': 'in der App enthalten',
    '웹 버전은 항상 GitHub Pages의 최신 내용이에요.': 'Die Webversion nutzt immer die neueste Fassung von GitHub Pages.',
    '앱 버전': 'App-Version',
    '최신': 'aktuell',
    '앱 안에서 바로 업데이트됐어요 (처음 설치한 파일은 v{v}, 다시 설치할 필요 없어요)': 'In der App aktualisiert (installierte Datei ist v{v}; keine Neuinstallation nötig)',
    '새 버전은 바뀐 파일만 받아서 앱 안에서 바로 적용돼요. 새 기기 기능이 들어갈 때만 설치 파일을 다시 받아요.': 'Updates laden nur geänderte Dateien und werden in der App angewendet. Eine neue Installationsdatei braucht es nur für neue Gerätefunktionen.',
    '지금 업데이트 확인': 'Nach Updates suchen',
    '기록 백업': 'Sicherung',
    '학습 기록은 이 기기에만 저장돼요. 기기를 바꾸기 전에 내보내 두세요.': 'Dein Fortschritt wird nur auf diesem Gerät gespeichert. Exportiere ihn, bevor du das Gerät wechselst.',
    '내보내기': 'Exportieren',
    '가져오기': 'Importieren',
    '학습 기록 초기화': 'Fortschritt zurücksetzen',
    '하루한입': 'Ein Bissen am Tag',
    '확인하는 중…': 'Wird geprüft…',
    '단어 {n}개를 최신으로 받았어요.': 'Die neuesten {n} Wörter geladen.',
    '단어 {n}개를 불러왔어요(GitHub에 연결하지 못함).': '{n} Wörter geladen (GitHub nicht erreichbar).',
    '새 버전 v{v}을 받았어요(바뀐 파일 {n}개). 바로 적용할게요…': 'v{v} heruntergeladen ({n} Dateien geändert). Wird jetzt angewendet…',
    '새 앱 버전 v{v}이 있어요. 이번엔 설치 파일이 필요해요.': 'App v{v} ist verfügbar. Dafür braucht es eine neue Installationsdatei.',
    '앱은 최신 버전이에요.': 'Die App ist aktuell.',
    'v{v} 설치 파일 받기': 'Installationsdatei v{v} laden',
    '받은 파일을 열어 설치하면 끝이에요. 지금 앱은 지우지 마세요. 그래야 학습 기록이 그대로 남아요.': 'Öffne die geladene Datei, um sie zu installieren. Lösche die jetzige App nicht, dann bleibt dein Lernstand erhalten.',
    '새 앱 버전은 확인하지 못했어요. 잠시 뒤 다시 눌러 주세요.': 'Die App-Version konnte nicht geprüft werden. Bitte versuche es gleich noch einmal.',
    '확인하지 못했어요. 인터넷 연결을 확인해 주세요.': 'Prüfung fehlgeschlagen. Bitte prüfe deine Internetverbindung.',
    '정말 모든 학습 기록을 지울까요? 되돌릴 수 없어요.': 'Wirklich den gesamten Fortschritt löschen? Das kann nicht rückgängig gemacht werden.',
    '가져왔어요!': 'Importiert!',
    '백업 파일을 읽지 못했어요.': 'Die Sicherungsdatei konnte nicht gelesen werden.',
    '언어 목록을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 열어 주세요.': 'Die Sprachliste konnte nicht geladen werden. Prüfe deine Internetverbindung und öffne die App erneut.',
    // 0.14.0 실력 테스트
    '실력 테스트로 건너뛰기': 'Mit einem Test überspringen',
    '이미 아는 부분은 테스트를 보고 건너뛸 수 있어요. 어디서부터 시작할까요?': 'Was du schon kannst, kannst du mit einem Test überspringen. Wo möchtest du anfangen?',
    '다음 단원부터': 'Ab der nächsten Lektion',
    '{level}부터': 'Ab {level}',
    '단원 목록에서 원하는 단원의 ⏩ 버튼을 눌러도 돼요.': 'Du kannst auch bei jeder Lektion im Pfad auf ⏩ tippen.',
    '여기까지 건너뛰기': 'Bis hierher überspringen',
    '단원 {a}~{b}의 단어 {w}개 중에서 {q}문제를 내요.': '{q} Fragen aus den {w} Wörtern der Lektionen {a}–{b}.',
    '{n}개까지 틀려도 통과예요(❤️). 통과하면 앞 단원을 끝낸 것으로 치고 이 단원부터 시작해요. 시험에 안 나온 단어는 나중에 단어 카드부터 배워요.': 'Du darfst bis zu {n} Fehler machen und bestehst trotzdem (❤️). Wenn du bestehst, gelten die vorherigen Lektionen als erledigt und du startest hier. Nicht abgefragte Wörter beginnen später mit einer Wortkarte.',
    '테스트 시작': 'Test starten',
    '테스트를 보고 이 단원으로 건너뛰기': 'Mit einem Test zu dieser Lektion springen',
    '건너뛰기': 'Überspringen',
    '소리 문제 모두 건너뛰기': 'Alle Audiofragen überspringen',
    '테스트로 건너뜀': 'Per Test übersprungen',
    '이미 아는 부분은 실력 테스트로 건너뛰기': 'Schon bekannt? Mit einem Test überspringen',
    '남은 기회': 'Verbleibende Fehler',
    '실력 테스트': 'Einstufungstest',
    '테스트 통과!': 'Test bestanden!',
    '이번엔 아쉬워요': 'Diesmal leider nicht',
    '단원 {n}개를 건너뛰었어요. 이제 단원 {u}부터 시작해요.': 'Du hast {n} Lektionen übersprungen. Es geht ab Lektion {u} weiter.',
    '{a}문제 중 {b}개를 틀려서 테스트가 끝났어요. 차례로 배우거나 다시 도전해 보세요.': 'Der Test endete nach {b} Fehlern bei {a} Fragen. Lern der Reihe nach weiter oder versuch es noch einmal.',
    '맞힌 문제': 'Richtig',
    '다시 도전': 'Nochmal versuchen',
    // v0.15.0 알림·실력 분석
    '취약한 단어와 문장': 'Schwierige Wörter & Sätze',
    '문제를 풀 때마다 단어별·문장별로 틀린 기록을 모아요. 최근에, 자주 틀릴수록 위에 와요.': 'Jede Antwort wird pro Wort und Satz gespeichert. Je häufiger und kürzlicher ein Fehler, desto weiter oben.',
    '자주 틀린 문제': 'Oft falsch',
    '{x}/{n}번 틀림': '{x}/{n} falsch',
    '취약한 단어 집중 연습': 'Schwierige Wörter üben',
    '자주 틀린 문장': 'Oft falsche Sätze',
    '자주 틀린 문장 다시 풀기': 'Falsche Sätze wiederholen',
    '자주 틀리는 단어 {n}개: {w}': '{n} oft falsche Wörter: {w}',
    '공부 알림': 'Lern-Erinnerungen',
    '알림은 화면 위에 배너로 떠요. 배너가 안 보이면 휴대폰 설정 → 알림 → 하루한입 → 공부 알림에서 \'팝업으로 표시\'를 켜 주세요.': 'Benachrichtigungen erscheinen als Banner. Falls nicht, aktiviere Pop-up in Einstellungen → Benachrichtigungen → 하루한입 → Lern-Erinnerungen.',
    '뜻 이해': 'Bedeutung verstehen',
    '떠올려 쓰기': 'Abrufen & schreiben',
    '발음과 읽기': 'Aussprache & Lesen',
    '복습할 단어 {n}개가 기다려요': '{n} Wörter warten auf Wiederholung',
    '{s} 정답률이 {p}%로 가장 낮아요. 집중 연습해요': '{s} ist deine schwächste Fähigkeit ({p} % richtig). Übe sie gezielt',
    '단원 {n} “{t}” 단어를 {p}%만 기억하고 있어요. 다시 볼까요?': 'Du erinnerst dich nur an {p} % von Lektion {n} „{t}“. Wiederholen?',
    '다음 레슨: {t}': 'Nächste Lektion: {t}',
    '실력 분석': 'Fähigkeitsanalyse',
    '{n}문제 더 풀면 분석해요': 'Noch {n} Fragen bis zur Analyse',
    '잘하는 부분': 'Stärken',
    '더 연습할 부분': 'Mehr üben',
    '오래전에 외운 단어도 최대 {n}일에 한 번은 다시 나와요. 틀리면 곧 다시 물어봐요.': 'Auch lange gelernte Wörter kommen mindestens alle {n} Tage wieder. Bei einem Fehler kommen sie bald erneut.',
    '오늘이 얼마 안 남았어요. 자기 전에 한입만 해요 🌙': 'Der Tag ist fast vorbei. Ein Bissen vor dem Schlafen 🌙',
    '🔥 {n}일 연속 기록이 오늘 끊겨요! 레슨 하나면 이어져요': '🔥 Deine {n}-Tage-Serie endet heute! Eine Lektion rettet sie',
    '{n}일째 쉬고 있어요. 오늘 한입으로 다시 시작해요': '{n} Tage Pause. Fang heute mit einem Bissen wieder an',
    '오늘 아직 한입도 안 했어요. 1분이면 충분해요 ✨': 'Heute noch kein Bissen. Eine Minute reicht ✨',
    '아직 오늘 공부 전이에요. 지금 레슨 하나 어때요?': 'Du hast heute noch nicht gelernt. Wie wäre es jetzt mit einer Lektion?',
    '약한 부분: {s}. 눌러서 5분만 집중 연습해요': 'Schwachstelle: {s}. Tippe für 5 Minuten gezieltes Üben',
    '오늘의 예문': 'Satz des Tages',
    '복습 문제': 'Wiederholungsfrage',
    '{w} — 무슨 뜻일까요? 눌러서 풀어 봐요': '{w} — was bedeutet das? Tippe zum Antworten',
    '미리 보는 새 단어': 'Neues Wort vorab',
    '{h}시': '{h} Uhr',
    '알림': 'Benachrichtigungen',
    '알림은 안드로이드 앱에서 받을 수 있어요.': 'Benachrichtigungen gibt es in der Android-App.',
    '알림을 받으려면 새 설치 파일(APK)을 한 번 설치해 주세요.': 'Für Benachrichtigungen installiere einmal die neue APK.',
    '공부 안 한 날 계속 알리기': 'An Tagen ohne Lernen erinnern',
    '첫 알림': 'Erste Erinnerung',
    '그 다음': 'Danach',
    '{n}시간마다': 'Alle {n} Std.',
    '그날 레슨을 하나도 안 하면 밤 10시까지 계속 알려 드려요. 한입이라도 하면 그날 알림은 멈춰요.': 'Ohne Lektion an dem Tag erinnern wir dich bis 22 Uhr. Ein Bissen stoppt sie für den Tag.',
    '예문·복습 문제 알림': 'Beispielsätze & Wiederholungsfragen',
    '정한 시각': 'Feste Zeiten',
    '몇 시간마다': 'Alle paar Stunden',
    '잊어 가거나 오래 안 본 단어의 예문과 뜻 문제를 보내 드려요. 누르면 그 단어로 바로 연습해요.': 'Schickt Sätze und Bedeutungsfragen zu Wörtern, die du vergisst oder lange nicht gesehen hast. Tippe, um sie zu üben.',
    '휴대폰에서 알림이 꺼져 있어요. 설정 → 앱 → 하루한입 → 알림에서 허용해 주세요.': 'Benachrichtigungen sind aus. Erlaube sie unter Einstellungen → Apps → 하루한입 → Benachrichtigungen.',
    '알림 미리 보기': 'Benachrichtigung testen',
    '5초 뒤에 알림이 와요.': 'In 5 Sekunden kommt eine Benachrichtigung.',
    // v0.16.0 클라우드 동기화
    '클라우드 동기화': 'Cloud-Sync',
    '학습 기록을 내 구글 드라이브나 OneDrive의 이 앱 전용 폴더에 저장하고, 다른 기기의 기록과 자동으로 합쳐요. 다른 파일은 보지 않아요.': 'Speichert deinen Lernstand in einem Ordner nur für diese App in deinem Google Drive oder OneDrive und führt ihn automatisch mit deinen anderen Geräten zusammen. Deine anderen Dateien werden nie gelesen.',
    '공부를 마치거나 앱을 닫을 때, 다시 열 때 자동으로 동기화해요.': 'Synchronisiert automatisch nach dem Lernen, beim Schließen und beim erneuten Öffnen der App.',
    '구글 드라이브': 'Google Drive',
    '구글 드라이브 연결': 'Google Drive verbinden',
    'OneDrive 연결': 'OneDrive verbinden',
    '{P}에 연결돼 있어요.': 'Mit {P} verbunden.',
    '지금 동기화': 'Jetzt synchronisieren',
    '연결 끊기': 'Trennen',
    '마지막 동기화: {t}': 'Letzte Synchronisierung: {t}',
    '아직 동기화하지 않았어요.': 'Noch nicht synchronisiert.',
    '동기화하는 중…': 'Synchronisiere…',
    '동기화하지 못했어요: {e}': 'Synchronisierung fehlgeschlagen: {e}',
    '{P} 연결이 풀렸어요. 다시 연결해 주세요.': '{P} wurde getrennt. Bitte erneut verbinden.',
    '클라우드 동기화를 쓰려면 새 설치 파일(v{v} 이상)을 한 번 설치해 주세요.': 'Für den Cloud-Sync installiere einmal die neue App-Datei (ab v{v}).',
    '설치 파일 받기': 'Installationsdatei laden',
    '클라우드 동기화는 안드로이드 앱에서 쓸 수 있어요. 웹에서는 아래 내보내기·가져오기를 써 주세요.': 'Der Cloud-Sync funktioniert in der Android-App. Im Web nutze unten Exportieren und Importieren.',
    '연결을 끊을까요? 클라우드에 저장된 기록은 지우지 않아요.': 'Trennen? Dein in der Cloud gespeicherter Lernstand wird nicht gelöscht.',
    '학습 기록은 {P}와 동기화돼요. 파일로도 따로 보관할 수 있어요.': 'Dein Lernstand wird mit {P} synchronisiert. Du kannst ihn zusätzlich als Datei sichern.',
    '브라우저에서 마이크로소프트 계정으로 로그인해 주세요…': 'Melde dich im Browser mit deinem Microsoft-Konto an…',
    'OneDrive 연결은 준비 중이에요(앱 등록이 필요해요).': 'OneDrive kommt bald (die App muss noch registriert werden).',
  },
  es: {
    '단원 시험': 'Examen de la lección',
    '단원 단어를 모두 맞혀야 다음 단원이 열려요': 'Acierta todas las palabras de la lección para abrir la siguiente',
    '단어마다 두 번씩 물어요. 틀린 단어만 배우고 다시 시험 보면 돼요. 앞 단원에서 틀렸던 단어도 몇 개 같이 나와요.': 'Cada palabra se pregunta dos veces. Si fallas alguna, repasa solo esas e inténtalo de nuevo. También salen algunas palabras que fallaste en lecciones anteriores.',
    '시험 통과 단어 {a}/{b}': 'Palabras aprobadas {a}/{b}',
    '모르는 단어 {n}개 배우기': 'Aprender las palabras que aún no sabes ({n})',
    '시험 보기': 'Hacer el examen',
    '단원 시험 통과!': '¡Examen de la lección aprobado!',
    '이 단원의 단어를 모두 맞혔어요.': 'Has acertado todas las palabras de esta lección.',
    '아직 통과하지 못했어요': 'Aún no has aprobado',
    '틀린 단어만 다시 배우고 시험 보면 돼요. 이 단원에서 맞힌 단어는 통과한 것으로 남아요.': 'Repasa solo las palabras que fallaste e inténtalo de nuevo. Las que acertaste en esta lección siguen aprobadas.',
    '안 배운 단어': 'Sin aprender',
    '틀린 단어는 배운 뒤에 시험에 다시 나와요.': 'Las palabras falladas vuelven al examen después de repasarlas.',
    '시험': 'Examen',
    '시험 문제를 아직 받지 못했어요. 인터넷에 연결하고 앱을 다시 열어 주세요.': 'Las preguntas de examen aún no se han descargado. Conéctate a internet y vuelve a abrir la app.',
    '어휘·문법': 'Vocabulario y gramática',
    '읽기': 'Lectura',
    '쓰기': 'Escritura',
    '푼 문제': 'Respondidas',
    '틀린 문제': 'Falladas',
    '모의고사 ({n}문제, {m}분)': 'Simulacro ({n} preguntas, {m} min)',
    '틀린 문제 다시 풀기 ({n}개)': 'Repetir las falladas ({n})',
    '이해 못한 문장 복습 ({n}개)': 'Repasar frases no entendidas ({n})',
    '실제 시험 유형을 따라 새로 만든 연습 문제예요. 시험 기관의 기출문제가 아니고, 보기 수는 5개로 맞췄어요.': 'Preguntas nuevas según el modelo del examen real. No son exámenes oficiales y siempre hay 5 opciones.',
    '순서에 맞게 놓으세요': 'Ponlos en el orden correcto',
    '괄호에 들어갈 한자를 쓰세요': 'Escribe el carácter que falta',
    '듣고 질문에 맞는 답을 고르세요': 'Escucha y responde a la pregunta',
    '듣고 알맞은 대답을 고르세요': 'Escucha y elige la mejor respuesta',
    '밑줄 친 말에 맞는 것을 고르세요': 'Elige lo que corresponde a lo subrayado',
    '빈칸에 알맞은 것을 고르세요': 'Elige lo que completa el hueco',
    '알맞은 답을 고르세요': 'Elige la respuesta correcta',
    '지금 그만두면 이번 문제 묶음이 끝나요. 그만할까요?': 'Si sales ahora, termina esta serie. ¿Salir?',
    '내가 고른 답': 'Tu respuesta',
    '모의고사 결과': 'Resultado del simulacro',
    '문제별 풀이': 'Pregunta por pregunta',
    '눌러서 풀이를 보고, 이해 못한 문장을 고르세요.': 'Toca una pregunta para revisarla y marcar las frases que no entendiste.',
    '이해 못한 문장': 'Frase no entendida',
    '이해 못한 문장이 있어요': 'Hay frases que no entendí',
    '모르는 단어를 누르면 뜻이 보이고, 복습에 더 자주 나와요.': 'Toca una palabra que no sepas para ver su significado. Saldrá más a menudo en los repasos.',
    '복습에 더 자주 나와요': 'Más a menudo en los repasos',
    '되돌리기': 'Deshacer',
    '되돌렸어요': 'Deshecho',
    '이 단어는 아직 사전에 없어요.': 'Esta palabra aún no está en el diccionario.',
    '문장 뜻': 'Significado de la frase',
    '이해 못했어요': 'No lo entendí',
    '이해하지 못한 문장을 모두 고르세요. 뜻을 보여 주고, 복습에 자주 다시 내요.': 'Elige todas las frases que no entendiste. Volverán a menudo en tus repasos.',
    '경성': 'Tono neutro',
    '병음': 'Pinyin',
    '한자': 'Hanzi',
    '히라가나': 'Hiragana',
    '단어': 'Palabra',
    '발음기호': 'AFI',
    '로마자': 'Romanización',
    '한글로 직접 쓰고(로마자로 쳐도 돼요) 소리 내어 말하는 연습': 'Escribe en hangul (también vale la romanización) y habla en voz alta',
    '한글로 써도, 로마자로 써도 정답이에요. 띄어쓰기는 상관없어요.': 'Puedes escribir en hangul o en romanización. Los espacios no importan.',
    '예: 학교 또는 hakgyo': 'p. ej.: 학교 o hakgyo',
    '새 단어 1': 'Palabras nuevas 1',
    '새 단어를 보고 바로 떠올려 보는 연습': 'Mira palabras nuevas y recuérdalas enseguida',
    '새 단어 2': 'Palabras nuevas 2',
    '소리와 성조': 'Sonidos y tonos',
    '여러 목소리로 듣고 성조와 발음을 구별하는 연습': 'Escucha varias voces y distingue tonos y sonidos',
    '쓰고 말하기': 'Escribir y hablar',
    '한자를 직접 쓰고, 병음을 입력하고, 소리 내어 말하는 연습': 'Escribe caracteres, teclea pinyin y di las palabras en voz alta',
    '문장 만들기': 'Formar frases',
    '배운 단어로 문장을 직접 조립하는 연습': 'Forma frases con las palabras que has aprendido',
    '듣기': 'Escuchar',
    '여러 목소리로 듣고 발음을 구별하는 연습': 'Escucha varias voces y distingue los sonidos',
    '히라가나로 직접 입력하고(로마자로 쳐도 돼요) 소리 내어 말하는 연습': 'Escribe en hiragana (también vale romaji) y di las palabras en voz alta',
    '철자를 직접 쓰고 소리 내어 말하는 연습': 'Escribe tú las palabras y dilas en voz alta',
    '철자는 맞아요! 성조까지 쓰면 더 좋아요.': '¡La ortografía es correcta! Con tonos, aún mejor.',
    '철자는 맞아요! 악센트까지: {w}': '¡La ortografía es correcta! Con tildes: {w}',
    '관사까지 같이 외우면 좋아요: {w}': 'Mejor apréndela con el artículo: {w}',
    '한국어': 'Español',
    '문장': 'Frase',
    '성조': 'Tono',
    '성조 듣기': 'Escuchar el tono',
    '문장 속 단어 뜻': 'Palabra en contexto',
    '빈칸 채우기': 'Rellenar el hueco',
    '문장 듣기': 'Escuchar la frase',
    '{L} 문장': 'Frase en {L}',
    '{R} 쓰기': 'Escribir en {R}',
    '받아쓰기': 'Dictado',
    '듣고 문장 만들기': 'Escuchar y formar',
    '말하기': 'Hablar',
    '따라 말하기': 'Repetir',
    '한자 쓰기': 'Escribir hanzi',
    '짝 맞추기': 'Emparejar',
    '새 단어': 'Palabra nueva',
    '1성 ¯': '1.er tono ¯',
    '2성 ˊ': '2.º tono ˊ',
    '3성 ˇ': '3.er tono ˇ',
    '4성 ˋ': '4.º tono ˋ',
    '맞아요': 'Correcto',
    '아니에요': 'Incorrecto',
    '새 버전 받는 중': 'Descargando actualización',
    '바꾸는 중…': 'Actualizando…',
    '앱을 다시 켜 주세요': 'Reinicia la app, por favor',
    '학습': 'Aprender',
    '단어장': 'Palabras',
    '기록': 'Estadísticas',
    '설정': 'Ajustes',
    '배울 언어 바꾸기': 'Cambiar de curso',
    '연속 학습': 'Racha',
    '오늘 목표': 'Meta diaria',
    '단원 {n}': 'Lección {n}',
    '잊어 가는 단어 복습': 'Repasar palabras que se olvidan',
    '시작!': '¡Vamos!',
    '모든 레슨 완료!': '¡Has completado todas las lecciones!',
    '복습과 자유 연습으로 실력을 유지하세요.': 'Mantén fresco lo aprendido con repasos y práctica libre.',
    '지난 단원 보기': 'Ver lecciones anteriores',
    '다음 단원 미리 보기 ({n}개 더)': 'Ver próximas lecciones (quedan {n})',
    'v{v} 적용': 'Aplicar v{v}',
    '새 버전': 'Actualizar',
    '복습': 'Repasar',
    '60초': '60 s',
    '최고 {n}': 'Récord {n}',
    '다시 하기 (+5 XP)': 'Practicar otra vez (+5 XP)',
    '시작하기 (+10 XP)': 'Empezar (+10 XP)',
    '단어 {n}개': '{n} palabras',
    '배우는 중': 'Aprendiendo',
    '배우기': 'Aprender',
    '받기': 'Descargar',
    '배운 단어 {n}개': '{n} palabras aprendidas',
    '다시 받으면 이어서 해요': 'vuelve a descargarlo para continuar',
    '지우기': 'Eliminar',
    '받는 중…': 'Descargando…',
    '다시 시도': 'Reintentar',
    '내려받지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.': 'Error en la descarga. Comprueba tu conexión a internet y vuelve a tocar.',
    '{L} 언어팩을 지울까요? ({size})\n학습 기록은 남아 있어서 다시 받으면 이어서 할 수 있어요.': '¿Eliminar el curso ({L})? ({size})\nTu progreso se conserva; puedes continuar después de volver a descargarlo.',
    '무엇을 배울까요?': '¿Qué quieres aprender?',
    '배우고 싶은 언어만 내려받아요. 나중에 설정에서 더 받거나 지울 수 있어요.': 'Descarga solo los idiomas que quieras. Más adelante puedes añadir o quitar otros en Ajustes.',
    '{L}로 배우는 과정': 'Cursos para hablantes de {L}',
    '쓰는 언어 바꾸기': 'Cambiar mi idioma',
    '{L} 계속 배우기': 'Continuar con {L}',
    '다른 언어 받기': 'Añadir otro idioma',
    '{L} 언어팩 받는 중…': 'Descargando {L}…',
    '처음 한 번만 받아요 ({size})': 'Solo hace falta la primera vez ({size})',
    '그만하기': 'Salir',
    '앞에서 본 단어 다시 보기': 'Ver palabras anteriores',
    '앞에서 본 단어': 'Palabras anteriores',
    '눌러서 발음을 들어 보세요. 지금 문제의 단어는 빠져 있어요.': 'Toca para oír la pronunciación. La palabra de la pregunta actual no se muestra.',
    '문제로 돌아가기': 'Volver a la pregunta',
    '이어서 하기 ({i}/{n})': 'Seguir donde lo dejaste ({i}/{n})',
    '단어나 뜻으로 찾기': 'Buscar palabra o significado',
    '찾는 단어가 없어요.': 'No se encontraron palabras.',
    '{n}개 가운데 {m}개만 보여요. 더 길게 써 보세요.': 'Se muestran {m} de {n}. Escribe más para acotar.',
    '지금 그만두면 이번 레슨 진행이 사라져요. 그만할까요?': 'Si sales ahora, se perderá el progreso de esta lección. ¿Salir?',
    '예문': 'Ejemplo',
    '단어를 누르면 뜻이 보여요': 'Toca una palabra para ver su significado',
    '이전 예문': 'Ejemplo anterior',
    '다음 예문': 'Ejemplo siguiente',
    '이전 단어': 'Palabra anterior',
    '다음 단어': 'Palabra siguiente',
    '지금 단어로 돌아가기': 'Volver a la palabra actual',
    '알겠어요': 'Entendido',
    '천천히': 'Despacio',
    '무슨 뜻일까요?': '¿Qué significa?',
    '{L}로 뭘까요?': '¿Cómo se dice en {L}?',
    '듣고 맞는 단어를 고르세요': 'Escucha y elige la palabra',
    '듣고 뜻을 고르세요': 'Escucha y elige el significado',
    '성조가 맞는 발음을 고르세요': 'Elige la pronunciación con los tonos correctos',
    '몇 성일까요? 잘 듣고 고르세요': '¿Qué tono es? Escucha con atención',
    '이 발음의 한자는?': '¿Qué caracteres se pronuncian así?',
    '이렇게 읽는 단어는?': '¿Qué palabra se lee así?',
    '어떻게 읽을까요?': '¿Cómo se lee?',
    '뜻이 맞을까요?': '¿Es este el significado correcto?',
    '표시한 단어는 무슨 뜻일까요?': '¿Qué significa la palabra marcada?',
    '빈칸에 들어갈 단어는?': '¿Qué palabra va en el hueco?',
    '이 문장은 무슨 뜻일까요?': '¿Qué significa esta frase?',
    '문장을 듣고 뜻을 고르세요': 'Escucha la frase y elige el significado',
    '{L}로 맞게 옮긴 문장은?': '¿Qué frase en {L} es correcta?',
    '짝을 맞춰 보세요': 'Encuentra las parejas',
    '듣고 문장을 만들어 보세요': 'Escucha y forma la frase',
    '{L}로 옮겨 보세요': 'Traduce al {L}',
    '확인': 'Comprobar',
    '{n}글자': '{n} letras',
    '병음을 입력해 보세요': 'Escribe el pinyin',
    '어떻게 읽는지 히라가나로 써 보세요': 'Escribe la lectura en hiragana',
    '듣고 받아쓰세요': 'Escucha y escribe lo que oyes',
    '듣고 {R}로 받아쓰세요': 'Escucha y escríbelo en {R}',
    '{L}로 써 보세요': 'Escríbelo en {L}',
    '{L}로 어떻게 말할까요? {R}로 써 보세요': '¿Cómo se dice en {L}? Escríbelo en {R}',
    '예: ni3 hao3 → nǐ hǎo, 또는 nihao': 'p. ej. ni3 hao3 → nǐ hǎo o nihao',
    '예: taberu → たべる': 'p. ej. taberu → たべる',
    '철자를 입력하세요': 'Escribe la palabra',
    '성조는 숫자(1~4)로 써요. 성조 없이 써도 철자가 맞으면 정답이에요.': 'Escribe los tonos con números (1–4). La ortografía correcta sin tonos también vale.',
    '로마자로 치면 히라가나로 바뀌어요. ん은 nn, 작은 っ는 자음 두 번(kitte), 장음 ー는 -': 'El romaji se convierte en hiragana. ん es nn, la っ pequeña es una consonante doble (kitte), la ー larga es -',
    'ä·ö·ü·ß 대신 ae·oe·ue·ss로 써도 돼요. 대소문자는 상관없어요.': 'En lugar de ä·ö·ü·ß puedes escribir ae·oe·ue·ss. Mayúsculas y minúsculas dan igual.',
    '대소문자는 상관없어요.': 'Mayúsculas y minúsculas dan igual.',
    '악센트(é, ñ 등)를 빼고 써도 철자가 맞으면 정답이에요.': 'La ortografía correcta sin acentos (é, ñ…) también vale.',
    '모르겠어요': 'No lo sé',
    '문장을 듣고 따라 말해 보세요': 'Escucha y repite la frase',
    '소리 내어 말해 보세요': 'Dilo en voz alta',
    '먼저 듣기': 'Escucha primero',
    '버튼을 누르고 말하세요': 'Toca el botón y habla',
    '괜찮아요. 발음을 듣고 한 번 더 따라 해 보세요.': 'No pasa nada. Escucha la pronunciación y vuelve a intentarlo.',
    '듣고 있어요…': 'Escuchando…',
    '들린 말': 'Se ha oído',
    '(없음)': '(nada)',
    '한 번 더 해 볼까요?': '¿Intentarlo otra vez?',
    '마이크 권한이 필요해요. 아래 버튼으로 넘어갈 수 있어요.': 'Hace falta acceso al micrófono. Puedes saltarlo con el botón de abajo.',
    '음성 인식을 쓸 수 없어요. 아래 버튼으로 넘어가세요.': 'El reconocimiento de voz no está disponible. Sáltalo con el botón de abajo.',
    '획순대로 써 보세요': 'Escríbelo siguiendo el orden de los trazos',
    '한자 쓰기 연습 (선택)': 'Práctica de escritura de hanzi (opcional)',
    '획순 데이터를 받으면 손으로 한자를 쓰는 문제가 나와요. 없어도 다른 문제로 다 배울 수 있어요.': 'Con los datos de trazos practicas los hanzi a mano. Sin ellos también puedes aprenderlo todo con las demás preguntas.',
    '획순 데이터 {size} 받음': 'Datos de trazos descargados ({size})',
    '획순 받기 ({size})': 'Descargar trazos ({size})',
    '획순 지우기': 'Eliminar trazos',
    '획순 데이터를 지울까요? ({size})\n한자 쓰기 문제 대신 다른 문제가 나와요. 언제든 다시 받을 수 있어요.': '¿Eliminar los datos de trazos? ({size})\nEn lugar de escribir hanzi saldrán otras preguntas. Puedes volver a descargarlos cuando quieras.',
    '병음을 입력하고 소리 내어 말하는 연습': 'Escribir en pinyin y hablar en voz alta',
    '획순 보기': 'Mostrar trazos',
    '작게': 'Más pequeño',
    '크게': 'Más grande',
    '칸 안에 손가락으로 한 획씩 그어 보세요': 'Dibuja en el recuadro un trazo detrás de otro',
    '획순을 한 번 더 보고 다시 써 보세요.': 'Vuelve a mirar el orden de los trazos e inténtalo otra vez.',
    '좋아요!': '¡Bien!',
    '정확해요!': '¡Correcto!',
    '완벽해요!': '¡Perfecto!',
    '잘했어요!': '¡Buen trabajo!',
    '훌륭해요!': '¡Genial!',
    '{n}연속!': '¡{n} seguidas!',
    '정답은': 'La respuesta es',
    '이 단어는 조금 뒤에 한 번 더 나와요.': 'Esta palabra volverá a salir enseguida.',
    '이 문장은 맞힐 때까지 다시 나와요.': 'Esta frase volverá a salir hasta que aciertes.',
    '계속': 'Continuar',
    '레슨 완료!': '¡Lección completada!',
    '복습 먼저 하기': 'Repasar primero',
    '새 버전이 나왔어요': 'Hay una versión nueva',
    '벌써 받아 뒀어요. 누르면 바로 바뀌고 학습 기록은 그대로 남아요.': 'Ya está descargada. Toca para cambiar al momento. Tu progreso se conserva.',
    '지금 업데이트': 'Actualizar ahora',
    '복습부터 하고 시작해요': 'Primero, a repasar',
    '복습할 것이 {n}개 있어요. 한 번(최대 20단어)만 끝내면 다른 학습도 열려요.': 'Hay {n} repasos pendientes. Termina un repaso corto (hasta 20 palabras) y se abre todo lo demás.',
    '오늘 복습은 한 번 했어요. 아직 {n}개가 남아 있어요.': 'Ya hiciste el repaso de hoy. Quedan {n}.',
    '복습 시작': 'Empezar el repaso',
    '나중에': 'Más tarde',
    '복습 완료!': '¡Repaso completado!',
    '연습 완료!': '¡Práctica completada!',
    '정답률': 'Precisión',
    '걸린 시간': 'Tiempo',
    '{n}일 연속 학습!': '¡{n} días seguidos!',
    '내일도 한입만 하면 이어져요': 'Mañana, solo un bocado y la racha sigue',
    '오늘 목표 달성!': '¡Meta diaria cumplida!',
    '헷갈린 단어': 'Palabras difíciles',
    '이 단어들은 내일 복습에 나와요.': 'Estas palabras saldrán en el repaso de mañana.',
    '계속하기': 'Continuar',
    '점': 'ptos.',
    '최고 기록!': '¡Nuevo récord!',
    '시간 끝!': '¡Se acabó el tiempo!',
    '맞힌 수': 'Aciertos',
    '최고 기록': 'Récord',
    '틀린 단어': 'Palabras falladas',
    '한 판 더': 'Jugar otra vez',
    '아직': 'Nuevas',
    '외움': 'Dominadas',
    '기억': 'Memoria',
    '전체': 'Todas',
    '기억 %는 지금 이 단어를 떠올릴 수 있을 확률을 추정한 값이에요.': 'La memoria en % es la probabilidad estimada de que recuerdes la palabra ahora mismo.',
    '업데이트 완료!': '¡Actualización completada!',
    '닫기': 'Cerrar',
    '일': 'Do',
    '월': 'Lu',
    '화': 'Ma',
    '수': 'Mi',
    '목': 'Ju',
    '금': 'Vi',
    '토': 'Sá',
    '레벨 {n}': 'Nivel {n}',
    '연속 (최고 {n})': 'Racha (récord {n})',
    '배운 단어': 'Palabras aprendidas',
    '외운 단어': 'Palabras dominadas',
    '지금 기억하고 있을 확률': 'Probabilidad de recordar ahora',
    '배운 단어 전체의 평균이에요. 복습할수록 오르고, 오래 안 보면 떨어져요.': 'La media de todas las palabras aprendidas. Sube con los repasos y baja sin ellos.',
    '이번 주 XP': 'XP esta semana',
    '배운 단어로 자유 연습 (+5 XP)': 'Práctica libre con palabras aprendidas (+5 XP)',
    '60초 스피드 퀴즈': 'Quiz rápido de 60 segundos',
    '최고 {n}점': 'Récord {n}',
    '단어 {n}개부터': 'necesita {n} palabras',
    '내가 쓰는 언어': 'Mi idioma',
    '바꾸기': 'Cambiar',
    '배울 언어': 'Cursos',
    '{L}로 배우는 과정이에요. 필요한 언어만 받아 두면 앱 용량이 작게 유지돼요. 지워도 학습 기록은 남아요.': 'Cursos para hablantes de {L}. Descarga solo lo que necesites para que la app ocupe poco. Tu progreso se conserva aunque elimines un curso.',
    '이 언어로 배우는 과정은 아직 준비 중이에요.': 'Los cursos para este idioma aún no están listos.',
    '하루 목표': 'Meta diaria',
    '가볍게 10': 'Tranquilo 10',
    '보통 20': 'Normal 20',
    '열심히 30': 'En serio 30',
    '집중 50': 'Intensivo 50',
    '레슨 하나에 10~15 XP예요.': 'Una lección da 10–15 XP.',
    '소리': 'Sonido',
    '효과음': 'Efectos de sonido',
    '켜기': 'Activado',
    '끄기': 'Desactivado',
    '자동 발음': 'Pronunciación automática',
    '말하기 문제': 'Ejercicios de habla',
    '이 브라우저는 음성 인식을 지원하지 않아 말하기 문제 대신 다른 문제가 나와요.': 'Este navegador no admite reconocimiento de voz, así que otros ejercicios sustituyen a los de habla.',
    '발음 테스트': 'Probar la voz',
    '목소리 {n}개': '{n} voces',
    '이 브라우저는 음성 읽기를 지원하지 않아요.': 'Este navegador no admite síntesis de voz.',
    '{L} 음성이 기기에 없을 수 있어요. 휴대폰 설정 → 텍스트 음성 변환에서 {L} 음성을 받아 주세요.': 'Puede que tu dispositivo no tenga voz para {L}. Instala una en Ajustes → Texto a voz.',
    '콘텐츠와 업데이트': 'Contenido y actualizaciones',
    '단어와 언어는 오픈소스 저장소 {link}에서 받아 와요. 누군가 저장소에 단어나 언어를 추가하면 앱을 다시 설치하지 않아도 반영돼요.': 'Las palabras y los idiomas vienen del repositorio de código abierto {link}. Si alguien añade palabras o idiomas allí, la app los recibe sin reinstalar.',
    '지금 쓰는 데이터': 'Datos en uso',
    'GitHub 최신': 'lo último de GitHub',
    '마지막으로 받은 GitHub 데이터': 'cargado de GitHub la última vez',
    '앱에 들어 있는 데이터': 'incluido en la app',
    '웹 버전은 항상 GitHub Pages의 최신 내용이에요.': 'La versión web usa siempre lo último de GitHub Pages.',
    '앱 버전': 'Versión de la app',
    '최신': 'al día',
    '앱 안에서 바로 업데이트됐어요 (처음 설치한 파일은 v{v}, 다시 설치할 필요 없어요)': 'Actualizada dentro de la app (el archivo instalado es v{v}; no hace falta reinstalar)',
    '새 버전은 바뀐 파일만 받아서 앱 안에서 바로 적용돼요. 새 기기 기능이 들어갈 때만 설치 파일을 다시 받아요.': 'Las actualizaciones descargan solo los archivos cambiados y se aplican dentro de la app. Solo hace falta un nuevo archivo de instalación para funciones nuevas del dispositivo.',
    '지금 업데이트 확인': 'Buscar actualizaciones',
    '기록 백업': 'Copia de seguridad',
    '학습 기록은 이 기기에만 저장돼요. 기기를 바꾸기 전에 내보내 두세요.': 'Tu progreso se guarda solo en este dispositivo. Expórtalo antes de cambiar de dispositivo.',
    '내보내기': 'Exportar',
    '가져오기': 'Importar',
    '학습 기록 초기화': 'Reiniciar el progreso',
    '하루한입': 'Un bocado al día',
    '확인하는 중…': 'Comprobando…',
    '단어 {n}개를 최신으로 받았어요.': 'Se han cargado las {n} palabras más recientes.',
    '단어 {n}개를 불러왔어요(GitHub에 연결하지 못함).': '{n} palabras cargadas (no se pudo conectar con GitHub).',
    '새 버전 v{v}을 받았어요(바뀐 파일 {n}개). 바로 적용할게요…': 'v{v} descargada ({n} archivos cambiados). Aplicando ahora…',
    '새 앱 버전 v{v}이 있어요. 이번엔 설치 파일이 필요해요.': 'Está disponible la app v{v}. Hace falta un nuevo archivo de instalación.',
    '앱은 최신 버전이에요.': 'La app está al día.',
    'v{v} 설치 파일 받기': 'Descargar el archivo de instalación v{v}',
    '받은 파일을 열어 설치하면 끝이에요. 지금 앱은 지우지 마세요. 그래야 학습 기록이 그대로 남아요.': 'Abre el archivo descargado para instalarlo. No desinstales la app actual y tu progreso se conservará.',
    '새 앱 버전은 확인하지 못했어요. 잠시 뒤 다시 눌러 주세요.': 'No se pudo comprobar la versión de la app. Inténtalo de nuevo en un momento.',
    '확인하지 못했어요. 인터넷 연결을 확인해 주세요.': 'Error al comprobar. Revisa tu conexión a internet.',
    '정말 모든 학습 기록을 지울까요? 되돌릴 수 없어요.': '¿Seguro que quieres borrar todo tu progreso? No se puede deshacer.',
    '가져왔어요!': '¡Importado!',
    '백업 파일을 읽지 못했어요.': 'No se pudo leer el archivo de copia de seguridad.',
    '언어 목록을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 열어 주세요.': 'No se pudo cargar la lista de idiomas. Comprueba tu conexión a internet y vuelve a abrir la app.',
    // 0.14.0 실력 테스트
    '실력 테스트로 건너뛰기': 'Saltar con una prueba',
    '이미 아는 부분은 테스트를 보고 건너뛸 수 있어요. 어디서부터 시작할까요?': 'Puedes saltarte lo que ya sabes haciendo una prueba. ¿Por dónde quieres empezar?',
    '다음 단원부터': 'Desde la siguiente lección',
    '{level}부터': 'Desde {level}',
    '단원 목록에서 원하는 단원의 ⏩ 버튼을 눌러도 돼요.': 'También puedes tocar ⏩ en cualquier lección del camino.',
    '여기까지 건너뛰기': 'Saltar hasta aquí',
    '단원 {a}~{b}의 단어 {w}개 중에서 {q}문제를 내요.': '{q} preguntas sacadas de las {w} palabras de las lecciones {a}–{b}.',
    '{n}개까지 틀려도 통과예요(❤️). 통과하면 앞 단원을 끝낸 것으로 치고 이 단원부터 시작해요. 시험에 안 나온 단어는 나중에 단어 카드부터 배워요.': 'Puedes fallar hasta {n} y aun así aprobar (❤️). Si apruebas, las lecciones anteriores cuentan como hechas y empiezas aquí. Las palabras que no salgan empezarán más adelante con una tarjeta.',
    '테스트 시작': 'Empezar la prueba',
    '테스트를 보고 이 단원으로 건너뛰기': 'Haz una prueba para saltar a esta lección',
    '건너뛰기': 'Saltar',
    '소리 문제 모두 건너뛰기': 'Saltar todas las preguntas de audio',
    '테스트로 건너뜀': 'Saltada con una prueba',
    '이미 아는 부분은 실력 테스트로 건너뛰기': '¿Ya sabes algo? Salta con una prueba',
    '남은 기회': 'Fallos restantes',
    '실력 테스트': 'Prueba de nivel',
    '테스트 통과!': '¡Prueba superada!',
    '이번엔 아쉬워요': 'Esta vez no',
    '단원 {n}개를 건너뛰었어요. 이제 단원 {u}부터 시작해요.': 'Te has saltado {n} lecciones. Empiezas desde la lección {u}.',
    '{a}문제 중 {b}개를 틀려서 테스트가 끝났어요. 차례로 배우거나 다시 도전해 보세요.': 'La prueba terminó tras {b} fallos en {a} preguntas. Sigue aprendiendo en orden o vuelve a intentarlo.',
    '맞힌 문제': 'Aciertos',
    '다시 도전': 'Intentar de nuevo',
    // v0.15.0 알림·실력 분석
    '취약한 단어와 문장': 'Palabras y frases difíciles',
    '문제를 풀 때마다 단어별·문장별로 틀린 기록을 모아요. 최근에, 자주 틀릴수록 위에 와요.': 'Cada respuesta se registra por palabra y por frase. Cuanto más reciente y frecuente el error, más arriba aparece.',
    '자주 틀린 문제': 'Fallas frecuentes',
    '{x}/{n}번 틀림': '{x}/{n} fallos',
    '취약한 단어 집중 연습': 'Practicar palabras difíciles',
    '자주 틀린 문장': 'Frases que más fallas',
    '자주 틀린 문장 다시 풀기': 'Repetir frases falladas',
    '자주 틀리는 단어 {n}개: {w}': '{n} palabras que sueles fallar: {w}',
    '공부 알림': 'Avisos de estudio',
    '알림은 화면 위에 배너로 떠요. 배너가 안 보이면 휴대폰 설정 → 알림 → 하루한입 → 공부 알림에서 \'팝업으로 표시\'를 켜 주세요.': 'Los avisos aparecen como banner. Si no los ves, activa la ventana emergente en Ajustes → Notificaciones → 하루한입 → Avisos de estudio.',
    '뜻 이해': 'Comprensión',
    '떠올려 쓰기': 'Recordar y escribir',
    '발음과 읽기': 'Pronunciación y lectura',
    '복습할 단어 {n}개가 기다려요': '{n} palabras esperan repaso',
    '{s} 정답률이 {p}%로 가장 낮아요. 집중 연습해요': '{s} es tu punto débil ({p} % de aciertos). Practícalo',
    '단원 {n} “{t}” 단어를 {p}%만 기억하고 있어요. 다시 볼까요?': 'Solo recuerdas el {p} % de la lección {n} «{t}». ¿Repasarla?',
    '다음 레슨: {t}': 'Siguiente lección: {t}',
    '실력 분석': 'Análisis de habilidades',
    '{n}문제 더 풀면 분석해요': '{n} preguntas más para analizar',
    '잘하는 부분': 'Puntos fuertes',
    '더 연습할 부분': 'Para practicar',
    '오래전에 외운 단어도 최대 {n}일에 한 번은 다시 나와요. 틀리면 곧 다시 물어봐요.': 'Incluso las palabras aprendidas hace tiempo vuelven al menos cada {n} días. Si fallas, vuelven pronto.',
    '오늘이 얼마 안 남았어요. 자기 전에 한입만 해요 🌙': 'El día casi termina. Un bocado antes de dormir 🌙',
    '🔥 {n}일 연속 기록이 오늘 끊겨요! 레슨 하나면 이어져요': '🔥 ¡Tu racha de {n} días termina hoy! Una lección la mantiene',
    '{n}일째 쉬고 있어요. 오늘 한입으로 다시 시작해요': '{n} días de descanso. Vuelve hoy con un bocado',
    '오늘 아직 한입도 안 했어요. 1분이면 충분해요 ✨': 'Hoy aún no has dado un bocado. Basta un minuto ✨',
    '아직 오늘 공부 전이에요. 지금 레슨 하나 어때요?': 'Aún no has estudiado hoy. ¿Una lección ahora?',
    '약한 부분: {s}. 눌러서 5분만 집중 연습해요': 'Punto débil: {s}. Toca para 5 minutos de práctica',
    '오늘의 예문': 'Frase del día',
    '복습 문제': 'Pregunta de repaso',
    '{w} — 무슨 뜻일까요? 눌러서 풀어 봐요': '{w} — ¿qué significa? Toca para responder',
    '미리 보는 새 단어': 'Avance de palabra nueva',
    '{h}시': '{h}:00',
    '알림': 'Notificaciones',
    '알림은 안드로이드 앱에서 받을 수 있어요.': 'Las notificaciones están disponibles en la app de Android.',
    '알림을 받으려면 새 설치 파일(APK)을 한 번 설치해 주세요.': 'Para recibir notificaciones, instala una vez el nuevo APK.',
    '공부 안 한 날 계속 알리기': 'Recordarme los días sin estudiar',
    '첫 알림': 'Primer aviso',
    '그 다음': 'Después',
    '{n}시간마다': 'Cada {n} h',
    '그날 레슨을 하나도 안 하면 밤 10시까지 계속 알려 드려요. 한입이라도 하면 그날 알림은 멈춰요.': 'Si no haces ninguna lección ese día, seguimos avisando hasta las 22:00. Un bocado los detiene ese día.',
    '예문·복습 문제 알림': 'Frases y preguntas de repaso',
    '정한 시각': 'A horas fijas',
    '몇 시간마다': 'Cada pocas horas',
    '잊어 가거나 오래 안 본 단어의 예문과 뜻 문제를 보내 드려요. 누르면 그 단어로 바로 연습해요.': 'Envía frases y preguntas de palabras que estás olvidando o que hace tiempo no ves. Toca para practicarlas.',
    '휴대폰에서 알림이 꺼져 있어요. 설정 → 앱 → 하루한입 → 알림에서 허용해 주세요.': 'Las notificaciones están desactivadas. Actívalas en Ajustes → Aplicaciones → 하루한입 → Notificaciones.',
    '알림 미리 보기': 'Ver un aviso de prueba',
    '5초 뒤에 알림이 와요.': 'Llegará un aviso en 5 segundos.',
    // v0.16.0 클라우드 동기화
    '클라우드 동기화': 'Sincronización en la nube',
    '학습 기록을 내 구글 드라이브나 OneDrive의 이 앱 전용 폴더에 저장하고, 다른 기기의 기록과 자동으로 합쳐요. 다른 파일은 보지 않아요.': 'Guarda tu progreso en una carpeta que solo usa esta app en tu Google Drive o OneDrive y lo combina automáticamente con tus otros dispositivos. Nunca mira tus otros archivos.',
    '공부를 마치거나 앱을 닫을 때, 다시 열 때 자동으로 동기화해요.': 'Se sincroniza solo al terminar de estudiar, al cerrar la app y al volver a abrirla.',
    '구글 드라이브': 'Google Drive',
    '구글 드라이브 연결': 'Conectar Google Drive',
    'OneDrive 연결': 'Conectar OneDrive',
    '{P}에 연결돼 있어요.': 'Conectado a {P}.',
    '지금 동기화': 'Sincronizar ahora',
    '연결 끊기': 'Desconectar',
    '마지막 동기화: {t}': 'Última sincronización: {t}',
    '아직 동기화하지 않았어요.': 'Aún no se ha sincronizado.',
    '동기화하는 중…': 'Sincronizando…',
    '동기화하지 못했어요: {e}': 'No se pudo sincronizar: {e}',
    '{P} 연결이 풀렸어요. 다시 연결해 주세요.': '{P} se desconectó. Vuelve a conectarlo.',
    '클라우드 동기화를 쓰려면 새 설치 파일(v{v} 이상)을 한 번 설치해 주세요.': 'Para usar la sincronización en la nube, instala una vez el nuevo archivo de la app (v{v} o posterior).',
    '설치 파일 받기': 'Descargar el archivo de instalación',
    '클라우드 동기화는 안드로이드 앱에서 쓸 수 있어요. 웹에서는 아래 내보내기·가져오기를 써 주세요.': 'La sincronización en la nube funciona en la app de Android. En la web, usa Exportar e Importar abajo.',
    '연결을 끊을까요? 클라우드에 저장된 기록은 지우지 않아요.': '¿Desconectar? Tu progreso guardado en la nube no se borra.',
    '학습 기록은 {P}와 동기화돼요. 파일로도 따로 보관할 수 있어요.': 'Tu progreso se sincroniza con {P}. También puedes guardar una copia como archivo.',
    '브라우저에서 마이크로소프트 계정으로 로그인해 주세요…': 'Inicia sesión con tu cuenta de Microsoft en el navegador…',
    'OneDrive 연결은 준비 중이에요(앱 등록이 필요해요).': 'OneDrive llegará pronto (falta registrar la app).',
  },
  zh: {
    '단원 시험': '单元考试',
    '단원 단어를 모두 맞혀야 다음 단원이 열려요': '答对本单元的所有单词，才能打开下一个单元',
    '단어마다 두 번씩 물어요. 틀린 단어만 배우고 다시 시험 보면 돼요. 앞 단원에서 틀렸던 단어도 몇 개 같이 나와요.': '每个单词问两遍。答错的单词重新学习后再考就行。以前单元里答错的几个单词也会一起出现。',
    '시험 통과 단어 {a}/{b}': '已通过单词 {a}/{b}',
    '모르는 단어 {n}개 배우기': '学习还不会的 {n} 个单词',
    '시험 보기': '开始考试',
    '단원 시험 통과!': '单元考试通过！',
    '이 단원의 단어를 모두 맞혔어요.': '你答对了本单元的所有单词。',
    '아직 통과하지 못했어요': '还没有通过',
    '틀린 단어만 다시 배우고 시험 보면 돼요. 이 단원에서 맞힌 단어는 통과한 것으로 남아요.': '只要重新学习答错的单词再考就行。本单元答对的单词会保持通过。',
    '안 배운 단어': '未学单词',
    '틀린 단어는 배운 뒤에 시험에 다시 나와요.': '答错的单词重新学习后会再次出现在考试中。',
    '시험': '考试',
    '시험 문제를 아직 받지 못했어요. 인터넷에 연결하고 앱을 다시 열어 주세요.': '考试题还没有下载。请连接网络后重新打开应用。',
    '어휘·문법': '词汇·语法',
    '읽기': '阅读',
    '쓰기': '写作',
    '푼 문제': '已做题目',
    '틀린 문제': '错题',
    '모의고사 ({n}문제, {m}분)': '模拟考试（{n}题，{m}分钟）',
    '틀린 문제 다시 풀기 ({n}개)': '重做错题（{n}题）',
    '이해 못한 문장 복습 ({n}개)': '复习没看懂的句子（{n}句）',
    '실제 시험 유형을 따라 새로 만든 연습 문제예요. 시험 기관의 기출문제가 아니고, 보기 수는 5개로 맞췄어요.': '这些是仿照真实考试题型新编的练习题，不是官方真题，选项统一为5个。',
    '순서에 맞게 놓으세요': '请按正确顺序排列',
    '괄호에 들어갈 한자를 쓰세요': '请写出括号里的汉字',
    '듣고 질문에 맞는 답을 고르세요': '听录音，选择正确答案',
    '듣고 알맞은 대답을 고르세요': '听录音，选择合适的回答',
    '밑줄 친 말에 맞는 것을 고르세요': '选择与画线部分相符的一项',
    '빈칸에 알맞은 것을 고르세요': '选择适合填空的一项',
    '알맞은 답을 고르세요': '选择合适的答案',
    '지금 그만두면 이번 문제 묶음이 끝나요. 그만할까요?': '现在退出会结束这组题。要退出吗？',
    '내가 고른 답': '你的答案',
    '모의고사 결과': '模拟考试结果',
    '문제별 풀이': '逐题讲解',
    '눌러서 풀이를 보고, 이해 못한 문장을 고르세요.': '点开查看讲解，并选出没看懂的句子。',
    '이해 못한 문장': '没看懂的句子',
    '이해 못한 문장이 있어요': '有没看懂的句子',
    '모르는 단어를 누르면 뜻이 보이고, 복습에 더 자주 나와요.': '点不认识的单词可以看意思，它会更常出现在复习里。',
    '복습에 더 자주 나와요': '会更常出现在复习里',
    '되돌리기': '撤销',
    '되돌렸어요': '已撤销',
    '이 단어는 아직 사전에 없어요.': '词典里还没有这个词。',
    '문장 뜻': '句子意思',
    '이해 못했어요': '没看懂',
    '이해하지 못한 문장을 모두 고르세요. 뜻을 보여 주고, 복습에 자주 다시 내요.': '选出所有没看懂的句子。它们会经常出现在复习里。',
    '경성': '轻声',
    '병음': '拼音',
    '한자': '汉字',
    '히라가나': '平假名',
    '단어': '单词',
    '발음기호': '音标',
    '로마자': '罗马字',
    '한글로 직접 쓰고(로마자로 쳐도 돼요) 소리 내어 말하는 연습': '用韩文输入（也可以打罗马字）并开口说的练习',
    '한글로 써도, 로마자로 써도 정답이에요. 띄어쓰기는 상관없어요.': '用韩文或罗马字写都算对。不用在意空格。',
    '예: 학교 또는 hakgyo': '例：학교 或 hakgyo',
    '새 단어 1': '新单词 1',
    '새 단어를 보고 바로 떠올려 보는 연습': '看新单词，马上回想的练习',
    '새 단어 2': '新单词 2',
    '소리와 성조': '发音和声调',
    '여러 목소리로 듣고 성조와 발음을 구별하는 연습': '听不同的声音，分辨声调和发音的练习',
    '쓰고 말하기': '写与说',
    '한자를 직접 쓰고, 병음을 입력하고, 소리 내어 말하는 연습': '写汉字、输入拼音、开口说的练习',
    '문장 만들기': '造句',
    '배운 단어로 문장을 직접 조립하는 연습': '用学过的单词组成句子的练习',
    '듣기': '听力',
    '여러 목소리로 듣고 발음을 구별하는 연습': '听不同的声音，分辨发音的练习',
    '히라가나로 직접 입력하고(로마자로 쳐도 돼요) 소리 내어 말하는 연습': '用平假名输入（也可以打罗马字）并开口说的练习',
    '철자를 직접 쓰고 소리 내어 말하는 연습': '自己拼写并开口说的练习',
    '철자는 맞아요! 성조까지 쓰면 더 좋아요.': '拼写对了！加上声调就更好了。',
    '철자는 맞아요! 악센트까지: {w}': '拼写对了！带重音符号：{w}',
    '관사까지 같이 외우면 좋아요: {w}': '连冠词一起记更好：{w}',
    '한국어': '中文',
    '문장': '句子',
    '성조': '声调',
    '성조 듣기': '听声调',
    '문장 속 단어 뜻': '句中词义',
    '빈칸 채우기': '填空',
    '문장 듣기': '听句子',
    '{L} 문장': '{L}句子',
    '{R} 쓰기': '写{R}',
    '받아쓰기': '听写',
    '듣고 문장 만들기': '听后造句',
    '말하기': '口语',
    '따라 말하기': '跟读',
    '한자 쓰기': '写汉字',
    '짝 맞추기': '配对',
    '새 단어': '新单词',
    '1성 ¯': '第一声 ¯',
    '2성 ˊ': '第二声 ˊ',
    '3성 ˇ': '第三声 ˇ',
    '4성 ˋ': '第四声 ˋ',
    '맞아요': '对',
    '아니에요': '不对',
    '새 버전 받는 중': '正在下载新版本',
    '바꾸는 중…': '正在更新…',
    '앱을 다시 켜 주세요': '请重新打开应用',
    '학습': '学习',
    '단어장': '单词本',
    '기록': '记录',
    '설정': '设置',
    '배울 언어 바꾸기': '更换课程',
    '연속 학습': '连续学习',
    '오늘 목표': '今日目标',
    '단원 {n}': '第 {n} 单元',
    '잊어 가는 단어 복습': '复习快忘记的单词',
    '시작!': '开始！',
    '모든 레슨 완료!': '所有课程都完成了！',
    '복습과 자유 연습으로 실력을 유지하세요.': '用复习和自由练习保持水平吧。',
    '지난 단원 보기': '查看之前的单元',
    '다음 단원 미리 보기 ({n}개 더)': '预览后面的单元（还有 {n} 个）',
    'v{v} 적용': '应用 v{v}',
    '새 버전': '新版本',
    '복습': '复习',
    '60초': '60秒',
    '최고 {n}': '最高 {n}',
    '다시 하기 (+5 XP)': '再做一次 (+5 XP)',
    '시작하기 (+10 XP)': '开始 (+10 XP)',
    '단어 {n}개': '{n} 个单词',
    '배우는 중': '学习中',
    '배우기': '学习',
    '받기': '下载',
    '배운 단어 {n}개': '学过 {n} 个单词',
    '다시 받으면 이어서 해요': '重新下载后可以继续学习',
    '지우기': '删除',
    '받는 중…': '下载中…',
    '다시 시도': '重试',
    '내려받지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.': '下载失败。请检查网络连接后再试一次。',
    '{L} 언어팩을 지울까요? ({size})\n학습 기록은 남아 있어서 다시 받으면 이어서 할 수 있어요.': '要删除{L}课程吗？（{size}）\n学习记录会保留，重新下载后可以继续学习。',
    '무엇을 배울까요?': '想学什么语言？',
    '배우고 싶은 언어만 내려받아요. 나중에 설정에서 더 받거나 지울 수 있어요.': '只下载想学的语言。以后可以在设置里添加或删除。',
    '{L}로 배우는 과정': '用{L}学习的课程',
    '쓰는 언어 바꾸기': '更换我的语言',
    '{L} 계속 배우기': '继续学{L}',
    '다른 언어 받기': '下载其他语言',
    '{L} 언어팩 받는 중…': '正在下载{L}…',
    '처음 한 번만 받아요 ({size})': '只需下载一次（{size}）',
    '그만하기': '退出',
    '앞에서 본 단어 다시 보기': '回看前面的单词',
    '앞에서 본 단어': '前面的单词',
    '눌러서 발음을 들어 보세요. 지금 문제의 단어는 빠져 있어요.': '点一下听发音。当前题目的单词不会显示。',
    '문제로 돌아가기': '回到题目',
    '이어서 하기 ({i}/{n})': '从上次的地方继续（{i}/{n}）',
    '단어나 뜻으로 찾기': '搜索单词或意思',
    '찾는 단어가 없어요.': '没有找到单词。',
    '{n}개 가운데 {m}개만 보여요. 더 길게 써 보세요.': '共{n}个，只显示{m}个。请输入更多文字。',
    '지금 그만두면 이번 레슨 진행이 사라져요. 그만할까요?': '现在退出，本课的进度会丢失。要退出吗？',
    '예문': '例句',
    '단어를 누르면 뜻이 보여요': '点单词可以看意思',
    '이전 예문': '上一个例句',
    '다음 예문': '下一个例句',
    '이전 단어': '上一个单词',
    '다음 단어': '下一个单词',
    '지금 단어로 돌아가기': '回到当前单词',
    '알겠어요': '知道了',
    '천천히': '慢速',
    '무슨 뜻일까요?': '是什么意思？',
    '{L}로 뭘까요?': '用{L}怎么说？',
    '듣고 맞는 단어를 고르세요': '听一听，选出正确的单词',
    '듣고 뜻을 고르세요': '听一听，选出意思',
    '성조가 맞는 발음을 고르세요': '选出声调正确的发音',
    '몇 성일까요? 잘 듣고 고르세요': '是第几声？仔细听后选择',
    '이 발음의 한자는?': '这个发音是哪个汉字？',
    '이렇게 읽는 단어는?': '这样读的是哪个单词？',
    '어떻게 읽을까요?': '怎么读？',
    '뜻이 맞을까요?': '意思对吗？',
    '표시한 단어는 무슨 뜻일까요?': '标出的单词是什么意思？',
    '빈칸에 들어갈 단어는?': '空格里应填哪个单词？',
    '이 문장은 무슨 뜻일까요?': '这句话是什么意思？',
    '문장을 듣고 뜻을 고르세요': '听句子，选出意思',
    '{L}로 맞게 옮긴 문장은?': '哪一句是正确的{L}翻译？',
    '짝을 맞춰 보세요': '请配对',
    '듣고 문장을 만들어 보세요': '听一听，组成句子',
    '{L}로 옮겨 보세요': '翻译成{L}',
    '확인': '检查',
    '{n}글자': '{n} 个字',
    '병음을 입력해 보세요': '请输入拼音',
    '어떻게 읽는지 히라가나로 써 보세요': '请用平假名写出读音',
    '듣고 받아쓰세요': '听一听，写下来',
    '듣고 {R}로 받아쓰세요': '听一听，用{R}写下来',
    '{L}로 써 보세요': '用{L}写出来',
    '{L}로 어떻게 말할까요? {R}로 써 보세요': '用{L}怎么说？用{R}写出来',
    '예: ni3 hao3 → nǐ hǎo, 또는 nihao': '例：ni3 hao3 → nǐ hǎo，或 nihao',
    '예: taberu → たべる': '例：taberu → たべる',
    '철자를 입력하세요': '请输入拼写',
    '성조는 숫자(1~4)로 써요. 성조 없이 써도 철자가 맞으면 정답이에요.': '声调用数字（1~4）输入。不写声调，只要拼写正确也算对。',
    '로마자로 치면 히라가나로 바뀌어요. ん은 nn, 작은 っ는 자음 두 번(kitte), 장음 ー는 -': '输入罗马字会变成平假名。ん 打 nn，小 っ 打双辅音（kitte），长音 ー 打 -',
    'ä·ö·ü·ß 대신 ae·oe·ue·ss로 써도 돼요. 대소문자는 상관없어요.': '可以用 ae·oe·ue·ss 代替 ä·ö·ü·ß。不区分大小写。',
    '대소문자는 상관없어요.': '不区分大小写。',
    '악센트(é, ñ 등)를 빼고 써도 철자가 맞으면 정답이에요.': '不写重音符号（é、ñ 等），只要拼写正确也算对。',
    '모르겠어요': '不知道',
    '문장을 듣고 따라 말해 보세요': '听句子并跟读',
    '소리 내어 말해 보세요': '大声说出来',
    '먼저 듣기': '先听一听',
    '버튼을 누르고 말하세요': '按下按钮后说话',
    '괜찮아요. 발음을 듣고 한 번 더 따라 해 보세요.': '没关系。听听发音，再跟读一次吧。',
    '듣고 있어요…': '正在听…',
    '들린 말': '听到的是',
    '(없음)': '（无）',
    '한 번 더 해 볼까요?': '再试一次好吗？',
    '마이크 권한이 필요해요. 아래 버튼으로 넘어갈 수 있어요.': '需要麦克风权限。可以用下面的按钮跳过。',
    '음성 인식을 쓸 수 없어요. 아래 버튼으로 넘어가세요.': '无法使用语音识别。请用下面的按钮跳过。',
    '획순대로 써 보세요': '按笔顺写一写',
    '한자 쓰기 연습 (선택)': '写汉字练习（可选）',
    '획순 데이터를 받으면 손으로 한자를 쓰는 문제가 나와요. 없어도 다른 문제로 다 배울 수 있어요.': '下载笔顺数据后，会出现手写汉字的题目。不下载也可以通过其他题目学完全部内容。',
    '획순 데이터 {size} 받음': '已下载笔顺数据（{size}）',
    '획순 받기 ({size})': '下载笔顺（{size}）',
    '획순 지우기': '删除笔顺',
    '획순 데이터를 지울까요? ({size})\n한자 쓰기 문제 대신 다른 문제가 나와요. 언제든 다시 받을 수 있어요.': '要删除笔顺数据吗？（{size}）\n写汉字的题目会换成其他题目。随时可以重新下载。',
    '병음을 입력하고 소리 내어 말하는 연습': '输入拼音并开口说的练习',
    '획순 보기': '查看笔顺',
    '작게': '缩小',
    '크게': '放大',
    '칸 안에 손가락으로 한 획씩 그어 보세요': '用手指在格子里一笔一笔地写',
    '획순을 한 번 더 보고 다시 써 보세요.': '再看一遍笔顺，然后重新写一次。',
    '좋아요!': '很好！',
    '정확해요!': '正确！',
    '완벽해요!': '完美！',
    '잘했어요!': '做得好！',
    '훌륭해요!': '太棒了！',
    '{n}연속!': '连对 {n} 题！',
    '정답은': '正确答案是',
    '이 단어는 조금 뒤에 한 번 더 나와요.': '这个单词稍后会再出现一次。',
    '이 문장은 맞힐 때까지 다시 나와요.': '这个句子会反复出现，直到答对为止。',
    '계속': '继续',
    '레슨 완료!': '课程完成！',
    '복습 먼저 하기': '先复习',
    '새 버전이 나왔어요': '有新版本了',
    '벌써 받아 뒀어요. 누르면 바로 바뀌고 학습 기록은 그대로 남아요.': '已经下载好了，点一下马上更新，学习记录会保留。',
    '지금 업데이트': '立即更新',
    '복습부터 하고 시작해요': '先复习再开始',
    '복습할 것이 {n}개 있어요. 한 번(최대 20단어)만 끝내면 다른 학습도 열려요.': '有 {n} 项等着复习。完成一次复习（最多20个单词）后，就能进行其他学习。',
    '오늘 복습은 한 번 했어요. 아직 {n}개가 남아 있어요.': '今天已经复习过一次了，还有 {n} 项。',
    '복습 시작': '开始复习',
    '나중에': '以后再说',
    '복습 완료!': '复习完成！',
    '연습 완료!': '练习完成！',
    '정답률': '正确率',
    '걸린 시간': '用时',
    '{n}일 연속 학습!': '连续学习 {n} 天！',
    '내일도 한입만 하면 이어져요': '明天也来一口，就能继续保持',
    '오늘 목표 달성!': '今日目标达成！',
    '헷갈린 단어': '容易混淆的单词',
    '이 단어들은 내일 복습에 나와요.': '这些单词会在明天的复习中出现。',
    '계속하기': '继续',
    '점': '分',
    '최고 기록!': '新纪录！',
    '시간 끝!': '时间到！',
    '맞힌 수': '答对',
    '최고 기록': '最高纪录',
    '틀린 단어': '答错的单词',
    '한 판 더': '再来一局',
    '아직': '未学',
    '외움': '已掌握',
    '기억': '记忆',
    '전체': '全部',
    '기억 %는 지금 이 단어를 떠올릴 수 있을 확률을 추정한 값이에요.': '记忆 % 是估算的现在能想起这个单词的概率。',
    '업데이트 완료!': '更新完成！',
    '닫기': '关闭',
    '일': '日',
    '월': '一',
    '화': '二',
    '수': '三',
    '목': '四',
    '금': '五',
    '토': '六',
    '레벨 {n}': '等级 {n}',
    '연속 (최고 {n})': '连续（最高 {n}）',
    '배운 단어': '学过的单词',
    '외운 단어': '掌握的单词',
    '지금 기억하고 있을 확률': '现在还记得的概率',
    '배운 단어 전체의 평균이에요. 복습할수록 오르고, 오래 안 보면 떨어져요.': '这是所有学过单词的平均值。复习会上升，久不看会下降。',
    '이번 주 XP': '本周 XP',
    '배운 단어로 자유 연습 (+5 XP)': '用学过的单词自由练习 (+5 XP)',
    '60초 스피드 퀴즈': '60秒快速问答',
    '최고 {n}점': '最高 {n} 分',
    '단어 {n}개부터': '需要 {n} 个单词',
    '내가 쓰는 언어': '我的语言',
    '바꾸기': '更换',
    '배울 언어': '学习的语言',
    '{L}로 배우는 과정이에요. 필요한 언어만 받아 두면 앱 용량이 작게 유지돼요. 지워도 학습 기록은 남아요.': '这是用{L}学习的课程。只下载需要的语言，应用就不会占太多空间。删除后学习记录仍会保留。',
    '이 언어로 배우는 과정은 아직 준비 중이에요.': '用这种语言学习的课程还在准备中。',
    '하루 목표': '每日目标',
    '가볍게 10': '轻松 10',
    '보통 20': '普通 20',
    '열심히 30': '认真 30',
    '집중 50': '专注 50',
    '레슨 하나에 10~15 XP예요.': '一课可得 10~15 XP。',
    '소리': '声音',
    '효과음': '音效',
    '켜기': '开',
    '끄기': '关',
    '자동 발음': '自动发音',
    '말하기 문제': '口语题',
    '이 브라우저는 음성 인식을 지원하지 않아 말하기 문제 대신 다른 문제가 나와요.': '此浏览器不支持语音识别，会用其他题目代替口语题。',
    '발음 테스트': '测试发音',
    '목소리 {n}개': '{n} 个声音',
    '이 브라우저는 음성 읽기를 지원하지 않아요.': '此浏览器不支持语音朗读。',
    '{L} 음성이 기기에 없을 수 있어요. 휴대폰 설정 → 텍스트 음성 변환에서 {L} 음성을 받아 주세요.': '设备上可能没有{L}语音。请在手机设置 → 文字转语音中下载{L}语音。',
    '콘텐츠와 업데이트': '内容与更新',
    '단어와 언어는 오픈소스 저장소 {link}에서 받아 와요. 누군가 저장소에 단어나 언어를 추가하면 앱을 다시 설치하지 않아도 반영돼요.': '单词和语言来自开源仓库 {link}。有人在仓库里添加单词或语言后，不用重新安装应用也会更新。',
    '지금 쓰는 데이터': '正在使用的数据',
    'GitHub 최신': 'GitHub 最新',
    '마지막으로 받은 GitHub 데이터': '上次从 GitHub 下载的数据',
    '앱에 들어 있는 데이터': '应用内置数据',
    '웹 버전은 항상 GitHub Pages의 최신 내용이에요.': '网页版始终使用 GitHub Pages 上的最新内容。',
    '앱 버전': '应用版本',
    '최신': '最新',
    '앱 안에서 바로 업데이트됐어요 (처음 설치한 파일은 v{v}, 다시 설치할 필요 없어요)': '已在应用内直接更新（最初安装的文件是 v{v}，无需重新安装）',
    '새 버전은 바뀐 파일만 받아서 앱 안에서 바로 적용돼요. 새 기기 기능이 들어갈 때만 설치 파일을 다시 받아요.': '新版本只下载有变化的文件，并直接在应用内生效。只有加入新的设备功能时才需要重新下载安装文件。',
    '지금 업데이트 확인': '检查更新',
    '기록 백업': '记录备份',
    '학습 기록은 이 기기에만 저장돼요. 기기를 바꾸기 전에 내보내 두세요.': '学习记录只保存在这台设备上。更换设备前请先导出。',
    '내보내기': '导出',
    '가져오기': '导入',
    '학습 기록 초기화': '重置学习记录',
    '하루한입': '每日一口',
    '확인하는 중…': '正在检查…',
    '단어 {n}개를 최신으로 받았어요.': '已下载最新的 {n} 个单词。',
    '단어 {n}개를 불러왔어요(GitHub에 연결하지 못함).': '已加载 {n} 个单词（无法连接 GitHub）。',
    '새 버전 v{v}을 받았어요(바뀐 파일 {n}개). 바로 적용할게요…': '已下载新版本 v{v}（{n} 个文件有变化）。马上应用…',
    '새 앱 버전 v{v}이 있어요. 이번엔 설치 파일이 필요해요.': '有新的应用版本 v{v}。这次需要安装文件。',
    '앱은 최신 버전이에요.': '应用已是最新版本。',
    'v{v} 설치 파일 받기': '下载 v{v} 安装文件',
    '받은 파일을 열어 설치하면 끝이에요. 지금 앱은 지우지 마세요. 그래야 학습 기록이 그대로 남아요.': '打开下载的文件安装即可。请不要卸载现在的应用，这样学习记录才会保留。',
    '새 앱 버전은 확인하지 못했어요. 잠시 뒤 다시 눌러 주세요.': '无法检查新的应用版本。请稍后再试。',
    '확인하지 못했어요. 인터넷 연결을 확인해 주세요.': '检查失败。请检查网络连接。',
    '정말 모든 학습 기록을 지울까요? 되돌릴 수 없어요.': '真的要删除所有学习记录吗？此操作无法撤销。',
    '가져왔어요!': '导入成功！',
    '백업 파일을 읽지 못했어요.': '无法读取备份文件。',
    '언어 목록을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 열어 주세요.': '无法加载语言列表。请检查网络连接后重新打开。',
    '실력 테스트로 건너뛰기': '通过测试跳级',
    '이미 아는 부분은 테스트를 보고 건너뛸 수 있어요. 어디서부터 시작할까요?': '已经会的部分可以通过测试跳过。想从哪里开始？',
    '다음 단원부터': '从下一单元开始',
    '{level}부터': '从 {level} 开始',
    '단원 목록에서 원하는 단원의 ⏩ 버튼을 눌러도 돼요.': '也可以点单元列表中任意单元的 ⏩ 按钮。',
    '여기까지 건너뛰기': '跳到这里',
    '단원 {a}~{b}의 단어 {w}개 중에서 {q}문제를 내요.': '从第 {a}~{b} 单元的 {w} 个单词中出 {q} 道题。',
    '{n}개까지 틀려도 통과예요(❤️). 통과하면 앞 단원을 끝낸 것으로 치고 이 단원부터 시작해요. 시험에 안 나온 단어는 나중에 단어 카드부터 배워요.': '最多答错 {n} 题也能通过（❤️）。通过后，前面的单元算作完成，从这个单元开始。考试没问到的单词以后会先从单词卡片学起。',
    '테스트 시작': '开始测试',
    '테스트를 보고 이 단원으로 건너뛰기': '通过测试跳到这个单元',
    '건너뛰기': '跳过',
    '소리 문제 모두 건너뛰기': '跳过所有声音题',
    '테스트로 건너뜀': '已通过测试跳过',
    '이미 아는 부분은 실력 테스트로 건너뛰기': '已经会一些了？通过测试跳级',
    '남은 기회': '剩余机会',
    '실력 테스트': '水平测试',
    '테스트 통과!': '测试通过！',
    '이번엔 아쉬워요': '这次有点可惜',
    '단원 {n}개를 건너뛰었어요. 이제 단원 {u}부터 시작해요.': '跳过了 {n} 个单元。现在从第 {u} 单元开始。',
    '{a}문제 중 {b}개를 틀려서 테스트가 끝났어요. 차례로 배우거나 다시 도전해 보세요.': '{a} 题中答错了 {b} 题，测试结束。可以按顺序学习，或再挑战一次。',
    '맞힌 문제': '答对的题',
    '다시 도전': '再次挑战',
    '취약한 단어와 문장': '薄弱的单词和句子',
    '문제를 풀 때마다 단어별·문장별로 틀린 기록을 모아요. 최근에, 자주 틀릴수록 위에 와요.': '每次答题都会按单词和句子记录错误。最近错得越多，排得越靠前。',
    '자주 틀린 문제': '常错的题',
    '{x}/{n}번 틀림': '错 {x}/{n} 次',
    '취약한 단어 집중 연습': '集中练习薄弱单词',
    '자주 틀린 문장': '常错的句子',
    '자주 틀린 문장 다시 풀기': '重做常错的句子',
    '자주 틀리는 단어 {n}개: {w}': '常错的单词 {n} 个：{w}',
    '공부 알림': '学习提醒',
    '알림은 화면 위에 배너로 떠요. 배너가 안 보이면 휴대폰 설정 → 알림 → 하루한입 → 공부 알림에서 \'팝업으로 표시\'를 켜 주세요.': '通知会以横幅显示在屏幕上方。如果看不到横幅，请在手机设置 → 通知 → 하루한입 → 学习提醒中打开“弹出显示”。',
    '뜻 이해': '理解词义',
    '떠올려 쓰기': '回想书写',
    '발음과 읽기': '发音和读法',
    '복습할 단어 {n}개가 기다려요': '有 {n} 个单词等着复习',
    '{s} 정답률이 {p}%로 가장 낮아요. 집중 연습해요': '{s}的正确率最低，只有 {p}%。集中练习吧',
    '단원 {n} “{t}” 단어를 {p}%만 기억하고 있어요. 다시 볼까요?': '第 {n} 单元“{t}”的单词只记得 {p}%。要再看看吗？',
    '다음 레슨: {t}': '下一课：{t}',
    '실력 분석': '能力分析',
    '{n}문제 더 풀면 분석해요': '再做 {n} 题就能分析',
    '잘하는 부분': '擅长的部分',
    '더 연습할 부분': '需要多练的部分',
    '오래전에 외운 단어도 최대 {n}일에 한 번은 다시 나와요. 틀리면 곧 다시 물어봐요.': '很久以前掌握的单词，最多 {n} 天也会再出现一次。答错了很快会再问。',
    '오늘이 얼마 안 남았어요. 자기 전에 한입만 해요 🌙': '今天快结束了。睡前来一口吧 🌙',
    '🔥 {n}일 연속 기록이 오늘 끊겨요! 레슨 하나면 이어져요': '🔥 连续 {n} 天的记录今天就要断了！学一课就能保持',
    '{n}일째 쉬고 있어요. 오늘 한입으로 다시 시작해요': '已经休息 {n} 天了。今天从一口重新开始吧',
    '오늘 아직 한입도 안 했어요. 1분이면 충분해요 ✨': '今天还没来一口呢。一分钟就够了 ✨',
    '아직 오늘 공부 전이에요. 지금 레슨 하나 어때요?': '今天还没学习。现在来一课怎么样？',
    '약한 부분: {s}. 눌러서 5분만 집중 연습해요': '薄弱项：{s}。点一下，集中练习 5 分钟',
    '오늘의 예문': '今日例句',
    '복습 문제': '复习题',
    '{w} — 무슨 뜻일까요? 눌러서 풀어 봐요': '{w} — 是什么意思？点一下来答题',
    '미리 보는 새 단어': '新单词预览',
    '{h}시': '{h}点',
    '알림': '通知',
    '알림은 안드로이드 앱에서 받을 수 있어요.': '通知功能可在安卓应用中使用。',
    '알림을 받으려면 새 설치 파일(APK)을 한 번 설치해 주세요.': '要接收通知，请安装一次新的安装文件（APK）。',
    '공부 안 한 날 계속 알리기': '没学习的日子持续提醒',
    '첫 알림': '第一次提醒',
    '그 다음': '之后',
    '{n}시간마다': '每 {n} 小时',
    '그날 레슨을 하나도 안 하면 밤 10시까지 계속 알려 드려요. 한입이라도 하면 그날 알림은 멈춰요.': '当天一课都没学的话，会一直提醒到晚上 10 点。只要学一口，当天就不再提醒。',
    '예문·복습 문제 알림': '例句和复习题通知',
    '정한 시각': '指定时间',
    '몇 시간마다': '每隔几小时',
    '잊어 가거나 오래 안 본 단어의 예문과 뜻 문제를 보내 드려요. 누르면 그 단어로 바로 연습해요.': '会发送快忘记或很久没看的单词的例句和词义题。点一下就能直接练习那个单词。',
    '휴대폰에서 알림이 꺼져 있어요. 설정 → 앱 → 하루한입 → 알림에서 허용해 주세요.': '手机上的通知已关闭。请在设置 → 应用 → 하루한입 → 通知中允许。',
    '알림 미리 보기': '预览通知',
    '5초 뒤에 알림이 와요.': '5 秒后会收到通知。',
    '클라우드 동기화': '云同步',
    '학습 기록을 내 구글 드라이브나 OneDrive의 이 앱 전용 폴더에 저장하고, 다른 기기의 기록과 자동으로 합쳐요. 다른 파일은 보지 않아요.': '把学习记录保存在你的 Google Drive 或 OneDrive 中本应用专用的文件夹里，并自动与其他设备的记录合并。不会查看其他文件。',
    '공부를 마치거나 앱을 닫을 때, 다시 열 때 자동으로 동기화해요.': '学完、关闭应用或重新打开时会自动同步。',
    '구글 드라이브': 'Google Drive',
    '구글 드라이브 연결': '连接 Google Drive',
    'OneDrive 연결': '连接 OneDrive',
    '{P}에 연결돼 있어요.': '已连接到 {P}。',
    '지금 동기화': '立即同步',
    '연결 끊기': '断开连接',
    '마지막 동기화: {t}': '上次同步：{t}',
    '아직 동기화하지 않았어요.': '还没有同步。',
    '동기화하는 중…': '正在同步…',
    '동기화하지 못했어요: {e}': '同步失败：{e}',
    '{P} 연결이 풀렸어요. 다시 연결해 주세요.': '{P} 的连接已断开。请重新连接。',
    '클라우드 동기화를 쓰려면 새 설치 파일(v{v} 이상)을 한 번 설치해 주세요.': '要使用云同步，请安装一次新的安装文件（v{v} 或更高版本）。',
    '설치 파일 받기': '下载安装文件',
    '클라우드 동기화는 안드로이드 앱에서 쓸 수 있어요. 웹에서는 아래 내보내기·가져오기를 써 주세요.': '云同步可在安卓应用中使用。网页版请使用下面的导出和导入。',
    '연결을 끊을까요? 클라우드에 저장된 기록은 지우지 않아요.': '要断开连接吗？云端保存的记录不会删除。',
    '학습 기록은 {P}와 동기화돼요. 파일로도 따로 보관할 수 있어요.': '学习记录会与 {P} 同步。也可以另存为文件。',
    '브라우저에서 마이크로소프트 계정으로 로그인해 주세요…': '请在浏览器中登录你的微软账号…',
    'OneDrive 연결은 준비 중이에요(앱 등록이 필요해요).': 'OneDrive 连接还在准备中（需要注册应用）。',
  },
};
const UI_LOCALE = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP', fr: 'fr-FR', de: 'de-DE', es: 'es-ES', zh: 'zh-CN' };
let uiLang = 'ko';
function setUiLang(code) {
  if (!code) code = String((navigator.languages && navigator.languages[0]) || navigator.language || 'ko').slice(0, 2);
  uiLang = code === 'ko' ? 'ko' : UI_TEXT[code] ? code : 'en';
  document.documentElement.lang = uiLang;
}
function tr(s, vars) {
  const table = UI_TEXT[uiLang];
  let out = (table && table[s]) || s;
  if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  return out;
}
const uiLocale = () => UI_LOCALE[uiLang] || 'en-US';

/* ================= 저장 ================= */
const defaultState = () => ({
  schema: SCHEMA,
  settings: { native: null, lang: null, dailyGoal: 20, sound: true, autoSpeak: true, speaking: true,
    // 알림(안드로이드 앱): remind = 그날 공부 안 했으면 remindStart시부터 밤 10시까지 remindEvery시간마다 계속
    //                    push = 예문·복습 문제 알림. 'every' 몇 시간마다(9~21시) / 'times' 고른 시각 / 'off'
    remind: true, remindStart: 18, remindEvery: 1, push: 'times', pushEvery: 3, pushHours: [9, 13] },
  langs: {},           // { [언어팩 id, 예: 'ko-zh']: { words: {id: memory}, lessons: {key: {stars, plays}} } }
  streak: { count: 0, last: null, best: 0 },
  xp: { total: 0, days: {} },
});
function load() {
  try { return normalize(JSON.parse(localStorage.getItem(STORE_KEY))); } catch (e) { return defaultState(); }
}
// 저장된 기록(이 기기 것이든 백업·클라우드에서 온 것이든)을 지금 버전 모양으로 맞춥니다
function normalize(s) {
  if (!s) return defaultState();
  const d = defaultState();
  const st = { ...d, ...s, schema: s.schema || 2, settings: { ...d.settings, ...s.settings }, xp: { ...d.xp, ...s.xp }, streak: { ...d.streak, ...s.streak } };
  migrate(st);
  capIntervals(st);
  // v0.8.2: 내가 쓰는 언어(모국어)를 따로 저장합니다. 이미 쓰던 사람은 지금까지처럼 한국어로 둡니다.
  if (!st.settings.native && (st.settings.lang || Object.keys(st.langs || {}).length)) st.settings.native = 'ko';
  return st;
}
// v0.2 (상자 방식, 단원당 레슨 5개) → v0.3 (기억 안정도 방식, 단원당 레슨 6개)
// v0.7 (언어 하나: 'zh') → v0.8 (언어팩 단위: 'ko-zh' = 한국어 화자가 배우는 중국어)
function migrate(st) {
  if ((st.schema || 2) >= SCHEMA) return st;
  if ((st.schema || 2) < 3) migrateBoxes(st);
  // 기록은 언어 코드 대신 언어팩 id로 저장합니다. 단어 id(단어 자체)와 단원 순서는 그대로라 기록이 이어집니다.
  const LEGACY = { zh: 'ko-zh' };
  for (const [old, id] of Object.entries(LEGACY)) {
    if (st.langs && st.langs[old] && !st.langs[id]) { st.langs[id] = st.langs[old]; delete st.langs[old]; }
  }
  if (LEGACY[st.settings.lang]) st.settings.lang = LEGACY[st.settings.lang];
  st.schema = SCHEMA;
  return st;
}
// v0.15.0: 예전엔 다음 복습이 최대 1년 뒤였어요. 이제 최대 MAX_INTERVAL일 뒤로 당깁니다.
function capIntervals(st) {
  for (const l of Object.values(st.langs || {})) {
    for (const c of Object.values(l.words || {})) {
      if (!c || !c.last) continue;
      if (c.s > MAX_INTERVAL) c.s = MAX_INTERVAL;
      const latest = addDays(c.last, MAX_INTERVAL);
      if (!c.due || c.due > latest) c.due = latest;
    }
  }
}
function migrateBoxes(st) {
  const OLD = [0, 1, 2, 4, 8, 16, 32, 60];
  for (const l of Object.values(st.langs || {})) {
    for (const [id, c] of Object.entries(l.words || {})) {
      if (c.s != null) continue;
      const s = Math.max(0.5, OLD[c.box] || 0.5);
      l.words[id] = { s, d: 5, last: addDays(c.due, -Math.max(1, Math.round(s))), due: c.due, reps: (c.right || 0) + (c.wrong || 0), lapses: c.wrong || 0 };
    }
    const lessons = {};
    for (const [k, v] of Object.entries(l.lessons || {})) {
      const [u, i] = k.split('-').map(Number);
      lessons[`${u}-${i >= 3 ? i + 1 : i}`] = v;
    }
    l.lessons = lessons;
  }
}
let state = load();
setUiLang(state.settings.native);
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {} if (typeof syncNotifications === 'function') syncNotifications(); if (typeof cloudLater === 'function') cloudLater(); }
function L() {
  const c = state.settings.lang || '_';
  if (!state.langs[c]) state.langs[c] = { words: {}, lessons: {} };
  return state.langs[c];
}

/* ================= 날짜 ================= */
function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function addDays(key, n) { const [y, m, d] = key.split('-').map(Number); return dayKey(new Date(y, m - 1, d + n)); }
function daysBetween(a, b) { const p = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); }; return Math.round((p(b) - p(a)) / 864e5); }
const todayXp = () => state.xp.days[dayKey()] || 0;
function currentStreak() {
  const t = dayKey();
  return (state.streak.last === t || state.streak.last === addDays(t, -1)) ? state.streak.count : 0;
}

/* ================= 기억 모델 =================
   FSRS(Ye 등, 2022)의 망각 곡선을 단순화했습니다.
   R(t) = (1 + t / (9·S))^-1  → S일이 지나면 기억할 확률이 90%가 됩니다.
   잊기 직전에 맞힐수록(R이 낮을수록) 안정도 S가 크게 늘어납니다(간격 효과). */
function recall(c, today = dayKey()) {
  const t = Math.max(0, daysBetween(c.last, today));
  return Math.pow(1 + t / (9 * c.s), -1);
}
function updateMemory(c, ok, today) {
  if (!c) {
    // 처음 배운 날: 한 번에 맞혔으면 2일, 헷갈렸으면 내일 다시
    c = { s: ok ? 2 : 0.6, d: ok ? 5 : 6.5, last: today, reps: 1, lapses: ok ? 0 : 1 };
    if (!ok) c.miss = today;
  } else {
    const R = recall(c, today);
    if (ok && c.last === today) {
      // 같은 날 또 맞힌 것은 간격을 늘리지 않습니다(복습을 많이 섞어도 다음 복습이 멀리 밀리지 않게)
    } else if (ok) {
      const growth = Math.exp(1.0) * (11 - c.d) * Math.pow(c.s, -0.1) * (Math.exp(1.0 * (1 - R)) - 1);
      c.s = Math.min(MAX_INTERVAL, c.s * (1 + Math.max(0.25, growth)));
      c.d = Math.max(1, c.d - 0.3);
    } else {
      c.s = Math.max(0.5, Math.min(10, c.s * 0.2));  // 잊었으면 곧 다시 보도록
      c.d = Math.min(10, c.d + 1.5);
      c.lapses++;
      delete c.relearned;
      delete c.ok;     // 단원 시험에서 통과했어도 틀리면 취소: 다음 단원 시험에 다시 나옵니다
      c.miss = today;  // 마지막으로 틀린 날: 레슨마다 섞어 낼 때 우선
    }
    c.reps++;
    c.last = today;
  }
  c.due = addDays(today, c.look === today ? 1 : Math.max(1, Math.round(c.s)));  // 오늘 뜻을 찾아본 단어는 맞혔어도 내일 다시
  return c;
}

/* ================= 언어 데이터 =================
   언어팩 = "학습자 언어 → 배우는 언어" 한 쌍 (예: ko-zh = 한국어 화자가 배우는 중국어, ko-ja = 일본어).
   앱 본체에는 언어팩 목록(packs/index.json)만 들어 있고, 단어·예문은 사용자가 고른 팩만 내려받아
   기기(IndexedDB)에 저장합니다. 그래서 앱 용량이 언어 수만큼 커지지 않습니다.
   문자 체계(script)마다 문제 만드는 방식이 조금씩 다릅니다:
   - hanzi: 한자 + 병음(성조). 병음 입력, 한자 쓰기
   - kana : 일본어. 읽기는 히라가나, 입력은 로마자로 쳐도 가나로 바뀝니다. 예문은 데이터에서 띄어 쓴 곳이 문장 조립 타일
   - latin: 영어·프랑스어·독일어·스페인어. 읽기는 발음기호, 입력은 철자 그대로(악센트·관사는 너그럽게)
   - hangul: 한국어. 읽기는 로마자, 입력은 한글·로마자 둘 다. 조사·어미가 붙은 꼴도 같은 단어로 찾습니다(아래 koFind) */
const SCRIPTS = {
  hanzi: { readingName: '병음', wordName: '한자', readingQuiz: true, typing: 'pinyin' },
  kana: { readingName: '히라가나', wordName: '단어', readingQuiz: true, typing: 'kana', segmented: true },
  latin: { readingName: '발음기호', wordName: '단어', readingQuiz: false, typing: 'spelling', spaced: true },
  hangul: { readingName: '로마자', wordName: '단어', readingQuiz: true, typing: 'hangul', spaced: true },
};
let allPacks = [], languages = [], lang = null, words = [], units = [], phrases = [], lexicon = new Map(), segMap = new Map();

// 관사를 뗀 핵심 단어 (der Hund → Hund, l'eau → eau). 문장 속에서 단어를 찾을 때 씁니다.
function coreOf(word) {
  if (!lang || !lang.spaced) return word;
  let w = word;
  for (const a of lang.articles || []) {
    if (a.endsWith("'") ? w.toLowerCase().startsWith(a) : w.toLowerCase().startsWith(a + ' ')) { w = w.slice(a.endsWith("'") ? a.length : a.length + 1); break; }
  }
  return w;
}
// 일본어 예문은 데이터에서 띄어 쓴 곳을 문장 조립 타일 경계로 씁니다. 화면에는 붙여서 보여 줘요.
function segmented(text) {
  if (!lang.segmented || !text || !/\s/.test(text)) return text;
  const tokens = text.split(/\s+/).filter(Boolean);
  const joined = tokens.join('');
  const clean = tokens.map(t => t.replace(PUNCT_RE, '')).filter(Boolean);
  if (!segMap.has(joined)) segMap.set(joined, clean);
  return joined;
}
function parseCourse(text, level) {
  const out = { units: [], words: [] };
  let cur = null;
  for (const raw of text.split('\n')) {
    const line = raw.replace(/\r$/, '');
    if (!line.trim()) continue;
    if (line.startsWith('## ')) {
      const parts = line.slice(3).trim().split(/\s+/);
      const emoji = parts.length > 1 && !/[\p{L}\p{N}]/u.test(parts[parts.length - 1]) ? parts.pop() : '📘';
      cur = { title: parts.join(' '), emoji, level, words: [] };
      out.units.push(cur);
      continue;
    }
    if (line.startsWith('#')) continue;
    const [word, reading = '', meaning = '', ex = '', exReading = '', exMeaning = ''] = line.split('\t');
    const w = { id: word, word, core: coreOf(word), reading, meaning, ex: segmented(ex), exReading, exMeaning, level };
    if (!cur) { cur = { title: level, emoji: '📘', level, words: [] }; out.units.push(cur); }
    cur.words.push(w); out.words.push(w);
  }
  return out;
}

/* ================= 한국어 단어 찾기 =================
   문장 속에서는 단어에 조사가 붙거나(학교 → 학교에서) 어미가 바뀌므로(덥다 → 더워요) 띄어쓰기 한 덩이(어절)를 단어와 맞춰 봅니다.
   명사류는 "단어 + 조사", 동사·형용사(-다)는 "어간·아/어형·(으)형 + 어미"로 찾습니다. */
const KO_L = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', KO_V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', KO_T = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
const isHangul = c => c >= '가' && c <= '힣';
const koSplit = c => { const o = c.charCodeAt(0) - 0xAC00; return [KO_L[Math.floor(o / 588)], KO_V[Math.floor((o % 588) / 28)], KO_T[o % 28].trim()]; };
const koJoin = (l, v, t = '') => String.fromCharCode(0xAC00 + KO_L.indexOf(l) * 588 + KO_V.indexOf(v) * 28 + (t ? KO_T.indexOf(t) : 0));
const koTail = (s, t) => { const [l, v] = koSplit(s[s.length - 1]); return s.slice(0, -1) + koJoin(l, v, t); };  // 마지막 글자의 받침 바꾸기
const KO_NOT_VERB = new Set(['바다', '소다', '판다', '사이다', '캐나다', '베란다', '수다']);
// 규칙 활용인데 받침 모양이 불규칙과 같은 말 / 받침 모양은 규칙인데 불규칙인 말
const KO_B_REGULAR = /(입|잡|씹|뽑|접|좁|집|꼽|업|굽히)$/, KO_D_IRREGULAR = /(듣|걷|깨닫|싣|묻|긷)$/, KO_S_IRREGULAR = /(낫|짓|붓|잇|긋|젓)$/, KO_REU_REGULAR = /(따르|치르|들르|다다르)$/;
const koIsVerb = w => w.length > 1 && w.endsWith('다') && !KO_NOT_VERB.has(w);
// 동사·형용사의 세 가지 꼴: c = 자음 어미 앞(먹-고), a = 아/어형(먹어, 더워, 불러), n = (으) 어미 앞(먹으-면, 더우-면)
function koStems(word) {
  const c = word.slice(0, -1), last = c[c.length - 1], head = c.slice(0, -1), [l, v, t] = koSplit(last);
  const bright = 'ㅏㅗㅑ'.includes(v), prev = head ? koSplit(head[head.length - 1]) : null;
  let a = [], n = c;
  if (/적이$/.test(c)) return { c, a: [c + '에', c + '었', head + '여'], n };
  if (last === '하') return { c, a: [head + '해', head + '하여'], n };
  if (t === 'ㅂ' && !KO_B_REGULAR.test(c)) { const b = koTail(c, ''); return { c, a: [b + (/(돕|곱)$/.test(c) ? '와' : '워')], n: b + '우' }; }
  if (t === 'ㄷ' && KO_D_IRREGULAR.test(c)) { const b = koTail(c, 'ㄹ'); return { c, a: [b + (bright ? '아' : '어')], n: b + '으' }; }
  if (t === 'ㅅ' && KO_S_IRREGULAR.test(c)) { const b = koTail(c, ''); return { c, a: [b + (bright ? '아' : '어')], n: b + '으' }; }
  if (t === 'ㅎ' && v !== 'ㅗ' && v !== 'ㅜ' && c.length > 1 && !/(넣|쌓|닿|낳)$/.test(c)) return { c, a: [head + koJoin(l, v === 'ㅑ' ? 'ㅒ' : 'ㅐ')], n: koTail(c, '') };
  if (t) return { c, a: [c + (bright ? '아' : '어')], n: t === 'ㄹ' ? c : c + '으' };
  if (last === '르' && head && !KO_REU_REGULAR.test(c)) return { c, a: [koTail(head, 'ㄹ') + ('ㅏㅗ'.includes(prev[1]) ? '라' : '러')].concat(/이르$/.test(c) ? [c + '러'] : []), n };
  if (v === 'ㅡ') return { c, a: [head + koJoin(l, prev && 'ㅏㅗ'.includes(prev[1]) ? 'ㅏ' : 'ㅓ')], n };
  if (v === 'ㅗ') a = [head + koJoin(l, 'ㅘ'), c + '아'];
  else if (v === 'ㅜ') a = [head + koJoin(l, 'ㅝ'), c + '어'];
  else if (v === 'ㅣ') a = [head + koJoin(l, 'ㅕ'), c + '어'];
  else if (v === 'ㅚ') a = [head + koJoin(l, 'ㅙ'), c + '어'];
  else if ('ㅏㅓㅐㅔㅕ'.includes(v)) a = [c, c + '어'];
  else a = [c + '어'];
  if (/아니$/.test(c)) a.push(c + '에', c + '야', c + '라');
  return { c, a, n };
}
const KO_END_C = /^(다|고|지|죠|네|는|기|거|게(?![가를는도의])|구|군|자|도록|던|든|더|겠|습|잖|길|긴|나요|니\?|곤)/, KO_END_A = /^(요|서|도|야|라|다|주|줘|준|줄|보|봐|볼|두|버|지|졌|진|져|질|있|하|했|내|냈)/, KO_END_N = /^(면|니|려|러|세|시|신|실|십|셔|셨|며|므|라|마|오|나|는|네|ㅂ시다)/;
function koVerbHit(tok, st) {
  if (st.a.includes(tok)) return true;
  for (const a of st.a) {
    if (tok.startsWith(a) && KO_END_A.test(tok.slice(a.length))) return true;
    if (!koSplit(a[a.length - 1])[2] && tok.startsWith(koTail(a, 'ㅆ'))) return true;  // 먹었-, 더웠-, 했-
  }
  if (tok.startsWith(st.c) && KO_END_C.test(tok.slice(st.c.length))) return true;
  const t = koSplit(st.n[st.n.length - 1])[2], open = t === 'ㄹ' ? koTail(st.n, '') : t ? null : st.n;
  if (tok.startsWith(st.n) && KO_END_N.test(tok.slice(st.n.length))) return true;
  if (!open) return false;
  if (t === 'ㄹ' && (tok === st.n || (tok.startsWith(open) && /^(는|세|시|네|니)/.test(tok.slice(open.length))) || tok.startsWith(koTail(open, 'ㄻ')))) return true;
  // 한 글자 어간의 -ㅁ 꼴 + 조사(봄이, 잠을)는 거의 다른 명사라서 뺍니다
  const after = { ㄴ: /^(데|지|가\?|다)/, ㄹ: /^(게|까|래|지|걸|거|수록)/, ㅂ: /^(니|시다)/, ㅁ: open.length > 1 ? /^(은|이|을|에)/ : /^$/ };
  for (const j of ['ㄴ', 'ㄹ', 'ㅂ', 'ㅁ']) { const x = koTail(open, j); if (tok.startsWith(x) && (tok === x || after[j].test(tok.slice(x.length)))) return true; }
  return false;
}
// 명사 뒤 조사·이다. 받침 있는 말과 없는 말에 붙는 꼴이 다릅니다.
const KO_CASE = '에서는?|에서도|에게서?|에게는|한테서?|에는|에도|에만|에|께서?|의|도|만으로|만|부터|까지|마다|처럼|보다|밖에|들';
const KO_JOSA_T = new RegExp(`^(?:${KO_CASE}|은|이|을|과|이랑|이나|이라도|으로는|으로|이에요|입니다|이었어요|이야|이다|인데|이고|이라|이지만|일|인|이면|이죠|이네요)`);
const KO_JOSA_V = new RegExp(`^(?:${KO_CASE}|는|가|를|와|랑|나|라도|로는|로|예요|입니다|였어요|야|다|인데|이고|이라|라|지만|일|인|이면|죠|네요|ㄴ|이에요)`);
function koNounHit(tok, word) {
  if (tok === word) return true;
  if (!tok.startsWith(word) || !isHangul(word[word.length - 1])) return false;
  const rest = tok.slice(word.length), t = koSplit(word[word.length - 1])[2];
  if (t === 'ㄹ' && /^로/.test(rest)) return true;
  if (/^들/.test(rest)) return word.length > 1 && (rest === '들' || KO_JOSA_T.test(rest.slice(1)));
  return (t ? KO_JOSA_T : KO_JOSA_V).test(rest);
}
const KO_IRREGULAR = { 하나: ['한'], 둘: ['두'], 셋: ['세'], 넷: ['네'], 스물: ['스무'], 나: ['내', '내가', '날', '난'], 저: ['제', '제가', '전', '절'], 너: ['네가', '넌', '널'], 무엇: ['뭐', '뭘', '뭐가', '무슨'], 뭐: ['뭘', '뭐가', '뭐예요'], 이것: ['이거', '이건', '이게', '이걸'], 그것: ['그거', '그건', '그게', '그걸'], 저것: ['저거', '저건', '저게', '저걸'], 것: ['거', '건', '게', '걸', '거예요'], 누구: ['누가'], 여기: ['여긴'], 때문: ['때문에', '때문이에요'] };
function koHit(tok, w) {
  if (!w.ko) {
    const parts = w.word.split(' '), last = parts[parts.length - 1];
    w.ko = { parts, last, st: koIsVerb(last) ? koStems(last) : null, irr: KO_IRREGULAR[w.word] || [] };
  }
  const k = w.ko;
  if (k.irr.includes(tok)) return { len: tok.length, inflected: true };
  if (!k.st) return koNounHit(tok, k.last) ? { len: k.last.length, inflected: false } : null;
  if (tok === k.last) return { len: tok.length, inflected: false };
  return koVerbHit(tok, k.st) ? { len: tok.length, inflected: true } : null;
}
// 문장을 어절로: [{ t, i }]
const koTokens = s => [...s.matchAll(/[가-힣]+/g)].map(m => ({ t: m[0], i: m.index }));
function koFind(sentence, w) {
  const toks = koTokens(sentence);
  if (!w.ko) koHit('', w);
  const p = w.ko.parts;
  for (let i = p.length - 1; i < toks.length; i++) {
    if (p.length > 1 && !p.slice(0, -1).every((x, j) => toks[i - p.length + 1 + j].t === x)) continue;
    const h = koHit(toks[i].t, w);
    if (h) { const at = toks[i - p.length + 1].i; return { i: at, len: toks[i].i + h.len - at, inflected: h.inflected }; }
  }
  return null;
}
// 첫 글자(받침 빼고)로 단어를 찾기 쉽게 모아 둔 표에 쓸 열쇠
const koKey = c => { const [l, v] = koSplit(c); return l + v; };
function koKeys(w) {
  if (!w.ko) koHit('', w);
  const first = w.ko.parts.length > 1 || !w.ko.st ? [w.word, ...w.ko.irr] : [w.word, w.ko.st.n, ...w.ko.st.a];
  return new Set(first.filter(x => isHangul(x[0])).map(x => koKey(x[0])));
}

/* ================= 콘텐츠 받아 오기 =================
   - 언어 목록(langs/index.json): 앱(안드로이드)은 GitHub 저장소의 최신 목록을 받아 오고, 실패하면 마지막으로 받은 것,
     그것도 없으면 앱에 들어 있는 목록을 씁니다. 웹 버전은 GitHub Pages가 곧 저장소라 그대로 읽습니다.
   - 언어팩 = 아는 언어 + 배우는 언어. 저장소에는 조합이 아니라 언어마다 한 벌(langs/<언어>/)만 있고, 모든 언어가 같은 문장 번호를 씁니다.
     앱이 두 언어의 파일을 받아 번호로 이어 붙입니다(joinPack). 언어를 더 받을 때 이미 있는 파일은 다시 받지 않아요.
   - 받은 파일은 IndexedDB에 둡니다. 목록의 git 해시가 바뀐 파일만 다시 받아서,
     누군가 저장소에 단어를 고치거나 추가하면 앱을 새로 설치하지 않아도 반영됩니다. */
const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/${REPO_BRANCH}/`;
const CONTENT_KEY = 'daily-lang:content';
const CATALOG = 'langs/index.json';
const OLD_CATALOG = 'packs/index.json';  // v0.25 까지의 조합별 목록. 앱 안 업데이트 직후 인터넷이 끊겨 새 목록이 없을 때만 씁니다
let contentInfo = { source: 'bundled', at: null };
function contentCache() { try { return JSON.parse(localStorage.getItem(CONTENT_KEY)) || { files: {}, at: null }; } catch (e) { return { files: {}, at: null }; } }
function withTimeout(promise, ms) { return Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]); }
async function fetchText(url) {
  const r = await fetch(url, { cache: 'no-cache' });
  if (!r.ok) throw new Error(r.status);
  return r.text();
}
// path: 'langs/index.json' 같은 저장소 안의 작은 파일 (목록용)
async function getContent(path, fresh) {
  if (NATIVE && state.settings.remoteContent !== false) {
    const cache = contentCache();
    if (fresh) {
      try {
        const t = await withTimeout(fetchText(RAW_BASE + path + '?t=' + Date.now()), 6000);
        JSON.parse(t);  // 목록이 깨져 있으면 저장하지 않아요
        // 여러 파일을 동시에 받으니, 저장 직전에 다시 읽어서 다른 파일을 덮어쓰지 않게
        const latest = contentCache();
        latest.files[path] = t;
        delete latest.files[OLD_CATALOG];  // 이제 안 쓰는 옛 목록
        latest.at = new Date().toISOString();
        try { localStorage.setItem(CONTENT_KEY, JSON.stringify(latest)); } catch (e) {}
        contentInfo = { source: 'github', at: latest.at };
        return t;
      } catch (e) { /* 인터넷이 없거나 GitHub가 느리면 아래로 */ }
    }
    if (cache.files[path]) { if (contentInfo.source !== 'github') contentInfo = { source: 'cache', at: cache.at }; return cache.files[path]; }
  }
  return fetchText(path);
}

/* ---------- 기기 안 저장소 (IndexedDB): 내려받은 언어팩 파일 ---------- */
const idb = (() => {
  let dbp = null;
  const mem = new Map();  // IndexedDB를 못 쓰는 브라우저(사생활 보호 모드 등)는 메모리에만
  const open = () => dbp || (dbp = new Promise((res, rej) => {
    if (!window.indexedDB) return rej(new Error('no-idb'));
    const r = indexedDB.open('daily-lang', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('files');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }));
  const run = async (mode, fn) => {
    const db = await open();
    return new Promise((res, rej) => {
      const t = db.transaction('files', mode), req = fn(t.objectStore('files'));
      t.oncomplete = () => res(req.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
    });
  };
  return {
    get: k => run('readonly', s => s.get(k)).catch(() => mem.get(k)),
    set: (k, v) => run('readwrite', s => s.put(v, k)).catch(() => { mem.set(k, v); }),
    del: k => run('readwrite', s => s.delete(k)).catch(() => { mem.delete(k); }),
  };
})();
const PACKS_KEY = 'daily-lang:packs';  // { [팩 id]: { files: {경로: git 해시}, at } }
function installedPacks() { try { return JSON.parse(localStorage.getItem(PACKS_KEY)) || {}; } catch (e) { return {}; } }
let owned = null;  // 받아 둔 파일 경로 → git 해시 (화면을 그릴 때 아주 자주 봐서 기억해 둡니다)
function setInstalled(all) { owned = null; try { localStorage.setItem(PACKS_KEY, JSON.stringify(all)); } catch (e) {} }
function ownedFiles() {
  if (!owned) owned = new Map(Object.values(installedPacks()).flatMap(r => Object.entries(r.files || {})));
  return owned;
}
const isInstalled = id => !!installedPacks()[id];
const packById = id => allPacks.find(p => p.id === id);
// 한자 획순(p.strokes)은 팩의 대부분을 차지해서 팩과 함께 받지 않고, 쓰기 연습을 하고 싶은 사람만 따로 받습니다(installStrokes)
const packFiles = p => Object.keys(p.files || {}).filter(f => f !== p.strokes);
const strokeSize = p => (p.strokes && p.files[p.strokes] ? p.files[p.strokes].size : 0);
// 화면에 보여 줄 크기. 아직 안 받은 팩은 실제로 더 받아야 할 만큼만(다른 팩과 같이 쓰는 파일은 빼고) 셉니다
const packSize = p => packFiles(p).filter(f => isInstalled(p.id) || !ownedFiles().has(f)).reduce((a, f) => a + p.files[f].size, 0);
// 지우면 비는 크기: 다른 팩이 같이 쓰는 파일은 남습니다
function freedSize(p) {
  const all = installedPacks(), mine = Object.keys((all[p.id] || {}).files || {});
  const others = new Set(Object.keys(all).filter(id => id !== p.id).flatMap(id => Object.keys(all[id].files || {})));
  return mine.filter(f => !others.has(f)).reduce((a, f) => a + (p.files[f] ? p.files[f].size : 0), 0) || packSize(p);
}
// 획순 파일은 여러 중국어 팩이 같이 쓰므로, 어느 팩으로 받았든 있으면 됩니다
function hasStrokes(p) {
  if (!p || !p.strokes) return false;
  return ownedFiles().has(p.strokes);
}
const packUrl = path => (NATIVE ? `${RAW_BASE}${path.split('/').map(encodeURIComponent).join('/')}?t=${Date.now()}` : path);
const fmtSize = b => (b >= 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)}MB` : `${Math.max(1, Math.round(b / 1024))}KB`);
async function gitSha(text) {
  try {
    const buf = new TextEncoder().encode(text), head = new TextEncoder().encode(`blob ${buf.length}\0`);
    const all = new Uint8Array(head.length + buf.length); all.set(head); all.set(buf, head.length);
    const h = await crypto.subtle.digest('SHA-1', all);
    return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (e) { return ''; }
}
// 파일 하나 받기 (받은 글자 수로 진행률을 알려 줍니다)
async function download(path, onBytes) {
  const r = await withTimeout(fetch(packUrl(path), { cache: 'no-cache' }), 60000);
  if (!r.ok) throw new Error(`${r.status} ${path}`);
  if (!r.body || !r.body.getReader) { const t = await r.text(); onBytes(t.length); return t; }
  const reader = r.body.getReader(), dec = new TextDecoder();
  let t = '';
  for (;;) { const { done, value } = await reader.read(); if (done) break; t += dec.decode(value, { stream: true }); onBytes(value.length); }
  return t + dec.decode();
}
// 언어팩 받기: only 를 주면 그 파일들만 (업데이트). 이미 받아 둔 같은 파일은 건너뜁니다.
// 파일끼리 번호로 이어지므로, 모두 받은 뒤에 한꺼번에 저장하고 "설치됨"으로 적습니다(중간에 끊기면 예전 것이 그대로 남게).
async function installPack(id, onProgress = () => {}, only = null) {
  const p = packById(id);
  if (!p) throw new Error('no-pack');
  const shas = {}, list = [];
  for (const f of only || packFiles(p)) {
    if (ownedFiles().get(f) === p.files[f].sha && await idb.get(f) != null) shas[f] = p.files[f].sha;
    else list.push(f);
  }
  const total = list.reduce((a, f) => a + (p.files[f].size || 0), 0) || 1;
  let got = 0, next = 0;
  const texts = new Map();
  const worker = async () => {
    while (next < list.length) {
      const f = list[next++];
      texts.set(f, await download(f, n => { got += n; onProgress(Math.min(got, total), total); }));
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  for (const [f, t] of texts) { await idb.set(f, t); shas[f] = (await gitSha(t)) || p.files[f].sha; }
  const all = installedPacks();
  const files = { ...((all[id] && all[id].files) || {}), ...shas };
  // 획순을 이미 받아 뒀으면 이 팩도 쓰는 것으로 적어 둡니다(다른 중국어 팩을 지워도 남게)
  if (hasStrokes(p) && !files[p.strokes] && await idb.get(p.strokes) != null) files[p.strokes] = ownedFiles().get(p.strokes);
  // 이 팩이 이제 안 쓰는 파일(v0.25 까지의 packs/<조합>/ 파일, 저장소에서 없어진 파일)은 지웁니다. 다 갖춘 다음에만요
  const drop = packFiles(p).every(f => files[f]) ? Object.keys(files).filter(f => !p.files[f]) : [];
  drop.forEach(f => { delete files[f]; });
  all[id] = { files, at: new Date().toISOString() };
  // 같은 파일을 쓰는 다른 팩에도 새 해시를 적어서 두 번 받지 않게 합니다
  for (const r of Object.values(all)) for (const f of Object.keys(shas)) if (r.files && r.files[f]) r.files[f] = shas[f];
  setInstalled(all);
  for (const f of drop) if (!ownedFiles().has(f)) await idb.del(f);
  if (id === (lang && lang.id)) strokeMap = null;
  // 예전 버전이 저장해 둔 중국어 파일은 이제 언어팩에 있으니 지웁니다
  if (id === 'ko-zh') {
    const c = contentCache();
    if (Object.keys(c.files).some(k => k.startsWith('languages/'))) {
      Object.keys(c.files).forEach(k => { if (k.startsWith('languages/')) delete c.files[k]; });
      try { localStorage.setItem(CONTENT_KEY, JSON.stringify(c)); } catch (e) {}
    }
  }
}
async function removePack(id) {
  const all = installedPacks(), rec = all[id];
  delete all[id];
  // 다른 팩과 같이 쓰는 파일(예: 영어 화자용 중국어 팩이 쓰는 ko-zh 획순)은 남겨 둡니다
  const keep = new Set(Object.values(all).flatMap(r => Object.keys(r.files || {})));
  if (rec) await Promise.all(Object.keys(rec.files || {}).filter(f => !keep.has(f)).map(f => idb.del(f)));
  setInstalled(all);
}
// 한자 획순만 받기·지우기. 같은 파일을 쓰는 설치된 팩 모두에 적습니다.
async function installStrokes(p, onProgress) {
  await installPack(p.id, onProgress, [p.strokes]);
  const all = installedPacks(), sha = all[p.id].files[p.strokes];
  for (const id of Object.keys(all)) { const q = packById(id); if (q && q.strokes === p.strokes) all[id].files = { ...all[id].files, [p.strokes]: sha }; }
  setInstalled(all);
}
async function removeStrokes(p) {
  const all = installedPacks();
  Object.values(all).forEach(r => { if (r.files) delete r.files[p.strokes]; });
  setInstalled(all);
  strokeMap = null;
  await idb.del(p.strokes);
}
// 저장소에서 바뀐 파일만 다시 받기 (설치된 팩 전부, 조용히 뒤에서)
async function refreshPacks() {
  if (oldCatalog) return false;  // 새 목록을 못 받았으면 옛 파일로 되돌리지 않게
  const all = installedPacks();
  let changedCurrent = false;
  for (const id of Object.keys(all)) {
    const p = packById(id);
    if (!p) continue;
    const have = all[id].files || {};
    const stale = packFiles(p).concat(have[p.strokes] && p.files[p.strokes] ? p.strokes : []).filter(f => have[f] !== p.files[f].sha);
    if (!stale.length) continue;
    try { await installPack(id, undefined, stale); if (lang && id === lang.id) changedCurrent = true; } catch (e) { /* 다음에 다시 */ }
  }
  return changedCurrent;
}
async function packFile(path) {
  const t = await idb.get(path);
  if (t != null) return t;
  throw new Error(`missing ${path}`);
}

let oldCatalog = false;
async function loadCatalog(fresh) {
  let text;
  // 앱 안 업데이트로 막 바뀐 경우 앱 폴더에 목록이 없을 수 있어서, 그때는 GitHub에서 받아 옵니다
  try { text = await getContent(CATALOG, fresh); }
  catch (e) {
    if (fresh) throw e;
    try { text = await getContent(CATALOG, true); }
    catch (e2) { allPacks = JSON.parse(await getContent(OLD_CATALOG, false)).packs || []; oldCatalog = true; filterLanguages(); return; }
  }
  allPacks = packsFromLangs(JSON.parse(text));
  oldCatalog = false;
  filterLanguages();
}
// 언어 목록으로 모든 조합(아는 언어 → 배우는 언어)을 만듭니다. files = 그 조합에 필요한 파일
function packsFromLangs(cat) {
  const out = [];
  for (const [to, T] of Object.entries(cat.langs)) if (T.course) for (const [from, F] of Object.entries(cat.langs)) {
    if (from === to || !F.names[to]) continue;
    const { courses: all, ...info } = T.course;
    const courses = all.filter(c => !(F.without || []).includes(`${to}/${c.file}`)).map(c => {
      const paths = [`langs/${to}/course/${c.file}`];
      for (const x of c.pools) for (const [l, L, kind] of [[to, T, 'sentence'], [to, T, 'reading'], [from, F, 'sentence'], [from, F, 'meaning']]) if (L.files[`${kind}/${x}`]) paths.push(`langs/${l}/${kind}/${x}`);
      return { level: c.level, file: c.file, words: c.words, units: c.units, paths };
    });
    if (!courses.length) continue;
    const files = {};
    const add = (path, [sha, size]) => { files[path] = { sha, size }; };
    for (const path of courses.flatMap(c => c.paths)) { const [, l, ...rest] = path.split('/'); add(path, cat.langs[l].files[rest.join('/')]); }
    for (const k of ['extraWords', 'strokes', 'phrases', 'exam']) if (info[k]) add(info[k], cat.shared[info[k]]);
    const sum = k => courses.reduce((a, c) => a + c[k], 0);
    out.push({ id: `${from}-${to}`, from, to, name: F.names[to], ...info, courses, files, words: sum('words'), units: sum('units') });
  }
  return out.sort((a, b) => (a.order || 99) - (b.order || 99) || a.id.localeCompare(b.id));
}
/* 두 언어를 번호로 이어 붙입니다. 돌려주는 값은 급수마다 { level, course: 6열 글, sentences: 4열 글 } (parseCourse·attachExamples 가 읽는 형식)
   course/<급수>.tsv 의 한 줄 = 단어, 읽기, 뜻 번호, 대표 예문 번호, 추가 예문 번호…  (자세한 형식은 scripts/build-langs.mjs) */
async function joinPack(p, courses) {
  const tables = { sentence: new Map(), reading: new Map(), native: new Map(), meaning: new Map() };
  const paths = [...new Set(courses.flatMap(c => c.paths))];
  const texts = new Map(await Promise.all(paths.map(async f => [f, await packFile(f)])));
  for (const f of paths) {
    const [, l, kind] = f.split('/');
    if (kind === 'course') continue;
    const m = tables[kind === 'sentence' && l === p.from ? 'native' : kind];
    for (const line of texts.get(f).split('\n')) { const i = line.indexOf('\t'); if (i > 0) m.set(line.slice(0, i), line.slice(i + 1)); }
  }
  // 일본어 예문의 띄어쓰기는 배우는 쪽에서 타일을 나누는 자리라서, 뜻으로 보여 줄 때는 붙입니다
  const native = s => (p.from === 'ja' ? tables.native.get(s).replaceAll(' ', '') : tables.native.get(s));
  return courses.map(c => {
    const course = [], sentences = [];
    for (const line of texts.get(c.paths[0]).split('\n')) {
      if (line.startsWith('## ')) { const [id, emoji] = line.slice(3).split(' '); course.push(`## ${tables.meaning.get(id) || c.level} ${emoji || ''}`); continue; }
      if (!line || line.startsWith('#')) continue;
      const [word, reading, gloss, ...ids] = line.split('\t');
      const ex = ids.filter(s => tables.sentence.has(s) && tables.native.has(s)).map(s => [tables.sentence.get(s), tables.reading.get(s) || '', native(s)]);
      if (!tables.meaning.has(gloss) || !ex.length) continue;  // 파일이 서로 안 맞는 순간(업데이트 도중)에는 그 단어만 빼고, 다음 확인 때 채워집니다
      course.push([word, reading, tables.meaning.get(gloss), ...ex[0]].join('\t'));
      for (const e of ex.slice(1)) sentences.push([word, ...e].join('\t'));
    }
    return { level: c.level, course: course.join('\n'), sentences: sentences.join('\n') };
  });
}
// 기기에 있는 파일로 급수들을 읽습니다. v0.25 까지 받아 둔 조합별 파일(packs/<조합>/)만 있으면 그것을 씁니다(새 파일은 뒤에서 받음)
async function readPack(p) {
  const have = installedPacks()[p.id].files || {};
  const ready = oldCatalog ? [] : p.courses.filter(c => c.paths.every(f => have[f]));
  if (ready.length) return joinPack(p, ready);
  const old = p.courses.map(c => ({ level: c.level, file: c.file.split('/').pop() })).filter(c => have[`packs/${p.id}/${c.file}`]);
  if (!old.length) throw new Error(`missing ${p.id}`);
  return Promise.all(old.map(async c => ({ level: c.level, course: await packFile(`packs/${p.id}/${c.file}`), sentences: await packFile(`packs/${p.id}/sentences/${c.file}`).catch(() => '') })));
}
// 배울 언어 목록 = 내가 쓰는 언어로 배우는 팩들
function filterLanguages() {
  const from = state.settings.native || 'ko';
  languages = allPacks.filter(p => p.from === from);
}
// 지금 고른 언어팩을 불러옵니다. 고른 팩이 없거나 받을 수 없으면 false (→ 언어 고르기 화면)
async function loadLanguage(fresh = true) {
  if (!allPacks.length || fresh) { try { await loadCatalog(fresh); } catch (e) { if (!allPacks.length) throw e; } }
  const id = state.settings.lang;
  const p = id && packById(id);
  if (!p) { lang = null; return false; }
  if (!isInstalled(id)) {
    try { await installPack(id, (d, t) => showBootProgress(p, d, t)); } catch (e) { lang = null; return false; }
  }
  let levels;
  try {
    levels = await readPack(p);
  } catch (e) {
    // 기기 저장소가 지워졌으면 다시 받기
    try { await installPack(id, (d, t) => showBootProgress(p, d, t)); return loadLanguage(false); } catch (e2) { lang = null; return false; }
  }
  lang = { spaced: false, segmented: false, ...SCRIPTS[p.script || 'hanzi'], ...p };
  lang.readingName = tr(lang.readingName); lang.wordName = tr(lang.wordName);
  document.body.dataset.script = lang.script || 'hanzi';
  segMap = new Map(); strokeMap = null; koIndex = null;
  const parts = levels.map(c => parseCourse(c.course, c.level));
  words = parts.flatMap(x => x.words);
  units = parts.flatMap(x => x.units).map((u, i) => ({ ...u, index: i }));
  lexicon = new Map();
  for (const w of words) { const k = lexKey(w.core); if (!lexicon.has(k)) lexicon.set(k, w); }
  const extra = p.extraWords ? await packFile(p.extraWords).catch(() => '') : '';
  if (extra) extra.split(/\s+/).filter(Boolean).forEach(w => { if (!lexicon.has(lexKey(w))) lexicon.set(lexKey(w), null); });
  attachExamples(levels.map(c => c.sentences).join('\n'));
  // 실전 표현 파일이 아직 없으면(예전에 받은 팩) 표현 문제만 빠지고, 뒤에서 받으면(refreshPacks) 다시 읽습니다
  phrases = p.phrases ? parsePhrases(await packFile(p.phrases).catch(() => '')) : [];
  exams = p.exam ? parseExam(await packFile(p.exam).catch(() => '')) : null;
  return true;
}
/* 실전 표현: 식당·호텔·택시처럼 출장·여행에서 바로 쓰는 문장. 파일 하나(packs/phrases.tsv)에 일곱 언어가 같이 있어서
   지금 팩의 두 언어 칸만 골라 씁니다. 문장 하나를 단어 하나처럼 다뤄서(word = 문장) 결과창·다시 보기를 그대로 씁니다. */
const PHRASE_COL = { ko: 1, en: 3, ja: 4, fr: 6, de: 7, es: 8, zh: 9 };
const PHRASE_READING = { ko: 2, ja: 5, zh: 10 };
const PHRASE_TITLE = ['ko', 'en', 'ja', 'fr', 'de', 'es', 'zh'];
function parsePhrases(text) {
  const out = [];
  let topic = '';
  for (const raw of text.split('\n')) {
    const c = raw.replace(/\r$/, '').split('\t');
    if (raw.startsWith('## ')) { topic = `${c[0].split(' ').pop()} ${c[1 + PHRASE_TITLE.indexOf(lang.from)] || ''}`; continue; }
    if (!raw.trim() || raw.startsWith('#')) continue;
    const text = c[PHRASE_COL[lang.to]], meaning = c[PHRASE_COL[lang.from]], reading = c[PHRASE_READING[lang.to]] || '';
    if (!text || !meaning) continue;
    out.push({ id: `phrase:${c[0]}`, phrase: true, topic, word: text, core: text, reading, meaning, ex: text, exReading: reading, exMeaning: meaning });
  }
  return out;
}
const lexKey = s => (lang && lang.spaced ? s.toLowerCase() : s);
/* 단어마다 예문 여러 개: ① 단어 파일의 대표 예문 ② sentences/*.tsv의 추가 예문 ③ 다른 단어의 예문 중 이 단어가 들어간 것.
   같은 단어를 여러 문장 속에서 만나야 뜻의 폭과 쓰임새가 잡힙니다(문맥 속 어휘 학습). */
const MAX_EXAMPLES = 8;
function attachExamples(tsv) {
  const lv = l => Number(String(l).replace(/\D/g, '')) || 0;
  const extra = new Map();
  for (const raw of tsv.split('\n')) {
    const line = raw.replace(/\r$/, '');
    if (!line.trim() || line.startsWith('#')) continue;
    const [word, zh, py, ko] = line.split('\t');
    if (!zh || !ko) continue;
    if (!extra.has(word)) extra.set(word, []);
    extra.get(word).push({ zh: segmented(zh), py: py || '', ko });
  }
  const corpus = new Map();
  const add = (w, s) => { if (!corpus.has(w.id)) corpus.set(w.id, []); corpus.get(w.id).push({ zh: s.ex, py: s.exReading, ko: s.exMeaning, lv: lv(s.level) }); };
  // 단어 수 × 문장 수만큼 다 비교하면 앱이 늦게 켜지므로, 첫 낱말(일본어는 첫 글자)이 문장에 있는 단어만 확인합니다
  const ko = lang.script === 'hangul';
  const keys = s => (ko ? koTokens(s).map(t => koKey(t.t[0])) : lang.spaced ? s.toLowerCase().match(/[\p{L}\p{M}]+/gu) : [...s]) || [];
  const byKey = new Map();
  // 한국어의 한 글자 말(이·눈·가다…)은 모양이 같은 다른 말과 헷갈려서 다른 단어의 예문에서는 찾지 않습니다
  const koShort = w => w.word.replace(/다$/, '').length < 2;
  if (lang.script !== 'hanzi') for (const w of words) for (const k of ko ? (koShort(w) ? [] : koKeys(w)) : [keys(lang.spaced ? w.core : w.word)[0]]) { if (!byKey.has(k)) byKey.set(k, []); byKey.get(k).push(w); }
  for (const s of words) {
    if (!s.ex) continue;
    if (lang.script === 'hanzi') {
      for (const t of new Set(tokenize(s.ex))) { const w = lexicon.get(t); if (w && w.id !== s.id) add(w, s); }
    } else {
      for (const w of new Set([...new Set(keys(s.ex))].flatMap(k => byKey.get(k) || []))) if (w.id !== s.id && findWord(s.ex, w)) add(w, s);
    }
  }
  for (const w of words) {
    const list = [{ zh: w.ex, py: w.exReading, ko: w.exMeaning }, ...(extra.get(w.word) || [])];
    // 다른 단어의 예문은 쉬운 급수 것부터
    const more = (corpus.get(w.id) || []).sort((a, b) => a.lv - b.lv || a.zh.length - b.zh.length);
    const seen = new Set();
    w.examples = list.concat(more).filter(e => e.zh && !seen.has(e.zh) && seen.add(e.zh)).slice(0, MAX_EXAMPLES);
  }
}
// 문장 속에서 이 단어가 나오는 자리 { i, len } (없으면 null)
// 중국어: 단어 타일로 나눴을 때 그대로 나와야 함 / 일본어: 글자 그대로 / 알파벳: 단어 경계, 대소문자 무시, 관사 없이
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function findWord(sentence, w) {
  if (!sentence || !w) return null;
  if (lang.script === 'hangul') return koFind(sentence, w);
  if (lang.spaced) {
    const m = new RegExp(`(^|[^\\p{L}\\p{M}])(${reEsc(w.core).replace(/'/g, "['’]")})(?![\\p{L}\\p{M}])`, 'iu').exec(sentence);
    return m ? { i: m.index + m[1].length, len: m[2].length } : null;
  }
  const i = sentence.indexOf(w.word);
  if (i < 0) return null;
  if (lang.script === 'hanzi' && !tokenize(sentence).includes(w.word)) return null;
  return { i, len: w.word.length };
}
// 문제에 쓸 예문 하나 고르기: 단어 정보는 그대로, 예문만 바꾼 사본을 돌려줍니다 (blank: 단어 자리를 비울 수 있는 예문만)
function withExample(w, needWord = false, blank = false) {
  const pool = (w.examples || []).filter(e => { const f = needWord && findWord(e.zh, w); return !needWord || (f && !(blank && f.inflected)); });
  if (pool.length < 2) return w;
  const e = pick(pool);
  return { ...w, ex: e.zh, exReading: e.py, exMeaning: e.ko };
}
const byId = id => (String(id).startsWith('hard:') ? hardWord(id) : words.find(w => w.id === id) || phrases.find(x => x.id === id));

/* 단원 하나 = 레슨 6개 (쉬운 인식 → 떠올리기 → 직접 만들어 내기 순서) */
const LESSON_KINDS = [
  { kind: 'new', title: '새 단어 1', icon: '🌱', desc: '새 단어를 보고 바로 떠올려 보는 연습' },
  { kind: 'new', title: '새 단어 2', icon: '🌿', desc: '새 단어를 보고 바로 떠올려 보는 연습' },
  { kind: 'sound', title: '소리와 성조', icon: '🎧', desc: '여러 목소리로 듣고 성조와 발음을 구별하는 연습' },
  { kind: 'skill', title: '쓰고 말하기', icon: '✍️', desc: '한자를 직접 쓰고, 병음을 입력하고, 소리 내어 말하는 연습' },
  { kind: 'sentence', title: '문장 만들기', icon: '🧩', desc: '배운 단어로 문장을 직접 조립하는 연습' },
  { kind: 'checkpoint', title: '단원 시험', icon: '🏆', desc: '단원 단어를 모두 맞혀야 다음 단원이 열려요' },
];
function lessonsOf(unit) {
  const ws = unit.words, half = Math.ceil(ws.length / 2);
  return LESSON_KINDS.map((k, i) => ({
    ...k,
    title: tr(k.kind === 'sound' && !lang.tones ? '듣기' : k.title),
    desc: tr(k.kind === 'sound' && !lang.tones ? '여러 목소리로 듣고 발음을 구별하는 연습'
      : k.kind === 'skill' && lang.writing && !canWrite() ? '병음을 입력하고 소리 내어 말하는 연습'
      : k.kind === 'skill' && lang.typing === 'kana' ? '히라가나로 직접 입력하고(로마자로 쳐도 돼요) 소리 내어 말하는 연습'
      : k.kind === 'skill' && lang.typing === 'hangul' ? '한글로 직접 쓰고(로마자로 쳐도 돼요) 소리 내어 말하는 연습'
      : k.kind === 'skill' && lang.typing === 'spelling' ? '철자를 직접 쓰고 소리 내어 말하는 연습' : k.desc),
    words: i === 0 ? ws.slice(0, half) : i === 1 ? ws.slice(half) : ws,
    key: `${unit.index}-${i}`, unit: unit.index, idx: i,
  }));
}
function allLessons() { return units.flatMap(lessonsOf); }
function isDone(lesson) { return !!L().lessons[lesson.key]; }
function currentLesson() { return allLessons().find(l => !isDone(l)) || null; }
function isUnlocked(lesson) {
  const all = allLessons(), i = all.findIndex(l => l.key === lesson.key);
  return i === 0 || isDone(all[i - 1]) || isDone(lesson);
}
function dueWords(pool = words) {
  const t = dayKey(), p = L().words;
  return pool.filter(w => p[w.id] && p[w.id].due <= t).sort((a, b) => recall(p[a.id], t) - recall(p[b.id], t));
}

/* ================= 소리 ================= */
let voices = [];
function pickVoices() {
  if (NATIVE && window.Native.hasTTS) { if (lang) window.Native.loadVoices(lang.speechLang).then(v => { voices = v; }); return; }
  if (!('speechSynthesis' in window) || !lang) return;
  const all = speechSynthesis.getVoices(), want = lang.speechLang.toLowerCase(), base = want.split('-')[0];
  const exact = all.filter(v => v.lang.replace('_', '-').toLowerCase() === want);
  voices = exact.length ? exact : all.filter(v => v.lang.toLowerCase().startsWith(base));
}
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = pickVoices;
const canSpeak = () => (NATIVE ? window.Native.hasTTS : 'speechSynthesis' in window);
// vary: 여러 목소리로 들려주기(고변이 음성 훈련)
// 인터넷이 있어야 하는 목소리는 늦게 나오거나 안 나올 수 있어 기기에 깔린 목소리만 섞어 씁니다.
let webSay = 0, lineSeq = 0;
// 철자는 같고 소리가 다른 말은 음성 엔진이 다른 뜻으로 읽을 때가 있어, 소리 낼 때만 헷갈리지 않는 철자로 바꿉니다(화면 글자는 그대로).
// 과정에서 가르치는 뜻에 맞춘 것이라, 다른 뜻으로 쓰는 예문을 넣을 때는 여기도 볼 것.
const SAY_AS = { en: [[/\bresume\b/gi, 'résumé'], [/^tear$/i, 'tare']] };  // 이력서(동사 '다시 시작하다' 아님) · 찢다('눈물' 아님)
const sayAs = text => (SAY_AS[lang.to] || []).reduce((t, [re, to]) => t.replace(re, to), text);
function speak(text, rate = 0.85, vary = false) {
  if (!canSpeak() || !text) return;
  text = sayAs(text);
  lineSeq++;  // 읽던 대화는 멈춥니다
  if (NATIVE) { window.Native.speak(text, lang.speechLang, rate, vary); return; }
  const ss = speechSynthesis, my = ++webSay;
  const go = () => {
    if (my !== webSay) return;  // 그 사이 새 말이 왔으면 이건 버립니다
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang.speechLang;
    const local = voices.filter(v => v.localService);
    if (voices.length) u.voice = vary ? pick(local.length ? local : voices) : (local[0] || voices[0]);
    u.rate = rate;
    ss.speak(u);
    if (ss.paused) ss.resume();
  };
  // 크롬(특히 안드로이드)은 말하던 걸 끊고 바로 새로 말하면 새 말을 버릴 때가 있어 잠깐 쉬고 말합니다
  if (ss.speaking || ss.pending) { ss.cancel(); setTimeout(go, 60); } else go();
}
// 대화 듣기: 한 줄씩 차례로. v(0·1)가 다르면 다른 목소리로 읽습니다. lines: [{ t, v }]
async function speakLines(lines, rate = 0.95) {
  if (!canSpeak()) return;
  const my = ++lineSeq;
  if (NATIVE) {
    for (const l of lines) { if (my !== lineSeq) return; await window.Native.speak(sayAs(l.t), lang.speechLang, rate, false, l.v); if (my !== lineSeq) return; await new Promise(r => setTimeout(r, 350)); }
    return;
  }
  const ss = speechSynthesis; webSay++; ss.cancel();
  await new Promise(r => setTimeout(r, 60));
  if (my !== lineSeq) return;
  const local = voices.filter(v => v.localService), vs = local.length ? local : voices;
  for (const l of lines) {
    const u = new SpeechSynthesisUtterance(sayAs(l.t));
    u.lang = lang.speechLang; u.rate = rate; u.pitch = l.v ? 1.15 : 0.9;
    if (vs.length) u.voice = vs[l.v % vs.length];
    ss.speak(u);
  }
}
function hush() { lineSeq++; webSay++; if (NATIVE) window.Native.stop(); else if ('speechSynthesis' in window) speechSynthesis.cancel(); }
// 듣기 문제가 화면에 뜨면 버튼을 누르지 않아도 바로 들려줍니다 (화면이 그려진 직후)
const AUTO_SAY_MS = 60;
const autoSay = (text, rate, vary) => setTimeout(() => speak(text, rate, vary), AUTO_SAY_MS);
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const hasListen = () => (NATIVE ? window.Native.hasSTT : !!SR);
const canListen = () => hasListen() && state.settings.speaking;
// 음성 인식 한 번: 들린 말 후보 목록을 돌려줍니다
function listenOnce(onStart) {
  if (NATIVE) { onStart(); return window.Native.listen(lang.speechLang); }
  return new Promise((resolve, reject) => {
    const rec = new SR(); rec.lang = lang.speechLang; rec.interimResults = false; rec.maxAlternatives = 5;
    let got = false;
    rec.onresult = ev => { got = true; resolve([...ev.results[0]].map(a => a.transcript)); };
    rec.onerror = ev => reject(new Error(ev.error || 'error'));
    rec.onend = () => { if (!got) resolve([]); };
    listenOnce.current = rec;
    rec.start(); onStart();
  });
}
function stopListening() {
  if (NATIVE) window.Native.stopListening();
  else try { listenOnce.current && listenOnce.current.abort(); } catch (e) {}
}

let actx = null;
function sfx(kind) {
  if (!state.settings.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { good: [660, 880], bad: [220, 180], done: [523, 659, 784, 1047] }[kind];
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.09;
      o.type = kind === 'bad' ? 'square' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(kind === 'bad' ? 0.05 : 0.15, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.2);
    });
  } catch (e) {}
  if (navigator.vibrate) navigator.vibrate(kind === 'bad' ? [40, 40, 40] : 15);
}

/* ================= 유틸 ================= */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const pick = a => a[Math.floor(Math.random() * a.length)];
// screen: 화면 이름. 보던 화면을 다시 그리는 것이면(설정을 바꿨을 때, 뒤에서 동기화가 끝났을 때) 보던 자리에 그대로 두고 true를 돌려줍니다.
// 다른 화면이거나 이름이 없으면 맨 위부터 보여 줍니다
let screenNow = '';
function render(html, screen = '') {
  const keep = !!screen && screen === screenNow, y = window.scrollY;
  const x = keep ? $app.querySelector('.level-tabs')?.scrollLeft : 0;  // 옆으로 미는 급수 버튼
  $app.innerHTML = html; screenNow = screen;
  window.scrollTo(0, keep ? y : 0);
  if (x) $app.querySelector('.level-tabs')?.scrollTo(x, 0);
  return keep;
}
function on(sel, ev, fn) { $app.querySelectorAll(sel).forEach(el => el.addEventListener(ev, fn)); }
function bindSpeak(root = $app) {
  root.querySelectorAll('[data-say]').forEach(el => el.addEventListener('click', e => { e.stopPropagation(); speak(el.dataset.say); }));
}

/* 병음: 성조 표시 다루기 */
const TONES = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
const MARKED = {};
for (const [base, marks] of Object.entries(TONES)) [...marks].forEach((m, i) => { MARKED[m] = { base, tone: i + 1 }; });
function toneVariants(reading) {
  const chars = [...reading];
  const pos = chars.map((c, i) => (MARKED[c.toLowerCase()] ? i : -1)).filter(i => i >= 0);
  const out = new Set();
  if (!pos.length) return [];
  for (let tries = 0; tries < 60 && out.size < 4; tries++) {
    const c2 = chars.slice();
    const n = pos.length > 1 && Math.random() < 0.4 ? 2 : 1;
    shuffle(pos).slice(0, n).forEach(p => {
      const lower = c2[p].toLowerCase(), { base, tone } = MARKED[lower];
      let t; do { t = 1 + Math.floor(Math.random() * 4); } while (t === tone);
      const m = TONES[base][t - 1];
      c2[p] = c2[p] === lower ? m : m.toUpperCase();
    });
    const v = c2.join('');
    if (v !== reading) out.add(v);
  }
  // 한 음절이면 성조가 넷뿐이라 다섯째 보기는 경성(기호 없음)
  if (out.size < 4 && pos.length === 1) out.add(chars.map((c, i) => (i === pos[0] ? MARKED[c.toLowerCase()].base : c)).join(''));
  return [...out];
}
// "nǐ hǎo" → { letters: "nihao", tones: "33" }
function pinyinParts(s) {
  let letters = '', tones = '';
  for (const ch of s.toLowerCase().normalize('NFC')) {
    if (MARKED[ch]) { letters += MARKED[ch].base === 'ü' ? 'v' : MARKED[ch].base; tones += MARKED[ch].tone; }
    else if (/[1-5]/.test(ch)) { if (ch !== '5') tones += ch; }
    else if (ch === 'ü') letters += 'v';
    else if (/[a-z]/.test(ch)) letters += ch;
  }
  return { letters, tones };
}
// 음절 뒤 숫자(1~4)를 성조 기호로, 5와 0은 경성이라 숫자만 지웁니다. v는 ü로.
// 기호 위치: a나 e가 있으면 거기, ou면 o, 아니면 마지막 모음
function numberToMarks(text) {
  return text.replace(/([a-zA-ZüÜ:]*?)([aeiouvüAEIOUVÜ][a-zA-ZüÜ:]*)([0-5])/g, (m, head, rest, d) => {
    let syl = (head + rest).replace(/v|u:/g, 'ü').replace(/V|U:/g, 'Ü');
    const tone = Number(d);
    if (tone === 0 || tone === 5) return syl;
    const low = syl.toLowerCase();
    let at = low.search(/[ae]/);
    if (at < 0) at = low.indexOf('ou');
    if (at < 0) { for (let i = low.length - 1; i >= 0; i--) if ('iouü'.includes(low[i])) { at = i; break; } }
    if (at < 0) return m;
    const ch = syl[at], base = ch.toLowerCase(), marks = TONES[base];
    if (!marks) return m;
    let mk = marks[tone - 1];
    if (ch !== base) mk = mk.toUpperCase();
    return syl.slice(0, at) + mk + syl.slice(at + 1);
  });
}
// 정답이면 'exact' / 성조 없이 철자만 맞으면 'toneless' / 틀리면 false
function checkPinyin(input, answer) {
  const a = pinyinParts(answer), b = pinyinParts(input);
  const same = b.letters === a.letters || b.letters === a.letters.replace(/v/g, 'u');
  if (!same) return false;
  if (!b.tones) return 'toneless';
  return b.tones === a.tones ? 'exact' : false;
}

/* 일본어: 로마자로 친 것을 히라가나로 (taberu → たべる, kyou → きょう, kitte → きって, nn·n' → ん, - → ー) */
const KANA_TABLE = (() => {
  const t = {}, V = 'aiueo';
  const rows = { '': 'あいうえお', k: 'かきくけこ', g: 'がぎぐげご', s: 'さしすせそ', z: 'ざじずぜぞ', t: 'たちつてと', d: 'だぢづでど', n: 'なにぬねの', h: 'はひふへほ', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ', m: 'まみむめも', r: 'らりるれろ' };
  for (const [c, ks] of Object.entries(rows)) [...ks].forEach((k, i) => { t[c + V[i]] = k; });
  Object.assign(t, { ya: 'や', yu: 'ゆ', yo: 'よ', wa: 'わ', wo: 'を', we: 'うぇ', wi: 'うぃ', shi: 'し', chi: 'ち', tsu: 'つ', fu: 'ふ', ji: 'じ', fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ', ti: 'てぃ', di: 'でぃ', je: 'じぇ', she: 'しぇ', che: 'ちぇ', xtsu: 'っ', ltsu: 'っ', xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', '-': 'ー' });
  const yo = { k: 'き', g: 'ぎ', n: 'に', h: 'ひ', b: 'び', p: 'ぴ', m: 'み', r: 'り', s: 'し', z: 'じ', t: 'ち', d: 'ぢ' };
  for (const [c, k] of Object.entries(yo)) { t[c + 'ya'] = k + 'ゃ'; t[c + 'yu'] = k + 'ゅ'; t[c + 'yo'] = k + 'ょ'; }
  for (const [c, k] of [['sh', 'し'], ['ch', 'ち'], ['j', 'じ']]) { t[c + 'a'] = k + 'ゃ'; t[c + 'u'] = k + 'ゅ'; t[c + 'o'] = k + 'ょ'; }
  return t;
})();
// final: 끝의 n 도 ん 으로 (확인 버튼을 눌렀을 때)
function romajiToKana(text, final = false) {
  const s = text.toLowerCase();
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i], n1 = s[i + 1];
    if (!/[a-z\-']/.test(c)) { out += text[i]; i++; continue; }
    if (c === 'n') {
      if (n1 === "'") { out += 'ん'; i += 2; continue; }
      if (n1 === 'n') {
        const n2 = s[i + 2];
        if (!n2 && !final) { out += text.slice(i); break; }  // 아직 치는 중 (konn → 다음 글자를 봐야 앎)
        if (n2 && /[aiueoy]/.test(n2)) { out += 'ん'; i++; continue; }  // konnichi → こん + にち
        out += 'ん'; i += 2; continue;
      }
      if (n1 && /[^aiueoy]/.test(n1) && /[a-z]/.test(n1)) { out += 'ん'; i++; continue; }
      if (!n1 && final) { out += 'ん'; i++; continue; }
    }
    if (c === n1 && /[bcdfghjkmprstvwz]/.test(c)) { out += 'っ'; i++; continue; }
    let hit = null;
    for (let len = 4; len >= 1; len--) { const k = s.slice(i, i + len); if (KANA_TABLE[k]) { hit = k; break; } }
    if (hit) { out += KANA_TABLE[hit]; i += hit.length; continue; }
    out += text[i]; i++;
  }
  return out;
}
const toHira = s => s.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
const showReading = w => !!w.reading && w.reading !== w.word;
// 직접 쓰는 문제에서 맞춰야 하는 답 (중국어·일본어: 읽기 / 알파벳 언어: 단어 철자)
const typedTarget = w => (lang.typing === 'spelling' || lang.typing === 'hangul' ? w.word : w.reading);
/* 직접 쓴 답 채점: { ok, note }. 편하게 친 입력도 최대한 받아 줍니다. */
function checkTyped(input, w) {
  if (lang.typing === 'pinyin') {
    const r = checkPinyin(input, w.reading);
    return { ok: !!r, note: r === 'toneless' ? tr('철자는 맞아요! 성조까지 쓰면 더 좋아요.') : '' };
  }
  if (lang.typing === 'kana') {
    const clean = t => toHira(t).replace(/[\s。、！？!?.,]/g, '');
    const got = clean(romajiToKana(input, true));
    return { ok: got === clean(w.reading) || got === clean(w.word), note: '' };
  }
  if (lang.typing === 'hangul') {
    const clean = t => t.normalize('NFC').toLowerCase().replace(/[\s\p{P}]/gu, '');
    const got = clean(input);
    return { ok: !!got && (got === clean(w.word) || got === clean(w.reading)), note: '' };
  }
  const clean = t => t.toLowerCase().normalize('NFC').replace(/’/g, "'").replace(/[.,!?¿¡;:]/g, '').replace(/\s+/g, ' ').trim();
  const fold = t => clean(t).normalize('NFD').replace(/\p{M}/gu, '').replace(/ß/g, 'ss').replace(/['-]/g, '');
  const umlaut = t => clean(t).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  const a = clean(input);
  if (!a) return { ok: false, note: '' };
  if (a === clean(w.word)) return { ok: true, note: '' };
  if (umlaut(w.word) === a) return { ok: true, note: '' };
  if (fold(w.word) === fold(input)) return { ok: true, note: tr('철자는 맞아요! 악센트까지: {w}', { w: w.word }) };
  if (w.core !== w.word && (a === clean(w.core) || fold(w.core) === fold(input) || umlaut(w.core) === a)) return { ok: true, note: tr('관사까지 같이 외우면 좋아요: {w}', { w: w.word }) };
  return { ok: false, note: '' };
}
// 알파벳 언어의 "한국어 → 쓰기" 힌트: 단어마다 첫 글자만 (der Hund → d__ H___)
// 한국어 힌트: 글자마다 첫소리만 (학교 → ㅎㄱ)
const choseongHint = word => [...word].map(ch => (isHangul(ch) ? koSplit(ch)[0] : ch)).join('');
const spellingHint = word => word.split(' ').map(x => [...x].map((ch, i) => (i === 0 || !/\p{L}/u.test(ch) ? ch : '_')).join('')).join('  ');

/* 문장을 단어 타일로 나누기
   알파벳 언어는 띄어쓰기, 일본어는 데이터에서 띄어 쓴 곳, 중국어는 아는 단어 중 가장 긴 것부터 맞추기 */
const PUNCT_RE = /[，。！？、,.!?¿¡;:«»“”"「」『』（）()…・]/g;
function tokenize(sentence) {
  if (lang.spaced) return sentence.replace(PUNCT_RE, ' ').split(/\s+/).filter(Boolean);
  if (segMap.has(sentence)) return segMap.get(sentence);
  const s = sentence.replace(PUNCT_RE, '').replace(/\s/g, '');
  const out = []; let i = 0;
  while (i < s.length) {
    let len = Math.min(5, s.length - i);
    for (; len > 1; len--) if (lexicon.has(s.slice(i, i + len))) break;
    out.push(s.slice(i, i + len)); i += len;
  }
  return out;
}
const stripPunct = s => tokenize(s).join(lang.spaced ? ' ' : '');
// 한국어 어절 → 단어 (학교에서 → 학교, 더워요 → 덥다). 여럿이면 지금 배우는 단어, 똑같은 꼴, 가장 긴 단어 순서로
// 한 글자 단어(가다·이·새…)에 조사나 어미가 붙은 것처럼 보이지만 다른 말인 것
const KO_LOOKALIKE = /^(가지|가져|간은|감시|개인|남은|날려|내려|독일|돌려|들려|뜨거|별로|벌려|사랑|사실|새로|서서|설거지|시어|아시아|업데이트|오지만|웃기|이야기|자기|자라|자세|자신|잠가|절도|젊은이|지나|지지|차가|찢어졌|피자|풀[이은을]|풀려|한가|하나|길러|알이|쌀|쓰러|없어[졌지]|오세요라고|열려)/;
let koIndex = null;
function koLookup(tok, me) {
  if (!koIndex) {
    koIndex = new Map();
    for (const w of words) if (!w.word.includes(' ')) for (const k of koKeys(w)) { if (!koIndex.has(k)) koIndex.set(k, []); koIndex.get(k).push(w); }
  }
  let best = null, score = 0;
  const other = KO_LOOKALIKE.test(tok);
  for (const w of koIndex.get(koKey(tok[0])) || []) {
    if (!koHit(tok, w) || (other && w.ko.last.replace(/다$/, '').length === 1)) continue;
    const sc = (me && w.id === me.id ? 100 : 0) + (w.word === tok || w.ko.irr.includes(tok) ? 50 : 0) + w.ko.last.replace(/다$/, '').length;
    if (sc > score) { best = w; score = sc; }
  }
  return best;
}
/* 도움말 낱말: 단어 목록에 없는 조사·관사·대명사와 모양이 크게 바뀌는 말. 문장 속 아무 말이나 눌러도 뜻이 나오게 합니다.
   "a b = 뜻 | English"  a, b 는 뜻이 같은 말 (한자·가나는 "글자[읽기]"). 뜻은 한국어와 영어만 있고, 다른 화면 언어에서는 영어로 보입니다.
   "go < went gone"  went, gone 은 단어 목록의 go 를 보여 줍니다. */
const GLOSS_TEXT = {
  en: `the = 그 (이미 아는 것 앞) | the
a an = 하나의, 어떤 | a, an
be is am are was were been being 's 're 'm = ~이다, 있다 (be) | to be
to = ~에게, ~로; (동사 앞) ~하는 것 | to
of = ~의 | of
this these = 이것, 이 | this, these
time times = 시간, 때; ~번 | time
live lives lived living = 살다; 생활 | to live
night nights = 밤 | night
tonight = 오늘 밤 | tonight
baby babies = 아기 | baby
well = 잘 | well
home = 집, 집으로 | home
great = 아주 좋은, 훌륭한 | great
nice = 좋은, 친절한 | nice
food = 음식 | food
next = 다음의 | next
man men = 남자 | man
way = 길; 방법 | way
end ends ended = 끝나다; 끝 | end
world = 세계 | world
everything = 모든 것 | everything
something = 무언가 | something
anything = 무엇이든, 아무것도 | anything
anyone = 누구든, 아무도 | anyone
place places = 장소 | place
part parts = 부분 | part
body = 몸 | body
parents parent = 부모 | parent
grandma grandmother = 할머니 | grandmother
grandpa grandfather = 할아버지 | grandfather
mom = 엄마 | mom
dad = 아빠 | dad
front = 앞 | front
line = 줄, 선 | line
point = 점, 요점 | point
second = 두 번째; 초 | second
used = 사용된, 중고의; (used to) ~하곤 했다 | used
ready = 준비된 | ready
clear = 분명한, 맑은 | clear
pretty = 예쁜; 꽤 | pretty
dark = 어두운 | dark
fun = 재미있는, 재미 | fun
hate hates = 몹시 싫어하다 | to hate
talk talks talked = 이야기하다 | to talk
try tried tries trying = 해 보다, 노력하다 | to try
care = 돌봄, 신경 쓰다 | care
hit = 치다, 때리다 | to hit
photo photos = 사진 | photo
english = 영어 | English
korea = 한국 | Korea
that those = 저것, 그; ~라는 것 | that, those
have has had having 've = 가지고 있다; ~한 적 있다 | to have
at = ~에(서) (한 지점·시각) | at
for = ~을 위해; ~동안 | for
with = ~와 함께, ~을 가지고 | with
without = ~ 없이 | without
from = ~에서부터 | from
by = ~옆에; ~까지; ~에 의해 | by
into = ~ 안으로 | into
through = ~을 통해서 | through
against = ~에 반대하여, ~에 기대어 | against
as = ~처럼, ~로서; ~할 때 | as
than = ~보다 | than
about = ~에 대해; 약 | about
around = 주위에; 약 | around
over = ~ 위로; 끝난 | over
off = 떨어져, 꺼진 | off
out = 밖으로 | out
up = 위로 | up
down = 아래로 | down
away = 멀리, 떨어져 | away
not = ~않다 | not
i = 나는 | I
me = 나를, 나에게 | me
my = 나의 | my
mine = 나의 것 | mine
you = 너, 당신 | you
your yours = 너의, 당신의 | your
he = 그는 | he
him = 그를 | him
his = 그의 | his
she = 그녀는 | she
her hers = 그녀의, 그녀를 | her
it = 그것 | it
its = 그것의 | its
we = 우리는 | we
us = 우리를, 우리에게 | us
our ours = 우리의 | our
they = 그들은 | they
them = 그들을 | them
their theirs = 그들의 | their
there = 거기; (there is) ~이 있다 | there
it's = 그것은 ~이다 (it is) | it is
that's = 그것은 ~이다 (that is) | that is
there's = ~이 있다 (there is) | there is
what's = 무엇이 ~이니 (what is) | what is
he's = 그는 ~이다 (he is) | he is, he has
she's = 그녀는 ~이다 (she is) | she is, she has
i'm = 나는 ~이다 (I am) | I am
we're = 우리는 ~이다 (we are) | we are
you're = 너는 ~이다 (you are) | you are
they're = 그들은 ~이다 (they are) | they are
i'll we'll you'll he'll she'll it'll they'll = ~할 것이다 (will) | will
i'd we'd you'd he'd she'd they'd = ~하고 싶다, ~할 텐데 (would) | would, had
i've we've you've they've = ~한 적 있다, ~했다 (have) | have
let's = ~하자 | let us
don't doesn't = ~하지 않다 | do not
didn't = ~하지 않았다 | did not
isn't aren't = ~이 아니다 | is not, are not
wasn't weren't = ~이 아니었다 | was not, were not
can't cannot = ~할 수 없다 | can not
couldn't = ~할 수 없었다 | could not
won't = ~하지 않을 것이다 | will not
wouldn't = ~하지 않을 것이다 | would not
shouldn't = ~하면 안 된다 | should not
haven't hasn't hadn't = ~하지 않았다 | have not
do does did doing done = 하다; (질문·부정을 만드는 말) | to do
will shall = ~할 것이다 | will
would = ~할 텐데, ~하고 싶다 | would
can = ~할 수 있다 | can
could = ~할 수 있었다; ~해 주시겠어요 | could
may might = ~일지도 모른다; ~해도 된다 | may, might
must = ~해야 한다 | must
should = ~하는 게 좋다 | should
another = 또 하나의, 다른 | another
other others = 다른 | other
any = 어떤 ~도, 조금이라도 | any
each = 각각의 | each
just = 방금; 그냥 | just
even = ~조차, 심지어 | even
own = 자기 자신의 | own
people = 사람들 | people
children = 아이들 | children
got get gets getting gotten = 얻다, 받다; ~하게 되다 | to get
make < made making
buy < bought
find < found
go < went gone goes going
come < came coming
see < saw seen
take < took taken taking
break < broke broken
give < gave given giving
win < won winning
fall < fell fallen
eat < ate eaten
forget < forgot forgotten
send < sent
begin < began begun
catch < caught
write < wrote written writing
meet < met
pay < paid
hear < heard
sell < sold
wear < wore worn
steal < stole stolen
sit < sat sitting
drive < drove driven driving
spend < spent
build < built
hide < hid hidden
grow < grew grown
say < said
sing < sang sung
fly < flew flown flies
tooth < teeth
woman < women
foot < feet
good < better best
bad < worse worst
leave < left leaves
keep < kept
sleep < slept
know < knew known
think < thought
tell < told
lose < lost losing
drink < drank drunk
speak < spoke spoken
read < read
run < ran running
swim < swam swum
teach < taught
bring < brought
feel < felt
stand < stood
hold < held
choose < chose chosen
ride < rode ridden
draw < drew drawn
throw < threw thrown
wake < woke woken
fight < fought
shake < shook shaken
freeze < froze frozen
lend < lent
lead < led
understand < understood
become < became
rise < rose risen
sink < sank sunk
hang < hung
bite < bit bitten
shoot < shot
stick < stuck
mean < meant
lie < lay lain lying
die < dying
child < kids`,
  fr: `plaît = 마음에 들다; (s'il te/vous plaît) 부탁해요 | pleases; please
besoin = 필요 (avoir besoin de) | need
mal = 아픔; 나쁘게 | pain; badly
monde = 세계; (tout le monde) 모두 | world
vite = 빨리 | quickly
près = 가까이 | near
fort forte = 강한; 세게 | strong
là = 거기 | there
gens = 사람들 | people
moins = 덜 | less
aussi = ~도, 또한 | also
haut haute = 높은 | high
bas basse = 낮은 | low
habiter habite habitent = 살다 | to live
bébé = 아기 | baby
homme hommes = 남자, 사람 | man
côté = 옆, 쪽 | side
chose choses = 것, 일 | thing
fois = ~번 | times
le la les l' = 그 (정관사); 그것을 | the; it, them
un une = 하나의, 어떤 | a, an
des = 몇몇의; ~의 | some; of the
du = ~의; 약간의 (de + le) | of the; some
de d' = ~의, ~로부터 | of, from
au aux = ~에 (à + le/les) | to the, at the
à = ~에, ~에게 | to, at
en = ~에, ~로; 그것을 | in; of it
y = 거기에 | there
est es suis sommes êtes sont était étais étaient étions sera serai soit sois soyez été être = ~이다, 있다 (être) | to be
ai as a avons avez ont avait avais avaient eu aura aurai aie ait avoir = 가지고 있다; ~했다 (avoir) | to have
ce cet cette c' = 이, 그; 이것은 | this, that; it
ces = 이, 그 (여러 개) | these, those
ça cela = 그것 | that, it
que qu' = ~라는 것; 무엇; ~보다 | that; what; than
qui = 누구; ~하는 | who
ne n' = (pas 등과 함께) ~않다 | not
pas = ~않다 | not
plus = 더; 더 이상 (~않다) | more; no more
faut = ~해야 한다 (falloir) | it is necessary
je j' = 나는 | I
me m' = 나를, 나에게 | me
moi = 나 (강조) | me
tu = 너는 | you
te t' = 너를, 너에게 | you
toi = 너 (강조) | you
il = 그는, 그것은 | he, it
elle = 그녀는, 그것은 | she, it
on = 우리는, 사람들은 | we, one
nous = 우리 | we, us
vous = 당신, 여러분 | you
ils elles = 그들은 | they
lui = 그에게, 그녀에게; 그 | him, her
leur leurs = 그들의; 그들에게 | their; to them
se s' = 자기 자신을; (s'il) 만약 | oneself; if
soi = 자기 자신 | oneself
mon ma mes = 나의 | my
ton ta tes = 너의 | your
son sa ses = 그의, 그녀의 | his, her
notre nos = 우리의 | our
votre vos = 당신의 | your
pour = ~을 위해 | for
par = ~으로, ~에 의해; ~마다 | by; per
avec = ~와 함께 | with
sans = ~ 없이 | without
sur = ~ 위에 | on
sous = ~ 아래에 | under
dans = ~ 안에 | in
chez = ~의 집에 | at someone's place
contre = ~에 반대하여 | against
depuis = ~부터 (지금까지) | since
et = 그리고 | and
ou = 또는 | or
mais = 하지만 | but
si = 만약; 그렇게 | if; so
comme = ~처럼 | like, as
quel quelle quels quelles = 어떤, 무슨 | which, what
tout toute tous toutes = 모든, 전부 | all
chaque = 각각의, ~마다 | each
autre autres = 다른 | other
bien = 잘 | well
mieux = 더 잘 | better
peu = 조금 | little
voici voilà = 여기 ~이 있다 | here is
an ans = 년, 살 | year
aller < va vais vas vont allons allez allé allée ira irai aille
faire < fait fais font faisons faites faisait fera faite
vouloir < veux veut veulent voulons voulez voudrais voudrait voulu voulais voulait
pouvoir < peux peut peuvent pouvons pouvez pourrais pourrait pu pouvait
devoir < dois doit doivent devons devez dû devrais
savoir < sais sait savent savons savez su sache
voir < vois voit voient voyons voyez vu vue
prendre < prends prend prennent prenons prenez pris prise
apprendre < apprends apprend apprennent appris
comprendre < comprends comprend comprennent compris
mettre < mets met mettent mettons mettez mis mise
venir < viens vient viennent venons venez venu venue
tenir < tiens tient tenez tenu
devenir < deviens devient devenu devenue
revenir < reviens revient revenu
dire < dis dit disent dites
lire < lis lit lisent lu lue
écrire < écris écrit écrivent écrite
boire < bois boit boivent buvons bu
dormir < dors dort dorment dormi
sortir < sors sort sortent sorti
partir < pars part partent partez parti partie
sentir < sens sent sentent senti
servir < sers sert servent
vivre < vis vit vivent vécu
croire < crois croit croient cru
connaître < connais connaît connaissent connu connue
ouvrir < ouvre ouvres ouvrez ouvert ouverte
offrir < offre offert
recevoir < reçois reçoit reçu
plaire < plaît plu
pleuvoir < pleut plu
naître < né née
mourir < meurt mort morte
perdre < perd perds perdu perdue
beau < belle bel belles beaux
nouveau < nouvel nouvelle nouvelles nouveaux
vieux < vieille vieil vieilles
bon < bonne bonnes bons meilleur meilleure
blanc < blanche blanches
long < longue longues
sec < sèche
frais < fraîche
gros < grosse
faux < fausse
cher < chère chères
œil < yeux`,
  de: `können kann kannst könnt konnte konnten könnte könnten gekonnt = ~할 수 있다 (können) | can
müssen muss musst müsst musste mussten = ~해야 한다 (müssen) | must
wollen will willst wollte wollten wollt = ~하고 싶다, 원하다 (wollen) | to want
sollen soll sollst sollte sollten = ~해야 한다, ~하라고 한다 (sollen) | should
dürfen darf darfst dürft durfte = ~해도 된다 (dürfen) | may
brauchen brauche braucht brauchst = 필요하다 | to need
stehen steht stehe stehst stand = 서 있다, 있다 | to stand
liegen liegt liege lag = 누워 있다, 놓여 있다 | to lie
wohnen wohne wohnt wohnst = 살다 | to live
dauern dauert dauerte = (시간이) 걸리다 | to last
beginnen beginnt begann = 시작하다 | to begin
gehört = 들었다; ~의 것이다 | heard; belongs to
tun tut = 하다; (weh tun) 아프다 | to do
weh = 아픈 | painful
fehlt fehlen = 없다, 모자라다 | to be missing
kaputt = 고장 난 | broken
hoch = 높은 | high
stark = 강한 | strong
baby = 아기 | baby
oma = 할머니 | grandma
opa = 할아버지 | grandpa
leute = 사람들 | people
seite seiten = 쪽, 면; 옆 | page, side
vorbei = 지나간, 끝난 | over, past
wieder = 다시 | again
gerade = 지금 막 | just now
zurück = 뒤로, 돌아 | back
wenig = 적은 | little
welt = 세계 | world
vorsicht = 조심 | caution
toll = 멋진 | great
der die das den dem des = 그 (정관사) | the
ein eine einen einem einer eines = 하나의, 어떤 | a, an
kein keine keinen keinem keiner = ~이 없는, 아닌 | no, not a
ist sind bin bist war waren warst wart sei seid gewesen wäre sein = ~이다, 있다 (sein) | to be
hat habe haben hast habt hatte hatten gehabt hätte hätten = 가지고 있다; ~했다 (haben) | to have
wird werde werden wirst wurde wurden worden würde würden geworden = ~이 되다; ~할 것이다 (werden) | to become; will
nicht = ~않다 | not
ich = 나는 | I
mich = 나를 | me
mir = 나에게 | to me
du = 너는 | you
dich = 너를 | you
dir = 너에게 | to you
er = 그는 | he
ihn = 그를 | him
ihm = 그에게 | to him
sie = 그녀는, 그들은; (Sie) 당신 | she, they; you
es = 그것 | it
wir = 우리는 | we
uns = 우리를, 우리에게 | us
ihr ihre ihren ihrem ihrer = 그녀의, 그들의; 너희; (Ihr) 당신의 | her, their; your
euch euer eure = 너희를, 너희의 | you, your
sich = 자기 자신을 | oneself
man = 사람들은 (일반적으로) | one, people
mein meine meinen meinem meiner = 나의 | my
dein deine deinen deinem deiner = 너의 | your
seine seinen seinem seiner = 그의 | his
unser unsere unseren unserem unserer = 우리의 | our
dieser diese dieses diesen diesem = 이 | this, these
jeder jede jedes jeden jedem = 모든, ~마다 | every
alle alles allen = 모든, 전부 | all
andere anderen anderer anderes = 다른 | other
viele vielen viel = 많은 | many, much
welche welcher welches welchen = 어느, 어떤 | which
im = ~ 안에 (in + dem) | in the
ins = ~ 안으로 (in + das) | into the
in = ~ 안에 | in
am = ~에 (an + dem) | at the, on the
ans = ~에 (an + das) | to the
an = ~에, ~ 옆에 | at, on
aufs = ~ 위로 (auf + das) | onto the
auf = ~ 위에 | on
zu = ~로, ~에게; 너무 | to; too
zum zur = ~로, ~에 (zu + dem/der) | to the
vom = ~로부터 (von + dem) | from the
von = ~의, ~로부터 | of, from
beim = ~할 때, ~에서 (bei + dem) | at the, while
bei = ~ 곁에, ~에서 | at, near
mit = ~와 함께, ~을 타고 | with, by
für = ~을 위해 | for
um = ~시에; ~ 주위에 | at; around
aus = ~에서 (밖으로) | out of, from
nach = ~ 후에; ~로 | after; to
über = ~ 위로; ~에 대해 | over; about
gegen = ~에 반대하여, ~쯤 | against
durch = ~을 통해서 | through
ohne = ~ 없이 | without
seit = ~부터 (지금까지) | since
bis = ~까지 | until
als = ~했을 때; ~보다 | when; than
und = 그리고 | and
oder = 또는 | or
aber = 하지만 | but
dass = ~라는 것 | that
wenn = ~하면, ~할 때 | if, when
weil = ~때문에 | because
ab = ~부터; (동사에 붙어) 떨어져 | from; off
weg = 멀리, 없어진 | away, gone
auch = ~도, 또한 | also
so = 그렇게 | so
da = 거기; ~이니까 | there; since
etwas = 무언가, 조금 | something
gern gerne = 즐겨, 기꺼이 | gladly
mal = 번; 한번 | time(s); once
mögen < mag magst möchte möchten möchtest
wissen < weiß weißt wusste gewusst
geben < gibt gibst gib gab gaben gegeben
nehmen < nimmt nimmst nimm nahm genommen
essen < isst iss aß gegessen
lesen < liest lies las gelesen
sehen < sieht siehst sah sahen gesehen
sprechen < spricht sprichst sprach gesprochen
helfen < hilft hilfst hilf half geholfen
treffen < trifft traf getroffen
fahren < fährt fährst fuhr gefahren
schlafen < schläft schläfst schlief geschlafen
laufen < läuft läufst lief gelaufen
tragen < trägt trägst trug getragen
fallen < fällt fiel gefallen
gefallen < gefällt gefiel
halten < hält hältst hielt gehalten
lassen < lässt lass ließ gelassen
waschen < wäscht wasch gewaschen
gehen < ging gingen gegangen geh
kommen < kam kamen gekommen komm
bekommen < bekam bekamen
finden < fand fanden gefunden
beginnen < begann begonnen
verlieren < verlor verloren
gewinnen < gewann gewonnen
trinken < trank getrunken
schreiben < schrieb geschrieben
bleiben < blieb geblieben
stehen < stand gestanden
verstehen < verstand verstanden
sitzen < saß gesessen
liegen < lag gelegen
bringen < brachte gebracht
denken < dachte gedacht
tun < tut tat getan
ziehen < zog gezogen
fliegen < flog geflogen
steigen < stieg gestiegen
stehlen < stahl gestohlen
schwimmen < schwamm geschwommen
singen < sang gesungen
schließen < schloss geschlossen
fressen < frisst fraß
wachsen < wächst wuchs gewachsen
sterben < stirbt starb gestorben
brechen < bricht brach gebrochen
vergessen < vergisst vergiss vergaß
gut < besser beste besten bessere
viel < mehr meisten
gern < lieber
hoch < höher hohe hohen hoher
groß < größer größte
Kind < Kinder Kindern
Haus < Häuser hause`,
  es: `favor = 부탁; (por favor) 부탁해요 | favor; please
vivir vive vivo viven vivimos vives vivía = 살다 | to live
vida = 삶, 생명 | life
durar duró dura = (시간이) 이어지다 | to last
encanta encantan = 아주 좋아하다 | to love
largo larga largos largas = 긴 | long
primer primero primera = 첫 번째 | first
último última = 마지막 | last
vez veces = ~번 | time(s)
hombre hombres = 남자 | man
despacio = 천천히 | slowly
mismo misma = 같은 | same
lado = 옆, 쪽 | side
mundo = 세계; (todo el mundo) 모두 | world
junto juntos = 함께 | together
cualquier = 어떤 ~든 | any
el la los las = 그 (정관사); 그것을 | the; it, them
un una unos unas = 하나의, 어떤 | a, an
lo = 그것을; ~것 | it; the thing
de = ~의, ~로부터 | of, from
del = ~의 (de + el) | of the
al = ~에게, ~로 (a + el) | to the
a = ~에게, ~로 | to
gente = 사람들 | people
papá = 아빠 | dad
mamá = 엄마 | mom
sala = 방, 거실 | room
en = ~에, ~ 안에 | in, on
con = ~와 함께, ~을 가지고 | with
sin = ~ 없이 | without
por = ~때문에, ~을 통해 | for, by
para = ~을 위해 | for, in order to
desde = ~부터 | from, since
hasta = ~까지 | until
entre = ~ 사이에 | between
contra = ~에 반대하여 | against
sobre = ~ 위에, ~에 대해 | on, about
tras = ~ 뒤에, ~ 후에 | after
es soy eres son somos sea seas era eran fui sido ser = ~이다 (ser) | to be
fue fueron = ~였다; 갔다 (ser·ir) | was; went
está estoy estás están estamos estaba estaban estuvo esté estar = (어디에·어떤 상태로) 있다 (estar) | to be (place, state)
hay había hubo haya = ~이 있다 (haber) | there is, there are
ha he has han hemos haber = ~했다 (haber) | have (done)
que = ~라는 것; ~하는; ~보다 | that; which; than
qué = 무엇, 무슨 | what
me = 나를, 나에게 | me
mí = 나 (전치사 뒤) | me
yo = 나는 | I
tú = 너는 | you
te = 너를, 너에게 | you
ti = 너 (전치사 뒤) | you
él = 그는 | he
ella = 그녀는 | she
usted ustedes = 당신, 여러분 | you
nosotros = 우리는 | we
nos = 우리를, 우리에게 | us
ellos ellas = 그들은 | they
se = 자기 자신을; 그에게 | oneself; to him/her
le les = 그에게, 당신에게 | to him/her/you
mi mis = 나의 | my
tu tus = 너의 | your
su sus = 그의, 그녀의, 당신의 | his, her, your
nuestro nuestra nuestros nuestras = 우리의 | our
este esta estos estas esto = 이, 이것 | this, these
ese esa esos esas eso = 그, 그것 | that, those
todo toda todos todas = 모든, 전부 | all
cada = 각각의, ~마다 | each
otro otra otros otras = 다른, 또 하나의 | other, another
mucho mucha muchos muchas = 많은 | much, many
algún alguna algunos algunas = 어떤, 몇몇의 | some
algo = 무언가 | something
gran = 큰, 훌륭한 | great, big
buen < bueno
bueno < buen buena buenos buenas
malo < mal mala
más = 더 | more
menos = 덜 | less
tan = 그렇게, 아주 | so
bien = 잘 | well
mal = 나쁘게; 아픈 | badly
no = 아니다, ~않다 | no, not
ni = ~도 아니고 | neither, nor
y e = 그리고 | and
o = 또는 | or
pero = 하지만 | but
si = 만약 | if
como = ~처럼 | like, as
cuando = ~할 때 | when
aún = 아직 | still, yet
solo = 오직, 혼자 | only, alone
hace = 한다; ~ 전에; (날씨가) ~하다 | does, makes; ago
tener < tiene tengo tienes tienen tenemos tuvo tuve tenía tendrá ten
querer < quiero quiere quieres quieren queremos quería quiso quisiera
ir < voy va vas van vamos vaya iba ido
poder < puede puedo puedes pueden podemos podía pudo podría puedas
hacer < hago haces hacen hacemos hice hizo hicimos hecho haz haga hará
venir < viene vengo vienes vienen vino ven
decir < dice digo dicen dijo dije dicho di
saber < sé sabe sabes supo
dar < da doy das dan dio di dado dé
ver < veo ve ves vemos vi vio vimos visto
poner < pone pongo pones puso puse puesto pon
salir < sale salgo salen salió sal
traer < trae traigo trajo trajeron
oír < oigo oye oyes oyó
caer < cae cayó caen cayeron
leer < leo lee lees leyó
conocer < conozco conoce
dormir < duerme duermo duermen durmió
morir < muere murió muerto
jugar < juega juego juegan jugamos
romper < roto rota rompió
abrir < abierto abierta abre abrió
escribir < escrito escribe
volver < vuelve vuelvo volvió vuelto vuelven
pedir < pide pido pidió
sentir < siento siente sintió
oler < huele huelen
soler < suele suelen
construir < construye construyeron construyó`,
  ja: `は = ~은/는 | (topic)
が = ~이/가; ~지만 | (subject); but
を = ~을/를 | (object)
に = ~에, ~에게 | to, at, in
へ = ~로, ~에 | to, toward
で = ~에서; ~로 (수단) | at; by, with
と = ~와/과; ~라고 | and, with; that
の = ~의; ~것 | 's, of
も = ~도 | also, too
や = ~이나, ~랑 | and (such as)
か = ~까? (질문) | (question)
ね = ~네요, ~죠? | right?
よ = ~요 (알려 주는 말) | (emphasis)
な = ~한; ~하지 마 | (adjective ending)
から = ~부터; ~때문에 | from; because
まで = ~까지 | until, to
より = ~보다 | than
だけ = ~만 | only
しか = ~밖에 | only, nothing but
ので = ~때문에 | because
のに = ~인데도 | even though
には = ~에는 | in, at (topic)
では = ~에서는; 그럼 | at (topic); then
とは = ~란, ~와는 | with (topic)
ながら = ~하면서 | while
たり = ~하거나 | doing things like
ば = ~하면 | if
ても でも = ~해도, ~라도 | even if
て = ~하고, ~해서 | and (then)
た = ~했다 | (past)
たら = ~하면, ~했더니 | if, when
ない なかった なく なくて = ~않다, 없다 | not
ないで = ~하지 않고; ~하지 마세요 | without doing; don't
なければ = ~하지 않으면 | if not
です = ~입니다 | is, are
でした = ~였습니다 | was, were
だ = ~이다 | is
だった = ~였다 | was
でしょう だろう = ~이겠지요 | probably
ではありません じゃありません じゃない ではない = ~이 아닙니다 | is not
ます = ~합니다 | (polite)
ました = ~했습니다 | (polite past)
ません = ~하지 않습니다 | (polite negative)
ませんでした = ~하지 않았습니다 | did not
ましょう = ~합시다 | let's
ましょうか = ~할까요? | shall we?
ませんか = ~하지 않을래요? | won't you?
たい = ~하고 싶다 | want to
たく = ~하고 싶게 | want to
すぎ すぎます すぎました すぎる = 너무 ~하다 | too much
やすい = ~하기 쉽다 | easy to
にくい = ~하기 어렵다 | hard to
れる られる れます られます れました られました れて られて れた られた = ~되다, ~받다, ~할 수 있다 | is done; can
せて させて せる させる = ~하게 하다 | to make/let do
そう = 그렇게; ~할 것 같다 | so; seems
よう = ~하도록, ~처럼 | so that; like
こと = 것, 일 | thing, matter
もの = 것, 물건 | thing
とき 時 = 때 | when, time
ため = 위해서, 때문에 | for, because of
べき = ~해야 하는 | should
いる います いて いた いました = (사람·동물이) 있다; ~하고 있다 | to be; is doing
いません いない いなかった = 없다; ~하고 있지 않다 | is not
ある あります あって あった ありました あり = (물건이) 있다 | there is
ありません ありませんでした = 없다, 아니다 | there is not
する します して した しました し = 하다 | to do
しません しない しなかった = 하지 않다 | do not
しましょう = 합시다 | let's do
してください = 해 주세요 | please do
くださいませんか = ~해 주시겠어요? | would you?
ください 下さい = 주세요, ~해 주세요 | please (give)
なる なります なって なった なりました なり = ~이 되다 | to become
なりません ならない = ~하면 안 된다, 되지 않다 | must; does not become
できる できます できて できた できました でき = 할 수 있다, 되다 | can, to be able
できません できない = 할 수 없다 | cannot
くる 来る 来ます 来て 来た 来ました きて きます きた きました = 오다 | to come
いく いって いきます いった = 가다; ~해 가다 | to go
しまう しまいました しまった しまって = ~해 버리다 | end up doing
おく おきます おいて = ~해 두다 | to do in advance
みる みます みて みましょう = ~해 보다 | to try
くれる くれます くれました くれて くれた = (나에게) 해 주다 | to do for me
あげる あげます あげました = (남에게) 해 주다 | to do for someone
もらう もらいます もらいました もらって = 받다; ~해 받다 | to receive
いい よい よく よかった = 좋다; 잘, 자주 | good; well, often
この = 이 | this
その = 그 | that
あの = 저 | that (over there)
どの = 어느 | which
これ = 이것 | this
それ = 그것 | that
ここ = 여기 | here
そこ = 거기 | there
お ご = (공손하게 붙이는 말) | (polite prefix)
さん = ~씨 | Mr., Ms.
たち = ~들 | (plural)
人[ひと] = 사람 | person
年[ねん・とし] = 해, 년 | year
月[つき・がつ] = 달, 월 | month, moon
日[ひ・にち] = 날, 일 | day
円[えん] = 엔 | yen
回[かい] = ~번 | times
本[ほん] = 책; ~자루 | book; (long things)
分[ふん・ぶん] = 분; 몫 | minute; part
中[なか・ちゅう] = 안, 가운데 | inside, middle
家[いえ] = 집 | house
今[いま] = 지금 | now
何[なに・なん] = 무엇, 몇 | what
私[わたし] = 나, 저 | I
彼[かれ] = 그 | he
彼女[かのじょ] = 그녀 | she
入れる 入れます 入れました 入れて 入れた = 넣다 | to put in
見せる 見せます 見せました 見せて 見せた = 보여 주다 | to show`,
  zh: `今[jīn] = 지금, 오늘 | now, today
常[cháng] = 자주 | often
头[tóu] = 머리 | head
起[qǐ] = 일어나다 | to rise
母[mǔ] = 어머니 | mother
父[fù] = 아버지 | father
木[mù] = 나무 | wood
星[xīng] = 별 | star
天[tiān] = 날, 하늘 | day, sky
们[men] = ~들 | (plural)
没[méi] = ~않았다, 없다 | not, not have
色[sè] = 색 | color
打[dǎ] = 치다, (전화를) 걸다 | to hit, to call
儿[ér] = 아이; (말끝에 붙는 소리) | child; (ending)
话[huà] = 말 | speech, words
学[xué] = 배우다 | to learn
车[chē] = 차 | car, vehicle
面[miàn] = 면, 국수; 쪽 | noodles; side
饭[fàn] = 밥 | meal, rice
事[shì] = 일 | matter
见[jiàn] = 보다, 만나다 | to see
忘[wàng] = 잊다 | to forget
时[shí] = 때, 시 | time
颗[kē] = 알 (작고 둥근 것을 세는 말) | (small round things)
变[biàn] = 변하다 | to change
海[hǎi] = 바다 | sea
睡[shuì] = 자다 | to sleep
部[bù] = 부분; 편 (영화를 세는 말) | part; (films)
重[zhòng] = 무겁다 | heavy
跳[tiào] = 뛰다 | to jump
强[qiáng] = 강하다 | strong
停[tíng] = 멈추다 | to stop
山[shān] = 산 | mountain
自[zì] = 스스로 | self
房[fáng] = 집, 방 | house, room
子[zi] = (명사 끝에 붙는 말) | (noun ending)
手[shǒu] = 손 | hand
边[biān] = 쪽, 가 | side
么[me] = (什么·怎么에 붙는 말) | (suffix)
美[měi] = 아름답다 | beautiful
中[zhōng] = 가운데 | middle
岛[dǎo] = 섬 | island
前[qián] = 앞 | front, before
后[hòu] = 뒤 | back, after
空[kōng] = 비다; 공중 | empty; air
周[zhōu] = 주 | week
加[jiā] = 더하다 | to add
偷[tōu] = 훔치다 | to steal
杯[bēi] = 잔 | cup
钟[zhōng] = 시계; 시, 분 | clock
肉[ròu] = 고기 | meat
飞[fēi] = 날다 | to fly
晚[wǎn] = 늦다, 저녁 | late, evening
早[zǎo] = 이르다, 아침 | early
跑[pǎo] = 달리다 | to run
帮[bāng] = 돕다 | to help
怕[pà] = 무서워하다 | to fear
名[míng] = 이름 | name
国[guó] = 나라 | country
病[bìng] = 병 | illness
酒[jiǔ] = 술 | alcohol
付[fù] = 지불하다 | to pay
板[bǎn] = 판 | board
感[gǎn] = 느끼다 | to feel
词[cí] = 단어 | word
堵[dǔ] = 막히다 | blocked
的[de] = ~의, ~한 | 's; (modifier)
了[le] = ~했다 (변화·완료) | (done, change)
着[zhe] = ~하고 있다 | (ongoing)
过[guo] = ~한 적 있다 | (experience)
得[de] = ~하게 (정도) | (degree)
地[de] = ~하게 | (adverb ending)
吗[ma] = ~까? | (question)
呢[ne] = ~는요? | (and…?)
吧[ba] = ~하자, ~겠지 | (suggestion)
把[bǎ] = ~을/를 | (object marker)
被[bèi] = ~당하다 | by (passive)
给[gěi] = 주다, ~에게 | to give, to
很[hěn] = 매우 | very
也[yě] = ~도 | also
都[dōu] = 모두 | all
就[jiù] = 바로, 곧 | then, just
在[zài] = ~에 있다, ~하는 중 | at; doing
和[hé] = ~와/과 | and
不[bù] = ~않다 | not
是[shì] = ~이다 | to be
有[yǒu] = 있다 | to have
个[gè] = 개 (세는 말) | (counter)
这[zhè] = 이 | this
那[nà] = 저, 그 | that
上[shàng] = 위 | on, up
下[xià] = 아래 | under, down
里[lǐ] = 안 | inside
出[chū] = 나가다 | to go out
到[dào] = 도착하다, ~까지 | to arrive, to
会[huì] = ~할 줄 알다, ~할 것이다 | can, will
能[néng] = ~할 수 있다 | can
点[diǎn] = 시; 조금 | o'clock; a bit
开[kāi] = 열다, 켜다 | to open
书[shū] = 책 | book
水[shuǐ] = 물 | water
家[jiā] = 집 | home
人[rén] = 사람 | person
年[nián] = 년 | year
月[yuè] = 월, 달 | month
号[hào] = 일, 번호 | number, date
间[jiān] = 사이; 칸 (방을 세는 말) | between; (rooms)
关[guān] = 닫다, 끄다 | to close
完[wán] = 다 끝나다 | to finish
坏[huài] = 나쁘다, 고장 나다 | bad, broken
成[chéng] = 되다 | to become
行[xíng] = 가다; 괜찮다 | to go; OK
心[xīn] = 마음 | heart
花[huā] = 꽃; 쓰다 | flower; to spend
雨[yǔ] = 비 | rain
路[lù] = 길 | road`,
};
const glossWords = () => {
  if (glossWords.of !== lang) {
    const m = new Map(); m.forms = new Map();
    for (const line of (GLOSS_TEXT[lang.to] || '').split('\n').filter(Boolean)) {
      const [, left, op, right] = /^(.*?) ([=<]) (.*)$/.exec(line);
      if (op === '<') { right.split(' ').forEach(f => { if (!m.forms.has(f.toLowerCase())) m.forms.set(f.toLowerCase(), left.toLowerCase()); }); continue; }
      const [ko, en] = right.split(' | ');
      for (const x of left.split(' ')) { const [, t, r] = /^([^[]+)(?:\[(.*)\])?$/.exec(x); if (!m.has(t)) m.set(t, { r: r || '', k: uiLang === 'ko' ? ko : en }); }
    }
    glossWords.of = lang; glossWords.ui = uiLang; glossWords.map = m; tokCache.clear();
  }
  return glossWords.map;
};
/* 문장 속에서 모양이 바뀐 말 → 단어 목록의 기본형 (walked → walk, gehst → gehen, 食べました → 食べる).
   "끝>바꿀 끝"으로 기본형 후보를 만들고, 그 후보가 단어 목록에 있을 때만 씁니다(없으면 지어내지 않아요). */
const FORM_RULES = {
  en: "ies>y ied>y ier>y iest>y ily>y ying>ie ves>f ves>fe s> es> ed> ed>e ing> ing>e er> er>e est> est>e ly>",
  fr: 's> x> e> es> aux>al euse>eux euses>eux ive>if ves>f ère>er ne> nne>n nnes>n lle>l lles>l tte>t trice>teur é>er ée>er és>er ées>er e>er es>er ez>er ent>er ons>er eons>er ais>er ait>er aient>er ant>er era>er erai>er is>ir it>ir i>ir ie>ir ies>ir issons>ir issez>ir issent>ir issait>ir s>re >re u>re ue>re us>re ent>re ez>re ons>re ait>re t>re ra>re ie>yer ient>yer ies>yer çons>cer',
  de: 'e> en> er> es> em> n> s> e>en st>en t>en est>en et>en te>en ten>en test>en tet>en ete>en eten>en end>en ende>en enden>en >en st>n t>n te>n >n ere>  eren> erer> ste> sten> ster> stes> le>eln le>el lt>eln lst>eln re>ern nnen>n er>e es>e en>e em>e innen>in',
  es: 's> es> ces>z a>ar as>ar a>er as>er a>o as>o os>o a> as> e>ar o>ar an>ar amos>ar é>ar ó>ar aste>ar aron>ar aba>ar abas>ar aban>ar ando>ar ado>ar ada>ar ados>ar adas>ar en>ar es>ar emos>ar ará>ar aré>ar qué>car que>car quen>car gué>gar gue>gar guen>gar cé>zar ce>zar cen>zar o>er e>er es>er en>er emos>er í>er ió>er ieron>er ía>er ían>er iendo>er ido>er ida>er an>er erá>er o>ir e>ir es>ir en>ir imos>ir í>ir ió>ir ieron>ir ía>ir ían>ir iendo>ir ido>ir ida>ir a>ir an>ir irá>ir ísimo>o ísima>o ito>o ita>a me> te> se> lo> la> le> nos>',
};
const FORM_SWAP = { de: [['äu', 'au'], ['ä', 'a'], ['ö', 'o'], ['ü', 'u']], es: [['ue', 'o'], ['ie', 'e'], ['ue', 'u'], ['i', 'e'], ['u', 'o'], ['á', 'a'], ['é', 'e'], ['í', 'i'], ['ó', 'o']], fr: [['è', 'e'], ['è', 'é'], ['ê', 'e']] };
function lemmaOf(low, small) {
  // 한 단어로 된 말만. 명사는 관사를 뗀 꼴(core), 재귀동사(se lever, sich waschen)는 동사만 떼어 찾습니다
  const find = x => lexicon.get(x) || lexicon.get('se ' + x) || lexicon.get("s'" + x) || lexicon.get('sich ' + x) || (lang.to === 'es' && lexicon.get(x + 'se')) || lexicon.get('to ' + x);
  // 독일어 명사는 대문자로 쓰므로 소문자로 적힌 말은 명사가 아닙니다 (brauche ≠ Brauch)
  const hit = x => { const w = find(x); return w && !(small && lang.to === 'de' && /^\p{Lu}/u.test(w.core)) ? w : null; };
  const forms = glossWords().forms;
  if (forms.has(low)) { const w = hit(forms.get(low)); if (w) return w; }
  if (hit(low)) return hit(low);
  if (low.length < 4) return null;
  const rules = lemmaOf[lang.to] || (lemmaOf[lang.to] = (FORM_RULES[lang.to] || '').split(/ +/).filter(Boolean).map(r => r.split('>')).sort((a, b) => (/^e?s$/.test(b[0]) - /^e?s$/.test(a[0])) || b[0].length - a[0].length));  // 복수형 먼저, 그다음 긴 끝부터
  const stems = [];
  for (const [end, to] of rules) if (low.endsWith(end) && low.length - end.length >= 3 && !(lang.to === 'es' && /^(?:me|te|se|lo|la|le|nos)$/.test(end) && !/[aeií]r$/.test(low.slice(0, -end.length)))) stems.push([low.slice(0, low.length - end.length), to]);
  for (const [st, to] of stems) { const w = hit(st + to); if (w) return w; }
  if (lang.to === 'en') for (const [st, to] of stems) if (!to && /([bdgklmnprt])\1$/.test(st)) { const w = hit(st.slice(0, -1)); if (w) return w; }
  if (lang.to === 'de') {  // 과거분사: gemacht → machen, eingekauft → einkaufen
    const m = /^(ab|an|auf|aus|ein|mit|vor|zu|zurück|weg|los|her|hin|um|statt|teil|fest)?ge(.{2,}?)(?:e?t|en)$/.exec(low), w = m && (hit((m[1] || '') + m[2] + 'en') || hit((m[1] || '') + m[2] + 'n'));
    if (w) return w;
  }
  for (const [a, b] of FORM_SWAP[lang.to] || []) for (const [st, to] of stems.concat([[low, '']])) {
    const i = st.lastIndexOf(a);
    if (i >= 0 && !(!to && i + a.length === st.length)) { const w = hit(st.slice(0, i) + b + st.slice(i + a.length) + to); if (w) return w; }
  }
  return null;
}
// 일본어 동사·형용사: 어간 + 활용 어미
const JA_ROW = { う: 'わいえおっ', く: 'かきけこい', ぐ: 'がぎげごい', す: 'さしせそ', つ: 'たちてとっ', ぬ: 'なにねのん', ぶ: 'ばびべぼん', む: 'まみめもん', る: 'らりれろっ' };
const JA_END = '(?:ませんでした|ませんか|ません|ましょうか|ましょう|ました|ます|なければ|なかった|ないで|なくて|なく|ない|たかった|たくない|たい|たく|たり|たら|た|だら|だ|て|で|られます|られました|られた|られて|られる|れます|れました|れた|れて|れる|ながら|ば|う|)';
function jaForms() {
  if (jaForms.of !== lang) {
    const m = new Map();
    for (const w of words) {
      const t = w.word, end = t.slice(-1), st = t.slice(0, -1);
      if (!st || !(end === 'い' ? /[\u3400-\u9fffしかなさた]$/.test(st) && /い$/.test(w.reading || t) : JA_ROW[end])) continue;
      if (end !== 'い' && !/[\u3400-\u9fff]/.test(st) && (t.length < 3 || /[うつぬ]$/.test(t))) continue;  // いつ·そう·もう 는 동사가 아닙니다
      if (/^[一二三四五六七八九]つ$/.test(t)) continue;
      const add = re => { const k = st[0]; if (!m.has(k)) m.set(k, []); m.get(k).push({ w, st, re: new RegExp(`^${re}$`) }); };
      if (end === 'い') add('(?:く|くて|かった|くない|くなかった|くありません|くなる|くなって|くなります|くなりました|ければ|そう|すぎ|すぎる|すぎます)');
      else {
        const e1 = end === 'る' && /[いきぎしじちにひびみりえけげせぜてでねへべめれ]る$/.test(w.reading || t);
        if (e1) add(JA_END);
        add(`[${JA_ROW[end]}]${JA_END}`);
      }
      // 勉強する → 勉強します
      if (t.endsWith('する') && t.length > 2) m.get(st[0]).push({ w, st: t.slice(0, -2), re: /^(?:し|さ)(?:ませんでした|ません|ましょう|ました|ます|ないで|ない|なかった|たい|た|て|れました|れます|れた|れて|)$/ });
    }
    jaForms.of = lang; jaForms.map = m;
  }
  return jaForms.map;
}
const tokCache = new Map();
// 문장 속 말 하나의 뜻 찾기: 단어 목록 → 도움말 낱말 → 모양이 바뀐 말. { w: 단어 | null, g: { r: 읽기, k: 뜻 } | null }
function lookTok(text, me) {
  if (lang.script === 'hangul') return { w: isHangul(text[0]) ? koLookup(text, me) : null, g: null };
  const gl = glossWords();
  if (glossWords.ui !== uiLang) { glossWords.of = null; return lookTok(text, me); }
  if (tokCache.has(text)) return tokCache.get(text);
  const low = lang.spaced ? text.toLowerCase().replace(/’/g, "'") : text;
  let w = lexicon.get(low) || null, g = null;
  if (!w) g = gl.get(low) || null;
  if (!w && !g) {
    if (lang.spaced) w = lemmaOf(low, text[0] === low[0]) || (lang.to === 'en' && /'s$/.test(low) ? lookTok(text.slice(0, -2)).w : null);
    else if (lang.script === 'kana') { const f = (jaForms().get(text[0]) || []).filter(x => text.startsWith(x.st) && x.re.test(text.slice(x.st.length))).sort((a, b) => b.st.length - a.st.length)[0]; w = f ? f.w : null; }
  }
  const out = { w, g };
  tokCache.set(text, out);
  return out;
}
// 문장을 눌러 볼 수 있는 조각으로 나누기: [{ t: 글자 그대로, w: 단어 | null, g: 도움말 낱말 | null, sep: 문장부호 }]
function glossParts(s, me) {
  if (lang.spaced) {
    const re = lang.script === 'hangul' ? /([가-힣]+)/ : /([\p{L}\p{M}'’-]+)/u;
    return s.split(re).filter(Boolean).flatMap(t => {
      if (!/\p{L}/u.test(t)) return [{ t, sep: true }];
      const hit = lookTok(t, me);
      if (hit.w || hit.g || !/['’-]/.test(t)) return [{ t, ...hit }];
      // j'ai → j' + ai, rendez-vous → rendez + - + vous
      return (t.match(/^[ldjcnsmt]['’]|^qu['’]|-|[^'’-]+['’]?|['’]/giu) || [t]).map(x => (/\p{L}/u.test(x) ? { t: x, ...lookTok(x, me) } : { t: x, sep: true }));
    });
  }
  const cs = [...s], out = [];
  for (let i = 0; i < cs.length;) {
    if (!/\p{L}/u.test(cs[i])) { out.push({ t: cs[i++], sep: true }); continue; }
    let part = null;
    for (let len = Math.min(9, cs.length - i); len >= 1 && !part; len--) {
      const t = cs.slice(i, i + len).join(''), hit = lookTok(t, me);
      if (hit.w || hit.g) part = { t, ...hit };
    }
    // 모르는 가타카나 말은 글자로 쪼개지 않고 통째로
    if (!part) part = { t: (/^[ァ-ヺー]+/.exec(cs.slice(i).join('')) || [cs[i]])[0], w: null, g: null };
    out.push(part); i += [...part.t].length;
  }
  return out;
}
const tokSpan = (t, w, me) => `<span class="tok" data-tok="${w ? esc(w.id) : ''}"${me && w && w.id === me.id ? ' data-me="1"' : ''}>${esc(t)}</span>`;
// 문장을 눌러 볼 수 있게 보여 주기 (미니 사전). me: 지금 배우는 단어는 강조
function glossSentence(s, me) {
  return glossParts(s, me).map(p => (p.sep ? esc(p.t) : tokSpan(p.t, p.w, me))).join('');
}
// 뜻까지 아는 문장: 단어를 누르면 그 단어와 함께 이 문장도 복습에 자주 나옵니다. x: { t: 문장, r: 읽기, k: 뜻 }
const sentAttr = x => `data-st="${esc(x.t)}" data-sr="${esc(x.r || '')}" data-sk="${esc(x.k || '')}"`;
const glossLine = (x, me) => `<span ${sentAttr(x)}>${glossSentence(x.t, me)}</span>`;
const lineOf = w => ({ t: w.ex, r: w.exReading, k: w.exMeaning });

/* 눌러 본 단어·문장은 아직 모르는 것이므로 복습에 더 자주 냅니다(문제를 맞혔더라도).
   단어: 안정도를 반으로 줄이고 내일 복습에 올리며, 2주 동안 섞어 내는 점수(mixScore)를 더합니다. 문장: 이해 못한 문장에 넣습니다.
   하루에 여러 번 눌러도 한 번만 반영합니다. 돌려주는 값은 되돌리는 함수(이미 반영돼 있으면 null) */
function moreReview(w, sent) {
  const t = dayKey(), undo = [];
  const keep = (box, id) => { const old = box[id] && { ...box[id] }; undo.push(() => { if (old) box[id] = old; else delete box[id]; }); };
  if (w && !w.phrase) {
    const p = L().words, old = p[w.id];
    if (!old || old.look !== t) {
      keep(p, w.id);
      const c = old ? { ...old, s: Math.max(0.5, old.s * 0.5), reps: (old.reps || 0) + 1 } : updateMemory(null, false, t);
      c.look = t; c.due = addDays(t, 1);
      if (old && old.due < c.due) c.due = old.due;
      p[w.id] = c;
    }
  }
  if (sent && sent.k) {
    const h = L().hard || (L().hard = {}), id = hardId(sent.t);
    if (!h[id] || h[id].miss !== t) { keep(h, id); setHard(sent, true); }
  }
  if (!undo.length) return null;
  save(); syncSentRows();
  return () => { undo.forEach(f => f()); save(); syncSentRows(); };
}
// 문장 고르기 목록의 표시를 지금 기록과 맞춥니다
function syncSentRows() {
  document.querySelectorAll('.sent-row').forEach(row => {
    const v = isHard(row.dataset.row);
    row.classList.toggle('on', v); row.querySelector('.sent-check').setAttribute('aria-pressed', v);
  });
}
// 여러 글자로 된 한자말은 글자마다 뜻을 보여 줍니다. 혼자 쓰이는 뜻이 사전에 없으면 그 글자가 든 단어를 대신 보여 줘요.
function charRows(text) {
  const cs = [...new Set([...text].filter(c => /[\u3400-\u9fff]/.test(c)))];
  return cs.map(c => {
    const w = c === text ? null : lexicon.get(c), g = c === text ? null : glossWords().get(c);
    if (w || g) return `<p><b class="zh">${esc(c)}</b> <span class="py">${esc(w ? w.reading : g.r)}</span> ${esc(w ? w.meaning : g.k)}</p>`;
    const used = words.filter(x => x.word !== text && x.word.includes(c)).sort((a, b) => !!L().words[b.id] - !!L().words[a.id] || a.word.length - b.word.length).slice(0, 2);
    return used.length ? `<p><b class="zh">${esc(c)}</b> ${used.map(x => `<span class="zh">${esc(x.word)}</span> ${esc(x.meaning)}`).join(' · ')}</p>` : '';
  }).join('');
}
function closeGloss() { document.querySelectorAll('.gloss').forEach(g => g.remove()); }
// 단어·문장을 눌렀을 때 뜨는 뜻. 다른 곳을 누를 때까지 남아 있습니다.
function showGloss(el) {
  closeGloss();
  const tok = el.closest('[data-tok]'), line = el.closest('[data-st]');
  const sent = line && { t: line.dataset.st, r: line.dataset.sr, k: line.dataset.sk };
  let body = '', w = null, say = sent && sent.t;
  if (tok) {
    const text = tok.querySelector('.opt-in') ? '' : tok.textContent;
    w = tok.dataset.tok ? byId(tok.dataset.tok) : null;
    const g = w ? null : lookTok(text).g;
    say = w ? w.word : text;
    const head = w ? w.word : text, py = w ? showReading(w) && w.reading : g && g.r;
    const chars = lang.spaced || ((w || g) && [...head].length === 1) ? '' : charRows(head);
    body = `<p class="gloss-head"><b class="zh">${esc(head)}</b>${py ? ` <span class="py">${esc(py)}</span>` : ''}</p>
      ${w || g ? `<p>${esc(w ? w.meaning : g.k)}</p>` : ''}
      ${chars ? `<div class="gloss-chars">${chars}</div>` : ''}
      ${!w && !g ? `${chars ? '' : `<p>${tr('이 단어는 아직 사전에 없어요.')}</p>`}${sent && sent.k ? `<p class="gloss-sub">${tr('문장 뜻')}: ${esc(sent.k)}</p>` : ''}` : ''}`;
  } else body = `<p class="gloss-head"><b class="zh">${esc(sent.t)}</b></p>${sent.r ? `<p class="py">${esc(sent.r)}</p>` : ''}<p>${esc(sent.k)}</p>`;
  speak(say);
  // 문제를 풀다가 누른 것만 복습에 반영합니다(새 단어 소개와 단어장에서 구경한 것은 빼고)
  const cur = S && S.ex[S.i], quiz = X || (cur && cur.type !== 'intro') || el.closest('.exam-sheet');
  const can = quiz && ((w && !w.phrase) || (sent && sent.k)), undo = can ? moreReview(w, sent) : null;
  const pop = document.createElement('div');
  pop.className = 'gloss';
  pop.setAttribute('role', 'status');
  pop.innerHTML = body + (can ? `<p class="gloss-more"><span>🔁 ${tr('복습에 더 자주 나와요')}</span>${undo ? ` <button type="button">${tr('되돌리기')}</button>` : ''}</p>` : '');
  document.body.appendChild(pop);
  if (undo) pop.querySelector('.gloss-more button').addEventListener('click', () => { undo(); pop.querySelector('.gloss-more').textContent = tr('되돌렸어요'); });
  // 누른 곳 바로 아래(자리가 없으면 위), 화면 밖으로 나가지 않게
  const r = el.getBoundingClientRect(), W = document.documentElement.clientWidth, h = pop.offsetHeight;
  pop.style.left = Math.max(10, Math.min(r.left + r.width / 2 - pop.offsetWidth / 2, W - pop.offsetWidth - 10)) + 'px';
  const top = parseFloat(getComputedStyle($app).paddingTop) - 4;  // 상태 표시줄 높이 + 10 (#app 위쪽 여백이 표시줄 + 14)
  pop.style.top = Math.max(top, Math.min(r.bottom + 8 + h > innerHeight - 10 ? r.top - h - 8 : r.bottom + 8, innerHeight - h - 10)) + 'px';
}
document.addEventListener('click', ev => {
  if (ev.target.closest('.gloss')) return;
  const el = ev.target.closest('[data-tok]') || (!ev.target.closest('button') && ev.target.closest('.option[data-st]'));
  if (el) showGloss(el); else closeGloss();
}, true);
document.addEventListener('scroll', ev => { if (!(ev.target.closest && ev.target.closest('.gloss'))) closeGloss(); }, true);

/* 채점이 끝난 보기·타일은 답을 고르는 버튼이 아니라 눌러서 뜻을 보는 칸이 됩니다 */
function openBox(b, html, attr = '') {
  const d = document.createElement('div');
  d.className = `${b.className} done`;
  d.innerHTML = `<span class="opt-in">${html}</span>`;
  if (attr) { const t = document.createElement('template'); t.innerHTML = `<i ${attr}></i>`; for (const a of t.content.firstChild.attributes) d.setAttribute(a.name, a.value); }
  b.replaceWith(d);
}
function openOptions(e) {
  $app.querySelectorAll('.options .option').forEach((b, i) => {
    const o = e.options[i], x = o.x, py = o.reading ? `<span class="opt-py">${esc(o.reading)}</span>` : '';
    if (!x) return;
    if (e.mode === 'koSentence') openBox(b, glossLine(lineOf(x)) + py);
    else if (SENTENCE_CHOICE.has(e.mode)) openBox(b, esc(o.label), sentAttr(lineOf(x)));
    else openBox(b, esc(o.label), `data-tok="${esc(x.id)}"`);
  });
}
// 문제 카드에 적힌 단어·문장도 눌러 볼 수 있게
function openPrompt(w) {
  $app.querySelectorAll('.word-card .hanzi').forEach(el => { if (el.textContent === w.word) el.innerHTML = tokSpan(w.word, w); });
  if (w.ex) $app.querySelectorAll('.word-card .cloze').forEach(el => { el.innerHTML = glossLine(lineOf(w), w); });
}
const openTiles = root => root.querySelectorAll('.tile:not(.used)').forEach(b => openBox(b, glossSentence(b.textContent)));

/* ================= 문제 만들기 =================
   같은 단어를 여러 방향으로 묻습니다: 중→한, 한→중, 소리→중, 소리→뜻, 병음→한자, 문장 속 빈칸 등.
   방향을 바꿔 가며 떠올리면 한쪽으로만 외울 때보다 실제로 쓸 수 있는 지식이 됩니다. */
// 헷갈리는 보기: 같은 단원, 같은 글자, 비슷한 소리를 우선 (LibreLingo의 "비슷한 타일" 아이디어)
// 뜻 비교용: 괄호 설명을 빼고 쉼표·빗금으로 나눈 뜻 하나하나 ("우리 (듣는 사람 포함)" → "우리", "to go, to walk" → go·walk)
const SENSE_LEAD = /^(?:to|se|s'|sich|l'|le|la|les|el|los|las|der|die|das|a|an|the|un|une)\s+/;
const senseCache = new Map();
function senses(m) {
  if (!m) return [];
  let r = senseCache.get(m);
  if (!r) {
    r = m.replace(/\([^)]*\)|（[^）]*）|\[[^\]]*\]/g, ' ').split(/[,;/、，；·]/)
      .map(x => x.trim().toLowerCase().replace(SENSE_LEAD, '').replace(/[.!?。！？…~～]+$/, '').replace(/\s+/g, ' ').trim()).filter(Boolean);
    if (!r.length) r = [m.trim().toLowerCase()];
    senseCache.set(m, r);
  }
  return r;
}
// 두 뜻이 하나라도 겹치면 보기로 같이 내면 안 됨 (둘 다 정답처럼 보임)
const sameSense = (a, b) => { const sb = senses(b); return senses(a).some(x => sb.includes(x)); };
const sentKey = s => (s || '').toLowerCase().replace(/[\s\p{P}\p{S}]/gu, '');
const soundKey = w => (w.reading || '').toLowerCase().replace(/[\s/'·.\-]/g, '');
// 보기 x가 정답 w(또는 이미 고른 보기)와 헷갈려서 둘 다 맞는 답이 되는지
function clashes(x, w, key, sound) {
  if (x[key] === w[key]) return true;
  if (key === 'ex' || key === 'exMeaning') return sentKey(x.ex) === sentKey(w.ex) || sentKey(x.exMeaning) === sentKey(w.exMeaning);
  if (sameSense(x.meaning, w.meaning)) return true;
  if ((key === 'word' || key === 'core') && x.core && w.core && x.core.toLowerCase() === w.core.toLowerCase()) return true;
  // 소리만 듣거나 읽기만 보고 고를 때는 소리가 같은 단어(他·她 tā)도 둘 다 정답
  return !!sound && !!soundKey(x) && soundKey(x) === soundKey(w);
}
// sound: 소리(듣기)나 읽기만 보여 주는 문제라서 발음이 같은 단어도 빼야 할 때
function distractors(w, n, key, sound = false) {
  const pw = lang.tones ? pinyinParts(w.reading).letters : null;
  // 읽기를 고르는 문제: 보기 읽기가 뜻이 같은 다른 단어의 읽기이기도 하면(跟 gēn "con" 문제에 和 hé "con") 빼기
  const badSound = key === 'reading' ? new Set(words.filter(y => y.id !== w.id && sameSense(y.meaning, w.meaning)).map(soundKey)) : null;
  const scored = words.filter(x => x.id !== w.id && x[key] && !clashes(x, w, key, sound) && !(badSound && badSound.has(soundKey(x)))).map(x => {
    let sc = Math.random() * 2;
    if (x.level === w.level) sc += 1;
    if (!lang.spaced && [...x.word].some(c => /[\u3400-\u9fff]/.test(c) && w.word.includes(c))) sc += 2;
    if (pw && pinyinParts(x.reading).letters === pw) sc += 3;
    if (lang.spaced && x.core[0] && x.core[0].toLowerCase() === (w.core[0] || '').toLowerCase()) sc += 0.7;
    if (lang.script === 'hangul' && koIsVerb(x.word) === koIsVerb(w.word)) sc += 1.5;  // 동사는 동사끼리, 명사는 명사끼리
    if (x.word.length === w.word.length) sc += 0.5;
    if (L().words[x.id]) sc += 1;
    return { x, sc };
  }).sort((a, b) => b.sc - a.sc);
  // 보기끼리도 겹치지 않게. 후보가 모자라면 점수 낮은 쪽까지 내려가서 채웁니다.
  const out = [], top = shuffle(scored.slice(0, n * 4)).concat(scored.slice(n * 4));
  for (const { x } of top) { if (!out.some(y => clashes(x, y, key, sound))) out.push(x); if (out.length >= n) break; }
  return out;
}
// 실전 표현의 보기: 같은 주제, 같은 말투(묻는 말끼리)를 먼저
function phraseDistractors(w, n) {
  const asks = s => /[?？か]。?$/.test(s);
  return phrases.filter(x => x.id !== w.id && !clashes(x, w, 'ex'))
    .map(x => ({ x, sc: Math.random() * 2 + (x.topic === w.topic ? 1 : 0) + (asks(x.ex) === asks(w.ex) ? 1 : 0) }))
    .sort((a, b) => b.sc - a.sc).slice(0, n).map(o => o.x);
}
// 문제 방향 이름 (화면 위쪽에 작게 표시)
function modeLabel(mode) {
  const T = lang.name, R = lang.readingName, N = tr('한국어'), H = lang.script === 'hanzi' ? tr('한자') : T, L_ = tr('듣기'), S_ = tr('문장');
  return {
    meaning: `${T} → ${N}`, word: `${N} → ${T}`, listen: `${L_} → ${T}`, listenMeaning: `${L_} → ${N}`,
    tone: tr('성조'), toneNumber: tr('성조 듣기'), pinyinWord: `${R} → ${H}`, wordPinyin: `${N} → ${R}`, truefalse: 'O / X',
    contextMeaning: tr('문장 속 단어 뜻'), cloze: tr('빈칸 채우기'), sentenceMeaning: `${S_} → ${N}`, listenSentence: `${tr('문장 듣기')} → ${N}`, koSentence: `${N} → ${tr('{L} 문장', { L: T })}`,
    type: `${H} → ${tr('{R} 쓰기', { R })}`, dictation: tr('받아쓰기'), koType: `${N} → ${tr('{R} 쓰기', { R: lang.typing === 'spelling' || lang.typing === 'hangul' ? T : R })}`, build: tr('문장 만들기'), buildListen: tr('듣고 문장 만들기'),
    speak: tr('말하기'), speakSentence: tr('따라 말하기'), write: tr('한자 쓰기'), match: tr('짝 맞추기'), intro: tr('새 단어'),
  }[mode];
}
const TONE_NAME = { 0: '경성', 1: '1성 ¯', 2: '2성 ˊ', 3: '3성 ˇ', 4: '4성 ˋ' };
const toneLabel = digits => [...digits].map(d => tr(TONE_NAME[d])).join(' · ');
function clozeOf(w) {
  const f = findWord(w.ex, w);
  return f && !f.inflected ? w.ex.slice(0, f.i) + '＿＿' + w.ex.slice(f.i + f.len) : null;
}
// 문장 속 이 단어를 <mark>로 표시한 HTML
function markWord(sentence, w) {
  const f = findWord(sentence, w);
  return f ? esc(sentence.slice(0, f.i)) + `<mark>${esc(sentence.slice(f.i, f.i + f.len))}</mark>` + esc(sentence.slice(f.i + f.len)) : esc(sentence);
}
const hasTonePattern = w => lang.tones && pinyinParts(w.reading).tones.length === [...w.word].length;

function exChoice(w, mode) {
  const opt = (v, label = v, cls = '', x = null) => ({ v, label, cls, x });  // x: 이 보기가 나온 단어(채점 뒤 누르면 뜻을 보여 줍니다)
  // 읽기(병음·히라가나) 문제는 읽기가 따로 있는 언어·단어에서만
  if ((mode === 'pinyinWord' || mode === 'wordPinyin') && (!lang.readingQuiz || !showReading(w))) mode = mode === 'pinyinWord' ? 'listen' : 'listenMeaning';
  if ((mode === 'tone' || mode === 'toneNumber') && !lang.tones) mode = 'listen';
  if (mode === 'listen' || mode === 'listenMeaning' || mode === 'listenSentence') if (!canSpeak()) mode = mode === 'listenMeaning' ? 'meaning' : mode === 'listenSentence' ? 'sentenceMeaning' : 'word';
  if (mode === 'tone') {
    const vs = toneVariants(w.reading);
    if (vs.length >= 2) return { type: 'choice', mode, w, options: shuffle([w.reading, ...vs.slice(0, 4)]).map(v => opt(v, v, 'py', v === w.reading ? w : null)), answer: w.reading };
    mode = 'listen';
  }
  if (mode === 'toneNumber') {
    if (hasTonePattern(w)) {
      const t = pinyinParts(w.reading).tones, out = new Set([t]);
      for (let i = 0; i < 60 && out.size < 5; i++) {
        const a = [...t]; const k = Math.floor(Math.random() * a.length);
        a[k] = String(1 + Math.floor(Math.random() * 4)); if (a.length > 1 && Math.random() < 0.3) { const k2 = (k + 1) % a.length; a[k2] = String(1 + Math.floor(Math.random() * 4)); }
        out.add(a.join(''));
      }
      if (out.size < 5 && t.length === 1) out.add('0');
      if (out.size >= 3) return { type: 'choice', mode, w, options: shuffle([...out]).map(v => opt(v, toneLabel(v), 'tone-opt')), answer: t };
    }
    mode = 'tone';
    return exChoice(w, 'tone');
  }
  if (mode === 'truefalse') {
    const right = Math.random() < 0.5, other = distractors(w, 1, 'meaning')[0];
    return { type: 'choice', mode, w, shown: right || !other ? w.meaning : other.meaning, options: [opt('O', `⭕ ${tr('맞아요')}`, 'ox'), opt('X', `❌ ${tr('아니에요')}`, 'ox')], answer: right || !other ? 'O' : 'X' };
  }
  if (mode === 'contextMeaning') {
    // 문장 속에 표시된 단어의 뜻 고르기 (문장을 보고 뜻을 짐작)
    if (w.ex && findWord(w.ex, w)) return { type: 'choice', mode, w, options: shuffle([w, ...distractors(w, 4, 'meaning')]).map(x => opt(x.meaning, x.meaning, '', x)), answer: w.meaning };
    mode = 'meaning';
  }
  if (mode === 'cloze') {
    const c = clozeOf(w);
    if (c) return { type: 'choice', mode, w, sentence: c, options: shuffle([w, ...distractors(w, 4, 'core')]).map(x => opt(x.core, x.core, 'zh', x)), answer: w.core };
    mode = 'word';
  }
  if (mode === 'sentenceMeaning' || mode === 'listenSentence' || mode === 'koSentence') {
    if (w.ex) {
      // 뜻에 맞는 문장 고르기는 보기마다 읽기(병음 등)와 🔊가 붙습니다
      const pickSentence = mode === 'koSentence', key = pickSentence ? 'ex' : 'exMeaning', n = 4;
      const ds = w.hard ? hardDistractors(w, n, key) : w.phrase ? phraseDistractors(w, n) : distractors(w, n, key);
      if (ds.length === n) return { type: 'choice', mode, w, options: shuffle([w, ...ds]).map(x => (pickSentence ? { ...opt(x.ex, x.ex, 'zh sent', x), reading: x.exReading, mean: x.exMeaning } : opt(x[key], x[key], 'sent', x))), answer: w[key] };
    }
    mode = 'meaning';
  }
  if (mode === 'pinyinWord') return { type: 'choice', mode, w, options: shuffle([w, ...distractors(w, 4, 'word', true)]).map(x => opt(x.word, x.word, 'zh', x)), answer: w.word };
  if (mode === 'wordPinyin') return { type: 'choice', mode, w, options: shuffle([w, ...distractors(w, 4, 'reading')]).map(x => opt(x.reading, x.reading, lang.tones ? 'py' : 'py zh', x)), answer: w.reading };
  // meaning(중→한), word(한→중), listen(소리→중), listenMeaning(소리→한)
  const key = mode === 'meaning' || mode === 'listenMeaning' ? 'meaning' : 'word';
  return { type: 'choice', mode, w, options: shuffle([w, ...distractors(w, 4, key, mode === 'listen' || mode === 'listenMeaning')]).map(x => opt(x[key], x[key], key === 'word' ? 'zh' : '', x)), answer: w[key] };
}
// 짝 맞추기: 뜻이 겹치는 단어(我们·咱们 = 우리)는 한 판에 같이 넣지 않음
function exMatch(ws) {
  const out = [];
  for (const x of shuffle(ws)) { if (!out.some(y => sameSense(x.meaning, y.meaning) || x.word === y.word)) out.push(x); if (out.length >= 5) break; }
  return { type: 'match', mode: 'match', words: out.length >= 3 ? out : shuffle(ws).slice(0, 5) };
}
function exBuild(w, listen = false) {
  const tiles = tokenize(w.ex);
  const okTile = x => (lang.spaced ? !/\s/.test(x) && x.length <= 12 : [...x].length <= (lang.segmented ? 4 : 2));
  // 한국어는 문장 속 꼴 그대로(먹다 → 먹어요) 섞어야 기본형만 보고 가려내지 못합니다
  const tileOf = x => { const f = lang.script === 'hangul' && findWord(x.ex, x); return f ? tokenize(x.ex.slice(f.i))[0] : x.core; };
  const extra = distractors(w, 8, 'core').map(tileOf).filter(x => okTile(x) && !tiles.includes(x)).slice(0, Math.min(3, Math.max(2, 7 - tiles.length)));
  listen = listen && canSpeak();
  return { type: 'build', mode: listen ? 'buildListen' : 'build', w, listen, answer: tiles, tiles: shuffle([...tiles, ...extra]) };
}
const exIntro = w => ({ type: 'intro', mode: 'intro', w });
// 직접 써서 답하기: type(한자→병음), dictation(소리→병음), koType(한국어→병음)
function exType(w, mode = 'type') {
  // 단어를 보고 그대로 베껴 쓰게 되는 경우는 다른 방향으로
  if (mode === 'type' && (lang.typing === 'spelling' || lang.typing === 'hangul' || !showReading(w))) mode = 'dictation';
  if (mode === 'dictation' && !canSpeak()) mode = lang.typing === 'pinyin' || (lang.typing === 'kana' && showReading(w)) ? 'type' : 'koType';
  return { type: 'type', mode, w };
}
const exSpeak = (w, sentence = false) => (canListen() ? { type: 'speak', mode: sentence && w.ex ? 'speakSentence' : 'speak', w } : exChoice(w, sentence ? 'listenSentence' : 'word'));
// 한자 쓰기는 획순 데이터를 받은 사람에게만 냅니다
const canWrite = () => !!(lang.writing && window.HanziWriter && hasStrokes(lang));
const exWrite = w => (canWrite() ? { type: 'write', mode: 'write', w } : exType(w, 'koType'));
// 문제 하나 만들기: 이름표로 고르면 그 형태로 만들어 줍니다
const SENTENCE_KINDS = new Set(['build', 'buildListen', 'speakSentence', 'cloze', 'contextMeaning', 'sentenceMeaning', 'listenSentence', 'koSentence']);
function makeEx(w, kind) {
  if (SENTENCE_KINDS.has(kind)) w = withExample(w, kind === 'cloze' || kind === 'contextMeaning', kind === 'cloze');
  switch (kind) {
    case 'build': return exBuild(w, false);
    case 'buildListen': return exBuild(w, true);
    case 'type': case 'dictation': case 'koType': return exType(w, kind);
    case 'speak': return exSpeak(w, false);
    case 'speakSentence': return exSpeak(w, true);
    case 'write': return exWrite(w);
    default: return exChoice(w, kind);
  }
}
// 같은 단어가 연달아 같은 방향으로 나오지 않게 돌려 가며 배정
function spread(ws, kinds) { return shuffle(ws).map((w, i) => makeEx(w, kinds[i % kinds.length])); }

function buildLesson(lesson) {
  const ws = lesson.words, ex = [];
  const k = lesson.kind;
  const T = lang.tones;
  if (k === 'new') {
    // 소개 → 바로 떠올리기(중→한) → 방향을 바꿔 다시(한→중, 듣기, 병음, O/X)
    ws.forEach(w => { ex.push(exIntro(w)); ex.push(exChoice(w, 'meaning')); });
    ex.push(...spread(ws, ['word', 'contextMeaning', 'listen', 'truefalse', 'listenMeaning', 'pinyinWord']));
    const learned = words.filter(w => L().words[w.id] && !ws.includes(w));
    ex.push(exMatch(ws.length >= 4 ? ws : ws.concat(shuffle(learned).slice(0, 5 - ws.length))));
  } else if (k === 'sound') {
    ex.push(...spread(ws, T ? ['tone', 'listen', 'toneNumber', 'listenMeaning', 'dictation'] : ['listen', 'listenMeaning', 'dictation', ...(lang.readingQuiz ? ['wordPinyin'] : [])]));
    ex.splice(5, 0, exMatch(ws));
    ex.push(...spread(ws, ['listen', T || lang.readingQuiz ? 'wordPinyin' : 'listenMeaning']).slice(0, 2));
  } else if (k === 'skill') {
    const short = canWrite() ? shuffle(ws.filter(w => w.word.length <= 2)) : [];
    short.slice(0, 3).forEach(w => ex.push(exWrite(w)));
    ex.push(...spread(ws, ['type', 'koType', 'speak', 'dictation', 'word']).slice(0, canWrite() ? 8 : 10));
    ex.splice(0, ex.length, ...shuffle(ex));
  } else if (k === 'sentence') {
    ex.push(...spread(ws, ['build', 'contextMeaning', 'cloze', 'sentenceMeaning', 'buildListen', 'koSentence', 'listenSentence', 'speakSentence']));
    ex.splice(4, 0, exMatch(ws));
  }
  return ex;
}
/* 레슨마다 전에 배운 단어를 반드시 섞습니다(교차 연습·인출 연습).
   틀린 적 있는 단어, 최근에 틀린 단어, 잊어 가는 단어일수록 더 자주 뽑힙니다. */
// 새로 나가는 것보다 복습이 많게: 새 단어 레슨은 새 단어 문제 수만큼 섞고(여기에 전에 배운 문장이 더해져 절반을 넘어요),
// 이미 소개한 단원 단어를 다지는 나머지 레슨은 8문제를 섞습니다.
const MIX_COUNT = 8;
const REVIEW_FIRST = 5;  // 복습할 단어가 이만큼 쌓이면 새 단어보다 복습을 먼저 권합니다
function mixScore(c, t) {
  const R = recall(c, t);
  const recent = c.miss ? Math.max(0, 14 - daysBetween(c.miss, t)) / 14 : 0;  // 최근 2주 안에 틀렸으면 가산
  const look = c.look ? Math.max(0, 14 - daysBetween(c.look, t)) / 14 : 0;    // 최근 2주 안에 뜻을 찾아봤으면 가산
  return 2 * look + 2 * (1 - R) + 0.7 * Math.min(c.lapses || 0, 5) / (1 + c.s / 10) + 2 * recent + (c.due <= t ? 0.8 : 0) + (c.d || 5) / 10;
}
// 점수 순으로 고르되, 4자리 중 1자리(최소 1)는 "가장 오래 안 본 단어"에 줍니다.
// 그래서 아주 오래전에 외운 단어도 레슨마다 조금씩 다시 나와요(빈도만 낮고 빠지지는 않게).
function pickMixWords(exclude, n, pool = words) {
  const p = L().words, t = dayKey(), skip = new Set(exclude.map(w => w.id));
  let known = pool.filter(w => p[w.id] && !skip.has(w.id));
  // 섞는 것은 배운 단어로. 건너뛰고 안 배운 단어는 복습 날이 되거나 모아 배울 때 카드와 함께 나옵니다
  if (pool === words) { const taught = known.filter(w => !needsCard(w)); if (taught.length) known = taught; }
  const oldN = n >= 2 ? Math.max(1, Math.round(n / 4)) : 0;
  const oldest = known.slice().sort((a, b) => (p[a.id].last < p[b.id].last ? -1 : p[a.id].last > p[b.id].last ? 1 : 0)).slice(0, oldN * 3);
  const picked = shuffle(oldest).slice(0, oldN);
  const taken = new Set(picked.map(w => w.id));
  const scored = known.filter(w => !taken.has(w.id))
    .map(w => ({ w, k: mixScore(p[w.id], t) * (0.6 + 0.8 * Math.random()) }))
    .sort((a, b) => b.k - a.k).slice(0, n - picked.length).map(x => x.w);
  return scored.concat(picked);
}
function mixReview(ex, lesson) {
  const n = lesson.kind === 'new' ? ex.filter(e => e.type !== 'intro').length : MIX_COUNT;
  const old = pickMixWords(lesson.words, n);
  if (!old.length) return { ex, mixed: [] };
  const made = old.map(reviewExercise);
  // 아직 배운 단어가 적으면 같은 단어를 다른 방향으로 한 번 더
  old.slice(0, n - old.length).forEach((w, i) => {
    let e = reviewExercise(w);
    for (let k = 0; k < 5 && e.mode === made[i].mode; k++) e = reviewExercise(w);
    made.push(e);
  });
  // 처음 두 문제(첫 단어 소개) 다음부터 고르게 끼워 넣습니다
  const start = Math.min(2, ex.length), gap = (ex.length - start) / made.length;
  made.forEach((e, i) => { e.mixed = true; ex.splice(Math.round(start + gap * i) + i, 0, e); });
  return { ex, mixed: old };
}
/* 반복 문제(레슨에 섞는 복습·복습·연습)에 "뜻을 보고 문장 고르기"를 끼웁니다.
   전에 배운 단어의 예문 1개 + 출장·여행 실전 표현 1~2개. 표현도 단어처럼 기억 모델로 복습 날을 정합니다(L().phrases).
   아직 배운 단어가 없는 첫 레슨에는 넣지 않습니다. */
function pickPhrases(n) {
  const p = L().phrases || {}, t = dayKey();
  const seen = phrases.filter(x => p[x.id]);
  const due = seen.filter(x => p[x.id].due <= t).sort((a, b) => mixScore(p[b.id], t) - mixScore(p[a.id], t));
  const rest = seen.filter(x => p[x.id].due > t).sort((a, b) => recall(p[a.id], t) - recall(p[b.id], t));
  const fresh = shuffle(phrases.filter(x => !p[x.id]));
  // 두 개 이상 낼 때 한 자리는 새 표현에 남겨서, 복습이 밀려도 새 표현을 계속 만나게
  const back = due.slice(0, n > 1 && fresh.length ? n - 1 : n);
  return back.concat(fresh, due.slice(back.length), rest).slice(0, n);
}
function mixSentencePicks(ex, old, n) {
  if (!old.length) return ex;
  const used = new Set(ex.filter(e => e.w && SENTENCE_KINDS.has(e.mode)).map(e => sentKey(e.w.ex)));
  const made = pickPhrases(n).map(x => exChoice(x, 'koSentence'));
  for (const w of shuffle(old)) {
    const s = pick((w.examples || []).filter(x => !used.has(sentKey(x.zh))));
    const e = s && exChoice({ ...w, ex: s.zh, exReading: s.py, exMeaning: s.ko }, 'koSentence');
    if (e && e.mode === 'koSentence') { e.mixed = true; made.push(e); break; }
  }
  const start = Math.min(2, ex.length), gap = (ex.length - start) / Math.max(1, made.length);
  shuffle(made).forEach((e, i) => ex.splice(Math.round(start + gap * (i + 0.5)) + i, 0, e));
  return ex;
}
// 레슨·복습·연습마다 예문을 최소 5개는 풀게 합니다: 문장 보고(듣고) 뜻 고르기 ↔ 뜻에 맞는 문장 고르기를 번갈아.
// 하루에 한 번만 공부해도 예문 5개 이상을 만나요. 모자란 만큼만 더하고, 한 세션 안에서 같은 문장은 두 번 내지 않습니다.
const MIN_SENTENCES = 5;
const SENTENCE_CHOICE = new Set(['sentenceMeaning', 'koSentence', 'listenSentence']);
// from: 예문을 먼저 가져올 단어들 (새 단어 레슨은 전에 배운 단어)
function ensureSentences(ex, ws, from = ws) {
  const mine = ex.filter(e => SENTENCE_CHOICE.has(e.mode));
  let need = MIN_SENTENCES - mine.length;
  if (need <= 0) return { ex, words: ws };
  const used = new Set(mine.map(e => sentKey(e.w.ex))), extra = pickMixWords(ws, need), added = [], made = [];
  const pool = shuffle(from).concat(extra);
  // 단어마다 하나씩 돌아가고, 단어가 적으면 같은 단어의 다른 예문으로 한 바퀴 더
  for (let round = 0; round < MAX_EXAMPLES && need > 0; round++) {
    for (const w of pool) {
      if (need <= 0) break;
      const s = pick((w.examples || []).filter(x => !used.has(sentKey(x.zh))));
      if (!s) continue;
      const mode = made.length % 2 ? 'koSentence' : 'sentenceMeaning';
      const e = exChoice({ ...w, ex: s.zh, exReading: s.py, exMeaning: s.ko }, mode);
      if (e.mode !== mode) continue;
      used.add(sentKey(s.zh)); made.push(e); need--;
      if (extra.includes(w) && !added.includes(w)) added.push(w);
      if (extra.includes(w) || from !== ws) e.mixed = true;
    }
  }
  // 고르게 끼워 넣되, 새 단어는 소개한 다음에만
  made.forEach((e, i) => {
    const intro = ex.findIndex(x => x.type === 'intro' && x.w.id === e.w.id);
    ex.splice(Math.max(intro + 2, Math.round(ex.length * (i + 1) / (made.length + 1))), 0, e);
  });
  return { ex, words: ws.concat(added) };
}
// 복습: 기억이 약한 단어일수록 쉬운 방향, 강한 단어일수록 어려운 방향(직접 쓰기·문장)
const EASY = ['meaning', 'word', 'listen', 'truefalse', 'listenMeaning', 'pinyinWord', 'contextMeaning'];
const HARD = ['koType', 'dictation', 'cloze', 'build', 'koSentence', 'listenSentence', 'type'];
function reviewExercise(w) {
  const c = L().words[w.id];
  const pool = c && c.s >= 7 ? HARD.concat(['word', 'listen']) : EASY.concat(['type', 'cloze']);
  if (lang.tones && Math.random() < 0.15) return makeEx(w, pick(['tone', 'toneNumber']));
  return makeEx(w, pick(pool));
}
function buildReview(pool, limit = 20) {
  const ws = dueWords(pool).slice(0, limit);
  const ex = ws.map(reviewExercise);
  if (ws.length >= 4) ex.splice(Math.min(4, ex.length), 0, exMatch(ws));
  return { ex, words: ws };
}
function buildPractice() {
  const known = shuffle(pickMixWords([], 10));
  const ex = known.map(reviewExercise);
  if (known.length >= 4) ex.splice(3, 0, exMatch(known));
  return { ex, words: known };
}

/* ================= 이해 못한 문장 =================
   문제를 맞혔더라도 문장을 다 이해하지 못했으면 골라 두고, 뜻을 보고, 나중에 자주 복습합니다.
   L().hard['hard:문장'] = { t: 문장, r: 읽기, k: 뜻, …기억 카드(단어와 같은 모델) } */
const hardId = t => `hard:${t}`;
function hardWord(id) {
  const c = (L().hard || {})[id];
  return c && { id, phrase: true, hard: true, topic: `🤔 ${tr('이해 못한 문장')}`, word: c.t, core: c.t, reading: c.r || '', meaning: c.k, ex: c.t, exReading: c.r || '', exMeaning: c.k, examples: [] };
}
const isHard = t => !!(L().hard || {})[hardId(t)];
function setHard(s, onOff) {
  const h = L().hard || (L().hard = {}), id = hardId(s.t);
  // 이미 있는 문장을 또 못 이해했으면 틀린 것과 똑같이 간격을 확 줄입니다
  if (onOff) h[id] = { ...updateMemory(h[id] ? { ...h[id] } : null, false, dayKey()), t: s.t, r: s.r || '', k: s.k };
  else delete h[id];
  save();
}
const hardDue = () => { const h = L().hard || {}, t = dayKey(); return Object.keys(h).filter(id => h[id].due <= t); };
// 복습 날이 된 문장(잊어 가는 순서) 먼저, 자리가 남으면 아직 외우지 못한 문장까지 냅니다. 그래서 자주 만나요.
function pickHards(n) {
  const h = L().hard || {}, t = dayKey(), ids = Object.keys(h);
  const by = f => (a, b) => f(h[b]) - f(h[a]);
  const due = ids.filter(id => h[id].due <= t).sort(by(c => mixScore(c, t)));
  const soon = ids.filter(id => h[id].due > t && h[id].s < KNOWN_STABILITY).sort(by(c => 1 - recall(c, t)));
  return due.concat(soon).slice(0, n).map(hardWord);
}
const HARD_KINDS = ['sentenceMeaning', 'koSentence', 'listenSentence'];
function exHard(w, not) {
  const c = L().hard[w.id] || {}, kinds = HARD_KINDS.filter(k => k !== not && (k !== 'listenSentence' || canSpeak()));
  // 처음에는 읽고 뜻 고르기부터, 익숙해지면 듣기와 문장 고르기까지
  const e = exChoice(w, !not && (c.s || 0) < 2 ? 'sentenceMeaning' : pick(kinds));
  e.mixed = true;
  return e;
}
function mixHards(ex, n) {
  const made = pickHards(n).map(w => exHard(w)).filter(e => e.type === 'choice' && SENTENCE_CHOICE.has(e.mode));
  const start = Math.min(2, ex.length), gap = (ex.length - start) / Math.max(1, made.length);
  made.forEach((e, i) => ex.splice(Math.round(start + gap * (i + 0.5)) + i, 0, e));
  return ex;
}
// 보기: 길이가 비슷한 문장이어야 길이만 보고 고르지 못합니다
function hardDistractors(w, n, key) {
  const seen = [w], out = [];
  const pool = Object.keys(L().hard || {}).map(hardWord).concat(phrases, shuffle(words).slice(0, 400).flatMap(x => (x.examples || []).slice(0, 2).map(e => ({ ex: e.zh, exReading: e.py, exMeaning: e.ko }))));
  pool.filter(x => x.ex && x.exMeaning).map(x => ({ x, d: Math.abs(x[key].length - w[key].length) + Math.random() * 6 })).sort((a, b) => a.d - b.d)
    .some(({ x }) => { if (!seen.some(y => clashes(x, y, key))) { seen.push(x); out.push(x); } return out.length >= n; });
  return out;
}
// 문장 고르기 목록. sents: [{ t: 문장, r: 읽기, k: 뜻 }]
function sentPicker(sents, open) {
  const list = `<div class="sent-pick"${open ? '' : ' hidden'}>
      <p class="small">${tr('이해하지 못한 문장을 모두 고르세요. 뜻을 보여 주고, 복습에 자주 다시 내요.')}</p>
      ${sents.map((s, i) => `<div class="sent-row ${isHard(s.t) ? 'on' : ''}" data-si="${i}" data-row="${esc(s.t)}">
        <button class="sent-check" aria-pressed="${isHard(s.t)}" aria-label="${tr('이해 못했어요')}">🤔</button>
        <div class="sent-body"><p class="zh">${glossLine(s)}</p>${s.r ? `<p class="small">${esc(s.r)}</p>` : ''}<p class="sent-mean small">${esc(s.k)}</p></div>
        ${canSpeak() ? `<button class="btn-icon speak" data-say="${esc(s.t)}" aria-label="${tr('듣기')}">🔊</button>` : ''}</div>`).join('')}
    </div>`;
  return open ? list : `<button class="btn-ghost btn-block hard-open">🤔 ${tr('이해 못한 문장이 있어요')}</button>${list}`;
}
function bindSentPicker(root, sents, onOpen = () => {}) {
  const btn = root.querySelector('.hard-open'), list = root.querySelector('.sent-pick');
  if (!list) return;
  const toggle = row => {
    const s = sents[Number(row.dataset.si)], v = !row.classList.contains('on');
    row.classList.toggle('on', v); row.querySelector('.sent-check').setAttribute('aria-pressed', v);
    setHard(s, v);
  };
  if (btn) btn.addEventListener('click', () => {
    btn.remove(); list.hidden = false;
    if (sents.length === 1 && !isHard(sents[0].t)) toggle(list.querySelector('.sent-row'));  // 하나뿐이면 바로 고른 것으로
    onOpen();
  });
  list.querySelectorAll('.sent-row').forEach(row => row.addEventListener('click', ev => { if (!ev.target.closest('[data-say],[data-tok]')) toggle(row); }));
}
// 이 문제에 나온 문장들 (뜻이 맞는 문장 고르기는 보기 문장까지)
function sentsOf(e, w) {
  if (!e || !SENTENCE_KINDS.has(e.mode)) return [];
  const all = [{ t: w.ex, r: w.exReading, k: w.exMeaning }].concat(e.mode === 'koSentence' ? e.options.filter(o => o.mean && o.v !== w.ex).map(o => ({ t: o.v, r: o.reading, k: o.mean })) : []);
  return all.filter(s => s.t && s.k);
}

/* ================= 시험 =================
   실제 시험(HSK·JLPT·TOEIC·DELF·Goethe·DELE·TOPIK)의 문제 유형을 따라 새로 쓴 문제들. packs/exam/<배우는 언어>.txt
   같은 언어를 배우는 팩은 모두 같은 파일을 씁니다. 형식은 README 의 "시험 문제 파일" 참고.
   기록: L().exam[문제 id] = { n: 푼 횟수, x: 틀린 횟수, ok: 마지막에 맞혔나, last } */
let exams = null, X = null;  // X: 지금 풀고 있는 시험 문제 묶음
const EXAM_SEC = { listen: ['👂', '듣기'], vocab: ['🔤', '어휘·문법'], read: ['📖', '읽기'], write: ['✍️', '쓰기'] };
const EXAM_SET = 10, MOCK_SIZE = 20, MOCK_SEC = 60;
const SPEAKER_RE = /^(男|女|M|W|남자|여자)[:：]\s*/;
const BLANK_RE = /（[^（）]*）|\(\s+\)|_{3}/;
function examHash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
function examSplit(l) {
  l = l.replace(SPEAKER_RE, '');
  if (l.includes(' | ')) return l.split(' | ').map(s => s.trim());
  if (lang.spaced) return [l];
  return (l.replace(/^A：/, '').replace(/　B：/g, ' ').match(/[^。！？]+[。！？]*[”」]*/g) || [l]).map(s => s.trim()).filter(Boolean);
}
function parseExam(text) {
  const out = { name: '', explain: '', groups: [], qs: [] };
  let g = null, it = null, ask = {};
  for (const raw of text.split('\n')) {
    const l = raw.replace(/\r$/, '');
    if (l.startsWith('! ')) { const [k, v] = l.slice(2).split(' '); if (k === 'exam') out.name = l.slice(7); else out[k] = v; continue; }
    if (l.startsWith('@ ')) {
      const [level, sec, title, flag] = l.slice(2).split('|').map(s => s.trim());
      g = { level, sec, title, spoken: flag === 'spoken', qs: [], index: out.groups.length };
      out.groups.push(g); it = null; continue;
    }
    if (!l.trim()) { it = null; continue; }
    if (!g) continue;
    if (!it) { it = { audio: [], text: [], k: [], qs: [], g }; ask = {}; }
    const i = l.indexOf(':'), key = l.slice(0, i), v = l.slice(i + 1).trim();
    if (key === 'A') it.audio.push(v);
    else if (key === 'T') it.text.push(v);
    else if (key === 'K') it.k = v.split(' | ');
    else if (key === 'Q') ask = { q: v };
    else if (key === 'S') ask = { say: v };
    else if (key === 'O2') { const q = it.qs[it.qs.length - 1]; q.also = [v]; }
    else if (key === 'C' || key === 'O' || key === 'W') {
      const parts = v.split(key === 'O' ? ' / ' : ' | ');
      const q = { ...ask, it, type: key, answer: key === 'O' ? v : parts[0], options: parts, why: '' };
      q.id = examHash([g.level, g.title, it.audio[0], it.text[0], ask.q, ask.say, q.answer].join('\n'));
      ask = {}; it.qs.push(q); g.qs.push(q); out.qs.push(q);
    } else if (key === 'E' && it.qs.length) it.qs[it.qs.length - 1].why = v;
  }
  return out;
}
const examTiles = v => v.split(' / ');
const joinTiles = v => examTiles(v).join(lang.spaced ? ' ' : '');
// 지문·대본의 문장들. 빈칸은 정답으로 채워서 온전한 문장으로 만듭니다
function examSents(it) {
  const first = it.qs[0];
  const fill = it.qs.find(q => q.type !== 'O' && (!q.q || BLANK_RE.test(q.q)));  // 빈칸을 묻는 문제
  const lines = it.audio.concat(it.text).flatMap(examSplit).map(s => {
    let t = s.replace(/[【】]/g, '');
    if (it.qs.some(q => q.q && /^\(?（?\d[)）]$/.test(q.q))) return t.replace(/[（(](\d)[）)]/g, (m, d) => (it.qs[d - 1] ? it.qs[d - 1].answer : m));
    if (BLANK_RE.test(t) && fill) t = t.replace(BLANK_RE, fill.answer);
    return t;
  });
  if (first && first.type === 'O') lines.push(joinTiles(first.answer));
  return lines.map((t, i) => ({ t, r: '', k: it.k[i] || '' }));
}
const examKnows = () => !!exams && (exams.explain === uiLang || lang.to === 'ko');  // 풀이와 해석이 있는 언어인지
const examRec = q => (L().exam || {})[q.id];
function trackExam(q, ok) {
  const r = L().exam || (L().exam = {}), c = r[q.id] || (r[q.id] = { n: 0, x: 0 });
  c.n++; if (!ok) c.x++;
  c.ok = ok; c.last = dayKey();
}
// 안 푼 문제 → 마지막에 틀린 문제 → 오래된 문제 순서로
function examOrder(qs) {
  const rank = q => { const c = examRec(q); return !c ? 0 : !c.ok ? 1 : 2; };
  return shuffle(qs).sort((a, b) => rank(a) - rank(b) || String((examRec(a) || {}).last || '').localeCompare(String((examRec(b) || {}).last || '')));
}
// 같은 지문의 문제는 함께 냅니다
function examTake(qs, n) {
  const its = [...new Set(examOrder(qs).map(q => q.it))], out = [];
  for (const it of its) { if (out.length >= n) break; out.push(...it.qs.filter(q => qs.includes(q))); }
  return out;
}
const examWrong = level => exams.qs.filter(q => q.it.g.level === level && examRec(q) && !examRec(q).ok);

function examHome() {
  tab = 'exam';
  if (!exams || !exams.qs.length) {
    render(`${topStats()}<h1>${tr('시험')}</h1><p class="center muted">${tr('시험 문제를 아직 받지 못했어요. 인터넷에 연결하고 앱을 다시 열어 주세요.')}</p>${navBar()}`);
    return bindNav();
  }
  const levels = [...new Set(exams.groups.map(g => g.level))];
  const level = levels.includes(L().examLevel) ? L().examLevel : levels[0];
  const groups = exams.groups.filter(g => g.level === level), qs = groups.flatMap(g => g.qs);
  const done = qs.filter(examRec), wrong = examWrong(level), hards = Object.keys(L().hard || {}).length;
  const acc = done.length ? Math.round(done.reduce((a, q) => a + (examRec(q).n - examRec(q).x) / examRec(q).n, 0) / done.length * 100) : 0;
  const mock = Math.min(MOCK_SIZE, qs.length);
  render(`
    ${topStats()}
    <h1>📝 ${esc(exams.name)}</h1>
    ${levels.length > 1 ? `<div class="level-tabs">${levels.map(x => `<button class="${x === level ? 'on' : ''}" data-level="${esc(x)}">${esc(x)}</button>`).join('')}</div>` : ''}
    <section class="stats">
      <div class="card stat"><b>${done.length}/${qs.length}</b><span>${tr('푼 문제')}</span></div>
      <div class="card stat"><b>${acc}%</b><span>${tr('정답률')}</span></div>
      <div class="card stat"><b>${wrong.length}</b><span>${tr('틀린 문제')}</span></div>
    </section>
    <button class="btn-block" id="mock">⏱️ ${tr('모의고사 ({n}문제, {m}분)', { n: mock, m: Math.round(mock * MOCK_SEC / 60) })}</button>
    ${wrong.length ? `<button class="btn-ghost" id="ex-wrong">🔁 ${tr('틀린 문제 다시 풀기 ({n}개)', { n: wrong.length })}</button>` : ''}
    ${hards ? `<button class="btn-ghost" id="ex-hard">🤔 ${tr('이해 못한 문장 복습 ({n}개)', { n: hards })}</button>` : ''}
    ${Object.entries(EXAM_SEC).map(([sec, [icon, name]]) => {
      const gs = groups.filter(g => g.sec === sec);
      return gs.length ? `<section class="card stack"><h2>${icon} ${tr(name)}</h2>${gs.map(g => {
        const d = g.qs.filter(examRec).length;
        return `<button class="exam-row" data-group="${g.index}"><span class="grow">${esc(g.title)}</span><span class="small muted">${d}/${g.qs.length}</span><span class="exam-bar"><i style="width:${Math.round(d / g.qs.length * 100)}%"></i></span></button>`;
      }).join('')}</section>` : '';
    }).join('')}
    <p class="hint">${tr('실제 시험 유형을 따라 새로 만든 연습 문제예요. 시험 기관의 기출문제가 아니고, 보기 수는 5개로 맞췄어요.')}</p>
    ${navBar()}
  `, `exam:${lang.id}`);
  bindNav();
  on('[data-level]', 'click', e => { L().examLevel = e.currentTarget.dataset.level; save(); examHome(); });
  on('[data-group]', 'click', e => startExam(examTake(exams.groups[Number(e.currentTarget.dataset.group)].qs, EXAM_SET)));
  on('#ex-wrong', 'click', () => startExam(examTake(wrong, EXAM_SET)));
  on('#ex-hard', 'click', () => startSession('hard'));
  on('#mock', 'click', () => {
    // 영역마다 문제 수에 비례해서 뽑고, 실제 시험처럼 듣기 → 어휘·문법 → 읽기 → 쓰기 순서로
    const list = [];
    Object.keys(EXAM_SEC).forEach(sec => { const p = groups.filter(g => g.sec === sec).flatMap(g => g.qs); if (p.length) list.push(...examTake(p, Math.max(1, Math.round(mock * p.length / qs.length)))); });
    startExam(list, true);
  });
}
function startExam(qs, mock = false) {
  if (!qs.length) return examHome();
  X = { mock, i: 0, start: Date.now(), list: qs.map(q => ({ q, options: q.type === 'C' && q.options.length > 2 ? shuffle(q.options) : q.type === 'O' ? shuffle(q.options) : q.options.slice().sort() })) };
  if (mock) {
    X.end = Date.now() + qs.length * MOCK_SEC * 1000;
    X.timer = setInterval(() => {
      if (!X) return;
      const left = Math.max(0, X.end - Date.now()), el = document.getElementById('ex-time');
      if (el) el.textContent = examClock(left);
      if (!left) examFinish();
    }, 500);
  }
  examStep();
}
const examClock = ms => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function examStop() { if (X && X.timer) clearInterval(X.timer); X = null; hush(); }
// 채점 뒤의 지문: 빈칸·밑줄 표시는 두고 나머지 낱말을 눌러 볼 수 있게
const examGloss = s => s.split(/(【.+?】|（　）|\(\s+\)|_{3})/).map((p, i) => (i % 2 === 0 ? glossSentence(p) : p[0] === '【' ? `<u>${glossSentence(p.slice(1, -1))}</u>` : examMark(p))).join('');
function examMark(s) { return esc(s).replace(/【(.+?)】/g, '<u>$1</u>').replace(/（　）|\(\s+\)|_{3}/g, '<span class="blank"></span>'); }
// 들려줄 말들: 대본 → 묻는 말 → (보기도 듣는 유형이면) 번호와 보기
function examSpeech(p) {
  const { q, options } = p, who = [];
  const lines = q.it.audio.map(l => { const m = l.match(SPEAKER_RE), s = m ? m[1] : ''; if (!who.includes(s)) who.push(s); return { t: l.replace(SPEAKER_RE, '').replace(/ \| /g, ' '), v: 'WF女여자'.includes(s) && s ? 1 : 0 }; });
  if (q.say) lines.push({ t: q.say, v: 0 });
  if (q.it.g.spoken) options.forEach((o, i) => lines.push({ t: `${i + 1}. ${o}`, v: 0 }));
  return lines;
}
function examStep() {
  if (!X) return;
  hush();
  while (X.mute && X.i < X.list.length && X.list[X.i].q.it.audio.length) X.list[X.i++].passed = true;
  if (X.i >= X.list.length) return examFinish();
  const p = X.list[X.i], { q, options } = p, it = q.it, g = it.g;
  const mute = !canSpeak(), hidden = g.spoken && !mute;
  const pct = Math.round(X.i / X.list.length * 100);
  const lines = (it.audio.length && mute ? it.audio.map(l => l.replace(/ \| /g, ' ')).concat(q.say || []) : []).concat(it.text.flatMap(l => l.split(' | ')));
  const passage = it.text.length ? `<section class="card exam-text zh ${it.text.join('').length < 40 && it.text.length < 2 ? 'short' : ''}">${it.text.flatMap(l => (l.includes(' | ') ? l.split(' | ') : [l])).map(s => `<p>${examMark(s)}</p>`).join('')}</section>` : '';
  const sound = it.audio.length ? (mute ? `<section class="card exam-text zh">${it.audio.map(l => `<p>${esc(l.replace(/ \| /g, ' '))}</p>`).join('')}${q.say ? `<p><b>${esc(q.say)}</b></p>` : ''}</section>`
    : `<div class="row center-row"><button class="speaker" id="play" aria-label="${tr('듣기')}">🔊</button>${X.mock ? '' : `<button class="speaker slow" id="slow" aria-label="${tr('천천히')}">🐢</button>`}</div>`) : '';
  const ask = q.type === 'O' ? tr('순서에 맞게 놓으세요') : q.type === 'W' ? tr('괄호에 들어갈 한자를 쓰세요') : q.q ? '' : it.audio.length ? tr(q.say ? '듣고 질문에 맞는 답을 고르세요' : '듣고 알맞은 대답을 고르세요') : /【/.test(it.text.join('')) ? tr('밑줄 친 말에 맞는 것을 고르세요') : BLANK_RE.test(it.text.join('')) ? tr('빈칸에 알맞은 것을 고르세요') : tr('알맞은 답을 고르세요');
  const long = options.some(o => o.length > (lang.spaced ? 9 : 5));
  render(`
    <div class="topbar">
      <button class="btn-icon" id="quit" aria-label="${tr('그만하기')}">✕</button>
      <div class="grow progress"><i style="width:${pct}%"></i></div>
      <span class="small">${X.i + 1}/${X.list.length}</span>
      ${X.mock ? `<span class="combo">⏱️ <span id="ex-time">${examClock(X.end - Date.now())}</span></span>` : ''}
    </div>
    <span class="mode-tag">📝 ${esc(g.level)} · ${esc(g.title)}</span>
    ${sound}${passage}
    ${ask ? `<p class="q">${ask}</p>` : ''}
    ${q.q ? `<p class="exam-q zh">${esc(q.q)}</p>` : ''}
    ${q.type === 'C' ? `<div class="options ${long || hidden || options.length === 2 ? '' : 'grid2'}">${options.map((o, i) => (hidden
        ? `<div class="option-row"><button class="option zh exam-opt" data-i="${i}">${i + 1}</button><button class="btn-icon speak" data-say="${esc(o)}" aria-label="${tr('듣기')}">🔊</button></div>`
        : `<button class="option zh exam-opt ${long ? 'sent' : ''}" data-i="${i}">${esc(o)}</button>`)).join('')}</div>`
      : q.type === 'O' ? `<div class="answer-line" id="line"></div><div class="bank" id="bank">${options.map((o, i) => `<button class="tile zh ${o.length > 12 ? 'long' : ''}" data-i="${i}">${esc(o)}</button>`).join('')}</div>`
      : `<input class="type-input zh" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">`}
    <div class="row center-row"><button class="btn-icon" id="idk">${tr('모르겠어요')}</button>${it.audio.length && !mute ? passButton(X.list.slice(X.i + 1).some(x => x.q.it.audio.length)) : ''}</div>
    <div id="feedback"></div>
    <div class="spacer"></div>
    ${q.type === 'C' ? '' : `<button class="btn-block" id="check" disabled>${tr('확인')}</button>`}
  `);
  on('#quit', 'click', () => { if (X.i === 0 || confirm(tr('지금 그만두면 이번 문제 묶음이 끝나요. 그만할까요?'))) { examStop(); save(); examHome(); } });
  bindSpeak();
  if (it.audio.length && !mute) {
    const again = rate => speakLines(examSpeech(p), rate);
    if (!X.list[X.i - 1] || X.list[X.i - 1].q.it !== it || q.say) setTimeout(() => { if (X && X.list[X.i] === p && !p.done) again(0.95); }, AUTO_SAY_MS);
    on('#play', 'click', () => again(0.95));
    on('#slow', 'click', () => again(0.6));
  }
  const placed = [], check = document.getElementById('check');
  const answer = (ok, given) => {
    if (p.done) return;
    p.done = true; p.ok = ok; p.given = given;
    trackExam(q, ok); save();
    if (X.mock) { X.i++; calm(300); return examStep(); }
    hush(); calm(400);
    sfx(ok ? 'good' : 'bad');
    $app.querySelectorAll('.exam-opt').forEach(b => { const o = options[Number(b.dataset.i)]; b.disabled = true; if (hidden) { b.textContent = o; b.classList.add('sent'); } if (o === q.answer) b.classList.add('correct'); else if (o === given) b.classList.add('wrong'); openBox(b, glossSentence(o)); });
    $app.querySelectorAll('#bank .tile, #line .tile, #ans').forEach(b => { b.disabled = true; });
    $app.querySelectorAll('#bank, #line').forEach(openTiles);
    $app.querySelectorAll('.exam-text > p').forEach((el, i) => { if (lines[i] != null) el.innerHTML = examGloss(lines[i]); });
    if (q.q) $app.querySelector('.exam-q').innerHTML = examGloss(q.q);
    document.getElementById('idk').parentElement.remove();
    if (check) check.remove();
    const fb = document.getElementById('feedback');
    fb.innerHTML = `<section class="card exam-fb ${ok ? 'good' : 'bad'}">${examDetail(p)}<button class="btn-block" id="cont">${tr('계속')}</button></section>`;
    bindExamDetail(fb, p);
    on('#cont', 'click', () => { X.i++; calm(300); examStep(); });
    fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  on('.exam-opt', 'click', e => { const o = options[Number(e.currentTarget.dataset.i)]; answer(o === q.answer, o); });
  on('#idk', 'click', () => answer(false, null));
  on('#pass', 'click', () => { if (p.done) return; p.passed = true; X.i++; examStep(); });
  on('#pass-all', 'click', () => { if (p.done) return; X.mute = true; examStep(); });  // 기록과 점수에서 뺍니다
  if (q.type === 'O') {
    const line = document.getElementById('line');
    on('#bank .tile', 'click', e => {
      const t = e.currentTarget;
      if (t.classList.contains('used') || p.done) return;
      t.classList.add('used');
      const c = document.createElement('button');
      c.className = t.className.replace(' used', ''); c.textContent = t.textContent;
      c.addEventListener('click', () => { if (p.done) return; c.remove(); t.classList.remove('used'); placed.splice(placed.indexOf(t), 1); check.disabled = placed.length < options.length; });
      line.appendChild(c); placed.push(t); check.disabled = placed.length < options.length;
    });
    check.addEventListener('click', () => { const got = placed.map(t => t.textContent).join(' / '); answer(got === q.answer || (q.also || []).includes(got), got); });
  }
  if (q.type === 'W') {
    const input = document.getElementById('ans'), send = () => { const v = input.value.trim(); if (v) answer(q.options.includes(v), v); };
    input.addEventListener('input', () => { check.disabled = !input.value.trim(); });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
    check.addEventListener('click', send);
  }
}
// 정답·풀이·지문의 문장별 뜻 (연습은 답한 바로 뒤, 모의고사는 끝난 뒤에)
function examDetail(p) {
  const { q } = p, show = v => (q.type === 'O' ? joinTiles(v) : v), knows = examKnows();
  return `<p class="result-title">${p.ok ? `✅ ${tr('정확해요!')}` : `${p.given ? '❌' : '💡'} ${tr('정답은')}`}</p>
    <p class="zh exam-answer">${glossSentence(show(q.answer))}</p>
    ${!p.ok && p.given ? `<p class="small muted">${tr('내가 고른 답')}: <span class="zh">${glossSentence(show(p.given))}</span></p>` : ''}
    ${q.say ? `<p class="small"><span class="zh">${glossSentence(q.say)}</span></p>` : ''}
    <p class="small muted">👆 ${tr('모르는 단어를 누르면 뜻이 보이고, 복습에 더 자주 나와요.')}</p>
    ${knows && q.why ? `<p class="exam-why">${esc(q.why)}</p>` : ''}
    ${knows ? sentPicker(examSents(q.it), true) : q.it.audio.length ? `<div class="exam-text zh">${examSents(q.it).map(s => `<p>${glossSentence(s.t)}</p>`).join('')}</div>` : ''}`;
}
function bindExamDetail(root, p) { bindSpeak(root); if (examKnows()) bindSentPicker(root, examSents(p.q.it)); }
function examFinish() {
  const x = X;
  examStop();
  const done = x.list.filter(p => p.done), right = done.filter(p => p.ok).length, total = x.mock ? x.list.filter(p => !p.passed).length : done.length;
  const pct = total ? Math.round(right / total * 100) : 0, gain = !done.length ? 0 : x.mock ? 20 : 10;
  const { goalHit, streakUp } = gain ? addXp(gain) : {};
  save(); sfx('done');
  const secs = Object.entries(EXAM_SEC).map(([k, v]) => ({ v, ps: x.list.filter(p => p.q.it.g.sec === k && !p.passed) })).filter(s => s.ps.length);
  render(`
    <div class="spacer"></div>
    <div class="big-emoji pop">${pct >= 90 ? '🏆' : pct >= 60 ? '🎉' : '💪'}</div>
    <h1 class="center">${x.mock ? tr('모의고사 결과') : tr('연습 완료!')}</h1>
    <section class="stats">
      <div class="card stat xp"><b>+${gain}</b><span>XP</span></div>
      <div class="card stat"><b>${right}/${total}</b><span>${tr('맞힌 문제')}</span></div>
      <div class="card stat"><b>${pct}%</b><span>${tr('정답률')}</span></div>
    </section>
    ${streakUp ? `<section class="card center streak-card pop"><b>🔥 ${tr('{n}일 연속 학습!', { n: state.streak.count })}</b></section>` : ''}
    ${goalHit ? `<section class="card center pop"><b>⚡ ${tr('오늘 목표 달성!')}</b></section>` : ''}
    ${secs.length > 1 ? `<section class="card stack">${secs.map(s => `<div class="row spread"><span>${s.v[0]} ${tr(s.v[1])}</span><b>${s.ps.filter(p => p.ok).length}/${s.ps.length}</b></div>`).join('')}</section>` : ''}
    <section class="card stack"><h2>${tr('문제별 풀이')}</h2><p class="small muted">${tr('눌러서 풀이를 보고, 이해 못한 문장을 고르세요.')}</p>
      ${x.list.map((p, i) => `<button class="exam-row" data-p="${i}"><span>${p.passed ? '⏭️' : p.ok ? '✅' : p.given ? '❌' : '💡'}</span><span class="grow zh one-line">${esc((p.q.q || p.q.say || p.q.it.text[0] || p.q.it.audio[0] || joinTiles(p.q.answer)).replace(/[【】]/g, '').replace(SPEAKER_RE, '').replace(/ \| /g, ' '))}</span></button>`).join('')}</section>
    <button class="btn-block" id="home">${tr('계속하기')}</button>
  `);
  on('#home', 'click', examHome);
  on('[data-p]', 'click', e => {
    const p = x.list[Number(e.currentTarget.dataset.p)], sheet = document.createElement('div');
    sheet.className = 'sheet-bg';
    sheet.innerHTML = `<div class="sheet exam-sheet">${p.q.it.text.length ? `<div class="exam-text zh">${p.q.it.text.flatMap(l => l.split(' | ')).map(s => `<p>${examGloss(s)}</p>`).join('')}</div>` : ''}${p.q.q ? `<p class="exam-q zh">${examGloss(p.q.q)}</p>` : ''}${p.q.type === 'C' ? `<ul class="zh exam-list">${p.options.map(o => `<li class="${o === p.q.answer ? 'good' : ''}">${glossSentence(o)}</li>`).join('')}</ul>` : ''}${examDetail(p)}<button class="btn-block" id="ex-close">${tr('닫기')}</button></div>`;
    document.body.appendChild(sheet);
    bindExamDetail(sheet, p);
    const close = () => { hush(); sheet.remove(); };
    sheet.addEventListener('click', ev => { if (ev.target === sheet) close(); });
    sheet.querySelector('#ex-close').addEventListener('click', close);
  });
}

/* ================= 실력 테스트로 건너뛰기 =================
   이미 아는 학습자가 처음부터 차례로 하지 않아도 되게, 건너뛸 단원들의 단어를 고르게 뽑아 시험을 봅니다
   (배치 시험과 같은 원리: 범위에서 표본을 뽑아 숙달 여부를 추정).
   - 문제 수: 건너뛸 단원 수 × 3 (최소 12, 최대 30, 단어 수보다 많지 않게). 단원마다 돌아가며 한 단어씩 뽑습니다.
   - 문제 방향: 뜻 고르기·단어 고르기·듣기·문장 속 뜻·빈칸·직접 쓰기 등을 섞습니다(말하기·한자 쓰기는 빼요).
   - 통과: 85% 이상 맞히기. 허용 개수(하트)보다 많이 틀리면 그 자리에서 끝나서 시간을 아낍니다.
   - 통과하면 건너뛴 단원의 레슨을 ⏩ 표시로 완료 처리합니다. 시험에서 맞힌 단어는 4일 뒤, 틀린 단어는 내일 복습하고,
     시험에 안 나온 단어는 7~30일 사이에 흩어서 복습에 나오게 해 한꺼번에 몰리지 않게 합니다. */
const TEST_PASS = 0.85;
const TEST_KINDS = ['meaning', 'word', 'listen', 'contextMeaning', 'koType', 'listenMeaning', 'cloze', 'sentenceMeaning', 'wordPinyin'];
function skipFrom() { const cur = currentLesson(); return cur ? cur.unit : units.length; }
function skipUnits(target) { return units.slice(skipFrom(), target); }
function buildTest(target) {
  const us = skipUnits(target);
  const total = us.reduce((a, u) => a + u.words.length, 0);
  const n = Math.min(total, Math.max(12, Math.min(30, us.length * 3)));
  const queues = us.map(u => shuffle(u.words)), ws = [];
  for (let r = 0; ws.length < n; r++) {
    const row = shuffle(queues).map(q => q[r]).filter(Boolean);
    if (!row.length) break;
    ws.push(...row.slice(0, n - ws.length));
  }
  const ex = spread(ws, TEST_KINDS);
  return { ex, words: ws, lives: Math.max(1, Math.floor(ws.length * (1 - TEST_PASS))) };
}
function testLevels() {
  // 지금 단원 다음에 시작하는 급수들 (그 급수의 첫 단원까지 건너뛰기)
  const from = skipFrom(), out = [];
  units.forEach(u => { if (u.index > from && (u.index === 0 || units[u.index - 1].level !== u.level)) out.push(u); });
  return out;
}
function showSkipChooser() {
  const from = skipFrom();
  const targets = testLevels();
  if (from + 1 < units.length && !targets.some(u => u.index === from + 1)) targets.unshift(units[from + 1]);
  const sheet = document.createElement('div');
  sheet.className = 'sheet-bg';
  sheet.innerHTML = `<div class="sheet">
      <h2>⏩ ${tr('실력 테스트로 건너뛰기')}</h2>
      <p class="small muted">${tr('이미 아는 부분은 테스트를 보고 건너뛸 수 있어요. 어디서부터 시작할까요?')}</p>
      <div class="list">${targets.map(u => `<div class="list-item plain" role="button" tabindex="0" data-skip-to="${u.index}">
        <span class="grow"><b>${u.index === from + 1 && units[from].level === u.level ? tr('다음 단원부터') : tr('{level}부터', { level: esc(u.level) })}</b><br>
        <span class="small muted">${tr('단원 {n}', { n: u.index + 1 })} · ${u.emoji} ${esc(u.title)}</span></span><span>›</span></div>`).join('')}</div>
      <p class="small muted">${tr('단원 목록에서 원하는 단원의 ⏩ 버튼을 눌러도 돼요.')}</p>
    </div>`;
  document.body.appendChild(sheet);
  sheet.addEventListener('click', e => { if (e.target === sheet) sheet.remove(); });
  sheet.querySelectorAll('[data-skip-to]').forEach(b => b.addEventListener('click', () => { sheet.remove(); openSkipTest(Number(b.dataset.skipTo)); }));
}
function openSkipTest(target) {
  const us = skipUnits(target), u = units[target];
  if (!us.length) return;
  if (us.length === 1) return openLesson(unitTestOf(us[0]).key);  // 한 단원만 건너뛰는 것은 단원 시험과 같습니다
  const t = buildTest(target);
  const sheet = document.createElement('div');
  sheet.className = 'sheet-bg';
  sheet.innerHTML = `<div class="sheet">
      <p class="small muted">${esc(u.level)} · ${tr('단원 {n}', { n: u.index + 1 })} · ${esc(u.title)}</p>
      <h2>⏩ ${tr('여기까지 건너뛰기')}</h2>
      <p>${tr('단원 {a}~{b}의 단어 {w}개 중에서 {q}문제를 내요.', { a: us[0].index + 1, b: us[us.length - 1].index + 1, w: us.reduce((a, x) => a + x.words.length, 0), q: t.ex.length })}</p>
      <p class="small muted">${tr('{n}개까지 틀려도 통과예요(❤️). 통과하면 앞 단원을 끝낸 것으로 치고 이 단원부터 시작해요. 시험에 안 나온 단어는 나중에 단어 카드부터 배워요.', { n: t.lives })}</p>
      <button class="btn-block" id="go">${tr('테스트 시작')}</button>
    </div>`;
  document.body.appendChild(sheet);
  sheet.addEventListener('click', e => { if (e.target === sheet) sheet.remove(); });
  sheet.querySelector('#go').addEventListener('click', () => { sheet.remove(); startSession('test', null, null, { target, test: t }); });
}
function applySkip(s) {
  const p = L().words, t = dayKey(), tested = new Set(s.words.map(w => w.id));
  const us = skipUnits(s.target);
  us.forEach(u => {
    lessonsOf(u).forEach(l => { if (!isDone(l)) L().lessons[l.key] = { stars: 1, plays: 0, skipped: true }; });
    u.words.forEach(w => {
      if (p[w.id] || tested.has(w.id)) return;
      const days = 7 + Math.floor(Math.random() * 24);
      p[w.id] = { s: days, d: 5, last: t, reps: 0, lapses: 0, due: addDays(t, days), fresh: 1 };
    });
  });
  s.words.forEach(w => {
    if (s.missed.has(w.id)) { const first = !p[w.id]; p[w.id] = updateMemory(p[w.id], false, t); if (first) p[w.id].fresh = 1; }
    else if (!p[w.id]) p[w.id] = { s: 4, d: 4.5, last: t, reps: 1, lapses: 0, due: addDays(t, 4) };
    else p[w.id] = updateMemory(p[w.id], true, t);
  });
  return us.length;
}

/* ================= 단원 시험 =================
   단원의 마지막 칸. 통과해야 다음 단원이 열립니다.
   - 단원의 단어마다 방향을 바꿔 두 번 묻고, 둘 다 맞혀야 그 단어가 통과입니다(words[id].ok = 통과한 날).
   - 못 맞힌 단어가 있으면 그 단원에 남습니다. 그 단어만 다시 배우고(kind 'learn'), 다음 시험에도 그 단어만 묻습니다.
   - 통과한 단어도 나중에 복습에서 틀리면 통과가 취소되고(updateMemory), 다음 단원 시험에 다시 나옵니다.
   - 배운 적 없이 건너뛴 단어(words[id].fresh)는 어디서 처음 나오든 문제보다 단어 카드가 먼저 나옵니다(teachFirst). */
const OLD_CHECKS = 5, LEARN_MAX = 8, UNIT_TEST_MIN = 8;
const isTest = k => k === 'test' || k === 'unitTest';
const unitTestOf = u => lessonsOf(u).find(l => l.kind === 'checkpoint');
const cardOf = w => L().words[w.id];
const wordPassed = w => !!(cardOf(w) && cardOf(w).ok);
// 마지막으로 푼 날에 틀린 단어 (다른 날 맞히거나 단원 시험에서 맞히면 풀립니다)
const lastWrong = w => { const c = cardOf(w); return !!(c && !c.ok && c.miss && c.miss === c.last); };
// 기록은 있지만 단어 카드를 본 적이 없는 단어. v0.29까지 건너뛴 단어는 reps 가 0입니다
const needsCard = w => { const c = cardOf(w); return !!c && (!!c.fresh || !c.reps); };
function oldWrong(u) {
  const p = L().words, t = dayKey();
  return units.slice(0, u.index).flatMap(x => x.words).filter(w => lastWrong(w)).sort((a, b) => mixScore(p[b.id], t) - mixScore(p[a.id], t)).slice(0, OLD_CHECKS);
}
// 시험 전에 배울 단어(다시 배웠으면 relearned, 또 틀리면 풀림): 이 단원에서 틀렸거나 카드를 본 적 없는 단어 + 앞 단원에서 틀린 단어
function toLearn(u) {
  return u.words.filter(w => !wordPassed(w) && (!cardOf(w) || needsCard(w) || lastWrong(w))).concat(oldWrong(u)).filter(w => !(cardOf(w) || {}).relearned);
}
function buildUnitTest(u) {
  let ws = u.words.filter(w => !wordPassed(w)), old = oldWrong(u);
  // 처음 보는 시험이면 앞 단원에서 아직 시험으로 확인하지 않은 단어로 자리를 채웁니다
  if (ws.length === u.words.length && old.length < OLD_CHECKS) {
    const rest = units.slice(0, u.index).flatMap(x => x.words).filter(w => cardOf(w) && !needsCard(w) && !wordPassed(w));
    old = old.concat(pickMixWords(old, OLD_CHECKS - old.length, rest));
  }
  if (!ws.length && !old.length) ws = u.words.slice();
  // 남은 단어가 적으면 방금 본 답이 그대로 기억나지 않게 복습 문제를 사이에 끼웁니다(틀려도 통과에는 상관없음)
  const gate = ws.concat(old), pad = pickMixWords(gate, Math.max(0, UNIT_TEST_MIN - ws.length * 2 - old.length)).filter(w => !needsCard(w));
  const toMeaning = ['contextMeaning', 'listenMeaning', 'meaning'], toWord = ['word', 'cloze'];
  const first = shuffle(ws), ask = (w, k, i) => makeEx(w, k ? pick(toMeaning) : toWord[i % 2]);
  const a = first.map((w, i) => ask(w, i % 2, i >> 1)), b = first.map((w, i) => ask(w, 1 - i % 2, i >> 1));
  const mid = shuffle(old.concat(pad)).map((w, i) => ({ ...ask(w, i % 2, i >> 1), mixed: true }));
  const half = Math.ceil(mid.length / 2), rows = [a, mid, b];
  // 단어가 많으면 고르게 섞고, 적으면 같은 단어의 두 문제 사이에 몰아 둡니다
  if (ws.length >= 5) { rows[1] = []; mid.forEach((e, i) => { const r = i < half ? a : b; r.splice(Math.floor(Math.random() * (r.length + 1)), 0, e); }); }
  return { ex: rows.flat(), words: gate.concat(pad), gate: gate.map(w => w.id) };
}
function buildLearn(ws) {
  const l = { kind: 'new', words: ws }, m = mixReview(buildLesson(l), l);
  return { ex: m.ex, words: ws.concat(m.mixed), from: m.mixed.length ? m.mixed : undefined };
}
function teachFirst(ex) {
  const seen = new Set(), before = new Map();
  ex.forEach((e, i) => (e.words || [e.w]).forEach(w => {
    if (!w || seen.has(w.id)) return;
    seen.add(w.id);
    if (e.type === 'intro' || !needsCard(w)) return;
    const at = Math.max(0, i - 2);  // 카드를 보자마자 묻지 않게 두 문제쯤 앞에
    before.set(at, (before.get(at) || []).concat(exIntro(byId(w.id) || w)));
  }));
  return ex.flatMap((e, i) => (before.get(i) || []).concat(e));
}
const skippedWords = () => words.filter(needsCard);
function startLearn(ws, lesson) { startSession('learn', lesson, null, { words: ws.slice(0, LEARN_MAX) }); }
function finishUnitTest(s) {
  const p = L().words, t = dayKey(), u = units[s.lesson.unit], key = s.lesson.key, prev = L().lessons[key];
  const first = new Set(s.words.filter(w => !p[w.id] || needsCard(w)).map(w => w.id));
  gradeWords(s);
  s.words.forEach(w => {
    const c = p[w.id];
    if (!s.missed.has(w.id)) { c.ok = t; delete c.fresh; delete c.relearned; } else if (first.has(w.id)) c.fresh = 1;
  });
  const failed = s.gate.filter(id => s.missed.has(id)), pass = !failed.length && u.words.every(wordPassed);
  const stars = s.right === s.total ? 3 : 2;
  if (pass) {
    lessonsOf(u).forEach(l => { if (!isDone(l)) L().lessons[l.key] = { stars: 1, plays: 0, skipped: true }; });
    L().lessons[key] = { stars: Math.max(stars, prev ? prev.stars : 0), plays: (prev ? prev.plays : 0) + 1 };
  }
  const gain = pass && !prev ? 15 : 5, { goalHit, streakUp } = addXp(gain);
  save();
  sfx(pass ? 'done' : 'bad');
  const todo = pass ? [] : toLearn(u), okN = u.words.filter(wordPassed).length;
  render(`
    <div class="spacer"></div>
    ${pass ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>` : ''}
    <div class="big-emoji pop">${pass ? '🏆' : '💪'}</div>
    <h1 class="center">${tr(pass ? '단원 시험 통과!' : '아직 통과하지 못했어요')}</h1>
    <p class="center muted">${tr(pass ? '이 단원의 단어를 모두 맞혔어요.' : '틀린 단어만 다시 배우고 시험 보면 돼요. 이 단원에서 맞힌 단어는 통과한 것으로 남아요.')}</p>
    <section class="stats">
      <div class="card stat xp"><b>+${gain}</b><span>XP</span></div>
      <div class="card stat"><b>${s.right}/${s.total}</b><span>${tr('맞힌 문제')}</span></div>
      <div class="card stat"><b>${u.emoji}</b><span>${tr('시험 통과 단어 {a}/{b}', { a: okN, b: u.words.length })}</span></div>
    </section>
    ${streakUp ? `<section class="card center streak-card pop"><b>🔥 ${tr('{n}일 연속 학습!', { n: state.streak.count })}</b></section>` : ''}
    ${goalHit ? `<section class="card center pop"><b>⚡ ${tr('오늘 목표 달성!')}</b></section>` : ''}
    ${s.missed.size ? `<section class="card"><h2>${tr('헷갈린 단어')}</h2><div class="list">
      ${[...s.missed].map(byId).filter(Boolean).map(w => `<button class="list-item plain" data-say="${esc(w.word)}"><span class="zh">${esc(w.word)}</span>${showReading(w) ? `<span class="py">${esc(w.reading)}</span>` : ''}<span class="grow">${esc(w.meaning)}</span></button>`).join('')}
    </div></section>` : ''}
    <div class="spacer"></div>
    ${todo.length ? `<button class="btn-block" id="learn">🌱 ${tr('모르는 단어 {n}개 배우기', { n: todo.length })}</button>` : ''}
    <button class="${todo.length ? 'btn-ghost ' : ''}btn-block" id="home">${tr('계속하기')}</button>
  `);
  bindSpeak();
  on('#home', 'click', home);
  on('#learn', 'click', () => startLearn(todo, s.lesson));
}

/* ================= 앱 새 버전 확인 (GitHub Releases) ================= */
let updateInfo = null, apkVer = '';
function newerThan(a, b) {
  const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) { if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) > (pb[i] || 0); }
  return false;
}
// 최신 설치 파일(APK) 정보
async function latestRelease() {
  try {
    const r = await withTimeout(fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } }), 6000);
    if (!r.ok) throw new Error(String(r.status));
    const rel = await r.json();
    const version = String(rel.tag_name || '').replace(/^v/, '');
    const apk = (rel.assets || []).find(a => a.name.endsWith('.apk'));
    return { version, newer: !!version && newerThan(version, APP_VERSION), url: apk ? apk.browser_download_url : rel.html_url };
  } catch (e) {
    // GitHub API는 같은 IP에서 1시간에 60번까지라 통신사 망에서는 막힐 수 있어요.
    // 그때는 제한이 없는 raw 파일에서 버전을 읽고, 설치 파일 주소는 정해진 이름(android.yml)으로 만듭니다.
    const r = await withTimeout(fetch(`https://raw.githubusercontent.com/${REPO}/main/package.json`, { cache: 'no-store' }), 6000);
    if (!r.ok) throw new Error(String(r.status));
    const { version } = await r.json();
    return { version, newer: newerThan(version, APP_VERSION), url: `https://github.com/${REPO}/releases/download/v${version}/daily-lang-v${version}.apk` };
  }
}
// 확인하지 못하면 null
async function checkAppUpdate(force = false) {
  if (!NATIVE && !force) return null;
  try {
    const last = Number(localStorage.getItem('daily-lang:update-checked') || 0);
    if (!force && Date.now() - last < 3600e3 && updateInfo) return updateInfo;
    // 1) 바뀐 파일만 받아 바로 업데이트 (APK를 다시 설치할 필요 없음)
    if (NATIVE && window.Native.canLiveUpdate) {
      try {
        const r = await window.Native.liveUpdate(REPO, (d, t) => showUpdateProgress(d, t), APP_VERSION);
        if (r.status === 'ready') updateInfo = { version: r.version, newer: true, live: true, changed: r.changed, notes: r.notes };
        else if (r.status === 'none') updateInfo = { version: APP_VERSION, newer: false, live: true };
        if (r.status === 'ready' || r.status === 'none') { localStorage.setItem('daily-lang:update-checked', String(Date.now())); return updateInfo; }
      } catch (e) { updateInfo = null; return null; }  // 잠깐 못 받은 것뿐이라 GitHub의 설치 파일로 보내지 않고 다음에 다시 시도해요
    }
    // 2) 설치된 APK가 nativeMin 보다 낮거나 바로 업데이트를 못 하는 옛 앱만 설치 파일로 안내합니다
    updateInfo = await latestRelease();
    localStorage.setItem('daily-lang:update-checked', String(Date.now()));
    return updateInfo;
  } catch (e) { return null; }
}
// 처음 받을 때는 1분쯤 걸릴 수 있어서 홈 화면 위에 진행 상황을 보여 줍니다
function showUpdateProgress(d, t) {
  const msg = document.getElementById('updmsg');
  if (msg) { msg.textContent = `⏳ ${tr('새 버전 받는 중')} ${Math.round(d / t * 100)}%`; return; }
  let el = document.getElementById('updprog');
  if (!el) {
    if (S || tab !== 'learn') return;
    const dock = document.querySelector('.dock');
    if (!dock) return;
    dock.insertAdjacentHTML('afterbegin', `<span class="dock-btn upd" id="updprog">⏳ ${tr('새 버전 받는 중')} <span id="updpct"></span></span>`);
    el = document.getElementById('updprog');
  }
  document.getElementById('updpct').textContent = `${Math.round(d / t * 100)}%`;
}
// 설정 화면: 새 설치 파일이 필요하면 받는 버튼을 보여 줍니다
function showApkButton() {
  const box = document.getElementById('updapk');
  if (!box) return;
  const u = NATIVE && updateInfo && updateInfo.newer && !updateInfo.live ? updateInfo : null;
  box.innerHTML = u ? `<button class="btn-block" id="getapk">⬇️ ${tr('v{v} 설치 파일 받기', { v: esc(u.version) })}</button>
    <p class="small muted">${tr('받은 파일을 열어 설치하면 끝이에요. 지금 앱은 지우지 마세요. 그래야 학습 기록이 그대로 남아요.')}</p>` : '';
  if (u) on('#getapk', 'click', () => openExternal(u.url));
}
// 옛 설치 파일에는 없는 기기 기능(알림·클라우드 동기화)을 쓰고 싶을 때만 받는 버튼. 앱 업데이트에는 필요 없어요
const apkButton = () => `<button class="btn-ghost" data-apk>⬇️ ${tr('설치 파일 받기')}</button>`;
function bindApkButtons() {
  on('[data-apk]', 'click', async e => {
    const btn = e.currentTarget;
    btn.disabled = true;
    try { openExternal((await latestRelease()).url); } catch (er) { btn.textContent = tr('확인하지 못했어요. 인터넷 연결을 확인해 주세요.'); }
    btn.disabled = false;
  });
}
async function applyLiveUpdate(btn) {
  if (btn) btn.textContent = `⏳ ${tr('바꾸는 중…')}`;
  try { await window.Native.applyUpdate(); } catch (e) { if (btn) btn.textContent = tr('앱을 다시 켜 주세요'); }
}
/* 새 버전이 있으면 팝업으로 권합니다. "나중에"를 누르면 그 버전은 그날 다시 묻지 않아요(첫 화면의 버튼은 그대로 있음).
   복습 팝업과 겹치지 않게 이것부터 띄우고, 넘기면 복습 팝업이 나옵니다. */
const UPDATE_LATER_KEY = 'daily-lang:update-later';
let updateWait = 0;
const updatePopup = () => document.querySelector('.update-pop');
// 새 app.js 의 CHANGES 에서 지금보다 새 버전의 설명만 꺼냅니다. 내려받은 글이라 실행하지 않고 글자로만 읽어요
function parseChanges(text) {
  return String(text || '').split('\n').map(l => [...l.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(m => m[1].replace(/\\(.)/g, '$1'))).filter(c => /^\d+\.\d+\.\d+$/.test(c[0] || '') && c[1] && newerThan(c[0], APP_VERSION));
}
const changesHtml = notes => notes.length ? `<ul class="changes">${notes.map(([v, t, en, ja, fr, de, es, zh]) => `<li><span class="small muted">v${esc(v)}</span> ${esc(uiLang === 'ko' ? t : ({ ja, fr, de, es, zh })[uiLang] || en || t)}</li>`).join('')}</ul>` : '';
function updateLater() {
  try { localStorage.setItem(UPDATE_LATER_KEY, `${updateInfo ? updateInfo.version : ''} ${dayKey()}`); } catch (e) {}
  const p = updatePopup(); if (p) p.remove();
  if (tab === 'learn' && lang) showReviewGate();
}
function showUpdatePopup() {
  clearTimeout(updateWait);
  const u = NATIVE && updateInfo && updateInfo.newer && newerThan(updateInfo.version, APP_VERSION) ? updateInfo : null;
  if (!u || !lang || S || X || SQ || updatePopup()) return;
  if (localStorage.getItem(UPDATE_LATER_KEY) === `${u.version} ${dayKey()}`) return;
  // 다른 창을 보고 있으면 닫을 때까지 기다립니다
  if (document.querySelector('.sheet-bg:not(.review-gate)')) { updateWait = setTimeout(showUpdatePopup, 1500); return; }
  closeReviewGate();
  const pop = document.createElement('div');
  pop.className = 'sheet-bg update-pop';
  pop.innerHTML = `<div class="sheet updated-sheet" role="dialog" aria-modal="true" aria-labelledby="up-title">
      <div class="center big-emoji">✨</div>
      <h2 class="center" id="up-title">${tr('새 버전이 나왔어요')}</h2>
      <p class="center muted">v${esc(APP_VERSION)} → <b>v${esc(u.version)}</b></p>
      ${changesHtml(parseChanges(u.notes))}
      <p class="center small muted">${tr(u.live ? '벌써 받아 뒀어요. 누르면 바로 바뀌고 학습 기록은 그대로 남아요.' : '받은 파일을 열어 설치하면 끝이에요. 지금 앱은 지우지 마세요. 그래야 학습 기록이 그대로 남아요.')}</p>
      <button class="btn-block" id="up-go">${u.live ? tr('지금 업데이트') : `⬇️ ${tr('v{v} 설치 파일 받기', { v: esc(u.version) })}`}</button>
      <button class="btn-ghost" id="up-later">${tr('나중에')}</button>
    </div>`;
  document.body.appendChild(pop);
  pop.addEventListener('click', ev => { if (ev.target === pop) updateLater(); });
  pop.querySelector('#up-later').addEventListener('click', updateLater);
  pop.querySelector('#up-go').addEventListener('click', e => { if (u.live) applyLiveUpdate(e.currentTarget); else { openExternal(u.url); updateLater(); } });
}
function openExternal(url) { if (NATIVE) window.Native.openUrl(url); else window.open(url, '_blank', 'noopener'); }

/* ================= 홈: 학습 경로 ================= */
let tab = 'learn';
function navBar() {
  const t = (id, icon, label) => `<button class="${tab === id ? 'on' : ''}" data-tab="${id}"><span>${icon}</span>${label}</button>`;
  return `<nav class="bottom-nav">${t('learn', '🗺️', tr('학습'))}${t('exam', '📝', tr('시험'))}${t('words', '📖', tr('단어장'))}${t('me', '📊', tr('기록'))}${t('settings', '⚙️', tr('설정'))}</nav>`;
}
function topStats() {
  const goal = state.settings.dailyGoal, xp = todayXp(), pct = Math.min(100, Math.round(xp / goal * 100));
  const cur = currentLesson();
  const lv = cur ? units[cur.unit].level : (units[units.length - 1] || {}).level;
  return `
    <header class="top-stats">
      <button class="pill course-pill" id="course" aria-label="${tr('배울 언어 바꾸기')}">${lang.flag} ${esc(lv || '')} ▾</button>
      <span class="pill ${state.streak.last === dayKey() ? 'lit' : ''}" title="${tr('연속 학습')}">🔥 ${currentStreak()}</span>
      <span class="pill goal" title="${tr('오늘 목표')}"><i style="--p:${pct}%"></i>⚡ ${xp}/${goal}</span>
    </header>`;
}
function go(t) { tab = t; if (t !== 'words') wordQuery = ''; if (!lang && t !== 'settings') return coursePicker(); ({ learn: home, words: wordList, exam: examHome, me: profile, settings })[t](); }
function bindNav() { on('[data-tab]', 'click', e => { screenNow = ''; go(e.currentTarget.dataset.tab); }); on('#course', 'click', showCourseSheet); }

function home() {
  tab = 'learn';
  if (!lang) return coursePicker();
  const due = dueWords();
  const cur = currentLesson();
  const zig = [0, 1, 2, 1, 0, -1, -2, -1];
  let n = 0, lastLevel = null;
  // 지금 단원 주변만 그려서 가볍게 (앞뒤로 더 보기 가능)
  const curUnit = cur ? cur.unit : units.length - 1;
  const from = Math.max(0, curUnit - (homeExpand.before ? 999 : 2));
  const to = Math.min(units.length, curUnit + (homeExpand.after ? 999 : 4));
  const path = units.slice(from, to).map(u => {
    const ls = lessonsOf(u);
    const doneCount = ls.filter(isDone).length;
    const stale = doneCount ? dueWords(u.words).length : 0;
    const levelHead = u.level !== lastLevel ? `<div class="level-head"><span>${esc(u.level)}</span></div>` : '';
    lastLevel = u.level;
    return `${levelHead}
      <section class="unit ${doneCount === ls.length ? 'complete' : ''}">
        <div class="unit-head">
          <div><p class="small">${esc(u.level)} · ${tr('단원 {n}', { n: u.index + 1 })}</p><h2>${u.emoji} ${esc(u.title)}</h2>${doneCount ? `<p class="small unit-passed">${tr('시험 통과 단어 {a}/{b}', { a: u.words.filter(wordPassed).length, b: u.words.length })}</p>` : ''}</div>
          ${stale ? `<button class="stale" data-unit-review="${u.index}" title="${tr('잊어 가는 단어 복습')}">🔁 ${stale}</button>`
            : cur && u.index > cur.unit ? `<button class="stale" data-skip="${u.index}" title="${tr('테스트를 보고 이 단원으로 건너뛰기')}">⏩ ${tr('건너뛰기')}</button>`
            : `<span class="small">${doneCount}/${ls.length}</span>`}
        </div>
        <div class="path">
          ${ls.map(l => {
            const done = isDone(l), open = isUnlocked(l), isCur = cur && cur.key === l.key;
            const stars = done ? L().lessons[l.key].stars : 0;
            return `<div class="node-wrap" style="--x:${zig[(n++) % zig.length]}">
              ${isCur ? `<span class="bubble">${tr('시작!')}</span>` : ''}
              <button class="node ${done ? 'done' : ''} ${isCur ? 'current' : ''} ${l.kind === 'checkpoint' ? 'chest' : ''}" data-lesson="${l.key}" ${open ? '' : 'disabled'} aria-label="${esc(l.title)}">
                ${open ? l.icon : '🔒'}
              </button>
              <span class="node-label">${esc(l.title)}${done ? L().lessons[l.key].skipped ? ` <span class="stars" title="${tr('테스트로 건너뜀')}">⏩</span>` : ` <span class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span>` : ''}</span>
            </div>`;
          }).join('')}
        </div>
      </section>`;
  }).join('');

  const upd = NATIVE && updateInfo && updateInfo.newer ? updateInfo : null;
  const going = keptSession();
  // 오늘의 추천: 복습(아래 버튼에 이미 있음)·다음 레슨이 아닌, 약한 능력·단원이 있을 때만
  const skippedN = skippedWords().length;
  const homeRec = Object.keys(L().words).length >= 10 ? analyze().recs.find(r => r.go === 'skill' || r.go === 'unit' || r.go === 'weakWords') : null;
  const kept = render(`
    ${topStats()}
    ${cur ? '' : `<section class="card center"><h2>${tr('모든 레슨 완료!')} 🎉</h2><p class="muted">${tr('복습과 자유 연습으로 실력을 유지하세요.')}</p></section>`}
    ${going ? `<button class="btn-block" id="resume">▶️ ${tr('이어서 하기 ({i}/{n})', { i: going.i, n: going.ex.length })}</button>` : ''}
    ${cur && cur.unit + 1 < units.length ? `<button class="btn-ghost skip-cta" id="skip-test">⏩ ${tr('이미 아는 부분은 실력 테스트로 건너뛰기')}</button>` : ''}
    ${homeRec ? `<button class="btn-ghost rec home-rec" id="home-rec">💡 ${homeRec.icon} ${esc(homeRec.text)}</button>` : ''}
    ${from > 0 ? `<button class="btn-ghost" id="more-before">↑ ${tr('지난 단원 보기')}</button>` : ''}
    <div class="path-wrap">${path}</div>
    ${to < units.length ? `<button class="btn-ghost" id="more-after">↓ ${tr('다음 단원 미리 보기 ({n}개 더)', { n: units.length - to })}</button>` : ''}
    <div class="dock-space"></div>
    <div class="dock">
      ${upd ? `<button class="dock-btn upd" id="update">${upd.live ? `✨ ${tr('v{v} 적용', { v: esc(upd.version) })}` : `⬇️ ${tr('새 버전')}`}</button>` : ''}
      ${Object.keys(L().words).length ? `<button class="dock-btn" id="review">🔁 ${tr('복습')}${due.length + hardDue().length ? ` <b>${due.length + hardDue().length}</b>` : ''}</button>` : ''}
      ${skippedN ? `<button class="dock-btn" id="learn-skipped">🌱 ${tr('안 배운 단어')} <b>${skippedN}</b></button>` : ''}
      ${speedPool().length >= SPEED_MIN_WORDS ? `<button class="dock-btn" id="speed">⏱️ ${tr('60초')}${L().speedBest ? ` <span class="small">${tr('최고 {n}', { n: L().speedBest })}</span>` : ''}</button>` : ''}
    </div>
    ${navBar()}
  `, `learn:${lang.id}`);
  bindNav();
  on('#review', 'click', () => runRec({ go: 'review' }));  // 잊어 가는 단어가 없으면 자유 연습
  on('#speed', 'click', startSpeed);
  on('#resume', 'click', resumeSession);
  on('#learn-skipped', 'click', () => startLearn(skippedWords()));
  on('#home-rec', 'click', () => runRec(homeRec));
  on('#update', 'click', e => (upd.live ? applyLiveUpdate(e.currentTarget) : openExternal(upd.url)));
  on('[data-unit-review]', 'click', e => startSession('review', null, units[Number(e.currentTarget.dataset.unitReview)].words));
  on('[data-lesson]', 'click', e => openLesson(e.currentTarget.dataset.lesson));
  on('[data-skip]', 'click', e => openSkipTest(Number(e.currentTarget.dataset.skip)));
  on('#skip-test', 'click', showSkipChooser);
  on('#more-before', 'click', () => { homeExpand.before = true; home(); });
  on('#more-after', 'click', () => { homeExpand.after = true; home(); });
  if (!kept && !going && !homeExpand.before) setTimeout(() => { const cur = $app.querySelector('.node.current'); if (cur) cur.scrollIntoView({ block: 'center' }); }, 0);
  showUpdatePopup();
  showReviewGate();
}
const homeExpand = { before: false, after: false };

/* 앱을 켜면 복습부터: 복습할 것이 있으면 팝업을 띄웁니다.
   그날 첫 복습을 끝내기 전에는 닫을 수 없고, 한 번 끝낸 뒤 다시 켰을 때는 "나중에"로 넘길 수 있어요. */
const GATE_AWAY_MS = 30 * 60e3;  // 이만큼 내려 뒀다 다시 열면 새로 켠 것으로 봅니다
let gateOn = true, awayAt = 0, awayDay = '';
function reviewCount() { return lang ? dueWords().length + hardDue().length : 0; }
function closeReviewGate() { document.querySelectorAll('.review-gate').forEach(g => g.remove()); }
function gateLater() { gateOn = false; closeReviewGate(); }
function showReviewGate() {
  const n = gateOn && !S && !X && !SQ && !updatePopup() ? reviewCount() : 0;  // 새 버전 팝업이 먼저
  if (!n) return closeReviewGate();
  const done = L().reviewed === dayKey();
  const k0 = keptSession(), kept = k0 && (done || k0.kind === 'review' || k0.kind === 'hard') ? k0 : null;  // 필수 복습을 하던 중이면 그 자리부터
  const upd = NATIVE && updateInfo && updateInfo.newer ? updateInfo : null;  // 복습에 문제가 생겨도 고친 버전은 받을 수 있게
  const html = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <div class="center big-emoji">🔁</div>
      <h2 class="center" id="gate-title">${tr('복습부터 하고 시작해요')}</h2>
      <p class="center muted">${tr(done ? '오늘 복습은 한 번 했어요. 아직 {n}개가 남아 있어요.' : '복습할 것이 {n}개 있어요. 한 번(최대 20단어)만 끝내면 다른 학습도 열려요.', { n })}</p>
      ${kept ? `<button class="btn-block" id="gate-resume">▶️ ${tr('이어서 하기 ({i}/{n})', { i: kept.i, n: kept.ex.length })}</button>` : ''}
      <button class="${kept ? 'btn-ghost' : 'btn-block'}" id="gate-go">${tr('복습 시작')}</button>
      ${done ? `<button class="btn-ghost" id="gate-later">${tr('나중에')}</button>` : ''}
      ${languages.filter(p => isInstalled(p.id)).length > 1 ? `<button class="btn-ghost" id="gate-course">${lang.flag} ${tr('배울 언어 바꾸기')}</button>` : ''}
      ${upd ? `<button class="btn-ghost" id="gate-update">${upd.live ? `✨ ${tr('v{v} 적용', { v: esc(upd.version) })}` : `⬇️ ${tr('새 버전')}`}</button>` : ''}
    </div>`;
  const old = document.querySelector('.review-gate');
  if (old && old.gateHtml === html) return;  // 뒤에서 첫 화면을 다시 그려도 깜빡이지 않게
  const gate = old || document.createElement('div');
  gate.className = 'sheet-bg review-gate';
  gate.gateHtml = html; gate.innerHTML = html;
  gate.dataset.lock = done ? '' : '1';
  if (!old) document.body.appendChild(gate);
  const tap = (id, fn) => { const b = gate.querySelector(id); if (b) b.addEventListener('click', fn); };
  tap('#gate-go', () => runRec({ go: 'review' }));
  tap('#gate-resume', resumeSession);
  tap('#gate-later', gateLater);
  tap('#gate-course', () => showCourseSheet(true));
  tap('#gate-update', e => (upd.live ? applyLiveUpdate(e.currentTarget) : openExternal(upd.url)));
}
// 앱을 끄지 않고 내려 뒀다 다시 연 것도 "시작"으로 칩니다 (날이 바뀌었거나 30분 넘게 지났을 때)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { awayAt = Date.now(); awayDay = dayKey(); return; }
  if (!awayAt || (awayDay === dayKey() && Date.now() - awayAt < GATE_AWAY_MS)) return;
  awayAt = 0; gateOn = true;
  if (!S && !X && !SQ && reviewCount()) home();  // 문제를 푸는 중이면 끝내고 첫 화면으로 올 때 띄웁니다
});

function openLesson(key) {
  const l = allLessons().find(x => x.key === key);
  const u = units[l.unit];
  const done = isDone(l);
  // 새 단어를 나가기 전에, 쌓인 복습부터 권합니다(그냥 시작할 수도 있어요)
  const due = !done && l.kind === 'new' ? dueWords().length : 0, first = due >= REVIEW_FIRST;
  const offer = l.kind === 'skill' && lang.writing && window.HanziWriter && strokeSize(lang) && !hasStrokes(lang);
  // 단원 시험: 틀렸거나 배운 적 없는 단어가 있으면 그것부터 배웁니다(배우는 레슨을 아직 안 한 단원은 바로 시험)
  const exam = l.kind === 'checkpoint', todo = exam && (done || lessonsOf(u).every(x => x.key === key || isDone(x))) ? toLearn(u) : [];
  const sheet = document.createElement('div');
  sheet.className = 'sheet-bg';
  sheet.innerHTML = `
    <div class="sheet">
      <p class="small muted">${esc(u.level)} · ${tr('단원 {n}', { n: u.index + 1 })} · ${esc(u.title)}</p>
      <h2>${l.icon} ${esc(l.title)}</h2>
      <p class="muted small">${esc(l.desc)}</p>
      <div class="chips">${l.words.map(w => `<span class="chip zh${exam && wordPassed(w) ? ' passed' : ''}">${exam && wordPassed(w) ? '✓ ' : ''}${esc(w.word)}</span>`).join('')}</div>
      ${exam ? `<p class="small">${tr('단어마다 두 번씩 물어요. 틀린 단어만 배우고 다시 시험 보면 돼요. 앞 단원에서 틀렸던 단어도 몇 개 같이 나와요.')}</p>` : ''}
      ${todo.length ? `<button class="btn-block" id="go-learn">🌱 ${tr('모르는 단어 {n}개 배우기', { n: todo.length })}</button>` : ''}
      ${first ? `<p class="small">🔁 ${tr('복습할 단어 {n}개가 기다려요', { n: due })}</p><button class="btn-block" id="go-review">${tr('복습 먼저 하기')}</button>` : ''}
      <button class="${first || todo.length ? 'btn-ghost ' : ''}btn-block" id="go">${exam ? `📝 ${tr('시험 보기')}` : done ? tr('다시 하기 (+5 XP)') : tr('시작하기 (+10 XP)')}</button>
      ${offer ? `<button class="btn-ghost" id="go-strokes">✍️ ${tr('획순 받기 ({size})', { size: fmtSize(strokeSize(lang)) })}</button><p class="small muted">${tr('획순 데이터를 받으면 손으로 한자를 쓰는 문제가 나와요. 없어도 다른 문제로 다 배울 수 있어요.')}</p>` : ''}
    </div>`;
  document.body.appendChild(sheet);
  sheet.addEventListener('click', e => { if (e.target === sheet) sheet.remove(); });
  sheet.querySelector('#go').addEventListener('click', () => { sheet.remove(); startSession('lesson', l); });
  if (todo.length) sheet.querySelector('#go-learn').addEventListener('click', () => { sheet.remove(); startLearn(todo, l); });
  if (offer) sheet.querySelector('#go-strokes').addEventListener('click', e => getStrokes(e.currentTarget, lang, () => { sheet.remove(); openLesson(key); }));
  if (first) sheet.querySelector('#go-review').addEventListener('click', () => { sheet.remove(); startSession('review'); });
}

/* ================= 언어팩 고르기 =================
   처음 켜면 배울 언어를 고르고, 고른 것만 내려받습니다. 설정에서 더 받거나 지울 수 있어요. */
function packMeta(p) {
  return `${esc(p.levels || p.courses.map(c => c.level).join(' · '))} · ${tr('단어 {n}개', { n: Number(p.words || 0).toLocaleString(uiLocale()) })} · ${fmtSize(packSize(p))}`;
}
// 받아 둔 중국어 팩 아래에 붙는 "한자 쓰기 연습(선택)" 줄
function strokeRow(p) {
  if (!strokeSize(p) || !isInstalled(p.id)) return '';
  const size = fmtSize(strokeSize(p)), has = hasStrokes(p);
  return `<div class="card pack-row stroke-row">
      <span class="pack-flag">✍️</span>
      <div class="grow"><b>${tr('한자 쓰기 연습 (선택)')}</b>
        <div class="small muted">${has ? tr('획순 데이터 {size} 받음', { size }) : tr('획순 데이터를 받으면 손으로 한자를 쓰는 문제가 나와요. 없어도 다른 문제로 다 배울 수 있어요.')}</div>
        ${has ? '' : `<button class="btn-small" data-strokes="${esc(p.id)}">⬇️ ${tr('획순 받기 ({size})', { size })}</button>`}</div>
      ${has ? `<div class="pack-act"><button class="btn-small ghost" data-strokes-del="${esc(p.id)}" aria-label="${tr('획순 지우기')}">🗑</button></div>` : ''}
    </div>`;
}
// 획순 받기 버튼 하나를 눌렀을 때: 버튼에 진행률을 보여 주고, 받으면 after()
async function getStrokes(btn, p, after) {
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = tr('받는 중…');
  try { await installStrokes(p, (d, t) => { btn.textContent = `${Math.round(d / t * 100)}%`; }); }
  catch (e) {
    btn.disabled = false; btn.textContent = label;
    return alert(tr('내려받지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.'));
  }
  if (btn.isConnected) after();
}
function packRow(p) {
  const inst = isInstalled(p.id), cur = lang && lang.id === p.id;
  const learned = state.langs[p.id] ? Object.keys(state.langs[p.id].words || {}).length : 0;
  const action = cur ? `<span class="badge known">${tr('배우는 중')}</span>`
    : inst ? `<button class="btn-small" data-use="${esc(p.id)}">${tr('배우기')}</button>`
    : `<button class="btn-small" data-get="${esc(p.id)}">⬇️ ${tr('받기')}</button>`;
  return `<div class="card pack-row" data-pack="${esc(p.id)}">
      <span class="pack-flag">${p.flag}</span>
      <div class="grow"><b>${esc(p.name)}</b> <span class="small muted">${esc(p.nativeName || '')}</span>
        <div class="small muted">${packMeta(p)}</div>
        ${learned ? `<div class="small">${tr('배운 단어 {n}개', { n: learned })}${inst ? '' : ` · ${tr('다시 받으면 이어서 해요')}`}</div>` : ''}
        <div class="pack-prog hidden"><i></i></div></div>
      <div class="pack-act">${action}${inst && !cur ? `<button class="btn-small ghost" data-del="${esc(p.id)}" aria-label="${tr('지우기')}">🗑</button>` : ''}</div>
    </div>`;
}
// 받기·배우기·지우기 버튼 연결. after: 끝나고 다시 그릴 화면
function bindPackRows(after) {
  on('[data-get]', 'click', async e => {
    const id = e.currentTarget.dataset.get, row = e.currentTarget.closest('.pack-row');
    $app.querySelectorAll('[data-get],[data-use],[data-del]').forEach(b => { b.disabled = true; });
    const btn = e.currentTarget, bar = row.querySelector('.pack-prog');
    bar.classList.remove('hidden');
    btn.textContent = tr('받는 중…');
    try {
      await installPack(id, (d, t) => { const pct = Math.round(d / t * 100); btn.textContent = `${pct}%`; bar.firstElementChild.style.width = pct + '%'; });
      await useCourse(id);
    } catch (er) {
      btn.textContent = tr('다시 시도');
      alert(tr('내려받지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.'));
      after();
    }
  });
  on('[data-strokes]', 'click', e => getStrokes(e.currentTarget, packById(e.currentTarget.dataset.strokes), after));
  on('[data-strokes-del]', 'click', async e => {
    const p = packById(e.currentTarget.dataset.strokesDel);
    if (!confirm(tr('획순 데이터를 지울까요? ({size})\n한자 쓰기 문제 대신 다른 문제가 나와요. 언제든 다시 받을 수 있어요.', { size: fmtSize(strokeSize(p)) }))) return;
    await removeStrokes(p);
    after();
  });
  on('[data-use]', 'click', e => useCourse(e.currentTarget.dataset.use));
  on('[data-del]', 'click', async e => {
    const p = packById(e.currentTarget.dataset.del);
    if (!confirm(tr('{L} 언어팩을 지울까요? ({size})\n학습 기록은 남아 있어서 다시 받으면 이어서 할 수 있어요.', { L: p.name, size: fmtSize(freedSize(p)) }))) return;
    await removePack(p.id);
    after();
  });
}
async function useCourse(id) {
  state.settings.lang = id; save();
  homeExpand.before = false; homeExpand.after = false;
  const ok = await loadLanguage(false);
  pickVoices();
  if (ok) { tab = 'learn'; home(); } else coursePicker();
}
function coursePicker() {
  tab = 'learn';
  filterLanguages();
  const me = nativeById(state.settings.native || 'ko');
  if (!languages.length) {
    // 아직 이 언어로 배우는 과정이 없을 때
    render(`
      <div class="picker-head">
        <div class="big-emoji">${me.flag}</div>
        <h1>${esc(me.name)}</h1>
        <p>${esc(me.soon)}</p>
      </div>
      <button class="btn-block" id="change-native">← ${esc(me.back)}</button>
      ${backHome()}
    `);
    on('#change-native', 'click', nativePicker);
    on('#back-home', 'click', () => go('learn'));
    return;
  }
  render(`
    <div class="picker-head">
      <div class="big-emoji">🌏</div>
      <h1>${tr('무엇을 배울까요?')}</h1>
      <p class="muted">${tr('배우고 싶은 언어만 내려받아요. 나중에 설정에서 더 받거나 지울 수 있어요.')}</p>
    </div>
    <div class="row spread native-now"><span class="small muted">${me.flag} ${tr('{L}로 배우는 과정', { L: esc(me.name) })}</span><button class="btn-small ghost" id="change-native">${tr('쓰는 언어 바꾸기')}</button></div>
    <div class="list packs">${languages.map(p => packRow(p) + strokeRow(p)).join('')}</div>
    ${backHome()}
  `, 'courses');
  on('#change-native', 'click', nativePicker);
  on('#back-home', 'click', () => go('learn'));
  bindPackRows(coursePicker);
}
/* ================= 내가 쓰는 언어 고르기 =================
   처음 켜면 먼저 묻습니다. 목록은 언어팩 목록에 나오는 언어(배우는 쪽·배울 쪽)로 자동으로 만들어져요.
   글자는 그 언어를 쓰는 사람이 읽을 수 있게 각 언어로 씁니다. */
const NATIVE_TEXT = {
  ko: { name: '한국어', flag: '🇰🇷', soon: '곧 준비할게요!', back: '다른 언어 고르기' },
  zh: { name: '中文', soon: '即将推出！', back: '选择其他语言' },
  en: { soon: 'Coming soon!', back: 'Choose another language' },
  ja: { soon: '準備中です！', back: '別の言語を選ぶ' },
  fr: { soon: 'Bientôt disponible !', back: 'Choisir une autre langue' },
  de: { soon: 'Bald verfügbar!', back: 'Andere Sprache wählen' },
  es: { soon: '¡Próximamente!', back: 'Elegir otro idioma' },
};
// 이미 배우던 언어가 있으면 고르기 화면에서 그냥 돌아갈 수 있게
const backHome = () => (lang ? `<button class="btn-ghost" id="back-home">${esc(lang.flag)} ${tr('{L} 계속 배우기', { L: esc(lang.name) })}</button>` : '');
function nativeById(code) {
  const p = allPacks.find(x => x.to === code);
  const t = NATIVE_TEXT[code] || {};
  return { code, name: t.name || (p && p.nativeName) || code, flag: t.flag || (p && p.flag) || '🏳️', soon: t.soon || 'Coming soon!', back: t.back || 'Choose another language' };
}
function nativeList() {
  const codes = [...new Set(allPacks.flatMap(p => [p.from, p.to]))];
  const ready = c => allPacks.some(p => p.from === c);
  // 과정이 있는 언어가 먼저, 나머지는 언어팩 순서대로
  return codes.sort((a, b) => ready(b) - ready(a)).map(c => ({ ...nativeById(c), ready: ready(c) }));
}
function nativePicker() {
  tab = 'learn';
  const cur = state.settings.native;
  render(`
    <div class="picker-head">
      <div class="big-emoji">🗣️</div>
      <h1>어떤 언어를 쓰세요?</h1>
      <p class="muted">What language do you speak? · 你说什么语言？ · 何語を話しますか？</p>
    </div>
    <div class="list packs">${nativeList().map(n => `<div class="card pack-row native-row ${n.code === cur ? 'on' : ''}" role="button" tabindex="0" data-native="${esc(n.code)}">
        <span class="pack-flag">${n.flag}</span>
        <div class="grow"><b>${esc(n.name)}</b>${n.ready ? '' : `<div class="small muted">${esc(n.soon)}</div>`}</div>
        ${n.code === cur ? '<span class="badge known">✓</span>' : ''}
      </div>`).join('')}</div>
    ${backHome()}
  `);
  on('#back-home', 'click', () => go('learn'));
  on('[data-native]', 'click', e => {
    state.settings.native = e.currentTarget.dataset.native; save();
    setUiLang(state.settings.native);
    filterLanguages();
    coursePicker();
  });
}
// 위쪽 국기를 누르면: 받아 둔 언어끼리 바로 바꾸기
function showCourseSheet(only) {  // only: 복습 팝업에서 열면 받아 둔 언어만
  const mine = languages.filter(p => isInstalled(p.id));
  const sheet = document.createElement('div');
  sheet.className = 'sheet-bg';
  sheet.innerHTML = `<div class="sheet">
      <h2>${tr('배울 언어 바꾸기')}</h2>
      <div class="list">${mine.map(p => `<div class="list-item plain course-item ${p.id === lang.id ? 'on' : ''}" role="button" tabindex="0" data-course="${esc(p.id)}">
        <span class="pack-flag">${p.flag}</span><span class="grow"><b>${esc(p.name)}</b><br><span class="small muted">${tr('배운 단어 {n}개', { n: state.langs[p.id] ? Object.keys(state.langs[p.id].words || {}).length : 0 })}</span></span>${p.id === lang.id ? '✓' : ''}</div>`).join('')}
        ${only === true ? '' : `<div class="list-item plain" role="button" tabindex="0" id="more-langs"><span class="pack-flag">➕</span><span class="grow">${tr('다른 언어 받기')}</span></div>`}
      </div>
    </div>`;
  document.body.appendChild(sheet);
  const close = () => sheet.remove();
  sheet.addEventListener('click', ev => { if (ev.target === sheet) close(); });
  sheet.querySelectorAll('[data-course]').forEach(el => el.addEventListener('click', () => { close(); if (el.dataset.course !== lang.id) useCourse(el.dataset.course); }));
  if (only !== true) sheet.querySelector('#more-langs').addEventListener('click', () => { close(); go('settings'); });
}
// 처음 켤 때 언어팩을 받는 동안 보여 주는 화면
function showBootProgress(p, d, t) {
  if (S) return;
  const pct = Math.round(d / t * 100);
  const el = document.getElementById('bootpct');
  if (el) { el.textContent = `${pct}%`; document.getElementById('bootbar').style.width = pct + '%'; return; }
  render(`<div class="spacer"></div><div class="center big-emoji">${p.flag}</div>
    <h2 class="center">${tr('{L} 언어팩 받는 중…', { L: esc(p.name) })} <span id="bootpct">${pct}%</span></h2>
    <div class="progress"><i id="bootbar" style="width:${pct}%"></i></div>
    <p class="center small muted">${tr('처음 한 번만 받아요 ({size})', { size: fmtSize(packSize(p)) })}</p><div class="spacer"></div>`);
}

/* ================= 세션 ================= */
let S = null;
/* 하던 것 이어서 하기: 전화나 다른 앱 때문에 안드로이드가 앱을 꺼도, 문제마다 적어 둔 자리에서 이어 합니다.
   스스로 그만두거나 끝내면 지우고, 그날이 지나거나 다른 언어로 바꾸면 쓰지 않습니다. */
const RESUME_KEY = 'daily-lang:session';
function keepSession() {
  if (S.kind === 'test') return;  // 실력 테스트는 처음부터
  try { localStorage.setItem(RESUME_KEY, JSON.stringify({ ...S, at: lang.id, day: dayKey(), spent: Date.now() - S.start, lesson: S.lesson ? S.lesson.key : null, words: S.words.map(w => w.id), missed: [...S.missed] })); } catch (e) {}
}
function dropSession() { try { localStorage.removeItem(RESUME_KEY); } catch (e) {} }
function keptSession() {
  try { const k = JSON.parse(localStorage.getItem(RESUME_KEY)); return k && lang && k.at === lang.id && k.day === dayKey() && k.i > 0 && k.i < k.ex.length ? k : null; } catch (e) { return null; }
}
function resumeSession() {
  const k = keptSession(), lesson = k && k.lesson && allLessons().find(l => l.key === k.lesson);
  if (!k || (k.lesson && !lesson)) { dropSession(); return home(); }
  closeReviewGate();
  const { at, day, spent, ...rest } = k;
  S = { ...rest, lesson: lesson || undefined, words: k.words.map(byId).filter(Boolean), missed: new Set(k.missed), start: Date.now() - spent };
  step();
}
function startSession(kind, lesson, pool, opt = {}) {
  let ex, ws, from, gate;
  if (kind === 'lesson' && lesson.kind === 'checkpoint') kind = 'unitTest';
  if (kind === 'lesson') { const m = mixReview(buildLesson(lesson), lesson); if (lesson.kind === 'new' && m.mixed.length) from = m.mixed; ex = mixSentencePicks(m.ex, m.mixed, 1); ws = lesson.words.concat(m.mixed); }
  else if (kind === 'review') { ({ ex, words: ws } = buildReview(pool || words)); mixSentencePicks(ex, ws, 2); }
  else if (kind === 'unitTest') ({ ex, words: ws, gate } = buildUnitTest(units[lesson.unit]));
  else if (kind === 'learn') ({ ex, words: ws, from } = buildLearn(opt.words));
  else if (kind === 'focus') ({ ex, words: ws } = buildFocus(pool || words, opt.modes, opt.first));
  else if (kind === 'weakSent') { ({ ex, words: ws } = buildWeakSentences(opt.list)); kind = 'focus'; }
  else if (kind === 'hard') { ex = pickHards(12).map(w => exHard(w)); ws = []; }
  else if (kind === 'test') ({ ex, words: ws } = opt.test || buildTest(opt.target));
  else { ({ ex, words: ws } = buildPractice()); mixSentencePicks(ex, ws, 2); }
  if (!ex.length) return home();
  closeReviewGate();
  if (updatePopup()) updatePopup().remove();  // 알림을 눌러 바로 들어온 때. 마치고 첫 화면으로 오면 다시 권합니다
  if (!isTest(kind) && kind !== 'hard') ({ ex, words: ws } = ensureSentences(ex, ws, from));
  if (['lesson', 'review', 'practice'].includes(kind)) mixHards(ex, kind === 'lesson' ? 4 : 6);
  if (!isTest(kind)) ex = teachFirst(ex);
  S = { kind, lesson, gate, ex, i: 0, words: ws, missed: new Set(), right: 0, total: 0, combo: 0, bestCombo: 0, start: Date.now() };
  if (kind === 'test') Object.assign(S, { target: opt.target, lives: (opt.test && opt.test.lives) || 1, wrong: 0 });
  step();
}
function header(e = S.ex[S.i]) {
  const pct = Math.round(S.i / S.ex.length * 100);
  const label = e && modeLabel(e.mode);
  return `
    <div class="topbar">
      <button class="btn-icon" id="quit" aria-label="${tr('그만하기')}">✕</button>
      <div class="grow progress"><i style="width:${pct}%"></i></div>
      ${S.kind === 'test' ? `<span class="combo" title="${tr('남은 기회')}">❤️ ${Math.max(0, S.lives - S.wrong)}</span>` : S.combo >= 3 ? `<span class="combo">🔥${S.combo}</span>` : ''}
      ${!isTest(S.kind) && seenWords().length && (!e || e.type !== 'intro') ? `<button class="btn-icon" id="peek" aria-label="${tr('앞에서 본 단어 다시 보기')}">📖</button>` : ''}
    </div>
    ${label ? `<span class="mode-tag">${S.kind === 'test' ? `⏩ ${tr('실력 테스트')} · ` : S.kind === 'unitTest' ? `🏆 ${tr('단원 시험')} · ` : ''}${e.w && e.w.phrase ? `${esc(e.w.topic)} · ` : ''}${e.mixed ? `🔁 ${tr('복습')} · ` : ''}${esc(label)}</span>` : ''}`;
}
// 이번 세션에서 앞서 나온 단어들 (지금 문제의 단어는 답이 보이지 않게 뺍니다)
function seenWords() {
  const cur = S.ex[S.i], hide = new Set(cur ? (cur.words || [cur.w]).filter(Boolean).map(w => w.id) : []);
  const out = new Map();
  S.ex.slice(0, S.i).forEach(e => (e.words || [e.w]).filter(Boolean).forEach(w => { if (!hide.has(w.id)) out.set(w.id, w); }));
  return [...out.values()];
}
function showSeen() {
  const ws = seenWords();
  const sheet = document.createElement('div');
  sheet.className = 'sheet-bg';
  sheet.innerHTML = `<div class="sheet seen-sheet">
      <h2>${tr('앞에서 본 단어')}</h2>
      <p class="small muted">${tr('눌러서 발음을 들어 보세요. 지금 문제의 단어는 빠져 있어요.')}</p>
      <div class="list">${ws.map(w => `<div class="list-item plain" role="button" tabindex="0" data-say="${esc(w.word)}"><span class="zh">${esc(w.word)}</span>${showReading(w) ? `<span class="py">${esc(w.reading)}</span>` : ''}<span class="grow">${esc(w.meaning)}</span></div>`).join('')}</div>
      <button class="btn-block" id="seen-close">${tr('문제로 돌아가기')}</button>
    </div>`;
  document.body.appendChild(sheet);
  sheet.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => speak(b.dataset.say)));
  const close = () => sheet.remove();
  sheet.addEventListener('click', ev => { if (ev.target === sheet) close(); });
  sheet.querySelector('#seen-close').addEventListener('click', close);
}
function bindQuit() {
  on('#peek', 'click', showSeen);
  on('#quit', 'click', () => {
    if (S.i === 0 || confirm(tr('지금 그만두면 이번 레슨 진행이 사라져요. 그만할까요?'))) { S = null; dropSession(); closeResult(); home(); }
  });
}
// 급하게 두 번 누른 손가락이 방금 바뀐 화면의 버튼까지 누르지 않게, 잠깐 누름을 받지 않습니다
let calmTimer = 0;
function calm(ms) {
  document.body.classList.add('calm');
  clearTimeout(calmTimer);
  calmTimer = setTimeout(() => document.body.classList.remove('calm'), ms);
}
function closeResult() { closeGloss(); document.querySelectorAll('.result').forEach(x => x.remove()); document.body.style.paddingBottom = ''; }
function step() {
  // "소리 문제 모두 건너뛰기"를 눌렀으면 남은 듣기·말하기는 보여 주지 않고 넘깁니다
  for (let e; S.mute && (e = S.ex[S.i]) && isSound(e);) passOne(e);
  if (S.i >= S.ex.length) return finish();
  keepSession(); calm(300);
  const e = S.ex[S.i];
  ({ intro: showIntro, choice: showChoice, match: showMatch, build: showBuild, type: showType, speak: showSpeak, write: showWrite })[e.type](e);
}
function next() { S.i++; step(); }
/* 듣기·말하기 건너뛰기: 소리를 듣거나 낼 수 없을 때 누릅니다.
   틀린 것으로 치지 않고 정답률·능력 기록에도 넣지 않습니다. 기억 기록은 gradeWords 가 뺍니다. */
const LISTEN_MODES = new Set(['listen', 'listenMeaning', 'listenSentence', 'tone', 'toneNumber', 'buildListen', 'dictation']);
const isSound = e => LISTEN_MODES.has(e.mode) || e.type === 'speak';
// more: 뒤에 소리 문제가 더 있으면 한 번에 모두 건너뛰는 버튼도 (이번 레슨·시험·퀴즈에서만)
const passAllButton = (cls = 'btn-icon') => `<button class="${cls}" id="pass-all">🔇 ${tr('소리 문제 모두 건너뛰기')}</button>`;
const passButton = more => `<button class="btn-icon" id="pass">⏭️ ${tr('건너뛰기')}</button>${more ? passAllButton() : ''}`;
const moreSound = () => S.ex.slice(S.i + 1).some(isSound);
function passOne(e) {
  // 실력 테스트와 단원 시험은 그냥 넘기면 안 푼 단어를 아는 것으로 치게 되므로, 같은 단어를 소리 없는 문제로 바꿔 냅니다
  if (isTest(S.kind)) { S.ex[S.i] = exChoice(e.w, e.mode === 'listenMeaning' ? 'meaning' : 'word'); return; }
  e.passed = true;
  S.i++;
}
function pass() { hush(); passOne(S.ex[S.i]); step(); }
function passAll() { S.mute = true; pass(); }

function wordBlock(w, withExample = true) {
  return `
    <div class="hanzi">${esc(w.word)}</div>
    ${showReading(w) ? `<div class="pinyin">${esc(w.reading)}</div>` : ''}
    <div class="meaning">${esc(w.meaning)}</div>
    <div class="row center-row">
      <button class="btn-icon speak" data-say="${esc(w.word)}">🔊 ${tr('단어')}</button>
      ${withExample ? `<button class="btn-icon speak" data-say-ex="1" data-say="${esc(w.ex)}">🔊 ${tr('예문')}</button>` : ''}
    </div>
    ${withExample ? exampleBox(w, 0) : ''}`;
}
// 예문 상자: 여러 예문을 ‹ › 로 넘겨 봅니다
function exampleBox(w, i) {
  const list = w.examples && w.examples.length ? w.examples : [{ zh: w.ex, py: w.exReading, ko: w.exMeaning }];
  const e = list[i];
  return `<div class="example" data-exw="${esc(w.id)}" data-exi="${i}">
      <span class="zh">${glossSentence(e.zh, w)}</span>
      ${e.py ? `<span class="muted small">${esc(e.py)}</span>` : ''}<span>${esc(e.ko)}</span>
      <div class="row ex-nav">
        <span class="hint left grow">${tr('단어를 누르면 뜻이 보여요')}</span>
        ${list.length > 1 ? `<button class="btn-icon ex-prev" ${i ? '' : 'disabled'} aria-label="${tr('이전 예문')}">‹</button><span class="small muted">${tr('예문')} ${i + 1}/${list.length}</span><button class="btn-icon ex-next" ${i < list.length - 1 ? '' : 'disabled'} aria-label="${tr('다음 예문')}">›</button>` : ''}
      </div>
    </div>`;
}
// 화면 어디서든 예문 상자의 ‹ › 와 🔊 예문 버튼이 동작하게
document.addEventListener('click', ev => {
  const btn = ev.target.closest('.ex-prev, .ex-next');
  if (!btn) return;
  const box = btn.closest('.example'), w = byId(box.dataset.exw);
  const i = Number(box.dataset.exi) + (btn.classList.contains('ex-next') ? 1 : -1);
  const tmp = document.createElement('div'); tmp.innerHTML = exampleBox(w, i);
  const nb = tmp.firstElementChild; box.replaceWith(nb);
  const say = nb.parentElement && nb.parentElement.querySelector('[data-say-ex]');
  if (say) say.dataset.say = w.examples[i].zh;
  bindSpeak(nb);
  if (state.settings.autoSpeak) speak(w.examples[i].zh);
});

// 새 단어 카드: ‹ 이전 단어 › 로 이번 레슨에서 소개한 단어를 다시 넘겨 볼 수 있어요
function showIntro(e, pos) {
  const list = [];
  S.ex.slice(0, S.i + 1).forEach(x => { if (x.type === 'intro' && !list.includes(x.w)) list.push(x.w); });
  const last = list.length - 1;
  if (pos == null || pos > last) pos = last;
  const w = list[pos], back = pos < last;
  render(`
    ${header()}
    <p class="tag">${back ? `📖 ${tr('앞에서 본 단어')} (${pos + 1}/${list.length})` : `✨ ${tr('새 단어')}`}</p>
    <section class="card word-card ${back ? '' : 'pop'}">${wordBlock(w)}</section>
    <div class="row intro-nav">
      <button class="btn-ghost" id="prev" ${pos > 0 ? '' : 'disabled'}>‹ ${tr('이전 단어')}</button>
      ${back ? `<button class="btn-ghost" id="fwd">${tr('다음 단어')} ›</button>` : ''}
    </div>
    <div class="spacer"></div>
    <button class="btn-block" id="next">${back ? tr('지금 단어로 돌아가기') : tr('알겠어요')}</button>
  `);
  bindQuit(); bindSpeak();
  if (state.settings.autoSpeak) setTimeout(() => speak(w.word), 200);
  on('#prev', 'click', () => showIntro(e, pos - 1));
  on('#fwd', 'click', () => showIntro(e, pos + 1));
  on('#next', 'click', () => (back ? showIntro(e) : next()));
}

function showChoice(e) {
  const w = e.w;
  const audio = (text, big = true) => big
    ? `<div class="row center-row"><button class="speaker" id="play">🔊</button><button class="speaker slow" id="slow">🐢</button></div>`
    : `<div class="row center-row"><button class="btn-icon speak" id="play">🔊 ${tr('듣기')}</button><button class="btn-icon speak" id="slow">🐢 ${tr('천천히')}</button></div>`;
  const prompts = {
    meaning: `<p class="q">${tr('무슨 뜻일까요?')}</p><div class="hanzi">${esc(w.word)}</div><button class="btn-icon speak center-self" data-say="${esc(w.word)}">🔊</button>`,
    word: `<p class="q">${tr('{L}로 뭘까요?', { L: esc(lang.name) })}</p><div class="meaning big">${esc(w.meaning)}</div>`,
    listen: `<p class="q">${tr('듣고 맞는 단어를 고르세요')}</p>${audio()}`,
    listenMeaning: `<p class="q">${tr('듣고 뜻을 고르세요')}</p>${audio()}`,
    tone: `<p class="q">${tr('성조가 맞는 발음을 고르세요')}</p><div class="hanzi">${esc(w.word)}</div>${audio(w.word, false)}`,
    toneNumber: `<p class="q">${tr('몇 성일까요? 잘 듣고 고르세요')}</p><div class="hanzi">${esc(w.word)}</div>${audio(w.word, false)}`,
    pinyinWord: `<p class="q">${tr(lang.script === 'hanzi' ? '이 발음의 한자는?' : '이렇게 읽는 단어는?')}</p><div class="pinyin big-py">${esc(w.reading)}</div>`,
    wordPinyin: `<p class="q">${tr('어떻게 읽을까요?')}</p><div class="meaning big">${esc(w.meaning)}</div><div class="hanzi md">${esc(w.word)}</div>`,
    truefalse: `<p class="q">${tr('뜻이 맞을까요?')}</p><div class="hanzi">${esc(w.word)}</div><div class="meaning big">= ${esc(e.shown)}</div>`,
    contextMeaning: `<p class="q">${tr('표시한 단어는 무슨 뜻일까요?')}</p><div class="cloze zh">${markWord(w.ex, w)}</div><button class="btn-icon speak center-self" data-say="${esc(w.ex)}">🔊</button>`,
    cloze: `<p class="q">${tr('빈칸에 들어갈 단어는?')}</p><div class="cloze zh">${esc(e.sentence)}</div><p class="center muted">${esc(w.exMeaning)}</p>`,
    sentenceMeaning: `<p class="q">${tr('이 문장은 무슨 뜻일까요?')}</p><div class="cloze zh">${glossSentence(w.ex, w)}</div><button class="btn-icon speak center-self" data-say="${esc(w.ex)}">🔊</button>`,
    listenSentence: `<p class="q">${tr('문장을 듣고 뜻을 고르세요')}</p>${audio()}`,
    koSentence: `<p class="q">${tr('{L}로 맞게 옮긴 문장은?', { L: esc(lang.name) })}</p><div class="meaning big">${esc(w.exMeaning)}</div>`,
  };
  const sentenceAudio = e.mode === 'listenSentence';
  const sayText = sentenceAudio ? w.ex : w.word;
  const grid = e.options.every(o => o.cls.includes('zh') && !o.cls.includes('sent') && o.label.length <= 4) || e.mode === 'truefalse';
  render(`
    ${header(e)}
    <section class="card word-card">${prompts[e.mode]}</section>
    <div class="options ${grid ? 'grid2' : ''}">
      ${e.options.map(o => {
        const b = `<button class="option ${o.cls}" data-v="${esc(o.v)}">${esc(o.label)}${o.reading ? `<span class="opt-py">${esc(o.reading)}</span>` : ''}</button>`;
        return e.mode === 'koSentence' && canSpeak() ? `<div class="option-row">${b}<button class="btn-icon speak" data-say="${esc(o.v)}" aria-label="${tr('듣기')}">🔊</button></div>` : b;
      }).join('')}
    </div>
    <div class="row center-row"><button class="btn-icon" id="idk">${tr('모르겠어요')}</button>${LISTEN_MODES.has(e.mode) ? passButton(moreSound()) : ''}</div>
    <div class="spacer"></div>
  `);
  bindQuit(); bindSpeak();
  if (['listen', 'listenMeaning', 'tone', 'toneNumber', 'listenSentence'].includes(e.mode)) {
    const vary = !sentenceAudio;
    autoSay(sayText, 0.85, vary);
    on('#play', 'click', () => speak(sayText, 0.85, vary));
    on('#slow', 'click', () => speak(sayText, 0.45, vary));
  }
  // btn 이 없으면 "모르겠어요": 틀린 것으로 기록하고 정답을 보여 줍니다
  const answer = btn => {
    const ok = !!btn && btn.dataset.v === e.answer;
    $app.querySelectorAll('.option').forEach(b => { b.disabled = true; if (b.dataset.v === e.answer) b.classList.add('correct'); });
    if (btn && !ok) btn.classList.add('wrong');
    document.getElementById('idk').parentElement.remove();
    const sentence = ['cloze', 'contextMeaning', 'sentenceMeaning', 'listenSentence', 'koSentence'].includes(e.mode);
    let note = '';
    if (e.mode === 'toneNumber') note = `${tr('성조')}: ${toneLabel(e.answer)}`;
    openOptions(e);
    if (e.mode === 'truefalse' && e.answer === 'X') note = `${w.word}: ${w.meaning}`;
    result(ok, w, { sentence, note, idk: !btn });
  };
  on('.option', 'click', ev => answer(ev.currentTarget));
  on('#idk', 'click', () => answer(null));
  on('#pass', 'click', pass);
  on('#pass-all', 'click', passAll);
}

function showMatch(e) {
  const left = shuffle(e.words), right = shuffle(e.words);
  render(`
    ${header()}
    <p class="q">${tr('짝을 맞춰 보세요')}</p>
    <div class="match">
      <div class="col">${left.map(w => `<button class="option zh" data-side="l" data-id="${esc(w.id)}">${esc(w.word)}</button>`).join('')}</div>
      <div class="col">${right.map(w => `<button class="option" data-side="r" data-id="${esc(w.id)}">${esc(w.meaning)}</button>`).join('')}</div>
    </div>
    <div class="spacer"></div>
  `);
  bindQuit();
  let sel = null, matched = 0, mistakes = 0;
  on('.match .option', 'click', ev => {
    const b = ev.currentTarget;
    if (b.disabled) return;
    if (b.dataset.side === 'l') speak(byId(b.dataset.id).word);
    if (!sel || sel.dataset.side === b.dataset.side) {
      if (sel) sel.classList.remove('sel');
      sel = b; b.classList.add('sel'); return;
    }
    if (sel.dataset.id === b.dataset.id) {
      [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('correct', 'gone'); x.disabled = true; });
      matched++; sfx('good');
      if (b.dataset.side === 'r') speak(byId(b.dataset.id).word);  // 짝을 맞히면 발음을 한 번 더
      if (matched === e.words.length) {
        const ok = mistakes === 0;
        S.total++; if (ok) { S.right++; S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo); } else S.combo = 0;
        setTimeout(next, 450);
      }
    } else {
      mistakes++; sfx('bad');
      const a = sel; [a, b].forEach(x => x.classList.add('wrong'));
      setTimeout(() => [a, b].forEach(x => x.classList.remove('wrong', 'sel')), 400);
    }
    sel = null;
  });
}

function showBuild(e) {
  const w = e.w;
  render(`
    ${header()}
    <p class="q">${e.listen ? tr('듣고 문장을 만들어 보세요') : tr('{L}로 옮겨 보세요', { L: esc(lang.name) })}</p>
    <section class="card build-prompt">
      ${e.listen
        ? `<div class="row center-row"><button class="speaker" id="play">🔊</button><button class="speaker slow" id="slow">🐢</button></div>`
        : `<p class="meaning big">${esc(w.exMeaning)}</p>`}
    </section>
    <div class="answer-line" id="line"></div>
    <div class="bank" id="bank">${e.tiles.map((t, i) => `<button class="tile zh" data-i="${i}">${esc(t)}</button>`).join('')}</div>
    <div class="row center-row"><button class="btn-icon" id="idk">${tr('모르겠어요')}</button>${e.listen ? passButton(moreSound()) : ''}</div>
    <div class="spacer"></div>
    <button class="btn-block" id="check" disabled>${tr('확인')}</button>
  `);
  bindQuit();
  if (e.listen) {
    autoSay(w.ex);
    on('#play', 'click', () => speak(w.ex));
    on('#slow', 'click', () => speak(w.ex, 0.5));
  }
  const line = document.getElementById('line'), bank = document.getElementById('bank'), check = document.getElementById('check');
  const placed = [];
  const refresh = () => { check.disabled = placed.length === 0; };
  bank.querySelectorAll('.tile').forEach(t => t.addEventListener('click', () => {
    if (t.classList.contains('used')) return;
    t.classList.add('used');
    const c = document.createElement('button');
    c.className = 'tile zh'; c.textContent = t.textContent;
    c.addEventListener('click', () => {
      if (check.dataset.locked) return;
      c.remove(); t.classList.remove('used');
      placed.splice(placed.indexOf(t), 1); refresh();
    });
    line.appendChild(c); placed.push(t); refresh();
    speak(t.textContent, 1);
  }));
  const submit = idk => {
    if (check.dataset.locked) return;
    check.dataset.locked = '1';
    const got = placed.map(t => t.textContent).join(lang.spaced ? ' ' : '');
    const ok = !idk && got === stripPunct(w.ex);
    bank.querySelectorAll('.tile').forEach(t => { t.disabled = true; });
    check.remove(); document.getElementById('idk').parentElement.remove();
    openTiles(line); openTiles(bank);
    result(ok, w, { sentence: true, idk });
  };
  check.addEventListener('click', () => submit(false));
  on('#idk', 'click', () => submit(true));
  on('#pass', 'click', pass);
  on('#pass-all', 'click', passAll);
}

/* 직접 입력하기(병음·히라가나·철자): 고르기보다 떠올리기가 더 오래 남는다 */
function showType(e) {
  const w = e.w, ty = lang.typing, R = lang.readingName, asWord = ty === 'spelling' || ty === 'hangul';  // asWord: 읽기가 아니라 단어를 씁니다
  const prompt = {
    type: `<div class="hanzi">${esc(w.word)}</div><div class="meaning">${esc(w.meaning)}</div>`,
    dictation: `<div class="row center-row"><button class="speaker" id="play">🔊</button><button class="speaker slow" id="slow">🐢</button></div>`,
    koType: `<div class="meaning big">${esc(w.meaning)}</div><p class="center muted">${ty === 'spelling' ? `<span class="hint-letters">${esc(spellingHint(w.word))}</span>` : ty === 'hangul' ? `<span class="hint-letters">${esc(choseongHint(w.word))}</span>` : `${[...(ty === 'kana' ? w.reading : w.word)].map(() => '□').join(' ')} (${tr('{n}글자', { n: [...(ty === 'kana' ? w.reading : w.word)].length })})`}</p>`,
  }[e.mode];
  const q = {
    type: tr(ty === 'pinyin' ? '병음을 입력해 보세요' : '어떻게 읽는지 히라가나로 써 보세요'),
    dictation: asWord ? tr('듣고 받아쓰세요') : tr('듣고 {R}로 받아쓰세요', { R }),
    koType: asWord ? tr('{L}로 써 보세요', { L: esc(lang.name) }) : tr('{L}로 어떻게 말할까요? {R}로 써 보세요', { L: esc(lang.name), R }),
  }[e.mode];
  const placeholder = tr({ pinyin: '예: ni3 hao3 → nǐ hǎo, 또는 nihao', kana: '예: taberu → たべる', spelling: '철자를 입력하세요', hangul: '예: 학교 또는 hakgyo' }[ty]);
  const hint = {
    pinyin: tr('성조는 숫자(1~4)로 써요. 성조 없이 써도 철자가 맞으면 정답이에요.'),
    kana: tr('로마자로 치면 히라가나로 바뀌어요. ん은 nn, 작은 っ는 자음 두 번(kitte), 장음 ー는 -'),
    hangul: tr('한글로 써도, 로마자로 써도 정답이에요. 띄어쓰기는 상관없어요.'),
    spelling: tr(lang.to === 'de' ? 'ä·ö·ü·ß 대신 ae·oe·ue·ss로 써도 돼요. 대소문자는 상관없어요.' : lang.to === 'en' ? '대소문자는 상관없어요.' : '악센트(é, ñ 등)를 빼고 써도 철자가 맞으면 정답이에요.'),
  }[ty];
  render(`
    ${header()}
    <p class="q">${q}</p>
    <section class="card word-card">${prompt}</section>
    <input class="type-input ${ty === 'kana' ? 'zh' : ''}" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="${ty === 'hangul' ? 'text' : 'latin'}" placeholder="${esc(placeholder)}">
    <p class="hint">${esc(hint)}</p>
    <div class="row center-row"><button class="btn-icon" id="idk">${tr('모르겠어요')}</button>${e.mode === 'dictation' ? passButton(moreSound()) : ''}</div>
    <div class="spacer"></div>
    <button class="btn-block" id="check" disabled>${tr('확인')}</button>
  `);
  bindQuit();
  if (e.mode === 'dictation') {
    autoSay(w.word, 0.8, true);
    on('#play', 'click', () => speak(w.word, 0.8, true));
    on('#slow', 'click', () => speak(w.word, 0.45, true));
  }
  const input = document.getElementById('ans'), check = document.getElementById('check');
  setTimeout(() => input.focus(), 50);
  const convert = ty === 'pinyin' ? numberToMarks : ty === 'kana' ? romajiToKana : null;
  input.addEventListener('input', () => {
    // ni3 → nǐ, taberu → たべる : 편하게 친 것을 바로 바꿔 줍니다
    if (convert) {
      const before = input.value, pos = input.selectionStart;
      const after = convert(before);
      if (after !== before) {
        input.value = after;
        const p2 = convert(before.slice(0, pos)).length;
        try { input.setSelectionRange(p2, p2); } catch (e) {}
      }
    }
    check.disabled = !input.value.trim();
  });
  const submit = giveUp => {
    if (check.dataset.locked) return;
    check.dataset.locked = '1';
    input.disabled = true; check.remove(); document.getElementById('idk').parentElement.remove();
    if (ty === 'kana') input.value = romajiToKana(input.value, true);
    const r = giveUp ? { ok: false, note: '' } : checkTyped(input.value, w);
    input.classList.add(r.ok ? 'correct' : 'wrong');
    result(r.ok, w, { note: r.note, idk: giveUp });
  };
  check.addEventListener('click', () => submit(false));
  input.addEventListener('keydown', ev => { if (ev.key === 'Enter' && input.value.trim()) submit(false); });
  on('#idk', 'click', () => submit(true));
  on('#pass', 'click', pass);
  on('#pass-all', 'click', passAll);
}

/* 음성 인식 결과 채점
   중국어·일본어: 문장은 글자의 70% 이상이 들렸으면, 단어는 같은 소리 단어(일본어는 읽기)가 들렸으면 정답
   알파벳 언어: 문장은 단어의 70% 이상, 단어는 그 단어(관사 없이)가 들렸으면 정답 */
function heardRight(raw, w, sent, target, sameSound) {
  if (lang.script === 'hangul') {  // 음성 인식은 띄어쓰기를 자주 다르게 적어서 붙여서 비교합니다
    const flat = t => t.replace(PUNCT_RE, '').replace(/\s/g, '');
    if (sent) return raw.some(t => { const got = flat(t); return tokenize(w.ex).filter(x => got.includes(x)).length >= Math.ceil(tokenize(w.ex).length * 0.7); });
    return raw.some(t => flat(t).includes(flat(w.word)));
  }
  if (lang.spaced) {
    const norm = t => ` ${t.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(PUNCT_RE, ' ').replace(/['’-]/g, ' ').replace(/\s+/g, ' ').trim()} `;
    if (sent) {
      const want = norm(w.ex).trim().split(' ');
      return raw.some(t => { const got = new Set(norm(t).trim().split(' ')); return want.filter(x => got.has(x)).length >= Math.ceil(want.length * 0.7); });
    }
    return raw.some(t => norm(t).includes(norm(w.core)) || norm(t).includes(norm(w.word)));
  }
  const alts = raw.map(t => t.replace(PUNCT_RE, '').replace(/\s/g, ''));
  if (sent) return alts.some(t => [...target].filter(ch => t.includes(ch)).length >= Math.ceil([...target].length * 0.7));
  if (lang.script === 'kana') return alts.some(t => t.includes(w.word) || toHira(t).includes(toHira(w.reading)));
  return alts.some(t => t.includes(w.word) || [...sameSound].some(x => t.includes(x)));
}
/* 소리 내어 말하기: 말로 해 본 것은 더 잘 기억된다(생성 효과) */
function showSpeak(e) {
  const w = e.w, sent = e.mode === 'speakSentence';
  const target = sent ? stripPunct(w.ex).replace(/\s/g, '') : w.word;
  render(`
    ${header()}
    <p class="q">${tr(sent ? '문장을 듣고 따라 말해 보세요' : '소리 내어 말해 보세요')}</p>
    <section class="card word-card">
      ${sent
        ? `<div class="cloze zh">${esc(w.ex)}</div><div class="pinyin">${esc(w.exReading)}</div><div class="meaning">${esc(w.exMeaning)}</div>`
        : `<div class="hanzi">${esc(w.word)}</div>${showReading(w) ? `<div class="pinyin">${esc(w.reading)}</div>` : ''}<div class="meaning">${esc(w.meaning)}</div>`}
      <button class="btn-icon speak center-self" data-say="${esc(sent ? w.ex : w.word)}">🔊 ${tr('먼저 듣기')}</button>
    </section>
    <div class="row center-row"><button class="mic" id="mic">🎤</button></div>
    <p class="hint" id="heard">${tr('버튼을 누르고 말하세요')}</p>
    <div class="spacer"></div>
    <button class="btn-ghost btn-block" id="pass">⏭️ ${tr('건너뛰기')}</button>
    ${moreSound() ? passAllButton('btn-ghost btn-block') : ''}
  `);
  bindQuit(); bindSpeak();
  const heard = document.getElementById('heard'), mic = document.getElementById('mic');
  const sameSound = new Set(lang.tones ? words.filter(x => pinyinParts(x.reading).letters === pinyinParts(w.reading).letters).map(x => x.word) : [w.word]);
  let tries = 0, done = false, busy = false;
  const finishSpeak = ok => {
    if (done) return; done = true;
    stopListening();
    mic.disabled = true; $app.querySelectorAll('#pass, #pass-all').forEach(b => b.remove());
    result(ok, w, { sentence: sent, note: ok ? '' : tr('괜찮아요. 발음을 듣고 한 번 더 따라 해 보세요.') });
  };
  if (sent) autoSay(w.ex, 0.8);
  mic.addEventListener('click', async () => {
    if (done || busy) return;
    busy = true;
    try {
      const raw = await listenOnce(() => { mic.classList.add('on'); heard.textContent = tr('듣고 있어요…'); });
      const ok = heardRight(raw, w, sent, target, sameSound);
      heard.textContent = `${tr('들린 말')}: ${raw[0] || tr('(없음)')}`;
      tries++;
      if (ok) finishSpeak(true);
      else if (tries >= 2) finishSpeak(false);
      else { heard.textContent += ` · ${tr('한 번 더 해 볼까요?')}`; sfx('bad'); }
    } catch (er) {
      heard.textContent = tr(er.message === 'denied' ? '마이크 권한이 필요해요. 아래 버튼으로 넘어갈 수 있어요.' : '음성 인식을 쓸 수 없어요. 아래 버튼으로 넘어가세요.');
    } finally { busy = false; mic.classList.remove('on'); }
  });
  const leave = fn => () => { if (done) return; done = true; stopListening(); fn(); };
  on('#pass', 'click', leave(pass));
  on('#pass-all', 'click', leave(passAll));
}

/* 한자 직접 쓰기 (Hanzi Writer)
   획순 데이터: 중국어 언어팩의 strokes.json → hanzi-writer-data CDN 순서로 찾습니다(새로 추가된 글자 대비). */
let strokeMap = null;  // 언어팩에 든 획순 데이터 { 글자: {strokes, medians} }
async function loadCharData(ch) {
  if (lang.strokes) {
    if (!strokeMap) { try { strokeMap = JSON.parse(await packFile(lang.strokes)); } catch (e) { strokeMap = {}; } }
    if (strokeMap[ch]) return strokeMap[ch];
  }
  // 예전 버전 앱에 들어 있던 위치 → hanzi-writer-data CDN
  const urls = [`vendor/hanzi-data/${ch}.json`, `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/${encodeURIComponent(ch)}.json`];
  for (const u of urls) { try { const r = await fetch(u); if (r.ok) return await r.json(); } catch (e) {} }
  throw new Error('no stroke data');
}
function showWrite(e) {
  const w = e.w, chars = [...w.word];
  let ci = 0, mistakes = 0;
  render(`
    ${header()}
    <p class="q">${tr('획순대로 써 보세요')}</p>
    <section class="card word-card">
      ${showReading(w) ? `<div class="pinyin">${esc(w.reading)}</div>` : ''}
      <div class="meaning">${esc(w.meaning)}</div>
      <div class="row center-row" id="pads">${chars.map((c, i) => `<div class="pad ${i === 0 ? 'on' : ''}" id="pad${i}"></div>`).join('')}</div>
      <div class="row center-row"><button class="btn-icon speak" id="demo">▶ ${tr('획순 보기')}</button><button class="btn-icon speak" id="bigw">${state.settings.bigWrite ? `🔎 ${tr('작게')}` : `🔍 ${tr('크게')}`}</button><button class="btn-icon speak" data-say="${esc(w.word)}">🔊</button></div>
    </section>
    <p class="hint" id="whint">${tr('칸 안에 손가락으로 한 획씩 그어 보세요')}</p>
    <div class="spacer"></div>
  `);
  bindQuit(); bindSpeak();
  // 보통: 글자 칸을 나란히 / 크게: 지금 쓸 글자 하나만 화면 가득
  const smallSize = Math.min(150, Math.floor((Math.min(window.innerWidth, 520) - 80) / chars.length));
  const bigSize = Math.max(smallSize, Math.min(Math.min(window.innerWidth, 520) - 56, Math.floor(window.innerHeight * 0.55), 440));
  const size = state.settings.bigWrite ? bigSize : smallSize;
  const writers = chars.map((c, i) => HanziWriter.create(`pad${i}`, c, {
    width: size, height: size, padding: 6, showOutline: true, showCharacter: false,
    strokeColor: getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#333',
    outlineColor: getComputedStyle(document.documentElement).getPropertyValue('--line').trim() || '#ddd',
    drawingColor: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#c8442f',
    highlightColor: getComputedStyle(document.documentElement).getPropertyValue('--good').trim() || '#2f8f5b',
    charDataLoader: (ch, ok, fail) => loadCharData(ch).then(ok).catch(fail),
  }));
  on('#demo', 'click', () => writers[ci].animateCharacter());
  const layout = () => {
    const big = !!state.settings.bigWrite, sz = big ? bigSize : smallSize;
    writers.forEach((wr, i) => {
      const el = document.getElementById(`pad${i}`);
      el.classList.toggle('hidden', big && i !== ci);
      wr.updateDimensions({ width: sz, height: sz, padding: big ? 10 : 6 });
    });
    document.getElementById('bigw').textContent = big ? `🔎 ${tr('작게')}` : `🔍 ${tr('크게')}`;
    $app.querySelector('.word-card').classList.toggle('write-big', big);
  };
  on('#bigw', 'click', () => { state.settings.bigWrite = !state.settings.bigWrite; save(); layout(); });
  layout();
  const startQuiz = () => {
    writers[ci].quiz({
      showHintAfterMisses: 2,
      onMistake: () => { mistakes++; },
      onComplete: () => {
        document.getElementById(`pad${ci}`).classList.remove('on');
        ci++;
        if (ci < chars.length) { document.getElementById(`pad${ci}`).classList.add('on'); layout(); startQuiz(); }
        else { const ok = mistakes <= 2 * chars.length; result(ok, w, { note: ok ? '' : tr('획순을 한 번 더 보고 다시 써 보세요.') }); }
      },
    });
  };
  startQuiz();
}

function result(ok, w, opt = {}) {
  let untilRight = false;
  S.total++;
  trackSkill(S.ex[S.i] && S.ex[S.i].mode, ok);
  trackWeak(S.ex[S.i] && S.ex[S.i].mode, ok, w);
  if (ok) { S.right++; S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo); sfx('good'); }
  else {
    S.combo = 0; sfx('bad'); S.missed.add(w.id);
    if (S.kind === 'test') {
      // 실력 테스트: 다시 묻지 않고, 허용 개수보다 많이 틀리면 바로 끝냅니다
      if (++S.wrong > S.lives) { S.failed = true; S.ex.length = S.i + 1; }
    } else if (S.kind === 'unitTest') {
      // 단원 시험: 이미 못 맞힌 단어는 이번에 더 묻지 않습니다(다시 배운 뒤 시험에 또 나와요)
      S.ex = S.ex.filter((e, i) => i <= S.i || e.w.id !== w.id);
    } else {
    // 틀린 단어는 다른 방향으로 한 번 더 묻습니다.
    const cur = S.ex[S.i] && S.ex[S.i].mode;
    untilRight = cur === 'koSentence' || !!w.hard;
    // 뜻에 맞는 문장 고르기는 같은 문장을 맞힐 때까지 다시 냅니다(보기는 새로 섞어서).
    const again = (opt.sentence ? ['build', 'cloze', 'sentenceMeaning'] : ['meaning', 'word', 'listen', 'listenMeaning', 'pinyinWord']).filter(m => m !== cur);
    // 끝까지 미루지 않고 3~5문제 뒤에 다시 (짧은 간격으로 한 번 더 떠올리기)
    S.ex.splice(Math.min(S.ex.length, S.i + 3 + Math.floor(Math.random() * 3)), 0, w.hard ? exHard(w, cur) : untilRight ? { ...exChoice(w, 'koSentence'), mixed: S.ex[S.i].mixed } : makeEx(w, pick(again)));
    }
  }
  // 맞혔든 틀렸든 정답의 발음을 한 번 더 들려줍니다
  const said = opt.sentence ? w.ex : w.word;
  if (state.settings.autoSpeak) speak(said);
  const cheers = ['좋아요!', '정확해요!', '완벽해요!', '잘했어요!', '훌륭해요!'].map(x => tr(x));
  const sents = sentsOf(S.ex[S.i], w);
  openPrompt(w);
  const panel = document.createElement('div');
  panel.className = `result ${ok ? 'good' : 'bad'}`;
  panel.innerHTML = `
    <div class="result-inner">
      <p class="result-title">${ok ? `✅ ${pick(cheers)}${S.combo >= 3 ? ` ${tr('{n}연속!', { n: S.combo })}` : ''}` : `${opt.idk ? '💡' : '❌'} ${tr('정답은')}`}</p>
      ${opt.sentence
        ? `<p class="zh result-zh">${glossLine(lineOf(w), w)} <button class="btn-icon speak" data-say="${esc(w.ex)}">🔊</button></p><p class="small">${esc(w.exReading)}</p><p class="result-mean">${esc(w.exMeaning)}</p>
           ${w.phrase ? '' : `<p class="result-word small"><span class="zh">${tokSpan(w.word, w)}</span> ${showReading(w) ? `<span class="py">${esc(w.reading)}</span>` : ''} ${esc(w.meaning)}</p>`}`
        : `<p class="result-head"><span class="zh result-zh">${tokSpan(w.word, w)}</span> ${showReading(w) ? `<span class="py">${esc(w.reading)}</span>` : ''} <button class="btn-icon speak" data-say="${esc(w.word)}">🔊</button></p>
           <p class="result-mean">${esc(w.meaning)}</p>`}
      ${opt.note ? `<p class="small">${esc(opt.note)}</p>` : ''}
      ${ok || S.kind === 'test' ? '' : `<p class="small">${tr(S.kind === 'unitTest' ? '틀린 단어는 배운 뒤에 시험에 다시 나와요.' : untilRight ? '이 문장은 맞힐 때까지 다시 나와요.' : '이 단어는 조금 뒤에 한 번 더 나와요.')}</p>`}
      <p class="small result-tip">👆 ${tr('모르는 단어를 누르면 뜻이 보이고, 복습에 더 자주 나와요.')}</p>
      ${sents.length ? sentPicker(sents) : ''}
      <button class="btn-block" id="cont">${tr('계속')}</button>
    </div>`;
  document.body.appendChild(panel);
  calm(400);
  bindSpeak(panel);
  bindSentPicker(panel, sents, () => { document.body.style.paddingBottom = panel.offsetHeight + 'px'; });
  // 결과창이 아래 보기를 가리지 않게: 결과창 높이만큼 아래 여백을 늘려 끝까지 스크롤되게 하고,
  // 정답 보기가 결과창에 가려 있으면 그만큼 올려 보여 줍니다.
  const shelf = panel.offsetHeight;
  document.body.style.paddingBottom = shelf + 'px';
  const target = document.querySelector('#app .option.correct:not(.gone)') || [...document.querySelectorAll('#app .option')].pop();
  if (target) {
    const r = target.getBoundingClientRect(), hidden = r.bottom - (innerHeight - shelf - 12);
    if (hidden > 0) scrollBy({ top: Math.min(hidden, Math.max(0, r.top - 12)), behavior: 'smooth' });
  }
  const cont = panel.querySelector('#cont');
  let gone = false;
  const go = () => { if (gone) return; gone = true; closeResult(); next(); };
  cont.addEventListener('click', go);
  setTimeout(() => cont.focus(), 50);
}

/* 기억 기록: 세션 한 번에 단어당 한 번만 반영 */
function gradeWords(s) {
  const p = L().words, t = dayKey();
  // 건너뛰기만 하고 한 번도 풀지 않은 단어는 맞힌 것도 틀린 것도 아니라서 기록을 그대로 둡니다(복습할 때가 됐으면 계속 나와요)
  const idsOf = e => (e.words || [e.w]).filter(Boolean).map(w => w.id);
  const solved = new Set(s.ex.filter(e => !e.passed && e.type !== 'intro').flatMap(idsOf));
  const passed = new Set(s.ex.filter(e => e.passed).flatMap(idsOf).filter(id => !solved.has(id)));
  s.words.filter(w => !passed.has(w.id)).forEach(w => { p[w.id] = updateMemory(p[w.id], !s.missed.has(w.id), t); });
  s.ex.slice(0, s.i).forEach(e => { if (e.type === 'intro' && p[e.w.id]) { delete p[e.w.id].fresh; p[e.w.id].reps = p[e.w.id].reps || 1; } });  // 단어 카드를 봤음
  // 실전 표현은 단어 수·통계에 섞이지 않게 따로 둡니다
  const ps = new Set(s.ex.filter(e => e.w && e.w.phrase && !e.w.hard && !passed.has(e.w.id)).map(e => e.w.id));
  // 이해 못한 문장: 이번에 새로 고른 것(오늘 표시)은 그대로 두고, 문제로 나온 것만 반영
  const h = L().hard || {};
  new Set(s.ex.filter(e => e.w && e.w.hard && !passed.has(e.w.id)).map(e => e.w.id)).forEach(id => { if (h[id] && !(h[id].miss === t && !s.missed.has(id))) h[id] = updateMemory(h[id], !s.missed.has(id), t); });
  if (ps.size) { const q = L().phrases || (L().phrases = {}); ps.forEach(id => { q[id] = updateMemory(q[id], !s.missed.has(id), t); }); }
}

function addXp(gain) {
  const before = todayXp();
  state.xp.total += gain;
  state.xp.days[dayKey()] = before + gain;
  const goalHit = before < state.settings.dailyGoal && before + gain >= state.settings.dailyGoal;
  const t = dayKey();
  let streakUp = false;
  if (state.streak.last !== t) {
    state.streak.count = state.streak.last === addDays(t, -1) ? state.streak.count + 1 : 1;
    state.streak.last = t; streakUp = true;
    state.streak.best = Math.max(state.streak.best || 0, state.streak.count);
  }
  return { goalHit, streakUp };
}
function finishTest(s) {
  const pass = !s.failed && s.wrong <= s.lives;
  const u = units[s.target];
  const skipped = pass ? applySkip(s) : 0;
  const { goalHit, streakUp } = addXp(pass ? 15 : 5);
  save();
  sfx(pass ? 'done' : 'bad');
  homeExpand.before = false; homeExpand.after = false;
  render(`
    <div class="spacer"></div>
    ${pass ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>` : ''}
    <div class="big-emoji pop">${pass ? '⏩' : '💪'}</div>
    <h1 class="center">${pass ? tr('테스트 통과!') : tr('이번엔 아쉬워요')}</h1>
    <p class="center muted">${pass
      ? tr('단원 {n}개를 건너뛰었어요. 이제 단원 {u}부터 시작해요.', { n: skipped, u: s.target + 1 })
      : tr('{a}문제 중 {b}개를 틀려서 테스트가 끝났어요. 차례로 배우거나 다시 도전해 보세요.', { a: s.total, b: s.wrong })}</p>
    <section class="stats">
      <div class="card stat xp"><b>+${pass ? 15 : 5}</b><span>XP</span></div>
      <div class="card stat"><b>${s.right}/${s.total}</b><span>${tr('맞힌 문제')}</span></div>
      <div class="card stat"><b>${u.emoji}</b><span>${esc(u.level)} · ${tr('단원 {n}', { n: u.index + 1 })}</span></div>
    </section>
    ${streakUp ? `<section class="card center streak-card pop"><b>🔥 ${tr('{n}일 연속 학습!', { n: state.streak.count })}</b></section>` : ''}
    ${goalHit ? `<section class="card center pop"><b>⚡ ${tr('오늘 목표 달성!')}</b></section>` : ''}
    ${s.missed.size ? `<section class="card"><h2>${tr('헷갈린 단어')}</h2><div class="list">
      ${[...s.missed].map(byId).filter(Boolean).map(w => `<button class="list-item plain" data-say="${esc(w.word)}"><span class="zh">${esc(w.word)}</span>${showReading(w) ? `<span class="py">${esc(w.reading)}</span>` : ''}<span class="grow">${esc(w.meaning)}</span></button>`).join('')}
    </div>${pass ? `<p class="small muted">${tr('이 단어들은 내일 복습에 나와요.')}</p>` : ''}</section>` : ''}
    <div class="spacer"></div>
    ${pass ? '' : `<button class="btn-ghost btn-block" id="retry">${tr('다시 도전')}</button>`}
    <button class="btn-block" id="home">${tr('계속하기')}</button>
  `);
  bindSpeak();
  on('#home', 'click', home);
  on('#retry', 'click', () => startSession('test', null, null, { target: s.target, test: buildTest(s.target) }));
}

function finish() {
  const s = S; S = null;
  dropSession();
  if (s.kind === 'test') return finishTest(s);
  if (s.kind === 'unitTest') return finishUnitTest(s);
  gradeWords(s);
  if (s.kind === 'learn') s.ex.forEach(e => { const c = e.type === 'intro' && cardOf(e.w); if (c) c.relearned = 1; });
  if (s.kind === 'learn') s.missed.forEach(id => { const c = L().words[id]; if (c) c.relearned = 1; });  // 배우다 틀린 것은 그 자리에서 다시 풀었으니 시험에서 확인
  const acc = s.total ? s.right / s.total : 1;
  const none = !s.total && s.ex.some(e => e.passed);  // 모두 건너뛰어서 푼 문제가 없음
  const stars = none ? 1 : acc >= 0.95 ? 3 : acc >= 0.8 ? 2 : 1;
  let xp = 10;
  if (s.kind === 'lesson') {
    const prev = L().lessons[s.lesson.key];
    xp = prev ? 5 : 10;  // 이미 끝낸 레슨 반복으로 XP를 쌓기만 하는 걸 막기 위해 절반
    L().lessons[s.lesson.key] = { stars: Math.max(stars, prev ? prev.stars : 0), plays: (prev ? prev.plays : 0) + 1 };
  } else if (s.kind === 'practice' || s.kind === 'focus' || s.kind === 'hard' || s.kind === 'learn') xp = 5;
  const gain = xp + (stars === 3 ? 5 : 0) + (s.bestCombo >= 10 ? 3 : 0);
  const { goalHit, streakUp } = addXp(gain);
  if (!none && (s.kind === 'review' || s.kind === 'hard')) { L().reviewed = dayKey(); gateOn = false; }  // 오늘의 필수 복습 끝(모두 건너뛴 것은 빼고)
  save();
  sfx('done');
  const due = dueWords().length;  // 아직 복습이 쌓여 있으면 이어서 하도록
  const secs = Math.round((Date.now() - s.start) / 1000);
  // 모르는 단어를 배우던 중이면 남은 단어 → 시험 순서로 이어 줍니다
  const more = s.kind === 'learn' ? (s.lesson ? toLearn(units[s.lesson.unit]) : skippedWords()) : [];
  const then = more.length ? `🌱 ${tr('모르는 단어 {n}개 배우기', { n: more.length })}` : s.kind === 'learn' && s.lesson ? `📝 ${tr('시험 보기')}` : '', rev = !then && due >= REVIEW_FIRST;
  render(`
    <div class="spacer"></div>
    <div class="confetti" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
    <div class="big-emoji pop">${stars === 3 ? '🏆' : stars === 2 ? '🎉' : '💪'}</div>
    <h1 class="center">${tr(s.kind === 'lesson' ? '레슨 완료!' : s.kind === 'review' ? '복습 완료!' : '연습 완료!')}</h1>
    ${s.kind === 'lesson' ? `<p class="center stars big-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</p>` : ''}
    <section class="stats">
      <div class="card stat xp"><b>+${gain}</b><span>XP</span></div>
      <div class="card stat"><b>${none ? '–' : `${Math.round(acc * 100)}%`}</b><span>${tr('정답률')}</span></div>
      <div class="card stat"><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b><span>${tr('걸린 시간')}</span></div>
    </section>
    ${streakUp ? `<section class="card center streak-card pop"><b>🔥 ${tr('{n}일 연속 학습!', { n: state.streak.count })}</b><p class="small muted">${tr('내일도 한입만 하면 이어져요')}</p></section>` : ''}
    ${goalHit ? `<section class="card center pop"><b>⚡ ${tr('오늘 목표 달성!')}</b></section>` : ''}
    ${s.missed.size ? `<section class="card"><h2>${tr('헷갈린 단어')}</h2><div class="list">
      ${[...s.missed].map(byId).filter(Boolean).map(w => `<button class="list-item plain" data-say="${esc(w.word)}"><span class="zh">${esc(w.word)}</span>${showReading(w) ? `<span class="py">${esc(w.reading)}</span>` : ''}<span class="grow">${esc(w.meaning)}</span></button>`).join('')}
    </div><p class="small muted">${tr('이 단어들은 내일 복습에 나와요.')}</p></section>` : ''}
    <div class="spacer"></div>
    ${then ? `<button class="btn-block" id="then">${then}</button>` : ''}
    ${rev ? `<button class="btn-block" id="more-review">🔁 ${tr('복습')} (${due})</button>` : ''}
    <button class="${rev || then ? 'btn-ghost ' : ''}btn-block" id="home">${tr('계속하기')}</button>
  `);
  bindSpeak();
  on('#then', 'click', () => (more.length ? startLearn(more, s.lesson) : startSession('lesson', s.lesson)));
  on('#more-review', 'click', () => startSession('review'));
  on('#home', 'click', home);
}

/* ================= 스피드 퀴즈 =================
   60초 동안 배운 단어를 여러 방향(O/X, 중→한, 한→중, 듣기)으로 빠르게 맞히는 게임.
   빠르게 떠올리는 연습은 단어를 "알아보는" 수준에서 "바로 꺼내 쓰는" 수준으로 올려 줍니다. */
const SPEED_SECONDS = 60, SPEED_MIN_WORDS = 8;
let SQ = null;
function speedPool() { return words.filter(w => cardOf(w) && !needsCard(w)); }
function speedQuestion() {
  const pool = speedPool();
  let w;
  do { w = pick(pool); } while (pool.length > 1 && SQ.last === w.id);
  SQ.last = w.id;
  const modes = ['truefalse', 'truefalse', 'meaning', 'word'].concat(canSpeak() && !SQ.mute ? ['listen'] : []);
  return exChoice(w, pick(modes));
}
function startSpeed() {
  if (speedPool().length < SPEED_MIN_WORDS) return;
  SQ = { score: 0, wrong: 0, combo: 0, best: 0, end: Date.now() + SPEED_SECONDS * 1000, missed: new Set(), last: null };
  let tick = Date.now();
  SQ.timer = setInterval(() => {
    const now = Date.now();
    if (SQ.paused) SQ.end += now - tick;  // 정답을 보여 주는 동안은 시계를 멈춥니다
    tick = now;
    const left = Math.max(0, Math.ceil((SQ.end - Date.now()) / 1000));
    const el = document.getElementById('sq-time');
    if (el) { el.textContent = left; el.parentElement.style.setProperty('--p', left / SPEED_SECONDS); el.parentElement.classList.toggle('hurry', left <= 10); }
    if (left <= 0) speedEnd();
  }, 200);
  speedStep();
}
function speedStep() {
  if (!SQ) return;
  const e = SQ.cur = speedQuestion(), w = e.w;
  const prompt = {
    truefalse: `<div class="hanzi">${esc(w.word)}</div><div class="meaning big">= ${esc(e.shown)}</div>`,
    meaning: `<div class="hanzi">${esc(w.word)}</div>`,
    word: `<div class="meaning big">${esc(w.meaning)}</div>`,
    listen: `<div class="row center-row"><button class="speaker" id="play">🔊</button></div>`,
  }[e.mode];
  render(`
    <div class="topbar">
      <button class="btn-icon" id="sq-quit" aria-label="${tr('그만하기')}">✕</button>
      <div class="grow sq-score"><b>${SQ.score}</b> ${tr('점')} ${SQ.combo >= 3 ? `<span class="combo">🔥${SQ.combo}</span>` : ''}</div>
      <div class="sq-clock" style="--p:${Math.max(0, (SQ.end - Date.now()) / 1000 / SPEED_SECONDS)}"><span id="sq-time">${Math.max(0, Math.ceil((SQ.end - Date.now()) / 1000))}</span></div>
    </div>
    <span class="mode-tag">${esc(modeLabel(e.mode))}</span>
    <section class="card word-card">${prompt}</section>
    <div class="options ${e.mode === 'truefalse' || e.mode === 'word' || e.mode === 'listen' ? 'grid2' : ''}">
      ${e.options.map(o => `<button class="option ${o.cls}" data-v="${esc(o.v)}">${esc(o.label)}</button>`).join('')}
    </div>
    <div class="row center-row"><button class="btn-icon" id="idk">${tr('모르겠어요')}</button>${e.mode === 'listen' ? passButton(true) : ''}</div>
    <div class="spacer"></div>
  `);
  on('#sq-quit', 'click', () => { clearInterval(SQ.timer); SQ = null; profile(); });
  if (e.mode === 'listen') { autoSay(w.word, 0.9, true); on('#play', 'click', () => speak(w.word, 0.9, true)); }
  const answer = btn => {
    if (!SQ) return;
    const ok = !!btn && btn.dataset.v === e.answer;
    document.getElementById('idk').parentElement.remove();
    $app.querySelectorAll('.option').forEach(b => { b.disabled = true; if (b.dataset.v === e.answer) b.classList.add('correct'); });
    if (ok) { SQ.score++; SQ.combo++; SQ.best = Math.max(SQ.best, SQ.combo); sfx('good'); }
    else { if (btn) { btn.classList.add('wrong'); SQ.end -= 3000; } SQ.wrong++; SQ.combo = 0; SQ.missed.add(w.id); sfx('bad'); }  // 모르겠어요는 시간을 깎지 않아요
    // 맞혀도 틀려도 정답을 잠깐 보여 주고 발음을 들려줍니다. 이 시간은 60초에서 빼지 않아요.
    const card = $app.querySelector('.word-card');
    card.innerHTML = `<div class="hanzi">${esc(w.word)}</div>${showReading(w) ? `<div class="py big">${esc(w.reading)}</div>` : ''}<div class="meaning big">${esc(w.meaning)}</div>`;
    card.classList.add(ok ? 'sq-good' : 'sq-bad');
    if (state.settings.autoSpeak) speak(w.word, 0.9);
    const pause = ok ? 1000 : 1600;
    SQ.paused = true;
    setTimeout(() => { if (SQ) SQ.paused = false; speedStep(); }, pause);
  };
  on('.option', 'click', ev => answer(ev.currentTarget));
  on('#idk', 'click', () => answer(null));
  on('#pass', 'click', () => { hush(); speedStep(); });
  on('#pass-all', 'click', () => { SQ.mute = true; hush(); speedStep(); });
}
function speedEnd() {
  if (!SQ) return;
  clearInterval(SQ.timer);
  const q = SQ; SQ = null;
  const lang0 = L();
  const prevBest = lang0.speedBest || 0, record = q.score > prevBest;
  if (record) lang0.speedBest = q.score;
  const gain = Math.min(15, Math.ceil(q.score / 2));
  const before = todayXp();
  state.xp.total += gain; state.xp.days[dayKey()] = before + gain;
  const t = dayKey();
  if (q.score > 0 && state.streak.last !== t) {
    state.streak.count = state.streak.last === addDays(t, -1) ? state.streak.count + 1 : 1;
    state.streak.last = t; state.streak.best = Math.max(state.streak.best || 0, state.streak.count);
  }
  save(); sfx('done');
  render(`
    <div class="spacer"></div>
    <div class="big-emoji pop">${record ? '🏆' : '⏱️'}</div>
    <h1 class="center">${tr(record ? '최고 기록!' : '시간 끝!')}</h1>
    <section class="stats">
      <div class="card stat xp"><b>+${gain}</b><span>XP</span></div>
      <div class="card stat"><b>${q.score}</b><span>${tr('맞힌 수')}</span></div>
      <div class="card stat"><b>${Math.max(prevBest, q.score)}</b><span>${tr('최고 기록')}</span></div>
    </section>
    ${q.missed.size ? `<section class="card"><h2>${tr('틀린 단어')}</h2><div class="list">
      ${[...q.missed].map(byId).filter(Boolean).map(w => `<button class="list-item plain" data-say="${esc(w.word)}"><span class="zh">${esc(w.word)}</span>${showReading(w) ? `<span class="py">${esc(w.reading)}</span>` : ''}<span class="grow">${esc(w.meaning)}</span></button>`).join('')}
    </div></section>` : ''}
    <div class="spacer"></div>
    <button class="btn-block" id="again">${tr('한 판 더')}</button>
    <button class="btn-block btn-ghost" id="home">${tr('그만하기')}</button>
  `);
  bindSpeak();
  on('#again', 'click', startSpeed);
  on('#home', 'click', home);
}

/* ================= 단어장 ================= */
let wordFilter = 'all', wordQuery = '';
function wordList() {
  tab = 'words';
  const p = L().words, t = dayKey();
  const badge = w => {
    const c = p[w.id];
    if (!c) return `<span class="badge">${tr('아직')}</span>`;
    const r = Math.round(recall(c, t) * 100);
    if (c.s >= KNOWN_STABILITY) return `<span class="badge known">${tr('외움')} ${r}%</span>`;
    return `<span class="badge learning">${tr('기억')} ${r}%</span>`;
  };
  const levels = [...new Set(units.map(u => u.level))];
  const shown = units.filter(u => wordFilter === 'all' || u.level === wordFilter);
  const item = w => `
        <button class="card list-item" data-word="${esc(w.id)}">
          <span class="zh">${esc(w.word)}</span>
          <span class="grow">${showReading(w) ? `<span class="py">${esc(w.reading)}</span>` : ''}<br><span class="small">${esc(w.meaning)}</span></span>
          ${badge(w)}
        </button>`;
  // 악센트·성조를 빼고 쳐도 찾습니다
  const plain = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  const draw = () => {
    const q = plain(wordQuery), box = document.getElementById('wl');
    if (!q) { box.innerHTML = shown.map(u => `
      <h2 class="section-title">${u.emoji} ${esc(u.title)} <span class="small muted">${esc(u.level)}</span></h2>
      <div class="list">${u.words.map(item).join('')}</div>`).join(''); return; }
    // 그 말로 시작하는 단어 → 뜻이 그 말인 단어 → 나머지
    const hits = shown.flatMap(u => u.words).map(w => {
      const a = [plain(w.word), plain(coreOf(w.word)), plain(w.reading || ''), plain(w.meaning)];
      return { w, k: a[0] === q || a[1] === q ? 0 : senses(w.meaning).some(m => plain(m) === q) ? 1 : a[0].startsWith(q) || a[1].startsWith(q) ? 2 : a.some(x => x.includes(q)) || a[2].replace(/ /g, '').includes(q) ? 3 : 9 };
    }).filter(x => x.k < 9).sort((a, b) => a.k - b.k);
    const MAX = 50;
    box.innerHTML = !hits.length ? `<p class="center muted">${tr('찾는 단어가 없어요.')}</p>`
      : `<div class="list">${hits.slice(0, MAX).map(x => item(x.w)).join('')}</div>${hits.length > MAX ? `<p class="hint">${tr('{n}개 가운데 {m}개만 보여요. 더 길게 써 보세요.', { n: hits.length, m: MAX })}</p>` : ''}`;
  };
  const y = scrollY;
  const kept = render(`
    ${topStats()}
    <h1>${tr('단어장')}</h1>
    <div class="seg">${['all', ...levels].map(l => `<button data-filter="${esc(l)}" class="${wordFilter === l ? 'on' : ''}">${l === 'all' ? tr('전체') : esc(l)}</button>`).join('')}</div>
    <input class="type-input find" id="find" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="🔍 ${tr('단어나 뜻으로 찾기')}" aria-label="${tr('단어나 뜻으로 찾기')}" value="${esc(wordQuery)}">
    <p class="small muted">${tr('기억 %는 지금 이 단어를 떠올릴 수 있을 확률을 추정한 값이에요.')}</p>
    <div class="stack" id="wl"></div>
    ${navBar()}
  `, `words:${lang.id}`);
  bindNav(); bindSpeak();
  on('[data-filter]', 'click', e => { wordFilter = e.currentTarget.dataset.filter; wordList(); });
  draw();
  if (kept) scrollTo(0, y);  // 목록을 그린 뒤라야 보던 자리로 갈 수 있어요
  const find = document.getElementById('find');
  let wait = 0;
  find.addEventListener('input', () => { wordQuery = find.value; clearTimeout(wait); wait = setTimeout(draw, 120); });
  find.addEventListener('keydown', e => { if (e.key === 'Enter') find.blur(); });  // 글자판을 내려 결과를 보게
  document.getElementById('wl').addEventListener('click', e => { const b = e.target.closest('[data-word]'); if (b) showWordSheet(byId(b.dataset.word)); });
}
// 단어장에서 단어를 누르면: 발음, 뜻, 예문 여러 개
// 업데이트가 적용된 뒤 처음 켜졌을 때 "업데이트 완료" 팝업
function showUpdatedPopup() {
  const KEY = 'daily-lang:seen-version';
  let prev = null;
  try { prev = localStorage.getItem(KEY); localStorage.setItem(KEY, APP_VERSION); } catch (e) { return; }
  if (!prev || prev === APP_VERSION || !newerThan(APP_VERSION, prev)) return;
  const notes = CHANGES.filter(([v]) => newerThan(v, prev) && !newerThan(v, APP_VERSION));
  const sheet = document.createElement('div');
  sheet.className = 'sheet-bg';
  sheet.innerHTML = `<div class="sheet updated-sheet">
      <div class="center big-emoji">🎉</div>
      <h2 class="center">${tr('업데이트 완료!')}</h2>
      <p class="center muted">v${esc(prev)} → <b>v${esc(APP_VERSION)}</b></p>
      ${changesHtml(notes)}
      <button class="btn-block" id="upd-ok">${tr('알겠어요')}</button>
    </div>`;
  document.body.appendChild(sheet);
  const close = () => sheet.remove();
  sheet.addEventListener('click', ev => { if (ev.target === sheet) close(); });
  sheet.querySelector('#upd-ok').addEventListener('click', close);
}
function showWordSheet(w) {
  speak(w.word);
  const sheet = document.createElement('div');
  sheet.className = 'sheet-bg';
  sheet.innerHTML = `<div class="sheet word-sheet">${wordBlock(w)}<button class="btn-block" id="ws-close">${tr('닫기')}</button></div>`;
  document.body.appendChild(sheet);
  bindSpeak(sheet);
  const close = () => sheet.remove();
  sheet.addEventListener('click', ev => { if (ev.target === sheet) close(); });
  sheet.querySelector('#ws-close').addEventListener('click', close);
}


/* ================= 실력 분석 =================
   두 갈래로 숙련도를 봅니다.
   1) 단원별: 그 단원에서 배운 단어들의 "지금 기억하고 있을 확률" R(t) 평균 (FSRS 망각 곡선, 위 recall())
      × 배운 비율. 틀린 횟수(lapses)가 많으면 조금 깎아요.
   2) 능력별(뜻 이해·떠올려 쓰기·듣기·발음과 읽기·문장): 문제를 풀 때마다 지수이동평균으로 정답률을 갱신합니다.
      acc ← acc + α·(정답 − acc), α = 0.1 (최근 약 20문제의 정답률에 가까워요). 10문제 이상 푼 능력만 판단에 씁니다.
   여기서 가장 약한 단원·능력을 골라 "지금 할 것"을 추천하고, 알림에도 씁니다. */
const SKILLS = {
  read: ['meaning', 'truefalse', 'contextMeaning', 'sentenceMeaning', 'match'],
  recall: ['word', 'koType', 'type', 'write', 'koSentence'],
  listen: ['listen', 'listenMeaning', 'listenSentence', 'dictation', 'toneNumber', 'buildListen'],
  sound: ['tone', 'pinyinWord', 'wordPinyin', 'speak', 'speakSentence'],
  sentence: ['cloze', 'build'],
};
const SKILL_NAME = { read: '뜻 이해', recall: '떠올려 쓰기', listen: '듣기', sound: '발음과 읽기', sentence: '문장' };
const SKILL_ICON = { read: '👀', recall: '✍️', listen: '👂', sound: '🗣️', sentence: '🧩' };
// 집중 연습에서 낼 문제 방향 (어느 언어에서나 만들 수 있는 것만)
function skillModes(k) {
  if (k === 'read') return ['meaning', 'contextMeaning', 'truefalse', 'sentenceMeaning'];
  if (k === 'recall') return ['word', 'koType', 'word', 'type'];
  if (k === 'listen') return ['listen', 'listenMeaning', 'dictation', 'listenSentence'];
  if (k === 'sound') return lang.tones ? ['tone', 'toneNumber', 'pinyinWord', 'wordPinyin'] : lang.readingQuiz ? ['wordPinyin', 'pinyinWord', 'listen'] : ['listen', 'dictation', 'listenMeaning'];
  return ['cloze', 'build', 'contextMeaning', 'sentenceMeaning'];
}
const SKILL_OF = {};
Object.entries(SKILLS).forEach(([k, ms]) => ms.forEach(m => { SKILL_OF[m] = k; }));
function trackSkill(mode, ok) {
  const k = SKILL_OF[mode];
  if (!k || !lang) return;
  const sk = L().skills || (L().skills = {});
  const c = sk[k] || (sk[k] = { acc: 0.8, n: 0 });
  c.acc += 0.1 * ((ok ? 1 : 0) - c.acc);
  c.n++; c.last = dayKey();
}
/* 단어별·문장별 틀린 기록 (계속 쌓아서 취약한 단어·문장을 뽑습니다)
   words[id] = { n: 푼 횟수, x: 틀린 횟수, lw: 마지막으로 틀린 날, m: { 문제 방향: 틀린 횟수 } }
   sents[문장] = { id: 단어, r: 읽기, k: 뜻, n, x, lw }
   취약도 = 베이즈 평활한 오답률 (x + 1) / (n + 3) × 최근성(마지막 오답 후 30일마다 절반쯤, 최소 0.4) × 반복 오답 가중 */
function trackWeak(mode, ok, w) {
  if (!mode || !w || !w.id || !lang || mode === 'match' || mode === 'intro') return;
  const wk = L().weak || (L().weak = { words: {}, sents: {} });
  const t = dayKey();
  if (!w.phrase) {  // 실전 표현은 문장 기록에만
    const c = wk.words[w.id] || (wk.words[w.id] = { n: 0, x: 0, m: {} });
    c.n++;
    if (!ok) { c.x++; c.lw = t; c.m[mode] = (c.m[mode] || 0) + 1; }
  }
  if (SENTENCE_KINDS.has(mode) && w.ex) {
    const sc = wk.sents[w.ex] || (wk.sents[w.ex] = { id: w.id, r: w.exReading || '', k: w.exMeaning || '', n: 0, x: 0 });
    sc.n++;
    if (!ok) { sc.x++; sc.lw = t; }
  }
}
function weakScore(c, t = dayKey()) {
  if (!c || !c.x) return 0;
  const age = c.lw ? Math.max(0, daysBetween(c.lw, t)) : 60;
  return (c.x + 1) / (c.n + 3) * Math.max(0.4, Math.pow(0.5, age / 30)) * (1 + 0.15 * Math.min(c.x, 5));
}
function weakList() {
  const wk = L().weak || { words: {}, sents: {} }, t = dayKey();
  const ws = Object.entries(wk.words).map(([id, c]) => ({ w: byId(id), c, k: weakScore(c, t) }))
    .filter(x => x.w && x.k > 0).sort((a, b) => b.k - a.k).slice(0, 10);
  const ss = Object.entries(wk.sents).map(([text, c]) => ({ text, c, w: byId(c.id), k: weakScore(c, t) }))
    .filter(x => x.w && x.k > 0).sort((a, b) => b.k - a.k).slice(0, 8);
  return { ws, ss };
}
// 취약한 문장 그대로 연습 (그 문장으로 조립·빈칸·뜻·듣기)
function buildWeakSentences(list) {
  const kinds = ['build', 'sentenceMeaning', 'cloze', 'listenSentence', 'koSentence'];
  const ex = [], used = [];
  list.forEach((x, i) => {
    if (x.w.phrase) { ex.push(exChoice(x.w, 'koSentence')); return; }
    const w = { ...x.w, ex: x.text, exReading: x.c.r, exMeaning: x.c.k, examples: [] };
    used.push(x.w);
    ex.push(makeEx(w, kinds[i % kinds.length]));
    if (i < 4) ex.push(makeEx(w, kinds[(i + 2) % kinds.length]));
  });
  return { ex: shuffle(ex), words: used };
}
function weakCard(wl) {
  if (!wl.ws.length && !wl.ss.length) return '';
  const top = c => { const e = Object.entries(c.m || {}).sort((a, b) => b[1] - a[1])[0]; return e ? modeLabel(e[0]) : ''; };
  return `<section class="card stack weak"><h2>🔎 ${tr('취약한 단어와 문장')}</h2>
    <p class="small muted">${tr('문제를 풀 때마다 단어별·문장별로 틀린 기록을 모아요. 최근에, 자주 틀릴수록 위에 와요.')}</p>
    ${wl.ws.length ? `<div class="list">${wl.ws.map(x => `<div class="row spread weak-row"><span><b class="zh">${esc(x.w.word)}</b> ${showReading(x.w) ? `<span class="py small">${esc(x.w.reading)}</span> ` : ''}<span class="small">${esc(x.w.meaning)}</span>${top(x.c) ? `<br><span class="small muted">${tr('자주 틀린 문제')}: ${esc(top(x.c))}</span>` : ''}</span><span class="small muted">${tr('{x}/{n}번 틀림', { x: x.c.x, n: x.c.n })}</span></div>`).join('')}</div>
      <button class="btn-ghost" id="weak-words">🎯 ${tr('취약한 단어 집중 연습')}</button>` : ''}
    ${wl.ss.length ? `<h3>${tr('자주 틀린 문장')}</h3><div class="list">${wl.ss.map(x => `<div class="row spread weak-row"><span><span class="zh">${esc(x.text)}</span><br><span class="small muted">${esc(x.c.k)}</span></span><span class="small muted">${tr('{x}/{n}번 틀림', { x: x.c.x, n: x.c.n })}</span></div>`).join('')}</div>
      <button class="btn-ghost" id="weak-sents">🧩 ${tr('자주 틀린 문장 다시 풀기')}</button>` : ''}
  </section>`;
}
function analyze() {
  const p = L().words, t = dayKey();
  const unitStats = units.map(u => {
    const ls = u.words.filter(w => p[w.id]);
    if (!ls.length) return null;
    const R = ls.reduce((a, w) => a + recall(p[w.id], t), 0) / ls.length;
    const lapses = ls.reduce((a, w) => a + (p[w.id].lapses || 0), 0) / ls.length;
    const cover = ls.length / u.words.length;
    return { u, R, cover, learned: ls.length, score: R * (0.5 + 0.5 * cover) - 0.04 * Math.min(lapses, 5) };
  }).filter(Boolean);
  const sk = L().skills || {};
  const skills = Object.keys(SKILLS).filter(k => k !== 'sound' || lang.tones || lang.readingQuiz || (sk[k] && sk[k].n))
    .map(k => ({ k, acc: sk[k] ? sk[k].acc : null, n: sk[k] ? sk[k].n : 0 }));
  const judged = skills.filter(x => x.n >= 10).sort((a, b) => a.acc - b.acc);
  const byScore = unitStats.slice().sort((a, b) => a.score - b.score);
  const weakUnits = byScore.filter(x => x.R < 0.85 || x.score < 0.7).slice(0, 2);
  const strongUnits = byScore.slice().reverse().filter(x => x.R >= 0.9 && x.cover >= 0.6).slice(0, 2);
  const weakSkill = judged.length && judged[0].acc < 0.8 ? judged[0] : null;
  const strongSkill = judged.length && judged[judged.length - 1].acc >= 0.85 ? judged[judged.length - 1] : null;
  const recs = [];
  const due = dueWords().length;
  if (due) recs.push({ go: 'review', icon: '🔁', text: tr('복습할 단어 {n}개가 기다려요', { n: due }) });
  if (weakSkill) recs.push({ go: 'skill', key: weakSkill.k, icon: SKILL_ICON[weakSkill.k], text: tr('{s} 정답률이 {p}%로 가장 낮아요. 집중 연습해요', { s: tr(SKILL_NAME[weakSkill.k]), p: Math.round(weakSkill.acc * 100) }) });
  const wl = weakList();
  if (wl.ws.length >= 3) recs.push({ go: 'weakWords', icon: '🔎', text: tr('자주 틀리는 단어 {n}개: {w}', { n: wl.ws.length, w: wl.ws.slice(0, 3).map(x => x.w.word).join(', ') }) });
  weakUnits.forEach(x => recs.push({ go: 'unit', unit: x.u.index, icon: x.u.emoji, text: tr('단원 {n} “{t}” 단어를 {p}%만 기억하고 있어요. 다시 볼까요?', { n: x.u.index + 1, t: x.u.title, p: Math.round(x.R * 100) }) }));
  const cur = currentLesson();
  if (cur && recs.length < 2) recs.push({ go: 'lesson', icon: '▶️', text: tr('다음 레슨: {t}', { t: `${units[cur.unit].title} · ${cur.title}` }) });
  return { unitStats, skills, weakUnits, strongUnits, weakSkill, strongSkill, recs };
}
// 추천 하나 실행
function runRec(r) {
  if (!r) return home();
  if (r.go === 'review') return dueWords().length ? startSession('review') : hardDue().length ? startSession('hard') : startSession('practice');
  if (r.go === 'skill') return startSession('focus', null, words, { modes: skillModes(r.key) });
  if (r.go === 'unit') return startSession('focus', null, units[r.unit].words);
  if (r.go === 'weakWords') return startSession('focus', null, words, { first: weakList().ws.map(x => x.w.id) });
  if (r.go === 'lesson') { const cur = currentLesson(); return cur ? openLesson(cur.key) : home(); }
  home();
}
// 집중 연습: pool 안에서 배운 단어를 약한 순(+오래 안 본 단어)으로 골라, 정해진 방향(modes)이나 기억에 맞는 방향으로 냅니다
function buildFocus(pool, modes, firstIds) {
  const p = L().words;
  const first = (firstIds || []).map(id => words.find(w => w.id === id)).filter(w => w && p[w.id]);
  const ws = first.concat(pickMixWords(first, 10 - first.length, pool));
  const ex = ws.map((w, i) => (modes ? makeEx(w, modes[i % modes.length]) : reviewExercise(w)));
  if (!modes && ws.length >= 4) ex.splice(Math.min(4, ex.length), 0, exMatch(ws.slice(0, 5)));
  return { ex, words: ws };
}
function analysisCard(a) {
  const pct = v => Math.round(v * 100);
  const bar = v => `<div class="progress"><i style="width:${pct(v)}%"></i></div>`;
  return `<section class="card stack analysis"><h2>📈 ${tr('실력 분석')}</h2>
    ${a.skills.map(x => `<div><div class="row spread"><span>${SKILL_ICON[x.k]} ${tr(SKILL_NAME[x.k])}</span><span class="small ${x.n >= 10 ? '' : 'muted'}">${x.n >= 10 ? `${pct(x.acc)}%` : tr('{n}문제 더 풀면 분석해요', { n: 10 - x.n })}</span></div>${x.n >= 10 ? bar(x.acc) : ''}</div>`).join('')}
    ${a.strongUnits.length || a.strongSkill ? `<p class="small">💪 ${tr('잘하는 부분')}: ${[a.strongSkill ? tr(SKILL_NAME[a.strongSkill.k]) : '', ...a.strongUnits.map(x => `${x.u.emoji} ${esc(x.u.title)}`)].filter(Boolean).join(', ')}</p>` : ''}
    ${a.weakUnits.length || a.weakSkill ? `<p class="small">🎯 ${tr('더 연습할 부분')}: ${[a.weakSkill ? tr(SKILL_NAME[a.weakSkill.k]) : '', ...a.weakUnits.map(x => `${x.u.emoji} ${esc(x.u.title)} (${pct(x.R)}%)`)].filter(Boolean).join(', ')}</p>` : ''}
    ${a.recs.length ? `<div class="stack recs">${a.recs.map((r, i) => `<button class="btn-ghost rec" data-rec="${i}">${r.icon} ${esc(r.text)}</button>`).join('')}</div>` : ''}
    <p class="small muted">${tr('오래전에 외운 단어도 최대 {n}일에 한 번은 다시 나와요. 틀리면 곧 다시 물어봐요.', { n: MAX_INTERVAL })}</p>
  </section>`;
}

/* ================= 알림 (안드로이드 앱) =================
   앱이 꺼져 있어도 울리도록 앞으로 며칠 치 알림을 미리 예약하고, 앱을 열거나 공부할 때마다 다시 짭니다.
   1) 공부 안 한 날 반복 알림: 그날 XP가 없으면 remindStart시부터 밤 10시까지 remindEvery시간마다. 공부하면 그날 남은 알림은 지워요.
   2) 예문·복습 문제 알림: 정한 시각이나 몇 시간마다(9~21시). 약하거나 오래 안 본 단어의 예문·뜻 문제, 가끔 약한 부분 안내.
      알림을 누르면 그 단어로 바로 연습해요. */
const NAG_DAYS = 14, PUSH_DAYS = 7, NAG_END = 22;
function canNotify() { return NATIVE && window.Native.hasNotify; }
function pushHoursOf(st) {
  if (st.push === 'every') { const out = []; for (let h = 9; h <= 21; h += Number(st.pushEvery) || 3) out.push(h); return out; }
  if (st.push === 'times') return (st.pushHours || []).slice().sort((a, b) => a - b);
  return [];
}
function buildNotifications(now = new Date()) {
  const st = state.settings, out = [], today = dayKey(now);
  const studied = state.streak.last === today;
  const at = (d, h) => { const [y, m, dd] = addDays(today, d).split('-').map(Number); return new Date(y, m - 1, dd, h, 0, 0); };
  const nagAt = new Set();
  if (st.remind) {
    const every = Math.max(1, Number(st.remindEvery) || 1);
    for (let d = studied ? 1 : 0; d < NAG_DAYS; d++) {
      // d일 뒤에도 연속 기록이 살아 있는 경우: 오늘 공부했고 내일(d=1) 알림이거나, 오늘(d=0)이고 어제 공부했을 때
      const alive = (d === 0 && currentStreak() > 0) || (d === 1 && studied);
      const n = d === 0 ? currentStreak() : studied ? state.streak.count : 0;
      for (let h = Number(st.remindStart) || 18, k = 0; h <= NAG_END; h += every, k++) {
        const when = at(d, h);
        if (when <= now) continue;
        nagAt.add(`${d}-${h}`);
        const body = h + every > NAG_END ? tr('오늘이 얼마 안 남았어요. 자기 전에 한입만 해요 🌙')
          : alive && n > 0 ? tr('🔥 {n}일 연속 기록이 오늘 끊겨요! 레슨 하나면 이어져요', { n })
          : d >= 2 ? tr('{n}일째 쉬고 있어요. 오늘 한입으로 다시 시작해요', { n: d })
          : k === 0 ? tr('오늘 아직 한입도 안 했어요. 1분이면 충분해요 ✨') : tr('아직 오늘 공부 전이에요. 지금 레슨 하나 어때요?');
        out.push({ id: 1000 + d * 24 + h, at: when, title: tr('하루한입'), body, extra: { go: 'lesson' } });
      }
    }
  }
  const hours = pushHoursOf(st);
  if (hours.length && lang) {
    const p = L().words, t = dayKey();
    const known = words.filter(w => p[w.id]);
    // 자주 틀리는 단어·문장을 먼저, 그 다음 잊어 가거나 오래 안 본 단어
    const wl = weakList();
    const weakW = wl.ws.map(x => x.w);
    const ranked = known.length ? weakW.concat(pickMixWords(weakW, Math.max(0, Math.min(known.length, PUSH_DAYS * hours.length) - weakW.length))) : [];
    let si = 0;
    const fresh = words.filter(w => !p[w.id]).slice(0, PUSH_DAYS * hours.length);
    const a = known.length >= 10 ? analyze() : null;
    const weak = a && (a.weakSkill ? tr(SKILL_NAME[a.weakSkill.k]) : a.weakUnits[0] ? `${a.weakUnits[0].u.emoji} ${a.weakUnits[0].u.title}` : '');
    let i = 0;
    for (let d = 0; d < PUSH_DAYS; d++) {
      for (const h of hours) {
        const when = at(d, h);
        if (when <= now || nagAt.has(`${d}-${h}`)) continue;  // 같은 시각에 공부 알림이 있으면 그걸로 충분
        const id = 5000 + d * 24 + h, k = i++;
        if (weak && k % 4 === 3) { out.push({ id, at: when, title: `🎯 ${tr('더 연습할 부분')}`, body: tr('약한 부분: {s}. 눌러서 5분만 집중 연습해요', { s: weak }), extra: { go: 'weak' } }); continue; }
        const w = ranked.length ? ranked[k % ranked.length] : fresh[k % Math.max(1, fresh.length)];
        if (!w) continue;
        const rd = showReading(w) && w.reading ? ` (${w.reading})` : '';
        const ws = k % 2 === 0 && wl.ss.length && k % 4 === 0 ? wl.ss[si++ % wl.ss.length] : null;
        if (ws) { out.push({ id, at: when, title: `🧩 ${tr('자주 틀린 문장')}`, body: `${ws.text}${ws.c.r && lang.readingQuiz ? `\n${ws.c.r}` : ''}\n${ws.c.k || ''}`.trim(), extra: { go: 'word', id: ws.c.id } }); continue; }
        if (k % 2 === 0 && w.ex) out.push({ id, at: when, title: `📖 ${tr('오늘의 예문')}`, body: `${w.ex}${w.exReading && lang.readingQuiz ? `\n${w.exReading}` : ''}\n${w.exMeaning || ''}`.trim(), extra: { go: 'word', id: w.id } });
        else if (p[w.id]) out.push({ id, at: when, title: `🧠 ${tr('복습 문제')}`, body: tr('{w} — 무슨 뜻일까요? 눌러서 풀어 봐요', { w: w.word + rd }), extra: { go: 'word', id: w.id } });
        else out.push({ id, at: when, title: `🌱 ${tr('미리 보는 새 단어')}`, body: `${w.word}${rd} — ${w.meaning}`, extra: { go: 'lesson' } });
      }
    }
  }
  return out;
}
var notifySig = '', notifyTimer = 0;  // var: save()가 이 줄보다 먼저 불려도 괜찮게
function syncNotifications(force) {
  if (!canNotify()) return;
  clearTimeout(notifyTimer);
  notifyTimer = setTimeout(async () => {
    const st = state.settings;
    const sig = JSON.stringify([dayKey(), new Date().getHours(), state.streak.last, st.remind, st.remindStart, st.remindEvery, st.push, st.pushEvery, st.pushHours, st.lang, uiLang, lang ? Object.keys(L().words).length : 0]);
    if (!force && sig === notifySig) return;
    notifySig = sig;
    const want = st.remind || pushHoursOf(st).length;
    if (want && (await window.Native.notifyPermission(true)) !== 'granted') return;
    await window.Native.scheduleReminders(want ? buildNotifications() : [], tr('공부 알림'));
  }, force ? 0 : 1500);
}
// 알림을 눌러 앱이 열렸을 때
function onNotificationTap(extra) {
  if (!extra || S || X || SQ || !lang) return;  // 풀던 것(시험·스피드 퀴즈도)은 그대로 둡니다
  document.querySelectorAll('.sheet-bg:not(.review-gate)').forEach(x => x.remove());
  if (extra.go === 'word' && L().words[extra.id]) return startSession('focus', null, words, { first: [extra.id] });
  if (extra.go === 'weak') { const a = analyze(); return runRec(a.recs.find(r => r.go === 'skill' || r.go === 'unit') || a.recs[0]); }
  home();
}

/* ================= 기록 ================= */
function profile() {
  tab = 'me';
  const p = L().words, learned = Object.keys(p).length, known = Object.values(p).filter(c => c.s >= KNOWN_STABILITY).length;
  const days = Array.from({ length: 7 }, (_, i) => addDays(dayKey(), i - 6));
  const max = Math.max(state.settings.dailyGoal, ...days.map(d => state.xp.days[d] || 0));
  const wd = ['일', '월', '화', '수', '목', '금', '토'].map(x => tr(x));
  const level = Math.floor(Math.sqrt(state.xp.total / 25)) + 1;
  const nextAt = 25 * level * level, prevAt = 25 * (level - 1) * (level - 1);
  const t = dayKey();
  const avgR = learned ? Math.round(Object.values(p).reduce((a, c) => a + recall(c, t), 0) / learned * 100) : 0;
  const an = learned ? analyze() : null;
  const wl = learned ? weakList() : { ws: [], ss: [] };
  render(`
    ${topStats()}
    <h1>${tr('기록')}</h1>
    <section class="card level">
      <div class="row spread"><b>${tr('레벨 {n}', { n: level })}</b><span class="small muted">${state.xp.total} / ${nextAt} XP</span></div>
      <div class="progress"><i style="width:${Math.round((state.xp.total - prevAt) / (nextAt - prevAt) * 100)}%"></i></div>
    </section>
    <section class="stats">
      <div class="card stat"><b>🔥 ${currentStreak()}</b><span>${tr('연속 (최고 {n})', { n: state.streak.best || 0 })}</span></div>
      <div class="card stat"><b>${learned}</b><span>${tr('배운 단어')} / ${words.length}</span></div>
      <div class="card stat"><b>${known}</b><span>${tr('외운 단어')}</span></div>
    </section>
    <section class="card"><div class="row spread"><b>${tr('지금 기억하고 있을 확률')}</b><b>${avgR}%</b></div>
      <p class="small muted">${tr('배운 단어 전체의 평균이에요. 복습할수록 오르고, 오래 안 보면 떨어져요.')}</p></section>
    <section class="card">
      <h2>${tr('이번 주 XP')}</h2>
      <div class="chart">${days.map(d => {
        const v = state.xp.days[d] || 0, [y, m, dd] = d.split('-').map(Number);
        return `<div class="bar-col"><span class="small">${v || ''}</span><div class="bar ${v >= state.settings.dailyGoal ? 'hit' : ''}" style="height:${Math.round(v / max * 100)}%"></div><span class="small muted">${wd[new Date(y, m - 1, dd).getDay()]}</span></div>`;
      }).join('')}</div>
    </section>
    ${learned ? analysisCard(an) : ''}
    ${learned ? weakCard(wl) : ''}
    <button class="btn-block btn-ghost" id="practice" ${learned < 4 ? 'disabled' : ''}>🎯 ${tr('배운 단어로 자유 연습 (+5 XP)')}</button>
    <button class="btn-block btn-ghost" id="speed" ${learned < SPEED_MIN_WORDS ? 'disabled' : ''}>⏱️ ${tr('60초 스피드 퀴즈')} ${L().speedBest ? `(${tr('최고 {n}점', { n: L().speedBest })})` : learned < SPEED_MIN_WORDS ? `(${tr('단어 {n}개부터', { n: SPEED_MIN_WORDS })})` : ''}</button>
    ${navBar()}
  `, `me:${lang.id}`);
  bindNav();
  on('#practice', 'click', () => startSession('practice'));
  on('#speed', 'click', startSpeed);
  on('[data-rec]', 'click', e => runRec(an.recs[Number(e.currentTarget.dataset.rec)]));
  on('#weak-words', 'click', () => startSession('focus', null, words, { first: wl.ws.map(x => x.w.id) }));
  on('#weak-sents', 'click', () => startSession('weakSent', null, null, { list: wl.ss }));
}

/* ================= 설정 ================= */
const hourLabel = h => tr('{h}시', { h });
function notifySection(st) {
  const seg = (attr, items, cur) => `<div class="seg">${items.map(([v, label]) => `<button data-${attr}="${v}" class="${String(v) === String(cur) ? 'on' : ''}">${label}</button>`).join('')}</div>`;
  const head = `<h2>🔔 ${tr('알림')}</h2>`;
  if (!NATIVE) return `<section class="card stack">${head}<p class="small muted">${tr('알림은 안드로이드 앱에서 받을 수 있어요.')}</p></section>`;
  if (!window.Native.hasNotify) return `<section class="card stack">${head}<p class="small muted">${tr('알림을 받으려면 새 설치 파일(APK)을 한 번 설치해 주세요.')}</p>${apkButton()}</section>`;
  const hours = st.pushHours || [];
  return `<section class="card stack">${head}
    <div class="row spread"><span>${tr('공부 안 한 날 계속 알리기')}</span>${seg('remind', [[1, tr('켜기')], [0, tr('끄기')]], st.remind ? 1 : 0)}</div>
    ${st.remind ? `<div class="opt"><span class="small">${tr('첫 알림')}</span>${seg('rstart', [[9, hourLabel(9)], [12, hourLabel(12)], [18, hourLabel(18)], [20, hourLabel(20)]], st.remindStart)}</div>
    <div class="opt"><span class="small">${tr('그 다음')}</span>${seg('revery', [[1, tr('{n}시간마다', { n: 1 })], [2, tr('{n}시간마다', { n: 2 })], [3, tr('{n}시간마다', { n: 3 })]], st.remindEvery)}</div>
    <p class="small muted">${tr('그날 레슨을 하나도 안 하면 밤 10시까지 계속 알려 드려요. 한입이라도 하면 그날 알림은 멈춰요.')}</p>` : ''}
    <div class="opt"><span>${tr('예문·복습 문제 알림')}</span>${seg('push', [['times', tr('정한 시각')], ['every', tr('몇 시간마다')], ['off', tr('끄기')]], st.push)}</div>
    ${st.push === 'times' ? `<div class="seg wrap">${[7, 9, 12, 13, 15, 18, 20, 22].map(h => `<button data-phour="${h}" class="${hours.includes(h) ? 'on' : ''}">${hourLabel(h)}</button>`).join('')}</div>` : ''}
    ${st.push === 'every' ? seg('pevery', [[2, tr('{n}시간마다', { n: 2 })], [3, tr('{n}시간마다', { n: 3 })], [4, tr('{n}시간마다', { n: 4 })]], st.pushEvery) : ''}
    ${st.push !== 'off' ? `<p class="small muted">${tr('잊어 가거나 오래 안 본 단어의 예문과 뜻 문제를 보내 드려요. 누르면 그 단어로 바로 연습해요.')}</p>` : ''}
    <p class="small muted">${tr('알림은 화면 위에 배너로 떠요. 배너가 안 보이면 휴대폰 설정 → 알림 → 하루한입 → 공부 알림에서 \'팝업으로 표시\'를 켜 주세요.')}</p>
    <p class="small muted" id="notify-perm"></p>
    <button class="btn-ghost" id="notify-test">🔔 ${tr('알림 미리 보기')}</button>
  </section>`;
}
function bindNotifySection(st) {
  if (!canNotify()) return;
  const set = fn => e => { fn(e.currentTarget.dataset); save(); syncNotifications(true); settings(); };
  on('[data-remind]', 'click', set(d => { st.remind = d.remind === '1'; }));
  on('[data-rstart]', 'click', set(d => { st.remindStart = Number(d.rstart); }));
  on('[data-revery]', 'click', set(d => { st.remindEvery = Number(d.revery); }));
  on('[data-push]', 'click', set(d => { st.push = d.push; }));
  on('[data-pevery]', 'click', set(d => { st.pushEvery = Number(d.pevery); }));
  on('[data-phour]', 'click', set(d => {
    const h = Number(d.phour), hs = new Set(st.pushHours || []);
    hs.has(h) ? hs.delete(h) : hs.add(h);
    st.pushHours = [...hs].sort((a, b) => a - b);
  }));
  window.Native.notifyPermission(false).then(p => {
    const el = document.getElementById('notify-perm');
    if (el && p === 'denied') el.textContent = tr('휴대폰에서 알림이 꺼져 있어요. 설정 → 앱 → 하루한입 → 알림에서 허용해 주세요.');
  });
  on('#notify-test', 'click', async () => {
    if ((await window.Native.notifyPermission(true)) !== 'granted') return settings();
    const all = buildNotifications();
    const n = all.find(x => x.id >= 5000) || { title: tr('하루한입'), body: tr('오늘 아직 한입도 안 했어요. 1분이면 충분해요 ✨'), extra: { go: 'lesson' } };
    await window.Native.scheduleReminders(all.concat({ ...n, id: 9999, at: new Date(Date.now() + 5000) }), tr('공부 알림'));
    const el = document.getElementById('notify-perm'); if (el) el.textContent = tr('5초 뒤에 알림이 와요.');
  });
}
/* ================= 클라우드 동기화 (구글 드라이브 · OneDrive) =================
   학습 기록(state) 전체를 클라우드의 "이 앱 전용 폴더"에 파일 하나로 둡니다. 어느 클라우드를 쓸지는 설정에서 고릅니다(CLOUDS).
   - 구글: 드라이브의 숨은 앱 폴더(appDataFolder), 권한 drive.appdata 하나. 드라이브 설정 → 앱 관리에서 지울 수 있어요.
   - OneDrive: 앱/하루한입 폴더(approot), 권한 Files.ReadWrite.AppFolder 하나.
   - 동기화 = 받아서 합치고(mergeStates) 달라졌으면 다시 올리기. 어느 쪽이 먼저 바뀌었는지 몰라도 결과가 같게,
     단어마다 더 많이 연습한 쪽, 레슨은 더 높은 별, 날짜별 XP는 더 큰 쪽을 고릅니다.
   - 언제: 앱을 켤 때·다시 열 때, 공부하고 저장한 뒤 잠시 후, 앱을 내릴 때, 설정의 지금 동기화.
   - 연결 정보(파일 id, 마지막 동기화 시각)는 기록과 따로 이 기기에만 둡니다(기기마다 다르니까). */
const CLOUD_KEY = 'daily-lang:cloud';
const CLOUD_FILE = 'daily-lang-progress.json';
const DRIVE = 'https://www.googleapis.com/drive/v3';
const DRIVE_UP = 'https://www.googleapis.com/upload/drive/v3';
const CLOUD_DELAY_MS = 20e3;   // 저장하고 이만큼 조용하면 올립니다(문제마다 올리지 않게)
const CLOUD_NATIVE_MIN = '0.16.0';
let cloudBusy = null, cloudTimer = null, cloudDirty = false;
function cloudInfo() { try { return JSON.parse(localStorage.getItem(CLOUD_KEY)) || {}; } catch (e) { return {}; } }
function setCloudInfo(patch) { const c = { ...cloudInfo(), ...patch }; try { localStorage.setItem(CLOUD_KEY, JSON.stringify(c)); } catch (e) {} return c; }
const cloudOn = () => !!(NATIVE && window.Native.hasDrive && cloudInfo().on && cloudOf().ready());
function cloudLater() {
  if (!cloudOn()) return;
  cloudDirty = true;
  clearTimeout(cloudTimer);
  cloudTimer = setTimeout(() => cloudSync().catch(() => {}), CLOUD_DELAY_MS);
}
// 공부한 흔적이 있는지(새 기기에서 처음 연결하면 클라우드 기록을 그대로 받기 위해)
const hasProgress = st => (st.xp && st.xp.total > 0) || Object.values(st.langs || {}).some(l => Object.keys(l.words || {}).length);
function newerCard(b, a) {
  if ((b.reps || 0) !== (a.reps || 0)) return (b.reps || 0) > (a.reps || 0);
  return (b.last || '') > (a.last || '');
}
// 숫자는 큰 쪽, 나머지는 a를 두고 a에 없는 것만 b에서
function maxMerge(a, b) {
  const out = { ...b, ...a };
  for (const [k, v] of Object.entries(b || {})) if (typeof v === 'number' && typeof a[k] === 'number') out[k] = Math.max(a[k], v);
  return out;
}
/* 두 기록 합치기. a = 이 기기, b = 클라우드. 순서를 바꿔도 공부 기록은 같은 결과가 나옵니다
   (설정만 이 기기 것을 둡니다: 소리·알림 같은 건 기기마다 다르게 쓸 수 있어서).
   초기화(reset)는 epoch 로 구분해서, 나중에 초기화한 쪽이 그대로 이깁니다. */
function mergeStates(a, b) {
  const copy = x => JSON.parse(JSON.stringify(x));
  if ((a.epoch || 0) !== (b.epoch || 0)) return copy((a.epoch || 0) > (b.epoch || 0) ? a : b);
  if (!hasProgress(a)) return { ...copy(b), settings: { ...a.settings, ...b.settings } };
  const out = copy(a);
  for (const [k, v] of Object.entries(b.settings || {})) if (out.settings[k] == null) out.settings[k] = v;
  for (const [id, lb] of Object.entries(b.langs || {})) {
    const la = out.langs[id] || (out.langs[id] = {});
    for (const [k, v] of Object.entries(lb)) {
      if (k === 'words' || k === 'phrases' || k === 'hard') {
        const w = la[k] || (la[k] = {});
        for (const [wid, c] of Object.entries(v || {})) if (!w[wid] || newerCard(c, w[wid])) w[wid] = c;
      } else if (k === 'lessons') {
        const ls = la.lessons || (la.lessons = {});
        for (const [key, r] of Object.entries(v || {})) ls[key] = ls[key] ? maxMerge(ls[key], r) : r;
      } else if (k === 'exam') {
        const ex = la.exam || (la.exam = {});
        for (const [q, r] of Object.entries(v || {})) if (!ex[q] || (r.n || 0) > (ex[q].n || 0)) ex[q] = r;
      } else if (k === 'skills') {
        const sk = la.skills || (la.skills = {});
        for (const [key, r] of Object.entries(v || {})) if (!sk[key] || (r.n || 0) > (sk[key].n || 0)) sk[key] = r;
      } else if (k === 'reviewed') { if (!la[k] || v > la[k]) la[k] = v;  // 마지막으로 복습을 끝낸 날
      } else if (typeof v === 'number') la[k] = Math.max(typeof la[k] === 'number' ? la[k] : -Infinity, v);
      else if (la[k] == null) la[k] = copy(v);
    }
  }
  // XP: 날짜마다 큰 쪽. 합계는 각자의 합계에 상대 쪽이 그날 더 한 만큼을 더해서 큰 쪽
  const da = a.xp.days || {}, db = b.xp.days || {};
  const extra = (x, y) => Object.entries(y).reduce((s, [d, n]) => s + Math.max(0, n - (x[d] || 0)), 0);
  out.xp.days = { ...da };
  for (const [d, n] of Object.entries(db)) out.xp.days[d] = Math.max(da[d] || 0, n);
  out.xp.total = Math.max((a.xp.total || 0) + extra(da, db), (b.xp.total || 0) + extra(db, da));
  // 연속 학습: 두 기기의 연속 기간(시작일~마지막 날)이 겹치거나 이어지면 하나로 잇고, 아니면 더 최근 쪽
  const sa = a.streak || {}, sb = b.streak || {};
  const [hi, lo] = (sb.last || '') > (sa.last || '') ? [sb, sa] : [sa, sb];
  out.streak = { ...hi };
  if (hi.last && lo.last && hi.count && lo.count) {
    const start = x => addDays(x.last, 1 - x.count);
    const loStart = start(lo), hiStart = start(hi);
    if (loStart < hiStart && daysBetween(lo.last, hiStart) <= 1) out.streak.count = daysBetween(loStart, hi.last) + 1;
    else if (hi.last === lo.last) out.streak.count = Math.max(hi.count, lo.count);
  }
  out.streak.best = Math.max(sa.best || 0, sb.best || 0, out.streak.count || 0);
  return out;
}
async function driveFetch(token, url, opt = {}) {
  const r = await fetch(url, { ...opt, headers: { Authorization: `Bearer ${token}`, ...(opt.headers || {}) } });
  if (r.status === 401 || r.status === 403) throw Object.assign(new Error(`drive ${r.status}`), { code: 'NEED_CONSENT' });
  if (!r.ok && r.status !== 404) throw new Error(`drive ${r.status}`);
  return r;
}
/* --- OneDrive (마이크로소프트 계정) ---
   브라우저에서 로그인(PKCE) → io.github.qkatlehdrnf.dailylang://auth 로 앱이 다시 열림 → 코드로 토큰 교환.
   권한은 Files.ReadWrite.AppFolder 하나라 OneDrive의 "앱/하루한입" 폴더만 씁니다.
   갱신 토큰은 이 기기에만 둡니다(daily-lang:cloud-ms). MS_CLIENT_ID 는 Azure 앱 등록의 클라이언트 ID(비밀값 아님, README 참고). */
const MS_CLIENT_ID = '';
const MS_REDIRECT = 'io.github.qkatlehdrnf.dailylang://auth';
const MS_AUTH = 'https://login.microsoftonline.com/common/oauth2/v2.0';
const MS_SCOPE = 'Files.ReadWrite.AppFolder offline_access';
const MS_KEY = 'daily-lang:cloud-ms';
const GRAPH_FILE = `https://graph.microsoft.com/v1.0/me/drive/special/approot:/${CLOUD_FILE}:/content`;
function msTokens() { try { return JSON.parse(localStorage.getItem(MS_KEY)) || {}; } catch (e) { return {}; } }
function setMsTokens(t) { try { if (t) localStorage.setItem(MS_KEY, JSON.stringify(t)); else localStorage.removeItem(MS_KEY); } catch (e) {} }
const b64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function msLogin() {
  const verifier = b64url(crypto.getRandomValues(new Uint8Array(48)));
  const challenge = b64url(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))));
  const st = b64url(crypto.getRandomValues(new Uint8Array(16)));
  localStorage.setItem('daily-lang:ms-pkce', JSON.stringify({ verifier, state: st }));
  const q = new URLSearchParams({ client_id: MS_CLIENT_ID, response_type: 'code', redirect_uri: MS_REDIRECT, scope: MS_SCOPE, code_challenge: challenge, code_challenge_method: 'S256', state: st, prompt: 'select_account' });
  window.Native.openUrl(`${MS_AUTH}/authorize?${q}`);
}
async function msTokenRequest(form) {
  const r = await window.Native.postForm(`${MS_AUTH}/token`, { client_id: MS_CLIENT_ID, scope: MS_SCOPE, ...form });
  if (r.status !== 200 || !r.data.access_token) {
    const bad = r.data && (r.data.error === 'invalid_grant' || r.data.error === 'interaction_required');
    throw Object.assign(new Error((r.data && r.data.error) || `token ${r.status}`), bad ? { code: 'NEED_CONSENT' } : {});
  }
  const t = { access: r.data.access_token, refresh: r.data.refresh_token || msTokens().refresh, exp: Date.now() + (r.data.expires_in || 3600) * 1000 };
  setMsTokens(t);
  return t.access;
}
// 로그인을 마치고 앱이 다시 열렸을 때
async function onMsRedirect(url) {
  if (!url || !url.startsWith(MS_REDIRECT)) return;
  window.Native.closeBrowser();
  const q = new URL(url.replace(MS_REDIRECT, 'https://auth.local/')).searchParams;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('daily-lang:ms-pkce')) || {}; } catch (e) {}
  if (!saved.state) return;  // 기다리던 로그인이 없으면(이미 처리했거나 옛 주소) 무시
  localStorage.removeItem('daily-lang:ms-pkce');
  try {
    if (q.get('error') || !q.get('code')) throw Object.assign(new Error(q.get('error_description') || q.get('error') || 'no code'), { code: 'CANCELED' });
    if (!saved.state || q.get('state') !== saved.state) throw new Error('state mismatch');
    await msTokenRequest({ grant_type: 'authorization_code', code: q.get('code'), redirect_uri: MS_REDIRECT, code_verifier: saved.verifier });
    setCloudInfo({ on: true, provider: 'onedrive', needLogin: false, error: null });
    await cloudSync();
  } catch (e) {
    if (!cloudInfo().at) setCloudInfo({ on: false, provider: null });
    else setCloudInfo({ error: String(e.message || e).slice(0, 120), failedAt: Date.now() });
  }
  if (tab === 'settings' && !S) settings();
}
const CLOUDS = {
  gdrive: {
    name: '구글 드라이브',
    ready: () => true,
    token: interactive => window.Native.driveToken(interactive),
    async get(token) {
      const q = encodeURIComponent(`name='${CLOUD_FILE}' and trashed=false`);
      const r = await driveFetch(token, `${DRIVE}/files?spaces=appDataFolder&q=${q}&fields=files(id,modifiedTime)&orderBy=modifiedTime desc&pageSize=10`);
      const file = ((await r.json()).files || [])[0];
      if (!file) return null;
      return { id: file.id, text: await (await driveFetch(token, `${DRIVE}/files/${file.id}?alt=media`)).text() };
    },
    async put(token, id, text) {
      if (id) { await driveFetch(token, `${DRIVE_UP}/files/${id}?uploadType=media`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: text }); return; }
      const b = 'daily-lang-' + Math.random().toString(36).slice(2);
      const body = `--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({ name: CLOUD_FILE, parents: ['appDataFolder'] })}\r\n--${b}\r\nContent-Type: application/json\r\n\r\n${text}\r\n--${b}--`;
      await driveFetch(token, `${DRIVE_UP}/files?uploadType=multipart&fields=id`, { method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${b}` }, body });
    },
  },
  onedrive: {
    name: 'OneDrive',
    ready: () => !!MS_CLIENT_ID,
    async token(interactive) {
      const t = msTokens();
      if (t.access && t.exp > Date.now() + 60e3) return t.access;
      if (t.refresh) {
        try { return await msTokenRequest({ grant_type: 'refresh_token', refresh_token: t.refresh }); } catch (e) { if (e.code !== 'NEED_CONSENT') throw e; setMsTokens(null); }
      }
      if (!interactive) throw Object.assign(new Error('login'), { code: 'NEED_CONSENT' });
      await msLogin();
      throw Object.assign(new Error('login'), { code: 'PENDING' });
    },
    async get(token) {
      const r = await driveFetch(token, GRAPH_FILE);
      return r.status === 404 ? null : { id: 'approot', text: await r.text() };
    },
    async put(token, id, text) {
      await driveFetch(token, GRAPH_FILE, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: text });
    },
  },
};
const cloudOf = (c = cloudInfo()) => CLOUDS[c.provider || 'gdrive'];
// interactive: 사용자가 버튼을 눌렀을 때만 true (계정 선택·동의 화면을 띄워도 되는 때)
function cloudSync(interactive = false) {
  if (!cloudBusy) cloudBusy = doCloudSync(interactive).finally(() => { cloudBusy = null; });
  return cloudBusy;
}
async function doCloudSync(interactive) {
  if (!NATIVE || !window.Native.hasDrive) return { status: 'unsupported' };
  // 레슨 중에는 기록을 바꾸지 않고, 끝난 뒤 다시 시도합니다
  if (S) { cloudLater(); return { status: 'later' }; }
  clearTimeout(cloudTimer);
  cloudDirty = false;
  const cl = cloudOf();
  try {
    if (!cl.ready()) throw new Error('not configured');
    const token = await cl.token(interactive);
    const file = await cl.get(token);
    let remote = null;
    if (file) { try { const r = JSON.parse(file.text); if (r && r.langs && r.settings) remote = normalize(r); } catch (e) {} }
    if (S) { cloudLater(); return { status: 'later' }; }
    const beforeLang = state.settings.lang;
    const local = JSON.stringify(state);
    if (remote) {
      const merged = mergeStates(state, remote);
      if (JSON.stringify(merged) !== local) {
        state = merged;
        try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
        if (state.settings.native !== uiLang) setUiLang(state.settings.native);
        if (state.settings.lang !== beforeLang) await loadLanguage(false).catch(() => {});
        if (typeof syncNotifications === 'function') syncNotifications(true);
        if (!S) go(tab);
      }
    }
    const text = JSON.stringify(state);
    if (!file || text !== file.text) await cl.put(token, file && file.id, text);
    setCloudInfo({ on: true, at: Date.now(), error: null, needLogin: false });
    return { status: 'ok' };
  } catch (e) {
    if (e.code === 'PENDING') return { status: 'pending' };
    const needLogin = e.code === 'NEED_CONSENT' || e.code === 'CANCELED';
    setCloudInfo({ error: String(e.message || e).slice(0, 120), needLogin, failedAt: Date.now() });
    throw e;
  }
}
function cloudSection() {
  const c = cloudInfo(), cl = cloudOf(c);
  const btn = (p, icon, cls = '') => `<button class="btn-ghost ${cls}" data-cloud="${p}" ${CLOUDS[p].ready() ? '' : 'disabled'}>${icon} ${tr(p === 'gdrive' ? '구글 드라이브 연결' : 'OneDrive 연결')}</button>`;
  let body;
  if (!NATIVE) body = `<p class="small muted">${tr('클라우드 동기화는 안드로이드 앱에서 쓸 수 있어요. 웹에서는 아래 내보내기·가져오기를 써 주세요.')}</p>`;
  else if (!window.Native.hasDrive) body = `<p class="small muted">${tr('클라우드 동기화를 쓰려면 새 설치 파일(v{v} 이상)을 한 번 설치해 주세요.', { v: CLOUD_NATIVE_MIN })}</p>${apkButton()}`;
  else if (!c.on) body = `${btn('gdrive', '🟢')}${btn('onedrive', '🔷')}${CLOUDS.onedrive.ready() ? '' : `<p class="small muted">${tr('OneDrive 연결은 준비 중이에요(앱 등록이 필요해요).')}</p>`}<p class="small muted" id="cloud-msg"></p>`;
  else {
    const P = tr(cl.name);
    const status = c.needLogin ? tr('{P} 연결이 풀렸어요. 다시 연결해 주세요.', { P })
      : c.error && (c.failedAt || 0) > (c.at || 0) ? tr('동기화하지 못했어요: {e}', { e: esc(c.error) })
      : c.at ? tr('마지막 동기화: {t}', { t: new Date(c.at).toLocaleString(uiLocale()) }) : tr('아직 동기화하지 않았어요.');
    body = `<p class="small"><b>${tr('{P}에 연결돼 있어요.', { P })}</b><br><span id="cloud-msg">${status}</span></p>
      <div class="row">${c.needLogin ? btn(c.provider || 'gdrive', '☁️', 'grow') : `<button class="btn-ghost grow" id="cloud-now">🔄 ${tr('지금 동기화')}</button>`}<button class="btn-ghost grow" id="cloud-off">${tr('연결 끊기')}</button></div>`;
  }
  return `<section class="card stack"><h2>☁️ ${tr('클라우드 동기화')}</h2>
    <p class="small muted">${tr('학습 기록을 내 구글 드라이브나 OneDrive의 이 앱 전용 폴더에 저장하고, 다른 기기의 기록과 자동으로 합쳐요. 다른 파일은 보지 않아요.')} ${tr('공부를 마치거나 앱을 닫을 때, 다시 열 때 자동으로 동기화해요.')}</p>
    ${body}</section>`;
}
function bindCloudSection() {
  const run = async provider => {
    const msg = document.getElementById('cloud-msg');
    document.querySelectorAll('[data-cloud],#cloud-now').forEach(b => { b.disabled = true; });
    const first = !cloudInfo().at;
    if (provider) setCloudInfo({ on: true, provider });
    if (msg) msg.textContent = tr(provider === 'onedrive' && !msTokens().refresh ? '브라우저에서 마이크로소프트 계정으로 로그인해 주세요…' : '동기화하는 중…');
    let r = null;
    try { r = await cloudSync(true); } catch (e) {
      if (first && (e.code === 'CANCELED' || e.code === 'NEED_CONSENT')) setCloudInfo({ on: false, error: null, needLogin: false });
    }
    if (r && r.status === 'pending') { if (first) setCloudInfo({ on: false }); return; }
    if (tab === 'settings' && !S) settings();
  };
  on('[data-cloud]', 'click', e => run(e.currentTarget.dataset.cloud));
  on('#cloud-now', 'click', () => run());
  on('#cloud-off', 'click', () => {
    if (!confirm(tr('연결을 끊을까요? 클라우드에 저장된 기록은 지우지 않아요.'))) return;
    localStorage.removeItem(CLOUD_KEY);
    setMsTokens(null);
    clearTimeout(cloudTimer);
    settings();
  });
}

function settings() {
  tab = 'settings';
  const st = state.settings;
  const seg = (attr, items, cur) => `<div class="seg">${items.map(([v, label]) => `<button data-${attr}="${v}" class="${String(v) === String(cur) ? 'on' : ''}">${label}</button>`).join('')}</div>`;
  render(`
    <h1>${tr('설정')}</h1>
    <section class="card stack"><h2>${tr('내가 쓰는 언어')}</h2>
      <div class="row spread"><span>${nativeById(st.native || 'ko').flag} ${esc(nativeById(st.native || 'ko').name)}</span><button class="btn-small ghost" id="change-native">${tr('바꾸기')}</button></div></section>
    <section class="card stack"><h2>${tr('배울 언어')}</h2>
      <p class="small muted">${tr('{L}로 배우는 과정이에요. 필요한 언어만 받아 두면 앱 용량이 작게 유지돼요. 지워도 학습 기록은 남아요.', { L: esc(nativeById(st.native || 'ko').name) })}</p>
      ${languages.length ? `<div class="list packs">${languages.map(p => packRow(p) + strokeRow(p)).join('')}</div>` : `<p class="small muted">${tr('이 언어로 배우는 과정은 아직 준비 중이에요.')}</p>`}</section>
    <section class="card stack"><h2>${tr('하루 목표')}</h2>
      ${seg('goal', [[10, tr('가볍게 10')], [20, tr('보통 20')], [30, tr('열심히 30')], [50, tr('집중 50')]], st.dailyGoal)}
      <p class="small muted">${tr('레슨 하나에 10~15 XP예요.')}</p></section>
    <section class="card stack"><h2>${tr('소리')}</h2>
      <div class="row spread"><span>${tr('효과음')}</span>${seg('sound', [[1, tr('켜기')], [0, tr('끄기')]], st.sound ? 1 : 0)}</div>
      <div class="row spread"><span>${tr('자동 발음')}</span>${seg('auto', [[1, tr('켜기')], [0, tr('끄기')]], st.autoSpeak ? 1 : 0)}</div>
      <div class="row spread"><span>${tr('말하기 문제')}</span>${seg('speaking', [[1, tr('켜기')], [0, tr('끄기')]], st.speaking ? 1 : 0)}</div>
      ${hasListen() ? '' : `<p class="small muted">${tr('이 브라우저는 음성 인식을 지원하지 않아 말하기 문제 대신 다른 문제가 나와요.')}</p>`}
      ${!lang ? '' : canSpeak() ? `<button class="btn-ghost" id="testvoice">🔊 ${tr('발음 테스트')} (${esc(lang.hello)}) · ${tr('목소리 {n}개', { n: voices.length })}</button>` : `<p class="small muted">${tr('이 브라우저는 음성 읽기를 지원하지 않아요.')}</p>`}
      ${lang && canSpeak() && !voices.length ? `<p class="small muted">${tr('{L} 음성이 기기에 없을 수 있어요. 휴대폰 설정 → 텍스트 음성 변환에서 {L} 음성을 받아 주세요.', { L: esc(lang.name) })}</p>` : ''}
    </section>
    ${notifySection(st)}
    ${cloudSection()}
    <section class="card stack"><h2>${tr('콘텐츠와 업데이트')}</h2>
      <p class="small muted">${tr('단어와 언어는 오픈소스 저장소 {link}에서 받아 와요. 누군가 저장소에 단어나 언어를 추가하면 앱을 다시 설치하지 않아도 반영돼요.', { link: `<a href="https://github.com/${REPO}" data-ext>github.com/${REPO}</a>` })}</p>
      <p class="small">${NATIVE ? `${tr('지금 쓰는 데이터')}: ${tr(contentInfo.source === 'github' ? 'GitHub 최신' : contentInfo.source === 'cache' ? '마지막으로 받은 GitHub 데이터' : '앱에 들어 있는 데이터')}${contentInfo.at ? ` (${new Date(contentInfo.at).toLocaleString(uiLocale())})` : ''}` : tr('웹 버전은 항상 GitHub Pages의 최신 내용이에요.')}</p>
      <p class="small">${tr('앱 버전')} v${APP_VERSION}${updateInfo ? ` · ${tr('최신')} v${esc(updateInfo.version)}` : ''}${apkVer && apkVer !== APP_VERSION ? `<br><span class="muted">${tr('앱 안에서 바로 업데이트됐어요 (처음 설치한 파일은 v{v}, 다시 설치할 필요 없어요)', { v: esc(apkVer) })}</span>` : ''}</p>
      ${NATIVE ? `<p class="small muted">${tr('새 버전은 바뀐 파일만 받아서 앱 안에서 바로 적용돼요. 새 기기 기능이 들어갈 때만 설치 파일을 다시 받아요.')}</p>` : ''}
      <button class="btn-ghost" id="checkupdate">🔄 ${tr('지금 업데이트 확인')}</button>
      <p class="small muted" id="updmsg"></p>
      <div class="stack" id="updapk"></div>
    </section>
    <section class="card stack"><h2>${tr('기록 백업')}</h2>
      <p class="small muted">${cloudOn() ? tr('학습 기록은 {P}와 동기화돼요. 파일로도 따로 보관할 수 있어요.', { P: tr(cloudOf().name) }) : tr('학습 기록은 이 기기에만 저장돼요. 기기를 바꾸기 전에 내보내 두세요.')}</p>
      <div class="row"><button class="btn-ghost grow" id="export">${tr('내보내기')}</button><button class="btn-ghost grow" id="import">${tr('가져오기')}</button></div>
      <input type="file" id="file" accept="application/json,.json" hidden></section>
    <section class="card stack"><button class="btn-ghost danger" id="reset">${tr('학습 기록 초기화')}</button></section>
    <p class="hint">${tr('하루한입')} v${APP_VERSION} · <a href="https://github.com/qkaTlehdrnf/daily-lang">GitHub</a></p>
    ${navBar()}
  `, 'settings');
  bindNav();
  bindPackRows(settings);
  on('#change-native', 'click', nativePicker);
  bindNotifySection(st);
  bindCloudSection();
  on('[data-goal]', 'click', e => { st.dailyGoal = Number(e.currentTarget.dataset.goal); save(); settings(); });
  on('[data-sound]', 'click', e => { st.sound = e.currentTarget.dataset.sound === '1'; save(); settings(); });
  on('[data-auto]', 'click', e => { st.autoSpeak = e.currentTarget.dataset.auto === '1'; save(); settings(); });
  on('[data-speaking]', 'click', e => { st.speaking = e.currentTarget.dataset.speaking === '1'; save(); settings(); });
  on('#testvoice', 'click', () => speak(lang.hello, 0.85, true));
  on('[data-ext]', 'click', e => { e.preventDefault(); openExternal(e.currentTarget.href); });
  showApkButton();
  bindApkButtons();
  on('#checkupdate', 'click', async () => {
    const msg = document.getElementById('updmsg');
    msg.textContent = tr('확인하는 중…');
    try {
      await loadCatalog(true); await refreshPacks(); if (lang) await loadLanguage(false); pickVoices();
      const u = await checkAppUpdate(true);
      msg.textContent = tr(contentInfo.source === 'github' || !NATIVE ? '단어 {n}개를 최신으로 받았어요.' : '단어 {n}개를 불러왔어요(GitHub에 연결하지 못함).', { n: words.length }) + ' ' + (u && u.newer ? (u.live ? tr('새 버전 v{v}을 받았어요(바뀐 파일 {n}개). 바로 적용할게요…', { v: u.version, n: u.changed }) : tr('새 앱 버전 v{v}이 있어요. 이번엔 설치 파일이 필요해요.', { v: u.version })) : tr(u ? '앱은 최신 버전이에요.' : '새 앱 버전은 확인하지 못했어요. 잠시 뒤 다시 눌러 주세요.'));
      if (u && u.newer && u.live) setTimeout(() => applyLiveUpdate(), 1500);
      showApkButton();
    } catch (er) { msg.textContent = tr('확인하지 못했어요. 인터넷 연결을 확인해 주세요.'); }
  });
  on('#export', 'click', exportData);
  on('#import', 'click', () => document.getElementById('file').click());
  on('#file', 'change', importData);
  on('#reset', 'click', () => { if (confirm(tr('정말 모든 학습 기록을 지울까요? 되돌릴 수 없어요.'))) { state = { ...defaultState(), epoch: Date.now() }; save(); home(); } });
}
async function exportData() {
  const name = `daily-lang-backup-${dayKey()}.json`;
  const blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
  const file = new File([blob], name, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: name }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function importData(e) {
  const f = e.target.files[0]; if (!f) return;
  f.text().then(t => {
    const d = JSON.parse(t);
    if (!d.langs || !d.settings) throw new Error('bad');
    localStorage.setItem(STORE_KEY, JSON.stringify(d)); state = load(); save(); alert(tr('가져왔어요!')); home();
  }).catch(() => alert(tr('백업 파일을 읽지 못했어요.')));
}

/* ================= 시작 ================= */
async function boot() {
  let ok = false;
  try { ok = await loadLanguage(false); }
  catch (e) { render(`<div class="spacer"></div><p class="center">${tr('언어 목록을 불러오지 못했어요. 인터넷 연결을 확인하고 다시 열어 주세요.')}</p><div class="spacer"></div>`); return; }
  save();
  pickVoices();
  if (!state.settings.native) nativePicker(); else if (ok) home(); else coursePicker();
  showUpdatedPopup();
  // 화면은 바로 띄우고, 뒤에서 최신 언어팩 목록을 받아 바뀐 파일만 다시 받습니다
  const before = words.length;
  loadCatalog(true).then(refreshPacks).then(async changed => {
    if (changed && !S && !X) await loadLanguage(false);  // 문제를 푸는 중이면 다음에 켤 때 새 내용으로
    if (!S && tab === 'learn' && (changed || words.length !== before)) home();
  }).catch(() => {});
  if (NATIVE) {
    window.Native.apkVersion().then(v => { apkVer = v; });
    // 알림: 처음 켤 때 한 번 권한을 묻고 앞으로 며칠 치를 예약. 알림을 눌러 열었으면 그 연습으로 바로 갑니다
    window.Native.onNotificationTap(extra => setTimeout(() => onNotificationTap(extra), 300));
    syncNotifications(true);
    window.Native.onResume(() => syncNotifications());
    // 구글 드라이브 동기화: 켤 때, 30분 넘게 내려 뒀다 다시 열 때, 공부하던 중 앱을 내릴 때
    window.Native.onAppUrl(onMsRedirect);
    window.Native.launchUrl().then(onMsRedirect);
    if (cloudOn()) cloudSync().catch(() => {});
    window.Native.onResume(() => { if (cloudOn() && Date.now() - (cloudInfo().at || 0) > 30 * 60e3) cloudSync().catch(() => {}); });
    window.Native.onPause(() => { if (cloudOn() && cloudDirty) cloudSync().catch(() => {}); });
    const check = () => checkAppUpdate().then(u => { if (!u || !u.newer || S || X || SQ) return; if (tab === 'learn') home(); else showUpdatePopup(); });
    check();
    // 앱을 닫지 않고 다시 열었을 때도(뒤에서 깨어남) 확인합니다
    window.Native.onResume(() => { if (Date.now() - Number(localStorage.getItem('daily-lang:update-checked') || 0) > 15 * 60e3) { updateInfo = null; check(); } });
    window.Native.onBack(() => {
      if (document.querySelector('.gloss')) return closeGloss();
      const sheet = [...document.querySelectorAll('.sheet-bg')].pop();  // 맨 위 창부터
      if (sheet && sheet.classList.contains('update-pop')) return updateLater();
      if (sheet && sheet.classList.contains('review-gate')) return sheet.dataset.lock ? window.Native.exit() : gateLater();
      if (sheet) return sheet.remove();
      if (S || X) return document.getElementById('quit') && document.getElementById('quit').click();
      // 60초 퀴즈 중이거나 결과 화면, 언어 고르는 화면이면 앱을 끄지 않고 그 화면의 나가기 버튼을 누른 것으로
      const out = document.querySelector('#sq-quit, #app #home, #back-home');
      if (out) return out.click();
      if (tab !== 'learn') return go('learn');
      window.Native.exit();
    });
  }
}
boot();

if ('serviceWorker' in navigator && !NATIVE) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
