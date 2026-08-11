import { useEffect } from "react";
import { useForm } from "react-hook-form";

function Form({ students, editId, onAdd, onCancel }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      course: "",
      fee: "",
      status: "Active",
    },
  });

  useEffect(() => {
    if (editId) {
      const student = students.find(
        (item) => item.id === editId
      );

      if (student) {
        reset({
          name: student.name,
          email: student.email,
          course: student.course,
          fee: student.fee,
          status: student.status,
        });
      }
    } else {
      reset({
        name: "",
        email: "",
        course: "",
        fee: "",
        status: "Active",
      });
    }
  }, [editId, students, reset]);

  function submitForm(data) {
    onAdd({
      ...data,
      fee: Number(data.fee),
    });

    reset();
  }

  function cancel() {
    reset();
    onCancel();
  }

  return (
    <div className="h-fit rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-800">
          {editId ? "Edit student" : "Add student"}
        </h2>

        <p className="mt-1 text-xs text-slate-500">
          Details bharu ya cohort me add karo
        </p>
      </div>

      <form
        onSubmit={handleSubmit(submitForm)}
        className="space-y-4"
      >
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Full name
          </label>

          <input
            type="text"
            placeholder="Aarav Sharma"
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 3,
                message: "Name must be at least 3 characters",
              },
              pattern: {
                value: /^[A-Za-z ]+$/,
                message: "Name can only contain letters",
              },
            })}
            className={`w-full rounded-md border px-3 py-2 text-sm outline-none ${errors.name
                ? "border-red-400 focus:ring-2 focus:ring-red-100"
                : "border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
              }`}
          />

          {errors.name && (
            <p className="mt-1 text-xs text-red-500">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Email
          </label>

          <input
            type="email"
            placeholder="aarav@kodr.dev"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value:
                  /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Enter a valid email address",
              },
            })}
            className={`w-full rounded-md border px-3 py-2 text-sm outline-none ${errors.email
                ? "border-red-400 focus:ring-2 focus:ring-red-100"
                : "border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
              }`}
          />

          {errors.email && (
            <p className="mt-1 text-xs text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Course
          </label>

          <select
            {...register("course", {
              required: "Please select a course",
            })}
            className={`w-full rounded-md border bg-white px-3 py-2 text-sm text-slate-600 outline-none ${errors.course
                ? "border-red-400 focus:ring-2 focus:ring-red-100"
                : "border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
              }`}
          >
            <option value="">Select course</option>
            <option value="React">React</option>
            <option value="Full Stack">Full Stack</option>
            <option value="JavaScript">JavaScript</option>
            <option value="Node JS">Node JS</option>
            <option value="Frontend">Frontend</option>
          </select>

          {errors.course && (
            <p className="mt-1 text-xs text-red-500">
              {errors.course.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Fee paid (₹)
          </label>

          <input
            type="number"
            placeholder="4999"
            {...register("fee", {
              required: "Fee is required",
              min: {
                value: 1,
                message: "Fee must be greater than 0",
              },
              max: {
                value: 1000000,
                message: "Fee cannot exceed ₹10,00,000",
              },
              valueAsNumber: true,
            })}
            className={`w-full rounded-md border px-3 py-2 text-sm outline-none ${errors.fee
                ? "border-red-400 focus:ring-2 focus:ring-red-100"
                : "border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
              }`}
          />

          {errors.fee && (
            <p className="mt-1 text-xs text-red-500">
              {errors.fee.message}
            </p>
          )}
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-slate-700">
            Status
          </p>

          <div className="flex flex-wrap gap-4">
            <label className="flex cursor-pointer items-center gap-1.5 text-xs text-slate-600">
              <input
                type="radio"
                value="Active"
                {...register("status", {
                  required: "Please select a status",
                })}
              />
              Active
            </label>

            <label className="flex cursor-pointer items-center gap-1.5 text-xs text-slate-600">
              <input
                type="radio"
                value="Completed"
                {...register("status")}
              />
              Completed
            </label>

            <label className="flex cursor-pointer items-center gap-1.5 text-xs text-slate-600">
              <input
                type="radio"
                value="Dropped"
                {...register("status")}
              />
              Dropped
            </label>
          </div>

          {errors.status && (
            <p className="mt-1 text-xs text-red-500">
              {errors.status.message}
            </p>
          )}
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 rounded-md bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-600"
          >
            {editId ? "Update student" : "Add student"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={cancel}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default Form;