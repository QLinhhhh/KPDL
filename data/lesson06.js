window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-06',
  number: 6,
  shortTitle: 'Phân lớp dữ liệu',
  title: 'Bài 6: Phân lớp dữ liệu (Data Classification)',
  sourceFile: '7. Phan lop (2).pdf',
  summary: 'Bài toán học có giám sát và bán giám sát: phân biệt Phân lớp vs. Hồi quy, đánh giá mô hình bằng Confusion Matrix / F1 / ROC-AUC, các thuật toán kinh điển (Cây quyết định, Tập luật, Naïve Bayes + Laplace, k-NN, SVM) và 5 kỹ thuật học bán giám sát.',
  objectives: [
    'Phân biệt Phân lớp vs. Hồi quy, pha Quy nạp (*Induction*) vs. Suy diễn (*Deduction*).',
    'Tính chuẩn **Accuracy, Precision, Recall, F1**, Micro/Macro-average và đọc hiểu **ROC/AUC** trên dữ liệu lệch lớp.',
    'Vận dụng công thức **GINI_split, FOIL Gain, Naïve Bayes + Laplace, k-NN** và **SVM (Hard/Soft-margin)**.',
    'Chọn đúng trong 5 phương pháp **Học bán giám sát (SSL)**: EM, Co-Training, Graph-based, TSVM, Self-Training.'
  ],
  sections: [
    {
      id: 'cls-intro',
      title: 'Phân lớp vs. Hồi quy & Quy trình 2 pha',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Cùng là học có giám sát (có đáp án mẫu để ôn luyện), nhưng **Phân lớp** trả lời câu hỏi **"Thuộc nhóm nào?"** (nhãn rời rạc: Spam / Không Spam, Đậu / Rớt), còn **Hồi quy** trả lời **"Bao nhiêu?"** (con số liên tục: giá nhà, nhiệt độ ngày mai).'
        },
        {
          type: 'table',
          caption: 'So sánh Phân lớp (Classification) và Hồi quy (Regression)',
          headers: ['Tiêu chí', 'Phân lớp (Classification)', 'Hồi quy (Regression)'],
          rows: [
            ['**Đầu ra**', 'Nhãn lớp **rời rạc** (*discrete*).', 'Giá trị số **liên tục** (*continuous*).'],
            ['**Mục tiêu hình học**', 'Tìm **biên phân lớp** (*decision boundary*).', 'Tìm đường/mặt hồi quy khớp điểm nhất.'],
            ['**Độ đo chuẩn**', 'Accuracy, Precision, Recall, F1, ROC/AUC.', 'MSE (Mean Squared Error).'],
            ['**Thuật toán**', 'Decision Tree, Random Forest, SVM, Naïve Bayes, k-NN, ANN.', 'Hồi quy tuyến tính, đa thức, Lasso *(slide xếp Logistic Regression ở cột này)*.']
          ]
        },
        {
          type: 'list',
          title: 'Quy trình 2 pha & Cách phân loại bài toán',
          items: [
            '**Pha 1 — Quy nạp (Induction / Huấn luyện)**: chia dữ liệu mẫu thành $D_{\\text{train}}$ (thường $2/3$) để học mô hình và $D_{\\text{test}}$ ($1/3$) để kiểm thử.',
            '**Pha 2 — Suy diễn (Deduction / Dự đoán)**: dùng mô hình đã học gán nhãn cho dữ liệu mới.',
            '**Các biến thể**: Nhị phân ($|C|=2$) vs. Đa lớp ($|C|>2$); Đơn nhãn (1 nhãn/mẫu) vs. Đa nhãn (nhiều nhãn/mẫu) vs. Phân cấp (cây lớp cha–con).'
          ]
        }
      ]
    },
    {
      id: 'cls-eval',
      title: 'Đánh giá mô hình: Confusion Matrix, F1 & Đường cong ROC/AUC',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Nếu trong 10.000 người chỉ có 10 người mắc bệnh hiếm, một mô hình "lười biếng" cứ phán **tất cả đều khỏe** vẫn đạt Accuracy $99.9\\%$ nhưng hoàn toàn vô dụng! Do đó cần **Precision** (*trong các ca báo dương, bao nhiêu ca đúng thật?*) và **Recall** (*trong các ca dương thật, bắt được bao nhiêu?*), gộp thành **F1**.'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/confusion-roc.svg',
          title: 'Ma trận nhầm lẫn (Confusion Matrix) & Đường cong ROC / AUC',
          caption: 'Trên ROC: trục hoành là **FP Rate**, trục tung là **TP Rate**; mô hình lý tưởng nằm ở góc trên-trái **$(0, 1)$** với $\\text{AUC} = 1$.'
        },
        {
          type: 'formula',
          name: 'Công thức các độ đo đánh giá phân lớp',
          items: [
            {
              label: 'Accuracy, Precision, Recall và F1-score (trung bình điều hòa)',
              tex: '\\text{Accuracy} = \\frac{TP + TN}{TP + FP + FN + TN}, \\qquad \\text{Precision} = \\frac{TP}{TP + FP}, \\qquad \\text{Recall} = \\frac{TP}{TP + FN}'
            },
            {
              label: 'F1-score & Trung bình đa lớp Macro / Micro ($K$ lớp)',
              tex: 'F_1 = \\frac{2 \\cdot \\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}, \\qquad \\text{Macro-Pr} = \\frac{1}{K}\\sum_{c=1}^{K} \\text{Pr}_c, \\qquad \\text{Micro-Pr} = \\frac{\\sum_{c} TP_c}{\\sum_{c}(TP_c + FP_c)}',
              desc: '**Macro** coi mọi lớp quan trọng ngang nhau (nhạy với lớp nhỏ); **Micro** gộp tổng $TP, FP, FN$ trước khi chia (ưu tiên lớp nhiều mẫu).'
            }
          ]
        },
        {
          type: 'example',
          title: 'Ảo giác Accuracy trên dữ liệu mất cân bằng lớp (10.000 mẫu)',
          problem: 'Có $9.990$ mẫu lớp `0` và chỉ $10$ mẫu lớp `1`. Mô hình bắt đúng đúng $1$ mẫu lớp `1` ($TP=1, FP=0, FN=9, TN=9990$).',
          steps: [
            '$\\text{Accuracy} = \\frac{9990 + 1}{10000} = 99.91\\%$ (nhìn tưởng xuất sắc!).',
            '$\\text{Precision} = \\frac{1}{1+0} = 1.0$, nhưng $\\text{Recall} = \\frac{1}{1+9} = 0.1$ (bỏ sót tới $90\\%$ ca dương!).',
            '$F_1 = \\frac{2 \\times 1.0 \\times 0.1}{1.0 + 0.1} = \\frac{0.2}{1.1} \\approx 0.18$ (phản ánh đúng chất lượng rất kém).'
          ],
          result: 'Khi dữ liệu mất cân bằng lớp, luôn đánh giá bằng **Precision / Recall / F1 / AUC**, không chỉ nhìn Accuracy.'
        }
      ]
    },
    {
      id: 'cls-dt-rules',
      title: 'Cây quyết định, Ensemble (Bagging vs. Boosting) & Tập luật',
      blocks: [
        {
          type: 'list',
          title: 'Cây quyết định & So sánh Bagging vs. Boosting',
          items: [
            '**5 điều kiện dừng chia nút**: (1) mọi mẫu cùng 1 lớp; (2) mọi mẫu có thuộc tính giống hệt nhau; (3) số mẫu dưới ngưỡng; (4) kiểm định $\\chi^2$ cho thấy độc lập; (5) chia tiếp không cải thiện chất lượng.',
            '**Bagging (VD: Random Forest)**: rút mẫu Bootstrap rồi huấn luyện nhiều cây **song song (parallel)** độc lập, lấy biểu quyết đa số.',
            '**Boosting (VD: XGBoost)**: huấn luyện các cây **tuần tự (sequential)**, mỗi vòng tăng trọng số cho các mẫu bị đoán sai ở vòng trước để cây sau tập trung sửa sai.'
          ]
        },
        {
          type: 'example',
          title: 'Chọn nút gốc cây quyết định bằng GINI_split (10 bản ghi Cheat)',
          problem: '10 bản ghi gồm $3$ `Yes` và $7$ `No`. Tính $\\text{GINI}_{\\text{split}}$ cho `Refund`, `Marital Status` (`Married` vs. `Single & Divorced`), và `Taxable Income` (`<80K` vs. `≥80K`).',
          steps: [
            '`Refund`: `Yes` (0Y, 3N $\\Rightarrow \\text{Gini}=0$); `No` (3Y, 4N $\\Rightarrow \\text{Gini} = 1 - (\\frac{3}{7})^2 - (\\frac{4}{7})^2 = \\frac{24}{49}$) $\\Rightarrow \\text{GINI}_{\\text{split}} = \\frac{3}{10}\\cdot 0 + \\frac{7}{10}\\cdot \\frac{24}{49} \\approx 0.343$.',
            '`Marital Status`: `Married` (0Y, 4N $\\Rightarrow \\text{Gini}=0$); `Single & Divorced` (3Y, 3N $\\Rightarrow \\text{Gini}=0.5$) $\\Rightarrow \\text{GINI}_{\\text{split}} = \\frac{4}{10}\\cdot 0 + \\frac{6}{10}\\cdot 0.5 = 0.300$.',
            '`Taxable Income`: `<80K` (0Y, 3N $\\Rightarrow 0$); `≥80K` (3Y, 4N $\\Rightarrow \\frac{24}{49}$) $\\Rightarrow \\text{GINI}_{\\text{split}} \\approx 0.343$.'
          ],
          result: 'Chọn **`Marital Status`** làm nút gốc vì có $\\text{GINI}_{\\text{split}} = 0.300$ nhỏ nhất.'
        },
        {
          type: 'formula',
          name: 'Phân lớp dựa trên luật (Rule-based): RIPPER & C4.5rules',
          items: [
            {
              label: 'RIPPER (sinh luật trực tiếp — tối đa hóa FOIL Gain)',
              tex: '\\text{FOIL\\_Gain}(R_0, R_1) = t \\cdot \\left[\\log_2\\frac{p_1}{p_1 + n_1} - \\log_2\\frac{p_0}{p_0 + n_0}\\right]',
              desc: 'Sinh luật trực tiếp (Covering: CN2, RIPPER, Holte\'s 1R): học từng luật rồi xóa bản ghi đã phủ.'
            },
            {
              label: 'C4.5rules (sinh luật gián tiếp từ cây quyết định — tối ưu Độ dài mô tả)',
              tex: '\\text{MDL} = L(\\text{lỗi}) + g \\cdot L(\\text{mô hình}) \\qquad (g = 0.5)',
              desc: 'Chuyển mỗi đường gốc $\\to$ lá thành 1 luật rồi tỉa bớt điều kiện thừa.'
            }
          ]
        }
      ]
    },
    {
      id: 'cls-nb-knn-svm',
      title: 'Naïve Bayes (+ Laplace), k-NN & Support Vector Machine (SVM)',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: '**Naïve Bayes** tính xác suất thuộc từng lớp bằng cách nhân độc lập xác suất từng đặc trưng (nhanh, gọn). **k-NN** không học gì trước, cứ thấy mẫu mới thì tìm $k$ hàng xóm gần nhất rồi bầu chọn. **SVM** tìm "con đường biên giới" rộng rãi nhất (**lề cực đại**) ngăn cách 2 lớp sao cho an toàn nhất.'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/svm-margin.gif',
          title: 'Mô phỏng SVM tìm siêu phẳng có lề lớn nhất (Maximum Margin)',
          caption: 'Trong vô số đường thẳng phân tách được 2 lớp ($+1$ và $-1$), SVM chọn duy nhất đường có khoảng lề $\\frac{2}{\\|\\boldsymbol{\\alpha}\\|}$ rộng nhất — chỉ phụ thuộc các điểm **Support Vectors**.'
        },
        {
          type: 'formula',
          name: 'Công thức Naïve Bayes (kèm làm mịn Laplace +1) & SVM',
          items: [
            {
              label: 'Định lý Bayes & Giả thiết độc lập có điều kiện (Naïve)',
              tex: 'P(c \\mid \\mathbf{x}) = \\frac{P(\\mathbf{x} \\mid c)\\,P(c)}{P(\\mathbf{x})}, \\qquad P(x_1,\\dots,x_k \\mid c) = \\prod_{j=1}^{k} P(x_j \\mid c)'
            },
            {
              label: 'Làm mịn Laplace $+1$ (chống lỗi xác suất bằng 0 khi gặp giá trị mới)',
              tex: 'p(f_j \\mid C) = \\frac{\\text{TF}(f_j, C) + 1}{|D_C| + |F_j|}',
              desc: 'Cộng $1$ vào tử số và cộng số giá trị phân biệt $|F_j|$ của đặc trưng vào mẫu số để tích xác suất không bao giờ bị triệt tiêu về $0$.'
            },
            {
              label: 'SVM (nhãn lớp $c_i \\in \\{-1, +1\\}$, siêu phẳng $f(\\mathbf{d}) = \\boldsymbol{\\alpha}\\cdot\\mathbf{d} + b$)',
              tex: '\\text{Hard-margin: } \\min \\frac{1}{2}\\|\\boldsymbol{\\alpha}\\|^2 \\;\\text{ s.t. }\\; c_i(\\boldsymbol{\\alpha}\\cdot\\mathbf{d}_i + b) \\ge 1',
            },
            {
              label: 'SVM Soft-margin (cho phép sai lệch có kiểm soát qua biến bù $\\xi_i \\ge 0$)',
              tex: '\\min \\frac{1}{2}\\|\\boldsymbol{\\alpha}\\|^2 + C\\sum_{i} \\xi_i \\quad \\text{s.t.} \\quad c_i(\\boldsymbol{\\alpha}\\cdot\\mathbf{d}_i + b) \\ge 1 - \\xi_i',
              desc: 'SVM rất mạnh với **dữ liệu nhiều chiều** (văn bản). Tham số $C$ càng lớn thì phạt lỗi vi phạm lề càng nặng.'
            }
          ]
        },
        {
          type: 'example',
          title: 'Bài kiểm tra 15 phút trên slide: Naïve Bayes (5 mẫu nhị phân)',
          problem: 'Tập học: $(0,1,1)\\to C_1$, $(1,0,0)\\to C_2$, $(0,1,0)\\to C_1$, $(1,1,1)\\to C_2$, $(0,0,1)\\to C_1$. Dự đoán $X = (1,1,0)$ (không Laplace).',
          steps: [
            '**Prior**: $P(C_1) = \\frac{3}{5} = 0.6$; $P(C_2) = \\frac{2}{5} = 0.4$.',
            '**Likelihood $C_1$** (3 mẫu): $P(x_1=1\\mid C_1)=\\frac{0}{3}=0$, $P(x_2=1\\mid C_1)=\\frac{2}{3}$, $P(x_3=0\\mid C_1)=\\frac{1}{3}$.',
            '**Likelihood $C_2$** (2 mẫu): $P(x_1=1\\mid C_2)=\\frac{2}{2}=1$, $P(x_2=1\\mid C_2)=\\frac{1}{2}$, $P(x_3=0\\mid C_2)=\\frac{1}{2}$.',
            '**Tử số Posterior**: $C_1 \\to 0 \\times \\frac{2}{3} \\times \\frac{1}{3} \\times 0.6 = 0$; $C_2 \\to 1 \\times \\frac{1}{2} \\times \\frac{1}{2} \\times 0.4 = 0.1$.'
          ],
          result: 'Vì $0.1 > 0 \\Rightarrow$ dự đoán **$C_2$**. (Chú ý $P(x_1=1\\mid C_1)=0$ chính là lỗi *zero-probability* cần Laplace để tránh!).'
        }
      ]
    },
    {
      id: 'cls-ssl',
      title: 'Phân lớp bán giám sát (Semi-Supervised Learning — SSL)',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Thu thập ảnh/văn bản rất dễ ($U$ rất lớn), nhưng thuê người gắn nhãn rất đắt ($L$ rất ít). **Học bán giám sát** tận dụng cả $L$ và $U$. Tuy nhiên **cảnh báo**: nếu giả thiết của mô hình không khớp dữ liệu thật, thêm dữ liệu chưa nhãn $U$ còn có thể làm **giảm độ chính xác**!'
        },
        {
          type: 'text',
          text: '**Phân biệt 2 chế độ học**: **Học lan truyền (*Transductive*)** chỉ gắn nhãn cho chính tập $U$ đang có; **Học quy nạp (*Inductive*)** tạo ra mô hình tổng quát dự đoán được cho cả dữ liệu mới sau này.'
        },
        {
          type: 'table',
          caption: 'Bảng chọn nhanh 5 phương pháp SSL theo đúng tình huống (Slide 76)',
          headers: ['Khi dữ liệu / hệ thống có đặc điểm...', 'Chọn phương pháp', 'Cách hoạt động ngắn gọn'],
          rows: [
            ['Các lớp khớp với các **cụm rõ ràng**', '**EM + Mô hình trộn sinh**', 'Lặp **E-step** (đoán nhãn mềm cho $U$) và **M-step** (ước lượng lại tham số $\\Theta$).'],
            ['Đặc trưng tách được làm **2 góc nhìn độc lập** ($X_1, X_2$)', '**Co-Training**', 'Hai bộ học huấn luyện trên $X_1, X_2$ rồi gán nhãn tự tin nhất bổ sung chéo cho nhau.'],
            ['Điểm **giống nhau** có xu hướng cùng nhãn', '**Dựa trên đồ thị (Graph)**', 'Lan truyền nhãn qua các cạnh nối giữa những điểm gần nhau.'],
            ['Hệ thống **đang dùng SVM**', '**Transductive SVM (TSVM)**', 'Đẩy siêu phẳng né vùng dữ liệu $U$ dày đặc.'],
            ['**Khó sửa** mô hình giám sát có sẵn', '**Self-Training**', 'Học trên $L \\to$ đoán $U \\to$ lấy mẫu tự tin nhất cho vào $L$, lặp lại.']
          ]
        },
        {
          type: 'tip',
          title: 'Điểm bẫy hay gặp khi thi Bài 6',
          items: [
            '**Induction** = pha huấn luyện; **Deduction** = pha suy đoán dữ liệu mới.',
            'Đường cong **ROC**: trục hoành = **FP rate**, trục tung = **TP rate**, điểm lý tưởng **$(0, 1)$**.',
            '**Bagging** = song song; **Boosting** = tuần tự (cập nhật trọng số mẫu sau mỗi vòng).',
            'Nhãn lớp của **SVM** là **$\\{-1, +1\\}$** (không phải $\\{0, 1\\}$).',
            '**k-NN** khi hòa phiếu: chọn nhãn có **tổng khoảng cách gần nhất**.'
          ]
        }
      ]
    }
  ]
});
