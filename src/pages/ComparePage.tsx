import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, formatInr } from '../data/products';
import { Product } from '../types/skincare';
import { ProductImage } from '../components/ProductImage';
import { RouteView } from '../components/Header';

interface ComparePageProps {
  compareIds: string[];
  onSetComparePair: (ids: [string, string]) => void;
  onNavigate: (route: RouteView) => void;
}

const PRESET_PAIRS: { label: string; ids: [string, string] }[] = [
  {
    label: 'Cleansers',
    ids: ['cetaphil-gentle-skin-cleanser', 'simple-refreshing-facial-wash'],
  },
  {
    label: 'Moisturisers',
    ids: ['reequil-ceramide-hyaluronic-moisturiser', 'bioderma-atoderm-creme-ultra'],
  },
  {
    label: 'Sunscreens',
    ids: ['reequil-ultra-matte-sunscreen', 'minimalist-multi-vitamin-spf-50'],
  },
  {
    label: 'Serums',
    ids: ['minimalist-niacinamide-5-serum', 'deconstruct-clearing-serum'],
  },
];

function buildMeaningfulDifferences(left: Product, right: Product) {
  let pricingSummary = `${left.brand} (${left.packSize}) is listed at ${formatInr(left.priceInr)} MRP, while ${right.brand} (${right.packSize}) is listed at ${formatInr(right.priceInr)} MRP.`;
  if (left.priceInr !== null && right.priceInr !== null) {
    const diff = Math.abs(left.priceInr - right.priceInr);
    if (diff === 0) {
      pricingSummary = `Both are listed at the same verified MRP (${formatInr(left.priceInr)}), with ${left.brand} offering ${left.packSize} and ${right.brand} offering ${right.packSize}.`;
    } else {
      const lower = left.priceInr < right.priceInr ? left : right;
      const higher = left.priceInr < right.priceInr ? right : left;
      pricingSummary = `${lower.brand} ${lower.name} costs ₹${diff.toLocaleString('en-IN')} less upfront (${formatInr(lower.priceInr)} for ${lower.packSize} vs. ${formatInr(higher.priceInr)} for ${higher.packSize}). Remember to factor in pack size when comparing everyday value.`;
    }
  }

  let fragranceSummary: string;
  if (left.fragranceFree && right.fragranceFree) {
    fragranceSummary =
      'Both formulas omit added fragrance—a helpful baseline if your skin reacts to perfumed skincare.';
  } else if (!left.fragranceFree && !right.fragranceFree) {
    fragranceSummary =
      'Both formulas disclose added fragrance. If you have a known fragrance sensitivity, consider browsing our fragrance-free filter in the shop.';
  } else {
    const ff = left.fragranceFree ? left : right;
    const scented = left.fragranceFree ? right : left;
    fragranceSummary = `${ff.brand} ${ff.name} is completely fragrance-free, whereas ${scented.brand} ${scented.name} includes added fragrance—worth noting if your skin is easily sensitised.`;
  }

  const leftFocus = left.keyIngredients
    .slice(0, 2)
    .map((i) => i.name)
    .join(' and ');
  const rightFocus = right.keyIngredients
    .slice(0, 2)
    .map((i) => i.name)
    .join(' and ');

  const ingredientSummary =
    left.category === right.category
      ? `Both sit in ${left.category}, yet they lean on different key ingredients: ${left.brand} centres on ${leftFocus}, while ${right.brand} centres on ${rightFocus}.`
      : `These play different roles in a routine—${left.brand} is a ${left.category.slice(0, -1).toLowerCase()} built around ${leftFocus}, whereas ${right.brand} is a ${right.category.slice(0, -1).toLowerCase()} built around ${rightFocus}.`;

  return [
    { label: 'Formulation & ingredients', text: ingredientSummary },
    { label: 'Fragrance & sensitivity', text: fragranceSummary },
    { label: 'Verified price & pack size', text: pricingSummary },
  ];
}

