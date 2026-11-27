import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

function Navbar() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = (event) => {
    event.preventDefault()
    navigate(`/students?search=${encodeURIComponent(search.trim())}`)
  }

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
          <form onSubmit={handleSearch} role="search" className="flex">
            <label className="sr-only" htmlFor="student-search">
              Search students
            </label>
            <input
              id="student-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search students"
              className="w-40 rounded-l-lg border border-slate-200 px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 sm:w-48"
            />
            <button
              type="submit"
              className="rounded-r-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Search
            </button>
          </form>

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
                Use the sidebar to move between pages. Search students by name,
                email, age, or course.
              </p>
            </div>
          </details>
        </div>
      </nav>
    </header>
  )
}

export default Navbar