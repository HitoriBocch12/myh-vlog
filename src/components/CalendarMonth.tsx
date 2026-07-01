import React from "react";
import { Video } from "../types";

interface CalendarMonthProps {
  year: number;
  month: number; // 0-11
  name: string; // e.g., 'JUN'
  videos: Video[];
  onDayClick: (date: string, videos: Video[]) => void;
}

export const CalendarMonth: React.FC<CalendarMonthProps> = ({
  year,
  month,
  name,
  videos,
  onDayClick,
}) => {
  // Get number of days in the month
  const totalDays = new Date(year, month + 1, 0).getDate();

  // Generate date entries - sequential grid of 6 columns starting from day 1 (no week-day offsets)
  // This guarantees 30-day months have exactly 5 rows (30 / 6 = 5) and 31-day months have 6 rows (31 / 6 = 5.16 -> 6 rows)
  const daysArray = [];

  for (let day = 1; day <= totalDays; day++) {
    const monthStr = (month + 1).toString().padStart(2, "0");
    const dayStr = day.toString().padStart(2, "0");
    const dateKey = `${year}-${monthStr}-${dayStr}`;
    
    // Find videos for this date
    const videosForDay = videos.filter((v) => v.date === dateKey);

    daysArray.push({
      id: `day-${day}`,
      dayNum: day,
      dateKey,
      videosForDay,
    });
  }

  return (
    <div className="mb-8" id={`month-container-${name.toLowerCase()}`}>
      {/* Month Title: Bold Helvetica display header in Bilibili Pink */}
      <div className="flex items-baseline mb-1.5">
        <h3 
          className="text-4xl md:text-5xl font-display font-black tracking-tighter text-[#FB7299] select-none"
          id={`month-header-${name}`}
        >
          {name}
        </h3>
      </div>

      {/* Calendar Grid: 6 columns, contiguous layout with absolutely NO borders, NO lines, and NO gaps */}
      <div className="grid grid-cols-6 bg-white overflow-hidden">
        {daysArray.map((cell) => {
          const hasVideos = cell.videosForDay.length > 0;

          if (hasVideos) {
            const primaryVideo = cell.videosForDay[0];
            const isMultiple = cell.videosForDay.length > 1;

            return (
              <div
                key={cell.id}
                onClick={() => onDayClick(cell.dateKey, cell.videosForDay)}
                className="relative aspect-video overflow-hidden group cursor-pointer transition-all duration-300"
                style={{ contentVisibility: "auto" }}
              >
                {/* Video Cover Image - direct clean display with no dark masks */}
                <img
                  src={primaryVideo.coverUrl}
                  alt={primaryVideo.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Day Number in top-left: Bold, smaller size with stroke */}
                <span className="absolute top-1 left-1.5 text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-display font-black text-white day-number-stroke select-none">
                  {cell.dayNum}
                </span>

                {/* Multiple Videos Badge */}
                {isMultiple && (
                  <span className="absolute top-1 right-1 px-1.5 py-0.5 rounded-sm bg-[#FB7299] text-[9px] md:text-xs text-white font-bold tracking-wider uppercase shadow-xs">
                    {cell.videosForDay.length} Vlogs
                  </span>
                )}

                {/* Video Title Overlay at bottom - with solid stroke/shadow for readability, extremely compact */}
                <div className="absolute bottom-0 left-0 right-0 p-1 bg-gradient-to-t from-black/50 to-transparent">
                  <p className="text-[8px] sm:text-[9px] md:text-[10px] font-bold text-white leading-none line-clamp-1 title-shadow group-hover:text-pink-200 transition-colors">
                    {primaryVideo.title}
                  </p>
                </div>
              </div>
            );
          }

          // Empty day cell: Flat, clean white block with NO borders, NO lines, and a large bold black number
          return (
            <div
              key={cell.id}
              className="relative aspect-video bg-white flex flex-col justify-between select-none"
            >
              {/* Day Number in top-left: Bold, smaller, and black */}
              <span className="absolute top-1 left-1.5 text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-display font-black text-black">
                {cell.dayNum}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
