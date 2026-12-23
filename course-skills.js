// GIAO TIẾP. Dòng "#": cấp độ|tình huống. "A:" / "B:" là hội thoại, "+" là câu nên thuộc. Mỗi dòng: câu tiếng Anh|dịch.
const TALK_TEXT = `
#A1|Làm quen
A:Hi, I'm Alex. Are you new here?|Chào, tôi là Alex. Bạn mới đến à?
B:Yes, it's my first day. I'm Minh.|Vâng, hôm nay ngày đầu tiên của tôi. Tôi là Minh.
A:Nice to meet you, Minh. Where are you from?|Rất vui được gặp bạn, Minh. Bạn từ đâu đến?
B:I'm from Vietnam. How about you?|Tôi đến từ Việt Nam. Còn bạn?
A:I'm from Canada. What do you do?|Tôi từ Canada. Bạn làm nghề gì?
B:I work for an online shop.|Tôi làm cho một cửa hàng online.
+Nice to meet you too.|Tôi cũng rất vui được gặp bạn.
+What do you do for fun?|Rảnh rỗi bạn hay làm gì?
#A1|Hỏi thăm nhau
A:Hey, how's it going?|Ê, dạo này sao rồi?
B:Pretty good. How about you?|Khá ổn. Còn cậu?
A:Not bad, just a little tired.|Cũng tạm, chỉ hơi mệt.
B:Did you work late last night?|Tối qua cậu làm muộn à?
A:Yeah, until eleven.|Ừ, đến mười một giờ.
B:You should get some rest.|Cậu nên nghỉ ngơi đi.
+What have you been up to?|Dạo này bạn làm gì?
+Same as usual.|Vẫn như mọi khi.
#A1|Gọi đồ uống
A:Hi, what can I get for you?|Chào bạn, bạn dùng gì ạ?
B:Can I have an iced coffee, please?|Cho tôi một cà phê đá.
A:Sure. What size would you like?|Vâng. Bạn dùng cỡ nào?
B:Medium, please. Not too sweet.|Cỡ vừa. Đừng ngọt quá nhé.
A:For here or to go?|Uống tại đây hay mang đi?
B:To go, please.|Mang đi ạ.
+How much is it?|Bao nhiêu tiền vậy?
+Can I pay by card?|Tôi trả bằng thẻ được không?
#A1|Hỏi đường
A:Excuse me, how do I get to the station?|Xin lỗi, đến nhà ga đi đường nào ạ?
B:Go straight and turn left at the bank.|Đi thẳng rồi rẽ trái ở ngân hàng.
A:Is it far from here?|Có xa đây không?
B:No, about five minutes on foot.|Không, khoảng năm phút đi bộ.
A:Great, thank you so much.|Tuyệt, cảm ơn bạn nhiều.
B:No problem. Have a good day.|Không có gì. Chúc bạn một ngày tốt lành.
+Could you show me on the map?|Bạn chỉ trên bản đồ giúp tôi được không?
+Is there a pharmacy near here?|Gần đây có hiệu thuốc không?
#A1|Khi nghe không kịp
A:We need to reschedule the call to Thursday.|Mình cần dời cuộc gọi sang thứ Năm.
B:Sorry, could you say that again?|Xin lỗi, bạn nói lại được không?
A:The call. Can we do it on Thursday?|Cuộc gọi ấy. Mình làm vào thứ Năm được không?
B:Oh, I see. Thursday works for me.|À, tôi hiểu rồi. Thứ Năm được nhé.
A:Perfect. Is two o'clock OK?|Hoàn hảo. Hai giờ được không?
B:Yes. Could you speak a bit more slowly, please?|Được. Bạn nói chậm lại một chút được không?
+What does that word mean?|Từ đó nghĩa là gì?
+How do you say this in English?|Cái này tiếng Anh nói thế nào?
#A2|Rủ đi chơi
A:Are you free on Saturday night?|Tối thứ Bảy cậu rảnh không?
B:I think so. What's up?|Chắc là rảnh. Có gì thế?
A:We're going to see a movie. Wanna come?|Bọn tớ đi xem phim. Đi cùng không?
B:Sounds fun! What time?|Nghe vui đấy! Mấy giờ?
A:Around seven. Let's grab dinner first.|Khoảng bảy giờ. Ăn tối trước đã nhé.
B:I'm in. See you there.|Có tớ. Gặp ở đó nhé.
+I'd love to, but I'm busy.|Tôi muốn lắm nhưng bận rồi.
+Maybe next time.|Để lần sau nhé.
#A2|Đi mua quần áo
A:Can I help you find something?|Bạn cần tìm gì ạ?
B:I'm looking for a black jacket.|Tôi đang tìm áo khoác đen.
A:How about this one?|Cái này thì sao?
B:It looks nice. Can I try it on?|Trông đẹp đấy. Tôi thử được không?
A:Of course. The fitting room is over there.|Tất nhiên. Phòng thử đồ ở đằng kia.
B:It's a little tight. Do you have a larger size?|Hơi chật. Có cỡ lớn hơn không?
+I'm just looking, thanks.|Tôi chỉ xem thôi, cảm ơn.
+Can you give me a discount?|Bớt cho tôi được không?
#A2|Ở nhà hàng
A:Do you have a table for two?|Có bàn cho hai người không?
B:Yes, right this way, please.|Có, mời đi lối này.
A:What do you recommend?|Bạn gợi ý món gì?
B:The grilled fish is very popular.|Món cá nướng được gọi nhiều lắm.
A:I'll have that, and a glass of water.|Cho tôi món đó và một ly nước.
B:Great choice. Anything else?|Lựa chọn tuyệt vời. Còn gì nữa không ạ?
+Could we have the bill, please?|Cho chúng tôi thanh toán nhé.
+I'm allergic to peanuts.|Tôi bị dị ứng đậu phộng.
#A2|Đi khám
A:What seems to be the problem?|Bạn bị làm sao?
B:I have a sore throat and a headache.|Tôi bị đau họng và đau đầu.
A:How long have you felt like this?|Bạn bị thế này bao lâu rồi?
B:Since yesterday morning.|Từ sáng hôm qua.
A:Drink plenty of water and get some rest.|Uống nhiều nước và nghỉ ngơi nhé.
B:Should I take any medicine?|Tôi có cần uống thuốc không?
+I don't feel well.|Tôi thấy không khỏe.
+It hurts right here.|Đau ngay chỗ này.
#A2|Gọi điện thoại
A:Hello, may I speak to Anna?|A lô, cho tôi gặp Anna.
B:She's not here right now. Who's calling?|Giờ cô ấy không có đây. Ai gọi vậy ạ?
A:This is Minh from the online shop.|Tôi là Minh ở cửa hàng online.
B:Would you like to leave a message?|Bạn có muốn để lại lời nhắn không?
A:Yes, please ask her to call me back.|Vâng, nhờ bạn nhắn cô ấy gọi lại cho tôi.
B:Sure, I'll let her know.|Được, tôi sẽ báo cô ấy.
+The line is breaking up.|Đường truyền chập chờn quá.
+Can you hear me now?|Giờ nghe rõ chưa?
#A2|Ở khách sạn
A:Good evening. I have a reservation.|Chào buổi tối. Tôi có đặt phòng.
B:Welcome. May I have your name, please?|Chào mừng. Cho tôi xin tên ạ?
A:It's under Minh Tran, for two nights.|Tên Minh Trần, hai đêm.
B:Here is your key. Your room is on the fifth floor.|Chìa khóa đây ạ. Phòng ở tầng năm.
A:What time is breakfast?|Mấy giờ ăn sáng?
B:From six thirty to ten.|Từ sáu rưỡi đến mười giờ.
+The air conditioner isn't working.|Máy lạnh không chạy.
+Could I check out late?|Tôi trả phòng muộn được không?
#A2|Khách hỏi đơn hàng
A:Hi, my order hasn't arrived yet.|Chào, đơn của tôi chưa đến.
B:I'm sorry about that. Could I have your order number?|Xin lỗi bạn về việc này. Cho tôi xin mã đơn được không?
A:It's four five nine two.|Là bốn năm chín hai.
B:Thank you. It was shipped yesterday.|Cảm ơn bạn. Đơn đã gửi hôm qua.
A:When will I get it?|Khi nào tôi nhận được?
B:It should arrive tomorrow afternoon.|Chắc chiều mai sẽ tới.
+Let me check that for you.|Để tôi kiểm tra giúp bạn.
+Thank you for your patience.|Cảm ơn bạn đã kiên nhẫn chờ.
#B1|Xử lý khiếu nại
A:The item I received is broken.|Món hàng tôi nhận bị vỡ.
B:I'm really sorry to hear that. Could you send us a photo?|Tôi rất tiếc. Bạn gửi chúng tôi một tấm ảnh được không?
A:Sure. I want my money back.|Được. Tôi muốn lấy lại tiền.
B:I understand. We can refund you or send a new one.|Tôi hiểu. Chúng tôi có thể hoàn tiền hoặc gửi cái mới.
A:A new one is fine, but I need it by Friday.|Cái mới cũng được, nhưng tôi cần trước thứ Sáu.
B:No problem. We'll ship it today.|Không vấn đề gì. Hôm nay chúng tôi gửi luôn.
+We'll make it right.|Chúng tôi sẽ khắc phục ổn thỏa.
+I completely understand how you feel.|Tôi hoàn toàn hiểu cảm giác của bạn.
#B1|Trong cuộc họp
A:Shall we get started?|Mình bắt đầu nhé?
B:Yes. Sales went down last week.|Vâng. Tuần trước doanh số giảm.
A:What do you think caused it?|Bạn nghĩ nguyên nhân là gì?
B:I think the shipping fee is too high.|Tôi nghĩ phí vận chuyển cao quá.
A:Good point. What do you suggest?|Đúng đấy. Bạn đề xuất gì?
B:We could try free shipping this weekend.|Mình có thể thử miễn phí ship cuối tuần này.
+Can I add something?|Tôi bổ sung một ý được không?
+Let's move on to the next point.|Chuyển sang ý tiếp theo nhé.
#B1|Kể chuyện đã qua
A:You won't believe what happened today.|Cậu không tin nổi chuyện hôm nay đâu.
B:What happened?|Chuyện gì thế?
A:I left my phone in a taxi.|Tớ để quên điện thoại trên taxi.
B:Oh no! Did you get it back?|Trời! Có lấy lại được không?
A:Yes, the driver came back an hour later.|Có, một tiếng sau tài xế quay lại.
B:Wow, you were so lucky.|Ôi, cậu may thật đấy.
+It turned out to be fine.|Rốt cuộc mọi chuyện lại ổn.
+I almost had a heart attack.|Tôi suýt đứng tim.
#B1|Nêu ý kiến và phản đối nhẹ
A:I think working from home is better.|Tôi nghĩ làm ở nhà tốt hơn.
B:I see your point, but I miss my team.|Tôi hiểu ý bạn, nhưng tôi nhớ đồng đội.
A:That's true. It can get lonely.|Đúng thật. Có thể sẽ cô đơn.
B:Maybe a mix of both is best.|Có lẽ kết hợp cả hai là tốt nhất.
A:I agree. Three days in the office is enough.|Tôi đồng ý. Ba ngày ở văn phòng là đủ.
B:Exactly.|Chuẩn luôn.
+I'm not so sure about that.|Tôi không chắc về điều đó lắm.
+It depends on the situation.|Còn tùy tình huống.
#B1|Phỏng vấn xin việc
A:Tell me a little about yourself.|Hãy giới thiệu đôi chút về bạn.
B:I've worked in online sales for two years.|Tôi đã làm bán hàng online hai năm.
A:What are your strengths?|Điểm mạnh của bạn là gì?
B:I'm organized and I learn quickly.|Tôi ngăn nắp và học nhanh.
A:Why do you want this job?|Vì sao bạn muốn công việc này?
B:I want to grow and use my English more.|Tôi muốn phát triển và dùng tiếng Anh nhiều hơn.
+I work well under pressure.|Tôi làm việc tốt dưới áp lực.
+When can I expect to hear from you?|Khi nào tôi nhận được phản hồi?
#B1|An ủi và động viên
A:I failed the test again.|Tớ lại trượt bài thi rồi.
B:I'm sorry. That must be hard.|Tiếc quá. Chắc cậu buồn lắm.
A:Maybe I'm just not good at this.|Chắc tớ không hợp với cái này.
B:Don't say that. You've come so far.|Đừng nói thế. Cậu đã tiến xa lắm rồi.
A:Do you really think so?|Cậu nghĩ thật thế à?
B:Of course. Let's study together this time.|Tất nhiên. Lần này học cùng nhau đi.
+Hang in there.|Cố lên nhé.
+It's not the end of the world.|Chưa phải tận thế đâu mà.
`;

