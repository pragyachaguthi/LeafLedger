
import Sidebar from "../components/sidebar";
import DashboardHeader from "../components/DashboardHeader";
import { ReceiptText } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-[#F7FAF8]">
      <Sidebar />

      <main className="flex-1 min-w-0 p-6 lg:p-8">
        <DashboardHeader
          title="Monthly budget"
          subtitle="Start your month by setting a budget or logging a transaction"
        />

        {/* Left to spend */}
        <div className="bg-white border border-[#C0C9BE] rounded-2xl p-6 mt-6">
          <div className="flex justify-between items-center">
            <p className="text-sm text-[#717970]">Left to spend in December</p>
            <span className="text-xs bg-[#F1F4F2] text-[#717970] rounded-full px-3 py-1">
              No budget set
            </span>
          </div>

          <h1 className="text-4xl font-semibold text-[#181C1C] mt-2">
            $0.00
          </h1>

          <div className="h-2 bg-[#F1F4F2] rounded-full mt-5" />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
            {[
              { label: "Monthly income", amount: "$0.00" },
              { label: "Total expenses", amount: "$0.00" },
              { label: "Savings goal", amount: "$0.00" },
            ].map((item) => (
              <div key={item.label} className="bg-[#F1F4F2] rounded-xl p-4">
                <p className="text-xs text-[#717970]">{item.label}</p>
                <p className="text-lg font-semibold text-[#181C1C] mt-1">
                  {item.amount}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Empty ledger */}
        <div className="bg-white border border-[#C0C9BE] rounded-2xl mt-5 min-h-65 flex flex-col items-center justify-center text-center p-6">
          <div className="bg-[#E8F3EF] rounded-full p-3 mb-4">
            <ReceiptText size={22} className="text-[#006A61]" />
          </div>

          <h2 className="text-base font-semibold text-[#181C1C]">
            Your December ledger is empty
          </h2>

          <p className="text-xs text-[#717970] mt-2 max-w-sm">
            Start by logging your first transaction or creating a monthly
            budget to see your finances come together.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mt-5">
            <button className="bg-[#003B1B] hover:bg-[#006A61] text-white text-xs font-medium rounded-lg px-5 py-2.5 transition-colors">
              Log first transaction
            </button>

            <button className="border border-[#C0C9BE] hover:bg-[#F1F4F2] text-[#181C1C] text-xs font-medium rounded-lg px-5 py-2.5 transition-colors">
              Create a budget
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
