import type { Note } from '../../types'
import { NoteCard } from './NoteCard'

interface NoteListProps {
  notes: Note[]
  onEdit: (note: Note) => void
  onDelete: (note: Note) => void
}

export function NoteList({ notes, onEdit, onDelete }: NoteListProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
      {notes.map((note) => (
        <li key={note.id} className="h-full">
          <NoteCard note={note} onEdit={onEdit} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  )
}
