import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG, CATEGORIES } from '../data/brand';
import { PRODUCTS } from '../data/products';
import { RouteView } from '../components/Header';
import {
  IngredientStageKey,
  IngredientTextureStage,
} from '../components/IngredientTextureStage';
import minimalistHeroCutout from '../assets/products/hero/minimalist-niacinamide-cutout.png';
import reequilCeramideHeroCutout from '../assets/products/hero/reequil-ceramide-cutout.png';
import biodermaHeroCutout from '../assets/products/hero/bioderma-atoderm-cutout.png';
import reequilSunscreenHeroCutout from '../assets/products/hero/reequil-sunscreen-cutout.png';
import deconstructHeroCutout from '../assets/products/hero/deconstruct-clearing-cutout.png';

interface HomePageProps {
  onNavigate: (route: RouteView) => void;
  compareIds: string[];
  onToggleCompare: (productId: string) => void;
}

interface HeroShowcaseSlot {
  productId: string;
  cutoutSrc: string;
  heightClass: string;
  positionClass: string;
}

const HERO_SHOWCASE_SLOTS: HeroShowcaseSlot[] = [
  {
    productId: 'minimalist-niacinamide-5-serum',
    cutoutSrc: minimalistHeroCutout,
    heightClass: 'h-[148px] sm:h-[182px] md:h-[160px] lg:h-[192px]',
    positionClass: 'z-20 -mr-2 sm:-mr-3 mb-0.5',
  },
  {
    productId: 'reequil-ceramide-hyaluronic-moisturiser',
    cutoutSrc: reequilCeramideHeroCutout,
    heightClass: 'h-[196px] sm:h-[244px] md:h-[214px] lg:h-[258px]',
    positionClass: 'z-10 -mr-2 sm:-mr-3 mb-2',
  },
  {
    productId: 'bioderma-atoderm-creme-ultra',
    cutoutSrc: biodermaHeroCutout,
    heightClass: 'h-[236px] sm:h-[296px] md:h-[262px] lg:h-[314px]',
    positionClass: 'z-20 mb-1.5',
  },
  {
    productId: 'reequil-ultra-matte-sunscreen',
    cutoutSrc: reequilSunscreenHeroCutout,
    heightClass: 'h-[188px] sm:h-[234px] md:h-[206px] lg:h-[248px]',
    positionClass: 'z-10 -ml-2 sm:-ml-3 mb-2',
  },
  {
    productId: 'deconstruct-clearing-serum',
    cutoutSrc: deconstructHeroCutout,
    heightClass: 'h-[144px] sm:h-[178px] md:h-[156px] lg:h-[186px]',
    positionClass: 'z-20 -ml-2 sm:-ml-3 mb-0.5',
  },
];

const CATEGORY_PREVIEW_CUTOUTS: Partial<Record<string, string>> = {
  'reequil-ceramide-hyaluronic-moisturiser': reequilCeramideHeroCutout,
  'reequil-ultra-matte-sunscreen': reequilSunscreenHeroCutout,
  'minimalist-niacinamide-5-serum': minimalistHeroCutout,
};

interface TranslatedIngredient {
  name: IngredientStageKey;
  matchTerm: string;
  role: string;
  whatItDoes: string;
  bestFor: string;
  watchOutFor: string;
}

