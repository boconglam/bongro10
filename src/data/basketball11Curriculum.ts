import type {
  EducationLevel,
  EvaluationRubric,
  LayoutStyle,
  LessonPlan,
  OutlineTopic,
  PPCTPeriod,
  TechniqueGuide,
} from '../types.ts';
import { enrichPlanWithMilestoneAssessment } from './assessmentSpecs.ts';

// ============================================================================
// Đề cương tổng thể môn GDTC 11 — Bóng rổ (SGK Kết nối tri thức, 70 tiết)
// ============================================================================

export const CURRICULUM_OUTLINE_11: OutlineTopic[] = [
  {
    id: 'g11_part1_general',
    partLabel: 'Phần một. KIẾN THỨC CHUNG',
    title: 'Sử dụng các yếu tố tự nhiên và dinh dưỡng để rèn luyện sức khoẻ và phát triển thể chất',
    allocatedPeriodsLabel: 'Lồng ghép thực hành (PPCT Tiết 3)',
    lessons: [
      {
        id: 'g11_p1_l1',
        title: 'Chủ đề: Sử dụng các yếu tố tự nhiên và dinh dưỡng để rèn luyện sức khoẻ và phát triển thể chất',
        allocatedPeriodsLabel: 'Lồng ghép Tiết 3 (SGK tr. 4–8)',
        ppctPeriods: [3],
        note: 'Lồng ghép kiến thức ảnh hưởng của môi trường nắng nóng (≥ 34°C)/lạnh (~10°C), 5 nhóm chất dinh dưỡng và 2 nguyên tắc dinh dưỡng thể thao vào tiết thực hành.',
      },
    ],
  },
  {
    id: 'g11_part2_topic1',
    partLabel: 'Phần hai. THỂ THAO TỰ CHỌN – BÓNG RỔ',
    title: 'Chủ đề 1: Vai trò, tác dụng của môn bóng rổ đối với sự phát triển thể chất – Các tình huống được phát bóng biên và ném phạt trong thi đấu môn Bóng rổ',
    allocatedPeriodsLabel: 'Lồng ghép thực hành (PPCT Tiết 1, 2, 4–8)',
    lessons: [
      {
        id: 'g11_t1_b1',
        title: 'Bài 1: Vai trò, tác dụng của môn Bóng rổ đối với sự phát triển thể chất',
        allocatedPeriodsLabel: 'Lồng ghép Tiết 1, 4, 5 (SGK tr. 9–11)',
        ppctPeriods: [1, 4, 5],
        note: 'Vai trò giáo dục – giải trí và 4 tác dụng phát triển thể chất (sức mạnh/chiều cao, sức bền/tim mạch–hô hấp, sức nhanh/khéo léo–thần kinh, tiêu hoá–bài tiết).',
      },
      {
        id: 'g11_t1_b2',
        title: 'Bài 2: Các tình huống được phát bóng biên và ném phạt trong thi đấu môn Bóng rổ',
        allocatedPeriodsLabel: 'Lồng ghép Tiết 2, 6, 7, 8 (SGK tr. 12–17)',
        ppctPeriods: [2, 6, 7, 8],
        note: 'Trích Luật Bóng rổ FIBA 2022: Phát bóng biên (Điều 17, 17.3), Phạm lỗi & Ném phạt (Điều 43, 43.2.3, 36, 37) và kí hiệu trọng tài.',
      },
    ],
  },
  {
    id: 'g11_part2_topic2',
    partLabel: 'Phần hai. THỂ THAO TỰ CHỌN – BÓNG RỔ',
    title: 'Chủ đề 2: Kĩ thuật chuyền bóng – Nhảy dừng bắt bóng, xoay chân trụ – Nhảy ném rổ',
    allocatedPeriodsLabel: '20 tiết (Đề cương) · PPCT Tiết 2 – 22',
    lessons: [
      {
        id: 'g11_t2_b1',
        title: 'Bài 1: Kĩ thuật chuyền bóng một tay bên hông và hai tay trên đầu',
        allocatedPeriodsLabel: '4 tiết (Đề cương) · PPCT Tiết 2 – 6 (SGK tr. 18–24)',
        ppctPeriods: [2, 3, 4, 5, 6],
        note: 'Tiết 2–6 lồng ghép Kiến thức chung & Chủ đề 1 cùng thực hành 2 kĩ thuật chuyền bóng khi bị kèm sát và chuyền vòng cung trên đầu.',
      },
      {
        id: 'g11_t2_b2',
        title: 'Bài 2: Kĩ thuật nhảy dừng bắt bóng và xoay chân trụ',
        allocatedPeriodsLabel: '8 tiết (Đề cương) · PPCT Tiết 7 – 14 (SGK tr. 25–30)',
        ppctPeriods: [7, 8, 9, 10, 11, 12, 13, 14],
        note: 'Tiết 7–8 lồng ghép luật phạm lỗi phát biên/ném phạt; Tiết 9–14 luyện tập thuần thục nhảy dừng hai chân cùng lúc và xoay chân trụ 360°.',
      },
      {
        id: 'g11_t2_b3',
        title: 'Bài 3: Kĩ thuật nhảy ném rổ một tay trên vai',
        allocatedPeriodsLabel: '8 tiết · PPCT Tiết 15 – 22 (SGK tr. 31–35)',
        ppctPeriods: [15, 16, 17, 18, 19, 20, 21, 22],
        note: 'Bật nhảy thẳng đứng tại chỗ, thả bóng ở điểm cao nhất góc 45°–60° tạo xoáy ngược và tiếp đất hoãn xung.',
      },
    ],
  },
  {
    id: 'g11_part2_topic3',
    partLabel: 'Phần hai. THỂ THAO TỰ CHỌN – BÓNG RỔ',
    title: 'Chủ đề 3: Phối hợp động tác giả dẫn bóng và ném rổ',
    allocatedPeriodsLabel: '16 tiết · PPCT Tiết 24 – 31, 33 – 40',
    lessons: [
      {
        id: 'g11_t3_b1',
        title: 'Bài 1: Phối hợp động tác giả và kĩ thuật dẫn bóng',
        allocatedPeriodsLabel: '8 tiết · PPCT Tiết 24 – 31 (SGK tr. 36–41)',
        ppctPeriods: [24, 25, 26, 27, 28, 29, 30, 31],
        note: 'Động tác giả bước chéo 45° che bóng trước khi dẫn và kĩ thuật dẫn bóng di chuyển đổi hướng 90° đổi tay.',
      },
      {
        id: 'g11_t3_b2',
        title: 'Bài 2: Kĩ thuật bước lên ném rổ và động tác giả trước khi ném rổ',
        allocatedPeriodsLabel: '8 tiết · PPCT Tiết 33 – 40 (SGK tr. 42–46)',
        ppctPeriods: [33, 34, 35, 36, 37, 38, 39, 40],
        note: 'Bước chân sau lên lấy đà ném rổ cự li trung bình – xa và động tác giả nhử nhảy cản phá trước khi ném rổ.',
      },
    ],
  },
  {
    id: 'g11_part2_topic4',
    partLabel: 'Phần hai. THỂ THAO TỰ CHỌN – BÓNG RỔ',
    title: 'Chủ đề 4: Chiến thuật thi đấu cơ bản',
    allocatedPeriodsLabel: '27 tiết · PPCT Tiết 41 – 57, 59 – 68',
    lessons: [
      {
        id: 'g11_t4_b1',
        title: 'Bài 1: Chiến thuật tấn công phối hợp nhóm 2 – 3 người',
        allocatedPeriodsLabel: '17 tiết · PPCT Tiết 41 – 57 (SGK tr. 47–55)',
        ppctPeriods: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57],
        note: 'Phối hợp chuyền – thoát người 2 người, tam giác tấn công 3 người, phản công nhanh và bài tập chạy số 8 toàn sân.',
      },
      {
        id: 'g11_t4_b2',
        title: 'Bài 2: Chiến thuật phòng thủ khu vực (thủ liên phòng)',
        allocatedPeriodsLabel: '10 tiết · PPCT Tiết 59 – 68 (SGK tr. 56–61)',
        ppctPeriods: [59, 60, 61, 62, 63, 64, 65, 66, 67, 68],
        note: 'Đội hình phòng thủ khu vực (2–1–2 / 2–3), dịch chuyển lệch theo bóng, tam giác quan sát và đấu tập 5×5 nửa sân.',
      },
    ],
  },
  {
    id: 'g11_part2_assessment',
    partLabel: 'Kiểm tra và đánh giá',
    title: 'Kiểm tra và đánh giá môn Bóng rổ 11',
    allocatedPeriodsLabel: '7 tiết (Đề cương) · PPCT Tiết 23, 32, 58, 69, 70',
    lessons: [
      {
        id: 'g11_eval_ghk1',
        title: 'Kiểm tra giữa kỳ I (Chuyền 1 tay bên hông/2 tay trên đầu, Nhảy dừng xoay trụ & Nhảy ném rổ)',
        allocatedPeriodsLabel: 'Tiết 23 (Tuần 12)',
        ppctPeriods: [23],
      },
      {
        id: 'g11_eval_chk1',
        title: 'Kiểm tra cuối HKI (Phối hợp động tác giả và kĩ thuật dẫn bóng đổi hướng)',
        allocatedPeriodsLabel: 'Tiết 32 (Tuần 16)',
        ppctPeriods: [32],
      },
      {
        id: 'g11_eval_ghk2',
        title: 'Kiểm tra giữa kỳ 2 (Bước lên ném rổ, Động tác giả ném rổ & Tấn công phối hợp 2–3 người)',
        allocatedPeriodsLabel: 'Tiết 58 (Tuần 29)',
        ppctPeriods: [58],
      },
      {
        id: 'g11_eval_review',
        title: 'Ôn tập cuối năm học (Tổng hợp kĩ – chiến thuật & Luật phát bóng biên, ném phạt)',
        allocatedPeriodsLabel: 'Tiết 69 (Tuần 35)',
        ppctPeriods: [69],
      },
      {
        id: 'g11_eval_chk2',
        title: 'Kiểm tra cuối học kỳ 2 (Chiến thuật phòng thủ khu vực / thủ liên phòng & Đấu tập 5×5)',
        allocatedPeriodsLabel: 'Tiết 70 (Tuần 35)',
        ppctPeriods: [70],
      },
    ],
  },
];

// ============================================================================
// Phân phối chương trình 70 tiết Khối 11 — Bóng rổ (35 tuần × 2 tiết/tuần)
// ============================================================================

interface IntegratedTheoryBlock11 {
  shortLabel: string;
  title: string;
  points: string[];
}

const INTEGRATED_THEORY_11: Record<number, IntegratedTheoryBlock11> = {
  1: {
    shortLabel: 'Mục tiêu chương trình GDTC 11 & Vai trò môn Bóng rổ (SGK tr. 9)',
    title: 'Mục tiêu, nội dung chương trình GDTC 11 & Chủ đề 1 – Bài 1: Vai trò môn Bóng rổ (SGK tr. 9)',
    points: [
      'Cấu trúc chương trình GDTC 11 – Bóng rổ (KNTT, 70 tiết / 35 tuần): Kiến thức chung & Chủ đề 1 (lồng ghép đầu năm), Chủ đề 2 (20 tiết), Chủ đề 3 (16 tiết), Chủ đề 4 (27 tiết) và Kiểm tra – đánh giá (7 tiết).',
      'Quy định an toàn sân bãi, trang phục, giày bám sân, cỡ bóng (số 6 nữ, số 7 nam) và phương pháp đánh giá Đạt / Chưa đạt theo Thông tư 22/2021/TT-BGDĐT.',
      'Vai trò của môn Bóng rổ: Được đưa vào Thế vận hội từ năm 1939 (theo SGK 11 tr. 9), là môn thi đấu chính thức tại Hội khoẻ Phù Đổng các cấp; có tính giải trí và giáo dục cao, rèn tinh thần đoàn kết, kỉ luật, gan dạ, kiên trì, phối hợp đồng đội và sáng tạo.',
    ],
  },
  2: {
    shortLabel: 'Các tình huống được phát bóng biên và ném phạt (Điều 17 & 43, SGK tr. 12–15)',
    title: 'Chủ đề 1 – Bài 2: Khái quát các tình huống được phát bóng biên và ném phạt (Luật FIBA 2022, SGK tr. 12–15)',
    points: [
      'Phát bóng biên (Điều 17): Trọng tài trao, đặt hoặc chuyền bật đất cho đấu thủ phát biên cách tối đa 4m tại vị trí gần nơi vi phạm nhất (trừ ngay sau bảng rổ).',
      'Các tình huống phát bóng biên chính: Bắt đầu hiệp 2, 3, 4 và hiệp phụ (tại đường giữa sân nối dài đối diện bàn thư kí); sau mỗi quả ném rổ/ném phạt cuối vào rổ; sau các phạm luật (bóng ra biên, 3s, 5s, 8s, 24s, về sân sau, dùng chân, chạy bước, 2 lần dẫn bóng).',
      'Ném phạt (Điều 43): Cơ hội ghi 1 điểm không bị cản phá từ sau vạch ném phạt khi bị phạm lỗi trong lúc đang thực hiện ném rổ hoặc khi đội phòng thủ phạm quá 4 lỗi đồng đội trong 1 hiệp.',
    ],
  },
  3: {
    shortLabel: 'Sử dụng yếu tố tự nhiên (nắng nóng/lạnh) & Dinh dưỡng thể thao (SGK tr. 4–8)',
    title: 'Phần một. Kiến thức chung — Sử dụng các yếu tố tự nhiên và dinh dưỡng để rèn luyện sức khoẻ và phát triển thể chất (SGK tr. 4–8)',
    points: [
      'Ảnh hưởng môi trường không khí: Nhịp thở người trưởng thành bình thường 16–18 lần/phút (vận động cao tăng 40–60 lần/phút; lượng không khí từ >7 lít/phút khi nghỉ lên ~28 lít/phút khi sinh hoạt và tới 100 lít/phút khi vận động cường độ cao) → cần tránh tập nơi không khí ô nhiễm.',
      'Môi trường nắng nóng (≥ 34°C): Thân nhiệt bình thường 36,5–37°C, tăng tới 40°C gây nguy hiểm tính mạng; mất nước 3–4 lít/giờ → tập sáng sớm thích nghi dần, giảm cường độ, bù nước thường xuyên, mặc thoáng mát, dừng ngay nếu chóng mặt/buồn nôn/kiệt sức.',
      'Môi trường lạnh: Tập sức bền hiệu quả nhất quanh 10°C nhưng nguy cơ chấn thương cơ – khớp tăng → phải khởi động kĩ, mặc giữ ấm; dừng ngay nếu ớn lạnh, run rẩy, ho, khó thở.',
      '5 nhóm chất dinh dưỡng & 2 nguyên tắc vàng: Chất đường (Glucide, dự trữ glycogen cho năng lượng cường độ cao), Chất đạm (Protein phục hồi cơ), Chất béo (Lipid: 20–30% không bão hoà lành mạnh, chỉ 5–10% bão hoà), Vitamin (>20 loại) & Khoáng chất (>20 loại) và Nước. Hai nguyên tắc chủ yếu: (1) Bổ sung đủ chất đường đảm bảo glycogen suốt vận động; (2) Uống đủ nước điều nhiệt và bù nước mất đi.',
    ],
  },
  4: {
    shortLabel: 'Tác dụng của Bóng rổ: Sức mạnh – Chiều cao & Tim mạch – Hô hấp (SGK tr. 10)',
    title: 'Chủ đề 1 – Bài 1: Tác dụng của môn Bóng rổ — Phát triển sức mạnh, chiều cao và sức bền tim mạch – hô hấp (SGK tr. 10)',
    points: [
      'Phát triển sức mạnh và góp phần cải thiện chiều cao: Động tác dẫn bóng, chuyền bóng, bật nhảy ném rổ và tranh bóng bật bảng tác động toàn diện lên cơ lưng, cơ bụng, cơ tay – vai, cơ đùi và bắp chân; giúp dây chằng – khớp vững chắc và tăng vận chuyển canxi vào xương, phát triển chiều cao tối ưu ở tuổi THPT.',
      'Phát triển sức bền, cải thiện chức năng tim mạch và hô hấp: Vận động liên tục trên sân giúp tăng cường lực co bóp cơ tim, ổn định nhịp tim, tăng tính đàn hồi mạch máu, nâng cao dung tích sống của phổi và khả năng hấp thụ O2.',
    ],
  },
  5: {
    shortLabel: 'Tác dụng của Bóng rổ: Sức nhanh – Hệ thần kinh & Tiêu hoá – Bài tiết (SGK tr. 10–11)',
    title: 'Chủ đề 1 – Bài 1: Tác dụng của môn Bóng rổ — Phát triển sức nhanh, sự khéo léo, hệ thần kinh và chức năng tiêu hoá, bài tiết (SGK tr. 10–11)',
    points: [
      'Phát triển sức nhanh, sự khéo léo và tính linh hoạt của hệ thần kinh: Việc xử lí các tình huống biến đổi liên tục (chuyền, cắt bóng, đổi hướng, ném rổ) rèn luyện sự linh hoạt vỏ đại não và tốc độ phản xạ thần kinh – vận động.',
      'Tăng cường chức năng tiêu hoá, bài tiết: Tập luyện bóng rổ điều độ thúc đẩy trao đổi chất, tăng nhu động ruột, cải thiện hấp thụ dinh dưỡng và tăng cường đào thải qua mồ hôi – hệ bài tiết.',
    ],
  },
  6: {
    shortLabel: 'Quy định phát bóng biên (Điều 17.3) & Kí hiệu trọng tài phát biên (SGK tr. 12–14)',
    title: 'Chủ đề 1 – Bài 2: Các tình huống phạm lỗi dẫn đến phát bóng biên, Điều khoản 17.3 & Kí hiệu trọng tài (SGK tr. 12–14)',
    points: [
      'Các tình huống phát bóng biên sau lỗi: Lỗi cá nhân chưa quá 4 lỗi đồng đội trong hiệp; lỗi kĩ thuật; lỗi phản tinh thần thể thao/trục xuất (phát biên tại vạch phát bóng biên sân trước); 2 phút cuối hiệp 4/hiệp phụ sau hội ý được chọn phát ở sân trước hoặc sân sau.',
      '6 quy định bắt buộc (Điều khoản 17.3): Không giữ bóng quá 5 giây; không bước vào sân khi tay còn giữ bóng; không làm bóng chạm ngoài biên; không chạm lại bóng trước khi chạm đấu thủ khác; không ném/chuyền bóng vào rổ trực tiếp; không di chuyển dọc biên quá 1m (nhưng được lùi vuông góc ra sau biên không giới hạn).',
      'Kí hiệu trọng tài (Hình 1–3, SGK tr. 13–14): Giơ thẳng 1 tay lòng bàn tay mở (Dừng đồng hồ) → Xoay vòng 2 nắm đấm trước ngực (Báo phạm luật chạy bước) → Chỉ 1 tay song song đường biên theo hướng đội được phát bóng.',
    ],
  },
  7: {
    shortLabel: 'Phạm lỗi dẫn đến Ném phạt: Điều 43, Lỗi kĩ thuật (Đ.36) & Phản TT (Đ.37)',
    title: 'Chủ đề 1 – Bài 2: Các tình huống phạm lỗi dẫn đến ném phạt (Điều 43, Điều 36, Điều 37 – Luật FIBA 2022, SGK tr. 14–15)',
    points: [
      'Lỗi khi đối phương đang ném rổ: Bóng vào rổ → công nhận điểm + 1 quả ném phạt; bóng không vào → 2 quả (khu vực 2 điểm) hoặc 3 quả (khu vực 3 điểm).',
      'Lỗi kĩ thuật (Điều 36 — không tôn trọng trọng tài, trì hoãn trận đấu, hành vi phi thể thao không tiếp xúc): Đối phương hưởng 1 quả ném phạt và giữ quyền phát bóng biên.',
      'Lỗi phản tinh thần thể thao (Điều 37 — tiếp xúc thô bạo, không nhằm vào bóng): Nếu đối phương không ném rổ → 2 quả phạt + phát bóng biên sân trước; nếu đang ném vào → tính điểm + 1 quả phạt + phát biên sân trước; nếu đang ném trượt → 2 hoặc 3 quả phạt + phát biên sân trước.',
    ],
  },
  8: {
    shortLabel: 'Quy định ném phạt (Đ.43.2.3), vị trí tranh bóng (H.9) & Kí hiệu trọng tài (H.4–8)',
    title: 'Chủ đề 1 – Bài 2: Quy định thực hiện ném phạt, bố trí vị trí tranh bóng bật bảng và thực hành kí hiệu trọng tài (SGK tr. 15–17)',
    points: [
      'Quy định người ném phạt (Điều khoản 43.2.3): Đứng sau vạch ném phạt và bên trong nửa vòng tròn; thực hiện ném trong vòng 5 giây kể từ khi trọng tài trao bóng; không dẫm vạch hay bước vào khu giới hạn trước khi bóng chạm vành rổ; không làm động tác giả ném phạt.',
      'Bố trí vị trí tranh bóng bật bảng dọc 2 biên khu giới hạn (Hình 9, SGK tr. 17): Đội phòng thủ B1, B2 đứng ở 2 ô thấp nhất gần rổ; đội tấn công A1, A2 ở 2 ô kế tiếp; B3 ở ô phía trên A1 (các cầu thủ còn lại đứng sau vạch 3 điểm và đường kéo dài vạch ném phạt, cách nhau tối thiểu 1m).',
      'Chuỗi kí hiệu trọng tài báo lỗi và ném phạt (Hình 4–8, SGK tr. 15–16): Giơ thẳng nắm đấm dừng đồng hồ có lỗi → Gập 2 ngón công nhận 2 điểm → Báo số áo người phạm lỗi (VD số 24: lưng bàn tay 2, lòng bàn tay 4) → Kí hiệu loại lỗi (đập cổ tay: lỗi đánh tay) → Giơ số ngón báo số quả ném phạt.',
    ],
  },
};

