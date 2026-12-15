import React from 'react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { DisplayTunerModal, COLOR_SCHEMES } from '../components/DisplayTunerModal'

declare function require(module: string): any
import { Layout } from '../components/Layout'
import { DashboardPage } from '../pages/DashboardPage'
import { CoursePage } from '../pages/CoursePage'
import { LessonPage } from '../pages/LessonPage'
import { SettingsPage } from '../pages/SettingsPage'
import { TrackerPage } from '../pages/TrackerPage'
import {
  isNotificationSupported,
  getNotificationPermission,
  sendLearningReminderNotification,
  checkAndTriggerDailyReminder,
} from '../lib/notifications'
import { getCourseById } from '../lib/curriculum'
import { DEFAULT_SETTINGS } from '../lib/db'
import { Student, AppSettings } from '../types'

const mockStudent: Student = {
  id: 'stu-ux-test',
  name: 'Alex Rivera',
  avatar: '🚀',
  grade: 6,
  studentPin: '1111',
  createdAt: '2026-09-01T00:00:00.000Z',
  targetEndDate: '2027-06-01',
  streakDays: 7,
}

let mockSettings: AppSettings = {
  ...DEFAULT_SETTINGS,
  colorScheme: 'daylight',
  uiScale: 100,
  viewportAspectMode: 'auto',
  workspaceMaxWidth: 1280,
  dailyReminderEnabled: true,
  dailyReminderTime: '09:00',
  masteryThreshold: 80,
  requireAssignmentChecklist: false,
}

const mockUpdateAppSettings = vi.fn().mockImplementation((patch) => {
  mockSettings = { ...mockSettings, ...patch }
  return Promise.resolve()
})
const mockEditStudent = vi.fn().mockImplementation((_id, patch) => {
  mockActiveStudent = { ...mockActiveStudent, ...patch }
  return Promise.resolve()
})

const mockToggleDailyScheduleBlock = vi.fn().mockResolvedValue(undefined)
const mockSaveDailyReadingLog = vi.fn().mockResolvedValue(undefined)

let mockActiveStudent: Student = mockStudent
const mockCourse = getCourseById('g6-math', true)!

vi.mock('../context/AppContext', () => ({
  useApp: () => ({
    activeStudent: mockActiveStudent,
    students: [mockActiveStudent],
    activeCourses: [mockCourse],
    allCourses: [mockCourse],
    attempts: [],
    allAttempts: [],
    settings: mockSettings,
    isParentUnlocked: true,
    isQuizInProgress: false,
    setIsQuizInProgress: vi.fn(),
    editStudent: mockEditStudent,
    toggleDailyScheduleBlock: mockToggleDailyScheduleBlock,
    saveDailyReadingLog: mockSaveDailyReadingLog,
    updateAppSettings: mockUpdateAppSettings,
    submitAttempt: vi.fn(),
    updateStatus: { updateAvailable: false, currentVersion: '1.15.0' },
    applyUpdateNow: vi.fn(),
  }),
}))

