import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts'
import { getStatusDistribution } from '../../utils/dashboardCalculations'
import type { Assignment } from '../../types'
import { ChartEmpty } from './ChartEmpty'

interface StatusDistributionChartProps {
  assignments: Assignment[]
}

export function StatusDistributionChart({ assignments }: StatusDistributionChartProps) {
  const data = getStatusDistribution(assignments)

  return (
    <section
      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
      aria-label="Assignment status distribution chart"
    >
      <h3 className="mb-4 text-sm font-semibold text-gray-900 dark:text-white">
        Assignment Status Distribution
      </h3>
      {data.length === 0 ? (
        <ChartEmpty message="No assignments to display." />
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--tooltip-bg, #fff)',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </section>
  )
}
