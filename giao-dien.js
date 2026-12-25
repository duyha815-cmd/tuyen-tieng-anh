// Giao diện hoạt hình 2D phong cách Goose Goose Duck cho Tuyến Tiếng Anh.
// Nạp sau fx.js, trước app.js. app.js, fx.js gọi qua window.SKIN; không có SKIN thì chạy giao diện cũ. Mọi hình tự vẽ bằng SVG có shading gradient.
(() => {
const K = '#161b26', one = a => a[Math.random() * a.length | 0];
let uid = 0;

// ===== Biệt đội Ngỗng & Vịt (nét mảnh sắc, đổ bóng gradient, biểu cảm mặn) =====
const HATS = {
  none: (c, cd) => `<path d="M106 24c-11-12-2-21 8-13-1-13 12-13 14-2 7-6 15 0 7 16z" fill="${c}"/><path d="M116 14c4 2 6 6 4 10" fill="none" stroke="${cd}" stroke-width="2.5"/>`,
  snap: () => `<path d="M74 34q0-34 46-36 44 0 44 34-46-11-90 2z" fill="#3273dc"/><path d="M118-2q28 2 44 32-18-5-34-6-2-18-10-26z" fill="#2052a8" stroke="none"/><path d="M78 35q-36-4-48 12 28 2 64-4z" fill="#e63946"/><path d="M98 16q14-6 28 0" fill="none" stroke="#ff6b6b" stroke-width="4"/>`,
  top: () => `<path d="M84 26l-6-58h74l-4 58z" fill="#23293a"/><path d="M122-32h30l-4 58h-22z" fill="#d93848" stroke="none" opacity=".9"/><path d="M82 6h72l-1 14H83z" fill="#e63946"/><path d="M60 28q58-14 116-2l-2 7q-56-9-112 3z" fill="#23293a"/>`,
  cap: () => `<path d="M70 36q-6-38 50-40 54 0 48 40-48-14-98 0z" fill="#274c77"/><path d="M66 36q50-18 104 0l-2 11q-48-12-100 0z" fill="#18304d"/><circle cx="118" cy="15" r="8" fill="#ffb703"/>`,
  det: () => `<path d="M80 28q2-34 40-34t40 34z" fill="#9c754d"/><path d="M52 36q66-22 132-2-64-1-132 2z" fill="#825f3d"/><path d="M80 24q40-11 80 0" fill="none" stroke="#3d2b1a" stroke-width="7"/>`,
  phones: () => `<path d="M64 70q-6-72 56-72 60 0 54 70" fill="none" stroke="${K}" stroke-width="11"/><path d="M64 70q-6-72 56-72 60 0 54 70" fill="none" stroke="#ff4d6d" stroke-width="5"/><rect x="158" y="60" width="22" height="38" rx="10" fill="#ff4d6d"/><rect x="164" y="66" width="8" height="26" rx="4" fill="#23293a" stroke="none"/>`,
  chef: () => `<path d="M82 32V8q-26-6-15-26 11-15 30-6 12-16 32-9 22-8 30 11 20 6 11 24-6 8-13 8v20q-38-9-75 2z" fill="#fff"/><path d="M98 16v12M120 14v13M142 16v11" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>`,
  beanie: () => `<path d="M76 34q4-38 44-38t44 38q-44-12-88 0z" fill="#f77f00"/><path d="M72 32q48-13 96 0l-2 13q-46-12-92 0z" fill="#d66800"/><circle cx="120" cy="-10" r="10" fill="#fcbf49"/>`,
  halo: (c, cd) => HATS.none(c, cd) + `<ellipse cx="120" cy="-12" rx="34" ry="9" fill="none" stroke="#ffd166" stroke-width="5"/>`
};

const SUIT = (f1, f2) => `<path d="M80 150q42 16 82 0c25 26 35 64 21 96-16 29-104 31-124 2-14-28-4-66 21-98z" fill="${f1}"/><path d="M138 156c18 24 24 58 14 88-8 14-28 21-52 22 32-6 48-24 44-58-4-20-8-38-6-52z" fill="${f2}" stroke="none" opacity=".55"/>`;
const WEARS = {
  tux: SUIT('#23293a', '#111520') + `<path d="M97 157l23 56 24-56z" fill="#f8fafc"/><path d="M120 171l-16-9v20zM120 171l18-9v20z" fill="#e63946"/><circle cx="120" cy="171" r="3.5" fill="#fff"/>`,
  jacket: SUIT('#274c77', '#162d47') + `<path d="M118 159l3 106" fill="none"/><circle cx="106" cy="194" r="3.5" fill="#ffb703"/><circle cx="108" cy="224" r="3.5" fill="#ffb703"/>`,
  hoodie: SUIT('#e63946', '#a4161a') + `<path d="M106 164v28M132 164v28" fill="none" stroke="#fff" stroke-width="3"/><circle cx="106" cy="194" r="3" fill="#fff"/><circle cx="132" cy="194" r="3" fill="#fff"/>`,
  scarf: `<path d="M76 146q44 16 88-2l4 18q-46 18-96 4z" fill="#e63946"/><path d="M92 162l-7 38 22-2 4-34z" fill="#c1121f"/>`,
  coat: SUIT('#b08968', '#7f5539') + `<path d="M82 152l38 38 42-38M120 190l2 74" fill="none"/>`,
  apron: `<path d="M92 168h54l20 38q8 42-8 56-38 14-84 0-15-28 0-58z" fill="#fff"/><path d="M96 216h48v24H96z" fill="#fde68a"/>`,
  stitch: `<path d="M120 156v98" fill="none" stroke-dasharray="10 8" stroke-width="3.5"/><path d="M104 202l16-24 16 24z" fill="#84cc16" stroke-width="3"/>`,
  none: ''
};

const HOLDS = {
  eraser: `<g transform="rotate(-24 44 236)"><rect x="8" y="212" width="70" height="36" rx="7" fill="#ff758f"/><path d="M46 212h32v36H46z" fill="#3a86ff"/></g>`,
  book: `<path d="M8 208q26-12 44 0 18-12 44 0v46q-26-10-44 2-18-12-44-2z" fill="#fff"/><path d="M52 208v48" fill="none"/><path d="M16 218h26M16 228h22M62 218h26M62 228h22" stroke="#94a3b8" stroke-width="2.5"/>`,
  pencil: `<g transform="rotate(-32 34 224)"><rect x="4" y="216" width="66" height="16" rx="3" fill="#ffb703"/><path d="M4 216l-16 8 16 8z" fill="#fef3c7"/><path d="M-12 224l6-3v6z" fill="${K}" stroke="none"/></g>`,
  cup: `<path d="M14 210h34v30q-17 7-34 0z" fill="#fff"/><path d="M48 216q13-2 12 8t-12 7" fill="none"/><path class="puls" d="M24 202q-5-7 0-14M36 202q-5-7 0-14" fill="none" stroke="#94a3b8" stroke-width="2.5"/>`,
  bulb: `<g class="puls"><circle cx="204" cy="64" r="22" fill="#ffe066"/><path d="M195 84h18v12h-18z" fill="#64748b"/><path d="M204 32v-9M234 46l8-5M174 46l-8-5" fill="none" stroke="#ffb703" stroke-width="3.5"/></g>`,
  mic: `<path d="M46 240L26 208" stroke-width="9"/><circle cx="20" cy="196" r="14" fill="#64748b"/><path d="M12 192h16M12 200h16" stroke="#cbd5e1" stroke-width="2"/>`,
  none: ''
};

// Biểu cảm kiểu Goose Goose Duck: mắt to-nhỏ lệch nhau (rL != rR), mí sụp khịa, cực mặn
const MOODS = {
  calm: { pu: [-4, 2, 5.5] },
  bored: { lid: [.08, 0], pu: [-4, 6, 4.8] },
  happy: { low: .12, pu: [-2, -5, 6.2], beak: 'open', x: 'blush' },
  laugh: { eye: 'x', beak: 'open', x: 'tearjoy' },
  shock: { big: 6, pu: [0, 0, 3.2], beak: 'open', x: 'sweat' },
  angry: { lid: [-.05, 24], pu: [0, 5, 4.8], beak: 'frown', x: 'vein' },
  evil: { lid: [.02, 26], pu: [-2, 5, 4.5], beak: 'grin', x: 'fire' },
  sad: { lid: [-.22, -22], pu: [-3, 7, 5.2], beak: 'frown', x: 'tear' },
  cry: { eye: 'arc', beak: 'frown', x: 'cry' },
  dead: { lid: [.44, 0], pu: [-3, 12, 4.5], beak: 'frown', x: 'bags' },
  scared: { big: 5, pu: [4, 0, 2.8], beak: 'wave', x: 'sweat2' },
  sus: { lid: [.12, 6], lid2: [-.55, -8], pu: [11, 3, 4.8] },
  side: { lid: [.2, 0], pu: [-12, 4, 4.8], beak: 'smirk' },
  smug: { lid: [.14, 14], pu: [-7, 5, 4.8], beak: 'smirk' },
  star: { eye: 'star', beak: 'open', x: 'spark' },
  love: { eye: 'heart', beak: 'open', x: 'blush' },
  fire: { eye: 'fire', beak: 'grin', x: 'fire' },
  dizzy: { eye: 'spin', beak: 'wave' },
  faint: { eye: 'xx', beak: 'wave', x: 'ghost' },
  sleep: { eye: 'sleep', x: 'zzz' },
  cool: { over: 'shades', beak: 'smirk' },
  think: { lid: [.05, -8], lid2: [-.35, 12], pu: [6, -7, 4.8] },
  wink: { eye1: 'arc', pu: [-2, -3, 5.5], beak: 'open', x: 'spark' },
  derp: { pu: [-9, 8, 5.2], pu2: [9, -7, 4.2], beak: 'wave' },
  blown: { big: 7, pu: [0, 0, 2.8], beak: 'open', x: 'boom' },
  zen: { eye: 'sleep', beak: 'closed', x: 'blush' }
};

const BEAKS = {
  closed: id => `<path class="jaw" d="M62 128q32 15 64 0-4 22-30 22-25 0-34-22z" fill="url(#bd${id})"/><path d="M99 77c-8 15-38 38-44 51 10 14 58 16 72 0 2-19-14-40-28-51z" fill="url(#bk${id})"/><path d="M84 96q10-8 22 0" fill="none" stroke="#fff" opacity=".45" stroke-width="3"/>`,
  open: id => `<path class="jaw" d="M58 118q6 48 40 50 36-2 32-50z" fill="url(#bd${id})"/><path class="jaw" d="M68 120q6 35 30 37 24-2 24-37z" fill="#6b1824" stroke="none"/><path class="jaw" d="M78 145q18-14 36-2-6 12-18 13-13-1-18-11z" fill="#ff758f" stroke-width="2"/><path d="M99 75c-8 14-40 27-46 40 10 12 64 14 78 0 2-16-18-32-32-40z" fill="url(#bk${id})"/><path d="M84 92q10-7 22 0" fill="none" stroke="#fff" opacity=".45" stroke-width="3"/>`,
  frown: id => `<path d="M99 77c-8 15-40 40-44 64 19-16 56-16 74 0 4-26-16-51-30-64z" fill="url(#bk${id})"/><path d="M64 143q28-14 56 0-10 11-28 11-18 0-28-11z" fill="url(#bd${id})"/>`,
  smirk: id => `<path d="M64 130q30 18 70-6-6 26-36 26-26 0-34-20z" fill="url(#bd${id})"/><path d="M99 77c-8 15-38 38-44 51 12 14 68 13 82-9-4-15-20-32-38-42z" fill="url(#bk${id})"/>`,
  grin: id => `<path d="M58 122q36 13 78-6-4 37-38 39-34 0-40-33z" fill="#fff"/><path d="M74 127v20M90 130v24M106 129v24M120 124v20" stroke-width="2.5"/><path d="M99 75c-8 14-40 32-46 44 12 13 70 11 84-6-4-16-22-30-38-38z" fill="url(#bk${id})"/>`,
  wave: id => `<path d="M99 77c-8 15-38 38-44 55l11 5 12-6 12 7 12-7 12 6 12-9c2-19-14-40-27-51z" fill="url(#bk${id})"/>`
};

const POSES = {
  down: ['M78 174c-26 20-38 48-26 68 15 4 30-12 34-36z', 'M164 172c28 16 42 48 30 70-17 6-32-12-36-38z'],
  up: ['M72 180C40 160 20 120 26 90c18 0 46 36 60 70z', 'M170 178c30-14 54-52 50-82-18 0-44 34-58 66z'],
  wave: ['M78 174c-26 20-38 48-26 68 15 4 30-12 34-36z', 'M170 178c30-14 54-52 50-82-18 0-44 34-58 66z'],
  point: ['M84 176C52 166 14 176 0 192c15 16 58 20 84 12z', 'M164 172c28 16 42 48 30 70-17 6-32-12-36-38z'],
  hip: ['M80 174c-38 4-54 28-42 42l32 9 2-16-13-5 24-10z', 'M162 172c38 4 56 30 42 44l-32 9-2-16 13-5-22-10z'],
  cross: ['M168 186c-38-13-78 4-82 22 22 18 74 10 86-8z', 'M74 188c34-13 78 0 86 18-20 20-74 14-88-2z'],
  dance: ['M72 180C40 160 20 120 26 90c18 0 46 36 60 70z', 'M162 172c38 4 56 30 42 44l-32 9-2-16 13-5-22-10z'],
  flex: ['M76 178c-36 6-46-24-30-42 12 6 16 20 34 26z', 'M166 178c36 6 46-24 30-42-12 6-16 20-34 26z']
};

const EXTRA = {
  blush: `<g stroke="none" fill="#ff758f" opacity=".55"><ellipse cx="52" cy="104" rx="11" ry="6"/><ellipse cx="158" cy="104" rx="11" ry="6"/></g>`,
  tearjoy: `<path d="M44 70q-16 2-18 14 12 7 20-5zM170 66q16 2 18 14-12 7-20-5z" fill="#38bdf8" stroke-width="2.5"/>`,
  sweat: `<path class="drop" d="M184 22q-14 20-3 28 12 2 12-10 0-7-9-18z" fill="#38bdf8" stroke-width="2.5"/>`,
  sweat2: `<path class="drop" d="M184 22q-14 20-3 28 12 2 12-10 0-7-9-18zM42 16q12 16 5 25-10 3-12-7 0-7 7-18z" fill="#38bdf8" stroke-width="2.5"/>`,
  vein: `<path class="puls" d="M170 8q2 12-10 12M180 8q0 12 12 12M170 42q0-12-10-12M180 42q0-12 12-12" fill="none" stroke="#ef4444" stroke-width="4.5"/>`,
  tear: `<path class="drop" d="M60 98q-12 18-3 27 12 2 12-10 0-7-9-17z" fill="#38bdf8" stroke-width="2.5"/>`,
  cry: `<path class="puls" d="M60 82q-14 48-8 96h18q-4-50 4-96zM130 82q4 50-2 96h20q4-50 0-96z" fill="#7dd3fc" opacity=".88" stroke-width="2.5"/>`,
  bags: `<path d="M60 100q15 7 28-2M122 102q16 5 32-4" fill="none" stroke="#475569" stroke-width="2.8"/>`,
  zzz: `<g class="bay" stroke="none" fill="#334155" font-family="Nunito,sans-serif" font-weight="900"><text x="176" y="24" font-size="34">Z</text><text x="200" y="-2" font-size="24">z</text></g>`,
  spark: `<g class="puls" fill="#fbbf24" stroke="${K}" stroke-width="2"><path d="M186 24l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="M40 34l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>`,
  fire: `<path class="puls" d="M44 46q-20-12-12-34 8 8 10 14 0-18 12-28 2 24 0 42zM194 46q20-12 12-34-8 8-10 14 0-18-12-28-2 24 0 42z" fill="#fb923c" stroke="#ea580c" stroke-width="2.5"/>`,
  boom: `<g class="puls"><path d="M120 26L98 2l5-2-16-24 24 5 4-20 13 16 18-12-2 20 22-2-18 16 7 6z" fill="#fb923c" stroke-width="2.5"/><path d="M120 18l-10-12 7-2-3-12 10 7 9-5-2 10 7 2z" fill="#fde047" stroke="none"/></g>`,
  ghost: `<g class="bay cham"><path d="M186 42q0-28 20-28t20 28v22l-7-6-6 6-7-6-6 6-7-6-7 6z" fill="#fff" opacity=".92" stroke-width="2.5"/><circle cx="199" cy="36" r="3" fill="${K}" stroke="none"/><circle cx="213" cy="36" r="3" fill="${K}" stroke="none"/></g>`
};

function eyeOne(m, x, y, r0, c, L) {
  const r = r0 + (m.big || 0), g = s => `<g transform="translate(${x} ${y})">${s}</g>`, circ = f => `<circle r="${r}" fill="${f}"/>`;
  const kind = (!L && m.eye1) || m.eye;
  if (kind === 'x') return g(circ(c) + `<path d="${L ? 'M-10-10L8 0-10 10' : 'M10-10L-8 0 10 10'}" fill="none" stroke-width="3.5"/>`);
  if (kind === 'xx') return g(circ('#fff') + `<path d="M-9-9L9 9M9-9L-9 9" fill="none" stroke-width="3.5"/>`);
  if (kind === 'arc') return g(circ(c) + `<path d="M-12 4q12-16 24 0" fill="none" stroke-width="3.5"/>`);
  if (kind === 'sleep') return g(circ(c) + `<path d="M-12 2q12 11 24 0" fill="none" stroke-width="3.2"/>`);
  if (kind === 'star') return g(circ('#fff') + `<path class="puls" d="M0-14l4 8.5 9.5 1-7 6.5 2 9.5L0 7l-8.5 4.5 2-9.5-7-6.5 9.5-1z" fill="#fbbf24" stroke-width="2.2"/>`);
  if (kind === 'heart') return g(circ('#fff') + `<path class="puls" d="M0 11C-20-5-10-16 0-5 10-16 20-5 0 11z" fill="#f43f5e" stroke-width="2.2"/>`);
  if (kind === 'fire') return g(circ('#fff') + `<path class="puls" d="M0 12C-16 9-12-6-4-16-2-7 6-9 4-18 17-7 14 10 0 12z" fill="#f97316" stroke-width="2"/>`);
  if (kind === 'spin') return g(circ('#fff') + `<path class="spin" d="M0 0a3.5 3.5 0 0 1 6 0a7 7 0 0 1-13 0a11 11 0 0 1 20 0" fill="none" stroke-width="3"/>`);
  const half = (k, rot) => { const yy = k * r, w = Math.sqrt(Math.max(0, r * r - yy * yy)); return `<path d="M${-w} ${yy}A${r} ${r} 0 ${k > 0 ? 1 : 0} 1 ${w} ${yy}z" fill="${c}" transform="rotate(${rot})"/>`; };
  const l = !L && m.lid2 ? m.lid2 : m.lid, [px, py, ps] = (!L && m.pu2) || m.pu || [-4, 2, 5];
  return g(
    `<circle r="${r}" fill="#fff"/>` +
    `<circle r="${r}" fill="none" stroke="#94a3b8" stroke-width="4" opacity=".2" clip-path="inset(0 0 55% 0)"/>` +
    `<g class="tr"><circle cx="${px}" cy="${py}" r="${ps}" fill="${K}" stroke="none"/><circle cx="${px - ps * .35}" cy="${py - ps * .35}" r="${Math.max(1.5, ps * .34)}" fill="#fff" stroke="none"/></g>` +
    (l ? half(l[0], L ? l[1] : -l[1]) : '') +
    (m.low != null ? half(-m.low, 180) : '') +
    `<circle class="blink" r="${r}" fill="${c}"/>`
  );
}

// 8 nhân vật Biệt đội Ngỗng & Vịt phong cách Goose Goose Duck
const SQUAD = {
  goose:   { name: 'Ngỗng Trắng', c: '#ffffff', cd: '#cbd5e1', hat: 'snap',   wear: 'none' },
  dapper:  { name: 'Ngỗng Quý Tộc', c: '#5b6c94', cd: '#334155', hat: 'top',    wear: 'tux', mono: 1 },
  red:     { name: 'Vịt Đỏ',       c: '#ef4444', cd: '#b91c1c', hat: 'snap',   wear: 'hoodie' },
  suspect: { name: 'Ngỗng Bẫy',    c: '#fef08a', cd: '#64748b', hat: 'none',   wear: 'stitch', topGrad: '#64748b' },
  det:     { name: 'Thám Tử',      c: '#f1f5f9', cd: '#94a3b8', hat: 'det',    wear: 'coat' },
  gamer:   { name: 'Ngỗng Gamer',  c: '#38bdf8', cd: '#0284c7', hat: 'phones', wear: 'scarf' },
  chef:    { name: 'Đầu Bếp',      c: '#fde68a', cd: '#d97706', hat: 'chef',   wear: 'apron' },
  duck:    { name: 'Vịt Tẩy Chữ',  c: '#64748b', cd: '#334155', hat: 'beanie', wear: 'jacket', defHold: 'eraser' }
};
const CAST = [...Object.entries(SQUAD).map(([id, v]) => [id, v.name]), ['auto', 'Ngẫu nhiên']];
const HERD = Object.keys(SQUAD);

function goose({ kind = 'goose', mood = 'calm', pose = 'down', hold = 'none', box = '-30 -52 284 374', cls = '', label = '' } = {}) {
  const s = SQUAD[kind] || SQUAD.goose, m = MOODS[mood] || MOODS.calm, [wl, wr] = POSES[pose] || POSES.down;
  const id = ++uid, hld = hold !== 'none' ? hold : (s.defHold || 'none');
  const mono = s.mono ? `<g transform="translate(76 74)"><circle r="23" fill="#bae6fd" fill-opacity=".28" stroke="#fbbf24" stroke-width="3.5"/><path d="M-21 8q-14 20-8 42" fill="none" stroke="#fbbf24" stroke-width="2.2"/></g>` : '';
  const shades = m.over === 'shades' ? `<g transform="translate(0 72)"><path d="M48-14h120l-4 20q-4 17-22 17t-24-20H98q-5 20-23 20T52 6z" fill="#111827" stroke="${K}" stroke-width="3"/><path d="M62-6h12l-12 16zM130-6h12l-12 16z" fill="#fff" opacity=".4" stroke="none"/></g>` : '';
  return `<svg class="g m-${mood} p-${pose} ${cls}" viewBox="${box}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>
  <defs>
    <linearGradient id="bd${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ea580c"/><stop offset="100%" stop-color="#9a3412"/></linearGradient>
    <linearGradient id="bk${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fbbf24"/><stop offset="55%" stop-color="#f97316"/><stop offset="100%" stop-color="#c2410c"/></linearGradient>
    <linearGradient id="body${id}" x1="0.15" y1="0" x2="0.9" y2="1">
      <stop offset="0%" stop-color="${s.topGrad || s.c}"/>
      <stop offset="${s.topGrad ? '36%' : '62%'}" stop-color="${s.c}"/>
      <stop offset="100%" stop-color="${s.cd}"/>
    </linearGradient>
  </defs>
  <g stroke="${K}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">
    <g class="than">
      ${[[100, 'l1'], [142, 'l2']].map(([x, k]) => `<g class="${k}"><path d="M${x} 260v44" stroke="${K}" stroke-width="14"/><path d="M${x + 2} 301l-32 13h38z" fill="#f97316"/><path d="M${x} 259v44" stroke="#f97316" stroke-width="7"/></g>`).join('')}
      <path class="tail" d="M170 206q34 4 46-16 5 34-36 54z" fill="${s.cd}"/>
      <path d="M76 74C76 36 96 20 122 20c30 0 44 22 42 56l-2 72c28 26 38 66 22 98-16 30-106 32-126 2-16-28-6-68 22-98z" fill="url(#body${id})"/>
      <path d="M84 44c-6 18-6 44-4 70-12 24-22 54-14 84" fill="none" stroke="#fff" opacity=".5" stroke-width="5"/>
      <path d="M148 30c14 10 17 28 16 46l-2 72c28 26 38 66 22 98-10 18-46 26-78 24 50-10 66-40 54-74-10-28-22-50-20-90z" fill="#0f172a" opacity=".13" stroke="none"/>
      ${WEARS[s.wear]}${s.wear === 'none' ? `<path d="M98 186q4 10 10 1M126 202q4 10 10 1M100 226q4 10 10 1" stroke="${s.cd}" stroke-width="3" fill="none"/>` : ''}
      <path class="wl" d="${wl}" fill="url(#body${id})"/><path class="wr" d="${wr}" fill="url(#body${id})"/>
      ${HOLDS[hld] || ''}
      <g class="hd">
        ${HATS[s.hat](s.c, s.cd)}
        ${eyeOne(m, 76, 74, 20, s.c, 1)}${eyeOne(m, 140, 72, 24, s.c, 0)}
        ${mono}${shades}
        ${BEAKS[m.beak || 'closed'](id)}
        <path d="M89 103l-4 5M101 101l2 6" stroke-width="2.6"/>
        ${EXTRA[m.x] || ''}
      </g>
    </g>
  </g></svg>`;
}

const beast = (kind, mood = 'calm', pose = 'down', thing = 'none', cls = '') =>
  svg(goose({ kind: SQUAD[kind] ? kind : 'goose', mood, pose, hold: thing, cls }));
const fig = (cls, ...a) => { const d = h('div.fig' + cls); d.append(beast(...a)); return d; };

// ===== Chọn bạn đồng hành =====
let fav = 'goose';
try { const v = localStorage.getItem('tta_buddy'); if (v && CAST.some(x => x[0] === v)) fav = v; } catch {}
const setFav = k => { fav = k; try { localStorage.setItem('tta_buddy', k); } catch {} syncNavBrand(); };
const mainPal = () => fav === 'auto' ? one(HERD) : fav;

// ===== Lời nói & Meme kiểu Goose Goose Duck ===== [ai, nét mặt, dáng, câu, phông, đồ cầm, nhãn]
const YES = [
  ['goose', 'laugh', 'up', 'Chuẩn đét, không cần chỉnh!', 'tia', 'none', 'CHUẨN ĐÉT'],
  ['dapper', 'smug', 'cross', 'Quá thanh lịch, đúng chuẩn quý tộc.', 'den', 'none', 'ĐẲNG CẤP'],
  ['red', 'fire', 'flex', 'Bén quá anh ơi, càn quét luôn!', 'lua', 'none', 'QUÁ BÉN'],
  ['gamer', 'cool', 'dance', 'Out trình hoàn toàn!', 'set', 'none', 'OUT TRÌNH'],
  ['det', 'wink', 'point', 'Suy luận sắc như dao cạo.', 'den', 'none', 'CHÍNH XÁC'],
  ['chef', 'star', 'up', 'Nấu bài này chín tới luôn!', 'san', 'none', '10 ĐIỂM'],
  ['suspect', 'evil', 'hip', 'Giỏi vầy thì ai bẫy nổi anh?', 'lua', 'none', 'KHÔNG THỂ BẪY'],
  ['goose', 'star', 'dance', 'Mượt như bơ, câu tiếp luôn!', 'cau', 'none', 'QUÁ MƯỢT'],
  ['dapper', 'cool', 'cross', 'Một pha xử lý quá gọn.', 'sao', 'none', 'GỌN GÀNG'],
  ['red', 'laugh', 'up', 'Ăn điểm ngọt lịm!', 'tia', 'none', 'NGỌT LỊM'],
  ['gamer', 'star', 'up', 'GG EZ, thêm câu nữa nào!', 'set', 'none', 'GG EZ'],
  ['chef', 'love', 'wave', 'Hết nước chấm luôn anh ơi!', 'san', 'none', 'HẾT NƯỚC CHẤM']
];
const NO = [
  ['duck', 'evil', 'point', 'Quạc! Tui mới tẩy đáp án đúng đó.', 'xoay', 'eraser', 'BỊ BẪY RỒI'],
  ['suspect', 'sus', 'hip', 'Nghi lắm nha… câu này hơi lạ.', 'den', 'none', 'SUS QUÁ'],
  ['goose', 'shock', 'up', 'Ủa khoan, nhầm nhẹ rồi kìa!', 'mua', 'none', 'Ủa ALO?!'],
  ['dapper', 'side', 'cross', 'Hơi trượt nhẹ, xem kỹ đáp án nhé.', 'den', 'none', 'TRƯỢT NHẸ'],
  ['red', 'angry', 'hip', 'Câu này gài bẫy, lát phục thù!', 'lua', 'none', 'PHỤC THÙ'],
  ['gamer', 'faint', 'down', 'Lag nhẹ một nhịp… hồi sinh ngay!', 'xoay', 'none', 'LAG NHẸ'],
  ['det', 'think', 'hip', 'Manh mối nằm ở đáp án đúng kìa.', 'den', 'none', 'XEM MANH MỐI'],
  ['chef', 'dead', 'down', 'Cháy nhẹ một góc, đọc lại cho nhớ.', 'mua', 'none', 'NHỚ LÂU'],
  ['goose', 'cry', 'down', 'Đau nhẹ nhưng đảm bảo nhớ dai.', 'mua', 'none', 'GHI NHỚ'],
  ['suspect', 'derp', 'wave', 'Không sao, cuối bài gặp lại nó!', 'sao', 'none', 'GẶP LẠI SAU']
];
const HOT = {
  3: [['red', 'fire', 'flex', '3 câu liên tiếp! Nóng máy rồi!', 'lua', 'none', 'COMBO x3'], ['gamer', 'cool', 'dance', 'Chuỗi 3 quá mượt luôn!', 'set', 'none', 'STREAK x3']],
  5: [['suspect', 'evil', 'up', '5 câu liền! Không ai cản nổi!', 'lua', 'none', 'CHÁY MÁY x5'], ['dapper', 'star', 'up', '5 câu chuẩn xác. Quá đẳng cấp!', 'sao', 'none', 'COMBO x5']],
  10: [['goose', 'blown', 'up', '10 câu liền! Đỉnh cao trí tuệ!', 'sao', 'none', 'HUYỀN THOẠI x10']],
  15: [['dapper', 'cool', 'cross', '15 câu thông. Trùm cuối là đây.', 'san', 'none', 'TRÙM CUỐI x15']]
};
const DOWN = [
  ['det', 'calm', 'hold', 'Bình tĩnh, đọc chậm lại một nhịp nhé.', 'bien', 'cup', 'BÌNH TĨNH'],
  ['goose', 'wink', 'point', 'Bí quá thì bấm Gợi ý bên trên nha.', 'den', 'bulb', 'DÙNG GỢI Ý'],
  ['chef', 'happy', 'wave', 'Sai để nhớ chỗ hay nhầm, câu sau gỡ!', 'san', 'none', 'CỐ LÊN']
];
const WAIT = [
  ['suspect', 'side', 'hip', 'Đang suy nghĩ hay AFK rồi anh?'],
  ['det', 'think', 'hip', 'Cần manh mối thì bấm Gợi ý nhé.'],
  ['dapper', 'bored', 'cross', 'Cứ từ từ, tui đợi được mà.'],
  ['gamer', 'derp', 'wave', 'Alo alo, mạng ổn chứ anh?']
];
const TIP = {
  intro: ['goose', 'happy', 'hold', 'book', ['Đọc to từ này 2 lần cho quen miệng.', 'Gắn từ này với một tình huống thực tế.']],
  info: ['det', 'think', 'hold', 'book', ['Đọc kỹ quy tắc, lát gặp bẫy là né được ngay.', 'Chú ý điểm khác biệt nhỏ ở đây.']],
  mc: ['goose', 'think', 'hip', 'none', ['Loại trừ câu sai trước cho nhanh.', 'Bí thì bấm Gợi ý để loại 1 đáp án.']],
  pic: ['gamer', 'smug', 'hip', 'none', ['Nhìn kỹ chi tiết hoặc nghe lại phát âm.']],
  nghe: ['gamer', 'sus', 'hip', 'none', ['Bắt từ khóa chính trước, nghe lại thoải mái.']],
  type: ['det', 'happy', 'hold', 'pencil', ['Gõ bình tĩnh từng chữ, chú ý chính tả.']],
  spell: ['goose', 'think', 'hold', 'pencil', ['Ghép theo âm tiết đầu trước nhé.']],
  gap: ['dapper', 'think', 'cross', 'none', ['Đọc cả câu để xem ngữ cảnh trước khi chọn.']],
  order: ['det', 'smug', 'cross', 'none', ['Xác định Chủ ngữ + Động từ trước tiên.']],
  speak: ['red', 'happy', 'up', 'mic', ['Nói to rõ ràng lên, đừng ngại sai giọng!']],
  match: ['chef', 'happy', 'point', 'none', ['Nối những cặp chắc chắn nhất trước.']],
  chat: ['goose', 'happy', 'hip', 'none', ['Cứ trả lời tự nhiên như đang nhắn tin thật.']],
  dialog: ['dapper', 'calm', 'down', 'none', ['Nghe trọn hội thoại để nắm mạch câu chuyện.']],
  read: ['det', 'calm', 'hold', 'book', ['Chạm vào từ lạ bất kỳ để tra nghĩa ngay.']],
  viet: ['dapper', 'sus', 'hold', 'pencil', ['Viết rõ ý trước, chỉnh câu từ sau.']],
  mau: ['red', 'happy', 'up', 'mic', ['Đọc thành tiếng luôn cho nhớ phản xạ.']],
  nguon: ['det', 'sus', 'hip', 'none', ['Đọc lướt câu hỏi trước khi nghe nhé.']],
  dash: ['red', 'fire', 'up', 'none', ['Tốc độ lên anh ơi!']]
};
const POKE_IN = [
  ['sus', 'hip', 'Chọc tui là mất tập trung đó nha.'],
  ['wink', 'point', 'Đáp án ngay trước mắt kìa!'],
  ['fire', 'flex', 'Khí thế lên, xử gọn bài này nào!'],
  ['cool', 'cross', 'Bình tĩnh, tự tin, làm tới luôn!'],
  ['laugh', 'up', 'Haha nhột, làm tiếp đi anh!']
];

function hint(it) {
  const no = (list, right) => { const w = shuffle(list.filter(b => !b.disabled && !right(b)))[0]; if (!w || list.filter(b => !b.disabled).length < 3) return ''; w.disabled = true; w.classList.add('bo'); return 'Đã loại bớt 1 đáp án sai, chọn tiếp đi anh.'; }, txt = b => b.lastChild.textContent;
  const s = it.right || '';
  if (it.k === 'mc') return it.wrong.length > 1 ? no(keys, b => txt(b) === s) : 'Chỉ còn 2 lựa chọn thôi, nghe lại rồi chốt nhé.';
  if (it.k === 'gap') return no(keys, b => b.textContent === s);
  if (it.k === 'pic') return no(keys, b => b.word === it.word);
  if (it.k === 'type') return it.long ? 'Mở đầu là: ' + s.split(' ').slice(0, 2).join(' ') + '…' : `Bắt đầu bằng “${s.slice(0, s.length > 5 ? 2 : 1)}”, dài ${s.replace(/ /g, '').length} chữ cái.`;
  if (it.k === 'spell') return `Bắt đầu bằng “${s.slice(0, 2)}”.`;
  if (it.k === 'order') return 'Mở đầu câu: ' + s.split(' ').slice(0, 2).join(' ') + '…';
  return '';
}

function burst(host, big) {
  if (!host || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const wrap = h('div.fx-burst', { 'aria-hidden': 'true' }), cols = ['#fbbf24', '#f97316', '#38bdf8', '#22c55e', '#f43f5e', '#818cf8'];
  const n = big ? 14 : 8;
  for (let i = 0; i < n; i++) {
    const ang = (Math.PI * 2 * i / n) + (Math.random() - .5) * .4, dist = (big ? 84 : 58) + Math.random() * 30;
    wrap.append(h('i', { css: `--dx:${Math.cos(ang) * dist | 0}px;--dy:${(Math.sin(ang) * dist - 16) | 0}px;--r:${(Math.random() * 240 - 120) | 0}deg;--bc:${cols[i % cols.length]}` }));
  }
  host.append(wrap);
  setTimeout(() => wrap.remove(), 800);
}

const CANHINT = new Set(['mc', 'gap', 'pic', 'type', 'spell', 'order']);
let last = null, miss = 0, nudge = 0, curIt = null;
const pick = a => { let x; do x = one(a); while (x === last && a.length > 1); return last = x; };

function buddy([k, m, p, text, bg, thing, tag], it, fx, hideHint) {
  let b = $('bud'); if (!b) $('player').append(b = h('aside', { id: 'bud', 'aria-live': 'polite' }));
  if (it !== undefined) curIt = it;
  const f = fig('.noi-chuyen' + (bg ? '.meme.b-' + bg : ''), k, m, p, thing);
  if (bg && tag) f.append(h('span.meme-tag', 0, tag));
  f.title = 'Bấm để tương tác';
  f.onclick = () => {
    const [pm, pp, pt] = one(POKE_IN);
    buddy([k, pm, pp, pt, '', 'none'], curIt, 0, !!$('foot')?.className);
    snd('pop');
  };
  setTimeout(() => f.classList.remove('noi-chuyen'), Math.min(2500, 500 + text.length * 42));
  const showHint = !hideHint && curIt && CANHINT.has(curIt.k) && !$('foot')?.className;
  b.replaceChildren(
    h('div.noi', 0, h('p', 0, text), showHint && h('button', {
      type: 'button',
      onclick: () => {
        if ($('foot').className) return;
        const x = hint(curIt);
        clearTimeout(nudge);
        buddy([mainPal(), 'wink', 'point', x || 'Tự tin chọn đi anh, sai cũng không sao.', '', 'bulb'], curIt);
        snd('pop');
      }
    }, 'Gợi ý')),
    f
  );
  if (fx) burst(f, fx === 2);
}

const FACES = { happy: ['happy', 'hip'], laugh: ['laugh', 'up'], sad: ['sad', 'down'], angry: ['angry', 'hip'], shock: ['shock', 'up'], think: ['think', 'hip'], shy: ['sad', 'down'], sleepy: ['sleep', 'down'], flat: ['dead', 'down'], cool: ['cool', 'cross'], strong: ['fire', 'flex'] };
const PO = { down: 'down', up: 'up', wave: 'wave', think: 'hip', shrug: 'hip', point: 'point', hold: 'down', cover: 'cross', strong: 'flex' };
person = (spec = 'happy.down', who = 0) => { const [m, p, own] = spec.split('.'); return beast(HERD[(own ?? who) % HERD.length], (FACES[m] || FACES.happy)[0], PO[p] || (FACES[m] || FACES.happy)[1], p === 'hold' ? 'book' : 'none', 'per ' + m); };

window.SKIN = {
  beast, MOODS: Object.keys(MOODS),
  tau: (m = '') => { const who = mainPal(); return m === 'happy' ? beast(who, 'laugh', 'up', 'none', 'tau happy') : m === 'sad' ? beast(who, 'dead', 'down', 'none', 'tau sad') : beast(who, 'smug', 'down', 'none', 'tau'); },
  scene() {
    const good = !run?.asked || run.right / run.asked >= .8, hero = mainPal(), others = shuffle(HERD.filter(x => x !== hero)).slice(0, 4);
    const acts = shuffle(good ? [['laugh', 'up'], ['star', 'dance'], ['cool', 'cross'], ['wink', 'flex'], ['happy', 'wave']] : [['think', 'hip'], ['calm', 'down'], ['wink', 'point'], ['happy', 'wave']]);
    return h('div.scene.hoi', 0, [...others.slice(0, 2).map((k, i) => [k, ...acts[i]]), good ? [hero, 'laugh', 'up'] : [hero, 'fire', 'flex'], ...others.slice(2).map((k, i) => [k, ...acts[i + 2]])].map(a => fig('', ...a)));
  },
  step(it) {
    clearTimeout(nudge); if (!it) { miss = 0; curIt = null; return $('bud')?.remove(); }
    const [k, m, p, thing, lines] = TIP[it.k] || TIP.mc, who = fav !== 'auto' ? fav : one([k, k, one(HERD)]);
    buddy([who, m, p, it.again && run.bad.some(x => x.right === it.right) ? 'Gặp lại câu lúc nãy kìa, lần này ăn chắc.' : one(lines), '', thing], it, 0, false);
    if (CANHINT.has(it.k)) nudge = setTimeout(() => { const w = one(WAIT); if (run?.cur === it && !$('foot').className && $('bud')?.querySelector('button')) buddy(fav !== 'auto' ? [fav, ...w.slice(1)] : w, it); }, 30000);
  },
  react(ok) {
    clearTimeout(nudge); miss = ok ? 0 : miss + 1;
    const hot = ok && HOT[run.combo];
    const item = [...pick(hot || (ok ? YES : miss > 1 ? DOWN : NO))];
    if (fav !== 'auto' && item[0] !== 'duck') item[0] = fav;
    buddy(item, curIt, ok ? (hot ? 2 : 1) : 0, true);
    $('bud').classList.toggle('sai', !ok);
  },
  card: open => fig('.tut', fav === 'auto' ? one(HERD) : fav, ...(open ? ['wink', 'point', 'bulb'] : [one(['think', 'sus', 'side']), 'hip'])),
  tutor: () => fig('.tut', mainPal(), 'smug', 'wave'),
  home
};

// ===== Logo Sidebar PC =====
let navObs = null;
function syncNavBrand() {
  const nav = $('nav'); if (!nav) return;
  const old = nav.querySelector('.nav-brand');
  const days = typeof streak === 'function' && typeof S === 'object' ? streak(S.days, today()) : 0;
  const brand = h('a.nav-brand', { href: '#hom-nay', 'aria-label': 'Tuyến Tiếng Anh' },
    h('span.nb-ico', 0, beast(mainPal(), 'smug', 'wave')),
    h('span.nb-txt', 0, h('strong', 0, 'Tuyến Tiếng Anh'), h('small', 0, days > 0 ? `🔥 ${days} ngày liền` : 'Goose Squad · 2D'))
  );
  if (old) old.replaceWith(brand); else nav.prepend(brand);
}
function watchNav() {
  const nav = $('nav'); if (!nav || navObs) return;
  navObs = new MutationObserver(() => { if (!nav.querySelector('.nav-brand')) syncNavBrand(); });
  navObs.observe(nav, { childList: true });
  syncNavBrand();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchNav); else watchNav();

// ===== Cảnh nền chiều sâu kiểu poster Game 2D =====
function skyBg(part) {
  const glow = part === 'toi' ? '#38bdf8' : part === 'chieu' ? '#fb923c' : '#fde047';
  const hill1 = part === 'toi' ? '#1e293b' : part === 'chieu' ? '#3b2847' : '#1e3a5f';
  const hill2 = part === 'toi' ? '#0f172a' : part === 'chieu' ? '#241830' : '#132642';
  return svg(`<svg class="sky-art" viewBox="0 0 1000 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <radialGradient id="glw" cx="22%" cy="62%" r="55%"><stop offset="0%" stop-color="${glow}" stop-opacity=".34"/><stop offset="100%" stop-color="${glow}" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1000" height="260" fill="url(#glw)"/>
    <g fill="#fff" opacity=".65"><circle cx="140" cy="36" r="2"/><circle cx="290" cy="52" r="1.5"/><circle cx="460" cy="28" r="2.2"/><circle cx="620" cy="48" r="1.5"/><circle cx="770" cy="34" r="2"/><circle cx="890" cy="58" r="1.8"/><circle cx="530" cy="74" r="1.4"/></g>
    <path d="M-20 218Q210 175 430 205T860 190T1030 210V265H-20z" fill="${hill1}" opacity=".55"/>
    <path d="M-20 232Q260 202 520 228T1030 216V265H-20z" fill="${hill2}" opacity=".85"/>
  </svg>`);
}

// ===== Hôm nay =====
const POKE = [
  ['sus', 'hip', 'Chọc tui chi, nghi lắm nha…'],
  ['evil', 'flex', 'Học lẹ không tui tẩy từ bây giờ!'],
  ['cool', 'cross', 'Nay giao diện ngầu chưa anh?'],
  ['shock', 'up', 'Ối giồi ôi giật cả mình!'],
  ['laugh', 'up', 'Haha được đó, vào bài luôn nào!'],
  ['smug', 'point', 'Nút Học ngay to đùng bên cạnh kìa.'],
  ['fire', 'flex', 'Đang có khí thế, quất 1 bài thôi!']
];
let poke = -1;
const WHO = { review: ['goose', 'think', 'hip'], d: ['det', 'happy', 'down', 'book'], x: ['dapper', 'smug', 'cross'], n: ['gamer', 'sus', 'hip'], ai: ['red', 'fire', 'up', 'mic'] };
const LABEL = { review: 'Ôn từ', d: 'Bài mới', x: 'Bài nền', n: 'Luyện nghe', ai: 'Luyện nói' };
let pickerOpen = false;

function home() {
  const n = S.days[today()] || 0, hr = new Date().getHours(), ps = plan(), left = ps.filter(p => !p.done), w = nowWeek(), wn = w.ids.filter(coreDone).length, days = streak(S.days, today()), first = left[0];
  const part = hr >= 5 && hr < 12 ? 'sang' : hr >= 12 && hr < 18 ? 'chieu' : 'toi';
  const hero = mainPal(), heroName = (CAST.find(x => x[0] === fav) || CAST[0])[1];
  const whoName = window.WEB ? (WEB.name ? ', ' + WEB.name : '') : '';
  const hello = hr < 5 ? 'Khuya rồi, học nhẹ rồi nghỉ nhé' + whoName : hr < 11 ? 'Chào buổi sáng' + whoName : hr < 18 ? 'Chào buổi chiều' + whoName : 'Chào buổi tối' + whoName;
  const line = !left.length ? 'Hoàn thành hết mục tiêu hôm nay rồi! Quá đỉnh.' : left.length === ps.length ? `Hôm nay có ${ps.length} nhiệm vụ ngắn. Bắt đầu từ phần đầu nhé.` : `Còn ${left.length} nhiệm vụ nữa là hoàn thành. Tiếp tục nào!`;
  const palBtn = h('button.big', {
    type: 'button', 'aria-label': `Chọc ${heroName}`,
    onclick: e => {
      const [m, p, x] = POKE[poke = (poke + 1 + (Math.random() * 3 | 0)) % POKE.length], b = e.currentTarget;
      b.replaceChildren(fig('.noi-chuyen', hero, m, p));
      b.parentNode.querySelector('.loi p').textContent = x;
      snd('pop');
      setTimeout(() => b.firstChild?.classList.remove('noi-chuyen'), 1500);
    }
  }, fig('', ...(!left.length ? [hero, 'cool', 'cross'] : hr < 5 ? [hero, 'sleep', 'down'] : [hero, 'smug', 'wave'])));

  const picker = pickerOpen && h('div.chon-ban', 0,
    h('div.cb-head', 0, h('b', 0, 'Chọn bạn đồng hành'), h('button.btn.sm', { type: 'button', onclick: () => { pickerOpen = false; route(); } }, 'Đóng')),
    h('div.cb-grid', 0, CAST.map(([id, name]) => h('button' + (fav === id ? '.on' : ''), {
      type: 'button',
      onclick: () => { setFav(id); snd('pop'); route(); }
    }, id === 'auto' ? h('span.cb-rand', 0, '🎲') : fig('.cb-ico', id, fav === id ? 'star' : 'smug', fav === id ? 'up' : 'down'), h('span', 0, name))))
  );

  return [
    h(`section.band.head.chao.${part}`, 0, skyBg(part),
      h('div.tren', 0, palBtn,
        h('div.loi', 0, h('h1', 0, hello), h('p', 0, line),
          h('div.row', 0,
            first ? h('button.btn.main.to', { type: 'button', onclick: first.go }, 'Học ngay', h('small', 0, first.t)) : btn('Học thêm', () => go('hoc'), '.main'),
            h('button.btn.sm.btn-ban', { type: 'button', onclick: () => { pickerOpen = !pickerOpen; snd('pop'); route(); } }, `Đội hình: ${heroName}`)
          )),
        h('div.so', 0,
          h('div', 0, h('b', 0, days), 'ngày liền'),
          h('div', 0, h('b', 0, `${n}/${S.goal}`), 'điểm hôm nay'),
          h('div.track', { css: '--c:#22c55e' }, h('i', { css: `width:${Math.min(100, 100 * n / S.goal)}%` })),
          h('a', { href: '#toi' }, 'Tiến độ & cài đặt'))),
      picker),
    h('section.band', 0, h('h2', 0, 'Nhiệm vụ hôm nay'),
      h('div.viec', 0, ps.map((p, i) => h('button' + (p.done ? '.done' : p === first ? '.now' : ''), { type: 'button', css: `--c:var(${p.c});--i:${i}`, onclick: p.go }, fig('', ...(p.done ? ['dapper', 'cool', 'cross'] : WHO[p.k])), h('span', 0, h('small', 0, LABEL[p.k]), h('b', 0, p.t), h('span.mute', 0, p.d)), h('em', 0, p.done ? 'Xong' : p === first ? 'Học tiếp' : 'Mở')))),
      !S.level && h('div.week.row', 0, fig('.nho', 'det', 'sus', 'hip'), h('div.grow', 0, h('h3', 0, 'Chưa biết mình ở trình độ nào?'), h('p.mute', 0, '20 câu, khoảng 4 phút, app sẽ chọn bài vừa sức.')), btn('Kiểm tra trình độ', start.test, '.main'))),
    h('section.band.alt', 0, h('div.week', { css: 'margin:0' }, h('p.mute', 0, `Tuần ${w.n} / ${WEEKS.length} · ${w.part.t}`), h('h2', 0, w.t), h('p', 0, w.goal), w.ids.length > 0 && h('div.track', { css: '--c:#22c55e' }, h('i', { css: `width:${100 * wn / w.ids.length}%` })), h('div.row', 0, btn('Mở lộ trình', () => go('lo-trinh'), '.sm'), btn('Tra từ điển', () => { go('so-tu'); setTimeout(() => $('wq')?.focus(), 50); }, '.sm')))),
    gameBand()
  ];
}
})();
