import type { EventInput } from '@fullcalendar/core'
import { parseISO } from 'date-fns'
import type { Assignment, Exam, Subject } from '../types'

export type CalendarFilter = 'all' | 'assignments' | 'exams'

export function buildCalendarEvents(
  assignments: Assignment[],
  exams: Exam[],
  getSubjectById: (id: string) => Subject | undefined,
  filter: CalendarFilter,
): EventInput[] {
  const events: EventInput[] = []

  if (filter === 'all' || filter === 'assignments') {
    for (const assignment of assignments) {
      const subject = getSubjectById(assignment.subjectId)
      const color = subject?.color ?? '#6366f1'
      events.push({
        id: `assignment-${assignment.id}`,
        title: assignment.title,
        start: assignment.dueDate,
        allDay: true,
        backgroundColor: color,
        borderColor: color,
        classNames: ['fc-event-assignment'],
        extendedProps: {
          type: 'assignment',
          entityId: assignment.id,
          subjectName: subject?.name ?? 'Unknown',
          color,
          status: assignment.status,
          priority: assignment.priority,
          description: assignment.description,
          date: assignment.dueDate,
        },
      })
    }
  }

  if (filter === 'all' || filter === 'exams') {
    for (const exam of exams) {
      const subject = getSubjectById(exam.subjectId)
      const color = subject?.color ?? '#8b5cf6'
      const hasTime = exam.examDate.includes('T')
      events.push({
        id: `exam-${exam.id}`,
        title: exam.title,
        start: exam.examDate,
        allDay: !hasTime,
        backgroundColor: color,
        borderColor: color,
        classNames: ['fc-event-exam'],
        extendedProps: {
          type: 'exam',
          entityId: exam.id,
          subjectName: subject?.name ?? 'Unknown',
          color,
          location: exam.location,
          date: exam.examDate,
        },
      })
    }
  }

  return events
}

export function formatEventDate(dateStr: string): string {
  const date = parseISO(dateStr)
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatEventTime(dateStr: string, isAllDay: boolean): string {
  if (isAllDay || !dateStr.includes('T')) return 'All day'
  const date = parseISO(dateStr)
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}
