// Nội dung bài. Mỗi đoạn là [chữ trên bảng, lời cô đọc]. Mỗi phần kết thúc bằng check (hiểu chưa), pick (chọn) hoặc xy (điền).
const sys=(a,b)=>`<span class="sys"><span>${a}</span><span>${b}</span></span>`;
const LESSON=[
{t:'Bài toán mua bút',segs:[
 ['2 bút + 1 vở = 11 nghìn','Chào em! Cô bắt đầu bằng chuyện đi mua đồ nhé. Hai cái bút và một quyển vở hết mười một nghìn.'],
 ['1 bút + 1 vở = 7 nghìn','Một cái bút và một quyển vở thì hết bảy nghìn.'],
 ['Hơn nhau đúng <b>1 bút</b>, và 11 − 7 = <b>4 nghìn</b>','Lần đầu chỉ mua nhiều hơn đúng một cái bút, mà tốn thêm bốn nghìn. Vậy một cái bút giá bốn nghìn.'],
 ['Vở = 7 − 4 = <b>3 nghìn</b>','Quyển vở là bảy trừ bốn, bằng ba nghìn. Em vừa giải xong một hệ phương trình rồi đấy!']],
 again:[['Lần 1: bút, bút, vở → 11','Em tưởng tượng hai túi đồ. Túi một có bút, bút, vở, giá mười một nghìn.'],
 ['Lần 2: bút, vở → 7','Túi hai có bút, vở, giá bảy nghìn.'],
 ['Bỏ phần giống nhau: còn <b>1 bút = 4</b>','Bỏ những món giống nhau ở hai túi đi, túi một còn thừa đúng một cái bút. Tiền thừa ra là bốn nghìn, chính là giá cái bút.']],check:1},
{t:'Hệ phương trình là gì?',segs:[
 ['Gọi bút là x, vở là y','Bây giờ cô viết gọn lại. Giá bút gọi là x, giá vở gọi là y.'],
 [sys('2x + y = 11','x + y = 7'),'Hai phương trình đi chung với nhau như thế này gọi là hệ phương trình.'],
 ['Nghiệm: cặp (x; y) đúng <b>cả hai</b> dòng','Nghiệm của hệ là cặp số x, y làm đúng cả hai dòng cùng lúc. Chỉ đúng một dòng thì chưa phải.'],
 ['Thử (4; 3): 2·4 + 3 = 11, 4 + 3 = 7','Thử x bằng bốn, y bằng ba. Dòng trên ra mười một, dòng dưới ra bảy. Đúng cả hai, nên đó là nghiệm.']],
 ask:['Cặp nào là nghiệm của hệ '+sys('x + y = 5','x − y = 1'),'Đến lượt em. Cặp nào là nghiệm của hệ trên bảng?'],
 pick:['(2; 3)','(3; 2)','(4; 1)'],ok:1,hint:'Em thay từng cặp vào cả hai dòng. Số đứng trước là x, số đứng sau là y.',sol:'Cặp (3; 2): 3 + 2 = 5 và 3 − 2 = 1, đúng cả hai dòng.'},
{t:'Cách 1: cộng hoặc trừ hai dòng',segs:[
 [sys('2x + y = 11','x + y = 7'),'Cách thứ nhất là phương pháp cộng đại số. Mục tiêu là làm một chữ biến mất.'],
 ['Hai dòng đều có <b>+y</b>, nên ta <b>trừ</b>','Cả hai dòng đều có cộng y. Giống dấu thì ta lấy dòng trên trừ dòng dưới.'],
 ['(2x − x) + (y − y) = 11 − 7','Trừ từng phần: hai x trừ x, y trừ y, mười một trừ bảy.'],
 ['<b>x = 4</b>','y biến mất, còn lại x bằng bốn.'],
 ['4 + y = 7, nên <b>y = 3</b>','Thay x bằng bốn vào dòng dưới: bốn cộng y bằng bảy, vậy y bằng ba.']],
 again:[['Nhớ câu: <b>cùng dấu thì trừ, khác dấu thì cộng</b>','Cô tóm lại thật ngắn. Hai số cùng dấu thì trừ, khác dấu thì cộng, để chúng triệt tiêu nhau.'],
 ['+y và +y: trừ → y − y = 0','Cộng y và cộng y là cùng dấu. Trừ đi thì còn không.'],
 ['+y và −y: cộng → y + (−y) = 0','Cộng y và trừ y là khác dấu. Cộng lại cũng còn không.'],
 ['Mất một chữ thì chỉ còn tìm một số','Khi chỉ còn một chữ, bài trở về phương trình em đã biết làm.']],check:1},
{t:'Em thử: cộng hay trừ?',segs:[[sys('x + y = 9','x − y = 3'),'Em nhìn hệ này nhé. Dòng trên có cộng y, dòng dưới có trừ y.']],
 ask:['Để y biến mất, ta làm gì?','Muốn làm y biến mất thì em cộng hay trừ hai dòng?'],
 pick:['Cộng hai dòng','Trừ hai dòng'],ok:0,hint:'+y và −y là khác dấu. Khác dấu thì sao nhỉ?',sol:'Khác dấu thì cộng: y + (−y) = 0, còn lại 2x = 12.'},
{t:'Em giải nốt',segs:[[sys('x + y = 9','x − y = 3'),'Vẫn hệ lúc nãy. Cộng hai dòng lại, em được hai x bằng mười hai.'],['2x = 12','Giờ em tự tìm x, rồi thay vào dòng trên để tìm y.']],
 ask:['x = ?   y = ?','Em điền x và y vào ô nhé.'],xy:[6,3],hint:'x là 12 chia 2. Có x rồi thì y = 9 − x.',sol:'x = 12 : 2 = 6, y = 9 − 6 = 3.'},
{t:'Cách 2: thế',segs:[
 [sys('2x + y = 11','x + y = 7'),'Cách thứ hai là phương pháp thế. Ta dùng lại hệ cũ để em dễ so sánh.'],
 ['Dòng dưới: <b>y = 7 − x</b>','Từ dòng dưới, chuyển x sang phải, ta có y bằng bảy trừ x.'],
 ['2x + <b>(7 − x)</b> = 11','Chỗ nào ở dòng trên có y, ta thay bằng bảy trừ x. Nhớ để trong ngoặc.'],
 ['x + 7 = 11, nên <b>x = 4</b>','Hai x trừ x còn x. x cộng bảy bằng mười một, vậy x bằng bốn.'],
 ['y = 7 − 4 = <b>3</b>','y bằng bảy trừ bốn, bằng ba. Giống hệt kết quả cách một.']],
 again:[['y và 7 − x là <b>một số</b>, chỉ khác cách viết','Thế nghĩa là thay. y và bảy trừ x là cùng một số, chỉ viết khác nhau.'],
 ['Giống như: tờ 10 nghìn = hai tờ 5 nghìn','Giống như em đổi tờ mười nghìn lấy hai tờ năm nghìn. Giá trị không đổi.'],
 ['2x + y → 2x + (7 − x)','Nên ta được phép thay y bằng bảy trừ x. Thay xong chỉ còn một chữ x để tìm.']],check:1},
{t:'Em thử cách thế',segs:[[sys('y = 2x','x + y = 12'),'Hệ này rất hợp với cách thế, vì dòng trên đã cho sẵn y bằng hai x.']],
 ask:['x = ?   y = ?','Em thay hai x vào chỗ của y ở dòng dưới, rồi tìm x và y.'],xy:[4,8],hint:'Thay vào: x + 2x = 12, tức là 3x = 12.',sol:'3x = 12 nên x = 4, y = 2·4 = 8.'},
{t:'Khi chưa trừ được ngay',segs:[
 [sys('3x + 2y = 16','x + y = 6'),'Hệ này chưa có chữ nào cùng số đứng trước. Trừ luôn thì không chữ nào mất.'],
 ['Nhân dòng dưới với 2: <b>2x + 2y = 12</b>','Ta nhân cả dòng dưới với hai. Nhớ nhân cả vế phải: sáu nhân hai là mười hai.'],
 ['Trừ: (3x − 2x) = 16 − 12, nên <b>x = 4</b>','Bây giờ cả hai dòng đều có hai y. Trừ đi, x bằng bốn.'],
 ['y = 6 − 4 = <b>2</b>','Thay vào dòng dưới, y bằng hai.']],
 ask:['Em giải: '+sys('2x + 3y = 13','x + y = 5'),'Em làm tương tự nhé. Gợi ý nhỏ: nhân dòng dưới với hai.'],xy:[2,3],hint:'Nhân dòng dưới với 2 được 2x + 2y = 10. Lấy dòng trên trừ đi.',sol:'(2x + 3y) − (2x + 2y) = 13 − 10 nên y = 3, x = 5 − 3 = 2.'},
{t:'Lỗi hay mất điểm: dấu trừ',segs:[
 [sys('2x + y = 7','2x − 3y = 3'),'Đây là chỗ nhiều bạn mất điểm nhất. Hai dòng đều có hai x nên ta trừ.'],
 ['y − <i>(−3y)</i>','Phần y: lấy y trừ đi âm ba y. Em để âm ba y trong ngoặc.'],
 ['Trừ một số âm là <b>cộng</b>','Trừ một số âm thì thành cộng.']],
 ask:['y − (−3y) = ?','Vậy y trừ âm ba y bằng bao nhiêu?'],pick:['−2y','2y','4y'],ok:2,hint:'Trừ một số âm thành cộng: y + 3y.',sol:'y + 3y = 4y. Khi đó 4y = 7 − 3 = 4, nên y = 1, x = 3.'},
{t:'Bài cuối: gà và chó',segs:[
 ['Gà và chó: 10 con, 28 chân','Bài cuối giống dạng trong đề thi. Có mười con vừa gà vừa chó, đếm được hai mươi tám chân.'],
 ['x là số gà, y là số chó','Gọi x là số gà, y là số chó.'],
 [sys('x + y = 10','2x + 4y = 28'),'Dòng một đếm số con. Dòng hai đếm số chân: gà hai chân, chó bốn chân.']],
 ask:['x = ?   y = ?','Em chọn cách nào cũng được. Có bao nhiêu gà, bao nhiêu chó?'],xy:[6,4],hint:'Nhân dòng trên với 2 được 2x + 2y = 20, rồi lấy dòng dưới trừ đi.',sol:'2y = 28 − 20 = 8 nên y = 4, x = 10 − 4 = 6. Vậy 6 gà, 4 chó.'}
];
