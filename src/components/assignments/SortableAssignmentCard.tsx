import { useSortable } from '@dnd-kit/sortable'
import type { DraggableAttributes } from '@dnd-kit/core'
import type { SyntheticListenerMap } from '@dnd-kit/core/dist/hooks/utilities'
import { CSS } from '@dnd-kit/utilities'
import type { Assignment, AssignmentStatus } from '../../types'
import { AssignmentCardContent } from './AssignmentCard'

interface SortableAssignmentCardProps {
  assignment: Assignment
  subjectName: string
  subjectColor: string
  onEdit: (assignment: Assignment) => void
  onDelete: (assignment: Assignment) => void
  onStatusChange: (id: string, status: AssignmentStatus) => void
}

export function SortableAssignmentCard(props: SortableAssignmentCardProps) {
  const { assignment } = props
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: assignment.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const dragHandleProps: {
    attributes: DraggableAttributes
    listeners: SyntheticListenerMap | undefined
  } = { attributes, listeners }

  return (
    <div ref={setNodeRef} style={style}>
      <AssignmentCardContent
        {...props}
        dragHandleProps={dragHandleProps}
        isDragging={isDragging}
      />
    </div>
  )
}
