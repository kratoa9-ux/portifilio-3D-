import React, { useState } from 'react';

export interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
  transparentFallback?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  style,
  loading = 'lazy',
  fallbackLabel,
  transparentFallback = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (transparentFallback) {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex items-center justify-center rounded-3xl border border-white/10 bg-[#141414]/80 p-4 ${className}`}
          style={style}
        >
          <svg
            viewBox="0 0 64 64"
            className="w-12 h-12 text-[#646973]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <polygon points="32,6 58,20 58,44 32,58 6,44 6,20" />
            <line x1="32" y1="6" x2="32" y2="58" />
            <line x1="6" y1="20" x2="58" y2="44" />
            <line x1="58" y1="20" x2="6" y2="44" />
          </svg>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#17191E] via-[#101216] to-[#0C0C0C] border border-white/10 text-[#D7E2EA]/80 p-6 text-center ${className}`}
        style={style}
      >
        <svg
          viewBox="0 0 48 48"
          className="w-9 h-9 mb-2 text-[#646973]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M24 4L42 14V34L24 44L6 34V14L24 4Z" />
          <path d="M24 24L42 14M24 24V44M24 24L6 14" />
        </svg>
        <span className="text-xs uppercase tracking-widest font-medium text-[#BBCCD7]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={style}
    />
  );
}
