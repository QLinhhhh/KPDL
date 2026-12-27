window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-05',
  number: 5,
  shortTitle: 'Phân cụm dữ liệu',
  title: 'Bài 5: Phân cụm dữ liệu (Data Clustering)',
  sourceFile: '5. Phan cum (2).pdf',
  summary: 'Học không giám sát gom nhóm dữ liệu: các công thức độ đo khoảng cách (và 3 tiên đề), 6 hướng phân cụm, 3 thuật toán cốt lõi (Phân cấp Agglomerative, K-means, DBSCAN) kèm GIF mô phỏng trực quan và 3 thước đo đánh giá (Hopkins, BCubed, Silhouette).',
  objectives: [
    'Thuộc 3 tiên đề độ đo khoảng cách và tính chuẩn **Euclid, Manhattan, Cosine, Hamming, Jaccard, KL divergence**.',
    'So sánh 6 hướng tiếp cận phân cụm; hiểu rõ cơ chế **Agglomerative** (6 tiêu chí linkage, Clustroid).',
    'Nắm vững **K-means** (hàm mục tiêu, khởi tạo Max-Min, Elbow) và **DBSCAN** (Core, Border, Noise, density-connected).',
    'Tính và diễn giải đúng **Hopkins Statistic**, **BCubed Precision/Recall** và hệ số **Silhouette**.'
  ],
  sections: [
    {
      id: 'basics-distances',
      title: 'Khái niệm Phân cụm, Độ đo khoảng cách & 6 hướng tiếp cận',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: '**Phân cụm (Clustering)** giống như việc bạn đổ một rổ trái cây trộn lẫn ra bàn (không ai nói trước tên từng loại) rồi tự chia thành các nhóm sao cho quả **cùng nhóm giống nhau nhất**, còn quả **khác nhóm thì khác biệt nhất**. Để đo "giống hay khác", ta cần một **độ đo khoảng cách**.'
        },
        {
          type: 'list',
          title: 'Phân cụm cứng vs. mềm & 3 tiên đề khoảng cách',
          items: [
            '**Phân cụm cứng (Hard)**: mỗi điểm thuộc duy nhất 1 cụm (K-means, Hierarchical). **Phân cụm mềm (Soft)**: 1 điểm có thể thuộc nhiều cụm theo xác suất (GMM + EM).',
            '**3 tiên đề của độ đo khoảng cách chuẩn**: (1) **Không âm**: $d(x,y) \\ge 0$ và $d(x,y)=0 \\Leftrightarrow x=y$; (2) **Đối xứng**: $d(x,y)=d(y,x)$; (3) **Bất đẳng thức tam giác**: $d(x,y)+d(y,z) \\ge d(x,z)$.',
            '**2 ngoại lệ hay ra thi**: **KL divergence** KHÔNG đối xứng; **Cosine distance** ($1 - \\text{sim}$) KHÔNG thỏa bất đẳng thức tam giác. Còn Euclid, Manhattan, Hamming, Jaccard thỏa đủ cả 3!'
          ]
        },
        {
          type: 'formula',
          name: 'Các công thức Độ đo khoảng cách trọng tâm',
          items: [
            {
              label: 'Khoảng cách Minkowski (chuẩn $L_r$), Euclid ($r=2$) và Manhattan ($r=1$)',
              tex: 'd_{L_r}(\\mathbf{x}, \\mathbf{y}) = \\left(\\sum_{i=1}^{m} |x_i - y_i|^r\\right)^{1/r}, \\qquad d_{\\text{Euclid}} = \\sqrt{\\sum_{i=1}^{m}(x_i - y_i)^2}, \\qquad d_{\\text{Manhattan}} = \\sum_{i=1}^{m}|x_i - y_i|'
            },
            {
              label: 'Độ tương đồng & Khoảng cách Cosine (dùng nhiều cho văn bản)',
              tex: '\\text{sim}_{\\cos}(\\mathbf{x}, \\mathbf{y}) = \\frac{\\sum_{i=1}^{m} x_i y_i}{\\sqrt{\\sum_{i=1}^{m} x_i^2}\\,\\sqrt{\\sum_{i=1}^{m} y_i^2}}, \\qquad d_{\\cos} = 1 - \\text{sim}_{\\cos}(\\mathbf{x}, \\mathbf{y})'
            },
            {
              label: 'Khoảng cách Jaccard (tập hợp), Hamming (nhị phân) & KL Divergence (phân bố)',
              tex: 'J(X, Y) = \\frac{|X \\cap Y|}{|X \\cup Y|},\\quad d_J = 1 - J; \\qquad D_{\\text{KL}}(P \\parallel Q) = \\sum_{i} P_i \\log\\frac{P_i}{Q_i}',
              desc: '**Hamming**: đếm số vị trí $i$ mà $x_i \\neq y_i$. **Lời nguyền chiều cao** (khi $m$ rất lớn): khoảng cách Euclid mọi cặp điểm trở nên lớn gần bằng nhau, còn $\\text{sim}_{\\cos} \\to 0$ (gần trực giao).'
            }
          ]
        },
        {
          type: 'example',
          title: 'Tính khoảng cách Manhattan, Euclid và Cosine (từ slide)',
          problem: 'Cho $\\mathbf{x} = (5,0,3,0,2,4,0,2,0,2)$ và $\\mathbf{y} = (3,1,2,0,1,0,0,1,0,1)$.',
          steps: [
            'Hiệu tuyệt đối $|x_i - y_i| = (2,1,1,0,1,4,0,1,0,1)$.',
            '**Manhattan ($L_1$)**: $2+1+1+0+1+4+0+1+0+1 = 11$.',
            '**Euclid ($L_2$)**: $\\sqrt{2^2+1^2+1^2+1^2+4^2+1^2+1^2} = \\sqrt{25} = 5$.',
            '**Cosine**: $\\mathbf{x}\\cdot\\mathbf{y} = 15+6+2+2+2 = 27$; $\\|\\mathbf{x}\\| = \\sqrt{62}$; $\\|\\mathbf{y}\\| = \\sqrt{17} \\Rightarrow \\text{sim}_{\\cos} = \\frac{27}{\\sqrt{1054}} \\approx 0.8317 \\Rightarrow d_{\\cos} \\approx 0.1683$.'
          ],
          result: '$d_{L_1} = 11 \\mid d_{L_2} = 5 \\mid \\text{sim}_{\\cos} \\approx 0.8317\\;(d_{\\cos} \\approx 0.1683)$.'
        },
        {
          type: 'table',
          caption: 'So sánh 6 hướng tiếp cận phân cụm',
          headers: ['Hướng tiếp cận', 'Thuật toán tiêu biểu', 'Điểm mạnh & Đặc trưng'],
          rows: [
            ['**Phân cấp** (Hierarchical)', 'Agglomerative, Divisive', 'Cứng; tạo cây **dendrogram**; dễ nhìn cấu trúc nhiều mức.'],
            ['**Phân hoạch** (Partitioning)', 'K-means, K-medoids', 'Cứng; **phải chọn trước $k$**; tốt cho cụm hình cầu.'],
            ['**Phân bố** (Distribution)', 'GMM + EM', '**Phân cụm mềm**; giả định dữ liệu sinh từ phân bố xác suất.'],
            ['**Mật độ** (Density)', 'DBSCAN, OPTICS', '**Không cần biết $k$**; tìm được cụm **hình dạng bất kỳ** và lọc **nhiễu**.'],
            ['**Lưới** (Grid-based)', 'Phân ô lưới', 'Rất nhanh; hợp dữ liệu không gian.'],
            ['**Đồ thị** (Graph-based)', 'HCS', 'Tìm đồ thị con dày đặc (*cliques*); không ép hình dạng cụm.']
          ]
        }
      ]
    },
    {
      id: 'hierarchical',
      title: 'Phân cụm phân cấp (Hierarchical) & Tiêu chí Linkage',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Thuật toán **Agglomerative (từ dưới lên)** làm như ghép gia phả: ban đầu coi mỗi điểm là 1 cụm nhỏ, rồi ở mỗi bước cứ **gộp 2 cụm gần nhau nhất** lại thành 1 cụm lớn hơn cho tới khi đạt số cụm mong muốn (hoặc chỉ còn 1 cây lớn gọi là **dendrogram**).'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/hierarchical-dendrogram.svg',
          title: 'So sánh 3 tiêu chí khoảng cách cụm (Linkage) & Trực quan Silhouette',
          caption: 'Bên trái: cách đo khoảng cách giữa 2 cụm theo **Single** (2 điểm gần nhất), **Complete** (2 điểm xa nhất) và **Centroid** (2 tâm cụm).'
        },
        {
          type: 'list',
          title: '6 tiêu chí chọn cặp cụm gộp, Clustroid & Độ phức tạp',
          items: [
            '**6 tiêu chí linkage**: *Single-linkage* (min khoảng cách 2 điểm), *Complete-linkage* (max khoảng cách 2 điểm), *Average-linkage* (trung bình mọi cặp), *Centroid-linkage* (khoảng cách 2 tâm), *Radius* (bán kính cụm mới nhỏ nhất), *Diameter* (đường kính cụm mới nhỏ nhất).',
            '**Clustroid (không gian phi Euclid)**: khi dùng Jaccard/KL/Edit distance thì không tính trung bình tọa độ để ra centroid được $\\Rightarrow$ chọn 1 **điểm thực tế nằm gần trung tâm nhất trong cụm** gọi là **Clustroid**.',
            '**Độ phức tạp**: cài đặt cơ bản $O(n^3)$; dùng hàng đợi ưu tiên (*priority queue*) giảm xuống **$O(n^2 \\log n)$**.'
          ]
        },
        {
          type: 'example',
          title: 'Chạy 6 bước gộp đầu tiên Agglomerative (Centroid-linkage)',
          problem: '12 điểm 2D: $(2,2),(3,4),(5,2),(4,8),(4,10),(6,8),(7,10),(11,4),(12,3),(10,5),(9,3),(12,6)$.',
          steps: [
            'Bước 1: Gộp $(11,4)$ & $(12,3)$ ($d=\\sqrt{2}\\approx 1.41$) $\\to$ tâm mới $(11.5,\\,3.5)$.',
            'Bước 2: Gộp $(4,8)$ & $(4,10)$ ($d=2.0$) $\\to$ tâm mới $(4,\\,9)$.',
            'Bước 3: Gộp tâm $(11.5,3.5)$ & $(10,5)$ ($d\\approx 2.12$) $\\to$ cụm 3 điểm tâm $(11,\\,4)$.',
            'Bước 4–6: Tiếp tục gộp cặp khoảng cách $\\sqrt{5}\\approx 2.24$: $(2,2)+(3,4)\\to(2.5,3)$; $(4,9)+(6,8)\\to(4.7,8.7)$; $(11,4)+(9,3)\\to(10.5,3.75)$.'
          ],
          result: 'Lặp đến khi tạo thành 3 cụm lớn rõ rệt rồi gộp toàn bộ thành dendrogram.'
        }
      ]
    },
    {
      id: 'kmeans',
      title: 'Phân cụm phân hoạch: K-means',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: '**K-means** cực kỳ trực quan: đặt trước $k$ lá cờ (tâm cụm $\\mu_1,\\dots,\\mu_k$), sau đó lặp đi lặp lại đúng 2 động tác: **(1) Gán**: mỗi điểm chạy về lá cờ gần mình nhất; **(2) Cập nhật**: dời mỗi lá cờ ra đúng tâm trung bình của các điểm vừa tụ quanh nó. Lặp vài vòng là cờ đứng yên!'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/kmeans-steps.gif',
          title: 'Mô phỏng trực quan K-means (k = 3) hội tụ từng vòng lặp',
          caption: 'Quan sát 3 tâm $\\mu_1, \\mu_2, \\mu_3$ trượt dần về giữa từng cụm dữ liệu cho tới khi không còn điểm nào đổi cụm.'
        },
        {
          type: 'formula',
          name: 'Hàm mục tiêu & 2 bước lặp của thuật toán K-means',
          items: [
            {
              label: 'Hàm mục tiêu (tối thiểu hóa tổng bình phương khoảng cách tới tâm — bài toán NP-hard)',
              tex: 'S^* = \\arg\\min_{S} \\sum_{i=1}^{k} \\sum_{\\mathbf{x} \\in S_i} \\|\\mathbf{x} - \\boldsymbol{\\mu}_i\\|^2'
            },
            {
              label: 'Bước Gán (Assignment) & Bước Cập nhật tâm (Update) tại vòng lặp $t$',
              tex: 'S_i^{(t)} = \\Big\\{\\mathbf{x}_p : \\|\\mathbf{x}_p - \\boldsymbol{\\mu}_i^{(t)}\\|^2 \\le \\|\\mathbf{x}_p - \\boldsymbol{\\mu}_j^{(t)}\\|^2,\\; \\forall j \\neq i\\Big\\}, \\qquad \\boldsymbol{\\mu}_i^{(t+1)} = \\frac{1}{|S_i^{(t)}|}\\sum_{\\mathbf{x}_j \\in S_i^{(t)}} \\mathbf{x}_j',
              desc: 'Dừng khi không có điểm nào đổi cụm hoặc $\\sum_{i=1}^k \\|\\boldsymbol{\\mu}_i^{(t)} - \\boldsymbol{\\mu}_i^{(t-1)}\\| \\le \\varepsilon$. Độ phức tạp: **$O(t \\cdot k \\cdot n \\cdot m)$** (chỉ đảm bảo **tối ưu cục bộ**).'
            }
          ]
        },
        {
          type: 'guide',
          title: 'Mẹo khởi tạo tâm tốt hơn ngẫu nhiên & Chọn số cụm k',
          steps: [
            '**Khởi tạo Max–Min (các tâm xa nhau nhất)**: chọn ngẫu nhiên tâm đầu $\\mu_1$; mỗi tâm tiếp theo chọn điểm tối đa hóa khoảng cách tới tâm gần nhất đã có: $\\arg\\max_x \\min_{\\mu} d(x, \\mu)$.',
            '**Chọn số cụm $k$ (Phương pháp khuỷu tay — Elbow)**: chạy thử $k=1,2,4,8\\dots$ và vẽ đồ thị đường kính trung bình (hoặc tổng sai số) theo $k$; chọn điểm gãy khúc nơi tăng $k$ nhưng đường kính giảm không đáng kể.',
            '**Hạn chế cần nhớ**: K-means phải biết trước $k$, **không dùng cho dữ liệu phân loại**, **nhạy với ngoại lai** và thất bại với cụm hình lưỡi liềm/vòng tròn lồng nhau.'
          ]
        },
        {
          type: 'example',
          title: 'Khởi tạo 3 tâm Max–Min trên tập 12 điểm 2D',
          problem: 'Giả sử tâm đầu tiên là $\\mu_1 = (6, 8)$. Tìm $\\mu_2$ và $\\mu_3$.',
          steps: [
            'Điểm xa $\\mu_1=(6,8)$ nhất là $(12,3)$ với $d = \\sqrt{(12-6)^2+(3-8)^2} = \\sqrt{61} \\approx 7.81 \\Rightarrow \\mu_2 = (12,3)$.',
            'Xét điểm $(2,2)$: $d((2,2),\\mu_1)=\\sqrt{52}\\approx 7.21$ và $d((2,2),\\mu_2)=\\sqrt{101}\\approx 10.05 \\Rightarrow \\min = 7.21$ (lớn nhất trong các điểm còn lại) $\\Rightarrow \\mu_3 = (2,2)$.'
          ],
          result: '3 tâm khởi tạo trải đều 3 góc cụm: $(6,8),\\; (12,3),\\; (2,2)$.'
        }
      ]
    },
    {
      id: 'dbscan',
      title: 'Phân cụm dựa trên mật độ: DBSCAN',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Hãy tưởng tượng bản đồ dân cư với 2 tham số: bán kính nhìn xung quanh $\\varepsilon$ và mật độ tối thiểu $\\text{MinPts}$. Nơi nào trong vòng bán kính $\\varepsilon$ có từ $\\text{MinPts}$ nhà trở lên gọi là **Điểm lõi (Core — trung tâm đông dân)**; nhà ở rìa gần điểm lõi là **Điểm biên (Border)**; còn ngôi nhà đơn độc giữa đồng là **Nhiễu (Noise)**. DBSCAN cứ nối liền các khu đông dân thành một cụm nên vẽ được **mọi hình dạng cong uốn lượn**!'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/dbscan-expand.gif',
          title: 'Mô phỏng DBSCAN lan truyền mật độ trên cụm hình lưỡi liềm & lọc nhiễu',
          caption: 'Vòng tròn bán kính $\\varepsilon$ nối chuỗi các điểm **Core** (xanh lá), kết nạp **Border** (xanh lam) và tự động loại 3 điểm cô lập là **Noise** (đỏ).'
        },
        {
          type: 'list',
          title: '5 khái niệm định nghĩa của DBSCAN (rất hay hỏi trắc nghiệm)',
          items: [
            '**$\\varepsilon$-neighborhood($x$)**: tập mọi điểm cách $x$ một khoảng $\\le \\varepsilon$.',
            '**Điểm lõi (Core object)**: $|\\varepsilon\\text{-neighborhood}(x)| \\ge \\text{MinPts}$.',
            '**Directly density-reachable**: $p$ trực tiếp với tới từ $q$ nếu $q$ là **Core** và $p \\in \\varepsilon\\text{-neighborhood}(q)$.',
            '**Density-reachable**: tồn tại chuỗi $q = p_1 \\to p_2 \\to \\dots \\to p_h = p$ đi từng bước trực tiếp. **KHÔNG đối xứng** (từ Core tới được Border, nhưng từ Border không quay ngược lại Core được!) $\\Rightarrow$ **KHÔNG phải quan hệ tương đương**.',
            '**Density-connected**: tồn tại điểm $q$ sao cho cả $p_1$ và $p_2$ đều density-reachable từ $q$. Đây **LÀ quan hệ tương đương** (đối xứng & bắc cầu). Độ phức tạp: **$O(n \\log n)$** nếu có chỉ mục không gian, **$O(n^2)$** nếu không.'
          ]
        },
        {
          type: 'example',
          title: 'Phân biệt density-reachable và density-connected (MinPts = 3)',
          problem: 'Cho $m, p, o$ là các Core object; $q$ là điểm biên thuộc $\\varepsilon$-neighborhood($m$); $m \\in \\varepsilon$-neighborhood($p$); còn $r, s$ là 2 điểm biên cùng với tới được từ Core $o$.',
          steps: [
            '$q$ trực tiếp từ $m$, $m$ trực tiếp từ $p \\Rightarrow q$ **density-reachable** từ $p$.',
            'Ngược lại, $p$ **KHÔNG** density-reachable từ $q$ (vì $q$ là điểm biên, không phải Core) $\\Rightarrow$ bất đối xứng.',
            'Cả $r$ và $s$ đều density-reachable từ $o \\Rightarrow r$ và $s$ **density-connected** nên thuộc cùng một cụm.'
          ],
          result: 'Mỗi cụm DBSCAN là tập cực đại các điểm đôi một *density-connected*.'
        }
      ]
    },
    {
      id: 'evaluation',
      title: 'Đánh giá chất lượng phân cụm: Hopkins, BCubed & Silhouette',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Phân cụm có 3 câu hỏi đánh giá: **(1) Dữ liệu có đáng để phân cụm không?** (dùng **Hopkins**); **(2) Nếu có đáp án chuẩn để đối chiếu?** (đánh giá ngoài **BCubed**); **(3) Nếu KHÔNG có đáp án chuẩn?** (đánh giá nội tại **Silhouette** — xem mỗi điểm có thực sự gần cụm mình hơn cụm hàng xóm hay không).'
        },
        {
          type: 'formula',
          name: '3 công thức Đánh giá phân cụm chuẩn toán học',
          items: [
            {
              label: '1. Hopkins Statistic (kiểm tra xu hướng tạo cụm — chọn $h$ điểm thật $x_i$ và $h$ điểm giả $y_i$)',
              tex: 'H = \\frac{\\sum_{i=1}^{h} b_i}{\\sum_{i=1}^{h} b_i + \\sum_{i=1}^{h} a_i}, \\qquad a_i = \\min_{u \\in D,\\, u \\neq x_i} d(x_i, u), \\quad b_i = \\min_{v \\in D} d(y_i, v)',
              desc: '$H \\approx 0.5$: dữ liệu rải đều ngẫu nhiên (không có cụm); **$H \\to 1.0$**: dữ liệu tụ cụm rõ ràng (vì khoảng cách thật $a_i \\ll b_i$).'
            },
            {
              label: '2. Đánh giá ngoài (Extrinsic): BCubed Precision & BCubed Recall',
              tex: '\\text{BCubedPrecision} = \\frac{1}{n}\\sum_{i=1}^{n} \\frac{\\sum_{j \\neq i,\\; S(x^{(i)})=S(x^{(j)})} \\text{Correctness}(x^{(i)}, x^{(j)})}{\\big|\\{j \\neq i : S(x^{(i)}) = S(x^{(j)})\\}\\big|}',
            },
            {
              label: 'BCubed Recall (chia theo nhóm cùng lớp thật $S^g$ thay vì cùng cụm $S$)',
              tex: '\\text{BCubedRecall} = \\frac{1}{n}\\sum_{i=1}^{n} \\frac{\\sum_{j \\neq i,\\; S^g(x^{(i)})=S^g(x^{(j)})} \\text{Correctness}(x^{(i)}, x^{(j)})}{\\big|\\{j \\neq i : S^g(x^{(i)}) = S^g(x^{(j)})\\}\\big|}',
              desc: '$\\text{Correctness}=1$ khi 2 điểm vừa cùng lớp thật $S^g$ vừa cùng cụm $S$. BCubed thỏa cả **4 tiêu chí**: thuần nhất (*homogeneity*), đầy đủ (*completeness*), xử lý cụm rác (*rag bag*) và bảo toàn cụm nhỏ (*small cluster preservation*).'
            },
            {
              label: '3. Đánh giá nội tại (Intrinsic): Hệ số Silhouette $s(x) \\in [-1, 1]$',
              tex: 'a(x) = \\frac{1}{|S_i|-1}\\sum_{\\substack{x\' \\in S_i \\\\ x\' \\neq x}} d(x, x\'), \\qquad b(x) = \\min_{j \\neq i}\\!\\left(\\frac{1}{|S_j|}\\sum_{x\' \\in S_j} d(x, x\')\\right), \\qquad s(x) = \\frac{b(x) - a(x)}{\\max\\{a(x),\\, b(x)\\}}',
              desc: '$s(x) \\to +1$: gắn kết chặt & tách biệt tốt ($a \\ll b$); $s(x) < 0$: gán sai cụm ($x$ gần cụm khác hơn cụm mình).'
            }
          ]
        },
        {
          type: 'tip',
          title: 'Điểm bẫy hay gặp khi thi Bài 5',
          items: [
            '**KL divergence** không đối xứng; **Cosine distance** không thỏa bất đẳng thức tam giác.',
            '**GMM + EM** = phân cụm mềm; **K-means & Hierarchical** = phân cụm cứng.',
            'Độ phức tạp: Hierarchical $O(n^3)$ / $O(n^2\\log n)$; K-means $O(tknm)$; DBSCAN $O(n\\log n)$ (có spatial index) / $O(n^2)$.',
            'DBSCAN: `density-reachable` **không đối xứng**, chỉ `density-connected` là quan hệ tương đương.',
            'Hopkins **$H \\approx 0.5$** = ngẫu nhiên (không có cụm), **$H \\to 1$** = có cụm tốt.',
            'Silhouette tử số là **$b(x) - a(x)$** (láng giềng trừ nội cụm, đừng nhầm đảo ngược!).'
          ]
        }
      ]
    }
  ]
});
