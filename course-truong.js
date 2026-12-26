// ĐỀ THI THEO LỚP 1 ĐẾN 12, VÀO LỚP 10 (THCS) VÀ TỐT NGHIỆP THPT. Toàn bộ tự soạn theo chủ điểm chương trình phổ thông 2018, không chép sách hay đề thật.
// "#" mã|tên|phút|số câu mỗi lần thi (bỏ trống: cả đề, giữ thứ tự). "=" lời dẫn phần. "p:" đoạn đọc của các câu ngay sau, dòng "-" để kết thúc đoạn.
// Câu hỏi: câu|đúng|sai|sai|(sai)|vì sao. [chữ] = gạch chân.
const TRUONG_TEXT = `
#1|Lớp 1|15|20
🍎 This is an ___.|apple|orange|egg|Tranh quả táo: apple.
🐱 It is a ___.|cat|dog|bird|Con mèo là cat.
🐶 It is a ___.|dog|cat|fish|Con chó là dog.
🐟 It is a ___.|fish|duck|cow|Con cá là fish.
📕 This is a ___.|book|pen|bag|Quyển sách là book.
✏️ This is a ___.|pencil|ruler|chair|Bút chì là pencil.
🎒 This is my ___.|bag|ball|bed|Cặp sách là bag.
⚽ This is a ___.|ball|kite|car|Quả bóng là ball.
🚗 It is a ___.|car|bus|bike|Ô tô là car.
☀️ I can see the ___.|sun|moon|star|Mặt trời là sun.
What colour is this? 🔴|red|blue|green|Red là màu đỏ.
What colour is this? 🔵|blue|yellow|red|Blue là màu xanh dương.
What colour is this? 🟡|yellow|black|pink|Yellow là màu vàng.
⭐⭐⭐ How many stars?|three|two|four|Có 3 ngôi sao: three.
🍌🍌🍌🍌🍌 How many bananas?|five|four|six|Có 5 quả chuối: five.
🐥 How many chicks?|one|two|three|Có 1 chú gà con: one.
You meet a friend. You say: ___|Hello!|Goodbye!|Thank you!|Chào khi gặp nhau: Hello.
You go home. You say: ___|Goodbye!|Hello!|Sorry!|Chào tạm biệt: Goodbye.
A friend gives you a sweet. 🍬 You say: ___|Thank you!|Sorry!|Hello!|Nhận quà thì cảm ơn: Thank you.
What's your name?|I'm Nam.|I'm six.|It's red.|Hỏi tên thì trả lời tên.
How old are you?|I'm six.|I'm Lan.|I'm fine.|How old hỏi tuổi.
👩 She is my ___.|mother|father|sister|Mother là mẹ.
👨 He is my ___.|father|brother|mother|Father là bố.
👁️👁️ These are my ___.|eyes|ears|hands|Đôi mắt là eyes.
👃 This is my ___.|nose|mouth|foot|Cái mũi là nose.
✋ This is my ___.|hand|head|leg|Bàn tay là hand.
Which word starts with B?|ball|cat|dog|Ball bắt đầu bằng B.
Which word starts with M?|milk|egg|hat|Milk bắt đầu bằng M.
🥛 I like ___.|milk|rice|cake|Cốc sữa là milk.
🌸 It is a ___.|flower|tree|leaf|Bông hoa là flower.
#2|Lớp 2|15|20
🍚 I like ___.|rice|bread|pizza|Bát cơm là rice.
🐘 It's an ___.|elephant|lion|tiger|Con voi là elephant.
🐒 It's a ___.|monkey|zebra|duck|Con khỉ là monkey.
🌧️ It is ___.|rainy|sunny|windy|Trời mưa là rainy.
☀️ It is ___.|sunny|rainy|snowy|Trời nắng là sunny.
👕 This is a ___.|shirt|hat|shoe|Cái áo là shirt.
👟 These are my ___.|shoes|socks|gloves|Đôi giày là shoes.
🏊 He can ___.|swim|run|sing|Bạn ấy đang bơi: swim.
🎤 She can ___.|sing|dance|jump|Cầm micro hát: sing.
🚲 It's a ___.|bike|bus|train|Xe đạp là bike.
🛏️ The bed is in the ___.|bedroom|kitchen|bathroom|Giường ở phòng ngủ.
🥛 The milk is ___ the glass.|in|on|under|Sữa ở trong cốc: in.
🧢 My hat is ___ my head.|on|under|in|Mũ đội ở trên đầu: on.
Seven and one is ___.|eight|nine|six|7 + 1 = 8.
Which word is 15?|fifteen|five|fifty|15 là fifteen, 50 là fifty.
Which word is 12?|twelve|twenty|two|12 là twelve.
What colour is a 🍋?|yellow|purple|blue|Quả chanh vàng: yellow.
What colour is the 🌿?|green|red|white|Lá cây màu xanh lá: green.
How many legs does a dog have?|four|two|six|Con chó có 4 chân.
Are you a student?|Yes, I am.|Yes, I do.|Yes, I can.|Hỏi Are you thì đáp I am.
Can you ride a bike?|Yes, I can.|Yes, I am.|Yes, it is.|Hỏi Can you thì đáp I can.
Is this your pen?|Yes, it is.|Yes, I am.|Yes, they are.|Is this thì đáp it is.
Do you like fish?|Yes, I do.|Yes, I am.|Yes, it is.|Do you thì đáp I do.
I have two ___.|cats|cat|a cat|Có hai con thì thêm s: cats.
This is ___ orange.|an|a|two|Orange bắt đầu bằng nguyên âm nên dùng an.
Your father's mother is your ___.|grandmother|sister|aunt|Grandmother là bà.
Which word is different?|table|dog|cat|bird|Table là cái bàn, còn lại là con vật.
Which word is different?|apple|red|blue|green|Apple là quả táo, còn lại là màu sắc.
🧍 Which one matches the picture?|Stand up!|Sit down!|Open your book!|Stand up là đứng lên.
📖 Which one matches the picture?|Open your book!|Close your book!|Stand up!|Open là mở.
#3|Lớp 3|25|20
Hello, Mai. How are you?|I'm fine, thank you.|I'm eight years old.|I'm Mai.|How are you hỏi sức khỏe.
What's this? 🖍️|It's a crayon.|They're crayons.|I'm a crayon.|Một đồ vật thì dùng It's.
___ are my friends, Linh and Ben.|These|This|That|Nhiều người ở gần thì dùng These.
What's ___ name? His name is Peter.|his|her|my|Câu đáp là His nên hỏi his.
She ___ my teacher.|is|are|am|She đi với is.
We ___ in class 3A.|are|is|am|We đi với are.
I have ___ eraser.|an|a|two|Eraser bắt đầu bằng nguyên âm e nên dùng an.
There ___ two windows in my classroom.|are|is|be|Hai cửa sổ là số nhiều nên dùng are.
☔ It's raining. I'm standing ___ my umbrella.|under|on|in|Đứng ở dưới cái ô: under.
What do you do at break time?|I play football.|I'm in the playground.|It's nine o'clock.|What do you do hỏi hoạt động.
What colour are your bags?|They're blue.|It's blue.|I'm blue.|Bags là số nhiều nên đáp They're.
May I go out, Miss?|Yes, you can.|Yes, I am.|Yes, it is.|Xin phép với May I, cô đáp you can.
How many brothers do you have?|I have one.|I'm one.|He is one.|How many hỏi số lượng.
How old is your sister?|She's five.|He's five.|I'm five.|Sister là em gái nên dùng She.
Would you like some juice?|Yes, please.|Yes, I am.|You're welcome.|Được mời thì đáp Yes, please.
What are you doing? I'm ___ a picture.|drawing|draw|draws|Đang làm: be + động từ thêm ing.
My father can ___ well.|cook|cooks|cooking|Sau can động từ giữ nguyên.
The living room is big. The kitchen is small. The living room is ___ than the kitchen.|bigger|big|the big|So sánh hơn thêm er: bigger than.
Which word is different?|happy|pen|ruler|book|Happy là vui, còn lại là đồ dùng học tập.
Which word is different?|kitchen|mother|father|brother|Kitchen là phòng bếp, còn lại là người trong nhà.
Which word is spelled correctly?|library|libary|liberry|Thư viện viết là library.
Put the words in order: is / my / This / school|This is my school.|This my is school.|My this is school.|Thứ tự: This is + my school.
Put the words in order: do / like / you / What|What do you like?|What you do like?|Do what you like?|Từ hỏi + do + chủ ngữ + động từ.
A lion is an animal. A rose is a ___.|flower|fruit|toy|Rose là hoa hồng.
=Read the text and answer the questions.
p:My name is Tom. I am eight years old. I have a small dog. Its name is Lucky. Lucky is black and white. We play in the garden every day.
How old is Tom?|Eight.|Nine.|Seven.|Bài viết: I am eight years old.
What pet does Tom have?|A dog.|A cat.|A bird.|Bài viết: I have a small dog.
What colour is Lucky?|Black and white.|Brown.|Black and brown.|Bài viết: Lucky is black and white.
Where do they play?|In the garden.|At school.|In the bedroom.|Bài viết: in the garden.
-
Mum: Time for bed! You: ___|Good night, Mum.|Good morning, Mum.|Good afternoon, Mum.|Đi ngủ thì chúc Good night.
I'm sorry I'm late.|That's all right.|You're welcome.|Yes, please.|Đáp lời xin lỗi: That's all right.
#4|Lớp 4|25|20
Where are you from?|I'm from Viet Nam.|I'm in Class 4B.|I'm at home.|Where from hỏi quê, nước.
What time do you get up?|At six o'clock.|On Monday.|In the kitchen.|What time hỏi giờ, dùng at.
I have English ___ Mondays.|on|in|at|Thứ trong tuần dùng on.
My birthday is ___ May.|in|on|at|Tháng dùng in.
What day is it today?|It's Tuesday.|It's sunny.|It's two o'clock.|What day hỏi thứ.
She ___ to school by bus every day.|goes|go|going|She ở hiện tại đơn: goes.
He ___ like fish.|doesn't|don't|isn't|He đi với doesn't.
What does your mother do?|She's a nurse.|She's cooking.|She's tall.|What does ... do hỏi nghề nghiệp.
Where does he work?|In a hospital.|He's a doctor.|At seven o'clock.|Where hỏi nơi chốn.
Where were you yesterday? I ___ at home.|was|am|were|Hôm qua, chủ ngữ I dùng was.
They ___ at the zoo last Sunday.|were|was|are|They ở quá khứ dùng were.
We ___ a cake yesterday.|made|make|makes|Hôm qua nên dùng quá khứ của make: made.
Can you play the piano? No, I ___.|can't|don't|am not|Hỏi Can thì đáp can't.
How ___ is this T-shirt? It's 80,000 dong.|much|many|old|Hỏi giá dùng How much.
My sister is ___ than me.|taller|tall|tallest|So sánh hơn: taller than.
What subject do you like? I like ___ because I love numbers.|maths|art|music|Yêu con số thì thích toán.
Let's ___ to the bookshop.|go|goes|going|Let's + động từ nguyên mẫu.
Why do you want to go to the bakery? Because I want to buy some ___.|bread|medicine|stamps|Bakery là tiệm bánh.
Which word is different?|farmer|Monday|Friday|Sunday|Farmer là nông dân, còn lại là thứ trong tuần.
Which word is different?|swimming pool|noodles|chicken|beef|Swimming pool là hồ bơi, còn lại là món ăn.
What's the weather like?|It's hot and windy.|I like summer.|It's Monday.|Weather like hỏi thời tiết.
⬅️ Turn ___ at the corner.|left|right|on|Rẽ trái là turn left.
Would you like to come to my party?|Yes, I'd love to.|Yes, I like.|Yes, I would like to come from.|Nhận lời mời: Yes, I'd love to.
There ___ a park near my house.|is|are|have|A park là số ít nên There is.
=Read the text and answer the questions.
p:Linda is from Australia. She is a pupil at Green Primary School. She gets up at half past six and has breakfast at seven. She goes to school by bike. In the afternoon, she plays badminton with her friends. In the evening, she helps her mother cook dinner.
Where is Linda from?|Australia.|America.|England.|Câu đầu: from Australia.
What time does she get up?|6:30.|7:00.|6:00.|Half past six là 6 giờ 30.
How does she go to school?|By bike.|By bus.|On foot.|Bài viết: by bike.
What does she do in the evening?|She helps her mother.|She plays badminton.|She does homework.|Câu cuối: helps her mother cook dinner.
-
Linda plays badminton ___ the afternoon.|in|on|at|In the morning, afternoon, evening.
A: Thank you very much. B: ___|You're welcome.|Yes, please.|I'm fine.|Đáp lời cảm ơn.
#5|Lớp 5|25|20
What's your address?|It's 25 Tran Phu Street.|I'm from Hue.|It's a big city.|Address hỏi địa chỉ.
I ___ my teeth twice a day.|brush|brushes|brushing|I ở hiện tại đơn giữ nguyên động từ.
How often do you go to the library?|Once a week.|At five o'clock.|By bus.|How often hỏi mức độ thường xuyên.
Where did you go last summer?|I went to Da Nang.|I go to Da Nang.|I'm going to Da Nang.|Did hỏi quá khứ: went.
What did you ___ at the party?|do|did|does|Sau did động từ về nguyên mẫu.
She ___ TV when I came home.|was watching|watches|is watching|Việc đang diễn ra trong quá khứ.
I ___ visit my grandparents this weekend.|will|did|am|Dự định, việc sắp tới dùng will.
What's the matter with you?|I have a headache.|I have a new bike.|I'm at school.|Matter hỏi bị làm sao.
You should ___ to the dentist.|go|goes|to go|Sau should động từ nguyên mẫu.
You ___ eat too many sweets. They are bad for your teeth.|shouldn't|should|must|Khuyên không nên: shouldn't.
Don't play with matches! You may get a ___.|burn|cold|toothache|Diêm có thể làm bỏng: burn.
What would you like to be in the future?|I'd like to be a pilot.|I like pilots.|I'm a pilot.|Would like to be nói ước mơ nghề nghiệp.
Why would you like to be a teacher?|Because I'd like to teach children.|In a school.|Every day.|Why trả lời bằng Because.
Which one is ___ exciting, life in the city or in the countryside?|more|most|much|So sánh hơn với tính từ dài: more.
Ha Noi is ___ than my village.|noisier|noisy|more noisy|Noisy đổi y thành i, thêm er.
How far is it from here to the museum?|It's about two kilometres.|It takes ten minutes ago.|You can take a bus.|How far hỏi khoảng cách.
How can I get to the zoo?|You can take a bus.|It's very big.|At eight o'clock.|How can I get to hỏi cách đi.
The pharmacy is ___ the bank and the post office.|between|next|opposite to|Ở giữa hai nơi: between.
What are you reading? I'm reading a story ___ Tam and Cam.|about|with|at|Story about: truyện về.
What's the main character like? She's ___.|kind|a dress|happy ending|What ... like hỏi tính cách.
Which word is different?|fever|doctor|nurse|teacher|Fever là sốt, còn lại là nghề nghiệp.
Which underlined part is pronounced differently?|h[ea]d|t[ea]ch|s[ea]t|r[ea]d a book now|Head đọc /ɛ/, còn lại đọc /iː/.
Put the words in order: did / How / you / there / get|How did you get there?|How you did get there?|Did how you get there?|Từ hỏi + did + chủ ngữ + động từ.
We went to Phu Quoc ___ plane.|by|on|with|Phương tiện: by plane.
=Read the text and answer the questions.
p:Last month, Minh's class went on a trip to Ba Vi National Park. They went by coach and arrived at nine in the morning. First, they walked in the forest and took photos. Then they had a picnic near a lake. In the afternoon, it rained, so they played games inside. Everyone was tired but happy.
How did the class get there?|By coach.|By train.|By plane.|Bài viết: They went by coach.
What did they do first?|They walked in the forest.|They had a picnic.|They played games.|First, they walked in the forest.
Why did they play games inside?|Because it rained.|Because they were tired.|Because it was late.|It rained, so they played games inside.
How did everyone feel?|Tired but happy.|Sad and tired.|Bored.|Câu cuối của đoạn.
-
A: Let's go for a picnic on Sunday. B: ___|Great idea!|You're welcome.|I'm sorry to hear that.|Đồng ý lời rủ: Great idea.
A: I've got a bad cold. B: ___|I'm sorry to hear that.|Congratulations!|Yes, please.|Nghe tin không vui thì chia sẻ.
#6|Lớp 6|35|20
Which underlined part is pronounced differently?|h[o]me|br[o]ther|m[o]nth|c[o]me|Home đọc /oʊ/, còn lại đọc /ʌ/.
Which final -s is pronounced differently?|book[s]|pen[s]|room[s]|chair[s]|Books đọc /s/, còn lại đọc /z/.
Which word has a different stress pattern?|computer|library|classroom|pencil|Computer nhấn âm 2, còn lại nhấn âm 1.
Listen! Someone ___ the piano.|is playing|plays|play|played|Listen! báo việc đang diễn ra.
My brother usually ___ his homework after dinner.|does|do|is doing|did|Usually dùng hiện tại đơn, he đi với does.
There ___ any milk in the fridge.|isn't|aren't|doesn't|don't|Milk không đếm được nên isn't.
The school is ___ the park, so I can see the park from my classroom.|opposite|between|under|among|Đối diện: opposite.
My best friend has long black ___.|hair|hairs|eye|noses|Hair khi nói mái tóc không thêm s.
Nga is very ___. She always makes new friends easily.|friendly|shy|quiet|boring|Dễ kết bạn là friendly.
What does your new teacher ___ like? She is tall and slim.|look|looks|is|do|What does ... look like hỏi ngoại hình.
Our neighbourhood is ___ than it was five years ago.|more crowded|crowdeder|most crowded|the crowded|Crowded là tính từ dài: more crowded.
Ha Long Bay is one of ___ places in Viet Nam.|the most beautiful|more beautiful|beautifuler|most beautiful|So sánh nhất có the most.
You ___ travel without a ticket. It's against the rules.|mustn't|must|should|can|Cấm thì dùng mustn't.
We should ___ our house before Tet.|clean|cleaning|to clean|cleans|Sau should là động từ nguyên mẫu.
How ___ sugar do we need for the cake?|much|many|few|any|Sugar không đếm được: much.
I'd like ___ apple and some grapes.|an|a|the an|some|Apple bắt đầu bằng nguyên âm: an.
We ___ to Sa Pa last winter. It was very cold.|went|go|have gone|will go|Last winter dùng quá khứ đơn.
___ you watch the football match last night?|Did|Do|Were|Have|Last night hỏi bằng Did.
I like comedies ___ they make me laugh.|because|but|so|or|Nêu lý do: because.
It was raining, ___ we stayed at home.|so|because|but|or|Nêu kết quả: so.
If we recycle more paper, we ___ more trees.|will save|save will|saved|are saving|Câu điều kiện loại 1: will + động từ.
In the future, robots ___ be able to do the housework.|will|are|do|did|Dự đoán tương lai: will.
A: What about going to the cinema tonight? B: ___|That sounds great.|I went there.|Yes, it was.|No, it isn't.|Đáp lời rủ rê.
A: Congratulations on winning the race! B: ___|Thank you.|Never mind.|Not at all, I lost.|You too.|Đáp lời chúc mừng: Thank you.
=Read the text and answer the questions.
p:My school is in the centre of the town. It has a large playground and more than thirty classrooms. We go to school five days a week, from Monday to Friday. My favourite place is the library because it is quiet and has a lot of interesting books. On Wednesday afternoons, I join the English club. We play word games, sing songs and talk about films. I think the club helps me speak English better.
Where is the school?|In the town centre.|In the countryside.|Near the beach.|Next to a cinema.|Câu đầu: in the centre of the town.
How many days a week do students go to school?|Five.|Six.|Four.|Seven.|Bài viết: five days a week.
Why does the writer like the library?|It is quiet and has interesting books.|It is very large.|It has a film club.|It is near the classroom.|Câu 4 nêu rõ lý do.
When does the English club meet?|On Wednesday afternoons.|On Monday mornings.|At weekends.|Every day.|Bài viết: On Wednesday afternoons.
What does the club help the writer do?|Speak English better.|Read faster.|Make films.|Sing well.|Câu cuối của đoạn.
-
Choose the sentence closest in meaning: No one in my class is taller than Nam.|Nam is the tallest in my class.|Nam is taller than me only.|Nam is as tall as my class.|Nam is not the tallest in my class.|Không ai cao hơn Nam tức Nam cao nhất.
#7|Lớp 7|35|20
Which final -ed is pronounced differently?|want[ed]|watch[ed]|help[ed]|wash[ed]|Wanted đọc /ɪd/, còn lại đọc /t/.
Which underlined part is pronounced differently?|c[a]ke|c[a]t|h[a]nd|b[a]d|Cake đọc /eɪ/, còn lại đọc /æ/.
Which word has a different stress pattern?|collect|hobby|garden|healthy|Collect nhấn âm 2, còn lại nhấn âm 1.
My sister enjoys ___ dolls. She has over fifty of them.|collecting|collect|to collecting|collects|Enjoy + V-ing.
He hates ___ early on cold mornings.|getting up|get up|got up|gets up|Hate + V-ing.
Eat more vegetables, ___ you will feel healthier.|and|but|or|so that|Mệnh lệnh + and + kết quả tốt.
My father ___ smoking two years ago and feels much better now.|gave up|took up|put on|turned off|Give up: bỏ một thói quen.
We ___ warm clothes for homeless children last winter.|donated|donate|are donating|have donated|Last winter dùng quá khứ đơn.
They have helped the elderly ___ 2020.|since|for|in|from|Since + mốc thời gian.
My taste in music is different ___ my brother's.|from|as|with|than|Different from.
This film is not ___ interesting as the book.|as|so than|more|than|So sánh ngang bằng: not as ... as.
Nam's house is the same ___ mine.|as|like|with|from|The same ... as.
How ___ is it from your house to school? About two kilometres.|far|long|often|much|Hỏi khoảng cách: how far.
Cyclists ___ wear helmets to protect their heads.|should|shouldn't|can't|needn't|Lời khuyên: should.
___ the film was long, everybody enjoyed it.|Although|Because|However|So|Hai vế trái ngược: although.
The acting was good. ___, the story was boring.|However|Although|Because|So|However đứng đầu câu, sau có dấu phẩy.
Diwali, the Festival of Lights, ___ in India every autumn.|takes place|is taken place|take place|took part|Take place không chia bị động.
A: ___ do they hold the festival? B: To thank the Rice God.|Why|When|Where|Who|Đáp án nêu mục đích nên hỏi Why.
Solar energy is a ___ source. It will never run out.|renewable|non-renewable|limited|dirty|Không bao giờ cạn: renewable.
We can save energy by ___ lights when leaving a room.|turning off|turn off|to turn off|turned off|By + V-ing.
At this time next week, we ___ on the beach.|will be lying|will lie|lie|are lying|At this time + tương lai: tương lai tiếp diễn.
This bike isn't hers. It's ___.|mine|my|me|I|Đại từ sở hữu thay cho my bike: mine.
A: Would you mind closing the door? B: ___|Not at all.|Yes, I would.|You're welcome.|Yes, please do.|Đồng ý với Would you mind: Not at all.
A: I think cycling is good for our health. B: ___|I agree with you.|It's kind of you.|Good luck.|Never mind.|Đồng tình với ý kiến.
=Read the text and answer the questions.
p:Last summer, a group of students from my school started a project called Green Saturday. Every Saturday morning, they meet at the school gate and pick up litter in the streets nearby. At first, there were only eight volunteers, but now more than sixty people take part, including parents and shop owners. The group also collects plastic bottles and sells them. They use the money to buy books for children in mountainous areas. "We are tired after each morning," says Hoa, the leader, "but when we see clean streets, we feel proud."
What do the volunteers do every Saturday morning?|Pick up litter.|Sell books.|Teach children.|Plant trees.|Câu 2: pick up litter in the streets nearby.
How many people take part now?|More than sixty.|Eight.|Exactly sixty.|About sixteen.|Now more than sixty people take part.
What do they use the money for?|To buy books for children.|To buy plastic bottles.|To clean the school.|To have a party.|They use the money to buy books.
How does Hoa feel when she sees clean streets?|Proud.|Bored.|Angry.|Worried.|Câu cuối: we feel proud.
The word "litter" in the text is closest in meaning to ___.|rubbish|leaves|flowers|letters|Litter là rác, giống rubbish.
-
Choose the sentence closest in meaning: It is not good to eat too much fast food.|You shouldn't eat too much fast food.|You should eat too much fast food.|You mustn't stop eating fast food.|You don't eat fast food.|Khuyên không nên: shouldn't.
#8|Lớp 8|35|20
Which underlined part is pronounced differently?|h[ou]r|c[ou]ntry|y[ou]ng|t[ou]ch|Hour đọc /aʊ/, còn lại đọc /ʌ/.
Which word has a different stress pattern?|disappear|festival|traffic|craftsman|Disappear nhấn âm 3, còn lại nhấn âm 1.
Which word has a different stress pattern?|tradition|countryside|leisure|custom|Tradition nhấn âm 2, còn lại nhấn âm 1.
My cousin is keen ___ doing puzzles in her free time.|on|in|of|at|Keen on: thích.
I fancy ___ a walk by the river this evening.|taking|take|to take|took|Fancy + V-ing.
Life in the countryside is ___ than life in the city.|more peaceful|peacefuler|most peaceful|the more peaceful|Tính từ dài: more peaceful than.
Farmers now work ___ than before thanks to machines.|more effectively|effectively|more effective|most effective|Bổ nghĩa động từ work nên cần trạng từ so sánh hơn.
The Hmong ___ their own language and customs.|have|has|having|is having|The Hmong chỉ cả dân tộc, số nhiều.
We should take ___ our shoes before entering the house.|off|on|up|over|Take off: cởi ra.
If you ___ enough sleep, you will feel tired at school.|don't get|won't get|didn't get|haven't got to|Vế if của điều kiện loại 1 dùng hiện tại đơn.
You won't pass the exam ___ you study harder.|unless|if|when|because|Unless = if not.
While she ___ dinner, the lights went out.|was cooking|cooked|is cooking|has cooked|Việc đang diễn ra thì việc khác xen vào.
They ___ in this village for ten years, and they still love it.|have lived|lived|live|are living|For ten years, vẫn còn: hiện tại hoàn thành.
The shop ___ at 9 a.m. every day, so don't come too early.|opens|is opening|will be open at|opened|Lịch cố định dùng hiện tại đơn.
Teenagers often feel ___ when they have too many tests.|stressed|stressful|stress|stressing|Người cảm thấy thì dùng đuôi ed.
Online shopping is convenient; ___, you can't try things on.|however|therefore|moreover|because|Hai ý trái ngược: however.
Many houses were destroyed ___ the flood.|by|from|with|of|Bị động: by + tác nhân.
The teacher said that the Earth ___ around the Sun.|goes|go|going|gone|Sự thật hiển nhiên không lùi thì.
She asked me ___ I had ever seen a UFO.|if|that|what|unless|Câu hỏi Yes/No tường thuật dùng if.
Lan said she ___ a science club the following week.|would join|will join|joins|has joined|Tường thuật: will thành would.
The boys made the kite ___, without any help.|themselves|theirselves|them|himself|Đại từ phản thân của the boys: themselves.
A: Can I try this shirt on, please? B: ___|Sure. The fitting room is over there.|No, I can't.|I'm just looking.|It costs a lot.|Nhân viên chỉ phòng thử đồ.
A: I'm afraid I've broken your cup. B: ___|Don't worry about it.|Well done.|Yes, please.|The same to you.|Đáp lời xin lỗi.
Find the mistake: He (A) [suggested] (B) [to go] (C) [camping] (D) [at] the weekend.|B|A|C|D|Suggest + V-ing: suggested going.
=Read the text and answer the questions.
p:When a strong earthquake happens, knowing what to do can save your life. If you are indoors, stay there. Drop to the floor, get under a strong table and hold on until the shaking stops. Keep away from windows, because broken glass is dangerous. Never use the lift. If you are outside, move to an open area far from buildings, trees and power lines. After the shaking stops, check whether anyone near you is hurt and listen to the radio for news. Families should also prepare an emergency kit with water, food, a torch and medicine.
What should you do if you are indoors?|Get under a strong table.|Run outside quickly.|Stand near a window.|Take the lift.|Bài viết: get under a strong table and hold on.
Why should you keep away from windows?|Broken glass can hurt you.|You may fall out.|It is cold there.|People can see you.|Because broken glass is dangerous.
Where should you go if you are outside?|To an open area.|Under a tree.|Into a building.|Near power lines.|Move to an open area.
Which of these is NOT mentioned in the emergency kit?|A blanket.|Water.|A torch.|Medicine.|Bài chỉ nêu water, food, torch, medicine.
What is the best title for the text?|Staying Safe in an Earthquake|Why Earthquakes Happen|The Strongest Earthquake|How to Build Safe Houses|Cả bài hướng dẫn cách giữ an toàn.
-
Choose the sentence closest in meaning: "I am reading a novel now," he said.|He said he was reading a novel then.|He said he is reading a novel now.|He said he had read a novel then.|He said I was reading a novel now.|Lùi thì: am reading thành was reading; now thành then.
#9|Lớp 9|40|20
Which underlined part is pronounced differently?|[ch]emist|[ch]ange|[ch]oose|tea[ch]|Chemist đọc /k/, còn lại đọc /tʃ/.
Which word has a different stress pattern?|community|artisan|heritage|Internet|Community nhấn âm 2, còn lại nhấn âm 1.
The firefighters arrived quickly and put ___ the fire.|out|off|on|up|Put out: dập tắt.
My grandparents' village is well known ___ its lacquerware.|for|with|about|of|Known for: nổi tiếng vì.
I don't know ___ to ask for help in this new city.|who|which|whose|what|Hỏi ai: who to ask.
She asked how ___ to the nearest bus stop.|to get|getting|get|gets|Từ hỏi + to V.
The more you practise, ___ your English becomes.|the better|better|the best|the good|So sánh kép: the more ..., the better ...
I wish I ___ more time to help you, but I'm too busy.|had|have|will have|have had|Ước trái hiện tại dùng quá khứ đơn.
If I ___ you, I would talk to the teacher about it.|were|am|will be|have been|Điều kiện loại 2: If I were you.
When I was small, I ___ to fly kites after school.|used|use|am used|was used|Used to V: thói quen trong quá khứ.
He is used to ___ up early because he works on a farm.|getting|get|got|gets|Be used to + V-ing: quen với việc.
By the time we got to the station, the train ___.|had left|has left|left already|leaves|Việc xảy ra trước một việc quá khứ: quá khứ hoàn thành.
The bridge ___ in 1902 is still used today.|built|building|was built|which built|Rút gọn mệnh đề bị động: built in 1902.
The woman ___ lives next door is a famous doctor.|who|which|whose|whom|Thay cho người, làm chủ ngữ: who.
This is the village ___ my father was born.|where|which|that|when|Chỉ nơi chốn: where.
Phong Nha Cave, ___ is in Quang Binh, attracts many visitors.|which|that|where|who|Sau dấu phẩy không dùng that.
English is spoken as a second language ___ many countries.|in|on|at|by|In + quốc gia.
It is suggested that every student ___ a reusable bottle.|bring|brings|brought|is bringing|Suggested that + S + động từ nguyên mẫu.
We decided ___ the trip because of the storm.|to cancel|cancelling|cancel|cancelled|Decide + to V.
Tourists should be ___ of pickpockets in crowded places.|aware|careful with|awareness|aware at|Be aware of.
Look at those clouds! It ___ rain.|is going to|will be|goes to|would|Dự đoán có dấu hiệu: be going to.
A: Shall we take a taxi? B: ___|I'd rather walk. It's not far.|Yes, I shall be a taxi.|No, I didn't.|You're right, I took it.|Đáp lời đề nghị, đưa ý khác.
Choose the word OPPOSITE in meaning to "ancient":|modern|old|historic|traditional|Ancient là cổ xưa, trái với modern.
Find the mistake: (A) [Despite] he was tired, he (B) [stayed] (C) [up late] to (D) [finish] the report.|A|B|C|D|Despite + danh từ; trước mệnh đề phải dùng Although.
=Read the text and answer the questions.
p:Learning a language with a phone app has become popular among teenagers. Apps are cheap, and learners can use them anywhere, even on a bus. Many apps also turn lessons into games, which keeps users interested. However, teachers warn that apps alone are not enough. Most of them focus on single words and short sentences, so learners get little practice in real conversation. Some users also stop after a few weeks because nobody checks their progress. The best way, experts say, is to use an app every day for vocabulary and to join a speaking club or talk with friends at least once a week.
What is the passage mainly about?|The good and bad sides of language apps.|How to make a language app.|Why teenagers like games.|The history of language learning.|Bài nêu cả lợi ích và hạn chế.
According to the passage, why do games help?|They keep users interested.|They teach grammar.|They are free.|They check progress.|Turn lessons into games, which keeps users interested.
What is a weakness of most apps?|They offer little practice in real conversation.|They are expensive.|They need a computer.|They have no vocabulary.|Learners get little practice in real conversation.
The word "them" in the passage refers to ___.|apps|teenagers|teachers|users|Learners can use them: them là apps.
What do experts advise?|Combining an app with speaking practice.|Using an app once a week.|Stopping using apps.|Learning only long sentences.|Dùng app mỗi ngày và nói mỗi tuần.
-
Choose the sentence closest in meaning: It's a pity I can't speak French.|I wish I could speak French.|I wish I can speak French.|I wish I spoke not French.|I hope I could speak French.|Ước trái hiện tại: could.
#10|Lớp 10|40|20
Which underlined part is pronounced differently?|br[ea]dwinner|cl[ea]n|t[ea]m|r[ea]son|Bread đọc /ɛ/, còn lại đọc /iː/.
Which word has a different stress pattern?|volunteer|benefit|family|household|Volunteer nhấn âm 3, còn lại nhấn âm 1.
In my family, my parents share the household ___ equally.|chores|works|jobs of|homeworks|Household chores: việc nhà.
My mother is the ___; she earns most of the money.|breadwinner|homemaker|housekeeper|caretaker|Người kiếm tiền chính: breadwinner.
We must cut down ___ plastic to reduce our carbon footprint.|on|off|in|of|Cut down on: cắt giảm.
The song was performed ___ a famous pop group.|by|with|from|of|Bị động: by.
Millions of trees ___ every year to make paper.|are cut down|cut down|are cutting down|have cut down|Cây bị chặt: bị động hiện tại đơn.
She ___ for the charity since she left school.|has worked|worked|works|is working|Since + mốc: hiện tại hoàn thành.
I was doing my homework ___ the phone rang.|when|while|until|as soon|Việc ngắn xen vào: when.
The invention ___ changed our lives most is the Internet.|that|who|whose|where|Thay cho vật: that.
Marie Curie, ___ discovered radium, won two Nobel Prizes.|who|that|which|whom|Mệnh đề không xác định, chỉ người: who.
It is important for young people ___ communication skills.|to develop|developing|develop|developed|It is + adj + for sb + to V.
We're looking forward to ___ from you soon.|hearing|hear|heard|be heard|Look forward to + V-ing.
Girls ___ be given the same chances as boys.|should|can't|needn't|would|Nêu điều nên làm: should.
Online learning allows students ___ at their own pace.|to study|studying|study|studied|Allow sb to V.
If people used public transport more, there ___ less pollution.|would be|will be|is|had been|Điều kiện loại 2: would + V.
He told me that he ___ the museum the day before.|had visited|visits|has visited|would visit|Lùi về quá khứ hoàn thành.
Ecotourism aims to ___ the environment while helping local people.|protect|damage|pollute|ignore|Du lịch sinh thái nhằm bảo vệ môi trường.
This laptop is ___ more expensive than that one, but it is worth it.|much|very|more|too|Much nhấn mạnh so sánh hơn.
Choose the word CLOSEST in meaning to "eliminate":|remove|create|allow|increase|Eliminate là loại bỏ.
Choose the word OPPOSITE in meaning to "permanent":|temporary|lasting|stable|constant|Permanent lâu dài, trái với temporary.
A: Would you like me to carry that box for you? B: ___|That's very kind of you.|I don't like it.|Yes, you would.|It's a box.|Nhận lời giúp đỡ.
Find the mistake: The (A) [number] of students (B) [are] (C) [increasing] (D) [every year].|B|A|C|D|The number of + danh từ số nhiều đi với động từ số ít: is.
Choose the sentence closest in meaning: They will build a new hospital here next year.|A new hospital will be built here next year.|A new hospital will build here next year.|A new hospital is built here next year.|A new hospital will be building here next year.|Bị động tương lai: will be + phân từ.
=Read the text and answer the questions.
p:Many teenagers think that volunteering is only about giving, but it also gives something back. Tuan, a tenth grader, spends two afternoons a week at a centre for the elderly. He reads newspapers aloud, plays chess with the residents and fixes their phones. "At first I was too shy to start a conversation," he admits. "Now I can talk to anyone." Volunteering has also helped him manage his time, because he must finish his schoolwork before each visit. Researchers have found that teenagers who volunteer regularly tend to feel less lonely and more confident. The key word is "regularly": a single day of helping is welcome, but lasting friendships and skills need time.
What is the main idea of the passage?|Volunteers also benefit from their work.|Old people need more phones.|Teenagers have too much schoolwork.|Volunteering takes too much time.|Câu đầu: it also gives something back.
Which activity does Tuan NOT do at the centre?|Cook meals.|Read newspapers.|Play chess.|Fix phones.|Bài không nhắc tới nấu ăn.
How has Tuan changed?|He has become more confident in talking.|He has become shy.|He has stopped studying.|He has bought a phone.|Now I can talk to anyone.
The word "residents" is closest in meaning to ___.|people living there|visitors|doctors|students|Residents là người sống ở đó.
What does the writer say about a single day of helping?|It is good but not enough for lasting results.|It is useless.|It is better than regular work.|It makes people lonely.|Is welcome, but lasting friendships and skills need time.
-
#11|Lớp 11|40|20
Which final -ed is pronounced differently?|need[ed]|wash[ed]|cook[ed]|laugh[ed]|Needed đọc /ɪd/, còn lại đọc /t/.
Which word has a different stress pattern?|communicate|population|generation|conversation|Communicate nhấn âm 2, còn lại nhấn âm 3.
To stay healthy, you should work ___ at least three times a week.|out|off|up|in|Work out: tập thể dục.
Bacteria can be killed by antibiotics, ___ viruses cannot.|but|so|or|because|Hai ý đối lập: but.
Parents should not ___ their children with others.|compare|comparing|compared|to compare|Should not + V nguyên mẫu.
My grandmother lets me ___ my own decisions.|make|to make|making|made|Let sb + V nguyên mẫu.
Conflicts often arise ___ parents and children see things differently.|when|unless|although|so that|Mâu thuẫn nảy sinh khi: when.
Smart cities use sensors ___ traffic more efficiently.|to manage|managing to|for manage|manage|To V chỉ mục đích.
The air in this area smells ___ after the rain.|fresh|freshly|freshness|freshen|Smell là động từ nối, đi với tính từ.
Viet Nam joined ASEAN ___ 28 July 1995.|on|in|at|from|Ngày cụ thể dùng on.
___ hard for the exam, she felt confident.|Having studied|Studied|To studying|Have studied|Việc xảy ra trước, cùng chủ ngữ: Having + phân từ.
She apologised for ___ late to the meeting.|being|be|to be|been|Giới từ for + V-ing.
Burning fossil fuels ___ to global warming.|contributes|contribute|contributing|are contributed|Chủ ngữ là V-ing nên động từ số ít.
The government has taken ___ to reduce air pollution.|measures|ways out|steps up|actions on|Take measures: thực hiện biện pháp.
It was in Hue ___ I first tried this dish.|that|where|which|when|Câu chẻ: It was ... that.
Not only ___ the city clean, but they also planted flowers.|did they keep|they kept|they did keep|kept they|Đảo ngữ sau Not only.
He is the only student ___ the scholarship this year.|to win|winning of|who win|won|The only + danh từ + to V.
Old buildings should ___ for future generations.|be preserved|preserve|be preserving|have preserve|Bị động với modal.
She can cook, ___ she can also bake well.|and|or|nor|because|Thêm ý cùng chiều: and.
Young people are becoming more independent, ___ is a good sign.|which|that|what|who|Which thay cho cả mệnh đề trước.
Choose the word CLOSEST in meaning to "crucial":|very important|difficult|harmful|unusual|Crucial là rất quan trọng.
Choose the word OPPOSITE in meaning to "urban":|rural|modern|crowded|central|Urban thuộc thành thị, rural thuộc nông thôn.
A: I've decided to take a gap year. B: ___|Really? What are you going to do?|Yes, you should have.|I didn't take it.|It was last year.|Tỏ ra quan tâm và hỏi thêm.
Find the mistake: The students (A) [who] (B) [has] finished the test (C) [may] (D) [leave] the room.|B|A|C|D|Who thay cho students nên dùng have.
Choose the sentence closest in meaning: "Why don't we join the cooking class?" said Mai.|Mai suggested joining the cooking class.|Mai asked why we joined the cooking class.|Mai refused to join the cooking class.|Mai told us not to join the cooking class.|Why don't we là lời gợi ý: suggest + V-ing.
=Read the text and answer the questions.
p:Leaving home for university is exciting, but it can be a shock. For the first time, students have to cook, manage money and look after their own health. Surveys show that many first-year students run out of money before the end of the month, usually because they do not record small daily expenses such as snacks and drinks. Counsellors recommend starting early. A teenager who plans a weekly budget, does the laundry and prepares simple meals at sixteen will find life at eighteen far easier. Parents can help by stepping back: giving advice when asked, but allowing their children to make mistakes and learn from them.
What is the passage mainly about?|Preparing teenagers for independent life.|Choosing a good university.|Cooking healthy meals.|Earning money at university.|Cả bài nói về chuẩn bị sống tự lập.
Why do many first-year students run out of money?|They don't keep track of small expenses.|Their parents stop helping.|They buy expensive books.|They eat in restaurants every day.|They do not record small daily expenses.
The phrase "stepping back" is closest in meaning to ___.|being less involved|walking away angrily|going home|giving more money|Lùi lại, bớt can thiệp.
What does "them" at the end of the passage refer to?|mistakes|parents|children|meals|Learn from them: học từ mistakes.
Which statement is TRUE?|Practising life skills early makes university life easier.|Parents should make all decisions.|Students should start budgeting at university.|Laundry is the hardest skill.|A teenager who plans ... will find life far easier.
-
#12|Lớp 12|40|20
Which underlined part is pronounced differently?|m[a]jor|c[a]reer|[a]bout|[a]gree|Major đọc /eɪ/, còn lại đọc /ə/.
Which word has a different stress pattern?|environment|biography|graduation|philosophy|Graduation nhấn âm 3, còn lại nhấn âm 2.
She dropped ___ of college to start her own business.|out|off|down|away|Drop out of: bỏ học giữa chừng.
He devoted his whole life to ___ wild animals.|protecting|protect|be protected|protected|Devote sth to + V-ing.
By the end of next year, they ___ the new metro line.|will have completed|will complete|have completed|complete|By the end of + tương lai: tương lai hoàn thành.
The report must ___ before noon.|be submitted|submit|be submitting|have submit|Bị động với must.
We had our house ___ last month.|repainted|repaint|repainting|to repaint|Have sth done: nhờ người khác làm.
___ she known about the job earlier, she would have applied.|Had|If|Should|Were|Đảo ngữ điều kiện loại 3.
The company is looking for candidates ___ are good at teamwork.|who|which|whom|whose|Chỉ người, làm chủ ngữ: who.
The harder you work, ___ you are to succeed.|the more likely|more likely|the most likely|likely more|So sánh kép.
Artificial intelligence is capable ___ processing huge amounts of data.|of|to|in|for|Capable of + V-ing.
Fake news spreads quickly ___ people share it without checking.|because|although|despite|unless|Nêu lý do.
You'd better ___ your sources before writing the article.|check|to check|checking|checked|Had better + V nguyên mẫu.
Living in a multicultural society helps us become more ___.|open-minded|narrow-minded|absent-minded|single|Sống đa văn hóa giúp cởi mở hơn.
The film is based ___ a true story.|on|in|at|from|Be based on.
She is said ___ three languages fluently.|to speak|speaking|speak|spoken|Be said to V.
Many species are ___ the verge of extinction.|on|in|at|under|On the verge of: bên bờ.
He has made a great ___ to medical research.|contribution|contribute|contributor|contributing|Sau tính từ great cần danh từ chỉ việc: contribution.
It's high time we ___ using single-use plastic.|stopped|stop|will stop|have stopped|It's high time + quá khứ đơn.
Choose the word CLOSEST in meaning to "enhance":|improve|reduce|delay|hide|Enhance là nâng cao.
Choose the word OPPOSITE in meaning to "reluctant":|willing|unhappy|careful|slow|Reluctant miễn cưỡng, trái với willing.
A: Do you mind if I open the window? B: ___|No, go ahead.|Yes, I do it.|I opened it.|Not yet.|Không phiền: No, go ahead.
Find the mistake: Lifelong learning (A) [helps] people (B) [adapting] to changes (C) [in] the (D) [job market].|B|A|C|D|Help sb + (to) V: adapt.
Choose the sentence closest in meaning: He didn't bring a map, so he got lost.|If he had brought a map, he wouldn't have got lost.|If he brought a map, he wouldn't get lost.|If he didn't bring a map, he would get lost.|Unless he had brought a map, he wouldn't have got lost.|Trái quá khứ: điều kiện loại 3.
Choose the sentence closest in meaning: The last time I saw her was in 2020.|I haven't seen her since 2020.|I didn't see her in 2020.|I have seen her since 2020.|I hadn't seen her for 2020.|Lần cuối gặp là 2020: haven't seen ... since.
=Read the text and answer the questions.
p:Not long ago, a degree was seen as the end of learning and the beginning of work. That line has now blurred. Because technology changes so quickly, skills learned at twenty may be outdated by thirty. Companies therefore value workers who keep learning, whether through evening classes, online courses or projects of their own. Lifelong learning is not only about careers, however. Studies suggest that older adults who take up a new language or instrument keep their memory sharper for longer. The greatest barrier is rarely ability; it is time. Successful learners tend to set small goals, such as fifteen minutes a day, rather than wait for a free weekend that never comes.
What does "That line has now blurred" mean?|Learning and working are no longer clearly separate.|Degrees are no longer given.|People stop working earlier.|Work is harder to find.|Ranh giới giữa học và làm không còn rõ.
Why do companies value workers who keep learning?|Skills quickly become outdated.|They ask for lower pay.|They have more degrees.|They work at weekends.|Skills learned at twenty may be outdated by thirty.
What benefit for older adults is mentioned?|A sharper memory.|More free time.|A higher salary.|Better sleep.|Keep their memory sharper for longer.
According to the passage, the greatest barrier to learning is ___.|lack of time|lack of ability|high cost|old age|The greatest barrier is rarely ability; it is time.
What would the writer most likely advise?|Study a little every day.|Wait until you have a free weekend.|Give up work to study.|Take one long course.|Small goals, such as fifteen minutes a day.
-
#V1|Vào lớp 10, đề 1|60|
=Pronunciation: choose the word whose underlined part is pronounced differently.
Which word is different?|w[a]ter|m[a]p|pl[a]n|h[a]bit|Water đọc /ɔː/, còn lại đọc /æ/.
Which word is different?|visit[ed]|play[ed]|clean[ed]|open[ed]|Visited đọc /ɪd/, còn lại đọc /d/.
=Stress: choose the word with a different stress pattern.
Which word is different?|begin|happen|offer|listen|Begin nhấn âm 2, còn lại nhấn âm 1.
Which word is different?|develop|celebrate|decorate|organize|Develop nhấn âm 2, còn lại nhấn âm 1.
=Choose the correct word or phrase to complete each sentence.
My uncle has worked as a tour guide ___ ten years.|for|since|in|during|For + khoảng thời gian.
We were having dinner when the lights ___ out.|went|go|were going|have gone|Việc ngắn xen vào dùng quá khứ đơn.
Bat Trang is a craft village ___ people make beautiful pottery.|where|which|who|when|Chỉ nơi chốn: where.
If it ___ tomorrow, the match will be put off.|rains|will rain|rained|rain|Vế if điều kiện loại 1: hiện tại đơn.
She is ___ at cooking, so everyone loves her dishes.|good|keen|interested|fond|Good at.
Remember ___ the door before you leave.|to lock|locking|lock|locked|Remember to V: nhớ phải làm.
The test was ___ difficult that nobody finished it on time.|so|such|too|very|So + adj + that.
Would you prefer tea ___ coffee?|or|than|with|but|Lựa chọn giữa hai thứ: or.
We should use ___ plastic bags to protect the environment.|fewer|less|much|a little|Bags đếm được số nhiều: fewer.
My brother ___ the piano since he was six.|has played|plays|played|is playing|Since: hiện tại hoàn thành.
The children were ___ about the trip to the zoo.|excited|exciting|excite|excitement|Người cảm thấy: excited.
These days, many teenagers ___ on their phones for information.|rely|look|turn|put|Rely on: dựa vào.
=Choose the most suitable response.
A: Could you tell me the way to the post office? B: ___|Sure. Go straight and turn right.|Yes, I could.|It closes at five.|I sent a letter.|Chỉ đường cho người hỏi.
A: I passed my driving test! B: ___|Well done!|Never mind.|What a pity!|Good luck!|Chúc mừng thành tích: Well done.
=Choose the word CLOSEST or OPPOSITE in meaning to the underlined part.
CLOSEST in meaning: The view from the top was [amazing].|wonderful|boring|strange|ugly|Amazing là tuyệt vời.
CLOSEST in meaning: We need to [find out] when the train leaves.|discover|forget|hide|decide|Find out là tìm ra, tìm hiểu.
OPPOSITE in meaning: The instructions are very [simple].|complicated|easy|clear|short|Simple đơn giản, trái với complicated.
OPPOSITE in meaning: He is always [polite] to customers.|rude|kind|friendly|quiet|Polite lịch sự, trái với rude.
=Find the underlined part that needs correction.
(A) [Neither] Lan nor her sister (B) [like] (C) [eating] (D) [seafood].|B|A|C|D|Neither ... nor chia theo chủ ngữ gần: likes.
I'm (A) [looking] forward (B) [to see] you (C) [at] the party (D) [on] Sunday.|B|A|C|D|Look forward to + V-ing: to seeing.
=Read the passage and choose the correct word for each blank.
p:Night markets are popular in many Vietnamese cities. They usually open (1) ___ six in the evening and close around midnight. Visitors can buy clothes, souvenirs and, most importantly, street food. Many people come not only to shop (2) ___ to enjoy the lively atmosphere. If you visit a night market, you should (3) ___ care of your bag, because the streets are often crowded. It is also a good idea to ask the price before you order. Sellers are friendly, and many of them can speak a (4) ___ English.
Blank (1)|at|in|on|for|Giờ cụ thể dùng at.
Blank (2)|but also|and too|or else|so that|Not only ... but also.
Blank (3)|take|make|do|give|Take care of.
Blank (4)|little|few|lot|many|A little + danh từ không đếm được.
-
=Read the passage and answer the questions.
p:Every spring, a small village in Quang Nam holds a kite competition. It began in 1998, when a teacher wanted his pupils to spend less time watching television. Only twelve children joined that first year. Today teams come from five provinces, and some of the kites are longer than a bus. Each team must design and build its own kite using bamboo and paper; plastic is not allowed. Judges give points for beauty, for the time the kite stays in the air and for teamwork. Last year's winners were four sisters, who spent two months on a dragon kite. They gave their prize money to the village school to buy new books.
Why did the teacher start the competition?|To get pupils away from the television.|To earn money for the school.|To sell bamboo kites.|To teach history.|Wanted his pupils to spend less time watching television.
What is NOT allowed in making a kite?|Plastic.|Bamboo.|Paper.|Teamwork.|Plastic is not allowed.
Which of these do the judges NOT consider?|The price of the kite.|Its beauty.|Its time in the air.|Teamwork.|Bài không nói tới giá.
The word "They" in the last sentence refers to ___.|the four sisters|the judges|the pupils|the kites|Người thắng là bốn chị em.
What did the winners do with their prize?|They gave it to the school.|They bought a bus.|They built a new kite.|They went on a trip.|Gave their prize money to the village school.
What is the passage mainly about?|A village kite competition.|How to make a dragon.|Television in the past.|A school in the city.|Cả bài kể về cuộc thi diều.
=Choose the sentence closest in meaning to the given one.
"I will call you tonight," Nam said to me.|Nam told me he would call me that night.|Nam told me he will call me tonight.|Nam said me he would call that night.|Nam asked me to call him that night.|Will thành would, tonight thành that night.
This is the first time I have eaten sushi.|I have never eaten sushi before.|I ate sushi the first time.|I have eaten sushi once before.|I didn't eat sushi before then.|Lần đầu tiên nghĩa là trước đó chưa từng.
People speak English all over the world.|English is spoken all over the world.|English was spoken all over the world.|English is speaking all over the world.|English has spoken all over the world.|Bị động hiện tại đơn.
She is too young to drive a car.|She isn't old enough to drive a car.|She is old enough to drive a car.|She is so young that she can drive a car.|She isn't young enough to drive a car.|Too young = not old enough.
=Choose the sentence that best combines the two given ones.
Mai was ill. She went to school.|Although Mai was ill, she went to school.|Because Mai was ill, she went to school.|Mai was ill, so she went to school.|Mai was ill if she went to school.|Hai ý trái ngược: although.
I met a man. He lives in Canada.|I met a man who lives in Canada.|I met a man which lives in Canada.|I met a man he lives in Canada.|I met a man whose lives in Canada.|Người, làm chủ ngữ: who.
#V2|Vào lớp 10, đề 2|60|
=Pronunciation: choose the word whose underlined part is pronounced differently.
Which word is different?|mou[th]|wea[th]er|fa[th]er|toge[th]er|Mouth đọc /θ/, còn lại đọc /ð/.
Which word is different?|watch[es]|lik[es]|hop[es]|writ[es]|Watches đọc /ɪz/, còn lại đọc /s/.
=Stress: choose the word with a different stress pattern.
Which word is different?|relax|modern|local|famous|Relax nhấn âm 2, còn lại nhấn âm 1.
Which word is different?|environment|agriculture|necessary|television|Environment nhấn âm 2, còn lại nhấn âm 1.
=Choose the correct word or phrase to complete each sentence.
I wish my father ___ so hard. He looks tired.|didn't work|doesn't work|won't work|hasn't worked|Ước trái hiện tại: quá khứ đơn.
The book ___ I borrowed from Lan is very funny.|which|who|whose|where|Thay cho vật: which.
You can improve your English by ___ to podcasts.|listening|listen|to listen|listened|By + V-ing.
Turn down the TV, please. The baby ___.|is sleeping|sleeps|slept|has slept|Việc đang diễn ra lúc nói.
Our school is going to ___ a charity fair next month.|hold|make up|take place|happen|Hold: tổ chức.
Nobody was at home, ___?|were they|was he|weren't they|wasn't it|Nobody mang nghĩa phủ định, dùng they: were they.
Hanoi is famous ___ its street food.|for|of|with|about|Famous for.
The weather was terrible; ___, we enjoyed our holiday.|nevertheless|therefore|because|besides that|Trái ngược: nevertheless.
She made me ___ the whole story again.|tell|to tell|telling|told|Make sb + V nguyên mẫu.
He drives ___ than his brother.|more carefully|more careful|most carefully|carefully|So sánh trạng từ.
Many old houses in the town ___ into cafes recently.|have been turned|have turned|were turning|are turned|Recently + bị động: have been turned.
There is ___ university near my house.|a|an|the one|some|University phát âm bắt đầu bằng /j/ nên dùng a.
=Choose the most suitable response.
A: Do you fancy going swimming this afternoon? B: ___|I'd love to, but I have a lesson.|I went swimming.|Yes, it was fun.|You're welcome.|Từ chối lịch sự lời rủ.
A: Your English is really good. B: ___|Thanks. I practise every day.|No problem.|I'm sorry.|So do you.|Đáp lời khen.
=Choose the word CLOSEST or OPPOSITE in meaning to the underlined part.
CLOSEST in meaning: The meeting was [put off] because of the storm.|delayed|started|finished|arranged|Put off là hoãn.
CLOSEST in meaning: It is [essential] to drink enough water.|necessary|possible|unusual|expensive|Essential là cần thiết.
OPPOSITE in meaning: The museum's entrance is [free].|paid|cheap|open|closed|Free miễn phí, trái với phải trả tiền.
OPPOSITE in meaning: Prices have [increased] this year.|fallen|risen|changed|stayed|Tăng, trái với giảm.
=Find the underlined part that needs correction.
My friend (A) [asked] me (B) [where] (C) [did I buy] that (D) [lovely] hat.|C|A|B|D|Câu hỏi tường thuật không đảo ngữ: where I had bought.
There (A) [are] too (B) [much] cars (C) [on] the roads (D) [nowadays].|B|A|C|D|Cars đếm được: too many.
=Read the passage and choose the correct word for each blank.
p:Sleep is as important (1) ___ food for teenagers. Doctors say that people your age need eight to ten hours a night, but many get only six. One reason is the phone. The light from the screen makes the brain think it is still daytime, (2) ___ it becomes harder to fall asleep. Try to (3) ___ your phone in another room at least thirty minutes before bed. Reading a book or taking a warm shower can also help you (4) ___.
Blank (1)|as|than|like|so|So sánh ngang bằng: as important as.
Blank (2)|so|although|because|unless|Nêu kết quả: so.
Blank (3)|leave|leaving|left|leaves|Try to + V nguyên mẫu.
Blank (4)|relax|relaxing|relaxed|relaxation|Help sb + V nguyên mẫu.
-
=Read the passage and answer the questions.
p:When Ms. Hien opened her small bookshop in Can Tho, friends told her that nobody bought paper books any more. She did not listen. Instead of competing with online stores on price, she offered something they could not: a place to meet. On Tuesdays, writers read their stories aloud. On Fridays, children listen to fairy tales in both Vietnamese and English. Customers may also swap an old book for another one for free. After three years, the shop has not made her rich, but it pays its bills, and it has become the heart of the neighbourhood. "People come for a book," Ms. Hien says, "and they stay for a conversation."
What did Ms. Hien's friends think?|A bookshop would not succeed.|Books were too cheap.|She should open online.|She should write stories.|Nobody bought paper books any more.
What does her shop offer that online stores cannot?|A place to meet.|Lower prices.|Faster delivery.|More books.|A place to meet.
When do children listen to fairy tales?|On Fridays.|On Tuesdays.|At weekends.|Every evening.|On Fridays, children listen to fairy tales.
The word "swap" is closest in meaning to ___.|exchange|sell|borrow|lose|Swap là đổi.
Which statement is TRUE about the shop?|It earns enough to pay its bills.|It has made her very rich.|It closed after three years.|It sells only English books.|It pays its bills.
What does Ms. Hien mean in the last sentence?|The shop brings people together.|Customers talk too loudly.|Her books are too long.|People don't buy books.|Người ta ở lại để trò chuyện.
=Choose the sentence closest in meaning to the given one.
They started learning English five years ago.|They have learned English for five years.|They learned English for five years.|They have started English since five years.|They haven't learned English for five years.|Bắt đầu 5 năm trước và còn học: hiện tại hoàn thành.
"Where do you live?" the policeman asked me.|The policeman asked me where I lived.|The policeman asked me where did I live.|The policeman asked me where do I live.|The policeman told me where I lived.|Tường thuật câu hỏi: không đảo ngữ, lùi thì.
Hoa runs faster than anyone else in her class.|Hoa is the fastest runner in her class.|Hoa runs as fast as her class.|Someone in her class runs faster than Hoa.|Hoa isn't the fastest runner in her class.|Nhanh hơn mọi người tức nhanh nhất.
Study hard or you will fail the exam.|If you don't study hard, you will fail the exam.|If you study hard, you will fail the exam.|Unless you fail the exam, you study hard.|You study hard because you fail the exam.|Or nghĩa là nếu không thì.
=Choose the sentence that best combines the two given ones.
The coffee was very hot. I couldn't drink it.|The coffee was too hot for me to drink.|The coffee was hot enough for me to drink.|The coffee was so hot that I drank it.|The coffee was not hot because I couldn't drink it.|Too + adj + for sb + to V.
He was tired. He kept working.|In spite of being tired, he kept working.|Because of being tired, he kept working.|He was tired, so he kept working.|He was so tired that he kept working.|In spite of + V-ing: mặc dù.
#T1|Tốt nghiệp THPT, đề 1|50|
=Read the advertisement and choose the best option for each blank from 1 to 6.
p:SUNRISE LANGUAGE CLUB
Do you want to speak English with (1) ___? Join our weekend club! We offer small classes (2) ___ by experienced teachers, and every lesson focuses (3) ___ real conversation. Members can also use our (4) ___ free of charge. Sign up before 30 June (5) ___ a 20% discount. Don't miss this chance to (6) ___ friends and improve your skills at the same time!
Blank (1)|confidence|confident|confidently|confide|Sau giới từ with cần danh từ.
Blank (2)|taught|teaching|to teach|which taught|Rút gọn bị động: classes taught by.
Blank (3)|on|at|in|for|Focus on.
Blank (4)|online learning library|library online learning|learning online library|library learning online|Trật tự: tính từ bổ nghĩa đứng trước danh từ chính library.
Blank (5)|to get|getting|get|got|To V chỉ mục đích.
Blank (6)|make|do|have got|take|Make friends.
-
=Read the announcement and choose the best option for each blank from 7 to 12.
p:HOW TO CUT FOOD WASTE AT HOME
Every year, families throw away a large (7) ___ of food that could still be eaten. Here are some simple tips. Plan your meals and write a shopping list; (8) ___, you will buy only what you need. Store food properly and check the use-by dates. Do not (9) ___ leftovers; turn them into soup or fried rice instead. Some shops sell "ugly" vegetables at lower prices, while (10) ___ give them to charities. Small (11) ___ like these can save money and protect the planet. Remember to (12) ___ your ideas with your neighbours!
Blank (7)|amount|number|few|majority|Food không đếm được: a large amount of.
Blank (8)|in this way|in contrast|on the other hand|despite this|Nêu kết quả của cách làm: in this way.
Blank (9)|throw away|give in|look after|turn up|Throw away: vứt đi.
Blank (10)|others|another|the other|other|Some ... others: một số khác, đứng một mình.
Blank (11)|changes|exchanges|damages|chances|Small changes: thay đổi nhỏ.
Blank (12)|share|divide up|separate|spend|Share your ideas: chia sẻ ý tưởng.
-
=Put the sentences in order to make a complete conversation, letter or paragraph.
a. Lan: Really? What did you see there?  b. Ben: I went to the Museum of Ethnology.  c. Lan: Hi, Ben. What did you do last weekend?|c – b – a|a – b – c|b – c – a|c – a – b|Chào hỏi, trả lời, rồi hỏi tiếp.
a. Mum: Then ask your teacher for some advice after class.  b. Mum: What's wrong, dear? You look worried.  c. Son: I've got a presentation tomorrow and I feel nervous.  d. Son: Good idea. I'll do that.  e. Son: I have, but I still forget my words.  f. Mum: Have you practised it?|b – c – f – e – a – d|b – e – f – c – a – d|f – e – b – c – a – d|b – c – a – e – f – d|Hỏi thăm, nêu lý do, hỏi đã tập chưa, đáp, khuyên, nhận lời.
Dear Anna,  a. I especially loved the cooking class you arranged for us.  b. Thank you so much for looking after me during my stay in London.  c. I hope you can visit me in Hanoi next year so I can return your kindness.  d. I arrived home safely last night.  e. My family were delighted with the cake we baked together.  Love, Mai|d – b – a – e – c|b – c – a – d – e|a – e – d – b – c|c – d – b – a – e|Báo đã về, cảm ơn, kể kỷ niệm, chi tiết bánh, rồi mời.
a. As a result, I can now talk to foreign visitors without feeling shy.  b. I used to be afraid of speaking English in public.  c. Then a friend persuaded me to join a volunteer guide team.  d. At first I only smiled and pointed, but I learned new phrases every week.  e. Looking back, joining that team was the best decision of my school years.|b – c – d – a – e|c – b – a – d – e|b – a – c – d – e|e – b – d – c – a|Trước kia, bước ngoặt, quá trình, kết quả, nhìn lại.
a. These gardens cool the air and give residents a place to relax.  b. Many cities are running out of space for parks.  c. However, they need regular care, so owners must plan carefully.  d. One solution is to grow plants on the roofs of buildings.  e. With good planning, green roofs could change the way our cities look and feel.|b – d – a – c – e|d – b – c – a – e|b – a – d – e – c|a – c – b – d – e|Vấn đề, giải pháp, lợi ích, hạn chế, kết luận.
=Read the passage and choose the best option for each blank from 18 to 22.
p:Tran Thi Mai, (18) ___, has become an unlikely star of the internet. Her videos show her cooking traditional dishes in a clay kitchen in Ben Tre. She began filming in 2021, when her grandson gave her an old phone. (19) ___. Within a year, half a million people were following her. What makes the videos special is their slow pace. There is no loud music, and Mai rarely looks at the camera. (20) ___, viewers hear the sound of rain, chickens and boiling water. Many followers live abroad and say that (21) ___. Mai does not earn much from her channel, but she is pleased that young people are writing to ask for recipes. "(22) ___," she says, "someone has to teach the grandchildren."
Blank (18)|a 74-year-old grandmother from the Mekong Delta|is a 74-year-old grandmother|who she is 74 years old|whose age 74|Cụm danh từ đồng vị, câu đã có động từ has become.
Blank (19)|At first, only her neighbours watched|Because only her neighbours watched|Only watching by her neighbours|To be watched at first by neighbours|Cần một câu hoàn chỉnh có chủ ngữ và động từ.
Blank (20)|Instead|As a result of|Despite|Unless|Thay vì nhạc lớn, người xem nghe tiếng mưa: Instead.
Blank (21)|the videos remind them of home|reminding them of home the videos|the videos which remind them of home|remind the videos of their home|Sau say that cần mệnh đề đầy đủ.
Blank (22)|If these dishes are to survive|These dishes surviving are|So that these dishes survived|Without these dishes survive|Mệnh đề điều kiện hợp nghĩa với someone has to teach.
-
=Read the passage and answer questions 23 to 30.
p:In many Vietnamese cities, the morning traffic is as loud as a concert. Noise is often treated as a small annoyance, yet doctors now regard it as a serious threat to health. People who live beside busy roads sleep badly even when they believe they are used to the sound. Their bodies continue to release stress hormones, which over time can raise blood pressure and damage the heart.
Children are affected too. A study of schools near an airport found that pupils in the noisiest classrooms were several months behind in reading. When the airport moved, their scores improved, which suggests that the harm can be reversed.
Solutions do exist. Trees and walls along roads absorb some sound, and quieter road surfaces reduce it further. Electric buses are almost silent at low speeds. Some cities have even created "quiet zones" around hospitals, where drivers who use their horns are fined. The cheapest solution, however, costs nothing: drivers could simply stop using their horns when there is no danger.
Which is the best title for the passage?|Noise: A Hidden Danger in the City|Why Airports Should Move|The History of the Car Horn|How to Enjoy City Concerts|Cả bài bàn về tiếng ồn đô thị và tác hại.
The word "annoyance" in paragraph 1 is closest in meaning to ___.|irritation|pleasure|danger|illness|Annoyance là sự khó chịu.
What does the word "it" in paragraph 1 ("regard it as") refer to?|noise|health|traffic|a concert|Doctors regard noise as a threat.
According to paragraph 1, people living beside busy roads ___.|sleep poorly even if they think they are used to the noise|never notice any noise|sleep better over time|have lower blood pressure|Sleep badly even when they believe they are used to the sound.
What happened after the airport moved?|Pupils' reading scores improved.|Pupils changed schools.|The classrooms became noisier.|Teachers left the area.|Their scores improved.
Which of the following is NOT mentioned as a solution?|Banning motorbikes|Planting trees|Using electric buses|Creating quiet zones|Bài không nói cấm xe máy.
The word "reversed" in paragraph 2 is OPPOSITE in meaning to ___.|made permanent|undone|repaired|corrected|Reversed là đảo ngược được, trái với thành vĩnh viễn.
What does the writer suggest in the last sentence?|Changing drivers' habits is a free solution.|Horns should be cheaper.|Drivers need more danger training.|Quiet zones cost too much.|Dừng bấm còi khi không cần thì không tốn tiền.
-
=Read the passage and answer questions 31 to 40.
p:[1] For most of history, a person who forgot a fact had to live with the gap. Today the answer is seconds away on a phone, and psychologists have begun to ask what this does to memory. Their experiments point to a pattern often called "digital forgetting": when people expect that information will be saved, they remember it less well. What they do remember is where to find it.
[2] Critics see this as a decline. If students store nothing in their heads, they argue, there is nothing to think with. Understanding a poem or solving a problem in physics depends on linking new ideas to ones already known. A person who must look up every word will never enjoy a novel.
[3] Others are more relaxed. Humans have always placed knowledge outside the mind, first in songs, then in books. The Greek philosopher Socrates worried that writing itself would weaken memory, yet writing allowed people to build on the thoughts of strangers. In the same way, a phone may free the mind for tasks that machines do badly, such as judging, imagining and caring.
[4] The truth probably lies in how the tool is used. Research on learning shows that trying to recall an answer before checking it strengthens memory, even when the first attempt is wrong. The danger, then, is not the search box but the habit of reaching for it too soon. A few seconds of effort turn the phone from a replacement for memory into a partner.
Where in paragraph 1 is the idea of "digital forgetting" explained?|After the phrase "digital forgetting"|Before the word "phone"|In the first sentence|It is not explained|Phần giải thích đứng ngay sau dấu hai chấm.
The word "gap" in paragraph 1 refers to ___.|a missing piece of knowledge|a space between two people|a broken phone|a period of history|Quên một điều nghĩa là có chỗ trống kiến thức.
According to paragraph 1, when people expect information to be saved, they ___.|remember where it is rather than the information itself|remember it better|stop using phones|write it in books|What they do remember is where to find it.
Which best paraphrases the sentence "If students store nothing in their heads, there is nothing to think with"?|Thinking requires some knowledge already in memory.|Students think too much about storage.|Students with good memories never think.|Nothing is worth remembering.|Muốn suy nghĩ thì phải có sẵn kiến thức.
Which best summarises paragraph 3?|People have long kept knowledge outside the mind, and this can bring benefits.|Socrates invented writing to help memory.|Books are better than phones.|Machines are good at imagining and caring.|Đoạn 3 nêu quan điểm lạc quan, lấy ví dụ bài hát, sách, chữ viết.
Why does the writer mention Socrates?|To show that similar fears existed in the past|To prove that writing harms memory|To explain Greek history|To criticise philosophers|Nỗi lo tương tự từng có với chữ viết.
The word "recall" in paragraph 4 is closest in meaning to ___.|remember|repeat aloud|cancel|write down|Recall là nhớ lại.
Which of the following is TRUE according to paragraph 4?|Trying to remember before searching is helpful even if you are wrong.|Wrong answers always damage memory.|Searching immediately is the best way to learn.|Phones should be banned in schools.|Even when the first attempt is wrong.
What can be inferred from the passage?|The effect of phones on memory depends on users' habits.|Phones will soon replace teachers.|Older people have worse memories.|Memory is no longer needed.|The truth probably lies in how the tool is used.
Which best summarises the whole passage?|Phones change how we remember, but used wisely they can support memory rather than replace it.|Phones destroy memory and should be avoided by all students.|Human memory has not changed since the time of Socrates.|Searching online is always better than remembering facts.|Bài cân nhắc hai phía rồi kết luận dùng đúng cách.
-
#T2|Tốt nghiệp THPT, đề 2|50|
=Read the leaflet and choose the best option for each blank from 1 to 6.
p:VOLUNTEER WITH OCEAN FRIENDS!
Are you worried (1) ___ plastic in our seas? Ocean Friends is looking for (2) ___ volunteers this summer. You will help clean beaches, record data and give talks to tourists (3) ___ know little about sea life. No experience is needed, as full (4) ___ will be provided. We ask only that you (5) ___ at least one morning a week. To apply, please (6) ___ the online form by 15 May.
Blank (1)|about|for|with|of|Worried about.
Blank (2)|enthusiastic young|young enthusiastic of|enthusiasm young|youngly enthusiastic|Hai tính từ bổ nghĩa cho volunteers: ý kiến trước, tuổi sau.
Blank (3)|who|which|whose|whom|Tourists là người, làm chủ ngữ: who.
Blank (4)|training|trainer|trained|trainee|Cần danh từ chỉ việc đào tạo.
Blank (5)|spare|spend up|waste|lose|Spare a morning: dành ra một buổi sáng.
Blank (6)|fill in|fill up with|put on|turn into|Fill in the form: điền đơn.
-
=Read the announcement and choose the best option for each blank from 7 to 12.
p:SCHOOL LIBRARY: NEW RULES FROM SEPTEMBER
The library will stay open until 7 p.m. on weekdays (7) ___ students can study after class. Each student may borrow up to five books (8) ___ a time. Books must (9) ___ within two weeks; otherwise, a small fee will be charged. Mobile phones should be switched to silent mode, and phone calls are not (10) ___ inside. A number of new computers have been installed, (11) ___ students may use for research only. We would (12) ___ it if everyone kept the tables clean. Thank you!
Blank (7)|so that|in order to|because of|even if|Chỉ mục đích, sau là mệnh đề: so that.
Blank (8)|at|in|on|for|At a time: mỗi lần.
Blank (9)|be returned|return|be returning|have returned|Bị động với must.
Blank (10)|allowed|let|agreed|accepted to|Be allowed: được phép.
Blank (11)|which|that|what|where|Mệnh đề không xác định sau dấu phẩy: which.
Blank (12)|appreciate|thank|enjoy that|admire|We would appreciate it if: mẫu nhờ lịch sự.
-
=Put the sentences in order to make a complete conversation, letter or paragraph.
a. Nam: Thanks. I'll try it this evening.  b. Nam: My laptop has become really slow.  c. Rose: Have you tried deleting some old files?|b – c – a|a – b – c|c – a – b|b – a – c|Nêu vấn đề, gợi ý, cảm ơn.
a. Interviewer: And why did you leave your last job?  b. Applicant: Thank you for inviting me.  c. Interviewer: Good morning. Please take a seat.  d. Applicant: The company moved to another city.  e. Interviewer: I see. When could you start with us?|c – b – a – d – e|b – c – a – e – d|a – d – c – b – e|c – a – b – d – e|Mời ngồi, cảm ơn, hỏi lý do nghỉ, trả lời, hỏi ngày bắt đầu.
Dear Mr. Brown,  a. Unfortunately, two of the lamps were broken when the box arrived.  b. I would be grateful if you could replace them as soon as possible.  c. I am writing about the order I received on 3 March.  d. I have attached photos of the damage and a copy of the receipt.  e. I look forward to your reply.  Yours sincerely, Le Hoa|c – a – d – b – e|a – c – b – d – e|c – b – a – e – d|d – c – a – b – e|Lý do viết, vấn đề, bằng chứng, yêu cầu, kết thư.
a. By the end of the month, I was reading for half an hour without noticing.  b. So I decided to read just two pages before bed each night.  c. Last year I realised I had not finished a single book since primary school.  d. The first few evenings were hard, because I kept checking my phone.  e. It taught me that small habits matter more than big plans.|c – b – d – a – e|b – c – a – d – e|c – d – b – e – a|d – a – c – b – e|Nhận ra, quyết định, khó khăn, tiến bộ, bài học.
a. For example, a shop can use it to answer simple questions at midnight.  b. Artificial intelligence is changing customer service.  c. Still, customers with complicated problems usually prefer to talk to a person.  d. It can deal with thousands of messages at once and never gets tired.  e. The most successful companies therefore combine the two.|b – d – a – c – e|b – c – e – d – a|d – a – b – e – c|a – b – d – c – e|Chủ đề, ưu điểm, ví dụ, hạn chế, kết luận.
=Read the passage and choose the best option for each blank from 18 to 22.
p:Bamboo has been used in Viet Nam for thousands of years, but (18) ___. It grows faster than any tree, needs little water and (19) ___. A young company in Thanh Hoa, (20) ___, now makes bicycles from bamboo. The frames are light and absorb the shocks of rough roads. (21) ___, each bicycle takes about forty hours of work. The price is therefore higher than that of an ordinary model. The founders are not discouraged. They believe that (22) ___.
Blank (18)|it is now attracting new attention|now attracting new attention it|which is attracting new attention|having attracted new attention|Sau but cần một mệnh đề đầy đủ.
Blank (19)|can be harvested without killing the plant|harvesting without killing the plant|to harvest without killing the plant|which harvested without killing the plant|Song song với grows, needs: động từ chia.
Blank (20)|founded by three engineers in 2019|which founding by three engineers|three engineers founded it|was founded by three engineers|Rút gọn mệnh đề bị động.
Blank (21)|Because every frame is made by hand|Every frame is made by hand|Despite made by hand|Making by hand every frame|Mệnh đề lý do nối với mệnh đề chính.
Blank (22)|buyers will pay more for a product that lasts|buyers paying more for a lasting product|that buyers will pay for lasting|to pay more for a product that lasts|Sau believe that cần mệnh đề đầy đủ.
-
=Read the passage and answer questions 23 to 30.
p:Working four days a week for the same pay sounds like a dream, but dozens of companies have now tested it. In one large trial, staff worked 32 hours instead of 40, and managers agreed to judge results rather than hours at the desk. After six months, most firms reported that income had stayed the same or grown slightly. Sick days fell sharply, and fewer workers left.
How was this possible? Teams cut long meetings, used technology for routine tasks and protected quiet hours for difficult work. "We discovered how much time we had been wasting," one manager admitted.
The idea does not suit everyone. Hospitals, restaurants and factories need people to be present, so a shorter week may mean hiring extra staff. Some employees also found the four days exhausting, because the same amount of work was squeezed into less time. Supporters reply that the plan fails only when companies reduce hours without changing how work is organised.
What is the passage mainly about?|The results and limits of a four-day working week|How to find a well-paid job|Why meetings are important|The history of the working day|Bài nêu kết quả và hạn chế của tuần làm 4 ngày.
In the trial, managers agreed to judge ___.|what workers achieved|how long workers stayed|how many meetings were held|who took sick days|Judge results rather than hours at the desk.
The word "sharply" in paragraph 1 is closest in meaning to ___.|considerably|slowly|slightly|painfully|Fell sharply: giảm mạnh.
Which of the following is NOT mentioned as a way to save time?|Working at weekends|Cutting long meetings|Using technology|Having quiet hours|Bài không nói làm cuối tuần.
The word "exhausting" in paragraph 3 is OPPOSITE in meaning to ___.|relaxing|tiring|difficult|boring|Exhausting là kiệt sức, trái với relaxing.
Why may the plan be difficult for hospitals?|They need staff to be there all the time.|Their workers dislike technology.|They have too many meetings.|They cannot judge results.|Need people to be present.
The word "it" in paragraph 1 refers to ___.|the four-day week|the same pay|a dream job|a company|Tested it: thử tuần làm 4 ngày.
According to supporters, the plan succeeds when ___.|companies also change the way work is organised|companies only reduce hours|workers do more in less time without help|managers count hours carefully|Fails only when hours are cut without changing how work is organised.
-
=Read the passage and answer questions 31 to 40.
p:[1] A museum used to be a quiet building where visitors looked at objects behind glass. Touching was forbidden, labels were long, and children were often bored. Over the last two decades, many museums have changed their approach. They now invite visitors to handle copies, walk through sound and light, or wear headsets that rebuild a lost temple around them.
[2] The reasons are partly financial. Public money has shrunk in many countries, so museums must attract larger crowds. Yet there is also an educational argument. People remember an experience better when several senses are involved, and a visitor who has ground rice with a stone tool understands ancient life in a way that no label can offer.
[3] Not everyone is delighted. Some historians complain that technology steals attention from the objects themselves. A crowd may queue for twenty minutes to try a headset and then walk past a genuine two-thousand-year-old drum without a glance. Equipment is also costly to maintain, and nothing looks sadder than a dark screen with a sign saying "out of order".
[4] The best museums seem to begin with a question rather than a gadget. What do we want visitors to wonder about? If a screen helps them look more closely at the drum, it belongs in the room. If it merely entertains, it can stay in the box. Technology, in other words, should be a window, not a wall.
What does paragraph 1 mainly describe?|How museums have changed|Why children dislike history|How to build a temple|The rules of old museums only|Từ yên tĩnh sang tương tác.
The word "handle" in paragraph 1 is closest in meaning to ___.|touch and hold|buy|draw|manage a company|Handle copies: cầm, chạm bản sao.
The word "them" at the end of paragraph 1 refers to ___.|visitors|headsets|museums|objects|Rebuild a temple around them: quanh khách tham quan.
According to paragraph 2, why do museums need larger crowds?|They receive less public money.|Their buildings are bigger.|Children have more free time.|Labels are cheaper.|Public money has shrunk.
Why does the writer mention grinding rice with a stone tool?|To show how experience helps understanding|To explain an old recipe|To suggest that labels are too heavy|To criticise ancient tools|Ví dụ cho việc học qua nhiều giác quan.
Which best paraphrases "technology steals attention from the objects themselves"?|Visitors notice the technology more than the real objects.|Thieves use technology to steal objects.|Objects are more modern than technology.|Technology protects valuable objects.|Công nghệ làm khách ít để ý hiện vật.
Which best summarises paragraph 3?|Technology can distract visitors and is expensive to keep working.|Visitors enjoy waiting for headsets.|Old drums should be repaired.|Historians want more screens.|Hai điểm trừ: gây xao lãng và tốn kém.
The word "merely" in paragraph 4 is closest in meaning to ___.|only|hardly|really|cheaply|Merely là chỉ, đơn thuần.
What does the writer mean by "a window, not a wall"?|Technology should help people see the objects better.|Museums need more windows.|Screens should cover the walls.|Visitors should stay outside.|Cửa sổ giúp nhìn vào, bức tường thì che khuất.
Which best summarises the whole passage?|Museums are becoming interactive, but technology works best when it serves the objects.|Museums should return to silence and long labels.|Technology has made museums cheaper to run.|Children should not be allowed in museums.|Kết luận: công nghệ phải phục vụ hiện vật.
-
`;
