import { PRODUCTS } from './products';
import { KeyIngredientExplanation, Product, SkinProfile } from '../types/skincare';
import {
  extractVerifiedPercentage,
  formatIngredientTitle,
  getIngredientShortTakeaway,
} from '../components/product-story/productStoryHelpers';

/* ─── CURATED 5-PRODUCT MVP DATASET (100% VERIFIED EXISTING RECORDS) ────────── */

export const CURATED_PRODUCT_IDS = [
  'cetaphil-gentle-skin-cleanser',
  'minimalist-niacinamide-5-serum',
  'reequil-ceramide-hyaluronic-moisturiser',
  'reequil-ultra-matte-sunscreen',
  'deconstruct-clearing-serum',
] as const;

export type CuratedProductId = (typeof CURATED_PRODUCT_IDS)[number];

export const CURATED_PRODUCTS: Product[] = CURATED_PRODUCT_IDS.map((id) =>
  PRODUCTS.find((product) => product.id === id)
).filter((product): product is Product => Boolean(product));

export function getCuratedProductBySlug(slug: string): Product | undefined {
  return CURATED_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
}

/* ─── SKIN TYPE & CONCERN OPTIONS ───────────────────────────────────────────── */

export type ClaritySkinType = 'Normal' | 'Oily' | 'Dry' | 'Combination';

export type LegacyClaritySkinType =
  | ClaritySkinType
  | 'Sensitive'
  | 'Acne-prone'
  | 'Dehydrated';

export type ClaritySkinConcern =
  | 'Acne-prone'
  | 'Dehydrated'
  | 'Sensitive'
  | 'Uneven skin tone'
  | 'Breakouts'
  | 'Skin barrier support'
  | 'Fine lines';

export type LegacyClaritySkinConcern = ClaritySkinConcern | 'Dehydration';

export interface ClarityOptionMeta<T extends string> {
  id: T;
  label: string;
  helper: string;
}

export const CLARITY_SKIN_TYPES: readonly ClarityOptionMeta<ClaritySkinType>[] = [
  {
    id: 'Normal',
    label: 'Normal',
    helper: 'Balanced oil and moisture with minimal tightness or shine',
  },
  {
    id: 'Oily',
    label: 'Oily',
    helper: 'Develops noticeable shine across the face or T-zone quickly',
  },
  {
    id: 'Dry',
    label: 'Dry',
    helper: 'Often feels tight, rough, or flaky and needs richer cushioning',
  },
  {
    id: 'Combination',
    label: 'Combination',
    helper: 'Oilier across the forehead and nose, drier or balanced on cheeks',
  },
] as const;

export const CLARITY_CONCERNS: readonly ClarityOptionMeta<ClaritySkinConcern>[] = [
  {
    id: 'Acne-prone',
    label: 'Acne-prone',
    helper: 'Prone to clogged pores, whiteheads, or recurring blemishes',
  },
  {
    id: 'Dehydrated',
    label: 'Dehydrated',
    helper: 'Lacks surface water and can feel tight or dull even when oily',
  },
  {
    id: 'Sensitive',
    label: 'Sensitive',
    helper: 'Stings, flushes, or reacts easily to fragrance or strong actives',
  },
  {
    id: 'Uneven skin tone',
    label: 'Uneven skin tone',
    helper: 'Post-blemish marks, sun spots, or patchy tone',
  },
  {
    id: 'Breakouts',
    label: 'Breakouts',
    helper: 'Congested pores, blackheads, or active pimples',
  },
  {
    id: 'Skin barrier support',
    label: 'Skin barrier support',
    helper: 'Calming dryness, over-exfoliation, or daily sensitivity',
  },
  {
    id: 'Fine lines',
    label: 'Fine lines',
    helper: 'Early texture lines or sun-related ageing prevention',
  },
] as const;

const SKIN_TYPE_TO_PRODUCT_PROFILE: Record<ClaritySkinType, SkinProfile> = {
  Normal: 'Normal skin',
  Oily: 'Oily skin',
  Dry: 'Dry skin',
  Combination: 'Combination skin',
};

const CONDITION_CONCERN_TO_PROFILE: Partial<Record<ClaritySkinConcern, SkinProfile>> = {
  'Acne-prone': 'Acne-prone skin',
  Dehydrated: 'Dehydrated skin',
  Sensitive: 'Sensitive skin',
};

const VALID_SKIN_TYPE_SET = new Set<string>(CLARITY_SKIN_TYPES.map((s) => s.id));
const VALID_CONCERN_SET = new Set<string>(CLARITY_CONCERNS.map((c) => c.id));
const LEGACY_SKIN_TYPE_TO_CONCERN: Record<string, ClaritySkinConcern> = {
  'Acne-prone': 'Acne-prone',
  Dehydrated: 'Dehydrated',
  Sensitive: 'Sensitive',
};
const LEGACY_CONCERN_MAP: Record<string, ClaritySkinConcern> = {
  Dehydration: 'Dehydrated',
};

/**
 * Safely normalizes skin type and concern selections, automatically migrating
 * any legacy 'Acne-prone', 'Dehydrated', or 'Sensitive' skinType value—and any
 * legacy 'Dehydration' concern value—into deduplicated selectedConcerns without
 * crashing or losing the user's selection.
 */
export function normalizeSkinFitSelection(
  skinType: ClaritySkinType | LegacyClaritySkinType | string | null | undefined,
  selectedConcerns:
    | readonly (ClaritySkinConcern | LegacyClaritySkinConcern | string)[]
    | ClaritySkinConcern
    | LegacyClaritySkinConcern
    | string
    | null
    | undefined
): { skinType: ClaritySkinType | null; concerns: ClaritySkinConcern[] } {
  const rawList = Array.isArray(selectedConcerns)
    ? selectedConcerns
    : selectedConcerns
    ? [selectedConcerns]
    : [];

  const concerns: ClaritySkinConcern[] = [];
  const addConcern = (c: string) => {
    const mapped = c in LEGACY_CONCERN_MAP ? LEGACY_CONCERN_MAP[c] : c;
    if (VALID_CONCERN_SET.has(mapped) && !concerns.includes(mapped as ClaritySkinConcern)) {
      concerns.push(mapped as ClaritySkinConcern);
    }
  };

  let normalizedSkinType: ClaritySkinType | null = null;
  if (typeof skinType === 'string') {
    if (VALID_SKIN_TYPE_SET.has(skinType)) {
      normalizedSkinType = skinType as ClaritySkinType;
    } else if (skinType in LEGACY_SKIN_TYPE_TO_CONCERN) {
      addConcern(LEGACY_SKIN_TYPE_TO_CONCERN[skinType]);
    }
  }

  for (const item of rawList) {
    if (typeof item === 'string') {
      addConcern(item);
    }
  }

  return { skinType: normalizedSkinType, concerns };
}

/* ─── SCREEN 02: 5-PART BEGINNER INGREDIENT EXPLANATION ─────────────────────── */

export interface BeginnerIngredientBreakdown {
  displayName: string;
  inciName: string;
  verifiedConcentration: string | null;
  shortTakeaway: string;
  whatItDoes: string;
  whyUsed: string;
  potentialBenefits: string;
  limitationsOrPrecautions: string;
}

interface IngredientBeginnerEntry {
  whatItDoes: string;
  whyUsed: string;
  potentialBenefits: string;
  limitationsOrPrecautions: string;
}

