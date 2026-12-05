window.APP_DATA.math = {
  1: {
    matching: [
      { left: "3 + 5", right: "8" },
      { left: "10 - 4", right: "6" },
      { left: "12 + 7", right: "19" },
      { left: "18 - 5", right: "13" },
      { left: "20 + 30", right: "50" },
      { left: "45 - 15", right: "30" },
      { left: "9 + 0", right: "9" },
      { left: "15 - 15", right: "0" },
      { left: "24 + 3", right: "27" },
      { left: "60 - 20", right: "40" },
      { left: "11 + 6", right: "17" },
      { left: "38 - 10", right: "28" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các giá trị sau theo thứ tự TĂNG DẦN (từ bé đến lớn):",
        items: [
          { label: "12", value: 12 },
          { label: "18 - 3", value: 15 },
          { label: "20 + 4", value: 24 },
          { label: "35 - 5", value: 30 },
          { label: "40 + 2", value: 42 }
        ]
      },
      {
        prompt: "Sắp xếp các số sau theo thứ tự TĂNG DẦN:",
        items: [
          { label: "9", value: 9 },
          { label: "11 + 3", value: 14 },
          { label: "20 - 1", value: 19 },
          { label: "25", value: 25 },
          { label: "30 + 8", value: 38 }
        ]
      },
      {
        prompt: "Sắp xếp các phép tính theo kết quả TĂNG DẦN:",
        items: [
          { label: "8 - 5", value: 3 },
          { label: "4 + 3", value: 7 },
          { label: "16 - 5", value: 11 },
          { label: "10 + 10", value: 20 },
          { label: "50 - 10", value: 40 }
        ]
      },
      {
        prompt: "Sắp xếp các số có hai chữ số theo thứ tự TĂNG DẦN:",
        items: [
          { label: "19", value: 19 },
          { label: "28", value: 28 },
          { label: "54", value: 54 },
          { label: "71", value: 71 },
          { label: "89", value: 89 }
        ]
      }
    ],
    fillblank: [
      { q: "Số liền sau của số 39 là số nào?", answer: "40", accept: ["40"], explain: "Số liền sau của 39 là 39 + 1 = 40." },
      { q: "Tính nhẩm: 14 + 5 = ?", answer: "19", accept: ["19"], explain: "14 cộng 5 bằng 19." },
      { q: "Tính nhẩm: 28 - 6 = ?", answer: "22", accept: ["22"], explain: "28 trừ 6 bằng 22." },
      { q: "Lan có 15 quả táo, Lan ăn hết 4 quả. Hỏi Lan còn lại bao nhiêu quả táo?", answer: "11", accept: ["11", "11 quả"], explain: "Số táo còn lại là: 15 - 4 = 11 (quả)." },
      { q: "Một tuần lễ có bao nhiêu ngày?", answer: "7", accept: ["7", "7 ngày"], explain: "Một tuần lễ có 7 ngày (từ Thứ Hai đến Chủ Nhật)." },
      { q: "Số lớn nhất có một chữ số là số nào?", answer: "9", accept: ["9"], explain: "Các số có một chữ số từ 0 đến 9, nên số lớn nhất là 9." },
      { q: "Số liền trước của số 70 là số nào?", answer: "69", accept: ["69"], explain: "Số liền trước của 70 là 70 - 1 = 69." },
      { q: "Tính: 30 + 45 = ?", answer: "75", accept: ["75"], explain: "30 + 45 = 75." },
      { q: "Tính: 89 - 24 = ?", answer: "65", accept: ["65"], explain: "89 - 24 = 65." },
      { q: "Điền số thích hợp: 12 + ... = 18", answer: "6", accept: ["6"], explain: "18 - 12 = 6 nên số cần điền là 6." },
      { q: "An có 10 viên bi, Bình có 8 viên bi. Cả hai bạn có tất cả bao nhiêu viên bi?", answer: "18", accept: ["18", "18 viên"], explain: "10 + 8 = 18 (viên bi)." },
      { q: "Số tròn chục lớn nhất có hai chữ số là số nào?", answer: "90", accept: ["90"], explain: "Các số tròn chục có hai chữ số là 10, 20,..., 90. Lớn nhất là 90." }
    ],
    quiz: [
      { q: "Phép tính nào có kết quả bằng 10?", options: ["4 + 5", "3 + 7", "12 - 3", "8 + 1"], correct: 1, explain: "3 + 7 = 10." },
      { q: "Hình nào có 3 cạnh và 3 đỉnh?", options: ["Hình vuông", "Hình tròn", "Hình tam giác", "Hình chữ nhật"], correct: 2, explain: "Hình tam giác có 3 cạnh và 3 đỉnh." },
      { q: "Trong các số: 45, 39, 54, 48. Số nào lớn nhất?", options: ["45", "39", "54", "48"], correct: 2, explain: "So sánh hàng chục: 5 > 4 > 3 nên 54 là số lớn nhất." },
      { q: "Số gồm 6 chục và 4 đơn vị viết là:", options: ["46", "64", "604", "10"], correct: 1, explain: "6 chục và 4 đơn vị ghép thành số 64." },
      { q: "Bút chì dài 15 cm, tẩy dài 4 cm. Cả hai đồ vật dài tất cả bao nhiêu xăng-ti-mét?", options: ["11 cm", "18 cm", "19 cm", "20 cm"], correct: 2, explain: "15 cm + 4 cm = 19 cm." },
      { q: "Kim ngắn chỉ số 8, kim dài chỉ số 12. Đồng hồ đang chỉ mấy giờ?", options: ["12 giờ", "8 giờ", "8 giờ 12 phút", "4 giờ"], correct: 1, explain: "Khi kim dài chỉ số 12 và kim ngắn chỉ số 8 là 8 giờ đúng." },
      { q: "Số bé nhất có hai chữ số là:", options: ["0", "1", "10", "11"], correct: 2, explain: "Số bé nhất có hai chữ số là 10." },
      { q: "Hôm nay là Thứ Năm, ngày mai là thứ mấy?", options: ["Thứ Tư", "Thứ Sáu", "Thứ Bảy", "Chủ Nhật"], correct: 1, explain: "Sau Thứ Năm là Thứ Sáu." },
      { q: "Hình vuông có mấy cạnh bằng nhau?", options: ["2 cạnh", "3 cạnh", "4 cạnh", "5 cạnh"], correct: 2, explain: "Hình vuông có 4 cạnh dài bằng nhau." },
      { q: "Phép tính nào đúng?", options: ["14 + 3 = 18", "19 - 7 = 12", "20 + 5 = 35", "10 - 6 = 5"], correct: 1, explain: "19 - 7 = 12." },
      { q: "Số 85 đọc là:", options: ["Tám năm", "Tám mươi năm", "Tám mươi lăm", "Năm mươi tám"], correct: 2, explain: "85 đọc là 'Tám mươi lăm'." },
      { q: "Khối rubik thường có dạng hình gì?", options: ["Hình tròn", "Khối lập phương", "Hình tam giác", "Khối trụ"], correct: 1, explain: "Khối rubik có 6 mặt là hình vuông, gọi là khối lập phương." }
    ],
    truefalse: [
      { q: "10 + 5 = 15", isTrue: true, explain: "10 cộng 5 bằng 15 là đúng." },
      { q: "Số liền sau của 29 là 28.", isTrue: false, explain: "Số liền sau của 29 là 30 (28 là số liền trước)." },
      { q: "Hình tròn không có góc nào.", isTrue: true, explain: "Hình tròn có đường bao cong khép kín, không có cạnh và góc." },
      { q: "40 + 20 = 70", isTrue: false, explain: "40 + 20 = 60." },
      { q: "Số 53 lớn hơn số 35.", isTrue: true, explain: "5 chục > 3 chục nên 53 > 35." },
      { q: "Một tuần có 6 ngày.", isTrue: false, explain: "Một tuần lễ có 7 ngày." },
      { q: "18 - 8 = 10", isTrue: true, explain: "18 trừ 8 bằng 10." },
      { q: "Số 99 là số lớn nhất có hai chữ số.", isTrue: true, explain: "99 là số lớn nhất có hai chữ số." }
    ]
  },

  2: {
    matching: [
      { left: "2 × 6", right: "12" },
      { left: "5 × 7", right: "35" },
      { left: "16 : 2", right: "8" },
      { left: "45 : 5", right: "9" },
      { left: "28 + 14", right: "42" },
      { left: "60 - 23", right: "37" },
      { left: "1 m", right: "10 dm" },
      { left: "1 giờ", right: "60 phút" },
      { left: "5 × 9", right: "45" },
      { left: "14 : 2", right: "7" },
      { left: "100 - 35", right: "65" },
      { left: "2 × 8", right: "16" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các biểu thức theo giá trị TĂNG DẦN:",
        items: [
          { label: "2 × 4", value: 8 },
          { label: "45 : 5", value: 9 },
          { label: "5 × 3", value: 15 },
          { label: "2 × 9", value: 18 },
          { label: "5 × 5", value: 25 }
        ]
      },
      {
        prompt: "Sắp xếp các số có 3 chữ số theo thứ tự TĂNG DẦN:",
        items: [
          { label: "289", value: 289 },
          { label: "305", value: 305 },
          { label: "350", value: 350 },
          { label: "412", value: 412 },
          { label: "501", value: 501 }
        ]
      },
      {
        prompt: "Sắp xếp các độ dài sau theo thứ tự TĂNG DẦN:",
        items: [
          { label: "15 cm", value: 15 },
          { label: "2 dm", value: 20 },
          { label: "50 cm", value: 50 },
          { label: "1 m", value: 100 },
          { label: "12 dm", value: 120 }
        ]
      },
      {
        prompt: "Sắp xếp kết quả các phép tính theo thứ tự TĂNG DẦN:",
        items: [
          { label: "10 : 5", value: 2 },
          { label: "12 : 2", value: 6 },
          { label: "5 × 4", value: 20 },
          { label: "32 + 19", value: 51 },
          { label: "90 - 18", value: 72 }
        ]
      }
    ],
    fillblank: [
      { q: "Tính: 38 + 27 = ?", answer: "65", accept: ["65"], explain: "38 + 27 = 65." },
      { q: "Tính: 82 - 36 = ?", answer: "46", accept: ["46"], explain: "82 - 36 = 46." },
      { q: "Tính: 5 × 8 = ?", answer: "40", accept: ["40"], explain: "Theo bảng nhân 5: 5 × 8 = 40." },
      { q: "Tính: 20 : 2 = ?", answer: "10", accept: ["10"], explain: "Theo bảng chia 2: 20 : 2 = 10." },
      { q: "Đổi đơn vị: 3 dm = ... cm (chỉ điền số)", answer: "30", accept: ["30", "30 cm"], explain: "1 dm = 10 cm nên 3 dm = 30 cm." },
      { q: "Hình tứ giác có bao nhiêu cạnh?", answer: "4", accept: ["4", "4 cạnh"], explain: "Hình tứ giác luôn có 4 cạnh." },
      { q: "Tính: 2 × 7 = ?", answer: "14", accept: ["14"], explain: "2 × 7 = 14." },
      { q: "Tính: 35 : 5 = ?", answer: "7", accept: ["7"], explain: "35 : 5 = 7." },
      { q: "Đổi đơn vị: 1 km = ... m (chỉ điền số)", answer: "1000", accept: ["1000", "1 000"], explain: "1 km = 1 000 m." },
      { q: "Tìm x biết: x + 15 = 42", answer: "27", accept: ["27"], explain: "x = 42 - 15 = 27." },
      { q: "Một ngày có bao nhiêu giờ?", answer: "24", accept: ["24", "24 giờ"], explain: "Một ngày có 24 giờ." },
      { q: "Tính: 300 + 400 + 50 = ?", answer: "750", accept: ["750"], explain: "300 + 400 + 50 = 750." }
    ],
    quiz: [
      { q: "1 mét bằng bao nhiêu đề-xi-mét?", options: ["10 dm", "100 dm", "10 cm", "1000 dm"], correct: 0, explain: "1 m = 10 dm (và bằng 100 cm)." },
      { q: "Mỗi hộp có 5 chiếc bánh. Hỏi 6 hộp như thế có tất cả bao nhiêu chiếc bánh?", options: ["11 chiếc", "25 chiếc", "30 chiếc", "35 chiếc"], correct: 2, explain: "5 × 6 = 30 (chiếc bánh)." },
      { q: "Số liền trước của số 500 là:", options: ["501", "499", "490", "400"], correct: 1, explain: "500 - 1 = 499." },
      { q: "Can thứ nhất đựng 15 lít nước, can thứ hai đựng nhiều hơn can thứ nhất 7 lít. Can thứ hai đựng:", options: ["8 lít", "21 lít", "22 lít", "23 lít"], correct: 2, explain: "15 + 7 = 22 (lít)." },
      { q: "1 giờ có bao nhiêu phút?", options: ["30 phút", "60 phút", "100 phút", "24 phút"], correct: 1, explain: "1 giờ = 60 phút." },
      { q: "Trong phép tính 18 : 2 = 9, số 18 được gọi là:", options: ["Số chia", "Thương", "Số bị chia", "Thừa số"], correct: 2, explain: "Trong phép chia: Số bị chia : Số chia = Thương." },
      { q: "Số gồm 7 trăm, 0 chục và 5 đơn vị viết là:", options: ["750", "705", "507", "75"], correct: 1, explain: "7 trăm, 0 chục, 5 đơn vị viết là 705." },
      { q: "Có 14 cái kẹo chia đều cho 2 bạn. Mỗi bạn được mấy cái kẹo?", options: ["6 cái", "7 cái", "8 cái", "12 cái"], correct: 1, explain: "14 : 2 = 7 (cái kẹo)." },
      { q: "Đường gấp khúc gồm 3 đoạn thẳng có độ dài lần lượt là 4 cm, 5 cm, 6 cm. Độ dài đường gấp khúc là:", options: ["14 cm", "15 cm", "16 cm", "12 cm"], correct: 1, explain: "4 + 5 + 6 = 15 (cm)." },
      { q: "Tháng 2 năm không nhuận có bao nhiêu ngày?", options: ["28 ngày", "29 ngày", "30 ngày", "31 ngày"], correct: 0, explain: "Tháng 2 năm thường có 28 ngày (năm nhuận có 29 ngày)." },
      { q: "Đơn vị nào dùng để đo khối lượng?", options: ["lít (l)", "ki-lô-gam (kg)", "mét (m)", "xăng-ti-mét (cm)"], correct: 1, explain: "Ki-lô-gam (kg) là đơn vị đo khối lượng." },
      { q: "Tổng của 46 và 28 là:", options: ["64", "74", "84", "18"], correct: 1, explain: "46 + 28 = 74." }
    ],
    truefalse: [
      { q: "5 × 6 = 30", isTrue: true, explain: "5 nhân 6 bằng 30." },
      { q: "1 m = 10 cm", isTrue: false, explain: "1 m = 100 cm (hoặc 10 dm)." },
      { q: "Số 405 đọc là 'Bốn trăm linh năm'.", isTrue: true, explain: "405 đọc là bốn trăm linh năm." },
      { q: "2 × 9 = 16", isTrue: false, explain: "2 × 9 = 18." },
      { q: "1 giờ 15 phút = 75 phút.", isTrue: true, explain: "60 + 15 = 75 phút." },
      { q: "Số nhỏ nhất có ba chữ số là 100.", isTrue: true, explain: "100 là số nhỏ nhất có 3 chữ số." },
      { q: "40 : 5 = 9", isTrue: false, explain: "40 : 5 = 8." },
      { q: "Hình tứ giác có 4 cạnh.", isTrue: true, explain: "Hình tứ giác có 4 cạnh và 4 đỉnh." }
    ]
  },

  3: {
    matching: [
      { left: "7 × 8", right: "56" },
      { left: "63 : 9", right: "7" },
      { left: "120 + 240", right: "360" },
      { left: "Số La Mã IX", right: "9" },
      { left: "Số La Mã XIV", right: "14" },
      { left: "Chu vi hình vuông cạnh 6 cm", right: "24 cm" },
      { left: "6 × 9", right: "54" },
      { left: "48 : 6", right: "8" },
      { left: "1 km", right: "1 000 m" },
      { left: "1 kg", right: "1 000 g" },
      { left: "Số La Mã XVI", right: "16" },
      { left: "Diện tích hình vuông cạnh 5 cm", right: "25 cm²" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các biểu thức theo giá trị TĂNG DẦN:",
        items: [
          { label: "XIV (La Mã)", value: 14 },
          { label: "3 × 6", value: 18 },
          { label: "12 + 2 × 5", value: 22 },
          { label: "4 × 7", value: 28 },
          { label: "72 : 2", value: 36 }
        ]
      },
      {
        prompt: "Sắp xếp các số sau theo thứ tự TĂNG DẦN:",
        items: [
          { label: "4 590", value: 4590 },
          { label: "4 905", value: 4905 },
          { label: "5 049", value: 5049 },
          { label: "5 409", value: 5409 },
          { label: "9 045", value: 9045 }
        ]
      },
      {
        prompt: "Sắp xếp các giá trị biểu thức theo thứ tự TĂNG DẦN:",
        items: [
          { label: "36 : 4", value: 9 },
          { label: "(10 + 5) : 3", value: 5 },
          { label: "7 × 3", value: 21 },
          { label: "8 × 4 - 2", value: 30 },
          { label: "9 × 6", value: 54 }
        ]
      },
      {
        prompt: "Sắp xếp các số đo độ dài theo thứ tự TĂNG DẦN:",
        items: [
          { label: "80 mm", value: 80 },
          { label: "12 cm", value: 120 },
          { label: "3 dm", value: 300 },
          { label: "1 m", value: 1000 },
          { label: "150 cm", value: 1500 }
        ]
      }
    ],
    fillblank: [
      { q: "Tính giá trị biểu thức: 25 + 5 × 4 = ?", answer: "45", accept: ["45"], explain: "Thực hiện nhân trước, cộng sau: 5 × 4 = 20; 25 + 20 = 45." },
      { q: "Chu vi hình chữ nhật có chiều dài 8 cm, chiều rộng 5 cm là bao nhiêu cm?", answer: "26", accept: ["26", "26 cm"], explain: "Chu vi = (8 + 5) × 2 = 26 (cm)." },
      { q: "Diện tích hình vuông có cạnh 7 cm là bao nhiêu cm²?", answer: "49", accept: ["49", "49 cm2", "49 cm²"], explain: "Diện tích hình vuông = 7 × 7 = 49 (cm²)." },
      { q: "Số La Mã XIX viết bằng chữ số thông thường là:", answer: "19", accept: ["19"], explain: "X = 10, IX = 9, nên XIX = 19." },
      { q: "Đổi đơn vị: 1 kg = ... g (chỉ điền số)", answer: "1000", accept: ["1000", "1 000"], explain: "1 kg = 1 000 g." },
      { q: "Tính: 105 × 4 = ?", answer: "420", accept: ["420"], explain: "105 × 4 = 420." },
      { q: "Tính: (18 + 12) : 5 = ?", answer: "6", accept: ["6"], explain: "Trong ngoặc trước: 18 + 12 = 30; 30 : 5 = 6." },
      { q: "Diện tích hình chữ nhật có chiều dài 9 cm, chiều rộng 4 cm là bao nhiêu cm²?", answer: "36", accept: ["36", "36 cm2", "36 cm²"], explain: "S = 9 × 4 = 36 (cm²)." },
      { q: "Giảm 42 đi 6 lần ta được số nào?", answer: "7", accept: ["7"], explain: "42 : 6 = 7." },
      { q: "Tính: 630 : 7 = ?", answer: "90", accept: ["90"], explain: "630 : 7 = 90." },
      { q: "Đổi đơn vị: 4 cm = ... mm (chỉ điền số)", answer: "40", accept: ["40", "40 mm"], explain: "1 cm = 10 mm nên 4 cm = 40 mm." },
      { q: "Tìm y biết: y × 8 = 72", answer: "9", accept: ["9"], explain: "y = 72 : 8 = 9." }
    ],
    quiz: [
      { q: "Thứ tự thực hiện phép tính trong biểu thức có dấu ngoặc ( ) là:", options: ["Cộng trừ trước", "Nhân chia trước", "Trong ngoặc trước", "Từ phải sang trái"], correct: 2, explain: "Biểu thức có dấu ngoặc thì thực hiện phép tính trong ngoặc trước." },
      { q: "Số nào chia cho 6 được thương là 8 và dư 3?", options: ["48", "51", "45", "54"], correct: 1, explain: "Số bị chia = 8 × 6 + 3 = 48 + 3 = 51." },
      { q: "Một năm không nhuận có bao nhiêu ngày?", options: ["364 ngày", "365 ngày", "366 ngày", "360 ngày"], correct: 1, explain: "Năm thường có 365 ngày, năm nhuận có 366 ngày." },
      { q: "Hình vuông có chu vi là 36 cm. Cạnh của hình vuông đó dài là:", options: ["6 cm", "9 cm", "12 cm", "18 cm"], correct: 1, explain: "Cạnh hình vuông = 36 : 4 = 9 (cm)." },
      { q: "1 lít bằng bao nhiêu mi-li-lít?", options: ["10 ml", "100 ml", "1000 ml", "500 ml"], correct: 2, explain: "1 l = 1 000 ml." },
      { q: "Gấp 24 lên 3 lần ta được:", options: ["27", "8", "72", "62"], correct: 2, explain: "24 × 3 = 72." },
      { q: "Trong hình tròn, độ dài đường kính gấp mấy lần độ dài bán kính?", options: ["2 lần", "3 lần", "4 lần", "Bằng nhau"], correct: 0, explain: "Đường kính gấp 2 lần bán kính." },
      { q: "Nhiệt độ sôi của nước ở điều kiện bình thường là:", options: ["0°C", "37°C", "100°C", "50°C"], correct: 2, explain: "Nước sôi ở 100°C." },
      { q: "Số La Mã XII biểu diễn số nào?", options: ["8", "12", "13", "22"], correct: 1, explain: "X = 10, II = 2 → XII = 12." },
      { q: "1/4 của 32 quả cam là bao nhiêu quả?", options: ["6 quả", "8 quả", "10 quả", "12 quả"], correct: 1, explain: "32 : 4 = 8 (quả)." },
      { q: "Số lớn nhất có 4 chữ số khác nhau là:", options: ["9999", "9876", "9987", "9000"], correct: 1, explain: "4 chữ số lớn nhất khác nhau là 9, 8, 7, 6 → 9876." },
      { q: "Góc vuông có số đo là bao nhiêu độ?", options: ["45°", "60°", "90°", "180°"], correct: 2, explain: "Góc vuông có số đo bằng 90°." }
    ],
    truefalse: [
      { q: "7 × 9 = 63", isTrue: true, explain: "7 nhân 9 bằng 63." },
      { q: "Chu vi hình vuông cạnh 5 cm là 25 cm.", isTrue: false, explain: "Chu vi = 5 × 4 = 20 cm (25 cm² là diện tích)." },
      { q: "Số La Mã IX là số 9.", isTrue: true, explain: "IX = 10 - 1 = 9." },
      { q: "10 + 5 × 2 = 30", isTrue: false, explain: "Nhân trước cộng sau: 5 × 2 = 10; 10 + 10 = 20." },
      { q: "1 kg = 1 000 g", isTrue: true, explain: "1 ki-lô-gam bằng 1 000 gam." },
      { q: "Tháng 8 có 30 ngày.", isTrue: false, explain: "Tháng 8 có 31 ngày." },
      { q: "81 : 9 = 9", isTrue: true, explain: "81 chia 9 bằng 9." },
      { q: "Số dư trong phép chia cho 5 luôn nhỏ hơn 5.", isTrue: true, explain: "Số dư luôn nhỏ hơn số chia." }
    ]
  },

  4: {
    matching: [
      { left: "3/4 + 1/4", right: "1" },
      { left: "2 tấn", right: "20 tạ" },
      { left: "1 thế kỉ", right: "100 năm" },
      { left: "5 m²", right: "500 dm²" },
      { left: "TBC của 12 và 18", right: "15" },
      { left: "1/2 + 1/3", right: "5/6" },
      { left: "3 phút", right: "180 giây" },
      { left: "4 tạ", right: "400 kg" },
      { left: "15 × 11", right: "165" },
      { left: "3/5 × 5/7", right: "3/7" },
      { left: "1 dm²", right: "100 cm²" },
      { left: "5/8 - 1/8", right: "1/2" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các phân số và số sau theo thứ tự TĂNG DẦN:",
        items: [
          { label: "1/4", value: 0.25 },
          { label: "1/2", value: 0.5 },
          { label: "3/4", value: 0.75 },
          { label: "1", value: 1 },
          { label: "5/4", value: 1.25 }
        ]
      },
      {
        prompt: "Sắp xếp các khối lượng sau theo thứ tự TĂNG DẦN:",
        items: [
          { label: "50 kg", value: 50 },
          { label: "8 yến", value: 80 },
          { label: "1 tạ", value: 100 },
          { label: "15 yến", value: 150 },
          { label: "1 tấn", value: 1000 }
        ]
      },
      {
        prompt: "Sắp xếp các phân số sau theo thứ tự TĂNG DẦN:",
        items: [
          { label: "1/6", value: 1/6 },
          { label: "1/3", value: 1/3 },
          { label: "2/3", value: 2/3 },
          { label: "5/6", value: 5/6 },
          { label: "7/6", value: 7/6 }
        ]
      },
      {
        prompt: "Sắp xếp các số đo diện tích sau theo thứ tự TĂNG DẦN:",
        items: [
          { label: "50 cm²", value: 50 },
          { label: "2 dm²", value: 200 },
          { label: "500 cm²", value: 500 },
          { label: "1 m²", value: 10000 },
          { label: "2 m²", value: 20000 }
        ]
      }
    ],
    fillblank: [
      { q: "Tìm trung bình cộng của ba số: 10, 20 và 30.", answer: "20", accept: ["20"], explain: "(10 + 20 + 30) : 3 = 60 : 3 = 20." },
      { q: "Tổng của hai số là 50, hiệu của hai số là 10. Tìm số lớn.", answer: "30", accept: ["30"], explain: "Số lớn = (Tổng + Hiệu) : 2 = (50 + 10) : 2 = 30." },
      { q: "Đổi đơn vị: 3 yến 5 kg = ... kg (chỉ điền số)", answer: "35", accept: ["35", "35 kg"], explain: "3 yến = 30 kg, cộng thêm 5 kg bằng 35 kg." },
      { q: "Rút gọn phân số 12/18 thành phân số tối giản (viết dạng a/b):", answer: "2/3", accept: ["2/3"], explain: "Chia cả tử và mẫu cho 6: 12:6 = 2, 18:6 = 3 → 2/3." },
      { q: "Đổi thời gian: 2 phút 15 giây = ... giây (chỉ điền số)", answer: "135", accept: ["135", "135 giây"], explain: "2 phút = 120 giây; 120 + 15 = 135 giây." },
      { q: "Tính nhẩm: 24 × 11 = ?", answer: "264", accept: ["264"], explain: "2 + 4 = 6 đặt vào giữa 2 và 4 được 264." },
      { q: "Tổng của hai số là 40, hiệu là 8. Tìm số bé.", answer: "16", accept: ["16"], explain: "Số bé = (40 - 8) : 2 = 16." },
      { q: "Tính: 3/4 của 20 là bao nhiêu?", answer: "15", accept: ["15"], explain: "20 × 3 : 4 = 15." },
      { q: "Đổi đơn vị: 4 m² 5 dm² = ... dm² (chỉ điền số)", answer: "405", accept: ["405"], explain: "4 m² = 400 dm²; 400 + 5 = 405 dm²." },
      { q: "Tính: 1/2 + 1/4 = ? (viết dạng a/b)", answer: "3/4", accept: ["3/4"], explain: "1/2 = 2/4; 2/4 + 1/4 = 3/4." },
      { q: "Trung bình cộng của 4 số là 25. Tổng của 4 số đó là:", answer: "100", accept: ["100"], explain: "Tổng = 25 × 4 = 100." },
      { q: "Tính: 4500 : 100 = ?", answer: "45", accept: ["45"], explain: "Chia cho 100 thì bỏ 2 chữ số 0 ở tận cùng → 45." }
    ],
    quiz: [
      { q: "Phân số nào dưới đây bằng phân số 3/5?", options: ["6/15", "9/15", "12/25", "6/8"], correct: 1, explain: "Nhân cả tử và mẫu của 3/5 với 3 ta được 9/15." },
      { q: "Hình thoi có đặc điểm nào sau đây?", options: ["4 góc vuông", "4 cạnh bằng nhau", "Chỉ có 1 cặp cạnh song song", "3 cạnh bằng nhau"], correct: 1, explain: "Hình thoi có hai cặp cạnh đối diện song song và bốn cạnh bằng nhau." },
      { q: "Năm 2026 thuộc thế kỉ thứ mấy?", options: ["Thế kỉ XX", "Thế kỉ XXI", "Thế kỉ XXII", "Thế kỉ XIX"], correct: 1, explain: "Từ năm 2001 đến 2100 thuộc thế kỉ XXI (21)." },
      { q: "Tính: 2/5 × 3/4 = ?", options: ["5/9", "6/20", "3/10", "8/15"], correct: 2, explain: "2/5 × 3/4 = 6/20 = 3/10." },
      { q: "1 m² bằng bao nhiêu cm²?", options: ["100 cm²", "1 000 cm²", "10 000 cm²", "100 000 cm²"], correct: 2, explain: "1 m² = 100 dm² = 10 000 cm²." },
      { q: "Số nào vừa chia hết cho 2 vừa chia hết cho 5?", options: ["125", "342", "450", "505"], correct: 2, explain: "Số có chữ số tận cùng là 0 thì chia hết cho cả 2 và 5." },
      { q: "Số nào chia hết cho 9?", options: ["123", "234", "345", "456"], correct: 1, explain: "2 + 3 + 4 = 9 chia hết cho 9." },
      { q: "Hình bình hành có đặc điểm gì?", options: ["4 góc vuông", "Hai cặp cạnh đối diện song song và bằng nhau", "4 cạnh bằng nhau", "Chỉ có 3 góc"], correct: 1, explain: "Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau." },
      { q: "Phân số nào lớn hơn 1?", options: ["3/4", "5/5", "7/5", "8/9"], correct: 2, explain: "Phân số có tử số lớn hơn mẫu số (7 > 5) thì lớn hơn 1." },
      { q: "Hai đường thẳng vuông góc với nhau tạo thành mấy góc vuông?", options: ["1 góc vuông", "2 góc vuông", "3 góc vuông", "4 góc vuông"], correct: 3, explain: "Hai đường thẳng cắt nhau tạo thành 4 góc vuông." },
      { q: "Phép chia 3/4 : 1/2 có kết quả là:", options: ["3/8", "3/2", "2/3", "4/6"], correct: 1, explain: "3/4 × 2/1 = 6/4 = 3/2." },
      { q: "1 tấn bằng bao nhiêu yến?", options: ["10 yến", "100 yến", "1000 yến", "50 yến"], correct: 1, explain: "1 tấn = 10 tạ = 100 yến." }
    ],
    truefalse: [
      { q: "Phân số 5/5 bằng 1.", isTrue: true, explain: "Tử số bằng mẫu số (khác 0) thì phân số bằng 1." },
      { q: "1 thế kỉ = 1 000 năm.", isTrue: false, explain: "1 thế kỉ = 100 năm." },
      { q: "Số 2 025 chia hết cho 5.", isTrue: true, explain: "Tận cùng là 5 nên chia hết cho 5." },
      { q: "2/3 + 1/3 = 3/6", isTrue: false, explain: "2/3 + 1/3 = 3/3 = 1." },
      { q: "Trung bình cộng của 15 và 25 là 20.", isTrue: true, explain: "(15 + 25) : 2 = 20." },
      { q: "Góc bẹt bằng 2 lần góc vuông.", isTrue: true, explain: "Góc bẹt = 180°, góc vuông = 90°." },
      { q: "3 tạ = 30 kg", isTrue: false, explain: "3 tạ = 300 kg." },
      { q: "Hình thoi có 4 cạnh bằng nhau.", isTrue: true, explain: "Đúng, hình thoi có 4 cạnh bằng nhau." }
    ]
  },

  5: {
    matching: [
      { left: "0,5", right: "50%" },
      { left: "3/4", right: "0,75" },
      { left: "1,5 ha", right: "15 000 m²" },
      { left: "2,5 × 4", right: "10" },
      { left: "1,2 + 3,8", right: "5" },
      { left: "1 giờ 30 phút", right: "1,5 giờ" },
      { left: "1/5", right: "20%" },
      { left: "2 dm³", right: "2 000 cm³" },
      { left: "0,125 × 8", right: "1" },
      { left: "25% của 80", right: "20" },
      { left: "3,6 : 0,9", right: "4" },
      { left: "1 m³", right: "1 000 lít" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các giá trị sau theo thứ tự TĂNG DẦN:",
        items: [
          { label: "25%", value: 0.25 },
          { label: "0,4", value: 0.4 },
          { label: "3/5", value: 0.6 },
          { label: "0,85", value: 0.85 },
          { label: "1,2", value: 1.2 }
        ]
      },
      {
        prompt: "Sắp xếp các số đo thể tích sau theo thứ tự TĂNG DẦN:",
        items: [
          { label: "500 cm³", value: 500 },
          { label: "0,8 dm³", value: 800 },
          { label: "1,2 dm³", value: 1200 },
          { label: "2 000 cm³", value: 2000 },
          { label: "0,01 m³", value: 10000 }
        ]
      },
      {
        prompt: "Sắp xếp các số thập phân sau theo thứ tự TĂNG DẦN:",
        items: [
          { label: "3,09", value: 3.09 },
          { label: "3,15", value: 3.15 },
          { label: "3,4", value: 3.4 },
          { label: "3,45", value: 3.45 },
          { label: "4,01", value: 4.01 }
        ]
      },
      {
        prompt: "Sắp xếp các diện tích sau theo thứ tự TĂNG DẦN:",
        items: [
          { label: "500 m²", value: 500 },
          { label: "0,2 ha", value: 2000 },
          { label: "1,5 ha", value: 15000 },
          { label: "50 000 m²", value: 50000 },
          { label: "0,1 km²", value: 100000 }
        ]
      }
    ],
    fillblank: [
      { q: "Tính: 12,5 × 4 = ?", answer: "50", accept: ["50", "50,0"], explain: "12,5 × 4 = 50." },
      { q: "Diện tích hình tam giác có độ dài đáy 10 cm, chiều cao 6 cm là bao nhiêu cm²?", answer: "30", accept: ["30", "30 cm2", "30 cm²"], explain: "S = (10 × 6) : 2 = 30 (cm²)." },
      { q: "Một ô tô đi với vận tốc 45 km/giờ trong 2 giờ. Quãng đường đi được dài bao nhiêu km?", answer: "90", accept: ["90", "90 km"], explain: "Quãng đường s = v × t = 45 × 2 = 90 (km)." },
      { q: "Tỉ số phần trăm của 15 và 60 là bao nhiêu phần trăm? (điền số kèm % hoặc chỉ số)", answer: "25%", accept: ["25%", "25"], explain: "15 : 60 = 0,25 = 25%." },
      { q: "Thể tích hình lập phương có cạnh 3 cm là bao nhiêu cm³?", answer: "27", accept: ["27", "27 cm3", "27 cm³"], explain: "V = 3 × 3 × 3 = 27 (cm³)." },
      { q: "Tìm 25% của 200:", answer: "50", accept: ["50"], explain: "200 × 25 : 100 = 50." },
      { q: "Tính: 4,5 + 2,75 = ?", answer: "7,25", accept: ["7,25", "7.25"], explain: "4,5 + 2,75 = 7,25." },
      { q: "Tính: 15,6 : 3 = ?", answer: "5,2", accept: ["5,2", "5.2"], explain: "15,6 : 3 = 5,2." },
      { q: "Đổi đơn vị: 2,5 ha = ... m² (chỉ điền số)", answer: "25000", accept: ["25000", "25 000"], explain: "1 ha = 10 000 m² nên 2,5 ha = 25 000 m²." },
      { q: "Một xe đạp đi quãng đường 30 km với vận tốc 15 km/giờ. Thời gian đi là mấy giờ?", answer: "2", accept: ["2", "2 giờ"], explain: "t = s : v = 30 : 15 = 2 (giờ)." },
      { q: "Diện tích hình thang có đáy lớn 8 cm, đáy nhỏ 4 cm, chiều cao 5 cm là bao nhiêu cm²?", answer: "30", accept: ["30", "30 cm2", "30 cm²"], explain: "S = (8 + 4) × 5 : 2 = 30 (cm²)." },
      { q: "Tính nhẩm: 3,45 × 100 = ?", answer: "345", accept: ["345"], explain: "Nhân với 100 thì dịch dấu phẩy sang phải 2 chữ số → 345." }
    ],
    quiz: [
      { q: "Chữ số 7 trong số thập phân 12,375 thuộc hàng nào?", options: ["Hàng phần mười", "Hàng phần trăm", "Hàng phần nghìn", "Hàng chục"], correct: 1, explain: "Sau dấu phẩy: 3 ở hàng phần mười, 7 ở hàng phần trăm, 5 ở hàng phần nghìn." },
      { q: "Công thức tính diện tích hình thang (đáy lớn a, đáy nhỏ b, chiều cao h) là:", options: ["(a + b) × h", "(a + b) × h : 2", "a × b : 2", "(a + b) × 2"], correct: 1, explain: "Diện tích hình thang bằng tổng độ dài hai đáy nhân với chiều cao rồi chia cho 2." },
      { q: "Chu vi hình tròn có bán kính r = 5 cm là: (lấy π = 3,14)", options: ["15,7 cm", "31,4 cm", "78,5 cm", "10 cm"], correct: 1, explain: "C = r × 2 × 3,14 = 5 × 2 × 3,14 = 31,4 (cm)." },
      { q: "1 ha (héc-ta) bằng bao nhiêu mét vuông?", options: ["100 m²", "1 000 m²", "10 000 m²", "100 000 m²"], correct: 2, explain: "1 ha = 1 hm² = 10 000 m²." },
      { q: "Một người đi bộ quãng đường 6 km hết 1,5 giờ. Vận tốc của người đó là:", options: ["4 km/giờ", "4,5 km/giờ", "9 km/giờ", "3 km/giờ"], correct: 0, explain: "v = s : t = 6 : 1,5 = 4 (km/giờ)." },
      { q: "Hình hộp chữ nhật có chiều dài 4 cm, chiều rộng 3 cm, chiều cao 2 cm. Thể tích là:", options: ["9 cm³", "14 cm³", "24 cm³", "28 cm³"], correct: 2, explain: "V = 4 × 3 × 2 = 24 (cm³)." },
      { q: "Diện tích hình tròn có bán kính r = 2 cm là: (lấy π = 3,14)", options: ["6,28 cm²", "12,56 cm²", "3,14 cm²", "25,12 cm²"], correct: 1, explain: "S = r × r × 3,14 = 2 × 2 × 3,14 = 12,56 (cm²)." },
      { q: "0,75 viết dưới dạng tỉ số phần trăm là:", options: ["7,5%", "75%", "0,75%", "750%"], correct: 1, explain: "0,75 = 75/100 = 75%." },
      { q: "Trên bản đồ tỉ lệ 1 : 10 000, đoạn thẳng dài 2 cm ứng với độ dài thật là:", options: ["20 m", "200 m", "2 000 m", "200 cm"], correct: 1, explain: "2 × 10 000 = 20 000 cm = 200 m." },
      { q: "Số thập phân nào bằng với 4,5?", options: ["4,05", "4,500", "40,5", "0,45"], correct: 1, explain: "Thêm chữ số 0 vào bên phải phần thập phân thì giá trị không đổi: 4,5 = 4,500." },
      { q: "1 dm³ bằng bao nhiêu lít?", options: ["0,1 lít", "1 lít", "10 lít", "100 lít"], correct: 1, explain: "1 dm³ = 1 lít." },
      { q: "Diện tích toàn phần hình lập phương cạnh 2 cm là:", options: ["16 cm²", "24 cm²", "8 cm²", "12 cm²"], correct: 1, explain: "S_tp = 2 × 2 × 6 = 24 (cm²)." }
    ],
    truefalse: [
      { q: "0,25 = 25%", isTrue: true, explain: "0,25 = 25/100 = 25%." },
      { q: "Diện tích tam giác = Đáy × Chiều cao.", isTrue: false, explain: "Diện tích tam giác = (Đáy × Chiều cao) : 2." },
      { q: "1 m³ = 1 000 dm³", isTrue: true, explain: "Hai đơn vị đo thể tích liền kề hơn kém nhau 1 000 lần." },
      { q: "1,5 × 0,2 = 3", isTrue: false, explain: "1,5 × 0,2 = 0,3." },
      { q: "Quãng đường s = v × t.", isTrue: true, explain: "Quãng đường bằng vận tốc nhân thời gian." },
      { q: "3,08 > 3,2", isTrue: false, explain: "Phần mười: 0 < 2 nên 3,08 < 3,2." },
      { q: "1 ha = 10 000 m²", isTrue: true, explain: "1 héc-ta bằng 10 000 mét vuông." },
      { q: "Hình lập phương có 6 mặt bằng nhau.", isTrue: true, explain: "Hình lập phương có 6 mặt đều là hình vuông bằng nhau." }
    ]
  }
};
