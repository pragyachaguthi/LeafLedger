import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Sidebar from "../components/sidebar";

import DashboardHeader from "../components/DashboardHeader";
import { Plus, Trash2, Wallet, X } from "lucide-react";

import {
  addBudget,
  deleteBudget,
  updateBudget,
  listenToBudgets,
  listenToTransactions,
  addCustomCategory,
  listenToCustomCategories,
} from "../services/firestore";

import type {
  BudgetWithId,
  TransactionWithId,
  CustomCategoryWithId,
} from "../services/firestore";

const categories = [
  "Housing & Utilities",
  "Groceries",
  "Dining & Coffee",
  "Transport & Fuel",
  "Shopping & Home",
  "Health & Wellness",
  "Subscriptions",
  "Travel & Weekend",
];

const formatCurrency = (amount: number) =>
  `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function BudgetPlanner() {
  const [selectedMonth, setSelectedMonth] = useState(new Date(2026, 11, 1));

  const [budgets, setBudgets] = useState<BudgetWithId[]>([]);
  const [transactions, setTransactions] = useState<TransactionWithId[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const monthKey = [
    selectedMonth.getFullYear(),
    String(selectedMonth.getMonth() + 1).padStart(2, "0"),
  ].join("-");

  const monthName = selectedMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const [customCategories, setCustomCategories] = useState<
    CustomCategoryWithId[]
  >([]);

  const [showCustomCategoryInput, setShowCustomCategoryInput] = useState(false);

  const [customCategoryName, setCustomCategoryName] = useState("");
  const [savingCategory, setSavingCategory] = useState(false);

  // Listen to budgets and transactions
  useEffect(() => {
    setLoading(true);
    setError("");

    let unsubscribeBudgets: (() => void) | undefined;
    let unsubscribeTransactions: (() => void) | undefined;

    try {
      unsubscribeBudgets = listenToBudgets(
        monthKey,
        (data) => {
          setBudgets(data);
          setLoading(false);
        },
        (err) => {
          console.error("Budget loading error:", err);
          setError("Could not load budgets.");
          setLoading(false);
        },
      );

      unsubscribeTransactions = listenToTransactions(
        (data) => {
          setTransactions(data);
        },
        (err) => {
          console.error("Transaction loading error:", err);
          setError("Could not load transactions.");
          setLoading(false);
        },
      );
    } catch (err) {
      console.error("Could not start listeners:", err);
      setError("Please log in to view your budgets.");
      setLoading(false);
    }

    return () => {
      unsubscribeBudgets?.();
      unsubscribeTransactions?.();
    };
  }, [monthKey]);

  // Only use transactions from the selected month
  const monthlyTransactions = transactions.filter((item) => {
    const transactionDate = new Date(item.date + "T00:00:00");

    return (
      transactionDate.getMonth() === selectedMonth.getMonth() &&
      transactionDate.getFullYear() === selectedMonth.getFullYear()
    );
  });

  const monthlyIncome = monthlyTransactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const totalAllocated = budgets.reduce(
    (total, budget) => total + budget.limit,
    0,
  );

  const unallocated = monthlyIncome - totalAllocated;

  const allocationPercentage =
    monthlyIncome > 0
      ? Math.min((totalAllocated / monthlyIncome) * 100, 100)
      : 0;

  //handle custom category
  
const handleAddCustomCategory = async () => {
  setFormError("");

  const trimmedName = customCategoryName.trim();

  if (!trimmedName) {
    setFormError("Please enter a category name.");
    return;
  }

  const allCategories = [
    ...categories,
    ...customCategories.map((item) => item.name),
  ];

  const alreadyExists = allCategories.some(
    (item) => item.toLowerCase() === trimmedName.toLowerCase()
  );

  if (alreadyExists) {
    setFormError("This category already exists.");
    return;
  }

  setSavingCategory(true);

  try {
    const newCategoryId = await addCustomCategory(trimmedName);

    // Immediately update local categories
    setCustomCategories((previous) => [
      ...previous,
      {
        id: newCategoryId,
        name: trimmedName,
      },
    ]);

    setCategory(trimmedName);
    setCustomCategoryName("");
    setShowCustomCategoryInput(false);
    setFormError("");
  } catch (err) {
    console.error("Could not add custom category:", err);

    setFormError(
      err instanceof Error ? err.message : "Could not save category."
    );
  } finally {
    setSavingCategory(false);
  }
};


  // Add a new category budget
  const handleAddBudget = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    const numericAmount = Number(amount);

    if (!category) {
      setFormError("Please select a category.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setFormError("Enter a valid budget amount.");
      return;
    }

    const alreadyExists = budgets.some(
      (budget) => budget.category === category,
    );

    if (alreadyExists) {
      setFormError("This category already has a budget for this month.");
      return;
    }

    setSaving(true);

    try {
      await addBudget({
        month: monthKey,
        category,
        limit: numericAmount,
      });

      setCategory("");
      setAmount("");
      setShowModal(false);
    } catch (err) {
      console.error("Could not add budget:", err);
      setFormError("Could not save budget. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // Increase a category budget by $50
  const handleAdjustBudget = async (budget: BudgetWithId) => {
    try {
      await updateBudget(budget.id, budget.limit + 50);
    } catch (err) {
      console.error("Could not adjust budget:", err);
      alert("Could not update budget.");
    }
  };

  // Delete a category budget
  const handleDeleteBudget = async (budgetId: string) => {
    if (!window.confirm("Are you sure you want to delete this budget?")) {
      return;
    }

    try {
      await deleteBudget(budgetId);
    } catch (err) {
      console.error("Could not delete budget:", err);
      alert("Could not delete budget.");
    }
  };

  // Export selected month's budgets
  const handleExport = () => {
    const rows = [
      ["Category", "Budget", "Spent", "Remaining"],
      ...budgets.map((budget) => {
        const spent = monthlyTransactions
          .filter(
            (item) =>
              item.type === "expense" && item.category === budget.category,
          )
          .reduce((total, item) => total + item.amount, 0);

        return [
          budget.category,
          budget.limit.toFixed(2),
          spent.toFixed(2),
          (budget.limit - spent).toFixed(2),
        ];
      }),
    ];

    const csv = rows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `budget-${monthKey}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  //real-time category listener
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    try {
      unsubscribe = listenToCustomCategories(
        (data) => {
          setCustomCategories(data);
        },
        (err) => {
          console.error("Category loading error:", err);
          setError("Could not load custom categories.");
        },
      );
    } catch (err) {
      console.error("Could not start category listener:", err);
      setError("Please log in to load categories.");
    }

    return () => {
      unsubscribe?.();
    };
  }, []);

  return (
    <div className="flex min-h-screen bg-[#F7FAF8]">
      <Sidebar />

      <main className="flex-1 min-w-0 p-6 lg:p-8">
        <DashboardHeader
          title="Budget category planner"
          subtitle="Monthly income allocation"
          selectedMonth={selectedMonth}
          onMonthChange={setSelectedMonth}
          onExport={handleExport}
        />

        {/* Monthly allocation summary */}
        <div className="bg-white border border-[#C0C9BE] rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-[#181C1C]">
                Monthly allocation
              </h2>
              <p className="text-xs text-[#717970] mt-1">
                See how your income is distributed across your budgets.
              </p>
            </div>

            <button
              onClick={() => {
                setFormError("");
                setShowModal(true);
              }}
              className="flex items-center gap-2 bg-[#003B1B] hover:bg-[#006A61] text-white text-sm font-medium rounded-lg px-4 py-2.5 transition-colors"
            >
              <Plus size={16} />
              Add budget
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="bg-[#F1F4F2] rounded-xl p-4">
              <p className="text-xs text-[#717970]">Expected monthly income</p>
              <p className="text-xl font-semibold text-[#181C1C] mt-2">
                {formatCurrency(monthlyIncome)}
              </p>
            </div>

            <div className="bg-[#F1F4F2] rounded-xl p-4">
              <p className="text-xs text-[#717970]">Allocated to categories</p>
              <p className="text-xl font-semibold text-[#181C1C] mt-2">
                {formatCurrency(totalAllocated)}
              </p>
            </div>

            <div className="bg-[#F1F4F2] rounded-xl p-4">
              <p className="text-xs text-[#717970]">Unallocated for savings</p>
              <p
                className={`text-xl font-semibold mt-2 ${
                  unallocated < 0 ? "text-red-600" : "text-[#006A61]"
                }`}
              >
                {formatCurrency(unallocated)}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex justify-between text-xs mb-2">
              <span className="text-[#404941] font-medium">
                Income allocation
              </span>
              <span className="text-[#717970]">
                {allocationPercentage.toFixed(0)}% allocated
              </span>
            </div>

            <div className="h-2.5 bg-[#E8ECE8] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#006A61] rounded-full transition-all"
                style={{ width: `${allocationPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Budget categories */}
        <div className="mt-7">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-[#181C1C]">
                Budget categories
              </h2>
              <p className="text-xs text-[#717970] mt-1">
                Your spending envelopes for {monthName}.
              </p>
            </div>

            <span className="text-xs text-[#717970]">
              {budgets.length} categories
            </span>
          </div>

          {loading ? (
            <p className="text-sm text-[#717970] text-center py-12">
              Loading budgets...
            </p>
          ) : error ? (
            <p className="text-sm text-red-600 text-center py-12">{error}</p>
          ) : budgets.length === 0 ? (
            <div className="bg-white border border-[#C0C9BE] rounded-2xl min-h-72 flex flex-col items-center justify-center text-center p-6">
              <div className="bg-[#E8F3EF] rounded-full p-3 mb-4">
                <Wallet size={22} className="text-[#006A61]" />
              </div>

              <h3 className="text-base font-semibold text-[#181C1C]">
                No budget categories yet
              </h3>

              <p className="text-xs text-[#717970] mt-2 max-w-sm">
                Create monthly spending envelopes like Groceries, Housing, or
                Dining to track how much you plan to spend.
              </p>

              <button
                onClick={() => {
                  setFormError("");
                  setShowModal(true);
                }}
                className="bg-[#003B1B] hover:bg-[#006A61] text-white text-xs font-medium rounded-lg px-5 py-2.5 mt-5 transition-colors"
              >
                Create first budget
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {budgets.map((budget) => {
                const spent = monthlyTransactions
                  .filter(
                    (item) =>
                      item.type === "expense" &&
                      item.category === budget.category,
                  )
                  .reduce((total, item) => total + item.amount, 0);

                const remaining = budget.limit - spent;

                const percentage =
                  budget.limit > 0
                    ? Math.min((spent / budget.limit) * 100, 100)
                    : 0;

                const categoryTransactions = monthlyTransactions
                  .filter(
                    (item) =>
                      item.type === "expense" &&
                      item.category === budget.category,
                  )
                  .slice(0, 3);

                return (
                  <div
                    key={budget.id}
                    className="bg-white border border-[#C0C9BE] rounded-2xl p-5"
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <h3 className="text-sm font-semibold text-[#181C1C]">
                          {budget.category}
                        </h3>

                        <p className="text-xs text-[#717970] mt-1">
                          {formatCurrency(spent)} spent of{" "}
                          {formatCurrency(budget.limit)}
                        </p>
                      </div>

                      <button
                        onClick={() => handleDeleteBudget(budget.id)}
                        aria-label={`Delete ${budget.category} budget`}
                        className="text-[#717970] hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                    <div className="flex justify-between text-xs mt-5 mb-2">
                      <span className="text-[#717970]">
                        {percentage.toFixed(0)}% used
                      </span>

                      <span
                        className={`font-medium ${
                          remaining < 0 ? "text-red-600" : "text-[#006A61]"
                        }`}
                      >
                        {remaining < 0
                          ? `${formatCurrency(Math.abs(remaining))} over budget`
                          : `${formatCurrency(remaining)} remaining`}
                      </span>
                    </div>

                    <div className="h-2.5 bg-[#E8ECE8] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          percentage >= 100 ? "bg-red-500" : "bg-[#006A61]"
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E8ECE8]">
                      <p className="text-xs font-medium text-[#404941] mb-3">
                        Recent spending
                      </p>

                      {categoryTransactions.length === 0 ? (
                        <p className="text-xs text-[#717970]">
                          No expenses in this category yet.
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {categoryTransactions.map((item) => (
                            <div
                              key={item.id}
                              className="flex justify-between text-xs"
                            >
                              <span className="text-[#717970]">
                                {item.merchant}
                              </span>
                              <span className="font-medium text-[#181C1C]">
                                {formatCurrency(item.amount)}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleAdjustBudget(budget)}
                      className="mt-4 text-xs font-medium text-[#006A61] hover:text-[#003B1B] transition-colors"
                    >
                      + Adjust budget by $50
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Add budget modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-[#181C1C]">
                Add budget category
              </h2>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-[#717970] hover:text-[#181C1C]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddBudget} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#404941] mb-2">
                  Category
                </label>

                <select
                  value={category}
                  onChange={(e) => {
                    const value = e.target.value;

                    if (value === "__add_custom__") {
                      setShowCustomCategoryInput(true);
                      setCategory("");
                      setFormError("");
                    } else {
                      setCategory(value);
                      setShowCustomCategoryInput(false);
                    }
                  }}
                  className="w-full border border-[#C0C9BE] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#006A61]"
                >
                  <option value="">Select a category</option>

                  {[...categories, ...customCategories.map((item) => item.name)]
                    .filter(
                      (item, index, array) =>
                        array.findIndex(
                          (value) => value.toLowerCase() === item.toLowerCase(),
                        ) === index,
                    )
                    .filter(
                      (item) =>
                        !budgets.some((budget) => budget.category === item),
                    )
                    .map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}

                  <option value="__add_custom__">+ Add custom category</option>
                </select>

                {showCustomCategoryInput && (
                  <div className="mt-3 space-y-2">
                    <input
                      type="text"
                      value={customCategoryName}
                      onChange={(e) => setCustomCategoryName(e.target.value)}
                      placeholder="Enter custom category name"
                      className="w-full border border-[#C0C9BE] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#006A61]"
                    />

                    <button
                      type="button"
                      onClick={handleAddCustomCategory}
                      disabled={savingCategory}
                      className="w-full bg-[#006A61] hover:bg-[#003B1B] disabled:opacity-50 text-white rounded-lg py-2.5 text-sm font-medium transition-colors"
                    >
                      {savingCategory ? "Saving..." : "Save category"}
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#404941] mb-2">
                  Monthly budget amount (USD)
                </label>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 500"
                  className="w-full border border-[#C0C9BE] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#006A61]"
                />
              </div>

              {formError && <p className="text-xs text-red-600">{formError}</p>}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="border border-[#C0C9BE] rounded-lg px-4 py-2.5 text-sm text-[#404941] hover:bg-[#F1F4F2]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="bg-[#003B1B] hover:bg-[#006A61] disabled:opacity-50 text-white rounded-lg px-4 py-2.5 text-sm font-medium"
                >
                  {saving ? "Saving..." : "Save budget"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
