import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS, getProductBySlug } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { RouteView } from '../components/Header';
import {
  SlideDetailsBehind,
  SlideHowToUse,
  SlideMeetProduct,
  SlideSkinFit,
  SlideWhatsInside,
} from '../components/product-story/ProductStorySlides';
import {
  ClaritySkinConcern,
  ClaritySkinType,
  LegacyClaritySkinConcern,
  LegacyClaritySkinType,
  normalizeSkinFitSelection,
} from '../data/clarityEngine';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (route: RouteView) => void;
  compareIds: string[];
  onToggleCompare: (productId: string) => void;
  selectedSkinType?: ClaritySkinType | LegacyClaritySkinType | null;
  onSelectSkinType?: (skinType: ClaritySkinType | null) => void;
  selectedConcerns?: readonly (ClaritySkinConcern | LegacyClaritySkinConcern)[];
  onSelectConcerns?: (concerns: ClaritySkinConcern[]) => void;
}

const SLIDE_CHAPTERS = [
  { index: 0, number: '01', shortLabel: 'Meet the Product', title: 'Meet the Product' },
  { index: 1, number: '02', shortLabel: "What's Inside?", title: "What's Inside?" },
  { index: 2, number: '03', shortLabel: 'Skin Fit', title: 'Skin Fit' },
  { index: 3, number: '04', shortLabel: 'How to Use', title: 'How to Use' },
  { index: 4, number: '05', shortLabel: 'Product Clarity Report', title: 'Product Clarity Report' },
] as const;

