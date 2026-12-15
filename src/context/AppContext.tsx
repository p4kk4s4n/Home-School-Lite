import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { ALL_COURSES, getCoursesForGrade } from '../lib/curriculum'
import {
  createStudent,
  DEFAULT_SETTINGS,
  deleteAttempt,
  deleteLessonAttempts,
  deleteStudent,
  ensureEnrollmentsForGrade,
  getAllAttempts,
  getSettings,
  getStudentAttempts,
  getStudents,
  recordQuizAttempt,
  resetStudentProgress,
  saveSettings,
  updateStudent,
} from '../lib/db'
import { getLocalItem, removeLocalItem, setLocalItem, STORAGE_KEYS } from '../lib/storage'
import { pushFamilyCircleToCloud, syncFamilyCircle, SyncStatusResult } from '../lib/sync'
import {
  applyAppUpdate,
  checkForAppUpdate,
  getCurrentBuildInfo,
  UpdateCheckResult,
} from '../lib/update'
import { AppSettings, AttemptRecord, Course, DailyCheckinRecord, GradeLevel, Student, Weekday } from '../types'

interface AppContextValue {
  loading: boolean
  students: Student[]
  activeStudent: Student | null
  activeCourses: Course[]
  allCourses: Course[]
  attempts: AttemptRecord[]
  allAttempts: AttemptRecord[]
  settings: AppSettings
  isParentUnlocked: boolean
  isQuizInProgress: boolean
  setIsQuizInProgress: (active: boolean) => void
  selectStudent: (studentId: string) => Promise<void>
  addStudent: (input: {
    name: string
    avatar: string
    grade: GradeLevel
    studentPin?: string
    targetEndDate?: string
  }) => Promise<Student>
  editStudent: (
    studentId: string,
    patch: Partial<
      Pick<
        Student,
        | 'name'
        | 'avatar'
        | 'grade'
        | 'elaSource'
        | 'studentPin'
        | 'targetEndDate'
        | 'schoolYearStartDate'
        | 'dailyCheckins'
      >
    >
  ) => Promise<void>
  toggleDailyScheduleBlock: (week: number, day: Weekday, blockId: string) => Promise<void>
  saveDailyReadingLog: (
    week: number,
    day: Weekday,
    readingMinutes: number,
    readingBookTitle: string
  ) => Promise<void>
  removeStudent: (studentId: string) => Promise<void>
  deleteAttempt: (attemptId: string) => Promise<void>
  deleteLessonAttempts: (
    studentId: string,
    courseId: string,
    lessonId: string
  ) => Promise<number>
  resetStudentProgress: (studentId: string) => Promise<number>
  submitAttempt: (
    input: Omit<AttemptRecord, 'id' | 'attemptNumber' | 'completedAt'>
  ) => Promise<AttemptRecord>
  updateAppSettings: (patch: Partial<AppSettings>) => Promise<void>
  unlockParent: (pin: string) => boolean
  lockParent: () => void
  reloadAllData: () => Promise<void>
  // Update checker
  updateStatus: UpdateCheckResult | null
  checkingUpdate: boolean
  triggerUpdateCheck: () => Promise<UpdateCheckResult>
  applyUpdateNow: () => Promise<void>
  // Family cloud sync
  syncingFamily: boolean
  lastSyncResult: SyncStatusResult | null
  triggerFamilySync: () => Promise<SyncStatusResult>
  // PWA Install / Shortcut Prompt
  canInstallPwa: boolean
  isStandalone: boolean
  promptInstallPwa: () => Promise<'accepted' | 'dismissed' | 'unavailable'>
}

