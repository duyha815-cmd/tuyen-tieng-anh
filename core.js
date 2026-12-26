// Phần lõi không đụng giao diện: đọc giáo trình, lịch ôn, chấm câu, gộp tiến độ. Có tự kiểm ở cuối.
const DAY = 864e5, STEPS = [0, 1, 3, 7, 14, 30, 60];
const dkey = (d = new Date()) => d.toLocaleDateString('sv');
const shift = (k, n) => { const d = new Date(k + 'T12:00'); d.setDate(d.getDate() + n); return dkey(d); };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---- Giáo trình ----
function sections(text) {
  const out = [];
  for (const l of text.trim().split('\n')) {
    if (l[0] === '#') { const [level, title, part] = l.slice(1).split('|'); out.push({ level, title, part, rows: [] }); }
    else if (l.trim()) out.at(-1).rows.push(l);
  }
  return out;
}
const VOCAB = sections(VOCAB_TEXT).map(s => ({ ...s, id: 'v:' + s.title, words: s.rows.map(r => { const [w, m, ex, exv, art] = r.split('|'); return { w, m, ex, exv, art, lv: s.level }; }) }));
const TALK = sections(TALK_TEXT).map(s => {
  const cut = r => { const [en, vi] = r.split('|'); return { en, vi }; };
  return { ...s, id: 't:' + s.title, lines: s.rows.filter(r => r[1] === ':').map(r => ({ who: r[0], ...cut(r.slice(2)) })), keys: s.rows.filter(r => r[0] === '+').map(r => cut(r.slice(1))) };
});
const GRAMMAR = sections(GRAMMAR_TEXT).map(s => ({ ...s, id: 'g:' + s.title,
  rules: s.rows.filter(r => r[0] === '=').map(r => r.slice(1)),
  egs: s.rows.filter(r => r.startsWith('e:')).map(r => r.slice(2).split('|')),
  qs: s.rows.filter(r => r[0] === '?').map(r => { const p = r.slice(1).split('|'); return { q: p[0], right: p[1], wrong: p.slice(2, -1), why: p.at(-1) }; }) }));
const SOUND = sections(SOUND_TEXT).map(s => ({ ...s, id: 's:' + s.title,
  rules: s.rows.filter(r => r[0] === '=').map(r => r.slice(1)),
  pairs: s.rows.filter(r => r.startsWith('p:')).flatMap(r => r.slice(2).split('|').map(p => p.split('/'))),
  says: s.rows.filter(r => r.startsWith('s:')).map(r => { const [en, vi] = r.slice(2).split('|'); return { en, vi }; }) }));

