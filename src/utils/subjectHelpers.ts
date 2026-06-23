import type { Subject } from '../types'

export function filterSubjects(subjects: Subject[], query: string): Subject[] {
  const q = query.trim().toLowerCase()
  if (!q) return subjects
  return subjects.filter(
    (s) =>
      s.name.toLowerCase().includes(q) || s.instructor.toLowerCase().includes(q),
  )
}
