import { NavLink, Outlet } from 'react-router-dom'

function classeDoLink({ isActive }) {
  return isActive
    ? 'px-3 py-2 rounded-md bg-white text-blue-700 font-semibold'
    : 'px-3 py-2 rounded-md text-white hover:bg-blue-500'
}

function Layout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="fixed top-0 left-0 w-full bg-blue-700 shadow-md z-10">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 p-3">
          <h1 className="text-white text-xl font-bold">Meu App</h1>
          <div className="flex gap-2">
            <NavLink to="/" end className={classeDoLink}>
              Home
            </NavLink>
            <NavLink to="/listagem" className={classeDoLink}>
              Listagem
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-4 pt-32 sm:pt-24">
        <Outlet />
      </main>

      <footer className="text-center text-gray-500 py-6">
        © 2026 - Meu App com React Router
      </footer>
    </div>
  )
}

export default Layout