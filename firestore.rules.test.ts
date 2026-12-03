import fs from 'fs';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';

let testEnv: RulesTestEnvironment;

function buildValidActivity(overrides: Record<string, unknown> = {}) {
  return {
    id: 'act_1',
    title: 'Hoạt động 1: Mở đầu',
    duration: 8,
    objective: 'Khởi động làm nóng cơ thể',
    content: 'Chạy nhẹ quanh sân và xoay khớp',
    product: 'Học sinh thực hiện đúng biên độ',
    step1: 'GV giao nhiệm vụ',
    step2: 'HS thực hiện theo đội hình',
    step3: 'Báo cáo nhận xét',
    step4: 'GV kết luận',
    ...overrides,
  };
}

function buildValidLessonPlan(ownerId: string, planId: string, overrides: Record<string, unknown> = {}) {
  return {
    id: planId,
    ownerId,
    shareId: '',
    clientCreatedAt: '2026-12-02T10:00:00.000Z',
    clientUpdatedAt: '2026-12-02T10:00:00.000Z',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    educationLevel: 'thpt',
    schoolName: 'THPT Mẫu',
    departmentName: 'TỔ: VẬT LÍ - GDTC',
    teacherName: 'Nguyễn Văn A',
    subjectName: 'Giáo dục thể chất (Bóng rổ 10)',
    gradeLevel: '10',
    lessonTitle: 'Chủ đề 1 - Bài 1: Lịch sử và luật bóng rổ',
    ppctPeriod: 1,
    executionWeek: 1,
    periodCount: 1,
    layoutStyle: 'steps_table',
    showDigitalAiComp: false,
    showReflection: true,
    showSignatures: true,
    objKnowledge: 'Kiến thức chuẩn',
    objGeneralComp: 'Năng lực chung',
    objSpecificComp: 'Năng lực đặc thù',
    objDigitalAiComp: '',
    objQualities: 'Phẩm chất',
    equipTeacher: 'Còi, bóng rổ',
    equipStudent: 'Trang phục thể thao',
    activities: [buildValidActivity()],
    reflectionNote: '',
    approverTitle: 'TỔ TRƯỞNG CHUYÊN MÔN',
    approverName: 'Trần Văn B',
    approvalDate: 'Ngày ... tháng ... năm ...',
    ...overrides,
  };
}

export async function runSecurityRulesTests() {
  const rules = fs.readFileSync('firestore.rules', 'utf8');
  testEnv = await initializeTestEnvironment({
    projectId: 'eduplan-5512-security-test',
    firestore: { rules },
  });

  try {
    const u1 = testEnv.authenticatedContext('u1', {
      email: 'u1@example.com',
      email_verified: true,
    });
    const u1Unverified = testEnv.authenticatedContext('u1', {
      email: 'u1@example.com',
      email_verified: false,
    });
    const attacker = testEnv.authenticatedContext('attacker', {
      email: 'attacker@example.com',
      email_verified: true,
    });
    const anon = testEnv.unauthenticatedContext();

    // Seed parent workspace for u1 via securityRulesDisabled
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      const adminDb = ctx.firestore();
      await setDoc(doc(adminDb, 'users', 'u1'), {
        uid: 'u1',
        email: 'u1@example.com',
        displayName: 'GV U1',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
      await setDoc(doc(adminDb, 'users', 'u2'), {
        uid: 'u2',
        email: 'u2@example.com',
        displayName: 'GV U2',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
      await setDoc(doc(adminDb, 'users/u2/lessonPlans/plan_u2'), {
        ...buildValidLessonPlan('u2', 'plan_u2'),
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
    });

    // Valid baseline: owner creates & lists own plan
    await assertSucceeds(
      setDoc(doc(u1.firestore(), 'users/u1/lessonPlans/plan_1'), buildValidLessonPlan('u1', 'plan_1'))
    );
    await assertSucceeds(
      getDocs(query(collection(u1.firestore(), 'users/u1/lessonPlans'), where('ownerId', '==', 'u1')))
    );

    // #1 Unauthenticated read/write
    await assertFails(getDoc(doc(anon.firestore(), 'users/u1/lessonPlans/plan_1')));
    await assertFails(
      setDoc(doc(anon.firestore(), 'users/u1/lessonPlans/plan_x'), buildValidLessonPlan('u1', 'plan_x'))
    );

    // #2 Unverified email spoof
    await assertFails(
      setDoc(
        doc(u1Unverified.firestore(), 'users/u1/lessonPlans/plan_unverified'),
        buildValidLessonPlan('u1', 'plan_unverified')
      )
    );

    // #3 Cross-user PII theft
    await assertFails(getDoc(doc(attacker.firestore(), 'users/u1')));

    // #4 Root users collection scraping
    await assertFails(getDocs(collection(attacker.firestore(), 'users')));

    // #5 Identity spoofing (ownerId mismatch)
    await assertFails(
      setDoc(
        doc(u1.firestore(), 'users/u1/lessonPlans/plan_spoof'),
        buildValidLessonPlan('u1', 'plan_spoof', { ownerId: 'u2' })
      )
    );

    // #6 Shadow / Ghost field injection
    await assertFails(
      setDoc(
        doc(u1.firestore(), 'users/u1/lessonPlans/plan_ghost'),
        buildValidLessonPlan('u1', 'plan_ghost', { isAdmin: true })
      )
    );

    // #7 Path variable ID poisoning
    await assertFails(
      setDoc(
        doc(u1.firestore(), 'users/u1/lessonPlans/bad$id_poison'),
        buildValidLessonPlan('u1', 'bad$id_poison')
      )
    );

    // #8 Client-forged timestamp
    await assertFails(
      setDoc(
        doc(u1.firestore(), 'users/u1/lessonPlans/plan_time'),
        buildValidLessonPlan('u1', 'plan_time', {
          createdAt: Timestamp.fromMillis(1000),
          updatedAt: Timestamp.fromMillis(1000),
        })
      )
    );

    // #9 Immortal field mutation
    await assertFails(
      updateDoc(doc(u1.firestore(), 'users/u1/lessonPlans/plan_1'), {
        ownerId: 'attacker',
        updatedAt: serverTimestamp(),
      })
    );

    // #10 Orphaned subcollection write (parent workspace missing)
    await assertFails(
      setDoc(
        doc(attacker.firestore(), 'users/attacker/lessonPlans/plan_orphan'),
        buildValidLessonPlan('attacker', 'plan_orphan')
      )
    );

    // #11 Array / String exhaustion (13 activities > 12 max, or >300 char title)
    await assertFails(
      setDoc(
        doc(u1.firestore(), 'users/u1/lessonPlans/plan_oversized'),
        buildValidLessonPlan('u1', 'plan_oversized', {
          activities: Array.from({ length: 13 }, (_, i) => buildValidActivity({ id: `act_${i}` })),
        })
      )
    );

    // #12 Cross-user list scraping
    await assertFails(
      getDocs(query(collection(attacker.firestore(), 'users/u2/lessonPlans'), where('ownerId', '==', 'u2')))
    );
  } finally {
    await testEnv.cleanup();
  }
}
