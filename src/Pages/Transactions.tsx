
import Sidebar from "../components/sidebar";
import DashboardHeader from "../components/DashboardHeader";
import { ReceiptText } from "lucide-react";

export default function Transactions() {
  return (
    <div className="flex min-h-screen bg-[#F7FAF8]">
      <Sidebar />

      <main className="flex-1 min-w-0 p-6 lg:p-8">
        <DashboardHeader
          title="Expense & Income tracker"
          subtitle="Entries recorded for December"
        />

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {[
            { label: "Total income received", amount: "$0.00", note: "No income logged yet" },
            { label: "Total expenses", amount: "$0.00", note: "No expenses logged yet" },
            { label: "Net cashflow", amount: "$0.00", note: "Waiting for your first entry" },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white border border-[#C0C9BE] rounded-2xl p-5"
            >
              <p className="text-xs text-[#717970]">{item.label}</p>
              <h2 className="text-2xl font-semibold text-[#181C1C] mt-2">
                {item.amount}
              </h2>
              <p className="text-xs text-[#717970] mt-1">{item.note}</p>
            </div>
          ))}
        </div>

        {/* Empty state */}
        <div className="bg-white border border-[#C0C9BE] rounded-2xl mt-5 min-h-65 flex flex-col items-center justify-center text-center p-6">
          <div className="bg-[#E8F3EF] rounded-full p-3 mb-4">
            <ReceiptText size={22} className="text-[#006A61]" />
          </div>

          <h2 className="text-base font-semibold text-[#181C1C]">
            No transactions yet
          </h2>

          <p className="text-xs text-[#717970] mt-2 max-w-sm">
            Every purchase, paycheck and bill you record will appear here
            with search, sorting and category filters.
          </p>

          <button
            className="bg-[#003B1B] hover:bg-[#006A61] text-white text-xs font-medium rounded-lg px-5 py-2.5 mt-4 transition-colors"
          >
            Add first transaction
          </button>
        </div>
      </main>
    </div>
  );
}
