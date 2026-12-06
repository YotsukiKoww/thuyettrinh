export interface SeriesNode {
  sym: string;
  pair: string;
  e: number;
  note: string;
  role: string;
  special?: boolean;
}

export const SERIES: SeriesNode[] = [
  { sym: "Li", pair: "Li⁺/Li", e: -3.04, note: "Kim loại kiềm, tính khử cực mạnh, phản ứng dữ dội với nước.", role: "Cực âm của pin lithium — nhẹ, điện áp cao." },
  { sym: "K", pair: "K⁺/K", e: -2.93, note: "Kim loại kiềm, tính khử rất mạnh.", role: "Quá hoạt động nên không dùng làm pin." },
  { sym: "Ca", pair: "Ca²⁺/Ca", e: -2.87, note: "Kim loại kiềm thổ, bị oxi hóa rất nhanh trong không khí ẩm.", role: "Không dùng làm cực pin." },
  { sym: "Na", pair: "Na⁺/Na", e: -2.71, note: "Kim loại kiềm mềm, phải ngâm trong dầu hỏa.", role: "Pin natri–lưu huỳnh (nhiệt độ cao)." },
  { sym: "Mg", pair: "Mg²⁺/Mg", e: -2.37, note: "Kim loại nhẹ, tính khử mạnh.", role: "Pin magnesium dùng trong thiết bị quân sự." },
  { sym: "Al", pair: "Al³⁺/Al", e: -1.66, note: "Có lớp oxit mỏng bảo vệ bên ngoài.", role: "Pin nhôm–không khí (đang nghiên cứu)." },
  { sym: "Zn", pair: "Zn²⁺/Zn", e: -0.76, note: "Tính khử khá mạnh, rẻ, dễ tạo hình, bền vừa đủ trong hồ điện li.", role: "CỰC ÂM của pin khô và pin kiềm." },
  { sym: "Fe", pair: "Fe²⁺/Fe", e: -0.44, note: "Kim loại phổ biến, dễ bị ăn mòn điện hóa.", role: "Dùng làm vỏ thép của pin kiềm." },
  { sym: "Ni", pair: "Ni²⁺/Ni", e: -0.25, note: "Bền với không khí, chống ăn mòn tốt.", role: "Điện cực trong ắc quy Ni–Cd, Ni–MH." },
  { sym: "Sn", pair: "Sn²⁺/Sn", e: -0.14, note: "Kim loại mềm, dễ uốn.", role: "Dùng mạ, hàn mạch điện." },
  { sym: "Pb", pair: "Pb²⁺/Pb", e: -0.13, note: "Nặng, mềm, bền với H₂SO₄.", role: "CỰC ÂM của ắc quy chì." },
  { sym: "H₂", pair: "2H⁺/H₂", e: 0, note: "Điện cực hydrogen chuẩn (SHE) — mốc quy ước E° = 0,00 V.", role: "Mốc so sánh cho mọi thế điện cực." },
  { sym: "Cu", pair: "Cu²⁺/Cu", e: 0.34, note: "Kim loại đỏ nâu, dẫn điện tốt.", role: "CỰC DƯƠNG của pin Daniell." },
  {
    sym: "MnO₂",
    pair: "MnO₂/Mn₂O₃",
    e: 0.74,
    note: "Chất oxi hóa trong pin khô. Giá trị gần đúng trong môi trường NH₄⁺ của hồ điện li.",
    role: "CỰC DƯƠNG của pin khô Leclanché.",
    special: true,
  },
  { sym: "Ag", pair: "Ag⁺/Ag", e: 0.8, note: "Ion Ag⁺ có tính oxi hóa khá mạnh.", role: "Pin bạc–oxit cỡ nút áo cho đồng hồ." },
  { sym: "Hg", pair: "Hg²⁺/Hg", e: 0.85, note: "Kim loại lỏng duy nhất ở nhiệt độ thường.", role: "Pin thủy ngân cũ — nay bị cấm vì độc." },
  { sym: "Pt", pair: "Pt²⁺/Pt", e: 1.2, note: "Kim loại quý, rất trơ về hóa học.", role: "Xúc tác trong pin nhiên liệu." },
  { sym: "Au", pair: "Au³⁺/Au", e: 1.5, note: "Ion Au³⁺ có tính oxi hóa rất mạnh.", role: "Quá đắt và trơ nên không làm pin." },
];

export const idxOf = (sym: string) => SERIES.findIndex((n) => n.sym === sym);

