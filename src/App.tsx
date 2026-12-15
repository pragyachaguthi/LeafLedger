
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import LandingPage from './Pages/LandingPage'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import Transactions from './Pages/Transactions'
import BudgetPlanner from './Pages/BudgetPlanner'
import Cashflow from './Pages/Cashflow'
 import RecurringBills from './Pages/RecurringBills'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
         <Route path="/login" element={<Login />} /> 
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/budget-planner" element={<BudgetPlanner />} />
        <Route path="/cashflow" element={<Cashflow />} />
        <Route path="/recurring-bills" element={<RecurringBills />} /> 
      </Routes>
    </BrowserRouter>
  )
}

export default App
