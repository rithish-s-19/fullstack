import { useEffect } from 'react'
import StudentDetails from '../components/StudentDetails'
import StudentForm from '../components/StudentForm'

function DashBoard({ students, addStudent }) {
  useEffect(() => {
    document.title = `Student Count: ${students.length}`
  }, [students])

  return (
    <>
      <p className="mb-4 text-sm text-slate-600">
        Student count: {students.length}
      </p>
      <StudentForm addOn={addStudent} />
      <div className="flex flex-col gap-3">
        {students.map((student, index) => (
          <StudentDetails key={`${student.email}-${index}`} {...student} />
        ))}
      </div>
    </>
  )
}

export default DashBoard