export const SUPPORTED_GRADES = [4, 5, 6, 7, 8] as const
export type GradeLevel = (typeof SUPPORTED_GRADES)[number]

export type SubjectId = 'math' | 'science' | 'ela' | 'social'

export type CurriculumProvider = 'khan' | 'ck12' | 'ckhg' | 'ckla'

export type ElaSource = 'ckla' | 'khan'

export interface QuestionBankItem {
  id: string
  prompt: string
  passage?: string
  type: 'mc' | 'num' | 'tf'
  choices?: string[]
  answer: string
  explanation: string
}

export interface GeneratedQuestion extends QuestionBankItem {
  fingerprint: string
  principleId: string
  principleTitle: string
}

export interface QuestionReviewItem {
  fingerprint: string
  principleId: string
  principleTitle: string
  prompt: string
  passage?: string
  studentAnswer: string
  correctAnswer: string
  isCorrect: boolean
  explanation: string
}

export interface AssignmentStep {
  id: string
  type: 'video' | 'reading' | 'practice'
  title: string
  description: string
  estimatedMinutes: number
  url?: string
}

export interface LessonAssignment {
  scopeSummary: string
  steps: AssignmentStep[]
}

export interface RemediationLink {
  label: string
  url: string
  kind: 'video' | 'article' | 'practice'
  provider: string
  requiresParentPin?: boolean
}

export interface Remediation {
  simpleSteps: string[]
  workedExample?: string
  links: RemediationLink[]
}

export interface Principle {
  id: string
  title: string
  standard: string
  summary: string
  generatorId?: string
  bank?: QuestionBankItem[]
}

export type LessonKind = 'lesson' | 'lesson_review' | 'unit_test'

export type UnitKind = 'core' | 'explore' | 'teacher_resources'

export type ExploreItemType =
  | 'simulation'
  | 'video'
  | 'experiment'
  | 'project'
  | 'reading'
  | 'game'
  | 'virtual_tour'
  | 'hands_on'

export interface ExploreItem {
  id: string
  title: string
  type: ExploreItemType
  description: string
  url?: string
  estimatedMinutes: number
  materials?: string[]
  steps?: string[]
  reflectionPrompt?: string
  requiresParentPin?: boolean
}

export type TeacherResourceKind =
  | 'pacing_guide'
  | 'answer_key'
  | 'standards_map'
  | 'printable'
  | 'discussion_guide'
  | 'assessment_rubric'
  | 'link'

export interface TeacherResource {
  id: string
  title: string
  kind: TeacherResourceKind
  description: string
  url?: string
  body?: string
}

export interface Lesson {
  id: string
  unitId: string
  title: string
  kind?: LessonKind
  partOf?: string
  isOhioExtension?: boolean
  isSupplemental?: boolean
  estimatedMinutes: number
  videoUrl: string
  videoTitle: string
  reading: string
  readerRef?: string
  keyVocabulary?: { term: string; definition: string }[]
  attribution?: string
  principles: Principle[]
  questionCount?: number
  assignment?: LessonAssignment
  remediation?: Remediation
  activity?: ExploreItem
}

export interface Unit {
  id: string
  title: string
  standards: string[]
  isOhioExtension?: boolean
  isSupplemental?: boolean
  kind?: UnitKind
  exploreItems?: ExploreItem[]
  resources?: TeacherResource[]
  lessons: Lesson[]
}

export interface ExternalCourseLink {
  label: string
  url: string
}

export interface Course {
  id: string
  subject: SubjectId
  grade: GradeLevel
  title: string
  subtitle: string
  credits: number
  color: string
  icon: string
  curriculumProvider?: CurriculumProvider
  attribution?: string
  externalCourseLinks?: ExternalCourseLink[]
  units: Unit[]
}

export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri'

export type DailyBlockKind =
  | 'math'
  | 'ela'
  | 'science'
  | 'social'
  | 'break'
  | 'reading'
  | 'catchup'

