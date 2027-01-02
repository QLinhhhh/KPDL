window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-02',
  number: 2,
  shortTitle: 'Hiểu dữ liệu & Công thức',
  title: 'Bài 2: Hiểu dữ liệu — Khái niệm & Công thức',
  sourceFile: '2. Hieu du lieu.pdf',
  summary: 'Trọng tâm thi cuối kỳ (Phần I.1–I.3 & II.2): 5 kiểu thuộc tính, xu hướng trung tâm, độ phân tán, tứ phân vị / IQR / Boxplot, tương quan Pearson, Spearman và kiểm định Chi-bình phương.',
  sections: [
    {
      id: 'attribute-types',
      title: '5 Kiểu thuộc tính dữ liệu',
      blocks: [
        {
          type: 'table',
          caption: 'Phân loại thuộc tính & Thước đo hợp lệ',
          headers: ['Kiểu thuộc tính', 'Đặc trưng phân biệt', 'Ví dụ', 'Thước đo hợp lệ'],
          rows: [
            ['**Nominal** (Định danh)', 'Chỉ là nhãn tên, **không có thứ tự** (dù ghi bằng số).', 'Màu tóc, `CustomerID`', 'Chỉ **Mode**'],
            ['**Binary** (Nhị phân)', '2 giá trị `0/1`. **Đối xứng**: ngang nhau; **Bất đối xứng**: trạng thái hiếm gán `1`.', 'Nam/Nữ; `CovidTest`', 'Mode, tỷ lệ'],
            ['**Ordinal** (Thứ bậc)', 'Có thứ tự nhưng khoảng cách không đều.', '`S, M, L`; điểm `A, B, C`', '**Mode, Median**'],
            ['**Interval** (Khoảng)', 'Đơn vị đều, **không có số 0 tuyệt đối** (không tính tỉ số gấp lần).', 'Nhiệt độ $^\\circ\\text{C}$, năm lịch', 'Mean, Median, Mode'],
            ['**Ratio** (Tỉ lệ)', 'Có **số 0 tuyệt đối** $\\Rightarrow$ so sánh được cả hiệu và tỉ số.', 'Lương, chiều cao, tuổi', 'Mean, Median, Mode']
          ]
        },
        {
          type: 'list',
          title: 'Khái niệm hay hỏi nhanh',
          items: [
            '**Rời rạc (Discrete)** có tập giá trị hữu hạn hoặc **vô hạn đếm được** (không nhất thiết là số nguyên); **Liên tục (Continuous)** lấy giá trị thực trên khoảng.',
            '**Đơn biến / Nhị biến / Đa biến**: 1 cột (Histogram), 2 cột (Scatter / Heatmap), nhiều cột.'
          ]
        }
      ]
    },
    {
      id: 'central-dispersion-boxplot',
      title: 'Xu hướng trung tâm, Độ phân tán, IQR & Boxplot',
      blocks: [
        {
          type: 'formula',
          name: 'Công thức Xu hướng trung tâm & Độ phân tán',
          items: [
            {
              label: 'Mean, Weighted Mean & Midrange (Midrange nhạy ngoại lai nhất)',
              tex: '\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i, \\qquad \\bar{x}_w = \\frac{\\sum_{i=1}^{n} w_i x_i}{\\sum_{i=1}^{n} w_i}, \\qquad \\text{Midrange} = \\frac{\\min + \\max}{2}'
            },
            {
              label: 'Median (trên dãy đã sắp tăng dần $x\'_1 \\le \\dots \\le x\'_n$) & Mode',
              tex: '\\text{Median} = \\begin{cases} x\'_{(n+1)/2} & n \\text{ lẻ} \\\\[4pt] \\dfrac{x\'_{n/2} + x\'_{n/2 + 1}}{2} & n \\text{ chẵn} \\end{cases}',
              desc: '**Mode**: giá trị lặp nhiều nhất (1 mode = *unimodal*, 2 mode = *bimodal*). **Median** bền vững trước ngoại lai.'
            },
            {
              label: 'Range, Quartiles ($Q_1, Q_2, Q_3$), IQR & Ngưỡng ngoại lai Boxplot',
              tex: '\\text{Range} = \\max - \\min, \\qquad \\text{IQR} = Q_3 - Q_1, \\qquad \\text{Hợp lệ: } \\big[Q_1 - 1.5\\,\\text{IQR},\\; Q_3 + 1.5\\,\\text{IQR}\\big]',
              desc: '**Tóm tắt 5 số**: $\\{\\min, Q_1, Q_2, Q_3, \\max\\}$. Phân vị $q$-quantiles dùng $q-1$ điểm cắt (tứ phân vị: 3 điểm; bách phân vị: 99 điểm).'
            },
            {
              label: 'Phương sai & Độ lệch chuẩn (slide dùng mẫu số $n$)',
              tex: '\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2 = \\frac{1}{n}\\sum_{i=1}^{n} x_i^2 - \\bar{x}^2, \\qquad \\sigma = \\sqrt{\\sigma^2}'
            }
          ]
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/skewness-distributions.svg',
          title: 'Độ lệch phân bố (Mean–Median–Mode) & Tương quan tuyến tính',
          caption: 'Đuôi dài bên nào thì **Mean** bị kéo về bên đó: lệch phải $\\Rightarrow \\text{Mode} < \\text{Median} < \\text{Mean}$; lệch trái $\\Rightarrow \\text{Mean} < \\text{Median} < \\text{Mode}$.'
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/boxplot-outliers.gif',
          title: 'Dựng Boxplot & Xác định ngoại lai theo quy tắc 1.5 × IQR',
          caption: 'Râu Boxplot kéo tới **giá trị thực tế lớn nhất/nhỏ nhất nằm trong ngưỡng hợp lệ** (ở đây là $70$), KHÔNG kéo tới đường ngưỡng $92.25$.'
        },
        {
          type: 'example',
          title: 'Tính trọn bộ trên dãy 12 mức lương (đã sắp tăng dần)',
          problem: '$\\{30, 36, 47, 50, 52, 52, 56, 60, 62, 70, 110, 215\\}$ ($n=12$).',
          steps: [
            '$\\bar{x} = \\frac{840}{12} = 70$; $\\text{Mode} = 52$; $\\text{Midrange} = \\frac{30+215}{2} = 122.5$; $\\text{Range} = 185$.',
            '$Q_2 = \\frac{52+56}{2} = 54$; nửa dưới $\\Rightarrow Q_1 = \\frac{47+50}{2} = 48.5$; nửa trên $\\Rightarrow Q_3 = \\frac{62+70}{2} = 66$.',
            '$\\text{IQR} = 66 - 48.5 = 17.5 \\Rightarrow$ ngưỡng hợp lệ $[48.5 - 26.25,\\; 66 + 26.25] = [22.25,\\; 92.25]$.',
            'Ngoại lai: **$110, 215$**; râu Boxplot: **$[30, 70]$**; $\\sigma = \\sqrt{2276.5} \\approx 47.71$.'
          ],
          result: '$Q_1=48.5,\\; Q_2=54,\\; Q_3=66,\\; \\text{IQR}=17.5$; Ngoại lai $= \\{110, 215\\}$; $\\sigma \\approx 47.71$.'
        }
      ]
    },
    {
      id: 'correlation-chisq',
      title: 'Tương quan (Pearson, Spearman) & Kiểm định Chi-bình phương (χ²)',
      blocks: [
        {
          type: 'formula',
          name: 'Công thức Pearson, Spearman & Kiểm định χ²',
          items: [
            {
              label: 'Tương quan tuyến tính Pearson ($r_{xy} \\in [-1, 1]$, nhạy với ngoại lai)',
              tex: 'r_{xy} = \\frac{\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum_{i=1}^{n}(x_i - \\bar{x})^2}\\,\\sqrt{\\sum_{i=1}^{n}(y_i - \\bar{y})^2}}'
            },
            {
              label: 'Tương quan thứ hạng Spearman (chống ngoại lai, bắt quan hệ đơn điệu phi tuyến)',
              tex: 'r_s = \\text{Pearson}\\big(\\text{rank}(x),\\; \\text{rank}(y)\\big)',
              desc: 'Xếp hạng $1 \\dots n$ (đồng hạng lấy trung bình hạng), sau đó áp dụng công thức Pearson cho 2 dãy hạng.'
            },
            {
              label: 'Kiểm định $\\chi^2$ cho 2 biến phân loại (bảng $r \\times c$, tổng mẫu $n$)',
              tex: 'e_{ij} = \\frac{n_i \\cdot m_j}{n}, \\qquad \\chi^2 = \\sum_{i=1}^{r}\\sum_{j=1}^{c} \\frac{(n_{ij} - e_{ij})^2}{e_{ij}}, \\qquad \\nu = (r - 1)(c - 1)',
              desc: 'Nếu $\\chi^2 > \\chi^2_{\\text{tới hạn}}$ $\\Rightarrow$ bác bỏ $H_0$ (2 biến **có liên hệ**). Mốc $\\nu=1$: $3.841\\,(\\alpha=0.05)$, $6.635\\,(0.01)$, $10.828\\,(0.001)$.'
            }
          ]
        },
        {
          type: 'example',
          title: 'Kiểm định χ² trên bảng 2×2 (n = 1.500, α = 0.001)',
          problem: 'Nam: Fiction $=250$, Non-fiction $=50$ (tổng $300$). Nữ: Fiction $=200$, Non-fiction $=1000$ (tổng $1200$). Tổng cột: $450$ và $1050$.',
          steps: [
            'Kỳ vọng: $e_{11}=\\frac{300\\times 450}{1500}=90,\\; e_{12}=360,\\; e_{21}=210,\\; e_{22}=840$.',
            '$\\chi^2 = \\frac{(250-90)^2}{90} + \\frac{(50-210)^2}{210} + \\frac{(200-360)^2}{360} + \\frac{(1000-840)^2}{840} = 507.93$.',
            'Bậc tự do $\\nu = (2-1)(2-1) = 1 \\Rightarrow \\chi^2_{\\text{tới hạn}}(0.001) = 10.828 < 507.93$.'
          ],
          result: 'Bác bỏ $H_0$: hai biến **có mối liên hệ**.'
        },
        {
          type: 'tip',
          title: 'Bẫy hay gặp Bài 2',
          items: [
            '**Nhân quả $\\Rightarrow$ tương quan, nhưng tương quan KHÔNG suy ra nhân quả** (có thể do biến thứ ba).',
            '`CustomerID` bằng số vẫn là **Nominal**; nhiệt độ $^\\circ\\text{C}$ và năm lịch là **Interval**.',
            'Bậc tự do $\\chi^2$ là $(r-1)(c-1)$, KHÔNG phải $r \\times c$.'
          ]
        }
      ]
    }
  ]
});
