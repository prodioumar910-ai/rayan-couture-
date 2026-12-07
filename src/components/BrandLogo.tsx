import React, { useState } from 'react';
import { ATELIER_CONFIG } from '../data/atelierConfig';

export const BRAND_LOGO_SRC =
  '/assets/aistudio/temp_image_9C1AAF15-ADA8-43F4-9804-5D44C71052D6_18ddee4e.WEBP';

interface BrandLogoProps {
  variant?: 'crest' | 'full';
  className?: string;
  textClassName?: string;
  subTextClassName?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'full',
  className = '',
  textClassName = 'text-[#101D35]',
  subTextClassName = 'text-[#A8754F]',
}) => {
  const [imgError, setImgError] = useState(false);

  const emblem = (sizeClasses: string) => (
    <div
      className={`relative overflow-hidden rounded-full bg-[#101D35] ring-1 ring-[#A8754F]/60 shadow-md ${sizeClasses}`}
    >
      {!imgError ? (
        <img
          src={BRAND_LOGO_SRC}
          alt={ATELIER_CONFIG.brandFullName}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full scale-[1.16] object-cover"
          style={{ objectPosition: '50% 47%' }}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-serif text-lg font-semibold text-[#E8D7C2]">
          RC
        </div>
      )}
    </div>
  );

  if (variant === 'crest') {
    return emblem(className || 'w-14 h-14 shrink-0');
  }

  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      {emblem('w-12 h-12 shrink-0')}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg font-semibold tracking-[0.14em] sm:text-xl ${textClassName}`}
        >
          {ATELIER_CONFIG.brandName}
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold tracking-[0.26em] ${subTextClassName}`}
        >
          VIP DESIGN
        </span>
      </div>
    </div>
  );
};
