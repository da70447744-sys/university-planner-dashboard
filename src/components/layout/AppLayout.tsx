import { Outlet, useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '../../constants'
import { Header } from './Header'
import { MobileNav } from './MobileNav'
import { Sidebar } from './Sidebar'

export function AppLayout() {
  const location = useLocation()
  const current = NAV_ITEMS.find(
    (item) =>
      item.path === location.pathname ||
      (item.path !== '/' && location.pathname.startsWith(item.path)),
  )
  const title = current?.label ?? 'Dashboard'

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
      <Sidebar />
      <div className="flex flex-1 flex-col pb-16 lg:pb-0">
        <Header title={title} />
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
      <MobileNav />
    </div>
  )
}