export interface DailyScheduleBlock {
  id: string
  timeLabel: string
  subjectLabel: string
  kind: DailyBlockKind
  providerLabel: string
  title: string
  description: string
  targetSubject?: SubjectId
  hybridProviderAction?: 'ck12-math' | 'khan-ela' | 'cksci-lab'
  graded: boolean
}

export interface PacingWindow {
  id: string
  startWeek: number
  endWeek: number
  label: string
  milestone?: string
  math: string
  ela: string
  science: string
  social: string
}

export interface WeeklyScheduleTemplate {
  grade: GradeLevel
  blocks: Record<Weekday, DailyScheduleBlock[]>
  pacingWindows: PacingWindow[]
}

export interface DailyCheckinRecord {
  completedBlockIds: string[]
  readingMinutes?: number
  readingBookTitle?: string
  updatedAt: string
}

export interface Student {
  id: string
  name: string
  avatar: string
  grade: GradeLevel
  elaSource?: ElaSource
  studentPin: string
  createdAt: string
  updatedAt?: string
  targetEndDate: string
  schoolYearStartDate?: string
  dailyCheckins?: Record<string, DailyCheckinRecord>
  streakDays: number
  lastActiveDate?: string
}

export interface Enrollment {
  id: string
  studentId: string
  courseId: string
  grade: GradeLevel
  enrolledAt: string
}

export interface AttemptRecord {
  id: string
  studentId: string
  courseId: string
  unitId: string
  lessonId: string
  kind: LessonKind
  attemptNumber: number
  seed: number
  scorePercent: number
  correctCount: number
  totalCount: number
  passed: boolean
  questionFingerprints: string[]
  missedPrincipleIds: string[]
  reviewItems?: QuestionReviewItem[]
  completedAt: string
}

export type DeviceRole = 'parent' | 'student'

export interface ConnectedParentDevice {
  id: string
  name: string
  linkedAt: string
  lastSeenAt?: string
}

export interface FamilySyncConfig {
  enabled: boolean
  familyCode: string
  syncEndpointUrl: string
  deviceRole: DeviceRole
  boundStudentId?: string
  parentDeviceId?: string
  parentName?: string
  autoSyncIntervalMin: 0 | 5 | 15
  lastSyncedAt?: string
}

export type ColorSchemeId =
  | 'daylight'
  | 'midnight'
  | 'sepia'
  | 'forest'
  | 'ocean'
  | 'high-contrast'

export type ViewportAspectMode = 'auto' | 'portrait' | 'landscape'

export interface AppSettings {
  id: 'global'
  appId: 'home-school-lite'
  parentPin: string
  masteryThreshold: number
  masteryQuestionCount?: number
  retryPenaltyPercent: number
  lessonWeight: number
  unitTestWeight: number
  requireAssignmentChecklist: boolean
  includeOhioAdjustments?: boolean
  autoCheckUpdates: boolean
  updateCheckIntervalMin: 0 | 15 | 60
  autoApplyUpdates: boolean
  lastUpdateCheck?: string
  colorScheme?: ColorSchemeId
  uiScale?: number // 85 to 125, default 100
  viewportAspectMode?: ViewportAspectMode // 'auto' | 'portrait' | 'landscape'
  workspaceMaxWidth?: number // 960 to 1600, default 1280
  dailyReminderEnabled?: boolean
  dailyReminderTime?: string // "09:00"
  lastDailyReminderDate?: string
  updatedAt?: string
  deletedStudentIds?: string[]
  deletedAttemptIds?: string[]
  connectedParents?: ConnectedParentDevice[]
  familySync?: FamilySyncConfig
}

export interface BackupPayload {
  app: 'home-school-lite'
  schemaVersion: 1
  familyCode?: string
  exportedAt: string
  deletedStudentIds?: string[]
  deletedAttemptIds?: string[]
  students: Student[]
  enrollments: Enrollment[]
  attempts: AttemptRecord[]
  settings: AppSettings
}

export interface RemoteVersionInfo {
  appId: string
  version: string
  buildTime: string
  commit: string
}
