import { useEffect, useState } from 'react';
import { ImagePresentation, PackagingFormat, ProductCategory } from '../types/skincare';

interface ProductImageProps {
  src: string | null;
  alt: string;
  brand?: string;
  title?: string;
  category?: ProductCategory;
  packagingFormat?: PackagingFormat;
  activeLabel?: string;
  packSize?: string;
  backdropHex?: string;
  presentation?: ImagePresentation;
  className?: string;
  imgClassName?: string;
  compact?: boolean;
}

const UNIFIED_PERIWINKLE_GRADIENT =
  'linear-gradient(180deg, #EEF4FF 0%, #F5F8FF 100%)';

const CATEGORY_LUMINOUS_GRADIENT: Record<ProductCategory, string> = {
  Cleansers: UNIFIED_PERIWINKLE_GRADIENT,
  Moisturisers: UNIFIED_PERIWINKLE_GRADIENT,
  Sunscreens: UNIFIED_PERIWINKLE_GRADIENT,
  Serums: UNIFIED_PERIWINKLE_GRADIENT,
};

const DEFAULT_LUMINOUS_GRADIENT = UNIFIED_PERIWINKLE_GRADIENT;

export function ProductImage({
  src,
  alt,
  brand,
  title,
  category,
  className = '',
  imgClassName = '',
  compact = false,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const bgGradient = category
    ? CATEGORY_LUMINOUS_GRADIENT[category]
    : DEFAULT_LUMINOUS_GRADIENT;

  // Clean, neutral image area when an original photograph is not yet available
  if (hasError || !src) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden ${
          compact ? 'p-2' : 'p-6'
        } ${className}`}
        style={{ background: bgGradient }}
        role="img"
        aria-label={`${brand ? `${brand} ` : ''}${title ?? alt} — original product photograph unavailable`}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 32% 24%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 64%)',
          }}
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${
        compact ? 'p-2' : 'p-5 sm:p-6'
      } ${className}`}
      style={{ background: bgGradient }}
    >
      {/* Delicate directional studio light reflection */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 32% 24%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0) 64%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full items-center justify-center mix-blend-multiply [mask-image:radial-gradient(ellipse_78%_82%_at_50%_50%,black_64%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_78%_82%_at_50%_50%,black_64%,transparent_100%)]">
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`h-full w-full max-h-full max-w-full object-contain mix-blend-multiply brightness-[1.08] contrast-[1.12] ${imgClassName}`}
        />
      </div>
    </div>
  );
}