const SIMPLE_INGREDIENTS: TranslatedIngredient[] = [
  {
    name: 'Niacinamide',
    matchTerm: 'niacinamide',
    role: 'Vitamin B3',
    whatItDoes:
      'A form of vitamin B3 that helps reinforce the skin barrier, moderate surface oiliness, and gradually soften the look of uneven tone.',
    bestFor:
      'Most skin types—especially combination, oily, or dull skin looking for steady daily support at 2%–5%.',
    watchOutFor:
      'High 10%+ strengths can feel tingly or flushing on reactive skin; gentler 2%–5% formulas often work just as well.',
  },
  {
    name: 'Glycerin',
    matchTerm: 'glycerin',
    role: 'Hydrating humectant',
    whatItDoes:
      'A dependable, moisture-binding humectant that draws water into the outer skin layer so skin feels cushioned and supple.',
    bestFor:
      'Every skin type—including dehydrated, dry, and easily irritated skin seeking reliable everyday hydration.',
    watchOutFor:
      'Works best when applied to slightly damp skin and sealed under a light moisturiser in very dry air.',
  },
  {
    name: 'Ceramides',
    matchTerm: 'ceramide',
    role: 'Barrier lipids',
    whatItDoes:
      'Skin-identical waxy lipids that sit between surface skin cells to cushion tightness and slow transepidermal moisture loss.',
    bestFor:
      'Dry, flaky, or over-exfoliated skin—and anyone rebuilding comfort alongside retinoids or acids.',
    watchOutFor:
      'Richer ceramide creams can feel heavy on very oily skin in humid weather; look for lighter gel-cream textures if prone to shine.',
  },
  {
    name: 'Salicylic Acid',
    matchTerm: 'salicylic acid',
    role: 'Oil-soluble BHA',
    whatItDoes:
      'An oil-soluble beta-hydroxy acid that slips into oil-lined pores to loosen excess sebum and dead surface buildup.',
    bestFor:
      'Oily, congested, or breakout-prone skin dealing with blackheads, whiteheads, or stubborn T-zone buildup.',
    watchOutFor:
      'Overusing daily leave-on BHA can dry or sensitise the barrier—start 2–3 nights a week, or choose a brief rinse-off cleanser.',
  },
];

