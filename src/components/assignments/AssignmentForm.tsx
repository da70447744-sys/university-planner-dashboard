import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants'
import { usePlanner } from '../../hooks/usePlanner'
import type { Assignment, AssignmentPriority, AssignmentStatus } from '../../types'
import { isOverdue } from '../../utils/dateHelpers'
import { hasErrors, validateAssignment } from '../../utils/validators'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Textarea } from '../ui/Textarea'

interface AssignmentFormProps {
  assignment?: Assignment
  onSuccess: () => void
  onCancel: () => void
  onRequestSubject?: () => void
}

export function AssignmentForm({
  assignment,
  onSuccess,
  onCancel,
  onRequestSubject,
}: AssignmentFormProps) {
  const { subjects, addAssignment, updateAssignment } = usePlanner()
  const isEditing = Boolean(assignment)

  const [title, setTitle] = useState(assignment?.title ?? '')
  const [description, setDescription] = useState(assignment?.description ?? '')
  const [subjectId, setSubjectId] = useState(assignment?.subjectId ?? '')
  const [dueDate, setDueDate] = useState(assignment?.dueDate ?? '')
  const [priority, setPriority] = useState<AssignmentPriority>(assignment?.priority ?? 'Medium')
  const [status, setStatus] = useState<AssignmentStatus>(assignment?.status ?? 'Pending')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (assignment) {
      setTitle(assignment.title)
      setDescription(assignment.description)
      setSubjectId(assignment.subjectId)
      setDueDate(assignment.dueDate)
      setPriority(assignment.priority)
      setStatus(assignment.status)
      setErrors({})
    }
  }, [assignment])

  const showOverdueWarning =
    dueDate && status !== 'Completed' && isOverdue(dueDate, status)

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
    const validation = validateAssignment({ title, subjectId, dueDate })
    setErrors(validation)
    if (hasErrors(validation)) return

    const data = {
      title: title.trim(),
      description: description.trim(),
      subjectId,
      dueDate,
      priority,
      status,
    }

    if (isEditing && assignment) {
      updateAssignment({ ...assignment, ...data })
    } else {
      addAssignment(data)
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
        placeholder="e.g. Lab Report 3"
        autoFocus
      />
      <Textarea
        label="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Optional details..."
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
        label="Due Date"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        error={errors.dueDate}
      />
      {showOverdueWarning && (
        <p
          className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-300"
          role="alert"
        >
          This assignment is already overdue.
        </p>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="Priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value as AssignmentPriority)}
          options={[
            { value: 'Low', label: 'Low' },
            { value: 'Medium', label: 'Medium' },
            { value: 'High', label: 'High' },
          ]}
        />
        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value as AssignmentStatus)}
          options={[
            { value: 'Pending', label: 'Pending' },
            { value: 'In Progress', label: 'In Progress' },
            { value: 'Completed', label: 'Completed' },
          ]}
        />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{isEditing ? 'Save Changes' : 'Add Assignment'}</Button>
      </div>
    </form>
  )
}
