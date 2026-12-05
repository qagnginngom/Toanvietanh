window.APP_DATA.english = {
  1: {
    matching: [
      { left: "Hello", right: "Xin chào" },
      { left: "Hi", right: "Chào bạn" },
      { left: "One", right: "Số 1" },
      { left: "Two", right: "Số 2" },
      { left: "Red", right: "Màu đỏ" },
      { left: "Blue", right: "Màu xanh dương" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu chào và giới thiệu tên (IOE):",
        items: [
          { label: "Hello,", value: 1 },
          { label: "I", value: 2 },
          { label: "am", value: 3 },
          { label: "Nam.", value: 4 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu hỏi tên:",
        items: [
          { label: "What", value: 1 },
          { label: "is", value: 2 },
          { label: "your", value: 3 },
          { label: "name?", value: 4 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền chữ cái còn thiếu: H E L _ O (Xin chào)", answer: "L", accept: ["l", "L", "hello"], speak: "Hello", explain: "HELLO (Xin chào) thiếu chữ L." },
      { q: "Điền chữ cái còn thiếu: R _ D (Màu đỏ)", answer: "E", accept: ["e", "E", "red"], speak: "Red", explain: "RED (Màu đỏ) thiếu chữ E." },
      { q: "Điền chữ cái còn thiếu: O _ E (Số 1)", answer: "N", accept: ["n", "N", "one"], speak: "One", explain: "ONE (Số 1) thiếu chữ N." },
      { q: "Điền chữ cái còn thiếu: T _ O (Số 2)", answer: "W", accept: ["w", "W", "two"], speak: "Two", explain: "TWO (Số 2) thiếu chữ W." },
      { q: "Điền chữ cái còn thiếu: B L _ E (Màu xanh dương)", answer: "U", accept: ["u", "U", "blue"], speak: "Blue", explain: "BLUE (Màu xanh dương) thiếu chữ U." },
      { q: "Điền từ còn thiếu: 'My ___ is Mai.' (Tên của tớ là Mai)", answer: "name", accept: ["name"], speak: "My name is Mai", explain: "Name = Tên." }
    ],
    quiz: [
      { q: "'Hello' có nghĩa là gì?", options: ["Tạm biệt", "Xin chào", "Cảm ơn", "Xin lỗi"], correct: 1, speak: "Hello", explain: "Hello = Xin chào." },
      { q: "Số 3 trong Tiếng Anh là:", options: ["One", "Two", "Three", "Four"], correct: 2, speak: "Three", explain: "Three = 3." },
      { q: "Từ nào chỉ màu đỏ?", options: ["Blue", "Red", "White", "Black"], correct: 1, speak: "Red", explain: "Red = Màu đỏ." },
      { q: "Khi gặp bạn, em nói: '___, Lan!'", options: ["Hi", "Red", "Two", "One"], correct: 0, speak: "Hi, Lan!", explain: "'Hi' dùng để chào bạn." },
      { q: "'I'm Minh.' có nghĩa là:", options: ["Tớ là Minh.", "Tớ 1 tuổi.", "Đây là màu đỏ.", "Tạm biệt Minh."], correct: 0, speak: "I'm Minh", explain: "I'm = I am = Tôi là / Tớ là." },
      { q: "Từ nào chỉ màu xanh dương?", options: ["Red", "Blue", "One", "Hi"], correct: 1, speak: "Blue", explain: "Blue = Màu xanh dương." }
    ],
    truefalse: [
      { q: "'Hello' nghĩa là Xin chào.", isTrue: true, speak: "Hello", explain: "Đúng." },
      { q: "'Red' nghĩa là màu xanh dương.", isTrue: false, speak: "Red", explain: "'Red' là màu đỏ." },
      { q: "'One, Two, Three' là 1, 2, 3.", isTrue: true, speak: "One, Two, Three", explain: "Đúng." },
      { q: "'My name is Nam.' nghĩa là Tên tớ là Nam.", isTrue: true, speak: "My name is Nam", explain: "Đúng." },
      { q: "'Two' là số 3.", isTrue: false, speak: "Two", explain: "'Two' là số 2." },
      { q: "'Hi' dùng để chào bạn.", isTrue: true, speak: "Hi", explain: "Đúng." }
    ]
  },

  2: {
    matching: [
      { left: "Book", right: "Quyển sách" },
      { left: "Pen", right: "Bút mực" },
      { left: "Bag", right: "Cặp sách" },
      { left: "Yellow", right: "Màu vàng" },
      { left: "Green", right: "Màu xanh lá" },
      { left: "Five", right: "Số 5" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu đúng (IOE):",
        items: [
          { label: "It", value: 1 },
          { label: "is", value: 2 },
          { label: "a", value: 3 },
          { label: "yellow", value: 4 },
          { label: "bag.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu đúng:",
        items: [
          { label: "I", value: 1 },
          { label: "have", value: 2 },
          { label: "a", value: 3 },
          { label: "green", value: 4 },
          { label: "pen.", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền chữ cái còn thiếu: B _ O K (Quyển sách)", answer: "O", accept: ["o", "O", "book"], speak: "Book", explain: "BOOK (Quyển sách) thiếu chữ O." },
      { q: "Điền chữ cái còn thiếu: F I _ E (Số 5)", answer: "V", accept: ["v", "V", "five"], speak: "Five", explain: "FIVE (Số 5) thiếu chữ V." },
      { q: "Điền chữ cái còn thiếu: P E N _ I L (Bút chì)", answer: "C", accept: ["c", "C", "pencil"], speak: "Pencil", explain: "PENCIL (Bút chì) thiếu chữ C." },
      { q: "Điền chữ cái còn thiếu: B _ G (Cái cặp)", answer: "A", accept: ["a", "A", "bag"], speak: "Bag", explain: "BAG (Cái cặp) thiếu chữ A." },
      { q: "Điền chữ cái còn thiếu: F O _ R (Số 4)", answer: "U", accept: ["u", "U", "four"], speak: "Four", explain: "FOUR (Số 4) thiếu chữ U." },
      { q: "Điền chữ cái còn thiếu: P _ N (Cây bút)", answer: "E", accept: ["e", "E", "pen"], speak: "Pen", explain: "PEN (Cây bút) thiếu chữ E." }
    ],
    quiz: [
      { q: "Từ nào chỉ màu vàng?", options: ["Blue", "Green", "Yellow", "Red"], correct: 2, speak: "Yellow", explain: "Yellow = Màu vàng." },
      { q: "Từ nào chỉ màu xanh lá cây?", options: ["Green", "Blue", "Pink", "White"], correct: 0, speak: "Green", explain: "Green = Màu xanh lá cây." },
      { q: "Số 4 trong Tiếng Anh là:", options: ["Three", "Four", "Five", "Two"], correct: 1, speak: "Four", explain: "Four = 4." },
      { q: "Từ nào chỉ thước kẻ?", options: ["Ruler", "Book", "Bag", "Pen"], correct: 0, speak: "Ruler", explain: "Ruler = Thước kẻ." },
      { q: "'a red book' có nghĩa là:", options: ["một quyển sách đỏ", "một cái bút xanh", "một cái cặp vàng", "một thước kẻ"], correct: 0, speak: "a red book", explain: "red = đỏ, book = quyển sách." },
      { q: "Tìm từ khác loại (Odd one out):", options: ["Book", "Pen", "Pencil", "Yellow"], correct: 3, speak: "Yellow", explain: "Book, Pen, Pencil là đồ dùng học tập; Yellow là màu sắc." }
    ],
    truefalse: [
      { q: "'Book' nghĩa là quyển sách.", isTrue: true, speak: "Book", explain: "Đúng." },
      { q: "'Green' nghĩa là màu vàng.", isTrue: false, speak: "Green", explain: "'Green' là màu xanh lá cây." },
      { q: "'Pencil' là bút chì.", isTrue: true, speak: "Pencil", explain: "Đúng." },
      { q: "'Five' là số 4.", isTrue: false, speak: "Five", explain: "'Five' là số 5." },
      { q: "'Bag' là cặp sách.", isTrue: true, speak: "Bag", explain: "Đúng." },
      { q: "'Ruler' là cái tẩy.", isTrue: false, speak: "Ruler", explain: "'Ruler' là thước kẻ." }
    ]
  },

  3: {
    matching: [
      { left: "Mother", right: "Mẹ" },
      { left: "Father", right: "Bố" },
      { left: "Cat", right: "Con mèo" },
      { left: "Dog", right: "Con chó" },
      { left: "Bird", right: "Con chim" },
      { left: "Goodbye", right: "Tạm biệt" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu giới thiệu gia đình (IOE):",
        items: [
          { label: "This", value: 1 },
          { label: "is", value: 2 },
          { label: "my", value: 3 },
          { label: "mother.", value: 4 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu đúng:",
        items: [
          { label: "I", value: 1 },
          { label: "love", value: 2 },
          { label: "my", value: 3 },
          { label: "family.", value: 4 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền chữ cái còn thiếu: C _ T (Con mèo)", answer: "A", accept: ["a", "A", "cat"], speak: "Cat", explain: "CAT (Con mèo) thiếu chữ A." },
      { q: "Điền chữ cái còn thiếu: D _ G (Con chó)", answer: "O", accept: ["o", "O", "dog"], speak: "Dog", explain: "DOG (Con chó) thiếu chữ O." },
      { q: "Điền chữ cái còn thiếu: M O T H _ R (Mẹ)", answer: "E", accept: ["e", "E", "mother"], speak: "Mother", explain: "MOTHER (Mẹ) thiếu chữ E." },
      { q: "Điền chữ cái còn thiếu: B I _ D (Con chim)", answer: "R", accept: ["r", "R", "bird"], speak: "Bird", explain: "BIRD (Con chim) thiếu chữ R." },
      { q: "Điền từ còn thiếu: 'Good ___!' (Chào buổi sáng - morning / bye)", answer: "morning", accept: ["morning"], speak: "Good morning", explain: "Good morning = Chào buổi sáng." },
      { q: "Điền chữ cái còn thiếu: S I S _ E R (Chị/em gái)", answer: "T", accept: ["t", "T", "sister"], speak: "Sister", explain: "SISTER thiếu chữ T." }
    ],
    quiz: [
      { q: "'Goodbye' có nghĩa là gì?", options: ["Xin chào", "Tạm biệt", "Cảm ơn", "Xin lỗi"], correct: 1, speak: "Goodbye", explain: "Goodbye = Tạm biệt." },
      { q: "'This is my ___.' (Đây là bố của tớ)", options: ["mother", "sister", "father", "brother"], correct: 2, speak: "This is my father", explain: "Father = Bố / Cha." },
      { q: "Con chim trong Tiếng Anh là:", options: ["Fish", "Bird", "Duck", "Cat"], correct: 1, speak: "Bird", explain: "Bird = Con chim." },
      { q: "'Brother' có nghĩa là:", options: ["Chị gái", "Anh / em trai", "Bố", "Mẹ"], correct: 1, speak: "Brother", explain: "Brother = Anh trai hoặc em trai." },
      { q: "Con cá trong Tiếng Anh là:", options: ["Dog", "Cat", "Fish", "Bird"], correct: 2, speak: "Fish", explain: "Fish = Con cá." },
      { q: "Khi muốn cảm ơn, em nói:", options: ["Sorry", "Hello", "Thank you", "Goodbye"], correct: 2, speak: "Thank you", explain: "Thank you = Cảm ơn bạn." }
    ],
    truefalse: [
      { q: "'Cat' nghĩa là con chó.", isTrue: false, speak: "Cat", explain: "'Cat' nghĩa là con mèo; con chó là 'Dog'." },
      { q: "'Mother' nghĩa là Mẹ.", isTrue: true, speak: "Mother", explain: "Đúng." },
      { q: "'Goodbye' dùng để chào khi gặp mặt.", isTrue: false, speak: "Goodbye", explain: "'Goodbye' dùng để chào tạm biệt." },
      { q: "'Father' nghĩa là Bố.", isTrue: true, speak: "Father", explain: "Đúng." },
      { q: "'Sister' là chị/em gái.", isTrue: true, speak: "Sister", explain: "Đúng." },
      { q: "'Bird' là con cá.", isTrue: false, speak: "Bird", explain: "'Bird' là con chim." }
    ]
  },

  4: {
    matching: [
      { left: "Six", right: "Số 6" },
      { left: "Seven", right: "Số 7" },
      { left: "Eight", right: "Số 8" },
      { left: "Ten", right: "Số 10" },
      { left: "Hand", right: "Bàn tay" },
      { left: "Eye", right: "Con mắt" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các số đếm từ 6 đến 10 theo thứ tự TĂNG DẦN:",
        items: [
          { label: "Six", value: 6 },
          { label: "Seven", value: 7 },
          { label: "Eight", value: 8 },
          { label: "Nine", value: 9 },
          { label: "Ten", value: 10 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu mệnh lệnh trên lớp:",
        items: [
          { label: "Open", value: 1 },
          { label: "your", value: 2 },
          { label: "book,", value: 3 },
          { label: "please.", value: 4 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền chữ cái còn thiếu: H A _ D (Bàn tay)", answer: "N", accept: ["n", "N", "hand"], speak: "Hand", explain: "HAND (Bàn tay) thiếu chữ N." },
      { q: "Điền chữ cái còn thiếu: N I _ E (Số 9)", answer: "N", accept: ["n", "N", "nine"], speak: "Nine", explain: "NINE (Số 9) thiếu chữ N." },
      { q: "Điền chữ cái còn thiếu: E _ E (Con mắt)", answer: "Y", accept: ["y", "Y", "eye"], speak: "Eye", explain: "EYE (Con mắt) thiếu chữ Y." },
      { q: "Điền chữ cái còn thiếu: N O _ E (Cái mũi)", answer: "S", accept: ["s", "S", "nose"], speak: "Nose", explain: "NOSE (Cái mũi) thiếu chữ S." },
      { q: "Điền chữ cái còn thiếu: E _ R (Cái tai)", answer: "A", accept: ["a", "A", "ear"], speak: "Ear", explain: "EAR (Cái tai) thiếu chữ A." },
      { q: "Điền chữ cái còn thiếu: T _ N (Số 10)", answer: "E", accept: ["e", "E", "ten"], speak: "Ten", explain: "TEN (Số 10) thiếu chữ E." }
    ],
    quiz: [
      { q: "Số 10 trong Tiếng Anh viết là:", options: ["Eight", "Nine", "Ten", "Six"], correct: 2, speak: "Ten", explain: "Ten = 10." },
      { q: "Chọn từ chỉ bộ phận cơ thể: '___'", options: ["Pen", "Hand", "Chair", "Apple"], correct: 1, speak: "Hand", explain: "Hand = Bàn tay." },
      { q: "'Open your ___.' (Mở sách của em ra)", options: ["book", "dog", "hat", "ear"], correct: 0, speak: "Open your book", explain: "Open your book = Mở sách ra." },
      { q: "'Touch your nose!' có nghĩa là:", options: ["Chạm vào mũi của bạn!", "Mở sách ra!", "Nhìn lên bảng!", "Vỗ tay nào!"], correct: 0, speak: "Touch your nose", explain: "Touch = chạm vào, nose = mũi." },
      { q: "Số 7 đọc là:", options: ["Six", "Seven", "Eight", "Nine"], correct: 1, speak: "Seven", explain: "Seven = 7." },
      { q: "Tìm từ khác loại (Odd one out):", options: ["Eye", "Ear", "Nose", "Blue"], correct: 3, speak: "Blue", explain: "Eye, Ear, Nose là bộ phận cơ thể; Blue là màu sắc." }
    ],
    truefalse: [
      { q: "Số 8 đọc là 'Eight'.", isTrue: true, speak: "Eight", explain: "Eight = 8." },
      { q: "'Eye' là con mắt.", isTrue: true, speak: "Eye", explain: "Đúng, Eye = Mắt." },
      { q: "'Ear' là cái mũi.", isTrue: false, speak: "Ear", explain: "'Ear' là cái tai (mũi là Nose)." },
      { q: "'Six' là số 6.", isTrue: true, speak: "Six", explain: "Đúng." },
      { q: "'Close your book!' nghĩa là Mở sách ra.", isTrue: false, speak: "Close your book", explain: "Close = Đóng lại." },
      { q: "'Ten' là số 10.", isTrue: true, speak: "Ten", explain: "Đúng." }
    ]
  },

  5: {
    matching: [
      { left: "Apple", right: "Quả táo" },
      { left: "Banana", right: "Quả chuối" },
      { left: "Milk", right: "Sữa" },
      { left: "Cake", right: "Bánh ngọt" },
      { left: "Orange", right: "Quả cam" },
      { left: "Water", right: "Nước" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu đúng (IOE):",
        items: [
          { label: "I", value: 1 },
          { label: "have", value: 2 },
          { label: "two", value: 3 },
          { label: "red", value: 4 },
          { label: "apples.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
        items: [
          { label: "I", value: 1 },
          { label: "like", value: 2 },
          { label: "milk", value: 3 },
          { label: "and", value: 4 },
          { label: "cake.", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền chữ cái còn thiếu: A P P _ E (Quả táo)", answer: "L", accept: ["l", "L", "apple"], speak: "Apple", explain: "APPLE (Quả táo) thiếu chữ L." },
      { q: "Điền chữ cái còn thiếu: M I _ K (Sữa)", answer: "L", accept: ["l", "L", "milk"], speak: "Milk", explain: "MILK (Sữa) thiếu chữ L." },
      { q: "Điền chữ cái còn thiếu: C A _ E (Bánh ngọt)", answer: "K", accept: ["k", "K", "cake"], speak: "Cake", explain: "CAKE (Bánh ngọt) thiếu chữ K." },
      { q: "Điền chữ cái còn thiếu: B A N _ N A (Quả chuối)", answer: "A", accept: ["a", "A", "banana"], speak: "Banana", explain: "BANANA (Quả chuối) thiếu chữ A." },
      { q: "Điền từ còn thiếu: 'I ___ a banana.' (Tớ có một quả chuối - have / is)", answer: "have", accept: ["have"], speak: "I have a banana", explain: "I have = Tớ có." },
      { q: "Điền chữ cái còn thiếu: W A T _ R (Nước)", answer: "E", accept: ["e", "E", "water"], speak: "Water", explain: "WATER (Nước) thiếu chữ E." }
    ],
    quiz: [
      { q: "'Apple' có nghĩa là gì?", options: ["Quả cam", "Quả táo", "Quả chuối", "Cái bánh"], correct: 1, speak: "Apple", explain: "Apple = Quả táo." },
      { q: "Từ nào chỉ đồ uống?", options: ["Cake", "Apple", "Milk", "Bag"], correct: 2, speak: "Milk", explain: "Milk = Sữa." },
      { q: "'I like apples.' có nghĩa là:", options: ["Tớ thích táo.", "Tớ có hai quả táo.", "Đây là quả táo đỏ.", "Tớ không thích cam."], correct: 0, speak: "I like apples", explain: "I like... = Tớ thích..." },
      { q: "Màu của quả chuối chín thường là:", options: ["Blue", "Yellow", "Black", "Pink"], correct: 1, speak: "Yellow", explain: "Yellow = Màu vàng." },
      { q: "'Pass me the ___!' (Đưa cho tớ cốc nước!)", options: ["water", "cat", "dog", "ruler"], correct: 0, speak: "Pass me the water", explain: "water = nước." },
      { q: "Tìm từ khác loại (Odd one out):", options: ["Apple", "Banana", "Orange", "Pen"], correct: 3, speak: "Pen", explain: "Apple, Banana, Orange là trái cây; Pen là cây bút." }
    ],
    truefalse: [
      { q: "'Banana' là quả chuối.", isTrue: true, speak: "Banana", explain: "Đúng." },
      { q: "'Milk' là bánh ngọt.", isTrue: false, speak: "Milk", explain: "'Milk' là sữa (bánh ngọt là Cake)." },
      { q: "'I have a red apple.' nghĩa là Tớ có một quả táo đỏ.", isTrue: true, speak: "I have a red apple", explain: "Đúng." },
      { q: "'Water' là nước.", isTrue: true, speak: "Water", explain: "Đúng." },
      { q: "'Orange' là con mèo.", isTrue: false, speak: "Orange", explain: "'Orange' là quả cam hoặc màu cam." },
      { q: "'I like cake.' nghĩa là Tớ thích bánh ngọt.", isTrue: true, speak: "I like cake", explain: "Đúng." }
    ]
  },

  6: {
    matching: [
      { left: "Hello", right: "Xin chào" },
      { left: "Goodbye", right: "Tạm biệt" },
      { left: "Thank you", right: "Cảm ơn" },
      { left: "Teacher", right: "Cô/Thầy giáo" },
      { left: "School", right: "Ngôi trường" },
      { left: "Friend", right: "Người bạn" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu giao tiếp hoàn chỉnh (IOE):",
        items: [
          { label: "Nice", value: 1 },
          { label: "to", value: 2 },
          { label: "meet", value: 3 },
          { label: "you!", value: 4 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
        items: [
          { label: "This", value: 1 },
          { label: "is", value: 2 },
          { label: "my", value: 3 },
          { label: "new", value: 4 },
          { label: "school.", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền chữ cái còn thiếu: S C H _ O L (Ngôi trường)", answer: "O", accept: ["o", "O", "school"], speak: "School", explain: "SCHOOL (Ngôi trường) thiếu chữ O." },
      { q: "Điền chữ cái còn thiếu: F R I _ N D (Bạn bè)", answer: "E", accept: ["e", "E", "friend"], speak: "Friend", explain: "FRIEND (Bạn) thiếu chữ E." },
      { q: "Điền chữ cái còn thiếu: T E A C _ E R (Giáo viên)", answer: "H", accept: ["h", "H", "teacher"], speak: "Teacher", explain: "TEACHER (Giáo viên) thiếu chữ H." },
      { q: "Điền từ còn thiếu: 'How ___ you?' — 'I'm fine, thank you.'", answer: "are", accept: ["are"], speak: "How are you?", explain: "How are you? = Bạn có khỏe không?" },
      { q: "Điền chữ cái còn thiếu: T H _ N K (Cảm ơn)", answer: "A", accept: ["a", "A", "thank"], speak: "Thank you", explain: "THANK YOU thiếu chữ A." },
      { q: "Điền từ còn thiếu: 'I'm ___.' (Tớ khỏe - fine / red)", answer: "fine", accept: ["fine"], speak: "I'm fine", explain: "I'm fine = Tớ khỏe." }
    ],
    quiz: [
      { q: "'How are you?' — '___'", options: ["I'm fine, thank you.", "My name is Lan.", "It's a book.", "It's red."], correct: 0, speak: "I'm fine, thank you", explain: "Hỏi thăm sức khỏe trả lời 'I'm fine, thank you.'." },
      { q: "'Nice to meet you!' có nghĩa là:", options: ["Rất vui được gặp bạn!", "Tạm biệt bạn!", "Mời bạn ngồi!", "Chúc ngủ ngon!"], correct: 0, speak: "Nice to meet you", explain: "Nice to meet you! = Rất vui được gặp bạn!" },
      { q: "Chọn từ chỉ con vật:", options: ["Ruler", "Rabbit", "Red", "Milk"], correct: 1, speak: "Rabbit", explain: "Rabbit = Con thỏ." },
      { q: "Màu trắng trong Tiếng Anh là:", options: ["Black", "White", "Brown", "Pink"], correct: 1, speak: "White", explain: "White = Màu trắng." },
      { q: "'Stand ___, please!' (Mời các em đứng dậy!)", options: ["up", "down", "in", "on"], correct: 0, speak: "Stand up, please", explain: "Stand up = Đứng dậy." },
      { q: "'Sit ___, please!' (Mời các em ngồi xuống!)", options: ["up", "down", "in", "on"], correct: 1, speak: "Sit down, please", explain: "Sit down = Ngồi xuống." }
    ],
    truefalse: [
      { q: "'Stand up' nghĩa là ngồi xuống.", isTrue: false, speak: "Stand up", explain: "'Stand up' là đứng dậy (ngồi xuống là Sit down)." },
      { q: "'School' nghĩa là ngôi trường.", isTrue: true, speak: "School", explain: "Đúng." },
      { q: "'I'm fine, thank you.' nghĩa là Tớ khỏe, cảm ơn bạn.", isTrue: true, speak: "I'm fine, thank you", explain: "Đúng." },
      { q: "'Teacher' là học sinh.", isTrue: false, speak: "Teacher", explain: "'Teacher' là giáo viên." },
      { q: "'White' là màu trắng.", isTrue: true, speak: "White", explain: "Đúng." },
      { q: "'Friend' là người bạn.", isTrue: true, speak: "Friend", explain: "Đúng." }
    ]
  }
};
