// 발음 표기를 사전·규칙과 견주는 방법 (언어마다 하나씩)
import { pinyin } from 'pinyin-pro';
import kuromoji from 'kuromoji';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

/* ── 영어·프랑스어·독일어·스페인어: 공개 발음 사전 ipa-dict (MIT) ── */
const DICT_BASE = 'https://raw.githubusercontent.com/open-dict-data/ipa-dict/972cd67dd5f96bc5660e28070cde26e3928abcd7/data/';
const DICTS = {
  en: ['en_US.txt', '2af6f154a5c363275f052d1f85acedef38ed185ca9745aa4314be77f6b70de67'],
  fr: ['fr_FR.txt', '4b4133e294dd3f49f98fcb02bbce1da3f1ed481d7c768e8b4ed93936464dc4cf'],
  de: ['de.txt', 'd36d11dbcc226468a22f0fb3a0794ee0ce142bf277e26e517a8bfd0de1ec2653'],
  es: ['es_ES.txt', '5c1f7afc5afcf8083075430fbd31d293d2ab272c78c92a739acc5a5f05caf4b4'],
};
const CACHE = new URL('./.cache/', import.meta.url).pathname;
async function dictText(file, sha) {
  const path = CACHE + file;
  let buf = existsSync(path) ? readFileSync(path) : null;
  const sum = b => createHash('sha256').update(b).digest('hex');
  if (!buf || sum(buf) !== sha) {
    const res = await fetch(DICT_BASE + file);
    if (!res.ok) throw new Error(`사전 ${file} 을 받지 못했어요 (${res.status})`);
    buf = Buffer.from(await res.arrayBuffer());
    if (sum(buf) !== sha) throw new Error(`사전 ${file} 의 내용이 정해 둔 것과 달라요`);
    mkdirSync(CACHE, { recursive: true });
    writeFileSync(path, buf);
  }
  return buf.toString('utf8');
}

