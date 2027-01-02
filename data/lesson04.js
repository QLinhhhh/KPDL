window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-04',
  number: 4,
  shortTitle: 'Luật kết hợp',
  title: 'Bài 4: Luật kết hợp (Apriori, FP-Growth & Đánh giá luật)',
  sourceFile: '4. Luat ket hop.pdf',
  summary: 'Trọng tâm thi cuối kỳ (Phần I.10): công thức Support, Confidence, Lift, Conviction; chạy tay Apriori (Join + Prune) và FP-Growth (FP-Tree 2 lần quét).',
  sections: [
    {
      id: 'arm-formulas',
      title: 'Công thức Support, Confidence, Lift & Conviction',
      blocks: [
        {
          type: 'formula',
          name: 'Bộ công thức cốt lõi cho tập mục $X$ và luật $X \\to Y$ ($X \\cap Y = \\emptyset$)',
          items: [
            {
              label: 'Độ hỗ trợ tuyệt đối ($\\text{sup}$) & tương đối ($\\text{rsup}$)',
              tex: '\\text{sup}(X) = \\big|\\{T \\in D : X \\subseteq T\\}\\big|, \\qquad \\text{rsup}(X) = \\frac{\\text{sup}(X)}{|D|}'
            },
            {
              label: 'Support (đối xứng) & Confidence (KHÔNG đối xứng) của luật $X \\to Y$',
              tex: '\\text{sup}(X \\to Y) = \\text{sup}(X \\cup Y), \\qquad \\text{conf}(X \\to Y) = \\frac{\\text{sup}(X \\cup Y)}{\\text{sup}(X)} = P(Y \\mid X)',
              desc: 'Luật **mạnh** khi $\\text{sup} \\ge \\text{minsup}$ và $\\text{conf} \\ge \\text{minconf}$. Quy trình 2 bước: (1) Tìm tập phổ biến (**tốn thời gian nhất**); (2) Sinh luật mạnh.'
            },
            {
              label: 'Lift (đối xứng) & Conviction (KHÔNG đối xứng)',
              tex: '\\text{lift}(X \\to Y) = \\frac{\\text{conf}(X \\to Y)}{P(Y)} = \\frac{P(X \\cup Y)}{P(X)\\,P(Y)}, \\qquad \\text{Conviction}(X \\to Y) = \\frac{1 - P(Y)}{1 - \\text{conf}(X \\to Y)}',
              desc: '$\\text{lift} > 1$: tương quan dương (tốt); $= 1$: độc lập; $< 1$: tương quan âm (luật gây hiểu lầm dù $\\text{conf}$ cao).'
            }
          ]
        },
        {
          type: 'example',
          title: 'Kiểm tra luật bằng Lift (10.000 hóa đơn, minsup = 30%, minconf = 60%)',
          problem: '$6.000$ mua `games`, $7.500$ mua `videos`, $4.000$ mua cả hai. Đánh giá `games → videos`.',
          steps: [
            '$\\text{rsup} = \\frac{4000}{10000} = 40\\% \\ge 30\\%$; $\\text{conf} = \\frac{4000}{6000} = 66.67\\% \\ge 60\\%$ (đạt luật mạnh).',
            '$\\text{lift} = \\frac{0.40}{0.60 \\times 0.75} \\approx 0.89 < 1$ (do $P(\\text{videos}) = 75\\% > 66.67\\%$).'
          ],
          result: 'Luật mạnh nhưng $\\text{lift} < 1$ $\\Rightarrow$ tương quan âm, **KHÔNG thú vị**.'
        }
      ]
    },
    {
      id: 'arm-apriori',
      title: 'Thuật toán Apriori (Nguyên lý cắt tỉa)',
      blocks: [
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/apriori-pruning.gif',
          title: 'Apriori cắt tỉa trên dàn tập mục (minsup = 3)',
          caption: 'Phát hiện `{AC}` và `{CD}` có $\\text{sup} = 2 < 3$ $\\Rightarrow$ loại toàn bộ tập cha (`ABC`, `ACD`, `BCD`, `ABCD`) trước khi quét CSDL.'
        },
        {
          type: 'formula',
          name: 'Nguyên lý đơn điệu ngược (Anti-monotonicity)',
          items: [
            {
              label: 'Cắt tỉa tập phổ biến & cắt tỉa khi sinh luật',
              tex: 'X \\subseteq Y \\implies \\text{sup}(X) \\ge \\text{sup}(Y), \\qquad Z \\subset Y \\subset F \\implies \\text{conf}(Z \\to F \\setminus Z) \\le \\text{conf}(Y \\to F \\setminus Y)',
              desc: 'Tập con không phổ biến $\\Rightarrow$ mọi tập cha bị cắt. Luật vế trái $Y$ trượt `minconf` $\\Rightarrow$ mọi tập con thực sự $Z \\subset Y$ cũng trượt.'
            }
          ]
        },
        {
          type: 'guide',
          title: 'Chạy tay Apriori',
          steps: [
            'Tìm $F^{(1)}$ (các mục đơn đạt $\\text{sup} \\ge \\text{minsup}$).',
            '**Join**: ghép 2 tập trong $F^{(k-1)}$ trùng **$k-2$ phần tử đầu** tạo ứng viên cỡ $k$.',
            '**Prune (`HasInfrequentSubset`)**: loại ứng viên nếu có bất kỳ tập con $(k-1)$ phần tử nào $\\notin F^{(k-1)}$.',
            'Quét CSDL đếm các ứng viên còn lại để lập $F^{(k)}$, lặp tới khi rỗng.'
          ]
        },
        {
          type: 'example',
          title: 'Chạy tay trên 6 hóa đơn D (minsup = 3)',
          problem: '$T_1=ABDE,\\; T_2=BCE,\\; T_3=ABDE,\\; T_4=ABCE,\\; T_5=ABCDE,\\; T_6=BCD$.',
          steps: [
            '$F^{(1)} = \\{A(4), B(6), C(4), D(4), E(5)\\}$.',
            '$C^{(2)}$ gồm 10 cặp $\\to$ quét CSDL loại `AC(2), CD(2)` $\\Rightarrow F^{(2)}$ còn 8 cặp.',
            '$C^{(3)}$ sau Join có `BCD` nhưng bị **Prune** vì $CD \\notin F^{(2)}$ $\\Rightarrow$ 5 tập còn lại đều $\\ge 3$: `ABD, ABE, ADE, BCE, BDE`.',
            '$C^{(4)} = \\{ABDE\\} \\to$ đếm được $3 \\Rightarrow F^{(4)} = \\{ABDE\\}$. Tổng **19 tập phổ biến**.'
          ],
          result: 'Với luật $BC \\to E$: $\\text{sup}=3,\\; \\text{conf}=\\frac{3}{4}=75\\%$.'
        }
      ]
    },
    {
      id: 'arm-fpgrowth',
      title: 'Thuật toán FP-Growth (FP-Tree — Quét đúng 2 lần)',
      blocks: [
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/fptree-diagram.svg',
          title: 'Cây FP-Tree & Cây chiếu chọn điều kiện T_D',
          caption: '**Xây cây**: sắp **GIẢM DẦN** support (gộp nhánh gần gốc). **Khai phá**: duyệt **TĂNG DẦN** support từ lá lên.'
        },
        {
          type: 'guide',
          title: '2 pha của FP-Growth (không sinh ứng viên)',
          steps: [
            '**Quét 1**: đếm support, lọc $\\ge \\text{minsup}$ và sắp **GIẢM DẦN** ($B(6), E(5), A(4), C(4), D(4)$).',
            '**Quét 2**: sắp từng giao dịch theo thứ tự giảm dần rồi chèn vào FP-Tree từ gốc $\\emptyset$.',
            '**Khai phá đệ quy**: duyệt từng mục $y$ theo thứ tự **TĂNG DẦN**, gom đường đi tới $y$ dựng cây điều kiện $T_y$, loại mục tổng đếm $< \\text{minsup}$.',
            '**Dừng**: khi $T_y$ chỉ còn 1 đường thẳng, mọi tập con $Y$ trên đường ghép với $y$ có $\\text{sup} = \\min_{x \\in Y}\\text{cnt}(x)$.'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy hay gặp Bài 4',
          items: [
            'Tính **Lift** phải dùng **xác suất tương đối** (nếu dùng số đếm phải nhân thêm $|D|$ ở tử).',
            '**Apriori** quét CSDL nhiều lần & sinh ứng viên; **FP-Growth** quét đúng **2 lần**, không sinh ứng viên.',
            'FP-Growth: dựng cây sắp **GIẢM DẦN**, khai phá duyệt **TĂNG DẦN**; tổ hợp 1 đường thẳng lấy **`min`**.'
          ]
        }
      ]
    }
  ]
});