// Bài luyện đề: mỗi câu hỏi mang theo nguồn (ctx) là đoạn nghe, đoạn đọc hoặc bảng đứng ngay trước nó.
const docDe = s => {
  const items = []; let ctx = null, fresh = false;
  const src = () => { if (!ctx || !fresh) ctx = { lines: [], body: '', table: [] }; fresh = true; return ctx; };
  for (const r of s.rows) {
    const k = r.slice(0, 2), p = r.slice(k[0] === '?' ? 1 : 2).split('|');
    if (r[0] === '=' || k === 'e:') continue;
    if (r === '-') ctx = null;
    else if (/^[ABM]:/.test(k)) src().lines.push({ who: k[0], en: p[0], vi: p[1] });
    else if (k === 'p:') src().body += p.join('|') + '\n';
    else if (k === 'D:') src().table.push(p[0].split(';'));
    else if (k === 'F:') src().flow = p[0].split(';');
    else if (k === 'L:') (ctx || src()).ds = p;
    else {
      if (k === 'I:' || k === 'Q:') ctx = null, items.push({ k: 'nghe', [k === 'I:' ? 'pics' : 'audio']: p[0], q: k === 'I:' ? 'Look at the picture. Listen and choose the best description.' : p[0], right: p[1], wrong: p.slice(2, -1), why: p.at(-1) });
      else if (k[0] === '?') items.push({ k: 'mc', ctx, q: p[0], right: p[1], wrong: p.slice(2, -1), why: p.at(-1), tag: s.part });
      else if (k === 'T:') items.push({ k: 'type', ctx, q: p[0], right: p[1], why: p[2], tag: 'Write ONE WORD OR A NUMBER' });
      else if (k === 'N:') items.push({ k: 'mc', ctx, ds: ctx.ds, q: p[0], right: p[1], wrong: ctx.ds.filter(x => x !== p[1]), why: p[2], tag: 'Choose the correct match' });
      else if (k === '2:') items.push({ k: 'hai', ctx, q: p[0], two: p.slice(1, 3), right: p[1] + ' và ' + p[2], wrong: p.slice(3, -1), why: p.at(-1) });
      else if (k === 'Y:') items.push({ k: 'type', ctx, q: p[0], any: p[1].split('/'), right: p[1].split('/')[0], why: p[2], tag: 'Write NO MORE THAN TWO WORDS OR A NUMBER from the text' });
      else if (k === 'S:') ctx = null, items.push({ k: 'mau', q: p[0], model: p[1], vi: p[2] });
      else if (k === 'K:') ctx = null, items.push({ k: 'viet', cue: true, q: p[0], points: p.slice(1, -1), model: p.at(-1) });
      else if (k === 'W:') items.push({ k: 'viet', ctx, q: p[0], points: p.slice(1, -2), model: p.at(-2), min: +p.at(-1) });
      else throw Error('LỖI core, dòng lạ trong course-thi: ' + r);
      fresh = false;
    }
  }
  return { ...s, id: s.id || 'e:' + s.title, rules: s.rows.filter(r => r[0] === '=').map(r => r.slice(1)), egs: s.rows.filter(r => r.startsWith('e:')).map(r => r.slice(2).split('|')), items };
};
const EXAM = sections(EXAM_TEXT).map(docDe);
// Bài khó mỗi ngày: moi.json giữ nguyên cú pháp của course-thi.js trong thi.text, chỉ đọc khi mở bài.
const deNgay = x => docDe({ id: 'e:d:' + x.d, level: x.thi.lv, title: x.thi.title, part: x.thi.part, rows: x.thi.text.split('\n').filter(l => l.trim()) });
const cauDu = i => i.q && (i.k === 'mau' ? i.model && i.vi : i.k === 'viet' ? i.points.length > 2 && i.model.split(' ').length >= (i.min || 100) : i.right && i.why && (!i.ds || i.ds.includes(i.right)) && (i.k === 'type' ? i.any || i.q.includes('___') : i.wrong.length > 1 && new Set([i.right, ...i.wrong]).size > i.wrong.length));
function loiDe(x, it) { // bai-moi.py gọi hàm này để soát bài khó trước khi nạp; it là số câu tối thiểu
  let e; try { e = deNgay(x); } catch (l) { return [l.message]; }
  const out = e.items.filter(i => !cauDu(i)).map(i => 'câu thiếu cột hoặc trùng đáp án: ' + (i.q || '').slice(0, 60)), nguon = i => ' ' + words([i.ctx?.body || '', ...(i.ctx?.lines || []).map(l => l.en)].join(' ')).join(' ') + ' ';
  if (e.rules.length < 4 || e.egs.length < 2 || e.egs.some(p => p.length !== 2 || !p[1])) out.push('bài giảng cần ít nhất 4 dòng "=" và 2 dòng "e:câu|dịch"');
  if (e.items.length < it) out.push(`có ${e.items.length} câu, cần ít nhất ${it}`);
  for (const i of e.items) if (i.k === 'type' && i.ctx && !(i.any || [i.right]).some(a => nguon(i).includes(' ' + words(a).join(' ') + ' '))) out.push('đáp án không có trong bài: ' + i.right);
  if (e.items.some(i => i.ctx?.lines.some(l => !l.vi))) out.push('lời nghe thiếu bản dịch');
  return out;
}

