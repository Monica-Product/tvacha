import { KeyIngredientExplanation, Product, SkinProfile } from '../../types/skincare';
import { SKIN_PROFILES } from '../../data/brand';

/* ─── SLIDE 01: PRODUCT-SPECIFIC AT-A-GLANCE HIGHLIGHTS ───────────────────── */

export interface ProductQuickOverview {
  oneLiner: string;
  purpose: string;
  texture: string;
  fragranceLabel: string;
  fragranceDetail: string;
}

interface ProductOverviewSeed {
  oneLiner: string;
  purpose: string;
  texture: string;
  fragranceDetail?: string;
}

/**
 * Strictly grounded in each product's verified catalogue entry (shortDescription,
 * purpose, ingredientDisclosureNote, and fragranceFree). No claims invented.
 */
const PRODUCT_OVERVIEW_MAP: Record<string, ProductOverviewSeed> = {
  // ─── CLEANSERS (6) ──────────────────────────────────────────────────────────
  'cetaphil-gentle-skin-cleanser': {
    oneLiner: 'Calm, non-foaming lotion wash that cleans without stripping moisture.',
    purpose: 'Gentle lipid-preserving cleanse',
    texture: 'Non-foaming lotion',
  },
  'minimalist-salicylic-lha-2-cleanser': {
    oneLiner: 'Sulfate-free exfoliating gel cleanser targeting excess oil and clogged pores.',
    purpose: 'Pore & oil-clearing wash',
    texture: 'Light foaming gel',
  },
  'simple-refreshing-facial-wash': {
    oneLiner: 'Uncomplicated soap-free gel wash that rinses clean without tightness.',
    purpose: 'Everyday mild daily cleanse',
    texture: 'Soap-free foaming gel',
  },
  'bioderma-sensibio-gel-moussant': {
    oneLiner: 'Soap-free micellar foaming gel built for gentle, low-sting cleansing.',
    purpose: 'Low-sting sensitive cleanse',
    texture: 'Light micellar foaming gel',
  },
  'minimalist-oat-extract-6-cleanser': {
    oneLiner: 'Low-foam milky oat cleanser that cushions dry, easily irritated skin.',
    purpose: 'Soothing, non-stripping wash',
    texture: 'Low-foam creamy lotion',
  },
  'foxtale-daily-duet-cleanser': {
    oneLiner: 'Sulfate-free hydrating gel wash that lifts daily oil and light makeup.',
    purpose: 'Hydrating wash & light makeup lift',
    texture: 'Soft-foaming hydrating gel',
    fragranceDetail: 'Added fragrance listed last in INCI',
  },

  // ─── MOISTURISERS (6) ───────────────────────────────────────────────────────
  'reequil-ceramide-hyaluronic-moisturiser': {
    oneLiner: 'Rich barrier-focused cream pairing ceramides, squalane, and mango butter.',
    purpose: 'Barrier lipid & moisture support',
    texture: 'Rich, buttery cream',
    fragranceDetail: 'Added fragrance listed last in INCI',
  },
  'bioderma-atoderm-creme-ultra': {
    oneLiner: 'Ultra-nourishing face and body barrier cream with glycerin and niacinamide.',
    purpose: 'Deep moisture-sealing care',
    texture: 'Nourishing, dewy-seal cream',
  },
  'dot-and-key-barrier-repair-ceramide-cream': {
    oneLiner: 'Five-ceramide and cholesterol cream designed to cushion dry, tight skin.',
    purpose: 'Barrier comfort & hydration',
    texture: 'Velvety barrier cream',
  },
  'minimalist-vitamin-b5-10-moisturizer': {
    oneLiner: 'Oil-free 10% panthenol gel-cream that hydrates oily skin without heaviness.',
    purpose: 'Oil-free daily hydration',
    texture: 'Lightweight gel-cream',
  },
  'cetaphil-moisturising-cream': {
    oneLiner: 'Classic occlusive barrier cream sealing dry skin with glycerin and petrolatum.',
    purpose: 'Intense moisture-sealing care',
    texture: 'Rich occlusive cream',
  },
  'simple-hydrating-light-moisturiser': {
    oneLiner: 'Fast-absorbing everyday lotion with glycerin, urea, niacinamide, and bisabolol.',
    purpose: 'Everyday light hydration',
    texture: 'Fast-absorbing fluid lotion',
  },

  // ─── SUNSCREENS (6) ─────────────────────────────────────────────────────────
  'reequil-ultra-matte-sunscreen': {
    oneLiner: 'Water-resistant silicone-base SPF 50 PA++++ sunscreen with a matte finish.',
    purpose: 'Broad-spectrum UVA & UVB shield',
    texture: 'Velvety dry-touch gel',
    fragranceDetail: 'Brand-labelled allergen-free fragrance',
  },
  'minimalist-multi-vitamin-spf-50': {
    oneLiner: 'Hybrid SPF 50 PA++++ cream-lotion pairing stabilised filters with vitamins.',
    purpose: 'Daily broad-spectrum UV defence',
    texture: 'Cream-lotion, soft dewy finish',
  },
  'deconstruct-face-gel-sunscreen-spf55': {
    oneLiner: 'Silicone-free gel SPF 55+ PA+++ that blends invisibly with zero white cast.',
    purpose: 'Zero-cast daily UV protection',
    texture: 'Lightweight matte-to-satin gel',
  },
  'dot-and-key-vitamin-c-e-sunscreen': {
    oneLiner: 'Water-light hybrid SPF 50 PA+++ fluid with gentle Vitamin C and E support.',
    purpose: 'Fluid everyday UV protection',
    texture: 'Water-light fluid, dewy finish',
  },
  'foxtale-glow-sunscreen-spf50': {
    oneLiner: 'Modern-filter SPF 50 PA++++ lotion combining Tinosorb M and Uvinul filters.',
    purpose: 'Modern-filter UVA & UVB shield',
    texture: 'Smooth lotion, luminous finish',
  },
  'bioderma-photoderm-creme-spf50': {
    oneLiner: 'European-standard SPF 50+ PA++++ cream for high UVA defence on dry skin.',
    purpose: 'High European UVA & UVB defence',
    texture: 'Rich, cushioned dewy cream',
  },

  // ─── SERUMS (6) ─────────────────────────────────────────────────────────────
  'minimalist-niacinamide-5-serum': {
    oneLiner: 'Evidence-aligned 5% niacinamide serum cushioned with hyaluronic acid and oat.',
    purpose: 'Barrier resilience & tone clarity',
    texture: 'Lightweight water-based serum',
  },
  'deconstruct-clearing-serum': {
    oneLiner: 'Targeted brightening serum combining 2% alpha arbutin and 5% niacinamide.',
    purpose: 'Softens dark spots & marks',
    texture: 'Water-light leave-on serum',
    fragranceDetail: 'Fragrance listed in standard batches',
  },
  'minimalist-salicylic-acid-2-serum': {
    oneLiner: 'Leave-on 2% BHA evening serum built to clear blackheads and clogged pores.',
    purpose: 'Leave-on pore & congestion care',
    texture: 'Fast-absorbing fluid serum',
  },
  'the-ordinary-hyaluronic-acid-2-b5': {
    oneLiner: 'Multi-weight hyaluronic acid and B5 serum that plumps tight, dehydrated skin.',
    purpose: 'Multi-weight surface hydration',
    texture: 'Silky water-binding serum',
  },
  'deconstruct-vitamin-c-10-ferulic-serum': {
    oneLiner: 'Gentle, shelf-stable 10% Vitamin C derivative paired with 0.5% ferulic acid.',
    purpose: 'Daytime antioxidant & tone support',
    texture: 'Lightweight non-oily serum',
  },
  'foxtale-encapsulated-retinol-serum': {
    oneLiner: 'Low-strength 0.15% encapsulated retinol night serum buffered with kokum butter.',
    purpose: 'Beginner overnight renewal',
    texture: 'Cushioned cream-serum',
  },
};

export function getProductQuickOverview(product: Product): ProductQuickOverview {
  const seed = PRODUCT_OVERVIEW_MAP[product.id];
  const fragranceLabel = product.fragranceFree ? 'Fragrance-free' : 'Contains fragrance';
  const fragranceDetail = product.fragranceFree
    ? 'No added perfume or essential oils'
    : seed?.fragranceDetail ?? 'Contains added fragrance';

  if (seed) {
    return {
      oneLiner: seed.oneLiner,
      purpose: seed.purpose,
      texture: seed.texture,
      fragranceLabel,
      fragranceDetail,
    };
  }

  return {
    oneLiner: product.shortDescription,
    purpose: product.skinConcerns[0] ?? product.category,
    texture: product.category,
    fragranceLabel,
    fragranceDetail,
  };
}

/* ─── SLIDE 02: VERIFIED PERCENTAGE & ~8-WORD PLAIN-ENGLISH TAKEAWAY ──────── */

/**
 * Extracts a verified concentration ONLY if explicitly stated in the verified ingredient name.
 * Never guesses or fabricates percentages.
 */
export function extractVerifiedPercentage(ingredientName: string): string | null {
  const match = ingredientName.match(/(\d+(?:\.\d+)?%)/);
  return match ? match[1] : null;
}

/**
 * Cleans redundant parenthetical percentage tokens from display title when shown separately.
 */
export function formatIngredientTitle(ingredientName: string, verifiedPct: string | null): string {
  if (!verifiedPct) return ingredientName;
  const escaped = verifiedPct.replace('.', '\\.');
  const stripped = ingredientName
    .replace(new RegExp(`\\s*\\(${escaped}\\)`, 'g'), '')
    .replace(new RegExp(`\\s*\\(${escaped}\\s+([^)]+)\\)`, 'g'), ' ($1)')
    .replace(new RegExp(`\\s*,\\s*${escaped}\\)`, 'g'), ')')
    .trim();
  return stripped || ingredientName;
}

/**
 * Concise, punchy 5–8 word plain-English takeaways verified directly against each
 * ingredient's plainExplanation in the TVACHA catalogue (built for 3-second bubble scanning).
 */
