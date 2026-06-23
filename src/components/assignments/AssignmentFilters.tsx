import type { AssignmentFilter, AssignmentSort } from '../../types'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'

interface AssignmentFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  filter: AssignmentFilter
  onFilterChange: (filter: AssignmentFilter) => void
  sort: AssignmentSort | 'Custom Order'
  onSortChange: (sort: AssignmentSort | 'Custom Order') => void
  canReorder: boolean
}

const FILTERS: AssignmentFilter[] = ['All', 'Pending', 'In Progress', 'Completed']

const SORT_OPTIONS: { value: AssignmentSort | 'Custom Order'; label: string }[] = [
  { value: 'Custom Order', label: 'Custom Order' },
  { value: 'Nearest Deadline', label: 'Nearest Deadline' },
  { value: 'Latest Deadline', label: 'Latest Deadline' },
  { value: 'Priority', label: 'Priority' },
]

export function AssignmentFilters({
  search,
  onSearchChange,
  filter,
  onFilterChange,
  sort,
  onSortChange,
  canReorder,
}: AssignmentFiltersProps) {
  const sortOptions = canReorder
    ? SORT_OPTIONS
    : SORT_OPTIONS.filter((o) => o.value !== 'Custom Order')

  return (
    <div className="space-y-4">
      <Input
        label="Search assignments"
        type="search"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by title or description..."
        aria-label="Search assignments by title or description"
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => onFilterChange(f)}
              aria-pressed={filter === f}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-primary-600 text-white dark:bg-primary-500'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="w-full sm:w-48">
          <Select
            label="Sort by"
            value={sort}
            onChange={(e) => onSortChange(e.target.value as AssignmentSort | 'Custom Order')}
            options={sortOptions}
          />
        </div>
      </div>

      {canReorder && sort === 'Custom Order' && (
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Drag assignments to reorder. Order is saved automatically.
        </p>
      )}
    </div>
  )
}
