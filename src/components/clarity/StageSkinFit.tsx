import { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { Product } from '../../types/skincare';
import {
  CLARITY_CONCERNS,
  CLARITY_SKIN_TYPES,
  ClaritySkinConcern,
  ClaritySkinType,
  SuitabilityVerdict,
  evaluateSkinFit,
} from '../../data/clarityEngine';
import { ProductImage } from '../ProductImage';

interface StageSkinFitProps {
  product: Product;
  selectedSkinType: ClaritySkinType | null;
  selectedConcern: ClaritySkinConcern | null;
  onSelectSkinType: (skinType: ClaritySkinType) => void;
  onSelectConcern: (concern: ClaritySkinConcern | null) => void;
  onBackToInside: () => void;
  onGenerateReport: () => void;
}

export function getVerdictStyles(verdict: SuitabilityVerdict) {
  switch (verdict) {
    case 'Likely well-suited':
      return {
        container: 'border-[#0D9488]/30 bg-[#E6F6F4]/75 text-[#0B7A70]',
        Icon: CheckCircle2,
      };
    case 'May suit with care':
      return {
        container: 'border-[#3B6EC2]/30 bg-[#E7F3FF]/85 text-[#2555A8]',
        Icon: Info,
      };
    case 'May not be the best fit':
      return {
        container: 'border-[#E7BA7B]/65 bg-[#FFF8EB]/90 text-[#92400E]',
        Icon: AlertTriangle,
      };
    case 'Evidence limited':
      return {
        container: 'border-[#A9C9F5]/65 bg-[#F3F8FF]/90 text-[#475875]',
        Icon: AlertCircle,
      };
  }
}

export function StageSkinFit({
  product,
  selectedSkinType,
  selectedConcern,
  onSelectSkinType,
  onSelectConcern,
  onBackToInside,
  onGenerateReport,
}: StageSkinFitProps) {
  const [showRequiredHint, setShowRequiredHint] = useState(false);
  const skinTypeSectionRef = useRef<HTMLElement | null>(null);

  const evaluation = useMemo(() => {
    if (!selectedSkinType) return null;
    return evaluateSkinFit(product, selectedSkinType, selectedConcern);
  }, [product, selectedSkinType, selectedConcern]);

  const handleContinue = () => {
    if (!selectedSkinType) {
      setShowRequiredHint(true);
      skinTypeSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setShowRequiredHint(false);
    onGenerateReport();
  };

  return (
    <section className="min-h-[calc(100vh-5rem)] bg-gradient-to-b from-[#DCEAFB]/60 via-[#F2F7FE] to-[#F8FBFF]">
      <div className="mx-auto max-w-6xl px-6 pt-32 pb-16 sm:px-10 md:pt-44">
        {/* Back Link & Compact Product Reference */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToInside}
            className="inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-[#3B6EC2] transition-colors hover:text-[#14213D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
            <span>Back to What&apos;s Inside</span>
          </button>

          <div className="flex items-center gap-3 rounded-2xl border border-white/85 bg-white/80 px-3.5 py-2 backdrop-blur-sm">
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[#D6E4FF]">
              <ProductImage
                src={product.image}
                alt={product.imageAlt}
                brand={product.brand}
                title={product.name}
                category={product.category}
                compact
                className="h-full w-full"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#3B6EC2]">{product.brand}</p>
              <p className="truncate max-w-[220px] text-xs font-medium text-[#14213D] sm:max-w-[300px]">
                {product.name}
              </p>
            </div>
          </div>
        </div>

        {/* Stage Heading */}
        <div className="mt-6 max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
            03 · Check Your Skin Fit
          </p>
          <h1 className="balance-text mt-2 font-serif text-3xl font-light leading-tight text-[#14213D] sm:text-4xl lg:text-[2.5rem]">
            Match this formula to your skin profile
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#475875] sm:text-[15px]">
            Select your primary skin type and optionally one skin concern. Guidance below updates
            immediately using transparent formulation rules based on verified product disclosures.
          </p>
        </div>

        {/* Step 1: Select ONE Primary Skin Type */}
        <section
          ref={skinTypeSectionRef}
          aria-label="Primary skin type"
          className="mt-8 rounded-[28px] border border-white/90 bg-white/86 p-6 shadow-[0_18px_44px_-28px_rgba(20,33,61,0.16)] backdrop-blur-md sm:p-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-serif text-2xl font-light text-[#14213D]">
                1. Select one primary skin type
              </h2>
              <p className="mt-1 text-xs text-[#475875]">
                Required — choose the option that best describes how your skin feels most days.
              </p>
            </div>
            {showRequiredHint && !selectedSkinType && (
              <p role="alert" className="text-xs font-semibold text-[#E11D48]">
                Please choose one primary skin type to generate your report.
              </p>
            )}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {CLARITY_SKIN_TYPES.map((option) => {
              const isSelected = selectedSkinType === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    onSelectSkinType(option.id);
                    setShowRequiredHint(false);
                  }}
                  aria-pressed={isSelected}
                  className={`flex min-h-[86px] flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] ${
                    isSelected
                      ? 'border-[#3B6EC2]/60 bg-[#EEF6FF]/95 shadow-[0_14px_30px_-20px_rgba(59,110,194,0.35)] ring-1 ring-[#3B6EC2]/25'
                      : 'border-[#D6E4FF] bg-[#F8FBFF]/75 hover:border-[#3B6EC2]/40 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-lg font-normal text-[#14213D]">
                      {option.label}
                    </span>
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isSelected
                          ? 'border-[#14213D] bg-[#14213D] text-[#F8FBFF]'
                          : 'border-[#A9C9F5] bg-white text-transparent'
                      }`}
                      aria-hidden="true"
                    >
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475875]">{option.helper}</p>
                </button>
              );
            })}
          </div>

          {/* Step 2: Optional ONE Primary Concern */}
          <div className="mt-8 border-t border-[#A9C9F5]/35 pt-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="font-serif text-2xl font-light text-[#14213D]">
                  2. Optional: select one primary concern
                </h2>
                <p className="mt-1 text-xs text-[#475875]">
                  Choose one concern to check ingredient relevance, or leave unselected for general
                  skin-type fit.
                </p>
              </div>
              {selectedConcern && (
                <button
                  type="button"
                  onClick={() => onSelectConcern(null)}
                  className="text-xs font-medium text-[#3B6EC2] underline underline-offset-4 hover:text-[#14213D] cursor-pointer"
                >
                  Clear concern
                </button>
              )}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CLARITY_CONCERNS.map((option) => {
                const isSelected = selectedConcern === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onSelectConcern(isSelected ? null : option.id)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[78px] flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] ${
                      isSelected
                        ? 'border-[#0D9488]/55 bg-[#E6F6F4]/85 shadow-[0_14px_30px_-20px_rgba(13,148,136,0.3)] ring-1 ring-[#0D9488]/20'
                        : 'border-[#D6E4FF] bg-[#F8FBFF]/75 hover:border-[#0D9488]/40 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-[1.05rem] font-normal text-[#14213D]">
                        {option.label}
                      </span>
                      <span
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isSelected
                            ? 'border-[#0D9488] bg-[#0D9488] text-white'
                            : 'border-[#A9C9F5] bg-white text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475875]">{option.helper}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Live Transparent Rule-Based Suitability Preview */}
        <section aria-live="polite" className="mt-7">
          {!evaluation ? (
            <div className="rounded-[28px] border border-dashed border-[#A9C9F5]/80 bg-white/70 px-6 py-10 text-center backdrop-blur-sm">
              <p className="font-serif text-xl font-light text-[#14213D]">
                Select a primary skin type above to preview suitability guidance
              </p>
              <p className="mt-2 text-xs text-[#475875]">
                We evaluate the complete verified formulation of {product.brand} {product.name}{' '}
                against your chosen skin type and concern.
              </p>
            </div>
          ) : (
            (() => {
              const { container, Icon } = getVerdictStyles(evaluation.verdict);
              return (
                <div
                  key={`${product.id}-${evaluation.skinType}-${evaluation.concern ?? 'none'}`}
                  className="ingredient-crossfade rounded-[28px] border border-white/90 bg-white/90 p-6 shadow-[0_20px_46px_-28px_rgba(20,33,61,0.18)] backdrop-blur-md sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A9C9F5]/35 pb-5">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
                        Live fit guidance for {evaluation.skinType} skin
                        {evaluation.concern ? ` · ${evaluation.concern}` : ''}
                      </p>
                      <h2 className="mt-1 font-serif text-2xl font-light text-[#14213D]">
                        How {product.brand} {product.name} aligns
                      </h2>
                    </div>

                    <div
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold ${container}`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span>{evaluation.verdict}</span>
                    </div>
                  </div>

                  {/* Three Required Analytical Blocks */}
                  <div className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-3">
                    {/* 1. Potential Suitability */}
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14213D]">
                        Potential suitability
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.7] text-[#475875]">
                        {evaluation.potentialSuitability}
                      </p>
                    </div>

                    {/* 2. Ingredient Relevance */}
                    <div className="border-t border-[#A9C9F5]/30 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D9488]">
                        Ingredient relevance
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#475875]">
                        {evaluation.concernAlignmentNote}
                      </p>
                      {evaluation.ingredientRelevance.length > 0 ? (
                        <ul className="mt-3 space-y-2.5">
                          {evaluation.ingredientRelevance.map((match) => (
                            <li key={match.ingredientName} className="text-xs leading-relaxed">
                              <span className="font-semibold text-[#14213D]">
                                {match.ingredientName}
                                {match.verifiedConcentration
                                  ? ` (${match.verifiedConcentration})`
                                  : ''}
                                :{' '}
                              </span>
                              <span className="text-[#475875]">{match.relevanceReason}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-3 text-xs italic text-[#475875]">
                          No highlighted active in this formula directly targets this concern.
                        </p>
                      )}
                    </div>

                    {/* 3. Things to Consider */}
                    <div className="border-t border-[#A9C9F5]/30 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#92400E]">
                        Things to consider
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#475875]">
                        {evaluation.thingsToConsider.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span aria-hidden="true" className="font-semibold text-[#B45309]">
                              ·
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <p className="mt-6 border-t border-[#A9C9F5]/30 pt-4 text-[11.5px] leading-relaxed text-[#475875]">
                    {evaluation.ruleTransparencyNote}
                  </p>
                </div>
              );
            })()
          )}
        </section>

        {/* Stage Footer Controls */}
        <div className="mt-10 flex flex-col-reverse items-stretch justify-between gap-4 border-t border-[#A9C9F5]/40 pt-7 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onBackToInside}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#A9C9F5]/60 bg-white/85 px-5 py-2.5 text-xs font-medium text-[#14213D] whitespace-nowrap transition-colors hover:border-[#3B6EC2]/50 hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#3B6EC2]" strokeWidth={1.9} aria-hidden="true" />
            <span>Back to What&apos;s Inside</span>
          </button>

          <button
            type="button"
            onClick={handleContinue}
            className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] ${
              selectedSkinType
                ? 'bg-[#14213D] text-[#F8FBFF] shadow-[0_16px_34px_-14px_rgba(20,33,61,0.45)] hover:-translate-y-0.5 hover:bg-[#3B6EC2]'
                : 'bg-[#14213D]/65 text-[#F8FBFF] hover:bg-[#14213D]/80'
            }`}
          >
            <span>Generate my product report</span>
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