// NGỮ PHÁP. "=" giải thích (nhiều dòng), "e:" ví dụ|dịch, "?" câu hỏi|đáp án đúng|sai|sai|giải thích.
const GRAMMAR_TEXT = `
#A1|Động từ to be
=I đi với am. He, she, it và danh từ số ít đi với is. You, we, they và danh từ số nhiều đi với are.
=Phủ định thêm not. Câu hỏi thì đưa am, is, are lên đầu câu.
e:I'm tired.|Tôi mệt.
e:She isn't at home.|Cô ấy không ở nhà.
e:Are they your friends?|Họ là bạn của bạn à?
?My brother ___ at work.|is|are|am|My brother là một người, dùng is.
?They ___ very kind.|are|is|am|They dùng are.
?___ you hungry?|Are|Is|Do|Câu hỏi với tính từ dùng Are you.
?I ___ not ready.|am|is|are|I luôn đi với am.
?The shoes ___ expensive.|are|is|am|Shoes là số nhiều.
#A1|Hiện tại đơn
=Dùng cho thói quen, sự thật, lịch cố định. Với he, she, it thì động từ thêm s hoặc es.
=Phủ định và câu hỏi mượn do hoặc does, động từ trở về nguyên mẫu.
e:I work every day.|Tôi làm việc mỗi ngày.
e:She works at a bank.|Cô ấy làm ở ngân hàng.
e:Does he like coffee?|Anh ấy có thích cà phê không?
?He ___ to work by bus.|goes|go|going|He nên thêm es: goes.
?We ___ meat.|don't eat|doesn't eat|not eat|We dùng don't.
?___ she live here?|Does|Do|Is|She dùng Does, động từ live giữ nguyên.
?My parents ___ in Hue.|live|lives|living|Parents là số nhiều, không thêm s.
?She doesn't ___ tea.|like|likes|liking|Sau doesn't là động từ nguyên mẫu.
#A1|Hiện tại tiếp diễn
=Công thức: am, is, are + động từ thêm ing. Dùng cho việc đang xảy ra lúc nói hoặc kế hoạch gần.
=Các động từ như know, like, want, need thường không dùng dạng ing.
e:I'm cooking right now.|Tôi đang nấu ăn.
e:We're meeting Lan tonight.|Tối nay chúng tôi gặp Lan.
?Be quiet, the baby ___.|is sleeping|sleeps|sleeping|Đang xảy ra lúc nói.
?What ___ you doing?|are|do|is|You đi với are.
?I ___ some help now.|need|am needing|needing|Need không dùng dạng tiếp diễn.
?They ___ football at the moment.|are playing|play|plays|At the moment báo hiệu đang diễn ra.
#A1|Mạo từ a, an, the
=A đứng trước âm phụ âm, an trước âm nguyên âm. Dùng khi nhắc lần đầu hoặc nói chung một cái.
=The dùng khi cả hai người đều biết đang nói tới cái nào. Nói chung về số nhiều thì không cần mạo từ.
e:I bought a book. The book is great.|Tôi mua một cuốn sách. Cuốn đó rất hay.
e:She's an honest person.|Cô ấy là người thật thà.
?I need ___ umbrella.|an|a|the|Umbrella bắt đầu bằng nguyên âm.
?He is ___ engineer.|an|a|không cần|Nghề nghiệp số ít cần a hoặc an.
?Can you close ___ door?|the|a|an|Cả hai đều biết cửa nào.
?We waited for ___ hour.|an|a|the|Chữ h trong hour câm nên dùng an.
?I love ___ dogs.|không cần|the|a|Nói chung về loài chó, số nhiều.
#A1|Giới từ in, on, at
=Thời gian: at + giờ, on + thứ hoặc ngày, in + tháng, năm, buổi. Ngoại lệ: at night, at the weekend.
=Nơi chốn: at + điểm, on + bề mặt, in + bên trong.
e:The meeting is at nine on Monday.|Cuộc họp lúc chín giờ thứ Hai.
e:I was born in 2000.|Tôi sinh năm 2000.
?See you ___ Friday.|on|in|at|Thứ trong tuần dùng on.
?I get up ___ six.|at|on|in|Giờ dùng at.
?It's cold ___ December.|in|on|at|Tháng dùng in.
?The keys are ___ the table.|on|in|at|Trên bề mặt.
?I can't sleep ___ night.|at|in|on|Cụm cố định at night.
#A1|Quá khứ đơn
=Dùng cho việc đã xong ở thời điểm xác định: yesterday, last week, ago. Động từ thường thêm ed, động từ bất quy tắc phải thuộc.
=Phủ định và câu hỏi mượn did, động từ trở về nguyên mẫu.
e:I went to bed at eleven.|Tôi đi ngủ lúc mười một giờ.
e:Did you see him?|Bạn có thấy anh ấy không?
?We ___ a movie last night.|watched|watch|watching|Last night là quá khứ.
?She ___ me yesterday.|didn't call|didn't called|doesn't call|Sau didn't là nguyên mẫu.
?He ___ home late.|came|comed|come|Come là động từ bất quy tắc: came.
?Where ___ you go?|did|do|were|Câu hỏi quá khứ dùng did.
?I ___ tired yesterday.|was|were|did|I đi với was.
#A1|Đếm được và không đếm được
=Đếm được: a, many, a few. Không đếm được như water, money, information: much, a little và không thêm s.
=Some dùng trong câu khẳng định, any dùng trong phủ định và câu hỏi. A lot of dùng được cho cả hai.
e:How much money do you have?|Bạn có bao nhiêu tiền?
e:There aren't any eggs.|Không còn quả trứng nào.
?How ___ people came?|many|much|any|People đếm được.
?I don't have ___ time.|much|many|few|Time ở đây không đếm được.
?Can you give me some ___?|advice|advices|an advice|Advice không đếm được.
?Is there ___ milk?|any|many|a|Câu hỏi với milk dùng any.
#A2|Tương lai: will và be going to
=Be going to: kế hoạch đã định hoặc có dấu hiệu rõ. Will: quyết định ngay lúc nói, lời hứa, dự đoán.
e:I'm going to visit my parents.|Tôi định về thăm bố mẹ.
e:Don't worry, I'll help you.|Đừng lo, tôi sẽ giúp bạn.
?The phone is ringing. I ___ it.|'ll get|'m going to get|get|Quyết định ngay lúc nói.
?Look at those clouds! It ___.|'s going to rain|will rains|rains|Có dấu hiệu rõ.
?We bought tickets. We ___ to Da Nang.|'re going to fly|will flying|fly to|Kế hoạch đã định.
?I promise I ___ late.|won't be|don't be|am not going|Lời hứa dùng will hoặc won't.
#A2|So sánh hơn và nhất
=Tính từ ngắn: thêm er + than, the + est. Tính từ dài: more + than, the most.
=Bất quy tắc: good, better, best; bad, worse, worst; far, further, furthest.
e:This one is cheaper than that one.|Cái này rẻ hơn cái kia.
e:It's the best coffee in town.|Đó là cà phê ngon nhất thành phố.
?My room is ___ than yours.|bigger|more big|biggest|Tính từ ngắn: bigger.
?English is ___ than I thought.|easier|more easy|easyer|Đuôi y đổi thành ier.
?This is the ___ day of my life.|worst|worse|baddest|So sánh nhất của bad.
?It's ___ than the old one.|more expensive|expensiver|most expensive|Tính từ dài dùng more.
#A2|Can, could, should, must, have to
=Can: khả năng. Could: khả năng quá khứ hoặc nhờ lịch sự. Should: lời khuyên. Must và have to: bắt buộc.
=Mustn't là cấm. Don't have to là không cần phải.
e:You should drink more water.|Bạn nên uống nhiều nước hơn.
e:You don't have to come.|Bạn không cần phải đến.
?You look sick. You ___ see a doctor.|should|can|could to|Lời khuyên.
?It's free. You ___ pay.|don't have to|mustn't|shouldn't to|Không cần phải trả.
?You ___ smoke here. It's not allowed.|mustn't|don't have to|needn't to|Bị cấm.
?I ___ swim when I was five.|could|can|must|Khả năng trong quá khứ.
?She has ___ early tomorrow.|to get up|get up|getting up|Have to + nguyên mẫu.
#A2|Hiện tại hoàn thành
=Công thức: have hoặc has + quá khứ phân từ. Dùng cho trải nghiệm, việc vừa xong, việc kéo dài đến nay.
=For + khoảng thời gian, since + mốc thời gian. Có mốc quá khứ rõ như yesterday thì dùng quá khứ đơn.
e:I've been to Bangkok twice.|Tôi đã đến Bangkok hai lần.
e:She has worked here since 2024.|Cô ấy làm ở đây từ năm 2024.
?I ___ my keys. I can't find them.|have lost|lost since|am losing|Kết quả còn đến hiện tại.
?We have lived here ___ five years.|for|since|in|Khoảng thời gian dùng for.
?___ you ever eaten sushi?|Have|Did|Are|Hỏi trải nghiệm.
?I ___ him yesterday.|saw|have seen|have saw|Có yesterday nên dùng quá khứ đơn.
#A2|Quá khứ tiếp diễn
=Công thức: was hoặc were + ing. Dùng cho việc đang diễn ra ở một lúc trong quá khứ, thường bị một việc khác cắt ngang.
e:I was sleeping when you called.|Lúc bạn gọi tôi đang ngủ.
e:What were you doing at eight?|Lúc tám giờ bạn đang làm gì?
?It ___ when we left.|was raining|rained since|is raining|Đang mưa lúc chúng tôi đi.
?I was cooking when the phone ___.|rang|was ringing|rings|Việc cắt ngang dùng quá khứ đơn.
?They ___ dinner at seven.|were having|was having|have|They dùng were.
#A2|To V hay V-ing
=Theo sau want, need, decide, hope, plan là to + động từ. Theo sau enjoy, finish, avoid, mind, keep là động từ thêm ing.
=Sau giới từ luôn dùng ing. Stop doing là ngừng hẳn, stop to do là dừng lại để làm việc khác.
e:I want to learn English.|Tôi muốn học tiếng Anh.
e:I enjoy reading at night.|Tôi thích đọc sách buổi tối.
?She decided ___ the job.|to take|taking|take|Decide + to.
?Do you mind ___ the door?|closing|to close|close|Mind + ing.
?He's good at ___.|cooking|cook|to cook|Sau giới từ at dùng ing.
?Keep ___!|trying|to try|try|Keep + ing.
#A2|Câu điều kiện loại 1
=If + hiện tại đơn, will + động từ. Dùng cho việc có thể xảy ra. Không dùng will ngay sau if.
e:If it rains, we'll stay home.|Nếu mưa, mình sẽ ở nhà.
e:I'll call you if I'm late.|Tôi sẽ gọi nếu tôi đến trễ.
?If you ___ now, you'll catch the bus.|leave|will leave|left|Sau if dùng hiện tại đơn.
?If she studies, she ___ the test.|will pass|passes will|passed|Mệnh đề chính dùng will.
?We won't go if it ___.|rains|will rain|rained|Không dùng will sau if.
#A2|Đặt câu hỏi tự nhiên
=Thứ tự: từ để hỏi + trợ động từ + chủ ngữ + động từ chính. Khi who hoặc what là chủ ngữ thì không cần trợ động từ.
=How long hỏi bao lâu, how often hỏi bao nhiêu lần, how far hỏi bao xa.
e:How often do you work out?|Bạn tập bao lâu một lần?
e:Who told you that?|Ai nói với bạn vậy?
?What time ___ it start?|does|is|do|It dùng does.
?Who ___ this cake?|made|did make|does made|Who là chủ ngữ.
?___ do you go to the gym?|How often|How long|How far|Hỏi tần suất.
?Where ___ last night?|did you go|you went|you did go|Trợ động từ đứng trước chủ ngữ.
#B1|Used to, be used to, get used to
=Used to + nguyên mẫu: trước đây hay làm, giờ không còn. Be used to + ing: đã quen. Get used to + ing: dần quen.
e:I used to play games all day.|Trước đây tôi chơi game cả ngày.
e:I'm used to getting up early.|Tôi quen dậy sớm rồi.
?He ___ smoke, but he stopped.|used to|is used to|uses to|Thói quen cũ đã bỏ.
?I'm not used to ___ in the cold.|working|work|worked|Be used to + ing.
?You'll get used to ___ here.|living|live|lived|Get used to + ing.
#B1|Câu bị động
=Công thức: be + quá khứ phân từ. Dùng khi việc quan trọng hơn người làm. Muốn nêu người làm thì thêm by.
e:Your order was shipped yesterday.|Đơn của bạn đã được gửi hôm qua.
e:English is spoken here.|Ở đây nói tiếng Anh.
?The package ___ this morning.|was delivered|delivered|is deliver|Quá khứ bị động.
?The report must ___ today.|be finished|finish|be finish|Sau must là be + phân từ.
?This phone ___ in Vietnam.|is made|makes|is making|Hiện tại bị động.
#B1|Mệnh đề quan hệ
=Who cho người, which cho vật, that cho cả hai, where cho nơi chốn, whose cho sở hữu.
=Khi who, which, that là tân ngữ thì có thể bỏ đi.
e:The guy who called you is my boss.|Người gọi bạn là sếp tôi.
e:This is the cafe where we met.|Đây là quán cà phê mình gặp nhau.
?The woman ___ lives next door is a doctor.|who|which|where|Chỉ người.
?That's the shop ___ I bought my shoes.|where|which|who|Nơi chốn.
?I know a man ___ son is a pilot.|whose|who|which|Sở hữu.
?The book ___ I read was boring.|that|who|where|Chỉ vật.
#B1|Câu điều kiện loại 2
=If + quá khứ đơn, would + động từ. Dùng cho điều trái với hiện tại hoặc khó xảy ra. Với be thường dùng were.
e:If I had more time, I'd travel.|Nếu có nhiều thời gian hơn, tôi sẽ đi du lịch.
e:If I were you, I'd say sorry.|Nếu tôi là bạn, tôi sẽ xin lỗi.
?If I ___ rich, I'd buy a boat.|were|am|will be|Giả định trái hiện tại.
?What ___ you do if you lost your job?|would|will|did|Mệnh đề chính dùng would.
?If she knew, she ___ angry.|would be|will be|is|Would + nguyên mẫu.
#B1|Câu tường thuật
=Lùi một thì khi kể lại: am thành was, will thành would, can thành could. Đổi đại từ và thời gian cho hợp.
=Say không có người nghe ngay sau, tell phải có: she said, she told me.
e:He said he was busy.|Anh ấy nói anh ấy bận.
e:She told me she would come.|Cô ấy bảo tôi là cô ấy sẽ đến.
?"I'm tired." He said he ___ tired.|was|is|has|Am lùi thành was.
?She ___ me the truth.|told|said|spoke|Có người nghe ngay sau thì dùng tell.
?"I can help." He said he ___ help.|could|can|will|Can lùi thành could.
?He asked me where I ___.|lived|did live|do live|Câu hỏi gián tiếp không đảo ngữ.
#B1|Too, enough, so, such
=Too + tính từ: quá mức nên không được. Tính từ + enough: đủ. So + tính từ, such + a + tính từ + danh từ: rất, đến mức.
e:It's too hot to sleep.|Nóng quá không ngủ được.
e:It was such a good day.|Đúng là một ngày tuyệt vời.
?He's not old ___ to drive.|enough|too|so|Tính từ đứng trước enough.
?The box is ___ heavy to carry.|too|enough|such|Too + tính từ + to.
?It was ___ a long day.|such|so|too|Such + a + danh từ.
?I was ___ tired that I fell asleep.|so|such|too|So + tính từ + that.
#B1|Hiện tại hoàn thành tiếp diễn
=Công thức: have hoặc has been + ing. Nhấn vào quá trình kéo dài đến bây giờ hoặc vừa mới dừng.
e:I've been learning English for a year.|Tôi học tiếng Anh được một năm rồi.
e:Have you been waiting long?|Bạn đợi lâu chưa?
?It has been ___ all day.|raining|rained|rain|Has been + ing.
?How long ___ you been working here?|have|are|did|You dùng have.
?She's tired because she ___ been running.|has|is|was|She dùng has.
`;

