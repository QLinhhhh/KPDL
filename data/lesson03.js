window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-03',
  number: 3,
  shortTitle: 'Tiền xử lý dữ liệu',
  title: 'Bài 3: Tiền xử lý và chuẩn bị dữ liệu (Data Preprocessing)',
  sourceFile: '3. Tien xu ly du lieu.pdf',
  summary: 'Học trọn 5 tác vụ tiền xử lý chiếm 60% công sức dự án KPDL: Làm sạch (thiếu/nhiễu/chia thùng), Tích hợp (khớp thực thể, bỏ dư thừa), Chuyển dạng & Chuẩn hóa (Min-Max, Z-score, Decimal, SAX), Giảm cỡ (PCA, chọn thuộc tính, Histogram) và Lấy mẫu (xác suất vs. phi xác suất).',
  objectives: [
    'Nắm 6 tiêu chí chất lượng dữ liệu, 6 cách xử lý giá trị thiếu và kỹ thuật làm mịn bằng chia thùng (*Binning*).',
    'Tính chuẩn 3 công thức chuẩn hóa: **Min–Max**, **Z-score** và **Decimal scaling**; hiểu vì sao cần chuẩn hóa.',
    'Phân biệt **Giảm chiều** (PCA, chọn tập con thuộc tính) với **Giảm số lượng** (Histogram, lấy mẫu, khối dữ liệu).',
    'Phân biệt rạch ròi các kiểu lấy mẫu xác suất (Bootstrap $0.632$, Phân tầng, Cụm, Hệ thống) và phi xác suất (Hạn ngạch, Quả cầu tuyết...).'
  ],
  sections: [
    {
      id: 'prep-overview-clean',
      title: 'Chất lượng dữ liệu & Làm sạch dữ liệu (Data Cleaning)',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Dữ liệu thực tế luôn có 3 "căn bệnh": **thiếu giá trị** (ô trống), **nhiễu** (số đo nhảy loạn do lỗi cảm biến/nhập tay) và **không nhất quán** (ví dụ quốc gia là Mỹ nhưng thành phố ghi Thượng Hải). Làm sạch dữ liệu là bước "chữa bệnh" trước khi cho mô hình học.'
        },
        {
          type: 'list',
          title: '6 tiêu chí chất lượng & 5 tác vụ tiền xử lý',
          items: [
            '**6 tiêu chí chất lượng**: Chính xác (*Accuracy*), Đầy đủ (*Completeness*), Nhất quán (*Consistency*), Kịp thời (*Timeliness*), Tin cậy (*Believability*), Dễ diễn giải (*Interpretability*).',
            '**5 tác vụ tiền xử lý**: Lựa chọn $\\to$ Làm sạch (*Cleaning*) $\\to$ Tích hợp (*Integration*) $\\to$ Giảm cỡ (*Reduction*) $\\to$ Chuyển dạng (*Transformation*).'
          ]
        },
        {
          type: 'table',
          caption: '6 cách xử lý giá trị thiếu (Missing Values) — khi nào dùng cách nào?',
          headers: ['Cách xử lý', 'Cách làm', 'Đánh giá nhanh'],
          rows: [
            ['**1. Xóa bản ghi thiếu**', 'Bỏ luôn dòng bị thiếu.', 'Thường dùng khi **thiếu nhãn lớp**; lãng phí thông tin nếu tỷ lệ thiếu cao.'],
            ['**2. Điền thủ công**', 'Người tự kiểm tra điền.', 'Chính xác nhưng quá chậm với dữ liệu lớn.'],
            ['**3. Điền hằng toàn cục**', 'Thay bằng `"Unknown"` hoặc $-\\infty$.', 'Dễ làm thuật toán hiểu nhầm `"Unknown"` là một nhóm đặc biệt.'],
            ['**4. Mean / Median cả cột**', 'Lấy trung bình hoặc trung vị toàn cột.', 'Phân bố đều dùng **Mean**; phân bố lệch dùng **Median**.'],
            ['**5. Mean / Median cùng lớp**', 'Chỉ lấy trung bình/trung vị của các mẫu **cùng nhãn lớp**.', 'Chính xác hơn cách 4 (nếu lệch chọn **Median**).'],
            ['**6. Dự đoán bằng mô hình**', 'Dùng hồi quy, Bayes, cây quyết định đoán ô thiếu.', '**Phổ biến & tốt nhất**: giữ được mối quan hệ giữa các cột.']
          ]
        },
        {
          type: 'list',
          title: 'Xử lý dữ liệu sai & Làm mịn dữ liệu nhiễu (Noisy Data)',
          items: [
            '**Lưu ý quan trọng**: Giá trị thiếu *không hẳn là lỗi* (có thể cố tình để trống điền sau). Khi phát hiện ngoại lệ luôn **kiểm tra thủ công trước khi xóa** vì có thể là dữ liệu quý.',
            '**3 cách làm mịn nhiễu**: (1) **Chia thùng (*Binning*)** — làm mịn cục bộ bằng trung bình thùng, trung vị thùng hoặc biên thùng (thùng càng rộng làm mịn càng mạnh); (2) **Hồi quy**; (3) **Phân cụm** tìm ngoại lệ.'
          ]
        },
        {
          type: 'example',
          title: 'Làm mịn bằng Chia thùng (Binning) trên 9 mức giá',
          problem: 'Dãy giá đã sắp xếp ($n=9$): $\\{4, 8, 15, 21, 21, 24, 25, 28, 34\\}$. Chia 3 thùng đồng tần suất (mỗi thùng 3 số), làm mịn theo *bin means* và *bin boundaries*.',
          steps: [
            'Chia 3 thùng: $\\text{Bin}_1 = \\{4, 8, 15\\}$, $\\text{Bin}_2 = \\{21, 21, 24\\}$, $\\text{Bin}_3 = \\{25, 28, 34\\}$.',
            '**Bin means** (thay bằng trung bình từng thùng): $\\frac{4+8+15}{3}=9 \\Rightarrow \\{9,9,9\\}$; $\\frac{21+21+24}{3}=22 \\Rightarrow \\{22,22,22\\}$; $\\frac{25+28+34}{3}=29 \\Rightarrow \\{29,29,29\\}$.',
            '**Bin boundaries** (thay mỗi số bằng đầu mút gần nó hơn): $\\text{Bin}_1$ biên $(4,15)$, số $8$ gần $4$ hơn $\\Rightarrow \\{4,4,15\\}$; $\\text{Bin}_2 \\Rightarrow \\{21,21,24\\}$; $\\text{Bin}_3$ biên $(25,34)$, số $28$ gần $25$ hơn $\\Rightarrow \\{25,25,34\\}$.'
          ],
          result: 'Bin means: $\\{9,9,9\\},\\{22,22,22\\},\\{29,29,29\\}$ | Bin boundaries: $\\{4,4,15\\},\\{21,21,24\\},\\{25,25,34\\}$.'
        }
      ]
    },
    {
      id: 'integration',
      title: 'Tích hợp dữ liệu từ nhiều nguồn (Data Integration)',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Khi gộp dữ liệu từ nhiều phòng ban (ví dụ bảng bán hàng + bảng kho), cùng một khách hàng có thể bị đặt tên cột khác nhau (`cust_id` vs. `customer_number`), đơn vị lệch nhau (`kg` vs. `pound`), hoặc có cột thừa tính lại được từ cột khác.'
        },
        {
          type: 'list',
          title: '4 vấn đề phải xử lý khi tích hợp dữ liệu',
          ordered: true,
          items: [
            '**Định danh thực thể (Entity Identification)**: khớp tên cột và khớp đối tượng nhờ **siêu dữ liệu (*metadata*)** gồm tên, ý nghĩa, kiểu dữ liệu, miền giá trị và quy tắc `null`.',
            '**Dư thừa dữ liệu (Redundancy)**: phát hiện cột thừa bằng kiểm định **$\\chi^2$** (cho biến phân loại) hoặc **tương quan Pearson / hiệp phương sai** (cho biến số).',
            '**Trùng lặp bản ghi (Duplication)**: loại các hàng lặp (hay không khớp nhau do chỉ sửa 1 bản).',
            '**Xung đột giá trị**: chuẩn hóa lại đơn vị đo, tiền tệ, thang điểm khác nhau giữa các hệ thống.'
          ]
        }
      ]
    },
    {
      id: 'transformation',
      title: 'Chuyển dạng & Chuẩn hóa dữ liệu (Normalization)',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Giả sử bạn đo khoảng cách giữa 2 khách hàng theo **Tuổi** ($12 \\to 40$) và **Thu nhập** ($300 \\to 6000$). Vì Thu nhập lớn hơn hàng trăm lần nên nó **lấn át hoàn toàn** Tuổi trong công thức khoảng cách! **Chuẩn hóa** đưa mọi cột về cùng một mặt bằng công bằng.'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/normalization-compare.gif',
          title: 'So sánh trực quan Dữ liệu gốc vs. Min–Max vs. Z-score',
          caption: 'Quan sát điểm dữ liệu `(Age, Income)` ban đầu bị ép dẹt sát trục tung (Thu nhập chi phối $d = 200.01$), sau chuẩn hóa hai trục hoàn toàn cân bằng.'
        },
        {
          type: 'formula',
          name: '3 công thức Chuẩn hóa dữ liệu bắt buộc thuộc lòng',
          items: [
            {
              label: '1. Chuẩn hóa Min–Max (đưa về đoạn $[\\text{new\\_min},\\; \\text{new\\_max}]$, mặc định $[0, 1]$)',
              tex: 'x\'_i = \\frac{x_i - \\min}{\\max - \\min}\\,(\\text{new\\_max} - \\text{new\\_min}) + \\text{new\\_min}'
            },
            {
              label: '2. Chuẩn hóa Z-score (đưa về trung bình $\\mu = 0$, độ lệch chuẩn $\\sigma = 1$)',
              tex: 'x\'_i = \\frac{x_i - \\mu}{\\sigma}',
              desc: 'Phần lớn giá trị sau chuẩn hóa nằm trong $[-3, 3]$; chịu ngoại lai tốt hơn Min–Max.'
            },
            {
              label: '3. Co giãn thập phân (Decimal Scaling)',
              tex: 'x\'_i = \\frac{x_i}{10^j}, \\qquad j \\in \\mathbb{Z} \\text{ nhỏ nhất sao cho } \\max_i |x\'_i| < 1'
            }
          ],
          note: 'Ngoài chuẩn hóa, Chuyển dạng còn gồm: **Tổng hợp khối dữ liệu (*Data Cube*)** với `roll-up` (xem tổng quát hơn) và `drill-down` (xem chi tiết hơn), **tạo thuộc tính mới** (VD: Diện tích $=$ Rộng $\\times$ Cao), và **sinh phân cấp khái niệm** (`street` $\\to$ `city` $\\to$ `country`).'
        },
        {
          type: 'table',
          caption: '4 kiểu chuyển đổi dạng dữ liệu phổ biến',
          headers: ['Chuyển đổi', 'Cách thực hiện ngắn gọn'],
          rows: [
            ['**Số $\\to$ Phân loại** (Rời rạc hóa)', 'Chia thành $k$ khoảng: **Equi-width** (độ rộng $b-a$ đều — kém với dữ liệu lệch); **Equi-log** ($\\log b - \\log a$ đều — hợp phân bố hàm mũ); **Equi-depth** (số mẫu mỗi khoảng bằng nhau); **Clustering-based**.'],
            ['**Phân loại $\\to$ Số** (Nhị phân hóa)', 'Cột có $k$ giá trị $\\Rightarrow$ tách thành $k$ cột `0/1` (one-hot: mỗi hàng đúng một cột bằng `1`).'],
            ['**Văn bản $\\to$ Số**', 'Bag-of-Words, TF-IDF, N-gram, Topic modeling (LSA/LDA), Embeddings (Word2Vec/GloVe). Tiếng Việt dùng **VnCoreNLP, underthesea**.'],
            ['**Chuỗi thời gian $\\to$ Ký tự (SAX)**', 'Bước 1: lấy trung bình theo cửa sổ dài $w$. Bước 2: rời rạc hóa đồng tần suất theo phân vị phân phối chuẩn Gaussian ($3$–$10$ ký hiệu).']
          ]
        },
        {
          type: 'example',
          title: 'Thực hành Decimal Scaling & Khoảng cách Euclid (Age, Income)',
          problem: '(a) Dữ liệu trải từ $-986$ đến $917$, chuẩn hóa Decimal scaling.\n(b) Cho $x_1 = (12, 300)$ và $x_2 = (14, 500)$ trong tập có $\\text{Age} \\in [12, 40]\\,(\\mu_1=27.2, \\sigma_1 \\approx 9.765)$ và $\\text{Income} \\in [300, 6000]\\,(\\mu_2=2680, \\sigma_2 \\approx 1726.15)$.',
          steps: [
            '(a) $\\max|x| = 986 \\Rightarrow$ chọn $j = 3\\;(10^3=1000)$ để $\\frac{986}{1000} = 0.986 < 1$. Kết quả: $-986 \\to -0.986$ và $917 \\to 0.917$.',
            '(b) **Chưa chuẩn hóa**: $d(x_1, x_2) = \\sqrt{(12-14)^2 + (300-500)^2} = \\sqrt{4 + 40000} \\approx 200.01$ (Income chiếm $99.99\\%$!).',
            '(b) **Sau Min–Max $[0,1]$**: $x\'_1 = (0,\\,0)$, $x\'_2 = (\\frac{2}{28},\\,\\frac{200}{5700}) \\approx (0.071,\\,0.035) \\Rightarrow d \\approx \\sqrt{0.071^2 + 0.035^2} \\approx 0.079$.',
            '(b) **Sau Z-score**: $x\'_1 = (-1.56, -1.38)$, $x\'_2 = (-1.35, -1.26) \\Rightarrow d = \\sqrt{(-0.21)^2 + (-0.12)^2} \\approx 0.242$.'
          ],
          result: 'Chuẩn hóa giúp cả 2 thuộc tính đóng góp công bằng vào khoảng cách.'
        }
      ]
    },
    {
      id: 'reduction',
      title: 'Giảm cỡ dữ liệu: PCA, Chọn thuộc tính & Histogram',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Dữ liệu quá nhiều cột hoặc quá nhiều hàng sẽ chạy rất chậm. **Giảm chiều** cắt bớt số cột (như chụp ảnh vật thể 3D từ góc rõ nhất để thành ảnh 2D — đó chính là **PCA**); còn **Giảm số lượng** nén bớt số hàng (dùng Histogram, Phân cụm hoặc Lấy mẫu).'
        },
        {
          type: 'guide',
          title: '5 bước của Phân tích thành phần chính (PCA)',
          steps: [
            '**Chuẩn hóa** dữ liệu đầu vào về cùng thang đo.',
            'Tìm $k$ **vector trực chuẩn** (thành phần chính) theo các hướng có **phương sai lớn nhất** (giữ nhiều thông tin nhất).',
            'Sắp xếp các thành phần chính theo mức độ quan trọng (phương sai) **giảm dần**.',
            'Loại bỏ các thành phần yếu ở cuối để giảm số chiều.',
            '**Chiếu** dữ liệu gốc lên không gian mới của các thành phần giữ lại.'
          ]
        },
        {
          type: 'list',
          title: 'Lựa chọn tập con thuộc tính & Histogram',
          items: [
            '**Lựa chọn thuộc tính**: $n$ cột có tới $2^n$ tập con $\\Rightarrow$ không thể thử hết, phải dùng **tham lam (greedy)**: *Forward selection* (thêm dần cột tốt nhất), *Backward elimination* (bỏ dần cột tệ nhất), *Kết hợp cả hai*, hoặc dùng **Cây quyết định** (chỉ giữ cột xuất hiện trong cây).',
            '**Histogram**: chia 3 kiểu — *Singleton buckets* (mỗi giá trị 1 cột), *Equal-width* (độ rộng bằng nhau), *Equal-frequency* (số mẫu mỗi thùng xấp xỉ nhau).'
          ]
        },
        {
          type: 'example',
          title: 'Rút gọn 52 mức giá AllElectronics bằng Equal-width Histogram',
          problem: '52 mặt hàng có giá: $\\{1{\\times}2, 5{\\times}5, 8{\\times}2, 10{\\times}4, 12{\\times}1, 14{\\times}3, 15{\\times}6, 18{\\times}8, 20{\\times}7, 21{\\times}4, 25{\\times}5, 28{\\times}2, 30{\\times}3\\}$.',
          steps: [
            '**Singleton buckets**: giữ nguyên 13 cột ứng với 13 mức giá khác nhau.',
            '**Equal-width (3 thùng rộng 10)**: thùng $1$–$10$ có $2+5+2+4 = 13$ SP; thùng $11$–$20$ có $1+3+6+8+7 = 25$ SP; thùng $21$–$30$ có $4+5+2+3 = 14$ SP.'
          ],
          result: 'Nén từ 52 dòng xuống chỉ còn 3 cặp: $(1\\text{–}10:\\,13),\\; (11\\text{–}20:\\,25),\\; (21\\text{–}30:\\,14)$.'
        }
      ]
    },
    {
      id: 'sampling',
      title: 'Kỹ thuật Lấy mẫu (Sampling): Xác suất vs. Phi xác suất',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Muốn nếm nồi canh không cần uống hết cả nồi, chỉ cần múc 1 thìa đại diện. **Lấy mẫu xác suất** chọn ngẫu nhiên công bằng (ít thiên lệch); **lấy mẫu phi xác suất** chọn theo tiện lợi hoặc chủ quan (nhanh nhưng dễ lệch).'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/sampling-methods.svg',
          title: 'Minh họa trực quan 4 kỹ thuật Lấy mẫu xác suất',
          caption: 'So sánh dễ nhớ: **Phân tầng** lấy mẫu ở **MỌI** tầng (các tầng đồng nhất); **Lấy mẫu cụm** chọn ngẫu nhiên **MỘT SỐ** cụm (mỗi cụm đa dạng như bản thu nhỏ tổng thể).'
        },
        {
          type: 'formula',
          name: 'Công thức Bootstrap (0.632) & Lấy mẫu hệ thống',
          items: [
            {
              label: 'Bootstrap Resampling (rút có hoàn lại $n$ lần từ tập cỡ $n$)',
              tex: 'P(x_i \\text{ KHÔNG được chọn}) = \\left(1 - \\frac{1}{n}\\right)^n \\approx e^{-1} \\approx 0.368',
            },
            {
              label: 'Xác suất $x_i$ xuất hiện ít nhất 1 lần trong mẫu Bootstrap',
              tex: 'P(x_i \\text{ được chọn } \\ge 1 \\text{ lần}) = 1 - \\left(1 - \\frac{1}{n}\\right)^n \\approx 0.632'
            },
            {
              label: 'Lấy mẫu hệ thống (tổng thể $N$, cỡ mẫu $n$)',
              tex: 'k = \\left\\lfloor \\frac{N}{n} \\right\\rfloor, \\qquad i_m = i_1 + (m - 1)\\,k \\quad (m = 1, 2, \\dots, n)',
              desc: 'Chọn ngẫu nhiên điểm đầu $i_1 \\in [1, k]$ rồi nhảy đều bước $k$. VD $N=12, n=4 \\Rightarrow k=3$; chọn $i_1 = 2 \\Rightarrow$ lấy các vị trí **$2, 5, 8, 11$**.'
            }
          ]
        },
        {
          type: 'table',
          caption: 'Phân biệt nhanh Lấy mẫu Xác suất vs. Phi xác suất',
          headers: ['Nhóm', 'Kỹ thuật', 'Đặc điểm cốt lõi'],
          rows: [
            ['**Xác suất**', '**Ngẫu nhiên đơn giản**', 'Mọi phần tử xác suất chọn như nhau (có hoặc không hoàn lại).'],
            ['**Xác suất**', '**Bootstrap**', 'Rút **có hoàn lại** $n$ lần; khoảng $63.2\\%$ phần tử được chọn, $36.8\\%$ bị bỏ lại.'],
            ['**Xác suất**', '**Phân tầng (Stratified)**', 'Chia thành các tầng **đồng nhất bên trong** (VD: Nam/Nữ), rồi rút ngẫu nhiên ở **TẤT CẢ các tầng**.'],
            ['**Xác suất**', '**Cụm & Nhiều giai đoạn**', 'Chia thành các cụm **đa dạng bên trong** (VD: các trường THPT), chọn ngẫu nhiên **MỘT SỐ cụm**.'],
            ['**Xác suất**', '**Hệ thống (Systematic)**', 'Chọn ngẫu nhiên điểm đầu $i_1$, sau đó lấy cách đều bước $k$.'],
            ['**Phi xác suất**', '**Thuận tiện (Convenience)**', 'Gặp ai dễ hỏi thì lấy (VD: khảo sát tại siêu thị) $\\Rightarrow$ nhanh nhưng dễ thiên lệch.'],
            ['**Phi xác suất**', '**Phán đoán (Judgement)**', 'Chuyên gia tự chọn đối tượng theo kinh nghiệm chuyên môn.'],
            ['**Phi xác suất**', '**Hạn ngạch (Quota)**', 'Chia nhóm theo chỉ tiêu cố định rồi chọn bằng **thuận tiện/phán đoán** (KHÔNG ngẫu nhiên!).'],
            ['**Phi xác suất**', '**Quả cầu tuyết (Snowball)**', 'Nhờ người đầu tiên giới thiệu thêm người quen phù hợp (dùng cho nhóm khó tiếp cận).']
          ]
        },
        {
          type: 'tip',
          title: 'Điểm bẫy hay gặp khi thi Bài 3',
          items: [
            '**Phân tầng vs. Cụm**: Phân tầng = tầng đồng nhất, lấy ở **MỌI** tầng; Cụm = cụm đa dạng, chọn **MỘT SỐ** cụm.',
            '**Phân tầng vs. Hạn ngạch (Quota)**: Cả hai đều chia nhóm, nhưng Phân tầng lấy **ngẫu nhiên** (xác suất), còn Hạn ngạch lấy **thuận tiện/phán đoán** (phi xác suất).',
            '**Bootstrap**: $0.368$ = KHÔNG được chọn; **$0.632$** = được chọn $\\ge 1$ lần.',
            '**Data Cube**: `roll-up` = gộp tổng quát hơn; `drill-down` = mở chi tiết hơn.'
          ]
        }
      ]
    }
  ]
});
