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
// Đề cương tổng thể môn GDTC 12 — Bóng rổ (SGK Kết nối tri thức, 70 tiết)
// ============================================================================

export const CURRICULUM_OUTLINE_12: OutlineTopic[] = [
  {
    id: 'g12_part1_general',
    partLabel: 'Phần một. Kiến thức chung',
    title: 'Sử dụng các yếu tố tự nhiên, dinh dưỡng để rèn luyện sức khoẻ và phát triển thể chất',
    allocatedPeriodsLabel: 'Lồng ghép trong Tiết 1 – 2',
    lessons: [
      {
        id: 'g12_p1_l1',
        title: 'Sử dụng các yếu tố tự nhiên, dinh dưỡng để rèn luyện sức khoẻ và phát triển thể chất',
        allocatedPeriodsLabel: 'Lồng ghép Tiết 1 – 2 (SGK tr. 4–10)',
        ppctPeriods: [1, 2],
        note: 'PPCT lồng ghép kiến thức chung về tập luyện ngoài trời/nước/địa hình tự nhiên và nguyên tắc dinh dưỡng thể thao (tỉ lệ 60–25–15) cùng Chủ đề 1 Bài 1.',
      },
    ],
  },
  {
    id: 'g12_part2_topic1',
    partLabel: 'Phần hai. Bóng rổ — Chủ đề 1',
    title: 'Những vấn đề chung (Vai trò, kế hoạch tập luyện & Luật 3×3 FIBA 2021)',
    allocatedPeriodsLabel: '5 tiết (Đề cương) · Lồng ghép PPCT Tiết 1 – 8',
    lessons: [
      {
        id: 'g12_t1_b1',
        title: 'Bài 1. Vai trò, ảnh hưởng của môn Bóng rổ đối với sức khoẻ và xã hội; Kế hoạch tập luyện môn Bóng rổ',
        allocatedPeriodsLabel: '2 tiết (Đề cương) · PPCT Tiết 1 – 4 (SGK tr. 11–14)',
        ppctPeriods: [1, 2, 3, 4],
        note: '6 vai trò sức khoẻ, 5 vai trò xã hội và quy trình 5 bước lập kế hoạch tập luyện bóng rổ cá nhân.',
      },
      {
        id: 'g12_t1_b2',
        title: 'Bài 2. Một số điều luật thi đấu bóng rổ 3×3 và phương pháp trọng tài',
        allocatedPeriodsLabel: '3 tiết (Đề cương) · PPCT Tiết 3 – 8 (SGK tr. 15–24)',
        ppctPeriods: [3, 4, 5, 6, 7, 8],
        note: 'Trích Luật Bóng rổ 3×3 FIBA 2021 (Điều 2, 8, 9, 16, 19, 41, 43, 45) và phương pháp trọng tài trước/sau.',
      },
    ],
  },
  {
    id: 'g12_part2_topic2',
    partLabel: 'Phần hai. Bóng rổ — Chủ đề 2',
    title: 'Kĩ thuật di chuyển và chuyền bóng',
    allocatedPeriodsLabel: '18 tiết (Đề cương) · PPCT Tiết 5 – 25',
    lessons: [
      {
        id: 'g12_t2_b1',
        title: 'Bài 1. Kĩ thuật di chuyển đổi hướng hình chữ V',
        allocatedPeriodsLabel: '6 tiết (Đề cương) · PPCT Tiết 5 – 12 (SGK tr. 25–31)',
        ppctPeriods: [5, 6, 7, 8, 9, 10, 11, 12],
        note: 'Tiết 5–8 lồng ghép Luật 3×3 & phương pháp trọng tài; Tiết 9–12 luyện tập hoàn thiện di chuyển chữ V nhận bóng và ném rổ.',
      },
      {
        id: 'g12_t2_b2',
        title: 'Bài 2. Kĩ thuật chặn người tranh bóng bật bảng',
        allocatedPeriodsLabel: '6 tiết · PPCT Tiết 13 – 18 (SGK tr. 32–37)',
        ppctPeriods: [13, 14, 15, 16, 17, 18],
        note: 'Kĩ thuật áp sát, xoay trụ, tì lưng – hông chiếm vị trí tranh bóng bật bảng (Box-out).',
      },
      {
        id: 'g12_t2_b3',
        title: 'Bài 3. Kĩ thuật chuyền bóng một tay trên cao',
        allocatedPeriodsLabel: '6 tiết · PPCT Tiết 20 – 25 (SGK tr. 38–43)',
        ppctPeriods: [20, 21, 22, 23, 24, 25],
        note: 'Chuyền xa một tay trên cao (cự li 3–5m đến 8–12m), phối hợp nhận bóng và ném rổ.',
      },
    ],
  },
  {
    id: 'g12_part2_topic3',
    partLabel: 'Phần hai. Bóng rổ — Chủ đề 3',
    title: 'Kĩ thuật ném rổ',
    allocatedPeriodsLabel: '16 tiết (Đề cương) · PPCT Tiết 26 – 41',
    lessons: [
      {
        id: 'g12_t3_b1',
        title: 'Bài 1. Kĩ thuật xoay người 180° ném rổ',
        allocatedPeriodsLabel: '8 tiết · PPCT Tiết 26 – 33 (SGK tr. 44–49)',
        ppctPeriods: [26, 27, 28, 29, 30, 31, 32, 33],
        note: 'Tấn công quay lưng về rổ, quan sát hướng rổ, lấy chân trụ xoay 180° và thực hiện ném rổ / nhảy ném rổ.',
      },
      {
        id: 'g12_t3_b2',
        title: 'Bài 2. Kĩ thuật ném bóng khi đứng dưới rổ',
        allocatedPeriodsLabel: '8 tiết (Đề cương) · PPCT Tiết 35 – 41 (SGK tr. 50–55)',
        ppctPeriods: [35, 36, 37, 38, 39, 40, 41],
        note: 'Đứng dưới rổ trục vai vuông góc bảng rổ, bật nhảy 2 chân miết bóng xoáy chạm bảng rổ bật xuống rổ.',
      },
    ],
  },
  {
    id: 'g12_part2_topic4',
    partLabel: 'Phần hai. Bóng rổ — Chủ đề 4',
    title: 'Chiến thuật thi đấu',
    allocatedPeriodsLabel: '24 tiết (Đề cương) · PPCT Tiết 42 – 68',
    lessons: [
      {
        id: 'g12_t4_b1',
        title: 'Bài 1. Chiến thuật tấn công nhanh',
        allocatedPeriodsLabel: '12 tiết · PPCT Tiết 42 – 53 (SGK tr. 56–61)',
        ppctPeriods: [42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53],
        note: 'Tấn công nhanh bằng 1 đường chuyền và 2 đường chuyền (đưa bóng về rổ đối phương trong 2–5 giây).',
      },
      {
        id: 'g12_t4_b2',
        title: 'Bài 2. Chiến thuật phòng thủ kèm người 1 – 1 nửa sân',
        allocatedPeriodsLabel: '12 tiết (Đề cương) · PPCT Tiết 55 – 68 (SGK tr. 62–68)',
        ppctPeriods: [55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68],
        note: 'Phòng thủ người có bóng (1 tay cao – 1 tay thấp) và người không bóng theo nguyên tắc tam giác quan sát.',
      },
    ],
  },
  {
    id: 'g12_part2_assessment',
    partLabel: 'Kiểm tra, đánh giá',
    title: 'Ôn tập và Kiểm tra, đánh giá môn Bóng rổ 12',
    allocatedPeriodsLabel: '7 tiết (Đề cương) · PPCT Tiết 19, 34, 54, 69, 70',
    lessons: [
      {
        id: 'g12_eval_ghk1',
        title: 'Kiểm tra giữa học kì I (Di chuyển đổi hướng chữ V & Chặn người bật bảng)',
        allocatedPeriodsLabel: 'Tiết 19 (Tuần 10)',
        ppctPeriods: [19],
      },
      {
        id: 'g12_eval_chk1',
        title: 'Kiểm tra cuối học kì I (Chuyền 1 tay trên cao & Xoay người 180° ném rổ)',
        allocatedPeriodsLabel: 'Tiết 34 (Tuần 17)',
        ppctPeriods: [34],
      },
      {
        id: 'g12_eval_ghk2',
        title: 'Kiểm tra giữa học kì II (Ném bóng dưới rổ & Chiến thuật tấn công nhanh)',
        allocatedPeriodsLabel: 'Tiết 54 (Tuần 27)',
        ppctPeriods: [54],
      },
      {
        id: 'g12_eval_review',
        title: 'Ôn tập cuối năm học (Tổng hợp kĩ – chiến thuật & Luật 3×3)',
        allocatedPeriodsLabel: 'Tiết 69 (Tuần 35)',
        ppctPeriods: [69],
      },
      {
        id: 'g12_eval_chk2',
        title: 'Kiểm tra cuối học kì II (Phòng thủ kèm người 1–1 nửa sân & Thi đấu 3×3)',
        allocatedPeriodsLabel: 'Tiết 70 (Tuần 35)',
        ppctPeriods: [70],
      },
    ],
  },
];

// ============================================================================
// Phân phối chương trình 70 tiết Khối 12 — Bóng rổ (35 tuần × 2 tiết/tuần)
// ============================================================================

interface IntegratedTheoryBlock12 {
  shortLabel: string;
  title: string;
  points: string[];
}

const INTEGRATED_THEORY_12: Record<number, IntegratedTheoryBlock12> = {
  1: {
    shortLabel: 'Sử dụng yếu tố tự nhiên để rèn luyện sức khoẻ (SGK tr. 4–6)',
    title: 'Phần một. Kiến thức chung — Sử dụng các yếu tố tự nhiên để rèn luyện sức khoẻ và phát triển thể chất (Mục 1, SGK tr. 4–6)',
    points: [
      'Tập luyện ngoài trời tại không gian xanh (công viên, sân thoáng khí): ánh sáng tự nhiên và không khí trong lành giúp giảm căng thẳng, hạ huyết áp, cải thiện chức năng hô hấp và tăng cường hệ miễn dịch.',
      'Tập luyện trong môi trường nước (bơi lội, đi bộ/chạy dưới nước): lực cản tự nhiên của nước giúp tăng sức mạnh cơ bắp toàn thân, nâng cao sức bền tim mạch mà ít gây áp lực lên khớp.',
      'Tập luyện trong địa hình tự nhiên: chạy lên dốc tăng sức mạnh chân & sức bền tim mạch; chạy xuống dốc rèn sức nhanh và phối hợp vận động; chạy/bật nhảy trên cát phát triển thể lực toàn diện.',
      'Nguyên tắc an toàn: luôn khởi động kĩ trước buổi tập, lựa chọn trang phục – giày phù hợp, tăng dần lượng vận động theo thể trạng để tránh chấn thương và sốc nhiệt.',
    ],
  },
  2: {
    shortLabel: 'Sử dụng dinh dưỡng & tính nhu cầu năng lượng hằng ngày (SGK tr. 7–10)',
    title: 'Phần một. Kiến thức chung — Sử dụng dinh dưỡng để rèn luyện sức khoẻ và phát triển thể chất (Mục 2, SGK tr. 7–10)',
    points: [
      'Nhóm chất sinh năng lượng: Chất bột đường (~60% năng lượng, 4 kcal/g); Chất béo (1–1,5 g/kg thể trọng, 20–35% năng lượng); Chất đạm động vật & thực vật (1,2–1,8 g/kg thể trọng, 4 kcal/g, 10–35% năng lượng).',
      'Vitamin & khoáng chất: Vitamin tan trong chất béo (A, D, E, K), vitamin tan trong nước (C, nhóm B) và khoáng chất đa lượng – vi lượng hỗ trợ chuyển hoá năng lượng và hồi phục cơ bắp.',
      'Phân bổ tỉ lệ mẫu 60–25–15 (VD HS nam bình thường cần ~2.015,7 kcal/ngày gồm ~302,4g tinh bột, ~56g chất béo, ~75,6g chất đạm); uống đủ nước trước, trong và sau buổi tập bóng rổ.',
      'Vận dụng: giải thích vì sao cần đa dạng hoá thực phẩm và tự tính nhu cầu dinh dưỡng hằng ngày của bản thân.',
    ],
  },
  3: {
    shortLabel: 'Vai trò, ảnh hưởng của môn Bóng rổ đối với sức khoẻ & xã hội (SGK tr. 11–12)',
    title: 'Chủ đề 1 – Bài 1: Vai trò, ảnh hưởng của môn Bóng rổ đối với sức khoẻ và xã hội (SGK tr. 11–12)',
    points: [
      '6 vai trò đối với sức khoẻ: (1) Tăng cường sức khoẻ tim mạch; (2) Tăng cường sức mạnh cơ bắp; (3) Cải thiện vóc dáng; (4) Cải thiện khả năng phối hợp vận động; (5) Giảm căng thẳng, mệt mỏi nhờ sản sinh endorphin, dopamine, serotonin; (6) Phòng chống bệnh tật, tăng miễn dịch.',
      '5 vai trò đối với xã hội: (1) Thúc đẩy giao lưu, hợp tác cộng đồng; (2) Góp phần nâng cao thể chất, tinh thần xã hội; (3) Thúc đẩy phát triển kinh tế (sản xuất dụng cụ, sân bãi, dịch vụ huấn luyện, truyền thông); (4) Thúc đẩy văn hoá – du lịch; (5) Giáo dục ý chí, lòng dũng cảm, tinh thần tập thể, nhẫn nại và kỉ luật.',
    ],
  },
  4: {
    shortLabel: 'Kế hoạch tập luyện Bóng rổ & Giới thiệu Luật 3×3 FIBA 2021 (SGK tr. 13–15)',
    title: 'Chủ đề 1 – Bài 1 & Bài 2: Lập kế hoạch tập luyện cá nhân và Khái quát sân, thời gian thi đấu Bóng rổ 3×3 (SGK tr. 13–17)',
    points: [
      'Quy trình 5 bước lập kế hoạch tập luyện bóng rổ: (1) Xác định mục đích tập luyện → (2) Xác định thời gian (tháng, tuần, buổi) → (3) Xây dựng các mục tiêu cụ thể → (4) Dự kiến nội dung, biện pháp tập luyện → (5) Đánh giá kết quả tập luyện.',
      'Điều 2 (Luật 3×3 FIBA 2021): Sân thi đấu kích thước 15 m (rộng) × 11 m (dài), vạch kẻ rộng 5 cm; có thể sử dụng nửa sân bóng rổ 5×5 tiêu chuẩn để thay thế.',
      'Điều 8: Trận đấu 3×3 kéo dài 10 phút chính thức (dừng đồng hồ khi bóng chết/ném phạt); đội ghi đủ 21 điểm trước trong giờ chính thức thắng ngay; hoà sau 10 phút thì nghỉ 1 phút đá hiệp phụ, đội ghi trước 2 điểm thắng.',
    ],
  },
  5: {
    shortLabel: 'Luật 3×3 FIBA 2021: Bắt đầu, Tính điểm & Thay người (Điều 9, 16, 19)',
    title: 'Chủ đề 1 – Bài 2: Luật Bóng rổ 3×3 — Bắt đầu trận đấu, Cách tính điểm & Thay người (SGK tr. 17–19)',
    points: [
      'Điều 9 (Bắt đầu trận đấu): Tung đồng xu chọn quyền kiểm soát bóng đầu trận hoặc hiệp phụ; mỗi đội phải có đủ 3 VĐV trên sân khi bắt đầu; HLV không được có mặt trên sân hay chỉ đạo từ xa.',
      'Điều 16 (Tính điểm): Ném bóng vào rổ từ trong vòng cung (vạch 2 điểm) = 1 điểm; từ ngoài vòng cung = 2 điểm; mỗi quả ném phạt thành công = 1 điểm.',
      'Điều 19 (Thay người): Thực hiện khi bóng chết, trước khi đổi bóng hoặc ném phạt; cầu thủ dự bị vào sân từ phía sau đường biên ngang đối diện bảng rổ sau khi chạm tay đồng đội rời sân, không cần báo trọng tài hay thư kí.',
    ],
  },
  6: {
    shortLabel: 'Luật 3×3 FIBA 2021: Lỗi cá nhân, Lỗi đồng đội & Ném phạt (Điều 41, 43)',
    title: 'Chủ đề 1 – Bài 2: Luật Bóng rổ 3×3 — Các lỗi và quy định ném phạt (SGK tr. 19–21)',
    points: [
      'Không truất quyền thi đấu theo số lỗi cá nhân thông thường (chỉ truất quyền khi mắc 2 lỗi phản tinh thần thể thao hoặc hành vi bạo lực).',
      'Phạm lỗi khi đối phương đang ném trượt: trong vòng cung → 1 quả phạt; ngoài vòng cung → 2 quả phạt; nếu ném vào → tính điểm + 1 quả phạt bổ sung.',
      'Lỗi đồng đội: từ lỗi thứ 7, 8, 9 → đối phương được 2 quả ném phạt; từ lỗi thứ 10 trở đi → 2 quả ném phạt và giữ quyền kiểm soát bóng. Lỗi kĩ thuật → 1 quả phạt. Tấn công quay lưng về rổ trong vòng cung ≥ 5 giây bị phạt phạm luật.',
    ],
  },
  7: {
    shortLabel: 'Phương pháp trọng tài 3×3: Phân công vị trí & Trách nhiệm (Điều 45)',
    title: 'Chủ đề 1 – Bài 2: Phương pháp trọng tài thi đấu bóng rổ 3×3 — Vị trí & Nhiệm vụ (SGK tr. 21–22)',
    points: [
      'Tổ trọng tài gồm 2 trọng tài chính (Trọng tài trước, Trọng tài sau) và tối đa 3 thư kí (đồng hồ thi đấu, đồng hồ 12 giây, biên bản).',
      'Trọng tài trước: đứng sau đường biên cuối phía cột rổ bên trái; phụ trách quan sát bóng ra biên cuối, biên dọc gần nhất, lỗi dưới rổ và hỗ trợ bắt lỗi tấn công/phòng thủ.',
      'Trọng tài sau: đứng gần đường biên cuối đối diện cột rổ bên phải; phụ trách bóng ra biên, kiểm soát đồng hồ thi đấu & đồng hồ 12 giây, ra kí hiệu tính điểm, giao bóng (check-ball) và điều hành ném phạt.',
    ],
  },
  8: {
    shortLabel: 'Thực hành kí hiệu trọng tài & điều hành đấu tập 3×3 (SGK tr. 22–24)',
    title: 'Chủ đề 1 – Bài 2: Thực hành hệ thống kí hiệu trọng tài và điều hành trận đấu 3×3 (SGK tr. 22–24)',
    points: [
      'Kí hiệu tay chuẩn FIBA: báo 1 điểm, 2 điểm, dừng đồng hồ (lỗi/bóng chết), lỗi cá nhân/đồng đội, lỗi 12 giây, lỗi chạy bước/dẫn bóng hai lần, đổi quyền kiểm soát bóng.',
      'Thực hành phân vai 2 trọng tài chính + thư kí điều hành trận đấu tập 3×3 (đội thua luân phiên làm trọng tài trận kế tiếp để mọi HS đều nắm luật).',
    ],
  },
};

