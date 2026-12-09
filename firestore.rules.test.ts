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

const ALL_PERMS = {
  canManageClasses: true,
  canManageStudents: true,
  canEditLessonPlans: true,
  canSyncLessonPlans: true,
  canManageVideos: true,
  canManageAssessments: true,
  canManageLearningPaths: true,
  canPostForum: true,
};

const STUDENT_PERMS = {
  canManageClasses: false,
  canManageStudents: false,
  canEditLessonPlans: false,
  canSyncLessonPlans: false,
  canManageVideos: false,
  canManageAssessments: false,
  canManageLearningPaths: false,
  canPostForum: true,
};

export async function runSecurityRulesTests() {
  const rules = fs.readFileSync('firestore.rules', 'utf8');
  testEnv = await initializeTestEnvironment({
    projectId: 'eduplan-5512-rbac-test',
    firestore: { rules },
  });

  try {
    const superAdmin = testEnv.authenticatedContext('sa_uid', {
      email: 'boconglam@gmail.com',
      email_verified: true,
    });
    const unverifiedSa = testEnv.authenticatedContext('sa_uid', {
      email: 'boconglam@gmail.com',
      email_verified: false,
    });
    const student = testEnv.authenticatedContext('stu_uid', {
      email: 'student1@example.com',
      email_verified: true,
    });
    const anon = testEnv.unauthenticatedContext();

    // Super Admin creates own profile
    await assertSucceeds(
      setDoc(doc(superAdmin.firestore(), 'users/sa_uid'), {
        uid: 'sa_uid',
        email: 'boconglam@gmail.com',
        displayName: 'Bồ Công Lâm',
        photoURL: '',
        role: 'super_admin',
        permissions: ALL_PERMS,
        claimedInviteId: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    );

    // Student creates own safe profile
    await assertSucceeds(
      setDoc(doc(student.firestore(), 'users/stu_uid'), {
        uid: 'stu_uid',
        email: 'student1@example.com',
        displayName: 'Học sinh 1',
        photoURL: '',
        role: 'student',
        permissions: STUDENT_PERMS,
        claimedInviteId: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    );

    // #1 Unauthenticated read/write denied
    await assertFails(getDoc(doc(anon.firestore(), 'classes/cls_10A1')));

    // #2 Unverified email spoof denied
    await assertFails(
      setDoc(doc(unverifiedSa.firestore(), 'classes/cls_spoof'), {
        id: 'cls_spoof',
        name: '10A1',
        grade: '10',
        schoolYear: '2025-2026',
        teacherName: 'GV',
        note: '',
        visibility: 'school',
        createdBy: 'sa_uid',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    );

    // #3 Self-assigned admin on create denied
    const attacker = testEnv.authenticatedContext('att_uid', {
      email: 'attacker@example.com',
      email_verified: true,
    });
    await assertFails(
      setDoc(doc(attacker.firestore(), 'users/att_uid'), {
        uid: 'att_uid',
        email: 'attacker@example.com',
        displayName: 'Attacker',
        photoURL: '',
        role: 'admin',
        permissions: ALL_PERMS,
        claimedInviteId: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    );

    // #4 Privilege escalation on update denied
    await assertFails(
      updateDoc(doc(student.firestore(), 'users/stu_uid'), {
        role: 'admin',
        permissions: ALL_PERMS,
        updatedAt: serverTimestamp(),
      })
    );

    // #5 Cross-user PII theft & root list scraping denied
    await assertFails(getDoc(doc(student.firestore(), 'users/sa_uid')));
    await assertFails(getDocs(collection(student.firestore(), 'users')));

    // #6 Student mutating classes denied
    await assertFails(
      setDoc(doc(student.firestore(), 'classes/cls_hack'), {
        id: 'cls_hack',
        name: '10A9',
        grade: '10',
        schoolYear: '2025-2026',
        teacherName: 'HS',
        note: '',
        visibility: 'school',
        createdBy: 'stu_uid',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    );

    // #7 Student mutating students roster denied
    await assertFails(
      setDoc(doc(student.firestore(), 'students/stu_hack'), {
        id: 'stu_hack',
        fullName: 'Hack',
        className: '10A1',
        gender: 'Nam',
        heightCm: 170,
        dominantHand: 'Tay phải',
        fitnessTier: 'Trung bình',
        skills: { footwork: 3, dribbling: 3, chestPass: 3, setShot: 3, layup: 3 },
        shotAccuracyPct: 50,
        commonErrors: '',
        teacherGoal: '',
        customNotes: '',
        visibility: 'school',
        createdBy: 'stu_uid',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    );

    // #8 Student mutating technique video links denied
    await assertFails(
      setDoc(doc(student.firestore(), 'techniqueLinks/tech_move'), {
        techId: 'tech_move',
        links: [],
        visibility: 'public',
        updatedBy: 'stu_uid',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    );

    // #9 Student creating fake role invite denied
    await assertFails(
      setDoc(doc(student.firestore(), 'roleInvites/inv_fake'), {
        id: 'inv_fake',
        email: 'student1@example.com',
        role: 'admin',
        permissions: ALL_PERMS,
        assignedBy: 'stu_uid',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    );

    // #10 Shadow field injection denied even for Super Admin
    await assertFails(
      setDoc(doc(superAdmin.firestore(), 'classes/cls_ghost'), {
        id: 'cls_ghost',
        name: '10A1',
        grade: '10',
        schoolYear: '2025-2026',
        teacherName: 'Bồ Công Lâm',
        note: '',
        visibility: 'school',
        createdBy: 'sa_uid',
        ghostField: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    );

    // #11 Client-forged timestamp denied
    await assertFails(
      setDoc(doc(superAdmin.firestore(), 'classes/cls_time'), {
        id: 'cls_time',
        name: '10A2',
        grade: '10',
        schoolYear: '2025-2026',
        teacherName: 'Bồ Công Lâm',
        note: '',
        visibility: 'school',
        createdBy: 'sa_uid',
        createdAt: Timestamp.fromMillis(1000),
        updatedAt: Timestamp.fromMillis(1000),
      })
    );

    // #12 Student CAN post a question on forumPosts & list sharedLessons
    await assertSucceeds(
      setDoc(doc(student.firestore(), 'forumPosts/post_q1'), {
        id: 'post_q1',
        title: 'Em hỏi về lỗi chạy bước khi lên rổ',
        category: 'Hỏi đáp học sinh',
        authorId: 'stu_uid',
        authorName: 'Học sinh 1',
        authorRole: 'student',
        authorSchool: 'Lớp 10A1',
        content: 'Thầy ơi bước nào đặt chân trụ trước ạ?',
        attachedPlanId: '',
        attachedPlanTitle: '',
        attachedShareId: '',
        likes: 0,
        comments: [],
        visibility: 'community',
        clientCreatedAt: new Date().toISOString(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    );
    await assertSucceeds(
      getDocs(query(collection(student.firestore(), 'sharedLessons'), where('visibility', '==', 'class')))
    );

    // #13 Super Admin CAN create and update own lessonPlan, while shadow fields & immutable changes are denied
    const sampleLesson = {
      id: 'plan_seed_g12_t5',
      ownerId: 'sa_uid',
      shareId: 'br12-tiet-05',
      visibility: 'class',
      clientCreatedAt: '2026-01-15T00:00:00.000Z',
      clientUpdatedAt: '2026-01-15T00:00:00.000Z',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      educationLevel: 'thpt',
      schoolName: 'TRƯỜNG THPT HUỲNH TẤN PHÁT',
      departmentName: 'TỔ: VẬT LÍ - GDTC',
      teacherName: 'Bồ Công Lâm',
      subjectName: 'Giáo dục thể chất (Bóng rổ 12)',
      gradeLevel: '12',
      lessonTitle: 'Kĩ thuật di chuyển đổi hướng hình chữ V',
      ppctPeriod: 5,
      executionWeek: 3,
      periodCount: 1,
      layoutStyle: 'steps_table',
      showDigitalAiComp: true,
      showReflection: true,
      showSignatures: true,
      objKnowledge: 'Kiến thức',
      objGeneralComp: 'Năng lực chung',
      objSpecificComp: 'Năng lực đặc thù',
      objDigitalAiComp: 'Năng lực số',
      objQualities: 'Phẩm chất',
      equipTeacher: 'Còi, bóng',
      equipStudent: 'Giày thể thao',
      activities: [
        {
          id: 'act_1',
          title: 'Hoạt động 1: Khởi động',
          duration: 8,
          objective: 'Mục tiêu',
          content: 'Nội dung',
          product: 'Sản phẩm',
          step1: 'B1',
          step2: 'B2',
          step3: 'B3',
          step4: 'B4',
        },
      ],
      reflectionNote: '',
      approverTitle: 'TỔ TRƯỞNG CHUYÊN MÔN',
      approverName: 'Nguyễn Thị Hoa',
      approvalDate: 'Ngày ..... tháng ..... năm 2026',
    };
    const planRef = doc(superAdmin.firestore(), 'users/sa_uid/lessonPlans/plan_seed_g12_t5');
    await assertSucceeds(setDoc(planRef, sampleLesson));
    await assertSucceeds(
      updateDoc(planRef, {
        lessonTitle: 'Kĩ thuật di chuyển đổi hướng hình chữ V (Cập nhật)',
        clientUpdatedAt: '2026-01-16T00:00:00.000Z',
        updatedAt: serverTimestamp(),
      })
    );
    await assertFails(
      updateDoc(planRef, {
        ownerId: 'stu_uid',
        updatedAt: serverTimestamp(),
      })
    );
    await assertFails(
      updateDoc(planRef, {
        ghostField: true,
        updatedAt: serverTimestamp(),
      })
    );
  } finally {
    await testEnv.cleanup();
  }
}
