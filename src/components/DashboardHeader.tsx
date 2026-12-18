
import { useState } from "react";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";

interface DashboardHeaderProps {
  title: string;
  subtitle: string;
  selectedMonth?: Date;
  onMonthChange?: (date: Date) => void;
  onExport?: () => void;
}

export default function DashboardHeader({
  title,
  subtitle,
  selectedMonth,
  onMonthChange,
  onExport,
}: DashboardHeaderProps) {
  const [internalDate, setInternalDate] = useState(
    new Date(2026, 11, 1)
  );

  const currentDate = selectedMonth ?? internalDate;

  const changeMonth = (amount: number) => {
    const nextDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + amount,
      1
    );

    if (onMonthChange) {
      onMonthChange(nextDate);
    } else {
      setInternalDate(nextDate);
    }
  };

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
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
          <button
            type="button"
            onClick={() => changeMonth(-1)}
            aria-label="Previous month"
          >
            <ChevronLeft size={17} />
          </button>

          <span className="text-sm font-medium min-w-16 text-center">
            {monthName}
          </span>

          <button
            type="button"
            onClick={() => changeMonth(1)}
            aria-label="Next month"
          >
            <ChevronRight size={17} />
          </button>
        </div>

        {/* Export button */}
        <button
          type="button"
          onClick={onExport}
          className="flex items-center gap-2 border border-[#C0C9BE] bg-white rounded-lg px-3 py-2 text-sm hover:bg-[#F1F4F2] transition-colors"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>
    </div>
  );
}
