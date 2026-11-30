import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { ALL_SKIN_CONCERNS, BUDGET_RANGES, CATEGORIES, SKIN_PROFILES } from '../data/brand';
import { ALL_BRANDS, PRODUCTS } from '../data/products';
import { ProductCategory, SkinConcern, SkinProfile } from '../types/skincare';
import { ProductCard } from '../components/ProductCard';
import { RouteView } from '../components/Header';

interface ShopPageProps {
  initialCategory?: string;
  initialSkinType?: SkinProfile;
  initialQuery?: string;
  navigationKey?: number;
  onNavigate: (route: RouteView) => void;
  compareIds: string[];
  onToggleCompare: (productId: string) => void;
}

type SortOption = 'curated' | 'price-asc' | 'price-desc' | 'brand-asc';

const CATEGORY_BANNER_STYLE: Record<string, string> = {
  All: 'bg-gradient-to-b from-[#A9C9F5]/65 via-[#DCEAFB]/75 to-[#F8FBFF]',
  Cleansers: 'bg-gradient-to-b from-[#A9C9F5]/60 via-[#DCEAFB]/80 to-[#F8FBFF]',
  Moisturisers: 'bg-gradient-to-b from-[#A9C9F5]/60 via-[#DCEAFB]/80 to-[#F8FBFF]',
  Sunscreens: 'bg-gradient-to-b from-[#3B6EC2]/22 via-[#DCEAFB]/80 to-[#F8FBFF]',
  Serums: 'bg-gradient-to-b from-[#A9C9F5]/75 via-[#DCEAFB]/75 to-[#F8FBFF]',
};

