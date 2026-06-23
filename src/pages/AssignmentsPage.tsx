import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AssignmentFilters } from '../components/assignments/AssignmentFilters'
import { AssignmentForm } from '../components/assignments/AssignmentForm'
import { AssignmentList } from '../components/assignments/AssignmentList'
import { Button } from '../components/ui/Button'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { EmptyState } from '../components/ui/EmptyState'
import { Modal } from '../components/ui/Modal'
import { PageSkeleton } from '../components/ui/Skeleton'
import { ROUTES } from '../constants'
import { usePlanner } from '../hooks/usePlanner'
import type { Assignment, AssignmentFilter, AssignmentSort } from '../types'
import { filterAssignments, sortAssignments } from '../utils/dashboardCalculations'

type SortOption = AssignmentSort | 'Custom Order'

export function AssignmentsPage() {
  const {
    subjects,
    assignments,
    isLoading,
    deleteAssignment,
    changeAssignmentStatus,
    reorderAssignments,
    getSubjectById,
  } = usePlanner()

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<AssignmentFilter>('All')
  const [sort, setSort] = useState<SortOption>('Custom Order')
  const [formOpen, setFormOpen] = useState(false)
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(null)
  const [deletingAssignment, setDeletingAssignment] = useState<Assignment | null>(null)

  const canReorder = filter === 'All' && !search.trim() && sort === 'Custom Order'

  const displayAssignments = useMemo(() => {
    let result = filterAssignments(assignments, filter, search)
    if (sort === 'Custom Order') {
      result = [...result].sort((a, b) => a.order - b.order)
    } else {
      result = sortAssignments(result, sort)
    }
    return result
  }, [assignments, filter, search, sort])

  if (isLoading) return <PageSkeleton />

  function openAddForm() {
    setEditingAssignment(null)
    setFormOpen(true)
  }

  function openEditForm(assignment: Assignment) {
    setEditingAssignment(assignment)
    setFormOpen(true)
  }

  function closeForm() {
    setFormOpen(false)
    setEditingAssignment(null)
  }

  function handleDeleteConfirm() {
    if (!deletingAssignment) return
    deleteAssignment(deletingAssignment.id)
    setDeletingAssignment(null)
  }

  function handleReorder(orderedIds: string[]) {
    const idSet = new Set(orderedIds)
    const others = assignments
      .filter((a) => !idSet.has(a.id))
      .sort((a, b) => a.order - b.order)
    reorderAssignments([...orderedIds, ...others.map((a) => a.id)])
  }

  function handleFilterChange(next: AssignmentFilter) {
    setFilter(next)
    if (next !== 'All' || search.trim()) {
      if (sort === 'Custom Order') setSort('Nearest Deadline')
    }
  }

  function handleSearchChange(value: string) {
    setSearch(value)
    if (value.trim() && sort === 'Custom Order') {
      setSort('Nearest Deadline')
    }
    if (!value.trim() && filter === 'All') {
      setSort('Custom Order')
    }
  }

  function handleSortChange(next: SortOption) {
    setSort(next)
  }

  function getSubjectName(id: string) {
    return getSubjectById(id)?.name ?? 'Unknown'
  }

  function getSubjectColor(id: string) {
    return getSubjectById(id)?.color ?? '#6366f1'
  }

  if (subjects.length === 0) {
    return (
      <div className="page-enter">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Assignments</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Track deadlines, priorities, and completion status.
          </p>
        </div>
        <EmptyState
          title="Create a subject first"
          description="You need to create a subject first before adding assignments."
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
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Assignments</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Track deadlines, priorities, and completion status.
          </p>
        </div>
        <Button onClick={openAddForm} className="shrink-0 self-start sm:self-center">
          + Add Assignment
        </Button>
      </div>

      {assignments.length === 0 ? (
        <EmptyState
          title="No assignments yet"
          description="Add your first assignment to start tracking deadlines and priorities."
          actionLabel="Add Assignment"
          onAction={openAddForm}
          icon={
            <div
              className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 dark:bg-primary-950"
              aria-hidden="true"
            >
              <svg className="h-7 w-7 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          }
        />
      ) : (
        <>
          <div className="mb-6">
            <AssignmentFilters
              search={search}
              onSearchChange={handleSearchChange}
              filter={filter}
              onFilterChange={handleFilterChange}
              sort={sort}
              onSortChange={handleSortChange}
              canReorder={filter === 'All' && !search.trim()}
            />
          </div>

          {displayAssignments.length === 0 ? (
            <EmptyState
              title="No assignments found"
              description={
                search.trim()
                  ? `No assignments match "${search}". Try a different search term.`
                  : `No ${filter.toLowerCase()} assignments.`
              }
              actionLabel={search.trim() ? 'Clear search' : 'Show all'}
              onAction={() => {
                setSearch('')
                setFilter('All')
                setSort('Custom Order')
              }}
            />
          ) : (
            <AssignmentList
              assignments={displayAssignments}
              getSubjectName={getSubjectName}
              getSubjectColor={getSubjectColor}
              canReorder={canReorder}
              onReorder={handleReorder}
              onEdit={openEditForm}
              onDelete={setDeletingAssignment}
              onStatusChange={changeAssignmentStatus}
            />
          )}
        </>
      )}

      <Modal
        isOpen={formOpen}
        onClose={closeForm}
        title={editingAssignment ? 'Edit Assignment' : 'Add Assignment'}
      >
        <AssignmentForm
          key={editingAssignment?.id ?? 'new'}
          assignment={editingAssignment ?? undefined}
          onSuccess={closeForm}
          onCancel={closeForm}
        />
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deletingAssignment)}
        title="Delete Assignment"
        message={
          deletingAssignment
            ? `Are you sure you want to delete "${deletingAssignment.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingAssignment(null)}
      />
    </div>
  )
}
