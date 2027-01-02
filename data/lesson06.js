window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-06',
  number: 6,
  shortTitle: 'Phân lớp & Naive Bayes',
  title: 'Bài 6: Phân lớp, Độ đo (P/R/F1) & Naive Bayes',
  sourceFile: '7. Phan lop (2).pdf',
  summary: 'Trọng tâm thi cuối kỳ (Phần I.7, I.9 & II.4): Phân lớp vs. Hồi quy, Confusion Matrix, P/R/F1, Micro/Macro-average, ROC-AUC, Naive Bayes (+ Laplace), k-NN, SVM, Bagging/Boosting và SSL.',
  sections: [
    {
      id: 'cls-eval',
      title: 'Khái niệm Phân lớp & Đánh giá (P, R, F1, Micro/Macro, ROC-AUC)',
      blocks: [
        {
          type: 'list',
          title: 'Khái niệm nền tảng',
          items: [
            '**Phân lớp vs. Hồi quy**: cùng là học có giám sát; Phân lớp dự đoán **nhãn rời rạc** (đo bằng Accuracy, P/R/F1, ROC-AUC), Hồi quy dự đoán **số liên tục** (đo bằng MSE).',
            '**2 pha**: **Quy nạp (*Induction*)** = huấn luyện mô hình trên $D_{\\text{train}}$; **Suy diễn (*Deduction*)** = dự đoán nhãn cho dữ liệu mới.'
          ]
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/confusion-roc.svg',
          title: 'Ma trận nhầm lẫn (Confusion Matrix) & Đường cong ROC / AUC',
          caption: 'ROC có trục hoành = **FP Rate**, trục tung = **TP Rate**, điểm lý tưởng **$(0, 1)$** ($\\text{AUC} = 1$).'
        },
        {
          type: 'formula',
          name: 'Công thức đánh giá phân lớp (P, R, F1 & Micro / Macro-averaged)',
          items: [
            {
              label: 'Accuracy, Precision ($P$), Recall ($R$) & $F_1$-score',
              tex: '\\text{Acc} = \\frac{TP + TN}{TP + FP + FN + TN}, \\qquad P = \\frac{TP}{TP + FP}, \\qquad R = \\frac{TP}{TP + FN}, \\qquad F_1 = \\frac{2PR}{P + R}'
            },
            {
              label: 'Trung bình đa lớp ($K$ lớp): Macro-averaged vs. Micro-averaged',
              tex: '\\text{Macro-}P = \\frac{1}{K}\\sum_{c=1}^{K} P_c, \\qquad \\text{Micro-}P = \\frac{\\sum_{c=1}^{K} TP_c}{\\sum_{c=1}^{K}(TP_c + FP_c)}, \\qquad \\text{Micro-}R = \\frac{\\sum_{c=1}^{K} TP_c}{\\sum_{c=1}^{K}(TP_c + FN_c)}',
              desc: '**Macro**: trung bình cộng đều theo từng lớp (nhạy với lớp ít mẫu). **Micro**: gộp tổng $TP, FP, FN$ trước khi chia (ưu tiên lớp đông mẫu; ở bài toán đơn nhãn đa lớp thì $\\text{Micro-}P = \\text{Micro-}R = \\text{Micro-}F_1 = \\text{Accuracy}$).'
            }
          ]
        },
        {
          type: 'example',
          title: 'Tính P, R, F1 trên dữ liệu mất cân bằng (10.000 mẫu: 9.990 lớp 0, 10 lớp 1)',
          problem: 'Mô hình cho $TP = 1,\\; FP = 0,\\; FN = 9,\\; TN = 9990$.',
          steps: [
            '$\\text{Acc} = \\frac{9991}{10000} = 99.91\\%$ (dễ gây ảo giác khi mất cân bằng lớp!).',
            '$P = \\frac{1}{1+0} = 1.0$; $R = \\frac{1}{1+9} = 0.1 \\Rightarrow F_1 = \\frac{2 \\times 1.0 \\times 0.1}{1.0 + 0.1} \\approx 0.182$.'
          ],
          result: 'Dữ liệu lệch lớp phải đánh giá bằng **$P, R, F_1$, AUC**, không nhìn riêng Accuracy.'
        }
      ]
    },
    {
      id: 'cls-nb',
      title: 'Thuật toán Naive Bayes & Làm mịn Laplace (+1)',
      blocks: [
        {
          type: 'formula',
          name: 'Công thức Naive Bayes (kèm Laplace +1 chống xác suất bằng 0)',
          items: [
            {
              label: 'Quy tắc dự đoán & Giả thiết độc lập điều kiện giữa các thuộc tính',
              tex: '\\hat{c} = \\arg\\max_{c \\in C}\\; P(c)\\prod_{j=1}^{k} P(x_j \\mid c)'
            },
            {
              label: 'Ước lượng Laplace $+1$ (khi gặp giá trị có tần suất bằng $0$)',
              tex: 'P(f_j \\mid C) = \\frac{\\text{count}(f_j, C) + 1}{|D_C| + |F_j|}',
              desc: '$|D_C|$: số mẫu thuộc lớp $C$; $|F_j|$: số giá trị phân biệt của thuộc tính $j$.'
            }
          ]
        },
        {
          type: 'example',
          title: 'Tính tay Naive Bayes (5 mẫu nhị phân)',
          problem: 'Tập học: $(0,1,1)\\to C_1$, $(1,0,0)\\to C_2$, $(0,1,0)\\to C_1$, $(1,1,1)\\to C_2$, $(0,0,1)\\to C_1$. Dự đoán $X=(1,1,0)$.',
          steps: [
            'Prior: $P(C_1) = \\frac{3}{5} = 0.6$; $P(C_2) = \\frac{2}{5} = 0.4$.',
            '**Không Laplace**: $C_1 \\to 0.6 \\times \\frac{0}{3} \\times \\frac{2}{3} \\times \\frac{1}{3} = 0$ (bị lỗi *zero-probability*); $C_2 \\to 0.4 \\times \\frac{2}{2} \\times \\frac{1}{2} \\times \\frac{1}{2} = 0.1 \\Rightarrow$ chọn **$C_2$**.',
            '**Có Laplace ($|F_j|=2$)**: $C_1 \\to 0.6 \\times \\frac{0+1}{3+2} \\times \\frac{2+1}{3+2} \\times \\frac{1+1}{3+2} = 0.0288$; $C_2 \\to 0.4 \\times \\frac{3}{4} \\times \\frac{2}{4} \\times \\frac{2}{4} = 0.075 \\Rightarrow$ vẫn chọn **$C_2$**.'
          ],
          result: 'Dự đoán **$C_2$**.'
        }
      ]
    },
    {
      id: 'cls-others',
      title: 'SVM, k-NN, Ensemble (Bagging vs. Boosting) & Bán giám sát (SSL)',
      blocks: [
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/svm-margin.gif',
          title: 'SVM: Siêu phẳng lề cực đại & các điểm Support Vectors',
          caption: 'SVM dùng nhãn lớp **$\\{-1, +1\\}$**, tìm siêu phẳng $\\boldsymbol{\\alpha}\\cdot\\mathbf{d} + b = 0$ có lề $\\frac{2}{\\|\\boldsymbol{\\alpha}\\|}$ rộng nhất; rất mạnh với dữ liệu nhiều chiều.'
        },
        {
          type: 'formula',
          name: 'Bài toán tối ưu SVM (Hard-margin & Soft-margin)',
          items: [
            {
              label: 'Soft-margin SVM (tham số $C$ càng lớn thì phạt lỗi vi phạm lề $\\xi_i$ càng nặng)',
              tex: '\\min \\frac{1}{2}\\|\\boldsymbol{\\alpha}\\|^2 + C\\sum_{i}\\xi_i \\qquad \\text{s.t.} \\qquad c_i(\\boldsymbol{\\alpha}\\cdot\\mathbf{d}_i + b) \\ge 1 - \\xi_i,\\quad \\xi_i \\ge 0'
            }
          ]
        },
        {
          type: 'list',
          title: 'Điểm chốt nhớ nhanh: k-NN, Ensemble & SSL',
          items: [
            '**k-NN**: học lười (*lazy learner*), tìm $k$ láng giềng gần nhất bầu chọn đa số; khi hòa phiếu chọn nhãn có **tổng khoảng cách nhỏ nhất**.',
            '**Bagging (Random Forest)**: huấn luyện nhiều cây **song song** trên các mẫu Bootstrap, lấy biểu quyết đa số.',
            '**Boosting (XGBoost/AdaBoost)**: huấn luyện **tuần tự**, vòng sau tăng trọng số các mẫu bị đoán sai ở vòng trước.',
            '**Học bán giám sát (SSL)**: kết hợp ít dữ liệu có nhãn $L$ và nhiều dữ liệu chưa nhãn $U$ (chú ý: giả thiết sai có thể làm **giảm** độ chính xác). **Transductive** chỉ gán nhãn cho $U$; **Inductive** tạo mô hình cho dữ liệu mới. 5 kỹ thuật: **EM** (cụm khớp lớp), **Co-Training** (2 góc nhìn độc lập), **Graph** (điểm gần cùng nhãn), **TSVM** (đang dùng SVM), **Self-Training** (không sửa được bộ phân lớp sẵn).'
          ]
        }
      ]
    }
  ]
});
