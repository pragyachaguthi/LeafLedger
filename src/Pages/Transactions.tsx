
import { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import DashboardHeader from "../components/DashboardHeader";
import { ReceiptText, Trash2, Search } from "lucide-react";
import {
  listenToTransactions,
  deleteTransaction,
} from "../services/firestore";
import type { TransactionWithId } from "../services/firestore";

type TransactionFilter = "all" | "expense" | "income";
type SortOrder = "latest" | "oldest";

export default function Transactions() {
  const [transactions, setTransactions] = useState<TransactionWithId[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<TransactionFilter>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("latest");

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

  // Handle delete action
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

  // Calculate totals using all transactions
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

  // Search, filter, and sort transactions
  const filteredTransactions = transactions
    .filter((item) => {
      const matchesSearch =
        item.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesFilter =
        activeFilter === "all" || item.type === activeFilter;

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      const dateA = new Date(a.date + "T00:00:00").getTime();
      const dateB = new Date(b.date + "T00:00:00").getTime();

      return sortOrder === "latest"
        ? dateB - dateA
        : dateA - dateB;
    });

  const filters: { label: string; value: TransactionFilter }[] = [
    { label: "All", value: "all" },
    { label: "Expenses", value: "expense" },
    { label: "Income", value: "income" },
  ];

  return (
    <div className="flex min-h-screen bg-background">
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
              className="bg-white border border-border rounded-2xl p-5"
            >
              <p className="text-xs text-[#717970]">{item.label}</p>

              <h2 className="text-2xl font-semibold text-text mt-2">
                ${item.amount.toFixed(2)}
              </h2>

              <p className="text-xs text-[#717970] mt-1">{item.note}</p>
            </div>
          ))}
        </div>

        {/* Transactions list */}
        <div className="bg-white border border-border rounded-2xl mt-5 p-5">
          <h2 className="text-base font-semibold text-text mb-5">
            Recent transactions
          </h2>

          {/* Search and filters */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
            {/* Search bar */}
            <div className="relative flex-1 max-w-md">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#717970]"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search merchant or category..."
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-border rounded-xl outline-none focus:border-[#006A61] focus:ring-1 focus:ring-[#006A61]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Transaction type filters */}
              <div className="flex items-center gap-1 bg-[#F7FAF8] p-1 rounded-xl">
                {filters.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => setActiveFilter(filter.value)}
                    className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                      activeFilter === filter.value
                        ? "bg-[#003B1B] text-white"
                        : "text-[#404941] hover:bg-white"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              {/* Sort dropdown */}
              <select
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value as SortOrder)
                }
                className="px-3 py-2.5 text-sm border border-border rounded-xl bg-white text-text outline-none focus:border-[#006A61]"
              >
                <option value="latest">Latest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </div>
          </div>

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
          ) : filteredTransactions.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-text">
                No matching transactions found.
              </p>
              <p className="text-xs text-[#717970] mt-2">
                Try changing your search or filters.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[#C0C9BE] text-[#717970]">
                    <th className="py-3 pr-4 font-medium">
                      Merchant / Source
                    </th>
                    <th className="py-3 pr-4 font-medium">Category</th>
                    <th className="py-3 pr-4 font-medium">Date</th>
                    <th className="py-3 pr-4 font-medium">Type</th>
                    <th className="py-3 text-right font-medium">Amount</th>
                    <th className="py-3 pl-4 text-right font-medium">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="text-text">
                  {filteredTransactions.map((item) => (
                    <tr key={item.id} className="border-b border-[#E5EAE5]">
                      <td className="py-4 pr-4 font-medium">
                        {item.merchant}
                      </td>

                      <td className="py-4 pr-4">{item.category}</td>

                      <td className="py-4 pr-4">
                        {new Date(
                          item.date + "T00:00:00"
                        ).toLocaleDateString()}
                      </td>

                      <td className="py-4 pr-4 capitalize">
                        {item.type}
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
