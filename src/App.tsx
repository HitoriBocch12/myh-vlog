import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { YearSelector } from "./components/YearSelector";
import { CalendarMonth } from "./components/CalendarMonth";
import { VideoDetailModal } from "./components/VideoDetailModal";
import { AdminPanelModal } from "./components/AdminPanelModal";
import { Video } from "./types";
import { INITIAL_VIDEOS } from "./data";
import { Sparkles, Heart, Lock } from "lucide-react";

// Chronological months layout matching Casey's chronological scrolling index style
const MONTHS_CONFIG = [
  { month: 0, name: "JAN" },
  { month: 1, name: "FEB" },
  { month: 2, name: "MAR" },
  { month: 3, name: "APR" },
  { month: 4, name: "MAY" },
  { month: 5, name: "JUN" },
  { month: 6, name: "JUL" },
  { month: 7, name: "AUG" },
  { month: 8, name: "SEP" },
  { month: 9, name: "OCT" },
  { month: 10, name: "NOV" },
  { month: 11, name: "DEC" },
];

export default function App() {
  // 1. Core videos list (Dynamically synchronized with full-stack server backend)
  const [videos, setVideos] = useState<Video[]>(INITIAL_VIDEOS);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Fetch the latest list of videos from our server, with automatic static fallback
  const fetchVideos = () => {
    fetch("/api/videos")
      .then((res) => {
        if (!res.ok) throw new Error("API load failed");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setVideos(data);
        }
      })
      .catch((err) => {
        console.warn("Could not load dynamic videos, falling back to static INITIAL_VIDEOS:", err);
      });
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  // 2. Navigation & Filtering states
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [searchValue, setSearchValue] = useState("");

  // 3. Modals state
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedDayVideos, setSelectedDayVideos] = useState<Video[]>([]);

  // Handle year transitions (left/right arrows)
  const handleYearChange = (year: number) => {
    // Standard bounds based on the actual video year limits in database (2021 to 2026)
    if (year >= 2021 && year <= 2026) {
      setCurrentYear(year);
    }
  };

  // Handle clicking on a calendar day that contains video(s)
  const handleDayClick = (date: string, dayVideos: Video[]) => {
    setSelectedDate(date);
    setSelectedDayVideos(dayVideos);
    setIsDetailOpen(true);
  };

  // Filter videos based on active search
  const filteredVideos = videos.filter((v) => {
    if (!searchValue.trim()) return true;
    const query = searchValue.toLowerCase();
    return (
      v.title.toLowerCase().includes(query) ||
      (v.description && v.description.toLowerCase().includes(query)) ||
      v.date.includes(query)
    );
  });

  // Filter to keep only the videos of the selected year
  const yearVideos = filteredVideos.filter((v) => {
    return new Date(v.date).getFullYear() === currentYear;
  });

  const isSearching = searchValue.trim().length > 0;

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-pink-100 selection:text-[#FB7299]" id="archive-app">
      {/* Container holding the single-screen layout with desktop precision and fluid padding */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        {/* Header Block with Search */}
        <Header
          searchValue={searchValue}
          onSearchChange={setSearchValue}
        />

        {/* ----------------- SEARCH RESULTS BLOCK ----------------- */}
        {isSearching && (
          <div className="mb-14 bg-gray-50 border border-gray-200 rounded-lg p-6 shadow-xs animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-gray-200">
              <h3 className="text-base font-bold text-black flex items-center gap-2 uppercase tracking-wider font-mono">
                <Sparkles size={16} className="text-[#FB7299]" />
                <span>Search Results (Found {filteredVideos.length} vlogs)</span>
              </h3>
              <button
                onClick={() => setSearchValue("")}
                className="text-xs font-bold text-[#FB7299] hover:underline cursor-pointer"
              >
                Return to full calendar
              </button>
            </div>

            {filteredVideos.length === 0 ? (
              <div className="text-center py-12 text-gray-400 text-sm font-sans">
                No archived vlogs found matching "{searchValue}".
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {filteredVideos.map((video) => (
                  <div
                    key={video.id}
                    onClick={() => handleDayClick(video.date, [video])}
                    className="group bg-white border border-gray-200 rounded p-3 flex gap-3.5 hover:border-[#FB7299] hover:shadow-sm transition-all duration-300 cursor-pointer"
                  >
                    <div className="shrink-0 w-24 aspect-video rounded overflow-hidden bg-gray-100 border border-gray-200/50">
                      <img
                        src={video.coverUrl}
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex flex-col justify-between min-w-0">
                      <div>
                        <h4 className="text-[10px] font-bold text-gray-400 font-mono tracking-wider">
                          {video.date}
                        </h4>
                        <p className="text-xs font-bold text-black line-clamp-2 mt-1 leading-snug group-hover:text-[#FB7299] transition-colors">
                          {video.title}
                        </p>
                      </div>
                      <span className="text-[10px] font-bold text-[#FB7299] inline-flex items-center gap-0.5 mt-1.5 uppercase tracking-wider font-mono">
                        Details ↗
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ----------------- CORE CALENDAR ARCHIVE ----------------- */}
        <div className={`max-w-4xl mx-auto transition-opacity duration-300 ${isSearching ? "opacity-30" : "opacity-100"}`}>
          {/* Navigation controls (Minimalist Year Selection only) */}
          <YearSelector
            currentYear={currentYear}
            onYearChange={handleYearChange}
          />

          {/* Elegant horizontal divider line right below the year indicator, matching the reference image */}
          <div className="border-b border-gray-200 w-full mb-6" />

          {/* Month vertical streams in chronological order (JAN to DEC) with tight spacing */}
          <div className="space-y-6">
            {MONTHS_CONFIG.map((m) => (
              <CalendarMonth
                key={m.name}
                year={currentYear}
                month={m.month}
                name={m.name}
                videos={yearVideos}
                onDayClick={handleDayClick}
              />
            ))}
          </div>
        </div>

        {/* ----------------- SETTINGS & BACKUP FOOTER ----------------- */}
        <footer className="mt-24 border-t border-gray-200 pt-12 pb-6 text-center" id="archive-footer">
          <div className="max-w-2xl mx-auto space-y-4">
            {/* Author Attribution */}
            <div className="space-y-1.5 font-sans">
              <p className="text-xs text-gray-400 tracking-wider font-mono uppercase font-semibold">
                Think Different | FOR MYH'S VLOG ARCHIVE
              </p>
              <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase flex items-center justify-center gap-1.5 flex-wrap">
                <span>Bilibili Channel UID: 400228288 • Built June 2026</span>
                <span className="text-gray-300">•</span>
                <button 
                  onClick={() => setIsAdminOpen(true)}
                  className="inline-flex items-center gap-1 hover:text-[#FB7299] text-gray-400 transition-colors font-bold uppercase tracking-wider cursor-pointer hover:underline"
                >
                  <Lock size={11} />
                  <span>管理入口 (Admin Portal)</span>
                </button>
              </p>
            </div>
          </div>
        </footer>

        {/* ----------------- SYSTEM MODALS ----------------- */}
        
        {/* 1. Detail Screen Modal */}
        <VideoDetailModal
          isOpen={isDetailOpen}
          onClose={() => setIsDetailOpen(false)}
          date={selectedDate}
          videos={selectedDayVideos}
        />

        {/* 2. Admin Panel Modal */}
        <AdminPanelModal
          isOpen={isAdminOpen}
          onClose={() => setIsAdminOpen(false)}
          onVideoAdded={fetchVideos}
        />

      </div>
    </div>
  );
}
