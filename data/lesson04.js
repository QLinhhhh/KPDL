window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-04',
  number: 4,
  shortTitle: 'Luật kết hợp',
  title: 'Bài 4: Khai phá mẫu phổ biến và Luật kết hợp (Association Rules)',
  sourceFile: '4. Luat ket hop.pdf',
  summary: 'Hiểu bản chất bài toán phân tích giỏ hàng: Support & Confidence, vì sao Apriori cắt tỉa được nhánh trên dàn tập mục, cách FP-Growth nén CSDL vào cây chỉ với 2 lần quét, và tại sao phải kiểm tra lại luật bằng Lift / Conviction.',
  objectives: [
    'Tính nhanh và chính xác độ hỗ trợ ($\\text{sup}, \\text{rsup}$) và độ tin cậy ($\\text{conf}$) cho tập mục và luật $X \\to Y$.',
    'Hiểu nguyên lý đơn điệu ngược để chạy tay thuật toán **Apriori** (Join + Prune) và cắt tỉa khi sinh luật mạnh.',
    'Dựng cây **FP-Tree** (sắp giảm dần, quét đúng 2 lần) và chiếu chọn đệ quy **FP-Growth** (duyệt tăng dần).',
    'Nhận diện "luật mạnh nhưng vô nghĩa" qua ví dụ AllElectronics và tính đúng **Lift, Conviction, Improve**.'
  ],
  sections: [
    {
      id: 'arm-concepts',
      title: 'Khái niệm cơ bản: Support, Confidence & 2 bước khai phá',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Khi đi siêu thị, ta muốn tìm luật dạng **"Nếu khách mua $X$ thì rất dễ mua thêm $Y$"** ($X \\to Y$, với $X$ và $Y$ không trùng món nào: $X \\cap Y = \\emptyset$). Để luật có giá trị, cần 2 điều kiện: (1) Combo $X \\cup Y$ phải có **đủ nhiều người mua** (**Support**); (2) Trong số người mua $X$, **tỷ lệ mua thêm $Y$ phải cao** (**Confidence**).'
        },
        {
          type: 'formula',
          name: 'Công thức Độ hỗ trợ (Support) & Độ tin cậy (Confidence)',
          items: [
            {
              label: 'Độ hỗ trợ tuyệt đối & tương đối của tập mục $X$ trong CSDL $D$',
              tex: '\\text{sup}(X, D) = \\big|\\{T \\in D : X \\subseteq T\\}\\big|, \\qquad \\text{rsup}(X, D) = \\frac{\\text{sup}(X, D)}{|D|}',
              desc: 'Tập mục $X$ gọi là **phổ biến (frequent)** nếu $\\text{sup}(X, D) \\ge \\text{minsup}$.'
            },
            {
              label: 'Độ hỗ trợ & Độ tin cậy của luật kết hợp $X \\to Y$ ($X \\cap Y = \\emptyset$)',
              tex: '\\text{sup}(X \\to Y) = \\text{sup}(X \\cup Y), \\qquad \\text{conf}(X \\to Y) = \\frac{\\text{sup}(X \\cup Y)}{\\text{sup}(X)} = P(Y \\mid X)',
              desc: 'Luật đạt chuẩn (**mạnh & phổ biến**) khi đồng thời $\\text{sup}(X \\to Y) \\ge \\text{minsup}$ và $\\text{conf}(X \\to Y) \\ge \\text{minconf}$.'
            }
          ],
          note: '**Phân biệt**: $\\text{sup}(X \\to Y) = \\text{sup}(Y \\to X)$ (**đối xứng**), nhưng $\\text{conf}(X \\to Y) \\neq \\text{conf}(Y \\to X)$ (**không đối xứng** vì mẫu số phụ thuộc vế trái $X$). Quy trình gồm **2 bước**: (1) Tìm mọi tập phổ biến (**tốn thời gian nhất**); (2) Sinh luật mạnh từ các tập phổ biến.'
        },
        {
          type: 'example',
          title: 'CSDL giao dịch chuẩn D (6 hóa đơn, minsup = 3) — Dùng xuyên suốt Bài 4',
          problem: '$I = \\{A, B, C, D, E\\}$, $|D| = 6$: $T_1=\\{A,B,D,E\\}$, $T_2=\\{B,C,E\\}$, $T_3=\\{A,B,D,E\\}$, $T_4=\\{A,B,C,E\\}$, $T_5=\\{A,B,C,D,E\\}$, $T_6=\\{B,C,D\\}$. Tính $\\text{sup}$ và $\\text{conf}$ của luật $BC \\to E$ và $AD \\to BE$.',
          steps: [
            'Toàn bộ **19 tập phổ biến** ($\\text{sup} \\ge 3$): $\\text{sup}=6$: $\\{B\\}$; $\\text{sup}=5$: $\\{E, BE\\}$; $\\text{sup}=4$: $\\{A, C, D, AB, AE, BC, BD, ABE\\}$; $\\text{sup}=3$: $\\{AD, CE, DE, ABD, ADE, BCE, BDE, ABDE\\}$.',
            'Luật $BC \\to E$: $\\text{sup}(BCE) = 3$ (ở $T_2, T_4, T_5$); $\\text{sup}(BC) = 4$ (ở $T_2, T_4, T_5, T_6$) $\\Rightarrow \\text{conf}(BC \\to E) = \\frac{3}{4} = 75\\%$.',
            'Luật $AD \\to BE$: $\\text{sup}(ABDE) = 3$ ($T_1, T_3, T_5$); $\\text{sup}(AD) = 3$ ($T_1, T_3, T_5$) $\\Rightarrow \\text{conf}(AD \\to BE) = \\frac{3}{3} = 100\\%$.'
          ],
          result: '$BC \\to E$ có $\\text{sup}=3,\\; \\text{conf}=75\\%$; $AD \\to BE$ có $\\text{sup}=3,\\; \\text{conf}=100\\%$.'
        }
      ]
    },
    {
      id: 'arm-apriori',
      title: 'Thuật toán Apriori: Nguyên lý cắt tỉa & Sinh luật mạnh',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Nếu cửa hàng có $100$ mặt hàng thì có tới $2^{100} - 1 \\approx 1.27 \\times 10^{30}$ tổ hợp — đếm vét cạn (*Brute-force*) không đời nào xong! **Apriori** dùng một mẹo cực thông minh: *"Nếu combo nhỏ `{C, D}` đã bán ế (không phổ biến), thì mọi combo lớn hơn chứa `{C, D}` như `{B, C, D}` chắc chắn còn ế hơn $\\Rightarrow$ gạch bỏ ngay khỏi cần đếm!"*'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/apriori-pruning.gif',
          title: 'Mô phỏng Apriori cắt tỉa dàn tập mục trên CSDL D (minsup = 3)',
          caption: 'Ngay khi phát hiện `{AC}` và `{CD}` có $\\text{sup} = 2 < 3$, toàn bộ nhánh tập cha (`ABC`, `ACD`, `BCD`, `ABCD`) bị cắt bỏ trước khi quét CSDL.'
        },
        {
          type: 'formula',
          name: 'Nguyên lý đơn điệu ngược (Anti-monotonicity) & Quy tắc cắt tỉa luật',
          items: [
            {
              label: 'Nguyên lý Apriori (tập càng lớn, support càng giảm)',
              tex: 'X \\subseteq Y \\implies \\text{sup}(X, D) \\ge \\text{sup}(Y, D)',
              desc: '**Hệ quả 1**: $Y$ phổ biến $\\Rightarrow$ mọi tập con $X \\subseteq Y$ đều phổ biến. **Hệ quả 2**: $X$ không phổ biến $\\Rightarrow$ mọi tập cha $Y \\supseteq X$ đều không phổ biến (cắt tỉa duyệt theo chiều rộng BFS).'
            },
            {
              label: 'Cắt tỉa khi sinh luật mạnh từ tập phổ biến $F$',
              tex: 'Z \\subset Y \\subset F \\implies \\text{conf}(Z \\to F \\setminus Z) = \\frac{\\text{sup}(F)}{\\text{sup}(Z)} \\le \\frac{\\text{sup}(F)}{\\text{sup}(Y)} = \\text{conf}(Y \\to F \\setminus Y)',
              desc: 'Nếu luật $Y \\to F \\setminus Y$ đã trượt $\\text{minconf}$ thì mọi tập con thực sự $Z \\subset Y$ ở vế trái **cũng chắc chắn trượt** $\\Rightarrow$ cắt bỏ luôn!'
            }
          ]
        },
        {
          type: 'guide',
          title: '3 bước lặp của thuật toán Apriori (AprioriGen + HasInfrequentSubset)',
          steps: [
            '**Khởi tạo**: Quét CSDL tìm $F^{(1)}$ (các mục đơn có $\\text{sup} \\ge \\text{minsup}$).',
            '**Sinh & tỉa ứng viên (`AprioriGen`)**: Ghép cặp 2 tập trong $F^{(k-1)}$ giống nhau ở **$k - 2$ phần tử đầu** để tạo ứng viên $C$ cỡ $k$. Kiểm tra `HasInfrequentSubset`: nếu có bất kỳ tập con $(k-1)$ phần tử nào của $C$ không nằm trong $F^{(k-1)}$ $\\Rightarrow$ **loại ngay $C$**.',
            '**Đếm & lọc**: Quét CSDL đếm các ứng viên còn lại, giữ $F^{(k)} = \\{C : \\text{sup}(C) \\ge \\text{minsup}\\}$. Lặp tăng $k$ đến khi rỗng.'
          ]
        },
        {
          type: 'example',
          title: 'Chạy tay Apriori trên CSDL D (minsup = 3)',
          problem: 'Tìm tất cả tập phổ biến từ 6 hóa đơn $D$ bằng Apriori.',
          steps: [
            '**Mức 1**: $A(4), B(6), C(4), D(4), E(5)$ đều $\\ge 3 \\Rightarrow F^{(1)} = \\{A, B, C, D, E\\}$.',
            '**Mức 2**: $C^{(2)}$ có $\\binom{5}{2} = 10$ cặp $\\to$ quét CSDL loại **`AC(2)`** và **`CD(2)`** $\\Rightarrow F^{(2)}$ còn 8 cặp.',
            '**Mức 3**: Ghép $F^{(2)}$ ra $\\{ABD, ABE, ADE, BCD, BCE, BDE\\}$. Loại ngay **`BCD`** trước khi quét CSDL vì tập con $CD \\notin F^{(2)}$! Quét 5 tập còn lại: tất cả đều đạt $\\ge 3$.',
            '**Mức 4**: Ghép $ABD \\bowtie ABE \\to C^{(4)} = \\{ABDE\\}$ (đủ 4 tập con 3-mục trong $F^{(3)}$). Quét CSDL: $ABDE(3) \\Rightarrow F^{(4)} = \\{ABDE\\}$. Dừng!'
          ],
          result: 'Đủ 19 tập phổ biến; tiết kiệm việc quét toàn bộ các tập cha của `AC` và `CD`.'
        }
      ]
    },
    {
      id: 'arm-fpgrowth',
      title: 'Thuật toán FP-Growth: Nén bằng FP-Tree, không sinh ứng viên',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Điểm yếu của Apriori là phải **quét CSDL lặp đi lặp lại** ở mỗi mức $k$ và sinh hàng triệu ứng viên. **FP-Growth** giải quyết bằng cách nén toàn bộ hóa đơn vào một cây gọn nhẹ gọi là **FP-Tree** (chỉ quét CSDL **đúng 2 lần**!), những hóa đơn có chung món phổ biến sẽ **dùng chung nhánh cây**, rồi tách từng nhánh để khai phá đệ quy.'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/fptree-diagram.svg',
          title: 'Cấu trúc cây FP-Tree của CSDL D & Cây chiếu chọn điều kiện T_D',
          caption: 'Mẹo cực dễ nhớ: **Xây cây** sắp **GIẢM DẦN** (món mua nhiều nằm gần gốc để gộp nhánh tối đa); **Khai phá** duyệt **TĂNG DẦN** từ lá lên gốc.'
        },
        {
          type: 'guide',
          title: '2 giai đoạn của FP-Growth',
          steps: [
            '**Quét CSDL lần 1**: đếm support từng mục, loại mục $< \\text{minsup}$ và **sắp GIẢM DẦN theo support**.',
            '**Quét CSDL lần 2 (`BuildFPTree`)**: sắp lại mỗi hóa đơn theo thứ tự giảm dần trên rồi chèn từ gốc $\\emptyset$ (trùng nhánh thì tăng bộ đếm `+1`, nối các nút cùng tên bằng `node-link`).',
            '**Khai phá đệ quy (`FPGrowth`)**: duyệt từng mục $y$ theo thứ tự **TĂNG DẦN theo support**. Gom tất cả đường đi từ gốc tới $y$ (nhân tần suất của $y$) để tạo cây chiếu chọn $T_y$, loại các mục có tổng đếm $< \\text{minsup}$.',
            '**Trường hợp dừng (`IsPath`)**: khi cây $T_y$ chỉ còn **1 đường thẳng duy nhất**, mọi tập con $Y$ trên đường đó ghép với $y$ đều là tập phổ biến với $\\text{sup} = \\min_{x \\in Y} \\text{cnt}(x)$.'
          ]
        },
        {
          type: 'example',
          title: 'Khai phá nhánh y = D trên cây FP-Tree của CSDL D (minsup = 3)',
          problem: 'Thứ tự giảm dần support: $B(6), E(5), A(4), C(4), D(4)$. Khai phá cho mục đầu tiên khi duyệt tăng dần: $y = D$.',
          steps: [
            'Các hóa đơn sau khi sắp giảm dần: $T_1=BEAD,\\; T_2=BEC,\\; T_3=BEAD,\\; T_4=BEAC,\\; T_5=BEACD,\\; T_6=BCD$.',
            'Nhánh kết thúc ở $D$ có 3 đường: $BC(1),\\; BEAC(1),\\; BEA(2)$. Ghi nhận tập $\\{D\\}(4)$.',
            'Dựng cây chiếu chọn $T_D$: tổng đếm của $C$ là $1 + 1 = 2 < 3 \\Rightarrow$ **loại $C$**!',
            'Cây $T_D$ chỉ còn đúng 1 đường thẳng $B(4) - E(3) - A(3) \\Rightarrow$ sinh ngay 7 tổ hợp với $D$: $DB(4),\\; DE(3),\\; DA(3),\\; DBE(3),\\; DBA(3),\\; DEA(3),\\; DBEA(3)$.'
          ],
          result: 'Lặp tương tự cho $C, A, E, B$ thu đủ 19 tập phổ biến chỉ với **2 lần quét CSDL**.'
        },
        {
          type: 'table',
          caption: 'So sánh nhanh các thuật toán khai phá tập phổ biến',
          headers: ['Thuật toán', 'Cơ chế chính', 'Ưu / Nhược điểm'],
          rows: [
            ['**Apriori**', 'Duyệt BFS, sinh ứng viên $C^{(k)}$, quét CSDL **nhiều lần**.', 'Dễ hiểu, dễ cài; nhưng tốn thời gian quét & bùng nổ ứng viên khi `minsup` nhỏ.'],
            ['**FP-Growth**', 'Nén vào FP-Tree (**quét đúng 2 lần**), không sinh ứng viên.', 'Rất nhanh; nhưng FP-Tree có thể không vừa RAM nếu CSDL quá lớn.'],
            ['**ECLAT**', 'Lưu theo **chiều dọc (vertical)**, đếm support bằng **giao TID-set**.', 'Tránh quét lại CSDL ngang nhiều lần.'],
            ['**H-Mine / DIC / LCM**', 'H-Mine (*hyper-linked*), DIC (đếm động), LCM (**tập phổ biến đóng**).', 'Tối ưu thêm bộ nhớ, số lần quét và biểu diễn gọn tập phổ biến.']
          ]
        }
      ]
    },
    {
      id: 'arm-eval-apps',
      title: 'Đánh giá luật thú vị (Lift, Conviction, Improve) & Ứng dụng',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Coi chừng bẫy của Confidence! Giả sử $75\\%$ khách vào quán vốn đã mua *trà đá*. Nếu có luật `Phở → Trà đá` đạt $\\text{conf} = 66\\%$, nghe có vẻ cao nhưng thực ra người ăn phở lại **ít gọi trà đá hơn mức trung bình** ($66\\% < 75\\%$). Vì vậy ta cần **Lift** để đo xem $A$ có thực sự **kéo tăng** khả năng mua $B$ hay không!'
        },
        {
          type: 'formula',
          name: '3 độ đo đánh giá độ thú vị của luật kết hợp',
          items: [
            {
              label: '1. Lift (đối xứng: $\\text{lift}(A \\to B) = \\text{lift}(B \\to A)$)',
              tex: '\\text{lift}(A \\to B) = \\frac{\\text{conf}(A \\to B)}{P(B)} = \\frac{P(A \\cup B)}{P(A)\\,P(B)}',
              desc: '$\\text{lift} > 1$: tương quan **dương** (hữu ích); $\\text{lift} = 1$: độc lập; $\\text{lift} < 1$: tương quan **âm** (gây hiểu lầm).'
            },
            {
              label: '2. Conviction (KHÔNG đối xứng, miền $[0, +\\infty)$)',
              tex: '\\text{Conviction}(A \\to B) = \\frac{P(A)\\,P(\\bar{B})}{P(A \\cap \\bar{B})} = \\frac{1 - P(B)}{1 - \\text{conf}(A \\to B)}',
              desc: '$= 1$: độc lập; $< 1$: ít ý nghĩa; càng lớn càng tốt (lưu ý slide: điều kiện **quá chặt / strict**).'
            },
            {
              label: '3. Improve',
              tex: '\\text{Improve}(A \\to B) = P(B \\mid A) - P(B)',
              desc: 'Đo trực tiếp mức tăng xác suất của $B$ khi có thêm điều kiện $A$.'
            }
          ]
        },
        {
          type: 'example',
          title: 'Phản ví dụ kinh điển AllElectronics: Luật mạnh nhưng vô nghĩa',
          problem: 'Trong $10.000$ giao dịch: $6.000$ mua `games`, $7.500$ mua `videos`, $4.000$ mua cả hai. Cho $\\text{minsup}=30\\%,\\; \\text{minconf}=60\\%$. Đánh giá luật `games → videos`.',
          steps: [
            '$\\text{rsup}(\\text{games} \\to \\text{videos}) = \\frac{4000}{10000} = 40\\% \\ge 30\\%$ (phổ biến).',
            '$\\text{conf}(\\text{games} \\to \\text{videos}) = \\frac{4000}{6000} = 66.67\\% \\ge 60\\%$ (**luật mạnh**!).',
            'Nhưng xác suất nền $P(\\text{videos}) = \\frac{7500}{10000} = 75\\% > 66.67\\%$.',
            '$\\text{lift}(\\text{games} \\to \\text{videos}) = \\frac{0.40}{0.60 \\times 0.75} \\approx 0.89 < 1$ (**tương quan âm**!).'
          ],
          result: 'Luật vượt cả `minsup` và `minconf` nhưng $\\text{lift} = 0.89 < 1$ $\\Rightarrow$ **KHÔNG thú vị**, mua `games` còn làm giảm khả năng mua `videos`!'
        },
        {
          type: 'list',
          title: '4 cấp độ phân tích dữ liệu & Ứng dụng Churn Prediction',
          items: [
            '**4 cấp độ (tăng dần giá trị)**: (1) **Descriptive** (*Chuyện gì đã xảy ra?*) $\\to$ (2) **Diagnostic** (*Tại sao?*) $\\to$ (3) **Predictive** (*Sẽ xảy ra gì?*) $\\to$ (4) **Prescriptive** (*Nên làm gì?*).',
            '**Dự báo rời dịch vụ (Churn Prediction)**: dữ liệu viễn thông mất cân bằng cực nặng $\\Rightarrow$ khai phá luật hiếm cho lớp dương, lọc bằng **Conviction**; ưu điểm lớn là mô hình **Whitebox** (con người đọc hiểu và sửa luật được).'
          ]
        },
        {
          type: 'tip',
          title: 'Điểm bẫy hay gặp khi thi Bài 4',
          items: [
            'Tính **Lift** phải dùng **xác suất (độ hỗ trợ tương đối)** — nếu dùng số đếm tuyệt đối phải nhân thêm $|D|$ ở tử!',
            '**FP-Growth**: dựng cây sắp **GIẢM DẦN**, khai phá duyệt **TĂNG DẦN**.',
            'Khi cây chiếu chọn chỉ còn 1 đường thẳng, support tập con $Y$ lấy theo **`min`**, không lấy tổng hay `max`.',
            '**Lift** đối xứng; **Conviction** không đối xứng và có điều kiện **strict**.'
          ]
        }
      ]
    }
  ]
});
