import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'landscape',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-variant via-surface-container-low to-secondary-container/60 text-on-surface-variant p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-3xl text-primary" aria-hidden="true">
          {fallbackIcon}
        </span>
        {fallbackTitle && (
          <span className="font-headline text-title-lg text-on-surface">{fallbackTitle}</span>
        )}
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
