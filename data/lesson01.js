window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-01',
  number: 1,
  shortTitle: 'Giới thiệu KPDL',
  title: 'Bài 1: Giới thiệu môn học Khai phá dữ liệu (KPDL)',
  sourceFile: '1.KPDL - Gioi thieu.pdf',
  summary: 'Nhập môn Khai phá dữ liệu: hiểu bản chất KPDL là gì, phân biệt KPDL với quy trình KDD, nắm quy trình làm việc chuẩn (9 bước, CRISP-DM, Kim tự tháp BI) và phân biệt 2 nhóm bài toán cốt lõi (Dự báo vs. Mô tả).',
  objectives: [
    'Hiểu rõ định nghĩa KPDL (6 yếu tố) và phân biệt rạch ròi **Data Mining** với **KDD**.',
    'Nắm quy trình KPDL (tiền xử lý tốn $60\\%$), chu trình lặp CRISP-DM và 6 tầng Kim tự tháp BI.',
    'Phân biệt ngay **KPDL Dự báo** (có giám sát) với **KPDL Mô tả** (không giám sát).',
    'Nhớ đơn vị dữ liệu ($\\text{kB} \\to \\text{YB}$), ứng dụng thực tế và 4 công cụ trọng tâm.'
  ],
  sections: [
    {
      id: 'intro-motivation',
      title: 'Khai phá dữ liệu là gì? Phân biệt KPDL và KDD',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Mỗi ngày thế giới sinh ra hàng tỷ giao dịch, lượt nhấp chuột, bài đăng. **Khai phá dữ liệu (Data Mining)** giống như việc "đãi cát tìm vàng": lọc qua núi dữ liệu thô để tìm ra những **quy luật ẩn, mới mẻ và dùng được để ra quyết định** (ví dụ: khách mua bánh mì + bơ thường mua kèm sữa).'
        },
        {
          type: 'list',
          title: 'Định nghĩa KPDL gồm đủ 6 yếu tố cần nhớ',
          items: [
            'Tìm ra **quy luật** (*laws*) hoặc **mẫu thông tin / tri thức** (*patterns*).',
            'Mẫu tìm được phải thỏa 4 tính chất: **hấp dẫn** (*interesting*), **hữu ích** (*useful*), **chưa được biết đến** (*previously unknown*) và **ẩn chứa** (*hidden*) trong tập dữ liệu lớn.'
          ]
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/kdd-pipeline.gif',
          title: 'Quy trình KDD (Fayyad et al., 1996) & Tỷ trọng công sức',
          caption: 'Chú ý: **Data Mining ≠ KDD**. Data Mining chỉ là **Bước 4** trong quy trình KDD 5 bước (và bước Tiền xử lý tốn tới ~60% công sức).'
        },
        {
          type: 'guide',
          title: '5 bước trong quy trình KDD (có đường lặp quay ngược về bước trước)',
          steps: [
            '**Chọn lựa (Selection)**: lấy đúng dữ liệu liên quan bài toán từ kho gốc $\\to$ *Dữ liệu đích*.',
            '**Tiền xử lý (Preprocessing)**: lọc nhiễu, xử lý dữ liệu thiếu/lỗi (chiếm tới **$60\\%$ công sức**).',
            '**Đổi dạng (Transformation)**: chuẩn hóa thang đo, giảm số chiều cho hợp thuật toán.',
            '**Khai phá dữ liệu (Data Mining)**: chạy thuật toán tìm ra các **Mẫu (*Patterns*)**.',
            '**Đánh giá & Trình diễn (Evaluation)**: kiểm tra mẫu nào thật sự có giá trị $\\to$ **Tri thức (*Knowledge*)**.'
          ]
        },
        {
          type: 'formula',
          name: 'Bảng đơn vị dung lượng dữ liệu (Thập phân vs. Nhị phân)',
          items: [
            {
              label: 'Thứ tự tăng dần từ Kilobyte đến Yottabyte',
              tex: '\\text{kB}\\,(10^3 / 2^{10}) < \\text{MB}\\,(10^6 / 2^{20}) < \\text{GB}\\,(10^9 / 2^{30}) < \\text{TB}\\,(10^{12} / 2^{40})',
            },
            {
              label: 'Các đơn vị Big Data hay hỏi khi thi',
              tex: '\\text{PB}\\,(10^{15} / 2^{50}) < \\text{EB}\\,(10^{18} / 2^{60}) < \\text{ZB}\\,(10^{21} / 2^{70}) < \\text{YB}\\,(10^{24} / 2^{80})',
              desc: 'Mỗi bậc tăng thêm $10^3$ (hệ thập phân) hoặc $2^{10} = 1024$ (hệ nhị phân).'
            }
          ]
        },
        {
          type: 'example',
          title: 'Các số liệu thực tế minh họa giá trị của dữ liệu (trong slide)',
          problem: 'Tại sao các tập đoàn lớn chấp nhận trả hàng chục tỷ USD chỉ để mua dữ liệu?',
          steps: [
            '**Bùng nổ dữ liệu (IDC/EMC)**: năm 2020 tổng dữ liệu đạt **$35\\,\\text{ZB}$**; giai đoạn 2009–2020 nhân lực CNTT chỉ tăng $1.4$ lần nhưng lượng thông tin tăng **$44$ lần** và số vật chứa tăng **$67$ lần**.',
            '**Giá trị kinh tế**: Microsoft mua LinkedIn giá **$26.2$ tỷ USD** dù định giá sổ sách chỉ **$3.2$ tỷ USD** $\\Rightarrow$ chênh lệch $23$ tỷ USD chủ yếu là giá trị dữ liệu người dùng.',
            '**Tiết kiệm nhờ Big Data**: Mỹ tiết kiệm $300$ tỷ USD ngành y tế; EU tiết kiệm $100$ tỷ Euro.'
          ],
          result: 'Dữ liệu là tài sản cốt lõi, còn KPDL là công cụ biến dữ liệu thô thành lợi thế kinh doanh.'
        }
      ]
    },
    {
      id: 'processes-bi',
      title: 'Các mô hình quy trình: CRISP-DM, Khung 3 khối & Kim tự tháp BI',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Làm dự án KPDL không phải cứ đổ dữ liệu vào chạy mô hình là xong. Doanh nghiệp dùng mô hình vòng lặp **CRISP-DM** để luôn bám sát bài toán kinh doanh, còn **Kim tự tháp BI** cho thấy KPDL đứng cao hơn truy vấn SQL và báo cáo thống kê thông thường.'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/bi-pyramid.svg',
          title: 'Kim tự tháp Business Intelligence (6 tầng) & Phân loại 2 nhóm KPDL',
          caption: 'Từ đáy lên đỉnh mức độ hỗ trợ ra quyết định tăng dần: Truy vấn SQL/báo cáo chỉ ở **Tầng 3**, dưới **Tầng 4 (Khai phá dữ liệu)**.'
        },
        {
          type: 'list',
          title: '3 mô hình quy trình cần phân biệt',
          items: [
            '**Quy trình 9 bước**: Học miền ứng dụng $\\to$ Tạo dữ liệu đích $\\to$ **Tiền xử lý ($60\\%$ công sức)** $\\to$ Thu gọn/chuyển đổi $\\to$ Chọn chức năng KPDL $\\to$ Chọn thuật toán $\\to$ Chạy KPDL $\\to$ Đánh giá $\\to$ Sử dụng tri thức.',
            '**CRISP-DM (6 pha lặp quanh trung tâm Dữ liệu)**: Hiểu kinh doanh $\\leftrightarrow$ Hiểu dữ liệu $\\to$ Chuẩn bị dữ liệu $\\leftrightarrow$ Mô hình hóa $\\to$ Đánh giá $\\to$ Triển khai (**chỉ triển khai sau khi đối chiếu kết quả với Hiểu kinh doanh**).',
            '**Khung 3 khối**: **Tiền xử lý** (tích hợp, chuẩn hóa, chọn thuộc tính, giảm chiều) $\\to$ **KPDL** (luật kết hợp, phân lớp, phân cụm, ngoại lệ) $\\to$ **Hậu xử lý** (đánh giá, chọn lọc, trực quan hóa).',
            '**Vị trí trong kiến trúc Big Data (4 lớp)**: Thu thập $\\to$ Lưu trữ (SQL, NoSQL, HDFS) $\\to$ **Phân tích (vị trí của KPDL)** $\\to$ Khai thác.'
          ]
        },
        {
          type: 'list',
          title: 'Khoa học dữ liệu (Data Science) & 6 trụ cột của KPDL',
          items: [
            '**3 yếu tố phi kỹ thuật của Data Science**: (1) Khoa học hành vi & xã hội; (2) Mô hình kinh doanh & tiếp thị; (3) Bảo mật, pháp luật & đạo đức.',
            '**6 trụ cột kỹ thuật của KPDL**: Xác suất–Thống kê; Học máy & Nhận dạng mẫu; Toán tối ưu; Tính toán hiệu năng cao; CSDL/Kho dữ liệu; Trí tuệ nhân tạo.'
          ]
        }
      ]
    },
    {
      id: 'tasks-data',
      title: 'Các loại dữ liệu & 3 bài toán cốt lõi của KPDL',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Mọi bài toán KPDL chia làm 2 họ lớn: **Dự báo** (đã có đáp án mẫu để học, dùng đoán cho tương lai — như phân loại thư rác) và **Mô tả** (không có đáp án sẵn, tự tìm nhóm hoặc luật đi kèm — như chia nhóm khách hàng hay tìm giỏ hàng hay mua chung).'
        },
        {
          type: 'text',
          text: 'Kiểu dữ liệu phổ biến nhất trong thực tế (khảo sát 2014): đứng đầu là **Dữ liệu bảng ($77\\%$)**, tiếp theo là **Chuỗi thời gian ($48\\%$)**, **Văn bản ($41\\%$)**, **Tập mục/giao dịch ($27\\%$)**, vị trí ($20\\%$), JSON ($17\\%$), ảnh/video ($4.9\\%$), âm thanh ($2.7\\%$).'
        },
        {
          type: 'formula',
          name: 'Phát biểu toán học bài toán Phân lớp (Học có giám sát)',
          items: [
            {
              label: 'Tập huấn luyện gắn nhãn sẵn & Hàm ánh xạ cần học',
              tex: 'D = \\{(x^{(1)}, c^{(1)}),\\,(x^{(2)}, c^{(2)}),\\,\\dots,\\,(x^{(N)}, c^{(N)})\\}, \\qquad f : X \\longrightarrow C',
              desc: 'Trong đó $x^{(i)} \\in X$ là đặc trưng của mẫu thứ $i$, còn $c^{(i)} \\in C$ là nhãn lớp biết trước. Mô hình $f$ cần chính xác, nhỏ gọn và dự đoán nhanh.'
            }
          ]
        },
        {
          type: 'table',
          caption: 'So sánh 3 bài toán cốt lõi trong môn học KPDL',
          headers: ['Bài toán', 'Nhóm & Kiểu học', 'Mục tiêu & Thuật toán tiêu biểu'],
          rows: [
            ['**1. Phân lớp** (Classification)', '**Dự báo** · Có giám sát (*Supervised*)', 'Gán nhãn lớp cho dữ liệu mới. 10 phương pháp: Decision Tree, Naive Bayes, k-NN, SVM, Random Forest, ANN, Rule-based, Boosting, MaxEnt, Case-based.'],
            ['**2. Phân cụm** (Clustering)', '**Mô tả** · Không giám sát (*Unsupervised*)', 'Gom điểm giống nhau thành nhóm (không có nhãn sẵn). 6 hướng: **Phân cấp** (*Divisive* từ trên xuống / *Agglomerative* từ dưới lên), **Phân hoạch** (K-means, K-medoids), **Phân bố** (GMM+EM), **Mật độ** (DBSCAN, OPTICS), **Lưới** (Grid), **Đồ thị** (HCS).'],
            ['**3. Luật kết hợp** (Association Rule)', '**Mô tả** · Không giám sát', 'Tìm các món hay xuất hiện cùng nhau dạng $X \\to Y$. VD: $\\{\\text{bánh mì, bơ, mứt}\\} \\to \\{\\text{sữa tươi}\\}$ ($\\text{sup}=3\\%,\\; \\text{conf}=80\\%$).']
          ]
        }
      ]
    },
    {
      id: 'apps-tools',
      title: 'Ứng dụng thực tiễn, Công cụ trọng tâm & Điểm cần nhớ khi thi',
      blocks: [
        {
          type: 'example',
          title: '3 ứng dụng KPDL kinh điển & 4 công cụ được nhấn mạnh trong slide',
          problem: 'Cách các hệ thống thực tế chuyển bài toán đời thường thành bài toán KPDL.',
          steps: [
            '**Netflix**: khoảng **$75\\%$ lượt xem phim** đến từ hệ thống gợi ý (*Recommendation*).',
            '**Quảng cáo trực tuyến (Computational Advertising)**: mô hình hóa thành bài toán **Ghép cặp đồ thị hai phía trực tuyến (*Online Bipartite Matching*)** giữa vùng đặt quảng cáo (Ad zones) và mẫu quảng cáo (Ads), tính tiền theo `CPM, CPC, CPA` và dự đoán tỷ lệ nhấp `CTR`.',
            '**Nhận diện ý định người dùng (3 cấp độ)**: (1) *Intent Filtering* (có ý định mua hay không?) $\\to$ (2) *Domain Identification* (lĩnh vực gì, VD du lịch?) $\\to$ (3) *Parsing & Extraction* (trích xuất thời gian, địa điểm, nhu cầu cụ thể).',
            '**4 công cụ đánh dấu ưu tiên trên slide**: **Scikit-learn**, **TensorFlow**, **NLTK**, **KNIME**.'
          ],
          result: 'Hiểu đúng bản chất bài toán giúp chọn đúng mô hình và công cụ phù hợp.'
        },
        {
          type: 'tip',
          title: 'Điểm bẫy hay gặp khi thi Bài 1',
          items: [
            '**KPDL ≠ KDD**: KPDL chỉ là **1 bước** trong quy trình KDD.',
            '**Truy vấn SQL & báo cáo thống kê** KHÔNG phải KPDL (nằm ở tầng 3 Kim tự tháp BI, dưới tầng 4 KPDL).',
            'Khâu tốn công nhất là **Tiền xử lý dữ liệu ($60\\%$)**.',
            '**Phân lớp** = Dự báo (có giám sát); **Phân cụm & Luật kết hợp** = Mô tả (không giám sát).',
            '**Phân cụm phân cấp**: `Top-down` = *Divisive* (chia tách); `Bottom-up` = *Agglomerative* (gộp dần).',
            '**Chọn thuộc tính & Giảm chiều** thuộc **Tiền xử lý**; **Trực quan hóa & Đánh giá** thuộc **Hậu xử lý**.'
          ]
        }
      ]
    }
  ]
});
