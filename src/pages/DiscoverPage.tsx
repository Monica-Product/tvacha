import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { DISCOVER_ARTICLES } from '../data/discover';
import { PRODUCTS, formatInr } from '../data/products';
import { RouteView } from '../components/Header';

interface DiscoverPageProps {
  initialArticleId?: string;
  onNavigate: (route: RouteView) => void;
}

const INGREDIENT_GLOSSARY = [
  {
    name: 'Niacinamide',
    matchTerm: 'niacinamide',
    category: 'Vitamin B3 · Barrier & tone',
    plainSummary:
      'A form of vitamin B3 that can help support the skin barrier and improve the appearance of uneven skin tone, especially at moderate strengths (2–5%).',
  },
  {
    name: 'Glycerin',
    matchTerm: 'glycerin',
    category: 'Humectant · Everyday hydration',
    plainSummary:
      'An ingredient that attracts water and helps keep skin hydrated. Reliable, gentle, and well tolerated across nearly all skin types.',
  },
  {
    name: 'Salicylic Acid',
    matchTerm: 'salicylic acid',
    category: 'BHA · Oil-soluble exfoliant',
    plainSummary:
      'Moves into oil-lined pores to help loosen excess sebum and dead surface cells. Helpful for congestion, though frequent use can dry sensitive skin.',
  },
  {
    name: 'Ceramides',
    matchTerm: 'ceramide',
    category: 'Barrier lipids',
    plainSummary:
      'Waxy molecules naturally found between skin cells that help hold moisture in and shield against dryness.',
  },
  {
    name: 'Panthenol',
    matchTerm: 'panthenol',
    category: 'Pro-Vitamin B5 · Soothing humectant',
    plainSummary:
      'Draws in moisture and calms skin discomfort, making cleansers, serums, and barrier creams feel gentler.',
  },
  {
    name: 'Alpha Arbutin',
    matchTerm: 'alpha-arbutin',
    category: 'Tone-evening active',
    plainSummary:
      'A gentle hydroquinone derivative used up to 2% in leave-on facial serums to gradually soften the look of dark marks when paired with sunscreen.',
  },
  {
    name: 'Hyaluronic Acid',
    matchTerm: 'hyaluron',
    category: 'Humectant (Sodium Hyaluronate)',
    plainSummary:
      'Binds surface water for a smoother, temporarily plumper feel. Works best sealed under a moisturiser.',
  },
  {
    name: 'Zinc Oxide',
    matchTerm: 'zinc oxide',
    category: 'Mineral UV filter',
    plainSummary:
      'Broad-spectrum mineral filter offering photostable protection across UVA and UVB wavelengths.',
  },
  {
    name: 'Mineral Oil',
    matchTerm: 'mineral oil',
    category: 'Inert occlusive',
    plainSummary:
      'Highly purified, chemically stable occlusive that slows water loss from dry skin and rarely triggers allergic reactions.',
  },
];

