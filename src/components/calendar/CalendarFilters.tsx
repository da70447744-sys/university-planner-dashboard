import type { CalendarFilter } from '../../utils/calendarHelpers'

interface CalendarFiltersProps {
  filter: CalendarFilter
  onChange: (filter: CalendarFilter) => void
}

const FILTERS: { value: CalendarFilter; label: string }[] = [
  { value: 'all', label: 'Show All' },
  { value: 'assignments', label: 'Assignments Only' },
  { value: 'exams', label: 'Exams Only' },
]

export function CalendarFilters({ filter, onChange }: CalendarFiltersProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filter calendar events"
    >
      {FILTERS.map((f) => (
        <button
          key={f.value}
          type="button"
          onClick={() => onChange(f.value)}
          aria-pressed={filter === f.value}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
            filter === f.value
              ? 'bg-primary-600 text-white dark:bg-primary-500'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}
