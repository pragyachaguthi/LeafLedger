
import { useState } from "react";
import Background from "../assets/Background.png";
import { NavLink } from "react-router-dom";
import {
  Plus,
  LayoutDashboard,
  Receipt,
  ChartNoAxesColumn,
  Wallet,
  CalendarClock,
  UserRound,
} from "lucide-react";

import AddTransactionModal from "./AddTransactionModal";

export default function Sidebar() {
  const [showModal, setShowModal] = useState(false);

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Transactions", path: "/transactions", icon: Receipt },
    {
      name: "Budget planner",
      path: "/budget-planner",
      icon: ChartNoAxesColumn,
    },
    { name: "Cashflow & savings", path: "/cashflow", icon: Wallet },
    {
      name: "Recurring bills",
      path: "/recurring-bills",
      icon: CalendarClock,
    },
  ];

  return (
    <>
      <aside className="w-60 min-h-screen bg-white border-r border-[#C0C9BE] flex flex-col p-4">

        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="bg-[#003B1B] p-2 rounded-lg">
            <img src={Background} alt="" />
          </div>

          <span className="font-semibold text-[#181C1C]">
            LeafLedger
          </span>
        </div>

        {/* Add transaction button */}
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 bg-[#003B1B] text-white rounded-lg py-2 mb-6 hover:bg-[#14532D] transition-colors"
        >
          <Plus size={17} />
          <span className="text-sm font-medium">
            Add transaction
          </span>
        </button>

        {/* Navigation */}
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "bg-[#E5EEE7] text-[#003B1B] font-semibold"
                      : "text-[#404941] hover:bg-[#F1F4F2]"
                  }`
                }
              >
                <Icon size={17} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        {/* User profile */}
        <div className="mt-auto flex items-center gap-2 pt-6">
          <div className="bg-[#DCE5DA] rounded-full p-2">
            <UserRound
              size={17}
              className="text-[#003B1B]"
            />
          </div>

          <div>
            <p className="text-sm font-medium text-[#181C1C]">
              Alex Morgan
            </p>

            <p className="text-xs text-[#717970]">
              Personal budget
            </p>
          </div>
        </div>
      </aside>

      {/* Reusable Add Transaction Modal */}
      <AddTransactionModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
}