const INGREDIENT_TAKEAWAYS: Record<string, string> = {
  // Cleansers
  'Glycerin': 'Draws in moisture & eases post-wash tightness',
  'Niacinamide': 'Supports barrier resilience during daily cleansing',
  'Panthenol': 'Binds gentle moisture & softens washed skin',
  'Sodium Cocoyl Isethionate': 'Lifts light oil without harsh stripping foam',
  'Salicylic Acid (BHA)': 'Clears excess sebum inside clogged pores',
  'Capryloyl Salicylic Acid (LHA)': 'Gently smooths surface texture & buildup',
  'Zinc PCA': 'Moderates excess oil while keeping skin hydrated',
  'Oat Extract, Panthenol & Allantoin': 'Calms skin & buffers exfoliating dryness',
  'Cocamidopropyl Betaine': 'Creates soft, soap-free lather without stripping',
  'Panthenol (Pro-Vitamin B5)': 'Draws light moisture for soft, comfortable skin',
  'Glycerin & Propylene Glycol': 'Softens gel cleansing with water-binding hydration',
  'Tocopheryl Acetate (Vitamin E)': 'Gently conditions skin & supports formula stability',
  'Sodium Cocoamphoacetate & Coco-Glucoside': 'Lifts oil softly with minimal barrier disruption',
  'Glyceryl Oleate': 'Replenishes surface lipids so skin stays supple',
  'Xylitol, Mannitol & Rhamnose': 'Hydrating sugars supporting gentle wash comfort',
  'Propanediol': 'Draws light moisture & keeps gel smooth',
  'Oat Kernel Extract (6%)': 'Calms dryness & reactive skin during cleansing',
  'Sodium Lauroyl Oat Amino Acids & Coco-Glucoside': 'Ultra-mild cleansers lifting sweat without lather',
  'Panthenol (Vitamin B5)': 'Attracts surface moisture to soften washed skin',
  'Sodium Hyaluronate & Glycerin': 'Binds water to offset tap-water dryness',
  'Sodium Cocoamphoacetate, Decyl Glucoside & Sodium Cocoyl Isethionate': 'Plant-derived trio lifting daily grime softly',
  'Sodium Hyaluronate & Sodium PCA': 'Skin-identical humectants buffering post-wash tightness',
  'Red Algae Extract': 'Adds silky slip & light surface hydration',

  // Moisturisers
  'Ceramides (NP, AP, EOP) & Phytosphingosine': 'Replenishes barrier lipids & reduces water loss',
  'Hyaluronic Acid (Dual Forms)': 'Locks in deep surface hydration & bounce',
  'Mango Seed Butter & Squalane': 'Softens dry patches & seals lasting moisture',
  'Panthenol & Allantoin': 'Calms tight, sensitised, or over-exfoliated skin',
  'Mineral Oil (Paraffinum Liquidum)': 'Forms a gentle seal slowing moisture loss',
  'Niacinamide (Vitamin PP)': 'Strengthens protective barrier lipids over time',
  'Sugar Complex (Xylitol, Mannitol, Rhamnose)': 'Helps retain moisture with smooth, easy spread',
  'Five-Ceramide Complex & Cholesterol': 'Rebuilds barrier mortar between dry skin cells',
  'Aquaxyl Sugar Complex & Glycerin': 'Pulls multi-level water into tight, dehydrated skin',
  'Sodium Hyaluronate & Polyglutamic Acid': 'Creates a breathable, water-rich surface cushion',
  'Rice Water & Ferment Filtrate': 'Gently conditions skin for calm, supple comfort',
  'Panthenol (Vitamin B5, 10%)': 'Delivers deep oil-free hydration & calms irritation',
  'Zinc PCA & Mineral Blend': 'Balances daytime shine on oily, congested skin',
  'Aquaxyl, Betaine & Trehalose': 'Hydrates weightlessly beneath daily sunscreen',
  'Allantoin': 'Soothes minor redness & smooths rough texture',
  'Petrolatum & Dimethicone': 'Locks in moisture & curbs overnight water loss',
  'Sweet Almond & Sunflower Seed Oils': 'Nourishes flaky patches with softening fatty acids',
  'Niacinamide & Panthenol': 'Strengthens barrier comfort & calms daily dryness',
  'Glycerin, Urea & Sodium Lactate': 'Skin-identical humectants drawing in lasting hydration',
  'Bisabolol & Allantoin': 'Calms sensitive skin & eases visible redness',
  'Mineral Oil & Borage Seed Oil': 'Seals light hydration without heavy greasiness',

  // Sunscreens
  'Zinc Oxide & Titanium Dioxide': 'Broad-spectrum mineral filters scattering UV rays',
  'Uvinul A Plus, Tinosorb S & Uvasorb HEB': 'Photostable modern filters blocking UVA & UVB',
  'Octinoxate': 'Absorbs burning UVB rays with invisible wear',
  'Silicone Elastomer Base': 'Delivers velvety dry-touch matte, water-resistant finish',
  'Avobenzone, Octocrylene & Ethylhexyl Triazone': 'Stabilised filter trio guarding against UVA & UVB',
  'Titanium Dioxide': 'Mineral filter reinforcing broad UV defence',
  'Vitamin E & Vitamin F (Linoleic/Linolenic Acid)': 'Softens emulsion & adds light antioxidant support',
  'Avobenzone (Butyl Methoxydibenzoylmethane)': 'Shields skin from ageing, pigment-triggering UVA rays',
  'Octinoxate (Ethylhexyl Methoxycinnamate)': 'Blocks burning UVB rays with zero white cast',
  'Benzophenone-3 (Oxybenzone)': 'Absorbs broad UV & helps stabilise filters',
  'Glycerin & Phospholipids': 'Keeps lightweight gel soft, never dry or chalky',
  'Hybrid Organic Filters + Titanium Dioxide': 'Blends chemical & mineral filters for UV shield',
  'Ascorbyl Glucoside (Vitamin C Derivative)': 'Adds gentle daytime antioxidant & glow support',
  'Glycerin & Propanediol': 'Keeps fluid sunscreen hydrated & comfortable',
  'Tinosorb M': 'Modern photostable filter blocking UVA & UVB',
  'Uvinul A Plus & Uvinul T 150': 'Photostable filters with low eye-sting potential',
  '3-O-Ethyl Ascorbic Acid & Vitamin E': 'Stable antioxidants supporting daytime UV defence',
  'Tinosorb M & Tinosorb S': 'Benchmark European filters for strong UVA defence',
  'Avobenzone & Octocrylene': 'Stabilised UV pair holding steady in sun',
  'Ectoin': 'Protects skin cells from heat & dehydration',
  'Laminaria Ochroleuca Extract & Hydrating Sugars': 'Soothes & cushions sun- and wind-exposed skin',

  // Serums
  'Niacinamide (5%)': 'Strengthens barrier & gradually evens skin tone',
  'Hyaluronic Acid (Sodium Hyaluronate & Hydrolyzed HA)': 'Locks in multi-weight hydration for plumped feel',
  'Oat Kernel Extract': 'Soothes sensitive skin & eases minor irritation',
  'Bifida Ferment Lysate': 'Postbiotic conditioner supporting calmer daily skin',
  'Alpha Arbutin (2%)': 'Helps fade stubborn post-acne & sun dark spots',
  'Glycerin, Sodium PCA & Trehalose': 'Hydrates lightly with zero sticky residue',
  'Dictyopteris Membranacea Extract': 'Marine botanical supporting brighter, even-looking tone',
  'Salicylic Acid (2% BHA)': 'Dissolves pore buildup, blackheads & excess sebum',
  'EGCG (Green Tea Antioxidant)': 'Calms redness & cushions acid exfoliation',
  'Glycolic & Lactic Acids (Supporting AHAs)': 'Smooths surface texture & keeps optimal acid pH',
  'Multi-Molecular Hyaluronic Acid (2%)': 'Locks in deep hydration & eases tightness',
  'Glycerin & Propanediol (Serum)': 'Reinforces steady hydration alongside hyaluronic acid',
  '3-O-Ethyl Ascorbic Acid (10% Vitamin C)': 'Stable, gentle Vitamin C brightening dull tone',
  'Ferulic Acid (0.5%)': 'Stabilises Vitamin C & boosts antioxidant defence',
  'Sodium PCA, Glycerin & Hyaluronic Acid': 'Keeps serum smooth & hydrated under sunscreen',
  'Encapsulated Retinol (0.15%)': 'Slow-release beginner retinol refining fine texture',
  'Betaine & Allantoin': 'Buffers dryness & soothes during retinol adjustment',
  'Kokum Butter & Dicaprylyl Carbonate': 'Softens retinol into a comforting lotion feel',
  'EGCG & Palmitoyl Glycine': 'Green tea & peptide supporting calm skin renewal',
};

export function getIngredientShortTakeaway(
  product: Product,
  ingredient: KeyIngredientExplanation
): string {
  // Product- and category-specific overrides so no cleanser takeaway leaks into serums/sunscreens
  // and every formula reflects the exact role of its ingredient in that vehicle.
  const productSpecificKey = `${product.id}::${ingredient.name}`;
  const PRODUCT_SPECIFIC_TAKEAWAYS: Record<string, string> = {
    'minimalist-oat-extract-6-cleanser::Panthenol (Vitamin B5)':
      'Calms dry skin & cushions gentle milky cleansing',
    'foxtale-daily-duet-cleanser::Panthenol (Vitamin B5)':
      'Conditions skin during wash so gel never feels tight',
    'bioderma-atoderm-creme-ultra::Glycerin':
      'Draws deep hydration sealed by purified mineral oil',
    'cetaphil-moisturising-cream::Glycerin':
      'High-level glycerin pulling moisture under rich seal',
    'cetaphil-moisturising-cream::Niacinamide & Panthenol':
      'Reinforces compromised barriers beneath rich cream seal',
    'simple-hydrating-light-moisturiser::Niacinamide & Panthenol':
      'Supports daily barrier resilience in a featherlight lotion',
    'minimalist-multi-vitamin-spf-50::Niacinamide & Panthenol':
      'Supports barrier comfort & soothes under daily SPF',
    'dot-and-key-vitamin-c-e-sunscreen::Tocopheryl Acetate (Vitamin E)':
      'Antioxidant Vitamin E supporting daytime UV defence',
    'minimalist-salicylic-acid-2-serum::Sodium Hyaluronate & Glycerin':
      'Cushions leave-on BHA dryness & holds surface water',
    'the-ordinary-hyaluronic-acid-2-b5::Panthenol (Pro-Vitamin B5)':
      'Boosts water retention & calms dehydrated barrier',
    'the-ordinary-hyaluronic-acid-2-b5::Red Algae Extract':
      'Red algae extract reinforcing smooth surface hydration',
    'deconstruct-clearing-serum::Niacinamide (5%)':
      'Curbs pigment transfer & strengthens skin barrier',
    'deconstruct-clearing-serum::Dictyopteris Membranacea Extract':
      'Marine botanical paired with arbutin for even tone',
    'deconstruct-vitamin-c-10-ferulic-serum::Dictyopteris Membranacea Extract':
      'Marine extract complementing daytime Vitamin C glow',
  };

  if (PRODUCT_SPECIFIC_TAKEAWAYS[productSpecificKey]) {
    return PRODUCT_SPECIFIC_TAKEAWAYS[productSpecificKey];
  }

  if (ingredient.name === 'Glycerin' && product.category === 'Moisturisers') {
    return 'Locks in deep hydration across dry skin';
  }
  if (ingredient.name === 'Niacinamide' && product.category === 'Sunscreens') {
    return 'Strengthens barrier & supports tone under SPF';
  }
  if (ingredient.name === 'Glycerin & Propanediol' && product.category === 'Serums') {
    return 'Supports lasting water hydration with hyaluronic acid';
  }

  const mapped = INGREDIENT_TAKEAWAYS[ingredient.name];
  if (mapped) return mapped;

  // Clean fallback: condense first clause cleanly to ~7 words
  const firstClause = ingredient.plainExplanation.split(/[.;]/)[0].trim();
  const words = firstClause.split(/\s+/);
  if (words.length <= 8) return firstClause;
  return `${words.slice(0, 7).join(' ')}…`;
}

/* ─── SLIDE 03: DIRECT BEST-MATCH SKIN TYPES & AMBER CAUTION TRIGGERS ──────── */

export interface BestSkinMatchCard {
  skinTypeLabel: string;
  explanation: string;
  tip: string;
}

export interface ProductSkinFitDirect {
  matches: BestSkinMatchCard[];
  pauseTriggers: string[];
}

