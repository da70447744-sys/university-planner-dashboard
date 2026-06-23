import { useEffect, useState, type FormEvent } from 'react'
import { usePlanner } from '../../hooks/usePlanner'
import type { Note } from '../../types'
import { hasErrors, validateNote } from '../../utils/validators'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Textarea } from '../ui/Textarea'

interface NoteFormProps {
  note?: Note
  onSuccess: () => void
  onCancel: () => void
}

export function NoteForm({ note, onSuccess, onCancel }: NoteFormProps) {
  const { addNote, updateNote } = usePlanner()
  const isEditing = Boolean(note)

  const [title, setTitle] = useState(note?.title ?? '')
  const [content, setContent] = useState(note?.content ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (note) {
      setTitle(note.title)
      setContent(note.content)
      setErrors({})
    }
  }, [note])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const validation = validateNote({ title, content })
    setErrors(validation)
    if (hasErrors(validation)) return

    const data = { title: title.trim(), content: content.trim() }

    if (isEditing && note) {
      updateNote({ ...note, ...data })
    } else {
      addNote(data)
    }
    onSuccess()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <Input
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={errors.title}
        placeholder="e.g. Chapter 5 Summary"
        autoFocus
      />
      <Textarea
        label="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        error={errors.content}
        placeholder="Write your notes here..."
      />
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{isEditing ? 'Save Changes' : 'Add Note'}</Button>
      </div>
    </form>
  )
}
