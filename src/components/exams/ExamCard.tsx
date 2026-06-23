import type { Exam } from '../../types'
import {
  formatExamDateTime,
  isExamUpcomingSoon,
  isPastExam,
} from '../../utils/dateHelpers'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { ExamCountdown } from './ExamCountdown'

interface ExamCardProps {
  exam: Exam
  subjectName: string
  subjectColor: string
  onEdit: (exam: Exam) => void
  onDelete: (exam: Exam) => void
}

export function ExamCard({
  exam,
  subjectName,
  subjectColor,
  onEdit,
  onDelete,
}: ExamCardProps) {
  const past = isPastExam(exam.examDate)
  const upcomingSoon = isExamUpcomingSoon(exam.examDate)

  return (
    <article
      className={`rounded-xl border bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:bg-gray-900 ${
        past
          ? 'border-gray-200 opacity-80 dark:border-gray-700'
          : upcomingSoon
            ? 'border-amber-400 bg-amber-50/30 dark:border-amber-600 dark:bg-amber-950/20'
            : 'border-gray-200 dark:border-gray-700'
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className="mt-0.5 h-10 w-1 shrink-0 rounded-full"
          style={{ backgroundColor: subjectColor }}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">{exam.title}</h3>
            <div className="flex flex-wrap gap-1.5">
              {past && <Badge label="Completed Exam" variant="muted" />}
              {!past && upcomingSoon && <Badge label="Upcoming Soon" variant="warning" />}
            </div>
          </div>

          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{subjectName}</p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {formatExamDateTime(exam.examDate)}
          </p>
          {exam.location && (
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Location: {exam.location}
            </p>
          )}

          <div className="mt-4">
            <ExamCountdown examDate={exam.examDate} isPast={past} />
          </div>

          <div className="mt-4 flex gap-2 border-t border-gray-100 pt-4 dark:border-gray-800">
            <Button variant="secondary" size="sm" className="flex-1" onClick={() => onEdit(exam)}>
              Edit
            </Button>
            <Button variant="danger" size="sm" className="flex-1" onClick={() => onDelete(exam)}>
              Delete
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}