// ---- Lộ trình 104 tuần ---- week: {n, lv, part, t: chủ đề, goal, ids: bài nền}
// ===== Phiên âm ===== kho ipa-dict chỉ có một cách đọc mỗi từ, hay lấy nhầm nghĩa khác. Bảng này sửa theo đúng nghĩa đang dạy (giọng Mỹ).
const IPA_SUA = Object.fromEntries(`live lɪv|read riːd|reading ˈriːdɪŋ|lead liːd|wind wɪnd|close kloʊz/ (đóng), /kloʊs/ (gần)|use juːz|record rɪˈkɔːrd/ (ghi lại), /ˈrɛkərd/ (kỷ lục)|tear tɪr/ (nước mắt), /tɛr/ (xé)|excuse ɪkˈskjuːs/ (lời bào chữa), /ɪkˈskjuːz/ (thứ lỗi)|permit ˈpɜːrmɪt/ (giấy phép), /pərˈmɪt/ (cho phép)|separate ˈsɛprət|bow boʊ|wound wuːnd|increase ɪnˈkriːs|import ɪmˈpɔːrt|produce prəˈduːs|refuse ˈrɛfjuːs|abuse əˈbjuːs|appropriate əˈproʊpriət|approximate əˈprɑːksəmət|delegate ˈdɛlɪɡət|deliberate dɪˈlɪbərət|duplicate ˈduːplɪkət|moderate ˈmɑːdərət|adequate ˈædɪkwət|inadequate ɪnˈædɪkwət|candidate ˈkændɪdət|innate ɪˈneɪt|the ðə|a ə|was wʌz|vase veɪs|upset ʌpˈsɛt|convert kənˈvɜːrt|exploit ɪkˈsplɔɪt|invite ɪnˈvaɪt|perfume ˈpɜːrfjuːm|recall rɪˈkɔːl|reject rɪˈdʒɛkt|rewrite ˌriːˈraɪt|transfer trænsˈfɜːr|update ʌpˈdeɪt|upgrade ˈʌpɡreɪd|combine kəmˈbaɪn|console kənˈsoʊl|construct kənˈstrʌkt|conduct ˈkɑːndʌkt|resign rɪˈzaɪn|advice ədˈvaɪs|advise ədˈvaɪz|route ruːt|august ˈɔːɡəst|either ˈiːðər|schedule ˈskɛdʒuːl|emergency ɪˈmɜːrdʒənsi|housekeeping ˈhaʊsˌkiːpɪŋ|inventory ˈɪnvənˌtɔːri|advantage ədˈvæntɪdʒ|admission ədˈmɪʃən|admire ədˈmaɪər|review rɪˈvjuː|circulation ˌsɜːrkjəˈleɪʃən|character ˈkærəktər|clarify ˈklærəˌfaɪ|aisle aɪl|immune ɪˈmjuːn|transform trænsˈfɔːrm|inquiry ɪnˈkwaɪri|retire rɪˈtaɪər|relocate riːˈloʊkeɪt|discovery dɪˈskʌvəri|outweigh ˌaʊtˈweɪ|whereas wɛrˈæz|multinational ˌmʌltiˈnæʃənəl|face-to-face ˌfeɪs tə ˈfeɪs|differently ˈdɪfərəntli|genuine ˈdʒɛnjuɪn|genuinely ˈdʒɛnjuɪnli|hiv ˌeɪtʃ aɪ ˈviː|identity aɪˈdɛntəti|effect ɪˈfɛkt|boss bɔːs|cost kɔːst|coffee ˈkɔːfi|hard-working ˌhɑːrd ˈwɜːrkɪŋ|next nɛkst|to tə|for fər|of əv|and ənd|as əz|an ən|january ˈdʒænjuˌɛri|baseball ˈbeɪsbɔːl|lifelong ˈlaɪflɔːŋ|sightseeing ˈsaɪtˌsiːɪŋ|somewhat ˈsʌmwʌt|standby ˈstændbaɪ|everyday ˈɛvrideɪ|playground ˈpleɪɡraʊnd|yourself jərˈsɛlf|however haʊˈɛvər|disagree ˌdɪsəˈɡriː|overcrowded ˌoʊvərˈkraʊdɪd|evaluate ɪˈvæljuˌeɪt|antipollution ˌæntipəˈluːʃən|antistatic ˌæntiˈstætɪk|antonym ˈæntənɪm|armful ˈɑːrmfʊl|bad-tempered ˌbæd ˈtɛmpərd|burgle ˈbɜːrɡəl|cd-rom ˌsiː diː ˈrɑːm|courgette kʊrˈʒɛt|crossly ˈkrɔːsli|determiner dɪˈtɜːrmɪnər|duty-free ˌduːti ˈfriː|duvet duːˈveɪ|earache ˈɪreɪk|exactness ɪɡˈzæktnəs|examinee ɪɡˌzæmɪˈniː|first-floor ˌfɜːrst ˈflɔːr|footballer ˈfʊtbɔːlər|gaiety ˈɡeɪəti|gracefulness ˈɡreɪsfəlnəs|habitant ˈhæbɪtənt|half-price ˌhæf ˈpraɪs|housemaster ˈhaʊsmæstər|impermanent ɪmˈpɜːrmənənt|impolitely ˌɪmpəˈlaɪtli|intransitive ɪnˈtrænsətɪv|invitingly ɪnˈvaɪtɪŋli|italicize ɪˈtælɪsaɪz|layabout ˈleɪəbaʊt|masseur mæˈsɜːr|moonscape ˈmuːnskeɪp|motorway ˈmoʊtərweɪ|mutability ˌmjuːtəˈbɪləti|next-door ˌnɛkst ˈdɔːr|nought nɔːt|out-of-date ˌaʊt əv ˈdeɪt|pawnbroker ˈpɔːnbroʊkər|pillowcase ˈpɪloʊkeɪs|predicative ˈprɛdɪkətɪv|prehuman priːˈhjuːmən|preindustrial ˌpriːɪnˈdʌstriəl|preposition ˌprɛpəˈzɪʃən|pullover ˈpʊloʊvər|recommendable ˌrɛkəˈmɛndəbəl|referent ˈrɛfərənt|reprove rɪˈpruːv|scholasticism skəˈlæstɪsɪzəm|second-hand ˌsɛkənd ˈhænd|self-service ˌsɛlf ˈsɜːrvɪs|semicolon ˈsɛmikoʊlən|skateboarder ˈskeɪtbɔːrdər|sparerib ˈspɛrrɪb|stomachache ˈstʌməkeɪk|stonework ˈstoʊnwɜːrk|subjunctive səbˈdʒʌŋktɪv|toothache ˈtuːθeɪk|transitive ˈtrænsətɪv|unselfish ʌnˈsɛlfɪʃ|untalented ʌnˈtæləntɪd|unthinkably ʌnˈθɪŋkəbli|untrimmed ʌnˈtrɪmd|unusualness ʌnˈjuːʒuəlnəs|unworldly ʌnˈwɜːrldli|up-to-date ˌʌp tə ˈdeɪt|waistcoat ˈweɪskoʊt|walkabout ˈwɔːkəbaʊt|washing-up ˌwɑːʃɪŋ ˈʌp|well-balanced ˌwɛl ˈbælənst|well-built ˌwɛl ˈbɪlt|well-paid ˌwɛl ˈpeɪd|windscreen ˈwɪndskriːn|windsurfing ˈwɪndsɜːrfɪŋ|overthink ˌoʊvərˈθɪŋk|carry-on ˈkæri ɑːn|well-rounded ˌwɛl ˈraʊndɪd|work-life_balance ˌwɜːrk laɪf ˈbæləns|conduct_research kənˈdʌkt ˈriːsɜːrtʃ|employee ɪmˌplɔɪˈiː|committee kəˈmɪti|landscape ˈlændskeɪp|chimpanzee ˌtʃɪmpænˈziː|open-minded ˌoʊpən ˈmaɪndɪd`.split('|').map(x => { const i = x.indexOf(' '); return [x.slice(0, i).replace(/_/g, ' '), '/' + x.slice(i + 1) + (x.endsWith(')') ? '' : '/')]; }));
function ipaSach(w, ipa) { // sửa các lỗi có quy luật của kho nguồn, rồi ghi thống nhất một kiểu
  const k = w.toLowerCase().trim(); if (Object.hasOwn(IPA_SUA, k)) return IPA_SUA[k];
  if (!ipa || /ː/.test(ipa)) return ipa;
  const ws = k.split(' '), ps = ipa.replace(/\//g, '').trim().split(' ');
  if (ws.length > 1) return ws.length === ps.length ? '/' + ws.map((x, i) => ipaSach(x, '/' + ps[i] + '/').split('/')[1]).join(' ') + '/' : ipa;
  let x = ps.join(' ');
  const nguyen = 'iuɪʊɛæɑɔəʌɜaoe', am = (x.match(/aɪ|eɪ|ɔɪ|oʊ|aʊ|[iuɪʊɛæɑɔəʌɜ]/g) || []).length;
  x = x.replace(/hw/g, 'w').replace(/ɑlm/g, 'ɑm').replace(/(^|[ˈˌ])([ndt])ju/g, '$1$2u');
  if (/nt(?!h)/.test(k) && !/n[ˈˌ]?[tʃ]/.test(x)) x = /^(entertain|internation)/.test(k) ? x.replace('n', 'nt') : x.replace(RegExp(`n(?=[${nguyen}])(?!.*n[${nguyen}])`), 'nt'); // twenty, center bị nuốt t
  if (/st$/.test(k) && /s$/.test(x)) x += 't'; if (/nd$/.test(k) && /n$/.test(x)) x += 'd';
  if (/aw|(?<!e)au/.test(k) && k !== 'restaurant') x = x.replace('ɑ', 'ɔ');
  x = x.replace(/ədʒ(d?)$/, 'ɪdʒ$1').replace(/([td])əd$/, '$1ɪd').replace(/s([ˈˌ])(?=[kp]|t(?!ʃ))/g, '$1s');
  if (!/^(inter|under|over|hyper|super)/.test(k)) x = x.replace(RegExp(`ər([ˈˌ])(?=[${nguyen}])`, 'g'), 'ə$1r');
  const n = x.lastIndexOf('ˈ'); x = x.slice(0, Math.max(0, n)).replace(/ˈ/g, 'ˌ') + x.slice(Math.max(0, n)); // mỗi từ một trọng âm chính
  if (am < 2) x = x.replace(/[ˈˌ]/g, ''); if (am === 2 && !/^(\w+teen|over|out|down|un|man)/.test(k)) x = x.replace(/ˌ/g, '');
  const ngan = am > 1 && !RegExp(`ˈ[^${nguyen}]*i[dz]?$`).test(x) && /(y|ie|ies|ied|ey|eys|i)$/.test(k); // happy, worried: âm i cuối không nhấn thì ngắn
  if (ngan) x = x.replace(/i(?=[dz]?$)/, 'I');
  x = x.replace(/^ˌ(ɪ[nm]?)ˈ/, '$1ˈ').replace(/ɔ(?!ɪ)/g, 'ɔː').replace(/ɑ/g, 'ɑː').replace(/ɜ/g, 'ɜː').replace(/u(?![əˌˈɛeɪi])/g, 'uː').replace(/i(?![əeæɑɛoʌˈˌ])/g, 'iː').replace('I', 'i');
  return '/' + x + '/';
}
// ===== Đề thi theo lớp, vào lớp 10, tốt nghiệp THPT (course-truong.js) =====
const TRUONG = TRUONG_TEXT.trim().split(/\n(?=#)/).map(k => {
  const [dau, ...ds] = k.split('\n'), [ma, ten, phut, so] = dau.slice(1).split('|'), cau = []; let phan = '', doan = '';
  for (const d of ds) {
    if (d[0] === '=') { phan = d.slice(1); doan = ''; } else if (d.startsWith('p:')) doan = d.slice(2); else if (d === '-') doan = phan = '';
    else if (!d.includes('|')) doan += '\n\n' + d;
    else { const x = d.split('|'); cau.push({ q: x[0].replace(/  /g, '\n'), right: x[1], wrong: x.slice(2, -1), why: x.at(-1), phan, doan }); }
  }
  return { ma, ten, phut: +phut, so: +so || cau.length, cau };
});
const PARTS = [], WEEKS = [];
for (const l of ROADMAP_TEXT.trim().split('\n')) {
  const p = l.split('|');
  if (l[0] === '#') PARTS.push({ lv: p[0].slice(1), t: p[1], need: +p[2], goal: p[3], weeks: [] });
  else { const w = { n: WEEKS.length + 1, lv: PARTS.at(-1).lv, part: PARTS.at(-1), t: p[0], goal: p[1], ids: p[2] ? p[2].split(';') : [] }; WEEKS.push(w); w.part.weeks.push(w); }
}
const LESSON = new Map([...VOCAB, ...TALK, ...GRAMMAR, ...SOUND, ...EXAM].map(t => [t.id, t]));
// Tuần tính từ thứ Hai; bắt đầu từ thứ Năm trở đi thì tuần 1 kéo sang hết tuần sau (giống week trong bai-moi.py).
const monday = k => shift(k, -((new Date(k + 'T12:00').getDay() + 6) % 7));
const weekOf = (k, begin) => Math.min(WEEKS.length, Math.max(1, Math.round((new Date(monday(k) + 'T12:00') - new Date(monday(shift(begin, 4)) + 'T12:00')) / DAY / 7) + 1));

// ---- Ôn lặp lại ngắt quãng ---- g: 0 quên, 1 khó, 2 nhớ
function nextCard(c, g, now) {
  const b = g === 0 ? 0 : g === 1 ? Math.max(c?.b ?? 0, 1) : Math.min((c?.b ?? 0) + 1, STEPS.length - 1);
  return { b, d: now + STEPS[b] * DAY * (g === 1 ? .5 : 1), t: now };
}
function streak(days, today) {
  let k = days[today] ? today : shift(today, -1), n = 0;
  while (days[k] > 0) { n++; k = shift(k, -1); }
  return n;
}

// ---- So câu ----
const EXPAND = { "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is', "it's": 'it is', "we're": 'we are', "they're": 'they are', "can't": 'can not', cannot: 'can not', "won't": 'will not', "let's": 'let us', gonna: 'going to', wanna: 'want to', ok: 'okay' };
const NUM = 'zero one two three four five six seven eight nine ten eleven twelve'.split(' ');
const words = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').trim().split(/\s+/).filter(Boolean)
  .flatMap(w => (EXPAND[w] || w.replace(/n't$/, ' not').replace(/'ll$/, ' will').replace(/'ve$/, ' have').replace(/'re$/, ' are').replace(/^'|'$/g, '')).split(' ')).map(w => NUM[w] ?? w);
// Trả về từng từ của câu gốc kèm đúng/thiếu, và tỉ lệ khớp (dãy con chung dài nhất).
function compare(target, said) {
  const a = words(target), b = words(said), L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const marks = []; let i = 0, j = 0;
  while (i < a.length) if (j < b.length && a[i] === b[j]) { marks.push([a[i++], true]); j++; } else if (j < b.length && L[i][j + 1] >= L[i + 1][j]) j++; else marks.push([a[i++], false]);
  return { marks, score: L[0][0] / Math.max(a.length, b.length, 1) };
}
function near(a, b) { // sai tối đa 1 ký tự
  if (a === b) return true; if (Math.abs(a.length - b.length) > 1 || Math.max(a.length, b.length) < 5) return false;
  let i = 0; while (a[i] === b[i] && i < a.length) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}
// Dạng gốc có thể có của một từ trong bài đọc.
const stems = w => { w = w.toLowerCase().replace(/[’]/g, "'").replace(/'s$|[^a-z' -]/g, ''); return [w, w.replace(/s$/, ''), w.replace(/es$/, ''), w.replace(/ies$/, 'y'), w.replace(/ed$/, ''), w.replace(/d$/, ''), w.replace(/ied$/, 'y'), w.replace(/(.)\1ed$/, '$1'), w.replace(/ing$/, ''), w.replace(/ing$/, 'e'), w.replace(/(.)\1ing$/, '$1'), w.replace(/ly$/, '')]; };

// ---- Nghe đục lỗ ---- mức 1 giấu một từ, mức 2 giấu cụm 2 đến 4 từ, mức 3 chép cả câu
function ducLo(l, muc) {
  if (muc === 3) return { k: 'type', long: true, tag: 'Mức 3: nghe và chép lại cả câu', audio: l.en, right: l.en, vi: l.vi };
  const t = l.en.split(' '), gon = (i, n) => !t.slice(i, i + n - 1).some(x => /[.!?]$/.test(x)), cho = n => [...Array(t.length - n + 1).keys()].filter(i => gon(i, n)); // cụm giấu nằm gọn trong một câu
  let n = muc === 1 ? 1 : Math.max(1, Math.min(4, t.length - 2)); while (n > 1 && !cho(n).length) n--;
  const at = cho(n), hay = at.filter(i => /^(?!(?:the|you|and|are|for|was|but)\b)[a-z][a-z'’]{2,}[^a-z]*$/.test(t[i])), i = shuffle(muc === 1 && hay.length ? hay : at)[0]; // mức 1 tránh tên riêng và từ quá ngắn
  const [, a, giau, b] = t.slice(i, i + n).join(' ').match(/^([^a-z0-9]*)(.*?)([^a-z0-9]*)$/i);
  return { k: 'type', tag: muc === 1 ? 'Mức 1: nghe và điền một từ' : `Mức 2: nghe và điền ${n} từ còn thiếu`, audio: l.en, q: [...t.slice(0, i), a + '___' + b, ...t.slice(i + n)].join(' '), right: giau, after: l.en, vi: l.vi };
}

// ---- Gộp tiến độ hai máy: thẻ lấy lần ôn mới hơn, điểm ngày và bài xong lấy số lớn hơn, từ tự thêm lấy cả hai trừ từ đã xóa.
const blank = () => ({ v: 1, cards: {}, days: {}, done: {}, mine: [], del: {}, goal: 50, level: '', ten: '', xung: '', begin: '', from: 1, set: 0, daily: { d: '', ok: {} } });
function merge(a, b) {
  const o = { ...blank(), ...a, cards: { ...a.cards }, days: { ...a.days }, done: { ...a.done }, del: { ...b.del, ...a.del }, mine: [...(a.mine || [])] };
  for (const k in b.del) o.del[k] = Math.max(o.del[k] || 0, b.del[k]);
  for (const k in b.cards) if (!o.cards[k] || b.cards[k].t > o.cards[k].t) o.cards[k] = b.cards[k];
  for (const k in b.days) o.days[k] = Math.max(o.days[k] || 0, b.days[k]);
  for (const k in b.done) o.done[k] = Math.max(o.done[k] || 0, b.done[k]);
  for (const w of b.mine || []) if (!o.mine.some(x => x.w === w.w)) o.mine.push(w);
  o.mine = o.mine.filter(w => !(o.del[w.w] >= (w.t || 0)));
  for (const k in o.del) if (o.cards[k] && o.cards[k].t <= o.del[k]) delete o.cards[k];
  if ((b.set || 0) > (a.set || 0)) { o.goal = b.goal; o.level = b.level; o.ten = b.ten || ''; o.xung = b.xung || ''; o.set = b.set; o.begin = b.begin || a.begin || ''; o.from = b.from || 1; }
  else if (b.begin && (!o.begin || (a.set || 0) === (b.set || 0) && b.begin < o.begin)) { o.begin = b.begin; o.from = b.from || 1; }
  const da = a.daily || { d: '' }, db = b.daily || { d: '' };
  o.daily = da.d === db.d ? { ...db, ...da, ok: { ...db.ok, ...da.ok } } : da.d > db.d ? da : db;
  return o;
}

// ---- Đọc câu trả lời của gia sư khi trò chuyện ----
function parseTalk(text) {
  const o = { en: '', vi: '', fix: '', why: '', hints: [] };
  let cur = 'en';
  for (const raw of text.split('\n')) {
    const m = raw.match(/^\s*\**(EN|VI|FIX|WHY|HINT)\**\s*:\s*\**\s*(.*)$/); const l = m ? m[2] : raw.trim();
    if (m) cur = m[1].toLowerCase();
    if (!l) continue;
    if (cur === 'hint') o.hints.push(...l.split('|').map(s => s.trim()).filter(Boolean)); else o[cur] += (o[cur] ? ' ' : '') + l;
  }
  o.hints = o.hints.slice(0, 3); return o;
}

// ---- Tự kiểm ----
{
  const ok = (c, m) => console.assert(c, 'LỖI core: ' + m);
  ok(nextCard(undefined, 2, 0).d === DAY && nextCard({ b: 6 }, 2, 0).b === 6 && nextCard({ b: 4 }, 0, 9).d === 9 && nextCard({ b: 3 }, 1, 0).b === 3, 'nextCard');
  ok(streak({ '2026-12-31': 1, '2027-01-01': 5 }, '2027-01-01') === 2 && streak({ '2026-12-30': 1 }, '2027-01-01') === 0, 'streak');
  ok(compare("I'm going to the store.", 'I am going to store').score === 5 / 6 && compare('Hi there', 'hi there!').score === 1, 'compare');
  ok(compare('It takes 10 minutes', 'it takes ten minutes').score === 1, 'số');
  ok(near('refund', 'refnd') && near('customer', 'custoner') && !near('cat', 'car'), 'near');
  const m = merge({ cards: { a: { b: 1, t: 1 }, z: { b: 2, t: 2 } }, days: { d: 3 }, mine: [{ w: 'x', t: 1 }], set: 1, goal: 30, del: { z: 5 } }, { cards: { a: { b: 2, t: 9 } }, days: { d: 2 }, mine: [{ w: 'x', t: 1 }, { w: 'y', t: 1 }], del: { x: 4 }, set: 2, goal: 80 });
  ok(m.cards.a.b === 2 && !m.cards.z && m.days.d === 3 && m.mine.length === 1 && m.mine[0].w === 'y' && m.goal === 80, 'merge');
  ok(weekOf('2026-12-24', '2026-12-24') === 1 && weekOf('2027-01-03', '2026-12-24') === 1 && weekOf('2027-01-04', '2026-12-24') === 2 && weekOf('2026-12-28', '2026-12-21') === 2, 'weekOf');
  ok(merge({ begin: '2027-01-05' }, { begin: '2026-12-24' }).begin === '2026-12-24' && merge({ begin: '2026-12-01', from: 14, set: 5 }, { begin: '2026-11-01' }).from === 14 && merge({ begin: '2027-01-05' }, { set: 3 }).begin === '2027-01-05', 'merge lộ trình');
  const ids = WEEKS.flatMap(w => w.ids); ok(WEEKS.length === 104 && PARTS.every(p => p.weeks.length === 13) && ids.length === LESSON.size && new Set(ids).size === ids.length && ids.every(i => LESSON.has(i)), 'lộ trình thiếu hoặc trùng bài: ' + [...LESSON.keys()].filter(i => !ids.includes(i)).concat(ids.filter(i => !LESSON.has(i))));
  const t = parseTalk('FIX: I went home.\nWHY: quá khứ\nEN: Nice!\nWhat next?\nVI: Hay!\nHINT: a | b');
  ok(t.fix === 'I went home.' && t.en === 'Nice! What next?' && t.hints.length === 2, 'parseTalk');
  ok(stems('studies').includes('study') && stems('stopped').includes('stop') && stems('making').includes('make'), 'stems');
  ok(VOCAB.every(s => s.words.length === 10 && s.words.every(w => w.exv)) && GRAMMAR.every(s => s.qs.length > 2 && s.qs.every(q => q.wrong.length === 2 && q.why)) && TALK.every(s => s.lines.length === 6 && s.lines.every(l => l.vi)) && SOUND.every(s => s.pairs.every(p => p.length === 2)), 'giáo trình thiếu cột');
  ok(TRUONG.length === 16 && TRUONG.every(t => t.phut && t.cau.length >= t.so && t.cau.every(c => c.wrong.length > 1 && c.why && new Set([c.right, ...c.wrong]).size === c.wrong.length + 1 && (!/___/.test(c.q) || c.q.match(/___/g).length === 1))), 'đề theo lớp');
  ok(TALK.every(t => t.lines.every(l => [1, 2].every(m => { const x = ducLo(l, m); return words(x.right).length && x.q.replace('___', x.right) === l.en; }))), 'đục lỗ');
  const de = { d: 'x', thi: { lv: 'IELTS', title: 'x', part: 'x', text: '=a\n=b\n=c\n=d\ne:a|b\ne:a|b\np:He is seven.\nT:He is ___|seven|x' } }; ok(!loiDe(de, 1).length && loiDe(de, 2).length === 1 && loiDe({ ...de, thi: { ...de.thi, text: de.thi.text.replace('|seven', '|nine') } }, 1).length === 1 && loiDe({ ...de, thi: { ...de.thi, text: 'xx' } }, 1).length, 'loiDe');
  const xs = EXAM.flatMap(e => e.items); ok(EXAM.every(e => e.part && e.rules.length && e.items.length > 1) && xs.every(cauDu), 'luyện đề thiếu cột: ' + xs.filter(i => i.k === 'viet' && i.model.split(' ').length < (i.min || 100)).map(i => i.q.slice(0, 40)));
}
