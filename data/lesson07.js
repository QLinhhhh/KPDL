window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-07',
  number: 7,
  shortTitle: 'Cây quyết định (Đọc thêm)',
  title: 'Bài 7: Phân lớp — Cây quyết định (Decision Tree)',
  sourceFile: '6. Phan lop - Doc them (2).pdf',
  summary: 'Chuyên đề chuyên sâu về Cây quyết định: hình dung cách cây cắt không gian thành các hình chữ nhật song song trục, thuật toán Hunt, quy tắc chia cho 4 kiểu thuộc tính, và 4 công thức độ bất thuần chuẩn toán học (Gini, Entropy/IG, Gain Ratio, Error).',
  objectives: [
    'Hiểu trực quan bản chất hình học (biên song song trục tọa độ), tính không duy nhất và 2 pha Induction/Deduction.',
    'Nắm thuật toán **Hunt** và quy tắc chia cho thuộc tính Binary, Nominal, Ordinal (**phải giữ thứ tự**) và Continuous.',
    'Tính chính xác **Gini, $\\text{GINI}_{\\text{split}}$, Entropy, Information Gain, Split Info, Gain Ratio** và **Error**.',
    'Hiểu rõ thiên vị thuộc tính nhiều nhánh (như `Customer ID`) và cách **Gain Ratio (C4.5)** khắc phục.'
  ],
  sections: [
    {
      id: 'dt-intro-hunt',
      title: 'Cây quyết định, Bản chất hình học & Thuật toán Hunt',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: '**Cây quyết định** hoạt động hệt như trò chơi *"Đoán nhân vật 20 câu hỏi"*: ở mỗi nút ta hỏi một câu hỏi Có/Không về **đúng 1 thuộc tính** (VD: `Thu nhập < 80K?`) để thu hẹp dần dữ liệu cho tới khi đi tới **nút lá** — nơi mọi mẫu gần như thuộc cùng 1 nhãn lớp. Về mặt hình học, mỗi câu hỏi là một nhát cắt **song song với trục tọa độ**.'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/decision-tree-split.gif',
          title: 'Mô phỏng Cây quyết định cắt không gian 2D song song trục tọa độ',
          caption: 'Mỗi nút trong ứng với 1 đường cắt thẳng đứng hoặc nằm ngang chia không gian thành các hình chữ nhật thuần khiết ($\\text{Gini} = 0$).'
        },
        {
          type: 'list',
          title: '4 đặc điểm cốt lõi cần nhớ',
          items: [
            '**Pha Quy nạp (Induction)**: xây dựng cây từ tập huấn luyện.',
            '**Pha Suy diễn (Deduction)**: đưa bản ghi mới đi từ **nút gốc** qua các **nút quyết định** đến **nút lá** để lấy nhãn.',
            '**Tính không duy nhất**: có thể có **nhiều cây khác nhau** cùng đạt $100\\%$ trên tập huấn luyện.',
            '**Biên song song trục**: mỗi lần chia chỉ xét 1 thuộc tính $\\Rightarrow$ tạo các vùng chữ nhật rời nhau.'
          ]
        },
        {
          type: 'guide',
          title: 'Thuật toán nền tảng Hunt (cơ sở cho ID3, C4.5, CART, SLIQ, SPRINT)',
          steps: [
            'Gọi $D_t$ là tập các mẫu đi tới nút $t$.',
            'Nếu mọi mẫu trong $D_t$ đều thuộc **cùng 1 lớp $y_t$** $\\Rightarrow$ $t$ trở thành **nút lá** mang nhãn $y_t$.',
            'Nếu $D_t$ vẫn còn nhiều lớp trộn lẫn $\\Rightarrow$ chọn thuộc tính chia tốt nhất tách $D_t$ thành các tập con, rồi gọi đệ quy.',
            '**Điều kiện dừng mở rộng**: dừng khi mọi mẫu cùng lớp, HOẶC mọi mẫu có **giá trị thuộc tính y hệt nhau** (không chia tiếp được), HOẶC gặp điều kiện **dừng sớm**.'
          ]
        },
        {
          type: 'example',
          title: 'Dựng cây & Dự đoán trên tập Defaulted Borrower (10 khách hàng)',
          problem: '10 khách hàng gồm `Home Owner`, `Marital Status`, `Annual Income` và nhãn `Defaulted` ($7$ No, $3$ Yes: ID 5 `[No, Divorced, 95K]`, ID 8 `[No, Single, 85K]`, ID 10 `[No, Single, 90K]`). Dự đoán mẫu mới `(No, Married, 80K)`.',
          steps: [
            'Nút gốc `(7 No, 3 Yes)` chia theo `Home Owner`: nhánh `Yes` có `(3 No, 0 Yes)` $\\to$ **lá No**; nhánh `No` có `(4 No, 3 Yes)` $\\to$ chia tiếp.',
            'Chia tiếp theo `Marital Status`: nhánh `Married` có `(3 No, 0 Yes)` $\\to$ **lá No**; nhánh `{Single, Divorced}` có `(1 No, 3 Yes)` $\\to$ chia tiếp.',
            'Chia tiếp theo `Annual Income` tại ngưỡng $80\\text{K}$: `< 80K` (ID 3: 70K) $\\to$ **lá No**; `≥ 80K` (ID 5, 8, 10) $\\to$ **lá Yes**.',
            '**Dự đoán mẫu mới `(No, Married, 80K)`**: `Home Owner = No` $\\to$ `Marital Status = Married` $\\to$ gặp ngay **lá No**.'
          ],
          result: 'Dự đoán **No** (không vỡ nợ). Đưa `Marital Status` lên nút gốc vẫn tạo được cây thứ 2 khớp $100\\%$.'
        }
      ]
    },
    {
      id: 'test-conditions',
      title: 'Cách đặt điều kiện chia nhánh cho 4 kiểu thuộc tính',
      blocks: [
        {
          type: 'table',
          caption: 'Quy tắc chia nhiều nhánh (Multi-way) và chia nhị phân (Binary split)',
          headers: ['Kiểu thuộc tính', 'Chia nhiều nhánh (Multi-way)', 'Chia nhị phân (Binary split)'],
          rows: [
            ['**Nhị phân (Binary)**', 'Đúng 2 nhánh.', 'Đúng 2 nhánh.'],
            ['**Định danh (Nominal)**', 'Mỗi giá trị 1 nhánh (`Single / Divorced / Married`).', 'Gom thành **2 tập con bất kỳ** (VD `{Married}` vs. `{Single, Divorced}`).'],
            ['**Thứ bậc (Ordinal)**', 'Mỗi bậc 1 nhánh (`S / M / L / XL`).', 'Gom 2 tập con nhưng **BẮT BUỘC GIỮ THỨ TỰ** (`{S, M}` vs. `{L, XL}` hợp lệ; `{S, L}` vs. `{M, XL}` **SAI**!).'],
            ['**Liên tục (Continuous)**', 'Rời rạc hóa thành nhiều khoảng (*Static*: chia 1 lần từ đầu; *Dynamic*: chia lại tại mỗi nút).', 'So ngưỡng $A < v$ và $A \\ge v$ (duyệt mọi điểm cắt $v$ ứng viên $\\Rightarrow$ tốn công tính hơn).']
          ]
        }
      ]
    },
    {
      id: 'impurity-measures',
      title: '4 Độ đo bất thuần nút: Gini, Entropy, Gain Ratio & Error',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: '**Độ bất thuần (Impurity)** đo độ "lộn xộn" trong một nút. Nếu nút chỉ toàn 1 lớp (thuần khiết $100\\%$) $\\Rightarrow$ độ lộn xộn $= 0$. Nếu các lớp trộn đều nhau $50/50$ $\\Rightarrow$ độ lộn xộn **cao nhất**. Cây quyết định luôn chọn nhát cắt làm giảm độ lộn xộn nhiều nhất!'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/impurity-curves.svg',
          title: 'Đồ thị so sánh Entropy, Gini Index & Classification Error (bài toán 2 lớp)',
          caption: 'Ghi nhớ trực quan tại điểm trộn đều $p = 0.5$: **Entropy đạt đỉnh $1.0$**, còn **Gini và Error chỉ đạt đỉnh $0.5$**; luôn có $\\text{Error} \\le \\text{Gini} \\le \\text{Entropy}$.'
        },
        {
          type: 'formula',
          name: '4 công thức Độ bất thuần và Tiêu chí chọn phép chia tốt nhất',
          items: [
            {
              label: '1. Gini Index (thuật toán CART — chọn $\\text{GINI}_{\\text{split}}$ NHỎ NHẤT)',
              tex: '\\text{Gini}(t) = 1 - \\sum_{i=0}^{c-1} \\big[p_i(t)\\big]^2, \\qquad \\text{GINI}_{\\text{split}} = \\sum_{i=1}^{k} \\frac{n_i}{n}\\,\\text{Gini}(i)',
              desc: 'Với bài toán 2 lớp: $\\text{Gini}(p) = 2p(1-p)$, cực đại bằng **$0.5$** tại $p=0.5$.'
            },
            {
              label: '2. Entropy & Information Gain (thuật toán ID3 — chọn $\\text{Gain}_{\\text{split}}$ LỚN NHẤT)',
              tex: '\\text{Entropy}(t) = -\\sum_{i=0}^{c-1} p_i(t)\\,\\log_2 p_i(t), \\qquad \\text{Gain}_{\\text{split}} = \\text{Entropy}(p) - \\sum_{i=1}^{k} \\frac{n_i}{n}\\,\\text{Entropy}(i)',
              desc: 'Quy ước $0 \\log_2 0 = 0$. Information Gain chính là **Mutual Information** giữa biến lớp và thuộc tính chia.'
            },
            {
              label: '3. Gain Ratio (thuật toán C4.5 — phạt thuộc tính chia quá nhiều nhánh)',
              tex: '\\text{SplitInfo} = -\\sum_{i=1}^{k} \\frac{n_i}{n}\\,\\log_2\\!\\left(\\frac{n_i}{n}\\right), \\qquad \\text{GainRatio} = \\frac{\\text{Gain}_{\\text{split}}}{\\text{SplitInfo}}',
              desc: '$\\text{SplitInfo}$ **chỉ phụ thuộc kích thước nhánh $n_i/n$**, hoàn toàn không phụ thuộc nhãn lớp!'
            },
            {
              label: '4. Classification Error (tỷ lệ lỗi phân loại tại nút $t$)',
              tex: '\\text{Error}(t) = 1 - \\max_i p_i(t)',
              desc: 'Cực đại bằng $1 - \\frac{1}{c}$ khi các lớp bằng nhau ($0.5$ với 2 lớp).'
            }
          ]
        },
        {
          type: 'example',
          title: 'Tính Gini, Entropy, Error trên nút 6 mẫu & GINI_split trên nút 12 mẫu',
          problem: 'Tính độ bất thuần cho 4 nút 2 lớp $(C_1, C_2)$: $(0,6),\\; (1,5),\\; (2,4),\\; (3,3)$. Sau đó tính $\\text{GINI}_{\\text{split}}$ khi chia nút $(7,5)$ thành $N_1=(5,1)$ và $N_2=(2,4)$.',
          steps: [
            'Nút $(0,6)$: $\\text{Gini}=0,\\; \\text{Entropy}=0,\\; \\text{Error}=0$ (thuần khiết tuyệt đối).',
            'Nút $(1,5)$: $\\text{Gini} = 1 - (\\frac{1}{6})^2 - (\\frac{5}{6})^2 = \\frac{10}{36} \\approx 0.278$; $\\text{Entropy} \\approx 0.65$; $\\text{Error} = \\frac{1}{6} \\approx 0.167$.',
            'Nút $(2,4)$: $\\text{Gini} = 1 - (\\frac{2}{6})^2 - (\\frac{4}{6})^2 = \\frac{16}{36} \\approx 0.444$; $\\text{Entropy} \\approx 0.92$; $\\text{Error} = \\frac{1}{3} \\approx 0.333$.',
            'Nút $(3,3)$: $\\text{Gini}=0.500,\\; \\text{Entropy}=1.000,\\; \\text{Error}=0.500$.',
            'Chia $(7,5)$ thành $N_1=(5,1)$ ($n_1=6$) và $N_2=(2,4)$ ($n_2=6$): $\\text{GINI}_{\\text{split}} = \\frac{6}{12}\\cdot\\frac{10}{36} + \\frac{6}{12}\\cdot\\frac{16}{36} = \\frac{13}{36} \\approx 0.361$.'
          ],
          result: '$\\text{GINI}_{\\text{split}} = \\frac{13}{36} \\approx 0.361$.'
        },
        {
          type: 'example',
          title: 'So sánh Multi-way vs. Two-way trên CarType (20 khách hàng)',
          problem: '20 khách hàng ($10\\; C_0,\\; 10\\; C_1$): `Family` $=(1,3)\\;(n=4)$, `Sports` $=(8,0)\\;(n=8)$, `Luxury` $=(1,7)\\;(n=8)$.',
          steps: [
            '**Multi-way** (`Family | Sports | Luxury`): $\\text{Gini}(F)=0.375,\\; \\text{Gini}(S)=0,\\; \\text{Gini}(L)=0.21875 \\Rightarrow \\text{GINI}_{\\text{split}} = \\frac{4}{20}(0.375) + 0 + \\frac{8}{20}(0.21875) = 0.1625 \\approx 0.163$. $\\text{SplitInfo} \\approx 1.52$.',
            '**Two-way 1** (`{Sports, Luxury}: (9,7)` vs. `{Family}: (1,3)`): $\\text{GINI}_{\\text{split}} = \\frac{16}{20}(0.4922) + \\frac{4}{20}(0.375) = 0.46875$; $\\text{SplitInfo} \\approx 0.72$.',
            '**Two-way 2** (`{Sports}: (8,0)` vs. `{Family, Luxury}: (2,10)`): $\\text{GINI}_{\\text{split}} = 0 + \\frac{12}{20}\\cdot\\frac{40}{144} = \\frac{1}{6} \\approx 0.167$; $\\text{SplitInfo} \\approx 0.97$.'
          ],
          result: 'Multi-way có $\\text{GINI}_{\\text{split}}$ thấp hơn nhẹ ($0.163$ vs. $0.167$) nhưng $\\text{SplitInfo}$ lớn hơn hẳn ($1.52$ vs. $0.97$) nên bị phạt khi dùng **Gain Ratio**.'
        }
      ]
    },
    {
      id: 'dt-pros-cons',
      title: 'Ưu/Nhược điểm & Điểm bẫy cần nhớ khi thi',
      blocks: [
        {
          type: 'list',
          title: 'Ưu điểm & Nhược điểm của Cây quyết định',
          items: [
            '**Ưu điểm**: chi phí xây cây thấp; dự đoán **cực nhanh**; dễ diễn giải (whitebox); chống nhiễu tốt; **xử lý tốt thuộc tính dư thừa và không liên quan**.',
            '**Nhược điểm**: vì chia tham lam từng thuộc tính riêng lẻ nên dễ bỏ lỡ **thuộc tính tương tác (*interacting attributes*)**; biên phân tách luôn **song song trục tọa độ**.'
          ]
        },
        {
          type: 'tip',
          title: 'Điểm bẫy hay gặp khi thi Bài 7',
          items: [
            '**Thiên vị nhiều nhánh (`Customer ID`)**: Gini & Information Gain thích cột có quá nhiều giá trị (chia mỗi mẫu 1 nhánh $\\Rightarrow \\text{Entropy}=0$ nhưng vô nghĩa). **Gain Ratio (C4.5)** khắc phục bằng cách chia cho $\\text{SplitInfo}$.',
            '**Đúng cặp thuật toán**: `CART ↔ Gini`; `ID3 ↔ Information Gain`; `C4.5 ↔ Gain Ratio`.',
            '**Ordinal khi chia nhị phân**: PHẢI giữ thứ tự liên tiếp; gom `{Small, Large}` là **SAI**.',
            '**Cực đại 2 lớp ($p=0.5$)**: $\\text{Entropy}=1.0$, nhưng **$\\text{Gini}=0.5$** và **$\\text{Error}=0.5$**.'
          ]
        }
      ]
    }
  ]
});
