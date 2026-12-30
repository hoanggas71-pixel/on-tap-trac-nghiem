# Quy ước dự án `on-tap-trac-nghiem`

Luôn tuân thủ các quy ước sau cho mọi bài học/môn học hiện tại và các bài thêm mới sau này:

1. **Xác nhận lại trước khi nộp bài**:
   - Mọi trang làm bài (tự học từng môn lẫn Phòng Thi Nhóm) **phải luôn hiện hộp thoại xác nhận tùy chỉnh** khi người dùng bấm `Nộp bài` thủ công hoặc chuyển qua câu cuối cùng (kể cả khi đã trả lời đủ 100% số câu).
   - Các trang tự học dùng helper chung `window.ontapConfirmSubmit({ total, answered, onConfirm })` từ `assets/ui-switcher.js`.
   - Không dùng `confirm()` mặc định của trình duyệt cho nút nộp bài.
   - Riêng khi đồng hồ đếm ngược hết giờ (`00:00`) trong Phòng Thi thì tự nộp ngay không chặn bằng modal.
   - Trong lúc modal xác nhận đang mở, phải chặn phím tắt làm bài (`A–E`, `1–5`, `←/→`) và hỗ trợ `Esc` / nút `← Làm tiếp` để đóng.
2. **Bảo toàn dữ liệu đề gốc**:
   - Không tự ý sửa `QUESTIONS`, `TOPICS`, `IMAGES` hoặc `STORAGE_KEY` trong các file HTML môn học.
3. **Phòng Thi Nhóm (`phong-thi/`)**:
   - Không giới hạn số người chơi trong phòng.
   - Khi ván thi đã bắt đầu, người bấm link/nhập mã sau **không được vào làm bài ván hiện tại**; họ vào với vai trò khán giả (`isSpectator: true`) để xem trực tiếp mọi người đang thi, thả cảm xúc/chat, về phòng chờ bấm `Sẵn sàng` và tự động tham gia ván tiếp theo. (Người đang thi bị rớt mạng/F5 vẫn khôi phục bài làm cũ bình thường.)
   - Mọi thành viên trong cùng phòng dùng chung một `game.deck` (câu hỏi và thứ tự đáp án A/B/C/D giống hệt nhau).
   - Giữ tính năng: nút `⚡ Tự chuyển` (mặc định BẬT, không tự nộp ở câu cuối), `⏭ Tạm bỏ qua` đẩy câu xuống cuối bài mà không làm lệch thứ tự `game.deck`, mã QR offline, cơ chế `Sẵn sàng`, chủ phòng Kick / đổi chủ phòng (`_HOST_HANDOFF`), thả cảm xúc nhanh khi xem trực tiếp, và phím tắt có chặn khi đang gõ chat.
4. **Lịch Sử Đảng (`lich-su-dang/`)**:
   - Là tài liệu **Cuối Kỳ 1** (không gắn cảnh báo "tài liệu bài kiểm tra / chưa có tài liệu cuối kỳ").
5. **Tách biệt Worker**:
   - Không commit thư mục `on-tap-trac-nghiem-worker` vào repo GitHub Pages tĩnh này.
6. **Hạn chế từ viết tắt**:
   - Hạn chế tối đa các từ viết tắt tiếng Việt trên toàn bộ giao diện (tiêu đề, mô tả, nhãn, chủ đề, hướng dẫn nhanh) và phần giải thích đáp án; chỉ giữ các từ viết tắt đã được quốc tế hóa (như `HTML`, `CSS`, `URL`, `QR`, `RGB`, `CMYK`, `GDP`, `ASEAN`, `ICCPR`...) và giữ nguyên văn đề gốc của tài liệu.
