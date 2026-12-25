// Hoạt ảnh, âm thanh, tàu Tí và các dạng bài tập kiểu trò chơi. Nạp trước app.js; h, S, run... của app.js chỉ dùng lúc chạy.
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const mv = (el, kf, ms = 260, o = {}) => calm() || !el?.animate ? Promise.resolve() : (el.animate(kf, { duration: ms, easing: 'cubic-bezier(.3,1.4,.5,1)', ...o }), new Promise(r => setTimeout(r, ms))); // hẹn giờ thay vì .finished: cửa sổ bị ẩn thì hoạt ảnh đứng, bài vẫn phải đi tiếp
const later = (ms, it, f) => setTimeout(() => run?.cur === it && f(), ms); // bỏ qua nếu đã sang câu khác
function fly(el, act) { const a = el.getBoundingClientRect(); act(); const b = el.getBoundingClientRect(); return mv(el, [{ transform: `translate(${a.x - b.x}px,${a.y - b.y}px)` }, { transform: 'none' }]); }
const wrongShake = el => mv(el, [0, -9, 8, -6, 4, 0].map(x => ({ transform: `translateX(${x}px)` })), 340, { easing: 'linear' });

// ===== Âm thanh hiệu ứng =====
let AC = null; const soundOn = () => load('tuyen-am-thanh', true), amLuong = k => load('tuyen-am-luong', {})[k] ?? (k === 'giong' ? 10 : 5);
function snd(kind) {
  const to = amLuong('hieuung'); if (!soundOn() || !to) return;
  try {
    AC ||= new AudioContext(); AC.resume();
    for (const [f, at, len, type = 'triangle'] of { ok: [[660, 0, .12], [990, .09, .2]], no: [[220, 0, .16], [165, .12, .24]], pop: [[520, 0, .07]], combo: [[660, 0, .1], [880, .08, .1], [1320, .16, .24]], end: [[523, 0, .16], [659, .13, .16], [784, .26, .16], [1047, .39, .45]] }[kind]) {
      const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + at; o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.026 * to, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + len + .02);
    }
  } catch {}
}
function confetti(n = 46) {
  if (calm()) return; const box = h('div.confetti', { 'aria-hidden': 'true' }); document.body.append(box);
  const cs = ['--v', '--t', '--g', '--s', '--n', '--sun'];
  Array.from({ length: n }, (_, i) => { const p = h('i', { css: `left:${50 + (Math.random() - .5) * 30}%;background:var(${cs[i % 6]})` }), x = (Math.random() - .5) * innerWidth * .9, y = -innerHeight * (.25 + Math.random() * .35), r = Math.random() * 900; box.append(p);
    p.animate([{ transform: 'none' }, { transform: `translate(${x * .7}px,${y}px) rotate(${r / 2}deg)`, offset: .35, easing: 'ease-in' }, { transform: `translate(${x}px,${innerHeight * .6}px) rotate(${r}deg)` }], { duration: 1500 + Math.random() * 900, easing: 'ease-out', fill: 'both' }); }); setTimeout(() => box.remove(), 2600);
}

// ===== Tàu Tí ===== mood: '' | happy | sad
const tau = (mood = '') => window.SKIN ? SKIN.tau(mood) : svg(`<svg class="tau ${mood}" viewBox="0 0 120 128" aria-hidden="true"><ellipse cx="60" cy="121" rx="38" ry="6" fill="#0002"/><g class="bd">
<path d="M46 14l-8-10M74 14l8-10" stroke="#3a3f63" stroke-width="4" stroke-linecap="round"/>
<path d="M18 46C18 24 34 11 60 11s42 13 42 35v50q0 16-16 16H34q-16 0-16-16z" fill="#ffd329"/><path d="M84 15c12 6 18 16 18 31v50q0 16-16 16H74q14-4 14-18V46c0-14-2-24-4-31z" fill="#f0b400"/>
<path d="M18 82h84v12H18z" fill="#dc241f"/><path d="M27 46c0-14 11-22 33-22s33 8 33 22v14q0 10-10 10H37q-10 0-10-10z" fill="#141a46"/><path d="M35 36q9-8 22-8l-15 34h-5q-5 0-5-5V44q0-5 3-8z" fill="#fff" opacity=".1"/>
<g class="open" fill="#fff"><ellipse cx="46" cy="49" rx="9" ry="11"/><ellipse cx="74" cy="49" rx="9" ry="11"/><g class="pp" fill="#141a46"><circle cx="48" cy="50" r="5"/><circle cx="76" cy="50" r="5"/></g></g>
<path class="smile" d="M37 53q9-13 18 0M65 53q9-13 18 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
<circle cx="33" cy="76" r="5" fill="#ff9a7a"/><circle cx="87" cy="76" r="5" fill="#ff9a7a"/>
<path class="m1" d="M51 76q9 8 18 0" fill="none" stroke="#141a46" stroke-width="4" stroke-linecap="round"/><path class="m2" d="M48 74h24q-1 12-12 12T48 74z" fill="#141a46"/><path class="m3" d="M52 79q8-7 16 0" fill="none" stroke="#141a46" stroke-width="4" stroke-linecap="round"/>
<circle cx="34" cy="102" r="5" fill="#fff"/><circle cx="86" cy="102" r="5" fill="#fff"/></g></svg>`);

