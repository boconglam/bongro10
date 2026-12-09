import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import {
  ALL_DEFAULT_RUBRICS,
  ALL_TECHNIQUE_GUIDES,
  buildPlanFromPPCTPeriod,
  buildPlanFromPPCTPeriod11,
  buildPlanFromPPCTPeriod12,
  PPCT_70_PERIODS,
  RUBRICS_11,
  RUBRICS_12,
} from './src/data/basketball10Curriculum.ts';
import type {
  EvaluationRecord,
  EvaluationRubric,
  ForumPost,
  LessonPlan,
  SchoolClass,
  StudentProfile,
  TechniqueVideoLink,
  WeeklyProgressEntry,
} from './src/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, 'data');
const DB_PATH = path.resolve(DATA_DIR, 'app-data.json');

interface AppDatabase {
  plans: LessonPlan[];
  classes: SchoolClass[];
  rubrics: EvaluationRubric[];
  evaluations: EvaluationRecord[];
  weeklyProgress: WeeklyProgressEntry[];
  students: StudentProfile[];
  forumPosts: ForumPost[];
  customVideos: Record<string, string>;
  techniqueLinks: Record<string, TechniqueVideoLink[]>;
}

function sanitizeVideoLinks(rawList: unknown): TechniqueVideoLink[] {
  if (!Array.isArray(rawList)) return [];
  const seen = new Set<string>();
  const cleaned: TechniqueVideoLink[] = [];
  for (const item of rawList) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Partial<TechniqueVideoLink>;
    const url = typeof obj.url === 'string' ? obj.url.trim() : '';
    if (!url) continue;
    const id =
      typeof obj.id === 'string' && obj.id.trim()
        ? obj.id.trim()
        : `vid_${Date.now()}_${cleaned.length}`;
    const title =
      typeof obj.title === 'string' && obj.title.trim()
        ? obj.title.trim()
        : `Bài tập ${cleaned.length + 1}`;
    const dedupKey = `${id}::${url}`;
    if (seen.has(dedupKey)) continue;
    seen.add(dedupKey);
    cleaned.push({
      id,
      title,
      url,
      addedAt: typeof obj.addedAt === 'string' ? obj.addedAt : new Date().toISOString(),
    });
  }
  return cleaned;
}

function syncVideoMaps(db: AppDatabase): boolean {
  let mutated = false;
  if (!db.customVideos || typeof db.customVideos !== 'object') {
    db.customVideos = {};
    mutated = true;
  }
  if (!db.techniqueLinks || typeof db.techniqueLinks !== 'object') {
    db.techniqueLinks = {};
    mutated = true;
  }

  for (const [techId, rawUrl] of Object.entries(db.customVideos)) {
    const trimmed = typeof rawUrl === 'string' ? rawUrl.trim() : '';
    if (!trimmed) continue;
    const existingList = sanitizeVideoLinks(db.techniqueLinks[techId]);
    if (!existingList.some((l) => l.url === trimmed)) {
      db.techniqueLinks[techId] = [
        {
          id: `vid_legacy_${techId}`,
          title: 'Video minh họa kỹ thuật',
          url: trimmed,
          addedAt: new Date().toISOString(),
        },
        ...existingList,
      ];
      mutated = true;
    }
  }

  for (const [techId, rawList] of Object.entries(db.techniqueLinks)) {
    const cleaned = sanitizeVideoLinks(rawList);
    if (cleaned.length !== (Array.isArray(rawList) ? rawList.length : 0)) {
      db.techniqueLinks[techId] = cleaned;
      mutated = true;
    }
    if (cleaned.length > 0) {
      if (db.customVideos[techId] !== cleaned[0].url) {
        db.customVideos[techId] = cleaned[0].url;
        mutated = true;
      }
    } else {
      delete db.techniqueLinks[techId];
      if (db.customVideos[techId]) {
        delete db.customVideos[techId];
      }
    }
  }

  return mutated;
}

