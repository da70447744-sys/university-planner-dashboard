import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ExamCard } from '../components/exams/ExamCard'
import { ExamForm } from '../components/exams/ExamForm'
import { Button } from '../components/ui/Button'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { EmptyState } from '../components/ui/EmptyState'
import { Modal } from '../components/ui/Modal'
import { PageSkeleton } from '../components/ui/Skeleton'
import { ROUTES } from '../constants'
import { usePlanner } from '../hooks/usePlanner'
import type { Exam } from '../types'
import { sortByNearestExam } from '../utils/dateHelpers'

export function ExamsPage() {
  const { subjects, exams, isLoading, deleteExam, getSubjectById } = usePlanner()
  const [formOpen, setFormOpen] = useState(false)
  const [editingExam, setEditingExam] = useState<Exam | null>(null)
  const [deletingExam, setDeletingExam] = useState<Exam | null>(null)

  const sortedExams = useMemo(
    () => [...exams].sort(sortByNearestExam),
    [exams],
  )

  if (isLoading) return <PageSkeleton />

  function openAddForm() {
    setEditingExam(null)
    setFormOpen(true)
  }

  function openEditForm(exam: Exam) {
    setEditingExam(exam)
    setFormOpen(true)
  }

  function closeForm() {
    setFormOpen(false)
    setEditingExam(null)
  }

  function handleDeleteConfirm() {
    if (!deletingExam) return
    deleteExam(deletingExam.id)
    setDeletingExam(null)
  }

  if (subjects.length === 0) {
    return (
      <div className="page-enter">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Exams</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Monitor upcoming exams with live countdown timers.
          </p>
        </div>
        <EmptyState
          title="Create a subject first"
          description="You need to create a subject first before adding exams."
        />
        <div className="mt-4 text-center">
          <Link to={ROUTES.SUBJECTS}>
            <Button>Go to Subjects</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page-enter">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Exams</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Monitor upcoming exams with live countdown timers.
          </p>
        </div>
        <Button onClick={openAddForm} className="shrink-0 self-start sm:self-center">
          + Add Exam
        </Button>
      </div>

      {exams.length === 0 ? (
        <EmptyState
          title="No exams scheduled"
          description="Add your first exam to start tracking countdowns and dates."
          actionLabel="Add Exam"
          onAction={openAddForm}
          icon={
            <div
              className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 dark:bg-primary-950"
              aria-hidden="true"
            >
              <svg className="h-7 w-7 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          }
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {sortedExams.map((exam) => (
            <li key={exam.id}>
              <ExamCard
                exam={exam}
                subjectName={getSubjectById(exam.subjectId)?.name ?? 'Unknown'}
                subjectColor={getSubjectById(exam.subjectId)?.color ?? '#6366f1'}
                onEdit={openEditForm}
                onDelete={setDeletingExam}
              />
            </li>
          ))}
        </ul>
      )}

      <Modal
        isOpen={formOpen}
        onClose={closeForm}
        title={editingExam ? 'Edit Exam' : 'Add Exam'}
      >
        <ExamForm
          key={editingExam?.id ?? 'new'}
          exam={editingExam ?? undefined}
          onSuccess={closeForm}
          onCancel={closeForm}
        />
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deletingExam)}
        title="Delete Exam"
        message={
          deletingExam
            ? `Are you sure you want to delete "${deletingExam.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingExam(null)}
      />
    </div>
  )
}
