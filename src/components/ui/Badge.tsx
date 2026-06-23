import type { AssignmentPriority, AssignmentStatus } from '../../types'

const priorityStyles: Record<AssignmentPriority, string> = {
  High: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300',
  Medium: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  Low: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
}

const statusStyles: Record<AssignmentStatus, string> = {
  Pending: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300',
  'In Progress': 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
  Completed: 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300',
}

interface BadgeProps {
  label: string
  variant?: 'priority' | 'status' | 'overdue' | 'warning' | 'muted'
}

export function Badge({ label, variant = 'status' }: BadgeProps) {
  let className = 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium '

  switch (variant) {
    case 'overdue':
      className += 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
      break
    case 'warning':
      className += 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
      break
    case 'muted':
      className += 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
      break
    case 'priority':
      className += priorityStyles[label as AssignmentPriority] ?? priorityStyles.Medium
      break
    default:
      className += statusStyles[label as AssignmentStatus] ?? statusStyles.Pending
  }

  return <span className={className}>{label}</span>
}
