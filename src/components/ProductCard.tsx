import { ArrowRight, Check, Scale } from 'lucide-react';
import { Product } from '../types/skincare';
import { formatInr } from '../data/products';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (slug: string) => void;
  isCompared?: boolean;
  onToggleCompare?: (productId: string) => void;
  compareDisabled?: boolean;
  matchLabel?: string;
  matchReason?: string;
  hideCartAction?: boolean;
}

export function ProductCard({
  product,
  onSelectProduct,
  isCompared = false,
  onToggleCompare,
  compareDisabled = false,
  matchLabel,
  matchReason,
}: ProductCardProps) {

  return (
    <article className="group flex flex-col">
      {/* Luminous Translucent Studio Frame with Unified Cool Periwinkle Border */}
      <div className="relative overflow-hidden rounded-[26px] border border-[#D6E4FF] bg-gradient-to-b from-[#EEF4FF] to-[#F5F8FF] shadow-[0_14px_34px_-24px_rgba(20,33,61,0.18)] transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:border-[#3B6EC2]/40 group-hover:shadow-[0_26px_48px_-24px_rgba(59,110,194,0.26)]">
        <button
          type="button"
          onClick={() => onSelectProduct(product.slug)}
          className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
          aria-label={`View details for ${product.brand} ${product.name}`}
        >
          <div className="aspect-[4/4.4] w-full overflow-hidden">
            <ProductImage
              src={product.image}
              alt={product.imageAlt}
              brand={product.brand}
              title={product.name}
              category={product.category}
              packagingFormat={product.packagingFormat}
              activeLabel={product.illustrationLabel}
              packSize={product.packSize}
              backdropHex={product.cardBackdropHex}
              presentation={product.imagePresentation}
              className="h-full w-full"
              imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.05]"
            />
          </div>
        </button>

        {/* Subtle Selective Frosted Compare Toggle */}
        {onToggleCompare && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(product.id);
            }}
            disabled={compareDisabled && !isCompared}
            aria-label={
              isCompared
                ? `Remove ${product.brand} ${product.name} from comparison`
                : `Compare ${product.brand} ${product.name}`
            }
            title={
              isCompared
                ? 'Selected for comparison'
                : compareDisabled
                ? 'You can compare up to 2 products at a time'
                : 'Compare with another formula'
            }
            className={`absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] disabled:cursor-not-allowed disabled:opacity-35 ${
              isCompared
                ? 'bg-[#14213D] text-[#F8FBFF] opacity-100 shadow-sm'
                : 'border border-white/80 bg-[#F8FBFF]/80 text-[#3B6EC2] opacity-85 hover:bg-white hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100'
            }`}
          >
            {isCompared ? (
              <Check className="h-4 w-4" strokeWidth={2} />
            ) : (
              <Scale className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        )}
      </div>

      {/* Crisp Editorial Typography Below Frame */}
      <div className="flex flex-1 flex-col px-1 pt-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#475875]">
          <span className="font-medium text-[#3B6EC2]">
            {product.brand} · {product.category}
          </span>
          <span className="shrink-0 tabular-nums">{product.packSize}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelectProduct(product.slug)}
          className="mt-1.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
        >
          <h3 className="font-serif text-[1.26rem] font-light leading-snug text-[#14213D] transition-colors group-hover:text-[#3B6EC2]">
            {product.name}
          </h3>
        </button>

        {matchReason && (
          <p className="mt-2.5 border-t border-[#A9C9F5]/30 pt-2.5 text-xs leading-relaxed text-[#475875]">
            {matchLabel && (
              <span className="font-medium text-[#0D9488]">Why for {matchLabel}: </span>
            )}
            {matchReason}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[15px] font-semibold text-[#14213D] tabular-nums">
              {formatInr(product.priceInr)}
            </span>
            <span className="text-xs text-[#475875]">MRP</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelectProduct(product.slug)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#3B6EC2] transition-colors hover:text-[#14213D] whitespace-nowrap cursor-pointer"
            >
              <span>Explore</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
