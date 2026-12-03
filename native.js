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

  let nativeVoices = [];
  async function loadVoices(lang) {
    if (!TTS) return [];
    try {
      const { voices } = await TTS.getSupportedVoices();
      const base = lang.split('-')[0].toLowerCase();
      nativeVoices = (voices || []).map((v, i) => ({ ...v, index: i })).filter(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith(base));
    } catch (e) { nativeVoices = []; }
    return nativeVoices;
  }

  window.Native = {
    isNative,
    hasTTS: !!TTS,
    hasSTT: !!STT,
    loadVoices,
    voiceCount: () => nativeVoices.length,
    async speak(text, lang, rate, vary) {
      if (!TTS) return;
      try { await TTS.stop(); } catch (e) {}
      const opt = { text, lang, rate: Math.max(0.3, rate), pitch: 1.0, volume: 1.0, category: 'playback' };
      if (vary && nativeVoices.length > 1) opt.voice = nativeVoices[Math.floor(Math.random() * nativeVoices.length)].index;
      try { await TTS.speak(opt); } catch (e) { /* 음성 엔진이 없으면 조용히 넘어감 */ }
    },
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
    exit() { if (App) App.exitApp(); },
  };
})();
