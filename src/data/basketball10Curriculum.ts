import type {
  EducationLevel,
  EvaluationRubric,
  LayoutStyle,
  LessonPlan,
  OutlineTopic,
  PPCTPeriod,
  THPTGradeTrack,
  TechniqueGuide,
} from '../types.ts';

export const EDUCATION_LEVEL_OPTIONS: {
  id: EducationLevel;
  label: string;
  docStandard: string;
  defaultGrade: string;
  defaultMinutes: number;
}[] = [
  {
    id: 'thpt',
    label: 'THPT (Khối 10 – 11 – 12 · CV 5512)',
    docStandard: 'Công văn 5512/BGDĐT-GDTrH · 45 phút/tiết',
    defaultGrade: '10',
    defaultMinutes: 45,
  },
  {
    id: 'tuy_chinh',
    label: 'THPT — Mở rộng / Tự chọn khác',
    docStandard: 'Công văn 5512/BGDĐT-GDTrH · 45 phút/tiết',
    defaultGrade: '10',
    defaultMinutes: 45,
  },
];

export const SUBJECT_PRESETS: {
  name: string;
  department: string;
  specificCompTemplate: string;
  equipTeacherDefault: string;
  equipStudentDefault: string;
}[] = [
  {
    name: 'Giáo dục thể chất (Bóng rổ 10)',
    department: 'TỔ: VẬT LÍ - GDTC',
    specificCompTemplate:
      '- Năng lực chăm sóc sức khỏe: Biết khởi động đúng kĩ thuật các khớp, điều chỉnh lượng vận động phù hợp và đảm bảo an toàn sân tập.\n- Năng lực vận động cơ bản: Thực hiện đúng biên độ, nhịp điệu kĩ thuật động tác Bóng rổ 10 theo yêu cầu cần đạt.\n- Năng lực hoạt động thể dục thể thao: Phối hợp đồng đội trong bài tập nhóm, trò chơi bổ trợ và thi đấu tập.',
    equipTeacherDefault:
      '- Giáo án chuẩn 5512, còi, đồng hồ bấm giờ, 15–20 quả bóng rổ (cỡ 6 nữ, cỡ 7 nam), cọc hình nón, sân bóng rổ 28m × 15m.\n- Tranh kĩ thuật SGK GDTC 10 (KNTT) và thiết bị trình chiếu/máy tính bảng minh họa video động tác.',
    equipStudentDefault:
      '- Trang phục thể thao thoáng mát, giày thể thao bám sân tốt.\n- Tinh thần chủ động, hợp tác cùng bạn tập trong các nhóm 5–6 người.',
  },
  {
    name: 'Giáo dục thể chất (Bóng rổ 11)',
    department: 'TỔ: VẬT LÍ - GDTC',
    specificCompTemplate:
      '- Năng lực chăm sóc sức khỏe: Chủ động phòng tránh chấn thương khớp cổ chân, đầu gối và điều chỉnh lượng vận động khi tập luyện cường độ cao.\n- Năng lực vận động cơ bản: Thực hiện thuần thục dẫn bóng biến hướng tốc độ, chuyền bóng một tay trên vai và lên rổ bước rộng.\n- Năng lực hoạt động thể dục thể thao: Phối hợp chiến thuật tấn công – phòng thủ nhóm 2–3 người và thi đấu 3×3 đúng luật FIBA.',
    equipTeacherDefault:
      '- Giáo án chuẩn 5512 THPT, còi, đồng hồ bấm giờ, 15–20 quả bóng rổ (cỡ 6 nữ, cỡ 7 nam), cọc nấm chiến thuật, áo pitch phân đội, sân bóng rổ 28m × 15m.',
    equipStudentDefault:
      '- Trang phục thể thao đúng quy định, giày bóng rổ/thể thao bám sân tốt.\n- Tích cực phối hợp nhóm 3–5 người trong các bài tập chiến thuật.',
  },
  {
    name: 'Giáo dục thể chất (Bóng rổ 12)',
    department: 'TỔ: VẬT LÍ - GDTC',
    specificCompTemplate:
      '- Năng lực chăm sóc sức khỏe: Tự xây dựng kế hoạch rèn luyện thể lực hằng ngày và kiểm soát nhịp tim, phục hồi sau vận động.\n- Năng lực vận động cơ bản: Thực hiện hiệu quả kĩ thuật đột phá qua người, ném rổ bật nhảy và chuyển đổi trạng thái công – thủ.\n- Năng lực hoạt động thể dục thể thao: Tổ chức đội hình thi đấu 5×5 (phòng thủ kèm người, khu vực 2-3) và tham gia làm trọng tài học sinh.',
    equipTeacherDefault:
      '- Giáo án chuẩn 5512 THPT, còi, đồng hồ thi đấu & 24 giây, 15–20 quả bóng rổ (cỡ 6 nữ, cỡ 7 nam), áo pitch 2 màu, bảng chiến thuật, sân bóng rổ 28m × 15m.',
    equipStudentDefault:
      '- Trang phục thể thao gọn gàng, giày thể thao bám sân.\n- Ý thức kỉ luật chiến thuật, hợp tác đồng đội và tôn trọng điều hành trọng tài.',
  },
  {
    name: 'Giáo dục thể chất (Thể thao tự chọn THPT)',
    department: 'TỔ: VẬT LÍ - GDTC',
    specificCompTemplate:
      '- Năng lực chăm sóc sức khỏe và vệ sinh tập luyện thể dục thể thao học đường.\n- Năng lực vận động cơ bản và phát triển các tố chất sức nhanh, sức mạnh, sức bền, khéo léo.\n- Năng lực hợp tác trong trò chơi vận động, luyện tập theo nhóm và thi đấu thể thao tự chọn THPT.',
    equipTeacherDefault:
      '- Kế hoạch bài dạy chuẩn CV 5512, còi, đồng hồ bấm giờ, sân bãi và dụng cụ chuyên môn theo phân môn thể thao tự chọn THPT.',
    equipStudentDefault:
      '- Trang phục thể thao đúng quy định, giày tập luyện phù hợp và nước uống cá nhân.',
  },
];

export function resolveThptGrade(
  gradeLevel?: string,
  subjectName?: string
): '10' | '11' | '12' {
  const g = (gradeLevel || '').trim();
  if (/(?:^|\D)11(?:\D|$)/.test(g)) return '11';
  if (/(?:^|\D)12(?:\D|$)/.test(g)) return '12';
  if (/(?:^|\D)10(?:\D|$)/.test(g)) return '10';
  const s = (subjectName || '').toLowerCase();
  if (s.includes('11')) return '11';
  if (s.includes('12')) return '12';
  return '10';
}

export const THPT_GRADE_TRACKS: THPTGradeTrack[] = [
  {
    grade: '10',
    label: 'Khối 10 — Bóng rổ 10 (Đủ 70 tiết PPCT)',
    status: 'active',
    statusLabel: 'Đang triển khai đầy đủ (70 tiết / 35 tuần)',
    subjectName: 'Giáo dục thể chất (Bóng rổ 10)',
    summary:
      'Trọng tâm hiện tại: Đầy đủ Đề cương tổng thể & PPCT 70 tiết (KNTT), 8 tiết lồng ghép kiến thức chung & luật FIBA 2018, 6 mô phỏng kĩ thuật và rubric Thông tư 22/2021.',
    suggestedTopics: [],
  },
  {
    grade: '11',
    label: 'Khối 11 — Bóng rổ 11 (Hướng tới mở rộng)',
    status: 'upcoming',
    statusLabel: 'Khung CV 5512 THPT · Đang mở rộng PPCT',
    subjectName: 'Giáo dục thể chất (Bóng rổ 11)',
    summary:
      'Lộ trình mở rộng Khối 11: Dẫn bóng biến hướng tốc độ, chuyền bóng một tay trên vai, lên rổ bước rộng, phối hợp chiến thuật 2–3 người và đấu tập 3×3.',
    suggestedTopics: [
      {
        id: 'br11_t1',
        title: 'Kiến thức chung: Tự tập luyện TDTT và phòng tránh chấn thương trong tập luyện Bóng rổ',
        periodsHint: 'Lồng ghép đầu HK I (Khối 11)',
        objectives:
          'Nhận biết nguyên nhân, cách phòng tránh chấn thương thường gặp (bong gân cổ chân, căng cơ, chấn thương ngón tay) và nguyên tắc khởi động – hồi tĩnh khi tập Bóng rổ.',
        warmupGame: 'Tiếp sức dẫn bóng đổi hướng quanh 4 cọc nón cự li 16m',
        drills: [
          'Thảo luận nhận diện nguy cơ chấn thương khi tiếp đất và cách băng/hỗ trợ an toàn',
          'Thực hành bài tập khởi động chuyên biệt khớp cổ chân, gối, vai và các ngón tay với bóng',
        ],
        supplementaryGame: 'Vượt chướng ngại vật tiếp sức an toàn',
        applicationQuestions: [
          'Cần xử trí ban đầu theo nguyên tắc R.I.C.E như thế nào khi bị lật cổ chân trên sân bóng rổ?',
          'Vì sao phải thả lỏng hồi tĩnh sau buổi tập cường độ cao?',
        ],
      },
      {
        id: 'br11_t2',
        title: 'Kĩ thuật dẫn bóng biến hướng tốc độ và chuyền bóng một tay trên vai',
        periodsHint: 'Chủ đề 2 – Bóng rổ 11 (Khung CV 5512)',
        objectives:
          'Thực hiện đúng động tác hạ thấp trọng tâm đổi hướng dẫn bóng qua trước mặt/nghiêng người và kĩ thuật chuyền bóng một tay trên vai cự li trung bình – xa.',
        warmupGame: 'Dẫn bóng 2 nhịp chạm rổ tiếp sức',
        drills: [
          'Bài tập 1: Dẫn bóng đổi hướng qua 5 cọc dích dắc bằng hai tay luân phiên',
          'Bài tập 2: Chuyền bóng một tay trên vai theo cặp cự li 6m – 8m và di chuyển bắt bóng',
        ],
        supplementaryGame: 'Chuyền nhanh – phản công tiếp sức toàn sân',
        applicationQuestions: [
          'Chuyền bóng một tay trên vai thường dùng trong tình huống chiến thuật nào trên sân?',
        ],
      },
      {
        id: 'br11_t3',
        title: 'Kĩ thuật lên rổ bước rộng và bật nhảy ném rổ cự li trung bình',
        periodsHint: 'Chủ đề 3 – Bóng rổ 11 (Khung CV 5512)',
        objectives:
          'Thực hiện nhịp bước rộng vượt qua hậu vệ kết hợp động tác tay đặt bóng mềm mại vào bảng rổ và bật nhảy ném rổ thăng bằng trên không.',
        warmupGame: 'Ném rổ luân phiên theo hai cánh',
        drills: [
          'Bài tập 1: Dẫn bóng biên phải/trái thực hiện bước rộng lên rổ một tay',
          'Bài tập 2: Nhận bóng từ đồng đội tại khu vực ném phạt bật nhảy ném rổ',
        ],
        supplementaryGame: 'Thi đấu nhóm nhỏ 3×3 tính điểm khu vực 2 điểm',
        applicationQuestions: [
          'Khi bật nhảy ném rổ cần giữ thăng bằng thân người và điểm rơi hai chân như thế nào?',
        ],
      },
      {
        id: 'br11_t4',
        title: 'Phối hợp chiến thuật nhóm 2–3 người (Yểm hộ – Cắt rổ) & Thi đấu 3×3',
        periodsHint: 'Chủ đề 4 – Bóng rổ 11 (Khung CV 5512)',
        objectives:
          'Hiểu và vận dụng phối hợp chuyền – cắt rổ (Give & Go), yểm hộ (Pick & Roll) cơ bản trong đấu tập 3×3 đúng luật FIBA.',
        warmupGame: 'Chuyền bóng 5 chạm không để đối phương cắt bóng',
        drills: [
          'Bài tập 1: Phối hợp 2 người chuyền – chạy cắt vào khu vực giới hạn nhận bóng lên rổ',
          'Bài tập 2: Đấu tập 3×3 nửa sân áp dụng luật 12 giây (3×3 FIBA)',
        ],
        supplementaryGame: 'Giải đấu mini 3×3 giữa các tổ (luân phiên trọng tài học sinh)',
        applicationQuestions: [
          'Sự khác nhau cơ bản giữa luật thi đấu Bóng rổ 3×3 và 5×5 về thời gian tấn công và cách tính điểm là gì?',
        ],
      },
    ],
  },
  {
    grade: '12',
    label: 'Khối 12 — Bóng rổ 12 (Hướng tới mở rộng)',
    status: 'upcoming',
    statusLabel: 'Khung CV 5512 THPT · Đang mở rộng PPCT',
    subjectName: 'Giáo dục thể chất (Bóng rổ 12)',
    summary:
      'Lộ trình mở rộng Khối 12: Đột phá qua người, ném rổ bật nhảy tốc độ, chiến thuật phòng thủ kèm người & khu vực 2-3, tổ chức thi đấu 5×5 và trọng tài.',
    suggestedTopics: [
      {
        id: 'br12_t1',
        title: 'Kiến thức chung: Xây dựng kế hoạch tự rèn luyện thể lực & Phát triển sức bền cho học sinh lớp 12',
        periodsHint: 'Lồng ghép đầu HK I (Khối 12)',
        objectives:
          'Biết cách tự lập kế hoạch rèn luyện thể lực cá nhân phù hợp lịch ôn tập lớp 12, kết hợp theo dõi nhịp tim vận động và phục hồi.',
        warmupGame: 'Di chuyển con thoi kết hợp chuyền bóng nhanh 4 góc',
        drills: [
          'Hướng dẫn lập lịch tự tập 3 buổi/tuần và đo tần số mạch trước – sau vận động',
          'Thực hành tổ hợp bài tập phát triển sức bền tốc độ trên sân bóng rổ',
        ],
        supplementaryGame: 'Đua tiếp sức chuyển đổi công – thủ nửa sân',
        applicationQuestions: [
          'Cách xác định vùng nhịp tim tập luyện hợp lí (60–80% nhịp tim tối đa) cho học sinh THPT?',
        ],
      },
      {
        id: 'br12_t2',
        title: 'Kĩ thuật động tác giả, đột phá qua người và ném rổ bật nhảy',
        periodsHint: 'Chủ đề 2 – Bóng rổ 12 (Khung CV 5512)',
        objectives:
          'Thực hiện linh hoạt động tác giả chân trụ/vai để tạo khoảng trống đột phá qua người kèm theo bật nhảy ném rổ hoặc kiến tạo cho đồng đội.',
        warmupGame: '1 đấu 1 kiểm soát bóng trong vòng tròn trung tâm',
        drills: [
          'Bài tập 1: Nhận bóng tư thế ba mối đe dọa (triple threat) – giả ném – đột phá 2 nhịp',
          'Bài tập 2: Đột phá qua cọc/người kèm thụ động kết hợp dừng 2 nhịp bật nhảy ném rổ',
        ],
        supplementaryGame: 'Thi đấu 2×2 giới hạn tối đa 3 nhịp dẫn bóng',
        applicationQuestions: [
          'Khi thực hiện động tác giả từ tư thế ba mối đe dọa, cần chú ý gì để không phạm luật chạy bước (Điều 25)?',
        ],
      },
      {
        id: 'br12_t3',
        title: 'Chiến thuật phòng thủ kèm người và phòng thủ khu vực 2-3',
        periodsHint: 'Chủ đề 3 – Bóng rổ 12 (Khung CV 5512)',
        objectives:
          'Nắm vị trí, trách nhiệm từng tuyến trong sơ đồ phòng thủ khu vực 2-3 và biết bọc lót, tranh bóng bật bảng (rebound) hiệu quả.',
        warmupGame: 'Trượt ngang phòng thủ theo tín hiệu đổi hướng của nhóm trưởng',
        drills: [
          'Bài tập 1: Di chuyển đội hình phòng thủ khu vực 2-3 theo hướng luân chuyển bóng',
          'Bài tập 2: Phối hợp 5 đánh 5 nửa sân luyện chuyển đổi từ kèm người sang khu vực 2-3',
        ],
        supplementaryGame: 'Thử thách giữ sạch rổ trong 2 phút tấn công liên tiếp',
        applicationQuestions: [
          'Ưu điểm và hạn chế của phòng thủ khu vực 2-3 so với phòng thủ kèm người 1-1 là gì?',
        ],
      },
      {
        id: 'br12_t4',
        title: 'Tổ chức thi đấu 5×5 và Thực hành công tác trọng tài Bóng rổ',
        periodsHint: 'Chủ đề 4 – Bóng rổ 12 (Khung CV 5512)',
        objectives:
          'Vận dụng tổng hợp kĩ – chiến thuật trong thi đấu đội hình 5×5; thực hiện đúng kí hiệu trọng tài cơ bản (lỗi cá nhân, chạy bước, dẫn bóng hai lần, tính điểm).',
        warmupGame: 'Khởi động đội hình và thực hành kí hiệu trọng tài đồng loạt',
        drills: [
          'Thực hành làm trọng tài chính, trọng tài biên và thư kí bảng điểm theo nhóm luân phiên',
          'Thi đấu tập 5×5 (2 hiệp × 8 phút) áp dụng đầy đủ luật FIBA 2018',
        ],
        supplementaryGame: 'Giao hữu giữa các nhóm lớp theo thể thức vòng tròn',
        applicationQuestions: [
          'Thực hiện kí hiệu tay của trọng tài khi thổi lỗi chạy bước, lỗi dẫn bóng hai lần và tính 3 điểm?',
        ],
      },
    ],
  },
];

