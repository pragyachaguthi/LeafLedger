import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./Routes/ProtectedRoutes";
import PublicRoute from "./Routes/PublicRoutes";

import Login from "./Pages/Login";

import Dashboard from "./Pages/Dashboard";
import Transactions from "./Pages/Transactions";
import BudgetPlanner from "./Pages/BudgetPlanner";
import Cashflow from "./Pages/Cashflow";
import RecurringBills from "./Pages/RecurringBills";
import LandingPage from "./Pages/LandingPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<LandingPage />} />
        </Route>

        {/* PROTECTED ROUTES */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/budget-planner" element={<BudgetPlanner />} />
          <Route path="/cashflow" element={<Cashflow />} />
          <Route path="/recurring-bills" element={<RecurringBills />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
