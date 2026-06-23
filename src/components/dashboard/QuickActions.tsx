import { Button } from '../ui/Button'

export type QuickActionType = 'subject' | 'assignment' | 'exam' | 'note'

interface QuickActionsProps {
  onAction: (action: QuickActionType) => void
}

const actions: { type: QuickActionType; label: string }[] = [
  { type: 'subject', label: 'Add Subject' },
  { type: 'assignment', label: 'Add Assignment' },
  { type: 'exam', label: 'Add Exam' },
  { type: 'note', label: 'Add Note' },
]

export function QuickActions({ onAction }: QuickActionsProps) {
  return (
    <section aria-label="Quick actions">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
        Quick Actions
      </h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {actions.map((action) => (
          <Button
            key={action.type}
            variant="secondary"
            className="w-full py-3 transition-transform hover:-translate-y-0.5"
            onClick={() => onAction(action.type)}
            aria-label={action.label}
          >
            {action.label}
          </Button>
        ))}
      </div>
    </section>
  )
}
