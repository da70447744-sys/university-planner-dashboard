import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants'
import { usePlanner } from '../../hooks/usePlanner'
import type { Exam } from '../../types'
import { toDatetimeLocalValue } from '../../utils/dateHelpers'
import { hasErrors, validateExam } from '../../utils/validators'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'

interface ExamFormProps {
  exam?: Exam
  onSuccess: () => void
  onCancel: () => void
  onRequestSubject?: () => void
}

export function ExamForm({ exam, onSuccess, onCancel, onRequestSubject }: ExamFormProps) {
  const { subjects, addExam, updateExam } = usePlanner()
  const isEditing = Boolean(exam)

  const [title, setTitle] = useState(exam?.title ?? '')
  const [subjectId, setSubjectId] = useState(exam?.subjectId ?? '')
  const [examDate, setExamDate] = useState(exam ? toDatetimeLocalValue(exam.examDate) : '')
  const [location, setLocation] = useState(exam?.location ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (exam) {
      setTitle(exam.title)
      setSubjectId(exam.subjectId)
      setExamDate(toDatetimeLocalValue(exam.examDate))
      setLocation(exam.location)
      setErrors({})
    }
  }, [exam])

  if (subjects.length === 0) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          You need to create a subject first.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          {onRequestSubject ? (
            <Button onClick={onRequestSubject}>Create Subject</Button>
          ) : (
            <Link to={ROUTES.SUBJECTS}>
              <Button>Go to Subjects</Button>
            </Link>
          )}
        </div>
      </div>
    )
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const validation = validateExam({ title, subjectId, examDate })
    setErrors(validation)
    if (hasErrors(validation)) return

    const data = {
      title: title.trim(),
      subjectId,
      examDate,
      location: location.trim(),
    }

    if (isEditing && exam) {
      updateExam({ ...exam, ...data })
    } else {
      addExam(data)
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
        placeholder="e.g. Midterm Exam"
        autoFocus
      />
      <Select
        label="Subject"
        value={subjectId}
        onChange={(e) => setSubjectId(e.target.value)}
        error={errors.subjectId}
        placeholder="Select a subject"
        options={subjects.map((s) => ({ value: s.id, label: s.name }))}
      />
      <Input
        label="Exam Date"
        type="datetime-local"
        value={examDate}
        onChange={(e) => setExamDate(e.target.value)}
        error={errors.examDate}
      />
      <Input
        label="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="e.g. Room 204"
      />
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{isEditing ? 'Save Changes' : 'Add Exam'}</Button>
      </div>
    </form>
  )
}
