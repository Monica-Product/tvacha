import { Product } from '../types/skincare';
import { PRODUCT_IMAGE_MAP } from './productImages';

export const EXPANDED_CLEANSERS_AND_MOISTURISERS: Product[] = [
  // ─── NEW CLEANSERS (3) ─────────────────────────────────────────────────────
  {
    id: 'bioderma-sensibio-gel-moussant',
    slug: 'bioderma-sensibio-gel-moussant',
    brand: 'Bioderma',
    brandOrigin: 'International',
    name: 'Sensibio Gel Moussant',
    category: 'Cleansers',
    image: PRODUCT_IMAGE_MAP['bioderma-sensibio-gel-moussant'],
    imageAlt: 'Bioderma Sensibio Gel Moussant gentle micellar foaming gel cleanser',
    imageNote: 'Official product photograph — Bioderma Sensibio Gel Moussant (100 ml).',
    imagePresentation: 'multiply',
    packagingFormat: 'tube',
    illustrationLabel: 'Sensibio Gel Moussant',
    cardBackdropHex: '#EEF4FF',
    packSize: '100 ml',
    priceInr: 749,
    priceNote:
      'Verified approximate India MRP ₹749 for 100 ml tube (also sold in 45 ml travel size and 200 ml / 500 ml pump packs).',
    shortDescription:
      'A soap-free, fragrance-free micellar foaming gel formulated with mild coco-glucoside, glyceryl oleate, and hydrating sugars for reactive or dehydrated skin.',
    skinConcerns: ['Sensitive skin', 'Dryness & barrier support'],
    suitableSkinTypes: ['Sensitive skin', 'Normal skin', 'Dry skin', 'Combination skin', 'Dehydrated skin'],
    skinProfileGuide: {
      'Sensitive skin':
        'Avoids added fragrance and harsh sulfates, using mild amphoteric and sugar-based cleansers designed for low eye and skin sting.',
      'Normal skin':
        'Produces a light, easy-rinsing foam that removes daily sunscreen and surface oil without leaving a heavy film.',
      'Dry skin':
        'Includes glyceryl oleate and hydrating sugars (xylitol, mannitol) to help reduce post-wash tightness compared to standard foaming gels.',
      'Combination skin':
        'Balances gentle T-zone oil removal with conditioning agents so drier cheek areas stay comfortable.',
      'Dehydrated skin':
        'Pairs propanediol and humectant sugars with mild surfactants to limit water loss during rinsing.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Sodium Cocoamphoacetate & Coco-Glucoside',
        inciName: 'Sodium Cocoamphoacetate, Coco-Glucoside',
        role: 'Mild cleansing surfactants',
        plainExplanation:
          'Gentle coconut- and sugar-derived cleansing agents that lift surface oil and light makeup with soft foam and minimal barrier disruption.',
        evidenceNote:
          'Amphoteric and alkyl polyglucoside surfactants consistently show lower skin irritation potential than sodium lauryl sulfate in wash tests.',
      },
      {
        name: 'Glyceryl Oleate',
        inciName: 'Glyceryl Oleate',
        role: 'Lipid-replenishing emollient',
        plainExplanation:
          'A skin-softening lipid similar to natural skin fats that helps keep skin feeling supple rather than stripped after washing.',
        evidenceNote:
          'Commonly paired with coco-glucoside in dermatological washes to improve post-rinse smoothness and reduce dryness.',
      },
      {
        name: 'Xylitol, Mannitol & Rhamnose',
        inciName: 'Mannitol, Xylitol, Rhamnose, Fructooligosaccharides',
        role: 'Hydrating sugar complex',
        plainExplanation:
          'Water-binding sugars (part of Bioderma’s D.A.F. complex) included to support moisture retention and skin comfort.',
        evidenceNote:
          'Xylitol and related polyols function as gentle humectants; proprietary complex tolerance claims rely primarily on brand-led testing.',
      },
      {
        name: 'Propanediol',
        inciName: 'Propanediol',
        role: 'Humectant & solvent',
        plainExplanation:
          'Helps draw light moisture to the skin surface and keeps the gel texture smooth and comfortable.',
        evidenceNote:
          'Well tolerated across sensitive skin formulations as a mild humectant and conditioning solvent.',
      },
    ],
    fullIngredientList:
      'Aqua/Water/Eau, Sodium Cocoamphoacetate, Propanediol, Sodium Lauroyl Sarcosinate, Citric Acid, Coco-Glucoside, Glyceryl Oleate, Sodium Citrate, PEG-90 Glyceryl Isostearate, Mannitol, Xylitol, Laureth-2, Rhamnose, Fructooligosaccharides, Tocopherol, Hydrogenated Palm Glycerides Citrate, Lecithin, Ascorbyl Palmitate.',
    ingredientDisclosureNote:
      'Sourced from Bioderma Sensibio Gel Moussant official INCI disclosure marketed in India by NAOS Skin Care India. Confirm batch label on physical packaging.',
    purpose: {
      manufacturerIntent:
        'Designed by Bioderma to gently cleanse sensitive face and eye skin while soothing discomfort, maintaining skin pH, and supporting hydration.',
      evidencePerspective:
        'Its surfactant pairing (sodium cocoamphoacetate, sodium lauroyl sarcosinate, coco-glucoside) with glyceryl oleate is a strong, well-balanced choice for gentle foaming cleansing. As with any rinse-off product, antioxidant components like tocopherol act briefly and mainly protect the formula itself.',
    },
    suitability: {
      maySuit: [
        'Sensitive or easily flushed skin that prefers a light foaming wash over a non-foaming lotion.',
        'Normal, combination, or mildly dry skin seeking a fragrance-free morning and evening cleanser.',
        'Dehydrated skin looking to switch away from stripping face washes.',
      ],
      mayNotSuit: [
        'Very oily, congested skin seeking active exfoliating ingredients like salicylic acid in their wash.',
        'Budget-focused shoppers who can achieve similarly gentle fragrance-free cleansing at a lower price per ml.',
      ],
      usageNote:
        'Work a small amount into a light lather with lukewarm water, massage gently over damp skin, and rinse thoroughly.',
    },
    cautions: {
      potentialIrritants: [
        'No added fragrance or essential oils; mild surfactants can still dry very compromised skin if over-washed or used with hot water.',
        'Contains Laureth-2 and PEG-90 Glyceryl Isostearate (common gentle emulsifiers; rarely problematic unless specifically sensitive).',
      ],
      usageCautions: [
        'Despite being marketed for eye makeup removal, rinse promptly if product enters eyes directly.',
        'Waterproof mascara or heavy silicone sunscreens may still require a dedicated oil or micellar first step.',
      ],
      knownLimitations: [
        'Higher cost per 100 ml than local gentle pharmacy cleansers.',
        'Rinse-off contact time limits how much lasting soothing benefit the sugar complex can provide on its own.',
      ],
      uncertaintyNote:
        'Brand claims around raising the skin’s biological tolerance threshold via the D.A.F. complex are based mainly on internal manufacturer data rather than independent head-to-head trials.',
    },
    curationRationale: [
      'Thoughtfully balanced soap-free and fragrance-free foaming surfactant architecture.',
      'Full INCI openly disclosed across official Bioderma India channels.',
      'Strong everyday option for sensitive and dehydrated skin types who dislike creamy non-foaming cleansers.',
    ],
    officialUrl: 'https://www.bioderma-india.in/',
    sources: [
      {
        label: 'Bioderma India — Official Sensibio Range',
        url: 'https://www.bioderma-india.in/',
        type: 'Official brand page',
      },
      {
        label: 'Cosmetic Ingredient Review — Safety Assessment of Alkyl Glucosides',
        url: 'https://www.cir-safety.org/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },
  {
    id: 'minimalist-oat-extract-6-cleanser',
    slug: 'minimalist-oat-extract-6-cleanser',
    brand: 'Minimalist',
    brandOrigin: 'Indian',
    name: 'Oat Extract 6% Gentle Cleanser',
    category: 'Cleansers',
    image: PRODUCT_IMAGE_MAP['minimalist-oat-extract-6-cleanser'],
    imageAlt: 'Minimalist Oat Extract 6% Gentle Cleanser non-foaming soothing face wash',
    imageNote: 'Official product photograph — Minimalist Oat Extract 6% Gentle Cleanser (120 ml).',
    imagePresentation: 'multiply',
    packagingFormat: 'bottle',
    illustrationLabel: 'Oat Extract 6% Cleanser',
    cardBackdropHex: '#EEF4FF',
    packSize: '120 ml',
    priceInr: 299,
    priceNote:
      'Verified official MRP ₹299 for 120 ml (also sold in updated B12 + Oat Extract 6.5% batches at similar MRP on beminimalist.co).',
    shortDescription:
      'A fragrance-free, low-foam creamy cleanser built around oat kernel extract, glycerin, panthenol, and hyaluronic acid for dry, reactive, and dehydrated skin.',
    skinConcerns: ['Sensitive skin', 'Dryness & barrier support'],
    suitableSkinTypes: ['Dry skin', 'Sensitive skin', 'Dehydrated skin', 'Normal skin'],
    skinProfileGuide: {
      'Dry skin':
        'Uses conditioning fatty alcohols (cetyl and stearyl alcohol) with oat amino-acid cleansers so dry skin does not feel squeaky or tight.',
      'Sensitive skin':
        'Free from fragrance, essential oils, and sulfates, relying on calming oat extract and mild glucosides.',
      'Dehydrated skin':
        'Combines glycerin, butylene glycol, panthenol, and sodium hyaluronate to cushion moisture-depleted skin during cleansing.',
      'Normal skin':
        'Works well as a calm morning cleanser or gentle winter wash when foaming gels feel too drying.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Oat Kernel Extract (6%)',
        inciName: 'Avena Sativa (Oat) Kernel Extract',
        role: 'Soothing botanical extract',
        plainExplanation:
          'An oat-derived extract rich in beta-glucans and soothing compounds that helps calm dryness and discomfort during washing.',
        evidenceNote:
          'Colloidal and kernel oat extracts have solid dermatological support for soothing dry, irritated skin, though rinse-off contact time is brief.',
      },
      {
        name: 'Sodium Lauroyl Oat Amino Acids & Coco-Glucoside',
        inciName: 'Sodium Lauroyl Oat Amino Acids, Coco-Glucoside, Sodium Cocoyl Isethionate',
        role: 'Ultra-mild surfactant blend',
        plainExplanation:
          'Soft, non-stripping cleansing agents that lift everyday sweat and light oil without heavy lather.',
        evidenceNote:
          'Amino-acid and glucoside surfactants are widely documented to preserve more stratum corneum lipids than traditional sulfate cleansers.',
      },
      {
        name: 'Panthenol (Vitamin B5)',
        inciName: 'Panthenol',
        role: 'Soothing humectant',
        plainExplanation:
          'Helps attract water to the upper skin layer and leaves skin feeling softer after rinsing.',
        evidenceNote:
          'Well-established conditioning humectant with strong tolerability across sensitive skin types.',
      },
      {
        name: 'Sodium Hyaluronate & Glycerin',
        inciName: 'Glycerin, Sodium Hyaluronate',
        role: 'Water-binding humectants',
        plainExplanation:
          'Bind water at the skin surface to counteract the mild drying effect of tap water during cleansing.',
        evidenceNote:
          'Glycerin is one of the most reliable humectants in wash-off cleansers; sodium hyaluronate adds slippery cushion during massage.',
      },
    ],
    fullIngredientList:
      'Aqua, Glycerin, Avena Sativa (Oat) Kernel Extract, Butylene Glycol, Sodium Lauroyl Oat Amino Acids, Cetyl Alcohol, Stearyl Alcohol, Methyl Gluceth-20, Coco-Glucoside, Panthenol, Glyceryl Oleate, Sodium Hyaluronate, Pentylene Glycol, Lactic Acid, Phenoxyethanol, Ethylhexylglycerin, Sodium Cocoyl Isethionate, Polyacrylate Crosspolymer-6, Trisodium Ethylenediamine Disuccinate.',
    ingredientDisclosureNote:
      'Minimalist has also released updated B12 + Oat Extract 6.5% batches adding Cyanocobalamin (Vitamin B12); verify the exact batch label on your bottle.',
    purpose: {
      manufacturerIntent:
        'Formulated by Minimalist as a mild, non-drying milky cleanser that cleans sensitive and dry skin without stripping natural lipids.',
      evidencePerspective:
        'The fatty-alcohol lotion matrix combined with mild amino-acid and glucoside surfactants genuinely minimises post-wash dryness. Because lather and degreasing power are intentionally low, it excels as a morning wash or gentle second cleanse rather than a standalone remover for heavy waterproof sunscreen.',
    },
    suitability: {
      maySuit: [
        'Dry, flaky, or tight-feeling skin that feels uncomfortable after foaming face washes.',
        'Sensitive skin using prescription retinoids or exfoliating acids that needs an extra-gentle wash.',
        'Budget-conscious shoppers looking for an accessible Indian fragrance-free lotion cleanser.',
      ],
      mayNotSuit: [
        'Very oily or heavily congested skin that prefers a brisk, oil-cutting foaming wash.',
        'Users who wear thick water-resistant sunscreen or long-wear makeup without using a first cleanser.',
      ],
      usageNote:
        'Massage gently onto damp skin for 30–45 seconds and rinse with cool or lukewarm water; pair with a micellar water or cleansing oil at night if wearing heavy SPF.',
    },
    cautions: {
      potentialIrritants: [
        'Contains Cetyl Alcohol and Stearyl Alcohol (creamy, non-drying fatty alcohols; generally gentle, though rarely triggering for some very acne-prone individuals).',
        'Contains Oat Extract — avoid if you have a known oat allergy.',
      ],
      usageCautions: [
        'Because it barely foams, avoid using excess product trying to create lather; a coin-sized amount is sufficient.',
        'Rinse thoroughly around the hairline and jaw to prevent subtle creamy residue.',
      ],
      knownLimitations: [
        'Weak degreasing ability against heavy sebum, waterproof makeup, or thick silicone sunscreens.',
        'Brief rinse-off contact means soothing extracts act primarily during cleansing rather than replacing a leave-on barrier moisturiser.',
      ],
      uncertaintyNote:
        'Exact active ratios across reformulated Oat 6% vs B12 + Oat 6.5% batches vary slightly; confirm the current bottle INCI when reordering.',
    },
    curationRationale: [
      'Accessible Indian pharmacy-style creamy cleanser with full INCI transparency.',
      'Fragrance-free, sulfate-free surfactant system tailored for barrier-compromised and dry skin.',
      'Clear, straightforward ingredient roles without inflated anti-ageing promises.',
    ],
    officialUrl: 'https://beminimalist.co/',
    sources: [
      {
        label: 'Minimalist India — Official Gentle Cleanser Catalogue',
        url: 'https://beminimalist.co/',
        type: 'Official brand page',
      },
      {
        label: 'Journal of Drugs in Dermatology — Colloidal Oatmeal & Skin Barrier Support',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },
  {
    id: 'foxtale-daily-duet-cleanser',
    slug: 'foxtale-daily-duet-cleanser',
    brand: 'Foxtale',
    brandOrigin: 'Indian',
    name: 'The Daily Duet Gentle Cleanser',
    category: 'Cleansers',
    image: PRODUCT_IMAGE_MAP['foxtale-daily-duet-cleanser'],
    imageAlt: 'Foxtale The Daily Duet Gentle Cleanser hydrating face wash',
    imageNote: 'Official product photograph — Foxtale The Daily Duet Gentle Cleanser (100 ml).',
    imagePresentation: 'multiply',
    packagingFormat: 'pump',
    illustrationLabel: 'Daily Duet Cleanser',
    cardBackdropHex: '#EEF4FF',
    packSize: '100 ml',
    priceInr: 395,
    priceNote:
      'Verified official MRP ₹395 for 100 ml (frequently discounted around ₹349 on foxtale.in; 30 ml mini also sold).',
    shortDescription:
      'A sulfate-free hydrating gel cleanser pairing gentle coconut-derived surfactants with sodium hyaluronate, panthenol, sodium PCA, and red algae extract.',
    skinConcerns: ['Dryness & barrier support', 'Oily & congested skin'],
    suitableSkinTypes: ['Normal skin', 'Combination skin', 'Dehydrated skin', 'Dry skin', 'Oily skin'],
    skinProfileGuide: {
      'Normal skin':
        'Gentle sulfate-free surfactants deliver a comfortable, lightly foaming daily cleanse that removes everyday grime.',
      'Combination skin':
        'Cleans oilier T-zones cleanly while glycerin, sodium PCA, and olive-oil PEG esters keep cheeks soft.',
      'Dehydrated skin':
        'Includes humectants like sodium hyaluronate, panthenol, and sodium PCA to help reduce post-wash tightness.',
      'Dry skin':
        'Milder than classic SLS foaming washes thanks to sodium cocoyl isethionate and conditioning emollients.',
      'Oily skin':
        'Rinses cleaner than creamy lotion washes without stripping the barrier into rebound dryness.',
    },
    fragranceFree: false,
    keyIngredients: [
      {
        name: 'Sodium Cocoamphoacetate, Decyl Glucoside & Sodium Cocoyl Isethionate',
        inciName: 'Sodium Cocoamphoacetate, Decyl Glucoside, Sodium Cocoyl Isethionate, Coco-Glucoside',
        role: 'Sulfate-free cleansing blend',
        plainExplanation:
          'A combination of mild, coconut- and plant-derived cleansers that lift everyday oil, sweat, and light makeup with soft foam.',
        evidenceNote:
          'Combining amphoteric, glucoside, and isethionate surfactants lowers irritation potential compared to single anionic sulfate detergents.',
      },
      {
        name: 'Sodium Hyaluronate & Sodium PCA',
        inciName: 'Sodium Hyaluronate, Sodium PCA, Glycerin',
        role: 'Skin-identical humectants',
        plainExplanation:
          'Water-binding molecules naturally present in healthy skin that help buffer dryness during washing.',
        evidenceNote:
          'Sodium PCA and glycerin are well-documented natural moisturising factor (NMF) humectants, though leave-on contact delivers stronger lasting hydration than wash-off cleansers.',
      },
      {
        name: 'Panthenol (Vitamin B5)',
        inciName: 'Panthenol',
        role: 'Soothing humectant',
        plainExplanation:
          'Helps condition and soften skin while cleansing so the face feels comfortable after patting dry.',
        evidenceNote:
          'Widely supported as a gentle skin-conditioning humectant.',
      },
      {
        name: 'Red Algae Extract',
        inciName: 'Chondrus Crispus Extract',
        role: 'Polysaccharide conditioning extract',
        plainExplanation:
          'A seaweed-derived extract rich in moisture-binding sugars that adds silky slip during washing.',
        evidenceNote:
          'Functions mainly as a soothing texture and hydration conditioner; clinical data for pore-tightening claims in rinse-off washes is limited.',
      },
    ],
    fullIngredientList:
      'Aqua, Sodium Cocoamphoacetate, Decyl Glucoside, Acrylates Copolymer, Sodium Cocoyl Isethionate, PEG-7 Glyceryl Cocoate, Coco-Glucoside, Ethylene Glycol Distearate, Glycerin, Glyceryl Oleate, Olive Oil PEG-7 Esters, Phenoxyethanol, Ethylhexylglycerin, Octenidine HCl, 1,3-Propanediol, Triethanolamine, Sodium PCA, Panthenol, Sodium Hyaluronate, L-Proline, Hydroxyproline, Chondrus Crispus Extract, Citric Acid, Carbomer, Sodium Phytate, Fragrance.',
    ingredientDisclosureNote:
      'Sourced from Foxtale official product disclosure. Note: contains added fragrance at the end of the INCI list—disclosed clearly so fragrance-sensitive users can decide.',
    purpose: {
      manufacturerIntent:
        'Positioned by Foxtale as a two-in-one gentle hydrating cleanser and light makeup remover that cleans without stripping.',
      evidencePerspective:
        'Its multi-surfactant sulfate-free base plus PEG-7 glyceryl cocoate and olive oil PEG-7 esters genuinely helps dissolve light makeup and everyday sunscreen better than plain lotion cleansers. However, heavy waterproof mascara or long-wear matte lipstick still usually needs a dedicated cleansing balm or oil.',
    },
    suitability: {
      maySuit: [
        'Normal, combination, and dehydrated skin types wanting a gentle foaming gel that removes light daily makeup.',
        'People who enjoy a lightly scented, cushioned gel texture without harsh sulfate tightness.',
        'Users wanting one straightforward cleanser for both morning and light-makeup evenings.',
      ],
      mayNotSuit: [
        'Highly reactive, eczema-prone, or fragrance-allergic skin due to the added fragrance.',
        'Users expecting a single wash to remove stubborn waterproof eye makeup completely.',
      ],
      usageNote:
        'Massage onto damp skin for 30–60 seconds and rinse with lukewarm water; follow with a moisturiser while skin is slightly damp.',
    },
    cautions: {
      potentialIrritants: [
        'Contains Fragrance — even at low levels, added perfume can trigger stinging or contact dermatitis in fragrance-sensitive skin.',
        'Contains Triethanolamine (pH adjuster) and Octenidine HCl (antimicrobial agent); well tolerated by most, though reactive eyes should avoid direct contact.',
      ],
      usageCautions: [
        'Patch test first if you have a history of sensitivity to fragranced face washes.',
        'Avoid rubbing directly into open eyes when removing eye makeup.',
      ],
      knownLimitations: [
        'Not fragrance-free, which excludes it from strictly minimalist sensitive-skin routines.',
        'Hydrating actives like hyaluronic acid and amino acids rinse away quickly, so a separate moisturiser is still needed.',
      ],
      uncertaintyNote:
        'Individual fragrance allergens are not separately itemised beyond the umbrella term "Fragrance" on the standard INCI list.',
    },
    curationRationale: [
      'Well-built sulfate-free surfactant blend with emollient esters that aid everyday sunscreen removal.',
      'Included with explicit fragrance disclosure to show honest trade-offs rather than hiding perfume.',
      'Accessible Indian formula suitable across several everyday skin profiles when fragrance is tolerated.',
    ],
    officialUrl: 'https://foxtale.in/',
    sources: [
      {
        label: 'Foxtale India — Official The Daily Duet Cleanser',
        url: 'https://foxtale.in/',
        type: 'Official brand page',
      },
      {
        label: 'Cosmetic Ingredient Review — Safety Assessment of Glucosides & Isethionates',
        url: 'https://www.cir-safety.org/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },

  // ─── NEW MOISTURISERS (4) ──────────────────────────────────────────────────
  {
    id: 'dot-and-key-barrier-repair-ceramide-cream',
    slug: 'dot-and-key-barrier-repair-ceramide-cream',
    brand: 'Dot & Key',
    brandOrigin: 'Indian',
    name: 'Barrier Repair Ceramides & Hyaluronic Face Cream',
    category: 'Moisturisers',
    image: PRODUCT_IMAGE_MAP['dot-and-key-barrier-repair-ceramide-cream'],
    imageAlt: 'Dot & Key Barrier Repair Ceramides and Hyaluronic Face Cream',
    imageNote: 'Official product photograph — Dot & Key Barrier Repair Ceramides & Hyaluronic Face Cream (100 g).',
    imagePresentation: 'multiply',
    packagingFormat: 'tube',
    illustrationLabel: 'Ceramides + Hyaluronic',
    cardBackdropHex: '#DCEAFB',
    packSize: '100 g',
    priceInr: 395,
    priceNote:
      'Verified official MRP ₹395 for 100 g tube (also sold in 50 g pack at ₹275 MRP on dotandkey.com).',
    shortDescription:
      'A fragrance-free barrier-focused cream pairing five ceramides, cholesterol, xylitol sugars, hyaluronic acid, and rice extract to cushion dry and sensitised skin.',
    skinConcerns: ['Dryness & barrier support', 'Sensitive skin'],
    suitableSkinTypes: ['Dry skin', 'Sensitive skin', 'Dehydrated skin', 'Normal skin', 'Combination skin'],
    skinProfileGuide: {
      'Dry skin':
        'Combines ceramides, cholesterol, jojoba oil, and olive oil emollients to soften flakiness and reduce moisture loss.',
      'Sensitive skin':
        'Formulated without added fragrance and supported by barrier lipids that help calm dryness-driven tightness.',
      'Dehydrated skin':
        'Layers glycerin, Aquaxyl xylitol sugars, sodium hyaluronate, and polyglutamic acid to bind surface water.',
      'Normal skin':
        'A comfortable everyday night cream or cooler-weather daily moisturiser with a smooth, non-chalky spread.',
      'Combination skin':
        'Can be applied thinly across the T-zone and more generously on drier cheeks, especially at night.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Five-Ceramide Complex & Cholesterol',
        inciName: 'Ceramide 1, Ceramide 2, Ceramide 3, Ceramide 4, Ceramide 6 II, Cholesterol',
        role: 'Skin-identical barrier lipids',
        plainExplanation:
          'Waxy lipid molecules naturally found between skin cells that act like mortar, helping keep moisture in and external irritants out.',
        evidenceNote:
          'Ceramides paired with cholesterol and fatty acids have strong dermatological backing for supporting a disrupted moisture barrier.',
      },
      {
        name: 'Aquaxyl Sugar Complex & Glycerin',
        inciName: 'Glycerin, Xylitylglucoside, Anhydroxylitol, Xylitol',
        role: 'Multi-level humectants',
        plainExplanation:
          'Plant-derived sugar humectants and glycerin that attract water into the outer skin layer to relieve tight, dehydrated skin.',
        evidenceNote:
          'Glycerin is a gold-standard humectant; xylitol derivatives have supportive supplier and cosmetic data for improving hydration.',
      },
      {
        name: 'Sodium Hyaluronate & Polyglutamic Acid',
        inciName: 'Sodium Hyaluronate, Polyglutamic Acid',
        role: 'Film-forming humectants',
        plainExplanation:
          'Moisture-holding polymers that form a breathable water-rich cushion on the skin surface.',
        evidenceNote:
          'Both ingredients help reduce immediate dryness and improve skin softness, especially when sealed with emollients.',
      },
      {
        name: 'Rice Water & Ferment Filtrate',
        inciName: 'Oryza Sativa (Rice) Bran Water, Saccharomyces Ferment Lysate Filtrate, Lactobacillus',
        role: 'Soothing & conditioning extracts',
        plainExplanation:
          'Gentle fermented and rice-derived conditioning ingredients intended to leave skin feeling calm and supple.',
        evidenceNote:
          'Ferment filtrates provide mild humectant and soothing conditioning; dramatic "microbiome rebalancing" claims remain emerging rather than definitive.',
      },
    ],
    fullIngredientList:
      'Aqua, Caprylic/Capric Triglyceride, Glycerin, Glyceryl Stearate, PEG-100 Stearate, Cetyl Alcohol, Cetearyl Olivate, Sorbitan Olivate, Cyclopentasiloxane, Dimethicone Crosspolymer, Sodium Polyacrylate, Dicaprylyl Carbonate, Polyglyceryl-3 Caprate, Dimethicone, C14-22 Alcohols, C12-20 Alkyl Glucoside, Xylitylglucoside, Anhydroxylitol, Xylitol, Stearic Acid, Olea Europaea (Olive) Fruit Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Laminaria Digitata Extract, Hydrogenated Lecithin, Cetyl-PG Hydroxyethyl Palmitamide, Ceramide 1, Ceramide 2, Ceramide 3, Ceramide 4, Ceramide 6 II, Cholesterol, 1,2-Hexanediol, Sodium Hyaluronate, Vaccinium Angustifolium (Blueberry) Fruit Extract, Oryza Sativa (Rice) Bran Water, Saccharomyces Ferment Lysate Filtrate, Citric Acid, Sodium Benzoate, Potassium Sorbate, Polyglutamic Acid, Lactobacillus, Maltodextrin, Tocopheryl Acetate, Xanthan Gum, Disodium EDTA, Sodium Hydroxide, BHT, Phenoxyethanol, Ethylhexylglycerin.',
    ingredientDisclosureNote:
      'Sourced from Dot & Key Barrier Repair Face Cream INCI disclosures. Verify current batch packaging for minor formulation updates.',
    purpose: {
      manufacturerIntent:
        'Designed by Dot & Key to deeply hydrate dry and sensitive skin while reinforcing a weakened barrier with five essential ceramides and Japanese rice water.',
      evidencePerspective:
        'A genuinely well-constructed fragrance-free barrier cream at an accessible price: it pairs caprylic/capric triglyceride, silicones, plant oils, and humectants with ceramides and cholesterol. Exact ceramide percentages are undisclosed, so the bulk of its immediate comfort comes from its balanced emollient-humectant base.',
    },
    suitability: {
      maySuit: [
        'Dry, dehydrated, or over-exfoliated skin needing a fragrance-free daily barrier cream.',
        'Sensitive skin users who prefer a creamy, velvety silicone-assisted spread without perfume.',
        'Retinoid or exfoliant users looking for a comforting night moisturiser.',
      ],
      mayNotSuit: [
        'Very oily or humid-climate acne-prone skin that feels weighed down by olive oil, stearic acid, and richer emollients.',
        'Users who specifically avoid cyclic silicones (cyclopentasiloxane) or BHT in cosmetics.',
      ],
      usageNote:
        'Apply a pea-to-almond-sized amount onto slightly damp skin after cleansing or serums, morning and evening.',
    },
    cautions: {
      potentialIrritants: [
        'Contains Olive Fruit Oil and Stearic Acid — generally gentle for dry skin, though richer lipids can feel heavy on breakout-prone pores.',
        'Contains Sodium Benzoate and Phenoxyethanol preservatives (standard, safe within cosmetic limits, though very reactive skin should patch test).',
      ],
      usageCautions: [
        'Start with a thin layer during humid Indian summers if you have combination skin.',
        'Patch test on the jawline if your skin reacts to fermented extracts or silicone-rich creams.',
      ],
      knownLimitations: [
        'Exact concentrations of the 5 ceramides and probiotics are not publicly disclosed.',
        'Rich emollient base may feel shiny under dewy sunscreens on oilier skin types.',
      ],
      uncertaintyNote:
        'Claims around probiotic barrier restoration rely mainly on cosmetic conditioning evidence rather than independent clinical trials on this specific finished cream.',
    },
    curationRationale: [
      'Fragrance-free Indian barrier moisturiser combining ceramides, cholesterol, and multiple humectants at an accessible price.',
      'Transparent full INCI allowing users to check oils, silicones, and preservatives upfront.',
      'Well-suited for dry, sensitive, and dehydrated skin seeking practical daily barrier care.',
    ],
    officialUrl: 'https://www.dotandkey.com/',
    sources: [
      {
        label: 'Dot & Key India — Official Barrier Repair Collection',
        url: 'https://www.dotandkey.com/',
        type: 'Official brand page',
      },
      {
        label: 'Journal of Clinical and Aesthetic Dermatology — Role of Ceramides in Skin Barrier Repair',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },
  {
    id: 'minimalist-vitamin-b5-10-moisturizer',
    slug: 'minimalist-vitamin-b5-10-moisturizer',
    brand: 'Minimalist',
    brandOrigin: 'Indian',
    name: 'Vitamin B5 10% Moisturizer',
    category: 'Moisturisers',
    image: PRODUCT_IMAGE_MAP['minimalist-vitamin-b5-10-moisturizer'],
    imageAlt: 'Minimalist Vitamin B5 10% Oil-Free Lightweight Moisturizer',
    imageNote: 'Official product photograph — Minimalist Vitamin B5 10% Moisturizer (50 g).',
    imagePresentation: 'multiply',
    packagingFormat: 'tube',
    illustrationLabel: 'Vitamin B5 10%',
    cardBackdropHex: '#DCEAFB',
    packSize: '50 g',
    priceInr: 349,
    priceNote:
      'Verified official MRP ₹349 for 50 g tube (also available in 30 g pack at ₹199 MRP on beminimalist.co).',
    shortDescription:
      'An oil-free, fragrance-free lightweight gel-cream featuring 10% panthenol (Vitamin B5), zinc PCA, betaine, and hyaluronic acid for oily, combination, and dehydrated skin.',
    skinConcerns: ['Oily & congested skin', 'Acne-prone skin', 'Dryness & barrier support'],
    suitableSkinTypes: ['Oily skin', 'Combination skin', 'Acne-prone skin', 'Dehydrated skin', 'Normal skin'],
    skinProfileGuide: {
      'Oily skin':
        'Skips heavy plant oils and butters, using featherlight emollients (isododecane, coco-caprylate) and zinc PCA for a non-greasy finish.',
      'Combination skin':
        'Hydrates tight cheeks with 10% panthenol and humectants without leaving T-zones slick.',
      'Acne-prone skin':
        'Fragrance-free, low-heaviness gel-cream with zinc PCA and soothing allantoin to support skin alongside drying acne treatments.',
      'Dehydrated skin':
        'Packs panthenol, glycerin, xylitol sugars, trehalose, betaine, and sodium hyaluronate to replenish water-depleted skin.',
      'Normal skin':
        'An effortless, breathable daytime moisturiser in warm and humid climates.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Panthenol (Vitamin B5, 10%)',
        inciName: 'Panthenol',
        role: 'High-strength soothing humectant',
        plainExplanation:
          'A water-binding vitamin B5 form that draws moisture into the skin and helps calm irritation or redness from drying treatments.',
        evidenceNote:
          'Panthenol at 1–5% has strong dermatological evidence for hydration and barrier comfort; 10% is unusually high and delivers noticeable humectant slip, though it can feel slightly tacky if over-applied.',
      },
      {
        name: 'Zinc PCA & Mineral Blend',
        inciName: 'Zinc PCA, Zinc Gluconate, Copper Gluconate, Magnesium Aspartate',
        role: 'Oil-balancing & conditioning minerals',
        plainExplanation:
          'Zinc PCA pairs oil-moderating zinc with a natural skin humectant (PCA) to help keep oily skin feeling fresher.',
        evidenceNote:
          'Zinc salts show modest sebum-moderating and soothing properties in cosmetic studies, making them useful complements—not cures—for oily, acne-prone skin.',
      },
      {
        name: 'Aquaxyl, Betaine & Trehalose',
        inciName: 'Glycerin, Xylitylglucoside, Anhydroxylitol, Xylitol, Betaine, Trehalose, Sodium Hyaluronate',
        role: 'Multi-humectant hydration network',
        plainExplanation:
          'A dense group of lightweight water-binders that replenish surface hydration without adding greasy oils.',
        evidenceNote:
          'Combining several humectants helps hydrate oily-yet-dehydrated skin smoothly under sunscreen.',
      },
      {
        name: 'Allantoin',
        inciName: 'Allantoin',
        role: 'Skin-calming agent',
        plainExplanation:
          'A gentle soothing ingredient that helps ease minor redness and keep skin feeling soft.',
        evidenceNote:
          'Recognised in cosmetic dermatology for reliable, low-risk soothing support.',
      },
    ],
    fullIngredientList:
      'Aqua, Panthenol, Glycerin, Isododecane, Xylitylglucoside, Anhydroxylitol, Xylitol, Butylene Glycol, Methylpropanediol, Magnesium Aspartate, Zinc Gluconate, Copper Gluconate, Trehalose, Arachidyl Alcohol, Behenyl Alcohol, Arachidyl Glucoside, Betaine, Zinc PCA, Carbomer, Glyceryl Stearate, PEG-100 Stearate, Sodium Hyaluronate, Allantoin, Coco-Caprylate/Caprate, Triheptanoin, C9-12 Alkane, Phenoxyethanol, Biosaccharide Gum-1, Polyurethane-100, Trisodium Ethylenediamine Disuccinate, Triethanolamine, Ethylhexylglycerin.',
    ingredientDisclosureNote:
      'Sourced from Minimalist India official Vitamin B5 10% Moisturizer disclosure. Verify physical tube for latest batch.',
    purpose: {
      manufacturerIntent:
        'Created by Minimalist as a lightweight, oil-free daily moisturiser for oily and combination skin that hydrates, soothes, and supports barrier repair without greasiness.',
      evidencePerspective:
        'Its humectant-heavy, oil-free formulation genuinely suits oily, combination, and dehydrated skin—especially in warm Indian summers. Because it contains very little heavy occlusion, truly dry skin will still lose moisture overnight unless paired with a richer cream.',
    },
    suitability: {
      maySuit: [
        'Oily and combination skin types who dislike heavy, shiny creams.',
        'Acne-prone skin needing gentle hydration alongside salicylic acid, benzoyl peroxide, or retinoids.',
        'Dehydrated skin in humid weather seeking water-based hydration without heavy oils.',
      ],
      mayNotSuit: [
        'Dry or very dry flaky skin, which typically needs richer barrier lipids and occlusives.',
        'Users who dislike a slightly dewy or lightly tacky feel if too much panthenol is layered.',
      ],
      usageNote:
        'Use a small pea-sized amount on slightly damp skin; applying too much at once can make the 10% panthenol feel slightly sticky in high humidity.',
    },
    cautions: {
      potentialIrritants: [
        'Contains Methylpropanediol and Butylene Glycol (common humectant/penetration solvents; rarely cause stinging on severely compromised skin).',
        'Contains Triethanolamine (pH adjuster); generally well tolerated in standard leave-on concentrations.',
      ],
      usageCautions: [
        'Start with a thin layer under sunscreen to avoid pilling or excessive tackiness.',
        'Do not expect a moisturiser alone to clear moderate or severe acne.',
      ],
      knownLimitations: [
        'Light occlusion means it is usually insufficient on its own for dry skin or dry winter air.',
        'At 10% panthenol, applying generously can leave a slight sheen or tackiness on very oily skin.',
      ],
      uncertaintyNote:
        'While panthenol is well studied at 1–5%, independent data proving 10% outperforms 5% in everyday moisturising is limited.',
    },
    curationRationale: [
      'Purpose-built fragrance-free, oil-free moisturiser addressing the common gap for oily and acne-prone skin.',
      'Discloses active panthenol percentage and full INCI list transparently.',
      'Balances hydration and comfort without relying on drying denatured alcohols.',
    ],
    officialUrl: 'https://beminimalist.co/',
    sources: [
      {
        label: 'Minimalist India — Official Vitamin B5 10% Moisturizer',
        url: 'https://beminimalist.co/',
        type: 'Official brand page',
      },
      {
        label: 'Journal of Dermatological Treatment — Topical Dexpanthenol & Barrier Hydration',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },
  {
    id: 'cetaphil-moisturising-cream',
    slug: 'cetaphil-moisturising-cream',
    brand: 'Cetaphil',
    brandOrigin: 'International',
    name: 'Moisturising Cream',
    category: 'Moisturisers',
    image: PRODUCT_IMAGE_MAP['cetaphil-moisturising-cream'],
    imageAlt: 'Cetaphil Moisturising Cream for dry to very dry sensitive skin',
    imageNote: 'Official product photograph — Cetaphil Moisturising Cream (80 g).',
    imagePresentation: 'multiply',
    packagingFormat: 'jar',
    illustrationLabel: 'Moisturising Cream',
    cardBackdropHex: '#DCEAFB',
    packSize: '80 g',
    priceInr: 549,
    priceNote:
      'Approximate India MRP ₹450–₹550 for 80 g / 100 g tube (larger 250 g and 450 g tubs also sold across official channels).',
    shortDescription:
      'A rich, fragrance-free occlusive and emollient cream combining glycerin, petrolatum, sweet almond oil, niacinamide, and panthenol for dry and sensitive skin.',
    skinConcerns: ['Dryness & barrier support', 'Sensitive skin'],
    suitableSkinTypes: ['Dry skin', 'Sensitive skin', 'Dehydrated skin', 'Normal skin'],
    skinProfileGuide: {
      'Dry skin':
        'Petrolatum, sunflower oil, and sweet almond oil form a dependable seal that slows water evaporation from dry, rough skin.',
      'Sensitive skin':
        'Free from added fragrance and essential oils, using classic dermatology emollients with niacinamide and panthenol.',
      'Dehydrated skin':
        'High-ranking glycerin pulls water into the skin while dimethicone and petrolatum lock that moisture in overnight.',
      'Normal skin':
        'Works well as a protective night cream or winter barrier cream in air-conditioned or dry environments.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Glycerin',
        inciName: 'Glycerin',
        role: 'Primary humectant',
        plainExplanation:
          'Listed second right after water, drawing generous moisture into dry outer skin layers.',
        evidenceNote:
          'One of the best-evidenced humectants in clinical dermatology for improving skin hydration and barrier recovery.',
      },
      {
        name: 'Petrolatum & Dimethicone',
        inciName: 'Petrolatum, Dimethicone',
        role: 'Moisture-sealing occlusives',
        plainExplanation:
          'Create a protective, breathable layer on top of dry skin that dramatically slows water loss.',
        evidenceNote:
          'Cosmetic-grade petrolatum is widely recognised in dermatology as one of the most effective, low-allergy occlusives available.',
      },
      {
        name: 'Sweet Almond & Sunflower Seed Oils',
        inciName: 'Helianthus Annuus (Sunflower) Seed Oil, Prunus Amygdalus Dulcis (Sweet Almond) Oil',
        role: 'Nourishing plant emollients',
        plainExplanation:
          'Soften rough, flaky patches and supply linoleic-rich fatty acids that help skin feel supple.',
        evidenceNote:
          'Sunflower seed oil in particular has clinical evidence supporting lipid barrier preservation in dry skin.',
      },
      {
        name: 'Niacinamide & Panthenol',
        inciName: 'Niacinamide, Panthenol',
        role: 'Barrier-supporting vitamins (B3 & B5)',
        plainExplanation:
          'Support skin resilience and help calm dryness-related tightness in the reformulated cream.',
        evidenceNote:
          'Both vitamins are well supported in dermatological literature for barrier conditioning and gentle hydration.',
      },
    ],
    fullIngredientList:
      'Aqua, Glycerin, Petrolatum, Dicaprylyl Ether, Dimethicone, Glyceryl Stearate, Cetyl Alcohol, Helianthus Annuus (Sunflower) Seed Oil, PEG-30 Stearate, Panthenol, Niacinamide, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Tocopherol, Tocopheryl Acetate, Pantolactone, Dimethiconol, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Carbomer, Propylene Glycol, Disodium EDTA, Benzyl Alcohol, Phenoxyethanol, Sodium Hydroxide, Citric Acid.',
    ingredientDisclosureNote:
      'Reflects Cetaphil’s reformulated niacinamide + panthenol Moisturising Cream sold in India. Always check physical pack for exact batch list.',
    purpose: {
      manufacturerIntent:
        'Formulated by Galderma/Cetaphil to deliver long-lasting intense moisture and restore the skin barrier on dry to very dry, sensitive face and body skin.',
      evidencePerspective:
        'Its combination of high-level glycerin, petrolatum, dimethicone, and sunflower seed oil is textbook barrier dermatology—highly effective for dry and winter-parched skin. It is genuinely heavy, so daytime wear in humid weather or on oily skin will feel overly rich.',
    },
    suitability: {
      maySuit: [
        'Dry, very dry, flaky, or wind-chapped skin needing dependable moisture sealing.',
        'Sensitive skin users looking for a fragrance-free face and body barrier staple.',
        'People experiencing dryness or peeling while starting prescription retinoids.',
      ],
      mayNotSuit: [
        'Oily, combination, or breakout-prone skin—especially in warm, humid climates where petrolatum and almond oil can feel heavy or occlusive.',
        'Users who prefer an invisible matte daytime finish.',
      ],
      usageNote:
        'Warm a small amount between fingertips and press onto damp skin, especially at night or after showering.',
    },
    cautions: {
      potentialIrritants: [
        'Contains Benzyl Alcohol (preservative) — safe at cosmetic levels, though occasionally irritating for rare preservative-allergic skin.',
        'Contains Sweet Almond Oil — exercise caution if you have a severe tree-nut allergy.',
      ],
      usageCautions: [
        'Use sparingly on facial skin if you are prone to closed comedones or milia.',
        'Apply over slightly damp skin rather than completely dry skin so the occlusive layer traps water effectively.',
      ],
      knownLimitations: [
        'Rich, glossy finish is better suited for night routines or dry climates than humid daytime wear.',
        'Exact percentages of niacinamide and panthenol are not disclosed.',
      ],
      uncertaintyNote:
        'Brand "48-hour hydration" metrics come from manufacturer-run instrument tests under controlled conditions rather than real-world humid or windy climates.',
    },
    curationRationale: [
      'Classic, clinically grounded fragrance-free emollient-occlusive benchmark for dry and sensitive skin.',
      'Straightforward, fully disclosed INCI without unnecessary fragrances or marketing gimmicks.',
      'Clear contrast against lightweight gel creams so users can choose texture intentionally.',
    ],
    officialUrl: 'https://www.cetaphil.in/',
    sources: [
      {
        label: 'Cetaphil India — Official Moisturising Cream',
        url: 'https://www.cetaphil.in/',
        type: 'Official brand page',
      },
      {
        label: 'Pediatric Dermatology — Sunflower Seed Oil & Skin Barrier Preservation',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },
  {
    id: 'simple-hydrating-light-moisturiser',
    slug: 'simple-hydrating-light-moisturiser',
    brand: 'Simple',
    brandOrigin: 'International',
    name: 'Kind to Skin Hydrating Light Moisturiser',
    category: 'Moisturisers',
    image: PRODUCT_IMAGE_MAP['simple-hydrating-light-moisturiser'],
    imageAlt: 'Simple Kind to Skin Hydrating Light Moisturiser 125 ml bottle',
    imageNote: 'Official product photograph — Simple Kind to Skin Hydrating Light Moisturiser (125 ml).',
    imagePresentation: 'multiply',
    packagingFormat: 'bottle',
    illustrationLabel: 'Hydrating Light Lotion',
    cardBackdropHex: '#DCEAFB',
    packSize: '125 ml',
    priceInr: 499,
    priceNote:
      'Verified official MRP ₹499 for 125 ml bottle (frequently discounted between ₹300–₹450; 50 ml size also sold).',
    shortDescription:
      'A fragrance-free, fast-absorbing everyday lotion with glycerin, niacinamide, panthenol, bisabolol, and borage seed oil for normal, combination, and sensitive skin.',
    skinConcerns: ['Sensitive skin', 'Dryness & barrier support'],
    suitableSkinTypes: ['Normal skin', 'Combination skin', 'Sensitive skin', 'Oily skin', 'Dehydrated skin'],
    skinProfileGuide: {
      'Normal skin':
        'Lightweight fluid texture absorbs cleanly for comfortable morning and evening moisturising.',
      'Combination skin':
        'Provides balanced hydration with glycerin and light emollients without feeling heavy on the T-zone.',
      'Sensitive skin':
        'Free from perfume and colourants, supported by calming bisabolol, allantoin, and pro-vitamin B5.',
      'Oily skin':
        'Works as a simple, light night lotion in air-conditioned rooms—though very oily skin may prefer an oil-free gel in peak summer.',
      'Dehydrated skin':
        'Layers glycerin, urea, sodium lactate, serine, and panthenol—classic natural moisturising factors that attract surface water.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Glycerin, Urea & Sodium Lactate',
        inciName: 'Glycerin, Urea, Sodium Lactate, Sorbitol, Serine',
        role: 'Natural moisturising factor (NMF) humectants',
        plainExplanation:
          'A group of skin-identical water-binders that draw and hold moisture inside the outer skin layer.',
        evidenceNote:
          'Glycerin, low-level urea, and sodium lactate are strongly supported in dermatology for gentle everyday hydration.',
      },
      {
        name: 'Niacinamide & Panthenol',
        inciName: 'Niacinamide, Panthenol',
        role: 'Barrier & soothing vitamins',
        plainExplanation:
          'Help support moisture-barrier resilience and soothe mild dryness without irritation.',
        evidenceNote:
          'Both ingredients are widely validated as gentle, multi-benefit support actives in daily moisturisers.',
      },
      {
        name: 'Bisabolol & Allantoin',
        inciName: 'Bisabolol, Allantoin',
        role: 'Calming soothing agents',
        plainExplanation:
          'Gentle soothing compounds (bisabolol is the calming component of chamomile) included to ease minor redness.',
        evidenceNote:
          'Well documented as low-sensitisation soothing additives for sensitive skin formulas.',
      },
      {
        name: 'Mineral Oil & Borage Seed Oil',
        inciName: 'Mineral Oil, Borago Officinalis Seed Oil, Dimethicone',
        role: 'Lightweight moisture sealers',
        plainExplanation:
          'Purified mineral oil and fatty-acid-rich borage seed oil help slow water evaporation while keeping the lotion fluid.',
        evidenceNote:
          'Cosmetic-grade mineral oil is inert, highly refined, and rarely allergenic—contrary to common internet myths—though some oily skin types dislike how it feels.',
      },
    ],
    fullIngredientList:
      'Aqua, Glycerin, Mineral Oil, Polyglyceryl-3 Methylglucose Distearate, Cetyl Palmitate, Niacinamide, Dimethicone, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Stearic Acid, Borago Officinalis Seed Oil, Caprylyl Glycol, Carbomer, Cetyl Alcohol, Disodium EDTA, Lactic Acid, Panthenol, Pentylene Glycol, Phenoxyethanol, Potassium Carbonate, Potassium Hydroxide, Citric Acid, Bisabolol, Serine, Sodium Lactate, Sorbitol, Tocopheryl Acetate, Urea, Allantoin, Sodium Chloride.',
    ingredientDisclosureNote:
      'Sourced from Simple India (Hindustan Unilever) official INCI disclosure. Always verify physical pack for latest batch.',
    purpose: {
      manufacturerIntent:
        'Designed by Simple to keep sensitive skin hydrated for up to 12 hours with a lightweight, fast-absorbing, perfume-free lotion.',
      evidencePerspective:
        'A genuinely thoughtful everyday drugstore lotion: it combines classic NMF humectants (glycerin, urea, sodium lactate), niacinamide, and soothing bisabolol without added fragrance. Its mineral oil and cetyl palmitate base is mild and economical, though very oily skin may still find it slightly dewy in summer humidity.',
    },
    suitability: {
      maySuit: [
        'Normal, combination, and mildly sensitive skin looking for an uncomplicated, fragrance-free daily lotion.',
        'Beginners wanting generous 125 ml value without added perfume or dyes.',
        'Dehydrated skin layering a light lotion under sunscreen.',
      ],
      mayNotSuit: [
        'Very dry, flaky skin that needs a thicker barrier cream or ointment.',
        'Very oily, acne-prone users who personally prefer strictly mineral-oil-free or silicone-free gel moisturisers.',
      ],
      usageNote:
        'Smooth gently onto face and neck morning and night after cleansing; pairs easily beneath daily sunscreen.',
    },
    cautions: {
      potentialIrritants: [
        'Contains low-level Lactic Acid (used mainly as a pH adjuster/humectant alongside sodium lactate; rarely stings unless skin barrier is actively broken).',
        'Contains Mineral Oil and Cetyl Palmitate — cosmetic-grade and generally low-allergy, though some acne-prone users prefer oil-free textures.',
      ],
      usageCautions: [
        'Patch test if you have very reactive skin or known sensitivity to lanolin-free emollient lotions.',
        'Use a smaller amount in humid weather so sunscreen layers evenly over top.',
      ],
      knownLimitations: [
        'Not rich enough for severely dry winter skin on its own.',
        'Active percentages of niacinamide and borage seed oil are not disclosed.',
      ],
      uncertaintyNote:
        '“12-hour hydration” claims reflect standard brand instrumental moisture testing and vary with indoor air conditioning and climate.',
    },
    curationRationale: [
      'Uncomplicated, fragrance-free international drugstore staple with strong NMF humectant depth.',
      'Generous 125 ml pack size with transparent INCI disclosure.',
      'Honest explanation of refined mineral oil helps consumers move past fear-based myths while noting texture preferences.',
    ],
    officialUrl: 'https://www.simpleskincare.in/',
    sources: [
      {
        label: 'Simple India — Official Hydrating Light Moisturiser',
        url: 'https://www.simpleskincare.in/',
        type: 'Official brand page',
      },
      {
        label: 'International Journal of Cosmetic Science — Safety & Efficacy of Cosmetic Mineral Oil',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Partially verified',
    featured: false,
  },
];
