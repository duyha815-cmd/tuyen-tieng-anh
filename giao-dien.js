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

// ===== Giải thích sau mỗi câu: chỗ sai, mẫu câu, nghĩa từng từ (không cần mạng) =====
const NGHIA = { the: 'dùng khi đã rõ là cái nào', a: 'một', an: 'một', i: 'tôi', you: 'bạn', we: 'chúng tôi', they: 'họ', he: 'anh ấy', she: 'cô ấy', it: 'nó', me: 'tôi', him: 'anh ấy', her: 'cô ấy, của cô ấy', us: 'chúng tôi', them: 'họ', my: 'của tôi', your: 'của bạn', his: 'của anh ấy', our: 'của chúng tôi', their: 'của họ', its: 'của nó',
  am: 'là, thì, ở', is: 'là, thì, ở', are: 'là, thì, ở', was: 'đã là, đã ở', were: 'đã là, đã ở', be: 'là, ở', been: 'đã là, đã ở', do: 'làm; trợ động từ', does: 'trợ động từ', did: 'trợ động từ quá khứ', has: 'có', had: 'đã có', will: 'sẽ', would: 'sẽ (lịch sự, giả định)', can: 'có thể', could: 'có thể (lịch sự)', should: 'nên', must: 'phải', may: 'có thể', might: 'có lẽ',
  to: 'đến; để', of: 'của', in: 'trong, vào', on: 'trên, vào', at: 'ở, lúc', for: 'cho; trong (bao lâu)', with: 'với', from: 'từ', by: 'bằng; bởi; trước', and: 'và', or: 'hoặc', but: 'nhưng', so: 'nên; rất', if: 'nếu', not: 'không', no: 'không', this: 'này', that: 'đó, rằng', these: 'những cái này', those: 'những cái đó', there: 'ở đó', here: 'ở đây', than: 'hơn', as: 'như', up: 'lên', out: 'ra', about: 'về; khoảng',
  "don't": 'không (do not)', "doesn't": 'không (does not)', "didn't": 'đã không (did not)', "isn't": 'không phải (is not)', "aren't": 'không phải (are not)', "can't": 'không thể', "won't": 'sẽ không', "i'm": 'tôi là, tôi đang (I am)', "you're": 'bạn là, bạn đang (you are)', "we're": 'chúng tôi là, đang (we are)', "they're": 'họ là, họ đang (they are)', "it's": 'nó là (it is)', "he's": 'anh ấy là (he is)', "she's": 'cô ấy là (she is)', "that's": 'đó là (that is)', "what's": 'gì là (what is)', "where's": 'ở đâu (where is)', "there's": 'có (there is)', "i'll": 'tôi sẽ (I will)', "we'll": 'chúng tôi sẽ (we will)', "i've": 'tôi đã (I have)', "i'd": 'tôi muốn, tôi sẽ (I would)', "let's": 'cùng … nào',
  'have to': 'phải', 'has to': 'phải', 'had to': 'đã phải', 'going to': 'định, sắp; đi đến', 'the same': 'giống nhau, cùng', 'a lot of': 'nhiều', 'would like': 'muốn (lịch sự)', "i'd like": 'tôi muốn (lịch sự)', 'how much': 'bao nhiêu', 'how many': 'bao nhiêu (đếm được)', 'how long': 'bao lâu', 'how often': 'bao lâu một lần', 'how about': 'còn … thì sao', 'there is': 'có', 'there are': 'có', 'in front of': 'phía trước', 'next to': 'bên cạnh', 'depends on': 'tùy vào', 'depend on': 'tùy vào', 'as well': 'cũng' };