// PHÁT ÂM cho người Việt. "=" hướng dẫn, "p:" cặp từ dễ nhầm, "s:" câu luyện nói|dịch.
const SOUND_TEXT = `
#A1|Âm cuối: đừng nuốt
=Người Việt hay bỏ âm cuối. Trong tiếng Anh, âm cuối làm đổi nghĩa. Hãy bật nhẹ hơi ở cuối từ.
p:nine/night|like/light|wife/white|rice/rise|bike/bite|five/fine
s:I like white rice.|Tôi thích cơm trắng.
s:The bike is outside.|Xe đạp ở ngoài.
s:I need a nice place.|Tôi cần một chỗ đẹp.
#A1|Đuôi s, es
=Đọc là s sau âm gió p, t, k, f. Đọc là z sau phần lớn âm còn lại. Đọc là iz sau s, sh, ch, x, z.
p:book/books|car/cars|bag/bags|cat/cats|bus/buses
s:She works and studies.|Cô ấy vừa làm vừa học.
s:He watches movies on weekends.|Cuối tuần anh ấy xem phim.
s:These boxes are for books.|Mấy cái hộp này để đựng sách.
#A1|Đuôi ed
=Đọc là t sau p, k, f, s, sh, ch: worked. Đọc là id sau t, d: wanted. Còn lại đọc là d: called.
p:walk/walked|need/needed|call/called|want/wanted|watch/watched
s:I worked late and missed the bus.|Tôi làm muộn và lỡ xe buýt.
s:She wanted to help.|Cô ấy muốn giúp.
s:We walked home and talked.|Chúng tôi đi bộ về và nói chuyện.
#A1|TH trong think và this
=Đặt đầu lưỡi giữa hai hàm răng rồi đẩy hơi. Think không rung cổ, this có rung cổ. Đừng đọc thành th tiếng Việt, t hay d.
p:think/sink|three/tree|thank/tank|then/den|they/day|mouth/mouse
s:I think this is the third one.|Tôi nghĩ đây là cái thứ ba.
s:They thanked their mother.|Họ cảm ơn mẹ.
s:Three things are on the bath.|Có ba thứ trên bồn tắm.
#A1|I ngắn và I dài
=Ship ngắn, miệng thả lỏng. Sheep dài, môi kéo sang hai bên như đang cười.
p:ship/sheep|live/leave|sit/seat|fill/feel|bit/beat|it/eat
s:Please sit in this seat.|Mời ngồi vào ghế này.
s:I live here but I leave at six.|Tôi sống ở đây nhưng sáu giờ tôi đi.
s:Eat it while it's hot.|Ăn khi còn nóng đi.
#A2|S và SH
=S: lưỡi gần răng, hơi rít mỏng. SH: môi tròn đưa ra trước, hơi dày như bảo ai im lặng.
p:see/she|sip/ship|sort/short|same/shame|sue/shoe
s:She sells short shirts.|Cô ấy bán áo sơ mi ngắn.
s:I'm sure the shop is shut.|Tôi chắc cửa hàng đóng rồi.
s:She showed us the ship.|Cô ấy cho chúng tôi xem con tàu.
#A2|CH, J và âm TR
=CH bật hơi mạnh, không rung cổ. J giống CH nhưng rung cổ. TR là t và r liền nhau, môi tròn, không đọc như tr tiếng Việt.
p:cheap/jeep|choke/joke|chain/train|chip/trip|rich/ridge
s:The cheap jeans changed color.|Quần jean rẻ tiền bị phai màu.
s:Try the train trip.|Thử đi chuyến tàu xem.
s:Just choose a job you enjoy.|Cứ chọn việc bạn thích.
#A2|L và R
=L: đầu lưỡi chạm sau răng trên. R: lưỡi cong lên, không chạm vào đâu, môi hơi tròn.
p:light/right|long/wrong|glass/grass|lead/read|collect/correct
s:Turn right at the red light.|Rẽ phải ở đèn đỏ.
s:He's really late.|Anh ấy trễ thật rồi.
s:I'd like rice, not a roll.|Tôi muốn cơm, không phải bánh mì.
#A2|A trong cat và E trong bed
=Cat: há miệng rộng, hàm hạ xuống. Bed: miệng mở vừa. Hai âm này khác nhau rõ trong tiếng Anh.
p:man/men|bad/bed|sad/said|pan/pen|had/head
s:The man had a bad headache.|Người đàn ông bị đau đầu nặng.
s:Ten men met at the bank.|Mười người đàn ông gặp nhau ở ngân hàng.
s:My dad has a black hat.|Bố tôi có cái mũ đen.
#A2|Cụm phụ âm đầu
=Đọc đủ từng âm và đừng chèn thêm âm ơ. Street là một âm tiết, không phải sờ-tờ-rít.
p:top/stop|lay/play|pain/Spain|rain/train|cool/school
s:Stop at the next street.|Dừng ở phố tiếp theo.
s:The spring flowers smell sweet.|Hoa mùa xuân thơm ngọt.
s:Please spread the plates.|Hãy bày đĩa ra.
#A2|Trọng âm từ
=Một âm tiết được đọc to, dài và cao hơn. Đặt sai trọng âm khó hiểu hơn cả đọc sai âm. Danh từ hai âm tiết thường nhấn đầu, động từ thường nhấn sau.
p:record/recorder|photo/photograph|hotel/total|dessert/desert
s:The hotel is comfortable.|Khách sạn thoải mái.
s:I need more information.|Tôi cần thêm thông tin.
s:Photography is my hobby.|Nhiếp ảnh là sở thích của tôi.
#B1|Nối âm
=Khi từ trước kết thúc bằng phụ âm và từ sau bắt đầu bằng nguyên âm, hãy đọc liền. Pick it up nghe như pi-ki-tup.
s:Pick it up and put it on.|Nhặt lên rồi mặc vào.
s:What are you up to?|Bạn đang làm gì thế?
s:Can I have a cup of tea?|Cho tôi một tách trà được không?
s:I'll think about it.|Tôi sẽ nghĩ về chuyện đó.
#B1|Nhịp câu và từ yếu
=Người bản xứ nhấn từ mang nội dung như danh từ, động từ chính, tính từ. Các từ to, for, of, and, can được đọc rất nhẹ và nhanh.
s:I want to go to the store.|Tôi muốn đi đến cửa hàng.
s:It's a cup of coffee for you.|Đây là tách cà phê cho bạn.
s:You can do it if you try.|Bạn làm được nếu bạn cố.
s:What do you want to do tonight?|Tối nay bạn muốn làm gì?
#B1|Ngữ điệu
=Câu kể và câu hỏi có từ để hỏi: xuống giọng ở cuối. Câu hỏi có hoặc không: lên giọng ở cuối. Lên cao ở từ muốn nhấn.
s:Are you coming with us?|Bạn có đi với chúng tôi không?
s:Where did you put it?|Bạn để nó ở đâu?
s:Really? That's amazing!|Thật á? Tuyệt quá!
s:I said Tuesday, not Thursday.|Tôi nói thứ Ba, không phải thứ Năm.
`;

