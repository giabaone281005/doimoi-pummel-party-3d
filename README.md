# Pummel Party 3D Đổi Mới: Đại Hội XII – XIII (35 Người Chơi, Không Loại Sớm)

Trò chơi bàn cờ 3D (**30 ô bàn cờ + 4 Mini-game hoàn toàn khác biệt**) phong cách **Pummel Party** dành cho tối đa **35 người chơi** (PC + Mobile, **Auto / 60 FPS / 144 FPS**), lồng ghép 24 câu hỏi chuẩn Văn kiện Đại hội XII & XIII qua 6 chặng thuyết trình.

---

## 1. Luật Chơi Board Game Tính Điểm — Không Loại Người Chơi (10 – 20 Phút)

- **Không loại người chơi (Zero Elimination):** Toàn bộ **35 người chơi** tham gia trọn vẹn từ đầu đến cuối qua cả 4 Giai đoạn! Người có **Tổng Điểm cao nhất** (ưu tiên nếu hòa: **Số Cúp 🏆 → Điểm ⭐**) sẽ đăng quang Nhà Vô Địch trên Bục Podium 3D.
- **Thời lượng tùy chọn:**
  - **Nhanh ~10 phút:** 4 Giai đoạn • 1 lượt bàn cờ/chặng
  - **Chuẩn ~15 phút:** 4 Giai đoạn • 2 lượt bàn cờ/chặng
  - **Đầy đủ ~20 phút:** 4 Giai đoạn • 3 lượt bàn cờ/chặng
- **Tiến trình 4 Giai đoạn (Mỗi giai đoạn gồm Pha Bàn Cờ + 1 Mini-game riêng biệt):**
  - **Pha Bàn Cờ:** Người chơi tung xúc xắc (`R` / nút Tung Xúc Xắc) để nhảy quanh **30 ô bàn cờ 3D** gồm 5 loại ô (`🏆 Cúp +300đ`, `🎁 Vật phẩm`, `🚀 Tăng tốc`, `⚠️ Bẫy`, `❓ Hỏi nhanh`), thu thập **Cúp** và **4 Vật phẩm** (**Xúc Xắc Đôi** 🎲, **Nam Châm Tri Thức** 🧲, **Pháo Cản Đường** 💣, **Khiên Bảo Vệ** 🛡️).
  - **Mini-game 1 — Đấu Trường Bục Đáp Án (Platform Quiz):** Chạy/nhảy/đẩy lên 4 bệ **A / B / C / D** (Đại hội XII & CNH-HĐH). Đứng đúng bệ nhận `+250 điểm` + thưởng tốc độ; đứng sai chỉ bị nảy nhẹ và tự hồi phục ở trung tâm!
  - **Mini-game 2 — Đấu Súng Tri Thức (Solo Laser Shooter):** Tất cả được trang bị súng laser 3D! Bấm `F` / `Click` / nút **🔫 Bắn** để bắn hạ các **Quả cầu Mục tiêu / Drone Vàng** (`+50` / `+120 điểm`) hoặc bắn trúng đối thủ (`+30 điểm` + đẩy lùi).
  - **Mini-game 3 — Đường Chạy 4 Làn kiểu Subway Surfers (4-Lane Runner Quiz):** Toàn bộ 35 nhân vật chạy liên tục trên đường đua 4 làn (**A Đỏ | B Xanh dương | C Vàng | D Xanh lá**). Dùng `A/D`, `←/→`, `1–4` hoặc nút cảm ứng để chuyển làn, `Space` để nhảy qua chướng ngại vật đỏ và lao xuyên **Cổng Đáp Án Đúng** (`+300 điểm`)!
  - **Mini-game 4 — Mưa Bom & Săn Sao Kho Báu (Star Rush + Bomb Dodge):** Nhặt Sao Vàng & Sao Cầu Vồng rơi khắp đấu trường (`+60` / `+150 điểm`) đồng thời né vùng nổ bom đỏ (`-40 điểm`, không âm) trước khi tổng kết **Top Score Champion**!

---

## 2. Chơi Online 35 Người (2 Cách)

### Cách 1: GitHub Pages + PeerJS Online Room (Miễn phí, Không cần Backend)
- Truy cập trực tiếp bản đã deploy: **[https://giabaone281005.github.io/doimoi-pummel-party-3d/](https://giabaone281005.github.io/doimoi-pummel-party-3d/)**
- Host bấm **"🌐 Tạo Phòng Online (35 Người)"** để nhận mã phòng (ví dụ `DM1234`) và link mời `?room=DM1234`.
- Gửi link / mã QR cho tối đa **34 sinh viên** vào bằng điện thoại hoặc laptop → kết nối qua **PeerJS**; các slot trống tự động lấp bằng Bot AI cho đủ 35 người khi bấm Bắt đầu.

### Cách 2: Deploy WebSocket Server (`server.js`) Lên Render / Railway / Fly.io
Thư mục đã có sẵn `package.json`, `render.yaml`, `Dockerfile`, endpoint `GET /health` và WebSocket heartbeat 25s (hỗ trợ đồng bộ `shoot`, `runner_lane`, `score_sync`, `dice_roll`, `use_item`).

---

## 3. Chạy Offline hoặc Mạng LAN
- **Offline (1 Người + 34 Bot AI):** Mở trực tiếp `index.html` trên trình duyệt và bấm **"🚀 Chơi Thử Ngay"**.
- **Mạng LAN:** Chạy `node server.js` trong thư mục dự án rồi gửi địa chỉ `http://<LAN-IP>:3000` cho cả lớp.

---

## 4. Điều Khiển (PC & Mobile)
- **PC:** `WASD` / `↑↓←→` Di chuyển (hoặc chuyển làn Mini-game 3) · `F` / `Click` Bắn súng (Mini-game 2) · `SPACE` Nhảy · `SHIFT` Lướt · `E` Đẩy đối thủ · `R` Tung xúc xắc · `Q` Dùng vật phẩm · `1–4` Chọn ô/làn A/B/C/D.
- **Mobile:** Tự động hiện D-pad + nút **🔫 Bắn / Nhảy / Lướt / Đẩy / Tung xúc xắc / Vật phẩm / A-B-C-D** (có thể chuyển tay bằng nút PC/Mobile trên thanh HUD).
