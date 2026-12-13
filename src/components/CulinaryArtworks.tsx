import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function StudioImage({ src, alt, className = '', fallbackTitle }: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#191A22] via-[#121318] to-[#0D0E12] text-[#E6C58D]/80 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-7 h-7 mb-2 opacity-70" strokeWidth={1.35} />
        <span className="font-display text-base tracking-wide text-[#F4EFE6]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function HeroContourWaves() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 top-0 w-full h-[540px] opacity-45"
      viewBox="0 0 1440 540"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldWaveGrad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6C58D" stopOpacity="0" />
          <stop offset="30%" stopColor="#E6C58D" stopOpacity="0.32" />
          <stop offset="70%" stopColor="#E6C58D" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#E6C58D" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
        const yBase = 110 + idx * 24;
        return (
          <path
            key={idx}
            d={`M-60 ${yBase} C 280 ${yBase - 75 + idx * 9}, 560 ${yBase + 85 - idx * 8}, 860 ${yBase - 40 + idx * 5} C 1120 ${yBase - 110}, 1290 ${yBase + 60}, 1500 ${yBase - 20}`}
            stroke="url(#goldWaveGrad)"
            strokeWidth={idx === 3 ? '1.2' : '0.8'}
          />
        );
      })}
    </svg>
  );
}
