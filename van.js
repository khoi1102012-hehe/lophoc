// Bài Văn. Đề đọc hiểu, barem: "Đề thi học kì 1 Văn 9" trên hoatieu.vn; cấu trúc đề: phụ lục công văn 6950 (Hà Nội), 13086 (TP.HCM), 12/2026.
// Câu hỏi mở dùng mo: {de, barem, mau}. Cô chấm theo barem bằng Claude, không có Claude thì hiện đáp án.
const LVT=`Đêm khuya lặng lẽ như tờ,
Nghinh ngang sao mọc mịt mờ sương bay.
Trịnh Hâm khi ấy ra tay,
Vân Tiên bị ngã xô ngay xuống vời.
Trịnh Hâm giả tiếng kêu trời,
Cho người thức dậy lấy lời phui pha.
Trong thuyền ai nấy kêu la,
Đều thương họ Lục xót xa tấm lòng.
Vân Tiên mình lụy giữa dòng,
Giao long dìu đỡ vào trong bãi rày.
Vừa may trời đã sáng ngày,
Ông chài xem thấy vớt ngay lên bờ.
Hối con vầy lửa một giờ,
Ông hơ bụng dạ, mụ hơ mặt mày.
Vân Tiên vừa ấm chơn tay,
Ngẩn ngơ hồn phách như say mới rồi.
Ngỡ thân mình phải nước trôi,
Hay đâu còn hãy đặng ngồi dương gian.
Ngư ông khi ấy hỏi han,
Vân Tiên thưa hết mọi đàng gần xa.
Ngư rằng: “Người ở cùng ta,
Hôm mai hẩm hút với già cho vui”.
Tiên rằng: “Ông lấy chi nuôi,
Thân tôi như thể trái mùi trên cây.
Nay đà trôi nổi đến đây,
Không chi báo đáp mình nầy trơ trơ”.
Ngư rằng: “Lòng lão chẳng mơ,
Dốc lòng nhơn nghĩa há chờ trả ơn?
Nước trong rửa ruột sạch trơn,
Một câu danh lợi chi sờn lòng đây.
Rày doi mai vịnh vui vầy,
Ngày kia hứng gió đêm nầy chơi trăng.
Một mình thong thả làm ăn,
Khoẻ quơ chài kéo; mệt quăng câu dầm.
Nghêu ngao nay chích mai đầm,
Một bầu trời đất vui thầm ai hay.
Kinh luân đã sẵn trong tay,
Thung dung dưới thế vui say trong trời.
Thuyền nan một chiếc ở đời,
Tắm mưa chải gió trong vời Hàn Giang”.`;
const VAN=[
{t:'Đề thi Văn năm nay',segs:[
 ['90 phút, 2 phần: <b>Đọc hiểu</b> và <b>Viết</b>','Chào em! Hôm nay cô trò mình mổ xẻ một đề Văn thật, có barem chấm. Đề chín mươi phút, gồm hai phần: đọc hiểu và viết.'],
 ['Đọc hiểu: <b>5 câu ngắn</b>, bài đọc ngoài sách','Phần đọc hiểu có năm câu hỏi ngắn. Bài đọc lấy ngoài sách giáo khoa, nên em không cần học thuộc, chỉ cần biết cách trả lời.'],
 ['Truyện truyền kì, song thất lục bát, truyện thơ Nôm','Bài đọc thường là truyện truyền kì, thơ song thất lục bát, truyện thơ Nôm, hoặc một bài nghị luận văn học.'],
 ['Viết: <b>1 bài văn</b>, khoảng 400 chữ','Phần viết là một bài văn: bàn về một vấn đề trong đời sống, hoặc phân tích một tác phẩm.'],
 ['Đọc hiểu chiếm <b>5 đến 6 điểm</b>!','Để ý nhé: Hà Nội cho đọc hiểu sáu điểm, Thành phố Hồ Chí Minh năm điểm. Trả lời ngắn mà đủ ý là đã có hơn nửa số điểm rồi.']],
 again:[['5 câu ngắn = 5 đến 6 điểm','Em nhớ một điều thôi: năm câu ngắn đã bằng năm, sáu điểm.'],['Làm đọc hiểu trước, chừng 30 phút','Nên em làm phần này trước, chừng ba mươi phút, trả lời gạch đầu dòng cho rõ.'],['Còn lại 60 phút cho bài văn','Sáu mươi phút còn lại dành cho bài văn.']],check:1},
{t:'Đọc đoạn thơ',segs:[
 ['<i>Lục Vân Tiên</i> — Nguyễn Đình Chiểu','Đề cho một đoạn trong truyện thơ Nôm Lục Vân Tiên của Nguyễn Đình Chiểu. Cô tóm cốt truyện nhé.'],
 ['“Trịnh Hâm khi ấy ra tay,<br>Vân Tiên bị ngã xô ngay xuống vời.”','Đêm khuya, trên thuyền, Trịnh Hâm ra tay đẩy Vân Tiên xuống nước. Vời là khoảng nước rộng ngoài xa.'],
 ['Hâm giả kêu trời để che tội','Đẩy người ta xong, hắn còn giả vờ kêu trời để che giấu. Em thấy hắn gian chưa.'],
 ['“Ông chài xem thấy vớt ngay lên bờ.”','Sáng ra, ông chài, tức là Ngư ông, thấy Vân Tiên liền vớt ngay lên bờ.'],
 ['“Hối con vầy lửa một giờ,<br>Ông hơ bụng dạ, mụ hơ mặt mày.”','Cả nhà xúm vào cứu: con nhóm lửa, ông hơ bụng, bà hơ mặt. Không ai hỏi người này là ai, có trả ơn không.']],
 ask:['Ai đã đẩy Vân Tiên xuống sông?','Cô hỏi nhanh xem em theo kịp không. Ai đã đẩy Vân Tiên xuống sông?'],
 pick:['Ngư ông','Trịnh Hâm','Giao long'],noi:[['ngư ông','ông chài'],['trịnh hâm'],['giao long']],ok:1,hint:'Em nhìn dòng đầu cô chép: ai là người ra tay?',sol:'Trịnh Hâm đẩy Vân Tiên. Giao long dìu chàng vào bãi, còn Ngư ông cứu sống chàng.'},
{t:'Câu 1: kể về sự việc gì?',segs:[
 ['Công thức: <b>Ai + bị gì + được ai làm gì</b>','Câu một của đề, nửa điểm: đoạn trích kể về sự việc gì? Loại câu này chỉ cần một câu văn, theo công thức: ai, bị gì, được ai làm gì.'],
 ['Đừng kể lại cả đoạn!','Nhiều bạn kể dài cả nửa trang mà cũng chỉ được nửa điểm thôi. Một câu là đủ.']],
 ask:['Đoạn trích kể về sự việc gì?','Giờ em nói hoặc viết một câu trả lời cho cô nhé.'],
 mo:{barem:'0,5 điểm. Đủ ý: Lục Vân Tiên gặp nạn (bị Trịnh Hâm đẩy xuống sông) và được gia đình Ngư ông cứu. Có cả "gặp nạn" và "được Ngư ông cứu" là đủ điểm, không bắt buộc nhắc Trịnh Hâm.'},
 hint:'Nhân vật chính là Vân Tiên. Chàng bị gì? Rồi ai cứu?',sol:'Lục Vân Tiên bị Trịnh Hâm đẩy xuống sông và được gia đình Ngư ông cứu sống.'},
{t:'Câu 2: bẫy chữ “một”',segs:[
 ['Dẫn trực tiếp = <b>nguyên văn</b>, trong ngoặc kép “ ”','Câu hai hỏi về cách dẫn trực tiếp. Nghĩa là chép nguyên văn lời nhân vật, đặt trong dấu ngoặc kép.'],
 ['Ngư rằng: “Người ở cùng ta,<br>Hôm mai hẩm hút với già cho vui”.','Ví dụ đây: trước có chữ Ngư rằng và dấu hai chấm, sau là lời nói trong ngoặc kép.'],
 ['Cả đoạn có <b>3</b> lời dẫn như vậy','Cả đoạn có ba lời dẫn trực tiếp: Ngư ông nói, Vân Tiên đáp, rồi Ngư ông nói tiếp.'],
 ['Đề: “Xác định <b>một</b> phần dẫn theo cách trực tiếp”','Nhưng em đọc thật kỹ đề: xác định một phần dẫn.']],
 ask:['Em nên chép mấy phần dẫn?','Đề viết là xác định một phần dẫn. Vậy em nên chép mấy phần vào bài?'],
 pick:['Đúng 1 phần','Chép 2 phần cho chắc','Chép cả 3 phần'],noi:[['một phần','đúng một phần','một'],['hai phần'],['cả ba phần','ba phần']],ok:0,hint:'Đọc lại chữ cô tô vàng trong đề.',sol:'Chỉ chép 1 phần. Barem của đề này ghi rõ: chép từ 2 phần trở lên thì không có điểm.'},
{t:'Câu 3: quan niệm sống',segs:[
 ['“Lòng lão chẳng mơ,<br>Dốc lòng nhơn nghĩa há chờ trả ơn?”','Câu ba, một điểm: hai câu thơ này cho thấy Ngư ông quan niệm sống như thế nào?'],
 ['“chẳng mơ”: không mong gì','Em bám từng chữ nhé. Chẳng mơ, là ông không mong cầu điều gì.'],
 ['“há chờ trả ơn?”: câu hỏi mà như khẳng định','Há chờ trả ơn, là câu hỏi tu từ. Hỏi vậy nhưng ý là: đâu có chờ ai trả ơn.'],
 ['1 điểm thường là <b>2 ý</b>','Mẹo: câu một điểm thường cần hai ý. Một ý về điều ông không cần, một ý về lý do ông cứu người.']],
 ask:['Ngư ông quan niệm sống thế nào?','Em trả lời bằng lời của em nhé. Ông không cần điều gì, và ông cứu người vì sao?'],
 mo:{barem:'1,0 điểm, 2 ý, mỗi ý 0,5: (1) không ham danh lợi, không cần đền đáp công ơn; (2) cứu người vì nhân nghĩa, đạo lí làm người, thấy người hoạn nạn thì giúp. Diễn đạt khác mà đúng ý vẫn đủ điểm.'},
 hint:'Ý một nhìn chữ "há chờ trả ơn". Ý hai nhìn chữ "nhơn nghĩa".',sol:'(1) Ngư ông không ham danh lợi, không cần ai trả ơn. (2) Ông cứu người vì lòng nhân nghĩa, vì đạo lí làm người.'},
{t:'Câu 4: vì sao ông chọn nghề chài?',segs:[
 ['“Kinh luân đã sẵn trong tay,<br>Thung dung dưới thế vui say trong trời.”','Câu bốn, một điểm. Kinh luân nghĩa bóng là tài sắp đặt, trị nước. Ông có tài, sao lại đi chài lưới?'],
 ['Barem: đủ <b>3 ý → 1 điểm</b>; 2 ý → 0,75; 1 ý → 0,25','Em nhìn cách chấm này. Ba ý thì trọn một điểm, mà chỉ một ý thì còn có không phẩy hai lăm thôi.'],
 ['Câu hỏi “Tại sao?” → gạch <b>3 đầu dòng</b>','Nên gặp câu hỏi tại sao, em cứ gạch ba đầu dòng, mỗi dòng một lý do.'],
 ['Tìm ý ngay trong thơ: “danh lợi chi sờn”, “hứng gió”, “chơi trăng”','Ý nằm sẵn trong thơ: danh lợi chi sờn lòng đây, ngày kia hứng gió, đêm nầy chơi trăng, một mình thong thả làm ăn.']],
 ask:['Nêu 3 lý do Ngư ông chọn nghề chài lưới','Em thử nêu ba lý do nhé. Nghĩ ra được ý nào thì nói ý đó, cô ghép cùng em.'],
 mo:{barem:'1,0 điểm cho từ 3 ý; 2 ý 0,75; 1 ý 0,25. Các ý chấp nhận: không màng danh lợi, tránh xa thói xấu và bất công ngoài xã hội; yêu cuộc sống giản dị, hoà hợp thiên nhiên; muốn tâm hồn tự do, bình yên, thanh thản; muốn giữ phẩm chất tốt đẹp, nhân nghĩa. Ý khác hợp lí, có căn cứ trong thơ cũng nhận. Mới được 1 hoặc 2 ý thì là gan_dung: khen ý đã có và gợi ý còn thiếu bằng một chữ trong thơ. Cộng dồn các ý em đã nói ở lượt trước.'},
 hint:'Ba hướng: ông nghĩ gì về danh lợi, ông thích cảnh gì, trong lòng ông thấy thế nào.',sol:'(1) Không màng danh lợi, tránh xa cái xấu, bất công. (2) Yêu cuộc sống giản dị, gần thiên nhiên. (3) Muốn tâm hồn tự do, thanh thản.'},
{t:'Câu 5: thông điệp',segs:[
 ['Thông điệp = điều tác giả <b>khuyên</b> mình','Câu năm: tác giả muốn gửi thông điệp gì? Thông điệp là lời khuyên rút ra cho người đọc.'],
 ['Mẫu: “Hãy…”, “Đừng…”, “Hãy tin rằng…”','Cô có ba mẫu câu: hãy làm gì, đừng làm gì, và hãy tin rằng. Ba mẫu là ba ý, lại đủ một điểm.'],
 ['Ngư ông → hãy… &nbsp; Trịnh Hâm → đừng…','Em nhìn hai nhân vật trái ngược nhau. Từ Ngư ông rút ra điều nên làm, từ Trịnh Hâm rút ra điều không nên.']],
 ask:['Nêu thông điệp của đoạn trích','Giờ em thử nói các thông điệp em rút ra. Càng gắn với chuyện của em càng hay.'],
 mo:{barem:'1,0 điểm cho từ 3 thông điệp; 2 thông điệp 0,75; 1 thông điệp 0,25. Ví dụ: sống yêu thương, giúp người hoạn nạn; giúp mà không tính toán, không chờ trả ơn; đừng ích kỉ, đố kị, hãm hại người khác; tin rằng ở hiền gặp lành; sống thanh cao, không chạy theo danh lợi. Câu mở, ý hợp lí và gắn với đoạn trích đều nhận. Mới 1 hoặc 2 ý là gan_dung. Cộng dồn các ý ở lượt trước.'},
 hint:'Ngư ông đã làm gì cho người lạ? Còn Trịnh Hâm vì sao đáng ghét?',sol:'(1) Hãy giúp người gặp nạn mà không tính toán. (2) Đừng đố kị, hãm hại người khác. (3) Hãy tin người tốt sẽ gặp điều tốt.'},
{t:'Bài văn: dàn ý 5 bước',segs:[
 ['Đề: <b>giải pháp giải quyết xung đột</b> của học sinh ở trường','Sang phần viết. Đề này hỏi: làm sao để giải quyết xung đột giữa học sinh trong trường?'],
 ['1. <b>Là gì</b>: cãi nhau, giận, nói xấu, đánh nhau','Một, nói nó là gì: mâu thuẫn, bất đồng giữa các bạn, từ giận nhau tới đánh nhau.'],
 ['2. <b>Vì sao</b>: hiểu lầm, khác tính, mạng xã hội','Hai, vì sao có: hiểu lầm, khác tính nhau, hoặc lời qua tiếng lại trên mạng.'],
 ['3. <b>Hại gì</b>: buồn, sợ đi học, mất bạn','Ba, hại gì: người trong cuộc buồn, sợ đến trường, mất bạn, học sút.'],
 ['4. <b>Làm sao</b>: 2 đến 3 giải pháp ← quan trọng nhất','Bốn, làm sao để giải quyết. Đây là phần đề hỏi, nên viết kỹ nhất, hai đến ba giải pháp.'],
 ['5. <b>Có người nói khác</b> → mình đáp lại','Năm, nêu một ý kiến trái ngược rồi đáp lại. Ví dụ có bạn nói cứ kệ rồi tự hết. Em đồng ý không, vì sao?'],
 ['Thêm Mở bài và Kết bài là xong','Thêm mở bài ở đầu, kết bài ở cuối, vậy là em có cả bộ khung.']],
 again:[['Là gì → Vì sao → Hại gì → Làm sao → Nói khác','Em nhớ năm câu hỏi: là gì, vì sao, hại gì, làm sao, và có ai nói khác không.'],['Đề đổi sang “nghiện điện thoại” vẫn dùng được','Khung này đề nào cũng dùng được. Ví dụ đề về nghiện điện thoại: nó là gì, vì sao nghiện, hại gì, làm sao bỏ.'],['Mỗi câu hỏi = một đoạn văn','Mỗi câu hỏi em viết thành một đoạn là đủ dài.']],check:1},
{t:'Viết thử: một giải pháp',segs:[
 ['Giải pháp hay = <b>Ai</b> làm + <b>làm thế nào</b> + <b>vì sao</b> hiệu quả','Giải pháp mà viết cần nâng cao ý thức thì chung chung quá. Em trả lời đủ ba câu: ai làm, làm thế nào, và vì sao có ích.'],
 ['Chung chung: “Cần nâng cao ý thức.”','Câu này đề nào cũng chép vào được, nên người chấm không thấy thuyết phục.'],
 ['Cụ thể: “Khi giận, em đợi bình tĩnh rồi hẹn bạn nói riêng…”','Còn câu này thấy rõ người thật việc thật: khi giận, em đợi bình tĩnh rồi hẹn bạn ra nói riêng.']],
 ask:['Viết 2 đến 4 câu về <b>một</b> giải pháp','Đến lượt em. Chọn một giải pháp, viết hai đến bốn câu, bằng chuyện có thật ở lớp em càng tốt.'],
 mo:{barem:'Đạt (dung) khi có một giải pháp cho xung đột học sinh, nói được ai làm và làm thế nào, và có lí do hoặc tác dụng; khoảng 2 câu trở lên. Thiếu một trong các phần đó là gan_dung, chỉ đúng phần còn thiếu. Nhận xét cụ thể: khen một chỗ hay, sửa một lỗi chính tả hoặc câu lủng củng nếu có (em gõ), không viết hộ cả đoạn.'},
 hint:'Em nhớ lần gần nhất em hoặc bạn em giận nhau. Lúc đó làm gì thì hết giận?',sol:'Khi mâu thuẫn, hai bạn nên đợi bình tĩnh rồi hẹn gặp riêng để nói rõ điều làm mình buồn. Nói riêng thì không ai bị mất mặt, hiểu lầm được gỡ sớm. Nếu vẫn căng, hãy nhờ thầy cô chủ nhiệm ngồi cùng.'},
{t:'Viết thử: mở bài',segs:[
 ['Mở bài 3 câu: <b>Dẫn → Vấn đề → Cần giải pháp</b>','Cuối cùng là mở bài, chỉ ba câu thôi. Câu một dẫn vào, câu hai nêu vấn đề, câu ba nói cần giải pháp.'],
 ['Dẫn: một cảnh em từng thấy ở lớp','Câu dẫn em đừng chép văn mẫu. Kể một cảnh em từng thấy: hai bạn thân bỗng không nhìn mặt nhau chẳng hạn.'],
 ['Nhớ có chữ của đề: <b>xung đột, học sinh, giải pháp</b>','Và phải có chữ của đề: xung đột, học sinh, giải pháp, để người chấm thấy em hiểu đúng đề.']],
 ask:['Viết mở bài, khoảng 3 câu','Em viết thử mở bài của em nhé. Chưa hay cũng không sao, cô sửa cùng.'],
 mo:{barem:'Đạt (dung) khi có câu dẫn, nêu rõ vấn đề xung đột giữa học sinh, và cho thấy bài sẽ bàn cách giải quyết. Thiếu một phần là gan_dung. Khen chỗ viết bằng trải nghiệm thật. Chỉ ra một lỗi chính tả hoặc diễn đạt nếu có (em gõ). Không viết hộ cả mở bài.'},
 hint:'Câu một: em từng thấy… Câu hai: xung đột giữa học sinh… Câu ba: vậy làm sao để…',sol:'Ở lớp em từng có hai bạn thân giận nhau cả tháng chỉ vì một tin nhắn. Xung đột giữa học sinh là chuyện khó tránh trong trường học. Vì thế, chúng ta cần những giải pháp để gỡ mâu thuẫn trước khi nó làm tổn thương nhau.'}
];
LESSONS.push({id:'van-de-thi',mon:'Ngữ văn',name:'Văn: mổ đề thi Lục Vân Tiên',key:'van1',steps:VAN,nguon:LVT,tacgia:'Trích Lục Vân Tiên, Nguyễn Đình Chiểu',chu:[['vời','khoảng nước rộng ngoài xa'],['phui pha','nói lấp liếm cho nhẹ chuyện'],['lụy','ở đây là bị hại'],['giao long','rồng nước'],['vầy lửa','nhóm lửa'],['hẩm hút','ăn uống đạm bạc'],['trái mùi','trái chín nẫu, sắp rụng'],['chích','cái hồ, cái đầm'],['kinh luân','tài sắp đặt, trị nước']],topic:'đọc hiểu truyện thơ Nôm và nghị luận về một vấn đề cần giải quyết',end:['Đếm điểm để biết cần mấy ý','Đề bảo một thì chép một','Là gì, vì sao, hại gì, làm sao, nói khác','Giải pháp: ai, làm thế nào, vì sao']});