const LOAI = { n: 'danh từ', v: 'động từ', adj: 'tính từ', adv: 'trạng từ', prep: 'giới từ', pron: 'đại từ', conj: 'liên từ', det: 'từ hạn định' };
const KO_ING = '(?!(?:morning|evening|interesting|boring|exciting|amazing|surprising|annoying|nothing|something|anything|everything|during|willing|missing|going to)\\b)', KO_ED = '(?!(?:tired|interested|excited|married|bored|worried|scared|surprised|closed|located|supposed|limited|detailed|mixed|skilled|need|pleased|confused|crowded|used|allergic|experienced|qualified|embarrassed|disappointed|satisfied|relaxed|stressed|red|bed|addicted|prepared|retired|dressed|finished|advanced|involved|connected|divorced|engaged|exhausted|frustrated|shocked|impressed|convinced|determined)\\b)';
const PP = '(?:\\w{2,}ed|been|done|gone|seen|made|met|known|taken|given|written|built|sent|paid|held|told|had|lost|found|bought|eaten)';
// [mẫu, lời giải thích]. Mẫu nào khớp trước thì hiện trước, tối đa 3 dòng.
const MAU = [
  [/\bthe same\b/i, () => '“same” luôn đi cùng “the”: the same age, the same job. Bỏ “the” là sai.'],
  [/\b(?:was|were) born\b/i, () => '“was/were born”: được sinh ra. Luôn ở quá khứ, dùng “in” với năm và tháng.'],
  [RegExp(`\\b(?:is|are|was|were|be|been) ${KO_ED}(?:\\w{3,}ed|made|built|held|sent|written|paid|given)\\b`, 'i'), m => `“${m[0]}” là câu bị động: be + động từ dạng quá khứ phân từ, chủ ngữ nhận hành động.`],
  [RegExp(`\\b(?:was|were) (?:not )?${KO_ING}\\w{2,}ing\\b`, 'i'), m => `“${m[0]}”: was/were + động từ-ing, việc đang diễn ra ở một lúc trong quá khứ.`],
  [/\bgoing to (?!the\b|a\b|an\b|my\b|your\b|our\b|his\b|her\b|school\b|work\b|bed\b|town\b)([a-z]+)\b/, m => `“be going to + động từ”: việc đã định làm hoặc sắp xảy ra, ở đây là “${m[1]}”.`],
  [RegExp(`(?<!\\b(?:hobby|stage|job|goal|dream|step) )\\b(?:am|is|are|i'm|you're|we're|they're|he's|she's|it's) (?:not |still |just |always )?${KO_ING}\\w{2,}ing\\b`, 'i'), m => `“${m[0]}”: be + động từ-ing, việc đang diễn ra hoặc sắp làm.`],
  [RegExp(`\\b(?:have|has|i've|we've|you've|they've) (?:(?:you|he|she|they|we) )?(?:never |ever |already |just |not )?${KO_ED}${PP}\\b`, 'i'), m => `“${m[0]}”: have/has + quá khứ phân từ, việc đã xảy ra và còn liên quan tới bây giờ.`],
  [/\b(have|has|had) to\b/i, m => `“${m[1]} to + động từ nguyên mẫu”: phải làm gì.`],
  [/(?<!\b(?:be|get|am|is|are|was|were|i'm|not) )\bused to [a-z]+/i, () => '“used to + động từ”: trước đây hay làm, giờ không còn nữa.'],
  [/^(?!.*\bif \w+ will\b).*(?:\bif\b.*\bwill\b|\bwill\b.*\bif\b)/i, () => 'Câu điều kiện có thật: vế “if” dùng hiện tại đơn, vế kia dùng “will + động từ”.'],
  [/\b(did|didn't)\b/i, m => `Đã có “${m[1].toLowerCase()}” thì động từ phía sau về nguyên mẫu, không thêm -ed nữa.`],
  [/\b(yesterday|last (?:night|week|month|year|summer)|\w+ ago)\b/i, m => `Có “${m[1]}” là chuyện đã qua, nên động từ chia quá khứ.`],
  [/\b(does|doesn't)\b/i, m => `“${m[1].toLowerCase()}” đi với he, she, it hoặc danh từ số ít. Động từ phía sau không thêm s nữa.`],
  [/^(?:Do) (you|we|they|I)\b/, () => 'Câu hỏi hiện tại đơn: Do + chủ ngữ + động từ nguyên mẫu.'],
  [/^(?:Don't|Do not) \w+/, () => '“Don\'t + động từ” ở đầu câu: bảo người khác đừng làm gì.'],
  [/^(What|Where|When|Why|How)(?: \w+)? (?:is|are|was|were|do|does|did|can|could|will|would|should)\b.*\?/, m => `Thứ tự câu hỏi: từ hỏi “${m[1]}” đứng đầu, rồi tới be hoặc trợ động từ, rồi mới tới chủ ngữ.`],
  [/\b(?:more \w+|(?!other|rather)\w+er|better|worse|less \w+) than\b/i, m => `“${m[0]}”: so sánh hơn. Tính từ ngắn thêm -er, tính từ dài dùng more, rồi tới than.`],
  [/\bas (?!soon|long|far|many|much|well|often)(\w+) as\b(?! possible)/i, () => '“as + tính từ + as”: bằng nhau, ngang nhau.'],
  [/\bthe (?:most \w+|best|worst|(?!forest|west|rest|test|guest|request|interest|harvest|latest|honest|nest|chest)\w{3,}est)\b/i, m => `“${m[0]}”: so sánh nhất, luôn có “the”.`],
  [/\b(enjoy|finish|avoid|mind|keep|practise|practice|consider)(?:es|s|ed)? (?!something|nothing|anything|everything)\w+ing\b/i, m => `Sau “${m[1].toLowerCase()}” là động từ thêm -ing.`],
  [/\b(want|need|plan|decide|hope|learn|forget|agree|prefer)(?:s|d|ed)? to (?!the\b|a\b|my\b|your\b|coffee|tea)[a-z]+/i, m => `Sau “${m[1].toLowerCase()}” là “to + động từ nguyên mẫu”.`],
  [/(?:\bwould|'d) like\b/i, () => '“would like” là cách nói muốn lịch sự hơn “want”, hợp khi gọi món, nhờ vả.'],
  [/\b(good at|interested in|depends? on|listen to|afraid of|married to|wait for|looking for|look for|agree with|belongs? to|famous for)\b/i, m => `“${m[1].toLowerCase()}” là cụm cố định, học luôn cả giới từ đi kèm.`],
  [/(?:^|[,.!?;] |\b(?:and|but|because|that|think) )there(?: is| are|'s)\b/i, () => '“There is” + danh từ số ít, “There are” + số nhiều: nói ở đâu đó có cái gì.'],
  [/\bhow many\b/i, () => '“How many” đi với danh từ đếm được số nhiều.'],
  [/\bhow much\b/i, () => '“How much” hỏi giá tiền, hoặc hỏi lượng với danh từ không đếm được.'],
  [/\b(?:He|She|It) (?:always |usually |often |never |sometimes |really )?(?!is\b|was\b|has\b|does\b|always\b|sometimes\b)([a-z]{2,}s)\b/, m => `Chủ ngữ he, she, it ở hiện tại đơn thì động từ thêm s: “${m[1]}”.`],
  [/\b(can|could|should|must|will|may|might|can't|won't|shouldn't)\b(?!'| be\b)/i, m => `Sau “${m[1].toLowerCase()}” động từ để nguyên mẫu, không thêm to, không thêm s.`],
  [/\blet's\b/i, () => '“Let\'s + động từ nguyên mẫu”: rủ cùng làm gì.'],
  [/\b(always|usually|often|never|sometimes)\b/i, m => `“${m[1].toLowerCase()}” đứng trước động từ thường, nhưng đứng sau am, is, are.`],
  [/\bfor (?:a|an|two|three|four|five|six|ten|many|several|\d+) (?:\w+ )?(?:year|month|week|day|hour|minute)s?\b/i, m => `“${m[0]}”: for + khoảng thời gian, trả lời cho “bao lâu”.`],
  [/\bon (?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)days?\b/i, () => 'Dùng “on” với thứ trong tuần và ngày cụ thể.'],
  [/\bat (?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|night)\b/i, () => 'Dùng “at” với giờ: at six, at noon, at night.'],
  [/\bin (?:(?:19|20)\d\d|January|February|March|April|May|June|July|August|September|October|November|December)\b/, () => 'Dùng “in” với tháng và năm.'],
  [/\bby (bus|car|train|bike|taxi|plane)\b/i, m => `“by ${m[1]}”: by + phương tiện, không thêm a hay the.`],
  [/\ban [aeiouh]\w*/i, m => `“${m[0]}”: dùng “an” trước âm nguyên âm, còn lại dùng “a”.`],
  [/^(?!.*\?).*(?:\b(?:am|is|are)|'m|'re)(?=\s\w)/i, () => 'Tiếng Anh cần be (am, is, are) giữa chủ ngữ và phần mô tả. Tiếng Việt hay bỏ nên dễ quên.']
];
const gonNghia = m => String(m).split(/\s*[;(]/)[0].split(', ').slice(0, 2).join(', ').slice(0, 44);
function tungTu(cau) { // cụm dài khớp trước, bỏ từ lặp và tên riêng
  const ws = cau.replace(/’/g, "'").match(/[A-Za-z]+(?:['-][A-Za-z]+)*/g) || [], out = [], co = new Set();
  for (let i = 0; i < ws.length;) {
    let n = Math.min(3, ws.length - i), t, m;
    for (; n > 0; n--) { t = ws.slice(i, i + n).join(' '); const k = t.toLowerCase(); m = NGHIA[k] || (n > 1 ? look(k) : look(k) || find(k))?.m; if (m) break; }
    if (m && !co.has(t.toLowerCase())) { co.add(t.toLowerCase()); out.push([t, NGHIA[t.toLowerCase()] || gonNghia(m)]); }
    i += Math.max(1, n);
  }
  return out;
}
const mauCau = cau => { const x = cau.replace(/’/g, "'"), r = []; for (const [re, f] of MAU) { const m = x.match(re); if (m && r.push(f(m)) === 3) break; } return r; };
function choSai(it) {
  if (it.k === 'order') {
    const got = [...document.querySelectorAll('.tiles.ans button')].map(b => b.textContent), can = it.right.split(' '), du = [...can];
    got.forEach(w => { const i = du.indexOf(w); if (i > -1) du.splice(i, 1); });
    if (du.length) return `Câu còn thiếu: ${du.map(x => `“${x}”`).join(', ')}.`;
    const i = can.findIndex((w, j) => w !== got[j]); return i > -1 ? `Đủ từ nhưng sai thứ tự, từ vị trí ${i + 1}: chỗ đó là “${can[i]}”, không phải “${got[i]}”.` : '';
  }
  if (it.k === 'gap') { const w = document.querySelector('.hole button')?.textContent, m = w && look(w)?.m; return m ? `“${w}” nghĩa là ${gonNghia(m)}, không hợp câu này.` : ''; }
  return '';
}
const CHIA = { am: '“I” đi với “am”.', is: 'He, she, it và danh từ số ít đi với “is”.', are: 'You, we, they và danh từ số nhiều đi với “are”.', was: 'I, he, she, it đi với “was” ở quá khứ.', were: 'You, we, they đi với “were” ở quá khứ.', do: 'I, you, we, they đi với “do”.', does: 'He, she, it đi với “does”.', have: 'I, you, we, they đi với “have”.', has: 'He, she, it đi với “has”.' };
function giaiThich(it, ok) {
  const cho = $('stage')?.firstElementChild; if (!cho || !it || ['chat', 'dash'].includes(it.k)) return;
  const w = it.word?.w ? it.word : it.w ? look(it.w) : it.k === 'mc' && it.audio && !it.ctx && look(it.right);
  const dien = it.k === 'mc' && /___/.test(it.q || '') && it.q.replace(/\s*___/, /không cần/.test(it.right) ? '' : (/^\s*___/.test(it.q) ? '' : ' ') + it.right).replace(/ '/g, "'");
  let cau = it.k === 'gap' ? it.full : it.k === 'order' || it.k === 'speak' || it.long || it.k === 'nghe' ? it.right : dien || (w ? w.ex : it.after);
  if (it.de && cau) cau = boc(cau).replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, '').replace(/\([^)]*\)/g, '').replace(/(^|\s)[AB]: /g, '$1').trim();
  if (it.de && cau && /[À-ỹ]/.test(cau)) cau = '';
  const lyDo = it.why ? it.why !== it.w && it.why !== cau && it.why : dien && it.wrong.some(x => CHIA[x]) && CHIA[it.right];
  if (!cau && !w && !lyDo && !it.pairs) return;
  const vi = it.k === 'gap' || it.k === 'order' || it.k === 'speak' || it.long ? it.vi : !dien && w && w.exv || '', sai = !ok && choSai(it), mau = cau ? mauCau(cau) : [], tu = it.pairs || (cau ? tungTu(cau) : []);
  const out = h('p.gt-ai', { hidden: true, 'aria-live': 'polite' });
  const box = h('section.gthich', { 'aria-label': 'Giải thích' }, h('h3', 0, 'Giải thích'),
    sai && h('p.gt-sai', 0, sai),
    w && h('p', 0, h('b', 0, w.w), w.ipa && ` ${w.ipa}`, w.pos && ` (${LOAI[w.pos] || w.pos})`, `: ${w.m}`),
    cau && h('div.gt-cau', 0, h('div', 0, h('b', 0, cau), vi && h('span.mute', 0, vi)), playBtn(cau, 'Nghe câu')),
    lyDo && h('p', 0, lyDo),
    mau.length > 0 && h('ul', 0, mau.map(x => h('li', 0, x))),
    tu.length > 1 && h('div.gt-tu', 0, tu.map(([a, b]) => h('button', { type: 'button', 'aria-label': `Nghe từ ${a}, nghĩa là ${b}`, onclick: () => say(a) }, h('b', 0, a), h('span', 0, b)))),
    !window.WEB && cau && h('div', 0, btn('Gia sư giải thích kỹ hơn', async e => {
      const ai = needAI(), b = e.target; if (!ai) return; b.disabled = true; out.hidden = false; out.textContent = 'Đang nghĩ…';
      try { const r = await ai([{ role: 'user', content: `${WHO()}\nGiải thích ngắn gọn bằng tiếng Việt, tối đa 6 câu: vì sao câu tiếng Anh này đúng ("${cau}"${vi ? `, nghĩa: ${vi}` : ''}), cấu trúc chính, lỗi người Việt hay mắc, rồi cho 2 câu tương tự kèm nghĩa.` }], { cache: false, effort: 'low', onText: ({ text }) => { out.textContent = text; } }); out.textContent = r.text; b.hidden = true; }
      catch (x) { out.textContent = errText(x); b.disabled = false; }
    }, '.sm'), out));
  cho.append(box);
  if (!ok) setTimeout(() => box.isConnected && box.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }), 350);
}

// ===== Đàn ngỗng 2D ===== dáng theo ảnh khoang tàu, màu phẳng, một lớp bóng. ngong(ai, nét mặt): '' | vui | buon | nghi | soc
let soNg = 0;
const O = '#1b2340', LONG = '#fbfbfd', BONG = '#d5d9ea';
const TAYN = (d, x, y) => `<path d="${d}" stroke="${O}" stroke-width="30"/><path d="${d}" stroke="${LONG}" stroke-width="20"/><circle cx="${x}" cy="${y}" r="13" fill="${LONG}"/>`;
const CANHT = `<path d="M62 162c-20 14-28 44-17 66 7 6 13 1 15-6 5 8 14 5 15-4 8 5 14-1 13-10 5-20 0-38-9-48z" fill="${LONG}"/><path d="M60 178q-12 18-9 38" stroke="${BONG}" stroke-width="5"/>`;
const VAT = {
  'tham-tu': [`<path d="M56 46Q56-10 104-12q46-2 50 44-46-14-98 14z" fill="#8a6a4f"/><path d="M84-8q-14 22-12 48M124-10q10 18 10 40" stroke="#6b4f39" stroke-width="5"/><path d="M34 54q56-32 130-12 12 6-2 12-54-10-108 8-22 4-20-8z" fill="#6b4f39"/><path d="M104-12q-24-20-6-24 9 4 8 20 6-20 20-15 6 12-16 21z" fill="#4a3526"/>`,
    `<path d="M210 192l26-34" stroke="${O}" stroke-width="17"/><circle cx="252" cy="134" r="31" fill="#bfeaff"/><circle cx="252" cy="134" r="31" stroke="#8d97b5" stroke-width="7"/><path d="M236 126q6-13 19-13" stroke="#fff" stroke-width="6"/>` + TAYN('M146 180Q170 212 204 196', 206, 195) + CANHT],
  thay: [`<path d="M56 48L52-4Q100-24 148-4l2 40q-50-12-94 12z" fill="#27335f"/><path d="M14-22L100-58 192-24 104 12z" fill="#33437a"/><path d="M104-24Q150-24 176-14v40" stroke="#f5b82e" stroke-width="6"/><path d="M168 24h16l5 28h-26z" fill="#f5b82e"/>`,
    `<path d="M214 200L252 88" stroke="${O}" stroke-width="13"/><path d="M214 200L252 88" stroke="#b9793f" stroke-width="6"/><path d="M112 158l-34-17q-8 18 0 38zM112 158l34-17q8 18 0 38z" fill="#e0344a"/><circle cx="112" cy="159" r="9" fill="#f2677a"/>` + TAYN('M146 182Q174 212 210 198', 212, 197) + CANHT, 1],
  'tho-may': [`<path d="M54 40Q52-14 104-16q48-2 52 42z" fill="#ffc93c"/><path d="M92-15q12-3 22 0l5 44-24 2z" fill="#ffe08a"/><path d="M40 44q62-28 136-8 6 11-6 13-60-10-122 8-14 0-8-13z" fill="#f0a51f"/>`,
    `<path d="M216 200l18-46" stroke="${O}" stroke-width="20"/><path d="M216 200l18-46" stroke="#9aa5c0" stroke-width="10"/><path d="M224 156q-10-26 10-38l3 21 14 5 12-17q10 24-15 38z" fill="#9aa5c0"/>` + TAYN('M146 180Q174 214 212 200', 214, 199) + CANHT],
  'doc-sach': [`<path d="M86 24C68 16 66-2 82-4c2-14 20-12 22 0 12-4 18 8 8 20z" fill="${LONG}"/>`,
    `<path d="M66 178l50 14 54-14v50l-54 16-50-16z" fill="#2f62d9"/><path d="M72 172l44 12 48-12v44l-48 13-44-13z" fill="#fff"/><path d="M116 184v45M82 186l22 6M82 200l22 6M128 192l24-6M128 206l24-6" stroke="#9fb0d6" stroke-width="4"/>` + TAYN('M62 176Q56 212 84 216', 86, 216) + TAYN('M158 178Q178 200 158 214', 156, 214)],
  kinh: [`<path d="M86 22C68 14 66-4 82-6c2-14 20-12 22 0 12-4 18 8 8 20z" fill="${LONG}"/><path d="M62 70Q56-2 106-2q50 0 52 50" stroke="${O}" stroke-width="19"/><path d="M62 70Q56-2 106-2q50 0 52 50" stroke="#ff5c7a" stroke-width="9"/><rect x="44" y="48" width="27" height="48" rx="13" fill="#ff5c7a"/>`,
    TAYN('M146 178Q178 172 178 134', 178, 130) + CANHT]
};
function ngong(id, mat = '') {
  const [mu, tay, kinh] = VAT[id] || VAT['tham-tu'], u = 'ng' + ++soNg, vui = mat === 'vui', buon = mat === 'buon', soc = mat === 'soc', nghi = mat === 'nghi';
  const than = 'M58 62C56 14 140 12 142 60 143 108 146 128 160 164 180 218 152 254 106 254 56 254 34 222 48 172 58 136 60 104 58 62z';
  const r = soc ? 33 : 29, con = vui ? `<path d="M84 68q18-24 36 0M136 64q9-17 18 0" stroke-width="7"/>` :
    `<g fill="${O}" stroke="none">${soc ? '<circle cx="106" cy="64" r="7"/><circle cx="147" cy="62" r="5"/>' : `<ellipse cx="${nghi ? 112 : 108}" cy="${nghi ? 70 : buon ? 72 : 65}" rx="9" ry="12"/><ellipse cx="${nghi ? 151 : 148}" cy="${nghi ? 67 : buon ? 70 : 63}" rx="6" ry="10"/><circle cx="${nghi ? 109 : 105}" cy="${nghi ? 66 : buon ? 67 : 60}" r="3.6" fill="#fff"/>`}</g>`;
  const mi = nghi ? `<path d="M73 58A29 29 0 0 1 131 58z" fill="${BONG}"/><path d="M134 52a14 20 0 0 1 24 0z" fill="${BONG}"/>` : buon ? `<path d="M72 70Q76 34 102 35 120 36 126 46z" fill="${BONG}"/><path d="M134 46q10-8 24 22-2-28-14-28-8 0-10 6z" fill="${BONG}"/>` : '';
  const mo = vui || soc ? '<path d="M122 98q10 40 34 38 22-4 22-28-26 12-56-10z" fill="#8c2f1c"/><path d="M136 122q10-10 28-2-4 14-14 13-8 0-14-11z" fill="#f2677a" stroke="none"/>' : '';
  return svg(`<svg class="ng ng2${mat ? ' m-' + mat : ''}" viewBox="-14 -64 306 366" aria-hidden="true" fill="none" stroke="${O}" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"><clipPath id="${u}"><path d="${than}"/></clipPath>
    <path d="M88 248l-2 40M126 248l4 40" stroke-width="15"/><path d="M78 291h30M120 291h30" stroke-width="16"/><path d="M88 248l-2 40M126 248l4 40" stroke="#f08a3c" stroke-width="6"/><path d="M79 291h28M121 291h28" stroke="#f08a3c" stroke-width="7"/>
    <path d="M50 196C24 192 8 178 6 162c18 6 34 4 50-2z" fill="${BONG}"/>
    <g class="ng-than"><path d="${than}" fill="${LONG}"/><g clip-path="url(#${u})" stroke="none"><path d="M40 60H78C74 130 66 170 74 206 84 236 126 246 176 226V270H20z" fill="${BONG}"/><path d="M84 112q30 26 62 6l3 18q-34 16-66-6z" fill="${BONG}"/></g><path d="${than}"/>
    <path d="M118 208q8 7 15 0M126 228q7 6 13-1" stroke="#aab1cc" stroke-width="4"/>
    <ellipse cx="144" cy="62" rx="${soc ? 18 : 15}" ry="${soc ? 27 : 23}" fill="#fff"/><circle cx="102" cy="64" r="${r}" fill="#fff"/>${mi}<g class="ng-mat">${con}</g>
    ${mo}<path d="M118 92c-4-16 5-25 16-25 9 0 14 6 24 8 22 5 30 22 21 38-8 8-20 2-30-5-12-3-28-2-31-16z" fill="#f58a3c"/><path d="M126 102q16 0 26 6 14 9 25 5 6-10 1-20-8 10-26 5-16-6-26 4z" fill="#dc6a24" stroke="none"/><path d="M137 84l4-5M152 87l5-4" stroke-width="5"/>
    ${mu}${kinh ? `<circle cx="102" cy="64" r="34" stroke-width="7" stroke="#5a3520"/><path d="M135 58q3-3 6-1M68 60l-10-4" stroke="#5a3520" stroke-width="7"/><ellipse cx="149" cy="62" rx="14" ry="27" stroke-width="6" stroke="#5a3520"/>` : ''}
    ${buon ? '<path class="ng-le" d="M82 98q-11 15 0 19 11-4 0-19z" fill="#5cc3f5" stroke-width="4"/>' : ''}${soc ? '<path d="M176 14l14-20M192 34l22-10M44 18L32 0" stroke-width="7" stroke="#f0a51f"/>' : ''}</g>
    <g class="ng-tay">${tay}</g></svg>`);
}
const DAN = { 'tham-tu': 'Ngỗng Thám Tử', thay: 'Ngỗng Thầy Giáo', 'tho-may': 'Ngỗng Thợ Máy', 'doc-sach': 'Ngỗng Mọt Sách', kinh: 'Ngỗng Tai Nghe' }, DS = Object.keys(DAN);
const VAI = { goose: 'thay', dapper: 'tho-may', red: 'tho-may', suspect: 'doc-sach', det: 'tham-tu', gamer: 'kinh', chef: 'tho-may', duck: 'doc-sach' };
const NET = { laugh: 'vui', star: 'vui', love: 'vui', wink: 'vui', happy: 'vui', cry: 'buon', dead: 'buon', faint: 'buon', shock: 'soc', blown: 'soc', derp: 'soc', think: 'nghi', sus: 'nghi', side: 'nghi', evil: 'nghi', angry: 'nghi', bored: 'nghi', smug: '', cool: '' };
const xung = t => String(t).replace(/(?<![\p{L}])anh(?![\p{L}])/gu, YOU); // câu viết sẵn dùng "anh", đổi theo giới tính đã chọn

// ===== Chọn bạn đồng hành =====
let fav = 'tham-tu';
try { const v = localStorage.getItem('tta_buddy'); if (v === 'auto' || DAN[v]) fav = v; } catch {}
const setFav = k => { fav = k; try { localStorage.setItem('tta_buddy', k); } catch {} syncNavBrand(); };
const mainPal = () => fav === 'auto' ? one(DS) : fav;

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
  hai: ['goose', 'think', 'hip', 'none', ['Chọn đủ hai câu rồi hãy bấm Kiểm tra.']],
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
  const s = it.de ? boc(it.right) : it.right || '';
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
  const f = h('div.fig.noi-chuyen' + (bg ? '.meme.b-' + bg : ''), 0, ngong(DAN[k] ? k : VAI[k] || 'tham-tu', bg ? NET[m] || '' : ''));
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
    h('div.noi', 0, h('p', 0, xung(text)), showHint && h('button', {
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
  tau: (m = '') => { const x = ngong(mainPal(), m === 'happy' ? 'vui' : m === 'sad' ? 'buon' : ''); x.classList.add('tau', ...(m ? [m] : [])); return x; },
  hoi(n, ok) { const x = h('span.per' + (ok === undefined ? '' : ok ? '.vui' : '.buon'), 0, ngong(DS[n % DS.length], ok === undefined ? '' : ok ? 'vui' : 'buon')); x.dataset.who = n; return x; }, // ngỗng cạnh câu hỏi
  scene: () => h('div.scene.hoi', 0, h('img', { src: window.WEB?.anh || 'khoang-ve.webp', alt: '' })),
  step(it) {
    clearTimeout(nudge); if (!it) { miss = 0; curIt = null; return $('bud')?.remove(); }
    const [k, m, p, thing, lines] = TIP[it.k] || TIP.mc, who = fav !== 'auto' ? fav : one([k, k, one(DS)]);
    buddy([who, m, p, it.again && run.bad.some(x => x.right === it.right) ? 'Gặp lại câu lúc nãy kìa, lần này ăn chắc.' : one(lines), '', thing], it, 0, false);
    if (CANHINT.has(it.k)) nudge = setTimeout(() => { const w = one(WAIT); if (run?.cur === it && !$('foot').className && $('bud')?.querySelector('button')) buddy(fav !== 'auto' ? [fav, ...w.slice(1)] : w, it); }, 30000);
  },
  react(ok) {
    clearTimeout(nudge); miss = ok ? 0 : miss + 1;
    const hot = ok && HOT[run.combo];
    const item = [...pick(hot || (ok ? YES : miss > 1 ? DOWN : NO))];
    buddy(item, curIt, ok ? (hot ? 2 : 1) : 0, true);
    $('bud').classList.toggle('sai', !ok); giaiThich(curIt, ok);
  },
  card: () => h('div.tut', 0, ngong(mainPal())),
  tutor: () => h('div.tut', 0, ngong('thay')),
  home,
  nav: watchNav // app.js gọi khi khởi động, vì bản web nạp file này trước app.js
};

// ===== Tên tài khoản, chọn lộ trình, cài đặt =====
let navObs = null;
const tenGoc = window.WEB ? WEB.name : ''.slice(6); // bản web thay cụm này bằng chuỗi rỗng
const ten = () => S.ten || tenGoc, chao = () => { const t = ten(); return t ? `, ${YOU === 'bạn' ? t : YOU + ' ' + t.split(' ').at(-1)}` : ''; };
function taiKhoan(cls) {
  const cur = nowWeek(), days = streak(S.days, today());
  return h('div' + cls, 0,
    h('a.nb-ico', { href: '#cai-dat', 'aria-label': 'Tài khoản' }, ngong(mainPal())),
    h('span.nb-txt', 0, h('strong', 0, ten() || 'Tài khoản'), h('small', 0, days > 0 ? `🔥 ${days} ngày liền` : `Tuần ${cur.n} / ${WEEKS.length}`)),
    h('label.nb-lt', 0, h('span', 0, 'Lộ trình học'), h('select', { onchange: e => {
      const p = PARTS[+e.target.value], w = p.weeks[0];
      S.begin = today(); S.from = w.n; S.set = Date.now(); save(); route(); snd('pop');
      toast(`Đã chuyển sang ${p.t}, từ tuần ${w.n}. Bài đã xong vẫn được giữ.`);
    } }, PARTS.map((p, i) => h('option', { value: i, selected: p === cur.part }, p.t)))),
    h('a.nb-cd', { href: '#cai-dat', 'aria-label': 'Cài đặt' }, icon(BANH)));
}
const BANH = 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM12 3v2.5M12 18.5V21M3 12h2.5M18.5 12 H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8';
function syncNavBrand() {
  const nav = $('nav'); if (!nav) return;
  nav.querySelectorAll('.nav-brand,.nav-cd').forEach(x => x.remove());
  nav.prepend(taiKhoan('.nav-brand'));
  nav.append(h('div.nav-cd', 0,
    h('button', { type: 'button', onclick: e => { keep('tuyen-am-thanh', !soundOn()); snd('ok'); syncNavBrand(); $('nav').querySelector('.nav-cd button').focus(); } }, icon(soundOn() ? 'M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11' : 'M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5'), soundOn() ? 'Âm thanh: bật' : 'Âm thanh: tắt'),
    h('a', { href: '#cai-dat', ...(location.hash === '#cai-dat' && { 'aria-current': 'page' }) }, icon(BANH), 'Cài đặt')));
}
function watchNav() {
  const nav = $('nav'); if (!nav || navObs) return;
  navObs = new MutationObserver(() => { if (!nav.querySelector('.nav-brand')) syncNavBrand(); });
  navObs.observe(nav, { childList: true });
  syncNavBrand(); nutGiaSu();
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
const NGONG = { review: 'tham-tu', d: 'doc-sach', x: 'tho-may', n: 'kinh', ai: 'thay' };

// Khung chuyển qua lại: tuần đang học và giới thiệu app
let trang = 0, quay = 0;
function gioiThieu(w, wn) {
  const nut = (t, f) => btn(t, f, '.sm');
  const ds = [
    [`Tuần ${w.n} / ${WEEKS.length} · ${w.part.t}`, w.t, w.goal, 'doc-sach', [nut('Mở lộ trình', () => go('lo-trinh')), nut('Tra từ điển', () => { go('so-tu'); setTimeout(() => $('wq')?.focus(), 50); })], w.ids.length > 0 && h('div.track', { css: '--c:#22c55e' }, h('i', { css: `width:${100 * wn / w.ids.length}%` }))],
    ['App giúp được gì', 'Từ con số 0 đến nói chuyện được', `${WEEKS.length} tuần chia ${PARTS.length} chặng: năm đầu tập giao tiếp hằng ngày, năm sau luyện TOEIC rồi IELTS. Mỗi ngày app xếp sẵn việc cần học.`, 'tho-may', [nut('Xem lộ trình', () => go('lo-trinh'))]],
    ['App giúp được gì', 'Học đủ kỹ năng, không chỉ từ vựng', 'Từ vựng, hội thoại, ngữ pháp, phát âm, nghe chép, bài đọc và luyện đề, mỗi phần có bài riêng để tập đúng chỗ còn yếu.', 'kinh', [nut('Chọn kỹ năng', () => go('hoc'))]],
    ['App giúp được gì', 'Học xong không quên', 'Từ đã học được hẹn ngày ôn lại: nhớ tốt thì lâu mới gặp, hay quên thì gặp thường hơn. Ôn vài phút mỗi ngày là đủ.', 'tham-tu', [nut('Ôn thẻ', () => go('on-tap'))]],
    !window.WEB && ['App giúp được gì', 'Có gia sư trò chuyện và sửa câu', 'Tập nói theo tình huống, hỏi chỗ chưa hiểu bằng tiếng Việt, gửi đoạn viết để gia sư sửa lỗi và giải thích.', 'thay', [nut('Vào phòng gia sư', () => go('gia-su'))]]
  ].filter(Boolean);
  trang %= ds.length;
  const the = ([nho, t, p, ng, nuts, them], i) => h('div.gt-t', { 'aria-label': `${i + 1} / ${ds.length}`, role: 'group' }, h('div', 0, h('p.mute', 0, nho), h('h2', 0, t), h('p', 0, p), them, h('div.row', 0, nuts)), ngong(ng, i % 2 ? 'vui' : ''));
  const lap = the(ds[0], 0); lap.inert = true; lap.setAttribute('aria-hidden', 'true'); // bản sao trang đầu để lướt vòng không giật
  const bang = h('div.gt-ds', { tabindex: 0, role: 'region', 'aria-label': 'Tuần này và giới thiệu app' }, ds.map(the), lap), cham = ds.map((d, i) => h('button', { type: 'button', 'aria-label': `Trang ${i + 1}: ${d[1]}`, onclick: () => luot(i) }));
  const em = matchMedia('(prefers-reduced-motion:reduce)').matches, luot = n => bang.scrollTo({ left: n * bang.clientWidth, behavior: em ? 'auto' : 'smooth' });
  const danh = () => cham.forEach((x, i) => x.setAttribute('aria-current', i === trang));
  let nghi = 0; const o = () => Math.round(bang.scrollLeft / (bang.clientWidth || 1));
  bang.onscroll = () => { const n = o(); trang = n % ds.length; danh(); clearTimeout(nghi); nghi = setTimeout(() => { if (o() === ds.length) bang.scrollTo({ left: 0, behavior: 'instant' }); }, 160); };
  const box = h('div.gt', 0, bang, h('div.gt-n', 0, h('button.btn.sm', { type: 'button', 'aria-label': 'Trang trước', onclick: () => luot(trang ? trang - 1 : ds.length - 1) }, '‹'), h('div.gt-c', 0, cham), h('button.btn.sm', { type: 'button', 'aria-label': 'Trang sau', onclick: () => luot(trang + 1) }, '›')));
  danh(); const ve = trang; requestAnimationFrame(() => bang.scrollTo({ left: ve * bang.clientWidth, behavior: 'instant' }));
  clearInterval(quay); if (!em) quay = setInterval(() => { if (!box.isConnected) return clearInterval(quay); if (!box.matches(':hover') && !box.contains(document.activeElement) && !document.hidden) luot(trang + 1); }, 5000);
  return box;
}
let khungGs = null;
function moGiaSu(mo = !khungGs) { // khung chat nhỏ góc phải, dùng chung hội thoại với tab Hỏi đáp
  const b = $('hoi-gs'); khungGs?.remove(); khungGs = null; b?.setAttribute('aria-expanded', String(mo)); if (!mo) return;
  aiTab = 'ask';
  if (!ask.log.children.length) ask.log.append(h('div.empty.stack', 0, h('p.mute', 0, EMPTY.ask), h('div.chips', 0, ASKS.slice(0, 3).map(q => h('button', { type: 'button', onclick: () => chatAsk.send(q) }, q)))));
  khungGs = h('section', { id: 'gs-nho', role: 'dialog', 'aria-label': 'Hỏi gia sư', onkeydown: e => { if (e.key === 'Escape') { e.stopPropagation(); moGiaSu(false); b.focus(); } } },
    h('header', 0, ngong('thay', 'vui'), h('b.grow', 0, 'Hỏi gia sư'), h('button', { type: 'button', 'aria-label': 'Mở trang gia sư', title: 'Mở trang gia sư', onclick: () => go('gia-su') }, icon('M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7')), h('button', { type: 'button', 'aria-label': 'Đóng', title: 'Đóng', onclick: () => { moGiaSu(false); b.focus(); } }, icon('M6 6l12 12M18 6L6 18'))),
    h('div.gs-than', 0, ask.log), composer('Nhập câu hỏi', q => chatAsk.send(q), 'vi'));
  document.body.append(khungGs); $('ci').focus(); ask.log.lastElementChild?.scrollIntoView({ block: 'nearest' });
}
function nutGiaSu() { // nút nổi góc phải, có ở mọi trang trừ trang gia sư
  if (window.WEB || $('hoi-gs')) return;
  const b = h('button', { type: 'button', id: 'hoi-gs', 'aria-label': 'Hỏi gia sư', 'aria-expanded': 'false', onclick: () => moGiaSu() }, ngong('thay'), h('span', 0, 'Hỏi gia sư'));
  const an = () => { b.hidden = ['#gia-su', '#ai', '#hoi', '#noi'].includes(location.hash); if (b.hidden && khungGs) { khungGs.remove(); khungGs = null; } };
  window.addEventListener('hashchange', an, true); an(); document.body.append(b);
}
const LABEL = { review: 'Ôn từ', d: 'Bài mới', x: 'Bài nền', n: 'Luyện nghe', ai: 'Luyện nói' };
let pickerOpen = false;
const chonBan = () => h('div.cb-grid', { role: 'group', 'aria-label': 'Bạn đồng hành' }, [...Object.entries(DAN), ['auto', 'Ngẫu nhiên']].map(([id, name]) => h('button' + (fav === id ? '.on' : ''), { type: 'button', 'aria-pressed': String(fav === id), onclick: () => { setFav(id); snd('pop'); route(); } }, id === 'auto' ? h('span.cb-rand', 0, '🎲') : h('div.cb-ico', 0, ngong(id, fav === id ? 'vui' : '')), h('span', 0, name))));
SKIN.chonBan = chonBan; SKIN.ten = ten;

function home() {
  const n = S.days[today()] || 0, hr = new Date().getHours(), ps = plan(), left = ps.filter(p => !p.done), w = nowWeek(), wn = w.ids.filter(coreDone).length, days = streak(S.days, today()), first = left[0];
  const part = hr >= 5 && hr < 12 ? 'sang' : hr >= 12 && hr < 18 ? 'chieu' : 'toi';
  const heroName = DAN[fav] || 'Ngẫu nhiên';
  const hello = hr < 5 ? 'Khuya rồi, học nhẹ rồi nghỉ nhé' + chao() : hr < 11 ? 'Chào buổi sáng' + chao() : hr < 18 ? 'Chào buổi chiều' + chao() : 'Chào buổi tối' + chao();
  const line = !left.length ? 'Hoàn thành hết mục tiêu hôm nay rồi! Quá đỉnh.' : left.length === ps.length ? `Hôm nay có ${ps.length} nhiệm vụ ngắn. Bắt đầu từ phần đầu nhé.` : `Còn ${left.length} nhiệm vụ nữa là hoàn thành. Tiếp tục nào!`;
  const palBtn = h('button.big', {
    type: 'button', 'aria-label': 'Chọc đàn ngỗng',
    onclick: e => {
      poke = (poke + 1 + (Math.random() * 3 | 0)) % POKE.length;
      e.currentTarget.closest('.chao').querySelector('.loi p').textContent = xung(POKE[poke][2]);
      snd('pop');
    }
  }, h('img', { src: window.WEB?.anh || 'khoang-ve.webp', alt: '', width: 1920, height: 1080 }));

  const picker = pickerOpen && h('div.chon-ban', 0, h('div.cb-head', 0, h('b', 0, 'Chọn bạn đồng hành'), h('button.btn.sm', { type: 'button', onclick: () => { pickerOpen = false; route(); } }, 'Đóng')), chonBan());

  return [
    h(`section.band.head.chao.${part}`, 0, taiKhoan('.tk-mb'), h('div.canh', 0, palBtn,
        h('div.loi', 0, h('div', 0, h('h1', 0, hello), h('p', 0, xung(line))),
          h('div.row', 0,
            first ? h('button.btn.main.to', { type: 'button', onclick: first.go }, 'Học ngay', h('small', 0, first.t)) : btn('Học thêm', () => go('hoc'), '.main'),
            h('button.btn.sm.btn-ban', { type: 'button', onclick: () => { pickerOpen = !pickerOpen; snd('pop'); route(); } }, `Đội hình: ${heroName}`)
          )),
        h('div.so', 0,
          h('div', 0, h('b', 0, days), 'ngày liền'),
          h('div', 0, h('b', 0, `${n}/${S.goal}`), 'điểm hôm nay'),
          h('div.track', { css: '--c:#22c55e' }, h('i', { css: `width:${Math.min(100, 100 * n / S.goal)}%` })),
          h('a', { href: '#toi' }, 'Xem tiến độ'))),
      picker),
    window.WEB && !S.xung && h('section.band.alt', 0, h('div.week.row', { css: 'margin:0' }, h('p.grow', 0, h('b', 0, 'Giới tính của bạn')), GIOI.map(([k, t]) => btn(t, () => doi('xung', k), '.sm')))),
    h('section.band', 0, h('h2', 0, 'Nhiệm vụ hôm nay'),
      h('div.viec', 0, ps.map((p, i) => h('button' + (p.done ? '.done' : p === first ? '.now' : ''), { type: 'button', css: `--c:var(${p.c});--i:${i}`, onclick: p.go }, ngong(NGONG[p.k]), h('span', 0, h('small', 0, LABEL[p.k]), h('b', 0, p.t), h('span.mute', 0, p.d)), h('em', 0, p.done ? 'Xong' : p === first ? 'Học tiếp' : 'Mở')))),
      !S.level && h('div.week.row', 0, h('div.nho', 0, ngong('tham-tu')), h('div.grow', 0, h('h3', 0, 'Chưa biết mình ở trình độ nào?'), h('p.mute', 0, '20 câu, khoảng 4 phút, app sẽ chọn bài vừa sức.')), btn('Kiểm tra trình độ', start.test, '.main'))),
    h('section.band.alt', 0, gioiThieu(w, wn)),
    h('section.band', 0, h('div.week.row', { css: 'margin:0' }, h('div.nho', 0, ngong('doc-sach', 'vui')), h('div.grow', 0, h('h2', 0, 'Luyện thi'), h('p.mute', 0, 'Đề theo lớp 1 đến 12, thi vào lớp 10 và tốt nghiệp THPT, có giờ và chấm điểm.')), btn('Chọn đề', () => go('thi'), '.main'))),
    gameBand()
  ];
}
})();
