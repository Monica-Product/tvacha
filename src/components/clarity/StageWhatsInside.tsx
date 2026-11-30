import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { Product } from '../../types/skincare';
import { formatInr } from '../../data/products';
import { getBeginnerIngredientBreakdown } from '../../data/clarityEngine';

interface StageWhatsInsideProps {
  product: Product;
  onBackToDiscover: () => void;
  onProceedToSkinFit: () => void;
}

interface PastelBubbleTheme {
  bubbleBg: string;
  bubbleRing: string;
  hoverRing: string;
  activeRing: string;
  dotColor: string;
  pointerStroke: string;
  pointerActiveStroke: string;
  panelTint: string;
  panelBorder: string;
  pctText: string;
}

const PASTEL_BUBBLE_THEMES: readonly PastelBubbleTheme[] = [
  {
    bubbleBg: 'bg-[#E7F3FF]/85 hover:bg-[#DCEEFF]/95',
    bubbleRing: 'ring-1 ring-[#9CC4F5]/45',
    hoverRing: 'ring-2 ring-[#3B6EC2]/50 shadow-[0_20px_38px_-20px_rgba(59,110,194,0.36)]',
    activeRing: 'ring-2 ring-[#3B6EC2]/70 shadow-[0_22px_42px_-20px_rgba(59,110,194,0.42)]',
    dotColor: '#3B6EC2',
    pointerStroke: '#7EA9E3',
    pointerActiveStroke: '#3B6EC2',
    panelTint: 'bg-[#EEF6FF]/75',
    panelBorder: 'border-[#3B6EC2]/30',
    pctText: 'text-[#2555A8]',
  },
  {
    bubbleBg: 'bg-[#E3F7F2]/85 hover:bg-[#D5F2EA]/95',
    bubbleRing: 'ring-1 ring-[#7ED4C5]/45',
    hoverRing: 'ring-2 ring-[#0D9488]/48 shadow-[0_20px_38px_-20px_rgba(13,148,136,0.32)]',
    activeRing: 'ring-2 ring-[#0D9488]/68 shadow-[0_22px_42px_-20px_rgba(13,148,136,0.38)]',
    dotColor: '#0D9488',
    pointerStroke: '#62BCAD',
    pointerActiveStroke: '#0D9488',
    panelTint: 'bg-[#EAF9F5]/75',
    panelBorder: 'border-[#0D9488]/30',
    pctText: 'text-[#0B7A70]',
  },
  {
    bubbleBg: 'bg-[#FFF1E6]/88 hover:bg-[#FFE6D4]/95',
    bubbleRing: 'ring-1 ring-[#F0BF98]/48',
    hoverRing: 'ring-2 ring-[#C26B2B]/46 shadow-[0_20px_38px_-20px_rgba(194,107,43,0.3)]',
    activeRing: 'ring-2 ring-[#C26B2B]/65 shadow-[0_22px_42px_-20px_rgba(194,107,43,0.36)]',
    dotColor: '#C26B2B',
    pointerStroke: '#DDA173',
    pointerActiveStroke: '#C26B2B',
    panelTint: 'bg-[#FFF5EE]/80',
    panelBorder: 'border-[#D98245]/35',
    pctText: 'text-[#A2521B]',
  },
  {
    bubbleBg: 'bg-[#F1ECFF]/88 hover:bg-[#E6DFFF]/95',
    bubbleRing: 'ring-1 ring-[#C5B5F0]/48',
    hoverRing: 'ring-2 ring-[#6D54B5]/46 shadow-[0_20px_38px_-20px_rgba(109,84,181,0.3)]',
    activeRing: 'ring-2 ring-[#6D54B5]/65 shadow-[0_22px_42px_-20px_rgba(109,84,181,0.36)]',
    dotColor: '#6D54B5',
    pointerStroke: '#A593DE',
    pointerActiveStroke: '#6D54B5',
    panelTint: 'bg-[#F5F2FF]/80',
    panelBorder: 'border-[#7E66C4]/35',
    pctText: 'text-[#5A42A3]',
  },
] as const;