export function ProductDetailPage({
  slug,
  onNavigate,
  selectedSkinType,
  onSelectSkinType,
  selectedConcerns,
  onSelectConcerns,
}: ProductDetailPageProps) {
  const product = getProductBySlug(slug);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [localSkinType, setLocalSkinType] = useState<ClaritySkinType | null>(null);
  const [localConcerns, setLocalConcerns] = useState<ClaritySkinConcern[]>([]);
  const stageTopRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const rawSkinType = selectedSkinType !== undefined ? selectedSkinType : localSkinType;
  const rawConcerns = selectedConcerns !== undefined ? selectedConcerns : localConcerns;
  const { skinType: activeSkinType, concerns: activeConcerns } = normalizeSkinFitSelection(
    rawSkinType,
    rawConcerns
  );
  const handleSelectSkinType = onSelectSkinType ?? setLocalSkinType;
  const handleSelectConcerns = onSelectConcerns ?? setLocalConcerns;

  // Reset to Slide 1 when switching to a different product
  useEffect(() => {
    setCurrentSlide(0);
    setDirection('forward');
  }, [slug]);

  const goToSlide = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(SLIDE_CHAPTERS.length - 1, targetIndex));
      if (clamped === currentSlide) return;
      setDirection(clamped > currentSlide ? 'forward' : 'backward');
      setCurrentSlide(clamped);
      // Keep the user smoothly positioned at the top of the editorial stage if scrolled down
      if (stageTopRef.current) {
        const rect = stageTopRef.current.getBoundingClientRect();
        if (rect.top < 116) {
          window.scrollTo({
            top: Math.max(0, window.scrollY + rect.top - 124),
            behavior: 'smooth',
          });
        }
      }
    },
    [currentSlide]
  );

  const handlePrevious = useCallback(() => {
    goToSlide(currentSlide - 1);
  }, [currentSlide, goToSlide]);

  const handleNext = useCallback(() => {
    goToSlide(currentSlide + 1);
  }, [currentSlide, goToSlide]);

  // Keyboard arrow navigation between slides (Left / Right)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrevious();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrevious]);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-6 pt-36 pb-20 text-center sm:px-10 md:pt-40 lg:pt-44">
        <h1 className="font-serif text-3xl font-light text-[#14213D]">Product not found</h1>
        <p className="mt-3 text-sm text-[#475875]">
          This formula listing may have moved or is no longer in our curated catalogue.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'shop' })}
          className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-full bg-[#14213D] px-6 py-2 text-sm font-medium text-[#F8FBFF] hover:bg-[#3B6EC2] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Formulas</span>
        </button>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  const progressPercent = ((currentSlide + 1) / SLIDE_CHAPTERS.length) * 100;
  const prevChapter = currentSlide > 0 ? SLIDE_CHAPTERS[currentSlide - 1] : null;
  const nextChapter =
    currentSlide < SLIDE_CHAPTERS.length - 1 ? SLIDE_CHAPTERS[currentSlide + 1] : null;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    const dy = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    // Only treat as horizontal swipe if clearly horizontal (> 56px)
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) handleNext();
      else handlePrevious();
    }
  };

  return (
    <div>
      {/* Atmospheric Luminous Discovery Canvas */}
      <section className="min-h-[calc(100vh-5rem)] bg-gradient-to-b from-[#DCEAFB]/60 via-[#F2F7FE] to-[#F8FBFF]">
        <div
          ref={stageTopRef}
          className="mx-auto max-w-6xl px-6 pt-36 pb-16 sm:px-10 md:pt-40 lg:pt-44"
        >
          {/* Top Quiet Navigation Row: Breadcrumb & Slide Counter */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-[#475875]"
            >
              <button
                type="button"
                onClick={() => onNavigate({ name: 'shop' })}
                className="inline-flex items-center gap-1 font-medium text-[#3B6EC2] hover:text-[#14213D] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Formulas</span>
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'shop', category: product.category })}
                className="hover:text-[#3B6EC2] hover:underline underline-offset-4 cursor-pointer"
              >
                {product.category}
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#14213D]">{product.name}</span>
            </nav>

            <span className="text-xs font-medium text-[#475875] tabular-nums">
              Slide {currentSlide + 1} of {SLIDE_CHAPTERS.length}
            </span>
          </div>

          {/* Subtle Editorial Chapter Progress Strip */}
          <div className="mt-6">
            <div
              className="h-[2px] w-full overflow-hidden rounded-full bg-[#A9C9F5]/35"
              role="progressbar"
              aria-valuenow={currentSlide + 1}
              aria-valuemin={1}
              aria-valuemax={SLIDE_CHAPTERS.length}
              aria-label={`Product discovery progress: slide ${currentSlide + 1} of ${SLIDE_CHAPTERS.length}`}
            >
              <div
                className="h-full rounded-full bg-[#3B6EC2] transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div
              role="tablist"
              aria-label="Product story chapters"
              className="mt-3.5 flex items-center gap-5 overflow-x-auto pb-1 sm:justify-between sm:gap-4"
            >
              {SLIDE_CHAPTERS.map((chapter) => {
                const isActive = chapter.index === currentSlide;
                const isVisited = chapter.index < currentSlide;
                return (
                  <button
                    key={chapter.number}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => goToSlide(chapter.index)}
                    className={`group inline-flex min-h-9 shrink-0 items-baseline gap-2 whitespace-nowrap text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B6EC2] ${
                      isActive
                        ? 'font-semibold text-[#14213D]'
                        : isVisited
                        ? 'font-medium text-[#3B6EC2] hover:text-[#14213D]'
                        : 'text-[#475875] hover:text-[#14213D]'
                    }`}
                  >
                    <span className="font-serif text-[13px] tabular-nums">{chapter.number}</span>
                    <span>{chapter.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Editorial Slide Canvas */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="mt-8 sm:mt-10"
          >
            <div
              key={`${product.id}-slide-${currentSlide}`}
              className={
                direction === 'forward' ? 'slide-enter-forward' : 'slide-enter-backward'
              }
            >
              {currentSlide === 0 && (
                <SlideMeetProduct product={product} onGoNext={handleNext} />
              )}

              {currentSlide === 1 && <SlideWhatsInside product={product} />}

              {currentSlide === 2 && (
                <SlideSkinFit
                  product={product}
                  selectedSkinType={activeSkinType}
                  onSelectSkinType={handleSelectSkinType}
                  selectedConcerns={activeConcerns}
                  onSelectConcerns={handleSelectConcerns}
                />
              )}

              {currentSlide === 3 && <SlideHowToUse product={product} />}

              {currentSlide === 4 && (
                <SlideDetailsBehind
                  product={product}
                  onNavigate={onNavigate}
                  selectedSkinType={activeSkinType}
                  selectedConcerns={activeConcerns}
                  onGoToSlide={goToSlide}
                />
              )}
            </div>
          </div>

          {/* Intuitive Editorial Slide Navigation Controls */}
          <nav
            aria-label="Slide navigation"
            className="mt-12 flex items-center justify-between gap-4 border-t border-[#A9C9F5]/40 pt-7"
          >
            {/* Previous Control */}
            <div className="flex-1">
              {prevChapter ? (
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-[#A9C9F5]/55 bg-white/85 px-4 py-2 text-left text-xs font-medium text-[#14213D] transition-all hover:border-[#3B6EC2]/45 hover:bg-white cursor-pointer sm:px-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
                >
                  <ChevronLeft
                    className="h-4 w-4 text-[#3B6EC2] transition-transform duration-150 group-hover:-translate-x-0.5"
                    strokeWidth={1.85}
                  />
                  <span className="whitespace-nowrap">
                    <span className="hidden sm:inline text-[#475875] font-normal">Previous: </span>
                    {prevChapter.shortLabel}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'shop', category: product.category })}
                  className="inline-flex min-h-11 items-center gap-2 px-1 text-xs font-medium text-[#475875] transition-colors hover:text-[#14213D] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>All {product.category}</span>
                </button>
              )}
            </div>

            {/* Center Step Dots */}
            <div className="hidden items-center gap-2 md:flex" aria-hidden="true">
              {SLIDE_CHAPTERS.map((chapter) => (
                <button
                  key={chapter.number}
                  type="button"
                  tabIndex={-1}
                  onClick={() => goToSlide(chapter.index)}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    chapter.index === currentSlide
                      ? 'w-7 bg-[#3B6EC2]'
                      : 'w-2 bg-[#A9C9F5]/70 hover:bg-[#3B6EC2]/60'
                  }`}
                />
              ))}
            </div>

            {/* Next Control */}
            <div className="flex flex-1 justify-end">
              {nextChapter ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-[#14213D] px-5 py-2 text-xs font-medium text-[#F8FBFF] transition-all hover:bg-[#3B6EC2] cursor-pointer sm:px-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
                >
                  <span className="whitespace-nowrap">
                    <span className="hidden sm:inline text-[#A9C9F5] font-normal">Next: </span>
                    {nextChapter.shortLabel}
                  </span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    strokeWidth={1.85}
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'shop', category: product.category })}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[#A9C9F5]/60 bg-white/90 px-5 py-2 text-xs font-medium text-[#14213D] transition-colors hover:bg-[#DCEAFB]/65 cursor-pointer"
                >
                  <span className="whitespace-nowrap">Browse more {product.category}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#3B6EC2] transition-transform duration-150 group-hover:translate-x-0.5"
                    strokeWidth={1.85}
                  />
                </button>
              )}
            </div>
          </nav>
        </div>
      </section>

      {/* Quiet Continuation Shelf Below the Story Stage */}
      {relatedProducts.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#A9C9F5]/35 pt-12">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
                Continue exploring
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-light text-[#14213D] sm:text-3xl">
                More in {product.category}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'shop', category: product.category })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B6EC2] hover:text-[#14213D] cursor-pointer"
            >
              <span>View all 6 {product.category.toLowerCase()}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-9 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                onSelectProduct={(nextSlug) => onNavigate({ name: 'product', slug: nextSlug })}
                hideCartAction
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
