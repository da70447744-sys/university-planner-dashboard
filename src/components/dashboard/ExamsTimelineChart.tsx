import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { getUpcomingExamsTimeline } from '../../utils/dashboardCalculations'
import type { Exam, Subject } from '../../types'
import { ChartEmpty } from './ChartEmpty'

interface ExamsTimelineChartProps {
  subjects: Subject[]
  exams: Exam[]
}

export function ExamsTimelineChart({ subjects, exams }: ExamsTimelineChartProps) {
  const data = getUpcomingExamsTimeline(subjects, exams)

  return (
    <section
      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
      aria-label="Upcoming exams timeline chart"
    >
      <h3 className="mb-4 text-sm font-semibold text-gray-900 dark:text-white">
        Upcoming Exams Timeline
      </h3>
      {data.length === 0 ? (
        <ChartEmpty message="No upcoming exams scheduled." />
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis dataKey="date" tick={{ fontSize: 11 }} />
            <YAxis
              dataKey="daysUntil"
              allowDecimals={false}
              tick={{ fontSize: 11 }}
              label={{ value: 'Days', angle: -90, position: 'insideLeft', fontSize: 11 }}
            />
            <Tooltip
              formatter={(value, _name, item) => [
                `${value} days`,
                (item?.payload as { fullName?: string })?.fullName ?? 'Exam',
              ]}
            />
            <Bar dataKey="daysUntil" radius={[4, 4, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.fullName} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </section>
  )
}
