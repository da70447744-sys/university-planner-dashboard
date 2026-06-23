import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import type { Assignment, AssignmentStatus } from '../../types'
import { AssignmentCardContent } from './AssignmentCard'
import { SortableAssignmentCard } from './SortableAssignmentCard'

interface AssignmentListProps {
  assignments: Assignment[]
  getSubjectName: (id: string) => string
  getSubjectColor: (id: string) => string
  canReorder: boolean
  onReorder: (orderedIds: string[]) => void
  onEdit: (assignment: Assignment) => void
  onDelete: (assignment: Assignment) => void
  onStatusChange: (id: string, status: AssignmentStatus) => void
}

export function AssignmentList({
  assignments,
  getSubjectName,
  getSubjectColor,
  canReorder,
  onReorder,
  onEdit,
  onDelete,
  onStatusChange,
}: AssignmentListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = assignments.findIndex((a) => a.id === active.id)
    const newIndex = assignments.findIndex((a) => a.id === over.id)
    if (oldIndex === -1 || newIndex === -1) return

    const reordered = [...assignments]
    const [moved] = reordered.splice(oldIndex, 1)
    reordered.splice(newIndex, 0, moved)
    onReorder(reordered.map((a) => a.id))
  }

  const sharedProps = {
    onEdit,
    onDelete,
    onStatusChange,
  }

  if (!canReorder) {
    return (
      <ul className="space-y-3" role="list">
        {assignments.map((assignment) => (
          <li key={assignment.id}>
            <AssignmentCardContent
              assignment={assignment}
              subjectName={getSubjectName(assignment.subjectId)}
              subjectColor={getSubjectColor(assignment.subjectId)}
              {...sharedProps}
            />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={assignments.map((a) => a.id)} strategy={verticalListSortingStrategy}>
        <ul className="space-y-3" role="list">
          {assignments.map((assignment) => (
            <li key={assignment.id}>
              <SortableAssignmentCard
                assignment={assignment}
                subjectName={getSubjectName(assignment.subjectId)}
                subjectColor={getSubjectColor(assignment.subjectId)}
                {...sharedProps}
              />
            </li>
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  )
}
