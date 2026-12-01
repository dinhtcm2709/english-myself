# Roadmap

## A. Lộ trình học nói (cho người căn bản, chưa nói được)

Mỗi ngày ~20 phút: 5' nghe + nhại, 5' ôn cụm cũ, 5' bài mới, 5' nói tự do/ghi âm.

### Giai đoạn 0 — Mở khoá miệng (tuần 1–2)
- Bảng phát âm: 44 âm cơ bản, các âm người Việt hay sai (th, r, l, s/sh, âm cuối -s -ed -t -d).
- Trọng âm từ, nối âm đơn giản.
- Mục tiêu: nghe rõ và đọc to đúng 100 từ/cụm thông dụng; không còn ngại mở miệng.

### Cấp 1 — Sinh tồn (tuần 3–6)
- Chào hỏi, giới thiệu bản thân, gia đình, nghề nghiệp, sở thích.
- Số, giờ, ngày, tiền; hỏi đường; gọi món; mua sắm.
- Khung câu: I am / I have / I like / I want to / Can I / Could you / How much / Where is.
- Mục tiêu: 150 câu mẫu nói trơn; tự giới thiệu 1 phút.

### Cấp 2 — Hội thoại đời thường (tuần 7–12)
- Thì hiện tại, quá khứ, tương lai gần khi NÓI (I went, I'm going to).
- Kể thói quen hằng ngày, kể chuyện hôm qua, kế hoạch cuối tuần.
- Hỏi lại khi không hiểu: Sorry? / Could you repeat that? / What does ... mean?
- Câu nối: and, but, because, so, then.
- Mục tiêu: hội thoại 1–2 phút theo kịch bản, 300+ câu mẫu.

### Cấp 3 — Phản xạ và trôi chảy (tháng 4–6)
- Nói tự do theo chủ đề (du lịch, công việc, ăn uống, công nghệ, sức khoẻ).
- Nêu ý kiến: I think / In my opinion / I agree / I'm not sure.
- Mô tả người, nơi chốn, sự việc; so sánh; lý do, ví dụ.
- Shadowing video/podcast ngắn tốc độ chậm.
- Mục tiêu: nói liên tục 2 phút không dừng; trả lời không cần dịch trong đầu.

### Cấp 4 — Tự tin giao tiếp (tháng 7–12)
- Công việc: họp, email nói, thuyết trình ngắn, điện thoại.
- Kể chuyện, giải thích, thuyết phục; thành ngữ/phrasal verbs thông dụng.
- Đóng vai tình huống phức tạp (phàn nàn, đàm phán nhẹ, phỏng vấn).
- Mục tiêu: 5 phút hội thoại tự nhiên về chủ đề quen.

### Thói quen cốt lõi
- Nói mỗi ngày, ghi lại chuỗi ngày.
- Mỗi tuần: 1 bài ghi âm tự đánh giá, so với tuần trước.
- Mỗi 2 tuần: bài kiểm tra tổng hợp (nói theo đề, tự chấm).

## B. Lộ trình build app

### Cập nhật 2026-12-01 — đã dựng app SpeakFlow (MVP, tên mới)
4 tab: Hôm nay / Luyện / Tiến độ / Cài đặt. Đã có: lộ trình 7 ngày (mỗi ngày nhại 10-12 câu + nói tự do 60s),
hội thoại kịch bản (5 bài, gồm 2 bài IT), IT Workplace, phát âm (4 bộ), ôn tập Leitner, tiến độ, backup JSON.
"AI Conversation" chọn hướng A (kịch bản, không API). Hướng B (API Claude) để sau.
Chưa test trên điện thoại thật.

Cập nhật tiếp (cùng ngày): kiểm tra phát âm đầu vào (6 câu, gợi ý âm yếu), nội dung Cấp 2 (6 chủ đề x 10 câu,
3 hội thoại), Hỏi đáp có gợi ý (3 bộ: Cấp 1, Cấp 2, IT), tab Luyện chia theo Cấp 1 / Cấp 2 / IT / Phát âm,
từ sai bấm để nghe, giao diện chính có thẻ chào + tiến độ ngày.

### Giai đoạn 1 — Khung + nhại câu (MVP)
- [x] Khung PWA (manifest, sw, icon), 3 tab: Học / Ôn tập / Cài đặt (+ Tiến độ)
- [x] Nội dung Giai đoạn 0 + Cấp 1 (~100 câu, JSON) — hiện 123 câu trong data/lessons.js
- [x] Nghe mẫu bằng TTS (giọng, tốc độ)
- [x] Nhại câu bằng nhận dạng giọng nói + hiển thị từ đúng/sai
- [ ] **Test thật trên iPhone và Android** xem nhận dạng giọng chạy ổn không → quyết định phương án dự phòng (ghi âm + tự chấm)

### Giai đoạn 2 — Học đều đặn
- [ ] Ôn tập ngắt quãng (Leitner 5 hộp)
- [ ] Mục tiêu hằng ngày, chuỗi ngày, thống kê tuần
- [ ] Ghi âm & nghe lại so với mẫu
- [ ] Xuất/nhập JSON, nhắc sao lưu

### Giai đoạn 3 — Hội thoại
- [ ] Đóng vai hội thoại theo kịch bản (app nói, mình trả lời)
- [ ] Nói tự do theo chủ đề: bấm giờ, đếm từ, gợi ý khung câu
- [ ] Nội dung Cấp 2

### Giai đoạn 4 — Nâng cao
- [ ] Nội dung Cấp 3–4
- [ ] Báo cáo + nhận xét/đề xuất tự động (theo luật, giống app Checklists)
- [ ] (Tuỳ chọn) AI hội thoại thật qua API + backend nhỏ
- [ ] (Tuỳ chọn) Đồng bộ 2 máy tự động

### Rủi ro cần kiểm
- Nhận dạng giọng trên iOS PWA không ổn định.
- TTS giọng trên mỗi máy khác nhau, chất lượng không đều.
- Nội dung bài học cần soạn nhiều: ưu tiên chất lượng, soạn theo đợt.