// BÀI ĐỌC có sẵn (tự viết). Bài mới do gia sư AI lấy từ tin trên mạng được lưu riêng.
const READINGS = [
  { id: 'r1', level: 'A1', title: 'A Quiet Morning', body: `Lan gets up at six every morning. She opens the window and makes a cup of tea. The street is still quiet, and the air is cool.\n\nShe reads a book for twenty minutes. She does not look at her phone. After that, she eats breakfast with her mother. They usually have noodles or bread and eggs.\n\nAt seven thirty, Lan goes to work by bus. She feels calm and ready for the day. "My morning is short," she says, "but it belongs to me."`,
    q: [['What does Lan do after she opens the window?', 'She makes tea', 'She calls a friend', 'She goes to work'], ['What does she NOT do in the morning?', 'Look at her phone', 'Read a book', 'Eat breakfast'], ['How does she go to work?', 'By bus', 'By motorbike', 'On foot']] },
  { id: 'r2', level: 'A1', title: 'The Wrong Bag', body: `Nam was at the airport. He was tired after a long flight. He saw a black bag, took it, and went home in a taxi.\n\nAt home, he opened the bag. There were children's clothes and a small yellow bear inside. It was not his bag!\n\nNam found a phone number on the bag and called it. A woman answered. "You have my bag too!" she said. They met the next day and laughed about it. Now Nam has a red ribbon on his bag.`,
    q: [['What was inside the bag?', "Children's clothes and a toy", 'Books and food', 'A phone and money'], ['How did Nam find the owner?', 'He called a phone number', 'He asked the taxi driver', 'He went to the police'], ['Why does he have a red ribbon now?', 'To know his bag easily', 'Because he likes red', 'It was a gift']] },
  { id: 'r3', level: 'A2', title: 'Five Minutes a Day', body: `Many people want to learn a language, but they say they have no time. A teacher named Rosa gives her students a strange rule: study for only five minutes a day, but never miss a day.\n\nAt first, her students laugh. Five minutes is nothing! But Rosa knows something about habits. Starting is the hardest part. When people sit down for five minutes, they often stay for twenty.\n\nAfter three months, most of her students still study every day. "A small habit that you keep," Rosa says, "is better than a big plan that you forget."`,
    q: [["What is Rosa's rule?", 'Study a little, but every day', 'Study twenty minutes at weekends', 'Study only with a teacher'], ['According to Rosa, what is the hardest part?', 'Starting', 'Remembering words', 'Finding a teacher'], ['What often happens after five minutes?', 'People keep studying', 'People fall asleep', 'People stop learning']] },
  { id: 'r4', level: 'A2', title: 'The Smallest Shop on the Street', body: `Mr. Binh sells coffee from a shop that is only two metres wide. There are no tables, so customers stand outside or take their drinks away.\n\nBig coffee shops opened nearby, and his friends told him to close. Instead, he did two simple things. He learned every customer's name, and he wrote a short joke on every cup.\n\nPeople began to share photos of the jokes online. Soon there was a line every morning. Mr. Binh still has the smallest shop on the street, but he is often the busiest.`,
    q: [['Why do customers stand outside?', 'The shop has no tables', 'They want fresh air', 'The shop is closed'], ['What did Mr. Binh write on the cups?', 'Jokes', 'Prices', "Customers' names"], ['How did more people hear about the shop?', 'From photos online', 'From TV', 'From his friends']] },
  { id: 'r5', level: 'B1', title: 'Why We Buy Things We Do Not Need', body: `You open a shopping app to buy a phone case. Twenty minutes later, you have a lamp, two shirts and no phone case. What happened?\n\nOnline shops are designed to make buying feel easy and urgent. A clock shows that the sale is ending. A message says that only three items are left. Free shipping starts at a price slightly higher than what you planned to spend.\n\nNone of these tricks is new, but together they push us to decide quickly. A simple way to fight back is to wait. Leave the item in your cart for one day. If you still want it tomorrow, it is probably worth buying. If you have forgotten about it, you have just saved some money.`,
    q: [['Why do shops show a clock?', 'To make buyers feel they must hurry', 'To show the delivery time', 'To help people save time'], ['What does the writer suggest?', 'Waiting one day before buying', 'Deleting shopping apps', 'Only buying in real shops'], ['What does "urgent" mean here?', 'Needing action right now', 'Cheap', 'Difficult']] },
  { id: 'r6', level: 'B1', title: 'Speaking Before You Are Ready', body: `Most learners make the same promise: "I will start speaking when my English is good enough." The problem is that this day rarely comes. The more we wait, the more frightening speaking becomes.\n\nThink about how people learn to swim. Nobody becomes a swimmer by reading about water. At some point, they have to get wet. Speaking works in the same way. Your first conversations will be slow and full of mistakes, and that is exactly what makes them useful. Each mistake shows you what to practise next.\n\nIt helps to start small. Order a coffee in English, talk to yourself while cooking, or describe your day to a tutor. You do not need perfect grammar to be understood. You need courage, and a little patience with yourself.`,
    q: [['What is the main idea?', 'Start speaking before you feel ready', 'Learn all the grammar first', 'Swimming is good for learners'], ['Why are mistakes useful?', 'They show what to practise next', 'They make people laugh', 'They are easy to forget'], ['Which is NOT suggested?', 'Waiting until your English is perfect', 'Talking to yourself', 'Describing your day']] },
];