function createInitialDatabase(): AppDatabase {
  const plan1 = buildPlanFromPPCTPeriod(1, { layoutStyle: 'steps_table' });
  plan1.id = 'plan_seed_1';
  plan1.shareId = 'br10-tiet-01';

  const plan12 = buildPlanFromPPCTPeriod(12, { layoutStyle: 'steps_table' });
  plan12.id = 'plan_seed_12';
  plan12.shareId = 'br10-tiet-12';

  const plan32 = buildPlanFromPPCTPeriod(32, { layoutStyle: 'gv_hs_table' });
  plan32.id = 'plan_seed_32';
  plan32.shareId = 'br10-tiet-32';

  const plan11G11 = buildPlanFromPPCTPeriod11(15, { layoutStyle: 'steps_table' });
  plan11G11.id = 'plan_seed_g11_t15';
  plan11G11.shareId = 'br11-tiet-15';

  const plan12G12 = buildPlanFromPPCTPeriod12(5, { layoutStyle: 'steps_table' });
  plan12G12.id = 'plan_seed_g12_t5';
  plan12G12.shareId = 'br12-tiet-05';

  const weeklyProgress: WeeklyProgressEntry[] = [];
  for (let w = 1; w <= 35; w++) {
    const topicSummary = buildWeeklyTopicSummary(w);
    const isCompleted = w <= 8;
    const isCurrent = w === 9;

    weeklyProgress.push({
      week: w,
      periodsLabel: `Tiết ${w * 2 - 1}–${w * 2}`,
      topicSummary,
      className: '10A1',
      completionRate: isCompleted ? 92 + (w % 7) : isCurrent ? 55 : 0,
      attendanceRate: isCompleted ? 96 + (w % 4) : isCurrent ? 97 : 0,
      status: isCompleted ? 'hoan_thanh' : isCurrent ? 'dang_day' : 'chua_day',
      commonIssues: isCompleted
        ? w <= 5
          ? 'Một số em còn đứng thẳng gối khi trượt ngang đổi hướng.'
          : 'Nhóm nữ cần cải thiện độ mềm cổ tay khi dẫn bóng bằng tay không thuận.'
        : isCurrent
          ? 'Đang điều chỉnh động tác không nhìn bóng khi dẫn vượt cọc.'
          : '',
      weeklyQuizPassRate: isCompleted ? 85 + (w % 12) : isCurrent ? 78 : 0,
      updatedAt: new Date().toISOString(),
    });
  }

  const students: StudentProfile[] = [
    {
      id: 'stu_1',
      fullName: 'Nguyễn Gia Bảo',
      className: '10A1',
      gender: 'Nam',
      heightCm: 176,
      dominantHand: 'Tay phải',
      fitnessTier: 'Tốt / Năng khiếu',
      skills: { footwork: 5, dribbling: 4, chestPass: 5, setShot: 4, layup: 4 },
      shotAccuracyPct: 68,
      commonErrors: 'Đôi lúc tăng tốc quá nhanh trước khi bắt bước 1 nên lực bật hơi lao về trước.',
      teacherGoal: 'Hoàn thiện hai bước ném rổ tay nghịch (tay trái) và tăng tỉ lệ ném trung bình lên 75%.',
      customNotes: 'Thể lực tốt, phù hợp làm nhóm trưởng mẫu cho tổ 1.',
    },
    {
      id: 'stu_2',
      fullName: 'Trần Thảo My',
      className: '10A1',
      gender: 'Nữ',
      heightCm: 158,
      dominantHand: 'Tay trái',
      fitnessTier: 'Cần hỗ trợ thể lực',
      skills: { footwork: 3, dribbling: 2, chestPass: 3, setShot: 2, layup: 2 },
      shotAccuracyPct: 32,
      commonErrors: 'Thuận tay trái, lực cổ tay yếu nên bóng ném rổ hay thiếu lực chạm mép dưới bảng; hay dùng lòng bàn tay khi dẫn bóng.',
      teacherGoal: 'Đạt chuẩn kĩ thuật dẫn bóng bằng đầu ngón tay và ném rổ cự li 3.5m đạt 50% trước kiểm tra giữa kỳ II.',
      customNotes: 'Cần bố trí tập theo gương mẫu tay trái và dùng bóng cỡ 6.',
    },
    {
      id: 'stu_3',
      fullName: 'Lê Minh Khôi',
      className: '10A1',
      gender: 'Nam',
      heightCm: 169,
      dominantHand: 'Tay phải',
      fitnessTier: 'Trung bình',
      skills: { footwork: 3, dribbling: 3, chestPass: 4, setShot: 3, layup: 2 },
      shotAccuracyPct: 45,
      commonErrors: 'Hay phạm luật chạy bước khi phối hợp di chuyển hai bước ném rổ do bước chân trái trước khi bắt bóng tay phải.',
      teacherGoal: 'Khắc phục triệt để lỗi chạy bước và thực hiện đúng nhịp Phải dài – Trái ngắn.',
      customNotes: 'Tích cực hợp tác cặp đôi nhưng cần giảm tốc độ ở nhịp bắt bóng.',
    },
    {
      id: 'stu_4',
      fullName: 'Phạm Ngọc Ánh',
      className: '10A2',
      gender: 'Nữ',
      heightCm: 161,
      dominantHand: 'Tay phải',
      fitnessTier: 'Điều chỉnh vận động',
      skills: { footwork: 3, dribbling: 2, chestPass: 3, setShot: 3, layup: 2 },
      shotAccuracyPct: 38,
      commonErrors: 'Tâm lí e ngại va chạm khi chơi trò chơi tiếp sức, hay cúi đầu nhìn bóng khi dẫn bóng qua cọc.',
      teacherGoal: 'Tăng sự tự tin, ngẩng đầu quan sát sân khi dẫn bóng chậm và hoàn thành bài kiểm tra theo nhịp độ cá nhân.',
      customNotes: 'Cho phép giảm cự li ném rổ xuống 3.5m trong giai đoạn đầu.',
    },
  ];

  const evaluations: EvaluationRecord[] = [
    {
      id: 'eval_1',
      rubricId: 'rubric_move',
      rubricTitle: 'Phiếu đánh giá Kĩ thuật Di chuyển (Đổi hướng & Trượt ngang)',
      studentName: 'Nguyễn Gia Bảo',
      className: '10A1',
      date: '2026-10-12',
      scores: { c1: 4, c2: 4, c3: 4 },
      totalPercent: 100,
      resultLabel: 'Đạt (Tốt)',
      teacherComment: 'Trọng tâm ổn định, xoay trụ đổi hướng rất dứt khoát.',
    },
    {
      id: 'eval_2',
      rubricId: 'rubric_dribble_pass',
      rubricTitle: 'Phiếu đánh giá Kĩ thuật Dẫn bóng & Chuyền hai tay trước ngực',
      studentName: 'Trần Thảo My',
      className: '10A1',
      date: '2026-11-04',
      scores: { c1: 2, c2: 3, c3: 2 },
      totalPercent: 58,
      resultLabel: 'Đạt',
      teacherComment: 'Cần mở rộng ngón tay khi dẫn bóng, hạn chế nhìn xuống bóng.',
    },
  ];

  const forumPosts: ForumPost[] = [
    {
      id: 'post_1',
      title: 'Kinh nghiệm sửa lỗi nhìn bóng khi dạy Tiết 13–16 Dẫn bóng di chuyển cho học sinh nữ',
      category: 'Sửa lỗi kỹ thuật',
      authorName: 'Thầy Bồ Công Lâm',
      authorSchool: 'THPT Huỳnh Tấn Phát',
      content:
        'Khi dạy Chủ đề 2 Bài 2 theo SGK Kết nối tri thức, nhiều em nữ lớp 10 hay cúi gằm mặt nhìn bóng. Mình áp dụng mẹo: cho các em tập theo cặp, bạn đối diện giơ ngẫu nhiên 1–5 ngón tay sau mỗi 3 nhịp nhồi bóng để bạn đang dẫn phải đọc to số. Chỉ sau 2 tiết, tỉ lệ ngẩng đầu quan sát tăng hẳn!',
      attachedPlanId: 'plan_seed_12',
      attachedPlanTitle: plan12.lessonTitle,
      attachedShareId: plan12.shareId,
      likes: 14,
      createdAt: '2026-11-18T08:30:00.000Z',
      comments: [
        {
          id: 'cmt_1',
          authorName: 'Cô Lê Thu Hà',
          authorSchool: 'THPT Chu Văn An',
          content:
            'Cách giơ ngón tay rất hiệu quả, mình còn kết hợp thêm gọi tên màu thẻ (đỏ/xanh) trước khi cho các em vào trò chơi Vượt chướng ngại vật.',
          createdAt: '2026-11-18T10:15:00.000Z',
        },
      ],
    },
    {
      id: 'post_2',
      title: 'Tổ chức trò chơi "Cua nào nhanh hơn" và "Chim về tổ" khi sân trường chỉ có 1 nửa sân bóng rổ',
      category: 'Trò chơi & Tổ chức lớp',
      authorName: 'Cô Nguyễn Thị Hoa',
      authorSchool: 'THPT Huỳnh Tấn Phát',
      content:
        'Trường mình sân tập hẹp hơn chuẩn 28m×15m nên khi tổ chức trò chơi "Cua nào nhanh hơn" cho 45 học sinh, mình chia thành 6 hàng dọc ngắn cự li 10m thay vì 16m, luân phiên 2 lượt chạy xen kẽ quan sát chéo để học sinh không phải chờ lâu và vẫn đảm bảo lượng vận động.',
      attachedPlanId: 'plan_seed_1',
      attachedPlanTitle: plan1.lessonTitle,
      attachedShareId: plan1.shareId,
      likes: 9,
      createdAt: '2026-11-22T14:20:00.000Z',
      comments: [],
    },
    {
      id: 'post_3',
      title: 'Chia sẻ giáo án mẫu Tiết 32: Lồng ghép Luật chạy bước Điều 25 và Tại chỗ ném rổ một tay trên vai',
      category: 'Chia sẻ giáo án',
      authorName: 'Cô Phạm Thanh Mai',
      authorSchool: 'THPT Trần Phú',
      content:
        'Mình đã soạn sẵn giáo án Tiết 32 theo bảng 2 cột (Các bước – Hoạt động GV & HS) bám sát PPCT 70 tiết. Thầy cô có thể mở xem trực tiếp hoặc tải file Word/PDF về điều chỉnh theo sĩ số lớp mình.',
      attachedPlanId: 'plan_seed_32',
      attachedPlanTitle: plan32.lessonTitle,
      attachedShareId: plan32.shareId,
      likes: 18,
      createdAt: '2026-11-26T09:05:00.000Z',
      comments: [],
    },
  ];

  const customVideos: Record<string, string> = {};
  const techniqueLinks: Record<string, TechniqueVideoLink[]> = {};
  ALL_TECHNIQUE_GUIDES.forEach((t) => {
    if (t.customVideoUrl) {
      customVideos[t.id] = t.customVideoUrl;
      techniqueLinks[t.id] = [
        {
          id: `vid_seed_${t.id}`,
          title: 'Video minh họa kỹ thuật',
          url: t.customVideoUrl,
          addedAt: new Date().toISOString(),
        },
      ];
    }
  });

  const nowIso = new Date().toISOString();
  const classes: SchoolClass[] = [
    {
      id: 'cls_10a1',
      name: '10A1',
      grade: '10',
      schoolYear: '2025-2026',
      teacherName: 'Bồ Công Lâm',
      note: 'Lớp chuyên đề Bóng rổ 10 - Sĩ số tiêu chuẩn',
      createdBy: 'system',
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    {
      id: 'cls_10a2',
      name: '10A2',
      grade: '10',
      schoolYear: '2025-2026',
      teacherName: 'Bồ Công Lâm',
      note: 'Lớp GDTC Bóng rổ 10',
      createdBy: 'system',
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  ];

  return {
    plans: [plan1, plan12, plan32, plan11G11, plan12G12],
    rubrics: ALL_DEFAULT_RUBRICS,
    evaluations,
    weeklyProgress,
    classes,
    students,
    forumPosts,
    customVideos,
    techniqueLinks,
  };
}

function buildWeeklyTopicSummary(week: number): string {
  const p1 = PPCT_70_PERIODS.find((p) => p.period === week * 2 - 1);
  const p2 = PPCT_70_PERIODS.find((p) => p.period === week * 2);
  if (!p1 && !p2) return 'Bóng rổ 10';
  if (p1 && p2) {
    if (p1.ppctTitle === p2.ppctTitle) {
      return p1.ppctTitle;
    }
    return `Tiết ${p1.period}: ${p1.ppctTitle} | Tiết ${p2.period}: ${p2.ppctTitle}`;
  }
  const single = p1 || p2;
  return single ? single.ppctTitle : 'Bóng rổ 10';
}

function loadDb(): AppDatabase {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const initial = createInitialDatabase();
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as AppDatabase;
    let mutated = false;

    // Ensure weekly progress uses full verbatim PPCT titles
    if (Array.isArray(parsed.weeklyProgress)) {
      parsed.weeklyProgress = parsed.weeklyProgress.map((w) => {
        const expected = buildWeeklyTopicSummary(w.week);
        if (w.topicSummary !== expected) {
          mutated = true;
          return { ...w, topicSummary: expected };
        }
        return w;
      });
    }

    // Ensure seed plans reflect full verbatim PPCT titles (without "Tiết X (PPCT):" prefix) and updated default metadata
    if (Array.isArray(parsed.plans)) {
      const seedPeriods: Record<string, number> = {
        plan_seed_1: 1,
        plan_seed_12: 12,
        plan_seed_32: 32,
      };
      parsed.plans = parsed.plans.map((p) => {
        const targetPeriod = seedPeriods[p.id];
        if (!targetPeriod) return p;

        let next = { ...p };
        const fresh = buildPlanFromPPCTPeriod(targetPeriod, {
          educationLevel: p.educationLevel,
          layoutStyle: p.layoutStyle,
        });
        if (next.lessonTitle !== fresh.lessonTitle) {
          next.lessonTitle = fresh.lessonTitle;
          mutated = true;
        }
        if (
          fresh.activities?.[1]?.content?.includes('Nội dung lí thuyết lồng ghép') &&
          !next.activities?.[1]?.content?.includes('Nội dung lí thuyết lồng ghép')
        ) {
          next.objKnowledge = fresh.objKnowledge;
          next.equipTeacher = fresh.equipTeacher;
          next.equipStudent = fresh.equipStudent;
          next.activities = fresh.activities;
          mutated = true;
        }
        if (next.schoolName === 'TRƯỜNG THPT NGUYỄN DU') {
          next.schoolName = 'TRƯỜNG THPT HUỲNH TẤN PHÁT';
          mutated = true;
        }
        if (next.departmentName === 'TỔ: GIÁO DỤC THỂ CHẤT - GDQP&AN') {
          next.departmentName = 'TỔ: VẬT LÍ - GDTC';
          mutated = true;
        }
        if (next.teacherName === 'Nguyễn Minh Hoàng') {
          next.teacherName = 'Bồ Công Lâm';
          mutated = true;
        }
        if (next.approverName === 'Trần Quốc Bảo') {
          next.approverName = 'Nguyễn Thị Hoa';
          mutated = true;
        }
        if (!next.executionWeek && next.ppctPeriod) {
          next.executionWeek = Math.ceil(next.ppctPeriod / 2);
          mutated = true;
        }
        return next;
      });

      // Ensure at least one Grade 11 KNTT sample lesson plan exists in the repository
      if (!parsed.plans.some((p) => p.id === 'plan_seed_g11_t15' || p.gradeLevel === '11')) {
        const plan11G11 = buildPlanFromPPCTPeriod11(15, { layoutStyle: 'steps_table' });
        plan11G11.id = 'plan_seed_g11_t15';
        plan11G11.shareId = 'br11-tiet-15';
        plan11G11.createdAt = '2026-01-15T00:00:00.000Z';
        plan11G11.updatedAt = '2026-01-15T00:00:00.000Z';
        parsed.plans.push(plan11G11);
        mutated = true;
      }

      // Ensure at least one Grade 12 KNTT sample lesson plan exists in the repository
      if (!parsed.plans.some((p) => p.id === 'plan_seed_g12_t5' || p.gradeLevel === '12')) {
        const plan12G12 = buildPlanFromPPCTPeriod12(5, { layoutStyle: 'steps_table' });
        plan12G12.id = 'plan_seed_g12_t5';
        plan12G12.shareId = 'br12-tiet-05';
        plan12G12.createdAt = '2026-01-15T00:00:00.000Z';
        plan12G12.updatedAt = '2026-01-15T00:00:00.000Z';
        parsed.plans.push(plan12G12);
        mutated = true;
      }
    }

    // Ensure Grade 11 & Grade 12 Thông tư 22/2021 rubrics are available alongside existing rubrics
    if (Array.isArray(parsed.rubrics)) {
      const existingRubricIds = new Set(parsed.rubrics.map((r) => r.id));
      for (const rExtra of [...RUBRICS_11, ...RUBRICS_12]) {
        if (!existingRubricIds.has(rExtra.id)) {
          parsed.rubrics.push(rExtra);
          mutated = true;
        }
      }
    }

    if (Array.isArray(parsed.forumPosts)) {
      const seedPostPlanMap: Record<string, string> = {
        post_1: 'plan_seed_12',
        post_2: 'plan_seed_1',
        post_3: 'plan_seed_32',
      };
      parsed.forumPosts = parsed.forumPosts.map((fp) => {
        let updated = fp;
        if (fp.id === 'post_1' && fp.authorName === 'Thầy Nguyễn Minh Hoàng') {
          mutated = true;
          updated = { ...updated, authorName: 'Thầy Bồ Công Lâm', authorSchool: 'THPT Huỳnh Tấn Phát' };
        }
        if (fp.id === 'post_2' && fp.authorName === 'Thầy Trần Quốc Bảo') {
          mutated = true;
          updated = { ...updated, authorName: 'Cô Nguyễn Thị Hoa', authorSchool: 'THPT Huỳnh Tấn Phát' };
        }
        const linkedPlanId = seedPostPlanMap[fp.id];
        if (linkedPlanId && Array.isArray(parsed.plans)) {
          const linkedPlan = parsed.plans.find((p) => p.id === linkedPlanId);
          if (linkedPlan && updated.attachedPlanTitle !== linkedPlan.lessonTitle) {
            mutated = true;
            updated = {
              ...updated,
              attachedPlanTitle: linkedPlan.lessonTitle,
            };
          }
        }
        return updated;
      });
    }

    if (!Array.isArray(parsed.classes) || parsed.classes.length === 0) {
      const derivedNames = Array.from(
        new Set(
          (Array.isArray(parsed.students) ? parsed.students : [])
            .map((s) => (s?.className || '').trim())
            .filter(Boolean)
        )
      );
      const fallbackNames = derivedNames.length > 0 ? derivedNames : ['10A1', '10A2'];
      const nowIso = new Date().toISOString();
      parsed.classes = fallbackNames.map((name, idx) => {
        const gradeMatch = name.match(/^(10|11|12)/);
        const grade = (gradeMatch ? gradeMatch[1] : '10') as '10' | '11' | '12';
        return {
          id: `cls_${name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${idx + 1}`,
          name,
          grade,
          schoolYear: '2025-2026',
          teacherName: 'Bồ Công Lâm',
          note: '',
          createdBy: 'system',
          createdAt: nowIso,
          updatedAt: nowIso,
        };
      });
      mutated = true;
    }

    if (syncVideoMaps(parsed)) {
      mutated = true;
    }

    if (mutated) {
      fs.writeFileSync(DB_PATH, JSON.stringify(parsed, null, 2), 'utf-8');
    }
    return parsed;
  } catch {
    const initial = createInitialDatabase();
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
}

function saveDb(db: AppDatabase): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Chưa cấu hình GEMINI_API_KEY trên máy chủ.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  let db = loadDb();

  // Bootstrap all application data
  app.get('/api/bootstrap', (_req: Request, res: Response) => {
    db = loadDb();
    res.json(db);
  });

  // Export full database backup JSON for computer download
  app.get('/api/backup', (_req: Request, res: Response) => {
    db = loadDb();
    res.json({
      format: 'eduplan-5512-backup',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: db,
    });
  });

  // Restore full database or single-lesson backup from computer JSON file
  app.post('/api/restore', (req: Request, res: Response) => {
    try {
      const body = req.body as {
        payload?: unknown;
        mode?: 'merge' | 'replace';
      };
      const mode: 'merge' | 'replace' = body?.mode === 'replace' ? 'replace' : 'merge';
      const raw = body?.payload as Record<string, unknown> | undefined;

      if (!raw || typeof raw !== 'object') {
        res.status(400).json({ error: 'Tệp sao lưu không hợp lệ hoặc bị trống.' });
        return;
      }

      // Support both wrapped { format: 'eduplan-5512-backup', data: AppDatabase } and direct AppDatabase
      const incoming =
        raw.data && typeof raw.data === 'object'
          ? (raw.data as Partial<AppDatabase>)
          : (raw as Partial<AppDatabase>);

      const hasAnySection =
        Array.isArray(incoming.plans) ||
        Array.isArray(incoming.rubrics) ||
        Array.isArray(incoming.evaluations) ||
        Array.isArray(incoming.weeklyProgress) ||
        Array.isArray(incoming.students) ||
        Array.isArray(incoming.forumPosts) ||
        (incoming.customVideos && typeof incoming.customVideos === 'object') ||
        (incoming.techniqueLinks && typeof incoming.techniqueLinks === 'object');

      if (!hasAnySection) {
        res.status(400).json({
          error: 'Không nhận diện được cấu trúc dữ liệu sao lưu EduPlan 5512 trong tệp đã chọn.',
        });
        return;
      }

      db = loadDb();

      const mergeById = <T extends { id: string }>(current: T[], added?: T[]): T[] => {
        if (!Array.isArray(added) || added.length === 0) return current;
        const map = new Map<string, T>();
        current.forEach((item) => {
          if (item && item.id) map.set(item.id, item);
        });
        added.forEach((item) => {
          if (item && item.id) map.set(item.id, item);
        });
        return Array.from(map.values());
      };

      const mergeWeekly = (
        current: WeeklyProgressEntry[],
        added?: WeeklyProgressEntry[]
      ): WeeklyProgressEntry[] => {
        if (!Array.isArray(added) || added.length === 0) return current;
        const map = new Map<number, WeeklyProgressEntry>();
        current.forEach((w) => map.set(w.week, w));
        added.forEach((w) => {
          if (typeof w?.week === 'number') map.set(w.week, w);
        });
        return Array.from(map.values()).sort((a, b) => a.week - b.week);
      };

      if (mode === 'replace') {
        const fallback = createInitialDatabase();
        db = {
          plans: Array.isArray(incoming.plans) ? incoming.plans : fallback.plans,
          rubrics:
            Array.isArray(incoming.rubrics) && incoming.rubrics.length > 0
              ? incoming.rubrics
              : fallback.rubrics,
          evaluations: Array.isArray(incoming.evaluations) ? incoming.evaluations : [],
          weeklyProgress:
            Array.isArray(incoming.weeklyProgress) && incoming.weeklyProgress.length > 0
              ? incoming.weeklyProgress
              : fallback.weeklyProgress,
          classes:
            Array.isArray(incoming.classes) && incoming.classes.length > 0
              ? incoming.classes
              : fallback.classes,
          students: Array.isArray(incoming.students) ? incoming.students : [],
          forumPosts: Array.isArray(incoming.forumPosts) ? incoming.forumPosts : [],
          customVideos:
            incoming.customVideos && typeof incoming.customVideos === 'object'
              ? incoming.customVideos
              : {},
          techniqueLinks:
            incoming.techniqueLinks && typeof incoming.techniqueLinks === 'object'
              ? incoming.techniqueLinks
              : {},
        };
      } else {
        const mergedLinks: Record<string, TechniqueVideoLink[]> = { ...(db.techniqueLinks || {}) };
        if (incoming.techniqueLinks && typeof incoming.techniqueLinks === 'object') {
          for (const [techId, list] of Object.entries(incoming.techniqueLinks)) {
            const currentList = sanitizeVideoLinks(mergedLinks[techId]);
            const addedList = sanitizeVideoLinks(list);
            const urlMap = new Map<string, TechniqueVideoLink>();
            currentList.forEach((item) => urlMap.set(item.url, item));
            addedList.forEach((item) => urlMap.set(item.url, item));
            mergedLinks[techId] = Array.from(urlMap.values());
          }
        }
        db = {
          plans: mergeById(db.plans, incoming.plans),
          rubrics: mergeById(db.rubrics, incoming.rubrics),
          evaluations: mergeById(db.evaluations, incoming.evaluations),
          weeklyProgress: mergeWeekly(db.weeklyProgress, incoming.weeklyProgress),
          classes: mergeById(db.classes, incoming.classes),
          students: mergeById(db.students, incoming.students),
          forumPosts: mergeById(db.forumPosts, incoming.forumPosts),
          customVideos: {
            ...db.customVideos,
            ...(incoming.customVideos && typeof incoming.customVideos === 'object'
              ? incoming.customVideos
              : {}),
          },
          techniqueLinks: mergedLinks,
        };
      }

      syncVideoMaps(db);
      saveDb(db);
      res.json({
        ok: true,
        mode,
        db,
        summary: {
          plans: db.plans.length,
          rubrics: db.rubrics.length,
          evaluations: db.evaluations.length,
          weeklyProgress: db.weeklyProgress.length,
          students: db.students.length,
          forumPosts: db.forumPosts.length,
        },
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Lỗi khi khôi phục dữ liệu.';
      res.status(500).json({ error: msg });
    }
  });

  // Lesson Plans CRUD + Online Sharing
  app.post('/api/plans', (req: Request, res: Response) => {
    const plan = req.body as LessonPlan;
    if (!plan || !plan.lessonTitle) {
      res.status(400).json({ error: 'Thiếu tiêu đề bài dạy.' });
      return;
    }
    const now = new Date().toISOString();
    const newPlan: LessonPlan = {
      ...plan,
      id: plan.id || `plan_${Date.now()}`,
      shareId: plan.shareId || `br10-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: plan.createdAt || now,
      updatedAt: now,
    };
    const existingIdx = db.plans.findIndex((p) => p.id === newPlan.id);
    if (existingIdx >= 0) {
      db.plans[existingIdx] = newPlan;
    } else {
      db.plans.unshift(newPlan);
    }
    saveDb(db);
    res.json(newPlan);
  });

  app.delete('/api/plans/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    db.plans = db.plans.filter((p) => p.id !== id);
    saveDb(db);
    res.json({ ok: true });
  });

  app.post('/api/plans/:id/share', (req: Request, res: Response) => {
    const { id } = req.params;
    const plan = db.plans.find((p) => p.id === id);
    if (!plan) {
      res.status(404).json({ error: 'Không tìm thấy giáo án trong kho để chia sẻ.' });
      return;
    }
    if (!plan.shareId) {
      plan.shareId = `br10-${Math.random().toString(36).slice(2, 8)}`;
      plan.updatedAt = new Date().toISOString();
      saveDb(db);
    }
    res.json({ shareId: plan.shareId, plan });
  });

  app.get('/api/share/:shareId', (req: Request, res: Response) => {
    const { shareId } = req.params;
    const plan = db.plans.find((p) => p.shareId === shareId);
    if (!plan) {
      res.status(404).json({ error: 'Liên kết chia sẻ giáo án không tồn tại hoặc đã bị xóa.' });
      return;
    }
    res.json(plan);
  });

  // Custom video/exercise links for Technique Hub (supports multiple links per topic)
  app.put('/api/videos/:techId', (req: Request, res: Response) => {
    const { techId } = req.params;
    if (!db.customVideos || typeof db.customVideos !== 'object') {
      db.customVideos = {};
    }
    if (!db.techniqueLinks || typeof db.techniqueLinks !== 'object') {
      db.techniqueLinks = {};
    }

    if (Array.isArray(req.body?.links)) {
      const cleaned = sanitizeVideoLinks(req.body.links);
      if (cleaned.length > 0) {
        db.techniqueLinks[techId] = cleaned;
        db.customVideos[techId] = cleaned[0].url;
      } else {
        delete db.techniqueLinks[techId];
        delete db.customVideos[techId];
      }
    } else {
      const rawUrl = typeof req.body?.url === 'string' ? req.body.url.trim() : '';
      const rawTitle =
        typeof req.body?.title === 'string' && req.body.title.trim()
          ? req.body.title.trim()
          : 'Video minh họa kỹ thuật';
      if (rawUrl) {
        db.techniqueLinks[techId] = [
          {
            id: `vid_${Date.now()}`,
            title: rawTitle,
            url: rawUrl,
            addedAt: new Date().toISOString(),
          },
        ];
        db.customVideos[techId] = rawUrl;
      } else {
        delete db.techniqueLinks[techId];
        delete db.customVideos[techId];
      }
    }

    saveDb(db);
    res.json({
      ok: true,
      customVideos: db.customVideos,
      techniqueLinks: db.techniqueLinks,
    });
  });

  // Rubrics & Evaluations
  app.post('/api/rubrics', (req: Request, res: Response) => {
    const rubric = req.body as EvaluationRubric;
    if (!rubric || !rubric.title) {
      res.status(400).json({ error: 'Thiếu tên biểu mẫu đánh giá.' });
      return;
    }
    const saved: EvaluationRubric = {
      ...rubric,
      id: rubric.id || `rubric_${Date.now()}`,
    };
    const idx = db.rubrics.findIndex((r) => r.id === saved.id);
    if (idx >= 0) db.rubrics[idx] = saved;
    else db.rubrics.unshift(saved);
    saveDb(db);
    res.json(saved);
  });

  app.post('/api/evaluations', (req: Request, res: Response) => {
    const record = req.body as EvaluationRecord;
    if (!record || !record.studentName) {
      res.status(400).json({ error: 'Vui lòng nhập họ tên học sinh.' });
      return;
    }
    const saved: EvaluationRecord = {
      ...record,
      id: record.id || `eval_${Date.now()}`,
      date: record.date || new Date().toISOString().slice(0, 10),
    };
    db.evaluations.unshift(saved);
    saveDb(db);
    res.json(saved);
  });

  app.delete('/api/evaluations/:id', (req: Request, res: Response) => {
    db.evaluations = db.evaluations.filter((e) => e.id !== req.params.id);
    saveDb(db);
    res.json({ ok: true });
  });

  // Weekly Progress
  app.put('/api/weekly-progress/:week', (req: Request, res: Response) => {
    const weekNum = Number(req.params.week);
    const patch = req.body as Partial<WeeklyProgressEntry>;
    const idx = db.weeklyProgress.findIndex((w) => w.week === weekNum);
    if (idx < 0) {
      res.status(404).json({ error: 'Không tìm thấy tuần học.' });
      return;
    }
    db.weeklyProgress[idx] = {
      ...db.weeklyProgress[idx],
      ...patch,
      week: weekNum,
      updatedAt: new Date().toISOString(),
    };
    saveDb(db);
    res.json(db.weeklyProgress[idx]);
  });

  // Classes CRUD
  app.post('/api/classes', (req: Request, res: Response) => {
    const cls = req.body as SchoolClass;
    if (!cls || !cls.name) {
      res.status(400).json({ error: 'Vui lòng nhập tên lớp học.' });
      return;
    }
    if (!Array.isArray(db.classes)) db.classes = [];
    const nowIso = new Date().toISOString();
    const saved: SchoolClass = {
      id: cls.id || `cls_${Date.now()}`,
      name: cls.name.trim(),
      grade: cls.grade || '10',
      schoolYear: cls.schoolYear || '2025-2026',
      teacherName: cls.teacherName || 'Bồ Công Lâm',
      note: cls.note || '',
      createdBy: cls.createdBy || 'local',
      createdAt: cls.createdAt || nowIso,
      updatedAt: nowIso,
    };
    const idx = db.classes.findIndex((c) => c.id === saved.id);
    if (idx >= 0) db.classes[idx] = saved;
    else db.classes.unshift(saved);
    saveDb(db);
    res.json(saved);
  });

  app.delete('/api/classes/:id', (req: Request, res: Response) => {
    if (!Array.isArray(db.classes)) db.classes = [];
    db.classes = db.classes.filter((c) => c.id !== req.params.id);
    saveDb(db);
    res.json({ ok: true });
  });

  // Students CRUD (single & bulk)
  app.post('/api/students', (req: Request, res: Response) => {
    const stu = req.body as StudentProfile;
    if (!stu || !stu.fullName) {
      res.status(400).json({ error: 'Vui lòng nhập họ tên học sinh.' });
      return;
    }
    const saved: StudentProfile = {
      ...stu,
      id: stu.id || `stu_${Date.now()}`,
    };
    const idx = db.students.findIndex((s) => s.id === saved.id);
    if (idx >= 0) db.students[idx] = saved;
    else db.students.unshift(saved);
    saveDb(db);
    res.json(saved);
  });

  app.post('/api/students/bulk', (req: Request, res: Response) => {
    const list = req.body?.students as StudentProfile[] | undefined;
    if (!Array.isArray(list)) {
      res.status(400).json({ error: 'Danh sách học sinh không hợp lệ.' });
      return;
    }
    const savedList: StudentProfile[] = [];
    for (const item of list) {
      if (!item?.fullName) continue;
      const saved: StudentProfile = {
        ...item,
        id: item.id || `stu_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      };
      const idx = db.students.findIndex((s) => s.id === saved.id);
      if (idx >= 0) db.students[idx] = saved;
      else db.students.unshift(saved);
      savedList.push(saved);
    }
    saveDb(db);
    res.json({ ok: true, students: savedList });
  });

  app.post('/api/students/bulk-delete', (req: Request, res: Response) => {
    const ids = req.body?.ids as string[] | undefined;
    if (!Array.isArray(ids)) {
      res.status(400).json({ error: 'Danh sách mã học sinh không hợp lệ.' });
      return;
    }
    const idSet = new Set(ids);
    db.students = db.students.filter((s) => !idSet.has(s.id));
    saveDb(db);
    res.json({ ok: true });
  });

  app.delete('/api/students/:id', (req: Request, res: Response) => {
    db.students = db.students.filter((s) => s.id !== req.params.id);
    saveDb(db);
    res.json({ ok: true });
  });

  // Teacher Forum
  app.post('/api/forum', (req: Request, res: Response) => {
    const post = req.body as Partial<ForumPost>;
    if (!post.title || !post.content || !post.authorName) {
      res.status(400).json({ error: 'Vui lòng điền đầy đủ tiêu đề, tác giả và nội dung.' });
      return;
    }
    const created: ForumPost = {
      id: `post_${Date.now()}`,
      title: post.title,
      category: post.category || 'Phương pháp giảng dạy',
      authorName: post.authorName,
      authorSchool: post.authorSchool || 'Giáo viên GDTC',
      content: post.content,
      attachedPlanId: post.attachedPlanId,
      attachedPlanTitle: post.attachedPlanTitle,
      attachedShareId: post.attachedShareId,
      likes: 0,
      createdAt: new Date().toISOString(),
      comments: [],
    };
    db.forumPosts.unshift(created);
    saveDb(db);
    res.json(created);
  });

  app.post('/api/forum/:id/like', (req: Request, res: Response) => {
    const post = db.forumPosts.find((p) => p.id === req.params.id);
    if (!post) {
      res.status(404).json({ error: 'Không tìm thấy bài viết.' });
      return;
    }
    post.likes += 1;
    saveDb(db);
    res.json(post);
  });

  app.post('/api/forum/:id/comments', (req: Request, res: Response) => {
    const post = db.forumPosts.find((p) => p.id === req.params.id);
    if (!post) {
      res.status(404).json({ error: 'Không tìm thấy bài viết.' });
      return;
    }
    const { authorName, authorSchool, content } = req.body as {
      authorName?: string;
      authorSchool?: string;
      content?: string;
    };
    if (!content || !content.trim()) {
      res.status(400).json({ error: 'Nội dung bình luận không được để trống.' });
      return;
    }
    post.comments.push({
      id: `cmt_${Date.now()}`,
      authorName: authorName?.trim() || 'Giáo viên tham gia',
      authorSchool: authorSchool?.trim() || 'Tổ GDTC',
      content: content.trim(),
      createdAt: new Date().toISOString(),
    });
    saveDb(db);
    res.json(post);
  });

  // Gemini AI: Generate Lesson Plan (CV 5512 / 2345 flexible by subject & level)
  app.post('/api/ai/lesson-plan', async (req: Request, res: Response) => {
    try {
      const { lessonTitle, subjectName, gradeLevel, educationLevel, periodCount, focusNotes } =
        req.body as {
          lessonTitle: string;
          subjectName: string;
          gradeLevel: string;
          educationLevel: string;
          periodCount: number;
          focusNotes: string;
        };

      const minsPerPeriod = educationLevel === 'tieu_hoc' ? 35 : 45;
      const totalMinutes = (Number(periodCount) || 1) * minsPerPeriod;

      const ai = getGeminiClient();
      const prompt = `Hãy soạn Kế hoạch bài dạy (Giáo án) môn Giáo dục thể chất cấp THPT theo Chương trình GDPT 2018 (chuẩn ${
        educationLevel === 'tieu_hoc' ? 'Công văn 2345' : 'Công văn 5512/BGDĐT-GDTrH'
      }) bằng tiếng Việt chuẩn mực sư phạm:
- Tên bài dạy: ${lessonTitle}
- Phân môn: ${subjectName}
- Cấp học: THPT, Lớp: ${gradeLevel}
- Thời lượng: ${periodCount} tiết (${totalMinutes} phút)
- Yêu cầu trọng tâm / Ghi chú chuyên môn: ${focusNotes || 'Bám sát chương trình GDPT 2018 môn GDTC THPT, phân hóa năng lực học sinh.'}

Yêu cầu trả về đúng 4 hoạt động (Mở đầu, Hình thành kiến thức mới, Luyện tập, Vận dụng) với tổng thời gian đúng bằng ${totalMinutes} phút. Lồng ghép rõ trò chơi khởi động với bóng, bài tập phân hóa theo nhóm năng lực, sửa lỗi kĩ thuật/chiến thuật thực tế và câu hỏi vận dụng phù hợp Bóng rổ Lớp ${gradeLevel || '10'}.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'Bạn là chuyên gia sư phạm Giáo dục thể chất THPT am hiểu sâu sắc Chương trình GDPT 2018, Công văn 5512/BGDĐT-GDTrH và sách giáo khoa Giáo dục thể chất 10, 11, 12 Bóng rổ (Kết nối tri thức). Viết súc tích, rõ ràng, đúng thuật ngữ sư phạm và luật bóng rổ FIBA 2018.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              objKnowledge: { type: Type.STRING },
              objGeneralComp: { type: Type.STRING },
              objSpecificComp: { type: Type.STRING },
              objDigitalAiComp: { type: Type.STRING },
              objQualities: { type: Type.STRING },
              equipTeacher: { type: Type.STRING },
              equipStudent: { type: Type.STRING },
              activities: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    duration: { type: Type.INTEGER },
                    objective: { type: Type.STRING },
                    content: { type: Type.STRING },
                    product: { type: Type.STRING },
                    step1: { type: Type.STRING },
                    step2: { type: Type.STRING },
                    step3: { type: Type.STRING },
                    step4: { type: Type.STRING },
                  },
                  required: [
                    'title',
                    'duration',
                    'objective',
                    'content',
                    'product',
                    'step1',
                    'step2',
                    'step3',
                    'step4',
                  ],
                },
              },
            },
            required: [
              'objKnowledge',
              'objGeneralComp',
              'objSpecificComp',
              'objDigitalAiComp',
              'objQualities',
              'equipTeacher',
              'equipStudent',
              'activities',
            ],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json(parsed);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Lỗi kết nối AI';
      res.status(500).json({ error: msg });
    }
  });

  // Gemini AI: Generate Detailed Personalized Learning Path for a Student
  app.post('/api/ai/learning-path', async (req: Request, res: Response) => {
    try {
      const { student, weeksHorizon } = req.body as {
        student: StudentProfile;
        weeksHorizon?: number;
      };

      if (!student) {
        res.status(400).json({ error: 'Thiếu thông tin hồ sơ học sinh.' });
        return;
      }

      const ai = getGeminiClient();
      const prompt = `Hãy phân tích hồ sơ năng lực học sinh môn Giáo dục thể chất 10 – Bóng rổ (GDPT 2018) dưới đây và xây dựng LỘ TRÌNH HỌC TẬP CÁ NHÂN HÓA CHI TIẾT trong ${
        weeksHorizon || 4
      } tuần tới:
- Họ và tên: ${student.fullName} (${student.gender}, Lớp ${student.className})
- Chiều cao: ${student.heightCm} cm | Tay thuận: ${student.dominantHand}
- Nhóm thể lực: ${student.fitnessTier}
- Điểm kỹ năng (thang 1–5): Di chuyển=${student.skills.footwork}/5, Dẫn bóng=${student.skills.dribbling}/5, Bắt & chuyền hai tay trước ngực=${student.skills.chestPass}/5, Tại chỗ ném rổ=${student.skills.setShot}/5, Hai bước ném rổ=${student.skills.layup}/5
- Tỉ lệ ném rổ trúng đích hiện tại: ${student.shotAccuracyPct}%
- Lỗi kỹ thuật thường gặp: ${student.commonErrors}
- Mục tiêu giáo viên đặt ra: ${student.teacherGoal}
- Ghi chú đặc thù: ${student.customNotes}

Yêu cầu:
1. Chẩn đoán chính xác nguyên nhân gốc rễ dựa trên chiều cao, tay thuận (nếu tay trái cần lưu ý góc tiếp cận bảng rổ và chân giậm nhảy đảo ngược!), mức độ kỹ năng.
2. Đưa ra 3–4 giai đoạn theo tuần cụ thể, mỗi giai đoạn nêu rõ bài tập trên lớp (có số hiệp/lần/cự li điều chỉnh phù hợp), bài tập tự rèn ở nhà không cần rổ, cách sửa lỗi đặc thù và tiêu chí tự kiểm tra cuối tuần.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'Bạn là huấn luyện viên và giáo viên Giáo dục thể chất môn Bóng rổ THPT dày dạn kinh nghiệm giảng dạy theo SGK Kết nối tri thức lớp 10. Gợi ý cụ thể, an toàn sinh cơ học, thiết thực và sát thực tế sân tập trường học Việt Nam.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summaryDiagnosis: { type: Type.STRING },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              priorities: { type: Type.ARRAY, items: { type: Type.STRING } },
              weeklyStages: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    weekRange: { type: Type.STRING },
                    focusTitle: { type: Type.STRING },
                    targetGoal: { type: Type.STRING },
                    classDrills: { type: Type.ARRAY, items: { type: Type.STRING } },
                    homePractice: { type: Type.STRING },
                    errorCorrection: { type: Type.STRING },
                    assessmentCheck: { type: Type.STRING },
                  },
                  required: [
                    'weekRange',
                    'focusTitle',
                    'targetGoal',
                    'classDrills',
                    'homePractice',
                    'errorCorrection',
                    'assessmentCheck',
                  ],
                },
              },
              safetyAndMotivationNote: { type: Type.STRING },
            },
            required: [
              'summaryDiagnosis',
              'strengths',
              'priorities',
              'weeklyStages',
              'safetyAndMotivationNote',
            ],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      parsed.generatedAt = new Date().toISOString();

      const stuIdx = db.students.findIndex((s) => s.id === student.id);
      if (stuIdx >= 0) {
        db.students[stuIdx].aiLearningPath = parsed;
        saveDb(db);
      }

      res.json(parsed);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Lỗi AI khi tạo lộ trình';
      res.status(500).json({ error: msg });
    }
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: {
          server: httpServer,
        },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
