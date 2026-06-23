import type { Subject } from '../../types'
import { Button } from '../ui/Button'

interface SubjectCardProps {
  subject: Subject
  assignmentCount: number
  examCount: number
  onEdit: (subject: Subject) => void
  onDelete: (subject: Subject) => void
}

export function SubjectCard({
  subject,
  assignmentCount,
  examCount,
  onEdit,
  onDelete,
}: SubjectCardProps) {
  return (
    <article className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-900">
      <div className="flex items-start gap-3">
        <div
          className="mt-0.5 h-10 w-10 shrink-0 rounded-lg"
          style={{ backgroundColor: subject.color }}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-gray-900 dark:text-white">
            {subject.name}
          </h3>
          <p className="mt-0.5 truncate text-sm text-gray-500 dark:text-gray-400">
            {subject.instructor}
          </p>
        </div>
      </div>

      <dl className="mt-4 flex gap-4 text-xs text-gray-500 dark:text-gray-400">
        <div>
          <dt className="sr-only">Assignments</dt>
          <dd>
            <span className="font-medium text-gray-700 dark:text-gray-300">{assignmentCount}</span>{' '}
            assignment{assignmentCount !== 1 ? 's' : ''}
          </dd>
        </div>
        <div>
          <dt className="sr-only">Exams</dt>
          <dd>
            <span className="font-medium text-gray-700 dark:text-gray-300">{examCount}</span>{' '}
            exam{examCount !== 1 ? 's' : ''}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex gap-2 border-t border-gray-100 pt-4 dark:border-gray-800">
        <Button
          variant="secondary"
          size="sm"
          className="flex-1"
          onClick={() => onEdit(subject)}
          aria-label={`Edit ${subject.name}`}
        >
          Edit
        </Button>
        <Button
          variant="danger"
          size="sm"
          className="flex-1"
          onClick={() => onDelete(subject)}
          aria-label={`Delete ${subject.name}`}
        >
          Delete
        </Button>
      </div>
    </article>
  )
}
