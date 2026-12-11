import React from "react";

export default function PharmacyLogo({ light = false, showSubtitle = true }) {
  const titleColor = light ? "text-white" : "text-[#172B24]";
  const subtitleColor = light ? "text-[#E8F7F0]/80" : "text-[#465E55]";
  const markBg = light ? "bg-white/15 border-white/25" : "bg-[#087A55]";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-transparent shadow-sm ${markBg}`}
        aria-hidden="true"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Medical Cross with subtle rounded apothecary geometry */}
          <rect x="9.5" y="3.5" width="5" height="17" rx="1.5" fill="#FFFFFF" />
          <rect x="3.5" y="9.5" width="17" height="5" rx="1.5" fill="#FFFFFF" />
          <circle cx="12" cy="12" r="2" fill="#087A55" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-heading text-sm sm:text-base font-bold tracking-tight ${titleColor}`}
        >
          GUPTA MEDICAL STORES
        </span>
        {showSubtitle && (
          <span className={`text-[11px] sm:text-xs font-medium ${subtitleColor}`}>
            Master Sahab / Motilal Ji Ka Dwaakhana
          </span>
        )}
      </div>
    </div>
  );
}
