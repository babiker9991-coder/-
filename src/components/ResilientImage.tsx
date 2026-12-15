import { useState } from 'react';
import { ShieldPlus } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  aspectClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  aspectClassName = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF4F6] to-[#E1ECEF] text-[#0C1F2E]/70 p-6 text-center ${aspectClassName} ${className}`}
      >
        <ShieldPlus className="w-8 h-8 text-[#0D7A72] mb-3 stroke-[1.5]" aria-hidden="true" />
        {fallbackTitle && (
          <span className="font-display text-sm font-medium text-[#0C1F2E]/80 max-w-xs">
            {fallbackTitle}
          </span>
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
