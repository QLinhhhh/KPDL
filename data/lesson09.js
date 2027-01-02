window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-09',
  number: 9,
  shortTitle: 'NLP: BoW & TF-IDF',
  title: 'Bài 9: NLP — Khái niệm, Công thức BoW/TF-IDF & Ví dụ trong slide',
  sourceFile: '8. NLP (1).pdf',
  summary: 'Đề cương thi cuối kỳ — Phần I (Tính toán: Bag-of-Words và TF-IDF) & Phần II (NLP: câu hỏi trắc nghiệm & Đúng/Sai, ít câu hơn các phần chính).',
  sections: [
    {
      id: 'b9-concepts',
      title: 'Các khái niệm PHẢI NHỚ (theo 8. NLP (1).pdf)',
      blocks: [
        {
          type: 'table',
          caption: '8 khái niệm NLP cốt lõi cần thuộc (Slide 12–46)',
          headers: ['Khái niệm', 'Hiểu rõ bản chất & Lưu ý khi thi'],
          rows: [
            ['**Đặc thù tiếng Việt & Tách từ**', 'Tiếng Việt là ngôn ngữ **đơn âm tiết, không biến hình**: dấu cách chỉ tách **hình vị (âm tiết)**, KHÔNG tách từ ghép (`Gia_đình`) $\\Rightarrow$ bắt buộc bước **Tách từ (*Word Segmentation*)**.'],
            ['**Lỗi chồng chéo (Longest Matching)**', 'Thuật toán so khớp dài nhất tách sai câu nhập nhằng (VD *"Học sinh học sinh học"* bị tách nhầm thành `Học sinh | học sinh | học`).'],
            ['**NER & Lược đồ nhãn BIO**', 'Nhận diện thực thể có tên (Người, Tổ chức, Địa danh): **`B-`** bắt đầu thực thể, **`I-`** phần tiếp theo của thực thể, **`O`** nằm ngoài thực thể.'],
            ['**Từ dừng (Stop words)**', 'Các từ xuất hiện quá phổ biến nhưng ít mang nghĩa phân biệt (VD `"the"`, `"and"`), thường loại bỏ trước khi lập vector.'],
            ['**Bag-of-Words (BoW)**', 'Biểu diễn văn bản thành vector $M = |V|$ chiều (theo từ vựng $V$), đếm tần suất hoặc nhị phân. **Nhược điểm**: **mất thứ tự từ** và vector rất thưa.'],
            ['**Ý nghĩa của TF-IDF**', 'Đánh giá độ quan trọng của từ $t$ trong văn bản $d$: trọng số cao khi từ **xuất hiện nhiều trong văn bản $d$ (TF cao)** nhưng **hiếm gặp ở các văn bản khác trong tập $D$ (IDF cao)**.'],
            ['**Static Embedding (Word2Vec, GloVe)**', 'Mỗi từ có đúng **1 vector cố định**. **Word2Vec** có 2 mô hình: **CBOW** (ngữ cảnh đoán từ giữa) và **Skip-gram** (từ giữa đoán ngữ cảnh). Xử lý tốt **đồng nghĩa (*Synonyms*)**, **KHÔNG xử lý được từ đa nghĩa (*Polysemy*)**.'],
            ['**Contextual Embedding (ELMo, BERT)**', 'Vector từ thay đổi linh hoạt theo ngữ cảnh câu $\\Rightarrow$ xử lý tốt cả **đồng nghĩa & đa nghĩa**. **BERT** gồm 2 pha: *Pre-training* (**MLM + NSP**) $\\to$ *Fine-tuning*.']
          ]
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/nlp-pyramid-bio.svg',
          title: '6 mức phân tích NLP, Lỗi chồng chéo tách từ & Lược đồ BIO NER',
          caption: 'Phân biệt nhanh tách từ tiếng Việt và cách gán nhãn `B-PER / I-PER / O / B-ORG`.'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/word2vec-window.gif',
          title: 'Word2Vec: Cửa sổ trượt CBOW vs. Skip-gram',
          caption: 'CBOW dự đoán từ trung tâm từ ngữ cảnh; Skip-gram dự đoán ngữ cảnh từ từ trung tâm.'
        }
      ]
    },
    {
      id: 'b9-formulas',
      title: '6 Công thức RÕ RÀNG cho BoW & TF-IDF (Phần I.11 — bắt buộc thuộc)',
      blocks: [
        {
          type: 'formula',
          name: 'Công thức Bag-of-Words & TF-IDF (8. NLP (1).pdf · Slide 36–42)',
          items: [
            {
              label: 'Công thức 1 — Trọng số TF-IDF của từ $t$ trong văn bản $d$ thuộc tập $D$',
              tex: '\\text{tf-idf}(t, d, D) = \\text{tf}(t, d) \\times \\text{idf}(t, D)',
              desc: 'Trong đó: $N = |D|$ là tổng số văn bản; $f_{t,d}$ là số lần từ $t$ xuất hiện trong $d$; $n_t$ là số văn bản trong $D$ có chứa từ $t$.'
            },
            {
              label: 'Công thức 2 — Term Frequency dạng Nhị phân (Binary) & Tần suất thô (Raw)',
              tex: '\\text{tf}_{\\text{binary}}(t, d) = \\begin{cases} 1 & t \\in d \\\\ 0 & t \\notin d \\end{cases}, \\qquad \\text{tf}_{\\text{raw}}(t, d) = f_{t,d}',
              desc: 'Chính là 2 dạng trọng số cơ bản của mô hình **Bag-of-Words** (Slide 38).'
            },
            {
              label: 'Công thức 3 — Term Frequency dạng Log-scaled (hay dùng trên slide)',
              tex: '\\text{tf}_{\\text{log}}(t, d) = \\begin{cases} 1 + \\log(f_{t,d}) & \\text{nếu } f_{t,d} \\ge 1 \\\\ 0 & \\text{nếu } f_{t,d} = 0 \\end{cases}',
              desc: '**Chú ý quan trọng**: khi $f_{t,d} = 0$ kết quả bằng **$0$** (tuyệt đối không thay $0$ vào $1 + \\log 0$).'
            },
            {
              label: 'Công thức 4 — Term Frequency dạng Augmented (giảm thiên vị văn bản dài)',
              tex: '\\text{tf}_{\\text{aug}}(t, d) = 0.5 + 0.5 \\cdot \\frac{f_{t,d}}{\\max_{t\' \\in d} f_{t\',d}}',
              desc: 'Chia cho tần suất lớn nhất trong văn bản $d$ để văn bản dài không lấn át văn bản ngắn.'
            },
            {
              label: 'Công thức 5 — Inverse Document Frequency chuẩn (IDF)',
              tex: '\\text{idf}(t, D) = \\log\\!\\left(\\frac{N}{n_t}\\right)',
              desc: 'Slide tính tay dùng **logarit tự nhiên $\\ln$** (khi làm bài kiểm tra kỹ đề dùng $\\ln$ hay $\\log_{10}$). Khi từ có mặt ở mọi văn bản ($n_t = N$) thì $\\text{idf} = \\log(1) = 0$.'
            },
            {
              label: 'Công thức 6 — Smooth IDF (tránh chia 0 / làm mượt)',
              tex: '\\text{idf}_{\\text{smooth}}(t, D) = \\log\\!\\left(1 + \\frac{N}{n_t}\\right)',
              desc: 'Luôn dương ngay cả khi $n_t = N$.'
            }
          ]
        }
      ]
    },
    {
      id: 'b9-examples',
      title: 'Ví dụ chuẩn lấy trực tiếp từ slide 8. NLP (1).pdf (Slide 37–42)',
      blocks: [
        {
          type: 'example',
          title: 'Ví dụ — Lập vector BoW & Tính TF-IDF cho 5 văn bản (8. NLP (1).pdf · Slide 37–42)',
          problem: 'Cho tập $D$ gồm $N = 5$ văn bản:\n$d_1 =$ `"the times and the sunday times"`\n$d_2 =$ `"the new york times"`\n$d_3 =$ `"new york post"`\n$d_4 =$ `"los angeles times"`\n$d_5 =$ `"the washington post"`\nLoại tập stop words `{"the", "and"}`. Hãy lập tập từ vựng, vector BoW tần suất cho $d_1, d_2$ và tính TF-IDF dùng $\\text{tf}_{\\text{log}} = 1 + \\ln(f_{t,d})$ và $\\text{idf} = \\ln(N / n_t)$.',
          steps: [
            '**Bước 1 (Tập từ vựng sau bỏ stop words)**: còn $M = 8$ từ xếp theo bảng chữ cái: `[angeles, los, new, post, sunday, times, washington, york]`.',
            '**Bước 2 (Vector BoW tần suất thô — CT 2)**: $d_1$ có `sunday: 1, times: 2` $\\Rightarrow \\text{BoW}(d_1) = [0, 0, 0, 0, 1, 2, 0, 0]$; $d_2$ có `new: 1, times: 1, york: 1` $\\Rightarrow \\text{BoW}(d_2) = [0, 0, 1, 0, 0, 1, 0, 1]$.',
            '**Bước 3 (Đếm số văn bản chứa từng từ $n_t$)**: `times` xuất hiện ở $d_1, d_2, d_4 \\Rightarrow n_t = 3$; `new, post, york` có $n_t = 2$; `angeles, los, sunday, washington` có $n_t = 1$.',
            '**Bước 4 (Tính TF-IDF cho $d_1$ — CT 1, 3, 5)**:\n- Từ `times` ($f=2, n_t=3$): $(1 + \\ln 2) \\times \\ln\\frac{5}{3} = 1.6931 \\times 0.5108 \\approx 0.865 \\approx 0.86$.\n- Từ `sunday` ($f=1, n_t=1$): $(1 + \\ln 1) \\times \\ln\\frac{5}{1} = 1 \\times 1.6094 \\approx 1.61$.',
            '**Bước 5 (Tính TF-IDF cho $d_2$)**:\n- Từ `new` và `york` ($f=1, n_t=2$): $1 \\times \\ln\\frac{5}{2} = 0.916 \\approx 0.92$.\n- Từ `times` ($f=1, n_t=3$): $1 \\times \\ln\\frac{5}{3} = 0.511 \\approx 0.51$.'
          ],
          result: 'Vector TF-IDF: $d_1 = [0, 0, 0, 0, 1.61, 0.86, 0, 0]$ | $d_2 = [0, 0, 0.92, 0, 0, 0.51, 0, 0.92]$.'
        },
        {
          type: 'tip',
          title: 'Bẫy hay gặp khi thi Bài 9',
          items: [
            'Đọc kỹ đề yêu cầu dùng **$\\ln$ (log tự nhiên)** hay **$\\log_{10}$**, và dùng **Raw TF** hay **Log-scaled TF** ($1 + \\ln f$).',
            'Nhớ kiểm tra đề có yêu cầu loại **stop words** trước khi đếm kích thước từ vựng $M$ hay không.',
            '**Static Embedding** (Word2Vec/GloVe) xử lý được **Synonyms**, **KHÔNG** xử lý được **Polysemy**.'
          ]
        }
      ]
    }
  ]
});
