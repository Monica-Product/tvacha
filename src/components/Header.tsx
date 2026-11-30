import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Droplets,
  Feather,
  Focus,
  Layers,
  Menu,
  Scale,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { BRAND_CONFIG, CATEGORIES } from '../data/brand';
import { PRODUCTS } from '../data/products';
import { ProductCategory, SkinProfile } from '../types/skincare';

export type RouteView =
  | { name: 'home' }
  | { name: 'shop'; category?: string; skinType?: SkinProfile; query?: string }
  | { name: 'product'; slug: string }
  | { name: 'discover'; articleId?: string }
  | { name: 'compare' }
  | { name: 'standards' }
  | { name: 'checkout' };

interface HeaderProps {
  currentRoute: RouteView;
  onNavigate: (route: RouteView) => void;
  onOpenSearch: () => void;
}

interface SkinTypeMenuTile {
  label: string;
  skinProfile: SkinProfile;
  subtitle: string;
  icon: typeof Droplets;
  accentBg: string;
  accentColor: string;
}

const SKIN_TYPE_MENU_TILES: SkinTypeMenuTile[] = [
  {
    label: 'Oily Skin',
    skinProfile: 'Oily skin',
    subtitle: 'Lightweight gels & dry-touch finishes',
    icon: Droplets,
    accentBg: 'bg-[#DCEAFB]/80',
    accentColor: 'text-[#3B6EC2]',
  },
  {
    label: 'Acne-Prone',
    skinProfile: 'Acne-prone skin',
    subtitle: 'Lower-heaviness & pore-focused options',
    icon: Focus,
    accentBg: 'bg-[#E3F5F3]/85',
    accentColor: 'text-[#0D9488]',
  },
  {
    label: 'Dry Skin',
    skinProfile: 'Dry skin',
    subtitle: 'Gentle washes & lipid-rich barrier creams',
    icon: Layers,
    accentBg: 'bg-[#EDE9FE]/75',
    accentColor: 'text-[#4F46E5]',
  },
  {
    label: 'Combination',
    skinProfile: 'Combination skin',
    subtitle: 'Balanced hydration without T-zone heaviness',
    icon: Scale,
    accentBg: 'bg-[#E0F2FE]/85',
    accentColor: 'text-[#0284C7]',
  },
  {
    label: 'Sensitive',
    skinProfile: 'Sensitive skin',
    subtitle: 'Fragrance-free & minimalist formulas',
    icon: Feather,
    accentBg: 'bg-[#FCE7F3]/65',
    accentColor: 'text-[#BE185D]',
  },
  {
    label: 'Normal',
    skinProfile: 'Normal skin',
    subtitle: 'Well-tolerated everyday routine staples',
    icon: Sun,
    accentBg: 'bg-[#FEF3C7]/70',
    accentColor: 'text-[#B45309]',
  },
];

const NAV_UNDERLINE_BASE =
  'relative inline-flex items-center py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B6EC2] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-center after:transition-transform after:duration-300 after:ease-out';

