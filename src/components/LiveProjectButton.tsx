import React from 'react';

export interface LiveProjectButtonProps {
  onClick?: () => void;
  label?: string;
  className?: string;
}

export function LiveProjectButton({
  onClick,
  label = 'Live Project',
  className = '',
}: LiveProjectButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#D7E2EA]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA] ${className}`}
    >
      {label}
    </button>
  );
}
