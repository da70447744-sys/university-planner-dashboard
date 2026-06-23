import type { DraggableAttributes } from '@dnd-kit/core'
import type { SyntheticListenerMap } from '@dnd-kit/core/dist/hooks/utilities'
import type { Assignment, AssignmentStatus } from '../../types'
import { formatDueDate, isOverdue } from '../../utils/dateHelpers'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Select } from '../ui/Select'

export interface AssignmentCardContentProps {
  assignment: Assignment
  subjectName: string
  subjectColor: string
  dragHandleProps?: {
    attributes: DraggableAttributes
    listeners: SyntheticListenerMap | undefined
  }
  onEdit: (assignment: Assignment) => void
  onDelete: (assignment: Assignment) => void
  onStatusChange: (id: string, status: AssignmentStatus) => void
  isDragging?: boolean
}

export function AssignmentCardContent({
  assignment,
  subjectName,
  subjectColor,
  dragHandleProps,
  onEdit,
  onDelete,
  onStatusChange,
  isDragging,
}: AssignmentCardContentProps) {
  const overdue = isOverdue(assignment.dueDate, assignment.status)
  const completed = assignment.status === 'Completed'

  return (
    <article
      className={`rounded-xl border bg-white p-4 shadow-sm transition-shadow dark:bg-gray-900 ${
        completed
          ? 'border-gray-200 opacity-75 dark:border-gray-700'
          : overdue
            ? 'border-red-400 bg-red-50/50 dark:border-red-700 dark:bg-red-950/20'
            : 'border-gray-200 dark:border-gray-700'
      } ${isDragging ? 'z-10 opacity-50 shadow-lg' : 'hover:shadow-md'}`}
    >
      <div className="flex gap-3">
        {dragHandleProps && (
          <button
            type="button"
            className="mt-1 shrink-0 cursor-grab touch-none text-gray-400 hover:text-gray-600 active:cursor-grabbing dark:hover:text-gray-300"
            aria-label={`Drag to reorder ${assignment.title}`}
            {...dragHandleProps.attributes}
            {...dragHandleProps.listeners}
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M7 2a2 2 0 11-.001 4.001A2 2 0 017 2zm0 6a2 2 0 11-.001 4.001A2 2 0 017 8zm0 6a2 2 0 11-.001 4.001A2 2 0 017 14zm6-8a2 2 0 11-.001-4.001A2 2 0 0113 6zm0 2a2 2 0 11-.001 4.001A2 2 0 0113 8zm0 6a2 2 0 11-.001 4.001A2 2 0 0113 14z" />
            </svg>
          </button>
        )}

        <div
          className="mt-1 h-10 w-1 shrink-0 rounded-full"
          style={{ backgroundColor: subjectColor }}
          aria-hidden="true"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3
              className={`text-base font-semibold text-gray-900 dark:text-white ${
                completed ? 'line-through text-gray-500 dark:text-gray-400' : ''
              }`}
            >
              {assignment.title}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              <Badge label={assignment.priority} variant="priority" />
              {overdue && <Badge label="Overdue" variant="overdue" />}
            </div>
          </div>

          {assignment.description && (
            <p
              className={`mt-1 line-clamp-2 text-sm ${
                completed
                  ? 'text-gray-400 line-through dark:text-gray-500'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              {assignment.description}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <span className="font-medium text-gray-800 dark:text-gray-200">{subjectName}</span>
            <span
              className={
                overdue
                  ? 'font-medium text-red-600 dark:text-red-400'
                  : 'text-gray-600 dark:text-gray-400'
              }
            >
              Due {formatDueDate(assignment.dueDate)}
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="w-full sm:max-w-[180px]">
              <Select
                label="Status"
                value={assignment.status}
                onChange={(e) => onStatusChange(assignment.id, e.target.value as AssignmentStatus)}
                options={[
                  { value: 'Pending', label: 'Pending' },
                  { value: 'In Progress', label: 'In Progress' },
                  { value: 'Completed', label: 'Completed' },
                ]}
              />
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={() => onEdit(assignment)}>
                Edit
              </Button>
              <Button variant="danger" size="sm" onClick={() => onDelete(assignment)}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