const AppContext = createContext<AppContextValue | null>(null)

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(true)
  const [students, setStudents] = useState<Student[]>([])
  const [activeStudentId, setActiveStudentId] = useState<string | null>(() =>
    getLocalItem(STORAGE_KEYS.ACTIVE_STUDENT_ID)
  )
  const [attempts, setAttempts] = useState<AttemptRecord[]>([])
  const [allAttempts, setAllAttempts] = useState<AttemptRecord[]>([])
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS)
  const [isParentUnlocked, setIsParentUnlocked] = useState<boolean>(() => {
    const until = Number(getLocalItem(STORAGE_KEYS.PARENT_UNLOCKED_UNTIL) || '0')
    return until > Date.now()
  })
  const [isQuizInProgress, setIsQuizInProgress] = useState(false)
  const [updateStatus, setUpdateStatus] = useState<UpdateCheckResult | null>(() => {
    const current = getCurrentBuildInfo()
    return {
      updateAvailable: false,
      currentVersion: current.version,
      currentBuildTime: current.buildTime,
      currentCommit: current.commit,
      remote: null,
      checkedAt: new Date().toISOString(),
    }
  })
  const [checkingUpdate, setCheckingUpdate] = useState(false)
  const [syncingFamily, setSyncingFamily] = useState(false)
  const [lastSyncResult, setLastSyncResult] = useState<SyncStatusResult | null>(null)

  // Native PWA beforeinstallprompt capture & standalone detection
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<any>(null)
  const [isStandalone, setIsStandalone] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true ||
      document.referrer.includes('android-app://')
    )
  })

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredInstallPrompt(e)
    }

    const handleAppInstalled = () => {
      setDeferredInstallPrompt(null)
      setIsStandalone(true)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
    }
  }, [])

  const promptInstallPwa = useCallback(async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    if (!deferredInstallPrompt) {
      return 'unavailable'
    }
    try {
      await deferredInstallPrompt.prompt()
      const choiceResult = await deferredInstallPrompt.userChoice
      setDeferredInstallPrompt(null)
      return choiceResult.outcome === 'accepted' ? 'accepted' : 'dismissed'
    } catch {
      return 'unavailable'
    }
  }, [deferredInstallPrompt])

  const quizInProgressRef = useRef(isQuizInProgress)
  quizInProgressRef.current = isQuizInProgress

  const refreshStateFromDb = useCallback(async () => {
    const [loadedSettings, loadedStudents, loadedAllAttempts] = await Promise.all([
      getSettings(),
      getStudents(),
      getAllAttempts(),
    ])
    setSettings(loadedSettings)
    setAllAttempts(loadedAllAttempts)

    let finalStudents = loadedStudents
    if (finalStudents.length === 0) {
      const starter = await createStudent({
        name: 'Alex Scholar',
        avatar: '🚀',
        grade: 4,
        studentPin: '1111',
      })
      finalStudents = [starter]
    }
    setStudents(finalStudents)

    // If this device is bound to a specific student via Family Sync, lock to that student
    const boundId =
      loadedSettings.familySync?.enabled &&
      loadedSettings.familySync?.deviceRole === 'student'
        ? loadedSettings.familySync.boundStudentId
        : undefined

    const storedId = boundId || getLocalItem(STORAGE_KEYS.ACTIVE_STUDENT_ID)
    const chosen =
      finalStudents.find((s) => s.id === storedId) ?? finalStudents[0] ?? null

    if (chosen) {
      setActiveStudentId(chosen.id)
      setLocalItem(STORAGE_KEYS.ACTIVE_STUDENT_ID, chosen.id)
      await ensureEnrollmentsForGrade(chosen.id, chosen.grade, chosen.elaSource ?? 'ckla')
      const studentAttempts = await getStudentAttempts(chosen.id)
      setAttempts(studentAttempts)
    } else {
      setActiveStudentId(null)
      setAttempts([])
    }
  }, [])

  const reloadAllData = useCallback(async () => {
    setLoading(true)
    try {
      await refreshStateFromDb()
    } finally {
      setLoading(false)
    }
  }, [refreshStateFromDb])

  useEffect(() => {
    void reloadAllData()
  }, [reloadAllData])

  const triggerFamilySync = useCallback(async (): Promise<SyncStatusResult> => {
    setSyncingFamily(true)
    try {
      const res = await syncFamilyCircle()
      setLastSyncResult(res)
      if (res.ok) {
        await refreshStateFromDb()
      }
      return res
    } finally {
      setSyncingFamily(false)
    }
  }, [refreshStateFromDb])

  const activeStudent = useMemo(
    () => students.find((s) => s.id === activeStudentId) ?? students[0] ?? null,
    [students, activeStudentId]
  )

  const activeCourses = useMemo(() => {
    const includeOhio = settings.includeOhioAdjustments ?? true
    return activeStudent
      ? getCoursesForGrade(
          activeStudent.grade,
          includeOhio,
          activeStudent.elaSource ?? 'ckla'
        )
      : getCoursesForGrade(4, includeOhio, 'ckla')
  }, [activeStudent, settings.includeOhioAdjustments])

  const selectStudent = useCallback(
    async (studentId: string) => {
      // If bound as a student device without parent unlock, prevent switching to another student
      if (
        settings.familySync?.enabled &&
        settings.familySync.deviceRole === 'student' &&
        settings.familySync.boundStudentId &&
        settings.familySync.boundStudentId !== studentId &&
        !isParentUnlocked
      ) {
        return
      }
      setActiveStudentId(studentId)
      setLocalItem(STORAGE_KEYS.ACTIVE_STUDENT_ID, studentId)
      const all = await getStudents()
      setStudents(all)
      const found = all.find((s) => s.id === studentId)
      if (found) {
        await ensureEnrollmentsForGrade(found.id, found.grade, found.elaSource ?? 'ckla')
        const att = await getStudentAttempts(found.id)
        setAttempts(att)
      }
    },
    [settings.familySync, isParentUnlocked]
  )

  const addStudent = useCallback(
    async (input: {
      name: string
      avatar: string
      grade: GradeLevel
      studentPin?: string
      targetEndDate?: string
    }) => {
      const created = await createStudent(input)
      await refreshStateFromDb()
      setActiveStudentId(created.id)
      setLocalItem(STORAGE_KEYS.ACTIVE_STUDENT_ID, created.id)
      const att = await getStudentAttempts(created.id)
      setAttempts(att)
      if (settings.familySync?.enabled) {
        void triggerFamilySync()
      }
      return created
    },
    [refreshStateFromDb, settings.familySync?.enabled, triggerFamilySync]
  )

  const editStudent = useCallback(
    async (
      studentId: string,
      patch: Partial<
        Pick<
          Student,
          | 'name'
          | 'avatar'
          | 'grade'
          | 'elaSource'
          | 'studentPin'
          | 'targetEndDate'
          | 'schoolYearStartDate'
          | 'dailyCheckins'
        >
      >
    ) => {
      await updateStudent(studentId, patch)
      await refreshStateFromDb()
      if (settings.familySync?.enabled) {
        void triggerFamilySync()
      }
    },
    [refreshStateFromDb, settings.familySync?.enabled, triggerFamilySync]
  )

  const toggleDailyScheduleBlock = useCallback(
    async (week: number, day: Weekday, blockId: string) => {
      if (!activeStudent) return
      const key = `W${week}-${day}`
      const existingCheckins = activeStudent.dailyCheckins ?? {}
      const currentRecord: DailyCheckinRecord = existingCheckins[key] ?? {
        completedBlockIds: [],
        updatedAt: new Date().toISOString(),
      }
      const hasBlock = currentRecord.completedBlockIds.includes(blockId)
      const nextCompleted = hasBlock
        ? currentRecord.completedBlockIds.filter((id) => id !== blockId)
        : [...currentRecord.completedBlockIds, blockId]
      const nextCheckins: Record<string, DailyCheckinRecord> = {
        ...existingCheckins,
        [key]: {
          ...currentRecord,
          completedBlockIds: nextCompleted,
          updatedAt: new Date().toISOString(),
        },
      }
      await updateStudent(activeStudent.id, { dailyCheckins: nextCheckins })
      await refreshStateFromDb()
      if (settings.familySync?.enabled) {
        void triggerFamilySync()
      }
    },
    [activeStudent, refreshStateFromDb, settings.familySync?.enabled, triggerFamilySync]
  )

  const saveDailyReadingLog = useCallback(
    async (week: number, day: Weekday, readingMinutes: number, readingBookTitle: string) => {
      if (!activeStudent) return
      const key = `W${week}-${day}`
      const existingCheckins = activeStudent.dailyCheckins ?? {}
      const currentRecord: DailyCheckinRecord = existingCheckins[key] ?? {
        completedBlockIds: [],
        updatedAt: new Date().toISOString(),
      }
      const nextCheckins: Record<string, DailyCheckinRecord> = {
        ...existingCheckins,
        [key]: {
          ...currentRecord,
          readingMinutes: Math.max(0, Math.round(readingMinutes)),
          readingBookTitle: readingBookTitle.trim(),
          updatedAt: new Date().toISOString(),
        },
      }
      await updateStudent(activeStudent.id, { dailyCheckins: nextCheckins })
      await refreshStateFromDb()
      if (settings.familySync?.enabled) {
        void triggerFamilySync()
      }
    },
    [activeStudent, refreshStateFromDb, settings.familySync?.enabled, triggerFamilySync]
  )

  const removeStudent = useCallback(
    async (studentId: string) => {
      await deleteStudent(studentId)
      if (getLocalItem(STORAGE_KEYS.ACTIVE_STUDENT_ID) === studentId) {
        removeLocalItem(STORAGE_KEYS.ACTIVE_STUDENT_ID)
      }
      await refreshStateFromDb()
      if (settings.familySync?.enabled) {
        try {
          await pushFamilyCircleToCloud()
        } catch {
          // background sync push
        }
      }
    },
    [refreshStateFromDb, settings.familySync?.enabled]
  )

  const deleteAttemptItem = useCallback(
    async (attemptId: string) => {
      await deleteAttempt(attemptId)
      await refreshStateFromDb()
      if (settings.familySync?.enabled) {
        try {
          await pushFamilyCircleToCloud()
        } catch {
          // background sync push
        }
      }
    },
    [refreshStateFromDb, settings.familySync?.enabled]
  )

  const deleteLessonAttemptsForStudent = useCallback(
    async (studentId: string, courseId: string, lessonId: string) => {
      const count = await deleteLessonAttempts(studentId, courseId, lessonId)
      await refreshStateFromDb()
      if (settings.familySync?.enabled) {
        try {
          await pushFamilyCircleToCloud()
        } catch {
          // background sync push
        }
      }
      return count
    },
    [refreshStateFromDb, settings.familySync?.enabled]
  )

  const resetProgressForStudent = useCallback(
    async (studentId: string) => {
      const count = await resetStudentProgress(studentId)
      await refreshStateFromDb()
      if (settings.familySync?.enabled) {
        try {
          await pushFamilyCircleToCloud()
        } catch {
          // background sync push
        }
      }
      return count
    },
    [refreshStateFromDb, settings.familySync?.enabled]
  )

  const submitAttempt = useCallback(
    async (input: Omit<AttemptRecord, 'id' | 'attemptNumber' | 'completedAt'>) => {
      const record = await recordQuizAttempt(input)
      const [updatedStudents, updatedAttempts, updatedAllAttempts] = await Promise.all([
        getStudents(),
        getStudentAttempts(input.studentId),
        getAllAttempts(),
      ])
      setStudents(updatedStudents)
      setAttempts(updatedAttempts)
      setAllAttempts(updatedAllAttempts)

      if (settings.familySync?.enabled) {
        void triggerFamilySync()
      }
      return record
    },
    [settings.familySync?.enabled, triggerFamilySync]
  )

  const updateAppSettings = useCallback(
    async (patch: Partial<AppSettings>) => {
      const saved = await saveSettings(patch)
      setSettings(saved)
      if (saved.familySync?.enabled) {
        void triggerFamilySync()
      }
    },
    [triggerFamilySync]
  )

  const unlockParent = useCallback(
    (pin: string) => {
      if (pin.trim() === settings.parentPin) {
        setIsParentUnlocked(true)
        setLocalItem(
          STORAGE_KEYS.PARENT_UNLOCKED_UNTIL,
          String(Date.now() + 30 * 60 * 1000)
        )
        return true
      }
      return false
    },
    [settings.parentPin]
  )

  const lockParent = useCallback(() => {
    setIsParentUnlocked(false)
    removeLocalItem(STORAGE_KEYS.PARENT_UNLOCKED_UNTIL)
  }, [])

  const triggerUpdateCheck = useCallback(async () => {
    setCheckingUpdate(true)
    try {
      const res = await checkForAppUpdate()
      setUpdateStatus(res)
      const saved = await saveSettings({
        lastUpdateCheck: res.checkedAt,
        updatedAt: settings.updatedAt,
      })
      setSettings(saved)
      if (res.updateAvailable && saved.autoApplyUpdates && !quizInProgressRef.current) {
        await applyAppUpdate()
      }
      return res
    } finally {
      setCheckingUpdate(false)
    }
  }, [settings.updatedAt])

  const applyUpdateNow = useCallback(async () => {
    await applyAppUpdate()
  }, [])

  // Auto-check for deployed app updates
  useEffect(() => {
    if (!settings.autoCheckUpdates) return

    void triggerUpdateCheck()

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && settings.autoCheckUpdates) {
        void triggerUpdateCheck()
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    let timer: ReturnType<typeof setInterval> | null = null
    if (settings.updateCheckIntervalMin > 0) {
      timer = setInterval(
        () => {
          void triggerUpdateCheck()
        },
        settings.updateCheckIntervalMin * 60 * 1000
      )
    }

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (timer) clearInterval(timer)
    }
  }, [settings.autoCheckUpdates, settings.updateCheckIntervalMin, triggerUpdateCheck])

  // Auto-sync Family Circle across devices on launch, tab focus, and interval
  useEffect(() => {
    const syncCfg = settings.familySync
    if (!syncCfg?.enabled || !syncCfg.familyCode) return

    void triggerFamilySync()

    const onFocusSync = () => {
      if (document.visibilityState === 'visible' && !quizInProgressRef.current) {
        void triggerFamilySync()
      }
    }
    document.addEventListener('visibilitychange', onFocusSync)

    let timer: ReturnType<typeof setInterval> | null = null
    if (syncCfg.autoSyncIntervalMin > 0) {
      timer = setInterval(
        () => {
          if (!quizInProgressRef.current) {
            void triggerFamilySync()
          }
        },
        syncCfg.autoSyncIntervalMin * 60 * 1000
      )
    }

    return () => {
      document.removeEventListener('visibilitychange', onFocusSync)
      if (timer) clearInterval(timer)
    }
  }, [
    settings.familySync?.enabled,
    settings.familySync?.familyCode,
    settings.familySync?.autoSyncIntervalMin,
    triggerFamilySync,
  ])

  const value = useMemo<AppContextValue>(
    () => ({
      loading,
      students,
      activeStudent,
      activeCourses,
      allCourses: ALL_COURSES,
      attempts,
      allAttempts,
      settings,
      isParentUnlocked,
      isQuizInProgress,
      setIsQuizInProgress,
      selectStudent,
      addStudent,
      editStudent,
      toggleDailyScheduleBlock,
      saveDailyReadingLog,
      removeStudent,
      deleteAttempt: deleteAttemptItem,
      deleteLessonAttempts: deleteLessonAttemptsForStudent,
      resetStudentProgress: resetProgressForStudent,
      submitAttempt,
      updateAppSettings,
      unlockParent,
      lockParent,
      reloadAllData,
      updateStatus,
      checkingUpdate,
      triggerUpdateCheck,
      applyUpdateNow,
      syncingFamily,
      lastSyncResult,
      triggerFamilySync,
      canInstallPwa: !!deferredInstallPrompt,
      isStandalone,
      promptInstallPwa,
    }),
    [
      loading,
      students,
      activeStudent,
      activeCourses,
      attempts,
      allAttempts,
      settings,
      isParentUnlocked,
      isQuizInProgress,
      selectStudent,
      addStudent,
      editStudent,
      toggleDailyScheduleBlock,
      saveDailyReadingLog,
      removeStudent,
      deleteAttemptItem,
      deleteLessonAttemptsForStudent,
      resetProgressForStudent,
      submitAttempt,
      updateAppSettings,
      unlockParent,
      lockParent,
      reloadAllData,
      updateStatus,
      checkingUpdate,
      triggerUpdateCheck,
      applyUpdateNow,
      syncingFamily,
      lastSyncResult,
      triggerFamilySync,
      deferredInstallPrompt,
      isStandalone,
      promptInstallPwa,
    ]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useApp must be used inside <AppProvider>')
  }
  return ctx
}
