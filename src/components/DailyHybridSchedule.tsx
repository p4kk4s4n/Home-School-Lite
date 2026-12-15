import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import {
  getCheckinKey,
  getGradeHybridSchedule,
  getHybridExternalUrl,
  getPacingWindowForWeek,
  resolveCurrentSchoolWeekAndDay,
  TOTAL_SCHOOL_WEEKS,
  WEEKDAYS,
} from '../data/hybridSchedule'
import { CourseProgressSummary } from '../lib/progress'
import { Weekday } from '../types'

interface Props {
  progressSummaries: CourseProgressSummary[]
}

export const DailyHybridSchedule: React.FC<Props> = ({ progressSummaries }) => {
  const { activeStudent, toggleDailyScheduleBlock, saveDailyReadingLog } = useApp()

  const defaultToday = useMemo(
    () =>
      resolveCurrentSchoolWeekAndDay(
        activeStudent?.schoolYearStartDate,
        activeStudent?.createdAt
      ),
    [activeStudent?.schoolYearStartDate, activeStudent?.createdAt]
  )

  const [selectedWeek, setSelectedWeek] = useState<number>(defaultToday.week)
  const [selectedDay, setSelectedDay] = useState<Weekday>(defaultToday.day)
  const [showFullGrid, setShowFullGrid] = useState<boolean>(false)

  useEffect(() => {
    setSelectedWeek(defaultToday.week)
    setSelectedDay(defaultToday.day)
  }, [activeStudent?.id, defaultToday.week, defaultToday.day])

  const grade = activeStudent?.grade ?? 4
  const template = useMemo(() => getGradeHybridSchedule(grade), [grade])
  const pacingWindow = useMemo(
    () => getPacingWindowForWeek(grade, selectedWeek),
    [grade, selectedWeek]
  )

  const checkinKey = getCheckinKey(selectedWeek, selectedDay)
  const checkin = activeStudent?.dailyCheckins?.[checkinKey]
  const completedIds = useMemo(
    () => new Set(checkin?.completedBlockIds ?? []),
    [checkin?.completedBlockIds]
  )

  const [bookTitle, setBookTitle] = useState<string>(checkin?.readingBookTitle ?? '')
  const [readingMinutes, setReadingMinutes] = useState<string>(
    checkin?.readingMinutes ? String(checkin.readingMinutes) : '30'
  )
  const [savedNotice, setSavedNotice] = useState<boolean>(false)

  useEffect(() => {
    setBookTitle(checkin?.readingBookTitle ?? '')
    setReadingMinutes(checkin?.readingMinutes ? String(checkin.readingMinutes) : '30')
    setSavedNotice(false)
  }, [checkinKey, checkin?.readingBookTitle, checkin?.readingMinutes])

  const dayBlocks = template.blocks[selectedDay] ?? []
  const completedCount = dayBlocks.filter((b) => completedIds.has(b.id)).length

  const summaryBySubject = useMemo(() => {
    const map = new Map<string, CourseProgressSummary>()
    for (const s of progressSummaries) {
      map.set(s.course.subject, s)
    }
    return map
  }, [progressSummaries])

  if (!activeStudent) return null

  const handleSaveReading = async (e: React.FormEvent) => {
    e.preventDefault()
    const mins = Number(readingMinutes) || 0
    await saveDailyReadingLog(selectedWeek, selectedDay, mins, bookTitle)
    setSavedNotice(true)
  }

  const isDefaultToday =
    selectedWeek === defaultToday.week && selectedDay === defaultToday.day

  return (
    <section className="card hybrid-schedule-card" aria-label="Today's Hybrid Daily Plan">
      <div className="section-header hybrid-schedule-header">
        <div>
          <span className="course-subject-tag">
            GRADE {grade} HYBRID DAILY CADENCE • WEEK {selectedWeek} OF {TOTAL_SCHOOL_WEEKS}
          </span>
          <h2>Today’s Hybrid Daily Plan</h2>
          <p className="muted">
            Balanced Mon–Fri blend of Khan Academy, CK-12 FlexBooks, Core Knowledge (CKLA / CKHG / CKSci), movement breaks &amp; independent reading.
          </p>
        </div>
        <div className="hybrid-schedule-controls">
          <label className="sr-only" htmlFor="hybrid-week-select">
            School Week
          </label>
          <select
            id="hybrid-week-select"
            className="form-control-sm"
            value={selectedWeek}
            onChange={(e) => setSelectedWeek(Number(e.target.value))}
          >
            {Array.from({ length: TOTAL_SCHOOL_WEEKS }, (_, i) => i + 1).map((w) => (
              <option key={w} value={w}>
                Week {w}
              </option>
            ))}
          </select>
          {!isDefaultToday && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setSelectedWeek(defaultToday.week)
                setSelectedDay(defaultToday.day)
              }}
            >
              Today (W{defaultToday.week})
            </button>
          )}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowFullGrid((prev) => !prev)}
            aria-expanded={showFullGrid}
          >
            {showFullGrid ? 'Hide Full Week Grid' : 'View Full Week Grid'}
          </button>
        </div>
      </div>

      {/* Weekday switcher pills + Daily progress */}
      <div className="hybrid-toolbar-row">
        <div className="weekday-pills" role="tablist" aria-label="Day of week">
          {WEEKDAYS.map((wd) => {
            const active = selectedDay === wd.id
            return (
              <button
                key={wd.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`weekday-pill ${active ? 'weekday-pill-active' : ''}`}
                onClick={() => setSelectedDay(wd.id)}
              >
                {wd.label}
              </button>
            )
          })}
        </div>

        <div className="daily-progress-pill" aria-live="polite">
          <span>
            Day Progress: <strong>{completedCount}</strong> / {dayBlocks.length} blocks
          </span>
          {defaultToday.isWeekend && isDefaultToday && (
            <span className="badge badge-glass">Weekend • Friday Catch-Up View</span>
          )}
        </div>
      </div>

      {/* Active Pacing Window Banner */}
      <div className="pacing-focus-banner">
        <div className="pacing-focus-header">
          <strong>Pacing Window: {pacingWindow.label}</strong>
          {pacingWindow.milestone && (
            <span className="badge badge-gold">{pacingWindow.milestone}</span>
          )}
        </div>
        <div className="pacing-focus-topics">
          <div>
            <span className="pacing-topic-label">Math:</span> {pacingWindow.math}
          </div>
          <div>
            <span className="pacing-topic-label">ELA:</span> {pacingWindow.ela}
          </div>
          <div>
            <span className="pacing-topic-label">Science:</span> {pacingWindow.science}
          </div>
          <div>
            <span className="pacing-topic-label">Social Studies:</span> {pacingWindow.social}
          </div>
        </div>
      </div>

      {/* Daily Time-Block Checklist */}
      <div className="daily-block-list">
        {dayBlocks.map((block) => {
          const isChecked = completedIds.has(block.id)
          const subjectSummary = block.targetSubject
            ? summaryBySubject.get(block.targetSubject)
            : undefined
          const nextLesson = subjectSummary?.nextLesson?.lesson

          return (
            <div
              key={block.id}
              className={`daily-block-row ${isChecked ? 'daily-block-done' : ''} ${
                !block.graded ? 'daily-block-routine' : ''
              }`}
            >
              <label className="daily-block-check">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => void toggleDailyScheduleBlock(selectedWeek, selectedDay, block.id)}
                  aria-label={`Mark ${block.subjectLabel} (${block.timeLabel}) complete`}
                />
                <span className="daily-block-time">{block.timeLabel}</span>
              </label>

              <div className="daily-block-body">
                <div className="daily-block-title-row">
                  <strong>{block.title}</strong>
                  <span className="badge badge-glass">{block.providerLabel}</span>
                  {!block.graded && (
                    <span className="daily-ungraded-tag">Unweighted Daily Habit</span>
                  )}
                </div>
                <p className="daily-block-desc">{block.description}</p>

                {block.kind === 'reading' && (
                  <form className="reading-log-row" onSubmit={(e) => void handleSaveReading(e)}>
                    <input
                      type="text"
                      className="form-control-sm"
                      placeholder="Book / chapter title (optional)"
                      value={bookTitle}
                      onChange={(e) => {
                        setBookTitle(e.target.value)
                        setSavedNotice(false)
                      }}
                      aria-label="Independent reading book title"
                    />
                    <input
                      type="number"
                      min={0}
                      max={240}
                      className="form-control-sm reading-mins-input"
                      value={readingMinutes}
                      onChange={(e) => {
                        setReadingMinutes(e.target.value)
                        setSavedNotice(false)
                      }}
                      aria-label="Independent reading minutes"
                    />
                    <span className="muted">min</span>
                    <button type="submit" className="btn btn-secondary btn-sm">
                      Save Reading Log
                    </button>
                    {savedNotice && <span className="badge badge-gold">Saved!</span>}
                  </form>
                )}
              </div>

              <div className="daily-block-actions">
                {subjectSummary && (
                  <Link
                    to={
                      nextLesson
                        ? `/course/${subjectSummary.course.id}/lesson/${nextLesson.id}`
                        : `/course/${subjectSummary.course.id}`
                    }
                    className="btn btn-primary btn-sm"
                  >
                    {nextLesson ? 'Open In-App Lesson' : 'Course Map'}
                  </Link>
                )}
                {block.hybridProviderAction === 'ck12-math' && (
                  <a
                    href={getHybridExternalUrl(grade, 'ck12-math')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    ↗ CK-12 Math
                  </a>
                )}
                {block.hybridProviderAction === 'khan-ela' && (
                  <>
                    {(grade === 4 || grade === 5) && (
                      <Link to={`/course/g${grade}-ela`} className="btn btn-secondary btn-sm">
                        Khan ELA In-App
                      </Link>
                    )}
                    <a
                      href={getHybridExternalUrl(grade, 'khan-ela')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      ↗ Khan Reading
                    </a>
                  </>
                )}
                {block.hybridProviderAction === 'cksci-lab' && (
                  <a
                    href={getHybridExternalUrl(grade, 'cksci-lab')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    ↗ CKSci Labs
                  </a>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Collapsible Full Mon-Fri Weekly Grid */}
      {showFullGrid && (
        <div className="weekly-grid-wrapper">
          <h3>Grade {grade} Full Mon–Fri Weekly Grid</h3>
          <div className="table-scroll">
            <table className="weekly-grid-table">
              <thead>
                <tr>
                  <th>Time Block</th>
                  {WEEKDAYS.map((wd) => (
                    <th key={wd.id}>{wd.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {template.blocks.mon.map((_, rowIdx) => (
                  <tr key={rowIdx}>
                    <td className="weekly-grid-time-cell">
                      <strong>{template.blocks.mon[rowIdx]?.subjectLabel}</strong>
                      <div className="muted">{template.blocks.mon[rowIdx]?.timeLabel}</div>
                    </td>
                    {WEEKDAYS.map((wd) => {
                      const cell = template.blocks[wd.id]?.[rowIdx]
                      if (!cell) return <td key={wd.id}>—</td>
                      return (
                        <td
                          key={wd.id}
                          className={selectedDay === wd.id ? 'weekly-grid-active-col' : ''}
                        >
                          <div className="weekly-grid-provider">{cell.providerLabel}</div>
                          <div>{cell.description}</div>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  )
}
