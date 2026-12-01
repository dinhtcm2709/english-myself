# SpeakFlow

Ứng dụng web (PWA) luyện nói tiếng Anh mỗi ngày, dùng một mình trên điện thoại. Không server, không tài khoản, miễn phí. Dữ liệu lưu ngay trên máy.

Triết lý: 70% thời gian bạn nói, 20% nghe và phản xạ, 10% học từ vựng, ngữ pháp và phát âm.

## Dùng thử

Mở bằng trình duyệt: https://dinhtcm2709.github.io/english-myself/

Cài lên màn hình chính:
- iPhone: mở bằng Safari, bấm Chia sẻ, chọn Thêm vào Màn hình chính.
- Android: mở bằng Chrome, bấm menu, chọn Cài đặt ứng dụng.

Micro và nhận dạng giọng nói chỉ hoạt động trên HTTPS hoặc localhost.

## Tính năng

| Mục | Nội dung |
|---|---|
| Kiểm tra phát âm | 6 câu đầu vào, gợi ý âm yếu cần luyện trước |
| Hôm nay | Lộ trình 7 ngày: nhại 10-12 câu, rồi nói tự do 60 giây |
| Hỏi đáp có gợi ý | App hỏi, bạn trả lời tự do, có khung câu và 3 câu mẫu |
| Hội thoại | Đóng vai theo kịch bản: đời thường, Cấp 2, IT |
| IT Workplace | Standup, báo lỗi, họp, phỏng vấn |
| Cấp 2 | Kể chuyện quá khứ, kế hoạch, thói quen, hỏi lại, nối câu, ý kiến |
| Phát âm | Luyện riêng các âm th, r, âm cuối, s/sh |
| Ôn tập | Lặp lại ngắt quãng (Leitner 5 hộp) |
| Tiến độ | Chuỗi ngày, phút nói, từ hay sai, sao lưu JSON |

## Cách chấm điểm

Chấm bằng cách so khớp văn bản máy nhận dạng được với câu mẫu (tỉ lệ từ đúng). Đây không phải chấm âm vị, nên chỉ mang tính tham khảo.

Nếu máy không hỗ trợ nhận dạng giọng nói, app chuyển sang chế độ ghi âm: bạn nghe lại giọng mình và tự chấm. Có thể chọn chế độ này trong Cài đặt.

Nhận dạng giọng chạy tốt nhất trên Chrome Android. Trên iPhone (Safari) có thể hạn chế hoặc thất thường, và ở một số máy cần kết nối mạng.

## Chạy trên máy

```
python -m http.server 8080
```

Mở http://localhost:8080.

## Cấu trúc

- `index.html`, `style.css`, `app.js`: giao diện và logic, JS thuần, không bước build.
- `data/lessons.js`: nội dung bài học (câu mẫu, hội thoại, hỏi đáp). Sửa file này để đổi nội dung.
- `sw.js`, `manifest.webmanifest`, `icons/`: PWA. Sau khi đổi file, tăng `CACHE` trong `sw.js`.
- `docs/`: yêu cầu và lộ trình.

Dữ liệu cá nhân nằm trong localStorage (khóa `english-v1`). Nên xuất file sao lưu JSON trong Cài đặt định kỳ.
