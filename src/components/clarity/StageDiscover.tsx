import { ArrowRight } from 'lucide-react';
import { CURATED_PRODUCTS } from '../../data/clarityEngine';
import { BRAND_CONFIG } from '../../data/brand';
import { formatInr } from '../../data/products';
import { Product } from '../../types/skincare';
import { ProductImage } from '../ProductImage';

interface StageDiscoverProps {
  selectedProductSlug: string | null;
  onSelectProduct: (product: Product) => void;
}

export function StageDiscover({ selectedProductSlug, onSelectProduct }: StageDiscoverProps) {
  return (
    <div>
      {/* Luminous Periwinkle Hero Canvas — Preserves Original TVACHA Atmosphere */}
      <section className="hero-atmosphere relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-28 right-[10%] h-[30rem] w-[30rem] rounded-full bg-white/45 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-6 left-[38%] h-[18rem] w-[26rem] rounded-full bg-[#A9C9F5]/35 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-14 sm:px-10 md:pt-44 md:pb-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#3B6EC2]">
              {BRAND_CONFIG.shortTagline}
            </p>
            <h1 className="balance-text mt-3 font-serif text-[2.45rem] font-light leading-[1.08] tracking-[-0.02em] text-[#14213D] sm:text-[3.25rem] lg:text-[3.85rem]">
              Understand one skincare product,{' '}
              <em className="italic font-light text-[#3B6EC2]">before you buy.</em>
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-[1.72] text-[#475875] sm:text-base">
              Ingredient lists and product claims can feel overwhelming. Pick one verified formula
              below to explore what is inside, check how it aligns with your skin profile, and get a
              calm, source-backed clarity report.
            </p>

            {/* Clean Unboxed Philosophy Sequence */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.14em] uppercase text-[#14213D]/80">
              <span>01 Discover</span>
              <span aria-hidden="true" className="text-[#3B6EC2]">
                →
              </span>
              <span>02 Understand</span>
              <span aria-hidden="true" className="text-[#3B6EC2]">
                →
              </span>
              <span>03 Check Skin Fit</span>
              <span aria-hidden="true" className="text-[#3B6EC2]">
                →
              </span>
              <span>04 Clarity Report</span>
            </div>
          </div>
        </div>
      </section>

      {/* Curated 5-Product Discovery Collection */}
      <section
        aria-label="Curated skincare products"
        className="mx-auto max-w-6xl px-6 py-12 sm:px-10 sm:py-16"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
              01 · Curated collection
            </p>
            <h2 className="balance-text mt-1.5 font-serif text-3xl font-light text-[#14213D] sm:text-[2.15rem]">
              Choose a product to decode
            </h2>
          </div>
          <p className="text-xs text-[#475875]">
            {CURATED_PRODUCTS.length} verified formulas · Official INCI lists &amp; dated sources
          </p>
        </div>

        {CURATED_PRODUCTS.length === 0 ? (
          <div className="mt-8 rounded-[28px] border border-[#A9C9F5]/45 bg-white/85 px-6 py-14 text-center">
            <p className="font-serif text-xl font-light text-[#14213D]">
              Curated products are currently unavailable.
            </p>
            <p className="mt-2 text-sm text-[#475875]">
              Please refresh the page to reload the verified skincare collection.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {CURATED_PRODUCTS.map((product, index) => {
              const isPreviouslySelected = selectedProductSlug === product.slug;
              return (
                <article
                  key={product.id}
                  className={`card-fade-up group flex flex-col overflow-hidden rounded-[28px] border bg-white/88 backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isPreviouslySelected
                      ? 'border-[#3B6EC2]/55 shadow-[0_22px_48px_-26px_rgba(59,110,194,0.32)] ring-1 ring-[#3B6EC2]/20'
                      : 'border-[#D6E4FF] shadow-[0_18px_40px_-28px_rgba(20,33,61,0.16)] hover:-translate-y-1 hover:border-[#3B6EC2]/45 hover:shadow-[0_24px_48px_-26px_rgba(59,110,194,0.24)]'
                  }`}
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  {/* Unified Cool Periwinkle Studio Image Container */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3B6EC2]"
                    aria-label={`Understand ${product.brand} ${product.name}`}
                  >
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
                      className="aspect-[4/3.6] w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </button>

                  {/* Editorial Details & Single Primary Action */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475875]">
                      <span className="font-semibold text-[#3B6EC2]">{product.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {product.priceInr !== null ? formatInr(product.priceInr) : 'Price unavailable'}
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif text-[1.3rem] font-normal leading-snug text-[#14213D]">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#475875]">
                      {product.shortDescription}
                    </p>

                    <div className="mt-auto pt-5">
                      <p className="mb-3.5 text-[11.5px] text-[#475875]/90 tabular-nums">
                        {product.packSize} · {product.fragranceFree ? 'Fragrance-free' : 'Contains fragrance'} · Verified {product.lastVerifiedDate}
                      </p>

                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="group/cta inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#14213D] px-5 py-2.5 text-xs font-medium tracking-wide text-[#F8FBFF] whitespace-nowrap transition-all duration-200 hover:bg-[#3B6EC2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
                      >
                        <span>Understand this product</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
