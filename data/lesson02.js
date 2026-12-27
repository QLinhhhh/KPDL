window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-02',
  number: 2,
  shortTitle: 'Hiểu dữ liệu',
  title: 'Bài 2: Hiểu dữ liệu (Data Understanding)',
  sourceFile: '2. Hieu du lieu.pdf',
  summary: 'Trước khi chạy bất kỳ mô hình nào phải "chơi với dữ liệu trước": nắm quy trình CRISP-DM, phân biệt 5 kiểu thuộc tính, thống kê mô tả (Mean/Median/Mode, IQR, Boxplot, Độ lệch chuẩn) và đo mối quan hệ giữa các biến (Pearson, Spearman, kiểm định Chi-bình phương).',
  objectives: [
    'Hiểu 6 giai đoạn của quy trình CRISP-DM và nguyên tắc *"Play with data first"*.',
    'Phân biệt đúng 5 kiểu thuộc tính (Nominal, Binary, Ordinal, Interval, Ratio) và phép tính hợp lệ của từng kiểu.',
    'Tính chuẩn các thước đo trung tâm, phân tán, tứ phân vị ($Q_1, Q_2, Q_3$), $\\text{IQR}$ và phát hiện ngoại lai trên Boxplot.',
    'Áp dụng đúng công thức tương quan Pearson ($r$), Spearman ($r_s$), kiểm định $\\chi^2$ và phân biệt tương quan vs. nhân quả.'
  ],
  sections: [
    {
      id: 'crisp-dm',
      title: 'Nguyên tắc "Play with data first" & Quy trình CRISP-DM',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Đừng vội chạy Machine Learning ngay khi mới nhận file dữ liệu! Nếu dữ liệu toàn rác, bị thiếu hoặc không hề có cấu trúc cụm thì thuật toán xịn đến mấy cũng ra kết quả vô nghĩa (*"Garbage in, garbage out"*). Bước **Hiểu dữ liệu** giúp ta chọn đúng bài toán và đúng công cụ.'
        },
        {
          type: 'guide',
          title: '6 giai đoạn lặp vòng của quy trình CRISP-DM (2000)',
          steps: [
            '**1. Hiểu nghiệp vụ (Business Understanding)**: xác định mục tiêu kinh doanh, rủi ro, chi phí–lợi ích rồi chuyển thành mục tiêu kỹ thuật KPDL.',
            '**2. Hiểu dữ liệu (Data Understanding)**: gồm 4 việc — Thu thập (*Collect*), Mô tả (*Describe*), Khám phá (*Explore*) và Kiểm tra chất lượng (*Verify*).',
            '**3. Chuẩn bị dữ liệu (Data Preparation)**: gồm 5 việc — Chọn lọc, Làm sạch, Tạo thuộc tính mới (VD: chỉ số BMI), Tích hợp và Chuyển dạng.',
            '**4. Mô hình hóa (Modeling)**: chọn thuật toán và huấn luyện (có vòng lặp 2 chiều quay lại bước 3).',
            '**5. Đánh giá (Evaluation)**: kiểm tra mô hình có giải quyết được mục tiêu nghiệp vụ không (nếu chưa, quay về bước 1).',
            '**6. Triển khai (Deployment)**: đưa vào vận hành thực tế và bảo trì.'
          ]
        }
      ]
    },
    {
      id: 'attribute-types',
      title: '5 Kiểu thuộc tính dữ liệu & Dữ liệu có cấu trúc',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Trong một bảng Excel, mỗi **cột** là một *thuộc tính* (feature/attribute), mỗi **hàng** là một *đối tượng* (record/sample). Biết cột đó thuộc kiểu nào quyết định bạn **được phép tính cộng/trừ/trung bình hay không** (ví dụ: không ai tính trung bình của cột `Mã sinh viên`!).'
        },
        {
          type: 'table',
          caption: 'Phân biệt nhanh 5 kiểu thuộc tính & Thước đo hợp lệ',
          headers: ['Kiểu thuộc tính', 'Cách nhận biết dễ nhớ', 'Ví dụ', 'Thước đo hợp lệ'],
          rows: [
            ['**Định danh** (Nominal)', 'Chỉ là nhãn gọi tên, **không có thứ tự**. Dù viết bằng số vẫn là định danh!', 'Màu tóc, nghề nghiệp, `CustomerID`', 'Chỉ **Mode**'],
            ['**Nhị phân** (Binary)', 'Chỉ có 2 giá trị `0/1`. **Đối xứng**: 2 bên ngang nhau; **Bất đối xứng**: trạng thái hiếm/quan trọng gán `1`.', 'Đối xứng: Nam/Nữ. Bất đối xứng: `CovidTest`', 'Mode, tỷ lệ'],
            ['**Thứ bậc** (Ordinal)', 'Có thứ tự lớn/nhỏ nhưng **khoảng cách không đo đều được**.', 'Cỡ `S, M, L`; điểm `A+, A, B`; sao `1–5`', '**Mode, Median**'],
            ['**Khoảng cách** (Interval)', 'Đơn vị đều, trừ nhau có nghĩa nhưng **không có số 0 tuyệt đối** $\\Rightarrow$ không nói "gấp đôi".', 'Nhiệt độ $^\\circ\\text{C}$ ($30^\\circ\\text{C}$ không nóng gấp đôi $15^\\circ\\text{C}$), năm lịch', 'Mean, Median, Mode'],
            ['**Tỉ lệ** (Ratio)', 'Có **số 0 thực sự** (0 = không có gì) $\\Rightarrow$ so sánh được cả hiệu và **tỉ lệ gấp mấy lần**.', 'Lương, cân nặng, chiều cao', 'Mean, Median, Mode']
          ]
        },
        {
          type: 'list',
          title: '3 cặp khái niệm hay nhầm',
          items: [
            '**Rời rạc (Discrete) vs. Liên tục (Continuous)**: Rời rạc có tập giá trị hữu hạn hoặc **vô hạn đếm được** (không bắt buộc là số nguyên!). Đừng đánh đồng số (`numeric`) với liên tục.',
            '**Đơn biến / Nhị biến / Đa biến**: 1 cột (`Univariate`, vẽ histogram), 2 cột (`Bivariate`, vẽ scatter/heatmap), nhiều cột (`Multivariate`, ma trận $n \\times d$).',
            '**Giả định IID**: các mẫu độc lập và cùng phân phối. Dữ liệu thực (chuỗi thời gian, không gian, đồ thị) thường **vi phạm IID**.'
          ]
        },
        {
          type: 'formula',
          name: 'Véc-tơ trung bình đa biến & Ma trận hiệp phương sai',
          items: [
            {
              label: 'Véc-tơ trung bình và Ma trận hiệp phương sai cỡ $d \\times d$',
              tex: '\\boldsymbol{\\mu} = \\mathbb{E}[\\mathbf{X}] = (\\mu_1, \\mu_2, \\dots, \\mu_d)^\\top, \\qquad \\boldsymbol{\\Sigma} = \\mathbb{E}\\!\\left[(\\mathbf{X} - \\boldsymbol{\\mu})(\\mathbf{X} - \\boldsymbol{\\mu})^\\top\\right] = [\\sigma_{ij}]_{d \\times d}',
              desc: 'Đường chéo chính $\\sigma_{ii} = \\sigma_i^2$ là phương sai từng cột; phần tử ngoài đường chéo $\\sigma_{ij}$ đo mức biến thiên cùng chiều/ngược chiều giữa cột $i$ và cột $j$.'
            }
          ]
        },
        {
          type: 'table',
          caption: 'Dữ liệu phức tạp có cấu trúc (Ngữ cảnh = hoàn cảnh đo | Hành vi = giá trị đo)',
          headers: ['Dạng dữ liệu', 'Ngữ cảnh (Contextual) / Hành vi (Behavioral)', 'Ví dụ thực tế'],
          rows: [
            ['**Chuỗi thời gian** (Time-series)', 'Ngữ cảnh: thời gian · Hành vi: số đo liên tục, biến đổi trơn.', 'Nhiệt độ cảm biến, điện tâm đồ ECG, giá cổ phiếu.'],
            ['**Chuỗi rời rạc** (Discrete sequence)', 'Ngữ cảnh: thời gian/vị trí · Hành vi: giá trị **phân loại** (không trơn).', 'Log truy cập web, chuỗi DNA. Mỗi phần tử là 1 tập hợp gọi là *setwise sequence* (giỏ hàng).'],
            ['**Không gian** (Spatial)', 'Ngữ cảnh: tọa độ kinh/vĩ độ · Hành vi: giá trị đo.', 'Nhiệt độ mặt biển, ảnh vệ tinh.'],
            ['**Không–thời gian** (Spatiotemporal)', '(1) Cả vị trí & thời gian là ngữ cảnh; hoặc (2) Thời gian là ngữ cảnh, vị trí là hành vi.', '(1) Nhiệt độ biển nhiều nơi qua nhiều ngày; (2) Quỹ đạo di chuyển (*trajectory*).'],
            ['**Mạng & Đồ thị** ($G=(N,E)$)', 'Nút $N$ = đối tượng, cạnh $E$ = quan hệ (có hướng hoặc vô hướng).', 'Mạng xã hội, liên kết Web, phân tử hóa học. Tìm cộng đồng trên đồ thị tương đương phân cụm.']
          ]
        }
      ]
    },
    {
      id: 'central-tendency',
      title: 'Thống kê mô tả: Xu hướng trung tâm (Mean, Median, Mode)',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Để tóm tắt cả một dãy số bằng **1 con số đại diện**, ta có 3 cách: **Mean** (chia đều tất cả — dễ bị kéo lệch bởi vài người siêu giàu), **Median** (đứng đúng chính giữa sau khi xếp hàng — rất bền vững trước ngoại lai), và **Mode** (giá trị xuất hiện nhiều nhất).'
        },
        {
          type: 'formula',
          name: 'Công thức các thước đo xu hướng trung tâm',
          items: [
            {
              label: 'Trung bình cộng (Mean) & Trung bình có trọng số (Weighted Mean)',
              tex: '\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i, \\qquad \\bar{x}_w = \\frac{\\sum_{i=1}^{n} w_i x_i}{\\sum_{i=1}^{n} w_i}'
            },
            {
              label: 'Trung vị (Median — sau khi sắp xếp tăng dần $x\'_1 \\le x\'_2 \\le \\dots \\le x\'_n$)',
              tex: '\\text{Median} = \\begin{cases} x\'_{(n+1)/2} & \\text{nếu } n \\text{ lẻ} \\\\[6pt] \\dfrac{x\'_{n/2} + x\'_{n/2 + 1}}{2} & \\text{nếu } n \\text{ chẵn} \\end{cases}'
            },
            {
              label: 'Trung điểm khoảng (Midrange — cực nhạy với ngoại lai)',
              tex: '\\text{Midrange} = \\frac{\\min(x) + \\max(x)}{2}',
              desc: '**Mode**: giá trị lặp nhiều nhất (1 mode = *unimodal*, 2 mode = *bimodal*). **Trimmed mean**: cắt bỏ cùng tỷ lệ nhỏ nhất và lớn nhất ở hai đầu (VD $2\\%$) để chống ngoại lai.'
            }
          ]
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/skewness-distributions.svg',
          title: 'Hình dạng phân bố (Mean–Median–Mode) & Tương quan tuyến tính Pearson',
          caption: 'Mẹo nhớ cực nhanh: **Đuôi dài kéo về bên nào thì Mean bị kéo lệch về bên đó!** (Lệch phải $\\Rightarrow \\text{Mode} < \\text{Median} < \\text{Mean}$).'
        },
        {
          type: 'example',
          title: 'Số bàn thắng của Messi qua 17 mùa giải (2004–2021)',
          problem: 'Cho $n = 17$ giá trị: $\\{1, 8, 17, 16, 38, 47, 53, 73, 60, 41, 58, 41, 54, 45, 51, 31, 38\\}$. Tính Mean, Median, Mode.',
          steps: [
            'Sắp xếp tăng dần: $\\{1, 8, 16, 17, 31, 38, 38, 41, \\mathbf{41}, 45, 47, 51, 53, 54, 58, 60, 73\\}$.',
            '**Mean**: tổng $= 672 \\Rightarrow \\bar{x} = \\frac{672}{17} \\approx 39.53$ bàn.',
            '**Median**: vì $n=17$ lẻ, lấy phần tử thứ $\\frac{17+1}{2} = 9 \\Rightarrow \\text{Median} = 41$.',
            '**Mode**: cả $38$ và $41$ đều xuất hiện 2 lần (cao nhất) $\\Rightarrow$ phân bố 2 đỉnh (*bimodal*): $\\text{Mode} = \\{38, 41\\}$.'
          ],
          result: '$\\bar{x} = 39.53 \\mid \\text{Median} = 41 \\mid \\text{Mode} = \\{38, 41\\}$.'
        }
      ]
    },
    {
      id: 'dispersion-boxplot',
      title: 'Độ phân tán, Biểu đồ hộp (Boxplot) & Phát hiện ngoại lai',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Hai lớp học có cùng điểm trung bình $7.0$ nhưng một lớp toàn điểm $7$, lớp kia nửa $4$ nửa $10$. **Độ phân tán** (IQR, Phương sai $\\sigma^2$, Độ lệch chuẩn $\\sigma$) cho biết dữ liệu tụm chặt hay trải rộng, còn **Boxplot** giúp nhìn thấy ngay các điểm **ngoại lai bất thường**.'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/boxplot-outliers.gif',
          title: 'Từng bước dựng Boxplot & phát hiện ngoại lai 1.5 × IQR (12 mức lương)',
          caption: 'Chú ý quan trọng: râu Boxplot kéo tới **giá trị thực tế lớn nhất còn nằm trong ngưỡng** ($70$), KHÔNG kéo tới đường ngưỡng $92.25$!'
        },
        {
          type: 'formula',
          name: 'Công thức Độ phân tán, Tóm tắt 5 số & Quy tắc ngoại lai Boxplot',
          items: [
            {
              label: 'Khoảng biến thiên (Range) & Khoảng tứ phân vị (IQR)',
              tex: '\\text{Range} = \\max - \\min, \\qquad \\text{IQR} = Q_3 - Q_1',
              desc: '**Tóm tắt 5 số**: $\\{\\min,\\; Q_1,\\; Q_2\\,(\\text{Median}),\\; Q_3,\\; \\max\\}$. Phân vị $q$-quantiles dùng $q - 1$ điểm cắt (tứ phân vị: 3 điểm, bách phân vị: 99 điểm).'
            },
            {
              label: 'Ngưỡng hợp lệ Boxplot (điểm nằm ngoài là ngoại lai)',
              tex: '\\left[\\,Q_1 - 1.5 \\times \\text{IQR},\\;\\; Q_3 + 1.5 \\times \\text{IQR}\\,\\right]'
            },
            {
              label: 'Phương sai (Variance) & Độ lệch chuẩn (Standard Deviation — slide chia $n$)',
              tex: '\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2 = \\frac{1}{n}\\sum_{i=1}^{n} x_i^2 - \\bar{x}^2, \\qquad \\sigma = \\sqrt{\\sigma^2}',
              desc: 'Mean và $\\sigma$ chưa cho biết hình dạng phân phối thật $\\Rightarrow$ luôn vẽ kèm **Histogram** và đường cong mật độ **KDE**.'
            }
          ]
        },
        {
          type: 'example',
          title: 'Tính chi tiết trên dữ liệu lương 12 nhân viên (nghìn USD)',
          problem: 'Dãy lương đã sắp xếp ($n=12$): $\\{30, 36, 47, 50, 52, 52, 56, 60, 62, 70, 110, 215\\}$.',
          steps: [
            '$\\bar{x} = \\frac{840}{12} = 70$ (bị kéo mạnh bởi $110, 215$). $\\text{Midrange} = \\frac{30+215}{2} = 122.5$. $\\text{Mode} = 52$.',
            '$Q_2 = \\frac{52+56}{2} = 54$. Nửa dưới $\\{30,36,47,50,52,52\\} \\Rightarrow Q_1 = \\frac{47+50}{2} = 48.5$. Nửa trên $\\{56,60,62,70,110,215\\} \\Rightarrow Q_3 = \\frac{62+70}{2} = 66$.',
            '$\\text{IQR} = 66 - 48.5 = 17.5 \\Rightarrow 1.5 \\times \\text{IQR} = 26.25$.',
            'Khoảng hợp lệ: $[48.5 - 26.25,\\; 66 + 26.25] = [22.25,\\; 92.25] \\Rightarrow$ **$110$ và $215$ là ngoại lai**; râu Boxplot kéo từ **$30$ đến $70$**.',
            'Phương sai $\\sigma^2 = 2276.5 \\Rightarrow$ độ lệch chuẩn $\\sigma = \\sqrt{2276.5} \\approx 47.71$ nghìn USD.'
          ],
          result: '$Q_1=48.5,\\; Q_2=54,\\; Q_3=66,\\; \\text{IQR}=17.5$; Ngoại lai $= \\{110, 215\\}$; Râu $= [30, 70]$; $\\sigma \\approx 47.71$.'
        }
      ]
    },
    {
      id: 'relationships',
      title: 'Phân tích mối quan hệ: Pearson, Spearman & Kiểm định χ²',
      blocks: [
        {
          type: 'intuition',
          title: 'Hiểu đơn giản',
          text: 'Muốn biết 2 cột dữ liệu có liên quan nhau không? Nếu đều là **số**: dùng **Pearson** (đo đường thẳng) hoặc **Spearman** (xếp hạng trước để chống ngoại lai và bắt được quan hệ cong đơn điệu). Nếu đều là **phân loại** (VD: Giới tính vs. Sở thích đọc sách): dùng **kiểm định $\\chi^2$**.'
        },
        {
          type: 'formula',
          name: 'Hệ số tương quan Pearson (r) & Spearman (r_s)',
          items: [
            {
              label: 'Tương quan tuyến tính Pearson (góc nhìn hình học là $\\cos\\theta$)',
              tex: 'r_{xy} = \\frac{\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum_{i=1}^{n}(x_i - \\bar{x})^2}\\,\\sqrt{\\sum_{i=1}^{n}(y_i - \\bar{y})^2}} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|} = \\cos\\theta \\in [-1,\\, 1]',
              desc: 'Đặt $a_i = x_i - \\bar{x},\\; b_i = y_i - \\bar{y}$. Pearson **nhạy với ngoại lai** và chỉ đo quan hệ tuyến tính. (VD Messi: $r = 0.9021$; Giờ học vs. GPA: $r = 0.7315$).'
            },
            {
              label: 'Tương quan thứ hạng Spearman ($r_s$)',
              tex: 'r_s = \\text{Pearson}\\big(\\text{rank}(x),\\; \\text{rank}(y)\\big)',
              desc: 'Xếp hạng từng biến ($1 \\dots n$; đồng hạng lấy trung bình hạng) rồi tính Pearson trên hai dãy hạng $\\Rightarrow$ **chống ngoại lai tốt** và bắt được quan hệ đơn điệu phi tuyến (Messi: $r_s = 0.8692$).'
            }
          ]
        },
        {
          type: 'formula',
          name: 'Kiểm định khi bình phương Pearson (χ²) cho 2 biến phân loại',
          items: [
            {
              label: 'Tần số kỳ vọng $e_{ij}$ (giả sử $H_0$: hai biến độc lập)',
              tex: 'e_{ij} = \\frac{n_i \\cdot m_j}{n}',
              desc: 'Với $n_i$ là tổng hàng $i$, $m_j$ là tổng cột $j$, $n$ là tổng số mẫu.'
            },
            {
              label: 'Thống kê kiểm định $\\chi^2$ & Số bậc tự do $\\nu$',
              tex: '\\chi^2 = \\sum_{i=1}^{r}\\sum_{j=1}^{c} \\frac{(n_{ij} - e_{ij})^2}{e_{ij}}, \\qquad \\nu = (r - 1)(c - 1)',
              desc: 'Nếu $\\chi^2 > \\chi^2_{\\text{tới hạn}}$ $\\Rightarrow$ **bác bỏ $H_0$** (kết luận 2 biến **có liên hệ**). Mốc tới hạn hay gặp khi $\\nu = 1$: $3.841\\;(\\alpha=0.05)$, $6.635\\;(\\alpha=0.01)$, $10.828\\;(\\alpha=0.001)$.'
            }
          ]
        },
        {
          type: 'example',
          title: 'Kiểm định χ²: Giới tính & Sở thích đọc sách (1.500 người)',
          problem: 'Bảng quan sát $2 \\times 2$ ($n=1500$): Nam đọc Fiction $=250$, Non-fiction $=50$ (tổng $300$); Nữ đọc Fiction $=200$, Non-fiction $=1000$ (tổng $1200$). Tổng Fiction $=450$, Non-fiction $=1050$. Kiểm định ở mức $\\alpha = 0.001$.',
          steps: [
            'Tính tần số kỳ vọng: $e_{11} = \\frac{300\\times 450}{1500} = 90$, $e_{12} = \\frac{1200\\times 450}{1500} = 360$, $e_{21} = \\frac{300\\times 1050}{1500} = 210$, $e_{22} = \\frac{1200\\times 1050}{1500} = 840$.',
            'Tính $\\chi^2 = \\frac{(250-90)^2}{90} + \\frac{(50-210)^2}{210} + \\frac{(200-360)^2}{360} + \\frac{(1000-840)^2}{840} = 284.44 + 121.90 + 71.11 + 30.48 = 507.93$.',
            'Số bậc tự do: $\\nu = (2-1)(2-1) = 1$. Tra bảng tại $\\nu = 1,\\; \\alpha = 0.001$: $\\chi^2_{\\text{tới hạn}} = 10.828$.',
            'Vì $507.93 > 10.828 \\Rightarrow$ bác bỏ giả thuyết độc lập $H_0$.'
          ],
          result: 'Giới tính và sở thích đọc sách **có mối liên hệ** có ý nghĩa thống kê rất mạnh.'
        },
        {
          type: 'tip',
          title: 'Tương quan ≠ Nhân quả & Bẫy hay gặp Bài 2',
          items: [
            '**Nhân quả $\\Rightarrow$ có tương quan, nhưng tương quan KHÔNG suy ra nhân quả** (có thể do **biến thứ ba** cùng gây ra cả $X$ và $Y$).',
            '`CustomerID` viết bằng chữ số vẫn là **Nominal**; nhiệt độ $^\\circ\\text{C}$ và năm lịch là **Interval** (không có số 0 tuyệt đối).',
            '**Midrange** nhạy ngoại lai hơn cả Mean.',
            'Bậc tự do $\\chi^2$ là $(r-1)(c-1)$, KHÔNG phải $r \\times c$.'
          ]
        }
      ]
    }
  ]
});
