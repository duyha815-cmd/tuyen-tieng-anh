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
#B1|Lỡ chuyến bay
A:I'm sorry, your connecting flight has already left.|Rất tiếc, chuyến nối của anh đã bay rồi.
B:Oh no. My first flight was two hours late.|Ôi không. Chuyến đầu của tôi bị trễ hai tiếng.
A:I understand. Let me check the next available flight.|Tôi hiểu. Để tôi xem chuyến gần nhất còn chỗ.
B:Is there anything tonight? I have a meeting tomorrow.|Tối nay còn chuyến nào không? Mai tôi có cuộc họp.
A:The next one is at six in the morning.|Chuyến kế tiếp là sáu giờ sáng.
B:Okay. Will you pay for a hotel room?|Được. Hãng có trả tiền khách sạn không?
+Could you put me on the next flight?|Xếp tôi vào chuyến kế tiếp được không?
+I'd like that in writing, please.|Cho tôi xin xác nhận bằng văn bản.
#B1|Tranh luận vui
A:Cats are clearly better than dogs.|Rõ ràng mèo hơn chó.
B:No way! A dog is happy when you come home.|Còn lâu! Chó mừng khi mình về nhà.
A:Sure, but you have to walk it every day.|Ừ, nhưng ngày nào cũng phải dắt nó đi dạo.
B:That's a good point, but walking keeps you healthy.|Ý đó đúng, nhưng đi bộ giúp mình khỏe.
A:Fair enough. Still, cats are cleaner.|Cũng phải. Nhưng mèo sạch hơn.
B:Let's agree to disagree, then.|Thôi mỗi người một ý vậy.
+I see your point, but hear me out.|Tôi hiểu ý bạn, nhưng nghe tôi nói đã.
+You've almost convinced me.|Bạn gần như thuyết phục được tôi rồi.
#B1|Nói chuyện về phong tục
A:What do people do at Tet in Vietnam?|Tết ở Việt Nam mọi người làm gì?
B:We clean the house and visit our relatives.|Chúng tôi dọn nhà và đi thăm họ hàng.
A:Is it okay to bring a gift?|Mang quà đến có được không?
B:Yes, fruit or sweets are a safe choice.|Được, trái cây hoặc bánh kẹo là an toàn.
A:Is there anything I should avoid?|Có điều gì tôi nên tránh không?
B:Don't sweep the floor on the first day.|Đừng quét nhà vào mùng Một.
+Is it rude to say no?|Từ chối có bất lịch sự không?
+In my country, we do it differently.|Ở nước tôi thì làm khác.
#B1|Mở đầu bài nói
A:Good morning, everyone. Can you all hear me?|Chào buổi sáng. Mọi người nghe rõ tôi không?
B:Yes, we can hear you clearly.|Có, chúng tôi nghe rõ.
A:Today I'd like to talk about saving time.|Hôm nay tôi muốn nói về tiết kiệm thời gian.
B:Will there be time for questions?|Có thời gian để hỏi không?
A:Sure. Please save your questions for the end.|Có chứ. Mọi người để câu hỏi đến cuối nhé.
B:Great. I already have two.|Tuyệt. Tôi có sẵn hai câu rồi.
+Let me start with a short story.|Để tôi bắt đầu bằng một câu chuyện ngắn.
+That brings me to my next point.|Điều đó dẫn tôi sang ý tiếp theo.
#B1|Trò chuyện dài hơi
A:So, what brought you to this event?|Điều gì đưa bạn đến sự kiện này?
B:A friend invited me. I love live music.|Bạn tôi rủ. Tôi mê nhạc sống.
A:Same here! Who was the last band you saw?|Tôi cũng vậy! Ban nhạc gần nhất bạn xem là ai?
B:A small local band. They were surprisingly good.|Một ban nhạc nhỏ địa phương. Hay bất ngờ luôn.
A:Speaking of local things, have you tried the food here?|Nói đến đồ địa phương, bạn thử đồ ăn ở đây chưa?
B:Not yet. What would you recommend?|Chưa. Bạn gợi ý món gì?
+Tell me more about that.|Kể thêm cho tôi nghe đi.
+It was great talking to you. Let's keep in touch.|Nói chuyện với bạn vui lắm. Giữ liên lạc nhé.
#B1|Một năm nhìn lại
A:How has this year been for you?|Năm nay của bạn thế nào?
B:Busy, but I've learned a lot.|Bận rộn, nhưng tôi học được nhiều.
A:What are you most proud of?|Bạn tự hào nhất về điều gì?
B:I can finally hold a conversation in English.|Cuối cùng tôi đã trò chuyện được bằng tiếng Anh.
A:That's huge! What's next?|Tuyệt quá! Tiếp theo là gì?
B:I'm thinking of taking the TOEIC test.|Tôi đang tính thi TOEIC.
+I've come a long way.|Tôi đã tiến bộ nhiều rồi.
+My goal for next year is simple.|Mục tiêu năm sau của tôi rất đơn giản.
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
#A1|There is, there are
=There is đi với một thứ hoặc thứ không đếm được. There are đi với từ hai thứ trở lên.
=Câu hỏi đảo lên đầu: Is there, Are there. Phủ định: there isn't, there aren't.
e:There is a cat on the bed.|Có một con mèo trên giường.
e:Are there any shops near here?|Gần đây có cửa hàng nào không?
?There ___ two chairs in the room.|are|is|be|Two chairs là số nhiều.
?There ___ some milk in the fridge.|is|are|have|Milk không đếm được nên dùng is.
?___ there a bank near here?|Is|Are|Does|A bank là số ít.
?There ___ any eggs left.|aren't|isn't|don't|Eggs là số nhiều, phủ định dùng aren't.
#A1|This, that, my, your
=This và these chỉ vật ở gần, that và those chỉ vật ở xa. These và those đi với số nhiều.
=My, your, his, her, our, their đứng trước danh từ. Sở hữu của tên riêng thêm 's.
e:These are my shoes.|Đây là giày của tôi.
e:Is that Lan's bag?|Kia là túi của Lan à?
?___ books are heavy.|These|This|That|Books là số nhiều.
?She loves ___ job.|her|she|hers|Đứng trước danh từ dùng her.
?This is my ___ phone.|brother's|brother|brothers|Điện thoại của anh trai: thêm 's.
?Look at ___ bird over there.|that|these|this|Ở xa, một con: that.
#A1|Câu hỏi What, Where, When, How
=Từ để hỏi đứng đầu, sau đó là am, is, are, do, does, did, rồi mới tới chủ ngữ.
=What hỏi cái gì, where hỏi ở đâu, when hỏi khi nào, who hỏi ai, why hỏi vì sao, how hỏi thế nào.
e:Where do you live?|Bạn sống ở đâu?
e:How much is this?|Cái này bao nhiêu tiền?
?___ do you get up? At six.|When|Where|Who|Trả lời là giờ nên hỏi When.
?What ___ she do?|does|do|is|She đi với does.
?___ is that man? My uncle.|Who|What|When|Hỏi về người dùng Who.
?How ___ people are coming?|many|much|long|People đếm được nên dùng many.
#A2|Tính từ và trạng từ
=Tính từ tả danh từ hoặc đứng sau be, look, feel. Trạng từ tả động từ, thường thêm ly.
=Ngoại lệ hay gặp: good thành well; fast, hard, late giữ nguyên.
e:She sings beautifully.|Cô ấy hát rất hay.
e:You look tired.|Trông bạn mệt.
?He drives very ___.|carefully|careful|care|Tả cách lái xe nên dùng trạng từ.
?The soup smells ___.|good|well|goodly|Sau smell dùng tính từ.
?You speak English ___.|well|good|goodly|Tả động từ speak: well.
?I worked ___ yesterday.|hard|hardly|harder than|Hardly nghĩa là hầu như không.
#B1|Câu điều kiện loại 3
=Nói về chuyện đã không xảy ra: If + had + quá khứ phân từ, would have + quá khứ phân từ.
=Hay dùng để tiếc nuối. Khi nói thường rút gọn: I would've, If I'd known.
e:If I had known, I would have called.|Nếu biết thì tôi đã gọi.
e:We would have missed the bus if we had walked.|Nếu đi bộ thì chúng ta đã lỡ xe.
?If you had asked, I ___ helped.|would have|will have|had|Vế chính dùng would have.
?If she ___ earlier, she would have caught the train.|had left|left|would leave|Vế if dùng had + phân từ.
?I would have come if I ___ about it.|had known|knew|have known|Chuyện đã qua: had known.
#B1|Đoán chuyện với must, might, can't
=Must be: gần như chắc chắn đúng. Might be hoặc could be: có thể. Can't be: chắc chắn không phải.
=Đoán chuyện đã qua: must have, might have, can't have + quá khứ phân từ.
e:You must be hungry.|Chắc bạn đói rồi.
e:She might have forgotten.|Có thể cô ấy đã quên.
?He's not answering. He ___ be asleep.|might|can't|should to|Chỉ là khả năng nên dùng might.
?You just ate three bowls. You ___ be hungry.|can't|must|might|Vừa ăn nhiều nên không thể đói.
?The ground is wet. It ___ rained.|must have|must|can|Đoán chuyện đã qua: must have.
#TOEIC|Nhận diện từ loại
=Part 5 hay cho bốn dạng của cùng một từ. Nhìn chỗ trống đứng ở đâu trước, chưa cần dịch.
=Sau the, a, my cần danh từ. Trước danh từ cần tính từ. Tả động từ hoặc tính từ cần trạng từ.
=Đuôi hay gặp: tion, ment, ness là danh từ; ful, ive, able là tính từ; ly là trạng từ.
e:The manager made a quick decision.|Quản lý đã quyết định nhanh.
e:She quickly decided to go.|Cô ấy nhanh chóng quyết định đi.
?We need your ___ before Friday.|approval|approve|approved|Sau your cần danh từ: approval.
?The software is easy to use and highly ___.|effective|effect|effectively|Sau is và trạng từ highly cần tính từ.
?Sales have ___ increased since May.|steadily|steady|steadiness|Tả động từ increased cần trạng từ.
?He gave a very ___ speech.|persuasive|persuade|persuasion|Trước danh từ speech cần tính từ.
#TOEIC|Hòa hợp chủ ngữ và động từ
=Tìm chủ ngữ thật: bỏ qua cụm bắt đầu bằng of, with, in đứng giữa chủ ngữ và động từ.
=Each, every, everyone, the number of đi với động từ số ít. A number of đi với số nhiều.
e:The list of names is on the desk.|Danh sách tên ở trên bàn.
e:Everyone has a badge.|Ai cũng có thẻ tên.
?The boxes in the hallway ___ to the sales team.|belong|belongs|belonging|Chủ ngữ là boxes, số nhiều.
?Each of the rooms ___ a private bathroom.|has|have|having|Each đi với số ít.
?The number of visitors ___ risen.|has|have|are|The number of đi với số ít.
?A number of employees ___ working from home.|are|is|was|A number of đi với số nhiều.
#TOEIC|Thì và dấu hiệu thời gian
=Tìm dấu hiệu: yesterday, last, ago dùng quá khứ đơn; since, for, so far dùng hiện tại hoàn thành; next, soon dùng tương lai.
=By + mốc tương lai dùng will have + phân từ. Sau when, before, until nói tương lai thì dùng hiện tại đơn.
e:We have hired ten people so far.|Đến nay chúng tôi đã tuyển mười người.
e:I'll call you when I arrive.|Tôi sẽ gọi khi đến nơi.
?The store ___ last month.|opened|has opened|opens|Last month: quá khứ đơn.
?She ___ here since 2020.|has worked|worked|works|Since: hiện tại hoàn thành.
?Please wait until the manager ___.|returns|will return|returned|Sau until nói tương lai dùng hiện tại đơn.
?By next June, we ___ the project.|will have finished|finish|have finished|By + mốc tương lai: will have finished.
#TOEIC|Đại từ trong bài thi
=Trước động từ dùng he, they. Sau động từ và giới từ dùng him, them. Trước danh từ dùng his, their.
=Himself, themselves dùng khi người làm và người nhận là một, hoặc để nhấn mạnh tự làm.
e:The director wrote it herself.|Giám đốc tự viết nó.
e:Please send them their tickets.|Hãy gửi vé cho họ.
?Mr. Lee will lead the tour ___.|himself|him|his|Tự ông ấy dẫn: himself.
?Employees must wear ___ badges.|their|them|they|Trước danh từ badges dùng their.
?Please give ___ a copy.|her|she|hers|Sau động từ give dùng her.
?This desk is mine and that one is ___.|yours|your|you|Đứng một mình, không có danh từ: yours.
#TOEIC|Giới từ hay thi
=By: chậm nhất vào lúc đó. Until: kéo dài đến lúc đó. Within: trong vòng. During: trong suốt một sự kiện.
=Cụm cố định nên thuộc: responsible for, interested in, according to, in charge of, on behalf of.
e:Send it by Friday.|Gửi chậm nhất thứ Sáu.
e:The shop is open until nine.|Cửa hàng mở đến chín giờ.
?Please reply ___ 24 hours.|within|by|until|Trong vòng: within.
?The office will be closed ___ Monday.|until|within|during|Kéo dài đến thứ Hai: until.
?She is in charge ___ the event.|of|for|with|Cụm cố định in charge of.
?Phones must be off ___ the show.|during|while|by|During đi với danh từ, while đi với mệnh đề.
#TOEIC|Bị động trong công việc
=Chủ ngữ nhận hành động thì dùng be + quá khứ phân từ. Sau chỗ trống không có tân ngữ thường là bị động.
=Với khuyết thiếu: must be sent, will be delivered. Đang làm: is being repaired.
e:The order was shipped today.|Đơn hàng đã được gửi hôm nay.
e:All forms must be signed.|Mọi mẫu đơn phải được ký.
?The meeting has been ___ until next week.|postponed|postpone|postponing|Has been + phân từ.
?Lunch will ___ at noon.|be served|serve|serving|Bữa trưa được phục vụ: be served.
?The elevator is being ___.|repaired|repair|repairing|Đang được sửa: is being repaired.
?The company ___ a new store in May.|opened|was opened|is opened|Có tân ngữ a new store nên dùng chủ động.
#TOEIC|Liên từ hay giới từ
=Although, because, while đi với cả câu có chủ ngữ và động từ. Despite, because of, during đi với danh từ.
=However, therefore đứng đầu câu mới, sau đó có dấu phẩy, không nối hai câu bằng dấu phẩy.
e:Because of the rain, we stayed in.|Vì mưa nên chúng tôi ở nhà.
e:Although it rained, we went out.|Dù mưa, chúng tôi vẫn đi.
?___ the delay, we arrived on time.|Despite|Although|Because|Sau chỗ trống là danh từ: despite.
?___ the price is high, many people buy it.|Although|Despite|Because of|Sau chỗ trống là cả câu: although.
?The game was canceled ___ bad weather.|because of|because|although|Bad weather là danh từ.
?He was tired. ___, he finished the report.|However|Although|Despite|Đứng đầu câu mới, có dấu phẩy: however.
#TOEIC|To V và V-ing trong Part 5
=Theo sau bởi to: decide, plan, agree, offer, expect, hope, refuse. Theo sau bởi ing: enjoy, avoid, consider, finish, suggest.
=Sau giới từ luôn là ing. Cẩn thận: look forward to, be used to, be committed to có to là giới từ.
e:They agreed to lower the price.|Họ đồng ý giảm giá.
e:We are committed to improving service.|Chúng tôi cam kết cải thiện dịch vụ.
?The company plans ___ two stores.|to open|opening|open|Plan to + động từ.
?Have you considered ___ jobs?|changing|to change|change|Consider + ing.
?We look forward to ___ you.|meeting|meet|met|Look forward to + ing.
?She left without ___ goodbye.|saying|to say|say|Sau giới từ without dùng ing.
#TOEIC|Tính từ đuôi ing và ed
=Đuôi ing tả thứ gây ra cảm giác. Đuôi ed tả người có cảm giác đó.
=Các cụm hay thi: attached file, detailed report, leading company, limited time, experienced staff.
e:The movie was boring, so I was bored.|Phim chán nên tôi thấy chán.
e:Please see the attached file.|Mời xem tệp đính kèm.
?The results were ___.|disappointing|disappointed|disappoint|Kết quả gây thất vọng: đuôi ing.
?Customers were ___ with the service.|satisfied|satisfying|satisfaction|Người có cảm giác: đuôi ed.
?This offer is for a ___ time only.|limited|limiting|limit|Cụm cố định limited time.
?It is a ___ company in this field.|leading|led|lead|Công ty dẫn đầu: leading company.
#TOEIC|So sánh trong bài thi
=Thấy than thì tìm dạng more hoặc er. Thấy the và in, of, ever thì tìm dạng nhất.
=As + tính từ gốc + as. Nhấn mạnh so sánh hơn bằng much, far, even, không dùng very.
e:This model is far cheaper than that one.|Mẫu này rẻ hơn mẫu kia nhiều.
e:It is the busiest store in the city.|Đó là cửa hàng đông nhất thành phố.
?This route is ___ than the old one.|shorter|shortest|short|Có than nên dùng so sánh hơn.
?It was the ___ meeting of the year.|longest|longer|long|The và of the year: dạng nhất.
?The new office is ___ larger.|much|very|more|Nhấn mạnh so sánh hơn bằng much.
?Our prices are as ___ as theirs.|low|lower|lowest|As + tính từ gốc + as.
#TOEIC|Who, which, whose, where
=Who chỉ người, which chỉ vật, that dùng cho cả hai. Whose chỉ sở hữu, theo sau là danh từ.
=Where dùng khi sau nó là một câu đủ chủ ngữ và động từ. Sau dấu phẩy không dùng that.
e:The man who called is my boss.|Người vừa gọi là sếp tôi.
e:This is the hotel where we stayed.|Đây là khách sạn chúng tôi đã ở.
?The woman ___ car was damaged called us.|whose|who|which|Xe của cô ấy: whose + danh từ.
?We visited a factory ___ makes toys.|which|who|where|Factory là vật và làm chủ ngữ: which.
?Staff ___ work late get a free meal.|who|which|whose|Staff là người: who.
?This is the room ___ the interviews take place.|where|which|who|Sau chỗ trống là câu đầy đủ: where.
#TOEIC|Mệnh lệnh và khuyết thiếu
=Please + động từ gốc. Must, should, can, may + động từ gốc, không có to, không chia.
=Must not là cấm. Do not have to là không cần. Be required to nghĩa giống must.
e:Please turn off your phone.|Vui lòng tắt điện thoại.
e:You don't have to pay now.|Bạn chưa cần trả tiền bây giờ.
?Visitors must ___ at the front desk.|sign in|signing in|to sign in|Must + động từ gốc.
?Please ___ this card with you.|keep|keeping|to keep|Please + động từ gốc.
?Drivers are required ___ a license.|to carry|carry|carrying|Be required to + động từ.
?It's optional, so you ___ attend.|don't have to|must not|must|Không bắt buộc: don't have to.
#TOEIC|Both and, either or, not only but also
=Các cặp đi với nhau: both and, either or, neither nor, not only but also. Thấy một nửa thì tìm nửa kia.
=Hai vế sau cặp từ phải cùng loại: cùng danh từ, cùng động từ hoặc cùng tính từ.
e:You can pay either by card or in cash.|Bạn trả bằng thẻ hoặc tiền mặt đều được.
e:It is both cheap and strong.|Nó vừa rẻ vừa bền.
?Neither the manager ___ the staff knew.|nor|or|and|Neither đi với nor.
?The room is not only clean ___ quiet.|but also|and also|or|Not only đi với but also.
?We need ___ a designer and a writer.|both|either|neither|Có and nên dùng both.
?You can either call or ___ us.|email|emailing|to email|Cùng loại với call: động từ gốc.
#TOEIC|Rút gọn mệnh đề quan hệ
=Who hoặc which + động từ chủ động rút thành ing. Dạng bị động rút thành quá khứ phân từ.
=Gặp danh từ + chỗ trống + phần tả thêm, trong khi câu đã có động từ chính, thì nghĩ đến dạng rút gọn.
e:The man standing there is my uncle.|Người đứng đằng kia là chú tôi.
e:Items bought online can be returned.|Hàng mua trên mạng đổi trả được.
?Anyone ___ to join should sign up.|wishing|wishes|wished|Who wishes rút thành wishing.
?The report ___ yesterday is wrong.|submitted|submitting|submits|Which was submitted rút thành submitted.
?The bridge ___ the two towns is closed.|connecting|connected|connects|Which connects rút thành connecting.
?Goods ___ in transit will be replaced.|damaged|damaging|damage|Hàng bị hỏng: damaged.
#TOEIC|Suggest, require that
=Sau suggest, recommend, request, require, insist + that, động từ giữ nguyên gốc với mọi chủ ngữ.
=Tương tự với: it is essential that, it is important that.
e:We suggest that he arrive early.|Chúng tôi đề nghị anh ấy đến sớm.
e:It is essential that she be there.|Cô ấy nhất thiết phải có mặt.
?The manager requested that he ___ the form.|complete|completes|completed|Sau requested that dùng động từ gốc.
?We recommend that each guest ___ early.|book|books|booking|Động từ gốc, không thêm s.
?It is essential that the door ___ locked.|be|is|was|Dạng gốc của is là be.
#TOEIC|Đảo ngữ trong thư tín
=Should you need nghĩa là if you need. Had we known nghĩa là if we had known. Hay gặp trong thư trang trọng.
=Attached is, enclosed are: tính từ đứng đầu, động từ chia theo danh từ phía sau.
e:Should you have any questions, please call us.|Nếu có thắc mắc, xin gọi chúng tôi.
e:Enclosed is your ticket.|Vé của bạn được gửi kèm.
?___ you need help, press this button.|Should|Had|Would|If you need rút thành Should you need.
?___ we known, we would have waited.|Had|Should|If|If we had known đảo thành Had we known.
?Enclosed ___ two copies of the contract.|are|is|be|Two copies là số nhiều.
#TOEIC|Each, every, few, little
=Each, every, another + danh từ số ít. Many, few, several, both + danh từ số nhiều. Much, little + danh từ không đếm được.
=A few, a little: có một ít. Few, little không có a: gần như không có.
e:Every seat is taken.|Ghế nào cũng có người.
e:Few people know this.|Ít người biết điều này.
?___ applicants had experience, so we kept looking.|Few|Little|Every|Applicants đếm được, nghĩa là gần như không có.
?We have very ___ time left.|little|few|many|Time không đếm được.
?___ employee has a locker.|Each|All|Several|Employee số ít nên dùng each.
?I'd like ___ cup of tea.|another|other|others|Another + danh từ số ít.
#TOEIC|Phân từ mở đầu câu
=Hai vế cùng chủ ngữ có thể rút: chủ động dùng ing, bị động dùng quá khứ phân từ, làm xong trước dùng having + phân từ.
=Chủ ngữ của vế sau phải là người hoặc vật thực hiện phân từ ở đầu câu.
e:Working quickly, she finished by noon.|Làm nhanh nên trưa cô ấy đã xong.
e:Founded in 1990, the firm has 500 staff.|Thành lập năm 1990, công ty có 500 nhân viên.
?___ in 1950, the hotel is still popular.|Built|Building|Builds|Khách sạn được xây: built.
?___ the report, he went home.|Having finished|Finished|To finishing|Làm xong trước: having finished.
?___ to save money, they moved offices.|Hoping|Hoped|Hopes|Họ hy vọng, chủ động: hoping.
#TOEIC|Cặp từ dễ nhầm trong Part 5
=Rise không có tân ngữ, raise có tân ngữ. Lie là nằm, lay là đặt. Affect là động từ, effect thường là danh từ.
=Economic là thuộc kinh tế, economical là tiết kiệm. Personal là cá nhân, personnel là nhân sự.
e:Prices rose last week.|Giá tăng tuần trước.
e:They raised the price.|Họ đã tăng giá.
?The company will ___ salaries.|raise|rise|arise|Có tân ngữ salaries: raise.
?The new rule will ___ all staff.|affect|effect|effective|Cần động từ: affect.
?This small car is very ___.|economical|economic|economy|Tiết kiệm xăng: economical.
?Please contact the ___ department.|personnel|personal|person|Phòng nhân sự: personnel.
#IELTS|Kéo dài câu trả lời
=Công thức cho Speaking Part 1: trả lời thẳng + lý do + một ví dụ hoặc chi tiết. Hai đến ba câu là đủ.
=Từ nối tự nhiên khi nói: because, so, for example, especially, although, which is why.
e:I love cooking because it helps me relax.|Tôi thích nấu ăn vì nó giúp tôi thư giãn.
e:I work late, which is why I rarely watch TV.|Tôi làm muộn, vì vậy hiếm khi xem TV.
?I prefer mornings ___ the air is fresh.|because|so|although|Đưa lý do: because.
?I live near work, ___ I usually walk.|so|because|despite|Đưa kết quả: so.
?I like most sports, ___ swimming.|especially|which is why|although|Nêu thứ thích nhất: especially.
#IELTS|Câu phức với although, while, if
=Bài viết điểm 6 trở lên cần trộn câu đơn với câu phức. Mệnh đề phụ đứng đầu thì có dấu phẩy ngăn cách.
=Đã dùng although thì không thêm but. Đã dùng because thì không thêm so.
e:While some people like cities, others prefer the countryside.|Trong khi có người thích phố, người khác thích quê.
e:Although it is expensive, it saves time.|Dù đắt, nó tiết kiệm thời gian.
?___ cars are convenient, they cause pollution.|Although|Despite|But|Sau chỗ trống là cả câu: although.
?Although the plan is risky, ___ could work.|it|but it|so it|Đã có although thì bỏ but.
?If governments ___ nothing, the problem will grow.|do|will do|would do|Vế if nói tương lai dùng hiện tại đơn.
#IELTS|Mạo từ trong bài viết
=Nói chung chung thì bỏ the và dùng số nhiều hoặc danh từ không đếm được: Children need love.
=Dùng the khi đã xác định: the government, the environment, the internet, the number of, the same.
e:Technology has changed education.|Công nghệ đã thay đổi giáo dục.
e:The technology used here is old.|Công nghệ dùng ở đây đã cũ.
?___ are expensive to raise.|Children|The children|Child|Nói chung về trẻ em: không cần the.
?We must protect ___ environment.|the|an|a|Cụm cố định the environment.
?___ number of tourists rose.|The|A|An|The number of: con số.
?She is ___ honest leader.|an|a|the only of|Honest bắt đầu bằng nguyên âm khi đọc.
#IELTS|Thì khi tả biểu đồ
=Số liệu của năm đã qua: quá khứ đơn. Từ quá khứ đến nay: hiện tại hoàn thành. Dự báo: is predicted to, will.
=Biểu đồ không ghi năm: hiện tại đơn. Hai kiểu câu: Sales rose sharply, hoặc There was a sharp rise in sales.
e:The number rose from 20 to 50.|Con số tăng từ 20 lên 50.
e:Sales are predicted to fall by 2030.|Doanh số được dự báo giảm đến năm 2030.
?In 2010, car use ___ sharply.|increased|increases|has increased|Năm đã qua: quá khứ đơn.
?There was a ___ increase in exports.|steady|steadily|steadiness|Trước danh từ increase cần tính từ.
?The figure fell ___ 40 to 25.|from|between|of|Từ 40 xuống 25: from to.
?The population is predicted ___ by 2050.|to double|doubling|doubled|Is predicted to + động từ.
#IELTS|Danh từ hóa
=Đổi động từ thành danh từ giúp câu viết trang trọng và gọn: people use more energy thành the growing use of energy.
=Cặp hay dùng: grow, growth; reduce, reduction; develop, development; pollute, pollution; lose, loss.
e:The reduction in traffic surprised everyone.|Lượng xe giảm khiến ai cũng bất ngờ.
e:The loss of jobs is a concern.|Việc mất việc làm là điều đáng lo.
?The ___ of cities has caused problems.|growth|grow|growing up|Sau the cần danh từ: growth.
?There has been a ___ in crime.|reduction|reduce|reduced|Sau a cần danh từ.
?The ___ of new roads takes years.|construction|construct|constructive|Sau the, trước of cần danh từ.
#IELTS|Nói có chừng mực
=Giám khảo thích ý kiến cân nhắc. Tránh all, always, never nếu không chắc.
=Dùng may, might, can, tend to, is likely to, in many cases, some people argue that.
e:Exercise may reduce stress.|Tập luyện có thể giảm căng thẳng.
e:Young people tend to use phones more.|Người trẻ có xu hướng dùng điện thoại nhiều hơn.
?Older people tend ___ up early.|to wake|wake|waking|Tend to + động từ.
?Prices are likely ___.|to rise|rising|rise|Be likely to + động từ.
?Which sentence is more careful?|Ads can influence children.|Ads always control children.|All ads are evil.|Can chừng mực hơn always và all.
#IELTS|It is said that, it is believed that
=Khi nêu ý kiến chung mà không nói rõ của ai: It is often argued that, It is widely believed that.
=Cách khác: People are thought to, The plan is expected to.
e:It is widely believed that sleep helps memory.|Nhiều người tin rằng ngủ giúp trí nhớ.
e:The project is expected to create jobs.|Dự án được kỳ vọng tạo việc làm.
?It is often ___ that money brings happiness.|argued|argue|arguing|It is + phân từ + that.
?The new line is expected ___ in May.|to open|opening|open|Is expected to + động từ.
?It is ___ believed that fish is healthy.|widely|wide|width|Tả believed cần trạng từ.
#IELTS|So sánh số liệu trong Task 1
=Khung hữu ích: twice as many as, three times higher than, the same as, compared with, while, whereas.
=So sánh hai thứ cùng loại: The figure for Japan was higher than that for Korea.
e:Women read twice as many books as men.|Phụ nữ đọc số sách gấp đôi nam giới.
e:The figure for tea was lower than that for coffee.|Số liệu của trà thấp hơn cà phê.
?Germany used three ___ as much oil as Spain.|times|time|more|Three times as much as.
?The price was higher than ___ of 2010.|that|this|it|That thay cho the price.
?Rice sales rose, ___ wheat sales fell.|while|despite|during|Đối lập hai câu: while.
#IELTS|Điều kiện hỗn hợp
=Quá khứ khác đi thì hiện tại khác: If + had + phân từ, would + động từ gốc.
=Hiện tại khác đi thì quá khứ khác: If + quá khứ đơn, would have + phân từ.
e:If I had studied law, I would be a lawyer now.|Nếu học luật thì giờ tôi là luật sư.
e:If I were braver, I would have spoken.|Nếu dạn hơn thì tôi đã lên tiếng.
?If they had invested earlier, the city ___ cleaner today.|would be|would have been|will be|Kết quả ở hiện tại: would be.
?If she ___ more careful, she wouldn't have made that mistake.|were|is|has been|Tính cách hiện tại, dùng were.
?If we had left earlier, we ___ there now.|would be|will be|were|Kết quả bây giờ: would be.
#IELTS|Bị động khi tả quy trình
=Task 1 quy trình dùng bị động hiện tại đơn: is picked, are washed, is then heated.
=Nối bước: first, next, after that, once this is done, finally. Tránh lặp then quá nhiều.
e:The beans are roasted for ten minutes.|Hạt được rang trong mười phút.
e:Once dried, the leaves are packed.|Sau khi khô, lá được đóng gói.
?The bottles ___ with hot water.|are washed|wash|washing|Chai được rửa: are washed.
?Next, the mixture is ___ slowly.|heated|heat|heating|Is + phân từ.
?___ this is done, the product is cooled.|Once|During|Despite|Sau khi xong bước này: once.
#IELTS|Câu nhấn mạnh với It is, What
=It is + phần muốn nhấn + that: It is parents who shape children. What + mệnh đề + is: What we need is time.
=Dùng một hoặc hai lần trong bài là đủ, dùng nhiều sẽ gượng.
e:What worries me is the noise.|Điều làm tôi lo là tiếng ồn.
e:It was in 2005 that prices peaked.|Chính năm 2005 giá đạt đỉnh.
?___ people need is clean water.|What|That|Which|What + mệnh đề + is.
?It is teachers ___ make the difference.|who|which|what|Nhấn người: who hoặc that.
?It was in Paris ___ they met.|that|which|what|It was ... that.
#IELTS|Đảo ngữ nhấn mạnh
=Not only, rarely, never, only when đứng đầu câu thì trợ động từ đứng trước chủ ngữ.
=Không có trợ động từ thì thêm do, does, did.
e:Rarely do we see such courage.|Hiếm khi ta thấy lòng can đảm như vậy.
e:Not only is it cheap, but it is also safe.|Nó không chỉ rẻ mà còn an toàn.
?Never ___ I seen such a crowd.|have|did|am|I have seen đảo thành have I seen.
?Not only ___ it save money, but it also saves time.|does|is|has|Động từ thường save cần does.
?Only when prices rise ___ people save energy.|do|are|have|Đảo ở mệnh đề chính: do people save.
#IELTS|Cấu trúc song hành
=Các mục trong một danh sách phải cùng dạng: reading, writing and speaking, không trộn to speak.
=Kiểm lại sau and, or, than, as và hai chấm.
e:The job requires patience, skill and courage.|Việc này cần kiên nhẫn, kỹ năng và can đảm.
e:Walking is healthier than driving.|Đi bộ tốt cho sức khỏe hơn lái xe.
?She enjoys hiking, swimming and ___.|cycling|to cycle|cycle|Cùng dạng ing.
?The city should build parks and ___ taxes.|reduce|reducing|reduces|Cùng động từ gốc với build.
?Learning online is cheaper than ___ to class.|going|to go|go|Cùng dạng ing với learning.
#IELTS|Dấu câu và câu dính nhau
=Không nối hai câu đầy đủ chỉ bằng dấu phẩy. Dùng dấu chấm, hoặc thêm and, but, so, because.
=However đứng đầu câu mới và có dấu phẩy phía sau. Its là của nó, it's là it is.
e:Cars are fast. However, they pollute the air.|Ô tô nhanh. Tuy nhiên chúng gây ô nhiễm.
e:The city changed its bus routes.|Thành phố đổi các tuyến buýt của mình.
?Which one is correct?|It was late, so we left.|It was late, we left.|It was late we left.|Hai câu đầy đủ cần từ nối.
?The company changed ___ name.|its|it's|its'|Của công ty: its.
?Trains are cheap. ___, they are slow.|However|Although|But that|Đầu câu mới, có dấu phẩy: however.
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
#B1|Nuốt âm khi nói nhanh
=Khi nói nhanh, người bản xứ nối và lược âm: want to thành wanna, going to thành gonna, did you nghe như didja, let me nghe như lemme. Nghe quen để hiểu, không bắt buộc phải nói như vậy.
=Âm t giữa hai nguyên âm trong giọng Mỹ nghe gần như d: water, better, city.
s:What are you going to do?|Bạn định làm gì?
s:Did you eat yet?|Bạn ăn chưa?
s:Let me think about it.|Để tôi nghĩ đã.
s:Could you get me some water?|Lấy giúp tôi ít nước được không?
s:I should have told you.|Đáng lẽ tôi nên nói với bạn.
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
  ['B2', 'By next May, she ___ here for ten years.', 'will have worked', 'will work', 'has worked'], ['B2', 'The report ___ yesterday contains an error.', 'submitted', 'submitting', 'was submitted'],
  ['B2', 'If we had left earlier, we ___ the train.', 'would have caught', 'would catch', 'had caught'], ['B2', 'The benefits of the plan ___ the costs.', 'outweigh', 'overcome', 'overlook'],
  ['B2', 'Rarely ___ such a clear answer.', 'do we get', 'we get', 'we do get'],
];

