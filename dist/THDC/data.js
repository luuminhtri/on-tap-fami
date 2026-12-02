window.COURSE_CODE="THDC";
window.CHAPTERS=[
  {
    "number": 5,
    "title": "Biến và biểu thức",
    "questions": [
      {
        "id": "py5-1",
        "type": "single",
        "text": "print(7 // 2 + 7 % 2) in ra gì?",
        "options": [
          {
            "id": "0",
            "text": "3"
          },
          {
            "id": "1",
            "text": "3.5"
          },
          {
            "id": "2",
            "text": "4"
          },
          {
            "id": "3",
            "text": "5"
          }
        ],
        "answers": [
          "2"
        ],
        "explanation": "Chia 7 cho 2 được thương nguyên 3 và dư 1 vì 7 = 2 × 3 + 1. Toán tử // lấy thương 3, còn % lấy dư 1. Hai phép chia được tính trước phép cộng nên kết quả là 3 + 1 = 4.",
        "plain": true,
        "modelAnswer": "4"
      },
      {
        "id": "py5-2",
        "type": "single",
        "text": "Khi nhập 12, kiểu của input() là gì?",
        "options": [
          {
            "id": "0",
            "text": "str"
          },
          {
            "id": "1",
            "text": "int"
          },
          {
            "id": "2",
            "text": "bool"
          },
          {
            "id": "3",
            "text": "float"
          }
        ],
        "answers": [
          "0"
        ],
        "explanation": "Khi bạn gõ 12 rồi nhấn Enter, input() đọc hai ký tự '1' và '2' thành chuỗi '12'. Nội dung trông giống số nhưng kiểu vẫn là str. Muốn cộng số học, bạn phải đổi kiểu, chẳng hạn int('12') + 1 được 13.",
        "plain": true,
        "modelAnswer": "str"
      },
      {
        "id": "py5-3",
        "type": "single",
        "text": "print(\"2\" * 3) in ra gì?",
        "options": [
          {
            "id": "0",
            "text": "8"
          },
          {
            "id": "1",
            "text": "TypeError"
          },
          {
            "id": "2",
            "text": "6"
          },
          {
            "id": "3",
            "text": "222"
          }
        ],
        "answers": [
          "3"
        ],
        "explanation": "Dấu nháy quanh \"2\" cho biết đây là chuỗi. Nhân chuỗi với số nguyên 3 tạo ba bản sao nối tiếp nhau, tức '2' + '2' + '2'. print hiển thị 222, không in dấu nháy.",
        "plain": true,
        "modelAnswer": "222"
      },
      {
        "id": "py5-4",
        "type": "single",
        "text": "Giá trị của 2 ** 3 ** 2 là bao nhiêu?",
        "options": [
          {
            "id": "0",
            "text": "512"
          },
          {
            "id": "1",
            "text": "64"
          },
          {
            "id": "2",
            "text": "256"
          },
          {
            "id": "3",
            "text": "36"
          }
        ],
        "answers": [
          "0"
        ],
        "explanation": "Phép lũy thừa ** kết hợp từ phải sang trái. Tính 3 ** 2 được 9, sau đó 2 ** 9 được 512. Kết quả 64 tương ứng với cách đặt ngoặc khác là (2 ** 3) ** 2.",
        "plain": true,
        "modelAnswer": "512"
      },
      {
        "id": "py5-5",
        "text": "print(-7 // 3) in gì?",
        "options": [
          {
            "id": "0",
            "text": "2"
          },
          {
            "id": "1",
            "text": "3"
          },
          {
            "id": "2",
            "text": "−2"
          },
          {
            "id": "3",
            "text": "−3"
          }
        ],
        "answers": [
          "3"
        ],
        "type": "single",
        "explanation": "Chia thông thường cho kết quả khoảng -2.333. Phép // lấy số nguyên theo hướng âm vô cùng. Số nguyên lớn nhất không vượt quá -2.333 là -3.",
        "plain": true,
        "modelAnswer": "−3"
      },
      {
        "id": "py5-6",
        "text": "Giá trị của 17 % 5 * 2 là bao nhiêu?",
        "options": [
          {
            "id": "0",
            "text": "7"
          },
          {
            "id": "1",
            "text": "2"
          },
          {
            "id": "2",
            "text": "4"
          },
          {
            "id": "3",
            "text": "17"
          }
        ],
        "answers": [
          "2"
        ],
        "type": "single",
        "explanation": "% và * cùng mức ưu tiên nên tính từ trái qua phải. Vì 17 = 5 × 3 + 2 nên 17 % 5 bằng 2. Nhân 2 với 2 được 4.",
        "plain": true,
        "modelAnswer": "4"
      },
      {
        "id": "py5-7",
        "text": "print(int(\"04\") + 2) in gì?",
        "options": [
          {
            "id": "0",
            "text": "TypeError"
          },
          {
            "id": "1",
            "text": "42"
          },
          {
            "id": "2",
            "text": "6"
          },
          {
            "id": "3",
            "text": "042"
          }
        ],
        "answers": [
          "2"
        ],
        "type": "single",
        "explanation": "Chuỗi \"04\" gồm hai ký tự. int đọc giá trị thập phân của chuỗi thành số 4. Lúc này hai toán hạng đều là số nguyên nên phép cộng cho 6.",
        "plain": true,
        "modelAnswer": "6"
      },
      {
        "id": "py5-8",
        "text": "x = 3\ny = x\nx += 2\nprint(y) in gì?",
        "options": [
          {
            "id": "0",
            "text": "8"
          },
          {
            "id": "1",
            "text": "2"
          },
          {
            "id": "2",
            "text": "3"
          },
          {
            "id": "3",
            "text": "5"
          }
        ],
        "answers": [
          "2"
        ],
        "type": "single",
        "explanation": "Khi gán y = x, y nhận giá trị nguyên 3. Dòng x += 2 tính 3 + 2 rồi gán lại x thành 5. Tên y vẫn gắn với giá trị 3 ban đầu.",
        "plain": true,
        "modelAnswer": "3"
      }
    ]
  },
  {
    "number": 6,
    "title": "Luồng điều khiển",
    "questions": [
      {
        "id": "py6-1",
        "type": "single",
        "text": "list(range(5, 0, -2)) có giá trị nào?",
        "options": [
          {
            "id": "0",
            "text": "[5, 3, 1, 0]"
          },
          {
            "id": "1",
            "text": "[]"
          },
          {
            "id": "2",
            "text": "[3, 1]"
          },
          {
            "id": "3",
            "text": "[5, 3, 1]"
          }
        ],
        "answers": [
          "3"
        ],
        "explanation": "range bắt đầu ở 5 và mỗi bước giảm 2. Các giá trị lần lượt là 5, 3, 1. Bước tiếp theo cho -1, đã vượt cận dừng 0 nên danh sách kết thúc ở 1.",
        "plain": true,
        "modelAnswer": "[5, 3, 1]"
      },
      {
        "id": "py6-2",
        "type": "single",
        "text": "Trong vòng lặp, continue làm gì?",
        "options": [
          {
            "id": "0",
            "text": "Chuyển sang lượt lặp kế tiếp"
          },
          {
            "id": "1",
            "text": "Chạy lại chương trình"
          },
          {
            "id": "2",
            "text": "Thoát hàm"
          },
          {
            "id": "3",
            "text": "Thoát vòng lặp"
          }
        ],
        "answers": [
          "0"
        ],
        "explanation": "Khi gặp continue, Python bỏ qua các lệnh còn lại trong lượt hiện tại. Với for, nó lấy phần tử tiếp theo; với while, nó kiểm tra lại điều kiện. break mới là lệnh thoát hẳn vòng lặp.",
        "plain": true,
        "modelAnswer": "Chuyển sang lượt lặp kế tiếp"
      },
      {
        "id": "py6-3",
        "type": "single",
        "text": "s = 0\nfor i in range(4):\n    if i == 2: break\n    s += i\nprint(s) in ra gì?",
        "options": [
          {
            "id": "0",
            "text": "1"
          },
          {
            "id": "1",
            "text": "2"
          },
          {
            "id": "2",
            "text": "6"
          },
          {
            "id": "3",
            "text": "3"
          }
        ],
        "answers": [
          "0"
        ],
        "explanation": "Ban đầu s = 0. Với i = 0 rồi i = 1, lệnh cộng lần lượt đưa s lên 0 rồi 1. Khi i = 2, break chạy trước dòng cộng, nên s vẫn là 1 khi print chạy.",
        "plain": true,
        "modelAnswer": "1"
      },
      {
        "id": "py6-4",
        "type": "single",
        "text": "Giá trị của not (3 < 2) and 4 == 4 là gì?",
        "options": [
          {
            "id": "0",
            "text": "False"
          },
          {
            "id": "1",
            "text": "True"
          },
          {
            "id": "2",
            "text": "4"
          },
          {
            "id": "3",
            "text": "None"
          }
        ],
        "answers": [
          "1"
        ],
        "explanation": "Trong ngoặc, 3 < 2 là False. not đảo False thành True, còn 4 == 4 cũng là True. Phép and giữa hai giá trị True cho True.",
        "plain": true,
        "modelAnswer": "True"
      },
      {
        "id": "py6-5",
        "text": "x = 1\nwhile x < 6:\n    x *= 2\nprint(x) in gì?",
        "options": [
          {
            "id": "0",
            "text": "4"
          },
          {
            "id": "1",
            "text": "6"
          },
          {
            "id": "2",
            "text": "2"
          },
          {
            "id": "3",
            "text": "8"
          }
        ],
        "answers": [
          "3"
        ],
        "type": "single",
        "explanation": "Kiểm tra trước mỗi lượt: 1 < 6 nên x thành 2; 2 < 6 nên thành 4; 4 < 6 nên thành 8. Lần kiểm tra tiếp theo sai và print ở ngoài vòng lặp in 8.",
        "plain": true,
        "modelAnswer": "8"
      },
      {
        "id": "py6-6",
        "text": "x = 6\nif x > 3:\n    print(1)\nelif x > 5:\n    print(2)\nChương trình in gì?",
        "options": [
          {
            "id": "0",
            "text": "Chỉ 1"
          },
          {
            "id": "1",
            "text": "Chỉ 2"
          },
          {
            "id": "2",
            "text": "1 rồi 2"
          },
          {
            "id": "3",
            "text": "Không in gì"
          }
        ],
        "answers": [
          "0"
        ],
        "type": "single",
        "explanation": "Điều kiện x > 3 đúng nên nhánh đầu in 1. Trong cùng một chuỗi if/elif, Python dừng xét các nhánh sau khi đã chọn một nhánh. Vì vậy x > 5 dù đúng cũng không được xét.",
        "plain": true,
        "modelAnswer": "Chỉ 1"
      },
      {
        "id": "py6-7",
        "text": "sum(range(2, 8, 2)) bằng bao nhiêu?",
        "options": [
          {
            "id": "0",
            "text": "14"
          },
          {
            "id": "1",
            "text": "12"
          },
          {
            "id": "2",
            "text": "10"
          },
          {
            "id": "3",
            "text": "20"
          }
        ],
        "answers": [
          "1"
        ],
        "type": "single",
        "explanation": "Dãy bắt đầu ở 2, tăng 2 sau mỗi bước và dừng trước 8. Ba phần tử là 2, 4 và 6. sum cộng chúng thành 12.",
        "plain": true,
        "modelAnswer": "12"
      },
      {
        "id": "py6-8",
        "text": "Với hai vòng for lồng nhau, vòng ngoài chạy 3 lượt, vòng trong chạy đủ 2 lượt mỗi lần. Lệnh print trong thân vòng trong chạy mấy lần?",
        "options": [
          {
            "id": "0",
            "text": "3"
          },
          {
            "id": "1",
            "text": "5"
          },
          {
            "id": "2",
            "text": "2"
          },
          {
            "id": "3",
            "text": "6"
          }
        ],
        "answers": [
          "3"
        ],
        "type": "single",
        "explanation": "Lượt ngoài thứ nhất tạo hai lần in. Lượt thứ hai và thứ ba cũng tạo hai lần mỗi lượt. Cộng lại 2 + 2 + 2 = 6 lần.",
        "plain": true,
        "modelAnswer": "6"
      }
    ]
  },
  {
    "number": 7,
    "title": "Hàm",
    "questions": [
      {
        "id": "py7-1",
        "type": "single",
        "text": "Hàm chạy hết thân hàm mà không gặp return sẽ trả về gì?",
        "options": [
          {
            "id": "0",
            "text": "Chuỗi rỗng"
          },
          {
            "id": "1",
            "text": "0"
          },
          {
            "id": "2",
            "text": "False"
          },
          {
            "id": "3",
            "text": "None"
          }
        ],
        "answers": [
          "3"
        ],
        "explanation": "Gọi hàm và nhận kết quả là hai việc khác nhau. Nếu luồng chạy tới cuối thân hàm, Python tự trả về None. Kể cả khi hàm đã print(0), số 0 chỉ được in ra màn hình.",
        "plain": true,
        "modelAnswer": "None"
      },
      {
        "id": "py7-2",
        "type": "single",
        "text": "def f(x, y=2):\n    return x * y\nprint(f(3) + f(2, 3)) in ra gì?",
        "options": [
          {
            "id": "0",
            "text": "18"
          },
          {
            "id": "1",
            "text": "12"
          },
          {
            "id": "2",
            "text": "10"
          },
          {
            "id": "3",
            "text": "8"
          }
        ],
        "answers": [
          "1"
        ],
        "explanation": "f(3) dùng y mặc định bằng 2 nên trả về 6. Với f(2, 3), đối số thứ hai thay giá trị mặc định nên kết quả là 2 × 3 = 6. Tổng hai giá trị trả về là 12.",
        "plain": true,
        "modelAnswer": "12"
      },
      {
        "id": "py7-3",
        "type": "single",
        "text": "Trong def f(*args), args có kiểu gì?",
        "options": [
          {
            "id": "0",
            "text": "tuple"
          },
          {
            "id": "1",
            "text": "set"
          },
          {
            "id": "2",
            "text": "dict"
          },
          {
            "id": "3",
            "text": "list"
          }
        ],
        "answers": [
          "0"
        ],
        "explanation": "Dấu * trong danh sách tham số gom các đối số vị trí còn lại thành một tuple. Ví dụ f(4, 7) làm args bằng (4, 7). Khi gọi f() thì args là tuple rỗng ().",
        "plain": true,
        "modelAnswer": "tuple"
      },
      {
        "id": "py7-4",
        "type": "single",
        "text": "def f(n):\n    if n == 0: return 0\n    return n + f(n-1)\nf(3) trả về gì?",
        "options": [
          {
            "id": "0",
            "text": "9"
          },
          {
            "id": "1",
            "text": "3"
          },
          {
            "id": "2",
            "text": "0"
          },
          {
            "id": "3",
            "text": "6"
          }
        ],
        "answers": [
          "3"
        ],
        "explanation": "Lời gọi f(3) chờ kết quả của 3 + f(2), rồi f(2) chờ 2 + f(1). Tại f(0), điều kiện dừng trả về 0. Tính ngược lên được f(1) = 1, f(2) = 3, f(3) = 6.",
        "plain": true,
        "modelAnswer": "6"
      },
      {
        "id": "py7-5",
        "text": "list(map(lambda x: x + 1, [2, 4])) bằng gì?",
        "options": [
          {
            "id": "0",
            "text": "[2, 4]"
          },
          {
            "id": "1",
            "text": "[1, 2, 4]"
          },
          {
            "id": "2",
            "text": "[3, 5]"
          },
          {
            "id": "3",
            "text": "[6]"
          }
        ],
        "answers": [
          "2"
        ],
        "type": "single",
        "explanation": "map áp dụng cùng một hàm cho từng phần tử. Hàm lambda biến 2 thành 3, rồi biến 4 thành 5. list thu các kết quả theo thứ tự ban đầu.",
        "plain": true,
        "modelAnswer": "[3, 5]"
      },
      {
        "id": "py7-6",
        "text": "def f(a, **kw):\n    return kw[\"b\"] - a\nf(2, b=5) trả về gì?",
        "options": [
          {
            "id": "0",
            "text": "3"
          },
          {
            "id": "1",
            "text": "KeyError"
          },
          {
            "id": "2",
            "text": "−3"
          },
          {
            "id": "3",
            "text": "7"
          }
        ],
        "answers": [
          "0"
        ],
        "type": "single",
        "explanation": "Đối số 2 gắn với a. Từ khóa b chưa có tham số riêng nên được gom vào từ điển kw dưới dạng {'b': 5}. Truy cập kw['b'] lấy 5, rồi trừ 2 được 3.",
        "plain": true,
        "modelAnswer": "3"
      },
      {
        "id": "py7-7",
        "text": "x = 8\ndef f():\n    x = 2\n    return x\nprint(f(), x) in gì?",
        "options": [
          {
            "id": "0",
            "text": "8 2"
          },
          {
            "id": "1",
            "text": "8 8"
          },
          {
            "id": "2",
            "text": "2 8"
          },
          {
            "id": "3",
            "text": "2 2"
          }
        ],
        "answers": [
          "2"
        ],
        "type": "single",
        "explanation": "Phép gán trong f tạo biến cục bộ x có giá trị 2. return đưa 2 về cho print. Đối số thứ hai của print lấy biến x bên ngoài, vẫn bằng 8.",
        "plain": true,
        "modelAnswer": "2 8"
      },
      {
        "id": "py7-8",
        "text": "list(filter(lambda n: n % 2, [0, 1, 2, 3])) bằng gì?",
        "options": [
          {
            "id": "0",
            "text": "[0, 2]"
          },
          {
            "id": "1",
            "text": "[1, 3]"
          },
          {
            "id": "2",
            "text": "[0, 1, 0, 1]"
          },
          {
            "id": "3",
            "text": "[2, 3]"
          }
        ],
        "answers": [
          "1"
        ],
        "type": "single",
        "explanation": "Lấy dư cho 2 lần lượt được 0, 1, 0, 1. filter giữ phần tử gốc khi kết quả kiểm tra có giá trị đúng; 0 là sai và 1 là đúng. Hai phần tử được giữ là 1 và 3.",
        "plain": true,
        "modelAnswer": "[1, 3]"
      }
    ]
  },
  {
    "number": 8,
    "title": "Chuỗi ký tự",
    "questions": [
      {
        "id": "py8-1",
        "type": "single",
        "text": "Giá trị của \"Python\"[1:5:2] là gì?",
        "options": [
          {
            "id": "0",
            "text": "yt"
          },
          {
            "id": "1",
            "text": "yo"
          },
          {
            "id": "2",
            "text": "tho"
          },
          {
            "id": "3",
            "text": "yh"
          }
        ],
        "answers": [
          "3"
        ],
        "explanation": "Đánh số P, y, t, h, o, n lần lượt từ 0 đến 5. Slice bắt đầu ở chỉ số 1, bước 2 nên lấy chỉ số 1 và 3. Cận 5 bị loại, do đó chỉ còn y và h.",
        "plain": true,
        "modelAnswer": "yh"
      },
      {
        "id": "py8-2",
        "type": "single",
        "text": "Giá trị của \"banana\".find(\"z\") là gì?",
        "options": [
          {
            "id": "0",
            "text": "0"
          },
          {
            "id": "1",
            "text": "6"
          },
          {
            "id": "2",
            "text": "None"
          },
          {
            "id": "3",
            "text": "-1"
          }
        ],
        "answers": [
          "3"
        ],
        "explanation": "find tìm vị trí xuất hiện đầu tiên của chuỗi con. Trong banana không có ký tự z, nên phương thức trả về -1. Giá trị 0 sẽ có nghĩa là tìm thấy ngay đầu chuỗi.",
        "plain": true,
        "modelAnswer": "-1"
      },
      {
        "id": "py8-3",
        "type": "single",
        "text": "Giá trị của \"tin hoc\".split() là gì?",
        "options": [
          {
            "id": "0",
            "text": "['tin hoc']"
          },
          {
            "id": "1",
            "text": "2"
          },
          {
            "id": "2",
            "text": "'tinhoc'"
          },
          {
            "id": "3",
            "text": "['tin', 'hoc']"
          }
        ],
        "answers": [
          "3"
        ],
        "explanation": "split() không truyền đối số sẽ tách tại các cụm khoảng trắng. Hai phần thu được là 'tin' và 'hoc'. Hàm trả một list gồm hai chuỗi và loại bỏ khoảng trắng phân cách.",
        "plain": true,
        "modelAnswer": "['tin', 'hoc']"
      },
      {
        "id": "py8-4",
        "type": "single",
        "text": "Sau s = \"abc\", lệnh s[0] = \"A\" gây ra điều gì?",
        "options": [
          {
            "id": "0",
            "text": "TypeError"
          },
          {
            "id": "1",
            "text": "s thành \"Abc\""
          },
          {
            "id": "2",
            "text": "IndexError"
          },
          {
            "id": "3",
            "text": "s thành \"Aabc\""
          }
        ],
        "answers": [
          "0"
        ],
        "explanation": "s[0] đọc được ký tự 'a' vì chỉ số 0 hợp lệ. Nhưng chuỗi là kiểu bất biến, nên thao tác gán vào vị trí đó gây TypeError. Muốn có 'Abc', có thể tạo chuỗi mới bằng 'A' + s[1:].",
        "plain": true,
        "modelAnswer": "TypeError"
      },
      {
        "id": "py8-5",
        "text": "\"abcdef\"[-4:-1] cho chuỗi nào?",
        "options": [
          {
            "id": "0",
            "text": "bcd"
          },
          {
            "id": "1",
            "text": "cdef"
          },
          {
            "id": "2",
            "text": "def"
          },
          {
            "id": "3",
            "text": "cde"
          }
        ],
        "answers": [
          "3"
        ],
        "type": "single",
        "explanation": "Chuỗi dài 6 nên chỉ số -4 tương ứng 2, còn -1 tương ứng 5. Lấy từ chỉ số 2 đến trước 5 tức c, d, e. Ký tự f ở chỉ số 5 bị loại.",
        "plain": true,
        "modelAnswer": "cde"
      },
      {
        "id": "py8-6",
        "text": "\"ababa\".replace(\"ab\", \"X\", 1) cho chuỗi nào?",
        "options": [
          {
            "id": "0",
            "text": "Xba"
          },
          {
            "id": "1",
            "text": "abaX"
          },
          {
            "id": "2",
            "text": "Xaba"
          },
          {
            "id": "3",
            "text": "XXa"
          }
        ],
        "answers": [
          "2"
        ],
        "type": "single",
        "explanation": "Đối số cuối bằng 1 giới hạn số lần thay. Cặp ab đầu chuỗi đổi thành X; ba ký tự còn lại là aba. Ghép hai phần thành Xaba.",
        "plain": true,
        "modelAnswer": "Xaba"
      },
      {
        "id": "py8-7",
        "text": "len(\"a  b\") bằng bao nhiêu nếu giữa a và b có hai dấu cách?",
        "options": [
          {
            "id": "0",
            "text": "2"
          },
          {
            "id": "1",
            "text": "3"
          },
          {
            "id": "2",
            "text": "4"
          },
          {
            "id": "3",
            "text": "5"
          }
        ],
        "answers": [
          "2"
        ],
        "type": "single",
        "explanation": "len đếm tất cả ký tự, kể cả khoảng trắng. Đọc theo thứ tự có a, dấu cách, dấu cách, b. Tổng cộng là 4.",
        "plain": true,
        "modelAnswer": "4"
      },
      {
        "id": "py8-8",
        "text": "f\"{3.14159:.2f}\" cho chuỗi nào?",
        "options": [
          {
            "id": "0",
            "text": "'3.14159'"
          },
          {
            "id": "1",
            "text": "'3.14'"
          },
          {
            "id": "2",
            "text": "'03'"
          },
          {
            "id": "3",
            "text": "'3.15'"
          }
        ],
        "answers": [
          "1"
        ],
        "type": "single",
        "explanation": "Ký hiệu f cuối đặc tả yêu cầu dạng thập phân cố định. .2 giữ hai chữ số sau dấu chấm. Chữ số thứ ba là 1 nên khi làm tròn, hai chữ số đầu vẫn là 14.",
        "plain": true,
        "modelAnswer": "'3.14'"
      }
    ]
  },
  {
    "number": 9,
    "title": "List và tuple",
    "questions": [
      {
        "id": "py9-1",
        "type": "single",
        "text": "Biểu thức nào tạo tuple có đúng một phần tử?",
        "options": [
          {
            "id": "0",
            "text": "(5,)"
          },
          {
            "id": "1",
            "text": "[5]"
          },
          {
            "id": "2",
            "text": "(5)"
          },
          {
            "id": "3",
            "text": "tuple(5)"
          }
        ],
        "answers": [
          "0"
        ],
        "explanation": "Dấu phẩy sau 5 tạo tuple một phần tử. Nếu chỉ viết (5), cặp ngoặc dùng để nhóm biểu thức nên kết quả vẫn là số nguyên 5. Còn [5] là list.",
        "plain": true,
        "modelAnswer": "(5,)"
      },
      {
        "id": "py9-2",
        "type": "single",
        "text": "a = [1, 2]\nb = a\nb.append(3)\nprint(a) in ra gì?",
        "options": [
          {
            "id": "0",
            "text": "[3]"
          },
          {
            "id": "1",
            "text": "[1, 2]"
          },
          {
            "id": "2",
            "text": "[1, 2, 3]"
          },
          {
            "id": "3",
            "text": "None"
          }
        ],
        "answers": [
          "2"
        ],
        "explanation": "Sau b = a, hai tên cùng trỏ tới một list. append thay đổi chính list đó bằng cách thêm 3 ở cuối. Vì a cũng trỏ tới list vừa thay đổi nên print(a) hiển thị [1, 2, 3].",
        "plain": true,
        "modelAnswer": "[1, 2, 3]"
      },
      {
        "id": "py9-3",
        "type": "single",
        "text": "a = [1, 2]\na.append([3, 4])\nlen(a) bằng bao nhiêu?",
        "options": [
          {
            "id": "0",
            "text": "4"
          },
          {
            "id": "1",
            "text": "5"
          },
          {
            "id": "2",
            "text": "3"
          },
          {
            "id": "3",
            "text": "2"
          }
        ],
        "answers": [
          "2"
        ],
        "explanation": "append thêm toàn bộ đối số như một phần tử. List trở thành [1, 2, [3, 4]], có ba phần tử ở lớp ngoài. Nếu dùng extend([3, 4]) mới thêm riêng từng số và tăng độ dài lên 4.",
        "plain": true,
        "modelAnswer": "3"
      },
      {
        "id": "py9-4",
        "type": "single",
        "text": "Giá trị của (4, 7, 9)[-2] là gì?",
        "options": [
          {
            "id": "0",
            "text": "7"
          },
          {
            "id": "1",
            "text": "9"
          },
          {
            "id": "2",
            "text": "4"
          },
          {
            "id": "3",
            "text": "IndexError"
          }
        ],
        "answers": [
          "0"
        ],
        "explanation": "Chỉ số âm đếm từ cuối về đầu. Với tuple (4, 7, 9), vị trí -1 chứa 9 và -2 chứa 7. Cách khác là đổi -2 thành chỉ số dương 3 - 2 = 1.",
        "plain": true,
        "modelAnswer": "7"
      },
      {
        "id": "py9-5",
        "text": "a = [3, 1, 2]\nb = a.sort()\nprint(b, a) in gì?",
        "options": [
          {
            "id": "0",
            "text": "None [1, 2, 3]"
          },
          {
            "id": "1",
            "text": "None [3, 1, 2]"
          },
          {
            "id": "2",
            "text": "[1, 2, 3] [1, 2, 3]"
          },
          {
            "id": "3",
            "text": "[1, 2, 3] [3, 1, 2]"
          }
        ],
        "answers": [
          "0"
        ],
        "type": "single",
        "explanation": "sort sắp xếp trực tiếp list nên a trở thành [1, 2, 3]. Giá trị trả về của phương thức là None và được gán cho b. print hiển thị b trước, a sau.",
        "plain": true,
        "modelAnswer": "None [1, 2, 3]"
      },
      {
        "id": "py9-6",
        "text": "a = [2, 4, 6]\nx = a.pop(1)\nprint(x, a) in gì?",
        "options": [
          {
            "id": "0",
            "text": "1 [2, 6]"
          },
          {
            "id": "1",
            "text": "4 [2, 6]"
          },
          {
            "id": "2",
            "text": "4 [2, 4, 6]"
          },
          {
            "id": "3",
            "text": "2 [4, 6]"
          }
        ],
        "answers": [
          "1"
        ],
        "type": "single",
        "explanation": "pop nhận chỉ số, ở đây chỉ số 1 ứng với phần tử thứ hai là 4. Phương thức xóa 4 khỏi list và trả chính giá trị đó. Vì vậy x bằng 4 còn a chỉ chứa 2 và 6.",
        "plain": true,
        "modelAnswer": "4 [2, 6]"
      },
      {
        "id": "py9-7",
        "text": "a = [1, 2]\nb = a[:]\nb[0] = 9\nprint(a[0]) in gì?",
        "options": [
          {
            "id": "0",
            "text": "2"
          },
          {
            "id": "1",
            "text": "9"
          },
          {
            "id": "2",
            "text": "1"
          },
          {
            "id": "3",
            "text": "IndexError"
          }
        ],
        "answers": [
          "2"
        ],
        "type": "single",
        "explanation": "Slice toàn bộ tạo một list mới. Gán b[0] chỉ thay phần tử ở list b, nên b thành [9, 2]. Phần tử đầu của a vẫn là 1.",
        "plain": true,
        "modelAnswer": "1"
      },
      {
        "id": "py9-8",
        "text": "x, y = (2, 5)\nx, y = y, x + y\nprint(x, y) in gì?",
        "options": [
          {
            "id": "0",
            "text": "5 7"
          },
          {
            "id": "1",
            "text": "7 5"
          },
          {
            "id": "2",
            "text": "5 10"
          },
          {
            "id": "3",
            "text": "2 7"
          }
        ],
        "answers": [
          "0"
        ],
        "type": "single",
        "explanation": "Python tính toàn bộ vế phải bằng giá trị cũ: y là 5, x + y là 7. Sau đó mới gán hai kết quả lần lượt cho x và y. Vì vậy phép cộng không dùng x mới.",
        "plain": true,
        "modelAnswer": "5 7"
      }
    ]
  },
  {
    "number": 10,
    "title": "Module, package, random và time",
    "questions": [
      {
        "id": "py10-1",
        "type": "single",
        "text": "Sau from random import randint, cách gọi nào dùng đúng tên vừa nhập?",
        "options": [
          {
            "id": "0",
            "text": "randint.random(1, 6)"
          },
          {
            "id": "1",
            "text": "import.randint(1, 6)"
          },
          {
            "id": "2",
            "text": "random.randint(1, 6)"
          },
          {
            "id": "3",
            "text": "randint(1, 6)"
          }
        ],
        "answers": [
          "3"
        ],
        "explanation": "from random import randint đưa trực tiếp tên randint vào phạm vi hiện tại. Do đó có thể gọi randint(1, 6). Muốn dùng tên đầy đủ random.randint thì cần có tên random, chẳng hạn qua import random.",
        "plain": true,
        "modelAnswer": "randint(1, 6)"
      },
      {
        "id": "py10-2",
        "type": "single",
        "text": "Package trong Python dùng để làm gì?",
        "options": [
          {
            "id": "0",
            "text": "Tổ chức các module và package con"
          },
          {
            "id": "1",
            "text": "Chỉ chứa một hàm"
          },
          {
            "id": "2",
            "text": "Đổi kiểu dữ liệu"
          },
          {
            "id": "3",
            "text": "Đếm thời gian chạy"
          }
        ],
        "answers": [
          "0"
        ],
        "explanation": "Một module có thể chứa hàm, lớp và biến. Package nhóm các module liên quan dưới cùng một tên và có thể chứa package con. Chẳng hạn trong import hoc.toan, hoc có thể là package chứa module toan.",
        "plain": true,
        "modelAnswer": "Tổ chức các module và package con"
      },
      {
        "id": "py10-3",
        "type": "single",
        "text": "random.randint(2, 5) có thể trả về những giá trị nào?",
        "options": [
          {
            "id": "0",
            "text": "2, 3, 4"
          },
          {
            "id": "1",
            "text": "3, 4, 5"
          },
          {
            "id": "2",
            "text": "Mọi số thực từ 2 đến 5"
          },
          {
            "id": "3",
            "text": "2, 3, 4, 5"
          }
        ],
        "answers": [
          "3"
        ],
        "explanation": "randint(a, b) sinh số nguyên và cho phép cả hai đầu mút. Bắt đầu từ 2, liệt kê từng số nguyên đến hết 5 được 2, 3, 4, 5. Quy tắc loại cận trên thuộc về randrange(2, 5).",
        "plain": true,
        "modelAnswer": "2, 3, 4, 5"
      },
      {
        "id": "py10-4",
        "type": "single",
        "text": "Lệnh time.sleep(0.5) có tác dụng gì?",
        "options": [
          {
            "id": "0",
            "text": "Trả về thời điểm hiện tại"
          },
          {
            "id": "1",
            "text": "Tạm dừng 5 giây"
          },
          {
            "id": "2",
            "text": "In ra 0.5"
          },
          {
            "id": "3",
            "text": "Tạm dừng luồng hiện tại khoảng nửa giây"
          }
        ],
        "answers": [
          "3"
        ],
        "explanation": "sleep nhận thời lượng tính theo giây. Vì 0.5 giây bằng 500 mili giây, luồng gọi tạm dừng khoảng nửa giây rồi tiếp tục lệnh kế tiếp. Hàm không tự in thời gian ra màn hình.",
        "plain": true,
        "modelAnswer": "Tạm dừng luồng hiện tại khoảng nửa giây"
      },
      {
        "id": "py10-5",
        "text": "Sau import random as r, biểu thức nào luôn trả về một phần tử của danh sách [2, 4, 8]?",
        "options": [
          {
            "id": "0",
            "text": "r.choice([2, 4, 8])"
          },
          {
            "id": "1",
            "text": "r.random()"
          },
          {
            "id": "2",
            "text": "r.randint(2, 8)"
          },
          {
            "id": "3",
            "text": "r.randrange(2, 8)"
          }
        ],
        "answers": [
          "0"
        ],
        "type": "single",
        "explanation": "choice lấy trực tiếp một phần tử từ dãy truyền vào. randint và randrange lấy số trong khoảng nên có thể sinh 3. random() sinh số thực từ 0 đến dưới 1.",
        "plain": true,
        "modelAnswer": "r.choice([2, 4, 8])"
      },
      {
        "id": "py10-6",
        "text": "Giá trị nào có thể do random.randrange(3, 10, 3) trả về?",
        "options": [
          {
            "id": "0",
            "text": "0"
          },
          {
            "id": "1",
            "text": "9"
          },
          {
            "id": "2",
            "text": "4"
          },
          {
            "id": "3",
            "text": "10"
          }
        ],
        "answers": [
          "1"
        ],
        "type": "single",
        "explanation": "Các giá trị hợp lệ giống range(3, 10, 3): bắt đầu ở 3 rồi cộng 3 được 6 và 9. Bước tiếp theo là 12, vượt cận trên. Trong bốn lựa chọn chỉ có 9 nằm trong dãy.",
        "plain": true,
        "modelAnswer": "9"
      },
      {
        "id": "py10-7",
        "text": "Trong module được chạy trực tiếp, __name__ bằng chuỗi nào?",
        "options": [
          {
            "id": "0",
            "text": "'__name__'"
          },
          {
            "id": "1",
            "text": "'main.py'"
          },
          {
            "id": "2",
            "text": "'__main__'"
          },
          {
            "id": "3",
            "text": "'__init__'"
          }
        ],
        "answers": [
          "2"
        ],
        "type": "single",
        "explanation": "Python gán tên đặc biệt '__main__' cho module chạy trực tiếp. Vì thế điều kiện if __name__ == '__main__' đúng ở lần chạy này. Khi import module theo tên, biến thường mang tên module đó.",
        "plain": true,
        "modelAnswer": "'__main__'"
      },
      {
        "id": "py10-8",
        "text": "t1 = time.time() và t2 = time.time() được lấy trước và sau một tác vụ. Nếu t2 - t1 bằng 0.25 thì khoảng đó là bao nhiêu mili giây?",
        "options": [
          {
            "id": "0",
            "text": "25"
          },
          {
            "id": "1",
            "text": "2500"
          },
          {
            "id": "2",
            "text": "0.25"
          },
          {
            "id": "3",
            "text": "250"
          }
        ],
        "answers": [
          "3"
        ],
        "type": "single",
        "explanation": "time.time() biểu diễn thời gian theo giây nên hiệu hai giá trị cũng tính bằng giây. Một giây có 1000 mili giây. Nhân 0.25 với 1000 được 250 mili giây.",
        "plain": true,
        "modelAnswer": "250"
      }
    ]
  }
];
