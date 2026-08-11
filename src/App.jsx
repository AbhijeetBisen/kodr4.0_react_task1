import { useState } from "react";
import Navbar from "./components/Navbar";
import Form from "./components/Form";
import StudentCard from "./components/StudentCard";

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rohan",
      email: "rohan@gmail.com",
      course: "React",
      fee: 5600,
      status: "Completed",
    },
    {
      id: 2,
      name: "Priya Nair",
      email: "priya@kodr.dev",
      course: "Full Stack",
      fee: 8999,
      status: "Completed",
    },
  ]);

  const [editId, setEditId] = useState(null);

  function addStudent(data) {
    if (editId) {
      setStudents(
        students.map((student) =>
          student.id === editId
            ? { ...student, ...data }
            : student
        )
      );

      setEditId(null);
      return;
    }

    const newStudent = {
      id: Date.now(),
      ...data,
    };

    setStudents([...students, newStudent]);
  }

  function deleteStudent(id) {
    setStudents(students.filter((student) => student.id !== id));
  }

  function editStudent(id) {
    setEditId(id);
  }

  function cancelEdit() {
    setEditId(null);
  }

  const active = students.filter(
    (student) => student.status === "Active"
  ).length;

  const fees = students.reduce(
    (total, student) => total + Number(student.fee),
    0
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar
        total={students.length}
        active={active}
        fees={fees}
      />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
          
          <Form
            students={students}
            editId={editId}
            onAdd={addStudent}
            onCancel={cancelEdit}
          />

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                All students
              </h2>

              <span className="text-sm text-slate-500">
                {students.length} total
              </span>
            </div>

            <div className="space-y-3">
              {students.map((student) => (
                <StudentCard
                  key={student.id}
                  student={student}
                  onEdit={editStudent}
                  onDelete={deleteStudent}
                />
              ))}

              {students.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
                  No students added yet.
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;