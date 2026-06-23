export const STORAGE_KEYS = {
  SUBJECTS: 'subjects',
  ASSIGNMENTS: 'assignments',
  EXAMS: 'exams',
  NOTES: 'notes',
  THEME: 'theme',
  ACTIVITIES: 'activities',
} as const

export const ROUTES = {
  DASHBOARD: '/',
  SUBJECTS: '/subjects',
  ASSIGNMENTS: '/assignments',
  EXAMS: '/exams',
  NOTES: '/notes',
  CALENDAR: '/calendar',
} as const

export const SUBJECT_COLORS = [
  '#6366f1',
  '#8b5cf6',
  '#ec4899',
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#14b8a6',
  '#06b6d4',
  '#3b82f6',
] as const

export const PRIORITY_ORDER: Record<string, number> = {
  High: 0,
  Medium: 1,
  Low: 2,
}

export const DUE_SOON_DAYS = 3

export const EXAM_UPCOMING_SOON_DAYS = 7

export const RECENT_ACTIVITY_LIMIT = 5

export const NAV_ITEMS = [
  { path: ROUTES.DASHBOARD, label: 'Dashboard', icon: 'dashboard' },
  { path: ROUTES.SUBJECTS, label: 'Subjects', icon: 'subjects' },
  { path: ROUTES.ASSIGNMENTS, label: 'Assignments', icon: 'assignments' },
  { path: ROUTES.EXAMS, label: 'Exams', icon: 'exams' },
  { path: ROUTES.NOTES, label: 'Notes', icon: 'notes' },
  { path: ROUTES.CALENDAR, label: 'Calendar', icon: 'calendar' },
] as const
