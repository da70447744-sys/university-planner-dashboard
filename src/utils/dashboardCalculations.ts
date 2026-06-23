import type { Assignment, Subject, Exam, Note, Activity } from '../types'
import { PRIORITY_ORDER } from '../constants'
import { isDueSoon } from './dateHelpers'
import type { AssignmentFilter, AssignmentSort, DashboardStats, SubjectProgress, OverallCompletion } from '../types'
import { RECENT_ACTIVITY_LIMIT } from '../constants'
import { sortByLatestDeadline, sortByNearestDeadline, isUpcomingExam } from './dateHelpers'

export function calculateDashboardStats(
  subjects: Subject[],
  assignments: Assignment[],
  exams: Exam[],
  notesCount: number,
): DashboardStats {
  const completed = assignments.filter((a) => a.status === 'Completed').length
  const pending = assignments.filter((a) => a.status !== 'Completed').length
  const dueSoon = assignments.filter((a) => isDueSoon(a.dueDate, a.status)).length
  const upcomingExams = exams.filter((e) => isUpcomingExam(e.examDate)).length

  const nearestPending = assignments
    .filter((a) => a.status !== 'Completed')
    .sort(sortByNearestDeadline)

  return {
    totalSubjects: subjects.length,
    totalAssignments: assignments.length,
    completedAssignments: completed,
    pendingAssignments: pending,
    dueSoon,
    upcomingExams,
    totalNotes: notesCount,
    nearestDeadline: nearestPending.length > 0 ? nearestPending[0].dueDate : null,
  }
}

export function calculateOverallCompletion(assignments: Assignment[]): OverallCompletion {
  const total = assignments.length
  const completed = assignments.filter((a) => a.status === 'Completed').length
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0
  return { percentage, completed, total }
}

export function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good Morning'
  if (hour < 17) return 'Good Afternoon'
  return 'Good Evening'
}

export function getWelcomeSummary(stats: DashboardStats): string {
  if (stats.totalAssignments === 0 && stats.upcomingExams === 0) {
    return 'Get started by adding subjects, assignments, and exams.'
  }
  const parts: string[] = []
  if (stats.pendingAssignments > 0) {
    parts.push(
      `${stats.pendingAssignments} pending assignment${stats.pendingAssignments !== 1 ? 's' : ''}`,
    )
  }
  if (stats.upcomingExams > 0) {
    parts.push(`${stats.upcomingExams} upcoming exam${stats.upcomingExams !== 1 ? 's' : ''}`)
  }
  if (parts.length === 0) {
    return 'All caught up — great work staying on top of your studies!'
  }
  return `You have ${parts.join(' and ')}.`
}

export function getSmartInsights(
  stats: DashboardStats,
  subjectProgress: SubjectProgress[],
): string[] {
  const insights: string[] = []

  if (stats.dueSoon > 0) {
    insights.push(
      `You have ${stats.dueSoon} assignment${stats.dueSoon !== 1 ? 's' : ''} due soon.`,
    )
  }

  if (stats.upcomingExams === 0) {
    insights.push('No upcoming exams.')
  } else {
    insights.push(
      `You have ${stats.upcomingExams} upcoming exam${stats.upcomingExams !== 1 ? 's' : ''}.`,
    )
  }

  const withAssignments = subjectProgress
    .filter((s) => s.total > 0)
    .sort((a, b) => b.percentage - a.percentage)

  if (withAssignments.length > 0) {
    const top = withAssignments[0]
    insights.push(`${top.subjectName} is ${top.percentage}% complete.`)
  }

  if (stats.pendingAssignments === 0 && stats.totalAssignments > 0) {
    insights.push('All assignments are completed!')
  }

  return insights
}

export function getRecentActivities(activities: Activity[], limit = RECENT_ACTIVITY_LIMIT): Activity[] {
  return [...activities]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, limit)
}