// ĐỀ CƯƠNG TỔNG THỂ MÔN GIÁO DỤC THỂ CHẤT 10 – BÓNG RỔ (KNTT - Tổng cộng: 70 tiết)
// Lưu ý: Việc dạy học kiến thức phần chung và chủ đề 1 sẽ được lồng ghép vào các buổi học thực hành.
export const CURRICULUM_OUTLINE: OutlineTopic[] = [
  {
    id: 'part1_chung',
    partLabel: 'Phần một. KIẾN THỨC CHUNG',
    title: 'Chủ đề: Sử dụng các yếu tố tự nhiên và dinh dưỡng để rèn luyện sức khỏe và phát triển thể chất',
    allocatedPeriodsLabel: 'Lồng ghép thực hành',
    lessons: [
      {
        id: 'p1_c1',
        title: 'Chủ đề: Sử dụng các yếu tố tự nhiên và dinh dưỡng để rèn luyện sức khỏe và phát triển thể chất',
        allocatedPeriodsLabel: 'Lồng ghép thực hành',
        ppctPeriods: [1, 2],
        note: 'Lồng ghép vào Tiết 1, 2 PPCT cùng Kĩ thuật di chuyển',
      },
    ],
  },
  {
    id: 'part2_cd1',
    partLabel: 'Phần hai. THỂ THAO TỰ CHỌN – BÓNG RỔ',
    title: 'Chủ đề 1: Sơ lược lịch sử phát triển – Một số điều luật cơ bản về sân tập, dụng cụ và thi đấu bóng rổ',
    allocatedPeriodsLabel: 'Lồng ghép thực hành',
    lessons: [
      {
        id: 'cd1_b1',
        title: 'Bài 1: Sơ lược lịch sử phát triển môn Bóng rổ trên thế giới và Việt Nam',
        allocatedPeriodsLabel: 'Lồng ghép thực hành',
        ppctPeriods: [3, 4],
        note: 'Lồng ghép vào Tiết 3, 4 PPCT cùng Kĩ thuật di chuyển',
      },
      {
        id: 'cd1_b2',
        title: 'Bài 2: Một số điều luật cơ bản về sân tập, dụng cụ và thi đấu bóng rổ',
        allocatedPeriodsLabel: 'Lồng ghép thực hành',
        ppctPeriods: [12, 22, 32, 44],
        note: 'Lồng ghép vào Tiết 12, 22, 32, 44 PPCT',
      },
    ],
  },
  {
    id: 'part2_cd2',
    partLabel: 'Phần hai. THỂ THAO TỰ CHỌN – BÓNG RỔ',
    title: 'Chủ đề 2: Kĩ thuật di chuyển – dẫn và chuyền bóng',
    allocatedPeriodsLabel: '27 tiết',
    lessons: [
      {
        id: 'cd2_b1',
        title: 'Bài 1: Kĩ thuật di chuyển',
        allocatedPeriodsLabel: '9 tiết',
        ppctPeriods: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        note: 'Theo PPCT trải từ Tiết 1–11 (gồm 4 tiết đầu lồng ghép Phần chung & Chủ đề 1)',
      },
      {
        id: 'cd2_b2',
        title: 'Bài 2: Kĩ thuật dẫn bóng',
        allocatedPeriodsLabel: '9 tiết',
        ppctPeriods: [12, 13, 14, 15, 16, 17, 18, 19, 20],
        note: 'Tiết 12 lồng ghép Một số điều luật cơ bản',
      },
      {
        id: 'cd2_b3',
        title: 'Bài 3: Kĩ thuật bắt và chuyền bóng bằng hai tay trước ngực',
        allocatedPeriodsLabel: '9 tiết',
        ppctPeriods: [22, 23, 24, 25, 26, 27, 28, 29, 30],
        note: 'Tiết 22 lồng ghép Một số điều luật cơ bản',
      },
    ],
  },
  {
    id: 'part2_cd3',
    partLabel: 'Phần hai. THỂ THAO TỰ CHỌN – BÓNG RỔ',
    title: 'Chủ đề 3: Kĩ thuật ném rổ',
    allocatedPeriodsLabel: '36 tiết',
    lessons: [
      {
        id: 'cd3_b1',
        title: 'Bài 1: Kĩ thuật tại chỗ ném rổ bằng một tay trên vai',
        allocatedPeriodsLabel: '12 tiết',
        ppctPeriods: [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43],
        note: 'Tiết 32 lồng ghép Một số điều luật cơ bản',
      },
      {
        id: 'cd3_b2',
        title: 'Bài 2: Phối hợp kĩ thuật dẫn bóng tại chỗ và ném rổ',
        allocatedPeriodsLabel: '12 tiết',
        ppctPeriods: [44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55],
        note: 'Tiết 44 lồng ghép Một số điều luật cơ bản',
      },
      {
        id: 'cd3_b3',
        title: 'Bài 3: Phối hợp kĩ thuật di chuyển ném rổ bằng một tay trên vai',
        allocatedPeriodsLabel: '12 tiết',
        ppctPeriods: [56, 57, 58, 59, 60, 61, 63, 64, 65, 66, 67, 68],
        note: 'Tiết 56–61 (trước GK2) và Tiết 63–68 (sau GK2)',
      },
    ],
  },
  {
    id: 'part2_kt',
    partLabel: 'Phần hai. THỂ THAO TỰ CHỌN – BÓNG RỔ',
    title: 'Kiểm tra và đánh giá môn Bóng rổ',
    allocatedPeriodsLabel: '7 tiết',
    lessons: [
      {
        id: 'kt_all',
        title: 'Kiểm tra giữa kỳ, Kiểm tra cuối kỳ & Ôn tập đánh giá môn Bóng rổ',
        allocatedPeriodsLabel: '7 tiết',
        ppctPeriods: [21, 31, 62, 69, 70],
        note: 'Gồm các tiết kiểm tra định kỳ (21, 31, 62, 70), ôn tập (69) và lồng ghép kiểm tra đánh giá thường xuyên',
      },
    ],
  },
];

