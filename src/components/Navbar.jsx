function Navbar({ total, active, fees }) {
  return (
    <header className="mx-auto mt-6 max-w-6xl overflow-hidden rounded-xl bg-slate-900 shadow-lg">
      <div className="px-7 py-6">
        <div className="mb-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-cyan-400">
            KODR COHORT
          </p>

          <h1 className="mt-1 text-2xl font-bold text-white">
            Student Manager
          </h1>
        </div>

        <div className="grid grid-cols-3">
          <div className="border-l-2 border-cyan-400 pl-4">
            <p className="text-xl font-bold text-white">
              {total}
            </p>
            <p className="text-xs text-slate-400">
              Students
            </p>
          </div>

          <div className="border-l-2 border-cyan-400 pl-4">
            <p className="text-xl font-bold text-white">
              {active}
            </p>
            <p className="text-xs text-slate-400">
              Active
            </p>
          </div>

          <div className="border-l-2 border-cyan-400 pl-4">
            <p className="text-xl font-bold text-white">
              ₹{fees.toLocaleString("en-IN")}
            </p>
            <p className="text-xs text-slate-400">
              Fees collected
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;