function buildPPCTPeriods12(): PPCTPeriod[] {
  const rows: Array<Omit<PPCTPeriod, 'allocatedPeriodsLabel' | 'lessonName' | 'isExam'>> = [];

  for (let p = 1; p <= 70; p++) {
    const week = Math.ceil(p / 2);
    const theory = INTEGRATED_THEORY_12[p];

    if (p >= 1 && p <= 2) {
      const isP1 = p === 1;
      rows.push({
        period: p,
        week,
        ppctTitle:
          'Sử dụng các yếu tố tự nhiên, dinh dưỡng để rèn luyện sức khỏe và phát triển thể chất / Vai trò, ảnh hưởng của môn Bóng rổ đối với sức khỏe và xã hội; Kế hoạch tập luyện môn Bóng rổ',
        topicId: 'g12_part1_general',
        outlineTopicTitle: 'Phần một. Kiến thức chung & CĐ1 – Bài 1',
        outlineLessonId: 'g12_p1_l1',
        outlineLessonTitle:
          'Sử dụng các yếu tố tự nhiên, dinh dưỡng để rèn luyện sức khoẻ & Vai trò, kế hoạch tập luyện Bóng rổ',
        integratedTheory: theory.shortLabel,
        integratedTheoryTitle: theory.title,
        integratedTheoryPoints: theory.points,
        objectives: isP1
          ? 'Trình bày được tác dụng và cách sử dụng các yếu tố tự nhiên (không khí ngoài trời, nước, địa hình tự nhiên) trong tập luyện TDTT; nhận biết 6 vai trò của môn Bóng rổ đối với sức khoẻ.'
          : 'Biết nguyên tắc sử dụng dinh dưỡng thể thao (tỉ lệ 60–25–15, vitamin, khoáng chất, nước), thực hành tính nhu cầu năng lượng cá nhân; nắm được 5 vai trò của Bóng rổ đối với xã hội và lập kế hoạch tập luyện 01 tuần.',
        warmupGame: isP1
          ? 'Khởi động ngoài trời kết hợp trò chơi "Chuyền bóng tiếp sức theo nhóm"'
          : 'Khởi động chuyên môn khớp vai – cổ tay – gối kết hợp trò chơi "Tiếp sức dẫn bóng nhanh"',
        drills: isP1
          ? [
              'Thảo luận nhóm phân tích lợi ích tập luyện ngoài trời, môi trường nước và địa hình tự nhiên (chạy lên dốc, xuống dốc, trên cát)',
              'Phân tích 6 vai trò của Bóng rổ đối với sức khoẻ thể chất và tinh thần (SGK tr. 11)',
              'Thực hành khởi động bài bản ngoài trời và kiểm tra nhịp tim trước – sau vận động nhẹ',
            ]
          : [
              'Thực hành tính nhu cầu năng lượng & phân bổ 60% bột đường – 25% béo – 15% đạm theo bảng mẫu SGK tr. 9',
              'Thảo luận 5 vai trò của môn Bóng rổ đối với xã hội (giao lưu, kinh tế, văn hoá – du lịch, giáo dục)',
              'Thực hành lập bảng Kế hoạch tập luyện Bóng rổ cá nhân trong 01 tuần theo quy trình 5 bước (SGK tr. 13–14)',
            ],
        supplementaryGame: isP1
          ? 'Thi trả lời nhanh tình huống an toàn khi tập luyện ngoài trời & địa hình tự nhiên'
          : 'Trình bày & bình chọn "Bản kế hoạch tập luyện Bóng rổ 1 tuần khoa học nhất"',
        applicationQuestions: isP1
          ? [
              'Hãy nêu các lưu ý an toàn khi tập luyện thể thao ngoài trời hoặc trên địa hình dốc, cát.',
              'Tập luyện bóng rổ thường xuyên tác động tích cực đến hệ tim mạch và tâm lí như thế nào?',
            ]
          : [
              'Vì sao trong khẩu phần ăn hằng ngày cần đa dạng hoá các loại thực phẩm? (SGK tr. 10)',
              'Hãy lập kế hoạch tập luyện môn Bóng rổ cho bản thân trong thời gian 01 tuần (SGK tr. 14).',
            ],
      });
    } else if (p >= 3 && p <= 4) {
      const isP3 = p === 3;
      rows.push({
        period: p,
        week,
        ppctTitle:
          'Vai trò, ảnh hưởng của môn Bóng rổ đối với sức khoẻ và xã hội / Một số điều luật thi đấu bóng rổ 3×3 và phương pháp trọng tài',
        topicId: 'g12_part2_topic1',
        outlineTopicTitle: 'Chủ đề 1: Những vấn đề chung',
        outlineLessonId: isP3 ? 'g12_t1_b1' : 'g12_t1_b2',
        outlineLessonTitle: isP3
          ? 'Bài 1. Vai trò, ảnh hưởng của môn Bóng rổ & Kế hoạch tập luyện'
          : 'Bài 2. Một số điều luật thi đấu bóng rổ 3×3 và phương pháp trọng tài',
        integratedTheory: theory.shortLabel,
        integratedTheoryTitle: theory.title,
        integratedTheoryPoints: theory.points,
        objectives: isP3
          ? 'Củng cố kiến thức về vai trò của Bóng rổ đối với sức khoẻ – xã hội, hoàn thiện kế hoạch tập luyện cá nhân và tìm hiểu khái quát mô hình thi đấu Bóng rổ 3×3 FIBA 2021.'
          : 'Nắm vững quy trình 5 bước lập kế hoạch tập luyện và các điều luật nền tảng của Bóng rổ 3×3 (Điều 2 sân 15m×11m, Điều 8 thời gian 10 phút / 21 điểm, hiệp phụ 2 điểm).',
        warmupGame: isP3
          ? 'Chuyền bóng 2 tay trước ngực theo vòng tròn kết hợp gọi tên vai trò Bóng rổ'
          : 'Di chuyển quan sát các vạch sân 3×3 (vòng cung, biên cuối, khu giới hạn) theo hiệu lệnh còi',
        drills: isP3
          ? [
              'Trình bày, góp ý chéo bảng Kế hoạch tập luyện Bóng rổ cá nhân theo nhóm tổ (SGK tr. 13–14)',
              'So sánh nhanh đặc điểm thi đấu Bóng rổ 3×3 (nửa sân, nhịp độ cao) với Bóng rổ 5×5',
              'Thực hành khởi động di chuyển cơ bản và chuyền bắt bóng ôn tập đầu năm',
            ]
          : [
              'Đo đạc, nhận diện thực địa kích thước sân 3×3 (15m × 11m) và khu vực vòng cung 1 điểm / 2 điểm trên nửa sân 5×5',
              'Phân tích tình huống tính thời gian 10 phút chính thức, điều kiện thắng sớm 21 điểm và hiệp phụ ghi trước 2 điểm',
              'Bài tập bổ trợ: Thực hành các kí hiệu tay cơ bản của trọng tài 3×3 tại chỗ',
            ],
        supplementaryGame: isP3
          ? 'Chuyền bóng tiếp sức ôn tập cảm giác bóng đầu năm học'
          : 'Đố vui tình huống Luật Bóng rổ 3×3 (nhận diện nhanh 1 điểm, 2 điểm, hết giờ)',
        applicationQuestions: isP3
          ? [
              'Theo em, tập luyện và thi đấu bóng rổ có vai trò, ảnh hưởng đối với sức khoẻ và xã hội như thế nào? (SGK tr. 14)',
              'Khi lập kế hoạch tập luyện cần tuân thủ 5 bước nào để đạt hiệu quả?',
            ]
          : [
              'Kích thước sân thi đấu bóng rổ 3×3 là bao nhiêu? Có thể sử dụng sân nào để thay thế? (SGK tr. 24)',
              'Thời gian thi đấu chính thức của 1 trận 3×3 là bao nhiêu? Khi tỉ số đạt bao nhiêu thì kết thúc sớm? (SGK tr. 24)',
            ],
      });
    } else if (p >= 5 && p <= 12) {
      const idx = p - 4; // 1..8
      const hasTheory = Boolean(theory);
      const focusMap: Record<number, string> = {
        1: 'Tiết 5 (Học mới): Làm quen kĩ thuật di chuyển đổi hướng hình chữ V (góc 45° → khu giới hạn → cắt ra vạch 3 điểm); lồng ghép Luật 3×3 (Điều 9, 16, 19).',
        2: 'Tiết 6 (Học mới & Bổ trợ): Thực hiện đúng nhịp hạ trọng tâm, đạp chân phải đổi hướng đột ngột; lồng ghép Luật 3×3 về lỗi cá nhân, lỗi đồng đội & ném phạt (Điều 41, 43).',
        3: 'Tiết 7 (Luyện tập): Bài tập 1 & 2 SGK — Di chuyển chữ V ra biên 45° và thẳng hướng rổ nhận bóng; lồng ghép Phương pháp trọng tài trước/sau (Điều 45).',
        4: 'Tiết 8 (Luyện tập & Trọng tài): Phối hợp di chuyển chữ V nhận bóng ném rổ kết hợp thực hành kí hiệu trọng tài 3×3.',
        5: 'Tiết 9 (Củng cố kĩ thuật): Hoàn thiện biên độ hạ trọng tâm và tốc độ bật tách người phòng thủ khi di chuyển đổi hướng hình chữ V hai bên trái – phải.',
        6: 'Tiết 10 (Nâng cao phối hợp): Bài tập 3 SGK — Di chuyển chữ V nhận bóng, dẫn bóng đột phá và ném rổ (không có người phòng thủ → có người phòng thủ thụ động).',
        7: 'Tiết 11 (Vận dụng tình huống): Di chuyển chữ V thoát kèm có người phòng thủ chủ động 1×1 và phối hợp chuyền – cắt nhận bóng.',
        8: 'Tiết 12 (Hoàn thiện): Ôn tập tổng hợp kĩ thuật di chuyển đổi hướng hình chữ V kết hợp trò chơi "Di chuyển chữ V ném rổ" đánh giá quá trình.',
      };
      rows.push({
        period: p,
        week,
        ppctTitle: hasTheory
          ? 'Một số điều luật thi đấu bóng rổ 3×3 và phương pháp trọng tài / Kĩ thuật di chuyển đổi hướng hình chữ V'
          : 'Kĩ thuật di chuyển đổi hướng hình chữ V',
        topicId: 'g12_part2_topic2',
        outlineTopicTitle: 'Chủ đề 2: Kĩ thuật di chuyển và chuyền bóng',
        outlineLessonId: 'g12_t2_b1',
        outlineLessonTitle: 'Bài 1. Kĩ thuật di chuyển đổi hướng hình chữ V',
        integratedTheory: theory?.shortLabel,
        integratedTheoryTitle: theory?.title,
        integratedTheoryPoints: theory?.points,
        objectives: `${focusMap[idx]} Biết cách sử dụng kĩ thuật di chuyển không bóng đổi hướng đột ngột để thoát kèm, nhận bóng ở vị trí thuận lợi.`,
        warmupGame: 'Trò chơi khởi động (SGK tr. 26): Vượt sông (chạy đổi hướng vượt qua người canh gác giữa 2 đường biên cuối)',
        drills:
          idx <= 2
            ? [
                'Mô phỏng không bóng: Đứng góc 45° chạy vào khu vực giới hạn, hạ thấp trọng tâm, đạp mạnh bàn chân trụ đổi hướng chữ V chạy ngược ra ngoài vạch 3 điểm',
                'Bài tập 1 (SGK tr. 29): Di chuyển đổi hướng hình chữ V nhận bóng từ bạn chuyền ở góc 45° (2 hàng luân phiên)',
                hasTheory
                  ? 'Thực hành lồng ghép tình huống Luật Bóng rổ 3×3 & kí hiệu trọng tài tương ứng'
                  : 'Sửa lỗi: không nâng cao trọng tâm khi đổi hướng, bắt bóng kéo về trước bụng ở TTCB',
              ]
            : idx <= 5
              ? [
                  'Bài tập 1 (SGK tr. 29): Di chuyển đổi hướng hình chữ V nhận bóng hai bên phải – trái',
                  'Bài tập 2 (SGK tr. 29): Di chuyển đổi hướng hình chữ V tới vị trí thẳng hướng rổ ngoài vòng 3 điểm nhận bóng',
                  'Phân nhóm sửa lỗi đạp chân trụ trượt/yếu và tư thế kéo bóng trước bụng khi tiếp nhận',
                ]
              : [
                  'Bài tập 2 (SGK tr. 29): Di chuyển chữ V nhận bóng ở hai vị trí (góc 45° và thẳng hướng rổ)',
                  'Bài tập 3 (SGK tr. 29): Di chuyển chữ V nhận bóng kết hợp dẫn bóng ném rổ (tăng dần từ không có đến có người phòng thủ)',
                  'Phối hợp 2×2 nửa sân áp dụng di chuyển chữ V mở khoảng trống nhận bóng',
                ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 30): Di chuyển chữ V ném rổ (2 đội thi đua ghi đủ 10 điểm hoặc nhiều điểm hơn trong 2–3 phút)',
        applicationQuestions: [
          'Khi thực hiện kĩ thuật di chuyển đổi hướng hình chữ V cần lưu ý những điểm gì? (SGK tr. 31)',
          'Kĩ thuật di chuyển đổi hướng hình chữ V thường được sử dụng trong những tình huống nào khi thi đấu? (SGK tr. 31)',
        ],
      });
    } else if (p >= 13 && p <= 18) {
      const idx = p - 12; // 1..6
      const focusMap: Record<number, string> = {
        1: 'Tiết 13 (Học mới): Làm quen kĩ thuật chặn người tranh bóng bật bảng (Box-out) — hạ trọng tâm, áp sát, xoay trụ, tì lưng và hông.',
        2: 'Tiết 14 (Luyện tập cơ bản): Bài tập 1 & 2 SGK — Mô phỏng động tác không người và tập chặn người với đối tác đứng đối diện.',
        3: 'Tiết 15 (Luyện tập có di chuyển): Bài tập 3 SGK — Di chuyển chặn người trong tình huống phòng thủ người tấn công không bóng.',
        4: 'Tiết 16 (Tình huống ném rổ): Bài tập 4 SGK — Chặn người tranh bóng bật bảng ngay khi người tấn công thực hiện ném rổ.',
        5: 'Tiết 17 (Phối hợp nhóm 3 người): Bài tập 5 SGK — Phối hợp 3 người (2 góc & thẳng rổ) chặn người tranh bóng bật bảng và xoay vòng.',
        6: 'Tiết 18 (Tổng hợp & Chuẩn bị KT GHK I): Ôn tập kết hợp di chuyển đổi hướng hình chữ V và chặn người tranh bóng bật bảng.',
      };
      rows.push({
        period: p,
        week,
        ppctTitle: 'Kĩ thuật chặn người tranh bóng bật bảng',
        topicId: 'g12_part2_topic2',
        outlineTopicTitle: 'Chủ đề 2: Kĩ thuật di chuyển và chuyền bóng',
        outlineLessonId: 'g12_t2_b2',
        outlineLessonTitle: 'Bài 2. Kĩ thuật chặn người tranh bóng bật bảng',
        objectives: `${focusMap[idx]} Thực hiện đúng trình tự áp sát – xoay trụ – tì lưng hông hợp lệ (không phạm lỗi đẩy/kéo) để chiếm vị trí bắt bóng bật bảng.`,
        warmupGame:
          'Trò chơi khởi động (SGK tr. 32): Chuyền bóng tiếp sức (đạt mục tiêu 30 hoặc 50 lần chuyền giữa hai vạch quy định)',
        drills:
          idx <= 2
            ? [
                'Bài tập 1 (SGK tr. 34): Mô phỏng kĩ thuật chặn người tranh bóng bật bảng không người theo nhịp hô GV',
                'Bài tập 2 (SGK tr. 34): Mô phỏng động tác áp sát – xoay trụ – tì lưng hông với người đứng đối diện',
                'Nhắc lỗi an toàn: giữ trụ vững, dang khuỷu tay tự nhiên không xô đẩy hay kéo áo đối phương',
              ]
            : idx <= 4
              ? [
                  'Bài tập 3 (SGK tr. 34): Di chuyển chặn người trong tình huống phòng thủ người tấn công không bóng',
                  'Bài tập 4 (SGK tr. 35): Chặn người trong tình huống phòng thủ người ném rổ và bật nhảy bắt bóng bật bảng bằng 2 tay',
                  'Chia cặp đổi vai tấn công – phòng thủ quan sát góc xoay chân trụ',
                ]
              : [
                  'Bài tập 5 (SGK tr. 35): Phối hợp 3 người chặn người tranh bóng bật bảng tại 2 góc 45° và vị trí thẳng rổ (xoay ngược chiều kim đồng hồ)',
                  'Đấu tập 3×3 nửa sân chú trọng nhiệm vụ Box-out ngay khi bóng rời tay người ném',
                  idx === 6
                    ? 'Hệ thống hoá tiêu chí kiểm tra giữa HK I (Di chuyển chữ V & Chặn người bật bảng)'
                    : 'Củng cố phản xạ chuyển đổi trạng thái ngay sau khi bắt được bóng bật bảng',
                ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 36): Bảo vệ bóng (giới hạn 3–5 giây săn bóng, rèn thăng bằng tì đè đúng luật không xô đẩy)',
        applicationQuestions: [
          'Người phòng thủ sẽ thực hiện kĩ thuật chặn người tranh bóng bật bảng trong trường hợp nào? (SGK tr. 37)',
          'Vì sao khi thực hiện kĩ thuật chặn người tranh bóng bật bảng, người phòng thủ cần phải áp sát người tấn công? (SGK tr. 37)',
        ],
      });
    } else if (p === 19) {
      rows.push({
        period: p,
        week,
        ppctTitle: 'Kiểm tra giữa học kỳ 1',
        topicId: 'g12_part2_assessment',
        outlineTopicTitle: 'Kiểm tra, đánh giá',
        outlineLessonId: 'g12_eval_ghk1',
        outlineLessonTitle: 'Kiểm tra giữa học kì I',
        objectives:
          'Đánh giá năng lực thực hiện Kĩ thuật di chuyển đổi hướng hình chữ V và Kĩ thuật chặn người tranh bóng bật bảng theo Thông tư 22/2021/TT-BGDĐT (mức Đạt / Chưa đạt).',
        warmupGame: 'Khởi động chung toàn thân và chạy nhẹ kết hợp đổi hướng không bóng theo tổ',
        drills: [
          'Nội dung kiểm tra 1: Thực hiện liên hoàn Kĩ thuật di chuyển đổi hướng hình chữ V góc 45° nhận bóng và kết thúc về TTCB (2 lượt/HS)',
          'Nội dung kiểm tra 2: Thực hiện Kĩ thuật chặn người tranh bóng bật bảng trong tình huống có đối tác (áp sát – xoay trụ – tì lưng hông – bắt bóng bật bảng)',
          'Đánh giá theo Rubric Thông tư 22/2021 (Tư thế trọng tâm, độ chính xác nhịp chân trụ, không phạm lỗi đẩy/kéo)',
        ],
        supplementaryGame: 'Đánh giá chéo theo tổ và công bố kết quả kiểm tra giữa học kì I',
        applicationQuestions: [
          'Tự nhận xét điểm mạnh và lỗi kĩ thuật cần khắc phục sau bài kiểm tra giữa học kì I.',
        ],
      });
    } else if (p >= 20 && p <= 25) {
      const idx = p - 19; // 1..6
      const focusMap: Record<number, string> = {
        1: 'Tiết 20 (Học mới): Làm quen Kĩ thuật chuyền bóng một tay trên cao — TTCB chân trước chân sau góc 90°, đưa bóng vòng cung sau đầu.',
        2: 'Tiết 21 (Luyện tập cự li gần): Bài tập 1 & 2 SGK — Mô phỏng động tác không bóng và chuyền bóng một tay trên cao cự li gần (3–5m).',
        3: 'Tiết 22 (Phối hợp chuyền): Bài tập 3 SGK — Thực hiện luân phiên chuyền 2 tay trước ngực và chuyền 1 tay trên cao cự li 3–5m.',
        4: 'Tiết 23 (Tăng cự li): Bài tập 4 SGK — Chuyền bóng một tay trên cao cự li xa 8–12m dọc sân phát lực từ chân sau sang chân trước.',
        5: 'Tiết 24 (Phối hợp dứt điểm): Bài tập 5 SGK — Chuyền 1 tay trên cao cự li 8–12m ngang sân, bắt bóng và thực hiện ném rổ.',
        6: 'Tiết 25 (Hoàn thiện): Củng cố độ chính xác, quỹ đạo và tốc độ chuyền bóng một tay trên cao chuẩn bị cho chiến thuật tấn công nhanh.',
      };
      rows.push({
        period: p,
        week,
        ppctTitle: 'Kĩ thuật chuyền bóng một tay trên cao',
        topicId: 'g12_part2_topic2',
        outlineTopicTitle: 'Chủ đề 2: Kĩ thuật di chuyển và chuyền bóng',
        outlineLessonId: 'g12_t2_b3',
        outlineLessonTitle: 'Bài 3. Kĩ thuật chuyền bóng một tay trên cao',
        objectives: `${focusMap[idx]} Biết chuyển trọng tâm từ chân sau ra chân trước và vung cánh tay vòng cung qua đầu miết đẩy bóng chính xác ở cự li trung bình – xa.`,
        warmupGame: 'Trò chơi khởi động (SGK tr. 38): Chuyền bóng nhanh (chuyền tiếp sức theo 5 vị trí dọc sân)',
        drills:
          idx <= 2
            ? [
                'Bài tập 1 (SGK tr. 40): Mô phỏng động tác chuyền bóng một tay trên cao (chân phải đặt sau tạo góc 90° với chân trái, vung tay vòng cung qua đầu)',
                'Bài tập 2 (SGK tr. 40): Chuyền bóng một tay trên cao theo cặp cự li gần 3–5m',
                'Sửa lỗi: tay hỗ trợ rời bóng quá muộn, không đạp chân sau chuyển trọng tâm',
              ]
            : idx <= 4
              ? [
                  'Bài tập 3 (SGK tr. 40): Thực hiện luân phiên chuyền 2 tay trước ngực và chuyền 1 tay trên cao cự li 3–5m',
                  'Bài tập 4 (SGK tr. 41): Chuyền bóng một tay trên cao cự li xa 8–12m dọc sân (chú trọng độ cao quỹ đạo tránh bị cắt bóng)',
                  'Phân hóa cự li phù hợp thể lực nam (10–12m) và nữ (8–10m)',
                ]
              : [
                  'Bài tập 4 (SGK tr. 41): Chuyền bóng một tay trên cao cự li 8–12m dọc sân',
                  'Bài tập 5 (SGK tr. 41): Phối hợp chuyền, bắt bóng cự li 8–12m ngang sân và di chuyển ném rổ',
                  'Thực hành chuyền xa trong tình huống khởi phát phản công nhanh',
                ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 42): Chuyền bóng ném chuẩn (từ điểm A chuyền/đưa bóng tới đích B tính số bóng nhiều nhất hoặc thời gian ngắn nhất)',
        applicationQuestions: [
          'Nêu ưu điểm và nhược điểm của kĩ thuật chuyền bóng một tay trên cao (SGK tr. 43).',
          'Khi thực hiện kĩ thuật chuyền bóng một tay trên cao cần lưu ý những điểm gì? (SGK tr. 43)',
        ],
      });
    } else if (p >= 26 && p <= 33) {
      const idx = p - 25; // 1..8
      const focusMap: Record<number, string> = {
        1: 'Tiết 26 (Học mới): Làm quen Kĩ thuật xoay người 180° ném rổ — TTCB xoay lưng về rổ, quay đầu quan sát, lấy chân trái làm trụ xoay 180°.',
        2: 'Tiết 27 (Luyện tập mô phỏng): Bài tập 1 & 2 SGK — Mô phỏng động tác không bóng và xoay người 180° theo cặp cự li 3m.',
        3: 'Tiết 28 (Tại chỗ ném rổ): Bài tập 3 SGK — Xoay người 180° tại chỗ ném rổ ở vị trí chính diện cự li gần (3m).',
        4: 'Tiết 29 (Góc 45°): Bài tập 3 SGK (mở rộng) — Xoay người 180° tại chỗ ném rổ góc 45° hai bên phải – trái.',
        5: 'Tiết 30 (Tự tung bắt bóng): Bài tập 4 SGK — Phối hợp tự tung, bắt bóng xoay 180° thực hiện ném rổ và nhảy ném rổ.',
        6: 'Tiết 31 (Chuyền – Bắt bóng): Bài tập 5 SGK — Phối hợp nhận đường chuyền từ đồng đội, xoay người 180° ném rổ.',
        7: 'Tiết 32 (Dẫn bóng & Có phòng thủ): Bài tập 6 & 7 SGK — Phối hợp dẫn bóng / có người phòng thủ thực hiện xoay người 180° ném rổ.',
        8: 'Tiết 33 (Tổng hợp & Ôn KT CHK I): Hoàn thiện chuyền 1 tay trên cao & xoay người 180° ném rổ chuẩn bị kiểm tra cuối học kì I.',
      };
      rows.push({
        period: p,
        week,
        ppctTitle: 'Kĩ thuật xoay người 180° ném rổ',
        topicId: 'g12_part2_topic3',
        outlineTopicTitle: 'Chủ đề 3: Kĩ thuật ném rổ',
        outlineLessonId: 'g12_t3_b1',
        outlineLessonTitle: 'Bài 1. Kĩ thuật xoay người 180° ném rổ',
        objectives: `${focusMap[idx]} Thực hiện đúng nguyên tắc chân trụ (không phạm luật chạy bước), quan sát hướng rổ rõ ràng trước khi xoay 180° và giữ thăng bằng khi ném rổ.`,
        warmupGame:
          'Trò chơi khởi động (SGK tr. 44): Bật nhảy nhanh, ném rổ chuẩn (bật nhảy liên tiếp qua các cọc cách nhau 0,5m rồi ném rổ)',
        drills:
          idx <= 2
            ? [
                'Bài tập 1 (SGK tr. 46): Mô phỏng không bóng — đứng quay lưng về rổ, quay đầu quan sát, lấy chân trái làm trụ xoay 180° về bên trái',
                'Bài tập 2 (SGK tr. 46): Thực hiện xoay người 180° theo cặp cự li 3m (chú ý giữ vững chân trụ không trượt gót)',
                'Sửa lỗi: quên quan sát hướng rổ trước khi xoay hoặc nhấc chân trụ phạm luật chạy bước',
              ]
            : idx <= 5
              ? [
                  'Bài tập 3 (SGK tr. 47): Xoay người 180° tại chỗ ném rổ vị trí chính diện và góc 45° cự li 3m',
                  'Bài tập 4 (SGK tr. 47): Phối hợp tung, bắt bóng thực hiện xoay 180° ném rổ tại chỗ và nhảy ném rổ',
                  'Phân hóa cự li ném 2,5m–3m cho nhóm cơ bản và 3,5m–4m cho nhóm khá giỏi',
                ]
              : [
                  'Bài tập 5 (SGK tr. 47): Phối hợp chuyền, bắt bóng thực hiện xoay người 180° ném rổ',
                  'Bài tập 6 & 7 (SGK tr. 48): Phối hợp dẫn bóng dừng 2 bước / có người phòng thủ sau lưng xoay người 180° nhảy ném rổ',
                  idx === 8
                    ? 'Ôn tập kết hợp Chuyền bóng 1 tay trên cao & Xoay người 180° ném rổ theo Rubric cuối HK I'
                    : 'Đấu tập 3×3 khuyến khích sử dụng tình huống nhận bóng quay lưng về rổ xoay 180° dứt điểm',
                ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 48): Xoay và ném (chạy tới xe bóng nhặt bóng, xoay 180° ném rổ, cất bóng rồi chạm tay tiếp sức đồng đội)',
        applicationQuestions: [
          'Khi thực hiện kĩ thuật xoay người 180° ném rổ cần lưu ý những điểm gì để không phạm luật chạy bước? (SGK tr. 49)',
          'Kĩ thuật xoay người 180° ném rổ thường vận dụng trong những tình huống nào trên sân? (SGK tr. 49)',
        ],
      });
    } else if (p === 34) {
      rows.push({
        period: p,
        week,
        ppctTitle: 'Kiểm tra cuối học kỳ 1',
        topicId: 'g12_part2_assessment',
        outlineTopicTitle: 'Kiểm tra, đánh giá',
        outlineLessonId: 'g12_eval_chk1',
        outlineLessonTitle: 'Kiểm tra cuối học kì I',
        objectives:
          'Đánh giá tổng kết học kì I về Kĩ thuật chuyền bóng một tay trên cao và Kĩ thuật xoay người 180° ném rổ theo chuẩn Thông tư 22/2021/TT-BGDĐT.',
        warmupGame: 'Khởi động chuyên môn cổ tay, khớp vai, khớp gối và ném rổ làm quen bảng',
        drills: [
          'Nội dung kiểm tra 1: Thực hiện 5 lần Chuyền bóng một tay trên cao cự li 8–10m đúng tư thế và trúng mục tiêu đồng đội',
          'Nội dung kiểm tra 2: Thực hiện 5 quả Xoay người 180° ném rổ cự li 3m (chính diện hoặc góc 45°, không phạm luật chân trụ)',
          'Ghi nhận kết quả Đạt / Chưa đạt theo Rubric cuối học kì I và nhận xét cá nhân hoá',
        ],
        supplementaryGame: 'Tổng kết thành tích học kì I và định hướng nội dung học kì II',
        applicationQuestions: [
          'Hãy tự đánh giá sự tiến bộ của bản thân về kĩ thuật chuyền xa và xoay người ném rổ trong học kì I.',
        ],
      });
    } else if (p >= 35 && p <= 41) {
      const idx = p - 34; // 1..7 (PPCT Tiết 35–41; Đề cương 8 tiết)
      const focusMap: Record<number, string> = {
        1: 'Tiết 35 (Học mới): Làm quen Kĩ thuật ném bóng khi đứng dưới rổ — trục vai vuông góc bảng rổ, tay ném phía ngoài biên cuối, bật 2 chân miết bóng chạm bảng.',
        2: 'Tiết 36 (Luyện tập cơ bản): Bài tập 1 & 2 SGK — Mô phỏng động tác không bóng và tự tung bắt lại bóng rồi ném khi đứng dưới rổ hai bên bảng.',
        3: 'Tiết 37 (Theo hàng dọc): Bài tập 3 SGK — Thực hiện ném bóng khi đứng dưới rổ theo hàng dọc song song biên ngang (bên phải & bên trái rổ).',
        4: 'Tiết 38 (Kết hợp dẫn bóng tại chỗ): Bài tập 4 SGK — Phối hợp dẫn bóng tại chỗ/di chuyển ngắn vào vị trí dưới rổ và ném bóng.',
        5: 'Tiết 39 (Dẫn bóng di chuyển): Bài tập 5 SGK — Dẫn bóng di chuyển vào khu vực dưới rổ, dừng hai chân bật nhảy ném bóng chạm ô vuông bảng rổ.',
        6: 'Tiết 40 (Phối hợp chuyền – bắt): Bài tập 6 SGK — Nhóm A góc 45° chuyền bóng cho nhóm B chạy vào dưới rổ nhận bóng và thực hiện ném dưới rổ.',
        7: 'Tiết 41 (Hoàn thiện): Củng cố ném bóng khi đứng dưới rổ bằng cả tay phải và tay trái trong tình huống có áp lực thời gian / người cản phá.',
      };
      rows.push({
        period: p,
        week,
        ppctTitle: 'Kĩ thuật ném bóng khi đứng dưới rổ',
        topicId: 'g12_part2_topic3',
        outlineTopicTitle: 'Chủ đề 3: Kĩ thuật ném rổ',
        outlineLessonId: 'g12_t3_b2',
        outlineLessonTitle: 'Bài 2. Kĩ thuật ném bóng khi đứng dưới rổ',
        objectives: `${focusMap[idx]} Kiểm soát lực cổ tay và độ xoáy bóng vào điểm chạm trên bảng rổ, tiếp đất chủ động khuỵu gối hoãn xung an toàn.`,
        warmupGame:
          'Trò chơi khởi động (SGK tr. 50): Dẫn bóng di chuyển ném rổ (nhặt bóng rải quanh sân dẫn về rổ ném tính điểm đội)',
        drills:
          idx <= 2
            ? [
                'Bài tập 1 (SGK tr. 52): Mô phỏng không bóng tư thế đứng dưới rổ trục vai vuông góc bảng rổ, bật nhảy 2 chân nâng khuỷu tay phải miết cổ tay',
                'Bài tập 2 (SGK tr. 52): Tự tung và bắt lại bóng rồi bật nhảy thực hiện ném bóng khi đứng dưới rổ (hai bên phải – trái)',
                'Sửa lỗi: đặt bóng quá mạnh bật vọt qua bảng hoặc tiếp đất thẳng gối mất hoãn xung',
              ]
            : idx <= 4
              ? [
                  'Bài tập 3 (SGK tr. 52): Thực hiện ném bóng khi đứng dưới rổ theo hàng dọc song song biên ngang',
                  'Bài tập 4 (SGK tr. 53): Phối hợp dẫn bóng tại chỗ và di chuyển ngắn rồi thực hiện ném bóng khi đứng dưới rổ',
                  'Rèn cảm giác điểm chạm ô vuông góc trên bảng rổ bằng cả tay thuận và tay không thuận',
                ]
              : [
                  'Bài tập 5 (SGK tr. 53): Dẫn bóng di chuyển từ biên vào khu vực dưới rổ thực hiện ném bóng khi đứng dưới rổ',
                  'Bài tập 6 (SGK tr. 54): Phối hợp chuyền, bắt bóng (nhóm A góc 45° chuyền cho nhóm B chạy cắt vào dưới rổ) thực hiện ném dưới rổ',
                  'Nâng cao: thêm 1 hậu vệ giơ tay cản phá thụ động rèn khả năng che chắn và bật cao khi dứt điểm',
                ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 54): Tấn công dưới rổ (dẫn bóng dích dắc qua các cọc cách 30–50cm vào dưới bảng rổ thực hiện ném bóng dưới rổ tiếp sức)',
        applicationQuestions: [
          'Kĩ thuật ném bóng khi đứng dưới rổ thường được vận dụng trong những trường hợp nào khi thi đấu? (SGK tr. 55)',
          'Khi thực hiện kĩ thuật ném bóng khi đứng dưới rổ cần lưu ý những điểm gì về trục vai, cổ tay và tiếp đất? (SGK tr. 55)',
        ],
      });
    } else if (p >= 42 && p <= 53) {
      const idx = p - 41; // 1..12
      const focusMap: Record<number, string> = {
        1: 'Tiết 42 (Học mới): Khái niệm & nguyên tắc Chiến thuật tấn công nhanh (đưa bóng về rổ đối phương trong 2–5 giây); phân tích mô hình 1 đường chuyền.',
        2: 'Tiết 43 (Học mới): Phân tích mô hình Chiến thuật tấn công nhanh bằng 2 đường chuyền (người tiếp ứng góc 45°/biên) và các lỗi hay mắc.',
        3: 'Tiết 44 (Bổ trợ toàn sân): Bài tập 1 SGK — Phối hợp tung, bắt bóng và di chuyển dẫn bóng ném rổ toàn sân tốc độ cao.',
        4: 'Tiết 45 (Chuyển đổi trạng thái): Bài tập 2 SGK — Bắt bóng bật bảng, xoay người thoát truy cản và dẫn bóng di chuyển ném rổ toàn sân.',
        5: 'Tiết 46 (Người tiếp ứng): Bài tập 3 SGK — Bắt bóng bật bảng, chuyền bóng cho người tiếp ứng ở góc 45° dẫn bóng ném rổ.',
        6: 'Tiết 47 (Có hậu vệ cản phá): Bài tập 3 SGK nâng cao — Bắt bóng bật bảng, chuyền người tiếp ứng vượt qua 1 hậu vệ cản phá ghi điểm.',
        7: 'Tiết 48 (Tấn công nhanh 1 đường chuyền): Bài tập 4 SGK — Phối hợp bắt bóng, chuyền dài 1 tay trên cao cho đồng đội ở rổ đối phương ghi điểm.',
        8: 'Tiết 49 (Hoàn thiện 1 đường chuyền): Nâng tốc độ phát bóng và chạy chỗ nhận bóng tấn công nhanh 1 đường chuyền (từ biên phải & biên trái).',
        9: 'Tiết 50 (Tấn công nhanh 2 đường chuyền): Bài tập 5 SGK — Phối hợp 3 người (người bắt bóng bật bảng → người tiếp ứng biên → người chạy cánh dứt điểm).',
        10: 'Tiết 51 (Hoàn thiện 2 đường chuyền): Bài tập 6 SGK — Phối hợp 3 người tấn công nhanh 2 đường chuyền kết hợp đổi vị trí cắt rổ.',
        11: 'Tiết 52 (Vận dụng 3×2 / 3×3 toàn sân): Vận dụng linh hoạt tấn công nhanh 1 đường chuyền và 2 đường chuyền trong tình huống có đối kháng.',
        12: 'Tiết 53 (Tổng hợp & Ôn KT GHK II): Ôn tập Ném bóng khi đứng dưới rổ & Chiến thuật tấn công nhanh chuẩn bị kiểm tra giữa HK II.',
      };
      rows.push({
        period: p,
        week,
        ppctTitle: 'Chiến thuật tấn công nhanh',
        topicId: 'g12_part2_topic4',
        outlineTopicTitle: 'Chủ đề 4: Chiến thuật thi đấu',
        outlineLessonId: 'g12_t4_b1',
        outlineLessonTitle: 'Bài 1. Chiến thuật tấn công nhanh',
        objectives: `${focusMap[idx]} Khắc phục lỗi giữ bóng quá lâu sau khi giành bóng và chuyền hỏng khi di chuyển tốc độ cao.`,
        warmupGame:
          'Trò chơi khởi động (SGK tr. 56): Chuyền bóng nhanh về đích (đứng tại chỗ chuyền liên hoàn 5 vị trí dọc sân, không vi phạm luật chân trụ)',
        drills:
          idx <= 3
            ? [
                'Phân tích sơ đồ chiến thuật tấn công nhanh bằng 1 đường chuyền và 2 đường chuyền (SGK tr. 57–58)',
                'Bài tập 1 (SGK tr. 58): Phối hợp tung, bắt bóng và di chuyển dẫn bóng ném rổ toàn sân',
                'Nhấn mạnh mốc thời gian 2–5 giây và nguyên tắc ngẩng đầu quan sát ngay sau khi giành bóng',
              ]
            : idx <= 6
              ? [
                  'Bài tập 2 (SGK tr. 59): Bắt bóng bật bảng, quay người thoát truy cản và dẫn bóng di chuyển ném rổ toàn sân',
                  'Bài tập 3 (SGK tr. 59): Phối hợp bắt bóng bật bảng, chuyền cho người tiếp ứng góc 45° dẫn bóng ném rổ (tăng dần thêm 1 hậu vệ cản phá)',
                  'Sửa lỗi: giữ bóng quá lâu sau khi bắt bóng bật bảng làm mất thời cơ phản công',
                ]
              : idx <= 8
                ? [
                    'Bài tập 4 (SGK tr. 60): Phối hợp bắt bóng bật bảng và chuyền dài 1 tay trên cao thực hiện chiến thuật tấn công nhanh bằng 1 đường chuyền',
                    'Rèn phối hợp ăn ý thời điểm chạy bứt tốc của tiền đạo và điểm rơi đường chuyền dài',
                    'Đổi vai liên tục giữa người bắt bóng bật bảng và người chạy kết thúc',
                  ]
                : [
                    'Bài tập 5 & 6 (SGK tr. 60): Phối hợp 3 người tấn công nhanh bằng 2 đường chuyền (bắt bóng bật bảng → chuyền người tiếp ứng → chuyền đồng đội ghi điểm)',
                    'Đấu tập tình huống 3 tấn công – 2 phòng thủ (3v2) toàn sân áp dụng tấn công nhanh',
                    idx === 12
                      ? 'Ôn tập hệ thống hoá tiêu chí kiểm tra giữa HK II (Ném bóng dưới rổ & Chiến thuật tấn công nhanh)'
                      : 'Tự đánh giá thời gian hoàn thành pha tấn công nhanh (mục tiêu dưới 5 giây)',
                  ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 61): Đội nào ghi điểm nhiều hơn? (dẫn bóng 2 bước lên rổ 1 điểm + bắt lại dẫn về vạch ném phạt rổ đối diện ném phạt 2 điểm)',
        applicationQuestions: [
          'Cho biết ưu điểm và nhược điểm của chiến thuật tấn công nhanh bằng 1 đường chuyền và 2 đường chuyền (SGK tr. 61).',
          'Khi thực hiện chiến thuật tấn công nhanh cần lưu ý những điểm gì để tránh mất bóng và chậm nhịp? (SGK tr. 61)',
        ],
      });
    } else if (p === 54) {
      rows.push({
        period: p,
        week,
        ppctTitle: 'Kiểm tra giữa kỳ II',
        topicId: 'g12_part2_assessment',
        outlineTopicTitle: 'Kiểm tra, đánh giá',
        outlineLessonId: 'g12_eval_ghk2',
        outlineLessonTitle: 'Kiểm tra giữa học kì II',
        objectives:
          'Đánh giá năng lực thực hiện Kĩ thuật ném bóng khi đứng dưới rổ và phối hợp Chiến thuật tấn công nhanh (1 hoặc 2 đường chuyền) theo Thông tư 22/2021.',
        warmupGame: 'Khởi động chuyên môn, chạy tăng tốc quãng ngắn và chuyền bắt bóng di chuyển',
        drills: [
          'Nội dung kiểm tra 1: Thực hiện 5 quả Ném bóng khi đứng dưới rổ (cả bên phải và bên trái bảng rổ, đúng trục vai & tiếp đất hoãn xung)',
          'Nội dung kiểm tra 2: Phối hợp nhóm 2–3 HS thực hiện 2 lượt Chiến thuật tấn công nhanh (1 đường chuyền hoặc 2 đường chuyền) kết thúc ghi điểm toàn sân',
          'Đánh giá theo Rubric Thông tư 22/2021 (hiệu quả kĩ thuật, tốc độ chuyển đổi trạng thái, tính đồng đội)',
        ],
        supplementaryGame: 'Nhận xét, công bố kết quả kiểm tra giữa học kì II và phổ biến nội dung phòng thủ kèm người',
        applicationQuestions: [
          'Nhóm em đã phối hợp đường chuyền nào hiệu quả nhất trong bài kiểm tra tấn công nhanh? Cần cải thiện điều gì?',
        ],
      });
    } else if (p >= 55 && p <= 68) {
      const idx = p - 54; // 1..14 (PPCT Tiết 55–68; Đề cương 12 tiết)
      const focusMap: Record<number, string> = {
        1: 'Tiết 55 (Học mới): Khái niệm & mục đích Chiến thuật phòng thủ kèm người 1–1 nửa sân (phá chiến thuật đối phương, ép vi phạm 14s/24s); tư thế kèm người có bóng.',
        2: 'Tiết 56 (Học mới): Nguyên tắc kèm người không bóng theo "tam giác quan sát" (người phòng thủ – người có bóng – người tấn công không bóng) và cách giữ khoảng cách 1 bước chân / 1 cánh tay.',
        3: 'Tiết 57 (Di chuyển phòng thủ): Bài tập 1 SGK — Di chuyển trượt phòng thủ theo hiệu lệnh tiến – lùi – trái – phải với tư thế 1 tay cao, 1 tay thấp.',
        4: 'Tiết 58 (Kèm người có bóng cơ bản): Bài tập 2 SGK — Phòng thủ 1–1 người có bóng (1 tay giơ cao hạn chế ném/chuyền qua đầu, 1 tay dang chếch trước gối hạn chế dẫn bóng đột phá).',
        5: 'Tiết 59 (Kèm người có bóng nâng cao): Sửa lỗi đứng quá gần dễ bị vượt qua; duy trì khoảng cách hợp lí 1 cánh tay và trượt theo hướng dẫn bóng.',
        6: 'Tiết 60 (Kèm người không bóng cơ bản): Bài tập 3 SGK — Phòng thủ 1–1 người không bóng tạo tam giác quan sát, mắt quan sát đồng thời bóng và người được kèm.',
        7: 'Tiết 61 (Cắt đường chuyền & Box-out): Phòng thủ 1–1 người không bóng chủ động cắt đường chuyền vào khu giới hạn và kết hợp chặn người tranh bóng bật bảng.',
        8: 'Tiết 62 (Phối hợp phòng thủ 2×2): Bài tập 4 SGK — Phối hợp nhóm 2×2 phòng thủ kèm người 1–1 nửa sân (hỗ trợ bọc lót và hoán đổi vị trí khi đối thủ chênh lệch thể hình).',
        9: 'Tiết 63 (Phối hợp phòng thủ 2×2 nâng cao): Chuyển đổi nhanh giữa kèm người có bóng và tạo tam giác quan sát kèm người không bóng trong đấu tập 2×2.',
        10: 'Tiết 64 (Phối hợp phòng thủ 3×3): Bài tập 5 SGK — Phối hợp 3×3 nửa sân phòng thủ kèm người 1–1 áp dụng Luật Bóng rổ 3×3 (đồng hồ 12 giây).',
        11: 'Tiết 65 (Thi đấu tập 3×3 + Trọng tài HS): Đấu tập 3×3 áp dụng phòng thủ kèm người 1–1 nửa sân kết hợp phân công học sinh làm trọng tài trước/sau & thư kí.',
        12: 'Tiết 66 (Phối hợp 5×5 nửa sân): Bài tập 5 SGK mở rộng — Vận dụng phòng thủ kèm người 1–1 trong đội hình 5×5 nửa sân, phối hợp trao đổi thông tin trên sân.',
        13: 'Tiết 67 (Chuyển đổi công – thủ): Kết hợp phòng thủ kèm người 1–1 nửa sân → chặn người bắt bóng bật bảng → chuyển sang chiến thuật tấn công nhanh.',
        14: 'Tiết 68 (Hoàn thiện chiến thuật): Đấu tập tổng hợp 3×3 & 5×5 rèn kỉ luật phòng thủ kèm người 1–1 nửa sân chuẩn bị ôn tập cuối năm.',
      };
      rows.push({
        period: p,
        week,
        ppctTitle: 'Chiến thuật phòng thủ kèm người 1 – 1 nửa sân',
        topicId: 'g12_part2_topic4',
        outlineTopicTitle: 'Chủ đề 4: Chiến thuật thi đấu',
        outlineLessonId: 'g12_t4_b2',
        outlineLessonTitle: 'Bài 2. Chiến thuật phòng thủ kèm người 1 – 1 nửa sân',
        objectives: `${focusMap[idx]} Biết giữ khoảng cách phòng thủ hợp lí (1 bước chân / 1 cánh tay), giao tiếp hoán đổi vị trí và tuân thủ luật thi đấu.`,
        warmupGame:
          'Trò chơi khởi động (SGK tr. 62): Đội nào trượt nhanh (trượt ngang phòng thủ theo tam giác A–B–C quanh 3 cọc nón)',
        drills:
          idx <= 3
            ? [
                'Phân tích tư thế phòng thủ người có bóng (1 tay cao – 1 tay thấp) và nguyên tắc tam giác quan sát khi kèm người không bóng (SGK tr. 63–65)',
                'Bài tập 1 (SGK tr. 65): Di chuyển phòng thủ theo hiệu lệnh tiến – lùi – trái – phải giữ trọng tâm thấp ổn định',
                'Kiểm tra khoảng cách an toàn 1 bước chân / 1 cánh tay để không đứng quá sát dễ bị vượt qua',
              ]
            : idx <= 7
              ? [
                  'Bài tập 2 (SGK tr. 65): Phòng thủ kèm người 1–1 với đối thủ có bóng ở các vị trí vòng cung (ép hướng dẫn bóng ra biên)',
                  'Bài tập 3 (SGK tr. 66): Phòng thủ kèm người 1–1 với đối thủ không bóng, liên tục điều chỉnh vị trí tạo tam giác quan sát',
                  'Phối hợp chặn người tranh bóng bật bảng ngay khi đối phương ném rổ',
                ]
              : idx <= 10
                ? [
                    'Bài tập 4 (SGK tr. 66): Phối hợp nhóm 2×2 phòng thủ kèm người 1–1 nửa sân (luyện bọc lót & hoán đổi khi gặp yểm hộ hoặc lệch thể hình)',
                    'Bài tập 5 (SGK tr. 67): Phối hợp nhóm 3×3 phòng thủ kèm người 1–1 nửa sân kết hợp kiểm soát thời gian 12 giây',
                    'Rèn giao tiếp khẩu lệnh phòng thủ giữa các đồng đội ("Kèm bóng!", "Đổi người!", "Chặn người!")',
                  ]
                : [
                    'Bài tập 5 (SGK tr. 67): Thi đấu tập 3×3 và 5×5 nửa sân vận dụng phòng thủ kèm người 1–1',
                    'Liên hoàn chiến thuật: Phòng thủ kèm người 1–1 → Box-out bắt bóng bật bảng → Chuyền tấn công nhanh',
                    'Thực hành luân phiên tổ trọng tài học sinh điều hành trận đấu 3×3 theo Luật FIBA 2021',
                  ],
        supplementaryGame:
          'Trò chơi bổ trợ (SGK tr. 67): Cùng nhau vượt khó (2 đội chạy di chuyển đặt nằm và dựng lên 5 cọc hình nón tiếp sức bổ trợ sức bền & hạ trọng tâm phòng thủ)',
        applicationQuestions: [
          'Làm rõ mục đích của đấu thủ phòng thủ kèm người 1–1 nửa sân khi đối phương có bóng và khi đối phương không có bóng (SGK tr. 68).',
          'Nêu ưu điểm, hạn chế của chiến thuật phòng thủ kèm người 1–1 nửa sân và cách khắc phục khi kèm đối thủ vượt trội thể hình (SGK tr. 68).',
        ],
      });
    } else if (p === 69) {
      rows.push({
        period: p,
        week,
        ppctTitle: 'Ôn tập',
        topicId: 'g12_part2_assessment',
        outlineTopicTitle: 'Kiểm tra, đánh giá',
        outlineLessonId: 'g12_eval_review',
        outlineLessonTitle: 'Ôn tập cuối năm học',
        objectives:
          'Hệ thống hoá toàn bộ kiến thức – kĩ thuật – chiến thuật Bóng rổ 12 (Tấn công nhanh, Phòng thủ kèm người 1–1 nửa sân, Ném bóng dưới rổ, Luật 3×3 & phương pháp trọng tài) chuẩn bị kiểm tra cuối học kì II.',
        warmupGame: 'Khởi động chuyên môn toàn thân kết hợp trò chơi "Đội nào trượt nhanh" & chuyền bóng tốc độ',
        drills: [
          'Ôn tập theo trạm 4 tổ: Trạm 1 (Di chuyển chữ V & Box-out), Trạm 2 (Chuyền 1 tay trên cao & Xoay 180° ném rổ), Trạm 3 (Ném bóng dưới rổ & Tấn công nhanh), Trạm 4 (Phòng thủ kèm người 1–1 nửa sân)',
          'Đấu tập 3×3 kiểm tra khả năng vận dụng phối hợp công – thủ và thực hành trọng tài học sinh theo Luật 3×3 FIBA 2021',
          'GV giải đáp thắc mắc và chốt tiêu chí kiểm tra cuối học kì II',
        ],
        supplementaryGame: 'Giao lưu mini 3×3 giữa các tổ (luân phiên đội thua làm trọng tài)',
        applicationQuestions: [
          'Làm thế nào kết nối hiệu quả giữa phòng thủ kèm người 1–1 nửa sân, chặn người bắt bóng bật bảng và tấn công nhanh trong một trận đấu 3×3?',
        ],
      });
    } else {
      // p === 70
      rows.push({
        period: 70,
        week,
        ppctTitle: 'Kiểm tra cuối HKII',
        topicId: 'g12_part2_assessment',
        outlineTopicTitle: 'Kiểm tra, đánh giá',
        outlineLessonId: 'g12_eval_chk2',
        outlineLessonTitle: 'Kiểm tra cuối học kì II',
        objectives:
          'Đánh giá tổng kết cuối năm môn GDTC 12 – Bóng rổ về Chiến thuật phòng thủ kèm người 1–1 nửa sân, khả năng vận dụng kĩ – chiến thuật trong đấu tập 3×3 và năng lực áp dụng Luật 3×3 FIBA 2021 theo Thông tư 22/2021.',
        warmupGame: 'Khởi động chung và trượt phòng thủ, chuyền – ném làm quen sân trước khi kiểm tra',
        drills: [
          'Nội dung kiểm tra 1: Đấu tập 3×3 nửa sân (5–7 phút/lượt) đánh giá năng lực Phòng thủ kèm người 1–1 nửa sân (kèm người có bóng, tạo tam giác quan sát, Box-out) và chuyển đổi tấn công nhanh',
          'Nội dung kiểm tra 2: Vấn đáp nhanh hoặc thực hành kí hiệu trọng tài 3×3 (tính điểm 1–2 điểm, lỗi đồng đội 7/10, đồng hồ 12 giây)',
          'Tổng kết điểm đánh giá Đạt / Chưa đạt cuối năm học theo Thông tư 22/2021 và nhận xét khen thưởng',
        ],
        supplementaryGame: 'Tổng kết năm học môn Bóng rổ 12 & giao kế hoạch tự rèn luyện thể lực mùa hè',
        applicationQuestions: [
          'Sau khi hoàn thành chương trình Bóng rổ 12, em sẽ áp dụng kiến thức dinh dưỡng, yếu tố tự nhiên và kế hoạch tập luyện như thế nào để duy trì sức khoẻ lâu dài?',
        ],
      });
    }
  }

  const lessonMetaById = new Map(
    CURRICULUM_OUTLINE_12.flatMap((t) => t.lessons).map((l) => [l.id, l])
  );

  return rows.map((row) => {
    const lessonMeta = lessonMetaById.get(row.outlineLessonId);
    return {
      ...row,
      allocatedPeriodsLabel: lessonMeta?.allocatedPeriodsLabel || 'Theo PPCT Khối 12',
      lessonName: row.ppctTitle,
      isExam:
        row.period === 19 ||
        row.period === 34 ||
        row.period === 54 ||
        row.period === 69 ||
        row.period === 70,
    };
  });
}