const BEGINNER_INGREDIENT_DETAILS: Record<string, IngredientBeginnerEntry> = {
  // 1. Cetaphil Gentle Skin Cleanser
  'cetaphil-gentle-skin-cleanser::Glycerin': {
    whatItDoes:
      'A classic humectant that draws water into the top layer of skin during cleansing.',
    whyUsed:
      'Included near the top of this lotion wash so rinsing with tap water leaves skin feeling soft instead of tight.',
    potentialBenefits:
      'Helps reduce post-wash dryness and keeps dry or sensitive skin comfortable right after cleansing.',
    limitationsOrPrecautions:
      'Because this is a rinse-off cleanser, glycerin spends only a short time on skin; following with a moisturiser still matters.',
  },
  'cetaphil-gentle-skin-cleanser::Niacinamide': {
    whatItDoes:
      'A gentle form of Vitamin B3 known for supporting the skin barrier and everyday calm.',
    whyUsed:
      'Added to the updated Cetaphil lotion base to support skin comfort during twice-daily washing.',
    potentialBenefits:
      'Offers mild barrier-friendly conditioning that suits easily irritated skin.',
    limitationsOrPrecautions:
      'Exact percentage is not publicly disclosed, and short wash-off contact delivers gentler support than a leave-on niacinamide serum.',
  },
  'cetaphil-gentle-skin-cleanser::Panthenol': {
    whatItDoes:
      'Pro-Vitamin B5, a water-binding ingredient that softens and calms stressed skin.',
    whyUsed:
      'Paired with glycerin and niacinamide to cushion the cleansing base for reactive or dry barriers.',
    potentialBenefits:
      'Helps skin feel smoother and less reactive after cleansing, especially in dry weather or air-conditioning.',
    limitationsOrPrecautions:
      'Exact concentration is undisclosed; works best as part of a gentle wash rather than as a standalone treatment.',
  },
  'cetaphil-gentle-skin-cleanser::Sodium Cocoyl Isethionate': {
    whatItDoes:
      'A mild, non-sulfate cleansing agent that lifts everyday dirt and light surface oil.',
    whyUsed:
      'Replaces harsher foaming detergents so this lotion can cleanse gently without stripping natural lipids.',
    potentialBenefits:
      'Lower risk of dryness or squeaky tightness compared with traditional soap or strong foaming washes.',
    limitationsOrPrecautions:
      'Because its degreasing strength is intentionally low, it may not fully remove heavy waterproof sunscreen or long-wear makeup alone.',
  },

  // 2. Minimalist Niacinamide 5% Face Serum
  'minimalist-niacinamide-5-serum::Niacinamide (5%)': {
    whatItDoes:
      'Vitamin B3 at an officially disclosed 5% concentration — a well-studied middle-ground strength.',
    whyUsed:
      'Serves as the primary active in this daily serum to support barrier lipids, surface oil balance, and gradual tone clarity.',
    potentialBenefits:
      'With consistent daily use over 6–12 weeks, may help strengthen the skin barrier, soften uneven tone, and reduce excess shine.',
    limitationsOrPrecautions:
      'A small percentage of people still experience temporary flushing or small bumps with niacinamide; patch test first if your skin is reactive.',
  },
  'minimalist-niacinamide-5-serum::Hyaluronic Acid (Sodium Hyaluronate & Hydrolyzed HA)': {
    whatItDoes:
      'Two molecular weights of water-binding humectants that attract moisture to the skin surface.',
    whyUsed:
      'Added so the 5% niacinamide serum hydrates comfortably instead of feeling drying or chalky.',
    potentialBenefits:
      'Can leave dehydrated skin feeling temporarily smoother and more supple under moisturiser.',
    limitationsOrPrecautions:
      'Hydration from hyaluronic acid is temporary and works best when applied to slightly damp skin and sealed with a moisturiser.',
  },
  'minimalist-niacinamide-5-serum::Oat Kernel Extract': {
    whatItDoes:
      'A calming botanical extract naturally rich in soothing compounds called avenanthramides.',
    whyUsed:
      'Included to buffer the formula and improve everyday comfort for sensitive or beginner users.',
    potentialBenefits:
      'May help soothe mild dryness or surface redness while using a daily active serum.',
    limitationsOrPrecautions:
      'Exact concentration is not disclosed; while generally gentle, anyone with a known oat sensitivity should patch test.',
  },
  'minimalist-niacinamide-5-serum::Bifida Ferment Lysate': {
    whatItDoes:
      'A probiotic-derived ferment used in skincare as a barrier-conditioning ingredient.',
    whyUsed:
      'Supports the serum’s lightweight, skin-softening base alongside niacinamide and oat extract.',
    potentialBenefits:
      'May help skin feel calmer and better conditioned over time.',
    limitationsOrPrecautions:
      'Exact percentage is undisclosed and independent clinical data on ferments is more limited than evidence for niacinamide itself.',
  },

  // 3. Re'equil Ceramide & Hyaluronic Acid Moisturiser
  'reequil-ceramide-hyaluronic-moisturiser::Ceramides (NP, AP, EOP) & Phytosphingosine': {
    whatItDoes:
      'Skin-identical barrier lipids that help hold surface cells together like mortar between bricks.',
    whyUsed:
      'Forms the core barrier-support system of this cream for dry, depleted, or over-exfoliated skin.',
    potentialBenefits:
      'May help reduce moisture loss and restore a smoother, less flaky feel on dry skin.',
    limitationsOrPrecautions:
      'Exact ceramide percentages are not publicly disclosed; ceramides support comfort gradually and do not replace prescription care for active eczema.',
  },
  'reequil-ceramide-hyaluronic-moisturiser::Hyaluronic Acid (Dual Forms)': {
    whatItDoes:
      'Two forms of hyaluronic acid that draw and hold water at the outer skin surface.',
    whyUsed:
      'Brings water into the skin before the cream’s richer lipids and butters slow evaporation.',
    potentialBenefits:
      'Helps relieve surface tightness and leaves dry skin feeling more cushioned.',
    limitationsOrPrecautions:
      'Works best when pressed onto slightly damp skin right after cleansing; exact concentration is undisclosed.',
  },
  'reequil-ceramide-hyaluronic-moisturiser::Mango Seed Butter & Squalane': {
    whatItDoes:
      'Rich plant-derived emollients that soften rough patches and form a protective lipid layer.',
    whyUsed:
      'Provides lasting nourishment and seals in water from the cream’s humectants.',
    potentialBenefits:
      'Helps dry and dehydrated skin stay soft for hours, especially at night or in cool, dry air.',
    limitationsOrPrecautions:
      'Because this base is noticeably rich, oily or acne-prone skin types may find it heavy or pore-congesting in humid weather.',
  },
  'reequil-ceramide-hyaluronic-moisturiser::Panthenol & Allantoin': {
    whatItDoes:
      'Two gentle soothing conditioners commonly used to calm minor dryness and irritation.',
    whyUsed:
      'Included to make the barrier cream feel comforting on tight or mildly sensitised skin.',
    potentialBenefits:
      'May help ease the feeling of rough, weather-stressed, or slightly dry skin.',
    limitationsOrPrecautions:
      'Note that this cream also contains added fragrance (listed at the end of the INCI list), which may still bother very fragrance-sensitive skin.',
  },

  // 4. Re'equil Ultra Matte Dry Touch Sunscreen Gel SPF 50 PA++++
  'reequil-ultra-matte-sunscreen::Zinc Oxide & Titanium Dioxide': {
    whatItDoes:
      'Mineral UV filters that help shield skin across UVA and UVB wavelengths.',
    whyUsed:
      'Combined with modern organic filters to create broad-spectrum SPF 50 PA++++ daytime protection.',
    potentialBenefits:
      'Helps protect against sunburn, premature sun-related fine lines, and darkening of existing uneven tone.',
    limitationsOrPrecautions:
      'Exact filter percentages are not publicly disclosed; mineral filters can leave a brief light cast on deeper skin tones until blended carefully.',
  },
  'reequil-ultra-matte-sunscreen::Uvinul A Plus, Tinosorb S & Uvasorb HEB': {
    whatItDoes:
      'Modern, photostable organic UV filters covering deep UVA and UVB rays.',
    whyUsed:
      'Included to keep UVA protection steady in sunlight without breaking down quickly.',
    potentialBenefits:
      'Strong UVA protection is one of the most reliable ways to prevent sun-driven uneven tone and photoageing.',
    limitationsOrPrecautions:
      'Full labelled SPF 50 protection depends on applying an adequate amount (about two finger-lengths for face) and reapplying during prolonged outdoor sun.',
  },
  'reequil-ultra-matte-sunscreen::Octinoxate': {
    whatItDoes:
      'A classic UVB-absorbing sunscreen filter widely used in lightweight formulas.',
    whyUsed:
      'Helps boost UVB protection while keeping the gel spreadable and non-greasy.',
    potentialBenefits:
      'Supports daily burn protection in a smooth, wearable texture.',
    limitationsOrPrecautions:
      'Octinoxate can occasionally cause stinging if rubbed directly into sensitive eyes; apply carefully around the orbital bone.',
  },
  'reequil-ultra-matte-sunscreen::Silicone Elastomer Base': {
    whatItDoes:
      'A velvety, water-free silicone gel matrix that sets to a powdery matte finish.',
    whyUsed:
      'Gives this sunscreen its dry-touch, shine-controlling feel and water-resistant grip.',
    potentialBenefits:
      'Helps oily and combination skin avoid midday grease and layers smoothly under makeup.',
    limitationsOrPrecautions:
      'Needs a thorough evening cleanse (ideally a cleansing balm/oil or micellar water first) so residue does not linger; dry skin usually needs moisturiser underneath.',
  },

  // 5. Deconstruct Dark Spot Clearing Serum
  'deconstruct-clearing-serum::Niacinamide (5%)': {
    whatItDoes:
      'Vitamin B3 at an officially disclosed 5% level that supports the skin barrier and helps slow excess pigment transfer.',
    whyUsed:
      'Paired with Alpha Arbutin to target uneven tone gently through a second, complementary pathway.',
    potentialBenefits:
      'May help improve post-blemish marks, dullness, and overall barrier resilience with steady daily use.',
    limitationsOrPrecautions:
      'Visible fading of dark marks is gradual (typically 8–12+ weeks) and requires daily broad-spectrum sunscreen to maintain progress.',
  },
  'deconstruct-clearing-serum::Alpha Arbutin (2%)': {
    whatItDoes:
      'A gentle brightening active at the maximum 2% facial leave-on concentration reviewed as safe by EU cosmetic evaluators.',
    whyUsed:
      'Serves as the primary tone-evening active to help reduce excess melanin signals in dark spots.',
    potentialBenefits:
      'May gradually soften stubborn post-acne marks and mild sun-induced uneven tone.',
    limitationsOrPrecautions:
      'Will not erase deep dermal pigmentation overnight and should not be layered casually with strong acids if your skin stings easily; daily SPF is essential.',
  },
  'deconstruct-clearing-serum::Glycerin, Sodium PCA & Trehalose': {
    whatItDoes:
      'Lightweight water-binding humectants that attract hydration without oiliness.',
    whyUsed:
      'Keeps the active serum comfortable and spreadable across normal, oily, and combination skin.',
    potentialBenefits:
      'Helps prevent dryness while using targeted brightening actives.',
    limitationsOrPrecautions:
      'Lightweight hydration alone is rarely enough for dry skin — always layer a moisturiser on top.',
  },
  'deconstruct-clearing-serum::Dictyopteris Membranacea Extract': {
    whatItDoes:
      'A marine brown-algae botanical extract used as a supporting skin-conditioning agent.',
    whyUsed:
      'Included by the brand alongside Alpha Arbutin and Niacinamide for tone-evening support.',
    potentialBenefits:
      'May offer mild antioxidant and soothing conditioning alongside the two main actives.',
    limitationsOrPrecautions:
      'Independent human clinical evidence is far smaller than for 2% Alpha Arbutin or 5% Niacinamide, and exact concentration is undisclosed.',
  },
};

