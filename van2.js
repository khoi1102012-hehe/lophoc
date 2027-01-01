// Đề chung cuối kì 1 Văn 9, Sở GD&ĐT Hà Nội 2026-2027. Ý đáp án tham khảo Loigiaihay, không phải barem của Sở; cách chia điểm nhỏ là ước lượng.
// Bài thơ còn bản quyền nên chỉ trích vài dòng và dẫn link tới bài đầy đủ.
const HBT=`(Chỉ là trích vài dòng, không phải cả bài)
“Mẹ trỏ con đây là quê mẹ
Đây chợ Hồng, chợ Thị làng ta
Chốn này giếng nước gốc đa
Bốn mùa rợp bóng mái nhà ngày xưa”
…
“Ngày nay gò bãi tan tành”
“Mẹ trỏ con đây là sông chảy”
“Còn trơ lô cốt thép gai”
“Đường làng thít chặt dây mìn”
“Nhìn mênh mông làng xưa tan nát”
…
“Chiều tà nước mắt gạt ngang
Mẹ cười mẹ nắm đôi bàn tay con”
“Nối tay cha mẹ tay con trưởng thành.”`;
const UOC='Điểm chia nhỏ là ước lượng, nói "khoảng". Cộng dồn các ý em đã nói ở lượt trước. ';
const VAN2=[
{t:'Đọc đề và bài thơ',segs:[
 ['Đề Hà Nội: Đọc hiểu <b>6đ</b>, Viết <b>4đ</b>, 90 phút','Chào em! Hôm nay mình làm đề chung cuối kì một của Hà Nội. Đọc hiểu sáu điểm, viết bốn điểm, làm trong chín mươi phút.'],
 ['<i>Hoà bình trở về quê mẹ</i> — Trần Huyền Trân, 1954','Bài đọc là bài thơ Hoà bình trở về quê mẹ của Trần Huyền Trân, viết năm một chín năm tư, khi vừa hết chiến tranh.'],
 ['Bấm <b>“Xem bài thơ”</b> ở dưới để đọc','Em bấm nút Xem bài thơ ở dưới, mở đường dẫn rồi đọc hết bài một lượt. Đọc xong thì học tiếp với cô.'],
 ['Mẹ dắt con về quê, <b>chỉ</b> từng cảnh','Chuyện trong bài rất dễ: mẹ dắt con về quê của mẹ, vừa đi vừa chỉ từng cảnh. Trỏ nghĩa là chỉ.'],
 ['Xưa đẹp → nay tan nát → xây lại','Quê ngày xưa đẹp, giờ bị tàn phá, nhưng mẹ tin con sẽ cùng xây lại. Nhớ ba chặng này là em nắm được cả bài.']],
 again:[['Xưa: giếng nước, gốc đa, mái nhà','Ngày xưa có giếng nước, gốc đa, mái nhà rợp bóng.'],['Nay: lô cốt, thép gai, dây mìn','Bây giờ còn trơ lô cốt, thép gai, dây mìn.'],['Mai sau: con lớn, xây lại quê','Sau này con lớn lên, nối tay cha mẹ xây lại quê.']],check:1},
{t:'Câu 1: thể thơ (0,5đ)',segs:[
 ['Gặp câu thể thơ → <b>đếm chữ từng dòng</b>','Câu một hỏi thể thơ. Em đừng đoán, cứ đếm số chữ từng dòng.'],
 ['“Mẹ trỏ con đây là quê mẹ” → 7<br>“Đây chợ Hồng, chợ Thị làng ta” → 7','Dòng một bảy chữ. Dòng hai cũng bảy chữ.'],
 ['“Chốn này giếng nước gốc đa” → 6<br>“Bốn mùa rợp bóng mái nhà ngày xưa” → 8','Dòng ba sáu chữ, dòng bốn tám chữ.'],
 ['Song = hai, thất = bảy, lục = sáu, bát = tám','Mẹo nhớ nghĩa: song là hai, thất là bảy, lục là sáu, bát là tám.']],
 ask:['7 – 7 – 6 – 8 là thể thơ gì?','Bảy, bảy, sáu, tám. Vậy đây là thể thơ gì?'],
 pick:['Lục bát','Song thất lục bát','Thơ tự do'],noi:[['lục bát'],['song thất lục bát','song thất'],['tự do','thơ tự do']],ok:1,hint:'Hai dòng bảy chữ đi trước, rồi mới tới sáu và tám.',sol:'Song thất lục bát: hai dòng 7 chữ rồi tới một dòng 6 và một dòng 8.'},
{t:'Câu 2: bốn chi tiết (1đ)',segs:[
 ['Đề: “Nêu <b>bốn</b> chi tiết gợi ra khung cảnh chiến tranh”','Câu hai, một điểm: nêu bốn chi tiết gợi ra khung cảnh chiến tranh trong lời người mẹ.'],
 ['Đề nói bốn → viết <b>đủ 4 gạch đầu dòng</b>','Đề nói bốn thì em gạch đúng bốn đầu dòng, mỗi dòng một chi tiết.'],
 ['<b>Chép từ bài thơ</b>, để trong ngoặc kép','Chép chữ trong bài thơ ra, để trong ngoặc kép, không cần giải thích dài.'],
 ['Mẫu: “lô cốt thép gai”','Cô làm mẫu một cái: còn trơ lô cốt thép gai. Em tìm thêm ba cái nữa.']],
 ask:['Tìm thêm 3 chi tiết chiến tranh','Em mở bài thơ ra, tìm cho cô ba chi tiết nữa nhé.'],
 mo:{barem:UOC+'Cô đã cho sẵn "lô cốt thép gai"; em cần thêm 3 chi tiết khác, mỗi chi tiết khoảng 0,25. Chấp nhận: gò bãi tan tành; chỉ thấy cát bồi; mười năm giặc quét; mười năm chiến dịch; du kích mọc lên từ ruộng đồng; đường làng thít chặt dây mìn; nổ tung xe giặc; làng xưa tan nát. Nói gần đúng chữ vẫn nhận nhưng nhắc khi viết phải chép đúng chữ. Cảnh yên bình (giếng nước, gốc đa, mái nhà) là sai. Đủ 3 là dung, được 1 hoặc 2 là gan_dung.'},
 hint:'Nhìn các chữ: gò bãi, dây mìn, làng xưa. Mỗi chỗ đó bị làm sao?',sol:'“gò bãi tan tành”, “lô cốt thép gai”, “thít chặt dây mìn”, “làng xưa tan nát”.'},
{t:'Câu 3: điệp ngữ “đây” (1,5đ)',segs:[
 ['Điệp ngữ = <b>lặp lại có chủ ý</b>','Câu ba, một điểm rưỡi: phân tích tác dụng của điệp ngữ đây. Điệp ngữ là lặp lại một từ có chủ ý.'],
 ['Bước 1. <b>Lặp ở đâu?</b> “đây là quê mẹ”, “Đây chợ Hồng”, “đây là sông chảy”','Câu tác dụng nào cũng làm ba bước. Bước một, chỉ ra lặp ở đâu: đây là quê mẹ, đây chợ Hồng, đây là sông chảy.'],
 ['Bước 2. <b>Nghe thế nào?</b> nhịp thơ, giọng thơ','Bước hai, đọc lên nghe thế nào: nhịp thơ, giọng thơ ra sao.'],
 ['Bước 3. <b>Nói lên gì?</b> nhấn mạnh gì, tình cảm gì','Bước ba, nó nhấn mạnh điều gì và cho thấy tình cảm gì của mẹ.']],
 ask:['Chữ “đây” lặp lại có tác dụng gì?','Bước một cô làm rồi. Em thử nói bước hai và bước ba nhé.'],
 mo:{barem:UOC+'Bước 1 (chỉ ra chỗ lặp) cô đã làm mẫu, không bắt em nhắc. Cần 2 ý: (a) nhịp điệu, giọng tha thiết, hoặc như lời mẹ vừa đi vừa chỉ cho con, cảnh hiện ra gần gũi trước mắt; (b) nhấn mạnh cảnh quê thân thuộc, hoặc tình yêu quê, nỗi xót xa của mẹ. Đủ cả (a) và (b) là dung, một ý là gan_dung.'},
 hint:'Em tưởng tượng mẹ vừa đi vừa chỉ tay: đây này con, đây này con. Nghe thân thương hay lạnh lùng? Mẹ yêu điều gì?',sol:'Chữ “đây” lặp lại làm giọng thơ tha thiết, như mẹ vừa đi vừa chỉ cho con. Nó nhấn mạnh những cảnh quê thân thuộc, cho thấy mẹ rất yêu quê và xót xa khi quê bị tàn phá.'},
{t:'Câu 4: tình cảm và mong muốn (1,5đ)',segs:[
 ['Đề hỏi 2 thứ: <b>tình cảm</b> VÀ <b>mong muốn</b>','Câu bốn hỏi tình cảm và mong muốn của người mẹ ở khổ cuối. Có chữ và, tức là hai phần. Nhiều bạn quên mất một phần.'],
 ['“Chiều tà nước mắt gạt ngang<br>Mẹ cười mẹ nắm đôi bàn tay con”','Tình cảm nằm ở đây. Mẹ vừa khóc vừa cười, lại nắm tay con. Em nghĩ xem vì sao khóc, vì sao cười.'],
 ['“Nối tay cha mẹ tay con trưởng thành.”','Còn mong muốn nằm ở dòng cuối: nối tay cha mẹ, tay con trưởng thành.']],
 ask:['Mẹ có tình cảm gì? Mẹ mong gì?','Em trả lời cả hai phần cho cô: mẹ thấy thế nào, và mẹ mong điều gì?'],
 mo:{barem:UOC+'2 phần: (1) tình cảm: xót xa trước cảnh quê tan hoang nhưng vẫn mạnh mẽ, lạc quan, yêu thương và tin con; (2) mong muốn: con trưởng thành, cùng xây dựng lại quê hương, đất nước, tiếp nối cha mẹ. Đủ 2 phần là dung; thiếu một phần là gan_dung, hỏi đúng phần thiếu.'},
 hint:'Nước mắt là vì quê ra sao? Nắm tay con là mong con sau này làm gì?',sol:'Tình cảm: mẹ xót xa vì quê bị tàn phá, nhưng vẫn mạnh mẽ, yêu và tin con. Mong muốn: con lớn lên, nối tiếp cha mẹ xây dựng lại quê hương, đất nước.'},
{t:'Câu 5: viết 5-7 dòng (1,5đ)',segs:[
 ['<b>Một</b> hình ảnh yên bình hôm nay + <b>vì sao</b> quý','Câu năm: ghi lại một hình ảnh yên bình hôm nay làm em xúc động, và nói vì sao nó có ý nghĩa. Viết năm đến bảy dòng.'],
 ['1–2 dòng: tả hình ảnh <b>thật</b> em thấy','Một, hai dòng đầu, tả một cảnh em thấy thật: bữa cơm cả nhà, sân trường giờ ra chơi, gì cũng được.'],
 ['3–4 dòng: vì sao em quý nó','Ba, bốn dòng sau nói vì sao em quý. Phần này quan trọng, đừng viết qua loa.'],
 ['1 dòng: nhớ tới <b>hoà bình</b>, biết ơn','Dòng cuối nối về hoà bình: nhờ người đi trước hi sinh, hôm nay mình mới có cảnh ấy.']],
 ask:['Viết 5-7 dòng của em','Đến lượt em. Chọn cảnh của chính em nhé, đừng chép mẫu.'],
 mo:{barem:UOC+'Cần: một hình ảnh cụ thể trong cuộc sống yên bình; lí do nó có ý nghĩa với em; có liên hệ hoà bình, biết ơn hoặc trân trọng. Đủ cả ba là dung, thiếu một phần là gan_dung. Ngắn quá thì nhắc đề cần 5-7 dòng. Khen chi tiết thật, sửa một lỗi chính tả hoặc diễn đạt nếu có (em gõ). Không viết hộ.'},
 hint:'Sáng nay hoặc tối qua, lúc nào em thấy bình yên nhất? Có ai ở đó?',sol:'Gợi ý: bữa cơm tối cả nhà cười nói → vì được ở bên nhau, không phải lo sợ → thời chiến nhiều nhà không có được → em biết ơn và sẽ giữ gìn.'},
{t:'Viết: khung bài 400 chữ (4đ)',segs:[
 ['Đề: giải pháp để học sinh <b>chủ động giải quyết vấn đề</b>','Sang bài văn bốn điểm, khoảng bốn trăm chữ: nêu giải pháp để học sinh chủ động giải quyết vấn đề trong học tập và sinh hoạt.'],
 ['1. <b>Là gì</b>: tự tìm cách gỡ khó, không ngồi chờ','Một, là gì: gặp khó thì tự tìm cách gỡ, không ngồi chờ người khác.'],
 ['2. <b>Vì sao</b> nhiều bạn chưa chủ động','Hai, vì sao nhiều bạn chưa chủ động: quen được làm hộ, gặp bài khó là chép lời giải.'],
 ['3. <b>Lợi, hại</b>: tự tin hay lúng túng','Ba, lợi và hại: chủ động thì tự tin, còn thụ động thì gặp chuyện là lúng túng.'],
 ['4. <b>Làm sao</b>: 2–3 giải pháp ← viết dài nhất','Bốn, làm sao. Đây là điều đề hỏi, nên viết dài nhất, hai đến ba giải pháp.'],
 ['5. <b>Nói khác</b>: chủ động ≠ không cần ai','Năm, có người nghĩ chủ động là không cần ai giúp. Không phải: vẫn hỏi, nhưng nghĩ trước rồi mới hỏi.'],
 ['400 chữ ≈ mở 50, thân 300, kết 50','Chia chữ nhé: mở bài chừng năm mươi, thân bài ba trăm, kết bài năm mươi.']],
 again:[['Là gì → Vì sao → Lợi hại → Làm sao → Nói khác','Em nhớ năm câu hỏi: là gì, vì sao, lợi hại, làm sao, nói khác.'],['Ví dụ: xe tuột xích','Ví dụ xe em tuột xích. Đứng chờ bố là thụ động. Tự thử lắp lại, không được mới gọi, là chủ động.'],['Mỗi câu hỏi = một đoạn ngắn','Mỗi câu hỏi viết một đoạn ngắn, riêng làm sao thì viết dài hơn.']],check:1},
{t:'Viết thử: một giải pháp',segs:[
 ['<b>Ai</b> làm + <b>làm thế nào</b> + <b>vì sao</b> có ích','Một giải pháp hay có ba phần: ai làm, làm thế nào, và vì sao có ích.'],
 ['Chung chung: “Cần chủ động hơn.”','Viết cần chủ động hơn thì chưa phải giải pháp, vì không ai biết phải làm gì.'],
 ['Gợi ý: tự nghĩ trước khi hỏi · lập thời gian biểu · tự lo việc nhà','Em chọn một hướng: tự nghĩ trước khi hỏi, lập thời gian biểu, hay tự lo việc của mình ở nhà.']],
 ask:['Viết 2 đến 4 câu về <b>một</b> giải pháp','Em viết hai đến bốn câu về một giải pháp nhé. Lấy chuyện của chính em càng tốt.'],
 mo:{barem:'Đạt (dung) khi có một giải pháp giúp học sinh chủ động giải quyết vấn đề, nói được ai làm, làm thế nào, và có lí do hoặc tác dụng; khoảng 2 câu trở lên. Thiếu một phần là gan_dung, chỉ đúng phần thiếu. Khen một chỗ hay, sửa một lỗi chính tả hoặc diễn đạt nếu có (em gõ). Không viết hộ cả đoạn.'},
 hint:'Lần gần nhất em gặp bài khó, em làm gì đầu tiên? Lần sau nên làm gì?',sol:'Khi gặp bài khó, học sinh nên tự nghĩ khoảng mười phút, đánh dấu chỗ vướng rồi mới hỏi thầy cô. Làm vậy, mình biết rõ mình hổng ở đâu và nhớ bài lâu hơn.'},
{t:'Viết thử: mở bài',segs:[
 ['Mở bài: <b>Dẫn → Vấn đề → Cần giải pháp</b>','Cuối cùng là mở bài ba câu: dẫn vào, nêu vấn đề, rồi nói cần giải pháp.'],
 ['Nhớ có chữ của đề: <b>chủ động, giải quyết vấn đề, học sinh</b>','Nhớ dùng chữ của đề: chủ động, giải quyết vấn đề, học sinh.']],
 ask:['Viết mở bài, khoảng 3 câu','Em viết thử mở bài của em nhé. Chưa hay cũng không sao, cô sửa cùng.'],
 mo:{barem:'Đạt (dung) khi có câu dẫn, nêu rõ vấn đề học sinh cần chủ động giải quyết vấn đề, và cho thấy bài sẽ bàn giải pháp. Thiếu một phần là gan_dung. Chỉ ra một lỗi chính tả hoặc diễn đạt nếu có (em gõ). Không viết hộ cả mở bài.'},
 hint:'Câu một: em từng thấy… Câu hai: học sinh cần chủ động… Câu ba: vậy làm sao để…',sol:'Có lần gặp bài khó, em mở ngay lời giải ra chép, đến lúc kiểm tra thì không làm được. Học sinh chúng em rất cần chủ động giải quyết vấn đề của mình. Vậy làm thế nào để rèn được điều đó?'}
];
LESSONS.push({id:'van-ha-noi',mon:'Ngữ văn',name:'Văn: đề cuối kì 1 Hà Nội',key:'vanhn1',steps:VAN2,nguon:HBT,trich:HBT.split('\n…')[0]+'\n…',nutvb:'Xem bài thơ',link:'https://loigiaihay.com/hoc-online/de-thi/12930-de-kiem-tra-cuoi-hoc-ki-1-ngu-van-9-so-gddt-ha-noi-2026-2027',tacgia:'Trích Hoà bình trở về quê mẹ, Trần Huyền Trân',chu:[['trỏ','chỉ'],['lô cốt','công sự xây kiên cố để phòng thủ'],['thít chặt','siết chặt'],['gò bãi','chỗ đất cao và bãi đất']],topic:'đọc hiểu thơ song thất lục bát và nghị luận về sự chủ động của học sinh',end:['Thể thơ: đếm chữ từng dòng','Đề nói bốn thì gạch đủ bốn','Tác dụng: ở đâu, nghe thế nào, nói lên gì','Hỏi hai thứ thì trả lời hai phần','Giải pháp: ai, làm thế nào, vì sao']});
