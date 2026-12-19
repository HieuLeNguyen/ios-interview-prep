# Ôn phỏng vấn iOS

Web ôn tập phỏng vấn iOS chạy offline: 15 chủ đề, 45 bài học từ cơ bản đến nâng cao.

## Xem online
https://hieulenguyen.github.io/ios-interview-prep/

## Cách dùng
Mở `On_phong_van_iOS.html` (bản gộp một file) bằng Safari hoặc Chrome. Không cần mạng.

## Tính năng
- Bài học có cách nhớ, ví dụ mô phỏng từ dự án thật, bài thử code (đoán kết quả, điền chỗ trống), trắc nghiệm, câu tự giải thích.
- Trỏ vào thuật ngữ tiếng Anh: xem nghĩa, phiên âm, nghe đọc.
- “Cần học lại”: gom câu sai, câu chưa giải thích được, bài đánh dấu chưa hiểu.
- Phỏng vấn thử có đồng hồ, giao diện sáng/tối, ảnh minh hoạ có công cụ làm mờ.

## Cấu trúc
| File | Nội dung |
|---|---|
| `index.html` | Giao diện và logic |
| `lessons.js` | Chủ đề, bài học, trắc nghiệm |
| `extras.js` | Cách nhớ, ví dụ dự án, bài thử code |
| `data.js` | Câu hỏi tự giải thích / phỏng vấn, mẹo |
| `glossary.js` | Từ điển thuật ngữ |
| `shots.js` | Danh sách ảnh minh hoạ cần chụp / tạo |
| `build.py` | Gộp tất cả thành `On_phong_van_iOS.html` |

Sau khi sửa nội dung: `python3 build.py`.

Tiến độ và ảnh lưu trong trình duyệt; dùng nút sao lưu ở trang “Ảnh minh hoạ” để chuyển máy.
