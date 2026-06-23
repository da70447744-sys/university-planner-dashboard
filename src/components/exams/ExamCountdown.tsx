import { useEffect, useState } from 'react'
import { getCountdown } from '../../utils/dateHelpers'

interface ExamCountdownProps {
  examDate: string
  isPast: boolean
}

export function ExamCountdown({ examDate, isPast }: ExamCountdownProps) {
  const [countdown, setCountdown] = useState(() => getCountdown(examDate))

  useEffect(() => {
    if (isPast) return

    setCountdown(getCountdown(examDate))
    const interval = setInterval(() => {
      setCountdown(getCountdown(examDate))
    }, 60_000)

    return () => clearInterval(interval)
  }, [examDate, isPast])

  if (isPast) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-400" aria-live="polite">
        Exam has passed
      </p>
    )
  }

  return (
    <div
      className="grid grid-cols-3 gap-2 text-center"
      aria-live="polite"
      aria-label={`Countdown: ${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes`}
    >
      {[
        { value: countdown.days, label: 'Days' },
        { value: countdown.hours, label: 'Hours' },
        { value: countdown.minutes, label: 'Minutes' },
      ].map((unit) => (
        <div
          key={unit.label}
          className="rounded-lg bg-gray-50 px-2 py-3 dark:bg-gray-800"
        >
          <div className="text-2xl font-bold tabular-nums text-gray-900 dark:text-white">
            {unit.value}
          </div>
          <div className="mt-0.5 text-xs font-medium text-gray-500 dark:text-gray-400">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  )
}