// 사전마다 적는 법이 달라서(ɹ/r, ɫ/l, 약한 모음 ɪ/ə, 음절 점 …) 뜻이 갈리는 차이만 남기고 맞춥니다.
// 강세는 ˈ 를 음절 앞이 아니라 모음 앞으로 옮겨서, 음절을 어디서 끊었는지는 따지지 않습니다.
const stress = (s, vowels) => s.replace(new RegExp(`ˈ([^${vowels}ˈ]*)([${vowels}])`, 'g'), '$1ˈ$2').replace(/ˈ(?![^ˈ]*$)/g, '');
const NORM = {
  en(s) {
    s = s.normalize('NFD').replace(/ɫ/g, 'l').replace(/ɹ/g, 'r').replace(/[ˌ.ː\s]/g, '').replace(/ɝ|ɚ|ɜr|ər|ʌr/g, 'R').replace(/ɡ/g, 'g')
      .replace(/oʊ/g, 'O').replace(/aɪ/g, 'Y').replace(/aʊ/g, 'W').replace(/eɪ/g, 'E').replace(/ɔɪ/g, 'Q').replace(/Rr/g, 'R').replace(/[ɔɑ]/g, 'a')
      .replace(/[ʊu]r/g, 'Ur').replace(/[ɪi]ə?r/g, 'Ir').replace(/ær/g, 'ɛr').replace(/hw|ʍ/g, 'w').replace(/tʃ/g, 'C').replace(/dʒ/g, 'J').replace(/([nltdsz])ju/g, '$1u').replace(/ŋ(?=[kg])/g, 'n');
    const V = 'aeiouæɛɪʊəʌROYWEQUI';
    if (!s.includes('ˈ') && [...s].filter(c => V.includes(c)).length === 1) s = 'ˈ' + s;
    return stress(s, V).replace(/ˈʌ/g, 'ˈə').replace(/ˈɪ/g, 'ˈ!').replace(/ˈi/g, 'ˈ1')
      .replace(/j[uʊə](?!r)/g, 'jə').replace(/(?<!ˈ)[uʊ]/g, 'ə').replace(/əw/g, 'ə').replace(/(?<!ˈ)[ɪʌiɛæ]/g, 'ə').replace(/(?<!ˈ)O/g, 'ə').replace(/(?<!ˈ)R/g, 'ər').replace(/(?<=[ln])(?:ə)(?=ə)/g, 'j').replace(/(.)\1/g, '$1').replace(/(?<!ˈ)ə(?=[lnmr])/g, '').replace(/(.)\1/g, '$1');
  },
  fr: s => s.normalize('NFD').replace(/[.ˈˌː\sʼ‿]/g, '').replace(/ɡ/g, 'g').replace(/ɑ(?!̃)/g, 'a').replace(/œ̃/g, 'ɛ̃').replace(/ə/g, '')
    .replace(/[eɛ](?!̃)/g, 'e').replace(/[oɔ](?!̃)/g, 'o').replace(/[øœ]/g, 'ø').replace(/r/g, 'ʁ').replace(/b(?=[stk])/g, 'p').replace(/ɥ/g, 'y').replace(/w/g, 'u')
    .replace(/i(?=[aeoøuyɑɛɔ])/g, 'j').replace(/ij|ji/g, 'j').replace(/(.)\1/g, '$1'),
  de(s) {
    s = s.normalize('NFD').replace(/m̩|ŋ̍|ŋ̩/g, 'n').replace(/ɱ/g, 'n').replace(/[ˌ.\s̯̩͡ʔ̥̍]/g, '').replace(/ɡ/g, 'g').replace(/ː/g, '').replace(/ɔ[ʏɪøy]/g, 'Q').replace(/a[ʊu]/g, 'W').replace(/a[ɪi]/g, 'Y').replace(/ʁ|ɐ|ɹ/g, 'r');
    if (!s.includes('ˈ')) s = 'ˈ' + s;
    return stress(s, 'aeiouyøœɛɪʊʏəɔãɑQWY').replace(/ɛr|ər|er/g, 'r').replace(/ə/g, '').replace(/ʏ/g, 'y').replace(/ɪ|j/g, 'i').replace(/ʊ/g, 'u').replace(/ɛ/g, 'e').replace(/ɔ/g, 'o').replace(/œ/g, 'ø')
      .replace(/ik(?=k?at|kY|[ts]*$)/g, 'iç').replace(/iç/g, 'ik').replace(/ŋ/g, 'n').replace(/ɑ/g, 'a').replace(/(.)\1/g, '$1');
  },
  es: s => s.replace(/[ˈˌ.\s]/g, '').replace(/ɟ͡?ʝ|ʎ|ʝ/g, 'Y').replace(/β/g, 'b').replace(/ð/g, 'd').replace(/ɣ|ɡ/g, 'g').replace(/t͡ʃ/g, 'tʃ').replace(/ŋ|ɱ|n̪/g, 'n').replace(/̯/g, '').replace(/[ij]/g, 'i').replace(/w/g, 'u')
    .replace(/^r/, 'ɾ').replace(/z/g, 's').replace(/ɲ(?=[tY])/g, 'n').replace(/m(?=[mfpbn]|$)/g, 'n').replace(/nn/g, 'n').replace(/^Y/, 'i'),
};
const ARTICLE = { de: /^(der|die|das|sich)$/i, fr: /^(le|la|les|un|une|se)$/i, es: /^(el|la|los|las|un|una|el\/la)$/i, en: /^(?!)/ };

