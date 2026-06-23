import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarFilters } from '../components/calendar/CalendarFilters'
import { EventDetailModal } from '../components/calendar/EventDetailModal'
import { PlannerCalendar } from '../components/calendar/PlannerCalendar'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { PageSkeleton } from '../components/ui/Skeleton'
import { ROUTES } from '../constants'
import { usePlanner } from '../hooks/usePlanner'
import type { CalendarEventDetail } from '../types'
import { buildCalendarEvents, type CalendarFilter } from '../utils/calendarHelpers'

export function CalendarPage() {
  const { assignments, exams, isLoading, getSubjectById } = usePlanner()
  const [filter, setFilter] = useState<CalendarFilter>('all')
  const [selectedEvent, setSelectedEvent] = useState<CalendarEventDetail | null>(null)

  const eventCount = useMemo(
    () => buildCalendarEvents(assignments, exams, getSubjectById, filter).length,
    [assignments, exams, getSubjectById, filter],
  )

  const hasAnyData = assignments.length > 0 || exams.length > 0

  if (isLoading) return <PageSkeleton />

  return (
    <div className="page-enter space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Calendar</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            View assignment deadlines and exam dates in one place.
          </p>
        </div>
        {hasAnyData && <CalendarFilters filter={filter} onChange={setFilter} />}
      </div>

      {!hasAnyData ? (
        <EmptyState
          title="No calendar events yet"
          description="Add assignments with due dates or schedule exams to see them on your calendar."
        />
      ) : eventCount === 0 ? (
        <div className="space-y-4">
          <EmptyState
            title="No events for this filter"
            description="Try showing all events or add more assignments and exams."
            actionLabel="Show All"
            onAction={() => setFilter('all')}
          />
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-2">
              <span className="inline-block h-3 w-6 rounded border-2 border-dashed border-primary-500 bg-primary-500/30" />
              Assignment (due date)
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-3 w-6 rounded border-2 border-primary-500 bg-primary-500" />
              Exam (scheduled time)
            </span>
          </div>
          <PlannerCalendar
            assignments={assignments}
            exams={exams}
            filter={filter}
            getSubjectById={getSubjectById}
            onEventClick={setSelectedEvent}
          />
        </>
      )}

      {!hasAnyData && (
        <div className="flex flex-wrap justify-center gap-3">
          <Link to={ROUTES.ASSIGNMENTS}>
            <Button>Go to Assignments</Button>
          </Link>
          <Link to={ROUTES.EXAMS}>
            <Button variant="secondary">Go to Exams</Button>
          </Link>
        </div>
      )}

      <EventDetailModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </div>
  )
}
