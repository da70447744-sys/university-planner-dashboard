import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { toast } from 'react-toastify'
import { STORAGE_KEYS } from '../constants'
import type {
  Activity,
  Assignment,
  AssignmentStatus,
  Exam,
  Note,
  Subject,
} from '../types'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { generateId } from '../utils/idGenerator'
import { createActivity, prependActivity } from '../utils/activityHelpers'

interface PlannerContextValue {
  subjects: Subject[]
  assignments: Assignment[]
  exams: Exam[]
  notes: Note[]
  activities: Activity[]
  isLoading: boolean
  addSubject: (data: Omit<Subject, 'id' | 'createdAt'>) => void
  updateSubject: (subject: Subject) => void
  deleteSubject: (id: string) => void
  addAssignment: (
    data: Omit<Assignment, 'id' | 'createdAt' | 'order'>,
  ) => void
  updateAssignment: (assignment: Assignment) => void
  deleteAssignment: (id: string) => void
  changeAssignmentStatus: (id: string, status: AssignmentStatus) => void
  reorderAssignments: (orderedIds: string[]) => void
  addExam: (data: Omit<Exam, 'id' | 'createdAt'>) => void
  updateExam: (exam: Exam) => void
  deleteExam: (id: string) => void
  addNote: (data: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateNote: (note: Note) => void
  deleteNote: (id: string) => void
  getSubjectById: (id: string) => Subject | undefined
}

const PlannerContext = createContext<PlannerContextValue | null>(null)

export function PlannerProvider({ children }: { children: ReactNode }) {
  const [subjects, setSubjects] = useLocalStorage<Subject[]>(STORAGE_KEYS.SUBJECTS, [])
  const [assignments, setAssignments] = useLocalStorage<Assignment[]>(
    STORAGE_KEYS.ASSIGNMENTS,
    [],
  )
  const [exams, setExams] = useLocalStorage<Exam[]>(STORAGE_KEYS.EXAMS, [])
  const [notes, setNotes] = useLocalStorage<Note[]>(STORAGE_KEYS.NOTES, [])
  const [activities, setActivities] = useLocalStorage<Activity[]>(STORAGE_KEYS.ACTIVITIES, [])
  const [isLoading, setIsLoading] = useState(true)

  const logActivity = useCallback(
    (type: Activity['type'], title: string) => {
      setActivities((prev) => prependActivity(prev, createActivity(type, title)))
    },
    [setActivities],
  )

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 150)
    return () => clearTimeout(timer)
  }, [])

  const getSubjectById = useCallback(
    (id: string) => subjects.find((s) => s.id === id),
    [subjects],
  )

  const addSubject = useCallback(
    (data: Omit<Subject, 'id' | 'createdAt'>) => {
      const subject: Subject = {
        ...data,
        id: generateId(),
        createdAt: new Date().toISOString(),
      }
      setSubjects((prev) => [...prev, subject])
      logActivity('subject_created', subject.name)
      toast.success('Subject added successfully')
    },
    [setSubjects, logActivity],
  )

  const updateSubject = useCallback(
    (subject: Subject) => {
      setSubjects((prev) => prev.map((s) => (s.id === subject.id ? subject : s)))
      toast.success('Subject updated successfully')
    },
    [setSubjects],
  )

  const deleteSubject = useCallback(
    (id: string) => {
      setSubjects((prev) => prev.filter((s) => s.id !== id))
      setAssignments((prev) => prev.filter((a) => a.subjectId !== id))
      setExams((prev) => prev.filter((e) => e.subjectId !== id))
      toast.success('Subject deleted successfully')
    },
    [setSubjects, setAssignments, setExams],
  )

  const addAssignment = useCallback(
    (data: Omit<Assignment, 'id' | 'createdAt' | 'order'>) => {
      const assignment: Assignment = {
        ...data,
        id: generateId(),
        order: assignments.length,
        createdAt: new Date().toISOString(),
      }
      setAssignments((prev) => [...prev, assignment])
      logActivity('assignment_created', assignment.title)
      toast.success('Assignment added successfully')
    },
    [assignments.length, setAssignments, logActivity],
  )

  const updateAssignment = useCallback(
    (assignment: Assignment) => {
      setAssignments((prev) => {
        const existing = prev.find((a) => a.id === assignment.id)
        if (
          existing &&
          existing.status !== 'Completed' &&
          assignment.status === 'Completed'
        ) {
          logActivity('assignment_completed', assignment.title)
        }
        return prev.map((a) => (a.id === assignment.id ? assignment : a))
      })
      toast.success('Assignment updated successfully')
    },
    [setAssignments, logActivity],
  )

  const deleteAssignment = useCallback(
    (id: string) => {
      setAssignments((prev) => prev.filter((a) => a.id !== id))
      toast.success('Assignment deleted successfully')
    },
    [setAssignments],
  )

  const changeAssignmentStatus = useCallback(
    (id: string, status: AssignmentStatus) => {
      setAssignments((prev) =>
        prev.map((a) => {
          if (a.id !== id) return a
          if (status === 'Completed' && a.status !== 'Completed') {
            logActivity('assignment_completed', a.title)
          }
          return { ...a, status }
        }),
      )
      toast.success(`Status changed to ${status}`)
    },
    [setAssignments, logActivity],
  )

  const reorderAssignments = useCallback(
    (orderedIds: string[]) => {
      setAssignments((prev) => {
        const map = new Map(prev.map((a) => [a.id, a]))
        return orderedIds
          .map((id, index) => {
            const item = map.get(id)
            return item ? { ...item, order: index } : null
          })
          .filter((a): a is Assignment => a !== null)
      })
    },
    [setAssignments],
  )

  const addExam = useCallback(
    (data: Omit<Exam, 'id' | 'createdAt'>) => {
      const exam: Exam = {
        ...data,
        id: generateId(),
        createdAt: new Date().toISOString(),
      }
      setExams((prev) => [...prev, exam])
      logActivity('exam_added', exam.title)
      toast.success('Exam added successfully')
    },
    [setExams, logActivity],
  )

  const updateExam = useCallback(
    (exam: Exam) => {
      setExams((prev) => prev.map((e) => (e.id === exam.id ? exam : e)))
      toast.success('Exam updated successfully')
    },
    [setExams],
  )

  const deleteExam = useCallback(
    (id: string) => {
      setExams((prev) => prev.filter((e) => e.id !== id))
      toast.success('Exam deleted successfully')
    },
    [setExams],
  )

  const addNote = useCallback(
    (data: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
      const now = new Date().toISOString()
      const note: Note = { ...data, id: generateId(), createdAt: now, updatedAt: now }
      setNotes((prev) => [...prev, note])
      logActivity('note_added', note.title)
      toast.success('Note added successfully')
    },
    [setNotes, logActivity],
  )

  const updateNote = useCallback(
    (note: Note) => {
      const updated = { ...note, updatedAt: new Date().toISOString() }
      setNotes((prev) => prev.map((n) => (n.id === note.id ? updated : n)))
      toast.success('Note updated successfully')
    },
    [setNotes],
  )

  const deleteNote = useCallback(
    (id: string) => {
      setNotes((prev) => prev.filter((n) => n.id !== id))
      toast.success('Note deleted successfully')
    },
    [setNotes],
  )

  const value = useMemo(
    () => ({
      subjects,
      assignments,
      exams,
      notes,
      activities,
      isLoading,
      addSubject,
      updateSubject,
      deleteSubject,
      addAssignment,
      updateAssignment,
      deleteAssignment,
      changeAssignmentStatus,
      reorderAssignments,
      addExam,
      updateExam,
      deleteExam,
      addNote,
      updateNote,
      deleteNote,
      getSubjectById,
    }),
    [
      subjects,
      assignments,
      exams,
      notes,
      activities,
      isLoading,
      addSubject,
      updateSubject,
      deleteSubject,
      addAssignment,
      updateAssignment,
      deleteAssignment,
      changeAssignmentStatus,
      reorderAssignments,
      addExam,
      updateExam,
      deleteExam,
      addNote,
      updateNote,
      deleteNote,
      getSubjectById,
    ],
  )

  return <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>
}

export function usePlannerContext() {
  const ctx = useContext(PlannerContext)
  if (!ctx) throw new Error('usePlannerContext must be used within PlannerProvider')
  return ctx
}
