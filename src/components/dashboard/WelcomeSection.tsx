import { getGreeting, getWelcomeSummary } from '../../utils/dashboardCalculations'
import type { DashboardStats } from '../../types'

interface WelcomeSectionProps {
  stats: DashboardStats
}

export function WelcomeSection({ stats }: WelcomeSectionProps) {
  const greeting = getGreeting()
  const summary = getWelcomeSummary(stats)

  return (
    <section
      className="mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 p-6 text-white shadow-lg sm:p-8"
      aria-label="Welcome"
    >
      <h2 className="text-2xl font-bold sm:text-3xl">{greeting}!</h2>
      <p className="mt-2 max-w-2xl text-sm text-primary-100 sm:text-base">{summary}</p>
      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
          {stats.totalSubjects} subject{stats.totalSubjects !== 1 ? 's' : ''}
        </span>
        <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
          {stats.totalAssignments} assignment{stats.totalAssignments !== 1 ? 's' : ''}
        </span>
        <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">
          {stats.totalNotes} note{stats.totalNotes !== 1 ? 's' : ''}
        </span>
      </div>
    </section>
  )
}
