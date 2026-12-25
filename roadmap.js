// LỘ TRÌNH 104 TUẦN: năm đầu giao tiếp (4 chặng), năm sau TOEIC rồi IELTS (4 chặng). "#": cấp độ|tên chặng|số từ cần có|cột mốc cuối chặng. Dòng thường: chủ đề tuần|làm được gì sau tuần|bài nền (mã bài, cách nhau bằng ;).
// bai-moi.py cũng đọc file này để biết chủ đề của bài mỗi ngày.
const ROADMAP_TEXT = `
#A1|Chặng 1: Nền tảng|500|Tự giới thiệu, hỏi đáp chuyện hằng ngày, gọi món, hỏi đường bằng câu ngắn.
Giới thiệu bản thân|Nói tên, quê, công việc và hỏi lại người khác|v:Chào hỏi và bản thân;t:Làm quen;g:Động từ to be
Gia đình và bạn bè|Kể về người thân trong 5 câu|v:Gia đình và bạn bè;g:This, that, my, your;s:Âm cuối: đừng nuốt
Một ngày của tôi|Kể thói quen từ sáng đến tối|v:Động từ mỗi ngày 1;g:Hiện tại đơn
Giờ giấc và lịch hẹn|Hỏi giờ, hẹn ngày, nói lịch trong tuần|v:Thời gian;v:Số đếm và đơn vị;g:Giới từ in, on, at;s:Đuôi s, es
Hỏi thăm và tả đơn giản|Mở đầu câu chuyện và đáp lại lời hỏi thăm|v:Tính từ cơ bản;t:Hỏi thăm nhau;g:Câu hỏi What, Where, When, How
Ăn uống|Gọi đồ ăn, đồ uống và nói món mình thích|v:Đồ ăn thức uống;t:Gọi đồ uống;g:Đếm được và không đếm được
Nhà cửa|Tả nơi mình ở và chỉ đồ đạc ở đâu|v:Nhà cửa;g:There is, there are;g:Mạo từ a, an, the
Đang làm gì đó|Nói việc đang diễn ra và nhờ người khác chờ|v:Động từ mỗi ngày 2;g:Hiện tại tiếp diễn
Thời tiết và cuối tuần|Tán gẫu về thời tiết và dự định cuối tuần|v:Thời tiết;s:TH trong think và this
Đi lại|Hỏi đường, đi xe, nói mất bao lâu|v:Đi lại;t:Hỏi đường
Mua sắm|Hỏi giá, hỏi cỡ, nói màu mình muốn|v:Quần áo và mua sắm;s:I ngắn và I dài
Sức khỏe và lúc nghe không kịp|Nói mình mệt chỗ nào, xin người khác nói lại|v:Cơ thể và sức khỏe;t:Khi nghe không kịp
Chuyện hôm qua|Kể lại một ngày đã qua trong 6 câu|g:Quá khứ đơn;s:Đuôi ed
#A2|Chặng 2: Giao tiếp cơ bản|1100|Trò chuyện 5 phút về chuyện quen thuộc, tự xoay xở khi đi du lịch và mua bán.
Cảm xúc|Nói mình đang thấy thế nào và vì sao|v:Cảm xúc;g:Tính từ và trạng từ;s:S và SH
Rủ rê và giải trí|Rủ bạn đi chơi, nhận lời, từ chối khéo|v:Giải trí;t:Rủ đi chơi;g:Tương lai: will và be going to
Tả người và so sánh|Tả tính cách, so sánh hai người hoặc hai món đồ|v:Tính cách;g:So sánh hơn và nhất
Đi ăn quán|Đặt bàn, hỏi món, góp ý, thanh toán|v:Nấu ăn và quán xá;t:Ở nhà hàng;s:L và R
Thành phố của tôi|Giới thiệu nơi mình sống cho người mới đến|v:Thành phố và chỉ đường;s:A trong cat và E trong bed
Du lịch|Nhận phòng, hỏi thông tin, xử lý chuyện nhỏ|v:Du lịch;t:Ở khách sạn
Thể thao và đi khám|Nói về luyện tập, đi khám, đưa lời khuyên|v:Thể thao;t:Đi khám;g:Can, could, should, must, have to
Điện thoại và mạng xã hội|Nói về app, video, thói quen lên mạng|v:Công nghệ và mạng;g:To V hay V-ing
Ở văn phòng|Nghe điện thoại, nhờ đồng nghiệp, báo bận|v:Văn phòng;t:Gọi điện thoại;s:CH, J và âm TR
Tiền bạc và trả giá|Nói chuyện chi tiêu, thử đồ, trả giá|v:Tiền bạc;t:Đi mua quần áo;g:Câu điều kiện loại 1
Bán hàng online|Trả lời khách hỏi hàng, giao hàng, đổi trả|v:Mua bán online;v:Khách hàng;t:Khách hỏi đơn hàng
Những điều đã trải qua|Kể mình đã từng thử, từng đến đâu|v:Cụm động từ 1;g:Hiện tại hoàn thành;s:Cụm phụ âm đầu
Học tập và đặt câu hỏi|Hỏi nối tiếp để giữ cuộc trò chuyện không tắt|v:Học tập;g:Quá khứ tiếp diễn;g:Đặt câu hỏi tự nhiên;s:Trọng âm từ
#B1|Chặng 3: Nói tự tin|1700|Kể chuyện, nêu ý kiến và giải thích lý do, trao đổi công việc đơn giản không cần chuẩn bị trước.
Tán gẫu như bạn bè|Dùng câu cửa miệng, đáp lại tự nhiên|v:Khẩu ngữ đời thường;s:Nối âm
Kể chuyện có đầu có đuôi|Kể một chuyện 2 phút, có mở, có cao trào|v:Từ nối;t:Kể chuyện đã qua
Ngày xưa và bây giờ|So sánh thói quen cũ và mới|g:Used to, be used to, get used to
Nêu ý kiến|Đồng ý, phản đối nhẹ và đưa lý do|v:Nêu ý kiến;t:Nêu ý kiến và phản đối nhẹ
Các mối quan hệ|Nói chuyện yêu đương, bạn bè, mâu thuẫn|v:Các mối quan hệ;g:Mệnh đề quan hệ
An ủi và động viên|Lắng nghe, an ủi, khuyên bạn bè|v:Sức khỏe tinh thần;t:An ủi và động viên
Phim, nhạc, sách|Khen chê một bộ phim và giới thiệu cho bạn|g:Too, enough, so, such
Nói gọn mà tự nhiên|Dùng đúng cặp từ hay đi với nhau|v:Từ đi cặp với make, do, have, take;s:Nhịp câu và từ yếu
Công việc của tôi|Tả công việc, điểm thích và chưa thích|v:Công việc và sự nghiệp;g:Hiện tại hoàn thành tiếp diễn
Họp và email|Góp ý trong họp, viết email ngắn rõ ý|v:Họp và email;t:Trong cuộc họp
Phỏng vấn|Trả lời 6 câu phỏng vấn hay gặp|t:Phỏng vấn xin việc
Vận hành và khiếu nại|Giải thích sự cố, xin lỗi, đưa cách xử lý|v:Vận hành gian hàng;t:Xử lý khiếu nại
Tổng kết chặng 3|Nói liền 3 phút về một chủ đề tự chọn|s:Ngữ điệu
#B1|Chặng 4: Giao tiếp ổn|2200|Trò chuyện 15 phút với người nước ngoài về nhiều chủ đề, hiểu ý chính khi họ nói tốc độ bình thường.
Nếu như|Nói chuyện giả định, ước mơ|g:Câu điều kiện loại 2
Tin tức quanh ta|Tóm tắt một tin và nói mình nghĩ gì|v:Tin tức và xã hội;g:Câu bị động
Kể lại lời người khác|Thuật lại một cuộc nói chuyện|v:Cụm động từ 2;g:Câu tường thuật
Môi trường sống|Bàn về rác, không khí, thói quen xanh|v:Môi trường
Quảng cáo và thuyết phục|Giới thiệu một món đồ sao cho người ta muốn mua|v:Tiếp thị
Thành ngữ hay gặp|Hiểu và dùng 10 thành ngữ đúng lúc|v:Thành ngữ thông dụng
Du lịch tự túc|Xử lý lỡ chuyến, mất đồ, đổi vé|v:Trục trặc khi đi xa;t:Lỡ chuyến bay
Tranh luận vui|Bảo vệ ý mình mà vẫn thân thiện|t:Tranh luận vui;g:Đoán chuyện với must, might, can't
Nghe người bản xứ nói nhanh|Bắt ý chính khi họ nuốt âm, nói tắt|s:Nuốt âm khi nói nhanh
Văn hóa các nước|Hỏi và kể về phong tục, tránh hiểu lầm|v:Văn hóa và phong tục;t:Nói chuyện về phong tục
Nói trước nhiều người|Trình bày 3 phút có mở đầu và kết|v:Thuyết trình;t:Mở đầu bài nói
Trò chuyện dài hơi|Giữ câu chuyện 15 phút với người mới quen|t:Trò chuyện dài hơi
Một năm nhìn lại|Kể hành trình học và đặt mục tiêu mới|t:Một năm nhìn lại;g:Câu điều kiện loại 3
#B1|Chặng 5: Nền tảng TOEIC|2700|Quen cả 7 phần của đề, làm chắc câu dễ và vừa. Đích gợi ý: TOEIC 450 đến 600.
Hợp đồng và cấu trúc đề|Hiểu bài thi có gì và đọc được hợp đồng đơn giản|v:Hợp đồng;g:Nhận diện từ loại;e:Làm quen đề TOEIC và Part 1
Tuyển dụng|Đọc tin tuyển người, nghe bắt từ để hỏi|v:Tuyển dụng;g:Hòa hợp chủ ngữ và động từ;e:Hỏi đáp với từ để hỏi
Đào tạo nhân viên|Theo kịp hội thoại ngắn ở văn phòng|v:Đào tạo nhân viên;g:Thì và dấu hiệu thời gian;e:Hội thoại ở văn phòng
Văn phòng và thiết bị|Nghe tin nhắn thoại, bắt đúng việc cần làm|v:Văn phòng và thiết bị;g:Đại từ trong bài thi;e:Bài nói ngắn: tin nhắn thoại
Đặt hàng và giao nhận|Đoán từ loại trong 20 giây|v:Đặt hàng và giao nhận;g:Giới từ hay thi;e:Điền câu: nhìn vị trí đoán từ loại
Hóa đơn và thanh toán|Điền đoạn văn đúng mạch|v:Hóa đơn và thanh toán;g:Bị động trong công việc;e:Điền đoạn văn: đọc câu trước câu sau
Hội nghị và sự kiện|Đọc email công việc, tìm đúng chi tiết|v:Hội nghị và sự kiện;g:Liên từ hay giới từ;e:Đọc email công việc
Đi công tác|Hiểu câu đáp vòng, không trả lời thẳng|v:Đi công tác;g:To V và V-ing trong Part 5;e:Câu hỏi có hay không và câu đáp vòng
Khách sạn và thuê xe|Nghe chuyện mua hàng, đổi trả|v:Khách sạn và thuê xe;g:Tính từ đuôi ing và ed;e:Hội thoại mua hàng và dịch vụ
Nhà hàng và tiệc|Đọc quảng cáo, thấy cả điều kiện chữ nhỏ|v:Nhà hàng và tiệc;g:So sánh trong bài thi;e:Đọc quảng cáo và bảng thông báo
Bảo hành và chăm sóc khách|Nghe thông báo sân bay, nhà ga|v:Bảo hành và chăm sóc khách;g:Who, which, whose, where;e:Thông báo ở sân bay và nhà ga
Thông báo nơi công cộng|Làm Part 5 trộn nhiều dạng|v:Thông báo nơi công cộng;g:Mệnh lệnh và khuyết thiếu;e:Tổng hợp Part 5: ngữ pháp trộn
Ngân hàng và đề mini|Làm liền một đề mini 15 câu|v:Ngân hàng;g:Both and, either or, not only but also;e:Đề mini số 1
#B2|Chặng 6: Bứt phá TOEIC|3200|Hiểu câu đáp vòng, đọc bài nhiều văn bản, giữ được tốc độ. Đích gợi ý: TOEIC 600 đến 800.
Kế toán và ngân sách|Đáp câu kể và câu hỏi đuôi|v:Kế toán và ngân sách;g:Rút gọn mệnh đề quan hệ;e:Câu kể và câu hỏi đuôi
Nghiên cứu thị trường|Hiểu ý sau câu nói|v:Nghiên cứu thị trường;e:Hiểu ý người nói
Phát triển sản phẩm|Ghép thông tin từ hai văn bản|v:Phát triển sản phẩm;g:Suggest, require that;e:Đọc hai văn bản liên quan
Kiểm soát chất lượng|Chọn từ đúng ngữ cảnh|v:Kiểm soát chất lượng;e:Part 5 nâng cao: từ vựng theo ngữ cảnh
Họp ban giám đốc|Nghe bài nói dài hơn, đoán việc tiếp theo|v:Họp ban giám đốc;g:Đảo ngữ trong thư tín;e:Bài nói trong tour và cuộc họp
Thuê nhà và mặt bằng|Đọc và hoàn thành thư xin lỗi khách|v:Thuê nhà và mặt bằng;e:Part 6 với thư xin lỗi khách
Đầu tư và báo cáo tài chính|Đọc tin nhắn nhóm, hiểu ý người viết|v:Đầu tư và báo cáo tài chính;g:Each, every, few, little;e:Đọc tin nhắn nhóm
Thuế và bảo hiểm|Tránh bẫy âm giống nhau|v:Thuế và bảo hiểm;e:Bẫy âm giống nhau
Lương thưởng và thăng tiến|Nghe rồi tra bảng|v:Lương thưởng và thăng tiến;g:Phân từ mở đầu câu;e:Hội thoại có con số và bảng
Y tế và nha khoa|Đọc bài báo, trả lời câu suy luận|v:Y tế và nha khoa;e:Đọc bài báo ngắn
Bảo tàng, phim, sân khấu|Làm Part 5 với tốc độ 15 giây một câu|v:Bảo tàng, phim, sân khấu;g:Cặp từ dễ nhầm trong Part 5;e:Part 5 tốc độ cao
Báo chí và truyền thông|Đọc bài ba văn bản|v:Báo chí và truyền thông;e:Đọc ba văn bản liên quan
Sản xuất và đề mini|Làm đề mini mức 700 trở lên|v:Sản xuất và an toàn;e:Đề mini số 2
#B2|Chặng 7: Nền tảng IELTS|3700|Biết hết dạng bài 4 kỹ năng, viết được bài 4 đoạn, nói 2 phút theo thẻ. Đích gợi ý: IELTS 4.5 đến 5.5.
Nơi chốn và quê hương|Trả lời Speaking Part 1 trọn ý|v:Nơi chốn và nhà ở;g:Kéo dài câu trả lời;e:Speaking Part 1: quê và công việc
Giáo dục|Phân biệt True, False và Not Given|v:Giáo dục;g:Câu phức với although, while, if;e:Reading: True, False, Not Given
Công việc và lối sống|Nghe và điền phiếu thông tin|v:Công việc và lối sống;g:Mạo từ trong bài viết;e:Listening Part 1: điền phiếu
Mô tả tăng giảm|Viết Task 1 về số liệu theo năm|v:Mô tả tăng giảm;g:Thì khi tả biểu đồ;e:Writing Task 1: tả số liệu theo thời gian
Người gây ấn tượng|Nói 2 phút về một người|v:Tả người gây ấn tượng;e:Speaking Part 2: tả một người
Công nghệ|Chọn tiêu đề đúng cho từng đoạn|v:Công nghệ và đời sống;g:Danh từ hóa;e:Reading: chọn tiêu đề cho đoạn
Khí hậu|Viết bài nêu ý kiến 4 đoạn|v:Biến đổi khí hậu;e:Writing Task 2: đồng ý hay không
Sức khỏe cộng đồng|Nghe bài giới thiệu, định vị trên bản đồ|v:Sức khỏe cộng đồng;g:Nói có chừng mực;e:Listening Part 2: bài nói có chỉ đường
Đô thị và giao thông|Nêu ý kiến có lý do, ví dụ và mặt khác|v:Đô thị và giao thông;g:It is said that, it is believed that;e:Speaking Part 3: nêu ý kiến có lý do
Du lịch và di sản|Điền tóm tắt bằng từ trong bài|v:Du lịch và di sản;e:Reading: điền từ vào tóm tắt;e:Listening: nối thông tin
So sánh số liệu|Viết Task 1 so sánh các nhóm|v:So sánh số liệu;g:So sánh số liệu trong Task 1;e:Writing Task 1: so sánh các nhóm
Gia đình và xã hội|Viết bài bàn hai quan điểm|v:Gia đình và xã hội;e:Writing Task 2: bàn hai quan điểm;e:Reading: trả lời ngắn và nối ý kiến
Truyền thông và đề mini|Làm đề mini đủ 4 kỹ năng|v:Truyền thông và quảng cáo;e:Đề mini IELTS số 1
#B2|Chặng 8: IELTS điểm cao|4200|Lập luận chặt, dùng cấu trúc đa dạng, giữ nhịp cả bài thi. Đích gợi ý: IELTS 6.0 đến 7.0.
Nghệ thuật|Kể chuyện cuốn hút trong 2 phút|v:Nghệ thuật và sáng tạo;e:Speaking Part 2: đồ vật và trải nghiệm
Khoa học|Nhận ra ý kiến tác giả|v:Khoa học và nghiên cứu;g:Điều kiện hỗn hợp;e:Reading: Yes, No, Not Given
Đời sống đại học|Theo kịp thảo luận nhiều người|v:Đời sống đại học;e:Listening Part 3: thảo luận bài tập
Quy trình|Viết Task 1 tả quy trình|v:Mô tả quy trình;g:Bị động khi tả quy trình;e:Writing Task 1: tả quy trình
Tội phạm và pháp luật|Viết bài nguyên nhân và giải pháp|v:Tội phạm và pháp luật;e:Writing Task 2: nguyên nhân và giải pháp
Động vật và hệ sinh thái|Tìm thông tin nằm ở đoạn nào|v:Động vật và hệ sinh thái;g:Câu nhấn mạnh với It is, What;e:Reading: thông tin nằm ở đoạn nào
Toàn cầu hóa|Nói về chủ đề trừu tượng|v:Toàn cầu hóa;e:Speaking Part 3: chủ đề trừu tượng;e:Listening: chọn hai đáp án
Ngôn ngữ và trí nhớ|Nghe bài giảng, điền ghi chú|v:Ngôn ngữ và trí nhớ;g:Đảo ngữ nhấn mạnh;e:Listening Part 4: bài giảng
Bản đồ xưa và nay|Viết Task 1 tả thay đổi trên bản đồ|v:Bản đồ và sự thay đổi;e:Writing Task 1: bản đồ thay đổi;e:Listening: điền sơ đồ các bước
Chính phủ và chi tiêu công|Cân lợi và hại, chọn rõ một bên|v:Chính phủ và chi tiêu công;g:Cấu trúc song hành;e:Writing Task 2: lợi và hại
Vũ trụ và năng lượng|Hiểu ngụ ý và mục đích của tác giả|v:Vũ trụ và năng lượng;e:Reading: chọn đáp án và đoán ý tác giả
Nối ý như người viết giỏi|Thi thử trọn phần Speaking|v:Từ nối học thuật;g:Dấu câu và câu dính nhau;e:Thi thử trọn phần Speaking
Tổng duyệt IELTS|Làm đề mini mức 6.0 đến 7.0|v:Cụm từ ghi điểm cao;e:Đề mini IELTS số 2
`;