// Đầy đủ 70 tiết theo đúng file PHÂN PHỐI CHƯƠNG TRÌNH Khối 10 - Giáo dục thể chất - Phân môn Bóng rổ
function createPPCT70Periods(): PPCTPeriod[] {
  const list: PPCTPeriod[] = [];

  for (let p = 1; p <= 70; p++) {
    const week = Math.ceil(p / 2);

    if (p <= 11) {
      let ppctTitle = 'Kỹ thuật di chuyển';
      let integrated: string | undefined;
      let integratedTitle: string | undefined;
      let integratedPoints: string[] | undefined;

      if (p === 1) {
        ppctTitle =
          'Sử dụng các yếu tố tự nhiên, dinh dưỡng để rèn luyện sức khỏe và phát triển thể chất / Kỹ thuật di chuyển';
        integrated =
          'Phần một: Kiến thức chung (Mục I & II, SGK tr. 4–6) — Khái niệm sức khỏe (WHO) và vai trò của môi trường tự nhiên trong tập luyện TDTT (tắm nắng, tắm không khí, tắm nước)';
        integratedTitle =
          'Phần một – Mục I & II: Khái niệm sức khỏe và vai trò của môi trường tự nhiên trong tập luyện TDTT';
        integratedPoints = [
          'Khái niệm sức khỏe (WHO): Là trạng thái hoàn toàn thoải mái về cả 3 mặt: thể chất (cơ thể dẻo dai, cơ bắp khỏe mạnh, chống chọi bệnh tật, chịu đựng điều kiện tự nhiên), tinh thần (lạc quan, tích cực, thoải mái, sẵn sàng đương đầu khó khăn) và xã hội (hòa nhập cộng đồng, quan hệ tốt với bạn bè, được gia đình – nhà trường – xã hội chấp nhận).',
          'Biện pháp giữ gìn sức khỏe: Giữ gìn vệ sinh cá nhân sạch sẽ; xây dựng thói quen tập luyện TDTT đều đặn hằng ngày; thực hiện chế độ dinh dưỡng hợp lí.',
          'Tắm nắng: Thời điểm tốt nhất từ 6–8 giờ sáng, tránh nắng gắt hoặc quá yếu, mỗi lần không quá 30 phút (tốt nhất kết hợp vận động nhẹ); giúp hấp thụ calcium và phosphorus làm xương chắc khỏe, giảm viêm đau cơ và tăng miễn dịch.',
          'Tắm không khí: Dùng kích thích nhiệt độ môi trường không khí; tập vào buổi sáng, bắt đầu 15 phút rồi tăng dần mỗi tuần 5 phút (tối đa không quá 2 giờ), chuyển dần từ ấm áp sang lạnh vừa/lạnh, mặc ít quần áo; trời quá lạnh tập trong nhà thông thoáng kết hợp thể dục buổi sáng.',
          'Tắm nước & Vệ sinh sân tập: Nước truyền nhiệt nhanh hơn không khí 25–28 lần, kích thích co giãn mạch máu và điều tiết thần kinh trung ương; mỗi lần 10–15 phút ở nhiệt độ vừa phải 24–30°C; đồng thời bảo đảm sân tập bằng phẳng, sạch sẽ, không trơn trượt và dụng cụ chắc chắn an toàn.',
        ];
      } else if (p === 2) {
        ppctTitle =
          'Sử dụng các yếu tố tự nhiên, dinh dưỡng để rèn luyện sức khỏe và phát triển thể chất / Kỹ thuật di chuyển';
        integrated =
          'Phần một: Kiến thức chung (Mục III, SGK tr. 6–9) — Vai trò của dinh dưỡng và nhu cầu 5 nhóm chất thiết yếu cho tuổi vị thành niên (16–18 tuổi) trong tập luyện TDTT';
        integratedTitle =
          'Phần một – Mục III: Dinh dưỡng trong rèn luyện sức khỏe và phát triển thể chất';
        integratedPoints = [
          'Chất bột đường (Carbohydrate): Cung cấp 60–70% tổng năng lượng cơ thể (gạo, mì, ngô, khoai, sắn, ngũ cốc, họ đậu); nhu cầu lứa tuổi 16–18 khoảng 300–400 g/ngày.',
          'Chất béo (Lipid): Nguồn năng lượng cao (1 g cung cấp 9 kcal), giúp hấp thụ các vitamin tan trong dầu (A, D, E, K) và hỗ trợ đông máu tự nhiên; nhu cầu trưởng thành 15–25 g/ngày, tuổi vị thành niên 40–50 g/ngày.',
          'Chất đạm (Protein): Tạo khung cấu trúc xây dựng cơ bắp, xương, kháng thể (từ các amino acid) và tái tạo tế bào; nhu cầu tuổi vị thành niên 60–70 g/ngày (thịt, cá, trứng, sữa, tôm, cua, các loại đậu).',
          'Vi chất dinh dưỡng (Vitamin & Khoáng chất): Vitamin A bảo vệ mắt/da, Vitamin C chống oxi hóa và tổng hợp collagen, Vitamin E bảo vệ chất béo chống gốc tự do, Vitamin K hỗ trợ đông máu; khoáng chất Calcium giúp xương chắc khỏe (thiếu gây còi xương/loãng xương), Sắt tạo máu (thiếu gây thiếu máu), Kẽm và Iodine (thiếu gây bướu cổ).',
          'Chất xơ & Chế độ dinh dưỡng hợp lí: Chất xơ từ rau, củ, quả hỗ trợ tiêu hóa, ngừa táo bón, béo phì và bệnh tim mạch (không ăn quá nhiều gây cản trở hấp thụ dưỡng chất); ăn cân đối theo Tháp dinh dưỡng và bù đủ năng lượng khi tập luyện TDTT cường độ cao.',
        ];
      } else if (p === 3) {
        ppctTitle =
          'Sơ lược lịch sử hình thành phát triển môn bóng rổ trên thế giới và Việt Nam / Kỹ thuật di chuyển';
        integrated =
          'Chủ đề 1 – Bài 1 (Mục I, SGK tr. 10–13) — Lịch sử hình thành môn Bóng rổ (1891, TS. James Naismith) và các cột mốc phát triển trên thế giới (FIBA 1932, Olympic 1936, bóng rổ 3×3)';
        integratedTitle =
          'Chủ đề 1 – Bài 1 (Mục I): Lịch sử hình thành và phát triển môn Bóng rổ trên thế giới';
        integratedPoints = [
          'Sự ra đời (1891): Do TS. James Naismith (giáo viên GDTC Học viện Springfield, bang Massachusetts, Hoa Kỳ) sáng tạo nhằm giúp sinh viên vận động trong nhà vào mùa đông; dùng 2 giỏ đựng đào treo trên ban công cao 10 feet (3,05 m), đặt tên Basketball và ban hành 13 điều luật cơ bản (năm 1895 gắn thêm bảng rổ).',
          'Giai đoạn phổ biến ban đầu: Năm 1894 xuất bản cuốn luật Bóng rổ đầu tiên tại Mỹ; năm 1904 biểu diễn tại Thế vận hội Olympic lần thứ III; năm 1913 tổ chức giải Vô địch châu Á đầu tiên tại Manila (Philippines).',
          'Thành lập FIBA & Đưa vào Olympic: Ngày 18/6/1932, Liên đoàn Bóng rổ Quốc tế (FIBA) thành lập với 8 quốc gia sáng lập; năm 1936 Bóng rổ nam trở thành môn thi đấu chính thức tại Olympic lần thứ XI ở Berlin (Đội tuyển Mỹ giành HCV đầu tiên).',
          'Mở rộng giải thế giới & Hiện đại: Năm 1948 phổ biến bóng rổ mini (8–12 tuổi) và kĩ thuật ném rổ 1 tay; giải VĐTG nam đầu tiên năm 1950 (Argentina) và nữ năm 1953 (Chile); ngày 9/6/2017 IOC đưa Bóng rổ 3×3 vào Olympic từ Tokyo 2020; đến năm 2021 FIBA có 215 liên đoàn thành viên.',
        ];
      } else if (p === 4) {
        ppctTitle =
          'Sơ lược lịch sử hình thành phát triển môn bóng rổ trên thế giới và Việt Nam / Kỹ thuật di chuyển';
        integrated =
          'Chủ đề 1 – Bài 1 (Mục II, SGK tr. 13–15) — Lịch sử hình thành và 4 giai đoạn phát triển môn Bóng rổ ở Việt Nam (1930 đến nay, VBF 1992, VBA 2016, HCĐ SEA Games 2019)';
        integratedTitle =
          'Chủ đề 1 – Bài 1 (Mục II): Lịch sử phát triển môn Bóng rổ ở Việt Nam';
        integratedPoints = [
          'Du nhập & Giai đoạn 1 (Trước 1945): Du nhập vào Việt Nam khoảng những năm 1930 tại Hà Nội, Nam Định, Huế, Sài Gòn; bị thực dân Pháp và chế độ phong kiến kìm hãm nên chỉ tập luyện tự phát, ít người tham gia.',
          'Giai đoạn 2 (1945–1954): Hưởng ứng phong trào "Khỏe vì nước", "Toàn dân rèn luyện thân thể" nhưng do điều kiện kháng chiến gian khổ nên phong trào Bóng rổ chưa phát triển mạnh.',
          'Giai đoạn 3 (1955–1978): Phong trào được khôi phục ở Hà Nội, Hải Phòng, Nam Định, Quảng Ninh; thành lập Hội Bóng rổ Việt Nam, tổ chức giải hạng A, hạng B với các đội mạnh như Quân đội (Thể Công), Bưu điện, Quảng Ninh.',
          'Giai đoạn 4 (1978–2021): Từ 1990 hội nhập quốc tế; tháng 11/1992 đổi tên thành Liên đoàn Bóng rổ Việt Nam (VBF) gia nhập FIBA; năm 2009 đội nữ giành HCĐ 3×3 Đại hội Thể thao Trong nhà châu Á III tại Hà Nội; tháng 7/2016 thành lập Giải Bóng rổ chuyên nghiệp Việt Nam (VBA với 5 CLB đầu: Saigon Heat, Hanoi Buffaloes, Cantho Catfish, Danang Dragons, HCMC Wings; thêm Thang Long Warriors 2017, Nha Trang Dolphins 2020); năm 2019 giành 2 HCĐ SEA Games 30 (5×5 và 3×3).',
        ];
      }

      list.push({
        period: p,
        week,
        topicId: 'part2_cd2',
        outlineTopicTitle: 'Chủ đề 2: Kĩ thuật di chuyển – dẫn và chuyền bóng (27 tiết)',
        outlineLessonId: 'cd2_b1',
        outlineLessonTitle: 'Bài 1: Kĩ thuật di chuyển',
        allocatedPeriodsLabel: '9 tiết (PPCT Tiết 1–11)',
        ppctTitle,
        lessonName: ppctTitle,
        integratedTheory: integrated,
        integratedTheoryTitle: integratedTitle,
        integratedTheoryPoints: integratedPoints,
        objectives:
          p === 1
            ? 'Hiểu khái niệm sức khỏe theo WHO (3 mặt thể chất, tinh thần, xã hội) và biết sử dụng các yếu tố tự nhiên (tắm nắng, tắm không khí, tắm nước) kết hợp vệ sinh sân tập; bước đầu thực hiện tư thế chuẩn bị và kĩ thuật chạy đổi hướng.'
            : p === 2
              ? 'Nắm được vai trò và nhu cầu 5 nhóm chất dinh dưỡng thiết yếu cho tuổi vị thành niên (16–18 tuổi) khi tập luyện TDTT; thực hiện kĩ thuật chạy đổi hướng và làm quen trượt ngang phòng thủ.'
              : p === 3
                ? 'Hiểu nguồn gốc ra đời (1891 – TS. James Naismith) và các cột mốc phát triển môn Bóng rổ trên thế giới; thực hiện đúng kĩ thuật chạy đổi hướng và bước đầu thực hiện trượt ngang phòng thủ.'
                : p === 4
                  ? 'Nắm được 4 giai đoạn phát triển môn Bóng rổ ở Việt Nam (VBF, VBA và thành tích quốc tế); thực hiện thành thạo hơn kĩ thuật chạy đổi hướng và trượt ngang phòng thủ trọng tâm thấp.'
                  : p <= 8
                    ? 'Thực hiện đúng kĩ thuật chạy đổi hướng và trượt ngang phòng thủ trọng tâm thấp (không chụm chân, không nhấp nhô).'
                    : 'Phối hợp thành thạo luân phiên chạy đổi hướng và trượt ngang phòng thủ ở tốc độ cao, vận dụng tốt vào trò chơi bổ trợ.',
        warmupGame: 'Chim về tổ (Vòng tròn trung tâm r=1,80m và các vòng nhỏ 40–50cm)',
        drills: [
          'Bài tập 1: Chạy đổi hướng (trái 3 bước, phải 3 bước đến hết sân)',
          'Bài tập 2: Trượt ngang phòng thủ dọc đường biên cuối sân theo hiệu lệnh',
          'Bài tập 3: Luân phiên chạy đổi hướng và trượt ngang phòng thủ (luyện tập cá nhân, cặp đôi, nhóm 5–6 người, đồng loạt)',
        ],
        supplementaryGame: 'Cua nào nhanh hơn (Di chuyển trượt ngang vòng qua cọc hình nón cự li 16m)',
        applicationQuestions:
          p === 1
            ? [
                'Theo WHO, sức khỏe gồm những mặt nào? Có nên tắm ngay sau khi tập luyện không và nhiệt độ nước tắm bao nhiêu là phù hợp (24–30°C)?',
                'Trong thi đấu Bóng rổ, kĩ thuật chạy đổi hướng được sử dụng để làm gì?',
              ]
            : p === 2
              ? [
                  'Kể tên các nhóm chất dinh dưỡng thiết yếu và nhu cầu chất bột đường, chất béo, chất đạm của lứa tuổi 16–18 khi tập luyện TDTT?',
                  'Kĩ thuật trượt ngang phòng thủ được sử dụng trong tình huống nào? Vì sao?',
                ]
              : p === 3
                ? [
                    'Môn Bóng rổ ra đời năm nào, do ai sáng tạo? Tên viết tắt của Liên đoàn Bóng rổ Quốc tế là gì và môn Bóng rổ chính thức vào Olympic năm nào?',
                    'Trong thi đấu Bóng rổ, kĩ thuật chạy đổi hướng được sử dụng để làm gì?',
                  ]
                : p === 4
                  ? [
                      'Trình bày 4 giai đoạn phát triển Bóng rổ ở Việt Nam; nêu tên viết tắt và năm thành lập của VBF, VBA cùng thành tích nổi bật tại SEA Games 2019?',
                      'Kĩ thuật trượt ngang phòng thủ được sử dụng trong tình huống nào? Vì sao?',
                    ]
                  : [
                      'Trong thi đấu Bóng rổ, kĩ thuật chạy đổi hướng được sử dụng để làm gì?',
                      'Kĩ thuật trượt ngang phòng thủ được sử dụng trong tình huống nào? Vì sao?',
                    ],
      });
    } else if (p <= 20) {
      const ppctTitle =
        p === 12
          ? 'Một số điều luật cơ bản về sân tập, dụng cụ và thi đấu Bóng rổ / Kỹ thuật dẫn bóng'
          : 'Kỹ thuật dẫn bóng';
      const integrated =
        p === 12
          ? 'Chủ đề 1 – Bài 2 (Mục I, SGK tr. 16–18) — Một số điều luật cơ bản về sân tập (28 m × 15 m, rổ cao 3,05 m), dụng cụ (bóng số 7 nam, số 6 nữ), đội bóng và thời gian thi đấu (Luật FIBA 2018)'
          : undefined;
      const integratedTitle =
        p === 12
          ? 'Chủ đề 1 – Bài 2 (Mục I): Điều luật về sân tập, dụng cụ, đội bóng và thời gian thi đấu (FIBA 2018)'
          : undefined;
      const integratedPoints =
        p === 12
          ? [
              'Điều 1 (Định nghĩa): Mỗi trận đấu gồm 2 đội, mỗi đội có 5 đấu thủ thi đấu trên sân nhằm ném bóng vào rổ đối phương và ngăn đối phương ghi điểm; đội ghi nhiều điểm hơn thắng.',
              'Điều 2 (Sân thi đấu): Mặt sân phẳng cứng, kích thước chuẩn 28 m × 15 m (tính từ mép trong đường biên); vòng tròn giữa sân bán kính 1,80 m; khu vực giới hạn dài 5,8 m × rộng 4,9 m; vạch ném phạt cách bảng rổ 4,60 m; vạch 3 điểm bán kính 6,75 m (tâm rổ cách mép trong đường biên cuối 1,575 m).',
              'Điều 3 (Thiết bị thi đấu): Bảng rổ kích thước 1,8 m × 1,05 m; vòng rổ đường kính trong 45 cm lắp cao 3,05 m so với mặt sân; bóng số 7 dùng cho nam (đường kính 24–24,5 cm), bóng số 6 dùng cho nữ (đường kính 23–24 cm); trang bị đồng hồ thi đấu và đồng hồ 24 giây.',
              'Điều 4 & Điều 8 (Đội bóng & Thời gian thi đấu): Mỗi đội tối đa 12 thành viên (số áo 0, 00 hoặc 1–99); thi đấu 4 hiệp × 10 phút (nghỉ giữa hiệp 1–2 và 3–4 là 2 phút; giữa hai nửa trận 2–3 là 15 phút); nếu hòa thi đấu hiệp phụ 5 phút cho đến khi phân thắng bại.',
            ]
          : undefined;

      list.push({
        period: p,
        week,
        topicId: 'part2_cd2',
        outlineTopicTitle: 'Chủ đề 2: Kĩ thuật di chuyển – dẫn và chuyền bóng (27 tiết)',
        outlineLessonId: 'cd2_b2',
        outlineLessonTitle: 'Bài 2: Kĩ thuật dẫn bóng',
        allocatedPeriodsLabel: '9 tiết (PPCT Tiết 12–20)',
        ppctTitle,
        lessonName: ppctTitle,
        integratedTheory: integrated,
        integratedTheoryTitle: integratedTitle,
        integratedTheoryPoints: integratedPoints,
        objectives:
          p === 12
            ? 'Nắm kích thước sân chuẩn (28 m × 15 m), độ cao rổ (3,05 m), cỡ bóng nam/nữ, số lượng cầu thủ và thời gian thi đấu theo Luật FIBA 2018; biết cách tiếp xúc bóng bằng ngón tay và chai tay (không chạm lòng bàn tay) khi dẫn bóng tại chỗ.'
            : p <= 16
              ? 'Thực hiện đúng kĩ thuật dẫn bóng tại chỗ và dẫn bóng di chuyển bằng tay thuận – tay không thuận; giữ độ nảy ngang thắt lưng và yểm hộ bóng.'
              : 'Thực hiện thuần thục dẫn bóng di chuyển đổi tay liên tục với tốc độ tăng dần, mắt quan sát phía trước.',
        warmupGame: 'Ai nhanh hơn (Hai hàng dọc di chuyển giữ bóng bằng trán vòng qua cọc nón 16m)',
        drills: [
          'Bài tập 1–3: Dẫn bóng tại chỗ nhanh bằng tay thuận, tay không thuận và luân phiên hai tay',
          'Bài tập 4–5: Dẫn bóng di chuyển tiến về phía trước bằng tay thuận và tay không thuận',
          'Bài tập 6: Dẫn bóng di chuyển kết hợp đổi tay liên tục với tốc độ tăng dần',
        ],
        supplementaryGame: 'Vượt chướng ngại vật (Dẫn bóng đường dích dắc qua 5 cọc hình nón cách nhau 50–70cm)',
        applicationQuestions:
          p === 12
            ? [
                'Nêu kích thước sân Bóng rổ chuẩn (28 m × 15 m), độ cao vòng rổ (3,05 m), cỡ bóng thi đấu nam/nữ và thời gian 4 hiệp đấu theo Luật FIBA 2018?',
                'Khi dẫn bóng di chuyển, mắt nên nhìn bóng hay nhìn về phía trước? Vì sao?',
                'Khi dẫn bóng có được ngửa tay đón bóng rồi tiếp tục dẫn bóng không? Vì sao?',
              ]
            : [
                'Khi dẫn bóng di chuyển, mắt nên nhìn bóng hay nhìn về phía trước? Vì sao?',
                'Khi dẫn bóng có được ngửa tay đón bóng rồi tiếp tục dẫn bóng không? Vì sao?',
              ],
      });
    } else if (p === 21) {
      list.push({
        period: p,
        week,
        topicId: 'part2_kt',
        outlineTopicTitle: 'Kiểm tra và đánh giá môn Bóng rổ (7 tiết)',
        outlineLessonId: 'kt_all',
        outlineLessonTitle: 'Kiểm tra giữa kỳ I',
        allocatedPeriodsLabel: 'Thuộc 7 tiết KT&ĐG',
        ppctTitle: 'Kiểm tra giữa kỳ I',
        lessonName: 'Kiểm tra giữa kỳ I',
        isExam: true,
        objectives:
          'Kiểm tra, đánh giá năng lực vận động thực hành kĩ thuật di chuyển đổi hướng, trượt ngang phòng thủ và kĩ thuật dẫn bóng theo Thông tư 22/2021.',
        drills: [
          'Kiểm tra thực hành trượt ngang phòng thủ kết hợp chạy đổi hướng',
          'Kiểm tra thực hành dẫn bóng di chuyển qua 5 cọc hình nón cự li 15m',
        ],
        applicationQuestions: ['Nhận xét điểm mạnh và lỗi kỹ thuật cần khắc phục sau kiểm tra giữa kỳ I.'],
      });
    } else if (p <= 30) {
      const ppctTitle =
        p === 22
          ? 'Một số điều luật cơ bản về sân tập, dụng cụ và thi đấu Bóng rổ / Kỹ thuật bắt và chuyền bóng bằng hai tay trước ngực'
          : 'Kỹ thuật bắt và chuyền bóng bằng hai tay trước ngực';
      const integrated =
        p === 22
          ? 'Chủ đề 1 – Bài 2 (Mục II.1–7, SGK tr. 18–19) — Một số điều luật về tình trạng bóng (Điều 10), cách chơi bóng (Điều 13), tính điểm 1–2–3 (Điều 15–16), hội ý – thay người (Điều 18–19) và luật dẫn bóng (Điều 24)'
          : undefined;
      const integratedTitle =
        p === 22
          ? 'Chủ đề 1 – Bài 2 (Mục II.1–7): Luật chơi bóng, tính điểm, hội ý, thay người và luật dẫn bóng'
          : undefined;
      const integratedPoints =
        p === 22
          ? [
              'Điều 10 (Tình trạng bóng): Bóng sống khi trọng tài tung bóng đầu trận, giao bóng cho cầu thủ ném phạt hoặc phát bóng biên; bóng chết khi bóng vào rổ, có tiếng còi trọng tài hoặc đồng hồ thi đấu/24 giây báo hết giờ.',
              'Điều 13 (Cách chơi bóng): Chỉ được chơi bóng bằng tay (chuyền, ném, đập, lăn, dẫn); phạm luật nếu chạy với bóng, cố tình đá hoặc chặn bóng bằng bất kì phần nào của chân hoặc đấm bóng bằng nắm tay (bóng vô tình chạm chân không phạm luật).',
              'Điều 15 & Điều 16 (Ném rổ & Tính điểm): Bóng vào rổ từ quả ném phạt tính 1 điểm; từ khu vực hai điểm tính 2 điểm; từ khu vực sau vạch 3 điểm (6,75 m) tính 3 điểm.',
              'Điều 18 & Điều 19 (Hội ý & Thay người): Mỗi lần hội ý tối đa 1 phút (2 lần trong nửa đầu, 3 lần trong nửa sau và 1 lần mỗi hiệp phụ); được phép thay người khi bóng chết và đồng hồ thi đấu dừng.',
              'Điều 24 (Luật dẫn bóng – lỗi hai lần dẫn bóng): Không được dẫn bóng lần thứ hai sau khi đã kết thúc lần dẫn bóng thứ nhất (bằng hai tay chạm bóng hoặc để bóng dừng trên một/hai tay), trừ khi mất kiểm soát do ném rổ, bóng chạm đối thủ hoặc chuyền/rơi rồi đối thủ chạm bóng.',
            ]
          : undefined;

      list.push({
        period: p,
        week,
        topicId: 'part2_cd2',
        outlineTopicTitle: 'Chủ đề 2: Kĩ thuật di chuyển – dẫn và chuyền bóng (27 tiết)',
        outlineLessonId: 'cd2_b3',
        outlineLessonTitle: 'Bài 3: Kĩ thuật bắt và chuyền bóng bằng hai tay trước ngực',
        allocatedPeriodsLabel: '9 tiết (PPCT Tiết 22–30)',
        ppctTitle,
        lessonName: ppctTitle,
        integratedTheory: integrated,
        integratedTheoryTitle: integratedTitle,
        integratedTheoryPoints: integratedPoints,
        objectives:
          p === 22
            ? 'Hiểu rõ điều luật về tình trạng bóng, cách chơi bóng bằng tay, tính điểm (1–2–3 điểm), hội ý – thay người và luật dẫn bóng (Điều 24); thực hiện đúng tư thế tay tạo hình phễu khi bắt bóng (hoãn xung kéo bóng về bụng) và tư thế chuẩn bị chuyền bóng.'
            : 'Thực hiện thuần thục kĩ thuật bắt bóng (hoãn xung) và chuyền bóng bằng hai tay trước ngực (miết ngón tay đẩy bóng thẳng); phối hợp dẫn bóng – bắt – chuyền bóng ăn ý.',
        warmupGame: 'Nhặt bóng tiếp sức (10 quả bóng rải trên sân, chạy nhặt và lăn về vòng tròn trung tâm)',
        drills: [
          'Bài tập 1–2: Mô phỏng động tác dẫn bóng tại chỗ/di chuyển, dừng lại bắt bóng và chuyền bóng bằng hai tay trước ngực',
          'Bài tập 3–4: Dẫn bóng tại chỗ bắt lại bóng và chuyền bóng bằng hai tay trước ngực theo cặp',
          'Bài tập 5–6: Chuyền bóng sau khi dẫn bóng tại chỗ và sau khi dẫn bóng di chuyển',
        ],
        supplementaryGame: 'Ai chuyền nhanh hơn (Đứng cách tường 2m chuyền bật tường và bắt bóng trong 30 giây)',
        applicationQuestions:
          p === 22
            ? [
                'Phân biệt bóng sống/bóng chết, các mức tính điểm (1–2–3 điểm) và nêu trường hợp nào phạm lỗi dẫn bóng lần hai (Điều 24)?',
                'Kĩ thuật chuyền bóng bằng hai tay trước ngực thường được sử dụng trong các trường hợp nào? Trước khi chuyền bóng cần chú ý quan sát những yếu tố nào trên sân?',
              ]
            : [
                'Kĩ thuật chuyền bóng bằng hai tay trước ngực thường được sử dụng trong các trường hợp nào?',
                'Trước khi chuyền bóng cho đồng đội, cần chú ý quan sát những yếu tố nào trên sân?',
              ],
      });
    } else if (p === 31) {
      list.push({
        period: p,
        week,
        topicId: 'part2_kt',
        outlineTopicTitle: 'Kiểm tra và đánh giá môn Bóng rổ (7 tiết)',
        outlineLessonId: 'kt_all',
        outlineLessonTitle: 'Kiểm tra cuối kỳ 1',
        allocatedPeriodsLabel: 'Thuộc 7 tiết KT&ĐG',
        ppctTitle: 'Kiểm tra cuối kỳ 1',
        lessonName: 'Kiểm tra cuối kỳ 1',
        isExam: true,
        objectives:
          'Đánh giá tổng hợp kết quả học tập học kỳ I về kiến thức điều luật cơ bản và tổ hợp kĩ thuật Chủ đề 2 (di chuyển, dẫn bóng, bắt và chuyền bóng bằng hai tay trước ngực).',
        drills: [
          'Bài thi liên hoàn theo cặp: Dẫn bóng 10m – Dừng bắt bóng – Chuyền hai tay trước ngực 4m – Trượt ngang phòng thủ',
        ],
        applicationQuestions: ['Tự đánh giá kết quả đạt được trong học kỳ I và đặt mục tiêu cho học kỳ II.'],
      });
    } else if (p <= 43) {
      const ppctTitle =
        p === 32
          ? 'Một số điều luật cơ bản về sân tập, dụng cụ và thi đấu Bóng rổ / Kỹ thuật tại chỗ ném rổ bằng một tay trên vai'
          : 'Kỹ thuật tại chỗ ném rổ bằng một tay trên vai';
      const integrated =
        p === 32
          ? 'Chủ đề 1 – Bài 2 (Mục II.8–13, SGK tr. 19–20) — Luật chạy bước & Xác định chân trụ (Điều 25), luật 3 giây (Điều 26), 5 giây (Điều 27), 8 giây (Điều 28), 24 giây (Điều 29) và bóng trở về sân sau (Điều 30)'
          : undefined;
      const integratedTitle =
        p === 32
          ? 'Chủ đề 1 – Bài 2 (Mục II.8–13): Luật chạy bước, xác định chân trụ và các luật thời gian (3s, 5s, 8s, 24s)'
          : undefined;
      const integratedPoints =
        p === 32
          ? [
              'Điều 25 (Xác định chân trụ & Luật chạy bước): Đứng hai chân bắt bóng rồi nhấc một chân thì chân còn lại là chân trụ; di chuyển/kết thúc dẫn bóng mà một chân chạm sàn thì chân đó là chân trụ; tiếp đất đồng thời hai chân rồi nhấc một chân thì chân kia là chân trụ; nhảy lên tiếp đất một chân thì chân đó là chân trụ; nhảy lên tiếp đất đồng thời hai chân thì không có chân trụ (khi dẫn bóng không được nhấc chân trụ trước khi bóng rời tay).',
              'Điều 26 (Luật 3 giây): Đấu thủ không được đứng liên tục quá 3 giây trong khu vực giới hạn của đối phương khi đội mình đang kiểm soát bóng sống ở sân trước và đồng hồ thi đấu đang chạy.',
              'Điều 27 (Luật 5 giây): Đấu thủ cầm bóng bị kèm sát (khoảng cách < 1 m) phải chuyền, ném rổ hoặc dẫn bóng trong 5 giây; khi phát bóng biên hoặc ném phạt cũng không được giữ bóng quá 5 giây.',
              'Điều 28 & Điều 29 (Luật 8 giây & 24 giây): Đội kiểm soát bóng sống ở sân sau phải đưa bóng qua vạch giữa sân sang sân trước trong vòng 8 giây (Điều 28) và phải thực hiện cú ném rổ chạm vòng rổ trong vòng 24 giây (Điều 29).',
              'Điều 30 (Bóng trở về sân sau): Đội đang kiểm soát bóng sống ở sân trước không được đưa bóng trở về sân sau một cách trái luật.',
            ]
          : undefined;

      list.push({
        period: p,
        week,
        topicId: 'part2_cd3',
        outlineTopicTitle: 'Chủ đề 3: Kĩ thuật ném rổ (36 tiết)',
        outlineLessonId: 'cd3_b1',
        outlineLessonTitle: 'Bài 1: Kĩ thuật tại chỗ ném rổ bằng một tay trên vai',
        allocatedPeriodsLabel: '12 tiết (PPCT Tiết 32–43)',
        ppctTitle,
        lessonName: ppctTitle,
        integratedTheory: integrated,
        integratedTheoryTitle: integratedTitle,
        integratedTheoryPoints: integratedPoints,
        objectives:
          p === 32
            ? 'Nắm vững cách xác định chân trụ, luật chạy bước (Điều 25), các luật thời gian (3 giây, 5 giây, 8 giây, 24 giây) và bóng trở về sân sau; biết cách cầm bóng chữ "T" và đặt bóng trên vai không che mắt.'
            : 'Thực hiện đúng kĩ thuật tại chỗ ném rổ bằng một tay trên vai (đạp chân truyền lực, vươn cao miết bóng rời tay góc 45°–60° tạo độ xoáy ngược) vào tập luyện và đấu tập.',
        warmupGame: 'Mèo bắt chuột (Dẫn bóng xung quanh vòng tròn bán kính 1,80m kết hợp phản xạ quan sát)',
        drills: [
          'Bài tập 1–3: Mô phỏng cầm bóng, động tác ném rổ tại chỗ và động tác hoàn chỉnh',
          'Bài tập 4–5: Dẫn bóng bắt bóng tư thế chuẩn bị; tại chỗ ném rổ không bóng',
          'Bài tập 6: Tại chỗ ném rổ có bóng theo cặp đôi, nhóm 5–6 người quanh vạch ném phạt',
        ],
        supplementaryGame: 'Ai nhanh hơn (Cặp đôi chuyền và ném rổ nhanh tại vạch ném phạt trong 30 giây)',
        applicationQuestions:
          p === 32
            ? [
                'Trình bày cách xác định chân trụ (Điều 25) và phân biệt ý nghĩa của các luật thời gian 3 giây, 5 giây, 8 giây, 24 giây trong thi đấu?',
                'Kĩ thuật ném rổ có tầm quan trọng như thế nào trong thi đấu? Có nên nhảy khi thực hiện kĩ thuật tại chỗ ném rổ hay không?',
              ]
            : [
                'Kĩ thuật ném rổ có tầm quan trọng như thế nào trong khi thi đấu?',
                'Có nên nhảy khi thực hiện kĩ thuật tại chỗ ném rổ hay không? Vì sao?',
              ],
      });
    } else if (p <= 55) {
      const ppctTitle =
        p === 44
          ? 'Một số điều luật cơ bản về sân tập, dụng cụ và thi đấu Bóng rổ / Phối hợp kỹ thuật dẫn bóng tại chỗ và ném rổ'
          : 'Phối hợp kỹ thuật dẫn bóng tại chỗ và ném rổ';
      const integrated =
        p === 44
          ? 'Chủ đề 1 – Bài 2 (Mục III, SGK tr. 20–21) — Luật về lỗi trong thi đấu: Nguyên tắc hình trụ & thẳng đứng (Điều 33), lỗi cá nhân & xử phạt (Điều 34), cầu thủ phạm 5 lỗi (Điều 40) và lỗi đồng đội (Điều 41)'
          : undefined;
      const integratedTitle =
        p === 44
          ? 'Chủ đề 1 – Bài 2 (Mục III): Nguyên tắc hình trụ, lỗi cá nhân, phạm 5 lỗi và lỗi đồng đội'
          : undefined;
      const integratedPoints =
        p === 44
          ? [
              'Điều 33 (Va chạm – Nguyên tắc hình trụ & Thẳng đứng): Mỗi đấu thủ có quyền chiếm giữ không gian hình trụ tưởng tượng trên sàn (phía trước giới hạn bởi lòng bàn tay, phía sau bởi mông, hai bên bởi mép ngoài cánh tay và chân); đấu thủ rời vị trí thẳng đứng gây va chạm với người đã chiếm giữ vị trí hợp lệ trước đó sẽ bị thổi lỗi.',
              'Điều 34 (Lỗi cá nhân & Xử phạt): Không được ôm, giữ, xô đẩy, ngáng đường hoặc hành vi thô bạo. Nếu phạm lỗi với người không trong động tác ném rổ → đối phương phát bóng biên (hoặc ném phạt nếu đội vi phạm đã quá lỗi đồng đội); nếu đang ném rổ: bóng vào rổ tính điểm + 1 quả ném phạt, bóng trượt ở khu vực 2 điểm → 2 quả ném phạt, bóng trượt ở khu vực 3 điểm → 3 quả ném phạt.',
              'Điều 40 (Đấu thủ phạm 5 lỗi): Đấu thủ phạm đủ 5 lỗi (gồm lỗi cá nhân và/hoặc lỗi kĩ thuật) trong trận đấu bị truất quyền thi đấu, phải rời sân ngay và được thay thế trong vòng 30 giây.',
              'Điều 41 (Lỗi đồng đội & Xử phạt): Một đội rơi vào tình trạng lỗi đồng đội khi phạm từ 4 lỗi trở lên trong một hiệp đấu; từ lỗi thứ 5 trở đi trong hiệp đó, mọi lỗi cá nhân của đội vi phạm (trừ lỗi tấn công và lỗi khi đang ném rổ) đều bị phạt 2 quả ném phạt thay cho phát bóng biên.',
            ]
          : undefined;

      list.push({
        period: p,
        week,
        topicId: 'part2_cd3',
        outlineTopicTitle: 'Chủ đề 3: Kĩ thuật ném rổ (36 tiết)',
        outlineLessonId: 'cd3_b2',
        outlineLessonTitle: 'Bài 2: Phối hợp kĩ thuật dẫn bóng tại chỗ và ném rổ',
        allocatedPeriodsLabel: '12 tiết (PPCT Tiết 44–55)',
        ppctTitle,
        lessonName: ppctTitle,
        integratedTheory: integrated,
        integratedTheoryTitle: integratedTitle,
        integratedTheoryPoints: integratedPoints,
        objectives:
          p === 44
            ? 'Nắm vững nguyên tắc hình trụ – thẳng đứng (Điều 33), lỗi cá nhân và cách xử phạt (Điều 34), quy định phạm 5 lỗi (Điều 40) và lỗi đồng đội (Điều 41); phối hợp nhịp nhàng 1–2 nhịp dẫn bóng tại chỗ với động tác bắt bóng thu về tư thế chuẩn bị và ném rổ một tay trên vai.'
            : 'Phối hợp nhịp nhàng 1–2 nhịp dẫn bóng tại chỗ (chân bên tay ném đứng trước) với động tác bắt bóng thu về tư thế chuẩn bị và ném rổ một tay trên vai chính xác, không phạm luật 5 giây.',
        warmupGame: 'Lăn bóng tiếp sức (Dẫn bóng tới cọc chuẩn rồi lăn bóng về vạch xuất phát)',
        drills: [
          'Bài tập 1–2: Mô phỏng và thực hiện dẫn bóng tại chỗ 1–2 lần rồi bắt bóng ném rổ',
          'Bài tập 3–4: Bắt bóng, dẫn bóng tại chỗ và ném rổ; di chuyển đến bắt bóng, dẫn bóng tại chỗ và ném rổ',
          'Bài tập 5–6: Dẫn bóng di chuyển, dừng lại bắt bóng và ném rổ; bắt bóng dẫn di chuyển 4–5m dừng lại ném rổ',
        ],
        supplementaryGame: 'Đội nào ghi điểm nhiều hơn (Chạy tới vạch 3 điểm lấy bóng, dẫn tới vạch ném phạt ném rổ)',
        applicationQuestions:
          p === 44
            ? [
                'Nêu nguyên tắc hình trụ (Điều 33), cách xử phạt lỗi cá nhân khi đối phương đang ném rổ (Điều 34) và điều kiện áp dụng lỗi đồng đội (Điều 41)?',
                'Nếu giữ bóng hoặc dẫn bóng nhiều hơn 5 giây thì sẽ phạm luật gì và hình thức xử phạt ra sao?',
              ]
            : [
                'Nếu giữ bóng hoặc dẫn bóng nhiều hơn 5 giây thì sẽ phạm luật gì và hình thức xử phạt ra sao?',
                'Cùng bạn thảo luận và sửa những lỗi sai thường mắc khi học kĩ thuật tại chỗ ném rổ bằng một tay trên vai.',
              ],
      });
    } else if (p === 62) {
      list.push({
        period: p,
        week,
        topicId: 'part2_kt',
        outlineTopicTitle: 'Kiểm tra và đánh giá môn Bóng rổ (7 tiết)',
        outlineLessonId: 'kt_all',
        outlineLessonTitle: 'Kiểm tra giữa kỳ 2',
        allocatedPeriodsLabel: 'Thuộc 7 tiết KT&ĐG',
        ppctTitle: 'Kiểm tra giữa kỳ 2',
        lessonName: 'Kiểm tra giữa kỳ 2',
        isExam: true,
        objectives:
          'Đánh giá độ chính xác và nhịp độ phối hợp giữa dẫn bóng tại chỗ và kĩ thuật ném rổ bằng một tay trên vai từ vạch ném phạt.',
        drills: [
          'Mỗi học sinh thực hiện 5 lượt phối hợp dẫn bóng 1–2 nhịp tại chỗ rồi ném rổ tại vạch ném phạt',
        ],
        applicationQuestions: ['Phân tích nguyên nhân bóng ném thiếu lực hoặc lệch hướng qua bài kiểm tra giữa kỳ 2.'],
      });
    } else if (p <= 68) {
      list.push({
        period: p,
        week,
        topicId: 'part2_cd3',
        outlineTopicTitle: 'Chủ đề 3: Kĩ thuật ném rổ (36 tiết)',
        outlineLessonId: 'cd3_b3',
        outlineLessonTitle: 'Bài 3: Phối hợp kĩ thuật di chuyển ném rổ bằng một tay trên vai',
        allocatedPeriodsLabel: '12 tiết (PPCT Tiết 56–61, 63–68)',
        ppctTitle: 'Phối hợp kỹ thuật di chuyển ném rổ bằng một tay trên vai',
        lessonName: 'Phối hợp kỹ thuật di chuyển ném rổ bằng một tay trên vai',
        objectives:
          'Thực hiện đúng nhịp hai bước ném rổ bằng một tay trên vai (bắt bóng chân phải dài thấp – chân trái bước ngắn bật nhảy cao – ném rổ tại điểm cao nhất) và tiếp đất hai chân hoãn xung an toàn, không phạm luật chạy bước.',
        warmupGame: 'Cặp đôi hoàn hảo (Cặp đôi dùng lưng giữ bóng di chuyển tới cọc chuẩn 16m)',
        drills: [
          'Bài tập 1–2: Mô phỏng động tác bắt bước từ tư thế chuẩn bị; dẫn bóng tại chỗ và bắt bước bật nhảy đúng chân',
          'Bài tập 3–4: Mô phỏng dẫn bóng di chuyển bắt bước ném rổ; dẫn bóng tại chỗ bắt hai bước ném rổ đúng chân',
          'Bài tập 5–6: Dẫn bóng di chuyển / di chuyển nhận bóng từ góc giữa sân bắt hai bước ném rổ',
        ],
        supplementaryGame: 'Ai ném rổ nhanh hơn (Hai đội dẫn bóng thực hiện hai bước ném rổ tiếp sức tính số lần bóng vào rổ)',
        applicationQuestions: [
          'Kĩ thuật di chuyển ném rổ bằng một tay trên vai thường được sử dụng ở khu vực nào trên sân? Vì sao?',
          'Nêu và thực hiện một số tình huống phạm luật chạy bước.',
        ],
      });
    } else if (p === 69) {
      list.push({
        period: p,
        week,
        topicId: 'part2_kt',
        outlineTopicTitle: 'Kiểm tra và đánh giá môn Bóng rổ (7 tiết)',
        outlineLessonId: 'kt_all',
        outlineLessonTitle: 'Ôn tập',
        allocatedPeriodsLabel: 'Thuộc 7 tiết KT&ĐG',
        ppctTitle: 'Ôn tập',
        lessonName: 'Ôn tập',
        objectives:
          'Hệ thống hóa toàn bộ kĩ thuật Chủ đề 2 & Chủ đề 3 và vận dụng điều luật FIBA 2018 vào thi đấu tập chuẩn bị kiểm tra cuối kỳ 2.',
        drills: [
          'Ôn tập tổ hợp: Di chuyển đổi hướng – Dẫn bóng – Bắt và chuyền hai tay trước ngực – Hai bước ném rổ một tay trên vai',
          'Đấu tập 3×3 / 5×5 theo nhóm trình độ có trọng tài học sinh điều hành',
        ],
        applicationQuestions: ['Chuẩn bị tâm lí và thể lực cho tiết kiểm tra cuối kỳ 2.'],
      });
    } else {
      list.push({
        period: p,
        week,
        topicId: 'part2_kt',
        outlineTopicTitle: 'Kiểm tra và đánh giá môn Bóng rổ (7 tiết)',
        outlineLessonId: 'kt_all',
        outlineLessonTitle: 'Kiểm tra cuối kỳ 2',
        allocatedPeriodsLabel: 'Thuộc 7 tiết KT&ĐG',
        ppctTitle: 'Kiểm tra cuối kỳ 2',
        lessonName: 'Kiểm tra cuối kỳ 2',
        isExam: true,
        objectives:
          'Đánh giá toàn diện kết quả học tập môn Giáo dục thể chất 10 – Bóng rổ theo chuẩn đầu ra Chương trình GDPT 2018 và Thông tư 22/2021.',
        drills: [
          'Kiểm tra tổ hợp kĩ thuật: Dẫn bóng vượt cọc – Chuyền hai tay trước ngực – Thực hiện hai bước ném rổ một tay trên vai',
        ],
        applicationQuestions: ['Định hướng tiếp tục rèn luyện thể thao nâng cao sức khỏe trong dịp hè.'],
      });
    }
  }

  return list;
}