/**
 * Strictly grounded in each product's verified suitableSkinTypes, skinProfileGuide,
 * keyIngredients, and cautions. Highlights only the 2–3 best-matched skin types plus
 * 1–2 concise pause/patch-test triggers and a product-specific 1-line clinical tip.
 */
const PRODUCT_DIRECT_SKIN_FIT: Record<string, ProductSkinFitDirect> = {
  // ─── CLEANSERS (6) ──────────────────────────────────────────────────────────
  'cetaphil-gentle-skin-cleanser': {
    matches: [
      {
        skinTypeLabel: 'Dry & Dehydrated Skin',
        explanation:
          'Its non-foaming glycerin and panthenol lotion base cleanses without stripping surface lipids, helping dry skin avoid post-wash tightness.',
        tip: 'Rinse with lukewarm water—or wipe gently with a damp soft cloth—then seal with cream within 60 seconds.',
      },
      {
        skinTypeLabel: 'Sensitive Skin',
        explanation:
          'Free from added fragrance and harsh sulfates, using mild sodium cocoyl isethionate and niacinamide for calm, low-sting cleansing.',
        tip: 'Skip foaming washes in the morning and use 1 gentle pump of this lotion to keep reactive barriers calm.',
      },
      {
        skinTypeLabel: 'Normal Skin',
        explanation:
          'Works effortlessly as a gentle morning rinse or a comforting second evening wash when your barrier needs extra care.',
        tip: 'Pair with a cleansing oil or micellar water first at night whenever you wear water-resistant SPF.',
      },
    ],
    pauseTriggers: [
      'Contains cetearyl alcohol and sodium benzoate—rarely reactive, though very sensitive eyes should avoid direct contact.',
      'Very low degreasing power means waterproof makeup or heavy silicone SPF still needs a dedicated first remover.',
    ],
  },
  'minimalist-salicylic-lha-2-cleanser': {
    matches: [
      {
        skinTypeLabel: 'Oily Skin',
        explanation:
          'Oil-soluble 2% salicylic acid and zinc PCA lift excess surface sebum and keep midday shine fresher without sulfate harshness.',
        tip: 'Massage gently for 45–60 seconds across oil-prone zones in the evening so salicylic acid can dissolve sebum.',
      },
      {
        skinTypeLabel: 'Combination Skin',
        explanation:
          'Its sulfate-free foaming base clears T-zone congestion while oat extract, panthenol, and allantoin limit cheek tightness.',
        tip: 'Focus your lather on the nose, forehead, and chin while gliding lightly over drier cheeks before rinsing.',
      },
      {
        skinTypeLabel: 'Acne-Prone Skin',
        explanation:
          'Short-contact 2% salicylic acid + LHA loosens pore buildup and blackheads more gently than a daily leave-on acid.',
        tip: 'Start once every evening and pair with a plain, non-acid wash in the morning to prevent barrier over-stripping.',
      },
    ],
    pauseTriggers: [
      'Exfoliating actives (salicylic acid, LHA, lactic acid) can cause dryness or peeling if overused or stacked with strong leave-on acids.',
      'Contains cocamidopropyl betaine, an occasional contact allergen for reactive skin—keep away from eyes.',
    ],
  },
  'simple-refreshing-facial-wash': {
    matches: [
      {
        skinTypeLabel: 'Normal & Combination Skin',
        explanation:
          'A straightforward soap-free cocamidopropyl betaine gel that removes daily oil and sweat cleanly without leaving a filmy residue.',
        tip: 'Emulsify a pea-sized dab with water between your palms before touching your face for an even, gentle rinse.',
      },
      {
        skinTypeLabel: 'Sensitive Skin',
        explanation:
          'Fragrance-free, dye-free, and buffered with pro-vitamin B5 and glycerin for uncomplicated, low-irritation daily washing.',
        tip: 'Keep water cool-to-lukewarm and pat—never rub—with a clean towel to preserve its mild, dye-free comfort.',
      },
      {
        skinTypeLabel: 'Oily & Acne-Prone Skin',
        explanation:
          'Delivers a crisp, refreshing gel cleanse that pairs easily alongside active acne treatments without adding competing acids.',
        tip: 'Ideal as your neutral cleanser on nights you apply leave-on salicylic acid, benzoyl peroxide, or retinoids.',
      },
    ],
    pauseTriggers: [
      'Contains cocamidopropyl betaine, which is mild for most people but can trigger rare contact allergies.',
      'Very dry or winter-flaky skin may feel slightly tight unless moisturiser is applied right after patting dry.',
    ],
  },
  'bioderma-sensibio-gel-moussant': {
    matches: [
      {
        skinTypeLabel: 'Sensitive Skin',
        explanation:
          'Soap-free and fragrance-free sugar-based surfactants (coco-glucoside) deliver soft foam engineered for low skin and eye sting.',
        tip: 'Keep wash time under 30 seconds with cool water so the mild sugar surfactants clean without triggering flushing.',
      },
      {
        skinTypeLabel: 'Dry & Dehydrated Skin',
        explanation:
          'Glyceryl oleate and hydrating sugars (xylitol, mannitol) replenish surface softness and limit water loss during rinsing.',
        tip: 'Leave a faint veil of dampness after rinsing and press your barrier cream straight over it.',
      },
      {
        skinTypeLabel: 'Normal & Combination Skin',
        explanation:
          'Produces a light, clean-rinsing lather that lifts daily sunscreen and T-zone oil while keeping cheeks comfortable.',
        tip: 'Use a single gentle wash in the morning and follow a micellar first step at night on heavy SPF days.',
      },
    ],
    pauseTriggers: [
      'Even mild surfactants can dry severely compromised barriers if over-washed or rinsed with hot water.',
      'Rinse promptly if gel enters eyes directly; heavy waterproof makeup still needs a dedicated oil or micellar first step.',
    ],
  },
  'minimalist-oat-extract-6-cleanser': {
    matches: [
      {
        skinTypeLabel: 'Dry & Dehydrated Skin',
        explanation:
          'Conditioning fatty alcohols, glycerin, and hyaluronic acid cushion moisture-depleted skin so washing never feels squeaky.',
        tip: 'Resist adding extra pumps to chase foam—one coin-sized swirl is enough to lift sweat without stripping lipids.',
      },
      {
        skinTypeLabel: 'Sensitive Skin',
        explanation:
          'Fragrance-free, sulfate-free formula built around 6% oat kernel extract and oat amino-acid cleansers to calm reactive skin.',
        tip: 'Great as a calm recovery wash whenever your skin feels sensitised by weather shifts or new active serums.',
      },
      {
        skinTypeLabel: 'Normal Skin',
        explanation:
          'A calm morning wash or gentle winter cleanser—especially comforting while using prescription retinoids or exfoliating acids.',
        tip: 'Rinse extra thoroughly around the jawline and hairline so its creamy fatty alcohols leave zero film.',
      },
    ],
    pauseTriggers: [
      'Contains oat kernel extract—avoid completely if you have a known oat allergy.',
      'Creamy fatty alcohols (cetyl and stearyl alcohol) have low degreasing power on very oily skin or heavy waterproof SPF.',
    ],
  },
  'foxtale-daily-duet-cleanser': {
    matches: [
      {
        skinTypeLabel: 'Normal & Combination Skin',
        explanation:
          'Sulfate-free coconut-derived cleansers and emollient PEG esters lift everyday sunscreen and T-zone oil without stripping cheeks.',
        tip: 'Massage for a full 45–60 seconds on light-makeup evenings so its mild surfactants break down daily sunscreen evenly.',
      },
      {
        skinTypeLabel: 'Dehydrated Skin',
        explanation:
          'Sodium hyaluronate, sodium PCA, and panthenol cushion moisture-depleted skin with soft, cushioned gel slip.',
        tip: 'Follow right away with a leave-on humectant or moisturiser—rinse-off hyaluronate washes away down the drain.',
      },
      {
        skinTypeLabel: 'Oily Skin',
        explanation:
          'Rinses cleaner than creamy lotion washes while avoiding harsh SLS detergents that can trigger rebound dryness.',
        tip: 'Use 1–2 pumps twice daily and pair with an oil-free gel moisturiser to keep midday shine balanced.',
      },
    ],
    pauseTriggers: [
      'Contains added fragrance at the end of the INCI list—pause or patch-test carefully if you have sensitive, reactive, or eczema-prone skin.',
      'Avoid rubbing directly into open eyes when lifting makeup; stubborn waterproof mascara still needs a balm.',
    ],
  },

  // ─── MOISTURISERS (6) ───────────────────────────────────────────────────────
  'reequil-ceramide-hyaluronic-moisturiser': {
    matches: [
      {
        skinTypeLabel: 'Dry Skin',
        explanation:
          'Ceramides (NP, AP, EOP), mango seed butter, and squalane replenish depleted barrier lipids and seal rough, flaky patches.',
        tip: 'Apply an almond-sized layer onto slightly damp skin at night so mango butter locks hyaluronic water underneath.',
      },
      {
        skinTypeLabel: 'Dehydrated Skin',
        explanation:
          'Dual-form hyaluronic acid pulls surface water in while buttery emollients lock that hydration down overnight.',
        tip: 'Layer directly after a simple damp-skin cleanse or hyaluronic serum to stop air-conditioned overnight dryness.',
      },
      {
        skinTypeLabel: 'Normal Skin',
        explanation:
          'A dependable, comforting evening barrier cream—especially helpful in air-conditioned rooms, winter air, or alongside retinoids.',
        tip: 'Keep a pea-sized coat for humid mornings and save a richer layer for your evening barrier-repair step.',
      },
    ],
    pauseTriggers: [
      'Contains added fragrance (listed last in INCI), which can irritate fragrance-sensitive or eczema-prone skin.',
      'Rich mango seed butter and emollients may feel heavy or pore-clogging on oily, acne-prone skin in humid weather.',
    ],
  },
  'bioderma-atoderm-creme-ultra': {
    matches: [
      {
        skinTypeLabel: 'Dry & Dehydrated Skin',
        explanation:
          'High-ranking glycerin draws water in while purified mineral oil and conditioning sugars slow evaporation for lasting relief.',
        tip: 'Press a thin layer over still-damp face and body skin right after showering to maximise its glycerin-and-seal effect.',
      },
      {
        skinTypeLabel: 'Sensitive Skin',
        explanation:
          'Fragrance-free dermatological formula pairing niacinamide with low-allergy barrier emollients for easily irritated face and body skin.',
        tip: 'Use as a plain, fragrance-free evening shield on nights you pause all exfoliating actives to reset your barrier.',
      },
      {
        skinTypeLabel: 'Normal Skin',
        explanation:
          'Works well as a protective night barrier seal during dry winters or after starting drying prescription treatments.',
        tip: 'Stick to a thin pea-sized dab on the face at night and let it settle fully before morning SPF.',
      },
    ],
    pauseTriggers: [
      'Rich mineral-oil occlusive seal can feel heavy, shiny, or trapping on oily or acne-prone facial skin in humid heat.',
      'If prone to facial breakouts, test on one cheek first before using across your entire face.',
    ],
  },
  'dot-and-key-barrier-repair-ceramide-cream': {
    matches: [
      {
        skinTypeLabel: 'Dry & Dehydrated Skin',
        explanation:
          'Five ceramides, cholesterol, Aquaxyl sugars, and hyaluronic acid combine to cushion flaking and rebuild moisture comfort.',
        tip: 'Press onto damp skin after cleansing so its five-ceramide and Aquaxyl blend cushions dry, tight areas longer.',
      },
      {
        skinTypeLabel: 'Sensitive Skin',
        explanation:
          'Fragrance-free barrier lipids and rice-water conditioning agents help soothe tightness without added perfume.',
        tip: 'Ideal as your calming sandwich moisturiser before and after beginner retinol nights.',
      },
      {
        skinTypeLabel: 'Normal & Combination Skin',
        explanation:
          'Velvety silicone-assisted spread glides smoothly at night—simply apply a thinner coat over oilier T-zones in summer.',
        tip: 'Concentrate most of the pea-sized dab on cheeks and jawline, sweeping only what remains across the forehead.',
      },
    ],
    pauseTriggers: [
      'Contains olive fruit oil, stearic acid, and fermented extracts—may feel heavy on very oily, breakout-prone pores in humidity.',
      'Contains cyclic silicones (cyclopentasiloxane) and standard preservatives; patch-test on the jawline if easily reactive.',
    ],
  },
  'minimalist-vitamin-b5-10-moisturizer': {
    matches: [
      {
        skinTypeLabel: 'Oily & Combination Skin',
        explanation:
          'Skips heavy oils and butters, pairing featherlight emollients with zinc PCA for breathable hydration without daytime greasiness.',
        tip: 'Use a small pea-sized dot on damp skin—less is more with 10% panthenol to keep the finish matte and weightless.',
      },
      {
        skinTypeLabel: 'Acne-Prone Skin',
        explanation:
          'Fragrance-free, oil-free 10% panthenol and allantoin calm dryness from salicylic acid or retinoids without clogging pores.',
        tip: 'Press gently over leave-on BHA or prescription acne treatments once they dry to calm redness without heavy oils.',
      },
      {
        skinTypeLabel: 'Dehydrated Skin',
        explanation:
          'Dense water-binders (10% B5, glycerin, betaine, trehalose, hyaluronic acid) replenish water-depleted skin in humid climates.',
        tip: 'Apply on misted or freshly patted damp skin so its humectants bind water instead of feeling tacky.',
      },
    ],
    pauseTriggers: [
      'High 10% panthenol can feel slightly tacky or pill under sunscreen if more than a small pea-sized layer is applied.',
      'Light occlusion is usually not enough on its own for very dry, flaky winter skin.',
    ],
  },
  'cetaphil-moisturising-cream': {
    matches: [
      {
        skinTypeLabel: 'Dry & Very Dry Skin',
        explanation:
          'Glycerin, petrolatum, sunflower oil, and sweet almond oil create a classic dermatological moisture seal for rough, flaky skin.',
        tip: 'Warm a small scoop between fingertips first so the dense petrolatum cream presses smoothly over flaky zones.',
      },
      {
        skinTypeLabel: 'Sensitive Skin',
        explanation:
          'Fragrance-free barrier formula enhanced with niacinamide and panthenol to calm dryness-driven tightness.',
        tip: 'Press gently instead of rubbing aggressively when your barrier feels raw, windburned, or over-exfoliated.',
      },
      {
        skinTypeLabel: 'Dehydrated Skin',
        explanation:
          'Second-listed glycerin draws generous water in while dimethicone and petrolatum trap hydration overnight.',
        tip: 'Always apply over slightly damp skin at night—petrolatum seals moisture in best when water is already present.',
      },
    ],
    pauseTriggers: [
      'Contains sweet almond oil—avoid or consult a doctor if you have a severe tree-nut allergy.',
      'Heavy petrolatum-rich seal can feel overly occlusive on oily or breakout-prone facial skin in warm, humid weather.',
    ],
  },
  'simple-hydrating-light-moisturiser': {
    matches: [
      {
        skinTypeLabel: 'Normal & Combination Skin',
        explanation:
          'Fast-absorbing fluid lotion with glycerin, urea, and niacinamide delivers weightless everyday comfort under morning sunscreen.',
        tip: 'Wait about 60 seconds after smoothing it in so morning SPF glides cleanly without dilution.',
      },
      {
        skinTypeLabel: 'Sensitive Skin',
        explanation:
          'Fragrance-free and dye-free with bisabolol, allantoin, and pro-vitamin B5 to soothe minor everyday redness.',
        tip: 'Use as your reliable, no-fragrance baseline lotion whenever introducing a new active serum one step at a time.',
      },
      {
        skinTypeLabel: 'Oily & Dehydrated Skin',
        explanation:
          'Replenishes surface hydration via skin-identical NMF humectants without the thick, waxy feel of heavy creams.',
        tip: 'Dial back to a dime-sized thin layer on humid mornings so urea and glycerin hydrate without midday shine.',
      },
    ],
    pauseTriggers: [
      'Contains trace lactic acid (pH adjuster) which can briefly tingle if applied over an actively broken or raw skin barrier.',
      'Contains mineral oil and cetyl palmitate—gentle for most, though strictly oil-free gel fans may prefer a lighter gel-cream.',
    ],
  },

  // ─── SUNSCREENS (6) ─────────────────────────────────────────────────────────
  'reequil-ultra-matte-sunscreen': {
    matches: [
      {
        skinTypeLabel: 'Oily & Combination Skin',
        explanation:
          'Its water-resistant silicone elastomer base sets to a velvety dry-touch matte finish that controls midday shine.',
        tip: 'Pat and press two finger-lengths in rather than rubbing circles—this stops silicone pilling over gel moisturisers.',
      },
      {
        skinTypeLabel: 'Acne-Prone Skin',
        explanation:
          'Broad-spectrum SPF 50 PA++++ protection with modern photostable filters in a non-greasy gel that sits smoothly under makeup.',
        tip: 'Remove its water-resistant silicone film every night with micellar water or cleansing oil before your face wash.',
      },
      {
        skinTypeLabel: 'Normal Skin',
        explanation:
          'Ideal for humid Indian commutes and outdoor sweat where dewy cream sunscreens tend to slip or melt.',
        tip: 'Apply a light hydrating layer underneath if you sit in dry air-conditioning so the matte finish stays supple.',
      },
    ],
    pauseTriggers: [
      'Contains fragrance (brand-described as allergen-free) and octinoxate—keep clear of eyes if prone to eye stinging or fragrance sensitivity.',
      'Dry or flaky patches can cling to the matte silicone base; remove thoroughly at night with a double cleanse.',
    ],
  },
  'minimalist-multi-vitamin-spf-50': {
    matches: [
      {
        skinTypeLabel: 'Normal & Combination Skin',
        explanation:
          'Stabilised organic filters and titanium dioxide spread smoothly as an easy, fragrance-free everyday SPF 50 PA++++ cream-lotion.',
        tip: 'On humid mornings, skip heavy moisturiser underneath and let this creamy SPF act as your single morning hydrate-and-protect layer.',
      },
      {
        skinTypeLabel: 'Dry & Dehydrated Skin',
        explanation:
          'Niacinamide, panthenol, and vitamin E/F emollients leave a soft, cushioned dewy finish without emphasizing flakes.',
        tip: 'Dot across forehead, cheeks, and neck before blending evenly so the full two-finger dose absorbs without streaks.',
      },
      {
        skinTypeLabel: 'Sensitive Skin',
        explanation:
          'Free from added fragrance and essential oils, offering straightforward daily broad-spectrum defence.',
        tip: 'Stop blending just outside the orbital bone so avobenzone and octocrylene stay comfortably clear of sensitive eyes.',
      },
    ],
    pauseTriggers: [
      'Contains avobenzone and octocrylene—effective UV filters that can occasionally sting sensitive eyes if applied near eyelids.',
      'Creamy, dewy finish may feel shiny on very oily skin in high humidity, and it is not heavily water-resistant.',
    ],
  },
  'deconstruct-face-gel-sunscreen-spf55': {
    matches: [
      {
        skinTypeLabel: 'Oily & Combination Skin',
        explanation:
          'Silicone-free, oil-free gel with sodium polyacrylate starch absorbs excess sheen for a breathable matte-to-satin finish.',
        tip: 'Apply straight after cleansing or a light serum on humid mornings—the gel base wears cleanest without thick creams beneath.',
      },
      {
        skinTypeLabel: 'Acne-Prone Skin',
        explanation:
          'Fragrance-free lightweight gel wears comfortably without heavy waxes or greasy buildup during daily indoor and commute wear.',
        tip: 'Because it is oil- and silicone-free, one thorough gentle gel cleanse at night removes it cleanly without tugging.',
      },
      {
        skinTypeLabel: 'Normal Skin',
        explanation:
          'Organic UV filters paired with glycerin and phospholipids blend completely invisibly with zero white cast across deeper skin tones.',
        tip: 'Apply a generous two finger-lengths 15 minutes before stepping out and stop just shy of the lower lash line.',
      },
    ],
    pauseTriggers: [
      'Uses traditional organic filters (benzophenone-3/oxybenzone, avobenzone, octinoxate), which trigger eye sting or sensitivity more often in reactive skin.',
      'Not formulated for heavy swimming or intense outdoor sports sweat—keep clear of the lash line.',
    ],
  },
  'dot-and-key-vitamin-c-e-sunscreen': {
    matches: [
      {
        skinTypeLabel: 'Normal & Combination Skin',
        explanation:
          'Water-light hybrid fluid spreads effortlessly over morning serums without pilling or leaving a chalky cast.',
        tip: 'Dust a whisper of translucent powder down the T-zone 5 minutes after application if you prefer a softer satin look.',
      },
      {
        skinTypeLabel: 'Dehydrated Skin',
        explanation:
          'Glycerin, propanediol, and light emollient esters keep moisture-depleted skin soft with a subtle dewy finish.',
        tip: 'Layer over a damp-skin hydrating serum for comfortable, zero-tightness UV wear indoors and during commutes.',
      },
      {
        skinTypeLabel: 'Dry Skin',
        explanation:
          'Caprylic/capric triglyceride and vitamin E cushion dry skin smoothly beneath daily broad-spectrum SPF 50 UV filters.',
        tip: 'Still apply a full two finger-lengths—watery fluids spread fast, making it easy to under-apply SPF.',
      },
    ],
    pauseTriggers: [
      'Contains benzophenone-3, avobenzone, and blood orange fruit extract—can sting sensitive eyes or trigger citrus-reactive skin.',
      'Dewy finish may feel glossy on very oily skin, and it is best suited for everyday wear rather than heavy swimming.',
    ],
  },
  'foxtale-glow-sunscreen-spf50': {
    matches: [
      {
        skinTypeLabel: 'Normal & Combination Skin',
        explanation:
          'Modern photostable UV filters (Tinosorb M, Uvinul A Plus, Uvinul T 150) deliver high PA++++ protection with niacinamide support.',
        tip: 'Split your two finger-lengths into two thin passes so Tinosorb M blends seamlessly with zero streakiness.',
      },
      {
        skinTypeLabel: 'Dry & Dehydrated Skin',
        explanation:
          'Olive-derived emulsifiers and silky esters leave a hydrated, luminous finish without clinging to dry patches.',
        tip: 'Wait 5–10 minutes for its luminous UV film to set before applying concealer or foundation.',
      },
      {
        skinTypeLabel: 'Sensitive Skin',
        explanation:
          'Fragrance-free and built on newer European-style filters that generally cause far less eye sting than oxybenzone.',
        tip: 'A strong daily pick if older organic sunscreens make your eyes water during warm commutes.',
      },
    ],
    pauseTriggers: [
      'Dewy finish can feel shiny on very oily skin in hot, humid weather.',
      'Tinosorb M can leave a faint sheer cast on deeper skin tones if rushed—blend patiently in two thin layers.',
    ],
  },
  'bioderma-photoderm-creme-spf50': {
    matches: [
      {
        skinTypeLabel: 'Dry & Dehydrated Skin',
        explanation:
          'Rich, cushioned European cream with ectoin and hydrating sugars shields dry skin comfortably during prolonged sun exposure.',
        tip: 'Apply generously over face, ears, and neck—its rich cream base doubles comfortably as your morning moisturiser.',
      },
      {
        skinTypeLabel: 'Sensitive Skin',
        explanation:
          'Fragrance-free pharmacy formula pairing Tinosorb M and Tinosorb S for rigorous, high-tolerance UVA and UVB protection.',
        tip: 'Blend around the brow bone and cheekbone while keeping direct lash lines clear to prevent octocrylene watering.',
      },
      {
        skinTypeLabel: 'Normal Skin',
        explanation:
          'A dependable benchmark for intense outdoor sun, travel, or pigmentation-conscious routines needing strong UVA defence.',
        tip: 'Blot gently with a tissue or touch of powder after 10 minutes if you want less dewy shine indoors.',
      },
    ],
    pauseTriggers: [
      'Contains octocrylene and avobenzone—keep clear of mobile eyelids if your eyes water easily with organic filters.',
      'Noticeably rich, dewy cream finish can feel heavy on oily or humid-climate acne-prone skin.',
    ],
  },

  // ─── SERUMS (6) ─────────────────────────────────────────────────────────────
  'minimalist-niacinamide-5-serum': {
    matches: [
      {
        skinTypeLabel: 'Sensitive & Normal Skin',
        explanation:
          'Uses clinically studied 5% niacinamide (rather than harsher 10%) buffered with oat kernel extract and bifida ferment for calm daily wear.',
        tip: 'Begin 3–4 nights a week with just 2 drops to confirm zero niacinamide flushing before moving to daily use.',
      },
      {
        skinTypeLabel: 'Oily & Combination Skin',
        explanation:
          'Lightweight water-based serum supports balanced sebum and smoother-looking pores without heaviness or added fragrance.',
        tip: 'Press 2–3 drops onto damp skin right after washing, then top with an oil-free gel moisturiser.',
      },
      {
        skinTypeLabel: 'Dry & Dehydrated Skin',
        explanation:
          'Dual-weight hyaluronic acid and barrier-supporting vitamin B3 help reduce surface tightness when sealed under moisturiser.',
        tip: 'Always seal within a minute with a ceramide or barrier cream so its hyaluronic acid keeps skin bouncy.',
      },
    ],
    pauseTriggers: [
      'A small percentage of people experience mild flushing or tiny bumps from niacinamide even at 5%—start 3–4 nights a week.',
      'Contains penetration solvents (dimethyl isosorbide, ethoxydiglycol) that may cause brief warmth on an actively irritated barrier.',
    ],
  },
  'deconstruct-clearing-serum': {
    matches: [
      {
        skinTypeLabel: 'Oily & Acne-Prone Skin',
        explanation:
          'Water-light 2% alpha arbutin and 5% niacinamide target lingering post-acne dark marks without heavy oils or harsh acid stinging.',
        tip: 'Apply 2–3 drops once daily on clean skin and pair strictly with daily SPF 50—UV light rapidly undoes fading progress.',
      },
      {
        skinTypeLabel: 'Normal & Combination Skin',
        explanation:
          'Pairs non-exfoliating brightening actives with glycerin and sodium PCA for gradual tone clarity alongside daily SPF.',
        tip: 'Give tone-evening actives 8–12 consistent weeks and avoid stacking a second alpha arbutin serum alongside it.',
      },
      {
        skinTypeLabel: 'Dehydrated Skin',
        explanation:
          'Trehalose and humectants hydrate comfortably while working on uneven sun-triggered surface pigmentation.',
        tip: 'Follow with a comforting barrier moisturiser so surface hydration stays steady while dark spots gradually soften.',
      },
    ],
    pauseTriggers: [
      'Standard batches disclose added fragrance—patch-test carefully if your skin is fragrance-sensitive.',
      'Consult a doctor before using alpha arbutin during pregnancy or breastfeeding, and avoid overlapping multiple arbutin products.',
    ],
  },
  'minimalist-salicylic-acid-2-serum': {
    matches: [
      {
        skinTypeLabel: 'Oily Skin',
        explanation:
          'Leave-on 2% oil-soluble salicylic acid penetrates sebum-filled pores to loosen deep congestion without any greasy residue.',
        tip: 'Apply 2–3 drops strictly onto completely dry skin at night, then follow with a light oil-free gel moisturiser.',
      },
      {
        skinTypeLabel: 'Combination Skin',
        explanation:
          'Can be applied selectively across congested T-zone areas (nose, chin, forehead) without over-drying balanced cheeks.',
        tip: 'Confine 2 drops strictly to your congested T-zone on dry skin so drier cheek areas stay comfortable.',
      },
      {
        skinTypeLabel: 'Acne-Prone Skin',
        explanation:
          'Evidence-backed 2% BHA with soothing green tea EGCG targets blackheads, whiteheads, and mild breakouts when paced 2–3 nights weekly.',
        tip: 'Cap usage at 2–3 non-consecutive evenings per week and skip retinoids or AHA peels on those nights.',
      },
    ],
    pauseTriggers: [
      'Strong leave-on 2% BHA plus supporting AHAs can cause dryness, flaking, or temporary purging—avoid on dry, sensitive, or rosacea-prone skin.',
      'Avoid if allergic to aspirin/salicylates, and consult a doctor before regular leave-on 2% salicylic acid use during pregnancy or breastfeeding.',
    ],
  },
  'the-ordinary-hyaluronic-acid-2-b5': {
    matches: [
      {
        skinTypeLabel: 'Dehydrated & Dry Skin',
        explanation:
          'Multi-weight hyaluronic acid, pro-vitamin B5, and glycerin pull water rapidly into tight skin to plump fine dehydration lines.',
        tip: 'Always press 2–3 drops onto noticeably damp skin and lock it in with cream within 60 seconds.',
      },
      {
        skinTypeLabel: 'Sensitive Skin',
        explanation:
          'Fragrance-free, active-free hydration booster with very low irritation risk that layers gently beneath barrier creams.',
        tip: 'Use as a soothing hydration buffer underneath richer creams whenever your skin feels tight from weather or actives.',
      },
      {
        skinTypeLabel: 'Oily & Combination Skin',
        explanation:
          'Oil-free water-binding serum relieves tight, air-conditioned skin without adding sebum or heavy emollients.',
        tip: 'Stick strictly to 2 drops patted gently in—over-applying concentrated hyaluronic acid can pill beneath matte SPF.',
      },
    ],
    pauseTriggers: [
      'Always press onto damp skin and seal quickly with a moisturiser—leaving concentrated humectants unsealed in dry AC air can worsen tightness.',
      'Using more than 2–3 drops can cause light pilling beneath silicone sunscreens or makeup.',
    ],
  },
  'deconstruct-vitamin-c-10-ferulic-serum': {
    matches: [
      {
        skinTypeLabel: 'Normal & Combination Skin',
        explanation:
          'Shelf-stable 10% 3-O-ethyl ascorbic acid paired with 0.5% ferulic acid delivers daytime antioxidant radiance with minimal sting.',
        tip: 'Apply 2–3 drops first thing after morning cleansing, then seal with moisturiser and broad-spectrum SPF 50.',
      },
      {
        skinTypeLabel: 'Oily Skin',
        explanation:
          'Lightweight, non-oily water serum absorbs cleanly beneath morning sunscreen without greasy shine.',
        tip: 'Give it 30–60 seconds to sink in cleanly before pressing on a gel sunscreen so daytime layers stay featherlight.',
      },
      {
        skinTypeLabel: 'Dehydrated & Dry Skin',
        explanation:
          'Buffered with sodium PCA, glycerin, and hyaluronic acid so brightening antioxidants feel smooth rather than drying.',
        tip: 'Start every other morning during week one and follow with a nourishing cream if your skin feels tight after washing.',
      },
    ],
    pauseTriggers: [
      'Brief mild tingling is possible on freshly cleansed, reactive, or eczema-flaring skin—start every other morning.',
      'Pair with daily broad-spectrum sunscreen; Vitamin C boosts antioxidant defence but never replaces SPF.',
    ],
  },
  'foxtale-encapsulated-retinol-serum': {
    matches: [
      {
        skinTypeLabel: 'Normal & Combination Skin',
        explanation:
          'Low-strength 0.15% encapsulated retinol releases gradually overnight to support smoother texture and fine-line renewal for beginners.',
        tip: 'Start 2 non-consecutive nights a week on completely dry skin and evaluate tolerance after 4 steady weeks.',
      },
      {
        skinTypeLabel: 'Oily & Acne-Prone Skin',
        explanation:
          'Gentle retinoid turnover helps refine uneven post-blemish texture over 8–16 weeks while EGCG helps keep skin calm.',
        tip: 'Keep retinol nights completely separate from salicylic acid or benzoyl peroxide to avoid avoidable peeling.',
      },
      {
        skinTypeLabel: 'Dry Skin',
        explanation:
          'Buffered with betaine, allantoin, and kokum butter into a lotion-like serum that feels kinder than harsh anhydrous retinols.',
        tip: 'Try the moisturiser sandwich—thin barrier cream, pea-sized retinol, then cream—during your first 4–6 weeks.',
      },
    ],
    pauseTriggers: [
      'Avoid during pregnancy or breastfeeding unless specifically cleared by a doctor.',
      'Active retinol (even at 0.15%) can trigger dryness or flaking during weeks 2–6—skip on eczema/rosacea flares and never layer with AHA/BHA acids on the same night.',
    ],
  },
};

