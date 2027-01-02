window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-02',
  number: 2,
  shortTitle: 'Hiểu dữ liệu (Khái niệm & Công thức)',
  title: 'Bài 2: Hiểu dữ liệu — Khái niệm, Công thức & Ví dụ trong slide',
  sourceFile: '2. Hieu du lieu.pdf',
  summary: 'Đề cương thi cuối kỳ — Phần I (Central tendency; Range, quantiles, quartiles, IQR & box-plot; Pearson, Spearman, chi-square) & Phần II (Hiểu dữ liệu).',
  sections: [
    {
      id: 'b2-concepts',
      title: 'Các khái niệm PHẢI NHỚ (theo 2. Hieu du lieu.pdf)',
      blocks: [
        {
          type: 'table',
          caption: 'Nhóm A — Các kiểu thuộc tính dữ liệu (Slide 14–22)',
          headers: ['Khái niệm', 'Cách nhận biết chính xác', 'Ví dụ trong slide', 'Phép tính hợp lệ'],
          rows: [
            ['**Định danh (Nominal)**', 'Chỉ là nhãn/tên nhóm, **không có thứ tự**, kể cả khi viết bằng chữ số.', 'Màu tóc, nghề nghiệp, `CustomerID`', 'Chỉ **Mode**'],
            ['**Nhị phân (Binary)**', 'Chỉ có 2 trạng thái `0/1`. **Đối xứng**: 2 trạng thái ngang nhau. **Bất đối xứng**: trạng thái hiếm/quan trọng gán `1`.', 'Đối xứng: Nam/Nữ. Bất đối xứng: `HIVTest` (`1` = dương tính)', 'Mode, tỷ lệ'],
            ['**Thứ bậc (Ordinal)**', 'Có thứ tự lớn/nhỏ nhưng **khoảng cách giữa các bậc không đều**.', 'Cỡ `S, M, L`; điểm `A+, A, B`; đánh giá `1–5`', '**Mode, Median** (không nên tính Mean)'],
            ['**Khoảng cách (Interval)**', 'Đơn vị đều, trừ nhau có nghĩa nhưng **KHÔNG có số 0 tuyệt đối** $\\Rightarrow$ không nói "gấp đôi".', 'Nhiệt độ $15^\\circ\\text{C}, 30^\\circ\\text{C}$; năm `1945, 2026`', 'Mean, Median, Mode'],
            ['**Tỉ lệ (Ratio)**', 'Có **số 0 thực sự** (0 = không có gì) $\\Rightarrow$ so sánh được cả hiệu và tỉ số gấp lần.', 'Lương (`2000` gấp đôi `1000`), cân nặng, chiều cao', 'Mean, Median, Mode'],
            ['**Rời rạc (Discrete) vs. Liên tục (Continuous)**', '**Rời rạc**: tập giá trị hữu hạn hoặc **vô hạn đếm được** (không bắt buộc là số nguyên). **Liên tục**: không rời rạc, lấy giá trị thực trên khoảng.', 'Rời rạc: tuổi nguyên, `CustomerID`. Liên tục: nhiệt độ thực', 'Chú ý: không đánh đồng *numeric* với *continuous*']
          ]
        },
        {
          type: 'table',
          caption: 'Nhóm B — Thống kê mô tả: Xu hướng trung tâm & Độ phân tán (Slide 50–75)',
          headers: ['Khái niệm', 'Hiểu rõ bản chất & Lưu ý khi thi'],
          rows: [
            ['**Trung bình cộng (Mean, $\\bar{x}$)**', 'Trung bình toán học của cả mẫu. **Nhạy với giá trị ngoại lai** (vài số quá lớn/nhỏ kéo lệch Mean).'],
            ['**Trung bình có trọng số & Cắt ngọn**', '*Weighted mean*: mỗi $x_i$ nhân trọng số $w_i$. *Trimmed mean*: bỏ cùng tỷ lệ giá trị ở 2 đầu (VD $2\\%$) để giảm ngoại lai.'],
            ['**Trung vị (Median, $Q_2$)**', 'Giá trị đứng **chính giữa dãy đã sắp xếp tăng dần**. **Bền vững trước ngoại lai**, phù hợp dữ liệu bị lệch.'],
            ['**Mode**', 'Giá trị xuất hiện **nhiều lần nhất** (1 mode = *unimodal*, 2 mode = *bimodal*; nếu mọi số xuất hiện 1 lần = **không có mode**). Dùng được cho cả dữ liệu định tính.'],
            ['**Trung điểm khoảng (Midrange)**', 'Trung bình của $\\min$ và $\\max$. **Nhạy với ngoại lai hơn cả Mean**.'],
            ['**Độ lệch phân bố (Skewness)**', 'Đối xứng: $\\text{Mean} = \\text{Median} = \\text{Mode}$. **Lệch phải**: $\\text{Mode} < \\text{Median} < \\text{Mean}$. **Lệch trái**: $\\text{Mean} < \\text{Median} < \\text{Mode}$.'],
            ['**Khoảng biến thiên (Range)**', 'Độ rộng toàn bộ dữ liệu: $\\max - \\min$.'],
            ['**Phân vị ($q$-quantiles)**', 'Gồm **$q - 1$ điểm cắt** chia dãy tăng dần thành $q$ phần bằng nhau: **Tứ phân vị (Quartiles)**: 3 điểm $Q_1, Q_2, Q_3$; **Thập phân vị (Deciles)**: 9 điểm; **Bách phân vị (Percentiles)**: 99 điểm.'],
            ['**Khoảng tứ phân vị (IQR) & Tóm tắt 5 số**', '$\\text{IQR} = Q_3 - Q_1$ chứa **$50\\%$ dữ liệu ở giữa**. **Tóm tắt 5 số**: $\\{\\min,\\; Q_1,\\; \\text{Median},\\; Q_3,\\; \\max\\}$.'],
            ['**Biểu đồ hộp (Boxplot) & Ngoại lai**', 'Hộp kéo từ $Q_1$ đến $Q_3$ (chiều dài $= \\text{IQR}$), vạch trong hộp là $Q_2$. Điểm nằm ngoài $[Q_1 - 1.5\\,\\text{IQR},\\; Q_3 + 1.5\\,\\text{IQR}]$ là **ngoại lai**. **Râu (whiskers)** kéo tới **giá trị thực tế xa nhất còn nằm trong ngưỡng** (KHÔNG kéo tới đường ngưỡng!).'],
            ['**Phương sai ($\\sigma^2$) & Độ lệch chuẩn ($\\sigma$)**', 'Đo mức độ phân tán của dữ liệu quanh Mean. Lưu ý: Mean và $\\sigma$ **không cho biết hình dạng phân bố thật** của dữ liệu.']
          ]
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/skewness-distributions.svg',
          title: 'Hình dạng phân bố (Đối xứng, Lệch phải, Lệch trái) & Tương quan tuyến tính',
          caption: 'Mẹo nhớ nhanh: **Đuôi dài kéo về bên nào thì Mean bị kéo lệch về bên đó**.'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/boxplot-outliers.gif',
          title: 'Minh họa dựng Boxplot & Ngoại lai 1.5 × IQR (Slide 70 — Lương 12 nhân viên)',
          caption: 'Râu trên dừng ở $70$ (giá trị thật lớn nhất $\\le 92.25$); $110$ và $215$ là ngoại lai.'
        },
        {
          type: 'table',
          caption: 'Nhóm C — Mối quan hệ giữa hai biến (Slide 78–98)',
          headers: ['Khái niệm', 'Hiểu rõ bản chất & Khi nào dùng'],
          rows: [
            ['**Tương quan Pearson ($r$)**', 'Đo mối quan hệ **tuyến tính (đường thẳng)** giữa **2 biến số**, $r \\in [-1, 1]$. $r > 0$: cùng chiều; $r < 0$: ngược chiều; $r = 0$: không tương quan tuyến tính. **Bị ảnh hưởng bởi ngoại lai, quan hệ phi tuyến và phân bố lệch**.'],
            ['**Tương quan thứ hạng Spearman ($r_s$)**', 'Xếp hạng từng biến rồi tính Pearson trên 2 dãy hạng (đồng hạng lấy trung bình hạng). **Ít nhạy ngoại lai** và đo được quan hệ đơn điệu phi tuyến.'],
            ['**Kiểm định Chi-bình phương ($\\chi^2$)**', 'Kiểm tra mối liên hệ giữa **2 biến phân loại** qua bảng tương quan $r \\times c$. Giả thuyết không $H_0$: hai biến độc lập; giả thuyết đối $H_1$: hai biến có liên hệ. Nếu $\\chi^2 > \\chi^2_{\\text{tới hạn}}$ $\\Rightarrow$ **bác bỏ $H_0$** (kết luận có liên hệ).'],
            ['**Tương quan $\\neq$ Nhân quả**', '**Nhân quả suy ra có tương quan, nhưng có tương quan KHÔNG suy ra nhân quả** (có thể do **biến thứ ba** cùng gây ra cả $X$ và $Y$).']
          ]
        }
      ]
    },
    {
      id: 'b2-formulas',
      title: '11 Công thức RÕ RÀNG cần thuộc (tách riêng từng công thức)',
      blocks: [
        {
          type: 'formula',
          name: 'Nhóm công thức Xu hướng trung tâm & Độ phân tán (Slide 51–73)',
          items: [
            {
              label: 'Công thức 1 — Trung bình cộng (Mean)',
              tex: '\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i',
              desc: 'Trong đó: $n$ là số quan sát; $x_i$ là giá trị của quan sát thứ $i$.'
            },
            {
              label: 'Công thức 2 — Trung bình có trọng số (Weighted Mean)',
              tex: '\\bar{x}_w = \\frac{\\sum_{i=1}^{n} w_i x_i}{\\sum_{i=1}^{n} w_i}',
              desc: 'Trong đó: $w_i$ là trọng số hoặc tần số xuất hiện của giá trị $x_i$.'
            },
            {
              label: 'Công thức 3 — Trung vị (Median)',
              tex: '\\text{Median} = \\begin{cases} x\'_{(n+1)/2} & \\text{nếu } n \\text{ lẻ} \\\\[6pt] \\dfrac{x\'_{n/2} + x\'_{n/2 + 1}}{2} & \\text{nếu } n \\text{ chẵn} \\end{cases}',
              desc: 'Bắt buộc **sắp xếp dãy tăng dần** $x\'_1 \\le x\'_2 \\le \\dots \\le x\'_n$ trước khi lấy vị trí giữa.'
            },
            {
              label: 'Công thức 4 — Trung điểm khoảng biến thiên (Midrange)',
              tex: '\\text{Midrange} = \\frac{\\min(x) + \\max(x)}{2}',
              desc: 'Lấy trung bình cộng giữa giá trị nhỏ nhất và lớn nhất trong mẫu.'
            },
            {
              label: 'Công thức 5 — Khoảng biến thiên (Range)',
              tex: '\\text{Range} = \\max(x) - \\min(x)',
              desc: 'Hiệu giữa giá trị lớn nhất và nhỏ nhất trong mẫu.'
            },
            {
              label: 'Công thức 6 — Khoảng tứ phân vị (IQR) & Ngưỡng ngoại lai Boxplot',
              tex: '\\text{IQR} = Q_3 - Q_1, \\qquad \\text{Khoảng hợp lệ} = \\big[\\,Q_1 - 1.5 \\times \\text{IQR},\\;\\; Q_3 + 1.5 \\times \\text{IQR}\\,\\big]',
              desc: '$Q_1$ là trung vị nửa dưới, $Q_3$ là trung vị nửa trên. Giá trị nằm ngoài khoảng hợp lệ là **ngoại lai**.'
            },
            {
              label: 'Công thức 7 — Phương sai ($\\sigma^2$) & Độ lệch chuẩn ($\\sigma$)',
              tex: '\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2 = \\frac{1}{n}\\sum_{i=1}^{n} x_i^2 - \\bar{x}^2, \\qquad \\sigma = \\sqrt{\\sigma^2}',
              desc: 'Slide Bài 2 dùng mẫu số **$n$** (phương sai tổng thể). Dạng vế phải tính tay nhanh hơn.'
            }
          ]
        },
        {
          type: 'formula',
          name: 'Nhóm công thức Tương quan & Kiểm định χ² (Slide 78–96)',
          items: [
            {
              label: 'Công thức 8 — Hệ số tương quan Pearson mẫu ($r_{xy}$)',
              tex: 'r_{xy} = \\frac{\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum_{i=1}^{n}(x_i - \\bar{x})^2}\\;\\sqrt{\\sum_{i=1}^{n}(y_i - \\bar{y})^2}}',
              desc: 'Góc nhìn hình học (Slide 82): đặt $a_i = x_i - \\bar{x},\\; b_i = y_i - \\bar{y}$ thì $r_{xy} = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|} = \\cos\\theta \\in [-1, 1]$.'
            },
            {
              label: 'Công thức 9 — Hệ số tương quan thứ hạng Spearman ($r_s$)',
              tex: 'r_s = \\text{Pearson}\\!\\big(\\text{rank}(x),\\; \\text{rank}(y)\\big)',
              desc: 'Bước 1: xếp hạng $1 \\dots n$ cho từng biến (giá trị bằng nhau lấy **trung bình thứ hạng**). Bước 2: lắp 2 dãy hạng vào **Công thức 8**.'
            },
            {
              label: 'Công thức 10 — Tần số kỳ vọng ($e_{ij}$) trong bảng tương quan $r \\times c$',
              tex: 'e_{ij} = \\frac{n_i \\cdot m_j}{n}',
              desc: 'Trong đó: $n_i$ là tổng hàng $i$, $m_j$ là tổng cột $j$, $n$ là tổng toàn bảng (tính dưới giả thuyết độc lập $H_0$).'
            },
            {
              label: 'Công thức 11 — Thống kê kiểm định $\\chi^2$ & Số bậc tự do ($\\nu$)',
              tex: '\\chi^2 = \\sum_{i=1}^{r}\\sum_{j=1}^{c} \\frac{(n_{ij} - e_{ij})^2}{e_{ij}}, \\qquad \\nu = (r - 1)(c - 1)',
              desc: '$n_{ij}$ là tần số quan sát tại ô $(i, j)$. Nếu $\\chi^2 > \\chi^2_{\\text{tới hạn}}$ $\\Rightarrow$ bác bỏ $H_0$. Mốc tới hạn hay gặp khi $\\nu = 1$: $3.841\\;(\\alpha=0.05)$, $6.635\\;(\\alpha=0.01)$, $10.828\\;(\\alpha=0.001)$.'
            }
          ]
        }
      ]
    },
    {
      id: 'b2-examples',
      title: 'Ví dụ chuẩn lấy trực tiếp từ slide 2. Hieu du lieu.pdf',
      blocks: [
        {
          type: 'example',
          title: 'Ví dụ 1 — Lương của 12 nhân viên (2. Hieu du lieu.pdf · Slide 51, 55–57, 61, 65, 70, 74)',
          problem: 'Cho dãy lương đã sắp xếp ($n = 12$, nghìn USD): $D = \\{30, 36, 47, 50, 52, 52, 56, 60, 62, 70, 110, 215\\}$. Tính Mean, Median, Mode, Midrange, Range, $Q_1, Q_3$, IQR, ngoại lai, Boxplot và $\\sigma$.',
          steps: [
            '**Mean (CT 1)**: $\\bar{x} = \\frac{30+36+\\dots+215}{12} = \\frac{840}{12} = 70$ nghìn USD (bị kéo cao bởi $110, 215$).',
            '**Median (CT 3, $n=12$ chẵn)**: trung bình vị trí thứ $6$ ($52$) và thứ $7$ ($56$) $\\Rightarrow Q_2 = \\frac{52+56}{2} = 54$.',
            '**Mode**: $52$ xuất hiện $2$ lần (cao nhất) $\\Rightarrow \\text{Mode} = 52$ (*unimodal*).',
            '**Midrange (CT 4) & Range (CT 5)**: $\\text{Midrange} = \\frac{30+215}{2} = 122.5$; $\\text{Range} = 215 - 30 = 185$.',
            '**Quartiles & IQR (CT 6)**: nửa dưới $\\{30,36,47,50,52,52\\} \\Rightarrow Q_1 = \\frac{47+50}{2} = 48.5$; nửa trên $\\{56,60,62,70,110,215\\} \\Rightarrow Q_3 = \\frac{62+70}{2} = 66$; $\\text{IQR} = 66 - 48.5 = 17.5$.',
            '**Ngoại lai & Boxplot (CT 6)**: $1.5 \\times \\text{IQR} = 26.25 \\Rightarrow$ khoảng hợp lệ $[48.5 - 26.25,\\; 66 + 26.25] = [22.25,\\; 92.25] \\Rightarrow$ **$110$ và $215$ là ngoại lai**; râu kéo từ **$30$ đến $70$**.',
            '**Phương sai & Độ lệch chuẩn (CT 7)**: $\\sigma^2 = \\frac{1}{12}\\sum(x_i - 70)^2 = 2276.5 \\Rightarrow \\sigma = \\sqrt{2276.5} \\approx 47.71$ nghìn USD.'
          ],
          result: 'Tóm tắt 5 số $\\{30, 48.5, 54, 66, 215\\}$; Ngoại lai $= \\{110, 215\\}$; $\\bar{x}=70,\\; \\sigma \\approx 47.71$.'
        },
        {
          type: 'example',
          title: 'Ví dụ 2 — Thành tích Messi 17 mùa: Mean/Median/Mode, Pearson & Spearman (Slide 51, 55–56, 69, 74, 84, 88)',
          problem: 'Số bàn thắng 17 mùa ($n=17$ lẻ): $D = \\{1, 8, 17, 16, 38, 47, 53, 73, 60, 41, 58, 41, 54, 45, 51, 31, 38\\}$ đi kèm số trận từng mùa $\\{9, 25, 36, 40, 51, 53, 55, 60, 50, 46, 57, 49, 52, 54, 50, 44, 47\\}$.',
          steps: [
            'Sắp tăng số bàn: $\\{1, 8, 16, 17, 31, 38, 38, 41, \\mathbf{41}, 45, 47, 51, 53, 54, 58, 60, 73\\}$.',
            '**Xu hướng trung tâm**: $\\bar{x} = \\frac{672}{17} \\approx 39.53$; vì $n=17$ lẻ lấy vị trí thứ $\\frac{17+1}{2} = 9 \\Rightarrow \\text{Median} = 41$; cả $38$ và $41$ lặp 2 lần $\\Rightarrow \\text{Mode} = \\{38, 41\\}$ (*bimodal*).',
            '**Phân tán**: $\\text{Range} = 73 - 1 = 72$; Tóm tắt 5 số $\\{1,\\; 31,\\; 41,\\; 53,\\; 73\\}$; $\\sigma^2 = 359.43 \\Rightarrow \\sigma \\approx 18.96$ bàn.',
            '**Tương quan Pearson (CT 8, Slide 84)**: lắp 17 cặp `(Số trận, Số bàn)` vào công thức Pearson cho **$r = 0.9021$** (tương quan tuyến tính dương rất mạnh).',
            '**Tương quan Spearman (CT 9, Slide 88)**: xếp hạng $1 \\dots 17$ cho từng cột. Xử lý đồng hạng: hai mùa $38$ bàn ở vị trí $6, 7$ cùng nhận hạng $\\frac{6+7}{2} = 6.5$; hai mùa $41$ bàn ở vị trí $8, 9$ nhận hạng $8.5$; hai mùa $50$ trận ở vị trí $9, 10$ nhận hạng $9.5$. Tính Pearson trên 2 cột hạng cho **$r_s = 0.8692$**.'
          ],
          result: '$\\bar{x}=39.53,\\; \\text{Med}=41,\\; \\text{Mode}=\\{38,41\\},\\; \\sigma=18.96 \\mid \\text{Pearson } r = 0.9021 \\mid \\text{Spearman } r_s = 0.8692$.'
        },
        {
          type: 'example',
          title: 'Ví dụ 3 — Kiểm định χ² (Bác bỏ H₀): Giới tính & Sở thích đọc sách (Slide 94)',
          problem: 'Khảo sát $n = 1.500$ người (mức ý nghĩa $\\alpha = 0.001$): Nam đọc Fiction $= 250$, Non-fiction $= 50$ (tổng $300$); Nữ đọc Fiction $= 200$, Non-fiction $= 1.000$ (tổng $1.200$). Tổng cột: Fiction $= 450$, Non-fiction $= 1.050$.',
          steps: [
            '**Tần số kỳ vọng (CT 10)**: $e_{11}=\\frac{300\\times 450}{1500}=90$; $e_{12}=\\frac{300\\times 1050}{1500}=210$; $e_{21}=\\frac{1200\\times 450}{1500}=360$; $e_{22}=\\frac{1200\\times 1050}{1500}=840$.',
            '**Thống kê $\\chi^2$ (CT 11)**: $\\chi^2 = \\frac{(250-90)^2}{90} + \\frac{(50-210)^2}{210} + \\frac{(200-360)^2}{360} + \\frac{(1000-840)^2}{840} = 284.44 + 121.90 + 71.11 + 30.48 = 507.93$.',
            '**So với giá trị tới hạn**: bậc tự do $\\nu = (2-1)(2-1) = 1$; tại $\\alpha = 0.001$ có $\\chi^2_{\\text{tới hạn}} = 10.828$.',
            'Vì $507.93 > 10.828 \\Rightarrow$ **bác bỏ $H_0$**.'
          ],
          result: 'Giới tính và sở thích đọc sách **có mối liên hệ** có ý nghĩa thống kê.'
        },
        {
          type: 'example',
          title: 'Ví dụ 4 — Bài tập χ² (Không bác bỏ H₀): Bảng 2×2 trên Slide 96',
          problem: 'Cho bảng quan sát ($n = 100$, mức ý nghĩa $\\alpha = 0.05$): Nhóm 1 (Loại A $= 20$, Loại B $= 30$, tổng $50$); Nhóm 2 (Loại A $= 25$, Loại B $= 25$, tổng $50$). Tổng cột: Loại A $= 45$, Loại B $= 55$.',
          steps: [
            '**Tần số kỳ vọng (CT 10)**: cột A có $e_{11} = e_{21} = \\frac{50\\times 45}{100} = 22.5$; cột B có $e_{12} = e_{22} = \\frac{50\\times 55}{100} = 27.5$.',
            '**Thống kê $\\chi^2$ (CT 11)**: $\\chi^2 = \\frac{(20-22.5)^2}{22.5} + \\frac{(30-27.5)^2}{27.5} + \\frac{(25-22.5)^2}{22.5} + \\frac{(25-27.5)^2}{27.5} = 0.278 + 0.227 + 0.278 + 0.227 = 1.010$.',
            '**Kết luận**: $\\nu = (2-1)(2-1) = 1$, tại $\\alpha = 0.05$ có $\\chi^2_{\\text{tới hạn}} = 3.841$. Vì $1.010 < 3.841 \\Rightarrow$ **không bác bỏ $H_0$**.'
          ],
          result: 'Chưa đủ cơ sở kết luận có mối liên hệ giữa Nhóm và Loại sản phẩm.'
        },
        {
          type: 'tip',
          title: 'Bẫy hay gặp khi thi Bài 2',
          items: [
            '`CustomerID` viết bằng số vẫn là **Nominal**; nhiệt độ $^\\circ\\text{C}$ và năm lịch là **Interval** (không có số 0 tuyệt đối).',
            '**Râu Boxplot** dừng ở giá trị thực tế nằm trong ngưỡng hợp lệ, KHÔNG kéo chạm đường $Q_3 + 1.5\\,\\text{IQR}$.',
            '**Bậc tự do $\\chi^2$** là $(r - 1)(c - 1)$, KHÔNG phải $r \\times c$.',
            'Tương quan cao **KHÔNG** chứng minh quan hệ nhân quả.'
          ]
        }
      ]
    }
  ]
});
