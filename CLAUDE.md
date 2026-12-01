# English Speaking (PWA luyện nói tiếng Anh)

## Mục tiêu
App cá nhân giúp luyện NÓI tiếng Anh từ trình độ căn bản (biết từ/ngữ pháp, chưa nói được) lên giao tiếp được hằng ngày. Dùng một mình, không kinh doanh.

## Ràng buộc (kế thừa từ app Checklists cùng cấp)
- PWA dùng trên iPhone (Safari → Thêm vào Màn hình chính) và Android (Chrome → Cài đặt ứng dụng). User có 2 điện thoại.
- Trong UI KHÔNG ghi tên hệ điều hành cụ thể, trừ hướng dẫn cài app.
- Không App Store / native. Không framework, không bước build: HTML + CSS + JS thuần.
- Dữ liệu lưu localStorage (key `english-v1`); có xuất/nhập JSON để backup.
- Giao diện tiếng Việt (nội dung luyện là tiếng Anh). Trả lời user bằng tiếng Việt.
- Mobile-first: vùng chạm >= 44px, input font 16px, tôn trọng safe-area.
- Không emoji trong UI; icon SVG nét mảnh qua `ic(name, size)`, màu `currentColor`.
- Màu theo biến CSS, tông đổi qua `--h`, dark mode qua `data-dark="1"`.

## Công nghệ giọng nói (không server, miễn phí)
- Nghe/đọc mẫu: `speechSynthesis` (TTS của máy), chọn giọng en-US/en-GB, chỉnh tốc độ.
- Nói/nhận dạng: `SpeechRecognition` / `webkitSpeechRecognition` (lang `en-US`). Chạy tốt trên Chrome Android; trên iOS Safari PWA hỗ trợ hạn chế/thất thường → cần test máy thật, luôn có phương án dự phòng: tự ghi âm bằng `MediaRecorder` rồi nghe lại và tự chấm.
- Chấm phát âm = so khớp văn bản nhận dạng được với câu mẫu (tỉ lệ từ đúng), không phải chấm âm vị.
- Nhận dạng cần mạng ở một số máy; ghi rõ trong UI khi lỗi.

## Cấu trúc (dự kiến)
- `index.html`, `style.css`, `app.js`, `manifest.webmanifest`, `sw.js` (network-first, tăng `CACHE` khi đổi file), `icons/`
- `data/` nội dung bài học (JSON/JS thuần): `lessons`, `phrases`
- `docs/requirements.md`, `docs/roadmap.md` (lộ trình học + lộ trình build app)

## Quy ước
- Sau khi đổi file cần cache, tăng `CACHE` trong `sw.js`.
- Cập nhật `docs/roadmap.md` khi xong việc.
- Chạy thử: `python -m http.server 8080` (micro/nhận dạng giọng cần localhost hoặc HTTPS).
