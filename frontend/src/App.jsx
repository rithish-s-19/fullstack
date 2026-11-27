import { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import DashBoard from './pages/DashBoard'
import Students from './components/Students'
import Settings from './components/Settings'
import About from './components/About'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  const [students, setStudents] = useState([])

  const addStudent = (student) => {
    setStudents((currentStudents) => [...currentStudents, student])
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-left text-slate-800">
      <Navbar />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 md:flex-row md:items-start">
        <Sidebar />

        <main className="min-w-0 flex-1">
          <Routes>
            <Route
              path="/"
              element={<DashBoard students={students} addStudent={addStudent} />}
            />
            <Route path="/students" element={<Students students={students} />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App