export const PPCT_70_PERIODS_12: PPCTPeriod[] = buildPPCTPeriods12();

// ============================================================================
// Trình tạo Kế hoạch bài dạy (KHBD) chuẩn CV 5512 THPT — Bóng rổ 12 (KNTT)
// ============================================================================

export function buildPlanFromPPCTPeriod12(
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
    PPCT_70_PERIODS_12.find((p) => p.period === periodNum) || PPCT_70_PERIODS_12[0];
  const level: EducationLevel = options?.educationLevel || 'thpt';
  const isEval =
    item.period === 19 || item.period === 34 || item.period === 54 || item.period === 70;
  const now = new Date().toISOString();

  const theoryPointsBlock =
    item.integratedTheoryPoints && item.integratedTheoryPoints.length > 0
      ? `\n- Trọng tâm lí thuyết lồng ghép (${item.integratedTheoryTitle || item.integratedTheory}):\n  + ${item.integratedTheoryPoints.join('\n  + ')}`
      : '';

  const act2Title = item.integratedTheory
    ? 'Hoạt động 2: Hình thành kiến thức mới (Lồng ghép lí thuyết/Luật 3×3 & Kĩ thuật)'
    : isEval
      ? 'Hoạt động 2: Phổ biến nội dung, tiêu chí & quy trình kiểm tra đánh giá'
      : 'Hoạt động 2: Hình thành kiến thức mới (Phân tích & Làm mẫu kĩ – chiến thuật)';

  const act2Content = item.integratedTheory
    ? `- Kiến thức lí thuyết / Luật 3×3 FIBA 2021 lồng ghép: ${item.integratedTheoryTitle || item.integratedTheory}.${theoryPointsBlock}\n- Trọng tâm thực hành/vận dụng: ${item.objectives}`
    : isEval
      ? `- Phổ biến yêu cầu kĩ – chiến thuật, thang đánh giá Đạt / Chưa đạt theo Thông tư 22/2021/TT-BGDĐT.\n- Quy định thứ tự kiểm tra theo tổ, tiêu chuẩn an toàn sân bãi và cách tự theo dõi kết quả.`
      : `- Phân tích cấu trúc động tác / sơ đồ chiến thuật theo SGK GDTC 12 – Bóng rổ (Kết nối tri thức).\n- GV làm mẫu toàn phần, phân đoạn chậm các giai đoạn (Tư thế chuẩn bị – Thực hiện – Kết thúc) và chỉ ra 2–3 lỗi sai thường gặp cùng cách tự khắc phục.`;

  return enrichPlanWithMilestoneAssessment({
    id: `plan_g12_p${item.period}_${Date.now()}`,
    createdAt: now,
    updatedAt: now,
    educationLevel: level,
    schoolName: options?.schoolName || 'TRƯỜNG THPT HUỲNH TẤN PHÁT',
    departmentName: 'TỔ: VẬT LÍ - GDTC',
    teacherName: options?.teacherName || 'Bồ Công Lâm',
    subjectName: options?.subjectName || 'Giáo dục thể chất (Bóng rổ 12)',
    gradeLevel: '12',
    lessonTitle: item.ppctTitle,
    ppctPeriod: item.period,
    executionWeek: item.week,
    periodCount: 1,
    layoutStyle: options?.layoutStyle || 'steps_table',
    showDigitalAiComp: true,
    showReflection: true,
    showSignatures: true,
    objKnowledge: `- ${item.objectives}${theoryPointsBlock}\n- Nhận biết được các lỗi sai thường gặp, nguyên nhân và cách tự sửa trong quá trình luyện tập, thi đấu Bóng rổ 12.`,
    objGeneralComp:
      '- Tự chủ và tự học: Chủ động quan sát kĩ thuật mẫu, tự lập kế hoạch tập luyện cá nhân và điều chỉnh lượng vận động phù hợp thể trạng.\n- Giao tiếp và hợp tác: Phối hợp chiến thuật nhịp nhàng theo cặp, nhóm 3–5 người; giao tiếp khẩu lệnh rõ ràng trong tấn công – phòng thủ và điều hành trọng tài 3×3.\n- Giải quyết vấn đề và sáng tạo: Linh hoạt lựa chọn phương án xử lí tình huống trên sân (thoát kèm, tranh bóng bật bảng, phản công nhanh, hoán đổi kèm người).',
    objSpecificComp:
      '- Năng lực chăm sóc sức khỏe: Biết vận dụng các yếu tố tự nhiên, dinh dưỡng hợp lí và khởi động – hồi tĩnh đúng cách để rèn luyện sức khỏe, phòng tránh chấn thương.\n- Năng lực vận động cơ bản: Thực hiện đúng biên độ, nhịp điệu các kĩ thuật Bóng rổ 12 (di chuyển chữ V, chặn người bật bảng, chuyền 1 tay trên cao, xoay 180° ném rổ, ném dưới rổ).\n- Năng lực hoạt động thể dục thể thao: Vận dụng hiệu quả chiến thuật tấn công nhanh, phòng thủ kèm người 1–1 nửa sân, Luật Bóng rổ 3×3 FIBA 2021 và phương pháp trọng tài học sinh.',
    objDigitalAiComp:
      '- Năng lực số: Khai thác video quay chậm phân tích 3 giai đoạn động tác, sơ đồ chiến thuật số và bảng theo dõi tiến bộ kĩ năng cá nhân.\n- Năng lực AI: Ứng dụng công cụ AI hỗ trợ thiết kế KHBD chuẩn CV 5512, cá nhân hóa bài tập bổ trợ và phân tích lỗi kĩ thuật thường gặp.',
    objQualities:
      '- Chăm chỉ, tự giác rèn luyện thể lực và hoàn thành đủ định mức bài tập kĩ – chiến thuật.\n- Trung thực, tôn trọng Luật Bóng rổ 3×3 FIBA 2021, công tâm khi làm trọng tài và đề cao tinh thần tập thể.',
    equipTeacher:
      '- Giáo án chuẩn CV 5512, còi, đồng hồ thi đấu & đồng hồ 12 giây, 15–20 quả bóng rổ (cỡ 6 nữ, cỡ 7 nam), cọc hình nón, áo pitch phân đội, bảng chiến thuật, sân bóng rổ 28m×15m (hoặc sân 3×3 15m×11m).\n- SGK GDTC 12 – Bóng rổ (Kết nối tri thức) và thiết bị trình chiếu/máy tính bảng minh họa video kĩ – chiến thuật.',
    equipStudent:
      '- Trang phục thể thao thoáng mát đúng quy định, giày bóng rổ/thể thao bám sân tốt, nước uống cá nhân.\n- Chủ động nghiên cứu trước bài học SGK GDTC 12 và tích cực hợp tác trong các nhóm tập 3–6 người.',
    activities: [
      {
        id: 'act_1',
        title: 'Hoạt động 1: Mở đầu (Khởi động & Xác định nhiệm vụ)',
        duration: 8,
        objective:
          '- Làm nóng cơ thể, tăng độ linh hoạt các khớp (cổ tay, vai, hông, gối, cổ chân) nhằm phòng tránh chấn thương.\n- Tạo tâm thế hào hứng và xác định rõ mục tiêu tiết học Bóng rổ 12.',
        content: `- Nhận lớp, kiểm tra sĩ số, trang phục, sân bãi và tình trạng sức khỏe học sinh.\n- Khởi động chung (xoay các khớp, ép dẻo) và khởi động chuyên môn với bóng.\n- ${item.warmupGame || 'Trò chơi khởi động bổ trợ phản xạ và di chuyển với bóng'}.`,
        product:
          '- Học sinh hoàn thành bài khởi động đủ biên độ, nhịp tim tăng dần phù hợp, sẵn sàng bước vào nội dung trọng tâm.',
        step1:
          '- GV tập hợp lớp 4 hàng ngang, phổ biến mục tiêu, nội dung và yêu cầu an toàn của tiết học; giao cán sự điều khiển khởi động chung và phổ biến luật trò chơi khởi động.',
        step2:
          '- HS thực hiện nghiêm túc các động tác khởi động chung – chuyên môn và tham gia trò chơi khởi động tích cực theo đội hình quy định.',
        step3:
          '- GV quan sát tình trạng thể lực, nhắc nhở tư thế hạ trọng tâm và điều chỉnh khoảng cách an toàn giữa các nhóm.',
        step4:
          '- GV nhận xét phần khởi động, biểu dương nhóm thực hiện tốt và chuyển đội hình sang Hoạt động 2.',
      },
      {
        id: 'act_2',
        title: act2Title,
        duration: item.integratedTheory ? 12 : 10,
        objective: item.integratedTheory
          ? '- Nắm vững kiến thức chung / điều luật Bóng rổ 3×3 FIBA 2021 được lồng ghép và hiểu rõ cấu trúc kĩ thuật trọng tâm của tiết học.'
          : isEval
            ? '- Học sinh nắm rõ nội dung kiểm tra, tiêu chí Rubric Thông tư 22/2021 và trình tự thực hiện an toàn.'
            : `- Học sinh hiểu rõ nguyên lí, cấu trúc 3 giai đoạn và tình huống vận dụng của bài "${item.outlineLessonTitle}".`,
        content: act2Content,
        product: item.integratedTheory
          ? '- HS trả lời đúng câu hỏi trọng tâm về kiến thức chung / Luật 3×3 và mô phỏng đúng nhịp kĩ thuật mới.'
          : isEval
            ? '- HS nắm vững quy trình, vị trí thực hiện và sẵn sàng bước vào phần kiểm tra.'
            : '- HS mô phỏng đúng tư thế chuẩn bị, nhịp chân trụ/tay và nêu được ít nhất 2 lỗi sai cần tránh.',
        step1: item.integratedTheory
          ? '- GV dẫn dắt ngắn gọn nội dung lí thuyết/Luật 3×3 gắn với thực tiễn thi đấu; kết hợp làm mẫu chuẩn 2 lần (toàn phần & phân đoạn) phần kĩ thuật thực hành.'
          : '- GV sử dụng tranh/sơ đồ chiến thuật SGK 12, giảng giải ngắn gọn và trực tiếp làm mẫu toàn phần – phân đoạn chậm động tác trọng tâm.',
        step2:
          '- HS quan sát trực quan, trao đổi nhanh theo cặp/nhóm, sau đó đồng loạt mô phỏng động tác theo nhịp hô của GV (không bóng → có bóng).',
        step3:
          '- GV gọi 2–3 HS (hoặc 1 nhóm nhỏ) thực hiện mẫu trước lớp; các HS khác quan sát nhận xét điểm đạt và lỗi cần chỉnh sửa.',
        step4:
          '- GV chốt lại trọng tâm kĩ – chiến thuật, thống nhất khẩu lệnh tập luyện và lưu ý an toàn trước khi phân nhóm luyện tập.',
      },
      {
        id: 'act_3',
        title: isEval
          ? 'Hoạt động 3: Tổ chức kiểm tra, đánh giá thực hành'
          : 'Hoạt động 3: Luyện tập phân hóa',
        duration: item.integratedTheory ? 18 : 20,
        objective: isEval
          ? '- Tổ chức kiểm tra khách quan, công bằng, an toàn; đánh giá chính xác mức độ đạt yêu cầu cần đạt của từng học sinh.'
          : '- Hình thành và củng cố kĩ năng vận động / phối hợp chiến thuật theo tiến trình SGK GDTC 12 từ đơn giản đến nâng cao, phân hóa theo năng lực học sinh.',
        content:
          item.drills.map((d) => `- ${d}.`).join('\n') +
          (isEval
            ? '\n- Tổ chức nhóm chờ ôn luyện bổ trợ nhẹ nhàng, đảm bảo mọi HS đều duy trì mật độ vận động hợp lí.'
            : '\n- Phân hóa nhóm tập theo trình độ (nhóm cơ bản củng cố tư thế, chân trụ và độ chuẩn xác; nhóm khá giỏi nâng tốc độ, cự li và tập có đối kháng).'),
        product: isEval
          ? '- Bảng điểm đánh giá Đạt / Chưa đạt theo Rubric Thông tư 22/2021 và nhận xét định hướng cải thiện cho từng học sinh.'
          : '- Học sinh hoàn thành đủ số lượt lặp lại theo nhóm năng lực, sửa được lỗi sai cá nhân và nâng cao hiệu quả phối hợp đồng đội.',
        step1: isEval
          ? '- GV công bố danh sách lượt kiểm tra, phân công khu vực kiểm tra chính và khu vực tự ôn cho các tổ chưa đến lượt.'
          : '- GV chia sân thành 4 khu vực theo trình độ, phổ biến khối lượng – cường độ lượt tập và giao nhiệm vụ cho các nhóm trưởng điều hành.',
        step2: isEval
          ? '- HS lần lượt thực hiện nội dung kiểm tra theo đúng hiệu lệnh và quy chuẩn an toàn; các tổ còn lại quan sát học tập và hỗ trợ nhặt bóng.'
          : '- HS tập luyện tuần tự theo chuỗi bài tập SGK (cá nhân → cặp đôi → nhóm 3–5 người); các cặp dùng tiêu chí ngắn để góp ý sửa lỗi cho nhau.',
        step3:
          '- GV di chuyển bao quát sân, hỗ trợ sửa lỗi trực tiếp cho HS còn lúng túng; đại diện các nhóm báo cáo kết quả và lỗi phổ biến vừa khắc phục.',
        step4: isEval
          ? '- GV tổng hợp kết quả kiểm tra, nhận xét ưu – nhược điểm chung của lớp và ghi nhận các học sinh cần kiểm tra bổ sung.'
          : '- GV đánh giá mức độ hoàn thành của từng tổ, chuẩn hóa lại nhịp động tác/vị trí chiến thuật trước khi chuyển sang phần vận dụng.',
      },
      {
        id: 'act_4',
        title: 'Hoạt động 4: Vận dụng, trò chơi bổ trợ & Hồi tĩnh',
        duration: 7,
        objective:
          '- Vận dụng kĩ – chiến thuật vừa học vào trò chơi thi đua / đấu tập thực tế.\n- Thực hiện thả lỏng tích cực đưa cơ thể về trạng thái hồi tĩnh và giao nhiệm vụ tự tập hằng tuần.',
        content: `${item.supplementaryGame ? `- ${item.supplementaryGame}.\n` : ''}- Câu hỏi vận dụng SGK GDTC 12 (KNTT):\n  + ${item.applicationQuestions.join('\n  + ')}\n- Thả lỏng tích cực (rũ cơ tay chân, kéo giãn nhẹ, hít thở sâu), nhận xét tiết học và dặn dò.`,
        product:
          '- Kết quả thi đua trò chơi giữa các đội; HS trả lời được câu hỏi vận dụng thực tiễn và nắm rõ nhiệm vụ tự rèn luyện.',
        step1:
          '- GV phổ biến luật chơi an toàn, chia đội thi đua cân bằng và nêu câu hỏi vận dụng gắn với thi đấu Bóng rổ 3×3 / rèn luyện sức khỏe.',
        step2:
          '- HS hào hứng tham gia trò chơi bổ trợ đúng luật; kết thúc trò chơi tập hợp đội hình giãn cách thực hiện thả lỏng toàn thân.',
        step3:
          '- GV mời 1–2 HS trả lời nhanh câu hỏi vận dụng SGK; các tổ tự đánh giá tinh thần hợp tác và ý thức kỉ luật.',
        step4:
          '- GV tổng kết tiết học, biểu dương các cá nhân/tổ tiến bộ, hướng dẫn nội dung chuẩn bị cho tiết sau và cho lớp giải tán.',
      },
    ],
    reflectionNote:
      'Tiết học bám sát SGK GDTC 12 – Bóng rổ (Kết nối tri thức) và PPCT 70 tiết. Cần lưu ý phân hóa cự li chuyền/ném và cường độ đối kháng phù hợp giữa nhóm nam – nữ.',
    approverTitle: 'TỔ TRƯỞNG CHUYÊN MÔN',
    approverName: 'Nguyễn Thị Hoa',
    approvalDate: 'Ngày ..... tháng ..... năm 2026',
  });
}

