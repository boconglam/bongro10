import {
  AssessmentSpecRow,
  BinaryRubricCriterion,
  LessonAssessmentPackage,
  LessonMilestoneKind,
  LessonPlan,
} from '../types';

function resolveGradeFromPlan(plan: Pick<LessonPlan, 'gradeLevel' | 'subjectName'>): '10' | '11' | '12' {
  const g = (plan.gradeLevel || '').trim();
  if (/(?:^|\D)11(?:\D|$)/.test(g)) return '11';
  if (/(?:^|\D)12(?:\D|$)/.test(g)) return '12';
  if (/(?:^|\D)10(?:\D|$)/.test(g)) return '10';
  const s = (plan.subjectName || '').toLowerCase();
  if (s.includes('11')) return '11';
  if (s.includes('12')) return '12';
  return '10';
}

interface MilestoneEntrySeed {
  period: number;
  milestoneKind: LessonMilestoneKind;
  milestoneLabel: string;
  specTitle: string;
  specIntro: string;
  specRows: AssessmentSpecRow[];
  rubricTitle: string;
  passRule: string;
  rubricRows: BinaryRubricCriterion[];
}

function buildPackage(grade: '10' | '11' | '12', seed: MilestoneEntrySeed): LessonAssessmentPackage {
  return {
    grade,
    ...seed,
  };
}

// ============================================================================
// KHỐI 10 — BÓNG RỔ 10 (KNTT): Bảng đặc tả & Rubric Đạt / Chưa đạt
// Tiết kiểm tra: 21, 31, 62, 69 (Ôn tập), 70
// Tiết cuối bài / cuối chủ đề: 2, 4, 11, 20, 30, 43, 44, 55, 68
// ============================================================================

