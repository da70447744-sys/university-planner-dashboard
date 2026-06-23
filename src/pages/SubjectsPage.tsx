import { useMemo, useState } from 'react'
import { SubjectForm } from '../components/subjects/SubjectForm'
import { SubjectList } from '../components/subjects/SubjectList'
import { Button } from '../components/ui/Button'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { EmptyState } from '../components/ui/EmptyState'
import { Input } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'
import { PageSkeleton } from '../components/ui/Skeleton'
import { usePlanner } from '../hooks/usePlanner'
import type { Subject } from '../types'
import { filterSubjects } from '../utils/subjectHelpers'

export function SubjectsPage() {
  const { subjects, assignments, exams, isLoading, deleteSubject } = usePlanner()
  const [search, setSearch] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null)
  const [deletingSubject, setDeletingSubject] = useState<Subject | null>(null)

  const filteredSubjects = useMemo(
    () => filterSubjects(subjects, search),
    [subjects, search],
  )

  if (isLoading) return <PageSkeleton />

  function openAddForm() {
    setEditingSubject(null)
    setFormOpen(true)
  }

  function openEditForm(subject: Subject) {
    setEditingSubject(subject)
    setFormOpen(true)
  }

  function closeForm() {
    setFormOpen(false)
    setEditingSubject(null)
  }

  function handleDeleteConfirm() {
    if (!deletingSubject) return
    deleteSubject(deletingSubject.id)
    setDeletingSubject(null)
  }

  const linkedAssignments = deletingSubject
    ? assignments.filter((a) => a.subjectId === deletingSubject.id).length
    : 0
  const linkedExams = deletingSubject
    ? exams.filter((e) => e.subjectId === deletingSubject.id).length
    : 0

  const deleteMessage = deletingSubject
    ? `Are you sure you want to delete "${deletingSubject.name}"? This will permanently remove the subject and also delete ${linkedAssignments} linked assignment${linkedAssignments !== 1 ? 's' : ''} and ${linkedExams} linked exam${linkedExams !== 1 ? 's' : ''}. This action cannot be undone.`
    : ''

  return (
    <div className="page-enter">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Subjects</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage your courses and instructors.
          </p>
        </div>
        {subjects.length > 0 && (
          <Button onClick={openAddForm} className="shrink-0 self-start sm:self-center">
            + Add Subject
          </Button>
        )}
      </div>

      {subjects.length === 0 ? (
        <EmptyState
          title="No subjects yet"
          description="Add your first subject to start organizing assignments and exams by course."
          actionLabel="Add Subject"
          onAction={openAddForm}
          icon={
            <div
              className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 dark:bg-primary-950"
              aria-hidden="true"
            >
              <svg className="h-7 w-7 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          }
        />
      ) : (
        <>
          <div className="mb-6">
            <Input
              label="Search subjects"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or instructor..."
              aria-label="Search subjects by name or instructor"
            />
          </div>

          {filteredSubjects.length === 0 ? (
            <EmptyState
              title="No subjects found"
              description={`No subjects match "${search}". Try a different search term.`}
              actionLabel="Clear search"
              onAction={() => setSearch('')}
            />
          ) : (
            <SubjectList
              subjects={filteredSubjects}
              assignments={assignments}
              exams={exams}
              onEdit={openEditForm}
              onDelete={setDeletingSubject}
            />
          )}
        </>
      )}

      <Modal
        isOpen={formOpen}
        onClose={closeForm}
        title={editingSubject ? 'Edit Subject' : 'Add Subject'}
      >
        <SubjectForm
          key={editingSubject?.id ?? 'new'}
          subject={editingSubject ?? undefined}
          onSuccess={closeForm}
          onCancel={closeForm}
        />
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deletingSubject)}
        title="Delete Subject"
        message={deleteMessage}
        confirmLabel="Delete Subject"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingSubject(null)}
      />
    </div>
  )
}