const STANDARDS_HIGHLIGHTS = [
  {
    title: 'Evaluated by formula',
    detail: 'Every product earns its place individually—never through blanket brand approval.',
  },
  {
    title: 'Full ingredient disclosure',
    detail: 'Complete INCI lists, fragrance notes, and honest cautions right beside benefits.',
  },
  {
    title: 'Evidence over hype',
    detail: 'Brand claims clearly separated from independent dermatological science.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedIngredient, setSelectedIngredient] = useState<IngredientStageKey>(
    SIMPLE_INGREDIENTS[0].name
  );

  const activeIngredient =
    SIMPLE_INGREDIENTS.find((item) => item.name === selectedIngredient) ?? SIMPLE_INGREDIENTS[0];

  const matchingProducts = PRODUCTS.filter((p) =>
    p.fullIngredientList.toLowerCase().includes(activeIngredient.matchTerm)
  ).slice(0, 3);

  const heroProducts = HERO_SHOWCASE_SLOTS.map((slot) => ({
    ...slot,
    product: PRODUCTS.find((p) => p.id === slot.productId),
  })).filter((entry): entry is HeroShowcaseSlot & { product: (typeof PRODUCTS)[number] } =>
    Boolean(entry.product)
  );

  return (
    <div>
      {/* 1. Balanced Two-Column Desktop Hero with 5-Product Frosted-Glass Pedestal Showcase */}
      <section className="hero-atmosphere relative overflow-hidden">
        {/* Restrained directional sunlight reflection */}
        <div
          className="pointer-events-none absolute -top-28 right-[10%] h-[30rem] w-[30rem] rounded-full bg-white/45 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-6 left-[42%] h-[18rem] w-[26rem] rounded-full bg-[#A9C9F5]/35 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-14 sm:px-10 md:pt-40 lg:flex lg:min-h-[min(88vh,740px)] lg:items-center lg:pt-40 lg:pb-14">
          <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* LEFT 50%: Editorial Typography & Primary CTA */}
            <div className="lg:col-span-6 lg:pr-4">
              <h1 className="balance-text font-serif text-[2.65rem] font-light leading-[1.06] tracking-[-0.02em] text-[#14213D] sm:text-[3.35rem] md:text-[3.05rem] lg:text-[3.95rem] xl:text-[4.25rem]">
                Decode Your Routine,{' '}
                <em className="italic font-light text-[#3B6EC2]">With Clarity.</em>
              </h1>

              <p className="mt-5 max-w-md text-[15px] leading-[1.7] text-[#475875] sm:mt-6 sm:text-base">
                {BRAND_CONFIG.heroSubtitle}
              </p>

              {/* Single Prominent Primary CTA */}
              <div className="mt-8 sm:mt-9">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'shop' })}
                  className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#14213D] px-8 py-3.5 text-sm font-medium text-[#F8FBFF] shadow-[0_18px_36px_-14px_rgba(20,33,61,0.45)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3B6EC2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B6EC2]"
                >
                  <span>Explore Skincare</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* RIGHT 50%: Five-Product Editorial Showcase on Frosted-Glass Pedestal */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto flex w-full max-w-[560px] flex-col items-center">
                {/* Soft luminous studio halo behind product arrangement */}
                <div
                  className="pointer-events-none absolute inset-x-10 top-6 bottom-6 rounded-full bg-white/55 blur-2xl"
                  aria-hidden="true"
                />

                {/* Five Authentic Transparent Product Cutouts with Varied Heights */}
                <div
                  className="relative z-10 flex w-full items-end justify-center px-1 pt-2 pb-4"
                  role="group"
                  aria-label="Featured curated skincare products"
                >
                  {heroProducts.map(({ product, cutoutSrc, heightClass, positionClass }) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => onNavigate({ name: 'product', slug: product.slug })}
                      title={`${product.brand} — ${product.name}`}
                      aria-label={`Inspect ${product.brand} ${product.name} ingredients and details`}
                      className={`group relative flex shrink-0 items-end justify-center transition-all duration-300 ease-out cursor-pointer hover:z-30 hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B6EC2] ${positionClass}`}
                    >
                      <img
                        src={cutoutSrc}
                        alt={product.imageAlt}
                        className={`${heightClass} w-auto max-w-none object-contain drop-shadow-[0_18px_22px_rgba(20,33,61,0.18)] transition-all duration-300`}
                      />
                    </button>
                  ))}
                </div>

                {/* Subtle Frosted-Glass Pedestal */}
                <div
                  className="pointer-events-none relative -mt-7 h-11 w-[95%] rounded-[999px] border border-white/90 bg-gradient-to-b from-white/75 via-[#DCEAFB]/50 to-white/25 shadow-[0_22px_38px_-18px_rgba(20,33,61,0.22)] backdrop-blur-md"
                  aria-hidden="true"
                >
                  <div className="mx-auto mt-2.5 h-3.5 w-[78%] rounded-full bg-[#14213D]/12 blur-md" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Clean Category Section — Cleansers, Moisturisers, Sunscreens, Serums */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-serif text-3xl font-light tracking-[-0.015em] text-[#14213D] sm:text-[2.5rem]">
            Shop by category
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'shop' })}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B6EC2] hover:text-[#14213D] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>All {PRODUCTS.length} formulas</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const categoryProducts = PRODUCTS.filter((p) => p.category === category.id);
            const preview = categoryProducts[0];
            const previewSrc = preview
              ? (CATEGORY_PREVIEW_CUTOUTS[preview.id] ?? preview.image)
              : null;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onNavigate({ name: 'shop', category: category.id })}
                className={`group flex flex-col justify-between overflow-hidden rounded-[26px] border p-6 text-left shadow-[0_14px_30px_-24px_rgba(20,33,61,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-24px_rgba(59,110,194,0.24)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] ${category.tintBg} ${category.borderTint}`}
              >
                {preview && previewSrc && (
                  <div className="mb-6 flex h-44 w-full items-center justify-center rounded-[20px] border border-white/80 bg-white/65 p-4">
                    <div className="flex h-full w-full items-center justify-center mix-blend-multiply [mask-image:radial-gradient(ellipse_78%_82%_at_50%_50%,black_64%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_78%_82%_at_50%_50%,black_64%,transparent_100%)]">
                      <img
                        src={previewSrc}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain mix-blend-multiply brightness-[1.08] contrast-[1.12] transition-transform duration-300 ease-out group-hover:scale-[1.07]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-light text-[#14213D]">
                      {category.title}
                    </h3>
                    <span className="text-xs font-medium text-[#3B6EC2] tabular-nums">
                      {categoryProducts.length}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475875]">
                    {category.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Ingredient Transparency — Atmospheric Glacier Mist Band with Selective Frosted Surface */}
      <section className="glacier-wash my-4 py-20 sm:my-6 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Calm, Editorial Visual Stage */}
            <div className="lg:col-span-5">
              <IngredientTextureStage ingredientId={activeIngredient.name} />
            </div>

            {/* Interactive Plain-Language Ingredient Translation */}
            <div className="lg:col-span-7">
              <h2 className="balance-text font-serif text-3xl font-light leading-tight tracking-[-0.015em] text-[#14213D] sm:text-[2.6rem]">
                Ingredients, <em className="italic font-light text-[#3B6EC2]">translated.</em>
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#475875] sm:text-base">
                Every bottle comes with simple, honest explanations of what key ingredients actually
                do—no chemistry degree needed.
              </p>

              {/* Interactive Ingredient Selector */}
              <div
                className="mt-8 flex flex-wrap gap-2.5"
                role="tablist"
                aria-label="Explore common skincare ingredients"
              >
                {SIMPLE_INGREDIENTS.map((item) => {
                  const isActive = item.name === activeIngredient.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedIngredient(item.name)}
                      className={`min-h-10 rounded-full px-5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] ${
                        isActive
                          ? 'bg-[#14213D] text-[#F8FBFF] shadow-sm'
                          : 'border border-white/85 bg-[#F8FBFF]/80 text-[#14213D] hover:bg-white'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>

              {/* Synced Crossfading Frosted-Glass Explanation Surface */}
              <div className="frosted-surface mt-6 rounded-[28px] border border-white/90 p-7 sm:p-8 shadow-[0_18px_40px_-24px_rgba(20,33,61,0.16)]">
                <div key={activeIngredient.name} className="ingredient-crossfade">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-light text-[#14213D]">
                      {activeIngredient.name}
                    </h3>
                    <span className="text-xs font-medium text-[#0D9488]">
                      {activeIngredient.role}
                    </span>
                  </div>

                  <div className="mt-4 space-y-3.5 text-sm leading-[1.7] text-[#475875]">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wide text-[#3B6EC2]">
                        What it actually does
                      </p>
                      <p className="mt-1 text-[#14213D]/90">{activeIngredient.whatItDoes}</p>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 border-t border-[#A9C9F5]/30 pt-3.5 sm:grid-cols-2 sm:gap-5">
                      <div>
                        <p className="text-[11px] font-semibold tracking-wide text-[#0D9488]">
                          Best for
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#475875] sm:text-[13px]">
                          {activeIngredient.bestFor}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold tracking-wide text-[#E11D48]">
                          Watch out for
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#475875] sm:text-[13px]">
                          {activeIngredient.watchOutFor}
                        </p>
                      </div>
                    </div>
                  </div>

                  {matchingProducts.length > 0 && (
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#A9C9F5]/35 pt-4 text-xs">
                      <span className="font-medium text-[#475875]">Found in:</span>
                      {matchingProducts.map((prod) => (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => onNavigate({ name: 'product', slug: prod.slug })}
                          className="inline-flex items-center gap-1 font-medium text-[#3B6EC2] hover:text-[#14213D] hover:underline underline-offset-4 cursor-pointer"
                        >
                          <span>
                            {prod.brand} {prod.name}
                          </span>
                          <ArrowUpRight className="h-3 w-3 shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'discover' })}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B6EC2] hover:text-[#14213D] hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>Read our beginner ingredient guides</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Small, Elegant Standards & Transparency Section */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
        <div className="rounded-[34px] border border-[#A9C9F5]/45 bg-gradient-to-br from-[#DCEAFB]/75 via-[#EFF6FE] to-[#E3F5F3]/55 px-7 py-12 sm:px-14 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#0D9488]">Our standards</p>
              <h2 className="balance-text mt-3 font-serif text-3xl font-light leading-snug text-[#14213D] sm:text-[2.35rem]">
                Thoughtfully curated skincare. Nothing important left unexplained.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:text-right">
              <button
                type="button"
                onClick={() => onNavigate({ name: 'standards' })}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/90 bg-[#F8FBFF]/90 px-6 py-2.5 text-xs font-semibold text-[#14213D] shadow-[0_10px_24px_-14px_rgba(20,33,61,0.18)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white hover:text-[#3B6EC2] cursor-pointer"
              >
                <span>Read our selection standards</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#A9C9F5]/45 pt-9 md:grid-cols-3">
            {STANDARDS_HIGHLIGHTS.map((item) => (
              <div key={item.title}>
                <h3 className="font-serif text-xl font-normal text-[#14213D]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475875]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
