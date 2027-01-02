window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-01',
  number: 1,
  shortTitle: 'Kiến thức chung & CRISP-DM',
  title: 'Bài 1: Kiến thức chung & Quy trình CRISP-DM',
  sourceFile: '1.KPDL - Gioi thieu.pdf',
  summary: 'Đề cương thi cuối kỳ — Phần II (Các kiến thức chung): danh sách khái niệm phải nhớ, mô hình CRISP-DM / KDD và 3 bài toán cốt lõi.',
  sections: [
    {
      id: 'b1-concepts',
      title: 'Các khái niệm PHẢI NHỚ',
      blocks: [
        {
          type: 'table',
          caption: '6 khái niệm cốt lõi cần thuộc cho Trắc nghiệm & Đúng/Sai',
          headers: ['Khái niệm', 'Định nghĩa ngắn gọn & Điểm cần nhớ khi thi'],
          rows: [
            ['**1. Khai phá dữ liệu (Data Mining — KPDL)**', 'Quá trình trích xuất các **quy luật / mẫu tri thức** ẩn chứa, mới mẻ, hấp dẫn và hữu ích từ tập dữ liệu lớn.'],
            ['**2. Quy trình KDD (5 bước)**', '`Chọn lọc → Tiền xử lý → Biến đổi → Khai phá dữ liệu → Đánh giá`. **Chú ý**: KPDL **KHÔNG phải** toàn bộ KDD — KPDL chỉ là **Bước 4** trong KDD.'],
            ['**3. Mô hình CRISP-DM (6 pha)**', 'Quy trình chuẩn công nghiệp lặp vòng quanh trung tâm Dữ liệu. **Chỉ triển khai** sau khi đối chiếu bước Đánh giá với mục tiêu nghiệp vụ.'],
            ['**4. Kim tự tháp BI (6 tầng)**', 'Truy vấn SQL và báo cáo thống kê nằm ở **Tầng 3**, **KHÔNG phải** Khai phá dữ liệu (**Tầng 4**).'],
            ['**5. KPDL Dự báo (Predictive)**', 'Thuộc **Học có giám sát** (*Supervised* — có nhãn mẫu sẵn): dùng dự đoán giá trị/nhãn cho dữ liệu mới (VD: **Phân lớp**, Hồi quy).'],
            ['**6. KPDL Mô tả (Descriptive)**', 'Thuộc **Học không giám sát** (*Unsupervised* — không có nhãn sẵn): tự khám phá cấu trúc dữ liệu (VD: **Phân cụm**, **Luật kết hợp**).']
          ]
        }
      ]
    },
    {
      id: 'b1-process',
      title: 'Mô hình quy trình CRISP-DM & KDD (rõ từng bước)',
      blocks: [
        {
          type: 'guide',
          title: '6 giai đoạn của quy trình CRISP-DM (Slide 21 · Bài 1 & Slide 6–10 · Bài 2)',
          steps: [
            '**Giai đoạn 1 — Hiểu nghiệp vụ (Business Understanding)**: xác định mục tiêu kinh doanh, rủi ro, chi phí–lợi ích rồi chuyển thành mục tiêu kỹ thuật KPDL.',
            '**Giai đoạn 2 — Hiểu dữ liệu (Data Understanding)**: thu thập (*Collect*), mô tả (*Describe*), khám phá (*Explore*) và kiểm tra chất lượng (*Verify*) — *lặp 2 chiều với Giai đoạn 1*.',
            '**Giai đoạn 3 — Chuẩn bị dữ liệu (Data Preparation)**: chọn lọc, làm sạch, xây dựng thuộc tính, tích hợp, chuyển dạng — *chiếm tới $\\approx 60\\%$ tổng công sức dự án*.',
            '**Giai đoạn 4 — Mô hình hóa (Modeling)**: chọn thuật toán và huấn luyện mô hình — *lặp 2 chiều với Giai đoạn 3*.',
            '**Giai đoạn 5 — Đánh giá (Evaluation)**: kiểm tra mô hình có giải quyết đúng mục tiêu nghiệp vụ ở Giai đoạn 1 không; chưa đạt thì quay lại Giai đoạn 1.',
            '**Giai đoạn 6 — Triển khai (Deployment)**: đưa mô hình vào vận hành thực tế và bảo trì.'
          ]
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/kdd-pipeline.gif',
          title: 'Quy trình KDD 5 bước — KPDL chỉ là Bước 4',
          caption: 'Tiền xử lý chiếm $\\approx 60\\%$ công sức; quy trình có đường lặp quay ngược về các bước trước.'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/bi-pyramid.svg',
          title: 'Kim tự tháp BI (6 tầng) & 2 nhóm bài toán KPDL',
          caption: 'Phân biệt nhanh Tầng 3 (Truy vấn/Báo cáo) với Tầng 4 (Khai phá dữ liệu).'
        }
      ]
    },
    {
      id: 'b1-examples',
      title: 'Ví dụ phân biệt 3 bài toán (1.KPDL - Gioi thieu.pdf · Slide 31–32)',
      blocks: [
        {
          type: 'table',
          caption: 'Nhận diện nhanh 3 bài toán trọng tâm thi cuối kỳ',
          headers: ['Bài toán', 'Nhóm & Kiểu học', 'Ví dụ trực tiếp trong slide'],
          rows: [
            ['**Phân lớp (Classification)**', 'Dự báo · **Có giám sát**', 'Dự đoán khách hàng có gian lận thuế (`Cheat: Yes/No`) hoặc phân loại văn bản. Thuật toán: Cây quyết định, Naive Bayes, k-NN, SVM.'],
            ['**Phân cụm (Clustering)**', 'Mô tả · **Không giám sát**', 'Gom nhóm khách hàng tương tự nhau mà không có nhãn trước. Thuật toán: Phân cấp (*Agglomerative* dưới lên / *Divisive* trên xuống), K-means, DBSCAN.'],
            ['**Luật kết hợp (Association Rules)**', 'Mô tả · **Không giám sát**', 'Giỏ hàng siêu thị: $\\{\\text{bánh mì, bơ, mứt}\\} \\to \\{\\text{sữa tươi}\\}$ ($\\text{sup}=3\\%,\\; \\text{conf}=80\\%$). Thuật toán: Apriori, FP-Growth.']
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy hay gặp khi thi Bài 1',
          items: [
            '**KPDL $\\neq$ KDD** và **Truy vấn SQL / báo cáo $\\neq$ KPDL**.',
            '**CRISP-DM** là quy trình lặp vòng, không phải đi thẳng 1 chiều; luôn kiểm tra lại với **Hiểu nghiệp vụ** trước khi triển khai.',
            'Khâu tốn công sức nhất là **Tiền xử lý / Chuẩn bị dữ liệu ($\\approx 60\\%$)**.'
          ]
        }
      ]
    }
  ]
});
