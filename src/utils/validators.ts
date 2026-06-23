import type { Subject } from '../types'

export function validateSubject(
  data: { name: string; instructor: string; color: string },
  subjects: Subject[],
  excludeId?: string,
): Record<string, string> {
  const errors: Record<string, string> = {}
  const name = data.name.trim()
  if (!name) errors.name = 'Subject name is required'
  else if (subjects.some((s) => s.name.toLowerCase() === name.toLowerCase() && s.id !== excludeId)) {
    errors.name = 'A subject with this name already exists'
  }
  if (!data.instructor.trim()) errors.instructor = 'Instructor name is required'
  if (!data.color) errors.color = 'Please select a color'
  return errors
}

export function validateAssignment(
  data: { title: string; subjectId: string; dueDate: string },
): Record<string, string> {
  const errors: Record<string, string> = {}
  if (!data.title.trim()) errors.title = 'Title is required'
  if (!data.subjectId) errors.subjectId = 'Please select a subject'
  if (!data.dueDate) errors.dueDate = 'Due date is required'
  return errors
}

export function validateExam(
  data: { title: string; subjectId: string; examDate: string },
): Record<string, string> {
  const errors: Record<string, string> = {}
  if (!data.title.trim()) errors.title = 'Title is required'
  if (!data.subjectId) errors.subjectId = 'Please select a subject'
  if (!data.examDate) errors.examDate = 'Exam date is required'
  return errors
}

export function validateNote(
  data: { title: string; content: string },
): Record<string, string> {
  const errors: Record<string, string> = {}
  if (!data.title.trim()) errors.title = 'Title is required'
  if (!data.content.trim()) errors.content = 'Content is required'
  return errors
}

export function hasErrors(errors: Record<string, string>): boolean {
  return Object.keys(errors).length > 0
}