export function ComparePage({
  compareIds,
  onSetComparePair,
  onNavigate,
}: ComparePageProps) {
  const leftId = compareIds[0] ?? 'reequil-ultra-matte-sunscreen';
  const rightId =
    compareIds[1] ??
    (leftId === 'minimalist-multi-vitamin-spf-50'
      ? 'reequil-ultra-matte-sunscreen'
      : 'minimalist-multi-vitamin-spf-50');

  const leftProduct = PRODUCTS.find((p) => p.id === leftId) ?? PRODUCTS[0];
  const rightProduct = PRODUCTS.find((p) => p.id === rightId) ?? PRODUCTS[1];

  const keyDifferences = useMemo(
    () => buildMeaningfulDifferences(leftProduct, rightProduct),
    [leftProduct, rightProduct]
  );

  return (
    <div>
      {/* Luminous Periwinkle-to-Glacier Header */}
      <section className="bg-gradient-to-b from-[#A9C9F5]/65 via-[#DCEAFB]/75 to-[#F8FBFF]">
        <div className="mx-auto max-w-6xl px-6 pt-36 pb-12 sm:px-10 md:pt-40 lg:pt-44 sm:pb-16">
          <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
            Optional decision helper
          </p>
          <h1 className="balance-text mt-2 font-serif text-4xl font-light tracking-[-0.015em] text-[#14213D] sm:text-5xl">
            How do two formulas actually differ?
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475875] sm:text-base">
            Deciding between two options? Pick any pair below for a calm, everyday summary of what
            sets them apart in ingredients, purpose, and verified pricing.
          </p>

          {/* Quick Category Pair Presets */}
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-[#3B6EC2]">Popular pairs:</span>
            {PRESET_PAIRS.map((pair) => {
              const isCurrent =
                (leftProduct.id === pair.ids[0] && rightProduct.id === pair.ids[1]) ||
                (leftProduct.id === pair.ids[1] && rightProduct.id === pair.ids[0]);
              return (
                <button
                  key={pair.label}
                  type="button"
                  onClick={() => onSetComparePair(pair.ids)}
                  className={`min-h-9 rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-[#14213D] text-[#F8FBFF] shadow-sm'
                      : 'border border-white/85 bg-[#F8FBFF]/75 text-[#14213D] hover:bg-white'
                  }`}
                >
                  {pair.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-8 sm:px-10 sm:py-12">
        {/* Product Selectors */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            {
              label: 'First formula',
              current: leftProduct,
              otherId: rightProduct.id,
              side: 'left' as const,
            },
            {
              label: 'Second formula',
              current: rightProduct,
              otherId: leftProduct.id,
              side: 'right' as const,
            },
          ].map((slot) => (
            <div
              key={slot.label}
              className="rounded-3xl border border-[#A9C9F5]/45 bg-white/88 p-5 shadow-[0_14px_34px_-24px_rgba(20,33,61,0.12)] sm:p-6"
            >
              <label
                htmlFor={`compare-select-${slot.side}`}
                className="block text-xs font-semibold text-[#3B6EC2]"
              >
                {slot.label}
              </label>
              <select
                id={`compare-select-${slot.side}`}
                value={slot.current.id}
                onChange={(e) => {
                  const nextId = e.target.value;
                  if (slot.side === 'left') {
                    onSetComparePair([nextId, slot.otherId]);
                  } else {
                    onSetComparePair([slot.otherId, nextId]);
                  }
                }}
                className="mt-2 h-11 w-full rounded-2xl border border-[#A9C9F5]/45 bg-[#F8FBFF] px-3 text-sm font-medium text-[#14213D] focus:border-[#3B6EC2] focus:bg-white focus:outline-none"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id} disabled={p.id === slot.otherId}>
                    {p.brand} — {p.name} ({p.category})
                  </option>
                ))}
              </select>

              <div className="mt-5 flex items-center gap-4">
                <ProductImage
                  src={slot.current.image}
                  alt={slot.current.imageAlt}
                  brand={slot.current.brand}
                  title={slot.current.name}
                  category={slot.current.category}
                  packagingFormat={slot.current.packagingFormat}
                  activeLabel={slot.current.illustrationLabel}
                  packSize={slot.current.packSize}
                  backdropHex={slot.current.cardBackdropHex}
                  presentation={slot.current.imagePresentation}
                  compact
                  className="h-24 w-24 shrink-0 rounded-2xl border border-[#A9C9F5]/35"
                />
                <div className="min-w-0">
                  <p className="text-xs text-[#475875]">
                    <span className="font-semibold text-[#3B6EC2]">{slot.current.brand}</span> ·{' '}
                    {slot.current.category}
                  </p>
                  <h2 className="mt-1 font-serif text-xl font-light leading-snug text-[#14213D]">
                    {slot.current.name}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-[#14213D] tabular-nums">
                    {formatInr(slot.current.priceInr)}{' '}
                    <span className="text-xs font-normal text-[#475875]">
                      MRP · {slot.current.packSize}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Plain-Language Meaningful Differences Summary */}
        <section className="mt-8 rounded-3xl border border-[#A9C9F5]/50 bg-[#DCEAFB]/60 p-7 sm:p-9">
          <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
            The meaningful differences
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-light text-[#14213D] sm:text-3xl">
            What actually sets these two apart
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {keyDifferences.map((diff) => (
              <div
                key={diff.label}
                className="rounded-2xl border border-white/85 bg-[#F8FBFF]/90 p-5"
              >
                <h3 className="font-serif text-lg font-normal text-[#14213D]">{diff.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475875]">{diff.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Side-by-Side Plain-Language Profiles */}
        <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            {
              product: leftProduct,
              surfaceClass: 'border-[#0D9488]/20 bg-[#E6F6F4]/45',
            },
            {
              product: rightProduct,
              surfaceClass: 'border-[#A9C9F5]/50 bg-[#DCEAFB]/40',
            },
          ].map(({ product, surfaceClass }) => (
            <article
              key={product.id}
              className={`flex flex-col rounded-3xl border p-7 sm:p-8 ${surfaceClass}`}
            >
              <div>
                <p className="text-xs font-semibold text-[#3B6EC2]">
                  {product.brand} · {product.packSize} · {formatInr(product.priceInr)} MRP
                </p>
                <h3 className="mt-1 font-serif text-2xl font-light text-[#14213D]">
                  {product.name}
                </h3>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="font-sans text-xs font-semibold tracking-wide text-[#3B6EC2]">
                    Intended purpose
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#14213D]">
                    {product.purpose.evidencePerspective}
                  </p>
                </div>

                <div className="border-t border-[#A9C9F5]/35 pt-5">
                  <h4 className="font-sans text-xs font-semibold tracking-wide text-[#3B6EC2]">
                    Key ingredients inside
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#14213D]">
                    {product.keyIngredients.slice(0, 3).map((ing) => (
                      <li key={ing.name}>
                        <span className="font-semibold">{ing.name}</span>
                        <span className="text-[#475875]"> — {ing.plainExplanation}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#A9C9F5]/35 pt-5">
                  <h4 className="font-sans text-xs font-semibold tracking-wide text-[#0D9488]">
                    Best suited for
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#14213D]">
                    {product.suitability.maySuit.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="font-semibold text-[#0D9488]">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#A9C9F5]/35 pt-5">
                  <h4 className="font-sans text-xs font-semibold tracking-wide text-[#E11D48]">
                    Things to keep in mind
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#475875]">
                    {product.cautions.potentialIrritants.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-3 pt-7">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'product', slug: product.slug })}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/90 bg-[#F8FBFF]/90 px-4 py-2 text-xs font-medium text-[#14213D] transition-colors hover:bg-white cursor-pointer"
                >
                  <span>Read full breakdown</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
