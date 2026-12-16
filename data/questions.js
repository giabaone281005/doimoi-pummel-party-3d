/**
 * Dữ liệu 72 câu hỏi (12 câu/chặng x 6 chặng) cho Pummel Party 3D v4:
 * "Hành Trình Đổi Mới: Đại Hội XII – XIII"
 */
window.BR_QUESTIONS = {
  title: "Đấu Trường Đổi Mới 3D: Đại Hội XII – XIII",
  subtitle: "Pummel Party 35 Người – Không loại sớm, cao điểm nhất thắng!",
  stages: [
    {
      id: 1,
      presenter: "Bảo",
      title: "Đại hội XII (01/2016): Bối cảnh, Mục tiêu & 6 Nhiệm vụ trọng tâm",
      duration: "2 phút",
      color: "#b91c1c"
    },
    {
      id: 2,
      presenter: "Khoi Nguyen",
      title: "Điểm mới Đại hội XII: CNH–HĐH gắn với Kinh tế tri thức",
      duration: "3 phút",
      color: "#c2410c"
    },
    {
      id: 3,
      presenter: "Thanh Nguyên",
      title: "Đại hội XIII (01/2021): Định hướng 2021–2030 & Tầm nhìn 2045",
      duration: "2.5 phút",
      color: "#1d4ed8"
    },
    {
      id: 4,
      presenter: "Vương",
      title: "Thành tựu Kinh tế công cuộc Đổi mới (Số liệu chính thống)",
      duration: "3 phút",
      color: "#047857"
    },
    {
      id: 5,
      presenter: "Pham An",
      title: "Văn hóa – Xã hội, Đối ngoại & Hạn chế, Nguyên nhân",
      duration: "3 phút",
      color: "#6d28d9"
    },
    {
      id: 6,
      presenter: "Thắng Đoàn",
      title: "5 Bài học kinh nghiệm Đại hội XIII & Liên hệ thực tiễn",
      duration: "2.5 phút",
      color: "#b45309"
    }
  ],
  items: [
    {
      id: "double_dice",
      name: "Xúc Xắc Đôi",
      icon: "🎲",
      desc: "Tung 2 xúc xắc cùng lúc (đi từ 2 đến 12 ô) trong lượt này!"
    },
    {
      id: "magnet",
      name: "Nam Châm Tri Thức",
      icon: "🧲",
      desc: "Hút +150 điểm từ người dẫn đầu hoặc nhận ngay +150 điểm thưởng."
    },
    {
      id: "bomb",
      name: "Pháo Cản Đường",
      icon: "💣",
      desc: "Làm đối thủ gần nhất bị choáng và mất 100 điểm (nếu không có Khiên)."
    },
    {
      id: "shield",
      name: "Khiên Bảo Vệ",
      icon: "🛡️",
      desc: "Chặn hoàn toàn 1 lần dính Ô Bẫy hoặc Pháo Cản Đường từ đối thủ."
    }
  ],
  boardTiles: [
    // Chặng 1: Đại hội XII (Ô 0-4)
    { index: 0, stageId: 1, type: "boost", label: "Xuất phát XII" },
    { index: 1, stageId: 1, type: "quiz", label: "Mục tiêu XII" },
    { index: 2, stageId: 1, type: "item", label: "Kho Vật Phẩm" },
    { index: 3, stageId: 1, type: "trap", label: "Bẫy Suy Thoái" },
    { index: 4, stageId: 1, type: "trophy", label: "Cúp XII" },
    // Chặng 2: CNH-HĐH & Kinh tế tri thức (Ô 5-9)
    { index: 5, stageId: 2, type: "quiz", label: "Kinh tế Tri thức" },
    { index: 6, stageId: 2, type: "boost", label: "Đột phá TFP" },
    { index: 7, stageId: 2, type: "item", label: "Kho Sáng Tạo" },
    { index: 8, stageId: 2, type: "trap", label: "Bẫy Chiều Rộng" },
    { index: 9, stageId: 2, type: "trophy", label: "Cúp Tri Thức" },
    // Chặng 3: Đại hội XIII & Tầm nhìn 2045 (Ô 10-14)
    { index: 10, stageId: 3, type: "quiz", label: "Mốc 2025–2030" },
    { index: 11, stageId: 3, type: "item", label: "Kho Chuyển Đổi Số" },
    { index: 12, stageId: 3, type: "boost", label: "Khát Vọng 2045" },
    { index: 13, stageId: 3, type: "trap", label: "Thách Thức Mới" },
    { index: 14, stageId: 3, type: "trophy", label: "Cúp XIII" },
    // Chặng 4: Thành tựu Kinh tế (Ô 15-19)
    { index: 15, stageId: 4, type: "quiz", label: "Số Liệu GDP" },
    { index: 16, stageId: 4, type: "boost", label: "Xuất Siêu Kỷ Lục" },
    { index: 17, stageId: 4, type: "item", label: "Kho Hội Nhập" },
    { index: 18, stageId: 4, type: "trap", label: "Cú Sốc COVID" },
    { index: 19, stageId: 4, type: "trophy", label: "Cúp Kinh Tế" },
    // Chặng 5: Văn hóa - Xã hội & Hạn chế (Ô 20-24)
    { index: 20, stageId: 5, type: "quiz", label: "Cơ Đồ & Vị Thế" },
    { index: 21, stageId: 5, type: "item", label: "Kho An Sinh" },
    { index: 22, stageId: 5, type: "trap", label: "Khâu Tổ Chức Yếu" },
    { index: 23, stageId: 5, type: "boost", label: "Đối Ngoại Rộng" },
    { index: 24, stageId: 5, type: "trophy", label: "Cúp Văn Hóa" },
    // Chặng 6: 5 Bài học & Liên hệ (Ô 25-29)
    { index: 25, stageId: 6, type: "quiz", label: "Dân Là Gốc" },
    { index: 26, stageId: 6, type: "item", label: "Kho Thể Chế" },
    { index: 27, stageId: 6, type: "boost", label: "Đoàn Kết Sức Mạnh" },
    { index: 28, stageId: 6, type: "trap", label: "Tự Mãn Chủ Quan" },
    { index: 29, stageId: 6, type: "trophy", label: "Cúp Đổi Mới" }
  ],
  questions: [
    // ==================== CHẶNG 1: BẢO (12 câu: ans 0x3, 1x3, 2x3, 3x3) ====================
    {
      id: "q1_1",
      stageId: 1,
      prompt: "Đại hội XII của Đảng diễn ra vào thời gian nào và tại đâu?",
      options: [
        "Tháng 01/2016 tại Hà Nội (20–28/01/2016)",
        "Tháng 01/2011 tại Hà Nội",
        "Tháng 01/2021 tại Hà Nội",
        "Tháng 04/2006 tại TP. Hồ Chí Minh"
      ],
      answer: 0,
      explanation: "Văn kiện Đại hội XII: Đại hội diễn ra từ ngày 20 đến 28/01/2016 tại Hà Nội, đánh dấu 30 năm Đổi mới."
    },
    {
      id: "q1_2",
      stageId: 1,
      prompt: "Bối cảnh quốc tế nổi bật khi tiến hành Đại hội XII (01/2016) là gì?",
      options: [
        "Thế giới hòa bình tuyệt đối, không còn xung đột cục bộ",
        "Toàn cầu hóa, cách mạng công nghiệp mới và cạnh tranh chiến lược gay gắt",
        "Chiến tranh lạnh vừa mới bắt đầu bùng phát trở lại",
        "Việt Nam chưa thiết lập quan hệ ngoại giao với các nước lớn"
      ],
      answer: 1,
      explanation: "Văn kiện Đại hội XII nhận định hòa bình, hợp tác là xu thế lớn nhưng cạnh tranh chiến lược, tranh chấp chủ quyền diễn biến phức tạp."
    },
    {
      id: "q1_3",
      stageId: 1,
      prompt: "Thành tố đầu tiên trong Chủ đề Đại hội XII nhấn mạnh nội dung nào?",
      options: [
        "Mở rộng nhanh quy mô doanh nghiệp nhà nước",
        "Tạm dừng hội nhập để ổn định thị trường nội địa",
        "Tăng cường xây dựng Đảng trong sạch, vững mạnh",
        "Ưu tiên phát triển công nghiệp nặng truyền thống"
      ],
      answer: 2,
      explanation: "Chủ đề Đại hội XII mở đầu bằng: 'Tăng cường xây dựng Đảng trong sạch, vững mạnh; phát huy sức mạnh toàn dân tộc và dân chủ XHCN'."
    },
    {
      id: "q1_4",
      stageId: 1,
      prompt: "So với Đại hội XI, Đại hội XII điều chỉnh mục tiêu công nghiệp hóa ra sao?",
      options: [
        "Khẳng định năm 2020 đã hoàn tất toàn bộ CNH–HĐH",
        "Bỏ mục tiêu CNH–HĐH để chuyển sang kinh tế thuần nông",
        "Đặt mục tiêu thu nhập cao ngay trong năm 2020",
        "Phấn đấu sớm đưa nước ta cơ bản trở thành nước công nghiệp theo hướng hiện đại"
      ],
      answer: 3,
      explanation: "Đại hội XII điều chỉnh thực tế từ 'đến năm 2020' sang 'phấn đấu sớm đưa nước ta cơ bản trở thành nước công nghiệp theo hướng hiện đại'."
    },
    {
      id: "q1_5",
      stageId: 1,
      prompt: "Trong 6 nhiệm vụ trọng tâm Đại hội XII, nhiệm vụ số 1 tập trung vào vấn đề gì?",
      options: [
        "Xây dựng, chỉnh đốn Đảng; ngăn chặn suy thoái, 'tự diễn biến', 'tự chuyển hóa'",
        "Tăng biên chế hành chính ở các địa phương",
        "Giảm tỷ trọng đầu tư cho giáo dục và y tế",
        "Quốc hữu hóa toàn bộ doanh nghiệp tư nhân"
      ],
      answer: 0,
      explanation: "Nhiệm vụ trọng tâm 1 của Đại hội XII nhấn mạnh chỉnh đốn Đảng, chống suy thoái tư tưởng, đạo đức, lối sống và xây dựng cán bộ cấp chiến lược."
    },
    {
      id: "q1_6",
      stageId: 1,
      prompt: "Nhiệm vụ trọng tâm số 2 của Đại hội XII đề cập nội dung cốt lõi nào?",
      options: [
        "Mở rộng thêm nhiều tầng nấc trung gian quản lý",
        "Xây dựng tổ chức bộ máy tinh gọn, hiệu lực, hiệu quả; chống tham nhũng",
        "Chỉ kiểm tra kinh tế, không xử lý tiêu cực nội bộ",
        "Xóa bỏ hoàn toàn cơ chế phân cấp địa phương"
      ],
      answer: 1,
      explanation: "Nhiệm vụ trọng tâm 2 Đại hội XII yêu cầu tinh gọn bộ máy hệ thống chính trị, nâng cao hiệu lực và đẩy mạnh phòng chống tham nhũng, lãng phí."
    },
    {
      id: "q1_7",
      stageId: 1,
      prompt: "Nhiệm vụ trọng tâm số 3 của Đại hội XII gắn 3 đột phá chiến lược với yêu cầu nào?",
      options: [
        "Quay lại cơ chế bao cấp để kiềm chế lạm phát",
        "Hạn chế thu hút vốn đầu tư trực tiếp nước ngoài",
        "Cơ cấu lại nền kinh tế gắn đổi mới mô hình tăng trưởng, đẩy mạnh CNH–HĐH",
        "Tăng khai thác tài nguyên thô làm động lực chính"
      ],
      answer: 2,
      explanation: "Nhiệm vụ trọng tâm 3 Đại hội XII kết hợp 3 đột phá chiến lược với cơ cấu lại nền kinh tế, đổi mới mô hình tăng trưởng và CNH–HĐH."
    },
    {
      id: "q1_8",
      stageId: 1,
      prompt: "Nhiệm vụ trọng tâm số 4 của Đại hội XII xác định nhiệm vụ bảo vệ Tổ quốc thế nào?",
      options: [
        "Chỉ bảo vệ biên giới đất liền, bỏ qua không gian mạng",
        "Phó mặc an ninh quốc gia cho các tổ chức khu vực",
        "Giảm đầu tư hiện đại hóa lực lượng vũ trang",
        "Kiên quyết, kiên trì bảo vệ độc lập, chủ quyền, giữ môi trường hòa bình"
      ],
      answer: 3,
      explanation: "Nhiệm vụ trọng tâm 4 Đại hội XII khẳng định kiên quyết, kiên trì bảo vệ vững chắc độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ."
    },
    {
      id: "q1_9",
      stageId: 1,
      prompt: "Nhiệm vụ trọng tâm số 5 và số 6 của Đại hội XII nhấn mạnh yếu tố trung tâm nào?",
      options: [
        "Chăm lo đời sống nhân dân, an sinh xã hội và phát huy nhân tố con người",
        "Chỉ ưu tiên tăng trưởng GDP, giải quyết xã hội sau",
        "Thu hẹp quyền làm chủ của nhân dân ở cơ sở",
        "Hạn chế phát triển văn hóa truyền thống dân tộc"
      ],
      answer: 0,
      explanation: "Nhiệm vụ 5 & 6 Đại hội XII đặt mục tiêu nâng cao đời sống nhân dân, bảo đảm an sinh xã hội, phát huy dân chủ XHCN và đại đoàn kết dân tộc."
    },
    {
      id: "q1_10",
      stageId: 1,
      prompt: "Đại hội XII đề ra chỉ tiêu tốc độ tăng trưởng GDP bình quân giai đoạn 2016–2020 là bao nhiêu?",
      options: [
        "Khoảng 3% – 4%/năm",
        "Khoảng 6,5% – 7%/năm",
        "Khoảng 12% – 14%/năm",
        "Dưới 2%/năm"
      ],
      answer: 1,
      explanation: "Nghị quyết Đại hội XII đặt mục tiêu tăng trưởng GDP bình quân 5 năm (2016–2020) đạt 6,5% – 7%/năm, giữ vững ổn định kinh tế vĩ mô."
    },
    {
      id: "q1_11",
      stageId: 1,
      prompt: "Ba đột phá chiến lược được Đại hội XII tiếp tục xác định thực hiện gồm những trụ cột nào?",
      options: [
        "Thể chế thị trường; Thuế quan cao; Đô thị hóa tự phát",
        "Khai thác mỏ; Nông nghiệp tự cung; Lao động phổ thông",
        "Thể chế kinh tế thị trường XHCN; Nhân lực chất lượng cao; Kết cấu hạ tầng",
        "Quản lý hành chính tập trung; Trợ cấp giá; Độc quyền nhà nước"
      ],
      answer: 2,
      explanation: "Đại hội XII tiếp tục 3 đột phá: hoàn thiện thể chế KTTT định hướng XHCN, phát triển nguồn nhân lực (giáo dục–đào tạo) và hạ tầng đồng bộ."
    },
    {
      id: "q1_12",
      stageId: 1,
      prompt: "Mục tiêu tổng quát của Đại hội XII về đối ngoại là gì?",
      options: [
        "Đóng cửa nền kinh tế để tự lực hoàn toàn",
        "Chỉ hợp tác với một khối kinh tế duy nhất",
        "Cắt giảm quan hệ đa phương để giảm chi phí",
        "Chủ động, tích cực hội nhập quốc tế, nâng cao vị thế và uy tín đất nước"
      ],
      answer: 3,
      explanation: "Văn kiện Đại hội XII xác định giữ gìn hòa bình, ổn định, chủ động và tích cực hội nhập quốc tế để phát triển và nâng cao vị thế Việt Nam."
    },

    // ==================== CHẶNG 2: KHOI NGUYEN (12 câu: ans 0x3, 1x3, 2x3, 3x3) ====================
    {
      id: "q2_1",
      stageId: 2,
      prompt: "Điểm mới cốt lõi của Đại hội XII về mô hình tăng trưởng kinh tế là gì?",
      options: [
        "Chuyển từ chiều rộng sang kết hợp rộng–sâu, lấy chiều sâu làm chủ đạo",
        "Chỉ dựa vào mở rộng vốn đầu tư công và khai thác khoáng sản",
        "Duy trì tăng trưởng dựa vào lao động phổ thông giá rẻ",
        "Ngừng chuyển dịch cơ cấu kinh tế để giữ ổn định"
      ],
      answer: 0,
      explanation: "Đại hội XII yêu cầu đổi mới mô hình tăng trưởng theo chiều sâu, nâng cao năng suất, chất lượng, hiệu quả và sức cạnh tranh."
    },
    {
      id: "q2_2",
      stageId: 2,
      prompt: "Theo Đại hội XII, CNH–HĐH gắn với kinh tế tri thức lấy yếu tố nào làm động lực chủ yếu?",
      options: [
        "Tài nguyên thiên nhiên và đất đai chưa khai thác",
        "Khoa học, công nghệ, tri thức và nguồn nhân lực chất lượng cao",
        "Vay vốn ưu đãi nước ngoài để bù đắp ngân sách",
        "Tăng thuế nhập khẩu nhằm bảo hộ tuyệt đối"
      ],
      answer: 1,
      explanation: "Văn kiện Đại hội XII khẳng định đẩy mạnh CNH–HĐH gắn kinh tế tri thức, lấy KH–CN, tri thức và nhân lực chất lượng cao làm động lực chủ yếu."
    },
    {
      id: "q2_3",
      stageId: 2,
      prompt: "Chỉ tiêu đóng góp của TFP (năng suất các nhân tố tổng hợp) giai đoạn 2016–2020 là bao nhiêu?",
      options: [
        "Khoảng 5% – 10%",
        "Khoảng 15% – 20%",
        "Khoảng 30% – 35%",
        "Khoảng 75% – 85%"
      ],
      answer: 2,
      explanation: "Đại hội XII đặt chỉ tiêu đóng góp của TFP vào tăng trưởng GDP giai đoạn 2016–2020 đạt khoảng 30–35%, phản ánh vai trò đổi mới sáng tạo."
    },
    {
      id: "q2_4",
      stageId: 2,
      prompt: "So với trước đây, Đại hội XII xác định vai trò của 'Kinh tế tư nhân' như thế nào?",
      options: [
        "Chỉ là thành phần phụ trợ không quan trọng",
        "Cần thu hẹp dần để nhường chỗ cho hợp tác xã",
        "Không được tham gia các lĩnh vực công nghệ cao",
        "Là một động lực quan trọng của nền kinh tế"
      ],
      answer: 3,
      explanation: "Đại hội XII và Hội nghị TW5 khóa XII khẳng định kinh tế tư nhân là một động lực quan trọng của nền kinh tế thị trường định hướng XHCN."
    },
    {
      id: "q2_5",
      stageId: 2,
      prompt: "Trong CNH–HĐH công nghiệp theo Đại hội XII, nhóm ngành nào được ưu tiên phát triển?",
      options: [
        "Công nghiệp chế biến, chế tạo, công nghiệp hỗ trợ, công nghệ cao và sạch",
        "Chỉ phát triển khai thác than đá và dầu thô xuất khẩu",
        "Loại bỏ hoàn toàn ngành công nghiệp hỗ trợ",
        "Tập trung gia công thủ công không cần tự động hóa"
      ],
      answer: 0,
      explanation: "Đại hội XII định hướng phát triển các ngành công nghiệp nền tảng, chế biến chế tạo, công nghiệp hỗ trợ và ứng dụng công nghệ cao."
    },
    {
      id: "q2_6",
      stageId: 2,
      prompt: "Định hướng CNH–HĐH nông nghiệp, nông thôn của Đại hội XII gắn với chương trình nào?",
      options: [
        "Thu hẹp diện tích nông thôn để xây khu công nghiệp nặng",
        "Xây dựng nông thôn mới, nông nghiệp sạch, công nghệ cao, giá trị gia tăng lớn",
        "Xóa bỏ kinh tế trang trại và hợp tác xã nông nghiệp",
        "Nhập khẩu toàn bộ lương thực để chuyển lao động sang dịch vụ"
      ],
      answer: 1,
      explanation: "Đại hội XII coi trọng CNH–HĐH nông nghiệp, nông thôn gắn với xây dựng nông thôn mới và phát triển nông nghiệp ứng dụng công nghệ cao."
    },
    {
      id: "q2_7",
      stageId: 2,
      prompt: "Trong lĩnh vực dịch vụ, Đại hội XII ưu tiên phát triển các ngành có đặc điểm gì?",
      options: [
        "Dịch vụ truyền thống quy mô nhỏ lẻ, manh mún",
        "Giảm tỷ trọng dịch vụ logistics và tài chính",
        "Hàm lượng tri thức và công nghệ cao (tài chính, logistics, CNTT...)",
        "Chỉ tập trung vào kinh doanh bất động sản nghỉ dưỡng"
      ],
      answer: 2,
      explanation: "Văn kiện Đại hội XII nhấn mạnh phát triển nhanh các ngành dịch vụ có hàm lượng tri thức, công nghệ cao và giá trị gia tăng lớn."
    },
    {
      id: "q2_8",
      stageId: 2,
      prompt: "Vì sao Đại hội XII nhấn mạnh phải 'cơ cấu lại tổng thể nền kinh tế'?",
      options: [
        "Vì nền kinh tế không cần hội nhập chuỗi giá trị toàn cầu",
        "Để quay lại mô hình kế hoạch hóa tập trung",
        "Để giảm tốc độ tăng năng suất lao động xã hội",
        "Khắc phục tăng trưởng dựa vào vốn, tài nguyên và tránh bẫy thu nhập trung bình"
      ],
      answer: 3,
      explanation: "Cơ cấu lại nền kinh tế (đầu tư công, DNNN, ngân hàng) giúp nâng cao hiệu quả phân bổ nguồn lực, thoát bẫy thu nhập trung bình."
    },
    {
      id: "q2_9",
      stageId: 2,
      prompt: "Quan điểm của Đại hội XII về mối quan hệ giữa kinh tế tri thức và hội nhập quốc tế là gì?",
      options: [
        "Kết hợp nguồn lực con người Việt Nam với tri thức mới nhất của nhân loại",
        "Từ chối chuyển giao công nghệ từ doanh nghiệp FDI",
        "Chỉ tự nghiên cứu khép kín trong phạm vi quốc gia",
        "Đợi hoàn thành CNH cổ điển mới phát triển kinh tế tri thức"
      ],
      answer: 0,
      explanation: "Văn kiện XII chỉ rõ CNH–HĐH rút ngắn phải kết hợp hiệu quả sức mạnh con người Việt Nam với tri thức tiên tiến của nhân loại."
    },
    {
      id: "q2_10",
      stageId: 2,
      prompt: "Yêu cầu nâng cao năng lực độc lập, tự chủ của nền kinh tế trong Đại hội XII dựa trên cơ sở nào?",
      options: [
        "Cắt đứt giao thương với các nền kinh tế lớn",
        "Nâng cao năng suất, chất lượng, sức cạnh tranh và làm chủ công nghệ lõi",
        "Tăng hàng rào thuế quan lên mức tối đa",
        "Chỉ sản xuất hàng tiêu dùng nội địa giản đơn"
      ],
      answer: 1,
      explanation: "Độc lập, tự chủ kinh tế trong hội nhập gắn với nội lực vững mạnh, khoa học–công nghệ và năng lực cạnh tranh quốc tế."
    },
    {
      id: "q2_11",
      stageId: 2,
      prompt: "Trong đổi mới giáo dục – đào tạo phục vụ kinh tế tri thức, Đại hội XII nhấn mạnh điều gì?",
      options: [
        "Chỉ đào tạo lý thuyết, giảm thực hành nghề nghiệp",
        "Giảm chỉ tiêu đào tạo nhân lực công nghệ thông tin",
        "Đổi mới căn bản GD–ĐT gắn nhu cầu thị trường và đổi mới sáng tạo",
        "Hạn chế sinh viên tiếp cận ngoại ngữ và tin học"
      ],
      answer: 2,
      explanation: "Đột phá chiến lược thứ 2 của Đại hội XII là đổi mới căn bản giáo dục–đào tạo, phát triển nguồn nhân lực chất lượng cao."
    },
    {
      id: "q2_12",
      stageId: 2,
      prompt: "Chỉ tiêu tỷ trọng lao động qua đào tạo vào năm 2020 được Đại hội XII đặt ra khoảng bao nhiêu?",
      options: [
        "Khoảng 15% – 20%",
        "Khoảng 30% – 35%",
        "Khoảng 95% – 100%",
        "Khoảng 65% – 70%"
      ],
      answer: 3,
      explanation: "Nghị quyết Đại hội XII đề ra chỉ tiêu tỷ lệ lao động qua đào tạo đến năm 2020 đạt khoảng 65–70% nhằm đáp ứng yêu cầu CNH–HĐH."
    },

    // ==================== CHẶNG 3: THANH NGUYÊN (12 câu: ans 0x3, 1x3, 2x3, 3x3) ====================
    {
      id: "q3_1",
      stageId: 3,
      prompt: "Mục tiêu phát triển đất nước đến năm 2025 theo Nghị quyết Đại hội XIII (01/2021) là gì?",
      options: [
        "Đang phát triển, công nghiệp hướng hiện đại, vượt thu nhập trung bình thấp",
        "Nước phát triển có thu nhập cao hàng đầu châu Á",
        "Nước đang phát triển có công nghiệp hiện đại, thu nhập trung bình cao",
        "Hoàn thành quá trình công nghiệp hóa hoàn toàn"
      ],
      answer: 0,
      explanation: "Đại hội XIII xác định mốc 2025 (50 năm thống nhất đất nước): vượt qua mức thu nhập trung bình thấp, GDP/người đạt ~4.700–5.000 USD."
    },
    {
      id: "q3_2",
      stageId: 3,
      prompt: "Mục tiêu đến năm 2030 (kỷ niệm 100 năm thành lập Đảng) của Đại hội XIII là gì?",
      options: [
        "Vượt qua mức thu nhập trung bình thấp",
        "Nước đang phát triển, có công nghiệp hiện đại, thu nhập trung bình cao",
        "Trở thành nước phát triển, có thu nhập cao",
        "Thoát khỏi nhóm nước kém phát triển"
      ],
      answer: 1,
      explanation: "Văn kiện Đại hội XIII đặt mục tiêu năm 2030 Việt Nam là nước đang phát triển, có công nghiệp hiện đại, thu nhập trung bình cao."
    },
    {
      id: "q3_3",
      stageId: 3,
      prompt: "Tầm nhìn đến năm 2045 (kỷ niệm 100 năm thành lập nước) của Đại hội XIII là gì?",
      options: [
        "Đạt mức thu nhập trung bình thấp",
        "Đạt mức thu nhập trung bình cao",
        "Trở thành nước phát triển, có thu nhập cao theo định hướng XHCN",
        "Bắt đầu quá trình hội nhập kinh tế quốc tế"
      ],
      answer: 2,
      explanation: "Tầm nhìn 2045 của Đại hội XIII hướng tới đưa Việt Nam trở thành nước phát triển, thu nhập cao, phồn vinh, hạnh phúc."
    },
    {
      id: "q3_4",
      stageId: 3,
      prompt: "Mức GDP bình quân đầu người mục tiêu đến năm 2025 trong Nghị quyết Đại hội XIII là bao nhiêu?",
      options: [
        "Khoảng 1.500 – 2.000 USD",
        "Khoảng 2.750 – 3.000 USD",
        "Khoảng 12.000 – 15.000 USD",
        "Khoảng 4.700 – 5.000 USD"
      ],
      answer: 3,
      explanation: "Nghị quyết Đại hội XIII đề ra chỉ tiêu GDP bình quân đầu người đến năm 2025 đạt khoảng 4.700 – 5.000 USD."
    },
    {
      id: "q3_5",
      stageId: 3,
      prompt: "Phân biệt ĐÚNG giữa 'Thành tựu đã đạt' và 'Mục tiêu' tại thời điểm Đại hội XIII (2021):",
      options: [
        "Thành tựu: Đạt thu nhập trung bình; Mục tiêu 2045: Phát triển, thu nhập cao",
        "Thành tựu: Đã đạt thu nhập cao; Mục tiêu 2045: Thu nhập trung bình",
        "Thành tựu: GDP/người vượt 10.000 USD năm 2020; Mục tiêu: Giữ nguyên mức cũ",
        "Cả Thành tựu và Mục tiêu đều chỉ là khẩu hiệu không có chỉ tiêu"
      ],
      answer: 0,
      explanation: "Năm 2020 Việt Nam đạt thu nhập trung bình (~2.750 USD/người); còn nước phát triển thu nhập cao là tầm nhìn chiến lược đến năm 2045."
    },
    {
      id: "q3_6",
      stageId: 3,
      prompt: "Điểm kế thừa và phát triển mới của Đại hội XIII so với Đại hội XII về động lực tăng trưởng là gì?",
      options: [
        "Xóa bỏ khu vực kinh tế tư nhân trong nước",
        "Nhấn mạnh chuyển đổi số, kinh tế số, xã hội số và khát vọng phát triển",
        "Ngừng thực hiện 3 đột phá chiến lược",
        "Quay lại mô hình kinh tế hiện vật"
      ],
      answer: 1,
      explanation: "Đại hội XIII bổ sung nội hàm mới cho 3 đột phá chiến lược: thúc đẩy chuyển đổi số quốc gia, phát triển kinh tế số, đổi mới sáng tạo."
    },
    {
      id: "q3_7",
      stageId: 3,
      prompt: "Chủ đề Đại hội XIII nhấn mạnh khơi dậy yếu tố tinh thần nào để phát triển đất nước?",
      options: [
        "Tâm lý an phận, giữ nguyên hiện trạng",
        "Chủ nghĩa địa phương cục bộ",
        "Khát vọng phát triển đất nước phồn vinh, hạnh phúc và ý chí tự cường dân tộc",
        "Tư duy trông chờ, ỷ lại vào viện trợ bên ngoài"
      ],
      answer: 2,
      explanation: "Chủ đề Đại hội XIII nêu rõ: 'Khơi dậy khát vọng phát triển đất nước, phát huy ý chí, sức mạnh đại đoàn kết toàn dân tộc kết hợp sức mạnh thời đại'."
    },
    {
      id: "q3_8",
      stageId: 3,
      prompt: "Bối cảnh đặc biệt tác động trực tiếp đến Đại hội XIII (01/2021) là sự kiện toàn cầu nào?",
      options: [
        "Khủng hoảng dầu mỏ năm 1973",
        "Sự ra đời của Hiệp hội ASEAN năm 1967",
        "Cuộc khủng hoảng tài chính châu Á 1997",
        "Đại dịch COVID-19 và cuộc Cách mạng công nghiệp lần thứ tư"
      ],
      answer: 3,
      explanation: "Đại hội XIII diễn ra trong bối cảnh đại dịch COVID-19 gây suy thoái toàn cầu cùng tác động mạnh mẽ của Cách mạng công nghiệp 4.0."
    },
    {
      id: "q3_9",
      stageId: 3,
      prompt: "Trong định hướng phát triển đất nước 2021–2030, Đại hội XIII bổ sung cụm từ nào về bảo vệ môi trường?",
      options: [
        "Chủ động thích ứng biến đổi khí hậu, phát triển kinh tế xanh, tuần hoàn",
        "Ưu tiên tăng trưởng công nghiệp nặng bằng mọi giá",
        "Không cần đánh giá tác động môi trường các dự án",
        "Dừng phát triển năng lượng tái tạo"
      ],
      answer: 0,
      explanation: "Đại hội XIII nhấn mạnh quản lý tài nguyên, bảo vệ môi trường, thích ứng biến đổi khí hậu và chuyển sang kinh tế xanh, kinh tế tuần hoàn."
    },
    {
      id: "q3_10",
      stageId: 3,
      prompt: "Đột phá chiến lược về kết cấu hạ tầng trong Đại hội XIII có điểm nhấn mới nào so với Đại hội XII?",
      options: [
        "Chỉ xây dựng đường giao thông nông thôn",
        "Ưu tiên hạ tầng số, chuyển đổi số, năng lượng và giao thông trọng điểm",
        "Ngừng đầu tư hạ tầng viễn thông và mạng 5G",
        "Giảm đầu tư cảng biển và sân bay quốc tế"
      ],
      answer: 1,
      explanation: "Đại hội XIII bổ sung hạ tầng số, công nghệ thông tin, năng lượng và các công trình giao thông chiến lược (cao tốc Bắc–Nam, sân bay Long Thành)."
    },
    {
      id: "q3_11",
      stageId: 3,
      prompt: "Chỉ tiêu tốc độ tăng trưởng GDP bình quân giai đoạn 2021–2025 theo Đại hội XIII là bao nhiêu?",
      options: [
        "Khoảng 3% – 3,5%/năm",
        "Khoảng 4% – 4,5%/năm",
        "Khoảng 6,5% – 7%/năm",
        "Khoảng 15%/năm"
      ],
      answer: 2,
      explanation: "Nghị quyết Đại hội XIII đặt mục tiêu tăng trưởng kinh tế bình quân 5 năm (2021–2025) đạt khoảng 6,5% – 7%/năm."
    },
    {
      id: "q3_12",
      stageId: 3,
      prompt: "Theo Đại hội XIII, mục tiêu tỷ trọng kinh tế số trong GDP đến năm 2025 và 2030 lần lượt là:",
      options: [
        "5% (2025) và 10% (2030)",
        "10% (2025) và 15% (2030)",
        "50% (2025) và 80% (2030)",
        "Khoảng 20% (2025) và khoảng 30% (2030)"
      ],
      answer: 3,
      explanation: "Đại hội XIII và Chiến lược chuyển đổi số quốc gia đặt mục tiêu kinh tế số đạt khoảng 20% GDP vào năm 2025 và 30% GDP vào năm 2030."
    },

    // ==================== CHẶNG 4: VƯƠNG (12 câu: ans 0x3, 1x3, 2x3, 3x3) ====================
    {
      id: "q4_1",
      stageId: 4,
      prompt: "Sau 35 năm Đổi mới (1986–2020), quy mô GDP danh nghĩa Việt Nam tăng gấp khoảng bao nhiêu lần?",
      options: [
        "Tăng hơn 40 lần (từ ~8 tỷ USD năm 1986 lên ~346,6 tỷ USD năm 2020)",
        "Chỉ tăng khoảng 3 lần (lên ~24 tỷ USD)",
        "Tăng khoảng 10 lần (lên ~80 tỷ USD)",
        "Không thay đổi do ảnh hưởng của dịch bệnh"
      ],
      answer: 0,
      explanation: "Theo số liệu chuẩn hóa GSO/World Bank, GDP danh nghĩa Việt Nam tăng từ ~8 tỷ USD (1986) lên 346,62 tỷ USD (2020), lọt top 40 thế giới."
    },
    {
      id: "q4_2",
      stageId: 4,
      prompt: "Theo GSO và Văn kiện Đại hội XIII, thu nhập bình quân đầu người năm 2020 đạt khoảng bao nhiêu?",
      options: [
        "Dưới 300 USD/năm",
        "Khoảng 2.750 USD/năm (tăng mạnh từ dưới 150 USD đầu Đổi mới)",
        "Khoảng 12.000 USD/năm",
        "Khoảng 500 USD/năm"
      ],
      answer: 1,
      explanation: "Văn kiện Đại hội XIII ghi nhận GDP bình quân đầu người năm 2020 đạt ~2.750 USD (tính theo quy mô điều chỉnh của GSO/WB đạt trên 3.500 USD)."
    },
    {
      id: "q4_3",
      stageId: 4,
      prompt: "Tổng kim ngạch Xuất nhập khẩu Việt Nam năm 2020 (theo Tổng cục Thống kê) đạt mốc nào?",
      options: [
        "Khoảng 50 tỷ USD",
        "Khoảng 157 tỷ USD",
        "Khoảng 545,3 tỷ USD (tăng từ ~3 tỷ USD năm 1986)",
        "Khoảng 95 tỷ USD"
      ],
      answer: 2,
      explanation: "Theo Tổng cục Thống kê (GSO), tổng kim ngạch XNK năm 2020 đạt ~545,3 tỷ USD, đưa Việt Nam vào nhóm 20 nền kinh tế hàng đầu về thương mại."
    },
    {
      id: "q4_4",
      stageId: 4,
      prompt: "Bước ngoặt lớn nhất của cán cân thương mại Việt Nam giai đoạn 2016–2020 là gì?",
      options: [
        "Nhập siêu tăng vọt gấp đôi so với năm 2010",
        "Chỉ xuất khẩu gạo và dầu thô, không xuất khẩu hàng công nghiệp",
        "Ngừng giao thương với thị trường châu Âu và Mỹ",
        "Chuyển từ nhập siêu kéo dài sang xuất siêu liên tục (năm 2020 >19 tỷ USD)"
      ],
      answer: 3,
      explanation: "Theo GSO, cán cân thương mại chuyển sang xuất siêu 5 năm liên tiếp (2016–2020), riêng năm 2020 đạt mức xuất siêu kỷ lục trên 19 tỷ USD."
    },
    {
      id: "q4_5",
      stageId: 4,
      prompt: "Trong cơ cấu hàng xuất khẩu năm 2020, nhóm hàng nào chiếm tỷ trọng áp đảo (>85%)?",
      options: [
        "Hàng công nghiệp chế biến, chế tạo",
        "Khoáng sản thô chưa qua chế biến",
        "Lâm sản khai thác tự nhiên",
        "Hàng thủ công mỹ nghệ truyền thống"
      ],
      answer: 0,
      explanation: "Cơ cấu xuất khẩu chuyển dịch tích cực khi nhóm hàng công nghiệp chế biến, chế tạo chiếm trên 85% tổng kim ngạch xuất khẩu năm 2020."
    },
    {
      id: "q4_6",
      stageId: 4,
      prompt: "Theo Văn kiện Đại hội XIII và GSO/WB, tỷ lệ hộ nghèo đa chiều năm 2020 đã giảm xuống mức nào?",
      options: [
        "Giảm xuống còn khoảng 25%",
        "Giảm sâu xuống dưới 3% (từ mức >58% đầu thập niên 1990)",
        "Vẫn giữ nguyên ở mức 40%",
        "Tăng lên 18% do tác động đô thị hóa"
      ],
      answer: 1,
      explanation: "Tỷ lệ hộ nghèo giảm ấn tượng từ >58% (1993) xuống dưới 3% theo chuẩn nghèo đa chiều vào năm 2020, được Liên hợp quốc đánh giá cao."
    },
    {
      id: "q4_7",
      stageId: 4,
      prompt: "Năm 2020 – năm đầu đại dịch COVID-19, tăng trưởng GDP của Việt Nam đạt mức nào?",
      options: [
        "Tăng trưởng âm 5,2%",
        "Đóng băng ở mức 0%",
        "Giữ vững tăng trưởng dương 2,91% (thuộc nhóm cao nhất thế giới)",
        "Tăng trưởng 15% nhờ du lịch quốc tế"
      ],
      answer: 2,
      explanation: "Theo Tổng cục Thống kê (GSO), năm 2020 Việt Nam đạt tăng trưởng GDP dương 2,91% trong khi hầu hết các nền kinh tế lớn suy giảm."
    },
    {
      id: "q4_8",
      stageId: 4,
      prompt: "Tỷ lệ lạm phát ở Việt Nam giai đoạn đầu Đổi mới (1986) so với giai đoạn 2016–2020 thay đổi ra sao?",
      options: [
        "Tăng từ 10% năm 1986 lên 700% năm 2020",
        "Giữ nguyên ở mức 50%/năm trong suốt 35 năm",
        "Không đo lường được chỉ số giá tiêu dùng CPI",
        "Giảm từ mức phi mã >700% (1986) xuống kiểm soát ổn định dưới 4% (2016–2020)"
      ],
      answer: 3,
      explanation: "Việt Nam đã kiểm soát thành công lạm phát từ mức >700% (1986) xuống bình quân dưới 4%/năm giai đoạn 2016–2020 (GSO)."
    },
    {
      id: "q4_9",
      stageId: 4,
      prompt: "Cơ cấu GDP Việt Nam sau 35 năm Đổi mới chuyển dịch theo xu hướng nào?",
      options: [
        "Giảm tỷ trọng nông nghiệp (~14,8% năm 2020), tăng công nghiệp và dịch vụ",
        "Tăng tỷ trọng nông nghiệp lên 70% GDP",
        "Xóa bỏ hoàn toàn khu vực dịch vụ và thương mại",
        "Giữ nguyên tỷ trọng nông nghiệp ở mức 50% GDP"
      ],
      answer: 0,
      explanation: "Theo GSO, tỷ trọng nông–lâm–thủy sản giảm từ >38% (1986) xuống còn ~14,85% (2020), công nghiệp–xây dựng và dịch vụ chiếm >75%."
    },
    {
      id: "q4_10",
      stageId: 4,
      prompt: "Từ nước thiếu lương thực những năm 1980, thành tựu nông nghiệp nổi bật của Việt Nam là gì?",
      options: [
        "Vẫn phải nhập khẩu gạo cứu đói hằng năm",
        "Trở thành nước xuất khẩu hàng đầu gạo, cà phê, điều, tiêu, thủy sản",
        "Chỉ sản xuất đủ tiêu dùng cho các đô thị lớn",
        "Ngừng xuất khẩu thủy sản và nông sản từ năm 2010"
      ],
      answer: 1,
      explanation: "Văn kiện Đại hội XIII khẳng định nông nghiệp bảo đảm vững chắc an ninh lương thực và đưa Việt Nam thành cường quốc xuất khẩu nông sản."
    },
    {
      id: "q4_11",
      stageId: 4,
      prompt: "Đóng góp thực tế của năng suất nhân tố tổng hợp (TFP) vào tăng trưởng GDP giai đoạn 2016–2020 đạt:",
      options: [
        "Chỉ đạt 10%",
        "Chỉ đạt 18%",
        "Vượt mục tiêu, đạt bình quân khoảng 45,2% (cao hơn mức 30–35% đề ra)",
        "Không có đóng góp nào vào tăng trưởng"
      ],
      answer: 2,
      explanation: "Theo báo cáo tổng kết nhiệm kỳ Đại hội XII, đóng góp của TFP giai đoạn 2016–2020 đạt ~45,2%, vượt mục tiêu 30–35% đề ra."
    },
    {
      id: "q4_12",
      stageId: 4,
      prompt: "Việt Nam gia nhập Tổ chức Thương mại Thế giới (WTO) vào năm nào, tạo đà bứt phá xuất khẩu?",
      options: [
        "Năm 1986",
        "Năm 1995",
        "Năm 2020",
        "Năm 2007 (thành viên thứ 150)"
      ],
      answer: 3,
      explanation: "Việt Nam chính thức gia nhập WTO từ tháng 01/2007, mở rộng mạnh mẽ dòng vốn FDI và kim ngạch xuất nhập khẩu."
    },

    // ==================== CHẶNG 5: PHAM AN (12 câu: ans 0x3, 1x3, 2x3, 3x3) ====================
    {
      id: "q5_1",
      stageId: 5,
      prompt: "Nhận định nổi tiếng trong Văn kiện Đại hội XIII về thành tựu 35 năm Đổi mới là câu nào?",
      options: [
        "'Chưa bao giờ có được cơ đồ, tiềm lực, vị thế và uy tín quốc tế như ngày nay'",
        "'Kinh tế nước ta đã vượt qua mọi thách thức và không còn hạn chế'",
        "'Việt Nam đã hoàn tất toàn bộ mục tiêu của thời kỳ quá độ'",
        "'Tăng trưởng kinh tế là thước đo duy nhất của sự phát triển'"
      ],
      answer: 0,
      explanation: "Văn kiện Đại hội XIII khẳng định: 'Đất nước ta chưa bao giờ có được cơ đồ, tiềm lực, vị thế và uy tín quốc tế như ngày nay'."
    },
    {
      id: "q5_2",
      stageId: 5,
      prompt: "Về an sinh xã hội và y tế, tỷ lệ bao phủ Bảo hiểm y tế (BHYT) năm 2020 đạt mức nào?",
      options: [
        "Khoảng 45% dân số",
        "Trên 90% dân số (đạt ~90,85%)",
        "Khoảng 60% dân số",
        "Dưới 30% dân số"
      ],
      answer: 1,
      explanation: "Văn kiện Đại hội XIII ghi nhận độ bao phủ BHYT tăng nhanh từ ~74,7% (2015) lên trên 90% dân số vào năm 2020."
    },
    {
      id: "q5_3",
      stageId: 5,
      prompt: "Về phát triển con người, Chỉ số phát triển con người (HDI) của Việt Nam đến 2020 xếp vào nhóm nào?",
      options: [
        "Nhóm nước có HDI thấp nhất thế giới",
        "Giảm liên tục trong suốt 10 năm",
        "Nhóm nước có mức phát triển con người cao (HDI > 0,700 theo UNDP)",
        "Không được UNDP xếp hạng"
      ],
      answer: 2,
      explanation: "Theo Báo cáo Phát triển Con người của UNDP và Văn kiện XIII, HDI của Việt Nam tăng liên tục, gia nhập nhóm nước có HDI cao (0,704)."
    },
    {
      id: "q5_4",
      stageId: 5,
      prompt: "Thành tựu đối ngoại nổi bật của Việt Nam đến thời điểm Đại hội XIII (2021) là gì?",
      options: [
        "Chỉ có quan hệ ngoại giao với 30 quốc gia",
        "Không tham gia các hiệp định thương mại tự do thế hệ mới",
        "Rút khỏi các diễn đàn đa phương như ASEAN và LHQ",
        "Quan hệ gần 190 nước, ký nhiều FTA thế hệ mới (CPTPP, EVFTA)"
      ],
      answer: 3,
      explanation: "Việt Nam mở rộng quan hệ ngoại giao với gần 190 quốc gia, có mạng lưới đối tác chiến lược/toàn diện và nhiều FTA thế hệ mới."
    },
    {
      id: "q5_5",
      stageId: 5,
      prompt: "Về quốc phòng – an ninh, thành tựu quan trọng được Văn kiện Đại hội XIII khẳng định là gì?",
      options: [
        "Giữ vững độc lập, chủ quyền, ổn định chính trị, tham gia gìn giữ hòa bình",
        "Cắt giảm hoàn toàn lực lượng bảo vệ chủ quyền biển đảo",
        "Chỉ dựa vào liên minh quân sự nước ngoài",
        "Không xây dựng thế trận quốc phòng toàn dân"
      ],
      answer: 0,
      explanation: "Tiềm lực quốc phòng–an ninh được tăng cường; thế trận quốc phòng toàn dân và an ninh nhân dân vững chắc; tham gia tích cực lực lượng gìn giữ hòa bình LHQ."
    },
    {
      id: "q5_6",
      stageId: 5,
      prompt: "Trong các hạn chế về kinh tế, Văn kiện Đại hội XIII chỉ rõ tồn tại lớn nào?",
      options: [
        "Tốc độ xuất khẩu quá nhanh gây thừa ngoại tệ",
        "Năng suất lao động, tính tự chủ và sức chống chịu của nền kinh tế chưa cao",
        "Tỷ lệ tham gia BHYT của người dân quá cao",
        "Doanh nghiệp nhà nước hoạt động hiệu quả tuyệt đối"
      ],
      answer: 1,
      explanation: "Văn kiện XIII thẳng thắn nêu: tăng trưởng chưa tương xứng tiềm năng; năng suất lao động, chất lượng nguồn nhân lực và tính tự chủ còn hạn chế."
    },
    {
      id: "q5_7",
      stageId: 5,
      prompt: "Hạn chế nổi bật về văn hóa – xã hội và môi trường được Văn kiện XIII cảnh báo là gì?",
      options: [
        "Giá trị văn hóa truyền thống đã được phát huy tối đa",
        "Ô nhiễm môi trường đã được xử lý triệt để 100%",
        "Đạo đức một số nơi xuống cấp; quản lý tài nguyên, môi trường còn bất cập",
        "Khoảng cách giàu nghèo không còn tồn tại"
      ],
      answer: 2,
      explanation: "Văn kiện XIII chỉ rõ: văn hóa chưa phát huy đầy đủ vai trò sức mạnh nội sinh; tệ nạn xã hội, an ninh con người và ô nhiễm môi trường còn gây bức xúc."
    },
    {
      id: "q5_8",
      stageId: 5,
      prompt: "Về xây dựng Đảng, khuyết điểm nào được Văn kiện XIII nhấn mạnh là khâu yếu chậm khắc phục?",
      options: [
        "Số lượng văn bản nghị quyết ban hành quá ít",
        "Công tác đối ngoại nhân dân không được quan tâm",
        "Đảng viên không tham gia sinh hoạt chi bộ",
        "'Chỉ đạo và tổ chức thực hiện vẫn là khâu yếu'; tham nhũng còn phức tạp"
      ],
      answer: 3,
      explanation: "Văn kiện Đại hội XIII chỉ rõ: 'Chỉ đạo và tổ chức thực hiện vẫn là khâu yếu, chậm được khắc phục'; tình trạng nể nang, né tránh và tham nhũng vẫn phức tạp."
    },
    {
      id: "q5_9",
      stageId: 5,
      prompt: "Khi phân tích nguyên nhân hạn chế, Văn kiện XIII khẳng định nhóm nguyên nhân nào mang tính quyết định?",
      options: [
        "Nguyên nhân chủ quan là trực tiếp và quyết định nhất",
        "Hoàn toàn do nguyên nhân khách quan từ thiên tai và dịch bệnh",
        "Chỉ do biến động giá năng lượng thế giới",
        "Do quy mô dân số Việt Nam quá nhỏ"
      ],
      answer: 0,
      explanation: "Văn kiện XIII khẳng định tuy có nguyên nhân khách quan (COVID-19, biến động quốc tế), nhưng nguyên nhân chủ quan là trực tiếp và quyết định nhất."
    },
    {
      id: "q5_10",
      stageId: 5,
      prompt: "Đâu là một trong các nguyên nhân chủ quan gây hạn chế được Văn kiện XIII chỉ ra?",
      options: [
        "Biến đổi khí hậu toàn cầu diễn biến cực đoan",
        "Nhận thức chưa sâu, thể chế hóa chậm và người đứng đầu thiếu trách nhiệm",
        "Cạnh tranh chiến lược giữa các cường quốc",
        "Dịch bệnh COVID-19 làm đứt gãy chuỗi cung ứng"
      ],
      answer: 1,
      explanation: "4 nhóm nguyên nhân chủ quan trong Văn kiện XIII gồm: nhận thức chưa sâu, tổ chức thực hiện yếu, buông lỏng quản lý và suy thoái của một bộ phận cán bộ."
    },
    {
      id: "q5_11",
      stageId: 5,
      prompt: "Đâu là nguyên nhân KHÁCH QUAN ảnh hưởng đến kết quả thực hiện Nghị quyết Đại hội XII?",
      options: [
        "Bệnh thành tích, nể nang trong tự phê bình",
        "Thể chế hóa chủ trương của Đảng thành luật pháp còn chậm",
        "Cạnh tranh nước lớn gay gắt, thiên tai bão lũ liên tiếp và đại dịch COVID-19",
        "Chủ nghĩa cá nhân, lợi ích nhóm ở một bộ phận cán bộ"
      ],
      answer: 2,
      explanation: "Nguyên nhân khách quan là những tác động từ bên ngoài và tự nhiên: bất ổn quốc tế, cạnh tranh chiến lược, biến đổi khí hậu và đại dịch COVID-19."
    },
    {
      id: "q5_12",
      stageId: 5,
      prompt: "Mục đích cao nhất của việc Đại hội XIII nhìn thẳng vào sự thật, chỉ rõ hạn chế là gì?",
      options: [
        "Để phủ nhận thành tựu 35 năm Đổi mới",
        "Để trì hoãn các mục tiêu phát triển đến năm 2030",
        "Để quy trách nhiệm riêng cho một địa phương",
        "Tránh chủ quan tự mãn, tạo cơ sở đột phá vào tổ chức thực hiện"
      ],
      answer: 3,
      explanation: "Văn kiện XIII nhấn mạnh 'tuyệt đối không được chủ quan, tự mãn, mất cảnh giác' để có giải pháp siết chặt kỷ cương và nâng cao năng lực thực thi."
    },

    // ==================== CHẶNG 6: THẮNG ĐOÀN (12 câu: ans 0x3, 1x3, 2x3, 3x3) ====================
    {
      id: "q6_1",
      stageId: 6,
      prompt: "Trong Bài học số 1 của Đại hội XIII về xây dựng Đảng, khâu nào được gọi là 'then chốt của then chốt'?",
      options: [
        "Công tác cán bộ (xây dựng đội ngũ cán bộ chiến lược và người đứng đầu)",
        "Công tác xây dựng trụ sở cơ quan hành chính",
        "Công tác lưu trữ hồ sơ văn thư",
        "Công tác thu hút vốn FDI vào bất động sản"
      ],
      answer: 0,
      explanation: "Bài học 1 Đại hội XIII khẳng định xây dựng Đảng là then chốt, trong đó công tác cán bộ là 'then chốt của then chốt', gắn nêu gương người đứng đầu."
    },
    {
      id: "q6_2",
      stageId: 6,
      prompt: "Bài học số 2 về quan điểm 'dân là gốc' được Đại hội XIII bổ sung hoàn thiện thành phương châm nào?",
      options: [
        "'Dân biết, dân bàn, dân làm, dân kiểm tra'",
        "'Dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng'",
        "'Nhà nước làm thay toàn bộ cho nhân dân'",
        "'Tăng trưởng kinh tế trước, chăm lo dân sinh sau'"
      ],
      answer: 1,
      explanation: "Đại hội XIII bổ sung 2 vế 'dân giám sát, dân thụ hưởng', khẳng định Nhân dân là trung tâm, chủ thể và là mục tiêu của công cuộc Đổi mới."
    },
    {
      id: "q6_3",
      stageId: 6,
      prompt: "Bài học số 3 trong 5 bài học kinh nghiệm Đại hội XIII nhấn mạnh điều gì trong lãnh đạo, điều hành?",
      options: [
        "Chờ đợi hướng dẫn chi tiết mới hành động",
        "Giữ nguyên quy trình cũ để tránh rủi ro",
        "Quyết tâm cao, nỗ lực lớn, hành động quyết liệt, sáng tạo, gỡ điểm nghẽn",
        "Phân tán trách nhiệm cho tập thể, không gắn người đứng đầu"
      ],
      answer: 2,
      explanation: "Bài học 3 Đại hội XIII đòi hỏi quyết tâm chính trị cao, hành động quyết liệt, kịp thời tháo gỡ điểm nghẽn và đề cao trách nhiệm người đứng đầu."
    },
    {
      id: "q6_4",
      stageId: 6,
      prompt: "Bài học số 4 của Đại hội XIII tập trung vào nhiệm vụ trọng yếu nào?",
      options: [
        "Chỉ phát triển kinh tế, bỏ qua đổi mới chính trị",
        "Xóa bỏ quy luật thị trường trong điều hành giá",
        "Phát triển đô thị trước, bỏ qua nông thôn",
        "Xây dựng đồng bộ thể chế phát triển, bảo đảm hài hòa các mối quan hệ lớn"
      ],
      answer: 3,
      explanation: "Bài học 4 nhấn mạnh ưu tiên xây dựng đồng bộ thể chế phát triển và xử lý hài hòa các mối quan hệ lớn (thị trường–XHCN, tăng trưởng–công bằng...)."
    },
    {
      id: "q6_5",
      stageId: 6,
      prompt: "Bài học số 5 của Đại hội XIII đề cao năng lực nào trước biến động quốc tế phức tạp?",
      options: [
        "Chủ động dự báo, không để bị động; kết hợp sức mạnh dân tộc và thời đại",
        "Thu mình biệt lập để tránh tác động từ bên ngoài",
        "Chỉ chú trọng đối ngoại kinh tế, xem nhẹ quốc phòng",
        "Phản ứng thụ động sau khi khủng hoảng đã xảy ra"
      ],
      answer: 0,
      explanation: "Bài học 5 khẳng định luôn chủ động nghiên cứu, dự báo sát tình hình, bảo vệ vững chắc Tổ quốc và tích cực hội nhập quốc tế toàn diện."
    },
    {
      id: "q6_6",
      stageId: 6,
      prompt: "Phương châm nêu gương đối với cán bộ, đảng viên trong Bài học số 1 Đại hội XIII là gì?",
      options: [
        "Chỉ cán bộ cơ sở mới cần gương mẫu",
        "'Chức vụ càng cao càng phải gương mẫu'",
        "Không cần kiểm soát quyền lực đối với người đứng đầu",
        "Tách rời đạo đức công vụ với đời sống cá nhân"
      ],
      answer: 1,
      explanation: "Văn kiện XIII nhấn mạnh kiểm soát chặt chẽ quyền lực và đề cao trách nhiệm nêu gương theo nguyên tắc 'chức vụ càng cao càng phải gương mẫu'."
    },
    {
      id: "q6_7",
      stageId: 6,
      prompt: "Trong Bài học số 4, đâu là cặp 'mối quan hệ lớn' cần giải quyết hài hòa?",
      options: [
        "Giữa tăng biên chế và giảm năng suất lao động",
        "Giữa đóng cửa kinh tế và tăng trưởng xuất khẩu",
        "Giữa tuân theo quy luật thị trường và bảo đảm định hướng xã hội chủ nghĩa",
        "Giữa khai thác cạn kiệt tài nguyên và bảo vệ môi trường"
      ],
      answer: 2,
      explanation: "Văn kiện XIII xác định các mối quan hệ lớn: đổi mới–ổn định–phát triển; quy luật thị trường–định hướng XHCN; tăng trưởng–văn hóa, công bằng xã hội."
    },
    {
      id: "q6_8",
      stageId: 6,
      prompt: "Phân biệt ĐÚNG giữa 'Bài học Văn kiện XIII' và 'Liên hệ quản trị quốc gia':",
      options: [
        "Văn kiện: Xây dựng cổng dịch vụ công VNeID; Liên hệ: Quan điểm dân là gốc",
        "Văn kiện: Cải cách thủ tục hành chính; Liên hệ: 5 bài học kinh nghiệm",
        "Không có sự khác biệt giữa nguyên lý văn kiện và giải pháp quản trị",
        "Văn kiện: Thể chế đồng bộ, dân giám sát; Liên hệ: Chính phủ số, minh bạch"
      ],
      answer: 3,
      explanation: "Bài học văn kiện mang tầm nguyên lý chiến lược; liên hệ quản trị quốc gia là việc cụ thể hóa thành chính phủ số, công khai minh bạch để dân giám sát."
    },
    {
      id: "q6_9",
      stageId: 6,
      prompt: "Liên hệ Bài học 'dân là gốc' vào đời sống xã hội hiện nay thể hiện rõ nhất qua hoạt động nào?",
      options: [
        "Người dân góp ý chính sách, giám sát cộng đồng và dùng dịch vụ công số",
        "Cơ quan công quyền tự quyết mọi việc không cần lấy ý kiến nhân dân",
        "Người dân không quan tâm đến các vấn đề cộng đồng",
        "Thu hẹp các kênh phản ánh kiến nghị trực tuyến"
      ],
      answer: 0,
      explanation: "Thực hành 'dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng' qua chuyển đổi số và dân chủ ở cơ sở."
    },
    {
      id: "q6_10",
      stageId: 6,
      prompt: "Liên hệ Bài học về kinh tế tri thức và khát vọng 2045 thiết thực nhất với sinh viên là gì?",
      options: [
        "Chờ đợi sự phân công việc làm hoàn toàn từ Nhà nước",
        "Học tri thức mới, làm chủ công nghệ số, ngoại ngữ và đạo đức nghề nghiệp",
        "Chỉ quan tâm lợi ích cá nhân, tách rời trách nhiệm xã hội",
        "Học đối phó để lấy bằng cấp mà bỏ qua kỹ năng thực hành"
      ],
      answer: 1,
      explanation: "Sinh viên là lực lượng nòng cốt của nguồn nhân lực chất lượng cao: vừa giỏi chuyên môn, kỹ năng số, vừa có bản lĩnh và khát vọng cống hiến."
    },
    {
      id: "q6_11",
      stageId: 6,
      prompt: "Từ Bài học số 3 ('khâu tổ chức thực hiện'), sinh viên rút ra bài học cá nhân nào trong học tập?",
      options: [
        "Lập nhiều kế hoạch trên giấy nhưng không bao giờ thực hiện",
        "Đùn đẩy trách nhiệm làm việc nhóm cho thành viên khác",
        "Nói đi đôi với làm, kỷ luật bản thân và giải quyết dứt điểm mục tiêu",
        "Chỉ làm việc khi có người nhắc nhở"
      ],
      answer: 2,
      explanation: "Khắc phục 'khâu yếu tổ chức thực hiện' ở góc độ cá nhân là tinh thần tự giác, kỷ luật, biến ý tưởng thành hành động thực chất."
    },
    {
      id: "q6_12",
      stageId: 6,
      prompt: "Từ Bài học số 5 về hội nhập và giữ vững bản sắc, sinh viên thời đại 4.0 cần hành xử thế nào?",
      options: [
        "Từ chối tiếp thu văn hóa và khoa học thế giới",
        "Sao chép máy móc mọi xu hướng ngoại lai, quên cội nguồn",
        "Không cần tìm hiểu kiến thức lịch sử và pháp luật Việt Nam",
        "Chủ động hội nhập quốc tế, tiếp thu tinh hoa nhưng giữ bản sắc Việt"
      ],
      answer: 3,
      explanation: "Hội nhập sâu rộng đòi hỏi sinh viên có tư duy công dân toàn cầu gắn liền với lòng yêu nước, bản sắc văn hóa và ý thức bảo vệ Tổ quốc."
    }
  ]
};
