// Từ vựng theo chủ đề. Mỗi dòng: từ|nghĩa|câu ví dụ|dịch. Dòng "#": cấp độ|tên chủ đề.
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
`;
