// Từ vựng theo chủ đề. Mỗi dòng: từ|nghĩa|câu ví dụ|dịch, thêm |hình nếu kho hình art*.js chưa có từ đó. Dòng "#": cấp độ|tên chủ đề.
// Thêm từ hoặc chủ đề mới ở cuối file; đừng đổi tên chủ đề cũ (tiến độ lưu theo tên).
const VOCAB_TEXT = `
#A1|Chào hỏi và bản thân
name|tên|What's your name?|Bạn tên gì?
meet|gặp, làm quen|Nice to meet you.|Rất vui được gặp bạn.
from|từ, đến từ|I'm from Vietnam.|Tôi đến từ Việt Nam.
live|sống, ở|I live in a small apartment.|Tôi sống trong một căn hộ nhỏ.
age|tuổi|We are the same age.|Chúng tôi bằng tuổi nhau.
single|độc thân|I'm still single.|Tôi vẫn còn độc thân.
job|công việc, nghề|She has a new job.|Cô ấy có công việc mới.
hobby|sở thích|My hobby is taking photos.|Sở thích của tôi là chụp ảnh.
language|ngôn ngữ|How many languages do you speak?|Bạn nói được mấy thứ tiếng?
country|đất nước|What country are you from?|Bạn đến từ nước nào?
#A1|Gia đình và bạn bè
parents|bố mẹ|My parents live in the countryside.|Bố mẹ tôi sống ở quê.
brother|anh trai, em trai|My brother is taller than me.|Em trai tôi cao hơn tôi.
sister|chị gái, em gái|I have one older sister.|Tôi có một chị gái.
husband|chồng|Her husband cooks very well.|Chồng cô ấy nấu ăn rất ngon.
wife|vợ|His wife works at a bank.|Vợ anh ấy làm ở ngân hàng.
relative|họ hàng|We visit our relatives at Tet.|Chúng tôi thăm họ hàng dịp Tết.
friend|bạn bè|He is my best friend.|Cậu ấy là bạn thân nhất của tôi.
neighbor|hàng xóm|Our neighbors are very kind.|Hàng xóm của chúng tôi rất tốt bụng.
grandmother|bà|My grandmother tells great stories.|Bà tôi kể chuyện rất hay.
together|cùng nhau|We eat dinner together every night.|Tối nào chúng tôi cũng ăn cơm cùng nhau.
#A1|Thời gian
today|hôm nay|What are you doing today?|Hôm nay bạn làm gì?
tomorrow|ngày mai|See you tomorrow!|Mai gặp nhé!
yesterday|hôm qua|I called you yesterday.|Hôm qua tôi đã gọi cho bạn.
early|sớm|I get up early.|Tôi dậy sớm.
late|muộn|Sorry I'm late.|Xin lỗi tôi đến muộn.
always|luôn luôn|She always smiles.|Cô ấy lúc nào cũng cười.
usually|thường thường|I usually have lunch at noon.|Tôi thường ăn trưa lúc 12 giờ.
sometimes|thỉnh thoảng|Sometimes I work at home.|Thỉnh thoảng tôi làm việc ở nhà.
never|không bao giờ|He never drinks coffee.|Anh ấy không bao giờ uống cà phê.
weekend|cuối tuần|Any plans for the weekend?|Cuối tuần có kế hoạch gì không?
#A1|Đồ ăn thức uống
breakfast|bữa sáng|I had noodles for breakfast.|Tôi ăn sáng bằng mì.
rice|cơm, gạo|I eat rice every day.|Ngày nào tôi cũng ăn cơm.
chicken|thịt gà|The chicken is delicious.|Món gà ngon lắm.
beef|thịt bò|I'd like the beef noodle soup.|Cho tôi một phở bò.
vegetable|rau củ|Eat more vegetables.|Hãy ăn nhiều rau hơn.
fruit|trái cây|What's your favorite fruit?|Bạn thích trái cây nào nhất?
hungry|đói|I'm so hungry.|Tôi đói quá.
thirsty|khát|Are you thirsty?|Bạn có khát không?
sweet|ngọt|This tea is too sweet.|Trà này ngọt quá.
spicy|cay|I can't eat spicy food.|Tôi không ăn cay được.
#A1|Nhà cửa
room|căn phòng|My room is on the second floor.|Phòng tôi ở tầng hai.
kitchen|nhà bếp|Mom is in the kitchen.|Mẹ đang ở trong bếp.
bathroom|phòng tắm|Where's the bathroom?|Nhà vệ sinh ở đâu vậy?
bed|giường|I'm still in bed.|Tôi vẫn còn trên giường.
door|cửa ra vào|Please close the door.|Làm ơn đóng cửa giúp.
window|cửa sổ|Can I open the window?|Tôi mở cửa sổ được không?
key|chìa khóa|I can't find my keys.|Tôi không tìm thấy chìa khóa.
floor|sàn nhà, tầng|My phone fell on the floor.|Điện thoại của tôi rơi xuống sàn.
fridge|tủ lạnh|There's milk in the fridge.|Có sữa trong tủ lạnh.
rent|thuê; tiền thuê nhà|The rent is too high here.|Tiền thuê nhà ở đây cao quá.
#A1|Động từ mỗi ngày 1
go|đi|Let's go home.|Mình về nhà thôi.
get|lấy, nhận được|Did you get my message?|Bạn nhận được tin nhắn của tôi chưa?
make|làm, tạo ra|I'll make some coffee.|Tôi sẽ pha cà phê.
take|cầm, lấy, mất (thời gian)|It takes ten minutes.|Mất mười phút.
want|muốn|What do you want to eat?|Bạn muốn ăn gì?
need|cần|I need some help.|Tôi cần giúp một chút.
know|biết|I don't know the answer.|Tôi không biết câu trả lời.
think|nghĩ|I think so.|Tôi nghĩ vậy.
say|nói|What did he say?|Anh ấy đã nói gì?
give|đưa, cho|Give me a minute.|Cho tôi một phút.
#A1|Động từ mỗi ngày 2
wait|đợi|Wait for me!|Đợi tôi với!
help|giúp đỡ|Can you help me?|Bạn giúp tôi được không?
buy|mua|I want to buy a new phone.|Tôi muốn mua điện thoại mới.
pay|trả tiền|I'll pay this time.|Lần này để tôi trả.
find|tìm thấy|I found your wallet.|Tôi tìm thấy ví của bạn rồi.
use|sử dụng|Can I use your charger?|Tôi dùng sạc của bạn được không?
call|gọi điện|I'll call you later.|Lát tôi gọi lại cho bạn.
start|bắt đầu|What time does it start?|Mấy giờ thì bắt đầu?
finish|hoàn thành, xong|I finished work at six.|Tôi xong việc lúc sáu giờ.
sleep|ngủ|I didn't sleep well.|Tôi ngủ không ngon.
#A1|Tính từ cơ bản
big|to, lớn|That's a big problem.|Đó là một vấn đề lớn.
small|nhỏ|These shoes are too small.|Đôi giày này nhỏ quá.
new|mới|Is that a new haircut?|Tóc mới cắt à?
cheap|rẻ|This place is cheap and good.|Chỗ này vừa rẻ vừa ngon.
expensive|đắt|It's too expensive for me.|Nó đắt quá so với tôi.
easy|dễ|It's easier than it looks.|Nó dễ hơn vẻ ngoài.
difficult|khó|The test was difficult.|Bài kiểm tra khó thật.
busy|bận|I'm a bit busy right now.|Giờ tôi hơi bận.
tired|mệt|You look tired.|Trông bạn mệt đấy.
ready|sẵn sàng|Are you ready to go?|Bạn sẵn sàng đi chưa?
#A1|Thời tiết
weather|thời tiết|How's the weather today?|Hôm nay thời tiết thế nào?
hot|nóng|It's so hot outside.|Ngoài trời nóng quá.
cold|lạnh|I hate cold weather.|Tôi ghét trời lạnh.
rain|mưa|It's going to rain.|Trời sắp mưa rồi.
sunny|nắng|It's a sunny day.|Hôm nay trời nắng.
cloudy|nhiều mây|It was cloudy all morning.|Cả sáng trời nhiều mây.
wind|gió|The wind is really strong.|Gió mạnh thật.
umbrella|cái ô, cái dù|Don't forget your umbrella.|Đừng quên mang ô.
season|mùa|Autumn is my favorite season.|Mùa thu là mùa tôi thích nhất.
wet|ướt|My shoes are wet.|Giày tôi ướt hết rồi.
#A1|Đi lại
bus|xe buýt|I missed the bus.|Tôi lỡ xe buýt rồi.
train|tàu hỏa|The train leaves at nine.|Tàu chạy lúc chín giờ.
motorbike|xe máy|I go to work by motorbike.|Tôi đi làm bằng xe máy.
drive|lái xe|Can you drive?|Bạn biết lái xe không?
walk|đi bộ|Let's walk, it's not far.|Đi bộ đi, không xa đâu.
station|nhà ga, bến|Where is the bus station?|Bến xe buýt ở đâu?
ticket|vé|Two tickets, please.|Cho tôi hai vé.
airport|sân bay|How long to the airport?|Đến sân bay mất bao lâu?
traffic|giao thông, xe cộ|The traffic is terrible today.|Hôm nay đường đông kinh khủng.
arrive|đến nơi|We arrived at midnight.|Chúng tôi đến nơi lúc nửa đêm.
#A1|Quần áo và mua sắm
shirt|áo sơ mi|I like your shirt.|Tôi thích cái áo của bạn.
shoes|giày|I need new shoes.|Tôi cần đôi giày mới.
wear|mặc, đeo|What should I wear?|Tôi nên mặc gì đây?
size|cỡ|Do you have a bigger size?|Có cỡ lớn hơn không?
color|màu sắc|What color do you like?|Bạn thích màu gì?
price|giá tiền|The price is on the back.|Giá ghi ở mặt sau.
sale|đợt giảm giá|Everything is on sale.|Mọi thứ đang giảm giá.
store|cửa hàng|The store closes at ten.|Cửa hàng đóng cửa lúc mười giờ.
try on|mặc thử|Can I try this on?|Tôi mặc thử cái này được không?
change|đổi; tiền thối lại|Keep the change.|Khỏi thối lại.
#A1|Cơ thể và sức khỏe
head|đầu|My head hurts.|Tôi đau đầu.
hand|bàn tay|Wash your hands first.|Rửa tay trước đã.
eye|mắt|My eyes are tired.|Mắt tôi mỏi quá.
stomach|dạ dày, bụng|My stomach hurts.|Tôi đau bụng.
sick|ốm|I feel sick today.|Hôm nay tôi thấy ốm.
doctor|bác sĩ|You should see a doctor.|Bạn nên đi khám bác sĩ.
medicine|thuốc|Take this medicine twice a day.|Uống thuốc này hai lần một ngày.
fever|sốt|He has a high fever.|Cậu ấy sốt cao.
healthy|khỏe mạnh|I'm trying to eat healthy food.|Tôi đang cố ăn đồ lành mạnh.
rest|nghỉ ngơi|Get some rest.|Nghỉ ngơi chút đi.
#A2|Cảm xúc
excited|háo hức|I'm so excited about the trip.|Tôi háo hức về chuyến đi lắm.
nervous|hồi hộp, lo lắng|I get nervous when I speak English.|Tôi hay hồi hộp khi nói tiếng Anh.
bored|chán|I'm bored. Let's go out.|Chán quá. Ra ngoài đi.
angry|tức giận|Why are you angry with me?|Sao bạn giận tôi?
surprised|ngạc nhiên|I was surprised to see her.|Tôi ngạc nhiên khi thấy cô ấy.
proud|tự hào|I'm proud of you.|Tôi tự hào về bạn.
lonely|cô đơn|She felt lonely in the big city.|Cô ấy thấy cô đơn ở thành phố lớn.
worried|lo lắng|Don't be worried.|Đừng lo.
disappointed|thất vọng|I was disappointed with the food.|Tôi thất vọng về đồ ăn.
relaxed|thư giãn, thoải mái|I feel relaxed at home.|Ở nhà tôi thấy thoải mái.
#A2|Tính cách
friendly|thân thiện|Everyone here is friendly.|Ở đây ai cũng thân thiện.
shy|nhút nhát|I was shy as a kid.|Hồi nhỏ tôi nhút nhát.
funny|hài hước|He's so funny.|Anh ấy hài hước ghê.
lazy|lười|I feel lazy on Sundays.|Chủ nhật tôi hay thấy lười.
hard-working|chăm chỉ|She's the most hard-working person here.|Cô ấy là người chăm nhất ở đây.
honest|thật thà|To be honest, I forgot.|Thật lòng thì tôi quên mất.
patient|kiên nhẫn|Please be patient with me.|Hãy kiên nhẫn với tôi nhé.
confident|tự tin|You sound more confident now.|Giờ bạn nói nghe tự tin hơn rồi.
polite|lịch sự|He's always polite to customers.|Anh ấy luôn lịch sự với khách.
serious|nghiêm túc, nghiêm trọng|Are you serious?|Bạn nói nghiêm túc à?
#A2|Nấu ăn và quán xá
menu|thực đơn|Could I see the menu?|Cho tôi xem thực đơn được không?
order|gọi món; đơn hàng|Are you ready to order?|Bạn gọi món chưa?
bill|hóa đơn|Can we have the bill, please?|Cho chúng tôi tính tiền.
taste|có vị; nếm|It tastes like chicken.|Vị nó giống thịt gà.
boil|luộc, đun sôi|Boil the eggs for ten minutes.|Luộc trứng mười phút.
fry|chiên, rán|I'll fry some fish.|Tôi sẽ rán ít cá.
fresh|tươi|The seafood here is fresh.|Hải sản ở đây tươi.
salty|mặn|The soup is a bit salty.|Canh hơi mặn.
snack|đồ ăn vặt|I bought some snacks.|Tôi mua ít đồ ăn vặt.
takeaway|đồ mang về|Is that for here or takeaway?|Bạn ăn ở đây hay mang về?
#A2|Thành phố và chỉ đường
left|bên trái|Turn left at the corner.|Rẽ trái ở góc đường.
right|bên phải; đúng|It's on your right.|Nó ở bên phải bạn.
straight|thẳng|Go straight for two blocks.|Đi thẳng hai dãy nhà.
corner|góc đường|There's a cafe on the corner.|Có quán cà phê ở góc đường.
across from|đối diện|It's across from the bank.|Nó đối diện ngân hàng.
next to|bên cạnh|Sit next to me.|Ngồi cạnh tôi này.
crowded|đông đúc|The market is always crowded.|Chợ lúc nào cũng đông.
quiet|yên tĩnh|I like quiet streets.|Tôi thích phố yên tĩnh.
bridge|cây cầu|Cross the bridge and turn right.|Qua cầu rồi rẽ phải.
lost|bị lạc|I think we're lost.|Hình như mình lạc rồi.
#A2|Du lịch
trip|chuyến đi|How was your trip?|Chuyến đi thế nào?
flight|chuyến bay|My flight was delayed.|Chuyến bay của tôi bị hoãn.
book|đặt trước|I booked a hotel online.|Tôi đặt khách sạn trên mạng rồi.
luggage|hành lý|My luggage is too heavy.|Hành lý của tôi nặng quá.
passport|hộ chiếu|Don't lose your passport.|Đừng làm mất hộ chiếu.
abroad|ở nước ngoài|I've never been abroad.|Tôi chưa từng ra nước ngoài.
beach|bãi biển|We spent all day at the beach.|Chúng tôi ở bãi biển cả ngày.
local|địa phương|Try the local food.|Hãy thử món địa phương.
check in|nhận phòng, làm thủ tục|What time can we check in?|Mấy giờ chúng tôi nhận phòng được?
sightseeing|ngắm cảnh, tham quan|We went sightseeing in Hue.|Chúng tôi đi tham quan Huế.
#A2|Giải trí
movie|phim|Seen any good movies lately?|Gần đây có xem phim nào hay không?
episode|tập phim|One more episode, then bed.|Một tập nữa rồi đi ngủ.
band|ban nhạc|They're my favorite band.|Họ là ban nhạc tôi thích nhất.
lyrics|lời bài hát|I don't understand the lyrics.|Tôi không hiểu lời bài hát.
novel|tiểu thuyết|I'm reading a detective novel.|Tôi đang đọc tiểu thuyết trinh thám.
character|nhân vật|Who's your favorite character?|Bạn thích nhân vật nào nhất?
boring|nhàm chán|The movie was so boring.|Phim chán quá.
hang out|đi chơi, tụ tập|Do you want to hang out tonight?|Tối nay đi chơi không?
funny video|video hài|Send me that funny video.|Gửi tôi cái video hài đó đi.
recommend|gợi ý, giới thiệu|Can you recommend a good book?|Bạn gợi ý một cuốn hay được không?
#A2|Thể thao
exercise|tập thể dục|I exercise three times a week.|Tôi tập thể dục ba lần một tuần.
gym|phòng tập|I'm going to the gym.|Tôi đi tập gym đây.
team|đội|Which team do you support?|Bạn cổ vũ đội nào?
match|trận đấu|Did you watch the match?|Bạn có xem trận đấu không?
win|thắng|We won by one goal.|Chúng tôi thắng cách biệt một bàn.
lose|thua; làm mất|They lost again.|Họ lại thua nữa.
score|tỉ số; ghi bàn|What's the score?|Tỉ số bao nhiêu rồi?
run|chạy|I run every morning.|Sáng nào tôi cũng chạy bộ.
strong|khỏe, mạnh|You're stronger than you think.|Bạn mạnh hơn bạn nghĩ.
practice|luyện tập|Practice makes perfect.|Có công mài sắt có ngày nên kim.
#A2|Công nghệ và mạng
screen|màn hình|My screen is broken.|Màn hình của tôi vỡ rồi.
battery|pin|My battery is dead.|Điện thoại tôi hết pin.
charge|sạc|I need to charge my phone.|Tôi cần sạc điện thoại.
password|mật khẩu|I forgot my password.|Tôi quên mật khẩu rồi.
download|tải về|It's free to download.|Tải về miễn phí.
upload|tải lên|I'm uploading the photos.|Tôi đang tải ảnh lên.
search|tìm kiếm|Search for it online.|Tìm trên mạng đi.
link|đường dẫn|Can you send me the link?|Gửi tôi cái link được không?
comment|bình luận|Read the comments first.|Đọc bình luận trước đi.
update|cập nhật|You should update the app.|Bạn nên cập nhật ứng dụng.
#A2|Văn phòng
colleague|đồng nghiệp|My colleagues are great.|Đồng nghiệp của tôi rất tuyệt.
boss|sếp|My boss is in a meeting.|Sếp tôi đang họp.
meeting|cuộc họp|The meeting starts at ten.|Cuộc họp bắt đầu lúc mười giờ.
report|báo cáo|I have to finish this report.|Tôi phải làm xong báo cáo này.
deadline|hạn chót|The deadline is Friday.|Hạn chót là thứ Sáu.
file|tập tin, hồ sơ|I sent you the file.|Tôi gửi file cho bạn rồi.
print|in ra|Can you print this for me?|Bạn in cái này giúp tôi được không?
shift|ca làm|I work the morning shift.|Tôi làm ca sáng.
salary|lương|When do we get our salary?|Khi nào mình có lương?
day off|ngày nghỉ|Tomorrow is my day off.|Mai là ngày nghỉ của tôi.
#A2|Mua bán online
delivery|giao hàng|Delivery takes two days.|Giao hàng mất hai ngày.
shipping fee|phí vận chuyển|Is there a shipping fee?|Có mất phí vận chuyển không?
discount|giảm giá|I got a ten percent discount.|Tôi được giảm mười phần trăm.
voucher|mã giảm giá|This voucher expires tonight.|Mã này hết hạn tối nay.
cart|giỏ hàng|It's still in my cart.|Nó vẫn nằm trong giỏ hàng của tôi.
in stock|còn hàng|Is this still in stock?|Cái này còn hàng không?
out of stock|hết hàng|Sorry, it's out of stock.|Xin lỗi, hàng hết rồi.
package|gói hàng|Your package has arrived.|Gói hàng của bạn đã đến.
return|trả lại|Can I return this?|Tôi trả lại cái này được không?
review|đánh giá|The reviews are really good.|Đánh giá rất tốt.
#A2|Khách hàng
customer|khách hàng|The customer is waiting.|Khách đang đợi.
complain|phàn nàn|He complained about the service.|Anh ấy phàn nàn về dịch vụ.
apologize|xin lỗi|I apologize for the delay.|Tôi xin lỗi vì sự chậm trễ.
refund|hoàn tiền|I'd like a refund.|Tôi muốn được hoàn tiền.
damaged|bị hư hỏng|The box was damaged.|Cái hộp bị hư.
missing|bị thiếu, mất|One item is missing.|Thiếu mất một món.
solve|giải quyết|We'll solve this problem today.|Hôm nay chúng tôi sẽ giải quyết việc này.
reply|trả lời|Please reply as soon as possible.|Vui lòng trả lời sớm nhất có thể.
receipt|biên lai|Do you have the receipt?|Bạn có biên lai không?
satisfied|hài lòng|I'm satisfied with the result.|Tôi hài lòng với kết quả.
#A2|Tiền bạc
cash|tiền mặt|Can I pay in cash?|Tôi trả tiền mặt được không?
save|tiết kiệm|I'm saving money for a trip.|Tôi đang để dành tiền đi chơi.
spend|tiêu, dành (thời gian)|I spent too much this month.|Tháng này tôi tiêu nhiều quá.
borrow|vay, mượn|Can I borrow your pen?|Tôi mượn bút được không?
lend|cho vay, cho mượn|He lent me his bike.|Cậu ấy cho tôi mượn xe.
owe|nợ|How much do I owe you?|Tôi nợ bạn bao nhiêu?
afford|đủ tiền mua|I can't afford a car.|Tôi không đủ tiền mua ô tô.
budget|ngân sách|We have a small budget.|Chúng tôi có ngân sách nhỏ.
broke|cháy túi|I'm broke until payday.|Tôi cháy túi tới ngày lĩnh lương.
worth|đáng giá|It's worth the money.|Đáng đồng tiền.
#A2|Cụm động từ 1
wake up|thức dậy|I woke up late today.|Hôm nay tôi dậy muộn.
turn on|bật lên|Turn on the light, please.|Bật đèn giúp tôi.
turn off|tắt đi|Don't forget to turn off the fan.|Đừng quên tắt quạt.
pick up|đón; nhặt lên|I'll pick you up at seven.|Bảy giờ tôi đón bạn.
look for|tìm kiếm|I'm looking for my glasses.|Tôi đang tìm kính.
find out|phát hiện, tìm hiểu|How did you find out?|Sao bạn biết được?
give up|bỏ cuộc|Don't give up now.|Đừng bỏ cuộc lúc này.
come back|quay lại|When will you come back?|Khi nào bạn quay lại?
put on|mặc vào|Put on your jacket.|Mặc áo khoác vào.
get along with|hòa hợp với|I get along with my roommate.|Tôi hợp với bạn cùng phòng.
#A2|Học tập
learn|học được|I'm learning English.|Tôi đang học tiếng Anh.
practise speaking|luyện nói|We practise speaking every evening.|Tối nào chúng tôi cũng luyện nói.
mistake|lỗi sai|Everyone makes mistakes.|Ai cũng mắc lỗi mà.
improve|cải thiện|My English is improving.|Tiếng Anh của tôi đang tiến bộ.
remember|nhớ|I can't remember his name.|Tôi không nhớ tên anh ấy.
forget|quên|I always forget new words.|Tôi hay quên từ mới.
meaning|ý nghĩa|What's the meaning of this word?|Từ này nghĩa là gì?
pronounce|phát âm|How do you pronounce this?|Cái này phát âm thế nào?
fluent|lưu loát|I want to be fluent in one year.|Tôi muốn nói lưu loát trong một năm.
habit|thói quen|Reading is a good habit.|Đọc sách là thói quen tốt.
#B1|Công việc và sự nghiệp
career|sự nghiệp|She wants a career in design.|Cô ấy muốn theo nghề thiết kế.
experience|kinh nghiệm|Do you have any experience?|Bạn có kinh nghiệm chưa?
skill|kỹ năng|Communication is a key skill.|Giao tiếp là kỹ năng then chốt.
apply for|ứng tuyển, xin|I applied for three jobs.|Tôi đã nộp đơn ba chỗ.
interview|phỏng vấn|How did the interview go?|Phỏng vấn thế nào rồi?
hire|tuyển, thuê|They're hiring new staff.|Họ đang tuyển nhân viên mới.
promotion|thăng chức; khuyến mãi|He got a promotion last month.|Tháng trước anh ấy được thăng chức.
quit|nghỉ việc, từ bỏ|She quit her job.|Cô ấy nghỉ việc rồi.
responsible for|chịu trách nhiệm|I'm responsible for orders.|Tôi phụ trách đơn hàng.
achieve|đạt được|We achieved our goal.|Chúng tôi đã đạt mục tiêu.
#B1|Họp và email
attach|đính kèm|I've attached the report.|Tôi đã đính kèm báo cáo.
schedule|lịch trình; lên lịch|Let's schedule a call.|Mình hẹn lịch gọi nhé.
confirm|xác nhận|Please confirm the date.|Vui lòng xác nhận ngày.
postpone|hoãn lại|The meeting was postponed.|Cuộc họp bị hoãn.
suggest|đề xuất|I suggest we start early.|Tôi đề xuất mình bắt đầu sớm.
agree|đồng ý|I totally agree with you.|Tôi hoàn toàn đồng ý với bạn.
regarding|về việc|I'm writing regarding your order.|Tôi viết thư về đơn hàng của bạn.
follow up|theo dõi tiếp, nhắc lại|I'll follow up next week.|Tuần sau tôi sẽ nhắc lại.
available|rảnh; có sẵn|Are you available on Monday?|Thứ Hai bạn rảnh không?
clarify|làm rõ|Could you clarify that point?|Bạn làm rõ điểm đó được không?
#B1|Vận hành gian hàng
warehouse|kho hàng|The warehouse is full.|Kho đầy rồi.
inventory|hàng tồn kho|We check the inventory every week.|Tuần nào chúng tôi cũng kiểm kho.
supplier|nhà cung cấp|Our supplier raised the price.|Nhà cung cấp tăng giá rồi.
profit|lợi nhuận|We made a small profit.|Chúng tôi lãi được một ít.
revenue|doanh thu|Revenue went up this month.|Doanh thu tháng này tăng.
policy|chính sách|Check the return policy.|Xem chính sách đổi trả đi.
track|theo dõi|You can track your order here.|Bạn theo dõi đơn ở đây được.
cancel|hủy|The buyer canceled the order.|Người mua hủy đơn rồi.
process|xử lý; quy trình|We process orders before noon.|Chúng tôi xử lý đơn trước buổi trưa.
seller|người bán|The seller replied quickly.|Người bán trả lời nhanh.
#B1|Tiếp thị
brand|thương hiệu|It's a well-known brand.|Đó là thương hiệu nổi tiếng.
audience|khán giả, đối tượng|Who is our audience?|Đối tượng của mình là ai?
advertise|quảng cáo|They advertise on social media.|Họ quảng cáo trên mạng xã hội.
trend|xu hướng|This trend won't last long.|Xu hướng này không lâu đâu.
increase|tăng|Sales increased by five percent.|Doanh số tăng năm phần trăm.
decrease|giảm|The cost decreased a little.|Chi phí giảm một chút.
target|mục tiêu|We missed our target.|Chúng tôi không đạt chỉ tiêu.
launch|ra mắt|We launch the product tomorrow.|Mai chúng tôi ra mắt sản phẩm.
attract|thu hút|Good photos attract buyers.|Ảnh đẹp thu hút người mua.
compare|so sánh|Compare the two prices.|So sánh hai mức giá đi.
#B1|Nêu ý kiến
opinion|ý kiến|What's your opinion?|Ý kiến của bạn thế nào?
in my view|theo tôi|In my view, it's too risky.|Theo tôi thì quá mạo hiểm.
prefer|thích hơn|I prefer tea to coffee.|Tôi thích trà hơn cà phê.
believe|tin|I believe you.|Tôi tin bạn.
doubt|nghi ngờ|I doubt it will work.|Tôi nghi là không ổn đâu.
reason|lý do|There's a good reason for that.|Chuyện đó có lý do chính đáng.
disagree|không đồng ý|I disagree with him.|Tôi không đồng ý với anh ấy.
advantage|lợi thế, ưu điểm|What's the main advantage?|Ưu điểm chính là gì?
depend on|phụ thuộc vào|It depends on the price.|Còn tùy giá.
make sense|hợp lý|That doesn't make sense.|Chuyện đó vô lý.
#B1|Từ nối
however|tuy nhiên|It's small. However, it's comfortable.|Nó nhỏ. Tuy nhiên nó thoải mái.
although|mặc dù|Although it rained, we went out.|Mặc dù trời mưa, chúng tôi vẫn ra ngoài.
because of|bởi vì|We're late because of the traffic.|Chúng tôi trễ vì kẹt xe.
instead of|thay vì|Drink water instead of soda.|Uống nước lọc thay vì nước ngọt.
unless|trừ khi|I won't go unless you come.|Tôi không đi trừ khi bạn đi.
besides|ngoài ra|It's late. Besides, I'm tired.|Muộn rồi. Với lại tôi mệt.
as soon as|ngay khi|Call me as soon as you arrive.|Đến nơi thì gọi tôi ngay nhé.
otherwise|nếu không thì|Hurry up, otherwise we'll be late.|Nhanh lên, không là trễ đấy.
for example|ví dụ|I love fruit, for example mangoes.|Tôi thích trái cây, ví dụ như xoài.
at least|ít nhất|Sleep at least seven hours.|Hãy ngủ ít nhất bảy tiếng.
#B1|Cụm động từ 2
figure out|tìm ra cách, hiểu ra|I can't figure it out.|Tôi không nghĩ ra được.
run out of|hết sạch|We ran out of milk.|Nhà hết sữa rồi.
put off|trì hoãn|Stop putting it off.|Đừng trì hoãn nữa.
look forward to|mong chờ|I look forward to seeing you.|Tôi mong được gặp bạn.
deal with|xử lý, đối phó|I'll deal with it tomorrow.|Mai tôi sẽ xử lý.
show up|xuất hiện, đến|He didn't show up.|Anh ta không đến.
break down|hỏng (máy, xe)|My bike broke down again.|Xe tôi lại hỏng rồi.
catch up|bắt kịp; hàn huyên|Let's catch up over coffee.|Đi cà phê hàn huyên đi.
end up|rốt cuộc thì|We ended up staying home.|Rốt cuộc chúng tôi ở nhà.
get over|vượt qua|It took me months to get over it.|Tôi mất mấy tháng mới vượt qua được.
#B1|Các mối quan hệ
trust|tin tưởng|I trust you completely.|Tôi hoàn toàn tin bạn.
argue|cãi nhau|They argue about money.|Họ cãi nhau vì tiền.
break up|chia tay|They broke up last week.|Họ chia tay tuần trước.
crush|người mình thầm thích|She was my first crush.|Cô ấy là người đầu tiên tôi thầm thích.
date|hẹn hò|Are you dating anyone?|Bạn có đang hẹn hò ai không?
support|ủng hộ, giúp đỡ|Thanks for your support.|Cảm ơn bạn đã ủng hộ.
respect|tôn trọng|I respect his decision.|Tôi tôn trọng quyết định của anh ấy.
promise|hứa|You promised to call me.|Bạn hứa gọi cho tôi mà.
miss|nhớ; bỏ lỡ|I miss my family.|Tôi nhớ gia đình.
jealous|ghen tị|I'm so jealous of your trip.|Tôi ghen tị với chuyến đi của bạn quá.
#B1|Tin tức và xã hội
news|tin tức|Have you heard the news?|Bạn nghe tin chưa?
government|chính phủ|The government changed the law.|Chính phủ đã sửa luật.
law|luật|It's against the law.|Như thế là phạm luật.
economy|nền kinh tế|The economy is growing slowly.|Kinh tế đang tăng trưởng chậm.
population|dân số|The population is getting older.|Dân số đang già đi.
community|cộng đồng|It's a small community.|Đó là một cộng đồng nhỏ.
accident|tai nạn|There was an accident this morning.|Sáng nay có tai nạn.
recent|gần đây|Recent studies show the same thing.|Các nghiên cứu gần đây cho thấy điều tương tự.
according to|theo như|According to the news, it will rain.|Theo tin tức thì trời sẽ mưa.
affect|ảnh hưởng đến|It affects all of us.|Nó ảnh hưởng đến tất cả chúng ta.
#B1|Môi trường
environment|môi trường|We must protect the environment.|Chúng ta phải bảo vệ môi trường.
pollution|ô nhiễm|Air pollution is a serious problem.|Ô nhiễm không khí là vấn đề nghiêm trọng.
waste|lãng phí; rác thải|Don't waste food.|Đừng lãng phí đồ ăn.
recycle|tái chế|We recycle paper and plastic.|Chúng tôi tái chế giấy và nhựa.
climate|khí hậu|The climate is changing.|Khí hậu đang thay đổi.
flood|lũ lụt|The flood destroyed the road.|Lũ phá hỏng con đường.
nature|thiên nhiên|I love being in nature.|Tôi thích hòa mình với thiên nhiên.
reduce|giảm bớt|We need to reduce plastic.|Chúng ta cần giảm nhựa.
energy|năng lượng|Turn it off to save energy.|Tắt đi cho tiết kiệm điện.
wildlife|động vật hoang dã|The park protects wildlife.|Công viên bảo vệ động vật hoang dã.
#B1|Sức khỏe tinh thần
stress|căng thẳng|Work stress keeps me awake.|Căng thẳng công việc làm tôi mất ngủ.
burned out|kiệt sức|I feel completely burned out.|Tôi thấy kiệt sức hoàn toàn.
take a break|nghỉ giải lao|You should take a break.|Bạn nên nghỉ một chút.
mood|tâm trạng|I'm in a good mood today.|Hôm nay tâm trạng tôi tốt.
focus|tập trung|I can't focus with this noise.|Ồn thế này tôi không tập trung được.
overthink|nghĩ quá nhiều|Don't overthink it.|Đừng nghĩ nhiều quá.
calm down|bình tĩnh lại|Calm down and tell me everything.|Bình tĩnh rồi kể hết tôi nghe.
balance|cân bằng|I need better work-life balance.|Tôi cần cân bằng công việc và cuộc sống hơn.
motivation|động lực|I've lost my motivation.|Tôi mất động lực rồi.
grateful|biết ơn|I'm grateful for your help.|Tôi biết ơn vì bạn đã giúp.
#B1|Thành ngữ thông dụng
a piece of cake|dễ như ăn bánh|The test was a piece of cake.|Bài kiểm tra dễ như ăn bánh.
once in a blue moon|năm thì mười họa|I eat fast food once in a blue moon.|Năm thì mười họa tôi mới ăn đồ ăn nhanh.
under the weather|hơi mệt, khó ở|I'm feeling under the weather.|Tôi thấy hơi khó ở.
break the ice|phá vỡ sự ngại ngùng|He told a joke to break the ice.|Anh ấy kể chuyện cười cho đỡ ngại.
hit the sack|đi ngủ|I'm going to hit the sack.|Tôi đi ngủ đây.
cost an arm and a leg|đắt cắt cổ|That phone costs an arm and a leg.|Cái điện thoại đó đắt cắt cổ.
on the same page|cùng hiểu như nhau|Let's make sure we're on the same page.|Phải chắc là mình hiểu giống nhau nhé.
call it a day|nghỉ, dừng ở đây|Let's call it a day.|Hôm nay tới đây thôi.
better late than never|muộn còn hơn không|You finally came! Better late than never.|Cuối cùng cũng đến! Muộn còn hơn không.
speak of the devil|vừa nhắc đã tới|Speak of the devil, here he is.|Vừa nhắc đã thấy, cậu ấy đây rồi.
#B1|Khẩu ngữ đời thường
gonna|sắp, sẽ (= going to)|I'm gonna be late.|Tôi sắp trễ rồi.
wanna|muốn (= want to)|Do you wanna come?|Muốn đi cùng không?
kinda|hơi hơi (= kind of)|I'm kinda tired.|Tôi hơi mệt.
no worries|không sao đâu|No worries, take your time.|Không sao, cứ từ từ.
my bad|lỗi tôi|My bad, I forgot.|Lỗi tôi, tôi quên mất.
awesome|tuyệt vời|That's awesome!|Tuyệt vời!
literally|đúng nghĩa đen, thật sự|I'm literally so tired.|Tôi mệt thật sự luôn.
hold on|chờ chút|Hold on, someone's at the door.|Chờ chút, có người gõ cửa.
I'm down|đi luôn, chơi luôn|Pizza tonight? I'm down.|Tối nay pizza? Chơi luôn.
give me a hand|giúp một tay|Can you give me a hand?|Giúp tôi một tay được không?
#B1|Từ đi cặp với make, do, have, take
make a decision|đưa ra quyết định|We have to make a decision.|Chúng ta phải đưa ra quyết định.
make friends|kết bạn|It's hard to make friends here.|Ở đây khó kết bạn.
make sure|đảm bảo, kiểm tra chắc|Make sure the door is locked.|Nhớ kiểm tra cửa đã khóa.
do the dishes|rửa bát|It's your turn to do the dishes.|Đến lượt bạn rửa bát.
do your best|cố hết sức|Just do your best.|Cứ cố hết sức là được.
have a look|xem thử|Can I have a look?|Tôi xem thử được không?
have trouble|gặp khó khăn|I have trouble sleeping.|Tôi bị khó ngủ.
take care of|chăm sóc, lo liệu|I'll take care of it.|Để tôi lo việc đó.
take a photo|chụp ảnh|Could you take a photo of us?|Chụp giúp chúng tôi tấm ảnh được không?
take it easy|thư giãn đi, từ từ thôi|Take it easy this weekend.|Cuối tuần này cứ thư thả nhé.
#A1|Số đếm và đơn vị
half|một nửa|I only want half.|Tôi chỉ lấy một nửa thôi.
quarter|một phần tư; mười lăm phút|It's a quarter past seven.|Bây giờ là bảy giờ mười lăm.
hundred|trăm|It costs two hundred dollars.|Nó giá hai trăm đô.
thousand|nghìn|A thousand people came.|Một nghìn người đã đến.
million|triệu|Over a million people live here.|Hơn một triệu người sống ở đây.
first|đầu tiên, thứ nhất|This is my first time here.|Đây là lần đầu tôi đến đây.
second|thứ hai; giây|Take the second street on the left.|Rẽ trái ở con đường thứ hai.
last|cuối cùng; vừa rồi|Who was the last person?|Ai là người cuối cùng?
pair|đôi, cặp|I need a new pair of shoes.|Tôi cần một đôi giày mới.
piece|miếng, mảnh|Can I have a piece of cake?|Cho tôi một miếng bánh được không?
#B1|Trục trặc khi đi xa
delay|sự chậm trễ; làm chậm|There is a two-hour delay.|Bị chậm hai tiếng.
connection|chuyến nối; kết nối|I missed my connection in Bangkok.|Tôi lỡ chuyến nối ở Bangkok.
gate|cửa ra máy bay; cổng|The gate has changed to twelve.|Cửa đã đổi sang số mười hai.
insurance|bảo hiểm|Do you have travel insurance?|Bạn có bảo hiểm du lịch không?
embassy|đại sứ quán|Call the embassy if you lose it.|Gọi đại sứ quán nếu bạn làm mất.
theft|vụ trộm cắp|I want to report a theft.|Tôi muốn trình báo một vụ trộm.
replace|thay thế|They will replace my lost ticket.|Họ sẽ cấp lại vé tôi bị mất.
stuck|bị kẹt|We were stuck at the airport.|Chúng tôi bị kẹt ở sân bay.
emergency|trường hợp khẩn cấp|Use this number in an emergency.|Dùng số này khi khẩn cấp.
compensation|tiền bồi thường|You can ask for compensation.|Bạn có thể đòi bồi thường.
#B1|Văn hóa và phong tục
custom|phong tục|It's a local custom to bow.|Cúi chào là phong tục ở đây.
tradition|truyền thống|Our family has a funny tradition.|Nhà tôi có một truyền thống vui.
festival|lễ hội|The festival lasts three days.|Lễ hội kéo dài ba ngày.
celebrate|ăn mừng, tổ chức lễ|How do you celebrate New Year?|Bạn ăn mừng năm mới thế nào?
rude|bất lịch sự|Is it rude to eat now?|Ăn bây giờ có bất lịch sự không?
gesture|cử chỉ|That gesture means something else here.|Cử chỉ đó ở đây mang nghĩa khác.
greeting|lời chào, cách chào|A smile is a good greeting.|Nụ cười là cách chào hay.
ancestor|tổ tiên|We remember our ancestors at Tet.|Chúng tôi tưởng nhớ tổ tiên dịp Tết.
superstition|điều mê tín|It's just an old superstition.|Đó chỉ là điều mê tín xưa.
misunderstand|hiểu lầm|Please don't misunderstand me.|Xin đừng hiểu lầm tôi.
#B1|Thuyết trình
handout|tài liệu phát tay|Please take one handout each.|Mỗi người lấy một tờ tài liệu nhé.
outline|dàn ý; phác thảo|Here is the outline of my talk.|Đây là dàn ý bài nói của tôi.
introduce|giới thiệu|Let me introduce today's topic.|Để tôi giới thiệu chủ đề hôm nay.
main point|ý chính|My main point is simple.|Ý chính của tôi rất đơn giản.|🎯 ☝️
slide|trang trình chiếu|Please look at the next slide.|Mời nhìn trang tiếp theo.
move on|chuyển sang phần khác|Let's move on to part two.|Mình chuyển sang phần hai.|➡️ 📄
sum up|tóm lại|To sum up, we need more time.|Tóm lại, chúng ta cần thêm thời gian.|📝 ✅
eye contact|giao tiếp bằng mắt|Keep eye contact with people.|Hãy nhìn vào mắt mọi người.|👀 🤝
pause|ngừng một chút|Pause after an important idea.|Ngừng một chút sau ý quan trọng.
rehearse|tập dượt|I rehearse in front of a mirror.|Tôi tập nói trước gương.|🎤 🪞
#TOEIC|Hợp đồng
contract|hợp đồng|Please sign the contract by Friday.|Vui lòng ký hợp đồng trước thứ Sáu.
agreement|thỏa thuận|Both sides reached an agreement.|Hai bên đã đạt được thỏa thuận.
negotiate|thương lượng|We can negotiate the price.|Chúng ta có thể thương lượng giá.
terms|điều khoản|Read the terms before you sign.|Đọc điều khoản trước khi ký.|📜 🔍
signature|chữ ký|We need your signature here.|Chúng tôi cần chữ ký của bạn ở đây.
expire|hết hạn|My contract will expire in June.|Hợp đồng của tôi hết hạn vào tháng Sáu.|📄 ⌛
renew|gia hạn|I need to renew my passport.|Tôi cần gia hạn hộ chiếu.
valid|có hiệu lực|The offer is valid until Monday.|Ưu đãi có hiệu lực đến thứ Hai.
party|bên tham gia hợp đồng|Each party gets one copy.|Mỗi bên giữ một bản.
clause|điều, mục trong hợp đồng|One clause covers late payment.|Có một mục nói về trả tiền trễ.
#TOEIC|Tuyển dụng
applicant|người nộp đơn|We have thirty applicants this week.|Tuần này có ba mươi người nộp đơn.
candidate|ứng viên|She is our strongest candidate.|Cô ấy là ứng viên sáng giá nhất.
resume|sơ yếu lý lịch|Send your resume by email.|Gửi sơ yếu lý lịch qua email.
qualification|bằng cấp, điều kiện chuyên môn|What qualifications do you have?|Bạn có bằng cấp gì?
vacancy|vị trí còn trống|There is a vacancy in sales.|Phòng kinh doanh đang trống một vị trí.
recruit|tuyển người|We recruit new staff every spring.|Mùa xuân nào chúng tôi cũng tuyển người.
reference|thư giới thiệu, người xác nhận|Please list two references.|Vui lòng ghi hai người xác nhận.
requirement|yêu cầu|Experience is not a requirement.|Kinh nghiệm không phải là yêu cầu.
submit|nộp|Submit your application online.|Nộp đơn trực tuyến.
position|vị trí công việc|I'm interested in this position.|Tôi quan tâm đến vị trí này.
#TOEIC|Đào tạo nhân viên
trainee|thực tập sinh, người học việc|Each trainee has a mentor.|Mỗi người học việc có một người kèm.
orientation|buổi định hướng nhân viên mới|Orientation starts at nine.|Buổi định hướng bắt đầu lúc chín giờ.|🧭 👋
workshop|buổi học thực hành|The workshop was very useful.|Buổi học thực hành rất bổ ích.
supervisor|người giám sát|Ask your supervisor for help.|Hãy nhờ người giám sát giúp.
manual|sách hướng dẫn|The manual explains every step.|Sách hướng dẫn giải thích từng bước.
instruction|chỉ dẫn|Follow the instructions carefully.|Làm theo chỉ dẫn cẩn thận.
attend|tham dự|All staff must attend the session.|Mọi nhân viên phải tham dự buổi này.
mandatory|bắt buộc|Safety training is mandatory.|Huấn luyện an toàn là bắt buộc.|❗ ✅
evaluate|đánh giá|We evaluate staff twice a year.|Chúng tôi đánh giá nhân viên hai lần một năm.
probation|thời gian thử việc|He is still on probation.|Anh ấy vẫn đang thử việc.|⏳ 👔
#TOEIC|Văn phòng và thiết bị
equipment|thiết bị|The new equipment arrived today.|Thiết bị mới đã về hôm nay.
stationery|văn phòng phẩm|We are low on stationery.|Văn phòng phẩm sắp hết.|✏️ 📎 📐
photocopier|máy photocopy|The photocopier is jammed again.|Máy photocopy lại bị kẹt giấy.|🖨️ 📄 📄
cabinet|tủ hồ sơ|The files are in the cabinet.|Hồ sơ ở trong tủ.
install|cài đặt, lắp đặt|Can you install this program?|Bạn cài chương trình này được không?
maintenance|bảo trì|The lift is closed for maintenance.|Thang máy đóng để bảo trì.
technician|kỹ thuật viên|A technician will come at two.|Hai giờ kỹ thuật viên sẽ đến.|👨‍🔧 🔧
malfunction|trục trặc máy móc|The error was caused by a malfunction.|Lỗi do máy trục trặc.|⚙️ ⚠️
duplicate|bản sao; sao y|Keep a duplicate of this form.|Giữ một bản sao của mẫu này.
workspace|chỗ làm việc|Keep your workspace tidy.|Giữ chỗ làm việc gọn gàng.|🖥️ 🪑
#TOEIC|Đặt hàng và giao nhận
purchase|mua; món hàng đã mua|Thank you for your purchase.|Cảm ơn bạn đã mua hàng.
quantity|số lượng|Please check the quantity.|Vui lòng kiểm tra số lượng.
bulk|số lượng lớn|It's cheaper to buy in bulk.|Mua số lượng lớn thì rẻ hơn.|📦 📦 📦
shipment|lô hàng|The shipment left on Tuesday.|Lô hàng đã đi hôm thứ Ba.|🚚 📦
courier|người chuyển phát|The courier needs a signature.|Người chuyển phát cần chữ ký.|🛵 📦
fragile|dễ vỡ|This box is fragile.|Thùng này dễ vỡ.|🍷 ⚠️
freight|hàng hóa vận chuyển|Freight costs have gone up.|Phí chở hàng đã tăng.|🚢 📦
load|chất hàng lên|They load the truck at dawn.|Họ chất hàng lên xe lúc rạng sáng.
wholesale|bán sỉ|We buy at wholesale prices.|Chúng tôi mua theo giá sỉ.|🏬 📦 🏷️
estimated|ước tính, dự kiến|The estimated arrival is May fifth.|Dự kiến đến ngày năm tháng Năm.
#TOEIC|Hóa đơn và thanh toán
invoice|hóa đơn thanh toán|I'll send the invoice today.|Hôm nay tôi sẽ gửi hóa đơn.|🧾 💵
payment|khoản thanh toán|Payment is due next week.|Tuần sau đến hạn thanh toán.
due|đến hạn|The rent is due tomorrow.|Mai đến hạn trả tiền thuê.
overdue|quá hạn|This bill is two weeks overdue.|Hóa đơn này quá hạn hai tuần.|📅 ⚠️
deposit|tiền đặt cọc|You need to pay a deposit.|Bạn cần trả tiền cọc.
installment|khoản trả góp|You can pay in installments.|Bạn có thể trả góp.|💵 📆 💵
total amount|tổng số tiền|The total amount includes tax.|Tổng số tiền đã gồm thuế.|🧮 💰
penalty|tiền phạt|There is a penalty for late payment.|Trả trễ sẽ bị phạt.
transaction|giao dịch|Each transaction has a number.|Mỗi giao dịch có một mã số.|💳 ✅
transfer|chuyển khoản, chuyển giao|I'll transfer the money tonight.|Tối nay tôi sẽ chuyển tiền.
#TOEIC|Hội nghị và sự kiện
conference|hội nghị|The conference has three hundred guests.|Hội nghị có ba trăm khách.
venue|địa điểm tổ chức|We are looking for a larger venue.|Chúng tôi đang tìm địa điểm lớn hơn.
register|đăng ký|Register before the end of March.|Đăng ký trước cuối tháng Ba.
participant|người tham gia|Every participant gets a badge.|Mỗi người tham gia được một thẻ tên.
speaker|diễn giả|Our first speaker is a doctor.|Diễn giả đầu tiên là một bác sĩ.
agenda|chương trình họp|What's on the agenda today?|Chương trình hôm nay có gì?
session|buổi, phiên|The morning session was full.|Phiên buổi sáng đã kín chỗ.
exhibit|trưng bày; vật trưng bày|They will exhibit new phones.|Họ sẽ trưng bày điện thoại mới.
accommodate|đủ chỗ cho|The hall can accommodate 500 people.|Hội trường chứa được 500 người.|🏛️ 👥
in advance|trước, từ trước|Book your seat in advance.|Hãy đặt chỗ trước.|📅 ⏰
#TOEIC|Đi công tác
itinerary|lịch trình chuyến đi|I'll email you the itinerary.|Tôi sẽ gửi lịch trình qua email.|🗺️ 📋
depart|khởi hành|The train departs at noon.|Tàu khởi hành lúc mười hai giờ trưa.
boarding pass|thẻ lên máy bay|Show your boarding pass, please.|Vui lòng xuất trình thẻ lên máy bay.|🎫 ✈️
carry-on|hành lý xách tay|Is this your only carry-on?|Đây là hành lý xách tay duy nhất của bạn à?|🧳
aisle|lối đi giữa hai hàng ghế|I'd like an aisle seat.|Tôi muốn ghế cạnh lối đi.
destination|điểm đến|What is your final destination?|Điểm đến cuối của bạn là đâu?
agency|công ty đại lý|The travel agency booked everything.|Đại lý du lịch đã đặt hết.
fare|tiền vé|The bus fare went up again.|Tiền vé xe buýt lại tăng.
round trip|chuyến khứ hồi|A round trip costs ninety dollars.|Vé khứ hồi giá chín mươi đô.|🔄 ✈️
reimburse|hoàn lại chi phí|The company will reimburse your taxi.|Công ty sẽ hoàn tiền taxi cho bạn.|💵 ↩️
#TOEIC|Khách sạn và thuê xe
reservation|sự đặt chỗ trước|I have a reservation for two nights.|Tôi đã đặt phòng hai đêm.
front desk|quầy lễ tân|Leave the key at the front desk.|Để chìa khóa ở quầy lễ tân.|🛎️ 💁
suite|phòng khách sạn hạng sang|They upgraded us to a suite.|Họ nâng chúng tôi lên phòng hạng sang.|🛏️ 👑
complimentary|miễn phí kèm theo|Breakfast is complimentary.|Bữa sáng được miễn phí.|🎁 🆓
housekeeping|bộ phận dọn phòng|Call housekeeping for more towels.|Gọi dọn phòng để xin thêm khăn.|🧹 🛏️
guest|khách|Every guest gets free parking.|Khách nào cũng được đỗ xe miễn phí.
rental|việc thuê, đồ cho thuê|The rental includes insurance.|Tiền thuê đã gồm bảo hiểm.
vehicle|xe cộ|Park your vehicle behind the hotel.|Đỗ xe phía sau khách sạn.
mileage|số dặm xe đã chạy|The car has low mileage.|Xe này chạy chưa nhiều.|🚗 🔢
amenity|tiện nghi|The pool is a popular amenity.|Hồ bơi là tiện nghi được ưa chuộng.|🏊 📶
#TOEIC|Nhà hàng và tiệc
cater|phục vụ đồ ăn cho sự kiện|They cater for weddings and parties.|Họ nấu tiệc cưới và liên hoan.|🍽️ 🎉
ingredient|nguyên liệu|Fresh ingredients make a big difference.|Nguyên liệu tươi tạo khác biệt lớn.
appetizer|món khai vị|Soup is a good appetizer.|Súp là món khai vị ngon.|🥗
beverage|đồ uống|Beverages are not included.|Chưa bao gồm đồ uống.|🥤 🍹
cuisine|ẩm thực|I love Thai cuisine.|Tôi mê ẩm thực Thái.|🍜 👨‍🍳
vegetarian|người ăn chay; món chay|Do you have vegetarian dishes?|Quán có món chay không?
banquet|tiệc lớn|The banquet starts at seven.|Tiệc bắt đầu lúc bảy giờ.|🍽️ 🥂
host|chủ tiệc; đứng ra tổ chức|Our company will host the dinner.|Công ty tôi sẽ tổ chức bữa tối.
portion|khẩu phần|The portions here are huge.|Khẩu phần ở đây rất to.
server|người phục vụ bàn|Our server was very friendly.|Người phục vụ bàn rất thân thiện.
#TOEIC|Bảo hành và chăm sóc khách
warranty|bảo hành|The laptop has a two-year warranty.|Máy tính được bảo hành hai năm.
guarantee|cam kết, bảo đảm|We guarantee next-day delivery.|Chúng tôi cam kết giao trong ngày hôm sau.
defect|lỗi sản phẩm|The defect is easy to see.|Lỗi này nhìn là thấy.|📱 ❌
repair|sửa chữa|It costs too much to repair.|Sửa thì tốn quá.
inconvenience|sự bất tiện|We are sorry for the inconvenience.|Chúng tôi xin lỗi vì sự bất tiện này.|😕 🚧
representative|người đại diện|A representative will call you.|Một người đại diện sẽ gọi cho bạn.
inquiry|câu hỏi, yêu cầu thông tin|Thank you for your inquiry.|Cảm ơn bạn đã gửi câu hỏi.
feedback|góp ý, phản hồi|We value your feedback.|Chúng tôi trân trọng góp ý của bạn.
loyal|trung thành|Loyal customers get a free gift.|Khách quen được tặng quà.
respond|hồi đáp|We respond within one day.|Chúng tôi hồi đáp trong một ngày.
#TOEIC|Thông báo nơi công cộng
announcement|thông báo|Listen to the next announcement.|Hãy nghe thông báo tiếp theo.
notice|bảng thông báo; để ý thấy|There is a notice on the door.|Có bảng thông báo trên cửa.
temporary|tạm thời|This is a temporary entrance.|Đây là lối vào tạm thời.
renovation|việc sửa sang|The lobby is closed for renovation.|Sảnh đóng cửa để sửa sang.|🏗️ 🎨
entrance|lối vào|Meet me at the main entrance.|Gặp tôi ở cổng chính.
exit|lối ra|Use the exit on the left.|Hãy đi lối ra bên trái.
restrict|hạn chế|We restrict parking on this street.|Đường này hạn chế đỗ xe.
permit|giấy phép; cho phép|You need a permit to park here.|Bạn cần giấy phép để đỗ ở đây.
resident|cư dân|Residents can use the gym.|Cư dân được dùng phòng tập.
until further notice|cho đến khi có thông báo mới|It is closed until further notice.|Đóng cửa cho đến khi có thông báo mới.|🚫 📋
#TOEIC|Ngân hàng
account|tài khoản|I'd like to open an account.|Tôi muốn mở tài khoản.
withdraw|rút tiền|You can withdraw cash here.|Bạn rút tiền ở đây được.
loan|khoản vay|She got a loan for her shop.|Cô ấy vay được tiền mở tiệm.
interest rate|lãi suất|The interest rate is quite low.|Lãi suất khá thấp.|🏦 📈
statement|bản sao kê|Check your statement every month.|Hãy xem sao kê mỗi tháng.
branch|chi nhánh|Our branch closes at four.|Chi nhánh chúng tôi đóng cửa lúc bốn giờ.
mortgage|khoản vay mua nhà|They pay the mortgage together.|Họ cùng trả tiền vay mua nhà.
currency|tiền tệ|What currency do they use?|Họ dùng loại tiền nào?
exchange|đổi, trao đổi|Where can I exchange money?|Tôi đổi tiền ở đâu được?
debt|khoản nợ|He finally paid off his debt.|Cuối cùng anh ấy đã trả hết nợ.
#TOEIC|Kế toán và ngân sách
accountant|kế toán viên|The accountant found the error.|Kế toán viên đã tìm ra lỗi.
expense|chi phí|Travel is our biggest expense.|Đi lại là chi phí lớn nhất.
allocate|phân bổ|We allocate money to each team.|Chúng tôi phân bổ tiền cho từng nhóm.|🥧 👥
audit|kiểm toán|The audit will take a week.|Việc kiểm toán mất một tuần.
fiscal year|năm tài chính|The fiscal year ends in March.|Năm tài chính kết thúc vào tháng Ba.|📅 💹
asset|tài sản|The building is our main asset.|Tòa nhà là tài sản chính của chúng tôi.|🏢 💎
balance sheet|bảng cân đối kế toán|The balance sheet looks healthy.|Bảng cân đối trông rất ổn.|⚖️ 📊
cut back on|cắt giảm|We must cut back on travel.|Chúng ta phải cắt giảm đi lại.|✂️ 💸
exceed|vượt quá|Costs must not exceed the limit.|Chi phí không được vượt mức.
sufficient|đủ|We have sufficient funds.|Chúng tôi có đủ tiền.
#TOEIC|Nghiên cứu thị trường
survey|khảo sát|Please complete this short survey.|Vui lòng làm khảo sát ngắn này.
consumer|người tiêu dùng|Consumers want simple products.|Người tiêu dùng muốn sản phẩm đơn giản.
competitor|đối thủ cạnh tranh|Our competitor lowered its prices.|Đối thủ đã hạ giá.
demand|nhu cầu|Demand is highest in summer.|Nhu cầu cao nhất vào mùa hè.
analyze|phân tích|We analyze the data every month.|Tháng nào chúng tôi cũng phân tích số liệu.
strategy|chiến lược|We need a better strategy.|Chúng ta cần chiến lược tốt hơn.
persuade|thuyết phục|Good photos persuade people to buy.|Ảnh đẹp thuyết phục người ta mua.
endorse|công khai ủng hộ, quảng bá|A singer will endorse the brand.|Một ca sĩ sẽ quảng bá thương hiệu.
potential|tiềm năng|This market has great potential.|Thị trường này rất tiềm năng.
expand|mở rộng|They plan to expand overseas.|Họ định mở rộng ra nước ngoài.
#TOEIC|Phát triển sản phẩm
prototype|mẫu thử|The first prototype was too heavy.|Mẫu thử đầu tiên quá nặng.|🤖 ✏️
innovative|đổi mới, sáng tạo|It's an innovative idea.|Đó là một ý tưởng đổi mới.
feature|tính năng|This feature saves a lot of time.|Tính năng này tiết kiệm nhiều thời gian.
design|thiết kế|The design is simple and clean.|Thiết kế đơn giản, gọn gàng.
patent|bằng sáng chế|The company holds the patent.|Công ty giữ bằng sáng chế.|💡 📜
experiment|thử nghiệm|We experiment with new materials.|Chúng tôi thử nghiệm vật liệu mới.
durable|bền|This bag is light but durable.|Túi này nhẹ mà bền.|🎒 💪
release|phát hành, ra mắt|They will release it in autumn.|Họ sẽ ra mắt nó vào mùa thu.
upgrade|nâng cấp|You can upgrade for free.|Bạn được nâng cấp miễn phí.
obsolete|lỗi thời|This model is already obsolete.|Mẫu này đã lỗi thời rồi.|📼 🕸️
#TOEIC|Kiểm soát chất lượng
inspect|kiểm tra kỹ|Workers inspect every item.|Công nhân kiểm tra kỹ từng món.
standard|tiêu chuẩn|It meets the highest standards.|Nó đạt tiêu chuẩn cao nhất.
consistent|đều đặn, nhất quán|Our quality is consistent.|Chất lượng của chúng tôi đồng đều.
random|ngẫu nhiên|We test a random sample.|Chúng tôi kiểm một mẫu ngẫu nhiên.|🎲
flaw|điểm lỗi, khiếm khuyết|There is a small flaw here.|Có một điểm lỗi nhỏ ở đây.
recall|thu hồi sản phẩm|They had to recall the toys.|Họ phải thu hồi đồ chơi.
reliable|đáng tin cậy|This machine is very reliable.|Máy này rất đáng tin.
precise|chính xác đến từng chi tiết|The cut must be precise.|Vết cắt phải thật chính xác.
certificate|giấy chứng nhận|Each watch comes with a certificate.|Mỗi đồng hồ kèm giấy chứng nhận.
reject|loại bỏ, từ chối|We reject about two percent.|Chúng tôi loại khoảng hai phần trăm.
#TOEIC|Họp ban giám đốc
board of directors|hội đồng quản trị|The board of directors meets monthly.|Hội đồng quản trị họp hằng tháng.|👔 👥 🪑
committee|ủy ban|The committee has seven members.|Ủy ban có bảy thành viên.
chairperson|chủ tọa|The chairperson opened the meeting.|Chủ tọa đã khai mạc cuộc họp.|🪑 👑
minutes|biên bản họp|Who is taking the minutes?|Ai ghi biên bản họp?|📝 👥
proposal|bản đề xuất|Your proposal was accepted.|Đề xuất của bạn đã được chấp nhận.
approve|phê duyệt|The manager approved my request.|Quản lý đã duyệt yêu cầu của tôi.
unanimous|nhất trí hoàn toàn|The decision was unanimous.|Quyết định được nhất trí hoàn toàn.|🙋 🙋‍♀️ 🙋‍♂️
vote|bỏ phiếu|Let's vote on this now.|Hãy bỏ phiếu ngay bây giờ.
priority|việc ưu tiên|Safety is our first priority.|An toàn là ưu tiên số một.
adjourn|tạm kết thúc cuộc họp|Let's adjourn until Thursday.|Ta tạm dừng họp đến thứ Năm.|🔨 🚪
#TOEIC|Thuê nhà và mặt bằng
lease|hợp đồng thuê dài hạn|The lease is for one year.|Hợp đồng thuê có hạn một năm.
tenant|người thuê nhà|The tenant pays for electricity.|Người thuê trả tiền điện.|🧑 🔑
landlord|chủ nhà cho thuê|My landlord lives downstairs.|Chủ nhà tôi sống ở tầng dưới.
property|nhà đất, tài sản|This property has a garden.|Căn nhà này có vườn.
furnished|có sẵn nội thất|The apartment is fully furnished.|Căn hộ có đủ nội thất.|🛋️ 🏠
utilities|tiện ích điện, nước|Utilities are not included.|Chưa bao gồm điện nước.|💡 💧
square meter|mét vuông|It costs ten dollars per square meter.|Giá mười đô một mét vuông.|📐 ⬜
move in|dọn vào ở|You can move in next week.|Tuần sau bạn dọn vào được.|📦 🏠
convenient|thuận tiện|The location is very convenient.|Vị trí rất thuận tiện.
relocate|chuyển địa điểm|Our office will relocate in July.|Văn phòng sẽ chuyển chỗ vào tháng Bảy.|🏢 ➡️ 🏢
#TOEIC|Đầu tư và báo cáo tài chính
invest|đầu tư|They invest in small companies.|Họ đầu tư vào công ty nhỏ.
shareholder|cổ đông|Shareholders vote once a year.|Cổ đông bỏ phiếu mỗi năm một lần.|📈 🧑
stock market|thị trường chứng khoán|The stock market fell today.|Hôm nay thị trường chứng khoán giảm.
risk|rủi ro|Every business takes some risk.|Kinh doanh nào cũng có chút rủi ro.
forecast|dự báo|The sales forecast looks good.|Dự báo doanh số khả quan.
annual|hằng năm|The annual report is ready.|Báo cáo hằng năm đã xong.
merger|vụ sáp nhập|The merger created a huge company.|Vụ sáp nhập tạo ra một công ty lớn.
acquire|mua lại, có được|They acquired a rival last year.|Năm ngoái họ mua lại một đối thủ.
substantial|đáng kể, lớn|We made a substantial profit.|Chúng tôi lãi đáng kể.
decline|sụt giảm|Sales declined in the winter.|Doanh số sụt giảm vào mùa đông.
#TOEIC|Thuế và bảo hiểm
income tax|thuế thu nhập|Income tax is due in April.|Thuế thu nhập đến hạn vào tháng Tư.|💵 🏛️
deduct|khấu trừ|They deduct tax from my pay.|Họ khấu trừ thuế vào lương tôi.|💰 ➖
declare|khai báo|Do you have anything to declare?|Bạn có gì cần khai báo không?
coverage|phạm vi bảo hiểm|The plan offers full coverage.|Gói này bảo hiểm toàn bộ.|☂️ 📋
claim|yêu cầu bồi thường|I filed a claim yesterday.|Hôm qua tôi đã nộp yêu cầu bồi thường.
premium|phí bảo hiểm|My premium went up this year.|Năm nay phí bảo hiểm của tôi tăng.|📋 💵
eligible|đủ điều kiện|Are you eligible for a refund?|Bạn có đủ điều kiện hoàn tiền không?
comply with|tuân thủ|We must comply with the law.|Chúng ta phải tuân thủ luật.|📏 ✅
document|giấy tờ, tài liệu|Bring all your documents.|Mang theo mọi giấy tờ.
exempt|được miễn|Students are exempt from this fee.|Sinh viên được miễn phí này.|🆓 📄
#TOEIC|Lương thưởng và thăng tiến
bonus|tiền thưởng|We get a bonus at Tet.|Chúng tôi được thưởng dịp Tết.
benefit|phúc lợi, lợi ích|Health care is a great benefit.|Bảo hiểm y tế là phúc lợi tốt.
wage|tiền công|The hourly wage is fair.|Tiền công theo giờ khá hợp lý.
raise|sự tăng lương; nâng lên|She asked for a raise.|Cô ấy xin tăng lương.
overtime|giờ làm thêm|I worked overtime last night.|Tối qua tôi làm thêm giờ.
pension|lương hưu|He lives on his pension.|Ông ấy sống bằng lương hưu.
retire|nghỉ hưu|My father will retire soon.|Bố tôi sắp nghỉ hưu.
resign|từ chức|The director decided to resign.|Giám đốc quyết định từ chức.
dedication|sự tận tâm|Thank you for your dedication.|Cảm ơn sự tận tâm của bạn.
recognize|ghi nhận, nhận ra|We recognize hard work here.|Ở đây chúng tôi ghi nhận sự chăm chỉ.
#TOEIC|Y tế và nha khoa
appointment|cuộc hẹn|I have an appointment at ten.|Tôi có hẹn lúc mười giờ.
medical record|hồ sơ bệnh án|Your medical record is private.|Hồ sơ bệnh án của bạn là riêng tư.|📋 🩺
symptom|triệu chứng|A cough is a common symptom.|Ho là triệu chứng thường gặp.
prescription|đơn thuốc|You need a prescription for this.|Thuốc này cần có đơn.
pharmacy|hiệu thuốc|The pharmacy is open all night.|Hiệu thuốc mở suốt đêm.
dentist|nha sĩ|See a dentist twice a year.|Mỗi năm đi nha sĩ hai lần.
treatment|sự điều trị|The treatment takes two weeks.|Điều trị mất hai tuần.
checkup|khám sức khỏe định kỳ|The checkup is free for staff.|Nhân viên được khám miễn phí.|🩺 ✅
dose|liều thuốc|Take one dose after dinner.|Uống một liều sau bữa tối.
recover|hồi phục|She will recover quickly.|Cô ấy sẽ hồi phục nhanh.
#TOEIC|Bảo tàng, phim, sân khấu
exhibition|triển lãm|The exhibition closes on Sunday.|Triển lãm đóng cửa vào Chủ nhật.
admission|vé vào cửa, sự nhận vào|Admission is free for children.|Trẻ em được vào cửa miễn phí.
performance|buổi biểu diễn|The evening performance sold out.|Suất diễn tối đã hết vé.
rehearsal|buổi diễn tập|The rehearsal went very well.|Buổi diễn tập rất suôn sẻ.
critic|nhà phê bình|The critic loved the film.|Nhà phê bình rất thích bộ phim.
sculpture|tác phẩm điêu khắc|This sculpture is made of ice.|Tác phẩm điêu khắc này làm từ băng.
collection|bộ sưu tập|The museum has a coin collection.|Bảo tàng có bộ sưu tập tiền xu.
souvenir|quà lưu niệm|I bought a souvenir for you.|Tôi mua quà lưu niệm cho bạn.
donate|quyên góp, tặng|He donated a painting to them.|Ông ấy tặng họ một bức tranh.
sold out|hết vé, cháy hàng|Sorry, tonight is sold out.|Xin lỗi, tối nay hết vé.|🎫 🚫
#TOEIC|Báo chí và truyền thông
subscribe|đăng ký theo dõi, đặt mua|I subscribe to two magazines.|Tôi đặt mua hai tạp chí.|🔔 📰
article|bài báo|She wrote an article about bees.|Cô ấy viết một bài về loài ong.
editor|biên tập viên|The editor changed the title.|Biên tập viên đã đổi tiêu đề.
journalist|nhà báo|The journalist asked good questions.|Nhà báo hỏi rất hay.
publish|xuất bản|They publish ten books a year.|Họ xuất bản mười cuốn mỗi năm.
broadcast|phát sóng|The game was broadcast live.|Trận đấu được phát sóng trực tiếp.
press release|thông cáo báo chí|We sent out a press release.|Chúng tôi đã gửi thông cáo báo chí.|📰 📣
headline|tiêu đề báo|I only read the headline.|Tôi chỉ đọc tiêu đề.
issue|số báo; vấn đề|It's in the March issue.|Nó nằm ở số báo tháng Ba.
circulation|số lượng phát hành báo|The magazine's circulation is falling.|Lượng phát hành của tạp chí đang giảm.|📰 🔢
#TOEIC|Sản xuất và an toàn
manufacture|sản xuất hàng loạt|They manufacture bikes in Hanoi.|Họ sản xuất xe đạp ở Hà Nội.
assembly line|dây chuyền lắp ráp|The assembly line runs all day.|Dây chuyền chạy cả ngày.|🏭 🤖
raw material|nguyên liệu thô|Raw materials come from abroad.|Nguyên liệu thô nhập từ nước ngoài.|🌲 ⛏️
capacity|công suất, sức chứa|The plant is at full capacity.|Nhà máy đang chạy hết công suất.
protective|để bảo vệ|Wear protective glasses here.|Đeo kính bảo hộ ở đây.
hazard|mối nguy hiểm|Wet floors are a hazard.|Sàn ướt là mối nguy.
efficient|hiệu quả, năng suất|The new machine is more efficient.|Máy mới hiệu quả hơn.
output|sản lượng|Output rose by ten percent.|Sản lượng tăng mười phần trăm.
automate|tự động hóa|They plan to automate packing.|Họ định tự động hóa khâu đóng gói.|🤖 ⚙️
shut down|ngừng hoạt động|They shut down the plant for repairs.|Họ dừng nhà máy để sửa chữa.|🔌 🛑
#IELTS|Nơi chốn và nhà ở
hometown|quê, thành phố quê nhà|My hometown is famous for tea.|Quê tôi nổi tiếng về trà.|🏘️ ❤️
suburb|ngoại ô|We live in a quiet suburb.|Chúng tôi sống ở ngoại ô yên tĩnh.
rural|thuộc nông thôn|Rural life is slower.|Cuộc sống nông thôn chậm hơn.
urban|thuộc đô thị|Urban areas grow very fast.|Khu đô thị phát triển rất nhanh.
spacious|rộng rãi|The living room is spacious.|Phòng khách rộng rãi.|🛋️ ↔️
scenery|phong cảnh|The mountain scenery is beautiful.|Phong cảnh núi rất đẹp.
facility|cơ sở vật chất|The new sports facility is free.|Cơ sở thể thao mới được miễn phí.
peaceful|yên bình|It feels peaceful in the morning.|Buổi sáng rất yên bình.
within walking distance|gần, đi bộ là tới|Shops are within walking distance.|Đi bộ là tới cửa hàng.|🚶 📍
cost of living|chi phí sinh hoạt|The cost of living is high.|Chi phí sinh hoạt cao.|🛒 🏠 💵
#IELTS|Giáo dục
curriculum|chương trình học|The curriculum includes music.|Chương trình học có môn nhạc.
compulsory|bắt buộc theo quy định|English is a compulsory subject.|Tiếng Anh là môn bắt buộc.
academic|thuộc học thuật|His academic results are excellent.|Kết quả học của cậu ấy rất tốt.
discipline|kỷ luật; ngành học|Learning alone needs discipline.|Tự học cần kỷ luật.
tuition fee|học phí|The tuition fee rose again.|Học phí lại tăng.|🎓 💵
literacy|khả năng đọc viết|Literacy improves people's lives.|Biết chữ giúp đời sống tốt hơn.|📖 ✍️
distance learning|học từ xa|Distance learning suits busy people.|Học từ xa hợp với người bận rộn.|💻 🎓
critical thinking|tư duy phản biện|Schools should teach critical thinking.|Trường nên dạy tư duy phản biện.|think.think ❓
gap year|năm nghỉ trước khi học tiếp|She worked during her gap year.|Cô ấy đi làm trong năm nghỉ.|🎒 🌍
well-rounded|toàn diện|Sport helps create well-rounded students.|Thể thao giúp học sinh phát triển toàn diện.|📚 ⚽ 🎨
#IELTS|Công việc và lối sống
occupation|nghề nghiệp|Teaching is a tiring occupation.|Dạy học là nghề vất vả.
job satisfaction|sự hài lòng với công việc|Job satisfaction matters more than money.|Hài lòng với nghề quan trọng hơn tiền.|laugh.up 💼
work-life balance|cân bằng công việc và cuộc sống|A good work-life balance prevents stress.|Cân bằng tốt giúp tránh căng thẳng.|💼 ⚖️ 🏠
flexible|linh hoạt|Flexible hours help young parents.|Giờ linh hoạt giúp bố mẹ trẻ.
commute|đi lại từ nhà đến chỗ làm|I commute by bus every day.|Ngày nào tôi cũng đi làm bằng xe buýt.
unemployment|nạn thất nghiệp|Unemployment is a serious problem.|Thất nghiệp là vấn đề nghiêm trọng.
rewarding|đáng công, bổ ích|Nursing is hard but rewarding.|Nghề y tá vất vả nhưng đáng công.|💪 🏅
workload|khối lượng công việc|My workload doubled last month.|Tháng trước việc của tôi tăng gấp đôi.|📚 😫
entrepreneur|người khởi nghiệp|The young entrepreneur sells shoes online.|Người khởi nghiệp trẻ bán giày qua mạng.
leisure|thời gian rảnh, giải trí|People have less leisure time now.|Giờ người ta ít thời gian rảnh hơn.
#IELTS|Mô tả tăng giảm
rise steadily|tăng đều|The figure continued to rise steadily.|Con số tiếp tục tăng đều.|📈
sharply|mạnh, đột ngột|Prices fell sharply in 2020.|Giá giảm mạnh năm 2020.
gradually|dần dần|The number gradually went down.|Con số giảm dần.
remain stable|giữ ổn định|Sales are likely to remain stable.|Doanh số có thể giữ ổn định.|➡️ 📊
peak|đỉnh; đạt đỉnh|Visitor numbers peaked in August.|Lượng khách đạt đỉnh vào tháng Tám.
fluctuate|dao động|Oil prices fluctuate every day.|Giá dầu dao động mỗi ngày.|📈 📉
slight|nhẹ, không đáng kể|There was a slight drop in May.|Tháng Năm giảm nhẹ.
overall|nhìn chung|Overall, car use increased.|Nhìn chung, việc dùng ô tô tăng.
period|giai đoạn|The period lasted ten years.|Giai đoạn đó kéo dài mười năm.
figure|con số, số liệu|The figure reached five million.|Con số đạt năm triệu.
#IELTS|Tả người gây ấn tượng
admire|ngưỡng mộ|I really admire my grandfather.|Tôi rất ngưỡng mộ ông tôi.
generous|hào phóng|She is generous with her time.|Cô ấy không tiếc thời gian giúp người.
ambitious|có tham vọng|He is young and ambitious.|Anh ấy trẻ và nhiều tham vọng.
outgoing|hòa đồng, cởi mở|My sister is more outgoing.|Chị tôi cởi mở hơn.|laugh.wave 🎉
open-minded|cởi mở với ý mới|Travel makes people open-minded.|Đi nhiều giúp người ta cởi mở.|💭 🌍
determined|quyết tâm|She was determined to win.|Cô ấy quyết tâm thắng.
sense of humor|khiếu hài hước|He has a great sense of humor.|Anh ấy rất có khiếu hài hước.|laugh.point 😂
role model|tấm gương|My mother is my role model.|Mẹ là tấm gương của tôi.|🌟 🧑
look up to|kính trọng, noi theo|Many students look up to him.|Nhiều học sinh kính trọng thầy.|👀 🌟
influence|ảnh hưởng|Teachers have a big influence.|Thầy cô có ảnh hưởng lớn.
#IELTS|Công nghệ và đời sống
device|thiết bị nhỏ|I check three devices daily.|Mỗi ngày tôi xem ba thiết bị.
artificial intelligence|trí tuệ nhân tạo|Artificial intelligence can write text.|Trí tuệ nhân tạo viết được văn bản.|🤖 🧠
access|quyền truy cập; tiếp cận|Not everyone has access to wifi.|Không phải ai cũng tiếp cận được wifi.
convenience|sự tiện lợi|People pay for convenience.|Người ta trả tiền cho sự tiện lợi.
privacy|sự riêng tư|Apps should protect our privacy.|Ứng dụng nên bảo vệ sự riêng tư.
revolutionize|làm thay đổi hoàn toàn|Phones revolutionized daily life.|Điện thoại đã thay đổi hẳn đời sống.
addicted to|nghiện|Some teenagers are addicted to games.|Một số thiếu niên nghiện trò chơi.|📱 ⛓️
face-to-face|trực tiếp gặp mặt|I prefer face-to-face lessons.|Tôi thích học trực tiếp hơn.|🗣️ 👥
rely on|dựa vào|We rely on maps too much.|Ta dựa vào bản đồ quá nhiều.|🤝 🧍
up-to-date|cập nhật|Keep your software up-to-date.|Hãy cập nhật phần mềm.
#IELTS|Biến đổi khí hậu
global warming|sự nóng lên toàn cầu|Global warming affects every country.|Trái Đất nóng lên ảnh hưởng mọi nước.|🌍 🌡️
carbon emissions|khí thải carbon|We must reduce carbon emissions.|Ta phải giảm khí thải carbon.|🏭 💨
fossil fuel|nhiên liệu hóa thạch|Coal is a fossil fuel.|Than là nhiên liệu hóa thạch.|🛢️ ⛽
renewable|tái tạo được|Wind is a renewable source.|Gió là nguồn tái tạo được.|♻️ ☀️
drought|hạn hán|The drought destroyed the crops.|Hạn hán phá hủy mùa màng.
sustainable|bền vững|We need sustainable farming.|Ta cần nông nghiệp bền vững.|🌱 ♻️
conserve|gìn giữ, tiết kiệm|Turn it off to conserve water.|Tắt đi để tiết kiệm nước.|💧 🤲
deforestation|nạn phá rừng|Deforestation is hard to stop.|Nạn phá rừng khó ngăn.
contaminate|làm ô nhiễm|Factories can contaminate rivers.|Nhà máy có thể làm ô nhiễm sông.
raise awareness|nâng cao nhận thức|Schools can raise awareness early.|Trường có thể nâng cao nhận thức từ sớm.|📣 💡
#IELTS|Sức khỏe cộng đồng
obesity|béo phì|Obesity is rising among children.|Béo phì ở trẻ em đang tăng.|🍔 ⚖️
nutrition|dinh dưỡng|Good nutrition helps you focus.|Dinh dưỡng tốt giúp bạn tập trung.
sedentary|ít vận động|Office workers have sedentary lives.|Dân văn phòng ít vận động.|🪑 💻
prevent|ngăn ngừa|Exercise can prevent illness.|Tập luyện có thể ngăn bệnh.
disease|bệnh tật|The disease spreads quickly.|Bệnh lây nhanh.
life expectancy|tuổi thọ trung bình|Life expectancy is higher today.|Ngày nay tuổi thọ cao hơn.|👵 📈
mental health|sức khỏe tinh thần|Sleep is good for mental health.|Ngủ tốt cho sức khỏe tinh thần.|🧠 💚
processed food|thực phẩm chế biến sẵn|Processed food is cheap and fast.|Đồ chế biến sẵn rẻ và nhanh.|🥫 🍟
immune system|hệ miễn dịch|Fruit supports your immune system.|Trái cây tốt cho hệ miễn dịch.|🛡️ 🦠
moderate|vừa phải|Moderate exercise is enough.|Tập vừa phải là đủ.
#IELTS|Đô thị và giao thông
congestion|sự tắc nghẽn|New roads did not end congestion.|Đường mới không hết tắc nghẽn.|🚗 🚕 🚙
infrastructure|cơ sở hạ tầng|The city needs better infrastructure.|Thành phố cần hạ tầng tốt hơn.|🌉 🛣️
overcrowded|quá đông|The buses are overcrowded.|Xe buýt quá đông.|👥 👥 👥
pedestrian|người đi bộ|Pedestrians need wider streets.|Người đi bộ cần đường rộng hơn.
affordable housing|nhà ở giá vừa túi tiền|Cities lack affordable housing.|Thành phố thiếu nhà giá vừa túi tiền.|🏠 👍
public transport|giao thông công cộng|Public transport should be cheaper.|Giao thông công cộng nên rẻ hơn.
rush hour|giờ cao điểm|Avoid the center during rush hour.|Tránh vào trung tâm lúc cao điểm.|🕔 🚗
migrate|di cư|Young people migrate to cities.|Người trẻ di cư lên thành phố.|🎒 🏙️
green space|không gian xanh|Every district needs green space.|Quận nào cũng cần không gian xanh.|🌳 🏞️
skyscraper|nhà chọc trời|The skyscraper has eighty floors.|Tòa nhà chọc trời có tám mươi tầng.
#IELTS|Du lịch và di sản
heritage|di sản|The old town is a heritage site.|Phố cổ là một di sản.
tourist attraction|điểm thu hút khách|The bridge is a tourist attraction.|Cây cầu là điểm thu hút khách.|📸 🗼
local economy|kinh tế địa phương|Tourism helps the local economy.|Du lịch giúp kinh tế địa phương.|🏪 💵
preserve|bảo tồn|We should preserve old buildings.|Ta nên bảo tồn nhà cổ.
authentic|đích thực, nguyên gốc|I love authentic street food.|Tôi mê đồ ăn đường phố đúng vị.|💯 🍜
unforgettable|không thể quên|It was an unforgettable trip.|Đó là chuyến đi không thể quên.
off the beaten track|nơi ít người biết đến|We stayed off the beaten track.|Chúng tôi ở nơi ít người biết.|🧭 🌲
immerse yourself in|đắm mình vào|Travel to immerse yourself in a culture.|Đi để đắm mình vào một nền văn hóa.|🤿 🎎
peak season|mùa cao điểm|Hotels are full in peak season.|Mùa cao điểm khách sạn kín phòng.|🏖️ 📈
landmark|công trình biểu tượng|The tower is a famous landmark.|Tòa tháp là biểu tượng nổi tiếng.|🗼
#IELTS|So sánh số liệu
proportion|tỷ lệ|A large proportion of students work.|Tỷ lệ lớn sinh viên đi làm.
majority|phần lớn|The majority of users are young.|Phần lớn người dùng là người trẻ.
minority|thiểu số, phần nhỏ|Only a minority chose tea.|Chỉ một phần nhỏ chọn trà.
twice as many|nhiều gấp đôi|There were twice as many women.|Số phụ nữ nhiều gấp đôi.|2️⃣ ✖️
account for|chiếm bao nhiêu phần|Cars account for half the traffic.|Ô tô chiếm nửa lượng xe.|🥧 🔢
in contrast|trái lại|In contrast, bus use fell.|Trái lại, việc đi buýt giảm.|↔️ 🌗
respectively|lần lượt theo thứ tự|They scored 6 and 7 respectively.|Họ lần lượt được 6 và 7 điểm.|1️⃣ 2️⃣
approximately|xấp xỉ|Approximately 300 people replied.|Xấp xỉ 300 người trả lời.
category|hạng mục|Food was the largest category.|Đồ ăn là hạng mục lớn nhất.
significant|đáng kể, có ý nghĩa|There is a significant difference.|Có sự khác biệt đáng kể.
#IELTS|Gia đình và xã hội
upbringing|sự nuôi dạy|He had a strict upbringing.|Anh ấy được nuôi dạy nghiêm.
generation|thế hệ|Each generation has new problems.|Thế hệ nào cũng có vấn đề mới.
extended family|đại gia đình|I grew up in an extended family.|Tôi lớn lên trong đại gia đình.|👨‍👩‍👧 👵 👴
aging population|dân số già hóa|Japan has an aging population.|Nhật Bản có dân số già hóa.|👵 👴 📈
gender equality|bình đẳng giới|Gender equality starts at home.|Bình đẳng giới bắt đầu từ nhà.|👩 ⚖️ 👨
bring up|nuôi lớn|It is hard to bring up children alone.|Một mình nuôi con rất khó.|👶 ➡️ 🧑
household chore|việc nhà|Cooking is my favorite household chore.|Nấu ăn là việc nhà tôi thích nhất.|🧹 🧺
conflict|mâu thuẫn|Money often causes conflict.|Tiền hay gây mâu thuẫn.
poverty|sự nghèo đói|Education can reduce poverty.|Giáo dục có thể giảm nghèo.
contribute to|góp phần vào|Volunteers contribute to society.|Tình nguyện viên góp phần cho xã hội.|🤲 🧩
#IELTS|Truyền thông và quảng cáo
mass media|truyền thông đại chúng|Mass media shapes our opinions.|Truyền thông định hình ý kiến của ta.|📺 📰 📻
bias|sự thiên lệch|Every newspaper has some bias.|Báo nào cũng có chút thiên lệch.|⚖️ 👈
mislead|gây hiểu sai|Some ads mislead customers.|Một số quảng cáo gây hiểu sai.
consumerism|chủ nghĩa tiêu dùng|Consumerism creates a lot of waste.|Chủ nghĩa tiêu dùng tạo nhiều rác.|🛍️ 🛍️
celebrity|người nổi tiếng|The celebrity posts every day.|Người nổi tiếng đó đăng bài mỗi ngày.
censorship|sự kiểm duyệt|People disagree about censorship.|Người ta bất đồng về kiểm duyệt.|🤐 📰
reliable source|nguồn đáng tin|Always check for a reliable source.|Luôn tìm nguồn đáng tin.|📚 ✅
go viral|lan truyền chóng mặt|The clip will go viral.|Đoạn phim này sẽ lan rất nhanh.|📱 🚀
exaggerate|phóng đại|Reporters sometimes exaggerate the danger.|Phóng viên đôi khi phóng đại nguy hiểm.
informative|nhiều thông tin bổ ích|The program is fun and informative.|Chương trình vui và bổ ích.
#IELTS|Nghệ thuật và sáng tạo
creativity|sự sáng tạo|Art classes develop creativity.|Lớp mỹ thuật phát triển sáng tạo.
masterpiece|kiệt tác|The painting is a masterpiece.|Bức tranh là một kiệt tác.
inspire|truyền cảm hứng|Her songs inspire young people.|Bài hát của cô truyền cảm hứng cho người trẻ.
contemporary|đương đại|I enjoy contemporary dance.|Tôi thích múa đương đại.
craft|nghề thủ công|The village keeps this craft alive.|Ngôi làng giữ nghề này sống.
appreciate|cảm thụ, trân trọng|Children learn to appreciate art.|Trẻ học cách cảm thụ nghệ thuật.
funding|tiền tài trợ|The theater lost its funding.|Nhà hát mất nguồn tài trợ.|💰 🤝
talent|tài năng|Practice matters more than talent.|Luyện tập quan trọng hơn tài năng.
abstract|trừu tượng|Abstract art confuses some people.|Tranh trừu tượng khiến một số người khó hiểu.
express|bày tỏ|Music helps us express feelings.|Âm nhạc giúp ta bày tỏ cảm xúc.
#IELTS|Khoa học và nghiên cứu
evidence|bằng chứng|There is strong evidence for this.|Có bằng chứng rõ cho điều này.
theory|giả thuyết, lý thuyết|The theory was proved wrong.|Giả thuyết đã bị chứng minh là sai.
conduct research|tiến hành nghiên cứu|They conduct research on sleep.|Họ nghiên cứu về giấc ngủ.|🔬 📋
laboratory|phòng thí nghiệm|The laboratory is on campus.|Phòng thí nghiệm ở trong trường.
hypothesis|giả thiết cần kiểm chứng|The test supported our hypothesis.|Thử nghiệm ủng hộ giả thiết.|🤔 🧪
breakthrough|bước đột phá|It was a medical breakthrough.|Đó là bước đột phá y học.
observe|quan sát|Scientists observe the birds daily.|Nhà khoa học quan sát chim mỗi ngày.
conclude|kết luận|The authors conclude that music helps.|Tác giả kết luận rằng âm nhạc có ích.
species|loài|They found a new species.|Họ tìm thấy loài mới.
phenomenon|hiện tượng|Lightning is a natural phenomenon.|Sét là hiện tượng tự nhiên.
#IELTS|Đời sống đại học
lecture|bài giảng ở đại học|The lecture begins at nine.|Bài giảng bắt đầu lúc chín giờ.
assignment|bài tập được giao|The assignment is due on Friday.|Bài tập đến hạn thứ Sáu.
seminar|buổi thảo luận nhóm|We present ideas in the seminar.|Chúng tôi trình bày ý tưởng trong buổi thảo luận.
tutor|giảng viên hướng dẫn|My tutor gave useful advice.|Giảng viên hướng dẫn cho lời khuyên hữu ích.
dissertation|luận văn tốt nghiệp|She is writing her dissertation.|Cô ấy đang viết luận văn.|📚 🎓
scholarship|học bổng|He won a full scholarship.|Cậu ấy giành học bổng toàn phần.
faculty|khoa; đội ngũ giảng viên|She joined the law faculty.|Cô ấy vào khoa luật.
accommodation|chỗ ở|Student accommodation is limited.|Chỗ ở cho sinh viên có hạn.
enroll|ghi danh|I want to enroll in this course.|Tôi muốn ghi danh khóa này.
plagiarism|đạo văn|Plagiarism is a serious offense.|Đạo văn là lỗi nghiêm trọng.|📄 ©️ 🚫
#IELTS|Mô tả quy trình
stage|giai đoạn, bước|The first stage is washing.|Bước đầu tiên là rửa.
subsequently|sau đó|The leaves are subsequently dried.|Sau đó lá được sấy khô.|1️⃣ ➡️ 2️⃣
harvest|thu hoạch|Farmers harvest coffee in winter.|Nông dân thu hoạch cà phê vào mùa đông.
ferment|lên men|The beans ferment for two days.|Hạt lên men trong hai ngày.|🍇 🍷
filter|lọc|Sand can filter dirty water.|Cát có thể lọc nước bẩn.
convert into|biến đổi thành|The waste is easy to convert into gas.|Rác dễ biến đổi thành khí đốt.|🔄 ⚡
container|thùng, vật chứa|The liquid goes into a container.|Chất lỏng chảy vào thùng chứa.
evaporate|bay hơi|The water will evaporate slowly.|Nước sẽ bay hơi dần.|💧 ☁️
distribute|phân phối|Trucks distribute milk to shops.|Xe tải phân phối sữa đến cửa hàng.
cycle|chu trình|The cycle begins again in spring.|Chu trình lại bắt đầu vào mùa xuân.
#IELTS|Tội phạm và pháp luật
offender|người phạm tội|Young offenders need education.|Người phạm tội trẻ cần được giáo dục.
punishment|hình phạt|The punishment was too light.|Hình phạt quá nhẹ.
prison sentence|án tù|He received a short prison sentence.|Anh ta nhận án tù ngắn.|🔒 ⚖️
deter|răn đe, làm nản lòng|Cameras may deter thieves.|Máy quay có thể răn đe kẻ trộm.|✋ 🚫
rehabilitation|sự cải tạo, phục hồi|Rehabilitation gives people a second chance.|Cải tạo cho người ta cơ hội thứ hai.|🌱 🤝
commit a crime|phạm tội|Few people commit a crime twice.|Ít người phạm tội hai lần.|🦹 🚨
victim|nạn nhân|The victim received support.|Nạn nhân được hỗ trợ.
enforce|thi hành|The police enforce the law.|Cảnh sát thi hành luật.
legal|hợp pháp, thuộc pháp luật|Is it legal to park here?|Đỗ ở đây có hợp pháp không?
root cause|nguyên nhân gốc rễ|Poverty is often the root cause.|Nghèo đói thường là gốc rễ.|🌳 🔍
#IELTS|Động vật và hệ sinh thái
endangered|có nguy cơ tuyệt chủng|Tigers are an endangered species.|Hổ là loài có nguy cơ tuyệt chủng.|🐅 ⚠️
extinct|tuyệt chủng|Dinosaurs became extinct long ago.|Khủng long tuyệt chủng từ lâu.
habitat|môi trường sống|Roads destroy animal habitats.|Đường sá phá môi trường sống của thú.
ecosystem|hệ sinh thái|Bees are vital to the ecosystem.|Ong rất quan trọng với hệ sinh thái.
predator|động vật săn mồi|The owl is a night predator.|Cú là loài săn mồi ban đêm.|🦁 🎯
biodiversity|đa dạng sinh học|Forests protect biodiversity.|Rừng bảo vệ đa dạng sinh học.|🐝 🌿 🐟
captivity|tình trạng bị nuôi nhốt|Some animals suffer in captivity.|Một số con vật khổ sở khi bị nhốt.|🐒 🔒
poaching|săn bắn trộm|Poaching is still a problem.|Săn trộm vẫn là vấn đề.|🐘 🚫
adapt to|thích nghi với|Foxes adapt to city life.|Cáo thích nghi với đời sống thành phố.|🦊 🏙️
threaten|đe dọa|Plastic waste threatens sea life.|Rác nhựa đe dọa sinh vật biển.
#IELTS|Toàn cầu hóa
globalization|toàn cầu hóa|Globalization connects small towns too.|Toàn cầu hóa kết nối cả thị trấn nhỏ.|🌐 🤝
multinational|đa quốc gia|He works for a multinational company.|Anh ấy làm cho công ty đa quốc gia.|🏢 🌍
import|nhập khẩu|We import a lot of fruit.|Chúng ta nhập nhiều trái cây.
export|xuất khẩu|Vietnam exports rice and coffee.|Việt Nam xuất khẩu gạo và cà phê.
cultural identity|bản sắc văn hóa|Language protects cultural identity.|Ngôn ngữ giữ gìn bản sắc văn hóa.|🎎 🆔
widespread|phổ biến rộng rãi|English is in widespread use.|Tiếng Anh được dùng rộng rãi.
labor|lao động|Labor is cheaper in some countries.|Lao động rẻ hơn ở một số nước.
inequality|sự bất bình đẳng|Inequality is growing everywhere.|Bất bình đẳng đang tăng khắp nơi.|💰 ⚖️ 🪙
developing country|nước đang phát triển|A developing country needs skilled workers.|Nước đang phát triển cần thợ giỏi.|🌱 🗺️
interconnected|liên kết với nhau|Our lives are interconnected.|Cuộc sống của chúng ta liên kết với nhau.|🔗 🌐
#IELTS|Ngôn ngữ và trí nhớ
bilingual|song ngữ|Bilingual children switch easily.|Trẻ song ngữ chuyển tiếng dễ dàng.
native speaker|người bản ngữ|You don't need to sound like a native speaker.|Bạn không cần nói giống người bản ngữ.
acquire a language|thụ đắc một ngôn ngữ|Babies acquire a language naturally.|Trẻ nhỏ học ngôn ngữ một cách tự nhiên.|👶 🗣️
memorize|học thuộc|Don't just memorize word lists.|Đừng chỉ học thuộc danh sách từ.
dialect|phương ngữ|Her dialect is hard to follow.|Phương ngữ của cô ấy khó hiểu.|🗣️ 🗺️
die out|mai một, biến mất dần|Many languages may die out.|Nhiều ngôn ngữ có thể biến mất.|🕯️ 💨
cognitive|thuộc nhận thức|Reading builds cognitive skills.|Đọc sách rèn kỹ năng nhận thức.|🧠 ⚙️
stimulate|kích thích|Puzzles stimulate the brain.|Câu đố kích thích não.
perceive|nhận thức, cảm nhận|We perceive time differently.|Mỗi người cảm nhận thời gian một khác.
retain|giữ lại, ghi nhớ được|Sleep helps you retain information.|Giấc ngủ giúp bạn nhớ thông tin.
#IELTS|Bản đồ và sự thay đổi
demolish|phá bỏ công trình|They demolished the old market.|Họ đã phá khu chợ cũ.
construct|xây dựng|Workers constructed a new bridge.|Công nhân đã xây cầu mới.
be replaced by|được thay bằng|The trees will be replaced by shops.|Cây sẽ được thay bằng cửa hàng.|🌳 ➡️ 🏬
adjacent to|liền kề|The car park is adjacent to the station.|Bãi xe liền kề nhà ga.|🏠 🏠
transform|biến đổi hẳn|The project transformed the harbor.|Dự án đã biến đổi hẳn bến cảng.
extend|kéo dài, mở thêm|They extended the road north.|Họ kéo dài con đường lên phía bắc.
layout|cách bố trí|The layout has changed completely.|Cách bố trí đã đổi hoàn toàn.|🗺️ 📐
roundabout|vòng xoay|Turn right at the roundabout.|Rẽ phải ở vòng xoay.
surrounding|xung quanh|The surrounding fields were sold.|Ruộng xung quanh đã bị bán.
residential|thuộc khu dân cư|It is now a residential area.|Giờ đó là khu dân cư.
#IELTS|Chính phủ và chi tiêu công
authority|chính quyền, người có thẩm quyền|The local authority built a park.|Chính quyền địa phương xây công viên.
public spending|chi tiêu công|Public spending on health rose.|Chi tiêu công cho y tế đã tăng.|🏛️ 💸
taxpayer|người đóng thuế|Taxpayers want clean streets.|Người đóng thuế muốn đường sạch.|🧑 🧾
subsidy|tiền trợ cấp|Farmers receive a subsidy.|Nông dân nhận trợ cấp.|🏛️ 💵 🌾
implement|thực thi|It is hard to implement this plan.|Khó thực thi kế hoạch này.
measure|biện pháp|This measure saved many lives.|Biện pháp này cứu nhiều người.
welfare|phúc lợi xã hội|Welfare helps people without jobs.|Phúc lợi giúp người không việc làm.
tackle|giải quyết, xử lý|Cities must tackle traffic problems.|Thành phố phải xử lý vấn đề giao thông.
ban|cấm|They want to ban plastic bags.|Họ muốn cấm túi nhựa.
invest heavily in|đầu tư mạnh vào|Governments should invest heavily in schools.|Nhà nước nên đầu tư mạnh vào trường học.|💰 💰 🏫
#IELTS|Vũ trụ và năng lượng
space exploration|thám hiểm vũ trụ|Space exploration costs billions.|Thám hiểm vũ trụ tốn hàng tỷ.|🚀 🪐
satellite|vệ tinh|A satellite watches the weather.|Một vệ tinh theo dõi thời tiết.
orbit|quỹ đạo; bay quanh|The moon orbits the Earth.|Mặt trăng bay quanh Trái Đất.
astronaut|phi hành gia|The astronaut grew plants there.|Phi hành gia trồng cây ở đó.
solar power|điện mặt trời|Solar power is getting cheaper.|Điện mặt trời ngày càng rẻ.|☀️ 🔋
nuclear|hạt nhân|Nuclear energy divides opinion.|Năng lượng hạt nhân gây tranh cãi.
generate|tạo ra, sinh ra|Wind farms generate electricity.|Trang trại gió tạo ra điện.
resource|tài nguyên|Water is a precious resource.|Nước là tài nguyên quý.
feasible|khả thi|Is this plan feasible?|Kế hoạch này có khả thi không?|👍 🛠️
long-term|dài hạn|We need a long-term solution.|Ta cần giải pháp dài hạn.
#IELTS|Từ nối học thuật
furthermore|hơn nữa|Furthermore, the plan is cheap.|Hơn nữa, kế hoạch này rẻ.
nevertheless|tuy vậy|Nevertheless, some people disagree.|Tuy vậy, một số người không đồng ý.
consequently|do đó|Consequently, many shops closed.|Do đó nhiều cửa hàng đã đóng.
whereas|trong khi|Whereas cities grow, villages shrink.|Trong khi thành phố lớn lên, làng thu nhỏ.
despite|bất chấp, mặc dù|Despite the cost, it is popular.|Dù đắt, nó vẫn được ưa chuộng.
in terms of|xét về|In terms of price, trains win.|Xét về giá thì tàu hơn.|📏 💬
to some extent|ở một mức độ nào đó|I agree to some extent.|Tôi đồng ý ở mức nào đó.|🤏 👍
namely|cụ thể là|Two skills matter, namely reading and writing.|Hai kỹ năng quan trọng, cụ thể là đọc và viết.|👉 📝
hence|vì thế|It is rare, hence the high price.|Nó hiếm, vì thế giá cao.|💡 ➡️
in conclusion|kết luận lại|In conclusion, both sides have a point.|Kết luận lại, hai bên đều có lý.|🏁 📝
#IELTS|Cụm từ ghi điểm cao
play a vital role|đóng vai trò thiết yếu|Parents play a vital role here.|Cha mẹ đóng vai trò thiết yếu ở đây.|🔑 🎭
have a detrimental effect|có tác động xấu|Smoking can have a detrimental effect.|Hút thuốc có thể gây tác động xấu.|👎 💥
outweigh|lớn hơn, vượt trội|The benefits outweigh the costs.|Lợi ích lớn hơn chi phí.
a growing number of|ngày càng nhiều|A growing number of people cycle.|Ngày càng nhiều người đạp xe.|👥 📈
pose a threat|gây ra mối đe dọa|Floods pose a threat to farms.|Lũ lụt đe dọa trang trại.|⚠️ 🌊
meet the needs|đáp ứng nhu cầu|The bus must meet the needs of students.|Xe buýt phải đáp ứng nhu cầu học sinh.|✅ 🤲
strike a balance|tìm được sự cân bằng|We need to strike a balance.|Ta cần tìm sự cân bằng.|⚖️ 🧘
take into account|tính đến, xét đến|Please take into account the weather.|Hãy tính đến thời tiết.|🧮 💭
bridge the gap|thu hẹp khoảng cách|Online lessons can bridge the gap.|Bài học trực tuyến có thể thu hẹp khoảng cách.|🌉
be widely regarded as|được nhiều người xem là|Tea may be widely regarded as healthy.|Trà có thể được nhiều người xem là tốt.|👥 💭 ⭐
`;
