// 한국어 로마자 표기: 국어의 로마자 표기법(소리대로). 띄어쓰기 한 덩이 안에서만 소리를 잇습니다.
// 된소리되기는 적지 않고, ㄱㄷㅂ+ㅎ 은 kh/th/ph 로 적습니다. 과정의 로마자를 만든 규칙과 같습니다.
const L = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', T = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
const zip = (k, v) => Object.fromEntries([...k].map((c, i) => [c, v[i]]));
const RL = { ...zip(L, 'g kk n d tt r m b pp s ss _ j jj ch k t p h'.split(' ')), ㅇ: '' };
const RV = zip(V, 'a ae ya yae eo e yeo ye o wa wae oe yo u wo we wi yu eu ui i'.split(' '));
const RT = { ㄱ: 'k', ㄴ: 'n', ㄷ: 't', ㄹ: 'l', ㅁ: 'm', ㅂ: 'p', ㅇ: 'ng', '': '' };
const SPLIT = { ㄳ: 'ㄱㅅ', ㄵ: 'ㄴㅈ', ㄶ: 'ㄴㅎ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ', ㄽ: 'ㄹㅅ', ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅀ: 'ㄹㅎ', ㅄ: 'ㅂㅅ' };
const NEU = { '': '' };
for (const [to, from] of Object.entries({ ㄱ: 'ㄱㄲㅋㄳㄺ', ㄴ: 'ㄴㄵㄶ', ㄷ: 'ㄷㅅㅆㅈㅊㅌㅎ', ㄹ: 'ㄹㄼㄽㄾㅀ', ㅁ: 'ㅁㄻ', ㅂ: 'ㅂㅍㅄㄿ', ㅇ: 'ㅇ' })) for (const c of from) NEU[c] = to;
const NASAL = { ㄱ: 'ㅇ', ㄷ: 'ㄴ', ㅂ: 'ㅁ' };
// 소리가 규칙과 다른 말: 소리 나는 대로 바꿔 놓고 읽습니다
const SAY = [['원룸', '원눔'], ['맛없', '마덥'], ['꽃잎', '꼰닙'], ['나뭇잎', '나문닙'], ['깻잎', '깬닙'], ['알약', '알략'], ['담요', '담뇨'], ['휘발유', '휘발류'], ['첫인상', '처딘상'], ['색연필', '생년필'], ['집안일', '지반닐'], ['한여름', '한녀름'], ['십육', '심뉵'], ['백육', '뱅뉵'], ['육십육', '육씸뉵'], ['넓적', '넙쩍'], ['판단력', '판단녁'], ['결단력', '결딴녁'], ['생산량', '생산냥'], ['닭고', '닥고'], ['볼일', '볼릴'], ['별일', '별릴'], ['겉옷', '거돗'], ['첫아', '처다'], ['몇인', '며딘'], ['웃어른', '우더른'], ['헛웃', '허돗'], ['물약', '물략'], ['밭일', '반닐'], ['옛이야기', '옌니야기'], ['할일', '할릴'], ['부엌일', '부엉닐'], ['서른여', '서른녀']];
const has = (set, c) => !!c && set.includes(c);
function word(w) {
  for (const [a, b] of SAY) w = w.replaceAll(a, b);
  const s = [...w].map(c => { const o = c.charCodeAt(0) - 0xAC00; return [L[Math.floor(o / 588)], V[Math.floor(o % 588 / 28)], T[o % 28]]; });
  const out = [];
  s.forEach(([l, v, t], i) => {
    const n = s[i + 1];
    let on = RL[l], coda;
    if (t && n) {
      const [nl, nv] = n;
      const [a, b0] = SPLIT[t] || ['', t];
      if (nl === 'ㅇ' && t !== 'ㅇ') {
        let b = b0 === 'ㅎ' ? '' : b0;
        coda = a;
        if (!b) { if (has('ㄴㄹ', coda)) { n[0] = coda; coda = ''; } }
        else { if (nv === 'ㅣ' && has('ㄷㅌ', b)) b = b === 'ㄷ' ? 'ㅈ' : 'ㅊ'; n[0] = b; }
      } else if (nl === 'ㅎ' && t !== 'ㅇ') {
        if (b0 === 'ㅈ' || (b0 === 'ㄷ' && has('ㅣㅕ', nv))) { coda = a; n[0] = 'ㅊ'; } else coda = t;
      } else if (has('ㅎㄶㅀ', t) && has('ㄱㄷㅈ', nl)) { coda = { ㅎ: '', ㄶ: 'ㄴ', ㅀ: 'ㄹ' }[t]; n[0] = { ㄱ: 'ㅋ', ㄷ: 'ㅌ', ㅈ: 'ㅊ' }[nl]; }
      else if (has('ㅎㄶㅀ', t) && nl === 'ㅅ') coda = { ㅎ: '', ㄶ: 'ㄴ', ㅀ: 'ㄹ' }[t];
      else if (t === 'ㄺ' && has('ㄱㄲ', nl)) coda = 'ㄹ';
      else if (t === 'ㄼ' && w[i] === '밟') coda = 'ㅂ';
      else coda = t;
      coda = NEU[coda];
      const nn = n[0];
      if (has('ㄴㅁ', nn) && NASAL[coda]) coda = NASAL[coda];
      else if (nn === 'ㄹ' && NASAL[coda]) { coda = NASAL[coda]; n[0] = 'ㄴ'; }
      else if (nn === 'ㄹ' && has('ㅁㅇ', coda)) n[0] = 'ㄴ';
      else if (nn === 'ㄹ' && coda === 'ㄴ') coda = 'ㄹ';
      else if (nn === 'ㄴ' && coda === 'ㄹ') n[0] = 'ㄹ';
    } else coda = w[i] === '밟' ? 'ㅂ' : NEU[t];
    if (on === 'r' && out.length && out.at(-1).endsWith('l')) on = 'l';
    out.push(on + RV[v] + RT[coda]);
  });
  return out.join('');
}
export const romanize = s => s.replace(/[가-힣]+/g, m => word(m));