export function Header({ currentRoute, onNavigate, onOpenSearch }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMegaMenu = useCallback(() => {
    clearCloseTimer();
    setMegaMenuOpen(true);
  }, [clearCloseTimer]);

  const scheduleCloseMegaMenu = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setMegaMenuOpen(false);
      closeTimerRef.current = null;
    }, 160);
  }, [clearCloseTimer]);

  const closeAllMenus = useCallback(() => {
    clearCloseTimer();
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    setMobileProductsExpanded(false);
  }, [clearCloseTimer]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!megaMenuOpen && !mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAllMenus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [megaMenuOpen, mobileMenuOpen, closeAllMenus]);

  const handleNavClick = useCallback(
    (route: RouteView) => {
      closeAllMenus();
      onNavigate(route);
    },
    [closeAllMenus, onNavigate]
  );

  const handleOpenSearch = useCallback(() => {
    closeAllMenus();
    onOpenSearch();
  }, [closeAllMenus, onOpenSearch]);

  const handleHeaderBlur = (e: React.FocusEvent<HTMLElement>) => {
    if (!megaMenuOpen) return;
    const nextFocused = e.relatedTarget as Node | null;
    if (!nextFocused || !headerRef.current?.contains(nextFocused)) {
      setMegaMenuOpen(false);
    }
  };

  const isHomePage = currentRoute.name === 'home';
  const isProductsActive =
    currentRoute.name === 'shop' ||
    currentRoute.name === 'product' ||
    currentRoute.name === 'compare';

  // Homepage starts transparent over the periwinkle hero and transitions to frosted white on scroll or menu open.
  // Inner pages render a readable frosted-white header from initial load.
  const isFrostedSolid = !isHomePage || scrolled || megaMenuOpen || mobileMenuOpen;

  const getLinkUnderlineClasses = (active: boolean) =>
    `${NAV_UNDERLINE_BASE} ${
      active
        ? 'text-[#14213D] after:scale-x-100 after:bg-[#3B6EC2]'
        : 'text-[#14213D]/75 hover:text-[#14213D] after:scale-x-0 after:bg-[#14213D] hover:after:scale-x-100 focus-visible:after:scale-x-100'
    }`;

  return (
    <>
      {/* Subtle Backdrop Dim Behind Desktop Mega-Menu */}
      <div
        aria-hidden="true"
        onClick={closeAllMenus}
        className={`fixed inset-0 z-30 hidden bg-[#14213D]/22 backdrop-blur-[2px] transition-opacity duration-250 md:block ${
          megaMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <header
        ref={headerRef}
        onBlur={handleHeaderBlur}
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300 ${
          isFrostedSolid
            ? 'border-b border-[#A9C9F5]/35 bg-white/94 shadow-[0_12px_34px_-22px_rgba(20,33,61,0.16)] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        {/* ─── DESKTOP TWO-TIER CENTERED EDITORIAL HEADER (md and up) ─────────────── */}
        <div className="hidden md:block">
          {/* Tier 1: Dead-Center Oversized Editorial Wordmark */}
          <div className="relative mx-auto flex max-w-6xl items-center justify-center px-10 py-4">
            <button
              type="button"
              onClick={() => handleNavClick({ name: 'home' })}
              onMouseEnter={scheduleCloseMegaMenu}
              className="group inline-flex items-center justify-center text-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B6EC2]"
              aria-label={`${BRAND_CONFIG.name} — Home`}
            >
              <span className="font-serif text-3xl md:text-4xl font-bold uppercase leading-none tracking-[0.28em] pl-[0.28em] text-[#14213D] transition-colors duration-200 group-hover:text-[#3B6EC2]">
                {BRAND_CONFIG.name}
              </span>
            </button>
          </div>

          {/* Tier 2: Centered Navigation Row + Magnifying Glass Search Icon */}
          <div
            className={`transition-colors duration-300 ${
              isFrostedSolid ? 'border-t border-[#A9C9F5]/25' : 'border-t border-[#14213D]/8'
            }`}
          >
            <nav
              aria-label="Primary navigation"
              className="mx-auto flex h-11 max-w-6xl items-center justify-center gap-8 px-10 lg:gap-11"
            >
              <button
                type="button"
                onClick={() => handleNavClick({ name: 'home' })}
                onMouseEnter={scheduleCloseMegaMenu}
                className={getLinkUnderlineClasses(currentRoute.name === 'home')}
              >
                Home
              </button>

              {/* PRODUCTS Trigger — Hover & Keyboard Focus Opens Full-Width Mega-Menu */}
              <div
                className="relative flex h-full items-center"
                onMouseEnter={openMegaMenu}
                onMouseLeave={scheduleCloseMegaMenu}
              >
                <button
                  type="button"
                  onClick={() => handleNavClick({ name: 'shop' })}
                  onFocus={openMegaMenu}
                  aria-haspopup="true"
                  aria-expanded={megaMenuOpen}
                  aria-controls="tvacha-products-megamenu"
                  className={`${getLinkUnderlineClasses(isProductsActive || megaMenuOpen)} gap-1.5`}
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`h-3 w-3 transition-transform duration-250 ${
                      megaMenuOpen ? 'rotate-180 text-[#3B6EC2]' : 'text-[#475875]/75'
                    }`}
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleNavClick({ name: 'discover' })}
                onMouseEnter={scheduleCloseMegaMenu}
                className={getLinkUnderlineClasses(currentRoute.name === 'discover')}
              >
                Discover
              </button>

              <button
                type="button"
                onClick={() => handleNavClick({ name: 'standards' })}
                onMouseEnter={scheduleCloseMegaMenu}
                className={getLinkUnderlineClasses(currentRoute.name === 'standards')}
              >
                Our Standards
              </button>

              <button
                type="button"
                onClick={handleOpenSearch}
                onMouseEnter={scheduleCloseMegaMenu}
                aria-label="Search products and ingredients"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#14213D]/80 transition-colors duration-200 hover:bg-[#DCEAFB]/55 hover:text-[#3B6EC2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
              >
                <Search className="h-[15px] w-[15px]" strokeWidth={1.85} aria-hidden="true" />
              </button>
            </nav>
          </div>

          {/* ─── FULL-WIDTH ANIMATED FROSTED PRODUCTS MEGA-MENU ───────────────────── */}
          <div
            id="tvacha-products-megamenu"
            role="region"
            aria-label="Browse products by skin type or category"
            onMouseEnter={openMegaMenu}
            onMouseLeave={scheduleCloseMegaMenu}
            aria-hidden={!megaMenuOpen}
            className={`absolute inset-x-0 top-full border-b border-[#A9C9F5]/45 bg-[#F8FBFF]/96 shadow-[0_28px_60px_-24px_rgba(20,33,61,0.22)] backdrop-blur-xl transition-all duration-[250ms] ease-out ${
              megaMenuOpen
                ? 'pointer-events-auto translate-y-0 opacity-100'
                : 'pointer-events-none -translate-y-2 opacity-0'
            }`}
          >
            <div className="mx-auto max-w-6xl px-10 pt-7 pb-8">
              {/* Row 1 — Shop by Skin Type */}
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3B6EC2]">
                    Shop by Skin Type
                  </p>
                  <p className="text-xs text-[#475875]">
                    Filter by skin profile — inspect individual cautions on every formula
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3.5 lg:grid-cols-6">
                  {SKIN_TYPE_MENU_TILES.map((tile) => {
                    const Icon = tile.icon;
                    const matchCount = PRODUCTS.filter((p) =>
                      p.suitableSkinTypes.includes(tile.skinProfile)
                    ).length;

                    return (
                      <button
                        key={tile.skinProfile}
                        type="button"
                        tabIndex={megaMenuOpen ? 0 : -1}
                        onClick={() =>
                          handleNavClick({ name: 'shop', skinType: tile.skinProfile })
                        }
                        className="group flex flex-col justify-between rounded-2xl border border-[#A9C9F5]/35 bg-white/85 p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B6EC2]/45 hover:bg-white hover:shadow-[0_14px_30px_-20px_rgba(20,33,61,0.2)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${tile.accentBg} ${tile.accentColor}`}
                          >
                            <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                          </span>
                          <span className="text-[11px] font-medium text-[#475875]/80 tabular-nums">
                            {matchCount}
                          </span>
                        </div>

                        <div className="mt-3.5">
                          <p className="font-serif text-[15px] font-medium text-[#14213D] transition-colors group-hover:text-[#3B6EC2]">
                            {tile.label}
                          </p>
                          <p className="mt-1 text-[11.5px] leading-snug text-[#475875]">
                            {tile.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 2 — Browse by Category + Centered View All Formulas CTA */}
              <div className="mt-6 border-t border-[#A9C9F5]/35 pt-5">
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#475875]/80">
                    Browse by Category
                  </span>
                  <span aria-hidden="true" className="text-[#A9C9F5]">
                    |
                  </span>
                  <button
                    type="button"
                    tabIndex={megaMenuOpen ? 0 : -1}
                    onClick={() => handleNavClick({ name: 'shop' })}
                    className="font-medium text-[#14213D] transition-colors hover:text-[#3B6EC2] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
                  >
                    All {PRODUCTS.length} Formulas
                  </button>
                  {CATEGORIES.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      tabIndex={megaMenuOpen ? 0 : -1}
                      onClick={() =>
                        handleNavClick({
                          name: 'shop',
                          category: category.id as ProductCategory,
                        })
                      }
                      className="font-medium text-[#475875] transition-colors hover:text-[#14213D] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
                    >
                      {category.title}
                    </button>
                  ))}
                </div>

                <div className="mt-5 flex justify-center">
                  <button
                    type="button"
                    tabIndex={megaMenuOpen ? 0 : -1}
                    onClick={() => handleNavClick({ name: 'shop' })}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#14213D] px-6 py-2 text-xs font-medium tracking-wide text-[#F8FBFF] shadow-[0_12px_26px_-14px_rgba(20,33,61,0.45)] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3B6EC2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
                  >
                    <span>View All Formulas</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── MOBILE CENTERED HEADER (< md) ──────────────────────────────────────── */}
        <div className="md:hidden">
          <div className="relative mx-auto flex h-[68px] max-w-6xl items-center justify-between px-4">
            {/* Left: Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#14213D] transition-colors hover:bg-[#DCEAFB]/60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>

            {/* Dead-Center Minimal Wordmark */}
            <button
              type="button"
              onClick={() => handleNavClick({ name: 'home' })}
              className="absolute left-1/2 -translate-x-1/2 inline-flex items-center justify-center text-center whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B6EC2]"
              aria-label={`${BRAND_CONFIG.name} — Home`}
            >
              <span className="font-serif text-[1.4rem] sm:text-3xl font-bold uppercase leading-none tracking-[0.24em] pl-[0.24em] sm:tracking-[0.28em] sm:pl-[0.28em] text-[#14213D]">
                {BRAND_CONFIG.name}
              </span>
            </button>

            {/* Right: Search Icon */}
            <div className="flex items-center gap-0.5 shrink-0">
              <button
                type="button"
                onClick={handleOpenSearch}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#14213D] transition-colors hover:bg-[#DCEAFB]/60 hover:text-[#3B6EC2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
                aria-label="Search products and ingredients"
              >
                <Search className="h-4 w-4" strokeWidth={1.85} />
              </button>
            </div>
          </div>

          {/* Mobile Expandable Navigation Drawer with Tap-to-Open Products Panel */}
          {mobileMenuOpen && (
            <nav
              aria-label="Mobile navigation"
              className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-[#A9C9F5]/35 bg-[#F8FBFF]/98 px-5 py-4 backdrop-blur-lg"
            >
              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => handleNavClick({ name: 'home' })}
                  className={`flex min-h-11 items-center rounded-2xl px-4 text-left text-xs font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                    currentRoute.name === 'home'
                      ? 'bg-[#DCEAFB]/80 text-[#14213D]'
                      : 'text-[#475875] hover:bg-[#DCEAFB]/45 hover:text-[#14213D]'
                  }`}
                >
                  Home
                </button>

                {/* Mobile PRODUCTS Accordion Trigger */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileProductsExpanded((prev) => !prev)}
                    aria-expanded={mobileProductsExpanded}
                    className={`flex min-h-11 w-full items-center justify-between rounded-2xl px-4 text-left text-xs font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                      isProductsActive || mobileProductsExpanded
                        ? 'bg-[#DCEAFB]/80 text-[#14213D]'
                        : 'text-[#475875] hover:bg-[#DCEAFB]/45 hover:text-[#14213D]'
                    }`}
                  >
                    <span>Products</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#3B6EC2] transition-transform duration-200 ${
                        mobileProductsExpanded ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.85}
                    />
                  </button>

                  {mobileProductsExpanded && (
                    <div className="mt-2 rounded-2xl border border-[#A9C9F5]/35 bg-white/85 p-3.5">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#3B6EC2]">
                        Shop by Skin Type
                      </p>
                      <div className="mt-2.5 grid grid-cols-2 gap-2">
                        {SKIN_TYPE_MENU_TILES.map((tile) => {
                          const Icon = tile.icon;
                          return (
                            <button
                              key={tile.skinProfile}
                              type="button"
                              onClick={() =>
                                handleNavClick({ name: 'shop', skinType: tile.skinProfile })
                              }
                              className="flex flex-col rounded-xl border border-[#A9C9F5]/30 bg-[#F8FBFF]/80 p-3 text-left transition-colors hover:border-[#3B6EC2]/40 hover:bg-white cursor-pointer"
                            >
                              <div className="flex items-center gap-2">
                                <span
                                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${tile.accentBg} ${tile.accentColor}`}
                                >
                                  <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                                </span>
                                <span className="font-serif text-sm font-medium text-[#14213D]">
                                  {tile.label}
                                </span>
                              </div>
                              <p className="mt-1.5 text-[11px] leading-snug text-[#475875]">
                                {tile.subtitle}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 border-t border-[#A9C9F5]/30 pt-3.5">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#475875]">
                          Browse by Category
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => handleNavClick({ name: 'shop' })}
                            className="min-h-9 rounded-full border border-[#A9C9F5]/45 bg-[#F8FBFF] px-3.5 py-1.5 text-xs font-medium text-[#14213D] hover:bg-[#DCEAFB]/55 cursor-pointer"
                          >
                            All {PRODUCTS.length} Formulas
                          </button>
                          {CATEGORIES.map((category) => (
                            <button
                              key={category.id}
                              type="button"
                              onClick={() =>
                                handleNavClick({
                                  name: 'shop',
                                  category: category.id as ProductCategory,
                                })
                              }
                              className="min-h-9 rounded-full border border-[#A9C9F5]/45 bg-[#F8FBFF] px-3.5 py-1.5 text-xs font-medium text-[#14213D] hover:bg-[#DCEAFB]/55 cursor-pointer"
                            >
                              {category.title}
                            </button>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleNavClick({ name: 'shop' })}
                          className="mt-3.5 flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-[#14213D] px-5 py-2 text-xs font-medium text-[#F8FBFF] hover:bg-[#3B6EC2] cursor-pointer"
                        >
                          <span>View All Formulas</span>
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleNavClick({ name: 'discover' })}
                  className={`flex min-h-11 items-center rounded-2xl px-4 text-left text-xs font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                    currentRoute.name === 'discover'
                      ? 'bg-[#DCEAFB]/80 text-[#14213D]'
                      : 'text-[#475875] hover:bg-[#DCEAFB]/45 hover:text-[#14213D]'
                  }`}
                >
                  Discover
                </button>

                <button
                  type="button"
                  onClick={() => handleNavClick({ name: 'standards' })}
                  className={`flex min-h-11 items-center rounded-2xl px-4 text-left text-xs font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                    currentRoute.name === 'standards'
                      ? 'bg-[#DCEAFB]/80 text-[#14213D]'
                      : 'text-[#475875] hover:bg-[#DCEAFB]/45 hover:text-[#14213D]'
                  }`}
                >
                  Our Standards
                </button>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
