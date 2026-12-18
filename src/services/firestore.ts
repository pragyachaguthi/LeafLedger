
import {
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  query,
  orderBy,
  onSnapshot,
  deleteDoc,
  doc,
  where,
  updateDoc,
} from "firebase/firestore";

import { db, auth } from "./firebase";



export interface Transaction {
  type: "income" | "expense";
  amount: number;
  merchant: string;
  category: string;
  date: string;
}

export type TransactionWithId = Transaction & { id: string };



export interface Budget {
  month: string;
  category: string;
  limit: number;
}

export type BudgetWithId = Budget & { id: string };


export interface CustomCategory {
  name: string;
}

export type CustomCategoryWithId = CustomCategory & {
  id: string;
};



// Add transaction
export const addTransaction = async (
  transaction: Transaction
): Promise<string> => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please log in first.");
  }

  const transactionsRef = collection(
    db,
    "users",
    user.uid,
    "transactions"
  );

  const docRef = await addDoc(transactionsRef, {
    ...transaction,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
};

// Get transactions
export const getTransactions = async (): Promise<TransactionWithId[]> => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please log in first.");
  }

  const transactionsRef = collection(
    db,
    "users",
    user.uid,
    "transactions"
  );

  const q = query(transactionsRef, orderBy("date", "desc"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  })) as TransactionWithId[];
};

// Listen for real-time transaction updates
export const listenToTransactions = (
  callback: (transactions: TransactionWithId[]) => void,
  onError?: (error: Error) => void
) => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please log in first.");
  }

  const transactionsRef = collection(
    db,
    "users",
    user.uid,
    "transactions"
  );

  const q = query(transactionsRef, orderBy("date", "desc"));

  return onSnapshot(
    q,
    (snapshot) => {
      const transactions = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      })) as TransactionWithId[];

      callback(transactions);
    },
    onError
  );
};

// Delete transaction
export const deleteTransaction = async (transactionId: string) => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please log in first.");
  }

  const transactionRef = doc(
    db,
    "users",
    user.uid,
    "transactions",
    transactionId
  );

  await deleteDoc(transactionRef);
};



// Add a category budget
export const addBudget = async (
  budget: Budget
): Promise<string> => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please log in first.");
  }

  if (budget.limit <= 0) {
    throw new Error("Budget limit must be greater than zero.");
  }

  const budgetsRef = collection(
    db,
    "users",
    user.uid,
    "budgets"
  );

  const docRef = await addDoc(budgetsRef, {
    ...budget,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
};

// Get budgets for a selected month
export const getBudgets = async (
  month: string
): Promise<BudgetWithId[]> => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please log in first.");
  }

  const budgetsRef = collection(
    db,
    "users",
    user.uid,
    "budgets"
  );

  const q = query(
    budgetsRef,
    where("month", "==", month)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  })) as BudgetWithId[];
};

// Listen for real-time budget updates
export const listenToBudgets = (
  month: string,
  callback: (budgets: BudgetWithId[]) => void,
  onError?: (error: Error) => void
) => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please log in first.");
  }

  const budgetsRef = collection(
    db,
    "users",
    user.uid,
    "budgets"
  );

  const q = query(
    budgetsRef,
    where("month", "==", month)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const budgets = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      })) as BudgetWithId[];

      callback(budgets);
    },
    onError
  );
};

// Delete a budget
export const deleteBudget = async (budgetId: string) => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please log in first.");
  }

  const budgetRef = doc(
    db,
    "users",
    user.uid,
    "budgets",
    budgetId
  );

  await deleteDoc(budgetRef);
};

// Update an existing budget
export const updateBudget = async (
  budgetId: string,
  newLimit: number
) => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please log in first.");
  }

  if (newLimit <= 0) {
    throw new Error("Budget limit must be greater than zero.");
  }

  const budgetRef = doc(
    db,
    "users",
    user.uid,
    "budgets",
    budgetId
  );

  await updateDoc(budgetRef, {
    limit: newLimit,
  });
};


// Add a custom category
export const addCustomCategory = async (
  name: string
): Promise<string> => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please log in first.");
  }

  const trimmedName = name.trim();

  if (!trimmedName) {
    throw new Error("Category name cannot be empty.");
  }

  const categoriesRef = collection(
    db,
    "users",
    user.uid,
    "categories"
  );

  // Check for an existing category (case-insensitive)
  const snapshot = await getDocs(categoriesRef);

  const alreadyExists = snapshot.docs.some(
    (document) =>
      document.data().name?.toLowerCase() ===
      trimmedName.toLowerCase()
  );

  if (alreadyExists) {
    throw new Error("This category already exists.");
  }

  const docRef = await addDoc(categoriesRef, {
    name: trimmedName,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
};

// Listen for custom category updates
export const listenToCustomCategories = (
  callback: (categories: CustomCategoryWithId[]) => void,
  onError?: (error: Error) => void
) => {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please log in first.");
  }

  const categoriesRef = collection(
    db,
    "users",
    user.uid,
    "categories"
  );

  return onSnapshot(
    categoriesRef,
    (snapshot) => {
      const categories = snapshot.docs
        .map((document) => ({
          id: document.id,
          ...document.data(),
        })) as CustomCategoryWithId[];

      categories.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      callback(categories);
    },
    onError
  );
};


