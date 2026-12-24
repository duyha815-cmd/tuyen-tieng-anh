// Hình minh họa có chuyển động cho từ vựng: nhân vật tự vẽ + đồ vật. Nạp sau core.js, trước fx.js.
// Mỗi dòng ART: từ=hình chính [hình phụ] [hình phụ]/chuyển động. Hình là emoji hoặc nhân vật "nét-mặt.cử-chỉ".
const ART_TEXT = `
name=📛;live=🏠 🌳;job=💼;hobby=🎨 📷;language=happy.wave 🗣️;country=🗺️ 📍;parents=👨‍👩‍👧;brother=👦;sister=👧;husband=🤵 💍;wife=👰 💍;friend=🧑‍🤝‍🧑;grandmother=👵 📖
meet=laugh.wave 🤝;from=🗺️ 📍/drop;age=🎂 🔢;single=happy.shrug 💍;relative=👨‍👩‍👧 👵 👴;neighbor=🏠 👋 🏡;together=happy.wave 🧑‍🤝‍🧑
today=📅 👇/drop;tomorrow=📅 ⏩/slide;yesterday=📅 ⏪/back;early=🌅 ⏰;late=shock.cover ⏰/shake;always=♾️/slide;usually=📆 ✅ ✅;sometimes=📆 ✅ ❔;never=🙅 🚫;weekend=🏖️ 📅
breakfast=🍳 ☕;rice=🍚;chicken=🍗;beef=🥩;vegetable=🥦 🥕;fruit=🍎 🍌 🍇;hungry=sad.hold 🍽️;thirsty=sad.hold 🥤;sweet=🍬 🍯;spicy=🌶️ 🔥/shake
room=🛋️ 🪴;kitchen=🍳 🔪;bathroom=🛁 🚿;bed=🛏️;door=🚪;window=🪟 🌤️;key=🔑/swing;floor=🏢 🔢;fridge=🧊 🥛;rent=🏠 💵 🔑
go=🚶 ➡️/slide;get=happy.hold 🎁/drop;make=🛠️ ✨/swing;take=happy.hold 📦;want=happy.hold 🌟;need=think.shrug ❗;know=happy.point 💡;think=think.think 💭;say=happy.wave 💬;give=happy.point 🎁/slide;wait=⏳ 🪑;help=🤝 🆘
buy=🛒 💵;pay=💳 🧾;find=🔍 ✨;use=📱 👆;call=📞/shake;start=🏁 🟢;finish=🏁 ✅/swing;sleep=sleepy.down 💤;big=🐘/grow;small=🐜/shrink;new=👟 ✨;cheap=🏷️ 👍;expensive=💎 💸;easy=cool.shrug 👌;difficult=sad.cover 🧩;busy=shock.cover 📞 📧/shake;tired=sleepy.down 😩;ready=happy.up ✅
weather=🌤️ 🌧️;hot=🥵 ☀️;cold=🥶 ❄️;rain=🌧️ ☔;sunny=☀️ 😎/spin;cloudy=☁️ ⛅/slide;wind=💨 🍃/slide;umbrella=☂️/swing;season=🌸 🍁 ❄️;wet=💦 👕
bus=🚌/ride;train=🚆/ride;motorbike=🛵/ride;drive=🚗 🛣️/ride;walk=🚶 👣/ride;station=🚉 🚆;ticket=🎫;airport=✈️ 🛫;traffic=🚦 🚗;arrive=🚆 📍/slide
shirt=👕;shoes=👟;wear=happy.down 👕;size=👕 📏;color=🌈 🎨;price=🏷️ 💵;sale=🛍️ 🏷️/shake;store=🏪;try on=happy.up 👗 🪞;change=🔄 💵/spin
head=🙂 👆;hand=✋/swing;eye=👁️;stomach=sad.hold 🤕;sick=🤢;doctor=🧑‍⚕️ 🩺;medicine=💊 💧;fever=🤒 🌡️;healthy=strong.strong 🥦;rest=sleepy.down 🛋️
excited=laugh.up 🎉;nervous=shock.cover 💦/shake;bored=flat.think 💤;angry=angry.strong 💢/shake;surprised=shock.up ❗;proud=cool.strong 🏅;lonely=sad.down 🌧️;worried=sad.cover 💭;disappointed=sad.down 💔;relaxed=laugh.down 🌴
friendly=laugh.wave 💛;shy=shy.cover 🌸;funny=laugh.hold 😂;lazy=sleepy.down 🦥;hard-working=strong.strong 📚;honest=happy.hold 💙;patient=laugh.hold ⏳;confident=cool.strong ✨;polite=🙇 🙏;serious=flat.down 📋
menu=📋 🍜;order=🍜 📝;bill=🧾 💵;taste=👅 🍜;boil=🍲 ♨️/shake;fry=🍳 🔥/shake;fresh=🥬 💧;salty=🧂 🍟;snack=🍿;takeaway=🥡 🛍️
left=⬅️/back;right=➡️/slide;straight=⬆️/up;corner=↩️ 🏢;across from=🏪 ↔️ 🏦;next to=🏪 🏦;crowded=👥 👥 👥/shake;quiet=🤫 🌙;bridge=🌉;lost=shock.shrug 🗺️
trip=🧳 🚌/ride;flight=✈️ ☁️/ride;book=📅 🏨 ✅;luggage=🧳/ride;passport=🛂 ✈️;abroad=🌏 ✈️;beach=🏖️ 🌊;local=📍 🏘️;check in=🏨 🔑;sightseeing=happy.point 📸 🗼
movie=🎬 🍿;episode=📺 ▶️;band=🎸 🥁;lyrics=🎵 📝;novel=📖;character=🦸 📖;boring=flat.think 🥱;hang out=laugh.wave 🧋;funny video=📱 😂;recommend=happy.point 👍
exercise=🤸 💪;gym=🏋️;team=👕 👥 ⚽;match=⚽ 🥅;win=laugh.up 🏆;lose=sad.down ⚽;score=🔢 ⚽/drop;run=🏃 💨/ride;strong=strong.strong 💪;practice=🎯 🔁
screen=🖥️;battery=🔋;charge=🔌 🔋;password=🔒 🔑;download=📥/drop;upload=📤/up;search=🔍/swing;link=🔗;comment=💬 📱;update=🔄 📱/spin
colleague=🧑‍💼 👩‍💼;boss=👔 👑;meeting=👥 📊;report=📊 📄;deadline=⏰ 🔥/shake;file=📁 📄;print=🖨️ 📄;shift=🕗 🔁;salary=💰 📅;day off=🏝️ 😌
delivery=🚚 📦/ride;shipping fee=🚚 💵;discount=🏷️ ⬇️;voucher=🎟️ ✂️;cart=🛒/ride;in stock=📦 ✅;out of stock=📭 ❌;package=📦/drop;return=📦 ↩️/back;review=⭐ 💬
customer=happy.wave 🛍️;complain=angry.point 📢;apologize=🙇 💦;refund=💵 ↩️/back;damaged=📦 💔/shake;missing=❓ 📦;solve=🧩 💡;reply=💬 ↩️;receipt=🧾;satisfied=laugh.hold ⭐
cash=💵;save=🐷 🪙/drop;spend=💸/up;borrow=happy.hold 💵 🙏;lend=happy.point 💵;owe=sad.shrug 🧾 💵;afford=cool.shrug 💳 ✅;budget=📊 💰;broke=sad.shrug 👛 💸;worth=💎 ⚖️
wake up=laugh.up ⏰;turn on=💡 🟢;turn off=🌙 🔌;pick up=🚗 🙋;look for=🔦 👀/swing;find out=🔎 💡;give up=sad.down 🏳️;come back=🏠 ↩️/back;put on=🧥 👢;get along with=laugh.wave 💛
learn=happy.hold 📚;practise speaking=happy.wave 🎤;mistake=shock.cover ❌;improve=📈 ⭐/up;remember=happy.point 🧠;forget=shock.shrug 🧠 ❓;meaning=📖 💡;pronounce=👄 🔊;fluent=cool.wave 💬 🌊;habit=📆 🔁
career=💼 🪜;experience=🧠 🎒;skill=🛠️ ⭐;apply for=📄 🙋;interview=🎤 💼;hire=🤝 💼;promotion=📈 👔/up;quit=🚪 👋;responsible for=strong.strong 📋;achieve=laugh.up 🏔️ 🚩
attach=📎 📧/swing;schedule=📅 🕒;confirm=✅ 📩;postpone=📅 ⏭️/slide;suggest=happy.point 💡;agree=laugh.point 👍;regarding=📧 📌;follow up=📧 🔔;available=happy.wave 🟢;clarify=🔍 💬
warehouse=🏭 📦;inventory=📦 📋;supplier=🚚 🤝;profit=💰 📈/up;revenue=💵 📊;policy=📜 ✅;track=📦 📍;cancel=❌ 📦/shake;process=⚙️ ➡️/spin;seller=happy.point 🏪
brand=®️ 👟;audience=👥 👏;advertise=📣 🛍️/shake;trend=📈 🔥/up;increase=📈/up;decrease=📉/drop;target=🎯/drop;launch=🚀 💨/up;attract=🧲 👥;compare=⚖️ 🍎 🍊/swing
opinion=think.think 💬;in my view=happy.think 👀;prefer=happy.hold ☕ 🍵;believe=happy.hold 🌟;doubt=think.think ❓;reason=❓ ➡️ 💡;disagree=angry.shrug 👎;advantage=➕ 🏆;depend on=⚖️ ☔ ☀️/swing;make sense=laugh.point 🧩
however=🔀 ☝️;although=🌧️ 🏃;because of=⬅️ ❓ 💡;instead of=🔁 ☕ 🍵;unless=⚠️ 🔒;besides=➕ ➕;as soon as=⚡ ⏱️/shake;otherwise=🔀 ⚠️;for example=☝️ 📝;at least=🔢 ⬆️
figure out=laugh.point 🧩 💡;run out of=🧻 ❌;put off=sleepy.down 📅 ⏭️;look forward to=laugh.hold 📅 🎉;deal with=strong.strong 🧯;show up=happy.wave 🚪;break down=🚗 🔧 💨/shake;catch up=🏃 💨 ☕/ride;end up=🛣️ 📍;get over=happy.strong 🌈
trust=🤝 💙;argue=angry.point 💢 💬/shake;break up=💔 👋/shake;crush=shy.cover 😍;date=🌹 🍽️;support=happy.point 🤗;respect=🙇 ⭐;promise=🤞 💙;miss=sad.hold 💭 ❤️;jealous=angry.cover 💚
news=📰 📺;government=🏛️ 🚩;law=⚖️ 📜/swing;economy=🏦 📈;population=👥 🌏;community=🏘️ 👥;accident=🚗 💥 🚑/shake;recent=🕒 🆕;according to=📰 👉;affect=🌊 🏠
environment=🌳 🌍;pollution=🏭 💨 😷;waste=🗑️ 🍔;recycle=♻️/spin;climate=🌍 🌡️;flood=🌊 🏠/shake;nature=🌿 🏔️;reduce=⬇️ ♻️/drop;energy=⚡ 🔋;wildlife=🦁 🐘
stress=angry.cover 🌪️;burned out=sleepy.down 🔥 🔋;take a break=laugh.hold ☕;mood=🎭 🌈/swing;focus=flat.point 🎯;overthink=think.cover 💭 💭;calm down=laugh.down 🧘;balance=⚖️ 🧘/swing;motivation=strong.up 🔥;grateful=shy.hold 🙏
a piece of cake=🍰 😎;once in a blue moon=🌕 💙;under the weather=🤒 🌧️;break the ice=🧊 🔨/shake;hit the sack=sleepy.down 🛏️;cost an arm and a leg=💸 💪 🦵;on the same page=📄 🤝;call it a day=🌇 👋;better late than never=🐢 🏁/ride;speak of the devil=😈 💬
gonna=happy.point ⏭️;wanna=laugh.hold 🌟;kinda=think.shrug 🤏;no worries=laugh.wave 👌;my bad=shy.cover 🙏;awesome=laugh.up 🤩;literally=shock.up ‼️;hold on=flat.point ✋ ⏱️;I'm down=cool.up 🙌;give me a hand=happy.shrug 🤲
make a decision=think.think ↔️ ✅;make friends=laugh.wave 🤝;make sure=flat.point ✅ 🔍;do the dishes=🧽 🍽️/swing;do your best=strong.strong 🔥;have a look=happy.point 👀;have trouble=sad.shrug ⚠️;take care of=happy.hold 🪴 💧;take a photo=happy.hold 📸;take it easy=cool.down 🍹
coffee=☕;water=💧;dog=🐕;cat=🐈;book (n)=📕;phone=📱;car=🚗/ride;egg=🥚;milk=🥛;tea=🍵;bread=🍞;fish=🐟;school=🏫;music=🎵 🎧;house=🏠;home=🏠 ❤️;family=👨‍👩‍👧;baby=👶;child=🧒;man=👨;woman=👩;people=👥;money=💵;time=🕒;day=☀️;night=🌙;morning=🌅;evening=🌇;year=📅;clock=🕰️;hello=happy.wave 👋;goodbye=🙋 👋;thank=shy.hold 🙏;sorry=shy.cover 💦;love=❤️;like=👍;happy=laugh.up;sad=sad.down 💧;eat=😋 🍽️;drink=🥤;cook=🧑‍🍳 🍲;read=🤓 📖;write=✍️ 📝;listen=👂 🎧;speak=happy.wave 💬;see=👀;look=👀;watch=⌚ 📺;play=🎮;swim=🏊 🌊;fly=🦅/ride;dance=💃;sing=🎤 🎶;open=📂;close=📕;teacher=🧑‍🏫;student=🧑‍🎓;police=👮;farmer=🧑‍🌾;hospital=🏥;bank=🏦;hotel=🏨;restaurant=🍽️ 🏠;park=🌳 🌷;city=🏙️;road=🛣️;river=🏞️;sea=🌊;mountain=⛰️;tree=🌳;flower=🌸;sun=☀️/spin;moon=🌙;star=⭐;sky=🌌;snow=❄️/spin;fire=🔥;bird=🐦;horse=🐎/ride;cow=🐄;pig=🐖;duck=🦆;bear=🐻;lion=🦁;monkey=🐒;elephant=🐘;mouse=🐁;snake=🐍;apple=🍎;banana=🍌;orange=🍊;grape=🍇;lemon=🍋;strawberry=🍓;tomato=🍅;potato=🥔;carrot=🥕;onion=🧅;cheese=🧀;butter=🧈;cake=🎂;pizza=🍕;sandwich=🥪;soup=🍲;salad=🥗;meat=🥩;sugar=🍬;salt=🧂;ice cream=🍦;chocolate=🍫;cup=☕;glass=🥛;bottle=🍾;knife=🔪;spoon=🥄;chair=🪑;table=🍽️;lamp=💡;mirror=🪞;box=📦;bag=👜;hat=🎩;dress=👗;coat=🧥;glasses=👓;ring=💍;watch (n)=⌚;pen=🖊️;pencil=✏️;paper=📄;letter=✉️;email=📧;computer=💻;camera=📷;radio=📻;television=📺;television show=📺;game=🎮;ball=⚽;football=⚽;basketball=🏀;tennis=🎾;guitar=🎸;piano=🎹;gift=🎁;party=🎉;birthday=🎂;king=🤴 👑;queen=👸 👑;ship=🚢/ride;boat=⛵/ride;plane=✈️/ride;airplane=✈️/ride;bicycle=🚲/ride;bike=🚲/ride;taxi=🚕/ride;truck=🚚/ride;world=🌍;map=🗺️;flag=🚩;face=🙂;ear=👂;nose=👃;mouth=👄;tooth=🦷;leg=🦵;foot=🦶;arm=💪;heart=❤️;brain=🧠;hair=💇;idea=💡;question=❓;answer=💬 ✅;number=🔢;black=⚫;white=⚪;red=🔴;blue=🔵;green=🟢;yellow=🟡;brown=🟤;purple=🟣`;
const ART = new Map(ART_TEXT.trim().split(/[;\n]/).map(x => { const i = x.indexOf('='), [pics, move] = x.slice(i + 1).split('/'); return [x.slice(0, i).toLowerCase(), { pics: pics.split(' '), move }]; }));
const svg = s => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild; }; // chỉ nhận chuỗi viết sẵn trong file này
const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

