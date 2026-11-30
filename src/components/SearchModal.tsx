import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS, formatInr } from '../data/products';
import { ProductImage } from './ProductImage';
import { RouteView } from './Header';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: RouteView) => void;
}

export function SearchModal({ isOpen, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter((p) => {
      const haystack = [
        p.name,
        p.brand,
        p.category,
        p.shortDescription,
        p.fullIngredientList,
        ...p.skinConcerns,
        ...p.keyIngredients.map((k) => k.name),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [query]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate({ name: 'shop', query: query.trim() || undefined });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#14213D]/40 px-4 pt-16 sm:pt-24 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search curated skincare"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/80 bg-[#F8FBFF]/92 shadow-[0_28px_64px_-20px_rgba(20,33,61,0.32)] backdrop-blur-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-b border-[#A9C9F5]/35 bg-white/85 px-5 py-4"
        >
          <Search className="h-4 w-4 text-[#3B6EC2] shrink-0" strokeWidth={1.75} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product name, brand, or ingredient (e.g. Niacinamide, Simple, SPF)..."
            className="w-full bg-transparent text-sm text-[#14213D] placeholder:text-[#475875]/75 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#475875] hover:bg-[#DCEAFB]/60 hover:text-[#14213D] cursor-pointer"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </form>

        <div className="max-h-[60vh] overflow-y-auto p-5">
          <div className="mb-3 flex items-center justify-between text-xs text-[#475875]">
            <span>
              {query.trim()
                ? `${results.length} matching ${results.length === 1 ? 'product' : 'products'}`
                : 'Suggested verified products'}
            </span>
            {query.trim() && (
              <button
                type="button"
                onClick={() => {
                  onNavigate({ name: 'shop', query: query.trim() });
                  onClose();
                }}
                className="inline-flex items-center gap-1 font-medium text-[#3B6EC2] hover:underline cursor-pointer"
              >
                View all in Formulas
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-serif text-lg text-[#14213D]">No matching products found</p>
              <p className="mt-1.5 text-sm text-[#475875]">
                Try searching for Cetaphil, Minimalist, Simple, Re&apos;equil, Bioderma,
                Deconstruct, Ceramide, or Salicylic Acid.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#A9C9F5]/25">
              {results.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate({ name: 'product', slug: product.slug });
                      onClose();
                    }}
                    className="flex w-full items-center gap-4 rounded-2xl px-2.5 py-3 text-left transition-colors hover:bg-white/90 cursor-pointer"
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
                      compact
                      className="h-14 w-16 shrink-0 rounded-xl border border-[#A9C9F5]/30"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-xs text-[#475875]">
                        <span className="font-semibold text-[#3B6EC2]">{product.brand}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.category}</span>
                      </div>
                      <p className="truncate font-serif text-base font-normal text-[#14213D]">
                        {product.name}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-medium text-[#14213D] tabular-nums">
                        {formatInr(product.priceInr)}
                      </p>
                      <p className="text-xs text-[#475875]">{product.packSize}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
