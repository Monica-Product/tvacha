import { Product } from '../types/skincare';
import { PRODUCT_IMAGE_MAP } from './productImages';
import { EXPANDED_CLEANSERS_AND_MOISTURISERS } from './catalogCleansersMoisturisers';
import { EXPANDED_SUNSCREENS_AND_SERUMS } from './catalogSunscreensSerums';

const CORE_PRODUCTS: Product[] = [
  {
    id: 'cetaphil-gentle-skin-cleanser',
    slug: 'cetaphil-gentle-skin-cleanser',
    brand: 'Cetaphil',
    brandOrigin: 'International',
    name: 'Gentle Skin Cleanser',
    category: 'Cleansers',
    image: PRODUCT_IMAGE_MAP['cetaphil-gentle-skin-cleanser'],
    imageAlt: 'Cetaphil Gentle Skin Cleanser 236 ml official pump bottle with blue collar',
    imageNote: 'Official product photograph sourced from Cetaphil India (236 ml pump bottle).',
    imagePresentation: 'multiply',
    packagingFormat: 'pump',
    illustrationLabel: 'Gentle Cleanser',
    cardBackdropHex: '#B8D1E2',
    packSize: '236 ml',
    priceInr: 749,
    priceNote:
      'Approximate India MRP for 236 ml pump (typically ₹730–₹799 across official channels; smaller 118 ml / 125 ml pack also sold).',
    shortDescription:
      'A non-foaming, fragrance-free lotion cleanser formulated with glycerin, panthenol, and niacinamide for dry to normal, sensitive skin.',
    skinConcerns: ['Sensitive skin', 'Dryness & barrier support'],
    suitableSkinTypes: ['Dry skin', 'Normal skin', 'Sensitive skin', 'Dehydrated skin'],
    skinProfileGuide: {
      'Dry skin':
        'Non-foaming lotion base with glycerin and fatty alcohol (cetearyl alcohol) cleans gently without stripping surface lipids.',
      'Normal skin':
        'A calm, low-irritation morning cleanse that preserves comfortable skin balance.',
      'Sensitive skin':
        'Minimalist 10-ingredient, fragrance-free formula avoids harsh foaming sulfates that often trigger stinging.',
      'Dehydrated skin':
        'Glycerin and panthenol help cushion water-depleted skin so it feels softer rather than tight after rinsing.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Glycerin',
        inciName: 'Glycerin',
        role: 'Humectant',
        plainExplanation:
          'A classic hydrating ingredient that attracts water to the outer skin layer, helping skin feel less tight after rinsing.',
        evidenceNote:
          'Extensively studied in dermatology as a reliable humectant that supports stratum corneum hydration.',
      },
      {
        name: 'Niacinamide',
        inciName: 'Niacinamide',
        role: 'Barrier-supporting vitamin (B3)',
        plainExplanation:
          'A form of vitamin B3 included to help support the moisture barrier during cleansing.',
        evidenceNote:
          'Leave-on niacinamide has strong evidence for barrier support; in a rinse-off cleanser, contact time is brief so effects are milder.',
      },
      {
        name: 'Panthenol',
        inciName: 'Panthenol',
        role: 'Soothing humectant (Pro-Vitamin B5)',
        plainExplanation:
          'A gentle moisture-binding ingredient that helps soften skin and reduce dryness after washing.',
        evidenceNote:
          'Well documented as a well-tolerated humectant and skin-conditioning agent across sensitive skin formulations.',
      },
      {
        name: 'Sodium Cocoyl Isethionate',
        inciName: 'Sodium Cocoyl Isethionate',
        role: 'Mild cleansing surfactant',
        plainExplanation:
          'A gentle cleansing agent that lifts light surface oil and impurities without producing heavy foam.',
        evidenceNote:
          'Widely regarded in cosmetic chemistry as milder on barrier lipids than harsher sulfate surfactants such as SLS.',
      },
    ],
    fullIngredientList:
      'Aqua, Glycerin, Cetearyl Alcohol, Panthenol, Niacinamide, Pantolactone, Xanthan Gum, Sodium Cocoyl Isethionate, Sodium Benzoate, Citric Acid.',
    ingredientDisclosureNote:
      'Reflects Cetaphil’s reformulated niacinamide + panthenol formula sold in India. Always confirm the batch label on physical packaging.',
    purpose: {
      manufacturerIntent:
        'Designed by Galderma/Cetaphil to gently cleanse dry to normal, sensitive skin while preserving the natural moisture barrier and minimising tightness or irritation.',
      evidencePerspective:
        'Its minimal 10-ingredient structure avoids added fragrance and harsh foaming agents. The lotion base with glycerin and fatty alcohol (cetearyl alcohol) is consistent with low-irritation cleansing, though its gentle surfactants will not thoroughly remove heavy waterproof makeup or tenacious water-resistant sunscreens on their own.',
    },
    suitability: {
      maySuit: [
        'People with dry, easily irritated, or barrier-compromised skin who feel tight after foaming face washes.',
        'Morning cleansing or gentle second cleansing after an oil or micellar remover.',
        'Beginners looking for a straightforward, fragrance-free daily cleanser.',
      ],
      mayNotSuit: [
        'Very oily skin types who prefer a squeaky-clean or foaming rinse-off feel.',
        'Users relying on a single cleanser to remove heavy water-resistant sunscreen or long-wear makeup.',
      ],
      usageNote:
        'Can be massaged onto damp skin and rinsed with lukewarm water, or wiped off gently with a soft damp cloth per brand instructions.',
    },
    cautions: {
      potentialIrritants: [
        'Contains Cetearyl Alcohol (a non-drying fatty alcohol used as an emollient; generally gentle, though rare individual sensitivities occur).',
        'Contains Sodium Benzoate (a common preservative; occasionally stings very reactive skin around the eye area).',
      ],
      usageCautions: [
        'If wearing water-resistant sunscreen or makeup, pair with a dedicated first cleanser in the evening.',
        'Patch test on the jawline or inner forearm if you have a history of contact dermatitis.',
      ],
      knownLimitations: [
        'Short rinse-off contact time limits how much active benefit niacinamide and panthenol can deliver compared to leave-on moisturisers.',
        'Leaves a slight conditioning film that some oily-skin users dislike.',
      ],
      uncertaintyNote:
        'Independent comparative clinical trials against other mild lotion cleansers are limited; real-world comfort depends heavily on personal preference and skin barrier state.',
    },
    curationRationale: [
      'Complete, concise 10-ingredient INCI list openly disclosed on official channels.',
      'Free from added fragrance and essential oils, reducing avoidable sensitisation triggers.',
      'Transparent, well-understood surfactant and humectant base without exaggerated claims.',
    ],
    officialUrl: 'https://www.cetaphil.in/products/cleansers/gentle-skin-cleanser/8906005274105.html',
    sources: [
      {
        label: 'Cetaphil India — Official Gentle Skin Cleanser Page',
        url: 'https://www.cetaphil.in/products/cleansers/gentle-skin-cleanser/8906005274105.html',
        type: 'Official brand page',
      },
      {
        label: 'Cosmetic Ingredient Review — Safety Assessment of Glycerin & Fatty Alcohols',
        url: 'https://www.cir-safety.org/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Verified',
    featured: true,
  },
  {
    id: 'minimalist-salicylic-lha-2-cleanser',
    slug: 'minimalist-salicylic-lha-2-cleanser',
    brand: 'Minimalist',
    brandOrigin: 'Indian',
    name: 'Salicylic Acid + LHA 2% Cleanser',
    category: 'Cleansers',
    image: PRODUCT_IMAGE_MAP['minimalist-salicylic-lha-2-cleanser'],
    imageAlt: 'Minimalist Salicylic Acid + LHA 02% Cleanser 100 ml official bottle',
    imageNote: 'Official product photograph sourced from Minimalist India (100 ml bottle).',
    imagePresentation: 'multiply',
    packagingFormat: 'bottle',
    illustrationLabel: 'Salicylic + LHA 2%',
    cardBackdropHex: '#B5C9AD',
    packSize: '100 ml',
    priceInr: 299,
    priceNote: 'Verified official MRP ₹299 for 100 ml (frequently listed at ₹284 on beminimalist.co).',
    shortDescription:
      'A fragrance-free foaming gel cleanser pairing salicylic acid (BHA), capryloyl salicylic acid (LHA), and zinc PCA for oily and congested skin.',
    skinConcerns: ['Oily & congested skin', 'Acne-prone skin'],
    suitableSkinTypes: ['Oily skin', 'Combination skin', 'Acne-prone skin'],
    skinProfileGuide: {
      'Oily skin':
        'Salicylic acid and zinc PCA lift excess surface sebum and help keep shiny T-zones fresher without sulfate harshness.',
      'Combination skin':
        'Gentle foaming base removes T-zone oil while panthenol and oat extract limit cheek tightness.',
      'Acne-prone skin':
        'Rinse-off 2% salicylic acid + LHA loosens pore congestion with far lower irritation risk than daily leave-on acids.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Salicylic Acid (BHA)',
        inciName: 'Salicylic Acid',
        role: 'Oil-soluble exfoliant',
        plainExplanation:
          'An oil-soluble acid that helps loosen excess sebum and dead skin buildup inside pores.',
        evidenceNote:
          'Well supported in dermatology for comedonal congestion (blackheads and whiteheads); wash-off delivery reduces irritation risk compared to leave-on acids.',
      },
      {
        name: 'Capryloyl Salicylic Acid (LHA)',
        inciName: 'Capryloyl Salicylic Acid',
        role: 'Surface exfoliating derivative',
        plainExplanation:
          'A slower-penetrating derivative of salicylic acid intended to gently exfoliate the skin’s upper surface.',
        evidenceNote:
          'Supported primarily by cosmetic formulation studies; offers mild keratolytic action with generally good surface tolerability.',
      },
      {
        name: 'Zinc PCA',
        inciName: 'Zinc PCA',
        role: 'Oil-balancing humectant salt',
        plainExplanation:
          'Combines zinc with a skin-hydrating molecule (PCA) to help moderate surface shine without feeling overly harsh.',
        evidenceNote:
          'Laboratory and small clinical studies suggest zinc salts can modestly help regulate sebum; wash-off effects are supportive rather than transformative.',
      },
      {
        name: 'Oat Extract, Panthenol & Allantoin',
        inciName: 'Avena Sativa (Oat) Kernel Extract, Panthenol, Allantoin',
        role: 'Soothing support agents',
        plainExplanation:
          'Calming and moisture-binding ingredients added to cushion the potentially drying feel of exfoliating acids.',
        evidenceNote:
          'Established cosmetic soothing ingredients; helpful for immediate wash comfort.',
      },
    ],
    fullIngredientList:
      'Aqua, Glycerin, Cocamidopropyl Betaine, Propanediol, Sodium Lauroyl Methyl Isethionate, Xylitylglucoside, Anhydroxylitol, Xylitol, PEG-150 Pentaerythrityl Tetrastearate, PEG-120 Methyl Glucose Dioleate, Salicylic Acid, Betaine, Avena Sativa (Oat) Kernel Extract, Pentylene Glycol, Capryloyl Salicylic Acid, Panthenol, Allantoin, Zinc PCA, Sodium PCA, Coco-Glucoside, Glyceryl Oleate, Phenoxyethanol, Ethylhexylglycerin, Trisodium Ethylenediamine Disuccinate, Lactic Acid, Citric Acid, Sodium Citrate, Sodium Hydroxide.',
    ingredientDisclosureNote:
      'Full INCI verified from official Minimalist India disclosures and authorised pharmacy listings.',
    purpose: {
      manufacturerIntent:
        'Formulated to deep-cleanse pores, reduce excess oiliness, and help manage breakouts while avoiding traditional sulfate surfactants.',
      evidencePerspective:
        'Combining sulfate-free surfactants (Sodium Lauroyl Methyl Isethionate, Cocamidopropyl Betaine) with salicylic acid is a sensible, evidence-aligned approach for mild congestion. Because it is rinsed off, it supports clearer pores gradually and cannot replace prescription dermatology treatments for moderate-to-severe acne.',
    },
    suitability: {
      maySuit: [
        'Oily, combination, or breakout-prone skin dealing with clogged pores or excess midday shine.',
        'People who find leave-on salicylic acid serums too irritating and prefer short-contact exfoliation.',
      ],
      mayNotSuit: [
        'Very dry, flaking, or compromised skin barriers.',
        'People already using multiple strong leave-on exfoliants or prescription retinoids twice daily.',
      ],
      usageNote:
        'Start once daily (typically in the evening), massage gently for 30–60 seconds avoiding the eyes, and rinse thoroughly.',
    },
    cautions: {
      potentialIrritants: [
        'Exfoliating acids (Salicylic Acid, LHA, Lactic Acid) can cause dryness, stinging, or peeling if overused.',
        'Contains Cocamidopropyl Betaine, a generally mild surfactant that can occasionally trigger contact allergy in sensitive individuals.',
      ],
      usageCautions: [
        'Avoid direct contact with eyes and mucous membranes.',
        'Pair with a gentle moisturiser and daily broad-spectrum sunscreen when using exfoliating cleansers.',
      ],
      knownLimitations: [
        'Exact split between Salicylic Acid and LHA within the combined 2% claim is not independently published.',
        'Persistent inflammatory or cystic acne warrants evaluation by a qualified dermatologist.',
      ],
      uncertaintyNote:
        'Because rinse-off contact time varies from person to person (15 seconds vs. 60 seconds), exfoliation strength can depend on how you use the cleanser.',
    },
    curationRationale: [
      'Full INCI list and key active concentration openly disclosed by the brand.',
      'Uses milder sulfate-free cleansing surfactants paired with humectants and oat extract.',
      'Accessible price point with straightforward, fragrance-free formulation.',
    ],
    officialUrl: 'https://beminimalist.co/products/salicylic-lha-2-cleanser',
    sources: [
      {
        label: 'Minimalist Official — Salicylic Acid + LHA 2% Cleanser',
        url: 'https://beminimalist.co/products/salicylic-lha-2-cleanser',
        type: 'Official brand page',
      },
      {
        label: 'Journal of Clinical and Aesthetic Dermatology — Salicylic Acid in Acne Care',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Verified',
    featured: false,
  },
  {
    id: 'simple-refreshing-facial-wash',
    slug: 'simple-refreshing-facial-wash',
    brand: 'Simple',
    brandOrigin: 'International',
    name: 'Kind to Skin Refreshing Facial Wash',
    category: 'Cleansers',
    image: PRODUCT_IMAGE_MAP['simple-refreshing-facial-wash'],
    imageAlt: 'Simple Kind to Skin Refreshing Facial Wash 100 ml official green squeeze tube',
    imageNote: 'Official product photograph sourced from Simple Skincare India (100 ml tube).',
    imagePresentation: 'multiply',
    packagingFormat: 'tube',
    illustrationLabel: 'Refreshing Wash',
    cardBackdropHex: '#B5C9AD',
    packSize: '100 ml',
    priceInr: 299,
    priceNote: 'Verified official MRP ₹299 for 100 ml tube on simpleskincare.in (150 ml & 250 ml also available).',
    shortDescription:
      'A soap-free, fragrance-free gel face wash with mild cocamidopropyl betaine, panthenol (Pro-Vitamin B5), and vitamin E.',
    skinConcerns: ['Sensitive skin', 'Oily & congested skin'],
    suitableSkinTypes: [
      'Normal skin',
      'Combination skin',
      'Sensitive skin',
      'Oily skin',
      'Acne-prone skin',
      'Dehydrated skin',
    ],
    skinProfileGuide: {
      'Normal skin':
        'Straightforward, soap-free foaming gel that rinses cleanly without residue.',
      'Combination skin':
        'Balances light oil removal on the T-zone with panthenol and vitamin E so cheeks stay comfortable.',
      'Sensitive skin':
        'Fragrance-free, colour-free, and soap-free daily gel wash designed to minimise common wash-off triggers.',
      'Oily skin':
        'Provides a crisp, clean gel rinse without aggressive stripping or added perfume.',
      'Acne-prone skin':
        'A gentle, non-active daily wash that pairs safely alongside prescription or leave-on acne treatments.',
      'Dehydrated skin':
        'Pro-vitamin B5 (panthenol) and soap-free surfactants help cleanse more gently than classic foaming soaps.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Cocamidopropyl Betaine',
        inciName: 'Cocamidopropyl Betaine',
        role: 'Gentle foaming surfactant',
        plainExplanation:
          'A mild coconut-derived cleansing agent that creates a light, refreshing lather without relying on harsh soap.',
        evidenceNote:
          'Widely used in mild facial cleansers; generally gentler on skin lipids than traditional sodium lauryl sulfate.',
      },
      {
        name: 'Panthenol (Pro-Vitamin B5)',
        inciName: 'Panthenol',
        role: 'Soothing humectant',
        plainExplanation:
          'Helps draw light moisture to the skin surface and keeps rinsing comfortable.',
        evidenceNote:
          'Well-supported humectant; rinse-off benefits are mild due to brief contact time.',
      },
      {
        name: 'Glycerin & Propylene Glycol',
        inciName: 'Glycerin, Propylene Glycol',
        role: 'Humectants',
        plainExplanation:
          'Moisture-binding ingredients that help soften the feel of a gel cleanser.',
        evidenceNote:
          'Reliable cosmetic humectants with long histories of safe use in facial washes.',
      },
      {
        name: 'Tocopheryl Acetate (Vitamin E)',
        inciName: 'Tocopheryl Acetate',
        role: 'Skin-conditioning antioxidant',
        plainExplanation:
          'A stable ester form of vitamin E included to condition the formula and skin surface.',
        evidenceNote:
          'Well-tolerated conditioning ingredient; rinse-off antioxidant impact is minimal compared to leave-on products.',
      },
    ],
    fullIngredientList:
      'Aqua, Cocamidopropyl Betaine, Propylene Glycol, Hydroxypropyl Methylcellulose, Panthenol, Disodium EDTA, Glycerin, Iodopropynyl Butylcarbamate, Phenoxyethanol, Sodium Hydroxide, Tocopheryl Acetate, Citric Acid.',
    ingredientDisclosureNote:
      'Standard India INCI profile for Simple Kind to Skin Refreshing Facial Wash. Regional batches can vary slightly; check the reverse of your tube.',
    purpose: {
      manufacturerIntent:
        'A 100% soap-free, fragrance-free daily gel cleanser designed to gently lift impurities and excess oil while staying kind to sensitive skin.',
      evidencePerspective:
        'Its short, fragrance-free and dye-free surfactant base is a genuinely uncomplicated choice for everyday cleansing. Because it contains no active exfoliants, it focuses purely on basic cleansing without unnecessary irritants.',
    },
    suitability: {
      maySuit: [
        'Normal, combination, or mildly sensitive skin types who want a light foaming gel wash without perfume or dyes.',
        'Budget-conscious beginners building a calm, uncomplicated daily routine.',
      ],
      mayNotSuit: [
        'Very dry or flaky skin that prefers a non-foaming cream cleanser like Cetaphil.',
        'Individuals with a documented contact allergy to Cocamidopropyl Betaine or Iodopropynyl Butylcarbamate.',
      ],
      usageNote:
        'Lather a small pea-sized amount with lukewarm water, massage gently across damp skin, and rinse completely.',
    },
    cautions: {
      potentialIrritants: [
        'Contains Cocamidopropyl Betaine (mild for most users, though an occasional allergen for sensitive individuals).',
        'Contains Iodopropynyl Butylcarbamate (an approved cosmetic preservative restricted to very low concentrations in rinse-off products).',
      ],
      usageCautions: [
        'Avoid direct eye contact; rinse promptly with water if gel enters the eyes.',
        'Follow with a moisturiser while skin is slightly damp if you experience dryness in winter.',
      ],
      knownLimitations: [
        'Will not remove waterproof mascara or heavily water-resistant silicone sunscreens on its own.',
        'Marketing mentions "no harsh chemicals"—remember that water and every cosmetic ingredient are technically chemicals; the real benefit here is omitting fragrance, soap, and dyes.',
      ],
      uncertaintyNote:
        'Simple has updated minor base ingredients across regional markets over time; always check the printed INCI list on your physical tube.',
    },
    curationRationale: [
      'Short, transparent, fragrance-free and dye-free INCI list at an accessible ₹299 price point.',
      'Provides a clean foaming gel alternative to non-foaming lotion cleansers.',
      'We contextualise its "no harsh chemicals" marketing phrase honestly using cosmetic science.',
    ],
    officialUrl:
      'https://www.simpleskincare.in/products/simple-kind-to-skin-refreshing-facial-wash-100-ml',
    sources: [
      {
        label: 'Simple Skincare India — Official Refreshing Facial Wash (100 ml)',
        url: 'https://www.simpleskincare.in/products/simple-kind-to-skin-refreshing-facial-wash-100-ml',
        type: 'Official brand page',
      },
      {
        label: 'Cosmetic Ingredient Review — Safety Assessment of Cocamidopropyl Betaine',
        url: 'https://www.cir-safety.org/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Verified',
    featured: true,
  },
  {
    id: 'reequil-ceramide-hyaluronic-moisturiser',
    slug: 'reequil-ceramide-hyaluronic-moisturiser',
    brand: "Re'equil",
    brandOrigin: 'Indian',
    name: 'Ceramide & Hyaluronic Acid Moisturiser',
    category: 'Moisturisers',
    image: PRODUCT_IMAGE_MAP['reequil-ceramide-hyaluronic-moisturiser'],
    imageAlt: "Re'equil Ceramide & Hyaluronic Acid Moisturiser 100 g official white and blue tube",
    imageNote: "Official product photograph sourced from Re'equil India (100 g tube).",
    imagePresentation: 'multiply',
    packagingFormat: 'tube',
    illustrationLabel: 'Ceramide + HA',
    cardBackdropHex: '#F0C0AD',
    packSize: '100 g',
    priceInr: 395,
    priceNote: "Verified official MRP ₹395 for 100 g tube (frequently discounted around ₹290 on reequil.com; 50 g tube also sold).",
    shortDescription:
      'A rich, barrier-focused cream combining multiple ceramides, hyaluronic acid, squalane, and mango seed butter for normal to dry skin.',
    skinConcerns: ['Dryness & barrier support', 'Sensitive skin'],
    suitableSkinTypes: ['Dry skin', 'Normal skin', 'Dehydrated skin'],
    skinProfileGuide: {
      'Dry skin':
        'Ceramide III, mango seed butter, and squalane replenish surface lipids and soften dry, rough texture.',
      'Normal skin':
        'Works nicely as a comforting night moisturiser or cooler-weather daily cream.',
      'Dehydrated skin':
        'Sodium hyaluronate and glycerin bind water while buttery emollients slow evaporation.',
    },
    fragranceFree: false,
    keyIngredients: [
      {
        name: 'Ceramides (NP, AP, EOP) & Phytosphingosine',
        inciName: 'Ceramide NP, Ceramide AP, Ceramide EOP, Phytosphingosine',
        role: 'Barrier-identical lipids',
        plainExplanation:
          'Waxy lipid molecules similar to those naturally found between skin cells, helping reinforce the outer moisture barrier.',
        evidenceNote:
          'Topical ceramides combined with other lipids are well supported for improving dry, rough, or weakened skin barriers.',
      },
      {
        name: 'Hyaluronic Acid (Dual Forms)',
        inciName: 'Sodium Hyaluronate, Sodium Hyaluronate Crosspolymer',
        role: 'Water-binding humectants',
        plainExplanation:
          'Draws moisture into the surface layers of the skin so dry patches look and feel more supple.',
        evidenceNote:
          'Well-established humectant; works best when sealed beneath emollients and occlusives as in this cream.',
      },
      {
        name: 'Mango Seed Butter & Squalane',
        inciName: 'Mangifera Indica (Mango) Seed Butter, Squalane',
        role: 'Nourishing emollients',
        plainExplanation:
          'Rich plant-derived fats and lightweight squalane that soften flaky areas and cushion skin against moisture loss.',
        evidenceNote:
          'Reliable emollients for dry skin; richer butters can feel heavy on naturally oily skin.',
      },
      {
        name: 'Panthenol & Allantoin',
        inciName: 'Panthenol, Allantoin',
        role: 'Soothing conditioners',
        plainExplanation:
          'Gentle calming agents that help comfort windburned, tight, or over-exfoliated skin.',
        evidenceNote:
          'Widely supported for reducing surface roughness and improving tolerance in daily creams.',
      },
    ],
    fullIngredientList:
      'Aqua, Caprylic/Capric Triglyceride, Propanediol, Cetearyl Ethylhexanoate, Glycerin, C14-22 Alcohols, Ethylhexyl Stearate, Triisostearin, Mangifera Indica (Mango) Seed Butter, Glyceryl Stearate, PEG-100 Stearate, Stearyl Alcohol, Octyldodecanol, Diethylhexyl Carbonate, Dimethicone, Panthenol, Squalane, Simmondsia Chinensis (Jojoba) Seed Oil, C12-20 Alkyl Glucoside, Coco-Caprylate/Caprate, Cetyl Alcohol, Borago Officinalis (Borage) Seed Oil, Saccharide Isomerate, Ceramide AP, Phytosphingosine, Phytosterols, Caprylhydroxamic Acid, Carbomer, Ethylhexylglycerin, Ethylhexyl Palmitate, Sodium Hyaluronate, Ceramide NP, Ceramide EOP, Pentylene Glycol, Cetearyl Olivate, Sorbitan Olivate, Tocopheryl Acetate, Phenoxyethanol, Lecithin, 1,2-Hexanediol, Sodium Hyaluronate Crosspolymer, Xanthan Gum, Allantoin, Potassium Cetyl Phosphate, Citric Acid, Sodium Citrate, Triethanolamine, Fragrance.',
    ingredientDisclosureNote:
      'Full INCI verified from Re’equil’s official product listing. Notably includes Fragrance at the end of the ingredient list.',
    purpose: {
      manufacturerIntent:
        'Formulated for normal to dry skin to restore moisture barrier function, provide lasting hydration, and soften rough or flaky texture.',
      evidencePerspective:
        'The combination of humectants (glycerin, saccharide isomerate, sodium hyaluronate), rich emollients (caprylic/capric triglyceride, mango butter, jojoba oil, squalane), light occlusive dimethicone, and ceramide complex is structurally sound for dry skin barrier support.',
    },
    suitability: {
      maySuit: [
        'Normal to dry skin types needing a comforting, richer daily or night-time cream.',
        'Skin feeling dry in winter weather, air-conditioned rooms, or after starting retinoids or exfoliating acids.',
      ],
      mayNotSuit: [
        'Very oily or humid-climate acne-prone skin that tends to feel greasy or congested with heavy butter-rich creams.',
        'Individuals with confirmed fragrance allergies or heightened sensitivity to scented leave-on products.',
      ],
      usageNote:
        'Apply a pea-to-almond-sized amount to slightly damp skin after cleansing or serum to help lock in hydration.',
    },
    cautions: {
      potentialIrritants: [
        'Contains added Fragrance (listed last, indicating low concentration, but still a potential trigger for fragrance-sensitive skin).',
        'Contains rich emollients and mango seed butter, which some acne-prone users report feeling heavy.',
      ],
      usageCautions: [
        'Patch test on the side of the neck or cheek for 3–5 days if you are sensitive to fragrance or prone to closed comedones.',
      ],
      knownLimitations: [
        'Exact percentage of ceramides is not publicly disclosed (ceramides appear in the lower half of the INCI list, which is standard since they are effective at low concentrations).',
      ],
      uncertaintyNote:
        'Because fragrance composition is proprietary, people with diagnosed fragrance allergy should consider a strictly fragrance-free alternative such as Bioderma Atoderm Crème Ultra.',
    },
    curationRationale: [
      'Complete INCI disclosure allows transparent evaluation of both its lipid-rich base and fragrance inclusion.',
      'Combines all three hydration mechanisms (humectants, emollients, occlusives) at an accessible INR price.',
      'We explicitly surface the presence of fragrance so sensitive users can make an informed choice.',
    ],
    officialUrl:
      'https://www.reequil.com/products/ceramide-hyaluronic-acid-moisturiser-for-normal-to-dry-skin',
    sources: [
      {
        label: "Re'equil Official — Ceramide & Hyaluronic Acid Moisturiser",
        url: 'https://www.reequil.com/products/ceramide-hyaluronic-acid-moisturiser-for-normal-to-dry-skin',
        type: 'Official brand page',
      },
      {
        label: 'Dermatologic Therapy — Role of Ceramides in Barrier Repair',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Verified',
    featured: true,
  },
  {
    id: 'bioderma-atoderm-creme-ultra',
    slug: 'bioderma-atoderm-creme-ultra',
    brand: 'Bioderma',
    brandOrigin: 'International',
    name: 'Atoderm Crème Ultra',
    category: 'Moisturisers',
    image: PRODUCT_IMAGE_MAP['bioderma-atoderm-creme-ultra'],
    imageAlt: 'Bioderma Atoderm Crème Ultra 500 ml official French pharmacy pump bottle',
    imageNote: 'Official product photograph sourced from Bioderma India (500 ml pump bottle).',
    imagePresentation: 'multiply',
    packagingFormat: 'pump',
    illustrationLabel: 'Atoderm Crème',
    cardBackdropHex: '#B8D1E2',
    packSize: '500 ml',
    priceInr: 1599,
    priceNote: 'Verified India MRP ₹1,599 for 500 ml pump bottle (smaller 200 ml tube also retailed around ₹799 MRP).',
    shortDescription:
      'A fragrance-free, ultra-nourishing face and body moisturiser with glycerin, mineral oil, and niacinamide for normal to dry, sensitive skin.',
    skinConcerns: ['Dryness & barrier support', 'Sensitive skin'],
    suitableSkinTypes: ['Dry skin', 'Normal skin', 'Sensitive skin', 'Dehydrated skin'],
    skinProfileGuide: {
      'Dry skin':
        'High-glycerin, mineral-oil, and niacinamide emulsion delivers dependable barrier cushioning for dry face and body skin.',
      'Normal skin':
        'A calm, fragrance-free everyday cream—especially useful as an evening barrier moisturiser or in dry winters.',
      'Sensitive skin':
        'Fragrance-free dermatology staple with niacinamide and soothing sugars built for easily reactive skin.',
      'Dehydrated skin':
        'Glycerin, xylitol, and mannitol attract water while light occlusives help seal hydration overnight.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Glycerin',
        inciName: 'Glycerin',
        role: 'Primary humectant',
        plainExplanation:
          'Pulls water into parched skin cells to keep skin comfortable and supple throughout the day.',
        evidenceNote:
          'Among the most dependable, low-irritation humectants backed by decades of dermatological evidence.',
      },
      {
        name: 'Mineral Oil (Paraffinum Liquidum)',
        inciName: 'Paraffinum Liquidum',
        role: 'Inert occlusive barrier',
        plainExplanation:
          'A highly purified, non-reactive emollient/occlusive that slows water evaporation from dry skin.',
        evidenceNote:
          'Cosmetic-grade mineral oil is extensively tested, chemically inert, and very rarely causes allergic reactions—despite common online myths.',
      },
      {
        name: 'Niacinamide (Vitamin PP)',
        inciName: 'Niacinamide',
        role: 'Barrier lipid support',
        plainExplanation:
          'A form of vitamin B3 that helps support the skin’s own protective lipid barrier over regular use.',
        evidenceNote:
          'Well-supported clinical evidence showing improved barrier resilience and reduced transepidermal water loss.',
      },
      {
        name: 'Sugar Complex (Xylitol, Mannitol, Rhamnose)',
        inciName: 'Xylitol, Mannitol, Rhamnose, Fructooligosaccharides',
        role: 'Humectant sugars',
        plainExplanation:
          'Skin-conditioning sugars that assist with moisture retention and comfortable spreadability.',
        evidenceNote:
          'Well-tolerated humectants; proprietary "Skin Protect Complex" claims rely largely on brand-conducted studies.',
      },
    ],
    fullIngredientList:
      'Aqua/Water/Eau, Paraffinum Liquidum/Mineral Oil/Huile Minerale, Glycerin, Brassica Campestris (Rapeseed) Seed Oil, Sodium Polyacrylate, Pentylene Glycol, Cetearyl Alcohol, 1,2-Hexanediol, Caprylyl Glycol, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Sodium Citrate, Xylitol, Cetearyl Glucoside, Mannitol, Tocopherol, Rhamnose, Xylitylglucoside, Helianthus Annuus (Sunflower) Seed Oil, Anhydroxylitol, Niacinamide, Glucose, Fructooligosaccharides, Caprylic/Capric Triglyceride, Laminaria Ochroleuca Extract.',
    ingredientDisclosureNote:
      'INCI list corresponds to Bioderma Atoderm Crème Ultra distributed in India. Confirm exact wording on your bottle as regional updates occur.',
    purpose: {
      manufacturerIntent:
        'Designed by NAOS/Bioderma as a daily ultra-nourishing, fragrance-free protective cream for normal to dry sensitive skin on both face and body.',
      evidencePerspective:
        'Combining cosmetic-grade mineral oil, glycerin, rapeseed and sunflower oils, and niacinamide creates an effective moisture-sealing barrier cream. Its generous 500 ml volume also makes cost-per-ml competitive for face and body use.',
    },
    suitability: {
      maySuit: [
        'Dry, sensitive, or tightness-prone skin seeking a strictly fragrance-free moisturiser.',
        'People who prefer one reliable, generous-sized barrier cream for both face and dry body areas.',
      ],
      mayNotSuit: [
        'Oily or very humid-climate skin types who dislike an occlusive, slightly dewy sheen on the face.',
        'Users who specifically prefer mineral-oil-free textures for personal sensory reasons.',
      ],
      usageNote:
        'Apply once or twice daily to clean, slightly damp skin. A thin layer is usually sufficient for the face.',
    },
    cautions: {
      potentialIrritants: [
        'Very low sensitisation profile overall; free from added fragrance and essential oils.',
        'Heavy occlusive films can occasionally feel warm or trapping on acne-prone or sweat-prone facial skin.',
      ],
      usageCautions: [
        'If prone to facial breakouts, test on one area of the cheek first before applying all over the face.',
      ],
      knownLimitations: [
        'Brand-specific 24-hour hydration metrics are manufacturer-reported studies rather than independent head-to-head trials.',
      ],
      uncertaintyNote:
        'Mineral oil is scientifically well tolerated and non-sensitising, yet personal texture preference varies widely—especially in humid Indian summers.',
    },
    curationRationale: [
      'Complete, transparent INCI list backed by an established French dermatological brand.',
      'Fragrance-free formula combining proven humectants, occlusives, and niacinamide.',
      'Directly addresses the common misconception around cosmetic-grade mineral oil with balanced context.',
    ],
    officialUrl: 'https://www.bioderma-india.in/our-products/atoderm/creme',
    sources: [
      {
        label: 'Bioderma India — Official Atoderm Crème Ultra Page',
        url: 'https://www.bioderma-india.in/our-products/atoderm/creme',
        type: 'Official brand page',
      },
      {
        label: 'International Journal of Cosmetic Science — Safety of Cosmetic-Grade Mineral Oil',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Verified',
    featured: false,
  },
  {
    id: 'reequil-ultra-matte-sunscreen',
    slug: 'reequil-ultra-matte-sunscreen',
    brand: "Re'equil",
    brandOrigin: 'Indian',
    name: 'Ultra Matte Dry Touch Sunscreen Gel SPF 50 PA++++',
    category: 'Sunscreens',
    image: PRODUCT_IMAGE_MAP['reequil-ultra-matte-sunscreen'],
    imageAlt: "Re'equil Ultra Matte Dry Touch Sunscreen SPF 50 PA++++ 50 g official white and blue tube",
    imageNote: "Official product photograph sourced from Re'equil India (50 g tube).",
    imagePresentation: 'multiply',
    packagingFormat: 'tube',
    illustrationLabel: 'Ultra Matte SPF 50',
    cardBackdropHex: '#F1DFA3',
    packSize: '50 g',
    priceInr: 645,
    priceNote: "Verified official MRP ₹645 for 50 g tube (often ₹580.50 on reequil.com; 20 g mini also available at ₹345 MRP).",
    shortDescription:
      'A waterless silicone-base hybrid sunscreen combining mineral and modern organic UV filters for a velvety, matte finish.',
    skinConcerns: ['Daily UV protection', 'Oily & congested skin', 'Uneven tone & dark spots'],
    suitableSkinTypes: ['Oily skin', 'Combination skin', 'Acne-prone skin', 'Normal skin'],
    skinProfileGuide: {
      'Oily skin':
        'Water-free silicone gel texture dries down to a genuinely velvety-matte finish that controls midday shine.',
      'Combination skin':
        'Blurs T-zone oiliness cleanly while broad-spectrum filters (including Tinosorb S) defend against UVA/UVB.',
      'Acne-prone skin':
        'Non-greasy dry-touch gel avoids heavy plant oils—remember to remove thoroughly with a proper evening cleanse.',
      'Normal skin':
        'Reliable water-resistant SPF 50 PA++++ option for humid days and outdoor commutes.',
    },
    fragranceFree: false,
    keyIngredients: [
      {
        name: 'Zinc Oxide & Titanium Dioxide',
        inciName: 'Zinc Oxide, Titanium Dioxide',
        role: 'Mineral UV filters',
        plainExplanation:
          'Broad-spectrum mineral filters that help absorb and scatter UVA and UVB rays.',
        evidenceNote:
          'Well-established photostable UV filters with strong safety records in topical sunscreens.',
      },
      {
        name: 'Uvinul A Plus, Tinosorb S & Uvasorb HEB',
        inciName:
          'Diethylamino Hydroxybenzoyl Hexyl Benzoate, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Diethylhexyl Butamido Triazone',
        role: 'Modern photostable organic UV filters',
        plainExplanation:
          'New-generation UV filters prized for strong UVA and UVB protection that stays stable in sunlight.',
        evidenceNote:
          'Widely used in European and Asian sunscreens for high photostability and broad UVA coverage.',
      },
      {
        name: 'Octinoxate',
        inciName: 'Ethylhexyl Methoxycinnamate',
        role: 'Classic UVB filter',
        plainExplanation:
          'An organic UVB filter paired here with photostabilisers and mineral/modern filters.',
        evidenceNote:
          'Approved UVB filter in India and globally; some people with very sensitive eyes or skin prefer octinoxate-free options.',
      },
      {
        name: 'Silicone Elastomer Base',
        inciName: 'Cyclopentasiloxane, Dimethicone Crosspolymer, Caprylyl Methicone',
        role: 'Dry-touch matte texture matrix',
        plainExplanation:
          'Creates a smooth, primer-like dry feel that helps reduce shine and improve water resistance.',
        evidenceNote:
          'Cosmetic silicones are inert and breathable, though they require thorough evening cleansing to remove cleanly.',
      },
    ],
    fullIngredientList:
      'Cyclopentasiloxane, Dimethicone Crosspolymer, Caprylyl Methicone, PEG-10 Dimethicone/PPG-20 Crosspolymer, Ethylhexyl Methoxycinnamate (Octinoxate), C12-15 Alkyl Benzoate, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Diethylhexyl Butamido Triazone, Zinc Oxide, Titanium Dioxide, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Caprylic/Capric Triglyceride, Physalis Angulata Extract, Diethylhexyl Syringylidenemalonate, Allergen-Free Fragrance.',
    ingredientDisclosureNote:
      'Full INCI verified from Re’equil’s official product listing. Contains a silicone base and brand-labelled allergen-free fragrance.',
    purpose: {
      manufacturerIntent:
        'Designed as a water-resistant, sweat-resistant broad-spectrum SPF 50 PA++++ sunscreen with a non-greasy, matte primer-like finish.',
      evidencePerspective:
        'The UV filter combination spans UVB, UVA-II, and UVA-I wavelengths effectively using both mineral (Zinc Oxide, Titanium Dioxide) and photostable modern organic filters (Uvinul A Plus, Tinosorb S, Uvasorb HEB). Real-world SPF protection always depends on applying an adequate, even layer (roughly 2 mg/cm²) and reapplying during prolonged outdoor exposure.',
    },
    suitability: {
      maySuit: [
        'Oily, combination, or humid-weather skin types looking for a genuinely matte, non-shiny sunscreen finish.',
        'Outdoor commuters needing a sweat-resistant sunscreen that doubles smoothly under makeup.',
      ],
      mayNotSuit: [
        'Very dry or flaky skin types, as the dry-touch silicone gel can cling to dry patches without moisturiser underneath.',
        'People who dislike silicone primer textures or avoid all added fragrance and octinoxate.',
      ],
      usageNote:
        'Apply generously 15 minutes before sun exposure. Because this formula is silicone-rich and water-resistant, use a gentle oil/micellar cleanser or thorough face wash in the evening.',
    },
    cautions: {
      potentialIrritants: [
        'Contains fragrance (described by the brand as allergen-free, though sensitive individuals may still prefer strictly fragrance-free sunscreens).',
        'Contains Octinoxate, which can occasionally sting sensitive eyes if rubbed into the eye area.',
      ],
      usageCautions: [
        'Can pill if layered quickly over heavy or unabsorbed serums; let earlier layers settle first.',
        'A subtle initial white cast from zinc oxide and titanium dioxide may be visible on deeper skin tones if applied quickly, though it typically blends down.',
      ],
      knownLimitations: [
        'SPF 50 PA++++ rating is verified via brand-commissioned testing; independent third-party consumer lab testing is not publicly indexed for every batch.',
        'Silicone-heavy formulas can feel suffocating if not removed thoroughly at night.',
      ],
      uncertaintyNote:
        'No sunscreen blocks 100% of UV radiation; pair daily sunscreen with shade, hats, and sun-avoidance during peak midday UV.',
    },
    curationRationale: [
      'Complete UV filter list openly disclosed, featuring strong modern UVA/UVB filter coverage.',
      'Transparently distinguishes its dry-touch silicone structure and evening removal requirement.',
      'Verified Indian brand listing with clear pricing and pack-size availability.',
    ],
    officialUrl: 'https://www.reequil.com/products/ultra-matte-dry-touch-sunscreen-gel-spf-50-pa',
    sources: [
      {
        label: "Re'equil Official — Ultra Matte Dry Touch Sunscreen Gel",
        url: 'https://www.reequil.com/products/ultra-matte-dry-touch-sunscreen-gel-spf-50-pa',
        type: 'Official brand page',
      },
      {
        label: 'Photodermatology, Photoimmunology & Photomedicine — Broad-Spectrum UV Filters',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Verified',
    featured: true,
  },
  {
    id: 'minimalist-multi-vitamin-spf-50',
    slug: 'minimalist-multi-vitamin-spf-50',
    brand: 'Minimalist',
    brandOrigin: 'Indian',
    name: 'SPF 50 Sunscreen (Multi-Vitamin)',
    category: 'Sunscreens',
    image: PRODUCT_IMAGE_MAP['minimalist-multi-vitamin-spf-50'],
    imageAlt: 'Minimalist SPF 50 PA++++ Multi-Vitamin Sunscreen 50 g official matte white tube',
    imageNote: 'Official product photograph sourced from Minimalist India (50 g tube).',
    imagePresentation: 'multiply',
    packagingFormat: 'tube',
    illustrationLabel: 'SPF 50 Multi-Vit',
    cardBackdropHex: '#F1DFA3',
    packSize: '50 g',
    priceInr: 399,
    priceNote: 'Verified official MRP ₹399 for 50 g tube (frequently listed at ₹379 on beminimalist.co).',
    shortDescription:
      'A fragrance-free, cream-lotion hybrid sunscreen combining organic filters, titanium dioxide, niacinamide, and panthenol.',
    skinConcerns: ['Daily UV protection', 'Dryness & barrier support', 'Uneven tone & dark spots'],
    suitableSkinTypes: [
      'Normal skin',
      'Dry skin',
      'Combination skin',
      'Sensitive skin',
      'Dehydrated skin',
    ],
    skinProfileGuide: {
      'Normal skin':
        'Lightweight, fragrance-free modern UV filters blend invisibly with a soft natural finish.',
      'Dry skin':
        'Creamy emollient base with niacinamide and panthenol layers comfortably without clinging to dry patches.',
      'Combination skin':
        'Spreads smoothly without chalkiness; blot lightly on oilier T-zones in peak summer humidity.',
      'Sensitive skin':
        'Fragrance-free formula relying on photostable newer-generation UV filters (Uvinul T 150, Tinosorb M, Uvinul A Plus).',
      'Dehydrated skin':
        'Panthenol and conditioning esters keep water-depleted skin feeling cushioned through daytime wear.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Avobenzone, Octocrylene & Ethylhexyl Triazone',
        inciName: 'Butyl Methoxydibenzoylmethane, Octocrylene, Ethylhexyl Triazone',
        role: 'Organic UVA & UVB filters',
        plainExplanation:
          'A trio of UV filters covering UVA and UVB wavelengths; Octocrylene also helps keep Avobenzone stable in sunlight.',
        evidenceNote:
          'Well-studied combination in cosmetic photoprotection; Ethylhexyl Triazone (Uvinul T 150) provides high UVB absorption.',
      },
      {
        name: 'Titanium Dioxide',
        inciName: 'Titanium Dioxide',
        role: 'Mineral UV filter',
        plainExplanation:
          'A gentle mineral filter providing additional UVB and short-UVA protection.',
        evidenceNote:
          'Extensively established UV filter; in hybrid concentrations it generally leaves minimal cast on light-to-medium tones.',
      },
      {
        name: 'Niacinamide & Panthenol',
        inciName: 'Niacinamide, Panthenol',
        role: 'Barrier & soothing support',
        plainExplanation:
          'Vitamin B3 and pro-vitamin B5 added to keep the cream comfortable and mildly hydrating during daytime wear.',
        evidenceNote:
          'Well-supported humectant and barrier-supporting ingredients that complement daily UV protection.',
      },
      {
        name: 'Vitamin E & Vitamin F (Linoleic/Linolenic Acid)',
        inciName: 'Tocopheryl Acetate, Linoleic Acid, Linolenic Acid',
        role: 'Antioxidant & lipid conditioning',
        plainExplanation:
          'Skin-conditioning fatty acids and vitamin E derivative that soften the feel of the emulsion.',
        evidenceNote:
          'Helpful emollient and stability support; sunscreen’s primary protective work still comes from its UV filters.',
      },
    ],
    fullIngredientList:
      'Aqua, Octocrylene, Butyl Methoxydibenzoylmethane, Isododecane, Niacinamide, Caprylic/Capric Triglyceride, Arachidyl Alcohol, Titanium Dioxide, Propylene Glycol Dicaprylate/Dicaprate, Diisopropyl Sebacate, Ethylhexyl Triazone, Diisopropyl Adipate, C12-15 Alkyl Benzoate, Butylene Glycol, Allantoin, Panthenol, Sodium Hyaluronate, Linoleic Acid, Linolenic Acid, Behenyl Alcohol, Arachidyl Glucoside, Phenoxyethanol, Glyceryl Stearate, PEG-100 Stearate, Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer, Tocopheryl Acetate, Acacia Senegal Gum, Xanthan Gum, Ethylhexylglycerin, Silica, Trisodium Ethylenediamine Disuccinate.',
    ingredientDisclosureNote:
      'Full INCI verified from Minimalist’s official Indian product listing. Fragrance-free and silicone-free emulsion.',
    purpose: {
      manufacturerIntent:
        'A lightweight, fragrance-free daily broad-spectrum SPF 50 PA++++ sunscreen formulated to absorb without heavy white cast while offering multi-vitamin conditioning.',
      evidencePerspective:
        'Offers credible broad-spectrum UV coverage using stabilised Avobenzone (stabilised by Octocrylene), Uvinul T 150, and Titanium Dioxide at an accessible price point. While vitamins add pleasant conditioning, the sunscreen’s real protective value comes from consistent application and reapplication of its UV filters.',
    },
    suitability: {
      maySuit: [
        'Normal, dry, or slightly combination skin preferring a creamy, fragrance-free everyday sunscreen.',
        'Budget-conscious users wanting transparent UV filter disclosure under ₹400.',
      ],
      mayNotSuit: [
        'Very oily skin in hot, humid weather, where its creamy emollient base may feel dewy or heavy.',
        'People who experience eye stinging from Avobenzone or Octocrylene near the eyelids.',
      ],
      usageNote:
        'Apply two finger-lengths evenly over face and neck 15 minutes before sun exposure; reapply every 2–3 hours when outdoors or sweating.',
    },
    cautions: {
      potentialIrritants: [
        'Contains Avobenzone and Octocrylene—effective UV filters that can occasionally sting sensitive eyes if applied too close to the lash line.',
      ],
      usageCautions: [
        'Not marketed as heavily water-resistant; reapply promptly after heavy perspiration or swimming.',
        'Avoid applying directly over mobile eyelids if your eyes water easily with organic UV filters.',
      ],
      knownLimitations: [
        'Can feel slightly rich or leave a dewy sheen on oilier skin during peak monsoon humidity.',
        'SPF and PA ratings rely on manufacturer-commissioned in-vivo/in-vitro testing disclosures.',
      ],
      uncertaintyNote:
        'Individual white-cast experience and eye comfort vary across skin tones and climates; patch testing around the cheek first is sensible.',
    },
    curationRationale: [
      'Complete, ordered INCI list and explicit UV filter list published openly.',
      'Fragrance-free formulation with accessible ₹399 MRP.',
      'Honest explanation of both its stabilised UV filters and potential eye-sting caution.',
    ],
    officialUrl: 'https://beminimalist.co/products/multi-vitamin-spf-50',
    sources: [
      {
        label: 'Minimalist Official — Multi-Vitamin SPF 50 Sunscreen',
        url: 'https://beminimalist.co/products/multi-vitamin-spf-50',
        type: 'Official brand page',
      },
      {
        label: 'European Commission SCCS — Opinions on UV Filters (Octocrylene & Ethylhexyl Triazone)',
        url: 'https://health.ec.europa.eu/',
        type: 'Regulatory / INCI reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Verified',
    featured: false,
  },
  {
    id: 'minimalist-niacinamide-5-serum',
    slug: 'minimalist-niacinamide-5-serum',
    brand: 'Minimalist',
    brandOrigin: 'Indian',
    name: 'Niacinamide 5% Face Serum',
    category: 'Serums',
    image: PRODUCT_IMAGE_MAP['minimalist-niacinamide-5-serum'],
    imageAlt: 'Minimalist Niacinamide 05% Face Serum 30 ml official amber glass dropper bottle',
    imageNote: 'Official product photograph sourced from Minimalist India (30 ml bottle).',
    imagePresentation: 'multiply',
    packagingFormat: 'dropper',
    illustrationLabel: 'Niacinamide 5%',
    cardBackdropHex: '#C9BCE3',
    packSize: '30 ml',
    priceInr: 599,
    priceNote: 'Verified official MRP ₹599 for 30 ml (frequently listed at ₹569 on beminimalist.co).',
    shortDescription:
      'A fragrance-free, evidence-aligned 5% niacinamide serum cushioned with hyaluronic acid, oat extract, and bifida ferment lysate.',
    skinConcerns: ['Dryness & barrier support', 'Sensitive skin', 'Uneven tone & dark spots'],
    suitableSkinTypes: [
      'Normal skin',
      'Dry skin',
      'Sensitive skin',
      'Combination skin',
      'Oily skin',
      'Acne-prone skin',
      'Dehydrated skin',
    ],
    skinProfileGuide: {
      'Normal skin':
        'Clinically grounded 5% niacinamide supports everyday tone clarity and barrier resilience without over-stimulating skin.',
      'Dry skin':
        'Pairs moderate 5% niacinamide with hyaluronic acid and oat extract rather than harsh drying bases.',
      'Sensitive skin':
        'Fragrance-free 5% strength sits in the well-studied 2–5% sweet spot with far lower flushing risk than 10% serums.',
      'Combination skin':
        'Lightweight water-based serum helps balance T-zone oil while hydrating cheeks gently.',
      'Oily skin':
        'Helps gradually moderate excess shine and post-blemish marks without feeling heavy.',
      'Acne-prone skin':
        'Niacinamide can calm redness around blemishes and gradually fade post-acne marks alongside gentle cleansing.',
      'Dehydrated skin':
        'Hyaluronic acid, glycerin, and bifida ferment deliver gentle water-binding hydration before moisturiser.',
    },
    fragranceFree: true,
    keyIngredients: [
      {
        name: 'Niacinamide (5%)',
        inciName: 'Niacinamide',
        role: 'Barrier & tone-supporting vitamin (B3)',
        plainExplanation:
          'A form of vitamin B3 at a well-researched 5% strength. It can help support the skin barrier and gradually improve the appearance of uneven skin tone.',
        evidenceNote:
          'Most peer-reviewed clinical studies demonstrating niacinamide benefits for barrier function and hyperpigmentation use 2% to 5% concentrations—making 5% a strong, lower-irritation sweet spot compared to 10%+ formulas.',
      },
      {
        name: 'Hyaluronic Acid (Sodium Hyaluronate & Hydrolyzed HA)',
        inciName: 'Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid',
        role: 'Multi-weight humectants',
        plainExplanation:
          'Moisture-binding molecules that help draw hydration into the surface of the skin for a smoother feel.',
        evidenceNote:
          'Well-supported humectants; perform best when followed by a moisturiser to prevent surface moisture from evaporating.',
      },
      {
        name: 'Oat Kernel Extract',
        inciName: 'Avena Sativa (Oat) Kernel Extract',
        role: 'Soothing botanical extract',
        plainExplanation:
          'A gentle oat-derived extract included to calm skin and reduce the likelihood of irritation.',
        evidenceNote:
          'Colloidal oat and oat extracts have solid dermatological support for soothing mild dryness and discomfort.',
      },
      {
        name: 'Bifida Ferment Lysate',
        inciName: 'Bifida Ferment Lysate',
        role: 'Postbiotic skin conditioner',
        plainExplanation:
          'A fermented probiotic-derived ingredient used to condition skin and support comfort.',
        evidenceNote:
          'Preliminary cosmetic and small human studies suggest soothing/barrier benefits, though independent long-term clinical evidence remains more limited than for niacinamide itself.',
      },
    ],
    fullIngredientList:
      'Aqua, Niacinamide, Dimethyl Isosorbide, Avena Sativa (Oat) Kernel Extract, Ethoxydiglycol, Propanediol, Bifida Ferment Lysate, Sodium Hyaluronate, Phenoxyethanol, Pentylene Glycol, Ethylhexylglycerin, Hydrolyzed Hyaluronic Acid, Pullulan, Xanthan Gum, Sclerotium Gum, Lecithin, Trisodium Ethylenediamine Disuccinate.',
    ingredientDisclosureNote:
      'Full INCI verified from Minimalist’s official India listing. Fragrance-free and essential-oil-free.',
    purpose: {
      manufacturerIntent:
        'Formulated specifically for dry, sensitive, or beginner users who want the barrier-supporting and tone-evening benefits of niacinamide without the potential irritation of 10% formulas.',
      evidencePerspective:
        'A 5% concentration closely aligns with published clinical dermatology studies (2–5% niacinamide) showing gradual improvements in barrier resilience and post-blemish unevenness over 8–12 weeks. Results are subtle and cumulative rather than overnight.',
    },
    suitability: {
      maySuit: [
        'Beginners introducing a single, versatile active into a routine.',
        'Dry, normal, or mildly sensitive skin looking for gentle barrier support and gradual tone clarity.',
      ],
      mayNotSuit: [
        'People who know their skin flushes or breaks out specifically from niacinamide or penetration enhancers like Dimethyl Isosorbide.',
        'Users expecting rapid, dramatic erasure of deep melasma or stubborn dark spots from niacinamide alone.',
      ],
      usageNote:
        'Apply 2–3 drops onto clean, slightly damp skin once or twice daily, followed by a moisturiser and morning sunscreen.',
    },
    cautions: {
      potentialIrritants: [
        'Contains Dimethyl Isosorbide and Ethoxydiglycol (solvents that aid absorption; generally well tolerated, though very reactive skin may feel brief warmth).',
        'A small subset of people experience flushing or tiny bumps from niacinamide even at 5%.',
      ],
      usageCautions: [
        'Introduce gradually (3–4 evenings per week at first) and patch test if your barrier is currently irritated.',
      ],
      knownLimitations: [
        'Does not replace daily UV protection—sun exposure will quickly undo gradual tone improvements.',
        'Evidence for Bifida Ferment Lysate is less robust than for niacinamide and glycerin.',
      ],
      uncertaintyNote:
        'Visible changes in uneven tone typically require 8–12 weeks of consistent use alongside sunscreen, and responses vary significantly between individuals.',
    },
    curationRationale: [
      'Uses an evidence-supported 5% niacinamide concentration instead of chasing needlessly high percentages.',
      'Full, transparent INCI list without added fragrance or essential oils.',
      'Thoughtfully paired with humectants and oat extract for better everyday tolerability.',
    ],
    officialUrl: 'https://beminimalist.co/products/niacinamide-5-hyaluronic-acid-1',
    sources: [
      {
        label: 'Minimalist Official — Niacinamide 5% Face Serum',
        url: 'https://beminimalist.co/products/niacinamide-5-hyaluronic-acid-1',
        type: 'Official brand page',
      },
      {
        label: 'British Journal of Dermatology — Niacinamide Effects on Pigmentation & Barrier Function',
        url: 'https://pubmed.ncbi.nlm.nih.gov/',
        type: 'Scientific reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Verified',
    featured: true,
  },
  {
    id: 'deconstruct-clearing-serum',
    slug: 'deconstruct-clearing-serum',
    brand: 'Deconstruct',
    brandOrigin: 'Indian',
    name: 'Dark Spot Clearing Serum (2% Alpha Arbutin + 5% Niacinamide)',
    category: 'Serums',
    image: PRODUCT_IMAGE_MAP['deconstruct-clearing-serum'],
    imageAlt: 'Deconstruct Dark Spot Clearing Serum 30 ml official frosted glass bottle with peach label band',
    imageNote: 'Official product photograph sourced from Deconstruct India (30 ml bottle).',
    imagePresentation: 'multiply',
    packagingFormat: 'dropper',
    illustrationLabel: 'Arbutin 2% + B3',
    cardBackdropHex: '#C9BCE3',
    packSize: '30 ml',
    priceInr: 699,
    priceNote: 'Verified official MRP ₹699 for 30 ml (frequently listed around ₹559 on thedeconstruct.in).',
    shortDescription:
      'A targeted tone-evening serum pairing 5% niacinamide with 2% alpha arbutin to gradually soften the look of dark spots and post-acne marks.',
    skinConcerns: ['Uneven tone & dark spots', 'Oily & congested skin'],
    suitableSkinTypes: ['Normal skin', 'Combination skin', 'Oily skin', 'Acne-prone skin', 'Dehydrated skin'],
    skinProfileGuide: {
      'Normal skin':
        'Pairs 2% alpha arbutin with 5% niacinamide to gradually soften sun-triggered dark spots and uneven tone.',
      'Combination skin':
        'Water-light texture layers smoothly across both balanced cheeks and oilier T-zones.',
      'Oily skin':
        'Non-greasy leave-on formula addresses post-blemish dark marks while niacinamide supports oil balance.',
      'Acne-prone skin':
        'Helpful for fading lingering dark marks (post-inflammatory hyperpigmentation) once active breakouts settle.',
      'Dehydrated skin':
        'Includes glycerin and sodium hyaluronate to deliver light hydration while targeting uneven tone.',
    },
    fragranceFree: false,
    keyIngredients: [
      {
        name: 'Niacinamide (5%)',
        inciName: 'Niacinamide',
        role: 'Barrier & tone-evening vitamin (B3)',
        plainExplanation:
          'A form of vitamin B3 that helps moderate pigment transfer in the upper skin layers while supporting barrier comfort.',
        evidenceNote:
          '5% is a well-documented clinical range for improving uneven tone and redness over several weeks.',
      },
      {
        name: 'Alpha Arbutin (2%)',
        inciName: 'Alpha-Arbutin',
        role: 'Tyrosinase-inhibiting brightening active',
        plainExplanation:
          'A gentle brightening ingredient derived from hydroquinone bound to glucose; it helps slow excess pigment formation linked to dark marks.',
        evidenceNote:
          'Cosmetic and regulatory safety reviews (including EU SCCS) consider up to 2% Alpha Arbutin safe for facial leave-on use; results are typically gradual.',
      },
      {
        name: 'Glycerin, Sodium PCA & Trehalose',
        inciName: 'Glycerin, Sodium PCA, Trehalose',
        role: 'Lightweight humectants',
        plainExplanation:
          'Water-binding sugars and amino-acid-related humectants that keep the serum feeling light and hydrating rather than sticky.',
        evidenceNote:
          'Well-established humectants suitable across multiple skin types.',
      },
      {
        name: 'Dictyopteris Membranacea Extract',
        inciName: 'Dictyopteris Membranacea Extract',
        role: 'Marine algae extract',
        plainExplanation:
          'A brown-algae botanical extract included as a supporting brightening ingredient.',
        evidenceNote:
          'Mostly supported by supplier in-vitro data rather than large independent human clinical trials.',
      },
    ],
    fullIngredientList:
      'Aqua, Niacinamide, Glycerin, Alpha-Arbutin, Dictyopteris Membranacea Extract, Sodium PCA, Trehalose, Phenoxyethanol, Ethylhexylglycerin, Xanthan Gum, Sodium Gluconate, Fragrance.',
    ingredientDisclosureNote:
      'Verified from official Deconstruct disclosures and INCI registries. Note that some batches list Fragrance at the end—check current carton if fragrance-sensitive.',
    purpose: {
      manufacturerIntent:
        'Designed to address uneven skin tone, tanning, and post-acne dark spots by combining two complementary tone-targeting actives in one beginner-accessible serum.',
      evidencePerspective:
        'Combining 2% alpha arbutin (which moderates melanin production) with 5% niacinamide (which helps reduce pigment transfer) is a scientifically coherent cosmetic pairing. It works best on superficial post-inflammatory hyperpigmentation when used daily alongside broad-spectrum SPF 30–50+ sunscreen.',
    },
    suitability: {
      maySuit: [
        'People dealing with lingering dark marks after blemishes or mild sun-induced unevenness.',
        'Those wanting a non-acid brightening serum rather than strong chemical peels.',
      ],
      mayNotSuit: [
        'Individuals with fragrance sensitivity (check your batch carton for Fragrance disclosure).',
        'People expecting cosmetic serums to clear deep dermal melasma without dermatologist guidance.',
      ],
      usageNote:
        'Apply 2–3 drops on clean skin once daily (morning or night), follow with moisturiser, and commit to consistent morning sunscreen.',
    },
    cautions: {
      potentialIrritants: [
        'Listed INCI includes Fragrance in standard batches, which can irritate fragrance-reactive skin.',
        'Combining multiple brightening actives alongside strong exfoliants or retinoids in the same routine may raise irritation risk.',
      ],
      usageCautions: [
        'Do not exceed recommended 2% facial leave-on alpha arbutin usage across overlapping products.',
        'Consult a doctor before using alpha arbutin during pregnancy or breastfeeding, as conservative medical guidance often recommends avoiding hydroquinone derivatives.',
      ],
      knownLimitations: [
        'Without daily sunscreen, UV exposure continually stimulates new pigment and undermines results.',
        'Deep or hormonally driven pigmentation (such as melasma) frequently requires prescription dermatological evaluation.',
      ],
      uncertaintyNote:
        'Deconstruct has introduced liposomal alpha arbutin updates on newer cartons; always inspect the outer carton INCI list upon purchase.',
    },
    curationRationale: [
      'Pairs two complementary, reasonably dosed actives (2% alpha arbutin + 5% niacinamide) rather than an overloaded active cocktail.',
      'Transparently highlights regulatory 2% facial context, sunscreen dependence, and fragrance caution.',
      'Clear distinction between strong niacinamide/arbutin mechanisms and limited algae-extract evidence.',
    ],
    officialUrl: 'https://www.thedeconstruct.in/products/clearing-serum',
    sources: [
      {
        label: 'Deconstruct Official — Dark Spot Clearing Serum',
        url: 'https://www.thedeconstruct.in/products/clearing-serum',
        type: 'Official brand page',
      },
      {
        label: 'European Commission SCCS — Opinion on Alpha-Arbutin Safety (2% Face Cream Limit)',
        url: 'https://health.ec.europa.eu/',
        type: 'Regulatory / INCI reference',
      },
    ],
    lastVerifiedDate: '25 November 2026',
    verificationStatus: 'Verified',
    featured: true,
  },
];

export const PRODUCTS: Product[] = [
  ...CORE_PRODUCTS.filter((p) => p.category === 'Cleansers'),
  ...EXPANDED_CLEANSERS_AND_MOISTURISERS.filter((p) => p.category === 'Cleansers'),
  ...CORE_PRODUCTS.filter((p) => p.category === 'Moisturisers'),
  ...EXPANDED_CLEANSERS_AND_MOISTURISERS.filter((p) => p.category === 'Moisturisers'),
  ...CORE_PRODUCTS.filter((p) => p.category === 'Sunscreens'),
  ...EXPANDED_SUNSCREENS_AND_SERUMS.filter((p) => p.category === 'Sunscreens'),
  ...CORE_PRODUCTS.filter((p) => p.category === 'Serums'),
  ...EXPANDED_SUNSCREENS_AND_SERUMS.filter((p) => p.category === 'Serums'),
];

export const ALL_BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatInr(price: number | null): string {
  if (price === null) return 'Price awaiting verification';
  return `₹${price.toLocaleString('en-IN')}`;
}
