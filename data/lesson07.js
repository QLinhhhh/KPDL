window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-07',
  number: 7,
  shortTitle: 'Cây quyết định (Gini & Entropy)',
  title: 'Bài 7: Cây quyết định (Gini, Entropy, Information Gain)',
  sourceFile: '6. Phan lop - Doc them (2).pdf',
  summary: 'Trọng tâm thi cuối kỳ (Phần I.8 & II.4): thuật toán Hunt, điều kiện chia 4 kiểu thuộc tính, và 4 công thức bất thuần (Gini, Entropy/Information Gain, Gain Ratio, Error).',
  sections: [
    {
      id: 'dt-mechanism',
      title: 'Cơ chế Cây quyết định, Thuật toán Hunt & Điều kiện chia',
      blocks: [
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/decision-tree-split.gif',
          title: 'Biên phân lớp song song trục tọa độ của Cây quyết định',
          caption: 'Mỗi nút chia chỉ xét **1 thuộc tính** $\\Rightarrow$ chia không gian thành các hình chữ nhật rời nhau; cây giải bài toán **không duy nhất**.'
        },
        {
          type: 'list',
          title: 'Thuật toán Hunt (nền cho ID3, C4.5, CART) & Điều kiện dừng',
          items: [
            'Tại nút $t$ chứa tập $D_t$: nếu mọi mẫu cùng lớp $y_t$ $\\Rightarrow$ tạo **nút lá** nhãn $y_t$; ngược lại chọn thuộc tính chia tốt nhất tách $D_t$ rồi đệ quy.',
            '**Điều kiện dừng**: mọi mẫu cùng lớp; hoặc thuộc tính giống hệt nhau; hoặc số mẫu dưới ngưỡng; hoặc chia tiếp không cải thiện độ thuần.'
          ]
        },
        {
          type: 'table',
          caption: 'Quy tắc đặt điều kiện chia cho 4 kiểu thuộc tính',
          headers: ['Kiểu thuộc tính', 'Chia nhiều nhánh (Multi-way)', 'Chia nhị phân (Binary split)'],
          rows: [
            ['**Binary / Nominal**', 'Mỗi giá trị 1 nhánh.', 'Gom thành 2 tập con bất kỳ.'],
            ['**Ordinal**', 'Mỗi bậc 1 nhánh.', 'Gom 2 tập con nhưng **BẮT BUỘC GIỮ THỨ TỰ** (`{S, M}` vs. `{L, XL}` hợp lệ; `{S, L}` vs. `{M, XL}` **SAI**).'],
            ['**Continuous**', 'Rời rạc hóa thành nhiều khoảng.', 'So ngưỡng $A < v$ và $A \\ge v$ trên các điểm cắt $v$.']
          ]
        }
      ]
    },
    {
      id: 'dt-impurity',
      title: 'Công thức Gini, Entropy, Information Gain & Gain Ratio',
      blocks: [
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/impurity-curves.svg',
          title: 'So sánh Entropy, Gini & Error (2 lớp — đỉnh tại p = 0.5)',
          caption: 'Tại $p = 0.5$: **Entropy $= 1.0$**, còn **Gini $= 0.5$** và **Error $= 0.5$**. Luôn có $\\text{Error} \\le \\text{Gini} \\le \\text{Entropy}$.'
        },
        {
          type: 'formula',
          name: '4 công thức Độ bất thuần & Tiêu chí chọn thuộc tính chia',
          items: [
            {
              label: '1. Gini Index & $\\text{GINI}_{\\text{split}}$ (**CART** — chọn $\\text{GINI}_{\\text{split}}$ **NHỎ NHẤT**)',
              tex: '\\text{Gini}(t) = 1 - \\sum_{i=0}^{c-1} \\big[p_i(t)\\big]^2, \\qquad \\text{GINI}_{\\text{split}} = \\sum_{i=1}^{k} \\frac{n_i}{n}\\,\\text{Gini}(i)'
            },
            {
              label: '2. Entropy & Information Gain (**ID3** — chọn $\\text{Gain}_{\\text{split}}$ **LỚN NHẤT**, quy ước $0\\log_2 0 = 0$)',
              tex: '\\text{Entropy}(t) = -\\sum_{i=0}^{c-1} p_i(t)\\,\\log_2 p_i(t), \\qquad \\text{Gain}_{\\text{split}} = \\text{Entropy}(p) - \\sum_{i=1}^{k}\\frac{n_i}{n}\\,\\text{Entropy}(i)'
            },
            {
              label: '3. SplitInfo & Gain Ratio (**C4.5** — chống thiên vị thuộc tính nhiều nhánh như `Customer ID`)',
              tex: '\\text{SplitInfo} = -\\sum_{i=1}^{k} \\frac{n_i}{n}\\,\\log_2\\!\\left(\\frac{n_i}{n}\\right), \\qquad \\text{GainRatio} = \\frac{\\text{Gain}_{\\text{split}}}{\\text{SplitInfo}}'
            },
            {
              label: '4. Classification Error',
              tex: '\\text{Error}(t) = 1 - \\max_i p_i(t)'
            }
          ]
        },
        {
          type: 'example',
          title: 'Tính trọn bộ Gini, GINI_split, Entropy, IG & Gain Ratio trên nút 12 mẫu',
          problem: 'Nút cha $P=(7, 5)$ ($n=12$) chia thành 2 nhánh con $N_1=(5, 1)$ ($n_1=6$) và $N_2=(2, 4)$ ($n_2=6$).',
          steps: [
            '**Gini**: $\\text{Gini}(N_1) = 1 - (\\frac{5}{6})^2 - (\\frac{1}{6})^2 = \\frac{10}{36} \\approx 0.278$; $\\text{Gini}(N_2) = 1 - (\\frac{2}{6})^2 - (\\frac{4}{6})^2 = \\frac{16}{36} \\approx 0.444 \\Rightarrow \\text{GINI}_{\\text{split}} = \\frac{6}{12}(0.278) + \\frac{6}{12}(0.444) = \\frac{13}{36} \\approx 0.361$.',
            '**Entropy & IG**: $\\text{Entropy}(P) = -\\frac{7}{12}\\log_2\\frac{7}{12} - \\frac{5}{12}\\log_2\\frac{5}{12} \\approx 0.980$; $\\text{Entropy}(N_1) \\approx 0.650$; $\\text{Entropy}(N_2) \\approx 0.918 \\Rightarrow \\text{Gain}_{\\text{split}} = 0.980 - (\\frac{1}{2}\\cdot 0.650 + \\frac{1}{2}\\cdot 0.918) = 0.196$.',
            '**Gain Ratio**: $\\text{SplitInfo} = -\\frac{6}{12}\\log_2\\frac{6}{12} - \\frac{6}{12}\\log_2\\frac{6}{12} = 1.0 \\Rightarrow \\text{GainRatio} = \\frac{0.196}{1.0} = 0.196$.'
          ],
          result: '$\\text{GINI}_{\\text{split}} \\approx 0.361 \\mid \\text{IG} \\approx 0.196 \\mid \\text{GainRatio} \\approx 0.196$.'
        }
      ]
    },
    {
      id: 'dt-tips',
      title: 'Ưu/Nhược điểm & Bẫy hay gặp Bài 7',
      blocks: [
        {
          type: 'tip',
          title: 'Điểm chốt nhớ nhanh Bài 7',
          items: [
            '**Cặp thuật toán**: `CART ↔ Gini` (chọn **min**); `ID3 ↔ Information Gain` (chọn **max**); `C4.5 ↔ Gain Ratio` (chọn **max**).',
            '**Thiên vị nhiều nhánh**: Gini và IG ưu tiên cột quá nhiều giá trị (như `ID`); **Gain Ratio** chia cho $\\text{SplitInfo}$ để phạt.',
            '**Ưu điểm**: dễ diễn giải (whitebox), dự đoán nhanh, xử lý tốt thuộc tính dư thừa/không liên quan. **Nhược điểm**: biên song song trục, dễ bỏ lỡ **thuộc tính tương tác**.'
          ]
        }
      ]
    }
  ]
});
