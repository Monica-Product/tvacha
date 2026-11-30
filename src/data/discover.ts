import { DiscoverArticle } from '../types/skincare';

export const DISCOVER_ARTICLES: DiscoverArticle[] = [
  {
    id: 'ingredient-basics',
    section: 'Ingredient basics',
    title: 'The building blocks inside almost every skincare bottle',
    summary:
      'Most products look complex on the back of the box, yet nearly every formula relies on five practical ingredient roles working together.',
    readTime: '4 min read',
    keyTakeaways: [
      'A good formula depends on how base ingredients and actives work together—not just one headline ingredient.',
      'Hydration involves attracting water (humectants), softening skin (emollients), and slowing water loss (occlusives).',
      'Preservatives and stabilisers are essential in water-based formulas to prevent microbial growth.',
    ],
    blocks: [
      {
        heading: 'Humectants, emollients, and occlusives',
        body: 'In moisturisers and serums, humectants such as glycerin, panthenol, and hyaluronic acid draw water into the outer layer of the skin. Emollients like squalane, plant butters, and fatty alcohols smooth rough texture between skin cells. Occlusives such as petrolatum, mineral oil, or dimethicone form a breathable film that reduces water evaporation.',
        example: {
          label: 'Everyday example',
          text: 'A lightweight gel moisturiser relies mostly on humectants and light silicones, whereas a richer winter cream pairs humectants with heavier emollients and occlusives.',
        },
      },
      {
        heading: 'Surfactants in cleansers',
        body: 'Surfactants allow water to lift away excess sebum, sunscreen, and daily grime. Milder surfactants such as sodium cocoyl isethionate or cocamidopropyl betaine generally cleanse with less tightness than harsher soaps, though total concentration and formula pH matter just as much as the surfactant name.',
      },
      {
        heading: 'Active ingredients vs. supporting base',
        body: 'Targeted actives (like salicylic acid, niacinamide, or UV filters) address specific goals, while solvents, emulsifiers, chelators, and preservatives keep the formula stable, spreadable, and safe to use over months.',
      },
    ],
    evidenceDisclaimer:
      'General cosmetic science overview for educational purposes. Individual skin tolerance varies by formulation and personal sensitivity.',
  },
  {
    id: 'common-ingredients',
    section: 'Common ingredients',
    title: 'Plain-language guide to six widely used skincare ingredients',
    summary:
      'What well-studied ingredients actually do, where evidence is strongest, and what they cannot realistically promise.',
    readTime: '5 min read',
    keyTakeaways: [
      'Niacinamide is well supported at moderate concentrations (typically 2–5%) for barrier support and tone appearance.',
      'Salicylic acid is oil-soluble, helping loosen pore congestion, though frequent use can dry or irritate sensitive skin.',
      'Ceramides work best alongside cholesterol and fatty acids to replenish lipids in a dry or compromised barrier.',
    ],
    blocks: [
      {
        heading: 'Niacinamide (Vitamin B3)',
        body: 'A water-soluble form of vitamin B3 studied for supporting barrier lipid synthesis, moderating excess surface oiliness, and gradually softening the look of uneven tone. Higher percentages (such as 10% or more) are not automatically more effective and can feel irritating for some people.',
      },
      {
        heading: 'Salicylic Acid (BHA)',
        body: 'An oil-soluble beta-hydroxy acid that can move into oil-lined pores and help loosen dead skin cells and debris. In rinse-off cleansers it has shorter contact time, which often improves tolerability compared to leave-on exfoliants.',
      },
      {
        heading: 'Ceramides & Glycerin',
        body: 'Ceramides are waxy lipid molecules naturally present in the skin barrier, while glycerin is one of the most reliable humectants in dermatology. Together, they help reduce transepidermal water loss and ease the tight feeling of dry skin.',
      },
      {
        heading: 'Alpha Arbutin',
        body: 'A glycosylated derivative of hydroquinone used in cosmetic formulas to help target the look of post-blemish marks and uneven pigmentation. Cosmetic results are typically gradual over 8–12 weeks and depend heavily on consistent daily sun protection.',
      },
      {
        heading: 'Modern UV filters (Organic & Mineral)',
        body: 'Mineral filters (zinc oxide, titanium dioxide) and organic/chemical filters (such as Uvinul A Plus, Tinosorb S, or Ethylhexyl Triazone) both work primarily by absorbing UV radiation—with mineral particles also scattering a small portion. Broad-spectrum UVA and UVB coverage matters more than whether a filter is mineral or synthetic.',
      },
    ],
    evidenceDisclaimer:
      'Summarised from peer-reviewed dermatology literature and cosmetic chemistry references. Cosmetic ingredients cannot diagnose or treat medical skin conditions.',
  },
  {
    id: 'understanding-claims',
    section: 'Product claims',
    title: 'How to read skincare marketing claims without getting misled',
    summary:
      'Many reassuring phrases on skincare bottles do not have a single legal definition. Here is what common labels usually mean in practice.',
    readTime: '4 min read',
    keyTakeaways: [
      '"Dermatologically tested" confirms a dermatologist oversaw a study—not that every skin type will tolerate the product.',
      '"Non-comedogenic" has no universal regulatory test standard across countries.',
      'Consumer perception statistics ("92% agreed skin felt softer") are self-reported surveys, not clinical measurements.',
    ],
    blocks: [
      {
        heading: '"Dermatologically tested" vs. "Dermatologist recommended"',
        body: 'When a brand states a product is dermatologically tested, it generally means a patch or wear test was conducted under dermatologist supervision—often on a small panel of volunteers. It does not guarantee zero irritation for your skin.',
      },
      {
        heading: '"Non-comedogenic" and "Oil-free"',
        body: 'Non-comedogenic indicates the brand formulated the product intending not to clog pores. However, pore-clogging response varies widely between individuals, and an oil-free product can still feel heavy or trigger breakouts for certain people.',
      },
      {
        heading: 'Distinguishing clinical data from consumer perception',
        body: 'Look closely at footnotes. Instrumental studies measure hydration or transepidermal water loss with calibrated devices, whereas perception claims reflect how a group of participants felt after trying the product. Both can be useful context, provided they are labelled clearly.',
        example: {
          label: 'How we label claims',
          text: 'Every product page separates "Manufacturer intent" from "Evidence perspective" so you can tell what a brand aims to achieve versus what independent science supports.',
        },
      },
    ],
    evidenceDisclaimer:
      'Regulatory definitions vary across India (CDSCO/BIS), the EU, and the US. Always check the brand’s published testing disclosures where available.',
  },
  {
    id: 'common-misconceptions',
    section: 'Misconceptions',
    title: 'Five persistent skincare myths worth unlearning',
    summary:
      'Fear-based marketing makes skincare harder than it needs to be. Understanding dose, formulation, and context brings clarity.',
    readTime: '4 min read',
    keyTakeaways: [
      'Natural does not automatically mean gentler—essential oils and botanical extracts are common triggers for contact allergy.',
      'Synthetic ingredients can be highly purified, predictable, and well tolerated by sensitive skin.',
      'A single ingredient on a "watch list" rarely tells the full story without concentration and formula context.',
    ],
    blocks: [
      {
        heading: 'Myth 1: Natural ingredients are always safer than synthetic ones',
        body: 'Safety depends on chemical structure, purity, concentration, and exposure—not whether a molecule came from a plant or a lab. Many lab-synthesised ingredients (such as petrolatum, panthenol, or synthetic ceramides) are exceptionally gentle, while some natural essential oils can sensitise skin.',
      },
      {
        heading: 'Myth 2: "Chemical-free" skincare exists',
        body: 'Water (aqua), glycerin, and vitamin E are all chemicals. Describing a product as "chemical-free" is scientifically inaccurate and usually signals marketing language rather than a safety standard.',
      },
      {
        heading: 'Myth 3: Higher active percentages always work faster',
        body: 'Active ingredients follow a dose-response curve. Going beyond well-studied ranges (for example, jumping straight to high-strength acids or high-percentage niacinamide) often increases irritation without proportionally better outcomes.',
      },
      {
        heading: 'Myth 4: "Unscented" means fragrance-free',
        body: 'Fragrance-free products contain no added perfume or masking fragrance. Unscented products may still include masking fragrance chemicals designed to neutralise the raw smell of base ingredients.',
      },
    ],
    evidenceDisclaimer:
      'Educational perspective grounded in cosmetic toxicology principles: hazard (what a substance can do in isolation) is distinct from real-world risk (concentration and exposure).',
  },
  {
    id: 'reading-inci',
    section: 'Reading labels',
    title: 'How to read an INCI ingredient list in 60 seconds',
    summary:
      'The International Nomenclature of Cosmetic Ingredients (INCI) list is the most reliable clue on any bottle—once you know its simple rules.',
    readTime: '3 min read',
    keyTakeaways: [
      'Ingredients above roughly 1% are listed in descending order of weight.',
      'Ingredients below 1% can usually appear in any order—often including preservatives, fragrances, and potent actives.',
      'Don’t panic over long chemical names: Tocopheryl Acetate is simply a stable form of vitamin E.',
    ],
    blocks: [
      {
        heading: 'Step 1: Look at the first five to seven ingredients',
        body: 'These typically form the bulk of the product—its texture, finish, and primary moisturising or cleansing character. In water-based products, Aqua (water) is usually first, followed by humectants, emollients, silicones, or surfactants.',
      },
      {
        heading: 'Step 2: Find the approximate 1% threshold',
        body: 'Preservatives like Phenoxyethanol are regulated to a maximum of 1% in leave-on cosmetics in many jurisdictions. Spotting Phenoxyethanol or Xanthan Gum helps you estimate where lower-concentration ingredients begin—though keep in mind many effective actives (like hyaluronic acid, ceramides, or retinoids) work well below 1%.',
        example: {
          label: 'Quick decoding tip',
          text: 'Seeing Sodium Hyaluronate near the middle or bottom of an INCI list is completely normal—hyaluronic acid holds substantial water even at 0.1% to 1%.',
        },
      },
      {
        heading: 'Step 3: Check for known personal triggers',
        body: 'If your skin reacts to added fragrance, essential oils, or specific UV filters, scan the final third of the INCI list for "Parfum / Fragrance", aromatic allergens (such as Limonene or Linalool), or drying alcohols.',
      },
    ],
    evidenceDisclaimer:
      'Exact formulation percentages are proprietary unless voluntarily disclosed by the manufacturer. Always refer to the physical packaging for the most current batch INCI list.',
  },
];
