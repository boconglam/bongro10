export type EducationLevel = 'thpt' | 'thcs' | 'tieu_hoc' | 'tuy_chinh';

export type LayoutStyle = 'steps_table' | 'gv_hs_table' | 'linear';

export interface LessonActivity {
  id: string;
  title: string;
  duration: number;
  objective: string;
  content: string;
  product: string;
  step1: string;
  step2: string;
  step3: string;
  step4: string;
}

export interface LessonPlan {
  id: string;
  shareId?: string;
  createdAt: string;
  updatedAt: string;
  educationLevel: EducationLevel;
  schoolName: string;
  departmentName: string;
  teacherName: string;
  subjectName: string;
  gradeLevel: string;
  lessonTitle: string;
  ppctPeriod?: number;
  executionWeek?: number;
  periodCount: number;
  layoutStyle: LayoutStyle;
  showDigitalAiComp: boolean;
  showReflection: boolean;
  showSignatures: boolean;
  objKnowledge: string;
  objGeneralComp: string;
  objSpecificComp: string;
  objDigitalAiComp: string;
  objQualities: string;
  equipTeacher: string;
  equipStudent: string;
  activities: LessonActivity[];
  reflectionNote: string;
  approverTitle: string;
  approverName: string;
  approvalDate: string;
}

export interface OutlineLesson {
  id: string;
  title: string;
  allocatedPeriodsLabel: string;
  ppctPeriods: number[];
  note?: string;
}

export interface OutlineTopic {
  id: string;
  partLabel: string;
  title: string;
  allocatedPeriodsLabel: string;
  lessons: OutlineLesson[];
}

export interface PPCTPeriod {
  period: number;
  week: number;
  topicId: string;
  outlineTopicTitle: string;
  outlineLessonId: string;
  outlineLessonTitle: string;
  allocatedPeriodsLabel: string;
  ppctTitle: string;
  lessonName: string;
  integratedTheory?: string;
  integratedTheoryTitle?: string;
  integratedTheoryPoints?: string[];
  isExam?: boolean;
  objectives: string;
  warmupGame?: string;
  drills: string[];
  supplementaryGame?: string;
  applicationQuestions: string[];
}

export interface TechniqueVideoLink {
  id: string;
  title: string;
  url: string;
  addedAt?: string;
}

export interface TechniqueGuide {
  id: string;
  code: string;
  title: string;
  topic: string;
  periodsRange: string;
  durationSec: number;
  keyMetrics: string[];
  phases: {
    id: 'prep' | 'action' | 'finish';
    label: string;
    description: string;
    cuePoints: string[];
  }[];
  commonErrors: {
    error: string;
    cause: string;
    fix: string;
  }[];
  sgkDrills?: string[];
  customVideoUrl?: string;
  customVideoLinks?: TechniqueVideoLink[];
}

export interface RubricCriterion {
  id: string;
  name: string;
  weight: number;
  levels: {
    excellent: string;
    good: string;
    pass: string;
    fail: string;
  };
}

export interface EvaluationRubric {
  id: string;
  title: string;
  subject: string;
  techniqueTag: string;
  criteria: RubricCriterion[];
}

export type LessonMilestoneKind = 'exam' | 'end_topic' | 'end_lesson';

export interface AssessmentSpecRow {
  stt: number;
  contentArea: string;
  learningOutcome: string;
  levelKnow: string;
  levelUnderstand: string;
  levelApply: string;
  methodTool: string;
}

export interface BinaryRubricCriterion {
  id: string;
  criterion: string;
  weightLabel: string;
  isCore?: boolean;
  datStandard: string;
  chuaDatStandard: string;
}

