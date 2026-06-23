import { useEffect, useState, type FormEvent } from 'react'
import { SUBJECT_COLORS } from '../../constants'
import { usePlanner } from '../../hooks/usePlanner'
import type { Subject } from '../../types'
import { hasErrors, validateSubject } from '../../utils/validators'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'

interface SubjectFormProps {
  subject?: Subject
  onSuccess: () => void
  onCancel: () => void
}

export function SubjectForm({ subject, onSuccess, onCancel }: SubjectFormProps) {
  const { subjects, addSubject, updateSubject } = usePlanner()
  const isEditing = Boolean(subject)

  const [name, setName] = useState(subject?.name ?? '')
  const [instructor, setInstructor] = useState(subject?.instructor ?? '')
  const [color, setColor] = useState<string>(subject?.color ?? SUBJECT_COLORS[0])
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (subject) {
      setName(subject.name)
      setInstructor(subject.instructor)
      setColor(subject.color)
      setErrors({})
    }
  }, [subject])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const validation = validateSubject(
      { name, instructor, color },
      subjects,
      subject?.id,
    )
    setErrors(validation)
    if (hasErrors(validation)) return

    const data = {
      name: name.trim(),
      instructor: instructor.trim(),
      color,
    }

    if (isEditing && subject) {
      updateSubject({ ...subject, ...data })
    } else {
      addSubject(data)
    }
    onSuccess()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <Input
        label="Subject Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
        placeholder="e.g. Data Structures"
        autoFocus
      />
      <Input
        label="Instructor"
        value={instructor}
        onChange={(e) => setInstructor(e.target.value)}
        error={errors.instructor}
        placeholder="e.g. Dr. Smith"
      />
      <div className="space-y-1">
        <span className="block text-sm font-medium text-gray-700 dark:text-gray-300">Color</span>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Subject color">
          {SUBJECT_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={color === c}
              aria-label={`Color ${c}`}
              onClick={() => setColor(c)}
              className={`h-8 w-8 rounded-full transition-transform hover:scale-110 ${
                color === c ? 'ring-2 ring-offset-2 ring-gray-900 dark:ring-white' : ''
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        {errors.color && (
          <p className="text-sm text-red-600 dark:text-red-400" role="alert">
            {errors.color}
          </p>
        )}
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{isEditing ? 'Save Changes' : 'Add Subject'}</Button>
      </div>
    </form>
  )
}
