import type { DashboardStats, SubjectProgress } from '../../types'
import { getSmartInsights } from '../../utils/dashboardCalculations'

interface SmartInsightsProps {
  stats: DashboardStats
  subjectProgress: SubjectProgress[]
}

export function SmartInsights({ stats, subjectProgress }: SmartInsightsProps) {
  const insights = getSmartInsights(stats, subjectProgress)

  return (
    <section
      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
      aria-label="Smart insights"
    >
      <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">Smart Insights</h3>
      <ul className="space-y-2" role="list">
        {insights.map((insight) => (
          <li
            key={insight}
            className="flex items-start gap-2 rounded-lg bg-gray-50 px-3 py-2 text-sm text-gray-700 dark:bg-gray-800 dark:text-gray-300"
          >
            <span className="mt-0.5 text-primary-500" aria-hidden="true">●</span>
            {insight}
          </li>
        ))}
      </ul>
    </section>
  )
}