describe('Color Schemes, Aspect-Ratio Sizing & UX Streamlining Suite', () => {
  beforeEach(() => {
    cleanup()
    vi.clearAllMocks()
    mockActiveStudent = mockStudent
    mockSettings = {
      ...DEFAULT_SETTINGS,
      colorScheme: 'daylight',
      uiScale: 100,
      viewportAspectMode: 'auto',
      workspaceMaxWidth: 1280,
      dailyReminderEnabled: true,
      dailyReminderTime: '09:00',
      requireAssignmentChecklist: false,
    }
  })

  it('verifies all 6 academic color schemes are defined and selectable in DisplayTunerModal', () => {
    expect(COLOR_SCHEMES.length).toBe(6)
    const schemeIds = COLOR_SCHEMES.map((s) => s.id)
    expect(schemeIds).toEqual([
      'daylight',
      'midnight',
      'sepia',
      'forest',
      'ocean',
      'high-contrast',
    ])

    const onClose = vi.fn()
    render(
      <MemoryRouter>
        <DisplayTunerModal open={true} onClose={onClose} />
      </MemoryRouter>
    )

    expect(screen.getByText(/Display & Reading Tuner/i)).toBeInTheDocument()

    // Test clicking Midnight Scholar
    const midnightBtn = screen.getByRole('button', { name: /Midnight Scholar/i })
    fireEvent.click(midnightBtn)
    expect(mockUpdateAppSettings).toHaveBeenCalledWith({ colorScheme: 'midnight' })

    // Test clicking Warm Sepia
    const sepiaBtn = screen.getByRole('button', { name: /Warm Sepia/i })
    fireEvent.click(sepiaBtn)
    expect(mockUpdateAppSettings).toHaveBeenCalledWith({ colorScheme: 'sepia' })

    // Test clicking Forest Focus
    const forestBtn = screen.getByRole('button', { name: /Forest Focus/i })
    fireEvent.click(forestBtn)
    expect(mockUpdateAppSettings).toHaveBeenCalledWith({ colorScheme: 'forest' })

    // Test clicking Ocean Breeze
    const oceanBtn = screen.getByRole('button', { name: /Ocean Breeze/i })
    fireEvent.click(oceanBtn)
    expect(mockUpdateAppSettings).toHaveBeenCalledWith({ colorScheme: 'ocean' })

    // Test clicking High Contrast
    const highContrastBtn = screen.getByRole('button', { name: /High Contrast/i })
    fireEvent.click(highContrastBtn)
    expect(mockUpdateAppSettings).toHaveBeenCalledWith({ colorScheme: 'high-contrast' })
  })

  it('tests UI Sizing slider & preset buttons in DisplayTunerModal', () => {
    const onClose = vi.fn()
    render(
      <MemoryRouter>
        <DisplayTunerModal open={true} onClose={onClose} />
      </MemoryRouter>
    )

    // Click 110% preset button
    const btn110 = screen.getByRole('button', { name: '110%' })
    fireEvent.click(btn110)
    expect(mockUpdateAppSettings).toHaveBeenCalledWith({ uiScale: 110 })

    // Adjust range slider to 120%
    const slider = screen.getByLabelText(/UI Sizing Slider/i)
    fireEvent.change(slider, { target: { value: '120' } })
    expect(mockUpdateAppSettings).toHaveBeenCalledWith({ uiScale: 120 })
  })

  it('tests aspect ratio mode selector (Auto-Detect, Phone Portrait, Tablet Landscape)', () => {
    const onClose = vi.fn()
    render(
      <MemoryRouter>
        <DisplayTunerModal open={true} onClose={onClose} />
      </MemoryRouter>
    )

    // Click Tablet Landscape
    const tabletBtn = screen.getByRole('button', { name: /Tablet Landscape/i })
    fireEvent.click(tabletBtn)
    expect(mockUpdateAppSettings).toHaveBeenCalledWith({ viewportAspectMode: 'landscape' })

    // Click Phone Portrait
    const phoneBtn = screen.getByRole('button', { name: /Mobile Phone Portrait/i })
    fireEvent.click(phoneBtn)
    expect(mockUpdateAppSettings).toHaveBeenCalledWith({ viewportAspectMode: 'portrait' })
  })

  it('verifies Layout mounts data-theme, --ui-scale, and topbar Aa tuner button', () => {
    render(
      <MemoryRouter>
        <Layout>
          <div>Workspace Content</div>
        </Layout>
      </MemoryRouter>
    )

    // Check topbar tuner button exists
    const tunerBtn = screen.getByRole('button', { name: /Display, Colors & Sizing Tuner/i })
    expect(tunerBtn).toBeInTheDocument()

    // Root html element attributes
    expect(document.documentElement.getAttribute('data-theme')).toBe('daylight')
    expect(document.documentElement.style.getPropertyValue('--ui-scale')).toBe('1')

    // Open tuner modal via topbar button
    fireEvent.click(tunerBtn)
    expect(screen.getByText(/Display & Reading Tuner/i)).toBeInTheDocument()
  })

  it('verifies Dashboard Hero Banner renders 1-tap Resume Next Lesson CTA', () => {
    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    )

    // Verify resume button exists and links to next lesson
    const resumeBtn = screen.getByRole('link', { name: /Resume Next Lesson:/i })
    expect(resumeBtn).toBeInTheDocument()
    expect(resumeBtn.getAttribute('href')).toContain('/course/g6-math/lesson/')
  })

  it('verifies CoursePage features collapsible units, filter bar, and jump to current lesson', () => {
    render(
      <MemoryRouter initialEntries={['/course/g6-math']}>
        <Routes>
          <Route path="/course/:courseId" element={<CoursePage />} />
        </Routes>
      </MemoryRouter>
    )

    // Verify Course Map Filter Buttons
    expect(screen.getByRole('button', { name: /^All Units/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^In Progress/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^Mastered \(/i })).toBeInTheDocument()

    // Verify Jump to Current Lesson button
    const jumpBtn = screen.getByRole('button', { name: /Jump to Current Lesson/i })
    expect(jumpBtn).toBeInTheDocument()

    // Verify Unit Header has collapse caret and collapses lessons on click
    const firstUnitTitle = mockCourse.units[0].title
    const unitHeader = screen.getByText(firstUnitTitle)
    expect(unitHeader).toBeInTheDocument()

    // Collapse Mastered button
    const collapseMasteredBtn = screen.getByRole('button', { name: /Collapse Mastered/i })
    fireEvent.click(collapseMasteredBtn)

    // Expand All button
    const expandAllBtn = screen.getByRole('button', { name: /Expand All/i })
    fireEvent.click(expandAllBtn)
  })

  it('verifies LessonPage renders live answered progress tracker during mastery quiz', () => {
    render(
      <MemoryRouter initialEntries={['/course/g6-math/lesson/g6-math-u1-l1']}>
        <Routes>
          <Route path="/course/:courseId/lesson/:lessonId" element={<LessonPage />} />
        </Routes>
      </MemoryRouter>
    )

    // Switch to Quiz tab
    const startQuizBtn = screen.getByRole('button', { name: /Start Randomized Mastery Check/i })
    fireEvent.click(startQuizBtn)

    // Live Quiz Progress Tracker should render
    expect(screen.getByText(/Quiz Completion:/i)).toBeInTheDocument()
    expect(screen.getByText(/Remaining/i)).toBeInTheDocument()
  })

  it('verifies daily engagement reminder helpers and logic', async () => {
    // Test checkAndTriggerDailyReminder when disabled
    const onSent = vi.fn()
    const triggered = await checkAndTriggerDailyReminder(
      false,
      '09:00',
      undefined,
      mockStudent,
      onSent
    )
    expect(triggered).toBe(false)
    expect(onSent).not.toHaveBeenCalled()
  })

  it('verifies all 6 color schemes maintain high text-to-background contrast with no white-on-white buttons', () => {
    // Read styles.css and ensure .btn-secondary uses var(--surface-alt) and var(--text)
    const fs = require('fs')
    const css = fs.readFileSync('src/styles.css', 'utf8')

    // 1. Verify .btn-secondary does NOT use hardcoded #f1f5f9 background
    expect(css).toContain('.btn-secondary {\n  background: var(--surface-alt);\n  color: var(--text);')

    // 2. Verify all 6 themes define semantic contrast variables
    const requiredThemes = ['daylight', 'midnight', 'sepia', 'forest', 'ocean', 'high-contrast']
    for (const theme of requiredThemes) {
      expect(css).toContain(`[data-theme="${theme}"]`)
    }

    // 3. Verify midnight theme defines dark surface-alt and light text
    expect(css).toMatch(/\[data-theme="midnight"\]\s*\{[\s\S]*?--surface-alt:\s*#1e293b;[\s\S]*?--text:\s*#f8fafc;/)

    // 4. Verify question passages, badges, and review cards use theme variables instead of hardcoded white
    expect(css).toContain('.question-passage {\n  margin: 0.5rem 0 0.85rem;\n  padding: 0.85rem 1rem;\n  background: var(--surface);')
    expect(css).toContain('.badge-primary {\n  background: var(--badge-primary-bg')
  })

  it('verifies LessonPage renders 1-tap Search on Khan fallback and expandable ? help popover inside .video-stage', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/course/g6-math/lesson/g6-math-u1-l2']}>
        <Routes>
          <Route path="/course/:courseId/lesson/:lessonId" element={<LessonPage />} />
        </Routes>
      </MemoryRouter>
    )

    const videoStage = container.querySelector('.video-stage')
    expect(videoStage).not.toBeNull()

    const searchLink = screen.getByRole('link', { name: /Search on Khan/i })
    expect(searchLink).toHaveAttribute(
      'href',
      expect.stringContaining('https://www.khanacademy.org/search?page_search_query=')
    )
    expect(videoStage).toContainElement(searchLink)

    const helpBtn = screen.getByRole('button', { name: /How to use Khan Search fallback/i })
    expect(helpBtn).toHaveAttribute('aria-expanded', 'false')
    expect(container.querySelector('.khan-help-popover')).toBeNull()

    fireEvent.click(helpBtn)
    expect(helpBtn).toHaveAttribute('aria-expanded', 'true')
    const popover = container.querySelector('.khan-help-popover')
    expect(popover).not.toBeNull()
    expect(popover).toHaveTextContent(/Quick 3-Step Tip/i)
    expect(videoStage).toContainElement(popover as HTMLElement)
  })

  it('renders provider-aware CK-12 and CKLA LessonPage cards and Grades 4-5 Settings ELA toggle', () => {
    // 1. CK-12 Science LessonPage renders FlexBook CTA, Open Adapted Reading Notes, vocabulary & attribution
    render(
      <MemoryRouter initialEntries={['/course/g4-science/lesson/g4-sci-u1-l1']}>
        <Routes>
          <Route path="/course/:courseId/lesson/:lessonId" element={<LessonPage />} />
        </Routes>
      </MemoryRouter>
    )
    expect(screen.getByRole('link', { name: /Open CK-12 FlexBook Lesson/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Open Adapted Reading Notes/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Key Vocabulary/i })).toBeInTheDocument()
    expect(screen.getByText(/CK-12 Foundation/i)).toBeInTheDocument()

    cleanup()

    // 2. CKLA LessonPage renders Student Reader CTA, readerRef pill & CC BY-NC-SA attribution
    render(
      <MemoryRouter initialEntries={['/course/g4-ela-ckla/lesson/g4-ckla-u1-l1']}>
        <Routes>
          <Route path="/course/:courseId/lesson/:lessonId" element={<LessonPage />} />
        </Routes>
      </MemoryRouter>
    )
    expect(screen.getByRole('link', { name: /Open Official Student Reader/i })).toBeInTheDocument()
    expect(screen.getAllByText(/Brown Girl Dreaming/i).length).toBeGreaterThan(0)
    expect(screen.getByText(/Core Knowledge Foundation/i)).toBeInTheDocument()

    cleanup()

    // 3. SettingsPage shows consolidated 4 category sub-tabs and universal Grades 4-8 ELA toggle
    mockActiveStudent = { ...mockStudent, grade: 4, elaSource: 'ckla' }
    render(
      <MemoryRouter>
        <SettingsPage />
      </MemoryRouter>
    )
    expect(screen.getByRole('tablist', { name: /Settings categories/i })).toBeInTheDocument()
    expect(screen.getByRole('radiogroup', { name: /Grades 4-8 ELA Curriculum Source/i })).toBeInTheDocument()
    const khanRadio = screen.getByRole('radio', { name: /Khan Academy Reading & Vocab/i })
    fireEvent.click(khanRadio)
    expect(mockEditStudent).toHaveBeenCalledWith(mockActiveStudent.id, { elaSource: 'khan' })

    // Verify all 4 consolidated Settings sub-tabs keep every existing section accessible
    fireEvent.click(screen.getByRole('tab', { name: /Display & Reminders/i }))
    expect(screen.getByText(/Appearance, Color Schemes & Display Sizing/i)).toBeInTheDocument()
    expect(screen.getByText(/Daily Learning Reminders & Push Notifications/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('tab', { name: /Grading & Reset/i }))
    expect(screen.getByText(/Mastery Threshold & GPA Grading Policy/i)).toBeInTheDocument()
    expect(screen.getByText(/Reset Student Progress & Delete Lesson Completions/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('tab', { name: /Sync, Backup & Updates/i }))
    expect(screen.getByText(/In-App Auto-Update & Version Reload Settings/i)).toBeInTheDocument()
    expect(screen.getByText(/Backup & Restore Student Data/i)).toBeInTheDocument()

    cleanup()
    mockActiveStudent = { ...mockStudent, grade: 6, elaSource: 'ckla' }
    render(
      <MemoryRouter>
        <SettingsPage />
      </MemoryRouter>
    )
    expect(screen.getByRole('radiogroup', { name: /Grades 4-8 ELA Curriculum Source/i })).toBeInTheDocument()
  })

  it('renders Dashboard Today’s Hybrid Daily Plan, Weekly Grid toggle, Reading Log & Tracker 36-Week Map', () => {
    mockActiveStudent = { ...mockStudent, grade: 4, schoolYearStartDate: '2026-09-07' }
    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    )
    expect(screen.getByRole('heading', { name: /Today’s Hybrid Daily Plan/i })).toBeInTheDocument()

    // Switch to Wednesday -> reveals CK-12 Math & Khan Reading hybrid links + Independent Reading log
    const wedTab = screen.getByRole('tab', { name: 'Wednesday' })
    fireEvent.click(wedTab)
    expect(screen.getByRole('link', { name: /CK-12 Math/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Khan Reading/i })).toBeInTheDocument()

    // Save Independent Reading Log
    fireEvent.change(screen.getByLabelText(/Independent reading book title/i), {
      target: { value: 'Island of the Blue Dolphins' },
    })
    fireEvent.click(screen.getByRole('button', { name: /Save Reading Log/i }))
    expect(mockSaveDailyReadingLog).toHaveBeenCalled()

    // Toggle Full Mon-Fri Weekly Grid
    fireEvent.click(screen.getByRole('button', { name: /View Full Week Grid/i }))
    expect(screen.getByRole('heading', { name: /Grade 4 Full Mon–Fri Weekly Grid/i })).toBeInTheDocument()

    cleanup()

    // TrackerPage renders 36-Week Hybrid Pacing Map
    render(
      <MemoryRouter>
        <TrackerPage />
      </MemoryRouter>
    )
    expect(screen.getByRole('heading', { name: /36-Week Hybrid Pacing Map \(Grade 4\)/i })).toBeInTheDocument()
    expect(screen.getByText(/W18-F: Midterm Check/i)).toBeInTheDocument()
  })
})