// ===== Cảnh thành phố và đoàn tàu ===== p từ 0 đến 1: tàu đã đi bao xa
const CAR = x => `<path d="M${x} 10q0-6 6-6h56q6 0 6 6v32h-68z" fill="#ffd329"/><path d="M${x} 32h68v5h-68z" fill="#dc241f"/>${[6, 26, 46].map(d => `<rect x="${x + d}" y="11" width="16" height="15" rx="3" fill="#141a46"/><path d="M${x + d + 3} 24l7-11h4l-7 11z" fill="#fff" opacity=".22"/>`).join('')}<circle cx="${x + 15}" cy="44" r="5" fill="#2b3056"/><circle cx="${x + 53}" cy="44" r="5" fill="#2b3056"/>`;
const TRAIN = `<svg class="train" viewBox="0 0 222 50" aria-hidden="true">${CAR(0)}${CAR(72)}<path d="M144 10q0-6 6-6h36q28 0 34 30v8h-76z" fill="#ffd329"/><path d="M144 32h75l1 5h-76z" fill="#dc241f"/><rect x="150" y="11" width="16" height="15" rx="3" fill="#141a46"/><rect x="170" y="11" width="12" height="15" rx="3" fill="#141a46"/><path d="M187 10q18 2 25 18h-22q-3 0-3-3z" fill="#141a46"/><circle cx="197" cy="20" r="4" fill="#fff"/><circle cx="198.500" cy="20" r="2" fill="#141a46"/><circle cx="216" cy="35" r="3" fill="#fff"/><circle cx="159" cy="44" r="5" fill="#2b3056"/><circle cx="203" cy="44" r="5" fill="#2b3056"/></svg>`;
const CITY = (() => {
  const far = [[0, 60, 70], [66, 40, 96], [112, 54, 62], [250, 46, 84], [300, 60, 60], [470, 50, 92], [526, 44, 66], [640, 60, 78], [706, 40, 104], [752, 58, 70], [900, 50, 88], [956, 60, 60], [1022, 44, 98], [1072, 70, 72]].map(([x, w, t]) => `<rect x="${x}" y="${200 - t}" width="${w}" height="${t}"/>`).join('');
  const tower = '<path d="M186 200V92h8V66h8V44h6V22h4v22h6v22h8v26h8v108zM826 200V96q2-40 22-60 20 20 22 60v104z"/>';
  const C = ['#ff8f6b', '#ffe0a3', '#7fd1c4', '#f7b6c8', '#9db8ff', '#fff3dc', '#ffc266'];
  const near = [[20, 34, 74], [54, 30, 60], [84, 36, 84], [150, 32, 58], [182, 34, 78], [270, 36, 66], [306, 30, 88], [336, 34, 62], [410, 32, 80], [442, 36, 64], [540, 34, 72], [574, 30, 90], [604, 36, 60], [690, 34, 76], [724, 32, 62], [800, 36, 84], [836, 32, 66], [868, 34, 78], [960, 32, 60], [992, 36, 86], [1060, 34, 68], [1094, 32, 80]]
    .map(([x, w, t], i) => { const y = 200 - t; let o = `<rect x="${x}" y="${y}" width="${w}" height="${t}" fill="${C[i % 7]}"/><rect x="${x + w - 7}" y="${y}" width="7" height="${t}" fill="#12142b" opacity=".12"/><rect x="${x - 2}" y="${y - 4}" width="${w + 4}" height="5" fill="#fff" opacity=".85"/>`; for (let r = y + 9; r < 184; r += 17) o += `<path d="M${x + 6} ${r}h7v9h-7zM${x + 17} ${r}h7v9h-7z" class="win"/>`; return o; }).join('');
  const tree = [136, 236, 392, 498, 664, 782, 926, 1044].map((x, i) => `<path d="M${x - 2} 200v-20h4v20z" fill="#8a5a3c"/><circle cx="${x}" cy="${172 - i % 2 * 4}" r="${13 + i % 3 * 2}" fill="#3da35d"/><circle cx="${x - 4}" cy="${168 - i % 2 * 4}" r="7" fill="#63c37f"/>`).join('');
  const cloud = (x, y) => `<path d="M${x} ${y}q-12 0-12-10t13-10q3-14 18-14 14 0 18 12 14-2 16 11 0 11-12 11z"/>`;
  return `<svg class="city" viewBox="0 0 1140 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle class="sun" cx="930" cy="58" r="28"/><g class="cl">${cloud(130, 50)}${cloud(620, 38)}${cloud(1010, 84)}</g><g class="far">${far}${tower}</g>${tree}${near}</svg>`;
})();
const partOf = () => { const x = new Date().getHours(); return x >= 5 && x < 15 ? 'sang' : x >= 15 && x < 18 ? 'chieu' : 'toi'; };
const scene = (p, sign) => { if (window.SKIN) return SKIN.scene(); const d = h('div.scene', { css: `--p:${Math.min(1, Math.max(0, p))}` }); d.append(svg(CITY), h('div.via'), h('div.stop', 0, sign || ''), svg(TRAIN)); return d; };

