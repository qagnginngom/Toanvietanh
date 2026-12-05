window.APP_DATA.english = {
  1: {
    matching: [
      { left: "Hello", right: "Xin chào" },
      { left: "Book", right: "Quyển sách" },
      { left: "Red", right: "Màu đỏ" },
      { left: "Cat", right: "Con mèo" },
      { left: "Mother", right: "Mẹ" },
      { left: "Seven", right: "Số 7" },
      { left: "Pen", right: "Cái bút mực" },
      { left: "Blue", right: "Màu xanh dương" },
      { left: "Dog", right: "Con chó" },
      { left: "Father", right: "Bố" },
      { left: "Apple", right: "Quả táo" },
      { left: "Ten", right: "Số 10" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu Tiếng Anh đúng (IOE):",
        items: [
          { label: "Hello,", value: 1 },
          { label: "I", value: 2 },
          { label: "am", value: 3 },
          { label: "Nam.", value: 4 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu Tiếng Anh đúng:",
        items: [
          { label: "It", value: 1 },
          { label: "is", value: 2 },
          { label: "a", value: 3 },
          { label: "blue", value: 4 },
          { label: "bag.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu giới thiệu người thân:",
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
          { label: "have", value: 2 },
          { label: "two", value: 3 },
          { label: "red", value: 4 },
          { label: "pens.", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền chữ cái còn thiếu: H E L _ O (Xin chào)", answer: "L", accept: ["l", "L", "hello"], speak: "Hello", explain: "HELLO (Xin chào) thiếu chữ L." },
      { q: "Điền chữ cái còn thiếu: B _ O K (Quyển sách)", answer: "O", accept: ["o", "O", "book"], speak: "Book", explain: "BOOK (Quyển sách) thiếu chữ O." },
      { q: "Điền chữ cái còn thiếu: C _ T (Con mèo)", answer: "A", accept: ["a", "A", "cat"], speak: "Cat", explain: "CAT (Con mèo) thiếu chữ A." },
      { q: "Điền từ còn thiếu: 'Good ___!' (Chào buổi sáng - morning / night)", answer: "morning", accept: ["morning"], speak: "Good morning", explain: "'Good morning!' nghĩa là Chào buổi sáng." },
      { q: "Điền chữ cái còn thiếu: F I _ E (Số 5)", answer: "V", accept: ["v", "V", "five"], speak: "Five", explain: "FIVE (Số 5) thiếu chữ V." },
      { q: "Điền chữ cái còn thiếu: D _ G (Con chó)", answer: "O", accept: ["o", "O", "dog"], speak: "Dog", explain: "DOG (Con chó) thiếu chữ O." },
      { q: "Điền chữ cái còn thiếu: R _ D (Màu đỏ)", answer: "E", accept: ["e", "E", "red"], speak: "Red", explain: "RED (Màu đỏ) thiếu chữ E." },
      { q: "Điền chữ cái còn thiếu: P E N _ I L (Bút chì)", answer: "C", accept: ["c", "C", "pencil"], speak: "Pencil", explain: "PENCIL (Bút chì) thiếu chữ C." },
      { q: "Điền chữ cái còn thiếu: M O T H _ R (Mẹ)", answer: "E", accept: ["e", "E", "mother"], speak: "Mother", explain: "MOTHER (Mẹ) thiếu chữ E." },
      { q: "Điền chữ cái còn thiếu: H A _ D (Bàn tay)", answer: "N", accept: ["n", "N", "hand"], speak: "Hand", explain: "HAND (Bàn tay) thiếu chữ N." },
      { q: "Điền chữ cái còn thiếu: T H R _ E (Số 3)", answer: "E", accept: ["e", "E", "three"], speak: "Three", explain: "THREE (Số 3) thiếu chữ E." },
      { q: "Điền chữ cái còn thiếu: A P P _ E (Quả táo)", answer: "L", accept: ["l", "L", "apple"], speak: "Apple", explain: "APPLE (Quả táo) thiếu chữ L." }
    ],
    quiz: [
      { q: "'Goodbye' có nghĩa là gì?", options: ["Xin chào", "Tạm biệt", "Cảm ơn", "Xin lỗi"], correct: 1, speak: "Goodbye", explain: "Goodbye = Tạm biệt." },
      { q: "Từ nào chỉ màu vàng?", options: ["Blue", "Green", "Yellow", "Black"], correct: 2, speak: "Yellow", explain: "Yellow = Màu vàng." },
      { q: "Số 10 trong Tiếng Anh viết là:", options: ["Eight", "Nine", "Ten", "Six"], correct: 2, speak: "Ten", explain: "Ten = 10." },
      { q: "Chọn từ chỉ bộ phận cơ thể: '___'", options: ["Pen", "Hand", "Chair", "Apple"], correct: 1, speak: "Hand", explain: "Hand = Bàn tay." },
      { q: "Khi gặp bạn, em nói: '___, Mai!'", options: ["Hi", "Bye", "Red", "Pen"], correct: 0, speak: "Hi, Mai!", explain: "'Hi' dùng để chào bạn thân mật." },
      { q: "'This is my ___.' (Đây là bố của tớ)", options: ["mother", "sister", "father", "brother"], correct: 2, speak: "This is my father", explain: "Father = Bố / Cha." },
      { q: "Từ nào chỉ màu xanh lá cây?", options: ["Green", "Blue", "Pink", "White"], correct: 0, speak: "Green", explain: "Green = Màu xanh lá cây." },
      { q: "Số 4 trong Tiếng Anh là:", options: ["Three", "Four", "Five", "Two"], correct: 1, speak: "Four", explain: "Four = 4." },
      { q: "'Open your ___.' (Mở sách của em ra)", options: ["book", "dog", "hat", "ear"], correct: 0, speak: "Open your book", explain: "Open your book = Mở sách ra." },
      { q: "Con chim trong Tiếng Anh là:", options: ["Fish", "Bird", "Duck", "Goat"], correct: 1, speak: "Bird", explain: "Bird = Con chim." },
      { q: "Từ nào chỉ đồ dùng học tập?", options: ["Ruler", "Nose", "Brother", "Orange"], correct: 0, speak: "Ruler", explain: "Ruler = Thước kẻ." },
      { q: "Khi muốn cảm ơn, em nói:", options: ["Sorry", "Hello", "Thank you", "Goodbye"], correct: 2, speak: "Thank you", explain: "Thank you = Cảm ơn bạn." }
    ],
    truefalse: [
      { q: "'Cat' nghĩa là con chó.", isTrue: false, speak: "Cat", explain: "'Cat' nghĩa là con mèo; con chó là 'Dog'." },
      { q: "'Red' nghĩa là màu đỏ.", isTrue: true, speak: "Red", explain: "Đúng, Red = Màu đỏ." },
      { q: "Số 8 đọc là 'Eight'.", isTrue: true, speak: "Eight", explain: "Eight = 8." },
      { q: "'Mother' nghĩa là anh trai.", isTrue: false, speak: "Mother", explain: "'Mother' nghĩa là Mẹ." },
      { q: "'Book' nghĩa là quyển sách.", isTrue: true, speak: "Book", explain: "Đúng, Book = Quyển sách." },
      { q: "'Goodbye' dùng để chào khi gặp mặt.", isTrue: false, speak: "Goodbye", explain: "'Goodbye' dùng để chào tạm biệt." },
      { q: "'Eye' là con mắt.", isTrue: true, speak: "Eye", explain: "Đúng, Eye = Mắt." },
      { q: "'One, Two, Three' là 1, 2, 3.", isTrue: true, speak: "One, Two, Three", explain: "Đúng." }
    ]
  },

  2: {
    matching: [
      { left: "Twelve", right: "Số 12" },
      { left: "Milk", right: "Sữa" },
      { left: "T-shirt", right: "Áo phông" },
      { left: "Kite", right: "Cái diều" },
      { left: "Monday", right: "Thứ Hai" },
      { left: "Banana", right: "Quả chuối" },
      { left: "Twenty", right: "Số 20" },
      { left: "Water", right: "Nước" },
      { left: "Shoes", right: "Đôi giày" },
      { left: "Sunday", right: "Chủ Nhật" },
      { left: "Bike", right: "Xe đạp" },
      { left: "Cake", right: "Bánh ngọt" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu đúng (IOE):",
        items: [
          { label: "I", value: 1 },
          { label: "like", value: 2 },
          { label: "eating", value: 3 },
          { label: "apples.", value: 4 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu đúng:",
        items: [
          { label: "She", value: 1 },
          { label: "has", value: 2 },
          { label: "a", value: 3 },
          { label: "new", value: 4 },
          { label: "bike.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu đúng:",
        items: [
          { label: "It", value: 1 },
          { label: "is", value: 2 },
          { label: "Monday", value: 3 },
          { label: "today.", value: 4 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu hỏi đúng:",
        items: [
          { label: "What", value: 1 },
          { label: "colour", value: 2 },
          { label: "is", value: 3 },
          { label: "your", value: 4 },
          { label: "shirt?", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền chữ cái còn thiếu: W A T _ R (Nước uống)", answer: "E", accept: ["e", "E", "water"], speak: "Water", explain: "WATER (Nước) thiếu chữ E." },
      { q: "Điền chữ cái còn thiếu: S U N D _ Y (Chủ Nhật)", answer: "A", accept: ["a", "A", "sunday"], speak: "Sunday", explain: "SUNDAY (Chủ Nhật) thiếu chữ A." },
      { q: "Điền chữ cái còn thiếu: S H _ E S (Đôi giày)", answer: "O", accept: ["o", "O", "shoes"], speak: "Shoes", explain: "SHOES (Đôi giày) thiếu chữ O." },
      { q: "Điền chữ cái còn thiếu: F I F T E _ N (Số 15)", answer: "E", accept: ["e", "E", "fifteen"], speak: "Fifteen", explain: "FIFTEEN (15) thiếu chữ E." },
      { q: "Điền từ còn thiếu: 'I ___ a red ball.' (Tôi có một quả bóng đỏ - have / am)", answer: "have", accept: ["have"], speak: "I have a red ball", explain: "I have = Tôi có." },
      { q: "Điền chữ cái còn thiếu: B R E _ D (Bánh mì)", answer: "A", accept: ["a", "A", "bread"], speak: "Bread", explain: "BREAD (Bánh mì) thiếu chữ A." },
      { q: "Điền chữ cái còn thiếu: M O N D _ Y (Thứ Hai)", answer: "A", accept: ["a", "A", "monday"], speak: "Monday", explain: "MONDAY thiếu chữ A." },
      { q: "Điền chữ cái còn thiếu: K I _ E (Cái diều)", answer: "T", accept: ["t", "T", "kite"], speak: "Kite", explain: "KITE thiếu chữ T." },
      { q: "Điền chữ cái còn thiếu: E L E V _ N (Số 11)", answer: "E", accept: ["e", "E", "eleven"], speak: "Eleven", explain: "ELEVEN (11) thiếu chữ E." },
      { q: "Điền chữ cái còn thiếu: J U I _ E (Nước ép)", answer: "C", accept: ["c", "C", "juice"], speak: "Juice", explain: "JUICE thiếu chữ C." },
      { q: "Điền chữ cái còn thiếu: D R E _ S (Cái váy liền)", answer: "S", accept: ["s", "S", "dress"], speak: "Dress", explain: "DRESS thiếu chữ S." },
      { q: "Điền từ còn thiếu: 'He ___ a teddy bear.' (has / have)", answer: "has", accept: ["has"], speak: "He has a teddy bear", explain: "Chủ ngữ 'He' đi với 'has'." }
    ],
    quiz: [
      { q: "Số 20 trong Tiếng Anh là:", options: ["Twelve", "Twenty", "Thirteen", "Ten"], correct: 1, speak: "Twenty", explain: "Twenty = 20." },
      { q: "Từ nào khác loại với các từ còn lại? (Odd one out)", options: ["Milk", "Juice", "Water", "Shirt"], correct: 3, speak: "Shirt", explain: "Milk, Juice, Water là đồ uống; Shirt (áo sơ mi) là trang phục." },
      { q: "Ngày thứ Sáu trong tuần là:", options: ["Thursday", "Friday", "Saturday", "Tuesday"], correct: 1, speak: "Friday", explain: "Friday = Thứ Sáu." },
      { q: "'I like ___.' (Tớ thích gấu bông)", options: ["teddy bears", "cakes", "oranges", "hats"], correct: 0, speak: "I like teddy bears", explain: "Teddy bear = Gấu bông." },
      { q: "Chọn câu đúng ngữ pháp:", options: ["He have a kite.", "He has a kite.", "He is a kite.", "He are a kite."], correct: 1, speak: "He has a kite", explain: "Với chủ ngữ 'He', dùng động từ 'has'." },
      { q: "'What colour is it?' — '___'", options: ["It's a pen.", "It's green.", "I'm fine.", "Yes, it is."], correct: 1, speak: "What colour is it? It's green.", explain: "Hỏi màu sắc (What colour) trả lời bằng màu (It's green)." },
      { q: "Số 14 trong Tiếng Anh là:", options: ["Forty", "Fourteen", "Four", "Fifteen"], correct: 1, speak: "Fourteen", explain: "Fourteen = 14." },
      { q: "Từ nào chỉ đồ ăn?", options: ["Hat", "Chicken", "Car", "Doll"], correct: 1, speak: "Chicken", explain: "Chicken = Thịt gà / con gà." },
      { q: "'Where is the ball?' — 'It's ___ the box.' (ở trong hộp)", options: ["in", "on", "at", "to"], correct: 0, speak: "It's in the box", explain: "in = ở bên trong." },
      { q: "Ngày thứ Bảy trong tuần là:", options: ["Sunday", "Saturday", "Friday", "Wednesday"], correct: 1, speak: "Saturday", explain: "Saturday = Thứ Bảy." },
      { q: "Tìm từ khác loại (Odd one out):", options: ["Ball", "Kite", "Robot", "Apple"], correct: 3, speak: "Apple", explain: "Ball, Kite, Robot là đồ chơi; Apple là trái cây." },
      { q: "'Do you like pizza?' — 'Yes, I ___.'", options: ["do", "am", "have", "like"], correct: 0, speak: "Yes, I do", explain: "Câu hỏi 'Do you...' trả lời ngắn là 'Yes, I do.'." }
    ],
    truefalse: [
      { q: "'Thirteen' là số 13.", isTrue: true, speak: "Thirteen", explain: "Đúng, Thirteen = 13." },
      { q: "'Tuesday' là Thứ Tư.", isTrue: false, speak: "Tuesday", explain: "'Tuesday' là Thứ Ba (Thứ Tư là Wednesday)." },
      { q: "'Milk' là sữa.", isTrue: true, speak: "Milk", explain: "Đúng, Milk = Sữa." },
      { q: "'She have a doll.' là câu đúng ngữ pháp.", isTrue: false, speak: "She has a doll", explain: "Phải dùng 'She has a doll.'." },
      { q: "'T-shirt' nghĩa là áo phông.", isTrue: true, speak: "T-shirt", explain: "Đúng." },
      { q: "'Banana' là quả cam.", isTrue: false, speak: "Banana", explain: "'Banana' là quả chuối." },
      { q: "'Eighteen' là số 18.", isTrue: true, speak: "Eighteen", explain: "Đúng, Eighteen = 18." },
      { q: "'I like riding a bike.' nghĩa là Tôi thích đi xe đạp.", isTrue: true, speak: "I like riding a bike", explain: "Đúng." }
    ]
  },

  3: {
    matching: [
      { left: "Library", right: "Thư viện" },
      { left: "Swimming", right: "Bơi lội" },
      { left: "Sunny", right: "Có nắng" },
      { left: "Teacher", right: "Giáo viên" },
      { left: "Rabbit", right: "Con thỏ" },
      { left: "Eight years old", right: "8 tuổi" },
      { left: "Music room", right: "Phòng âm nhạc" },
      { left: "Rainy", right: "Có mưa" },
      { left: "Parrot", right: "Con vẹt" },
      { left: "Cooking", right: "Nấu ăn" },
      { left: "Maths", right: "Môn Toán" },
      { left: "Bedroom", right: "Phòng ngủ" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu hỏi đúng (IOE):",
        items: [
          { label: "How", value: 1 },
          { label: "old", value: 2 },
          { label: "are", value: 3 },
          { label: "you?", value: 4 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
        items: [
          { label: "My", value: 1 },
          { label: "hobby", value: 2 },
          { label: "is", value: 3 },
          { label: "singing", value: 4 },
          { label: "songs.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu hỏi về thời tiết:",
        items: [
          { label: "What's", value: 1 },
          { label: "the", value: 2 },
          { label: "weather", value: 3 },
          { label: "like", value: 4 },
          { label: "today?", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
        items: [
          { label: "There", value: 1 },
          { label: "is", value: 2 },
          { label: "a", value: 3 },
          { label: "computer", value: 4 },
          { label: "room.", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền từ còn thiếu: 'How ___ are you?' — 'I'm eight years old.'", answer: "old", accept: ["old"], speak: "How old are you?", explain: "How old are you? = Bạn bao nhiêu tuổi?" },
      { q: "Điền chữ cái còn thiếu: C L A S S R _ O M (Phòng học)", answer: "O", accept: ["o", "O", "classroom"], speak: "Classroom", explain: "CLASSROOM thiếu chữ O." },
      { q: "Điền từ còn thiếu: 'There ___ two books on the table.' (is / are)", answer: "are", accept: ["are"], speak: "There are two books on the table", explain: "'two books' là số nhiều nên dùng 'There are'." },
      { q: "Điền chữ cái còn thiếu: W E A T _ E R (Thời tiết)", answer: "H", accept: ["h", "H", "weather"], speak: "Weather", explain: "WEATHER thiếu chữ H." },
      { q: "Điền chữ cái còn thiếu: P L A Y G R O _ N D (Sân chơi)", answer: "U", accept: ["u", "U", "playground"], speak: "Playground", explain: "PLAYGROUND thiếu chữ U." },
      { q: "Điền từ còn thiếu: 'What's your ___?' — 'It's drawing.' (sở thích)", answer: "hobby", accept: ["hobby"], speak: "What's your hobby?", explain: "Hobby = Sở thích." },
      { q: "Điền chữ cái còn thiếu: L I B R _ R Y (Thư viện)", answer: "A", accept: ["a", "A", "library"], speak: "Library", explain: "LIBRARY thiếu chữ A." },
      { q: "Điền chữ cái còn thiếu: S W I M _ I N G (Bơi lội)", answer: "M", accept: ["m", "M", "swimming"], speak: "Swimming", explain: "SWIMMING thiếu chữ M." },
      { q: "Điền từ còn thiếu: 'There ___ a lamp in my bedroom.' (is / are)", answer: "is", accept: ["is"], speak: "There is a lamp in my bedroom", explain: "'a lamp' là số ít nên dùng 'There is'." },
      { q: "Điền chữ cái còn thiếu: K I T C _ E N (Nhà bếp)", answer: "H", accept: ["h", "H", "kitchen"], speak: "Kitchen", explain: "KITCHEN thiếu chữ H." },
      { q: "Điền chữ cái còn thiếu: W I N _ Y (Có gió)", answer: "D", accept: ["d", "D", "windy"], speak: "Windy", explain: "WINDY thiếu chữ D." },
      { q: "Điền từ còn thiếu: 'May I ___ out?' (Em xin phép ra ngoài)", answer: "go", accept: ["go"], speak: "May I go out?", explain: "May I go out? = Em xin phép ra ngoài ạ." }
    ],
    quiz: [
      { q: "'Nice to meet you!' có nghĩa là gì?", options: ["Rất vui được gặp bạn!", "Chúc ngủ ngon!", "Bạn khỏe không?", "Hẹn gặp lại!"], correct: 0, speak: "Nice to meet you!", explain: "Nice to meet you! = Rất vui được gặp bạn!" },
      { q: "Chọn từ chỉ nghề nghiệp:", options: ["School", "Doctor", "Parrot", "Rainy"], correct: 1, speak: "Doctor", explain: "Doctor = Bác sĩ." },
      { q: "'What's the weather like today?' — '___'", options: ["It's sunny.", "I'm nine.", "It's a cat.", "She's my sister."], correct: 0, speak: "It's sunny", explain: "Hỏi thời tiết trả lời It's sunny / rainy / windy..." },
      { q: "Tìm từ khác loại (Odd one out):", options: ["Dog", "Cat", "Goldfish", "Ruler"], correct: 3, speak: "Ruler", explain: "Ruler (thước kẻ) là đồ dùng học tập, còn lại là thú cưng." },
      { q: "'Do you have any pets?' — 'Yes, I ___.'", options: ["am", "do", "does", "have"], correct: 1, speak: "Yes, I do", explain: "Câu hỏi bắt đầu bằng 'Do you...' trả lời ngắn là 'Yes, I do.'" },
      { q: "Môn Toán trong Tiếng Anh là:", options: ["Music", "Art", "Maths", "Science"], correct: 2, speak: "Maths", explain: "Maths (hoặc Math) = Môn Toán." },
      { q: "'What's his job?' — 'He is ___ engineer.'", options: ["a", "an", "the", "two"], correct: 1, speak: "He is an engineer", explain: "'engineer' bắt đầu bằng nguyên âm nên dùng 'an'." },
      { q: "Phòng khách trong Tiếng Anh là:", options: ["Bathroom", "Kitchen", "Living room", "Dining room"], correct: 2, speak: "Living room", explain: "Living room = Phòng khách." },
      { q: "'Where are the chairs?' — '___ in the room.'", options: ["It's", "They're", "He's", "She's"], correct: 1, speak: "They're in the room", explain: "'the chairs' là số nhiều nên dùng 'They're'." },
      { q: "'What are you doing?' — 'I'm ___ a book.'", options: ["read", "reads", "reading", "to read"], correct: 2, explain: "Thì hiện tại tiếp diễn: am/is/are + V-ing → reading." },
      { q: "Từ nào chỉ thời tiết có mây?", options: ["Sunny", "Cloudy", "Rainy", "Windy"], correct: 1, speak: "Cloudy", explain: "Cloudy = Có mây." },
      { q: "'Sit ___, please!' (Mời ngồi xuống)", options: ["up", "down", "in", "on"], correct: 1, speak: "Sit down, please", explain: "Sit down = Ngồi xuống." }
    ],
    truefalse: [
      { q: "'Library' nghĩa là thư viện.", isTrue: true, speak: "Library", explain: "Đúng." },
      { q: "'There are a book on the desk.' là câu đúng ngữ pháp.", isTrue: false, speak: "There is a book on the desk", explain: "'a book' là số ít nên phải dùng 'There is'." },
      { q: "'Sunny' nghĩa là có nắng.", isTrue: true, speak: "Sunny", explain: "Đúng." },
      { q: "'Parrot' là con mèo.", isTrue: false, speak: "Parrot", explain: "'Parrot' là con vẹt." },
      { q: "'How old are you?' dùng để hỏi tuổi.", isTrue: true, speak: "How old are you?", explain: "Đúng." },
      { q: "'Cooking' là sở thích nấu ăn.", isTrue: true, speak: "Cooking", explain: "Đúng." },
      { q: "'Art' là môn Âm nhạc.", isTrue: false, speak: "Art", explain: "'Art' là môn Mĩ thuật (Âm nhạc là Music)." },
      { q: "'May I come in?' nghĩa là Em xin phép vào lớp ạ.", isTrue: true, speak: "May I come in?", explain: "Đúng." }
    ]
  },

  4: {
    matching: [
      { left: "Vietnam", right: "Vietnamese" },
      { left: "Japan", right: "Japanese" },
      { left: "Get up", right: "Thức dậy" },
      { left: "December", right: "Tháng 12" },
      { left: "Cinema", right: "Rạp chiếu phim" },
      { left: "Yesterday", right: "Hôm qua" },
      { left: "America", right: "American" },
      { left: "England", right: "English" },
      { left: "Have breakfast", right: "Ăn sáng" },
      { left: "January", right: "Tháng 1" },
      { left: "Bakery", right: "Tiệm bánh" },
      { left: "Swim", right: "Bơi" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu hỏi đúng (IOE):",
        items: [
          { label: "Where", value: 1 },
          { label: "are", value: 2 },
          { label: "you", value: 3 },
          { label: "from?", value: 4 }
        ]
      },
      {
        prompt: "Sắp xếp thành câu kể thì quá khứ đơn:",
        items: [
          { label: "I", value: 1 },
          { label: "was", value: 2 },
          { label: "at", value: 3 },
          { label: "home", value: 4 },
          { label: "yesterday.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu hỏi giờ:",
        items: [
          { label: "What", value: 1 },
          { label: "time", value: 2 },
          { label: "do", value: 3 },
          { label: "you", value: 4 },
          { label: "get up?", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu hỏi về ngày sinh nhật:",
        items: [
          { label: "When", value: 1 },
          { label: "is", value: 2 },
          { label: "your", value: 3 },
          { label: "birthday?", value: 4 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền từ còn thiếu: 'What ___ is it?' — 'It's seven o'clock.'", answer: "time", accept: ["time"], speak: "What time is it?", explain: "What time is it? = Mấy giờ rồi?" },
      { q: "Điền chữ cái còn thiếu: A U S T R A L _ A (Nước Úc)", answer: "I", accept: ["i", "I", "australia"], speak: "Australia", explain: "AUSTRALIA thiếu chữ I." },
      { q: "Điền từ còn thiếu: 'When is your ___?' — 'It's in May.' (sinh nhật)", answer: "birthday", accept: ["birthday"], speak: "When is your birthday?", explain: "Birthday = Sinh nhật." },
      { q: "Điền 'can' hoặc 'can't': 'A fish ___ swim, but it can't fly.'", answer: "can", accept: ["can"], speak: "A fish can swim, but it can't fly", explain: "Con cá có thể (can) bơi." },
      { q: "Điền 'was' hoặc 'were': 'Where ___ you yesterday?'", answer: "were", accept: ["were"], speak: "Where were you yesterday?", explain: "Với chủ ngữ 'you' ở thì quá khứ đơn, dùng 'were'." },
      { q: "Điền chữ cái còn thiếu: F E B R U _ R Y (Tháng 2)", answer: "A", accept: ["a", "A", "february"], speak: "February", explain: "FEBRUARY (Tháng 2) thiếu chữ A." },
      { q: "Điền chữ cái còn thiếu: M A L A Y _ I A (Nước Ma-lai-xi-a)", answer: "S", accept: ["s", "S", "malaysia"], speak: "Malaysia", explain: "MALAYSIA thiếu chữ S." },
      { q: "Điền từ còn thiếu: 'I go to school ___ bus.' (bằng xe buýt)", answer: "by", accept: ["by"], speak: "I go to school by bus", explain: "by + phương tiện giao thông (by bus, by bike)." },
      { q: "Điền chữ cái còn thiếu: S U P E R M A R _ E T (Siêu thị)", answer: "K", accept: ["k", "K", "supermarket"], speak: "Supermarket", explain: "SUPERMARKET thiếu chữ K." },
      { q: "Điền 'was' hoặc 'were': 'She ___ at the zoo last Sunday.'", answer: "was", accept: ["was"], speak: "She was at the zoo last Sunday", explain: "Với chủ ngữ 'She' ở thì quá khứ đơn, dùng 'was'." },
      { q: "Điền chữ cái còn thiếu: O C T _ B E R (Tháng 10)", answer: "O", accept: ["o", "O", "october"], speak: "October", explain: "OCTOBER thiếu chữ O." },
      { q: "Điền từ còn thiếu: 'What ___ is your favourite subject?' — 'English.'", answer: "subject", accept: ["subject"], speak: "What is your favourite subject?", explain: "Subject = Môn học." }
    ],
    quiz: [
      { q: "'Where are you from?' — 'I'm from ___.'", options: ["Vietnamese", "England", "English", "American"], correct: 1, explain: "Sau 'from' là tên quốc gia (England), không dùng quốc tịch." },
      { q: "Tháng 9 trong Tiếng Anh là:", options: ["August", "September", "October", "November"], correct: 1, speak: "September", explain: "September = Tháng 9." },
      { q: "'What time do you go to school?' — '___'", options: ["At 7 a.m.", "On Monday.", "In June.", "By bus."], correct: 0, speak: "At 7 a.m.", explain: "Hỏi giờ (What time) dùng giới từ 'At' + giờ." },
      { q: "Chọn từ khác loại (Odd one out):", options: ["Bakery", "Pharmacy", "Supermarket", "Swimming"], correct: 3, speak: "Swimming", explain: "Bakery, Pharmacy, Supermarket là địa điểm; Swimming là hoạt động." },
      { q: "'What did you do yesterday?' — 'I ___ badminton.'", options: ["play", "plays", "played", "playing"], correct: 2, speak: "I played badminton", explain: "Hỏi về ngày hôm qua (yesterday) dùng động từ quá khứ 'played'." },
      { q: "'Can you ride a bike?' — 'Yes, I ___.'", options: ["can", "can't", "do", "am"], correct: 0, speak: "Yes, I can", explain: "Câu hỏi với 'Can you...' trả lời là 'Yes, I can.' hoặc 'No, I can't.'" },
      { q: "Quốc tịch của người nước Nhật Bản là:", options: ["Japan", "Japanese", "China", "Chinese"], correct: 1, speak: "Japanese", explain: "Japan (Nhật Bản) → Japanese (người Nhật / tiếng Nhật)." },
      { q: "'Why do you want to go to the bookshop?' — 'Because I want to ___.'", options: ["buy some books", "see the animals", "buy some bread", "swim"], correct: 0, speak: "Because I want to buy some books", explain: "Đến hiệu sách (bookshop) để mua sách (buy some books)." },
      { q: "7 giờ 30 phút trong Tiếng Anh là:", options: ["Seven o'clock", "Seven thirty", "Seven thirteen", "Thirty seven"], correct: 1, speak: "Seven thirty", explain: "Seven thirty = 7:30." },
      { q: "'My birthday is ___ April.'", options: ["on", "at", "in", "to"], correct: 2, speak: "My birthday is in April", explain: "Trước tháng (April) dùng giới từ 'in'." },
      { q: "Từ nào chỉ hiệu thuốc?", options: ["Bakery", "Pharmacy", "Sweet shop", "Cinema"], correct: 1, speak: "Pharmacy", explain: "Pharmacy = Hiệu thuốc." },
      { q: "'What does she look like?' — 'She is ___.'", options: ["tall and slim", "friendly", "a teacher", "from Hanoi"], correct: 0, speak: "She is tall and slim", explain: "'What does she look like?' hỏi ngoại hình → tall and slim." }
    ],
    truefalse: [
      { q: "'Japanese' là quốc tịch của người Nhật Bản.", isTrue: true, speak: "Japanese", explain: "Đúng." },
      { q: "'December' là tháng 10.", isTrue: false, speak: "December", explain: "'December' là tháng 12 (tháng 10 là October)." },
      { q: "'Where were you yesterday?' dùng 'were' vì chủ ngữ là 'you'.", isTrue: true, speak: "Where were you yesterday?", explain: "Đúng." },
      { q: "Trước các tháng trong năm, ta dùng giới từ 'at'.", isTrue: false, explain: "Trước tháng ta dùng 'in' (ví dụ: in May)." },
      { q: "'Get up' nghĩa là thức dậy.", isTrue: true, speak: "Get up", explain: "Đúng." },
      { q: "'Cinema' là rạp chiếu phim.", isTrue: true, speak: "Cinema", explain: "Đúng." },
      { q: "'A bird can't fly.' là câu đúng sự thật.", isTrue: false, explain: "Chim có thể bay (A bird can fly)." },
      { q: "'Have dinner' nghĩa là ăn tối.", isTrue: true, speak: "Have dinner", explain: "Đúng." }
    ]
  },

  5: {
    matching: [
      { left: "go → (quá khứ)", right: "went" },
      { left: "see → (quá khứ)", right: "saw" },
      { left: "eat → (quá khứ)", right: "ate" },
      { left: "Headache", right: "Đau đầu" },
      { left: "Turn left", right: "Rẽ trái" },
      { left: "Tomorrow", right: "Ngày mai" },
      { left: "take → (quá khứ)", right: "took" },
      { left: "sing → (quá khứ)", right: "sang" },
      { left: "Toothache", right: "Đau răng" },
      { left: "Turn right", right: "Rẽ phải" },
      { left: "Autumn", right: "Mùa thu" },
      { left: "Architect", right: "Kiến trúc sư" }
    ],
    sorting: [
      {
        prompt: "Sắp xếp các từ sau thành câu hỏi thì tương lai (IOE):",
        items: [
          { label: "What", value: 1 },
          { label: "will", value: 2 },
          { label: "you", value: 3 },
          { label: "do", value: 4 },
          { label: "tomorrow?", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
        items: [
          { label: "Ha Noi", value: 1 },
          { label: "is", value: 2 },
          { label: "bigger", value: 3 },
          { label: "than", value: 4 },
          { label: "Hue.", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu hỏi thăm sức khỏe:",
        items: [
          { label: "What's", value: 1 },
          { label: "the", value: 2 },
          { label: "matter", value: 3 },
          { label: "with", value: 4 },
          { label: "you?", value: 5 }
        ]
      },
      {
        prompt: "Sắp xếp các từ sau thành câu hỏi nghề nghiệp tương lai:",
        items: [
          { label: "What", value: 1 },
          { label: "would", value: 2 },
          { label: "you", value: 3 },
          { label: "like", value: 4 },
          { label: "to be?", value: 5 }
        ]
      }
    ],
    fillblank: [
      { q: "Điền dạng quá khứ của 'go': 'Last summer, we ___ to Da Nang.'", answer: "went", accept: ["went"], speak: "Last summer, we went to Da Nang", explain: "Quá khứ bất quy tắc của 'go' là 'went'." },
      { q: "Điền từ còn thiếu: 'What's the ___ with you?' — 'I have a fever.'", answer: "matter", accept: ["matter"], speak: "What's the matter with you?", explain: "What's the matter with you? = Bạn bị làm sao thế?" },
      { q: "Điền từ so sánh hơn của 'tall': 'Nam is ___ than Minh.'", answer: "taller", accept: ["taller"], speak: "Nam is taller than Minh", explain: "Tính từ ngắn 'tall' thêm '-er' thành 'taller'." },
      { q: "Điền chữ cái còn thiếu: T O O T H _ C H E (Đau răng)", answer: "A", accept: ["a", "A", "toothache"], speak: "Toothache", explain: "TOOTHACHE thiếu chữ A." },
      { q: "Điền từ còn thiếu: 'I think I ___ visit Ha Long Bay next week.' (will / did)", answer: "will", accept: ["will"], speak: "I think I will visit Ha Long Bay next week", explain: "'next week' (tuần tới) dùng thì tương lai với 'will'." },
      { q: "Điền từ còn thiếu: 'Go straight ___.' (Đi thẳng về phía trước)", answer: "ahead", accept: ["ahead"], speak: "Go straight ahead", explain: "Go straight ahead = Đi thẳng về phía trước." },
      { q: "Điền dạng quá khứ của 'see': 'I ___ some lions at the zoo.'", answer: "saw", accept: ["saw"], speak: "I saw some lions at the zoo", explain: "Quá khứ của 'see' là 'saw'." },
      { q: "Điền chữ cái còn thiếu: S T O M A C H _ C H E (Đau bụng)", answer: "A", accept: ["a", "A", "stomachache"], speak: "Stomachache", explain: "STOMACHACHE thiếu chữ A." },
      { q: "Điền từ còn thiếu: 'How ___ do you have English?' — 'Four times a week.'", answer: "often", accept: ["often"], speak: "How often do you have English?", explain: "How often = Bao lâu một lần (hỏi tần suất)." },
      { q: "Điền dạng quá khứ của 'eat': 'We ___ nice food at the party.'", answer: "ate", accept: ["ate"], speak: "We ate nice food at the party", explain: "Quá khứ của 'eat' là 'ate'." },
      { q: "Điền từ còn thiếu: 'Don't ___ too fast on your bike!' (đạp xe quá nhanh - ride / play)", answer: "ride", accept: ["ride"], explain: "ride a bike = đi/đạp xe đạp." },
      { q: "Điền từ còn thiếu: 'Ho Chi Minh City is ___ noisy than Da Lat.' (more / most)", answer: "more", accept: ["more"], speak: "Ho Chi Minh City is more noisy than Da Lat", explain: "So sánh hơn với 'than' dùng 'more' (hoặc noisier)." }
    ],
    quiz: [
      { q: "Quá khứ của động từ 'have' là:", options: ["haved", "has", "had", "having"], correct: 2, speak: "had", explain: "have → had (động từ bất quy tắc)." },
      { q: "'How can I get to the post office?' — '___'", options: ["It's next to the bank.", "I go by car.", "Yes, I can.", "At 8 o'clock."], correct: 0, speak: "It's next to the bank", explain: "Hỏi đường đến bưu điện thì trả lời vị trí hoặc chỉ đường." },
      { q: "Chọn câu so sánh hơn ĐÚNG với tính từ dài 'interesting':", options: ["This book is interestinger than that one.", "This book is more interesting than that one.", "This book is most interesting than that one.", "This book is interesting than that one."], correct: 1, speak: "This book is more interesting than that one", explain: "Tính từ dài dùng 'more + tính từ + than'." },
      { q: "'Why shouldn't I play with matches?' — 'Because you may get a ___.'", options: ["burn", "cut", "cold", "toothache"], correct: 0, speak: "Because you may get a burn", explain: "Chơi với diêm có thể bị bỏng (get a burn)." },
      { q: "Mùa thu trong Tiếng Anh (Anh - Anh / phổ biến ở SGK) là:", options: ["Spring", "Summer", "Autumn", "Winter"], correct: 2, speak: "Autumn", explain: "Spring (Xuân), Summer (Hạ), Autumn (Thu), Winter (Đông)." },
      { q: "'What would you like to be in the future?' — 'I'd like to be ___ architect.'", options: ["a", "an", "the", "two"], correct: 1, speak: "I'd like to be an architect", explain: "'architect' bắt đầu bằng nguyên âm /ɑː/ nên dùng mạo từ 'an'." },
      { q: "'You have a toothache. You should ___.'", options: ["eat lots of sweets", "go to the dentist", "drink cold water", "play with a knife"], correct: 1, speak: "go to the dentist", explain: "Đau răng thì nên đi gặp nha sĩ (go to the dentist)." },
      { q: "'What will the weather be like tomorrow?' — 'It ___ be cold and windy.'", options: ["is", "was", "will", "did"], correct: 2, speak: "It will be cold and windy", explain: "Hỏi về ngày mai (tomorrow) dùng 'will'." },
      { q: "Từ nào chỉ phương tiện giao thông đường hàng không?", options: ["Coach", "Train", "Plane", "Ferry"], correct: 2, speak: "Plane", explain: "Plane = Máy bay." },
      { q: "'How did you get to Phu Quoc Island?' — 'I went by ___.'", options: ["plane", "foot", "walk", "swim"], correct: 0, speak: "I went by plane", explain: "by plane = bằng máy bay (đi bộ là 'on foot')." },
      { q: "'Which place would you like to visit, Ha Long Bay or Nha Trang?' — '___'", options: ["Yes, I would.", "I'd like to visit Ha Long Bay.", "I went there last year.", "By train."], correct: 1, speak: "I'd like to visit Ha Long Bay", explain: "Câu hỏi lựa chọn (or) trả lời bằng một trong hai lựa chọn." },
      { q: "Quá khứ của động từ 'buy' là:", options: ["buyed", "bought", "brought", "buys"], correct: 1, speak: "bought", explain: "buy → bought." }
    ],
    truefalse: [
      { q: "Quá khứ của 'go' là 'went'.", isTrue: true, speak: "went", explain: "Đúng." },
      { q: "'More bigger' là cách viết so sánh hơn đúng.", isTrue: false, explain: "Chỉ dùng 'bigger', không dùng 'more bigger'." },
      { q: "'Headache' nghĩa là đau đầu.", isTrue: true, speak: "Headache", explain: "Đúng." },
      { q: "'Tomorrow' dùng với thì quá khứ đơn.", isTrue: false, explain: "'Tomorrow' (ngày mai) dùng với thì tương lai (will)." },
      { q: "'Turn left' nghĩa là rẽ trái.", isTrue: true, speak: "Turn left", explain: "Đúng." },
      { q: "'I'd like to be a pilot.' nghĩa là Tôi muốn trở thành phi công.", isTrue: true, speak: "I'd like to be a pilot", explain: "Đúng." },
      { q: "Quá khứ của 'eat' là 'eated'.", isTrue: false, explain: "Quá khứ của 'eat' là 'ate'." },
      { q: "'Spring, Summer, Autumn, Winter' là 4 mùa trong năm.", isTrue: true, speak: "Spring, Summer, Autumn, Winter", explain: "Đúng." }
    ]
  }
};