// ============================================================================
// Thư viện 7 Kĩ thuật & Chiến thuật trọng tâm Bóng rổ 12 (SGK KNTT)
// ============================================================================

export const TECHNIQUE_GUIDES_12: TechniqueGuide[] = [
  {
    id: 'tech12_vcut',
    code: 'BR12-CĐ2-B1',
    title: 'Kĩ thuật di chuyển đổi hướng hình chữ V (Lớp 12)',
    topic: 'Lớp 12 · CĐ2 Bài 1',
    periodsRange: 'Tiết 5 – 12',
    durationSec: 6,
    keyMetrics: ['Đứng góc 45° hướng rổ', 'Hạ trọng tâm đạp chân trụ', 'Cắt ngược ra vạch 3 điểm'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Đứng không bóng tại góc 45° bên phải (giao đường ném phạt kéo dài và vạch 3 điểm), hai chân mở tự nhiên, gối hơi khuỵu, mặt hướng về rổ quan sát người phòng thủ và đồng đội cầm bóng.',
        cuePoints: [
          'Giữ trọng tâm sẵn sàng bứt tốc vào khu vực giới hạn',
          'Quan sát vị trí người phòng thủ để chọn nhịp kéo người',
        ],
      },
      {
        id: 'action',
        label: '2. Thực hiện động tác',
        description:
          'Chạy nhanh vào hướng rổ để kéo người phòng thủ di chuyển theo; khi đến khu vực giới hạn lập tức hạ thấp trọng tâm, đạp mạnh bàn chân phải đổi hướng đột ngột tạo góc chữ V, chạy ngược ra ngoài vạch 3 điểm nhận bóng.',
        cuePoints: [
          'Nhịp đổi hướng phải dứt khoát, biến tốc đột ngột (chậm vào – nhanh ra)',
          'Giơ tay làm tín hiệu rõ ràng cho đồng đội chuyền bóng',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Bắt bóng chắc chắn bằng hai tay, hạ thấp trọng tâm kéo bóng về trước bụng, xoay mặt về rổ về tư thế chuẩn bị tấn công (ném rổ, chuyền hoặc đột phá).',
        cuePoints: [
          'Giữ thăng bằng hai chân vững vàng ngay khi chạm bóng',
          'Không vội rời chân trụ tránh phạm luật chạy bước',
        ],
      },
    ],
    commonErrors: [
      {
        error: 'Chạy vòng cung tròn thay vì đổi hướng góc nhọn chữ V',
        cause: 'Không hạ thấp trọng tâm và không đạp phanh dứt khoát bằng chân ngoài',
        fix: 'Đặt cọc nấm tại đỉnh chữ V trong khu giới hạn, yêu cầu đặt bàn chân đạp phanh sát cọc rồi bật tách ngược ra',
      },
      {
        error: 'Không tách được người phòng thủ',
        cause: 'Tốc độ chạy vào và chạy ra đều nhau, thiếu nhịp biến tốc',
        fix: 'Tập nhịp 70% tốc độ khi chạy vào kéo người và 100% tốc độ khi đạp bật ra ngoài vạch 3 điểm',
      },
    ],
    sgkDrills: [
      'Bài tập 1 (SGK 12 tr. 29): Di chuyển đổi hướng hình chữ V nhận bóng tại góc 45°',
      'Bài tập 2 (SGK 12 tr. 29): Di chuyển chữ V tới vị trí thẳng hướng rổ ngoài vòng 3 điểm nhận bóng',
      'Bài tập 3 (SGK 12 tr. 29): Di chuyển chữ V kết hợp dẫn bóng ném rổ (không → có người phòng thủ)',
      'Trò chơi bổ trợ (SGK 12 tr. 30): Di chuyển chữ V ném rổ',
    ],
  },
  {
    id: 'tech12_boxout',
    code: 'BR12-CĐ2-B2',
    title: 'Kĩ thuật chặn người tranh bóng bật bảng (Lớp 12)',
    topic: 'Lớp 12 · CĐ2 Bài 2',
    periodsRange: 'Tiết 13 – 18',
    durationSec: 6,
    keyMetrics: ['Áp sát ngay khi ném', 'Xoay trụ tì lưng – hông', 'Mắt hướng rổ bắt bóng'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị & Áp sát',
        description:
          'Ngay khi bóng rời tay người ném rổ, người phòng thủ lập tức hạ thấp trọng tâm, bước chân phải áp sát người tấn công, nâng cánh tay phải tiếp xúc nhẹ thân trên đối phương để xác định vị trí.',
        cuePoints: [
          'Phản xạ tìm người kèm trước khi lao vào bóng',
          'Không dùng tay xô đẩy hoặc kéo áo đối phương',
        ],
      },
      {
        id: 'action',
        label: '2. Xoay trụ & Tì chặn (Box-out)',
        description:
          'Lấy chân phải làm trụ xoay người đưa chân còn lại đặt ngang bằng chân phải (rộng hơn vai), tì vững lưng và hông vào người tấn công để khoá đường lao vào rổ; đầu và thân hướng thẳng về rổ.',
        cuePoints: [
          'Hạ thấp mông tạo điểm tì hông vững chắc, hai gối khuỵu sâu',
          'Hai tay mở tự nhiên cao ngang vai sẵn sàng bật bắt bóng',
        ],
      },
      {
        id: 'finish',
        label: '3. Bật nhảy bắt bóng bật bảng',
        description:
          'Phán đoán điểm rơi của bóng bật bảng, bật nhảy hai chân mạnh mẽ bắt gọn bóng ở điểm cao nhất, tiếp đất thăng bằng kéo bóng bảo vệ trước ngực và quan sát phát động phản công.',
        cuePoints: [
          'Kéo bóng về ngang cằm, hai khuỷu tay mở nhẹ bảo vệ bóng',
          'Ngẩng đầu tìm đồng đội mở pha tấn công nhanh',
        ],
      },
    ],
    commonErrors: [
      {
        error: 'Quay lưng nhìn bóng ngay mà quên áp sát đối thủ',
        cause: 'Phản xạ nhìn theo quỹ đạo bóng mà không xác định vị trí người tấn công',
        fix: 'Tập bài tập 2 & 3 SGK theo cặp: bắt buộc chạm nhẹ cảm nhận đối thủ rồi mới xoay trụ tì lưng',
      },
      {
        error: 'Bị thổi lỗi đẩy người khi chặn bóng bật bảng',
        cause: 'Vung khuỷu tay hoặc ngả người đẩy mạnh về sau khi chưa đứng vững hai chân',
        fix: 'Giữ trọng tâm thấp, bước chân xoay trụ chiếm chỗ trước rồi giữ lưng thẳng tì hông hợp lệ',
      },
    ],
    sgkDrills: [
      'Bài tập 1 & 2 (SGK 12 tr. 34): Mô phỏng chặn người không người và với người đứng đối diện',
      'Bài tập 3 (SGK 12 tr. 34): Di chuyển chặn người phòng thủ người tấn công không bóng',
      'Bài tập 4 (SGK 12 tr. 35): Chặn người trong tình huống phòng thủ người ném rổ',
      'Bài tập 5 (SGK 12 tr. 35): Phối hợp ba người chặn người tranh bóng bật bảng',
    ],
  },
  {
    id: 'tech12_overhead_pass',
    code: 'BR12-CĐ2-B3',
    title: 'Kĩ thuật chuyền bóng một tay trên cao (Lớp 12)',
    topic: 'Lớp 12 · CĐ2 Bài 3',
    periodsRange: 'Tiết 20 – 25',
    durationSec: 6,
    keyMetrics: ['Chân sau góc 90°', 'Vung vòng cung qua đầu', 'Chuyền xa 8–12m'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Đứng chân trước chân sau rộng bằng vai; chân phải đặt sau tạo góc 90° với chân trái (mũi chân trái hướng thẳng hướng chuyền), hai tay cầm bóng tự nhiên trước bụng.',
        cuePoints: [
          'Mắt quan sát đồng đội và khoảng trống đường chuyền xa',
          'Bàn tay chuyền mở rộng đỡ nửa sau dưới quả bóng',
        ],
      },
      {
        id: 'action',
        label: '2. Vung tay & Đẩy bóng',
        description:
          'Đưa bóng từ trước ra sau, chuyển trọng tâm về chân sau, tay hỗ trợ rời bóng; tay chuyền vung vòng cung từ dưới lên trên – sau ra trước qua đầu, đồng thời đạp mạnh chân sau dồn trọng tâm về chân trước. Khi cánh tay gần đỉnh đầu, dùng lực cánh tay và cổ tay miết đẩy bóng đi hơi chếch trước mặt.',
        cuePoints: [
          'Phối hợp nhịp nhàng lực đạp chân sau → xoay hông → vung vai → gập cổ tay',
          'Quỹ đạo bóng có vòng cung hợp lí, tránh chuyền quá bổng hoặc quá thấp',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Chân sau theo đà bước tự nhiên lên trước giữ thăng bằng, các ngón tay chuyền hướng theo mục tiêu rồi nhanh chóng di chuyển tham gia tình huống tiếp theo.',
        cuePoints: ['Giữ thăng bằng không lao ngã về trước khi chuyền lực mạnh'],
      },
    ],
    commonErrors: [
      {
        error: 'Bóng đi lệch hướng hoặc thiếu lực ở cự li 8–12m',
        cause: 'Chỉ dùng lực cánh tay, không chuyển trọng tâm từ chân sau sang chân trước',
        fix: 'Tập mô phỏng động tác đạp chân sau – xoay hông bước lên trước ở cự li 3–5m rồi nâng dần 8–12m',
      },
      {
        error: 'Quỹ đạo bóng quá cao, bay chậm dễ bị đối phương cắt',
        cause: 'Thả bóng quá sớm khi cánh tay chưa vung qua đỉnh đầu',
        fix: 'Gập cổ tay miết bóng dứt khoát tại thời điểm tay hơi chếch phía trước trán',
      },
    ],
    sgkDrills: [
      'Bài tập 1 & 2 (SGK 12 tr. 40): Mô phỏng động tác & chuyền bóng một tay trên cao cự li gần 3–5m',
      'Bài tập 3 (SGK 12 tr. 40): Luân phiên chuyền 2 tay trước ngực và 1 tay trên cao cự li 3–5m',
      'Bài tập 4 (SGK 12 tr. 41): Chuyền bóng một tay trên cao cự li xa 8–12m dọc sân',
      'Bài tập 5 (SGK 12 tr. 41): Chuyền, bắt bóng cự li 8–12m ngang sân và ném rổ',
    ],
  },
  {
    id: 'tech12_spin180_shot',
    code: 'BR12-CĐ3-B1',
    title: 'Kĩ thuật xoay người 180° ném rổ (Lớp 12)',
    topic: 'Lớp 12 · CĐ3 Bài 1',
    periodsRange: 'Tiết 26 – 33',
    durationSec: 6.5,
    keyMetrics: ['Quay lưng về rổ', 'Chân trụ xoay 180°', 'Ném / nhảy ném thăng bằng'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Đứng xoay lưng về phía rổ (khi có người phòng thủ sau lưng), hai chân mở rộng bằng vai, gối hơi khuỵu giữ thăng bằng, hai tay cầm bóng tự nhiên bảo vệ trước bụng.',
        cuePoints: [
          'Cầm bóng chắc trước bụng, không giơ bóng hở cho đối phương cướp',
          'Xác định rõ chân trụ (chân trái) cố định trên mặt sân',
        ],
      },
      {
        id: 'action',
        label: '2. Quan sát, xoay 180° & Ném rổ',
        description:
          'Quay đầu quan sát xác định chính xác hướng rổ; lấy nửa trước bàn chân trái làm trụ xoay thân người 180° về bên trái. Khi thân đối diện hoàn toàn với rổ, hạ thấp trọng tâm thực hiện ném rổ tại chỗ hoặc bật nhảy ném rổ.',
        cuePoints: [
          'Đầu quay nhìn rổ trước khi vai và hông xoay hết 180°',
          'Không nhấc hay trượt chân trụ để tránh phạm luật chạy bước',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Cổ tay gập miết theo bóng tạo xoáy ngược, tiếp đất thăng bằng bằng hai chân khuỵu gối hoãn xung và đứng thẳng tự nhiên sẵn sàng tranh bóng bật bảng.',
        cuePoints: ['Giữ thân thẳng đứng khi bật nhảy ném, tránh ngả lệch sang một bên'],
      },
    ],
    commonErrors: [
      {
        error: 'Phạm luật chạy bước khi xoay người 180°',
        cause: 'Nhấc chân trụ hoặc xoay bằng gót làm dịch chuyển điểm đặt chân trụ',
        fix: 'Tập xoay chậm trên nửa trước bàn chân trái không bóng theo cặp cự li 3m trước khi ghép ném rổ',
      },
      {
        error: 'Mất phương hướng bảng rổ sau khi xoay nên ném thiếu chính xác',
        cause: 'Xoay thân xong mới ngẩng đầu tìm rổ',
        fix: 'Tập thói quen quay đầu định vị vành rổ ngay từ đầu pha xoay',
      },
    ],
    sgkDrills: [
      'Bài tập 1 & 2 (SGK 12 tr. 46): Mô phỏng và xoay người 180° theo cặp cự li 3m',
      'Bài tập 3 (SGK 12 tr. 47): Xoay người 180° tại chỗ ném rổ chính diện và góc 45° cự li 3m',
      'Bài tập 4 & 5 (SGK 12 tr. 47): Phối hợp tung/bắt bóng & chuyền/bắt bóng xoay 180° ném rổ',
      'Bài tập 6 & 7 (SGK 12 tr. 48): Phối hợp dẫn bóng / có người phòng thủ xoay 180° ném rổ',
    ],
  },
  {
    id: 'tech12_under_basket_shot',
    code: 'BR12-CĐ3-B2',
    title: 'Kĩ thuật ném bóng khi đứng dưới rổ (Lớp 12)',
    topic: 'Lớp 12 · CĐ3 Bài 2',
    periodsRange: 'Tiết 35 – 41',
    durationSec: 6,
    keyMetrics: ['Vai vuông góc bảng rổ', 'Bật nhảy bằng 2 chân', 'Miết bóng xoáy vào bảng'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Đứng ngay khu vực dưới rổ, trục vai vuông góc với bảng rổ (tay ném ở phía ngoài xa đường biên cuối để dùng thân che chắn bóng), hai tay cầm bóng trước bụng, hai gối hơi khuỵu, mắt nhìn rổ.',
        cuePoints: [
          'Trục vai vuông góc bảng rổ giúp che chắn bóng tốt và dễ căn góc bảng',
          'Mắt tập trung vào ô vuông mục tiêu trên bảng rổ',
        ],
      },
      {
        id: 'action',
        label: '2. Bật nhảy & Miết bóng vào bảng',
        description:
          'Bật nhảy thẳng lên cao bằng cả hai chân, đồng thời đưa bóng từ dưới lên cao. Gần đạt điểm cao nhất thì nâng khuỷu tay phải (tay ném), thả tay trái hỗ trợ, xoay cổ tay miết nhẹ các ngón tay đưa bóng xoáy chạm bảng rổ bật xuống rổ.',
        cuePoints: [
          'Bật thẳng lên trên không lao người về trước gây va chạm',
          'Lực cổ tay mềm mại tạo độ xoáy nhẹ để bóng chạm bảng rơi gọn vào rổ',
        ],
      },
      {
        id: 'finish',
        label: '3. Tiếp đất hoãn xung',
        description:
          'Mắt nhìn theo quỹ đạo bóng, tiếp đất chủ động bằng nửa trước hai bàn chân kết hợp khuỵu gối hoãn xung giảm chấn động rồi đứng thẳng tự nhiên.',
        cuePoints: ['Luôn khuỵu gối mềm khi tiếp đất để bảo vệ khớp gối và cổ chân'],
      },
    ],
    commonErrors: [
      {
        error: 'Bóng đập mạnh vào bảng bật vọt ra xa',
        cause: 'Dùng quá nhiều lực cánh tay và không kiểm soát độ mềm cổ tay',
        fix: 'Tập bài tập 2 SGK tự tung – bắt bóng rồi bật nhẹ đặt bóng chạm góc trên ô vuông bảng rổ',
      },
      {
        error: 'Đứng xoay mặt chính diện bảng rổ nên dễ bị hậu vệ chắn bóng',
        cause: 'Đặt sai trục vai khi vào vị trí dưới rổ',
        fix: 'Điều chỉnh trục vai vuông góc bảng rổ, dùng vai trong che chắn đối phương',
      },
    ],
    sgkDrills: [
      'Bài tập 1 & 2 (SGK 12 tr. 52): Mô phỏng không bóng & tung bắt lại bóng ném dưới rổ',
      'Bài tập 3 (SGK 12 tr. 52): Ném bóng khi đứng dưới rổ theo hàng dọc song song biên ngang',
      'Bài tập 4 & 5 (SGK 12 tr. 53): Phối hợp dẫn bóng tại chỗ/di chuyển vào khu vực dưới rổ ném bóng',
      'Bài tập 6 (SGK 12 tr. 54): Phối hợp chuyền, bắt bóng (nhóm A góc 45° → nhóm B dưới rổ) ném bóng',
    ],
  },
  {
    id: 'tech12_fast_break',
    code: 'BR12-CĐ4-B1',
    title: 'Chiến thuật tấn công nhanh (1 & 2 đường chuyền)',
    topic: 'Lớp 12 · CĐ4 Bài 1',
    periodsRange: 'Tiết 42 – 53',
    durationSec: 7,
    keyMetrics: ['Hoàn thành trong 2–5 giây', '1 đường chuyền dài', '2 đường chuyền qua tiếp ứng'],
    phases: [
      {
        id: 'prep',
        label: '1. Giành bóng & Khởi phát',
        description:
          'Ngay sau khi cướp bóng hoặc bắt bóng bật bảng ở sân nhà, cầu thủ nhanh chóng xoay người thoát truy cản, ngẩng đầu quan sát toàn sân; đồng đội lập tức tăng tốc chạy dọc biên lên sân đối phương.',
        cuePoints: [
          'Không giữ bóng quá lâu sau khi giành bóng',
          'Ưu tiên chuyền bóng nhanh hơn là dẫn bóng chậm',
        ],
      },
      {
        id: 'action',
        label: '2. Triển khai 1 hoặc 2 đường chuyền',
        description:
          '• 1 đường chuyền: dùng chuyền 1 tay trên cao đưa bóng dài trực tiếp cho đồng đội đã thoát xuống gần rổ đối phương.\n• 2 đường chuyền: chuyền nhanh ra cho người tiếp ứng ở góc 45°/biên rồi chạy thoát kèm lên rổ nhận lại bóng hoặc để người tiếp ứng chuyền cho đồng đội thứ 3 băng lên.',
        cuePoints: [
          'Đường chuyền cần đón trước hướng chạy của đồng đội',
          'Giữ khoảng cách rộng hai cánh kéo giãn hậu vệ đối phương',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc ghi điểm nhanh',
        description:
          'Người nhận bóng quyết đoán lên rổ 2 bước hoặc ném bóng khi đứng dưới rổ trước khi đối phương kịp tổ chức hệ thống phòng ngự (toàn pha chỉ trong 2–5 giây).',
        cuePoints: ['Đồng đội còn lại chạy theo sau sẵn sàng bắt bóng bật bảng bồi rổ'],
      },
    ],
    commonErrors: [
      {
        error: 'Giữ bóng quá lâu sau khi bắt bóng bật bảng làm mất thời cơ',
        cause: 'Quen nhồi bóng xuống sân ngay tại chỗ thay vì quan sát chuyền ngay',
        fix: 'Quy định trong bài tập 3 & 4 SGK: sau khi bắt bóng bật bảng phải chuyền bóng đi trong vòng 1–2 giây',
      },
      {
        error: 'Đường chuyền dài hỏng hoặc rơi sau lưng đồng đội',
        cause: 'Chưa ước lượng đúng tốc độ chạy của người nhận khi chuyền 1 tay trên cao',
        fix: 'Tập bài tập 4–6 SGK phối hợp chuyền đón điểm rơi trước mặt đồng đội 1–2 bước chạy',
      },
    ],
    sgkDrills: [
      'Bài tập 1 & 2 (SGK 12 tr. 58–59): Bắt bóng bật bảng & dẫn bóng di chuyển ném rổ toàn sân',
      'Bài tập 3 (SGK 12 tr. 59): Bắt bóng bật bảng chuyền người tiếp ứng góc 45° dẫn bóng ném rổ',
      'Bài tập 4 (SGK 12 tr. 60): Phối hợp tấn công nhanh bằng 1 đường chuyền (chuyền 1 tay trên cao)',
      'Bài tập 5 & 6 (SGK 12 tr. 60): Phối hợp 3 người tấn công nhanh bằng 2 đường chuyền',
    ],
  },
  {
    id: 'tech12_man_defense',
    code: 'BR12-CĐ4-B2',
    title: 'Chiến thuật phòng thủ kèm người 1 – 1 nửa sân',
    topic: 'Lớp 12 · CĐ4 Bài 2',
    periodsRange: 'Tiết 55 – 68',
    durationSec: 7,
    keyMetrics: ['1 tay cao – 1 tay thấp', 'Tam giác quan sát', 'Khoảng cách 1 cánh tay'],
    phases: [
      {
        id: 'prep',
        label: '1. Kèm người có bóng',
        description:
          'Đứng giữa đối thủ và rổ, giữ khoảng cách 1 bước chân hoặc 1 cánh tay; hai chân rộng hơn vai, gối khuỵu thấp; 1 tay giơ cao lòng bàn tay hướng trước hạn chế ném/chuyền qua đầu, 1 tay dang chếch trước gối lòng bàn tay hơi ngửa hạn chế dẫn bóng đột phá.',
        cuePoints: [
          'Không đứng quá sát gây dễ bị đối thủ đột phá vượt qua',
          'Trượt chân bám sát liên tục, không bắt chéo chân',
        ],
      },
      {
        id: 'action',
        label: '2. Kèm người không bóng (Tam giác quan sát)',
        description:
          'Lùi sâu hơn một bước vào phía rổ để tạo thành tam giác quan sát gồm 3 đỉnh: người phòng thủ – người có bóng – người tấn công không bóng. Quan sát đồng thời cả bóng và đối thủ để cắt đường chuyền hoặc chặn xâm nhập dưới rổ.',
        cuePoints: [
          'Luôn nhìn thấy đồng thời quả bóng và người mình kèm',
          'Chủ động hoán đổi vị trí nếu kèm đối thủ chênh lệch thể hình quá lớn',
        ],
      },
      {
        id: 'finish',
        label: '3. Ép hết thời gian & Tranh bóng bật bảng',
        description:
          'Duy trì áp lực đồng đội phá vỡ phối hợp tấn công của đối phương, ép vi phạm luật 12 giây (3×3) / 14–24 giây (5×5) và lập tức thực hiện Box-out khi đối thủ buộc phải ném khó.',
        cuePoints: ['Giao tiếp khẩu lệnh liên tục giữa các vị trí phòng thủ'],
      },
    ],
    commonErrors: [
      {
        error: 'Đứng quá sát người cầm bóng nên dễ bị đột phá qua người',
        cause: 'Muốn cướp bóng trực tiếp làm mất thế cân bằng chân',
        fix: 'Luôn duy trì khoảng cách chuẩn 1 bước chân / 1 cánh tay và chỉ vươn tay cản khi giữ vững trụ',
      },
      {
        error: 'Chỉ nhìn bóng mà để mất dấu người tấn công không bóng cắt rổ',
        cause: 'Không thiết lập được vị trí tam giác quan sát',
        fix: 'Tập bài tập 3 SGK: đặt 3 điểm đánh dấu tam giác trên sân để HS đứng đúng đỉnh quan sát',
      },
    ],
    sgkDrills: [
      'Bài tập 1 (SGK 12 tr. 65): Di chuyển phòng thủ theo hiệu lệnh tiến – lùi – trái – phải',
      'Bài tập 2 (SGK 12 tr. 65): Phòng thủ 1–1 người có bóng (1 tay cao, 1 tay thấp)',
      'Bài tập 3 (SGK 12 tr. 66): Phòng thủ 1–1 người không bóng theo tam giác quan sát',
      'Bài tập 4 & 5 (SGK 12 tr. 66–67): Phối hợp nhóm 2×2 / 3×3 / 5×5 phòng thủ kèm người 1–1 nửa sân',
    ],
  },
];

