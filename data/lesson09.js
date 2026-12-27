window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-09',
  number: 9,
  shortTitle: 'Xử lý ngôn ngữ tự nhiên (NLP)',
  title: 'Bài 9: Xử lý ngôn ngữ tự nhiên (Natural Language Processing)',
  sourceFile: '8. NLP (1).pdf',
  summary: 'Trọn bộ NLP (đặc biệt cho tiếng Việt): 6 mức phân tích, 10 mức đơn vị, bài toán tách từ tiếng Việt & lỗi chồng chéo, biểu diễn văn bản (BoW, TF-IDF với công thức chuẩn, Word2Vec CBOW/Skip-gram, ELMo, BERT), trích xuất thông tin (NER BIO, RELEX2020) và các độ đo đánh giá.',
  objectives: [
    'Phân biệt 6 mức phân tích ngôn ngữ, 10 mức đơn vị văn bản và điểm khác biệt cốt lõi tiếng Anh vs. tiếng Việt.',
    'Hiểu lỗi **chồng chéo từ** của Longest Matching, bộ nhãn **VietTreebank (13 chính / 29 con)** và lược đồ **BIO NER**.',
    'Tính thành thạo vector **BoW** và **TF-IDF** (5 kiểu TF, 3 kiểu IDF, dùng log tự nhiên $\\ln$ theo slide).',
    'So sánh **Static Embedding** (Word2Vec: CBOW vs. Skip-gram) với **Contextual Embedding** (ELMo, BERT) và nhớ đúng cặp độ đo (ROUGE, LAS/UAS, WER/SER, MOS).'
  ],
  sections: [
    {
      id: 'nlp-intro',
      title: 'Tổng quan NLP, 6 Mức phân tích & Đặc thù tiếng Việt',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Máy tính chỉ hiểu số $0$ và $1$, không hiểu ngôn ngữ người — nhất là câu nhập nhằng kiểu *"Ông già đi nhanh quá"* (ông già đi bộ nhanh hay ông ấy nhanh già?). Riêng **tiếng Việt** là ngôn ngữ **đơn âm tiết, không biến hình**: dấu cách chỉ tách **âm tiết (hình vị)** chứ KHÔNG tách **từ** (`Gia đình` là 1 từ ghép gồm 2 hình vị) $\\Rightarrow$ nên bắt buộc phải có bước **Tách từ (*Word Segmentation*)**!'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/nlp-pyramid-bio.svg',
          title: '6 Mức phân tích ngôn ngữ, Lỗi chồng chéo tách từ tiếng Việt & Nhãn BIO NER',
          caption: 'Quan sát ngay lý do Longest Matching tách sai *"Học sinh học sinh học"* và cách gán nhãn thực thể `B-PER / I-PER / O / B-ORG`.'
        },
        {
          type: 'list',
          title: '10 mức đơn vị văn bản & 5 thách thức của NLP',
          items: [
            '**10 mức đơn vị (nhỏ $\\to$ lớn)**: `Character` $<$ `Token (Hình vị)` $<$ `Word (Từ)` $<$ `Phrase (Cụm)` $<$ `Clause (Mệnh đề)` $<$ `Sentence (Câu)` $<$ `Paragraph (Đoạn)` $<$ `Document` $<$ `Multi-document` $<$ `Corpus (Kho ngữ liệu)`.',
            '**5 thách thức NLP**: (1) Nhập nhằng ở mọi mức; (2) Ngữ cảnh phức tạp; (3) Tính mờ/xấp xỉ (*"điện thoại đấy cũng được"*); (4) Cần suy luận logic; (5) Từ mới & teencode sinh ra liên tục (*"Ờ mây zing, gút chóp"*).',
            '**Kim tự tháp ứng dụng (đáy $\\to$ đỉnh)**: Truy hồi/Phân loại $\\to$ Thực thể/Đồng tham chiếu $\\to$ Trích xuất thông tin (IE) $\\to$ Hỏi đáp (QA) & Tóm tắt.'
          ]
        },
        {
          type: 'table',
          caption: 'Các bài toán nền (Core NLP Tasks) trọng tâm cho tiếng Việt',
          headers: ['Bài toán nền', 'Nội dung & Kỹ thuật chính cần nhớ'],
          rows: [
            ['**Tách câu & Tokenizer**', 'Nhập nhằng dấu `.` trong số thập phân / ngoặc kép (SVM/Maxent đạt **$95\\%$**). Chuẩn hóa dấu (`hoà → hòa`).'],
            ['**Tách từ (Word Segmentation)**', '**Longest Matching** bị lỗi **chồng chéo từ**. 3 nhóm kỹ thuật: Từ điển/luật, Phân lớp (SVM/Maxent), Gán nhãn chuỗi (CRF, MEMM, Beam search).'],
            ['**Gán nhãn từ loại (POS)**', 'Chuẩn **VietTreebank**: **$13$ nhãn chính** (`N,V,A,P,M,D,R,E,C,I,O,Z,X`) và **$29$ nhãn con**. Dùng RDR, CRF, PhoBERT/BiLSTM-CRF.'],
            ['**Chunking & SRL**', '**Chunking**: tách cụm NP, VP, AP, PP. **SRL (Vai nghĩa)**: 16 vai trong VCL (Agent, Patient, Theme, Location...).'],
            ['**Cú pháp vs. Phụ thuộc**', '**Constituency**: cây cụm từ theo luật **CFG**. **Dependency**: cung phụ thuộc có hướng, chấm bằng **LAS** & **UAS**.'],
            ['**Đồng tham chiếu**', 'Nối cụm chỉ cùng thực thể (`A Bug\'s Life ↔ nó`). Gồm 3 pha: Tiền xử lý $\\to$ Tạo cặp đặc trưng $\\to$ Phân lớp SVM.']
          ]
        },
        {
          type: 'example',
          title: 'Phân rã câu tiếng Việt (baomoi.vn) & Chuỗi nhãn BIO NER',
          problem: 'Phân tích câu *"Gia đình ông Trần Văn Bé khó khăn nên được các bạn thanh niên cắt tóc miễn phí"* và gắn nhãn BIO cho *"Mark Zuckerberg là người sáng lập Facebook"*.',
          steps: [
            '**Tách từ vs. Hình vị**: `Gia` và `đình` là 2 **hình vị**, ghép thành từ `Gia_đình`, `Trần_Văn_Bé`, `khó_khăn`, `cắt_tóc`, `miễn_phí`.',
            '**Chồng chéo Longest Matching**: *"Học sinh học sinh học."* bị tách sai thành `Học sinh | học sinh | học.` thay vì `Học sinh | học | sinh học.`.',
            '**Lược đồ BIO**: `Mark/B-PER` `Zuckerberg/I-PER` `là/O` `người/O` `sáng/O` `lập/O` `Facebook/B-ORG`.'
          ],
          result: 'Luôn phân biệt rõ Hình vị $<$ Từ ghép và quy ước `B-` (mở đầu), `I-` (tiếp nối), `O` (ngoài thực thể).'
        }
      ]
    },
    {
      id: 'nlp-representation',
      title: 'Biểu diễn văn bản: BoW, TF-IDF, Word2Vec & BERT',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Muốn máy đọc hiểu văn bản, phải đổi chữ thành **vector số**. **Bag-of-Words (BoW)** chỉ đếm từ như bỏ vào túi (mất thứ tự). **TF-IDF** thông minh hơn: từ nào **lặp nhiều trong bài này (TF cao)** nhưng **hiếm gặp ở các bài khác (IDF cao)** mới là từ khóa quan trọng — còn từ xuất hiện ở mọi bài (như `"the"`) thì $\\text{IDF} = 0$ bị loại ngay!'
        },
        {
          type: 'formula',
          name: 'Công thức Bag-of-Words & Các biến thể TF-IDF chuẩn toán học',
          items: [
            {
              label: 'Trọng số TF-IDF của từ $t$ trong văn bản $d$ thuộc tập $D$ ($N = |D|$, $n_t$ = số văn bản chứa $t$)',
              tex: '\\text{tf-idf}(t, d, D) = \\text{tf}(t, d) \\times \\text{idf}(t, D)'
            },
            {
              label: '5 cách tính $\\text{tf}(t, d)$ (tần suất từ $f_{t,d}$ trong văn bản $d$)',
              tex: '\\begin{aligned} \\text{1. Binary:} &\\quad \\mathbb{I}(t \\in d) \\in \\{0, 1\\} \\\\ \\text{2. Raw:} &\\quad f_{t,d} \\\\ \\text{3. Log-scaled:} &\\quad \\begin{cases} 1 + \\log(f_{t,d}) & \\text{nếu } f_{t,d} \\ge 1 \\\\ 0 & \\text{nếu } f_{t,d} = 0 \\end{cases} \\\\ \\text{4. Augmented:} &\\quad 0.5 + 0.5\\,\\frac{f_{t,d}}{\\max_{t\' \\in d} f_{t\',d}} \\qquad (\\text{tổng quát: } \\alpha + (1-\\alpha)\\frac{f_{t,d}}{\\max f}) \\end{aligned}',
              desc: '**Augmented TF** giúp **giảm thiên vị văn bản dài**.'
            },
            {
              label: '3 cách tính $\\text{idf}(t, D)$ (slide dùng logarit tự nhiên $\\ln$ khi tính tay)',
              tex: '\\text{Thường: } \\log\\!\\left(\\frac{N}{n_t}\\right), \\qquad \\text{Smooth: } \\log\\!\\left(1 + \\frac{N}{n_t}\\right), \\qquad \\text{Max: } \\log\\!\\left(1 + \\frac{\\max_{t\' \\in d} n_{t\'}}{n_t}\\right)',
              desc: 'Khi từ có mặt ở mọi văn bản ($n_t = N$) thì $\\log(N/N) = 0$ $\\Rightarrow$ tự động triệt tiêu stop words.'
            }
          ]
        },
        {
          type: 'example',
          title: 'Tính BoW và TF-IDF (dùng ln) cho 5 bài báo (Slide 37–42)',
          problem: '$N=5$: $d_1=$`"the times and the sunday times"`, $d_2=$`"the new york times"`, $d_3=$`"new york post"`, $d_4=$`"los angeles times"`, $d_5=$`"the washington post"`. Bỏ stop words `{"the", "and"}`. Tính TF-IDF bằng $(1 + \\ln f_{t,d}) \\times \\ln(5/n_t)$.',
          steps: [
            'Từ vựng còn $M=8$ từ: `[angeles, los, new, post, sunday, times, washington, york]`.',
            'Đếm số văn bản chứa từng từ ($n_t$): `times` $=3$; `new, post, york` $=2$; `angeles, los, sunday, washington` $=1$.',
            'Tính $d_1$ (`times` xuất hiện $2$ lần, `sunday` $1$ lần): $\\text{tf-idf}(\\text{times}, d_1) = (1 + \\ln 2) \\times \\ln\\frac{5}{3} = 1.6931 \\times 0.5108 \\approx 0.86$; $\\text{tf-idf}(\\text{sunday}, d_1) = 1 \\times \\ln\\frac{5}{1} \\approx 1.61$.',
            'Tính $d_2$: `new, york` $= 1 \\times \\ln\\frac{5}{2} \\approx 0.92$; `times` $= 1 \\times \\ln\\frac{5}{3} \\approx 0.51$.'
          ],
          result: '$d_1: [0,0,0,0,1.61,0.86,0,0] \\mid d_2: [0,0,0.92,0,0,0.51,0,0.92] \\mid d_4: [1.61,1.61,0,0,0,0.51,0,0]$.'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/word2vec-window.gif',
          title: 'Mô phỏng Word2Vec — Cơ chế cửa sổ trượt (CBOW vs. Skip-gram)',
          caption: '**CBOW**: lấy ngữ cảnh đoán từ giữa; **Skip-gram**: lấy từ giữa đoán ngữ cảnh (học ngữ nghĩa vượt trội CBOW: $50.0\\%$ vs. $15.5\\%$).'
        },
        {
          type: 'table',
          caption: 'So sánh Static Word Embedding vs. Contextual Embedding (ELMo, BERT)',
          headers: ['Phương pháp', 'Cơ chế chính', 'Đồng nghĩa (Synonyms) & Đa nghĩa (Polysemy)'],
          rows: [
            ['**Static Embedding** (Word2Vec, GloVe, FastText)', 'Mỗi từ có đúng **1 vector cố định** (VD $\\vec{\\text{Paris}} - \\vec{\\text{France}} + \\vec{\\text{Germany}} \\approx \\vec{\\text{Berlin}}$).', 'Đồng nghĩa: **Tốt ✓** · Đa nghĩa: **KHÔNG xử lý được ✗**.'],
            ['**ELMo**', 'Mạng **Bi-LSTM nhiều tầng**, trộn tuyến tính các tầng bằng $\\alpha_1, \\alpha_2, \\alpha_3$ theo từng tác vụ.', 'Xử lý tốt cả **đồng nghĩa & đa nghĩa ✓**.'],
            ['**BERT / Transformer**', 'Multi-Head Attention + Positional Encoding + tách từ con **BPE**. 2 pha: **Pre-training** (**MLM + NSP**) $\\to$ **Fine-tuning**.', 'Xử lý tốt cả **đồng nghĩa & đa nghĩa ✓**.']
          ]
        }
      ]
    },
    {
      id: 'nlp-apps-metrics',
      title: 'Trích xuất thông tin (IE), Ứng dụng NLP & Độ đo đánh giá',
      blocks: [
        {
          type: 'list',
          title: 'Trích xuất thông tin (IE): NER, RE & Event Extraction',
          items: [
            '**NER**: nhận diện thực thể (Người, Tổ chức, Địa danh...) theo chuẩn **BIO**.',
            '**RE (VLSP RELEX2020 — hay ra thi!)**: 4 quan hệ gồm **`LOCATED`, `PART-WHOLE`, `AFFILIATION`** đều **CÓ HƯỚNG**; **CHỈ DUY NHẤT `PERSONAL-SOCIAL` (PER–PER)** là **VÔ HƯỚNG**.',
            '**EE (Trích xuất sự kiện)**: 4 thành phần — Thực thể, **Trigger sự kiện** (từ báo hiệu, VD *tông xe*), Tham số và Vai trò tham số.'
          ]
        },
        {
          type: 'table',
          caption: 'Độ đo đánh giá chuẩn cho từng bài toán NLP (rất hay hỏi ghép cặp)',
          headers: ['Bài toán NLP', 'Ghi chú chính trên slide', 'Độ đo đánh giá chuẩn'],
          rows: [
            ['**Tóm tắt văn bản**', 'Trích xuất (*Extractive*) vs. Tóm lược (*Abstractive*).', '**ROUGE-1 / 2 / 3 / 4 (F1)**'],
            ['**Dependency Parsing**', 'Đánh giá cây phụ thuộc có hướng.', '**LAS** & **UAS**'],
            ['**Hỏi đáp (QA)**', 'Kết hợp Wikipedia (**KLB**: Precision cao) + Google (**SEB**: Recall cao) đạt Top1 $80.72\\%$.', '**Precision, Recall, F1** (SQuAD thêm **EM**)'],
            ['**ASR (Nhận dạng tiếng nói)**', 'Giọng nói $\\to$ văn bản.', '**WER** & **SER** (càng thấp càng tốt)'],
            ['**TTS (Tổng hợp tiếng nói)**', 'Văn bản $\\to$ giọng nói (Tacotron2, TensorflowTTS).', '**MOS**, Naturalness, Intelligibility']
          ]
        },
        {
          type: 'tip',
          title: 'Điểm bẫy hay gặp khi thi Bài 9',
          items: [
            'Tiếng Việt **không biến hình, đơn âm tiết** $\\Rightarrow$ bắt buộc tách từ; lỗi kinh điển của Longest Matching là **chồng chéo từ**.',
            '**VietTreebank**: **$13$ nhãn chính**, **$29$ nhãn con**.',
            '**RELEX2020**: chỉ **`PERSONAL-SOCIAL`** là vô hướng.',
            '**Static Embedding** xử lý được **Synonyms**, **KHÔNG** xử lý được **Polysemy**.',
            'Log-scaled TF: khi $f_{t,d}=0$ kết quả bằng **$0$** (KHÔNG thay vào $1+\\log 0$).'
          ]
        }
      ]
    }
  ]
});