const GRADE_10_SEEDS: MilestoneEntrySeed[] = [
  {
    period: 2,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Phần 1: Kiến thức chung (lồng ghép Tiết 2)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ CUỐI CHỦ ĐỀ KIẾN THỨC CHUNG (LỚP 10)',
    specIntro:
      'Đánh giá nhận thức vận dụng yếu tố tự nhiên, dinh dưỡng hợp lí và năng lượng trong tập luyện TDTT (SGK GDTC 10 tr. 4–8) lồng ghép thực hành Kĩ thuật di chuyển.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Yếu tố tự nhiên & Dinh dưỡng thể thao (Phần 1)',
        learningOutcome:
          'Trình bày được vai trò của không khí, nước, ánh nắng và 3 nhóm chất sinh năng lượng (Gluxit, Lipit, Prôtêin) trong tập luyện.',
        levelKnow: 'Nêu được 3 yếu tố tự nhiên và 3 chất dinh dưỡng cơ bản.',
        levelUnderstand:
          'Giải thích được nguyên tắc bù nước, thời điểm tắm nắng/không khí và lựa chọn bữa ăn trước – sau tập.',
        levelApply:
          'Xây dựng được thói quen mang nước uống, trang phục thoáng khí và khởi động an toàn khi tập ngoài trời.',
        methodTool: 'Vấn đáp nhanh 2 phút cuối giờ / Phiếu hỏi đáp & quan sát thực hành.',
      },
      {
        stt: 2,
        contentArea: 'Thực hành Kĩ thuật di chuyển bước đầu',
        learningOutcome: 'Thực hiện đúng tư thế chuẩn bị cơ bản, giữ trọng tâm thấp khi di chuyển.',
        levelKnow: 'Nhận biết vị trí hai chân rộng bằng vai, gối khuỵu.',
        levelUnderstand: 'Phối hợp đánh tay giữ thăng bằng khi dừng đột ngột.',
        levelApply: 'Tham gia trò chơi khởi động di chuyển an toàn không va chạm.',
        methodTool: 'Quan sát trực tiếp qua Bảng kiểm Đạt / Chưa đạt.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI PHẦN KIẾN THỨC CHUNG (TIẾT 2 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt tiêu chí 1 (kiến thức cốt lõi) và tối thiểu 2/3 tiêu chí đánh giá. Xếp loại Chưa đạt (CĐ): Không trả lời được nguyên tắc an toàn tự nhiên – dinh dưỡng hoặc không hoàn thành hoạt động vận động.',
    rubricRows: [
      {
        id: 'g10_p2_r1',
        criterion: '1. Kiến thức yếu tố tự nhiên & dinh dưỡng',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Nêu đúng ít nhất 2 nguyên tắc sử dụng yếu tố tự nhiên và cách bổ sung nước, dinh dưỡng hợp lí khi tập luyện.',
        chuaDatStandard: 'Chưa nêu được nguyên tắc cơ bản hoặc hiểu sai gây nguy cơ say nắng/mất nước.',
      },
      {
        id: 'g10_p2_r2',
        criterion: '2. Thực hành tư thế di chuyển bước đầu',
        weightLabel: '35%',
        datStandard: 'Hạ trọng tâm đúng tư thế chuẩn bị, hoàn thành đủ lượt chạy – dừng an toàn theo hiệu lệnh.',
        chuaDatStandard: 'Đứng thẳng gối cứng, thường xuyên mất thăng bằng hoặc bỏ lượt tập.',
      },
      {
        id: 'g10_p2_r3',
        criterion: '3. Chuẩn bị trang phục, nước uống & ý thức',
        weightLabel: '25%',
        datStandard: 'Mang đủ giày thể thao, trang phục đúng quy định và hợp tác tốt với nhóm.',
        chuaDatStandard: 'Trang phục không phù hợp vận động hoặc thiếu hợp tác khi tập luyện.',
      },
    ],
  },
  {
    period: 4,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 1 – Chủ đề 1 (lồng ghép Tiết 4)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ CUỐI BÀI 1 – CHỦ ĐỀ 1 (LỚP 10)',
    specIntro:
      'Đánh giá kiến thức Sơ lược lịch sử phát triển môn Bóng rổ thế giới & Việt Nam (SGK tr. 9–12) kết hợp thực hành di chuyển tiến – lùi và trượt ngang phòng thủ.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Lịch sử phát triển môn Bóng rổ (CĐ1 – Bài 1)',
        learningOutcome:
          'Trình bày được nguồn gốc môn Bóng rổ (James Naismith, 1891), Olympic 1936, FIBA và phong trào Bóng rổ Việt Nam.',
        levelKnow: 'Nêu đúng năm ra đời (1891), người sáng lập và tổ chức FIBA.',
        levelUnderstand: 'Trình bày được ý nghĩa giáo dục thể chất và tinh thần đồng đội của môn Bóng rổ.',
        levelApply: 'Liên hệ được giải đấu học sinh/chuyên nghiệp (VBA, Giải HS) để rèn luyện động cơ học tập.',
        methodTool: 'Hỏi đáp nhanh theo tổ / Trắc nghiệm miệng.',
      },
      {
        stt: 2,
        contentArea: 'Thực hành di chuyển tiến – lùi & trượt ngang',
        learningOutcome: 'Thực hiện nhịp trượt ngang không bắt chéo chân, trọng tâm ổn định.',
        levelKnow: 'Biết bước chân cùng hướng trước, chân kia kéo theo.',
        levelUnderstand: 'Giữ khoảng cách hai chân luôn rộng hơn vai, không nhấp nhô thân trên.',
        levelApply: 'Di chuyển linh hoạt trong trò chơi tiếp sức và bài tập theo cặp.',
        methodTool: 'Quan sát thực hành theo cặp đôi.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 1 – CHỦ ĐỀ 1 (TIẾT 4 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt tối thiểu 2/3 tiêu chí (trong đó phải đạt tiêu chí cốt lõi về lịch sử Bóng rổ và an toàn di chuyển). Xếp loại Chưa đạt (CĐ): Không đạt tiêu chí cốt lõi hoặc dưới 2/3 tiêu chí.',
    rubricRows: [
      {
        id: 'g10_p4_r1',
        criterion: '1. Kiến thức lịch sử Bóng rổ',
        weightLabel: '35% (Cốt lõi)',
        isCore: true,
        datStandard: 'Nêu chính xác nguồn gốc Bóng rổ (1891 – James Naismith) và một số cột mốc tại Việt Nam.',
        chuaDatStandard: 'Nhầm lẫn hoặc không trả lời được các mốc lịch sử cơ bản.',
      },
      {
        id: 'g10_p4_r2',
        criterion: '2. Kĩ thuật di chuyển tiến – lùi & trượt ngang',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Trượt ngang không bắt chéo chân, giữ gối khuỵu ổn định qua cự li 8–10m.',
        chuaDatStandard: 'Bắt chéo chân khi trượt ngang, đứng thẳng người hoặc chậm nhịp.',
      },
      {
        id: 'g10_p4_r3',
        criterion: '3. Thái độ & tinh thần tập thể',
        weightLabel: '25%',
        datStandard: 'Tích cực trả lời câu hỏi, cổ vũ và hỗ trợ bạn trong đội hình nhóm.',
        chuaDatStandard: 'Thụ động, không tham gia trao đổi hoặc thiếu ý thức kỉ luật.',
      },
    ],
  },
  {
    period: 11,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 1 – Chủ đề 2 (Tiết 11)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ CUỐI BÀI 1 – CHỦ ĐỀ 2 (LỚP 10)',
    specIntro:
      'Đánh giá tổng kết Bài 1 Chủ đề 2: Kĩ thuật di chuyển (chạy đổi hướng, dừng 1 nhịp/2 nhịp, trượt ngang phòng thủ, xoay người) sau 11 tiết học.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Kĩ thuật chạy đổi hướng & dừng đột ngột',
        learningOutcome: 'Thực hiện chạy tăng tốc, đạp đất đổi hướng dứt khoát và dừng đúng 1 nhịp hoặc 2 nhịp không trượt chân trụ.',
        levelKnow: 'Nhận biết cách đặt bàn chân ngoài khi đổi hướng và khuỵu gối hoãn xung khi dừng.',
        levelUnderstand: 'Phân biệt đúng tình huống dừng 1 nhịp và dừng 2 nhịp để giữ chân trụ hợp lệ.',
        levelApply: 'Phối hợp chạy đổi hướng zig-zag qua 4–5 cọc rồi dừng thăng bằng theo hiệu lệnh còi.',
        methodTool: 'Quan sát thực hành bài tập tổ hợp theo tổ.',
      },
      {
        stt: 2,
        contentArea: 'Kĩ thuật trượt ngang phòng thủ & xoay người',
        learningOutcome: 'Trượt ngang giữ trọng tâm thấp, hai tay mở kiểm soát không gian, không bắt chéo chân.',
        levelKnow: 'Nêu được vai trò hạ trọng tâm và hướng mắt quan sát ngực/bóng đối thủ.',
        levelUnderstand: 'Chuyển hướng trượt trái – phải liên tục mượt mà không bật nhảy cao.',
        levelApply: 'Kèm người không bóng trong khu vực hẹp 5m×5m an toàn, đúng tư thế.',
        methodTool: 'Rubric thực hành theo cặp (1 tấn công – 1 phòng thủ).',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 1 – CHỦ ĐỀ 2 (TIẾT 11 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Thực hiện đúng cả 2 tiêu chí kĩ thuật cốt lõi (đổi hướng – dừng thăng bằng và trượt ngang không bắt chéo chân) ở mức Đạt trở lên. Xếp loại Chưa đạt (CĐ): Phạm lỗi kéo lê chân/bắt chéo chân liên tục hoặc bỏ cuộc.',
    rubricRows: [
      {
        id: 'g10_p11_r1',
        criterion: '1. Chạy đổi hướng & dừng 1–2 nhịp',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chạy đổi hướng đúng lộ trình 4–5 cọc, dừng thăng bằng giữ vững chân trụ không ngã về trước.',
        chuaDatStandard: 'Mất thăng bằng khi dừng, bước thêm quá 2 bước hoặc bỏ qua cọc chuẩn.',
      },
      {
        id: 'g10_p11_r2',
        criterion: '2. Trượt ngang phòng thủ',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Hạ trọng tâm đều, không bắt chéo chân khi trượt ngang đổi hướng 2 lần liên tiếp.',
        chuaDatStandard: 'Đứng thẳng lưng, bắt chéo chân dễ mất thăng bằng hoặc di chuyển quá chậm.',
      },
      {
        id: 'g10_p11_r3',
        criterion: '3. Ý thức an toàn & tự sửa lỗi',
        weightLabel: '20%',
        datStandard: 'Giữ cự li an toàn, biết tự nhận xét lỗi trọng tâm hoặc nhịp bước của bản thân/bạn.',
        chuaDatStandard: 'Chen lấn mất an toàn hoặc không hợp tác chỉnh sửa động tác.',
      },
    ],
  },
  {
    period: 20,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 2 – Chủ đề 2 (Tiết 20)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ CUỐI BÀI 2 – CHỦ ĐỀ 2 (LỚP 10)',
    specIntro:
      'Đánh giá tổng kết Bài 2 Chủ đề 2: Kĩ thuật dẫn bóng (dẫn bóng cao/thấp tại chỗ và di chuyển thẳng, đổi hướng, tay không dẫn che bóng, không nhìn bóng).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Kĩ thuật dẫn bóng tại chỗ & di chuyển',
        learningOutcome: 'Dùng các đầu ngón tay và phần chai tay ấn/miết đẩy bóng nảy ngang hông (cao) hoặc dưới gối (thấp), không vỗ bóng bằng lòng bàn tay.',
        levelKnow: 'Nêu được điểm tiếp xúc bóng (đầu ngón tay – phần chai tay) và tư thế tay không dẫn che chắn.',
        levelUnderstand: 'Phân biệt được dẫn bóng cao (tăng tốc) và dẫn bóng thấp (bảo vệ bóng khi bị kèm).',
        levelApply: 'Dẫn bóng di chuyển 15m bằng tay thuận và tay không thuận luân phiên, mắt nhìn về phía trước ≥ 70% quãng đường.',
        methodTool: 'Kiểm tra thực hành qua 5 cọc hình nón kết hợp quan sát trực tiếp.',
      },
      {
        stt: 2,
        contentArea: 'Tuân thủ Luật dẫn bóng (Điều 24)',
        learningOutcome: 'Không phạm lỗi ngửa lòng bàn tay đón bóng (carried ball) hoặc hai lần dẫn bóng.',
        levelKnow: 'Nhận diện được lỗi hai lần dẫn bóng và lỗi đẩy bóng.',
        levelUnderstand: 'Giữ nhịp cổ tay – cẳng tay liên tục không ngắt quãng giữa chừng.',
        levelApply: 'Hoàn thành bài tập phối hợp dẫn bóng đổi hướng đúng luật trong suốt lượt kiểm tra.',
        methodTool: 'Bảng kiểm lỗi luật & Rubric Đạt / Chưa đạt.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 2 – CHỦ ĐỀ 2 (TIẾT 20 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Dẫn bóng liên tục bằng ngón tay qua 5 cọc không để bóng bật mất kiểm soát quá 1 lần, không phạm lỗi ngửa tay/hai lần dẫn bóng. Xếp loại Chưa đạt (CĐ): Vỗ lòng bàn tay liên tục, phạm lỗi luật hoặc mất kiểm soát bóng nhiều lần.',
    rubricRows: [
      {
        id: 'g10_p20_r1',
        criterion: '1. Kĩ thuật tiếp xúc & điều khiển bóng',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Tiếp xúc bằng đầu ngón tay, gập duỗi cổ tay – cẳng tay nhịp nhàng, bóng nảy đều ngang thắt lưng/dưới gối.',
        chuaDatStandard: 'Đập bóng bằng cả lòng bàn tay, động tác cứng khiến bóng nảy cao quá ngực hoặc lệch hướng.',
      },
      {
        id: 'g10_p20_r2',
        criterion: '2. Dẫn bóng di chuyển đổi hướng & quan sát',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Dẫn bóng qua 5 cọc 15m liên tục, mắt có quan sát phía trước và đổi tay/che bóng hợp lí.',
        chuaDatStandard: 'Cúi gằm đầu nhìn bóng suốt quãng đường, để bóng lăn khỏi tầm kiểm soát ≥ 2 lần.',
      },
      {
        id: 'g10_p20_r3',
        criterion: '3. Thực hiện đúng luật dẫn bóng & an toàn',
        weightLabel: '20%',
        datStandard: 'Không phạm lỗi hai lần dẫn bóng, không ngửa tay bưng bóng; hoàn thành nghiêm túc lượt tập.',
        chuaDatStandard: 'Phạm lỗi chạy bước, hai lần dẫn bóng hoặc thiếu nghiêm túc khi thực hiện.',
      },
    ],
  },
  {
    period: 21,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết kiểm tra giữa kỳ I (Tiết 21)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ GIỮA HỌC KỲ I (LỚP 10)',
    specIntro:
      'Kiểm tra định kỳ giữa học kỳ I (Thông tư 22/2021/TT-BGDĐT): Tổ hợp Kĩ thuật di chuyển (trượt ngang – đổi hướng) kết hợp Kĩ thuật dẫn bóng qua cọc 15m.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Nội dung 1: Trượt ngang phòng thủ kết hợp chạy đổi hướng',
        learningOutcome: 'Thực hiện chuẩn tư thế phòng thủ hạ trọng tâm, trượt ngang không bắt chéo chân và chạy đổi hướng dừng đúng nhịp.',
        levelKnow: 'Nhớ đúng lộ trình các cọc và quy định dừng 1–2 nhịp.',
        levelUnderstand: 'Điều chỉnh được bước chân ngắn – rộng hợp lí khi chuyển từ trượt ngang sang chạy đổi hướng.',
        levelApply: 'Hoàn thành tổ hợp trượt ngang – đổi hướng liên hoàn đúng kĩ thuật, thăng bằng tốt.',
        methodTool: 'Kiểm tra thực hành cá nhân / theo cặp bằng đồng hồ bấm giờ & Rubric.',
      },
      {
        stt: 2,
        contentArea: 'Nội dung 2: Dẫn bóng di chuyển qua 5 cọc (cự li 15m)',
        learningOutcome: 'Dẫn bóng đổi hướng bằng tay thuận/không thuận qua 5 cọc cự li 15m đúng kĩ thuật, không phạm luật.',
        levelKnow: 'Biết chọn tay dẫn xa người phòng thủ (cọc chuẩn) để bảo vệ bóng.',
        levelUnderstand: 'Kiểm soát lực ấn bóng và góc đổi hướng ở từng cọc.',
        levelApply: 'Hoàn thành cự li 15m qua 5 cọc ổn định trong định mức thời gian quy định (≤ 12s Nam / ≤ 14s Nữ).',
        methodTool: 'Chấm thực hành trực tiếp theo Rubric xếp loại Đạt / Chưa đạt.',
      },
    ],
    rubricTitle: 'RUBRIC KIỂM TRA GIỮA KỲ I — XẾP LOẠI ĐẠT / CHƯA ĐẠT (TIẾT 21 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt tất cả tiêu chí cốt lõi (1 và 2) và không phạm quá 1 lỗi kĩ thuật nhỏ; hoàn thành cự li trong định mức thời gian an toàn. Xếp loại Chưa đạt (CĐ): Phạm lỗi kĩ thuật nghiêm trọng ở 1 trong 2 nội dung hoặc không hoàn thành bài thi (được bố trí kiểm tra lại).',
    rubricRows: [
      {
        id: 'g10_p21_r1',
        criterion: '1. Trượt ngang & chạy đổi hướng (40%)',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Giữ trọng tâm thấp, trượt ngang không bắt chéo chân, đổi hướng qua cọc và dừng thăng bằng đúng quy định.',
        chuaDatStandard: 'Bắt chéo chân, mất thăng bằng khi dừng hoặc đi sai lộ trình kiểm tra.',
      },
      {
        id: 'g10_p21_r2',
        criterion: '2. Dẫn bóng qua 5 cọc cự li 15m (45%)',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Dẫn bóng bằng đầu ngón tay, dùng tay ngoài bảo vệ bóng khi vòng cọc, hoàn thành liên tục trong ≤ 12s (Nam) / ≤ 14s (Nữ).',
        chuaDatStandard: 'Vỗ bóng bằng lòng bàn tay, phạm lỗi hai lần dẫn bóng/chạy bước hoặc mất bóng ≥ 2 lần, vượt quá thời gian quy định.',
      },
      {
        id: 'g10_p21_r3',
        criterion: '3. Tác phong, tuân thủ nội quy kiểm tra (15%)',
        weightLabel: '15%',
        datStandard: 'Trang phục chuẩn, khởi động đầy đủ, thực hiện nghiêm túc theo hiệu lệnh và đảm bảo an toàn.',
        chuaDatStandard: 'Vi phạm nội quy kiểm tra, thiếu nghiêm túc hoặc không khởi động.',
      },
    ],
  },
  {
    period: 30,
    milestoneKind: 'end_topic',
    milestoneLabel: 'Tiết cuối Bài 3 & Cuối Chủ đề 2 (Tiết 30)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 3 & CUỐI CHỦ ĐỀ 2 (LỚP 10)',
    specIntro:
      'Đánh giá hoàn thành Bài 3 (Bắt và chuyền bóng hai tay trước ngực) và tổng hợp toàn bộ Chủ đề 2: Di chuyển – Dẫn bóng – Bắt và chuyền bóng.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Kĩ thuật bắt bóng hai tay trước ngực (tạo hình phễu & hoãn xung)',
        learningOutcome: 'Đưa tay đón bóng tạo hình phễu (2 ngón cái gần nhau), tiếp xúc bóng bằng các ngón tay rồi kéo hoãn xung về trước bụng.',
        levelKnow: 'Mô tả đúng tư thế bàn tay hình phễu và động tác kéo hoãn xung.',
        levelUnderstand: 'Chủ động di chuyển bước chân đón bóng đến ở các tầm cao/ngang khác nhau.',
        levelApply: 'Bắt chắc ≥ 4/5 đường chuyền từ đồng đội ở khoảng cách 4–5m.',
        methodTool: 'Quan sát thực hành theo cặp đôi trong 30 giây.',
      },
      {
        stt: 2,
        contentArea: 'Kĩ thuật chuyền bóng hai tay trước ngực & Phối hợp CĐ2',
        learningOutcome: 'Xoay cổ tay miết ngón cái đẩy bóng bay thẳng tầm ngực người nhận, kết hợp bước chân tiến ra sau/trước giữ thăng bằng.',
        levelKnow: 'Nêu được hướng xoay cổ tay khi đẩy bóng và đường bóng bay thẳng.',
        levelUnderstand: 'Phối hợp nhịp nhàng: Dẫn bóng → Dừng bắt bóng → Chuyền hai tay trước ngực.',
        levelApply: 'Chuyền chính xác tầm ngực đồng đội ≥ 4/5 lượt và vận dụng trong đấu tập nhỏ 3×3 không chạy bước.',
        methodTool: 'Kiểm tra theo cặp & Bảng kiểm tổng hợp Chủ đề 2.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI CHỦ ĐỀ 2 (TIẾT 30 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt cả 2 tiêu chí kĩ thuật bắt – chuyền & phối hợp Chủ đề 2 (chuyền bắt chính xác ≥ 3/5 lượt, không vẩy ngón sai hoặc chạy bước). Xếp loại Chưa đạt (CĐ): Bắt bóng bằng lòng bàn tay bị dội bóng nhiều lần hoặc không phối hợp được chuỗi kĩ thuật CĐ2.',
    rubricRows: [
      {
        id: 'g10_p30_r1',
        criterion: '1. Kĩ thuật bắt bóng hoãn xung',
        weightLabel: '35% (Cốt lõi)',
        isCore: true,
        datStandard: 'Hai tay tạo hình phễu đón bóng chủ động, kéo bóng hoãn xung về trước ngực chắc chắn (≥ 4/5 lần).',
        chuaDatStandard: 'Giơ tay cứng thẳng hoặc để bóng đập lòng bàn tay rơi bóng ≥ 2/5 lần.',
      },
      {
        id: 'g10_p30_r2',
        criterion: '2. Kĩ thuật chuyền hai tay trước ngực & phối hợp CĐ2',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Vòng tay tạo đà gọn, miết ngón đẩy bóng thẳng tầm ngực đồng đội (cự li 4–5m) và phối hợp mượt sau khi dẫn bóng.',
        chuaDatStandard: 'Đẩy bóng bổng/lệch hướng nhiều, không gập cổ tay miết ngón hoặc phạm lỗi chạy bước khi phối hợp.',
      },
      {
        id: 'g10_p30_r3',
        criterion: '3. Quan sát sân & hợp tác đồng đội',
        weightLabel: '20%',
        datStandard: 'Quan sát đồng đội trước khi chuyền, giao tiếp hiệu quả và hỗ trợ nhóm hoàn thành bài tập.',
        chuaDatStandard: 'Chuyền khi đồng đội chưa sẵn sàng hoặc thiếu hợp tác nhóm.',
      },
    ],
  },
  {
    period: 31,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết kiểm tra cuối kỳ I (Tiết 31)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ CUỐI HỌC KỲ I (LỚP 10)',
    specIntro:
      'Kiểm tra tổng kết Học kỳ I (Thông tư 22/2021/TT-BGDĐT): Bài thi liên hoàn theo cặp (Dẫn bóng 10m – Dừng bắt bóng – Chuyền hai tay trước ngực 4m – Trượt ngang phòng thủ) & Vận dụng luật cơ bản.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Tổ hợp kĩ thuật Chủ đề 2 (Thực hành liên hoàn theo cặp)',
        learningOutcome: 'Thực hiện liên hoàn chuẩn xác các kĩ thuật di chuyển, dẫn bóng 10m, dừng bắt bóng giữ chân trụ, chuyền hai tay trước ngực 4m và trượt ngang về vị trí.',
        levelKnow: 'Thuộc thứ tự 4 động tác liên hoàn và quy định vị trí sân.',
        levelUnderstand: 'Chuyển tiếp giữa dẫn bóng – dừng – chuyền – trượt ngang đúng nhịp, không thừa động tác.',
        levelApply: 'Hoàn thành trôi chảy tổ hợp theo cặp, chuyền – bắt chính xác ≥ 3/4 lượt, không phạm luật chạy bước/hai lần dẫn bóng.',
        methodTool: 'Kiểm tra thực hành theo cặp đôi bằng Rubric Đạt / Chưa đạt.',
      },
      {
        stt: 2,
        contentArea: 'Hiểu biết & Vận dụng Luật Bóng rổ (Điều 10, 13, 15–16, 24)',
        learningOutcome: 'Nhận biết bóng sống/chết, tính điểm 1–2–3 và luật dẫn bóng.',
        levelKnow: 'Nêu được các mức tính điểm 1, 2, 3 điểm.',
        levelUnderstand: 'Phân biệt được tình huống phạm lỗi hai lần dẫn bóng.',
        levelApply: 'Không mắc lỗi luật trong suốt bài kiểm tra liên hoàn.',
        methodTool: 'Kết hợp quan sát thực hành & câu hỏi tình huống ngắn.',
      },
    ],
    rubricTitle: 'RUBRIC KIỂM TRA CUỐI KỲ I — XẾP LOẠI ĐẠT / CHƯA ĐẠT (TIẾT 31 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt cả 2 tiêu chí cốt lõi (chuỗi kĩ thuật liên hoàn đúng thứ tự/tư thế và không phạm luật dẫn bóng – chạy bước; bắt chuyền chính xác ≥ 3/4 lượt). Xếp loại Chưa đạt (CĐ): Đứt gãy chuỗi kĩ thuật, chuyền bắt trượt nhiều lần hoặc phạm luật cơ bản.',
    rubricRows: [
      {
        id: 'g10_p31_r1',
        criterion: '1. Dẫn bóng 10m & dừng giữ chân trụ',
        weightLabel: '35% (Cốt lõi)',
        isCore: true,
        datStandard: 'Dẫn bóng liên tục bằng ngón tay, dừng đúng 1–2 nhịp giữ vững chân trụ, không phạm luật.',
        chuaDatStandard: 'Mất bóng hoặc bước thừa chân trụ sau khi dừng bắt bóng.',
      },
      {
        id: 'g10_p31_r2',
        criterion: '2. Bắt – chuyền hai tay trước ngực 4m & trượt ngang',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Bắt hoãn xung chắc, chuyền thẳng tầm ngực ≥ 3/4 lượt và trượt ngang hạ trọng tâm không bắt chéo chân.',
        chuaDatStandard: 'Chuyền lệch/trượt ≥ 2/4 lượt hoặc trượt ngang đứng thẳng, bắt chéo chân.',
      },
      {
        id: 'g10_p31_r3',
        criterion: '3. Phối hợp cặp đôi & tuân thủ luật',
        weightLabel: '20%',
        datStandard: 'Ăn ý với bạn tập, hoàn thành đủ lượt thi đấu tập/kiểm tra, tuân thủ luật FIBA.',
        chuaDatStandard: 'Thiếu phối hợp với cặp tập hoặc vi phạm quy định an toàn sân.',
      },
    ],
  },
  {
    period: 43,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 1 – Chủ đề 3 (Tiết 43)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ CUỐI BÀI 1 – CHỦ ĐỀ 3 (LỚP 10)',
    specIntro:
      'Đánh giá tổng kết Bài 1 Chủ đề 3: Kĩ thuật tại chỗ ném rổ bằng một tay trên vai (từ cự li 3m – 4m / vạch ném phạt).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Cấu trúc động tác tại chỗ ném rổ 1 tay trên vai',
        learningOutcome: 'Thực hiện đúng tư thế cầm bóng chữ "T", đặt bóng trên vai không che tầm mắt, đạp chân – nâng thân – miết cổ tay đẩy bóng tạo vòng cung 45°–60° xoáy ngược.',
        levelKnow: 'Nêu được 3 điểm tựa: tay ném chữ T, cùi chỏ hướng rổ, tay phụ đỡ bên bóng.',
        levelUnderstand: 'Giải thích được vai trò lực đạp chân truyền lên tay và miết ngón tạo độ xoáy ngược.',
        levelApply: 'Thực hiện thuần thục 5 lượt tại chỗ ném rổ từ vạch 3,5–4,6m đạt tối thiểu 2/5 quả vào rổ (hoặc chạm vành chuẩn hướng).',
        methodTool: 'Kiểm tra thực hành ném rổ theo nhóm tại 2 bảng rổ.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 1 – CHỦ ĐỀ 3 (TIẾT 43 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Đúng cấu trúc động tác (cầm bóng chữ T, tay phụ thả đúng thời điểm, đạp chân phối hợp tay) và ném vào rổ ≥ 2/5 quả (nữ có thể giảm cự li 0,5m hoặc đạt 2/5 chạm vòng rổ đúng quỹ đạo). Xếp loại Chưa đạt (CĐ): Đẩy bóng bằng hai tay hoặc ném thiếu lực không chạm rổ đa số lượt.',
    rubricRows: [
      {
        id: 'g10_p43_r1',
        criterion: '1. Tư thế chuẩn bị & cầm bóng',
        weightLabel: '35% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chân bên tay ném bước trước nửa bàn chân, cầm bóng chữ T đặt trên vai phải (hoặc trái), tay phụ đỡ nhẹ bên bóng.',
        chuaDatStandard: 'Đứng ngang chân cứng hoặc cầm bóng hai tay đẩy ngang mặt che tầm nhìn.',
      },
      {
        id: 'g10_p43_r2',
        criterion: '2. Phối hợp đạp chân – vươn tay – miết bóng & hiệu quả',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Đạp chân đồng bộ duỗi tay ném góc cao, miết ngón gập cổ tay và ném vào rổ ≥ 2/5 lượt (hoặc ≥ 3/5 chạm vòng rổ đúng hướng).',
        chuaDatStandard: 'Đẩy bóng bằng hai tay, quỹ đạo quá thấp/ngang hoặc dưới 2/5 lượt đạt chuẩn.',
      },
      {
        id: 'g10_p43_r3',
        criterion: '3. Tự sửa lỗi & kỉ luật nhóm',
        weightLabel: '20%',
        datStandard: 'Biết nhặt bóng nhanh hỗ trợ bạn, tự chỉnh góc cùi chỏ/lực chân sau mỗi lượt.',
        chuaDatStandard: 'Thiếu hợp tác nhặt bóng hoặc không tiếp thu điều chỉnh của GV.',
      },
    ],
  },
  {
    period: 44,
    milestoneKind: 'end_topic',
    milestoneLabel: 'Tiết cuối Bài 2 & Cuối Chủ đề 1 lồng ghép (Tiết 44)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI CHỦ ĐỀ 1 (LUẬT THI ĐẤU BÓNG RỔ · TIẾT 44 LỚP 10)',
    specIntro:
      'Đánh giá hoàn thành Chủ đề 1 – Bài 2 (Điều luật cơ bản FIBA về nguyên tắc hình trụ, lỗi cá nhân, 5 lỗi, lỗi đồng đội) lồng ghép mở đầu Bài 2 Chủ đề 3.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Luật va chạm & Lỗi trong thi đấu (Điều 33, 34, 40, 41)',
        learningOutcome: 'Hiểu nguyên tắc hình trụ – thẳng đứng (Điều 33), cách xử phạt lỗi cá nhân khi ném rổ (Điều 34), quy định 5 lỗi (Điều 40) và lỗi đồng đội (Điều 41).',
        levelKnow: 'Nêu được số lỗi tối đa của cá nhân (5 lỗi) và ngưỡng lỗi đồng đội trong hiệp (4 lỗi).',
        levelUnderstand: 'Phân biệt đúng số quả ném phạt (1, 2 hay 3 quả) khi phạm lỗi với người đang ném rổ.',
        levelApply: 'Không phạm lỗi xô đẩy/ôm giữ khi tập phối hợp dẫn bóng tại chỗ và ném rổ.',
        methodTool: 'Vấn đáp tình huống luật 3 phút & quan sát thực hành.',
      },
      {
        stt: 2,
        contentArea: 'Phối hợp dẫn bóng tại chỗ & ném rổ bước đầu',
        learningOutcome: 'Dẫn bóng 1–2 nhịp tại chỗ rồi thu bóng về tư thế chữ T chuẩn bị ném rổ.',
        levelKnow: 'Biết chọn tay dẫn và giữ chân bên tay ném phía trước.',
        levelUnderstand: 'Thu bóng gọn về vai không thừa nhịp bước.',
        levelApply: 'Thực hiện đúng trình tự bài tập 1–2 SGK không phạm luật 5 giây.',
        methodTool: 'Bảng kiểm kĩ thuật theo cặp.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI CHỦ ĐỀ 1 LUẬT THI ĐẤU (TIẾT 44 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt tiêu chí hiểu luật cốt lõi (Điều 33, 34, 40, 41) và thực hiện đúng quy trình thu bóng sau dẫn tại chỗ. Xếp loại Chưa đạt (CĐ): Nhầm lẫn hoàn toàn các quy định xử phạt lỗi cơ bản hoặc không tham gia luyện tập.',
    rubricRows: [
      {
        id: 'g10_p44_r1',
        criterion: '1. Kiến thức Điều luật FIBA (Điều 33–41)',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Giải thích đúng nguyên tắc hình trụ và xử phạt lỗi cá nhân/lỗi đồng đội cơ bản.',
        chuaDatStandard: 'Không nắm được quy định 5 lỗi cá nhân, lỗi đồng đội hoặc số quả ném phạt.',
      },
      {
        id: 'g10_p44_r2',
        criterion: '2. Thực hành dẫn bóng tại chỗ thu bóng ném rổ',
        weightLabel: '35% (Cốt lõi)',
        isCore: true,
        datStandard: 'Dẫn 1–2 nhịp rồi thu bóng gọn vào vai chuẩn bị ném, không phạm luật chạy bước/hai lần dẫn.',
        chuaDatStandard: 'Lúng túng khi thu bóng hoặc giữ bóng quá 5 giây.',
      },
      {
        id: 'g10_p44_r3',
        criterion: '3. Tinh thần fair-play & an toàn',
        weightLabel: '20%',
        datStandard: 'Tôn trọng quyết định trọng tài/GV và giữ an toàn va chạm cho bạn tập.',
        chuaDatStandard: 'Có hành vi tranh cãi hoặc chơi thô bạo.',
      },
    ],
  },
  {
    period: 55,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 2 – Chủ đề 3 (Tiết 55)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ CUỐI BÀI 2 – CHỦ ĐỀ 3 (LỚP 10)',
    specIntro:
      'Đánh giá hoàn thành Bài 2 Chủ đề 3: Phối hợp kĩ thuật dẫn bóng tại chỗ (1–2 nhịp) và di chuyển ngắn 4–5m dừng lại ném rổ bằng một tay trên vai.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Phối hợp dẫn bóng tại chỗ / di chuyển ngắn và ném rổ 1 tay trên vai',
        learningOutcome: 'Chuyển mượt từ động tác dẫn bóng sang thu bóng chữ T và ném rổ tại chỗ không vi phạm luật 5 giây hay chạy bước.',
        levelKnow: 'Nêu được mối liên hệ nhịp chân khi dừng dẫn bóng và tư thế ném rổ.',
        levelUnderstand: 'Kiểm soát thời gian chuyển tiếp gọn trong vòng 2–3 giây sau khi dừng bóng.',
        levelApply: 'Thực hiện 5 lượt dẫn bóng 1–2 nhịp / dẫn ngắn 4m dừng lại ném rổ vào rổ ≥ 2/5 quả (đúng kĩ thuật).',
        methodTool: 'Kiểm tra thực hành tại vạch ném phạt theo nhóm.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 2 – CHỦ ĐỀ 3 (TIẾT 55 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt cấu trúc phối hợp dẫn – dừng giữ chân trụ hợp lệ – ném rổ 1 tay trên vai và ném vào rổ ≥ 2/5 lượt. Xếp loại Chưa đạt (CĐ): Phạm luật chạy bước/hai lần dẫn bóng hoặc ném dưới 2/5 lượt vào rổ.',
    rubricRows: [
      {
        id: 'g10_p55_r1',
        criterion: '1. Nhịp phối hợp dẫn bóng – dừng – thu bóng',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Dẫn bóng ổn định rồi dừng 1–2 nhịp hợp lệ, thu bóng nhanh lên vai giữ chân trụ vững.',
        chuaDatStandard: 'Nhấc chân trụ sai luật (chạy bước) hoặc mất thăng bằng khi dừng ném.',
      },
      {
        id: 'g10_p55_r2',
        criterion: '2. Kĩ thuật & độ chính xác ném rổ 1 tay trên vai',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Thực hiện đúng kĩ thuật ném 1 tay trên vai, đạt ≥ 2/5 quả vào rổ (hoặc 3/5 chạm vòng rổ chuẩn lực với nữ).',
        chuaDatStandard: 'Ném hai tay, thiếu lực hoặc dưới mức chuẩn tối thiểu.',
      },
      {
        id: 'g10_p55_r3',
        criterion: '3. Thời gian xử lí & thái độ tập luyện',
        weightLabel: '20%',
        datStandard: 'Xử lí dứt khoát không giữ bóng quá 5 giây, tích cực hợp tác nhóm.',
        chuaDatStandard: 'Chần chừ phạm luật 5 giây hoặc thiếu tập trung.',
      },
    ],
  },
  {
    period: 62,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết kiểm tra giữa kỳ II (Tiết 62)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ GIỮA HỌC KỲ II (LỚP 10)',
    specIntro:
      'Kiểm tra định kỳ giữa học kỳ II (Thông tư 22/2021/TT-BGDĐT): Phối hợp dẫn bóng 1–2 nhịp tại chỗ và ném rổ bằng một tay trên vai tại vạch ném phạt (5 lượt).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Thực hành 5 lượt dẫn bóng 1–2 nhịp và ném rổ tại vạch ném phạt',
        learningOutcome: 'Thực hiện ổn định động tác dẫn bóng tại chỗ thu bóng ném rổ 1 tay trên vai, đảm bảo góc ném 45°–60° và đúng luật.',
        levelKnow: 'Nắm vững quy trình kiểm tra 5 lượt tại vạch ném phạt (4,6m tính từ mặt bảng).',
        levelUnderstand: 'Tự điều chỉnh lực chân và gập cổ tay giữa các lượt ném.',
        levelApply: 'Hoàn thành 5 lượt ném rổ đúng kĩ thuật, vào rổ ≥ 2/5 quả (Nam) hoặc ≥ 2/5 quả / 1 vào + 2 chạm vành chuẩn (Nữ).',
        methodTool: 'Kiểm tra thực hành cá nhân kết hợp bảng kiểm Rubric.',
      },
    ],
    rubricTitle: 'RUBRIC KIỂM TRA GIỮA KỲ II — XẾP LOẠI ĐẠT / CHƯA ĐẠT (TIẾT 62 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Đúng kĩ thuật ném 1 tay trên vai (tiêu chí 1) và đạt hiệu quả tối thiểu (tiêu chí 2: ≥ 2/5 quả vào rổ với Nam; ≥ 1 vào rổ + 2 chạm vành chuẩn hoặc ≥ 2/5 vào rổ với Nữ). Xếp loại Chưa đạt (CĐ): Sai kĩ thuật cơ bản hoặc không đạt chỉ tiêu hiệu quả.',
    rubricRows: [
      {
        id: 'g10_p62_r1',
        criterion: '1. Kĩ thuật dẫn bóng – thu bóng – ném 1 tay trên vai',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chân trước chân sau chuẩn, cùi chỏ thẳng hướng rổ, đạp chân – miết cổ tay theo đúng chuỗi động tác.',
        chuaDatStandard: 'Ném hai tay, bật nhảy sai quy định tại chỗ hoặc nhấc chân trụ trước khi dẫn.',
      },
      {
        id: 'g10_p62_r2',
        criterion: '2. Hiệu quả ném rổ (5 lượt tại vạch ném phạt)',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Nam đạt ≥ 2/5 quả vào rổ; Nữ đạt ≥ 2/5 quả vào rổ (hoặc ≥ 1 quả vào rổ + 2 quả chạm vành chuẩn hướng).',
        chuaDatStandard: 'Ném trượt hoàn toàn dưới định mức tối thiểu.',
      },
      {
        id: 'g10_p62_r3',
        criterion: '3. Kỉ luật phòng thi & luật 5 giây ném phạt',
        weightLabel: '15%',
        datStandard: 'Thực hiện trong 5 giây/lượt, không giẫm vạch ném phạt trước khi bóng chạm vành.',
        chuaDatStandard: 'Giẫm vạch liên tục hoặc mất trật tự khu vực kiểm tra.',
      },
    ],
  },
  {
    period: 68,
    milestoneKind: 'end_topic',
    milestoneLabel: 'Tiết cuối Bài 3 & Cuối Chủ đề 3 (Tiết 68)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 3 & CUỐI CHỦ ĐỀ 3 (LỚP 10)',
    specIntro:
      'Đánh giá hoàn thành Bài 3 (Di chuyển ném rổ bằng một tay trên vai) và tổng hợp Chủ đề 3: Kĩ thuật ném rổ (36 tiết).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Kĩ thuật hai bước ném rổ một tay trên vai',
        learningOutcome: 'Thực hiện chuẩn nhịp 2 bước (bắt bóng bước chân phải dài thấp – bước chân trái ngắn bật nhảy cao – ném rổ ở điểm cao nhất – tiếp đất 2 chân hoãn xung).',
        levelKnow: 'Nêu đúng trình tự bước phải – bước trái (với tay phải) và điểm kết thúc sau ném.',
        levelUnderstand: 'Phân biệt được hai bước ném rổ hợp lệ với lỗi chạy bước.',
        levelApply: 'Dẫn bóng từ góc 45° thực hiện 2 bước ném rổ vào rổ ≥ 2/4 lượt, tiếp đất an toàn.',
        methodTool: 'Kiểm tra thực hành theo hàng tại 2 bên rổ.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI CHỦ ĐỀ 3 (TIẾT 68 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Đúng nhịp 2 bước không chạy bước và thực hiện ném rổ ở điểm cao nhất vào rổ ≥ 2/4 lượt. Xếp loại Chưa đạt (CĐ): Phạm luật chạy bước, sai nhịp chân bật nhảy hoặc không đưa bóng tới bảng rổ.',
    rubricRows: [
      {
        id: 'g10_p68_r1',
        criterion: '1. Nhịp hai bước & bật nhảy ném rổ',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Bắt bóng bước 1 dài thấp, bước 2 ngắn mạnh bật thẳng lên cao, không dư bước (không phạm luật chạy bước).',
        chuaDatStandard: 'Bước 3 bước trước khi bật nhảy, bật quá xa về trước hoặc dừng hẳn mới ném.',
      },
      {
        id: 'g10_p68_r2',
        criterion: '2. Động tác đặt bóng & tiếp đất an toàn',
        weightLabel: '35% (Cốt lõi)',
        isCore: true,
        datStandard: 'Vươn tay đặt/ném bóng nhẹ vào ô vuông bảng rổ (vào ≥ 2/4 quả) và tiếp đất hai chân khuỵu gối hoãn xung.',
        chuaDatStandard: 'Ném quá mạnh dội xa rổ hoặc tiếp đất một chân cứng dễ chấn thương.',
      },
      {
        id: 'g10_p68_r3',
        criterion: '3. Tự đánh giá & sửa lỗi nhóm',
        weightLabel: '20%',
        datStandard: 'Nhận diện được lỗi chạy bước của bản thân/bạn và hỗ trợ nhóm ôn tập chuẩn bị CHK II.',
        chuaDatStandard: 'Không hợp tác hoặc thiếu tập trung khi luyện tập nhóm.',
      },
    ],
  },
  {
    period: 69,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết Ôn tập kiểm tra cuối kỳ II (Tiết 69)',
    specTitle: 'BẢNG ĐẶC TẢ ÔN TẬP & ĐÁNH GIÁ THỬ CUỐI HỌC KỲ II (LỚP 10)',
    specIntro:
      'Hệ thống hóa tổ hợp kĩ thuật Chủ đề 2 & Chủ đề 3 và thi đấu thử 3×3 / 5×5 rà soát mức độ đạt chuẩn trước khi thi chính thức ở Tiết 70.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Tổ hợp kĩ thuật toàn năm học (CĐ2 + CĐ3)',
        learningOutcome: 'Kết nối mượt: Dẫn bóng vượt cọc → Chuyền 2 tay trước ngực → Chạy cắt nhận bóng → Hai bước ném rổ 1 tay trên vai.',
        levelKnow: 'Nắm chắc sơ đồ chạy bài thi tổ hợp Tiết 70 và tiêu chí chấm.',
        levelUnderstand: 'Tự nhận ra điểm yếu trong chuỗi động tác (tốc độ dẫn, lực chuyền hay nhịp 2 bước).',
        levelApply: 'Hoàn thành thử nghiệm tổ hợp và vận dụng tốt trong đấu tập 3×3 có trọng tài học sinh.',
        methodTool: 'Bảng kiểm tự đánh giá & đánh giá đồng đẳng (chấm chéo cặp đôi).',
      },
    ],
    rubricTitle: 'RUBRIC RÀ SOÁT ĐÁNH GIÁ THỬ TIẾT ÔN TẬP HK II (TIẾT 69 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Hoàn thành trọn vẹn ít nhất 2 lượt chạy thử tổ hợp đúng quy trình và tham gia đấu tập tích cực. Xếp loại Chưa đạt (CĐ): Còn sai sót nghiêm trọng cần GV kèm sửa riêng trước Tiết 70.',
    rubricRows: [
      {
        id: 'g10_p69_r1',
        criterion: '1. Độ thuần thục tổ hợp dẫn – chuyền – 2 bước ném rổ',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Thực hiện trôi chảy bài tập tổ hợp thử nghiệm, ít dừng khựng, đúng kĩ thuật cơ bản.',
        chuaDatStandard: 'Quên sơ đồ, phạm luật chạy bước hoặc mất kiểm soát bóng liên tục.',
      },
      {
        id: 'g10_p69_r2',
        criterion: '2. Vận dụng trong đấu tập & luật FIBA',
        weightLabel: '35%',
        datStandard: 'Tham gia đấu tập chủ động, tuân thủ luật chạy bước, 2 lần dẫn bóng và nguyên tắc hình trụ.',
        chuaDatStandard: 'Thụ động đứng yên khi đấu tập hoặc thường xuyên phạm lỗi thô.',
      },
      {
        id: 'g10_p69_r3',
        criterion: '3. Tự sửa lỗi & chuẩn bị thi CHK II',
        weightLabel: '20%',
        datStandard: 'Ghi nhận rõ lỗi bản thân cần khắc phục và hỗ trợ cặp đôi chấm thử.',
        chuaDatStandard: 'Không tham gia đánh giá thử hoặc thiếu ý thức chuẩn bị.',
      },
    ],
  },
  {
    period: 70,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết kiểm tra cuối kỳ II (Tiết 70)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ CUỐI HỌC KỲ II (LỚP 10)',
    specIntro:
      'Kiểm tra tổng kết cuối năm môn GDTC 10 – Bóng rổ (Thông tư 22/2021/TT-BGDĐT): Tổ hợp dẫn bóng vượt cọc – Chuyền hai tay trước ngực – Hai bước ném rổ một tay trên vai.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Dẫn bóng vượt cọc & Chuyền bắt hai tay trước ngực',
        learningOutcome: 'Dẫn bóng vượt cọc tốc độ ổn định, chuyền bật tường/đồng đội hai tay trước ngực chính xác và nhận bóng trả lại mượt mà.',
        levelKnow: 'Thực hiện đúng vị trí các cọc chuẩn và vạch chuyền bóng.',
        levelUnderstand: 'Điều chỉnh tốc độ hợp lí trước khi dừng chuyền để không chạy bước.',
        levelApply: 'Hoàn thành phần dẫn vượt cọc và chuyền bắt chính xác không để rơi bóng.',
        methodTool: 'Kiểm tra thực hành cá nhân tính giờ & Rubric xếp loại Đạt / Chưa đạt.',
      },
      {
        stt: 2,
        contentArea: 'Hai bước ném rổ bằng một tay trên vai kết thúc tổ hợp',
        learningOutcome: 'Nhận bóng kết thúc bằng hai bước ném rổ một tay trên vai đúng chân, đưa bóng vào rổ và tiếp đất an toàn.',
        levelKnow: 'Xác định đúng chân bước đầu tiên ngay khi bắt bóng.',
        levelUnderstand: 'Chuyển lực chạy đà thành lực bật nhảy thẳng đứng.',
        levelApply: 'Thực hiện 2 lượt kiểm tra tổ hợp: đúng nhịp 2 bước và có ít nhất 1/2 lượt bóng vào rổ (hoặc chạm vành chuẩn kĩ thuật) trong thời gian quy định.',
        methodTool: 'Chấm điểm trực tiếp trên sân theo Rubric chuẩn Thông tư 22/2021.',
      },
    ],
    rubricTitle: 'RUBRIC KIỂM TRA CUỐI KỲ II — XẾP LOẠI ĐẠT / CHƯA ĐẠT (TIẾT 70 · LỚP 10)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt cả 3 tiêu chí cốt lõi (dẫn bóng – chuyền bắt đúng kĩ thuật; 2 bước ném rổ không chạy bước và có ít nhất 1/2 lượt ném vào rổ hoặc chạm vành chuẩn; hoàn thành trong thời gian ≤ 18s Nam / ≤ 21s Nữ). Xếp loại Chưa đạt (CĐ): Phạm lỗi chạy bước/hai lần dẫn bóng hoặc không đạt chỉ tiêu ném rổ & thời gian.',
    rubricRows: [
      {
        id: 'g10_p70_r1',
        criterion: '1. Dẫn bóng vượt cọc & chuyền – bắt hai tay trước ngực',
        weightLabel: '35% (Cốt lõi)',
        isCore: true,
        datStandard: 'Dẫn bóng bằng đầu ngón tay qua cọc không làm đổ cọc, chuyền – bắt hoãn xung gọn trước ngực.',
        chuaDatStandard: 'Để bóng văng xa mất kiểm soát, phạm luật hai lần dẫn bóng hoặc chuyền hỏng.',
      },
      {
        id: 'g10_p70_r2',
        criterion: '2. Hai bước ném rổ 1 tay trên vai & hiệu quả',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Đúng nhịp 2 bước, bật nhảy ném cao tay, tiếp đất 2 chân an toàn và có ≥ 1/2 lượt bóng vào rổ (Nữ tối thiểu 2/2 chạm vành chuẩn hướng hoặc 1 vào rổ).',
        chuaDatStandard: 'Phạm luật chạy bước, ném hai tay hoặc cả 2 lượt không chạm bảng/vành rổ.',
      },
      {
        id: 'g10_p70_r3',
        criterion: '3. Tốc độ hoàn thành & ý thức kiểm tra',
        weightLabel: '20%',
        datStandard: 'Hoàn thành tổ hợp trong ≤ 18s (Nam) / ≤ 21s (Nữ), trang phục chuẩn, tác phong nghiêm túc.',
        chuaDatStandard: 'Quá thời gian quy định hoặc thiếu ý thức tuân thủ hiệu lệnh kiểm tra.',
      },
    ],
  },
];

