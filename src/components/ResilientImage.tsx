import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFF1EE] via-[#E5E9E3] to-[#DCE2DA] text-[#3E4C42] p-6 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 opacity-70"
        >
          <circle cx="18" cy="18" r="15" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M18 8C14 13 14 23 18 28C22 23 22 13 18 8Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <span className="font-display text-lg font-medium tracking-tight text-[#2C4C3E]">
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
