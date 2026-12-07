"use client";
import React from 'react';

interface AnnouncementBarProps {
  visible?: boolean;
  onClose?: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ visible = true }) => {
  if (!visible) return null;

  return (
    <div className="relative z-50 w-full bg-[#EED9CE] text-[#33221C] text-xs sm:text-sm tracking-wider uppercase py-2.5 px-4 font-medium flex items-center justify-center border-b border-[#E3C7B8]">
      <div className="flex items-center justify-center space-x-2 text-center truncate">
    
        <span className="font-semibold text-[11px] sm:text-xs tracking-widest text-[#7C3620]">
          INDIA EXCLUSIVE:
        </span>
        <span className="text-[11px] sm:text-xs truncate">
          Free shipping across India above ₹1,999 • Use code{" "}
          <span className="font-bold underline decoration-dotted underline-offset-4">
            FIRST10
          </span>{" "}
          for 10% off
        </span>
      </div>
    </div>
  );
};