export const PPCT_70_PERIODS: PPCTPeriod[] = createPPCT70Periods();

export function buildPlanFromPPCTPeriod(
  periodNum: number,
  options?: {
    educationLevel?: EducationLevel;
    subjectName?: string;
    layoutStyle?: LayoutStyle;
    schoolName?: string;
    teacherName?: string;
  }
): LessonPlan {
  const item = PPCT_70_PERIODS.find((p) => p.period === periodNum) || PPCT_70_PERIODS[0];
  const level = options?.educationLevel || 'thpt';
  const subjectName = options?.subjectName || 'Giáo dục thể chất (Bóng rổ 10)';
  const layoutStyle = options?.layoutStyle || 'steps_table';
  const preset = SUBJECT_PRESETS.find((s) => s.name === subjectName) || SUBJECT_PRESETS[0];
  const now = new Date().toISOString();

  const hasDetailedTheory = Boolean(!item.isExam && item.integratedTheoryPoints && item.integratedTheoryPoints.length > 0);
  const theoryTitle = item.integratedTheoryTitle || item.integratedTheory || '';
  const theoryPointsBlock = hasDetailedTheory
    ? item.integratedTheoryPoints!.map((pt) => `  + ${pt}`).join('\n')
    : '';

  const theoryKnowledgeBlock = hasDetailedTheory
    ? `\n- Kiến thức lí thuyết lồng ghép (${theoryTitle}):\n${theoryPointsBlock}`
    : item.integratedTheory
      ? `\n- Kiến thức lồng ghép: ${item.integratedTheory}.`
      : '';

  const equipTeacher = hasDetailedTheory
    ? `${preset.equipTeacherDefault}\n- Tài liệu/slide nội dung lí thuyết lồng ghép (${theoryTitle}), phiếu thảo luận nhóm và sơ đồ minh họa.`
    : preset.equipTeacherDefault;

  const equipStudent = hasDetailedTheory
    ? `${preset.equipStudentDefault}\n- Đọc trước phần kiến thức lí thuyết trong SGK GDTC 10 (KNTT) theo hướng dẫn.`
    : preset.equipStudentDefault;

  const act2Duration = level === 'tieu_hoc' ? (hasDetailedTheory ? 10 : 8) : hasDetailedTheory ? 12 : 10;
  const act3Duration = level === 'tieu_hoc' ? (hasDetailedTheory ? 13 : 15) : hasDetailedTheory ? 18 : 20;

  return {
    id: `plan_${Date.now()}`,
    createdAt: now,
    updatedAt: now,
    educationLevel: level,
    schoolName: options?.schoolName || 'TRƯỜNG THPT HUỲNH TẤN PHÁT',
    departmentName: preset.department,
    teacherName: options?.teacherName || 'Bồ Công Lâm',
    subjectName,
    gradeLevel: level === 'tieu_hoc' ? '5' : level === 'thcs' ? '8' : '10',
    lessonTitle: item.ppctTitle,
    ppctPeriod: item.period,
    executionWeek: item.week,
    periodCount: 1,
    layoutStyle,
    showDigitalAiComp: true,
    showReflection: true,
    showSignatures: true,
    objKnowledge: `- ${item.objectives}${theoryKnowledgeBlock}\n- Nhận biết được các lỗi sai thường gặp và cách tự điều chỉnh động tác trong tập luyện.`,
    objGeneralComp:
      '- Tự chủ và tự học: Chủ động quan sát video/tranh minh họa kĩ thuật SGK GDTC 10, tự tập luyện và sửa lỗi động tác.\n- Giao tiếp và hợp tác: Phối hợp nhịp nhàng với bạn tập theo cặp, nhóm 5–6 người trong thực hành và trò chơi vận động.\n- Giải quyết vấn đề và sáng tạo: Linh hoạt xử lí tình huống phối hợp trên sân phù hợp điều kiện thể lực.',
    objSpecificComp: preset.specificCompTemplate,
    objDigitalAiComp:
      '- Năng lực số: Sử dụng video minh họa quay chậm (0.25x–0.5x) để đối chiếu góc đặt tay, chân trụ và đường bay của bóng.\n- Năng lực AI: Khai thác lộ trình học tập cá nhân hóa từ AI để lựa chọn bài tập bổ trợ phù hợp với trình độ và tay thuận của bản thân.',
    objQualities:
      '- Chăm chỉ, kiên trì lặp lại động tác hình thành kĩ năng vận động chuẩn.\n- Trung thực khi tự đánh giá, chấm điểm bạn học theo bảng rubric và tuân thủ luật thi đấu.',
    equipTeacher,
    equipStudent,
    activities: [
      {
        id: 'act_1',
        title: 'Hoạt động 1: Mở đầu (Khởi động & Xác định nhiệm vụ)',
        duration: level === 'tieu_hoc' ? 6 : 8,
        objective:
          '- Làm nóng cơ thể, tăng độ linh hoạt các khớp vai, cổ tay, gối, cổ chân để phòng tránh chấn thương.\n- Tạo hứng thú và xác định rõ mục tiêu tiết học.',
        content: `- Nhận lớp, kiểm tra sĩ số, tình hình sức khỏe học sinh.\n- Khởi động chung: Xoay các khớp, căng cơ vai/tay/lưng/đùi, ép dẻo dọc – ngang; chạy bước nhỏ, nâng cao đùi, hất gót, đạp sau, tăng tốc.\n- Khởi động chuyên môn với bóng & Trò chơi: ${item.warmupGame || 'Tung bắt bóng và vỗ bóng làm quen cảm giác bóng'}.`,
        product:
          '- Học sinh hoàn thành bài khởi động đủ biên độ, nhịp tim tăng hợp lí và sẵn sàng vào nội dung trọng tâm.',
        step1:
          '- GV tập hợp lớp 4 hàng ngang, kiểm tra trang phục, sức khỏe HS; nêu ngắn gọn mục tiêu Tiết ' +
          item.period +
          '.\n- Giao nhiệm vụ cho cán sự điều khiển khởi động chung và phổ biến luật trò chơi khởi động.',
        step2:
          '- Cán sự lớp điều khiển cả lớp giãn cách 1 sải tay thực hiện các động tác căng cơ và chạy di chuyển.\n- HS tham gia tích cực trò chơi khởi động theo nhóm dưới sự điều hành của GV.',
        step3:
          '- GV gọi 1–2 nhóm chia sẻ cảm nhận về mức độ sẵn sàng hoặc kiểm tra nhanh nhịp mạch cổ tay sau khởi động.',
        step4:
          '- GV nhận xét thái độ khởi động, nhắc nhở an toàn sân tập và chuyển đội hình sang hoạt động tiếp theo.',
      },
      {
        id: 'act_2',
        title: item.isExam
          ? 'Hoạt động 2: Phổ biến quy chuẩn & Tiêu chí đánh giá'
          : 'Hoạt động 2: Hình thành kiến thức mới',
        duration: act2Duration,
        objective: item.isExam
          ? '- Học sinh nắm vững nội dung, trình tự kiểm tra và bảng tiêu chí Rubric đánh giá đạt/chưa đạt.'
          : hasDetailedTheory
            ? `- Học sinh nắm vững nội dung lí thuyết lồng ghép (${theoryTitle}) và hiểu rõ cấu trúc kĩ thuật (${item.outlineLessonTitle}).`
            : `- Học sinh hiểu rõ cấu trúc kĩ thuật (${item.lessonName})${item.integratedTheory ? ' và nội dung lí thuyết lồng ghép' : ''}.`,
        content: item.isExam
          ? `- Công bố nội dung kiểm tra: ${item.drills.join('; ')}.\n- Hướng dẫn tiêu chí đánh giá theo Rubric 4 mức và quy định an toàn khi kiểm tra.`
          : hasDetailedTheory
            ? `- Nội dung lí thuyết lồng ghép (${theoryTitle}):\n${theoryPointsBlock}\n- Phân tích cấu trúc kĩ thuật (${item.outlineLessonTitle}) qua 3 giai đoạn: Tư thế chuẩn bị → Thực hiện động tác → Kết thúc động tác.\n- Xem video minh họa phân tích pha động tác và quan sát GV làm mẫu toàn phần, phân đoạn.`
            : `${item.integratedTheory ? `- Kiến thức lồng ghép: ${item.integratedTheory}.\n` : ''}- Phân tích cấu trúc kĩ thuật qua 3 giai đoạn: Tư thế chuẩn bị → Thực hiện động tác → Kết thúc động tác.\n- Xem video minh họa phân tích pha động tác và quan sát GV làm mẫu toàn phần, phân đoạn.`,
        product: hasDetailedTheory
          ? `- Học sinh trình bày, giải thích được các nội dung trọng tâm của phần lí thuyết lồng ghép (${theoryTitle}); trả lời đúng câu hỏi về điểm đặt tay/chân trụ và thực hiện mô phỏng đúng nhịp không bóng.`
          : '- Học sinh trả lời được câu hỏi trọng tâm về điểm đặt tay/chân trụ và thực hiện mô phỏng đúng nhịp không bóng.',
        step1: hasDetailedTheory
          ? `- GV trình chiếu tóm tắt kiến thức lí thuyết (${theoryTitle}), chia 4 nhóm thảo luận nhanh phiếu câu hỏi trong 3–4 phút.\n- Sau phần lí thuyết, GV cho HS xem tranh/video SGK GDTC 10 và trực tiếp làm mẫu kĩ thuật (${item.outlineLessonTitle}) 2 lần, nêu các lỗi dễ mắc.`
          : '- GV trình chiếu video/tranh minh họa kĩ thuật chuẩn trong SGK GDTC 10 và trực tiếp làm mẫu 2 lần.\n- Đặt câu hỏi định hướng để HS nhận diện lỗi dễ mắc (ví dụ: tiếp xúc bóng bằng lòng bàn tay hoặc phạm luật chạy bước).',
        step2: hasDetailedTheory
          ? '- HS thảo luận theo nhóm nội dung lí thuyết lồng ghép, ghi nhanh các ý chính theo câu hỏi định hướng.\n- HS quan sát tập trung GV làm mẫu kĩ thuật, trao đổi theo cặp trong 1 phút và thực hiện mô phỏng chậm theo nhịp đếm.'
          : '- HS quan sát tập trung, thảo luận theo cặp trong 1 phút và thực hiện mô phỏng chậm theo nhịp đếm của GV.',
        step3: hasDetailedTheory
          ? '- Đại diện 2 nhóm trình bày kết quả thảo luận phần lí thuyết lồng ghép, các nhóm khác bổ sung phản biện.\n- GV mời 2–3 HS thực hiện mô phỏng kĩ thuật trước lớp; các HS khác quan sát và nhận xét theo tiêu chí góc tay, hướng mắt và thăng bằng.'
          : '- GV mời 2–3 HS thực hiện mẫu trước lớp; các HS khác quan sát và nhận xét theo tiêu chí góc tay, hướng mắt và thăng bằng.',
        step4: hasDetailedTheory
          ? `- GV chuẩn hóa kiến thức lí thuyết lồng ghép theo SGK GDTC 10 (KNTT) để HS ghi nhớ vận dụng.\n- Chốt lại điểm mấu chốt kĩ thuật (${item.outlineLessonTitle}) và hướng dẫn phương án điều chỉnh cho HS thuận tay trái hoặc thể lực trung bình.`
          : '- GV chốt lại điểm mấu chốt kĩ thuật và hướng dẫn phương án điều chỉnh cho HS thuận tay trái hoặc thể lực trung bình.',
      },
      {
        id: 'act_3',
        title: item.isExam ? 'Hoạt động 3: Thực hành kiểm tra đánh giá' : 'Hoạt động 3: Luyện tập phân hóa',
        duration: act3Duration,
        objective: item.isExam
          ? '- Học sinh thực hiện hết khả năng để đạt chuẩn yêu cầu cần đạt của học kỳ.'
          : '- Hình thành và củng cố cảm giác bóng, thực hiện đúng chuỗi động tác qua 4 hình thức: cá nhân, cặp đôi, nhóm và đồng loạt.',
        content:
          item.drills.map((d, i) => `- ${d} (${i === 0 ? '6 phút' : '6 phút'}).`).join('\n') +
          `\n- Phân hóa nhóm tập theo năng lực (nhóm cơ bản củng cố nhịp chân/tiếp xúc bóng; nhóm nâng cao tăng tốc độ và độ chính xác).`,
        product:
          '- Mỗi học sinh hoàn thành đủ số lượt lặp lại theo nhóm trình độ và ghi nhận tiến bộ cá nhân.',
        step1:
          '- GV chia khu vực tập luyện theo 4 nhóm trình độ, phân công nhóm trưởng điều hành luân phiên thực hiện và quan sát sửa lỗi cho bạn.',
        step2:
          '- HS thực hiện tuần tự các bài tập từ cá nhân → cặp đôi → nhóm 5–6 người.\n- Các cặp sử dụng bảng kiểm nhanh để nhắc nhau sửa lỗi tư thế.',
        step3:
          '- GV di chuyển bao quát sân, hỗ trợ trực tiếp các HS còn lúng túng; đại diện nhóm báo cáo các lỗi phổ biến vừa khắc phục được.',
        step4:
          '- GV đánh giá mức độ hoàn thành bài tập của từng nhóm, chuẩn hóa lại nhịp động tác trước khi bước sang phần vận dụng.',
      },
      {
        id: 'act_4',
        title: 'Hoạt động 4: Vận dụng, trò chơi bổ trợ & Hồi tĩnh',
        duration: level === 'tieu_hoc' ? 6 : 7,
        objective:
          '- Vận dụng kĩ thuật đã học vào tình huống trò chơi thi đua / đấu tập thực tế.\n- Thả lỏng đưa cơ thể về trạng thái hồi tĩnh và giao nhiệm vụ tự tập theo lộ trình cá nhân.',
        content: `${item.supplementaryGame ? `- Trò chơi bổ trợ: ${item.supplementaryGame}.\n` : ''}- Trả lời câu hỏi vận dụng thực tiễn:\n  + ${item.applicationQuestions.join('\n  + ')}\n- Thả lỏng tích cực (rũ cơ, hít thở sâu), nhận xét tiết học.`,
        product:
          '- Kết quả thi đua giữa các đội; HS nắm vững câu hỏi vận dụng và bài tập tự rèn luyện tuần tới.',
        step1:
          '- GV phổ biến luật chơi an toàn, phân đội thi đua cân bằng và giao nhiệm vụ tự tập theo lộ trình cá nhân hóa.',
        step2:
          '- HS hào hứng tham gia trò chơi vận động; sau đó xếp hàng thực hiện thả lỏng cơ tay, chân và hít thở sâu.',
        step3:
          '- GV mời 1–2 HS trả lời nhanh câu hỏi vận dụng liên hệ kiến thức lí thuyết và luật thi đấu thực tế; các tổ tự nhận xét tinh thần hợp tác.',
        step4:
          '- GV tổng kết tiết học, biểu dương tinh thần rèn luyện, dặn dò chuẩn bị cho tiết tiếp theo và cho lớp giải tán.',
      },
    ],
    reflectionNote:
      'Đa số học sinh nắm được trọng tâm kĩ thuật. Cần theo dõi thêm nhóm học sinh mới làm quen bóng ở khâu kiểm soát lực cổ tay và giữ trọng tâm thấp.',
    approverTitle: 'TỔ TRƯỞNG CHUYÊN MÔN',
    approverName: 'Nguyễn Thị Hoa',
    approvalDate: 'Ngày ..... tháng ..... năm 2026',
  };
}

