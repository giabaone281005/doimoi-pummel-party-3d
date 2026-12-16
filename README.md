# Pummel Party 3D Đổi Mới: Đại Hội XII – XIII (35 Người Chơi, 10–20 Phút)

Trò chơi bàn cờ 3D (**30 ô bàn cờ + Đấu trường Mini-game trung tâm**) phong cách **Pummel Party** dành cho tối đa **35 người chơi** (PC + Mobile, **Auto / 60 FPS / 144 FPS**), lồng ghép 24 câu hỏi chuẩn Văn kiện Đại hội XII & XIII qua 6 chặng thuyết trình.

---

## 1. Luật Chơi Board Game + 4 Mini-game Sinh Tồn (10 – 20 Phút, 35 → 1 Vô Địch)

- **Thời lượng tùy chọn:**
  - **Nhanh ~10 phút:** 4 Giai đoạn • 1 lượt bàn cờ/chặng
  - **Chuẩn ~15 phút:** 4 Giai đoạn • 2 lượt bàn cờ/chặng
  - **Đầy đủ ~20 phút:** 4 Giai đoạn • 3 lượt bàn cờ/chặng
- **Tiến trình 4 Giai đoạn (lọc dần `35 → ~24 → ~16 → ~8 → 1 Vô Địch`):**
  - Trước mỗi Mini-game là **Pha Bàn Cờ**: Người chơi tung xúc xắc (`R` / nút Tung Xúc Xắc) để nhảy quanh **30 ô bàn cờ 3D** gồm 5 loại ô (`🏆 Cúp`, `🎁 Vật phẩm`, `🚀 Tăng tốc`, `⚠️ Bẫy`, `❓ Hỏi nhanh`), thu thập **Cúp** và **4 Vật phẩm** (**Xúc Xắc Đôi** 🎲, **Nam Châm Tri Thức** 🧲, **Pháo Cản Đường** 💣, **Khiên Bảo Vệ** 🛡️ — cứu 1 lần khỏi bị loại!).
  - **Giai đoạn 1 — Mini-game 1 (`35 → ~24 sống sót`): Đấu Trường Bệ Đáp Án** (Đại hội XII & CNH-HĐH). Chạy lên bệ **A / B / C / D** đúng; bệ sai sụp xuống!
  - **Giai đoạn 2 — Mini-game 2 (`~24 → ~16 sống sót`): Săn Sao Tri Thức (Star Rush 3D)**. Nhặt sao rơi & đẩy đối thủ (`Shift`/`E`); nhóm điểm thấp nhất bị loại xuống còn ~16.
  - **Giai đoạn 3 — Mini-game 3 (`~16 → ~8 sống sót`): Mưa Bom & Số Liệu** (Đại hội XIII & Kinh tế). Trả lời trên bệ A/B/C/D đồng thời né vòng nổ bom đỏ!
  - **Giai đoạn 4 — Mini-game 4 (`~8 → 1 Vô Địch`): Vòng Bo Sinh Tồn** (Thành tựu & Bài học XIII). Vòng an toàn thu hẹp dần + câu hỏi quyết định để tìm ra **1 Nhà Vô Địch** duy nhất (hòa xét `Cúp 🏆 → Điểm ⭐`).
  - **Chế độ Khán giả (Spectator):** Người chơi bị loại vẫn ở lại xem và bấm nút **👻 Cổ vũ / Thả sóng nhiễu** (có hồi chiêu) để tương tác cùng trận đấu!

---

## 2. Chơi Online 35 Người (2 Cách Không Cần Cài Phức Tạp)

### Cách 1: GitHub Pages + PeerJS Online Room (Miễn phí, Không cần Backend)
1. Đẩy thư mục `doimoi-battle-royale-3d` lên GitHub và bật **GitHub Pages**.
2. Host mở link GitHub Pages → bấm **"🌐 Tạo Phòng Online (35 Người)"** để nhận mã phòng (ví dụ `DM1234`) và link mời `?room=DM1234`.
3. Gửi link / mã QR cho tối đa **34 sinh viên** vào bằng điện thoại hoặc laptop → kết nối trực tiếp qua **PeerJS**! Khi bấm **Bắt đầu trận**, các slot còn thiếu tự động lấp đầy bằng Bot AI cho đủ 35 người.

### Cách 2: Deploy WebSocket Server (`server.js`) Lên Render / Railway / Fly.io
Thư mục đã có sẵn `package.json`, `render.yaml`, `Dockerfile`, endpoint `GET /health` và WebSocket heartbeat 25s:
- **Render:** Tạo Blueprint / Web Service từ repo GitHub (tự nhận `render.yaml`, `Start Command: node server.js`, `Health Check: /health`).
- **Railway / Fly.io / Koyeb:** Deploy trực tiếp bằng `package.json` hoặc `Dockerfile`.

---

## 3. Chạy Offline hoặc Mạng LAN
- **Offline (1 Người + 34 Bot AI):** Mở trực tiếp `index.html` trên trình duyệt và bấm **"🚀 Chơi Thử Ngay"**.
- **Mạng LAN:** Chạy `node server.js` trong thư mục dự án rồi gửi địa chỉ `http://<LAN-IP>:3000` cho cả lớp.

---

## 4. Điều Khiển (PC & Mobile)
- **PC:** `WASD` / `↑↓←→` Di chuyển · `SPACE` Nhảy · `SHIFT` Lướt · `E` Đẩy đối thủ · `R` Tung xúc xắc · `Q` Dùng vật phẩm · `1–4` Chạy tới ô A/B/C/D.
- **Mobile:** Tự động hiện D-pad + nút **Nhảy / Lướt / Đẩy / Tung xúc xắc / Vật phẩm / A-B-C-D** (có thể chuyển tay bằng nút PC/Mobile trên thanh HUD).
