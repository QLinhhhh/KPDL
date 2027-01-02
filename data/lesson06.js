window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-06',
  number: 6,
  shortTitle: 'Phân lớp & Naive Bayes',
  title: 'Bài 6: Phân lớp — Khái niệm, Công thức & Ví dụ trong slide',
  sourceFile: '7. Phan lop (2).pdf',
  summary: 'Đề cương thi cuối kỳ — Phần I (Đánh giá phân lớp: P, R, F, micro/macro averaged P, R, F; Naive Bayes) & Phần II (Phân lớp: k-NN, SVM, Bagging/Boosting, SSL).',
  sections: [
    {
      id: 'b6-concepts',
      title: 'Các khái niệm PHẢI NHỚ (theo 7. Phan lop (2).pdf)',
      blocks: [
        {
          type: 'table',
          caption: '10 khái niệm cốt lõi của bài Phân lớp (Slide 7–84)',
          headers: ['Khái niệm', 'Hiểu rõ bản chất & Lưu ý khi thi'],
          rows: [
            ['**Phân lớp vs. Hồi quy**', 'Cùng là học có giám sát. **Phân lớp** dự đoán **nhãn rời rạc** (đo bằng Acc, P/R/$F_1$, ROC-AUC); **Hồi quy** dự đoán **số liên tục** (đo bằng MSE).'],
            ['**2 pha: Quy nạp & Suy diễn**', '**Quy nạp (*Induction*)**: huấn luyện mô hình trên tập $D_{\\text{train}}$. **Suy diễn (*Deduction*)**: dùng mô hình dự đoán nhãn cho dữ liệu mới.'],
            ['**Ma trận nhầm lẫn (Confusion Matrix)**', 'Gồm 4 ô: **$TP$** (thật dương, đoán dương), **$FP$** (thật âm, đoán nhầm dương), **$FN$** (thật dương, bỏ sót đoán âm), **$TN$** (thật âm, đoán âm).'],
            ['**Đường cong ROC & AUC**', 'Trục hoành = **FP Rate**, trục tung = **TP Rate**. Mô hình lý tưởng nằm ở góc trên-trái **$(0, 1)$** với $\\text{AUC} = 1$.'],
            ['**Macro-average vs. Micro-average**', '**Macro**: tính $P_c, R_c$ cho từng lớp rồi lấy **trung bình cộng đều** (mọi lớp ngang quyền, nhạy với lớp nhỏ). **Micro**: **cộng dồn** toàn bộ $TP, FP, FN$ rồi mới chia (ưu tiên lớp nhiều mẫu).'],
            ['**Naive Bayes & Làm mịn Laplace**', 'Giả thiết các thuộc tính **độc lập có điều kiện** khi biết nhãn lớp. Nếu 1 thuộc tính có tần suất $0$ sẽ kéo cả tích xác suất về $0$ (*zero-probability*) $\\Rightarrow$ dùng **Laplace $+1$** để khắc phục.'],
            ['**k-NN (k-Nearest Neighbors)**', 'Học lười (*lazy learner*): tìm $k$ láng giềng gần nhất rồi bầu chọn đa số. **Khi hòa phiếu** (VD `2-NN` có 1 dương, 1 âm): chọn nhãn có **tổng khoảng cách nhỏ nhất**.'],
            ['**SVM (Support Vector Machine)**', 'Dùng nhãn lớp **$\\{-1, +1\\}$**; tìm siêu phẳng có **lề cực đại** ($\\frac{2}{\\|\\boldsymbol{\\alpha}\\|}$) chỉ phụ thuộc các điểm **Support Vectors**. Rất mạnh với dữ liệu nhiều chiều (văn bản). Tham số $C$ càng lớn thì phạt lỗi vi phạm lề càng nặng.'],
            ['**Bagging vs. Boosting (Ensemble)**', '**Bagging** (VD Random Forest): huấn luyện nhiều mô hình **song song** trên mẫu Bootstrap, bầu đa số. **Boosting** (VD XGBoost): huấn luyện **tuần tự**, vòng sau tăng trọng số mẫu bị đoán sai ở vòng trước.'],
            ['**Học bán giám sát (SSL)**', 'Kết hợp ít dữ liệu có nhãn $L$ và nhiều dữ liệu chưa nhãn $U$ (giả thiết sai có thể làm **giảm** độ chính xác). **Transductive**: chỉ gán nhãn cho $U$; **Inductive**: học mô hình cho dữ liệu mới. 5 kỹ thuật: **EM**, **Co-Training** (2 góc nhìn độc lập), **Graph**, **TSVM**, **Self-Training**.']
          ]
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/confusion-roc.svg',
          title: 'Ma trận nhầm lẫn (Confusion Matrix) & Đường cong ROC / AUC (Slide 16–22)',
          caption: 'Trên ROC: trục hoành là **FP Rate**, trục tung là **TP Rate**, điểm lý tưởng là **$(0, 1)$**.'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/svm-margin.gif',
          title: 'Mô phỏng SVM tìm siêu phẳng có lề lớn nhất (Maximum Margin)',
          caption: 'Siêu phẳng tối ưu chỉ phụ thuộc vào các điểm biên gọi là **Support Vectors**.'
        }
      ]
    },
    {
      id: 'b6-formulas',
      title: '8 Công thức RÕ RÀNG cần thuộc (tách riêng từng công thức)',
      blocks: [
        {
          type: 'formula',
          name: 'Nhóm công thức Đánh giá phân lớp (7. Phan lop (2).pdf · Slide 16–21)',
          items: [
            {
              label: 'Công thức 1 — Accuracy (Độ chính xác tổng thể)',
              tex: '\\text{Accuracy} = \\frac{TP + TN}{TP + FP + FN + TN}',
              desc: 'Dễ gây hiểu lầm khi dữ liệu **mất cân bằng lớp** (VD $99.9\\%$ thuộc lớp âm).'
            },
            {
              label: 'Công thức 2 — Precision ($P$) & Recall ($R$)',
              tex: 'P = \\frac{TP}{TP + FP}, \\qquad R = \\frac{TP}{TP + FN}',
              desc: '**Precision**: trong các mẫu máy đoán dương, tỷ lệ đúng thật. **Recall**: trong các mẫu dương thật, tỷ lệ máy bắt được.'
            },
            {
              label: 'Công thức 3 — $F_1$-score (Trung bình điều hòa của $P$ và $R$)',
              tex: 'F_1 = \\frac{2 \\cdot P \\cdot R}{P + R}',
              desc: 'Chỉ cao khi **cả** Precision và Recall đều cao.'
            },
            {
              label: 'Công thức 4 — Trung bình vĩ mô (Macro-averaged $P, R, F_1$ cho $K$ lớp)',
              tex: '\\text{Macro-}P = \\frac{1}{K}\\sum_{c=1}^{K} P_c, \\qquad \\text{Macro-}R = \\frac{1}{K}\\sum_{c=1}^{K} R_c, \\qquad \\text{Macro-}F_1 = \\frac{1}{K}\\sum_{c=1}^{K} F_{1,c}',
              desc: 'Tính riêng cho từng lớp $c = 1 \\dots K$ rồi lấy trung bình cộng (cũng có bài tính $\\frac{2\\cdot\\text{Macro-}P\\cdot\\text{Macro-}R}{\\text{Macro-}P + \\text{Macro-}R}$).'
            },
            {
              label: 'Công thức 5 — Trung bình vi mô (Micro-averaged $P, R, F_1$ cho $K$ lớp)',
              tex: '\\text{Micro-}P = \\frac{\\sum_{c=1}^{K} TP_c}{\\sum_{c=1}^{K}(TP_c + FP_c)}, \\qquad \\text{Micro-}R = \\frac{\\sum_{c=1}^{K} TP_c}{\\sum_{c=1}^{K}(TP_c + FN_c)}, \\qquad \\text{Micro-}F_1 = \\frac{2 \\cdot \\text{Micro-}P \\cdot \\text{Micro-}R}{\\text{Micro-}P + \\text{Micro-}R}',
              desc: 'Trong phân lớp **đơn nhãn đa lớp** (mỗi mẫu thuộc đúng 1 lớp), $\\sum FP_c = \\sum FN_c$ nên $\\text{Micro-}P = \\text{Micro-}R = \\text{Micro-}F_1 = \\text{Accuracy}$.'
            }
          ]
        },
        {
          type: 'formula',
          name: 'Nhóm công thức Naive Bayes & SVM (7. Phan lop (2).pdf · Slide 54–57)',
          items: [
            {
              label: 'Công thức 6 — Định lý Bayes & Quy tắc dự đoán Naive Bayes',
              tex: 'P(c \\mid \\mathbf{x}) = \\frac{P(\\mathbf{x} \\mid c)\\,P(c)}{P(\\mathbf{x})}, \\qquad \\hat{c} = \\arg\\max_{c \\in C}\\; P(c)\\prod_{j=1}^{k} P(x_j \\mid c)',
              desc: 'Vì $P(\\mathbf{x})$ giống nhau cho mọi lớp $c$, chỉ cần so sánh tử số $P(c)\\prod_j P(x_j \\mid c)$.'
            },
            {
              label: 'Công thức 7 — Làm mịn Laplace $+1$ cho Naive Bayes',
              tex: 'P(f_j \\mid C) = \\frac{\\text{count}(f_j, C) + 1}{|D_C| + |F_j|}',
              desc: '$\\text{count}(f_j, C)$: số mẫu lớp $C$ mang giá trị $f_j$; $|D_C|$: tổng số mẫu lớp $C$; $|F_j|$: số giá trị phân biệt của thuộc tính $j$.'
            },
            {
              label: 'Công thức 8 — Bài toán tối ưu SVM Soft-margin (Hard-margin khi $\\xi_i = 0$)',
              tex: '\\min \\frac{1}{2}\\|\\boldsymbol{\\alpha}\\|^2 + C\\sum_{i} \\xi_i \\qquad \\text{s.t.} \\qquad c_i(\\boldsymbol{\\alpha}\\cdot\\mathbf{d}_i + b) \\ge 1 - \\xi_i,\\quad \\xi_i \\ge 0',
              desc: 'Nhãn lớp $c_i \\in \\{-1, +1\\}$; siêu phẳng phân cách $\\boldsymbol{\\alpha}\\cdot\\mathbf{d} + b = 0$; $C$ là hệ số phạt lỗi.'
            }
          ]
        }
      ]
    },
    {
      id: 'b6-examples',
      title: 'Ví dụ chuẩn lấy trực tiếp từ slide 7. Phan lop (2).pdf',
      blocks: [
        {
          type: 'example',
          title: 'Ví dụ 1 — Đánh giá phân lớp mất cân bằng lớp (Slide 18)',
          problem: 'Tập test có $10.000$ mẫu gồm $9.990$ mẫu lớp `0` và $10$ mẫu lớp `1`. Mô hình dự đoán $9.999$ mẫu là lớp `0` và $1$ mẫu là lớp `1` (đúng: $TP = 1,\\; FP = 0,\\; FN = 9,\\; TN = 9990$).',
          steps: [
            '**Accuracy (CT 1)**: $\\text{Acc} = \\frac{1 + 9990}{10000} = 99.91\\%$ (nhìn có vẻ rất cao!).',
            '**Precision & Recall (CT 2)**: $P = \\frac{1}{1 + 0} = 1.0$; $R = \\frac{1}{1 + 9} = 0.1$ (bỏ sót tới $90\\%$ lớp dương!).',
            '**$F_1$-score (CT 3)**: $F_1 = \\frac{2 \\times 1.0 \\times 0.1}{1.0 + 0.1} = \\frac{0.2}{1.1} \\approx 0.182$.'
          ],
          result: 'Với dữ liệu lệch lớp, luôn đánh giá bằng **$P, R, F_1$, AUC**, không tin vào Accuracy.'
        },
        {
          type: 'example',
          title: 'Ví dụ 2 — Định lý Bayes (Slide 54) & Bài kiểm tra 15 phút Naive Bayes (Slide 89)',
          problem: '(a) **Slide 54**: Bệnh nhân viêm màng não $M$ có triệu chứng cứng cổ $S$: $P(S \\mid M) = 0.5$, $P(M) = \\frac{1}{50.000}$, $P(S) = \\frac{1}{20}$. Tính $P(M \\mid S)$.\n(b) **Slide 89**: Tập học 5 mẫu nhị phân: $(0,1,1)\\to C_1$, $(1,0,0)\\to C_2$, $(0,1,0)\\to C_1$, $(1,1,1)\\to C_2$, $(0,0,1)\\to C_1$. Dự đoán nhãn cho $X = (1, 1, 0)$.',
          steps: [
            '(a) **Định lý Bayes (CT 6)**: $P(M \\mid S) = \\frac{P(S \\mid M)\\,P(M)}{P(S)} = \\frac{0.5 \\times (1/50000)}{1/20} = 0.0002$.',
            '(b) **Prior**: $P(C_1) = \\frac{3}{5} = 0.6$; $P(C_2) = \\frac{2}{5} = 0.4$.',
            '(b) **Không Laplace**: lớp $C_1$ có $P(x_1=1\\mid C_1)=\\frac{0}{3}=0,\\; P(x_2=1\\mid C_1)=\\frac{2}{3},\\; P(x_3=0\\mid C_1)=\\frac{1}{3} \\Rightarrow$ tích $= 0$; lớp $C_2$ có $P(x_1=1\\mid C_2)=\\frac{2}{2}=1,\\; P(x_2=1\\mid C_2)=\\frac{1}{2},\\; P(x_3=0\\mid C_2)=\\frac{1}{2} \\Rightarrow 0.4 \\times 1 \\times 0.5 \\times 0.5 = 0.1$.',
            '(b) **Có Laplace $+1$ (CT 7, $|F_j|=2$)**: $C_1 \\to 0.6 \\times \\frac{0+1}{3+2} \\times \\frac{2+1}{3+2} \\times \\frac{1+1}{3+2} = 0.0288$; $C_2 \\to 0.4 \\times \\frac{2+1}{2+2} \\times \\frac{1+1}{2+2} \\times \\frac{1+1}{2+2} = 0.075$.'
          ],
          result: '(a) $P(M\\mid S) = 0.0002$ | (b) Dự đoán **$C_2$** (cả hai cách tính).'
        },
        {
          type: 'example',
          title: 'Ví dụ 3 — Quy tắc chọn nhãn k-NN khi hòa phiếu (Slide 66)',
          problem: 'Xét 3 trường hợp `1-NN`, `2-NN`, `3-NN` trên slide 66 quanh điểm mới $X$.',
          steps: [
            '**1-NN**: 1 láng giềng gần nhất mang nhãn `-` $\\Rightarrow$ chọn `-`.',
            '**2-NN**: 2 láng giềng gần nhất gồm 1 nhãn `-` và 1 nhãn `+` (hòa phiếu) $\\Rightarrow$ chọn nhãn có **tổng khoảng cách tới $X$ nhỏ nhất** (`-`).',
            '**3-NN**: 3 láng giềng gồm 2 nhãn `+` và 1 nhãn `-` $\\Rightarrow$ chọn `+`.'
          ],
          result: 'Nhớ quy tắc xử lý hòa phiếu của k-NN: ưu tiên lớp có **tổng khoảng cách nhỏ nhất**.'
        },
        {
          type: 'tip',
          title: 'Bẫy hay gặp khi thi Bài 6',
          items: [
            '**Induction** = huấn luyện; **Deduction** = suy đoán dữ liệu mới.',
            '**ROC**: trục hoành = **FP rate**, trục tung = **TP rate** (đừng nhầm đảo hai trục!).',
            'Nhãn lớp của **SVM** là **$\\{-1, +1\\}$**, không phải $\\{0, 1\\}$.',
            'Đừng quên cộng **$|F_j|$** (số giá trị phân biệt của thuộc tính $j$) vào mẫu số khi làm mịn **Laplace $+1$**.'
          ]
        }
      ]
    }
  ]
});