// ===== Nhân vật ===== who 0-3, nét mặt và cử chỉ theo tên
const CAST = [
  { skin: '#ffcf9f', hair: '#33254f', top: '#19a7e0', back: '', cut: 'M31 45C27 20 42 7 61 7c20 0 33 13 28 38-6-2-9-8-10-15-13 6-30 5-38 0-2 6-5 11-10 15z' },
  { skin: '#f6b98c', hair: '#7a2f1d', top: '#ff7a59', back: 'M27 46C27 20 40 7 60 7s33 13 33 39v36c0 9-13 9-15 1H42c-2 8-15 8-15-1z', cut: 'M32 44c0-20 12-29 28-29 17 0 27 10 28 28-16 0-28-6-33-15-4 9-12 14-23 16z' },
  { skin: '#a96a42', hair: '#1d1730', top: '#ffc61a', back: 'M46 11a14 12 0 1 1 28 0z', cut: 'M31 42c-1-22 12-32 29-32s30 10 29 32c-8-1-13-9-15-16-10 4-20 4-28 0-2 7-7 15-15 16z' },
  { skin: '#ffd9b5', hair: '#e8912d', top: '#8a5cf0', back: '', cut: 'M29 40c-6-8 0-16 6-17 1-9 11-13 17-9 5-8 17-7 20 0 8-3 15 4 14 11 7 2 9 10 4 16-6-1-9-5-11-10-13 5-28 5-39-1-2 5-6 9-11 10z' }];
