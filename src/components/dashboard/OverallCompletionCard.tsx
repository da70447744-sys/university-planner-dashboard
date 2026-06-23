import type { OverallCompletion } from '../../types'
import { ProgressBar } from '../ui/ProgressBar'

interface OverallCompletionCardProps {
  completion: OverallCompletion
}

export function OverallCompletionCard({ completion }: OverallCompletionCardProps) {
  return (
    <section
      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
      aria-label="Overall assignment completion"
    >
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Overall Completion</h3>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
        {completion.completed} of {completion.total} assignments completed
      </p>
      <div className="mt-4">
        <ProgressBar value={completion.percentage} color="#22c55e" />
      </div>
      <p className="mt-2 text-right text-2xl font-bold text-gray-900 dark:text-white">
        {completion.percentage}%
      </p>
    </section>
  )
}