export function getBestSkinMatches(product: Product): BestSkinMatchCard[] {
  const mapped = PRODUCT_DIRECT_SKIN_FIT[product.id];
  if (mapped) return mapped.matches;

  // Fallback strictly from verified product.suitableSkinTypes (capped at top 3)
  return product.suitableSkinTypes.slice(0, 3).map((profile) => ({
    skinTypeLabel: profile
      .split(' ')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' '),
    explanation:
      product.skinProfileGuide[profile] ??
      product.suitability.maySuit[0] ??
      `Aligned with ${profile.toLowerCase()} routines based on this formula's verified ingredient profile.`,
    tip: product.suitability.usageNote,
  }));
}

export function getPauseOrPatchTestTriggers(product: Product): string[] {
  const mapped = PRODUCT_DIRECT_SKIN_FIT[product.id];
  if (mapped) return mapped.pauseTriggers;

  const fallback: string[] = [];
  if (!product.fragranceFree) {
    fallback.push('Contains added fragrance—pause or patch-test carefully if your skin is fragrance-reactive.');
  }
  if (product.cautions.potentialIrritants[0]) {
    fallback.push(product.cautions.potentialIrritants[0]);
  }
  if (fallback.length < 2 && product.cautions.usageCautions[0]) {
    fallback.push(product.cautions.usageCautions[0]);
  }
  return fallback.slice(0, 2);
}

