import { useCallback, useEffect, useState } from 'react';
import { Scale, X } from 'lucide-react';
import { Header, RouteView } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { CartProvider } from './context/CartContext';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { ComparePage } from './pages/ComparePage';
import { StandardsPage } from './pages/StandardsPage';
import { PRODUCTS } from './data/products';
import { SKIN_PROFILES } from './data/brand';
import { ClaritySkinConcern, ClaritySkinType } from './data/clarityEngine';

function parseHashToRoute(hash: string): RouteView {
  const cleaned = hash.replace(/^#\/?/, '');
  if (!cleaned) return { name: 'home' };

  const [pathPart, queryPart] = cleaned.split('?');
  const params = new URLSearchParams(queryPart ?? '');
  const segments = pathPart.split('/').filter(Boolean);

  if (segments[0] === 'shop') {
    const rawSkinType = params.get('skinType');
    const validSkinType = SKIN_PROFILES.find((s) => s.id === rawSkinType)?.id;
    return {
      name: 'shop',
      category: params.get('category') ?? undefined,
      skinType: validSkinType,
      query: params.get('q') ?? undefined,
    };
  }
  if (segments[0] === 'product' && segments[1]) {
    return { name: 'product', slug: decodeURIComponent(segments[1]) };
  }
  if (segments[0] === 'discover') {
    return { name: 'discover', articleId: params.get('article') ?? undefined };
  }
  if (segments[0] === 'compare') {
    return { name: 'compare' };
  }
  if (segments[0] === 'standards') {
    return { name: 'standards' };
  }
  return { name: 'home' };
}

function routeToHash(route: RouteView): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'shop': {
      const params = new URLSearchParams();
      if (route.category) params.set('category', route.category);
      if (route.skinType) params.set('skinType', route.skinType);
      if (route.query) params.set('q', route.query);
      const qs = params.toString();
      return qs ? `#/shop?${qs}` : '#/shop';
    }
    case 'product':
      return `#/product/${encodeURIComponent(route.slug)}`;
    case 'discover':
      return route.articleId
        ? `#/discover?article=${encodeURIComponent(route.articleId)}`
        : '#/discover';
    case 'compare':
      return '#/compare';
    case 'standards':
      return '#/standards';
    case 'checkout':
      return '#/';
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteView>(() => parseHashToRoute(window.location.hash));
  const [navVersion, setNavVersion] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [selectedSkinType, setSelectedSkinType] = useState<ClaritySkinType | null>(null);
  const [selectedConcerns, setSelectedConcerns] = useState<ClaritySkinConcern[]>([]);

  useEffect(() => {
    document.title = 'TVACHA — Curated Skincare Discovery';
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: RouteView) => {
    setNavVersion((v) => v + 1);
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleToggleCompare = useCallback((productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 2) {
        return [prev[1], productId];
      }
      return [...prev, productId];
    });
  }, []);

  const handleSetComparePair = useCallback((pair: [string, string]) => {
    setCompareIds([pair[0], pair[1]]);
  }, []);

  const comparedProducts = compareIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-[#F8FBFF] text-[#14213D]">
        <Header
          currentRoute={route}
          onNavigate={navigate}
          onOpenSearch={() => setSearchOpen(true)}
        />

      <main className="flex-1">
        {route.name === 'home' && (
          <HomePage
            onNavigate={navigate}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
          />
        )}

        {route.name === 'shop' && (
          <ShopPage
            initialCategory={route.category}
            initialSkinType={route.skinType}
            initialQuery={route.query}
            navigationKey={navVersion}
            onNavigate={navigate}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
          />
        )}

        {route.name === 'product' && (
          <ProductDetailPage
            key={route.slug}
            slug={route.slug}
            onNavigate={navigate}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
            selectedSkinType={selectedSkinType}
            onSelectSkinType={setSelectedSkinType}
            selectedConcerns={selectedConcerns}
            onSelectConcerns={setSelectedConcerns}
          />
        )}

        {route.name === 'discover' && (
          <DiscoverPage initialArticleId={route.articleId} onNavigate={navigate} />
        )}

        {route.name === 'compare' && (
          <ComparePage
            compareIds={compareIds}
            onSetComparePair={handleSetComparePair}
            onNavigate={navigate}
          />
        )}

        {route.name === 'standards' && <StandardsPage onNavigate={navigate} />}
      </main>

      {/* Subtle Compare Tray when user actively selects products outside Compare page */}
      {route.name !== 'compare' && comparedProducts.length > 0 && (
        <div className="sticky bottom-4 z-30 mx-auto w-[calc(100%-2rem)] max-w-2xl">
          <div className="flex items-center justify-between gap-3 rounded-full bg-[#14213D]/95 py-2 pr-2.5 pl-5 text-xs text-[#F8FBFF] shadow-[0_18px_36px_-12px_rgba(20,33,61,0.45)] backdrop-blur-md">
            <div className="flex min-w-0 items-center gap-2.5">
              <Scale className="h-4 w-4 shrink-0 text-[#A9C9F5]" strokeWidth={1.75} />
              <span className="truncate">
                {comparedProducts.length === 1
                  ? `${comparedProducts[0].brand} ${comparedProducts[0].name} selected — choose 1 more to compare`
                  : `Comparing ${comparedProducts[0].brand} & ${comparedProducts[1].brand}`}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => navigate({ name: 'compare' })}
                className="rounded-full bg-[#DCEAFB] px-4 py-1.5 text-xs font-semibold text-[#14213D] whitespace-nowrap transition-colors hover:bg-white cursor-pointer"
              >
                See differences
              </button>
              <button
                type="button"
                onClick={() => setCompareIds([])}
                aria-label="Clear comparison selection"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/75 hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer
        onGoHome={() => navigate({ name: 'home' })}
        onSelectProduct={(product) => navigate({ name: 'product', slug: product.slug })}
      />

        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={navigate}
        />
      </div>
    </CartProvider>
  );
}
