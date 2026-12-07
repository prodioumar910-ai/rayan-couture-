import React, { useState } from 'react';
import { BrandLogo } from './BrandLogo';

interface CoutureImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export const CoutureImage: React.FC<CoutureImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[#101D35] via-[#243B60] to-[#A8754F]/80 text-[#E8D7C2] ${className}`}
      >
        <BrandLogo variant="crest" className="w-12 h-12 opacity-90" />
        <span className="font-serif text-lg font-medium tracking-wide">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
