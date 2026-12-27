window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-10',
  number: 10,
  shortTitle: 'Hệ gợi ý (Recommendation)',
  title: 'Bài 10: Hệ gợi ý (Recommendation System)',
  sourceFile: '9. Recommendation system (1).pdf',
  summary: 'Nền tảng Hệ gợi ý trực quan kèm GIF: Long-Tail Recommendation, phân biệt 6 loại hệ gợi ý, nguyên lý học User-Item (CF, Matrix Factorization, BPR cho Implicit) & Item-Item (Basket/Sequence), đánh giá Online/Offline và toàn bộ công thức MAE/RMSE, P@K/R@K, nDCG@K, MRR.',
  objectives: [
    'Hiểu 3 thành phần (User, Item, Behavior), lợi ích doanh nghiệp/khách hàng và ý nghĩa **Long-Tail**.',
    'Phân biệt rõ nguồn đầu vào của **Content-based**, **Collaborative Filtering (User/Item-based)**, **Knowledge-based**, **Hybrid**, **Explainable**.',
    'Vận dụng chuẩn công thức **CF Rating**, **Matrix Factorization**, **BPR** và phân biệt Correlative vs. Sequential vs. Basket Sequence.',
    'Tính chính xác **MAE, MSE, RMSE**, **Precision@K, Recall@K**, **CG, DCG, nDCG@K**, **MRR** và quy tắc chia tập dữ liệu chuỗi.'
  ],
  sections: [
    {
      id: 'rs-intro-types',
      title: 'Tổng quan Hệ gợi ý, Long-Tail & Phân loại 6 loại RS',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Một cửa hàng trực tuyến có hàng triệu sản phẩm — ai cũng biết vài món siêu hot (*Popular*), nhưng phần lớn kho hàng nằm ở vùng **Đuôi dài (Long-Tail)** mà khách không bao giờ tự gõ tìm nổi. **Hệ gợi ý (RS)** chính là người trợ lý thông minh lôi đúng món hợp gu trong vùng Long-Tail đặt ngay trước mắt bạn!'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/rs-types-longtail.svg',
          title: 'Phân bố Long-Tail & Phân biệt Content-Based vs. Collaborative Filtering',
          caption: 'Chú ý rất hay nhầm: **Item-based CF** dựa trên **hành vi cộng đồng**, KHÔNG dùng đặc trưng mô tả sản phẩm như **Content-Based**!'
        },
        {
          type: 'list',
          title: '3 thành phần cốt lõi & Lợi ích của Hệ gợi ý',
          items: [
            '**3 thành phần**: **User** (người dùng), **Item** (phim, nhạc, sản phẩm, tin tức), **Behavior** (Click, Like, Search, Add-to-cart, Purchase, Rate, Duration...).',
            '**4 lợi ích cho Doanh nghiệp**: Giảm chi phí tìm kiếm; Tăng hài lòng khách hàng; Giáo dục khách hàng về sản phẩm; Tối ưu doanh số & lợi nhuận.',
            '**2 lợi ích cho Khách hàng**: Dễ tìm thứ mình cần; Có trợ lý hỗ trợ trên website.'
          ]
        },
        {
          type: 'table',
          caption: 'Phân loại 6 kiểu Hệ gợi ý theo nguồn thông tin đầu vào',
          headers: ['Loại Hệ gợi ý', 'Nguồn thông tin đầu vào', 'Cách hoạt động & Ví dụ'],
          rows: [
            ['**Personalized RS**', 'User profile + ngữ cảnh', 'Cá nhân hóa riêng cho từng người dùng.'],
            ['**Content-based RS**', 'User profile + **Đặc trưng sản phẩm** (Title, Genre...)', 'Bạn thích ổ cứng WD Blue 1TB $\\to$ gợi ý Seagate 1TB, WD Black 1TB (cùng đặc trưng).'],
            ['**Collaborative Filtering (CF)**', 'User profile + **Dữ liệu cộng đồng** (KHÔNG cần mô tả SP)', '**User-based**: tìm người giống bạn; **Item-based**: tìm món hay được cộng đồng chọn cùng. VD: **Netflix Prize (\\$1M, 2009)** thắng với $\\text{RMSE} = 0.8567$.'],
            ['**Knowledge-based RS**', 'User + SP + **Mô hình tri thức**', 'Dùng **Knowledge Graph** nối ca sĩ, album, thể loại (VD Alice nghe *Shape of You* $\\to$ qua *Ed Sheeran* gợi ý *Castle on the Hill*).'],
            ['**Hybrid RS**', 'Kết hợp cả 4 nguồn trên', 'Khung hợp nhất khắc phục điểm yếu từng phương pháp riêng lẻ.'],
            ['**Explainable RS**', 'RS + Mô-đun giải thích', 'Vừa gợi ý vừa giải thích lý do (*"Vì bạn đã xem..."*).']
          ]
        }
      ]
    },
    {
      id: 'rs-learning',
      title: 'Nguyên lý học: Collaborative Filtering, Matrix Factorization & BPR',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Dữ liệu đánh giá của người dùng tạo thành một bảng khổng lồ đầy dấu **`?`** (chưa xem/chưa chấm). Với **Explicit feedback** (chấm 1–5 sao), ta điền ô `?` bằng cách hỏi trung bình những người cùng gu (**CF**) hoặc phân tích ma trận thành tích 2 ma trận nhỏ (**Matrix Factorization**). Với **Implicit feedback** (chỉ có click `+` và trống `?`), ô `?` *không có nghĩa là ghét* (có khi khách chưa thấy!) $\\Rightarrow$ dùng **BPR** học xếp hạng theo cặp: món đã click đứng **trên** món chưa click!'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/cf-matrix.gif',
          title: 'Mô phỏng Collaborative Filtering điền ô thiếu & Matrix Factorization',
          caption: 'Quan sát cách tìm láng giềng có độ tương đồng cao (`User B`, `User D`) để dự đoán điểm `4.5★` cho ô `?`, và ý tưởng phân rã $X_{n\\times m} \\approx U_{n\\times k} \\times V_{k\\times m}$.'
        },
        {
          type: 'formula',
          name: '3 công thức cốt lõi cho User–Item (Explicit & Implicit)',
          items: [
            {
              label: '1. Dự đoán điểm Collaborative Filtering (lưu ý trị tuyệt đối ở mẫu số!)',
              tex: '\\hat{y}_{i,u} = \\frac{\\sum_{u_j \\in N(u,i)} \\bar{y}_{i,u_j}\\cdot \\text{sim}(u, u_j)}{\\sum_{u_j \\in N(u,i)} \\big|\\text{sim}(u, u_j)\\big|}',
              desc: 'Mẫu số bắt buộc có dấu giá trị tuyệt đối $|\\text{sim}|$ để các hệ số tương đồng âm không triệt tiêu nhau về $0$.'
            },
            {
              label: '2. Matrix Factorization ($X_{n\\times m} \\approx U_{n\\times k} V_{k\\times m}$ với $k$ nhân tố ẩn)',
              tex: '\\min_{U, V} \\; \\sum_{(i,j)} \\left(X_{ij} - \\mathbf{U}_i \\mathbf{V}_j^\\top\\right)^2 + \\lambda\\left(\\|U\\|_2 + \\|V\\|_2\\right)'
            },
            {
              label: '3. Bayesian Personalized Ranking — BPR (cho Implicit Feedback)',
              tex: '\\prod_{u \\in U} p(>_u \\mid \\Theta) = \\prod_{(u,i,j) \\in D_S} \\sigma\\!\\left(\\hat{x}_{ui} - \\hat{x}_{uj}\\right)',
              desc: 'Tối ưu hóa xác suất để món đã tương tác $i$ luôn được xếp hạng cao hơn món chưa tương tác $j$ ($i >_u j$), với $\\sigma(\\cdot)$ là hàm Sigmoid.'
            }
          ]
        },
        {
          type: 'example',
          title: 'Content-Based (Bolero vs. Thiếu nhi) & Implicit Counting / BPR',
          problem: '(a) 5 bài hát $\\times$ 6 user (A–F): 3 bài Bolero (`Mưa nửa đêm=[5,5,0,0,1,?]`, `Cỏ úa=[5,?,?,0,?,?]`, `Vùng lá me bay=[?,4,1,?,?,1]`) và 2 bài Thiếu nhi (`Con cò bé bé=[1,1,4,4,4,?]`, `Em yêu trường em=[1,0,5,?,?,?]`).\n(b) Ma trận Implicit 5 user $\\times$ 4 item: $u_1:[0,1,1,0],\\; u_2:[1,0,0,1],\\; u_3:[1,1,0,0],\\; u_4:[0,0,1,1],\\; u_5:[0,0,1,0]$.',
          steps: [
            '(a) Nhìn điểm theo thể loại: **A, B** chấm cao Bolero ($4$–$5$), thấp Thiếu nhi ($0$–$1$); ngược lại **C, D, E, F** thích Thiếu nhi.',
            '(a) Gợi ý: **Vùng lá me bay** cho **A**; **Cỏ úa** cho **B**; **Em yêu trường em** cho **D, E, F**.',
            '(b) Đếm cột: $i_1=2,\\; i_2=2,\\; i_3=3,\\; i_4=2 \\Rightarrow$ theo Popularity, **`i₃`** hot nhất. Theo **BPR**, với $u_1$ ta lập cặp thứ hạng $i_2, i_3 >_{u_1} i_1, i_4$ để học.'
          ],
          result: 'Content-based khai thác thể loại để điền `?`; BPR học thứ hạng cặp thay vì gán nhãn âm cứng cho `?`.'
        },
        {
          type: 'table',
          caption: 'Liên kết Item–Item: Correlative vs. Sequential vs. Basket Sequence',
          headers: ['Dạng liên kết', 'Thời điểm chọn', 'Ví dụ điển hình trên slide'],
          rows: [
            ['**Correlative** (Giỏ hàng)', '**Cùng lúc** (trong 1 hóa đơn).', 'Luật kết hợp: `{Burger, Fries} ⇒ {Drink}`, Amazon *Frequently Bought Together*.'],
            ['**Sequential** (Chuỗi)', '**Tuần tự** theo thời gian.', '**1-1**: `Sữa công thức → Bình sữa → Núm ty → Cọ rửa`; **1-nhiều**: `Cũi → {Quây cũi, Màn, Chuông nôi}`.'],
            ['**Basket Sequence**', 'Chuỗi nhiều giỏ ($t_0 \\to t_1 \\to t_2$).', 'Kết hợp Correlative *trong từng giỏ* + Sequential *giữa các giỏ kế tiếp*.' ]
          ]
        }
      ]
    },
    {
      id: 'rs-eval-cornac',
      title: 'Đánh giá Hệ gợi ý (MAE/RMSE, P@K/R@K, nDCG@K, MRR) & Cornac',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Chọn độ đo tùy mục tiêu bài toán: đoán **số sao** dùng **MAE/RMSE**; gợi ý **Top-K bất kể thứ tự** dùng **Precision@K / Recall@K**; gợi ý **Top-K ưu tiên đúng ngay ở top đầu** dùng **nDCG@K / MRR** (đứng vị trí 1 thưởng điểm cao hơn vị trí 5 nhờ chia cho $\\log_2(i+1)$!).'
        },
        {
          type: 'list',
          title: 'Đánh giá Online / Offline & Framework Cornac',
          items: [
            '**Online Evaluation**: *User Study* và *A/B Testing* trên người dùng thật.',
            '**Offline Evaluation**: chia `Train / Validation / Test`. **Quy tắc vàng cho dữ liệu chuỗi**: PHẢI chia theo **các khoảng thời gian liên tiếp không chồng lấn** (quá khứ train $\\to$ tương lai test), cấm chia ngẫu nhiên!',
            '**Framework Cornac**: chuyên cho hệ gợi ý **đa phương thức (*multimodal*)** tận dụng dữ liệu phụ trợ (ảnh, văn bản, mạng xã hội). Luồng 5 bước: `Data Loading → Evaluation Method → Models → Metrics → Experiment`.'
          ]
        },
        {
          type: 'formula',
          name: '3 nhóm công thức Độ đo đánh giá Hệ gợi ý chuẩn toán học',
          items: [
            {
              label: '1. Nhóm sai số điểm rating (Error-based)',
              tex: '\\text{MAE} = \\frac{1}{n}\\sum_{i=1}^{n} |y_i - \\hat{y}_i|, \\qquad \\text{MSE} = \\frac{1}{n}\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2, \\qquad \\text{RMSE} = \\sqrt{\\text{MSE}}'
            },
            {
              label: '2. Nhóm phân loại Top-K (KHÔNG xét thứ tự bên trong Top-K)',
              tex: '\\text{Precision}@K = \\frac{\\#\\text{Relevant trong Top-}K}{K}, \\qquad \\text{Recall}@K = \\frac{\\#\\text{Relevant trong Top-}K}{\\text{Tổng }\\#\\text{Relevant thực tế}}'
            },
            {
              label: '3. Nhóm xếp hạng (Ranking-based — vị trí càng đầu điểm càng cao)',
              tex: '\\text{CG}_p = \\sum_{i=1}^{p} \\text{rel}_i, \\qquad \\text{DCG}_p = \\sum_{i=1}^{p} \\frac{\\text{rel}_i}{\\log_2(i + 1)}, \\qquad \\text{nDCG}_p = \\frac{\\text{DCG}_p}{\\text{IDCG}_p} \\in [0, 1]'
            },
            {
              label: 'Mean Reciprocal Rank — MRR (vị trí của kết quả đúng ĐẦU TIÊN)',
              tex: '\\text{MRR} = \\frac{1}{N}\\sum_{i=1}^{N} \\frac{1}{\\text{rank}_i} \\in [0, 1]',
              desc: 'Tại vị trí $i = 1$, mẫu số $\\log_2(1 + 1) = \\log_2(2) = 1$ (không bị chia cho 0!). $\\text{IDCG}_p$ là DCG của danh sách xếp giảm dần lý tưởng.'
            }
          ]
        },
        {
          type: 'example',
          title: 'Tính tay MAE/MSE/RMSE (Toy Story), P@3/R@3 & nDCG@5',
          problem: '(a) `Toy Story` — 10 cặp `(Thực tế, Dự đoán)`: $(2,4),(1,2),(0,3),(2,2),(0,2),(3,5),(0,4),(2,3),(4,5),(4,4)$.\n(b) Có $6$ món relevant; Top-3 trúng $2$ món.\n(c) Danh sách 5 phim có độ liên quan $\\text{rel} = [1, 2, 2, 0, 1]$. Tính $\\text{CG}_5, \\text{DCG}_5, \\text{IDCG}_5, \\text{nDCG}_5$.',
          steps: [
            '(a) $|e_i| = [2,1,3,0,2,2,4,1,1,0]$ (tổng $16$) $\\Rightarrow \\text{MAE} = \\frac{16}{10} = 1.6$. Tổng $e_i^2 = 40 \\Rightarrow \\text{MSE} = \\frac{40}{10} = 4.0 \\Rightarrow \\text{RMSE} = \\sqrt{4} = 2.0$.',
            '(b) $\\text{Precision}@3 = \\frac{2}{3} \\approx 0.667$; $\\text{Recall}@3 = \\frac{2}{6} \\approx 0.333$.',
            '(c) $\\text{CG}_5 = 1+2+2+0+1 = 6$.',
            '(c) $\\text{DCG}_5 = \\frac{1}{\\log_2 2} + \\frac{2}{\\log_2 3} + \\frac{2}{\\log_2 4} + \\frac{0}{\\log_2 5} + \\frac{1}{\\log_2 6} = 1 + 1.262 + 1 + 0 + 0.387 = 3.65$.',
            '(c) Xếp lý tưởng $[2,2,1,1,0] \\Rightarrow \\text{IDCG}_5 = \\frac{2}{1} + \\frac{2}{1.585} + \\frac{1}{2} + \\frac{1}{2.322} + 0 = 4.19 \\Rightarrow \\text{nDCG}_5 = \\frac{3.65}{4.19} \\approx 0.87$.'
          ],
          result: '$\\text{MAE}=1.6,\\; \\text{MSE}=4,\\; \\text{RMSE}=2.0 \\mid P@3=\\frac{2}{3},\\; R@3=\\frac{2}{6} \\mid \\text{nDCG}_5 \\approx 0.87$.'
        },
        {
          type: 'tip',
          title: 'Điểm bẫy hay gặp khi thi Bài 10',
          items: [
            '**Item-based CF ≠ Content-based**: Item-based CF dùng hành vi cộng đồng, KHÔNG dùng đặc trưng nội dung.',
            'Mẫu số CF bắt buộc có **trị tuyệt đối** $\\sum |\\text{sim}(u, u_j)|$.',
            '**BPR** dùng cho **Implicit Feedback**, tối ưu **thứ hạng cặp**.',
            'Dữ liệu chuỗi Offline PHẢI chia theo **khoảng thời gian liên tiếp không chồng lấn**.',
            '**CG** không nhạy với thứ tự; **DCG** dùng $\\log_2(i+1)$ để tại $i=1$ bằng $1$.'
          ]
        }
      ]
    }
  ]
});