export function buildStarterPlanForGradeTrack(
  grade: '11' | '12',
  topicId?: string,
  options?: {
    layoutStyle?: LayoutStyle;
    schoolName?: string;
    teacherName?: string;
  }
): LessonPlan {
  const track = THPT_GRADE_TRACKS.find((t) => t.grade === grade) || THPT_GRADE_TRACKS[1];
  const topic =
    track.suggestedTopics.find((t) => t.id === topicId) || track.suggestedTopics[0];
  const preset = SUBJECT_PRESETS.find((s) => s.name === track.subjectName) || SUBJECT_PRESETS[0];
  const now = new Date().toISOString();

  return {
    id: `plan_${Date.now()}`,
    createdAt: now,
    updatedAt: now,
    educationLevel: 'thpt',
    schoolName: options?.schoolName || 'TRƯỜNG THPT HUỲNH TẤN PHÁT',
    departmentName: preset.department,
    teacherName: options?.teacherName || 'Bồ Công Lâm',
    subjectName: track.subjectName,
    gradeLevel: grade,
    lessonTitle: topic.title,
    ppctPeriod: undefined,
    executionWeek: 1,
    periodCount: 1,
    layoutStyle: options?.layoutStyle || 'steps_table',
    showDigitalAiComp: true,
    showReflection: true,
    showSignatures: true,
    objKnowledge: `- ${topic.objectives}\n- Nhận biết được các lỗi sai thường gặp và cách phối hợp an toàn trong tập luyện Bóng rổ ${grade}.`,
    objGeneralComp:
      '- Tự chủ và tự học: Chủ động quan sát kĩ thuật mẫu, tự điều chỉnh động tác và lượng vận động phù hợp.\n- Giao tiếp và hợp tác: Phối hợp nhịp nhàng với đồng đội theo nhóm 3–5 người trong bài tập chiến thuật và thi đấu tập.\n- Giải quyết vấn đề và sáng tạo: Linh hoạt lựa chọn phương án xử lí tình huống tấn công, phòng thủ trên sân.',
    objSpecificComp: preset.specificCompTemplate,
    objDigitalAiComp:
      '- Năng lực số: Sử dụng video phân tích kĩ thuật – chiến thuật và bảng thống kê hiệu suất cá nhân.\n- Năng lực AI: Khai thác công cụ AI hỗ trợ biên soạn giáo án CV 5512 và cá nhân hóa bài tập bổ trợ.',
    objQualities:
      '- Chăm chỉ, tích cực rèn luyện thể lực và kĩ chiến thuật nâng cao.\n- Trung thực, tôn trọng luật thi đấu FIBA 2018 và tinh thần đồng đội.',
    equipTeacher: preset.equipTeacherDefault,
    equipStudent: preset.equipStudentDefault,
    activities: [
      {
        id: 'act_1',
        title: 'Hoạt động 1: Mở đầu (Khởi động & Xác định nhiệm vụ)',
        duration: 8,
        objective: `- Làm nóng cơ thể, tăng độ linh hoạt khớp cổ tay, vai, gối, cổ chân phòng tránh chấn thương.\n- Xác định rõ mục tiêu bài học Bóng rổ ${grade}.`,
        content: `- Nhận lớp, kiểm tra sĩ số, trang phục và tình hình sức khỏe học sinh.\n- Khởi động chung & chuyên môn với bóng.\n- Trò chơi khởi động: ${topic.warmupGame}.`,
        product: '- Học sinh hoàn thành bài khởi động đủ biên độ, sẵn sàng về tâm lí và thể lực.',
        step1: '- GV phổ biến mục tiêu tiết học, hướng dẫn cán sự điều khiển khởi động và phổ biến luật trò chơi.',
        step2: '- HS thực hiện khởi động các khớp, chạy di chuyển và tham gia trò chơi khởi động theo nhóm.',
        step3: '- GV kiểm tra nhanh tình trạng thể lực, nhắc lại trọng tâm an toàn trước khi vào nội dung chính.',
        step4: '- GV nhận xét phần khởi động và chuyển đội hình sang Hoạt động 2.',
      },
      {
        id: 'act_2',
        title: 'Hoạt động 2: Hình thành kiến thức mới',
        duration: 10,
        objective: `- Học sinh hiểu rõ nguyên lí kĩ thuật / chiến thuật trọng tâm của bài "${topic.title}".`,
        content: `- Phân tích cấu trúc kĩ thuật, phối hợp chiến thuật và điều luật liên quan.\n- Quan sát GV làm mẫu toàn phần, phân đoạn và phân tích lỗi sai thường gặp.`,
        product: '- Học sinh trình bày được nguyên lí động tác/vị trí di chuyển và mô phỏng đúng nhịp.',
        step1: '- GV giảng giải ngắn gọn nguyên lí, sơ đồ di chuyển trên sân và trực tiếp làm mẫu chuẩn 2 lần.',
        step2: '- HS quan sát, thảo luận nhanh theo nhóm và thực hiện mô phỏng chậm không bóng/có bóng.',
        step3: '- GV mời 2–3 HS hoặc 1 nhóm thực hiện mẫu; lớp quan sát nhận xét điểm đúng và lỗi cần sửa.',
        step4: '- GV chốt trọng tâm kĩ chiến thuật và lưu ý an toàn khi tăng tốc độ thực hành.',
      },
      {
        id: 'act_3',
        title: 'Hoạt động 3: Luyện tập phân hóa',
        duration: 20,
        objective: '- Củng cố kĩ năng vận động, nâng cao độ chính xác và khả năng phối hợp nhóm theo năng lực.',
        content: topic.drills.map((d) => `- ${d}.`).join('\n') + '\n- Phân hóa nhóm tập theo trình độ và vị trí trên sân.',
        product: '- Học sinh hoàn thành đủ số lượt lặp lại và cải thiện rõ rệt tốc độ/hiệu quả phối hợp.',
        step1: '- GV chia khu vực sân tập theo nhóm trình độ, giao chỉ tiêu lượt tập và phân công nhóm trưởng.',
        step2: '- HS luyện tập tuần tự từ động tác cá nhân → phối hợp nhóm → tình huống có người kèm.',
        step3: '- GV quan sát trực tiếp, sửa lỗi kịp thời; các nhóm tự góp ý rút kinh nghiệm giữa các lượt.',
        step4: '- GV đánh giá tiến độ hoàn thành của từng nhóm trước khi bước vào phần vận dụng.',
      },
      {
        id: 'act_4',
        title: 'Hoạt động 4: Vận dụng, trò chơi bổ trợ & Hồi tĩnh',
        duration: 7,
        objective: '- Vận dụng kĩ chiến thuật vào tình huống trò chơi/đấu tập và thả lỏng hồi tĩnh.',
        content: `- Trò chơi / Đấu tập bổ trợ: ${topic.supplementaryGame}.\n- Câu hỏi vận dụng:\n  + ${topic.applicationQuestions.join('\n  + ')}\n- Thả lỏng cơ bắp, hít thở sâu và nhận xét tiết học.`,
        product: '- Kết quả thi đua nhóm và mức độ hiểu bài qua phần trả lời câu hỏi vận dụng.',
        step1: '- GV phổ biến luật trò chơi/đấu tập an toàn và đặt câu hỏi vận dụng thực tiễn.',
        step2: '- HS tham gia thi đua hào hứng; sau đó thực hiện thả lỏng tích cực toàn thân.',
        step3: '- GV gọi 1–2 HS trả lời nhanh câu hỏi vận dụng; các tổ tự nhận xét thái độ luyện tập.',
        step4: '- GV tổng kết tiết học, giao bài tập tự rèn luyện và hướng dẫn chuẩn bị cho tiết sau.',
      },
    ],
    reflectionNote: `Khung giáo án định hướng Bóng rổ ${grade} (CV 5512 THPT). Giáo viên có thể điều chỉnh chi tiết hoặc dùng AI Soạn giáo án để bổ sung theo đặc thù lớp học.`,
    approverTitle: 'TỔ TRƯỞNG CHUYÊN MÔN',
    approverName: 'Nguyễn Thị Hoa',
    approvalDate: 'Ngày ..... tháng ..... năm 2026',
  };
}