// ============================================================================
// Phiếu đánh giá (Rubric) Thông tư 22/2021 — Bóng rổ 12 (KNTT)
// ============================================================================

export const RUBRICS_12: EvaluationRubric[] = [
  {
    id: 'rubric12_vcut_boxout',
    title: 'Phiếu đánh giá GHK I (Lớp 12): Di chuyển đổi hướng chữ V & Chặn người bật bảng',
    subject: 'Giáo dục thể chất (Bóng rổ 12)',
    techniqueTag: 'Lớp 12 · CĐ2 Bài 1 & 2',
    criteria: [
      {
        id: 'c1',
        name: 'Kĩ thuật di chuyển đổi hướng hình chữ V nhận bóng',
        weight: 35,
        levels: {
          excellent: 'Chạy kéo người hợp lí, hạ trọng tâm đạp chân trụ đổi hướng chữ V sắc nét, bật tách nhanh ra vạch 3 điểm nhận bóng chắc.',
          good: 'Đổi hướng đúng hình chữ V và nhận bóng ổn định, nhịp biến tốc khá rõ.',
          pass: 'Thực hiện được quỹ đạo chữ V ở tốc độ trung bình, còn hơi chậm ở nhịp đạp chân trụ.',
          fail: 'Chạy vòng tròn không rõ góc chữ V hoặc mất thăng bằng, rơi bóng khi tiếp nhận.',
        },
      },
      {
        id: 'c2',
        name: 'Kĩ thuật chặn người tranh bóng bật bảng (Box-out)',
        weight: 35,
        levels: {
          excellent: 'Phản xạ áp sát nhanh ngay khi ném, xoay trụ vững, tì lưng – hông đúng luật không đẩy kéo và bật bắt bóng chắc chắn.',
          good: 'Thực hiện đúng trình tự áp sát – xoay trụ – tì lưng, bắt được bóng bật bảng ở mức khá.',
          pass: 'Biết xoay người chặn đối thủ nhưng phản xạ hơi chậm hoặc trọng tâm còn hơi cao.',
          fail: 'Quay lưng bỏ quên người kèm hoặc phạm lỗi đẩy, kéo đối phương.',
        },
      },
      {
        id: 'c3',
        name: 'An toàn, tuân thủ luật 3×3 & Thái độ tập luyện',
        weight: 30,
        levels: {
          excellent: 'Tập luyện tích cực, hỗ trợ cặp đôi sửa lỗi tốt, tuân thủ tuyệt đối quy tắc an toàn và luật thi đấu.',
          good: 'Tự giác hoàn thành đủ lượt kiểm tra, giữ kỉ luật sân bãi tốt.',
          pass: 'Hoàn thành yêu cầu tối thiểu, cần nhắc nhở nhẹ về tốc độ di chuyển.',
          fail: 'Thiếu nghiêm túc, không hoàn thành đủ nội dung kiểm tra.',
        },
      },
    ],
  },
  {
    id: 'rubric12_pass_spin180',
    title: 'Phiếu đánh giá CHK I (Lớp 12): Chuyền 1 tay trên cao & Xoay người 180° ném rổ',
    subject: 'Giáo dục thể chất (Bóng rổ 12)',
    techniqueTag: 'Lớp 12 · CĐ2 Bài 3 & CĐ3 Bài 1',
    criteria: [
      {
        id: 'c1',
        name: 'Kĩ thuật chuyền bóng một tay trên cao (cự li 8–12m)',
        weight: 35,
        levels: {
          excellent: 'Chân sau góc 90°, chuyển trọng tâm dứt khoát, vung tay vòng cung qua đầu miết bóng bay đúng quỹ đạo và chính xác ≥ 4/5 lần.',
          good: 'Thực hiện đúng cấu trúc vung tay qua đầu và chuyển trọng tâm, đạt 3/5 lần trúng mục tiêu.',
          pass: 'Chuyền được bóng tới đồng đội ở cự li quy định (2/5 lần) nhưng lực chân phối hợp chưa mượt.',
          fail: 'Ném sai tư thế, bóng lệch hướng nhiều lần hoặc không tới cự li yêu cầu.',
        },
      },
      {
        id: 'c2',
        name: 'Kĩ thuật xoay người 180° ném rổ (cự li 3m)',
        weight: 35,
        levels: {
          excellent: 'Quan sát rổ sớm, xoay 180° mượt trên nửa trước chân trụ (không chạy bước), ném rổ thăng bằng đạt ≥ 3/5 quả trúng.',
          good: 'Xoay trụ đúng luật không chạy bước, tư thế ném tốt đạt 2/5 quả trúng hoặc chạm vành ổn định.',
          pass: 'Thực hiện đúng trình tự xoay 180° ở tốc độ chậm, không phạm luật chạy bước.',
          fail: 'Liên tục phạm luật chạy bước khi xoay hoặc mất thăng bằng không hoàn thành động tác ném.',
        },
      },
      {
        id: 'c3',
        name: 'Khả năng kết hợp tình huống & Tự giác rèn luyện',
        weight: 30,
        levels: {
          excellent: 'Vận dụng linh hoạt chuyền xa và xoay 180° trong phối hợp nhóm, thái độ nghiêm túc gương mẫu.',
          good: 'Hoàn thành tốt các bài tập kiểm tra, phối hợp ăn ý với bạn chuyền bóng.',
          pass: 'Thực hiện đạt yêu cầu cơ bản trong tình huống tĩnh không người kèm.',
          fail: 'Chưa chuẩn bị tốt, thiếu tập trung khi kiểm tra.',
        },
      },
    ],
  },
  {
    id: 'rubric12_under_fastbreak',
    title: 'Phiếu đánh giá GHK II (Lớp 12): Ném bóng dưới rổ & Chiến thuật tấn công nhanh',
    subject: 'Giáo dục thể chất (Bóng rổ 12)',
    techniqueTag: 'Lớp 12 · CĐ3 Bài 2 & CĐ4 Bài 1',
    criteria: [
      {
        id: 'c1',
        name: 'Kĩ thuật ném bóng khi đứng dưới rổ (hai bên bảng)',
        weight: 35,
        levels: {
          excellent: 'Trục vai vuông góc bảng rổ, bật 2 chân cao, miết bóng xoáy chạm bảng gọn vào rổ ≥ 4/5 quả, tiếp đất hoãn xung chuẩn.',
          good: 'Đúng trục vai và bật 2 chân, đạt 3/5 quả vào rổ, tiếp đất khá êm.',
          pass: 'Thực hiện được động tác ném dưới rổ (2/5 quả vào), đôi lúc lực chạm bảng hơi mạnh.',
          fail: 'Đứng sai trục vai, ném thiếu kiểm soát lực (< 2/5 quả) hoặc tiếp đất cứng gối.',
        },
      },
      {
        id: 'c2',
        name: 'Phối hợp chiến thuật tấn công nhanh (1 hoặc 2 đường chuyền)',
        weight: 35,
        levels: {
          excellent: 'Khởi phát ngay không giữ bóng lâu, chuyền đón chính xác và dứt điểm toàn sân trong ≤ 5 giây.',
          good: 'Phối hợp đúng sơ đồ 1 hoặc 2 đường chuyền, tốc độ triển khai tốt và hoàn thành pha tấn công.',
          pass: 'Thực hiện được đường chuyền lên sân đối phương nhưng tốc độ chuyển đổi còn hơi chậm.',
          fail: 'Giữ bóng quá lâu, chuyền hỏng hoặc không nắm được vị trí chạy chỗ của đồng đội.',
        },
      },
      {
        id: 'c3',
        name: 'Tinh thần đồng đội & An toàn thi đấu',
        weight: 30,
        levels: {
          excellent: 'Chủ động quan sát đồng đội, phối hợp ăn ý và giữ an toàn tuyệt đối khi tốc độ cao.',
          good: 'Hợp tác tốt trong nhóm 2–3 người, chấp hành nghiêm điều hành của GV.',
          pass: 'Hoàn thành đủ lượt phối hợp theo phân công.',
          fail: 'Chơi cá nhân, không tuân thủ sơ đồ phối hợp của nhóm.',
        },
      },
    ],
  },
  {
    id: 'rubric12_defense_3x3',
    title: 'Phiếu đánh giá CHK II (Lớp 12): Phòng thủ kèm người 1–1 nửa sân & Trọng tài 3×3',
    subject: 'Giáo dục thể chất (Bóng rổ 12)',
    techniqueTag: 'Lớp 12 · CĐ4 Bài 2 & CĐ1 Bài 2',
    criteria: [
      {
        id: 'c1',
        name: 'Phòng thủ 1–1 người có bóng & người không bóng',
        weight: 40,
        levels: {
          excellent: 'Giữ khoảng cách 1 cánh tay, tư thế 1 tay cao – 1 tay thấp chuẩn; tạo tam giác quan sát cắt đường chuyền hiệu quả khi kèm người không bóng.',
          good: 'Trượt bám sát tốt người có bóng và biết lùi tạo tam giác quan sát khi đối phương không bóng.',
          pass: 'Biết bám kèm đúng người được phân công nhưng đôi lúc đứng quá gần hoặc quên quan sát bóng.',
          fail: 'Thường xuyên để mất người kèm, không giữ tư thế hạ trọng tâm hoặc phạm lỗi tay liên tục.',
        },
      },
      {
        id: 'c2',
        name: 'Vận dụng tổng hợp trong đấu tập 3×3',
        weight: 35,
        levels: {
          excellent: 'Kết nối nhịp nhàng phòng thủ 1–1 → Box-out → chuyển đổi tấn công nhanh / dứt điểm trong đấu tập 3×3.',
          good: 'Vận dụng tốt các kĩ – chiến thuật đã học trong tình huống đối kháng 3×3.',
          pass: 'Tham gia đấu tập đúng luật, thể hiện được một số tình huống kĩ – chiến thuật cơ bản.',
          fail: 'Thụ động trên sân, liên tục vi phạm luật thi đấu 3×3.',
        },
      },
      {
        id: 'c3',
        name: 'Hiểu Luật Bóng rổ 3×3 FIBA 2021 & Thực hành trọng tài',
        weight: 25,
        levels: {
          excellent: 'Nắm chắc cách tính điểm 1–2 điểm, luật 12 giây, lỗi đồng đội (7/10) và thực hiện chuẩn xác kí hiệu trọng tài trước/sau.',
          good: 'Trả lời đúng các điều luật cơ bản và phối hợp làm trọng tài/thư kí tốt.',
          pass: 'Nhận biết được các lỗi cơ bản và cách tính điểm 3×3.',
          fail: 'Chưa nắm được quy định cơ bản của luật thi đấu Bóng rổ 3×3.',
        },
      },
    ],
  },
];
