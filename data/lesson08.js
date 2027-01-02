window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-08',
  number: 8,
  shortTitle: 'Học sâu (Deep Learning)',
  title: 'Bài 8: Học sâu — Trọng tâm Trắc nghiệm & Đúng/Sai',
  sourceFile: '7. Deep learning (1).pdf',
  summary: 'Trọng tâm thi cuối kỳ (Phần II.5 · tỷ trọng thấp hơn các phần trên, không có bài tập tính toán): ML vs. DL, Gradient Descent, Hàm kích hoạt, CNN, RNN/LSTM và Transformer.',
  sections: [
    {
      id: 'dl-core',
      title: 'ML vs. Deep Learning, Gradient Descent & Hàm kích hoạt',
      blocks: [
        {
          type: 'list',
          title: 'Khái niệm cốt lõi hay hỏi trắc nghiệm / Đúng-Sai',
          items: [
            '**Quan hệ**: $\\text{AI} \\supset \\text{Machine Learning} \\supset \\text{Deep Learning}$. ML truyền thống cần rút trích đặc trưng thủ công (*hand-crafted features*); **DL** tự học biểu diễn đặc trưng nhiều tầng (*representation learning*).',
            '**Ảnh hưởng kích thước dữ liệu**: dữ liệu ít thì ML truyền thống có thể ngang/tốt hơn DL; dữ liệu rất lớn thì mạng sâu lớn vượt trội.',
            '**Iteration vs. Epoch**: `Iteration` = 1 bước cập nhật trên 1 *mini-batch*; `Epoch` = duyệt trọn **toàn bộ** tập huấn luyện 1 lần.',
            '**Hàm mất mát (Loss)**: Hồi quy $\\to$ **MSE**; 2 lớp $\\to$ **Binary Cross-Entropy**; đa lớp $\\to$ **Categorical Cross-Entropy**.'
          ]
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/gradient-descent.gif',
          title: 'Gradient Descent với 3 mức tốc độ học η',
          caption: '$\\eta$ quá nhỏ $\\Rightarrow$ hội tụ rất chậm; $\\eta$ quá lớn $\\Rightarrow$ dao động vượt đáy (*overshoot*), không hội tụ.'
        },
        {
          type: 'formula',
          name: 'Cập nhật Gradient Descent & 3 Hàm kích hoạt (nhớ đúng miền giá trị)',
          items: [
            {
              label: 'Gradient Descent & Sigmoid, Tanh, ReLU',
              tex: 'w_i \\leftarrow w_i - \\eta\\,\\frac{\\partial E}{\\partial w_i}; \\qquad \\sigma(x) \\in (0,1), \\quad \\tanh(x) \\in (-1,1), \\quad \\text{ReLU}(x) = \\max(0, x) \\in [0, +\\infty)'
            }
          ]
        }
      ]
    },
    {
      id: 'dl-arch',
      title: '4 kiến trúc cốt lõi: CNN, RNN, LSTM & Transformer',
      blocks: [
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/cnn-convolution.gif',
          title: 'CNN — Tích chập & Max Pooling 2×2 (stride = 2)',
          caption: 'CNN giảm tham số mạnh nhờ **kết nối cục bộ**, **chia sẻ trọng số** và **Pooling**.'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/activations-lstm.svg',
          title: 'Hàm kích hoạt & Ô nhớ 3 cổng của LSTM',
          caption: 'LSTM có ô nhớ $c_t$ và 3 cổng **Forget ($f_t$), Input ($i_t$), Output ($o_t$)** giúp học phụ thuộc xa.'
        },
        {
          type: 'table',
          caption: 'Tóm tắt nhanh 4 kiến trúc Deep Learning',
          headers: ['Kiến trúc', 'Cơ chế & Đặc điểm chính', 'Ứng dụng / Lưu ý thi'],
          rows: [
            ['**CNN**', 'Filter trượt chia sẻ trọng số + Pooling.', 'Xử lý ảnh, phân loại văn bản; đầu vào thường cần cỡ cố định (*padding*).'],
            ['**RNN**', 'Duy trì trạng thái ẩn $h_t$ xử lý chuỗi dài ngắn tùy ý.', '3 dạng: **One-to-Many** (Image Captioning), **Many-to-One** (Sentiment), **Many-to-Many** (Dịch máy). Gặp lỗi **Vanishing / Exploding Gradient**.'],
            ['**LSTM**', 'Ô nhớ $c_t = f_t \\odot c_{t-1} + i_t \\odot u_t$ và $h_t = o_t \\odot \\tanh(c_t)$.', 'Khắc phục **Vanishing Gradient** của RNN để nhớ chuỗi dài.'],
            ['**Transformer & LLM**', 'Cơ chế **Self-Attention** xử lý song song toàn câu.', 'Nền tảng của **BERT, GPT, ViT**; tinh chỉnh tiết kiệm tham số dùng **PEFT (LoRA)**.']
          ]
        }
      ]
    }
  ]
});
