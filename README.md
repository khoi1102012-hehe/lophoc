# Lớp học hệ phương trình

Bài giảng tương tác Toán 9: giải hệ hai phương trình bậc nhất hai ẩn.

- Cô giáo giảng từng bước, dừng lại hỏi bài và giảng lại khi chưa hiểu.
- Camera (không bắt buộc) nhận biết khi người học mất tập trung. Hình được xử lý ngay trên máy, không lưu và không gửi đi.
- Phần "Hỏi cô" và giọng đọc của Claude chỉ chạy khi mở bài trên claude.ai.

## Các file

- `index.html`: giao diện
- `lesson.js`: nội dung bài học và câu hỏi
- `app.js`: điều khiển bài giảng, camera, nhắc nhở
- `vision/`: thư viện và mô hình MediaPipe của Google (giấy phép Apache 2.0)

Chạy thử trên máy: `python3 -m http.server`, rồi mở `http://localhost:8000`.