export function DiscoverPage({ initialArticleId, onNavigate }: DiscoverPageProps) {
  const [activeId, setActiveId] = useState<string>(
    initialArticleId && DISCOVER_ARTICLES.some((a) => a.id === initialArticleId)
      ? initialArticleId
      : DISCOVER_ARTICLES[0].id
  );
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [selectedIngredient, setSelectedIngredient] = useState<string>(INGREDIENT_GLOSSARY[0].name);

  useEffect(() => {
    if (initialArticleId && DISCOVER_ARTICLES.some((a) => a.id === initialArticleId)) {
      setActiveId(initialArticleId);
    }
  }, [initialArticleId]);

  const activeArticle =
    DISCOVER_ARTICLES.find((a) => a.id === activeId) ?? DISCOVER_ARTICLES[0];

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return INGREDIENT_GLOSSARY;
    return INGREDIENT_GLOSSARY.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.plainSummary.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  const currentGlossaryItem =
    INGREDIENT_GLOSSARY.find((i) => i.name === selectedIngredient) ??
    filteredGlossary[0] ??
    INGREDIENT_GLOSSARY[0];

  const matchingProducts = useMemo(() => {
    return PRODUCTS.filter((p) =>
      p.fullIngredientList.toLowerCase().includes(currentGlossaryItem.matchTerm)
    );
  }, [currentGlossaryItem]);

  return (
    <div>
      {/* Luminous Periwinkle Sky Header */}
      <section className="bg-gradient-to-b from-[#A9C9F5]/65 via-[#DCEAFB]/75 to-[#F8FBFF]">
        <div className="mx-auto max-w-6xl px-6 pt-36 pb-12 sm:px-10 md:pt-40 lg:pt-44 sm:pb-16">
          <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">Editorial guides</p>
          <h1 className="balance-text mt-2 font-serif text-4xl font-light tracking-[-0.015em] text-[#14213D] sm:text-5xl">
            Discover skincare without the jargon
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475875] sm:text-base">
            Short, approachable primers on how ingredients work, what product labels actually mean,
            and which common myths are worth letting go.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10 sm:py-14">
        {/* Main Guide Reader */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Topic Index */}
          <aside aria-label="Guide topics" className="lg:col-span-4 lg:sticky lg:top-32">
            <div className="rounded-3xl border border-[#A9C9F5]/45 bg-white/88 p-3 shadow-[0_14px_34px_-24px_rgba(20,33,61,0.12)]">
              <p className="px-3 pt-2 pb-2 text-xs font-semibold text-[#3B6EC2]">
                Reading chapters
              </p>
              <div className="space-y-1">
                {DISCOVER_ARTICLES.map((article, index) => {
                  const isActive = article.id === activeArticle.id;
                  return (
                    <button
                      key={article.id}
                      type="button"
                      onClick={() => setActiveId(article.id)}
                      className={`w-full rounded-2xl px-4 py-3 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#14213D] text-[#F8FBFF]'
                          : 'text-[#14213D] hover:bg-[#DCEAFB]/55'
                      }`}
                    >
                      <div
                        className={`text-[11px] ${
                          isActive ? 'text-[#A9C9F5]' : 'text-[#475875]'
                        }`}
                      >
                        0{index + 1}. {article.section} · {article.readTime}
                      </div>
                      <div className="mt-0.5 font-serif text-base font-normal leading-snug">
                        {article.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Active Article Content */}
          <article className="rounded-3xl border border-[#A9C9F5]/40 bg-white/92 p-7 shadow-[0_14px_36px_-26px_rgba(20,33,61,0.14)] sm:p-10 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#475875]">
              <span className="font-semibold text-[#3B6EC2]">{activeArticle.section}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>Educational guide</span>
            </div>

            <h2 className="balance-text mt-3 font-serif text-2xl font-light leading-snug text-[#14213D] sm:text-3xl">
              {activeArticle.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475875]">
              {activeArticle.summary}
            </p>

            {/* Key Takeaways in Soft Mint-Teal Mist */}
            <div className="mt-7 rounded-2xl border border-[#0D9488]/20 bg-[#E6F6F4]/70 p-6">
              <h3 className="font-sans text-xs font-semibold tracking-wide text-[#0D9488]">
                Key takeaways
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#14213D]">
                {activeArticle.keyTakeaways.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span className="font-semibold text-[#0D9488]">·</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Content Blocks */}
            <div className="mt-8 space-y-8">
              {activeArticle.blocks.map((block) => (
                <div key={block.heading} className="border-t border-[#A9C9F5]/30 pt-6">
                  <h3 className="font-serif text-xl font-normal text-[#14213D]">
                    {block.heading}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#475875] sm:text-[15px]">
                    {block.body}
                  </p>
                  {block.example && (
                    <div className="mt-4 rounded-2xl border border-[#A9C9F5]/45 bg-[#DCEAFB]/45 px-5 py-4 text-xs leading-relaxed text-[#14213D]">
                      <span className="font-semibold text-[#3B6EC2]">{block.example.label}: </span>
                      {block.example.text}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <p className="mt-8 border-t border-[#A9C9F5]/30 pt-5 text-xs leading-relaxed text-[#475875]">
              {activeArticle.evidenceDisclaimer}
            </p>
          </article>
        </section>

        {/* Interactive Ingredient Decoder */}
        <section className="glacier-wash mt-16 rounded-3xl border border-[#A9C9F5]/45 p-7 sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
                Quick ingredient decoder
              </p>
              <h2 className="mt-2 font-serif text-2xl font-light text-[#14213D] sm:text-3xl">
                Look up an ingredient &amp; see where it appears
              </h2>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#3B6EC2]" />
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Filter ingredients..."
                aria-label="Filter ingredient glossary"
                className="h-11 w-full rounded-full border border-white/85 bg-[#F8FBFF]/90 pr-4 pl-10 text-sm text-[#14213D] placeholder:text-[#475875]/75 focus:border-[#3B6EC2] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-wrap content-start gap-2 lg:col-span-5">
              {filteredGlossary.length === 0 ? (
                <p className="text-sm text-[#475875]">
                  No glossary entries match &ldquo;{glossaryQuery}&rdquo;.
                </p>
              ) : (
                filteredGlossary.map((item) => {
                  const isSelected = currentGlossaryItem.name === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setSelectedIngredient(item.name)}
                      className={`min-h-10 rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#14213D] text-[#F8FBFF] shadow-sm'
                          : 'border border-white/85 bg-[#F8FBFF]/80 text-[#14213D] hover:bg-white'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })
              )}
            </div>

            <div className="frosted-surface rounded-3xl border border-white/90 p-6 shadow-[0_16px_36px_-24px_rgba(20,33,61,0.14)] sm:p-7 lg:col-span-7">
              <p className="text-xs font-semibold text-[#0D9488]">{currentGlossaryItem.category}</p>
              <h3 className="mt-1 font-serif text-2xl font-light text-[#14213D]">
                {currentGlossaryItem.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475875]">
                {currentGlossaryItem.plainSummary}
              </p>

              <div className="mt-6 border-t border-[#A9C9F5]/35 pt-5">
                <p className="text-xs font-semibold text-[#3B6EC2]">
                  Verified products containing {currentGlossaryItem.name} ({matchingProducts.length})
                </p>
                {matchingProducts.length === 0 ? (
                  <p className="mt-2 text-xs text-[#475875]">
                    No curated products in our current catalogue contain this ingredient.
                  </p>
                ) : (
                  <ul className="mt-3 divide-y divide-[#A9C9F5]/25">
                    {matchingProducts.map((product) => (
                      <li key={product.id}>
                        <button
                          type="button"
                          onClick={() => onNavigate({ name: 'product', slug: product.slug })}
                          className="flex w-full items-center justify-between gap-3 py-2.5 text-left text-sm transition-colors hover:text-[#3B6EC2] cursor-pointer"
                        >
                          <div>
                            <span className="font-semibold text-[#3B6EC2]">{product.brand}</span>
                            <span className="mx-1.5 text-[#475875]">·</span>
                            <span className="text-[#14213D]">{product.name}</span>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#3B6EC2] tabular-nums shrink-0">
                            {formatInr(product.priceInr)}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
