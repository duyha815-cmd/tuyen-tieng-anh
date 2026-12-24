// LỘ TRÌNH 52 TUẦN. "#": cấp độ|tên chặng|số từ cần có|cột mốc cuối chặng. Dòng thường: chủ đề tuần|làm được gì sau tuần|bài nền (mã bài, cách nhau bằng ;).
// bai-moi.py cũng đọc file này để biết chủ đề của bài mỗi ngày.
const ROADMAP_TEXT = `
#A1|Chặng 1: Nền tảng|500|Tự giới thiệu, hỏi đáp chuyện hằng ngày, gọi món, hỏi đường bằng câu ngắn.
Giới thiệu bản thân|Nói tên, quê, công việc và hỏi lại người khác|v:Chào hỏi và bản thân;t:Làm quen;g:Động từ to be
Gia đình và bạn bè|Kể về người thân trong 5 câu|v:Gia đình và bạn bè;s:Âm cuối: đừng nuốt
Một ngày của tôi|Kể thói quen từ sáng đến tối|v:Động từ mỗi ngày 1;g:Hiện tại đơn
Giờ giấc và lịch hẹn|Hỏi giờ, hẹn ngày, nói lịch trong tuần|v:Thời gian;g:Giới từ in, on, at;s:Đuôi s, es
Hỏi thăm và tả đơn giản|Mở đầu câu chuyện và đáp lại lời hỏi thăm|v:Tính từ cơ bản;t:Hỏi thăm nhau
Ăn uống|Gọi đồ ăn, đồ uống và nói món mình thích|v:Đồ ăn thức uống;t:Gọi đồ uống;g:Đếm được và không đếm được
Nhà cửa|Tả nơi mình ở và chỉ đồ đạc ở đâu|v:Nhà cửa;g:Mạo từ a, an, the
Đang làm gì đó|Nói việc đang diễn ra và nhờ người khác chờ|v:Động từ mỗi ngày 2;g:Hiện tại tiếp diễn
Thời tiết và cuối tuần|Tán gẫu về thời tiết và dự định cuối tuần|v:Thời tiết;s:TH trong think và this
Đi lại|Hỏi đường, đi xe, nói mất bao lâu|v:Đi lại;t:Hỏi đường
Mua sắm|Hỏi giá, hỏi cỡ, nói màu mình muốn|v:Quần áo và mua sắm;s:I ngắn và I dài
Sức khỏe và lúc nghe không kịp|Nói mình mệt chỗ nào, xin người khác nói lại|v:Cơ thể và sức khỏe;t:Khi nghe không kịp
Chuyện hôm qua|Kể lại một ngày đã qua trong 6 câu|g:Quá khứ đơn;s:Đuôi ed
#A2|Chặng 2: Giao tiếp cơ bản|1100|Trò chuyện 5 phút về chuyện quen thuộc, tự xoay xở khi đi du lịch và mua bán.
Cảm xúc|Nói mình đang thấy thế nào và vì sao|v:Cảm xúc;s:S và SH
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
Du lịch tự túc|Xử lý lỡ chuyến, mất đồ, đổi vé|
Tranh luận vui|Bảo vệ ý mình mà vẫn thân thiện|
Nghe người bản xứ nói nhanh|Bắt ý chính khi họ nuốt âm, nói tắt|
Văn hóa các nước|Hỏi và kể về phong tục, tránh hiểu lầm|
Nói trước nhiều người|Trình bày 3 phút có mở đầu và kết|
Trò chuyện dài hơi|Giữ câu chuyện 15 phút với người mới quen|
Một năm nhìn lại|Kể hành trình học và đặt mục tiêu mới|
`;
