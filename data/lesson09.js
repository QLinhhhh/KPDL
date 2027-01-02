window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-09',
  number: 9,
  shortTitle: 'NLP: BoW & TF-IDF',
  title: 'Bài 9: NLP — Trọng tâm Bag-of-Words, TF-IDF & Embeddings',
  sourceFile: '8. NLP (1).pdf',
  summary: 'Trọng tâm thi cuối kỳ (Phần I.11 · tính toán điền số BoW & TF-IDF; Phần II.5 · khái niệm NLP cốt lõi: tách từ tiếng Việt, NER BIO, Word2Vec, BERT).',
  sections: [
    {
      id: 'nlp-bow-tfidf',
      title: 'Bài tập tính toán trọng tâm: Bag-of-Words (BoW) & TF-IDF',
      blocks: [
        {
          type: 'list',
          title: 'Mô hình Bag-of-Words (BoW)',
          items: [
            'Xây bộ từ vựng $M$ từ phân biệt (thường loại *stop words*), biểu diễn mỗi văn bản $d$ thành vector $M$ chiều đếm tần suất từ $f_{t,d}$.',
            '**Nhược điểm**: **mất thứ tự từ** và ngữ cảnh; vector rất thưa khi từ vựng lớn.'
          ]
        },
        {
          type: 'formula',
          name: 'Công thức TF-IDF (bắt buộc thuộc cho bài tập tính toán Phần I.11)',
          items: [
            {
              label: 'Trọng số TF-IDF ($N = |D|$ tổng số văn bản, $n_t$ = số văn bản chứa từ $t$)',
              tex: '\\text{tf-idf}(t, d, D) = \\text{tf}(t, d) \\times \\text{idf}(t, D)'
            },
            {
              label: 'Các biến thể $\\text{tf}(t, d)$ thường gặp khi thi',
              tex: '\\begin{aligned} \\text{Raw:} &\\; f_{t,d}, &\\qquad \\text{Binary:} &\\; \\mathbb{I}(t \\in d) \\in \\{0, 1\\}, \\\\ \\text{Log-scaled:} &\\; \\begin{cases} 1 + \\log(f_{t,d}) & f_{t,d} \\ge 1 \\\\ 0 & f_{t,d} = 0 \\end{cases}, &\\qquad \\text{Augmented:} &\\; 0.5 + 0.5\\,\\frac{f_{t,d}}{\\max_{t\'\\in d} f_{t\',d}} \\end{aligned}',
              desc: '**Augmented TF** chống thiên vị văn bản dài. Chú ý Log-scaled: khi $f_{t,d}=0$ thì $\\text{tf}=0$ (không thế vào $1+\\log 0$).'
            },
            {
              label: 'Các biến thể $\\text{idf}(t, D)$ (slide dùng log tự nhiên $\\ln$; kiểm tra cơ số đề bài $\\ln$ hay $\\log_{10}$)',
              tex: '\\text{Chuẩn: } \\log\\!\\left(\\frac{N}{n_t}\\right), \\qquad \\text{Smooth: } \\log\\!\\left(1 + \\frac{N}{n_t}\\right)',
              desc: 'Từ xuất hiện ở mọi văn bản ($n_t = N$) có $\\text{idf} = \\log(1) = 0$ $\\Rightarrow$ tự động loại stop words.'
            }
          ]
        },
        {
          type: 'example',
          title: 'Tính BoW & TF-IDF (dùng ln) trên 5 văn bản (Slide chuẩn)',
          problem: '$N=5$: $d_1=$`"the times and the sunday times"`, $d_2=$`"the new york times"`, $d_3=$`"new york post"`, $d_4=$`"los angeles times"`, $d_5=$`"the washington post"`. Bỏ `{"the", "and"}`. Dùng $(1+\\ln f_{t,d})\\times\\ln(5/n_t)$.',
          steps: [
            'Từ vựng còn $M=8$ từ: `[angeles, los, new, post, sunday, times, washington, york]`.',
            'Tần suất văn bản $n_t$: `times` $=3$; `new, post, york` $=2$; `angeles, los, sunday, washington` $=1$.',
            'Trong $d_1$ (`times` $f=2$, `sunday` $f=1$): $\\text{tf-idf}(\\text{times}, d_1) = (1 + \\ln 2)\\ln\\frac{5}{3} = 1.6931 \\times 0.5108 \\approx 0.865$; $\\text{tf-idf}(\\text{sunday}, d_1) = 1 \\times \\ln\\frac{5}{1} \\approx 1.609$.',
            'Trong $d_2$: `new, york` $= \\ln\\frac{5}{2} \\approx 0.916$; `times` $= \\ln\\frac{5}{3} \\approx 0.511$.'
          ],
          result: '$d_1: [0,0,0,0,1.61,0.86,0,0] \\mid d_2: [0,0,0.92,0,0,0.51,0,0.92]$.'
        }
      ]
    },
    {
      id: 'nlp-concepts',
      title: 'Kiến thức NLP cốt lõi: Tách từ, NER & Word Embeddings',
      blocks: [
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/nlp-pyramid-bio.svg',
          title: '6 mức phân tích NLP, Tách từ tiếng Việt & Nhãn BIO NER',
          caption: 'Tiếng Việt đơn âm tiết, không biến hình (dấu cách chỉ tách hình vị, không tách từ ghép) $\\Rightarrow$ bắt buộc **Tách từ**; Longest Matching dễ dính **lỗi chồng chéo**.'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/word2vec-window.gif',
          title: 'Word2Vec: CBOW (ngữ cảnh → từ giữa) vs. Skip-gram (từ giữa → ngữ cảnh)',
          caption: 'Word2Vec, GloVe, FastText là **Static Embedding**: mỗi từ chỉ có 1 vector cố định.'
        },
        {
          type: 'table',
          caption: 'So sánh nhanh biểu diễn từ & Tác vụ NLP hay hỏi',
          headers: ['Khái niệm / Mô hình', 'Điểm chốt cần nhớ'],
          rows: [
            ['**NER (lược đồ BIO)**', '`B-` bắt đầu thực thể, `I-` phần tiếp theo của thực thể, `O` ngoài thực thể.'],
            ['**Static Embedding** (Word2Vec, GloVe)', 'Xử lý tốt **đồng nghĩa (Synonyms)** nhưng **KHÔNG xử lý được từ đa nghĩa (Polysemy)**.'],
            ['**Contextual Embedding** (ELMo, BERT)', 'Vector từ thay đổi theo ngữ cảnh câu $\\Rightarrow$ xử lý tốt cả **đồng nghĩa & đa nghĩa**. BERT pre-train bằng **MLM + NSP** rồi **Fine-tuning**.']
          ]
        }
      ]
    }
  ]
});
