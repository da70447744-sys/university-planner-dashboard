import type { ReactNode } from 'react'
import { PlannerProvider } from './PlannerProvider'
import { ThemeProvider } from './ThemeProvider'

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <PlannerProvider>{children}</PlannerProvider>
    </ThemeProvider>
  )
}