export const fmtE = (e: number) =>
  (e < 0 ? "−" : e > 0 ? "+" : "") + Math.abs(e).toFixed(2).replace(".", ",");

export const fmtV = (v: number) => v.toFixed(2).replace(".", ",");

/* ------------------------------------------------------------------ */

export const DEVICES = [
  { name: "Điều khiển TV", need: "2 pin AAA", kind: "Kẽm–cacbon hoặc kiềm" },
  { name: "Đồng hồ treo tường", need: "1 pin AA", kind: "Kẽm–cacbon (dòng nhỏ)" },
  { name: "Đèn pin", need: "2–3 pin AA/D", kind: "Pin kiềm cho sáng lâu" },
  { name: "Đồ chơi điện", need: "2–4 pin AA", kind: "Pin kiềm (cần dòng lớn)" },
  { name: "Chuột không dây", need: "1 pin AA", kind: "Pin kiềm" },
  { name: "Radio mini", need: "2 pin C/AA", kind: "Kẽm–cacbon" },
];

/* ------------------------------------------------------------------ */

export const TIMELINE = [
  {
    year: "1800",
    who: "Alessandro Volta",
    title: "Pin Volta",
    text: "Chồng đĩa Zn – Cu xen giấy tẩm nước muối: nguồn điện hóa học đầu tiên. Nhưng chất điện li là chất lỏng, nhanh cạn và dễ đổ.",
    electrodes: "Zn | Cu",
    electrolyte: "Nước muối (lỏng)",
  },
  {
    year: "1836",
    who: "John Daniell",
    title: "Pin Daniell",
    text: "Zn | ZnSO₄ ‖ CuSO₄ | Cu với cầu muối. Sức điện động 1,10 V ổn định — chính là “pin Galvani” mẫu trong sách giáo khoa.",
    electrodes: "Zn | Cu",
    electrolyte: "ZnSO₄, CuSO₄ (lỏng)",
  },
  {
    year: "1866",
    who: "Georges Leclanché",
    title: "Pin Leclanché",
    text: "Cực âm Zn, cực dương là than chì bọc MnO₂, điện li NH₄Cl. Rẻ và cho ≈ 1,5 V — nhưng vẫn là pin “ướt”, dung dịch lỏng.",
    electrodes: "Zn | C, MnO₂",
    electrolyte: "NH₄Cl (dung dịch lỏng)",
  },
  {
    year: "1886",
    who: "Carl Gassner",
    title: "Pin khô ra đời",
    text: "Trộn NH₄Cl với thạch cao thành hồ đặc và dùng chính vỏ kẽm làm cực âm. Pin không còn đổ, mang đi đâu cũng được — pin KHÔ thực sự ra đời.",
    electrodes: "Zn | C, MnO₂",
    electrolyte: "NH₄Cl, ZnCl₂ (hồ đặc)",
    star: true,
  },
  {
    year: "1950s",
    who: "Lewis Urry",
    title: "Pin kiềm",
    text: "Thay NH₄Cl bằng KOH đặc và dùng bột kẽm: dòng điện lớn hơn, tuổi thọ gấp nhiều lần pin kẽm–cacbon.",
    electrodes: "Zn bột | MnO₂",
    electrolyte: "KOH (hồ đặc)",
  },
  {
    year: "1991",
    who: "Sony",
    title: "Pin Li-ion",
    text: "Pin sạc lại được với năng lượng riêng lớn — nền tảng của điện thoại, laptop, xe điện hiện nay.",
    electrodes: "Than chì | LiCoO₂",
    electrolyte: "Muối Li (hữu cơ)",
  },
];

/* ------------------------------------------------------------------ */

