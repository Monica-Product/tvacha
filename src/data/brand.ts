import {
  CategoryMeta,
  ProductCategory,
  SkinConcern,
  SkinProfileMeta,
} from '../types/skincare';

/**
 * Primary brand configuration — TVACHA (त्वचा), meaning Skin.
 */
export const BRAND_CONFIG = {
  name: 'TVACHA',
  devanagariName: 'त्वचा',
  shortTagline: 'SKIN, UNDERSTOOD.',
  tagline: 'Thoughtfully curated skincare. Nothing important left unexplained.',
  heroHeadline: 'Decode Your Routine, With Clarity.',
  heroSubtitle:
    'Discover thoughtfully curated skincare with plain-language ingredient transparency, honest cautions, and verified official sources.',
  contactEmail: 'editorial@tvacha.example',
  lastCatalogAudit: 'November 2026',
} as const;

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'Cleansers',
    title: 'Cleansers',
    subtitle: 'Gentle washes & pore-clearing gels',
    description:
      'Chosen for mild surfactants and comfortable rinsing—so daily cleansing supports your barrier instead of stripping it.',
    accentHex: '#A9C9F5',
    tintBg: 'bg-gradient-to-b from-[#DCEAFB] to-[#F3F8FF]',
    borderTint: 'border-[#A9C9F5]/55',
  },
  {
    id: 'Moisturisers',
    title: 'Moisturisers',
    subtitle: 'Ceramides, humectants & barrier creams',
    description:
      'Broken down by water-binders and barrier lipids so you can match texture to dry, balanced, or sensitive skin.',
    accentHex: '#A9C9F5',
    tintBg: 'bg-gradient-to-b from-[#DCEAFB] to-[#F3F8FF]',
    borderTint: 'border-[#A9C9F5]/55',
  },
  {
    id: 'Sunscreens',
    title: 'Sunscreens',
    subtitle: 'Broad-spectrum UVA & UVB filters',
    description:
      'Every UV filter named and explained plainly—covering finish, eye comfort, and realistic daily wear.',
    accentHex: '#3B6EC2',
    tintBg: 'bg-gradient-to-b from-[#D4E6FC] to-[#F1F7FF]',
    borderTint: 'border-[#3B6EC2]/25',
  },
  {
    id: 'Serums',
    title: 'Serums',
    subtitle: 'Targeted leave-on actives',
    description:
      'Focused formulas examined for sensible active concentrations, soothing support, and realistic timelines.',
    accentHex: '#A9C9F5',
    tintBg: 'bg-gradient-to-b from-[#CFDEF8] to-[#F2F7FF]',
    borderTint: 'border-[#A9C9F5]/60',
  },
];

export const CATEGORY_MAP: Record<ProductCategory, CategoryMeta> = CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ProductCategory, CategoryMeta>
);

export const SKIN_PROFILES: SkinProfileMeta[] = [
  {
    id: 'Normal skin',
    shortLabel: 'Normal',
    summary: 'Balanced oil and moisture with minimal tightness or shine',
    discoveryNote:
      'Showing balanced, well-tolerated everyday formulas that maintain comfort without unnecessary heaviness or stripping.',
  },
  {
    id: 'Dry skin',
    shortLabel: 'Dry',
    summary: 'Lacks surface lipids and often feels rough, tight, or flaky',
    discoveryNote:
      'Showing gentle, non-stripping cleansers and lipid-rich emollient or ceramide formulas designed to cushion dry skin.',
  },
  {
    id: 'Oily skin',
    shortLabel: 'Oily',
    summary: 'Produces excess sebum, especially across the T-zone',
    discoveryNote:
      'Showing lightweight gels, dry-touch UV filters, and pore-focused actives that avoid heavy occlusive build-up.',
  },
  {
    id: 'Combination skin',
    shortLabel: 'Combination',
    summary: 'Oilier across forehead and nose, drier or balanced on cheeks',
    discoveryNote:
      'Showing adaptable, medium-to-lightweight formulas that hydrate drier zones without feeling greasy on the T-zone.',
  },
  {
    id: 'Acne-prone skin',
    shortLabel: 'Acne-prone',
    summary: 'Prone to clogged pores, whiteheads, or recurring breakouts',
    discoveryNote:
      'Showing lower-heaviness formulas and pore-clearing actives such as salicylic acid and niacinamide—always noting purging or irritation cautions.',
  },
  {
    id: 'Sensitive skin',
    shortLabel: 'Sensitive',
    summary: 'Stings, flushes, or reacts easily to fragrances or strong actives',
    discoveryNote:
      'Prioritising fragrance-free, minimalist, and barrier-supportive formulas with transparent irritant disclosures. Patch testing is always wise.',
  },
  {
    id: 'Dehydrated skin',
    shortLabel: 'Dehydrated',
    summary: 'Lacks water in the upper skin layers—can feel tight even when oily',
    discoveryNote:
      'Showing humectant-rich formulas featuring glycerin, hyaluronic acid, panthenol, or xylitol sugars that draw and hold surface water.',
  },
];

export const ALL_SKIN_CONCERNS: SkinConcern[] = [
  'Sensitive skin',
  'Dryness & barrier support',
  'Oily & congested skin',
  'Acne-prone skin',
  'Uneven tone & dark spots',
  'Daily UV protection',
];

export const BUDGET_RANGES = [
  { id: 'all', label: 'Any budget', min: 0, max: Infinity },
  { id: 'under-400', label: 'Under ₹400', min: 0, max: 399 },
  { id: '400-650', label: '₹400 – ₹650', min: 400, max: 650 },
  { id: 'above-650', label: 'Above ₹650', min: 651, max: Infinity },
] as const;