/* ─── SLIDE 03 (LEGACY EXPORT KEPT SAFE IF REFERENCED) ────────────────────── */

export interface SkinFitSnapshot {
  profile: SkinProfile;
  shortLabel: string;
  profileSummary: string;
  hasProfileAlignment: boolean;
  summaryLine: string;
  bestForBullets: string[];
  pauseIfBullets: string[];
  detailedExplanation: string;
}

export function evaluateAllSkinProfiles(product: Product): SkinFitSnapshot[] {
  return SKIN_PROFILES.map((meta) => {
    const hasAlignment = product.suitableSkinTypes.includes(meta.id);
    const specificGuide = product.skinProfileGuide[meta.id];
    return {
      profile: meta.id,
      shortLabel: meta.shortLabel,
      profileSummary: meta.summary,
      hasProfileAlignment: hasAlignment,
      summaryLine:
        specificGuide ??
        `Review full ingredient disclosures and patch test before adding to a ${meta.id.toLowerCase()} routine.`,
      bestForBullets: product.suitability.maySuit.slice(0, 3),
      pauseIfBullets: product.suitability.mayNotSuit.slice(0, 2),
      detailedExplanation: specificGuide ?? product.suitability.mayNotSuit[0] ?? '',
    };
  });
}

/* ─── SLIDE 04: CLEAN THREE-STEP VISUAL ROUTINE & VERIFIED CAUTIONS ────────── */