export const DRYCELL_PARTS = [
  {
    id: "zinc",
    num: 1,
    label: "Vỏ kẽm",
    short: "Vỏ kẽm",
    tag: "CỰC ÂM (−) · ANODE",
    color: "#c6ccd4",
    desc: "Vừa là vỏ chứa hóa chất, vừa là điện cực. Kẽm mất electron (bị oxi hóa) và tan dần vào hồ điện li — vì vậy pin dùng lâu thì vỏ kẽm mỏng đi và có thể thủng.",
    eq: "Zn → Zn²⁺ + 2e⁻   (oxi hóa)",
    why: "E°(Zn²⁺/Zn) = −0,76 V — rất âm, nghĩa là kẽm rất dễ nhường electron. Lại rẻ và dễ dập thành vỏ.",
  },
  {
    id: "paste",
    num: 2,
    label: "Hồ điện li NH₄Cl + ZnCl₂",
    short: "Hồ điện li",
    tag: "CHẤT ĐIỆN LI · DẪN ION",
    color: "#e7dfc9",
    desc: "NH₄Cl, ZnCl₂ trộn với hồ tinh bột thành khối đặc. Ion NH₄⁺, Cl⁻, Zn²⁺ di chuyển trong hồ để khép kín mạch điện bên trong pin. “Khô” chính là ở lớp này.",
    eq: null,
    why: "Cung cấp NH₄⁺ cho phản ứng khử ở cực dương, đồng thời cho ion chuyển động để cân bằng điện tích.",
  },
  {
    id: "mno2",
    num: 3,
    label: "Hỗn hợp MnO₂ + bột than",
    short: "MnO₂ + than",
    tag: "CỰC DƯƠNG (+) · CATHODE",
    color: "#a07a52",
    desc: "MnO₂ là chất oxi hóa: nhận electron từ mạch ngoài và bị khử thành Mn₂O₃. Bột than được trộn vào để tăng độ dẫn điện của hỗn hợp.",
    eq: "2MnO₂ + 2NH₄⁺ + 2e⁻ → Mn₂O₃ + 2NH₃ + H₂O   (khử)",
    why: "Cặp MnO₂/Mn₂O₃ có thế điện cực lớn (≈ +0,74 V) — nghĩa là MnO₂ nhận electron rất “ham”.",
  },
  {
    id: "rod",
    num: 4,
    label: "Cọc than chì",
    short: "Cọc than chì",
    tag: "DẪN ĐIỆN · CỰC (+)",
    color: "#8b8f98",
    desc: "Than chì là chất dẫn điện trơ: chỉ truyền electron từ mạch ngoài vào hỗn hợp MnO₂, bản thân không tham gia phản ứng. Cọc xốp còn hút bớt khí sinh ra.",
    eq: null,
    why: "Không bị oxi hóa – khử nên thế điện cực của cực dương do MnO₂ quyết định, không phải do than chì.",
  },
  {
    id: "cap",
    num: 5,
    label: "Nắp kim loại + vòng cách điện",
    short: "Nắp + cách điện",
    tag: "BẢO VỆ · CỰC (+) RA NGOÀI",
    color: "#d9a441",
    desc: "Nắp đồng thau là đầu (+) của pin. Vòng cách điện ngăn đầu (+) chạm vào vỏ kẽm (−) gây đoản mạch, đồng thời giữ kín không cho hồ điện li khô đi.",
    eq: null,
    why: "Hai đầu (+) và (−) chỉ nối với nhau qua mạch ngoài — nên electron buộc phải đi qua thiết bị (bóng đèn, đồng hồ…).",
  },
];

/* ------------------------------------------------------------------ */

export const PIN_TYPES = [
  {
    id: "zc",
    name: "Pin kẽm – cacbon",
    alias: "Pin khô Leclanché",
    v: "1,5 V",
    shape: "cyl" as const,
    color: "#3f3f46",
    band: "#8b8f98",
    anode: "Zn (vỏ kẽm)",
    cathode: "Cọc than + MnO₂",
    electrolyte: "Hồ NH₄Cl + ZnCl₂ (axit nhẹ)",
    eq: "Zn + 2MnO₂ + 2NH₄⁺ → Zn²⁺ + Mn₂O₃ + 2NH₃ + H₂O",
    stats: { "Điện áp": 3, "Tuổi thọ": 1, "Dòng tải": 1, "Giá rẻ": 5 },
    uses: ["Đồng hồ treo tường", "Điều khiển TV", "Radio"],
  },
  {
    id: "alk",
    name: "Pin kiềm",
    alias: "Alkaline",
    v: "1,5 V",
    shape: "cyl" as const,
    color: "#1c1c1e",
    band: "#ffd60a",
    anode: "Bột Zn (ở tâm)",
    cathode: "MnO₂ (sát vỏ thép)",
    electrolyte: "Hồ KOH đặc (môi trường kiềm)",
    eq: "Zn + 2MnO₂ → ZnO + Mn₂O₃",
    stats: { "Điện áp": 3, "Tuổi thọ": 4, "Dòng tải": 4, "Giá rẻ": 3 },
    uses: ["Đồ chơi", "Máy ảnh", "Chuột không dây"],
  },
  {
    id: "ag",
    name: "Pin bạc – oxit",
    alias: "Pin nút áo",
    v: "1,55 V",
    shape: "coin" as const,
    color: "#d7d9e0",
    band: "#f43f5e",
    anode: "Zn",
    cathode: "Ag₂O",
    electrolyte: "KOH hoặc NaOH",
    eq: "Zn + Ag₂O → ZnO + 2Ag",
    stats: { "Điện áp": 3, "Tuổi thọ": 4, "Dòng tải": 2, "Giá rẻ": 1 },
    uses: ["Đồng hồ đeo tay", "Máy trợ thính"],
  },
  {
    id: "li",
    name: "Pin lithium sơ cấp",
    alias: "Li / MnO₂ (CR2032)",
    v: "3,0 V",
    shape: "coin" as const,
    color: "#0e7490",
    band: "#e2f5ff",
    anode: "Li (E° = −3,04 V)",
    cathode: "MnO₂",
    electrolyte: "Muối Li trong dung môi hữu cơ",
    eq: "Li + MnO₂ → LiMnO₂",
    stats: { "Điện áp": 5, "Tuổi thọ": 5, "Dòng tải": 3, "Giá rẻ": 2 },
    uses: ["Mainboard máy tính", "Chìa khóa xe", "Cân điện tử"],
  },
];

