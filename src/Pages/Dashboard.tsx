import { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import DashboardHeader from "../components/DashboardHeader";
import { ReceiptText } from "lucide-react";
import { listenToTransactions } from "../services/firestore";
import type { TransactionWithId } from "../services/firestore";
import AddTransactionModal from "../components/AddTransactionModal";

export default function Dashboard() {
  const [transactions, setTransactions] = useState<TransactionWithId[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showTransactionModal, setShowTransactionModal] = useState(false);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    try {
      unsubscribe = listenToTransactions(
        (data) => {
          setTransactions(data);
          setLoading(false);
        },
        (err) => {
          console.error("Dashboard transaction error:", err);
          setError("Could not load your transactions.");
          setLoading(false);
        },
      );
    } catch (err) {
      console.error("Could not start transaction listener:", err);
      setError("Please log in to view your transactions.");
      setLoading(false);
    }

    return () => {
      unsubscribe?.();
    };
  }, []);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyTransactions = transactions.filter((item) => {
    const transactionDate = new Date(item.date + "T00:00:00");

    return (
      transactionDate.getMonth() === currentMonth &&
      transactionDate.getFullYear() === currentYear
    );
  });

  const monthlyIncome = monthlyTransactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const monthlyExpenses = monthlyTransactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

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
            <p className="text-sm text-[#717970]">
              Left to spend in{" "}
              {new Date().toLocaleString("en-US", { month: "long" })}
            </p>
            <span className="text-xs bg-[#F1F4F2] text-[#717970] rounded-full px-3 py-1">
              No budget set
            </span>
          </div>

          <h1 className="text-4xl font-semibold text-[#181C1C] mt-2">$0.00</h1>

          <div className="h-2 bg-[#F1F4F2] rounded-full mt-5" />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
            {[
              { label: "Monthly income", amount: monthlyIncome },
              { label: "Total expenses", amount: monthlyExpenses },
              { label: "Savings goal", amount: 0 },
            ].map((item) => (
              <div key={item.label} className="bg-[#F1F4F2] rounded-xl p-4">
                <p className="text-xs text-[#717970]">{item.label}</p>
                <p className="text-lg font-semibold text-[#181C1C] mt-1">
                  ${item.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Empty ledger */}

        {/* Recent transactions */}
        <div className="bg-white border border-[#C0C9BE] rounded-2xl mt-5 p-6">
          <h2 className="text-base font-semibold text-[#181C1C] mb-5">
            Recent transactions
          </h2>

          {loading ? (
            <p className="text-sm text-[#717970] text-center py-8">
              Loading transactions...
            </p>
          ) : error ? (
            <p className="text-sm text-red-600 text-center py-8">{error}</p>
          ) : monthlyTransactions.length === 0 ? (
            <div className="min-h-55 flex flex-col items-center justify-center text-center p-6">
              <div className="bg-[#E8F3EF] rounded-full p-3 mb-4">
                <ReceiptText size={22} className="text-[#006A61]" />
              </div>

              <h2 className="text-base font-semibold text-[#181C1C]">
                Your {new Date().toLocaleString("en-US", { month: "long" })}{" "}
                ledger is empty
              </h2>

              <p className="text-xs text-[#717970] mt-2 max-w-sm">
                Start by logging your first transaction or creating a monthly
                budget to see your finances come together.
              </p>

              <button
                onClick={() => setShowTransactionModal(true)}
                className="bg-[#003B1B] hover:bg-[#006A61] text-white text-xs font-medium rounded-lg px-5 py-2.5 mt-5 transition-colors"
              >
                Log first transaction
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[#C0C9BE] text-[#717970]">
                    <th className="py-3 pr-4 font-medium">Date</th>
                    <th className="py-3 pr-4 font-medium">Merchant</th>
                    <th className="py-3 pr-4 font-medium">Category</th>
                    <th className="py-3 text-right font-medium">Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {monthlyTransactions.slice(0, 5).map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-[#E8ECE8] last:border-0"
                    >
                      <td className="py-4 pr-4 text-[#717970] whitespace-nowrap">
                        {new Date(item.date + "T00:00:00").toLocaleDateString()}
                      </td>

                      <td className="py-4 pr-4 font-medium text-[#181C1C]">
                        {item.merchant}
                      </td>

                      <td className="py-4 pr-4 text-[#404941]">
                        {item.category}
                      </td>

                      <td
                        className={`py-4 text-right font-semibold whitespace-nowrap ${
                          item.type === "income"
                            ? "text-[#006A61]"
                            : "text-[#181C1C]"
                        }`}
                      >
                        {item.type === "income" ? "+" : "-"}$
                        {item.amount.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <AddTransactionModal
        isOpen={showTransactionModal}
        onClose={() => setShowTransactionModal(false)}
      />
      </main>
    </div>
  );
}
