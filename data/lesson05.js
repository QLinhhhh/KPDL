window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-05',
  number: 5,
  shortTitle: 'Phân cụm dữ liệu',
  title: 'Bài 5: Phân cụm — Khái niệm, Công thức & Ví dụ trong slide',
  sourceFile: '5. Phan cum (2).pdf',
  summary: 'Đề cương thi cuối kỳ — Phần I (Đo khoảng cách giữa điểm & giữa cụm; Silhouette) & Phần II (Phân cụm: Hierarchical, K-means, DBSCAN, GMM, Hopkins, BCubed).',
  sections: [
    {
      id: 'b5-concepts',
      title: 'Các khái niệm PHẢI NHỚ (theo 5. Phan cum (2).pdf)',
      blocks: [
        {
          type: 'table',
          caption: 'Nhóm A — Khái niệm nền tảng & 4 hướng tiếp cận Phân cụm (Slide 12–59)',
          headers: ['Khái niệm', 'Hiểu rõ bản chất & Lưu ý khi thi'],
          rows: [
            ['**Phân cụm cứng vs. mềm**', '**Cứng (Hard)**: mỗi điểm thuộc duy nhất 1 cụm (Hierarchical, K-means). **Mềm (Soft)**: 1 điểm có thể thuộc nhiều cụm theo xác suất (**GMM + EM**).'],
            ['**3 tiên đề độ đo khoảng cách**', '(1) Không âm ($d \\ge 0,\\; d=0 \\Leftrightarrow x=y$); (2) Đối xứng ($d(x,y)=d(y,x)$); (3) Bất đẳng thức tam giác ($d(x,y)+d(y,z) \\ge d(x,z)$). **2 ngoại lệ thi**: **KL divergence** không đối xứng; **Cosine distance** vi phạm BĐT tam giác.'],
            ['**Centroid vs. Clustroid**', '**Centroid**: điểm trung bình tọa độ trong không gian Euclid. **Clustroid**: trong không gian phi Euclid (Jaccard, KL, Edit), chọn 1 **điểm thực tế gần trung tâm cụm nhất**.'],
            ['**Phân cụm phân cấp (Hierarchical)**', 'Tạo cây **dendrogram**. **Agglomerative** (từ dưới lên: gộp dần 2 cụm gần nhất); **Divisive** (từ trên xuống: tách dần). Độ phức tạp: $O(n^3)$ hoặc **$O(n^2 \\log n)$** (dùng priority queue).'],
            ['**K-means (Phân hoạch)**', 'Phải chọn trước $k$ (bằng phương pháp khuỷu tay **Elbow**); tốt cho cụm **hình cầu**; **nhạy ngoại lai**; không dùng cho dữ liệu phân loại; chỉ đạt **tối ưu cục bộ**; độ phức tạp **$O(t\\cdot k\\cdot n\\cdot m)$**.'],
            ['**DBSCAN (Dựa trên mật độ)**', '**Không cần chọn trước $k$**; tìm được cụm **hình dạng bất kỳ** và lọc **nhiễu (Noise)**. Độ phức tạp **$O(n\\log n)$** (có chỉ mục không gian) hoặc **$O(n^2)$**.']
          ]
        },
        {
          type: 'table',
          caption: 'Nhóm B — 5 khái niệm DBSCAN & 3 độ đo Đánh giá phân cụm (Slide 51–75)',
          headers: ['Khái niệm', 'Định nghĩa chính xác cần thuộc'],
          rows: [
            ['**Core / Border / Noise (DBSCAN)**', '**Core**: $|\\varepsilon\\text{-neighborhood}(x)| \\ge \\text{MinPts}$. **Border**: nằm trong vùng $\\varepsilon$ của Core nhưng không đủ MinPts. **Noise**: không phải Core cũng không nằm gần Core nào.'],
            ['**Density-reachable vs. Density-connected**', '**Density-reachable**: chuỗi nối trực tiếp từ Core tới điểm sau — **KHÔNG đối xứng** (Core tới được Border, ngược lại không) $\\Rightarrow$ không là quan hệ tương đương. **Density-connected**: 2 điểm cùng density-reachable từ 1 điểm chung $q$ — **LÀ quan hệ tương đương**.'],
            ['**Hopkins Statistic ($H$)**', 'Kiểm tra dữ liệu có xu hướng tạo cụm không: **$H \\approx 0.5$** = rải đều ngẫu nhiên (không có cụm); **$H \\to 1.0$** = tụ cụm rõ ràng.'],
            ['**BCubed Precision / Recall**', '**Đánh giá ngoài** (cần nhãn chuẩn). Thỏa đủ 4 tiêu chí: thuần nhất, đầy đủ, xử lý cụm rác (*rag bag*) và bảo toàn cụm nhỏ.'],
            ['**Hệ số Silhouette ($s(x)$)**', '**Đánh giá nội tại** (không cần nhãn chuẩn), $s(x) \\in [-1, 1]$. $s(x) \\to +1$: gắn kết & tách biệt tốt; $s(x) < 0$: gán sai cụm.']
          ]
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/hierarchical-dendrogram.svg',
          title: 'Khoảng cách giữa 2 cụm (Single / Complete / Centroid) & Silhouette',
          caption: 'Nhìn nhanh sự khác biệt giữa 3 tiêu chí Linkage và ý nghĩa $a(x), b(x)$ trong Silhouette.'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/kmeans-steps.gif',
          title: 'Mô phỏng K-means (k = 3) hội tụ từng vòng lặp (Slide 42–43)',
          caption: 'Lặp 2 bước: Gán điểm về tâm gần nhất $\\to$ Cập nhật tâm bằng trung bình cụm.'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/dbscan-expand.gif',
          title: 'Mô phỏng DBSCAN mở rộng cụm mật độ & lọc Noise (Slide 55–57)',
          caption: 'Core (xanh lá) lan truyền mật độ, kết nạp Border (xanh lam) và loại Noise (đỏ).'
        }
      ]
    },
    {
      id: 'b5-formulas',
      title: '10 Công thức RÕ RÀNG cần thuộc (tách riêng từng công thức)',
      blocks: [
        {
          type: 'formula',
          name: 'Nhóm công thức Đo khoảng cách giữa 2 điểm & giữa 2 cụm (Slide 13–35)',
          items: [
            {
              label: 'Công thức 1 — Khoảng cách Minkowski (chuẩn $L_r$ tổng quát)',
              tex: 'd_{L_r}(\\mathbf{x}, \\mathbf{y}) = \\left(\\sum_{i=1}^{m} |x_i - y_i|^r\\right)^{1/r}',
              desc: 'Với $r = 1$ ra Manhattan; với $r = 2$ ra Euclid.'
            },
            {
              label: 'Công thức 2 — Khoảng cách Euclid ($L_2$)',
              tex: 'd_{\\text{Euclid}}(\\mathbf{x}, \\mathbf{y}) = \\sqrt{\\sum_{i=1}^{m} (x_i - y_i)^2}',
              desc: 'Thỏa đủ 3 tiên đề khoảng cách.'
            },
            {
              label: 'Công thức 3 — Khoảng cách Manhattan ($L_1$)',
              tex: 'd_{\\text{Manhattan}}(\\mathbf{x}, \\mathbf{y}) = \\sum_{i=1}^{m} |x_i - y_i|',
              desc: 'Tổng trị tuyệt đối hiệu tọa độ từng chiều. Thỏa đủ 3 tiên đề.'
            },
            {
              label: 'Công thức 4 — Độ tương đồng & Khoảng cách Cosine',
              tex: '\\text{sim}_{\\cos}(\\mathbf{x}, \\mathbf{y}) = \\frac{\\sum_{i=1}^{m} x_i y_i}{\\sqrt{\\sum_{i=1}^{m} x_i^2}\\;\\sqrt{\\sum_{i=1}^{m} y_i^2}}, \\qquad d_{\\cos}(\\mathbf{x}, \\mathbf{y}) = 1 - \\text{sim}_{\\cos}(\\mathbf{x}, \\mathbf{y})',
              desc: 'Dùng nhiều cho vector văn bản; $d_{\\cos}$ **KHÔNG** thỏa bất đẳng thức tam giác.'
            },
            {
              label: 'Công thức 5 — Khoảng cách Jaccard (tập hợp) & Hamming (nhị phân)',
              tex: 'J(X, Y) = \\frac{|X \\cap Y|}{|X \\cup Y|}, \\qquad d_J(X, Y) = 1 - J(X, Y)',
              desc: '**Hamming**: đếm số vị trí $i$ mà $x_i \\neq y_i$. Cả Jaccard và Hamming đều thỏa đủ 3 tiên đề.'
            },
            {
              label: 'Công thức 6 — KL Divergence (giữa 2 phân bố xác suất $P, Q$)',
              tex: 'D_{\\text{KL}}(P \\parallel Q) = \\sum_{i} P_i \\log\\frac{P_i}{Q_i}',
              desc: '**KHÔNG đối xứng**: nhìn chung $D_{\\text{KL}}(P \\parallel Q) \\neq D_{\\text{KL}}(Q \\parallel P)$.'
            },
            {
              label: 'Công thức 7 — 4 tiêu chí đo khoảng cách giữa 2 cụm $C_1, C_2$ (Linkage)',
              tex: '\\begin{aligned} \\text{Single-linkage:} &\\quad d_{\\text{single}}(C_1, C_2) = \\min_{x \\in C_1,\\, y \\in C_2} d(x, y) \\\\ \\text{Complete-linkage:} &\\quad d_{\\text{complete}}(C_1, C_2) = \\max_{x \\in C_1,\\, y \\in C_2} d(x, y) \\\\ \\text{Average-linkage:} &\\quad d_{\\text{avg}}(C_1, C_2) = \\frac{1}{|C_1|\\,|C_2|}\\sum_{x \\in C_1}\\sum_{y \\in C_2} d(x, y) \\\\ \\text{Centroid-linkage:} &\\quad d_{\\text{centroid}}(C_1, C_2) = d(\\boldsymbol{\\mu}_{C_1}, \\boldsymbol{\\mu}_{C_2}) \\end{aligned}',
              desc: 'Ngoài ra còn có tiêu chí bán kính (*Radius*) và đường kính (*Diameter*) nhỏ nhất của cụm sau khi gộp.'
            }
          ]
        },
        {
          type: 'formula',
          name: 'Nhóm công thức K-means & Đánh giá Phân cụm (Slide 37–75)',
          items: [
            {
              label: 'Công thức 8 — Hàm mục tiêu K-means (SSE) & Cập nhật tâm cụm $\\boldsymbol{\\mu}_i$',
              tex: 'S^* = \\arg\\min_{S} \\sum_{i=1}^{k}\\sum_{\\mathbf{x} \\in S_i} \\|\\mathbf{x} - \\boldsymbol{\\mu}_i\\|^2, \\qquad \\boldsymbol{\\mu}_i^{(t+1)} = \\frac{1}{|S_i^{(t)}|}\\sum_{\\mathbf{x} \\in S_i^{(t)}} \\mathbf{x}',
              desc: 'Khởi tạo tâm **Max–Min**: chọn tâm kế tiếp đạt $\\arg\\max_x \\min_{\\mu} d(x, \\mu)$.'
            },
            {
              label: 'Công thức 9 — Hopkins Statistic ($H$)',
              tex: 'H = \\frac{\\sum_{i=1}^{h} b_i}{\\sum_{i=1}^{h} b_i + \\sum_{i=1}^{h} a_i}',
              desc: '$a_i$: khoảng cách từ điểm thật $x_i$ tới láng giềng gần nhất trong $D$; $b_i$: khoảng cách từ điểm giả ngẫu nhiên $y_i$ tới điểm gần nhất trong $D$.'
            },
            {
              label: 'Công thức 10 — Hệ số Silhouette của điểm $x \\in S_i$ (trọng tâm Phần I.7)',
              tex: 'a(x) = \\frac{1}{|S_i| - 1}\\sum_{\\substack{x\' \\in S_i \\\\ x\' \\neq x}} d(x, x\'), \\qquad b(x) = \\min_{j \\neq i}\\!\\left(\\frac{1}{|S_j|}\\sum_{x\' \\in S_j} d(x, x\')\\right), \\qquad s(x) = \\frac{b(x) - a(x)}{\\max\\{a(x),\\, b(x)\\}}',
              desc: '$a(x)$: khoảng cách TB từ $x$ tới các điểm khác **trong cùng cụm $S_i$**; $b(x)$: khoảng cách TB nhỏ nhất từ $x$ tới **một cụm khác $S_j$**. Tử số là **$b(x) - a(x)$**.'
            }
          ]
        }
      ]
    },
    {
      id: 'b5-examples',
      title: 'Ví dụ chuẩn lấy trực tiếp từ slide 5. Phan cum (2).pdf',
      blocks: [
        {
          type: 'example',
          title: 'Ví dụ 1 — Tính khoảng cách Hamming, Manhattan, Euclid & Cosine (Slide 15 & Slide 18)',
          problem: '(a) Hai vector nhị phân $(1,0,1,0,1)$ và $(1,1,1,1,0)$: tính Hamming.\n(b) Cho $\\mathbf{x}=(5,0,3,0,2,4,0,2,0,2)$ và $\\mathbf{y}=(3,1,2,0,1,0,0,1,0,1)$: tính Manhattan, Euclid và Cosine.',
          steps: [
            '(a) **Hamming (CT 5)**: khác nhau ở vị trí $2, 4, 5 \\Rightarrow d_{\\text{Hamming}} = 3$.',
            '(b) Hiệu tuyệt đối $|x_i - y_i| = (2,1,1,0,1,4,0,1,0,1)$.',
            '**Manhattan (CT 3)**: $d_{L_1} = 2+1+1+0+1+4+0+1+0+1 = 11$.',
            '**Euclid (CT 2)**: $d_{L_2} = \\sqrt{2^2+1^2+1^2+1^2+4^2+1^2+1^2} = \\sqrt{25} = 5$.',
            '**Cosine (CT 4)**: $\\mathbf{x}\\cdot\\mathbf{y} = 15+6+2+2+2 = 27$; $\\|\\mathbf{x}\\| = \\sqrt{62}$; $\\|\\mathbf{y}\\| = \\sqrt{17} \\Rightarrow \\text{sim}_{\\cos} = \\frac{27}{\\sqrt{1054}} \\approx 0.8317 \\Rightarrow d_{\\cos} = 1 - 0.8317 = 0.1683$.'
          ],
          result: 'Hamming $= 3$ | $d_{L_1}=11,\\; d_{L_2}=5,\\; d_{\\cos} \\approx 0.1683$.'
        },
        {
          type: 'example',
          title: 'Ví dụ 2 — Khởi tạo tâm Max–Min cho K-means trên tập 12 điểm 2D (Slide 45)',
          problem: 'Tập 12 điểm: $(2,2),(3,4),(5,2),(4,8),(4,10),(6,8),(7,10),(11,4),(12,3),(10,5),(9,3),(12,6)$. Chọn ngẫu nhiên tâm đầu $\\mu_1 = (6,8)$. Tìm $\\mu_2$ và $\\mu_3$.',
          steps: [
            'Tìm $\\mu_2$ xa $\\mu_1=(6,8)$ nhất: điểm $(12,3)$ có $d = \\sqrt{(12-6)^2+(3-8)^2} = \\sqrt{61} \\approx 7.81$ (lớn nhất) $\\Rightarrow \\mu_2 = (12,3)$.',
            'Tìm $\\mu_3$ tối đa hóa $\\min(d(x,\\mu_1),\\, d(x,\\mu_2))$: điểm $(2,2)$ có $d((2,2),\\mu_1)=\\sqrt{52}\\approx 7.21$ và $d((2,2),\\mu_2)=\\sqrt{101}\\approx 10.05 \\Rightarrow \\min = 7.21$ lớn nhất $\\Rightarrow \\mu_3 = (2,2)$.'
          ],
          result: '3 tâm ban đầu trải đều 3 cụm thật: $(6,8),\\; (12,3),\\; (2,2)$.'
        },
        {
          type: 'example',
          title: 'Ví dụ 3 — Tính tay hệ số Silhouette (áp dụng trực tiếp CT 10 · Slide 74–75)',
          problem: '*(Slide 74–75 trình bày công thức và biểu đồ trực quan; ví dụ số rút gọn giúp thực hành tính tay)*: Cho 2 cụm $C_1 = \\{A(0,0), B(0,2), C(2,0)\\}$ và $C_2 = \\{D(6,0), E(6,2)\\}$ theo khoảng cách Euclid. Tính $s(A)$.',
          steps: [
            '**Nội cụm $a(A)$**: $d(A,B) = 2,\\; d(A,C) = 2 \\Rightarrow a(A) = \\frac{2 + 2}{3 - 1} = 2.0$.',
            '**Tới cụm láng giềng $b(A)$**: $d(A,D) = 6,\\; d(A,E) = \\sqrt{6^2+2^2} = \\sqrt{40} \\approx 6.325 \\Rightarrow b(A) = \\frac{6 + 6.325}{2} = 6.162$.',
            '**Hệ số Silhouette (CT 10)**: $s(A) = \\frac{b(A) - a(A)}{\\max(a(A), b(A))} = \\frac{6.162 - 2.0}{6.162} \\approx 0.675$.'
          ],
          result: '$s(A) \\approx 0.675$ (gần $+1$: điểm $A$ được phân đúng cụm).'
        },
        {
          type: 'tip',
          title: 'Bẫy hay gặp khi thi Bài 5',
          items: [
            '**Silhouette**: tử số là **$b(x) - a(x)$** (ngoài cụm trừ nội cụm), mẫu số chia $\\max\\{a(x), b(x)\\}$.',
            '**Hopkins**: $H \\approx 0.5$ = dữ liệu ngẫu nhiên (không có cụm), **$H \\to 1$** = có cấu trúc cụm tốt.',
            'DBSCAN: `density-reachable` **KHÔNG đối xứng**; chỉ `density-connected` là quan hệ tương đương.'
          ]
        }
      ]
    }
  ]
});
