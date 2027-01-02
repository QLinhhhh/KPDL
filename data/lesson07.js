window.KPDL_LESSONS = window.KPDL_LESSONS || [];
window.KPDL_LESSONS.push({
  id: 'bai-07',
  number: 7,
  shortTitle: 'Cây quyết định (Gini & Entropy)',
  title: 'Bài 7: Cây quyết định — Khái niệm, Công thức & Ví dụ trong slide',
  sourceFile: '6. Phan lop - Doc them (2).pdf',
  summary: 'Đề cương thi cuối kỳ — Phần I (Cây quyết định: Gini, information gain & entropy) & Phần II (Phân lớp: thuật toán Hunt, điều kiện chia, ưu/nhược điểm).',
  sections: [
    {
      id: 'b7-concepts',
      title: 'Các khái niệm PHẢI NHỚ (theo 6. Phan lop - Doc them (2).pdf)',
      blocks: [
        {
          type: 'table',
          caption: '7 khái niệm & quy tắc cốt lõi của Cây quyết định (Slide 5–48)',
          headers: ['Khái niệm', 'Hiểu rõ bản chất & Lưu ý khi thi'],
          rows: [
            ['**Cấu trúc cây & Biên phân tách**', 'Gồm **nút gốc** (không cung vào), **nút trong** (kiểm tra 1 thuộc tính), **nút lá** (nhãn lớp). Biên phân tách luôn **song song với trục tọa độ**; cây giải 1 tập huấn luyện **không duy nhất**.'],
            ['**Thuật toán Hunt**', 'Cơ sở cho ID3, C4.5, CART: nếu mọi mẫu tại nút $t$ cùng 1 lớp $\\Rightarrow$ nút lá; ngược lại chọn thuộc tính chia tốt nhất tách thành các tập con và gọi đệ quy.'],
            ['**Điều kiện dừng chia nút**', 'Dừng khi: (1) mọi mẫu cùng 1 lớp; (2) mọi mẫu có thuộc tính giống hệt nhau; (3) số mẫu dưới ngưỡng; (4) chia tiếp không cải thiện độ thuần.'],
            ['**Quy tắc chia 4 kiểu thuộc tính**', '**Binary/Nominal**: chia nhiều nhánh (mỗi giá trị 1 nhánh) hoặc nhị phân (2 tập con bất kỳ). **Ordinal** chia nhị phân **BẮT BUỘC GIỮ THỨ TỰ** (`{S,M}` vs `{L,XL}` đúng; `{S,L}` vs `{M,XL}` **SAI**!). **Continuous**: rời rạc hóa hoặc so ngưỡng $A \\le v$ và $A > v$.'],
            ['**Độ bất thuần (Impurity)**', 'Đo độ "lộn xộn" của các lớp trong nút: nút thuần khiết $100\\%$ có độ bất thuần $= 0$; nút trộn đều các lớp có độ bất thuần **lớn nhất**.'],
            ['**Thiên vị thuộc tính nhiều nhánh**', 'Gini và Information Gain thích chia theo cột có quá nhiều giá trị (VD `Customer ID` tạo mỗi mẫu 1 lá $\\Rightarrow \\text{Entropy}=0$ nhưng vô nghĩa). **Gain Ratio (C4.5)** chia cho $\\text{SplitInfo}$ để phạt.'],
            ['**Ưu / Nhược điểm cây quyết định**', '**Ưu**: dễ diễn giải (whitebox), dự đoán nhanh, chống nhiễu và xử lý tốt thuộc tính dư thừa. **Nhược**: tham lam từng thuộc tính nên dễ bỏ lỡ **thuộc tính tương tác**, dễ **overfitting** nếu cây quá sâu.']
          ]
        },
        {
          type: 'figure',
          kind: 'gif',
          src: 'assets/gifs/decision-tree-split.gif',
          title: 'Mô phỏng Cây quyết định cắt không gian song song trục tọa độ',
          caption: 'Mỗi nút chia ứng với 1 đường cắt dọc hoặc ngang tách vùng dữ liệu thuần khiết.'
        },
        {
          type: 'figure',
          kind: 'img',
          src: 'assets/img/impurity-curves.svg',
          title: 'So sánh Entropy, Gini Index & Error cho bài toán 2 lớp (Slide 30–40)',
          caption: 'Tại điểm trộn đều $p = 0.5$: **Entropy $= 1.0$**, **Gini $= 0.5$**, **Error $= 0.5$**. Luôn có $\\text{Error} \\le \\text{Gini} \\le \\text{Entropy}$.'
        }
      ]
    },
    {
      id: 'b7-formulas',
      title: '7 Công thức RÕ RÀNG cần thuộc (tách riêng từng công thức)',
      blocks: [
        {
          type: 'formula',
          name: 'Công thức Độ bất thuần & Chọn thuộc tính chia (Slide 30–42)',
          items: [
            {
              label: 'Công thức 1 — Gini Index tại nút $t$',
              tex: '\\text{Gini}(t) = 1 - \\sum_{i=0}^{c-1} \\big[p_i(t)\\big]^2',
              desc: '$p_i(t)$: tỷ lệ mẫu thuộc lớp $i$ tại nút $t$; $c$: số lớp. Bài toán 2 lớp: $\\text{Gini}(p) = 2p(1-p)$, cực đại $= 0.5$ tại $p=0.5$.'
            },
            {
              label: 'Công thức 2 — $\\text{GINI}_{\\text{split}}$ cho phép chia (**thuật toán CART**)',
              tex: '\\text{GINI}_{\\text{split}} = \\sum_{i=1}^{k} \\frac{n_i}{n}\\,\\text{Gini}(i)',
              desc: '$n$: tổng số mẫu ở nút cha; $n_i$: số mẫu ở nhánh con thứ $i$. **Chọn thuộc tính có $\\text{GINI}_{\\text{split}}$ NHỎ NHẤT**.'
            },
            {
              label: 'Công thức 3 — Entropy tại nút $t$',
              tex: '\\text{Entropy}(t) = -\\sum_{i=0}^{c-1} p_i(t)\\,\\log_2 p_i(t)',
              desc: 'Quy ước $0 \\log_2 0 = 0$. Bài toán 2 lớp: cực đại $= 1.0$ tại $p=0.5$ (với $c$ lớp: cực đại $= \\log_2 c$).'
            },
            {
              label: 'Công thức 4 — Information Gain (**thuật toán ID3**)',
              tex: '\\text{Gain}_{\\text{split}} = \\text{Entropy}(p) - \\sum_{i=1}^{k} \\frac{n_i}{n}\\,\\text{Entropy}(i)',
              desc: 'Đo mức **giảm Entropy** sau khi chia nút cha $p$ thành $k$ nhánh con. **Chọn thuộc tính có $\\text{Gain}_{\\text{split}}$ LỚN NHẤT**.'
            },
            {
              label: 'Công thức 5 — SplitInfo (độ phân mảnh của phép chia)',
              tex: '\\text{SplitInfo} = -\\sum_{i=1}^{k} \\frac{n_i}{n}\\,\\log_2\\!\\left(\\frac{n_i}{n}\\right)',
              desc: '**Chỉ phụ thuộc tỷ lệ kích thước nhánh $n_i / n$**, không phụ thuộc nhãn lớp. Càng chia nhiều nhánh nhỏ thì $\\text{SplitInfo}$ càng lớn.'
            },
            {
              label: 'Công thức 6 — Gain Ratio (**thuật toán C4.5**)',
              tex: '\\text{GainRatio} = \\frac{\\text{Gain}_{\\text{split}}}{\\text{SplitInfo}}',
              desc: '**Chọn thuộc tính có $\\text{GainRatio}$ LỚN NHẤT** (khắc phục lỗi thiên vị thuộc tính nhiều nhánh).'
            },
            {
              label: 'Công thức 7 — Classification Error (Tỷ lệ lỗi tại nút $t$)',
              tex: '\\text{Error}(t) = 1 - \\max_{i} p_i(t)',
              desc: 'Cực đại $= 1 - \\frac{1}{c}$ ($0.5$ với bài toán 2 lớp).'
            }
          ]
        }
      ]
    },
    {
      id: 'b7-examples',
      title: 'Ví dụ chuẩn lấy trực tiếp từ slide Bài 6 & Bài 7',
      blocks: [
        {
          type: 'example',
          title: 'Ví dụ 1 — Tính Gini, Entropy, GINI_split, IG & Gain Ratio (6. Phan lop - Doc them (2).pdf · Slide 34, 36, 39)',
          problem: '(a) Tính Gini và Entropy cho 3 nút 6 mẫu $(C_1, C_2)$: $(0,6),\\; (1,5),\\; (2,4)$.\n(b) Nút cha $P = (7, 5)$ ($n=12$) chia nhị phân thành $N_1 = (5, 1)$ ($n_1=6$) và $N_2 = (2, 4)$ ($n_2=6$). Tính $\\text{GINI}_{\\text{split}}$, Information Gain và Gain Ratio.',
          steps: [
            '(a) Nút $(0,6)$: $\\text{Gini} = 1 - 0^2 - 1^2 = 0$; $\\text{Entropy} = 0$.',
            '(a) Nút $(1,5)$: $\\text{Gini} = 1 - (\\frac{1}{6})^2 - (\\frac{5}{6})^2 = \\frac{10}{36} \\approx 0.278$; $\\text{Entropy} = -\\frac{1}{6}\\log_2\\frac{1}{6} - \\frac{5}{6}\\log_2\\frac{5}{6} \\approx 0.650$.',
            '(a) Nút $(2,4)$: $\\text{Gini} = 1 - (\\frac{2}{6})^2 - (\\frac{4}{6})^2 = \\frac{16}{36} \\approx 0.444$; $\\text{Entropy} = -\\frac{2}{6}\\log_2\\frac{2}{6} - \\frac{4}{6}\\log_2\\frac{4}{6} \\approx 0.918$.',
            '(b) **$\\text{GINI}_{\\text{split}}$ (CT 2)**: $\\frac{6}{12}(0.278) + \\frac{6}{12}(0.444) = \\frac{13}{36} \\approx 0.361$.',
            '(b) **Information Gain (CT 4)**: $\\text{Entropy}(P) = -\\frac{7}{12}\\log_2\\frac{7}{12} - \\frac{5}{12}\\log_2\\frac{5}{12} \\approx 0.980 \\Rightarrow \\text{Gain}_{\\text{split}} = 0.980 - (\\frac{6}{12}\\cdot 0.650 + \\frac{6}{12}\\cdot 0.918) = 0.196$.',
            '(b) **Gain Ratio (CT 5–6)**: $\\text{SplitInfo} = -\\frac{6}{12}\\log_2\\frac{6}{12} - \\frac{6}{12}\\log_2\\frac{6}{12} = 1.0 \\Rightarrow \\text{GainRatio} = \\frac{0.196}{1.0} = 0.196$.'
          ],
          result: '$\\text{GINI}_{\\text{split}} \\approx 0.361 \\mid \\text{Gain}_{\\text{split}} \\approx 0.196 \\mid \\text{GainRatio} \\approx 0.196$.'
        },
        {
          type: 'example',
          title: 'Ví dụ 2 — Chọn nút gốc bài toán Cheat bằng GINI_split (7. Phan lop (2).pdf · Slide 37–38)',
          problem: 'Cho $10$ bản ghi ($3$ `Cheat = Yes`, $7$ `Don\'t cheat = No`). So sánh $\\text{GINI}_{\\text{split}}$ của `Refund`, `Marital Status` (`Married` vs. `Single & Divorced`) và `Taxable Income` (`<80K` vs. `≥80K`).',
          steps: [
            '**`Refund`**: nhánh `Yes` có $(0Y, 3N) \\Rightarrow \\text{Gini}=0$; nhánh `No` có $(3Y, 4N) \\Rightarrow \\text{Gini} = 1 - (\\frac{3}{7})^2 - (\\frac{4}{7})^2 = \\frac{24}{49} \\Rightarrow \\text{GINI}_{\\text{split}} = \\frac{3}{10}(0) + \\frac{7}{10}(\\frac{24}{49}) = \\frac{24}{70} \\approx 0.343$.',
            '**`Marital Status`**: nhánh `Married` có $(0Y, 4N) \\Rightarrow \\text{Gini}=0$; nhánh `Single & Divorced` có $(3Y, 3N) \\Rightarrow \\text{Gini}=0.5 \\Rightarrow \\text{GINI}_{\\text{split}} = \\frac{4}{10}(0) + \\frac{6}{10}(0.5) = 0.300$.',
            '**`Taxable Income`**: nhánh `<80K` có $(0Y, 3N) \\Rightarrow 0$; nhánh `≥80K` có $(3Y, 4N) \\Rightarrow \\frac{24}{49} \\Rightarrow \\text{GINI}_{\\text{split}} = \\frac{24}{70} \\approx 0.343$.'
          ],
          result: 'Chọn **`Marital Status`** làm nút gốc vì có $\\text{GINI}_{\\text{split}} = 0.300$ **nhỏ nhất**.'
        },
        {
          type: 'tip',
          title: 'Bẫy hay gặp khi thi Bài 7',
          items: [
            '**Đúng cặp thuật toán & chiều tối ưu**: `CART ↔ Gini` (chọn **min**); `ID3 ↔ Information Gain` (chọn **max**); `C4.5 ↔ Gain Ratio` (chọn **max**).',
            '**Cực đại 2 lớp ($p = 0.5$)**: $\\text{Entropy} = 1.0$, nhưng **$\\text{Gini} = 0.5$** và **$\\text{Error} = 0.5$**.',
            '**Ordinal khi chia nhị phân**: bắt buộc giữ thứ tự liên tiếp; gom `{Small, Large}` là **SAI**.'
          ]
        }
      ]
    }
  ]
});
