
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { X } from "lucide-react";

import {
  addTransaction,
  listenToCustomCategories,
} from "../services/firestore";

import type { CustomCategoryWithId } from "../services/firestore";

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const expenseCategories = [
  "Housing & Utilities",
  "Groceries",
  "Dining & Coffee",
  "Transport & Fuel",
  "Shopping & Home",
  "Health & Wellness",
  "Subscriptions",
  "Travel & Weekend",
  "Education",
  "Other",
];

const incomeCategories = [
  "Salary",
  "Freelance",
  "Business",
  "Investment",
  "Gift",
  "Other",
];

export default function AddTransactionModal({
  isOpen,
  onClose,
}: AddTransactionModalProps) {
  const [type, setType] = useState<"expense" | "income">("expense");
  const [amount, setAmount] = useState("");
  const [merchant, setMerchant] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Custom categories state
  const [customCategories, setCustomCategories] = useState<
    CustomCategoryWithId[]
  >([]);

  // Listen to Firestore custom categories
  useEffect(() => {
    if (!isOpen) return;

    let unsubscribe: (() => void) | undefined;

    try {
      unsubscribe = listenToCustomCategories(
        (data) => {
          setCustomCategories(data);
        },
        (err) => {
          console.error("Could not load custom categories:", err);
        }
      );
    } catch (err) {
      console.error("Could not start category listener:", err);
    }

    return () => {
      unsubscribe?.();
    };
  }, [isOpen]);

  // Available categories based on transaction type
  const availableCategories =
    type === "expense"
      ? [
          ...expenseCategories,
          ...customCategories.map((item) => item.name),
        ].filter(
          (item, index, array) =>
            array.findIndex(
              (value) => value.toLowerCase() === item.toLowerCase()
            ) === index
        )
      : incomeCategories;

  // Save transaction
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (Number(amount) <= 0) {
      setError("Please enter an amount greater than zero.");
      return;
    }

    if (!category) {
      setError("Please select a category.");
      return;
    }

    setSaving(true);

    try {
      await addTransaction({
        type,
        amount: Number(amount),
        merchant: merchant.trim(),
        category,
        date,
      });

      setAmount("");
      setMerchant("");
      setCategory("");
      setType("expense");
      setDate(new Date().toISOString().split("T")[0]);

      onClose();
    } catch (err) {
      console.error("Error saving transaction:", err);
      setError("Could not save transaction. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // All hooks are above this conditional return
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">

        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-[#181C1C]">
            Add transaction
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-[#717970] hover:text-[#181C1C]"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Transaction type */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setType("expense");
                setCategory("");
              }}
              className={`rounded-lg py-2.5 text-sm font-medium border ${
                type === "expense"
                  ? "bg-[#003B1B] text-white border-[#003B1B]"
                  : "bg-white text-[#404941] border-[#C0C9BE]"
              }`}
            >
              Expense
            </button>

            <button
              type="button"
              onClick={() => {
                setType("income");
                setCategory("");
              }}
              className={`rounded-lg py-2.5 text-sm font-medium border ${
                type === "income"
                  ? "bg-[#006A61] text-white border-[#006A61]"
                  : "bg-white text-[#404941] border-[#C0C9BE]"
              }`}
            >
              Income
            </button>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-[#181C1C] mb-1.5">
              Amount
            </label>

            <input
              type="number"
              min="0.01"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full border border-[#C0C9BE] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#006A61]"
            />
          </div>

          {/* Merchant */}
          <div>
            <label className="block text-sm font-medium text-[#181C1C] mb-1.5">
              Merchant or source
            </label>

            <input
              type="text"
              required
              value={merchant}
              onChange={(e) => setMerchant(e.target.value)}
              placeholder="e.g. Grocery store or Salary"
              className="w-full border border-[#C0C9BE] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#006A61]"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-[#181C1C] mb-1.5">
              Category
            </label>

            <select
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-[#C0C9BE] rounded-lg px-3 py-2.5 text-sm bg-white outline-none focus:border-[#006A61]"
            >
              <option value="">Select a category</option>

              {availableCategories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-[#181C1C] mb-1.5">
              Date
            </label>

            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-[#C0C9BE] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#006A61]"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-[#003B1B] hover:bg-[#006A61] disabled:opacity-60 text-white rounded-lg py-3 text-sm font-medium transition-colors"
          >
            {saving
              ? "Saving..."
              : type === "expense"
                ? "Log expense"
                : "Log income"}
          </button>

        </form>
      </div>
    </div>
  );
}
