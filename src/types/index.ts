export type AssignmentPriority = 'Low' | 'Medium' | 'High'
export type AssignmentStatus = 'Pending' | 'In Progress' | 'Completed'
export type ThemeMode = 'light' | 'dark'
export type AssignmentFilter = 'All' | AssignmentStatus
export type AssignmentSort = 'Nearest Deadline' | 'Latest Deadline' | 'Priority'

export interface Subject {
  id: string
  name: string
  instructor: string
  color: string
  createdAt: string
}

export interface Assignment {
  id: string
  title: string
  description: string
  subjectId: string
  dueDate: string
  priority: AssignmentPriority
  status: AssignmentStatus
  order: number
  createdAt: string
}

export interface Exam {
  id: string
  title: string
  subjectId: string
  examDate: string
  location: string
  createdAt: string
}

export interface Note {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
}

export interface SubjectProgress {
  subjectId: string
  subjectName: string
  color: string
  completed: number
  total: number
  percentage: number
}

export interface DashboardStats {
  totalSubjects: number
  totalAssignments: number
  completedAssignments: number
  pendingAssignments: number
  dueSoon: number
  upcomingExams: number
  totalNotes: number
  nearestDeadline: string | null
}

export type ActivityType =
  | 'subject_created'
  | 'assignment_created'
  | 'assignment_completed'
  | 'exam_added'
  | 'note_added'

export interface Activity {
  id: string
  type: ActivityType
  title: string
  timestamp: string
}

export interface OverallCompletion {
  percentage: number
  completed: number
  total: number
}

export interface CalendarEventDetail {
  id: string
  type: 'assignment' | 'exam'
  title: string
  date: string
  subjectName: string
  color: string
  description?: string
  location?: string
  priority?: AssignmentPriority
  status?: AssignmentStatus
}
