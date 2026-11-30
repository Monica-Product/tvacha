import { useState } from 'react';
import { X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brand';
import { CURATED_PRODUCTS } from '../data/clarityEngine';
import { Product } from '../types/skincare';

interface FooterProps {
  onGoHome: () => void;
  onSelectProduct: (product: Product) => void;
}

type PolicyType = 'editorial' | 'disclaimer' | 'contact' | null;

export function Footer({ onGoHome, onSelectProduct }: FooterProps) {
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);

  return (
    <>
      <footer className="mt-16 overflow-hidden rounded-t-[36px] bg-[#14213D] text-[#F8FBFF] sm:rounded-t-[48px]">
        {/* Preserved luminous sky-to-mint hairline */}
        <div
          className="h-1 w-full"
          style={{
            background:
              'linear-gradient(90deg, #A9C9F5 0%, #DCEAFB 35%, #3B6EC2 68%, #0D9488 100%)',
          }}
          aria-hidden="true"
        />

        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            {/* Preserved TVACHA (त्वचा) + SKIN, UNDERSTOOD. Wordmark Lockup */}
            <div className="md:col-span-5">
              <button
                type="button"
                onClick={onGoHome}
                className="group inline-flex flex-col items-start text-left cursor-pointer"
                aria-label={`${BRAND_CONFIG.name} (${BRAND_CONFIG.devanagariName}) — ${BRAND_CONFIG.shortTagline}`}
              >
                <span className="inline-flex items-baseline gap-2.5">
                  <span className="font-serif text-[1.4rem] font-normal leading-none tracking-[0.22em] text-[#F8FBFF] transition-colors group-hover:text-[#A9C9F5]">
                    {BRAND_CONFIG.name}
                  </span>
                  <span className="font-serif text-sm font-light tracking-normal text-[#A9C9F5]/85">
                    {BRAND_CONFIG.devanagariName}
                  </span>
                </span>
                <span className="mt-1.5 font-sans text-[10px] font-medium leading-none tracking-[0.24em] text-[#A9C9F5]">
                  {BRAND_CONFIG.shortTagline}
                </span>
              </button>
              <p className="mt-5 max-w-sm font-serif text-xl font-light leading-snug text-[#F8FBFF]">
                Discover. Understand. Choose confidently.
              </p>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#DCEAFB]/75">
                Independent skincare education and product-clarity experience. We verify official
                INCI ingredient lists and present plain-language functions, limitations, and dated
                sources without selling products or making medical claims.
              </p>
            </div>

            {/* Curated Verified Products */}
            <div className="md:col-span-4">
              <h3 className="font-sans text-xs font-semibold tracking-wide text-[#A9C9F5]">
                Curated products
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#DCEAFB]/90">
                {CURATED_PRODUCTS.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left hover:text-white transition-colors cursor-pointer"
                    >
                      {product.brand} {product.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Trust & Policies */}
            <div className="md:col-span-3">
              <h3 className="font-sans text-xs font-semibold tracking-wide text-[#A9C9F5]">
                Trust &amp; policies
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#DCEAFB]/90">
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('editorial')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Verification &amp; evidence policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('disclaimer')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Non-medical disclaimer
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('contact')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Report a formula update
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-white/12 pt-6 text-xs text-[#DCEAFB]/70 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {BRAND_CONFIG.name} ({BRAND_CONFIG.devanagariName}).
              Skincare product clarity &amp; ingredient transparency.
            </p>
            <p>Last verified {BRAND_CONFIG.lastCatalogAudit} · Educational guide only</p>
          </div>
        </div>
      </footer>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14213D]/45 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-white/80 bg-[#F8FBFF]/95 p-7 sm:p-8 shadow-[0_24px_60px_-20px_rgba(20,33,61,0.3)] backdrop-blur-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-serif text-2xl font-light text-[#14213D]">
                {activePolicy === 'editorial' && 'Verification & evidence policy'}
                {activePolicy === 'disclaimer' && 'Non-medical disclaimer'}
                {activePolicy === 'contact' && 'Report a formula update'}
              </h2>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#475875] hover:bg-[#DCEAFB]/60 hover:text-[#14213D] cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#475875]">
              {activePolicy === 'editorial' && (
                <>
                  <p>
                    Every curated product on TVACHA is checked against official brand product pages
                    for product name, pack size, INR MRP, authentic photograph, and full INCI
                    ingredient list, alongside scientific and regulatory references.
                  </p>
                  <p>
                    Skin-fit guidance is generated using transparent, predefined formulation rules—
                    never arbitrary safety scores or AI-invented claims. Whenever a concentration or
                    fact cannot be verified, it is labelled transparently as undisclosed or
                    unavailable.
                  </p>
                </>
              )}
              {activePolicy === 'disclaimer' && (
                <>
                  <p>
                    TVACHA provides general skincare education to help beginners understand product
                    ingredients before buying. It does not diagnose skin conditions, guarantee
                    compatibility, or replace advice from a qualified dermatologist.
                  </p>
                  <p>
                    Individual skin reactions vary. Always patch test new formulas along the jawline
                    or inner forearm and consult a healthcare professional for persistent skin
                    concerns.
                  </p>
                </>
              )}
              {activePolicy === 'contact' && (
                <>
                  <p>
                    Noticed a recent reformulation, packaging update, or official price revision on
                    one of our curated products? Let our editorial team know so we can re-verify
                    against official packaging.
                  </p>
                  <p className="font-medium text-[#14213D]">
                    Editorial desk: {BRAND_CONFIG.contactEmail}
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="rounded-full bg-[#14213D] px-5 py-2 text-xs font-medium text-[#F8FBFF] hover:bg-[#3B6EC2] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