export function ShopPage({
  initialCategory,
  initialSkinType,
  initialQuery,
  navigationKey,
  onNavigate,
  compareIds,
  onToggleCompare,
}: ShopPageProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery ?? '');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>(
    (CATEGORIES.some((c) => c.id === initialCategory) ? initialCategory : 'All') as
      | ProductCategory
      | 'All'
  );
  const [selectedSkinType, setSelectedSkinType] = useState<SkinProfile | 'All'>(
    initialSkinType ?? 'All'
  );
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedConcern, setSelectedConcern] = useState<SkinConcern | 'All'>('All');
  const [selectedBudget, setSelectedBudget] = useState<string>('all');
  const [fragranceFreeOnly, setFragranceFreeOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('curated');

  useEffect(() => {
    if (initialCategory && CATEGORIES.some((c) => c.id === initialCategory)) {
      setSelectedCategory(initialCategory as ProductCategory);
    } else {
      setSelectedCategory('All');
    }

    if (initialSkinType && SKIN_PROFILES.some((s) => s.id === initialSkinType)) {
      setSelectedSkinType(initialSkinType);
      setSelectedConcern('All');
    } else {
      setSelectedSkinType('All');
    }
  }, [initialCategory, initialSkinType, navigationKey]);

  useEffect(() => {
    if (initialQuery !== undefined) {
      setSearchQuery(initialQuery);
    }
  }, [initialQuery]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedSkinType !== 'All' ||
    selectedBrand !== 'All' ||
    selectedConcern !== 'All' ||
    selectedBudget !== 'all' ||
    fragranceFreeOnly ||
    sortBy !== 'curated';

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedSkinType('All');
    setSelectedBrand('All');
    setSelectedConcern('All');
    setSelectedBudget('all');
    setFragranceFreeOnly(false);
    setSortBy('curated');
  };

  const skinProfileIds = useMemo(() => new Set<string>(SKIN_PROFILES.map((s) => s.id)), []);
  const distinctSkinConcerns = useMemo(
    () => ALL_SKIN_CONCERNS.filter((concern) => !skinProfileIds.has(concern)),
    [skinProfileIds]
  );

  const selectedSkinOrConcernValue =
    selectedSkinType !== 'All'
      ? `skin:${selectedSkinType}`
      : selectedConcern !== 'All'
      ? `concern:${selectedConcern}`
      : 'all';

  const handleSkinOrConcernChange = (value: string) => {
    if (value === 'all') {
      setSelectedSkinType('All');
      setSelectedConcern('All');
    } else if (value.startsWith('skin:')) {
      setSelectedSkinType(value.slice(5) as SkinProfile);
      setSelectedConcern('All');
    } else if (value.startsWith('concern:')) {
      setSelectedConcern(value.slice(8) as SkinConcern);
      setSelectedSkinType('All');
    }
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const budgetRange = BUDGET_RANGES.find((b) => b.id === selectedBudget) ?? BUDGET_RANGES[0];

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (selectedSkinType !== 'All' && !product.suitableSkinTypes.includes(selectedSkinType))
        return false;
      if (selectedBrand !== 'All' && product.brand !== selectedBrand) return false;
      if (selectedConcern !== 'All' && !product.skinConcerns.includes(selectedConcern))
        return false;
      if (fragranceFreeOnly && !product.fragranceFree) return false;

      if (selectedBudget !== 'all') {
        if (product.priceInr === null) return false;
        if (product.priceInr < budgetRange.min || product.priceInr > budgetRange.max) {
          return false;
        }
      }

      if (q) {
        const searchable = [
          product.name,
          product.brand,
          product.category,
          product.shortDescription,
          product.fullIngredientList,
          ...product.suitableSkinTypes,
          ...product.skinConcerns,
          ...product.keyIngredients.map((i) => i.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => (a.priceInr ?? Infinity) - (b.priceInr ?? Infinity));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => (b.priceInr ?? -1) - (a.priceInr ?? -1));
    } else if (sortBy === 'brand-asc') {
      sorted.sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));
    }
    return sorted;
  }, [
    searchQuery,
    selectedCategory,
    selectedSkinType,
    selectedBrand,
    selectedConcern,
    selectedBudget,
    fragranceFreeOnly,
    sortBy,
  ]);

  const activeCategoryMeta =
    selectedCategory !== 'All'
      ? CATEGORIES.find((c) => c.id === selectedCategory)
      : undefined;

  const activeSkinProfileMeta =
    selectedSkinType !== 'All'
      ? SKIN_PROFILES.find((profile) => profile.id === selectedSkinType)
      : undefined;

  return (
    <div>
      {/* Luminous Atmospheric Top Header (blends seamlessly behind transparent nav) */}
      <section
        className={`transition-colors duration-300 ${CATEGORY_BANNER_STYLE[selectedCategory] ?? CATEGORY_BANNER_STYLE.All}`}
      >
        <div className="mx-auto max-w-6xl px-6 pt-36 pb-10 sm:px-10 md:pt-40 lg:pt-44 sm:pb-12">
          <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">Curated skincare</p>
          <h1 className="balance-text mt-2 font-serif text-4xl font-light tracking-[-0.015em] text-[#14213D] sm:text-5xl">
            {selectedCategory === 'All' ? 'All Formulas' : selectedCategory}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475875] sm:text-base">
            {activeCategoryMeta
              ? activeCategoryMeta.description
              : 'Real products evaluated individually for complete ingredient disclosure, thoughtful formulation, and honest claims. Select any formula to understand what is inside.'}
          </p>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter by product category"
            className="mt-7 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => setSelectedCategory('All')}
              className={`min-h-10 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] ${
                selectedCategory === 'All'
                  ? 'bg-[#14213D] text-[#F8FBFF] shadow-sm'
                  : 'border border-white/85 bg-[#F8FBFF]/75 text-[#14213D] hover:bg-white'
              }`}
            >
              All ({PRODUCTS.length})
            </button>

            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category.id;
              const count = PRODUCTS.filter((p) => p.category === category.id).length;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`min-h-10 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2] ${
                    isActive
                      ? 'bg-[#14213D] text-[#F8FBFF] shadow-sm'
                      : 'border border-white/85 bg-[#F8FBFF]/75 text-[#14213D] hover:bg-white'
                  }`}
                >
                  {category.title} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 pt-4 pb-14 sm:px-10">
        {/* Selective Frosted Filter Surface with Subtle Icy Border */}
        <div className="frosted-surface rounded-3xl border border-[#A9C9F5]/45 p-4 shadow-[0_14px_34px_-24px_rgba(20,33,61,0.14)] sm:p-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <label htmlFor="shop-search" className="sr-only">
                Search by product name, brand, or ingredient
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#3B6EC2]"
                strokeWidth={1.75}
              />
              <input
                id="shop-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search product, brand, or ingredient..."
                className="h-11 w-full rounded-2xl border border-[#A9C9F5]/40 bg-white/85 pr-3 pl-10 text-sm text-[#14213D] placeholder:text-[#475875]/70 focus:border-[#3B6EC2] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="brand-filter" className="sr-only">
                Filter by brand
              </label>
              <select
                id="brand-filter"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="h-11 w-full rounded-2xl border border-[#A9C9F5]/40 bg-white/85 px-3 text-sm text-[#14213D] focus:border-[#3B6EC2] focus:bg-white focus:outline-none"
              >
                <option value="All">All brands</option>
                {ALL_BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="skin-or-concern-filter" className="sr-only">
                Filter by skin type or concern
              </label>
              <select
                id="skin-or-concern-filter"
                value={selectedSkinOrConcernValue}
                onChange={(e) => handleSkinOrConcernChange(e.target.value)}
                className="h-11 w-full rounded-2xl border border-[#A9C9F5]/40 bg-white/85 px-3 text-sm text-[#14213D] focus:border-[#3B6EC2] focus:bg-white focus:outline-none"
              >
                <option value="all">Skin type / concern</option>
                <optgroup label="Skin type">
                  {SKIN_PROFILES.map((profile) => (
                    <option key={profile.id} value={`skin:${profile.id}`}>
                      {profile.id}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Skin concern">
                  {distinctSkinConcerns.map((concern) => (
                    <option key={concern} value={`concern:${concern}`}>
                      {concern}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="budget-filter" className="sr-only">
                Filter by budget
              </label>
              <select
                id="budget-filter"
                value={selectedBudget}
                onChange={(e) => setSelectedBudget(e.target.value)}
                className="h-11 w-full rounded-2xl border border-[#A9C9F5]/40 bg-white/85 px-3 text-sm text-[#14213D] focus:border-[#3B6EC2] focus:bg-white focus:outline-none"
              >
                {BUDGET_RANGES.map((range) => (
                  <option key={range.id} value={range.id}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#A9C9F5]/30 pt-4">
            <div className="flex flex-wrap items-center gap-5">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#14213D]">
                <input
                  type="checkbox"
                  checked={fragranceFreeOnly}
                  onChange={(e) => setFragranceFreeOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-[#A9C9F5] accent-[#0D9488]"
                />
                <span>Fragrance-free only</span>
              </label>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B6EC2] hover:text-[#14213D] hover:underline underline-offset-4 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Reset filters</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[#475875] tabular-nums">
                {filteredProducts.length} of {PRODUCTS.length} formulas
              </span>
              <div className="flex items-center gap-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#3B6EC2]" strokeWidth={1.75} />
                <label htmlFor="sort-select" className="sr-only">
                  Sort products
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-9 rounded-xl border border-[#A9C9F5]/40 bg-white/85 px-2.5 text-xs font-medium text-[#14213D] focus:border-[#3B6EC2] focus:outline-none"
                >
                  <option value="curated">Curated order</option>
                  <option value="price-asc">Price: Low to high</option>
                  <option value="price-desc">Price: High to low</option>
                  <option value="brand-asc">Brand: A to Z</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Calm Context Banner Explaining Why Results Match Selected Skin Profile */}
        {activeSkinProfileMeta && (
          <div className="mt-6 flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-[#0D9488]/20 bg-[#E6F6F4]/65 px-5 py-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold tracking-wide text-[#0D9488]">
                Exploring for {activeSkinProfileMeta.id.toLowerCase()}
                {selectedCategory !== 'All' ? ` · ${selectedCategory}` : ''}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#14213D]">
                {activeSkinProfileMeta.discoveryNote}{' '}
                <span className="text-[#475875]">
                  No formula suits everyone—open any card for cautions and limitations.
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkinType('All')}
              className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#0D9488]/25 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-[#14213D] whitespace-nowrap transition-colors hover:border-[#0D9488]/45 hover:bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
            >
              <span>Remove filter</span>
              <X className="h-3.5 w-3.5 text-[#0D9488]" strokeWidth={1.85} aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-[#A9C9F5]/40 bg-white/80 px-6 py-16 text-center">
            <h2 className="font-serif text-2xl font-light text-[#14213D]">
              No verified products match these filters
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#475875]">
              Try broadening your skin-type or budget filter, clearing a concern filter, or
              resetting your search to view all {PRODUCTS.length} curated formulas.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-full bg-[#14213D] px-6 py-2 text-xs font-medium text-[#F8FBFF] hover:bg-[#3B6EC2] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset all filters</span>
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-9 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const skinReason =
                selectedSkinType !== 'All'
                  ? product.skinProfileGuide[selectedSkinType]
                  : undefined;
              const concernReason =
                !skinReason && selectedConcern !== 'All'
                  ? product.shortDescription
                  : undefined;

              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={(slug) => onNavigate({ name: 'product', slug })}
                  isCompared={compareIds.includes(product.id)}
                  onToggleCompare={onToggleCompare}
                  compareDisabled={compareIds.length >= 2}
                  matchLabel={
                    skinReason
                      ? selectedSkinType.toLowerCase()
                      : concernReason
                      ? selectedConcern.toLowerCase()
                      : undefined
                  }
                  matchReason={skinReason ?? concernReason}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
