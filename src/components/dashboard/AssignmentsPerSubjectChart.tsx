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
import { getAssignmentsPerSubject } from '../../utils/dashboardCalculations'
import type { Assignment, Subject } from '../../types'
import { ChartEmpty } from './ChartEmpty'

interface AssignmentsPerSubjectChartProps {
  subjects: Subject[]
  assignments: Assignment[]
}

export function AssignmentsPerSubjectChart({
  subjects,
  assignments,
}: AssignmentsPerSubjectChartProps) {
  const data = getAssignmentsPerSubject(subjects, assignments).filter((d) => d.count > 0)

  return (
    <section
      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
      aria-label="Assignments per subject chart"
    >
      <h3 className="mb-4 text-sm font-semibold text-gray-900 dark:text-white">
        Assignments Per Subject
      </h3>
      {data.length === 0 ? (
        <ChartEmpty message="No assignments linked to subjects yet." />
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11 }}
              className="text-gray-600 dark:text-gray-400"
            />
            <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </section>
  )
}
