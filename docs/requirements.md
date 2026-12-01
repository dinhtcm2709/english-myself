# Yêu cầu

## Người dùng
Một mình. Tiếng Anh căn bản (đọc/hiểu ở mức cơ bản), CHƯA nói được: thiếu phản xạ, ngại nói, chưa quen phát âm và ghép câu.

## Mục tiêu
- 3 tháng: nói được câu ngắn đúng, tự giới thiệu, hỏi đáp đời thường không dừng quá lâu.
- 6 tháng: hội thoại 2–3 phút về chủ đề quen thuộc.
- 12 tháng: kể chuyện, nêu ý kiến, giao tiếp công việc cơ bản.

## Nguyên tắc học nói
1. Nói ra tiếng mỗi ngày > học nhiều. Mục tiêu 15–20 phút/ngày.
2. Học theo cụm/câu hoàn chỉnh, không học từ rời.
3. Nghe → nhại (shadowing) → tự nói → nói tự do.
4. Chấp nhận sai; ưu tiên trôi chảy trước, chính xác sau.
5. Lặp lại ngắt quãng (spaced repetition) để nhớ lâu.

## Tính năng chính
1. **Lộ trình**: các cấp độ → bài học, mở khoá dần, hiển thị tiến độ.
2. **Bài luyện nói** gồm các dạng:
   - Nghe câu mẫu (TTS) + dịch nghĩa.
   - Nhại lại (shadowing): nói theo, hiện kết quả nhận dạng và so khớp.
   - Đọc to đoạn ngắn.
   - Trả lời câu hỏi (có gợi ý khung câu).
   - Đóng vai hội thoại (app đóng vai người kia, mình trả lời).
   - Nói tự do theo chủ đề trong N giây (đo thời gian, số từ).
3. **Ôn tập ngắt quãng** các câu/cụm đã học.
4. **Ghi âm & nghe lại** giọng mình so với mẫu.
5. **Chuỗi ngày + mục tiêu hằng ngày** (phút nói, số câu), thống kê tuần.
6. **Cài đặt**: tốc độ/giọng đọc, tông màu, sáng/tối, xuất/nhập JSON.

## Ngoài phạm vi (hiện tại)
- Server, tài khoản, đồng bộ tự động.
- Chấm phát âm âm vị chuyên sâu.
- AI hội thoại thời gian thực (cần API key/backend) — cân nhắc ở giai đoạn sau.

## Mô hình dữ liệu (dự kiến, `english-v1`)
- `progress`: {lessonId: {done, score, lastDate}}
- `srs`: {phraseId: {box, due "YYYY-MM-DD", seen}}
- `log`: {"YYYY-MM-DD": {minutes, sentences}}
- `settings`: {theme, mode, voice, rate, dailyGoalMin}
- `lastBackup`
