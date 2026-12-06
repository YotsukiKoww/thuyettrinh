import type { ComponentType } from "react";
import { SlideTitle, SlideAgenda, SlideHook } from "./slides/Intro";
import { SlideDefinition, SlideTimeline } from "./slides/Definition";
import { SlideStructure, SlideTypes } from "./slides/Structure";
import { SlideDivider, SlideSources, SlideOrigin, SlideSHE } from "./slides/Electro1";
import { SlideSeries, SlideGalvani } from "./slides/Electro2";
import { SlideExplain, SlideDischarge } from "./slides/Explain";
import { SlideProsCons, SlideQuiz, SlideSummary } from "./slides/Finale";

export const PARTS = [
  { name: "Mở đầu", color: "#a1a1aa" },
  { name: "Phần I · Pin khô", color: "#ffd60a" },
  { name: "Phần II · Điện hóa", color: "#6ee7f0" },
  { name: "Kết luận", color: "#ffd60a" },
];

export interface SlideDef {
  id: string;
  part: number;
  title: string;
  /** số bước "build" thêm (bấm → để chạy qua từng bước trước khi sang slide kế) */
  steps?: number;
  /** slide nền sáng (footer dùng chữ tối) */
  light?: boolean;
  notes: string;
  Component: ComponentType;
}

