import type { SubjectProgress } from '../../types'
import { ProgressBar } from '../ui/ProgressBar'

interface SubjectProgressListProps {
  progress: SubjectProgress[]
}

export function SubjectProgressList({ progress }: SubjectProgressListProps) {
  const withAssignments = progress.filter((p) => p.total > 0)

  return (
    <section
      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
      aria-label="Subject progress"
    >
      <h3 className="mb-4 text-sm font-semibold text-gray-900 dark:text-white">Subject Progress</h3>

      {withAssignments.length === 0 ? (
        <p className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
          No assignment progress yet. Add assignments to subjects to track progress.
        </p>
      ) : (
        <ul className="space-y-4" role="list">
          {withAssignments.map((item) => (
            <li key={item.subjectId}>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="truncate text-sm font-medium text-gray-900 dark:text-white">
                  {item.subjectName}
                </span>
                <span className="shrink-0 text-xs text-gray-500 dark:text-gray-400">
                  {item.completed}/{item.total}
                </span>
              </div>
              <ProgressBar value={item.percentage} color={item.color} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
