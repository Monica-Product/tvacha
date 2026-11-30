import { Product } from '../types/skincare';
import { PRODUCT_IMAGE_MAP } from './productImages';

export const EXPANDED_SUNSCREENS_AND_SERUMS: Product[] = [
  // ─── NEW SUNSCREENS (4) ────────────────────────────────────────────────────
  {
    id: 'deconstruct-face-gel-sunscreen-spf55',
    slug: 'deconstruct-face-gel-sunscreen-spf55',
    brand: 'Deconstruct',
    brandOrigin: 'Indian',
    name: 'Face Gel Sunscreen SPF 55+ PA+++',
    category: 'Sunscreens',
    image: PRODUCT_IMAGE_MAP['deconstruct-face-gel-sunscreen-spf55'],
    imageAlt: 'Deconstruct Lightweight Face Gel Sunscreen SPF 55+ PA+++ 50 g tube',
    imageNote: 'Official product photograph — Deconstruct Face Gel Sunscreen SPF 55+ PA+++ (50 g).',
    imagePresentation: 'multiply',
    packagingFormat: 'tube',
    illustrationLabel: 'Face Gel SPF 55+',
    cardBackdropHex: '#D1E5FC',
    packSize: '50 g',
    priceInr: 349,
    priceNote:
      'Verified official MRP range ₹349–₹399 for 50 g tube across thedeconstruct.in and authorised Indian retailers.',
    shortDescription:
      'A fragrance-free, silicone-free lightweight gel sunscreen using organic UV filters with glycerin and phospholipids for a zero-white-cast finish on oily and combination skin.',
    skinConcerns: ['Daily UV protection', 'Oily & congested skin', 'Acne-prone skin'],
    suitableSkinTypes: ['Oily skin', 'Combination skin', 'Acne-prone skin', 'Normal skin'],
    skinProfileGuide: {
      'Oily skin':
        'Lightweight oil-free gel base with sodium polyacrylate starch absorbs excess sheen for a natural matte-to-satin finish.',
      'Combination skin':
        'Spreads smoothly without heaviness on the T-zone while glycerin and phospholipids keep cheeks comfortable.',
      'Acne-prone skin':
        'Fragrance-free and silicone-free light gel texture designed to feel breathable for daily UV protection.',
      'Normal skin':
        'An approachable, zero-white-cast everyday sunscreen suitable for deeper Indian skin tones.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Avobenzone (Butyl Methoxydibenzoylmethane)',
        inciName: 'Butyl Methoxydibenzoylmethane',
        role: 'Organic UVA filter',
        plainExplanation:
          'Absorbs long-wave UVA rays that drive premature skin ageing and worsen uneven pigmentation.',
        evidenceNote:
          'Widely used globally for UVA coverage; requires stabilisers in formulation to maintain photostability in strong sun.',
      },
      {
        name: 'Octinoxate (Ethylhexyl Methoxycinnamate)',
        inciName: 'Ethylhexyl Methoxycinnamate',
        role: 'Organic UVB filter',
        plainExplanation:
          'Absorbs burning UVB rays to help deliver high SPF protection without chalky white mineral residue.',
        evidenceNote:
          'Long-established UVB filter; older organic filters like octinoxate and benzophenone-3 can sting sensitive eyes more easily than newer European filters.',
      },
      {
        name: 'Benzophenone-3 (Oxybenzone)',
        inciName: 'Benzophenone-3',
        role: 'Broad-spectrum UV filter & stabiliser',
        plainExplanation:
          'Absorbs UVB and short UVA rays while helping stabilise other UV filters in the gel.',
        evidenceNote:
          'Regulated for safe cosmetic use within permitted concentration caps, though it has a higher rate of photoallergic or eye-sting reactions in sensitive individuals.',
      },
      {
        name: 'Glycerin & Phospholipids',
        inciName: 'Glycerin, Phospholipids',
        role: 'Hydrating & skin-conditioning support',
        plainExplanation:
          'Bind light moisture and help keep the gel-cream feeling soft and comfortable rather than chalky.',
        evidenceNote:
          'Phospholipids and glycerin help buffer mild dryness and improve cosmetic spreadability.',
      },
    ],
    fullIngredientList:
      'Aqua, Glycerin, Cetearyl Olivate, Sorbitan Olivate, Ethylhexyl Methoxycinnamate, Glyceryl Behenate, Butyl Methoxydibenzoylmethane, Sodium Polyacrylate Starch, Benzophenone-3, 1,3-Butylene Glycol, Phenoxyethanol, Ethylhexylglycerin, Butyloctyl Salicylate, Phospholipids, Sodium Gluconate, Triethanolamine, Acrylates/C10-30 Alkyl Acrylate Crosspolymer.',
    ingredientDisclosureNote:
      'Sourced from Deconstruct Face Gel Sunscreen SPF 55+ official disclosure. Note: uses traditional organic UV filters including Benzophenone-3—disclosed openly for informed choice.',
    purpose: {
      manufacturerIntent:
        'Designed by Deconstruct as a lightweight, non-greasy, zero-white-cast daily gel sunscreen for oily, combination, and normal skin.',
      evidencePerspective:
        'The gel-emulsion base genuinely wears lightly and invisibly on medium-to-deep skin tones, making consistent daily application easier. However, it relies on older-generation UV filters (octinoxate, avobenzone, benzophenone-3) rather than newer photostable filters like Tinosorb S or Uvinul A Plus, and is not marketed as heavy water-resistant beach protection.',
    },
    suitability: {
      maySuit: [
        'Oily, combination, and normal skin types looking for an affordable, fragrance-free, zero-white-cast indoor/commute sunscreen.',
        'People who dislike thick silicone primers or mineral white cast.',
        'Beginners building a consistent everyday morning sunscreen habit.',
      ],
      mayNotSuit: [
        'Very sensitive, reactive, or eye-sting-prone skin—older organic filters like benzophenone-3 and avobenzone are more likely to cause eye stinging.',
        'Extended swimming, heavy outdoor sports, or intense midday beach sun where water-resistant modern-filter formulas perform more reliably.',
      ],
      usageNote:
        'Apply two finger-lengths evenly over face and neck 15 minutes before sun exposure; reapply every 2–3 hours during sustained outdoor time.',
    },
    cautions: {
      potentialIrritants: [
        'Contains Benzophenone-3 (Oxybenzone), Avobenzone, and Octinoxate — permitted within regulatory limits, but more frequent triggers of eye stinging or contact sensitivity than newer filters.',
        'Contains Triethanolamine (pH adjuster); generally safe at cosmetic levels.',
      ],
      usageCautions: [
        'Avoid applying too close to the lash line if your eyes water easily with chemical sunscreens.',
        'Always patch test on the neck/jaw before first full-face use if you have reactive skin.',
      ],
      knownLimitations: [
        'Uses traditional organic UV filters rather than newer-generation filters (such as Tinosorb M/S or Uvinul A Plus).',
        'Not formulated as a heavy water- or sweat-resistant sports sunscreen.',
      ],
      uncertaintyNote:
        'SPF 55+ and PA+++ ratings rely on brand-commissioned laboratory testing; independent third-party consumer lab re-tests are not publicly published.',
    },
    curationRationale: [
      'Accessible, fragrance-free Indian gel sunscreen with transparent full UV-filter disclosure.',
      'Honest explanation of traditional UV filters lets users weigh texture comfort against sensitivity preferences.',
      'Zero white cast makes consistent daily SPF wear practical across all Indian skin tones.',
    ],
    officialUrl: 'https://www.thedeconstruct.in/',
    sources: [
      {
        label: 'Deconstruct India — Official Face Gel Sunscreen',
        url: 'https://www.thedeconstruct.in/',
        type: 'Official brand page',
      },
      {
        label: 'American Academy of Dermatology — Sunscreen Filter & Application Guidance',
        url: 'https://www.aad.org/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },
  {
    id: 'dot-and-key-vitamin-c-e-sunscreen',
    slug: 'dot-and-key-vitamin-c-e-sunscreen',
    brand: 'Dot & Key',
    brandOrigin: 'Indian',
    name: 'Vitamin C + E Super Bright Sunscreen SPF 50 PA+++',
    category: 'Sunscreens',
    image: PRODUCT_IMAGE_MAP['dot-and-key-vitamin-c-e-sunscreen'],
    imageAlt: 'Dot & Key Vitamin C and E Super Bright Sunscreen SPF 50 PA+++',
    imageNote: 'Official product photograph — Dot & Key Vitamin C + E Super Bright Sunscreen SPF 50 PA+++ (50 g).',
    imagePresentation: 'multiply',
    packagingFormat: 'tube',
    illustrationLabel: 'Vit C + E SPF 50',
    cardBackdropHex: '#D1E5FC',
    packSize: '50 g',
    priceInr: 445,
    priceNote:
      'Verified official MRP ₹445 for 50 g tube (also available in 30 g pack at ₹299 MRP on dotandkey.com).',
    shortDescription:
      'A water-light, fragrance-free hybrid sunscreen combining organic UV filters and titanium dioxide with ascorbyl glucoside (Vitamin C derivative) and Vitamin E.',
    skinConcerns: ['Daily UV protection', 'Uneven tone & dark spots'],
    suitableSkinTypes: ['Normal skin', 'Combination skin', 'Dehydrated skin', 'Oily skin', 'Dry skin'],
    skinProfileGuide: {
      'Normal skin':
        'Fluid lotion-gel texture spreads effortlessly with a soft dewy finish and no heavy chalky cast.',
      'Combination skin':
        'Light emollient esters hydrate drier cheek zones without feeling thick or waxy across the T-zone.',
      'Dehydrated skin':
        'Includes glycerin, propanediol, and fructooligosaccharides to keep water-depleted skin comfortable under UV filters.',
      'Oily skin':
        'Very fluid and quick-absorbing, though very oily skin may prefer a matte gel in humid summer peaks.',
      'Dry skin':
        'Caprylic/capric triglyceride and dewy emollients sit smoothly over a morning moisturiser without clinging to dry patches.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Hybrid Organic Filters + Titanium Dioxide',
        inciName:
          'Ethylhexyl Methoxycinnamate, Butyl Methoxydibenzoylmethane, Benzophenone-3, Titanium Dioxide',
        role: 'Broad-spectrum UVA & UVB filter blend',
        plainExplanation:
          'Combines organic UV-absorbing filters with fine mineral titanium dioxide to help shield skin from burning UVB and ageing UVA rays.',
        evidenceNote:
          'Encapsulated organic filters plus titanium dioxide improve spreadability; note that benzophenone-3 can still irritate sensitive eyes.',
      },
      {
        name: 'Ascorbyl Glucoside (Vitamin C Derivative)',
        inciName: 'Ascorbyl Glucoside',
        role: 'Gentle antioxidant Vitamin C form',
        plainExplanation:
          'A water-soluble, stable form of Vitamin C that provides light antioxidant support alongside sunscreen.',
        evidenceNote:
          'Gentler and more stable than pure L-ascorbic acid, though its brightening impact inside a sunscreen is modest compared to UV prevention itself.',
      },
      {
        name: 'Tocopheryl Acetate (Vitamin E)',
        inciName: 'Tocopheryl Acetate',
        role: 'Antioxidant & conditioning vitamin',
        plainExplanation:
          'Helps protect the formula from oxidation and offers gentle skin conditioning.',
        evidenceNote:
          'Standard cosmetic antioxidant pairing alongside Vitamin C derivatives.',
      },
      {
        name: 'Glycerin & Propanediol',
        inciName: 'Glycerin, Propanediol',
        role: 'Everyday humectants',
        plainExplanation:
          'Help attract moisture so the fluid sunscreen feels comfortable rather than tight during indoor or outdoor wear.',
        evidenceNote:
          'Reliable humectant base suitable across normal, combination, and dehydrated skin.',
      },
    ],
    fullIngredientList:
      'Aqua, Ethylhexyl Methoxycinnamate, Butyl Methoxydibenzoylmethane, Benzophenone-3, Phospholipids, Diethylhexyl Carbonate, Titanium Dioxide, Silica, Glyceryl Citrate/Lactate/Linoleate/Oleate, Caprylic/Capric Triglyceride, Coco-Caprylate/Caprate, Glycerin, Propanediol, Polyacrylate-13, Polyisobutene, Polysorbate 20, Polyacrylate Crosspolymer-6, Ascorbyl Glucoside, Fructooligosaccharides, Beta Vulgaris Root Extract, Tocopheryl Acetate, Terminalia Ferdinandiana (Kakadu Plum) Fruit Extract, Citrus Sinensis (Blood Orange) Fruit Extract, Phenoxyethanol, Ethylhexylglycerin, Trisodium Ethylenediamine Disuccinate, Xanthan Gum, Citric Acid.',
    ingredientDisclosureNote:
      'Sourced from official Dot & Key Vitamin C + E Sunscreen listings. Minor batch updates may occasionally include niacinamide—confirm your tube label.',
    purpose: {
      manufacturerIntent:
        'Positioned by Dot & Key as a water-light, zero-white-cast daily sunscreen that protects against UV damage while boosting radiance with Vitamin C and Sicilian blood orange.',
      evidencePerspective:
        'Its greatest strength is cosmetic elegance: an ultra-fluid, fragrance-free lotion that encourages users to apply an adequate two-finger dose daily. Prevention of new sun-induced dark spots comes primarily from the UV filters themselves rather than the trace fruit extracts.',
    },
    suitability: {
      maySuit: [
        'Normal, combination, and dehydrated skin seeking a lightweight, slightly dewy everyday sunscreen.',
        'People who struggle with thick sunscreens pilling over morning serums.',
        'Everyday indoor/commute UV protection without added artificial perfume.',
      ],
      mayNotSuit: [
        'Very sensitive or eye-sting-prone skin due to benzophenone-3, avobenzone, and citrus fruit extracts.',
        'Intense swimming or heavy sweating outdoors where dedicated water-resistant sunscreens are safer.',
      ],
      usageNote:
        'Apply generously across face, ears, and neck 15 minutes before sun exposure; reapply every 2–3 hours outdoors.',
    },
    cautions: {
      potentialIrritants: [
        'Contains Benzophenone-3 and Octinoxate — permitted UV filters that can cause stinging around sensitive eyes.',
        'Contains Blood Orange Fruit Extract (Citrus Sinensis) — mild botanical extract, though citrus-sensitive skin should patch test.',
      ],
      usageCautions: [
        'Keep away from immediate eyelid margins if your eyes water easily with organic UV filters.',
        'Not a substitute for a dedicated Vitamin C serum if targeting stubborn pigmentation.',
      ],
      knownLimitations: [
        'Rated PA+++ rather than PA++++ and relies on older organic UV filters.',
        'Dewy finish can appear shiny on very oily skin without light setting powder.',
      ],
      uncertaintyNote:
        '“Glowing skin” and “Vitamin D absorption” marketing language is brand-led positioning; independent clinical evidence for brightening from fruit extracts in a sunscreen is limited.',
    },
    curationRationale: [
      'Widely used, fragrance-free Indian fluid sunscreen with full UV-filter transparency.',
      'Honest separation of UV protection benefits from modest Vitamin C/fruit extract antioxidant support.',
      'Helpful everyday choice for normal and dehydrated skin types prioritising wearable texture.',
    ],
    officialUrl: 'https://www.dotandkey.com/',
    sources: [
      {
        label: 'Dot & Key India — Official Vitamin C + E Sunscreen',
        url: 'https://www.dotandkey.com/',
        type: 'Official brand page',
      },
      {
        label: 'Cosmetic Ingredient Review — UV Filters & Ascorbyl Glucoside Assessments',
        url: 'https://www.cir-safety.org/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },
  {
    id: 'foxtale-glow-sunscreen-spf50',
    slug: 'foxtale-glow-sunscreen-spf50',
    brand: 'Foxtale',
    brandOrigin: 'Indian',
    name: 'Glow Sunscreen SPF 50 PA++++',
    category: 'Sunscreens',
    image: PRODUCT_IMAGE_MAP['foxtale-glow-sunscreen-spf50'],
    imageAlt: 'Foxtale Glow Sunscreen SPF 50 PA++++ with new-generation UV filters',
    imageNote: 'Official product photograph — Foxtale Glow Sunscreen SPF 50 PA++++ (50 ml).',
    imagePresentation: 'multiply',
    packagingFormat: 'tube',
    illustrationLabel: 'Glow SPF 50 PA++++',
    cardBackdropHex: '#D1E5FC',
    packSize: '50 ml',
    priceInr: 375,
    priceNote:
      'Verified official MRP ₹375 for 50 ml pack on foxtale.in (larger 80 ml pack also available at ₹545 MRP).',
    shortDescription:
      'A fragrance-free modern-filter daily sunscreen combining Tinosorb M, Uvinul A Plus, and Uvinul T 150 with niacinamide and 3-O-ethyl ascorbic acid.',
    skinConcerns: ['Daily UV protection', 'Uneven tone & dark spots', 'Dryness & barrier support'],
    suitableSkinTypes: ['Normal skin', 'Dry skin', 'Dehydrated skin', 'Combination skin', 'Sensitive skin'],
    skinProfileGuide: {
      'Normal skin':
        'Modern European-style UV filters offer high broad-spectrum protection in a smooth, wearable lotion.',
      'Dry skin':
        'Emollient esters (C12-15 alkyl benzoate) and olive-derived emulsifiers leave a comfortable, luminous finish without emphasizing dry flakes.',
      'Dehydrated skin':
        'Propylene glycol and conditioning emollients keep moisture-depleted skin feeling supple through the day.',
      'Combination skin':
        'Spreads evenly without heavy waxiness; oilier T-zones may simply blot lightly if preferring less glow.',
      'Sensitive skin':
        'Fragrance-free and built on photostable new-generation UV filters (Tinosorb M, Uvinul A Plus, Uvinul T 150), which generally cause less eye sting than oxybenzone.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Tinosorb M',
        inciName: 'Methylene Bis-Benzotriazolyl Tetramethylbutylphenol',
        role: 'Modern hybrid broad-spectrum UV filter',
        plainExplanation:
          'A highly photostable newer-generation filter that absorbs and scatters both UVA and UVB rays.',
        evidenceNote:
          'Widely respected in European and Asian sunscreens for strong UVA coverage and low skin penetration; can occasionally leave a faint cast on deeper skin tones if applied heavily.',
      },
      {
        name: 'Uvinul A Plus & Uvinul T 150',
        inciName: 'Diethylamino Hydroxybenzoyl Hexyl Benzoate, Ethylhexyl Triazone',
        role: 'Photostable UVA & UVB filters',
        plainExplanation:
          'Modern organic filters offering strong protection against ageing UVA rays (Uvinul A Plus) and burning UVB rays (Uvinul T 150).',
        evidenceNote:
          'Well regarded for high photostability and generally lower irritation/eye-sting rates than older filters like avobenzone or benzophenone-3.',
      },
      {
        name: 'Niacinamide',
        inciName: 'Niacinamide',
        role: 'Barrier & tone-supporting vitamin (B3)',
        plainExplanation:
          'Supports the skin barrier and helps gradually soften uneven skin tone alongside daily UV defence.',
        evidenceNote:
          'Well-evidenced support active; exact percentage in this sunscreen is not disclosed.',
      },
      {
        name: '3-O-Ethyl Ascorbic Acid & Vitamin E',
        inciName: '3-O-Ethyl Ascorbic Acid, Tocopherol',
        role: 'Stable Vitamin C + E antioxidants',
        plainExplanation:
          'Provide supplementary antioxidant defence against daytime environmental stress.',
        evidenceNote:
          '3-O-Ethyl Ascorbic Acid is more stable in water-based emulsions than pure ascorbic acid, though its concentration here is supporting rather than serum-strength.',
      },
    ],
    fullIngredientList:
      'Aqua, C12-15 Alkyl Benzoate, Propylene Glycol, Methylene Bis-Benzotriazolyl Tetramethylbutylphenol, Decyl Glucoside, Xanthan Gum, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Cetearyl Olivate, Sorbitan Olivate, Ethylhexyl Triazone, Dimethicone, Niacinamide, Glyceryl Stearate, Phenoxyethanol, Ethylhexylglycerin, Octenidine HCl, 3-O-Ethyl Ascorbic Acid, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Tocopherol, Aminomethyl Propanol, Disodium EDTA, Simethicone.',
    ingredientDisclosureNote:
      'Sourced from Foxtale Glow Sunscreen SPF 50 PA++++ official INCI disclosure. Always confirm current batch packaging.',
    purpose: {
      manufacturerIntent:
        'Designed by Foxtale to provide SPF 50 PA++++ broad-spectrum UV defence with a dewy, radiant finish supported by Vitamin C and niacinamide.',
      evidencePerspective:
        'Its filter architecture (Tinosorb M + Uvinul A Plus + Uvinul T 150) is notably modern and photostable for its ₹375 price point, and it avoids added fragrance. Users with very oily skin or deep complexions should note its dewy finish and the slight sheer-cast potential of Tinosorb M when applied in full two-finger doses.',
    },
    suitability: {
      maySuit: [
        'Normal, dry, and dehydrated skin types wanting modern photostable UV filters with a dewy finish.',
        'Sensitive-eyed users switching away from oxybenzone or avobenzone sunscreens.',
        'Value-conscious shoppers seeking PA++++ new-generation filters without added fragrance.',
      ],
      mayNotSuit: [
        'Very oily or humid-climate acne-prone skin that dislikes luminous/dewy finishes.',
        'Deeper skin tones if Tinosorb M leaves a slight sheen before fully settling—blend thoroughly in two thin layers.',
      ],
      usageNote:
        'Apply in two thin layers totaling roughly two finger-lengths 15 minutes before sun exposure so Tinosorb M blends invisibly.',
    },
    cautions: {
      potentialIrritants: [
        'No added fragrance or oxybenzone; contains Propylene Glycol and Octenidine HCl, which rarely irritate unless specifically sensitive.',
      ],
      usageCautions: [
        'Allow 5–10 minutes to settle before applying makeup to reduce potential pilling.',
        'Reapply every 2–3 hours during direct sun exposure.',
      ],
      knownLimitations: [
        'Dewy finish may feel shiny on oily skin in hot, humid Indian summers.',
        'Tinosorb M can leave a faint milky tint on deep skin tones if applied too quickly in one thick coat.',
      ],
      uncertaintyNote:
        'SPF 50 and PA++++ claims rely on manufacturer-commissioned testing; active concentrations of niacinamide and 3-O-ethyl ascorbic acid are undisclosed.',
    },
    curationRationale: [
      'Rarely seen combination of three photostable modern UV filters (Tinosorb M, Uvinul A Plus, Uvinul T 150) at an accessible Indian price.',
      'Fragrance-free formulation suitable for sensitive and dehydrated skin profiles.',
      'Transparent, honest commentary on Tinosorb M cast and dewy finish trade-offs.',
    ],
    officialUrl: 'https://foxtale.in/',
    sources: [
      {
        label: 'Foxtale India — Official Glow Sunscreen SPF 50',
        url: 'https://foxtale.in/',
        type: 'Official brand page',
      },
      {
        label: 'Journal of the American Academy of Dermatology — Modern Photostable UVA Filters',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },
  {
    id: 'bioderma-photoderm-creme-spf50',
    slug: 'bioderma-photoderm-creme-spf50',
    brand: 'Bioderma',
    brandOrigin: 'International',
    name: 'Photoderm Crème SPF 50+ PA++++',
    category: 'Sunscreens',
    image: PRODUCT_IMAGE_MAP['bioderma-photoderm-creme-spf50'],
    imageAlt: 'Bioderma Photoderm Creme SPF 50+ Invisible sunscreen 40 ml tube',
    imageNote: 'Official product photograph — Bioderma Photoderm Crème SPF 50+ PA++++ (40 ml).',
    imagePresentation: 'multiply',
    packagingFormat: 'tube',
    illustrationLabel: 'Photoderm SPF 50+',
    cardBackdropHex: '#D1E5FC',
    packSize: '40 ml',
    priceInr: 1399,
    priceNote:
      'Verified India MRP ₹1,399 for 40 ml tube (imported and marketed by NAOS Skin Care India Pvt. Ltd.).',
    shortDescription:
      'A European-standard fragrance-free cream sunscreen pairing Tinosorb M, Tinosorb S, avobenzone, and ectoin for high UVA/UVB protection on dry and sensitive skin.',
    skinConcerns: ['Daily UV protection', 'Sensitive skin', 'Dryness & barrier support'],
    suitableSkinTypes: ['Dry skin', 'Sensitive skin', 'Normal skin', 'Dehydrated skin'],
    skinProfileGuide: {
      'Dry skin':
        'Rich, cushioned cream emulsion protects dry skin from UV exposure without emphasizing flaking or tightness.',
      'Sensitive skin':
        'Fragrance-free European pharmacy formulation with ectoin and hydrating sugars designed for strong tolerance.',
      'Normal skin':
        'Delivers rigorous European-standard UVA/UVB protection during high-UV outdoor days or travel.',
      'Dehydrated skin':
        'Includes ectoin, mannitol, xylitol, and emollient dicaprylyl carbonate to keep skin comfortable under prolonged sun exposure.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Tinosorb M & Tinosorb S',
        inciName:
          'Methylene Bis-Benzotriazolyl Tetramethylbutylphenol [Nano], Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine',
        role: 'Photostable European broad-spectrum filters',
        plainExplanation:
          'High-performance modern UV filters that absorb and scatter both UVA and UVB rays while helping keep the sunscreen stable in bright sunlight.',
        evidenceNote:
          'Considered benchmark broad-spectrum UV filters in European photoprotection standards, particularly valued for preventing UVA-driven pigmentation.',
      },
      {
        name: 'Avobenzone & Octocrylene',
        inciName: 'Butyl Methoxydibenzoylmethane, Octocrylene',
        role: 'Complementary UVA/UVB filters & stabiliser',
        plainExplanation:
          'Octocrylene protects against UVB and helps stabilise avobenzone so long-wave UVA protection holds steady outdoors.',
        evidenceNote:
          'Well-proven stabilising pair; octocrylene occasionally stings very reactive eyes, so careful application near eyes helps.',
      },
      {
        name: 'Ectoin',
        inciName: 'Ectoin',
        role: 'Stress-protecting amino-acid derivative',
        plainExplanation:
          'A gentle moisture-binding molecule that helps shield skin cells from environmental dehydration and heat stress.',
        evidenceNote:
          'Supported by encouraging dermatological studies for hydration and soothing barrier resilience.',
      },
      {
        name: 'Laminaria Ochroleuca Extract & Hydrating Sugars',
        inciName: 'Laminaria Ochroleuca Extract, Mannitol, Xylitol, Rhamnose, Fructooligosaccharides',
        role: 'Soothing golden seaweed & sugar complex',
        plainExplanation:
          'Conditioning seaweed extract and water-binding sugars intended to calm skin exposed to sun and wind.',
        evidenceNote:
          'Provides gentle soothing support; primary protection still comes from the high-level UV filter network.',
      },
    ],
    fullIngredientList:
      'Aqua/Water/Eau, Dicaprylyl Carbonate, Octocrylene, Methylene Bis-Benzotriazolyl Tetramethylbutylphenol [Nano], Butyl Methoxydibenzoylmethane, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Cyclopentasiloxane, C20-22 Alkyl Phosphate, Glyceryl Stearate, PEG-100 Stearate, Ectoin, Mannitol, Xylitol, Rhamnose, Fructooligosaccharides, Laminaria Ochroleuca Extract, C20-22 Alcohols, Decyl Glucoside, Cyclohexasiloxane, Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer, Pentylene Glycol, Xanthan Gum, Propylene Glycol, Citric Acid, Caprylic/Capric Triglyceride, Sodium Hydroxide.',
    ingredientDisclosureNote:
      'Sourced from Bioderma Photoderm Crème Invisible SPF 50+ official India distribution disclosures. Reformulations occur periodically—confirm box INCI on purchase.',
    purpose: {
      manufacturerIntent:
        'Formulated by Bioderma to offer very high European-standard SPF 50+ and UVA protection tailored for dry and sensitive skin, including during intense sun exposure.',
      evidencePerspective:
        'European SPF 50+ sunscreens using Tinosorb M, Tinosorb S, and stabilised avobenzone represent one of the most reliable standards for strong UVA protection—especially useful for pigmentation-prone or outdoor-active users. The trade-off is a noticeably richer, dewier finish and higher price per ml.',
    },
    suitability: {
      maySuit: [
        'Dry, dehydrated, or sensitive skin needing high-assurance UVA/UVB protection without fragrance.',
        'People managing pigmentation or melasma (under dermatologist care) who prioritise strong European UVA filters.',
        'Outdoor travel, high-altitude sun, or winter dry weather.',
      ],
      mayNotSuit: [
        'Very oily or acne-prone skin in hot, humid Indian summers, as the cream base can feel shiny and rich.',
        'Deeper skin tones sensitive to any subtle sheer cast from nano Tinosorb M—may require careful blending.',
      ],
      usageNote:
        'Apply evenly 15 minutes before sun exposure; on normal or combination skin, it can often replace your separate morning moisturiser.',
    },
    cautions: {
      potentialIrritants: [
        'Contains Octocrylene and Avobenzone — widely approved UV filters that can occasionally sting very sensitive eyes if rubbed into the lash line.',
        'Contains cyclic silicones (cyclopentasiloxane, cyclohexasiloxane) for smooth spread.',
      ],
      usageCautions: [
        'Keep away from direct eye margins; blot gently or dust translucent powder if you prefer a less dewy sheen.',
        'Reapply every 2 hours outdoors and after swimming or towel drying.',
      ],
      knownLimitations: [
        'Higher cost (₹1,399 for 40 ml) than Indian everyday sunscreens.',
        'Noticeably rich, dewy finish that is less comfortable on oily skin in humid heat.',
      ],
      uncertaintyNote:
        'Bioderma updates its Photoderm filter systems periodically across European and Indian batches; check whether your batch contains octocrylene or newer Sun Active Defense updates.',
    },
    curationRationale: [
      'International European-standard photoprotection benchmark with Tinosorb M and Tinosorb S.',
      'Fragrance-free formulation tailored for dry, sensitive, and pigmentation-conscious users.',
      'Clear disclosure of finish heaviness and price trade-offs alongside filter strengths.',
    ],
    officialUrl: 'https://www.bioderma-india.in/',
    sources: [
      {
        label: 'Bioderma India — Official Photoderm Range',
        url: 'https://www.bioderma-india.in/',
        type: 'Official brand page',
      },
      {
        label: 'European Commission — UVA Protection Ratio Standards for Sunscreens',
        url: 'https://single-market-economy.ec.europa.eu/',
        type: 'Regulatory / INCI reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },

  // ─── NEW SERUMS (4) ────────────────────────────────────────────────────────
  {
    id: 'minimalist-salicylic-acid-2-serum',
    slug: 'minimalist-salicylic-acid-2-serum',
    brand: 'Minimalist',
    brandOrigin: 'Indian',
    name: 'Salicylic Acid 2% Face Serum',
    category: 'Serums',
    image: PRODUCT_IMAGE_MAP['minimalist-salicylic-acid-2-serum'],
    imageAlt: 'Minimalist Salicylic Acid 2% Face Serum 30 ml dropper bottle',
    imageNote: 'Official product photograph — Minimalist Salicylic Acid 2% Face Serum (30 ml).',
    imagePresentation: 'multiply',
    packagingFormat: 'dropper',
    illustrationLabel: 'Salicylic Acid 2%',
    cardBackdropHex: '#C7DDF9',
    packSize: '30 ml',
    priceInr: 549,
    priceNote:
      'Verified official MRP ₹549 for 30 ml dropper bottle on beminimalist.co and authorised Indian pharmacies.',
    shortDescription:
      'A fragrance-free leave-on 2% BHA exfoliating serum paired with EGCG (green tea antioxidant) and aloe/humectant support for clogged pores, blackheads, and oily skin.',
    skinConcerns: ['Acne-prone skin', 'Oily & congested skin'],
    suitableSkinTypes: ['Oily skin', 'Acne-prone skin', 'Combination skin'],
    skinProfileGuide: {
      'Oily skin':
        'Oil-soluble 2% salicylic acid penetrates sebum-filled pores to loosen congestion without greasy residue.',
      'Acne-prone skin':
        'Evidence-backed leave-on BHA strength for blackheads, whiteheads, and mild breakouts—start 2–3 nights weekly to minimise irritation.',
      'Combination skin':
        'Can be applied selectively across congested T-zone areas (nose, chin, forehead) rather than the entire face.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Salicylic Acid (2% BHA)',
        inciName: 'Salicylic Acid',
        role: 'Oil-soluble pore exfoliant',
        plainExplanation:
          'Unlike water-soluble acids, salicylic acid can travel into oily pores to dissolve excess sebum and dead skin cells that cause blackheads and whiteheads.',
        evidenceNote:
          'Leave-on 2% salicylic acid is one of the best-studied over-the-counter actives for mild comedonal acne and clogged pores.',
      },
      {
        name: 'EGCG (Green Tea Antioxidant)',
        inciName: 'Epigallocatechin Gallatyl Glucoside',
        role: 'Soothing antioxidant derivative',
        plainExplanation:
          'A purified green tea antioxidant included to help calm redness and balance the potential dryness of exfoliating acids.',
        evidenceNote:
          'Topical EGCG shows encouraging anti-inflammatory and soothing properties in cosmetic studies.',
      },
      {
        name: 'Glycolic & Lactic Acids (Supporting AHAs)',
        inciName: 'Glycolic Acid, Lactic Acid',
        role: 'Supporting surface exfoliants & pH adjusters',
        plainExplanation:
          'Water-soluble alpha hydroxy acids included at lower supporting levels to assist gentle surface smoothing and keep the serum at an effective acidic pH.',
        evidenceNote:
          'Because supporting AHAs are present alongside 2% BHA, daily sunscreen and gradual introduction are especially important.',
      },
      {
        name: 'Sodium Hyaluronate & Glycerin',
        inciName: 'Glycerin, Sodium Hyaluronate',
        role: 'Buffering humectants',
        plainExplanation:
          'Draw light moisture to the skin surface to soften the drying feel of leave-on exfoliation.',
        evidenceNote:
          'Standard hydrating support; still follow with a dedicated moisturiser.',
      },
    ],
    fullIngredientList:
      'Aqua, Methylpropanediol, Propylene Glycol, Dimethyl Isosorbide, Glycolic Acid, Ethoxydiglycol, Salicylic Acid, Glycerin, Sodium Hydroxide, Pentylene Glycol, Marrubium Vulgare Extract, Polylysine, Sodium Hyaluronate, Epigallocatechin Gallatyl Glucoside, Polysorbate 20, Hydroxyethylcellulose, Xanthan Gum, Lecithin, Sclerotium Gum, Pullulan, Phenoxyethanol, Lactic Acid, Oligopeptide-10, Ethylhexylglycerin, Trisodium Ethylenediamine Disuccinate.',
    ingredientDisclosureNote:
      'Sourced from Minimalist India official Salicylic Acid 2% Face Serum INCI disclosure. Always verify current bottle label.',
    purpose: {
      manufacturerIntent:
        'Formulated by Minimalist as an everyday evening exfoliating serum to unclog pores, reduce blackheads and excess oil, and help manage mild acne.',
      evidencePerspective:
        '2% leave-on salicylic acid at an acidic pH has solid clinical backing for blackheads, whiteheads, and oily congestion. Because this formula also contains penetration enhancers (dimethyl isosorbide, ethoxydiglycol) and supporting AHAs, it acts more potently than a wash-off cleanser and can easily over-exfoliate if used twice daily or paired with other strong acids.',
    },
    suitability: {
      maySuit: [
        'Oily and combination skin dealing with recurring blackheads, sebaceous filaments, or clogged pores.',
        'Mild acne-prone skin ready for a leave-on BHA after tolerating gentle cleansers and daily sunscreen.',
        'Targeted T-zone application 2–3 evenings per week.',
      ],
      mayNotSuit: [
        'Dry, sensitive, rosacea-prone, or barrier-damaged skin, which can sting, peel, or flush easily with leave-on 2% BHA + AHA blends.',
        'People already using prescription retinoids (tretinoin/adapalene) or benzoyl peroxide without spacing nights carefully.',
      ],
      usageNote:
        'Use 2–3 drops on clean, dry skin in the evening, starting 2 nights per week. Always follow with a moisturiser and wear broad-spectrum SPF every morning.',
    },
    cautions: {
      potentialIrritants: [
        '2% Salicylic Acid plus supporting Glycolic/Lactic Acids and penetration enhancers can cause tingling, dryness, flaking, or temporary breakouts (“purging”) during the first 2–4 weeks.',
        'Avoid if you have a known salicylate/aspirin allergy.',
      ],
      usageCautions: [
        'Do not layer in the same routine as strong AHA peels, physical scrubs, or retinoids.',
        'If pregnant or breastfeeding, consult your doctor before using leave-on 2% salicylic acid regularly.',
      ],
      knownLimitations: [
        'Helps mild clogged pores and surface congestion, but is not a replacement for dermatologist care in moderate, cystic, or scarring acne.',
        'Overuse quickly compromises the skin barrier and worsens redness.',
      ],
      uncertaintyNote:
        'While 2% salicylic acid is well evidenced, independent clinical data on Oligopeptide-10 and White Horehound Extract inside finished leave-on serums remains limited.',
    },
    curationRationale: [
      'Clinically relevant 2% leave-on BHA strength disclosed clearly without added fragrance.',
      'Strong contrast to wash-off salicylic cleansers so users understand potency and pacing.',
      'Comprehensive caution disclosures around over-exfoliation, penetration enhancers, and sunscreen pairing.',
    ],
    officialUrl: 'https://beminimalist.co/',
    sources: [
      {
        label: 'Minimalist India — Official Salicylic Acid 2% Face Serum',
        url: 'https://beminimalist.co/',
        type: 'Official brand page',
      },
      {
        label: 'Journal of the American Academy of Dermatology — Guidelines of Care for Acne Vulgaris',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },
  {
    id: 'the-ordinary-hyaluronic-acid-2-b5',
    slug: 'the-ordinary-hyaluronic-acid-2-b5',
    brand: 'The Ordinary',
    brandOrigin: 'International',
    name: 'Hyaluronic Acid 2% + B5',
    category: 'Serums',
    image: PRODUCT_IMAGE_MAP['the-ordinary-hyaluronic-acid-2-b5'],
    imageAlt: 'The Ordinary Hyaluronic Acid 2% + B5 hydrating face serum 30 ml',
    imageNote: 'Official product photograph — The Ordinary Hyaluronic Acid 2% + B5 (30 ml).',
    imagePresentation: 'multiply',
    packagingFormat: 'dropper',
    illustrationLabel: 'Hyaluronic 2% + B5',
    cardBackdropHex: '#C7DDF9',
    packSize: '30 ml',
    priceInr: 1000,
    priceNote:
      'Verified official India MRP ₹1,000 for 30 ml bottle (60 ml pack also sold at ₹1,800 MRP via authorised Estée Lauder India partners).',
    shortDescription:
      'A fragrance-free, multi-molecular hyaluronic acid and pro-vitamin B5 water-binding serum designed to plump and relieve tight, dehydrated skin across all skin types.',
    skinConcerns: ['Dryness & barrier support', 'Sensitive skin'],
    suitableSkinTypes: [
      'Dehydrated skin',
      'Dry skin',
      'Sensitive skin',
      'Normal skin',
      'Combination skin',
      'Oily skin',
      'Acne-prone skin',
    ],
    skinProfileGuide: {
      'Dehydrated skin':
        'Multi-weight sodium hyaluronate, propanediol, and panthenol attract water rapidly to ease surface tightness and fine dehydration lines.',
      'Dry skin':
        'Provides a water-rich hydrating first layer beneath a barrier cream so dry skin feels plumper.',
      'Sensitive skin':
        'Minimalist, fragrance-free, non-exfoliating hydration formula with low irritation potential.',
      'Normal skin':
        'An uncomplicated hydration booster that layers smoothly into both morning and evening routines.',
      'Combination skin':
        'Adds weightless water hydration without oils or heavy waxes.',
      'Oily skin':
        'Oil-free humectant serum that hydrates oily-yet-dehydrated skin without adding sebum or shine.',
      'Acne-prone skin':
        'Non-exfoliating, oil-free hydration cushion that pairs comfortably alongside drying acne treatments.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Multi-Molecular Hyaluronic Acid (2%)',
        inciName: 'Sodium Hyaluronate, Sodium Hyaluronate Crosspolymer',
        role: 'Multi-weight water-binding humectants',
        plainExplanation:
          'Different-sized hyaluronic acid molecules attract and hold water across the skin’s upper layers, temporarily plumping fine dehydration lines.',
        evidenceNote:
          'Topical hyaluronic acid reliably improves surface hydration and smoothness; it must be sealed with a moisturiser in dry air to prevent water evaporation.',
      },
      {
        name: 'Panthenol (Pro-Vitamin B5)',
        inciName: 'Panthenol',
        role: 'Soothing barrier humectant',
        plainExplanation:
          'Supports surface softness and helps calm mild dryness or tightness.',
        evidenceNote:
          'Extensively backed in dermatology for gentle hydration and barrier comfort.',
      },
      {
        name: 'Glycerin & Propanediol',
        inciName: 'Glycerin, Propanediol, Pentylene Glycol',
        role: 'Supporting humectants',
        plainExplanation:
          'Work alongside hyaluronic acid to draw steady hydration into the outer skin layer.',
        evidenceNote:
          'Glycerin often outperforms hyaluronic acid alone for long-lasting hydration—their pairing makes this formula dependable.',
      },
      {
        name: 'Red Algae Extract',
        inciName: 'Ahnfeltia Concinna Extract',
        role: 'Hydrating polysaccharide extract',
        plainExplanation:
          'A gentle marine extract that helps give the serum its silky water-holding slip.',
        evidenceNote:
          'Serves primarily as a skin-conditioning humectant helper.',
      },
    ],
    fullIngredientList:
      'Aqua (Water), Sodium Hyaluronate, Pentylene Glycol, Propanediol, Sodium Hyaluronate Crosspolymer, Panthenol, Ahnfeltia Concinna Extract, Glycerin, Trisodium Ethylenediamine Disuccinate, Citric Acid, Isoceteth-20, Ethoxydiglycol, Ethylhexylglycerin, Hexylene Glycol, 1,2-Hexanediol, Phenoxyethanol, Caprylyl Glycol.',
    ingredientDisclosureNote:
      'Reflects The Ordinary Hyaluronic Acid 2% + B5 standard INCI; newer global "with Ceramides" batches additionally include Ceramide NP/AP/EOP and sphingolipids—check your bottle box.',
    purpose: {
      manufacturerIntent:
        'Formulated by The Ordinary to provide multi-depth hydration, visibly smoother texture, and barrier support using multiple forms of hyaluronic acid and vitamin B5.',
      evidencePerspective:
        'A straightforward, fragrance-free hydration booster that genuinely helps dehydrated skin feel plumper and calmer. However, hyaluronic acid is purely a humectant—it does not replace a moisturiser, treat dark spots, or permanently erase deep wrinkles.',
    },
    suitability: {
      maySuit: [
        'Dehydrated skin of any oil level that feels tight after cleansing or in air-conditioned spaces.',
        'Sensitive or beginner users wanting an active-free, fragrance-free hydrating serum.',
        'People layering gentle hydration beneath retinoids or barrier creams.',
      ],
      mayNotSuit: [
        'Users who already have a humectant-rich moisturiser and prefer to keep routines minimal and budget-friendly.',
        'Very dry indoor environments if applied to dry skin without sealing over with a cream.',
      ],
      usageNote:
        'Press 2–3 drops onto slightly damp skin immediately after cleansing, then seal with a moisturiser within a minute.',
    },
    cautions: {
      potentialIrritants: [
        'Very low sensitisation risk; contains Pentylene Glycol and Propanediol which rarely cause brief tingling on severely irritated skin.',
      ],
      usageCautions: [
        'Always apply on damp skin and follow with a moisturiser—using a concentrated humectant serum alone in dry AC air can leave skin feeling tighter.',
        'Applying too many drops can cause light pilling under silicone sunscreens.',
      ],
      knownLimitations: [
        'Provides temporary hydration plumping rather than long-term pigment clearing or collagen remodelling.',
        'Higher cost per 30 ml in India (₹1,000) than simpler glycerin-rich moisturisers.',
      ],
      uncertaintyNote:
        'India retail stock transitions periodically between the classic Hyaluronic Acid 2% + B5 formula and the reformulated Ceramides edition; check the carton for exact batch INCI.',
    },
    curationRationale: [
      'International gold-standard transparent humectant serum with clear active disclosure.',
      'Versatile, fragrance-free option suitable for dehydrated and sensitive skin across all oil profiles.',
      'Honest guidance on applying over damp skin and sealing with a moisturiser.',
    ],
    officialUrl: 'https://theordinary.com/',
    sources: [
      {
        label: 'The Ordinary — Official Hyaluronic Acid 2% + B5',
        url: 'https://theordinary.com/',
        type: 'Official brand page',
      },
      {
        label: 'Journal of Clinical and Aesthetic Dermatology — Efficacy of Topical Hyaluronic Acid',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },
  {
    id: 'deconstruct-vitamin-c-10-ferulic-serum',
    slug: 'deconstruct-vitamin-c-10-ferulic-serum',
    brand: 'Deconstruct',
    brandOrigin: 'Indian',
    name: '10% Vitamin C + 0.5% Ferulic Acid Serum',
    category: 'Serums',
    image: PRODUCT_IMAGE_MAP['deconstruct-vitamin-c-10-ferulic-serum'],
    imageAlt: 'Deconstruct 10% Vitamin C and 0.5% Ferulic Acid brightening serum 30 ml',
    imageNote: 'Official product photograph — Deconstruct 10% Vitamin C + 0.5% Ferulic Acid Serum (30 ml).',
    imagePresentation: 'multiply',
    packagingFormat: 'dropper',
    illustrationLabel: '10% Vit C + Ferulic',
    cardBackdropHex: '#C7DDF9',
    packSize: '30 ml',
    priceInr: 799,
    priceNote:
      'Verified official MRP ₹799 for 30 ml bottle (frequently listed around ₹639 on thedeconstruct.in).',
    shortDescription:
      'A fragrance-free, beginner-friendly brightening serum pairing 10% stable Vitamin C derivative (3-O-Ethyl Ascorbic Acid) with 0.5% ferulic acid for dullness and uneven tone.',
    skinConcerns: ['Uneven tone & dark spots', 'Daily UV protection'],
    suitableSkinTypes: ['Normal skin', 'Combination skin', 'Oily skin', 'Dehydrated skin', 'Dry skin'],
    skinProfileGuide: {
      'Normal skin':
        'Gentle Vitamin C derivative + ferulic acid pairs smoothly under morning sunscreen for everyday antioxidant support.',
      'Combination skin':
        'Water-based, non-oily texture layers cleanly across both oily T-zones and balanced cheeks.',
      'Oily skin':
        'Light humectant base avoids heavy oils while delivering daytime antioxidant protection.',
      'Dehydrated skin':
        'Includes glycerin, sodium PCA, and hyaluronic acid to keep skin comfortable beneath morning SPF.',
      'Dry skin':
        'Far less stinging and drying than low-pH pure L-ascorbic acid serums—simply follow with a moisturiser and sunscreen.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: '3-O-Ethyl Ascorbic Acid (10% Vitamin C)',
        inciName: '3-O-Ethyl Ascorbic Acid',
        role: 'Stable Vitamin C derivative',
        plainExplanation:
          'A gentler, more shelf-stable form of Vitamin C that helps brighten dull skin and soften uneven tone with far less stinging or rapid browning than pure L-ascorbic acid.',
        evidenceNote:
          'Promising clinical and laboratory support for antioxidant and tone-evening activity, though pure L-ascorbic acid still holds the deepest long-term clinical dataset.',
      },
      {
        name: 'Ferulic Acid (0.5%)',
        inciName: 'Ferulic Acid',
        role: 'Synergistic antioxidant',
        plainExplanation:
          'A plant-derived antioxidant that helps stabilise Vitamin C and boosts daytime defence against UV-triggered oxidative stress.',
        evidenceNote:
          'Well documented in dermatology for enhancing antioxidant stability alongside Vitamin C.',
      },
      {
        name: 'Sodium PCA, Glycerin & Hyaluronic Acid',
        inciName: 'Glycerin, Sodium PCA, Hyaluronic Acid',
        role: 'Hydrating humectant support',
        plainExplanation:
          'Attract moisture to keep the lightweight water serum comfortable rather than tight.',
        evidenceNote:
          'Dependable everyday humectants supporting smooth layering under sunscreen.',
      },
      {
        name: 'Dictyopteris Membranacea Extract',
        inciName: 'Dictyopteris Membranacea Extract',
        role: 'Marine conditioning extract',
        plainExplanation:
          'A brown algae extract included as a gentle tone-conditioning botanical support.',
        evidenceNote:
          'Mainly backed by ingredient-supplier studies; the Vitamin C and ferulic acid do the primary heavy lifting.',
      },
    ],
    fullIngredientList:
      'Aqua, 3-O-Ethyl Ascorbic Acid, Glycerin, Propylene Glycol, Dictyopteris Membranacea Extract, Phenoxyethanol, Ethylhexylglycerin, Sodium PCA, Ferulic Acid, Hyaluronic Acid, Sodium Gluconate, Xanthan Gum.',
    ingredientDisclosureNote:
      'Sourced from Deconstruct 10% Vitamin C + Ferulic Acid Serum disclosures. Newer Liposomal batches may also list Centella Asiatica and Panthenol—confirm your physical bottle.',
    purpose: {
      manufacturerIntent:
        'Designed by Deconstruct as a gentle, non-irritating daily Vitamin C serum to brighten dullness, improve uneven skin tone, and provide antioxidant support.',
      evidencePerspective:
        'Choosing 10% 3-O-ethyl ascorbic acid with 0.5% ferulic acid is a smart, pragmatic trade-off for Indian climates: it resists oxidation far better than pure L-ascorbic acid and stings much less, though visible tone evening is gradual (8–12 weeks) and depends heavily on consistent daily SPF.',
    },
    suitability: {
      maySuit: [
        'Vitamin C beginners who find pure L-ascorbic acid too acidic, sticky, or quick to oxidise.',
        'Normal, combination, oily, and dehydrated skin seeking morning antioxidant and radiance support.',
        'People addressing mild post-sun dullness or uneven tone alongside broad-spectrum sunscreen.',
      ],
      mayNotSuit: [
        'Very reactive or eczema-prone skin that stings even with mild Vitamin C derivatives.',
        'Users expecting rapid erasure of deep melasma or dark spots without sun protection or dermatologist guidance.',
      ],
      usageNote:
        'Apply 2–3 drops on clean skin in the morning (start every other morning for the first week), then follow with moisturiser and broad-spectrum SPF 50.',
    },
    cautions: {
      potentialIrritants: [
        'Mild, brief tingling is possible on freshly cleansed or slightly compromised skin even with gentler Vitamin C derivatives.',
        'Contains Propylene Glycol (humectant/solvent; rarely irritating unless specifically sensitive).',
      ],
      usageCautions: [
        'Store away from direct heat and sunlight, and tighten the dropper cap promptly after use.',
        'Pair with daily sunscreen—Vitamin C complements SPF but never replaces it.',
      ],
      knownLimitations: [
        '3-O-Ethyl Ascorbic Acid has less decades-long head-to-head clinical proof than pure 15% L-ascorbic acid.',
        'Gradual brightening takes 8–12 weeks of consistent daily use.',
      ],
      uncertaintyNote:
        'Batch transitions between the classic 10% Vitamin C + Ferulic formula and the updated Liposomal Vitamin C edition include minor soothing additions; check your box.',
    },
    curationRationale: [
      'Clean, fragrance-free 12-ingredient structure disclosing both Vitamin C form (10%) and Ferulic Acid (0.5%).',
      'Practical stability advantage for warm Indian weather compared to fragile pure ascorbic acid.',
      'Balanced, realistic explanation of Vitamin C derivative trade-offs.',
    ],
    officialUrl: 'https://www.thedeconstruct.in/',
    sources: [
      {
        label: 'Deconstruct India — Official 10% Vitamin C Serum',
        url: 'https://www.thedeconstruct.in/',
        type: 'Official brand page',
      },
      {
        label: 'Journal of Clinical and Aesthetic Dermatology — Topical Vitamin C Derivatives',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },
  {
    id: 'foxtale-encapsulated-retinol-serum',
    slug: 'foxtale-encapsulated-retinol-serum',
    brand: 'Foxtale',
    brandOrigin: 'Indian',
    name: '0.15% Encapsulated Retinol Night Serum',
    category: 'Serums',
    image: PRODUCT_IMAGE_MAP['foxtale-encapsulated-retinol-serum'],
    imageAlt: 'Foxtale 0.15% Encapsulated Retinol Night Serum 30 ml pump bottle',
    imageNote: 'Official product photograph — Foxtale 0.15% Encapsulated Retinol Night Serum (30 ml).',
    imagePresentation: 'multiply',
    packagingFormat: 'pump',
    illustrationLabel: '0.15% Retinol Night',
    cardBackdropHex: '#C7DDF9',
    packSize: '30 ml',
    priceInr: 599,
    priceNote:
      'Verified official MRP ₹599 for 30 ml bottle (frequently available around ₹515 on foxtale.in).',
    shortDescription:
      'A fragrance-free, low-strength beginner night serum combining 0.15% encapsulated retinol with soothing betaine, allantoin, EGCG, and kokum butter.',
    skinConcerns: ['Uneven tone & dark spots', 'Acne-prone skin'],
    suitableSkinTypes: ['Normal skin', 'Combination skin', 'Oily skin', 'Acne-prone skin', 'Dry skin'],
    skinProfileGuide: {
      'Normal skin':
        'Gentle 0.15% beginner retinol strength in a cushioned cream-serum base helps support smoother texture over time.',
      'Combination skin':
        'Lightweight emulsion with dicaprylyl carbonate spreads cleanly while betaine and allantoin cushion drier cheeks.',
      'Oily skin':
        'Helps gradually regulate uneven texture and post-blemish marks when introduced slowly at night.',
      'Acne-prone skin':
        'Vitamin A derivatives support cell turnover and pore clarity over 8–12+ weeks—always pace slowly to avoid barrier irritation.',
      'Dry skin':
        'Kokum butter, betaine, and dimethicone buffer retinol dryness better than watery alcohol-based drops—pair with a barrier moisturiser.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Encapsulated Retinol (0.15%)',
        inciName: 'Retinol',
        role: 'Low-strength Vitamin A renewal active',
        plainExplanation:
          'A gentle beginner concentration of Vitamin A wrapped in slow-release encapsulation to help encourage smoother texture, clearer pores, and more even tone overnight with less abrupt irritation.',
        evidenceNote:
          'Retinoids are among the strongest evidence-backed actives in dermatology for photoageing, uneven texture, and acne-prone renewal; 0.15% is a conservative introductory level that works gradually over months.',
      },
      {
        name: 'Betaine & Allantoin',
        inciName: 'Betaine, Allantoin',
        role: 'Hydrating & calming buffers',
        plainExplanation:
          'Help draw light moisture and calm dryness or redness while your skin adjusts to retinol.',
        evidenceNote:
          'Widely supported gentle humectant and soothing ingredients well suited to retinoid-buffering emulsions.',
      },
      {
        name: 'Kokum Butter & Dicaprylyl Carbonate',
        inciName: 'Garcinia Indica Seed Butter, Dicaprylyl Carbonate',
        role: 'Softening lipid emollients',
        plainExplanation:
          'Nourish the skin surface so the serum feels like a light lotion rather than a harsh, drying drop.',
        evidenceNote:
          'Emollient buffering helps improve user adherence and comfort during early retinoid adjustment.',
      },
      {
        name: 'EGCG & Palmitoyl Glycine',
        inciName: 'Epigallocatechin Gallate, Palmitoyl Glycine',
        role: 'Antioxidant & conditioning peptide',
        plainExplanation:
          'Green-tea antioxidant and an amino-acid derivative included for calming support and skin conditioning.',
        evidenceNote:
          'Useful supportive conditioning agents; retinol remains the primary evidence-backed active here.',
      },
    ],
    fullIngredientList:
      'Aqua, Dicaprylyl Carbonate, Betaine, Propylene Glycol, Cetearyl Olivate, Sorbitan Olivate, Dimethicone, Behenyl Alcohol, BHT, BHA, Retinol, Poloxamer 235, Epigallocatechin Gallate, Polysorbate 20, Sodium Ascorbate, Garcinia Indica Seed Butter, Palmitoyl Glycine, Glyceryl Monostearate, Allantoin, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Carbomer, Octenidine HCl, Disodium EDTA, Phenoxyethanol, Ethylhexylglycerin, Triethanolamine.',
    ingredientDisclosureNote:
      'Sourced from Foxtale 0.15% Encapsulated Retinol Night Serum official disclosure. Note: Diethylamino Hydroxybenzoyl Hexyl Benzoate is included as an in-formula photostabiliser for retinol, NOT for sun protection.',
    purpose: {
      manufacturerIntent:
        'Designed by Foxtale as a beginner-friendly overnight retinol serum that softens fine lines, refines uneven texture, and boosts clarity while minimising purging and irritation.',
      evidencePerspective:
        'A genuinely thoughtful beginner entry point: 0.15% encapsulated retinol in a fragrance-free, emollient-buffered base reduces the steep irritation curve of stronger 0.5–1% retinols. However, “zero purging” can never be guaranteed for every user, and meaningful collagen or texture results still require 3–6 months of patient use plus strict daily sunscreen.',
    },
    suitability: {
      maySuit: [
        'First-time retinol users looking for a gentle, fragrance-free 0.15% night emulsion.',
        'Normal, combination, oily, or mildly dry skin targeting early fine lines, uneven texture, or lingering post-blemish marks.',
        'People who prefer a cushioned cream-serum over harsh, fast-drying retinol oils.',
      ],
      mayNotSuit: [
        'Pregnant or breastfeeding individuals — topical retinoids are generally avoided during pregnancy and nursing.',
        'Actively inflamed, eczema-prone, rosacea-flaring, or severely sensitive skin.',
        'Experienced prescription-retinoid users expecting dramatic upgrades from a mild 0.15% cosmetic retinol.',
      ],
      usageNote:
        'Night use only. Apply a pea-sized amount onto completely dry skin 2 nights per week for the first month, followed by moisturiser. Always wear broad-spectrum SPF 50 every morning.',
    },
    cautions: {
      potentialIrritants: [
        'Retinol (even encapsulated at 0.15%) can still trigger dryness, flaking, mild redness, or temporary breakouts during the first 2–6 weeks.',
        'Contains BHT/BHA antioxidants (used in trace amounts to stabilise fragile retinol) and Triethanolamine.',
      ],
      usageCautions: [
        'Avoid during pregnancy or breastfeeding unless specifically cleared by a doctor.',
        'Do not layer on the same night as leave-on AHA/BHA exfoliating serums or benzoyl peroxide.',
        'Avoid eye corners, nostrils, and lip edges; daily morning sunscreen is essential.',
      ],
      knownLimitations: [
        'Conservative 0.15% cosmetic retinol acts slowly—expect 8–16+ weeks for visible refinement.',
        'Does not replace prescription dermatologist therapies for severe acne or deep photoageing.',
      ],
      uncertaintyNote:
        'Brand claims around “2x collagen boost” and “no purging” are marketing assertions; individual tolerance and turnover speed vary widely.',
    },
    curationRationale: [
      'Sensible, beginner-appropriate 0.15% fragrance-free retinol concentration buffered with soothing emollients.',
      'Full INCI disclosure allows transparent explanation of stabilisers (like BHT/UV stabiliser) without fear-mongering.',
      'Essential educational example demonstrating pregnancy cautions, slow pacing, and daytime SPF pairing.',
    ],
    officialUrl: 'https://foxtale.in/',
    sources: [
      {
        label: 'Foxtale India — Official 0.15% Encapsulated Retinol Night Serum',
        url: 'https://foxtale.in/',
        type: 'Official brand page',
      },
      {
        label: 'American Academy of Dermatology — Retinoid Usage & Safety Overview',
        url: 'https://www.aad.org/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },
];