// ===== Hình minh họa cho từ =====
const QUIZ = new Set('name;live;job;hobby;language;country;parents;brother;sister;husband;wife;friend;grandmother;early;breakfast;rice;chicken;beef;vegetable;fruit;hungry;thirsty;sweet;spicy;room;kitchen;bathroom;bed;door;window;key;fridge;give;wait;buy;pay;call;sleep;big;small;expensive;tired;hot;cold;rain;sunny;cloudy;wind;umbrella;bus;train;motorbike;drive;walk;ticket;airport;traffic;shirt;shoes;color;price;store;head;hand;eye;sick;doctor;medicine;fever;excited;nervous;bored;angry;surprised;proud;lonely;relaxed;shy;funny;lazy;menu;bill;salty;snack;takeaway;left;right;straight;bridge;quiet;luggage;passport;beach;movie;band;novel;gym;match;win;run;strong;screen;battery;charge;password;download;upload;search;link;comment;boss;meeting;report;deadline;file;print;salary;day off;delivery;cart;package;customer;apologize;damaged;reply;receipt;cash;save;wake up;turn on;learn;forget;interview;promotion;schedule;agree;disagree;warehouse;profit;target;launch;decrease;increase;break up;crush;date;promise;news;government;law;accident;environment;recycle;climate;flood;nature;energy;wildlife;stress;take a break;calm down;balance;grateful;a piece of cake;hit the sack;awesome;do the dishes;take a photo;coffee;water;dog;cat;book;phone;car;egg;milk;tea;bread;fish;school;music;family;baby;child;man;woman;money;night;year;clock;hello;happy;sad;eat;drink;cook;read;listen;play;swim;fly;dance;sing;teacher;student;police;farmer;hospital;bank;hotel;restaurant;park;city;road;river;sea;mountain;tree;flower;sun;moon;star;sky;snow;fire;bird;horse;cow;pig;duck;bear;lion;monkey;elephant;mouse;snake;apple;banana;orange;grape;lemon;strawberry;tomato;potato;carrot;onion;cheese;butter;cake;pizza;sandwich;salad;ice cream;chocolate;cup;bottle;knife;spoon;chair;lamp;mirror;box;bag;hat;dress;coat;glasses;ring;pen;pencil;paper;letter;email;computer;camera;radio;television show;game;basketball;tennis;guitar;piano;gift;party;birthday;king;queen;ship;boat;plane;airplane;bicycle;bike;taxi;truck;world;map;flag;ear;nose;mouth;tooth;leg;foot;arm;heart;brain;hair;idea;answer;number;black;white;red;blue;green;yellow;brown;purple'.split(';')); // từ có hình đủ rõ để đố
const pic = w => { const p = QUIZ.has(w.toLowerCase()) && ART.get(w.toLowerCase())?.pics[0]; return p && !p.startsWith('happy') ? p : ''; };