const FACE = {
  happy: ['o', 'M50 58q10 10 20 0'], laugh: ['u', '', 'M48 56h24q-1 14-12 14T48 56z'], sad: ['o', 'M51 63q9-8 18 0', '', 'M43 36l10-4M77 36l-10-4', 1], angry: ['o', 'M51 63q9-7 18 0', '', 'M43 33l11 6M77 33l-11 6'],
  shock: ['O', '', 'M60 56a6 7 0 1 0 .1 0z', 'M44 31q5-4 10-1M76 31q-5-4-10-1'], think: ['p', 'M54 60q6-3 13 1', '', 'M44 35h10M66 31l10 2'], shy: ['u', 'M54 58q6 5 12 0'], sleepy: ['-', 'M55 60h10'], flat: ['o', 'M52 60h16', '', 'M44 36h10M66 36h10'], cool: ['s', 'M50 58q12 8 19-2'], strong: ['o', 'M50 57q10 11 20 0', '', 'M44 34l10 3M76 34l-10 3'],
};
const EYE = { o: '<g class="ey"><circle cx="49" cy="46" r="4.600"/><circle cx="71" cy="46" r="4.600"/><g fill="#fff"><circle cx="50.500" cy="44" r="1.600"/><circle cx="72.500" cy="44" r="1.600"/></g></g>', p: '<circle cx="52" cy="43" r="4.600"/><circle cx="74" cy="43" r="4.600"/>', u: '<path d="M43 47q6-8 12 0M65 47q6-8 12 0" class="ln"/>', '-': '<path d="M43 46q6 5 12 0M65 46q6 5 12 0" class="ln"/>', O: '<g fill="#fff"><circle cx="49" cy="45" r="8"/><circle cx="71" cy="45" r="8"/></g><circle cx="49" cy="45" r="3"/><circle cx="71" cy="45" r="3"/>', s: '<path d="M38 39h44l-2 9q-1 6-8 6t-9-9h-6q-2 9-9 9t-8-6z"/><path d="M44 42l5 0-4 7zM67 42h5l-4 7z" fill="#fff" opacity=".35"/>' };
const POSE = { down: [[30, 98, 25, 118], [90, 98, 95, 118]], up: [[31, 99, 13, 64], [89, 99, 107, 64]], wave: [[30, 98, 25, 118], [89, 99, 107, 66]], think: [[30, 98, 25, 118], [90, 104, 71, 78]], shrug: [[31, 100, 9, 88], [89, 100, 111, 88]], point: [[30, 98, 25, 118], [89, 101, 113, 86]], hold: [[30, 101, 51, 107], [90, 101, 69, 107]], cover: [[30, 101, 36, 66], [90, 101, 84, 66]], strong: [[29, 99, 10, 92, 16, 68], [91, 99, 110, 92, 104, 68]] };
function person(spec = 'happy.down', who = 0) {
  const [m, p = 'down', own] = spec.split('.'), c = CAST[(own ?? who) % 4], [eye, line, fill, brow, tear] = FACE[m];
  const arm = (a, i) => { const x = a.at(-2), y = a.at(-1), d = 'M' + a.join(' '); return `<g class="arm a${i}"><path d="${d}" fill="none" stroke="${c.top}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#000" stroke-opacity=".1" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="8.500" fill="${c.skin}"/></g>`; };
  const arms = POSE[p].map(arm).join('');
  return svg(`<svg class="per ${m} ${p}" viewBox="0 0 120 120" aria-hidden="true"><g class="who"><path d="M22 121c0-27 14-39 38-39s38 12 38 39z" fill="${c.top}"/><path d="M50 70h20v14q-10 9-20 0z" fill="${c.skin}"/><path d="M50 74q10 7 20 0v5q-10 8-20 0z" fill="#000" opacity=".12"/>
<g class="hd"><path d="${c.back}" fill="${c.hair}"/><circle cx="33" cy="48" r="6" fill="${c.skin}"/><circle cx="87" cy="48" r="6" fill="${c.skin}"/><rect x="33" y="14" width="54" height="62" rx="27" fill="${c.skin}"/><path d="${c.cut}" fill="${c.hair}"/>
<g fill="#ff6f61" opacity="${m === 'shy' || m === 'angry' ? .6 : .28}"><circle cx="41" cy="57" r="5"/><circle cx="79" cy="57" r="5"/></g><g fill="#241a3a">${EYE[eye]}${fill ? `<path d="${fill}" fill="#7d1f2d"/>` : ''}<path d="${line || 'M0 0'}" class="ln"/><path d="${brow || 'M0 0'}" class="ln"/></g>${tear ? '<path class="tear" d="M43 54q-5 7 0 9 5-2 0-9z" fill="#4db8ff"/>' : ''}</g>${arms}</g></svg>`);
}

