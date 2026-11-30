import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <NavLink
          to="/"
          className="w-fit rounded-lg text-base font-semibold text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
        >
          Student Management
        </NavLink>

        <div className="flex flex-wrap items-center gap-2">
          <details className="group relative">
            <summary className="cursor-pointer list-none rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-indigo-600">
              Profile
            </summary>
            <div className="absolute right-0 z-10 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-lg">
              <p className="text-sm font-semibold text-slate-800">Administrator</p>
              <p className="mt-1 text-xs text-slate-500">Student Management account</p>
            </div>
          </details>

          <details className="group relative">
            <summary className="cursor-pointer list-none rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-indigo-600">
              Notifications
            </summary>
            <div className="absolute right-0 z-10 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-lg">
              <p className="text-sm font-semibold text-slate-800">Notifications</p>
              <p className="mt-1 text-xs text-slate-500">You are all caught up.</p>
            </div>
          </details>

          <details className="group relative">
            <summary className="cursor-pointer list-none rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-indigo-600">
              Help
            </summary>
            <div className="absolute right-0 z-10 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-lg">
              <p className="text-sm font-semibold text-slate-800">Quick help</p>
              <p className="mt-1 text-xs text-slate-500">
                Use the sidebar to move between pages.
              </p>
            </div>
          </details>
        </div>
      </nav>
    </header>
  )
}

export default Navbar