export function getBeginnerIngredientBreakdown(
  product: Product,
  ingredient: KeyIngredientExplanation
): BeginnerIngredientBreakdown {
  const verifiedConcentration = extractVerifiedPercentage(ingredient.name);
  const displayName = formatIngredientTitle(ingredient.name, verifiedConcentration);
  const shortTakeaway = getIngredientShortTakeaway(product, ingredient);
  const key = `${product.id}::${ingredient.name}`;
  const detail = BEGINNER_INGREDIENT_DETAILS[key];

  if (detail) {
    return {
      displayName,
      inciName: ingredient.inciName ?? 'See full INCI list',
      verifiedConcentration,
      shortTakeaway,
      ...detail,
    };
  }

  return {
    displayName,
    inciName: ingredient.inciName ?? 'See full INCI list',
    verifiedConcentration,
    shortTakeaway,
    whatItDoes: ingredient.plainExplanation,
    whyUsed: `Used in ${product.brand} ${product.name} as a ${ingredient.role.toLowerCase()}.`,
    potentialBenefits: product.purpose.evidencePerspective,
    limitationsOrPrecautions: ingredient.evidenceNote,
  };
}

/* ─── SCREEN 03 & 04: TRANSPARENT RULE-BASED SKIN FIT ENGINE ────────────────── */

export type SuitabilityVerdict =
  | 'Likely well-suited'
  | 'May suit with care'
  | 'May not be the best fit'
  | 'Evidence limited';

export interface RelevantIngredientMatch {
  ingredientName: string;
  verifiedConcentration: string | null;
  relevanceReason: string;
}

export type ConcernAlignmentStatus =
  | 'Direct ingredient support'
  | 'Indirect or supportive only'
  | 'Insufficient evidence';

export interface ConcernAssessment {
  concern: ClaritySkinConcern;
  directMatch: boolean;
  status: ConcernAlignmentStatus;
  explanation: string;
  relevantIngredients: RelevantIngredientMatch[];
  evidenceLimitation: string;
}

export interface SkinFitEvaluation {
  skinType: ClaritySkinType | null;
  concerns: ClaritySkinConcern[];
  /** Backward-compatible first selected concern (null when none selected) */
  concern: ClaritySkinConcern | null;
  verdict: SuitabilityVerdict;
  potentialSuitability: string;
  concernAssessments: ConcernAssessment[];
  ingredientRelevance: RelevantIngredientMatch[];
  concernAlignmentNote: string;
  thingsToConsider: string[];
  evidenceLimitations: string[];
  balancedSummary: string;
  ruleTransparencyNote: string;
}

interface ConcernIngredientRule {
  ingredientName: string;
  relevanceReason: string;
}

/**
 * Transparent, predefined mapping linking each curated product's verified
 * ingredients to the 5 beginner skincare concerns. Only verified ingredients
 * actually present in each formula are referenced, and indirect or absent links
 * are stated honestly.
 */
const PRODUCT_CONCERN_RULES: Record<
  CuratedProductId,
  Partial<
    Record<
      ClaritySkinConcern,
      {
        directMatch: boolean;
        alignmentNote: string;
        ingredients: ConcernIngredientRule[];
      }
    >
  >
