// Dữ liệu mẫu. Lời thoại, mốc giây và câu hỏi lấy từ tập 03 đã dựng.
const EPS=[
{n:'03',t:"What's your name?",vi:'Hai Jim, một cái tên',lv:'A1',d:'1:19',g:"Hỏi tên và giới thiệu: What's your name?",f:'a/tap-03.mp4',p:'a/p3.jpg',full:true},
{n:'01',t:'One stick for everyone',vi:'Một cái que cho cả nhà vệ sinh',lv:'B1',d:'1:08',g:"used to và didn't use to",f:'a/tap-01.mp4',p:'a/p1.jpg'},
{n:'02',t:'The bicycle was faster',vi:'Xe đạp đuổi kịp ô tô',lv:'A2',d:'1:22',g:'So sánh hơn: faster than',f:'a/tap-02.mp4',p:'a/p2.jpg'}];
const SUBS=[[.37,3.3,'Ohio... 1979.','Ohio, năm 1979.'],[3.94,5.6,'A true story!','Chuyện có thật!'],[6.58,7.3,'Hello!','Xin chào!'],[7.59,8.9,"My name's Techie.",'Mình tên là Techie.'],[9.2,10.6,"What's your name?",'Bạn tên là gì?'],[10.85,11.5,'Hi!','Chào bạn!'],[11.78,12.8,"I'm Jim.",'Mình là Jim.'],[13.17,15,'Nice to meet you, Jim.','Rất vui được gặp bạn, Jim.'],[15.2,16.4,'You too.','Mình cũng vậy.'],[17.29,18.1,'Hello!','Xin chào!'],[18.35,19.6,"What's your name?",'Bạn tên là gì?'],[19.9,21.3,"My name's Jim.",'Mình tên là Jim.'],[22.1,22.9,'Jim?','Jim á?'],[23.47,24.8,'How are you?','Bạn khỏe không?'],[25.05,26.6,"I'm fine, thanks.",'Mình khỏe, cảm ơn.'],[26.88,27.7,'And you?','Còn bạn?'],[28.3,29.6,"I'm...",'Mình...'],[30.26,31.3,'OK.','Ổn.'],[32.28,34.8,'This is my dog... Toy.','Đây là chó của mình, Toy.'],[35.4,38,'This is my dog... Toy.','Đây là chó của mình, Toy.'],[38.78,39.9,'No!','Không!'],[40.37,42,"What's your name?",'Bạn tên là gì?'],[42.98,44.6,"My name's Jim!",'Mình tên là Jim!'],[47.37,49.4,'Oh! Jim...','Ồ! Jim...'],[49.88,51.8,'This is Jim.','Đây là Jim.'],[52.07,53.5,'Nice to meet you, Jim.','Rất vui được gặp bạn, Jim.'],[53.73,55.3,'You too, Jim!','Mình cũng vậy, Jim!'],[56.15,57.6,'Quick question!','Đố nhanh!'],[68.8,72.4,'Goodbye, Jim. Goodbye, Jim.','Tạm biệt Jim. Tạm biệt Jim.'],[73,74.3,'See you soon!','Hẹn sớm gặp lại!'],[75.44,76.3,'And you?','Còn bạn?'],[76.74,78.4,"What's your name?",'Bạn tên là gì?']];
const STOP=63.5; // phim tập 03 dừng ở đây để luyện nói, xong chạy tiếp tới hết
const CHAPS=[['0:00','Từ đầu',0],['0:55','Câu đố trong phim',55.7],['1:04','Đoạn cuối: chuyện thật',63.8]];
const SAY=[{vi:'Hỏi tên người bạn mới',en:"What's your name?",au:'a/cau-1.mp3',sc:86,w:[["What's",1],['your',0],['name?',1]],tip:'Đọc rõ "your", đừng đọc thành "you".'},
{vi:'Giới thiệu Jim với người khác',en:'This is Jim.',au:'a/cau-2.mp3',sc:92,w:[['This',0],['is',1],['Jim.',1]],tip:'Đặt đầu lưỡi giữa hai răng khi đọc "This".'}];
const QUIZ=[{q:"Hello! ____ name's Techie.",o:['I','My','You'],a:1,why:'Trước danh từ "name" dùng "my", nghĩa là "của mình".'},
{cloze:true,q:'Điền I, my, you, your. Mỗi từ dùng một lần.',bank:['I','My','you','your'],a:['your','My','you','I'],lines:[["Techie: What's ",0,' name?'],['Jim: ',1," name's Jim."],['Techie: Nice to meet ',2,', Jim. How are you?'],['Jim: ',3,"'m fine, thanks."]],why:'"Your" và "my" đứng trước "name". "You" đứng sau "meet". "I" đi với "\'m".'},
{q:'Techie: Nice to meet you, Jim.\nJim: ____',o:["I'm fine, thanks.",'Goodbye.','You too.'],a:2,why:'"You too" nghĩa là "Mình cũng rất vui được gặp bạn".'},
{q:'Techie giới thiệu Jim áo cam với Jim áo xanh: "Jim, ____ Jim."',o:['this is',"my name's","I'm"],a:0,why:'Giới thiệu người khác dùng "This is...".'}];
// Ghi chú cho từng màn. k: 'g' chuyển từ bản mẫu cũ, 'p' đề xuất mới
const A='LMS_APP_V1.2.2.fig',V2='Bản mẫu điện thoại trong repo fsel-shorts-v2';
const SCR=[
['Lối vào','home','Trang chủ','p','Thêm một hàng "Shorts cho bạn" ngay dưới bài đang học.','Ảnh Trang chủ của app; '+A+', trang Home',['Hàng Shorts xếp theo trình độ của khóa đang học.']],
['Lối vào','lesson','Trong bài học','p','Mở đúng video của bài từ danh sách nội dung bài học.',A+', khung Lesson',['Mỗi bài có tối đa một video Shorts, dùng chung mã nội dung với mục Shorts.']],
['Khám phá','feed','Lướt video','g','Vuốt dọc để đổi video, bấm để mở tập.',V2+': màn khám phá',['Bản cũ chỉ có một tập thật và hai tranh. Bản này dùng ba tập đã dựng.','Không thêm mục Shorts vào thanh dưới, vì thanh đã đủ năm mục.']],
['Xem phim','cover','Bìa tập','g','Cho biết học gì, trình độ, độ dài. Có thể vào thẳng luyện nói hoặc câu hỏi.',V2+': bìa tập',[]],
['Xem phim','play','Đang xem','g','Xem phim, tua 5 giây, thích, lưu, chia sẻ.',V2+': màn phim; '+A+', khung Video lesson',['Bạn chốt 30/12: phim dừng để làm 1–2 bài nói, xong chạy nốt đoạn cuối rồi mới hết. Hết phim thì sang câu hỏi.','Điểm dừng tập 03 là 1:03, sau câu đố và trước phần chuyện thật. Vạch trắng trên thanh thời gian là điểm dừng.','Tập 03 đã có chữ Anh và Việt trong bong bóng thoại, nên phụ đề của app mặc định tắt.']],
['Xem phim','cc','Chọn phụ đề','g','Tắt, tiếng Anh hoặc tiếng Việt.',A+', khung Chọn phụ đề',['Mẫu app có bảy ngôn ngữ, ở đây giữ ba lựa chọn như bản cũ.']],
['Xem phim','chap','Chọn đoạn','g','Nhảy tới một đoạn phim, luyện nói hoặc câu hỏi.',V2+': Story chapters; bảng kéo theo '+A+', khung Cài đặt',[]],
['Xem phim','share','Chia sẻ','g','Tải video, sao chép tên tập hoặc mở ứng dụng khác.',V2+': Share story',['Ba nút chỉ mô phỏng. Có cho tải video hay không cần bạn quyết.']],
['Luyện nói','speak','Câu cần nói','g','Nghe mẫu rồi bấm micro.',A+', khung Short answer, FSEL mode',['Bỏ qua được, phim vẫn chạy tiếp đoạn cuối. Lượt bỏ qua ghi là "Chưa luyện".']],
['Luyện nói','perm','Xin quyền micro','g','Giải thích lý do trước khi hệ điều hành hỏi.',V2+': Allow microphone access; hộp thoại theo '+A,['Ghi âm trong wireframe là mô phỏng, không mở micro thật.']],
['Luyện nói','rec','Đang ghi âm','g','Sóng âm, thời gian, xóa hoặc dừng.',A+', khung Short answer lúc ghi âm',['Tối đa 12 giây, tự dừng, giữ như bản cũ.']],
['Luyện nói','wait','Đang chấm','g','Chờ kết quả chấm.',A+', khung Đợi AI load',[]],
['Luyện nói','res','Kết quả nói','g','Điểm phát âm, từ cần sửa, kiểm tra nội dung câu.',V2+': màn kết quả nói',['Điểm là số mẫu. Từ cần sửa có gạch chân, không chỉ dựa vào màu.','Dịch vụ chấm nói cần Tech xác nhận.']],
['Luyện nói','type','Gõ câu thay ghi âm','g','Dành cho lúc không tiện nói. So khớp câu chữ.',V2+': Type instead',['Lượt gõ không có điểm phát âm.']],
['Câu hỏi','quiz','Câu hỏi','g','Bốn câu, chấm ngay từng câu.',A+', khung Multiple choice, FSEL mode',['Dùng câu 1, 2, 3, 5 trong bộ quiz tập 03 bạn đã duyệt. Câu 4 (xếp thứ tự) chưa đưa vào vì bản cũ có bốn câu.']],
['Câu hỏi','right','Trả lời đúng','g','Báo đúng kèm giải thích.',V2+': phản hồi quiz',[]],
['Câu hỏi','wrong','Trả lời sai','g','Chỉ ra câu đúng và lý do.',V2+': phản hồi quiz',[]],
['Câu hỏi','gap','Điền từ','g','Chạm từ để điền, chạm ô để bỏ ra.','Ảnh Bài tập điền từ của app; câu 2 bộ quiz tập 03',[]],
['Kết quả','sum','Tổng kết','g','Số câu đúng, lượt nói, rồi mời học tiếp.',A+', khung Thống kê; ảnh Kết quả của app',['Mẫu app có phần thưởng coin. Ở đây chưa thêm vì bản cũ không có.']],
['Kết quả','more','Bài nối tiếp','g','Đổi tên nhân vật, giữ mẫu câu.',V2+': Lesson 1A',['Bản cũ ghi đây là mô phỏng, chưa lưu vào LMS.']],
['Trạng thái','load','Đang tải','p','Khung chờ khi video chưa về.','FSEL System Design 2025, Loading indicators',[]],
['Trạng thái','net','Mất mạng','p','Báo lỗi và cho thử lại.','FSEL System Design 2025, Empty states',['Giữ vị trí đang xem khi có mạng lại.']],
['Trạng thái','none','Chưa có video','p','Trình độ này chưa có tập nào.','FSEL System Design 2025, Empty states',[]],
['Trạng thái','deny','Từ chối micro','p','Hướng dẫn bật lại, hoặc gõ câu.','Hộp thoại theo '+A,[]],
['Trạng thái','soon','Chưa có bài luyện','p','Tập 01 và 02 mới có phim, chưa có luyện nói và câu hỏi trong app.','FSEL System Design 2025, Empty states',['Cách xử lý này để bạn thấy tập chưa đủ bài. Có thể chọn chỉ đăng tập đã đủ.']]
].map(([g,id,n,k,why,src,asm],i)=>({g,id,n,k,why,src,asm,no:'WF-SCR-'+String(i+1).padStart(3,'0')}));
const ASK=['Lối vào Shorts: chỉ ở Trang chủ và trong bài học, hay thêm hẳn một mục ở thanh dưới?','Làm xong một tập có thưởng coin và tính chuỗi học tập không?','Có cho học viên tải video về máy không?'];
