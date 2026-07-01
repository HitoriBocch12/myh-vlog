import React from "react";
import { Search } from "lucide-react";

interface HeaderProps {
  onSearchChange: (search: string) => void;
  searchValue: string;
}

export const Header: React.FC<HeaderProps> = ({
  onSearchChange,
  searchValue,
}) => {
  return (
    <header className="mb-14 select-none" id="archive-header">
      {/* Brand Title: Swiss-style bold, heavy black display */}
      <h1 
        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black tracking-tighter text-black leading-none mb-6"
        id="archive-title"
      >
        Myh's Archive
      </h1>

      {/* Narrative Description: Simple, double-spaced typography */}
      <div className="text-gray-800 text-sm sm:text-base md:text-lg leading-relaxed max-w-none font-sans mb-8 space-y-4">
        <p>
          On March 9, 2025, Myh started a Bilibili vlog and creative video journey, capturing moments of life, technology, adventure, and focus.
          To provide a chronological way to explore and experience all vlogs, this archive presents every video pinned directly to the day it was published. 
          If you want to watch the videos or support Myh, <mark className="bg-yellow-200 text-black px-1.5 py-0.5 rounded-sm font-semibold selection:bg-yellow-300">simply click on any thumbnail</mark> to open the official video link on Bilibili.
        </p>
        <p className="text-xs text-gray-500 font-medium">
          * Inspired by the legendary Casey Neistat daily vlog calendar index.
        </p>
      </div>

      {/* Control & Search Bar: High-contrast minimalist design */}
      <div className="flex flex-col sm:flex-row items-center gap-4 py-4 border-t border-b border-gray-200">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search titles, descriptions, or dates..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm font-sans focus:outline-none focus:border-[#FB7299] focus:ring-1 focus:ring-[#FB7299] transition-all"
            id="search-input"
          />
        </div>
        
        {searchValue && (
          <button
            onClick={() => onSearchChange("")}
            className="text-xs font-bold text-[#FB7299] hover:text-[#E85B81] transition-colors cursor-pointer"
          >
            CLEAR SEARCH
          </button>
        )}

        <div className="ml-auto text-xs font-mono text-gray-400 uppercase tracking-widest hidden md:block">
          FILTERS & ARCHIVES
        </div>
      </div>
    </header>
  );
};
