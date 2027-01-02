window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-10',
  number: 10,
  shortTitle: 'Hệ gợi ý (Recommendation)',
  title: 'Bài 10: Hệ gợi ý — Khái niệm, Công thức & Ví dụ trong slide',
  sourceFile: '9. Recommendation system (1).pdf',
  summary: 'Đề cương thi cuối kỳ — Phần II (Recommendation: câu hỏi trắc nghiệm & Đúng/Sai, ít câu hơn các phần trên, không có bài tập tính toán).',
  sections: [
    {
      id: 'b10-concepts',
      title: 'Các khái niệm PHẢI NHỚ (theo 9. Recommendation system (1).pdf)',
      blocks: [
        {
          type: 'table',
          caption: '9 khái niệm cốt lõi của Hệ gợi ý (Slide 16–58)',
          headers: ['Khái niệm', 'Hiểu rõ bản chất & Lưu ý khi thi'],
          rows: [
            ['**3 thành phần của RS**', '**User** (người dùng), **Item** (sản phẩm/phim/tin), **Behavior** (hành vi: Click, Like, Search, Add-to-cart, Purchase, Rate...).'],
            ['**Long-Tail Recommendation**', 'Khai phá và gợi ý các sản phẩm ít phổ biến (nằm ở phần đuôi dài) nhưng khớp gu từng người dùng.'],
            ['**Content-based RS**', 'Dựa vào hồ sơ người dùng + **Đặc trưng mô tả sản phẩm** (thể loại, tiêu đề, thông số) để gợi ý món tương tự.'],
            ['**Collaborative Filtering (CF)**', 'Chỉ dựa vào **hành vi tương tác cộng đồng** (**KHÔNG** cần đặc trưng sản phẩm): **User-based** tìm user cùng gu; **Item-based** tìm item hay được cộng đồng chọn cùng.'],
            ['**Knowledge-based & Hybrid RS**', '**Knowledge-based** dùng tri thức miền / đồ thị tri thức (Knowledge Graph); **Hybrid** kết hợp nhiều hướng để khắc phục điểm yếu (như *cold-start*).'],
            ['**Explicit vs. Implicit Feedback**', '**Explicit**: người dùng chấm điểm rõ (1–5 sao). **Implicit**: chỉ có hành vi ngầm (click/xem) — **ô trống không đồng nghĩa với ghét** (có thể chưa thấy).'],
            ['**Correlative vs. Sequential**', '**Correlative**: các món chọn **cùng lúc** trong 1 giỏ hàng (luật kết hợp). **Sequential**: các món chọn **tuần tự theo thời gian**. **Basket Sequence**: chuỗi nhiều giỏ hàng liên tiếp.'],
            ['**Đánh giá Online vs. Offline**', '**Online**: *User Study* và *A/B Testing* trên người dùng thật. **Offline**: đo trên dữ liệu lịch sử (Train/Validation/Test).'],
            ['**Quy tắc chia tập dữ liệu chuỗi**', 'Khi đánh giá Offline cho dữ liệu chuỗi/thời gian, **BẮT BUỘC chia theo các khoảng thời gian liên tiếp không chồng lấn** (quá khứ train $\\to$ tương lai test), KHÔNG chia ngẫu nhiên.']
          ]
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/rs-types-longtail.svg',
          title: 'Phân bố Long-Tail & Content-Based vs. Collaborative Filtering (Slide 22–29)',
          caption: 'Chú ý hay nhầm: **Item-based CF** dùng dữ liệu cộng đồng, **KHÔNG** dùng đặc trưng sản phẩm như Content-Based.'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/cf-matrix.gif',
          title: 'Collaborative Filtering điền ô thiếu & Matrix Factorization',
          caption: 'Điền ô `?` từ láng giềng cùng gu hoặc phân rã ma trận $X_{n\\times m} \\approx U_{n\\times k} V_{k\\times m}$.'
        }
      ]
    },
    {
      id: 'b10-formulas',
      title: '6 Công thức RÕ RÀNG cần nhận diện (Slide 38–58)',
      blocks: [
        {
          type: 'formula',
          name: 'Công thức Học gợi ý & Độ đo đánh giá RS',
          items: [
            {
              label: 'Công thức 1 — Dự đoán điểm Collaborative Filtering (CF)',
              tex: '\\hat{y}_{i,u} = \\frac{\\sum_{u_j \\in N(u,i)} \\bar{y}_{i,u_j}\\cdot \\text{sim}(u, u_j)}{\\sum_{u_j \\in N(u,i)} \\big|\\text{sim}(u, u_j)\\big|}',
              desc: 'Mẫu số bắt buộc có dấu giá trị tuyệt đối $|\\text{sim}|$ để các hệ số âm không triệt tiêu mẫu số.'
            },
            {
              label: 'Công thức 2 — Matrix Factorization ($X_{n\\times m} \\approx U_{n\\times k} V_{k\\times m}$)',
              tex: '\\min_{U, V}\\; \\sum_{(i,j)} \\left(X_{ij} - \\mathbf{U}_i \\mathbf{V}_j^\\top\\right)^2 + \\lambda\\left(\\|U\\|_2 + \\|V\\|_2\\right)',
              desc: 'Học ma trận nhân tố ẩn $U$ (người dùng) và $V$ (sản phẩm) với số chiều ẩn $k$.'
            },
            {
              label: 'Công thức 3 — BPR (Bayesian Personalized Ranking — cho Implicit Feedback)',
              tex: '\\prod_{u \\in U} p(>_u \\mid \\Theta) = \\prod_{(u,i,j) \\in D_S} \\sigma\\!\\left(\\hat{x}_{ui} - \\hat{x}_{uj}\\right)',
              desc: 'Tối ưu xác suất món đã tương tác $i$ xếp hạng cao hơn món chưa tương tác $j$ ($i >_u j$).'
            },
            {
              label: 'Công thức 4 — Sai số dự đoán điểm sao: MAE & RMSE',
              tex: '\\text{MAE} = \\frac{1}{n}\\sum_{i=1}^{n} |y_i - \\hat{y}_i|, \\qquad \\text{RMSE} = \\sqrt{\\frac{1}{n}\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2}',
              desc: 'Dùng cho bài toán dự đoán điểm rating (càng nhỏ càng tốt).'
            },
            {
              label: 'Công thức 5 — Precision@K & Recall@K (KHÔNG xét thứ tự trong Top-K)',
              tex: '\\text{Precision}@K = \\frac{\\#\\text{Relevant trong Top-}K}{K}, \\qquad \\text{Recall}@K = \\frac{\\#\\text{Relevant trong Top-}K}{\\text{Tổng }\\#\\text{Relevant thực tế}}',
              desc: 'Chỉ quan tâm có bao nhiêu món đúng lọt vào Top-$K$, không phân biệt vị trí 1 hay vị trí $K$.'
            },
            {
              label: 'Công thức 6 — Độ đo xếp hạng có xét thứ tự: DCG, nDCG & MRR',
              tex: '\\text{DCG}_p = \\sum_{i=1}^{p} \\frac{\\text{rel}_i}{\\log_2(i + 1)}, \\qquad \\text{nDCG}_p = \\frac{\\text{DCG}_p}{\\text{IDCG}_p}, \\qquad \\text{MRR} = \\frac{1}{N}\\sum_{i=1}^{N} \\frac{1}{\\text{rank}_i}',
              desc: 'Vị trí đầu bảng ($i = 1$) được trọng số cao nhất ($\\log_2(1+1) = 1$). **MRR** đánh giá vị trí của kết quả đúng đầu tiên.'
            }
          ]
        }
      ]
    },
    {
      id: 'b10-examples',
      title: 'Ví dụ minh họa từ slide 9. Recommendation system (1).pdf',
      blocks: [
        {
          type: 'example',
          title: 'Ví dụ — Phân biệt các tình huống & độ đo trên slide (Slide 25, 45–48, 55–58)',
          problem: 'Nhận diện đúng phương pháp và độ đo cho 3 tình huống trích trực tiếp từ slide Bài 10.',
          steps: [
            '**Content-based (Slide 25)**: Khách xem ổ cứng `WD Blue 1TB` $\\to$ gợi ý `Seagate 1TB`, `WD Black 1TB` dựa trên thông số chung (*1TB HDD*).',
            '**Correlative vs. Sequential (Slide 45–48)**: `{Burger, Fries} ⇒ {Drink}` mua cùng 1 hóa đơn là **Correlative**; chuỗi `Sữa công thức → Bình sữa → Núm ty → Cọ rửa` mua nối tiếp theo thời gian là **Sequential**.',
            '**Chọn độ đo (Slide 55–58)**: Dự đoán số sao phim `Toy Story` dùng **MAE / RMSE**; đánh giá Top-3 không xét thứ tự dùng **P@3 / R@3**; đánh giá danh sách 5 phim có ưu tiên thứ tự đầu bảng dùng **nDCG@5**.'
          ],
          result: 'Phân biệt chính xác đầu vào (Content vs. CF), kiểu liên kết (Correlative vs. Sequential) và độ đo.'
        },
        {
          type: 'tip',
          title: 'Bẫy hay gặp khi thi Bài 10',
          items: [
            '**Item-based CF $\\neq$ Content-based**: Item-based CF dựa trên hành vi cộng đồng, không dùng mô tả sản phẩm.',
            '**BPR** dùng cho **Implicit Feedback**, tối ưu **thứ hạng cặp**.',
            'Chia tập dữ liệu chuỗi Offline PHẢI theo **khoảng thời gian liên tiếp không chồng lấn**.'
          ]
        }
      ]
    }
  ]
});
