import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Ban,
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Droplets,
  ExternalLink,
  Feather,
  Layers,
  ShieldAlert,
  Target,
  Wind,
} from 'lucide-react';
import { Product } from '../../types/skincare';
import { formatInr } from '../../data/products';
import { ProductImage } from '../ProductImage';
import { RouteView } from '../Header';
import {
  extractVerifiedPercentage,
  formatIngredientTitle,
  getBestSkinMatches,
  getIngredientShortTakeaway,
  getPauseOrPatchTestTriggers,
  getProductQuickOverview,
  getThreeStepRoutine,
} from './productStoryHelpers';
import {
  CLARITY_CONCERNS,
  CLARITY_SKIN_TYPES,
  ClaritySkinConcern,
  ClaritySkinType,
  ConcernAlignmentStatus,
  LegacyClaritySkinConcern,
  LegacyClaritySkinType,
  SuitabilityVerdict,
  evaluateSkinFit,
  normalizeSkinFitSelection,
} from '../../data/clarityEngine';

/* ─── SLIDE 01 — MEET THE PRODUCT ──────────────────────────────────────────── */

interface SlideMeetProps {
  product: Product;
  onGoNext: () => void;
}

export function SlideMeetProduct({ product, onGoNext }: SlideMeetProps) {
  const overview = getProductQuickOverview(product);

  return (
    <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:items-center lg:gap-12">
      {/* Left: Prominent Authentic Product Photograph */}
      <div className="lg:col-span-6">
        <div className="overflow-hidden rounded-[30px] border border-[#A9C9F5]/45 bg-white/82 shadow-[0_24px_50px_-28px_rgba(20,33,61,0.16)]">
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
            className="aspect-[4/4.05] w-full"
          />
        </div>
        {product.image && (
          <p className="mt-3 px-1 text-xs leading-relaxed text-[#475875]">{product.imageNote}</p>
        )}
      </div>

      {/* Right: Quick Discovery Overview */}
      <div className="lg:col-span-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#475875]">
          <span className="font-semibold text-[#3B6EC2]">{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>{product.brandOrigin} brand</span>
        </div>

        <h1 className="balance-text mt-3 font-serif text-3xl font-light leading-[1.14] tracking-[-0.015em] text-[#14213D] sm:text-4xl lg:text-[2.6rem]">
          {product.name}
        </h1>

        {/* Clean MRP & Pack Size Reference */}
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2.5">
          <span className="inline-flex items-baseline gap-1.5 rounded-full border border-[#A9C9F5]/55 bg-white/85 px-3.5 py-1.5 text-[#14213D]">
            <span className="font-serif text-lg font-normal leading-none tabular-nums">
              {formatInr(product.priceInr)}
            </span>
            <span className="text-[11px] font-medium text-[#475875]">MRP</span>
          </span>
          <span className="text-xs font-medium text-[#475875]">{product.packSize}</span>
        </div>

        {/* Punchy, Factual One-Line Description */}
        <p className="mt-5 text-[16px] leading-[1.65] text-[#14213D]">{overview.oneLiner}</p>

        {/* Three Compact At-a-Glance Visual Highlights */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {/* 1. Main Benefit / Intended Purpose */}
          <div className="flex flex-col rounded-2xl border border-[#A9C9F5]/45 bg-white/82 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#DCEAFB]/80 text-[#3B6EC2]">
                <Target className="h-3.5 w-3.5" strokeWidth={1.9} />
              </span>
              <span className="text-[11px] font-semibold text-[#475875]">Purpose</span>
            </div>
            <p className="mt-2.5 text-[13px] font-semibold leading-snug text-[#14213D]">
              {overview.purpose}
            </p>
          </div>

          {/* 2. Texture or Finish */}
          <div className="flex flex-col rounded-2xl border border-[#A9C9F5]/45 bg-white/82 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#DCEAFB]/80 text-[#3B6EC2]">
                <Feather className="h-3.5 w-3.5" strokeWidth={1.9} />
              </span>
              <span className="text-[11px] font-semibold text-[#475875]">Texture</span>
            </div>
            <p className="mt-2.5 text-[13px] font-semibold leading-snug text-[#14213D]">
              {overview.texture}
            </p>
          </div>

          {/* 3. Fragrance Status */}
          <div
            className={`flex flex-col rounded-2xl border p-4 backdrop-blur-sm ${
              product.fragranceFree
                ? 'border-[#0D9488]/25 bg-[#E6F6F4]/55'
                : 'border-[#E11D48]/22 bg-[#FFF4F6]/80'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${
                  product.fragranceFree
                    ? 'bg-[#0D9488]/15 text-[#0D9488]'
                    : 'bg-[#E11D48]/12 text-[#E11D48]'
                }`}
              >
                {product.fragranceFree ? (
                  <Wind className="h-3.5 w-3.5" strokeWidth={1.9} />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" strokeWidth={1.9} />
                )}
              </span>
              <span className="text-[11px] font-semibold text-[#475875]">Fragrance</span>
            </div>
            <p
              className={`mt-2.5 text-[13px] font-semibold leading-snug ${
                product.fragranceFree ? 'text-[#0D9488]' : 'text-[#E11D48]'
              }`}
            >
              {overview.fragranceLabel}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#475875]">
              {overview.fragranceDetail}
            </p>
          </div>
        </div>

        {/* Clean Unboxed Skin Concerns & Price Context */}
        <div className="mt-6 space-y-2.5 border-t border-[#A9C9F5]/35 pt-4 text-xs text-[#475875]">
          <p>
            <span className="font-semibold text-[#14213D]">Addresses: </span>
            {product.skinConcerns.join(' · ')}
          </p>
          <p className="leading-relaxed">{product.priceNote}</p>
        </div>

        {/* Clean Story Progression Trigger */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onGoNext}
            className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#14213D] px-6 py-2.5 text-xs font-medium text-[#F8FBFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#3B6EC2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
          >
            <span>See what&apos;s inside</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              strokeWidth={1.9}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── SLIDE 02 — WHAT'S INSIDE? ────────────────────────────────────────────── */

interface SlideWhatsInsideProps {
  product: Product;
}

interface PastelBubbleTheme {
  bubbleBg: string;
  bubbleRing: string;
  hoverRing: string;
  activeRing: string;
  dotColor: string;
  pointerStroke: string;
  pointerActiveStroke: string;
  cardHighlightBg: string;
  cardHighlightBorder: string;
  pctBg: string;
  pctText: string;
}

const PASTEL_BUBBLE_THEMES: readonly PastelBubbleTheme[] = [
  // 0: Soft Sky Blue (Top-Left)
  {
    bubbleBg: 'bg-[#E7F3FF]/82 hover:bg-[#DCEEFF]/95',
    bubbleRing: 'ring-1 ring-[#9CC4F5]/45',
    hoverRing:
      'ring-2 ring-[#3B6EC2]/50 shadow-[0_20px_38px_-20px_rgba(59,110,194,0.36)]',
    activeRing:
      'ring-2 ring-[#3B6EC2]/70 shadow-[0_22px_42px_-20px_rgba(59,110,194,0.42)]',
    dotColor: '#3B6EC2',
    pointerStroke: '#7EA9E3',
    pointerActiveStroke: '#3B6EC2',
    cardHighlightBg: 'bg-[#EEF6FF]/92',
    cardHighlightBorder: 'border-[#3B6EC2]/50 ring-1 ring-[#3B6EC2]/25',
    pctBg: 'bg-[#DCEAFB]/80',
    pctText: 'text-[#2555A8]',
  },
  // 1: Soft Mint (Top-Right)
  {
    bubbleBg: 'bg-[#E3F7F2]/82 hover:bg-[#D5F2EA]/95',
    bubbleRing: 'ring-1 ring-[#7ED4C5]/45',
    hoverRing:
      'ring-2 ring-[#0D9488]/48 shadow-[0_20px_38px_-20px_rgba(13,148,136,0.32)]',
    activeRing:
      'ring-2 ring-[#0D9488]/68 shadow-[0_22px_42px_-20px_rgba(13,148,136,0.38)]',
    dotColor: '#0D9488',
    pointerStroke: '#62BCAD',
    pointerActiveStroke: '#0D9488',
    cardHighlightBg: 'bg-[#EAF9F5]/92',
    cardHighlightBorder: 'border-[#0D9488]/50 ring-1 ring-[#0D9488]/25',
    pctBg: 'bg-[#D7F3EC]/85',
    pctText: 'text-[#0B7A70]',
  },
  // 2: Warm Peach (Bottom-Left)
  {
    bubbleBg: 'bg-[#FFF1E6]/85 hover:bg-[#FFE6D4]/95',
    bubbleRing: 'ring-1 ring-[#F0BF98]/48',
    hoverRing:
      'ring-2 ring-[#C26B2B]/46 shadow-[0_20px_38px_-20px_rgba(194,107,43,0.3)]',
    activeRing:
      'ring-2 ring-[#C26B2B]/65 shadow-[0_22px_42px_-20px_rgba(194,107,43,0.36)]',
    dotColor: '#C26B2B',
    pointerStroke: '#DDA173',
    pointerActiveStroke: '#C26B2B',
    cardHighlightBg: 'bg-[#FFF5EE]/94',
    cardHighlightBorder: 'border-[#D98245]/50 ring-1 ring-[#D98245]/25',
    pctBg: 'bg-[#FDE6D4]/90',
    pctText: 'text-[#A2521B]',
  },
  // 3: Soft Lavender (Bottom-Right)
  {
    bubbleBg: 'bg-[#F1ECFF]/85 hover:bg-[#E6DFFF]/95',
    bubbleRing: 'ring-1 ring-[#C5B5F0]/48',
    hoverRing:
      'ring-2 ring-[#6D54B5]/46 shadow-[0_20px_38px_-20px_rgba(109,84,181,0.3)]',
    activeRing:
      'ring-2 ring-[#6D54B5]/65 shadow-[0_22px_42px_-20px_rgba(109,84,181,0.36)]',
    dotColor: '#6D54B5',
    pointerStroke: '#A593DE',
    pointerActiveStroke: '#6D54B5',
    cardHighlightBg: 'bg-[#F5F2FF]/94',
    cardHighlightBorder: 'border-[#7E66C4]/50 ring-1 ring-[#7E66C4]/25',
    pctBg: 'bg-[#E6DFFA]/90',
    pctText: 'text-[#5A42A3]',
  },
] as const;

const BUBBLE_FLOAT_TIMING = [
  { duration: '5.4s', delay: '0.55s' },
  { duration: '6.1s', delay: '0.95s' },
  { duration: '6.4s', delay: '1.25s' },
  { duration: '5.7s', delay: '0.75s' },
] as const;

export function SlideWhatsInside({ product }: SlideWhatsInsideProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [bottleHovered, setBottleHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const detailRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    setSelectedIdx(null);
    setHoveredIdx(null);
    setBottleHovered(false);
    setImgError(false);
  }, [product.id]);

  const topIngredients = product.keyIngredients.slice(0, 4);

  const handleSelectIngredient = (index: number, shouldScroll: boolean) => {
    setSelectedIdx(index);
    if (shouldScroll) {
      const target = detailRefs.current[index];
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
    // Path drawn outward from the centre bottle endpoint toward the bubble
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

    const drawDelay = `${110 + index * 100}ms`;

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
          style={{ animationDelay: drawDelay }}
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

    const theme = PASTEL_BUBBLE_THEMES[index % PASTEL_BUBBLE_THEMES.length];
    const floatTiming = BUBBLE_FLOAT_TIMING[index % BUBBLE_FLOAT_TIMING.length];
    const verifiedPct = extractVerifiedPercentage(item.name);
    const displayTitle = formatIngredientTitle(item.name, verifiedPct);
    const shortTakeaway = getIngredientShortTakeaway(product, item);
    const isActive = selectedIdx === index;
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
        key={`${product.id}-bubble-${side}-${index}`}
        className={`${bloomClass} group/node relative flex items-center ${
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
            onClick={() => handleSelectIngredient(index, true)}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setHoveredIdx(index);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') {
                setHoveredIdx((prev) => (prev === index ? null : prev));
              }
            }}
            aria-pressed={isActive}
            aria-label={`${displayTitle}${verifiedPct ? ` (${verifiedPct})` : ''}: ${shortTakeaway}. View full science details below.`}
            className={`relative flex w-full flex-col justify-center rounded-[28px] border border-white/90 px-4 py-4 text-left backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] md:px-5 md:py-4 lg:px-5 lg:py-4.5 ${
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
                {displayTitle}
              </p>
              {verifiedPct && (
                <span
                  className={`shrink-0 text-[12px] font-semibold leading-none tabular-nums ${theme.pctText}`}
                >
                  {verifiedPct}
                </span>
              )}
            </div>
            <p className="mt-1.5 text-[12px] leading-[1.48] text-[#334155] sm:text-[13px] lg:text-[13.5px]">
              {shortTakeaway}
            </p>
          </button>
        </div>

        {side !== 'mobile' &&
          renderRadialConnector(index, side, isTop, theme, isHighlighted, isDimmed)}
      </div>
    );
  };

  return (
    <div>
      {/* Slide Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
          02 · What&apos;s Inside?
        </p>
        <h2 className="balance-text mt-2 font-serif text-3xl font-light text-[#14213D] sm:text-4xl">
          Key ingredients at a glance
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#475875]">
          Explore the four core ingredients around {product.brand} {product.name}, or select any
          bubble to inspect its INCI name, concentration, and clinical notes below.
        </p>
      </div>

      {/* Radial Ingredient Mind-Map: Central Bottle on Frosted Pedestal + 4 Pastel Bubbles */}
      <div className="relative mt-7 overflow-hidden rounded-[32px] border border-white/85 bg-gradient-to-b from-[#EDF5FF]/85 via-[#F8FBFF]/92 to-[#E5F0FE]/75 px-4 py-7 shadow-[0_22px_50px_-32px_rgba(20,33,61,0.16)] backdrop-blur-md sm:px-7 sm:py-9 lg:px-10 lg:py-11">
        {/* Soft Directional Atmospheric Halo Behind Central Pedestal */}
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
          {/* Left Column: Sky Blue (Top) & Warm Peach (Bottom) */}
          <div className="flex flex-col justify-between gap-9 lg:gap-12">
            {renderCalloutBubble(0, 'left')}
            {renderCalloutBubble(2, 'left')}
          </div>

          {/* Centre Column: Product Bottle on Frosted-Glass Pedestal */}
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
                  aria-label={`${product.brand} ${product.name} — original product photograph unavailable`}
                  className="flex h-44 w-32 items-center justify-center rounded-3xl border border-white/80 bg-[#DCEAFB]/45 px-3 text-center text-xs text-[#475875]"
                >
                  {product.brand}
                </div>
              )}
            </div>

            {/* Subtle Frosted-Glass Pedestal */}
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

          {/* Right Column: Mint (Top) & Lavender (Bottom) */}
          <div className="flex flex-col justify-between gap-9 lg:gap-12">
            {renderCalloutBubble(1, 'right')}
            {renderCalloutBubble(3, 'right')}
          </div>
        </div>

        {/* Mobile (< 768px): Bottle First on Pedestal, Followed by Clean 2×2 Grid Without Cluttered Connectors */}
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
                  aria-label={`${product.brand} ${product.name} — original product photograph unavailable`}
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

          <div className="mt-6 grid w-full grid-cols-2 gap-3 sm:gap-4">
            {topIngredients.map((_, idx) => renderCalloutBubble(idx, 'mobile'))}
          </div>
        </div>
      </div>

      {/* Bottom Detailed Breakdown Panel: Inside [Brand]'s Formula */}
      <section
        aria-label={`Inside ${product.brand}'s Formula`}
        className="mt-7 rounded-[28px] border border-white/90 bg-white/86 p-6 shadow-[0_18px_44px_-28px_rgba(20,33,61,0.16)] backdrop-blur-md sm:p-8"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#A9C9F5]/35 pb-5">
          <div>
            <h3 className="font-serif text-2xl font-light text-[#14213D] sm:text-[1.65rem]">
              Inside {product.brand}&apos;s Formula
            </h3>
            <p className="mt-1 text-xs text-[#475875]">
              Full INCI disclosures, verified concentrations, and independent evidence notes.
            </p>
          </div>
          {selectedIdx !== null && (
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              className="text-xs font-medium text-[#3B6EC2] underline underline-offset-4 hover:text-[#14213D] cursor-pointer"
            >
              Clear highlight
            </button>
          )}
        </div>

        {/* 4-Column Detailed Ingredient Science Breakdown */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {product.keyIngredients.map((item, idx) => {
            const theme = PASTEL_BUBBLE_THEMES[idx % PASTEL_BUBBLE_THEMES.length];
            const verifiedPct = extractVerifiedPercentage(item.name);
            const displayTitle = formatIngredientTitle(item.name, verifiedPct);
            const isHighlighted = selectedIdx === idx;
            const isPeerDimmed = selectedIdx !== null && selectedIdx !== idx;

            return (
              <article
                key={`${product.id}-detail-${idx}`}
                ref={(el) => {
                  detailRefs.current[idx] = el;
                }}
                onClick={() => handleSelectIngredient(idx, false)}
                className={`flex flex-col rounded-2xl border p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer sm:p-5 ${
                  isHighlighted
                    ? `-translate-y-1 ${theme.cardHighlightBg} ${theme.cardHighlightBorder} shadow-[0_18px_36px_-22px_rgba(20,33,61,0.24)]`
                    : `border-[#A9C9F5]/35 bg-[#F8FBFF]/65 hover:-translate-y-0.5 hover:border-[#A9C9F5]/75 hover:bg-white/95 ${
                        isPeerDimmed ? 'opacity-80 hover:opacity-100' : 'opacity-100'
                      }`
                }`}
              >
                {/* Color-Coded Dot + Concentration Percentage */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHighlighted ? 'scale-125' : ''
                    }`}
                    style={{ backgroundColor: theme.dotColor }}
                  />
                  {verifiedPct ? (
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums ${theme.pctBg} ${theme.pctText}`}
                    >
                      {verifiedPct}
                    </span>
                  ) : (
                    <span className="text-[11px] text-[#475875]/80">% undisclosed</span>
                  )}
                </div>

                {/* Ingredient Name & Role */}
                <h4 className="mt-3 font-serif text-[1.08rem] font-medium leading-snug text-[#14213D]">
                  {displayTitle}
                </h4>
                <p className="mt-1 text-[11.5px] font-medium text-[#0D9488]">{item.role}</p>

                {/* INCI Label Name */}
                {item.inciName && (
                  <p className="mt-3 border-t border-[#A9C9F5]/25 pt-2.5 text-[11.5px] leading-relaxed text-[#475875]">
                    <span className="font-semibold text-[#14213D]">INCI: </span>
                    {item.inciName}
                  </p>
                )}

                {/* Plain-English Mechanism */}
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#14213D]/90">
                  {item.plainExplanation}
                </p>

                {/* Full Clinical Evidence & Limitations Note */}
                <div className="mt-auto pt-3">
                  <p className="border-t border-[#A9C9F5]/25 pt-2.5 text-[11.5px] leading-relaxed text-[#475875]">
                    <span className="font-semibold text-[#3B6EC2]">Evidence &amp; limits: </span>
                    {item.evidenceNote}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Preserved Distinction: Manufacturer Intent vs Independent Evidence */}
        <div className="mt-7 grid grid-cols-1 gap-5 border-t border-[#A9C9F5]/35 pt-6 md:grid-cols-2 md:gap-8">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
              What the brand says (Manufacturer intent)
            </p>
            <p className="mt-1.5 text-[13.5px] leading-[1.68] text-[#14213D]/90">
              {product.purpose.manufacturerIntent}
            </p>
          </div>
          <div className="border-t border-[#A9C9F5]/30 pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
            <p className="text-xs font-semibold tracking-wide text-[#0D9488]">
              What independent evidence suggests
            </p>
            <p className="mt-1.5 text-[13.5px] leading-[1.68] text-[#14213D]/90">
              {product.purpose.evidencePerspective}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ─── SLIDE 03 — SKIN FIT ──────────────────────────────────────────────────── */

interface SlideSkinFitProps {
  product: Product;
  selectedSkinType?: ClaritySkinType | LegacyClaritySkinType | null;
  onSelectSkinType?: (skinType: ClaritySkinType | null) => void;
  selectedConcerns?: readonly (ClaritySkinConcern | LegacyClaritySkinConcern)[];
  onSelectConcerns?: (concerns: ClaritySkinConcern[]) => void;
}

function getVerdictBadgeStyle(verdict: SuitabilityVerdict): string {
  switch (verdict) {
    case 'Likely well-suited':
      return 'bg-[#E3F6F3] text-[#0D9488] ring-1 ring-[#0D9488]/25';
    case 'May suit with care':
      return 'bg-[#EEF4FD] text-[#3B6EC2] ring-1 ring-[#3B6EC2]/25';
    case 'May not be the best fit':
      return 'bg-[#FFF3E0] text-[#92400E] ring-1 ring-[#E7BA7B]/55';
    case 'Evidence limited':
    default:
      return 'bg-[#F1F5F9] text-[#475875] ring-1 ring-[#94A3B8]/35';
  }
}

function getConcernStatusBadgeStyle(status: ConcernAlignmentStatus): string {
  switch (status) {
    case 'Direct ingredient support':
      return 'bg-[#E3F6F3] text-[#0D9488] ring-1 ring-[#0D9488]/20';
    case 'Indirect or supportive only':
      return 'bg-[#EEF4FD] text-[#3B6EC2] ring-1 ring-[#3B6EC2]/20';
    case 'Insufficient evidence':
    default:
      return 'bg-[#F1F5F9] text-[#475875] ring-1 ring-[#94A3B8]/30';
  }
}

export function SlideSkinFit({
  product,
  selectedSkinType,
  onSelectSkinType,
  selectedConcerns,
  onSelectConcerns,
}: SlideSkinFitProps) {
  const bestMatches = getBestSkinMatches(product);
  const pauseTriggers = getPauseOrPatchTestTriggers(product);
  const [selectedMatchIdx, setSelectedMatchIdx] = useState<number | null>(null);
  const [localSkinType, setLocalSkinType] = useState<ClaritySkinType | null>(null);
  const [localConcerns, setLocalConcerns] = useState<ClaritySkinConcern[]>([]);

  const rawSkinType = selectedSkinType !== undefined ? selectedSkinType : localSkinType;
  const rawConcerns = selectedConcerns !== undefined ? selectedConcerns : localConcerns;
  const setSkinType = onSelectSkinType ?? setLocalSkinType;
  const setConcerns = onSelectConcerns ?? setLocalConcerns;

  const { skinType: activeSkinType, concerns: activeConcerns } = normalizeSkinFitSelection(
    rawSkinType,
    rawConcerns
  );
  const hadLegacySkinType = rawSkinType !== null && rawSkinType !== activeSkinType;

  useEffect(() => {
    setSelectedMatchIdx(null);
  }, [product.id]);

  const hasAnySelection = activeSkinType !== null || activeConcerns.length > 0;
  const evaluation = hasAnySelection
    ? evaluateSkinFit(product, activeSkinType, activeConcerns)
    : null;

  const handleToggleSkinType = (skinType: ClaritySkinType) => {
    setSkinType(activeSkinType === skinType ? null : skinType);
    if (hadLegacySkinType) {
      setConcerns(activeConcerns);
    }
  };

  const handleToggleConcern = (concern: ClaritySkinConcern) => {
    const nextConcerns = activeConcerns.includes(concern)
      ? activeConcerns.filter((item) => item !== concern)
      : [...activeConcerns, concern];
    setConcerns(nextConcerns);
    if (hadLegacySkinType) {
      setSkinType(null);
    }
  };

  return (
    <div>
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">03 · Skin Fit</p>
        <h2 className="balance-text mt-2 font-serif text-3xl font-light text-[#14213D] sm:text-4xl">
          Who this formula suits best
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#475875]">
          The {bestMatches.length} skin profiles best matched to {product.brand} {product.name},
          grounded directly in its active ingredients and base texture. Select your profile for a
          tailored routine tip, or check fit for your specific skin type and concern below.
        </p>
      </div>

      {/* Direct 2-Column or 3-Column Interactive Frosted-Glass Best-Match Grid */}
      <div
        className={`mt-7 grid grid-cols-1 gap-5 ${
          bestMatches.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
        }`}
      >
        {bestMatches.map((match, index) => {
          const isSelected = selectedMatchIdx === index;
          const isUnselected = selectedMatchIdx !== null && selectedMatchIdx !== index;

          return (
            <div
              key={`${product.id}-fit-${match.skinTypeLabel}`}
              className="card-fade-up flex"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedMatchIdx((prev) => (prev === index ? null : index))
                }
                aria-pressed={isSelected}
                aria-expanded={isSelected}
                className={`group flex w-full flex-col rounded-[26px] border p-6 text-left backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] ${
                  isSelected
                    ? '-translate-y-1.5 border-[#0D9488]/45 bg-gradient-to-b from-[#EEFBF8]/95 via-white/95 to-[#F3F8FF]/95 shadow-[0_24px_48px_-26px_rgba(13,148,136,0.3)] ring-1 ring-[#0D9488]/20'
                    : `border-white/90 bg-white/86 shadow-[0_16px_38px_-28px_rgba(20,33,61,0.16)] hover:-translate-y-1.5 hover:border-[#3B6EC2]/45 hover:bg-white/95 hover:shadow-[0_24px_46px_-26px_rgba(59,110,194,0.26)] ${
                        isUnselected ? 'opacity-80 hover:opacity-100' : 'opacity-100'
                      }`
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isSelected
                        ? 'bg-[#14213D] text-[#F8FBFF] shadow-[0_8px_20px_-10px_rgba(20,33,61,0.45)]'
                        : 'bg-[#E3F6F3] text-[#0D9488] ring-1 ring-[#0D9488]/20 group-hover:bg-[#D5F2EC]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <span>Your Skin Profile</span>
                        <Check className="h-3.5 w-3.5 text-[#5EEAD4]" strokeWidth={2.5} aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                        <span>Best Match</span>
                      </>
                    )}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-[1.35rem] font-normal leading-snug text-[#14213D] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#14213D]">
                  {match.skinTypeLabel}
                </h3>

                <p className="mt-2.5 text-[14px] leading-[1.68] text-[#475875]">
                  {match.explanation}
                </p>

                {/* Smoothly Expandable Product-Specific 1-Line Clinical Tip */}
                <div className="mt-auto">
                  <div
                    className={`grid transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isSelected
                        ? 'grid-rows-[1fr] pt-4 opacity-100'
                        : 'grid-rows-[0fr] pt-0 opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-[#0D9488]/20 pt-3.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0D9488]">
                          Tailored tip
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#14213D]">
                          {match.tip}
                        </p>
                      </div>
                    </div>
                  </div>

                  {!isSelected && (
                    <p className="pt-4 text-[11.5px] font-medium text-[#3B6EC2]/80 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#3B6EC2]">
                      Select if this matches your skin
                    </p>
                  )}
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Interactive Stage 03: Personalised Skin Type & Concern Fit Assessment */}
      <section
        aria-label="Check skin fit for your skin type and concern"
        className="mt-7 rounded-[28px] border border-white/90 bg-white/86 p-6 shadow-[0_20px_44px_-30px_rgba(20,33,61,0.18)] backdrop-blur-md sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B6EC2]">
              Check Your Skin Fit
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-light text-[#14213D]">
              Evaluate {product.brand} {product.name} for your skin
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#475875]">
              Choose your primary skin type first, then select any skin conditions or concerns that
              apply—for example, Combination skin that is also Acne-prone, Dehydrated, or Sensitive.
              Both sections work independently and update guidance strictly from this
              formula&apos;s verified ingredients and disclosures.
            </p>
          </div>

          {hasAnySelection && (
            <button
              type="button"
              onClick={() => {
                setSkinType(null);
                setConcerns([]);
              }}
              className="inline-flex min-h-9 items-center rounded-full border border-[#A9C9F5]/65 bg-[#F8FBFF] px-3.5 py-1.5 text-xs font-medium text-[#475875] transition-colors hover:border-[#3B6EC2]/45 hover:text-[#14213D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
            >
              Clear selections
            </button>
          )}
        </div>

        {/* Two Distinct Independent Selectors */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* A. Skin Type — choose one (Single-Select Primary Skin Types) */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-[#14213D]">
                A. Skin Type — choose one
              </p>
              {activeSkinType && (
                <span className="text-[11.5px] font-medium text-[#3B6EC2]">
                  Selected: {activeSkinType}
                </span>
              )}
            </div>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#475875]">
              Your primary baseline oil level (single-select).
            </p>
            <div
              role="group"
              aria-label="Skin Type — choose one"
              className="mt-3 flex flex-wrap gap-2"
            >
              {CLARITY_SKIN_TYPES.map((option) => {
                const isActive = activeSkinType === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    title={option.helper}
                    aria-pressed={isActive}
                    onClick={() => handleToggleSkinType(option.id)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] ${
                      isActive
                        ? 'border-[#14213D] bg-[#14213D] text-[#F8FBFF] shadow-[0_8px_20px_-10px_rgba(20,33,61,0.45)]'
                        : 'border-[#A9C9F5]/65 bg-[#F8FBFF]/90 text-[#14213D] hover:border-[#3B6EC2]/60 hover:bg-[#EEF4FD]'
                    }`}
                  >
                    {isActive && (
                      <Check className="h-3.5 w-3.5 text-[#A9C9F5]" strokeWidth={2.4} aria-hidden="true" />
                    )}
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* B. Skin Concerns — Select all that apply (Multi-Select Conditions & Concerns) */}
          <div className="border-t border-[#A9C9F5]/30 pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-[#14213D]">
                B. Skin Concerns — Select all that apply
              </p>
              {activeConcerns.length > 0 && (
                <span className="text-[11.5px] font-medium text-[#0D9488]">
                  {activeConcerns.length} selected
                </span>
              )}
            </div>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#475875]">
              Conditions and goals that can overlap with any primary skin type (multi-select).
            </p>
            <div
              role="group"
              aria-label="Skin Concerns — Select all that apply"
              className="mt-3 flex flex-wrap gap-2"
            >
              {CLARITY_CONCERNS.map((option) => {
                const isActive = activeConcerns.includes(option.id);
                return (
                  <button
                    key={option.id}
                    type="button"
                    title={option.helper}
                    aria-pressed={isActive}
                    onClick={() => handleToggleConcern(option.id)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] ${
                      isActive
                        ? 'border-[#0D9488] bg-[#0D9488] text-white shadow-[0_8px_20px_-10px_rgba(13,148,136,0.45)]'
                        : 'border-[#A9C9F5]/65 bg-[#F8FBFF]/90 text-[#14213D] hover:border-[#0D9488]/55 hover:bg-[#EEFBF8]'
                    }`}
                  >
                    {isActive && (
                      <Check className="h-3.5 w-3.5 text-[#CCFBF1]" strokeWidth={2.4} aria-hidden="true" />
                    )}
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Dynamic Product Guidance */}
        <div aria-live="polite" className="mt-6 border-t border-[#A9C9F5]/35 pt-6">
          {!evaluation ? (
            <div className="rounded-2xl border border-dashed border-[#A9C9F5]/70 bg-[#F8FBFF]/80 px-5 py-6 text-center">
              <p className="text-sm font-medium text-[#14213D]">
                Select a skin type, one or more skin concerns, or both to inspect formula-specific
                guidance
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#475875]">
                Your selections stay with you as you move between slides or inspect another product
                in the catalogue.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#475875]">
                  <span className="font-semibold text-[#14213D]">Active profile:</span>
                  {activeSkinType && (
                    <span className="rounded-full bg-[#EEF4FD] px-3 py-0.5 font-medium text-[#14213D]">
                      {activeSkinType} skin
                    </span>
                  )}
                  {activeConcerns.map((concern) => (
                    <span
                      key={concern}
                      className="rounded-full bg-[#E3F6F3] px-3 py-0.5 font-medium text-[#0F766E]"
                    >
                      {concern}
                    </span>
                  ))}
                </div>
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-[11.5px] font-semibold ${getVerdictBadgeStyle(
                    evaluation.verdict
                  )}`}
                >
                  {evaluation.verdict}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                {/* POTENTIAL SUITABILITY */}
                <div className="flex flex-col rounded-2xl border border-[#A9C9F5]/45 bg-[#F8FBFF]/92 p-5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#DCEAFB]/80 text-[#3B6EC2]">
                      <Target className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#3B6EC2]">
                      Potential Suitability
                    </h4>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-[1.68] text-[#14213D]">
                    {evaluation.potentialSuitability}
                  </p>
                  <p className="mt-auto border-t border-[#A9C9F5]/30 pt-3 text-xs leading-relaxed text-[#475875]">
                    {evaluation.balancedSummary}
                  </p>
                </div>

                {/* INGREDIENT RELEVANCE (PER-CONCERN BREAKDOWN) */}
                <div className="flex flex-col rounded-2xl border border-[#A9C9F5]/45 bg-[#F8FBFF]/92 p-5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#E3F6F3] text-[#0D9488]">
                      <Droplets className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#0D9488]">
                      Ingredient Relevance
                    </h4>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-[1.65] text-[#14213D]">
                    {evaluation.concernAlignmentNote}
                  </p>

                  {evaluation.concernAssessments.length > 0 ? (
                    <div className="mt-3.5 space-y-3 border-t border-[#A9C9F5]/30 pt-3.5">
                      {evaluation.concernAssessments.map((assessment) => (
                        <div
                          key={`${product.id}-fit-concern-${assessment.concern}`}
                          className="rounded-xl border border-white bg-white/92 p-3.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="text-xs font-semibold text-[#14213D]">
                              {assessment.concern}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${getConcernStatusBadgeStyle(
                                assessment.status
                              )}`}
                            >
                              {assessment.status}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#475875]">
                            {assessment.explanation}
                          </p>
                          {assessment.relevantIngredients.length > 0 ? (
                            <ul className="mt-2 space-y-1.5 border-t border-[#A9C9F5]/25 pt-2">
                              {assessment.relevantIngredients.map((item) => (
                                <li
                                  key={`${product.id}-${assessment.concern}-${item.ingredientName}`}
                                  className="text-[11.5px] leading-relaxed text-[#14213D]"
                                >
                                  <span className="font-semibold">{item.ingredientName}</span>
                                  {item.verifiedConcentration && (
                                    <span className="ml-1.5 rounded-full bg-[#EEF4FD] px-1.5 py-0.5 text-[10px] font-semibold text-[#3B6EC2]">
                                      {item.verifiedConcentration}
                                    </span>
                                  )}
                                  <span className="text-[#475875]"> — {item.relevanceReason}</span>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                          <p className="mt-2 border-t border-[#A9C9F5]/20 pt-1.5 text-[11px] leading-relaxed text-[#475875]">
                            {assessment.evidenceLimitation}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : evaluation.ingredientRelevance.length > 0 ? (
                    <ul className="mt-3.5 space-y-2.5 border-t border-[#A9C9F5]/30 pt-3.5">
                      {evaluation.ingredientRelevance.map((item) => (
                        <li
                          key={`${product.id}-rel-${item.ingredientName}`}
                          className="rounded-xl border border-white bg-white/90 px-3.5 py-2.5"
                        >
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-semibold text-[#14213D]">
                              {item.ingredientName}
                            </span>
                            {item.verifiedConcentration && (
                              <span className="rounded-full bg-[#EEF4FD] px-2 py-0.5 text-[10.5px] font-semibold text-[#3B6EC2]">
                                {item.verifiedConcentration}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#475875]">
                            {item.relevanceReason}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                {/* THINGS TO CONSIDER */}
                <div className="flex flex-col rounded-2xl border border-[#E7BA7B]/45 bg-[#FFFDF8]/95 p-5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#FDE6BF]/80 text-[#B45309]">
                      <ShieldAlert className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#92400E]">
                      Things to Consider
                    </h4>
                  </div>
                  <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-[#14213D]">
                    {evaluation.thingsToConsider.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-0.5 font-semibold text-[#B45309]">
                          ·
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {evaluation.evidenceLimitations.length > 0 && (
                    <div className="mt-auto border-t border-[#E7BA7B]/35 pt-3.5">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#92400E]">
                        Limitations &amp; evidence gaps
                      </p>
                      <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-[#475875]">
                        {evaluation.evidenceLimitations.map((limit) => (
                          <li key={limit} className="flex items-start gap-2">
                            <span aria-hidden="true" className="mt-0.5 text-[#B45309]">
                              ·
                            </span>
                            <span>{limit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <p className="text-[11.5px] leading-relaxed text-[#475875]">
                {evaluation.ruleTransparencyNote}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Single Slim Frosted Amber Callout Bar: When to Pause or Patch-Test */}
      <aside
        aria-label="When to pause or patch-test"
        className="mt-6 rounded-2xl border border-[#E7BA7B]/55 bg-[#FFF8EB]/86 px-5 py-4 shadow-[0_12px_28px_-24px_rgba(180,83,9,0.24)] backdrop-blur-md sm:px-6 sm:py-5"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#FDE6BF]/80 text-[#B45309]">
            <AlertTriangle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold tracking-wide text-[#92400E]">
              When to pause or patch-test
            </p>
            <ul className="mt-2 space-y-1.5 text-[13.5px] leading-relaxed text-[#451A03]/90">
              {pauseTriggers.map((trigger) => (
                <li key={trigger} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-0.5 font-semibold text-[#B45309]">
                    ·
                  </span>
                  <span>{trigger}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-[#E7BA7B]/35 pt-2.5 text-xs text-[#78350F]">
              Patch-test reminder: Apply a small amount along the jawline or inner forearm for
              24–72 hours before full-face use.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

/* ─── SLIDE 04 — HOW TO USE ────────────────────────────────────────────────── */

interface SlideHowToUseProps {
  product: Product;
}

const STEP_ICONS = [Clock, Droplets, Layers] as const;

export function SlideHowToUse({ product }: SlideHowToUseProps) {
  const routine = getThreeStepRoutine(product);
  const [activeStepIdx, setActiveStepIdx] = useState<number | null>(null);
  const [hoveredStepIdx, setHoveredStepIdx] = useState<number | null>(null);
  const [showFullUsageNote, setShowFullUsageNote] = useState(false);

  useEffect(() => {
    setActiveStepIdx(null);
    setHoveredStepIdx(null);
    setShowFullUsageNote(false);
  }, [product.id]);

  const progressIdx = hoveredStepIdx !== null ? hoveredStepIdx : activeStepIdx;
  const progressWidth =
    progressIdx === null
      ? '0%'
      : progressIdx === 0
      ? '14%'
      : progressIdx === 1
      ? '52%'
      : '100%';

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">04 · How to Use</p>
          <h2 className="balance-text mt-2 font-serif text-3xl font-light text-[#14213D] sm:text-4xl">
            Three simple steps in your routine
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475875]">
            Category-specific, practical usage guidance grounded in verified instructions for{' '}
            {product.brand} {product.name}. Select any step to reveal a focused formula note.
          </p>
        </div>

        <span className="inline-flex w-fit items-center rounded-full border border-[#A9C9F5]/55 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#14213D] whitespace-nowrap shrink-0">
          {routine.categoryStepTag}
        </span>
      </div>

      {/* Visual Three-Step Connected Routine */}
      <div className="relative mt-8">
        {/* Desktop horizontal connecting progress track behind 01 → 02 → 03 */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute top-11 left-[16%] right-[16%] h-[2px] overflow-hidden rounded-full bg-[#A9C9F5]/45"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#14213D] via-[#3B6EC2] to-[#0D9488] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: progressWidth,
              opacity: progressIdx === null ? 0 : 1,
            }}
          />
        </div>

        <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {routine.steps.map((step, index) => {
            const StepIcon = STEP_ICONS[index];
            const isLast = index === routine.steps.length - 1;
            const isActive = activeStepIdx === index;
            const isHovered = hoveredStepIdx === index;
            const isEngaged = isActive || isHovered;
            const isPassed = progressIdx !== null && index <= progressIdx;
            const isAvoid = step.microNote.kind === 'Avoid';

            return (
              <li
                key={`${product.id}-step-${step.stepNumber}`}
                className="card-fade-up relative flex flex-col"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                {/* Mobile subtle vertical connector between cards */}
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-5 left-8 h-5 w-[1.5px] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
                      isPassed ? 'bg-[#3B6EC2]' : 'bg-[#A9C9F5]/70'
                    }`}
                  />
                )}

                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIdx((prev) => (prev === index ? null : index))
                  }
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setHoveredStepIdx(index);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === 'mouse') {
                      setHoveredStepIdx((prev) => (prev === index ? null : prev));
                    }
                  }}
                  aria-pressed={isActive}
                  aria-expanded={isActive}
                  className={`relative z-10 flex h-full w-full flex-col rounded-[26px] border p-6 text-left backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] ${
                    isEngaged
                      ? '-translate-y-1.5 border-[#3B6EC2]/45 bg-white/96 shadow-[0_24px_46px_-26px_rgba(59,110,194,0.28)] ring-1 ring-[#3B6EC2]/15'
                      : isPassed
                      ? 'border-[#A9C9F5]/75 bg-white/92 shadow-[0_16px_36px_-26px_rgba(59,110,194,0.18)]'
                      : 'border-[#A9C9F5]/50 bg-white/88 shadow-[0_14px_34px_-26px_rgba(20,33,61,0.14)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isEngaged
                          ? 'bg-[#14213D] text-[#F8FBFF] shadow-[0_10px_22px_-10px_rgba(59,110,194,0.55)]'
                          : isPassed
                          ? 'bg-[#3B6EC2]/18 text-[#14213D]'
                          : 'bg-[#DCEAFB]/80 text-[#3B6EC2]'
                      }`}
                    >
                      <StepIcon className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                    <span
                      className={`font-serif text-lg tabular-nums transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isEngaged
                          ? 'font-semibold text-[#14213D]'
                          : isPassed
                          ? 'font-medium text-[#14213D]/85'
                          : 'font-light text-[#3B6EC2]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-semibold text-[#0D9488]">{step.heading}</p>
                  <h3 className="mt-1 font-serif text-xl font-normal leading-snug text-[#14213D]">
                    {step.timingOrCue}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.68] text-[#475875]">{step.detail}</p>

                  {/* Smoothly Expanding Product-Specific Pro Tip / Avoid Micro-Note */}
                  <div className="mt-auto">
                    <div
                      className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? 'grid-rows-[1fr] pt-4 opacity-100'
                          : 'grid-rows-[0fr] pt-0 opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className={`rounded-2xl border px-3.5 py-3 ${
                            isAvoid
                              ? 'border-[#E7BA7B]/45 bg-[#FFF8EB]/85'
                              : 'border-[#A9C9F5]/45 bg-[#EEF5FF]/85'
                          }`}
                        >
                          <p
                            className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${
                              isAvoid ? 'text-[#92400E]' : 'text-[#3B6EC2]'
                            }`}
                          >
                            {step.microNote.kind}
                          </p>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-[#14213D]">
                            {step.microNote.text}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 text-[11.5px] font-medium">
                      <span
                        className={`transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? 'text-[#14213D]'
                            : isAvoid
                            ? 'text-[#92400E]/85'
                            : 'text-[#3B6EC2]/85'
                        }`}
                      >
                        {isActive ? `Hide ${step.microNote.kind.toLowerCase()}` : step.microNote.kind}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-[#3B6EC2] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? 'rotate-180' : ''
                        }`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Compact Caution Callout + Conditional Evidence-Supported "Don't mix with" */}
      <div
        className={`mt-6 grid grid-cols-1 gap-4 ${
          routine.dontMixWith ? 'lg:grid-cols-12' : ''
        }`}
      >
        <div
          className={`rounded-2xl border border-[#E11D48]/20 bg-[#FFF4F6]/75 p-5 ${
            routine.dontMixWith ? 'lg:col-span-7' : ''
          }`}
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#E11D48]/12 text-[#E11D48]">
              <ShieldAlert className="h-4 w-4" strokeWidth={1.9} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[#E11D48]">Keep in mind</p>
              <p className="mt-1 text-sm leading-relaxed text-[#14213D]">
                {routine.compactCaution}
              </p>

              {/* Access full verified usage cautions & original brand note without clutter */}
              <button
                type="button"
                onClick={() => setShowFullUsageNote((prev) => !prev)}
                aria-expanded={showFullUsageNote}
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#3B6EC2] hover:text-[#14213D] cursor-pointer"
              >
                <span>
                  {showFullUsageNote
                    ? 'Hide full usage notes & cautions'
                    : 'Read full usage notes & cautions'}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    showFullUsageNote ? 'rotate-180' : ''
                  }`}
                  strokeWidth={2}
                />
              </button>

              {showFullUsageNote && (
                <div className="accordion-reveal mt-3 space-y-2.5 border-t border-[#E11D48]/15 pt-3 text-xs leading-relaxed text-[#475875]">
                  <p>
                    <span className="font-semibold text-[#14213D]">Verified usage note: </span>
                    {product.suitability.usageNote}
                  </p>
                  {product.cautions.usageCautions.length > 0 && (
                    <ul className="space-y-1.5">
                      {product.cautions.usageCautions.map((caution) => (
                        <li key={caution} className="flex gap-2">
                          <span className="font-semibold text-[#E11D48]">—</span>
                          <span>{caution}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Rendered ONLY when an evidence-supported pairing/mixing precaution applies */}
        {routine.dontMixWith && (
          <div className="rounded-2xl border border-[#3B6EC2]/25 bg-[#DCEAFB]/45 p-5 lg:col-span-5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#14213D]/10 text-[#14213D]">
                <Ban className="h-4 w-4" strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#14213D]">Don&apos;t mix with</p>
                <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-[#475875]">
                  {routine.dontMixWith.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="font-semibold text-[#3B6EC2]">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── SLIDE 05 — PRODUCT CLARITY REPORT (THE DETAILS) ──────────────────────── */

interface SlideDetailsProps {
  product: Product;
  onNavigate: (route: RouteView) => void;
  selectedSkinType?: ClaritySkinType | LegacyClaritySkinType | null;
  selectedConcerns?: readonly (ClaritySkinConcern | LegacyClaritySkinConcern)[];
  onGoToSlide?: (slideIndex: number) => void;
}

type DetailSectionKey = 'inci' | 'cautions' | 'rationale' | 'sources';

const ALL_DETAIL_KEYS: DetailSectionKey[] = ['inci', 'cautions', 'rationale', 'sources'];

export function SlideDetailsBehind({
  product,
  onNavigate,
  selectedSkinType = null,
  selectedConcerns = [],
  onGoToSlide,
}: SlideDetailsProps) {
  const [openSections, setOpenSections] = useState<DetailSectionKey[]>(['inci']);
  const [copiedInci, setCopiedInci] = useState(false);

  useEffect(() => {
    setOpenSections(['inci']);
    setCopiedInci(false);
  }, [product.id]);

  const toggleSection = (key: DetailSectionKey) => {
    setOpenSections((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const overview = getProductQuickOverview(product);
  const { skinType: activeSkinType, concerns: activeConcerns } = normalizeSkinFitSelection(
    selectedSkinType,
    selectedConcerns
  );
  const hasSkinSelection = activeSkinType !== null || activeConcerns.length > 0;
  const evaluation = hasSkinSelection
    ? evaluateSkinFit(product, activeSkinType, activeConcerns)
    : null;

  const officialSources = product.sources.filter(
    (source) => source.type === 'Official brand page'
  );
  const independentSources = product.sources.filter(
    (source) => source.type !== 'Official brand page'
  );

  const allExpanded = openSections.length === ALL_DETAIL_KEYS.length;
  const inciCount = product.fullIngredientList
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean).length;

  const handleCopyInci = async () => {
    try {
      await navigator.clipboard.writeText(product.fullIngredientList);
      setCopiedInci(true);
      window.setTimeout(() => setCopiedInci(false), 2000);
    } catch {
      setCopiedInci(false);
    }
  };

  return (
    <div className="space-y-7">
      {/* Report Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
            05 · Product Clarity Report
          </p>
          <h2 className="balance-text mt-2 font-serif text-3xl font-light text-[#14213D] sm:text-4xl">
            Product-level clarity for an informed decision
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475875]">
            A consolidated decision summary for {product.brand} {product.name} bringing together
            your skin-fit assessment, overall formulation takeaway, precautions, and verified
            records.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#475875]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F6F3] px-3 py-1 font-semibold text-[#0D9488] ring-1 ring-[#0D9488]/20">
            <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
            <span>{product.verificationStatus}</span>
          </span>
          <span className="rounded-full border border-[#A9C9F5]/55 bg-white/85 px-3 py-1 font-medium text-[#475875]">
            Verified {product.lastVerifiedDate}
          </span>
        </div>
      </div>

      {/* 1. PRODUCT OVERVIEW */}
      <section
        aria-label="Product overview"
        className="rounded-[28px] border border-white/90 bg-white/88 p-6 shadow-[0_18px_42px_-28px_rgba(20,33,61,0.16)] backdrop-blur-md sm:p-7"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4 lg:col-span-3">
            <div className="relative mx-auto w-full max-w-[220px] overflow-hidden rounded-[22px] border border-[#A9C9F5]/40 bg-white/85">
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
                compact
                className="aspect-[4/4.3] w-full"
              />
            </div>
          </div>

          <div className="md:col-span-8 lg:col-span-9">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B6EC2]">
                {product.brand}
              </span>
              <span aria-hidden="true" className="text-[#A9C9F5]">
                ·
              </span>
              <span className="rounded-full bg-[#EEF4FD] px-3 py-0.5 text-[11.5px] font-medium text-[#14213D]">
                {product.category}
              </span>
              <span className="rounded-full border border-[#A9C9F5]/50 bg-[#F8FBFF] px-3 py-0.5 text-[11.5px] font-medium text-[#475875]">
                {product.packSize}
              </span>
              <span className="rounded-full border border-[#A9C9F5]/50 bg-[#F8FBFF] px-3 py-0.5 text-[11.5px] font-medium text-[#475875]">
                {overview.fragranceLabel}
              </span>
            </div>

            <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-[#14213D] sm:text-[1.75rem]">
              {product.name}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#475875]">{overview.oneLiner}</p>

            <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-[#A9C9F5]/30 pt-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#A9C9F5]/35 bg-[#F8FBFF]/90 px-3.5 py-3">
                <dt className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#3B6EC2]">
                  Primary role
                </dt>
                <dd className="mt-1 text-xs font-medium text-[#14213D]">{overview.purpose}</dd>
              </div>
              <div className="rounded-2xl border border-[#A9C9F5]/35 bg-[#F8FBFF]/90 px-3.5 py-3">
                <dt className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#3B6EC2]">
                  Texture &amp; finish
                </dt>
                <dd className="mt-1 text-xs font-medium text-[#14213D]">{overview.texture}</dd>
              </div>
              <div className="rounded-2xl border border-[#A9C9F5]/35 bg-[#F8FBFF]/90 px-3.5 py-3">
                <dt className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0D9488]">
                  Fragrance profile
                </dt>
                <dd className="mt-1 text-xs font-medium text-[#14213D]">
                  {overview.fragranceDetail}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 2. YOUR SKIN-FIT ASSESSMENT */}
      <section
        aria-label="Your skin-fit assessment"
        className="rounded-[28px] border border-white/90 bg-white/88 p-6 shadow-[0_18px_42px_-28px_rgba(20,33,61,0.16)] backdrop-blur-md sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0D9488]">
              Your Skin-Fit Assessment
            </p>
            <h3 className="mt-1 font-serif text-2xl font-light text-[#14213D]">
              How this formula relates to your selected profile
            </h3>
          </div>

          {onGoToSlide && (
            <button
              type="button"
              onClick={() => onGoToSlide(2)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#A9C9F5]/65 bg-[#F8FBFF] px-4 py-1.5 text-xs font-medium text-[#3B6EC2] transition-colors hover:border-[#3B6EC2]/50 hover:text-[#14213D] cursor-pointer"
            >
              <span>{hasSkinSelection ? 'Update selection on Slide 03' : 'Explore Slide 03'}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
            </button>
          )}
        </div>

        {!evaluation ? (
          <div className="mt-5 rounded-2xl border border-dashed border-[#A9C9F5]/75 bg-[#F8FBFF]/85 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <p className="text-sm font-semibold text-[#14213D]">
                  Your personal skin-fit assessment is currently incomplete
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475875]">
                  No primary skin type or skin concern has been selected yet. Visit Slide 03 (Skin
                  Fit) to choose your primary skin type and any skin concerns that apply—your
                  selections will immediately populate this section of the report.
                </p>
              </div>
              {onGoToSlide && (
                <button
                  type="button"
                  onClick={() => onGoToSlide(2)}
                  className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-[#14213D] px-5 py-2 text-xs font-medium text-[#F8FBFF] transition-colors hover:bg-[#3B6EC2] cursor-pointer"
                >
                  <span>Go to Skin Fit (Slide 03)</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            {/* Active Profile Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#A9C9F5]/40 bg-[#F8FBFF]/90 px-4 py-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#475875]">
                <span className="font-semibold text-[#14213D]">Selected in Slide 03:</span>
                {activeSkinType ? (
                  <span className="rounded-full bg-[#EEF4FD] px-3 py-0.5 font-medium text-[#14213D]">
                    Skin type: {activeSkinType}
                  </span>
                ) : (
                  <span className="rounded-full border border-dashed border-[#A9C9F5]/70 px-3 py-0.5 text-[#475875]">
                    Skin type: Not selected
                  </span>
                )}
                {activeConcerns.length > 0 ? (
                  activeConcerns.map((concern) => (
                    <span
                      key={concern}
                      className="rounded-full bg-[#E3F6F3] px-3 py-0.5 font-medium text-[#0F766E]"
                    >
                      Concern: {concern}
                    </span>
                  ))
                ) : (
                  <span className="rounded-full border border-dashed border-[#A9C9F5]/70 px-3 py-0.5 text-[#475875]">
                    Concerns: None selected
                  </span>
                )}
              </div>

              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-[11.5px] font-semibold ${getVerdictBadgeStyle(
                  evaluation.verdict
                )}`}
              >
                {evaluation.verdict}
              </span>
            </div>

            {/* Combined Overall Assessment + Limitations */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* Combined Potential Suitability & Overall Alignment */}
              <div className="flex flex-col space-y-4 rounded-2xl border border-[#A9C9F5]/40 bg-[#F8FBFF]/90 p-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#DCEAFB]/80 text-[#3B6EC2]">
                      <Target className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#3B6EC2]">
                      Combined Potential Suitability
                    </h4>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#14213D]">
                    {evaluation.potentialSuitability}
                  </p>
                </div>

                <div className="border-t border-[#A9C9F5]/30 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0D9488]">
                    Overall alignment across your selections
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#475875]">
                    {evaluation.concernAlignmentNote}
                  </p>
                </div>
              </div>

              {/* Important Limitations & Evidence Gaps */}
              <div className="flex flex-col rounded-2xl border border-[#E7BA7B]/45 bg-[#FFFDF8]/95 p-5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#FDE6BF]/80 text-[#B45309]">
                    <AlertCircle className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#92400E]">
                    Important Limitations &amp; Evidence Gaps
                  </h4>
                </div>
                <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-[#14213D]">
                  {evaluation.evidenceLimitations.map((limit) => (
                    <li key={limit} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-0.5 font-semibold text-[#B45309]">
                        ·
                      </span>
                      <span>{limit}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-auto border-t border-[#E7BA7B]/35 pt-3.5 text-[11.5px] leading-relaxed text-[#475875]">
                  {evaluation.ruleTransparencyNote}
                </p>
              </div>
            </div>

            {/* Individual Per-Concern Assessments (without repeating Slide 02 ingredient cards) */}
            {evaluation.concernAssessments.length > 0 && (
              <div className="space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#0D9488]">
                  Individual Concern Assessments ({evaluation.concernAssessments.length})
                </p>
                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  {evaluation.concernAssessments.map((assessment) => (
                    <div
                      key={`${product.id}-report-concern-${assessment.concern}`}
                      className="flex flex-col rounded-2xl border border-[#A9C9F5]/40 bg-[#F8FBFF]/92 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-serif text-base font-normal text-[#14213D]">
                          {assessment.concern}
                        </h4>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${getConcernStatusBadgeStyle(
                            assessment.status
                          )}`}
                        >
                          {assessment.status}
                        </span>
                      </div>

                      <p className="mt-2 text-[13px] leading-relaxed text-[#14213D]/90">
                        {assessment.explanation}
                      </p>

                      {assessment.relevantIngredients.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="text-[11px] font-medium text-[#475875]">
                            Disclosed ingredients linked:
                          </span>
                          {assessment.relevantIngredients.map((item) => (
                            <span
                              key={`${product.id}-report-${assessment.concern}-${item.ingredientName}`}
                              className="rounded-full border border-[#A9C9F5]/55 bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#14213D]"
                            >
                              {item.ingredientName}
                              {item.verifiedConcentration ? ` (${item.verifiedConcentration})` : ''}
                            </span>
                          ))}
                        </div>
                      )}

                      <p className="mt-auto border-t border-[#A9C9F5]/25 pt-2.5 text-[11.5px] leading-relaxed text-[#475875]">
                        {assessment.evidenceLimitation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* 3. FORMULATION TAKEAWAY */}
      <section
        aria-label="Formulation takeaway"
        className="rounded-[28px] border border-white/90 bg-white/88 p-6 shadow-[0_18px_42px_-28px_rgba(20,33,61,0.16)] backdrop-blur-md sm:p-7"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B6EC2]">
              Formulation Takeaway
            </p>
            <h3 className="mt-1 font-serif text-2xl font-light text-[#14213D]">
              How the overall formula is designed to work
            </h3>
          </div>
          {onGoToSlide && (
            <button
              type="button"
              onClick={() => onGoToSlide(1)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#A9C9F5]/65 bg-[#F8FBFF] px-4 py-1.5 text-xs font-medium text-[#3B6EC2] transition-colors hover:border-[#3B6EC2]/50 hover:text-[#14213D] cursor-pointer"
            >
              <span>Inspect ingredient breakdown on Slide 02</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#A9C9F5]/40 bg-[#F8FBFF]/92 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3B6EC2]">
              What the brand formulated it for
            </p>
            <p className="mt-2 text-[13.5px] leading-[1.68] text-[#14213D]">
              {product.purpose.manufacturerIntent}
            </p>
          </div>

          <div className="rounded-2xl border border-[#A9C9F5]/40 bg-[#F8FBFF]/92 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0D9488]">
              Evidence-based formulation view
            </p>
            <p className="mt-2 text-[13.5px] leading-[1.68] text-[#14213D]">
              {product.purpose.evidencePerspective}
            </p>
          </div>
        </div>

        <p className="mt-4 rounded-2xl border border-[#A9C9F5]/30 bg-[#F8FBFF]/75 px-4 py-3 text-xs leading-relaxed text-[#475875]">
          <span className="font-semibold text-[#14213D]">Label disclosure summary: </span>
          {product.ingredientDisclosureNote}
        </p>
      </section>

      {/* D. THINGS TO CONSIDER */}
      <section
        aria-label="Things to consider"
        className="rounded-[28px] border border-[#E7BA7B]/50 bg-[#FFFDF8]/92 p-6 shadow-[0_18px_42px_-28px_rgba(180,83,9,0.16)] backdrop-blur-md sm:p-7"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FDE6BF]/85 text-[#B45309]">
            <ShieldAlert className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#92400E]">
              Things to Consider
            </p>
            <h3 className="mt-1 font-serif text-2xl font-light text-[#14213D]">
              Precautions, sensitivities &amp; realistic limits
            </h3>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E7BA7B]/35 bg-white/85 p-5">
            <p className="text-xs font-semibold text-[#92400E]">
              Potential irritants &amp; sensitivities
            </p>
            <ul className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-[#14213D]">
              {product.cautions.potentialIrritants.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-0.5 font-semibold text-[#B45309]">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E7BA7B]/35 bg-white/85 p-5">
            <p className="text-xs font-semibold text-[#92400E]">Product-specific usage cautions</p>
            <ul className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-[#14213D]">
              {product.cautions.usageCautions.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-0.5 font-semibold text-[#B45309]">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E7BA7B]/35 bg-white/85 p-5">
            <p className="text-xs font-semibold text-[#3B6EC2]">
              Known usage &amp; formulation limitations
            </p>
            <ul className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-[#475875]">
              {product.cautions.knownLimitations.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-0.5 font-semibold text-[#3B6EC2]">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E11D48]/18 bg-[#FFF4F6]/80 p-5">
            <p className="text-xs font-semibold text-[#E11D48]">Evidence gaps &amp; uncertainty</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#14213D]/90">
              {product.cautions.uncertaintyNote}
            </p>
            {product.suitability.mayNotSuit.length > 0 && (
              <p className="mt-3 border-t border-[#E11D48]/15 pt-2.5 text-xs leading-relaxed text-[#475875]">
                <span className="font-semibold text-[#14213D]">May not suit: </span>
                {product.suitability.mayNotSuit[0]}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* E. SOURCES AND VERIFICATION */}
      <section
        aria-label="Sources and verification"
        className="rounded-[28px] border border-white/90 bg-white/88 p-6 shadow-[0_18px_42px_-28px_rgba(20,33,61,0.16)] backdrop-blur-md sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B6EC2]">
              Sources &amp; Verification
            </p>
            <h3 className="mt-1 font-serif text-2xl font-light text-[#14213D]">
              Where this information comes from
            </h3>
          </div>
          <div className="text-right text-xs text-[#475875]">
            <p className="font-semibold text-[#0D9488]">Status: {product.verificationStatus}</p>
            <p className="mt-0.5">Last verified: {product.lastVerifiedDate}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Official Manufacturer Information */}
          <div className="rounded-2xl border border-[#A9C9F5]/40 bg-[#F8FBFF]/90 p-5">
            <p className="text-xs font-semibold text-[#14213D]">
              Official manufacturer information
            </p>
            <ul className="mt-3 space-y-2.5 text-sm">
              {officialSources.map((source) => (
                <li key={source.label}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#14213D] hover:text-[#3B6EC2] hover:underline underline-offset-4"
                  >
                    <span>{source.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  </a>
                  <p className="text-xs text-[#475875]">{source.type}</p>
                </li>
              ))}
              <li
                className={
                  officialSources.length > 0 ? 'border-t border-[#A9C9F5]/25 pt-2.5' : ''
                }
              >
                <a
                  href={product.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#3B6EC2] hover:text-[#14213D] hover:underline underline-offset-4"
                >
                  <span>Official {product.brand} product reference page</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                </a>
                <p className="mt-0.5 text-xs text-[#475875]">
                  Official brand listing · Verified {product.lastVerifiedDate}
                </p>
              </li>
            </ul>
          </div>

          {/* Independent & Regulatory Evidence */}
          <div className="rounded-2xl border border-[#A9C9F5]/40 bg-[#F8FBFF]/90 p-5">
            <p className="text-xs font-semibold text-[#14213D]">
              Independent &amp; regulatory references
            </p>
            {independentSources.length > 0 ? (
              <ul className="mt-3 space-y-2.5 text-sm">
                {independentSources.map((source) => (
                  <li key={source.label}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#14213D] hover:text-[#3B6EC2] hover:underline underline-offset-4"
                    >
                      <span>{source.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                    </a>
                    <p className="text-xs text-[#475875]">{source.type}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs leading-relaxed text-[#475875]">
                No independent third-party clinical studies are linked directly to this specific
                product record; evaluation relies on official brand disclosures and general
                ingredient literature.
              </p>
            )}
          </div>
        </div>

        {/* Unverified Information & Disclosure Limits */}
        <div className="mt-4 rounded-2xl border border-[#A9C9F5]/35 bg-[#F8FBFF]/80 px-5 py-4 text-xs leading-relaxed text-[#475875]">
          <p>
            <span className="font-semibold text-[#14213D]">Disclosure &amp; verification scope: </span>
            {product.ingredientDisclosureNote}
          </p>
          <p className="mt-1.5">
            <span className="font-semibold text-[#14213D]">Unverified &amp; open questions: </span>
            {product.cautions.uncertaintyNote}
          </p>
        </div>
      </section>

      {/* F. FINAL PRODUCT SUMMARY */}
      <section
        aria-label="Final product summary"
        className="rounded-[28px] border border-[#A9C9F5]/55 bg-gradient-to-br from-[#EEF5FE]/95 via-white/95 to-[#EEFBF8]/90 p-6 shadow-[0_18px_42px_-28px_rgba(20,33,61,0.16)] sm:p-7"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B6EC2]">
          Final Product Summary
        </p>
        <h3 className="mt-1.5 font-serif text-2xl font-light text-[#14213D]">
          Key takeaways for an informed decision
        </h3>
        <p className="mt-3 text-sm leading-[1.75] text-[#14213D]">
          {evaluation
            ? evaluation.balancedSummary
            : `${product.brand} ${product.name} is a ${product.category
                .toLowerCase()
                .slice(0, -1)} positioned for ${overview.purpose.toLowerCase()} (${overview.texture.toLowerCase()}, ${overview.fragranceLabel.toLowerCase()}). ${product.purpose.evidencePerspective}`}
        </p>
        <p className="mt-3 text-xs leading-relaxed text-[#475875]">
          Takeaway: Use the verified ingredient roles, skin-fit trade-offs, and disclosed
          limitations above—along with a 24–72 hour patch test when trying any new formula—to
          decide calmly whether this product fits your routine. This report is informational and
          not medical advice.
        </p>
      </section>

      {/* 7. SUPPLEMENTARY TECHNICAL INFORMATION (Preserved Expandable Accordion Sections) */}
      <section aria-label="Supplementary technical information and full records">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B6EC2]">
              Supplementary Technical Information
            </p>
            <h3 className="mt-1 font-serif text-2xl font-light text-[#14213D]">
              Full INCI, cautions, curation rationale &amp; source archive
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setOpenSections(allExpanded ? [] : ALL_DETAIL_KEYS)}
            className="inline-flex min-h-9 items-center text-xs font-semibold text-[#3B6EC2] underline underline-offset-4 hover:text-[#14213D] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {allExpanded ? 'Collapse all sections' : 'Expand all sections'}
          </button>
        </div>

        {/* Four Calm, Organised Expandable Accordion Sections */}
        <div className="mt-4 divide-y divide-[#A9C9F5]/35 rounded-[28px] border border-[#A9C9F5]/45 bg-white/90 px-6 shadow-[0_16px_40px_-28px_rgba(20,33,61,0.14)] backdrop-blur-sm sm:px-8">
          {/* 1. Full INCI List + Functional Copy Button */}
          <div className="py-5">
            <button
              type="button"
              onClick={() => toggleSection('inci')}
              aria-expanded={openSections.includes('inci')}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
            >
              <div>
                <h4 className="font-serif text-xl font-normal text-[#14213D]">Full INCI list</h4>
                <p className="mt-0.5 text-xs text-[#475875]">
                  {inciCount} disclosed ingredients in label order · ready to copy
                </p>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#3B6EC2] transition-transform duration-200 ${
                  openSections.includes('inci') ? 'rotate-180' : ''
                }`}
                strokeWidth={2}
              />
            </button>

            {openSections.includes('inci') && (
              <div className="accordion-reveal mt-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs leading-relaxed text-[#475875]">
                    {product.ingredientDisclosureNote}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyInci}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#A9C9F5]/60 bg-[#F8FBFF] px-4 py-1.5 text-xs font-medium text-[#14213D] whitespace-nowrap transition-colors hover:bg-[#DCEAFB]/65 cursor-pointer"
                  >
                    {copiedInci ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#0D9488]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#3B6EC2]" />
                        <span>Copy INCI</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="rounded-2xl border border-[#A9C9F5]/30 bg-[#F8FBFF] p-5 text-sm leading-7 text-[#14213D]">
                  {product.fullIngredientList}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'discover', articleId: 'reading-inci' })}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B6EC2] underline underline-offset-4 hover:text-[#14213D] cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>How to read an INCI list in 60 seconds</span>
                </button>
              </div>
            )}
          </div>

          {/* 2. Known Limitations and Cautions */}
          <div className="py-5">
            <button
              type="button"
              onClick={() => toggleSection('cautions')}
              aria-expanded={openSections.includes('cautions')}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
            >
              <div>
                <h4 className="font-serif text-xl font-normal text-[#14213D]">
                  Known limitations and cautions
                </h4>
                <p className="mt-0.5 text-xs text-[#475875]">
                  Potential irritants, realistic limits, usage cautions, and open evidence gaps
                </p>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#3B6EC2] transition-transform duration-200 ${
                  openSections.includes('cautions') ? 'rotate-180' : ''
                }`}
                strokeWidth={2}
              />
            </button>

            {openSections.includes('cautions') && (
              <div className="accordion-reveal mt-4 space-y-5">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-[#3B6EC2]">Known limitations</p>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#475875]">
                      {product.cautions.knownLimitations.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="font-semibold text-[#3B6EC2]">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#E11D48]">Potential irritants</p>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#475875]">
                      {product.cautions.potentialIrritants.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="font-semibold text-[#E11D48]">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {product.cautions.usageCautions.length > 0 && (
                  <div className="border-t border-[#A9C9F5]/25 pt-4">
                    <p className="text-xs font-semibold text-[#14213D]">Usage cautions</p>
                    <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#475875]">
                      {product.cautions.usageCautions.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="font-semibold text-[#475875]">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rounded-2xl border border-[#E11D48]/18 bg-[#FFF4F6]/80 p-5">
                  <p className="text-xs font-semibold text-[#E11D48]">What remains uncertain</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#14213D]/90">
                    {product.cautions.uncertaintyNote}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 3. TVACHA Curation Rationale */}
          <div className="py-5">
            <button
              type="button"
              onClick={() => toggleSection('rationale')}
              aria-expanded={openSections.includes('rationale')}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
            >
              <div>
                <h4 className="font-serif text-xl font-normal text-[#14213D]">
                  TVACHA curation rationale
                </h4>
                <p className="mt-0.5 text-xs text-[#475875]">
                  Why we included this formula in our curated library
                </p>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#3B6EC2] transition-transform duration-200 ${
                  openSections.includes('rationale') ? 'rotate-180' : ''
                }`}
                strokeWidth={2}
              />
            </button>

            {openSections.includes('rationale') && (
              <div className="accordion-reveal mt-4">
                <ul className="space-y-3 text-sm leading-relaxed text-[#475875]">
                  {product.curationRationale.map((reason, idx) => (
                    <li key={reason} className="flex gap-3">
                      <span className="font-serif text-sm font-medium text-[#3B6EC2] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'standards' })}
                  className="mt-4 text-xs font-semibold text-[#3B6EC2] underline underline-offset-4 hover:text-[#14213D] cursor-pointer"
                >
                  Explore all six TVACHA selection standards
                </button>
              </div>
            )}
          </div>

          {/* 4. Verified Sources and Verification Date */}
          <div className="py-5">
            <button
              type="button"
              onClick={() => toggleSection('sources')}
              aria-expanded={openSections.includes('sources')}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
            >
              <div>
                <h4 className="font-serif text-xl font-normal text-[#14213D]">
                  Verified sources and verification date
                </h4>
                <p className="mt-0.5 text-xs text-[#475875]">
                  {product.sources.length + 1} references · Last verified {product.lastVerifiedDate}
                </p>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#3B6EC2] transition-transform duration-200 ${
                  openSections.includes('sources') ? 'rotate-180' : ''
                }`}
                strokeWidth={2}
              />
            </button>

            {openSections.includes('sources') && (
              <div className="accordion-reveal mt-4 space-y-4">
                <ul className="space-y-3">
                  {product.sources.map((source) => (
                    <li key={source.label} className="text-sm">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#14213D] hover:text-[#3B6EC2] hover:underline underline-offset-4"
                      >
                        <span>{source.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                      </a>
                      <p className="text-xs text-[#475875]">{source.type}</p>
                    </li>
                  ))}
                  <li className="border-t border-[#A9C9F5]/25 pt-3 text-sm">
                    <a
                      href={product.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#3B6EC2] hover:text-[#14213D] hover:underline underline-offset-4"
                    >
                      <span>Official {product.brand} product reference page</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                    </a>
                    <p className="mt-0.5 text-xs text-[#475875]">
                      Last verified {product.lastVerifiedDate} · Status: {product.verificationStatus}
                    </p>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* H. NAVIGATION */}
      <section
        aria-label="Continue exploring this product or return to discovery"
        className="rounded-[24px] border border-[#A9C9F5]/45 bg-white/84 p-5 backdrop-blur-sm sm:p-6"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B6EC2]">
          Continue Exploring
        </p>
        <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
          {onGoToSlide && (
            <>
              <button
                type="button"
                onClick={() => onGoToSlide(1)}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#A9C9F5]/65 bg-[#F8FBFF] px-4 py-2 text-xs font-medium text-[#14213D] transition-colors hover:border-[#3B6EC2]/50 hover:bg-[#EEF4FD] cursor-pointer"
              >
                <span>02 · Revisit What&apos;s Inside</span>
              </button>
              <button
                type="button"
                onClick={() => onGoToSlide(2)}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#A9C9F5]/65 bg-[#F8FBFF] px-4 py-2 text-xs font-medium text-[#14213D] transition-colors hover:border-[#3B6EC2]/50 hover:bg-[#EEF4FD] cursor-pointer"
              >
                <span>03 · Revisit Skin Fit</span>
              </button>
              <button
                type="button"
                onClick={() => onGoToSlide(3)}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#A9C9F5]/65 bg-[#F8FBFF] px-4 py-2 text-xs font-medium text-[#14213D] transition-colors hover:border-[#3B6EC2]/50 hover:bg-[#EEF4FD] cursor-pointer"
              >
                <span>04 · Explore How to Use</span>
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => onNavigate({ name: 'shop' })}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#14213D] px-5 py-2 text-xs font-medium text-[#F8FBFF] transition-colors hover:bg-[#3B6EC2] cursor-pointer"
          >
            <span>Return to Product Discovery</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
