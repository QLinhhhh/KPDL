window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-01',
  number: 1,
  shortTitle: 'Kiến thức chung & CRISP-DM',
  title: 'Bài 1: Kiến thức chung & Quy trình CRISP-DM',
  sourceFile: '1.KPDL - Gioi thieu.pdf',
  summary: 'Trọng tâm thi cuối kỳ (Phần II · Kiến thức chung): quy trình CRISP-DM, phân biệt KPDL với KDD/SQL và 2 nhóm bài toán cốt lõi (Dự báo vs. Mô tả).',
  sections: [
    {
      id: 'crisp-dm-kdd',
      title: 'Quy trình CRISP-DM & Phân biệt KPDL với KDD',
      blocks: [
        {
          type: 'guide',
          title: 'Mô hình quy trình chuẩn CRISP-DM (6 pha lặp quanh trung tâm Dữ liệu)',
          steps: [
            '**1. Hiểu nghiệp vụ (Business Understanding)**: xác định mục tiêu kinh doanh $\\to$ chuyển thành bài toán kỹ thuật KPDL.',
            '**2. Hiểu dữ liệu (Data Understanding)**: thu thập, mô tả, khám phá và kiểm tra chất lượng dữ liệu *(lặp 2 chiều với bước 1)*.',
            '**3. Chuẩn bị dữ liệu (Data Preparation)**: chọn lọc, làm sạch, tích hợp, chuyển dạng *(chiếm tới $\\approx 60\\%$ công sức)*.',
            '**4. Mô hình hóa (Modeling)**: chọn và huấn luyện thuật toán *(lặp 2 chiều với bước 3)*.',
            '**5. Đánh giá (Evaluation)**: đối chiếu mô hình với mục tiêu nghiệp vụ; chưa đạt quay lại bước 1.',
            '**6. Triển khai (Deployment)**: đưa mô hình vào vận hành thực tế và bảo trì.'
          ]
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/kdd-pipeline.gif',
          title: 'Quy trình KDD 5 bước — KPDL chỉ là Bước 4',
          caption: '**KPDL $\\neq$ KDD**: KPDL (Data Mining) tìm ra mẫu ẩn, mới, hữu ích và chỉ là 1 bước trong KDD (`Chọn lọc → Tiền xử lý → Đổi dạng → KPDL → Đánh giá`).'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/bi-pyramid.svg',
          title: 'Kim tự tháp BI & Phân loại 2 nhóm bài toán KPDL',
          caption: 'Truy vấn SQL / báo cáo thống kê nằm ở **Tầng 3**, KHÔNG phải Khai phá dữ liệu (**Tầng 4**).'
        }
      ]
    },
    {
      id: 'core-tasks',
      title: '3 bài toán cốt lõi & Bẫy hay gặp khi thi',
      blocks: [
        {
          type: 'table',
          caption: 'Phân loại 3 bài toán KPDL trọng tâm thi cuối kỳ',
          headers: ['Bài toán', 'Nhóm & Kiểu học', 'Bản chất & Thuật toán chính'],
          rows: [
            ['**Phân lớp** (Classification)', '**Dự báo** · Có giám sát (*Supervised*)', 'Học hàm $f: X \\to C$ gắn nhãn lớp rời rạc. Thuật toán: Decision Tree, Naive Bayes, k-NN, SVM, Random Forest.'],
            ['**Phân cụm** (Clustering)', '**Mô tả** · Không giám sát (*Unsupervised*)', 'Không có nhãn sẵn; gom điểm giống nhau thành cụm. Thuật toán: Hierarchical (*Agglomerative* dưới lên / *Divisive* trên xuống), K-means, DBSCAN, GMM+EM.'],
            ['**Luật kết hợp** (Association Rules)', '**Mô tả** · Không giám sát', 'Tìm luật đi kèm dạng $X \\to Y$ ($X \\cap Y = \\emptyset$) thỏa `minsup` và `minconf`. Thuật toán: Apriori, FP-Growth.']
          ]
        },
        {
          type: 'tip',
          title: 'Điểm chốt nhớ nhanh Bài 1',
          items: [
            '**CRISP-DM** là vòng lặp (không tuyến tính 1 chiều); phải qua **Đánh giá** khớp mục tiêu nghiệp vụ mới được **Triển khai**.',
            '**KPDL $\\neq$ KDD** và **Truy vấn SQL / báo cáo $\\neq$ KPDL**.',
            'Bước tốn công nhất trong dự án KPDL là **Tiền xử lý / Chuẩn bị dữ liệu ($\\approx 60\\%$)**.',
            '**Phân lớp** = Có giám sát (Dự báo); **Phân cụm & Luật kết hợp** = Không giám sát (Mô tả).'
          ]
        }
      ]
    }
  ]
});