// ===== Cảnh minh họa =====
const TINT = ['#d9f2ff', '#ffe8cc', '#e4f7d9', '#ffe0ea', '#ece2ff', '#fff3bf'];
function artOf(w) { // từ có hình riêng, hình soạn kèm bài, hoặc mượn hình của từ nằm trong cụm
  const k = w.w.toLowerCase(); if (ART.has(k)) return ART.get(k); if (w.art) return { pics: w.art.split(' ') };
  const ps = k.replace(/[^a-z' -]/g, '').split(' ').filter(x => x.length > 2), at = ps.length > 1 && ps.sort((a, b) => b.length - a.length).find(x => ART.has(x)); return at ? ART.get(at) : null;
}
function pict(w, cls = '') {
  const a = artOf(w), n = hash(w.w), pics = a?.pics || [['happy.wave', 'think.think', 'laugh.point', 'happy.hold'][n % 4], '💬'];
  return h('span.art' + cls + (a?.move ? '.m-' + a.move : '') + (pics.length > 1 ? '.many' : ''), { 'aria-hidden': 'true', css: `--tint:${TINT[n % 6]}` }, pics.map((p, i) => p[0] === '#' ? h('span.txt.p' + i + (p.length > 4 ? '.dai' : ''), 0, p.slice(1)) : h('span.p' + i, 0, /^[a-z]+\./.test(p) ? person(p, n >>> 3) : p)));
}
// Tự kiểm: mọi từ trong giáo trình có hình riêng, mọi nhân vật gọi tên đúng
for (const t of VOCAB) for (const w of t.words) if (!ART.has(w.w.toLowerCase())) console.error('LỖI art, thiếu hình:', w.w);
for (const [k, a] of ART) for (const p of a.pics) if (/^[a-z.]+$/.test(p) && !(FACE[p.split('.')[0]] && POSE[p.split('.')[1]])) console.error('LỖI art, sai nhân vật:', k, p);
