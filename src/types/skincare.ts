export type ProductCategory = 'Cleansers' | 'Moisturisers' | 'Sunscreens' | 'Serums';

export type SkinProfile =
  | 'Normal skin'
  | 'Dry skin'
  | 'Oily skin'
  | 'Combination skin'
  | 'Acne-prone skin'
  | 'Sensitive skin'
  | 'Dehydrated skin';

export interface SkinProfileMeta {
  id: SkinProfile;
  shortLabel: string;
  summary: string;
  discoveryNote: string;
}

export type SkinConcern =
  | 'Sensitive skin'
  | 'Dryness & barrier support'
  | 'Oily & congested skin'
  | 'Acne-prone skin'
  | 'Uneven tone & dark spots'
  | 'Daily UV protection';

export type VerificationStatus = 'Verified' | 'Partially verified' | 'Awaiting verification';

export interface KeyIngredientExplanation {
  name: string;
  inciName?: string;
  role: string;
  plainExplanation: string;
  evidenceNote: string;
}

export interface ProductSource {
  label: string;
  url: string;
  type: 'Official brand page' | 'Scientific reference' | 'Regulatory / INCI reference';
}

export type ImagePresentation = 'transparent' | 'multiply' | 'framed';

export type PackagingFormat = 'jar' | 'tube' | 'dropper' | 'pump' | 'bottle';

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Product {
  id: string;
  slug: string;
  brand: string;
  brandOrigin: 'Indian' | 'International';
  name: string;
  category: ProductCategory;
  image: string | null;
  imageAlt: string;
  imageNote: string;
  imagePresentation: ImagePresentation;
  packagingFormat?: PackagingFormat;
  illustrationLabel?: string;
  cardBackdropHex: string;
  packSize: string;
  priceInr: number | null;
  priceNote: string;
  shortDescription: string;
  skinConcerns: SkinConcern[];
  suitableSkinTypes: SkinProfile[];
  skinProfileGuide: Partial<Record<SkinProfile, string>>;
  fragranceFree: boolean;
  keyIngredients: KeyIngredientExplanation[];
  fullIngredientList: string;
  ingredientDisclosureNote: string;
  purpose: {
    manufacturerIntent: string;
    evidencePerspective: string;
  };
  suitability: {
    maySuit: string[];
    mayNotSuit: string[];
    usageNote: string;
  };
  cautions: {
    potentialIrritants: string[];
    usageCautions: string[];
    knownLimitations: string[];
    uncertaintyNote: string;
  };
  curationRationale: string[];
  officialUrl: string;
  sources: ProductSource[];
  lastVerifiedDate: string;
  verificationStatus: VerificationStatus;
  featured: boolean;
}

export interface CategoryMeta {
  id: ProductCategory;
  title: ProductCategory;
  subtitle: string;
  description: string;
  accentHex: string;
  tintBg: string;
  borderTint: string;
}

export interface DiscoverArticle {
  id: string;
  section: string;
  title: string;
  summary: string;
  readTime: string;
  keyTakeaways: string[];
  blocks: {
    heading: string;
    body: string;
    example?: {
      label: string;
      text: string;
    };
  }[];
  evidenceDisclaimer: string;
}

export interface StandardPrinciple {
  number: string;
  title: string;
  summary: string;
  whatWeCheck: string[];
  whatWeAvoid: string;
  accentHex: string;
}