export function deriveActivitiesFromEntities(
  subjects: Subject[],
  assignments: Assignment[],
  exams: Exam[],
  notes: Note[],
  limit = RECENT_ACTIVITY_LIMIT,
): Activity[] {
  const derived: Activity[] = [
    ...subjects.map((s) => ({
      id: `subject-${s.id}`,
      type: 'subject_created' as const,
      title: s.name,
      timestamp: s.createdAt,
    })),
    ...assignments.map((a) => ({
      id: `assignment-${a.id}`,
      type: 'assignment_created' as const,
      title: a.title,
      timestamp: a.createdAt,
    })),
    ...assignments
      .filter((a) => a.status === 'Completed')
      .map((a) => ({
        id: `completed-${a.id}`,
        type: 'assignment_completed' as const,
        title: a.title,
        timestamp: a.createdAt,
      })),
    ...exams.map((e) => ({
      id: `exam-${e.id}`,
      type: 'exam_added' as const,
      title: e.title,
      timestamp: e.createdAt,
    })),
    ...notes.map((n) => ({
      id: `note-${n.id}`,
      type: 'note_added' as const,
      title: n.title,
      timestamp: n.createdAt,
    })),
  ]

  return derived
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, limit)
}

export function calculateSubjectProgress(
  subjects: Subject[],
  assignments: Assignment[],
): SubjectProgress[] {
  return subjects.map((subject) => {
    const subjectAssignments = assignments.filter((a) => a.subjectId === subject.id)
    const completed = subjectAssignments.filter((a) => a.status === 'Completed').length
    const total = subjectAssignments.length
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0
    return {
      subjectId: subject.id,
      subjectName: subject.name,
      color: subject.color,
      completed,
      total,
      percentage,
    }
  })
}

export function filterAssignments(
  assignments: Assignment[],
  filter: AssignmentFilter,
  search: string,
): Assignment[] {
  let result = [...assignments]

  if (filter !== 'All') {
    result = result.filter((a) => a.status === filter)
  }

  if (search.trim()) {
    const q = search.toLowerCase()
    result = result.filter(
      (a) => a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q),
    )
  }

  return result
}

export function sortAssignments(assignments: Assignment[], sort: AssignmentSort): Assignment[] {
  const sorted = [...assignments]
  switch (sort) {
    case 'Nearest Deadline':
      return sorted.sort(sortByNearestDeadline)
    case 'Latest Deadline':
      return sorted.sort(sortByLatestDeadline)
    case 'Priority':
      return sorted.sort((a, b) => {
        const diff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
        if (diff !== 0) return diff
        return sortByNearestDeadline(a, b)
      })
    default:
      return sorted
  }
}

export function getStatusDistribution(assignments: Assignment[]) {
  return [
    { name: 'Completed', value: assignments.filter((a) => a.status === 'Completed').length, fill: '#22c55e' },
    { name: 'Pending', value: assignments.filter((a) => a.status === 'Pending').length, fill: '#f97316' },
    { name: 'In Progress', value: assignments.filter((a) => a.status === 'In Progress').length, fill: '#3b82f6' },
  ].filter((d) => d.value > 0)
}

export function getAssignmentsPerSubject(subjects: Subject[], assignments: Assignment[]) {
  return subjects.map((s) => ({
    name: s.name,
    count: assignments.filter((a) => a.subjectId === s.id).length,
    color: s.color,
  }))
}

export function getUpcomingExamsTimeline(subjects: Subject[], exams: Exam[]) {
  return exams
    .filter((e) => isUpcomingExam(e.examDate))
    .sort((a, b) => new Date(a.examDate).getTime() - new Date(b.examDate).getTime())
    .slice(0, 10)
    .map((e) => {
      const subject = subjects.find((s) => s.id === e.subjectId)
      return {
        name: e.title.length > 20 ? e.title.slice(0, 20) + '…' : e.title,
        fullName: e.title,
        date: new Date(e.examDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        daysUntil: Math.ceil((new Date(e.examDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)),
        color: subject?.color ?? '#6366f1',
      }
    })
}