function buildPPCTPeriods11(): PPCTPeriod[] {
  const rows: Array<Omit<PPCTPeriod, 'allocatedPeriodsLabel' | 'lessonName' | 'isExam'>> = [];

  for (let p = 1; p <= 70; p++) {
    const week = Math.ceil(p / 2);
    const theory = INTEGRATED_THEORY_11[p];

    if (p === 1) {
      rows.push({
        period: 1,
        week,
        ppctTitle:
          'Mục tiêu, nội dung chương trình thể dục lớp 11 / Vai trò, tác dụng của môn bóng rổ đối với sự phát triển thể chất',
        topicId: 'g11_part2_topic1',
        outlineTopicTitle: 'Chủ đề 1: Vai trò, tác dụng của môn Bóng rổ',
        outlineLessonId: 'g11_t1_b1',
        outlineLessonTitle: 'Bài 1: Vai trò, tác dụng của môn Bóng rổ đối với sự phát triển thể chất',
        integratedTheory: theory.shortLabel,
        integratedTheoryTitle: theory.title,
        integratedTheoryPoints: theory.points,
        objectives:
          'Nắm rõ mục tiêu, cấu trúc 70 tiết chương trình GDTC 11 – Bóng rổ (KNTT), nội quy an toàn sân tập và trình bày được vai trò của môn Bóng rổ trong đời sống – giáo dục học đường.',
        warmupGame:
          'Khởi động toàn thân đầu năm kết hợp trò chơi "Chuyền và bắt bóng nhanh" (2 hàng đối diện 3–5m)',
        drills: [
          'Phổ biến mục tiêu, phân bổ 70 tiết PPCT Khối 11, tiêu chí đánh giá theo Thông tư 22/2021 và nguyên tắc an toàn tập luyện',
          'Thảo luận nhóm về vai trò của môn Bóng rổ (giải trí, giáo dục tinh thần đoàn kết, kỉ luật, gan dạ, đồng đội – SGK tr. 9)',
          'Thực hành ôn tập cảm giác bóng đầu năm: di chuyển cơ bản, dẫn bóng và chuyền hai tay trước ngực theo cặp',
        ],
        supplementaryGame: 'Thi chuyền bóng tiếp sức giữa các tổ tạo khí thế đầu năm học',
        applicationQuestions: [
          'Theo em, tập luyện môn Bóng rổ giúp rèn luyện những phẩm chất tâm lí và tinh thần tập thể nào cho học sinh THPT? (SGK tr. 11)',
          'Cần chuẩn bị trang phục, giày và khởi động như thế nào để bảo đảm an toàn trong mỗi tiết học Bóng rổ 11?',
        ],
      });
    } else if (p >= 2 && p <= 6) {
      const idx = p - 1; // 1..5
      const ppctTitleMap: Record<number, string> = {
        2: 'Các tình huống được phát bóng biên và ném phạt trong thi đấu môn bóng rổ / Kĩ thuật chuyền bóng một tay bên hông và hai tay trên đầu',
        3: 'Sử dụng các yếu tố thiên nhiên và dinh dưỡng để rèn luyện sức khỏe và phát triển thể chất / Kĩ thuật chuyền bóng một tay bên hông và hai tay trên đầu',
        4: 'Vai trò và tác dụng của môn bóng rổ đối với sự phát triển thể chất / Kĩ thuật chuyền bóng một tay bên hông và hai tay trên đầu',
        5: 'Vai trò và tác dụng của môn bóng rổ đối với sự phát triển thể chất / Kĩ thuật chuyền bóng một tay bên hông và hai tay trên đầu',
        6: 'Các tình huống phạm lỗi dẫn đến phát bóng biên hoặc ném phạt trong thi đấu bóng rổ / Kĩ thuật chuyền bóng một tay bên hông và hai tay trên đầu',
      };
      const focusMap: Record<number, string> = {
        1: 'Tiết 2 (Học mới): Làm quen kĩ thuật chuyền bóng một tay bên hông (bước chéo 45° mở vai tạo đà, đẩy thẳng/bật đất); lồng ghép khái quát phát bóng biên & ném phạt (Điều 17, 43).',
        2: 'Tiết 3 (Học mới): Làm quen kĩ thuật chuyền bóng hai tay trên đầu (kéo bóng sau đầu tạo đà, miết ngón đẩy vòng cung); lồng ghép Kiến thức chung về yếu tố tự nhiên (nắng nóng/lạnh) và dinh dưỡng thể thao.',
        3: 'Tiết 4 (Luyện tập cơ bản): Bài tập 1 & 2 SGK — Mô phỏng & dẫn bóng tại chỗ chuyền 1 tay bên hông; lồng ghép tác dụng của Bóng rổ với sức mạnh, chiều cao, tim mạch – hô hấp.',
        4: 'Tiết 5 (Luyện tập phối hợp): Bài tập 3 & 4 SGK — Mô phỏng & dẫn bóng tại chỗ chuyền 2 tay trên đầu; lồng ghép tác dụng với sức nhanh, hệ thần kinh và tiêu hoá – bài tiết.',
        5: 'Tiết 6 (Nâng cao & Vận dụng): Bài tập 5 SGK — Dẫn bóng di chuyển, bắt bóng và chuyền linh hoạt bằng 1 tay bên hông hoặc 2 tay trên đầu; lồng ghép Điều khoản 17.3 & kí hiệu trọng tài phát biên.',
      };
      rows.push({
        period: p,
        week,
        ppctTitle: ppctTitleMap[p],
        topicId: 'g11_part2_topic2',
        outlineTopicTitle: 'Chủ đề 2: Kĩ thuật chuyền bóng – Nhảy dừng, xoay trụ – Nhảy ném rổ',
        outlineLessonId: 'g11_t2_b1',
        outlineLessonTitle: 'Bài 1: Kĩ thuật chuyền bóng một tay bên hông và hai tay trên đầu',
        integratedTheory: theory.shortLabel,
        integratedTheoryTitle: theory.title,
        integratedTheoryPoints: theory.points,
        objectives: `${focusMap[idx]} Biết lựa chọn đường chuyền phù hợp khi bị kèm sát (1 tay bên hông) hoặc cần vượt tầm tay đối thủ (2 tay trên đầu).`,
        warmupGame:
          'Trò chơi khởi động (SGK tr. 18): Chuyền và bắt bóng nhanh (2 hàng đối diện 3–5m, chuyền hai tay trước ngực rồi chạy về cuối hàng)',
        drills:
          idx <= 2
            ? [
                'Bài tập 1 (SGK tr. 22): Mô phỏng kĩ thuật chuyền bóng một tay bên hông (chân bên tay chuyền bước chéo góc 45°, mở vai đưa bóng sang hông rồi đẩy bóng)',
                'Bài tập 3 (SGK tr. 22): Mô phỏng kĩ thuật chuyền bóng hai tay trên đầu (kéo bóng lên ra sau đầu, gập tay miết ngón tạo quỹ đạo vòng cung)',
                'Thảo luận ngắn nội dung lí thuyết / Luật FIBA lồng ghép trong tiết học',
              ]
            : idx <= 4
              ? [
                  'Bài tập 2 (SGK tr. 22): Dẫn bóng tại chỗ, dừng bắt bóng và thực hiện chuyền một tay bên hông theo cặp (thẳng & bật đất)',
                  'Bài tập 4 (SGK tr. 23): Dẫn bóng tại chỗ, dừng bắt bóng và thực hiện chuyền hai tay trên đầu theo cặp cự li 4–6m',
                  'Sửa lỗi: chuyền bằng lòng bàn tay thiếu gập cổ tay, không bước chân mở góc 45° khi bị kèm sát',
                ]
              : [
                  'Bài tập 5 (SGK tr. 23): Dẫn bóng di chuyển 3–5m, dừng bắt bóng và chuyền linh hoạt bằng 1 tay bên hông hoặc 2 tay trên đầu',
                  'Thực hành tình huống phát bóng biên trong 5 giây (Điều 17.3) bằng chuyền 1 tay bên hông và 2 tay trên đầu',
                  'Phân nhóm sửa lỗi di chuyển bước quá 1m dọc biên hoặc chuyền bóng quá thấp dễ bị cắt',
                ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 23): Vòng tròn thử thách (nhóm 10–12 HS xếp vòng tròn, 2 người giữa cắt bóng; chỉ chuyền 1 tay bên hông hoặc 2 tay trên đầu, không dẫn bóng)',
        applicationQuestions: [
          'Trong thi đấu bóng rổ, kĩ thuật chuyền bóng một tay bên hông và hai tay trên đầu thường được sử dụng trong những tình huống nào? (SGK tr. 24)',
          'Nếu không có đối thủ đứng trước mặt, có nên dùng kĩ thuật chuyền bóng một tay bên hông không? Vì sao? (SGK tr. 24)',
        ],
      });
    } else if (p >= 7 && p <= 14) {
      const idx = p - 6; // 1..8
      const ppctTitle =
        p === 7
          ? 'Các tình huống phạm lỗi dẫn đến phát bóng biên hoặc ném phạt trong thi đấu bóng rổ / Kĩ thuật nhảy dừng bắt bóng và xoay chân trụ'
          : p === 8
            ? 'Các tình huống phạm lỗi dẫn đến phát bóng biên hoặc ném phạt trong thi đấu bóng rổ'
            : 'Kĩ thuật nhảy dừng bắt bóng và xoay chân trụ';
      const focusMap: Record<number, string> = {
        1: 'Tiết 7 (Học mới): Làm quen kĩ thuật nhảy dừng bắt bóng (bật nhảy bắt hình phễu, tiếp đất đồng thời 2 bàn chân); lồng ghép phạm lỗi dẫn đến ném phạt (Điều 43, 36, 37).',
        2: 'Tiết 8 (Luật & Thực hành tình huống): Quy định ném phạt Điều 43.2.3, bố trí vị trí tranh bóng bật bảng (H.9), thực hành chuỗi kí hiệu trọng tài (H.4–8) kết hợp nhảy dừng bắt bóng bật bảng.',
        3: 'Tiết 9 (Học mới): Làm quen kĩ thuật xoay chân trụ 360° (chân trụ cố định như đầu kim com-pa, không kéo lê, không vung khuỷu tay phạm lỗi).',
        4: 'Tiết 10 (Luyện tập cơ bản): Bài tập 1 & 2 SGK — Mô phỏng không bóng và tự tung bóng tại chỗ, nhảy dừng bắt bóng kết hợp xoay chân trụ.',
        5: 'Tiết 11 (Luyện tập theo cặp): Bài tập 3 SGK — Cặp đôi chuyền bóng cho nhau tập nhảy dừng bắt bóng hai chân tiếp đất cùng lúc.',
        6: 'Tiết 12 (Phối hợp xoay trụ & chuyền): Bài tập 4 SGK — Nhảy dừng bắt bóng kết hợp xoay chân trụ 2–3 lần bảo vệ bóng rồi chuyền lại.',
        7: 'Tiết 13 (Phối hợp dẫn bóng): Bài tập 5 SGK — Nhảy dừng bắt bóng, xoay chân trụ 2 lần rồi nhả bóng dẫn di chuyển (không phạm lỗi chạy bước Điều 25).',
        8: 'Tiết 14 (Hoàn thiện): Củng cố liên hoàn nhảy dừng bắt bóng – xoay chân trụ trong tình huống có người áp sát và trò chơi "Ai xoay nhanh hơn".',
      };
      rows.push({
        period: p,
        week,
        ppctTitle,
        topicId: p === 8 ? 'g11_part2_topic1' : 'g11_part2_topic2',
        outlineTopicTitle:
          p === 8
            ? 'Chủ đề 1: Các tình huống phát bóng biên và ném phạt (kết hợp CĐ2 Bài 2)'
            : 'Chủ đề 2: Kĩ thuật chuyền bóng – Nhảy dừng, xoay trụ – Nhảy ném rổ',
        outlineLessonId: p === 8 ? 'g11_t1_b2' : 'g11_t2_b2',
        outlineLessonTitle:
          p === 8
            ? 'Bài 2: Các tình huống được phát bóng biên và ném phạt trong thi đấu môn Bóng rổ'
            : 'Bài 2: Kĩ thuật nhảy dừng bắt bóng và xoay chân trụ',
        integratedTheory: theory?.shortLabel,
        integratedTheoryTitle: theory?.title,
        integratedTheoryPoints: theory?.points,
        objectives: `${focusMap[idx]} Hiểu lợi thế chọn chân trụ khi nhảy dừng tiếp đất đồng thời hai chân và tránh phạm Luật chạy bước (Điều 25.1.1 – 25.1.2).`,
        warmupGame:
          'Trò chơi khởi động (SGK tr. 25): Chuyền bóng và ghi điểm (2 đội góc chéo sân, chuyền cho bạn chạy cắt dưới rổ ghi điểm luân phiên, mục tiêu 10 quả)',
        drills:
          p === 8
            ? [
                'Thực hành bố trí đội hình đứng tranh bóng bật bảng khi ném phạt (B1, B2, A1, A2, B3 cách nhau 1m theo Hình 9 SGK tr. 17)',
                'Thực hành phân vai trọng tài ra kí hiệu dừng đồng hồ có lỗi → công nhận điểm → báo số áo → loại lỗi → số quả ném phạt (Hình 4–8 SGK tr. 15–16)',
                'Tình huống thực tế: Ném phạt tuân thủ 5 giây không dẫm vạch kết hợp nhảy dừng bắt bóng bật bảng và xoay chân trụ thoát áp sát',
              ]
            : idx <= 4
              ? [
                  'Bài tập 1 (SGK tr. 28): Mô phỏng động tác nhảy dừng hai chân cùng lúc và xoay chân trụ 360° không bóng (trái – phải, trước – sau)',
                  'Bài tập 2 (SGK tr. 28): Tự tung bóng về trước 1–1,5m, bật nhảy dừng bắt bóng hình phễu, tiếp đất hai chân đồng thời rồi xoay chân trụ bảo vệ bóng',
                  'Sửa lỗi: tiếp đất lệch nhịp (1 chân trước 1 chân sau), nhấc/trượt chân trụ hoặc vung khuỷu tay rộng gây lỗi tấn công',
                ]
              : idx <= 6
                ? [
                    'Bài tập 3 (SGK tr. 28): Cặp đôi cách 4–5m thực hiện chuyền – chạy đón nhảy dừng bắt bóng ổn định trọng tâm',
                    'Bài tập 4 (SGK tr. 28): Kết hợp nhảy dừng bắt bóng, xoay chân trụ 2–3 lần (trước & sau) che bóng rồi chuyền lại cho bạn',
                    'Kiểm tra chéo theo cặp tiêu chí: giữ nguyên vị trí nửa trước bàn chân trụ khi xoay',
                  ]
                : [
                    'Bài tập 5 (SGK tr. 28): Nhảy dừng bắt bóng, xoay chân trụ 2 lần rồi thực hiện dẫn bóng di chuyển (bóng rời tay trước khi nhấc chân trụ)',
                    'Tình huống có đối thủ phòng thủ thụ động: nhảy dừng – xoay chân trụ mở góc chuyền hoặc đột phá',
                    'Tăng tốc độ thực hiện liên hoàn chuẩn bị liên kết sang bài Nhảy ném rổ',
                  ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 29): Ai xoay nhanh hơn (dẫn bóng tới bảng, chuyền đập bảng, nhảy dừng bắt bóng bật ra, xoay chân trụ ra sau chuyền về cho đồng đội)',
        applicationQuestions:
          p === 8
            ? [
                'Người thực hiện ném phạt phải tuân thủ những quy định nào theo Điều khoản 43.2.3? (SGK tr. 15–17)',
                'Mô tả chuỗi kí hiệu trọng tài khi xử lí một lỗi đánh tay trong lúc đối phương ném rổ thành công (SGK tr. 15–16).',
              ]
            : [
                'Vì sao kĩ thuật nhảy dừng bắt bóng giúp cầu thủ hạn chế phạm luật chạy bước và có lợi thế chọn chân trụ? (SGK tr. 30)',
                'Khi xoay chân trụ cần lưu ý những điểm gì để không phạm luật chạy bước và lỗi tấn công? (SGK tr. 30)',
              ],
      });
    } else if (p >= 15 && p <= 22) {
      const idx = p - 14; // 1..8
      const focusMap: Record<number, string> = {
        1: 'Tiết 15 (Học mới): Làm quen kĩ thuật nhảy ném rổ một tay trên vai — trục thẳng mũi chân–gối–vai–khuỷu tay–ngón trỏ, hình tay chữ "T", bật thẳng lên trên.',
        2: 'Tiết 16 (Luyện tập mô phỏng): Bài tập 1 SGK — Mô phỏng kĩ thuật nhảy ném rổ không bóng, giữ tay miết cổ tay 2–3 giây sau khi tiếp đất.',
        3: 'Tiết 17 (Ném điểm cố định): Bài tập 2 SGK — Nhảy ném vào điểm cố định trên bảng/tường cao 3,05m ở cự li 1m tập trung nhịp thả bóng ở điểm cao nhất.',
        4: 'Tiết 18 (Chính diện cự li gần): Bài tập 3 SGK — Nhảy ném rổ ở cự li 2–3m vị trí chính diện, kiểm soát góc vươn tay 45°–60° và xoáy ngược.',
        5: 'Tiết 19 (Đổi góc 45°): Bài tập 3 SGK (mở rộng) — Nhảy ném rổ cự li 2–3m tại hai góc 45° trái – phải kết hợp tiếp đất thẳng tại chỗ bật nhảy.',
        6: 'Tiết 20 (Kết hợp dẫn bóng tại chỗ): Bài tập 4 SGK — Dẫn bóng tại chỗ 2–3 nhịp, dừng bắt bóng và thực hiện nhảy ném rổ một tay trên vai.',
        7: 'Tiết 21 (Kết hợp dẫn bóng di chuyển): Bài tập 4 SGK (nâng cao) — Dẫn bóng di chuyển, nhảy dừng bắt bóng rồi bật nhảy ném rổ một tay trên vai.',
        8: 'Tiết 22 (Tổng hợp & Ôn KT GHK I): Ôn luyện tổng hợp Chủ đề 2 (Chuyền 1 tay bên hông/2 tay trên đầu, Nhảy dừng xoay trụ & Nhảy ném rổ) chuẩn bị kiểm tra giữa kì I.',
      };
      rows.push({
        period: p,
        week,
        ppctTitle: 'Kĩ thuật nhảy ném rổ một tay trên vai',
        topicId: 'g11_part2_topic2',
        outlineTopicTitle: 'Chủ đề 2: Kĩ thuật chuyền bóng – Nhảy dừng, xoay trụ – Nhảy ném rổ',
        outlineLessonId: 'g11_t2_b3',
        outlineLessonTitle: 'Bài 3: Kĩ thuật nhảy ném rổ một tay trên vai',
        objectives: `${focusMap[idx]} Thực hiện đúng nhịp bật nhảy thẳng đứng, thả bóng tại điểm cao nhất góc 45°–60° (không lao thân về trước) và tiếp đất khuỵu gối hoãn xung.`,
        warmupGame:
          'Trò chơi khởi động (SGK tr. 31): Xe lửa (đứng cách bảng 1–1,5m bật nhảy chuyền bóng vào bảng rồi vòng về cuối hàng, bạn kế tiếp nhảy bắt bóng bật bảng chuyền tiếp)',
        drills:
          idx <= 3
            ? [
                'Bài tập 1 (SGK tr. 33): Mô phỏng động tác nhảy ném rổ một tay trên vai không bóng, giữ cổ tay gập 2–3 giây sau tiếp đất kiểm tra trục tay',
                'Bài tập 2 (SGK tr. 33): Nhảy ném bóng vào điểm cố định trên bảng/tường cao 3,05m cự li 1m tạo xoáy ngược đều',
                'Sửa lỗi: thả bóng quá sớm khi chưa tới điểm cao nhất, che tầm nhìn mắt hoặc bật nhảy lao về phía trước',
              ]
            : idx <= 5
              ? [
                  'Bài tập 3 (SGK tr. 34): Nhảy ném rổ một tay trên vai cự li 2–3m tại vị trí chính diện và hai góc 45°',
                  'Phân hóa cự li: nhóm nữ/cơ bản 2–2,5m (bóng cỡ 6), nhóm nam/khá giỏi 3–4m (bóng cỡ 7)',
                  'Tập cặp đôi nhận xét tư thế tay phụ tạo chữ "T" và độ cân bằng khi tiếp đất',
                ]
              : [
                  'Bài tập 4 (SGK tr. 34): Phối hợp dẫn bóng tại chỗ/di chuyển → nhảy dừng bắt bóng → bật nhảy ném rổ một tay trên vai',
                  'Thực hành nhảy ném rổ có người phòng thủ giơ tay cản thụ động ở khoảng cách an toàn',
                  idx === 8
                    ? 'Ôn tập hệ thống 3 kĩ thuật Chủ đề 2 theo tiêu chí Rubric Kiểm tra giữa kì I'
                    : 'Thi đua nhóm đạt mục tiêu 5 quả nhảy ném trúng rổ liên tiếp',
                ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 34): Nhảy cao ném chuẩn (2 đội đứng quanh khu giới hạn, lần lượt nhảy ném từ vạch ném phạt, xoay vòng theo chiều kim đồng hồ trong 2–3 phút)',
        applicationQuestions: [
          'Kĩ thuật nhảy ném rổ một tay trên vai có ưu thế gì so với tại chỗ ném rổ khi gặp đối thủ phòng thủ áp sát? (SGK tr. 35)',
          'Vì sao khi thực hiện nhảy ném rổ cần bật nhảy và tiếp đất thẳng đứng tại cùng vị trí, không lao về phía trước? (SGK tr. 35)',
        ],
      });
    } else if (p === 23) {
      rows.push({
        period: 23,
        week,
        ppctTitle: 'Kiểm tra giữa kỳ I',
        topicId: 'g11_part2_assessment',
        outlineTopicTitle: 'Kiểm tra và đánh giá',
        outlineLessonId: 'g11_eval_ghk1',
        outlineLessonTitle: 'Kiểm tra giữa kỳ I',
        objectives:
          'Đánh giá kết quả học tập Chủ đề 2 (Chuyền 1 tay bên hông/2 tay trên đầu, Nhảy dừng bắt bóng & Xoay chân trụ, Nhảy ném rổ một tay trên vai) theo Thông tư 22/2021/TT-BGDĐT (Đạt / Chưa đạt).',
        warmupGame: 'Khởi động chung các khớp và chuyền – nhảy ném làm quen bảng rổ theo tổ',
        drills: [
          'Nội dung kiểm tra 1: Thực hiện liên hoàn Chuyền 1 tay bên hông (2 lần) & Chuyền 2 tay trên đầu (2 lần) kết hợp Nhảy dừng bắt bóng – Xoay chân trụ không phạm luật chạy bước',
          'Nội dung kiểm tra 2: Thực hiện 5 quả Nhảy ném rổ một tay trên vai cự li 2,5–3m đúng trục tay chữ "T", thả bóng điểm cao nhất và tiếp đất thăng bằng',
          'Chấm điểm Đạt / Chưa đạt theo Rubric GHK I Bóng rổ 11 và nhận xét trực tiếp cho từng HS',
        ],
        supplementaryGame: 'Đánh giá chéo theo tổ và công bố kết quả kiểm tra giữa kì I',
        applicationQuestions: [
          'Tự nhận xét điểm mạnh và lỗi kĩ thuật cần khắc phục trong phần nhảy dừng, xoay chân trụ và nhảy ném rổ.',
        ],
      });
    } else if (p >= 24 && p <= 31) {
      const idx = p - 23; // 1..8
      const focusMap: Record<number, string> = {
        1: 'Tiết 24 (Học mới): Làm quen động tác giả trước khi dẫn bóng (chân phải trụ, chân trái bước chéo trái 45° che bóng rồi đột ngột bước sang phải 45° dẫn bóng).',
        2: 'Tiết 25 (Học mới): Làm quen kĩ thuật dẫn bóng di chuyển đổi hướng 90° (dẫn chếch phải 45° → dừng xoay chân phải trụ bước chân trái sang trái 90° đổi sang tay trái).',
        3: 'Tiết 26 (Luyện tập cơ bản): Bài tập 1 & 2 SGK — Động tác giả tại chỗ không dẫn bóng và động tác giả kết hợp dẫn bóng 1 nhịp tại chỗ.',
        4: 'Tiết 27 (Luyện tập di chuyển): Bài tập 3 SGK — Thực hiện động tác giả rồi dẫn bóng di chuyển bứt tốc tới trước (bóng rời tay trước khi nhấc chân trụ).',
        5: 'Tiết 28 (Đổi tay tại chỗ): Bài tập 4 SGK — Dẫn bóng đổi tay tại chỗ liên tục (3–5 lần đổi tay), không ngửa bàn tay tránh luật hai lần dẫn bóng.',
        6: 'Tiết 29 (Đổi hướng theo còi): Bài tập 5 SGK — Phối hợp động tác giả với dẫn bóng di chuyển đổi hướng 90° theo hiệu lệnh còi/tín hiệu tay GV.',
        7: 'Tiết 30 (Có người phòng thủ): Vận dụng động tác giả & dẫn bóng đổi hướng vượt qua cọc nón và người phòng thủ 1×1 nửa sân.',
        8: 'Tiết 31 (Tổng hợp & Ôn KT CHK I): Hoàn thiện tổ hợp động tác giả + dẫn bóng đổi hướng chuẩn bị Kiểm tra cuối học kì I.',
      };
      rows.push({
        period: p,
        week,
        ppctTitle: 'Phối hợp động tác giả và kĩ thuật dẫn bóng',
        topicId: 'g11_part2_topic3',
        outlineTopicTitle: 'Chủ đề 3: Phối hợp động tác giả dẫn bóng và ném rổ',
        outlineLessonId: 'g11_t3_b1',
        outlineLessonTitle: 'Bài 1: Phối hợp động tác giả và kĩ thuật dẫn bóng',
        objectives: `${focusMap[idx]} Thực hiện nhịp nhàng động tác giả đánh lừa trọng tâm đối thủ và đổi tay – đổi hướng không phạm Luật chạy bước (Điều 25), Luật 2 lần dẫn bóng (Điều 24) và Luật 5 giây (Điều 27).`,
        warmupGame:
          'Trò chơi khởi động (SGK tr. 36): Dẫn bóng nhanh ném rổ chuẩn (dẫn từ vạch ném phạt sân sau A sang vạch B đổi bóng ném rổ rồi dẫn về A tiếp sức)',
        drills:
          idx <= 3
            ? [
                'Bài tập 1 (SGK tr. 39): Động tác giả tại chỗ không dẫn bóng (bước chéo 45° dồn trọng tâm, kéo bóng che ở hông đối diện)',
                'Bài tập 2 (SGK tr. 39): Phối hợp động tác giả rồi dẫn bóng 1 nhịp tại chỗ (kiểm tra kĩ quy tắc nhả bóng trước khi nhấc chân trụ)',
                'Sửa lỗi: nhấc chân trụ trước khi bóng rời tay (chạy bước) hoặc để bóng hở trước ngực dễ bị cướp',
              ]
            : idx <= 5
              ? [
                  'Bài tập 3 (SGK tr. 39): Động tác giả rồi dẫn bóng di chuyển bứt tốc về trước (cả hai bên phải – trái)',
                  'Bài tập 4 (SGK tr. 39): Dẫn bóng đổi tay tại chỗ (3–5 nhịp đổi tay, cổ tay mềm không ngửa lòng bàn tay)',
                  'Nhấn mạnh yếu tố đánh lừa bằng ánh mắt, vai và độ hạ thấp trọng tâm',
                ]
              : [
                  'Bài tập 5 (SGK tr. 39): Động tác giả kết hợp dẫn bóng di chuyển đổi hướng 90° theo hiệu lệnh còi/tín hiệu tay GV',
                  'Đấu tập 1×1 khu vực vòng 3 điểm: sử dụng động tác giả vượt người phòng thủ rồi đột phá',
                  idx === 8
                    ? 'Ôn tập theo tiêu chí Rubric Kiểm tra cuối học kì I (Động tác giả & Dẫn bóng đổi hướng qua 6 cọc)'
                    : 'Tăng dần tốc độ chuyển hướng và che bóng bằng thân người',
                ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 40): Vượt chướng ngại vật (dẫn bóng ziczac qua 6 cọc hình nón đặt trên 2 đường song song cách 2–3m, đổi tay tại mỗi cọc)',
        applicationQuestions: [
          'Để không phạm Luật chạy bước (Điều 25) khi làm động tác giả trước khi dẫn bóng, cần chú ý điều gì về thời điểm nhả bóng? (SGK tr. 41)',
          'Khi dẫn bóng di chuyển đổi hướng, vì sao không được ngửa lòng bàn tay đón bóng? (SGK tr. 41)',
        ],
      });
    } else if (p === 32) {
      rows.push({
        period: 32,
        week,
        ppctTitle: 'Kiểm tra cuối HKI',
        topicId: 'g11_part2_assessment',
        outlineTopicTitle: 'Kiểm tra và đánh giá',
        outlineLessonId: 'g11_eval_chk1',
        outlineLessonTitle: 'Kiểm tra cuối HKI',
        objectives:
          'Đánh giá tổng kết học kì I về Phối hợp động tác giả và kĩ thuật dẫn bóng đổi hướng (cùng khả năng tuân thủ Luật chạy bước, Luật 2 lần dẫn bóng) theo chuẩn Thông tư 22/2021/TT-BGDĐT.',
        warmupGame: 'Khởi động chung toàn thân và dẫn bóng đổi tay làm nóng cảm giác bóng theo hàng dọc',
        drills: [
          'Nội dung kiểm tra 1: Tại chỗ thực hiện động tác giả bước chéo 45° che bóng rồi bứt tốc dẫn bóng (đúng luật chân trụ)',
          'Nội dung kiểm tra 2: Dẫn bóng di chuyển đổi hướng qua hệ thống 6 cọc hình nón đặt so le (đổi tay tại mỗi cọc, mắt quan sát trước, không phạm luật 2 lần dẫn bóng)',
          'Ghi nhận kết quả Đạt / Chưa đạt theo Rubric cuối HKI và nhận xét hướng rèn luyện cho học kì II',
        ],
        supplementaryGame: 'Tổng kết thành tích học kì I và giới thiệu trọng tâm học kì II',
        applicationQuestions: [
          'Tự đánh giá sự tiến bộ của bản thân trong học kì I về khả năng dẫn bóng bằng cả hai tay và kiểm soát chân trụ.',
        ],
      });
    } else if (p >= 33 && p <= 40) {
      const idx = p - 32; // 1..8
      const focusMap: Record<number, string> = {
        1: 'Tiết 33 (Học mới): Làm quen kĩ thuật bước lên ném rổ (chân bên tay ném đặt phía sau → bước lên 1 bước đồng thời đưa bóng lên vai ném rổ góc 45°–60°).',
        2: 'Tiết 34 (Học mới): Làm quen động tác giả trước khi ném rổ (đưa bóng lên nhử đối thủ bật nhảy cản phá → kéo bóng xuống ngang thắt lưng rồi ném/bước lên ném).',
        3: 'Tiết 35 (Luyện tập mô phỏng): Bài tập 1 SGK — Mô phỏng bước lên ném rổ và động tác giả ném rổ không bóng đảm bảo nhịp liên tục không giật cục.',
        4: 'Tiết 36 (Thực hành bước lên ném): Bài tập 2 SGK — Thực hành bước lên ném rổ tại vị trí chính diện và hai góc 45° cự li trung bình (3–4,5m).',
        5: 'Tiết 37 (Phối hợp động tác giả): Bài tập 3 SGK — Phối hợp động tác giả nhử nhảy cản phá rồi thực hiện ném rổ / bước lên ném rổ.',
        6: 'Tiết 38 (Phối hợp dẫn bóng): Bài tập 4 SGK — Dẫn bóng di chuyển 2–3 bước, dừng bắt bóng kết hợp động tác giả và bước lên ném rổ.',
        7: 'Tiết 39 (Có người phòng thủ): Phối hợp nhận đường chuyền / dẫn bóng thực hiện động tác giả đánh lừa người phòng thủ 1×1 rồi bước lên ném rổ.',
        8: 'Tiết 40 (Hoàn thiện Chủ đề 3): Ôn tập liên hoàn động tác giả dẫn bóng, bước lên ném rổ và động tác giả trước khi ném rổ qua trò chơi "Chạy và ném".',
      };
      rows.push({
        period: p,
        week,
        ppctTitle: 'Kĩ thuật bước lên ném rổ và động tác giả trước khi ném rổ',
        topicId: 'g11_part2_topic3',
        outlineTopicTitle: 'Chủ đề 3: Phối hợp động tác giả dẫn bóng và ném rổ',
        outlineLessonId: 'g11_t3_b2',
        outlineLessonTitle: 'Bài 2: Kĩ thuật bước lên ném rổ và động tác giả trước khi ném rổ',
        objectives: `${focusMap[idx]} Tạo đà tăng lực ném rổ cự li trung bình – xa một cách nhịp nhàng và đánh lừa đối thủ phòng thủ hiệu quả (tuân thủ Điều 27 Luật 5 giây).`,
        warmupGame:
          'Trò chơi khởi động (SGK tr. 42): Tìm kho báu (ném rổ từ vạch ném phạt vào rổ mới được dẫn bóng ra vòng tròn giữa sân nhặt 1 cọc mang về)',
        drills:
          idx <= 3
            ? [
                'Bài tập 1 (SGK tr. 45): Mô phỏng kĩ thuật bước lên ném rổ (bước chân sau lên đồng thời nâng bóng qua vai) và động tác giả ném rổ không bóng',
                'Kiểm tra sự liên kết mượt giữa lực đạp bước chân sau với động tác duỗi tay miết bóng góc 45°–60°',
                'Sửa lỗi: bước chân lên xong mới dừng lại rồi mới ném (mất đà) hoặc nhấc chân trụ khi làm động tác giả',
              ]
            : idx <= 5
              ? [
                  'Bài tập 2 (SGK tr. 45): Thực hành bước lên ném rổ cự li 3–4,5m ở chính diện và góc 45° (phân hóa nam – nữ)',
                  'Bài tập 3 (SGK tr. 45): Phối hợp động tác giả ném rổ rồi thực hiện ném rổ tại chỗ hoặc bước lên ném rổ',
                  'Tập cặp đôi: 1 bạn đóng vai phòng thủ bật nhảy theo động tác giả để người ném căn đúng nhịp kéo bóng xuống và ném',
                ]
              : [
                  'Bài tập 4 (SGK tr. 45): Dẫn bóng di chuyển 2–3 bước → dừng bắt bóng → động tác giả ném rổ → bước lên ném rổ một tay trên vai',
                  'Tình huống 1×1 nửa sân: áp dụng động tác giả ném rổ để vượt qua đối thủ áp sát trong giới hạn Luật 5 giây (Điều 27)',
                  'Tổng hợp tỉ lệ ném trúng đích theo tổ và sửa lỗi lệch trục khuỷu tay',
                ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 46): Chạy và ném (chạy từ vạch ném phạt sân nhà sang vạch ném phạt sân trước nhặt bóng bước lên ném rổ, bạn kế tiếp thu bóng dẫn về đặt lại vạch)',
        applicationQuestions: [
          'Kĩ thuật bước lên ném rổ mang lại ưu điểm gì khi thực hiện ném bóng ở cự li trung bình và xa? (SGK tr. 46)',
          'Khi làm động tác giả trước khi ném rổ trước đối thủ kèm sát cần chú ý điều gì về ánh mắt, tư thế bóng và Luật 5 giây? (SGK tr. 46)',
        ],
      });
    } else if (p >= 41 && p <= 57) {
      const idx = p - 40; // 1..17
      const stageDesc =
        idx <= 3
          ? `Tiết ${p} (Giai đoạn 1 – Nguyên lí & Phối hợp 2 người cơ bản): Nắm nguyên lí Give-and-go (chuyền & thoát người), ưu – hạn chế của phối hợp 2 người; thực hành Bài tập 1 SGK (góc 45° + chính diện cắt rổ).`
          : idx <= 6
            ? `Tiết ${p} (Giai đoạn 2 – Di chuyển 2 người toàn sân): Bài tập 2 SGK — Phối hợp chuyền bóng di chuyển 2 người toàn sân kết thúc lên rổ/ném rổ (đảm bảo cự li song song, không chạy thẳng hàng có đối thủ ở giữa).`
            : idx <= 9
              ? `Tiết ${p} (Giai đoạn 3 – Tấn công nhanh 2 người): Bài tập 3 SGK — Phối hợp 2 người phản công nhanh (số 1 ném bật bảng bắt bóng → chuyền số 2 giữa sân → chạy cắt rổ đối diện nhận bóng ghi điểm).`
              : idx <= 12
                ? `Tiết ${p} (Giai đoạn 4 – Nguyên lí tam giác & Chạy số 8 không bóng 3 người): Nắm nguyên tắc tạo hình tam giác 3 người (không để đối thủ đứng trong tam giác); thực hành Bài tập 4 SGK (chạy số 8 không bóng).`
                : idx <= 15
                  ? `Tiết ${p} (Giai đoạn 5 – Phối hợp chạy chuyền số 8 nhóm 3 người toàn sân): Bài tập 5 SGK — Phối hợp chuyền bóng chạy số 8 nhóm 3 người toàn sân kết thúc ném rổ và biến thể có phòng thủ thụ động.`
                  : `Tiết ${p} (Giai đoạn 6 – Vận dụng đấu tập 3×3 & Ôn KT GHK II): Vận dụng chiến thuật tấn công phối hợp nhóm 2–3 người vào đấu tập 3×3 và ôn luyện bước lên ném rổ chuẩn bị Kiểm tra giữa kì II.`;

      rows.push({
        period: p,
        week,
        ppctTitle: 'Chiến thuật tấn công phối hợp nhóm 2 - 3 người',
        topicId: 'g11_part2_topic4',
        outlineTopicTitle: 'Chủ đề 4: Chiến thuật thi đấu cơ bản',
        outlineLessonId: 'g11_t4_b1',
        outlineLessonTitle: 'Bài 1: Chiến thuật tấn công phối hợp nhóm 2 – 3 người',
        objectives: `${stageDesc} Nắm rõ vai trò đấu thủ có bóng và không bóng (tạo khoảng trống, thoát kèm, tranh bật bảng, giữ hình tam giác 3 người).`,
        warmupGame:
          'Trò chơi khởi động (SGK tr. 47): Giành cờ (2 đội đánh số đứng biên cuối, nghe gọi số chạy ra vòng tròn giữa sân lấy bóng đội mình dẫn về rổ ghi điểm)',
        drills:
          idx <= 3
            ? [
                'Phân tích nguyên lí, ưu điểm và hạn chế của chiến thuật tấn công phối hợp 2 người (chuyền bóng & thoát người, tạo khoảng trống – SGK tr. 48–50)',
                'Bài tập 1 (SGK tr. 51): Phối hợp chuyền bóng 2 người (góc 45° và chính diện ngoài vạch 3 điểm) làm động tác giả cắt rổ ném rổ và đổi vị trí',
                'Sửa lỗi: đứng im sau khi chuyền bóng, chuyền không đón hướng chạy của đồng đội',
              ]
            : idx <= 6
              ? [
                  'Bài tập 1 (SGK tr. 51): Ôn nhanh phối hợp 2 người chuyền – cắt rổ hai bên cánh phải và trái',
                  'Bài tập 2 (SGK tr. 51): Phối hợp chuyền bóng di chuyển 2 người toàn sân lên rổ (không để đối thủ chen giữa đường chuyền)',
                  'Tăng dần tốc độ di chuyển và giảm số nhịp dẫn bóng (ưu tiên chuyền nhanh chính xác)',
                ]
              : idx <= 9
                ? [
                    'Bài tập 3 (SGK tr. 52): Phối hợp chuyền bóng 2 người tấn công nhanh (số 1 ném bật bảng/bắt bóng → chuyền số 2 giữa sân → chạy cắt rổ đối diện nhận lại bóng ghi điểm)',
                    'Phối hợp 2×1 và 2×2 nửa sân áp dụng chuyền – thoát người (Give-and-go)',
                    'Rèn phản xạ quan sát đồng đội không bóng và ra quyết định chuyền hay đột phá',
                  ]
                : idx <= 12
                  ? [
                      'Phân tích nguyên tắc phối hợp 3 người (luôn duy trì hình tam giác tấn công, không để đối thủ đứng lọt trong tam giác – SGK tr. 49–50)',
                      'Bài tập 4 (SGK tr. 53): Thực hành chạy số 8 không bóng nhóm 3 người (người chuyền chạy vòng sau lưng người nhận để mở khoảng trống)',
                      'Sửa lỗi: chạy chồng chéo làn di chuyển hoặc phá vỡ khoảng cách tam giác',
                    ]
                  : idx <= 15
                    ? [
                        'Bài tập 5 (SGK tr. 53): Phối hợp chạy chuyền bóng số 8 nhóm 3 người toàn sân và kết thúc ném rổ (H.5 SGK)',
                        'Đấu tập 3×2 và 3×3 nửa sân vận dụng phối hợp tam giác tấn công kết hợp động tác giả ném rổ',
                        'Đánh giá chéo khả năng di chuyển không bóng và bọc lót tranh bóng bật bảng',
                      ]
                    : [
                        'Ôn tập liên hoàn: Chạy chuyền số 8 nhóm 3 người toàn sân kết thúc bằng bước lên ném rổ / nhảy ném rổ',
                        'Đấu tập 3×3 áp dụng chiến thuật phối hợp nhóm 2–3 người có trọng tài học sinh',
                        idx === 17
                          ? 'Hệ thống hoá tiêu chí Rubric Kiểm tra giữa kì II (Bước lên ném rổ, Động tác giả ném rổ & Phối hợp tấn công 2–3 người)'
                          : 'Rút kinh nghiệm chiến thuật sau từng hiệp đấu 3×3 ngắn',
                      ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 54): Cùng nhau ghi điểm (đứng giữa sân biên dọc, dẫn bóng lên rổ 1 vào rồi dẫn sang rổ 2 ghi điểm, chuyền về cho đồng đội tính tổng thời gian)',
        applicationQuestions: [
          'Nêu ưu điểm, hạn chế của chiến thuật tấn công phối hợp 2 người và 3 người; vì sao 3 người cần giữ hình tam giác? (SGK tr. 55)',
          'Nhiệm vụ của đấu thủ không bóng và đấu thủ có bóng trong phối hợp tấn công nhóm là gì? (SGK tr. 50, 55)',
        ],
      });
    } else if (p === 58) {
      rows.push({
        period: 58,
        week,
        ppctTitle: 'Kiểm tra giữa kỳ 2',
        topicId: 'g11_part2_assessment',
        outlineTopicTitle: 'Kiểm tra và đánh giá',
        outlineLessonId: 'g11_eval_ghk2',
        outlineLessonTitle: 'Kiểm tra giữa kỳ 2',
        objectives:
          'Đánh giá năng lực thực hiện Kĩ thuật bước lên ném rổ, Động tác giả trước khi ném rổ và Chiến thuật tấn công phối hợp nhóm 2–3 người theo Thông tư 22/2021/TT-BGDĐT.',
        warmupGame: 'Khởi động chuyên môn và chạy chuyền 2–3 người làm nóng sân trước kiểm tra',
        drills: [
          'Nội dung kiểm tra 1: Thực hiện 5 quả Động tác giả kết hợp Bước lên ném rổ cự li 3,5–4m (nhịp bước đà mượt, không phạm luật chạy bước)',
          'Nội dung kiểm tra 2: Theo nhóm 3 HS thực hiện bài phối hợp chạy chuyền số 8 toàn sân (hoặc phối hợp tam giác 3 người) và kết thúc ném rổ',
          'Đánh giá Đạt / Chưa đạt theo Rubric GHK II Bóng rổ 11 và nhận xét tinh thần phối hợp đồng đội',
        ],
        supplementaryGame: 'Nhận xét kết quả kiểm tra giữa kì II và giới thiệu Chiến thuật phòng thủ khu vực',
        applicationQuestions: [
          'Nhóm em đã phối hợp giữ khoảng cách tam giác và di chuyển không bóng hiệu quả ở điểm nào, cần cải thiện điểm gì?',
        ],
      });
    } else if (p >= 59 && p <= 68) {
      const idx = p - 58; // 1..10
      const focusMap: Record<number, string> = {
        1: 'Tiết 59 (Học mới): Làm quen nguyên tắc Chiến thuật phòng thủ khu vực (đội hình 2–1–2 / 2–3 quanh khu giới hạn), ưu – hạn chế của thủ liên phòng.',
        2: 'Tiết 60 (Luyện tập di chuyển cơ bản): Bài tập 1 SGK — Di chuyển phòng thủ hàng ngang (tiến – lùi – phải – trái, giơ cao 2 tay, trọng tâm thấp).',
        3: 'Tiết 61 (Phối hợp di chuyển 5 người): Bài tập 2 SGK — Nhóm 5 người đứng đội hình 2–1–2 / 2–3 di chuyển lệch đồng bộ theo hiệu lệnh hướng bóng.',
        4: 'Tiết 62 (Kèm người có bóng & Không bóng): Thực hành nguyên tắc áp sát người có bóng trong khu vực (giơ 1 tay cao, ép Luật 5 giây) và tạo tam giác quan sát với người không bóng.',
        5: 'Tiết 63 (Phòng thủ 5×5 thụ động): Bài tập 3 SGK — Phòng thủ khu vực 5×5 nửa sân khi đội tấn công chuyền bóng qua lại quanh vòng 3 điểm.',
        6: 'Tiết 64 (Bọc lót & Cắt đường chuyền): Bài tập 3 SGK (nâng cao) — Rèn di chuyển bọc lót giữa 2 tuyến trên – dưới, ngăn đột phá vào khu giới hạn và cắt đường chuyền ngang.',
        7: 'Tiết 65 (Chuyển đổi công – thủ): Bài tập 4 SGK — Sau 5–7 đường chuyền, đội tấn công ném rổ rồi 2 đội chuyển đổi nhanh vai trò phòng thủ – tấn công.',
        8: 'Tiết 66 (Bắt bóng bật bảng & Phản công): Phối hợp phòng thủ khu vực 2–3 → bố trí cầu thủ thể hình tốt ở dưới tranh bật bảng → phát động tấn công nhóm 2–3 người.',
        9: 'Tiết 67 (Đấu tập 5×5): Bài tập 5 SGK — Đấu tập 5×5 áp dụng chiến thuật phòng thủ khu vực (thủ liên phòng) có trọng tài học sinh điều hành luật phát biên/ném phạt.',
        10: 'Tiết 68 (Hoàn thiện Chủ đề 4): Đấu tập 5×5 hoàn thiện vận hành thủ liên phòng 2–1–2 / 2–3 và rút kinh nghiệm chống đội ném trung bình – xa tốt.',
      };
      rows.push({
        period: p,
        week,
        ppctTitle: 'Chiến thuật phòng thủ khu vực (thủ liên phòng)',
        topicId: 'g11_part2_topic4',
        outlineTopicTitle: 'Chủ đề 4: Chiến thuật thi đấu cơ bản',
        outlineLessonId: 'g11_t4_b2',
        outlineLessonTitle: 'Bài 2: Chiến thuật phòng thủ khu vực (thủ liên phòng)',
        objectives: `${focusMap[idx]} Hiểu ưu – hạn chế của phòng thủ khu vực, biết dịch chuyển lệch theo bóng và giữ vững tam giác quan sát trong khu vực phụ trách.`,
        warmupGame:
          'Trò chơi khởi động (SGK tr. 56): Ai sẽ vượt qua? (hàng ngang sau vạch ném phạt tìm cách vượt qua người "Giữ nhà" đứng sau đường giữa sân)',
        drills:
          idx <= 3
            ? [
                'Phân tích sơ đồ đội hình phòng thủ khu vực 2–1–2 / 2–3 (H.9 SGK tr. 57), vai trò từng vị trí và ưu – hạn chế của thủ liên phòng',
                'Bài tập 1 (SGK tr. 59): Di chuyển phòng thủ hàng ngang theo hiệu lệnh tiến – lùi – phải – trái, hai tay mở cao chắn tầm nhìn chuyền/ném',
                'Bài tập 2 (SGK tr. 59): Nhóm 5 người đứng đúng vị trí khu vực, di chuyển lệch đồng bộ theo hướng bóng GV chỉ định',
              ]
            : idx <= 6
              ? [
                  'Thực hành phòng thủ người có bóng trong khu vực (giơ 1 tay cao, không đứng quá sát tránh bị đột phá; áp sát ép Luật 5 giây khi đối thủ hết dẫn bóng)',
                  'Bài tập 3 (SGK tr. 59): Phòng thủ khu vực 5×5 nửa sân khi đội tấn công chuyền bóng qua lại (H.10 SGK), rèn tam giác quan sát và cắt đường chuyền ngang',
                  'Sửa lỗi: bỏ khu vực phụ trách chạy đuổi theo bóng làm hở khoảng trống dưới rổ',
                ]
              : [
                  'Bài tập 4 (SGK tr. 60): Đội tấn công thực hiện 5–7 đường chuyền rồi ném rổ, hai đội tranh bóng bật bảng và chuyển đổi nhanh công – thủ',
                  'Bài tập 5 (SGK tr. 60): Đấu tập 5×5 nửa sân / toàn sân áp dụng chiến thuật phòng thủ khu vực (thủ liên phòng)',
                  'Tổ chức trọng tài học sinh bắt lỗi chạy bước, 5 giây, phát bóng biên và ném phạt đúng Luật FIBA 2022',
                ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 60): Bóng chuyền 6 (2 đội 5–7 người nửa sân; đội tấn công chuyền liên tiếp đủ 6 lần không dẫn bóng ghi điểm, đội phòng thủ cắt bóng đổi vai)',
        applicationQuestions: [
          'Nêu nguyên tắc di chuyển của 5 cầu thủ trong chiến thuật phòng thủ khu vực khi bóng luân chuyển từ cánh trái sang cánh phải (SGK tr. 61).',
          'Phân tích ưu điểm và hạn chế của chiến thuật phòng thủ khu vực (thủ liên phòng); nên áp dụng chiến thuật này khi gặp đối thủ như thế nào? (SGK tr. 61)',
        ],
      });
    } else if (p === 69) {
      rows.push({
        period: 69,
        week,
        ppctTitle: 'Ôn tập',
        topicId: 'g11_part2_assessment',
        outlineTopicTitle: 'Kiểm tra và đánh giá',
        outlineLessonId: 'g11_eval_review',
        outlineLessonTitle: 'Ôn tập cuối năm học',
        objectives:
          'Hệ thống hoá toàn bộ kiến thức – kĩ thuật – chiến thuật Bóng rổ 11 (Chuyền 1 tay bên hông/2 tay trên đầu, Nhảy dừng xoay trụ, Nhảy ném rổ, Động tác giả dẫn & ném rổ, Tấn công phối hợp 2–3 người, Phòng thủ khu vực và Luật phát biên – ném phạt) chuẩn bị kiểm tra cuối học kì II.',
        warmupGame: 'Khởi động toàn thân kết hợp trò chơi "Bóng chuyền 6" rèn chuyền và cắt bóng khu vực',
        drills: [
          'Ôn tập theo 4 trạm tổ: Trạm 1 (Chuyền bên hông/trên đầu & Nhảy dừng xoay trụ), Trạm 2 (Nhảy ném rổ & Bước lên ném rổ có động tác giả), Trạm 3 (Phối hợp chạy chuyền số 8 nhóm 3 người), Trạm 4 (Vận hành phòng thủ khu vực 2–3)',
          'Đấu tập 5×5 áp dụng đồng thời Tấn công phối hợp 2–3 người gặp Phòng thủ khu vực và thực hành kí hiệu trọng tài phát biên – ném phạt',
          'GV chốt tiêu chí kiểm tra cuối học kì II theo Thông tư 22/2021',
        ],
        supplementaryGame: 'Giao lưu mini 5×5 giữa các tổ (luân phiên đội nghỉ làm trọng tài)',
        applicationQuestions: [
          'Làm thế nào phối hợp hiệu quả giữa Phòng thủ khu vực, tranh bóng bật bảng và Tấn công nhóm 2–3 người trong một trận đấu 5×5?',
        ],
      });
    } else {
      // p === 70
      rows.push({
        period: 70,
        week,
        ppctTitle: 'Kiểm tra cuối học kỳ 2',
        topicId: 'g11_part2_assessment',
        outlineTopicTitle: 'Kiểm tra và đánh giá',
        outlineLessonId: 'g11_eval_chk2',
        outlineLessonTitle: 'Kiểm tra cuối học kỳ 2',
        objectives:
          'Đánh giá tổng kết cuối năm môn GDTC 11 – Bóng rổ về Chiến thuật phòng thủ khu vực (thủ liên phòng), khả năng vận dụng kĩ – chiến thuật trong đấu tập 5×5 và hiểu biết Luật phát bóng biên – ném phạt theo Thông tư 22/2021.',
        warmupGame: 'Khởi động chung các khớp, trượt ngang phòng thủ và chuyền – ném làm quen sân',
        drills: [
          'Nội dung kiểm tra 1: Đấu tập 5×5 nửa sân / toàn sân (5–7 phút/lượt) đánh giá năng lực vận hành Chiến thuật phòng thủ khu vực (giữ vị trí 2–1–2/2–3, dịch chuyển lệch theo bóng, tam giác quan sát, tranh bật bảng) và chuyển đổi tấn công',
          'Nội dung kiểm tra 2: Vấn đáp nhanh hoặc thực hành kí hiệu trọng tài về Luật phát bóng biên (Điều 17.3) và Ném phạt (Điều 43.2.3, vị trí đứng tranh bóng)',
          'Tổng kết đánh giá Đạt / Chưa đạt cả năm học theo Thông tư 22/2021 và biểu dương các HS tiến bộ',
        ],
        supplementaryGame: 'Tổng kết năm học Bóng rổ 11 và định hướng kế hoạch rèn luyện thể lực – dinh dưỡng mùa hè',
        applicationQuestions: [
          'Em sẽ áp dụng kiến thức về tập luyện trong môi trường nắng nóng/lạnh và 2 nguyên tắc dinh dưỡng thể thao như thế nào để rèn luyện sức khoẻ bền vững?',
        ],
      });
    }
  }

  const lessonMetaById = new Map(
    CURRICULUM_OUTLINE_11.flatMap((t) => t.lessons).map((l) => [l.id, l])
  );

  return rows.map((row) => {
    const lessonMeta = lessonMetaById.get(row.outlineLessonId);
    return {
      ...row,
      allocatedPeriodsLabel: lessonMeta?.allocatedPeriodsLabel || 'Theo PPCT Khối 11',
      lessonName: row.ppctTitle,
      isExam:
        row.period === 23 ||
        row.period === 32 ||
        row.period === 58 ||
        row.period === 69 ||
        row.period === 70,
    };
  });
}

