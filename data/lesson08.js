window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-08',
  number: 8,
  shortTitle: 'Học sâu (Deep Learning)',
  title: 'Bài 8: Học sâu — Khái niệm, Công thức & Ví dụ trong slide',
  sourceFile: '7. Deep learning (1).pdf',
  summary: 'Đề cương thi cuối kỳ — Phần II (Học sâu: câu hỏi trắc nghiệm & Đúng/Sai, ít câu hơn các phần trên, không có bài tập tính toán).',
  sections: [
    {
      id: 'b8-concepts',
      title: 'Các khái niệm PHẢI NHỚ (theo 7. Deep learning (1).pdf)',
      blocks: [
        {
          type: 'table',
          caption: '9 khái niệm Học sâu cốt lõi hay hỏi Trắc nghiệm & Đúng/Sai',
          headers: ['Khái niệm', 'Hiểu rõ bản chất & Lưu ý khi thi'],
          rows: [
            ['**AI $\\supset$ ML $\\supset$ Deep Learning**', 'ML truyền thống cần con người rút trích đặc trưng thủ công (*hand-crafted features*); **Deep Learning** tự học biểu diễn đặc trưng qua nhiều tầng (*representation learning*).'],
            ['**Ảnh hưởng quy mô dữ liệu**', 'Khi **dữ liệu ít**, ML truyền thống (SVM, Logistic) có thể ngang hoặc tốt hơn DL. Khi **dữ liệu rất lớn**, mạng sâu lớn vượt trội rõ rệt.'],
            ['**Iteration vs. Epoch**', '**Iteration**: 1 bước cập nhật trọng số trên **1 mini-batch**. **Epoch**: duyệt qua trọn **toàn bộ** tập huấn luyện 1 lần.'],
            ['**Learning rate ($\\eta$) & Loss**', '$\\eta$ quá nhỏ $\\Rightarrow$ hội tụ rất chậm; $\\eta$ quá lớn $\\Rightarrow$ dao động vượt đáy (*overshoot*). Chọn Loss: Hồi quy $\\to$ **MSE**; 2 lớp $\\to$ **Binary Cross-Entropy**; đa lớp $\\to$ **Categorical Cross-Entropy**.'],
            ['**Hàm kích hoạt (Activation)**', 'Đưa **tính phi tuyến** vào mạng nơ-ron (nhớ đúng miền giá trị của Sigmoid, Tanh, ReLU).'],
            ['**CNN (Mạng tích chập)**', 'Giảm mạnh số tham số nhờ **kết nối cục bộ**, **chia sẻ trọng số** (filter trượt) và **Pooling** (Max Pooling). Phù hợp ảnh và văn bản; thường cần đầu vào cỡ cố định (*padding*).'],
            ['**RNN (Mạng hồi tiếp)**', 'Xử lý chuỗi dài ngắn tùy ý nhờ trạng thái ẩn $h_t$. 3 dạng: **One-to-Many** (Image Captioning), **Many-to-One** (Sentiment), **Many-to-Many** (Dịch máy). Nhược điểm: lỗi **Vanishing / Exploding Gradient**.'],
            ['**LSTM**', 'Biến thể RNN có **ô nhớ ($c_t$)** và 3 cổng **Forget ($f_t$), Input ($i_t$), Output ($o_t$)** giúp chống tiêu biến đạo hàm và nhớ phụ thuộc dài hạn.'],
            ['**Transformer, LLM & PEFT**', 'Dùng cơ chế **Self-Attention** xử lý song song toàn chuỗi (nền tảng BERT, GPT, ViT). Tinh chỉnh LLM tiết kiệm tham số dùng **PEFT** (tiêu biểu: **LoRA**).']
          ]
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/gradient-descent.gif',
          title: 'Ảnh hưởng của tốc độ học η trong Gradient Descent (Slide 35–36)',
          caption: 'So sánh $\\eta$ nhỏ (chậm), $\\eta$ vừa (hội tụ mượt) và $\\eta$ lớn (dao động vượt đáy).'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/cnn-convolution.gif',
          title: 'CNN — Max Pooling 2×2 (stride = 2) trên ma trận 4×4 (Slide 63)',
          caption: 'Mỗi ô $2\\times 2$ chọn giá trị lớn nhất $\\Rightarrow$ giảm kích thước còn $2\\times 2$.'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/activations-lstm.svg',
          title: 'Đồ thị 3 Hàm kích hoạt & Kiến trúc 3 cổng của LSTM (Slide 45–47, 74–75)',
          caption: 'Đường ô nhớ $c_{t-1} \\to c_t$ chỉ dùng phép nhân/cộng qua cổng $f_t, i_t$ giúp giữ thông tin dài hạn.'
        }
      ]
    },
    {
      id: 'b8-formulas',
      title: '4 Công thức RÕ RÀNG cần nhận diện (Slide 36, 45–47, 56, 74–75)',
      blocks: [
        {
          type: 'formula',
          name: 'Công thức nền tảng Học sâu',
          items: [
            {
              label: 'Công thức 1 — Luật cập nhật Gradient Descent',
              tex: 'w_i \\leftarrow w_i - \\eta\\,\\frac{\\partial E}{\\partial w_i}',
              desc: '$\\eta > 0$ là tốc độ học (*learning rate*); $\\frac{\\partial E}{\\partial w_i}$ là đạo hàm hàm mất mát $E$ theo trọng số $w_i$.'
            },
            {
              label: 'Công thức 2 — 3 Hàm kích hoạt phi tuyến & Miền giá trị',
              tex: '\\sigma(x) = \\frac{1}{1 + e^{-x}} \\in (0, 1), \\qquad \\tanh(x) = \\frac{2}{1 + e^{-2x}} - 1 \\in (-1, 1), \\qquad \\text{ReLU}(x) = \\max(0, x) \\in [0, +\\infty)',
              desc: 'Nhớ chính xác 3 miền giá trị hay hỏi Đúng/Sai.'
            },
            {
              label: 'Công thức 3 — Phép tích chập 2D cơ bản (filter $2\\times 2$)',
              tex: 'h_1 = f(a w_1 + b w_2 + e w_3 + f w_4)',
              desc: 'Trượt cùng 1 bộ trọng số $(w_1, w_2, w_3, w_4)$ trên toàn bộ ảnh (chia sẻ trọng số).'
            },
            {
              label: 'Công thức 4 — Cập nhật Ô nhớ $c_t$ & Đầu ra ẩn $h_t$ của LSTM',
              tex: 'c_t = f_t \\odot c_{t-1} + i_t \\odot u_t, \\qquad h_t = o_t \\odot \\tanh(c_t)',
              desc: '$f_t$: cổng quên (*Forget*); $i_t$: cổng nạp (*Input*); $o_t$: cổng xuất (*Output*); $\\odot$: nhân từng phần tử.'
            }
          ]
        }
      ]
    },
    {
      id: 'b8-examples',
      title: 'Ví dụ lấy trực tiếp từ slide 7. Deep learning (1).pdf',
      blocks: [
        {
          type: 'example',
          title: 'Ví dụ — Đếm tham số chia sẻ trọng số của CNN & Max Pooling (Slide 56 & Slide 63)',
          problem: '(a) **Slide 56**: Ảnh đầu vào $4\\times 4$ qua filter tích chập $2\\times 2$. Tính số tham số cho $1$ feature map và $100$ feature maps.\n(b) **Slide 63**: Áp dụng Max Pooling $2\\times 2$ (bước trượt `stride = 2`) trên ma trận $4\\times 4$.',
          steps: [
            '(a) Nhờ **chia sẻ trọng số**, $1$ filter $2\\times 2$ chỉ cần đúng **$4$ trọng số** $(w_1, w_2, w_3, w_4)$ dù trượt khắp ảnh $\\Rightarrow$ $100$ feature maps chỉ cần $4 \\times 100 = 400$ tham số (không phụ thuộc kích thước ảnh!).',
            '(b) Chia ma trận $4\\times 4$ thành 4 vùng $2\\times 2$ không chồng lấn, lấy giá trị lớn nhất của từng vùng thu được ma trận $2\\times 2$ (giảm $75\\%$ số phần tử).'
          ],
          result: 'CNN giảm tham số vượt trội so với MLP kết nối đầy đủ.'
        }
      ]
    }
  ]
});