// KIỂM TRA ĐẦU VÀO: [cấp, câu, đúng, sai, sai]
const PLACEMENT = [
  ['A1', 'She ___ from Japan.', 'is', 'are', 'am'], ['A1', 'I ___ coffee every morning.', 'drink', 'drinks', 'drinking'],
  ['A1', 'What is the opposite of "cheap"?', 'expensive', 'small', 'easy'], ['A1', 'We went home ___ ten o\'clock.', 'at', 'on', 'in'],
  ['A1', '"I\'m thirsty." You need some ___.', 'water', 'sleep', 'money'],
  ['A2', 'I ___ to Da Nang twice.', 'have been', 'was', 'am going'], ['A2', 'You look tired. You ___ go to bed.', 'should', 'would', 'did'],
  ['A2', 'She is ___ than her sister.', 'taller', 'more tall', 'tallest'], ['A2', 'Can I ___ your pen? I\'ll give it back.', 'borrow', 'lend', 'owe'],
  ['A2', 'I enjoy ___ music at night.', 'listening to', 'to listen', 'listen'],
  ['B1', 'If I ___ you, I would apologize.', 'were', 'am', 'will be'], ['B1', 'The package ___ yesterday.', 'was delivered', 'delivered', 'has deliver'],
  ['B1', 'I look forward to ___ from you.', 'hearing', 'hear', 'heard'], ['B1', 'We ran ___ milk.', 'out of', 'off', 'over'],
  ['B1', '___ it was raining, we went out.', 'Although', 'Because of', 'Unless'],
];

