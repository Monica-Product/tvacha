import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { Product } from '../../types/skincare';
import { formatInr } from '../../data/products';
import {
  ClaritySkinConcern,
  ClaritySkinType,
  evaluateSkinFit,
  getBeginnerIngredientBreakdown,
} from '../../data/clarityEngine';
import { ProductImage } from '../ProductImage';
import { getVerdictStyles } from './StageSkinFit';

interface StageClarityReportProps {
  product: Product;
  skinType: ClaritySkinType;
  concern: ClaritySkinConcern | null;
  onBackToSkinFit: () => void;
  onRevisitProduct: () => void;
  onExploreAnother: () => void;
}

export function StageClarityReport({
  product,
  skinType,
  concern,
  onBackToSkinFit,
  onRevisitProduct,
  onExploreAnother,
}: StageClarityReportProps) {
  const evaluation = evaluateSkinFit(product, skinType, concern);
  const { container: verdictContainer, Icon: VerdictIcon } = getVerdictStyles(evaluation.verdict);
  const highlightedIngredients = product.keyIngredients
    .slice(0, 4)
    .map((ing) => getBeginnerIngredientBreakdown(product, ing));

  return (
    <section className="min-h-[calc(100vh-5rem)] bg-gradient-to-b from-[#DCEAFB]/65 via-[#F2F7FE] to-[#F8FBFF]">
      <div className="mx-auto max-w-5xl px-6 pt-32 pb-16 sm:px-10 md:pt-44">
        {/* Top Utility Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToSkinFit}
            className="inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-[#3B6EC2] transition-colors hover:text-[#14213D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
            <span>Adjust skin profile</span>
          </button>

          <button
            type="button"
            onClick={onRevisitProduct}
            className="inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-[#475875] transition-colors hover:text-[#14213D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
            <span>Revisit product ingredients</span>
          </button>
        </div>

        {/* Report Header */}
        <div className="mt-5 max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
            04 · Your Product Clarity Report
          </p>
          <h1 className="balance-text mt-2 font-serif text-3xl font-light leading-tight text-[#14213D] sm:text-4xl lg:text-[2.6rem]">
            Clarity summary for {product.brand} {product.name}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#475875]">
            Prepared for{' '}
            <span className="font-semibold text-[#14213D]">{skinType} skin</span>
            {concern ? (
              <>
                {' '}
                focusing on{' '}
                <span className="font-semibold text-[#14213D]">{concern.toLowerCase()}</span>
              </>
            ) : (
              ' (no specific primary concern selected)'
            )}
            .
          </p>
        </div>

        {/* Unified Editorial Frosted-Glass Dossier */}
        <article className="card-fade-up mt-8 overflow-hidden rounded-[32px] border border-white/90 bg-white/90 shadow-[0_24px_56px_-30px_rgba(20,33,61,0.18)] backdrop-blur-md">
          {/* SECTION 1: PRODUCT OVERVIEW */}
          <div className="grid grid-cols-1 gap-7 bg-gradient-to-br from-[#EEF4FF]/90 via-[#F8FBFF] to-white p-6 sm:p-9 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4">
              <div className="overflow-hidden rounded-[24px] border border-[#D6E4FF] bg-[#EEF4FF]">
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
                  className="aspect-[4/3.8] w-full"
                />
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-[#475875]">
                {product.imageNote}
              </p>
            </div>

            <div className="md:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3B6EC2]">
                Product overview
              </p>
              <h2 className="mt-2 font-serif text-2xl font-normal leading-snug text-[#14213D] sm:text-3xl">
                {product.name}
              </h2>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#475875]">
                <span className="font-semibold text-[#14213D]">{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{product.packSize}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {product.priceInr !== null ? `${formatInr(product.priceInr)} MRP` : 'Price unavailable'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{product.fragranceFree ? 'Fragrance-free' : 'Contains added fragrance'}</span>
              </div>

              <p className="mt-4 text-sm leading-[1.7] text-[#14213D]/90">
                {product.shortDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#A9C9F5]/35 pt-4">
                <div
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold ${verdictContainer}`}
                >
                  <VerdictIcon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>{evaluation.verdict}</span>
                </div>
                <span className="text-xs text-[#475875]">
                  Selected profile: <strong className="font-medium text-[#14213D]">{skinType}</strong>
                  {concern ? ` · ${concern}` : ''}
                </span>
              </div>
            </div>
          </div>

          {/* SECTION 2: WHAT'S INSIDE */}
          <div className="border-t border-[#A9C9F5]/35 p-6 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3B6EC2]">
              What&apos;s inside
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-light text-[#14213D]">
              Four highlighted ingredients
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {highlightedIngredients.map((item) => (
                <div
                  key={item.displayName}
                  className="border-t border-[#A9C9F5]/30 pt-4 first:border-t-0 first:pt-0 sm:first:border-t sm:first:pt-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-lg font-normal text-[#14213D]">
                      {item.displayName}
                    </h3>
                    <span className="text-[11.5px] font-medium text-[#3B6EC2] tabular-nums">
                      {item.verifiedConcentration ?? 'Concentration undisclosed'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475875]">
                    <span className="font-semibold text-[#14213D]">Function: </span>
                    {item.whatItDoes}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475875]">
                    <span className="font-semibold text-[#0D9488]">Potential benefits: </span>
                    {item.potentialBenefits}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 3: WHY IT MAY WORK FOR YOUR PROFILE */}
          <div className="border-t border-[#A9C9F5]/35 bg-[#F8FBFF]/75 p-6 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D9488]">
              Why it may work for your profile
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-light text-[#14213D]">
              Suitability reasoning for {skinType} skin
              {concern ? ` & ${concern.toLowerCase()}` : ''}
            </h2>

            <p className="mt-3 text-sm leading-[1.75] text-[#14213D]/90">
              {evaluation.potentialSuitability}
            </p>

            <div className="mt-5 border-t border-[#A9C9F5]/30 pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#14213D]">
                Ingredient relevance to your selection
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475875]">
                {evaluation.concernAlignmentNote}
              </p>

              {evaluation.ingredientRelevance.length > 0 && (
                <ul className="mt-3.5 space-y-2.5">
                  {evaluation.ingredientRelevance.map((rel) => (
                    <li
                      key={rel.ingredientName}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#475875]"
                    >
                      <span aria-hidden="true" className="mt-0.5 font-semibold text-[#0D9488]">
                        ·
                      </span>
                      <span>
                        <strong className="font-semibold text-[#14213D]">
                          {rel.ingredientName}
                          {rel.verifiedConcentration ? ` (${rel.verifiedConcentration})` : ''}:{' '}
                        </strong>
                        {rel.relevanceReason}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* SECTION 4: THINGS TO CONSIDER */}
          <div className="border-t border-[#A9C9F5]/35 bg-[#FFFBF4]/70 p-6 sm:p-9">
            <div className="flex items-center gap-2 text-[#92400E]">
              <AlertTriangle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em]">
                Things to consider before buying
              </p>
            </div>
            <h2 className="mt-1.5 font-serif text-2xl font-light text-[#14213D]">
              Sensitivities, precautions &amp; evidence limits
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-7 md:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#92400E]">
                  Potential irritants &amp; usage precautions
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#451A03]/90">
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

              <div className="border-t border-[#E7BA7B]/35 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-7">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#475875]">
                  Evidence &amp; formulation limitations
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#475875]">
                  {evaluation.evidenceLimitations.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="font-semibold text-[#3B6EC2]">
                        ·
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* SECTION 5: SOURCES & VERIFICATION */}
          <div className="border-t border-[#A9C9F5]/35 p-6 sm:p-9">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3B6EC2]">
                  Sources &amp; verification
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-light text-[#14213D]">
                  Where this information comes from
                </h2>
              </div>
              <p className="text-xs font-medium text-[#475875] tabular-nums">
                Status: <strong className="text-[#14213D]">{product.verificationStatus}</strong> ·
                Last verified: <strong className="text-[#14213D]">{product.lastVerifiedDate}</strong>
              </p>
            </div>

            {/* Source Reference Links */}
            <ul className="mt-5 space-y-2.5">
              {product.sources.map((source) => (
                <li
                  key={source.url + source.label}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#A9C9F5]/25 pb-2.5 text-xs last:border-b-0"
                >
                  <div className="min-w-0">
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#3B6EC2] underline-offset-4 hover:text-[#14213D] hover:underline"
                    >
                      <span>{source.label}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />
                    </a>
                  </div>
                  <span className="text-[11px] text-[#475875]">{source.type}</span>
                </li>
              ))}
            </ul>

            {/* Explicit Distinction: Verified Facts vs General Guidance */}
            <div className="mt-6 grid grid-cols-1 gap-5 rounded-2xl border border-[#D6E4FF] bg-[#F8FBFF] p-5 md:grid-cols-2">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#14213D]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" strokeWidth={2} aria-hidden="true" />
                  <span>Verified product facts</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475875]">
                  Product name, brand, pack size ({product.packSize}), INR MRP (
                  {product.priceInr !== null ? formatInr(product.priceInr) : 'unavailable'}),
                  official product photograph, full INCI list, and any explicitly listed active
                  percentages were checked against official brand disclosures on{' '}
                  {product.lastVerifiedDate}.
                </p>
              </div>

              <div className="border-t border-[#A9C9F5]/30 pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#14213D]">
                  <BookOpen className="h-3.5 w-3.5 text-[#3B6EC2]" strokeWidth={2} aria-hidden="true" />
                  <span>General educational guidance</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475875]">
                  Ingredient roles, skin-fit explanations, and usage precautions are general
                  educational summaries derived from predefined formulation rules. Individual skin
                  tolerance varies; this report does not diagnose skin conditions or replace medical
                  advice.
                </p>
              </div>
            </div>
          </div>

          {/* BALANCED SUMMARY */}
          <div className="border-t border-[#A9C9F5]/40 bg-gradient-to-r from-[#14213D] via-[#1C3159] to-[#14213D] p-6 text-[#F8FBFF] sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A9C9F5]">
              Balanced summary
            </p>
            <p className="mt-2.5 max-w-3xl font-serif text-lg font-light leading-relaxed text-[#F8FBFF] sm:text-xl">
              {evaluation.balancedSummary}
            </p>
            <p className="mt-3 text-xs text-[#DCEAFB]/80">
              TVACHA does not sell products or guarantee compatibility — use this clarity report to
              decide comfortably on your own terms.
            </p>
          </div>
        </article>

        {/* Bottom Working Actions */}
        <div className="mt-10 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onRevisitProduct}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#A9C9F5]/65 bg-white/90 px-6 py-2.5 text-xs font-medium text-[#14213D] whitespace-nowrap transition-colors hover:border-[#3B6EC2]/50 hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#3B6EC2]" strokeWidth={1.9} aria-hidden="true" />
            <span>Revisit this product</span>
          </button>

          <button
            type="button"
            onClick={onExploreAnother}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#14213D] px-7 py-2.5 text-xs font-medium text-[#F8FBFF] shadow-[0_14px_30px_-14px_rgba(20,33,61,0.45)] whitespace-nowrap transition-colors hover:bg-[#3B6EC2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
          >
            <span>Explore another curated product</span>
          </button>
        </div>
      </div>
    </section>
  );
}
