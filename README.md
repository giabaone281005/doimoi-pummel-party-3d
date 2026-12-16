# Pummel Party 3D Đổi Mới: Đại Hội XII – XIII (v4 — 35 Người, 72 Câu Hỏi, 5 Cảnh 3D)

Trò chơi bàn cờ 3D (**5 Cảnh 3D độc lập PBR + Chuyển cảnh mượt mà**) phong cách **Pummel Party** dành cho tối đa **35 người chơi** (PC + Mobile, **Auto / 60 FPS / 144 FPS**), tích hợp **72 câu hỏi** chuẩn Văn kiện Đại hội XII & XIII và số liệu GSO/World Bank qua 6 chặng thuyết trình.

---

## 1. Luật Chơi Tính Điểm — Không Loại Người Chơi (10 – 20 Phút)

- **Không loại người chơi (Zero Elimination):** Toàn bộ **35 người chơi** tham gia trọn vẹn từ đầu đến cuối! Người có **Tổng Điểm cao nhất** (ưu tiên nếu hòa: **Số Cúp 🏆 → Điểm ⭐**) sẽ đăng quang Nhà Vô Địch trên Bục Podium 3D.
- **Vòng Chung Kết Nhân Đôi Điểm (Final Round x2):** Ở giai đoạn cuối cùng, mọi điểm thưởng được **nhân đôi (x2 🔥)** để tạo cơ hội lật ngược thế cờ!
- **Thời lượng tùy chọn (4 / 6 / 8 chặng):**
  - **Nhanh ~10 phút:** 4 Giai đoạn (`MG1 → MG2 → MG3 → MG4`)
  - **Chuẩn ~15 phút:** 6 Giai đoạn (`MG1 → MG2 → MG3 → MG4 → MG1 → MG3`)
  - **Đầy đủ ~20 phút:** 8 Giai đoạn (`MG1 → MG2 → MG3 → MG4` lặp 2 vòng)
- **Bộ đề 72 câu hỏi không lặp lại (`Seeded Deck`):** Trộn ngẫu nhiên có kiểm soát qua 6 phần thuyết trình (12 câu/chặng), xuất hiện ở **cả Pha Bàn Cờ lẫn cả 4 Mini-game**:
  1. **Cảnh Bàn Cờ (`board`):** Tung xúc xắc (`R`) nhảy quanh **30 ô bàn cờ 3D**, nhặt **Cúp 🏆 (+300đ)** và **4 Vật phẩm** (`🎲 Xúc Xắc Đôi`, `🧲 Nam Châm`, `💣 Pháo Cản Đường`, `🛡️ Khiên`), kèm **Lightning Quiz (11s)**!
  2. **Mini-game 1 (`mg1_quiz`) — Đấu Trường Bục Đáp Án:** Chạy/nhảy/đẩy lên 4 bệ **A / B / C / D**; đứng đúng `+250đ` (câu Vàng cuối `+350đ`), đứng sai chỉ nảy nhẹ và tự hồi phục!
  3. **Mini-game 2 (`mg2_shooter`) — Đấu Súng Tri Thức:** Bấm `F` / `Click` / **🔫 Bắn** để hạ Drone mục tiêu (`+50` / `+120đ`), bắn trúng màu mục tiêu câu hỏi nhận đòn chí mạng `+200đ`!
  4. **Mini-game 3 (`mg3_runner`) — Đường Chạy 4 Làn (Subway Surfer):** Chạy liên tục trên đường đua 4 làn (**A | B | C | D**), dùng `A/D`, `←/→`, `1–4` chuyển làn, `Space` nhảy né rào cản và lao qua **Cổng Đáp Án Đúng** để tích Combo (`+300` → `+450đ`)!
  5. **Mini-game 4 (`mg4_stars`) — Săn Sao & Né Bom:** Nhặt Sao Vàng/Cầu Vồng (`+60` / `+150đ`), né bom đỏ (`-40đ`, không âm) và trả lời nhanh câu hỏi trên HUD để nhận **Khiên Chống Bom 🛡️** + `+200đ`!

---

## 2. Chơi Online 35 Người & Giao Diện Ngữ Cảnh

- **Chơi Online miễn phí trên GitHub Pages (PeerJS):** Truy cập **[https://giabaone281005.github.io/doimoi-pummel-party-3d/](https://giabaone281005.github.io/doimoi-pummel-party-3d/)**, tạo phòng lấy mã 6 ký tự và gửi link `?room=XXXXXX` (hoặc mã QR) cho 34 sinh viên vào bằng điện thoại/laptop.
- **Chơi LAN / Cloud WebSocket (`server.js`):** Chạy `node server.js` (hỗ trợ đa phòng 35 người/phòng, `/health`, heartbeat 25s) hoặc mở trực tiếp `index.html` ở chế độ **Offline 1 Người + 34 Bot AI**.
- **HUD tối giản theo ngữ cảnh:** Thanh trên cùng gọn nhẹ với nút bánh răng **⚙️** (chứa FPS, chuyển PC/Mobile, âm thanh), tự ẩn HUD trong Lobby/Victory và tự đổi nút cảm ứng theo từng cảnh.

---

## 3. Điều Khiển (PC & Mobile)
- **PC:** `WASD` / `↑↓←→` Di chuyển (hoặc chuyển làn MG3) · `F` / `Click` Bắn súng (MG2) · `SPACE` Nhảy · `SHIFT` Lướt · `E` Đẩy đối thủ · `R` Tung xúc xắc · `Q` Dùng vật phẩm · `1–4` Chọn ô/làn/đáp án A/B/C/D.
- **Mobile:** Tự động hiện nút cảm ứng phù hợp từng cảnh (D-pad, **🔫 Bắn**, **Nhảy**, **Lướt**, **Đẩy**, **Tung xúc xắc**, **Vật phẩm**, **A/B/C/D**).
