
export default function Hero() {
  return (
    <section className="bg-[#F7FAF8] border-b border-[#DCE2DD]">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 lg:py-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">

          {/* LEFT: Hero content */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight text-[#181C1C]">
              Calm clarity for every dollar you earn and spend.
            </h1>

            <p className="mt-4 text-sm md:text-base text-[#404941] leading-relaxed">
              Track daily expenses, log paychecks, and keep your monthly
              category budgets on pace—without cluttered spreadsheets
              or noisy alerts.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              <button className="btn-primary flex items-center gap-2">
                <span>➜</span>
                Open monthly budget
              </button>

              <button className="btn-secondary">
                View expense tracker
              </button>
            </div>

            {/* Quick statistics */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#DCE2DD] mt-6 pt-5">

              <div>
                <h3 className="text-xl font-bold font-mono text-[#181C1C]">
                  30 sec
                </h3>
                <p className="text-xs text-[#404941] mt-1">
                  To log an entry
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold font-mono text-[#181C1C]">
                  8 envelopes
                </h3>
                <p className="text-xs text-[#404941] mt-1">
                  Monthly categories
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold font-mono text-[#006A61]">
                  100%
                </h3>
                <p className="text-xs text-[#404941] mt-1">
                  Clear cashflow view
                </p>
              </div>

            </div>
          </div>

          {/* RIGHT: Monthly budget preview */}
          <div className="bg-white border border-[#DCE2DD] rounded-2xl p-5 md:p-6 shadow-sm">

            {/* Preview heading */}
            <div className="flex justify-between items-start gap-3">
              <div>
                <p className="text-xs text-[#626B64]">
                  December 2026 preview
                </p>
                <h2 className="font-semibold text-[#181C1C]">
                  Left to spend
                </h2>
              </div>

              <span className="bg-[#E4F7EB] text-[#187443] text-xs px-3 py-1 rounded-full whitespace-nowrap">
                ✓ On track · 47%
              </span>
            </div>

            {/* Remaining balance */}
            <h3 className="text-3xl md:text-4xl font-semibold text-[#181C1C] mt-7">
              $2,465.60
            </h3>

            {/* Overall progress */}
            <div className="w-full bg-[#E8ECE9] h-2 rounded-full mt-3 overflow-hidden">
              <div className="w-[47%] bg-[#003B1B] h-full rounded-full"></div>
            </div>

            <div className="flex justify-between text-xs text-[#404941] mt-2">
              <span>$2,184.40 spent</span>
              <span>$4,650.00 budgeted</span>
            </div>

            {/* Income and savings */}
            <div className="grid grid-cols-2 gap-3 mt-6">

              <div className="bg-[#F1F4F2] rounded-xl p-4">
                <p className="text-xs text-[#626B64]">
                  Monthly income
                </p>
                <h3 className="text-lg font-bold text-[#006A61] mt-1 font-mono">
                  $6,450.00
                </h3>
              </div>

              <div className="bg-[#F1F4F2] rounded-xl p-4">
                <p className="text-xs text-[#626B64]">
                  Planned savings
                </p>
                <h3 className="text-lg font-bold text-[#003B1B] mt-1 font-mono">
                  $1,800.00
                </h3>
              </div>

            </div>

            {/* Category budget */}
            <div className="border-t border-[#E8ECE9] mt-5 pt-4">

              <div className="flex justify-between items-center text-sm">
                <span className="font-medium text-[#181C1C]">
                  Groceries
                </span>
                <span className="text-[#404941]">
                  $248.40 / $650.00
                </span>
              </div>

              <div className="w-full bg-[#E8ECE9] h-2 rounded-full mt-3 overflow-hidden">
                <div className="w-[38.2%] bg-[#003B1B] h-full rounded-full"></div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