export const PPCT_70_PERIODS_11: PPCTPeriod[] = buildPPCTPeriods11();

// ============================================================================
// Trình tạo Kế hoạch bài dạy (KHBD) chuẩn CV 5512 THPT — Bóng rổ 11 (KNTT)
// ============================================================================

export function buildPlanFromPPCTPeriod11(
  periodNum: number,
  options?: {
    educationLevel?: EducationLevel;
    subjectName?: string;
    layoutStyle?: LayoutStyle;
    schoolName?: string;
    teacherName?: string;
  }
): LessonPlan {
  const item =
    PPCT_70_PERIODS_11.find((p) => p.period === periodNum) || PPCT_70_PERIODS_11[0];
  const level: EducationLevel = options?.educationLevel || 'thpt';
  const isEval =
    item.period === 23 || item.period === 32 || item.period === 58 || item.period === 70;
  const now = new Date().toISOString();

  const theoryPointsBlock =
    item.integratedTheoryPoints && item.integratedTheoryPoints.length > 0
      ? `\n- Nội dung lí thuyết lồng ghép (${item.integratedTheoryTitle || item.integratedTheory}):\n  + ${item.integratedTheoryPoints.join('\n  + ')}`
      : '';

  const act2Title = item.integratedTheory
    ? 'Hoạt động 2: Hình thành kiến thức mới (Lồng ghép lí thuyết/Luật FIBA & Kĩ thuật)'
    : isEval
      ? 'Hoạt động 2: Phổ biến nội dung, tiêu chí & quy trình kiểm tra đánh giá'
      : 'Hoạt động 2: Hình thành kiến thức mới (Phân tích & Làm mẫu kĩ – chiến thuật)';

  const act2Content = item.integratedTheory
    ? `- Nội dung lí thuyết lồng ghép: ${item.integratedTheoryTitle || item.integratedTheory}.${theoryPointsBlock}\n- Trọng tâm thực hành/vận dụng: ${item.objectives}`
    : isEval
      ? `- Phổ biến yêu cầu kĩ – chiến thuật, thang đánh giá Đạt / Chưa đạt theo Thông tư 22/2021/TT-BGDĐT.\n- Quy định thứ tự kiểm tra theo tổ, tiêu chuẩn an toàn sân bãi và cách tự theo dõi kết quả.`
      : `- Phân tích cấu trúc động tác / sơ đồ chiến thuật theo SGK GDTC 11 – Bóng rổ (Kết nối tri thức).\n- GV làm mẫu toàn phần, phân đoạn chậm các giai đoạn (Tư thế chuẩn bị – Thực hiện – Kết thúc) và chỉ ra 2–3 lỗi sai thường gặp cùng cách tự khắc phục.`;

  return enrichPlanWithMilestoneAssessment({
    id: `plan_g11_p${item.period}_${Date.now()}`,
    createdAt: now,
    updatedAt: now,
    educationLevel: level,
    schoolName: options?.schoolName || 'TRƯỜNG THPT HUỲNH TẤN PHÁT',
    departmentName: 'TỔ: VẬT LÍ - GDTC',
    teacherName: options?.teacherName || 'Bồ Công Lâm',
    subjectName: options?.subjectName || 'Giáo dục thể chất (Bóng rổ 11)',
    gradeLevel: '11',
    lessonTitle: item.ppctTitle,
    ppctPeriod: item.period,
    executionWeek: item.week,
    periodCount: 1,
    layoutStyle: options?.layoutStyle || 'steps_table',
    showDigitalAiComp: true,
    showReflection: true,
    showSignatures: true,
    objKnowledge: `- ${item.objectives}${theoryPointsBlock}\n- Nhận biết được các lỗi sai thường gặp, nguyên nhân và cách tự sửa trong quá trình tập luyện, thi đấu Bóng rổ 11.`,
    objGeneralComp:
      '- Tự chủ và tự học: Chủ động quan sát kĩ thuật mẫu, tự điều chỉnh tư thế chân trụ, lực cổ tay và lượng vận động phù hợp thể trạng và điều kiện thời tiết.\n- Giao tiếp và hợp tác: Phối hợp nhịp nhàng theo cặp, nhóm 2–3 người và đội hình 5 người phòng thủ khu vực; giao tiếp khẩu lệnh rõ ràng trên sân.\n- Giải quyết vấn đề và sáng tạo: Linh hoạt sử dụng động tác giả, lựa chọn đường chuyền – cú ném và phương án bọc lót khu vực phù hợp từng tình huống thi đấu.',
    objSpecificComp:
      '- Năng lực chăm sóc sức khỏe: Biết thích nghi khi tập luyện trong môi trường nắng nóng/lạnh, áp dụng 2 nguyên tắc dinh dưỡng thể thao và khởi động – hồi tĩnh phòng tránh chấn thương.\n- Năng lực vận động cơ bản: Thực hiện đúng kĩ thuật chuyền 1 tay bên hông & 2 tay trên đầu, nhảy dừng bắt bóng & xoay chân trụ, nhảy ném rổ, động tác giả dẫn bóng đổi hướng, bước lên ném rổ và động tác giả ném rổ.\n- Năng lực hoạt động thể dục thể thao: Vận dụng hiệu quả chiến thuật tấn công phối hợp nhóm 2–3 người, chiến thuật phòng thủ khu vực (thủ liên phòng) và Luật phát bóng biên – ném phạt FIBA 2022.',
    objDigitalAiComp:
      '- Năng lực số: Khai thác video quay chậm phân tích 3 pha động tác, sơ đồ di chuyển chạy số 8 / phòng thủ khu vực số hoá và bảng theo dõi tiến bộ kĩ năng cá nhân.\n- Năng lực AI: Ứng dụng công cụ AI hỗ trợ biên soạn KHBD chuẩn CV 5512, cá nhân hoá bài tập bổ trợ và phát hiện lỗi chân trụ – góc ném.',
    objQualities:
      '- Chăm chỉ, tự giác rèn luyện thể lực và hoàn thành đủ định mức bài tập kĩ – chiến thuật.\n- Trung thực, tôn trọng Luật Bóng rổ FIBA 2022, công tâm khi thực hành kí hiệu trọng tài và đề cao tinh thần tập thể.',
    equipTeacher:
      '- Giáo án chuẩn CV 5512 THPT, còi, đồng hồ bấm giờ, 15–20 quả bóng rổ (cỡ 6 nữ, cỡ 7 nam), 6–12 cọc hình nón, áo pitch phân đội 2 màu, bảng chiến thuật, sân bóng rổ 28m × 15m.\n- SGK GDTC 11 – Bóng rổ (Kết nối tri thức) và thiết bị trình chiếu/máy tính bảng minh họa video kĩ – chiến thuật.',
    equipStudent:
      '- Trang phục thể thao thoáng mát đúng quy định, giày bóng rổ/thể thao bám sân tốt, nước uống cá nhân.\n- Chủ động xem trước nội dung SGK GDTC 11 và tích cực hợp tác trong các nhóm tập 2–5 người.',
    activities: [
      {
        id: 'act_1',
        title: 'Hoạt động 1: Mở đầu (Khởi động & Xác định nhiệm vụ)',
        duration: 8,
        objective:
          '- Làm nóng cơ thể, tăng độ linh hoạt các khớp (cổ tay, vai, hông, gối, cổ chân) giúp phòng tránh chấn thương.\n- Tạo tâm thế tích cực và xác định rõ mục tiêu tiết học Bóng rổ 11.',
        content: `- Nhận lớp, kiểm tra sĩ số, trang phục, sân bãi, thời tiết và tình trạng sức khoẻ học sinh.\n- Khởi động chung (xoay các khớp, căng cơ động) và khởi động chuyên môn với bóng.\n- ${item.warmupGame || 'Trò chơi khởi động bổ trợ phản xạ và di chuyển với bóng'}.`,
        product:
          '- Học sinh hoàn thành bài khởi động đủ biên độ, nhịp tim tăng dần phù hợp, sẵn sàng bước vào nội dung trọng tâm.',
        step1:
          '- GV tập hợp lớp 4 hàng ngang, phổ biến mục tiêu, nội dung và yêu cầu an toàn tiết học; giao cán sự điều khiển khởi động chung và phổ biến luật trò chơi khởi động.',
        step2:
          '- HS thực hiện nghiêm túc khởi động chung – chuyên môn và tích cực tham gia trò chơi khởi động theo đội hình quy định.',
        step3:
          '- GV quan sát thể trạng, nhắc nhở giữ trọng tâm thấp, khuỵu gối hoãn xung và giữ khoảng cách an toàn giữa các nhóm.',
        step4:
          '- GV nhận xét phần khởi động, biểu dương tổ thực hiện tốt và chuyển đội hình sang Hoạt động 2.',
      },
      {
        id: 'act_2',
        title: act2Title,
        duration: item.integratedTheory ? 12 : 10,
        objective: item.integratedTheory
          ? '- Nắm vững kiến thức chung / vai trò thể chất / Luật phát bóng biên & ném phạt FIBA 2022 được lồng ghép và hiểu rõ cấu trúc kĩ thuật trọng tâm tiết học.'
          : isEval
            ? '- Học sinh nắm rõ nội dung kiểm tra, tiêu chí Rubric Thông tư 22/2021 và trình tự thực hiện an toàn.'
            : `- Học sinh hiểu rõ nguyên lí, cấu trúc 3 giai đoạn và tình huống vận dụng của "${item.outlineLessonTitle}".`,
        content: act2Content,
        product: item.integratedTheory
          ? '- HS trả lời đúng câu hỏi trọng tâm về kiến thức chung / Luật phát biên – ném phạt và mô phỏng đúng nhịp kĩ thuật mới.'
          : isEval
            ? '- HS nắm vững quy trình, vị trí thực hiện và sẵn sàng bước vào phần kiểm tra.'
            : '- HS mô phỏng đúng tư thế chuẩn bị, nhịp chân trụ/tay và nêu được ít nhất 2 lỗi sai cần tránh.',
        step1: item.integratedTheory
          ? '- GV trình bày ngắn gọn, trực quan nội dung lí thuyết/Luật FIBA gắn với tình huống thi đấu; kết hợp làm mẫu chuẩn 2 lần (toàn phần & phân đoạn) phần kĩ thuật thực hành.'
          : '- GV sử dụng tranh/sơ đồ SGK GDTC 11, giảng giải ngắn gọn và làm mẫu toàn phần – phân đoạn chậm động tác trọng tâm.',
        step2:
          '- HS quan sát trực quan, trao đổi nhanh theo cặp/nhóm, sau đó đồng loạt mô phỏng động tác theo nhịp hô của GV (không bóng → có bóng).',
        step3:
          '- GV gọi 2–3 HS (hoặc 1 nhóm 2–3 người) thực hiện mẫu trước lớp; cả lớp quan sát nhận xét ưu điểm và lỗi cần sửa.',
        step4:
          '- GV chốt trọng tâm kĩ – chiến thuật, thống nhất khẩu lệnh tập luyện và quy tắc an toàn trước khi phân nhóm luyện tập.',
      },
      {
        id: 'act_3',
        title: isEval
          ? 'Hoạt động 3: Tổ chức kiểm tra, đánh giá thực hành'
          : 'Hoạt động 3: Luyện tập phân hóa',
        duration: item.integratedTheory ? 18 : 20,
        objective: isEval
          ? '- Tổ chức kiểm tra khách quan, công bằng, an toàn; đánh giá chính xác mức độ đạt yêu cầu cần đạt của từng học sinh.'
          : '- Hình thành và củng cố kĩ năng vận động / chiến thuật thi đấu theo tiến trình SGK GDTC 11 từ cơ bản đến nâng cao, phân hóa theo năng lực học sinh.',
        content:
          item.drills.map((d) => `- ${d}.`).join('\n') +
          (isEval
            ? '\n- Tổ chức nhóm chờ ôn luyện bổ trợ nhẹ nhàng, bảo đảm mọi HS duy trì mật độ vận động hợp lí.'
            : '\n- Phân hóa nhóm tập theo trình độ (nhóm cơ bản củng cố tư thế, chân trụ và độ chính xác; nhóm khá giỏi tăng tốc độ, cự li và tập có đối kháng).'),
        product: isEval
          ? '- Bảng kết quả Đạt / Chưa đạt theo Rubric Thông tư 22/2021 và nhận xét định hướng cải thiện cho từng học sinh.'
          : '- Học sinh hoàn thành đủ định mức bài tập theo nhóm năng lực, sửa được lỗi sai cá nhân và nâng cao hiệu quả phối hợp đồng đội.',
        step1: isEval
          ? '- GV công bố danh sách lượt kiểm tra, phân công khu vực kiểm tra chính và khu vực tự ôn cho các tổ chưa đến lượt.'
          : '- GV chia sân thành 4 khu vực theo năng lực, phổ biến khối lượng – cường độ lượt tập và giao nhiệm vụ cho nhóm trưởng điều hành.',
        step2: isEval
          ? '- HS lần lượt thực hiện nội dung kiểm tra theo đúng hiệu lệnh và quy chuẩn an toàn; các tổ còn lại quan sát và hỗ trợ nhặt bóng.'
          : '- HS tập luyện tuần tự theo chuỗi bài tập SGK 11 (cá nhân → cặp đôi → nhóm 3–5 người); các cặp dùng tiêu chí ngắn nhận xét sửa lỗi cho nhau.',
        step3:
          '- GV di chuyển bao quát sân, hỗ trợ chỉnh lỗi trực tiếp cho HS còn lúng túng; đại diện nhóm báo cáo kết quả và lỗi phổ biến vừa khắc phục.',
        step4: isEval
          ? '- GV tổng hợp kết quả kiểm tra, nhận xét ưu – nhược điểm chung của lớp và ghi nhận các HS cần kiểm tra bổ sung.'
          : '- GV đánh giá mức độ hoàn thành của các tổ, chuẩn hoá lại nhịp động tác/đội hình chiến thuật trước khi chuyển sang Hoạt động 4.',
      },
      {
        id: 'act_4',
        title: 'Hoạt động 4: Vận dụng, trò chơi bổ trợ & Hồi tĩnh',
        duration: 7,
        objective:
          '- Vận dụng kĩ – chiến thuật vừa học vào trò chơi thi đua / đấu tập thực tế.\n- Thực hiện thả lỏng tích cực đưa cơ thể về trạng thái hồi tĩnh và giao nhiệm vụ tự rèn luyện.',
        content: `${item.supplementaryGame ? `- ${item.supplementaryGame}.\n` : ''}- Câu hỏi vận dụng SGK GDTC 11 (KNTT):\n  + ${item.applicationQuestions.join('\n  + ')}\n- Thả lỏng tích cực (rũ cơ tay chân, kéo giãn nhẹ, hít thở sâu), nhận xét tiết học và dặn dò.`,
        product:
          '- Kết quả thi đua trò chơi giữa các đội; HS trả lời được câu hỏi vận dụng thực tiễn và nắm rõ nhiệm vụ tự tập luyện.',
        step1:
          '- GV phổ biến luật chơi an toàn, chia đội thi đua cân bằng và nêu câu hỏi vận dụng gắn với thi đấu Bóng rổ 11 / chăm sóc sức khoẻ.',
        step2:
          '- HS hào hứng tham gia trò chơi bổ trợ đúng luật; kết thúc trò chơi tập hợp đội hình giãn cách thực hiện thả lỏng toàn thân.',
        step3:
          '- GV mời 1–2 HS trả lời nhanh câu hỏi vận dụng SGK; các tổ tự đánh giá tinh thần hợp tác và ý thức kỉ luật.',
        step4:
          '- GV tổng kết tiết học, biểu dương cá nhân/tổ tiến bộ, dặn dò chuẩn bị cho tiết học tiếp theo và cho lớp giải tán.',
      },
    ],
    reflectionNote:
      'Tiết học bám sát Đề cương tổng thể, PPCT 70 tiết và SGK GDTC 11 – Bóng rổ (Kết nối tri thức). Lưu ý phân hóa cự li chuyền/ném và cường độ đối kháng phù hợp giữa nhóm nam – nữ.',
    approverTitle: 'TỔ TRƯỞNG CHUYÊN MÔN',
    approverName: 'Nguyễn Thị Hoa',
    approvalDate: 'Ngày ..... tháng ..... năm 2026',
  });
}