// Nhân vật nói câu hỏi trong bong bóng; judge() đổi nét mặt theo kết quả
const ask1 = (key, ...kids) => { const n = hash(String(key)), p = window.SKIN ? SKIN.hoi(n >>> 3) : person(['happy.point', 'think.think', 'happy.hold', 'happy.wave'][n % 4], n >>> 3); p.dataset.who = n >>> 3; return h('div.ask', 0, p, h('div.bub', 0, kids)); };
const react = ok => { const p = document.querySelector('.ask>.per'); p?.replaceWith(window.SKIN ? SKIN.hoi(+p.dataset.who, ok) : person(ok ? 'laugh.up' : 'sad.down', +p.dataset.who)); window.SKIN?.react(ok); };

// ===== Dạng bài mới =====
const blankOf = w => { const m = w.ex && new RegExp('(^|[^A-Za-z])(' + w.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![A-Za-z])', 'i').exec(w.ex); if (!m) return null; const at = m.index + m[1].length; return [w.ex.slice(0, at), m[2], w.ex.slice(at + m[2].length)]; };
const PLAYS = {
  pic(it) { // nghe hoặc đọc từ, chọn hình
    const list = shuffle([it.word, ...it.other]).map((w, i) => { const b = h('button.pcard', { type: 'button', 'aria-label': w.m, onclick: () => {
      if (!keys.length) return; const ok = w === it.word; list.forEach((x, j) => { x.disabled = true; if (x.word === it.word) x.classList.add('ok'); x.querySelector('.ten').prepend(h('b', 0, x.word.w)); }); if (!ok) b.classList.add('no'), wrongShake(b); say(it.word.w);
      judge(ok, it, h('p', 0, `${it.word.w}: ${it.word.m}`)); } }, h('kbd', 0, i + 1), pict(w), h('span.ten', 0, h('small', 0, w.m))); b.word = w; return b; });
    stage(h('p.mute', 0, it.blind ? 'Nghe và chọn hình' : 'Hình nào đúng?'), it.blind ? h('div', 0, playBtn(it.word.w, 'từ cần chọn', true)) : h('div.row', 0, h('p.word', 0, it.word.w), playBtn(it.word.w)), h('div.pgrid', 0, list));
    foot('', h('span.mute', 0, 'Phím 1 đến ' + list.length + ' để chọn')); keys = list; say(it.word.w);
  },
  match(it) { // nối hai ga cùng nghĩa bằng một đoạn ray
    let on = null, left = it.pairs.length, miss = 0; const links = [], rail = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), box = h('div.match');
    const col = side => h('div', 0, shuffle(it.pairs).map(p => { const b = h('button', { type: 'button', onclick: () => tap(b) }, p[side]); b.side = side; b.pair = p; return b; }));
    const draw = () => { const o = box.getBoundingClientRect(); rail.replaceChildren(...links.map(([a, b, c]) => { const l = document.createElementNS(rail.namespaceURI, 'path'), p = a.getBoundingClientRect(), q = b.getBoundingClientRect(), x1 = p.right - o.x, y1 = p.y + p.height / 2 - o.y, x2 = q.x - o.x, y2 = q.y + q.height / 2 - o.y, m = (x1 + x2) / 2; l.setAttribute('d', `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`); l.setAttribute('stroke', `var(${c})`); l.setAttribute('pathLength', 1); return l; })); };
    const tap = b => {
      if (b.side === 0) say(b.pair[0]);
      if (!on || on.side === b.side) { on?.classList.remove('on'); on = on === b ? null : b; on?.classList.add('on'); snd('pop'); return; }
      const a = on; on = null; a.classList.remove('on');
      if (a.pair !== b.pair) { miss++; snd('no'); [a, b].forEach(x => { x.classList.add('bad'); wrongShake(x); setTimeout(() => x.classList.remove('bad'), 500); }); return; }
      const c = ['--v', '--t', '--g', '--n', '--r'][links.length % 5]; [a, b].forEach(x => { x.disabled = true; x.style.setProperty('--c', `var(${c})`); x.classList.add('ok'); mv(x, [{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }]); });
      links.push(a.side ? [b, a, c] : [a, b, c]); draw(); rail.lastChild.classList.add('new'); snd('ok');
      if (!--left) later(500, it, () => judge(miss < 2, it, h('p', 0, miss ? `Nối nhầm ${miss} lần.` : 'Không nhầm lần nào.')));
    };
    box.append(rail, col(0), col(1)); stage(h('p.mute', 0, 'Nối ga: chạm một từ rồi chạm nghĩa của nó'), box); foot('', h('span.mute', 0, 'Nối nhầm quá một lần thì cuối bài gặp lại')); new ResizeObserver(draw).observe(box);
  },
  spell(it) { // ghép chữ cái, gõ bàn phím cũng được
    const w = it.right, slots = h('div.slots'), pool = h('div.tiles.abc'); let over = false;
    const extra = shuffle([...'aeiourstln'].filter(c => !w.includes(c))).slice(0, 2);
    pool.append(...shuffle([...w, ...extra]).map(c => { const b = h('button', { type: 'button', onclick: () => put(b) }, c); return b; }));
    const put = b => { if (over) return; snd('pop'); fly(b, () => (b.parentNode === pool ? slots : pool).append(b)); if (slots.children.length === w.length) end(); };
    const end = () => { over = true; const got = [...slots.children].map(b => b.textContent).join(''), ok = got === w; slots.classList.add(ok ? 'ok' : 'no'); [...slots.children].forEach((b, i) => ok && mv(b, [{ transform: 'none' }, { transform: 'translateY(-12px)' }, { transform: 'none' }], 320, { delay: i * 45 })); document.querySelectorAll('.abc button,.slots button').forEach(b => b.disabled = true); say(w); judge(ok, it, [!ok && h('p', 0, 'Đáp án: ' + w), it.vi && h('p.mute', 0, it.vi)]); };
    slots.style.setProperty('--n', w.length);
    stage(h('p.mute', 0, 'Ghép chữ thành từ'), h('div.row', 0, pict({ w }), h('p.q.grow', 0, it.q)), h('div', 0, playBtn(w, 'Nghe gợi ý')), slots, pool);
    foot('', btn('Không biết', () => over || end(), '.sm'), h('span.mute', 0, 'Gõ phím hoặc chạm chữ'));
    run.key = k => { if (k === 'Backspace') slots.lastChild && put(slots.lastChild); else { const b = [...pool.children].find(x => x.textContent === k.toLowerCase()); b && put(b); } };
  },
  gap(it) { // thả từ vào chỗ trống
    const hole = h('span.hole', 0, ' '), list = shuffle([it.right, ...it.wrong]).map(t => { const b = h('button', { type: 'button', onclick: async () => {
      if (!keys.length) return; keys = []; const ok = t === it.right; list.forEach(x => x.disabled = true); await fly(b, () => hole.replaceChildren(b)); if (run?.cur !== it) return;
      hole.classList.add(ok ? 'ok' : 'no'); if (ok) b.textContent = it.form; else wrongShake(hole); say(it.full); judge(ok, it, !ok && h('p', 0, 'Đáp án: ' + it.full)); } }, t); return b; });
    stage(h('p.mute', 0, 'Chọn từ thả vào chỗ trống'), ask1(it.full, h('p.q.gap', 0, it.a, hole, it.b), h('p.mute', 0, it.vi)), h('div.tiles', 0, list)); foot('', h('span.mute', 0, 'Phím 1 đến ' + list.length + ' để chọn')); keys = list;
  },
  chat(it) { // nhắn tin: máy nói vai A, người học chọn câu cho vai B
    const log = h('div.chat', { 'aria-live': 'polite' }), box = h('div.stack'); let i = 0, miss = 0; const all = TALK.flatMap(t => t.lines).map(l => l.en), low = () => $('stage').scrollTo({ top: 1e6, behavior: calm() ? 'auto' : 'smooth' });
    const said = l => h('button.say' + (l.who === 'B' ? '.b' : ''), { type: 'button', onclick: () => say(l.en, { voice: l.who === 'B' ? 'airy' : 'buttery' }) }, h('b', 0, l.en), h('span.mute', 0, l.vi));
    const next = () => {
      const l = it.lines[i++]; box.replaceChildren(); if (!l) { run.asked || (run.asked = 1); return cont('Tiếp tục', miss ? '' : 'ok', h('b', 0, miss ? 'Xong cuộc trò chuyện' : 'Đáp trúng hết, rất tự nhiên!')); }
      if (l.who === 'B') return choose(l);
      const dots = h('div.say.dots', { 'aria-label': 'Đang nhắn' }, h('i'), h('i'), h('i')); log.append(h('div.arow', 0, window.SKIN ? SKIN.hoi(hash(it.title)) : person('happy.down', hash(it.title)), dots)); low();
      later(calm() ? 100 : 750, it, () => { const b = said(l); dots.replaceWith(b); mv(b, [{ transform: 'scale(.7)', opacity: 0 }, { transform: 'none', opacity: 1 }]); say(l.en); low(); later(calm() ? 200 : Math.min(2600, 500 + l.en.length * 45), it, next); });
    };
    const choose = l => {
      let first = true; const list = shuffle([l.en, ...others([...it.lines.map(x => x.en), ...all].filter(x => !it.lines.some((y, k) => y.en === x && Math.abs(k - i) < 3)), l.en, 2)]).map((t, n) => { const b = h('button.opt', { type: 'button', onclick: () => {
        if (b.disabled) return; if (t !== l.en) { b.disabled = true; b.classList.add('no'); snd('no'); wrongShake(b); if (first) { first = false; miss++; run.asked++; run.combo = 0; run.bad.push({ right: l.en }); } return; }
        if (first) { run.asked++; run.right++; } keys = []; snd('ok'); const s = said(l); box.replaceChildren(); log.append(s); mv(s, [{ transform: 'translateY(40px) scale(.9)', opacity: .3 }, { transform: 'none', opacity: 1 }]); say(l.en, { voice: 'airy' }); low(); later(calm() ? 200 : Math.min(2600, 600 + l.en.length * 45), it, next); } }, h('kbd', 0, n + 1), h('span', 0, t)); return b; });
      box.replaceChildren(h('p.mute', 0, 'Bạn muốn nói: ' + l.vi), ...list); keys = list; low();
    };
    stage(h('p.mute', 0, 'Nhắn tin: chọn câu trả lời của bạn'), h('h2', 0, it.title), log, box); foot('', h('span.mute', 0, 'Chạm vào bong bóng để nghe lại'), btn('Bỏ qua', () => { run.done++; step(); }, '.sm')); next();
  },
  dash(it) { // tàu tốc hành: 45 giây chọn nghĩa thật nhanh
    const sc = scene(0, ''), bar = h('i', { css: 'width:100%' }), q = h('p.word', { css: 'text-align:center' }), two = h('div.two'), n = h('b', 0, '0'); let bag = [], end = 0, got = 0, lock = false;
    const ask = () => {
      if (!bag.length) bag = shuffle(it.pool); const w = bag.pop(), ms = shuffle([w.m, others(it.pool.map(x => x.m), w.m, 1)[0]]); lock = false; q.textContent = w.w; mv(q, [{ transform: 'translateX(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 200);
      const list = ms.map(m => { const b = h('button.opt', { type: 'button', onclick: () => { if (lock) return; lock = true; const ok = m === w.m; run.asked++; b.classList.add(ok ? 'ok' : 'no'); snd(ok ? 'ok' : 'no');
        if (ok) { run.right++; got++; n.textContent = got; mv(n, [{ transform: 'scale(1.6)' }, { transform: 'none' }]); sc.style.setProperty('--p', Math.min(1, got / it.goal)); } else { wrongShake(b); two.children[1 - list.indexOf(b)].classList.add('ok'); run.bad.push({ right: `${w.w}: ${w.m}` }); }
        later(ok ? 170 : 900, it, ask); } }, h('span', 0, m)); return b; }); two.replaceChildren(...list); keys = list; };
    const go = () => { enter = null; foot('', h('span.mute', 0, 'Phím 1, 2 hoặc mũi tên trái, phải')); run.key = k => (k === 'ArrowLeft' ? keys[0] : k === 'ArrowRight' ? keys[1] : null)?.click(); end = Date.now() + it.secs * 1000; body.replaceChildren(h('div.row', 0, h('div.track.grow', 0, bar), h('span', 0, n, ' từ')), q, two); ask();
      const tick = setInterval(() => { if (run?.cur !== it) return clearInterval(tick); const l = end - Date.now(); bar.style.width = Math.max(0, l / it.secs / 10) + '%'; if (l <= 0) { clearInterval(tick); keys = []; it.got = got; run.done++; step(); } }, 100); };
    const body = h('div.stack', 0, h('h2', 0, 'Tàu tốc hành'), h('p', 0, `Có ${it.secs} giây. Mỗi từ chọn đúng, tàu chạy thêm một đoạn. Đúng ${it.goal} từ là về tới ga.`), S.done['x:tau'] > 0 && h('p.mute', 0, `Kỷ lục: ${S.done['x:tau']} từ`));
    stage(h('div.scene-box.' + partOf(), 0, sc), body); foot('', '', btn('Xuất phát', go, '.main')); enter = go;
  },
};
const canMatch = ws => ws.filter((w, i) => w.m.length < 34 && ws.findIndex(x => x.m === w.m) === i).slice(0, 5).map(w => [w.w, w.m]);
const gamePool = () => { const own = Object.keys(S.cards).map(look).filter(w => w?.m && w.m.length < 36); return own.length >= 10 ? shuffle(own).slice(0, 60) : [...own, ...VOCAB.filter(t => t.level === lvl()).slice(0, 4).flatMap(t => t.words)]; };
const picItem = (w, pool, blind) => ({ k: 'pic', w: w.w, right: w.w, word: w, blind, other: shuffle(pool.filter(x => pic(x.w) && pic(x.w) !== pic(w.w) && x.m !== w.m)).slice(0, 3) });
const GAMES = [
  ['Tàu tốc hành', '45 giây chọn nghĩa thật nhanh', '--v', () => { const it = { k: 'dash', secs: 45, goal: 20, pool: gamePool() }; play({ line: 'v', title: 'Tàu tốc hành', items: [it], end: () => { const old = S.done['x:tau'] || 0; if (it.got > old) S.done['x:tau'] = it.got; return it.got > old && old ? `Kỷ lục mới: ${it.got} từ, hơn lần trước ${it.got - old}.` : `Đúng ${it.got} từ. Kỷ lục: ${Math.max(old, it.got)} từ.`; } }); }],
  ['Nối ga', 'Ba lượt nối từ với nghĩa', '--t', () => { const p = shuffle(gamePool()), items = [0, 5, 10].map(i => canMatch(p.slice(i, i + 5))).filter(x => x.length > 2).map(pairs => ({ k: 'match', pairs, right: pairs.map(x => x[0]).join(', ') })); play({ line: 't', title: 'Nối ga', items }); }],
  ['Nghe đoán hình', '8 từ, nghe rồi chọn hình', '--g', () => { const all = [...IDX.values()].filter(w => pic(w.w)), own = all.filter(w => S.cards[w.w.toLowerCase()]), a1 = all.filter(w => w.lv === 'A1'), ws = shuffle(own.length >= 8 ? own : [...new Set([...own, ...a1])]).slice(0, 8); play({ line: 'g', title: 'Nghe đoán hình', items: ws.map(w => picItem(w, a1.length > 8 ? a1 : all, true)) }); }],
];
const gameBand = () => h('section.band', 0, h('h2', 0, 'Chơi nhanh'), h('div.games', 0, GAMES.map(([t, s, c, f], i) => h('button', { type: 'button', css: `--c:var(${c})`, onclick: f }, h('span.gart', 0, [() => svg(TRAIN), () => svg('<svg viewBox="0 0 120 60" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M22 14C62 14 58 46 98 46"/><path d="M22 46C62 46 58 14 98 14" stroke="#ffd329"/></g><g fill="#12142b" stroke="#fff" stroke-width="4"><circle cx="20" cy="14" r="8"/><circle cx="20" cy="46" r="8"/><circle cx="100" cy="14" r="8"/><circle cx="100" cy="46" r="8"/></g></svg>'), () => h('span', { 'aria-hidden': 'true' }, '🍎 🚌 ☂️')][i]()), h('b', 0, t), h('span.mute', 0, s)))));
