// Hình cho kho từ B1, B2. Cú pháp như art-kho.js; từ cùng gốc dùng chung hình.
const KHO2_TEXT = `
affection=🤗 💗;army=🪖 🪖 🚩;attachment=📎 ✉️;authority=👮 🏛️;bandage=🩹 🦵;basement=🏠 🪜;bitter=☕ 😖;boxing,boxer=🥊;canal=🛶 🏙️;canned=🥫;capable=💪 ✅;charity=🤲 🪙
companion=🐕 🧑;complement=🍷 🧀;concerned=😟 💭;county=🗺️ 📍;counter=🏪 🧾;damage=🚗 💥;customs=🛂 🧳;directly=➡️ 🎯;dusty=🧹 💨;economic,economical,economist=💹 🏦;evenly=🍕 ⚖️;fasten=🧷 🔗
favorable=👍 🌤️;fallen=🍂 ⬇️/drop;finding=🔍 📄;fitness=🏋️ 💪;formal=🤵 🎩;former=⏪ 👤;freezer=🧊 🍦;goods=📦 🏪;hammer=🔨/shake;handy=🧰 👌;hardship=🌧️ 🪨;harness=🐎 🪢
haven=⛵ 🏝️;hearty=😄 ❤️;heater=♨️ 🏠;humanity=🌍 🤝;jumper=🧥 🧶;killing=🚓 ⚠️;kitten=🐱 🍼;lasting=⏳ 🪨;lately=📅 ⏪;leading=🥇 🚩;legal,lawful=⚖️ ✅;lessen=📉 🤏
lighter=🔥 🤏;lightly=🪶 👌;lighten=💡 ⬆️;likeness=🖼️ 🧑;literary=📚 🖋️;liver=🍖 🩺;loss=📉 💸;majority=👥 👥 👤;management=👔 📋;marked=✔️ 📄;mayor=🏛️ 🎖️;mission=🚀 🎯
minor=🧒 🤏;minus=➖ 🔢;moral=⚖️ 😇;moss=🪨 🌿;novelist=📚 ✍️;opening=🚪 🎉;operation=🏥 🩺;outer=🌕 ⭕;outward=⬅️ 🏠;packing=🧳 👕;parking=🅿️ 🚗;partial=🌗
passion=❤️ 🔥;passive=😐 🛋️;penny=🪙 #1p;performer=🤹 🎭;practical=🛠️ 👌;praise=👏 🌟;prayer=🙏 🕯️;presentation=🧑‍🏫 📊;productive=✅ ✅ ⚡;ration=🍞 📏;resist=✋ 🍩;sandal=👡
saucer=☕ 🍽️;selfish=🍫 🙅;setting=⚙️ 🎬;sheer=💯 🏔️;shortage=📦 📉;shortly=⏱️ ➡️;sickness=🤒 🛏️;signal=🚦 📶;status=📊 👤;stressful=😰 📚;strategic=♟️ 🎯;summarize=📚 ➡️ 📄
teller=🏦 🧑‍💼;tension=😬 ⚡;terrific=🤩 👍;timely=⏰ 👌;tourism=📸 🗼;turning=↪️ 🚗;wither=🥀 ☀️;working=🧑‍💻 💼;coastal=🏖️ 🌊;commonly=👥 🔁;closely=👀 🔍;current=🌊 ➡️/slide
existing=🌍 📍;friendliness=😊 👋;grouping=👥 ⭕;illegally=🚫 💼;largely=🥧 📊;including=📦 ➕;invasion=⚔️ 🏰;membership=📇 👥;nationalist=🚩 ✊;orderly=🗂️ ✨;organization,organizer=🏢 👥;pollutant=🏭 💨
reduction=📉 🏷️;storage=📦 🗄️;relatively=⚖️ 👌;researcher=👩‍🔬 📚;socially,socialize=🥂 👥;worthy=🏅 👍;ally=🤝 🛡️;barren=🏜️ 🥀;bearing=🧭 ⚙️;billion=🔢 #10⁹;bookish=🤓 📚;bossy=😤 👉
catchy=🎵 🎣;copper=🟠 🪙;costly=💎 💸;concerning=😟 📄;cursor=🖱️ ➡️;dated=📅 👴;dearly=💕 💸;donation=🪙 🤲;exception=🍎 🍎 🍌;factor=🧩 🔢;fatal=☠️ ⚠️;fearsome=🐉 😨
filial=👦 👴;fixed=📌 🔒;habitant=🏡 👤;hospitality=🍵 🤗;hospitalize=🏥 🛏️;humanist=📜 🧑;humanize=🤖 ❤️;laser=🔴 ➡️;landing=🛬;lower=⬇️ 📉;linen=🛏️ 🌾;liner=🛳️/ride
literal=📖 🔤;mansion=🏰 🌳;marketing=📣 📊;means=🛠️ ➡️;mighty=💪 🏔️;moody=😊 😠;moving,mover=🚚 📦/ride;mobility=🦽 🚶;needy=🥣 🤲;neighboring=🏠 🏠;openly=🗣️ 👐;outing=🧺 🌳
overly=‼️ 📈;packed=🚇 👥;pastor=⛪ 📖;payment=💳 🧾;pension=👴 💵;petty=🤏 🙄;picky=🧒 🥦;polity=🏛️ 🗺️;popularize=📣 👥;prior=⏮️ 📅;priceless=💎 ♾️;provision=🥫 📦
ranger=🌲 🤠;readily=👌 ⚡;reference,referent=📚 👉;relativity=🧠 #E=mc²;remains=🦴 🏚️;rental=🔑 🏠;rider=🏇/ride;rosy=🌹 😊;saving=🐷 🪙;secondary,secondly=🥈 #2;servant=🧹 🙇;shipping=🚢 📦
shooting=🏀 🥅;solvent=🧪 💧;speeder=🚗 💨/ride;successive=1️⃣ 2️⃣ 3️⃣;firstly=🥇 #1;thirdly=🥉 #3;timing=⏱️ 🎯;times=✖️ 🕰️;tray=🍽️ ✋;trial=⚖️ 🧪;united=🤝 👥;version=📱 #v2
warship=🚢 ⚔️;weary=😩 🎒;willing=🙋 😊;winding=〰️ 🛣️;worship=🙏 🛕;ruinous=🏚️ 💸;reflection,reflective=🪞 💧;caring=🤗 💛;clothing=👕 👗;considering=🤔 📋;dependable=⚓ 👍;disappearance=🎩 ❓
drinkable=🚰 ✅;governmental=🏛️ 🚩;helper=🤝 🧑;hourly=🕐 🔁;impatiently=⏰ 😤;listener=🎧 👂;lifeless=🥀 😶;momentary=⏱️ 🤏;postal=📮 ✉️;programmer,programming=🧑‍💻 ⌨️;publicity,publicize=📣 📰;sensible=🧠 👌
selfless=🤲 ❤️;scenic=🏞️ 📸;skyward=🚀 ☁️/up;troublesome=😩 ⚠️;wealthy=🤑 💎;worldly=🌍 🎩;decision=✅ 🤔;division=➗ 🍕;excitement=🤩 🎢;globally=🌐 📍;identical=👯 #=;physician=🧑‍⚕️ 🩺
project=📋 🏗️;unfortunate=😞 🌧️;bank account=🏦 📒;cabbage=🥬;caption=🖼️ 💬;carriage=🐎 🚃/ride;kindness=🤗 💛;harmless=🐑 ✅;hopeless=😞 🌑;homeless=🏚️ 🧥;worthless=🪙 ❌;endless=♾️
timeless=🕰️ ♾️;paperless=💻 🌳;pointless=🎯 🤷;thoughtless=🙄 💬;useless=🔨 ❌;tasteless=👅 😐;needless=❗ 🙅;helpless=😢 🆘;active=🤸 ⚡;trainer=🏋️ 📣;tiresome=🥱 🔁;typical=🙂 📋
unlikely=🎲 👎;rightly=✅ ⚖️;crossly=😠 💬;gifted=🧠 🌟;presenter=🎤 📺;formation=🪨 🧩;finely=🧂 🤏;striking=🤩 ❗;consistent=🔁 ✅;considerable,considerably=📈 📦;thoughtful=🎁 💭;straighten=📏 👔
accountant=🧮 🧑‍💼;armful=🤗 📚;brotherhood=👬 🤝;hairy=🦍 🧔;keeper=🥅 🧤;provided=📋 ✅;leisurely=🚶 😌;loneliness=🌧️ 👤;artist=👩‍🎨 🖼️;queer=🤔 ❔;racism,racist=⚖️ 💔;abandon=🏚️ 🚶
able=strong.strong ✅;abnormal=👽 ❗;aboard=🚢 🧳;absence,absent=🪑 ❌;absolute,absolutely=💯 ‼️;absorb=🧽 💧;abstract=🎨 🌀;abundance,abundant=🌽 🍇 🍞;academic=🎓 📚;academy=🏫 🎓;accent=🗣️ 🌍;access,accessible=🔓 🚪
accessory=👜 💍;accidentally,accidental=🙊 💥;accompany=👭 🚶;accomplish=🏔️ 🚩;accuracy,accurate,accurately=🎯 ✅;accuse=angry.point ⚖️;accustom=🔁 😌;ache,sore,painful=🤕 💢;acknowledge,acknowledgment=🙋 👌;acquaintance=🤝 👤;acquire,obtain,gain=🤲 📦;actress=👩‍🎤 🎭
ad,advert=📺 📣;adapt=🦎 🌿;addressee=✉️ 👤;administration=🗂️ 🏛️;admission=🎟️ 🚪;adopt=🐶 🏠;adorable=🐣 💕;advance=⏩ 📈/slide;adverb,adverbial=🔤 🏃;aerobics=🤸 🎶;agenda=📋 🕘;aggressive=angry.strong 🐕/shake
agriculture,agricultural=🚜 🌾;aid,assist,assistance=🤝 🩹;aim=🎯 🏹;air force=🛩️ 🪖;airline=✈️ 🏢;alcohol,alcoholic=🍶 🍺;alike=👯;allergic=🤧 🌼;aloud=🗣️ 📖;alphabet=🔤 #ABC;alternative,option=🔀 ✌️;altogether=📦 💯
amazing,incredible,incredibly=shock.up 🤩;ambitious=strong.up 🏔️;ambulance=🚑/ride;amount,quantity=🔢 📦;amusing,humorous,humor=laugh.hold 🤡;analysis,analyze=🔬 📊;anger=angry.strong 🔥;angle=📐;animated,animation=🎞️ 🐭;announce,announcement,declare,declaration,proclaim=📢 📜;annual,annually=📅 #1⁄năm;ant=🐜
anti=🚫 ✋;antique=🏺 🕰️;antonym=⚫ ↔️ ⚪;anxiety=shock.cover 🌀;anyhow=🤷 ➡️;ape,gorilla=🦍;apology=🙇 💐;apparent,evident,obvious,obviously=👀 ❗;appeal=🙏 📢;appetite=😋 🍽️;applaud,applause=👏 🎭/shake;application=📝 📱
appoint=👉 👔;approach=🚶 🎯/slide;approval,approve=👍 ✅;approximately=🤷 #≈;architect=👷 📐;arise,emerge=🌅 ⬆️/up;arithmetic=➕ ➗;arrange,arrangement=🗂️ 💐;arrest=👮 🔗;arrow=🏹;artistic=🎨 ✨;ashamed,shame,shameful=shy.cover 😞
aside=↔️ 🚶;aspect=🔍 🧊;aspirin=💊 🤕;assign,assignment=📋 👉;associate=🔗 👥;assume,suppose,supposedly=think.think 💭;astronomer=🔭 🌌;atlantic=🌊 🗺️;atmosphere=🌍 ☁️;attain=🏔️ ✅;attend,attendance=🙋 🏫;auxiliary=🔤 🤝
avenue=🌳 🛣️ 🌳;aware,awareness,conscious,consciousness=👁️ 💡;awkward=shy.shrug 😬;backache=🧍 💢;backpack,backpacker,backpacking=🎒 🥾;bacon=🥓;bakery=🥐 🏪;bald=👨‍🦲;bang=💥 🔊/shake;bare=🦶 🌱;barely,scarcely=🤏 😮‍💨;bark=🐕 📢/shake
barman,bartender=🍸 🤵;barrel=🛢️;basin=🚰 🥣;basis=🧱 📌;bathe=🛁 🐶;battle=⚔️ 🛡️/shake;beard=🧔;beast=🦁 🐾;beat=🥁 🥇;beaver=🦫 🪵;bedside=🛏️ 🪔;behalf=🤝 👤
behave=😇 👍;belief,faith=🙏 ✨;beloved=💞 👤;beneath,underneath=🪨 🐜/under;benefit,beneficial=🎁 📈;bent=↪️ 🥄;bet=🎰 🪙;bilingual=🗣️ #EN⇄;bin,dustbin=🗑️;biochemistry=🧬 ⚗️;biography=📖 👤;biology,biological=🧬 🌿
bishop=⛪ ✝️;bleed=🩸 🩹;blend=🥤 🍓/spin;bless,blessing=🙏 🌟;blind,blindness=🧑‍🦯;blush=shy.cover 😊;boast,brag=cool.strong 📣;bold,boldly=🦁 🔥;bomb,bombing=💣 💥/shake;bond=🤝 🔗;boom=💥 📈/up;boot=🥾
border=🚧 🗺️;bore,boredom=flat.think 🥱;bounce=🏀 ⬆️/up;bound=🔗 ➡️;bow=🙇 🏹;bracelet=📿;brand-new=🆕 🎁;brass=🎺;breakthrough=🧱 💥 💡;breast=🍗 💗;breath=😮‍💨 💨;breed,breeding=🐶 🐶
brick=🧱;brief,briefly=⏱️ 🤏;broad,broadly=↔️ 🌅;broadcast,broadcaster=📡 📺;broccoli=🥦;bronze=🥉;bubble=🛁 🎈/up;buddy=👬 ✌️;bull=🐂;bullet=🔫 ➡️;bulletin=📌 📋;bump,crash=🚗 💥 🚙/shake
bunch=💐 🍌;burden=🎒 😩;bureau=🏢 🗂️;burglar,burglary=🦹 🏠;burst=🎈 💥/shake;bust=🗿;butcher=🔪 🥩;cabin=🛖 🌲;cage=🐦 🔒;calculate,calculation,calculator=🧮 #=;calf=🐄 🍼;calm,calmness,calmly=😌 🌊
camel=🐪/ride;campsite=🏕️;cancer=🎗️;candle=🕯️;canteen=🍛 🏫;capacity=🥛 📏;capsule=💊 ⏳;capture=📸 🕸️;careless,carelessly,carelessness=🤦 ☕ 💦;carpet,rug=🧶 🟥;carton=📦 🥛;casual,casually,informal=👕 😎
categorize,category,classify,classification=🗂️ 🏷️;cattle=🐄 🐂;caution,cautious,warn,warning=⚠️ 📢;cd-rom=💿 💻;celebrity=🌟 📸;cell=🧫 🔬;central=🎯 📍;ceremony=🎖️ 💒;certainty=✅ 💯;champion=🏆 🥇/up;channel=📺 🔢;chaos,chaotic=🌪️ 😵/shake
characteristic=🔍 🙂;chariot=🐎 💨/ride;charm,charming=✨ 😉;chase=🐕 🐈/ride;chat show=🎤 🛋️;chemist,chemistry=👩‍🔬 ⚗️;cherish=🤗 💎;chest of drawers=🗄️ 👕;chewing gum,gum=🍬 😗;chief=👑 🧑‍💼;choir=🎶 👥;choke=😵 🍖
christian=✝️ ⛪;chronological=🕐 🕑 🕒;chuckle,giggle=laugh.hold 🤭;circular=⭕ 🔄/spin;circus=🎪 🤹;civil,civilization=🏛️ 🧑;cliff=🏞️ ⚠️;clinic=🏥 🩺;clip=📎 🎞️;coal=🪨 🔥;cod=🐟;coffin=⚰️
collapse=🏚️ ⬇️/drop;collar=👔 🐕;combination,combine=🧩 ➕;comedian,comedy=🎤 😂;comet=☄️/slide;comfort=🤗 🛋️;comma=#,;command=📢 👉;commercial=📺 🏷️;commit=✊ 📝;common sense=🧠 👌;comparison=⚖️ 👀/swing
compete,competitive,competitor=🏃 🏃 🏁/ride;complex,complicate,complicated,complexity=🧶 😵;compliment=😊 💬 🌟;compose,composition=🎼 ✍️;compound=🧪 ➕;compromise=🤝 ⚖️;concept,notion=💡 💭;conclude,conclusion=🏁 📄;conduct=🎼 🙌;confidence=cool.strong 🌟;conflict=⚔️ 💬;congratulate=laugh.up 🎊
connect,connection=🔌 🔗;conquer,conquest=🚩 🏰;consequently=➡️ 📉;conservation=🐼 🌿;conservative=🎩 📏;consonant=#B 🔤;constantly,constant=🔁 ⏳;constitute=🧩 📦;constitution=📜 🏛️;construct,construction=🏗️ 👷;consume=🍽️ 🛒;consumer=🛒 👤
consumption=🍽️ 📊;contain=📦 🧸/in;content=📄 😊;continually,continuously,continual,continuous=♾️ ➡️/slide;contrary=↔️ 👎;contribute,contribution=🪙 🤲;controversial,controversy=🗣️ 🔥 🗣️;convey=💬 ➡️ 👂;convince,persuade,persuasive,persuasion=happy.point 💬 👍;copyright=©️ 📄;cotton=☁️ 👕;cough=😷 💨/shake
council=👥 🏛️;courageous,courage=🦁 ❤️;courgette=🥒;craft,handicraft=🧶 ✂️;criminal=🦹 🚓;crisis=🚨 📉;critic,critical=🧐 📝;crop=🌾 🚜;crossroads=🛣️ ➕;crow=🐦 ⬛;cruel,cruelly,cruelty=😈 💔;cucumber=🥒 🥗
cultivate=🌱 🧑‍🌾;cure=💊 ✅;curiosity,curious,curiously=think.think 🔍;curly,curl=👩‍🦱;currency=💱 💶;currently=⏱️ 📍;curriculum=📚 📋;curtain=🎭 🪟;curve=↪️ 〰️;cushion=🛋️ 🟦;cv=📄 🧑‍💼;cycle=🔄 🚲/spin
daisy=🌼;damp=💧 🧦;dare=😈 🪂;daze,dazzle=😵 ✨;deaf=🧏;debris=🧱 💨;debt=💳 😰;decline=📉 🙅/drop;dedicate,dedication,devotion=❤️ 🔥;deed=🤲 📜;defeat=🏳️ 😞;defend,defender,defense=🛡️ ⚔️
deficiency,deficit=🔋 📉;define,definite,definitely,definition=📕 ✅;definite article=#the;delete=🗑️ 📄;delicate=🦋 🥚;delight,delighted,delightful,overjoyed=laugh.up 🥰;deliver=🚚 🚪/ride;demand=angry.point 📢;democracy,democratic=🗳️ 👥;demonstrate,demonstration=👩‍🏫 👀;deny=🙅 💬;depart,departure=🛫 👋/up
department=🏢 🗂️;deposit=🏦 🪙/drop;depressed,depressing,depression=sad.cover 🌧️;deprive=🚫 🍞;depth=🌊 📏;derive=🌊 ➡️;deserve=🏅 👍;desire,yearn=💭 💖;despair,desperate,desperately,desperation=sad.cover 🆘;despite,nevertheless,nonetheless=☔ 💪;destination=🏁 📍;destruction,destructive,devastate,devastating,ravage=🌪️ 🏚️/shake
detective=🕵️ 🔍;determination,determine,determined=strong.strong 🎯;device=📱 ⌚;diagram=📊 ✏️;dial=☎️ 👆/spin;dialog=💬 💬;diameter=⭕ ↔️;diaper=👶 🧷;differ=🍎 🍐;digital=💻 #01;diligence,diligent=📚 🌙;dioxide=💨 #CO₂
dirt=🟤 👟;disability,disabled=♿ 💙;disable=🔕 ❌;disappoint,disappointment=sad.down 📉;disaster,disastrous,catastrophe,catastrophic=🌋 🏚️/shake;disc jockey,dj=🎧 💿/spin;discomfort=😣 👟;discourage=👎 😞;discrimination=🚫 👥;disease=🦠 🤒;disgusting=🤢 🗑️;dishwasher=🍽️ 💦
disk=💽/spin;dissolve=🥛 🍬;distance,distant=🏔️ 👀;distinction,distinctly,distinguish=🍎 🔍 🍅;distribute,distribution=📦 👥;district=🏙️ 📍;dive,diver,diving=🤿 🌊/drop;diverse=🧑🏿 🧑🏻 🧑🏽;divine,holy=😇 ✨;divorced,divorce=💍 💔;doc,document=📄 🖊️;documentary=🎥 🐘
dolphin=🐬/ride;dot=⚫;doze=😪 🪑;dozen=🥚 #12;drag=🖱️ 📦/slide;dramatic=🎭 ⚡;drown=🌊 🆘;drunk=🥴 🍺;dude=cool.wave.0 🤙;dull=😐 🌫️;dump=🚛 🗑️/drop;duty=🙋 📋
duty-free=✈️ 🛍️;duvet=🛏️ ☁️;dynasty=👑 📜;eager,eagerness=laugh.up ⏰;earache=👂 💢;earnest=🙏 😐;eastern=🧭 🌅;easygoing=cool.shrug 🌴;ecological,ecology,ecosystem=🌍 🐝;economics=📈 💵;ecstasy=🤩 💫;edge=🔲 ⚠️
edition=📚 #2;educate=🧑‍🏫 🧒;efficiency,efficient=⚡ ⚙️;elbow=💪 👉;election=🗳️ 🏛️;electron=⚛️ ⚡/spin;electronic=🔌 📱;element=🧪 #H;eliminate=❌ 🗑️;embarrass,embarrassed,embarrassment=shy.cover 😳;emotion,emotional=❤️ 🎭;emperor=🤴 🏯
emphasis,emphasize=❗ 🖍️;empire=🏯 🗺️;employment,employ=💼 🤝;enable=🔓 ✅;enclose=✉️ 📄/in;encounter=😮 🚶;encyclopedia=📚 🌍;endanger=🐼 ⚠️;endure,endurance=🏃 😤;enemy=😠 ⚔️;engage,engaged,engagement=💍 👫;engine=🚂 ⚙️
englishman=🎩 ☕;enrich=💎 ➕;ensure=✅ 🔒;entertain,entertainer,entertaining=🤹 👏;enthusiasm,enthusiast,enthusiastic=laugh.up 🔥;entire,entirely=🍕 💯;entry=🚪 📝;environmentalist=🧑‍🌾 🌍;equal,equality,equally,equation=⚖️ #=;equipment,equip=🧰 🎒;era=🕰️ 📜;essence=💧 🌸
essential=❗ 🔑;estimate=🤔 📏;eternal,eternity,everlasting=♾️ 🌟;eventually=⏳ ✅;exact=🎯 📏;examination,examine,examiner=🩺 🔍;excellence=🏆 🌟;excess,excessive=📦 📦 ⬆️;exchange rate=💱 📈;exclusive=💎 🔒;exhausted,exhaust,exhausting,exhaustion=sleepy.down 😮‍💨;exit=🚪 🏃/slide
expand,expansion=🎈 ↔️/grow;expense=💸 🧾;experiment=🧪 💡;explosion,explode,explosive=🧨 💥/shake;expose=🔦 👀;extend,extension=➡️ 📏;extent,extensive,extensively=🗺️ ↔️;extinct,extinction=🦤 ❌;extraordinary=🦄 🌟;extreme=🌋 ‼️;eyesight=👁️ 👓;facility=🏟️ 🔧
fade=🌫️ 🌅;failure=📉 ❌;faint=😵 💫;faithful,loyal,loyalty=🐕 ❤️;fake=🎭 🏷️;fantasy=🐉 🏰;farewell=👋 😢;farmland=🌾 🚜;farther,farthest,furthest=🏔️ ➡️;fascinate,fascination=🤩 🔭;fax=📠;feast=🍗 🥂
fellow=🧑 🤝;ferry=⛴️/ride;festive=🎊 🏮;fetch=🐕 🎾/ride;feverishly=🤒 🏃;fifth=#5;filter=☕ 💧;financial,financially,fiscal,finance=💹 🏦;finger=☝️ ✋;fire station=🚒 🏢;firefighter=🧑‍🚒 🔥;firm,firmly=✊ 🪨
first floor,ground floor,first-floor=🏢 #1;first lady=👩‍💼 🏛️;flash=📸 ⚡;flavor=👅 🍓;flock=🐑 🐑 🐑;flow=🌊 ➡️/slide;flu,influenza=🤧 🌡️;flunk=📝 #F;flute=🎶 🎼;fold=👕 📐;folk=👥 🪕;fond,fondness,fondly=🥰 🧸
forecast=🌦️ 📺;forehead=🙂 ☝️;forgive=🤗 🕊️;formally=🤵 🎩;format,formula=📐 #x²;forth=➡️ ↔️;fortnight=📅 #14;fortunate=🍀 😊;foundation=🧱 🏠;fountain=⛲;fragment=🧩 💥;frequency,frequent,frequently=🔁 📊
freshman=🎒 🆕;fright=shock.up 🕷️/shake;frost,frozen=❄️ 🧊;frustrated,frustration=angry.cover 😤;fuel=⛽;full stop=#.;fund=💰 🤲;funeral=⚱️ 🕯️;fur=🧥 🦊;furnish=🛋️ 🏠;furthermore,moreover=➕ ☝️;fuss=😫 📢
gall,gallon=🛢️ 📏;gap=🧱 ↔️ 🧱;garment=👗 🧵;gay=🏳️‍🌈;gee=shock.cover 💬;gene,genetic,genetically,genetics,dna=🧬/spin;general,generally=👥 📊;generate=⚡ ⚙️;generous,generosity,generously=🎁 💖;gentleman=🤵 🎩;geographical,geography,geographic=🗺️ 🌍;geology=🪨 🔍
gesture=🤌 👋;giant=🦖 ⬆️/grow;ginger=🌿 🍵;giraffe=🦒;glance,glimpse=👀 ⏱️;glide=🪂 🌬️/slide;glint,gleam,twinkle=✨ 💎;glorious,glory=🏆 ☀️;goalkeeper=🧤 🥅;goddess=👸 ✨;gorgeous,glamorous,stunning=👗 🤩;gossip=🤫 🗣️
govern,governor=🏛️ 👔;gown=👗 🎓;grab,grasp,seize=✊ 📦;grant=💰 ✅;graph=📈 📐;graphic,graphics,graphically=🖥️ 🎨;gratitude=🙏 💐;grave,gravestone=🪦 💐;gravy=🥘 🥄;greenhouse=🏠 🌿;grill=🍖 🔥;groom=🤵 💐
growth=🌱 📈/up;guarantee=📜 ✅;guidance,guide=🧭 🧑‍🏫;guilt,guilty=😔 ⚖️;habitat=🐻 🌲;hairdresser=💇 ✂️;hand-held=🤚 📱;handball=🤾;handkerchief=🤧 ⬜;handshake=🤝/shake;handwriting=✍️ 📜;hang,hanging=👗 🪝
hasty,haste,hastily,hurriedly=🏃 💦/ride;hatch,hatching=🐣 🥚;hatred=😡 💔;haunt=👻 🏚️;hazard,hazardous=☣️ ⚠️;headline=📰 ❗;heal,healing=🩹 ✨;heart attack=💔 🚑;heaven,heavenly=☁️ 😇;heel=👠;height=📏 ⬆️/up;helmet=⛑️
herd=🐃 🐃 🐃;hesitate,hesitation=think.shrug ⏳;hidden=🙈 📦;highlight=🖍️ ⭐;hip=🧍 💃;historian=📜 🧐;hiv=🎗️ 🦠;honeymoon=🏝️ 💑;hop=🐇 ⬆️/up;hopefully=🤞 🌈;horizon=🌅 🌊;horn=🎺 🐂
horrible=😱 👎;horrify=shock.cover 😱/shake;hostel=🛏️ 🎒;household=🏠 👨‍👩‍👧;housework=🧹 🧺;huge,hugely=🐘 ⬆️/grow;humid=💦 🌡️;hunger=😫 🍽️;hunt=🏹 🐗;hut=🛖;identity,identity card,identify=🆔 👤;idiom=💬 🌧️ 🐈
idol,idolize=🌟 🎤;ignore,disregard=🙉 💬;illuminate=💡 🌟;imitate,imitation,mimic=🐒 🪞;immediate,immediately=⚡ ⏱️;immigrate,immigration,immigrant=🧳 🛂;impair=📉 👓;improper=👎 👔;incident=🚧 ❗;income=💵 ⬇️;inconvenient=😤 🚧;incorrect=❌ 📝
increasingly=📈 📈;independent,independently=🗽 🚶;indirect,indirectly=↪️ 🎯;individual=👤 #1;industry,industrial,industrialize=🏭 ⚙️;inevitable=🌅 ⏳;infection,infect,infectious=🦠 🤒;infinitive=#to…;inform,informative=ℹ️ 📢;ingredient=🥚 🧈 🧂;inhabitant,inhabit,resident=🏡 👤;inhale=👃 💨
initial,initially=#A 🏁;inject,injection=💉;ink=🖋️ 💧;innermost=🎯 ❤️;innocent=😇 ⚖️;innovator,innovation,innovative=💡 🚀;inquiry,inquire,query=❓ 📞;insane=🤪 🌀;inscribe,inscription=🪨 ✍️;insight=💡 👁️;insist=angry.point ☝️;inspection,inspect,inspector=🔍 📋
inspire=💡 ✨;install=🔧 💻;instance=☝️ 📄;institute,institution=🏛️ 🎓;instruction,instruct,instructor=📋 🧑‍🏫;insurance=☂️ 🏠;intend,intention,intentionally,intent=🎯 💭;intense,intensive=🔥 ‼️;interact,interaction,interactive=👆 🔄;intermediate=📶 #B1;intermission,interval=⏸️ 🍿;internal=🏠 🎯
interrupt,interruption=✋ 💬;interviewee=🎤 🧑;invest,investment,investor=🪙 📈;investigation,investigate,investigator=🕵️ 🔍;involuntarily=😳 🤖;involve,involved,involvement=🧩 🙋;iron,ironing=👔 ♨️;irregular=📈 🔀;irritate,irritated,irritating,irritation=😠 🦟;isle=🏝️;isolation=🏝️ 👤;ivory=🐘 ⬜
jade=💚 💎;jail,prison,imprison,imprisonment=🔒 ⛓️;jar=🏺;jazz=🎷 🎶;jewel=💎;jog,jogging=🏃 👟/ride;joint=🦴 🤝;journal,journalist,journalism=📰 🖊️;jug=🏺 🥛;jungle=🌴 🐒;justice=⚖️ 🏛️;keyboard=⌨️
kettle=🫖 ♨️;knit=🧶 🧣;lab,laboratory=🔬 🧪;ladder=🪜;lamb=🐑 🍼;landlord,landlady=🔑 🏠;latecomer=🏃 ⏰;laughter=😂 🎉;lay=🐔 🥚;layer=🍰 📚;league=🏆 👥;lean=🧍 🧱
leap=🐸 ⬆️/up;lecture,lecturer=🧑‍🏫 🎓;legally=⚖️ ✅;length,lengthen,lengthy=📏 ↔️;lettuce=🥬;liar=🤥;liberate,liberation=🕊️ ⛓️;librarian=📚 🧑‍💼;lifelong=👶 ➡️ 👴;lift=🛗 ⬆️/up;lightning=⚡ 🌩️;limit,limitation,limited=🛑 📏
limp=🦵 🩹;liquid,fluid=💧 🧪;literature=📚 🖋️;loaf=🍞;locate,location=📍 🗺️;lodge=🛖 ⛰️;log=🪵;logic=🧠 🧩;logo=🍏 🏷️;lorry=🚛/ride;lottery=🎟️ 🍀;loud,loudspeaker=🔊 📢
lovingly=🥰 💞;lung=🫁;luxury,luxurious=💎 🛥️;magician=🎩 🐇;magnificent=🏰 ✨;mailbox=📬;main=⭐ 📌;maintain,maintenance=🔧 🔁;mankind=🌍 👥;maple=🍁;marble=🔮 ⚪;marine=🌊 🐠
mash=🥔 🥄;mass,massive=🐘 🪨;mathematician,mathematics,mathematical=➗ 🧮;maximum=📈 🔝;meanwhile=⏳ ↔️;measure,measurement=📏 ✅;mechanic,mechanical,mechanize=🔧 ⚙️;meditate,meditation=🧘;mediterranean=🌊 🍋;medium=🍔 #M;melt=🧊 💧;mend=🧵 👖
mental,mentally=🧠 💭;merchant,merchandise=🏪 🧺;mere,merely=🤏 #1;mess,messy=🧦 🍕 🗑️;middle-aged=🧔 🕰️;mild=🌤️ 😌;mile=🛣️ #mi;mineral=🪨 💎;minimize,minimum=📉 🤏;minority=👤 👥;miracle=🌈 ✨;mischief,naughty=😈 🐒
miserable,misery=sad.cover 🌧️;mislead,misleading=🪧 ↩️;misty,mist=🌫️ 🌲;misunderstanding,misunderstand,misconception=❓ 💬 ❗;modem=📶 🖥️;moderate=⚖️ 👌;modify,modification=✏️ 🔧;moisture=💧 🌿;molecule=⚛️ 🔗;monitor=🖥️ 👀;monk=🧘 🛕;monster=👹
monument=🗿 🏛️;mosquito=🦟;motherland=🗺️ ❤️;motionless=🗿 🤫;motivate,motive=🔥 💪;motor=⚙️ ⚡;motorcycle=🏍️/ride;motto,slogan=📣 💬;mount=🏔️ 🐎;mourn,mournful=😢 🕯️;mud,muddy=🥾 🟤;mule,donkey=🐴 🎒
muscle=💪;mustard=🌭 🟡;mutual=🤝 ↔️;myth=🐉 📜;nail,fingernail,toenail=💅;naked=👶 🛁;nap=😴 🛋️;narrate,narrative,narrator=📖 🎙️;narrow,narrowly=🧱 🚶 🧱;nasty=🤢 👎;navy blue=🟦 ⚓;nearby,next-door=🏠 🏡
necklace=📿 ✨;nectar=🐝 🌸;needle=🪡;negotiate,negotiation=🤝 💬;nephew=👦 👨;niece=👧 👨;network=🌐 🔗;neutral=😐 ⚖️;newborn=👶 🍼;newcomer=🆕 👋;nickname=🏷️ 😜;nod=🙂 ✅
none=0️⃣ 📦;nor,neither=❌ ❌;northern=🧭 ❄️;northwest=🧭 ↖️;notorious=🦹 📰;nowhere=🏜️ ❓;nuclear=☢️;nucleus=⚛️ 🎯;numerous=🔢 ⬆️;nutrient,nutrition,nutritious,nourish,nourishment=🥦 💪;object=📦 🪑;objection=✋ ⚖️
objective=🎯 📋;observation,observe,observer=👀 🔭;obstacle=🚧 🏃;occasion=🎂 📅;occasional,occasionally=📅 🤏;occupy=🚻 🔴;occur=💥 📅;ocean=🌊 🐋;offensive,offend,offense=🤬 💬;old-fashioned=🎩 📻;oneself=🪞 🧍;onstage=🎤 🎭
onto=🐈 📦/on;oppress,oppression=👊 😞;oral=👄 💬;orbit=🪐 🛰️/spin;orchestra,orchestral=🎻 🎺 🥁;ordinary=🙂 👕;organ=❤️ 🫁;organic=🥕 🌿;organism=🦠 🔬;origin,originate=🌱 📍;out-of-date=📅 ❌;outdoor,outdoors=🏕️ ☀️
outlaw=🤠 🚫;outline=📝 🔲;outstanding=🌟 🥇;outweigh=⚖️ 🐘/swing;overcome=🧗 🏔️;overnight=🌙 ➡️ ☀️;overwhelm,overwhelming=🌊 😱;overwork=🧑‍💻 🌙;owing=🧾 💸;oxygen=💨 #O₂;pace=👣 ⏱️;paddle=🛶
paid=💵 ✅;pain=🤕 ⚡;pale=👻 😨;palm=🌴 ✋;parachute=🪂/drop;paradise=🏝️ 🌈;paralyze,paralysis=🧍 🧊;parcel=📦 🎀;parrot=🦜;part-time=💼 #½;participate,participant,participation=🙋 👥;participle=🔤 #-ed
particularly,particular=☝️ ⭐;patience=⏳ 😌;patrol=👮 🔦;pattern=🔷 🔶 🔷;pause=⏸️;peanut=🥜;peculiar,odd=👽 🤨;penniless=👛 ❌;per=#1⁄1;percent,percentage=📊 #%;permanent,permanently,permanence=♾️ 📌;permit=📄 ✅
phantom=👻 🌫️;pharmacy,pharmacist=💊 🏪;phenomenon=🌌 😮;philosopher,philosophy,philosophical=🤔 📜;phoenix=🔥 🐦;photocopy=📄 📄;phrase=💬 🔤;physics=🧲 ⚛️;pie=🥧;piety=🙏 📿;pillow,pillowcase=🛏️ ☁️;pin=📌
pineapple=🍍;pipe=🚰 🔧;pit=🕳️;plain=📄 ⬜;platform=🚉 🧍;plug=🔌;poet,poetry=📜 🪶;poison,poisonous=☠️ 🧪;pole=🚩 📏;politician,politics=🏛️ 🎤;pond=🦆 💧;popcorn=🍿
pork=🥩 🐖;port=🚢 ⚓;positive,positively=➕ 😊;possess,possession,possessive=🤲 🔑;possibility,probability=🎲 #%;postcard=🖼️ ✉️;postman=📮 🚲;pot,pottery=🏺;potential,potent=🌱 💪;pound=💷;poverty=🥣 😞;powder=🥣 ☁️
precious=💎 💖;prefix=#un- 🔤;pregnant=🤰;prejudice,prejudge=🙈 👥;preposition=#in⁄on;preschool=🧸 🏫;prescription,prescribe=📝 💊;presence=🙋 📍;preservation,preserve=🏺 🔒;president,presidency,presidential=👔 🏛️;press=👆 🔘;previous,previously=⏮️ 📅
priest=⛪ 🙏;primarily,primary=🥇 ⭐;primary school=🏫 🎒;primitive=🪨 🔥;principle=📏 📜;prisoner=👤 ⛓️;privacy=🔒 👤;prize=🎁 🏆;proceed=▶️ 🚶;procrastination=🛋️ ⏰;profession=🧑‍⚕️ 🧑‍🚒;professor=👨‍🏫 🎓
progress=📶 ⬆️;prohibition,prohibit,ban=🚫 📜;prominent,prominence=⭐ 🏔️;promote=📣 ⬆️;pronoun=#he⁄she;proof,prove,proven=📄 ✅;property=🏠 📜;proportion=🥧 📐;proposal,propose=💍 🧎;prosperity,prosperous,prosper=💰 🌾;protect,protection,protective=🛡️ 🐣;protest=🪧 ✊
proverb=📜 💬;psychological=🧠 💬;pub=🍺 🏠;public transport=🚌 🚇;pullover=👕 ❄️;pump=⛽ 💨;punish,punishment=👉 😣;pupil=🧒 🎒;puppy=🐶 🍼;pure,purify=💧 ✨;purse=👛;puzzle,puzzled=🧩 🤔
quake=🏚️ 〰️/shake;qualified,qualify,qualification=📜 🎓;questionnaire=📋 ❓;queue=🧍 🧍 🧍;race=🏎️ 🏁/ride;racial,ethnic=🧑🏿 🧑🏻;radiation,radiate,radium=☢️ 〰️;rage,furious,furiously=angry.strong 🌋/shake;rail,railroad,railway=🛤️ 🚂;rainfall=🌧️ 📏;rank=🥇 📊;rapid,rapidly,swift=🐇 💨/ride
rare,rarely,seldom=🦄 🤏;raspberry,berry=🍓 🫐;rational=🧠 ⚖️;razor,shave=🪒;react,reaction=🧪 💥;realistic=🖼️ 👁️;rearrange,reorganize=🔀 🗂️;rebuild=🏗️ 🔁;recall,recollect,recollection=🧠 ⏪;reception=🛎️ 💁;recite=🗣️ 📜;reclaim=🤲 🔁
recognize,recognition=👀 💡;recover,recovery=🤒 ➡️ 😊;reef,coral=🌊 🐠;referee=⚽ 🟨;refusal,refuse,reject,rejection=🙅 ❌;regain=🔁 💪;regard=👀 📄;region,regional,province=🗺️ 📍;register,registration=📝 🖊️;regulation,regulate=📜 📏;relate,relation,relationship,related=👥 🔗;reliable,trustworthy=⚓ 👍
religion,religious=🛐;rely=🤝 ⚓;remainder=🍕 🔢;remark=💬 📝;remarkable,remarkably=🤩 ❗;remedy=🍵 💊;remembrance=🌹 🕯️;remote control=📺 🔘;remove=🗑️ ➖;renew=🔁 🆕;repay=💸 🔁;repeatedly,repetition=🔁 🔁
representative=🙋 👥;reproduce=🐇 🐇;republic=🏛️ 🗳️;reputation=🌟 💬;require,requirement=📋 ❗;rescue=🚁 🆘;resemble=👯 🪞;reservation,reserve=📅 🍽️;residential,residence=🏘️;resolve=🧩 ✅;resort=🏖️ 🏨;resource=⛏️ 💧
respond=💬 ↩️;responsibility=🎒 ☝️;restore=🏚️ ➡️ 🏠;restrict,restriction=🚧 ⛔;retail,retailer=🏪 🛍️;retain=🔒 📦;retell=🗣️ 🔁;retrospect=🔙 🔭;reunification,reunify,unify,unite=🤝 🧩;revise,revision=📝 🔁;reward=🏅 🎁;rewrite=✏️ 🔁
rid=🧹 🗑️;riddle=❓ 🧩;ridiculous,absurd=🤡 🤨;ripe=🍌 ☀️;rise=🌅 ⬆️/up;risk,risky=🎲 ⚠️;roadside=🛣️ 🌼;robot=🤖;rotten=🍎 🤢;rough=🪨 🌊;routine=🔁 📅;rubber=🩴 🎈
rubbish,trash=🗑️ 🍌;runaway=🏃 🌙/ride;runway=🛬 🛣️;sacred=🛕 ✨;safari=🦁 🚙;safeguard,safety=🦺 🛡️;salesman,salesperson,saleswoman=🧑‍💼 🏷️;salmon=🐟 🍣;sand=🏖️ ⏳;satellite=🛰️;satisfaction=😌 👍;saucepan=🍲 🔥
scan=📠 🔍;scare,scared,scary=shock.up 👻/shake;scatter=🌾 💨;scholar,scholarship=🎓 💰;schoolmate=🎒 👭;science fiction=🛸 📖;scold=angry.point 😣;scope=🔭 📏;scratch=🐈 💅;sculpture=🗿 🔨;seaweed=🌿 🌊;second-hand=👕 ♻️
secure,security=🔒 🛡️;select,selection=👆 ✅;self-service=🍽️ 🙋;sequence,series=1️⃣ 2️⃣ 3️⃣;service=🛎️ 🤵;session=🕐 👥;settle,settlement,settler=🏕️ 🏡;severe,severely=🌪️ ‼️;sex,sexual=♀️ ♂️;shallow=🌊 🤏;sharp,sharply=🔪 ✨;sheet=🛏️ 📄
shelter=🏠 ☔;sheriff=🤠 ⭐;shiver=🥶 〰️/shake;shrimp=🍤;sidewalk,pavement=🚶 🏙️;sigh=😮‍💨;signature=✍️ 📄;significance=⭐ ❗;signpost=🪧 ➡️;silent=🤫 🔇;silk=🧣 ✨;simplify,simplification=🧶 ➡️ 🧵
simultaneously,simultaneous=⏱️ ↔️;skeleton=💀 🦴;skin=✋ 🧴;skyscraper=🏙️ ☁️;slavery=⛓️ 😞;sleeve=👕 💪;slight,slightly=🤏 📈;slip=🍌 🤸/slide;slope=⛷️ 📐;slot=🎰 🪙;sneeze=🤧 💨/shake;snowstorm=🌨️ 🌬️
soil=🌱 🟤;solid=🧊 🧱;somehow=🤷 ✅;someplace=📍 ❓;sometime=🕰️ ❓;soothe=🤗 😌;sophomore=🎓 #2;sorrow,grief,grieve=😢 🖤;sort=🗂️ 🔢;soul=👻 💙;sour=🍋 😖;southern=🧭 ☀️
souvenir=🗼 🎁;sparkle,sparkling=✨;spectacular=🎆 🤩;spectator=👥 🏟️;sphere=🔮;spice=🌶️ 🧂;spider=🕷️ 🕸️;spinach=🥬 💪;spiral=🌀/spin;spirit,spiritual=👻 ✨;spoil=🥛 🤢;sponge=🧽
sponsor=💰 👕;sportsmanship=🤝 ⚽;stable=🐎 🏠;stall=🏪 🍎;standard=📏 ✅;stare,gaze=👀 ➡️;steadily,steady=🚶 📈;steam=♨️ 🚂;steel=🏗️ 🔩;steep=🏔️ 🧗;stem=🌹 🌱;stick,sticker,sticky=📎 🍯
stir=🥄 🥣/spin;strain=😣 🏋️;straw=🥤;stream,creek=🏞️ 💧;stretch=🤸 ↔️;stricken=💔 😵;strip=📄 ✂️;stripe=🦓;struggle=🧗 😣;stubborn,stubbornly=🐐 🙅;stuck=🚗 🟤;studio=🎙️ 🎬
stumble=🤸 🪨;stun=😲 ⚡;stupid=🙃 🤦;subconscious=🧠 🌙;submarine=🌊 ⚓/under;substantial=📦 💪;substitute=🔁 🧍;suffer,suffering=😣 💢;sufficient,sufficiently,adequate,adequately=👌 📦;suffix=#-ly 🔤;suicide=🎗️ 💛 🤝;summit=🏔️ 🚩
sunbathe=🏖️ 🧴;sundial=☀️ 🕐;sunrise=🌅/up;sunset=🌇;superior=🥇 ⬆️;superstition=🐈‍⬛ 🔮;supply=🚚 📦;surface=🌊 ⬆️;surgeon,surgery=🧑‍⚕️ 🩺;surround,surrounding,surroundings=🌳 🏠 🌳;suspect,suspicion,suspicious,suspiciously=🤨 🕵️;swarm=🐝 🐝 🐝
swear=✋ 📖;swell,swollen=🎈 🤕;switch=💡 🔘;sword=🗡️;sympathy,sympathetic,sympathize=🤗 😢;symptom=🤒 📋;syndrome=🧬 📋;systematic=⚙️ 📋;tablet=📱 💊;tale=📖 🏰;talkative=🗣️ 💬 💬;tank=🛢️ 🐟
tax=🧾 💸;tease=😜 👉;technique=🥋 🎯;telecommunications=📡 ☎️;telegram=📨 ⚡;temper=😤 🌡️;temporary=⏳ 📌;tempt,temptation=🍰 😋;tend,tendency=📈 ↗️;tense=😬 〰️;tent=⛺;term=📅 🎓
terminal=🛫 🏢;terror,terrorism=😨 💣;theft=🦹 👛;theory,theorist=📐 💭;thirst=🥵 💧;thorough,thoroughly=🔍 💯;threat,threatening,threaten=😠 ⚠️;thriller,thrill,thrilling=😱 🍿;throughout=🗺️ 🔁;thumb=👍;thump=👊 🔊/shake;thunder,thunderous=🌩️ 🔊/shake
thus=➡️ ✅;tick=✔️;tide=🌊 🌙;tile=🟦 🟧 🟦;tin=🥫;tiny=🐜 🤏;tire=🚲 💨;tiring=🥱 🏋️;tissue=🧻 🤧;tobacco=🚬;tongue=👅;toothpaste=🪥 🧴
tornado=🌪️/spin;toss=🪙 ⬆️/up;total,totally=➕ 💯;tournament=🏆 ⚽;trace=👣 🔍;traffic jam=🚗 🚕 🚙;tragedy,tragic=🎭 😢;trail=🥾 🌲;transfer=📦 ➡️;transform,transformation=🐛 ➡️ 🦋;transitional,transition,transitive=➡️ 🔤;translate,translation,translator=🔤 🔁 🌍
transport,transportation=🚚 🚢 ✈️;travel agent=🧑‍💼 ✈️;treat,treatment=🩺 💊;tremble,tremor=😨 〰️/shake;tremendous,tremendously=🏔️ ‼️;trigger=🔫 👆;trim=✂️ 🌳;triumph=🏆 ✌️;tropical,tropic=🌴 ☀️;trumpet=🎺;tumble=🤸 ⬇️/drop;tuna=🐟 🥫
turbulence,turbulent=✈️ 🌬️/shake;turtle=🐢;twin=👯;twist=🥨 🌀;typically=📊 🙂;unable=🙅 💪;unafraid=🦁 😎;unbelievable=🤯;uncertainty,unsure=🤷 ❓;unclear=🌫️ ❓;uncontrollable=🌪️ 🙅;uncover=🎁 👀
undergo=🩺 🚪;underpants,underwear=🩲;undo=↩️ ✏️;undress,undressed=👕 🧺;unemployed,unemployment=💼 ❌;unexpected,unexpectedly,unforeseen=🎁 😲;unfit=🛋️ 🍔;unfold=🗺️ ↔️;unfriendly=😒 🚫;unheard=🔇 👂;uninterested,uninteresting=🥱 📄;union=🤝 👥
unique=🦄 #1;universe=🌌 🪐;unlucky=🐈‍⬛ 🍀;unpack=🧳 👕;unpredictable=🎲 🌦️;unrelated=🍎 ❌ 🚲;unwanted=📦 🙅;unwell=🤒 🛏️;up-to-date=📅 🆕;upper,upward=⬆️ 🏢;urge,urgent,urgently=🚨 ⏰;usage,utilize=🔧 📖
vacancy,vacant=🏨 🔑;vague=🌫️ 🤔;vain,vanity=🪞 💄;van=🚐/ride;variety,various,vary,varied,variation=🍎 🍌 🍇;vast=🌌 🏜️;vegetarian=🥗 🌱;vehicle=🚗 🚌;vein,artery=🩸 💪;vessel=🚢 🏺;vet=🩺 🐶;via=🛣️ ➡️
vice=🎰 🚬;victim=🤕 🚓;victory=🏆 ✌️/up;viewpoint,perspective=👁️ ⛰️;violence=👊 🚫;virtual,virtually=🥽 🎮;virus=🦠;visa=🛂 ✈️;visible,visibly=👁️ ✅;vision,visual,visually=👁️ 🖼️;vivid,vividly=🌈 🎨;volcano=🌋
volume=🔊 🎚️;volunteer=🙋 💛;vowel=#AEI;voyage=🚢 🗺️/ride;wagon=🐎 🛒;ward=🏥 🛏️;wardrobe=👗 🚪;warmth=🔥 🧣;warranty=📜 🔧;warrior=⚔️ 🛡️;waterfall=🏞️ 💦;wax=🕯️ 🍯
weapon=🗡️ 🏹;weird=👽 🌀;whale=🐋;whenever=🕰️ 🔁;wherever=📍 🌍;whether=🔀 ❓;whisper=🤫 👂;whistle=😗 🎶;whoever=👤 ❓;widespread=🌍 📢;willingness,willingly=🙋 😊;windscreen,windshield=🚗 🪟
windsurfing=🏄 🌬️;wing=🦅 🐦;wire=🔌 〰️;witness=👁️ ⚖️;wizard=🧙;workout=🏋️;workshop=🔨 🏠;worthwhile=⏳ 💎;wound=🩹 🩸;wrap,wrapping=🎁 🎀;wrist=⌚ ✋;written=✍️ 📄
yell=😫 📢;yoga=🧘;abandoned=🏚️ 🕸️;abnormally=👽 📈;abolish=📜 🗑️;aboriginal=🪃 🏜️;abruptly=⏱️ 🛑;absentee=🪑 👻;abuse=⚠️ 💔;accessibility=♿ 🚪;accommodation=🏨 🛏️;accordingly=📋 ➡️
accumulate=📚 ⬆️/up;accusation=👉 ⚖️;acid=🧪 ⚠️;acquisition=🤝 🏢;actively=🏃 🔥;actual=📍 ✅;acute=📐 ⚡;adaptable=🦎 🎨;addict,addicted,addiction=📱 ⛓️;administrative=🗂️ 🖊️;admiringly=🥰 🌟;admittedly=🤷 ✅
adoption=🏠 👶;adore=😍 💖;adorn=🎀 ✨;advent=🚪 🌟;adverse,adversely,adversity=🌧️ 🧗;affectionate,affectionately=🤗 💕;aggressively=😤 👊;agonize,agony,anguish=😖 💔;aircraft,antiaircraft=✈️ ☁️;aircrew=👩‍✈️ 👨‍✈️;alcoholism=🍾 ⛓️;alert=🚨 👀
allegation=🗣️ 📄 ❓;alliance=🤝 🏳️;alongside=🚢 ⛵;alphabetical=🔤 #A→Z;altar=⛪ 🕯️;alter=👗 ✂️;alternate,alternatively=🔀 🔁;altitude=✈️ 📏/up;aluminum=🥫 ✨;amaze,amazement,amazingly=😲 🎆;ambassador,embassy=🤵 🌐;ambiguity,ambiguous=🤔 🔀
ammonia=🧪 #NH₃;amongst=👤 👥;ample=🧺 🍎 🍎;amplifier,amplify=🎸 🔊;amuse=🤹 😄;analogy=🍎 🔗 🍏;analyst=🧑‍💻 📊;anchor,anchorage=⚓/drop;animate=✏️ 🎞️;anonymous=👤 🎭;anticancer=🎗️ 💪;anticipate,anticipation=⏳ 🤩
antipollution=🏭 🚫;antistatic=⚡ 🚫;antivirus=🛡️ 💻;apostrophe=#’s;applicant=🧑‍💼 📄;approximate=📏 #≈;arch=🌉 🌈;archaeologist=🏺 🔍;arctic=🐻‍❄️ ❄️;arena=🏟️ ⚔️;aristocracy=👑 🏰;arouse=⏰ 🔥
arrogant=😏 👑;articulate=🗣️ 👌;artistry=🖌️ ✨;ash=🔥 🌫️;aspiration,aspire=🚀 💭/up;assault=👊 🚨;assemble,assembly=🔧 🧩;assert=☝️ 🗣️;assess,assessment,evaluate,evaluation=📋 📏;assumption=💭 ❓;assurance,assure=👌 🤝;astonish,astonished,astonishing,astonishment=😲 ❗
astronomy=🔭 🪐;athletics=🏃 🏟️;attainable=🎯 👌;attainment=🎓 🏅;attentive,attentively=👂 👀;attribute=🏷️ 🔍;atypical=🦓 🐎;aubergine=🍆;audit=🧾 🔍;audition=🎤 📋;authoritative=📕 ⭐;availability=🟢 📅
await=⏳ 🧍;awe=😮 🌌;ax=🪓;axis=🌍 📏/spin;backup=💾 🔁;backyard=🏡 🌳;bad-tempered=😾 💢;badge=📛;balky=🐴 🙅;ballad=🎶 💔;ballet=🩰;ballot=🗳️ ✅
bankrupt,bankruptcy=💸 📉;barley=🌾 🍺;barn=🐄 🏚️;barometer=🌡️ 🌦️;barrier=🚧 🧱;battlefield=🏞️ ⚔️;beagle=🐕 🐾;beak=🦅 👄;beam=🔦 ➡️;beautify=💄 ✨;bellow=🐂 📢;belongings=🎒 👕
benevolence,benevolent=🤲 😇;bestow=🏅 🤲;betray=🎭 🗡️;bewilder,bewilderment=😵 ❓;bid,bidding=🔨 🙋;bikini=👙;bind=🪢 📚;biotechnology=🧬 🏭;birthplace=👶 📍;bitterly=☕ 😖;bizarre=🐙 🎩;blade=🪒 🗡️
blast=💣 💨/shake;blaze=🔥 🏚️;blindly=🙈 🚶;blink=😉 👁️;bloodstream=🩸 🌊;blossom=🌸 🌳;blur,blurt=🌫️ 👓;bolt=🔩 ⚡;bombard,bomber=🛩️ 💣;booklet=📖 🤏;bookmark=🔖;boost=🚀 📈/up
booth=🎪 🎟️;botany=🌿 🔍;bourbon,whiskey=🥃;bracket=#();bravery=🦁 🏅;breakdown=🚗 🔧;breakup=💔 👋;breathtaking=🏞️ 😮;brewery=🍺 🏭;broadband=🌐 ⚡;broaden=↔️ 📖;brochure=📰 🏖️
brother-in-law=👨 💍 👨;browse,browser=🌐 🖱️;bruise=🤕 🟣;bud=🌷 🌱;bulimia=🎗️ 💛;bully=👊 😢;bum=🪑 😌;bumper=🚗 🛡️;bun=🍔 🍞;burdensome=🎒 🪨;bureaucracy=🗂️ 🗂️ ⏳;burgle=🦹 🪟
bustle=🏙️ 🏃;buzz=🐝 〰️/shake;cabinet=🗄️;cable=🔌 〰️;campaign=📣 🚩;candidate=🧑‍💼 🗳️;cane=👴 🍬;canon=📚 ⭐;capability=🧠 💪;captive=⛓️ 👤;caravan=🚐 🏕️;carbon=✏️ ⚫
cardboard=📦 🟫;cardigan=🧥 🧶;carefree=🎈 😄;carnival=🎭 🎉;carve=🔪 🎃;cascade=💦 ⛲;cast=🎭 👥;catalog=📕 🛍️;catalyst=⚗️ ⚡;categorization=🗃️ 🏷️;cathedral=⛪ 🔔;cease=🛑 ✋
ceiling=🏠 ⬆️;cellar=🍷 🪜;cellist,cello=🎻 🎼;cemetery=🪦 🌳;centigrade=🌡️ #°C;certificate,certification,certify=📜 🏅;chancellor=🎓 👔;cheat=🃏 🤫;checkpoint=🛂 🚧;cheerfully,cheerfulness=😄 🌞;chemotherapy=💉 🎗️;cherry=🍒
chew=😬 🍬;chimney=🏠 💨;chip=🍟 💾;chop=🔪 🥕;chunk=🧀 🔪;circuit,circuitry=🔌 🔄;circumstance=🌦️ 📋;clam=🐚 🌊;clap=👏;clause=📜 #§1;clerical=🖊️ 🗂️;client=🤝 🧑‍💼
clog=🚰 🚫;closure=🚪 🔒;clumsy=🤹 💥;coalition=🤝 🏛️;coarse=🪨 🧂;coastline=🏖️ 🗺️;cocktail=🍹;cocoa=☕ 🍫;coconut=🥥;coherence,coherent=🧩 🔗;coincide,coincidence=👕 👕 😮;collocation=🔤 🤝 🔤
colon=#:;colonial=⛵ 🏴;coma=🛌 💤;commander=🎖️ 📢;commemorate=🎖️ 🕯️;commerce=🏪 💱;commission=💰 #%;commonwealth=🌍 🤝;commute=🚇 💼/ride;compassion,compassionate=🤗 💛;compatible=🔌 ✅;compensate,compensation=💵 🤕
competence,competent=👍 🧰;compile=📚 🗂️;complexion=🙂 🧴;component=⚙️ 🧩;comprehension=📖 💡;comprehensive=📚 💯;compress,compression=🗜️ 📦;compulsory=❗ 📋;compute=💻 🔢;conceal=🙈 🎁;concede=🏳️ 🤷;conceit=🪞 😏
conceivable,conceive,conception=💡 👶;concession=🤝 🏷️;concrete=🧱 🏗️;condemn=👎 ⚖️;conductor=🎼 🧑‍✈️;cone=🍦;conference=🎤 👥;confess,confession=🙏 💬;confine=🐦 🔒;confront=😠 👉 😐;conjunction=#and⁄but;conscience=😇 😈
consensus=👥 ✅;consent=🤝 📝;consolation=🤗 🍫;console=🎮 📺;consult,consultant=🧑‍💼 💬;contaminate=🧪 💧 ☣️;contemporary=🖼️ 🆕;contempt=😒 👎;contract=📄 🖊️;contradict,contradiction,contradictory=✅ ↔️ ❌;convention=👥 🏛️;conventional=👔 👌
converse,conversely=💬 🔄;conversion,convert=💵 🔁 💶;convinced=🙂 💯;cooperation,cooperative=🤝 🏗️;cope=😮‍💨 💪;core=🍎 🎯;cornet=🎺 🎶;corona=☀️ ⭕;corporal=🪖 #II;corporate,corporation=🏢 💼;correspond,correspondence,corresponding=✉️ 🔁;correspondent=🎤 🌍
corridor=🚪 ➡️ 🚪;corrupt,corruption=💵 🤫;costume=🎭 👗;cottage=🏡 🌷;countryman=👨‍🌾 🌄;courtesy=🙇 🎩;coward,cowardly=🐔 😨;coziness,cozy=🛋️ 🔥;crab=🦀;crack=🥚 ⚡;craftsman=🔨 👨;crater=🌋 🕳️
crawl=👶 🐾;crease=👔 〰️;creepy=🕷️ 🌑;crew=👨‍✈️ 👥;cripple=🦽;critically=🧐 ❗;criticism=💬 👎;crocodile=🐊;crucial=🔑 ❗;crystallize=💎 ❄️;cube,cubism=🧊 🎨;cuff=👔 🔘
culmination=🏔️ 🎆;culturally=🏮 🌍;cyberspace=🌐 🌌;cyclist=🚴/ride;daft=🤪 🎈;damn=🤬 💢;dandelion=🌼 🌬️;darling=💕 😘;dash=🏃 #—;data,database=💾 📊;daughter-in-law=👰 👵;dawn=🌄
daytime=☀️ 🕐;de facto=📍 ✔️;debit=💳 ➖;decade=📅 #10;decay=🦷 🟤;deceive,deceptive=🎭 🤥;decent=👔 👍;decisive=🎯 ⚡;deck=🃏 🚢;decomposition=🍂 🪱;decorate,decoration,decorative=🎄 🎀;deduce,deduction=🕵️ 💡
deem=🤔 ⚖️;deer=🦌;deforestation=🪓 🌲;defy=✊ 😤;dehumanize=🤖 😞;delegate=🧑‍💼 👉;deliberate,deliberately=🤔 🎯;delicacy,delicately=🦪 🤌;demanding=📋 😰;demolish=🏚️ 🔨/shake;denim=👖 🧵;dense,densely=🌲 🌲 🌲
dental=🦷 🪥;deputy=⭐ #2;descend=🪜 ⬇️/drop;descriptive=📝 🎨;desirable=😍 🏷️;desktop=🖥️ 🖱️;desolation=🏜️ 💨;despise=😒 💢;destiny,fate=🔮 ⭐;detach,detachment=✂️ 🔗;detect=📡 🔍;determiner=#a⁄the
devil,evil=😈 🔥;devote,devoted=💖 🙏;diarrhea=🚽 😣;dictator,tyrant,tyranny=🪖 📢;digest=🍽️ ⏳;dignify,dignity=🎩 🧍;dilemma=😰 🔀;dim=🕯️ 🌑;dime=🪙 #10¢;dimension=🧊 📐;dip=🍟 🥣/drop;diphtheria,tuberculosis,typhoid,pneumonia=🦠 😷
diploma=📜 🎓;diplomat=🤵 🌍;disapproval,disapprove=👎 🙅;discharge=🔋 💨;disciple=🧎 📖;discipline=🥋 📏;disconnect=🔌 ❌;discredit=👎 📰;discriminate=🚫 👤;disgrace=😞 👑;disguise=🥸;disillusion=💥 💥
dismiss=👋 📦;disorder,disorderly,disorganized=🗂️ 🌪️;dispensable=🗑️ 🤷;displace=📦 ➡️ 📍;displeasure=😠 👎;disposal=♻️ 🗑️;disposition=🙂 🧭;dispute=🗣️ ⚔️ 🗣️;disqualify=🟥 🏃;disrupt=🔌 💥;dissatisfaction,dissatisfied=😒 🧾;dissident=✊ 🗣️
distinguished=🎖️ 🎩;distortion=🪞 〰️;distract,distraction=📱 👀;distressing=😢 📰;distributor=🚚 🏪;diversion=🚧 ↪️;divert=↪️ 🚗;dock=⚓ 🚢;domestic=🏠 🧹;dominate=👑 👥;donate=🎁 🏥;doom=🌋 💀
doorkeeper=🚪 💂;doorway=🚪 🧍;dorm,dormitory=🛏️ 🎓;dose=💊 #1×;dove=🕊️;downfall=📉 👑/drop;dowry=💰 👰;draft=📝 ✏️;drain=🚰 ⬇️;dramatically=🎭 📈;drapery=🪟 🧵;dread,dreadful=😨 🌑
droop=🥀 ⬇️;dropout=🎒 🚪;drought=🏜️ ☀️;duel=🤺;dumb=🤐;duplicate,duplication=📄 ➕ 📄;dwarf=🧔 🪓;dye=🎨 👕;dynamic=⚡ 🏃;eagerly=🤩 🏃;eagle=🦅;earnings=💵 📈
ease=😌 👌;ecologically,ecologist=🌍 🔬;ecstatic=🤩 🎉;edit=✏️ 📄;educated=🎓 🧠;educator=👩‍🏫 📚;effectively,effectiveness=🎯 ⚡;elect,elective=🗳️ 👆;electrician=👷 🔌;electronics=📱 📺;elegance,elegant,elegantly=👗 🦢;elemental=🔥 💧
eligible=📋 👍;elite=👑 🥇;eloquence,eloquent=🗣️ 🌹;embrace=🤗 💞;emergence=🐣 🌅;emphatically=☝️ ‼️;employee=🧑‍💼 📛;employer=🧑‍💼 🏢;endeavor=🧗 🎯;endlessly=♾️ 🔁;endorse=✍️ 👍;enduring=🗿 ⏳
enforce=👮 📜;engulf=🌊 🏠;enhance=📈 ✨;enroll=📝 🏫;enterprise,entrepreneur=🧑‍💼 🚀;enthusiastically=🙌 🔥;entitle=🎟️ ✅;environmentally=🌿 ♻️;equity=⚖️ 💰;erect=🏗️ ⬆️/up;erupt,eruption=🌋 💥/shake;essentially=🔑 📌
estate=🏘️ 🌳;estimated=📏 #≈;eternally=♾️ 💫;ethic=⚖️ 😇;evacuate,evacuation=🏃 🚨/ride;evidently=🔍 ✅;evolution,evolve=🐒 ➡️ 🧍;exactness=📏 🎯;exaggerate,exaggeration=🐟 ↔️/grow;exalt=🙌 👑;examinee=🧑‍🎓 📝;exceed=📈 🚧
excel=🥇 📚;exceptional,exceptionally=🌟 💎;exclaim=😮 📢;exclamation mark=#!;exclude,exclusion=🚪 🙅;excursion=🚌 🏞️/ride;execute,execution=▶️ 📋;executive=👔 💼;exhibit=🖼️ 👀;exile=🏝️ 🚫;exotic=🦜 🌺;expedition=🧭 🏔️
exploit=⛏️ 💰;export=📦 🚢;exquisite=💎 🌹;external=🏠 ⬅️;extract=🦷 🔧;extraordinarily=🦄 ‼️;exultant=🥳 🏆;eyebrow=🤨;eyelid=😑 👁️;fabric=🧵 🟦;fabulous,fantastically=🤩 ✨;facilitate=🛠️ 😌
faculty=👩‍🏫 🏛️;falter=🚶 🤸;fame=🌟 📸;father-in-law=👴 💍;feat=🏋️ 🏅;fed up=😩 ✋;federal=🏛️ 🗺️;feedback=💬 🔁;fiber=🧵 🌾;fierce=🐅 🔥;figurative=🎨 💬;firearm=🔫 ⚠️
firmness=🧱 ✊;flame=🔥 🕯️;flap=🦅 💨/shake;flaw=💎 ⚡;flawless=💎 💯;flax=🌾 💙;flee=🏃 💨/ride;fleet=🚢 🚢 🚢;flesh=🥩;flexibility,flexible,flexibly=🤸 🪢;flip=🥞 🔄/spin;fluency=🗣️ 🌊
flutter=🦋 〰️/shake;folly=🤡 💸;foolishly=🤪 🤦;footnote=📄 #*1;forcefully=👊 ‼️;foreman=👷 📋;foresee=🔮 👀;forestry=🌲 🧑‍🌾;formerly=⏪ 🏠;formidable=🐉 🏔️;forthcoming=📅 ➡️;foul=⚽ 🟥
found=🔍 🎉;fox=🦊;fragrance=🌸 👃;frantically=🏃 😱;fraud=💳 🎭;freak=😱 🌀;frigate=🚢 ⚔️;frontier=🏜️ 🚧;frugal=🐷 🪙;fulfill=✅ 🌟;fume=💨 😤;fundamental=🧱 🔑
funk,funky=🕺 🎸;gaiety=🎊 😄;gambling=🎰 🃏;gang,gangster=🕶️ 👥;gasp=😮 💨;gateway=⛩️ ➡️;gaudy=👗 🌈;gear=⚙️/spin;generalization,generalize=👥 ➡️ 💬;genius=🧠 ⚡;genre=🎬 📚;genuine,genuinely=💎 ✅
germ=🦠 🔬;getaway=🏖️ 🚗;ghetto=🏚️ 🏙️;glacis=🏔️ ❄️;glare=😠 ☀️;glee=😆 🎵;gloomy=🌧️ 😔;glorify=🌟 🙌;glow=🌟 🌑;goat=🐐;god=⛪ ☁️;godly=🙏 😇
goodwill=🤝 💛;gorge=🏞️ 🧗;gracefulness=🩰 🦢;gradual=📶 ⏳;grain=🌾 🍚;grand=🏰 👑;gravitation=🌍 🍎/drop;grim=😠 🌑;grin=😁;grip=✊ 🪢;gross=🤢 💵;grown-up=🧑 📏
guerrilla=🪖 🌴;guideline=📋 🧭;gulp=🥤 😮;gunshot=🔫 💥;gymnastic=🤸 🏅;hail=🧊 🌧️/drop;handicap=♿ 🚧;handout=📄 🤲;handrail=🪜 ✋;hardware=🔧 🖥️;harrow=🚜 🟤;hay=🌾 🐎
headquarters=🏢 ⭐;heap=👕 👕 👕;hedge=🌿 🧱;helicopter=🚁/ride;hell=🔥 👿;hemp=🌿 🪢;herb=🌿 🍲;heritage=🏛️ 🏺;high-tech=🤖 💻;hijack=🦹 ✈️;hilarious=🤣;hint=💡 🤫
hollow=🪵 🕳️;holocaust=🕯️ 🕯️ 🕯️;hone=🔪 🪨;hood=🧥 🧢;hook=🪝;hospice=🏥 💛;hospitable=🚪 🤗;housekeeper=🧹 👩;housemaster=🏫 👨‍🏫;housewife=👩 🍳;hover=🚁 ⏸️;human rights=✊ 🧑
humane=🐾 💛;humble=🙇 😊;humbug=🎭 🙄;humiliate,humiliating,humiliation=😞 👉;hunting=🏹 🦌;hush=🤫 🌙;hybrid=🚗 🔋;hygiene,sanitary,sanitation=🧼 🙌;hyperbole=🐘 💬;hyphen=#-;iceman=🧊 🚚;icon=📱 ⭐
icy=🧊 🥶;identification=🆔 🔍;ideology=💭 🏛️;idiot=🤡 🤪;idle=🛋️ 😑;ignorance,ignorant=🙈 📚;illustrate,illustration=🖍️ 📖;imagery=🖼️ 💭;immerse=🤿 💧;immoral=😈 ⚖️;immortal,immortality=🧛 ♾️;impartial=⚖️ 😐
imperative=☝️ #V!;impermanent=⏳ 🍂;implement=🛠️ 📋;implication,imply=💬 🤫;impolite,impolitely=😝 👎;import=🚢 📥;impose=👇 📜;impossibility=🚫 🎯;impractical=👠 🏔️;impressionism,impressionist=🎨 🌼;improbable=🎲 🤏;improperly=👎 🔧
impulse,impulsive=⚡ 🛍️;inaccurate=🎯 ❌;inadequate=🥛 🤏;inanimate=🪨 😐;inborn,innate=👶 🧬;incense=🕯️ 💨;incentive=🥕 🐴;incur=🧾 ➕;incurable=🏥 ❌;indebted=🙏 💳;indent=📄 ➡️;indescribable=🤐 🌌
index=📇 ☝️;indifferent=😐 🤷;indignity=😞 🙅;indispensable=🔑 💯;indulge,indulgent=🍰 🛋️;ineffective=🔨 ❌;inert=🪨 💤;inexperienced=🐣 🔰;infant=👶;infer,inference=🔍 ➡️ 💡;inflammation,inflammatory=🔥 🦵;inflate=🎈 💨/grow
inflation=📈 🍞;influential=🌟 📣;infringe,infringement=🚷 📜;inherit=👴 🎁 👦;initiative=🙋 🚀;innocently=😇 👼;input=⌨️ 📥;inseparable=👯 🔗;instill=💧 🧠;instinct=🐾 🧠;insufficient=🥣 🤏;insult=🤬 👉
integrate=🧩 ➡️ 📦;intellectual=🧐 📚;interfere=✋ 🔧;interior=🛋️ 🖼️;interpersonal=👥 💬;interpret,interpretation,interpreter=🗣️ 🔄 👂;intersection=🚦 ➕;intimate=💑 🤫;intransitive=#V 🚫;intravenous=💉 💧;intrude,intruder,intrusion=🚪 🦹;invariable,invariably=🔁 📏
inverted commas=#“”;invisible=👻 🙈;invitingly=🚪 🌟;invoke=🙏 📢;ironically=🙃 💬;irrational=🧠 🌀;irresistible,irresistibly=🧲 🍩;irresponsible=🙄 🎒;italicize=#I 🔤;itch=🦟 💅;jaw=🦷 🙂;jeopardize=⚠️ 🎲
judo=🥋;juror,jury=👥 ⚖️;justify=⚖️ 💬;kangaroo=🦘/up;keen=🤩 🎯;kerosene=⛽ 🔥;keystroke=⌨️ 👆;kneel=🧎;knot=🪢;knowingly=😏 🧠;known=👀 ✅;label=🏷️ 📦
lame=🦵 🦽;lance=🐎 🗡️;landslide=⛰️ 🪨/drop;lap=🧎 🐈;laptop=💻;lark,skylark=🐦 🌅;laundry=🧺 👕;lava=🌋 🔥;lawmaker,legislator=🏛️ 🧑‍💼;lawn=🌱 🏡;lawsuit,sue=⚖️ 📄;layabout=🛋️ 😴
leaflet=📄 🍃;leak=🚰 💧/drop;lease=📄 🔑;leash=🐕 🪢;leek=🥬 🧅;legend,legendary=🐉 ⚔️;legislate,legislation,legislative,legislature=📜 🏛️;legitimate=✅ 📜;leopard=🐆;lest=⚠️ 🙅;liberal=🗽 🌈;lick=👅 🍦
lid=🍲 🔝;lifetime=👶 ⏳ 👴;likewise=👍 👍;limb=💪 🦵;ling=🐟;linger=🚶 ⏳;litter=🥤 🗑️;loan=🏦 💵;lobby=🏨 🛋️;long-distance=☎️ 🌍;long-term=📅 ♾️;lousy=👎 🐛
lowland=🏞️ ⬇️;lucrative=🤑 📈;lush=🌿 🌴;madam,madame=👩 🎩;maestro=🎼 🤵;magnify=🔎 🐜/grow;malady=🤒 🌡️;malaria=🦟 🤒;mama=👩 👶;mango=🥭;manipulate=🎭 🪀;manual=📖 🔧
manufacture,manufacturer,manufacturing=🏭 🚗;marathon=🏃 #42km;margin=📄 📏;mask=😷 🎭;massacre,slaughter=🕯️ 💔;massage,masseur=💆;master,mastery=🥋 🏅;masterpiece=🖼️ 🏆;mate=👬 🍻;mature=🍇 🧑;mausoleum=🕌 🪦;media=📺 📰
medication=💊 🥛;medieval=🏰 🛡️;mediocre=😐 #5⁄10;melody=🎶;mentor=🦉 🧑‍🎓;mercy=🤲 🕊️;merge,merger=➡️ 🔗 ⬅️;messenger=📨 🏃;metaphor=🌹 🔁 ❤️;metric=📏 #cm;micro,microscopic=🔬 🤏;microbe,microorganism=🦠
microcomputer=💻 🤏;micrometer=#µm;microphone=🎤;microscope,microscopy=🔬;microwave=📻 🍲;midst=👥 🎯 👥;migration=🦆 🦆 ➡️;mill=🌾 ⚙️/spin;millionaire=🤑 #1M;miniature=🏠 🤏;minister=🏛️ 👔;mint=🌿 🍬
misfortune=🐈‍⬛ 😞;missile=🚀 💥;mistreat=💔 🐕;mistrustful=🤨 🙅;mixture=🥣 🔄;mock=😜 👆;modernization=🏚️ ➡️ 🏙️;modest=😊 🤏;mogul=🤵 💰;mold=🍞 🟢;momentarily=⏱️ 🤏;monastery=🛕 🧘
moonlight=🌕 ✨;moonscape=🌑 🪨;morality,morally=⚖️ 😇;mortal=⏳ 💀;mortar=🧱 🥣;mortgage=🏠 🏦;mortify=😳 🙈;mother-in-law=👵 💍;motion=🏃 〰️/ride;motorist=🚗 🧑;multiple,multiply=✖️ 🔢;mumble,murmur,mutter=😶 💬
muse=🤔 🎨;mustache=🥸;mutability,mutable=🔄 🧬;mutton=🐑 🍖;mystify=😵 🔮;nano=🔬 #nm;narcissistic=🪞 😍;nationwide=🗺️ 📢;native speaker=🗣️ 🏠;naval,navy=⚓ 🚢;navigate,navigation=🧭 🗺️;neat=👔 ✨
necessity=💧 ❗;neglect=🥀 🙈;nerve,neurosis=🧠 ⚡;newscaster=📺 🎤;newsworthy=📰 ⭐;nightmare=😱 🛏️;nobility,noble,nobleman=👑 🎩;nomad=🐪 ⛺;nomination,nominee=🏆 👉;nostril=👃;nought=0️⃣;novelty=🆕 🎁
nuisance=🦟 😤;numerical=🔢;nursery=🧸 🖍️;nut=🌰 🔩;nutshell=🥜 🐚;oath=✋ 📜;obedience,obedient,obey=🐕 🦴;obituary=📰 🕯️;obligation=📜 ☝️;obsess,obsession,obsessive=🌀 💘;offhand=🤷 💬;offshore=🛢️ 🌊
ointment=🧴 🩹;olive=🥗 🌿;olympiad=🏅 🔥;opponent=🥊 👤;optimism,optimist,optimistic=😊 🌈;optional=🔘 🤷;orator=🎤 📜;orchid=🌺;ornament=🎄 🔮;ounce=⚖️ #oz;outback=🦘 🏜️;outbreak=🦠 📈
outcome=🏁 📊;outdistance,outdo=🏃 ➡️ 🥇;outfit=👗 👒;outgrow=👕 ⬆️;outlet=🔌 🏬;outlive=👴 🎂;outlook=🌄 👀;outpatient=🏥 🚶;output=📤 🖨️;outrage,outrageous=😡 ‼️;outshine=🌟 ⭐;outskirts=🏘️ 🌾
outwardly=🙂 🎭;oval=🥚;overall=🔭 💯;overboard=🚢 🏊/drop;overbook=📅 ✈️ ❗;overcoat=🧥 ❄️;overemphasize=‼️ 🖍️;overestimate=📈 🙃;overhear=👂 🚪;overlap=🔴 🔵;overlook=🏞️ 🙈;overshadow=🌥️ ⭐
oversize=👕 🐘;overstep=👣 🚫;overtake=🚗 ➡️ 🚙;overthrow=👑 ⬇️/drop;overtime=💼 🌙;overturn=🚗 🙃;ow=🤕 ❗;owing to=🧾 ➡️;owl=🦉;ox=🐂 🌾;ozone=🌍 #O₃;pa=👨
packet=📦 🍪;pad=📝 🟦;paintbrush=🖌️;pajamas=🛌 👕;pallet=📦 🪵;pancake=🥞;pandemic=🌍 😷;panel=👥 🎤;papaya=🥭 🌴;paperwork=📄 📄 😩;parade=🎺 🚩/ride;paradox=♾️ 🤔
paramedic=🚑 🧑‍⚕️;paratrooper=🪂 🪖/drop;parliament=🏛️ 👥;particle=⚛️ ✨;partisan=🚩 👥;passionate,passionately=❤️‍🔥;pastoral=🐑 🌄;patch=👖 🟦;patriot,patriotic,patriotism=🎖️ ❤️;patron=🎨 💰;pave=🛣️ 🧱;paw=🐾
pawnbroker,pawnshop=💍 💵;peach=🍑;peak=🏔️ 🔝;pearl=🦪 ⚪;pebble=🪨 🤏;pedal=🚲 🦶;pedantic=🧐 📏;pedestrian=🚶 🚸;pee=🚽 💛;peel=🍌 🍊;peep=👀 🚪;peer=👥 🎒
peg=🧺 📌;penalize,penalty=⚽ 🟥;penetrate=🏹 🛡️;penguin=🐧;penicillin=💊 🦠;pentagon=⬟ #5;perceive,perception=👁️ 🧠;permeate=💧 🧽;perseverance,persist,persistence,persistent=🧗 🔁;personification,personify=☀️ 🙂;personnel=👥 💼;perspiration=😓 💦
pessimist,pessimistic=😟 🌧️;phase=🌒 🌓 🌕;pi=#π;pickle=🥒 🏺;picturesque=🏞️ 🖼️;pine=🌲;pint=🍺 📏;piracy,pirate=🏴‍☠️;pitch=⚾ 🏟️;plague=🐀 ☠️;playmate=🧒 🧸 👧;playwright=🎭 🖋️
plead=🙏 😢;plot=📖 🗺️;pluck=🌸 🤏;plum=🟣 🌳;plumber=🔧 🚰;polar bear=🐻‍❄️;polio=🦠 🦽;polish=👞 ✨;polo=🐎 🏑;ponder=🤔 🌌;porch=🏠 🪑;portion=🍕 🍽️
pose=🧍 📸;posh=🎩 🥂;potentially=🌱 ❓;practicality,practically=🛠️ 👌;prance=🐎 🎶/up;prawn=🦐;precede=1️⃣ ➡️;predicament=😰 🕳️;predicate,predicative=🔤 #S+V;prefect=🎒 ⭐;preferably=👍 🥇;prehistoric,prehuman=🦖 🪨
preindustrial=🐎 🌾;preliminary=📋 1️⃣;preoccupy=🤔 📱;prestige,prestigious=🏆 👔;presumably=🤔 👌;prevail=🏆 💪;prick=🪡 👆;prime=🥇 🔢;prime minister=👔 🏛️;priority=🥇 📋;privilege=🎟️ 👑;probable=🎲 👍
probe=🛰️ 🔍;procedure=📋 1️⃣ 2️⃣;profile=👤 📇;projection=📽️ 🖼️;prom=💃 🎓;prompt,promptly=⏱️ ✅;proponent=🙋 👍;prose=📖 ✍️;prosecute=⚖️ 👉;prospect=🔭 🌄;proximity=📍 ↔️ 📍;psychologically,psychology=🧠 🛋️
pudding=🍮;pulse=💓 ⌚;pumpkin=🎃;punch=👊;punctual,punctuality=⏰ ✅;purchase=🛍️ 💳;pursuit=🏃 🎯/ride;quantify=🔢 📏;quarantine=😷 🏠;quarrel,quarrelsome=😠 💬 😠;quotable,quotation,quote=💬 #“”;rack=🧥 🪝
radar=📡 🛩️;radical,radically=🔥 🔄;rafter=🏠 🪵;rag=🧹 🧽;rainbow=🌈;rally=📣 👥;ram=🐏;ramp=♿ 📐;rape=🎗️ 💜;rash=🔴 💅;rattle=👶 🔔/shake;rear=🚗 ⬅️
reasonably=🧠 👌;rebel,rebellious=✊ 🔥;recession=📉 🏭;recipe=📜 🍲;reckon=🤔 🧮;reconsider=🤔 🔁;recreation=🏓 🌳;recruit=🧑‍💼 📣;rectangular=🟦 📐;redo=🔁 ✏️;redundant=📦 ❌;reed=🌾 💧
refinery=🛢️ 🏭;reform=🏛️ 🔄;refrain=✋ 🤐;refresh=🥤 🔄;refuge=⛰️ 🏠;refugee=🧳 ⛺;refute=🙅 📄;regardless=🤷 ➡️;reggae=🥁 🌴;regime=🏛️ 🪖;regrettably=😔 💬;rehearsal=🎭 🔁
reinforce,reinforcement=🧱 💪;rejoin=👥 🔁;relay=🏃 🏃 🏅;relevant=🎯 📄;relic=🏺 ✨;relief,relieve,relieved=😮‍💨 😌;reluctant=😒 🐾;repaint=🖌️ 🏠;repertoire=🎶 📚;replica=🗿 🗿;repress,repression=✊ 🔒;reprint=🖨️ 📚
reprove=☝️ 😠;resign,resignation=👋 📄;resistance=🛡️ ✋;resolution=📝 🎯;resonant=🔔 〰️;respectably=🎩 🙂;respiration,respiratory=🫁 💨;resume=▶️ 📄;retard=🐌 ⬇️;retina=👁️ 🔴;retreat=🏳️ ⬅️;retrieve=🐕 🎾
revelation=📜 💡;revenge=😈 🗡️;reverence=🙏 🙇;reverse=🚗 ⏪;revival,revive=🌱 💓;revolution,revolutionary,revolutionize=✊ 🚩;revolve=🌍 ☀️/spin;rhinoceros=🦏;rhyme=🐈 🎩 🔤;rib,sparerib=🍖 🦴;ridge=⛰️ ➖;righteousness=😇 ⚖️
rim=🥛 ⭕;rip=👖 ⚡;rite,ritual=🕯️ 🙏;rival=🥊 😠;roam=🚶 🗺️;roar=🦁 📢/shake;rocket=🚀/up;roommate=🛏️ 👭;route=🗺️ 〰️;royalty=👑 🤴;rub=🙌 🧼;rubble=🏚️ 🪨
rural=🌾 🏡;rusty=🔩 🟫;sack=🛍️ 🥔;sag=🛋️ ⬇️;sage=🧙 📜;sail=⛵/ride;salesmanship=🤝 🏷️;salon=💇 💅;sandstone=🏜️ 🧱;satisfactory=👌 ✅;scandal=📰 😱;scar=🩹 〰️
scarlet=🟥 🌹;scent=🌸 👃;scheme=📋 🤫;scholasticism=📚 ⛪;schoolgirl=👧 🎒;scientifically=🔬 ✅;scooter=🛵/ride;scramble=🍳 🥚;scribble=✏️ 🌀;scrooge=🎩 🪙;scuba=🤿 🐠;scythe=🌾 🌙
seal=🦭;sector=🥧 🏭;seesaw=⚖️ 🧒/swing;segment=🍊 ✂️;self-confidence,self-confident=😎 💪;semicolon=#；;seminar=🧑‍🏫 👥;senator=🏛️ 👔;sensitive=🥺 🌡️;serene=🌅 😌;serial=📺 #Tập2;sexism=🚫 ♀️
sexy=💃 💋;shabby=👕 🕳️;shakespearean=🎭 📜;shatter=🪟 💥/shake;shed=🛖 🔨;shield=🛡️;shipwreck=🚢 🌊 💥;shopkeeper=🧑‍💼 🏪;shoplift,shoplifter,shoplifting=🦹 🛍️;short-term=📅 🤏;showbiz=🎬 🌟;shrink=👕 🤏/shrink
shrug=🤷;signify=💬 💡;silverware=🍴 ✨;sincere,sincerity=🙏 💛;sister-in-law=👩 💍 👩;skateboard,skateboarder=🛹/ride;sketch=✏️ 🖼️;skim=👀 📄;skip=🤸 ⏭️;slam=🚪 💥/shake;slang=💬 😎;slap=✋ 😣
slash=🗡️ #⁄;sliver=🍰 🤏;sloppy=👕 🍝;smash=🔨 💥/shake;snap=👌 📸;sneak=🥷;sneer=😏 👎;sniff=👃 🌼;snore=😴 🔊;snowball=⛄ ⚪;so-called=💬 🙄;soak,soaked,soaking=🌧️ 👕 💦
soar=🦅 ☁️/up;sob=😭;sociable=🎉 👋;solar=☀️ 🔋;solidity=🧱 💪;soliloquy=🎭 👤;solo=🎤 #1;somewhat=🤏 👌;son-in-law=👨 💍;sonnet=📜 💕;sophisticated=🍷 🎩;soviet=📜 🧱
spa=🧖;span=🌉 ↔️;spare=🚗 🔧;spark=⚡ 🔥;sparrow=🐦 🌿;specialty=👨‍🍳 ⭐;species=🐸 🦎 🐢;specifically,specify=👉 🎯;spectacle=🎆 👀;spellbound=🧙 😮;spin=🪀/spin;spite=😤 ☔
splatter=🎨 💦;spokesman,spokeswoman=🎤 👔;spray=🧴 💨;spreadsheet=📊 🖥️;sprint=🏃 ⚡/ride;spur=🐎 👢;squad=👥 ⚽;squash=🎃 🎾;squeeze=🍋 ✊/shrink;stab=🗡️ ⚠️;stability=⚖️ 🧱;stack,stockpile=📦 📦 📦
stagger=🥴 🚶/shake;stain=👕 🍷;stake=🪙 🎲;stammer=😰 #w-w-w;standby=🧳 ⏳;standstill=🛑 🚗;stanza=📜 🎵;startle=😲 🔔/shake;starvation,starve=🍽️ 😢;statesman=🎩 🏛️;statewide=🗺️ 🏛️;statistics=📊 🔢
steely=🔩 😐;steer=🚗 ↪️;stepfather=👨 👦;stepmother=👩 👧;stereotype=🏷️ 👥;stern=😠 ☝️;stew=🍲;stiff=🧍 📏;stimulant,stimulate,stimulation=☕ ⚡;stingy=🪙 🔒;stink=🦨;stitch=🧵 🪡
stock,stock market=📈 🏦;stonework=🪨 🔨;stool=🪑 🤏;stopover=✈️ ⏸️;straightforward=➡️ 👌;strait=🌊 🧱;strand=🧵 🏝️;strangle=🪢 ⚠️;stride=🚶 📏;strive=🧗 💦;stroke=🏊 🖌️;subcontinent=🌏 🗺️
subculture=🎸 👥;subdivision=🏘️ ✂️;subjunctive=#if…;submit=📤 📄;subplot=📖 ➕;subside=🌊 ⬇️/drop;substance=🧪 🧂;subtitle=📺 💬;subtle=🤏 🎨;subtract=➖ 🔢;suburb=🏘️ 🚃;suck=🥤 😗
sulfur=🟡 🧪;sunbeam=☀️ 🌤️;superb=🌟 👌;superintendent=👔 📋;supernatural=👻 🔮;supervise,supervision,supervisor=👷 👀;supplement=💊 ➕;suppress=✋ 🔥;surge=🌊 📈/up;surrender=🏳️ 🙌;surveillance=📹 👁️;suspend=⏸️ 🪝
sustain=🌱 🔁;swan=🦢;sweep=🧹;swing=🎡 🌳/swing;syllable=👏 #ba·na·na;synonym=😀 😄;tabloid=📰 🤫;tack=📌 🧷;tackle=🏉 💪;tactile=✋ 🧶;tag=🏷️;tail=🐕 〰️
tame=🐴 🤝;tan=🏖️ 🟤;tatter=👕 🕸️;tattoo=💪 🐉;taunt=😝 👉;technical,technically=🔧 💻;telescope=🔭;temperate=🌤️ 🌳;tender,tenderly,tenderness=🥰 🌷;terrace=🏡 ☕;territory=🗺️ 🚩;testify,testimony=⚖️ 🗣️
theme=🎨 📌;therapist,therapy=🛋️ 💬;thereafter=⏱️ ➡️;thermometer=🌡️;thesis=📕 🎓;thigh=🍗 🦵;thread=🧵;throat=😮 ⬇️;tickle=🪶 😆;tightrope=🎪 🚶;timeliness=⏰ 👌;tiptoe=🦶 🤫
toil=⛏️ 💦;tolerant,tolerate=😌 🤝;toll=🛣️ 💵;tomb=🪦 🏛️;ton=🐘 #1000kg;torch=🔦;torture=⛓️ 😖;tough=💪 🪨;toxic=☠️ 🟢;trailer=🚚 🎬;trainee=🔰 🧑‍💼;trait=🧬 🙂
traitor=🗡️ 🎭;tramp=🎒 🚶;trample=👣 🌷;transcript=📄 🎧;transfusion=🩸 💉;transient=⏳ 💨;transistor=📻 🔌;transmission,transmit=📡 〰️;transparent=🪟 👀;traverse=🚶 🏜️;tread=👣 🛣️;treaty=📜 🤝
trek=🥾 🏔️;triangle=🔺;tribe=👥 🔥;trio=🎻 🎹 🎷;trivial=🤏 🥱;trolley=🛒/ride;troop=🪖 🪖;trophy=🏆;trunk=🐘 🌳;truthfulness=🤞 ✅;tub=🛁;tug=🚤 🚢
tuition=🎓 💵;tulip=🌷;tumor=🎗️ 🔬;tunnel=🚇 🕳️/ride;tutor=🧑‍🏫 🧒;ultimate,ultimately=🏁 🔝;unacceptable=🙅 📄;unashamedly=😎 🙌;unattractive=🥔 😕;unauthorized=⛔ 🔑;unavailable=📵 ❌;unaware=🎧 🙈
unbearable=🥵 😩;unbeatable=🥇 🛡️;unchanged=🔁 😐;uncharacteristic=🐈 🏊;uncommon=🦄 🔍;unconcerned=🤷 😌;unconscious=😵 🛌;underestimate=🐜 💪;undergraduate=🎓 📖;underground=🚇 ⬇️;undersea=🌊 🐠;undertake=🙋 📋
undoubtedly=💯 👍;unease=😟 🌫️;unenthusiastic=😒 🎈;uneven=📈 📉;unfamiliar=❓ 🗺️;unfashionable=👖 👎;ungodly=😈 🕛;unhelpful=🙄 ❌;unimaginable=🤯 💭;universal=🌌 👥;unjustly=⚖️ 👎;unkind=😠 💔
unlimited=♾️ 📶;unload=🚚 📦/drop;unlock=🔓;unmistakable,unmistakably=🎯 👀;unnatural=🌵 ❄️;unofficial=📄 🤫;unpopular=👎 👥;unrealistic=🦄 💭;unreasonable=🤨 💢;unreliable=⛓️ 🤥;unrest=✊ 🔥;unsafe=⚠️ 🪜
unsatisfactory=👎 📝;unselfish=🤲 💛;unstoppable=🚂 💨/ride;unsuccessful=📉 😞;unsuitable=👗 🏔️;untalented=🎤 🙉;unthinkably=🤯 ❗;untie=👟 🪢;unto=➡️ 🙏;untreated=🩹 ❌;untrimmed=🌿 ✂️;unwilling=🙅 😒
unwise=🙃 🧠;unworldly=👼 🌟;upbringing=👨‍👩‍👧 📏;upgrade=🆙 📱;upright=🧍 ⬆️;urban=🏙️;user=🧑‍💻;usher=🎟️ 🔦;utility=💡 🚰;utter=💬 ‼️;utterly=💯 ❗;vaccine=💉 🛡️
valentine=💌 🌹;valid=✅ 🎫;vanish=🎩 💨/shrink;venture=🧭 💰;venue=🏟️ 📍;verbally=🗣️ 🔤;verse=📜 🎶;versus=🆚;veteran=🎖️ 👴;vibrate,vibration=📳/shake;vigor,vigorous,vigorously=💪 🔥;villa=🏡 🌴
vinegar=🍶 😖;violate=🚫 📜;virtue=😇 🌟;vital=💓 ❗;vitamin=🍊 💊;vocalist=🎤 🎶;vomit=🤮;vow=💍 ✋;wage=💵 📅;waist=👖 📏;waistcoat=🤵 🔘;walkabout=🚶 🌏
wallboard=🧱 📋;walnut=🌰;wartime=🪖 🕰️;wasp=🐝 ⚠️;waterproof=☔ 🧥;wearisome=😩 🔁;weave=🧶 🧺;wed=💒 💍;weed=🌿 🪴;welfare=🤝 🏥;well-balanced=⚖️ 🥗;well-built=🏋️ 🧱
well-paid=🤑 💼;western=🤠 🌵;wheat=🌾;whereas=↔️ 💬;whip=🐎 〰️;widow=👵 🕯️;width=↔️ 📏;wilderness=🏕️ 🐻;wink=😉;wipe=🧽 🪟;wit,witty=🧠 😄;withdraw,withdrawal=🏧 💵
wolf=🐺;wondrous=🌌 ✨;workaholic=🧑‍💻 ☕;workman=👷 🔧;worm=🪱;wreck=🚗 💥;x-ray=💀;yacht=🛥️/ride;yawn=🥱;yield=🌾 🤲;yummy=😋;zebra=🦓
zip=🤐 🧥;zoom=🔍 ↔️/grow;acceptance=🤝 ✅;achievable,achievement=laugh.up 🏔️ 🚩;additionally=➕;adjustment=🎚️ 🔧;admirable,admiration=shy.hold 🌟;advancement=⏩ 📈/slide;adventurous=🧭 🏕️;adviser=happy.point 💡;afterward,afterwards=🍽️ ➡️ ☕;ageless=🎂 🔢
agreement=laugh.point 👍;allowance=🟢 👍;annoyance,annoyed,bothersome,disturbance=angry.cover 🦟/shake;anxiously,uneasily=shock.cover 💭;appreciation,appreciative=shy.hold 💛;appropriately,properly,suitably=👕 ✅;arrival=🚆 📍/slide;artificially=🤖 🌷;athletic=🏃 🏅;atomic=⚛️/spin;attached=📎 📧/swing;attraction=🧲 👥
attractiveness=😍 🧲;authorize=✍️ 📚;backward=🔙/back;baggage=👜;baker=🧁 🔥;balanced=⚖️ 🧘/swing;banker=🏦;beautifully=🌹 ✨;bloody=🩸;blooming=🌼 ✨/grow;boiling=🍲 ♨️/shake;bony=🦴
brainstorming=🧠 ⚡;bravely=🦁 🛡️;breakable=🏺 💥/shake;breathless=😮‍💨 💨;breezy=🍃 😌/slide;brightly,lighting=💡 ✨;brilliantly,greatness=laugh.up 🌟;builder=👷 🧱;burial=⛏️ 🟫;burning=🔥 📄/shake;buyer=🛒 💵;caller=📞/shake
challenging=🧗 🔥;characterize=🦸 📖;cheeky=😊 👆;cheerful=laugh.up 📣;childish=🧒;citizenship=🧑 📇;classical=🎻 📜;clearness=💎 👀;climber=🧗 ⛰️;collector=🗃️ 🪙;columnist=🏛️ 📊;comfortably=laugh.hold 🛋️
communicative=💬 📡;completely,completion=✅ 💯;concentration=think.think 🎯;confidently=cool.strong ✨;confirmation=✅ 📩;confusing,confusion=shock.shrug ❓ ❔;consideration=think.think ⚖️;conveniently=🏪 👍;correction,correctness=✅ 👍;countless=🧮 #123;creation,creatively,creator=🎨 💡;crossing=🚶 🚦/slide
cultural=🏮 🥁;dangerously=⚠️ ☠️/shake;darkness=🌑 🔦;deadly=🥀 🕯️;dealer=🤝 📄;dependent=🔗 ⚖️;detailed=🔍 📄;developing,development=🌱 📈;disagreement=angry.shrug 👎;discovery,exploration,explorer=🔭 🗺️;dishonesty=🤥 🤫;divided,separately,separation=➗ 🍕
doubly,doubtful=think.think ❓;downward=⬇️/drop;dreamy=💤 💭;eastward=🧭 🌅;editorial=📝 🖊️;effective=💥 〰️;electrical,electricity=⚡ 🔌;encouragement,encouraging=happy.point 💪;engineering=👷 📐;enjoyable,enjoyment=laugh.up 🎶;environmental=🌳 🌍;essayist=📝 📄
establishment=🏗️ 🚩;excitedly=laugh.up 🎉;existence=🌍 ✔️;expectation,expected=📅 👀;experienced=🧠 🎒;expressive=😀 😢 😡;familiarize=😊 🏠;farming=🚜 🐄;fashionable=👗 👠;faulty=❌ 💻;fictional=📖 🐉;fighting=🥊 💥/shake
filling=🚰 🏺;fluently=cool.wave 💬 🌊;follower=👣 ➡️/ride;foolish=🤪 🎈;forbidden=🚫 ✋;frankly=😐 💬;freely=🆓 🎁;freezing=🥶 🧊;functional=⚙️ ✅;gardener,gardening=🌷 🏡;gently,softness=🪶 😌;global=🌐/spin
golfer=⛳ 🏌️;goodness,nicely=👍 😊;graceful=🩰 🌸;graduation=🎓 🎉/up;greeting=happy.wave 🤝;growing=🌱 ➡️ 🌳/grow;guitarist=🎸;hearing=👂 🔊;highly=🏔️ ⬆️;historic,historical=🏺 📜;holder=happy.hold 🧸;homeward=🏠 ❤️
honestly,honesty=happy.hold 💙;honorable=🎖️ 🙇;hopeful=🌈 🤞;ideally=💯 ✨;illness=🤒 🛏️;imaginary=💭 🦄;impression,impressive=😮 👏;improved,improvement=📈 ⭐/up;indoors=🧺 🐰/in;injured,injury=🤕 🩹;inspirational=💡 🎨;instantly=⚡ ⏱️
internationally=🌍 🤝;introduction=happy.point 🤝;inventor=💡 🔧;invitation=💌 🎉;islander=🏝️;jealously=angry.cover 💚;judgment=🧑‍⚖️ ⚖️;juicy=🧃 🍊;lastly=🏁 🔚;leadership=🚩 👥;learning=happy.hold 📚;loosely=👖 ↔️
madness=angry.strong 🔥/shake;magical=🪄 🎩;marriage=💍 💒;meaningful=📖 💡;memorable,memorial,memorize=🧠 📷;modernize=🏙️ 🤖;monthly=🗓️ #30;movement=📦 ➡️/slide;murderer=⚠️ 🚔;naturally=🌿 💧;necessarily=❗ ✅;neighborhood=🏠 👋 🏡
nervously,nervousness=shock.cover 💦/shake;newly=👟 ✨;noisily=📢 💥/shake;normally=🙂 👌;northward=🧭 ⬆️;noticeable=👀 📌;offender=🤬 💬;officially=📜 🏛️;oily=🛢️;operator=🕹️ ⚙️;opposition=angry.shrug ✋;originality,originally=🥇 📜
outsider=🏠 🚶/slide;parental=👨 👧;partnership=🤝 😊;patiently=laugh.hold ⏳;peacefully=🕊️ 🌿;personally,privately=🔐 👤;planning=🗒️ 📅;pleasantly=😌 🌸;politely,politeness=🙇 🙏;politically=🏛️ 🗳️;popularity=🔥 👍;powerfully,strengthen=💪 ⚡
precisely=🎯 💯;predictable,predictive,predictor=🔮 📈;preferable,preference=happy.hold ☕ 🍵;preparation=🎒 📋;prevention,preventive=✋ 🛡️;producer=🏭 📦;profitable=💰 📈/up;proudly=cool.strong 🏅;publication,publicly=👥 🏛️;publisher=📚 🖨️;purposeful=🎯 💭;reality=💯 ✅
realization=shock.point 💡;reasonable=❓ ➡️ 💡;recommendable,recommendation=happy.point 👍;recording=⏺️ 🎙️;relaxation,relaxing=laugh.down 🏖️;reminder=🔔 🧠/swing;replacement=🔄 🔋/spin;respectable=🙇 ⭐;responsible=↩️ 💬;retirement=👴 🏖️;rhythmic=🥁 🎶/shake;rocky=🪨
rolling=🎲/spin;rudely=😤 💢;sadness=sad.down 💧;safely=🛡️ ✅;scheduled=📅 🕒;seasonal=🌸 🍁 ❄️;secretly=🤫 🔐;sensation=👁️ 👂 👃;server=🍽️ 🙇;shadowy=👤 🌗;shaken,shaky=🥤 ↔️/shake;shiny=🌟 ✨
shocking=shock.up ⚡/shake;shopper=🏪 🛍️;shortness=📏 🤏;significantly=❗ ⭐;similarity,similarly=🍎 🍎;skilled,skillful=🛠️ ⭐;smoker=💨 🔥/up;southward=🧭 ⬇️;specialist,specialize,specially=🌟 🎁;spelling=🔤 ✍️;stormy=⛈️ 🌩️/shake;strangely,unusually,unusualness=👽 ❓
strictly=angry.point 📏;stylish,stylist=👗 😎;suddenly=⚡ 😮/shake;supporter,supportive=happy.point 🤗;surely=cool.point ✅;surprisingly=shock.up 🎁;survival,survivor=🏕️ ❤️;swimmer=🏊 🌊;symbolic=☮️ ❤️ ⭐;talented=strong.strong ⭐;tasty=👅 🍜;teaching=🧑‍🏫 📚
technological=🤖 💻;terribly=👎 😖;terrified=shock.up 👻/shake;thankful=shy.hold 🙏;thickly,thickness=📚 📏;thinker=think.think 💭;tighten,tightly=👖 😣;tiredness=sleepy.down 😩;trader=📦 🔄 💵;tricky=🃏 🎩;trusty=🤝 💙;truthful=✔️ 📄
uncomfortably=😣 🪑;understandable,understanding=laugh.point 💡;unfairly=⚖️ 😠;unhappiness=sad.down 😞;valuable=💎 🏷️;verbal=🔤 🏃;viewer=👀 🏞️;villager=🛖 🌾;violently=👊 💥/shake;voter=🗳️;walker=🚶 👣/ride;warmly=🧣 ☕
wasteful=🗑️ 🍔;weaken,weakly,weakness=😩 🪶;westward=🧭 🌇;widen=↔️ 🛣️;worrying=sad.cover 💭;worsen=📉 😖/drop;wrongly=❌ 📝;youthful=🧒 🌱
`;
addArt(KHO2_TEXT);
// Tự kiểm: mọi từ trong giáo trình có hình riêng, mọi nhân vật gọi tên đúng
for (const t of VOCAB) for (const w of t.words) if (!ART.has(w.w.toLowerCase()) && !w.art) console.error('LỖI art, thiếu hình:', w.w);
for (const [k, a] of ART) for (const p of a.pics) if (/^[a-z.]+$/.test(p) && !(FACE[p.split('.')[0]] && POSE[p.split('.')[1]])) console.error('LỖI art, sai nhân vật:', k, p);