> = {
  'cetaphil-gentle-skin-cleanser': {
    Dehydrated: {
      directMatch: true,
      alignmentNote:
        'As a non-foaming wash, it helps avoid worsening dehydration during cleansing, though a leave-on moisturiser still does the main hydrating work.',
      ingredients: [
        {
          ingredientName: 'Glycerin',
          relevanceReason:
            'Draws water to the outer skin layer during cleansing to help reduce post-wash tightness.',
        },
        {
          ingredientName: 'Panthenol',
          relevanceReason:
            'Pro-Vitamin B5 binds light moisture and softens dry, dehydrated skin while you rinse.',
        },
      ],
    },
    'Skin barrier support': {
      directMatch: true,
      alignmentNote:
        'Well aligned with barrier support because it cleanses gently without harsh sulfates or added fragrance.',
      ingredients: [
        {
          ingredientName: 'Sodium Cocoyl Isethionate',
          relevanceReason:
            'Mild surfactant that cleanses everyday residue while leaving natural surface lipids more intact.',
        },
        {
          ingredientName: 'Niacinamide',
          relevanceReason:
            'Supports everyday barrier comfort in the lotion base, though contact time is brief in a cleanser.',
        },
        {
          ingredientName: 'Panthenol',
          relevanceReason:
            'Helps calm dry or easily irritated barriers during daily washing.',
        },
      ],
    },
    Breakouts: {
      directMatch: false,
      alignmentNote:
        'This cleanser does not contain acne-fighting actives (like salicylic acid or benzoyl peroxide) and has low oil-cutting power. Suitability for clearing breakouts cannot be assumed from this formula alone, though it can serve as a gentle wash alongside prescribed acne treatments.',
      ingredients: [
        {
          ingredientName: 'Niacinamide',
          relevanceReason:
            'Generally gentle on reactive skin, though short wash-off contact is not a targeted breakout treatment.',
        },
      ],
    },
    'Uneven skin tone': {
      directMatch: false,
      alignmentNote:
        'A rinse-off cleanser stays on skin too briefly to meaningfully fade uneven tone. While niacinamide is present, evidence is insufficient to expect tone-brightening results from a wash alone.',
      ingredients: [
        {
          ingredientName: 'Niacinamide',
          relevanceReason:
            'Included for gentle barrier conditioning rather than targeted dark-spot fading in a wash-off format.',
        },
      ],
    },
    'Fine lines': {
      directMatch: false,
      alignmentNote:
        'This cleanser does not target fine lines directly. Keeping skin hydrated and unstripped helps surface comfort, but there is no anti-ageing active in this formula.',
      ingredients: [
        {
          ingredientName: 'Glycerin',
          relevanceReason:
            'Helps avoid post-wash dryness that can make fine dehydration lines look more noticeable.',
        },
      ],
    },
  },

  'minimalist-niacinamide-5-serum': {
    'Skin barrier support': {
      directMatch: true,
      alignmentNote:
        'Strongly aligned with skin barrier support: 5% niacinamide sits in the well-studied range for supporting barrier lipids without added fragrance.',
      ingredients: [
        {
          ingredientName: 'Niacinamide (5%)',
          relevanceReason:
            'Published dermatology studies show 2–5% niacinamide can help support ceramide synthesis and reduce transepidermal water loss.',
        },
        {
          ingredientName: 'Oat Kernel Extract',
          relevanceReason:
            'Adds gentle soothing support for easily unsettled barriers.',
        },
        {
          ingredientName: 'Bifida Ferment Lysate',
          relevanceReason:
            'Used as a skin-conditioning ferment alongside niacinamide, though independent evidence is more limited.',
        },
      ],
    },
    Dehydrated: {
      directMatch: true,
      alignmentNote:
        'Well aligned for layering hydration under a moisturiser thanks to dual-weight hyaluronic acid and barrier-supporting niacinamide.',
      ingredients: [
        {
          ingredientName: 'Hyaluronic Acid (Sodium Hyaluronate & Hydrolyzed HA)',
          relevanceReason:
            'Binds water at the skin surface for a plumper, less tight feel when applied to damp skin and sealed with moisturiser.',
        },
        {
          ingredientName: 'Niacinamide (5%)',
          relevanceReason:
            'Helps strengthen the barrier over time so skin holds onto water more effectively.',
        },
      ],
    },
    'Uneven skin tone': {
      directMatch: true,
      alignmentNote:
        'May gradually help soften mild uneven tone and post-blemish marks over 8–12 weeks, especially when paired with daily sunscreen.',
      ingredients: [
        {
          ingredientName: 'Niacinamide (5%)',
          relevanceReason:
            'Clinical studies indicate 4–5% niacinamide can help slow pigment transfer to surface cells for more even-looking tone.',
        },
      ],
    },
    Breakouts: {
      directMatch: true,
      alignmentNote:
        'May support breakout-prone skin by helping balance excess surface oil and calm redness, though it is not a direct pore-exfoliating acne treatment.',
      ingredients: [
        {
          ingredientName: 'Niacinamide (5%)',
          relevanceReason:
            'Can help regulate surface sebum appearance and support barrier calm without heavy oils.',
        },
        {
          ingredientName: 'Oat Kernel Extract',
          relevanceReason:
            'Offers gentle soothing comfort for blemish-stressed skin.',
        },
      ],
    },
    'Fine lines': {
      directMatch: false,
      alignmentNote:
        'Evidence is supportive for surface smoothness and barrier hydration rather than dramatic wrinkle reduction. It may modestly soften fine dehydration lines, but it is not a retinoid or sunscreen.',
      ingredients: [
        {
          ingredientName: 'Niacinamide (5%)',
          relevanceReason:
            'Some studies note modest improvements in surface texture and elasticity with sustained 5% use.',
        },
        {
          ingredientName: 'Hyaluronic Acid (Sodium Hyaluronate & Hydrolyzed HA)',
          relevanceReason:
            'Temporarily plumps dry surface lines by drawing moisture into the outer layer.',
        },
      ],
    },
  },

  'reequil-ceramide-hyaluronic-moisturiser': {
    'Skin barrier support': {
      directMatch: true,
      alignmentNote:
        'Directly formulated for barrier support, combining skin-identical ceramides with soothing conditioners and rich emollients.',
      ingredients: [
        {
          ingredientName: 'Ceramides (NP, AP, EOP) & Phytosphingosine',
          relevanceReason:
            'Help replenish lipids between surface skin cells to support a dry or weakened barrier.',
        },
        {
          ingredientName: 'Panthenol & Allantoin',
          relevanceReason:
            'Calm dryness and discomfort on rough, weather-stressed skin.',
        },
      ],
    },
    Dehydrated: {
      directMatch: true,
      alignmentNote:
        'Well suited for locking in moisture on dehydrated skin, pairing water-binding hyaluronic acid with occlusive plant butters.',
      ingredients: [
        {
          ingredientName: 'Hyaluronic Acid (Dual Forms)',
          relevanceReason:
            'Draws water into the outer layer of dehydrated skin.',
        },
        {
          ingredientName: 'Mango Seed Butter & Squalane',
          relevanceReason:
            'Form a rich emollient seal that slows water evaporation overnight or in dry indoor air.',
        },
      ],
    },
    'Fine lines': {
      directMatch: false,
      alignmentNote:
        'Does not contain targeted anti-ageing actives like retinoids or peptides. Rich hydration can temporarily make dry fine lines look softer, but long-term line reduction cannot be claimed from this moisturiser alone.',
      ingredients: [
        {
          ingredientName: 'Hyaluronic Acid (Dual Forms)',
          relevanceReason:
            'Surface hydration can temporarily smooth the look of dryness-related lines.',
        },
        {
          ingredientName: 'Mango Seed Butter & Squalane',
          relevanceReason:
            'Softens dry skin texture for a suppler surface feel.',
        },
      ],
    },
    Breakouts: {
      directMatch: false,
      alignmentNote:
        'Not formulated for breakouts. Its rich mango seed butter and emollient base may feel heavy or pore-congesting on acne-prone skin.',
      ingredients: [
        {
          ingredientName: 'Ceramides (NP, AP, EOP) & Phytosphingosine',
          relevanceReason:
            'Support barrier repair if acne treatments have left skin flaking, though lighter oil-free lotions are usually preferred for breakout-prone skin.',
        },
      ],
    },
    'Uneven skin tone': {
      directMatch: false,
      alignmentNote:
        'Does not contain dedicated pigment-targeting actives. Evidence is insufficient to expect uneven tone improvement from this moisturiser.',
      ingredients: [],
    },
  },

  'reequil-ultra-matte-sunscreen': {
    'Uneven skin tone': {
      directMatch: true,
      alignmentNote:
        'Daily broad-spectrum UVA/UVB protection is essential for preventing existing dark marks and uneven tone from darkening further, though sunscreen prevents new UV pigment rather than erasing old spots alone.',
      ingredients: [
        {
          ingredientName: 'Uvinul A Plus, Tinosorb S & Uvasorb HEB',
          relevanceReason:
            'Photostable UVA filters help block the deeper rays that drive tanning and persistent dark spots.',
        },
        {
          ingredientName: 'Zinc Oxide & Titanium Dioxide',
          relevanceReason:
            'Provide additional broad-spectrum mineral UV defence across daily sunlight exposure.',
        },
      ],
    },
    'Fine lines': {
      directMatch: true,
      alignmentNote:
        'Consistent daily broad-spectrum sunscreen is the strongest evidence-backed preventive step against premature sun-induced fine lines (photoageing).',
      ingredients: [
        {
          ingredientName: 'Uvinul A Plus, Tinosorb S & Uvasorb HEB',
          relevanceReason:
            'Shield against long-wave UVA rays linked to gradual collagen breakdown over time.',
        },
        {
          ingredientName: 'Zinc Oxide & Titanium Dioxide',
          relevanceReason:
            'Reinforce reliable daytime UV shielding when applied generously.',
        },
      ],
    },
    Breakouts: {
      directMatch: true,
      alignmentNote:
        'Designed with a non-greasy silicone dry-touch finish that many oily and breakout-prone users prefer over heavy creams, though it does not treat active acne and requires thorough evening removal.',
      ingredients: [
        {
          ingredientName: 'Silicone Elastomer Base',
          relevanceReason:
            'Delivers a matte, non-oily finish that helps reduce daytime shine without heavy plant oils.',
        },
      ],
    },
    'Skin barrier support': {
      directMatch: false,
      alignmentNote:
        'Protects the barrier from daily UV stress, though its dry-touch silicone base does not actively moisturise or replenish barrier lipids—layer a moisturiser underneath if your barrier feels dry.',
      ingredients: [
        {
          ingredientName: 'Zinc Oxide & Titanium Dioxide',
          relevanceReason:
            'Help shield fragile or recovering skin from UV irritation during the day.',
        },
      ],
    },
    Dehydrated: {
      directMatch: false,
      alignmentNote:
        'This water-free matte silicone gel is not designed to hydrate dehydrated skin. Pair it over a hydrating serum or moisturiser so it does not cling to dry patches.',
      ingredients: [],
    },
  },

  'deconstruct-clearing-serum': {
    'Uneven skin tone': {
      directMatch: true,
      alignmentNote:
        'Directly formulated for uneven skin tone and post-blemish marks, combining two officially disclosed brightening actives (2% Alpha Arbutin + 5% Niacinamide).',
      ingredients: [
        {
          ingredientName: 'Alpha Arbutin (2%)',
          relevanceReason:
            'Helps slow excess melanin production at a well-established 2% leave-on concentration.',
        },
        {
          ingredientName: 'Niacinamide (5%)',
          relevanceReason:
            'Complements Alpha Arbutin by helping reduce pigment transfer while supporting the skin barrier.',
        },
        {
          ingredientName: 'Dictyopteris Membranacea Extract',
          relevanceReason:
            'Included as a secondary marine extract for tone support, though human clinical evidence is much smaller than for Alpha Arbutin or Niacinamide.',
        },
      ],
    },
    'Skin barrier support': {
      directMatch: true,
      alignmentNote:
        '5% niacinamide and lightweight humectants provide moderate barrier support, though standard batches list added fragrance which very sensitive barriers may prefer to avoid.',
      ingredients: [
        {
          ingredientName: 'Niacinamide (5%)',
          relevanceReason:
            'Supports everyday barrier resilience alongside tone-evening care.',
        },
        {
          ingredientName: 'Glycerin, Sodium PCA & Trehalose',
          relevanceReason:
            'Lightweight humectants that help keep the outer layer comfortable under moisturiser.',
        },
      ],
    },
    Dehydrated: {
      directMatch: true,
      alignmentNote:
        'Contains lightweight water-binders for daily layering, though dehydrated skin should still seal it under a dedicated moisturiser.',
      ingredients: [
        {
          ingredientName: 'Glycerin, Sodium PCA & Trehalose',
          relevanceReason:
            'Attract surface water without heaviness so the brightening serum layers smoothly.',
        },
      ],
    },
    Breakouts: {
      directMatch: false,
      alignmentNote:
        'Targeted at lingering post-acne dark marks rather than active pimples or clogged pores. Suitability for clearing active breakouts cannot be assumed from this serum.',
      ingredients: [
        {
          ingredientName: 'Niacinamide (5%)',
          relevanceReason:
            'May gently support oil balance and post-blemish marks once active breakouts calm down.',
        },
      ],
    },
    'Fine lines': {
      directMatch: false,
      alignmentNote:
        'Not designed as a dedicated fine-lines treatment. Evidence is insufficient to expect noticeable wrinkle reduction from this brightening serum.',
      ingredients: [
        {
          ingredientName: 'Niacinamide (5%)',
          relevanceReason:
            'Supports general skin smoothness, though retinoids and daily sunscreen carry stronger evidence for fine lines.',
        },
      ],
    },
  },
};

