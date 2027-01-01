window.KPDL_QUIZZES = [
  // ==================== BÀI 2: HIỂU DỮ LIỆU ====================
  {
    id: 'quiz-03',
    quizNumber: 3,
    lessonId: 'bai-02',
    lessonNumber: 2,
    lessonTitle: 'Bài 2 · Hiểu dữ liệu',
    title: 'Quiz 3: Hiểu dữ liệu',
    points: 13,
    instructions: 'Mọi giá trị số cần làm tròn đến **2 chữ số** sau dấu phẩy thập phân. Dữ liệu tương ứng với Bài tập 1, Bài tập 2 và Bài tập 4 trong slide `2. Hieu du lieu.pdf`.',
    contextBlocks: [
      {
        title: 'Dữ liệu cho Câu 1 – Câu 9 (Bài tập 1 · 27 giá trị tuổi đã sắp xếp tăng)',
        text: '`{13, 15, 16, 16, 19, 20, 20, 21, 22, 22, 25, 25, 25, 25, 30, 33, 33, 35, 35, 35, 35, 36, 40, 45, 46, 52, 70}` ($n = 27$).'
      },
      {
        title: 'Dữ liệu cho Câu 10 – Câu 11 (Bài tập 2 · Tuổi và % mỡ cơ thể của 18 người)',
        table: [
          ['Tuổi', '23', '23', '27', '27', '39', '41', '47', '49', '50', '52', '54', '54', '56', '57', '58', '58', '60', '61'],
          ['% mỡ', '9.5', '26.5', '7.8', '17.8', '31.4', '25.9', '27.4', '27.2', '31.2', '34.6', '42.5', '28.8', '33.4', '30.2', '34.1', '32.9', '41.2', '35.7']
        ]
      },
      {
        title: 'Dữ liệu cho Câu 12 – Câu 13 (Bài tập 4 · Khảo sát 800 sinh viên ngành học vs. thích chơi game)',
        table: [
          ['Ngành học', 'Thích chơi', 'Không thích', 'Tổng'],
          ['Toán', '130', '100', '230'],
          ['Lịch sử', '35', '165', '200'],
          ['Khoa học máy tính', '280', '90', '370'],
          ['Tổng', '445', '355', '800']
        ]
      }
    ],
    questions: [
      {
        num: 1, pts: 1, type: 'numeric', prompt: 'Trung bình?', answer: 29.96, margin: 0.01,
        explanation: 'Tổng $27$ giá trị là $809 \\Rightarrow \\bar{x} = \\frac{809}{27} \\approx 29.96$.'
      },
      {
        num: 2, pts: 1, type: 'numeric', prompt: 'Trung vị?', answer: 25, margin: 0,
        explanation: 'Với $n = 27$ lẻ, trung vị là phần tử thứ $\\frac{27+1}{2} = 14$ trong dãy tăng dần $\\Rightarrow \\text{Median} = 25$.'
      },
      {
        num: 3, pts: 1, type: 'single', prompt: 'Chọn mô tả đúng?',
        options: ['Không có mode', 'Một mode (unimodal)', 'Hai mode (bimodal)'],
        answer: [2],
        explanation: 'Cả $25$ và $35$ đều xuất hiện nhiều nhất ($4$ lần mỗi giá trị) $\\Rightarrow$ dữ liệu có **hai mode (bimodal)**.'
      },
      {
        num: 4, pts: 1, type: 'numeric', prompt: 'Q1?', answer: 20.5, margin: 0.01,
        explanation: 'Tính trung vị nửa dưới gồm $14$ phần tử (gồm cả trung vị thứ 14): trung bình phần tử thứ 7 ($20$) và thứ 8 ($21$) $\\Rightarrow Q_1 = \\frac{20+21}{2} = 20.5$.'
      },
      {
        num: 5, pts: 1, type: 'numeric', prompt: 'Q3?', answer: 35, margin: 0,
        explanation: 'Trung vị nửa trên (từ phần tử thứ 14 đến 27) nằm tại vị trí giữa hai số $35$ $\\Rightarrow Q_3 = 35$.'
      },
      {
        num: 6, pts: 1, type: 'numeric', prompt: 'IQR?', answer: 14.5, margin: 0.01,
        explanation: '$\\text{IQR} = Q_3 - Q_1 = 35 - 20.5 = 14.5$.'
      },
      {
        num: 7, pts: 1, type: 'single', prompt: 'Giá trị nào sau đây là ngoại lai (theo quy tắc $1.5 \\times \\text{IQR}$)?',
        options: ['13', '15', '52', '70'],
        answer: [3],
        explanation: 'Ngưỡng hợp lệ $[Q_1 - 1.5\\,\\text{IQR},\\; Q_3 + 1.5\\,\\text{IQR}] = [-1.25,\\; 56.75]$. Duy nhất **$70 > 56.75$** là ngoại lai.'
      },
      {
        num: 8, pts: 1, type: 'numeric', prompt: 'Phương sai?', answer: 161.29, margin: 0.1,
        explanation: 'Theo quy ước chia $n = 27$ trên slide: $\\sigma^2 = \\frac{1}{27}\\sum_{i=1}^{27}(x_i - \\bar{x})^2 \\approx 161.29$.'
      },
      {
        num: 9, pts: 1, type: 'numeric', prompt: 'Độ lệch chuẩn?', answer: 12.7, margin: 0.1,
        explanation: '$\\sigma = \\sqrt{161.2949} \\approx 12.70$.'
      },
      {
        num: 10, pts: 1, type: 'numeric', prompt: 'Pearson?', answer: 0.82, margin: 0.01,
        explanation: 'Tính hệ số tương quan tuyến tính Pearson trên 18 cặp `(Tuổi, % mỡ)` của Bài tập 2: $r \\approx 0.8176 \\approx 0.82$.'
      },
      {
        num: 11, pts: 1, type: 'numeric', prompt: 'Spearman rank?', answer: 0.81, margin: 0.01,
        explanation: 'Xếp hạng 18 giá trị `Tuổi` và `% mỡ` (gán hạng trung bình cho các cặp đồng hạng như 23, 27, 54, 58) rồi tính Pearson trên thứ hạng: $r_s \\approx 0.8066 \\approx 0.81$.'
      },
      {
        num: 12, pts: 1, type: 'numeric', prompt: 'Chi2?', answer: 178.11, margin: 0.1,
        explanation: 'Tần số kỳ vọng $e_{ij} = \\frac{n_i m_j}{800}$: Toán $(127.94,\\,102.06)$, Lịch sử $(111.25,\\,88.75)$, KHMT $(205.81,\\,164.19)$. Tổng $\\chi^2 = \\sum \\frac{(n_{ij}-e_{ij})^2}{e_{ij}} \\approx 178.11$.'
      },
      {
        num: 13, pts: 1, type: 'single', prompt: 'Bậc tự do?',
        options: ['1', '2', '3', '4', '5', '6'],
        answer: [1],
        explanation: 'Bảng $3$ hàng (Ngành) $\\times 2$ cột (Thích/Không) $\\Rightarrow \\nu = (3-1)(2-1) = 2$.'
      }
    ]
  },

  {
    id: 'quiz-04',
    quizNumber: 4,
    lessonId: 'bai-02',
    lessonNumber: 2,
    lessonTitle: 'Bài 2 · Hiểu dữ liệu',
    title: 'Quiz 4: Tương quan',
    points: 4,
    instructions: 'Cho 8 cặp dữ liệu $(X, Y)$ bên dưới. Các đáp án dạng số điền đến **3 chữ số** sau dấu thập phân.',
    contextBlocks: [
      {
        title: 'Bảng dữ liệu 8 cặp (X, Y)',
        table: [
          ['STT', '1', '2', '3', '4', '5', '6', '7', '8'],
          ['X', '86', '97', '85', '83', '91', '77', '92', '70'],
          ['Y', '83', '95', '92', '70', '88', '80', '96', '78']
        ]
      }
    ],
    questions: [
      {
        num: 1, pts: 1, type: 'numeric', prompt: 'Tính Pearson của dữ liệu?', answer: 0.703, margin: 0.005,
        explanation: '$\\bar{x} = 85.125,\\; \\bar{y} = 85.25$. Tử số $\\sum(x_i-\\bar{x})(y_i-\\bar{y}) = 398.75$; mẫu số $\\sqrt{536.875 \\times 599.5} \\approx 567.324 \\Rightarrow r \\approx 0.703$.'
      },
      {
        num: 2, pts: 1, type: 'numeric', prompt: "Tính Spearman's rank của dữ liệu?", answer: 0.833, margin: 0.005,
        explanation: 'Hạng $X$: $[5, 8, 4, 3, 6, 2, 7, 1]$; hạng $Y$: $[4, 7, 6, 1, 5, 3, 8, 2]$. Tổng bình phương hiệu hạng $\\sum d_i^2 = 1 + 1 + 4 + 4 + 1 + 1 + 1 + 1 = 14 \\Rightarrow r_s = 1 - \\frac{6 \\times 14}{8(64-1)} = 1 - \\frac{84}{504} = \\frac{5}{6} \\approx 0.833$.'
      },
      {
        num: 3, pts: 1, type: 'single', prompt: 'Nhận xét nào đúng nhất về sự tương quan của hai biến X và Y?',
        options: [
          'X và Y có mối tương quan thuận (dương) mạnh.',
          'X và Y có mối tương quan nghịch (âm) mạnh.',
          'X và Y hoàn toàn độc lập, không có mối tương quan.',
          'X chắc chắn là nguyên nhân trực tiếp gây ra Y.'
        ],
        answer: [0],
        explanation: 'Cả hệ số Pearson ($r = 0.703 > 0$) và Spearman ($r_s = 0.833 > 0$) đều dương và khá gần $1$, cho thấy khi $X$ tăng thì $Y$ nhìn chung cũng tăng theo (nhưng không suy ra nhân quả).'
      },
      {
        num: 4, pts: 1, type: 'single', prompt: 'Việc giá trị Spearman ($0.833$) cao hơn Pearson ($0.703$) có ý nghĩa gì?',
        options: [
          'Mối quan hệ giữa X và Y có tính đơn điệu mạnh hơn tính tuyến tính (thứ hạng khá đồng nhất nhưng các điểm chưa bám sát một đường thẳng).',
          'Mối quan hệ giữa X và Y là tuyến tính hoàn hảo nhưng không đơn điệu.',
          'Kết quả chắc chắn bị tính sai vì hệ số Spearman luôn nhỏ hơn hoặc bằng Pearson.',
          'Hai biến X và Y có tương quan âm ở các giá trị lớn.'
        ],
        answer: [0],
        explanation: 'Pearson đo độ bám sát đường thẳng (nhạy với độ lệch từng điểm như `(83, 70)` và `(85, 92)`), còn Spearman chỉ xét thứ tự tăng/giảm (đơn điệu).'
      }
    ]
  },

  // ==================== BÀI 3: TIỀN XỬ LÝ DỮ LIỆU ====================
  {
    id: 'quiz-05',
    quizNumber: 5,
    lessonId: 'bai-03',
    lessonNumber: 3,
    lessonTitle: 'Bài 3 · Tiền xử lý dữ liệu',
    title: 'Quiz 5: Chuẩn hóa',
    points: 8,
    instructions: 'Cho dãy số $X = \\{0, 4, -6, -2, 9\\}$. Hãy tính theo yêu cầu, làm tròn đến **3 chữ số** sau dấu chấm thập phân.',
    contextBlocks: [
      {
        title: 'Dãy dữ liệu X (n = 5)',
        text: '$X = \\{0,\\; 4,\\; -6,\\; -2,\\; 9\\}$ $\\implies \\min = -6,\\; \\max = 9,\\; \\mu = \\frac{0+4-6-2+9}{5} = 1$.'
      }
    ],
    questions: [
      {
        num: 1, pts: 1, type: 'numeric', prompt: 'Độ lệch chuẩn?', answer: 5.138, margin: 0.01,
        explanation: 'Phương sai (chia $n=5$): $\\sigma^2 = \\frac{(-1)^2 + 3^2 + (-7)^2 + (-3)^2 + 8^2}{5} = \\frac{1+9+49+9+64}{5} = 26.4 \\Rightarrow \\sigma = \\sqrt{26.4} \\approx 5.138$.'
      },
      {
        num: 2, pts: 1, type: 'numeric', prompt: 'Theo chuẩn hóa min-max về khoảng [0, 1]. Giá trị 0 được chuẩn hóa thành bao nhiêu?', answer: 0.4, margin: 0.01,
        explanation: '$x\' = \\frac{0 - (-6)}{9 - (-6)} = \\frac{6}{15} = 0.4$.'
      },
      {
        num: 3, pts: 1, type: 'numeric', prompt: 'Theo chuẩn hóa min-max về khoảng [0, 1]. Giá trị -2 được chuẩn hóa thành bao nhiêu?', answer: 0.267, margin: 0.01,
        explanation: '$x\' = \\frac{-2 - (-6)}{9 - (-6)} = \\frac{4}{15} \\approx 0.267$.'
      },
      {
        num: 4, pts: 1, type: 'numeric', prompt: 'Theo chuẩn hóa z, giá trị 0 được chuẩn hóa thành bao nhiêu?', answer: -0.195, margin: 0.01,
        explanation: '$z = \\frac{0 - 1}{5.1381} \\approx -0.195$.'
      },
      {
        num: 5, pts: 1, type: 'numeric', prompt: 'Theo chuẩn hóa z, giá trị 4 được chuẩn hóa thành bao nhiêu?', answer: 0.584, margin: 0.01,
        explanation: '$z = \\frac{4 - 1}{5.1381} = \\frac{3}{5.1381} \\approx 0.584$.'
      },
      {
        num: 6, pts: 1, type: 'numeric', prompt: 'Theo chuẩn hóa z, giá trị -6 được chuẩn hóa thành bao nhiêu?', answer: -1.362, margin: 0.01,
        explanation: '$z = \\frac{-6 - 1}{5.1381} = \\frac{-7}{5.1381} \\approx -1.362$.'
      },
      {
        num: 7, pts: 1, type: 'numeric', prompt: 'Theo chuẩn hóa z, giá trị -2 được chuẩn hóa thành bao nhiêu?', answer: -0.584, margin: 0.01,
        explanation: '$z = \\frac{-2 - 1}{5.1381} = \\frac{-3}{5.1381} \\approx -0.584$.'
      },
      {
        num: 8, pts: 1, type: 'numeric', prompt: 'Theo chuẩn hóa z, giá trị 9 được chuẩn hóa thành bao nhiêu?', answer: 1.557, margin: 0.01,
        explanation: '$z = \\frac{9 - 1}{5.1381} = \\frac{8}{5.1381} \\approx 1.557$.'
      }
    ]
  },

  // ==================== BÀI 4: LUẬT KẾT HỢP ====================
  {
    id: 'quiz-06',
    quizNumber: 6,
    lessonId: 'bai-04',
    lessonNumber: 4,
    lessonTitle: 'Bài 4 · Luật kết hợp',
    title: 'Quiz 6: Luật kết hợp',
    points: 4,
    instructions: 'Cho CSDL giao dịch bên dưới với **$\\text{Minsup} = 4$** và **$\\text{Minconf} = 0.8$**. *(Lưu ý: dòng tiêu đề đề gốc ghi $I = \\{A, B, C, D, E, G\\}$ thiếu $F$, nhưng bảng giao dịch và Câu 4 đều có đủ $7$ mục $A, B, C, D, E, F, G$).*',
    contextBlocks: [
      {
        title: 'Cơ sở dữ liệu giao dịch (|D| = 6, Minsup = 4, Minconf = 0.8)',
        table: [
          ['Giao dịch', 'Các mục trong giao dịch'],
          ['T1', 'A, D, E, F, G'],
          ['T2', 'A, B, C, D, E'],
          ['T3', 'A, B, C, D, F, G'],
          ['T4', 'A, B, C, D, E, F, G'],
          ['T5', 'A, B, D, E'],
          ['T6', 'C, D, E, F, G']
        ]
      }
    ],
    questions: [
      {
        num: 1, pts: 1, type: 'numeric', prompt: 'Có bao nhiêu tập phổ biến có thể khai phá từ CSDL giao dịch này?', answer: 19, margin: 0,
        explanation: 'Xét đủ $7$ mục $A..G$ có trong bảng giao dịch với $\\text{minsup}=4$:\n• **1-itemset (7)**: `D(6), A(5), E(5), B(4), C(4), F(4), G(4)`.\n• **2-itemset (9)**: `AD(5), DE(5), AB(4), AE(4), BD(4), CD(4), DF(4), DG(4), FG(4)`.\n• **3-itemset (3)**: `ABD(4), ADE(4), DFG(4)`.\n• **4-itemset**: không có.\nTổng $= 7 + 9 + 3 = \\mathbf{19}$ tập phổ biến. *(Nếu bỏ mục F thì còn 15 tập).*'
      },
      {
        num: 2, pts: 1, type: 'numeric', prompt: 'Sinh được bao nhiêu luật mạnh từ tập phổ biến ABD?', answer: 5, margin: 0,
        explanation: '$\\text{sup}(ABD) = 4$. Kiểm tra $6$ luật sinh từ `ABD` với $\\text{minconf} = 0.8$:\n• `A → BD`: $4/5 = 0.80$ ✓ · `B → AD`: $4/4 = 1.00$ ✓ · `D → AB`: $4/6 = 0.667$ ✗\n• `AB → D`: $4/4 = 1.00$ ✓ · `AD → B`: $4/5 = 0.80$ ✓ · `BD → A`: $4/4 = 1.00$ ✓\nTổng cộng có **$5$ luật mạnh**.'
      },
      {
        num: 3, pts: 1, type: 'numeric', prompt: 'Theo Apriori, có bao nhiêu tập 3-item bị loại trên dàn tập mục?', answer: 32, margin: 0,
        explanation: 'Trên dàn tập mục của $7$ mục $A..G$, tổng số tập 3-item là $\\binom{7}{3} = 35$. Chỉ có đúng $3$ tập có đủ ba tập con 2-item thuộc $F^{(2)}$ là `ABD, ADE, DFG` $\\Rightarrow$ **$35 - 3 = 32$** tập 3-item bị cắt tỉa bởi nguyên lý Apriori. *(Ghi chú: nếu chỉ đếm riêng bước `HasInfrequentSubset` sau khi ghép $F^{(2)} \\bowtie F^{(2)}$ ra 6 ứng viên thì loại $3$ tập `ABE, DEF, DEG`).*'
      },
      {
        num: 4, pts: 1, type: 'single', prompt: 'Xây dựng cây FP-Tree và chiếu theo B. Trên cây điều kiện kết quả có những node nào?',
        options: ['Chỉ gồm A và D', 'Gồm A, D và E', 'Gồm A, C và D', 'Gồm A, B, D và E'],
        answer: [0],
        explanation: 'Sắp giảm dần theo support: `D(6), A(5), E(5), B(4), C(4), F(4), G(4)`. Các giao dịch chứa `B` (`T2, T3, T4, T5`) có các đường tiền tố trước `B` là `DAE(1), DA(1), DAE(1), DAE(1)` $\\Rightarrow$ tổng đếm trên cây chiếu chọn $T_B$: `D(4), A(4), E(3)`. Loại `E(3) < 4`, cây kết quả còn đúng 2 node: **`A` và `D`**.'
      }
    ]
  },

  // ==================== BÀI 5: PHÂN CỤM DỮ LIỆU ====================
  {
    id: 'quiz-07',
    quizNumber: 7,
    lessonId: 'bai-05',
    lessonNumber: 5,
    lessonTitle: 'Bài 5 · Phân cụm dữ liệu',
    title: 'Quiz 7: Phân cụm (1)',
    points: 20,
    instructions: 'Tính toán các độ đo khoảng cách (Manhattan, Jaccard, Hamming, Euclid, Cosine, KL divergence) và phân cụm phân cấp bottom-up. Làm tròn kết quả số đến **3 chữ số** sau dấu chấm thập phân.',
    contextBlocks: [],
    questions: [
      {
        num: 1, pts: 1, type: 'numeric',
        prompt: 'Tính khoảng cách Manhattan giữa $A = (2, -1, 5, 3)$ và $B = (-2, 3, 1, 6)$?',
        answer: 15, margin: 0,
        explanation: '$d_{L_1}(A, B) = |2-(-2)| + |-1-3| + |5-1| + |3-6| = 4 + 4 + 4 + 3 = 15$.'
      },
      {
        num: 2, pts: 1, type: 'numeric',
        prompt: 'Tính khoảng cách Jaccard giữa $A = (1, 2, 3, 5, 7, 9)$ và $B = (2, 3, 4, 6, 7, 8, 9)$?',
        answer: 0.556, margin: 0.001,
        explanation: '$A \\cap B = \\{2, 3, 7, 9\\}$ ($4$ phần tử); $A \\cup B = \\{1, 2, 3, 4, 5, 6, 7, 8, 9\\}$ ($9$ phần tử) $\\Rightarrow d_J = 1 - \\frac{4}{9} = \\frac{5}{9} \\approx 0.556$.'
      },
      {
        num: 3, pts: 1, type: 'numeric',
        prompt: 'Tính khoảng cách Jaccard giữa hai vector nhị phân $A = (1,0,1,1,0,0,1,0,1,0)$ và $B = (1,1,0,1,0,1,0,0,1,0)$?',
        answer: 0.571, margin: 0.001,
        explanation: 'Đếm từng cặp bit: $f_{11} = 3$ (vị trí 1, 4, 9); $f_{10} = 2$ (vị trí 3, 7); $f_{01} = 2$ (vị trí 2, 6); bỏ qua $f_{00}$. Vậy $d_J = 1 - \\frac{f_{11}}{f_{11} + f_{10} + f_{01}} = 1 - \\frac{3}{7} = \\frac{4}{7} \\approx 0.571$.'
      },
      {
        num: 4, pts: 1, type: 'numeric',
        prompt: 'Tính khoảng cách Hamming giữa $A = (1011010011)$ và $B = (1101000110)$?',
        answer: 5, margin: 0,
        explanation: 'So sánh từng vị trí $1..10$: hai chuỗi khác nhau ở $5$ vị trí ($2, 3, 6, 8, 10$) $\\Rightarrow d_H = 5$.'
      },
      {
        num: 5, pts: 1, type: 'numeric',
        prompt: 'Tính khoảng cách Euclidean giữa $A = (3, -2, 5, 7, 1)$ và $B = (-1, 4, 2, -3, 6)$?',
        answer: 13.638, margin: 0.001,
        explanation: '$d_{L_2} = \\sqrt{(3-(-1))^2 + (-2-4)^2 + (5-2)^2 + (7-(-3))^2 + (1-6)^2} = \\sqrt{16 + 36 + 9 + 100 + 25} = \\sqrt{186} \\approx 13.638$.'
      },
      {
        num: 6, pts: 1, type: 'numeric',
        prompt: 'Tính khoảng cách Cosine giữa $A = (2, -1, 3, 4, -2)$ và $B = (-3, 2, 1, 5, 4)$?',
        answer: 0.838, margin: 0.001,
        explanation: '$A \\cdot B = -6 - 2 + 3 + 20 - 8 = 7$; $\\|A\\| = \\sqrt{34}$; $\\|B\\| = \\sqrt{55} \\Rightarrow d_{\\cos} = 1 - \\frac{7}{\\sqrt{34 \\times 55}} = 1 - \\frac{7}{\\sqrt{1870}} \\approx 0.838$.'
      },
      {
        num: 7, pts: 2, type: 'tf',
        prompt: 'Xác định tính Đúng / Sai của từng phát biểu sau về độ tương đồng và khoảng cách Cosine:',
        options: [
          'Giá trị của khoảng cách cosine, nếu tính được, luôn nằm trong khoảng [0,2]',
          'Khoảng cách cosine = 2 nghĩa là hai vector ngược hướng',
          'Nếu các vector chỉ có thành phần không âm (ví dụ TF-IDF, dữ liệu đếm) thì độ tương đồng cosine luôn có thể tính được theo công thức, và nằm trong khoảng [0,1]',
          'Độ tương đồng cosine = 0 nghĩa là hai vector cùng hướng nhau',
          'Giá trị của độ tương đồng cosine, nếu tính được, luôn nằm trong khoảng [-1,1]',
          'Khoảng cách cosine = 1 nghĩa là hai vector vuông góc nhau',
          'Nếu các vector chỉ có thành phần không âm (ví dụ TF-IDF, dữ liệu đếm) thì khoảng cách cosine luôn có thể tính được theo công thức, và nằm trong khoảng [0,1]'
        ],
        tf: [true, true, false, false, true, true, false],
        explanation: 'Độ tương đồng $\\text{sim}_{\\cos} \\in [-1, 1] \\Rightarrow d_{\\cos} = 1 - \\text{sim}_{\\cos} \\in [0, 2]$ ($=2$ khi ngược hướng, $=1$ khi vuông góc). Hai câu nói *"luôn có thể tính được"* đều **SAI** vì vector không $\\mathbf{0}$ làm mẫu số bằng $0$!'
      },
      {
        num: 8, pts: 2, type: 'tf',
        prompt: 'Xác định tính Đúng / Sai của từng phát biểu sau về khoảng cách Kullback–Leibler (KL divergence):',
        options: [
          'Nếu tồn tại một giá trị i sao cho P(i) > 0 và Q(i) = 0 thì KL(P || Q) bằng vô cùng.',
          'Nếu KL Divergence giữa P và Q bằng 0 thì P và Q là hai phân phối giống hệt nhau.',
          'Nếu KL Divergence giữa P và Q càng lớn thì KL Divergence giữa Q và P cũng phải càng lớn.',
          'Giá trị của KL Divergence không bị chặn trên (có thể tiến tới vô cùng).',
          'Khoảng cách KL(P || Q) nghĩa là dùng phân phối P để xấp xỉ phân phối Q.',
          'KL Divergence luôn không âm, nhưng không nhất thiết đối xứng.',
          'KL Divergence thỏa mãn bất đẳng thức tam giác vì nó luôn không âm.'
        ],
        tf: [true, true, false, true, false, true, false],
        explanation: '$D_{\\text{KL}}(P \\parallel Q) = \\sum P(i)\\log\\frac{P(i)}{Q(i)} \\ge 0$ (bằng $0 \\Leftrightarrow P \\equiv Q$), dùng **$Q$ để xấp xỉ phân phối gốc $P$**, không đối xứng và không thỏa bất đẳng thức tam giác.'
      },
      {
        num: 9, pts: 3, type: 'single',
        prompt: 'Cho 3 cụm: Cụm $X = \\{A(1,1,1,1),\\, B(1,1,2,1)\\}$; Cụm $Y = \\{C(2,1,1,1),\\, D(2,1,2,1)\\}$; Cụm $Z = \\{E(5,5,5,5),\\, F(5,5,6,5)\\}$. Thực hiện phân cụm phân cấp bottom-up với **complete linkage** và khoảng cách **cosine**. Ở vòng lặp tiếp theo, nên ghép hai cụm nào?',
        options: ['X và Z', 'Y và Z', 'Hai cụm nào cũng được.', 'X và Y'],
        answer: [0],
        explanation: 'Tính khoảng cách complete linkage (max trên 4 cặp điểm giữa 2 cụm) bằng Cosine:\n• $d_{\\text{comp}}(X, Z) = d_{\\cos}(B, E) \\approx \\mathbf{0.0551}$ (nhỏ nhất!)\n• $d_{\\text{comp}}(Y, Z) \\approx 0.0673$\n• $d_{\\text{comp}}(X, Y) \\approx 0.1429$\n$\\Rightarrow$ Ghép **`X và Z`**.'
      },
      {
        num: 10, pts: 2, type: 'numeric',
        prompt: 'Ở câu hỏi trên (complete linkage + cosine), khoảng cách complete linkage tính được giữa hai cụm bạn quyết định ghép là bao nhiêu?',
        answer: 0.055, margin: 0.001,
        explanation: 'Trong 4 cặp giữa $X$ và $Z$, cặp xa nhất theo Cosine là $B(1,1,2,1)$ và $E(5,5,5,5)$: $d_{\\cos} = 1 - \\frac{25}{\\sqrt{7}\\cdot\\sqrt{100}} = 1 - \\frac{2.5}{\\sqrt{7}} \\approx 0.0551 \\approx 0.055$.'
      },
      {
        num: 11, pts: 3, type: 'single',
        prompt: 'Cho 3 cụm: Cụm $X = \\{A(5,5,5,5),\\, B(5,5,6,5)\\}$; Cụm $Y = \\{C(1,1,1,1),\\, D(1,1,2,1)\\}$; Cụm $Z = \\{E(2,1,1,1),\\, F(2,1,2,1)\\}$. Thực hiện phân cụm phân cấp bottom-up với **average linkage** và khoảng cách **Euclid chuẩn**. Ở vòng lặp tiếp theo, nên ghép hai cụm nào?',
        options: ['Z và Y', 'X và Y', 'X và Z', 'Hai cụm nào cũng được'],
        answer: [0],
        explanation: 'Khoảng cách average linkage bằng Euclid:\n• $d_{\\text{avg}}(Z, Y) = \\frac{1 + \\sqrt{2} + \\sqrt{2} + 1}{4} = \\frac{2 + 2\\sqrt{2}}{4} \\approx \\mathbf{1.207}$ (nhỏ nhất!)\n• $d_{\\text{avg}}(X, Z) \\approx 7.574$; $d_{\\text{avg}}(X, Y) \\approx 8.023$.\n$\\Rightarrow$ Ghép **`Z và Y`**.'
      },
      {
        num: 12, pts: 2, type: 'numeric',
        prompt: 'Ở câu hỏi trên (average linkage + Euclid), khoảng cách average linkage tính được giữa hai cụm bạn quyết định ghép là bao nhiêu?',
        answer: 1.207, margin: 0.001,
        explanation: '4 cặp giữa $Y$ và $Z$: $d(C,E)=1$, $d(C,F)=\\sqrt{2}$, $d(D,E)=\\sqrt{2}$, $d(D,F)=1 \\Rightarrow d_{\\text{avg}} = \\frac{1 + \\sqrt{2} + \\sqrt{2} + 1}{4} \\approx 1.207$.'
      }
    ]
  },

  {
    id: 'quiz-08',
    quizNumber: 8,
    lessonId: 'bai-05',
    lessonNumber: 5,
    lessonTitle: 'Bài 5 · Phân cụm dữ liệu',
    title: 'Quiz 8: Phân cụm (2)',
    points: 10,
    instructions: 'Đề lý thuyết tổng hợp 11 phát biểu về **DBSCAN, K-means và Phân cụm phân cấp** (xác định **Đúng / Sai** cho từng phát biểu theo định dạng thi cuối kỳ).',
    contextBlocks: [],
    questions: [
      {
        num: 1, pts: 10, type: 'tf',
        prompt: 'Xác định tính Đúng / Sai của từng phát biểu sau:',
        options: [
          'Trong DBScan, các điểm biên (border point) có thể nằm trong lân cận của core point thuộc hai cụm khác nhau.',
          'Tăng MinPts nhưng giữ nguyên ε thì số core points có thể tăng',
          'DBSCAN có thể cho kết quả khác nhau khi thay đổi thứ tự duyệt dữ liệu',
          'Trong DBSCAN, một điểm đã được đánh dấu là noise khi duyệt qua nó thì được coi là ngoại lai (không thuộc cụm nào)',
          'Với cùng dữ liệu và cùng K, mọi nghiệm hội tụ của K-means đều có cùng tổng bình phương sai số trong cụm',
          'Trong phân cụm phân cấp bottom up, sử dụng single linkage, khoảng cách giữa hai cụm được ghép ở mỗi bước không thể nhỏ hơn khoảng cách ghép ở bước trước.',
          'Nếu hai điểm thuộc cùng một cụm tại một mức của dendrogram, chúng sẽ luôn thuộc cùng một cụm ở tất cả các mức cao hơn.',
          'Với complete linkage, [một phần dòng bị thông báo che trên ảnh gốc] ... khoảng cách giữa cụm đó với mọi cụm khác luôn lớn hơn D.',
          'Nếu mọi khoảng cách giữa các cặp điểm đều khác nhau, single linkage và complete linkage chắc chắn tạo ra cùng một dendrogram.',
          'DBScan: Nếu tăng ε và giữ nguyên MinPts, một điểm đang là noise có thể trở thành core point mà không cần thay đổi dữ liệu.',
          'Với ε và MinPts cố định, thay đổi thứ tự duyệt các điểm có thể làm thay đổi số lượng cụm mà DBSCAN tìm được.'
        ],
        tf: [true, false, true, false, false, true, true, false, false, true, false],
        explanation: '5 phát biểu ĐÚNG là **(1), (3), (6), (7), (10)**:\n• Điểm biên có thể nằm trong $\\varepsilon$-lân cận của 2 core khác cụm $\\Rightarrow$ đổi thứ tự duyệt có thể làm điểm biên đổi cụm, nhưng **KHÔNG đổi số lượng cụm** (nên câu 11 sai).\n• Tăng `MinPts` chỉ có thể giảm/giữ nguyên số core (câu 2 sai); điểm tạm gán noise vẫn có thể thành border sau này (câu 4 sai); K-means chỉ hội tụ cục bộ nên SSE khác nhau theo khởi tạo (câu 5 sai).\n• Single linkage thỏa tính đơn điệu khoảng cách gộp (câu 6 đúng) và dendrogram có tính lồng nhau (câu 7 đúng); tăng $\\varepsilon$ mở rộng vùng phủ nên noise có thể đủ $\\ge \\text{MinPts}$ thành core (câu 10 đúng).'
      }
    ]
  },

  // ==================== BÀI 6: PHÂN LỚP DỮ LIỆU ====================
  {
    id: 'quiz-09',
    quizNumber: 9,
    lessonId: 'bai-06',
    lessonNumber: 6,
    lessonTitle: 'Bài 6 · Phân lớp dữ liệu',
    title: 'Quiz 9: Phân lớp',
    points: 10,
    instructions: 'Mô hình phân lớp đơn nhãn phân lớp dữ liệu vào **3 lớp A, B, C** và nhãn **Other** nếu không thuộc 3 lớp đang xét. Tính các độ đo trên 3 lớp `{A, B, C}` (không chuẩn hóa về `%`, làm tròn **3 chữ số** sau dấu chấm thập phân).',
    contextBlocks: [
      {
        title: 'Ma trận nhầm lẫn (Hàng = Nhãn dự đoán · Cột = Nhãn thực tế)',
        table: [
          ['Dự đoán \\ Thực tế', 'A', 'B', 'C', 'Other', 'Tổng dự đoán'],
          ['A', '15', '2', '1', '30', '48'],
          ['B', '3', '8', '0', '20', '31'],
          ['C', '2', '0', '3', '10', '15'],
          ['Other', '0', '0', '1', '905', '906'],
          ['Tổng thực tế', '20', '10', '5', '965', '1000']
        ]
      }
    ],
    questions: [
      {
        num: 1, pts: 2, type: 'numeric', prompt: 'Hãy tính micro-averaged precision:', answer: 0.277, margin: 0.001,
        explanation: 'Xét 3 lớp $A, B, C$: $\\sum TP = 15 + 8 + 3 = 26$; $\\sum(TP + FP) = 48 + 31 + 15 = 94 \\Rightarrow \\text{Micro-P} = \\frac{26}{94} \\approx 0.277$.'
      },
      {
        num: 2, pts: 2, type: 'numeric', prompt: 'Hãy tính micro-averaged recall:', answer: 0.743, margin: 0.001,
        explanation: '$\\sum(TP + FN) = 20 + 10 + 5 = 35 \\Rightarrow \\text{Micro-R} = \\frac{26}{35} \\approx 0.743$. *(Vì có lớp `Other` nên $\\text{Micro-P} \\neq \\text{Micro-R}$!).*'
      },
      {
        num: 3, pts: 1, type: 'numeric', prompt: 'Hãy tính micro-averaged F1:', answer: 0.403, margin: 0.001,
        explanation: '$\\text{Micro-F1} = \\frac{2 \\times (26/94) \\times (26/35)}{26/94 + 26/35} = \\frac{2 \\times 26}{94 + 35} = \\frac{52}{129} \\approx 0.403$.'
      },
      {
        num: 4, pts: 1, type: 'numeric', prompt: 'Hãy tính macro-averaged precision:', answer: 0.257, margin: 0.001,
        explanation: '$P_A = \\frac{15}{48} = 0.3125$; $P_B = \\frac{8}{31} \\approx 0.2581$; $P_C = \\frac{3}{15} = 0.2000 \\Rightarrow \\text{Macro-P} = \\frac{0.3125 + 0.2581 + 0.2000}{3} \\approx 0.257$.'
      },
      {
        num: 5, pts: 1, type: 'numeric', prompt: 'Hãy tính macro-averaged recall:', answer: 0.717, margin: 0.001,
        explanation: '$R_A = \\frac{15}{20} = 0.75$; $R_B = \\frac{8}{10} = 0.80$; $R_C = \\frac{3}{5} = 0.60 \\Rightarrow \\text{Macro-R} = \\frac{0.75 + 0.80 + 0.60}{3} = \\frac{2.15}{3} \\approx 0.717$.'
      },
      {
        num: 6, pts: 2, type: 'numeric', prompt: 'Hãy tính macro-averaged F1 theo trung bình hài hòa của P và R:', answer: 0.378, margin: 0.001,
        explanation: '$\\text{Macro-F1}_{\\text{harm}} = \\frac{2 \\cdot \\text{Macro-P} \\cdot \\text{Macro-R}}{\\text{Macro-P} + \\text{Macro-R}} = \\frac{2 \\times 0.2569 \\times 0.7167}{0.2569 + 0.7167} \\approx 0.378$.'
      },
      {
        num: 7, pts: 1, type: 'numeric', prompt: 'Hãy tính macro-averaged F1 bằng cách lấy trung bình cộng F1 theo từng lớp:', answer: 0.377, margin: 0.001,
        explanation: '$F_{1,A} = \\frac{2\\times 15}{48+20} = 0.4412$; $F_{1,B} = \\frac{2\\times 8}{31+10} = 0.3902$; $F_{1,C} = \\frac{2\\times 3}{15+5} = 0.3000 \\Rightarrow \\text{Macro-F1}_{\\text{avg}} = \\frac{0.4412 + 0.3902 + 0.3000}{3} \\approx 0.377$.'
      }
    ]
  },

  // ==================== BÀI 7: CÂY QUYẾT ĐỊNH ====================
  {
    id: 'quiz-10',
    quizNumber: 10,
    lessonId: 'bai-07',
    lessonNumber: 7,
    lessonTitle: 'Bài 7 · Cây quyết định',
    title: 'Quiz 10: Phân lớp (2)',
    points: 10,
    instructions: 'Dựa vào sơ đồ chia nút cây quyết định bên dưới (3 lớp $A, B, C$, tổng $n = 100$) để trả lời 9 câu hỏi. Chú ý lấy đến **4 chữ số** sau dấu chấm thập phân ở mọi câu hỏi.',
    contextBlocks: [
      {
        title: 'Sơ đồ phân chia theo thuộc tính A (2 nhánh) vs. thuộc tính B (3 nhánh)',
        svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 286" role="img" aria-label="So sánh chia cây quyết định theo thuộc tính A và thuộc tính B"><rect width="740" height="286" rx="10" fill="#0d1526"/><text x="370" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#f1f5f9">Trước khi chia (n = 100)</text><rect x="275" y="34" width="190" height="44" rx="6" fill="#1a2333" stroke="#60a5fa" stroke-width="1.4"/><line x1="275" y1="55" x2="465" y2="55" stroke="#334155"/><text x="307" y="49" text-anchor="middle" font-size="12" font-weight="700" fill="#60a5fa">A</text><text x="370" y="49" text-anchor="middle" font-size="12" font-weight="700" fill="#60a5fa">B</text><text x="433" y="49" text-anchor="middle" font-size="12" font-weight="700" fill="#60a5fa">C</text><text x="307" y="72" text-anchor="middle" font-size="12.5" fill="#f8fafc">40</text><text x="370" y="72" text-anchor="middle" font-size="12.5" fill="#f8fafc">35</text><text x="433" y="72" text-anchor="middle" font-size="12.5" fill="#f8fafc">25</text><text x="165" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#c084fc">Chia bằng thuộc tính A</text><ellipse cx="165" cy="134" rx="34" ry="18" fill="#3b1d52" stroke="#c084fc" stroke-width="1.6"/><text x="165" y="139" text-anchor="middle" font-size="13" font-weight="700" fill="#f8fafc">A</text><line x1="142" y1="148" x2="88" y2="178" stroke="#c084fc" stroke-width="1.6"/><line x1="188" y1="148" x2="242" y2="178" stroke="#c084fc" stroke-width="1.6"/><rect x="44" y="178" width="88" height="28" rx="5" fill="#2a193d" stroke="#c084fc"/><text x="88" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f1f5f9">Node N1 (60)</text><rect x="198" y="178" width="88" height="28" rx="5" fill="#2a193d" stroke="#c084fc"/><text x="242" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f1f5f9">Node N2 (40)</text><rect x="26" y="218" width="124" height="46" rx="5" fill="#1a2333" stroke="#9333ea"/><line x1="26" y1="240" x2="150" y2="240" stroke="#334155"/><text x="47" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#d8b4fe">A</text><text x="88" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#d8b4fe">B</text><text x="129" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#d8b4fe">C</text><text x="47" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">30</text><text x="88" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">20</text><text x="129" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">10</text><rect x="180" y="218" width="124" height="46" rx="5" fill="#1a2333" stroke="#9333ea"/><line x1="180" y1="240" x2="304" y2="240" stroke="#334155"/><text x="201" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#d8b4fe">A</text><text x="242" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#d8b4fe">B</text><text x="283" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#d8b4fe">C</text><text x="201" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">10</text><text x="242" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">15</text><text x="283" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">15</text><text x="530" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#fbbf24">Chia bằng thuộc tính B</text><ellipse cx="530" cy="134" rx="34" ry="18" fill="#452b10" stroke="#fbbf24" stroke-width="1.6"/><text x="530" y="139" text-anchor="middle" font-size="13" font-weight="700" fill="#f8fafc">B</text><line x1="504" y1="147" x2="404" y2="178" stroke="#fbbf24" stroke-width="1.6"/><line x1="530" y1="152" x2="530" y2="178" stroke="#fbbf24" stroke-width="1.6"/><line x1="556" y1="147" x2="656" y2="178" stroke="#fbbf24" stroke-width="1.6"/><rect x="360" y="178" width="88" height="28" rx="5" fill="#332312" stroke="#fbbf24"/><text x="404" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f1f5f9">Node N3 (40)</text><rect x="486" y="178" width="88" height="28" rx="5" fill="#332312" stroke="#fbbf24"/><text x="530" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f1f5f9">Node N4 (30)</text><rect x="612" y="178" width="88" height="28" rx="5" fill="#332312" stroke="#fbbf24"/><text x="656" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f1f5f9">Node N5 (30)</text><rect x="348" y="218" width="112" height="46" rx="5" fill="#1a2333" stroke="#d97706"/><line x1="348" y1="240" x2="460" y2="240" stroke="#334155"/><text x="367" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#fde68a">A</text><text x="404" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#fde68a">B</text><text x="441" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#fde68a">C</text><text x="367" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">25</text><text x="404" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">10</text><text x="441" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">5</text><rect x="474" y="218" width="112" height="46" rx="5" fill="#1a2333" stroke="#d97706"/><line x1="474" y1="240" x2="586" y2="240" stroke="#334155"/><text x="493" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#fde68a">A</text><text x="530" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#fde68a">B</text><text x="567" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#fde68a">C</text><text x="493" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">5</text><text x="530" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">15</text><text x="567" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">10</text><rect x="600" y="218" width="112" height="46" rx="5" fill="#1a2333" stroke="#d97706"/><line x1="600" y1="240" x2="712" y2="240" stroke="#334155"/><text x="619" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#fde68a">A</text><text x="656" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#fde68a">B</text><text x="693" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#fde68a">C</text><text x="619" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">10</text><text x="656" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">10</text><text x="693" y="257" text-anchor="middle" font-size="12" fill="#f8fafc">10</text></svg>'
      }
    ],
    questions: [
      {
        num: 1, pts: 1, type: 'numeric', prompt: 'Gini(A)', answer: 0.6292, margin: 0.001,
        explanation: '$\\text{Gini}(N_1) = 1 - (\\frac{30}{60})^2 - (\\frac{20}{60})^2 - (\\frac{10}{60})^2 = \\frac{11}{18} \\approx 0.6111$; $\\text{Gini}(N_2) = 1 - (\\frac{10}{40})^2 - (\\frac{15}{40})^2 - (\\frac{15}{40})^2 = \\frac{21}{32} = 0.65625 \\Rightarrow \\text{Gini}(A) = 0.6 \\times 0.6111 + 0.4 \\times 0.65625 \\approx 0.6292$.'
      },
      {
        num: 2, pts: 1, type: 'numeric', prompt: 'Gini(B)', answer: 0.5958, margin: 0.001,
        explanation: '$\\text{Gini}(N_3) = 1 - (\\frac{25}{40})^2 - (\\frac{10}{40})^2 - (\\frac{5}{40})^2 = 0.53125$; $\\text{Gini}(N_4) = \\frac{11}{18} \\approx 0.6111$; $\\text{Gini}(N_5) = \\frac{2}{3} \\approx 0.6667 \\Rightarrow \\text{Gini}(B) = 0.4(0.53125) + 0.3(0.6111) + 0.3(0.6667) \\approx 0.5958$.'
      },
      {
        num: 3, pts: 1, type: 'numeric', prompt: 'IG(A)', answer: 0.0589, margin: 0.001,
        explanation: '$H(\\text{gốc}) = -0.4\\log_2 0.4 - 0.35\\log_2 0.35 - 0.25\\log_2 0.25 \\approx 1.5589$. $H(N_1) \\approx 1.4591,\\; H(N_2) \\approx 1.5613 \\Rightarrow H(A) = 0.6(1.4591) + 0.4(1.5613) = 1.5000 \\Rightarrow \\text{IG}(A) = 1.5589 - 1.5000 = 0.0589$.'
      },
      {
        num: 4, pts: 1, type: 'numeric', prompt: 'IG(B)', answer: 0.1261, margin: 0.001,
        explanation: '$H(N_3) \\approx 1.2988,\\; H(N_4) \\approx 1.4591,\\; H(N_5) = \\log_2 3 \\approx 1.5850 \\Rightarrow H(B) = 0.4(1.2988) + 0.3(1.4591) + 0.3(1.5850) = 1.4328 \\Rightarrow \\text{IG}(B) = 1.5589 - 1.4328 = 0.1261$.'
      },
      {
        num: 5, pts: 1.2, type: 'numeric', prompt: 'Gain Ratio (A)', answer: 0.0606, margin: 0.001,
        explanation: '$\\text{SplitInfo}(A) = -0.6\\log_2 0.6 - 0.4\\log_2 0.4 \\approx 0.9710 \\Rightarrow \\text{GainRatio}(A) = \\frac{0.05887}{0.97095} \\approx 0.0606$.'
      },
      {
        num: 6, pts: 1.2, type: 'numeric', prompt: 'Gain Ratio (B)', answer: 0.0803, margin: 0.001,
        explanation: '$\\text{SplitInfo}(B) = -0.4\\log_2 0.4 - 0.3\\log_2 0.3 - 0.3\\log_2 0.3 \\approx 1.5710 \\Rightarrow \\text{GainRatio}(B) = \\frac{0.12612}{1.57095} \\approx 0.0803$.'
      },
      {
        num: 7, pts: 1.2, type: 'tf',
        prompt: 'Xác định Đúng / Sai cho nhận định về thuật toán CART:',
        options: ['Nếu xây dựng cây quyết định theo thuật toán CART, bạn sẽ chọn thuộc tính tiếp theo để chia là A.'],
        tf: [false],
        explanation: 'CART chọn thuộc tính có $\\text{Gini}_{\\text{split}}$ **NHỎ NHẤT**. Vì $\\text{Gini}(B) = 0.5958 < \\text{Gini}(A) = 0.6292$, CART chọn **B** $\\Rightarrow$ **Sai**.'
      },
      {
        num: 8, pts: 1.2, type: 'tf',
        prompt: 'Xác định Đúng / Sai cho nhận định về thuật toán ID3:',
        options: ['Nếu xây dựng cây quyết định theo thuật toán ID3, bạn sẽ chọn thuộc tính tiếp theo để chia là A.'],
        tf: [false],
        explanation: 'ID3 chọn thuộc tính có **IG LỚN NHẤT**. Vì $\\text{IG}(B) = 0.1261 > \\text{IG}(A) = 0.0589$, ID3 chọn **B** $\\Rightarrow$ **Sai**.'
      },
      {
        num: 9, pts: 1.2, type: 'tf',
        prompt: 'Xác định Đúng / Sai cho nhận định về thuật toán C4.5:',
        options: ['Nếu xây dựng cây quyết định theo thuật toán C4.5, bạn sẽ chọn thuộc tính tiếp theo để chia là A.'],
        tf: [false],
        explanation: 'C4.5 chọn thuộc tính có **Gain Ratio LỚN NHẤT**. Vì $\\text{GainRatio}(B) = 0.0803 > \\text{GainRatio}(A) = 0.0606$, C4.5 vẫn chọn **B** $\\Rightarrow$ **Sai**.'
      }
    ]
  }
];