// ============================================================================
// KHỐI 11 — BÓNG RỔ 11 (KNTT): Bảng đặc tả & Rubric Đạt / Chưa đạt
// Tiết kiểm tra: 23, 32, 58, 69 (Ôn tập), 70
// Tiết cuối bài / cuối chủ đề: 3, 5, 6, 8, 14, 22, 31, 40, 57, 68
// ============================================================================

const GRADE_11_SEEDS: MilestoneEntrySeed[] = [
  {
    period: 3,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Phần 1: Kiến thức chung (lồng ghép Tiết 3 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI CHỦ ĐỀ KIẾN THỨC CHUNG (LỚP 11)',
    specIntro:
      'Đánh giá Phần một (SGK GDTC 11 tr. 4–8): Sử dụng yếu tố tự nhiên (nắng nóng, lạnh, độ ẩm) và 2 nguyên tắc dinh dưỡng rèn luyện thể lực lồng ghép Chuyền bóng.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Thích nghi môi trường tự nhiên & Dinh dưỡng (Phần 1)',
        learningOutcome: 'Biết cách điều chỉnh lượng vận động khi trời nắng nóng/lạnh và áp dụng 2 nguyên tắc dinh dưỡng (cân bằng năng lượng & đa dạng vi chất).',
        levelKnow: 'Nêu được dấu hiệu say nắng/cảm lạnh và 2 nguyên tắc dinh dưỡng thể thao.',
        levelUnderstand: 'Giải thích vì sao không nên ăn no ngay trước khi tập và cần bù điện giải khi ra mồ hôi nhiều.',
        levelApply: 'Điều chỉnh nhịp khởi động, uống nước từng ngụm nhỏ trong suốt tiết học thực hành.',
        methodTool: 'Hỏi đáp nhanh & quan sát tự điều chỉnh vận động.',
      },
      {
        stt: 2,
        contentArea: 'Chuyền bóng 1 tay bên hông & 2 tay trên đầu (bước đầu)',
        learningOutcome: 'Làm quen động tác bước chéo 45° (chuyền bên hông) và kéo bóng sau đầu (chuyền 2 tay trên đầu).',
        levelKnow: 'Phân biệt được điểm ra bóng của 2 kiểu chuyền.',
        levelUnderstand: 'Biết dùng cổ tay miết bóng thay vì đẩy vai cứng.',
        levelApply: 'Thực hiện tập chuyền theo cặp cự li 4m an toàn.',
        methodTool: 'Quan sát thực hành cặp đôi.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI PHẦN KIẾN THỨC CHUNG (TIẾT 3 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Nêu đúng nguyên tắc sử dụng yếu tố tự nhiên – dinh dưỡng và hoàn thành bài tập chuyền bóng theo cặp an toàn. Xếp loại Chưa đạt (CĐ): Không nắm được kiến thức phòng tránh chấn thương môi trường hoặc không tham gia tập luyện.',
    rubricRows: [
      {
        id: 'g11_p3_r1',
        criterion: '1. Kiến thức yếu tố tự nhiên & 2 nguyên tắc dinh dưỡng',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Trình bày đúng 2 nguyên tắc dinh dưỡng và cách điều chỉnh tập luyện khi thời tiết nóng/lạnh.',
        chuaDatStandard: 'Không trả lời được nguyên tắc an toàn thời tiết hoặc dinh dưỡng cơ bản.',
      },
      {
        id: 'g11_p3_r2',
        criterion: '2. Thực hành làm quen chuyền bóng 11',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Thực hiện đúng hướng bước chân và động tác tay cơ bản khi chuyền theo cặp.',
        chuaDatStandard: 'Sai tư thế cơ bản hoàn toàn hoặc để bóng rơi quá nhiều không điều chỉnh.',
      },
      {
        id: 'g11_p3_r3',
        criterion: '3. Ý thức vệ sinh tập luyện & hợp tác',
        weightLabel: '20%',
        datStandard: 'Trang phục gọn gàng, mang nước uống cá nhân và hợp tác tốt.',
        chuaDatStandard: 'Thiếu chuẩn bị cá nhân hoặc mất trật tự.',
      },
    ],
  },
  {
    period: 5,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 1 – Chủ đề 1 (lồng ghép Tiết 5 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 1 – CHỦ ĐỀ 1 (LỚP 11)',
    specIntro:
      'Đánh giá Chủ đề 1 – Bài 1: Vai trò, tác dụng của môn Bóng rổ đối với sự phát triển thể chất và tâm lí lứa tuổi THPT lồng ghép thực hành chuyền bóng.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Vai trò, tác dụng môn Bóng rổ (CĐ1 – Bài 1)',
        learningOutcome: 'Phân tích được tác dụng của Bóng rổ đối với hệ tuần hoàn, hô hấp, phát triển chiều cao – sức bật và tinh thần đồng đội.',
        levelKnow: 'Liệt kê được ít nhất 3 tác dụng thể chất và 2 tác dụng tâm lí – xã hội.',
        levelUnderstand: 'Giải thích vì sao các pha bật nhảy ném rổ/bắt bóng hỗ trợ phát triển chiều cao tuổi THPT.',
        levelApply: 'Xây dựng mục tiêu tự rèn luyện Bóng rổ hằng tuần cho bản thân.',
        methodTool: 'Thảo luận nhóm & trả lời câu hỏi SGK GDTC 11.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 1 – CHỦ ĐỀ 1 (TIẾT 5 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Trình bày đúng vai trò, tác dụng môn Bóng rổ và đạt yêu cầu thực hành chuyền bóng cặp đôi. Xếp loại Chưa đạt (CĐ): Không nêu được tác dụng cốt lõi hoặc thiếu hợp tác khi luyện tập.',
    rubricRows: [
      {
        id: 'g11_p5_r1',
        criterion: '1. Kiến thức vai trò – tác dụng môn Bóng rổ',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Nêu đủ tác dụng rèn luyện tim mạch, sức bền, chiều cao và tinh thần phối hợp đồng đội.',
        chuaDatStandard: 'Không trả lời được hoặc nhầm lẫn kiến thức cơ bản.',
      },
      {
        id: 'g11_p5_r2',
        criterion: '2. Thực hành phối hợp chuyền 1 tay bên hông & 2 tay trên đầu',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chuyền chuẩn xác cho bạn ≥ 3/5 lượt theo cặp đôi.',
        chuaDatStandard: 'Chuyền lệch hướng liên tục hoặc sai hoàn toàn động tác tay.',
      },
      {
        id: 'g11_p5_r3',
        criterion: '3. Tự chủ & hợp tác nhóm',
        weightLabel: '20%',
        datStandard: 'Tích cực thảo luận nhóm và nhắc nhở an toàn sân tập.',
        chuaDatStandard: 'Thụ động hoặc gây mất tập trung.',
      },
    ],
  },
  {
    period: 6,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 1 – Chủ đề 2 (Tiết 6 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 1 – CHỦ ĐỀ 2 (LỚP 11)',
    specIntro:
      'Đánh giá hoàn thành Bài 1 Chủ đề 2: Kĩ thuật chuyền bóng một tay bên hông và kĩ thuật chuyền bóng hai tay trên đầu.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Kĩ thuật chuyền bóng 1 tay bên hông & 2 tay trên đầu',
        learningOutcome: 'Thực hiện đúng bước chéo 45° mở vai chuyền 1 tay bên hông khi bị kèm gần và chuyền 2 tay trên đầu vòng cung qua đầu người chắn.',
        levelKnow: 'Nêu được tình huống sử dụng của từng kiểu chuyền.',
        levelUnderstand: 'Phối hợp nhịp bước chân tạo đà và miết cổ tay để bóng đi căng, chuẩn đích.',
        levelApply: 'Chuyền chính xác ≥ 4/6 lượt (3 lượt bên hông có bạn giơ tay chắn + 3 lượt 2 tay trên đầu cự li 5–6m).',
        methodTool: 'Kiểm tra thực hành nhóm 3 người (2 chuyền – 1 chắn thụ động).',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 1 – CHỦ ĐỀ 2 (TIẾT 6 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Thực hiện đúng cả 2 kĩ thuật chuyền và chuyền thành công ≥ 4/6 lượt vượt qua tầm tay chắn thụ động. Xếp loại Chưa đạt (CĐ): Không bước mở góc 45°, hạ bóng quá thấp khi chuyền trên đầu hoặc đạt < 4/6 lượt.',
    rubricRows: [
      {
        id: 'g11_p6_r1',
        criterion: '1. Kĩ thuật chuyền 1 tay bên hông',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Bước chéo 45° thoát tầm tay chắn, đưa bóng sang hông và miết cổ tay đẩy bóng tới ngực bạn ≥ 2/3 lượt.',
        chuaDatStandard: 'Không bước mở góc khiến bóng chạm tay người chắn hoặc vung tay quá ngang mất lực.',
      },
      {
        id: 'g11_p6_r2',
        criterion: '2. Kĩ thuật chuyền 2 tay trên đầu',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Giữ bóng cao trên trán/sau đầu, miết ngón chuyền vòng cung qua đầu người chắn ≥ 2/3 lượt.',
        chuaDatStandard: 'Hạ bóng xuống trước ngực rồi mới hất lên hoặc đẩy bóng quá bổng thiếu chính xác.',
      },
      {
        id: 'g11_p6_r3',
        criterion: '3. Quan sát & phối hợp nhóm 3 người',
        weightLabel: '20%',
        datStandard: 'Luân phiên vai trò chuyền – chắn tích cực, đảm bảo an toàn.',
        chuaDatStandard: 'Thiếu hợp tác hoặc cố tình chắn thô bạo.',
      },
    ],
  },
  {
    period: 8,
    milestoneKind: 'end_topic',
    milestoneLabel: 'Tiết cuối Bài 2 & Cuối Chủ đề 1 (Tiết 8 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI CHỦ ĐỀ 1: LUẬT PHÁT BIÊN & NÉM PHẠT (LỚP 11)',
    specIntro:
      'Đánh giá hoàn thành Chủ đề 1 – Bài 2: Các tình huống phạm lỗi dẫn đến phát bóng biên hoặc ném phạt theo Luật FIBA 2022 lồng ghép thực hành Nhảy dừng.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Luật phát bóng biên & Ném phạt FIBA 2022 (CĐ1 – Bài 2)',
        learningOutcome: 'Phân biệt chính xác lỗi dẫn đến phát bóng biên (vi phạm, lỗi ngoài động tác ném chưa quá 4 lỗi đồng đội) với lỗi dẫn đến ném phạt (lỗi khi ném rổ, quá lỗi đồng đội, lỗi phản tinh thần/kĩ thuật).',
        levelKnow: 'Nêu được thời gian tối đa giữ bóng khi phát biên (5 giây) và khi ném phạt (5 giây).',
        levelUnderstand: 'Xác định đúng vị trí phát biên và số quả ném phạt trong từng tình huống cụ thể.',
        levelApply: 'Thực hiện đúng kí hiệu trọng tài phát bóng biên/ném phạt và tuân thủ luật trong bài tập.',
        methodTool: 'Hỏi đáp tình huống luật + thực hành mô phỏng kí hiệu trọng tài.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI CHỦ ĐỀ 1 (TIẾT 8 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Phân biệt đúng các tình huống phát bóng biên/ném phạt và thực hiện được nhảy dừng giữ thăng bằng bước đầu. Xếp loại Chưa đạt (CĐ): Nhầm lẫn hoàn toàn quy định xử phạt hoặc không thực hiện được nhảy dừng an toàn.',
    rubricRows: [
      {
        id: 'g11_p8_r1',
        criterion: '1. Kiến thức Luật phát biên & Ném phạt FIBA 2022',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Trả lời đúng ≥ 2/3 tình huống xử phạt (phát biên vs 1/2/3 quả ném phạt) và luật 5 giây.',
        chuaDatStandard: 'Trả lời sai đa số tình huống hoặc không nắm mốc thời gian 5 giây.',
      },
      {
        id: 'g11_p8_r2',
        criterion: '2. Thực hành nhảy dừng bắt bóng cơ bản',
        weightLabel: '35% (Cốt lõi)',
        isCore: true,
        datStandard: 'Tiếp đất bằng hai chân đồng thời hoặc 1–2 rõ ràng, giữ thăng bằng không bước thừa.',
        chuaDatStandard: 'Tiếp đất cứng thẳng gối hoặc liên tục chạy bước sau khi bắt bóng.',
      },
      {
        id: 'g11_p8_r3',
        criterion: '3. Tác phong & tinh thần tôn trọng luật',
        weightLabel: '20%',
        datStandard: 'Thực hiện nghiêm túc kí hiệu trọng tài mẫu và hỗ trợ nhóm tập.',
        chuaDatStandard: 'Thiếu hợp tác hoặc mất tập trung.',
      },
    ],
  },
  {
    period: 14,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 2 – Chủ đề 2 (Tiết 14 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 2 – CHỦ ĐỀ 2 (LỚP 11)',
    specIntro:
      'Đánh giá hoàn thành Bài 2 Chủ đề 2: Kĩ thuật nhảy dừng bắt bóng (1 nhịp / 2 nhịp) và xoay chân trụ (xoay trước / xoay sau) bảo vệ bóng đúng luật chạy bước.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Nhảy dừng bắt bóng (1 nhịp / 2 nhịp) & Xoay chân trụ',
        learningOutcome: 'Nhảy bắt bóng trên không rồi tiếp đất hoãn xung vững vàng; xác định đúng chân trụ để xoay trước/xoay sau không nhấc hay kéo lê chân trụ.',
        levelKnow: 'Nêu được quy tắc xác định chân trụ khi tiếp đất 1 nhịp (2 chân cùng lúc) và 2 nhịp (chân chạm trước).',
        levelUnderstand: 'Biết dùng thân người và khuỷu tay hợp lí che bóng khi xoay trước/xoay sau.',
        levelApply: 'Dẫn bóng/chạy nhận bóng → Nhảy dừng → Xoay chân trụ 180° chuyền cho đồng đội ≥ 4/5 lượt không phạm luật chạy bước.',
        methodTool: 'Kiểm tra thực hành theo nhóm 3 người (1 chuyền – 1 thực hiện – 1 kèm thụ động).',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 2 – CHỦ ĐỀ 2 (TIẾT 14 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt chuẩn tiếp đất hoãn xung, xác định đúng chân trụ khi xoay và không phạm luật chạy bước (≥ 4/5 lượt hợp lệ). Xếp loại Chưa đạt (CĐ): Nhấc/lê chân trụ phạm luật chạy bước ≥ 2/5 lượt hoặc mất thăng bằng ngã.',
    rubricRows: [
      {
        id: 'g11_p14_r1',
        criterion: '1. Nhảy dừng bắt bóng hoãn xung',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Tiếp đất bằng nửa trước bàn chân, khuỵu gối hạ trọng tâm êm ái, giữ chắc bóng ở tầm bảo vệ.',
        chuaDatStandard: 'Tiếp đất bằng gót chân cứng gối, chúi người về trước bước thừa chân.',
      },
      {
        id: 'g11_p14_r2',
        criterion: '2. Kĩ thuật xoay chân trụ hợp lệ',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Giữ cố định nửa trước bàn chân trụ trên sàn khi xoay 90°–180° (trước và sau), đạt ≥ 4/5 lượt hợp lệ.',
        chuaDatStandard: 'Thay đổi chân trụ, xoay bằng gót chân hoặc nhấc chân trụ khi chưa chuyền bóng.',
      },
      {
        id: 'g11_p14_r3',
        criterion: '3. Bảo vệ bóng & hợp tác cặp/nhóm',
        weightLabel: '15%',
        datStandard: 'Ôm gọn bóng sát thân tránh bị cướp bóng, góp ý sửa lỗi chân trụ cho bạn.',
        chuaDatStandard: 'Đưa bóng lỏng lẻo xa thân hoặc thiếu tập trung.',
      },
    ],
  },
  {
    period: 22,
    milestoneKind: 'end_topic',
    milestoneLabel: 'Tiết cuối Bài 3 & Cuối Chủ đề 2 (Tiết 22 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 3 & CUỐI CHỦ ĐỀ 2 (LỚP 11)',
    specIntro:
      'Đánh giá hoàn thành Bài 3 (Nhảy ném rổ một tay trên vai) và tổng kết toàn bộ Chủ đề 2 (20 tiết) Bóng rổ 11.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Kĩ thuật nhảy ném rổ một tay trên vai',
        learningOutcome: 'Bật nhảy thẳng đứng, đưa bóng lên đỉnh đầu phía trên vai khi đạt điểm cao nhất mới miết bóng rời tay, tiếp đất 2 chân thăng bằng đúng chỗ.',
        levelKnow: 'Nêu đúng thời điểm bóng rời tay (tại điểm cao nhất của pha bật nhảy).',
        levelUnderstand: 'Phân biệt nhảy ném rổ đúng chuẩn với lỗi ném khi đang rơi xuống.',
        levelApply: 'Thực hiện 5 lượt nhảy ném rổ từ cự li 4–4,6m đạt ≥ 2/5 quả vào rổ, bật nhảy và tiếp đất an toàn.',
        methodTool: 'Kiểm tra thực hành tại vạch ném phạt / góc 45°.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI CHỦ ĐỀ 2 (TIẾT 22 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Đúng động tác bật nhảy thẳng – ra bóng ở điểm cao nhất – tiếp đất thăng bằng và ném vào rổ ≥ 2/5 lượt. Xếp loại Chưa đạt (CĐ): Ra bóng quá muộn khi đã rơi xuống, bật chồm người về trước hoặc vào rổ < 2/5 lượt.',
    rubricRows: [
      {
        id: 'g11_p22_r1',
        criterion: '1. Pha bật nhảy thẳng & thời điểm ra bóng',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Bật nhảy bằng hai chân gần như thẳng đứng, giữ thăng bằng trên không và đẩy bóng tại điểm cao nhất.',
        chuaDatStandard: 'Bật nhảy lao dài về trước hoặc ra bóng sau khi đã tiếp đất/rơi xuống.',
      },
      {
        id: 'g11_p22_r2',
        criterion: '2. Tiếp đất hoãn xung & hiệu quả ném rổ',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Tiếp đất êm ái bằng hai chân, đạt ≥ 2/5 quả vào rổ (Nữ tối thiểu 1 vào + 2 chạm vành chuẩn).',
        chuaDatStandard: 'Mất thăng bằng khi tiếp đất hoặc ném thiếu lực dưới chỉ tiêu.',
      },
      {
        id: 'g11_p22_r3',
        criterion: '3. Tổng hợp kĩ năng Chủ đề 2 & kỉ luật',
        weightLabel: '15%',
        datStandard: 'Biết kết hợp nhảy dừng/xoay chân trụ trước khi nhảy ném, nghiêm túc tuân thủ an toàn.',
        chuaDatStandard: 'Phạm luật chạy bước trước khi nhảy ném hoặc thiếu nghiêm túc.',
      },
    ],
  },
  {
    period: 23,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết kiểm tra giữa kỳ I (Tiết 23 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ GIỮA HỌC KỲ I (LỚP 11)',
    specIntro:
      'Kiểm tra định kỳ giữa kỳ I (Thông tư 22/2021): Chuyền bóng (1 tay bên hông & 2 tay trên đầu) – Nhảy dừng xoay chân trụ – Nhảy ném rổ một tay trên vai.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Nội dung 1: Chuyền bóng 1 tay bên hông / 2 tay trên đầu & Nhảy dừng xoay chân trụ',
        learningOutcome: 'Thực hiện chính xác kiểu chuyền phù hợp, di chuyển nhận bóng nhảy dừng đúng luật và xoay chân trụ bảo vệ bóng.',
        levelKnow: 'Thuộc yêu cầu kĩ thuật 2 kiểu chuyền và cách giữ chân trụ.',
        levelUnderstand: 'Không phạm lỗi chạy bước khi chuyển từ nhảy dừng sang xoay chân trụ.',
        levelApply: 'Thực hiện chuỗi chuyền – chạy nhận – nhảy dừng xoay chân trụ chuẩn xác theo cặp.',
        methodTool: 'Chấm thực hành theo cặp bằng Rubric Đạt / Chưa đạt.',
      },
      {
        stt: 2,
        contentArea: 'Nội dung 2: Nhảy ném rổ một tay trên vai (5 lượt)',
        learningOutcome: 'Thực hiện 5 lượt nhảy ném rổ từ cự li 4–4,6m đúng kĩ thuật và độ chính xác.',
        levelKnow: 'Nắm đúng cự li, nhịp nhảy và điểm ngắm bảng rổ.',
        levelUnderstand: 'Điều chỉnh được lực bật nhảy và lực cổ tay qua từng lượt ném.',
        levelApply: 'Đạt tối thiểu 2/5 quả vào rổ (Nam) hoặc ≥ 2/5 vào rổ / 1 vào + 2 chạm vành chuẩn (Nữ).',
        methodTool: 'Kiểm tra thực hành cá nhân tại rổ & Rubric Thông tư 22/2021.',
      },
    ],
    rubricTitle: 'RUBRIC KIỂM TRA GIỮA KỲ I — XẾP LOẠI ĐẠT / CHƯA ĐẠT (TIẾT 23 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt tiêu chí cốt lõi ở cả 2 nội dung (chuyền + nhảy dừng xoay chân trụ hợp lệ không chạy bước; nhảy ném rổ đúng điểm cao nhất đạt chỉ tiêu). Xếp loại Chưa đạt (CĐ): Phạm luật chạy bước liên tục hoặc ném trượt dưới định mức tối thiểu.',
    rubricRows: [
      {
        id: 'g11_p23_r1',
        criterion: '1. Chuyền bóng & Nhảy dừng xoay chân trụ',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chuyền đúng kĩ thuật bên hông/trên đầu; nhảy dừng hoãn xung vững và xoay chân trụ đúng luật.',
        chuaDatStandard: 'Chuyền sai đích liên tục hoặc phạm luật chạy bước khi nhảy dừng – xoay.',
      },
      {
        id: 'g11_p23_r2',
        criterion: '2. Nhảy ném rổ 1 tay trên vai (5 lượt)',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Bật nhảy thẳng, ra bóng tại điểm cao nhất, vào rổ ≥ 2/5 lượt (Nữ ≥ 1 vào + 2 chạm vành chuẩn).',
        chuaDatStandard: 'Ra bóng muộn khi đang rơi xuống hoặc hiệu quả dưới mức đạt.',
      },
      {
        id: 'g11_p23_r3',
        criterion: '3. Tác phong & an toàn kiểm tra',
        weightLabel: '15%',
        datStandard: 'Trang phục đúng quy định, khởi động kĩ và giữ trật tự khu vực thi.',
        chuaDatStandard: 'Thiếu chuẩn bị hoặc vi phạm kỉ luật sân tập.',
      },
    ],
  },
  {
    period: 31,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 1 – Chủ đề 3 (Tiết 31 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 1 – CHỦ ĐỀ 3 (LỚP 11)',
    specIntro:
      'Đánh giá hoàn thành Bài 1 Chủ đề 3: Phối hợp động tác giả (nhá hướng/đưa chân) và kĩ thuật dẫn bóng vượt người kèm (crossover / dẫn bóng đổi hướng).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Phối hợp động tác giả và kĩ thuật dẫn bóng',
        learningOutcome: 'Thực hiện động tác giả rõ nhịp (nhún vai, bước chân giả đánh lừa trọng tâm người kèm) rồi dẫn bóng đổi hướng tốc độ cao thoát kèm.',
        levelKnow: 'Mô tả được trình tự: giữ bóng giả hướng → bước chéo hạ vai dẫn đổi hướng ngược lại.',
        levelUnderstand: 'Biết thực hiện động tác giả đủ thuyết phục (có chuyển trọng tâm nhẹ) trước khi đổi hướng.',
        levelApply: 'Vượt qua 3–4 cọc/người kèm thụ động bằng động tác giả kết hợp dẫn bóng liên tục không phạm luật.',
        methodTool: 'Kiểm tra thực hành vượt người kèm thụ động trên đoạn sân 15m.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 1 – CHỦ ĐỀ 3 (TIẾT 31 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Động tác giả rõ nhịp đánh lừa hướng, chuyển sang dẫn bóng đổi hướng hạ thấp trọng tâm vượt cọc/người kèm hợp lệ. Xếp loại Chưa đạt (CĐ): Động tác giả mờ nhạt, phạm lỗi hai lần dẫn bóng hoặc đánh mất bóng.',
    rubricRows: [
      {
        id: 'g11_p31_r1',
        criterion: '1. Tính tự nhiên & rõ nhịp của động tác giả',
        weightLabel: '35% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chuyển trọng tâm và nhá vai/chân dứt khoát trước khi bứt tốc theo hướng ngược lại.',
        chuaDatStandard: 'Không thực hiện động tác giả hoặc làm quá gượng, thiếu nhịp đánh lừa.',
      },
      {
        id: 'g11_p31_r2',
        criterion: '2. Dẫn bóng đổi hướng & bảo vệ bóng',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Đập bóng đổi tay thấp ngang gối, dùng vai – tay không dẫn che chắn vượt cọc/người kèm mượt mà.',
        chuaDatStandard: 'Để bóng nảy cao va vào cọc/người kèm hoặc phạm lỗi dẫn bóng 2 lần.',
      },
      {
        id: 'g11_p31_r3',
        criterion: '3. Tốc độ & tinh thần rèn luyện',
        weightLabel: '20%',
        datStandard: 'Bứt tốc sau động tác giả rõ rệt, tham gia đóng vai kèm thụ động nghiêm túc.',
        chuaDatStandard: 'Thực hiện hời hợt hoặc thiếu hợp tác cặp đôi.',
      },
    ],
  },
  {
    period: 32,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết kiểm tra cuối HKI (Tiết 32 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ CUỐI HỌC KỲ I (LỚP 11)',
    specIntro:
      'Kiểm tra tổng kết Học kỳ I Bóng rổ 11 (Thông tư 22/2021): Tổ hợp Động tác giả dẫn bóng vượt cọc – Nhảy dừng xoay chân trụ – Nhảy ném rổ một tay trên vai.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Tổ hợp Kĩ thuật Học kỳ I Bóng rổ 11',
        learningOutcome: 'Kết nối liền mạch: Động tác giả + Dẫn bóng vượt cọc → Nhảy dừng bắt bóng & xoay chân trụ → Nhảy ném rổ 1 tay trên vai.',
        levelKnow: 'Thuộc trình tự tổ hợp bài thi và quy định không phạm luật chạy bước/hai lần dẫn bóng.',
        levelUnderstand: 'Giữ nhịp cân bằng tốt khi chuyển từ dẫn bóng tốc độ sang nhảy dừng và nhảy ném rổ.',
        levelApply: 'Hoàn thành 2 lượt thi tổ hợp: đúng kĩ thuật chuỗi động tác, không phạm luật và có ≥ 1/2 lượt nhảy ném rổ vào rổ (hoặc chạm vành chuẩn hướng).',
        methodTool: 'Kiểm tra thực hành cá nhân kết hợp Rubric Đạt / Chưa đạt.',
      },
    ],
    rubricTitle: 'RUBRIC KIỂM TRA CUỐI HKI — XẾP LOẠI ĐẠT / CHƯA ĐẠT (TIẾT 32 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt cả 2 tiêu chí kĩ thuật cốt lõi (động tác giả dẫn bóng + nhảy dừng xoay chân trụ hợp lệ; nhảy ném rổ đúng điểm cao nhất đạt ≥ 1/2 quả vào rổ hoặc 2/2 chạm vành chuẩn). Xếp loại Chưa đạt (CĐ): Phạm luật chạy bước, hai lần dẫn bóng hoặc nhảy ném không đạt.',
    rubricRows: [
      {
        id: 'g11_p32_r1',
        criterion: '1. Động tác giả dẫn bóng & nhảy dừng xoay chân trụ',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Thực hiện rõ động tác giả đổi hướng, nhảy dừng hoãn xung vững và giữ đúng chân trụ khi xoay.',
        chuaDatStandard: 'Mất bóng khi dẫn, chạy bước khi nhảy dừng hoặc xoay sai chân trụ.',
      },
      {
        id: 'g11_p32_r2',
        criterion: '2. Nhảy ném rổ 1 tay trên vai kết thúc',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Bật nhảy thẳng ra bóng ở đỉnh cao, vào rổ ≥ 1/2 lượt (Nữ ≥ 1 vào hoặc 2/2 chạm vành chuẩn hướng).',
        chuaDatStandard: 'Ra bóng muộn hoặc cả 2 lượt ném lệch bảng/hụt lực không chạm rổ.',
      },
      {
        id: 'g11_p32_r3',
        criterion: '3. Thời gian hoàn thành & kỉ luật thi',
        weightLabel: '15%',
        datStandard: 'Hoàn thành tổ hợp trôi chảy không dừng lâu quá 5s, tác phong nghiêm túc.',
        chuaDatStandard: 'Chần chừ phạm luật 5s hoặc thiếu nghiêm túc.',
      },
    ],
  },
  {
    period: 40,
    milestoneKind: 'end_topic',
    milestoneLabel: 'Tiết cuối Bài 2 & Cuối Chủ đề 3 (Tiết 40 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 2 & CUỐI CHỦ ĐỀ 3 (LỚP 11)',
    specIntro:
      'Đánh giá hoàn thành Bài 2 (Kĩ thuật bước lên ném rổ và động tác giả trước khi ném rổ) & tổng kết Chủ đề 3 (16 tiết).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Bước lên ném rổ & Động tác giả trước khi ném rổ',
        learningOutcome: 'Thực hiện động tác giả nhá bóng (pump fake) kéo người phòng thủ nhảy lên rồi bước lên 1 nhịp (step-through / step-up) không nhấc chân trụ để ném rổ ghi điểm.',
        levelKnow: 'Xác định được chân trụ bất biến khi thực hiện động tác giả và bước lên.',
        levelUnderstand: 'Biết kết thúc cú ném trước khi chân trụ nhấc rời sàn (nếu chưa dẫn bóng) để không chạy bước.',
        levelApply: 'Thực hiện thành công động tác giả → bước lên ném rổ vào rổ ≥ 2/4 lượt trước người kèm thụ động.',
        methodTool: 'Kiểm tra thực hành theo cặp (1 tấn công – 1 phòng thủ giơ tay chắn).',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI CHỦ ĐỀ 3 (TIẾT 40 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Giữ đúng chân trụ hợp lệ khi làm động tác giả và bước lên ném rổ (không chạy bước), ghi điểm ≥ 2/4 lượt. Xếp loại Chưa đạt (CĐ): Nhấc chân trụ sai luật trước khi ném hoặc thực hiện sai trình tự.',
    rubricRows: [
      {
        id: 'g11_p40_r1',
        criterion: '1. Động tác giả nhá ném & bước lên giữ chân trụ',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Nhá bóng tầm mắt tự nhiên, bước chân tự do qua người kèm mà không nhấc chân trụ khi chưa bật nhảy ném.',
        chuaDatStandard: 'Động tác giả rời rạc hoặc bước kéo lê/nhấc chân trụ phạm luật chạy bước.',
      },
      {
        id: 'g11_p40_r2',
        criterion: '2. Kĩ thuật kết thúc ném rổ & hiệu quả',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Bật nhảy ném rổ gọn, đạt ≥ 2/4 quả vào rổ (hoặc chạm vành chuẩn với nữ ≥ 1 vào + 1 chạm).',
        chuaDatStandard: 'Ném trượt quá nhiều hoặc đẩy bóng sai tư thế.',
      },
      {
        id: 'g11_p40_r3',
        criterion: '3. Hợp tác đóng vai phòng thủ & tự sửa lỗi',
        weightLabel: '15%',
        datStandard: 'Phối hợp chuẩn mực khi làm người phòng thủ cho bạn tập và rút kinh nghiệm nhanh.',
        chuaDatStandard: 'Chắn thô bạo hoặc thiếu tập trung.',
      },
    ],
  },
  {
    period: 57,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 1 – Chủ đề 4 (Tiết 57 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 1 – CHỦ ĐỀ 4 (LỚP 11)',
    specIntro:
      'Đánh giá hoàn thành Bài 1 Chủ đề 4: Chiến thuật tấn công phối hợp nhóm 2–3 người (Give-and-Go / Chạy cắt nhận bóng và Pick-and-Roll / Yểm trợ – di chuyển).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Chiến thuật tấn công phối hợp nhóm 2–3 người',
        learningOutcome: 'Biết thực hiện phối hợp truyền – cắt (Give & Go) và yểm trợ cố định hợp lệ (Pick & Roll) để mở khoảng trống ném rổ.',
        levelKnow: 'Vẽ/nêu được sơ đồ di chuyển của 2–3 vị trí trong bài phối hợp Give & Go hoặc Pick & Roll.',
        levelUnderstand: 'Giữ tư thế yểm trợ tĩnh hợp lệ (chân rộng bằng vai, tay khoanh trước ngực) không phạm lỗi cản người di động.',
        levelApply: 'Nhóm 3 người phối hợp đánh bại 2–3 người phòng thủ thụ động/bán chủ động và dứt điểm gọn trong 24 giây.',
        methodTool: 'Đánh giá nhóm 3×3 nửa sân qua Bảng kiểm chiến thuật.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 1 – CHỦ ĐỀ 4 (TIẾT 57 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Hiểu đúng vai trò vị trí, thực hiện yểm trợ/chạy cắt hợp lệ không phạm lỗi và hoàn thành pha phối hợp dứt điểm cùng nhóm. Xếp loại Chưa đạt (CĐ): Đứng yên không di chuyển sau chuyền, phạm lỗi yểm trợ di động hoặc thiếu hợp tác nhóm.',
    rubricRows: [
      {
        id: 'g11_p57_r1',
        criterion: '1. Thực hiện đúng vai trò chạy cắt / yểm trợ tĩnh',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chuyền xong chủ động bứt tốc cắt rổ (Give & Go) hoặc đứng yểm trợ tĩnh hợp lệ mở góc cho đồng đội.',
        chuaDatStandard: 'Chuyền xong đứng yên, hoặc di chuyển va chạm khi yểm trợ phạm lỗi tấn công.',
      },
      {
        id: 'g11_p57_r2',
        criterion: '2. Nhịp chuyền – nhận & kết thúc tình huống',
        weightLabel: '35% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chuyền đúng nhịp đồng đội cắt, không phạm luật chạy bước/3 giây khi dứt điểm.',
        chuaDatStandard: 'Chuyền quá muộn/sai địa chỉ hoặc làm gián đoạn pha phối hợp.',
      },
      {
        id: 'g11_p57_r3',
        criterion: '3. Giao tiếp & tinh thần đồng đội',
        weightLabel: '20%',
        datStandard: 'Hô khẩu lệnh báo hiệu yểm trợ/cắt rõ ràng, hỗ trợ đồng đội nhiệt tình.',
        chuaDatStandard: 'Im lặng thiếu kết nối hoặc phàn nàn bạn cùng nhóm.',
      },
    ],
  },
  {
    period: 58,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết kiểm tra giữa kỳ II (Tiết 58 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ GIỮA HỌC KỲ II (LỚP 11)',
    specIntro:
      'Kiểm tra định kỳ giữa kỳ II (Thông tư 22/2021): Phối hợp động tác giả – bước lên ném rổ và Chiến thuật tấn công phối hợp nhóm 2–3 người.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Nội dung 1: Bước lên ném rổ & Động tác giả trước khi ném',
        learningOutcome: 'Thực hiện đúng động tác giả và bước lên ném rổ hợp lệ trước người chắn thụ động.',
        levelKnow: 'Nắm quy trình kiểm tra cá nhân 4 lượt.',
        levelUnderstand: 'Giữ chuẩn chân trụ không chạy bước.',
        levelApply: 'Ghi điểm tối thiểu 2/4 lượt đúng kĩ thuật.',
        methodTool: 'Kiểm tra thực hành trực tiếp.',
      },
      {
        stt: 2,
        contentArea: 'Nội dung 2: Phối hợp nhóm 2–3 người (Give & Go / Pick & Roll)',
        learningOutcome: 'Thực hiện trôi chảy bài phối hợp nhóm 3 người dẫn tới cơ hội ném rổ thuận lợi.',
        levelKnow: 'Đúng vị trí xuất phát và hướng di chuyển.',
        levelUnderstand: 'Chọn đúng thời điểm chuyền hoặc tách yểm trợ (Roll).',
        levelApply: 'Nhóm hoàn thành ít nhất 2/3 tình huống phối hợp tạo được cú ném thoáng đúng luật.',
        methodTool: 'Kiểm tra thực hành theo nhóm 3 người bằng Rubric Đạt / Chưa đạt.',
      },
    ],
    rubricTitle: 'RUBRIC KIỂM TRA GIỮA KỲ II — XẾP LOẠI ĐẠT / CHƯA ĐẠT (TIẾT 58 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt tiêu chí kĩ thuật cá nhân (bước lên ném rổ hợp lệ ≥ 2/4 lượt) và hoàn thành vai trò trong nhóm phối hợp 2–3 người. Xếp loại Chưa đạt (CĐ): Phạm luật chạy bước/yểm trợ sai quy định hoặc không hoàn thành phối hợp nhóm.',
    rubricRows: [
      {
        id: 'g11_p58_r1',
        criterion: '1. Kĩ thuật bước lên ném rổ & động tác giả',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Giữ đúng chân trụ khi làm động tác giả & bước lên, vào rổ ≥ 2/4 lượt.',
        chuaDatStandard: 'Phạm luật chạy bước hoặc vào rổ dưới định mức.',
      },
      {
        id: 'g11_p58_r2',
        criterion: '2. Thực hiện chiến thuật nhóm 2–3 người',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chạy cắt / yểm trợ tĩnh đúng thời điểm, chuyền – dứt điểm ăn ý trong nhóm 3 người (≥ 2/3 lượt thành công).',
        chuaDatStandard: 'Di chuyển chồng chéo sai sơ đồ, phạm lỗi yểm trợ di động hoặc chuyền hỏng nhiều.',
      },
      {
        id: 'g11_p58_r3',
        criterion: '3. Giao tiếp chiến thuật & kỉ luật',
        weightLabel: '15%',
        datStandard: 'Hô tín hiệu phối hợp tích cực, tuân thủ luật FIBA và an toàn.',
        chuaDatStandard: 'Thụ động hoặc vi phạm quy tắc thi.',
      },
    ],
  },
  {
    period: 68,
    milestoneKind: 'end_topic',
    milestoneLabel: 'Tiết cuối Bài 2 & Cuối Chủ đề 4 (Tiết 68 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 2 & CUỐI CHỦ ĐỀ 4 (LỚP 11)',
    specIntro:
      'Đánh giá hoàn thành Bài 2 (Chiến thuật phòng thủ khu vực – thủ liên phòng 2–3 / 3–2) và tổng hợp Chủ đề 4: Chiến thuật thi đấu cơ bản (27 tiết).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Chiến thuật phòng thủ khu vực (Thủ liên phòng 2–3)',
        learningOutcome: 'Đứng đúng vị trí trong đội hình 2–3, di chuyển đồng bộ theo hướng bóng (ball-side shift), giữ nguyên tắc tam giác quan sát và bọc lót khu vực dưới rổ.',
        levelKnow: 'Nêu được sơ đồ đội hình phòng thủ 2–3 (2 cầu thủ vòng ngoài – 3 cầu thủ gần rổ).',
        levelUnderstand: 'Giải thích được nhiệm vụ bọc lót khi đối phương đột phá hoặc chuyền xuống góc đáy.',
        levelApply: 'Tổ 5 người vận hành đội hình thủ liên phòng 2–3 ngăn chặn tấn công hiệu quả trong đấu tập nửa sân, không bỏ vị trí.',
        methodTool: 'Quan sát đấu tập nửa sân 5×5 & Bảng kiểm vị trí.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI CHỦ ĐỀ 4 (TIẾT 68 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Đứng đúng khu vực được phân công, trượt ngang bọc lót theo hướng bóng chủ động, hai tay giơ cảnh giác và không phạm lỗi thô. Xếp loại Chưa đạt (CĐ): Chạy đuổi theo 1 người bỏ trống khu vực hoặc đứng thụ động không quan sát bóng.',
    rubricRows: [
      {
        id: 'g11_p68_r1',
        criterion: '1. Giữ cự li đội hình & di chuyển theo bóng',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Giữ đúng sơ đồ 2–3, cả khối phòng thủ dịch chuyển đồng bộ sang phía có bóng và đóng khe hở trung lộ.',
        chuaDatStandard: 'Bỏ vị trí chạy đuổi tự do gây hở sườn hoặc đứng chụm lại mất cự li.',
      },
      {
        id: 'g11_p68_r2',
        criterion: '2. Tư thế phòng thủ, bọc lót & không phạm lỗi 3 giây/va chạm',
        weightLabel: '35% (Cốt lõi)',
        isCore: true,
        datStandard: 'Hạ trọng tâm trượt ngang hợp lệ, giữ nguyên tắc thẳng đứng khi cản phá (không ôm đẩy).',
        chuaDatStandard: 'Đứng thẳng giơ tay hời hợt hoặc thường xuyên phạm lỗi đẩy/đánh tay.',
      },
      {
        id: 'g11_p68_r3',
        criterion: '3. Giao tiếp bọc lót & hợp tác đội hình 5 người',
        weightLabel: '20%',
        datStandard: 'Tích cực hô báo hiệu vị trí bóng/người cắt cho đồng đội bọc lót.',
        chuaDatStandard: 'Thiếu giao tiếp khiến đồng đội không kịp chuyển hướng.',
      },
    ],
  },
  {
    period: 69,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết Ôn tập kiểm tra cuối HKII (Tiết 69 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ ÔN TẬP & ĐÁNH GIÁ THỬ CUỐI HỌC KỲ II (LỚP 11)',
    specIntro:
      'Tổng ôn hệ thống chiến thuật tấn công nhóm 2–3 người, phòng thủ khu vực 2–3 và thực hành Luật phát biên – ném phạt chuẩn bị thi CHK II.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Hệ thống chiến thuật & Luật thi đấu 5×5',
        learningOutcome: 'Vận dụng tổng hợp tấn công phối hợp nhóm + thủ liên phòng và thực hành kí hiệu trọng tài trong các trận đấu thử 5–7 phút.',
        levelKnow: 'Nắm luật thi đấu kiểm tra Tiết 70 và vai trò từng vị trí.',
        levelUnderstand: 'Chuyển đổi nhanh giữa tấn công và thu về đội hình phòng thủ khu vực.',
        levelApply: 'Thi đấu thử tích cực, phát hiện và tự sửa các lỗi mất vị trí phòng thủ hoặc chuyền hỏng.',
        methodTool: 'Đấu tập thử & Bảng tự kiểm tra nhóm.',
      },
    ],
    rubricTitle: 'RUBRIC RÀ SOÁT ÔN TẬP CUỐI HKII (TIẾT 69 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Hoàn thành các lượt tập phối hợp và đấu thử đúng chiến thuật, tuân thủ luật. Xếp loại Chưa đạt (CĐ): Còn lúng túng nghiêm trọng cần điều chỉnh trước Tiết 70.',
    rubricRows: [
      {
        id: 'g11_p69_r1',
        criterion: '1. Vận dụng tấn công nhóm & phòng thủ khu vực',
        weightLabel: '50% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chuyển trạng thái kịp thời, thực hiện được bài phối hợp nhóm và giữ vững vị trí thủ 2–3.',
        chuaDatStandard: 'Lẫn lộn vị trí, đứng im chờ bóng hoặc phạm lỗi liên tục.',
      },
      {
        id: 'g11_p69_r2',
        criterion: '2. Tuân thủ luật & tinh thần đồng đội',
        weightLabel: '50%',
        datStandard: 'Chấp hành tốt kí hiệu trọng tài, hợp tác cao chuẩn bị cho kiểm tra cuối kỳ.',
        chuaDatStandard: 'Thiếu tập trung hoặc tranh cãi thiếu văn minh.',
      },
    ],
  },
  {
    period: 70,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết kiểm tra cuối HKII (Tiết 70 · Lớp 11)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ CUỐI HỌC KỲ II (LỚP 11)',
    specIntro:
      'Kiểm tra tổng kết cuối năm môn GDTC 11 – Bóng rổ (Thông tư 22/2021): Thi đấu tập 5×5 vận dụng Chiến thuật tấn công phối hợp nhóm 2–3 người & Phòng thủ khu vực (thủ liên phòng) + Luật phát biên/ném phạt.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Vận dụng chiến thuật Tấn công phối hợp & Phòng thủ khu vực trong thi đấu 5×5',
        learningOutcome: 'Thể hiện rõ phối hợp nhóm 2–3 người khi tấn công và giữ vị trí bọc lót đúng sơ đồ 2–3 khi phòng thủ trong trận đấu kiểm tra 5–7 phút.',
        levelKnow: 'Nắm vững vai trò vị trí tấn công và khu vực phòng thủ được giao.',
        levelUnderstand: 'Phối hợp nhịp nhàng với đồng đội theo biến động của bóng trên sân.',
        levelApply: 'Thực hiện tối thiểu 2 tình huống phối hợp nhóm hiệu quả khi tấn công và không bỏ vị trí khi phòng thủ khu vực.',
        methodTool: 'Chấm thực hành thi đấu 5×5 theo nhóm bằng Rubric Thông tư 22/2021.',
      },
      {
        stt: 2,
        contentArea: 'Áp dụng Luật FIBA 2022 & Kĩ năng nền tảng Bóng rổ 11',
        learningOutcome: 'Thực hiện đúng kĩ thuật chuyền/dẫn/ném đã học, tuân thủ luật phát bóng biên – ném phạt – 24 giây và làm tròn vai trò trọng tài học sinh.',
        levelKnow: 'Nhận biết các tiếng còi và kí hiệu phát biên/ném phạt.',
        levelUnderstand: 'Tự dừng bóng/giao bóng nhanh khi có còi trọng tài.',
        levelApply: 'Thi đấu đúng luật, trung thực và hoàn thành tốt nhiệm vụ phụ trách/trọng tài khi chờ lượt.',
        methodTool: 'Quan sát trực tiếp & Bảng kiểm đánh giá từng học sinh.',
      },
    ],
    rubricTitle: 'RUBRIC KIỂM TRA CUỐI HKII — XẾP LOẠI ĐẠT / CHƯA ĐẠT (TIẾT 70 · LỚP 11)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt cả 2 tiêu chí cốt lõi (tích cực phối hợp nhóm tấn công + giữ vị trí trượt bọc lót đúng trong phòng thủ khu vực; vận dụng kĩ thuật cơ bản đúng luật). Xếp loại Chưa đạt (CĐ): Đứng thụ động ngoài cuộc, bỏ vị trí liên tục hoặc vi phạm kỉ luật/luật nghiêm trọng.',
    rubricRows: [
      {
        id: 'g11_p70_r1',
        criterion: '1. Tấn công phối hợp nhóm 2–3 người trong trận đấu',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chủ động di chuyển không bóng, thực hiện Give & Go / Pick & Roll và chuyền – ném đúng kĩ thuật.',
        chuaDatStandard: 'Chỉ cầm bóng đột phá cá nhân mù quáng hoặc đứng yên không hỗ trợ đồng đội.',
      },
      {
        id: 'g11_p70_r2',
        criterion: '2. Phòng thủ khu vực (thủ liên phòng) & bọc lót',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Thu đội hình kịp thời, giữ đúng khu vực và dịch chuyển theo bóng tích cực không phạm lỗi thô.',
        chuaDatStandard: 'Bỏ vị trí thường xuyên, không trượt phòng thủ hoặc phạm lỗi đẩy/đánh tay liên tiếp.',
      },
      {
        id: 'g11_p70_r3',
        criterion: '3. Tuân thủ Luật FIBA 2022 & tinh thần fair-play',
        weightLabel: '20%',
        datStandard: 'Thực hiện đúng luật phát biên – ném phạt, tôn trọng trọng tài và hợp tác cùng tập thể.',
        chuaDatStandard: 'Phạm luật cố ý, phản ứng thiếu chuẩn mực hoặc không hợp tác.',
      },
    ],
  },
];

// ============================================================================
// KHỐI 12 — BÓNG RỔ 12 (KNTT): Bảng đặc tả & Rubric Đạt / Chưa đạt
// Tiết kiểm tra: 19, 34, 54, 69 (Ôn tập), 70
// Tiết cuối bài / cuối chủ đề: 2, 4, 8, 12, 18, 25, 33, 41, 53, 68
// ============================================================================

const GRADE_12_SEEDS: MilestoneEntrySeed[] = [
  {
    period: 2,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Phần 1: Kiến thức chung (lồng ghép Tiết 2 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI CHỦ ĐỀ KIẾN THỨC CHUNG (LỚP 12)',
    specIntro:
      'Đánh giá Phần một (SGK GDTC 12 tr. 4–10): Lập kế hoạch tự rèn luyện sử dụng yếu tố tự nhiên & chế độ dinh dưỡng khoa học cho học sinh lớp 12.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Yếu tố tự nhiên & Dinh dưỡng khoa học (Phần 1 – Lớp 12)',
        learningOutcome: 'Biết thiết kế khẩu phần nước/năng lượng phù hợp lịch học – tập thể thao và điều chỉnh tập luyện theo điều kiện thời tiết.',
        levelKnow: 'Nêu được nhu cầu nước và nguyên tắc phân bổ bữa ăn quanh buổi tập.',
        levelUnderstand: 'Phân tích được mối liên hệ giữa phục hồi dinh dưỡng – giấc ngủ với phòng ngừa kiệt sức khi ôn thi lớp 12.',
        levelApply: 'Thực hành khởi động – bù nước chuẩn mực và đề xuất được lịch tập tuần cá nhân.',
        methodTool: 'Hỏi đáp nhanh & kiểm tra kế hoạch tự tập ngắn.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI PHẦN KIẾN THỨC CHUNG (TIẾT 2 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Nêu đúng giải pháp kết hợp yếu tố tự nhiên – dinh dưỡng phục hồi và hoàn thành bài tập làm quen kĩ thuật lớp 12. Xếp loại Chưa đạt (CĐ): Không nắm kiến thức phục hồi hoặc không tham gia vận động.',
    rubricRows: [
      {
        id: 'g12_p2_r1',
        criterion: '1. Vận dụng yếu tố tự nhiên & dinh dưỡng phục hồi',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Đề xuất được phương án bù nước, ăn uống trước/sau tập và điều chỉnh cường độ theo thời tiết.',
        chuaDatStandard: 'Không trả lời được nguyên tắc dinh dưỡng hay an toàn môi trường.',
      },
      {
        id: 'g12_p2_r2',
        criterion: '2. Thực hành khởi động & vận động nền tảng',
        weightLabel: '35% (Cốt lõi)',
        isCore: true,
        datStandard: 'Thực hiện đầy đủ bài khởi động, nhịp tim ổn định và tham gia tốt nội dung thực hành.',
        chuaDatStandard: 'Khởi động qua loa hoặc bỏ dở bài tập.',
      },
      {
        id: 'g12_p2_r3',
        criterion: '3. Tự chủ & chuẩn bị dụng cụ',
        weightLabel: '20%',
        datStandard: 'Chuẩn bị đầy đủ trang phục thể thao, nước uống và hợp tác nhóm.',
        chuaDatStandard: 'Thiếu chuẩn bị hoặc mất trật tự.',
      },
    ],
  },
  {
    period: 4,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 1 – Chủ đề 1 (lồng ghép Tiết 4 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 1 – CHỦ ĐỀ 1 (LỚP 12)',
    specIntro:
      'Đánh giá Chủ đề 1 – Bài 1: Vai trò của Bóng rổ trong phát triển thể lực bền vững, giảm stress học đường và kĩ năng hợp tác xã hội.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Vai trò, tác dụng môn Bóng rổ đối với sức khỏe toàn diện (Lớp 12)',
        learningOutcome: 'Phân tích được lợi ích sức khỏe thể chất, tinh thần giải tỏa áp lực thi cử và xây dựng lối sống năng động sau khi tốt nghiệp THPT.',
        levelKnow: 'Nêu được ít nhất 3 lợi ích nổi bật về thể lực, giải tỏa tâm lí và giao tiếp.',
        levelUnderstand: 'Liên hệ được thói quen chơi Bóng rổ 3×3 phù hợp sinh viên/người trưởng thành.',
        levelApply: 'Thực hành bài tập khởi đầu Luật 3×3 & Di chuyển chữ V nghiêm túc.',
        methodTool: 'Trao đổi nhanh nhóm & quan sát thực hành.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 1 – CHỦ ĐỀ 1 (TIẾT 4 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Trình bày được vai trò môn Bóng rổ đối với sức khỏe tuổi 17–18 và hoàn thành bài tập thực hành di chuyển cơ bản. Xếp loại Chưa đạt (CĐ): Không nêu được nội dung cốt lõi hoặc thiếu hợp tác vận động.',
    rubricRows: [
      {
        id: 'g12_p4_r1',
        criterion: '1. Nhận thức vai trò Bóng rổ cho sức khỏe lâu dài',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Nêu rõ tác dụng phát triển sức khỏe thể chất, giảm căng thẳng học tập và rèn ý thức đồng đội.',
        chuaDatStandard: 'Không trả lời được câu hỏi trọng tâm SGK.',
      },
      {
        id: 'g12_p4_r2',
        criterion: '2. Thực hành làm quen di chuyển chữ V & Luật 3×3',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Thực hiện đúng hướng chạy góc 45° – cắt ra ngoài nhận bóng theo hướng dẫn.',
        chuaDatStandard: 'Chạy sai hướng hoàn toàn hoặc thiếu kiểm soát cơ thể.',
      },
      {
        id: 'g12_p4_r3',
        criterion: '3. Tinh thần tập luyện & an toàn',
        weightLabel: '20%',
        datStandard: 'Tích cực tham gia thảo luận và tuân thủ cự li tập luyện.',
        chuaDatStandard: 'Thụ động hoặc gây mất an toàn.',
      },
    ],
  },
  {
    period: 8,
    milestoneKind: 'end_topic',
    milestoneLabel: 'Tiết cuối Bài 2 & Cuối Chủ đề 1 (Tiết 8 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI CHỦ ĐỀ 1: LUẬT BÓNG RỔ 3×3 FIBA 2021 (LỚP 12)',
    specIntro:
      'Đánh giá hoàn thành Chủ đề 1 – Bài 2: Luật thi đấu Bóng rổ 3×3 FIBA 2021 (sân 15×11m, cách tính 1–2 điểm, thắng 21 điểm/10 phút, đồng hồ 12 giây, lỗi đồng đội 7/10, quy tắc Check-ball & xóa bóng).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Luật Bóng rổ 3×3 FIBA 2021 & Kí hiệu trọng tài',
        learningOutcome: 'Nắm vững toàn bộ khác biệt cốt lõi của Luật 3×3 so với 5×5 và thực hành đúng động tác xóa bóng qua vạch 2 điểm.',
        levelKnow: 'Nêu đúng kích thước sân (15×11m), điểm (1–2 điểm), thời gian 10 phút / 21 điểm và đồng hồ tấn công 12 giây.',
        levelUnderstand: 'Phân biệt chính xác lỗi đồng đội thứ 7–9 (2 ném phạt) và từ lỗi thứ 10 trở lên (2 ném phạt + quyền kiểm soát bóng).',
        levelApply: 'Thực hành chính xác tình huống Check-ball đầu trận và đưa 2 chân ra ngoài vòng cung 2 điểm để xóa bóng khi phòng thủ đổi công.',
        methodTool: 'Kiểm tra tình huống luật 3×3 & thực hành kí hiệu trọng tài.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI CHỦ ĐỀ 1 LUẬT 3×3 (TIẾT 8 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Trả lời đúng ≥ 3/4 quy định cốt lõi Luật 3×3 và thực hành đúng quy tắc Check-ball / xóa bóng ngoài vạch 2 điểm. Xếp loại Chưa đạt (CĐ): Nhầm lẫn luật 5×5 với 3×3 (tính điểm/đồng hồ/xóa bóng) hoặc không thực hành được.',
    rubricRows: [
      {
        id: 'g12_p8_r1',
        criterion: '1. Kiến thức Luật Bóng rổ 3×3 FIBA 2021',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Nắm đúng tính điểm 1–2, mốc 21 điểm/10 phút, đồng hồ 12 giây và xử phạt lỗi đồng đội 7–9 / ≥10.',
        chuaDatStandard: 'Nhầm lẫn cách tính điểm 2–3 hay đồng hồ 24s, không biết xử phạt lỗi đồng đội 3×3.',
      },
      {
        id: 'g12_p8_r2',
        criterion: '2. Thực hành Check-ball, xóa bóng & kí hiệu trọng tài',
        weightLabel: '35% (Cốt lõi)',
        isCore: true,
        datStandard: 'Đưa cả hai chân ra ngoài vạch 2 điểm rõ ràng khi chuyển công và làm đúng ≥ 3 kí hiệu trọng tài.',
        chuaDatStandard: 'Quên xóa bóng dẫn đến phạm luật hoặc làm sai kí hiệu cơ bản.',
      },
      {
        id: 'g12_p8_r3',
        criterion: '3. Kỉ luật & tinh thần điều hành công tâm',
        weightLabel: '20%',
        datStandard: 'Nghiêm túc, công tâm khi thực tập làm trọng tài cho cặp/nhóm khác.',
        chuaDatStandard: 'Thiếu nghiêm túc hoặc thiên vị khi bắt thử.',
      },
    ],
  },
  {
    period: 12,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 1 – Chủ đề 2 (Tiết 12 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 1 – CHỦ ĐỀ 2 (LỚP 12)',
    specIntro:
      'Đánh giá hoàn thành Bài 1 Chủ đề 2: Kĩ thuật di chuyển đổi hướng hình chữ V (V-cut) thoát kèm nhận bóng tại góc 45°.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Kĩ thuật di chuyển đổi hướng hình chữ V (V-cut)',
        learningOutcome: 'Dẫn dụ người phòng thủ đi sâu vào khu vực giới hạn rồi đạp mạnh chân trụ xoay cắt ngược theo đường chữ V ra vạch 3 điểm/2 điểm nhận bóng.',
        levelKnow: 'Nêu được 3 giai đoạn của V-cut: dẫn dụ sâu – đạp trụ hạ trọng tâm – bứt tốc cắt ngược.',
        levelUnderstand: 'Biết giơ tay làm tín hiệu (target hand) cho đồng đội chuyền bóng đúng nhịp cắt ra.',
        levelApply: 'Thực hiện thành công V-cut thoát người kèm thụ động và bắt gọn bóng ≥ 4/5 lượt.',
        methodTool: 'Kiểm tra thực hành nhóm 3 người (1 chuyền – 1 V-cut – 1 kèm thụ động).',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 1 – CHỦ ĐỀ 2 (TIẾT 12 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Rõ góc nhọn chữ V, có nhịp đạp trụ dừng – bứt tốc rõ rệt và bắt bóng an toàn ngoài vòng cung ≥ 4/5 lượt. Xếp loại Chưa đạt (CĐ): Chạy vòng cung tù không đánh lừa được người kèm hoặc trượt chân/bắt hỏng nhiều.',
    rubricRows: [
      {
        id: 'g12_p12_r1',
        criterion: '1. Quỹ đạo chữ V & nhịp đạp chân trụ đổi hướng',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chạy sâu kéo người kèm rồi đạp trụ hạ trọng tâm bứt tốc cắt ngược góc nhọn ra cánh rõ rệt.',
        chuaDatStandard: 'Chạy lượn vòng tròn đều tốc độ, không tạo được khoảng trống thoát kèm.',
      },
      {
        id: 'g12_p12_r2',
        criterion: '2. Tín hiệu tay & bắt bóng chuẩn tư thế tấn công',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Giơ tay xin bóng, bắt bóng tư thế triple-threat xoay mặt hướng rổ ≥ 4/5 lượt.',
        chuaDatStandard: 'Không quan sát đồng đội chuyền hoặc bắt rơi bóng ≥ 2/5 lượt.',
      },
      {
        id: 'g12_p12_r3',
        criterion: '3. Phối hợp nhóm 3 người & an toàn',
        weightLabel: '15%',
        datStandard: 'Chuyền đúng nhịp người cắt và giữ khoảng cách an toàn.',
        chuaDatStandard: 'Thiếu ăn ý hoặc xô đẩy khi đóng vai kèm.',
      },
    ],
  },
  {
    period: 18,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 2 – Chủ đề 2 (Tiết 18 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 2 – CHỦ ĐỀ 2 (LỚP 12)',
    specIntro:
      'Đánh giá hoàn thành Bài 2 Chủ đề 2: Kĩ thuật chặn người tranh bóng bật bảng (Box-out & Rebound) đúng nguyên tắc hình trụ và an toàn.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Kĩ thuật chặn người tranh bóng bật bảng (Box-out & Rebound)',
        learningOutcome: 'Xoay lưng tiếp xúc tạo vị trí chắn giữa đối thủ và rổ (hạ trọng tâm, hai chân rộng, hai khuỷu tay mở ngang hợp lí), bật nhảy hai tay bắt bóng ở điểm cao nhất rồi kéo gọn bảo vệ bóng.',
        levelKnow: 'Nêu được 3 nguyên tắc box-out hợp lệ không phạm lỗi đẩy sau/vung khuỷu tay.',
        levelUnderstand: 'Biết xoay đầu quan sát quỹ đạo bóng dội bảng ngay sau khi xác lập vị trí chắn.',
        levelApply: 'Thực hiện hoàn chỉnh tình huống 1v1 chắn người – bật nhảy bắt bóng bật bảng thành công ≥ 3/4 lượt không phạm lỗi.',
        methodTool: 'Kiểm tra thực hành theo cặp dưới bảng rổ.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 2 – CHỦ ĐỀ 2 (TIẾT 18 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Xoay lưng chắn người đúng kĩ thuật (trọng tâm thấp, không phạm lỗi đẩy tay), bật nhảy bắt gọn bóng trên không và tiếp đất vững vàng ≥ 3/4 lượt. Xếp loại Chưa đạt (CĐ): Đứng nhìn bóng quên chắn người hoặc đẩy tay phạm lỗi.',
    rubricRows: [
      {
        id: 'g12_p18_r1',
        criterion: '1. Tư thế xoay người chắn (Box-out) hợp lệ',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chủ động xoay lưng chắn đường chạy của đối thủ, hạ trọng tâm rộng chân, không giật cùi chỏ hay ôm đẩy.',
        chuaDatStandard: 'Không chắn người mà nhảy tranh thụ động hoặc dùng tay đẩy đối phương phạm lỗi.',
      },
      {
        id: 'g12_p18_r2',
        criterion: '2. Bật nhảy bắt bóng & thu bóng bảo vệ',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Bật nhảy hai chân bắt bóng bằng hai tay ở điểm cao nhất, tiếp đất khuỵu gối và thu bóng sát cằm/ngực ≥ 3/4 lượt.',
        chuaDatStandard: 'Bắt bóng hụt hoặc hạ bóng thấp ngang hông dễ bị cướp.',
      },
      {
        id: 'g12_p18_r3',
        criterion: '3. An toàn va chạm dưới bảng rổ',
        weightLabel: '15%',
        datStandard: 'Kiểm soát lực tiếp xúc hợp lí, đảm bảo an toàn cho bạn tập.',
        chuaDatStandard: 'Vào gầm người đang nhảy hoặc có hành vi thô bạo.',
      },
    ],
  },
  {
    period: 19,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết kiểm tra giữa kỳ I (Tiết 19 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ GIỮA HỌC KỲ I (LỚP 12)',
    specIntro:
      'Kiểm tra định kỳ giữa kỳ I (Thông tư 22/2021): Di chuyển đổi hướng hình chữ V (V-cut) & Kĩ thuật chặn người tranh bóng bật bảng (Box-out).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Nội dung 1: Di chuyển đổi hướng hình chữ V nhận bóng',
        learningOutcome: 'Thực hiện V-cut sắc nét thoát kèm nhận bóng tư thế triple-threat tại góc 45°.',
        levelKnow: 'Đúng lộ trình chạy chữ V và vị trí đón bóng.',
        levelUnderstand: 'Thể hiện rõ nhịp thay đổi tốc độ.',
        levelApply: 'Hoàn thành ≥ 3/4 lượt cắt thoát kèm bắt bóng gọn.',
        methodTool: 'Kiểm tra thực hành theo cặp/nhóm 3 người.',
      },
      {
        stt: 2,
        contentArea: 'Nội dung 2: Chặn người tranh bóng bật bảng (Box-out & Rebound)',
        learningOutcome: 'Chắn vị trí hợp lệ dưới bảng rổ, bật nhảy bắt bóng bằng hai tay và tiếp đất bảo vệ bóng an toàn.',
        levelKnow: 'Biết xoay lưng chiếm khoảng trống hợp lệ.',
        levelUnderstand: 'Phối hợp nhịp chắn và bật nhảy bắt bóng dội bảng.',
        levelApply: 'Thực hiện đạt yêu cầu ≥ 3/4 lượt không phạm lỗi cá nhân.',
        methodTool: 'Chấm điểm trực tiếp bằng Rubric Đạt / Chưa đạt.',
      },
    ],
    rubricTitle: 'RUBRIC KIỂM TRA GIỮA KỲ I — XẾP LOẠI ĐẠT / CHƯA ĐẠT (TIẾT 19 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt tiêu chí cốt lõi ở cả 2 nội dung (V-cut rõ nhịp bắt bóng ≥ 3/4 lượt; Box-out hợp lệ bắt gọn bóng bật bảng ≥ 3/4 lượt). Xếp loại Chưa đạt (CĐ): Không đạt 1 trong 2 kĩ thuật cốt lõi hoặc phạm lỗi va chạm.',
    rubricRows: [
      {
        id: 'g12_p19_r1',
        criterion: '1. Kĩ thuật di chuyển đổi hướng chữ V',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chạy sâu – đạp trụ cắt ngược rõ góc chữ V, bắt bóng vững chắc ≥ 3/4 lượt.',
        chuaDatStandard: 'Quỹ đạo mờ nhạt, bước thừa chạy bước hoặc rơi bóng nhiều.',
      },
      {
        id: 'g12_p19_r2',
        criterion: '2. Kĩ thuật chặn người tranh bóng bật bảng',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Chắn người đúng luật, bật nhảy bắt gọn bóng trên cao và tiếp đất an toàn ≥ 3/4 lượt.',
        chuaDatStandard: 'Quên box-out, phạm lỗi đẩy tay hoặc bắt trượt bóng.',
      },
      {
        id: 'g12_p19_r3',
        criterion: '3. Tác phong & an toàn kiểm tra',
        weightLabel: '10%',
        datStandard: 'Khởi động nghiêm túc, thực hiện đúng hiệu lệnh và giữ an toàn.',
        chuaDatStandard: 'Thiếu hợp tác hoặc mất trật tự.',
      },
    ],
  },
  {
    period: 25,
    milestoneKind: 'end_topic',
    milestoneLabel: 'Tiết cuối Bài 3 & Cuối Chủ đề 2 (Tiết 25 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 3 & CUỐI CHỦ ĐỀ 2 (LỚP 12)',
    specIntro:
      'Đánh giá hoàn thành Bài 3 (Chuyền bóng một tay trên cao – Baseball/Overhead pass tầm xa) và tổng kết Chủ đề 2 (20 tiết).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Kĩ thuật chuyền bóng một tay trên cao & Phối hợp CĐ2',
        learningOutcome: 'Thực hiện tư thế chuẩn bị tay ném đưa bóng lên sau tai/vai, bước chân đối diện về trước kết hợp gập thân – vung tay – miết cổ tay chuyền bóng cự li 8–12m chính xác cho đồng đội phát động tấn công nhanh.',
        levelKnow: 'Nêu được tình huống chiến thuật dùng chuyền một tay trên cao (phản công nhanh vượt tuyến).',
        levelUnderstand: 'Kiểm soát lực cổ tay để đường bóng đi căng vừa tầm bắt của người chạy.',
        levelApply: 'Thực hiện ≥ 3/4 đường chuyền một tay trên cao cự li 8–10m tới đúng khu vực đồng đội chạy đón.',
        methodTool: 'Kiểm tra thực hành theo cặp cự li trung bình – dài.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI CHỦ ĐỀ 2 (TIẾT 25 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Thực hiện đúng kĩ thuật truyền lực từ chân – thân – vai – cổ tay và chuyền chính xác ≥ 3/4 lượt cự li 8–10m. Xếp loại Chưa đạt (CĐ): Chuyền ngang hông thiếu lực, bóng bay quá cao mất kiểm soát hoặc chính xác < 3/4 lượt.',
    rubricRows: [
      {
        id: 'g12_p25_r1',
        criterion: '1. Tư thế chuẩn bị & truyền lực chuyền 1 tay trên cao',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Đưa bóng cao sau vai – trên tai, bước chân đối diện về trước, xoay hông vai vung tay miết ngón dứt khoát.',
        chuaDatStandard: 'Cầm bóng thấp ngang vai, không bước chân truyền lực hoặc ném cầu vồng quá bổng.',
      },
      {
        id: 'g12_p25_r2',
        criterion: '2. Độ chính xác cự li 8–10m (4 lượt)',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Đường bóng đi ổn định ngang tầm bắt của đồng đội ≥ 3/4 lượt.',
        chuaDatStandard: 'Bóng đi quá ngắn, quá cao hoặc lệch xa mục tiêu ≥ 2/4 lượt.',
      },
      {
        id: 'g12_p25_r3',
        criterion: '3. Tổ chức phối hợp Chủ đề 2 & an toàn',
        weightLabel: '15%',
        datStandard: 'Quan sát rõ lộ trình đồng đội trước khi chuyền, thu hồi bóng nhanh.',
        chuaDatStandard: 'Chuyền khi bạn chưa quay mặt nhìn hoặc thiếu tập trung.',
      },
    ],
  },
  {
    period: 33,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 1 – Chủ đề 3 (Tiết 33 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 1 – CHỦ ĐỀ 3 (LỚP 12)',
    specIntro:
      'Đánh giá hoàn thành Bài 1 Chủ đề 3: Kĩ thuật xoay người 180° ném rổ (Turnaround Jump Shot / Pivot & Turnaround Shot).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Kĩ thuật xoay người 180° ném rổ (từ tư thế quay lưng về rổ)',
        learningOutcome: 'Nhận bóng quay lưng với rổ, chọn chân trụ đúng luật, xoay thân 180° dứt khoát hướng mặt về rổ rồi bật nhảy ném bóng một tay trên vai ở điểm cao nhất.',
        levelKnow: 'Nêu được cách giữ chân trụ không bị trượt khi xoay 180°.',
        levelUnderstand: 'Mở tầm mắt định vị bảng rổ ngay trong nửa sau của nhịp xoay.',
        levelApply: 'Thực hiện 4 lượt xoay người 180° ném rổ từ khu vực 3,5–4,5m đúng luật và vào rổ ≥ 2/4 quả.',
        methodTool: 'Kiểm tra thực hành theo hàng tại khu vực quanh hình thang.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 1 – CHỦ ĐỀ 3 (TIẾT 33 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Xoay đủ 180° giữ vững chân trụ (không chạy bước), bật nhảy thăng bằng ra bóng ở đỉnh cao và vào rổ ≥ 2/4 lượt. Xếp loại Chưa đạt (CĐ): Nhấc/lê chân trụ phạm luật chạy bước hoặc mất thăng bằng ngã ngang khi ném.',
    rubricRows: [
      {
        id: 'g12_p33_r1',
        criterion: '1. Xoay chân trụ 180° hợp lệ',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Xoay thân gọn trên nửa trước bàn chân trụ, mắt định hướng rổ nhanh, không nhấc hay lê chân trụ.',
        chuaDatStandard: 'Bước thừa phạm luật chạy bước hoặc xoay thiếu góc bị lệch thân.',
      },
      {
        id: 'g12_p33_r2',
        criterion: '2. Bật nhảy ném rổ & hiệu quả (4 lượt)',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Bật nhảy thẳng giữ thăng bằng, ném một tay trên vai vào rổ ≥ 2/4 lượt (Nữ ≥ 1 vào + 1 chạm vành chuẩn).',
        chuaDatStandard: 'Đổ người ngã ngang khi ném hoặc không đạt định mức trúng rổ.',
      },
      {
        id: 'g12_p33_r3',
        criterion: '3. Tự sửa lỗi & kỉ luật nhóm',
        weightLabel: '15%',
        datStandard: 'Chủ động điều chỉnh tốc độ xoay – thăng bằng và hỗ trợ nhặt bóng.',
        chuaDatStandard: 'Thiếu hợp tác hoặc mất tập trung.',
      },
    ],
  },
  {
    period: 34,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết kiểm tra cuối HKI (Tiết 34 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ CUỐI HỌC KỲ I (LỚP 12)',
    specIntro:
      'Kiểm tra tổng kết Học kỳ I Bóng rổ 12 (Thông tư 22/2021): Tổ hợp Chuyền bóng một tay trên cao & Xoay người 180° ném rổ.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Nội dung 1: Chuyền bóng một tay trên cao (cự li 8–10m)',
        learningOutcome: 'Chuyền chuẩn kĩ thuật một tay trên cao cho đồng đội khu vực cận rổ/cánh.',
        levelKnow: 'Đúng tư thế đặt bóng sau tai và bước chân truyền lực.',
        levelUnderstand: 'Kiểm soát lực chuyền vừa tầm bắt.',
        levelApply: 'Thực hiện chính xác ≥ 3/4 lượt theo cặp.',
        methodTool: 'Kiểm tra thực hành theo cặp.',
      },
      {
        stt: 2,
        contentArea: 'Nội dung 2: Xoay người 180° ném rổ (4 lượt)',
        learningOutcome: 'Nhận bóng quay lưng về rổ, xoay 180° đúng chân trụ rồi bật nhảy ném rổ chuẩn xác.',
        levelKnow: 'Không nhấc chân trụ khi xoay.',
        levelUnderstand: 'Phối hợp mắt tìm rổ trước khi nhả bóng.',
        levelApply: 'Đạt ≥ 2/4 quả vào rổ (Nữ ≥ 1 vào + 1 chạm vành chuẩn) không phạm luật.',
        methodTool: 'Chấm điểm cá nhân theo Rubric Đạt / Chưa đạt.',
      },
    ],
    rubricTitle: 'RUBRIC KIỂM TRA CUỐI HKI — XẾP LOẠI ĐẠT / CHƯA ĐẠT (TIẾT 34 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt tiêu chí cốt lõi ở cả 2 kĩ thuật (chuyền 1 tay trên cao ≥ 3/4 lượt chính xác; xoay 180° ném rổ hợp lệ không chạy bước và vào rổ ≥ 2/4 lượt). Xếp loại Chưa đạt (CĐ): Phạm luật chạy bước liên tục hoặc dưới chuẩn hiệu quả.',
    rubricRows: [
      {
        id: 'g12_p34_r1',
        criterion: '1. Chuyền bóng một tay trên cao',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Vung tay trên cao đúng kĩ thuật, đường bóng chính xác ≥ 3/4 lượt ở cự li 8–10m.',
        chuaDatStandard: 'Sai tư thế tay/chân hoặc chuyền hỏng ≥ 2/4 lượt.',
      },
      {
        id: 'g12_p34_r2',
        criterion: '2. Xoay người 180° ném rổ',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Xoay chân trụ đúng luật, nhảy ném thăng bằng và vào rổ ≥ 2/4 lượt (Nữ ≥ 1 vào + 1 chạm vành).',
        chuaDatStandard: 'Chạy bước khi xoay hoặc hiệu quả dưới mức tối thiểu.',
      },
      {
        id: 'g12_p34_r3',
        criterion: '3. Tác phong & an toàn thi đấu',
        weightLabel: '15%',
        datStandard: 'Trang phục chuẩn, khởi động kĩ và nghiêm túc theo hiệu lệnh.',
        chuaDatStandard: 'Thiếu chuẩn bị hoặc vi phạm nội quy.',
      },
    ],
  },
  {
    period: 41,
    milestoneKind: 'end_topic',
    milestoneLabel: 'Tiết cuối Bài 2 & Cuối Chủ đề 3 (Tiết 41 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 2 & CUỐI CHỦ ĐỀ 3 (LỚP 12)',
    specIntro:
      'Đánh giá hoàn thành Bài 2 (Kĩ thuật ném bóng khi đứng dưới rổ – thả rổ gần bảng/cạnh rổ bằng tay thuận & không thuận) và tổng kết Chủ đề 3 (15 tiết).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Kĩ thuật ném bóng khi đứng dưới rổ (Under-basket Shot)',
        learningOutcome: 'Đặt thân hơi nghiêng bảo vệ bóng bằng vai, bước/bật nhẹ đưa tay vươn cao miết bóng mềm mại chạm góc trên ô vuông bảng rổ vào rổ (cả 2 bên rổ).',
        levelKnow: 'Nêu được điểm ngắm trên ô vuông bảng rổ và cách dùng vai/thân che chắn bóng.',
        levelUnderstand: 'Điều chỉnh lực cổ tay êm (soft touch) để bóng không dội mạnh khỏi bảng.',
        levelApply: 'Thực hiện 6 lượt ném dưới rổ (3 lượt bên phải + 3 lượt bên trái) đạt ≥ 4/6 quả vào rổ.',
        methodTool: 'Kiểm tra thực hành tại 2 bên rổ.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI CHỦ ĐỀ 3 (TIẾT 41 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Vươn cao tay đặt bóng mềm mại vào ô vuông bảng rổ (hai bên rổ) và đạt ≥ 4/6 quả vào rổ. Xếp loại Chưa đạt (CĐ): Đẩy bóng mạnh lệch ô vuông, giữ bóng thấp bị chắn hoặc vào rổ < 4/6 lượt.',
    rubricRows: [
      {
        id: 'g12_p41_r1',
        criterion: '1. Tư thế che chắn & vươn tay cao',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Giữ bóng cao trên đầu – vai, dùng thân bảo vệ bóng hợp lệ trước khi bật nhẹ đưa bóng lên sát rổ.',
        chuaDatStandard: 'Hạ bóng thấp ngang bụng rồi hất từ dưới lên hoặc đứng sai góc bảng.',
      },
      {
        id: 'g12_p41_r2',
        criterion: '2. Kiểm soát lực mềm & độ chính xác 2 bên rổ (6 lượt)',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Thả bóng nhẹ chạm đúng ô vuông bảng rổ, vào rổ ≥ 4/6 quả (Nữ ≥ 3/6 quả).',
        chuaDatStandard: 'Lực quá mạnh dội xa rổ hoặc đạt dưới 4/6 (Nữ < 3/6).',
      },
      {
        id: 'g12_p41_r3',
        criterion: '3. Thực hiện bằng cả tay không thuận & hợp tác',
        weightLabel: '15%',
        datStandard: 'Tích cực thực hiện cả bên tay trái và phải, hỗ trợ nhặt bóng nhanh cho đồng đội.',
        chuaDatStandard: 'Né tránh bên tay không thuận hoặc thiếu hợp tác.',
      },
    ],
  },
  {
    period: 53,
    milestoneKind: 'end_lesson',
    milestoneLabel: 'Tiết cuối Bài 1 – Chủ đề 4 (Tiết 53 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 1 – CHỦ ĐỀ 4 (LỚP 12)',
    specIntro:
      'Đánh giá hoàn thành Bài 1 Chủ đề 4: Chiến thuật tấn công nhanh (bắt bật bảng → chuyền mở biên 1 tay trên cao → chạy 3 làn tốc độ cao dứt điểm trong 5–7 giây).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Chiến thuật tấn công nhanh 3 làn (3-lane Fast Break)',
        learningOutcome: 'Chuyển đổi ngay từ phòng thủ sang tấn công: bắt bóng bật bảng → chuyền mở biên (outlet pass) → chạy 3 làn rộng (giữa dẫn bóng, 2 cánh chạy dốc) và kết thúc dứt điểm gọn.',
        levelKnow: 'Nêu được 3 giai đoạn tấn công nhanh và nhiệm vụ của làn giữa – 2 làn biên.',
        levelUnderstand: 'Giữ khoảng cách rộng ở 2 làn biên để kéo giãn người phòng thủ lui về.',
        levelApply: 'Nhóm 3 người triển khai pha phản công nhanh toàn sân từ dưới rổ bên này sang dứt điểm bên kia trong ≤ 7 giây.',
        methodTool: 'Kiểm tra thực hành phản công nhanh 3 làn (có 1–2 hậu vệ lùi cản).',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI BÀI 1 – CHỦ ĐỀ 4 (TIẾT 53 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Chạy đúng 3 làn không chụm vào giữa, chuyền mở biên & chuyền kết thúc chuẩn xác, dứt điểm thành công trong ≤ 7–8 giây. Xếp loại Chưa đạt (CĐ): Chạy chồng chéo làn, chuyền hỏng làm chậm phản công hoặc phạm luật chạy bước.',
    rubricRows: [
      {
        id: 'g12_p53_r1',
        criterion: '1. Chuyền mở biên (Outlet) & phân chia 3 làn chạy',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Xoay nhanh chuyền mở biên chuẩn xác; 3 người giữ đúng làn giữa và 2 làn cánh rộng thoáng.',
        chuaDatStandard: 'Dẫn bóng chậm ở đáy sân hoặc cả nhóm chạy dồn vào giữa cản đường nhau.',
      },
      {
        id: 'g12_p53_r2',
        criterion: '2. Tốc độ phối hợp & kết thúc (≤ 7–8 giây)',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Phối hợp 2–3 đường chuyền tốc độ cao và thực hiện hai bước ném rổ / ném dưới rổ ghi điểm đúng luật.',
        chuaDatStandard: 'Làm rơi bóng, chạy bước khi dứt điểm hoặc chậm quá thời gian phản công.',
      },
      {
        id: 'g12_p53_r3',
        criterion: '3. Giao tiếp & tinh thần tốc độ tập thể',
        weightLabel: '15%',
        datStandard: 'Gọi bóng rõ ràng, bứt tốc đồng loạt ngay khi đồng đội kiểm soát bóng bật bảng.',
        chuaDatStandard: 'Chậm phản ứng chuyển trạng thái hoặc thiếu kết nối nhóm.',
      },
    ],
  },
  {
    period: 54,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết kiểm tra giữa kỳ II (Tiết 54 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ GIỮA HỌC KỲ II (LỚP 12)',
    specIntro:
      'Kiểm tra định kỳ giữa kỳ II (Thông tư 22/2021): Kĩ thuật ném bóng khi đứng dưới rổ & Chiến thuật tấn công nhanh 3 làn.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Nội dung 1: Ném bóng khi đứng dưới rổ (6 lượt 2 bên)',
        learningOutcome: 'Thực hiện chính xác kĩ thuật che chắn và đặt bóng nhẹ nhàng chạm ô vuông bảng rổ cả bên phải và bên trái.',
        levelKnow: 'Xác định đúng điểm tiếp xúc bảng rổ.',
        levelUnderstand: 'Kiểm soát lực cổ tay êm.',
        levelApply: 'Đạt ≥ 4/6 quả vào rổ (Nữ ≥ 3/6 quả).',
        methodTool: 'Kiểm tra thực hành cá nhân.',
      },
      {
        stt: 2,
        contentArea: 'Nội dung 2: Tổ hợp Chiến thuật tấn công nhanh nhóm 3 người',
        learningOutcome: 'Triển khai chuỗi phản công nhanh 3 làn toàn sân đạt tốc độ và độ chuẩn xác.',
        levelKnow: 'Đúng vị trí làn chạy và hướng chuyền.',
        levelUnderstand: 'Đọc vị trí hậu vệ để chọn chuyền hoặc dứt điểm.',
        levelApply: 'Hoàn thành ≥ 2/3 lượt phản công dứt điểm hợp lệ trong ≤ 8 giây.',
        methodTool: 'Kiểm tra thực hành nhóm 3 người bằng Rubric Đạt / Chưa đạt.',
      },
    ],
    rubricTitle: 'RUBRIC KIỂM TRA GIỮA KỲ II — XẾP LOẠI ĐẠT / CHƯA ĐẠT (TIẾT 54 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt chỉ tiêu ném dưới rổ (tiêu chí 1) và hoàn thành đúng vai trò trong pha tấn công nhanh 3 làn (tiêu chí 2). Xếp loại Chưa đạt (CĐ): Dưới định mức ném dưới rổ hoặc phối hợp tấn công nhanh sai làn/phạm luật.',
    rubricRows: [
      {
        id: 'g12_p54_r1',
        criterion: '1. Kĩ thuật & hiệu quả ném bóng đứng dưới rổ',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Vươn tay cao thả bóng mềm mại hai bên rổ, vào ≥ 4/6 lượt (Nữ ≥ 3/6 lượt).',
        chuaDatStandard: 'Sai điểm ngắm, đẩy bóng cứng hoặc hiệu quả dưới định mức.',
      },
      {
        id: 'g12_p54_r2',
        criterion: '2. Chiến thuật tấn công nhanh 3 người',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Giữ đúng 3 làn chạy rộng, chuyền chuẩn nhịp và dứt điểm hợp lệ trong ≤ 8 giây (≥ 2/3 lượt).',
        chuaDatStandard: 'Chạy dồn vào giữa, chuyền hỏng liên tiếp hoặc phạm luật chạy bước.',
      },
      {
        id: 'g12_p54_r3',
        criterion: '3. Kỉ luật & an toàn kiểm tra',
        weightLabel: '15%',
        datStandard: 'Tác phong nghiêm túc, phối hợp nhiệt tình và đảm bảo an toàn va chạm.',
        chuaDatStandard: 'Thiếu nghiêm túc hoặc không hợp tác.',
      },
    ],
  },
  {
    period: 68,
    milestoneKind: 'end_topic',
    milestoneLabel: 'Tiết cuối Bài 2 & Cuối Chủ đề 4 (Tiết 68 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ ĐÁNH GIÁ CUỐI BÀI 2 & CUỐI CHỦ ĐỀ 4 (LỚP 12)',
    specIntro:
      'Đánh giá hoàn thành Bài 2 (Chiến thuật phòng thủ kèm người 1–1 nửa sân) và tổng kết toàn Chủ đề 4: Chiến thuật thi đấu (26 tiết).',
    specRows: [
      {
        stt: 1,
        contentArea: 'Chiến thuật phòng thủ kèm người 1–1 nửa sân (Man-to-Man)',
        learningOutcome: 'Áp sát người có bóng đúng tư thế ngăn cản đường đột phá/ném rổ; giữ nguyên tắc tam giác quan sát (bóng – người mình kèm – rổ) khi kèm người không bóng; chủ động bọc lót và box-out khi đối phương ném.',
        levelKnow: 'Nêu được nguyên tắc tam giác quan sát và vị trí đứng khi kèm người có bóng vs không bóng.',
        levelUnderstand: 'Biết chọn góc ép người có bóng ra biên/tay không thuận và lùi về vị trí "deny/help" hợp lí.',
        levelApply: 'Thi đấu 3×3 nửa sân kèm chặt 1–1 đối thủ được phân công, không để vượt qua dễ dàng và luôn xoay box-out sau cú ném.',
        methodTool: 'Quan sát đấu tập 3×3 nửa sân & Bảng kiểm kĩ chiến thuật.',
      },
    ],
    rubricTitle: 'RUBRIC ĐÁNH GIÁ XẾP LOẠI CUỐI CHỦ ĐỀ 4 (TIẾT 68 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Áp dụng đúng nguyên tắc kèm người có bóng – tam giác quan sát khi kèm người không bóng – box-out tranh bóng bật bảng và không phạm lỗi thô bạo. Xếp loại Chưa đạt (CĐ): Mất dấu người kèm do chỉ nhìn bóng, không trượt ngang hoặc phạm lỗi đẩy/ngáng chân.',
    rubricRows: [
      {
        id: 'g12_p68_r1',
        criterion: '1. Kèm người có bóng & trượt ngang phòng thủ',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Hạ trọng tâm giữ khoảng cách 1 cánh tay, trượt ngang theo nhịp người tấn công không bắt chéo chân.',
        chuaDatStandard: 'Đứng thẳng để đối thủ qua người dễ dàng hoặc dùng tay ôm giữ phạm lỗi.',
      },
      {
        id: 'g12_p68_r2',
        criterion: '2. Tam giác quan sát (kèm không bóng) & Box-out',
        weightLabel: '45% (Cốt lõi)',
        isCore: true,
        datStandard: 'Luôn thấy cả bóng lẫn người mình kèm, sẵn sàng bọc lót khi đồng đội bị qua và box-out ngay khi có cú ném.',
        chuaDatStandard: 'Quay lưng lại với bóng hoặc mất dấu người kèm cắt rổ.',
      },
      {
        id: 'g12_p68_r3',
        criterion: '3. Giao tiếp phòng thủ & hoán đổi (Switch)',
        weightLabel: '15%',
        datStandard: 'Tích cực hô báo yểm trợ/hoán đổi người kèm với đồng đội.',
        chuaDatStandard: 'Im lặng dẫn đến hở người trống sau pha yểm trợ.',
      },
    ],
  },
  {
    period: 69,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết Ôn tập kiểm tra cuối HKII (Tiết 69 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ ÔN TẬP & ĐÁNH GIÁ THỬ CUỐI HỌC KỲ II (LỚP 12)',
    specIntro:
      'Tổng ôn toàn diện Phòng thủ kèm người 1–1 nửa sân, chuyển đổi Tấn công nhanh 3×3 và áp dụng Luật Bóng rổ 3×3 FIBA 2021 chuẩn bị kiểm tra Tiết 70.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Hệ thống chiến thuật 3×3 & Trọng tài học sinh',
        learningOutcome: 'Vận dụng tổng hợp tất cả kĩ – chiến thuật Bóng rổ 12 vào trận đấu thử 3×3 chuẩn luật FIBA 2021.',
        levelKnow: 'Nắm quy chế đấu kiểm tra Tiết 70 (đồng hồ 12s, xóa bóng, tính điểm 1–2).',
        levelUnderstand: 'Tự nhận diện và khắc phục lỗi phòng thủ 1–1 hoặc quên xóa bóng.',
        levelApply: 'Thi đấu thử 3×3 tích cực và thực hành làm trọng tài/thư kí ghi điểm chuẩn xác.',
        methodTool: 'Đấu tập thử & Bảng kiểm tự đánh giá trước kì thi.',
      },
    ],
    rubricTitle: 'RUBRIC RÀ SOÁT ÔN TẬP CUỐI HKII (TIẾT 69 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Tham gia đấu thử đúng chiến thuật 1–1, chuyển trạng thái nhanh và nắm chắc luật 3×3. Xếp loại Chưa đạt (CĐ): Còn sai luật 3×3 cơ bản hoặc mất vị trí phòng thủ cần chỉnh sửa ngay.',
    rubricRows: [
      {
        id: 'g12_p69_r1',
        criterion: '1. Chuẩn bị kĩ – chiến thuật 3×3 (1–1 & Tấn công nhanh)',
        weightLabel: '50% (Cốt lõi)',
        isCore: true,
        datStandard: 'Kèm người đúng tam giác quan sát, xóa bóng chuẩn xác và phản công nhanh kịp thời.',
        chuaDatStandard: 'Quên xóa bóng, bỏ người kèm hoặc đứng thụ động.',
      },
      {
        id: 'g12_p69_r2',
        criterion: '2. Điều hành trọng tài 3×3 & tinh thần ôn tập',
        weightLabel: '50%',
        datStandard: 'Hỗ trợ đồng đội ghi điểm/bắt lỗi 12s chính xác và ôn tập nghiêm túc.',
        chuaDatStandard: 'Thiếu hợp tác hoặc không nắm vai trò thư kí/trọng tài.',
      },
    ],
  },
  {
    period: 70,
    milestoneKind: 'exam',
    milestoneLabel: 'Tiết kiểm tra cuối HKII (Tiết 70 · Lớp 12)',
    specTitle: 'BẢNG ĐẶC TẢ KIỂM TRA ĐÁNH GIÁ CUỐI HỌC KỲ II (LỚP 12)',
    specIntro:
      'Kiểm tra tổng kết cuối năm môn GDTC 12 – Bóng rổ (Thông tư 22/2021): Đấu tập 3×3 nửa sân (5–7 phút) đánh giá Phòng thủ kèm người 1–1, chuyển đổi tấn công nhanh và vận dụng Luật 3×3 FIBA 2021.',
    specRows: [
      {
        stt: 1,
        contentArea: 'Đấu tập 3×3 nửa sân: Phòng thủ 1–1 & Chuyển đổi tấn công nhanh',
        learningOutcome: 'Thực hiện chuẩn xác phòng thủ kèm người 1–1 (tam giác quan sát, box-out), xóa bóng hợp lệ qua vạch 2 điểm và phối hợp tấn công nhanh/V-cut ghi điểm.',
        levelKnow: 'Nắm vững vai trò từng thành viên trong đội 3×3 và luật 12 giây.',
        levelUnderstand: 'Chuyển đổi linh hoạt từ phòng thủ sang tấn công ngay sau khi bắt bóng bật bảng/xóa bóng.',
        levelApply: 'Thi đấu hiệu quả suốt lượt trận 5–7 phút: kèm chặt 1–1 ít bị vượt qua, tham gia phối hợp tấn công và vận dụng ít nhất 2 kĩ thuật lớp 12.',
        methodTool: 'Chấm thực hành thi đấu 3×3 nửa sân theo Rubric Thông tư 22/2021.',
      },
      {
        stt: 2,
        contentArea: 'Vận dụng Luật Bóng rổ 3×3 FIBA 2021 & Trọng tài học sinh',
        learningOutcome: 'Thực hiện đúng kí hiệu trọng tài (1 điểm, 2 điểm, lỗi đồng đội 7/10, đồng hồ 12s) khi đóng vai trọng tài hoặc giải thích nhanh tình huống.',
        levelKnow: 'Nêu đúng mốc tính điểm 1–2 và lỗi đồng đội 7/10.',
        levelUnderstand: 'Xử lí chuẩn xác tình huống check-ball và phát bóng qua vạch 2 điểm.',
        levelApply: 'Hoàn thành nhiệm vụ điều hành/thi đấu trung thực, đúng luật trong suốt tiết kiểm tra.',
        methodTool: 'Vấn đáp ngắn / Quan sát thực hành trọng tài & Rubric Đạt / Chưa đạt.',
      },
    ],
    rubricTitle: 'RUBRIC KIỂM TRA CUỐI HKII — XẾP LOẠI ĐẠT / CHƯA ĐẠT (TIẾT 70 · LỚP 12)',
    passRule:
      'Xếp loại Đạt (Đ): Đạt cả 2 tiêu chí thực hành cốt lõi (kèm 1–1 đúng tam giác quan sát + box-out; chuyển đổi tấn công và xóa bóng đúng luật 3×3) và trả lời/thực hành đúng quy định Luật 3×3. Xếp loại Chưa đạt (CĐ): Không kèm người, bỏ vị trí liên tục, vi phạm luật 3×3 nặng hoặc thiếu tinh thần thi đấu.',
    rubricRows: [
      {
        id: 'g12_p70_r1',
        criterion: '1. Phòng thủ kèm người 1–1 nửa sân & Box-out',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Giữ đúng tam giác quan sát, trượt ngang kèm người có bóng vững vàng và chủ động chắn người bắt bóng bật bảng.',
        chuaDatStandard: 'Thường xuyên mất dấu người kèm, đứng thẳng hoặc phạm lỗi va chạm liên tiếp.',
      },
      {
        id: 'g12_p70_r2',
        criterion: '2. Chuyển đổi tấn công & vận dụng kĩ thuật Bóng rổ 12',
        weightLabel: '40% (Cốt lõi)',
        isCore: true,
        datStandard: 'Xóa bóng hợp lệ qua vạch 2 điểm, biết di chuyển chữ V / chuyền 1 tay / dứt điểm dưới rổ hiệu quả.',
        chuaDatStandard: 'Quên xóa bóng phạm luật, đứng yên thụ động hoặc mất bóng liên tục.',
      },
      {
        id: 'g12_p70_r3',
        criterion: '3. Thực hành Luật 3×3 FIBA 2021 & tinh thần fair-play',
        weightLabel: '20%',
        datStandard: 'Nắm đúng tính điểm 1–2, đồng hồ 12s, lỗi đồng đội 7/10; điều hành và thi đấu trung thực, an toàn.',
        chuaDatStandard: 'Không nắm luật 3×3 cơ bản hoặc phản ứng thiếu chuẩn mực trên sân.',
      },
    ],
  },
];

const PACKAGE_INDEX = new Map<string, LessonAssessmentPackage>([
  ...GRADE_10_SEEDS.map((s) => [`10:${s.period}`, buildPackage('10', s)] as const),
  ...GRADE_11_SEEDS.map((s) => [`11:${s.period}`, buildPackage('11', s)] as const),
  ...GRADE_12_SEEDS.map((s) => [`12:${s.period}`, buildPackage('12', s)] as const),
]);

/**
 * Tra cứu Bảng đặc tả & Rubric xếp loại Đạt / Chưa đạt cho:
 * - Các tiết kiểm tra (GHK I, CHK I, GHK II, Ôn tập HK II, CHK II)
 * - Các tiết cuối bài học
 * - Các tiết cuối chủ đề
 * Hỗ trợ đầy đủ Khối 10, Khối 11 và Khối 12 (Bóng rổ KNTT).
 */
export function getLessonAssessmentPackage(
  planOrGrade: Pick<LessonPlan, 'gradeLevel' | 'subjectName' | 'ppctPeriod'> | '10' | '11' | '12',
  periodOverride?: number
): LessonAssessmentPackage | null {
  let grade: '10' | '11' | '12';
  let period: number | undefined;

  if (typeof planOrGrade === 'string') {
    grade = planOrGrade;
    period = periodOverride;
  } else {
    grade = resolveGradeFromPlan(planOrGrade);
    period = periodOverride ?? planOrGrade.ppctPeriod;
  }

  if (!period || period < 1 || period > 70) {
    return null;
  }
  return PACKAGE_INDEX.get(`${grade}:${period}`) || null;
}

export function getMilestoneTagLabel(kind: LessonMilestoneKind): string {
  if (kind === 'exam') return 'Tiết kiểm tra';
  if (kind === 'end_topic') return 'Cuối chủ đề';
  return 'Cuối bài';
}

/**
 * Bổ sung thông tin Bảng đặc tả & Rubric xếp loại Đạt / Chưa đạt vào KHBD
 * cho các tiết kiểm tra, tiết cuối bài và tiết cuối chủ đề mà không làm thay đổi cấu trúc khóa Firestore.
 */
export function enrichPlanWithMilestoneAssessment(plan: LessonPlan): LessonPlan {
  const pkg = getLessonAssessmentPackage(plan);
  if (!pkg) return plan;

  const equipLine = `- ${pkg.specTitle} & ${pkg.rubricTitle} (xếp loại Đạt / Chưa đạt theo Thông tư 22/2021/TT-BGDĐT).`;
  const equipTeacher = plan.equipTeacher.includes('Bảng đặc tả') || plan.equipTeacher.includes('BẢNG ĐẶC TẢ')
    ? plan.equipTeacher
    : `${plan.equipTeacher}\n${equipLine}`;

  const activities = plan.activities.map((act, idx) => {
    if (idx === 2) {
      const marker = 'Bảng đặc tả';
      const evalLine =
        pkg.milestoneKind === 'exam'
          ? '- Đối chiếu kết quả thực hành với Bảng đặc tả & Rubric xếp loại (Đạt / Chưa đạt) đính kèm ở Phụ lục cuối giáo án.'
          : `- Kiểm tra, đánh giá ngắn cuối ${pkg.milestoneKind === 'end_topic' ? 'chủ đề' : 'bài học'} theo Bảng đặc tả & Rubric xếp loại (Đạt / Chưa đạt) đính kèm.`;
      const nextContent = act.content.includes(marker)
        ? act.content
        : `${act.content}\n${evalLine}`;
      const nextStep4 = act.step4.includes(marker)
        ? act.step4
        : `${act.step4}\n- GV công bố nhận xét sơ bộ và xếp loại Đạt / Chưa đạt theo Rubric chuẩn đính kèm cho HS cần lưu ý.`;
      return {
        ...act,
        content: nextContent,
        step4: nextStep4,
      };
    }
    if (idx === 3) {
      const marker = 'Rubric';
      const nextProduct = act.product.includes(marker)
        ? act.product
        : `${act.product}\n- Phiếu ghi nhận kết quả đánh giá xếp loại Đạt / Chưa đạt theo Bảng đặc tả & Rubric (${pkg.milestoneLabel}).`;
      return {
        ...act,
        product: nextProduct,
      };
    }
    return act;
  });

  return {
    ...plan,
    equipTeacher,
    activities,
  };
}