// 스페인어 강세는 철자로 정해집니다: 모음·n·s 로 끝나면 끝에서 둘째, 아니면 마지막 음절, 악센트가 있으면 그 자리
function esStressFromEnd(word) {
  const w = word.toLowerCase().replace(/qu(?=[eiéí])/g, 'k').replace(/gu(?=[eiéí])/g, 'g').replace(/y$/, 'i').replace(/y(?![aeiouáéíóú])/g, 'i');
  const nuclei = w.match(/[iuü]?(?:[aeoáéó][iuü]?|[íú]|[iuü](?![aeoáéó]))|[íú]/g) || [];
  const acc = nuclei.findIndex(n => /[áéíóú]/.test(n));
  if (acc >= 0) return nuclei.length - acc;
  return nuclei.length < 2 ? 1 : /[aeiouns]$/.test(w) && !/[aeo]i$/.test(w) ? 2 : 1;
}
function esStressOk(word, ipa) {
  const V = /[iuwj]?[̯]?(?:[aeo](?:[iu]̯|[iuwj](?![.aeo]))?|[iu](?:\.|(?![aeo])))/g;
  if (/mente$/.test(word)) return /ˈmente$/.test(ipa);  // -mente 부사는 강세가 둘
  const at = ipa.lastIndexOf('ˈ');
  if (at < 0) return true;
  if (/[íú]/.test(word)) ipa = ipa.replace(/([iu])\.?(?=[aeo])/g, '$1.');  // día: í 뒤에서 음절이 나뉩니다
  return (ipa.slice(at).match(V) || []).length === esStressFromEnd(word);
}

