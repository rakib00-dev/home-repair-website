import { useState } from 'react';
import { Hammer } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[200px] flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[#111110] via-[#1A1A18] to-[#262522] text-[#FAF8F2]/90"
      >
        <div className="w-11 h-11 rounded-full bg-white/8 border border-white/15 flex items-center justify-center">
          <Hammer className="w-5 h-5 text-[#F2C94C]" aria-hidden="true" />
        </div>
        <div className="space-y-1 max-w-xs">
          <p className="font-display text-sm font-semibold tracking-tight text-white">
            {fallbackTitle || 'Four Seasons Exteriors LLC'}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">{alt}</p>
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