export const TECHNIQUE_GUIDES: TechniqueGuide[] = [
  {
    id: 'tech_move',
    code: 'CD2-B1a',
    title: 'Kĩ thuật chạy trượt ngang (Phòng thủ)',
    topic: 'Chủ đề 2 · Bài 1',
    periodsRange: 'Tiết 1 – 11',
    durationSec: 6,
    keyMetrics: ['Hai chân rộng hơn vai', 'Trọng tâm thấp ổn định', 'Không bắt chéo chân'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Hai chân đứng song song rộng hơn vai, hai gối khuỵu hạ thấp trọng tâm, lưng thẳng tự nhiên hơi ngả về trước, hai tay co hoặc mở tự nhiên trước thân, mắt quan sát hướng di chuyển.',
        cuePoints: [
          'Trọng lượng cơ thể dồn đều lên nửa trước hai bàn chân',
          'Giữ lưng thẳng tự nhiên, không gù lưng',
        ],
      },
      {
        id: 'action',
        label: '2. Thực hiện động tác',
        description:
          'Muốn trượt ngang sang bên nào thì bước chân bên đó sang ngang một bước vừa phải, đồng thời đạp mạnh chân còn lại kéo trượt sát theo về khoảng cách rộng hơn vai. Luôn giữ trọng tâm thấp ổn định, không nhấp nhô lên xuống, không chạm gót hay bắt chéo chân.',
        cuePoints: [
          'Đầu và hông giữ ngang bằng, không nhấp nhô theo bước trượt',
          'Mũi hai bàn chân luôn hướng về phía trước',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Dừng thăng bằng vững vàng ở tư thế chuẩn bị hạ thấp trọng tâm, sẵn sàng đổi hướng trượt ngang hoặc phối hợp các động tác phòng thủ tiếp theo.',
        cuePoints: ['Giữ khoảng cách hai chân tối thiểu bằng vai để giữ thăng bằng'],
      },
    ],
    commonErrors: [
      {
        error: 'Nhấp nhô trọng tâm lên xuống khi trượt ngang',
        cause: 'Duỗi thẳng khớp gối sau mỗi bước trượt',
        fix: 'Tập trượt ngang chậm dọc đường biên sân, giữ hai gối luôn khuỵu ổn định trong suốt quãng đường',
      },
      {
        error: 'Bắt chéo chân hoặc hai bàn chân chạm nhau khi trượt nhanh',
        cause: 'Bước chân sau kéo sát quá mức hoặc bước quá dài',
        fix: 'Tập bước nhịp 1–2 chậm rãi để duy trì độ rộng hai chân luôn lớn hơn vai',
      },
    ],
    sgkDrills: [
      'Bài tập 1 (SGK): Tại chỗ thực hiện tư thế chuẩn bị trượt ngang phòng thủ',
      'Bài tập 2 (SGK): Trượt ngang phòng thủ dọc đường biên cuối sân theo hiệu lệnh',
      'Bài tập 3 (SGK): Luân phiên chạy đổi hướng và trượt ngang phòng thủ',
      'Trò chơi bổ trợ (SGK): Cua nào nhanh hơn (trượt ngang vòng qua cọc nón cự li 16m)',
    ],
  },
  {
    id: 'tech_zigzag',
    code: 'CD2-B1b',
    title: 'Kĩ thuật chạy đổi hướng ziczac (Tấn công)',
    topic: 'Chủ đề 2 · Bài 1',
    periodsRange: 'Tiết 1 – 11',
    durationSec: 6.5,
    keyMetrics: ['Đặt chân ngoài làm trụ', 'Hạ thấp trọng tâm', 'Đổi hướng liên tục'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị & Chạy tăng tốc',
        description:
          'Từ tư thế chuẩn bị (đứng chân trước chân sau hoặc hai chân rộng bằng vai, gối hơi khuỵu, thân trên hơi ngả trước), thực hiện chạy tiến về phía trước bằng nửa trước bàn chân, đánh tay nhịp nhàng theo bước chạy.',
        cuePoints: [
          'Mắt quan sát thẳng hướng chạy phía trước',
          'Thân người hơi ngả về trước giữ thăng bằng khi tăng tốc',
        ],
      },
      {
        id: 'action',
        label: '2. Đạp trụ – Đổi hướng chạy ziczac',
        description:
          'Khi muốn đổi hướng sang bên nào, đặt mạnh bàn chân bên phía đối diện (chân ngoài) xuống sân kết hợp hạ thấp trọng tâm; xoay thân người theo hướng mới rồi đạp mạnh chân trụ phối hợp đánh tay chạy tiếp theo đường ziczac.',
        cuePoints: [
          'Đổi hướng sang trái thì đặt chân phải làm trụ (và ngược lại)',
          'Hạ thấp trọng tâm tại điểm đổi hướng giúp chuyển hướng nhanh, vững',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Sau các nhịp chạy đổi hướng (trái 3 bước – phải 3 bước), giảm tốc độ dừng thăng bằng ở tư thế chuẩn bị, sẵn sàng bắt bóng, dẫn bóng hoặc phối hợp kĩ thuật tấn công.',
        cuePoints: ['Giữ đầu ngẩng tự nhiên quan sát sân khi kết thúc nhịp chạy'],
      },
    ],
    commonErrors: [
      {
        error: 'Không hạ thấp trọng tâm khi chuyển hướng làm người bị lao theo quán tính',
        cause: 'Thân trên ngả thẳng đứng và gối không khuỵu khi đặt chân trụ',
        fix: 'Tập chậm theo nhịp trái 3 bước – phải 3 bước, chủ động khuỵu gối hạ hông rõ ở mỗi điểm đổi hướng',
      },
      {
        error: 'Đặt chân trụ chưa vững hoặc đổi hướng không dứt khoát',
        cause: 'Chưa dùng lực đạp từ chân bên đối diện hướng chuyển',
        fix: 'Tập chạy đổi hướng chậm theo vạch kẻ sân trước khi tăng dần tốc độ qua cọc nón',
      },
    ],
    sgkDrills: [
      'Bài tập 1 (SGK): Chạy đổi hướng theo đường ziczac (trái 3 bước, phải 3 bước đến hết sân)',
      'Bài tập 2 (SGK): Luân phiên chạy đổi hướng và trượt ngang phòng thủ theo hiệu lệnh',
      'Bài tập 3 (SGK): Chạy đổi hướng theo nhóm 5–6 người hoặc đồng loạt qua cọc chuẩn',
      'Trò chơi bổ trợ (SGK): Chim về tổ (di chuyển đổi hướng nhanh vào vòng tròn)',
    ],
  },
  {
    id: 'tech_dribble',
    code: 'CD2-B2',
    title: 'Kĩ thuật dẫn bóng tại chỗ & Di chuyển',
    topic: 'Chủ đề 2 · Bài 2',
    periodsRange: 'Tiết 12 – 20',
    durationSec: 6,
    keyMetrics: ['Tiếp xúc ngón & chai tay', 'Nảy ngang thắt lưng', 'Mắt nhìn về trước'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Đứng chân trước chân sau (chân bên tay dẫn bóng đặt sau), hai gối hơi khuỵu, thân trên hơi ngả trước; bàn tay dẫn bóng xòe rộng tự nhiên đặt trên bóng, tay còn lại co tự nhiên yểm hộ, mắt nhìn về trước.',
        cuePoints: [
          'Không cúi đầu nhìn chằm chằm xuống bóng',
          'Bàn tay dẫn bóng mở rộng các ngón tự nhiên',
        ],
      },
      {
        id: 'action',
        label: '2. Thực hiện động tác',
        description:
          'Dùng lực phối hợp từ cẳng tay và cổ tay gập duỗi nhịp nhàng ấn bóng xuống sân. Chỉ tiếp xúc bóng bằng các ngón tay và phần chai tay, lòng bàn tay không chạm bóng. Độ nảy của bóng từ ngang gối đến ngang thắt lưng.',
        cuePoints: [
          'Điểm tiếp xúc bóng ở ngang bàn chân trước và phía ngoài bàn chân sau',
          'Không vỗ hoặc đập mạnh bằng lòng bàn tay',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Thu bóng bằng hai tay về trước thân ngang thắt lưng, giữ thăng bằng chuẩn bị chuyền hoặc ném rổ (lưu ý không dẫn bóng lần thứ hai sau khi đã dừng bóng bằng hai tay).',
        cuePoints: ['Hai tay giữ chắc hai bên bóng', 'Mắt quan sát đồng đội và rổ'],
      },
    ],
    commonErrors: [
      {
        error: 'Dùng lòng bàn tay đập bóng phát ra tiếng kêu to',
        cause: 'Chưa xòe rộng các ngón tay và cổ tay còn cứng',
        fix: 'Tập dẫn bóng tại chỗ với tốc độ chậm, cảm nhận lực ấn bóng bằng đầu ngón tay và phần chai tay',
      },
      {
        error: 'Cúi đầu nhìn xuống bóng khi dẫn bóng di chuyển',
        cause: 'Chưa quen cảm giác điều khiển độ nảy bóng',
        fix: 'Tập dẫn bóng tại chỗ kết hợp mắt nhìn thẳng phía trước trước khi dẫn bóng tiến về trước',
      },
    ],
    sgkDrills: [
      'Bài tập 1 (SGK): Dẫn bóng tại chỗ nhanh bằng tay thuận',
      'Bài tập 2 (SGK): Dẫn bóng tại chỗ nhanh bằng tay không thuận',
      'Bài tập 3 (SGK): Dẫn bóng tại chỗ luân phiên hai tay',
      'Bài tập 4 (SGK): Dẫn bóng di chuyển tiến về phía trước bằng tay thuận',
      'Bài tập 5 (SGK): Dẫn bóng di chuyển tiến về phía trước bằng tay không thuận',
      'Bài tập 6 (SGK): Dẫn bóng di chuyển kết hợp đổi tay liên tục với tốc độ tăng dần',
      'Trò chơi bổ trợ (SGK): Vượt chướng ngại vật (dẫn bóng dích dắc qua 5 cọc nón)',
    ],
  },
  {
    id: 'tech_pass',
    code: 'CD2-B3',
    title: 'Kĩ thuật bắt & Chuyền bóng bằng hai tay trước ngực',
    topic: 'Chủ đề 2 · Bài 3',
    periodsRange: 'Tiết 22 – 30',
    durationSec: 6,
    keyMetrics: ['Hai tay hình phễu bắt bóng', 'Co tay hoãn xung về bụng', 'Miết ngón tay đẩy bóng'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Khi bắt bóng: hai tay vươn ra đón bóng, các ngón tay xòe rộng tạo hình phễu (đường kính nhỏ hơn bóng). Khi chuyền bóng: đứng chân trước chân sau, hai tay cầm bóng tự nhiên trước bụng, khuỷu tay khép tự nhiên, mắt nhìn mục tiêu.',
        cuePoints: [
          'Hai ngón cái hướng vào nhau khi chuẩn bị đón bóng',
          'Khuỷu tay khép tự nhiên sát thân, không dang rộng',
        ],
      },
      {
        id: 'action',
        label: '2. Thực hiện động tác',
        description:
          'Bắt bóng: khi bóng chạm đầu ngón tay và phần chai tay, nhanh chóng nắm bóng đồng thời co khuỷu tay hoãn xung kéo bóng về trước bụng. Chuyền bóng: đưa bóng theo vòng cung từ dưới lên trước ngực, chân sau bước lên phối hợp duỗi thẳng hai tay đẩy bóng đi tầm ngực đồng đội, miết các ngón tay khi bóng rời tay.',
        cuePoints: [
          'Hoãn xung nhịp nhàng bằng cách thu tay về khi bắt bóng',
          'Bóng bay thẳng tầm ngực người nhận',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Sau khi bóng rời tay, hai cánh tay duỗi thẳng tự nhiên về hướng chuyền (hai lòng bàn tay hơi xoay ra ngoài, ngón cái hướng xuống dưới), sau đó thả lỏng chuẩn bị đón bóng tiếp theo.',
        cuePoints: ['Giữ thăng bằng sau khi bước chân phối hợp lực chuyền'],
      },
    ],
    commonErrors: [
      {
        error: 'Tay cứng khi đón bóng làm bóng bật ra ngoài',
        cause: 'Không co khuỷu tay hoãn xung khi bóng tiếp xúc hai bàn tay',
        fix: 'Tập bắt bóng cự li gần theo cặp, chú ý thu tay kéo bóng về trước bụng ngay khi chạm bóng',
      },
      {
        error: 'Bóng bay quá cao hoặc chúc xuống sàn',
        cause: 'Điểm thả bóng không ngang tầm ngực hoặc lực đẩy hai tay không đều',
        fix: 'Tập chuyền bóng vào điểm ngang ngực trên tường hoặc theo cặp cự li 3–4m',
      },
    ],
    sgkDrills: [
      'Bài tập 1 (SGK): Mô phỏng động tác dẫn bóng tại chỗ, dừng lại bắt bóng và chuyền hai tay trước ngực',
      'Bài tập 2 (SGK): Mô phỏng động tác dẫn bóng di chuyển, dừng lại bắt bóng và chuyền hai tay trước ngực',
      'Bài tập 3 (SGK): Dẫn bóng tại chỗ, bắt bóng và chuyền bóng bằng hai tay trước ngực theo cặp',
      'Bài tập 4 (SGK): Dẫn bóng di chuyển, dừng lại bắt bóng và chuyền hai tay trước ngực theo cặp',
      'Bài tập 5 (SGK): Chuyền bóng bằng hai tay trước ngực sau khi dẫn bóng tại chỗ',
      'Bài tập 6 (SGK): Chuyền bóng bằng hai tay trước ngực sau khi dẫn bóng di chuyển',
      'Trò chơi bổ trợ (SGK): Ai chuyền nhanh hơn (chuyền bật tường và bắt bóng trong 30 giây)',
    ],
  },
  {
    id: 'tech_setshot',
    code: 'CD3-B1',
    title: 'Kĩ thuật tại chỗ ném rổ bằng một tay trên vai',
    topic: 'Chủ đề 3 · Bài 1',
    periodsRange: 'Tiết 32 – 43',
    durationSec: 7,
    keyMetrics: ['Chân bên tay ném đứng trước', 'Góc vươn tay 45°–60°', 'Cổ tay miết tạo xoáy ngược'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Chân cùng bên tay ném đứng trước, chân kia đặt sau ngang khoảng nửa bàn chân, hai gối hơi khuỵu. Hai tay giữ bóng tự nhiên ngang thắt lưng, mũi chân trước – đầu gối – vai – khuỷu tay ném hướng thẳng về phía rổ.',
        cuePoints: [
          'Giữ bóng thoải mái bằng ngón tay và phần chai tay',
          'Mắt hướng về mục tiêu rổ',
        ],
      },
      {
        id: 'action',
        label: '2. Thực hiện động tác',
        description:
          'Đưa bóng lên phía trên vai bên tay ném (tay ném đỡ phía dưới bóng, tay phụ đặt bên cạnh giữ thăng bằng tạo hình chữ "T", không che tầm mắt). Phối hợp đạp thẳng hai chân và vươn tay ném lên cao chếch trước (45°–60°); khi tay gần duỗi thẳng, gập nhanh cổ tay miết các ngón cái – trỏ – giữa đẩy bóng bay theo đường vòng cung về rổ.',
        cuePoints: [
          'Lòng bàn tay không chạm vào bóng khi đỡ bóng trên vai',
          'Đạp chân và vươn tay phối hợp liên tục, không ngắt quãng',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Thân người vươn thẳng (hai gót có thể hơi kiễng nhẹ, không nhảy rời sàn), cánh tay ném duỗi thẳng hướng theo rổ, cổ tay gập mềm tạo độ xoáy ngược cho bóng bay vào rổ.',
        cuePoints: ['Giữ cổ tay gập hướng theo quỹ đạo bóng sau khi bóng rời tay'],
      },
    ],
    commonErrors: [
      {
        error: 'Khuỷu tay ném dang ngang làm bóng bay lệch hướng rổ',
        cause: 'Trục vai – khuỷu tay – bàn tay không thẳng hướng về phía rổ',
        fix: 'Tập mô phỏng không bóng kiểm tra khuỷu tay ném khép hướng thẳng về rổ trước khi tập có bóng',
      },
      {
        error: 'Quỹ đạo bóng bay thấp và phẳng',
        cause: 'Đẩy bóng thẳng về phía trước thay vì vươn tay lên cao góc 45°–60°',
        fix: 'Tập ném bóng ở cự li gần 3–4m, chú ý vươn cao cánh tay và gập cổ tay mềm khi thả bóng',
      },
    ],
    sgkDrills: [
      'Bài tập 1 (SGK): Mô phỏng động tác cầm bóng ở tư thế chuẩn bị ném rổ',
      'Bài tập 2 (SGK): Mô phỏng động tác tại chỗ ném rổ một tay trên vai (từng bước)',
      'Bài tập 3 (SGK): Mô phỏng động tác tại chỗ ném rổ hoàn chỉnh',
      'Bài tập 4 (SGK): Dẫn bóng và bắt bóng về tư thế chuẩn bị ném rổ',
      'Bài tập 5 (SGK): Thực hiện động tác tại chỗ ném rổ không bóng',
      'Bài tập 6 (SGK): Tại chỗ ném rổ có bóng theo cặp đôi và nhóm 5–6 người quanh vạch ném phạt',
      'Trò chơi bổ trợ (SGK): Ai nhanh hơn (cặp đôi chuyền và ném rổ tại vạch ném phạt trong 30 giây)',
    ],
  },
  {
    id: 'tech_dribble_shot',
    code: 'CD3-B2',
    title: 'Phối hợp kĩ thuật dẫn bóng tại chỗ và ném rổ',
    topic: 'Chủ đề 3 · Bài 2',
    periodsRange: 'Tiết 44 – 55',
    durationSec: 7,
    keyMetrics: ['Dẫn 1–2 nhịp tại chỗ', 'Chân tay ném đứng trước', 'Thực hiện trong 5 giây'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Đứng ở tư thế chuẩn bị tại chỗ ném rổ (chân cùng bên tay ném đứng trước), hai gối hơi khuỵu, hai tay giữ bóng tự nhiên ngang thắt lưng, mắt hướng về rổ.',
        cuePoints: ['Giữ vị trí hai chân ổn định ngay từ đầu để thuận lợi chuyển sang ném rổ'],
      },
      {
        id: 'action',
        label: '2. Thực hiện động tác',
        description:
          'Thực hiện dẫn bóng tại chỗ 1–2 lần nhịp nhàng, sau đó bắt thu bóng bằng hai tay đưa nhanh lên vai về tư thế ném rổ và lập tức đạp chân, vươn tay thực hiện kĩ thuật tại chỗ ném rổ một tay trên vai.',
        cuePoints: [
          'Chuyển tiếp liên tục từ bắt bóng sang đưa bóng lên vai ném rổ',
          'Tuân thủ quy định luật 5 giây khi giữ bóng ném phạt/bị kèm',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Bóng rời tay có độ xoáy ngược theo đường vòng cung hướng vào rổ, thân người giữ thăng bằng tại chỗ, mắt theo dõi đường bay của bóng.',
        cuePoints: ['Giữ thăng bằng tại chỗ, không bước chân phạm luật'],
      },
    ],
    commonErrors: [
      {
        error: 'Chân bị di chuyển lung tung khi dẫn bóng làm mất tư thế ném rổ',
        cause: 'Không giữ cố định chân bên tay ném ở phía trước khi nhồi bóng tại chỗ',
        fix: 'Đứng đúng chân trước chân sau cố định, dẫn 1–2 nhịp nhẹ rồi thu bóng lên vai ném rổ ngay',
      },
    ],
    sgkDrills: [
      'Bài tập 1 (SGK): Mô phỏng phối hợp dẫn bóng tại chỗ và tại chỗ ném rổ một tay trên vai',
      'Bài tập 2 (SGK): Dẫn bóng tại chỗ 1–2 lần rồi bắt bóng ném rổ một tay trên vai',
      'Bài tập 3 (SGK): Bắt bóng, dẫn bóng tại chỗ rồi ném rổ',
      'Bài tập 4 (SGK): Di chuyển đến bắt bóng, dẫn bóng tại chỗ rồi ném rổ',
      'Bài tập 5 (SGK): Dẫn bóng di chuyển, dừng lại bắt bóng và ném rổ',
      'Bài tập 6 (SGK): Bắt bóng, dẫn bóng di chuyển 4–5m, dừng lại ném rổ',
      'Trò chơi bổ trợ (SGK): Đội nào ghi điểm nhiều hơn',
    ],
  },
  {
    id: 'tech_layup',
    code: 'CD3-B3',
    title: 'Phối hợp kĩ thuật di chuyển ném rổ bằng một tay trên vai',
    topic: 'Chủ đề 3 · Bài 3',
    periodsRange: 'Tiết 56 – 68',
    durationSec: 8,
    keyMetrics: ['Bước 1 dài – Bước 2 ngắn bật cao', 'Ném ở điểm cao nhất', 'Tiếp đất hai chân hoãn xung'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị & Bắt bước 1',
        description:
          'Khi đang dẫn bóng hoặc di chuyển tiến về rổ: vừa bắt bóng bằng hai tay vừa bước dài và thấp chân cùng bên tay ném (với tay ném phải thì bước 1 là chân phải), giữ bóng gọn ngang thắt lưng.',
        cuePoints: ['Bắt bóng dứt khoát đúng nhịp bước 1 chạm sàn'],
      },
      {
        id: 'action',
        label: '2. Bước 2 & Bật nhảy ném rổ',
        description:
          'Bước tiếp chân còn lại (chân trái) ngắn hơn bước 1, nhanh chóng hạ trọng tâm giậm nhảy mạnh bật cao thẳng lên, đồng thời nâng gối chân phải và đưa bóng lên cao. Khi lên tới điểm cao nhất, thả tay phụ và miết tay ném rổ một tay trên vai vào bảng rổ hoặc trực tiếp vào vành rổ.',
        cuePoints: [
          'Nhịp chân rõ ràng: Bước 1 dài (Phải) – Bước 2 ngắn (Trái) – Bật cao',
          'Đưa bóng rời tay tại điểm cao nhất khi ở trên không',
        ],
      },
      {
        id: 'finish',
        label: '3. Kết thúc & Tiếp đất hoãn xung',
        description:
          'Tiếp đất bằng cả hai chân gần vị trí giậm nhảy, nhanh chóng khuỵu hai gối để hoãn xung giữ thăng bằng và đảm bảo an toàn khớp gối, cổ chân.',
        cuePoints: ['Tiếp đất bằng nửa trước bàn chân rồi chuyển xuống cả bàn chân'],
      },
    ],
    commonErrors: [
      {
        error: 'Phạm luật chạy bước (bước quá 2 bước khi cầm bóng)',
        cause: 'Chưa xác định đúng chân bắt bóng (bước 1) trước khi thực hiện bước giậm nhảy',
        fix: 'Tập chậm không bóng rồi có bóng theo nhịp đếm "Phải (bắt) – Trái (giậm) – Bật ném"',
      },
      {
        error: 'Bật nhảy lao dài về phía trước thay vì bật lên cao',
        cause: 'Bước 2 quá dài và thiếu động tác nâng đùi lên cao khi giậm nhảy',
        fix: 'Rút ngắn bước 2, phối hợp nâng đùi chân bên tay ném hướng thẳng lên cao để giảm đà ngang',
      },
    ],
    sgkDrills: [
      'Bài tập 1 (SGK): Mô phỏng động tác bắt bước hai bước ném rổ từ tư thế chuẩn bị',
      'Bài tập 2 (SGK): Dẫn bóng tại chỗ và thực hiện bắt bước, bật nhảy đúng chân',
      'Bài tập 3 (SGK): Mô phỏng dẫn bóng di chuyển thực hiện hai bước ném rổ',
      'Bài tập 4 (SGK): Dẫn bóng tại chỗ, bắt hai bước ném rổ một tay trên vai',
      'Bài tập 5 (SGK): Dẫn bóng di chuyển, thực hiện hai bước ném rổ một tay trên vai',
      'Bài tập 6 (SGK): Di chuyển nhận bóng từ góc giữa sân thực hiện hai bước ném rổ',
      'Trò chơi bổ trợ (SGK): Ai ném rổ nhanh hơn',
    ],
  },
];