interface DerivedConcernRule {
  directMatch: boolean;
  alignmentNote: string;
  ingredients: ConcernIngredientRule[];
}

const CONCERN_INGREDIENT_PATTERNS: Record<ClaritySkinConcern, RegExp[]> = {
  'Acne-prone': [
    /salicylic|capryloyl salicylic|lha/i,
    /zinc pca/i,
    /niacinamide/i,
    /retinol/i,
    /glycolic|lactic/i,
    /silicone elastomer/i,
    /sodium cocoyl isethionate|coco-glucoside|sodium cocoamphoacetate|cocamidopropyl betaine/i,
  ],
  Dehydrated: [
    /glycerin/i,
    /hyaluron/i,
    /panthenol|vitamin b5/i,
    /urea|sodium lactate/i,
    /sodium pca|aquaxyl|xylitol|mannitol|rhamnose|betaine|trehalose|propanediol|polyglutamic/i,
    /red algae|laminaria|ectoin/i,
  ],
  Sensitive: [
    /panthenol|vitamin b5/i,
    /oat/i,
    /allantoin|bisabolol/i,
    /ceramide|cholesterol|phytosphingosine/i,
    /glycerin/i,
    /niacinamide/i,
    /squalane|ectoin/i,
    /sodium cocoyl isethionate|coco-glucoside|sodium cocoamphoacetate|cocamidopropyl betaine/i,
    /zinc oxide|titanium dioxide/i,
  ],
  'Uneven skin tone': [
    /alpha arbutin/i,
    /ascorb|vitamin c/i,
    /ferulic/i,
    /niacinamide/i,
    /retinol/i,
    /glycolic|lactic/i,
    /zinc oxide|titanium dioxide|uvinul|tinosorb|uvasorb|avobenzone|octocrylene|ethylhexyl triazone|octinoxate|benzophenone|uv filter|hybrid organic/i,
  ],
  Breakouts: [
    /salicylic|capryloyl salicylic|lha/i,
    /zinc pca/i,
    /niacinamide/i,
    /retinol/i,
    /glycolic|lactic/i,
    /silicone elastomer/i,
  ],
  'Skin barrier support': [
    /ceramide|cholesterol|phytosphingosine/i,
    /panthenol|vitamin b5/i,
    /niacinamide/i,
    /oat/i,
    /allantoin|bisabolol/i,
    /squalane|mineral oil|petrolatum|dimethicone|almond|sunflower|borage|phospholipids|ectoin|kokum|glyceryl oleate|bifida/i,
    /sodium cocoyl isethionate|coco-glucoside|sodium cocoamphoacetate|cocamidopropyl betaine/i,
  ],
  'Fine lines': [
    /retinol/i,
    /zinc oxide|titanium dioxide|uvinul|tinosorb|uvasorb|avobenzone|octocrylene|ethylhexyl triazone|octinoxate|benzophenone|uv filter|hybrid organic/i,
    /ascorb|vitamin c|ferulic/i,
    /palmitoyl glycine/i,
  ],
};

