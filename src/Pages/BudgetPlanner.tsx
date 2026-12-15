
import Sidebar from "../components/sidebar";
import DashboardHeader from "../components/DashboardHeader";
import { Wallet } from "lucide-react";

export default function BudgetPlanner() {
  return (
    <div className="flex min-h-screen bg-[#F7FAF8]">
      <Sidebar />

      <main className="flex-1 min-w-0 p-6 lg:p-8">
        <DashboardHeader
          title="Budget category planner"
          subtitle="Spending envelopes planned"
        />

        <div className="bg-white border border-[#C0C9BE] rounded-2xl mt-6 min-h-105 flex flex-col items-center justify-center text-center p-6">
          <div className="bg-[#E8F3EF] rounded-full p-3 mb-4">
            <Wallet size={22} className="text-[#006A61]" />
          </div>

          <h2 className="text-base font-semibold text-[#181C1C]">
            No budget categories yet
          </h2>

          <p className="text-xs text-[#717970] mt-2 max-w-sm">
            Create monthly spending envelopes like Groceries, Housing, or
            Dining to track how much you plan to spend.
          </p>

          <button className="bg-[#003B1B] hover:bg-[#006A61] text-white text-xs font-medium rounded-lg px-5 py-2.5 mt-5 transition-colors">
            Create first budget
          </button>
        </div>
      </main>
    </div>
  );
}
