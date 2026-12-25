// LUYỆN ĐỀ TOEIC, IELTS. Toàn bộ tự viết, không chép từ sách hay đề thi nào. Dòng "#": kỳ thi|tên bài|phần thi. Mỗi dòng sau:
// "=" mẹo; "I:" tranh|đúng|sai|sai|vì sao; "Q:" câu nghe|đúng|sai|sai|vì sao; "A:" "B:" "M:" lời nghe|dịch; "p:" đoạn đọc; "D:" hàng bảng, ngăn cột bằng ";"
// "?" câu hỏi|đúng|sai|sai|vì sao; "T:" câu có ___|đáp án|vì sao (hai loại này hỏi về đoạn nghe, đọc ngay trước nó; dòng "-" để tách ra)
// "S:" câu hỏi nói|câu mẫu|dịch; "K:" thẻ nói|ý|ý...|bài mẫu; "W:" đề viết|ý|ý...|bài mẫu|số từ tối thiểu.
// "F:" sơ đồ, các bước ngăn bằng ";"; "L:" hộp lựa chọn chung (đặt sau đoạn nghe, đọc), "N:" câu nối|lựa chọn đúng|vì sao; "2:" câu|đúng|đúng|sai|sai|sai|vì sao; "Y:" câu hỏi ngắn|đáp án/đáp án khác|vì sao.
const EXAM_TEXT = `
#TOEIC|Làm quen đề TOEIC và Part 1|Part 1
=Đề Nghe và Đọc có 200 câu trong khoảng 2 tiếng: Nghe 100 câu (Part 1 đến 4), Đọc 100 câu (Part 5 đến 7). Mỗi phần tối đa 495 điểm, tổng 990.
=Part 1 có 6 tranh. Mỗi tranh nghe 4 câu tả, chọn câu đúng. Nhìn tranh trước, nghĩ sẵn: ai, làm gì, ở đâu.
=Bẫy hay gặp: nhắc tới đồ vật không có trong tranh, hoặc đúng đồ vật mà sai hành động.
I:🚶 ☂️ 🌧️|Someone is walking in the rain.|Someone is swimming in a pool.|Someone is closing a window.|Tranh có người đi bộ, ô và mưa.
I:📦 🚚|Some boxes are next to a truck.|Some boxes are on a shelf.|A truck is being washed.|Tranh chỉ có thùng hàng và xe tải.
I:👩‍💻 ☕|A woman is working on a computer.|A woman is pouring coffee.|A woman is buying a computer.|Có cà phê nhưng không ai rót, đó là bẫy.
I:🚲 🌳|A bicycle is near a tree.|A man is riding a bicycle.|A tree is being cut down.|Không có người trong tranh nên câu có man là sai.
#TOEIC|Hỏi đáp với từ để hỏi|Part 2
=Part 2 có 25 câu. Nghe một câu hỏi và 3 câu đáp, đề không in chữ nào.
=Bắt thật chắc từ đầu tiên: who, what, when, where, why, how. Câu hỏi có từ để hỏi thì không đáp bằng Yes hoặc No.
=Từ nghe giống hệt câu hỏi thường là bẫy.
Q:When does the store open?|At nine in the morning.|Yes, it's open.|It's near the store.|When hỏi giờ. Yes không trả lời cho từ để hỏi.
Q:Who is leading the workshop?|Ms. Tran from marketing.|In the main hall.|It was very useful.|Who hỏi người.
Q:Where can I leave my coat?|There's a closet by the door.|Around five o'clock.|It's a new coat.|Where hỏi nơi. Từ coat lặp lại là bẫy.
Q:How long is the flight?|About two hours.|It's too heavy.|On Tuesday.|How long hỏi thời gian kéo dài.
Q:Why was the meeting canceled?|The manager is sick.|In room five.|Yes, I met him.|Why hỏi lý do.
#TOEIC|Hội thoại ở văn phòng|Part 3
=Part 3 có 13 đoạn hội thoại, mỗi đoạn 3 câu hỏi. Câu hỏi và đáp án được in ra: đọc trước khi nghe.
=Ba câu hỏi thường theo thứ tự của đoạn nghe. Câu 1 hỏi ý chung, câu 3 hỏi việc sẽ làm tiếp theo.
A:Hi, Ben. Did you order the new office chairs?|Chào Ben. Anh đặt ghế văn phòng mới chưa?
B:I did, but the supplier says they won't arrive until Thursday.|Đặt rồi, nhưng bên cung cấp nói đến thứ Năm mới tới.
A:That's a problem. The new staff start on Wednesday.|Gay nhỉ. Nhân viên mới bắt đầu thứ Tư rồi.
B:I'll ask the third floor if we can borrow some for a day.|Tôi sẽ hỏi tầng ba xem mượn được một hôm không.
?What are the speakers discussing?|Office furniture|A staff party|A lost order|Họ nói về ghế văn phòng.
?What is the problem?|The chairs will arrive late.|The chairs are too expensive.|The staff are sick.|Ghế tới thứ Năm, nhân viên bắt đầu thứ Tư.
?What will the man do next?|Contact another floor|Cancel the order|Call the supplier|Anh ấy sẽ hỏi tầng ba.
A:Excuse me, is this the right place for the training session?|Xin lỗi, đây có phải chỗ tập huấn không?
B:It was moved to room 210. The projector here is broken.|Chuyển sang phòng 210 rồi. Máy chiếu ở đây hỏng.
A:Thanks. Has it started yet?|Cảm ơn. Bắt đầu chưa?
B:In five minutes. Take a handout from the table first.|Năm phút nữa. Lấy tài liệu trên bàn trước nhé.
?Why was the session moved?|Some equipment is broken.|The room is too small.|The trainer is late.|Máy chiếu hỏng, tức là thiết bị hỏng.
?What does the man tell the woman to do?|Take a handout|Turn on a projector|Wait outside|Take a handout from the table.
#TOEIC|Bài nói ngắn: tin nhắn thoại|Part 4
=Part 4 có 10 bài nói một người, mỗi bài 3 câu hỏi. Loại hay gặp: tin nhắn thoại, thông báo, quảng cáo, bản tin.
=Tin nhắn thoại thường đi theo thứ tự: tôi là ai, gọi vì việc gì, bạn cần làm gì.
M:Hello, this is Anna from Green Dental. I'm calling about your appointment on Monday at ten. Dr. Kim will be at a conference that day, so we need to change the time. We have openings on Tuesday morning or Thursday afternoon. Please call us back before five today to choose. Thank you.|Xin chào, tôi là Anna ở nha khoa Green. Tôi gọi về lịch hẹn mười giờ thứ Hai. Hôm đó bác sĩ Kim đi hội nghị nên chúng tôi cần đổi giờ. Còn trống sáng thứ Ba hoặc chiều thứ Năm. Vui lòng gọi lại trước năm giờ hôm nay để chọn. Cảm ơn.
?Where does the caller work?|At a dental office|At a hotel|At a travel agency|Green Dental là phòng nha.
?Why is the appointment being changed?|The doctor will be away.|The office is closed for repairs.|The patient is sick.|Bác sĩ đi hội nghị.
?What should the listener do today?|Return the call|Visit the office|Send an email|Please call us back before five.
#TOEIC|Điền câu: nhìn vị trí đoán từ loại|Part 5
=Part 5 có 30 câu. Mục tiêu khoảng 20 giây một câu, để dành thời gian cho Part 7.
=Bốn đáp án cùng gốc thì hỏi từ loại. Bốn đáp án khác gốc thì hỏi nghĩa, cần đọc cả câu.
?The new printer is ___ than the old one.|quieter|quietly|quiet|Có than nên dùng so sánh hơn.
?All visitors must show ___ before entering.|identification|identify|identified|Sau động từ show cần danh từ.
?Mr. Ito ___ explained the new rules.|clearly|clear|clarity|Tả động từ explained cần trạng từ.
?The hotel offers a ___ breakfast to all guests.|complimentary|temporary|responsible|Hợp nghĩa: bữa sáng miễn phí.
?Please return the form ___ March 3.|by|until|within|Chậm nhất ngày ba: by.
?The package was sent to the ___ address.|wrong|wrongly|wrongs|Trước danh từ address cần tính từ.
#TOEIC|Điền đoạn văn: đọc câu trước câu sau|Part 6
=Part 6 có 4 đoạn, mỗi đoạn 4 chỗ trống. Có câu phải chọn cả một câu văn hợp mạch.
=Chọn thì và từ nối dựa vào câu trước và câu sau, không chỉ nhìn câu chứa chỗ trống.
p:Dear customers,
p:Our store on Hill Street will close for renovation on June 1. The work (1) about three weeks. (2) this time, you can still shop at our Park Road store.
p:We are adding a larger children's section and a small café. (3) We look forward to (4) you in our new space.
?(1)|will take|took|has taken|Việc sửa chưa xảy ra: tương lai.
?(2)|During|While|Although|This time là danh từ nên dùng during.
?(3)|We believe you will enjoy these changes.|The café closed last year.|Please return the books by Friday.|Câu trước nói về các thay đổi mới.
?(4)|seeing|see|seen|Look forward to + ing.
#TOEIC|Đọc email công việc|Part 7
=Part 7 có 54 câu, chiếm hơn nửa phần Đọc. Đọc câu hỏi trước, rồi quét tìm chi tiết.
=Với email: xem người gửi, người nhận, tiêu đề. Câu đầu thường nói mục đích.
p:From: Laura Chen. To: All sales staff. Subject: Parking on Friday
p:Please note that the east parking lot will be closed this Friday from 7 a.m. to 6 p.m. while workers repaint the lines. You may use the lot behind the library at no charge. Simply show your staff card at the gate.
p:If you are expecting visitors on Friday, please tell them about the change by Wednesday. The front desk has maps you can send them. Thank you for your patience.
?What is the purpose of the email?|To announce a parking change|To invite staff to the library|To ask for volunteers|Câu đầu nói bãi xe phía đông đóng cửa.
?What must staff show at the library lot?|A staff card|A map|A parking ticket|Show your staff card at the gate.
?What should employees do by Wednesday?|Inform their visitors|Repaint the lines|Return their cards|Tell them about the change by Wednesday.
#TOEIC|Câu hỏi có hay không và câu đáp vòng|Part 2
=Câu hỏi Do, Is, Can có thể đáp mà không cần Yes hoặc No. Câu đáp vòng thường là đáp án đúng ở mức khó.
=Câu hỏi chọn A or B thì không đáp Yes, No. Có thể đáp: Either is fine.
Q:Did you finish the sales report?|I'm still waiting for the numbers.|It's for sale.|He's a reporter.|Đáp vòng: chưa xong vì đang chờ số liệu.
Q:Would you like tea or coffee?|Either is fine, thanks.|Yes, I do.|At the café.|Câu chọn một trong hai không đáp Yes.
Q:Is there a printer on this floor?|You'll have to go upstairs.|I printed ten copies.|The floor is clean.|Ý là tầng này không có.
Q:Can you help me move this table?|Sure, where do you want it?|It's a wooden table.|He moved last year.|Nhận lời rồi hỏi lại.
Q:Has the mail come yet?|Check with the front desk.|By email.|Male and female.|Mail và male đọc giống nhau, đó là bẫy.
#TOEIC|Hội thoại mua hàng và dịch vụ|Part 3
=Câu What does the man suggest hoặc offer: chú ý Why don't we, How about, I can, Let me.
=Đáp án thường diễn đạt lại bằng từ khác: free thành at no charge, call thành contact.
A:Hello, I bought this kettle last week, but it doesn't turn on.|Xin chào, tuần trước tôi mua ấm này mà nó không lên điện.
B:I'm sorry about that. Do you have the receipt?|Tôi xin lỗi. Chị có hóa đơn không?
A:I threw it away. I paid by card, though.|Tôi vứt rồi. Nhưng tôi trả bằng thẻ.
B:That's fine. I can find the order with your card number and give you a new one at no extra cost.|Được ạ. Tôi tìm đơn theo số thẻ rồi đổi cho chị cái mới, không mất thêm tiền.
?What is wrong with the kettle?|It does not work.|It is the wrong color.|It is too small.|Doesn't turn on nghĩa là không chạy.
?What does the woman no longer have?|The receipt|The card|The box|I threw it away: hóa đơn.
?What does the man offer to do?|Replace the item|Repair the item|Give a discount|Give you a new one: đổi cái mới.
#TOEIC|Đọc quảng cáo và bảng thông báo|Part 7
=Câu hỏi NOT: dò từng đáp án trong bài, cái không thấy là đáp án.
=Để ý chữ nhỏ: ngày hết hạn, ai được hưởng, điều kiện kèm theo.
p:RIVERSIDE GYM: SPRING OFFER
p:Join before April 30 and pay only $25 a month for your first year. Membership includes the pool, all evening classes and free parking. Personal training is available for an extra fee.
p:Students with a valid ID get the first month free. Bring a friend who joins, and you will both receive a gym bag. We are open every day except public holidays.
?What is NOT included in the monthly price?|Personal training|The pool|Parking|Personal training phải trả thêm.
?Who can get a free month?|Students|Families|New staff|Students with a valid ID.
?When is the gym closed?|On public holidays|On weekends|In the evening|Open every day except public holidays.
#TOEIC|Thông báo ở sân bay và nhà ga|Part 4
=Thông báo công cộng: ai đang nghe, chuyện gì thay đổi, người nghe cần làm gì.
=Con số dễ nhầm: gate, platform, giờ. Nghe tới đâu đối chiếu đáp án tới đó.
M:Attention, passengers on flight 482 to Singapore. Because of heavy rain, your departure has been delayed by ninety minutes. The new departure time is 4:30. Please note that you will now leave from gate 15, not gate 9. Passengers may collect a free drink from the café next to gate 12 by showing a boarding pass.|Mời hành khách chuyến 482 đi Singapore chú ý. Do mưa lớn, chuyến bay bị hoãn chín mươi phút. Giờ bay mới là 4 giờ 30. Lưu ý quý khách sẽ đi từ cửa 15, không phải cửa 9. Quý khách có thể nhận đồ uống miễn phí ở quán cạnh cửa 12 khi đưa thẻ lên máy bay.
?What caused the delay?|Bad weather|A technical problem|A late crew|Because of heavy rain.
?Which gate will passengers use?|Gate 15|Gate 9|Gate 12|Cửa 9 là cửa cũ, 12 là chỗ quán.
?What can passengers get for free?|A drink|A meal|A new ticket|A free drink from the café.
#TOEIC|Tổng hợp Part 5: ngữ pháp trộn|Part 5
=Làm một lượt, câu nào quá 30 giây thì đánh dấu, chọn tạm rồi đi tiếp. TOEIC không trừ điểm câu sai nên không bỏ trống.
?The manager asked that everyone ___ on time.|arrive|arrives|arrived|Sau asked that dùng động từ gốc.
?___ the restaurant is small, it is always full.|Although|Despite|During|Sau chỗ trống là cả câu.
?The new policy will take effect ___ January 1.|on|in|at|Ngày cụ thể dùng on.
?Neither the lift nor the stairs ___ open today.|are|is|was|Động từ chia theo vế gần nhất: the stairs.
?Ms. Park has been promoted to ___ manager.|regional|region|regionally|Trước danh từ manager cần tính từ.
?The machine should be cleaned ___ to avoid damage.|regularly|regular|regularity|Tả động từ cleaned cần trạng từ.
?We are looking for someone ___ speaks Korean.|who|whose|which|Người làm chủ ngữ: who.
#TOEIC|Đề mini số 1|Đề mini
=15 câu trộn nhiều Part, làm liền một mạch trong 12 phút. Xong thì xem lại từng câu sai trong phần tổng kết.
I:👨‍🍳 🍳|A man is cooking.|A man is ordering food.|A man is washing dishes.|Tranh có đầu bếp và chảo.
Q:Where is the nearest bank?|It's across from the park.|It opens at eight.|I need some cash.|Where hỏi nơi.
Q:Why don't we take a taxi?|Good idea, it's raining.|Because I was late.|Ten dollars.|Why don't we là lời rủ, không hỏi lý do.
Q:Who approved this budget?|The finance director did.|Last Friday.|It's too high.|Who hỏi người.
A:Do you still have a room for this Saturday?|Thứ Bảy này còn phòng không?
B:We do, but only a single. All the doubles are taken.|Còn, nhưng chỉ có phòng đơn. Phòng đôi hết rồi.
A:There are two of us. Is anything available on Sunday?|Chúng tôi có hai người. Chủ nhật còn không?
B:Yes, a double with a sea view. Shall I hold it for you?|Còn, phòng đôi nhìn ra biển. Tôi giữ cho anh nhé?
?Where does the woman probably work?|At a hotel|At a theater|At an airline|Nói về phòng đơn, phòng đôi.
?Why can't the man stay on Saturday?|There are no double rooms.|The hotel is closed.|The price is too high.|All the doubles are taken.
?What does the woman offer to do?|Reserve a room|Show a room|Lower the price|Shall I hold it for you: giữ phòng.
p:NOTICE TO ALL RESIDENTS
p:The water will be turned off on Tuesday, May 6, from 9 a.m. to 1 p.m. so that the main pipe can be replaced. We suggest storing some water the night before. The laundry room will reopen on Wednesday morning. For questions, contact the building office at extension 12.
?Why will the water be turned off?|A pipe will be replaced.|The bill is unpaid.|The pool will be cleaned.|So that the main pipe can be replaced.
?What are residents advised to do?|Save some water|Leave the building|Do laundry on Tuesday|Storing some water the night before.
?When can residents do laundry again?|On Wednesday|On Tuesday afternoon|On Monday|Reopen on Wednesday morning.
-
?The staff worked ___ to finish on time.|hard|hardly|harder than|Hard là trạng từ, hardly nghĩa khác.
?The seminar was very ___.|informative|inform|information|Sau very cần tính từ.
?Orders ___ before noon are shipped the same day.|placed|placing|place|Đơn được đặt: rút gọn bị động.
?You can pay ___ by card or by phone.|either|both|neither|Either đi với or.
?The report ___ by the end of today.|must be finished|must finish|must finishing|Báo cáo được hoàn thành: bị động.
#TOEIC|Câu kể và câu hỏi đuôi|Part 2
=Có câu không phải câu hỏi mà là lời kể. Hãy đáp như đang nói chuyện thật: gợi ý, đồng ý, hỏi thêm.
=Câu hỏi đuôi isn't it, don't you: đáp theo sự thật, bỏ qua phần đuôi.
Q:The projector isn't working again.|I'll call the technician.|It's a good project.|Yes, he works here.|Báo sự cố thì đáp bằng cách xử lý. Project là bẫy âm.
Q:You've met Ms. Silva, haven't you?|Yes, at last year's conference.|She's in the meeting room.|I'll have some.|Hỏi đã gặp chưa.
Q:I can't find my access card.|Did you check your coat pocket?|You can access it online.|It's a birthday card.|Gợi ý chỗ tìm là câu đáp tự nhiên.
Q:This invoice is wrong, isn't it?|Let me take a look.|In a loud voice.|It's on the right.|Voice nghe giống invoice, là bẫy.
Q:We should hire more drivers.|Is there money in the budget?|I drive to work.|It's higher than before.|Hỏi lại điều kiện để làm việc đó.
#TOEIC|Hiểu ý người nói|Part 3
=Câu hỏi Why does the woman say: đừng dịch từng chữ, xem câu ngay trước đó để hiểu ý.
=Có đoạn ba người nói. Để ý giọng và tên gọi để biết ai đồng ý với ai.
A:The client wants the design by tomorrow morning.|Khách muốn có thiết kế trước sáng mai.
B:Tomorrow? I haven't even seen the final photos.|Mai á? Tôi còn chưa thấy ảnh bản cuối.
A:I know. Could you stay late tonight?|Tôi biết. Tối nay anh ở lại muộn được không?
B:My son has a school play at six. What about Maria? She worked on the last one.|Con trai tôi diễn kịch ở trường lúc sáu giờ. Maria thì sao? Cô ấy làm cái lần trước.
A:Good thinking. I'll ask her now.|Hay đấy. Tôi hỏi cô ấy ngay.
?Why does the man say, "My son has a school play at six"?|To explain that he can't stay late|To invite the woman|To ask for a day off|Đó là cách từ chối khéo lời nhờ ở lại.
?What does the man suggest?|Asking a coworker|Changing the deadline|Using old photos|What about Maria?
?What will the woman do next?|Speak to Maria|Call the client|Go to a play|I'll ask her now.
#TOEIC|Đọc hai văn bản liên quan|Part 7
=Bài kép: có một đến hai câu phải ghép thông tin từ cả hai văn bản.
=Mẹo: thấy bảng giá hoặc lịch ở bài 1 thì bài 2 thường nhắc một chi tiết để tra ngược lại bảng.
p:[1] CITY COOKING SCHOOL, June classes. Italian Basics: Mondays, $60. Thai Street Food: Wednesdays, $70. Baking Bread: Saturdays, $50. Family Pizza: Sundays, $40. All classes start at 6 p.m. except weekend classes, which start at 10 a.m.
p:[2] Dear Sir or Madam, I would like to sign up for a June class. I work late from Monday to Friday, so I can only come at weekends. I am not bringing my children, and I would prefer something other than pizza. Could you also tell me whether I need to bring my own apron? Regards, Hugo Martin
?Which class will Mr. Martin most likely take?|Baking Bread|Family Pizza|Thai Street Food|Chỉ cuối tuần và không phải pizza.
?How much will he probably pay?|$50|$40|$70|Tra giá Baking Bread ở văn bản 1.
?What time will his class start?|10 a.m.|6 p.m.|Noon|Lớp cuối tuần bắt đầu mười giờ sáng.
?What does he ask about?|What to bring|Where to park|How to pay|Hỏi có cần mang tạp dề không.
#TOEIC|Part 5 nâng cao: từ vựng theo ngữ cảnh|Part 5
=Câu hỏi nghĩa: tìm từ đi cặp ở gần chỗ trống. Học theo cụm sẽ nhanh hơn học từ lẻ.
?The company plans to ___ into three new markets.|expand|expire|expose|Expand into: mở rộng sang.
?We apologize for any ___ this may cause.|inconvenience|convenience|confidence|Cụm cố định khi xin lỗi.
?The two sides finally ___ an agreement.|reached|arrived|came|Reach an agreement: đạt thỏa thuận.
?Please ___ your seat belt during takeoff.|fasten|attach|connect|Fasten a seat belt: thắt dây an toàn.
?Mr. Diaz will ___ the department while Ms. Roy is away.|oversee|overlook|overcome|Oversee: quản lý. Overlook: bỏ sót.
?The workshop is open to all staff, ___ of experience.|regardless|despite|instead|Regardless of: bất kể.
#TOEIC|Bài nói trong tour và cuộc họp|Part 4
=Người nói hay gợi việc tiếp theo ở câu cuối: Now, let's, Next we will.
=Câu hỏi về bảng hoặc sơ đồ in trong đề: nghe chi tiết rồi tra vào bảng.
M:Welcome to the Hillside Chocolate Factory. My name is Omar, and I'll be your guide. The tour lasts about forty minutes. First we'll see where the beans are roasted, and then we'll visit the packing room. Photography is fine everywhere except the design lab. At the end you'll each receive a small box of chocolates. Now, before we go in, please put on one of these hats.|Chào mừng đến nhà máy sô cô la Hillside. Tôi là Omar, hướng dẫn viên. Chuyến tham quan khoảng bốn mươi phút. Đầu tiên ta xem chỗ rang hạt, sau đó tới phòng đóng gói. Được chụp ảnh ở mọi nơi trừ phòng thiết kế. Cuối buổi mỗi người nhận một hộp sô cô la nhỏ. Giờ trước khi vào, mời đội mũ này.
?Who most likely is the speaker?|A tour guide|A chef|A photographer|I'll be your guide.
?Where are photos not allowed?|In the design lab|In the packing room|At the entrance|Except the design lab.
?What will listeners do next?|Put on hats|Eat chocolate|Watch a film|Before we go in, please put on one of these hats.
#TOEIC|Part 6 với thư xin lỗi khách|Part 6
=Chọn từ nối: xem hai câu quanh chỗ trống cùng chiều, trái chiều hay nhân quả.
p:Dear Ms. Alvarez,
p:Thank you for telling us about the chair you received. We are sorry that one of the legs was (1). This does not meet our usual standards.
p:A new chair (2) to your home tomorrow. You do not need to return the old one. (3), we have added a $20 credit to your account.
p:(4) Please call me directly at 555-0142 if there is anything else I can do.
?(1)|damaged|damaging|damage|Chân ghế bị hỏng: tính từ dạng ed.
?(2)|will be delivered|delivered|was delivering|Ngày mai và ghế được giao.
?(3)|In addition|However|For example|Thêm một điều có lợi nữa: cùng chiều.
?(4)|We value your business and hope to serve you again.|Your chair is no longer for sale.|The store opens at nine.|Câu kết hợp với thư xin lỗi khách.
#TOEIC|Đọc tin nhắn nhóm|Part 7
=Bài chat hay hỏi: người viết có ý gì khi nhắn câu này. Đọc tin ngay trước đó.
p:Dana (9:02): Is anyone at the office yet? I'm stuck on the train.
p:Marco (9:03): I just got here. What do you need?
p:Dana (9:04): The people from Lotus Bank are coming at 9:30. Could you set up the small meeting room?
p:Marco (9:05): Consider it done. Should I print the slides too?
p:Dana (9:06): Yes, five copies, please. They're in the shared folder.
p:Aiko (9:08): I'm on my way with coffee. I can welcome them if Dana is late.
p:Dana (9:09): You two are lifesavers.
?Why is Dana late?|Her train is delayed.|She is at the bank.|She forgot the meeting.|I'm stuck on the train.
?What does Marco mean by "Consider it done"?|He will prepare the room.|He has finished the slides.|He has met the visitors.|Đó là lời nhận sẽ làm ngay.
?What does Aiko offer to do?|Greet the visitors|Print the slides|Pick up Dana|I can welcome them.
#TOEIC|Bẫy âm giống nhau|Part 1 và 2
=Cặp âm hay bẫy: copy và coffee, walk và work, meet và meat, floor và flower, contract và contact.
=Tranh không người thì loại mọi câu có is being + phân từ, vì câu đó nói có người đang làm.
I:🪑 🪑 🪟|Some chairs are by the window.|The chairs are being painted.|Someone is sitting on a chair.|Không có người nên hai câu kia sai.
I:👷 🪜|A worker is near a ladder.|A worker is reading a letter.|A worker is driving a truck.|Ladder và letter nghe gần giống.
Q:Did you sign the contract?|Yes, this morning.|I'll contact her.|It's a nice sign.|Contact và sign là bẫy âm.
Q:How often do you walk to work?|Two or three times a week.|It works well.|About two miles.|How often hỏi tần suất.
Q:Should we meet on Monday or Tuesday?|Tuesday suits me better.|I don't eat meat.|Yes, we should.|Chọn một trong hai ngày.
#TOEIC|Hội thoại có con số và bảng|Part 3
=Đề cho một bảng nhỏ. Người nói không đọc thẳng đáp án mà cho chi tiết để tra bảng.
=Nhìn cột nào không có trong đáp án: đó là cột sẽ được nói ra.
D:Room;Seats;Price
D:Maple;10;$40
D:Oak;20;$65
D:Pine;35;$90
A:I'd like to book a room for a training day on the twelfth.|Tôi muốn đặt phòng cho buổi tập huấn ngày mười hai.
B:Of course. How many people are you expecting?|Vâng. Anh dự kiến bao nhiêu người?
A:Eighteen, plus the trainer.|Mười tám, cộng thêm người dạy.
B:Then I'd recommend this one. It comes with a screen, and lunch can be ordered from our café.|Vậy tôi gợi ý phòng này. Có sẵn màn hình, bữa trưa đặt được ở quán của chúng tôi.
A:Perfect. Could you send me the menu?|Tuyệt. Gửi tôi thực đơn được không?
?Look at the table. Which room will the man probably use?|Oak|Maple|Pine|19 người: Maple quá nhỏ, Oak vừa đủ 20 chỗ.
?How much will the room cost?|$65|$40|$90|Tra giá phòng Oak.
?What does the man ask for?|A menu|A screen|A map|Could you send me the menu?
#TOEIC|Đọc bài báo ngắn|Part 7
=Câu hỏi suy luận có chữ most likely, suggest, imply. Đáp án không in nguyên văn nhưng phải có bằng chứng trong bài.
=Dạng chèn câu: tìm từ chỉ định như this, these, however để biết câu đứng sau ý nào.
p:Five years ago, Mill Lane was a quiet street with empty shops. Today it is one of the busiest parts of the city. The change began when the council offered low rents to young designers. [1] Within a year, twelve small studios had opened.
p:Cafés and a bookshop soon followed. [2] Not everyone is happy, however. Some residents complain about noise at weekends, and rents have started to climb. [3]
p:The council says it is listening. From next month, music must stop at ten, and half of the studios will keep the original low rent for another three years. [4]
?What is the article mainly about?|How a street has changed|How to start a studio|Why shops are closing|Cả bài kể sự thay đổi của Mill Lane.
?What attracted designers to the street?|Cheap rent|The cafés|Quiet weekends|The council offered low rents.
?What is suggested about rents?|They are higher than before for some.|They are free for residents.|They have never changed.|Rents have started to climb.
?Where does this sentence fit: "These businesses brought visitors from across the city."?|[2]|[1]|[4]|These businesses chỉ cafés và bookshop vừa nhắc trước [2].
#TOEIC|Part 5 tốc độ cao|Part 5
=Mục tiêu 15 giây một câu. Nhìn đáp án trước, quyết định đây là câu từ loại, thì, từ nối hay nghĩa.
?The results will be announced ___ the end of the month.|at|on|in|At the end of.
?Customers ___ orders exceed $100 receive free delivery.|whose|who|which|Đơn của khách: whose.
?___ finished the training, she started her new role.|Having|Had|Has|Làm xong trước: having finished.
?The museum is ___ located near the station.|conveniently|convenient|convenience|Tả located cần trạng từ.
?Staff should familiarize ___ with the new system.|themselves|them|their|Người làm và người nhận là một.
?The event was a success ___ the bad weather.|in spite of|even though|because|Sau chỗ trống là danh từ, ý trái chiều.
?Our prices are ___ lower than last year.|significantly|significant|significance|Tả tính từ lower cần trạng từ.
?Not until Friday ___ the results arrive.|did|were|have|Not until đứng đầu câu thì đảo trợ động từ.
#TOEIC|Đọc ba văn bản liên quan|Part 7
=Bài ba văn bản: đọc lướt để biết mỗi bài là gì, rồi mới đọc câu hỏi và quay lại tìm.
p:[1] BLUE BAY TOURS. Island Day Trip, $80, includes lunch. Sunset Cruise, $55, drinks only. Snorkeling Tour, $95, includes equipment. Tours canceled by us receive a full refund. Tours canceled by guests at least 48 hours ahead receive half.
p:[2] Booking confirmation. Name: Rita Olsen. Tour: Snorkeling Tour. Date: Saturday, August 9. Guests: 2. Total: $190.
p:[3] Dear Ms. Olsen, Strong winds are expected on Saturday, so we have decided to cancel all tours that day. We are very sorry. You may move your booking to Sunday, or we can return your money. Please reply by Friday noon. Blue Bay Tours
?What is included in Ms. Olsen's tour?|Equipment|Lunch|Drinks|Tra Snorkeling Tour ở văn bản 1.
?Why was the tour canceled?|Bad weather|Too few guests|A broken boat|Strong winds are expected.
?How much money can Ms. Olsen get back?|$190|$95|$80|Công ty hủy nên hoàn đủ, tổng là 190.
?What must she do by Friday?|Reply to the company|Pay the rest|Arrive at the harbor|Please reply by Friday noon.
#TOEIC|Đề mini số 2|Đề mini
=17 câu mức 700 trở lên, làm trong 13 phút. Sau đó tải đề mẫu miễn phí của ETS ở mục Trang học thêm để thử trọn đề 200 câu.
Q:Aren't you coming to the lunch meeting?|I have a client call at noon.|It was delicious.|In the meeting room.|Đáp vòng: bận nên không đến.
Q:Who should I talk to about my parking permit?|Try the security office.|Yes, you should.|It's in the park.|Who hỏi người hoặc bộ phận.
Q:The deadline was moved up, wasn't it?|Yes, to this Wednesday.|I'll move the desk.|A straight line.|Xác nhận hạn dời sớm lên.
M:Good afternoon, everyone. I have some news about our move. The new building will be ready on March 10, a week earlier than planned. Each team will receive boxes on Monday. Please label them with your name and your new desk number, which you'll find in the email I sent this morning. Computers will be moved by the technical team, so please don't pack them yourselves.|Chào mọi người. Tôi có tin về việc chuyển văn phòng. Tòa nhà mới sẽ xong ngày 10 tháng Ba, sớm hơn dự kiến một tuần. Thứ Hai mỗi nhóm sẽ nhận thùng. Hãy ghi tên và số bàn mới, số bàn có trong email tôi gửi sáng nay. Máy tính do nhóm kỹ thuật chuyển, đừng tự đóng gói.
?What is the talk mainly about?|An office move|A new product|A computer course|News about our move.
?What is said about the building?|It will be ready early.|It is too small.|It needs repairs.|A week earlier than planned.
?What should listeners NOT pack?|Computers|Books|Lamps|Please don't pack them yourselves.
p:To: Kenji Sato. From: Paula Reyes. Subject: Your visit
p:Dear Mr. Sato, We are pleased that you will speak at our design fair on May 14. Your talk is at 2 p.m. in Hall B. Because Hall B has no projector, please tell us by May 1 if you need one so that we can arrange it.
p:We have booked a room for you at the Grand Hotel for two nights. The hotel is a ten-minute walk from the fair. If you would rather be picked up, reply to this email with your flight number.
?Why is Mr. Sato visiting?|To give a talk|To buy designs|To open a hotel|You will speak at our design fair.
?What must he do by May 1 if necessary?|Ask for a projector|Book a hotel|Choose a hall|Please tell us by May 1 if you need one.
?How can he get a ride?|By sending his flight number|By calling the hotel|By arriving early|Reply with your flight number.
?The word "arrange" is closest in meaning to|organize|repair|return|Ở đây là sắp xếp, chuẩn bị.
-
?___ you require further assistance, please contact us.|Should|Would|Had|If you require đảo thành Should you require.
?The training was both useful ___ enjoyable.|and|or|but|Both đi với and.
?Ms. Wu is ___ for hiring new staff.|responsible|response|responsibly|Be responsible for.
?The parts are inspected ___ before shipping.|thoroughly|thorough|thoroughness|Tả inspected cần trạng từ.
?Had we known about the delay, we ___ a later train.|would have taken|will take|took|Điều kiện loại 3 đảo ngữ.
?The committee recommended that the plan ___.|be revised|is revised|revises|Sau recommended that dùng động từ gốc.
?Sales rose by 8 percent, ___ exceeded our forecast.|which|that|what|Sau dấu phẩy, thay cho cả ý trước: which.
#IELTS|Speaking Part 1: quê và công việc|Speaking
=IELTS có 4 kỹ năng: Nghe 30 phút 40 câu, Đọc 60 phút 40 câu, Viết 60 phút 2 bài, Nói 11 đến 14 phút. Từ giữa năm 2026 bài thi chuyển sang làm trên máy.
=Part 1 kéo dài 4 đến 5 phút, hỏi chuyện quen thuộc. Trả lời thẳng, thêm lý do hoặc ví dụ, 2 đến 3 câu là đủ.
=Giám khảo chấm 4 mặt: trôi chảy, từ vựng, ngữ pháp, phát âm. Không cần giọng Anh hay Mỹ.
S:Where is your hometown?|I'm from a small town near the coast. It's quiet, but it's famous for fresh seafood.|Tôi ở một thị trấn nhỏ gần biển. Yên tĩnh nhưng nổi tiếng hải sản tươi.
S:Do you work or are you a student?|I work for an online shop. I mostly deal with orders and answer customers' questions.|Tôi làm cho một cửa hàng online. Chủ yếu xử lý đơn và trả lời khách.
S:What do you like about your job?|I like the variety, because every day brings a different problem to solve.|Tôi thích sự đa dạng, vì mỗi ngày có một vấn đề khác để giải quyết.
S:How do you usually relax?|I normally go for a walk or listen to music, especially after a long day.|Tôi thường đi dạo hoặc nghe nhạc, nhất là sau một ngày dài.
?Which answer is best for "Do you like cooking?"|Yes, I do, mainly because it helps me relax after work.|Yes.|Cooking is the act of preparing food.|Trả lời thẳng kèm lý do. Đáp một chữ thì quá ngắn.
#IELTS|Reading: True, False, Not Given|Reading
=True: bài nói đúng như vậy. False: bài nói ngược lại. Not Given: bài không nói tới.
=Chỉ dựa vào bài, không dùng hiểu biết riêng. Câu hỏi đi theo thứ tự của bài.
p:The first public library in the town of Elmford opened in 1882 in a single room above a bakery. It was paid for by a local teacher, Harriet Cole, who believed that workers should be able to read in the evenings. Members paid one penny a week, and the smell of bread, one visitor wrote, "made study rather difficult".
p:By 1900 the library had moved to its own building, and the weekly fee had been removed. The collection grew from 300 books to more than 9,000. Most of the first books had been given by families in the town.
?The library was first located above a shop that sold bread.|True|False|Not Given|Above a bakery: tiệm bánh.
?Harriet Cole was the mayor of Elmford.|False|True|Not Given|Bài nói cô là giáo viên.
?Harriet Cole worked in the library every evening.|Not Given|True|False|Bài không nói cô có làm việc ở đó.
?Members still paid a weekly fee in 1901.|False|True|Not Given|Đến năm 1900 phí đã được bỏ.
?The new building was designed by a famous architect.|Not Given|True|False|Bài không nhắc ai thiết kế.
#IELTS|Listening Part 1: điền phiếu|Listening
=Part 1 là hội thoại đời thường: thuê nhà, đặt chỗ, đăng ký lớp. Đọc trước phiếu để đoán chỗ trống là tên, số hay ngày.
=Viết đúng chính tả và đúng giới hạn số từ. Tên riêng thường được đánh vần.
A:Good morning, Parkside Sports Centre. How can I help?|Chào buổi sáng, trung tâm thể thao Parkside. Tôi giúp gì được?
B:Hi, I'd like to join a beginners' swimming class.|Chào, tôi muốn học lớp bơi cho người mới.
A:Sure. Can I take your surname?|Vâng. Cho tôi xin họ của anh?
B:It's Barlow. That's B, A, R, L, O, W.|Barlow. B, A, R, L, O, W.
A:Thank you. The class is on Tuesday at seven, or on Saturday at nine.|Cảm ơn. Lớp có tối thứ Ba lúc bảy giờ hoặc thứ Bảy lúc chín giờ.
B:Saturday is better for me.|Thứ Bảy hợp hơn.
A:It's 45 pounds for six weeks. Please bring your own towel. We can lend you a cap.|Giá 45 bảng cho sáu tuần. Anh mang khăn riêng nhé. Mũ thì chúng tôi cho mượn.
T:Surname: ___|Barlow|Tên được đánh vần từng chữ.
T:Class day: ___|Saturday|Người nói chọn lại, đừng ghi ngày nghe đầu tiên.
T:Cost: ___ pounds|45|Con số 45.
T:Bring your own ___|towel|Mũ thì được cho mượn, khăn thì tự mang.
#IELTS|Writing Task 1: tả số liệu theo thời gian|Writing Task 1
=Task 1 viết ít nhất 150 từ trong 20 phút. Bốn đoạn: mở bài viết lại đề, tổng quan, chi tiết 1, chi tiết 2.
=Đoạn tổng quan quan trọng nhất: nêu xu hướng lớn, chưa cần số. Không nêu ý kiến riêng, không đoán lý do.
D:Cách đi làm (%);2000;2010;2020
D:Car;40;55;50
D:Bus;45;30;20
D:Bicycle;15;15;30
?Which sentence is the best overview?|Overall, bus use fell, while cycling became more popular.|In 2000, 40 percent of people used cars.|I think cycling is good for the city.|Tổng quan nêu xu hướng lớn, không nêu ý kiến.
?Which sentence describes the data correctly?|The figure for buses fell from 45 to 20 percent.|The figure for buses fell to 45 percent.|Bus use rose steadily.|Từ 45 xuống 20.
W:The table shows how people in one city travelled to work in 2000, 2010 and 2020. Summarise the main features and make comparisons.|Mở bài: viết lại đề bằng từ khác|Tổng quan: buýt giảm, xe đạp tăng, ô tô vẫn nhiều nhất về sau|Chi tiết 1: ô tô và buýt|Chi tiết 2: xe đạp, so với buýt năm 2020|The table compares the ways in which residents of one city went to work in three different years. Overall, the bus lost its position as the most common choice, while cycling gained popularity over the period. In 2000, 45 percent of people took the bus to work, slightly more than the 40 percent who drove. Ten years later, the figure for cars had climbed to 55 percent, whereas that for buses had dropped to 30 percent. By 2020, car use had fallen a little to 50 percent, but it was still far higher than bus use, at only 20 percent. Even so, driving remained by far the leading choice in both 2010 and 2020. Cycling followed a different pattern. It remained stable at 15 percent between 2000 and 2010. It then doubled to 30 percent in 2020, which means that bicycles had overtaken buses by the end of the period shown.|150
#IELTS|Speaking Part 2: tả một người|Speaking
=Part 2: có 1 phút chuẩn bị và nói 1 đến 2 phút theo thẻ gợi ý. Ghi từ khóa, không viết cả câu.
=Khung dễ nhớ: ai, quen thế nào, một câu chuyện cụ thể, vì sao đáng nhớ. Câu chuyện giúp nói đủ thời gian.
K:Describe a person you admire.|Who this person is|How you know them|What they have done|Why you admire them|I'd like to talk about my grandmother, who is probably the strongest person I know. She raised four children while running a small noodle shop, and she still wakes up at five every morning. What I remember most is one summer when a storm destroyed the roof of her shop. Everyone told her to close it. Instead, she borrowed a few tables, cooked outside, and gave free soup to the neighbours who helped her repair it. I admire her because she never complains, and she always finds something useful to do. Whenever I feel like giving up, I think about that summer.
S:What qualities make a good role model?|I'd say honesty and hard work, because people notice what you do, not what you say.|Tôi nghĩ là trung thực và chăm chỉ, vì người ta để ý việc bạn làm chứ không phải lời bạn nói.
#IELTS|Reading: chọn tiêu đề cho đoạn|Reading
=Tiêu đề đúng nói ý chính cả đoạn, không phải một chi tiết nhỏ. Đọc câu đầu và câu cuối trước.
=Bẫy: tiêu đề chứa đúng một từ có trong đoạn nhưng lệch ý.
p:A. For centuries, people believed that the brain rests during sleep. We now know that it stays busy. While we lie still, the brain sorts the events of the day, keeping some memories and letting others go.
p:B. Not everyone needs the same amount. Teenagers often require nine hours, while many older people feel fresh after six. Genes play a part too, which is why some people naturally wake early.
p:C. The light from phones tells the brain that it is still day. For this reason, doctors suggest putting screens away an hour before bed. A cool, dark room and a regular bedtime also help.
?Paragraph A|What the brain does at night|Why people dream|A cure for tired students|Cả đoạn nói não làm gì khi ngủ.
?Paragraph B|Different people, different needs|The danger of sleeping too long|How genes were discovered|Gene chỉ là một chi tiết.
?Paragraph C|Simple ways to sleep better|The history of the telephone|Working at night|Các lời khuyên để ngủ ngon.
#IELTS|Writing Task 2: đồng ý hay không|Writing Task 2
=Task 2 viết ít nhất 250 từ trong 40 phút, tính điểm gấp đôi Task 1. Bốn đoạn: mở bài, hai thân bài, kết bài.
=Mỗi thân bài một ý chính: câu chủ đề, giải thích, ví dụ. Ý kiến phải thống nhất từ mở đến kết.
?Which is the best thesis statement?|I completely agree that schools should teach cooking.|This essay is about cooking.|Many people cook at home every day.|Câu luận điểm phải trả lời thẳng câu hỏi của đề.
?Which is the best topic sentence?|The main benefit is that cooking improves health.|For example, my brother eats noodles.|In conclusion, cooking is useful.|Câu chủ đề nêu một ý chính để cả đoạn phát triển.
W:Some people think that schools should teach practical skills such as cooking. To what extent do you agree or disagree?|Mở bài: nêu lại vấn đề, nói rõ đồng ý|Thân 1: nấu ăn giúp sức khỏe, ví dụ sinh viên sống xa nhà|Thân 2: học quản lý tiền, làm việc nhóm qua việc thực tế|Kết bài: nhắc lại ý kiến bằng từ khác|Many young people leave school with good grades but cannot prepare a simple meal. I strongly agree that schools should teach practical skills such as cooking, because they improve health and prepare students for real life. The main benefit of cooking lessons is better health. Students who know how to cook are less likely to depend on fast food, which often contains too much salt and fat. For example, many university students who live away from home eat instant noodles almost every night simply because they have never learned anything else. A few hours of lessons at school could change these habits for life. The same is true of food safety, which few teenagers understand until they become ill. In addition, practical lessons teach skills that go beyond the kitchen. To prepare a meal, students must plan, control a small budget and share work with others. These abilities are valuable in almost every job, yet they are difficult to learn from a textbook. Some people argue that parents should teach these things at home. However, many parents work long hours, and not all of them can cook well themselves. School is therefore the only place where every child has an equal chance to learn. It is also worth remembering that these lessons do not need to replace academic subjects, since one afternoon a week would be enough. In conclusion, I believe that cooking and similar skills deserve a place in the school timetable. They help young people to stay healthy and to manage their own lives, which is as important as passing exams.|250
#IELTS|Listening Part 2: bài nói có chỉ đường|Listening
=Part 2 là một người nói: giới thiệu bảo tàng, công viên, chương trình. Có dạng bản đồ: đánh dấu điểm xuất phát trước.
=Từ chỉ vị trí cần thuộc: opposite, next to, at the end of, on your left, beyond, between.
M:Welcome to Oakwood Farm Park. You are now standing at the main entrance. The ticket office is right behind you. If you walk straight ahead, you'll come to the pond, where you can feed the ducks. The café is on the left of the pond, and the picnic area is on the right. At the far end of the path, beyond the pond, you'll find the horses. Please note that horse riding is only possible in the morning. The gift shop, which used to be next to the café, is now opposite the ticket office.|Chào mừng đến công viên nông trại Oakwood. Quý khách đang đứng ở cổng chính. Phòng vé ngay phía sau. Đi thẳng sẽ tới hồ, nơi có thể cho vịt ăn. Quán cà phê bên trái hồ, khu dã ngoại bên phải. Cuối đường, qua khỏi hồ, là chỗ ngựa. Lưu ý chỉ cưỡi ngựa được buổi sáng. Cửa hàng quà, trước đây cạnh quán cà phê, nay ở đối diện phòng vé.
?Where is the café?|On the left of the pond|On the right of the pond|Behind the entrance|Bên phải là khu dã ngoại.
?Where is the gift shop now?|Opposite the ticket office|Next to the café|Near the horses|Used to be: chỗ cũ là bẫy.
T:Horse riding is only possible in the ___|morning|Only possible in the morning.
T:Visitors can feed the ___|ducks|Ở hồ, cho vịt ăn.
#IELTS|Speaking Part 3: nêu ý kiến có lý do|Speaking
=Part 3 dài 4 đến 5 phút, hỏi chuyện xã hội nối với chủ đề Part 2. Khung trả lời: ý kiến, lý do, ví dụ, mặt khác.
=Cần nghĩ thì nói: That's an interesting question, hoặc I've never really thought about it, but. Đừng im lặng.
S:Why do people move to big cities?|Mainly for work, I think. Cities offer more jobs and higher salaries. On the other hand, life there can be stressful and expensive.|Tôi nghĩ chủ yếu vì việc làm. Thành phố nhiều việc và lương cao hơn. Mặt khác, sống ở đó có thể căng thẳng và tốn kém.
S:Is tourism good for small towns?|On the whole, yes, because it creates jobs. However, if too many visitors come, prices rise and local people may suffer.|Nhìn chung là có, vì tạo việc làm. Nhưng nếu khách quá đông, giá tăng và người dân có thể chịu thiệt.
S:How will travel change in the future?|I'd imagine people will travel less often but stay longer, since flights may become more expensive.|Tôi hình dung người ta sẽ đi ít hơn nhưng ở lâu hơn, vì vé bay có thể đắt lên.
?What should you do if you need time to think?|Say a natural phrase such as "Let me think about that."|Stay silent for a minute.|Repeat the question five times.|Một câu đệm ngắn giúp giữ độ trôi chảy.
#IELTS|Reading: điền từ vào tóm tắt|Reading
=Dạng này yêu cầu lấy đúng từ trong bài, không đổi dạng từ. Đọc giới hạn: ONE WORD ONLY hay TWO WORDS.
=Đoán loại từ cần điền trước, rồi tìm câu trong bài nói cùng ý bằng từ khác.
p:Bamboo is often called a tree, but it is actually a kind of grass. Some types can grow almost a metre in a single day, faster than any other plant on land. Because its roots spread widely, bamboo holds soil in place and helps to prevent landslides on steep hills.
p:In many parts of Asia, builders still use bamboo poles instead of steel to reach high floors. The poles are light, cheap and easy to repair. Their main weakness is water: if bamboo stays wet for a long time, insects and mould can destroy it. For this reason, the poles are usually dried and then treated with salt.
T:Bamboo is not a tree but a type of ___|grass|Actually a kind of grass.
T:Its roots protect hills by holding the ___ in place|soil|Holds soil in place.
T:Builders use it instead of ___|steel|Instead of steel.
T:Before use, the poles are dried and treated with ___|salt|Treated with salt.
#IELTS|Listening: nối thông tin|Listening
=Dạng nối: một hộp lựa chọn dùng chung cho nhiều câu. Thường có thừa lựa chọn, có đề cho dùng lại một lựa chọn.
=Trước khi nghe, đọc hộp lựa chọn và nghĩ sẵn cách nói khác. Ví dụ "few places left" có thể thành "ten of twelve have signed up".
=Câu hỏi đi theo thứ tự đoạn nghe, còn hộp lựa chọn thì không.
A:I can't decide which club to join. Have you looked at the photography club?|Mình chưa biết vào câu lạc bộ nào. Bạn xem câu lạc bộ nhiếp ảnh chưa?
B:Yes. I've never held a proper camera, but they said that's fine. They teach everything from the beginning.|Rồi. Mình chưa cầm máy ảnh xịn bao giờ, nhưng họ bảo không sao. Họ dạy mọi thứ từ đầu.
A:Good. And the debate society? It used to be on Mondays, didn't it?|Tốt. Còn câu lạc bộ tranh biện? Trước là thứ Hai đúng không?
B:It did. They've moved it to Thursdays, so we can go after our seminar.|Đúng. Họ chuyển sang thứ Năm rồi, nên mình đi được sau buổi thảo luận.
A:What about cooking? My sister loved it.|Còn nấu ăn thì sao? Chị mình thích lắm.
B:You'd better hurry. The kitchen only holds twelve people, and ten have already signed up.|Nhanh lên nhé. Bếp chỉ chứa mười hai người, mà mười người đăng ký rồi.
A:And the film club? I heard it costs twenty pounds a year.|Còn câu lạc bộ phim? Nghe nói hai mươi bảng một năm.
B:That's for older members. First years don't pay anything until next September.|Đó là với thành viên cũ. Sinh viên năm nhất không phải trả gì cho tới tháng Chín năm sau.
L:It suits complete beginners.|It has changed its meeting day.|It has few places left.|It is free for new students.|It gives members a certificate.|It meets online.
N:Photography club|It suits complete beginners.|They teach everything from the beginning.
N:Debate society|It has changed its meeting day.|Chuyển từ thứ Hai sang thứ Năm.
N:Cooking club|It has few places left.|Mười hai chỗ, mười người đã đăng ký.
N:Film club|It is free for new students.|First years don't pay anything. Hai mươi bảng là bẫy.
M:Good morning, everyone, and thank you for helping at the community centre. Let me tell you about the rooms. The main hall is open as usual, but the tables must stay where they are, because the floor has just been polished. The library corner is closed this week while we put in new shelves. The art room has a new lock, so please ask for a key at the front desk. The kitchen is the only place where you may eat or drink. And the garden is lovely, but children must have an adult with them at all times.|Chào buổi sáng mọi người, cảm ơn đã đến giúp trung tâm cộng đồng. Để tôi nói về các phòng. Sảnh chính mở như thường, nhưng bàn phải để nguyên chỗ vì sàn vừa được đánh bóng. Góc thư viện đóng cửa tuần này để lắp kệ mới. Phòng vẽ có khóa mới, nên hãy hỏi chìa ở quầy lễ tân. Bếp là nơi duy nhất được ăn uống. Còn khu vườn rất đẹp, nhưng trẻ em phải luôn có người lớn đi cùng.
L:Do not move the furniture.|It cannot be used this week.|Get a key first.|Food is allowed here.|Children must not be alone.|Book one day before.
N:Main hall|Do not move the furniture.|The tables must stay where they are.
N:Library corner|It cannot be used this week.|Đóng cửa tuần này để lắp kệ.
N:Art room|Get a key first.|Ask for a key at the front desk.
N:Garden|Children must not be alone.|Trẻ em phải có người lớn đi cùng.
#IELTS|Writing Task 1: so sánh các nhóm|Writing Task 1
=Biểu đồ cột và bảng không có thời gian: nhóm số liệu theo cao, vừa, thấp. Không liệt kê từng số một.
=Câu mẫu: X was the most popular, at 40 percent, followed by Y. The figure for X was twice that for Y.
D:Cách dùng thời gian rảnh (giờ mỗi tuần);Nam;Nữ
D:Watching TV;12;10
D:Sport;6;3
D:Reading;3;6
D:Social media;8;9
?Which comparison is correct?|Men spent twice as long on sport as women.|Women spent twice as long on sport as men.|Men and women read the same amount.|6 giờ so với 3 giờ.
?Which sentence groups the data well?|Watching TV was the most common activity for both groups.|Men 12, women 10, men 6, women 3.|TV is bad for health.|Nêu điểm chung lớn nhất, không liệt kê số rời.
W:The table shows how many hours a week men and women spend on four leisure activities. Summarise the main features and make comparisons.|Mở bài: viết lại đề|Tổng quan: TV nhiều nhất ở cả hai nhóm, thể thao và đọc sách ngược nhau|Chi tiết 1: TV và mạng xã hội|Chi tiết 2: thể thao và đọc sách|The table compares the amount of time that men and women devote to four free-time activities each week. Overall, watching television is the most common activity for both groups, while the greatest differences can be seen in sport and reading. Men watch television for 12 hours a week, compared with 10 hours for women. Social media comes second in both groups. In this case the figures are very close, at 8 hours for men and 9 hours for women. The remaining two activities show opposite patterns. Men spend 6 hours a week on sport, which is twice as long as women do. In contrast, women read for 6 hours a week, whereas men read for only 3 hours. The gap between the two sexes is therefore about three hours a week for each of these activities. As a result, reading is the least popular activity among men, and sport is the least popular among women.|150
#IELTS|Writing Task 2: bàn hai quan điểm|Writing Task 2
=Đề Discuss both views and give your opinion: phải bàn cả hai phía và nói rõ mình nghiêng về đâu.
=Thân 1: quan điểm A và lý do. Thân 2: quan điểm B và vì sao mình đồng ý hơn.
?Which phrase introduces the other side well?|On the other hand, some people argue that|In conclusion, I think that|For example, my friend|On the other hand mở quan điểm trái lại.
?What is missing if you only write about one view?|Half of the task|Some spelling|The title|Đề yêu cầu bàn cả hai, thiếu một bên sẽ mất điểm.
W:Some people prefer to work for a large company, while others would rather work for a small one. Discuss both views and give your opinion.|Mở bài: hai quan điểm, nghiêng về công ty nhỏ|Thân 1: công ty lớn có lương, đào tạo, ổn định|Thân 2: công ty nhỏ học được nhiều, thấy rõ đóng góp|Kết bài: chọn công ty nhỏ khi mới đi làm|People have different ideas about the best place to build a career. While large companies offer security, I believe that small ones give employees more chances to grow. It is easy to understand why many people choose large companies. These organisations usually pay higher salaries and provide benefits such as health insurance and regular training. They are also less likely to close suddenly, which matters to workers with families. In addition, a famous name on a resume can open doors in the future. For someone who has a mortgage or young children, this kind of stability can be more important than exciting work. On the other hand, small companies have advantages that are often forgotten. Because there are fewer employees, each person has to do several kinds of work. A new member of a small team might talk to customers in the morning and design an advertisement in the afternoon. As a result, people learn quickly and discover what they are good at. They can also see the direct effect of their work, which makes the job more satisfying. In a large company, by contrast, a young employee may repeat the same small task for years. Of course, a small business carries more risk, but the skills learned there are easy to take to another employer. In conclusion, large companies are a sensible choice for those who value stability. However, I would recommend a small company, especially at the start of a career, since the experience gained there is wider and more useful.|250
#IELTS|Reading: trả lời ngắn và nối ý kiến|Reading
=Trả lời ngắn: chép nguyên từ trong bài, đúng giới hạn số từ. Viết thừa một từ là mất điểm.
=Gạch chân từ để hỏi: who cần người, how long cần thời gian. Tìm chỗ đó trong bài, không đọc lại từ đầu.
=Nối ý kiến với người: tìm hết các chỗ có tên người đó trước, rồi đọc quanh tên. Ý trong câu hỏi luôn được viết lại bằng từ khác.
p:In a former shop in the north of the city, people queue on Saturday mornings to borrow objects rather than books. The shelves hold drills, tents, sewing machines and even a chocolate fountain. Members pay a small yearly fee and may keep most items for seven days. The idea is simple. Many tools are used for only a few minutes a year, yet almost every home has a cupboard full of them.
p:Maria Lopez, who opened the library, says that saving money was never her main aim. She wanted neighbours to meet. "People come in for a ladder and leave with a friend," she explains. Every evening, volunteers repair broken items at a long table, and anyone may sit down and learn.
p:Not everyone is convinced. Economist Daniel Hart points out that such libraries depend on unpaid work and cheap rent. Without them, he argues, most would close within a year. He would like local councils to pay part of the costs.
p:Researcher Aisha Khan takes another view. Her team followed a group of members for a year and found that they bought fewer new tools than before. However, she warns that the benefit to the environment disappears if people drive long distances to collect an item. In her opinion, several small libraries are better than one large one.
Y:How long can members keep most items?|seven days|May keep most items for seven days.
Y:Who repairs the broken items?|volunteers|Volunteers repair broken items.
Y:Besides unpaid work, what do these libraries depend on?|cheap rent|Depend on unpaid work and cheap rent.
Y:What did members buy less of than before?|new tools/tools|They bought fewer new tools than before.
L:Maria Lopez|Daniel Hart|Aisha Khan
N:Public money should support these libraries.|Daniel Hart|Local councils to pay part of the costs.
N:The main purpose is to bring people together.|Maria Lopez|She wanted neighbours to meet.
N:Travelling far to borrow something removes the advantage.|Aisha Khan|The benefit disappears if people drive long distances.
N:These libraries could not survive if they had to pay their workers.|Daniel Hart|Sống nhờ unpaid work, thiếu nó thì đóng cửa trong một năm.
N:It is better to have many small places than one big one.|Aisha Khan|Several small libraries are better than one large one.
#IELTS|Đề mini IELTS số 1|Đề mini
=Một lượt ngắn đủ 4 kỹ năng ở mức 5.0 đến 5.5. Làm liền mạch trong khoảng 40 phút, bật Đọc chậm nếu cần.
A:Hello, I'm calling about the room you advertised.|Xin chào, tôi gọi về phòng anh chị đăng cho thuê.
B:Yes, it's still free. It's on Mill Road, number 27.|Vâng, còn trống. Ở đường Mill, số 27.
A:Great. How much is the rent?|Tuyệt. Tiền thuê bao nhiêu?
B:It's 120 pounds a week, and that includes electricity but not the internet.|120 bảng một tuần, gồm điện nhưng chưa gồm mạng.
A:Could I come and see it on Thursday evening?|Tối thứ Năm tôi đến xem được không?
B:I'm out on Thursday. Would Friday at six suit you?|Thứ Năm tôi đi vắng. Sáu giờ thứ Sáu được không?
A:That's perfect.|Được quá.
T:Address: ___ Mill Road|27|Số nhà 27.
T:Rent per week: ___ pounds|120|120 bảng.
T:Not included: the ___|internet|Not the internet.
T:Visit on: ___ at six|Friday|Thứ Năm bị từ chối, chốt thứ Sáu.
p:Honey bees tell each other where to find food by dancing. When a bee returns to the hive after finding flowers, it moves in the shape of a figure eight. The angle of the dance shows the direction of the flowers in relation to the sun, and its length shows how far away they are.
p:The Austrian scientist Karl von Frisch explained this behaviour in the twentieth century and later shared a Nobel Prize. At first, many of his colleagues did not believe him.
?Bees dance to share information about food.|True|False|Not Given|Câu đầu của bài.
?The length of the dance shows the type of flower.|False|True|Not Given|Độ dài cho biết khoảng cách.
?Von Frisch kept bees as a child.|Not Given|True|False|Bài không nói.
?Other scientists accepted his ideas immediately.|False|True|Not Given|Lúc đầu nhiều người không tin.
K:Describe a place you like to visit in your free time.|Where it is|How often you go there|What you do there|Why you like it|I'm going to talk about a small lake about ten minutes from my house. I go there two or three times a week, usually early in the evening when it's cooler. Most of the time I just walk around it, which takes about half an hour, and I listen to a podcast. Sometimes I meet a friend there and we get an iced coffee from a woman who has sold drinks beside the lake for years. I like it because it's the only quiet place in my neighbourhood. After looking at a computer all day, it's a relief to see water and trees. I also get my best ideas there, probably because nobody is asking me for anything.
W:In many cities, people are spending less time outdoors. Why is this happening, and what can be done about it?|Mở bài: nêu hiện tượng|Thân 1: nguyên nhân là làm việc nhiều, điện thoại, thiếu công viên|Thân 2: giải pháp là thêm không gian xanh, hoạt động ở trường và công ty|Kết bài: tóm lại|People who live in cities now spend most of their day inside buildings. There are several reasons for this trend, but it can be changed if governments and employers work together. The first cause is the way we work. Many jobs are done at a desk, and long commutes leave people too tired to go out in the evening. Technology is another reason. Games, films and social media offer easy entertainment at home, so walking in a park seems less attractive. Finally, some districts simply have no safe or pleasant place to walk, because open land has been used for housing and roads. Parents who worry about traffic or crime are also more likely to keep their children indoors, and those children may never develop an interest in nature or sport. A number of steps could improve the situation. City governments should protect existing parks and create small green spaces between buildings, so that everyone can reach one on foot. Schools could hold more lessons outdoors, which would help children to form good habits early. Companies can also help by offering flexible hours, allowing staff to enjoy some daylight. Employers might even hold short meetings while walking, an idea that costs nothing and has already become popular in some offices. Such changes would not only improve public health but also bring neighbours into contact with one another. In conclusion, busy jobs, screens and poor city planning keep people indoors. Better public spaces and more flexible schedules would encourage them to go outside again.|250
#IELTS|Speaking Part 2: đồ vật và trải nghiệm|Speaking
=Một câu chuyện dùng được cho nhiều đề: chuẩn bị sẵn 5 chuyện thật về người, nơi, đồ vật, sự kiện, việc khó đã làm.
=Trộn thì cho tự nhiên: quá khứ khi kể, hiện tại khi tả, would khi nói giả định.
K:Describe an object that is important to you.|What it is|How you got it|How you use it|Why it is important|The object I'd like to describe is an old wristwatch that used to belong to my father. He gave it to me on the day I started my first job. It isn't expensive, and to be honest, it runs about two minutes slow. I wear it whenever I have something important to do, such as an interview or a presentation. People sometimes ask why I don't buy a smartwatch, but this one means something that money can't replace. It reminds me that my father got up early for thirty years to support our family. If I ever lost it, I would be heartbroken. One day, I hope to give it to someone in the next generation.
K:Describe a time when you learned something difficult.|What you learned|Why it was difficult|How you learned it|How you felt afterwards|I'd like to tell you about learning to swim when I was already an adult. Most of my friends had learned as children, so I felt embarrassed at first. The hardest part wasn't the movement but the fear of putting my face in the water. I found a patient teacher, and for the first two weeks all I did was breathe out under water. I practised three evenings a week, even when I was tired from work. After about two months, I managed to swim the whole length of the pool without stopping. I was exhausted, but I couldn't stop smiling. Looking back, it taught me that being a beginner is nothing to be ashamed of.
#IELTS|Reading: Yes, No, Not Given|Reading
=Yes, No, Not Given hỏi về ý kiến của tác giả, còn True, False hỏi về sự thật trong bài.
=Để ý từ giới hạn: all, only, some, usually, may. Một từ đổi là đáp án đổi.
p:It has become fashionable to say that paper maps are useless now that every phone can show us the way. I cannot agree. A phone tells you to turn left; a map shows you where you are. When we follow a voice, we arrive, but we rarely learn anything about the place we have crossed.
p:This is not to say that digital maps should be avoided. They are excellent for finding a restaurant in a hurry, and for people with poor eyesight they can be life-changing. What I regret is that schools have almost stopped teaching children to read a paper map. A skill that takes a few hours to learn is being lost for no good reason.
?The writer thinks paper maps still have value.|Yes|No|Not Given|I cannot agree với ý bản đồ giấy vô dụng.
?The writer believes people should stop using digital maps.|No|Yes|Not Given|This is not to say that digital maps should be avoided.
?Paper maps are cheaper than phones.|Not Given|Yes|No|Tác giả không nói về giá.
?The writer thinks map reading takes years to learn.|No|Yes|Not Given|Chỉ mất vài giờ.
#IELTS|Listening Part 3: thảo luận bài tập|Listening
=Part 3 là hai đến bốn người bàn việc học. Nghe xem ai đồng ý, ai phản đối: Well, I'm not sure, hoặc Exactly.
=Người nói hay đổi ý giữa chừng. Chờ đến khi chốt rồi hãy chọn.
A:Have you decided on a topic for our project, Leo?|Leo, cậu chọn chủ đề cho bài chung chưa?
B:I was thinking about ocean plastic, but three other groups are doing that.|Tớ định làm rác nhựa đại dương, nhưng ba nhóm khác làm rồi.
A:True. What about food waste in the university café?|Đúng. Thế còn lãng phí đồ ăn ở căng tin trường?
B:I like that. We could interview the students.|Hay đó. Mình có thể phỏng vấn sinh viên.
A:Hmm, interviews take ages. Why don't we just weigh the leftovers every day for a week?|Phỏng vấn lâu lắm. Sao mình không cân đồ thừa mỗi ngày trong một tuần?
B:Good idea, that gives us real numbers. I'll speak to the café manager.|Ý hay, có số liệu thật. Tớ sẽ nói với quản lý căng tin.
A:Then I'll start reading the background articles.|Vậy tớ đọc trước tài liệu nền.
?What topic do the students choose?|Food waste|Ocean plastic|Student health|Rác nhựa bị bỏ vì trùng nhóm khác.
?How will they collect information?|By weighing leftovers|By interviewing students|By reading menus|Phỏng vấn bị bác vì mất thời gian.
?What will Leo do first?|Talk to the manager|Read articles|Buy equipment|I'll speak to the café manager.
#IELTS|Writing Task 1: tả quy trình|Writing Task 1
=Quy trình dùng bị động hiện tại. Tổng quan nêu số bước, bước đầu và bước cuối.
=Nối bước: To begin with, After that, Once dried, In the final stage. Không thêm ý kiến.
D:Bước;Làm cà phê từ quả đến gói
D:1;Pick the ripe fruit by hand
D:2;Remove the skin in a machine
D:3;Dry the beans in the sun (2 weeks)
D:4;Roast the beans at 200°C
D:5;Grind and pack
?Which is the best overview?|There are five main stages, from picking the fruit to packing.|Coffee is delicious and popular.|The beans are dried for two weeks.|Nêu tổng số bước, đầu và cuối.
?Which sentence uses the right form?|The beans are then dried in the sun.|The beans then dry them in the sun.|People are dried the beans.|Hạt được phơi: bị động.
W:The table shows how coffee is produced. Summarise the information by reporting the main features.|Mở bài: viết lại đề|Tổng quan: năm bước, từ hái đến đóng gói|Chi tiết 1: hái, tách vỏ, phơi|Chi tiết 2: rang, xay, đóng gói|The table illustrates the process by which coffee is produced. Overall, there are five main stages, beginning with the picking of the fruit and ending with the packing of the finished product. To begin with, the ripe fruit is picked by hand. It is then placed in a machine, where the skin is removed so that only the beans are left. Following this, the beans are spread out and dried in the sun, a stage that takes two weeks and is by far the longest in the process. Once the beans are completely dry, they are roasted at a temperature of 200 degrees. In the final stage, the roasted beans are ground into powder and packed. After that, the coffee is ready to be sold. No other stage in the process uses such a high temperature. It is worth noting that the early steps depend on people and sunshine, whereas the later steps require heat and equipment.|150
#IELTS|Writing Task 2: nguyên nhân và giải pháp|Writing Task 2
=Đề Causes and solutions: mỗi giải pháp nên trả lời đúng một nguyên nhân đã nêu. Đừng liệt kê năm ý mà không giải thích ý nào.
=Cụm hay dùng: is largely due to, lead to, one effective measure would be, tackle the problem.
?Which solution matches the cause "People drive because buses are slow"?|Create special lanes for buses.|Plant more trees.|Raise the price of food.|Giải pháp phải đánh trúng nguyên nhân: xe buýt chậm.
?Which phrase introduces a cause?|This is largely due to|One possible solution is|To sum up|Largely due to: phần lớn là do.
W:In many countries, people throw away a large amount of food. What are the causes, and what can be done to reduce this waste?|Mở bài: nêu vấn đề|Thân 1: mua quá nhiều vì giảm giá, hiểu sai hạn dùng|Thân 2: lên kế hoạch mua, siêu thị tặng đồ sắp hết hạn, dạy ở trường|Kết bài: tóm lại|Every day, large quantities of food that could still be eaten end up in the bin. This essay will look at the main reasons for this problem and suggest some practical solutions. One important cause is the way people shop. Supermarkets offer discounts on large packs, so customers buy more than they need and later throw the rest away. Many shoppers also misunderstand the dates on packaging. Food that has passed its "best before" date is often perfectly safe, but people get rid of it because they are afraid of becoming ill. In addition, restaurants tend to serve huge portions, and few guests take the leftovers home. Fortunately, all of these causes can be tackled. Individuals can plan their meals for the week and buy only what is on their list. Supermarkets, for their part, could sell single items at a fair price and give unsold food to charities instead of destroying it. Governments also have a role to play. Clearer labels would prevent confusion, and lessons at school could show children how to store food properly. Finally, restaurants could offer smaller portions at a lower price and provide boxes for leftovers, so that guests do not feel embarrassed to ask. None of these measures is expensive, and most of them would save money for everyone involved. In conclusion, food is wasted mainly because of careless shopping and unclear information. If shoppers, companies and governments each take small steps in the same direction, the amount we throw away could fall considerably.|250
#IELTS|Reading: thông tin nằm ở đoạn nào|Reading
=Dạng này không theo thứ tự bài. Gạch từ khóa trong câu hỏi, nghĩ cách nói khác, rồi quét từng đoạn.
=Từ như an example of, a reason for, a comparison between cho biết phải tìm loại thông tin nào.
p:A. In the 1960s, the city of Curitiba in Brazil was growing so fast that its streets could no longer cope. Building an underground railway would have been the obvious answer, but the city could not afford one.
p:B. Instead, planners gave buses their own lanes and built raised stations where passengers pay before boarding. Because nobody has to buy a ticket on the bus, stops are as short as those of a train.
p:C. The idea has since travelled. Bogota opened a similar network in 2000, and cities in Asia and Africa have followed. Not all have succeeded. Where other cars were allowed to use the lanes, the buses soon became as slow as before.
?A reason why some systems failed|C|A|B|Xe khác đi vào làn buýt nên lại chậm.
?A comparison between buses and trains|B|A|C|Stops are as short as those of a train.
?A plan that was too expensive|A|B|C|Tàu điện ngầm, thành phố không đủ tiền.
?An explanation of how time is saved at stops|B|A|C|Khách trả tiền trước khi lên xe.
#IELTS|Speaking Part 3: chủ đề trừu tượng|Speaking
=Trên band 6 cần nói chung chứ không chỉ chuyện của mình: People tend to, In many societies, It depends on.
=Thử nhìn hai phía: so sánh xưa và nay, người trẻ và người lớn tuổi, thành phố và nông thôn.
S:Do you think success depends more on talent or effort?|It depends on the field, but I'd say effort matters more. Talent may give you a head start, yet without practice it rarely lasts.|Còn tùy lĩnh vực, nhưng tôi nghĩ nỗ lực quan trọng hơn. Tài năng cho bạn lợi thế ban đầu, nhưng thiếu luyện tập thì hiếm khi bền.
S:How has technology changed the way families communicate?|In one sense we are closer, since we can call each other at any time. On the other hand, people at the same table often look at their screens instead of talking.|Một mặt ta gần nhau hơn vì gọi lúc nào cũng được. Mặt khác, người ngồi cùng bàn lại hay nhìn màn hình thay vì trò chuyện.
S:Should governments spend money on the arts?|To some extent, yes. Hospitals and schools must come first, but a society without music or museums would be much poorer in other ways.|Ở mức nào đó là có. Bệnh viện và trường học phải ưu tiên, nhưng xã hội thiếu âm nhạc hay bảo tàng sẽ nghèo nàn theo cách khác.
?Which answer sounds most like band 7?|It depends on the situation, but generally speaking, people value security.|I like money. My friend likes money.|Yes, very good, very nice.|Có cân nhắc, có khái quát, dùng cụm tự nhiên.
#IELTS|Listening: chọn hai đáp án|Listening
=Đề ghi Choose TWO letters. Phải chọn đúng hai, mỗi đáp án đúng được một điểm.
=Lựa chọn sai thường vẫn được nhắc tới, nhưng bị phủ nhận ngay sau đó. Nghe hết câu, để ý but, actually, only, though.
=Hai đáp án có thể nằm cách xa nhau trong đoạn nghe. Chọn được một câu thì vẫn nghe tiếp.
A:How did your work placement at the hotel go?|Đợt thực tập ở khách sạn thế nào?
B:Really well, though it wasn't what I expected. I thought I'd be at the front desk all day.|Rất tốt, dù không như mình nghĩ. Mình tưởng sẽ đứng quầy lễ tân cả ngày.
A:Weren't you?|Không phải à?
B:Only in the first week. After that I helped to plan small events, and that was the best part.|Chỉ tuần đầu thôi. Sau đó mình giúp lên kế hoạch các sự kiện nhỏ, và đó là phần hay nhất.
A:Did you get paid?|Có được trả lương không?
B:No, just a free lunch. But the manager gave me feedback every Friday, and I really valued that.|Không, chỉ được ăn trưa miễn phí. Nhưng quản lý góp ý cho mình mỗi thứ Sáu, mình rất quý điều đó.
A:I've heard the hours are terrible.|Nghe nói giờ làm kinh khủng lắm.
B:They were fine, actually. The real problem was the journey. Two buses each way!|Thật ra ổn mà. Vấn đề là đường đi. Mỗi lượt hai chuyến xe buýt!
A:Would you do it again?|Bạn có làm lại không?
B:Yes, at the same hotel. But I'd rent a room nearby, and I'd learn some Spanish first, because half the guests spoke it.|Có, vẫn khách sạn đó. Nhưng mình sẽ thuê phòng gần đấy, và học chút tiếng Tây Ban Nha trước, vì một nửa khách nói tiếng đó.
2:Which TWO things did the student like about the placement?|Planning events|Getting regular feedback|The salary|Working at the front desk|The journey to work|The best part là lên kế hoạch sự kiện, và rất quý lời góp ý mỗi thứ Sáu.
2:Which TWO things would the student do differently next time?|Live closer to the hotel|Learn a language first|Choose another hotel|Ask for shorter hours|Take the bus|Thuê phòng gần đó và học tiếng Tây Ban Nha trước.
M:Welcome to Hill Farm. You can walk around on your own, but don't miss the milking at eleven, because it only happens once a day. Our shop sells fresh cheese and bread. Please don't give the bread to the animals, though, as it makes them ill. You'll get a small bag of the right food at the gate, and there's no charge for that. If it rains, don't worry, most of the animals are indoors. The one thing you really need is a pair of strong shoes, as the paths are muddy all year. Dogs are welcome in the café, but please keep them away from the sheep.|Chào mừng đến nông trại Hill. Bạn có thể tự đi tham quan, nhưng đừng bỏ lỡ giờ vắt sữa lúc mười một giờ, vì mỗi ngày chỉ có một lần. Cửa hàng bán phô mai và bánh mì tươi. Nhưng đừng cho vật nuôi ăn bánh mì vì chúng sẽ bị bệnh. Bạn sẽ nhận một túi nhỏ thức ăn phù hợp ở cổng, không mất tiền. Nếu mưa cũng đừng lo, phần lớn vật nuôi ở trong nhà. Thứ thật sự cần là một đôi giày chắc, vì đường lầy quanh năm. Chó được vào quán cà phê, nhưng xin giữ chúng xa đàn cừu.
2:Which TWO things does the speaker advise visitors to do?|Watch the milking|Wear strong shoes|Bring an umbrella|Give bread to the animals|Join a guided tour|Don't miss the milking, và cần giày chắc.
2:Which TWO statements about Hill Farm are true?|Animal food is free.|Dogs must stay away from the sheep.|Milking happens twice a day.|Most animals live outdoors.|The café does not allow dogs.|There's no charge for that, và chó phải ở xa đàn cừu.
#IELTS|Listening Part 4: bài giảng|Listening
=Part 4 là một bài giảng, không có quãng nghỉ giữa chừng. Dùng đề bài làm bản đồ: tiêu đề mục nào thì nghe tới đó.
=Dấu hiệu chuyển ý: Let's turn to, The second reason, Finally. Đáp án thường là danh từ được nhấn mạnh.
M:Today we're going to look at why cities are becoming warmer than the land around them. The first reason is the materials we use. Concrete and dark roofs absorb heat during the day and release it at night. The second reason is the lack of plants. Trees cool the air by giving off water, so when they are removed, temperatures rise. Finally, there is the heat we produce ourselves, mostly from traffic and air conditioning. So what can be done? Some cities have painted their roofs white, which can lower the temperature inside a building by several degrees. Others have planted gardens on roofs. These are more expensive, but they also reduce flooding, because the soil holds rain.|Hôm nay ta xem vì sao thành phố nóng hơn vùng xung quanh. Lý do đầu là vật liệu: bê tông và mái tối màu hút nhiệt ban ngày rồi tỏa ra ban đêm. Lý do thứ hai là thiếu cây: cây làm mát bằng cách nhả hơi nước nên khi mất cây, nhiệt độ tăng. Cuối cùng là nhiệt do ta tạo ra, chủ yếu từ xe cộ và máy lạnh. Vậy làm gì được? Có thành phố sơn trắng mái nhà, giúp trong nhà giảm vài độ. Nơi khác làm vườn trên mái: đắt hơn nhưng còn giảm ngập, vì đất giữ nước mưa.
T:Concrete and dark ___ absorb heat|roofs|Concrete and dark roofs.
T:Trees cool the air by giving off ___|water|Giving off water.
T:Human heat comes mainly from ___ and air conditioning|traffic|Mostly from traffic and air conditioning.
T:Roof gardens also reduce ___|flooding|They also reduce flooding.
?What is a disadvantage of roof gardens?|They cost more.|They hold rain.|They look ugly.|These are more expensive.
#IELTS|Writing Task 1: bản đồ thay đổi|Writing Task 1
=Bản đồ xưa và nay: tổng quan nêu mức thay đổi lớn nhất. Chia đoạn theo khu vực hoặc theo mới và cũ.
=Động từ hay dùng: was demolished, was replaced by, was converted into, was extended, remained unchanged.
D:Khu vực;1990;Hiện nay
D:North;Farmland;Housing and a school
D:Centre;Village shop;Supermarket with car park
D:South;Beach;Beach, with a new hotel behind it
D:Roads;One small road;Wider road and a cycle path
?Which overview is best?|Overall, the village has become much larger and more modern.|The hotel is behind the beach.|The village was better in the past.|Nêu thay đổi lớn, không khen chê.
?Which sentence is correct?|The farmland was replaced by housing.|The farmland replaced housing.|The housing was replaced by farmland.|Ruộng bị thay bằng nhà ở.
W:The table describes a coastal village in 1990 and now. Summarise the main changes.|Mở bài: viết lại đề|Tổng quan: lớn hơn, hiện đại hơn, bãi biển còn nguyên|Chi tiết 1: phía bắc và trung tâm|Chi tiết 2: phía nam và đường sá|The table outlines how a village by the sea has developed since 1990. Overall, the village has become considerably larger and more modern, although the beach itself has been preserved. The most dramatic change has taken place in the north. In 1990 this area consisted of farmland, but the fields have since been replaced by housing, and a school has been built for the children of the new residents. In the centre, the small village shop has disappeared, and a supermarket with its own car park now stands in its place. The south has changed less. The beach remains as it was, but a hotel has been constructed behind it, presumably on land that was empty before. Visitors can therefore stay in the village overnight, which was not possible in the past. Finally, transport has improved. The village used to have only one narrow road. This has been widened, and a cycle path has been added alongside it.|150
#IELTS|Listening: điền sơ đồ các bước|Listening
=Flow-chart là các bước nối bằng mũi tên. Chỗ trống luôn theo đúng thứ tự đoạn nghe, nên lỡ một câu thì bỏ qua và nghe tiếp câu sau.
=Bắt từ chỉ bước: first, then, the next morning, after that, finally.
=Đọc kỹ giới hạn số từ và viết đúng chính tả. Trước khi nghe, đoán chỗ trống cần danh từ, trạng từ hay con số.
A:Let's go over how we'll make the recycled paper for our project.|Mình xem lại cách làm giấy tái chế cho dự án nhé.
B:First we collect old newspapers and tear them into small pieces.|Đầu tiên gom báo cũ rồi xé thành mảnh nhỏ.
A:Not magazines?|Không dùng tạp chí à?
B:No, shiny paper doesn't break down well. Then we leave the pieces in warm water overnight.|Không, giấy bóng khó tan. Rồi ngâm các mảnh trong nước ấm qua đêm.
A:Overnight? The book says two hours.|Qua đêm á? Sách ghi hai tiếng.
B:I tried that, and it wasn't long enough. The next morning we mix everything until it looks like soup.|Mình thử rồi, không đủ lâu. Sáng hôm sau trộn đều đến khi trông như súp.
A:And then we pour it onto a screen.|Rồi đổ lên tấm lưới.
B:Yes, and press it with a sponge to remove the water.|Ừ, rồi ấn bằng miếng bọt biển cho ra nước.
A:Do we dry it in the oven?|Có sấy bằng lò không?
B:No, that turns it yellow. Just hang it near a window for two days.|Không, thế nó ố vàng. Chỉ cần treo gần cửa sổ hai ngày.
A:Fine. And finally we write the date on each sheet, so we can compare them.|Được. Cuối cùng ghi ngày lên từng tờ để so sánh.
F:Collect old (1) ___ and tear them up;Leave the pieces in warm water (2) ___;Mix until it looks like (3) ___;Pour onto a screen, press with a (4) ___;Hang near a (5) ___ for two days;Write the (6) ___ on each sheet
T:Collect old ___ and tear them up|newspapers|Magazines bị loại vì giấy bóng khó tan.
T:Leave the pieces in warm water ___|overnight|Two hours là cách trong sách, nhưng không đủ lâu.
T:Mix until it looks like ___|soup|Until it looks like soup.
T:Pour onto a screen, press with a ___|sponge|Press it with a sponge.
T:Hang near a ___ for two days|window|Oven bị loại vì làm giấy ố vàng.
T:Write the ___ on each sheet|date|Ghi ngày để so sánh.
M:When someone offers an object to our museum, the first thing we do is take photographs of it. An expert then checks its history, which can take up to six weeks. If there are no problems, the object goes into a freezer for three days. That surprises people, but the cold kills insects without any chemicals. After that, the object is cleaned by hand and given a number. Finally, we put it away in a strong box. Only about one object in ten is ever shown to the public.|Khi có người tặng hiện vật cho bảo tàng, việc đầu tiên là chụp ảnh nó. Sau đó một chuyên gia kiểm tra lịch sử của nó, có thể mất tới sáu tuần. Nếu không có vấn đề gì, hiện vật được cho vào tủ đông ba ngày. Nhiều người ngạc nhiên, nhưng cái lạnh diệt côn trùng mà không cần hóa chất. Sau đó hiện vật được làm sạch bằng tay và được gán một con số. Cuối cùng, chúng tôi cất nó vào một chiếc hộp chắc chắn. Chỉ khoảng một phần mười hiện vật được trưng bày.
F:Take (1) ___ of the object;Check its (2) ___, up to six weeks;Keep it in a (3) ___ for three days;Clean it by hand and give it a (4) ___;Put it away in a strong (5) ___
T:Take ___ of the object|photographs|Take photographs of it.
T:Check its ___, up to six weeks|history|An expert checks its history.
T:Keep it in a ___ for three days|freezer|Tủ đông, để diệt côn trùng.
T:Clean it by hand and give it a ___|number|Given a number.
T:Put it away in a strong ___|box|In a strong box.
?Why is the object kept cold?|To kill insects|To protect its colours|To make it easier to clean|The cold kills insects without any chemicals.
#IELTS|Writing Task 2: lợi và hại|Writing Task 2
=Đề Do the advantages outweigh the disadvantages: phải trả lời rõ bên nào nặng hơn, không chỉ liệt kê hai bên.
=Nói vì sao bên kia nhẹ hơn: this drawback is limited to, this problem can be solved by.
?Which thesis answers the question?|I believe the benefits clearly outweigh the drawbacks.|There are advantages and disadvantages.|Online shopping started long ago.|Phải nói rõ bên nào nặng hơn.
?Which sentence weakens a disadvantage?|However, this problem can be solved with better planning.|This is a terrible problem.|There is another problem.|Chỉ ra nhược điểm khắc phục được.
W:More and more employees are working from home. Do the advantages of this trend outweigh the disadvantages?|Mở bài: nêu xu hướng, lợi nhiều hơn hại|Thân 1: hại là cô đơn, khó tách việc và nhà, nhưng khắc phục được|Thân 2: lợi là tiết kiệm thời gian đi lại, giảm tắc đường, giờ linh hoạt|Kết bài: khẳng định lại|Working from home, once a privilege for a few, has become normal in many industries. Although this trend has some drawbacks, I would argue that its benefits are far greater. Admittedly, remote work can be difficult. Employees who rarely meet their colleagues may feel lonely, and new staff have fewer chances to learn by watching others. In addition, when the kitchen table is also the office, it is hard to stop working in the evening. However, these problems can largely be solved. Many companies now ask staff to come in one or two days a week, and clear rules about working hours help people to rest. Moreover, none of these difficulties is unique to remote work, as many people in traditional offices also feel stressed and isolated. The advantages, by contrast, affect both individuals and society. The most obvious is time. Someone who used to spend two hours a day in traffic can now use that time to exercise or be with their children. Fewer commuters also mean less congestion and cleaner air for everyone. Companies benefit as well, because they can rent smaller offices and hire talented people from any region. Finally, working from home opens up jobs to people who live far from big cities or who have a disability, which makes the labour market fairer. In conclusion, while working from home may cause loneliness and longer hours, these issues can be managed. The time saved, the cleaner environment and the wider access to jobs make this a positive development overall.|250
#IELTS|Reading: chọn đáp án và đoán ý tác giả|Reading
=Câu trắc nghiệm: gạch bỏ đáp án nói quá, đáp án đúng một nửa và đáp án không có trong bài.
=Câu hỏi mục đích của tác giả: xem cả đoạn đang giải thích, cảnh báo, so sánh hay phê bình.
p:When a language disappears, the loss is usually described in numbers: of roughly seven thousand languages spoken today, a large share may not survive the century. Numbers, however, hide what is actually lost. A language stores knowledge. Fishing communities may have dozens of words for kinds of current, each one a small piece of advice about when to go to sea.
p:Efforts to save languages often begin with recordings. These are valuable, but a recording is a photograph, not a living thing. Languages survive when children use them to argue, joke and complain. In New Zealand, "language nests", where older speakers of Maori look after young children, have had more influence than any archive, because they put the language back where it belongs: in ordinary life.
?Why does the writer mention fishing communities?|To show that languages contain practical knowledge|To explain how to catch fish|To prove that numbers are wrong|Đó là ví dụ cho ý a language stores knowledge.
?What does the writer mean by "a recording is a photograph"?|It keeps an image but not the life of a language.|It is easy to make.|It should be destroyed.|So sánh: lưu được hình nhưng không sống.
?Why were language nests successful?|Children used the language in daily life.|They had the best recordings.|They were cheap to run.|They put the language back in ordinary life.
?What is the writer's main purpose?|To argue that languages must be used to survive|To compare two countries|To criticise parents|Ý xuyên suốt: ngôn ngữ sống nhờ được dùng.
#IELTS|Thi thử trọn phần Speaking|Speaking
=Làm liền một mạch như phòng thi: Part 1, Part 2, Part 3. Bật ghi âm trên điện thoại rồi nghe lại.
=Tự chấm: có ngừng quá 3 giây không, có dùng lại mãi một từ không, có nói rõ âm cuối không.
S:Let's talk about food. What did you like to eat as a child?|I was crazy about my mum's sticky rice. She used to make it on Sunday mornings, so it always reminds me of weekends.|Hồi nhỏ tôi mê xôi mẹ nấu. Mẹ hay nấu sáng Chủ nhật nên nó luôn làm tôi nhớ cuối tuần.
S:Do you prefer eating at home or in restaurants?|At home, generally speaking. It's cheaper and I know exactly what goes into the food, although I do enjoy going out with friends.|Nói chung là ở nhà. Rẻ hơn và biết rõ trong món có gì, dù tôi cũng thích đi ăn với bạn.
K:Describe a memorable meal you had.|When and where it was|Who you were with|What you ate|Why it was memorable|I'd like to describe a meal I had last year on a tiny island in the south. I was travelling with two old friends, and our boat back to the mainland had been cancelled because of the wind. We were hungry and a bit worried, when an old couple invited us into their kitchen. They served grilled fish, a sour soup and a huge pot of rice. The food was simple, but it was the freshest I've ever tasted. What made it memorable, though, was the conversation. They told us how the island had changed since they were young, and they refused to take any money. I had never felt so welcome among strangers. Even now, my friends and I still talk about that night.
S:Why do people like to eat together?|Sharing food is a way of showing that you trust each other. In many cultures, important decisions are made around a table rather than in an office.|Chia sẻ đồ ăn là cách thể hiện sự tin tưởng. Ở nhiều nền văn hóa, chuyện quan trọng được quyết bên bàn ăn hơn là trong văn phòng.
S:Will traditional food disappear in the future?|I doubt it. Fast food is spreading, but at the same time young people are becoming more curious about old recipes, partly thanks to social media.|Tôi không nghĩ vậy. Đồ ăn nhanh đang lan rộng, nhưng người trẻ cũng tò mò hơn về công thức xưa, một phần nhờ mạng xã hội.
#IELTS|Đề mini IELTS số 2|Đề mini
=Một lượt đủ 4 kỹ năng ở mức 6.0 đến 7.0, khoảng 50 phút. Sau đó làm thử đề miễn phí của British Council hoặc IDP ở mục Trang học thêm.
M:Good morning. In this talk I'll describe a study of how people remember names. Researchers asked two groups of volunteers to learn twenty names and faces. The first group simply read the names several times. The second group was told to connect each name with a picture, for example imagining Mr. Baker holding bread. A day later, the second group remembered almost twice as many names. Interestingly, sleep also made a difference. People who slept at least seven hours did better in both groups. The researchers concluded that images and rest are more useful than repetition.|Chào buổi sáng. Tôi sẽ nói về một nghiên cứu cách người ta nhớ tên. Các nhà nghiên cứu cho hai nhóm tình nguyện học hai mươi tên và khuôn mặt. Nhóm một chỉ đọc tên nhiều lần. Nhóm hai được dặn gắn mỗi tên với một hình ảnh, ví dụ tưởng tượng ông Baker cầm bánh mì. Một ngày sau, nhóm hai nhớ được gần gấp đôi. Thú vị là giấc ngủ cũng có tác dụng: người ngủ ít nhất bảy tiếng làm tốt hơn ở cả hai nhóm. Kết luận: hình ảnh và nghỉ ngơi có ích hơn lặp lại.
T:The second group connected each name with a ___|picture|Connect each name with a picture.
T:Better results came after at least ___ hours of sleep|seven|At least seven hours.
?What did the researchers conclude?|Images help more than repetition.|Faces are easy to forget.|Reading aloud is best.|Images and rest are more useful than repetition.
p:Few inventions have been praised as much as the bicycle, and few have been abandoned as quickly. In the 1950s most workers in northern Europe cycled to their jobs. Twenty years later, the car had taken over, and city planners treated cyclists as a problem from the past.
p:What happened next in the Netherlands is often explained by the country's flat land. This is, at best, half of the story. The real turning point was public anger. In the early 1970s, after a sharp rise in the number of children killed on the roads, parents blocked streets and demanded change. The oil crisis of 1973 added pressure, and money began to flow into separate cycle paths.
p:Today other cities hope to copy the Dutch. Those which merely paint a white line on a busy road are likely to be disappointed. Surveys repeatedly show that people cycle when they feel safe, not when they are told that it is healthy.
?The writer thinks flat land fully explains Dutch cycling.|No|Yes|Not Given|At best, half of the story.
?What was the most important cause of change?|Protests by parents|The price of bicycles|Flat land|The real turning point was public anger.
?The Dutch government gave free bicycles to children.|Not Given|Yes|No|Bài không nhắc chuyện này.
?What does the writer say about painted lines?|They are not enough.|They are the best solution.|They are too expensive.|Likely to be disappointed.
T:People cycle when they feel ___|safe|People cycle when they feel safe.
K:Describe a change that improved your local area.|What the change was|When it happened|Who made it happen|How it improved the area|I'd like to talk about a small park that opened in my neighbourhood about three years ago. Before that, the land was basically a rubbish dump, and people avoided walking past it at night. A group of residents, led by a retired teacher, collected signatures and persuaded the local authority to clear the site. Volunteers planted most of the trees themselves. Since then, the whole atmosphere has changed. Children play there after school, older people do exercises in the morning, and a few cafés have opened nearby. What impresses me most is that the idea came from ordinary people rather than from the government. It proved that a small group can make a real difference if they refuse to give up.
W:Some people think that governments should spend money on public transport, while others believe that building more roads is a better solution to traffic problems. Discuss both views and give your opinion.|Mở bài: hai quan điểm, nghiêng về giao thông công cộng|Thân 1: thêm đường giúp ngay, cần cho nông thôn và hàng hóa|Thân 2: giao thông công cộng chở nhiều người hơn, giảm ô nhiễm, công bằng hơn|Kết bài: ưu tiên giao thông công cộng ở thành phố|Traffic jams are a daily frustration in most large cities, and there is little agreement about how to deal with them. While new roads may be necessary in some places, I believe that investment in public transport is the more effective long-term solution. Supporters of road building point out that it brings quick results. When a bridge or a ring road opens, journeys become shorter almost immediately. Roads are also essential for moving goods and for connecting villages where there are too few passengers to support a bus or train service. In developing regions, therefore, better roads can raise living standards. In crowded cities, however, this approach has a serious weakness. Wider roads tend to attract more cars, and within a few years they are often as busy as before. Public transport avoids this problem, since a single train can carry as many people as hundreds of cars while using far less space. It also cuts pollution and gives students, older people and those on low incomes a cheap way to reach schools and hospitals. Cities with frequent and reliable services show that even car owners will change their habits when the alternative is convenient. In other words, the money benefits the whole population and not only those who can afford to drive. In conclusion, roads still matter, particularly in rural areas. Nevertheless, where space is limited, governments should give priority to buses and trains, because they move more people at a lower cost to both the public and the environment.|250
`;
