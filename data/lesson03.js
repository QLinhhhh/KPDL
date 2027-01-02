window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-03',
  number: 3,
  shortTitle: 'Tiền xử lý dữ liệu',
  title: 'Bài 3: Tiền xử lý dữ liệu (Cleaning, Transformation & Sampling)',
  sourceFile: '3. Tien xu ly du lieu.pdf',
  summary: 'Trọng tâm thi cuối kỳ (Phần I.4–I.5 & II.2): làm sạch dữ liệu thiếu & nhiễu (Binning), chuyển dạng / rời rạc hóa / chuẩn hóa (Min-Max, Z-score, Decimal), tích hợp, PCA và kỹ thuật lấy mẫu.',
  sections: [
    {
      id: 'data-cleaning',
      title: 'Làm sạch dữ liệu: Missing Values & Noisy Data (Binning)',
      blocks: [
        {
          type: 'table',
          caption: '6 cách xử lý giá trị thiếu (Missing Values)',
          headers: ['Phương pháp', 'Khi nào dùng / Lưu ý'],
          rows: [
            ['**1. Xóa bản ghi thiếu**', 'Dùng khi **thiếu nhãn lớp**; kém hiệu quả nếu thiếu nhiều.'],
            ['**2. Điền thủ công**', 'Chính xác nhưng không khả thi với dữ liệu lớn.'],
            ['**3. Điền hằng toàn cục**', 'Thay bằng `"Unknown"` / $-\\infty$; dễ bị thuật toán hiểu nhầm là một nhóm riêng.'],
            ['**4. Mean / Median toàn cột**', 'Phân bố đều dùng **Mean**; phân bố lệch / có ngoại lai dùng **Median**.'],
            ['**5. Mean / Median cùng lớp**', 'Tốt hơn cách 4 (chỉ tính trên các mẫu cùng nhãn lớp).'],
            ['**6. Dự đoán bằng mô hình**', '**Tốt nhất**: dùng hồi quy, Bayes, cây quyết định giữ được tương quan giữa các cột.']
          ]
        },
        {
          type: 'list',
          title: 'Làm mịn dữ liệu nhiễu (Noisy Data)',
          items: [
            '**Chia thùng (Binning)**: sắp tăng dần, chia thùng (thường đồng tần suất) rồi thay theo **Bin means** (trung bình thùng), **Bin medians** (trung vị thùng) hoặc **Bin boundaries** (đầu mút gần nhất). Thùng càng rộng làm mịn càng mạnh.',
            '**Hồi quy (Regression)** và **Phân cụm (Clustering)** (phát hiện ngoại lệ; luôn kiểm tra trước khi xóa).'
          ]
        },
        {
          type: 'example',
          title: 'Làm mịn bằng Binning (3 thùng đồng tần suất)',
          problem: 'Dãy giá đã sắp xếp: $\\{4, 8, 15, 21, 21, 24, 25, 28, 34\\}$.',
          steps: [
            'Chia 3 thùng: $\\text{Bin}_1=\\{4,8,15\\}$, $\\text{Bin}_2=\\{21,21,24\\}$, $\\text{Bin}_3=\\{25,28,34\\}$.',
            '**Bin means**: $\\{9,9,9\\},\\; \\{22,22,22\\},\\; \\{29,29,29\\}$.',
            '**Bin medians**: $\\{8,8,8\\},\\; \\{21,21,21\\},\\; \\{28,28,28\\}$.',
            '**Bin boundaries**: $\\{4,4,15\\},\\; \\{21,21,24\\},\\; \\{25,25,34\\}$ (vì $8$ gần $4$, $28$ gần $25$).'
          ],
          result: 'Mỗi giá trị được làm mịn cục bộ theo lân cận trong cùng thùng.'
        }
      ]
    },
    {
      id: 'data-transformation',
      title: 'Chuyển dạng, Rời rạc hóa & Chuẩn hóa (Normalization)',
      blocks: [
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/normalization-compare.gif',
          title: 'Tác dụng của Min–Max & Z-score khi các thuộc tính lệch thang đo',
          caption: 'Nếu không chuẩn hóa, thuộc tính miền lớn (Income) sẽ lấn át hoàn toàn thuộc tính miền nhỏ (Age) trong công thức khoảng cách.'
        },
        {
          type: 'formula',
          name: '3 công thức Chuẩn hóa dữ liệu bắt buộc nhớ',
          items: [
            {
              label: '1. Min–Max Normalization (đưa về $[\\text{new\\_min},\\; \\text{new\\_max}]$, mặc định $[0, 1]$)',
              tex: 'x\'_i = \\frac{x_i - \\min}{\\max - \\min}(\\text{new\\_max} - \\text{new\\_min}) + \\text{new\\_min}'
            },
            {
              label: '2. Z-score Normalization (đưa về $\\mu = 0,\\; \\sigma = 1$; chống ngoại lai tốt hơn Min–Max)',
              tex: 'x\'_i = \\frac{x_i - \\mu}{\\sigma}'
            },
            {
              label: '3. Decimal Scaling ($j \\in \\mathbb{Z}$ nhỏ nhất sao cho $\\max_i |x\'_i| < 1$)',
              tex: 'x\'_i = \\frac{x_i}{10^j}'
            }
          ]
        },
        {
          type: 'table',
          caption: 'Chuyển đổi kiểu dữ liệu & Rời rạc hóa (Conversion & Discretization)',
          headers: ['Phép biến đổi', 'Cách thực hiện chuẩn'],
          rows: [
            ['**Số $\\to$ Phân loại** (Rời rạc hóa)', '**Equi-width** (độ rộng khoảng bằng nhau — kém khi lệch); **Equi-depth** (số mẫu mỗi khoảng bằng nhau); **Equi-log** ($\\log b - \\log a$ đều); **Clustering-based**.'],
            ['**Phân loại $\\to$ Số** (Nhị phân hóa)', 'Mã hóa **One-hot**: thuộc tính $k$ giá trị tách thành $k$ cột `0/1` (mỗi dòng đúng một số `1`).']
          ]
        },
        {
          type: 'example',
          title: 'Áp dụng nhanh 3 công thức chuẩn hóa',
          problem: 'Cho dữ liệu trong $[-986, 917]$ và cột tuổi $\\text{Age} \\in [12, 40]\\;(\\mu=27.2, \\sigma=9.765)$ tại $x = 14$.',
          steps: [
            '**Decimal scaling** trên $[-986, 917]$: $\\max|x|=986 \\Rightarrow j=3\\,(10^3=1000) \\Rightarrow -0.986$ và $0.917$.',
            '**Min–Max $[0, 1]$** cho $x=14$: $x\' = \\frac{14 - 12}{40 - 12} = \\frac{2}{28} \\approx 0.071$.',
            '**Z-score** cho $x=14$: $x\' = \\frac{14 - 27.2}{9.765} \\approx -1.352$.'
          ],
          result: 'Decimal: $[-0.986, 0.917]$ | Min–Max: $0.071$ | Z-score: $-1.352$.'
        }
      ]
    },
    {
      id: 'integration-reduction-sampling',
      title: 'Tích hợp, Giảm cỡ (PCA) & Lấy mẫu (Sampling)',
      blocks: [
        {
          type: 'list',
          title: 'Tích hợp & Giảm cỡ dữ liệu',
          items: [
            '**Tích hợp (Integration)**: khớp thực thể qua *metadata*; phát hiện **dư thừa** bằng kiểm định **$\\chi^2$** (biến phân loại) hoặc **Pearson / hiệp phương sai** (biến số); loại bản ghi trùng và xung đột đơn vị.',
            '**Giảm chiều — PCA**: chuẩn hóa dữ liệu $\\to$ tìm $k$ vector trực chuẩn theo hướng **phương sai lớn nhất** $\\to$ sắp giảm dần, bỏ thành phần yếu $\\to$ chiếu dữ liệu lên không gian mới.',
            '**Chọn thuộc tính**: $2^n$ tập con $\\Rightarrow$ dùng tham lam (*Forward selection*, *Backward elimination*) hoặc Cây quyết định.'
          ]
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/sampling-methods.svg',
          title: '4 kỹ thuật Lấy mẫu xác suất chính',
          caption: '**Phân tầng**: chia tầng đồng nhất, lấy mẫu ở **MỌI** tầng. **Lấy mẫu cụm**: chia cụm đa dạng, chọn ngẫu nhiên **MỘT SỐ** cụm.'
        },
        {
          type: 'formula',
          name: 'Công thức Bootstrap (0.632) & Lấy mẫu hệ thống',
          items: [
            {
              label: 'Bootstrap (rút có hoàn lại $n$ lần từ $n$ mẫu) & Hệ thống ($k = \\lfloor N/n \\rfloor$)',
              tex: 'P(\\text{KHÔNG chọn}) = \\left(1 - \\frac{1}{n}\\right)^n \\approx 0.368, \\qquad P(\\text{chọn } \\ge 1) \\approx 0.632, \\qquad i_m = i_1 + (m-1)k'
            }
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy hay gặp Bài 3',
          items: [
            '**Phân tầng vs. Hạn ngạch (Quota)**: cả hai đều chia nhóm, nhưng Phân tầng rút **ngẫu nhiên** (xác suất), còn Hạn ngạch rút **thuận tiện/phán đoán** (phi xác suất).',
            'Lấy mẫu phi xác suất gồm: **Thuận tiện, Phán đoán, Hạn ngạch (Quota), Quả cầu tuyết (Snowball)**.',
            '**Bootstrap**: $0.368$ là xác suất bị bỏ lại; **$0.632$** là xác suất được chọn.'
          ]
        }
      ]
    }
  ]
});