// ============================================================================
// Thư viện 7 Kĩ thuật & Chiến thuật trọng tâm Bóng rổ 11 (SGK KNTT)
// ============================================================================

export const TECHNIQUE_GUIDES_11: TechniqueGuide[] = [
  {
    id: 'tech11_side_overhead_pass',
    code: 'BR11-CĐ2-B1',
    title: 'Kĩ thuật chuyền bóng một tay bên hông & hai tay trên đầu (Lớp 11)',
    topic: 'Lớp 11 · CĐ2 Bài 1',
    periodsRange: 'Tiết 2 – 6',
    durationSec: 6.5,
    keyMetrics: ['Bước chéo 45° mở vai (bên hông)', 'Kéo sau đầu vòng cung (trên đầu)', 'Miết ngón gập cổ tay'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Đứng hai chân rộng bằng vai, gối hơi khuỵu, hai tay cầm bóng tự nhiên trước bụng, mắt quan sát vị trí đồng đội và khoảng cách với người phòng thủ phía trước.',
        cuePoints: [
          'Bị kèm sát ~1 cánh tay → chọn chuyền 1 tay bên hông',
          'Cần chuyền vượt tầm tay chắn phía trước → chọn chuyền 2 tay trên đầu',
        ],
      },
      {
        id: 'action',
        label: '2. Tạo đà & Đẩy bóng',
        description:
          '• Chuyền 1 tay bên hông: chân bên tay chuyền bước chéo lên góc 45°, mở vai đưa bóng sang ngang hông tạo đà, dùng lực vai – cánh tay đẩy bóng thẳng hoặc bật đất ngang tầm ngực, gập cổ tay miết ngón.\n• Chuyền 2 tay trên đầu: hai tay kéo bóng lên ra sau đầu tạo đà, gập cánh tay về trước gần duỗi thẳng rồi miết các ngón đẩy bóng bay vòng cung tới tầm trên đầu người nhận.',
        cuePoints: [
          'Bước chéo 45° mở góc thoát tầm tay người kèm khi chuyền bên hông',
          'Không hạ bóng thấp quá đầu khi chuẩn bị chuyền hai tay trên đầu',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Bàn tay miết theo hướng bóng đi, thu chân bước lui về tư thế chuẩn bị cân bằng, thả lỏng hai tay sẵn sàng di chuyển không bóng hỗ trợ đồng đội.',
        cuePoints: ['Nhanh chóng di chuyển tạo khoảng trống ngay sau khi bóng rời tay'],
      },
    ],
    commonErrors: [
      {
        error: 'Chuyền 1 tay bên hông bị đối thủ cản hoặc bóng đi lệch sang ngang',
        cause: 'Không bước chân chéo 45° mở vai tạo góc chuyền và thiếu động tác gập cổ tay miết ngón',
        fix: 'Tập bài tập 1 & 2 SGK có 1 bạn đứng giơ tay chắn phía trước để rèn góc bước 45° và điểm ra bóng',
      },
      {
        error: 'Chuyền 2 tay trên đầu bóng bay bổng chậm hoặc thiếu lực',
        cause: 'Kéo bóng quá sâu sau gáy làm cứng vai hoặc chỉ dùng lực cẳng tay mà không miết cổ tay',
        fix: 'Đặt bóng gọn trên trán – đỉnh đầu, phối hợp lực gập thân nhẹ và gập cổ tay dứt khoát',
      },
    ],
    sgkDrills: [
      'Bài tập 1 & 2 (SGK 11 tr. 22): Mô phỏng & dẫn bóng tại chỗ chuyền 1 tay bên hông',
      'Bài tập 3 & 4 (SGK 11 tr. 22–23): Mô phỏng & dẫn bóng tại chỗ chuyền 2 tay trên đầu',
      'Bài tập 5 (SGK 11 tr. 23): Dẫn bóng di chuyển, bắt bóng và chuyền bằng 1 trong 2 kĩ thuật',
      'Trò chơi bổ trợ (SGK 11 tr. 23): Vòng tròn thử thách (nhóm 10–12 người, 2 người giữa cắt bóng)',
    ],
  },
  {
    id: 'tech11_jumpstop_pivot',
    code: 'BR11-CĐ2-B2',
    title: 'Kĩ thuật nhảy dừng bắt bóng và xoay chân trụ (Lớp 11)',
    topic: 'Lớp 11 · CĐ2 Bài 2',
    periodsRange: 'Tiết 7 – 14',
    durationSec: 6.5,
    keyMetrics: ['Tiếp đất 2 chân đồng thời', 'Bắt bóng hình phễu', 'Xoay chân trụ 360° com-pa'],
    phases: [
      {
        id: 'prep',
        label: '1. Nhảy dừng bắt bóng',
        description:
          'Chạy đón hướng bóng bay, chủ động bật nhảy nhẹ hai tay vươn tạo hình phễu (ngón tay & chai tay tiếp xúc, không chạm lòng bàn tay), tiếp đất bằng cả hai bàn chân cùng một lúc và kéo bóng bảo vệ về trước bụng.',
        cuePoints: [
          'Tiếp đất đồng thời hai chân giúp tự do chọn bất kì chân nào làm chân trụ',
          'Hạ thấp trọng tâm hoãn xung ngay khi bàn chân chạm sân',
        ],
      },
      {
        id: 'action',
        label: '2. Xoay chân trụ 360°',
        description:
          'Giữ cố định nửa trước bàn chân trụ trên mặt sân như đầu kim com-pa; chân còn lại linh hoạt bước xoay vòng 360° (bước trước – sau, trái – phải) kéo thân và bóng né tầm với của đối thủ phòng thủ.',
        cuePoints: [
          'Tuyệt đối không kéo lê hoặc nhấc chân trụ (Điều 25.1.1 – 25.1.2)',
          'Khuỷu tay thu gọn bảo vệ bóng, không vung rộng gây lỗi tấn công',
        ],
      },
      {
        id: 'finish',
        label: '3. Mở hướng chuyền hoặc dẫn bóng',
        description:
          'Sau khi xoay tạo khoảng trống, giữ vững chân trụ để chuyền bóng/ném rổ hoặc nhả bóng xuống sân trước khi nhấc chân trụ nếu còn quyền dẫn bóng.',
        cuePoints: ['Luôn nhả bóng rời tay trước khi nhấc chân trụ khi khởi phát dẫn bóng'],
      },
    ],
    commonErrors: [
      {
        error: 'Tiếp đất lệch nhịp (1 chân trước, 1 chân sau) làm mất quyền tự chọn chân trụ',
        cause: 'Chạy quá nhanh không chủ động bật phanh hai chân cùng lúc',
        fix: 'Tập bài tập 1 & 2 SGK tự tung bóng ngắn rồi nghe tiếng hai đế giày chạm sân thành 1 tiếng "bịch" duy nhất',
      },
      {
        error: 'Phạm luật chạy bước khi xoay chân trụ hoặc khởi phát dẫn bóng',
        cause: 'Xoay bằng gót làm trượt chân trụ hoặc nhấc chân trụ trước khi bóng rời tay',
        fix: 'Đặt dấu phấn dưới mũi bàn chân trụ khi tập bài tập 4 & 5 SGK để kiểm soát điểm trụ cố định',
      },
    ],
    sgkDrills: [
      'Bài tập 1 & 2 (SGK 11 tr. 28): Mô phỏng không bóng & tự tung bóng tại chỗ nhảy dừng, xoay chân trụ',
      'Bài tập 3 (SGK 11 tr. 28): Cặp đôi tập nhảy dừng bắt bóng hai chân cùng lúc',
      'Bài tập 4 (SGK 11 tr. 28): Nhảy dừng bắt bóng kết hợp xoay chân trụ 2–3 lần rồi chuyền lại',
      'Bài tập 5 (SGK 11 tr. 28): Nhảy dừng, xoay chân trụ 2 lần rồi dẫn bóng di chuyển',
    ],
  },
  {
    id: 'tech11_jumpshot',
    code: 'BR11-CĐ2-B3',
    title: 'Kĩ thuật nhảy ném rổ một tay trên vai (Lớp 11)',
    topic: 'Lớp 11 · CĐ2 Bài 3',
    periodsRange: 'Tiết 15 – 22',
    durationSec: 6,
    keyMetrics: ['Trục thẳng & tay chữ "T"', 'Thả bóng tại điểm cao nhất', 'Góc 45°–60° tiếp đất thẳng'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị & Đưa bóng lên vai',
        description:
          'Hai chân rộng bằng vai, chân phải trước, chân trái ngang nửa sau chân phải; mũi chân – gối – vai – khuỷu tay – ngón trỏ thẳng mặt phẳng tâm rổ. Tay ném đỡ dưới bóng (ngón + chai tay), tay phụ bên cạnh tạo chữ "T", đưa bóng lên trên vai ngang tầm mắt (không che mắt).',
        cuePoints: [
          'Lòng bàn tay không chạm bóng, giữ khe hở nhẹ',
          'Mắt luôn nhìn rõ vành rổ qua khe dưới hoặc bên cạnh bóng',
        ],
      },
      {
        id: 'action',
        label: '2. Bật nhảy & Thả bóng ở điểm cao nhất',
        description:
          'Khuỵu gối bật nhảy thẳng đứng lên trên. Gần đạt điểm cao nhất trên không thì thả tay phụ, nâng khuỷu tay duỗi thẳng cánh tay góc 45°–60°, gập cổ tay miết các ngón cái – trỏ – giữa đẩy bóng bay vòng cung xoáy ngược vào rổ.',
        cuePoints: [
          'Thân người thăng bằng thẳng đứng trên không, không ngả lệch',
          'Thả bóng tại đỉnh điểm bật nhảy để vượt tầm cản phá của đối thủ',
        ],
      },
      {
        id: 'finish',
        label: '3. Tiếp đất thẳng tại chỗ & Hoãn xung',
        description:
          'Giữ cổ tay gập miết theo quỹ đạo bóng, tiếp đất thẳng đứng ngay tại vị trí bật nhảy (không lao về trước tránh lỗi tấn công), khuỵu hai gối hoãn xung mềm mại.',
        cuePoints: ['Giữ tư thế cổ tay gập 2–3 giây khi tập cơ bản để chuẩn hoá đường bóng'],
      },
    ],
    commonErrors: [
      {
        error: 'Bật nhảy lao người về phía trước dễ va chạm gây lỗi tấn công',
        cause: 'Dồn trọng tâm quá nhiều về mũi chân trước khi bật nhảy',
        fix: 'Đặt vạch mốc dưới mũi giày; yêu cầu bật lên và tiếp đất đúng ngay sau vạch mốc',
      },
      {
        error: 'Bóng bay phẳng, thiếu lực hoặc lệch sang bên tay phụ',
        cause: 'Thả bóng khi đang rơi xuống (qua điểm cao nhất) hoặc dùng tay phụ đẩy bóng',
        fix: 'Tập bài tập 2 SGK nhảy ném vào điểm cố định cao 3,05m cự li 1m tập trung miết bóng bằng 1 tay ở đỉnh bật nhảy',
      },
    ],
    sgkDrills: [
      'Bài tập 1 (SGK 11 tr. 33): Mô phỏng nhảy ném rổ giữ cổ tay gập 2–3 giây sau tiếp đất',
      'Bài tập 2 (SGK 11 tr. 33): Nhảy ném vào điểm cố định trên bảng/tường cao 3,05m cự li 1m',
      'Bài tập 3 (SGK 11 tr. 34): Nhảy ném rổ cự li 2–3m (chính diện trước rồi đổi sang hai góc 45°)',
      'Bài tập 4 (SGK 11 tr. 34): Kết hợp dẫn bóng tại chỗ/di chuyển → dừng bắt bóng → nhảy ném rổ',
    ],
  },
  {
    id: 'tech11_fake_dribble',
    code: 'BR11-CĐ3-B1',
    title: 'Phối hợp động tác giả và kĩ thuật dẫn bóng đổi hướng (Lớp 11)',
    topic: 'Lớp 11 · CĐ3 Bài 1',
    periodsRange: 'Tiết 24 – 31',
    durationSec: 6.5,
    keyMetrics: ['Bước giả chéo 45° che bóng', 'Đổi hướng 90° đổi tay', 'Nhả bóng trước khi nhấc trụ'],
    phases: [
      {
        id: 'prep',
        label: '1. Động tác giả trước khi dẫn bóng',
        description:
          'Giữ chân phải làm trụ, chân trái bước chéo sang trái góc 45°, dồn trọng tâm và ánh mắt về bên trái đồng thời kéo bóng về phía hông phải che bóng để đánh lừa đối thủ dịch chuyển theo.',
        cuePoints: [
          'Kéo bóng gọn bên hông che bóng khỏi tay đối thủ',
          'Chú ý Điều 27 (Luật 5 giây) khi bị kèm sát',
        ],
      },
      {
        id: 'action',
        label: '2. Bứt tốc dẫn bóng & Đổi hướng 90°',
        description:
          'Chuyển nhanh trọng tâm về chân phải, đưa chân trái bước sang phải 45°, lấy thân che bóng và nhả bóng dẫn trước khi nhấc chân trụ. Khi dẫn chếch phải 45° gặp cản trở: dừng ngắn, lấy chân phải sau làm trụ xoay người bước chân trái sang trái 90° đồng thời đổi sang tay trái dẫn bóng.',
        cuePoints: [
          'Tuyệt đối không ngửa lòng bàn tay khi đổi hướng (tránh Luật 2 lần dẫn bóng)',
          'Đẩy bóng chéo thấp ngang gối khi đổi sang tay đối diện',
        ],
      },
      {
        id: 'finish',
        label: '3. Tăng tốc thoát người kèm',
        description:
          'Hạ thấp vai bứt tốc trên làn di chuyển mới, mắt ngẩng cao quan sát đồng đội và rổ, giữ nhịp dẫn bóng ổn định bằng đầu ngón tay.',
        cuePoints: ['Biến tốc đột ngột sau nhịp đổi hướng 90° để cắt đuôi hậu vệ'],
      },
    ],
    commonErrors: [
      {
        error: 'Phạm luật chạy bước ở nhịp xuất phát sau động tác giả',
        cause: 'Nhấc chân trụ (chân phải) trước khi quả bóng rời tay dẫn xuống sân',
        fix: 'Tập bài tập 2 SGK (động tác giả + dẫn bóng 1 nhịp tại chỗ) với bạn tập kiểm tra chân trụ',
      },
      {
        error: 'Phạm luật dẫn bóng hai lần (ngửa tay bưng bóng) khi đổi hướng 90°',
        cause: 'Xoay cổ tay quá sâu xuống dưới đáy bóng khi chuyển từ tay phải sang tay trái',
        fix: 'Giữ bàn tay tiếp xúc mặt trên – bên của bóng, đẩy miết chéo dứt khoát trong bài tập 4 & 5 SGK',
      },
    ],
    sgkDrills: [
      'Bài tập 1 & 2 (SGK 11 tr. 39): Động tác giả tại chỗ không dẫn & động tác giả dẫn bóng 1 nhịp tại chỗ',
      'Bài tập 3 (SGK 11 tr. 39): Động tác giả rồi dẫn bóng di chuyển bứt tốc tới trước',
      'Bài tập 4 (SGK 11 tr. 39): Dẫn bóng đổi tay tại chỗ (3–5 lần đổi tay liên tục)',
      'Bài tập 5 (SGK 11 tr. 39): Động tác giả kết hợp dẫn bóng di chuyển đổi hướng theo còi',
    ],
  },
  {
    id: 'tech11_step_fakeshot',
    code: 'BR11-CĐ3-B2',
    title: 'Kĩ thuật bước lên ném rổ & Động tác giả trước khi ném rổ (Lớp 11)',
    topic: 'Lớp 11 · CĐ3 Bài 2',
    periodsRange: 'Tiết 33 – 40',
    durationSec: 6.5,
    keyMetrics: ['Giả nhử nhảy cản phá', 'Bước chân sau lấy đà', 'Nhịp liên tục góc 45°–60°'],
    phases: [
      {
        id: 'prep',
        label: '1. Động tác giả trước khi ném rổ',
        description:
          'Đứng chân trước – chân sau rộng bằng vai (chân bên tay ném đặt phía sau). Nhanh chóng đưa bóng lên ngang trán/vai kết hợp ánh mắt nhìn rổ như chuẩn bị ném thật để đánh lừa đối thủ bật nhảy cản phá, nhưng giữ chắc bóng không thả.',
        cuePoints: [
          'Chân trụ giữ cố định trên mặt sân khi làm động tác giả',
          'Không mất quá 5 giây khi bị đối thủ kèm sát (Điều 27)',
        ],
      },
      {
        id: 'action',
        label: '2. Thu bóng & Bước lên ném rổ',
        description:
          'Ngay khi đối thủ bật nhảy lỡ đà, kéo bóng gọn xuống ngang thắt lưng rồi lập tức bước chân sau (chân bên tay ném) lên 1 bước tạo đà, đồng thời đưa bóng lên trên vai thực hiện ném rổ một tay trên vai góc 45°–60° nhịp nhàng liên tục.',
        cuePoints: [
          'Chuyển động bước chân sau lên và đẩy tay ném phải liền mạch không giật cục',
          'Truyền lực từ bước chân đà → hông → vai → miết cổ tay tăng tầm ném xa',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc thăng bằng',
        description:
          'Gập cổ tay miết các ngón tạo xoáy ngược cho bóng, giữ thăng bằng trên hai chân hơi khuỵu gối và quan sát quỹ đạo bóng sẵn sàng tranh bật bảng.',
        cuePoints: ['Giữ trục vai hướng thẳng rổ suốt pha bước lên ném'],
      },
    ],
    commonErrors: [
      {
        error: 'Bước lên rồi dừng khựng lại mới ném làm mất lực đà',
        cause: 'Chưa phối hợp đồng thời nhịp bước chân sau lên với nhịp nâng bóng lên vai',
        fix: 'Tập bài tập 1 SGK mô phỏng theo nhịp đếm "1 (kéo bóng) – 2 (bước lên & ném liền mạch)"',
      },
      {
        error: 'Động tác giả quá hời hợt không đánh lừa được đối thủ',
        cause: 'Không đưa ánh mắt nhìn rổ hoặc chỉ nhích nhẹ tay mà không nâng gối/vai tự nhiên',
        fix: 'Tập bài tập 3 SGK có bạn tập đối diện chỉ bật nhảy khi thấy động tác giả giống ném thật',
      },
    ],
    sgkDrills: [
      'Bài tập 1 (SGK 11 tr. 45): Mô phỏng bước lên ném rổ & động tác giả trước khi ném rổ',
      'Bài tập 2 (SGK 11 tr. 45): Thực hành bước lên ném rổ cự li trung bình – xa',
      'Bài tập 3 (SGK 11 tr. 45): Phối hợp động tác giả rồi thực hiện ném rổ / bước lên ném rổ',
      'Bài tập 4 (SGK 11 tr. 45): Dẫn bóng 2–3 bước, dừng bắt bóng kết hợp động tác giả và bước lên ném rổ',
    ],
  },
  {
    id: 'tech11_group_offense',
    code: 'BR11-CĐ4-B1',
    title: 'Chiến thuật tấn công phối hợp nhóm 2 – 3 người (Lớp 11)',
    topic: 'Lớp 11 · CĐ4 Bài 1',
    periodsRange: 'Tiết 41 – 57',
    durationSec: 7.5,
    keyMetrics: ['Chuyền & thoát người (2 người)', 'Giữ hình tam giác (3 người)', 'Chạy chuyền số 8 toàn sân'],
    phases: [
      {
        id: 'prep',
        label: '1. Dàn đội hình & Tạo khoảng trống',
        description:
          'Phối hợp 2 người: đứng tách góc 45° và chính diện ngoài vạch 3 điểm (không đứng thẳng hàng có đối thủ ở giữa). Phối hợp 3 người: 3 đấu thủ luôn bố trí tạo thành hình tam giác cân đối và không để đối thủ đứng lọt vào trong tam giác.',
        cuePoints: [
          'Đấu thủ không bóng chủ động thoát kèm, mở góc chuyền thông thoáng',
          'Đấu thủ có bóng ưu tiên chuyền nhanh phản công khi đối thủ chưa kịp lui về',
        ],
      },
      {
        id: 'action',
        label: '2. Chuyền – Thoát người & Chạy số 8',
        description:
          '• Phối hợp 2 người (Give-and-go): chuyền bóng xong lập tức làm động tác giả chạy cắt nhanh về phía rổ nhận lại đường chuyền.\n• Phối hợp 3 người (Chạy số 8 toàn sân): người giữa chuyền cho 1 cánh rồi chạy vòng ra sau lưng người nhận để mở khoảng trống, luân phiên đan hình số 8 tiến nhanh về rổ đối phương.',
        cuePoints: [
          'Chuyền bóng đón trước hướng chạy 1–2 bước của đồng đội',
          'Hạn chế dẫn bóng chậm làm mất nhịp phối hợp tam giác',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc ghi điểm & Tranh bật bảng',
        description:
          'Người thoát xuống vị trí thuận lợi quyết đoán lên rổ 2 bước hoặc nhảy ném rổ; hai đồng đội còn lại di chuyển bọc lót phía ngoài và sẵn sàng tranh bóng bật bảng.',
        cuePoints: ['Luôn duy trì ít nhất 1 người bọc lót chống phản công ngược'],
      },
    ],
    commonErrors: [
      {
        error: 'Sau khi chuyền bóng đứng yên quan sát làm tắc nghẽn tấn công',
        cause: 'Thiếu thói quen di chuyển không bóng ngay sau khi bóng rời tay',
        fix: 'Quy định rõ trong Bài tập 1 & 4 SGK: "Chuyền xong chạy ngay" (chạy cắt rổ hoặc vòng sau lưng tạo hình số 8)',
      },
      {
        error: 'Ba người chạy co cụm phá vỡ hình tam giác nên dễ bị cắt bóng',
        cause: 'Không giữ cự li rộng hai cánh khi chạy số 8 toàn sân',
        fix: 'Đặt cọc đánh dấu 3 làn chạy (giữa – cánh trái – cánh phải) trong Bài tập 4 & 5 SGK',
      },
    ],
    sgkDrills: [
      'Bài tập 1 (SGK 11 tr. 51): Phối hợp chuyền bóng 2 người góc 45° & chính diện cắt rổ ném rổ',
      'Bài tập 2 & 3 (SGK 11 tr. 51–52): Phối hợp 2 người di chuyển toàn sân & tấn công nhanh 2 người',
      'Bài tập 4 (SGK 11 tr. 53): Chạy số 8 không bóng nhóm 3 người',
      'Bài tập 5 (SGK 11 tr. 53): Phối hợp chạy chuyền bóng số 8 nhóm 3 người toàn sân và ném rổ',
    ],
  },
  {
    id: 'tech11_zone_defense',
    code: 'BR11-CĐ4-B2',
    title: 'Chiến thuật phòng thủ khu vực / thủ liên phòng (Lớp 11)',
    topic: 'Lớp 11 · CĐ4 Bài 2',
    periodsRange: 'Tiết 59 – 68',
    durationSec: 7.5,
    keyMetrics: ['Đội hình 2–1–2 / 2–3', 'Dịch chuyển lệch theo bóng', 'Tam giác quan sát & bọc lót'],
    phases: [
      {
        id: 'prep',
        label: '1. Tổ chức đội hình 2–1–2 / 2–3',
        description:
          '5 cầu thủ phòng thủ bố trí quanh khu vực giới hạn (2 tuyến trên nhanh nhẹn cản ném xa/chuyền cánh; 3 tuyến dưới hoặc 1 giữa – 2 dưới thể hình tốt bảo vệ khu giới hạn và tranh bóng bật bảng). Mỗi người phụ trách 1 khu vực cố định.',
        cuePoints: [
          'Ưu điểm: ít tốn sức, bọc lót và bắt bóng bật bảng rất hiệu quả',
          'Hạn chế: dễ bị khai thác bởi đội ném trung bình/xa chính xác',
        ],
      },
      {
        id: 'action',
        label: '2. Dịch chuyển đồng bộ theo hướng bóng',
        description:
          'Khi bóng chuyển sang cánh nào, cả 5 người cùng dịch chuyển lệch đồng bộ về phía có bóng. Người ở khu vực bóng bước áp sát giơ 1 tay cao hạn chế ném/chuyền (ép Luật 5 giây khi đối thủ hết dẫn bóng); các vị trí không bóng duy trì tam giác quan sát cắt đường chuyền ngang khu vực.',
        cuePoints: [
          'Không đứng quá sát người còn quyền dẫn bóng tránh bị đột phá',
          'Không bỏ khu vực chạy đuổi theo 1 cầu thủ đối phương',
        ],
      },
      {
        id: 'finish',
        label: '3. Ngăn đột phá, Bắt bật bảng & Chuyển đổi',
        description:
          'Khép kín khoảng trống ngăn đối phương đột phá vào khu giới hạn, không để đối phương có thời gian ngắm rổ; khi đối thủ ném bóng lập tức chặn người tranh bóng bật bảng và chuyển đổi nhanh sang tấn công.',
        cuePoints: ['Giao tiếp khẩu lệnh liên tục giữa tuyến trên và tuyến dưới'],
      },
    ],
    commonErrors: [
      {
        error: 'Các cầu thủ đứng chết tại chỗ không dịch chuyển lệch khi bóng đổi cánh',
        cause: 'Hiểu nhầm phòng thủ khu vực là chỉ đứng im trong ô của mình',
        fix: 'Tập Bài tập 2 & 3 SGK: toàn khối 5 người trượt đồng bộ theo dây nối tưởng tượng mỗi khi bóng chuyền cánh',
      },
      {
        error: 'Để hở khoảng trống giữa 2 tuyến (vạch ném phạt) cho đối phương ngắm ném tự do',
        cause: 'Tuyến trên dâng quá cao còn tuyến dưới lùi quá sâu sát bảng rổ',
        fix: 'Rèn khẩu lệnh "Thu hẹp – Đóng giữa!" và bài tập 4 SGK chuyển đổi nhanh sau 5–7 đường chuyền',
      },
    ],
    sgkDrills: [
      'Bài tập 1 (SGK 11 tr. 59): Di chuyển phòng thủ hàng ngang (tiến – lùi – trái – phải, giơ cao 2 tay)',
      'Bài tập 2 (SGK 11 tr. 59): Nhóm 5 người di chuyển phòng thủ theo khu vực theo hiệu lệnh',
      'Bài tập 3 (SGK 11 tr. 59): Phòng thủ khu vực 5×5 nửa sân có đội tấn công chuyền bóng qua lại',
      'Bài tập 4 & 5 (SGK 11 tr. 60): Chuyển đổi công – thủ sau 5–7 đường chuyền & Đấu tập 5×5 thủ liên phòng',
    ],
  },
];

// ============================================================================
// Phiếu đánh giá (Rubric) Thông tư 22/2021 — Bóng rổ 11 (KNTT)
// ============================================================================

export const RUBRICS_11: EvaluationRubric[] = [
  {
    id: 'rubric11_pass_pivot_jumpshot',
    title: 'Phiếu đánh giá GHK I (Lớp 11): Chuyền bên hông/trên đầu, Nhảy dừng xoay trụ & Nhảy ném rổ',
    subject: 'Giáo dục thể chất (Bóng rổ 11)',
    techniqueTag: 'Lớp 11 · CĐ2 Bài 1, 2 & 3',
    criteria: [
      {
        id: 'c1',
        name: 'Kĩ thuật chuyền bóng một tay bên hông & hai tay trên đầu',
        weight: 30,
        levels: {
          excellent: 'Bước chéo 45° mở vai dứt khoát (bên hông), kéo bóng gọn sau đầu vòng cung (trên đầu), miết cổ tay đẩy bóng chuẩn xác.',
          good: 'Thực hiện đúng cấu trúc cả 2 kĩ thuật chuyền, đường bóng ổn định và đúng mục tiêu.',
          pass: 'Thực hiện được cả 2 kiểu chuyền ở tốc độ trung bình, còn hơi thiếu lực miết cổ tay.',
          fail: 'Sai tư thế tay/chân, bóng đi lệch hướng nhiều hoặc dùng lòng bàn tay đẩy bóng.',
        },
      },
      {
        id: 'c2',
        name: 'Kĩ thuật nhảy dừng bắt bóng & xoay chân trụ 360°',
        weight: 35,
        levels: {
          excellent: 'Nhảy dừng tiếp đất đồng thời hai chân êm, bắt bóng hình phễu chắc, xoay chân trụ com-pa linh hoạt không phạm lỗi chạy bước.',
          good: 'Nhảy dừng cân bằng, xoay chân trụ đúng luật và bảo vệ bóng tốt.',
          pass: 'Thực hiện được nhảy dừng và xoay chân trụ ở tốc độ chậm, đôi lúc hơi lệch nhịp tiếp đất.',
          fail: 'Thường xuyên nhấc/trượt chân trụ phạm luật chạy bước hoặc vung khuỷu tay rộng.',
        },
      },
      {
        id: 'c3',
        name: 'Kĩ thuật nhảy ném rổ một tay trên vai (cự li 2,5–3m)',
        weight: 35,
        levels: {
          excellent: 'Trục tay chuẩn chữ "T", bật thẳng đứng thả bóng ở điểm cao nhất góc 45°–60° xoáy ngược, tiếp đất thẳng và đạt ≥ 60% trúng rổ.',
          good: 'Tư thế tay và nhịp bật nhảy tốt, tiếp đất cân bằng, đạt 40%–59% trúng rổ/chạm vành ổn định.',
          pass: 'Thực hiện đúng trình tự nhảy ném cơ bản nhưng thời điểm thả bóng chưa thật cao hoặc đạt 20%–39%.',
          fail: 'Đẩy bóng hai tay, bật lao người về trước hoặc liên tục ném thiếu lực không chạm vành/bảng.',
        },
      },
    ],
  },
  {
    id: 'rubric11_fake_dribble',
    title: 'Phiếu đánh giá CHK I (Lớp 11): Phối hợp động tác giả và kĩ thuật dẫn bóng đổi hướng',
    subject: 'Giáo dục thể chất (Bóng rổ 11)',
    techniqueTag: 'Lớp 11 · CĐ3 Bài 1',
    criteria: [
      {
        id: 'c1',
        name: 'Động tác giả bước chéo 45° che bóng & Luật chạy bước',
        weight: 35,
        levels: {
          excellent: 'Động tác giả tự nhiên (mắt – vai – bước chéo 45°), kéo bóng che hông chắc, luôn nhả bóng trước khi nhấc chân trụ.',
          good: 'Thực hiện động tác giả rõ ràng, che bóng tốt và không phạm luật chạy bước.',
          pass: 'Thực hiện được động tác giả ở nhịp chậm, đôi lúc che bóng chưa kín.',
          fail: 'Nhấc chân trụ trước khi nhả bóng (chạy bước) hoặc không tạo được nhịp giả rõ rệt.',
        },
      },
      {
        id: 'c2',
        name: 'Kĩ thuật dẫn bóng di chuyển đổi hướng 90° & đổi tay qua 6 cọc',
        weight: 40,
        levels: {
          excellent: 'Hạ trọng tâm xoay trụ 90° đổi tay mượt bằng đầu ngón tay, mắt quan sát trước, vượt 6 cọc tốc độ cao không chạm cọc.',
          good: 'Đổi tay đổi hướng ổn định ở tốc độ khá, hiếm khi nhìn xuống bóng.',
          pass: 'Hoàn thành hết 6 cọc bằng hai tay nhưng tốc độ trung bình và còn cúi nhìn bóng.',
          fail: 'Ngửa tay phạm luật 2 lần dẫn bóng, mất kiểm soát bóng hoặc không đổi tay theo yêu cầu.',
        },
      },
      {
        id: 'c3',
        name: 'Tốc độ bứt phá, che bóng & Ý thức kỉ luật kiểm tra',
        weight: 25,
        levels: {
          excellent: 'Biến tốc rõ sau mỗi pha đổi hướng, chủ động dùng thân che bóng, tinh thần tự giác cao.',
          good: 'Tốc độ đều, tư thế an toàn và chấp hành nghiêm túc quy định sân tập.',
          pass: 'Hoàn thành đủ lượt kiểm tra ở mức độ cơ bản.',
          fail: 'Thiếu tích cực hoặc không hoàn thành lượt kiểm tra.',
        },
      },
    ],
  },
  {
    id: 'rubric11_stepshot_offense',
    title: 'Phiếu đánh giá GHK II (Lớp 11): Bước lên ném rổ, Động tác giả ném rổ & Tấn công nhóm 2–3 người',
    subject: 'Giáo dục thể chất (Bóng rổ 11)',
    techniqueTag: 'Lớp 11 · CĐ3 Bài 2 & CĐ4 Bài 1',
    criteria: [
      {
        id: 'c1',
        name: 'Động tác giả trước khi ném rổ & Kĩ thuật bước lên ném rổ',
        weight: 40,
        levels: {
          excellent: 'Động tác giả nhử nhảy thuyết phục, kéo bóng gọn và bước chân sau lên lấy đà ném liền mạch góc 45°–60°, đạt hiệu quả cao.',
          good: 'Phối hợp động tác giả và bước lên ném rổ khá mượt, đúng luật chân trụ, quỹ đạo bóng tốt.',
          pass: 'Thực hiện được trình tự nhưng còn hơi khựng giữa nhịp bước chân và nhịp ném.',
          fail: 'Phạm luật chạy bước, đẩy bóng hai tay hoặc không thực hiện được động tác giả.',
        },
      },
      {
        id: 'c2',
        name: 'Chiến thuật tấn công phối hợp nhóm 2–3 người (Chạy số 8 / Tam giác)',
        weight: 40,
        levels: {
          excellent: 'Luôn giữ hình tam giác thoáng, chuyền đón hướng chạy chính xác, chuyền xong di chuyển ngay (chạy số 8 mượt) và kết thúc tốt.',
          good: 'Phối hợp nhịp nhàng cùng đồng đội, đúng làn chạy số 8 và hoàn thành dứt điểm.',
          pass: 'Tham gia được chuỗi chuyền 2–3 người ở tốc độ trung bình, đôi lúc còn chậm thoát người.',
          fail: 'Chạy chồng chéo phá vỡ tam giác, đứng im sau khi chuyền hoặc làm rơi bóng nhiều lần.',
        },
      },
      {
        id: 'c3',
        name: 'Giao tiếp đồng đội & Phản xạ tranh bóng bật bảng',
        weight: 20,
        levels: {
          excellent: 'Giao tiếp khẩu lệnh chủ động, tích cực bọc lót và sẵn sàng tranh bật bảng sau cú ném.',
          good: 'Phối hợp tốt với nhóm, ý thức đồng đội rõ ràng.',
          pass: 'Hoàn thành nhiệm vụ vị trí cơ bản, giao tiếp còn ít.',
          fail: 'Thiếu hợp tác, xử lí cá nhân không theo chiến thuật nhóm.',
        },
      },
    ],
  },
  {
    id: 'rubric11_zone_defense',
    title: 'Phiếu đánh giá CHK II (Lớp 11): Phòng thủ khu vực (thủ liên phòng) & Luật phát biên – ném phạt',
    subject: 'Giáo dục thể chất (Bóng rổ 11)',
    techniqueTag: 'Lớp 11 · CĐ4 Bài 2 & Luật FIBA 2022',
    criteria: [
      {
        id: 'c1',
        name: 'Tổ chức vị trí đội hình 2–1–2 / 2–3 & Dịch chuyển lệch theo bóng',
        weight: 40,
        levels: {
          excellent: 'Giữ đúng khu vực phụ trách, dịch chuyển lệch đồng bộ nhịp nhàng theo bóng, bọc lót kín không để hở khu giới hạn.',
          good: 'Thực hiện đúng vị trí khu vực và dịch chuyển kịp thời theo hướng chuyền bóng của đối phương.',
          pass: 'Giữ được vị trí cơ bản nhưng phản xạ dịch chuyển lệch khi bóng đổi cánh còn hơi chậm.',
          fail: 'Bỏ vị trí chạy đuổi theo bóng làm vỡ đội hình thủ liên phòng hoặc đứng thẳng gối thụ động.',
        },
      },
      {
        id: 'c2',
        name: 'Kèm người có bóng (ép 5s), Tam giác quan sát & Chuyển đổi công – thủ',
        weight: 35,
        levels: {
          excellent: 'Áp sát hợp lí giơ 1 tay cao không để bị đột phá, giữ vững tam giác quan sát cắt chuyền và chuyển đổi phản công nhanh ngay khi bắt bật bảng.',
          good: 'Giữ khoảng cách phòng thủ tốt, quan sát được cả bóng và người không bóng trong khu vực.',
          pass: 'Thực hiện phòng thủ cơ bản, còn vài tình huống quên quan sát người không bóng.',
          fail: 'Liên tục để đối thủ đột phá tự do hoặc không tham gia tranh bóng bật bảng, chuyển đổi chậm.',
        },
      },
      {
        id: 'c3',
        name: 'Vận dụng Luật phát bóng biên (Đ.17.3), Ném phạt (Đ.43.2.3) & Kí hiệu trọng tài',
        weight: 25,
        levels: {
          excellent: 'Trình bày/thực hành chuẩn các quy định 5s phát biên – ném phạt, vị trí đứng tranh bóng và chuỗi kí hiệu trọng tài FIBA 2022.',
          good: 'Nắm đúng các quy định chính về phát bóng biên, ném phạt và thực hiện được các kí hiệu cơ bản.',
          pass: 'Nhận biết được tình huống phát biên và ném phạt thông thường trong đấu tập.',
          fail: 'Không nắm được quy định phát bóng biên, ném phạt hoặc thường xuyên vi phạm lỗi cơ bản.',
        },
      },
    ],
  },
];
