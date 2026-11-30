import { useEffect } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatInr } from '../data/products';
import { ProductImage } from './ProductImage';
import { RouteView } from './Header';

interface CartDrawerProps {
  onNavigate: (route: RouteView) => void;
}

export function CartDrawer({ onNavigate }: CartDrawerProps) {
  const {
    detailedItems,
    totalQuantity,
    subtotalInr,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const handleContinueShopping = () => {
    closeCart();
  };

  const handleProceedCheckout = () => {
    if (detailedItems.length === 0) return;
    closeCart();
    onNavigate({ name: 'checkout' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#14213D]/35 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={closeCart}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-white/80 bg-[#F8FBFF]/96 shadow-[-24px_0_64px_-20px_rgba(20,33,61,0.28)] backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#A9C9F5]/35 bg-white/80 px-6 py-5">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
              Your routine bag
            </p>
            <h2 className="mt-0.5 font-serif text-2xl font-light text-[#14213D]">
              Shopping Cart
              {totalQuantity > 0 && (
                <span className="ml-2 font-sans text-xs font-medium text-[#475875] tabular-nums">
                  ({totalQuantity} {totalQuantity === 1 ? 'item' : 'items'})
                </span>
              )}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeCart}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#A9C9F5]/40 bg-[#F8FBFF] text-[#475875] transition-colors hover:bg-[#DCEAFB]/60 hover:text-[#14213D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
            aria-label="Close shopping cart"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Cart Content */}
        {detailedItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#A9C9F5]/45 bg-[#DCEAFB]/55 text-[#3B6EC2]">
              <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-light text-[#14213D]">
              Your cart is currently empty
            </h3>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#475875]">
              Explore curated cleansers, moisturisers, sunscreens, and serums with plain-language
              ingredient guides.
            </p>
            <button
              type="button"
              onClick={() => {
                closeCart();
                onNavigate({ name: 'shop' });
              }}
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#14213D] px-6 py-2.5 text-xs font-medium text-[#F8FBFF] whitespace-nowrap transition-colors hover:bg-[#3B6EC2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
            >
              <span>Continue Exploring</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-[#A9C9F5]/30 overflow-y-auto px-6 py-2">
              {detailedItems.map(({ product, quantity, lineTotalInr }) => (
                <li key={product.id} className="flex gap-4 py-5">
                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      onNavigate({ name: 'product', slug: product.slug });
                    }}
                    className="shrink-0 overflow-hidden rounded-2xl border border-[#A9C9F5]/40 bg-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
                    aria-label={`View ${product.brand} ${product.name}`}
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
                      presentation={product.imagePresentation}
                      compact
                      className="h-20 w-20"
                    />
                  </button>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-[#3B6EC2]">
                          {product.brand} · <span className="font-normal text-[#475875]">{product.packSize}</span>
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            closeCart();
                            onNavigate({ name: 'product', slug: product.slug });
                          }}
                          className="mt-0.5 text-left font-serif text-base font-normal leading-snug text-[#14213D] transition-colors hover:text-[#3B6EC2] cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#475875]/75 transition-colors hover:bg-[#FFF2F4] hover:text-[#E11D48] cursor-pointer"
                        aria-label={`Remove ${product.brand} ${product.name} from cart`}
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                      <div
                        className="inline-flex items-center rounded-full border border-[#A9C9F5]/55 bg-white/90"
                        role="group"
                        aria-label={`Quantity for ${product.name}`}
                      >
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-l-full text-[#14213D] transition-colors hover:bg-[#DCEAFB]/65 cursor-pointer"
                          aria-label={`Decrease quantity of ${product.name}`}
                        >
                          <Minus className="h-3 w-3" strokeWidth={2} />
                        </button>
                        <span className="min-w-7 text-center text-xs font-semibold text-[#14213D] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-r-full text-[#14213D] transition-colors hover:bg-[#DCEAFB]/65 cursor-pointer"
                          aria-label={`Increase quantity of ${product.name}`}
                        >
                          <Plus className="h-3 w-3" strokeWidth={2} />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <p className="text-sm font-semibold text-[#14213D]">
                          {formatInr(lineTotalInr)}
                        </p>
                        <p className="text-[11px] text-[#475875]">
                          {formatInr(product.priceInr)} each
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Sticky Footer Summary */}
            <div className="border-t border-[#A9C9F5]/40 bg-white/90 px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-[#475875]">
                  Subtotal ({totalQuantity} {totalQuantity === 1 ? 'item' : 'items'})
                </span>
                <span className="font-serif text-2xl font-normal text-[#14213D] tabular-nums">
                  {formatInr(subtotalInr)}
                </span>
              </div>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#475875]">
                Verified India MRP pricing. Simulated checkout — no real payment is collected.
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleProceedCheckout}
                  disabled={detailedItems.length === 0}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#14213D] px-6 py-3 text-sm font-medium text-[#F8FBFF] whitespace-nowrap transition-colors hover:bg-[#3B6EC2] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={handleContinueShopping}
                  className="inline-flex min-h-10 w-full items-center justify-center rounded-full border border-[#A9C9F5]/55 bg-[#F8FBFF] px-5 py-2 text-xs font-medium text-[#14213D] whitespace-nowrap transition-colors hover:bg-[#DCEAFB]/55 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6EC2]"
                >
                  Continue Exploring
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
