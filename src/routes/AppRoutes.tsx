import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { ROUTES } from '../constants'
import { AssignmentsPage } from '../pages/AssignmentsPage'
import { CalendarPage } from '../pages/CalendarPage'
import { DashboardPage } from '../pages/DashboardPage'
import { ExamsPage } from '../pages/ExamsPage'
import { NotesPage } from '../pages/NotesPage'
import { SubjectsPage } from '../pages/SubjectsPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
        <Route path={ROUTES.SUBJECTS} element={<SubjectsPage />} />
        <Route path={ROUTES.ASSIGNMENTS} element={<AssignmentsPage />} />
        <Route path={ROUTES.EXAMS} element={<ExamsPage />} />
        <Route path={ROUTES.NOTES} element={<NotesPage />} />
        <Route path={ROUTES.CALENDAR} element={<CalendarPage />} />
        <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
      </Route>
    </Routes>
  )
}
