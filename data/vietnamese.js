window.APP_DATA.vietnamese = {
  1: {
    matching: [
      { left: "con gà", right: "động vật" },
      { left: "quyển vở", right: "đồ dùng học tập" },
      { left: "hoa hồng", right: "loài hoa" },
      { left: "quả cam", right: "trái cây" },
      { left: "màu xanh", right: "màu sắc" },
      { left: "ông bà", right: "người thân" },
      { left: "cái bàn", right: "đồ vật trong nhà" },
      { left: "mùa xuân", right: "mùa trong năm" },
      { left: "cô giáo", right: "người ở trường" },
      { left: "bánh chưng", right: "món ăn" },
      { left: "mặt trời", right: "thiên nhiên" },
      { left: "học bài", right: "hoạt động" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các tiếng sau thành câu hoàn chỉnh:",
        items: [
          { label: "Bé", value: 1 },
          { label: "rất", value: 2 },
          { label: "chăm", value: 3 },
          { label: "học", value: 4 },
          { label: "bài.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các tiếng sau thành câu hoàn chỉnh:",
        items: [
          { label: "Mẹ", value: 1 },
          { label: "đi", value: 2 },
          { label: "chợ", value: 3 },
          { label: "mua", value: 4 },
          { label: "cá.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các tiếng sau thành câu hoàn chỉnh:",
        items: [
          { label: "Đàn", value: 1 },
          { label: "chim", value: 2 },
          { label: "hót", value: 3 },
          { label: "trên", value: 4 },
          { label: "cành.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các tiếng sau thành câu hoàn chỉnh:",
        items: [
          { label: "Em", value: 1 },
          { label: "yêu", value: 2 },
          { label: "mái", value: 3 },
          { label: "trường", value: 4 },
          { label: "này.", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền c hoặc k vào chỗ trống: '...ái kéo'", answer: "c", accept: ["c"], explain: "Chữ 'c' đứng trước âm a, o, ô, ơ, u, ư... nên viết là 'cái kéo'." },
      { q: "Điền c hoặc k vào chỗ trống: '...on kiến'", answer: "k", accept: ["k"], explain: "Chữ 'k' đứng trước các âm i, e, ê nên viết là 'kiến'." },
      { q: "Điền g hoặc gh vào chỗ trống: 'cái ...ế'", answer: "gh", accept: ["gh"], explain: "Chữ 'gh' đứng trước i, e, ê nên viết là 'cái ghế'." },
      { q: "Điền ng hoặc ngh vào chỗ trống: 'lắng ...e'", answer: "ngh", accept: ["ngh"], explain: "Chữ 'ngh' đứng trước i, e, ê nên viết là 'lắng nghe'." },
      { q: "Điền tiếng còn thiếu trong câu: 'Con trâu đang ăn ...'", answer: "cỏ", accept: ["cỏ"], explain: "Con trâu ăn cỏ trên đồng." },
      { q: "Điền chữ còn thiếu: 'Bầu trời có màu ...anh.'", answer: "x", accept: ["x", "xanh"], explain: "Màu xanh viết với chữ 'x'." },
      { q: "Điền c hoặc k vào chỗ trống: '...ể chuyện'", answer: "k", accept: ["k"], explain: "'k' đứng trước âm ê nên viết là 'kể chuyện'." },
      { q: "Điền g hoặc gh vào chỗ trống: '...i nhớ'", answer: "gh", accept: ["gh"], explain: "'gh' đứng trước âm i nên viết là 'ghi nhớ'." },
      { q: "Điền ng hoặc ngh vào chỗ trống: 'củ ...ệ'", answer: "ngh", accept: ["ngh"], explain: "'ngh' đứng trước âm ê nên viết là 'củ nghệ'." },
      { q: "Điền chữ còn thiếu: 'quả ...ứng gà'", answer: "tr", accept: ["tr", "trứng"], explain: "Viết đúng là 'quả trứng'." },
      { q: "Điền tiếng còn thiếu: 'Mặt trời mọc ở đằng ...'", answer: "đông", accept: ["đông", "Đông"], explain: "Mặt trời mọc ở hướng đông." },
      { q: "Điền chữ còn thiếu: '...iển sách'", answer: "quy", accept: ["quy", "quyển"], explain: "Viết đúng là 'quyển sách'." }
    ],
    quiz: [
      { q: "Chữ 'k' chỉ đứng trước những âm nào?", options: ["a, o, u", "i, e, ê", "ă, â, ô", "ư, ơ, a"], correct: 1, explain: "Quy tắc chính tả: k, gh, ngh luôn đứng trước i, e, ê." },
      { q: "Từ nào viết ĐÚNG chính tả?", options: ["con ghà", "cái gế", "con nghé", "ngôi nhè"], correct: 2, explain: "'con nghé' viết đúng vì 'ngh' đứng trước 'é'." },
      { q: "Tiếng 'hoa' có vần gì?", options: ["oa", "ho", "a", "ua"], correct: 0, explain: "Tiếng 'hoa' gồm âm đầu 'h' và vần 'oa'." },
      { q: "Từ nào chỉ đồ dùng học tập?", options: ["cái bát", "cục tẩy", "quả bóng", "chiếc lá"], correct: 1, explain: "Cục tẩy là đồ dùng học tập của học sinh." },
      { q: "Câu nào dưới đây viết đúng?", options: ["Bé đi học", "Bé đi học.", "bé đi học.", "Bé đi học,"], correct: 1, explain: "Đầu câu viết hoa và cuối câu kể có dấu chấm." },
      { q: "Từ nào có thanh ngã (~)?", options: ["quyển vở", "cái mũ", "cửa sổ", "ngọn cỏ"], correct: 1, explain: "Tiếng 'mũ' mang thanh ngã (~)." },
      { q: "Tiếng 'bạn' có thanh gì?", options: ["Thanh sắc", "Thanh huyền", "Thanh hỏi", "Thanh nặng"], correct: 3, explain: "Tiếng 'bạn' mang thanh nặng (.)." },
      { q: "Từ nào chỉ con vật sống dưới nước?", options: ["con mèo", "con cá", "con gà", "con voi"], correct: 1, explain: "Con cá sống dưới nước." },
      { q: "Trong bảng chữ cái Tiếng Việt, sau chữ 'a' là chữ gì?", options: ["b", "ă", "c", "â"], correct: 1, explain: "Thứ tự bảng chữ cái: a, ă, â, b, c..." },
      { q: "Từ nào có vần 'oi'?", options: ["con voi", "quả xoài", "cái còi", "cả voi và còi"], correct: 3, explain: "Cả 'voi' và 'còi' đều có vần 'oi'." },
      { q: "Chọn từ viết đúng:", options: ["cái kặp", "cái cặp", "ghà trống", "nghôi sao"], correct: 1, explain: "'c' đứng trước 'ă' nên viết là 'cái cặp'." },
      { q: "Từ nào chỉ người thân trong gia đình?", options: ["cô giáo", "bác sĩ", "em gái", "bạn bè"], correct: 2, explain: "Em gái là người thân trong gia đình." }
    ],
    truefalse: [
      { q: "Chữ 'gh' đứng trước âm 'a' là đúng chính tả.", isTrue: false, explain: "'gh' chỉ đứng trước i, e, ê. Trước 'a' phải dùng 'g' (gà)." },
      { q: "Cuối câu kể ta dùng dấu chấm (.).", isTrue: true, explain: "Cuối câu kể dùng dấu chấm." },
      { q: "Tiếng 'mưa' có vần 'ưa'.", isTrue: true, explain: "Tiếng 'mưa' gồm âm đầu 'm' và vần 'ưa'." },
      { q: "Từ 'quả bưởi' mang thanh ngã.", isTrue: false, explain: "Tiếng 'quả' và 'bưởi' đều mang thanh hỏi." },
      { q: "'kính râm' viết đúng chính tả.", isTrue: true, explain: "'k' đứng trước 'i' là đúng." },
      { q: "Tiếng 'trường' có âm đầu là 'ch'.", isTrue: false, explain: "Tiếng 'trường' có âm đầu là 'tr'." },
      { q: "Từ 'bút chì' chỉ đồ dùng học tập.", isTrue: true, explain: "Bút chì là đồ dùng học tập." },
      { q: "Tên người phải viết hoa chữ cái đầu.", isTrue: true, explain: "Tên riêng của người luôn viết hoa chữ cái đầu mỗi tiếng." }
    ]
  },

  2: {
    matching: [
      { left: "bác sĩ", right: "từ chỉ sự vật (người)" },
      { left: "chạy nhảy", right: "từ chỉ hoạt động" },
      { left: "xinh đẹp", right: "từ chỉ đặc điểm" },
      { left: "phượng vĩ", right: "loài cây / hoa" },
      { left: "sách giáo khoa", right: "đồ dùng học tập" },
      { left: "chăm chỉ", right: "tính nết tốt" },
      { left: "hòn đá", right: "từ chỉ sự vật (vật)" },
      { left: "tưới cây", right: "việc làm có ích" },
      { left: "hiền lành", right: "tính cách tốt" },
      { left: "dòng sông", right: "cảnh đẹp thiên nhiên" },
      { left: "mùa thu", right: "mùa tựu trường" },
      { left: "lễ phép", right: "thái độ với người lớn" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu kiểu 'Ai làm gì?':",
        items: [
          { label: "Các bạn", value: 1 },
          { label: "đang", value: 2 },
          { label: "tưới cây", value: 3 },
          { label: "trong", value: 4 },
          { label: "vườn trường.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
        items: [
          { label: "Mùa xuân", value: 1 },
          { label: "hoa đào", value: 2 },
          { label: "nở rộ", value: 3 },
          { label: "khắp", value: 4 },
          { label: "phố phường.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu kiểu 'Ai thế nào?':",
        items: [
          { label: "Bầu trời", value: 1 },
          { label: "mùa thu", value: 2 },
          { label: "cao", value: 3 },
          { label: "và", value: 4 },
          { label: "trong xanh.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu kiểu 'Ai là gì?':",
        items: [
          { label: "Cô Hoa", value: 1 },
          { label: "là", value: 2 },
          { label: "giáo viên", value: 3 },
          { label: "dạy", value: 4 },
          { label: "lớp em.", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền s hoặc x vào chỗ trống: 'chim ...ẻ'", answer: "s", accept: ["s", "sẻ"], explain: "Viết đúng là 'chim sẻ'." },
      { q: "Điền ch hoặc tr vào chỗ trống: 'vầng ...ăng'", answer: "tr", accept: ["tr", "trăng"], explain: "Viết đúng là 'vầng trăng'." },
      { q: "Điền l hoặc n vào chỗ trống: '...ồi cơm điện'", answer: "n", accept: ["n", "nồi"], explain: "Viết đúng là 'nồi cơm điện'." },
      { q: "Cuối câu hỏi ta dùng dấu câu nào? (viết tên dấu hoặc ký hiệu)", answer: "?", accept: ["?", "dấu chấm hỏi", "chấm hỏi"], explain: "Cuối câu hỏi dùng dấu chấm hỏi (?)." },
      { q: "Điền r, d hoặc gi vào chỗ trống: 'trang ...ấy'", answer: "gi", accept: ["gi", "giấy"], explain: "Viết đúng là 'trang giấy'." },
      { q: "Điền từ còn thiếu: 'Công cha như núi Thái ...'", answer: "Sơn", accept: ["sơn", "Sơn"], explain: "Ca dao: 'Công cha như núi Thái Sơn'." },
      { q: "Điền s hoặc x vào chỗ trống: 'mùa ...uân'", answer: "x", accept: ["x", "xuân"], explain: "Viết đúng là 'mùa xuân'." },
      { q: "Điền l hoặc n vào chỗ trống: '...ung linh'", answer: "l", accept: ["l", "lung"], explain: "Viết đúng là 'lung linh'." },
      { q: "Điền ch hoặc tr vào chỗ trống: 'bông ...anh'", answer: "ch", accept: ["ch", "chanh"], explain: "Viết đúng là 'quả chanh / bông chanh'." },
      { q: "Điền từ chỉ hoạt động: 'Mỗi sáng, em đánh răng, rửa ...'", answer: "mặt", accept: ["mặt"], explain: "Đánh răng, rửa mặt là hoạt động buổi sáng." },
      { q: "Điền dấu câu thích hợp vào cuối câu: 'Hôm nay trời đẹp quá...'", answer: "!", accept: ["!", "dấu chấm than", "chấm than"], explain: "Cuối câu bộc lộ cảm xúc dùng dấu chấm than (!)." },
      { q: "Điền từ còn thiếu: 'Nghĩa mẹ như nước trong ... chảy ra.'", answer: "nguồn", accept: ["nguồn"], explain: "Ca dao: 'Nghĩa mẹ như nước trong nguồn chảy ra'." }
    ],
    quiz: [
      { q: "Từ nào dưới đây là từ chỉ hoạt động?", options: ["bàn học", "cao lớn", "đọc sách", "mặt trời"], correct: 2, explain: "'đọc sách' là từ chỉ hoạt động." },
      { q: "Câu 'Bạn Nam là học sinh lớp 2A.' thuộc kiểu câu nào?", options: ["Ai là gì?", "Ai làm gì?", "Ai thế nào?", "Câu hỏi"], correct: 0, explain: "Câu có từ 'là' giới thiệu về bạn Nam thuộc mẫu 'Ai là gì?'." },
      { q: "Từ nào viết SAI chính tả?", options: ["xinh xắn", "sạch sẽ", "chong sáng", "tre ngà"], correct: 2, explain: "Viết đúng phải là 'trong sáng'." },
      { q: "Từ nào chỉ đặc điểm của quả chanh?", options: ["chua", "ăn", "cây", "hái"], correct: 0, explain: "'chua' là từ chỉ đặc điểm vị giác." },
      { q: "Dấu phẩy trong câu 'Em thích đọc truyện, vẽ tranh và hát.' dùng để làm gì?", options: ["Kết thúc câu", "Ngăn cách các bộ phận cùng chức vụ", "Báo hiệu câu hỏi", "Thể hiện cảm xúc"], correct: 1, explain: "Dấu phẩy ngăn cách các hoạt động liệt kê trong câu." },
      { q: "Từ nào cùng nghĩa với 'siêng năng'?", options: ["lười biếng", "chăm chỉ", "nhanh nhẹn", "thông minh"], correct: 1, explain: "'siêng năng' đồng nghĩa với 'chăm chỉ'." },
      { q: "Câu 'Chú mèo đang nằm sưởi nắng.' thuộc kiểu câu nào?", options: ["Ai là gì?", "Ai làm gì?", "Ai thế nào?", "Câu cảm"], correct: 1, explain: "Bộ phận 'đang nằm sưởi nắng' trả lời câu hỏi 'Làm gì?' → Ai làm gì?." },
      { q: "Từ nào trái nghĩa với 'rộng rãi'?", options: ["to lớn", "chật hẹp", "bao la", "mênh mông"], correct: 1, explain: "'rộng rãi' trái nghĩa với 'chật hẹp'." },
      { q: "Dòng nào chỉ gồm các từ chỉ sự vật?", options: ["cây bàng, học sinh, quyển sách", "chạy, nhảy, cái bàn", "đỏ thắm, hoa hồng, mây", "cao, thấp, ngôi nhà"], correct: 0, explain: "cây bàng, học sinh, quyển sách đều là từ chỉ sự vật." },
      { q: "Từ nào viết ĐÚNG chính tả?", options: ["nãng quên", "lịch sự", "sao xuyến", "rành rụm"], correct: 1, explain: "'lịch sự' viết đúng (lãng quên, xao xuyến, dành dụm mới đúng)." },
      { q: "Khi muốn mượn bút của bạn, em nên nói thế nào cho lịch sự?", options: ["Đưa bút đây!", "Cho tớ mượn bút nhé?", "Tớ lấy bút của cậu.", "Bút đâu rồi?"], correct: 1, explain: "Nói 'Cho tớ mượn bút nhé?' thể hiện sự lịch sự, thân thiện." },
      { q: "Trong câu 'Những chú chim sơn ca hót líu lo.', từ 'líu lo' chỉ gì?", options: ["Sự vật", "Hoạt động", "Đặc điểm âm thanh", "Địa điểm"], correct: 2, explain: "'líu lo' miêu tả đặc điểm âm thanh tiếng chim hót." }
    ],
    truefalse: [
      { q: "Từ 'chạy bộ' là từ chỉ hoạt động.", isTrue: true, explain: "Đúng, 'chạy bộ' chỉ hoạt động." },
      { q: "Từ 'xạch xẽ' viết đúng chính tả.", isTrue: false, explain: "Viết đúng là 'sạch sẽ'." },
      { q: "Câu 'Em là học sinh.' thuộc mẫu câu 'Ai là gì?'.", isTrue: true, explain: "Có từ 'là' giới thiệu → Ai là gì?." },
      { q: "Dấu chấm hỏi đặt ở cuối câu kể.", isTrue: false, explain: "Dấu chấm hỏi (?) đặt ở cuối câu hỏi." },
      { q: "Từ 'ngọt ngào' là từ chỉ đặc điểm.", isTrue: true, explain: "Đúng, 'ngọt ngào' chỉ đặc điểm." },
      { q: "'tre nứa' viết đúng chính tả.", isTrue: true, explain: "Đúng, 'tre' (tr) và 'nứa' (n)." },
      { q: "Từ 'bút máy' là từ chỉ hoạt động.", isTrue: false, explain: "'bút máy' là từ chỉ sự vật (đồ vật)." },
      { q: "Khi nhận được quà, ta nên nói lời cảm ơn.", isTrue: true, explain: "Nói lời cảm ơn là phép lịch sự." }
    ]
  },

  3: {
    matching: [
      { left: "trắng như tuyết", right: "biện pháp so sánh" },
      { left: "Hãy giữ trật tự!", right: "câu khiến" },
      { left: "Ôi, bông hoa đẹp quá!", right: "câu cảm" },
      { left: "Em đi học lúc mấy giờ?", right: "câu hỏi" },
      { left: "Trời hôm nay rất mát.", right: "câu kể" },
      { left: "nhanh nhẹn", right: "từ chỉ đặc điểm" },
      { left: "kĩ sư, bác sĩ", right: "người trí thức" },
      { left: "thợ mộc, công nhân", right: "người lao động chân tay" },
      { left: "đỏ rực", right: "từ chỉ màu sắc" },
      { left: "bác nông dân", right: "người trồng lúa" },
      { left: "Chị ngã", right: "em nâng" },
      { left: "Học thầy", right: "không tày học bạn" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu có hình ảnh so sánh:",
        items: [
          { label: "Mặt trăng", value: 1 },
          { label: "tròn vành vạnh", value: 2 },
          { label: "như", value: 3 },
          { label: "chiếc đĩa", value: 4 },
          { label: "bạc.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu tục ngữ đúng:",
        items: [
          { label: "Học thầy", value: 1 },
          { label: "không", value: 2 },
          { label: "tày", value: 3 },
          { label: "học", value: 4 },
          { label: "bạn.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu cảm:",
        items: [
          { label: "Ôi,", value: 1 },
          { label: "cánh đồng", value: 2 },
          { label: "lúa chín", value: 3 },
          { label: "đẹp", value: 4 },
          { label: "làm sao!", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu khiến:",
        items: [
          { label: "Các em", value: 1 },
          { label: "hãy", value: 2 },
          { label: "giữ gìn", value: 3 },
          { label: "vệ sinh", value: 4 },
          { label: "lớp học!", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Trong câu 'Tiếng suối trong như tiếng hát xa', từ so sánh là từ nào?", answer: "như", accept: ["như"], explain: "Từ 'như' dùng để so sánh 'tiếng suối' với 'tiếng hát xa'." },
      { q: "Điền từ còn thiếu vào thành ngữ: 'Chị ngã em ...'", answer: "nâng", accept: ["nâng"], explain: "Thành ngữ: 'Chị ngã em nâng'." },
      { q: "Dấu hai chấm (:) đứng trước dấu ngoặc kép dùng để dẫn lời gì? (điền: nói)", answer: "nói", accept: ["nói", "lời nói"], explain: "Dấu hai chấm phối hợp với dấu ngoặc kép để dẫn lời nói trực tiếp của nhân vật." },
      { q: "Điền s hoặc x vào chỗ trống: 'dòng ...ông'", answer: "s", accept: ["s", "sông"], explain: "Viết đúng là 'dòng sông'." },
      { q: "Điền ch hoặc tr vào chỗ trống: '...ân thành'", answer: "ch", accept: ["ch", "chân"], explain: "Viết đúng là 'chân thành'." },
      { q: "Tên riêng 'Hà Nội' phải viết hoa chữ cái nào? (điền: H và N)", answer: "H và N", accept: ["h và n", "H và N", "h, n", "H, N"], explain: "Tên địa danh Việt Nam viết hoa chữ cái đầu của mỗi tiếng: Hà Nội." },
      { q: "Điền từ còn thiếu: 'Con hơn ... là nhà có phúc.'", answer: "cha", accept: ["cha"], explain: "Tục ngữ: 'Con hơn cha là nhà có phúc'." },
      { q: "Điền từ còn thiếu: 'Mặt trời đỏ ... như hòn lửa.'", answer: "rực", accept: ["rực", "chót"], explain: "Mặt trời đỏ rực (hoặc đỏ chót)." },
      { q: "Điền r, d hoặc gi vào chỗ trống: 'thời ...an'", answer: "gi", accept: ["gi", "gian"], explain: "Viết đúng là 'thời gian'." },
      { q: "Điền từ chỉ nơi chốn: 'Em đi học ở ...'", answer: "trường", accept: ["trường", "trường học"], explain: "Học sinh đi học ở trường." },
      { q: "Bộ phận trả lời câu hỏi 'Ở đâu?' trong câu 'Bác nông dân cày ruộng trên cánh đồng.' là:", answer: "trên cánh đồng", accept: ["trên cánh đồng"], explain: "'trên cánh đồng' chỉ địa điểm." },
      { q: "Điền dấu câu thích hợp: 'Mẹ ơi, con đi học đây...' (câu kể nhẹ nhàng)", answer: ".", accept: [".", "dấu chấm"], explain: "Cuối câu kể dùng dấu chấm." }
    ],
    quiz: [
      { q: "Câu nào dưới đây có sử dụng biện pháp so sánh?", options: ["Mùa thu lá vàng rơi.", "Cánh diều bay cao tít.", "Trẻ em như búp trên cành.", "Bác nông dân đang cày ruộng."], correct: 2, explain: "So sánh 'Trẻ em' với 'búp trên cành' qua từ 'như'." },
      { q: "Câu 'Em hãy đóng cửa sổ giúp cô nhé!' thuộc kiểu câu gì?", options: ["Câu kể", "Câu hỏi", "Câu khiến", "Câu cảm"], correct: 2, explain: "Câu dùng để đề nghị, yêu cầu người khác làm việc gì là câu khiến." },
      { q: "Từ nào chỉ người trí thức?", options: ["thợ mộc", "bác sĩ", "nông dân", "công nhân"], correct: 1, explain: "Bác sĩ, giáo viên, kĩ sư... là những người lao động trí óc (trí thức)." },
      { q: "Chọn từ viết ĐÚNG chính tả:", options: ["rực rở", "sử dụng", "xửa chữa", "nãng mạn"], correct: 1, explain: "'sử dụng' viết đúng chính tả (rực rỡ, sửa chữa, lãng mạn mới đúng)." },
      { q: "Bộ phận trả lời cho câu hỏi 'Khi nào?' trong câu 'Sáng nay, em đi học sớm.' là:", options: ["em", "đi học sớm", "Sáng nay", "sớm"], correct: 2, explain: "'Sáng nay' chỉ thời gian, trả lời câu hỏi 'Khi nào?'." },
      { q: "Dòng nào chỉ gồm các từ chỉ đặc điểm?", options: ["xanh biếc, chạy, cao", "hiền lành, chăm chỉ, rực rỡ", "cái bàn, quyển sách, viết", "mưa, nắng, gió"], correct: 1, explain: "hiền lành, chăm chỉ, rực rỡ đều là từ chỉ đặc điểm." },
      { q: "Trong câu 'Bông hoa hồng tỏa hương thơm ngát.', bộ phận trả lời câu hỏi 'Làm gì?' là:", options: ["Bông hoa hồng", "tỏa hương thơm ngát", "hoa hồng", "thơm ngát"], correct: 1, explain: "'tỏa hương thơm ngát' là bộ phận vị ngữ chỉ hoạt động." },
      { q: "Dấu hai chấm trong câu 'Giỏ quà gồm có: bánh, kẹo, sữa.' dùng để làm gì?", options: ["Dẫn lời nói trực tiếp", "Báo hiệu phần liệt kê", "Kết thúc câu", "Bộc lộ cảm xúc"], correct: 1, explain: "Dấu hai chấm báo hiệu phần liệt kê các món trong giỏ quà." },
      { q: "Từ nào cùng nghĩa với 'Tổ quốc'?", options: ["Quê hương", "Đất nước", "Thành phố", "Làng xóm"], correct: 1, explain: "'Tổ quốc' và 'Đất nước' có nghĩa tương đồng." },
      { q: "Câu nào là câu cảm?", options: ["Bạn đi đâu thế?", "Hãy đứng lên!", "Cảnh vật ở đây thật tuyệt vời!", "Lan đang đọc sách."], correct: 2, explain: "Câu cảm bộc lộ cảm xúc trực tiếp và thường có dấu chấm than." },
      { q: "Từ 'trung thực' có nghĩa là:", options: ["Hay giúp đỡ người khác", "Ngay thẳng, thật thà", "Chăm chỉ làm việc", "Thông minh, nhanh nhẹn"], correct: 1, explain: "Trung thực nghĩa là ngay thẳng, không nói dối." },
      { q: "Cách viết tên địa danh nào sau đây là ĐÚNG?", options: ["thành phố hồ chí minh", "Thành phố Hồ Chí Minh", "Thành Phố hồ chí minh", "thành Phố Hồ chí Minh"], correct: 1, explain: "Viết hoa 'Thành' (chữ cái đầu cụm từ) và 'Hồ Chí Minh'." }
    ],
    truefalse: [
      { q: "Câu 'Em hãy ngồi xuống!' là câu khiến.", isTrue: true, explain: "Câu nêu yêu cầu, đề nghị là câu khiến." },
      { q: "Từ 'như, là, tựa' thường dùng trong phép so sánh.", isTrue: true, explain: "Đó là các từ so sánh phổ biến." },
      { q: "Bác sĩ thuộc nhóm người lao động chân tay.", isTrue: false, explain: "Bác sĩ thuộc nhóm người lao động trí óc (trí thức)." },
      { q: "Dấu ngoặc kép dùng để đánh dấu lời nói trực tiếp.", isTrue: true, explain: "Đúng, dấu ngoặc kép dùng để dẫn lời nói trực tiếp." },
      { q: "'rực rỡ' viết sai chính tả.", isTrue: false, explain: "'rực rỡ' (thanh ngã) viết đúng chính tả." },
      { q: "Câu 'Bạn tên là gì?' là câu hỏi.", isTrue: true, explain: "Dùng để hỏi và kết thúc bằng dấu chấm hỏi." },
      { q: "Từ 'tươi tốt' là từ chỉ hoạt động.", isTrue: false, explain: "'tươi tốt' là từ chỉ đặc điểm." },
      { q: "Tên riêng 'Việt Nam' viết hoa cả hai chữ V và N.", isTrue: true, explain: "Đúng, tên quốc gia viết hoa chữ cái đầu mỗi tiếng." }
    ]
  },

  4: {
    matching: [
      { left: "học sinh, bàn ghế", right: "Danh từ" },
      { left: "chạy, suy nghĩ, đọc", right: "Động từ" },
      { left: "hiền hậu, rực rỡ", right: "Tính từ" },
      { left: "Chị ong nâu đi tìm mật", right: "Nhân hóa" },
      { left: "Có công mài sắt", right: "có ngày nên kim" },
      { left: "Uống nước", right: "nhớ nguồn" },
      { left: "Hà Nội, Sông Hồng", right: "Danh từ riêng" },
      { left: "Thương người", right: "như thể thương thân" },
      { left: "Lá lành", right: "đùm lá rách" },
      { left: "yêu thương, kính trọng", right: "Động từ chỉ tình cảm" },
      { left: "xanh ngắt, tím biếc", right: "Tính từ chỉ màu sắc" },
      { left: "Gan vàng", right: "dạ sắt" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu tục ngữ hoàn chỉnh:",
        items: [
          { label: "Một cây", value: 1 },
          { label: "làm", value: 2 },
          { label: "chẳng", value: 3 },
          { label: "nên", value: 4 },
          { label: "non.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp thành câu có biện pháp nhân hóa:",
        items: [
          { label: "Bác", value: 1 },
          { label: "mặt trời", value: 2 },
          { label: "mỉm cười", value: 3 },
          { label: "chào", value: 4 },
          { label: "buổi sáng.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp thành câu tục ngữ về lòng nhân ái:",
        items: [
          { label: "Môi", value: 1 },
          { label: "hở", value: 2 },
          { label: "thì", value: 3 },
          { label: "răng", value: 4 },
          { label: "lạnh.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp thành câu có đầy đủ Chủ ngữ - Vị ngữ:",
        items: [
          { label: "Những", value: 1 },
          { label: "cánh buồm", value: 2 },
          { label: "trắng", value: 3 },
          { label: "lướt nhẹ", value: 4 },
          { label: "trên biển.", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Tìm chủ ngữ trong câu: 'Đàn cò trắng đang bay lượn trên cánh đồng.'", answer: "Đàn cò trắng", accept: ["đàn cò trắng", "Đàn cò trắng"], explain: "Chủ ngữ trả lời câu hỏi 'Con gì?' → Đàn cò trắng." },
      { q: "Điền từ còn thiếu vào tục ngữ: 'Ăn quả nhớ kẻ ...'", answer: "trồng cây", accept: ["trồng cây"], explain: "Tục ngữ: 'Ăn quả nhớ kẻ trồng cây'." },
      { q: "Từ 'yêu thương' thuộc từ loại nào? (Danh từ / Động từ / Tính từ)", answer: "Động từ", accept: ["động từ", "Động từ"], explain: "'yêu thương' là động từ chỉ tình cảm, trạng thái." },
      { q: "Điền từ còn thiếu: 'Thương người như thể thương ...'", answer: "thân", accept: ["thân"], explain: "Tục ngữ: 'Thương người như thể thương thân'." },
      { q: "Dấu gạch ngang đặt ở đầu dòng trước lời nhân vật có tác dụng đánh dấu chỗ bắt đầu lời gì?", answer: "lời nói", accept: ["lời nói", "nói", "đối thoại"], explain: "Dấu gạch ngang đầu dòng đánh dấu chỗ bắt đầu lời nói của nhân vật trong đối thoại." },
      { q: "Điền chữ còn thiếu: 'Lá ...ành đùm lá rách.'", answer: "lành", accept: ["lành", "l"], explain: "Thành ngữ: 'Lá lành đùm lá rách'." },
      { q: "Điền từ còn thiếu: 'Đói cho sạch, rách cho ...'", answer: "thơm", accept: ["thơm"], explain: "Tục ngữ: 'Đói cho sạch, rách cho thơm'." },
      { q: "Danh từ chỉ tên riêng của người, địa danh được gọi là danh từ gì?", answer: "danh từ riêng", accept: ["danh từ riêng", "riêng"], explain: "Danh từ riêng là tên riêng của một sự vật nhất định." },
      { q: "Điền từ còn thiếu: 'Đi một ngày đàng, học một ... khôn.'", answer: "sàng", accept: ["sàng"], explain: "Tục ngữ: 'Đi một ngày đàng, học một sàng khôn'." },
      { q: "Trong câu 'Nước chảy đá mòn', từ 'chảy' thuộc từ loại nào?", answer: "Động từ", accept: ["động từ", "Động từ"], explain: "'chảy' là động từ chỉ hoạt động/trạng thái của nước." },
      { q: "Điền từ còn thiếu: 'Thất bại là mẹ ...'", answer: "thành công", accept: ["thành công"], explain: "Tục ngữ: 'Thất bại là mẹ thành công'." },
      { q: "Chủ ngữ trong câu 'Mặt trời mọc ở đằng đông.' là từ nào?", answer: "Mặt trời", accept: ["mặt trời", "Mặt trời"], explain: "Mặt trời là chủ ngữ." }
    ],
    quiz: [
      { q: "Dòng nào chỉ gồm các danh từ?", options: ["nhà cửa, cây cối, dòng sông", "chạy, nhảy, cây cối", "đẹp đẽ, dòng sông, hoa", "suy nghĩ, học tập, vui vẻ"], correct: 0, explain: "nhà cửa, cây cối, dòng sông đều là danh từ chỉ sự vật." },
      { q: "Trong câu 'Ông trời mặc áo giáp đen ra trận', tác giả đã dùng biện pháp gì?", options: ["So sánh", "Nhân hóa", "Điệp từ", "Liệt kê"], correct: 1, explain: "Gọi trời là 'Ông' và tả hành động 'mặc áo giáp, ra trận' như con người là nhân hóa." },
      { q: "Vị ngữ trong câu 'Những bông hoa cúc nở vàng rực.' là:", options: ["Những bông hoa", "hoa cúc", "nở vàng rực", "vàng rực"], correct: 2, explain: "Chủ ngữ là 'Những bông hoa cúc', vị ngữ là 'nở vàng rực'." },
      { q: "Thành ngữ nào nói về lòng dũng cảm?", options: ["Chịu thương chịu khó", "Gan vàng dạ sắt", "Kính trên nhường dưới", "Nước chảy đá mòn"], correct: 1, explain: "'Gan vàng dạ sắt' ca ngợi tinh thần gan dạ, dũng cảm." },
      { q: "Dấu ngoặc đơn ( ) thường dùng để làm gì?", options: ["Đánh dấu phần chú thích", "Kết thúc câu cảm", "Ngăn cách các vế câu", "Thay thế dấu chấm hỏi"], correct: 0, explain: "Dấu ngoặc đơn dùng để đánh dấu phần chú thích (giải thích thêm)." },
      { q: "Từ 'trong veo' thuộc từ loại nào?", options: ["Danh từ", "Động từ", "Tính từ", "Đại từ"], correct: 2, explain: "'trong veo' miêu tả tính chất, đặc điểm nên là tính từ." },
      { q: "Dòng nào chỉ gồm các động từ?", options: ["đi, đứng, ngồi, suy nghĩ", "bàn, ghế, chạy, nhảy", "đẹp, xấu, cao, thấp", "mùa xuân, hoa, lá"], correct: 0, explain: "đi, đứng, ngồi, suy nghĩ đều là động từ." },
      { q: "Câu nào có bộ phận trạng ngữ chỉ thời gian?", options: ["Trên cành cao, chim hót.", "Sáng sớm, em tập thể dục.", "Vì ốm, bạn Lan nghỉ học.", "Bằng xe đạp, em đến trường."], correct: 1, explain: "'Sáng sớm' là trạng ngữ chỉ thời gian." },
      { q: "Tục ngữ 'Nước chảy đá mòn' khuyên chúng ta điều gì?", options: ["Hãy tiết kiệm nước", "Kiên trì, nhẫn nại ắt sẽ thành công", "Yêu thiên nhiên", "Chăm chỉ tập thể dục"], correct: 1, explain: "Nước chảy mãi cũng làm mòn đá → khuyên sự kiên trì." },
      { q: "Từ 'tự tin' có nghĩa là gì?", options: ["Tin vào bản thân mình", "Không tin vào ai", "Tự cao tự đại", "Nhút nhát, rụt rè"], correct: 0, explain: "Tự tin là tin vào khả năng của bản thân." },
      { q: "Trong câu 'Cô giáo đang giảng bài.', từ 'đang' bổ sung ý nghĩa thời gian cho từ nào?", options: ["Cô giáo", "giảng", "bài", "cô"], correct: 1, explain: "'đang' bổ sung ý nghĩa cho động từ 'giảng'." },
      { q: "Từ nào là danh từ chung?", options: ["Sông Hồng", "dòng sông", "Bác Hồ", "Hà Nội"], correct: 1, explain: "'dòng sông' là danh từ chung chỉ tất cả các dòng sông." }
    ],
    truefalse: [
      { q: "Danh từ là những từ chỉ sự vật (người, vật, hiện tượng, khái niệm).", isTrue: true, explain: "Đúng với định nghĩa danh từ." },
      { q: "Từ 'vui vẻ' là động từ.", isTrue: false, explain: "'vui vẻ' là tính từ." },
      { q: "Gọi con vật bằng 'chị, bác, chú' là một cách nhân hóa.", isTrue: true, explain: "Dùng từ ngữ gọi người để gọi vật là phép nhân hóa." },
      { q: "Dấu ngoặc đơn dùng để kết thúc câu hỏi.", isTrue: false, explain: "Dấu ngoặc đơn dùng để đánh dấu phần chú thích." },
      { q: "Câu tục ngữ 'Có công mài sắt, có ngày nên kim' khuyên ta kiên trì.", isTrue: true, explain: "Đúng." },
      { q: "Trong câu, trạng ngữ luôn đứng ở cuối câu.", isTrue: false, explain: "Trạng ngữ thường đứng ở đầu câu, giữa câu hoặc cuối câu." },
      { q: "'Lá lành đùm lá rách' nói về tinh thần tương thân tương ái.", isTrue: true, explain: "Đúng." },
      { q: "Tính từ dùng để miêu tả đặc điểm, tính chất của sự vật, hoạt động.", isTrue: true, explain: "Đúng." }
    ]
  },

  5: {
    matching: [
      { left: "dũng cảm - anh hùng", right: "Từ đồng nghĩa" },
      { left: "đoàn kết - chia rẽ", right: "Từ trái nghĩa" },
      { left: "con đường - đường phèn", right: "Từ đồng âm" },
      { left: "chân bàn - chân người", right: "Từ đa nghĩa" },
      { left: "tôi, chúng ta, họ", right: "Đại từ" },
      { left: "và, nhưng, vì, nên", right: "Kết từ" },
      { left: "Vì... nên...", right: "Quan hệ nguyên nhân - kết quả" },
      { left: "Tuy... nhưng...", right: "Quan hệ tương phản" },
      { left: "Nếu... thì...", right: "Quan hệ điều kiện - kết quả" },
      { left: "lặp lại từ để nhấn mạnh", right: "Điệp từ, điệp ngữ" },
      { left: "xanh biếc - xanh thẫm", right: "Từ đồng nghĩa không hoàn toàn" },
      { left: "cao - thấp", right: "Cặp từ trái nghĩa" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu ghép hoàn chỉnh:",
        items: [
          { label: "Vì", value: 1 },
          { label: "trời mưa to", value: 2 },
          { label: "nên", value: 3 },
          { label: "đường phố", value: 4 },
          { label: "rất vắng.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp thành câu tục ngữ đúng:",
        items: [
          { label: "Đoàn kết", value: 1 },
          { label: "là", value: 2 },
          { label: "sức mạnh", value: 3 },
          { label: "vô địch", value: 4 },
          { label: "của chúng ta.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp thành câu ghép chỉ quan hệ tương phản:",
        items: [
          { label: "Tuy", value: 1 },
          { label: "nhà xa", value: 2 },
          { label: "nhưng", value: 3 },
          { label: "Lan", value: 4 },
          { label: "luôn đi học sớm.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp thành câu ghép chỉ điều kiện - kết quả:",
        items: [
          { label: "Nếu", value: 1 },
          { label: "em chăm chỉ", value: 2 },
          { label: "thì", value: 3 },
          { label: "kết quả", value: 4 },
          { label: "sẽ rất tốt.", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền kết từ thích hợp: 'Tuy nhà xa ... bạn Minh luôn đi học đúng giờ.'", answer: "nhưng", accept: ["nhưng"], explain: "Cặp kết từ chỉ quan hệ tương phản là 'Tuy ... nhưng ...'." },
      { q: "Từ trái nghĩa với 'hòa bình' là từ nào?", answer: "chiến tranh", accept: ["chiến tranh"], explain: "Hòa bình trái nghĩa với chiến tranh." },
      { q: "Trong câu 'Bạn Lan học giỏi, còn bạn Hùng hát hay', có mấy vế câu?", answer: "2", accept: ["2", "hai", "2 vế"], explain: "Đây là câu ghép gồm 2 vế câu nối với nhau bằng kết từ 'còn'." },
      { q: "Từ 'chín' trong 'lúa chín' và 'chín quả cam' là từ đồng âm hay từ đa nghĩa?", answer: "từ đồng âm", accept: ["từ đồng âm", "đồng âm"], explain: "Hai nghĩa hoàn toàn khác nhau (trạng thái của quả/lúa và số đếm 9) nên là từ đồng âm." },
      { q: "Điền từ còn thiếu: 'Lá rụng về ...'", answer: "cội", accept: ["cội"], explain: "Thành ngữ: 'Lá rụng về cội'." },
      { q: "Từ dùng để xưng hô hoặc thay thế cho danh từ, động từ, tính từ để tránh lặp được gọi là gì?", answer: "Đại từ", accept: ["đại từ", "Đại từ"], explain: "Đại từ dùng để xưng hô hoặc thay thế cho từ ngữ đã nêu." },
      { q: "Điền kết từ thích hợp: 'Không những học giỏi ... bạn ấy còn rất lễ phép.'", answer: "mà", accept: ["mà"], explain: "Cặp kết từ tăng tiến: 'Không những ... mà ...'." },
      { q: "Từ đồng nghĩa với 'siêng năng' là từ nào? (chăm chỉ / lười biếng)", answer: "chăm chỉ", accept: ["chăm chỉ"], explain: "Siêng năng đồng nghĩa với chăm chỉ." },
      { q: "Từ 'mùa xuân' và 'tuổi xuân' có từ 'xuân' là từ đồng âm hay từ đa nghĩa?", answer: "từ đa nghĩa", accept: ["từ đa nghĩa", "đa nghĩa"], explain: "Tuổi xuân mượn nét nghĩa tươi trẻ của mùa xuân → từ đa nghĩa." },
      { q: "Điền từ còn thiếu: 'Trăm hay không bằng ... quen.'", answer: "tay", accept: ["tay"], explain: "Tục ngữ: 'Trăm hay không bằng tay quen'." },
      { q: "Điền đại từ xưng hô thích hợp: 'Lan là bạn thân của ...'", answer: "tôi", accept: ["tôi", "tớ", "em", "mình"], explain: "Các đại từ xưng hô ngôi thứ nhất: tôi, tớ, mình, em." },
      { q: "Trong câu 'Học, học nữa, học mãi', tác giả đã dùng biện pháp nghệ thuật gì?", answer: "điệp từ", accept: ["điệp từ", "điệp ngữ"], explain: "Lặp lại từ 'học' 3 lần là phép điệp từ." }
    ],
    quiz: [
      { q: "Trong chương trình GDPT 2018, các từ 'và, nhưng, vì, nên, nếu, thì' được gọi là:", options: ["Đại từ", "Kết từ", "Tính từ", "Động từ"], correct: 1, explain: "Kết từ (trước đây gọi là quan hệ từ) dùng để nối các từ ngữ hoặc các vế câu." },
      { q: "Cặp từ nào dưới đây là từ đồng nghĩa?", options: ["cao - thấp", "non sông - đất nước", "nhanh - chậm", "bàn - ghế"], correct: 1, explain: "'non sông' và 'đất nước' có nghĩa giống nhau." },
      { q: "Câu nào là câu ghép?", options: ["Mùa xuân đến, trăm hoa đua nở.", "Em đi học bằng xe đạp.", "Những chú chim hót líu lo trên cành.", "Bầu trời trong xanh và cao vút."], correct: 0, explain: "'Mùa xuân đến' (CN1-VN1), 'trăm hoa đua nở' (CN2-VN2) → 2 vế câu." },
      { q: "Biện pháp lặp lại một từ ngữ để nhấn mạnh ý và tạo nhịp điệu gọi là gì?", options: ["So sánh", "Nhân hóa", "Điệp từ, điệp ngữ", "Nói quá"], correct: 2, explain: "Điệp từ, điệp ngữ là lặp lại từ ngữ để làm nổi bật ý, tăng sức biểu cảm." },
      { q: "Từ 'mắt' trong 'mắt na' và 'đôi mắt' có quan hệ gì?", options: ["Từ đồng âm", "Từ đa nghĩa", "Từ trái nghĩa", "Từ ghép"], correct: 1, explain: "Có nét nghĩa chung (chỗ tròn giống con mắt) nên là từ đa nghĩa." },
      { q: "Cặp kết từ nào biểu thị quan hệ điều kiện - kết quả?", options: ["Vì ... nên ...", "Tuy ... nhưng ...", "Nếu ... thì ...", "Không những ... mà còn ..."], correct: 2, explain: "'Nếu ... thì ...' biểu thị quan hệ giả thiết/điều kiện - kết quả." },
      { q: "Từ 'câu' trong 'câu cá' và 'câu văn' là:", options: ["Từ đồng nghĩa", "Từ đồng âm", "Từ đa nghĩa", "Từ trái nghĩa"], correct: 1, explain: "Nghĩa hoàn toàn khác nhau, chỉ trùng âm đọc → từ đồng âm." },
      { q: "Từ nào trái nghĩa với 'khổng lồ'?", options: ["to lớn", "tí hon", "vĩ đại", "đồ sộ"], correct: 1, explain: "'khổng lồ' trái nghĩa với 'tí hon'." },
      { q: "Trong câu 'Hùng rất thích đọc sách, cậu ấy thường vào thư viện.', từ 'cậu ấy' là:", options: ["Danh từ", "Động từ", "Đại từ thay thế", "Kết từ"], correct: 2, explain: "'cậu ấy' là đại từ dùng để thay thế cho 'Hùng' nhằm liên kết câu." },
      { q: "Thành ngữ nào nói về tinh thần đoàn kết?", options: ["Một cây làm chẳng nên non", "Đứng núi này trông núi nọ", "Nước đến chân mới nhảy", "Ếch ngồi đáy giếng"], correct: 0, explain: "'Một cây làm chẳng nên non / Ba cây chụm lại nên hòn núi cao'." },
      { q: "Câu đơn khác câu ghép ở điểm nào?", options: ["Câu đơn có nhiều vế câu", "Câu đơn chỉ có một cụm Chủ - Vị làm nòng cốt", "Câu đơn không có chủ ngữ", "Câu đơn luôn ngắn hơn 5 chữ"], correct: 1, explain: "Câu đơn có 1 cụm C-V nòng cốt; câu ghép có từ 2 cụm C-V trở lên." },
      { q: "Dòng nào chứa toàn từ đồng nghĩa chỉ màu vàng?", options: ["vàng hoe, vàng ối, vàng rực", "vàng ối, xanh biếc, đỏ thắm", "vàng rực, trắng tinh, đen láy", "vàng hoe, tím ngắt, hồng hào"], correct: 0, explain: "vàng hoe, vàng ối, vàng rực đều miêu tả sắc thái màu vàng." }
    ],
    truefalse: [
      { q: "Kết từ là tên gọi mới trong GDPT 2018 thay cho quan hệ từ.", isTrue: true, explain: "Đúng, GDPT 2018 gọi nhóm từ nối như 'và, nhưng, vì, nên' là kết từ." },
      { q: "Từ đồng âm là những từ có nghĩa giống nhau.", isTrue: false, explain: "Từ đồng âm giống nhau về âm thanh nhưng nghĩa hoàn toàn khác nhau." },
      { q: "Câu ghép có ít nhất 2 vế câu (2 cụm C-V không bao chứa nhau).", isTrue: true, explain: "Đúng." },
      { q: "Đại từ 'chúng ta' dùng để xưng hô.", isTrue: true, explain: "Đúng." },
      { q: "'lạc đường' và 'củ lạc' là từ đa nghĩa.", isTrue: false, explain: "Đây là từ đồng âm vì nghĩa không liên quan gì nhau." },
      { q: "Cặp kết từ 'Vì ... nên ...' biểu thị quan hệ nguyên nhân - kết quả.", isTrue: true, explain: "Đúng." },
      { q: "Điệp từ là lặp lại một từ ngữ để tạo nhịp điệu và nhấn mạnh ý.", isTrue: true, explain: "Đúng." },
      { q: "'cần cù' và 'lười nhác' là hai từ đồng nghĩa.", isTrue: false, explain: "Đây là hai từ trái nghĩa." }
    ]
  }
};
