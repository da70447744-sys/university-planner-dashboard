import type { Activity, ActivityType } from '../types'
import { RECENT_ACTIVITY_LIMIT } from '../constants'
import { generateId } from './idGenerator'

export function createActivity(type: ActivityType, title: string): Activity {
  return {
    id: generateId(),
    type,
    title,
    timestamp: new Date().toISOString(),
  }
}

export function prependActivity(activities: Activity[], activity: Activity): Activity[] {
  return [activity, ...activities].slice(0, RECENT_ACTIVITY_LIMIT * 4)
}

export const ACTIVITY_LABELS: Record<ActivityType, string> = {
  subject_created: 'Subject Created',
  assignment_created: 'Assignment Created',
  assignment_completed: 'Assignment Completed',
  exam_added: 'Exam Added',
  note_added: 'Note Added',
}
