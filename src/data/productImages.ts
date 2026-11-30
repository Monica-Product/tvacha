/**
 * Verified product-ID to original product photograph mapping for the complete
 * 24-product TVACHA catalogue.
 *
 * Only authentic, verified product packshots are mapped here, with file
 * extensions matching their true image formats.
 */
export const PRODUCT_IMAGE_MAP: Record<string, string | null> = {
  // ─── CLEANSERS (6) ──────────────────────────────────────────────────────────
  'cetaphil-gentle-skin-cleanser': '/src/assets/products/cetaphil-gentle-skin-cleanser.png',
  'minimalist-salicylic-lha-2-cleanser': '/src/assets/products/minimalist-salicylic-cleanser.jpg',
  'simple-refreshing-facial-wash': '/src/assets/products/simple-refreshing-facial-wash.jpg',
  'bioderma-sensibio-gel-moussant': '/src/assets/products/bioderma-sensibio-gel-moussant.jpg',
  'minimalist-oat-extract-6-cleanser': '/src/assets/products/minimalist-oat-extract-6-cleanser.webp',
  'foxtale-daily-duet-cleanser': '/src/assets/products/foxtale-daily-duet-cleanser.webp',

  // ─── MOISTURISERS (6) ───────────────────────────────────────────────────────
  'reequil-ceramide-hyaluronic-moisturiser': '/src/assets/products/reequil-ceramide-moisturiser.jpg',
  'bioderma-atoderm-creme-ultra': '/src/assets/products/bioderma-atoderm-creme.png',
  'dot-and-key-barrier-repair-ceramide-cream': '/src/assets/products/dot-and-key-barrier-repair-cream.webp',
  'minimalist-vitamin-b5-10-moisturizer': '/src/assets/products/minimalist-vitamin-b5-moisturizer.webp',
  'cetaphil-moisturising-cream': '/src/assets/products/cetaphil-moisturising-cream-tube.png',
  'simple-hydrating-light-moisturiser': '/src/assets/products/simple-hydrating-light-moisturiser-cutout.png',

  // ─── SUNSCREENS (6) ─────────────────────────────────────────────────────────
  'reequil-ultra-matte-sunscreen': '/src/assets/products/reequil-ultra-matte-sunscreen.jpg',
  'minimalist-multi-vitamin-spf-50': '/src/assets/products/minimalist-spf50-sunscreen.jpg',
  'deconstruct-face-gel-sunscreen-spf55': '/src/assets/products/deconstruct-face-gel-sunscreen-cutout.png',
  'dot-and-key-vitamin-c-e-sunscreen': '/src/assets/products/dot-and-key-vitamin-c-e-sunscreen.webp',
  'foxtale-glow-sunscreen-spf50': '/src/assets/products/foxtale-glow-sunscreen.webp',
  'bioderma-photoderm-creme-spf50': '/src/assets/products/bioderma-photoderm-creme-spf50.png',

  // ─── SERUMS (6) ─────────────────────────────────────────────────────────────
  'minimalist-niacinamide-5-serum': '/src/assets/products/hero/minimalist-niacinamide-cutout.png',
  'deconstruct-clearing-serum': '/src/assets/products/hero/deconstruct-clearing-cutout.png',
  'minimalist-salicylic-acid-2-serum': '/src/assets/products/minimalist-salicylic-acid-2-serum.webp',
  'the-ordinary-hyaluronic-acid-2-b5': '/src/assets/products/the-ordinary-hyaluronic-acid-2-b5.png',
  'deconstruct-vitamin-c-10-ferulic-serum': '/src/assets/products/deconstruct-vitamin-c-10-ferulic-serum-dropper.webp',
  'foxtale-encapsulated-retinol-serum': '/src/assets/products/foxtale-encapsulated-retinol-serum.webp',
};
