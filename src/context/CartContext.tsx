import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { CartItem, Product } from '../types/skincare';

const STORAGE_KEY = 'tvacha_cart_v1';

export interface DetailedCartItem {
  product: Product;
  quantity: number;
  lineTotalInr: number;
}

interface CartContextValue {
  items: CartItem[];
  detailedItems: DetailedCartItem[];
  totalQuantity: number;
  subtotalInr: number;
  isCartOpen: boolean;
  recentlyAddedId: string | null;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, nextQuantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const VALID_PRODUCT_IDS = new Set(PRODUCTS.map((p) => p.id));

function readPersistedCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (entry): entry is CartItem =>
          Boolean(entry) &&
          typeof entry.productId === 'string' &&
          VALID_PRODUCT_IDS.has(entry.productId) &&
          typeof entry.quantity === 'number' &&
          Number.isFinite(entry.quantity) &&
          entry.quantity >= 1
      )
      .map((entry) => ({
        productId: entry.productId,
        quantity: Math.min(99, Math.floor(entry.quantity)),
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => readPersistedCart());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const recentTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or sandbox restrictions gracefully
    }
  }, [items]);

  useEffect(() => {
    return () => {
      if (recentTimerRef.current !== null) {
        window.clearTimeout(recentTimerRef.current);
      }
    };
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);

  const addToCart = useCallback((productId: string, quantity = 1) => {
    if (!VALID_PRODUCT_IDS.has(productId)) return;
    const safeDelta = Math.max(1, Math.floor(quantity));
    setItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(99, item.quantity + safeDelta) }
            : item
        );
      }
      return [...prev, { productId, quantity: Math.min(99, safeDelta) }];
    });
    setRecentlyAddedId(productId);
    if (recentTimerRef.current !== null) {
      window.clearTimeout(recentTimerRef.current);
    }
    recentTimerRef.current = window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === productId ? null : current));
    }, 1600);
  }, []);

  const updateQuantity = useCallback((productId: string, nextQuantity: number) => {
    const cleanQty = Math.floor(nextQuantity);
    setItems((prev) => {
      if (cleanQty <= 0) {
        return prev.filter((item) => item.productId !== productId);
      }
      return prev.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.min(99, cleanQty) } : item
      );
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const detailedItems = useMemo<DetailedCartItem[]>(() => {
    return items
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          product,
          quantity: item.quantity,
          lineTotalInr: (product.priceInr ?? 0) * item.quantity,
        };
      })
      .filter((entry): entry is DetailedCartItem => entry !== null);
  }, [items]);

  const totalQuantity = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.quantity, 0),
    [detailedItems]
  );

  const subtotalInr = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.lineTotalInr, 0),
    [detailedItems]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      detailedItems,
      totalQuantity,
      subtotalInr,
      isCartOpen,
      recentlyAddedId,
      openCart,
      closeCart,
      toggleCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [
      items,
      detailedItems,
      totalQuantity,
      subtotalInr,
      isCartOpen,
      recentlyAddedId,
      openCart,
      closeCart,
      toggleCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