// NGUỒN HỌC TRÊN MẠNG (mở ở trình duyệt)
const LINKS = [
  ['BBC Learning English', 'https://www.bbc.co.uk/learningenglish/', 'Nghe và đọc', 'Video, podcast, bài học theo tin tức, giọng Anh.'],
  ['British Council LearnEnglish', 'https://learnenglish.britishcouncil.org/', 'Đủ kỹ năng', 'Bài nghe, đọc, ngữ pháp chia theo A1 đến C1.'],
  ['News in Levels', 'https://www.newsinlevels.com/', 'Đọc', 'Mỗi tin viết lại ở 3 mức độ dễ, vừa, khó.'],
  ['elllo', 'https://elllo.org/', 'Nghe', 'Hội thoại thật với nhiều giọng trên thế giới, có lời.'],
  ['YouGlish', 'https://youglish.com/', 'Phát âm', 'Gõ một từ, nghe người thật nói trong video.'],
  ['Cambridge Dictionary', 'https://dictionary.cambridge.org/', 'Tra từ', 'Từ điển chuẩn, có giọng Anh và Mỹ.'],
  ['VOA Learning English', 'https://learningenglish.voanews.com/', 'Nghe chậm', 'Kho bài nói chậm; bài cũ rất nhiều, bài mới ít cập nhật.'],
  ['Tatoeba', 'https://tatoeba.org/', 'Câu mẫu', 'Kho câu có bản dịch, app đang dùng một phần.'],
];
