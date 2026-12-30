import { useState } from 'react';

interface BrandCrestProps {
  compact?: boolean;
  inverted?: boolean;
}

export function BrandCrest({ compact = false, inverted = false }: BrandCrestProps) {
  const size = compact ? 'h-10 w-10' : 'h-11 w-11';
  const strokeMain = inverted ? '#D8B25C' : '#1E5F63';
  const textFill = inverted ? '#FBF7EE' : '#123E41';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${size} shrink-0`}
      aria-hidden="true"
    >
      {/* Subtle royal crown above seal */}
      <path
        d="M22 14L25.5 8L32 12L38.5 8L42 14H22Z"
        fill="#D8B25C"
        stroke="#B9923B"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="25.5" cy="7.2" r="1.3" fill="#D8B25C" />
      <circle cx="32" cy="6.2" r="1.5" fill="#D8B25C" />
      <circle cx="38.5" cy="7.2" r="1.3" fill="#D8B25C" />

      {/* Double medallion border */}
      <circle cx="32" cy="36" r="22" stroke="#D8B25C" strokeWidth="1.5" strokeOpacity="0.85" />
      <circle cx="32" cy="36" r="18.5" stroke={strokeMain} strokeWidth="1.75" />

      {/* Monogram R */}
      <text
        x="32"
        y="43"
        textAnchor="middle"
        fill={textFill}
        style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontSize: '23px',
          fontWeight: 600,
          fontStyle: 'italic',
        }}
      >
        R
      </text>
    </svg>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-teal-dark via-teal-deep to-teal-dark text-cream-warm p-6 text-center ${className}`}
      >
        <div>
          <p className="font-script text-2xl text-gold-champagne">Reina&apos;s Royal Touch</p>
          {fallbackLabel && <p className="mt-1 text-xs text-cream-warm/80">{fallbackLabel}</p>}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