// 결과: { ok: true } | { why, expect }  (why: 사전과 다름 · 사전에 없음 · 발음이 둘 이상)
export async function latinChecker(id) {
  const norm = NORM[id], dict = new Map();
  for (const line of (await dictText(...DICTS[id])).split('\n')) {
    const [w, ipa] = line.trim().split('\t');
    if (!ipa) continue;
    const k = w.toLowerCase(), list = dict.get(k) || [];
    for (const p of ipa.split(', ')) list.push([w, p.replaceAll('/', '')]);
    dict.set(k, list);
  }
  // 독일어 Weg/weg 처럼 대소문자로 갈리면 같은 철자를 먼저 봅니다
  const find = w => { const all = dict.get(w.toLowerCase().replace('’', "'")) || []; const same = all.filter(x => x[0] === w); return [...new Set((same.length ? same : all).map(x => x[1]))]; };
  const single = /^(l|s|d|qu|n|j)['’]/i;
  function one(w, ipa) {
    let prons = find(w);
    if (!prons.length && id === 'fr' && single.test(w)) prons = find(w.replace(single, '')).flatMap(p => [p, w[0].toLowerCase() + p]);
    if (!prons.length) return { why: '사전에 없음', expect: '' };
    const near = new Set(prons.map(norm));
    const n = norm(ipa);
    if (id === 'es' && !esStressOk(w, ipa)) return { why: '강세가 철자 규칙과 다름', expect: prons.join(' | ') };
    if (!near.has(n)) return { why: '사전과 다름', expect: prons.join(' | ') };
    // 관사 없이 두 가지로 읽히는 말은 어느 뜻인지 사람이 봐야 합니다 (resume: 이력서 / 다시 시작하다)
    if (near.size > 1 && !(id === 'fr' && single.test(w))) return { why: '발음이 둘 이상', expect: prons.join(' | ') };
    return { ok: true };
  }
  return (word, reading) => {
    const m = /^\/(.+)\/$/.exec(reading);
    if (!m) return { why: '발음은 / / 로 감싸야 함', expect: '' };
    let ws = word.replace(/[(].*?[)]|[!?¿¡,…]/g, '').trim().split(/\s+/), rs = m[1].trim().split(/\s+/);
    while (ws.length > 1 && ARTICLE[id].test(ws[0])) { if (rs.length >= ws.length) rs.shift(); ws.shift(); }
    if (ws.length !== rs.length) return { why: '단어 수와 발음 수가 다름', expect: '' };
    const res = ws.map((w, i) => ({ w, r: rs[i], ...one(w, rs[i]) }));
    // 여러 낱말로 된 말에서는 약하게 읽는 기능어와 연음이 있어, 사전과 다르거나 없는 것만 봅니다
    const bad = res.filter(r => !r.ok && !(ws.length > 1 && r.why === '발음이 둘 이상'));
    if (!bad.length) return { ok: true };
    return { why: bad[0].why, expect: bad.map(b => (ws.length > 1 ? `${b.w}: ` : '') + (b.expect || b.why)).join('; ') };
  };
}

/* ── 중국어: pinyin-pro (문맥을 보는 병음 변환) ── */
const PY = /[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüńňǹḿ]/g;
const toneless = s => s.normalize('NFD').replace(/[̄́̌̀]/g, '').normalize('NFC');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// 말끝에서 가볍게 읽는 글자. 여기 없는 글자가 성조 없이 적혀 있으면 걸립니다
const NEUTRAL = new Set('生友谢不系字个里少上来过面候西思得子睛边去情诉人事服息道吧萄方阳亮楚白是气虎害扮士神家亲量意话食户拾闹烦难度笆瓜桃屉驼蝇瑰囔尚父匠头下训麻糊心唤璃榴娘材矩发夫芦筝末分吗');
const FULL_TONE = /(?:电|原|分|粒|离|质|王|生|量)子/;
export const pinyinPlain = s => s.toLowerCase().normalize('NFC').replace(PY, '');
export function checkPinyin(text, reading) {
  const chars = [...text].filter(c => /\p{Script=Han}/u.test(c)).join('');
  const syl = pinyin(chars, { type: 'array' });
  // 가볍게 읽는 소리(경성)는 사전마다 달라 봐줍니다. 성조가 다른 것과 소리가 다른 것만 봅니다
  const re = syl.map((p, i) => {
    const alt = new Set([p]);
    const two = (chars[i - 1] || '') + chars[i];
    if (NEUTRAL.has(chars[i]) && !FULL_TONE.test(two) && i) alt.add(toneless(p));
    if (chars[i] === chars[i - 1]) alt.add(toneless(p));  // 겹친 말(看看·星星)의 뒤쪽
    if (chars[i] === '儿' && !/[幼孤婴女胎]儿/.test(two)) alt.add('r');
    if ('得地'.includes(chars[i])) alt.add('de');
    if (chars[i] === '谁') alt.add('shéi');
    if (chars[i] === '得') alt.add('děi');
    if (chars[i] === '了') alt.add('le');
    if (chars[i] === '着') alt.add('zhe');
    return `(?:${[...alt].map(esc).join('|')})`;
  }).join('');
  // 로마자·숫자가 섞인 문장은 한자 부분만 순서대로 나오는지 봅니다
  const mixed = /[A-Za-z0-9]/.test(text);
  const ours = pinyinPlain(reading);
  return (mixed ? new RegExp(syl.map(p => esc(toneless(p))).join('.*')).test(toneless(ours)) : new RegExp(`^${re}$`).test(ours)) ? { ok: true } : { why: '병음이 사전과 다름', expect: syl.join(' ') };
}

/* ── 일본어: kuromoji (형태소 분석 사전) ── */
export const kana = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/[^ぁ-ゖー]/g, '');
// known: 과정에 있는 단어의 읽기. 단어에서 이미 확인한 것은 예문에서도 그대로 씁니다
export async function kanaChecker(known) {
  const dicPath = join(dirname(createRequire(import.meta.url).resolve('kuromoji/package.json')), 'dict');
  const t = await new Promise((ok, no) => kuromoji.builder({ dicPath }).build((e, x) => (e ? no(e) : ok(x))));
  const read = s => t.tokenize(s).map(x => kana(x.reading || x.surface_form)).join('');
  const long = [...known].filter(([w]) => /\p{Script=Han}/u.test(w) && [...w].length > 1).sort((a, b) => b[0].length - a[0].length);
  return (text, reading, isWord) => {
    text = text.replace(/ /g, '');
    const ours = kana(reading);
    if (read(text) === ours) return { ok: true };
    if (!isWord) {
      let parts = [text];
      for (const [w, r] of long) if (text.includes(w)) parts = parts.flatMap(p => (typeof p === 'string' ? p.split(w).flatMap((x, i) => (i ? [{ r }, x] : [x])) : [p]));
      const alt = parts.map(p => (typeof p === 'string' ? read(p) : kana(p.r))).join('');
      if (alt === ours) return { ok: true };
    }
    return { why: '읽기가 사전과 다름', expect: read(text) };
  };
}
