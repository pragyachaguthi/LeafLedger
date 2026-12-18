
import { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import DashboardHeader from "../components/DashboardHeader";
import { ReceiptText, Trash2 } from "lucide-react";
import {
  listenToTransactions,
  deleteTransaction,
} from "../services/firestore";
import type { TransactionWithId } from "../services/firestore";


export default function Transactions() {
  const [transactions, setTransactions] = useState<TransactionWithId[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    try {
      unsubscribe = listenToTransactions(
        (data) => {
          setTransactions(data);
          setLoading(false);
        },
        (err) => {
          console.error("Transaction listener error:", err);
          setError("Could not load your transactions.");
          setLoading(false);
        }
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

  //handle delete action
  const handleDelete = async (transactionId: string) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this transaction?"
  );

  if (!confirmed) return;

  try {
    await deleteTransaction(transactionId);
  } catch (error) {
    console.error("Error deleting transaction:", error);
    alert("Could not delete the transaction. Please try again.");
  }
};

  // Calculate totals
  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const netCashflow = totalIncome - totalExpenses;

  const summaryCards = [
    {
      label: "Total income received",
      amount: totalIncome,
      note: totalIncome > 0 ? "Income recorded" : "No income logged yet",
    },
    {
      label: "Total expenses",
      amount: totalExpenses,
      note: totalExpenses > 0 ? "Expenses recorded" : "No expenses logged yet",
    },
    {
      label: "Net cashflow",
      amount: netCashflow,
      note: transactions.length
        ? "Income minus expenses"
        : "Waiting for your first entry",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#F7FAF8]">
      <Sidebar />

      <main className="flex-1 min-w-0 p-6 lg:p-8">
        <DashboardHeader
          title="Expense & Income tracker"
          subtitle="Your recorded income and expenses"
        />

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {summaryCards.map((item) => (
            <div
              key={item.label}
              className="bg-white border border-[#C0C9BE] rounded-2xl p-5"
            >
              <p className="text-xs text-[#717970]">{item.label}</p>

              <h2 className="text-2xl font-semibold text-[#181C1C] mt-2">
                ${item.amount.toFixed(2)}
              </h2>

              <p className="text-xs text-[#717970] mt-1">{item.note}</p>
            </div>
          ))}
        </div>

        {/* Transactions list */}
        <div className="bg-white border border-[#C0C9BE] rounded-2xl mt-5 p-5">
          <h2 className="text-base font-semibold text-[#181C1C] mb-5">
            Recent transactions
          </h2>

          {loading ? (
            <p className="text-sm text-[#717970] text-center py-8">
              Loading transactions...
            </p>
          ) : error ? (
            <p className="text-sm text-red-600 text-center py-8">
              {error}
            </p>
          ) : transactions.length === 0 ? (
            <div className="min-h-55 flex flex-col items-center justify-center text-center p-6">
              <div className="bg-[#E8F3EF] rounded-full p-3 mb-4">
                <ReceiptText size={22} className="text-[#006A61]" />
              </div>

              <h2 className="text-base font-semibold text-[#181C1C]">
                No transactions yet
              </h2>

              <p className="text-xs text-[#717970] mt-2 max-w-sm">
                Every purchase, paycheck and bill you record will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[#C0C9BE] text-[#717970]">
                    <th className="py-3 pr-4 font-medium">Merchant / Source</th>
                    <th className="py-3 pr-4 font-medium">Category</th>
                    <th className="py-3 pr-4 font-medium">Date</th>
                    <th className="py-3 text-right font-medium">Amount</th>
                    <th className="py-3 pl-4 text-right font-medium">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.map((item) => (
                    <tr key={item.id} className="border-b border-[#E8ECE8]">
                      
                      <td className="py-4 pr-4 font-medium text-[#181C1C]">
                        {item.merchant}
                        <span className="block text-xs text-[#717970] capitalize mt-1">
                          {item.type}
                        </span>
                      </td>

                      <td className="py-4 pr-4 text-[#404941]">
                        {item.category}
                      </td>

                      <td className="py-4 pr-4 text-[#717970]">
                        {new Date(
                          item.date + "T00:00:00"
                        ).toLocaleDateString()}
                      </td>

                      <td
                        className={`py-4 text-right font-semibold ${
                          item.type === "income"
                            ? "text-[#006A61]"
                            : "text-[#181C1C]"
                        }`}
                      >
                        {item.type === "income" ? "+" : "-"}$
                        {item.amount.toFixed(2)}
                      </td>
                      <td className="py-4 pl-4 text-right">
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                          title="Delete transaction"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                      
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