export interface StepMicroNote {
  kind: 'Pro tip' | 'Avoid';
  text: string;
}

export interface RoutineVisualStep {
  stepNumber: '01' | '02' | '03';
  heading: string;
  timingOrCue: string;
  detail: string;
  microNote: StepMicroNote;
}

export interface ThreeStepRoutineGuidance {
  categoryStepTag: string;
  steps: [RoutineVisualStep, RoutineVisualStep, RoutineVisualStep];
  compactCaution: string;
  /**
   * Populated ONLY when a specific, evidence-supported ingredient interaction or
   * stacking precaution applies to this formula. Null for formulas with no verified conflict.
   */
  dontMixWith: string[] | null;
}

interface ProductRoutineSeed {
  whenCue: string;
  whenDetail: string;
  whenNote: StepMicroNote;
  howCue: string;
  howDetail: string;
  howNote: StepMicroNote;
  followCue: string;
  followDetail: string;
  followNote: StepMicroNote;
  compactCaution: string;
  dontMixWith?: string[];
}

const PRODUCT_ROUTINE_MAP: Record<string, ProductRoutineSeed> = {
  // ─── CLEANSERS (6) ──────────────────────────────────────────────────────────
  'cetaphil-gentle-skin-cleanser': {
    whenCue: 'Morning & evening',
    whenDetail: 'Use as your gentle morning wash, or as a second cleanse at night after removing makeup or heavy SPF.',
    whenNote: {
      kind: 'Pro tip',
      text: 'On very dry winter mornings, a quick lukewarm water rinse or single pump here preserves overnight barrier lipids.',
    },
    howCue: 'Massage & rinse (or wipe)',
    howDetail: 'Massage 1–2 pumps onto damp skin with lukewarm water and rinse, or gently wipe away with a soft damp cloth.',
    howNote: {
      kind: 'Avoid',
      text: 'Hot shower water or rough towel scrubbing, which undo the gentleness of this non-foaming lotion.',
    },
    followCue: 'Serum or moisturiser',
    followDetail: 'Pat dry gently and apply your leave-on serum or barrier moisturiser while skin still feels slightly damp.',
    followNote: {
      kind: 'Pro tip',
      text: 'Damp-skin moisturising within 60 seconds locks in the surface hydration left by glycerin and panthenol.',
    },
    compactCaution: 'Won’t remove waterproof makeup or thick water-resistant sunscreen on its own—use a dedicated first remover at night.',
  },
  'minimalist-salicylic-lha-2-cleanser': {
    whenCue: 'Start once daily (PM)',
    whenDetail: 'Begin once each evening to gauge how your skin responds before considering twice-daily use.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Keep mornings plain and mild while your skin adjusts to evening 2% BHA + LHA pore clearing.',
    },
    howCue: '30–60 sec gentle massage',
    howDetail: 'Lather a coin-sized amount on damp skin, massage gently for 30–60 seconds avoiding eyes, and rinse thoroughly.',
    howNote: {
      kind: 'Avoid',
      text: 'Leaving the lather on like a 5-minute mask—60 seconds is plenty for oil-soluble salicylic acid contact.',
    },
    followCue: 'Moisturiser + morning SPF',
    followDetail: 'Always follow with a soothing moisturiser, and wear broad-spectrum sunscreen every morning.',
    followNote: {
      kind: 'Avoid',
      text: 'Stacking strong leave-on AHA/BHA toners right afterward if your skin shows tightness or flaking.',
    },
    compactCaution: 'Avoid direct eye contact, and scale back frequency if you notice tightness, stinging, or flaking.',
    dontMixWith: [
      'Stacking twice daily alongside strong leave-on AHA/BHA exfoliants or prescription retinoids if dryness develops',
    ],
  },
  'simple-refreshing-facial-wash': {
    whenCue: 'Morning & evening',
    whenDetail: 'Suitable as a simple twice-daily wash; use after an oil or micellar step if wearing heavy waterproof SPF.',
    whenNote: {
      kind: 'Pro tip',
      text: 'A dependable neutral cleanser to use on evenings when you apply active exfoliating or retinoid serums.',
    },
    howCue: 'Pea-sized gentle lather',
    howDetail: 'Lather a small pea-sized amount with lukewarm water, massage gently across damp skin, and rinse completely.',
    howNote: {
      kind: 'Pro tip',
      text: 'Foam the gel in wet palms first so the soap-free surfactant distributes evenly without over-cleansing cheeks.',
    },
    followCue: 'Moisturiser on damp skin',
    followDetail: 'Apply moisturiser while skin is slightly damp (especially in winter), followed by morning sunscreen.',
    followNote: {
      kind: 'Avoid',
      text: 'Letting your face air-dry completely before moisturising, which can leave combination or dry skin feeling tight.',
    },
    compactCaution: 'Avoid direct eye contact and pair with a dedicated first cleanser if wearing waterproof mascara or thick silicone SPF.',
  },
  'bioderma-sensibio-gel-moussant': {
    whenCue: 'Morning & evening',
    whenDetail: 'Use daily as a mild foaming cleanse for sensitive face skin, morning and night.',
    whenNote: {
      kind: 'Avoid',
      text: 'Washing more than twice a day—even ultra-mild micellar surfactants can dry reactive barriers if overused.',
    },
    howCue: 'Light lather, lukewarm rinse',
    howDetail: 'Work a small amount into a light foam with lukewarm water, massage softly over damp skin, and rinse thoroughly.',
    howNote: {
      kind: 'Pro tip',
      text: 'Cool-to-lukewarm water keeps flushing-prone capillaries calm while coco-glucoside lifts daily oil softly.',
    },
    followCue: 'Barrier moisturiser',
    followDetail: 'Pat gently with a soft towel and follow with a fragrance-free moisturiser (plus morning SPF).',
    followNote: {
      kind: 'Pro tip',
      text: 'Apply your fragrance-free barrier cream onto slightly damp skin to extend post-wash comfort.',
    },
    compactCaution: 'Avoid hot water to protect sensitive barriers, and rinse promptly if gel enters eyes directly.',
  },
  'minimalist-oat-extract-6-cleanser': {
    whenCue: 'Morning & evening',
    whenDetail: 'Ideal as a calm morning wash or gentle second evening cleanse when skin feels dry or on actives.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Especially comforting on mornings after prescription retinoid or exfoliating acid nights.',
    },
    howCue: 'Coin-sized, 30–45 sec',
    howDetail: 'Massage a coin-sized amount gently onto damp skin for 30–45 seconds (minimal foam is normal), then rinse well.',
    howNote: {
      kind: 'Avoid',
      text: 'Pumping extra cleanser to force lather—its milky oat emulsion cleanses effectively with almost zero foam.',
    },
    followCue: 'Hydrating moisturiser',
    followDetail: 'Rinse carefully around the hairline and jaw, then seal hydration with a gentle moisturiser.',
    followNote: {
      kind: 'Pro tip',
      text: 'Splash along the jawline and hairline an extra time so creamy fatty alcohols rinse completely clean.',
    },
    compactCaution: 'Don’t overuse product trying to build foam; use a cleansing oil or micellar water first for heavy waterproof SPF.',
  },
  'foxtale-daily-duet-cleanser': {
    whenCue: 'Morning & evening',
    whenDetail: 'Use daily for everyday oil and light makeup cleansing; add a balm first for stubborn waterproof eye makeup.',
    whenNote: {
      kind: 'Avoid',
      text: 'Skipping a dedicated eye-makeup remover on heavy waterproof mascara days—gentle gels shouldn’t be rubbed into eyes.',
    },
    howCue: '30–60 sec gentle massage',
    howDetail: 'Massage 1–2 pumps onto damp skin for 30–60 seconds, then rinse completely with lukewarm water.',
    howNote: {
      kind: 'Pro tip',
      text: 'A full 45-second massage gives its coconut-derived surfactants time to emulsify daily sunscreen evenly.',
    },
    followCue: 'Separate moisturiser',
    followDetail: 'Wash-off hydrators rinse away quickly—follow promptly with a leave-on moisturiser while skin is damp.',
    followNote: {
      kind: 'Pro tip',
      text: 'Press your leave-on serum or lotion onto damp skin immediately so hydration stays locked in.',
    },
    compactCaution: 'Contains added fragrance—patch test first if fragrance-reactive and avoid rubbing directly into open eyes.',
  },

  // ─── MOISTURISERS (6) ───────────────────────────────────────────────────────
  'reequil-ceramide-hyaluronic-moisturiser': {
    whenCue: 'Morning & evening',
    whenDetail: 'Use once or twice daily—especially comforting at night, in winter, or alongside drying actives.',
    whenNote: {
      kind: 'Pro tip',
      text: 'In humid summers, many normal-skin routines use this rich ceramide cream at night only.',
    },
    howCue: 'Pea-to-almond size',
    howDetail: 'Apply a pea-to-almond-sized amount evenly over clean, slightly damp skin after any water-based serum.',
    howNote: {
      kind: 'Pro tip',
      text: 'Applying onto slightly damp skin lets hyaluronic acid draw moisture in before mango seed butter seals it.',
    },
    followCue: 'Morning SPF 30–50+',
    followDetail: 'In the morning, let the cream settle for a minute or two before applying broad-spectrum sunscreen.',
    followNote: {
      kind: 'Avoid',
      text: 'Applying matte silicone sunscreens over wet cream—give it 90 seconds to settle so layers never pill.',
    },
    compactCaution: 'Contains added fragrance listed last in INCI—patch test on the neck or cheek for 3–5 days if reactive.',
  },
  'bioderma-atoderm-creme-ultra': {
    whenCue: 'Once or twice daily',
    whenDetail: 'Apply morning and/or evening on dry face and body areas; many prefer it as an evening face barrier seal.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Use within 3 minutes of stepping out of the shower to trap peak surface moisture on dry face or body skin.',
    },
    howCue: 'Thin layer on damp skin',
    howDetail: 'Smooth a thin, even layer over clean, slightly damp facial skin (use more generously on dry body areas).',
    howNote: {
      kind: 'Avoid',
      text: 'Heavy thick coats on humid nights if your T-zone clogs easily—a thin veil delivers the same occlusive seal.',
    },
    followCue: 'Daytime sunscreen (AM)',
    followDetail: 'If worn in the morning, allow the dewy cream to absorb briefly before layering sunscreen.',
    followNote: {
      kind: 'Pro tip',
      text: 'Wait 2 minutes before morning SPF so the mineral-oil seal doesn’t dilute your sunscreen film.',
    },
    compactCaution: 'Its rich occlusive film can feel heavy on breakout-prone facial skin—test on one cheek first if acne-prone.',
  },
  'dot-and-key-barrier-repair-ceramide-cream': {
    whenCue: 'Morning & evening',
    whenDetail: 'Apply twice daily after cleansing or serums; start with a lighter hand during humid summer mornings.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Pairs smoothly as the comforting final layer on evening active nights when skin needs ceramide support.',
    },
    howCue: 'Pea-to-almond size',
    howDetail: 'Smooth a pea-to-almond-sized amount onto slightly damp skin to help ceramides and humectants seal moisture.',
    howNote: {
      kind: 'Pro tip',
      text: 'Dot onto drier cheeks first and sweep the remainder lightly across your nose and forehead.',
    },
    followCue: 'Broad-spectrum SPF (AM)',
    followDetail: 'Allow it to settle for 1–2 minutes before applying sunscreen in your morning routine.',
    followNote: {
      kind: 'Avoid',
      text: 'Rushing sunscreen straight over damp cream—a short 60–90 second pause keeps both films even.',
    },
    compactCaution: 'Start with a thin layer on combination skin in humid weather, and patch test if sensitive to ferments or silicones.',
  },
  'minimalist-vitamin-b5-10-moisturizer': {
    whenCue: 'Morning & evening',
    whenDetail: 'Use morning and night as a breathable daytime moisturiser, especially in warm or humid weather.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Ideal under morning sunscreen in Indian humidity because its oil-free gel-cream skips heavy waxes.',
    },
    howCue: 'Small pea-sized layer',
    howDetail: 'Press a small pea-sized amount onto slightly damp skin—applying too much 10% panthenol can feel tacky.',
    howNote: {
      kind: 'Avoid',
      text: 'Over-scooping—high 10% panthenol feels noticeably sticky and can ball up if applied thickly.',
    },
    followCue: 'Morning sunscreen',
    followDetail: 'Let the thin layer settle briefly before applying sunscreen so layers glide smoothly without pilling.',
    followNote: {
      kind: 'Pro tip',
      text: 'Wait 60 seconds until the gel feels dry-to-touch before pressing on your two-finger SPF dose.',
    },
    compactCaution: 'Use sparingly in high humidity to avoid stickiness; truly dry skin may need a richer cream at night.',
  },
  'cetaphil-moisturising-cream': {
    whenCue: 'Evening or dry days',
    whenDetail: 'Best used at night, after showering, or in dry winter air when skin needs dependable moisture sealing.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Shines as an overnight barrier-repair seal whenever heaters, AC, or retinoids trigger flaking.',
    },
    howCue: 'Warm & press on damp skin',
    howDetail: 'Warm a small amount between fingertips and press gently onto slightly damp skin so petrolatum traps water.',
    howNote: {
      kind: 'Pro tip',
      text: 'Pressing onto slightly damp skin helps petrolatum lock in water instead of sitting over parched flakes.',
    },
    followCue: 'SPF if worn in daytime',
    followDetail: 'At night, this is your final sealing step; if worn in dry daytime air, follow with broad-spectrum SPF.',
    followNote: {
      kind: 'Avoid',
      text: 'Layering watery serums on top of this cream—petrolatum blocks absorption, so serums always go underneath.',
    },
    compactCaution: 'Use sparingly on facial skin if prone to closed comedones or milia, and note sweet almond oil if nut-allergic.',
  },
  'simple-hydrating-light-moisturiser': {
    whenCue: 'Morning & evening',
    whenDetail: 'Apply twice daily after cleansing or gentle hydrating serums for light, everyday moisture.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Light enough for humid mornings yet layers easily twice on drier cheeks when temperatures drop.',
    },
    howCue: 'Smooth thin layer',
    howDetail: 'Smooth a light layer gently across clean face and neck—use a smaller amount in humid summer weather.',
    howNote: {
      kind: 'Pro tip',
      text: 'Apply over slightly damp skin so its urea, glycerin, and sodium lactate humectants bind water fast.',
    },
    followCue: 'Daily sunscreen (AM)',
    followDetail: 'Absorbs quickly and pairs comfortably beneath broad-spectrum sunscreen in your morning routine.',
    followNote: {
      kind: 'Avoid',
      text: 'Skipping a richer night barrier cream in harsh winter air if dry flakes still appear by morning.',
    },
    compactCaution: 'Patch test if very reactive, and layer a richer cream in winter if dry patches persist.',
  },

  // ─── SUNSCREENS (6) ─────────────────────────────────────────────────────────
  'reequil-ultra-matte-sunscreen': {
    whenCue: 'Every morning (final step)',
    whenDetail: 'Apply 15 minutes before sun exposure as the last skincare step, and reapply every 2–3 hours outdoors.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Apply even on overcast or window-side workdays—UVA rays pass straight through glass and clouds.',
    },
    howCue: 'Two finger-lengths, press in',
    howDetail: 'Spread generously and evenly over face, ears, and neck once earlier serums or moisturisers have fully absorbed.',
    howNote: {
      kind: 'Pro tip',
      text: 'Follow the two-finger rule (~¼ tsp for face) and press softly instead of rubbing to keep the silicone matte finish smooth.',
    },
    followCue: 'Makeup or evening double-cleanse',
    followDetail: 'Doubles smoothly under makeup; in the evening, remove thoroughly with an oil/micellar cleanser plus face wash.',
    followNote: {
      kind: 'Avoid',
      text: 'Relying on a creamy non-foaming wash alone at night—water-resistant silicones clear best with a two-step cleanse.',
    },
    compactCaution: 'Let earlier layers settle first to avoid pilling, and keep away from eyes if sensitive to octinoxate or fragrance.',
  },
  'minimalist-multi-vitamin-spf-50': {
    whenCue: 'Every morning (final step)',
    whenDetail: 'Apply 15 minutes before stepping outdoors; reapply every 2–3 hours during direct sun or sweating.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Give UV filters 15 full minutes to form a continuous protective film before walking into direct sunlight.',
    },
    howCue: 'Two finger-lengths evenly',
    howDetail: 'Blend two finger-lengths evenly over face, ears, and neck as your final morning skincare step.',
    howNote: {
      kind: 'Avoid',
      text: 'Applying straight onto mobile eyelids—keep avobenzone and octocrylene outside the orbital bone to prevent watering.',
    },
    followCue: 'Reapply & evening cleanse',
    followDetail: 'Not heavily water-resistant—reapply promptly after heavy sweat or swimming, and wash off gently at night.',
    followNote: {
      kind: 'Pro tip',
      text: 'Blot away sweat with a tissue before reapplying midday so the fresh SPF layer adheres cleanly.',
    },
    compactCaution: 'Avoid applying directly onto mobile eyelids if your eyes water easily with avobenzone or octocrylene.',
  },
  'deconstruct-face-gel-sunscreen-spf55': {
    whenCue: 'Every morning (final step)',
    whenDetail: 'Apply 15 minutes before sun exposure; reapply every 2–3 hours during sustained outdoor time.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Oily skin can skip separate morning moisturiser in humid weather and apply this hydrating gel SPF directly after serum.',
    },
    howCue: 'Two finger-lengths over face',
    howDetail: 'Smooth two finger-lengths evenly across face and neck after moisturiser (or directly after cleansing on oily skin).',
    howNote: {
      kind: 'Avoid',
      text: 'Under-dosing because the gel blends invisibly—still measure the full two finger-lengths to get labelled SPF protection.',
    },
    followCue: 'Shade & evening wash',
    followDetail: 'Pair with shade or hats during peak midday sun, and wash off cleanly with your evening cleanser.',
    followNote: {
      kind: 'Avoid',
      text: 'Using it as a swimming or marathon-sweat sunscreen—switch to a water-resistant formula for intense outdoor sports.',
    },
    compactCaution: 'Keep away from the immediate lash line if prone to eye sting from benzophenone-3, avobenzone, or octinoxate.',
  },
  'dot-and-key-vitamin-c-e-sunscreen': {
    whenCue: 'Every morning (final step)',
    whenDetail: 'Apply 15 minutes before going outdoors; reapply every 2–3 hours during direct sun exposure.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Keep midday reapplication easy by carrying the tube when commuting or sitting outdoors past 2 hours.',
    },
    howCue: 'Two finger-lengths generously',
    howDetail: 'Spread the fluid lotion generously over face, ears, and neck so UV filters form an even protective film.',
    howNote: {
      kind: 'Pro tip',
      text: 'Fluid sunscreens feel light, so measure two full finger-lengths—and keep clear of the immediate lash line.',
    },
    followCue: 'Optional powder & evening wash',
    followDetail: 'Lightly set with powder if oily skin prefers less dew, and cleanse thoroughly each evening.',
    followNote: {
      kind: 'Avoid',
      text: 'Buffing powder right away—wait 5–8 minutes for the UV film to set before touching up shine.',
    },
    compactCaution: 'Avoid immediate eyelid margins if eyes water easily, and don’t rely on it for heavy swimming or sports sweat.',
  },
  'foxtale-glow-sunscreen-spf50': {
    whenCue: 'Every morning (final step)',
    whenDetail: 'Apply 15 minutes before sun exposure and reapply every 2–3 hours during direct outdoor sun.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Modern photostable Tinosorb M & Uvinul filters hold steady under sunlight—still reapply every 2–3 hours outdoors.',
    },
    howCue: 'Two thin layers (~2 fingers)',
    howDetail: 'Blend roughly two finger-lengths in two thin, even layers so Tinosorb M settles smoothly without milky streaks.',
    howNote: {
      kind: 'Pro tip',
      text: 'Apply one finger-length first, let it settle 30 seconds, then add the second for a streak-free finish on deeper skin tones.',
    },
    followCue: 'Wait 5–10 min before makeup',
    followDetail: 'Give the film 5–10 minutes to set before applying makeup to minimise pilling, and cleanse off at night.',
    followNote: {
      kind: 'Avoid',
      text: 'Dragging foundation sponges harshly across fresh sunscreen—press makeup gently once the film sets.',
    },
    compactCaution: 'Blend patiently in thin layers on deeper skin tones so Tinosorb M settles evenly.',
  },
  'bioderma-photoderm-creme-spf50': {
    whenCue: 'Every morning (final step)',
    whenDetail: 'Apply 15 minutes before sun exposure; reapply every 2 hours outdoors and after swimming or towel drying.',
    whenNote: {
      kind: 'Pro tip',
      text: 'A go-to morning shield on high-UV travel days or while actively fading melasma and sun-triggered spots.',
    },
    howCue: 'Generous, even layer',
    howDetail: 'Apply generously over face, ears, and neck—on normal or combination skin, it can often replace morning moisturiser.',
    howNote: {
      kind: 'Pro tip',
      text: 'Use the full two-finger amount across face and neck, stopping just outside the mobile eyelid if eyes are sensitive.',
    },
    followCue: 'Optional blot & evening wash',
    followDetail: 'Blot lightly or dust translucent powder if preferring less sheen, then remove thoroughly at night.',
    followNote: {
      kind: 'Avoid',
      text: 'Skipping your ears, jawline, and sides of the neck—high-UVA European filters only shield skin they actually cover.',
    },
    compactCaution: 'Keep clear of direct lash lines if octocrylene or avobenzone causes eye watering.',
  },

  // ─── SERUMS (6) ─────────────────────────────────────────────────────────────
  'minimalist-niacinamide-5-serum': {
    whenCue: 'Once or twice daily',
    whenDetail: 'Start 3–4 evenings per week if your barrier is sensitive, then build up to morning and/or night.',
    whenNote: {
      kind: 'Pro tip',
      text: '5% niacinamide plays calmly with almost any routine—morning under SPF or evening alongside barrier creams.',
    },
    howCue: '2–3 drops on damp skin',
    howDetail: 'Press 2–3 drops gently onto clean, slightly damp skin right after cleansing.',
    howNote: {
      kind: 'Avoid',
      text: 'Touching the glass dropper directly to your cheeks—drop onto clean palms first to keep the bottle hygienic.',
    },
    followCue: 'Moisturiser + morning SPF',
    followDetail: 'Seal with a moisturiser (essential for hyaluronic acid), and wear broad-spectrum sunscreen every morning.',
    followNote: {
      kind: 'Pro tip',
      text: 'Always layer thinnest to thickest: cleanse → this water-light serum → moisturiser → morning SPF.',
    },
    compactCaution: 'Patch test if your barrier is currently irritated; a small number of people flush even at 5% niacinamide.',
  },
  'deconstruct-clearing-serum': {
    whenCue: 'Once daily (AM or PM)',
    whenDetail: 'Apply once daily after cleansing—either in your morning or evening routine—for steady, gradual results.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Consistency beats frequency: once daily for 8–12 weeks delivers steadier mark fading than over-applying.',
    },
    howCue: '2–3 drops on clean skin',
    howDetail: 'Spread 2–3 drops evenly over clean face (or focus on areas with post-blemish marks) without rubbing harshly.',
    howNote: {
      kind: 'Avoid',
      text: 'Layering a second alpha arbutin product on top—stay within the 2% facial guidance to protect skin tolerance.',
    },
    followCue: 'Moisturiser + strict daily SPF',
    followDetail: 'Follow with moisturiser, and wear daily broad-spectrum SPF 30–50+—UV exposure quickly reverses pigment gains.',
    followNote: {
      kind: 'Pro tip',
      text: 'Think of daily SPF 50 as the other half of this serum—without UV protection, dark marks rebound rapidly.',
    },
    compactCaution: 'Consult a doctor before using alpha arbutin during pregnancy or breastfeeding, and check batch label for fragrance.',
    dontMixWith: [
      'Overlapping multiple leave-on alpha arbutin products (stay within 2% total facial guidance)',
      'Layering with strong exfoliating acids or retinoids in the same routine if your skin irritates easily',
    ],
  },
  'minimalist-salicylic-acid-2-serum': {
    whenCue: 'Evening only (start 2x/wk)',
    whenDetail: 'Use in the evening starting 2 nights per week, focusing on congested areas rather than over-exfoliating daily.',
    whenNote: {
      kind: 'Avoid',
      text: 'Jumping straight to nightly use—starting 2 evenings weekly clears pores with far less peeling or barrier stress.',
    },
    howCue: '2–3 drops on dry skin',
    howDetail: 'Apply 2–3 drops onto clean, completely dry skin (avoiding eyes and lip corners) and let it absorb.',
    howNote: {
      kind: 'Pro tip',
      text: 'Wait until skin is fully dry before applying 2% BHA—damp skin increases acid penetration and stinging risk.',
    },
    followCue: 'Moisturiser + mandatory AM SPF',
    followDetail: 'Follow immediately with a gentle barrier moisturiser, and wear broad-spectrum sunscreen every morning.',
    followNote: {
      kind: 'Avoid',
      text: 'Stacking retinol, glycolic peels, or physical scrubs on the same evening—alternate nights instead.',
    },
    compactCaution: 'Avoid if allergic to aspirin/salicylates, and consult a doctor before regular leave-on 2% BHA use in pregnancy.',
    dontMixWith: [
      'Strong AHA peels or physical scrubs in the same routine',
      'Retinoids (retinol, tretinoin, adapalene) or benzoyl peroxide on the same night without spacing',
    ],
  },
  'the-ordinary-hyaluronic-acid-2-b5': {
    whenCue: 'Morning & evening',
    whenDetail: 'Use morning and/or night right after cleansing whenever skin feels tight or dehydrated.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Safe to pair before almost any active serum or barrier cream in both your morning and evening steps.',
    },
    howCue: '2–3 drops on damp skin',
    howDetail: 'Press 2–3 drops gently onto slightly damp skin—avoid applying excess drops, which can pill under sunscreen.',
    howNote: {
      kind: 'Avoid',
      text: 'Using half a dropperful—excess multi-weight hyaluronic acid sits on top and pills under silicone SPF.',
    },
    followCue: 'Seal with moisturiser fast',
    followDetail: 'Apply moisturiser within a minute to trap water in—especially important in dry air-conditioned rooms.',
    followNote: {
      kind: 'Pro tip',
      text: 'Seal promptly with cream while skin is still slightly tacky so bound water stays inside the epidermis.',
    },
    compactCaution: 'Never leave a concentrated humectant serum unsealed on dry skin in AC air, as water evaporation can worsen tightness.',
  },
  'deconstruct-vitamin-c-10-ferulic-serum': {
    whenCue: 'Morning (start alternate days)',
    whenDetail: 'Ideal in your morning routine; begin every other morning during week one before moving to daily use.',
    whenNote: {
      kind: 'Pro tip',
      text: 'Morning placement maximises 3-O-ethyl ascorbic acid and ferulic acid’s daytime antioxidant support under UV light.',
    },
    howCue: '2–3 drops on clean skin',
    howDetail: 'Press 2–3 drops evenly over clean face and neck, tightening the dropper cap promptly after dispensing.',
    howNote: {
      kind: 'Avoid',
      text: 'Leaving the bottle uncapped or on a sunny windowsill—heat and air speed up Vitamin C degradation.',
    },
    followCue: 'Moisturiser + broad-spectrum SPF',
    followDetail: 'Follow with moisturiser and SPF 50—Vitamin C complements sunscreen’s antioxidant defence but never replaces it.',
    followNote: {
      kind: 'Pro tip',
      text: 'Layer order: cleanser → Vitamin C serum → light moisturiser → broad-spectrum SPF 50.',
    },
    compactCaution: 'Store away from direct heat and sunlight; brief mild tingling can occur on freshly cleansed sensitive skin.',
  },
  'foxtale-encapsulated-retinol-serum': {
    whenCue: 'Night only (2 nights/week)',
    whenDetail: 'Use only at night, starting 2 non-consecutive nights per week for the first month while your skin adjusts.',
    whenNote: {
      kind: 'Avoid',
      text: 'Daytime application—retinol degrades in UV light and increases sun sensitivity, so reserve it strictly for evenings.',
    },
    howCue: 'Pea-sized on dry skin',
    howDetail: 'Apply a pea-sized amount onto completely dry skin, avoiding eye corners, nostrils, and lip edges.',
    howNote: {
      kind: 'Pro tip',
      text: 'Wait 5–10 minutes after washing until skin is fully dry—dab a touch of plain cream around eye and nostril corners first.',
    },
    followCue: 'Barrier cream + daily AM SPF',
    followDetail: 'Follow with a gentle moisturiser (or sandwich between moisturiser layers if dry) and wear SPF 50 every morning.',
    followNote: {
      kind: 'Avoid',
      text: 'Combining with leave-on AHA/BHA acids or benzoyl peroxide on the same night—keep retinol nights calm and buffered.',
    },
    compactCaution: 'Avoid during pregnancy or breastfeeding unless specifically cleared by your doctor; expect gradual results over 8–16+ weeks.',
    dontMixWith: [
      'Leave-on AHA or BHA exfoliating serums on the same night',
      'Benzoyl peroxide in the same evening routine',
    ],
  },
};

