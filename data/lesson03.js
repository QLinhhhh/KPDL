window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-03',
  number: 3,
  shortTitle: 'Tiền xử lý dữ liệu',
  title: 'Bài 3: Tiền xử lý — Khái niệm, Công thức & Ví dụ trong slide',
  sourceFile: '3. Tien xu ly du lieu.pdf',
  summary: 'Đề cương thi cuối kỳ — Phần I (Data cleaning: missing value & noisy data; Data transformation: conversion, discretization, smoothing, normalization) & Phần II (Tiền xử lý dữ liệu).',
  sections: [
    {
      id: 'b3-concepts',
      title: 'Các khái niệm PHẢI NHỚ (theo 3. Tien xu ly du lieu.pdf)',
      blocks: [
        {
          type: 'table',
          caption: 'Nhóm A — Làm sạch dữ liệu (Data Cleaning: Missing & Noisy · Slide 18–27)',
          headers: ['Khái niệm / Kỹ thuật', 'Bản chất & Lưu ý khi thi'],
          rows: [
            ['**6 cách xử lý giá trị thiếu (Missing)**', '(1) **Xóa bản ghi** (thường dùng khi thiếu nhãn lớp); (2) **Điền thủ công** (chậm); (3) **Điền hằng toàn cục** (`"Unknown"`, dễ tạo nhóm giả); (4) **Mean/Median cả cột** (đều dùng Mean, lệch dùng **Median**); (5) **Mean/Median cùng lớp**; (6) **Dự đoán bằng mô hình** (hồi quy, Bayes, cây quyết định — **tốt nhất** vì giữ tương quan giữa các cột).'],
            ['**Dữ liệu nhiễu (Noisy Data)**', 'Sai số ngẫu nhiên hoặc biến thiên ngẫu nhiên trong biến đo lường.'],
            ['**Làm mịn bằng Chia thùng (Binning)**', 'Sắp dãy tăng dần, chia thành các thùng (thường đồng tần suất) rồi thay mỗi giá trị bằng **Bin means** (TB thùng), **Bin medians** (trung vị thùng) hoặc **Bin boundaries** (đầu mút gần nhất). Thùng càng rộng làm mịn càng mạnh.'],
            ['**Làm mịn khác**', '**Hồi quy (Regression)** (khớp đường/hàm) và **Phân cụm (Clustering)** (tìm ngoại lệ; luôn kiểm tra trước khi xóa).']
          ]
        },
        {
          type: 'table',
          caption: 'Nhóm B — Chuyển dạng, Tích hợp, Giảm chiều & Lấy mẫu (Slide 33–100)',
          headers: ['Khái niệm / Kỹ thuật', 'Bản chất & Điểm dễ bị hỏi bẫy'],
          rows: [
            ['**Rời rạc hóa (Số $\\to$ Phân loại)**', '**Equi-width** (độ rộng $b-a$ bằng nhau — kém khi dữ liệu lệch); **Equi-depth** (số mẫu mỗi khoảng bằng nhau); **Equi-log** ($\\log b - \\log a$ đều — hợp phân bố hàm mũ); **Clustering-based**.'],
            ['**Nhị phân hóa (Phân loại $\\to$ Số)**', 'Mã hóa **One-hot**: thuộc tính $k$ giá trị chuyển thành $k$ cột nhị phân `0/1` (mỗi dòng có đúng một số `1`).'],
            ['**Chuẩn hóa (Normalization)**', 'Đưa các thuộc tính lệch thang đo (VD Tuổi vs. Thu nhập) về cùng mặt bằng để cột miền lớn không lấn át khoảng cách.'],
            ['**Tích hợp (Data Integration)**', 'Khớp thực thể bằng *metadata*; phát hiện **cột dư thừa** bằng kiểm định **$\\chi^2$** (biến phân loại) hoặc **Pearson / hiệp phương sai** (biến số); loại bản ghi trùng & xung đột đơn vị.'],
            ['**Giảm chiều — PCA & Chọn thuộc tính**', '**PCA**: chuẩn hóa $\\to$ tìm $k$ vector trực chuẩn theo hướng **phương sai lớn nhất** $\\to$ giữ thành phần chính $\\to$ chiếu dữ liệu. **Chọn tập con thuộc tính**: dùng tham lam (*Forward selection*, *Backward elimination*) hoặc Cây quyết định.'],
            ['**Lấy mẫu Xác suất (Ngẫu nhiên)**', 'Mọi phần tử có cơ hội được chọn ngẫu nhiên: **Ngẫu nhiên đơn giản**, **Bootstrap** (có hoàn lại $n$ lần), **Phân tầng** (tầng đồng nhất, lấy ở **MỌI** tầng), **Cụm** (cụm đa dạng, chọn **MỘT SỐ** cụm), **Hệ thống** (chọn điểm đầu $i_1$, nhảy đều bước $k$).'],
            ['**Lấy mẫu Phi xác suất**', 'Không dựa trên xác suất ngẫu nhiên: **Thuận tiện** (*Convenience*), **Phán đoán** (*Judgement*), **Hạn ngạch** (*Quota* — chia nhóm như phân tầng nhưng chọn thuận tiện/phán đoán!), **Quả cầu tuyết** (*Snowball*).']
          ]
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/normalization-compare.gif',
          title: 'Tác dụng của Chuẩn hóa Min–Max & Z-score (Slide 56–59)',
          caption: 'Trước chuẩn hóa, trục Income lấn át trục Age; sau chuẩn hóa hai trục cân bằng.'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/sampling-methods.svg',
          title: '4 kỹ thuật Lấy mẫu xác suất chính (Slide 79–89)',
          caption: 'Phân biệt nhanh **Phân tầng** (lấy ở MỌI tầng đồng nhất) với **Cụm** (chọn MỘT SỐ cụm đa dạng).'
        }
      ]
    },
    {
      id: 'b3-formulas',
      title: '5 Công thức RÕ RÀNG cần thuộc (tách riêng từng công thức)',
      blocks: [
        {
          type: 'formula',
          name: 'Công thức Chuẩn hóa & Lấy mẫu (3. Tien xu ly du lieu.pdf · Slide 53–55, 81, 89)',
          items: [
            {
              label: 'Công thức 1 — Chuẩn hóa Min–Max (đưa về đoạn $[\\text{new\\_min},\\; \\text{new\\_max}]$, mặc định $[0, 1]$)',
              tex: 'x\'_i = \\frac{x_i - \\min}{\\max - \\min}\\,(\\text{new\\_max} - \\text{new\\_min}) + \\text{new\\_min}',
              desc: 'Trong đó: $\\min, \\max$ là giá trị nhỏ nhất và lớn nhất của thuộc tính gốc. Nhạy với ngoại lai.'
            },
            {
              label: 'Công thức 2 — Chuẩn hóa Z-score (đưa về trung bình $\\mu = 0$, độ lệch chuẩn $\\sigma = 1$)',
              tex: 'x\'_i = \\frac{x_i - \\mu}{\\sigma}',
              desc: 'Trong đó: $\\mu$ là trung bình cộng, $\\sigma$ là độ lệch chuẩn. Chịu ngoại lai tốt hơn Min–Max.'
            },
            {
              label: 'Công thức 3 — Co giãn thập phân (Decimal Scaling)',
              tex: 'x\'_i = \\frac{x_i}{10^j}',
              desc: 'Trong đó: $j \\in \\mathbb{Z}$ là **số nguyên nhỏ nhất** sao cho $\\max_i |x\'_i| < 1$.'
            },
            {
              label: 'Công thức 4 — Xác suất lấy mẫu Bootstrap (rút có hoàn lại $n$ lần từ $n$ phần tử)',
              tex: 'P(x_i \\text{ KHÔNG được chọn}) = \\left(1 - \\frac{1}{n}\\right)^n \\approx 0.368, \\qquad P(x_i \\text{ được chọn } \\ge 1 \\text{ lần}) \\approx 0.632',
              desc: 'Khoảng $63.2\\%$ phần tử gốc xuất hiện trong mẫu Bootstrap; $36.8\\%$ bị bỏ lại.'
            },
            {
              label: 'Công thức 5 — Lấy mẫu hệ thống (Systematic Sampling)',
              tex: 'k = \\left\\lfloor \\frac{N}{n} \\right\\rfloor, \\qquad i_m = i_1 + (m - 1)\\,k \\quad (m = 1, 2, \\dots, n)',
              desc: 'Trong đó: $N$ là cỡ tổng thể, $n$ là cỡ mẫu cần lấy, $i_1 \\in [1, k]$ chọn ngẫu nhiên.'
            }
          ]
        }
      ]
    },
    {
      id: 'b3-examples',
      title: 'Ví dụ chuẩn lấy trực tiếp từ slide 3. Tien xu ly du lieu.pdf',
      blocks: [
        {
          type: 'example',
          title: 'Ví dụ 1 — Làm mịn nhiễu bằng Chia thùng (Slide 28)',
          problem: 'Dãy giá đã sắp xếp ($n=9$): $\\{4, 8, 15, 21, 21, 24, 25, 28, 34\\}$. Chia 3 thùng đồng tần suất (3 phần tử/thùng), làm mịn theo *Bin means*, *Bin medians* và *Bin boundaries*.',
          steps: [
            'Chia 3 thùng: $\\text{Bin}_1=\\{4, 8, 15\\}$, $\\text{Bin}_2=\\{21, 21, 24\\}$, $\\text{Bin}_3=\\{25, 28, 34\\}$.',
            '**Bin means**: $\\frac{4+8+15}{3}=9 \\Rightarrow \\{9,9,9\\}$; $\\frac{21+21+24}{3}=22 \\Rightarrow \\{22,22,22\\}$; $\\frac{25+28+34}{3}=29 \\Rightarrow \\{29,29,29\\}$.',
            '**Bin medians**: lấy phần tử giữa từng thùng $\\Rightarrow \\{8,8,8\\},\\; \\{21,21,21\\},\\; \\{28,28,28\\}$.',
            '**Bin boundaries**: thay mỗi số bằng đầu mút gần nó hơn $\\Rightarrow \\{4,4,15\\}$ ($8$ gần $4$), $\\{21,21,24\\}$, $\\{25,25,34\\}$ ($28$ gần $25$).'
          ],
          result: 'Bin means: $\\{9,9,9\\},\\{22,22,22\\},\\{29,29,29\\}$ | Bin boundaries: $\\{4,4,15\\},\\{21,21,24\\},\\{25,25,34\\}$.'
        },
        {
          type: 'example',
          title: 'Ví dụ 2 — Decimal Scaling, Min–Max & Z-score trên Age & Income (Slide 55–59)',
          problem: '(a) Dữ liệu nằm trong $[-986, 917]$: chuẩn hóa Decimal scaling.\n(b) Mẫu 10 quan sát có $\\text{Age} \\in [12, 40]\\;(\\mu_1=27.2,\\; \\sigma_1 \\approx 9.765)$ và $\\text{Income} \\in [300, 6000]\\;(\\mu_2=2680,\\; \\sigma_2 \\approx 1726.15)$. So sánh khoảng cách Euclid giữa $x_1=(12, 300)$ và $x_2=(14, 500)$ trước và sau chuẩn hóa.',
          steps: [
            '(a) **Decimal scaling (CT 3)**: $\\max|x|=986 \\Rightarrow$ chọn $j = 3\\;(10^3 = 1000)$ để $\\frac{986}{1000} = 0.986 < 1 \\Rightarrow -986 \\to -0.986$ và $917 \\to 0.917$.',
            '(b) **Dữ liệu gốc**: $d(x_1, x_2) = \\sqrt{(12-14)^2 + (300-500)^2} = \\sqrt{4 + 40000} \\approx 200.01$ (Income chiếm $99.99\\%$).',
            '(b) **Sau Min–Max $[0, 1]$ (CT 1)**: $x\'_1=(0,\\, 0)$, $x\'_2=(\\frac{14-12}{40-12},\\, \\frac{500-300}{6000-300}) \\approx (0.071,\\, 0.035) \\Rightarrow d \\approx 0.079$.',
            '(b) **Sau Z-score (CT 2)**: $x\'_1=(-1.56, -1.38)$, $x\'_2=(-1.35, -1.26) \\Rightarrow d = \\sqrt{(-0.21)^2+(-0.12)^2} \\approx 0.242$.'
          ],
          result: 'Sau chuẩn hóa, cả hai thuộc tính đóng góp cân bằng vào khoảng cách.'
        },
        {
          type: 'example',
          title: 'Ví dụ 3 — Lấy mẫu phân tầng & Lấy mẫu hệ thống (Slide 83 & 89)',
          problem: '(a) Chọn $30$ nhân viên từ $100$ nhân viên (có $25$ nữ, $75$ nam) sao cho một nửa là nữ.\n(b) Lấy mẫu hệ thống với $N = 12,\\; n = 4$ và vị trí đầu ngẫu nhiên $i_1 = 2$.',
          steps: [
            '(a) **Phân tầng**: chia làm 2 tầng đồng nhất ($25$ nữ và $75$ nam), rút ngẫu nhiên $15$ người ở tầng nữ và $15$ người ở tầng nam.',
            '(b) **Hệ thống (CT 5)**: $k = \\lfloor 12/4 \\rfloor = 3$. Bắt đầu từ $i_1 = 2$, cộng dần $3$ thu được các vị trí **$2, 5, 8, 11$**.'
          ],
          result: 'Phân tầng đảm bảo đúng tỷ lệ từng nhóm; hệ thống lấy các vị trí $2, 5, 8, 11$.'
        },
        {
          type: 'tip',
          title: 'Bẫy hay gặp khi thi Bài 3',
          items: [
            '**Phân tầng vs. Hạn ngạch (Quota)**: cả hai đều chia nhóm, nhưng Phân tầng rút **ngẫu nhiên** (xác suất), còn Hạn ngạch rút **thuận tiện/phán đoán** (phi xác suất).',
            '**Bootstrap**: $0.368$ là xác suất **KHÔNG** được chọn; **$0.632$** là xác suất được chọn $\\ge 1$ lần.',
            'Dữ liệu lệch / có ngoại lai nên điền thiếu bằng **Median** và chuẩn hóa bằng **Z-score**.'
          ]
        }
      ]
    }
  ]
});
