/**
 * Dữ liệu câu hỏi cho Đấu Trường 3D Battle Royale 35 Người:
 * "Hành Trình Đổi Mới: Đại Hội XII – XIII"
 */
window.BR_QUESTIONS = {
  title: "Đấu Trường Đổi Mới 3D: Đại Hội XII – XIII",
  subtitle: "Battle Royale 35 Người – Trả lời đúng để trụ lại trên đảo!",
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
    // ==================== CHẶNG 1: BẢO ====================
    {
      id: "q1_1",
      stageId: 1,
      prompt: "Đại hội đại biểu toàn quốc lần thứ XII của Đảng diễn ra vào thời gian nào và mang chủ đề trọng tâm gì?",
      options: [
        "Tháng 01/2016; xây dựng Đảng trong sạch, vững mạnh và phát huy sức mạnh toàn dân tộc",
        "Tháng 01/2011; thông qua Cương lĩnh xây dựng đất nước (bổ sung, phát triển)",
        "Tháng 01/2021; khơi dậy khát vọng phát triển đất nước phồn vinh, hạnh phúc",
        "Tháng 04/2006; đẩy mạnh toàn diện công cuộc đổi mới và hội nhập WTO"
      ],
      answer: 0,
      explanation: "Đại hội XII (20–28/01/2016) diễn ra sau 30 năm Đổi mới, nhấn mạnh: 'Tăng cường xây dựng Đảng trong sạch, vững mạnh; phát huy sức mạnh toàn dân tộc và dân chủ XHCN; đẩy mạnh toàn diện, đồng bộ công cuộc đổi mới'."
    },
    {
      id: "q1_2",
      stageId: 1,
      prompt: "So với Đại hội XI (2011), mục tiêu tổng quát về công nghiệp hóa của Đại hội XII (2016) có điều chỉnh thực tế nào?",
      options: [
        "Điều chỉnh thành 'phấn đấu sớm đưa nước ta cơ bản trở thành nước công nghiệp theo hướng hiện đại'",
        "Khẳng định đến năm 2020 Việt Nam đã hoàn thành triệt để quá trình công nghiệp hóa",
        "Bỏ mục tiêu công nghiệp hóa để tập trung hoàn toàn vào dịch vụ du lịch",
        "Đặt mục tiêu vượt qua mức thu nhập cao ngay trong năm 2020"
      ],
      answer: 0,
      explanation: "Nhận thức thực tế điều kiện kinh tế – xã hội, Đại hội XII điều chỉnh từ mục tiêu 'đến năm 2020 cơ bản trở thành nước công nghiệp' sang 'phấn đấu sớm đưa nước ta cơ bản trở thành nước công nghiệp theo hướng hiện đại'."
    },
    {
      id: "q1_3",
      stageId: 1,
      prompt: "Trong 6 nhiệm vụ trọng tâm của Đại hội XII, nhiệm vụ hàng đầu về công tác xây dựng Đảng là gì?",
      options: [
        "Ngăn chặn, đẩy lùi suy thoái tư tưởng chính trị, đạo đức, lối sống và 'tự diễn biến', 'tự chuyển hóa'",
        "Tăng quy mô biên chế các cơ quan hành chính ở địa phương",
        "Chỉ tập trung phát triển kinh tế, tạm gác công tác kiểm tra, giám sát",
        "Chuyển toàn bộ doanh nghiệp nhà nước sang sở hữu nước ngoài"
      ],
      answer: 0,
      explanation: "Nhiệm vụ trọng tâm số 1 của Đại hội XII nhấn mạnh xây dựng, chỉnh đốn Đảng, chống suy thoái, 'tự diễn biến', 'tự chuyển hóa' và xây dựng đội ngũ cán bộ cấp chiến lược."
    },
    {
      id: "q1_4",
      stageId: 1,
      prompt: "Nhiệm vụ trọng tâm số 3 của Đại hội XII gắn kết 3 đột phá chiến lược với yêu cầu nào để dẫn vào CNH–HĐH?",
      options: [
        "Cơ cấu lại tổng thể nền kinh tế gắn với đổi mới mô hình tăng trưởng, nâng cao năng suất và sức cạnh tranh",
        "Quay lại cơ chế kế hoạch hóa tập trung bao cấp để ổn định giá cả",
        "Giảm tỷ trọng công nghiệp chế biến, tăng khai thác tài nguyên thô xuất khẩu",
        "Hạn chế thu hút vốn đầu tư trực tiếp nước ngoài (FDI)"
      ],
      answer: 0,
      explanation: "Văn kiện Đại hội XII xác định: nâng cao chất lượng tăng trưởng, thực hiện 3 đột phá chiến lược và cơ cấu lại nền kinh tế gắn với đổi mới mô hình tăng trưởng, đẩy mạnh CNH–HĐH."
    },

    // ==================== CHẶNG 2: KHOI NGUYEN ====================
    {
      id: "q2_1",
      stageId: 2,
      prompt: "Điểm mới nổi bật của Đại hội XII về mô hình tăng trưởng so với giai đoạn trước là sự chuyển dịch nào?",
      options: [
        "Chuyển mạnh từ tăng trưởng theo chiều rộng sang kết hợp chiều rộng và chiều sâu, lấy chiều sâu làm chủ đạo",
        "Chỉ dựa vào tăng vốn đầu tư công và khai thác tài nguyên khoáng sản thô",
        "Tăng trưởng dựa hoàn toàn vào lao động phổ thông giá rẻ",
        "Thu hẹp hội nhập quốc tế để bảo hộ sản xuất trong nước tuyệt đối"
      ],
      answer: 0,
      explanation: "Đại hội XII yêu cầu đổi mới mô hình tăng trưởng theo chiều sâu, nâng cao năng suất lao động, chất lượng, hiệu quả và năng lực cạnh tranh của nền kinh tế."
    },
    {
      id: "q2_2",
      stageId: 2,
      prompt: "Theo định hướng Đại hội XII, CNH–HĐH gắn với kinh tế tri thức lấy những yếu tố nào làm động lực chủ yếu?",
      options: [
        "Khoa học, công nghệ, tri thức và nguồn nhân lực chất lượng cao",
        "Khai thác dầu khí, than đá và mở rộng diện tích đất nông nghiệp",
        "Vay nợ nước ngoài để trợ cấp tiêu dùng xã hội",
        "Tăng thuế xuất khẩu và hạn chế chuyển giao công nghệ"
      ],
      answer: 0,
      explanation: "Văn kiện Đại hội XII khẳng định: đẩy mạnh CNH–HĐH gắn với phát triển kinh tế tri thức, lấy khoa học – công nghệ, tri thức và nhân lực chất lượng cao làm động lực chủ yếu."
    },
    {
      id: "q2_3",
      stageId: 2,
      prompt: "Chỉ tiêu đóng góp của năng suất các nhân tố tổng hợp (TFP) vào tăng trưởng kinh tế giai đoạn 2016–2020 được Đại hội XII đặt ra là bao nhiêu?",
      options: [
        "Khoảng 30% – 35%",
        "Khoảng 5% – 10%",
        "Khoảng 70% – 80%",
        "Dưới 15%"
      ],
      answer: 0,
      explanation: "Để đo lường hiệu quả của khoa học – công nghệ và đổi mới sáng tạo, Đại hội XII đặt chỉ tiêu đóng góp của TFP vào tăng trưởng GDP giai đoạn 2016–2020 đạt khoảng 30–35%."
    },
    {
      id: "q2_4",
      stageId: 2,
      prompt: "Trong định hướng CNH–HĐH của Đại hội XII, lĩnh vực nào được nhấn mạnh gắn với công nghệ cao và xây dựng nông thôn mới?",
      options: [
        "Nông nghiệp và nông thôn (nông nghiệp sạch, công nghệ cao, giá trị gia tăng lớn)",
        "Chỉ tập trung vào công nghiệp nặng luyện kim ở đô thị lớn",
        "Xóa bỏ hoàn toàn sản xuất nông nghiệp để nhập khẩu lương thực",
        "Chỉ phát triển dịch vụ tài chính, bỏ qua công nghiệp hỗ trợ"
      ],
      answer: 0,
      explanation: "Đại hội XII coi trọng CNH–HĐH nông nghiệp, nông thôn gắn với xây dựng nông thôn mới, phát triển nông nghiệp sạch, công nghệ cao và tham gia chuỗi giá trị toàn cầu."
    },

    // ==================== CHẶNG 3: THANH NGUYÊN ====================
    {
      id: "q3_1",
      stageId: 3,
      prompt: "Theo Nghị quyết Đại hội XIII (01/2021), mục tiêu phấn đấu đến năm 2025 (kỷ niệm 50 năm thống nhất đất nước) là gì?",
      options: [
        "Là nước đang phát triển, có công nghiệp theo hướng hiện đại, vượt qua mức thu nhập trung bình thấp",
        "Trở thành nước phát triển, thu nhập cao hàng đầu châu Á",
        "Là nước đang phát triển, có công nghiệp hiện đại, thu nhập trung bình cao",
        "Hoàn thành xây dựng chủ nghĩa cộng sản trên phạm vi cả nước"
      ],
      answer: 0,
      explanation: "Đại hội XIII xác định 3 mốc chiến lược: 2025 (vượt qua thu nhập trung bình thấp, GDP/người ~4.700–5.000 USD); 2030 (công nghiệp hiện đại, thu nhập trung bình cao); 2045 (nước phát triển, thu nhập cao)."
    },
    {
      id: "q3_2",
      stageId: 3,
      prompt: "Phân biệt đúng cặp mốc mục tiêu năm 2030 và tầm nhìn năm 2045 của Đại hội XIII:",
      options: [
        "2030: Công nghiệp hiện đại, thu nhập trung bình cao; 2045: Nước phát triển, thu nhập cao",
        "2030: Nước phát triển, thu nhập cao; 2045: Vượt qua mức thu nhập trung bình thấp",
        "2030: Thoát khỏi tình trạng kém phát triển; 2045: Bắt đầu CNH–HĐH",
        "2030 và 2045 đều giữ nguyên mục tiêu thu nhập trung bình thấp"
      ],
      answer: 0,
      explanation: "Mốc 2030 kỷ niệm 100 năm thành lập Đảng (thu nhập trung bình cao); tầm nhìn 2045 kỷ niệm 100 năm thành lập nước (nước phát triển, thu nhập cao theo định hướng XHCN)."
    },
    {
      id: "q3_3",
      stageId: 3,
      prompt: "Phân biệt ĐÚNG giữa 'Thành tựu đã đạt' và 'Mục tiêu định hướng' trong Văn kiện Đại hội XIII:",
      options: [
        "Thành tựu: Đã ra khỏi nhóm thu nhập thấp, đạt thu nhập trung bình; Mục tiêu 2045: Nước phát triển, thu nhập cao",
        "Thành tựu: Đã trở thành nước phát triển thu nhập cao năm 2020; Mục tiêu: Đạt thu nhập trung bình thấp",
        "Thành tựu: GDP bình quân đầu người vượt 10.000 USD năm 2020; Mục tiêu: Giữ nguyên mức hiện tại",
        "Thành tựu và Mục tiêu đều chỉ là các dự báo chưa có số liệu kiểm chứng"
      ],
      answer: 0,
      explanation: "Tính đến Đại hội XIII (2021), Việt Nam đã thoát khỏi nước nghèo, gia nhập nhóm thu nhập trung bình (~2.750 USD/người năm 2020), còn nước phát triển thu nhập cao là tầm nhìn 2045."
    },
    {
      id: "q3_4",
      stageId: 3,
      prompt: "Điểm kế thừa và phát triển mới của Đại hội XIII so với Đại hội XII về động lực phát triển là gì?",
      options: [
        "Nhấn mạnh chuyển đổi số quốc gia, kinh tế số, xã hội số và khơi dậy khát vọng phát triển đất nước",
        "Xóa bỏ hoàn toàn khu vực kinh tế tư nhân trong nền kinh tế thị trường",
        "Ngừng thực hiện 3 đột phá chiến lược đã đề ra từ Đại hội XI, XII",
        "Chỉ tập trung phát triển nông nghiệp truyền thống, bỏ qua đổi mới sáng tạo"
      ],
      answer: 0,
      explanation: "Đại hội XIII kế thừa 3 đột phá chiến lược của Đại hội XI–XII nhưng bổ sung nội hàm mới: chuyển đổi số, kinh tế số, đổi mới sáng tạo và phát huy giá trị văn hóa, sức mạnh con người Việt Nam."
    },

    // ==================== CHẶNG 4: VƯƠNG ====================
    {
      id: "q4_1",
      stageId: 4,
      prompt: "Sau 35 năm Đổi mới (1986–2020), quy mô GDP danh nghĩa Việt Nam tăng gấp khoảng bao nhiêu lần (từ ~8 tỷ USD lên ~346,6 tỷ USD)?",
      options: [
        "Tăng hơn 40 lần (lọt top 40 nền kinh tế lớn nhất thế giới theo GSO / World Bank)",
        "Chỉ tăng khoảng 2 lần (từ ~8 tỷ USD lên ~16 tỷ USD)",
        "Tăng khoảng 5 lần (từ ~8 tỷ USD lên ~40 tỷ USD)",
        "Không tăng trưởng do ảnh hưởng của cấm vận"
      ],
      answer: 0,
      explanation: "Theo Tổng cục Thống kê (GSO) và World Bank, GDP danh nghĩa Việt Nam tăng từ ~8 tỷ USD (1986) lên 31,17 tỷ USD (2000), 115,9 tỷ USD (2010) và 346,62 tỷ USD (2020)."
    },
    {
      id: "q4_2",
      stageId: 4,
      prompt: "Bước ngoặt lớn nhất của hoạt động Xuất nhập khẩu Việt Nam năm 2020 (đạt ~545,3 tỷ USD) là gì?",
      options: [
        "Chuyển từ nhập siêu kéo dài sang xuất siêu kỷ lục (trên 19 tỷ USD)",
        "Tổng kim ngạch giảm xuống dưới 100 tỷ USD và nhập siêu nặng nề",
        "Xuất khẩu nông sản thô chiếm 95% tổng kim ngạch xuất khẩu",
        "Việt Nam ngừng xuất khẩu hàng công nghiệp chế biến, chế tạo"
      ],
      answer: 0,
      explanation: "Từ tổng kim ngạch chỉ ~3 tỷ USD (1986), đến năm 2020 tổng kim ngạch XNK đạt ~545,3 tỷ USD, nhóm hàng công nghiệp chế biến chế tạo chiếm >85%, xuất siêu trên 19 tỷ USD (GSO)."
    },
    {
      id: "q4_3",
      stageId: 4,
      prompt: "Theo Văn kiện Đại hội XIII và GSO/World Bank, tỷ lệ hộ nghèo theo chuẩn nghèo đa chiều tại Việt Nam năm 2020 đã giảm xuống mức nào?",
      options: [
        "Giảm sâu xuống dưới 3% (từ mức trên 58% đầu thập niên 1990)",
        "Vẫn giữ nguyên ở mức 35%",
        "Chỉ giảm nhẹ xuống còn khoảng 25%",
        "Tăng lên 15% do quá trình đô thị hóa"
      ],
      answer: 0,
      explanation: "Văn kiện Đại hội XIII ghi nhận thành tựu giảm nghèo bền vững: tỷ lệ hộ nghèo đa chiều năm 2020 giảm xuống dưới 3%; độ bao phủ BHYT đạt trên 90% dân số."
    },
    {
      id: "q4_4",
      stageId: 4,
      prompt: "Trong năm 2020 – năm đầu đại dịch COVID-19 bùng phát toàn cầu, nền kinh tế Việt Nam đạt thành tích nổi bật nào?",
      options: [
        "Là một trong số ít quốc gia giữ được tăng trưởng GDP dương (~2,91%), ổn định kinh tế vĩ mô",
        "Tăng trưởng âm 10% do đóng cửa hoàn toàn chuỗi cung ứng",
        "Lạm phát quay trở lại mức phi mã trên 700% như năm 1986",
        "GDP bình quân đầu người tụt xuống dưới 500 USD/năm"
      ],
      answer: 0,
      explanation: "Theo Tổng cục Thống kê (GSO), năm 2020 giữa bối cảnh kinh tế thế giới suy thoái vì COVID-19, Việt Nam vẫn đạt tăng trưởng GDP dương 2,91%."
    },

    // ==================== CHẶNG 5: PHAM AN ====================
    {
      id: "q5_1",
      stageId: 5,
      prompt: "Nhận định nổi tiếng trong Văn kiện Đại hội XIII khái quát thành tựu 35 năm Đổi mới về vị thế đất nước là câu nào?",
      options: [
        "'Đất nước ta chưa bao giờ có được cơ đồ, tiềm lực, vị thế và uy tín quốc tế như ngày nay'",
        "'Kinh tế nước ta đã vượt qua mọi thách thức và không còn bất kỳ hạn chế nào'",
        "'Việt Nam đã hoàn tất toàn bộ tiến trình hội nhập kinh tế quốc tế'",
        "'Văn hóa và xã hội không cần gắn kết với phát triển kinh tế'"
      ],
      answer: 0,
      explanation: "Văn kiện Đại hội XIII khẳng định: 'Với tất cả sự khiêm tốn, chúng ta vẫn có thể nói rằng: Đất nước ta chưa bao giờ có được cơ đồ, tiềm lực, vị thế và uy tín quốc tế như ngày nay'."
    },
    {
      id: "q5_2",
      stageId: 5,
      prompt: "Về văn hóa – xã hội và đối ngoại, thành tựu nào được Văn kiện Đại hội XIII ghi nhận rõ nét?",
      options: [
        "Độ bao phủ BHYT đạt trên 90% dân số; hội nhập sâu rộng với nhiều FTA thế hệ mới (CPTPP, EVFTA, RCEP)",
        "Chỉ quan hệ ngoại giao với 20 quốc gia trong khu vực Đông Nam Á",
        "Cắt giảm hoàn toàn ngân sách an sinh xã hội và giáo dục",
        "Không tham gia lực lượng gìn giữ hòa bình Liên hợp quốc"
      ],
      answer: 0,
      explanation: "Đời sống nhân dân nâng cao rõ rệt (BHYT >90%), quốc phòng – an ninh giữ vững; đối ngoại mở rộng quan hệ với gần 190 quốc gia, ký kết nhiều FTA thế hệ mới."
    },
    {
      id: "q5_3",
      stageId: 5,
      prompt: "Theo Văn kiện Đại hội XIII, đâu là HẠN CHẾ trực tiếp của nền kinh tế và công tác xây dựng Đảng cần khắc phục?",
      options: [
        "Năng suất lao động và sức chống chịu chưa cao; 'chỉ đạo và tổ chức thực hiện vẫn là khâu yếu'",
        "Tốc độ tăng trưởng xuất khẩu quá nhanh gây dư thừa ngoại tệ",
        "Người dân tham gia bảo hiểm y tế quá đông gây áp lực",
        "Số lượng hiệp định thương mại tự do ký kết quá nhiều"
      ],
      answer: 0,
      explanation: "Văn kiện XIII thẳng thắn chỉ rõ: năng suất lao động, tính tự chủ nền kinh tế chưa cao; đạo đức lối sống một số nơi xuống cấp; tệ tham nhũng, lãng phí còn phức tạp; đặc biệt khâu tổ chức thực hiện còn yếu."
    },
    {
      id: "q5_4",
      stageId: 5,
      prompt: "Khi phân tích nguyên nhân của những hạn chế, khuyết điểm, Văn kiện Đại hội XIII khẳng định yếu tố nào mang tính trực tiếp và quyết định nhất?",
      options: [
        "Nguyên nhân chủ quan (nhận thức chưa sâu, tổ chức thực hiện yếu, trách nhiệm người đứng đầu và suy thoái cán bộ)",
        "Hoàn toàn do nguyên nhân khách quan từ thiên tai và dịch bệnh COVID-19",
        "Do quy mô dân số Việt Nam quá nhỏ so với thế giới",
        "Chỉ do biến động giá dầu thô trên thị trường quốc tế"
      ],
      answer: 0,
      explanation: "Văn kiện XIII nêu rõ: tuy có nguyên nhân khách quan (dịch bệnh, thiên tai, cạnh tranh nước lớn), nhưng nguyên nhân chủ quan — đặc biệt là khâu tổ chức thực hiện và trách nhiệm cán bộ — mới là trực tiếp và quyết định."
    },

    // ==================== CHẶNG 6: THẮNG ĐOÀN ====================
    {
      id: "q6_1",
      stageId: 6,
      prompt: "Trong 5 bài học kinh nghiệm Đại hội XIII tổng kết, bài học số 2 về quan điểm 'dân là gốc' đã bổ sung hoàn thiện phương châm nào?",
      options: [
        "'Dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng'",
        "'Dân biết, dân bàn, dân làm, dân kiểm tra'",
        "'Nhà nước làm thay toàn bộ cho nhân dân'",
        "'Ưu tiên tăng trưởng kinh tế trước, giải quyết dân sinh sau'"
      ],
      answer: 0,
      explanation: "Kế thừa phương châm 4 chữ trước đây, Đại hội XIII bổ sung thêm 'dân giám sát, dân thụ hưởng', khẳng định Nhân dân là trung tâm, chủ thể và đích đến của công cuộc Đổi mới."
    },
    {
      id: "q6_2",
      stageId: 6,
      prompt: "Trong bài học thứ nhất về xây dựng, chỉnh đốn Đảng, Đại hội XIII xác định khâu nào là 'then chốt của then chốt'?",
      options: [
        "Công tác cán bộ (xây dựng đội ngũ cán bộ cấp chiến lược, người đứng đầu đủ phẩm chất, năng lực, uy tín)",
        "Công tác mở rộng trụ sở hành chính các cấp",
        "Công tác thống kê số lượng văn bản ban hành hằng năm",
        "Công tác thu hút vốn đầu tư nước ngoài vào bất động sản"
      ],
      answer: 0,
      explanation: "Xây dựng Đảng là nhiệm vụ then chốt, và trong đó công tác cán bộ là 'then chốt của then chốt', gắn với cơ chế kiểm soát quyền lực và nêu gương 'chức vụ càng cao càng phải gương mẫu'."
    },
    {
      id: "q6_3",
      stageId: 6,
      prompt: "Phân biệt ĐÚNG giữa 'Bài học kinh nghiệm trong Văn kiện XIII' và 'Liên hệ thực tiễn quản trị quốc gia / xã hội':",
      options: [
        "Văn kiện: Xây dựng đồng bộ thể chế phát triển, hài hòa các mối quan hệ lớn; Liên hệ: Cải cách hành chính, chuyển đổi số",
        "Văn kiện: Sinh viên cần học tốt ngoại ngữ; Liên hệ: Kiên định chủ nghĩa Mác – Lênin",
        "Văn kiện: Xây dựng ứng dụng VNeID; Liên hệ: 5 bài học kinh nghiệm của Đảng",
        "Không có sự khác biệt nào giữa bài học lý luận văn kiện và hành động cụ thể"
      ],
      answer: 0,
      explanation: "Bài học trong Văn kiện mang tầm khái quát lý luận chiến lược (thể chế, các mối quan hệ lớn); còn liên hệ thực tiễn là việc cụ thể hóa vào quản trị quốc gia (chính phủ số, cải cách hành chính) và đời sống xã hội."
    },
    {
      id: "q6_4",
      stageId: 6,
      prompt: "Từ 5 bài học kinh nghiệm Đại hội XIII (gắn với kinh tế tri thức và khát vọng 2045), liên hệ thiết thực nhất đối với sinh viên hiện nay là gì?",
      options: [
        "Chủ động học tập tri thức mới, làm chủ công nghệ số, rèn luyện đạo đức – bản lĩnh và tinh thần đổi mới sáng tạo",
        "Chờ đợi sự phân công việc làm hoàn toàn từ Nhà nước sau khi tốt nghiệp",
        "Chỉ quan tâm đến lợi ích cá nhân, tách rời các vấn đề xã hội và cộng đồng",
        "Từ chối tiếp thu tri thức khoa học nhân loại để giữ lối học truyền thống"
      ],
      answer: 0,
      explanation: "Sinh viên là lực lượng nòng cốt của nguồn nhân lực chất lượng cao: vừa phải trau dồi chuyên môn, ngoại ngữ, kỹ năng số (kinh tế tri thức), vừa giữ vững bản lĩnh, trách nhiệm công dân cho mục tiêu 2030–2045."
    }
  ]
};