export function getThreeStepRoutine(product: Product): ThreeStepRoutineGuidance {
  const seed = PRODUCT_ROUTINE_MAP[product.id];
  const categoryStepTagMap: Record<Product['category'], string> = {
    Cleansers: 'Routine step 1 · Cleanse',
    Serums: 'Routine step 2 · Treat',
    Moisturisers: 'Routine step 3 · Moisturise',
    Sunscreens: 'Routine step 4 · Protect',
  };

  if (seed) {
    return {
      categoryStepTag: categoryStepTagMap[product.category],
      steps: [
        {
          stepNumber: '01',
          heading: 'When to apply',
          timingOrCue: seed.whenCue,
          detail: seed.whenDetail,
          microNote: seed.whenNote,
        },
        {
          stepNumber: '02',
          heading: 'How much & how to apply',
          timingOrCue: seed.howCue,
          detail: seed.howDetail,
          microNote: seed.howNote,
        },
        {
          stepNumber: '03',
          heading: 'What to follow with',
          timingOrCue: seed.followCue,
          detail: seed.followDetail,
          microNote: seed.followNote,
        },
      ],
      compactCaution: seed.compactCaution,
      dontMixWith: seed.dontMixWith && seed.dontMixWith.length > 0 ? seed.dontMixWith : null,
    };
  }

  // Fallback derived strictly from product category & existing usageNote
  return {
    categoryStepTag: categoryStepTagMap[product.category],
    steps: [
      {
        stepNumber: '01',
        heading: 'When to apply',
        timingOrCue: product.category === 'Sunscreens' ? 'Every morning' : 'Morning or evening',
        detail: `Use as part of your ${product.category.toLowerCase()} step based on your skin’s comfort.`,
        microNote: {
          kind: 'Pro tip',
          text:
            product.category === 'Sunscreens'
              ? 'Apply 15 minutes before sun exposure as your final morning skincare step.'
              : 'Introduce one new formula at a time so you can easily read how your skin responds.',
        },
      },
      {
        stepNumber: '02',
        heading: 'How much & how to apply',
        timingOrCue: 'Follow verified guidance',
        detail: product.suitability.usageNote,
        microNote: {
          kind: 'Pro tip',
          text:
            product.category === 'Sunscreens'
              ? 'Follow the two-finger rule (~¼ tsp for face) for full labelled SPF protection.'
              : 'Apply gently without tugging—damp skin boosts comfort for cleansers and moisturisers.',
        },
      },
      {
        stepNumber: '03',
        heading: 'What to follow with',
        timingOrCue: product.category === 'Sunscreens' ? 'Evening cleanse' : 'Moisturiser & AM SPF',
        detail:
          product.category === 'Sunscreens'
            ? 'Reapply outdoors every 2–3 hours and cleanse thoroughly each evening.'
            : 'Follow with barrier support and daily broad-spectrum sunscreen each morning.',
        microNote: {
          kind: 'Pro tip',
          text:
            product.category === 'Sunscreens'
              ? 'Wait 5–10 minutes for the UV film to set before applying makeup.'
              : 'Layer formulas thinnest to thickest and protect daily with broad-spectrum SPF.',
        },
      },
    ],
    compactCaution: product.cautions.usageCautions[0] ?? 'Patch test first if you have reactive skin.',
    dontMixWith: null,
  };
}
