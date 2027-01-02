window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-04',
  number: 4,
  shortTitle: 'Luật kết hợp',
  title: 'Bài 4: Luật kết hợp — Khái niệm, Công thức & Ví dụ trong slide',
  sourceFile: '4. Luat ket hop.pdf',
  summary: 'Đề cương thi cuối kỳ — Phần I (Luật kết hợp): khái niệm tập phổ biến / luật mạnh, công thức Support–Confidence–Lift–Conviction, chạy tay Apriori và FP-Growth.',
  sections: [
    {
      id: 'b4-concepts',
      title: 'Các khái niệm PHẢI NHỚ (theo 4. Luat ket hop.pdf)',
      blocks: [
        {
          type: 'table',
          caption: '8 khái niệm cốt lõi của Khai phá Luật kết hợp (Slide 10–64)',
          headers: ['Khái niệm', 'Hiểu rõ bản chất & Lưu ý khi thi'],
          rows: [
            ['**Tập mục (Itemset) & Giao dịch**', 'Mỗi hóa đơn $T \\in D$ là tập con các mặt hàng $I$; $k$-itemset là tập mục gồm $k$ mặt hàng.'],
            ['**Tập phổ biến (Frequent Itemset)**', 'Tập mục $X$ có độ hỗ trợ $\\text{sup}(X) \\ge \\text{minsup}$ (hoặc $\\text{rsup}(X) \\ge \\text{minsup}$).'],
            ['**Luật kết hợp ($X \\to Y$)**', 'Biểu diễn quan hệ kéo theo giữa 2 tập mục rời nhau ($X \\cap Y = \\emptyset$). $X$: vế trái; $Y$: vế phải.'],
            ['**Luật mạnh (Strong Rule)**', 'Luật thỏa đồng thời cả 2 ngưỡng: $\\text{sup}(X \\to Y) \\ge \\text{minsup}$ **và** $\\text{conf}(X \\to Y) \\ge \\text{minconf}$.'],
            ['**2 bước khai phá luật kết hợp**', 'Bước 1: Tìm mọi tập phổ biến (**tốn thời gian nhất**). Bước 2: Sinh luật mạnh từ các tập phổ biến.'],
            ['**Thuật toán Apriori**', 'Duyệt theo chiều rộng (BFS), sinh ứng viên $C^{(k)}$ bằng **Join + Prune** nhờ nguyên lý đơn điệu ngược; nhược điểm là **quét CSDL nhiều lần**.'],
            ['**Thuật toán FP-Growth**', 'Nén CSDL vào cây **FP-Tree**, **quét CSDL đúng 2 lần**, **KHÔNG sinh ứng viên**. Xây cây sắp **GIẢM DẦN**, khai phá duyệt **TĂNG DẦN**.'],
            ['**Đánh giá độ thú vị (Lift / Conviction)**', 'Luật đạt `minsup` và `minconf` vẫn có thể vô nghĩa nếu $P(Y)$ vốn đã rất cao $\\Rightarrow$ phải kiểm tra bằng **Lift** (và Conviction).']
          ]
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/apriori-pruning.gif',
          title: 'Apriori cắt tỉa trên giàn tập mục (Slide 29–30 · minsup = 3)',
          caption: 'Khi `{AC}` và `{CD}` có $\\text{sup} = 2 < 3$, toàn bộ nhánh tập cha chứa chúng bị loại ngay.'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/fptree-diagram.svg',
          title: 'Cây FP-Tree & Cây chiếu chọn điều kiện T_D (Slide 48 & 52)',
          caption: 'Xây cây sắp **GIẢM DẦN** support để gộp nhánh tối đa; khai phá duyệt **TĂNG DẦN**.'
        }
      ]
    },
    {
      id: 'b4-formulas',
      title: '6 Công thức RÕ RÀNG cần thuộc (tách riêng từng công thức)',
      blocks: [
        {
          type: 'formula',
          name: 'Công thức Luật kết hợp & Đánh giá luật (Slide 12–64)',
          items: [
            {
              label: 'Công thức 1 — Độ hỗ trợ tuyệt đối ($\\text{sup}$) & tương đối ($\\text{rsup}$) của tập mục $X$',
              tex: '\\text{sup}(X, D) = \\big|\\{T \\in D : X \\subseteq T\\}\\big|, \\qquad \\text{rsup}(X, D) = \\frac{\\text{sup}(X, D)}{|D|}',
              desc: 'Trong đó: $|D|$ là tổng số giao dịch trong CSDL $D$.'
            },
            {
              label: 'Công thức 2 — Độ hỗ trợ của luật $X \\to Y$ (tính chất ĐỐI XỨNG)',
              tex: '\\text{sup}(X \\to Y) = \\text{sup}(X \\cup Y) = \\text{sup}(Y \\to X)',
              desc: 'Số giao dịch (hoặc tỷ lệ giao dịch) chứa đồng thời cả $X$ và $Y$.'
            },
            {
              label: 'Công thức 3 — Độ tin cậy của luật $X \\to Y$ (KHÔNG đối xứng)',
              tex: '\\text{conf}(X \\to Y) = \\frac{\\text{sup}(X \\cup Y)}{\\text{sup}(X)} = P(Y \\mid X)',
              desc: 'Mẫu số là $\\text{sup}(X)$ của vế trái $\\Rightarrow$ nhìn chung $\\text{conf}(X \\to Y) \\neq \\text{conf}(Y \\to X)$.'
            },
            {
              label: 'Công thức 4 — Nguyên lý đơn điệu ngược (Apriori) & Cắt tỉa sinh luật',
              tex: 'X \\subseteq Y \\implies \\text{sup}(X) \\ge \\text{sup}(Y); \\qquad Z \\subset Y \\subset F \\implies \\text{conf}(Z \\to F\\setminus Z) \\le \\text{conf}(Y \\to F\\setminus Y)',
              desc: 'Tập con không phổ biến $\\Rightarrow$ mọi tập cha không phổ biến. Luật vế trái $Y$ trượt `minconf` $\\Rightarrow$ mọi tập con thực sự $Z \\subset Y$ cũng trượt.'
            },
            {
              label: 'Công thức 5 — Độ đo Lift (tính chất ĐỐI XỨNG)',
              tex: '\\text{lift}(X \\to Y) = \\frac{\\text{conf}(X \\to Y)}{P(Y)} = \\frac{P(X \\cup Y)}{P(X)\\,P(Y)}',
              desc: '**$\\text{lift} > 1$**: tương quan dương (hữu ích); **$= 1$**: độc lập; **$< 1$**: tương quan âm (không nên dùng). Phải dùng xác suất tương đối $P(\\cdot)$!'
            },
            {
              label: 'Công thức 6 — Độ đo Conviction (KHÔNG đối xứng)',
              tex: '\\text{Conviction}(X \\to Y) = \\frac{1 - P(Y)}{1 - \\text{conf}(X \\to Y)}',
              desc: '$= 1$: độc lập; $< 1$: ít ý nghĩa; càng lớn càng mạnh (điều kiện chặt hơn Lift).'
            }
          ]
        }
      ]
    },
    {
      id: 'b4-examples',
      title: 'Ví dụ chuẩn lấy trực tiếp từ slide 4. Luat ket hop.pdf',
      blocks: [
        {
          type: 'example',
          title: 'Ví dụ 1 — Chạy tay Apriori & tính sup/conf trên CSDL D (Slide 12, 17, 31–36)',
          problem: 'CSDL $D$ ($|D|=6$, $\\text{minsup}=3$): $T_1=\\{A,B,D,E\\}$, $T_2=\\{B,C,E\\}$, $T_3=\\{A,B,D,E\\}$, $T_4=\\{A,B,C,E\\}$, $T_5=\\{A,B,C,D,E\\}$, $T_6=\\{B,C,D\\}$. Tìm các tập phổ biến bằng Apriori và tính $\\text{sup}, \\text{conf}$ của $BC \\to E$.',
          steps: [
            '**Mức 1**: đếm $F^{(1)} = \\{A(4),\\; B(6),\\; C(4),\\; D(4),\\; E(5)\\}$ (đều $\\ge 3$).',
            '**Mức 2**: ghép $\\binom{5}{2} = 10$ cặp, quét CSDL loại **`AC(2)`** và **`CD(2)`** $\\Rightarrow F^{(2)}$ còn 8 cặp.',
            '**Mức 3 (Join + Prune)**: ghép $F^{(2)}$ ra `ABD, ABE, ADE, BCD, BCE, BDE`. Kiểm tra `HasInfrequentSubset`: **loại ngay `BCD`** trước khi quét CSDL vì $CD \\notin F^{(2)}$. Quét 5 tập còn lại: cả 5 đều đạt $\\ge 3$.',
            '**Mức 4**: ghép $ABD \\bowtie ABE \\to \\{ABDE\\}$ (đủ 4 tập con trong $F^{(3)}$), quét ra $ABDE(3) \\Rightarrow F^{(4)} = \\{ABDE\\}$. Tổng **19 tập phổ biến**.',
            '**Tính luật $BC \\to E$ (CT 2–3)**: $\\text{sup}(BCE) = 3$ ($T_2, T_4, T_5$); $\\text{sup}(BC) = 4$ ($T_2, T_4, T_5, T_6$) $\\Rightarrow \\text{conf}(BC \\to E) = \\frac{3}{4} = 75\\%$.'
          ],
          result: '19 tập phổ biến; luật $BC \\to E$ có $\\text{sup}=3\\,(50\\%),\\; \\text{conf}=75\\%$.'
        },
        {
          type: 'example',
          title: 'Ví dụ 2 — Xây cây FP-Tree & Chiếu chọn theo mục D (Slide 45–52)',
          problem: 'Dùng cùng CSDL $D$ ($\\text{minsup}=3$). Xây FP-Tree và khai phá cho mục $y = D$.',
          steps: [
            '**Quét 1**: sắp các mục **GIẢM DẦN** theo support: $B(6),\\; E(5),\\; A(4),\\; C(4),\\; D(4)$.',
            '**Quét 2**: sắp lại 6 hóa đơn: $T_1=BEAD,\\; T_2=BEC,\\; T_3=BEAD,\\; T_4=BEAC,\\; T_5=BEACD,\\; T_6=BCD$ rồi chèn từ gốc $\\emptyset$.',
            '**Khai phá (duyệt TĂNG DẦN, bắt đầu từ $y=D$)**: gom 3 nhánh kết thúc tại $D$: $BC(1),\\; BEAC(1),\\; BEA(2)$. Ghi nhận $\\{D\\}(4)$.',
            '**Loại mục không phổ biến trong $T_D$**: tổng đếm của $C$ là $1 + 1 = 2 < 3 \\Rightarrow$ **loại $C$**. Cây $T_D$ chỉ còn 1 đường thẳng $B(4) - E(3) - A(3)$ $\\Rightarrow$ sinh ngay 7 tập phổ biến kèm $D$ với $\\text{sup} = \\min$: $DB(4),\\; DE(3),\\; DA(3),\\; DBE(3),\\; DBA(3),\\; DEA(3),\\; DBEA(3)$.'
          ],
          result: 'Chỉ cần **2 lần quét CSDL**, không phải sinh tập ứng viên.'
        },
        {
          type: 'example',
          title: 'Ví dụ 3 — Bẫy Confidence & Kiểm tra Lift trên AllElectronics (Slide 63)',
          problem: 'Trong $|D|=10.000$ hóa đơn: $6.000$ mua `games`, $7.500$ mua `videos`, $4.000$ mua cả hai (`minsup = 30%`, `minconf = 60%`). Đánh giá luật `games → videos`.',
          steps: [
            '$\\text{rsup} = \\frac{4000}{10000} = 40\\% \\ge 30\\%$; $\\text{conf} = \\frac{4000}{6000} = 66.67\\% \\ge 60\\%$ $\\Rightarrow$ đạt **luật mạnh**.',
            '**Kiểm tra Lift (CT 5)**: $P(\\text{games})=0.60,\\; P(\\text{videos})=0.75,\\; P(\\text{cả hai})=0.40 \\Rightarrow \\text{lift} = \\frac{0.40}{0.60 \\times 0.75} \\approx 0.89 < 1$.'
          ],
          result: '$\\text{lift} = 0.89 < 1$ (**tương quan âm**): mua `games` còn làm giảm xác suất mua `videos` so với mức nền $75\\%$.'
        },
        {
          type: 'tip',
          title: 'Bẫy hay gặp khi thi Bài 4',
          items: [
            'Tính **Lift** phải dùng xác suất tương đối $P(\\cdot)$ (nếu dùng số đếm tuyệt đối phải nhân thêm $|D|$ ở tử số).',
            'FP-Growth: **xây cây** sắp **GIẢM DẦN**, **khai phá** duyệt **TĂNG DẦN**; trên 1 đường thẳng lấy **`min`** tần suất.',
            '**Lift** đối xứng; **Confidence** và **Conviction** không đối xứng.'
          ]
        }
      ]
    }
  ]
});
