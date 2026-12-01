import type {
  EducationLevel,
  EvaluationRubric,
  LayoutStyle,
  LessonPlan,
  OutlineTopic,
  PPCTPeriod,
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
    label: 'THPT (Lớp 10–12)',
    docStandard: 'Công văn 5512/BGDĐT-GDTrH',
    defaultGrade: '10',
    defaultMinutes: 45,
  },
  {
    id: 'thcs',
    label: 'THCS (Lớp 6–9)',
    docStandard: 'Công văn 5512/BGDĐT-GDTrH',
    defaultGrade: '8',
    defaultMinutes: 45,
  },
  {
    id: 'tieu_hoc',
    label: 'Tiểu học (Lớp 1–5)',
    docStandard: 'Công văn 2345/BGDĐT-GDTH',
    defaultGrade: '5',
    defaultMinutes: 35,
  },
  {
    id: 'tuy_chinh',
    label: 'Tùy chỉnh linh hoạt',
    docStandard: 'Mẫu chuẩn GDPT 2018 mở rộng',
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
      '- Năng lực chăm sóc sức khỏe: Biết khởi động đúng kĩ thuật các khớp, điều chỉnh lượng vận động phù hợp và đảm bảo an toàn sân tập.\n- Năng lực vận động cơ bản: Thực hiện đúng biên độ, nhịp điệu kĩ thuật động tác Bóng rổ theo yêu cầu cần đạt.\n- Năng lực hoạt động thể dục thể thao: Phối hợp đồng đội trong bài tập nhóm, trò chơi bổ trợ và thi đấu tập.',
    equipTeacherDefault:
      '- Giáo án chuẩn 5512, còi, đồng hồ bấm giờ, 15–20 quả bóng rổ (cỡ 6 nữ, cỡ 7 nam), cọc hình nón, sân bóng rổ 28m × 15m.\n- Tranh kĩ thuật SGK GDTC 10 (KNTT) và thiết bị trình chiếu/máy tính bảng minh họa video động tác.',
    equipStudentDefault:
      '- Trang phục thể thao thoáng mát, giày thể thao bám sân tốt.\n- Tinh thần chủ động, hợp tác cùng bạn tập trong các nhóm 5–6 người.',
  },
  {
    name: 'Giáo dục thể chất (Tự chọn khác)',
    department: 'TỔ: VẬT LÍ - GDTC',
    specificCompTemplate:
      '- Năng lực chăm sóc sức khỏe và vệ sinh tập luyện.\n- Năng lực vận động cơ bản và phát triển tố chất thể lực.\n- Năng lực hợp tác trong trò chơi vận động và thi đấu.',
    equipTeacherDefault: '- Kế hoạch bài dạy, còi, đồng hồ bấm giờ, dụng cụ chuyên môn theo phân môn.',
    equipStudentDefault: '- Trang phục thể thao đúng quy định, giày tập luyện phù hợp.',
  },
  {
    name: 'Ngữ văn',
    department: 'TỔ: NGỮ VĂN',
    specificCompTemplate:
      '- Năng lực ngôn ngữ: Đọc hiểu văn bản theo đặc trưng thể loại, phân tích chi tiết nghệ thuật và viết đoạn/bài văn nghị luận.\n- Năng lực văn học: Cảm thụ giá trị nhân văn, thẩm mĩ của tác phẩm.',
    equipTeacherDefault: '- Kế hoạch bài dạy, SGK, phiếu học tập, máy chiếu, bảng phụ.',
    equipStudentDefault: '- SGK, vở soạn bài, bút dạ và tài liệu tham khảo theo nhóm.',
  },
  {
    name: 'Toán học',
    department: 'TỔ: TOÁN - TIN',
    specificCompTemplate:
      '- Năng lực tư duy và lập luận toán học.\n- Năng lực mô hình hóa toán học và giải quyết vấn đề thực tiễn.\n- Năng lực sử dụng công cụ, phương tiện học toán.',
    equipTeacherDefault: '- Kế hoạch bài dạy, phiếu bài tập phân hóa, máy chiếu, phần mềm GeoGebra.',
    equipStudentDefault: '- SGK, máy tính cầm tay, thước kẻ, compa, vở ghi.',
  },
  {
    name: 'Tiếng Anh',
    department: 'TỔ: NGOẠI NGỮ',
    specificCompTemplate:
      '- Năng lực giao tiếp ngôn ngữ (Listening, Speaking, Reading, Writing) theo chủ điểm.\n- Năng lực hợp tác thảo luận nhóm bằng tiếng Anh.',
    equipTeacherDefault: '- Giáo án, file audio/video, flashcards, bảng tương tác hoặc máy chiếu.',
    equipStudentDefault: '- SGK Global Success, vở ghi, thiết bị tra cứu từ điển khi được phép.',
  },
  {
    name: 'Tin học',
    department: 'TỔ: TOÁN - TIN',
    specificCompTemplate:
      '- Năng lực sử dụng và quản lí các phương tiện công nghệ thông tin.\n- Năng lực ứng xử phù hợp trong môi trường số và giải quyết vấn đề với sự hỗ trợ của CNTT.',
    equipTeacherDefault: '- Phòng máy tính thực hành, máy chiếu, học liệu số và bài tập lập trình.',
    equipStudentDefault: '- SGK, tài khoản thực hành, tệp dữ liệu mẫu.',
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
      if (p === 1 || p === 2) {
        ppctTitle =
          'Sử dụng các yếu tố tự nhiên, dinh dưỡng để rèn luyện sức khỏe và phát triển thể chất / Kỹ thuật di chuyển';
        integrated =
          'Sử dụng các yếu tố tự nhiên (tắm nắng, tắm không khí, tắm nước) và dinh dưỡng để rèn luyện sức khỏe và phát triển thể chất';
      } else if (p === 3 || p === 4) {
        ppctTitle =
          'Sơ lược lịch sử hình thành phát triển môn bóng rổ trên thế giới và Việt Nam / Kỹ thuật di chuyển';
        integrated =
          'Sơ lược lịch sử hình thành phát triển môn bóng rổ trên thế giới (1891 - James Naismith, FIBA) và Việt Nam (VBF, VBA)';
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
        objectives:
          p <= 2
            ? 'Nhận biết vai trò của yếu tố tự nhiên (không khí, nước, ánh sáng) và dinh dưỡng trong rèn luyện thể chất; bước đầu thực hiện tư thế chuẩn bị và kĩ thuật di chuyển đổi hướng.'
            : p <= 4
              ? 'Hiểu sơ lược lịch sử phát triển môn Bóng rổ trên thế giới và Việt Nam; thực hiện kĩ thuật di chuyển đổi hướng và bước đầu làm quen trượt ngang phòng thủ.'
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
        applicationQuestions: [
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
          ? 'Một số điều luật cơ bản về sân tập (28m × 15m, rổ cao 3,05m), dụng cụ (bóng số 7 nam, số 6 nữ) và thi đấu Bóng rổ'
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
        objectives:
          p === 12
            ? 'Nắm kích thước sân, dụng cụ thi đấu theo Luật FIBA 2018; biết cách tiếp xúc bóng bằng ngón tay và chai tay (không chạm lòng bàn tay) khi dẫn bóng tại chỗ.'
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
        applicationQuestions: [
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
          ? 'Một số điều luật cơ bản về cách chơi bóng, tính điểm (1–2–3 điểm), luật dẫn bóng lần hai (Điều 24) và luật 3 giây, 5 giây'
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
        objectives:
          p === 22
            ? 'Hiểu các điều luật chơi bóng cơ bản; thực hiện đúng tư thế tay tạo hình phễu khi bắt bóng (hoãn xung kéo bóng về bụng) và tư thế chuẩn bị chuyền bóng.'
            : 'Thực hiện thuần thục kĩ thuật bắt bóng (hoãn xung) và chuyền bóng bằng hai tay trước ngực (miết ngón tay đẩy bóng thẳng); phối hợp dẫn bóng – bắt – chuyền bóng ăn ý.',
        warmupGame: 'Nhặt bóng tiếp sức (10 quả bóng rải trên sân, chạy nhặt và lăn về vòng tròn trung tâm)',
        drills: [
          'Bài tập 1–2: Mô phỏng động tác dẫn bóng tại chỗ/di chuyển, dừng lại bắt bóng và chuyền bóng bằng hai tay trước ngực',
          'Bài tập 3–4: Dẫn bóng tại chỗ bắt lại bóng và chuyền bóng bằng hai tay trước ngực theo cặp',
          'Bài tập 5–6: Chuyền bóng sau khi dẫn bóng tại chỗ và sau khi dẫn bóng di chuyển',
        ],
        supplementaryGame: 'Ai chuyền nhanh hơn (Đứng cách tường 2m chuyền bật tường và bắt bóng trong 30 giây)',
        applicationQuestions: [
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
          ? 'Một số điều luật cơ bản về luật chạy bước (Điều 25), xác định chân trụ, luật 8 giây, 24 giây và bóng trở về sân sau'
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
        objectives:
          p === 32
            ? 'Nắm vững luật chạy bước và xác định chân trụ; biết cách cầm bóng chữ "T" và đặt bóng trên vai không che mắt.'
            : 'Thực hiện đúng kĩ thuật tại chỗ ném rổ bằng một tay trên vai (đạp chân truyền lực, vươn cao miết bóng rời tay góc 45°–60° tạo độ xoáy ngược) vào tập luyện và đấu tập.',
        warmupGame: 'Mèo bắt chuột (Dẫn bóng xung quanh vòng tròn bán kính 1,80m kết hợp phản xạ quan sát)',
        drills: [
          'Bài tập 1–3: Mô phỏng cầm bóng, động tác ném rổ tại chỗ và động tác hoàn chỉnh',
          'Bài tập 4–5: Dẫn bóng bắt bóng tư thế chuẩn bị; tại chỗ ném rổ không bóng',
          'Bài tập 6: Tại chỗ ném rổ có bóng theo cặp đôi, nhóm 5–6 người quanh vạch ném phạt',
        ],
        supplementaryGame: 'Ai nhanh hơn (Cặp đôi chuyền và ném rổ nhanh tại vạch ném phạt trong 30 giây)',
        applicationQuestions: [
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
          ? 'Một số điều luật cơ bản về nguyên tắc hình trụ (Điều 33), lỗi cá nhân (Điều 34), cầu thủ phạm năm lỗi và lỗi đồng đội (Điều 41)'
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
        objectives:
          'Phối hợp nhịp nhàng 1–2 nhịp dẫn bóng tại chỗ (chân bên tay ném đứng trước) với động tác bắt bóng thu về tư thế chuẩn bị và ném rổ một tay trên vai chính xác, không phạm luật 5 giây.',
        warmupGame: 'Lăn bóng tiếp sức (Dẫn bóng tới cọc chuẩn rồi lăn bóng về vạch xuất phát)',
        drills: [
          'Bài tập 1–2: Mô phỏng và thực hiện dẫn bóng tại chỗ 1–2 lần rồi bắt bóng ném rổ',
          'Bài tập 3–4: Bắt bóng, dẫn bóng tại chỗ và ném rổ; di chuyển đến bắt bóng, dẫn bóng tại chỗ và ném rổ',
          'Bài tập 5–6: Dẫn bóng di chuyển, dừng lại bắt bóng và ném rổ; bắt bóng dẫn di chuyển 4–5m dừng lại ném rổ',
        ],
        supplementaryGame: 'Đội nào ghi điểm nhiều hơn (Chạy tới vạch 3 điểm lấy bóng, dẫn tới vạch ném phạt ném rổ)',
        applicationQuestions: [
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

  const theoryLine = item.integratedTheory
    ? `\n- Kiến thức lồng ghép: ${item.integratedTheory}.`
    : '';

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
    objKnowledge: `- ${item.objectives}${theoryLine}\n- Nhận biết được các lỗi sai thường gặp và cách tự điều chỉnh động tác trong tập luyện.`,
    objGeneralComp:
      '- Tự chủ và tự học: Chủ động quan sát video/tranh minh họa kĩ thuật SGK GDTC 10, tự tập luyện và sửa lỗi động tác.\n- Giao tiếp và hợp tác: Phối hợp nhịp nhàng với bạn tập theo cặp, nhóm 5–6 người trong thực hành và trò chơi vận động.\n- Giải quyết vấn đề và sáng tạo: Linh hoạt xử lí tình huống phối hợp trên sân phù hợp điều kiện thể lực.',
    objSpecificComp: preset.specificCompTemplate,
    objDigitalAiComp:
      '- Năng lực số: Sử dụng video minh họa quay chậm (0.25x–0.5x) để đối chiếu góc đặt tay, chân trụ và đường bay của bóng.\n- Năng lực AI: Khai thác lộ trình học tập cá nhân hóa từ AI để lựa chọn bài tập bổ trợ phù hợp với trình độ và tay thuận của bản thân.',
    objQualities:
      '- Chăm chỉ, kiên trì lặp lại động tác hình thành kĩ năng vận động chuẩn.\n- Trung thực khi tự đánh giá, chấm điểm bạn học theo bảng rubric và tuân thủ luật thi đấu.',
    equipTeacher: preset.equipTeacherDefault,
    equipStudent: preset.equipStudentDefault,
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
        duration: level === 'tieu_hoc' ? 8 : 10,
        objective: item.isExam
          ? '- Học sinh nắm vững nội dung, trình tự kiểm tra và bảng tiêu chí Rubric đánh giá đạt/chưa đạt.'
          : `- Học sinh hiểu rõ cấu trúc kĩ thuật (${item.lessonName})${item.integratedTheory ? ' và nội dung lí thuyết lồng ghép' : ''}.`,
        content: item.isExam
          ? `- Công bố nội dung kiểm tra: ${item.drills.join('; ')}.\n- Hướng dẫn tiêu chí đánh giá theo Rubric 4 mức và quy định an toàn khi kiểm tra.`
          : `${item.integratedTheory ? `- Kiến thức lồng ghép: ${item.integratedTheory}.\n` : ''}- Phân tích cấu trúc kĩ thuật qua 3 giai đoạn: Tư thế chuẩn bị → Thực hiện động tác → Kết thúc động tác.\n- Xem video minh họa phân tích pha động tác và quan sát GV làm mẫu toàn phần, phân đoạn.`,
        product:
          '- Học sinh trả lời được câu hỏi trọng tâm về điểm đặt tay/chân trụ và thực hiện mô phỏng đúng nhịp không bóng.',
        step1:
          '- GV trình chiếu video/tranh minh họa kĩ thuật chuẩn trong SGK GDTC 10 và trực tiếp làm mẫu 2 lần.\n- Đặt câu hỏi định hướng để HS nhận diện lỗi dễ mắc (ví dụ: tiếp xúc bóng bằng lòng bàn tay hoặc phạm luật chạy bước).',
        step2:
          '- HS quan sát tập trung, thảo luận theo cặp trong 1 phút và thực hiện mô phỏng chậm theo nhịp đếm của GV.',
        step3:
          '- GV mời 2–3 HS thực hiện mẫu trước lớp; các HS khác quan sát và nhận xét theo tiêu chí góc tay, hướng mắt và thăng bằng.',
        step4:
          '- GV chốt lại điểm mấu chốt kĩ thuật và hướng dẫn phương án điều chỉnh cho HS thuận tay trái hoặc thể lực trung bình.',
      },
      {
        id: 'act_3',
        title: item.isExam ? 'Hoạt động 3: Thực hành kiểm tra đánh giá' : 'Hoạt động 3: Luyện tập phân hóa',
        duration: level === 'tieu_hoc' ? 15 : 20,
        objective: item.isExam
          ? '- Học sinh thực hiện hết khả năng để đạt chuẩn yêu cầu cần đạt của học kỳ.'
          : '- Hình thành và củng cố cảm giác bóng, thực hiện đúng chuỗi động tác qua 4 hình thức: cá nhân, cặp đôi, nhóm và đồng loạt.',
        content:
          item.drills.map((d, i) => `- ${d} (${i === 0 ? '6 phút' : '7 phút'}).`).join('\n') +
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
          '- GV mời 1–2 HS trả lời nhanh câu hỏi vận dụng liên hệ luật thi đấu thực tế; các tổ tự nhận xét tinh thần hợp tác.',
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

export const TECHNIQUE_GUIDES: TechniqueGuide[] = [
  {
    id: 'tech_move',
    code: 'CD2-B1',
    title: 'Kĩ thuật di chuyển đổi hướng & Trượt ngang phòng thủ',
    topic: 'Chủ đề 2 · Bài 1',
    periodsRange: 'Tiết 1 – 11',
    durationSec: 6,
    keyMetrics: ['Trọng tâm thấp', 'Gối khuỵu ~120°', 'Không bắt chéo chân'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Hai bàn chân đứng song song hoặc rộng hơn vai, đầu gối hơi khuỵu hạ thấp trọng tâm, hai tay co tự nhiên, mắt quan sát hướng di chuyển.',
        cuePoints: ['Lưng giữ thẳng tự nhiên', 'Trọng lượng dồn đều lên nửa trước bàn chân'],
      },
      {
        id: 'action',
        label: '2. Thực hiện động tác',
        description:
          'Khi đổi hướng: đạp mạnh chân bên hướng chạy làm trụ xoay người. Khi trượt ngang: bước chân gần hướng đi trước rồi kéo chân còn lại sát vào, không để hai chân chạm nhau hay bắt chéo.',
        cuePoints: ['Đầu không nhấp nhô lên xuống', 'Duy trì khoảng cách hai chân tối thiểu bằng vai'],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Dừng thăng bằng vững vàng ở tư thế hạ trọng tâm, sẵn sàng chuyển sang dẫn bóng, chuyền bóng hoặc kèm người phòng thủ.',
        cuePoints: ['Mắt luôn giữ tầm nhìn bao quát sân'],
      },
    ],
    commonErrors: [
      {
        error: 'Nhấp nhô trọng tâm lên xuống khi trượt ngang',
        cause: 'Duỗi thẳng gối sau mỗi bước trượt',
        fix: 'Tập trượt ngang dưới thanh xà thấp hoặc giữ gối luôn khuỵu ổn định',
      },
      {
        error: 'Bắt chéo chân hoặc chụm gót khi di chuyển nhanh',
        cause: 'Bước chân sau vượt quá chân trước',
        fix: 'Tập trượt chậm theo vạch kẻ sân với nhịp đếm 1-2 giữ khoảng cách chân',
      },
    ],
  },
  {
    id: 'tech_dribble',
    code: 'CD2-B2',
    title: 'Kĩ thuật dẫn bóng tại chỗ & Di chuyển',
    topic: 'Chủ đề 2 · Bài 2',
    periodsRange: 'Tiết 12 – 20',
    durationSec: 6,
    keyMetrics: ['Nảy cao ngang thắt lưng', 'Tiếp xúc ngón & chai tay', 'Cách gối trước ~20cm'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Chân trước chân sau (chân bên tay dẫn bóng đặt sau), hai gối hơi khuỵu, thân trên hơi ngả trước; tay dẫn bóng xòe rộng tự nhiên, mắt nhìn về trước.',
        cuePoints: ['Không nhìn chằm chằm xuống bóng', 'Tay không dẫn bóng co tự nhiên yểm hộ'],
      },
      {
        id: 'action',
        label: '2. Thực hiện động tác',
        description:
          'Dùng lực cẳng tay và gập duỗi cổ tay nhịp nhàng ấn bóng xuống sân. Chỉ tiếp xúc bóng bằng phần chai tay và các ngón tay, lòng bàn tay không chạm bóng.',
        cuePoints: ['Điểm chạm bóng ngang bàn chân trước và ngoài bàn chân sau', 'Bóng nảy thấp nhất ngang gối, cao nhất ngang thắt lưng'],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Thu bóng bằng hai tay về trước bụng ngang thắt lưng, giữ thăng bằng chuẩn bị chuyền hoặc ném rổ (lưu ý luật không dẫn bóng hai lần).',
        cuePoints: ['Tay ôm chắc hai bên bóng', 'Sẵn sàng quan sát đồng đội'],
      },
    ],
    commonErrors: [
      {
        error: 'Đập bóng bằng lòng bàn tay phát ra tiếng kêu to',
        cause: 'Không xòe rộng ngón tay và thiếu độ mềm của cổ tay',
        fix: 'Tập vỗ bóng nhẹ bằng đầu ngón tay tại chỗ, giữ lòng bàn tay hở khỏi bóng',
      },
      {
        error: 'Cúi đầu nhìn bóng khi dẫn bóng di chuyển',
        cause: 'Chưa quen cảm giác bóng ở đầu ngón tay',
        fix: 'Tập dẫn bóng tại chỗ kết hợp đọc số ngón tay giáo viên giơ lên phía trước',
      },
    ],
  },
  {
    id: 'tech_pass',
    code: 'CD2-B3',
    title: 'Kĩ thuật bắt & Chuyền bóng bằng hai tay trước ngực',
    topic: 'Chủ đề 2 · Bài 3',
    periodsRange: 'Tiết 22 – 30',
    durationSec: 6,
    keyMetrics: ['Hai tay hình phễu', 'Hoãn xung về bụng', 'Miết ngón cái đẩy bóng'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Khi bắt bóng: hai tay xòe rộng tạo hình phễu (đường kính nhỏ hơn bóng) đưa đón bóng. Khi chuyền: đứng chân trước chân sau, cầm bóng tự nhiên trước bụng.',
        cuePoints: ['Khuỷu tay khép tự nhiên, không dang quá rộng', 'Mắt hướng về mục tiêu chuyền'],
      },
      {
        id: 'action',
        label: '2. Thực hiện động tác',
        description:
          'Bắt bóng: chạm bằng ngón tay và chai tay, co khuỷu tay hoãn xung kéo bóng về bụng. Chuyền bóng: kéo bóng theo vòng cung từ dưới lên trước ngực và đẩy thẳng ra trước, miết ngón tay đẩy bóng đi.',
        cuePoints: ['Truyền lực từ chân sau bước nhẹ phối hợp duỗi tay', 'Quỹ đạo bóng bay thẳng tầm ngực đồng đội'],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Sau khi bóng rời tay, hai cánh tay duỗi thẳng tự nhiên (hai bàn tay hơi xoay lòng ra ngoài), rồi thả lỏng chuẩn bị bắt nhịp tiếp theo.',
        cuePoints: ['Ngón cái hướng xuống dưới khi kết thúc miết bóng'],
      },
    ],
    commonErrors: [
      {
        error: 'Tay cứng khi bắt bóng làm bóng bật ngược ra ngoài',
        cause: 'Không co khuỷu tay hoãn xung khi bóng tiếp xúc tay',
        fix: 'Tập bắt bóng cự li gần 2m với khẩu lệnh "Chạm – Thu về bụng"',
      },
      {
        error: 'Bóng bay vòng cầu quá cao hoặc chúc xuống đất',
        cause: 'Điểm thả bóng không ngang ngực hoặc miết tay không đều',
        fix: 'Chuyền vào điểm đánh dấu ngang ngực trên tường ở cự li 2–3m',
      },
    ],
  },
  {
    id: 'tech_setshot',
    code: 'CD3-B1',
    title: 'Kĩ thuật tại chỗ ném rổ bằng một tay trên vai',
    topic: 'Chủ đề 3 · Bài 1',
    periodsRange: 'Tiết 32 – 43',
    durationSec: 7,
    keyMetrics: ['Ngón cái tạo chữ "T"', 'Góc vươn tay 45°–60°', 'Bóng xoáy ngược'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Chân bên tay ném đứng trước, chân kia đặt ngang nửa bàn chân trước. Ngón cái chân phải – khuỷu tay – vai – ngón trỏ nằm trên cùng mặt phẳng hướng rổ.',
        cuePoints: ['Hai tay giữ bóng thoải mái ngang thắt lưng', 'Gối hơi khuỵu sẵn sàng đạp sân'],
      },
      {
        id: 'action',
        label: '2. Thực hiện động tác',
        description:
          'Đưa bóng lên trên vai (cách mắt không che tầm nhìn), tay ném đỡ dưới bóng, tay phụ đặt bên cạnh tạo chữ "T". Đạp chân đẩy tay lên cao, 2/3 quãng đường thì gập cổ tay miết ngón cái – trỏ – giữa đẩy bóng đi.',
        cuePoints: ['Lòng bàn tay không chạm bóng', 'Hình chiếu bóng nằm sát mũi bàn chân trước'],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Thân người vươn cao, cánh tay ném duỗi thẳng tạo góc 45°–60° so với thân người, cổ tay gập mềm tạo độ xoáy ngược cho bóng theo trục ngang.',
        cuePoints: ['Giữ nguyên hình tay vẫy chào rổ đến khi bóng chạm vành'],
      },
    ],
    commonErrors: [
      {
        error: 'Khuỷu tay ném bị bẻ ngang ra ngoài làm bóng lệch trái/phải',
        cause: 'Trục vai – khuỷu – cổ tay không thẳng hàng với tâm rổ',
        fix: 'Tập nằm ngửa ném bóng thẳng lên không bắt lại để cố định trục khuỷu tay',
      },
      {
        error: 'Bóng bay phẳng không có vòng cung',
        cause: 'Đẩy bóng ra trước thay vì vươn lên cao 45°–60°',
        fix: 'Ném qua một bạn đứng giơ tay cao phía trước cách 1,5m',
      },
    ],
  },
  {
    id: 'tech_dribble_shot',
    code: 'CD3-B2',
    title: 'Phối hợp kĩ thuật dẫn bóng tại chỗ và ném rổ',
    topic: 'Chủ đề 3 · Bài 2',
    periodsRange: 'Tiết 44 – 55',
    durationSec: 7,
    keyMetrics: ['Dẫn 1–2 nhịp tại chỗ', 'Chân tay ném đứng trước', 'Không quá 5 giây'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị',
        description:
          'Đứng tương tự tư thế tại chỗ ném rổ (chân bên tay ném đứng trước), hai tay cầm bóng tự nhiên ngang thắt lưng, mắt ngắm mục tiêu rổ.',
        cuePoints: ['Giữ trục thân ổn định trước khi nhồi bóng'],
      },
      {
        id: 'action',
        label: '2. Thực hiện động tác',
        description:
          'Thực hiện dẫn bóng tại chỗ 1–2 lần nhịp nhàng, sau đó bắt bóng thu gọn vào tay ném và lập tức khuỵu gối – đạp chân – đưa bóng lên vai ném rổ một tay trên vai.',
        cuePoints: ['Chuyển tiếp mượt từ bắt bóng sang nâng bóng không khựng nhịp', 'Tuân thủ luật 5 giây khi bị kèm/ném phạt'],
      },
      {
        id: 'finish',
        label: '3. Kết thúc động tác',
        description:
          'Bóng rời tay có độ xoáy ngược, mắt nhìn theo quỹ đạo bóng, hai tay thả lỏng tự nhiên sẵn sàng di chuyển tranh bóng bật bảng.',
        cuePoints: ['Giữ thăng bằng tại chỗ sau khi ném'],
      },
    ],
    commonErrors: [
      {
        error: 'Chân bị đổi ngược sau khi dẫn bóng làm mất trục ném rổ',
        cause: 'Bước chân lung tung khi nhồi bóng tại chỗ',
        fix: 'Đặt chân bên tay ném cố định ở phía trước ngay từ lúc bắt đầu dẫn bóng',
      },
    ],
  },
  {
    id: 'tech_layup',
    code: 'CD3-B3',
    title: 'Phối hợp kĩ thuật di chuyển hai bước ném rổ một tay trên vai',
    topic: 'Chủ đề 3 · Bài 3',
    periodsRange: 'Tiết 56 – 68',
    durationSec: 8,
    keyMetrics: ['Bước 1 dài – Bước 2 ngắn bật cao', 'Ném ở điểm cao nhất', 'Tiếp đất hai chân hoãn xung'],
    phases: [
      {
        id: 'prep',
        label: '1. Tư thế chuẩn bị & Bắt bước',
        description:
          'Đang dẫn bóng hoặc di chuyển nhận bóng tiến về rổ: đạp chân trái nhảy nhẹ bắt bóng, tiếp đất bằng chân phải (với tay ném phải) với bước dài và thấp, giữ bóng ngang thắt lưng.',
        cuePoints: ['Bắt bóng dứt khoát bằng hai tay khi bước 1 chạm sàn'],
      },
      {
        id: 'action',
        label: '2. Thực hiện bước 2 & Bật nhảy ném rổ',
        description:
          'Bước chân trái ngắn hơn bước phải, nhanh chóng hạ trọng tâm giậm nhảy mạnh thẳng lên cao, nâng đùi phải gần song song mặt sân. Khi lên gần điểm cao nhất, thả tay trái và miết tay phải ném rổ trực tiếp hoặc tựa bảng.',
        cuePoints: ['Chuyển động hướng lên trên thay vì lao tới trước', 'Bóng rời tay tại điểm cao nhất'],
      },
      {
        id: 'finish',
        label: '3. Kết thúc & Hoãn xung',
        description:
          'Rơi xuống gần vị trí vừa bật nhảy, hai gối khuỵu nhanh để hoãn xung, trọng lượng dồn đều trên hai chân, không lao người vào cột rổ.',
        cuePoints: ['Tiếp đất bằng cả hai mũi bàn chân rồi chuyển xuống gót'],
      },
    ],
    commonErrors: [
      {
        error: 'Phạm luật chạy bước (bước 3 nhịp trước khi rời tay)',
        cause: 'Bắt bóng quá sớm hoặc không xác định được chân phải là bước 1',
        fix: 'Tập không bóng theo khẩu lệnh "Phải (bắt) – Trái (giậm) – Ném"',
      },
      {
        error: 'Bật nhảy lao ngang về trước làm bóng đập bảng quá mạnh',
        cause: 'Không dùng lực nâng đùi để biến đà ngang thành lực bật cao',
        fix: 'Đặt vạch mốc giậm nhảy và mục tiêu bật cao chạm lưới/ô vuông bảng rổ',
      },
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
