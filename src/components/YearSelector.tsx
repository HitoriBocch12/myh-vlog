import React from "react";

interface YearSelectorProps {
  currentYear: number;
  onYearChange: (year: number) => void;
}

export const YearSelector: React.FC<YearSelectorProps> = ({
  currentYear,
  onYearChange,
}) => {
  return (
    <div className="flex items-center gap-4 mb-3 select-none" id="year-selector">
      {/* Left Arrow: Sleek flat triangle. Gray when normal, hover pink/active */}
      <button
        onClick={() => onYearChange(currentYear - 1)}
        disabled={currentYear === 2021}
        className="text-gray-300 hover:text-[#FB7299] disabled:hover:text-gray-200 disabled:opacity-20 disabled:cursor-not-allowed active:scale-90 transition-all cursor-pointer text-4xl md:text-5xl font-display leading-none focus:outline-none"
        aria-label="Previous Year"
        id="btn-prev-year"
      >
        ◀
      </button>

      {/* Year Display: Giant bold minimalist modern number */}
      <h2 className="text-6xl sm:text-7xl md:text-8xl font-display font-bold tracking-tighter text-black leading-none">
        {currentYear}
      </h2>

      {/* Right Arrow: Sleek pink solid triangle to resemble Casey's signature arrow */}
      <button
        onClick={() => onYearChange(currentYear + 1)}
        disabled={currentYear === 2026}
        className="text-[#FB7299] hover:text-[#E85B81] disabled:hover:text-gray-200 disabled:opacity-20 disabled:cursor-not-allowed active:scale-90 transition-all cursor-pointer text-4xl md:text-5xl font-display leading-none focus:outline-none"
        aria-label="Next Year"
        id="btn-next-year"
      >
        ▶
      </button>
    </div>
  );
};
