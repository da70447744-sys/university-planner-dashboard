import { useMemo, useState } from 'react'
import { NoteForm } from '../components/notes/NoteForm'
import { NoteList } from '../components/notes/NoteList'
import { Button } from '../components/ui/Button'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { EmptyState } from '../components/ui/EmptyState'
import { Input } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'
import { PageSkeleton } from '../components/ui/Skeleton'
import { usePlanner } from '../hooks/usePlanner'
import type { Note } from '../types'
import { filterNotes } from '../utils/noteHelpers'

export function NotesPage() {
  const { notes, isLoading, deleteNote } = usePlanner()
  const [search, setSearch] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [deletingNote, setDeletingNote] = useState<Note | null>(null)

  const filteredNotes = useMemo(
    () =>
      filterNotes(notes, search).sort(
        (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      ),
    [notes, search],
  )

  if (isLoading) return <PageSkeleton />

  function openAddForm() {
    setEditingNote(null)
    setFormOpen(true)
  }

  function openEditForm(note: Note) {
    setEditingNote(note)
    setFormOpen(true)
  }

  function closeForm() {
    setFormOpen(false)
    setEditingNote(null)
  }

  function handleDeleteConfirm() {
    if (!deletingNote) return
    deleteNote(deletingNote.id)
    setDeletingNote(null)
  }

  return (
    <div className="page-enter">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Notes</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Capture and search your study notes.
          </p>
        </div>
        <Button onClick={openAddForm} className="shrink-0 self-start sm:self-center">
          + Add Note
        </Button>
      </div>

      {notes.length === 0 ? (
        <EmptyState
          title="No notes yet"
          description="Create your first note to capture study material and ideas."
          actionLabel="Add Note"
          onAction={openAddForm}
          icon={
            <div
              className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 dark:bg-primary-950"
              aria-hidden="true"
            >
              <svg className="h-7 w-7 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
          }
        />
      ) : (
        <>
          <div className="mb-6">
            <Input
              label="Search notes"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or content..."
              aria-label="Search notes by title or content"
            />
          </div>

          {filteredNotes.length === 0 ? (
            <EmptyState
              title="No notes found"
              description={`No notes match "${search}". Try a different search term.`}
              actionLabel="Clear search"
              onAction={() => setSearch('')}
            />
          ) : (
            <NoteList notes={filteredNotes} onEdit={openEditForm} onDelete={setDeletingNote} />
          )}
        </>
      )}

      <Modal
        isOpen={formOpen}
        onClose={closeForm}
        title={editingNote ? 'Edit Note' : 'Add Note'}
      >
        <NoteForm
          key={editingNote?.id ?? 'new'}
          note={editingNote ?? undefined}
          onSuccess={closeForm}
          onCancel={closeForm}
        />
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deletingNote)}
        title="Delete Note"
        message={
          deletingNote
            ? `Are you sure you want to delete "${deletingNote.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingNote(null)}
      />
    </div>
  )
}