export const SLIDES: SlideDef[] = [
  {
    id: "title",
    part: 0,
    title: "Pin khô",
    Component: SlideTitle,
    notes:
      "Chào cả lớp. Hôm nay nhóm mình trình bày về PIN KHÔ — và đặc biệt là giải thích nó bằng kiến thức bài ‘Thế điện cực và nguồn điện hóa học’. Gợi ý: bấm vào chiếc pin để xem tia lửa, nhập tên nhóm vào ô bên dưới (tên sẽ hiện lại ở slide cuối).",
  },
  {
    id: "agenda",
    part: 0,
    title: "Nội dung bài thuyết trình",
    Component: SlideAgenda,
    notes:
      "Bài chia hai phần. Phần I: làm quen với pin khô — là gì, ra đời thế nào, cấu tạo, các loại. Phần II là trọng tâm: dùng thế điện cực và nguồn điện hóa học để giải thích vì sao pin khô hoạt động và cho ra 1,5 V. Có thể bấm vào từng mục để nhảy slide.",
  },
  {
    id: "hook",
    part: 0,
    title: "Khởi động: pin khô quanh ta",
    Component: SlideHook,
    notes:
      "Mời một bạn chọn thiết bị để xem loại pin tương ứng. Sau đó đặt câu hỏi: vì sao pin AA nào cũng ghi 1,5 V? Cho cả lớp bình chọn rồi bấm đáp án. Đáp án B — do chênh lệch thế điện cực — chính là chủ đề của Phần II.",
  },
  {
    id: "dinh-nghia",
    part: 1,
    title: "Pin khô là gì?",
    Component: SlideDefinition,
    notes:
      "Nêu định nghĩa: pin khô (Leclanché) là nguồn điện hóa học sơ cấp, chất điện li ở dạng hồ đặc. Bấm ‘Lật ngược’ để so sánh với pin ướt: chất lỏng đổ ra, còn hồ đặc thì không. Nhấn mạnh 3 đặc điểm: sơ cấp, ≈1,5 V, cực âm Zn – cực dương than chì/MnO₂.",
  },
  {
    id: "lich-su",
    part: 1,
    title: "Lịch sử ra đời",
    steps: 5,
    Component: SlideTimeline,
    notes:
      "Nhấn → để đi qua từng mốc. Điểm cần nhớ: Volta (1800) chất điện li lỏng → Daniell (1836) → Leclanché (1866) vẫn là dung dịch lỏng → Gassner (1886) biến thành hồ đặc, pin KHÔ ra đời → pin kiềm → Li-ion. Chú ý cột ‘chất điện li’ đổi dần từ lỏng sang hồ đặc.",
  },
  {
    id: "cau-tao",
    part: 1,
    title: "Cấu tạo pin khô",
    steps: 5,
    Component: SlideStructure,
    notes:
      "Nhấn → để giới thiệu lần lượt 5 lớp: (1) vỏ kẽm – cực âm, (2) hồ điện li NH₄Cl–ZnCl₂, (3) hỗn hợp MnO₂ + bột than – cực dương, (4) cọc than chì dẫn điện, (5) nắp kim loại + vòng cách điện. Mỗi lớp có ô ‘Liên hệ thế điện cực’ để dẫn sang Phần II. Cũng có thể rê chuột trực tiếp lên hình.",
  },
  {
    id: "loai-pin",
    part: 1,
    title: "Các loại pin khô",
    steps: 3,
    Component: SlideTypes,
    notes:
      "Nhấn → để chuyển tab. Cùng nguyên lý: cực âm là kim loại có E° rất âm (Zn hoặc Li). Pin kiềm đổi chất điện li sang KOH nên bền hơn; pin nút áo bạc–oxit nhỏ gọn; pin lithium cho 3 V vì E°(Li⁺/Li) = −3,04 V rất âm.",
  },
  {
    id: "phan-2",
    part: 2,
    title: "Phần II: Vì sao pin khô cho ra 1,5 V?",
    light: true,
    Component: SlideDivider,
    notes:
      "Chuyển sang phần trọng tâm. Lộ trình: nguồn điện hóa học → thế điện cực → dãy điện hóa → áp dụng vào pin khô. Có thể bấm vào từng bước để nhảy tới.",
  },
  {
    id: "nguon-dien",
    part: 2,
    title: "Nguồn điện hóa học",
    steps: 2,
    Component: SlideSources,
    notes:
      "Định nghĩa: nguồn điện hóa học biến hóa năng của phản ứng oxi hóa – khử tự phát thành điện năng. Có 3 loại: pin (sơ cấp), ắc quy (thứ cấp), pin nhiên liệu. Pin khô thuộc nhóm pin sơ cấp. Bấm ‘Thử sạc’ ở từng loại để thấy sự khác nhau.",
  },
  {
    id: "the-dien-cuc",
    part: 2,
    title: "Thế điện cực từ đâu ra?",
    steps: 1,
    Component: SlideOrigin,
    notes:
      "Kim loại nhúng trong dung dịch ion của nó có cân bằng M ⇌ Mⁿ⁺ + ne⁻. Kẽm dễ nhường e nên tích điện âm; ion Cu²⁺ dễ nhận e nên thanh đồng dương hơn. Mỗi cặp có thế riêng. Nhưng không đo được tuyệt đối → cần mốc so sánh.",
  },
  {
    id: "she",
    part: 2,
    title: "Điện cực hydrogen chuẩn",
    Component: SlideSHE,
    notes:
      "SHE: Pt, H₂ (1 bar) nhúng trong dung dịch H⁺ 1 M ở 25 °C, quy ước E° = 0,00 V. Thử bật các nút để thấy chỉ cần lệch một điều kiện là không còn là ‘chuẩn’. Chọn Zn/Cu/Ag để thấy cách đo E° và vì sao E° của Zn âm còn Cu, Ag dương.",
  },
  {
    id: "day-dien-hoa",
    part: 2,
    title: "Dãy thế điện cực & sức điện động",
    Component: SlideSeries,
    notes:
      "Bấm hai cặp bất kỳ trên dãy: máy tự xác định cực âm (E nhỏ hơn), cực dương (E lớn hơn) và tính E°pin. Dùng các nút gợi ý: Zn–MnO₂ (pin khô) ≈ 1,50 V, Zn–Cu (Daniell) = 1,10 V. Lưu ý giá trị MnO₂ ≈ +0,74 V là gần đúng trong môi trường NH₄⁺.",
  },
  {
    id: "galvani",
    part: 2,
    title: "Pin Galvani Zn–Cu và 3 quy tắc",
    steps: 3,
    Component: SlideGalvani,
    notes:
      "Dùng pin Daniell làm mẫu. Nhấn → để làm sáng từng quy tắc trên hình: (1) E° nhỏ hơn → cực âm, oxi hóa; (2) E° lớn hơn → cực dương, khử; (3) E°pin = E°(+) − E°(−) = 1,10 V, electron đi từ (−) sang (+). Kết luận: pin khô cũng tuân theo đúng 3 quy tắc này.",
  },
  {
    id: "giai-thich",
    part: 2,
    title: "Giải thích pin khô bằng thế điện cực",
    steps: 3,
    Component: SlideExplain,
    notes:
      "Đây là slide trọng tâm. Bước 1: xác định hai cặp Zn²⁺/Zn (−0,76 V) và MnO₂/Mn₂O₃ (≈ +0,74 V). Bước 2: so sánh → Zn là cực âm, MnO₂ là cực dương. Bước 3: viết bán phản ứng và cộng lại. Bước 4: E°pin = 0,74 − (−0,76) ≈ 1,5 V và electron chạy qua mạch ngoài làm đèn sáng. Nhấn → để đi từng bước.",
  },
  {
    id: "can-dan",
    part: 2,
    title: "Vì sao pin yếu dần?",
    Component: SlideDischarge,
    notes:
      "Kéo thanh trượt (hoặc bấm ‘Chạy tự động’): vỏ kẽm mỏng dần vì Zn → Zn²⁺, MnO₂ chuyển thành Mn₂O₃ (đổi màu), sức điện động giảm và đèn mờ đi. Cuối cùng bấm ‘Thử sạc’ để giải thích vì sao pin khô là pin sơ cấp — phản ứng một chiều, không sạc lại được.",
  },
  {
    id: "uu-nhuoc",
    part: 3,
    title: "Ưu – nhược điểm",
    Component: SlideProsCons,
    notes:
      "Mời các bạn bấm lật từng thẻ. Mỗi ưu/nhược điểm đều giải thích được bằng hóa học: rẻ vì Zn, MnO₂ dồi dào; ≈1,5 V nhờ chênh lệch thế điện cực; dùng một lần vì phản ứng một chiều; tự phóng điện vì NH₄⁺ ăn mòn kẽm. Kết bằng nhắc nhở thu gom pin cũ.",
  },
  {
    id: "quiz",
    part: 3,
    title: "Quiz",
    Component: SlideQuiz,
    notes:
      "Cho cả lớp trả lời 6 câu. Mỗi câu có giải thích sau khi chọn đáp án. Có thể cho bạn trong lớp xung phong chọn đáp án trước, cả lớp cùng kiểm chứng.",
  },
  {
    id: "tong-ket",
    part: 3,
    title: "Tổng kết & cảm ơn",
    steps: 4,
    Component: SlideSummary,
    notes:
      "Nhấn → để nhắc lại 4 ý chính: (1) pin khô là nguồn điện hóa học sơ cấp; (2) thế điện cực chuẩn đo so với SHE; (3) quy tắc xác định cực và E°pin = E°(+) − E°(−); (4) pin khô Zn | MnO₂ cho ≈1,5 V. Cảm ơn và mời cả lớp đặt câu hỏi.",
  },
];
