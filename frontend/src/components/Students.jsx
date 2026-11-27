import { useSearchParams } from 'react-router-dom'

const Students = ({ students }) => {
  const [searchParams] = useSearchParams()
  const search = searchParams.get('search')?.trim().toLowerCase() ?? ''
  const matchingStudents = students.filter((student) =>
    [student.name, student.email, student.age, student.course]
      .some((value) => String(value ?? '').toLowerCase().includes(search)),
  )

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-2 font-semibold text-slate-800">
        {search ? 'Student search results' : 'Students'}
      </h2>
      {matchingStudents.length ? (
        <div className="mt-4 flex flex-col gap-3">
          {matchingStudents.map((student, index) => (
            <article
              key={`${student.email}-${index}`}
              className="rounded-xl border border-slate-100 bg-slate-50 p-4"
            >
              <p className="font-medium text-slate-800">{student.name}</p>
              <p className="mt-1 text-sm text-slate-600">
                {student.email} · Age {student.age} · {student.course}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-600">
          {search
            ? `No students found for "${searchParams.get('search')}".`
            : 'No student records yet. Add a student from the dashboard to see them here.'}
        </p>
      )}
    </section>
  )
}

export default Students