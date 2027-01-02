window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-05',
  number: 5,
  shortTitle: 'Phân cụm dữ liệu',
  title: 'Bài 5: Phân cụm (Khoảng cách, Thuật toán & Silhouette)',
  sourceFile: '5. Phan cum (2).pdf',
  summary: 'Trọng tâm thi cuối kỳ (Phần I.6–I.7 & II.3): đo khoảng cách giữa điểm và giữa cụm, 4 hướng phân cụm (Hierarchical, K-means, DBSCAN, GMM) và đánh giá Silhouette / Hopkins / BCubed.',
  sections: [
    {
      id: 'distances-linkage',
      title: 'Đo khoảng cách: Giữa các điểm & Giữa các cụm (Linkage)',
      blocks: [
        {
          type: 'formula',
          name: 'Công thức khoảng cách giữa 2 điểm & giữa 2 cụm',
          items: [
            {
              label: 'Minkowski ($L_r$), Euclid ($L_2$) & Manhattan ($L_1$)',
              tex: 'd_{L_r}(\\mathbf{x}, \\mathbf{y}) = \\left(\\sum_{i=1}^{m}|x_i - y_i|^r\\right)^{1/r}, \\qquad d_{\\text{Euclid}} = \\sqrt{\\sum_{i=1}^{m}(x_i - y_i)^2}, \\qquad d_{\\text{Manhattan}} = \\sum_{i=1}^{m}|x_i - y_i|'
            },
            {
              label: 'Độ tương đồng & Khoảng cách Cosine, Jaccard, Hamming, KL Divergence',
              tex: '\\text{sim}_{\\cos} = \\frac{\\mathbf{x}\\cdot\\mathbf{y}}{\\|\\mathbf{x}\\|\\,\\|\\mathbf{y}\\|},\\; d_{\\cos} = 1 - \\text{sim}_{\\cos}; \\qquad d_J = 1 - \\frac{|X \\cap Y|}{|X \\cup Y|}; \\qquad D_{\\text{KL}}(P \\parallel Q) = \\sum_i P_i \\log\\frac{P_i}{Q_i}',
              desc: '**Hamming**: số vị trí khác nhau. **3 tiên đề metric**: không âm, đối xứng, BĐT tam giác — ngoại lệ: **KL** không đối xứng; **Cosine distance** không thỏa BĐT tam giác.'
            },
            {
              label: '4 tiêu chí khoảng cách giữa 2 cụm $C_1, C_2$ (Linkage)',
              tex: '\\begin{aligned} d_{\\text{single}} &= \\min_{x\\in C_1, y\\in C_2} d(x,y), &\\quad d_{\\text{complete}} &= \\max_{x\\in C_1, y\\in C_2} d(x,y), \\\\ d_{\\text{avg}} &= \\frac{1}{|C_1||C_2|}\\sum_{x\\in C_1}\\sum_{y\\in C_2} d(x,y), &\\quad d_{\\text{centroid}} &= d(\\boldsymbol{\\mu}_{C_1}, \\boldsymbol{\\mu}_{C_2}) \\end{aligned}',
              desc: 'Trong không gian phi Euclid (không tính trung bình tọa độ được), dùng **Clustroid** (điểm thực tế gần trung tâm nhất) thay cho Centroid.'
            }
          ]
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/hierarchical-dendrogram.svg',
          title: 'Khoảng cách cụm (Single / Complete / Centroid) & Silhouette',
          caption: 'Single-linkage nối 2 điểm gần nhất (dễ tạo chuỗi dài); Complete-linkage đo 2 điểm xa nhất (tạo cụm gọn).'
        },
        {
          type: 'example',
          title: 'Tính nhanh Manhattan, Euclid & Cosine',
          problem: '$\\mathbf{x}=(5,0,3,0,2,4,0,2,0,2)$ và $\\mathbf{y}=(3,1,2,0,1,0,0,1,0,1)$.',
          steps: [
            '$|x_i - y_i| = (2,1,1,0,1,4,0,1,0,1) \\Rightarrow d_{L_1} = 11$; $d_{L_2} = \\sqrt{4+1+1+1+16+1+1} = \\sqrt{25} = 5$.',
            '$\\mathbf{x}\\cdot\\mathbf{y} = 27$, $\\|\\mathbf{x}\\| = \\sqrt{62}$, $\\|\\mathbf{y}\\| = \\sqrt{17} \\Rightarrow \\text{sim}_{\\cos} = \\frac{27}{\\sqrt{1054}} \\approx 0.8317 \\Rightarrow d_{\\cos} \\approx 0.1683$.'
          ],
          result: '$d_{L_1}=11 \\mid d_{L_2}=5 \\mid d_{\\cos} \\approx 0.1683$.'
        }
      ]
    },
    {
      id: 'clustering-algos',
      title: 'Các thuật toán Phân cụm: Hierarchical, K-means & DBSCAN',
      blocks: [
        {
          type: 'table',
          caption: 'So sánh các thuật toán Phân cụm trọng tâm',
          headers: ['Thuật toán / Hướng', 'Kiểu & Độ phức tạp', 'Đặc điểm cốt lõi'],
          rows: [
            ['**Hierarchical** (Agglomerative / Divisive)', 'Cứng · $O(n^3)$ hoặc $O(n^2\\log n)$', 'Tạo cây **dendrogram**; Agglomerative gộp từ dưới lên, Divisive tách từ trên xuống.'],
            ['**K-means** (Phân hoạch)', 'Cứng · $O(t\\cdot k\\cdot n\\cdot m)$', 'Phải biết trước $k$ (chọn bằng **Elbow**); hợp cụm hình cầu; nhạy ngoại lai; **chỉ tối ưu cục bộ**; không dùng cho dữ liệu phân loại.'],
            ['**GMM + EM** (Phân bố)', '**Phân cụm mềm** (Soft)', 'Một điểm thuộc nhiều cụm theo xác suất.'],
            ['**DBSCAN** (Mật độ)', 'Cứng + lọc nhiễu · $O(n\\log n)$ / $O(n^2)$', '**Không cần biết $k$**; tìm cụm **hình dạng bất kỳ** và tự tách **Noise**.']
          ]
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/kmeans-steps.gif',
          title: 'K-means (k = 3): lặp Gán cụm → Cập nhật tâm',
          caption: 'Khởi tạo tâm **Max–Min**: chọn tâm tiếp theo xa nhất với các tâm đã chọn ($\\arg\\max_x \\min_\\mu d(x, \\mu)$).'
        },
        {
          type: 'formula',
          name: 'Hàm mục tiêu & 2 bước lặp K-means',
          items: [
            {
              label: 'Tối thiểu hóa SSE & cập nhật tâm $\\boldsymbol{\\mu}_i$',
              tex: 'S^* = \\arg\\min_{S} \\sum_{i=1}^{k}\\sum_{\\mathbf{x} \\in S_i}\\|\\mathbf{x} - \\boldsymbol{\\mu}_i\\|^2, \\qquad \\boldsymbol{\\mu}_i^{(t+1)} = \\frac{1}{|S_i^{(t)}|}\\sum_{\\mathbf{x} \\in S_i^{(t)}} \\mathbf{x}'
            }
          ]
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/dbscan-expand.gif',
          title: 'DBSCAN: Core (xanh lá), Border (xanh lam) & Noise (đỏ)',
          caption: '**Core**: $|\\varepsilon\\text{-neighborhood}(x)| \\ge \\text{MinPts}$. **Border**: nằm trong vùng $\\varepsilon$ của Core nhưng không đủ MinPts. **Noise**: còn lại.'
        },
        {
          type: 'list',
          title: 'Điểm lý thuyết bắt buộc nhớ của DBSCAN',
          items: [
            '**Directly density-reachable**: $p \\in \\varepsilon\\text{-neighborhood}(q)$ với $q$ là **Core**.',
            '**Density-reachable**: chuỗi nối trực tiếp từ $q$ tới $p$ — **KHÔNG đối xứng** (Core $\\to$ Border được, ngược lại không) $\\Rightarrow$ không là quan hệ tương đương.',
            '**Density-connected**: $p_1, p_2$ cùng density-reachable từ một điểm $q$ — **LÀ quan hệ tương đương** (mỗi cụm DBSCAN là tập cực đại đôi một density-connected).'
          ]
        }
      ]
    },
    {
      id: 'cluster-eval',
      title: 'Đánh giá phân cụm: Silhouette, Hopkins & BCubed',
      blocks: [
        {
          type: 'formula',
          name: 'Công thức Silhouette (nội tại) & Hopkins (xu hướng tạo cụm)',
          items: [
            {
              label: '1. Hệ số Silhouette $s(x) \\in [-1, 1]$ (đánh giá nội tại — không cần nhãn thật)',
              tex: 'a(x) = \\frac{1}{|S_i|-1}\\sum_{\\substack{x\' \\in S_i \\\\ x\' \\neq x}} d(x, x\'), \\qquad b(x) = \\min_{j \\neq i}\\!\\left(\\frac{1}{|S_j|}\\sum_{x\' \\in S_j} d(x, x\')\\right), \\qquad s(x) = \\frac{b(x) - a(x)}{\\max\\{a(x),\\, b(x)\\}}',
              desc: '$a(x)$ = khoảng cách TB nội cụm; $b(x)$ = khoảng cách TB nhỏ nhất tới cụm khác. $s(x) \\to +1$: rất tốt; $s(x) < 0$: gán sai cụm.'
            },
            {
              label: '2. Hopkins Statistic (kiểm tra dữ liệu có cấu trúc cụm không)',
              tex: 'H = \\frac{\\sum_{i=1}^{h} b_i}{\\sum_{i=1}^{h} b_i + \\sum_{i=1}^{h} a_i}',
              desc: '$H \\approx 0.5$: phân bố ngẫu nhiên (không có cụm); **$H \\to 1.0$**: tụ cụm rất rõ.'
            }
          ],
          note: '**BCubed Precision / Recall** là độ đo **đánh giá ngoài** (cần nhãn chuẩn $S^g$), thỏa đủ 4 tiêu chí: thuần nhất, đầy đủ, xử lý cụm rác (*rag bag*) và bảo toàn cụm nhỏ.'
        },
        {
          type: 'example',
          title: 'Tính hệ số Silhouette của 1 điểm',
          problem: 'Cụm $C_1 = \\{A(0,0), B(0,2), C(2,0)\\}$; Cụm $C_2 = \\{D(6,0), E(6,2)\\}$ (dùng Euclid). Tính $s(A)$.',
          steps: [
            'Nội cụm $C_1$: $d(A,B)=2,\\; d(A,C)=2 \\Rightarrow a(A) = \\frac{2+2}{2} = 2$.',
            'Tới cụm láng giềng $C_2$: $d(A,D)=6,\\; d(A,E)=\\sqrt{40}\\approx 6.325 \\Rightarrow b(A) = \\frac{6 + 6.325}{2} = 6.162$.',
            '$s(A) = \\frac{6.162 - 2}{\\max(2,\\, 6.162)} = \\frac{4.162}{6.162} \\approx 0.675$.'
          ],
          result: '$s(A) \\approx 0.675 > 0$ (điểm $A$ nằm đúng cụm $C_1$).'
        },
        {
          type: 'tip',
          title: 'Bẫy hay gặp Bài 5',
          items: [
            '**Silhouette**: tử số là **$b(x) - a(x)$** (ngoài cụm trừ nội cụm), mẫu số là $\\max\\{a, b\\}$.',
            '**Hopkins**: $H \\approx 0.5$ = ngẫu nhiên; $H \\to 1$ = có cụm.',
            '**KL** không đối xứng; **Cosine distance** không thỏa BĐT tam giác.',
            'DBSCAN: `density-reachable` bất đối xứng; chỉ `density-connected` là quan hệ tương đương.'
          ]
        }
      ]
    }
  ]
});