// NGUỒN HỌC TRÊN MẠNG (mở ở trình duyệt)
const LINKS = [
  ['ETS: đề mẫu TOEIC', 'https://www.ets.org/toeic/test-takers/listening-reading/prepare/sample-test.html', 'TOEIC', 'Đề mẫu miễn phí của chính đơn vị ra đề.'],
  ['British Council: IELTS', 'https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests', 'IELTS', 'Đề luyện miễn phí đủ 4 kỹ năng, có đáp án.'],
  ['IDP IELTS', 'https://ielts.idp.com/prepare', 'IELTS', 'Đề luyện, video và mẹo từ đơn vị tổ chức thi.'],
  ['IELTS Simon', 'https://www.ielts-simon.com/', 'IELTS', 'Bài mẫu và mẹo ngắn của một cựu giám khảo.'],
  ['BBC Learning English', 'https://www.bbc.co.uk/learningenglish/', 'Nghe và đọc', 'Video, podcast, bài học theo tin tức, giọng Anh.'],
  ['British Council LearnEnglish', 'https://learnenglish.britishcouncil.org/', 'Đủ kỹ năng', 'Bài nghe, đọc, ngữ pháp chia theo A1 đến C1.'],
  ['LearnEnglish: ngữ pháp C1', 'https://learnenglish.britishcouncil.org/free-resources/grammar/c1', 'Bài giảng khó', 'Ngữ pháp cho người đã khá, miễn phí.'],
  ['LearnEnglish: nghe C1', 'https://learnenglish.britishcouncil.org/free-resources/listening/c1', 'Bài giảng khó', 'Bài nghe cấp C1, miễn phí.'],
  ['LearnEnglish: đọc C1', 'https://learnenglish.britishcouncil.org/free-resources/reading/c1', 'Bài giảng khó', 'Bài đọc cấp C1, miễn phí.'],
  ['Video bài giảng IELTS', 'https://takeielts.britishcouncil.org/prepare/ielts-preparation-materials/videos', 'Bài giảng khó', 'British Council giảng từng phần thi, miễn phí.'],
  ['News in Levels', 'https://www.newsinlevels.com/', 'Đọc', 'Mỗi tin viết lại ở 3 mức độ dễ, vừa, khó.'],
  ['elllo', 'https://elllo.org/', 'Nghe', 'Hội thoại thật với nhiều giọng trên thế giới, có lời.'],
  ['YouGlish', 'https://youglish.com/', 'Phát âm', 'Gõ một từ, nghe người thật nói trong video.'],
  ['Cambridge Dictionary', 'https://dictionary.cambridge.org/', 'Tra từ', 'Từ điển chuẩn, có giọng Anh và Mỹ.'],
  ['VOA Learning English', 'https://learningenglish.voanews.com/', 'Nghe chậm', 'Kho bài nói chậm; bài cũ rất nhiều, bài mới ít cập nhật.'],
  ['Tatoeba', 'https://tatoeba.org/', 'Câu mẫu', 'Kho câu có bản dịch, app đang dùng một phần.'],
];
