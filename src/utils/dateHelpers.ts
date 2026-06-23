import {
  differenceInDays,
  differenceInMinutes,
  isAfter,
  isBefore,
  isToday,
  isTomorrow,
  parseISO,
  startOfDay,
} from 'date-fns'
import type { Assignment, Exam } from '../types'
import { DUE_SOON_DAYS, EXAM_UPCOMING_SOON_DAYS } from '../constants'

export function parseDate(dateStr: string): Date {
  return parseISO(dateStr)
}

export function isOverdue(dueDate: string, status: string): boolean {
  if (status === 'Completed') return false
  return isBefore(startOfDay(parseISO(dueDate)), startOfDay(new Date()))
}

export function isDueSoon(dueDate: string, status: string): boolean {
  if (status === 'Completed') return false
  const days = differenceInDays(startOfDay(parseISO(dueDate)), startOfDay(new Date()))
  return days >= 0 && days <= DUE_SOON_DAYS
}

export function formatDueDate(dateStr: string): string {
  const date = parseISO(dateStr)
  if (isToday(date)) return 'Today'
  if (isTomorrow(date)) return 'Tomorrow'
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function getCountdown(examDate: string): { days: number; hours: number; minutes: number } {
  const now = new Date()
  const target = parseISO(examDate)
  if (isBefore(target, now)) {
    return { days: 0, hours: 0, minutes: 0 }
  }
  const totalMinutes = differenceInMinutes(target, now)
  const days = Math.floor(totalMinutes / (60 * 24))
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60)
  const minutes = totalMinutes % 60
  return { days, hours, minutes }
}

export function isUpcomingExam(examDate: string): boolean {
  return isAfter(parseISO(examDate), new Date())
}

export function isPastExam(examDate: string): boolean {
  return isBefore(parseISO(examDate), new Date())
}

export function isExamUpcomingSoon(examDate: string): boolean {
  if (isPastExam(examDate)) return false
  const days = differenceInDays(parseISO(examDate), new Date())
  return days >= 0 && days <= EXAM_UPCOMING_SOON_DAYS
}

export function formatExamDateTime(dateStr: string): string {
  const date = parseISO(dateStr)
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function toDatetimeLocalValue(dateStr: string): string {
  const date = parseISO(dateStr)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function sortByNearestExam(a: Exam, b: Exam): number {
  return parseISO(a.examDate).getTime() - parseISO(b.examDate).getTime()
}

export function sortByNearestDeadline(a: Assignment, b: Assignment): number {
  return parseISO(a.dueDate).getTime() - parseISO(b.dueDate).getTime()
}

export function sortByLatestDeadline(a: Assignment, b: Assignment): number {
  return parseISO(b.dueDate).getTime() - parseISO(a.dueDate).getTime()
}

export function getNearestDeadline(assignments: Assignment[]): string | null {
  const pending = assignments
    .filter((a) => a.status !== 'Completed')
    .sort(sortByNearestDeadline)
  if (pending.length === 0) return null
  return pending[0].dueDate
}
