function StudentCard({ student, onEdit, onDelete }) {
  const colors = {
    React: "border-l-cyan-500",
    "Full Stack": "border-l-violet-500",
    JavaScript: "border-l-yellow-500",
    "Node JS": "border-l-green-500",
    Frontend: "border-l-blue-500",
  };

  const borderColor =
    colors[student.course] || "border-l-cyan-500";

  return (
    <div
      className={`flex items-center justify-between rounded-xl border border-slate-200 border-l-4 ${borderColor} bg-white p-4 shadow-sm`}
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-slate-800">
            {student.name}
          </h3>

          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
              student.status === "Active"
                ? "bg-green-100 text-green-700"
                : student.status === "Completed"
                ? "bg-slate-100 text-slate-600"
                : "bg-red-100 text-red-600"
            }`}
          >
            {student.status}
          </span>
        </div>

        <p className="mt-1 text-xs text-slate-500">
          {student.email}
        </p>

        <p className="mt-1 text-xs text-slate-500">
          {student.course}
          <span className="mx-2">•</span>
          ₹{Number(student.fee).toLocaleString("en-IN")}
        </p>
      </div>

      <div className="ml-4 flex shrink-0 gap-2">
        <button
          onClick={() => onEdit(student.id)}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(student.id)}
          className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default StudentCard;