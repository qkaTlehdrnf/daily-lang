/* 안드로이드 앱(Capacitor)에서만 쓰는 기능을 웹과 같은 모양으로 묶어 둡니다.
   웹 브라우저에서는 window.Native.isNative 가 false 이고 아무것도 하지 않습니다. */
'use strict';
(function () {
  const C = window.Capacitor;
  const isNative = !!(C && C.isNativePlatform && C.isNativePlatform());
  const plugin = name => {
    if (!isNative) return null;
    try { return (C.Plugins && C.Plugins[name]) || (C.registerPlugin ? C.registerPlugin(name) : null); } catch (e) { return null; }
  };
  const TTS = plugin('TextToSpeech');
  const STT = plugin('SpeechRecognition');
  const Browser = plugin('Browser');
  const App = plugin('App');
  const FS = plugin('Filesystem');
  const WV = plugin('WebView');
  // 옛 APK에는 없는 플러그인은 isPluginAvailable 로 확인합니다(registerPlugin 은 없는 플러그인도 있는 것처럼 돌려줘요)
  const has = name => isNative && !!C.isPluginAvailable && C.isPluginAvailable(name);
  const LN = has('LocalNotifications') ? plugin('LocalNotifications') : null;  // v0.15.0 APK부터
  // 이 앱 안에 든 플러그인(MainActivity 에서 등록): v0.16.0 APK부터 있어요
  const Http = plugin('CapacitorHttp');
  const DA = has('DriveAuth') ? plugin('DriveAuth') : null;

  /* ---------- 앱 안에서 바로 업데이트 ----------
     설치 파일(APK)을 다시 받지 않고, GitHub main 브랜치에서 바뀐 파일만 내려받아
     앱 저장공간의 web/live 폴더에 넣은 뒤 그 폴더로 화면을 띄웁니다.
     - 무엇이 바뀌었는지는 git 파일 해시(blob sha)로 비교합니다. 앱에 들어 있는 bundle.json 에 각 파일의 해시가 있어요.
     - 내려받은 파일은 해시를 다시 계산해 확인한 뒤에만 씁니다.
     - 새 네이티브 플러그인을 쓰는 기능은 그 플러그인이 있을 때만 켜고(hasNotify, hasDrive 처럼) nativeMin 은 올리지 않습니다.
       옛 APK도 나머지 업데이트는 앱 안에서 계속 받아야 해요. nativeMin 은 새 코드가 옛 APK에서 아예 돌지 않을 때만 올립니다
       (그러면 설치된 APK가 그보다 낮은 앱은 바로 업데이트하지 않고 APK를 받으라고 알려 줍니다).
     - 새 APK를 설치하면 Capacitor가 저장해 둔 폴더를 무시하고 APK에 든 파일로 시작합니다. */
  // 언어 데이터(langs/, packs/)는 앱 본체가 아니라 사용자가 고른 것만 app.js 가 따로 받습니다. 목록(index.json)만 앱에 들어 있어요.
  const WEB_ROOTS = ['index.html', 'style.css', 'app.js', 'native.js', 'sw.js', 'manifest.webmanifest', 'icons/', 'vendor/', 'langs/index.json', 'packs/index.json'];
  const isWeb = p => WEB_ROOTS.some(r => (r.endsWith('/') ? p.startsWith(r) : p === r));
  const isCode = p => isWeb(p) && !/^(langs|packs)\//.test(p);  // 언어팩 목록은 app.js 가 따로 최신으로 받습니다
  const LIVE = 'web/live';
  const newer = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
  async function getJson(url) { const r = await fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error(`${r.status} ${url}`); return r.json(); }
  async function blobSha(buf) {
    const head = new TextEncoder().encode(`blob ${buf.byteLength}\0`);
    const all = new Uint8Array(head.length + buf.byteLength); all.set(head); all.set(new Uint8Array(buf), head.length);
    const h = await crypto.subtle.digest('SHA-1', all);
    return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  function b64(buf) {
    const a = new Uint8Array(buf); let s = '';
    for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000));
    return btoa(s);
  }
  const rawUrl = (repo, commit, p) => `https://raw.githubusercontent.com/${repo}/${commit}/${p.split('/').map(encodeURIComponent).join('/')}`;
  const write = (p, buf) => FS.writeFile({ path: `${LIVE}/${p}`, data: b64(buf), directory: 'DATA', recursive: true });
  async function livePath() { const { uri } = await FS.getUri({ path: LIVE, directory: 'DATA' }); return decodeURIComponent(uri.replace(/^file:\/\//, '')); }
  async function runningLive() {
    try { const [{ path }, lp] = await Promise.all([WV.getServerBasePath(), livePath()]); return !!path && path.replace(/\/$/, '') === lp.replace(/\/$/, ''); } catch (e) { return false; }
  }
  let prepared = null, running = null;
  function liveUpdate(repo, onProgress, current) {
    if (!running) running = doLiveUpdate(repo, onProgress || (() => {}), current).finally(() => { running = null; });
    return running;
  }
  // 최신 파일 목록을 알아냅니다. 돌려주는 값: { commit, ref, files: {경로: 해시}, got: {경로: 내용}, pkg } (이미 최신이면 null)
  async function latestFromApi(repo, local) {
    const br = await getJson(`https://api.github.com/repos/${repo}/branches/main`);
    const commit = br.commit.sha;
    if (commit === local.commit) return null;
    const tree = await getJson(`https://api.github.com/repos/${repo}/git/trees/${br.commit.commit.tree.sha}?recursive=1`);
    const files = {};
    tree.tree.forEach(x => { if (x.type === 'blob' && isWeb(x.path)) files[x.path] = x.sha; });
    return { commit, ref: commit, files, got: {}, pkg: await getJson(rawUrl(repo, commit, 'package.json')) };
  }
  // GitHub API는 같은 IP에서 1시간에 60번까지라 통신사 망에서는 막힐 수 있어요.
  // 그때는 제한이 없는 raw 파일만으로 받습니다: 새 버전의 태그(v버전, android.yml 이 만듦)에서 앱 파일을 모두 받아 비교해요.
  async function latestFromTag(repo, local, current) {
    const pkg = await getJson(rawUrl(repo, 'main', 'package.json'));
    if (!current || !newer(pkg.version, current)) return null;
    const ref = `v${pkg.version}`, files = {}, got = {};
    const load = async p => {
      const r = await fetch(rawUrl(repo, ref, p), { cache: 'no-store' });
      if (r.status === 404) return false;
      if (!r.ok) throw new Error(`download ${p}`);
      got[p] = await r.arrayBuffer(); files[p] = await blobSha(got[p]);
      return true;
    };
    // 꼭 있어야 하는 파일은 sw.js 의 CORE 목록에서 읽습니다 (새로 생긴 파일도 여기에 있어요)
    if (!(await load('sw.js'))) throw new Error(`no tag ${ref}`);
    const core = /const CORE = \[([^\]]*)\]/.exec(new TextDecoder().decode(got['sw.js']));
    if (!core) throw new Error('no core list');
    const must = [...core[1].matchAll(/'([^']+)'/g)].map(m => m[1]).filter(isWeb);
    for (const p of new Set([...must, 'index.html', 'app.js', 'native.js'])) if (!got[p] && !(await load(p))) throw new Error(`download ${p}`);
    // 나머지는 지금 있는 파일들. 새 버전에서 없어진 파일이면 건너뜁니다
    for (const p of Object.keys(local.files || {})) if (isWeb(p) && !got[p]) await load(p);
    return { commit: '', ref, files, got, pkg };
  }
  // 새 app.js 에서 바뀐 점 목록(CHANGES)만 글자 그대로 떼어 냅니다 (업데이트를 권하는 팝업에 보여 줄 말)
  const changesOf = buf => { const m = buf && /^const CHANGES = \[\n([\s\S]*?)\n\];/m.exec(new TextDecoder().decode(buf)); return m ? m[1] : ''; };
  async function doLiveUpdate(repo, onProgress, current) {
    if (!FS || !WV) return { status: 'unsupported' };
    if (prepared) return prepared;
    let local;
    try { local = await getJson('bundle.json'); } catch (e) { return { status: 'unsupported' }; }
    let latest;
    try { latest = await latestFromApi(repo, local); } catch (e) { latest = await latestFromTag(repo, local, current); }
    if (!latest) return { status: 'none' };
    const { commit, ref, files: remote, pkg } = latest;
    const changed = Object.keys(remote).filter(p => remote[p] !== (local.files || {})[p]);
    if (!changed.some(isCode)) return { status: 'none' };
    let apk = '';
    try { apk = (await App.getInfo()).version; } catch (e) {}
    if (pkg.nativeMin && (!apk || newer(pkg.nativeMin, apk))) return { status: 'apk', version: pkg.version };
    // 1) 바뀐 파일을 먼저 모두 받아 확인해 둡니다 (중간에 끊겨도 앱이 반쯤 바뀌지 않게)
    const got = {};
    // index.html 은 늘 원본을 받습니다 (지금 화면의 것은 앱이 스크립트를 끼워 넣은 상태일 수 있어서)
    const fetchList = changed.includes('index.html') ? changed : changed.concat('index.html');
    for (const p of fetchList) {
      if (latest.got[p]) { got[p] = latest.got[p]; continue; }
      const r = await fetch(rawUrl(repo, ref, p), { cache: 'no-store' });
      if (!r.ok) throw new Error(`download ${p}`);
      const buf = await r.arrayBuffer();
      if (await blobSha(buf) !== remote[p]) throw new Error(`hash ${p}`);
      got[p] = buf;
    }
    // 2) 처음이면 지금 쓰는(APK에 든) 파일을 web/live 로 한 번 옮겨 둡니다
    if (!(await runningLive())) {
      try { await FS.rmdir({ path: LIVE, directory: 'DATA', recursive: true }); } catch (e) {}
      // 파일이 1,000개가 넘어서(한자 획순 데이터) 여러 개를 동시에 옮깁니다
      const todo = Object.keys(remote).filter(p => !got[p]);
      let k = 0, done = 0;
      const worker = async () => {
        while (k < todo.length) {
          const p = todo[k++];
          const r = await fetch(p);
          if (!r.ok) throw new Error(`local ${p}`);
          await write(p, await r.arrayBuffer());
          if (++done % 25 === 0) onProgress(done, todo.length);
        }
      };
      await Promise.all(Array.from({ length: 8 }, worker));
    }
    // 3) 바뀐 파일과 새 목록(bundle.json)을 씁니다. bundle.json 이 맨 마지막이에요.
    for (const p of fetchList) await write(p, got[p]);
    await write('bundle.json', new TextEncoder().encode(JSON.stringify({ commit, files: remote })).buffer);
    prepared = { status: 'ready', version: pkg.version, changed: changed.length, notes: changesOf(got['app.js']) };
    return prepared;
  }
  // 준비된 새 버전으로 바로 바꾸기 (다시 켤 때도 그 폴더로 시작합니다)
  async function applyUpdate() {
    if (await runningLive()) { location.reload(); return; }
    await WV.setServerBasePath({ path: await livePath() });
  }
  // web/live 로 떠 있으면 다음에 켤 때도 그 폴더를 쓰도록 저장
  if (FS && WV) runningLive().then(on => { if (on) WV.persistServerBasePath().catch(() => {}); });

  let nativeVoices = [], voicesFor = null, voicesOk = false;
  async function loadVoices(lang) {
    if (!TTS) return [];
    voicesFor = lang;
    try {
      const { voices } = await TTS.getSupportedVoices();
      const base = lang.split('-')[0].toLowerCase();
      const all = (voices || []).map((v, i) => ({ ...v, index: i })).filter(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith(base));
      // 인터넷이 있어야 하는 목소리(…-network)는 늦게 나오거나 아예 안 나올 수 있어 기기에 깔린 목소리만 섞어 씁니다
      const local = all.filter(v => v.localService !== false && !/network/i.test(v.voiceURI || ''));
      nativeVoices = local.length ? local : all;
      voicesOk = true;
    } catch (e) { nativeVoices = []; voicesOk = false; }  // 음성 엔진이 아직 준비 전이면 다음에 말할 때 다시 읽어요
    return nativeVoices;
  }

  const wait = ms => new Promise(r => setTimeout(r, ms));
  // 공부 알림 채널 (scheduleReminders 에서 처음 한 번 만듭니다)
  const CHANNEL = 'study-banner';
  let channelReady = false;
  let speakSeq = 0;

  window.Native = {
    isNative,
    hasTTS: !!TTS,
    hasSTT: !!STT,
    loadVoices,
    voiceCount: () => nativeVoices.length,
    // 말하기. 새 말이 오면 앞의 말은 끊깁니다(플러그인이 QUEUE_FLUSH 로 말해요).
    // - 앱을 켠 직후처럼 음성 엔진이 아직 준비 전이면 잠깐씩 기다렸다가 다시 시도합니다 (전에는 그냥 조용히 넘어갔어요).
    // - 고른 목소리로 실패하면 기본 목소리로 한 번 더 말합니다.
    async speak(text, lang, rate, vary, who) {  // who(0·1): 대화 듣기에서 말하는 사람마다 다른 목소리
      if (!TTS) return;
      const my = ++speakSeq;
      if (!voicesOk && voicesFor) loadVoices(voicesFor);
      const base = { text, lang, rate: Math.max(0.3, rate), pitch: 1.0, volume: 1.0, category: 'playback' };
      let opt = vary && nativeVoices.length > 1 ? { ...base, voice: nativeVoices[Math.floor(Math.random() * nativeVoices.length)].index } : base;
      if (who !== undefined) opt = { ...base, pitch: who ? 1.15 : 0.9, ...(nativeVoices.length > 1 ? { voice: nativeVoices[who % nativeVoices.length].index } : {}) };
      for (let tries = 0; tries < 12 && my === speakSeq; tries++) {
        try { await TTS.speak(opt); return; } catch (e) {
          const msg = String((e && (e.message || e.code)) || e || '');
          if (/not yet initialized|unavailable/i.test(msg)) { await wait(250); continue; }  // 엔진 준비 중 (최대 3초)
          if (opt.voice !== undefined) { opt = base; continue; }  // 이 목소리가 안 되면 기본 목소리로
          return;  // 언어가 없는 등 다시 해도 안 되는 경우
        }
      }
    },
    stop() { speakSeq++; if (TTS) TTS.stop().catch(() => {}); },
    // 음성 인식: 들린 말 후보들을 돌려줍니다
    async listen(lang) {
      if (!STT) throw new Error('no-stt');
      const { available } = await STT.available();
      if (!available) throw new Error('unavailable');
      const perm = await STT.checkPermissions();
      if (perm.speechRecognition !== 'granted') {
        const r = await STT.requestPermissions();
        if (r.speechRecognition !== 'granted') throw new Error('denied');
      }
      const res = await STT.start({ language: lang, maxResults: 5, partialResults: false, popup: false });
      return (res && res.matches) || [];
    },
    stopListening() { try { STT && STT.stop(); } catch (e) {} },
    openUrl(url) { if (Browser) Browser.open({ url }); else window.open(url, '_blank'); },
    onBack(fn) { if (App) App.addListener('backButton', fn); },
    onResume(fn) { if (App) App.addListener('resume', fn); },
    onPause(fn) { if (App) App.addListener('pause', fn); },
    // 구글 드라이브 동기화: 폰의 구글 계정으로 드라이브 앱 폴더 권한을 받고 접근 토큰을 돌려줍니다.
    // interactive 가 false 면 동의 화면을 띄우지 않고, 아직 권한이 없으면 NEED_CONSENT 로 거절합니다.
    hasDrive: !!DA,
    // OneDrive 로그인: 브라우저에서 로그인하면 io.github.qkatlehdrnf.dailylang://auth?code=… 로 앱이 다시 열립니다(AndroidManifest의 intent-filter)
    onAppUrl(fn) { if (App) App.addListener('appUrlOpen', e => fn(e.url)); },
    async launchUrl() { try { const r = App && await App.getLaunchUrl(); return (r && r.url) || ''; } catch (e) { return ''; } },
    closeBrowser() { try { if (Browser) Browser.close(); } catch (e) {} },
    // 토큰 요청은 네이티브 HTTP로 보냅니다(WebView의 fetch는 Origin 헤더가 붙어 마이크로소프트가 브라우저 앱으로 여기고 거절해요)
    async postForm(url, form) {
      const data = new URLSearchParams(form).toString();
      if (!Http) { const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data }); return { status: r.status, data: await r.json().catch(() => ({})) }; }
      const r = await Http.request({ url, method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, data });
      return { status: r.status, data: typeof r.data === 'string' ? JSON.parse(r.data || '{}') : (r.data || {}) };
    },
    async driveToken(interactive) {
      if (!DA) throw Object.assign(new Error('unsupported'), { code: 'UNSUPPORTED' });
      const r = await DA.authorize({ interactive: !!interactive });
      return r.accessToken;
    },
    exit() { if (App) App.exitApp(); },
    canLiveUpdate: !!(FS && WV),
    liveUpdate,
    applyUpdate,
    // 공부 알림 (LocalNotifications 플러그인, v0.15.0 APK부터 들어 있어요)
    hasNotify: !!LN,
    async notifyPermission(ask) {
      if (!LN) return 'unsupported';
      try {
        let { display } = await LN.checkPermissions();
        if (display !== 'granted' && display !== 'denied' && ask) ({ display } = await LN.requestPermissions());
        return display;
      } catch (e) { return 'unsupported'; }
    },
    // 우리 알림(id 1000~9999)을 모두 지우고 list 로 새로 예약합니다. list: [{ id, at: Date, title, body }]
    // 알림 채널: 중요도 높음(4)이라 화면 위에 배너(헤드업)로 떠요. 기본 채널은 중요도 보통이라 상태 표시줄에만 조용히 쌓였어요.
    // 채널 중요도는 한 번 만들면 앱에서 바꿀 수 없어서, 바꾸려면 새 id로 만들어야 해요.
    async scheduleReminders(list, channelName) {
      if (!LN) return false;
      try {
        if (!channelReady) {
          try { await LN.createChannel({ id: CHANNEL, name: channelName || '하루한입', description: '', importance: 4, visibility: 1, vibration: true }); } catch (e) {}
          channelReady = true;
        }
        const { notifications } = await LN.getPending();
        const old = (notifications || []).filter(n => n.id >= 1000 && n.id < 10000).map(n => ({ id: n.id }));
        if (old.length) await LN.cancel({ notifications: old });
        if (!list.length) return true;
        // 정확한 시각 알람(Android 12+ 별도 권한)은 쓰지 않아요: 그 권한 화면이 뜨지 않게, 몇 분 늦어도 괜찮은 알림이라서
        await LN.schedule({ notifications: list.map(n => ({ id: n.id, title: n.title, body: n.body, largeBody: n.body, schedule: { at: n.at, allowWhileIdle: true }, channelId: CHANNEL, extra: n.extra || null, smallIcon: 'ic_stat_notify', iconColor: '#c8442f', isExactNotification: false, autoCancel: true })) });
        return true;
      } catch (e) { return false; }
    },
    // 알림을 눌러 앱이 열렸을 때 (앱이 꺼져 있다가 켜져도 플러그인이 이벤트를 보관해 두었다가 전해 줘요)
    onNotificationTap(fn) { if (LN) LN.addListener('localNotificationActionPerformed', e => fn((e && e.notification && e.notification.extra) || null)); },
    async apkVersion() { try { return (await App.getInfo()).version; } catch (e) { return ''; } },
  };
})();