/* ------------------------------------------------------------------ */

export interface QuizQ {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export const QUIZ: QuizQ[] = [
  {
    q: "Trong pin khô Leclanché, bộ phận nào đóng vai trò cực âm (anode)?",
    options: ["Cọc than chì", "Hỗn hợp MnO₂ + bột than", "Vỏ kẽm", "Hồ điện li NH₄Cl"],
    answer: 2,
    explain: "Kẽm có thế điện cực nhỏ (−0,76 V) nên là cực âm: Zn → Zn²⁺ + 2e⁻ (sự oxi hóa).",
  },
  {
    q: "Theo quy ước, thế điện cực chuẩn của điện cực hydrogen chuẩn (2H⁺/H₂) bằng bao nhiêu?",
    options: ["0,00 V", "+1,00 V", "−0,76 V", "+0,34 V"],
    answer: 0,
    explain: "SHE (Pt, H₂ 1 bar | H⁺ 1 M, 25 °C) được quy ước E° = 0,00 V và dùng làm mốc để đo mọi thế điện cực khác.",
  },
  {
    q: "Biết E°(Zn²⁺/Zn) = −0,76 V và E°(Cu²⁺/Cu) = +0,34 V. Sức điện động chuẩn của pin Zn–Cu là:",
    options: ["0,42 V", "1,10 V", "−1,10 V", "2,20 V"],
    answer: 1,
    explain: "E°pin = E°(cực dương) − E°(cực âm) = 0,34 − (−0,76) = 1,10 V.",
  },
  {
    q: "Trong pin Galvani, cặp oxi hóa – khử có thế điện cực NHỎ hơn sẽ là:",
    options: [
      "Cực dương, xảy ra sự khử",
      "Cực dương, xảy ra sự oxi hóa",
      "Cực âm, xảy ra sự khử",
      "Cực âm, xảy ra sự oxi hóa",
    ],
    answer: 3,
    explain: "Thế điện cực nhỏ hơn → dạng khử dễ nhường electron → là cực âm (anode), nơi xảy ra sự oxi hóa.",
  },
  {
    q: "Vì sao pin khô không thể sạc lại như ắc quy?",
    options: [
      "Phản ứng trong pin diễn ra một chiều; Zn bị hòa tan và chất phản ứng bị tiêu hao, không khôi phục được",
      "Vì pin khô có kích thước quá nhỏ",
      "Vì pin khô không có chất điện li",
      "Vì sức điện động của pin khô quá thấp",
    ],
    answer: 0,
    explain: "Pin khô là pin sơ cấp: phản ứng một chiều. Cố sạc sẽ gây nóng, sinh khí NH₃ / H₂, có thể rò rỉ hoặc nổ.",
  },
  {
    q: "Khi pin khô cấp điện cho bóng đèn, electron chuyển động thế nào ở mạch ngoài?",
    options: [
      "Từ cực dương (than/MnO₂) sang cực âm (Zn)",
      "Từ cực âm (Zn) sang cực dương (than/MnO₂)",
      "Từ hồ NH₄Cl sang vỏ kẽm",
      "Không có electron chuyển động",
    ],
    answer: 1,
    explain: "Electron luôn đi từ cực âm (nơi xảy ra oxi hóa) qua mạch ngoài đến cực dương (nơi xảy ra khử).",
  },
];
