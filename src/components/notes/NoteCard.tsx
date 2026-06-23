import { formatDistanceToNow, parseISO } from 'date-fns'
import type { Note } from '../../types'
import { Button } from '../ui/Button'

interface NoteCardProps {
  note: Note
  onEdit: (note: Note) => void
  onDelete: (note: Note) => void
}

export function NoteCard({ note, onEdit, onDelete }: NoteCardProps) {
  const updatedLabel = formatDistanceToNow(parseISO(note.updatedAt), { addSuffix: true })

  return (
    <article className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-900">
      <h3 className="line-clamp-2 text-base font-semibold text-gray-900 dark:text-white">
        {note.title}
      </h3>
      <p className="mt-2 line-clamp-4 flex-1 text-sm text-gray-600 dark:text-gray-400">
        {note.content}
      </p>
      <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">
        Updated {updatedLabel}
      </p>
      <div className="mt-4 flex gap-2 border-t border-gray-100 pt-4 dark:border-gray-800">
        <Button variant="secondary" size="sm" className="flex-1" onClick={() => onEdit(note)}>
          Edit
        </Button>
        <Button variant="danger" size="sm" className="flex-1" onClick={() => onDelete(note)}>
          Delete
        </Button>
      </div>
    </article>
  )
}
