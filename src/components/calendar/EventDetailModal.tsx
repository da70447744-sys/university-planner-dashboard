import type { CalendarEventDetail } from '../../types'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'
import { formatEventDate, formatEventTime } from '../../utils/calendarHelpers'

interface EventDetailModalProps {
  event: CalendarEventDetail | null
  onClose: () => void
}

export function EventDetailModal({ event, onClose }: EventDetailModalProps) {
  if (!event) return null

  const isAssignment = event.type === 'assignment'
  const isAllDay = isAssignment || !event.date.includes('T')

  return (
    <Modal isOpen={Boolean(event)} onClose={onClose} title={event.title}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            label={isAssignment ? 'Assignment' : 'Exam'}
            variant="muted"
          />
          <span
            className="inline-block h-3 w-3 rounded-full"
            style={{ backgroundColor: event.color }}
            aria-hidden="true"
          />
          <span className="text-sm text-gray-600 dark:text-gray-400">{event.subjectName}</span>
        </div>

        <dl className="grid gap-3 text-sm">
          <div>
            <dt className="font-medium text-gray-500 dark:text-gray-400">Type</dt>
            <dd className="mt-0.5 text-gray-900 dark:text-white">
              {isAssignment ? 'Assignment' : 'Exam'}
            </dd>
          </div>
          <div>
            <dt className="font-medium text-gray-500 dark:text-gray-400">Subject</dt>
            <dd className="mt-0.5 text-gray-900 dark:text-white">{event.subjectName}</dd>
          </div>
          <div>
            <dt className="font-medium text-gray-500 dark:text-gray-400">Date</dt>
            <dd className="mt-0.5 text-gray-900 dark:text-white">
              {formatEventDate(event.date)}
            </dd>
          </div>
          <div>
            <dt className="font-medium text-gray-500 dark:text-gray-400">Time</dt>
            <dd className="mt-0.5 text-gray-900 dark:text-white">
              {formatEventTime(event.date, isAllDay)}
            </dd>
          </div>
          {isAssignment && event.status && (
            <div>
              <dt className="font-medium text-gray-500 dark:text-gray-400">Status</dt>
              <dd className="mt-1">
                <Badge label={event.status} variant="status" />
              </dd>
            </div>
          )}
          {isAssignment && event.priority && (
            <div>
              <dt className="font-medium text-gray-500 dark:text-gray-400">Priority</dt>
              <dd className="mt-1">
                <Badge label={event.priority} variant="priority" />
              </dd>
            </div>
          )}
          {!isAssignment && event.location && (
            <div>
              <dt className="font-medium text-gray-500 dark:text-gray-400">Location</dt>
              <dd className="mt-0.5 text-gray-900 dark:text-white">{event.location}</dd>
            </div>
          )}
          {isAssignment && event.description && (
            <div>
              <dt className="font-medium text-gray-500 dark:text-gray-400">Description</dt>
              <dd className="mt-0.5 text-gray-900 dark:text-white">{event.description}</dd>
            </div>
          )}
        </dl>

        <div className="flex justify-end pt-2">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  )
}
