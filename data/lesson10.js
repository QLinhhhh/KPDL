window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-10',
  number: 10,
  shortTitle: 'Hệ gợi ý (Recommendation)',
  title: 'Bài 10: Hệ gợi ý — Trọng tâm Trắc nghiệm & Đúng/Sai',
  sourceFile: '9. Recommendation system (1).pdf',
  summary: 'Trọng tâm thi cuối kỳ (Phần II.5 · tỷ trọng thấp hơn các phần trên, không có bài tập tính toán): Long-Tail, phân loại hệ gợi ý, Explicit vs. Implicit (CF/MF/BPR) và độ đo đánh giá.',
  sections: [
    {
      id: 'rs-types',
      title: 'Long-Tail & Phân loại Hệ gợi ý',
      blocks: [
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/rs-types-longtail.svg',
          title: 'Phân bố Long-Tail & Content-Based vs. Collaborative Filtering',
          caption: '**Long-Tail**: khai phá các sản phẩm ít phổ biến nhưng khớp gu từng người dùng. **Lưu ý**: Item-based CF dựa trên **hành vi cộng đồng**, KHÔNG phải đặc trưng sản phẩm!'
        },
        {
          type: 'table',
          caption: 'Phân biệt 4 loại Hệ gợi ý chính',
          headers: ['Loại hệ gợi ý', 'Thông tin đầu vào', 'Bản chất cốt lõi'],
          rows: [
            ['**Content-based**', 'Hồ sơ người dùng + **Đặc trưng sản phẩm**', 'Gợi ý món có thuộc tính (thể loại, từ khóa...) giống món user đã thích.'],
            ['**Collaborative Filtering (CF)**', 'Lịch sử tương tác **cộng đồng** (KHÔNG cần mô tả SP)', '**User-based**: tìm user cùng gu; **Item-based**: tìm item thường được cộng đồng chọn cùng.'],
            ['**Knowledge-based**', 'User + SP + **Đồ thị / Mô hình tri thức**', 'Suy luận gợi ý qua quan hệ ngữ nghĩa (ca sĩ, thể loại, ràng buộc).'],
            ['**Hybrid**', 'Kết hợp nhiều nguồn trên', 'Khắc phục hạn chế từng phương pháp (như *cold-start*).']
          ]
        }
      ]
    },
    {
      id: 'rs-methods-eval',
      title: 'Cơ chế học (Explicit vs. Implicit) & Độ đo đánh giá',
      blocks: [
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/cf-matrix.gif',
          title: 'Collaborative Filtering điền ô thiếu & Matrix Factorization',
          caption: 'Phân rã ma trận tương tác thưa $X_{n\\times m} \\approx U_{n\\times k} V_{k\\times m}$ theo $k$ nhân tố ẩn.'
        },
        {
          type: 'formula',
          name: 'Công thức CF, Matrix Factorization, BPR & Độ đo đánh giá RS',
          items: [
            {
              label: 'Dự đoán điểm CF (mẫu số bắt buộc có $|\\text{sim}|$) & Matrix Factorization',
              tex: '\\hat{y}_{i,u} = \\frac{\\sum_{u_j \\in N(u,i)} \\bar{y}_{i,u_j}\\cdot \\text{sim}(u, u_j)}{\\sum_{u_j \\in N(u,i)} |\\text{sim}(u, u_j)|}, \\qquad \\min_{U,V}\\sum_{(i,j)}(X_{ij} - \\mathbf{U}_i\\mathbf{V}_j^\\top)^2 + \\lambda(\\|U\\|_2 + \\|V\\|_2)'
            },
            {
              label: 'BPR (cho Implicit Feedback — tối ưu thứ hạng cặp $i >_u j$)',
              tex: '\\prod_{(u,i,j) \\in D_S} \\sigma\\!\\left(\\hat{x}_{ui} - \\hat{x}_{uj}\\right)',
              desc: 'Với dữ liệu ngầm (*click/view*), ô trống không chắc là ghét $\\Rightarrow$ BPR xếp món đã tương tác $i$ cao hơn món chưa tương tác $j$.'
            },
            {
              label: 'Độ đo sai số rating (MAE/RMSE) & Độ đo xếp hạng Top-K (DCG, nDCG, MRR)',
              tex: '\\text{MAE} = \\frac{1}{n}\\sum |y_i - \\hat{y}_i|, \\quad \\text{RMSE} = \\sqrt{\\frac{1}{n}\\sum(y_i - \\hat{y}_i)^2}; \\qquad \\text{DCG}_p = \\sum_{i=1}^{p}\\frac{\\text{rel}_i}{\\log_2(i+1)}, \\quad \\text{nDCG}_p = \\frac{\\text{DCG}_p}{\\text{IDCG}_p}',
              desc: '**Precision@K / Recall@K** không xét thứ tự trong Top-K; **nDCG@K & MRR** ($\\frac{1}{N}\\sum\\frac{1}{\\text{rank}_i}$) ưu tiên kết quả đúng đứng đầu danh sách.'
            }
          ]
        },
        {
          type: 'tip',
          title: 'Điểm chốt nhớ nhanh Bài 10',
          items: [
            '**Item-based CF $\\neq$ Content-based**: Item-based CF dùng tương tác cộng đồng, không dùng mô tả sản phẩm.',
            'Đánh giá Offline cho **dữ liệu chuỗi**: PHẢI chia theo **khoảng thời gian liên tiếp không chồng lấn** (quá khứ train $\\to$ tương lai test), không chia ngẫu nhiên.',
            'Đánh giá Online: **User Study** và **A/B Testing**.'
          ]
        }
      ]
    }
  ]
});
