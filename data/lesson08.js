window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-08',
  number: 8,
  shortTitle: 'Học sâu (Deep Learning)',
  title: 'Bài 8: Nhập môn Học sâu (Introduction to Deep Learning)',
  sourceFile: '7. Deep learning (1).pdf',
  summary: 'Nền tảng Học sâu dễ hiểu kèm GIF minh họa: phân biệt ML truyền thống vs. Deep Learning, Perceptron & Gradient Descent, hàm kích hoạt, CNN (tích chập + Max Pooling), RNN/LSTM (3 cổng chống tiêu biến đạo hàm), Attention, Transformer, LLM (PEFT) và Frameworks.',
  objectives: [
    'Phân biệt lập trình truyền thống, Học máy (*hand-crafted features*) và Học sâu (*representation learning* nhiều tầng).',
    'Nắm vững công thức **Perceptron**, **Gradient Descent**, ảnh hưởng tốc độ học $\\eta$, **Iteration vs. Epoch** và 3 hàm kích hoạt.',
    'Hiểu cơ chế chia sẻ trọng số & **Max Pooling** của **CNN**, vấn đề **Vanishing Gradient** của **RNN** và 3 cổng **LSTM**.',
    'Nắm cơ bản **Attention**, **Transformer**, **GloVe vs. biLM**, **PEFT (LoRA)** và **Keras vs. PyTorch**.'
  ],
  sections: [
    {
      id: 'dl-intro',
      title: 'Tổng quan AI, Machine Learning & Deep Learning',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Trong **Học máy truyền thống**, con người phải tự nghĩ đặc trưng thủ công (VD để nhận diện mèo phải tự viết code đo tai nhọn, ria mép...) rồi mới đưa cho máy học. **Học sâu (Deep Learning)** tự học đặc trưng từ thô đến tinh qua nhiều tầng: *pixel $\\to$ cạnh $\\to$ mắt/tai $\\to$ khuôn mặt*!'
        },
        {
          type: 'list',
          title: '4 điểm nền tảng cần nhớ',
          items: [
            '**Lập trình truyền thống vs. Học máy**: Truyền thống lấy `Data + Program → Output`; Học máy lấy `Data + Output → Program`.',
            '**Quan hệ bao hàm**: $\\text{AI} \\supset \\text{Machine Learning} \\supset \\text{Deep Learning}$.',
            '**3 nhánh Học máy**: *Supervised* (có nhãn), *Unsupervised* (không nhãn), *Reinforcement Learning* (học qua phần thưởng, VD cờ vây AlphaGo).',
            '**Ảnh hưởng quy mô dữ liệu (Andrew Ng)**: Khi **dữ liệu ít**, Traditional ML (SVM, Logistic) ngang hoặc thắng mạng nơ-ron. Khi **dữ liệu lớn**, Traditional ML sớm bão hòa còn **Large NN > Medium NN > Small NN** tiếp tục bứt phá.'
          ]
        }
      ]
    },
    {
      id: 'dl-nn',
      title: 'Mạng nơ-ron: Perceptron, Gradient Descent & Hàm kích hoạt',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: '**Gradient Descent** giống như bạn đang bịt mắt đứng trên sườn núi và muốn tìm xuống đáy thung lũng (điểm lỗi $E$ thấp nhất): tại mỗi bước, bạn sờ độ dốc (đạo hàm $\\frac{\\partial E}{\\partial w}$) rồi bước **ngược chiều dốc** một bước dài $\\eta$ (*learning rate*). Bước quá nhỏ thì đi mãi không tới; bước quá lớn thì nhảy vọt qua luôn đáy!'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/gradient-descent.gif',
          title: 'Mô phỏng Gradient Descent với 3 mức tốc độ học η khác nhau',
          caption: 'Trái: $\\eta$ quá nhỏ (bò rất chậm); Giữa: $\\eta$ vừa đủ (hội tụ mượt về đáy $x^*=1$); Phải: $\\eta$ quá lớn (dao động vượt đáy — *overshoot*!).'
        },
        {
          type: 'formula',
          name: 'Công thức Perceptron, Gradient Descent & 3 Hàm kích hoạt phi tuyến',
          items: [
            {
              label: 'Perceptron & Luật cập nhật trọng số (hội tụ khi tách rời tuyến tính & $\\eta$ đủ nhỏ)',
              tex: 'o(\\mathbf{x}) = \\begin{cases} +1 & \\text{nếu } \\mathbf{w}\\cdot\\mathbf{x} > 0 \\\\ -1 & \\text{ngược lại} \\end{cases}, \\qquad w_i \\leftarrow w_i + \\eta\\,(t - o)\\,x_i'
            },
            {
              label: 'Hàm mất mát MSE & Cập nhật Gradient Descent (Linear unit $o = \\sum w_i x_i$)',
              tex: 'E[\\mathbf{w}] = \\frac{1}{2}\\sum_{d \\in D} (t_d - o_d)^2, \\qquad \\frac{\\partial E}{\\partial w_i} = \\sum_{d \\in D} (t_d - o_d)(-x_{i,d}), \\qquad \\Delta w_i = -\\eta\\,\\frac{\\partial E}{\\partial w_i}'
            },
            {
              label: '3 Hàm kích hoạt (tạo tính phi tuyến cho mạng sâu)',
              tex: '\\sigma(x) = \\frac{1}{1 + e^{-x}} \\in (0,1), \\qquad \\tanh(x) = \\frac{2}{1 + e^{-2x}} - 1 \\in (-1,1), \\qquad \\text{ReLU}(x) = \\max(0, x) \\in [0, +\\infty)'
            }
          ],
          note: '**Chọn Loss**: Hồi quy $\\to$ **MSE**; 2 lớp $\\to$ **Binary Cross-Entropy**; đa lớp $\\to$ **Categorical Cross-Entropy**. **Optimizer**: slide gợi ý *"RMSProp is usually a good first choice"*. **Phân biệt**: **Iteration** = 1 bước trên 1 *mini-batch*; **Epoch** = duyệt trọn **toàn bộ** tập train (1 lần).'
        },
        {
          type: 'example',
          title: 'Bùng nổ tham số của MLP trên ảnh màu & Ảnh hưởng của x₀, η',
          problem: '(a) So sánh số tham số của MLP `4–4–1` với ảnh màu $400 \\times 400 \\times 3$.\n(b) Quan sát Gradient Descent trên hàm không lồi $f(x) = x^2 + 5\\sin(x)$.',
          steps: [
            '(a) Mạng nhỏ `4–4–1` chỉ có $4\\times 4 + 4 + 1 = 21$ tham số.',
            '(a) Ảnh $400 \\times 400 \\times 3 = 480{,}000$ pixel: nếu tầng ẩn có $480{,}000$ nút $\\Rightarrow \\approx 230$ **tỷ** tham số; kể cả giảm xuống $1{,}000$ nút vẫn mất **$480$ triệu** tham số! (Đó là lý do ra đời của **CNN**).',
            '(b) Trên $f(x) = x^2 + 5\\sin(x)$ với $\\eta = 0.10$: xuất phát $x_0 = -5$ mất **$11$ bước**, còn $x_0 = 5$ mất tới **$29$ bước**; nếu $\\eta = 0.50$ sẽ dao động vượt đáy khó hội tụ.'
          ],
          result: 'MLP không phù hợp xử lý trực tiếp ảnh lớn; tốc độ học $\\eta$ và điểm khởi tạo $x_0$ ảnh hưởng trực tiếp tới hội tụ.'
        }
      ]
    },
    {
      id: 'dl-architectures',
      title: 'Các kiến trúc điển hình: CNN, RNN, LSTM & Attention',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: '**CNN** dùng một "kính lúp" nhỏ (filter $2\\times 2$ hay $3\\times 3$) trượt khắp bức ảnh nên **giảm hàng triệu tham số**. **RNN** đọc dữ liệu dạng chuỗi (câu văn) từng từ một và ghi nhớ vào trạng thái ẩn $h_t$, nhưng chuỗi dài quá thì "nhanh quên" (*Vanishing Gradient*) $\\Rightarrow$ **LSTM** thêm "cuốn sổ ghi chép" ($c_t$) với 3 cổng đóng/mở để nhớ lâu!'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/cnn-convolution.gif',
          title: 'Mô phỏng CNN — Max Pooling 2×2 (stride = 2) trên ma trận 4×4 trong slide',
          caption: 'Chia ảnh $4\\times 4$ thành 4 ô vuông $2\\times 2$ rồi chọn giá trị lớn nhất từng ô $\\Rightarrow$ thu gọn còn $2\\times 2 = [[4,5],[3,4]]$.'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/activations-lstm.svg',
          title: 'Đồ thị 3 Hàm kích hoạt & Kiến trúc 3 cổng của Ô nhớ LSTM',
          caption: 'Đường cao tốc ô nhớ $c_{t-1} \\to c_t$ chỉ dùng phép nhân/cộng tuyến tính qua cổng Forget ($f_t$) và Input ($i_t$) giúp chống tiêu biến đạo hàm.'
        },
        {
          type: 'table',
          caption: 'So sánh nhanh 4 kiến trúc học sâu cốt lõi',
          headers: ['Kiến trúc', 'Cơ chế & Điểm mạnh', 'Hạn chế & Ứng dụng'],
          rows: [
            ['**CNN**', 'Cảm hứng từ Hubel & Wiesel (1962). **Kết nối cục bộ** + **Chia sẻ trọng số** + **Pooling** $\\Rightarrow$ rất ít tham số.', 'Ứng dụng: ảnh, Super-resolution ($8\\times 8 \\to 32\\times 32$), phân loại văn bản.\n**Hạn chế**: đầu vào/ra phải có kích thước cố định (phải *padding*).'],
            ['**RNN**', 'Xử lý chuỗi dài ngắn tùy ý nhờ trạng thái $h_t$. 3 kiểu: **One-to-Many** (Image Captioning), **Many-to-One** (Sentiment), **Many-to-Many** (Dịch máy).', 'Gặp **Vanishing / Exploding Gradient** do *chain rule* $\\Rightarrow$ khó học phụ thuộc xa. *(ReLU tránh về lý thuyết nhưng thực tế RNN vẫn có thể gặp!)*.'],
            ['**LSTM**', 'Có **Memory Cell ($c_t$)** và 3 cổng: **Forget ($f_t$)** bỏ cũ, **Input ($i_t$)** nạp mới, **Output ($o_t$)** xuất $h_t$.', 'Học xuất sắc phụ thuộc dài hạn trên chuỗi/văn bản.'],
            ['**Attention** (Bahdanau & Luong)', 'Tự tính trọng số chú ý vào từng từ đầu vào để tạo **context vector** riêng cho mỗi bước dịch.', 'VD dịch `I am a student → Je suis étudiant` dồn trọng số $(0.5, 0.3, 0.1, 0.1)$ vào `"I"`.']
          ]
        },
        {
          type: 'formula',
          name: 'Công thức Tích chập 2D, RNN & 3 cổng LSTM',
          items: [
            {
              label: 'Tích chập 2D (filter $2\\times 2$) & Trạng thái ẩn RNN',
              tex: 'h_1 = f(a w_1 + b w_2 + e w_3 + f w_4), \\qquad h_t = f_h(W_h h_{t-1} + W_x x_t)'
            },
            {
              label: '3 cổng LSTM (Forget $f_t$, Input $i_t$, Output $o_t$)',
              tex: 'f_t = f_f(W_{hf} h_{t-1} + W_{xf} x_t), \\qquad i_t = f_i(W_{hi} h_{t-1} + W_{xi} x_t), \\qquad o_t = f_o(W_{ho} h_{t-1} + W_{xo} x_t)'
            },
            {
              label: 'Cập nhật Ô nhớ $c_t$ & Đầu ra ẩn $h_t$ của LSTM (hay hỏi trực tiếp!)',
              tex: 'c_t = f_t \\odot c_{t-1} + i_t \\odot u_t, \\qquad h_t = o_t \\odot \\tanh(c_t)'
            }
          ]
        },
        {
          type: 'example',
          title: 'Đếm tham số CNN & Luồng CNN phân loại câu 7 từ (d = 5)',
          problem: '(a) Filter $2\\times 2$ trên ảnh $4\\times 4$ với $1$ và $100$ feature maps cần bao nhiêu trọng số?\n(b) Luồng CNN phân loại câu 7 từ ($7 \\times 5$).',
          steps: [
            '(a) Nhờ chia sẻ trọng số, 1 filter $2\\times 2$ chỉ cần **$4$ tham số** $\\Rightarrow$ $100$ feature maps chỉ cần **$400$ tham số** (không phụ thuộc kích thước ảnh!).',
            '(b) Câu $7\\times 5$ đi qua 3 cỡ vùng $(2, 3, 4) \\times 2$ filters mỗi cỡ $= 6$ filters $\\to$ $6$ feature maps $\\to$ **1-max pooling** lấy 1 số lớn nhất mỗi map $\\to$ ghép thành vector **$6$ chiều** $\\to$ Softmax phân 2 lớp.'
          ],
          result: 'CNN giảm tham số cực mạnh nhờ chia sẻ trọng số và xử lý được cả ảnh lẫn câu văn.'
        }
      ]
    },
    {
      id: 'dl-transformer-frameworks',
      title: 'Transformer, LLM (PEFT) & Frameworks (Keras, PyTorch)',
      blocks: [
        {
          type: 'list',
          title: 'Kiến thức hiện đại trọng tâm trên slide',
          items: [
            '**Transformer** (*"Attention is all you need"*, Vaswani et al., 2017): nền móng của **BERT, BART, ViT5** (ngôn ngữ) và **ViT** (thị giác — bên cạnh ResNet, VGG).',
            '**GloVe (tĩnh) vs. biLM (ngữ cảnh)**: với từ đa nghĩa `"play"`, GloVe gộp chung 1 vector, còn biLM tách rõ nghĩa bóng chày vs. vở kịch Broadway.',
            '**LLM & 3 nhóm PEFT (tinh chỉnh tiết kiệm tham số)**: **Additive** (*Adapters, Prompt-tuning, Prefix-tuning*), **Selective** (*BitFit, LN Tuning, Diff-Pruning*) và **Reparametrization** (**LoRA**, *KronA*).',
            '**DL Frameworks**: tự động tính đạo hàm (*automatic differentiation*), đồ thị tính toán tĩnh/động, chạy mượt CPU/GPU. **Keras** là API cấp cao trên TensorFlow (`tf.keras`); **PyTorch** mạnh vượt trội về **mạng nơ-ron động (*dynamic graphs*)**.'
          ]
        },
        {
          type: 'tip',
          title: 'Điểm bẫy hay gặp khi thi Bài 8',
          items: [
            '**Dữ liệu ít**: Deep Learning KHÔNG chắc thắng Traditional ML.',
            '**Iteration** = 1 mini-batch; **Epoch** = toàn bộ tập dữ liệu.',
            'Nhớ đúng miền giá trị: **Sigmoid** $(0,1)$, **Tanh** $(-1,1)$, **ReLU** $[0, +\\infty)$.',
            'Trong **RNN**: ReLU tránh Vanishing Gradient trên lý thuyết nhưng **thực tế vẫn gặp**.',
            '**3 dạng RNN**: One-to-Many (Image Captioning), Many-to-One (Sentiment), Many-to-Many (Dịch máy).'
          ]
        }
      ]
    }
  ]
});
