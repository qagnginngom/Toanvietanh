window.APP_DATA.vietnamese = {
  1: {
    matching: [
      { left: "ba", right: "âm b + a" },
      { left: "cá", right: "âm c + a + sắc" },
      { left: "bò", right: "âm b + o + huyền" },
      { left: "cô", right: "âm c + ô" },
      { left: "đỏ", right: "âm đ + o + hỏi" },
      { left: "bơ", right: "âm b + ơ" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các chữ cái theo đúng thứ tự bảng chữ cái Tiếng Việt:",
        items: [
          { label: "a", value: 1 },
          { label: "ă", value: 2 },
          { label: "â", value: 3 },
          { label: "b", value: 4 },
          { label: "c", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các tiếng sau thành câu ngắn 3 tiếng:",
        items: [
          { label: "Bà", value: 1 },
          { label: "bế", value: 2 },
          { label: "bé.", value: 3 }
        ]
      }
    ],
    fillblank: [
      { q: "Tiếng 'bà' có thanh gì? (huyền / sắc)", answer: "huyền", accept: ["huyền", "thanh huyền"], explain: "Tiếng 'bà' mang dấu huyền (`)." },
      { q: "Tiếng 'cá' có thanh gì? (huyền / sắc)", answer: "sắc", accept: ["sắc", "thanh sắc"], explain: "Tiếng 'cá' mang dấu sắc (´)." },
      { q: "Ghép âm 'b' với âm 'a' và thanh sắc được tiếng gì?", answer: "bá", accept: ["bá"], explain: "b + a + sắc = bá." },
      { q: "Ghép âm 'đ' với âm 'ô' được tiếng gì?", answer: "đô", accept: ["đô"], explain: "đ + ô = đô." },
      { q: "Điền âm đầu còn thiếu: '...on cá' (c / b)", answer: "c", accept: ["c", "con"], explain: "c + on = con (con cá)." },
      { q: "Trong bảng chữ cái, chữ đứng ngay sau chữ 'c' là chữ gì?", answer: "d", accept: ["d"], explain: "Thứ tự: a, ă, â, b, c, d, đ..." }
    ],
    quiz: [
      { q: "Trong bảng chữ cái Tiếng Việt, sau chữ 'a' là chữ gì?", options: ["b", "ă", "c", "â"], correct: 1, explain: "Thứ tự bảng chữ cái: a, ă, â, b, c..." },
      { q: "Tiếng nào có âm đầu là 'b'?", options: ["cô giáo", "bàn học", "đỏ thắm", "con gà"], correct: 1, explain: "'bàn' bắt đầu bằng âm 'b'." },
      { q: "Tiếng 'cò' mang thanh gì?", options: ["Thanh sắc", "Thanh huyền", "Thanh hỏi", "Thanh nặng"], correct: 1, explain: "Tiếng 'cò' mang thanh huyền." },
      { q: "Từ nào chỉ đồ dùng học tập?", options: ["cái bát", "quyển vở", "con cá", "quả na"], correct: 1, explain: "Quyển vở là đồ dùng học tập." },
      { q: "Tiếng nào chứa âm 'ơ'?", options: ["quả bơ", "cô bé", "bố mẹ", "con bò"], correct: 0, explain: "Tiếng 'bơ' chứa âm 'ơ'." },
      { q: "Chọn từ chỉ người thân:", options: ["cái bàn", "bố mẹ", "con mèo", "quyển sách"], correct: 1, explain: "Bố mẹ là người thân trong gia đình." }
    ],
    truefalse: [
      { q: "Tiếng 'bố' mang thanh sắc.", isTrue: true, explain: "Đúng, dấu sắc trên âm ô." },
      { q: "Chữ 'đ' đứng trước chữ 'd' trong bảng chữ cái.", isTrue: false, explain: "Chữ 'd' đứng trước chữ 'đ' (d rồi đến đ)." },
      { q: "Tiếng 'cô' gồm âm 'c' và âm 'ô'.", isTrue: true, explain: "Đúng." },
      { q: "Tiếng 'cà' mang thanh sắc.", isTrue: false, explain: "Tiếng 'cà' mang thanh huyền." },
      { q: "Từ 'bút chì' là đồ dùng học tập.", isTrue: true, explain: "Đúng." },
      { q: "Tiếng 'bé' có âm đầu là 'đ'.", isTrue: false, explain: "Tiếng 'bé' có âm đầu là 'b'." }
    ]
  },

  2: {
    matching: [
      { left: "k", right: "đứng trước i, e, ê" },
      { left: "c", right: "đứng trước a, o, ô, u" },
      { left: "gh", right: "cái ghế" },
      { left: "ngh", right: "lắng nghe" },
      { left: "g", right: "con gà" },
      { left: "ng", right: "con ngựa" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các tiếng sau thành câu hoàn chỉnh:",
        items: [
          { label: "Bé", value: 1 },
          { label: "vẽ", value: 2 },
          { label: "con", value: 3 },
          { label: "ghẹ.", value: 4 }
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
      }
    ],
    fillblank: [
      { q: "Điền c hoặc k vào chỗ trống: '...ái kéo'", answer: "c", accept: ["c"], explain: "Chữ 'c' đứng trước âm a nên viết là 'cái kéo'." },
      { q: "Điền c hoặc k vào chỗ trống: '...on kiến'", answer: "k", accept: ["k"], explain: "Chữ 'k' đứng trước âm i nên viết là 'kiến'." },
      { q: "Điền g hoặc gh vào chỗ trống: 'cái ...ế'", answer: "gh", accept: ["gh"], explain: "Chữ 'gh' đứng trước ê nên viết là 'cái ghế'." },
      { q: "Điền ng hoặc ngh vào chỗ trống: 'lắng ...e'", answer: "ngh", accept: ["ngh"], explain: "Chữ 'ngh' đứng trước e nên viết là 'lắng nghe'." },
      { q: "Điền c hoặc k vào chỗ trống: '...ể chuyện'", answer: "k", accept: ["k"], explain: "'k' đứng trước âm ê → 'kể chuyện'." },
      { q: "Điền ng hoặc ngh vào chỗ trống: 'củ ...ệ'", answer: "ngh", accept: ["ngh"], explain: "'ngh' đứng trước âm ê → 'củ nghệ'." }
    ],
    quiz: [
      { q: "Chữ 'k' chỉ đứng trước những âm nào?", options: ["a, o, u", "i, e, ê", "ă, â, ô", "ư, ơ, a"], correct: 1, explain: "Quy tắc chính tả: k, gh, ngh luôn đứng trước i, e, ê." },
      { q: "Từ nào viết ĐÚNG chính tả?", options: ["con ghà", "cái gế", "con nghé", "ngôi nhè"], correct: 2, explain: "'con nghé' viết đúng vì 'ngh' đứng trước 'é'." },
      { q: "Chọn từ viết ĐÚNG:", options: ["cái kặp", "cái cặp", "ghà trống", "kái bàn"], correct: 1, explain: "'c' đứng trước 'ă' nên viết là 'cái cặp'." },
      { q: "Tiếng 'bạn' mang thanh gì?", options: ["Thanh sắc", "Thanh huyền", "Thanh hỏi", "Thanh nặng"], correct: 3, explain: "Tiếng 'bạn' mang thanh nặng (.)." },
      { q: "Từ nào viết SAI chính tả?", options: ["ghi nhớ", "ghế gỗ", "gà mái", "ghà con"], correct: 3, explain: "Phải viết là 'gà con' (chữ 'g' đứng trước 'a')." },
      { q: "Từ nào có thanh ngã (~)?", options: ["quyển vở", "cái mũ", "cửa sổ", "ngọn cỏ"], correct: 1, explain: "Tiếng 'mũ' mang thanh ngã (~)." }
    ],
    truefalse: [
      { q: "Chữ 'gh' đứng trước âm 'a' là đúng chính tả.", isTrue: false, explain: "'gh' chỉ đứng trước i, e, ê. Trước 'a' phải dùng 'g' (gà)." },
      { q: "'kính râm' viết đúng chính tả.", isTrue: true, explain: "'k' đứng trước 'i' là đúng." },
      { q: "'con ngé' viết đúng chính tả.", isTrue: false, explain: "Trước 'é' phải dùng 'ngh' → 'con nghé'." },
      { q: "Từ 'quả bưởi' mang thanh ngã.", isTrue: false, explain: "Tiếng 'quả' và 'bưởi' đều mang thanh hỏi." },
      { q: "'cái ghế' viết đúng chính tả.", isTrue: true, explain: "'gh' đứng trước 'ê' là đúng." },
      { q: "'cô giáo' viết đúng chính tả.", isTrue: true, explain: "'c' đứng trước 'ô' và 'g' đứng trước 'i' (giáo)." }
    ]
  },

  3: {
    matching: [
      { left: "con gà", right: "động vật" },
      { left: "hoa hồng", right: "loài hoa" },
      { left: "quả cam", right: "trái cây" },
      { left: "màu xanh", right: "màu sắc" },
      { left: "ông bà", right: "người thân" },
      { left: "quyển vở", right: "đồ dùng học tập" }
    ],
    sorting: [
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
          { label: "Bé", value: 1 },
          { label: "rất", value: 2 },
          { label: "chăm", value: 3 },
          { label: "học", value: 4 },
          { label: "bài.", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền tiếng còn thiếu: 'Con trâu đang ăn ...'", answer: "cỏ", accept: ["cỏ"], explain: "Con trâu ăn cỏ." },
      { q: "Tiếng 'bàn' có vần gì?", answer: "an", accept: ["an"], explain: "b + an + huyền = bàn." },
      { q: "Tiếng 'hát' có vần gì?", answer: "at", accept: ["at"], explain: "h + at + sắc = hát." },
      { q: "Điền dấu hỏi hoặc ngã: 'quyển ...ở' (vở)", answer: "vở", accept: ["vở", "hỏi"], explain: "Viết đúng là 'quyển vở' (thanh hỏi)." },
      { q: "Điền tiếng còn thiếu: 'Con mèo trèo cây ...'", answer: "cau", accept: ["cau"], explain: "Đồng dao: 'Con mèo mà trèo cây cau'." },
      { q: "Tiếng 'nón' có âm đầu là chữ gì?", answer: "n", accept: ["n"], explain: "n + on + sắc = nón." }
    ],
    quiz: [
      { q: "Từ nào chỉ con vật sống dưới nước?", options: ["con mèo", "con cá", "con gà", "con voi"], correct: 1, explain: "Con cá sống dưới nước." },
      { q: "Tiếng nào có vần 'ôn'?", options: ["con chồn", "bông hoa", "cái bàn", "quả mận"], correct: 0, explain: "Tiếng 'chồn' có vần 'ôn'." },
      { q: "Từ nào viết ĐÚNG chính tả?", options: ["vẽ tranh", "vẻ tranh", "rực rở", "cái mủ"], correct: 0, explain: "'vẽ tranh' viết đúng (vẽ mang thanh ngã)." },
      { q: "Trong câu 'Mẹ mua cho bé chiếc mũ đỏ.', ai là người mua mũ?", options: ["Bé", "Mẹ", "Bà", "Cô giáo"], correct: 1, explain: "Mẹ là người mua mũ cho bé." },
      { q: "Từ nào chỉ loài hoa?", options: ["hoa cúc", "quả xoài", "con thỏ", "cái ghế"], correct: 0, explain: "Hoa cúc là loài hoa." },
      { q: "Từ nào chỉ người thân trong gia đình?", options: ["cô giáo", "bác sĩ", "em gái", "bạn bè"], correct: 2, explain: "Em gái là người thân trong gia đình." }
    ],
    truefalse: [
      { q: "Tiếng 'mưa' có vần 'ưa'.", isTrue: true, explain: "Tiếng 'mưa' gồm âm đầu 'm' và vần 'ưa'." },
      { q: "Từ 'con cá' chỉ đồ dùng học tập.", isTrue: false, explain: "Con cá là động vật." },
      { q: "Tiếng 'tốt' có vần 'ôt'.", isTrue: true, explain: "t + ôt + sắc = tốt." },
      { q: "Từ 'bút chì' viết đúng chính tả.", isTrue: true, explain: "Đúng." },
      { q: "Tiếng 'ngã' mang thanh hỏi.", isTrue: false, explain: "Tiếng 'ngã' mang thanh ngã (~)." },
      { q: "Cuối câu kể ta dùng dấu chấm (.).", isTrue: true, explain: "Đúng." }
    ]
  },

  4: {
    matching: [
      { left: "hoa", right: "vần oa" },
      { left: "xòe", right: "vần oe" },
      { left: "khuy", right: "vần uy" },
      { left: "huệ", right: "vần uê" },
      { left: "diều", right: "vần iêu" },
      { left: "suối", right: "vần uôi" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các tiếng sau thành câu hoàn chỉnh:",
        items: [
          { label: "Hoa", value: 1 },
          { label: "phượng", value: 2 },
          { label: "nở", value: 3 },
          { label: "đỏ", value: 4 },
          { label: "rực.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các tiếng sau thành câu hoàn chỉnh:",
        items: [
          { label: "Cánh", value: 1 },
          { label: "diều", value: 2 },
          { label: "bay", value: 3 },
          { label: "cao", value: 4 },
          { label: "tít.", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền chữ còn thiếu: 'Bầu trời có màu ...anh.' (x / s)", answer: "x", accept: ["x", "xanh"], explain: "Màu xanh viết với chữ 'x'." },
      { q: "Tiếng 'hoa' có vần gì?", answer: "oa", accept: ["oa"], explain: "h + oa = hoa." },
      { q: "Điền l hoặc n vào chỗ trống: '...á cây'", answer: "l", accept: ["l", "lá"], explain: "Viết đúng là 'lá cây'." },
      { q: "Điền s hoặc x vào chỗ trống: 'ngôi ...ao'", answer: "s", accept: ["s", "sao"], explain: "Viết đúng là 'ngôi sao'." },
      { q: "Điền tiếng còn thiếu: 'Mặt trời mọc ở đằng ...'", answer: "đông", accept: ["đông", "Đông"], explain: "Mặt trời mọc ở hướng đông." },
      { q: "Điền chữ còn thiếu: 'quả ...ứng gà' (tr / ch)", answer: "tr", accept: ["tr", "trứng"], explain: "Viết đúng là 'quả trứng'." }
    ],
    quiz: [
      { q: "Tiếng 'hoa' có vần gì?", options: ["oa", "ho", "a", "ua"], correct: 0, explain: "Tiếng 'hoa' gồm âm đầu 'h' và vần 'oa'." },
      { q: "Từ nào có vần 'oi'?", options: ["con voi", "quả xoài", "cái còi", "cả voi và còi"], correct: 3, explain: "Cả 'voi' và 'còi' đều có vần 'oi'." },
      { q: "Từ nào viết ĐÚNG chính tả?", options: ["xạch sẽ", "sạch sẽ", "sinh đẹp", "xao sáng"], correct: 1, explain: "'sạch sẽ' viết đúng chính tả (xinh đẹp, sao sáng mới đúng)." },
      { q: "Tiếng nào chứa vần 'yêu'?", options: ["yêu quý", "cánh diều", "chim sâu", "mùa thu"], correct: 0, explain: "Tiếng 'yêu' chứa vần 'yêu'." },
      { q: "Từ nào viết ĐÚNG?", options: ["núa chín", "lúa chín", "nắng nghe", "lồi cơm"], correct: 1, explain: "'lúa chín' viết đúng." },
      { q: "Tiếng 'tuổi' có vần gì?", options: ["ui", "uôi", "ôi", "ơi"], correct: 1, explain: "t + uôi + hỏi = tuổi." }
    ],
    truefalse: [
      { q: "Tiếng 'trường' có âm đầu là 'ch'.", isTrue: false, explain: "Tiếng 'trường' có âm đầu là 'tr'." },
      { q: "Tiếng 'huệ' có vần 'uê'.", isTrue: true, explain: "h + uê + nặng = huệ." },
      { q: "'xinh xắn' viết đúng chính tả.", isTrue: true, explain: "Đúng." },
      { q: "'con sâu' viết sai chính tả.", isTrue: false, explain: "'con sâu' viết đúng chính tả." },
      { q: "Tiếng 'khoẻ' có vần 'oe'.", isTrue: true, explain: "kh + oe + hỏi = khoẻ." },
      { q: "'bông hoa' có tiếng 'hoa' chứa vần 'oa'.", isTrue: true, explain: "Đúng." }
    ]
  },

  5: {
    matching: [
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
          { label: "Em", value: 1 },
          { label: "yêu", value: 2 },
          { label: "mái", value: 3 },
          { label: "trường", value: 4 },
          { label: "này.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các tiếng sau thành câu hoàn chỉnh:",
        items: [
          { label: "Các bạn", value: 1 },
          { label: "cùng", value: 2 },
          { label: "nhau", value: 3 },
          { label: "chơi", value: 4 },
          { label: "đá cầu.", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền chữ còn thiếu: '...iển sách'", answer: "quy", accept: ["quy", "quyển"], explain: "Viết đúng là 'quyển sách'." },
      { q: "Đầu câu phải viết như thế nào? (viết hoa / viết thường)", answer: "viết hoa", accept: ["viết hoa", "hoa"], explain: "Chữ cái đầu câu luôn phải viết hoa." },
      { q: "Điền từ còn thiếu: 'Em đi học ở ...'", answer: "trường", accept: ["trường", "trường học"], explain: "Học sinh đi học ở trường." },
      { q: "Điền từ còn thiếu: 'Mùa ... có hoa đào, hoa mai nở rộ.'", answer: "xuân", accept: ["xuân"], explain: "Mùa xuân có hoa đào, hoa mai nở." },
      { q: "Tên riêng 'Lan' phải viết hoa chữ cái nào?", answer: "L", accept: ["L", "l"], explain: "Tên riêng của người viết hoa chữ cái đầu: Lan." },
      { q: "Điền dấu câu thích hợp vào cuối câu: 'Hôm nay em đi học.' (chỉ điền ký hiệu)", answer: ".", accept: [".", "dấu chấm"], explain: "Cuối câu kể dùng dấu chấm (.)." }
    ],
    quiz: [
      { q: "Câu nào dưới đây viết đúng quy tắc?", options: ["Bé đi học", "Bé đi học.", "bé đi học.", "Bé đi học,"], correct: 1, explain: "Đầu câu viết hoa và cuối câu kể có dấu chấm." },
      { q: "Cách viết tên người nào sau đây ĐÚNG?", options: ["nguyễn lan", "Nguyễn lan", "Nguyễn Lan", "nguyễn Lan"], correct: 2, explain: "Tên người viết hoa chữ cái đầu của mỗi tiếng: Nguyễn Lan." },
      { q: "Trong câu 'Bố em là kĩ sư.', bố làm nghề gì?", options: ["Bác sĩ", "Kĩ sư", "Giáo viên", "Công nhân"], correct: 1, explain: "Câu văn cho biết bố làm kĩ sư." },
      { q: "Từ nào chỉ hoạt động của học sinh ở lớp?", options: ["nghe giảng", "cái bảng", "quyển sách", "viên phấn"], correct: 0, explain: "'nghe giảng' là từ chỉ hoạt động." },
      { q: "Đọc câu: 'Sáng chủ nhật, cả nhà em đi công viên.' Gia đình đi đâu?", options: ["Đi siêu thị", "Đi công viên", "Đi về quê", "Đi học"], correct: 1, explain: "Cả nhà đi công viên." },
      { q: "Từ nào cùng nghĩa với 'chăm chỉ'?", options: ["siêng năng", "lười biếng", "vui vẻ", "nhanh nhẹn"], correct: 0, explain: "'chăm chỉ' và 'siêng năng' có nghĩa giống nhau." }
    ],
    truefalse: [
      { q: "Tên người phải viết hoa chữ cái đầu.", isTrue: true, explain: "Tên riêng của người luôn viết hoa chữ cái đầu mỗi tiếng." },
      { q: "Câu 'bé đang đọc sách.' viết đúng quy tắc.", isTrue: false, explain: "Đầu câu phải viết hoa: 'Bé đang đọc sách.'." },
      { q: "Từ 'bác sĩ' chỉ nghề nghiệp.", isTrue: true, explain: "Đúng." },
      { q: "Cuối câu hỏi ta dùng dấu chấm (.).", isTrue: false, explain: "Cuối câu hỏi dùng dấu chấm hỏi (?)." },
      { q: "Mùa hè có hoa phượng nở đỏ rực.", isTrue: true, explain: "Đúng, hoa phượng nở vào mùa hè." },
      { q: "'ghế đá' viết đúng chính tả.", isTrue: true, explain: "Đúng." }
    ]
  },

  6: {
    matching: [
      { left: "kể chuyện", right: "k đứng trước ê" },
      { left: "ghi nhớ", right: "gh đứng trước i" },
      { left: "nghỉ hè", right: "ngh đứng trước i" },
      { left: "con mèo", right: "tiếng có vần eo" },
      { left: "bông hoa", right: "tiếng có vần oa" },
      { left: "lớp một", right: "tiếng có vần ôt" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các tiếng sau thành câu hoàn chỉnh:",
        items: [
          { label: "Chúng em", value: 1 },
          { label: "sắp", value: 2 },
          { label: "hoàn thành", value: 3 },
          { label: "năm học", value: 4 },
          { label: "lớp một.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các tiếng sau thành câu tục ngữ quen thuộc:",
        items: [
          { label: "Công cha", value: 1 },
          { label: "như", value: 2 },
          { label: "núi", value: 3 },
          { label: "Thái", value: 4 },
          { label: "Sơn.", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền c hoặc k: '...ì nghỉ hè'", answer: "k", accept: ["k", "kì"], explain: "'k' đứng trước 'i' → 'kì nghỉ hè'." },
      { q: "Điền g hoặc gh: '...ặp gỡ bạn bè'", answer: "g", accept: ["g", "gặp"], explain: "'g' đứng trước 'ă' → 'gặp gỡ'." },
      { q: "Điền ng hoặc ngh: 'suy ...ĩ'", answer: "ngh", accept: ["ngh", "nghĩ"], explain: "'ngh' đứng trước 'i' → 'suy nghĩ'." },
      { q: "Điền từ còn thiếu: 'Chim hót ...íu lo trên cành.' (l / n)", answer: "l", accept: ["l", "líu"], explain: "Viết đúng là 'líu lo'." },
      { q: "Điền dấu câu cuối câu hỏi: 'Bạn có thích đi học không...'", answer: "?", accept: ["?", "dấu chấm hỏi"], explain: "Cuối câu hỏi dùng dấu chấm hỏi (?)." },
      { q: "Điền từ còn thiếu: 'Cô giáo như ... hiền.'", answer: "mẹ", accept: ["mẹ"], explain: "Cô giáo như mẹ hiền." }
    ],
    quiz: [
      { q: "Chọn dòng viết ĐÚNG tất cả các từ:", options: ["con ghà, cái kẹo, lắng nghe", "con gà, cái kẹo, lắng nghe", "con gà, cái kẹo, lắng nge", "con gà, cái kéo, cái gế"], correct: 1, explain: "'con gà, cái kẹo, lắng nghe' đều viết đúng chính tả." },
      { q: "Từ nào chỉ tình cảm đẹp với thầy cô?", options: ["kính trọng", "lười biếng", "ồn ào", "nóng nảy"], correct: 0, explain: "Học sinh luôn kính trọng thầy cô giáo." },
      { q: "Đọc đoạn: 'Ve kêu râm ran, hoa phượng nở đỏ sân trường.' Đây là mùa nào?", options: ["Mùa xuân", "Mùa hè", "Mùa thu", "Mùa đông"], correct: 1, explain: "Ve kêu và hoa phượng nở là dấu hiệu mùa hè (cuối năm học)." },
      { q: "Câu nào là câu hỏi?", options: ["Em rất thích đọc sách.", "Hôm nay trời nắng đẹp.", "Cậu đang làm bài tập à?", "Hãy giữ trật tự!"], correct: 2, explain: "Câu có từ nghi vấn 'à' và dấu chấm hỏi (?)." },
      { q: "Tiếng 'trường' có vần gì?", options: ["ương", "uông", "ông", "ăng"], correct: 0, explain: "tr + ương + huyền = trường." },
      { q: "Cách viết tên thủ đô nước ta nào là ĐÚNG?", options: ["hà nội", "Hà nội", "Hà Nội", "hà Nội"], correct: 2, explain: "Tên địa danh viết hoa cả hai tiếng: Hà Nội." }
    ],
    truefalse: [
      { q: "Quy tắc k, gh, ngh: chỉ đứng trước i, e, ê.", isTrue: true, explain: "Đúng tuyệt đối!" },
      { q: "'nghỉ ngơi' viết sai chính tả.", isTrue: false, explain: "'nghỉ' (ngh trước i) và 'ngơi' (ng trước ơ) đều viết đúng." },
      { q: "Câu 'Bạn tên là gì?' là câu hỏi.", isTrue: true, explain: "Đúng." },
      { q: "'chăm ngoan' viết đúng chính tả.", isTrue: true, explain: "Đúng." },
      { q: "Tên riêng 'Việt Nam' không cần viết hoa.", isTrue: false, explain: "Tên quốc gia luôn phải viết hoa: Việt Nam." },
      { q: "Học sinh lớp 1 cần đọc thông, viết thạo và giữ vở sạch chữ đẹp.", isTrue: true, explain: "Đúng!" }
    ]
  }
};
