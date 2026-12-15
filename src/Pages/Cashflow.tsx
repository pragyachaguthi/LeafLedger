
import Sidebar from "../components/sidebar";
import DashboardHeader from "../components/DashboardHeader";
import { PiggyBank } from "lucide-react";

export default function Cashflow() {
  return (
    <div className="flex min-h-screen bg-[#F7FAF8]">
      <Sidebar />

      <main className="flex-1 min-w-0 p-6 lg:p-8">
        <DashboardHeader
          title="Savings & cashflow overview"
          subtitle="Track your savings and cashflow"
        />

        <div className="bg-white border border-[#C0C9BE] rounded-2xl mt-6 min-h-105 flex flex-col items-center justify-center text-center p-6">
          <div className="bg-[#E8F3EF] rounded-full p-3 mb-4">
            <PiggyBank size={22} className="text-[#006A61]" />
          </div>

          <h2 className="text-base font-semibold text-[#181C1C]">
            Create your first savings pot
          </h2>

          <p className="text-xs text-[#717970] mt-2 max-w-sm">
            Set a target for an emergency fund, upcoming trip, or anything
            you're saving for.
          </p>

          <button className="bg-[#003B1B] hover:bg-[#006A61] text-white text-xs font-medium rounded-lg px-5 py-2.5 mt-5 transition-colors">
            Create savings pot
          </button>
        </div>
      </main>
    </div>
  );
}