function deriveProductConcernRule(
  product: Product,
  concern: ClaritySkinConcern
): DerivedConcernRule {
  const curatedId = product.id as CuratedProductId;
  const predefined = PRODUCT_CONCERN_RULES[curatedId]?.[concern];
  if (predefined) return predefined;

  const isCleanser = product.category === 'Cleansers';
  const isSunscreen = product.category === 'Sunscreens';
  const patterns = CONCERN_INGREDIENT_PATTERNS[concern];

  const matchedIngredients = product.keyIngredients.filter((ing) => {
    const text = `${ing.name} ${ing.inciName ?? ''} ${ing.role}`;
    return patterns.some((re) => re.test(text));
  });

  const buildReason = (ing: KeyIngredientExplanation, contextSuffix?: string) => {
    const base = `${ing.role} — ${getIngredientShortTakeaway(product, ing)}.`;
    return contextSuffix ? `${base} ${contextSuffix}` : base;
  };

  if (concern === 'Sensitive') {
    const hasFragrance = !product.fragranceFree;
    const isListedSensitive = product.suitableSkinTypes.includes('Sensitive skin');
    const sensitiveNote = product.skinProfileGuide['Sensitive skin'];
    const hasStrongActive = product.keyIngredients.some((ing) =>
      /salicylic|retinol|glycolic|lactic|ascorbic acid/i.test(
        `${ing.name} ${ing.inciName ?? ''}`
      )
    );

    if (hasFragrance) {
      return {
        directMatch: false,
        alignmentNote:
          sensitiveNote ??
          `Contains added fragrance in the verified INCI list, which can trigger stinging or redness on sensitive skin. ${
            isListedSensitive
              ? 'Even where some users tolerate the base, patch test carefully before full-face use.'
              : 'A strictly fragrance-free formula is generally a safer starting point for sensitive skin.'
          }`,
        ingredients: matchedIngredients.slice(0, 2).map((ing) => ({
          ingredientName: ing.name,
          relevanceReason: buildReason(
            ing,
            'Supportive conditioning ingredient, though added fragrance still calls for caution on sensitive skin.'
          ),
        })),
      };
    }

    if (hasStrongActive) {
      return {
        directMatch: false,
        alignmentNote:
          sensitiveNote ??
          'Although fragrance-free, this formula centres on an active exfoliant, retinoid, or Vitamin C derivative that can irritate sensitive skin. Patch test first and introduce slowly if used.',
        ingredients: matchedIngredients.slice(0, 2).map((ing) => ({
          ingredientName: ing.name,
          relevanceReason: buildReason(
            ing,
            'Helps buffer surface comfort, though active treatments still carry irritation risk on sensitive skin.'
          ),
        })),
      };
    }

    if (isListedSensitive && matchedIngredients.length > 0) {
      return {
        directMatch: true,
        alignmentNote:
          sensitiveNote ??
          'Fragrance-free formulation aligned with sensitive skin routines using gentle, barrier-considerate ingredients. Individual tolerance still varies, so a 24–72 hour patch test is recommended.',
        ingredients: matchedIngredients.slice(0, 3).map((ing) => ({
          ingredientName: ing.name,
          relevanceReason: buildReason(ing),
        })),
      };
    }

    if (matchedIngredients.length > 0) {
      return {
        directMatch: false,
        alignmentNote:
          sensitiveNote ??
          'Fragrance-free with gentle supporting ingredients, though verified disclosures do not specifically prioritise sensitive skin—patch test for 24–72 hours before regular use.',
        ingredients: matchedIngredients.slice(0, 2).map((ing) => ({
          ingredientName: ing.name,
          relevanceReason: buildReason(
            ing,
            'Supportive conditioning role; confirm individual tolerance with a patch test.'
          ),
        })),
      };
    }

    return {
      directMatch: false,
      alignmentNote:
        sensitiveNote ??
        'Insufficient product-specific information to assess sensitive-skin tolerance. Review potential irritants and patch test before regular use.',
      ingredients: [],
    };
  }

  if (concern === 'Acne-prone') {
    const isListedAcneProne = product.suitableSkinTypes.includes('Acne-prone skin');
    const acneNote = product.skinProfileGuide['Acne-prone skin'];
    const directBlemishActives = matchedIngredients.filter((ing) =>
      /salicylic|lha|zinc pca|retinol/i.test(`${ing.name} ${ing.inciName ?? ''}`)
    );

    if (directBlemishActives.length > 0) {
      return {
        directMatch: true,
        alignmentNote:
          acneNote ??
          'Contains verified pore-clearing, oil-balancing, or turnover-supporting active(s) aligned with acne-prone skin. Introduce gradually and avoid layering multiple strong actives together.',
        ingredients: matchedIngredients.map((ing) => ({
          ingredientName: ing.name,
          relevanceReason: buildReason(ing),
        })),
      };
    }

    if (isListedAcneProne && matchedIngredients.length > 0) {
      return {
        directMatch: true,
        alignmentNote:
          acneNote ??
          'Aligned with acne-prone skin routines as a lighter, non-heavy step, though it does not contain a dedicated pore-exfoliating acne treatment.',
        ingredients: matchedIngredients.slice(0, 3).map((ing) => ({
          ingredientName: ing.name,
          relevanceReason: buildReason(
            ing,
            'Fits acne-prone routines without heavy oils rather than acting as a standalone acne treatment.'
          ),
        })),
      };
    }

    if (isListedAcneProne) {
      return {
        directMatch: false,
        alignmentNote:
          acneNote ??
          'Listed as compatible with acne-prone routines based on base texture, though it does not highlight targeted pore-clearing actives.',
        ingredients: product.keyIngredients.slice(0, 2).map((ing) => ({
          ingredientName: ing.name,
          relevanceReason: buildReason(
            ing,
            'Supports general routine compatibility rather than clearing active breakouts.'
          ),
        })),
      };
    }

    return {
      directMatch: false,
      alignmentNote:
        acneNote ??
        `${product.brand} ${product.name} is not primarily positioned for acne-prone skin${
          product.suitability.mayNotSuit[0] ? `. ${product.suitability.mayNotSuit[0]}` : '.'
        }`,
      ingredients: [],
    };
  }

  if (concern === 'Dehydrated') {
    const dehydratedNote = product.skinProfileGuide['Dehydrated skin'];
    if (matchedIngredients.length === 0) {
      return {
        directMatch: false,
        alignmentNote:
          dehydratedNote ??
          'Insufficient product-specific information to assess. This formula does not highlight dedicated water-binding humectants for dehydrated skin.',
        ingredients: [],
      };
    }
    if (isCleanser) {
      return {
        directMatch: true,
        alignmentNote:
          dehydratedNote ??
          'Contains humectants that help reduce post-wash tightness on dehydrated skin, though a rinse-off cleanser stays on skin briefly and still needs a leave-on moisturiser afterward.',
        ingredients: matchedIngredients.map((ing) => ({
          ingredientName: ing.name,
          relevanceReason: buildReason(
            ing,
            'Rinse-off contact supports comfort during washing rather than lasting hydration alone.'
          ),
        })),
      };
    }
    return {
      directMatch: true,
      alignmentNote:
        dehydratedNote ??
        'Contains verified water-binding humectants relevant to dehydrated skin. Apply onto slightly damp skin and seal with an appropriate moisturiser if using a lightweight serum.',
      ingredients: matchedIngredients.map((ing) => ({
        ingredientName: ing.name,
        relevanceReason: buildReason(ing),
      })),
    };
  }

  if (concern === 'Uneven skin tone') {
    if (isCleanser) {
      return {
        directMatch: false,
        alignmentNote:
          'Insufficient product-specific information to assess. Rinse-off cleansers remain on skin too briefly to meaningfully address uneven skin tone on their own.',
        ingredients: [],
      };
    }
    if (isSunscreen && matchedIngredients.length > 0) {
      return {
        directMatch: true,
        alignmentNote:
          'Daily broad-spectrum UV protection helps prevent existing uneven tone and dark spots from darkening further, though sunscreen prevents UV-driven pigmentation rather than fading existing marks alone.',
        ingredients: matchedIngredients.map((ing) => ({
          ingredientName: ing.name,
          relevanceReason: buildReason(ing),
        })),
      };
    }
    const activeToneIngredients = matchedIngredients.filter(
      (ing) => !/zinc oxide|titanium dioxide/i.test(ing.name)
    );
    if (activeToneIngredients.length === 0) {
      return {
        directMatch: false,
        alignmentNote:
          'Insufficient product-specific information to assess. This formulation does not highlight targeted pigment-evening actives.',
        ingredients: [],
      };
    }
    const hasDedicatedBrightener = activeToneIngredients.some((ing) =>
      /alpha arbutin|ascorb|vitamin c|ferulic|niacinamide|retinol|glycolic|lactic/i.test(ing.name)
    );
    return {
      directMatch: hasDedicatedBrightener,
      alignmentNote: hasDedicatedBrightener
        ? 'Contains disclosed ingredient(s) studied for gradually supporting more even-looking tone over consistent use (typically 8–12+ weeks) alongside daily broad-spectrum sunscreen.'
        : 'Insufficient product-specific information to assess direct tone-evening outcomes from this formula.',
      ingredients: activeToneIngredients.map((ing) => ({
        ingredientName: ing.name,
        relevanceReason: buildReason(ing),
      })),
    };
  }

  if (concern === 'Breakouts') {
    const directBlemishActives = matchedIngredients.filter((ing) =>
      /salicylic|lha|zinc pca|retinol/i.test(`${ing.name} ${ing.inciName ?? ''}`)
    );
    if (directBlemishActives.length > 0) {
      return {
        directMatch: true,
        alignmentNote:
          'Contains verified pore-clearing, oil-balancing, or turnover-supporting active(s) relevant to breakout-prone skin. Introduce gradually and avoid stacking multiple strong actives at once.',
        ingredients: matchedIngredients.map((ing) => ({
          ingredientName: ing.name,
          relevanceReason: buildReason(ing),
        })),
      };
    }
    if (
      matchedIngredients.length > 0 &&
      product.suitableSkinTypes.includes('Acne-prone skin')
    ) {
      return {
        directMatch: false,
        alignmentNote:
          'Not a direct acne treatment, though its lightweight base or supporting ingredients are generally aligned with acne-prone routines.',
        ingredients: matchedIngredients.map((ing) => ({
          ingredientName: ing.name,
          relevanceReason: buildReason(
            ing,
            'Supportive for breakout-prone routines rather than a standalone blemish treatment.'
          ),
        })),
      };
    }
    return {
      directMatch: false,
      alignmentNote:
        'Insufficient product-specific information to assess. This formula does not contain targeted breakout-clearing actives such as salicylic acid or zinc PCA.',
      ingredients: [],
    };
  }

  if (concern === 'Skin barrier support') {
    const hasActiveExfoliantOrRetinoid = product.keyIngredients.some((ing) =>
      /salicylic|retinol|glycolic|lactic|ascorbic acid/i.test(
        `${ing.name} ${ing.inciName ?? ''}`
      )
    );
    if (hasActiveExfoliantOrRetinoid) {
      return {
        directMatch: false,
        alignmentNote:
          'This formula centres on an active exfoliant, retinoid, or Vitamin C derivative rather than barrier repair. Even with buffering ingredients, active treatments can irritate a compromised barrier.',
        ingredients: matchedIngredients.map((ing) => ({
          ingredientName: ing.name,
          relevanceReason: buildReason(
            ing,
            'Included to buffer comfort, though this formula is not a primary barrier-repair product.'
          ),
        })),
      };
    }
    if (matchedIngredients.length === 0) {
      return {
        directMatch: false,
        alignmentNote:
          'Insufficient product-specific information to assess. This formula does not highlight primary barrier-replenishing lipids or soothing conditioners.',
        ingredients: [],
      };
    }
    return {
      directMatch: true,
      alignmentNote:
        'Contains verified barrier-supportive lipids, soothing conditioners, or mild cleansing agents aligned with maintaining everyday barrier comfort.',
      ingredients: matchedIngredients.map((ing) => ({
        ingredientName: ing.name,
        relevanceReason: buildReason(ing),
      })),
    };
  }

  // Fine lines
  if (isCleanser) {
    return {
      directMatch: false,
      alignmentNote:
        'Insufficient product-specific information to assess. Rinse-off cleansers do not remain on skin long enough to target fine lines.',
      ingredients: [],
    };
  }
  if (isSunscreen && matchedIngredients.length > 0) {
    return {
      directMatch: true,
      alignmentNote:
        'Consistent broad-spectrum UVA/UVB sunscreen is the most strongly evidenced preventive step against premature sun-induced fine lines (photoageing), though it prevents UV damage rather than reversing deeper lines.',
      ingredients: matchedIngredients.map((ing) => ({
        ingredientName: ing.name,
        relevanceReason: buildReason(ing),
      })),
    };
  }
  if (matchedIngredients.length > 0) {
    const hasRetinol = matchedIngredients.some((ing) => /retinol/i.test(ing.name));
    return {
      directMatch: hasRetinol,
      alignmentNote: hasRetinol
        ? 'Contains low-strength encapsulated retinol studied for gradual fine-line and texture support over 8–16+ weeks of consistent evening use alongside daily sunscreen.'
        : 'Contains antioxidant support that complements daily sun protection, though independent evidence for directly reducing established fine lines is more modest than retinoids or sunscreen.',
      ingredients: matchedIngredients.map((ing) => ({
        ingredientName: ing.name,
        relevanceReason: buildReason(ing),
      })),
    };
  }
  return {
    directMatch: false,
    alignmentNote:
      'Insufficient product-specific information to assess. This formulation does not contain dedicated fine-line actives such as retinoids or broad-spectrum UV filters.',
    ingredients: [],
  };
}

function formatConcernList(concerns: ClaritySkinConcern[]): string {
  const lowered = concerns.map((c) => c.toLowerCase());
  if (lowered.length === 0) return '';
  if (lowered.length === 1) return lowered[0];
  if (lowered.length === 2) return `${lowered[0]} and ${lowered[1]}`;
  return `${lowered.slice(0, -1).join(', ')}, and ${lowered[lowered.length - 1]}`;
}

