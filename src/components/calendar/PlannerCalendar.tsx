import { useMemo } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import type { EventClickArg } from '@fullcalendar/core'
import type { Assignment, Exam, Subject, CalendarEventDetail } from '../../types'
import { useTheme } from '../../hooks/useTheme'
import { buildCalendarEvents, type CalendarFilter } from '../../utils/calendarHelpers'

interface PlannerCalendarProps {
  assignments: Assignment[]
  exams: Exam[]
  filter: CalendarFilter
  getSubjectById: (id: string) => Subject | undefined
  onEventClick: (detail: CalendarEventDetail) => void
}

export function PlannerCalendar({
  assignments,
  exams,
  filter,
  getSubjectById,
  onEventClick,
}: PlannerCalendarProps) {
  const { theme } = useTheme()

  const events = useMemo(
    () => buildCalendarEvents(assignments, exams, getSubjectById, filter),
    [assignments, exams, getSubjectById, filter],
  )

  function handleEventClick(info: EventClickArg) {
    info.jsEvent.preventDefault()
    const props = info.event.extendedProps as {
      type: 'assignment' | 'exam'
      entityId: string
      subjectName: string
      color: string
      status?: string
      priority?: string
      description?: string
      location?: string
      date: string
    }

    onEventClick({
      id: props.entityId,
      type: props.type,
      title: info.event.title,
      date: props.date,
      subjectName: props.subjectName,
      color: props.color,
      description: props.description,
      location: props.location,
      status: props.status as CalendarEventDetail['status'],
      priority: props.priority as CalendarEventDetail['priority'],
    })
  }

  return (
    <div className="planner-calendar overflow-hidden rounded-xl border border-gray-200 bg-white p-2 shadow-sm sm:p-4 dark:border-gray-700 dark:bg-gray-900">
      <FullCalendar
        key={theme}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay',
        }}
        views={{
          dayGridMonth: { buttonText: 'Month' },
          timeGridWeek: { buttonText: 'Week' },
          timeGridDay: { buttonText: 'Day' },
        }}
        events={events}
        eventClick={handleEventClick}
        height="auto"
        contentHeight="auto"
        aspectRatio={1.5}
        dayMaxEvents={3}
        moreLinkClick="popover"
        eventDisplay="block"
        nowIndicator
        editable={false}
        selectable={false}
      />
    </div>
  )
}