const BUBBLE_FLOAT_TIMING = [
  { duration: '5.4s', delay: '0.55s' },
  { duration: '6.1s', delay: '0.95s' },
  { duration: '6.4s', delay: '1.25s' },
  { duration: '5.7s', delay: '0.75s' },
] as const;

export function StageWhatsInside({
  product,
  onBackToDiscover,
  onProceedToSkinFit,
}: StageWhatsInsideProps) {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [bottleHovered, setBottleHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [showFullInci, setShowFullInci] = useState(false);
  const inspectorRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setSelectedIdx(0);
    setHoveredIdx(null);
    setBottleHovered(false);
    setImgError(false);
    setShowFullInci(false);
  }, [product.id]);

  const topIngredients = product.keyIngredients.slice(0, 4);
  const safeSelectedIdx = Math.min(selectedIdx, Math.max(0, topIngredients.length - 1));
  const activeIngredient = topIngredients[safeSelectedIdx];
  const activeBreakdown = activeIngredient
    ? getBeginnerIngredientBreakdown(product, activeIngredient)
    : null;
  const activeTheme = PASTEL_BUBBLE_THEMES[safeSelectedIdx % PASTEL_BUBBLE_THEMES.length];

  const handleSelectBubble = (index: number, shouldScroll: boolean) => {
    setSelectedIdx(index);
    if (shouldScroll && inspectorRef.current) {
      const rect = inspectorRef.current.getBoundingClientRect();
      if (rect.top > window.innerHeight - 120) {
        inspectorRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };

  const renderRadialConnector = (
    index: number,
    side: 'left' | 'right',
    isTop: boolean,
    theme: PastelBubbleTheme,
    isHighlighted: boolean,
    isDimmed: boolean
  ) => {
    const bottleX = side === 'left' ? 60 : 4;
    const bubbleX = side === 'left' ? 3 : 61;
    const bottleY = isTop ? 28 : 8;
    const bubbleY = isTop ? 8 : 28;
    const pathD =
      side === 'left'
        ? isTop
          ? 'M 58 28 C 38 26, 28 8, 5 8'
          : 'M 58 8 C 38 10, 28 28, 5 28'
        : isTop
        ? 'M 6 28 C 26 26, 36 8, 59 8'
        : 'M 6 8 C 26 10, 36 28, 59 28';

    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 64 36"
        fill="none"
        className={`pointer-events-none hidden md:block h-9 w-9 shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:w-14 ${
          side === 'right' ? 'order-first' : ''
        } ${isTop ? 'translate-y-2.5' : '-translate-y-2.5'} ${
          bottleHovered
            ? 'connector-pulse opacity-100'
            : isHighlighted
            ? 'opacity-100'
            : isDimmed
            ? 'opacity-35'
            : 'opacity-78'
        }`}
      >
        <circle
          cx={bottleX}
          cy={bottleY}
          r={isHighlighted || bottleHovered ? '3.1' : '2.6'}
          fill={theme.dotColor}
          fillOpacity={isHighlighted || bottleHovered ? '1' : '0.78'}
          className="transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
        <path
          d={pathD}
          pathLength={100}
          stroke={isHighlighted || bottleHovered ? theme.pointerActiveStroke : theme.pointerStroke}
          strokeWidth={isHighlighted ? '1.85' : bottleHovered ? '1.6' : '1.25'}
          strokeLinecap="round"
          strokeOpacity={isHighlighted || bottleHovered ? '0.98' : '0.75'}
          className="connector-draw transition-[stroke,stroke-width,stroke-opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ animationDelay: `${110 + index * 100}ms` }}
        />
        <circle
          cx={bubbleX}
          cy={bubbleY}
          r={isHighlighted ? '2.4' : '2'}
          fill={isHighlighted || bottleHovered ? theme.pointerActiveStroke : theme.pointerStroke}
          fillOpacity={isHighlighted || bottleHovered ? '0.95' : '0.62'}
          className="transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
      </svg>
    );
  };

  const renderCalloutBubble = (index: number, side: 'left' | 'right' | 'mobile') => {
    const item = topIngredients[index];
    if (!item) return null;

    const breakdown = getBeginnerIngredientBreakdown(product, item);
    const theme = PASTEL_BUBBLE_THEMES[index % PASTEL_BUBBLE_THEMES.length];
    const floatTiming = BUBBLE_FLOAT_TIMING[index % BUBBLE_FLOAT_TIMING.length];
    const isActive = safeSelectedIdx === index;
    const isHovered = hoveredIdx === index;
    const isHighlighted = isActive || isHovered;
    const isDimmed = hoveredIdx !== null && hoveredIdx !== index;
    const isTop = index < 2;
    const bloomClass =
      side === 'left'
        ? 'bubble-bloom-left'
        : side === 'right'
        ? 'bubble-bloom-right'
        : 'card-fade-up';

    return (
      <div
        key={`${product.id}-clarity-bubble-${side}-${index}`}
        className={`${bloomClass} relative flex items-center ${
          side === 'left' ? 'justify-end' : side === 'right' ? 'justify-start' : 'h-full'
        }`}
        style={{ animationDelay: `${index * 100}ms` }}
      >
        <div
          className={`bubble-float w-full ${side === 'mobile' ? 'h-full' : ''}`}
          style={{
            animationDuration: floatTiming.duration,
            animationDelay: floatTiming.delay,
            animationPlayState: isHovered || isActive ? 'paused' : 'running',
          }}
        >
          <button
            type="button"
            onClick={() => handleSelectBubble(index, true)}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setHoveredIdx(index);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') {
                setHoveredIdx((prev) => (prev === index ? null : prev));
              }
            }}
            aria-pressed={isActive}
            aria-label={`Inspect ${breakdown.displayName}${
              breakdown.verifiedConcentration ? ` (${breakdown.verifiedConcentration})` : ''
            }`}
            className={`relative flex w-full flex-col justify-center rounded-[28px] border border-white/90 px-4 py-4 text-left backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] md:px-5 ${
              side === 'mobile' ? 'h-full' : ''
            } ${theme.bubbleBg} ${
              isActive
                ? `-translate-y-1 ${theme.activeRing}`
                : isHovered
                ? `-translate-y-1.5 ${theme.hoverRing}`
                : `${theme.bubbleRing} shadow-[0_12px_28px_-22px_rgba(20,33,61,0.18)]`
            } ${isDimmed ? 'opacity-75' : 'opacity-100'}`}
          >
            <div className="flex items-baseline justify-between gap-2.5">
              <p className="font-serif text-[14.5px] font-medium leading-snug text-[#14213D] sm:text-[15.5px] lg:text-[16.5px]">
                {breakdown.displayName}
              </p>
              {breakdown.verifiedConcentration && (
                <span
                  className={`shrink-0 text-[12px] font-semibold leading-none tabular-nums ${theme.pctText}`}
                >
                  {breakdown.verifiedConcentration}
                </span>
              )}
            </div>
            <p className="mt-1.5 text-[12px] leading-[1.48] text-[#334155] sm:text-[13px]">
              {breakdown.shortTakeaway}
            </p>
          </button>
        </div>

        {side !== 'mobile' &&
          renderRadialConnector(index, side, isTop, theme, isHighlighted, isDimmed)}
      </div>
    );
  };

  return (
    <section className="min-h-[calc(100vh-5rem)] bg-gradient-to-b from-[#DCEAFB]/60 via-[#F2F7FE] to-[#F8FBFF]">
      <div className="mx-auto max-w-6xl px-6 pt-32 pb-16 sm:px-10 md:pt-44">
        {/* Top Back Navigation & Verified Product Context */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToDiscover}
            className="inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-[#3B6EC2] transition-colors hover:text-[#14213D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
            <span>Back to curated products</span>
          </button>

          <p className="text-xs text-[#475875] tabular-nums">
            {product.brand} · {product.category} · {product.packSize} ·{' '}
            {product.priceInr !== null ? formatInr(product.priceInr) : 'Price unavailable'}
          </p>
        </div>

        {/* Stage Heading */}
        <div className="mt-5 max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
            02 · What&apos;s Inside?
          </p>
          <h1 className="balance-text mt-2 font-serif text-3xl font-light leading-tight text-[#14213D] sm:text-4xl lg:text-[2.55rem]">
            {product.brand} {product.name}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#475875] sm:text-[15px]">
            Select any of the four highlighted ingredients around the bottle to see what it does,
            why it is included, its potential benefits, and honest precautions.
          </p>
        </div>

        {/* Signature Radial Ingredient Mind-Map (Preserved TVACHA Animation & Pedestal) */}
        <div className="relative mt-8 overflow-hidden rounded-[32px] border border-white/85 bg-gradient-to-b from-[#EDF5FF]/85 via-[#F8FBFF]/92 to-[#E5F0FE]/75 px-4 py-7 shadow-[0_22px_50px_-32px_rgba(20,33,61,0.16)] backdrop-blur-md sm:px-7 sm:py-9 lg:px-10 lg:py-11">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              bottleHovered ? 'opacity-100' : 'opacity-85'
            }`}
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(255,255,255,0.95) 0%, rgba(220,234,251,0.36) 36%, rgba(220,234,251,0) 68%)',
            }}
          />

          {/* Desktop & Tablet (>= 768px): 2 Left Bubbles | Centred Bottle | 2 Right Bubbles */}
          <div className="relative z-10 hidden md:grid md:grid-cols-[minmax(0,1fr)_minmax(185px,230px)_minmax(0,1fr)] md:items-center md:gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(235px,285px)_minmax(0,1fr)]">
            <div className="flex flex-col justify-between gap-9 lg:gap-12">
              {renderCalloutBubble(0, 'left')}
              {renderCalloutBubble(2, 'left')}
            </div>

            {/* Central Authentic Bottle on Frosted-Glass Pedestal */}
            <div
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setBottleHovered(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') setBottleHovered(false);
              }}
              className="relative flex flex-col items-center justify-center px-2 py-2"
            >
              <div
                className={`relative z-10 flex h-[240px] w-[170px] items-end justify-center pb-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-[300px] lg:w-[220px] ${
                  bottleHovered ? '-translate-y-1 scale-[1.02]' : ''
                }`}
              >
                {product.image && !imgError ? (
                  <div className="flex h-full w-full items-end justify-center mix-blend-multiply [mask-image:radial-gradient(ellipse_78%_82%_at_50%_50%,black_64%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_78%_82%_at_50%_50%,black_64%,transparent_100%)]">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="max-h-full max-w-full object-contain mix-blend-multiply brightness-[1.08] contrast-[1.12]"
                    />
                  </div>
                ) : (
                  <div
                    role="img"
                    aria-label={`${product.brand} ${product.name}`}
                    className="flex h-44 w-32 items-center justify-center rounded-3xl border border-white/80 bg-[#DCEAFB]/45 px-3 text-center text-xs text-[#475875]"
                  >
                    {product.brand}
                  </div>
                )}
              </div>

              <div aria-hidden="true" className="relative -mt-7 flex flex-col items-center">
                <div
                  className={`h-8 w-44 rounded-[999px] border border-white/95 bg-gradient-to-b from-white/82 to-[#DCEAFB]/55 backdrop-blur-md transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-9 lg:w-52 ${
                    bottleHovered
                      ? 'shadow-[0_20px_36px_-14px_rgba(59,110,194,0.4),inset_0_1px_1px_rgba(255,255,255,0.95)]'
                      : 'shadow-[0_16px_30px_-14px_rgba(59,110,194,0.3),inset_0_1px_1px_rgba(255,255,255,0.95)]'
                  }`}
                />
                <div className="-mt-2 h-2.5 w-32 rounded-full bg-[#3B6EC2]/12 blur-md lg:w-36" />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-9 lg:gap-12">
              {renderCalloutBubble(1, 'right')}
              {renderCalloutBubble(3, 'right')}
            </div>
          </div>

          {/* Mobile (< 768px): Bottle on Pedestal + Clean 2×2 Interactive Grid */}
          <div className="relative z-10 flex flex-col items-center md:hidden">
            <div className="relative flex flex-col items-center justify-center">
              <div className="relative z-10 flex h-[215px] w-[170px] items-end justify-center pb-4 sm:h-[235px] sm:w-[190px]">
                {product.image && !imgError ? (
                  <div className="flex h-full w-full items-end justify-center mix-blend-multiply [mask-image:radial-gradient(ellipse_78%_82%_at_50%_50%,black_64%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_78%_82%_at_50%_50%,black_64%,transparent_100%)]">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="max-h-full max-w-full object-contain mix-blend-multiply brightness-[1.08] contrast-[1.12]"
                    />
                  </div>
                ) : (
                  <div
                    role="img"
                    aria-label={`${product.brand} ${product.name}`}
                    className="flex h-36 w-28 items-center justify-center rounded-3xl border border-white/80 bg-[#DCEAFB]/45 px-3 text-center text-xs text-[#475875]"
                  >
                    {product.brand}
                  </div>
                )}
              </div>

              <div aria-hidden="true" className="relative -mt-6 flex flex-col items-center">
                <div className="h-7 w-44 rounded-[999px] border border-white/95 bg-gradient-to-b from-white/82 to-[#DCEAFB]/55 shadow-[0_14px_26px_-12px_rgba(59,110,194,0.28),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-md" />
                <div className="-mt-1.5 h-2 w-32 rounded-full bg-[#3B6EC2]/12 blur-md" />
              </div>
            </div>

            <div className="mt-6 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
              {topIngredients.map((_, idx) => renderCalloutBubble(idx, 'mobile'))}
            </div>
          </div>

          <p className="relative z-10 mt-6 text-center text-[11.5px] text-[#475875]">
            {product.imageNote}
          </p>
        </div>

        {/* Selected Ingredient 5-Part Beginner Explanation Panel */}
        {activeBreakdown && (
          <section
            ref={inspectorRef}
            aria-label="Selected ingredient explanation"
            className="mt-7 rounded-[28px] border border-white/90 bg-white/88 p-6 shadow-[0_18px_44px_-28px_rgba(20,33,61,0.16)] backdrop-blur-md sm:p-8"
          >
            {/* Quick Ingredient Selector Tabs */}
            <div
              role="tablist"
              aria-label="Highlighted ingredients"
              className="flex flex-wrap items-center gap-2 border-b border-[#A9C9F5]/35 pb-5"
            >
              {topIngredients.map((ing, idx) => {
                const itemBreakdown = getBeginnerIngredientBreakdown(product, ing);
                const isSelected = safeSelectedIdx === idx;
                return (
                  <button
                    key={`${product.id}-tab-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIdx(idx)}
                    className={`min-h-10 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] ${
                      isSelected
                        ? 'bg-[#14213D] text-[#F8FBFF] shadow-sm'
                        : 'border border-[#A9C9F5]/55 bg-[#F8FBFF] text-[#14213D] hover:border-[#3B6EC2]/50 hover:bg-white'
                    }`}
                  >
                    {itemBreakdown.displayName}
                  </button>
                );
              })}
            </div>

            {/* 1. Ingredient Name & Verified Disclosure */}
            <div
              key={`${product.id}-detail-panel-${safeSelectedIdx}`}
              className="ingredient-crossfade mt-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
                    Ingredient {safeSelectedIdx + 1} of {topIngredients.length}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-normal text-[#14213D] sm:text-[1.85rem]">
                    {activeBreakdown.displayName}
                  </h2>
                </div>
                <p className="text-xs text-[#475875] tabular-nums">
                  {activeBreakdown.verifiedConcentration ? (
                    <>
                      Officially disclosed strength:{' '}
                      <span className={`font-semibold ${activeTheme.pctText}`}>
                        {activeBreakdown.verifiedConcentration}
                      </span>
                    </>
                  ) : (
                    'Exact concentration not publicly disclosed by brand'
                  )}
                </p>
              </div>

              <p className="mt-2 text-xs text-[#475875]">
                <span className="font-semibold text-[#14213D]">INCI label name: </span>
                {activeBreakdown.inciName}
              </p>

              {/* 2–5. Structured Beginner-Friendly Breakdown */}
              <div
                className={`mt-6 grid grid-cols-1 gap-6 rounded-2xl border p-5 sm:p-6 md:grid-cols-2 ${activeTheme.panelTint} ${activeTheme.panelBorder}`}
              >
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#14213D]">
                    What it does
                  </h3>
                  <p className="mt-2 text-sm leading-[1.68] text-[#14213D]/90">
                    {activeBreakdown.whatItDoes}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#14213D]">
                    Why it is used in this formula
                  </h3>
                  <p className="mt-2 text-sm leading-[1.68] text-[#14213D]/90">
                    {activeBreakdown.whyUsed}
                  </p>
                </div>

                <div className="border-t border-[#14213D]/10 pt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0D9488]">
                    Potential benefits
                  </h3>
                  <p className="mt-2 text-sm leading-[1.68] text-[#14213D]/90">
                    {activeBreakdown.potentialBenefits}
                  </p>
                </div>

                <div className="border-t border-[#14213D]/10 pt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#92400E]">
                    Limitations &amp; precautions
                  </h3>
                  <p className="mt-2 text-sm leading-[1.68] text-[#14213D]/90">
                    {activeBreakdown.limitationsOrPrecautions}
                  </p>
                </div>
              </div>

              {/* Collapsible Full Verified INCI List */}
              <div className="mt-6 border-t border-[#A9C9F5]/35 pt-5">
                <button
                  type="button"
                  onClick={() => setShowFullInci((prev) => !prev)}
                  aria-expanded={showFullInci}
                  className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[#3B6EC2] hover:text-[#14213D] cursor-pointer"
                >
                  <span>
                    {showFullInci
                      ? 'Hide full verified ingredient list (INCI)'
                      : 'View full verified ingredient list (INCI)'}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      showFullInci ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>

                {showFullInci && (
                  <div className="accordion-reveal mt-3 rounded-2xl border border-[#A9C9F5]/35 bg-[#F8FBFF] p-4 text-xs leading-relaxed text-[#475875]">
                    <p className="text-[#14213D]">{product.fullIngredientList}</p>
                    <p className="mt-2.5 text-[#475875]">{product.ingredientDisclosureNote}</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Stage Footer Controls — Single Clear Primary CTA */}
        <div className="mt-10 flex flex-col-reverse items-stretch justify-between gap-4 border-t border-[#A9C9F5]/40 pt-7 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onBackToDiscover}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#A9C9F5]/60 bg-white/85 px-5 py-2.5 text-xs font-medium text-[#14213D] whitespace-nowrap transition-colors hover:border-[#3B6EC2]/50 hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#3B6EC2]" strokeWidth={1.9} aria-hidden="true" />
            <span>Back to Discover</span>
          </button>

          <button
            type="button"
            onClick={onProceedToSkinFit}
            className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#14213D] px-7 py-3 text-sm font-medium text-[#F8FBFF] shadow-[0_16px_34px_-14px_rgba(20,33,61,0.45)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3B6EC2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
          >
            <span>Check my skin fit</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              strokeWidth={1.9}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