export function evaluateSkinFit(
  product: Product,
  rawSkinType: ClaritySkinType | LegacyClaritySkinType | null,
  selectedConcerns:
    | readonly (ClaritySkinConcern | LegacyClaritySkinConcern)[]
    | ClaritySkinConcern
    | LegacyClaritySkinConcern
    | null
): SkinFitEvaluation {
  const { skinType, concerns } = normalizeSkinFitSelection(rawSkinType, selectedConcerns);
  const primaryConcern: ClaritySkinConcern | null = concerns[0] ?? null;

  const mappedProfile = skinType ? SKIN_TYPE_TO_PRODUCT_PROFILE[skinType] : null;
  const isListedSuitable = mappedProfile
    ? product.suitableSkinTypes.includes(mappedProfile)
    : false;
  const profileGuideNote = mappedProfile ? product.skinProfileGuide[mappedProfile] : undefined;
  const hasFragrance = !product.fragranceFree;

  const hasSensitiveConcern = concerns.includes('Sensitive');
  const isSensitiveListed = product.suitableSkinTypes.includes('Sensitive skin');
  const sensitiveProfileNote = product.skinProfileGuide['Sensitive skin'];

  const hasAcneProneConcern = concerns.includes('Acne-prone');
  const isAcneProneListed = product.suitableSkinTypes.includes('Acne-prone skin');
  const acneProneProfileNote = product.skinProfileGuide['Acne-prone skin'];

  // Evaluate EVERY selected concern separately using product-specific disclosures
  const concernAssessments: ConcernAssessment[] = concerns.map((c) => {
    const rule = deriveProductConcernRule(product, c);
    const relevantIngredients: RelevantIngredientMatch[] = rule.ingredients.map((ingRule) => {
      const matched = product.keyIngredients.find((k) => k.name === ingRule.ingredientName);
      const pct = matched ? extractVerifiedPercentage(matched.name) : null;
      const cleanName = matched
        ? formatIngredientTitle(matched.name, pct)
        : ingRule.ingredientName;
      return {
        ingredientName: cleanName,
        verifiedConcentration: pct,
        relevanceReason: ingRule.relevanceReason,
      };
    });

    const status: ConcernAlignmentStatus =
      rule.directMatch && relevantIngredients.length > 0
        ? 'Direct ingredient support'
        : relevantIngredients.length > 0
        ? 'Indirect or supportive only'
        : 'Insufficient evidence';

    let evidenceLimitation: string;
    if (c === 'Sensitive') {
      evidenceLimitation = hasFragrance
        ? 'Contains added fragrance in the verified INCI list; sensitive skin tolerance cannot be assumed and a 24–72 hour patch test is strongly advised.'
        : 'Individual sensitivity varies even with fragrance-free formulas; always patch test for 24–72 hours before full-face use.';
    } else if (c === 'Acne-prone' && !isAcneProneListed) {
      evidenceLimitation =
        'Verified product disclosures do not prioritise acne-prone skin for this formula; texture heaviness or lack of pore-clearing actives may limit suitability.';
    } else if (status === 'Insufficient evidence') {
      evidenceLimitation =
        'Insufficient product-specific information to assess. No highlighted ingredient in this formula directly targets this concern.';
    } else if (status === 'Indirect or supportive only') {
      evidenceLimitation =
        'Supportive role only—disclosed ingredients are not primary treatments for this concern on their own, and product-specific clinical proof for this outcome is limited.';
    } else if (product.category === 'Cleansers') {
      evidenceLimitation =
        'Short rinse-off contact limits active effect compared with leave-on steps; ingredient presence does not guarantee individual results.';
    } else if (
      (c === 'Uneven skin tone' || c === 'Fine lines') &&
      product.category !== 'Sunscreens'
    ) {
      evidenceLimitation =
        'Ingredient association does not guarantee visible results—consistent use over 8–12+ weeks alongside daily broad-spectrum sunscreen is required.';
    } else {
      evidenceLimitation =
        'Ingredient association does not guarantee effectiveness for every user; concentration disclosures, overall vehicle, and individual tolerance still govern real-world results.';
    }

    return {
      concern: c,
      directMatch: rule.directMatch,
      status,
      explanation: rule.alignmentNote,
      relevantIngredients,
      evidenceLimitation,
    };
  });

  const directAssessments = concernAssessments.filter(
    (a) => a.status === 'Direct ingredient support'
  );
  const indirectAssessments = concernAssessments.filter(
    (a) => a.status === 'Indirect or supportive only'
  );
  const insufficientAssessments = concernAssessments.filter(
    (a) => a.status === 'Insufficient evidence'
  );

  // Build transparent combined alignment note across all selected concerns
  let concernAlignmentNote: string;
  if (concerns.length === 0) {
    concernAlignmentNote = skinType
      ? `No specific skin concerns are selected. Below are the verified key ingredients most relevant to how this ${product.category
          .toLowerCase()
          .slice(0, -1)} behaves on ${skinType.toLowerCase()} skin.`
      : 'Select one or more skin concerns above to inspect how actual ingredients in this formula relate to each concern.';
  } else if (concerns.length === 1) {
    concernAlignmentNote = concernAssessments[0].explanation;
  } else {
    const parts: string[] = [];
    if (directAssessments.length > 0) {
      parts.push(
        `Contains verified ingredients associated with ${formatConcernList(
          directAssessments.map((a) => a.concern)
        )}`
      );
    }
    if (indirectAssessments.length > 0) {
      parts.push(
        `offers only indirect or secondary support for ${formatConcernList(
          indirectAssessments.map((a) => a.concern)
        )}`
      );
    }
    if (insufficientAssessments.length > 0) {
      parts.push(
        `has insufficient product-specific information or limited alignment for ${formatConcernList(
          insufficientAssessments.map((a) => a.concern)
        )}`
      );
    }
    concernAlignmentNote = `${parts.join('; ')}. Review each concern separately below—single formulas rarely address every concern equally.`;
  }

  // Determine transparent, rule-based overall suitability verdict without hiding conflicts or gaps
  let verdict: SuitabilityVerdict;
  let potentialSuitability: string;

  if (!skinType) {
    if (concerns.length === 0) {
      verdict = 'Evidence limited';
      potentialSuitability =
        'Select your primary skin type above (and optionally one or more skin concerns) to evaluate how this formulation relates to your skin profile.';
    } else if (hasSensitiveConcern && hasFragrance) {
      verdict = isSensitiveListed ? 'May suit with care' : 'May not be the best fit';
      potentialSuitability = `No primary skin type is selected yet, and this formula contains added fragrance in its verified INCI list, which may trigger stinging or redness on sensitive skin. Across your selected ${
        concerns.length === 1 ? 'concern' : 'concerns'
      } (${formatConcernList(concerns)}): ${concernAlignmentNote} Select a primary skin type above to complete texture and oil-balance checks.`;
    } else if (hasAcneProneConcern && !isAcneProneListed && directAssessments.length === 0) {
      verdict = 'May not be the best fit';
      potentialSuitability = `No primary skin type is selected yet, and verified disclosures do not position this formula primarily for acne-prone skin. ${concernAlignmentNote} Select a primary skin type above to also check texture compatibility.`;
    } else if (directAssessments.length === concerns.length) {
      verdict = 'May suit with care';
      potentialSuitability = `No primary skin type is selected yet, so overall texture and oil-balance compatibility cannot be fully assessed. Across your selected ${
        concerns.length === 1 ? 'concern' : 'concerns'
      } (${formatConcernList(concerns)}), ${concernAlignmentNote} Select a primary skin type above to complete compatibility checks.`;
    } else if (directAssessments.length > 0) {
      verdict = 'May suit with care';
      potentialSuitability = `No primary skin type is selected yet, and alignment across your selected concerns is mixed: ${concernAlignmentNote} Select a primary skin type above to also check texture and oil-balance compatibility.`;
    } else {
      verdict = 'Evidence limited';
      potentialSuitability = `No primary skin type is selected yet. For ${formatConcernList(concerns)}: ${concernAlignmentNote} Select a primary skin type above to also evaluate texture and oil-balance fit.`;
    }
  } else if (!isListedSuitable) {
    verdict =
      profileGuideNote || product.suitability.mayNotSuit[0]
        ? 'May not be the best fit'
        : 'Evidence limited';
    const baseMismatchNote =
      profileGuideNote ??
      (product.suitability.mayNotSuit[0]
        ? `${product.brand} ${product.name} is primarily aligned with ${product.suitableSkinTypes
            .slice(0, 3)
            .join(', ')
            .toLowerCase()} rather than ${skinType.toLowerCase()} skin. ${product.suitability.mayNotSuit[0]}`
        : `Insufficient product-specific information to assess ${skinType.toLowerCase()} skin suitability. Verified product disclosures list this formula primarily for ${product.suitableSkinTypes
            .slice(0, 3)
            .join(', ')
            .toLowerCase()}.`);
    potentialSuitability =
      concerns.length > 0
        ? `${baseMismatchNote} Regarding ${formatConcernList(concerns)}: ${concernAlignmentNote}`
        : baseMismatchNote;
  } else if (hasSensitiveConcern && hasFragrance) {
    verdict = isSensitiveListed ? 'May suit with care' : 'May not be the best fit';
    const baseTypeNote =
      profileGuideNote ??
      `This formula aligns with ${skinType.toLowerCase()} skin texture,`;
    const sensitiveWarning =
      sensitiveProfileNote ??
      `However, it includes added fragrance in its verified INCI list, which can trigger stinging or redness on sensitive skin.${
        isSensitiveListed
          ? ' Patch testing carefully is strongly recommended.'
          : ' A strictly fragrance-free alternative is generally a safer starting point when skin is sensitive.'
      }`;
    potentialSuitability = `${baseTypeNote} ${sensitiveWarning}${
      concerns.length > 1
        ? ` Across all selected concerns (${formatConcernList(concerns)}): ${concernAlignmentNote}`
        : ''
    }`;
  } else if (hasAcneProneConcern && !isAcneProneListed && concerns.length === 1) {
    verdict = acneProneProfileNote || product.suitability.mayNotSuit[0]
      ? 'May not be the best fit'
      : 'May suit with care';
    potentialSuitability = `${
      profileGuideNote ??
      `Based on disclosed formulation traits, this formula aligns with ${skinType.toLowerCase()} skin.`
    } However, for acne-prone skin: ${concernAlignmentNote}`;
  } else if (concerns.length > 0 && directAssessments.length === 0) {
    verdict =
      hasSensitiveConcern && !isSensitiveListed
        ? 'May not be the best fit'
        : indirectAssessments.length === 0
        ? 'Evidence limited'
        : 'May suit with care';
    potentialSuitability = `${
      profileGuideNote ??
      `Based on disclosed formulation traits, this product aligns with ${skinType.toLowerCase()} skin routines.`
    } However, for ${formatConcernList(concerns)}: ${concernAlignmentNote}`;
  } else if (concerns.length > 0 && directAssessments.length < concerns.length) {
    verdict = 'May suit with care';
    potentialSuitability = `${
      profileGuideNote ??
      `Based on disclosed formulation traits, this product aligns with ${skinType.toLowerCase()} skin routines.`
    } Across your multiple selected concerns, alignment is partial rather than complete: ${concernAlignmentNote}`;
  } else if (hasSensitiveConcern) {
    // Even when fragrance-free and aligned, sensitive skin always warrants a careful patch-test posture
    verdict = 'May suit with care';
    potentialSuitability = `${
      profileGuideNote ??
      `This formula is fragrance-free and aligned with ${skinType.toLowerCase()} skin routines.`
    } For ${formatConcernList(concerns)}: ${concernAlignmentNote} Because sensitive skin reactions vary from person to person, a 24–72 hour patch test is still recommended.`;
  } else {
    verdict = 'Likely well-suited';
    potentialSuitability = profileGuideNote
      ? `${profileGuideNote}${
          concerns.length > 0
            ? ` For ${formatConcernList(concerns)}: ${concernAlignmentNote}`
            : ''
        }`
      : `Based on its verified ingredient list and texture, ${product.brand} ${product.name} aligns with ${skinType.toLowerCase()} skin.${
          concerns.length > 0 ? ` ${concernAlignmentNote}` : ''
        }`;
  }

  // Deduplicated ingredient relevance list (grounded strictly in product.keyIngredients)
  let ingredientRelevance: RelevantIngredientMatch[] = [];
  if (concerns.length > 0) {
    const seen = new Map<string, RelevantIngredientMatch>();
    for (const assessment of concernAssessments) {
      for (const item of assessment.relevantIngredients) {
        if (!seen.has(item.ingredientName)) {
          seen.set(item.ingredientName, item);
        }
      }
    }
    ingredientRelevance = Array.from(seen.values());
  } else if (skinType) {
    ingredientRelevance = product.keyIngredients.slice(0, 3).map((ing) => {
      const pct = extractVerifiedPercentage(ing.name);
      return {
        ingredientName: formatIngredientTitle(ing.name, pct),
        verifiedConcentration: pct,
        relevanceReason: `${ing.role}: ${getIngredientShortTakeaway(product, ing)}.`,
      };
    });
  }

  // Things to consider (irritants + usage cautions + condition trade-offs + evidence gaps)
  const thingsToConsider: string[] = [];
  if (hasFragrance) {
    thingsToConsider.push(
      hasSensitiveConcern
        ? 'Contains added fragrance in the verified INCI list — a common trigger for sensitive skin; patch test carefully or prefer a fragrance-free option.'
        : 'Contains added fragrance in the verified INCI list — patch test first if your skin reacts easily.'
    );
  }
  if (hasSensitiveConcern && !hasFragrance) {
    thingsToConsider.push(
      'Even fragrance-free formulas can vary in individual tolerance — patch test for 24–72 hours along the jawline or inner forearm before full-face use.'
    );
  }
  if (skinType && !isListedSuitable && product.suitability.mayNotSuit[0]) {
    thingsToConsider.push(product.suitability.mayNotSuit[0]);
  }
  for (const c of concerns) {
    const condProfile = CONDITION_CONCERN_TO_PROFILE[c];
    if (condProfile && !product.suitableSkinTypes.includes(condProfile)) {
      const condNote = product.skinProfileGuide[condProfile];
      if (condNote && !thingsToConsider.includes(condNote)) {
        thingsToConsider.push(condNote);
      }
    }
  }
  for (const item of product.cautions.potentialIrritants) {
    if (
      !thingsToConsider.some(
        (t) =>
          t.toLowerCase().includes('fragrance') && item.toLowerCase().includes('fragrance')
      )
    ) {
      thingsToConsider.push(item);
    }
  }
  for (const item of product.cautions.usageCautions.slice(0, 2)) {
    if (!thingsToConsider.includes(item)) {
      thingsToConsider.push(item);
    }
  }
  if (
    (concerns.includes('Uneven skin tone') || concerns.includes('Fine lines')) &&
    product.category !== 'Sunscreens'
  ) {
    thingsToConsider.push(
      'Daily broad-spectrum sunscreen is essential when targeting uneven tone or fine lines; without UV protection, results are easily reversed.'
    );
  }
  if (concerns.length > 1 && directAssessments.length < concerns.length) {
    thingsToConsider.push(
      `This single formula does not directly cover all ${concerns.length} selected concerns—unsupported or indirect concerns may require a separate routine step rather than expecting one product to do everything.`
    );
  }

  const evidenceLimitations: string[] = [
    ...product.cautions.knownLimitations.slice(0, 2),
    product.cautions.uncertaintyNote,
  ];
  if (insufficientAssessments.length > 0) {
    evidenceLimitations.push(
      `Insufficient product-specific information or alignment to rely on this formula alone for ${formatConcernList(
        insufficientAssessments.map((a) => a.concern)
      )}.`
    );
  }

  // Calm, balanced combined summary
  const skinPhrase = skinType ? `${skinType.toLowerCase()} skin` : 'your routine';
  const concernPhrase =
    concerns.length > 0 ? ` with ${formatConcernList(concerns)}` : '';
  let balancedSummary: string;
  if (verdict === 'Likely well-suited') {
    balancedSummary = `${product.brand} ${product.name} is a sensible, verified option to consider for ${skinPhrase}${concernPhrase}. Its disclosed ingredients align with your selections, provided you introduce it gradually, patch test if unsure, and keep realistic expectations on timelines.`;
  } else if (verdict === 'May suit with care') {
    balancedSummary = `${product.brand} ${product.name} may fit parts of your routine for ${skinPhrase}${concernPhrase}, though specific trade-offs, sensitivity precautions, or partial concern coverage deserve attention. Review each concern's evidence limits and precautions above, patch test first, and confirm it matches your primary goal.`;
  } else if (verdict === 'Evidence limited') {
    balancedSummary = `Insufficient product-specific information to assess a strong match for ${skinPhrase}${concernPhrase}. Review the verified ingredient disclosures and limitations before deciding.`;
  } else {
    balancedSummary = `Based on verified formulation details, ${product.brand} ${product.name} may not be the most comfortable or direct match for ${skinPhrase}${concernPhrase}. Exploring another curated formula—or consulting a dermatologist for persistent concerns—may offer a better fit.`;
  }

  return {
    skinType,
    concerns,
    concern: primaryConcern,
    verdict,
    potentialSuitability,
    concernAssessments,
    ingredientRelevance,
    concernAlignmentNote,
    thingsToConsider: thingsToConsider.slice(0, 6),
    evidenceLimitations: evidenceLimitations.slice(0, 4),
    balancedSummary,
    ruleTransparencyNote:
      'Assessed using deterministic rules over verified product disclosures (suitableSkinTypes, skinProfileGuide, keyIngredients, and cautions)—primary skin type and each selected skin concern are evaluated transparently, never medical advice or guaranteed compatibility.',
  };
}
