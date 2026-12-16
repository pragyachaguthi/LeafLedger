
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Download } from 'lucide-react'
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";



interface DashboardHeaderProps {
  title: string
  subtitle: string
}

export default function DashboardHeader({
  title,
  subtitle
}: DashboardHeaderProps) {

  const [currentDate, setCurrentDate] = useState(
    new Date(2026, 11, 1)
  )

  const handleLogout = async () => {
    await signOut(auth);
  };

  const previousMonth = () => {
    setCurrentDate(new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() - 1,
      1
    ))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      1
    ))
  }

  const monthName = currentDate.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric'
  })

  return (
    <div className="flex items-center justify-between mb-6">

      {/* Page title */}
      <div>
        <h1 className="text-2xl font-semibold text-[#181C1C]">
          {title}
        </h1>

        <p className="text-sm text-[#717970] mt-1">
          {subtitle}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">

        {/* Month selector */}
        <div className="flex items-center gap-2 bg-white border border-[#C0C9BE] rounded-lg px-3 py-2">

          <button onClick={previousMonth}>
            <ChevronLeft size={17} />
          </button>

          <span className="text-sm font-medium min-w-16 text-center">
            {monthName}
          </span>

          <button onClick={nextMonth}>
            <ChevronRight size={17} />
          </button>

        </div>

        {/* Export button */}
        <button className="flex items-center gap-2 border border-[#C0C9BE] bg-white rounded-lg px-3 py-2 text-sm hover:bg-[#F1F4F2] transition-colors">
          <Download size={16} />
          Export CSV
        </button>

        <button onClick={handleLogout}>
          Test Logout
        </button>

      </div>

    </div>
  )
}