export interface LessonAssessmentPackage {
  grade: '10' | '11' | '12';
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

export interface EvaluationRecord {
  id: string;
  rubricId: string;
  rubricTitle: string;
  studentName: string;
  className: string;
  date: string;
  scores: Record<string, 1 | 2 | 3 | 4>;
  totalPercent: number;
  resultLabel: 'Đạt (Tốt)' | 'Đạt (Khá)' | 'Đạt' | 'Chưa đạt';
  teacherComment: string;
}

export interface WeeklyProgressEntry {
  week: number;
  periodsLabel: string;
  topicSummary: string;
  className: string;
  completionRate: number;
  attendanceRate: number;
  status: 'hoan_thanh' | 'dang_day' | 'chua_day' | 'can_bo_sung';
  commonIssues: string;
  weeklyQuizPassRate: number;
  updatedAt: string;
}

export interface StudentSkillRatings {
  footwork: number; // 1-5
  dribbling: number;
  chestPass: number;
  setShot: number;
  layup: number;
}

export interface LearningPathStage {
  weekRange: string;
  focusTitle: string;
  targetGoal: string;
  classDrills: string[];
  homePractice: string;
  errorCorrection: string;
  assessmentCheck: string;
}

export interface GeneratedLearningPath {
  summaryDiagnosis: string;
  strengths: string[];
  priorities: string[];
  weeklyStages: LearningPathStage[];
  safetyAndMotivationNote: string;
  generatedAt: string;
}

export interface StudentProfile {
  id: string;
  fullName: string;
  className: string;
  gender: 'Nam' | 'Nữ';
  heightCm: number;
  dominantHand: 'Tay phải' | 'Tay trái';
  fitnessTier: 'Tốt / Năng khiếu' | 'Trung bình' | 'Cần hỗ trợ thể lực' | 'Điều chỉnh vận động';
  skills: StudentSkillRatings;
  shotAccuracyPct: number;
  commonErrors: string;
  teacherGoal: string;
  customNotes: string;
  aiLearningPath?: GeneratedLearningPath;
}

export interface ForumComment {
  id: string;
  authorName: string;
  authorSchool: string;
  content: string;
  createdAt: string;
}

export interface ForumPost {
  id: string;
  title: string;
  category:
    | 'Phương pháp giảng dạy'
    | 'Sửa lỗi kỹ thuật'
    | 'Trò chơi & Tổ chức lớp'
    | 'Chia sẻ giáo án'
    | 'Hỏi đáp học sinh';
  authorId?: string;
  authorName: string;
  authorRole?: UserRole;
  authorSchool: string;
  content: string;
  attachedPlanId?: string;
  attachedPlanTitle?: string;
  attachedShareId?: string;
  likes: number;
  createdAt: string;
  comments: ForumComment[];
}

export interface THPTGradeTopicTemplate {
  id: string;
  title: string;
  periodsHint: string;
  objectives: string;
  warmupGame: string;
  drills: string[];
  supplementaryGame: string;
  applicationQuestions: string[];
}

export interface THPTGradeTrack {
  grade: '10' | '11' | '12';
  label: string;
  status: 'active' | 'upcoming';
  statusLabel: string;
  subjectName: string;
  summary: string;
  suggestedTopics: THPTGradeTopicTemplate[];
}

export type AppSection = 'editor' | 'videos' | 'assessment' | 'personalized' | 'forum';

export type UserRole = 'super_admin' | 'admin' | 'member' | 'student';

export interface UserPermissions {
  canManageClasses: boolean;
  canManageStudents: boolean;
  canEditLessonPlans: boolean;
  canSyncLessonPlans: boolean;
  canManageVideos: boolean;
  canManageAssessments: boolean;
  canManageLearningPaths: boolean;
  canPostForum: boolean;
}

export interface UserAccount {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: UserRole;
  permissions: UserPermissions;
  claimedInviteId: string;
  createdAt: string;
  updatedAt: string;
}

export interface RoleInvite {
  id: string;
  email: string;
  role: Exclude<UserRole, 'super_admin'>;
  permissions: UserPermissions;
  assignedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface SchoolClass {
  id: string;
  name: string;
  grade: '10' | '11' | '12';
  schoolYear: string;
  teacherName: string;
  note: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

