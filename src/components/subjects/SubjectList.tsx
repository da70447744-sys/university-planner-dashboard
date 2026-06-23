import { useMemo } from 'react'
import type { Subject } from '../../types'
import { SubjectCard } from './SubjectCard'

interface SubjectListProps {
  subjects: Subject[]
  assignments: { subjectId: string }[]
  exams: { subjectId: string }[]
  onEdit: (subject: Subject) => void
  onDelete: (subject: Subject) => void
}

export function SubjectList({
  subjects,
  assignments,
  exams,
  onEdit,
  onDelete,
}: SubjectListProps) {
  const counts = useMemo(() => {
    const assignmentMap = new Map<string, number>()
    const examMap = new Map<string, number>()
    for (const a of assignments) {
      assignmentMap.set(a.subjectId, (assignmentMap.get(a.subjectId) ?? 0) + 1)
    }
    for (const e of exams) {
      examMap.set(e.subjectId, (examMap.get(e.subjectId) ?? 0) + 1)
    }
    return { assignmentMap, examMap }
  }, [assignments, exams])

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
      {subjects.map((subject) => (
        <li key={subject.id}>
          <SubjectCard
            subject={subject}
            assignmentCount={counts.assignmentMap.get(subject.id) ?? 0}
            examCount={counts.examMap.get(subject.id) ?? 0}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </li>
      ))}
    </ul>
  )
}
