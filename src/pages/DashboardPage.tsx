import { useMemo, useState } from 'react'
import { AssignmentForm } from '../components/assignments/AssignmentForm'
import { AssignmentsPerSubjectChart } from '../components/dashboard/AssignmentsPerSubjectChart'
import { ExamsTimelineChart } from '../components/dashboard/ExamsTimelineChart'
import { OverallCompletionCard } from '../components/dashboard/OverallCompletionCard'
import { QuickActions, type QuickActionType } from '../components/dashboard/QuickActions'
import { RecentActivity } from '../components/dashboard/RecentActivity'
import { SmartInsights } from '../components/dashboard/SmartInsights'
import { StatCard } from '../components/dashboard/StatCard'
import { StatusDistributionChart } from '../components/dashboard/StatusDistributionChart'
import { SubjectProgressList } from '../components/dashboard/SubjectProgressList'
import { WelcomeSection } from '../components/dashboard/WelcomeSection'
import { ExamForm } from '../components/exams/ExamForm'
import { NoteForm } from '../components/notes/NoteForm'
import { SubjectForm } from '../components/subjects/SubjectForm'
import { Modal } from '../components/ui/Modal'
import { PageSkeleton } from '../components/ui/Skeleton'
import { RECENT_ACTIVITY_LIMIT } from '../constants'
import { usePlanner } from '../hooks/usePlanner'
import { formatDueDate } from '../utils/dateHelpers'
import {
  calculateDashboardStats,
  calculateOverallCompletion,
  calculateSubjectProgress,
  deriveActivitiesFromEntities,
  getRecentActivities,
} from '../utils/dashboardCalculations'

const MODAL_TITLES: Record<QuickActionType, string> = {
  subject: 'Add Subject',
  assignment: 'Add Assignment',
  exam: 'Add Exam',
  note: 'Add Note',
}

const StatIcons = {
  subjects: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  assignments: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>
  ),
  completed: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  pending: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  dueSoon: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  exams: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  notes: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  ),
  deadline: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
}

export function DashboardPage() {
  const { subjects, assignments, exams, notes, activities, isLoading } = usePlanner()
  const [activeModal, setActiveModal] = useState<QuickActionType | null>(null)

  const stats = useMemo(
    () => calculateDashboardStats(subjects, assignments, exams, notes.length),
    [subjects, assignments, exams, notes.length],
  )

  const subjectProgress = useMemo(
    () => calculateSubjectProgress(subjects, assignments),
    [subjects, assignments],
  )

  const overallCompletion = useMemo(
    () => calculateOverallCompletion(assignments),
    [assignments],
  )

  const recentActivities = useMemo(() => {
    if (activities.length > 0) {
      return getRecentActivities(activities, RECENT_ACTIVITY_LIMIT)
    }
    return deriveActivitiesFromEntities(
      subjects,
      assignments,
      exams,
      notes,
      RECENT_ACTIVITY_LIMIT,
    )
  }, [activities, subjects, assignments, exams, notes])

  const nearestDeadlineLabel = stats.nearestDeadline
    ? formatDueDate(stats.nearestDeadline)
    : 'None'

  if (isLoading) return <PageSkeleton />

  function closeModal() {
    setActiveModal(null)
  }

  function openModal(type: QuickActionType) {
    setActiveModal(type)
  }

  function switchToSubject() {
    setActiveModal('subject')
  }

  return (
    <div className="page-enter space-y-6">
      <WelcomeSection stats={stats} />

      <QuickActions onAction={openModal} />

      <section aria-label="Dashboard statistics">
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Total Subjects" value={stats.totalSubjects} icon={StatIcons.subjects} />
          <StatCard label="Total Assignments" value={stats.totalAssignments} icon={StatIcons.assignments} />
          <StatCard label="Completed" value={stats.completedAssignments} icon={StatIcons.completed} accent="bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400" />
          <StatCard label="Pending" value={stats.pendingAssignments} icon={StatIcons.pending} accent="bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400" />
          <StatCard label="Due Within 3 Days" value={stats.dueSoon} icon={StatIcons.dueSoon} accent="bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400" />
          <StatCard label="Upcoming Exams" value={stats.upcomingExams} icon={StatIcons.exams} />
          <StatCard label="Total Notes" value={stats.totalNotes} icon={StatIcons.notes} />
          <StatCard
            label="Nearest Deadline"
            value={nearestDeadlineLabel}
            icon={StatIcons.deadline}
            animate={false}
          />
        </dl>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <OverallCompletionCard completion={overallCompletion} />
        <SmartInsights stats={stats} subjectProgress={subjectProgress} />
      </div>

      <SubjectProgressList progress={subjectProgress} />

      <div className="grid gap-6 lg:grid-cols-3">
        <StatusDistributionChart assignments={assignments} />
        <AssignmentsPerSubjectChart subjects={subjects} assignments={assignments} />
        <ExamsTimelineChart subjects={subjects} exams={exams} />
      </div>

      <RecentActivity activities={recentActivities} />

      <Modal isOpen={activeModal === 'subject'} onClose={closeModal} title={MODAL_TITLES.subject}>
        <SubjectForm onSuccess={closeModal} onCancel={closeModal} />
      </Modal>

      <Modal isOpen={activeModal === 'assignment'} onClose={closeModal} title={MODAL_TITLES.assignment}>
        <AssignmentForm
          onSuccess={closeModal}
          onCancel={closeModal}
          onRequestSubject={switchToSubject}
        />
      </Modal>

      <Modal isOpen={activeModal === 'exam'} onClose={closeModal} title={MODAL_TITLES.exam}>
        <ExamForm
          onSuccess={closeModal}
          onCancel={closeModal}
          onRequestSubject={switchToSubject}
        />
      </Modal>

      <Modal isOpen={activeModal === 'note'} onClose={closeModal} title={MODAL_TITLES.note}>
        <NoteForm onSuccess={closeModal} onCancel={closeModal} />
      </Modal>
    </div>
  )
}
