# Lớp học Toán 9

Bài giảng tương tác, chọn bài ở góc trên hoặc mở thẳng bằng link:

- `#he-phuong-trinh`: giải hệ hai phương trình bậc nhất hai ẩn
- `#cau-4-5`: tỉ số lượng giác và đường tròn, giải Câu 4 và Câu 5 của đề ôn tập

- Cô giáo giảng từng bước, dừng lại hỏi bài và giảng lại khi chưa hiểu.
- Camera (không bắt buộc) nhận biết khi người học mất tập trung. Hình được xử lý ngay trên máy, không lưu và không gửi đi.
- Phần "Hỏi cô" và giọng đọc của Claude chỉ chạy khi mở bài trên claude.ai.

## Các file

- `index.html`: giao diện
- `lesson.js`: nội dung bài học và câu hỏi
- `teacher.js`: cô giáo đi lại, viết bảng, vẽ hình, chỉ bảng
- `voice.js`: hiểu câu trả lời bằng giọng nói
- `app.js`: điều khiển bài giảng, camera, nhắc nhở
- `doc.js`: bảng cách đọc chữ cái, ký hiệu, số, đơn vị
- `van.js`: bài Ngữ văn, câu hỏi mở chấm theo barem
- `van2.js`: đề cuối kì 1 Văn 9 Hà Nội 2026-2027
- `nao.js`: soạn lời hỏi Claude từ câu học sinh nói và đọc quyết định của cô
- `nghe/`: AI nghe tiếng Việt chạy trên máy. Các file mô hình lớn chỉ nằm ở bản trên claude.ai, nguồn ghi trong `nghe/LICENSES.md`
- `vision/`: thư viện và mô hình MediaPipe của Google (giấy phép Apache 2.0)

Chạy thử trên máy: `python3 -m http.server`, rồi mở `http://localhost:8000`.
