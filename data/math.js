window.APP_DATA.math = {
  // CHẶNG 1 (Tuần 1–5): Số 0–5, đếm, nhiều hơn/ít hơn, hình phẳng cơ bản, vị trí, quy luật đơn giản
  1: {
    matching: [
      { left: "Số không", right: "0" },
      { left: "Số một", right: "1" },
      { left: "Số hai", right: "2" },
      { left: "Số ba", right: "3" },
      { left: "Số bốn", right: "4" },
      { left: "Số năm", right: "5" },
      { left: "🍎🍎🍎", right: "3 quả táo" },
      { left: "⭐⭐⭐⭐⭐", right: "5 ngôi sao" },
      { left: "Hình có 3 cạnh", right: "Hình tam giác" },
      { left: "Hình có 4 cạnh bằng nhau", right: "Hình vuông" },
      { left: "Bánh xe đạp", right: "Hình tròn" },
      { left: "Số liền sau của 3", right: "4" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các số sau theo thứ tự TĂNG DẦN (từ bé đến lớn):",
        items: [
          { label: "0", value: 0 },
          { label: "1", value: 1 },
          { label: "3", value: 3 },
          { label: "4", value: 4 },
          { label: "5", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp số lượng quả táo từ ÍT NHẤT đến NHIỀU NHẤT:",
        items: [
          { label: "🍎", value: 1 },
          { label: "🍎🍎", value: 2 },
          { label: "🍎🍎🍎", value: 3 },
          { label: "🍎🍎🍎🍎", value: 4 },
          { label: "🍎🍎🍎🍎🍎", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các số từ 0 đến 4 theo thứ tự GIẢM DẦN (từ lớn đến bé):",
        items: [
          { label: "4", value: 1 },
          { label: "3", value: 2 },
          { label: "2", value: 3 },
          { label: "1", value: 4 },
          { label: "0", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các nhóm hình từ ÍT ĐỈNH NHẤT đến NHIỀU ĐỈNH NHẤT:",
        items: [
          { label: "Hình tròn (0 đỉnh)", value: 0 },
          { label: "Đoạn thẳng (2 đầu)", value: 2 },
          { label: "Hình tam giác (3 đỉnh)", value: 3 },
          { label: "Hình vuông (4 đỉnh)", value: 4 }
        ]
      }
    ],
    fillblank: [
      { q: "Đếm số ngôi sao: ⭐ ⭐ ⭐ ⭐ (điền số)", answer: "4", accept: ["4"], explain: "Có tất cả 4 ngôi sao." },
      { q: "Số đứng ngay sau số 2 là số mấy?", answer: "3", accept: ["3"], explain: "Thứ tự đếm: 0, 1, 2, 3, 4, 5 nên sau số 2 là số 3." },
      { q: "Số đứng ngay trước số 5 là số mấy?", answer: "4", accept: ["4"], explain: "Trước số 5 là số 4." },
      { q: "Hình tam giác có bao nhiêu cạnh?", answer: "3", accept: ["3", "3 cạnh"], explain: "Hình tam giác có 3 cạnh và 3 đỉnh." },
      { q: "Hình vuông có bao nhiêu cạnh?", answer: "4", accept: ["4", "4 cạnh"], explain: "Hình vuông có 4 cạnh bằng nhau." },
      { q: "Điền số còn thiếu theo quy luật: 1, 2, ..., 4, 5", answer: "3", accept: ["3"], explain: "Mỗi số tăng thêm 1 đơn vị → 3." },
      { q: "Điền số còn thiếu theo quy luật: 5, 4, ..., 2, 1", answer: "3", accept: ["3"], explain: "Dãy số đếm lùi: 5, 4, 3, 2, 1." },
      { q: "Có 1 hình vuông lớn được chia thành 4 ô vuông nhỏ (2 hàng, 2 cột). Đếm xem có TẤT CẢ bao nhiêu hình vuông?", answer: "5", accept: ["5", "5 hình"], explain: "Có 4 hình vuông nhỏ và 1 hình vuông lớn bao ngoài: 4 + 1 = 5 hình vuông." },
      { q: "Trên đường thẳng có 3 điểm A, B, C theo thứ tự. Đếm được mấy đoạn thẳng? (AB, BC, AC)", answer: "3", accept: ["3", "3 đoạn"], explain: "Các đoạn thẳng là AB, BC và AC → tất cả 3 đoạn thẳng." },
      { q: "Có 2 cái kẹo, thêm 3 cái kẹo nữa là có tất cả mấy cái kẹo?", answer: "5", accept: ["5", "5 cái"], explain: "2 + 3 = 5 (cái kẹo)." },
      { q: "Số ở giữa số 1 và số 3 là số nào?", answer: "2", accept: ["2"], explain: "1, 2, 3 nên số ở giữa là 2." },
      { q: "Trong hình tam giác lớn kẻ thêm 1 đường từ đỉnh xuống đáy chia làm 2 phần. Có tất cả mấy hình tam giác?", answer: "3", accept: ["3", "3 hình"], explain: "2 hình tam giác nhỏ + 1 hình tam giác lớn = 3 hình tam giác." }
    ],
    quiz: [
      { q: "Hình nào có 3 cạnh và 3 đỉnh?", options: ["Hình vuông", "Hình tròn", "Hình tam giác", "Hình chữ nhật"], correct: 2, explain: "Hình tam giác có 3 cạnh và 3 đỉnh." },
      { q: "Trong các số: 1, 4, 2, 5. Số nào lớn nhất?", options: ["1", "4", "2", "5"], correct: 3, explain: "5 là số lớn nhất." },
      { q: "Trong các số: 3, 0, 2, 5. Số nào bé nhất?", options: ["3", "0", "2", "5"], correct: 1, explain: "Số 0 là số bé nhất." },
      { q: "Đĩa A có 3 cái bánh, đĩa B có 5 cái bánh. Đĩa nào có NHIỀU bánh hơn?", options: ["Đĩa A", "Đĩa B", "Bằng nhau", "Không biết"], correct: 1, explain: "5 nhiều hơn 3 nên đĩa B có nhiều bánh hơn." },
      { q: "Bánh xe đạp có dạng hình gì?", options: ["Hình vuông", "Hình tam giác", "Hình tròn", "Hình chữ nhật"], correct: 2, explain: "Bánh xe có dạng hình tròn." },
      { q: "Khi viết bài, tay cầm bút của phần lớn các bạn là tay nào?", options: ["Tay trái", "Tay phải", "Ở giữa", "Bên dưới"], correct: 1, explain: "Phần lớn mọi người viết bằng tay phải." },
      { q: "Tìm hình tiếp theo trong quy luật: ▲ ● ▲ ● ▲ ...", options: ["▲", "●", "■", "★"], correct: 1, explain: "Quy luật xen kẽ: Tam giác (▲) rồi đến Tròn (●)." },
      { q: "Quyển sách đặt ở TRÊN mặt bàn, hộp bút đặt ở DƯỚI gầm bàn. Vật nào ở phía TRÊN?", options: ["Hộp bút", "Quyển sách", "Cái ghế", "Cả hai"], correct: 1, explain: "Quyển sách ở trên mặt bàn." },
      { q: "Hàng ngang có 5 bạn. Bạn An đứng ở chính giữa hàng. Có mấy bạn đứng bên trái bạn An?", options: ["1 bạn", "2 bạn", "3 bạn", "4 bạn"], correct: 1, explain: "An đứng thứ 3 ở giữa, nên bên trái có 2 bạn và bên phải có 2 bạn." },
      { q: "Có 3 con mèo và 4 con chó. Số con nào ÍT hơn?", options: ["Con mèo", "Con chó", "Bằng nhau", "Không so sánh được"], correct: 0, explain: "3 < 4 nên số con mèo ít hơn." },
      { q: "Số nào vừa lớn hơn 2, vừa bé hơn 4?", options: ["1", "2", "3", "5"], correct: 2, explain: "2 < 3 < 4 nên số cần tìm là 3." },
      { q: "Cần ít nhất mấy que tính bằng nhau để xếp thành 1 hình vuông?", options: ["2 que", "3 que", "4 que", "5 que"], correct: 2, explain: "Hình vuông có 4 cạnh bằng nhau nên cần 4 que tính." }
    ],
    truefalse: [
      { q: "Số 4 lớn hơn số 2.", isTrue: true, explain: "4 > 2 là đúng." },
      { q: "Hình tròn có 4 góc.", isTrue: false, explain: "Hình tròn không có góc nào." },
      { q: "Số 0 bé hơn số 1.", isTrue: true, explain: "0 < 1 là đúng." },
      { q: "Hình tam giác có 4 cạnh.", isTrue: false, explain: "Hình tam giác chỉ có 3 cạnh." },
      { q: "5 cái kẹo nhiều hơn 3 cái kẹo.", isTrue: true, explain: "5 > 3 nên đúng." },
      { q: "Thứ tự đếm từ bé đến lớn là: 5, 4, 3, 2, 1.", isTrue: false, explain: "Từ bé đến lớn phải là: 1, 2, 3, 4, 5." },
      { q: "Hình chữ nhật có 4 cạnh và 4 góc.", isTrue: true, explain: "Đúng." },
      { q: "Số 3 nằm giữa số 1 và số 2.", isTrue: false, explain: "Số 3 nằm sau số 2." },
      { q: "Nếu 2 đĩa có số bánh bằng nhau thì số bánh ở đĩa A bằng đĩa B.", isTrue: true, explain: "Đúng." },
      { q: "Quy luật: 1, 3, 5 là các số tăng dần.", isTrue: true, explain: "1 < 3 < 5." }
    ]
  },

  // CHẶNG 2 (Tuần 6–10): Số 6–10, so sánh >, <, =, tách - gộp số, phép cộng phạm vi 10, cân bằng vế cộng
  2: {
    matching: [
      { left: "3 + 5", right: "8" },
      { left: "2 + 4", right: "6" },
      { left: "5 + 5", right: "10" },
      { left: "6 + 3", right: "9" },
      { left: "4 + 3", right: "7" },
      { left: "1 + 4", right: "5" },
      { left: "2 + 2 + 3", right: "7 (dãy tính)" },
      { left: "Gộp 4 và 6", right: "10" },
      { left: "Số lớn nhất có 1 chữ số", right: "9" },
      { left: "1 + 1 + 2", right: "4" },
      { left: "7 + 0", right: "7 (cộng 0)" },
      { left: "3 + 3", right: "6 (hai số giống nhau)" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các phép cộng sau theo kết quả TĂNG DẦN:",
        items: [
          { label: "1 + 2", value: 3 },
          { label: "2 + 3", value: 5 },
          { label: "4 + 3", value: 7 },
          { label: "5 + 4", value: 9 },
          { label: "6 + 4", value: 10 }
        ]
      },
      {
        prompt: "Sắp xếp các số từ 6 đến 10 theo thứ tự TĂNG DẦN:",
        items: [
          { label: "6", value: 6 },
          { label: "7", value: 7 },
          { label: "8", value: 8 },
          { label: "9", value: 9 },
          { label: "10", value: 10 }
        ]
      },
      {
        prompt: "Sắp xếp các dãy phép tính theo giá trị TĂNG DẦN:",
        items: [
          { label: "1 + 1 + 1", value: 3 },
          { label: "2 + 1 + 2", value: 5 },
          { label: "3 + 2 + 2", value: 7 },
          { label: "4 + 3 + 2", value: 9 },
          { label: "5 + 2 + 3", value: 10 }
        ]
      },
      {
        prompt: "Sắp xếp các phép cộng có kết quả từ BÉ đến LỚN:",
        items: [
          { label: "0 + 2", value: 2 },
          { label: "2 + 2", value: 4 },
          { label: "3 + 3", value: 6 },
          { label: "4 + 4", value: 8 },
          { label: "5 + 5", value: 10 }
        ]
      }
    ],
    fillblank: [
      { q: "Tính nhẩm: 4 + 5 = ?", answer: "9", accept: ["9"], explain: "4 cộng 5 bằng 9." },
      { q: "Tính nhẩm: 6 + 4 = ?", answer: "10", accept: ["10"], explain: "6 cộng 4 bằng 10." },
      { q: "Tách số: 8 gồm 5 và mấy?", answer: "3", accept: ["3"], explain: "5 + 3 = 8 nên 8 gồm 5 và 3." },
      { q: "Gộp số: Gộp 3 và 4 được mấy?", answer: "7", accept: ["7"], explain: "3 + 4 = 7." },
      { q: "Điền số vào chỗ trống: 2 + ... = 9", answer: "7", accept: ["7"], explain: "2 + 7 = 9." },
      { q: "Cân bằng hai vế: 3 + 5 = 4 + ...", answer: "4", accept: ["4"], explain: "Vế trái 3 + 5 = 8, nên 4 + 4 = 8." },
      { q: "Cân bằng hai vế: 6 + 3 = ... + 2", answer: "7", accept: ["7"], explain: "Vế trái 6 + 3 = 9, nên 7 + 2 = 9." },
      { q: "Tính dãy phép tính liên tiếp: 2 + 3 + 4 = ?", answer: "9", accept: ["9"], explain: "2 + 3 = 5; 5 + 4 = 9." },
      { q: "Tìm quy luật dãy số: 2, 4, 6, ..., 10", answer: "8", accept: ["8"], explain: "Mỗi số tăng thêm 2 đơn vị: 6 + 2 = 8." },
      { q: "Số lớn nhất có một chữ số là số nào?", answer: "9", accept: ["9"], explain: "Các số có một chữ số từ 0 đến 9, nên lớn nhất là 9." },
      { q: "Lan có 4 bông hoa, Mai cho Lan thêm 5 bông hoa. Lan có tất cả mấy bông hoa?", answer: "9", accept: ["9", "9 bông"], explain: "4 + 5 = 9 (bông hoa)." },
      { q: "Bảng số logic: Hàng 1 có (2, 3 → 5); Hàng 2 có (4, 5 → 9); Hàng 3 có (3, 4 → ...)?", answer: "7", accept: ["7"], explain: "Quy luật: số thứ 3 bằng tổng hai số đầu: 3 + 4 = 7." }
    ],
    quiz: [
      { q: "Phép tính nào có kết quả bằng 10?", options: ["4 + 5", "3 + 7", "2 + 6", "8 + 1"], correct: 1, explain: "3 + 7 = 10." },
      { q: "Điền dấu thích hợp: 7 ... 9", options: [">", "<", "=", "+"], correct: 1, explain: "7 bé hơn 9 nên điền dấu <." },
      { q: "Trong các số: 6, 9, 7, 10. Số nào lớn nhất?", options: ["6", "9", "7", "10"], correct: 3, explain: "10 là số lớn nhất." },
      { q: "Bình có 4 viên bi, An cho Bình thêm 3 viên bi. Bình có tất cả mấy viên bi?", options: ["6 viên", "7 viên", "8 viên", "1 viên"], correct: 1, explain: "4 + 3 = 7 (viên bi)." },
      { q: "Số 8 gồm mấy và mấy?", options: ["4 và 3", "5 và 4", "6 và 2", "7 và 2"], correct: 2, explain: "6 + 2 = 8." },
      { q: "Phép tính nào đúng?", options: ["5 + 3 = 7", "4 + 4 = 8", "6 + 2 = 9", "3 + 6 = 8"], correct: 1, explain: "4 + 4 = 8." },
      { q: "Điền dấu thích hợp: 3 + 4 ... 5 + 2", options: [">", "<", "=", "Không điền được"], correct: 2, explain: "3 + 4 = 7 và 5 + 2 = 7 nên hai vế bằng nhau (=)." },
      { q: "Số thích hợp điền vào ô trống: ... + 4 = 10", options: ["5", "6", "7", "4"], correct: 1, explain: "6 + 4 = 10." },
      { q: "Suy luận ngược: Minh được mẹ cho thêm 3 cái kẹo thì có tất cả 8 cái kẹo. Lúc đầu Minh có mấy cái kẹo?", options: ["4 cái", "5 cái", "6 cái", "11 cái"], correct: 1, explain: "8 - 3 = 5 (cái kẹo)." },
      { q: "Trên đường thẳng có 4 điểm A, B, C, D. Đếm được tất cả bao nhiêu đoạn thẳng?", options: ["3 đoạn", "4 đoạn", "5 đoạn", "6 đoạn"], correct: 3, explain: "3 + 2 + 1 = 6 đoạn thẳng (AB, BC, CD, AC, BD, AD)." },
      { q: "Tìm số tiếp theo của dãy: 1, 3, 5, 7, ...", options: ["8", "9", "10", "6"], correct: 1, explain: "Mỗi số tăng thêm 2 đơn vị: 7 + 2 = 9." },
      { q: "Hai số nào cộng lại bằng 9 và số này lớn hơn số kia 1 đơn vị?", options: ["3 và 6", "4 và 5", "2 và 7", "1 và 8"], correct: 1, explain: "4 + 5 = 9 và 5 - 4 = 1." }
    ],
    truefalse: [
      { q: "3 + 6 = 9", isTrue: true, explain: "3 cộng 6 bằng 9." },
      { q: "8 < 5", isTrue: false, explain: "8 lớn hơn 5 (8 > 5)." },
      { q: "5 + 5 = 10", isTrue: true, explain: "5 cộng 5 bằng 10." },
      { q: "7 gồm 4 và 2.", isTrue: false, explain: "4 + 2 = 6; 7 gồm 4 và 3." },
      { q: "2 + 3 + 4 = 9", isTrue: true, explain: "2 + 3 + 4 = 9." },
      { q: "4 + 5 > 3 + 7", isTrue: false, explain: "4 + 5 = 9, còn 3 + 7 = 10 nên 9 < 10." },
      { q: "10 là số bé hơn 9.", isTrue: false, explain: "10 lớn hơn 9." },
      { q: "6 + 0 = 6", isTrue: true, explain: "Số nào cộng với 0 cũng bằng chính nó." },
      { q: "Số lớn nhất có một chữ số là 9.", isTrue: true, explain: "Đúng." },
      { q: "Cân bằng hai vế: 2 + 6 = 4 + 4.", isTrue: true, explain: "2 + 6 = 8 và 4 + 4 = 8." }
    ]
  },

  // CHẶNG 3 (Tuần 11–18): Phép trừ phạm vi 10, khối lập phương xếp chồng, cân bằng 2 vế, xếp hàng, suy luận ngược
  3: {
    matching: [
      { left: "10 - 4", right: "6" },
      { left: "9 - 0", right: "9" },
      { left: "8 - 8", right: "0" },
      { left: "7 - 2", right: "5" },
      { left: "10 - 3", right: "7" },
      { left: "6 - 2", right: "4" },
      { left: "10 - 2 - 5", right: "3" },
      { left: "9 - 4 + 3", right: "8" },
      { left: "Số mặt khối lập phương", right: "6 mặt" },
      { left: "5 + 5 - 8", right: "2" },
      { left: "Khối hộp sữa tươi", right: "Khối hộp chữ nhật" },
      { left: "9 - 8", right: "1" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các phép trừ theo kết quả TĂNG DẦN:",
        items: [
          { label: "5 - 5", value: 0 },
          { label: "8 - 6", value: 2 },
          { label: "9 - 4", value: 5 },
          { label: "10 - 2", value: 8 },
          { label: "9 + 1", value: 10 }
        ]
      },
      {
        prompt: "Sắp xếp các biểu thức theo giá trị TĂNG DẦN:",
        items: [
          { label: "6 - 5", value: 1 },
          { label: "7 - 4", value: 3 },
          { label: "10 - 6", value: 4 },
          { label: "9 - 3", value: 6 },
          { label: "8 + 1", value: 9 }
        ]
      },
      {
        prompt: "Sắp xếp dãy phép tính liên tiếp theo kết quả TĂNG DẦN:",
        items: [
          { label: "8 - 4 - 3", value: 1 },
          { label: "10 - 5 - 2", value: 3 },
          { label: "9 - 6 + 2", value: 5 },
          { label: "4 + 5 - 2", value: 7 },
          { label: "10 - 3 + 2", value: 9 }
        ]
      },
      {
        prompt: "Sắp xếp số khối lập phương từ ÍT đến NHIỀU:",
        items: [
          { label: "1 chồng 2 khối", value: 2 },
          { label: "1 chồng 4 khối", value: 4 },
          { label: "2 chồng, mỗi chồng 3 khối", value: 6 },
          { label: "2 chồng, mỗi chồng 4 khối", value: 8 }
        ]
      }
    ],
    fillblank: [
      { q: "Tính nhẩm: 10 - 6 = ?", answer: "4", accept: ["4"], explain: "10 trừ 6 bằng 4." },
      { q: "Tính nhẩm: 9 - 5 = ?", answer: "4", accept: ["4"], explain: "9 trừ 5 bằng 4." },
      { q: "Lan có 8 quả táo, Lan ăn hết 3 quả. Hỏi Lan còn lại mấy quả táo?", answer: "5", accept: ["5", "5 quả"], explain: "8 - 3 = 5 (quả táo)." },
      { q: "Dãy phép tính liên tiếp: 7 + 2 - 4 = ?", answer: "5", accept: ["5"], explain: "7 + 2 = 9; 9 - 4 = 5." },
      { q: "Điền số vào chỗ trống: 10 - ... = 3", answer: "7", accept: ["7"], explain: "10 - 7 = 3." },
      { q: "Cân bằng hai vế: 9 - 3 = 2 + ...", answer: "4", accept: ["4"], explain: "9 - 3 = 6; vậy 2 + 4 = 6." },
      { q: "Cân bằng hai vế: 10 - ... = 4 + 2", answer: "4", accept: ["4"], explain: "Vế phải 4 + 2 = 6; vậy 10 - 4 = 6." },
      { q: "Suy luận ngược: Mai ăn hết 4 cái bánh thì còn lại 5 cái. Lúc đầu Mai có mấy cái bánh?", answer: "9", accept: ["9", "9 cái"], explain: "Lúc đầu có: 4 + 5 = 9 (cái bánh)." },
      { q: "Bài toán xếp hàng: Hàng có 9 bạn. Trước An có 3 bạn. Hỏi sau An có mấy bạn?", answer: "5", accept: ["5", "5 bạn"], explain: "Tính cả 3 bạn trước và An là 4 bạn; sau An còn: 9 - 4 = 5 (bạn)." },
      { q: "Khối lập phương xếp chồng: Tầng dưới có 4 khối, tầng trên xếp chồng 2 khối. Có tất cả mấy khối lập phương?", answer: "6", accept: ["6", "6 khối"], explain: "4 + 2 = 6 (khối lập phương)." },
      { q: "Khối lập phương có bao nhiêu mặt hình vuông?", answer: "6", accept: ["6", "6 mặt"], explain: "Khối lập phương có 6 mặt đều là hình vuông." },
      { q: "Tìm quy luật dãy số: 10, 8, 6, ..., 2", answer: "4", accept: ["4"], explain: "Mỗi số giảm đi 2 đơn vị: 6 - 2 = 4." }
    ],
    quiz: [
      { q: "Khối rubik có dạng hình gì?", options: ["Hình tròn", "Khối lập phương", "Hình tam giác", "Khối hộp chữ nhật"], correct: 1, explain: "Khối rubik có 6 mặt vuông bằng nhau → Khối lập phương." },
      { q: "Hộp sữa tươi (hình chữ nhật) có dạng khối nào?", options: ["Khối lập phương", "Khối hộp chữ nhật", "Hình tròn", "Hình tam giác"], correct: 1, explain: "Hộp sữa có dạng khối hộp chữ nhật." },
      { q: "Phép tính nào có kết quả bằng 0?", options: ["5 + 0", "6 - 0", "7 - 7", "1 + 0"], correct: 2, explain: "Một số trừ đi chính nó luôn bằng 0: 7 - 7 = 0." },
      { q: "Trên cành có 9 con chim, 4 con bay đi. Trên cành còn lại mấy con chim?", options: ["4 con", "5 con", "6 con", "13 con"], correct: 1, explain: "9 - 4 = 5 (con chim)." },
      { q: "Kết quả của dãy phép tính 3 + 4 - 2 là:", options: ["5", "6", "7", "9"], correct: 0, explain: "3 + 4 = 7; 7 - 2 = 5." },
      { q: "Điền dấu thích hợp: 10 - 4 ... 3 + 3", options: [">", "<", "=", "Không có dấu"], correct: 2, explain: "10 - 4 = 6 và 3 + 3 = 6 nên bằng nhau (=)." },
      { q: "Suy luận ngược: Bình cho bạn 3 viên bi rồi Bình còn lại 6 viên bi. Lúc đầu Bình có mấy viên bi?", options: ["3 viên", "8 viên", "9 viên", "10 viên"], correct: 2, explain: "Lúc đầu Bình có: 3 + 6 = 9 (viên bi)." },
      { q: "Bài toán xếp hàng: Trong một hàng dọc, Nam đứng thứ 4 tính từ đầu hàng. Hỏi phía trước Nam có mấy bạn?", options: ["2 bạn", "3 bạn", "4 bạn", "5 bạn"], correct: 1, explain: "Nam đứng thứ 4 nên phía trước Nam có 4 - 1 = 3 bạn." },
      { q: "Xếp chồng 3 khối lập phương lên nhau, rồi đặt thêm 2 khối bên cạnh. Có tất cả mấy khối?", options: ["4 khối", "5 khối", "6 khối", "7 khối"], correct: 1, explain: "3 + 2 = 5 (khối)." },
      { q: "Bảng số logic: (10 - 3 = 7), (9 - 4 = 5), (8 - 2 = ...)?", options: ["5", "6", "7", "4"], correct: 1, explain: "8 - 2 = 6." },
      { q: "Số nào trừ đi 4 bằng 5?", options: ["1", "8", "9", "10"], correct: 2, explain: "9 - 4 = 5." },
      { q: "Hình vuông lớn được ghép từ 4 hình vuông nhỏ. Nếu bỏ đi 1 hình vuông nhỏ thì còn lại mấy hình vuông?", options: ["2 hình", "3 hình", "4 hình", "5 hình"], correct: 1, explain: "Chỉ còn 3 hình vuông nhỏ (không còn hình vuông lớn 2×2 nữa)." }
    ],
    truefalse: [
      { q: "9 - 4 = 5", isTrue: true, explain: "9 trừ 4 bằng 5." },
      { q: "6 - 0 = 0", isTrue: false, explain: "6 - 0 = 6 (số nào trừ 0 cũng bằng chính nó)." },
      { q: "10 - 5 = 5", isTrue: true, explain: "10 trừ 5 bằng 5." },
      { q: "Khối lập phương có 4 mặt.", isTrue: false, explain: "Khối lập phương có 6 mặt." },
      { q: "8 - 2 + 1 = 7", isTrue: true, explain: "8 - 2 = 6; 6 + 1 = 7." },
      { q: "4 + 5 - 3 = 5", isTrue: false, explain: "4 + 5 = 9; 9 - 3 = 6." },
      { q: "10 - 7 = 8 - 5", isTrue: true, explain: "10 - 7 = 3 và 8 - 5 = 3." },
      { q: "Nếu Hùng đứng thứ 5 trong hàng thì trước Hùng có 5 bạn.", isTrue: false, explain: "Trước Hùng có 5 - 1 = 4 bạn." },
      { q: "Số 0 cộng hoặc trừ đi 0 vẫn bằng 0.", isTrue: true, explain: "Đúng." },
      { q: "Tầng 1 có 5 khối, tầng 2 có 3 khối, tổng cộng có 8 khối.", isTrue: true, explain: "5 + 3 = 8." }
    ]
  },

  // CHẶNG 4 (Tuần 19–24): Số 11–20, chục và đơn vị, cộng trừ phạm vi 20, lập số, xếp hàng, cân bằng 2 vế
  4: {
    matching: [
      { left: "10 + 4", right: "14" },
      { left: "18 - 5", right: "13" },
      { left: "12 + 7", right: "19" },
      { left: "16 - 6", right: "10" },
      { left: "11 + 6", right: "17" },
      { left: "20 - 5", right: "15" },
      { left: "1 chục và 8 đơn vị", right: "18" },
      { left: "2 chục", right: "20" },
      { left: "12 + 4 - 5", right: "11" },
      { left: "Số liền sau của 15", right: "16" },
      { left: "Số liền trước của 13", right: "12" },
      { left: "10 + 10 - 20", right: "0" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các số từ 11 đến 20 theo thứ tự TĂNG DẦN:",
        items: [
          { label: "11", value: 11 },
          { label: "13", value: 13 },
          { label: "15", value: 15 },
          { label: "18", value: 18 },
          { label: "20", value: 20 }
        ]
      },
      {
        prompt: "Sắp xếp các phép tính theo kết quả TĂNG DẦN:",
        items: [
          { label: "14 - 3", value: 11 },
          { label: "10 + 4", value: 14 },
          { label: "19 - 3", value: 16 },
          { label: "12 + 6", value: 18 },
          { label: "15 + 5", value: 20 }
        ]
      },
      {
        prompt: "Sắp xếp các cấu tạo số từ BÉ đến LỚN:",
        items: [
          { label: "1 chục 2 đơn vị", value: 12 },
          { label: "1 chục 5 đơn vị", value: 15 },
          { label: "1 chục 7 đơn vị", value: 17 },
          { label: "1 chục 9 đơn vị", value: 19 },
          { label: "2 chục 0 đơn vị", value: 20 }
        ]
      },
      {
        prompt: "Sắp xếp dãy phép tính liên tiếp theo kết quả TĂNG DẦN:",
        items: [
          { label: "15 - 5 + 2", value: 12 },
          { label: "11 + 6 - 3", value: 14 },
          { label: "19 - 4 + 1", value: 16 },
          { label: "10 + 8 - 1", value: 17 },
          { label: "12 + 7 + 0", value: 19 }
        ]
      }
    ],
    fillblank: [
      { q: "Tính nhẩm: 14 + 5 = ?", answer: "19", accept: ["19"], explain: "14 cộng 5 bằng 19." },
      { q: "Tính nhẩm: 18 - 6 = ?", answer: "12", accept: ["12"], explain: "18 trừ 6 bằng 12." },
      { q: "Phân tích số: Số gồm 1 chục và 7 đơn vị viết là:", answer: "17", accept: ["17"], explain: "1 chục và 7 đơn vị ghép thành số 17." },
      { q: "Số liền sau của số 15 là số nào?", answer: "16", accept: ["16"], explain: "15 + 1 = 16." },
      { q: "Số liền trước của số 20 là số nào?", answer: "19", accept: ["19"], explain: "20 - 1 = 19." },
      { q: "Điền số vào chỗ trống: 12 + ... = 18", answer: "6", accept: ["6"], explain: "18 - 12 = 6." },
      { q: "Cân bằng hai vế: 10 + 5 = 12 + ...", answer: "3", accept: ["3"], explain: "10 + 5 = 15, nên 12 + 3 = 15." },
      { q: "Tính dãy phép tính liên tiếp: 16 - 4 + 3 = ?", answer: "15", accept: ["15"], explain: "16 - 4 = 12; 12 + 3 = 15." },
      { q: "Lập số: Từ hai chữ số 1 và 9, lập được số LỚN NHẤT có hai chữ số khác nhau là:", answer: "19", accept: ["19"], explain: "Từ 1 và 9 lập được 19 (hoặc 91, nhưng trong phạm vi 20 là 19; đáp án tổng quát lớn nhất là 91 — nếu lấy trong phạm vi 20 là 19)." },
      { q: "Bài toán xếp hàng: Hàng có 15 bạn. Minh đứng thứ 6 tính từ đầu hàng. Hỏi phía SAU Minh có mấy bạn?", answer: "9", accept: ["9", "9 bạn"], explain: "15 - 6 = 9 (bạn đứng sau Minh)." },
      { q: "An có 10 viên bi, Bình có 8 viên bi. Cả hai bạn có tất cả bao nhiêu viên bi?", answer: "18", accept: ["18", "18 viên"], explain: "10 + 8 = 18 (viên bi)." },
      { q: "Tìm quy luật dãy số: 10, 12, 14, ..., 18", answer: "16", accept: ["16"], explain: "Mỗi số tăng thêm 2 đơn vị: 14 + 2 = 16." }
    ],
    quiz: [
      { q: "Số 16 gồm mấy chục và mấy đơn vị?", options: ["6 chục và 1 đơn vị", "1 chục và 6 đơn vị", "10 chục và 6 đơn vị", "1 và 6"], correct: 1, explain: "Số 16 có chữ số 1 ở hàng chục, chữ số 6 ở hàng đơn vị." },
      { q: "Số bé nhất có hai chữ số là:", options: ["0", "1", "10", "11"], correct: 2, explain: "Số bé nhất có hai chữ số là 10." },
      { q: "Số 15 đọc là:", options: ["Mười năm", "Mười lăm", "Năm mươi mốt", "Một năm"], correct: 1, explain: "15 đọc là 'Mười lăm'." },
      { q: "Lan có 15 quả táo, ăn hết 4 quả. Lan còn lại mấy quả?", options: ["10 quả", "11 quả", "12 quả", "19 quả"], correct: 1, explain: "15 - 4 = 11 (quả)." },
      { q: "Trong các số: 19, 12, 20, 15. Số nào lớn nhất?", options: ["19", "12", "20", "15"], correct: 2, explain: "20 là số lớn nhất." },
      { q: "1 chục bằng bao nhiêu đơn vị?", options: ["1", "10", "20", "100"], correct: 1, explain: "1 chục = 10 đơn vị." },
      { q: "Điền dấu thích hợp: 13 + 5 ... 19 - 2", options: [">", "<", "=", "Không so sánh được"], correct: 0, explain: "13 + 5 = 18, còn 19 - 2 = 17 nên 18 > 17." },
      { q: "Suy luận ngược: Trong giỏ có một số quả cam, mẹ lấy ra 5 quả thì còn lại 12 quả. Lúc đầu trong giỏ có:", options: ["7 quả", "16 quả", "17 quả", "18 quả"], correct: 2, explain: "5 + 12 = 17 (quả cam)." },
      { q: "Số có hai chữ số mà chữ số hàng chục là 1, chữ số hàng đơn vị lớn hơn hàng chục 4 đơn vị là:", options: ["14", "15", "51", "13"], correct: 1, explain: "Hàng chục là 1, hàng đơn vị là 1 + 4 = 5 → số 15." },
      { q: "Bảng số logic: (10, 4 → 14); (12, 5 → 17); (13, 6 → ...)", options: ["18", "19", "17", "20"], correct: 1, explain: "13 + 6 = 19." },
      { q: "Có 18 cái kẹo chia đều vào 2 túi sao cho số kẹo bằng nhau. Mỗi túi có mấy cái kẹo?", options: ["8 cái", "9 cái", "10 cái", "7 cái"], correct: 1, explain: "9 + 9 = 18 nên mỗi túi có 9 cái kẹo." },
      { q: "Trên một đoạn đường thẳng trồng 5 cây cách đều nhau. Có tất cả mấy khoảng cách giữa các cây liền kề?", options: ["3 khoảng", "4 khoảng", "5 khoảng", "6 khoảng"], correct: 1, explain: "5 cây có 5 - 1 = 4 khoảng cách ở giữa." }
    ],
    truefalse: [
      { q: "12 + 5 = 17", isTrue: true, explain: "12 + 5 = 17." },
      { q: "Số 14 đọc là 'Mười bốn' (hoặc 'Mười tư').", isTrue: true, explain: "Đúng." },
      { q: "Số liền trước của 11 là 12.", isTrue: false, explain: "Số liền trước của 11 là 10." },
      { q: "19 - 9 = 10", isTrue: true, explain: "19 - 9 = 10." },
      { q: "Số 18 lớn hơn số 20.", isTrue: false, explain: "18 bé hơn 20." },
      { q: "10 + 10 = 20", isTrue: true, explain: "10 + 10 = 20." },
      { q: "15 + 3 - 4 = 14", isTrue: true, explain: "15 + 3 = 18; 18 - 4 = 14." },
      { q: "Số 19 gồm 9 chục và 1 đơn vị.", isTrue: false, explain: "Số 19 gồm 1 chục và 9 đơn vị." },
      { q: "14 + 3 = 19 - 2", isTrue: true, explain: "Cả hai vế đều bằng 17." },
      { q: "Xếp 4 bạn thành 1 hàng, giữa các bạn có 3 khoảng cách.", isTrue: true, explain: "4 - 1 = 3 khoảng cách." }
    ]
  },

  // CHẶNG 5 (Tuần 25–30): Số đến 100, lập số theo điều kiện, cộng trừ không nhớ phạm vi 100, đo độ dài (cm)
  5: {
    matching: [
      { left: "20 + 30", right: "50" },
      { left: "45 - 15", right: "30" },
      { left: "24 + 3", right: "27" },
      { left: "60 - 20", right: "40" },
      { left: "38 - 10", right: "28" },
      { left: "70 + 15", right: "85" },
      { left: "6 chục và 4 đơn vị", right: "64" },
      { left: "9 chục và 9 đơn vị", right: "99" },
      { left: "12 cm + 15 cm", right: "27 cm" },
      { left: "50 cm - 10 cm", right: "40 cm" },
      { left: "Số tròn chục lớn nhất (2 chữ số)", right: "90" },
      { left: "31 + 22 - 11", right: "42" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các số tròn chục theo thứ tự TĂNG DẦN:",
        items: [
          { label: "10", value: 10 },
          { label: "30", value: 30 },
          { label: "50", value: 50 },
          { label: "70", value: 70 },
          { label: "90", value: 90 }
        ]
      },
      {
        prompt: "Sắp xếp các phép tính theo kết quả TĂNG DẦN:",
        items: [
          { label: "35 - 5", value: 30 },
          { label: "20 + 22", value: 42 },
          { label: "60 - 5", value: 55 },
          { label: "40 + 31", value: 71 },
          { label: "99 - 10", value: 89 }
        ]
      },
      {
        prompt: "Sắp xếp các độ dài sau theo thứ tự TĂNG DẦN:",
        items: [
          { label: "9 cm", value: 9 },
          { label: "15 cm", value: 15 },
          { label: "24 cm", value: 24 },
          { label: "40 cm", value: 40 },
          { label: "65 cm", value: 65 }
        ]
      },
      {
        prompt: "Sắp xếp các số lập được theo thứ tự TĂNG DẦN:",
        items: [
          { label: "25", value: 25 },
          { label: "38", value: 38 },
          { label: "52", value: 52 },
          { label: "83", value: 83 },
          { label: "91", value: 91 }
        ]
      }
    ],
    fillblank: [
      { q: "Số liền sau của số 39 là số nào?", answer: "40", accept: ["40"], explain: "39 + 1 = 40." },
      { q: "Số liền trước của số 70 là số nào?", answer: "69", accept: ["69"], explain: "70 - 1 = 69." },
      { q: "Tính: 30 + 45 = ?", answer: "75", accept: ["75"], explain: "30 + 45 = 75." },
      { q: "Tính: 89 - 24 = ?", answer: "65", accept: ["65"], explain: "89 - 24 = 65." },
      { q: "Lập số: Từ hai chữ số 3 và 8, hãy lập số LỚN NHẤT có hai chữ số khác nhau:", answer: "83", accept: ["83"], explain: "Chữ số lớn hơn (8) đặt ở hàng chục, 3 ở hàng đơn vị → 83." },
      { q: "Lập số: Từ hai chữ số 2 và 7, hãy lập số BÉ NHẤT có hai chữ số khác nhau:", answer: "27", accept: ["27"], explain: "Chữ số bé hơn (2) đặt ở hàng chục, 7 ở hàng đơn vị → 27." },
      { q: "Cân bằng hai vế: 30 + 25 = 40 + ...", answer: "15", accept: ["15"], explain: "30 + 25 = 55; vậy 40 + 15 = 55." },
      { q: "Điền số vào chỗ trống: 68 - ... = 42", answer: "26", accept: ["26"], explain: "68 - 42 = 26." },
      { q: "Bút chì dài 15 cm, tẩy dài 4 cm. Cả hai đồ vật dài tất cả bao nhiêu cm?", answer: "19", accept: ["19", "19 cm"], explain: "15 + 4 = 19 (cm)." },
      { q: "Sợi dây dài 48 cm, cắt đi 15 cm. Sợi dây còn lại dài bao nhiêu cm?", answer: "33", accept: ["33", "33 cm"], explain: "48 - 15 = 33 (cm)." },
      { q: "Tính dãy phép tính liên tiếp: 42 + 15 - 23 = ?", answer: "34", accept: ["34"], explain: "42 + 15 = 57; 57 - 23 = 34." },
      { q: "Tìm quy luật dãy số: 15, 25, 35, ..., 55", answer: "45", accept: ["45"], explain: "Mỗi số tăng thêm 10 đơn vị: 35 + 10 = 45." }
    ],
    quiz: [
      { q: "Số gồm 6 chục và 4 đơn vị viết là:", options: ["46", "64", "604", "10"], correct: 1, explain: "6 chục và 4 đơn vị ghép thành số 64." },
      { q: "Trong các số: 45, 39, 54, 48. Số nào lớn nhất?", options: ["45", "39", "54", "48"], correct: 2, explain: "So sánh hàng chục: 5 > 4 > 3 nên 54 là số lớn nhất." },
      { q: "Đơn vị 'cm' đọc là gì?", options: ["Mét", "Đề-xi-mét", "Xăng-ti-mét", "Ki-lô-mét"], correct: 2, explain: "cm viết tắt của xăng-ti-mét." },
      { q: "Số 85 đọc là:", options: ["Tám năm", "Tám mươi năm", "Tám mươi lăm", "Năm mươi tám"], correct: 2, explain: "85 đọc là 'Tám mươi lăm'." },
      { q: "Phép tính nào đúng?", options: ["52 + 13 = 65", "40 + 20 = 70", "68 - 20 = 40", "31 + 15 = 56"], correct: 0, explain: "52 + 13 = 65." },
      { q: "Đoạn thẳng AB dài 18 cm, đoạn thẳng CD dài 12 cm. Đoạn AB dài hơn đoạn CD mấy cm?", options: ["4 cm", "5 cm", "6 cm", "30 cm"], correct: 2, explain: "18 - 12 = 6 (cm)." },
      { q: "Từ ba chữ số 1, 5, 9, lập được số LỚN NHẤT có hai chữ số khác nhau là:", options: ["95", "99", "59", "91"], correct: 0, explain: "Chọn 2 chữ số lớn nhất là 9 và 5 → số lớn nhất là 95." },
      { q: "Số có hai chữ số giống nhau lớn nhất là:", options: ["88", "90", "99", "11"], correct: 2, explain: "99 là số lớn nhất có 2 chữ số giống nhau." },
      { q: "Điền dấu thích hợp: 42 + 16 ... 79 - 21", options: [">", "<", "=", "Không biết"], correct: 2, explain: "42 + 16 = 58 và 79 - 21 = 58 nên bằng nhau (=)." },
      { q: "Suy luận ngược: Sau khi bán đi 24 quả bưởi, cô Hoa còn lại 35 quả. Lúc đầu cô Hoa có:", options: ["11 quả", "59 quả", "58 quả", "69 quả"], correct: 1, explain: "24 + 35 = 59 (quả bưởi)." },
      { q: "Đoạn thẳng MN có độ dài 35 cm. Nếu kẻ thêm 1 điểm K ở giữa M và N sao cho MK = 15 cm, thì KN dài:", options: ["10 cm", "20 cm", "25 cm", "50 cm"], correct: 1, explain: "35 - 15 = 20 (cm)." },
      { q: "Bảng số logic: (20, 30 → 50); (41, 12 → 53); (34, 25 → ...)", options: ["58", "59", "69", "49"], correct: 1, explain: "34 + 25 = 59." }
    ],
    truefalse: [
      { q: "40 + 20 = 70", isTrue: false, explain: "40 + 20 = 60." },
      { q: "Số 53 lớn hơn số 35.", isTrue: true, explain: "5 chục > 3 chục nên 53 > 35." },
      { q: "Số 99 là số lớn nhất có hai chữ số.", isTrue: true, explain: "99 là số lớn nhất có hai chữ số." },
      { q: "76 - 23 = 53", isTrue: true, explain: "76 - 23 = 53." },
      { q: "Số 21 đọc là 'Hai mươi một'.", isTrue: false, explain: "21 đọc là 'Hai mươi mốt'." },
      { q: "Gang tay của em dài khoảng 12 cm.", isTrue: true, explain: "Gang tay học sinh lớp 1 dài khoảng 10–14 cm." },
      { q: "Số liền sau của 59 là 60.", isTrue: true, explain: "59 + 1 = 60." },
      { q: "25 cm + 14 cm = 38 cm", isTrue: false, explain: "25 + 14 = 39 cm." },
      { q: "Từ hai chữ số 4 và 6 lập được số bé nhất có hai chữ số khác nhau là 46.", isTrue: true, explain: "Đúng." },
      { q: "50 + 30 - 20 = 60", isTrue: true, explain: "50 + 30 = 80; 80 - 20 = 60." }
    ]
  },

  // CHẶNG 6 (Tuần 31–35): Ôn thi Cuối Lớp 1 & Violympic Tổng hợp (Đồng hồ, Thứ ngày, Logic, Đếm hình, Xếp hàng, Lập số)
  6: {
    matching: [
      { left: "1 tuần lễ", right: "7 ngày" },
      { left: "34 + 25", right: "59" },
      { left: "98 - 42", right: "56" },
      { left: "Số lớn nhất có 2 chữ số", right: "99" },
      { left: "Số tròn chục bé nhất", right: "10" },
      { left: "50 + 40 - 10", right: "80" },
      { left: "Kim ngắn chỉ 7, kim dài chỉ 12", right: "7 giờ đúng" },
      { left: "Sau Thứ Sáu", right: "Thứ Bảy" },
      { left: "1 chục + 5 đơn vị", right: "15" },
      { left: "24 cm + 35 cm", right: "59 cm" },
      { left: "Số liền trước của 100", right: "99 (liền trước 100)" },
      { left: "45 + 0 - 15", right: "30" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các biểu thức theo giá trị TĂNG DẦN (Violympic):",
        items: [
          { label: "20 + 4", value: 24 },
          { label: "50 - 12", value: 38 },
          { label: "31 + 15", value: 46 },
          { label: "80 - 10", value: 70 },
          { label: "45 + 50", value: 95 }
        ]
      },
      {
        prompt: "Sắp xếp các giờ đúng từ SỚM NHẤT đến MUỘN NHẤT trong buổi sáng:",
        items: [
          { label: "6 giờ", value: 6 },
          { label: "7 giờ", value: 7 },
          { label: "8 giờ", value: 8 },
          { label: "10 giờ", value: 10 },
          { label: "11 giờ", value: 11 }
        ]
      },
      {
        prompt: "Sắp xếp các ngày trong tuần theo đúng thứ tự:",
        items: [
          { label: "Thứ Hai", value: 2 },
          { label: "Thứ Tư", value: 4 },
          { label: "Thứ Năm", value: 5 },
          { label: "Thứ Bảy", value: 7 },
          { label: "Chủ Nhật", value: 8 }
        ]
      },
      {
        prompt: "Sắp xếp các dãy phép tính liên tiếp theo kết quả TĂNG DẦN:",
        items: [
          { label: "38 - 15 + 2", value: 25 },
          { label: "40 + 20 - 10", value: 50 },
          { label: "75 - 15 + 3", value: 63 },
          { label: "52 + 34 - 12", value: 74 },
          { label: "99 - 11 + 10", value: 98 }
        ]
      }
    ],
    fillblank: [
      { q: "Một tuần lễ có bao nhiêu ngày?", answer: "7", accept: ["7", "7 ngày"], explain: "1 tuần lễ có 7 ngày (Thứ Hai đến Chủ Nhật)." },
      { q: "Tìm quy luật dãy số: 10, 20, 30, ..., 50", answer: "40", accept: ["40"], explain: "Mỗi số tăng thêm 10 đơn vị → 40." },
      { q: "Lớp 1A có 18 bạn nữ và 11 bạn nam. Lớp 1A có tất cả bao nhiêu bạn?", answer: "29", accept: ["29", "29 bạn"], explain: "18 + 11 = 29 (bạn)." },
      { q: "Dãy phép tính liên tiếp: 65 - 20 + 4 = ?", answer: "49", accept: ["49"], explain: "65 - 20 = 45; 45 + 4 = 49." },
      { q: "Bà có 25 quả cam, bà biếu hàng xóm 12 quả. Bà còn lại mấy quả cam?", answer: "13", accept: ["13", "13 quả"], explain: "25 - 12 = 13 (quả cam)." },
      { q: "Kim ngắn chỉ số 9, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ? (điền số)", answer: "9", accept: ["9", "9 giờ"], explain: "Kim ngắn chỉ số 9, kim dài chỉ số 12 là 9 giờ đúng." },
      { q: "Cân bằng hai vế: 45 + 12 = 30 + ...", answer: "27", accept: ["27"], explain: "45 + 12 = 57; vậy 30 + 27 = 57." },
      { q: "Suy luận ngược: Dũng ăn hết 12 viên kẹo rồi còn lại 24 viên. Lúc đầu Dũng có mấy viên kẹo?", answer: "36", accept: ["36", "36 viên"], explain: "12 + 24 = 36 (viên kẹo)." },
      { q: "Bài toán xếp hàng: Có 28 bạn xếp thành 1 hàng. Bạn Mai đứng thứ 10 từ đầu hàng. Sau Mai có mấy bạn?", answer: "18", accept: ["18", "18 bạn"], explain: "28 - 10 = 18 (bạn)." },
      { q: "Lập số: Từ các chữ số 0, 4, 9, lập số LỚN NHẤT có hai chữ số khác nhau:", answer: "94", accept: ["94"], explain: "Chọn 9 và 4 → số lớn nhất là 94." },
      { q: "Lập số: Từ các chữ số 0, 4, 9, lập số BÉ NHẤT có hai chữ số khác nhau:", answer: "40", accept: ["40"], explain: "Hàng chục khác 0 nên chọn 4 ở hàng chục, 0 ở hàng đơn vị → 40." },
      { q: "Bảng số logic: (12, 13 → 25); (24, 15 → 39); (31, 42 → ...)", answer: "73", accept: ["73"], explain: "31 + 42 = 73." }
    ],
    quiz: [
      { q: "Kim ngắn chỉ số 8, kim dài chỉ số 12. Đồng hồ đang chỉ mấy giờ?", options: ["12 giờ", "8 giờ", "8 giờ 12 phút", "4 giờ"], correct: 1, explain: "Khi kim dài chỉ số 12 và kim ngắn chỉ số 8 là 8 giờ đúng." },
      { q: "Hôm nay là Thứ Năm, ngày mai là thứ mấy?", options: ["Thứ Tư", "Thứ Sáu", "Thứ Bảy", "Chủ Nhật"], correct: 1, explain: "Sau Thứ Năm là Thứ Sáu." },
      { q: "Hôm nay là Thứ Hai, hôm qua là thứ mấy?", options: ["Thứ Ba", "Thứ Bảy", "Chủ Nhật", "Thứ Sáu"], correct: 2, explain: "Trước Thứ Hai là Chủ Nhật." },
      { q: "Tìm x biết: x + 23 = 58", options: ["35", "25", "81", "34"], correct: 0, explain: "58 - 23 = 35." },
      { q: "Có bao nhiêu số có một chữ số?", options: ["9 số", "10 số", "11 số", "8 số"], correct: 1, explain: "Từ 0 đến 9 có 10 số: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9." },
      { q: "Mẹ mua 1 chục quả trứng gà và 12 quả trứng vịt. Mẹ mua tất cả bao nhiêu quả trứng?", options: ["13 quả", "22 quả", "20 quả", "12 quả"], correct: 1, explain: "1 chục = 10 quả; 10 + 12 = 22 (quả)." },
      { q: "7 giờ tối là buổi nào trong ngày?", options: ["Buổi sáng", "Buổi trưa", "Buổi chiều", "Buổi tối"], correct: 3, explain: "7 giờ tối thuộc buổi tối." },
      { q: "Em đi học lúc 7 giờ sáng và tan học lúc 11 giờ trưa. Em ở trường mấy giờ?", options: ["3 giờ", "4 giờ", "5 giờ", "6 giờ"], correct: 1, explain: "11 - 7 = 4 (giờ)." },
      { q: "Có 1 hình vuông lớn chia làm 4 ô vuông nhỏ (2×2). Đếm được tất cả mấy hình vuông?", options: ["4 hình", "5 hình", "6 hình", "8 hình"], correct: 1, explain: "4 hình vuông nhỏ + 1 hình vuông lớn = 5 hình vuông." },
      { q: "Tìm quy luật dãy số: 11, 22, 33, 44, ...", options: ["45", "50", "55", "66"], correct: 2, explain: "Mỗi số tăng 11 đơn vị (các số có 2 chữ số giống nhau): 55." },
      { q: "Số có hai chữ số nào mà chữ số hàng chục bằng 7, chữ số hàng đơn vị bé hơn hàng chục 3 đơn vị?", options: ["73", "74", "47", "37"], correct: 1, explain: "Hàng chục = 7, hàng đơn vị = 7 - 3 = 4 → số 74." },
      { q: "Cân bằng hai vế: 86 - 24 = ... + 12", options: ["40", "50", "62", "74"], correct: 1, explain: "86 - 24 = 62; vậy 62 - 12 = 50." }
    ],
    truefalse: [
      { q: "1 tuần lễ có 7 ngày.", isTrue: true, explain: "Đúng." },
      { q: "Kim dài chỉ số 12, kim ngắn chỉ số 7 là 12 giờ.", isTrue: false, explain: "Đó là 7 giờ đúng." },
      { q: "35 + 14 = 49", isTrue: true, explain: "35 + 14 = 49." },
      { q: "Ngày cuối tuần là Thứ Bảy và Chủ Nhật.", isTrue: true, explain: "Đúng." },
      { q: "1 chục + 5 đơn vị = 51.", isTrue: false, explain: "1 chục + 5 đơn vị = 15." },
      { q: "88 - 33 = 55", isTrue: true, explain: "88 - 33 = 55." },
      { q: "Hôm nay là Thứ Ba thì ngày kia (2 ngày sau) là Thứ Năm.", isTrue: true, explain: "Thứ Ba → Thứ Tư (ngày mai) → Thứ Năm (ngày kia)." },
      { q: "Số 40 là số bé nhất có hai chữ số lập từ 0, 4, 9 (khác nhau).", isTrue: true, explain: "Đúng." },
      { q: "Trên đường thẳng có 3 điểm A, B, C thì chỉ có 2 đoạn thẳng.", isTrue: false, explain: "Có 3 đoạn thẳng: AB, BC và AC." },
      { q: "62 + 17 - 25 = 54", isTrue: true, explain: "62 + 17 = 79; 79 - 25 = 54." }
    ]
  }
};
