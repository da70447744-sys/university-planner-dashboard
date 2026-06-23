import type { ReactNode } from 'react'
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter'

interface StatCardProps {
  label: string
  value: number | string
  icon: ReactNode
  accent?: string
  animate?: boolean
}

export function StatCard({ label, value, icon, accent = 'bg-primary-50 text-primary-600 dark:bg-primary-950 dark:text-primary-400', animate = true }: StatCardProps) {
  const numericValue = typeof value === 'number' ? value : null
  const animated = useAnimatedCounter(numericValue ?? 0)
  const display = numericValue !== null && animate ? animated : value

  return (
    <div className="group rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-gray-700 dark:bg-gray-900">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
            {label}
          </dt>
          <dd className="mt-2 truncate text-2xl font-bold tabular-nums text-gray-900 dark:text-white">
            {display}
          </dd>
        </div>
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-transform group-hover:scale-110 ${accent}`}
          aria-hidden="true"
        >
          {icon}
        </div>
      </div>
    </div>
  )
}
