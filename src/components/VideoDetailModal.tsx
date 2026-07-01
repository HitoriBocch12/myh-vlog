import React, { useState, useEffect } from "react";
import { Video } from "../types";
import { X, Play, ExternalLink, Calendar, Share2, Info } from "lucide-react";

interface VideoDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  date: string;
  videos: Video[];
}

export const VideoDetailModal: React.FC<VideoDetailModalProps> = ({
  isOpen,
  onClose,
  date,
  videos,
}) => {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);

  // Set the first video as selected by default when the modal opens
  useEffect(() => {
    if (isOpen && videos.length > 0) {
      setSelectedVideo(videos[0]);
      setCopySuccess(false);
    }
  }, [isOpen, videos]);

  if (!isOpen || videos.length === 0 || !selectedVideo) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(selectedVideo.bilibiliUrl).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs select-none">
      <div 
        className="w-full max-w-2xl bg-white rounded-2xl border border-gray-100 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Aspect Ratio Video Cover Top Header */}
        <div className="relative w-full aspect-video bg-black group overflow-hidden">
          <img
            src={selectedVideo.coverUrl}
            alt={selectedVideo.title}
            className="w-full h-full object-cover opacity-90 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

          {/* Large Floating Play Button */}
          <a
            href={selectedVideo.bilibiliUrl}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="absolute inset-0 flex items-center justify-center cursor-pointer group/play"
          >
            <div className="w-16 h-16 rounded-full bg-[#FB7299]/90 hover:bg-[#E85B81] flex items-center justify-center text-white shadow-lg shadow-pink-500/10 transform transition-all group-hover/play:scale-105 duration-300">
              <Play size={26} className="fill-current ml-1" />
            </div>
          </a>

          {/* Close Button absolute top */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/45 hover:bg-black/65 text-white/80 hover:text-white transition-colors cursor-pointer focus:outline-none"
            id="btn-close-detail"
          >
            <X size={18} />
          </button>

          {/* Selected Title and Date banner on image bottom */}
          <div className="absolute bottom-4 left-6 right-6 text-white pointer-events-none">
            <div className="flex items-center gap-1.5 mb-1 text-xs font-semibold text-pink-200 uppercase tracking-wider font-mono">
              <Calendar size={12} />
              <span>{date} PUBLISHED</span>
            </div>
            <h3 className="text-lg md:text-xl font-bold tracking-tight line-clamp-1 title-shadow font-sans">
              {selectedVideo.title}
            </h3>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 md:p-8 overflow-y-auto flex-grow space-y-6">
          {/* Multi-video selection list tabs (rendered only if > 1 videos on this day) */}
          {videos.length > 1 && (
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <p className="text-xs font-semibold text-gray-500 mb-2.5">
                📅 This day has {videos.length} video uploads. Select to view:
              </p>
              <div className="space-y-1.5">
                {videos.map((vid, idx) => {
                  const isSelected = selectedVideo.id === vid.id;
                  return (
                    <button
                      key={vid.id}
                      onClick={() => setSelectedVideo(vid)}
                      className={`w-full text-left p-2.5 rounded-lg flex items-center gap-3 transition-all cursor-pointer ${
                        isSelected
                          ? "bg-white border-2 border-[#FB7299] shadow-xs font-bold text-[#FB7299]"
                          : "bg-white/50 border border-gray-200/60 hover:border-gray-300 text-gray-700 text-sm"
                      }`}
                    >
                      <span className="shrink-0 w-5 h-5 rounded-sm bg-pink-100 text-[#FB7299] flex items-center justify-center font-bold text-xs">
                        {idx + 1}
                      </span>
                      <span className="text-xs md:text-sm line-clamp-1 font-medium">{vid.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Vlog description */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-gray-400 tracking-widest uppercase flex items-center gap-1.5 font-mono">
              <Info size={13} className="text-gray-400" />
              VIDEO DESCRIPTION
            </h4>
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 leading-relaxed text-gray-800 text-sm whitespace-pre-wrap font-sans">
              {selectedVideo.description || "No description provided for this archive block. Click the button below to stream the video directly on Bilibili!"}
            </div>
          </div>
        </div>

        {/* Footer actions: high-contrast clean flat layout */}
        <div className="p-6 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="text-xs font-mono text-gray-400 uppercase tracking-widest">
            MYH ARCHIVE STREAM
          </div>

          <div className="flex items-center gap-2.5">
            {/* Copy B站 URL */}
            <button
              onClick={handleCopyLink}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-bold text-xs tracking-wider uppercase transition-all cursor-pointer border ${
                copySuccess
                  ? "bg-green-50 text-green-700 border-green-200"
                  : "bg-white border-gray-200 hover:bg-gray-100 text-gray-700"
              }`}
            >
              <Share2 size={14} />
              <span>{copySuccess ? "Copied" : "Copy Link"}</span>
            </button>

            {/* Direct Watch Button in Bilibili Pink */}
            <a
              href={selectedVideo.bilibiliUrl}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#FB7299] hover:bg-[#E85B81] text-white font-bold text-xs tracking-wider uppercase transition-all shadow-sm shadow-pink-100 cursor-pointer"
              id="btn-watch-bilibili"
            >
              <span>Watch on Bilibili</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
