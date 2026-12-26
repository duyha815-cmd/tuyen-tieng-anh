// CHẾ ĐỘ TẠO ĐỀ: bốc câu từ mọi kho trong app theo cấp độ, kỹ năng, số câu. Nạp sau core.js, trước app.js.
const KY = { n: 'Nghe', v: 'Từ vựng', g: 'Ngữ pháp', r: 'Đọc' }, CAP_DE = ['A1', 'A2', 'B1', 'B2', 'C1', 'TOEIC', 'IELTS'];
const KHO_DE = sections(KHO_DE_TEXT).map(docDe);
const capLop = ma => +ma < 3 ? '' : +ma < 6 ? 'A1' : +ma < 8 ? 'A2' : ma[0] === 'T' ? 'B2' : 'B1';
const nguonDe = o => ({ lines: [], body: '', table: [], ...o });
// Gom các câu chung một đoạn nghe, đọc thành cụm {ky, cau} để không bao giờ tách câu khỏi đoạn của nó.
function gomCum(items, ky) {
  const out = [];
  for (const it of items) if (['mc', 'nghe', 'type'].includes(it.k) && !it.long) {
    const k = it.k === 'nghe' || it.audio || it.ctx?.lines.length ? 'n' : it.ctx ? 'r' : ky;
    if (it.ctx && out.at(-1)?.ctx === it.ctx) out.at(-1).cau.push(it); else out.push({ ky: k, ctx: it.ctx, cau: [it] });
  }
  return out;
}
function cauTu(w, bo) { // mỗi từ ra ba câu: nghĩa, nghĩa của từ gạch chân trong câu mẫu, nghe câu mẫu. Không đục lỗ câu mẫu: kèm bản dịch thì lộ đáp án, bỏ bản dịch thì nhiều từ cùng điền được.
  const khac = bo.filter(x => x.m !== w.m && x.w !== w.w), sai = k => shuffle([...new Set(khac.map(x => x[k]))].filter(x => x && x !== w[k])).slice(0, 3), g = blankOf(w), why = `${w.w}: ${w.m}.`;
  return [{ k: 'mc', q: `“${w.m}” trong tiếng Anh là gì?`, right: w.w, wrong: sai('w'), why: w.ex }, g && w.exv && { k: 'mc', de: true, q: `Từ gạch chân nghĩa là gì?\n${g[0]}[${g[1]}]${g[2]}`, right: w.m, wrong: sai('m'), why: `${why} Cả câu: ${w.exv}`, after: w.ex }, w.ex && w.exv && { k: 'mc', audio: w.ex, q: 'Nghe và chọn nghĩa đúng', right: w.exv, wrong: sai('exv'), why: w.ex }].filter(c => c && c.wrong.length > 1);
}
function khoCum(cap, moi) { // moi: bài mỗi ngày đã tới hạn
  const out = [], tu = { B2: 'TOEIC', C1: 'IELTS' }[cap] || cap; // B2, C1 mượn từ vựng của hai chặng thi
  for (const s of KHO_DE) if (s.level === cap || cap === 'IELTS' && /B2|C1/.test(s.level) && /[nr]/.test(s.part)) out.push(...gomCum(s.items, s.part));
  for (const s of EXAM) if (s.level === cap && !/Writing|Speaking/.test(s.part)) out.push(...gomCum(s.items, 'g'));
  for (const s of GRAMMAR) if (s.level === cap) out.push(...gomCum(s.qs.map(q => ({ k: 'mc', ...q })), 'g'));
  for (const s of VOCAB) if (s.level === tu) for (const w of s.words) { const c = cauTu(w, s.words); out.push(...gomCum([shuffle(c.filter(x => !x.audio))[0], c.find(x => x.audio)].filter(Boolean), 'v')); }
  for (const s of TALK) if (s.level === cap) out.push(...gomCum(s.lines.map(l => ({ k: 'mc', audio: l.en, q: 'Nghe và chọn nghĩa đúng', right: l.vi, wrong: shuffle(s.lines.map(x => x.vi).filter(x => x !== l.vi)).slice(0, 3), why: l.en })), 'n'));
  for (const t of TRUONG) if (capLop(t.ma) === cap) { let ctx = null; out.push(...gomCum(t.cau.map(c => { ctx = !c.doan ? null : ctx?.body === c.doan ? ctx : nguonDe({ body: c.doan }); return { k: 'mc', q: c.q, right: c.right, wrong: c.wrong, why: c.why, de: true, ctx }; }), 'g')); }
  for (const x of moi) {
    const c = x.talk || x.body ? nguonDe({ lines: x.talk || [], body: x.talk ? '' : x.body }) : null, cau = ds => (ds || []).map(q => ({ k: 'mc', q: q.q, right: q.o[0], wrong: q.o.slice(1), why: q.why || 'Đáp án nằm trong bài.' }));
    if (x.lv === cap) out.push(...gomCum(cau(x.q).map(i => ({ ...i, ctx: c })), 'g'), ...gomCum(cau(x.quiz), 'g'));
    if (x.thi?.lv === cap && !/Writing|Speaking/.test(x.thi.part)) out.push(...gomCum(deNgay(x).items, 'g'));
  }
  return out;
}
function bocDe(cum, kys, n, cu = new Set()) { // chia đều kỹ năng, ưu tiên câu chưa gặp; thiếu kỹ năng nào thì bù bằng kỹ năng khác đã chọn
  const con = shuffle(cum.filter(u => kys.includes(u.ky))).sort((a, b) => cu.has(a.cau[0].q + a.cau[0].right) - cu.has(b.cau[0].q + b.cau[0].right)), lay = [];
  const nhat = (ky, can) => { for (let i = 0; i < con.length && can > 0; i++) if (con[i].ky === ky || !ky) { const u = con.splice(i--, 1)[0], cau = u.cau.slice(0, can); can -= cau.length; lay.push({ ...u, cau }); } };
  const co = {}; kys.forEach(k => co[k] = con.filter(u => u.ky === k).reduce((a, u) => a + u.cau.length, 0));
  const chia = {}; let du = n; [...kys].sort((a, b) => co[a] - co[b]).forEach((k, i) => { chia[k] = Math.min(co[k], Math.floor(du / (kys.length - i))); du -= chia[k]; }); // kho ít chia trước, phần dư dồn cho kho nhiều
  kys.forEach(k => nhat(k, chia[k])); if (du > 0) nhat('', du);
  return Object.keys(KY).flatMap(k => lay.filter(u => u.ky === k).flatMap(u => u.cau.map(c => ({ ...c, phan: KY[k], goc: { tag: KY[k], ...c } }))));
}
let khoDem = { khoa: '' };
const demKho = cap => { const khoa = cap + ready().length; if (khoDem.khoa !== khoa) khoDem = { khoa, so: khoCum(cap, ready()).reduce((o, u) => (o[u.ky] = (o[u.ky] || 0) + u.cau.length, o), {}) }; return khoDem.so; };
const kieuDe = () => ({ cap: lvl(), ky: Object.keys(KY), n: 20, gio: true, ...load('tuyen-tao-de', {}) });
function taoDe(chay) {
  const s = kieuDe(), cu = load('tuyen-de-cu', []), cau = bocDe(khoCum(s.cap, ready()), s.ky, s.n, new Set(cu));
  if (!cau.length) return toast('Kho chưa có câu nào cho lựa chọn này. Chọn thêm kỹ năng nhé.');
  keep('tuyen-de-cu', [...new Set([...cau.map(c => c.q + c.right), ...cu])].slice(0, 600)); if (cau.length < s.n) toast(`Kho chỉ có ${cau.length} câu cho lựa chọn này.`);
  chay({ ma: 'tu-tao', ten: 'Đề tự tạo ' + s.cap, phut: s.gio ? cau.length : 0, so: cau.length, cau, tach: true });
}
function khungTaoDe() {
  const s = kieuDe(), so = demKho(s.cap), doi = o => { keep('tuyen-tao-de', { ...s, ...o }); route(); };
  const hang = (ten, ds, bat, f) => h('div', 0, h('p', 0, h('b', 0, ten)), h('div.seg', { role: 'group', 'aria-label': ten }, ds.map(([k, t]) => h('button', { type: 'button', 'aria-pressed': String(bat(k)), onclick: () => f(k) }, t))));
  return h('section.band', { id: 'tao-de' }, h('div.stack', 0, h('div', 0, h('h2', 0, 'Tạo đề thi'), h('p.mute', 0, 'Chọn xong là có đề mới, ưu tiên câu bạn chưa gặp.')), h('div.week.stack', { css: 'margin:0' },
    hang('Cấp độ', CAP_DE.map(c => [c, c]), k => k === s.cap, k => doi({ cap: k })),
    hang('Kỹ năng', Object.entries(KY).map(([k, t]) => [k, `${t} (${so[k] || 0} câu)`]), k => s.ky.includes(k), k => { const ky = Object.keys(KY).filter(x => s.ky.includes(x) !== (x === k)); ky.length ? doi({ ky }) : toast('Cần ít nhất một kỹ năng.'); }),
    hang('Số câu', [10, 20, 40, 60].map(n => [n, n + ' câu']), k => k === s.n, k => doi({ n: k })),
    hang('Đồng hồ', [[true, `Tính giờ, ${s.n} phút`], [false, 'Không tính giờ']], k => k === s.gio, k => doi({ gio: k })),
    h('div.row', 0, btn('Thi thử', () => taoDe(thiThu), '.main'), btn('Luyện tập', () => taoDe(luyenDe))),
    h('p.mute', 0, 'Thi thử: nộp bài mới chấm. Luyện tập: làm từng câu, xem giải thích ngay.'))));
}
{
  const ds = KHO_DE.flatMap(s => s.items), loi = ds.filter(i => !cauDu(i) || (i.k === 'type' && !words(i.ctx.lines.map(l => l.en).join(' ') + ' ' + i.ctx.body).includes(words(i.right)[0])));
  console.assert(!loi.length && KHO_DE.every(s => CAP_DE.includes(s.level) && KY[s.part] && s.items.length > 1 && s.items.every(i => !!i.ctx === /[nr]/.test(s.part))), 'LỖI kho-de: ' + loi.map(i => i.q));
  const lo = c => c.q.includes('___') && /[à-ỹ]/i.test(c.q.replace(/^.*lỗi sai.*$/, '')) && !/^Chỗ trống/.test(c.q); // đề thi không được kèm lời dịch
  console.assert(![...TRUONG.flatMap(t => t.cau), ...ds, ...VOCAB.slice(0, 5).flatMap(s => s.words.flatMap(w => cauTu(w, s.words)))].some(lo), 'LỖI câu thi lộ lời dịch');
  const c = { k: 'mc', right: 'a', wrong: ['b', 'c'], why: 'x' }, x = nguonDe({ body: 'x' }), t = bocDe([...gomCum([{ ...c, q: '1', ctx: x }, { ...c, q: '2', ctx: x }], 'g'), ...gomCum([...'34567'].map(q => ({ ...c, q })), 'g')], ['r', 'g'], 6);
  console.assert(t.length === 6 && t.filter(i => i.phan === 'Đọc').length === 2 && t.at(-1).ctx === x, 'LỖI bốc đề');
}