export const DEFAULT_RUBRICS: EvaluationRubric[] = [
  {
    id: 'rubric_move',
    title: 'Phiếu đánh giá Kĩ thuật Di chuyển (Đổi hướng & Trượt ngang)',
    subject: 'Giáo dục thể chất (Bóng rổ 10)',
    techniqueTag: 'Chủ đề 2 · Bài 1',
    criteria: [
      {
        id: 'c1',
        name: 'Tư thế trọng tâm & Chân trụ khi đổi hướng',
        weight: 35,
        levels: {
          excellent: 'Hạ thấp trọng tâm ổn định (~120°), đạp chân trụ dứt khoát xoay người đúng góc.',
          good: 'Hạ trọng tâm tương đối tốt, đổi hướng khá nhanh, thỉnh thoảng hơi cao người.',
          pass: 'Thực hiện được đổi hướng nhưng nhịp đạp chân trụ còn chậm, trọng tâm chưa đều.',
          fail: 'Đứng thẳng gối, trượt chân hoặc mất thăng bằng khi đổi hướng.',
        },
      },
      {
        id: 'c2',
        name: 'Kĩ thuật trượt ngang phòng thủ',
        weight: 35,
        levels: {
          excellent: 'Trượt nối tiếp nhịp nhàng, không chụm/chéo chân, đầu ổn định không nhấp nhô.',
          good: 'Trượt đúng biên độ, giữ khoảng cách chân tốt, còn nhấp nhô nhẹ khi tăng tốc.',
          pass: 'Trượt được hết cự li 15m nhưng nhịp chân đôi lúc bị chậm hoặc chụm gót.',
          fail: 'Chạy ngang hoặc bắt chéo chân liên tục trong khi trượt.',
        },
      },
      {
        id: 'c3',
        name: 'Quan sát, tốc độ & Ý thức tập luyện',
        weight: 30,
        levels: {
          excellent: 'Mắt quan sát tốt, phản ứng nhanh theo hiệu lệnh, phối hợp tích cực với nhóm.',
          good: 'Phản ứng kịp thời, hoàn thành đủ số lượt tập với thái độ tự giác.',
          pass: 'Hoàn thành bài tập ở mức cơ bản, cần nhắc nhở nhẹ về tốc độ.',
          fail: 'Thiếu tập trung, không hoàn thành đủ lượt di chuyển quy định.',
        },
      },
    ],
  },
  {
    id: 'rubric_dribble_pass',
    title: 'Phiếu đánh giá Kĩ thuật Dẫn bóng & Chuyền hai tay trước ngực',
    subject: 'Giáo dục thể chất (Bóng rổ 10)',
    techniqueTag: 'Chủ đề 2 · Bài 2 & 3',
    criteria: [
      {
        id: 'c1',
        name: 'Điểm tiếp xúc bóng & Độ nảy khi dẫn bóng',
        weight: 35,
        levels: {
          excellent: 'Chỉ tiếp xúc bằng ngón tay và chai tay, lòng bàn tay không chạm bóng, nảy ngang thắt lưng.',
          good: 'Tiếp xúc ngón tay tốt bằng tay thuận, tay không thuận kiểm soát khá ổn định.',
          pass: 'Dẫn được bóng di chuyển thẳng nhưng thỉnh thoảng chạm lòng bàn tay hoặc nhìn bóng.',
          fail: 'Đập bóng bằng lòng bàn tay, mất kiểm soát bóng hoặc dẫn bóng bằng hai tay.',
        },
      },
      {
        id: 'c2',
        name: 'Kĩ thuật bắt & chuyền bóng hai tay trước ngực',
        weight: 35,
        levels: {
          excellent: 'Tạo tay hình phễu hoãn xung êm, miết ngón cái đẩy bóng thẳng tầm ngực đồng đội.',
          good: 'Bắt và chuyền đúng hình tay, quỹ đạo bóng ổn định ở cự li 4–5m.',
          pass: 'Bắt được bóng nhưng hoãn xung chưa sâu, chuyền bóng còn hơi cao hoặc hơi nhẹ.',
          fail: 'Bắt bóng bật tay ra ngoài, chuyền sai tư thế hoặc không tới mục tiêu.',
        },
      },
      {
        id: 'c3',
        name: 'Khả năng yểm hộ, quan sát sân & Tuân thủ luật',
        weight: 30,
        levels: {
          excellent: 'Mắt nhìn bao quát sân, tay phụ yểm hộ tốt, không phạm luật dẫn bóng hai lần.',
          good: 'Quan sát được phía trước, hạn chế nhìn bóng, chấp hành tốt luật tập.',
          pass: 'Còn cúi nhìn bóng khi chuyển hướng nhưng không vi phạm lỗi dẫn bóng.',
          fail: 'Thường xuyên phạm luật dẫn bóng lần hai hoặc ôm bóng chạy.',
        },
      },
    ],
  },
  {
    id: 'rubric_shooting',
    title: 'Phiếu đánh giá Kĩ thuật Ném rổ một tay trên vai & Hai bước ném rổ',
    subject: 'Giáo dục thể chất (Bóng rổ 10)',
    techniqueTag: 'Chủ đề 3 · Bài 1, 2, 3',
    criteria: [
      {
        id: 'c1',
        name: 'Hình tay cầm bóng (chữ T) & Góc vươn tay 45°–60°',
        weight: 35,
        levels: {
          excellent: 'Cầm bóng chuẩn trên chai tay và ngón tay, tay phụ tạo chữ T, kết thúc miết tay xoáy ngược góc 45°–60°.',
          good: 'Tư thế đặt bóng trên vai đúng trục, cổ tay gập dứt khoát khi bóng rời tay.',
          pass: 'Đặt bóng đúng vai nhưng tay phụ còn tì lực hoặc góc ném hơi phẳng.',
          fail: 'Đẩy bóng bằng hai tay hoặc lòng bàn tay úp sấp vào bóng.',
        },
      },
      {
        id: 'c2',
        name: 'Nhịp hai bước ném rổ & Luật chạy bước',
        weight: 35,
        levels: {
          excellent: 'Đúng nhịp Phải dài – Trái ngắn bật cao nhất mới ném, tiếp đất hai chân hoãn xung chuẩn.',
          good: 'Đúng trình tự hai bước không phạm luật chạy bước, bật nhảy khá cao.',
          pass: 'Thực hiện được hai bước ở tốc độ chậm, độ bật nhảy ở mức trung bình.',
          fail: 'Sai chân giậm nhảy, phạm luật chạy bước (3 bước) hoặc tiếp đất mất thăng bằng.',
        },
      },
      {
        id: 'c3',
        name: 'Hiệu quả ném rổ & Tinh thần đồng đội',
        weight: 30,
        levels: {
          excellent: 'Đạt ≥ 60% tỉ lệ trúng rổ/bảng mục tiêu trong cự li bài tập, tích cực hỗ trợ bạn.',
          good: 'Đạt 40%–59% trúng mục tiêu, quỹ đạo bóng có vòng cung hợp lí.',
          pass: 'Đạt 20%–39% trúng mục tiêu hoặc bóng chạm vành/ô vuông bảng rổ ổn định.',
          fail: 'Ném thiếu lực nhiều lần không chạm vành/bảng và chưa nghiêm túc sửa sai.',
        },
      },
    ],
  },
];
