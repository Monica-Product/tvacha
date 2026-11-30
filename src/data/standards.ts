import { StandardPrinciple } from '../types/skincare';

export const STANDARD_PRINCIPLES: StandardPrinciple[] = [
  {
    number: '01',
    title: 'Ingredient transparency',
    summary:
      'A complete, current INCI ingredient list must be publicly accessible from the official brand website or verifiable packaging documentation before we list a product.',
    whatWeCheck: [
      'Full INCI disclosure—not just a highlight reel of "hero" extracts or key actives.',
      'Clarity around fragrance presence, UV filter types, and preservative systems.',
      'Explicit notes whenever regional reformulations or pack-size variations exist.',
    ],
    whatWeAvoid:
      'We do not list products that hide behind "proprietary blends" or omit complete ingredient disclosures.',
    accentHex: '#A9C9F5',
  },
  {
    number: '02',
    title: 'Authenticity and traceability',
    summary:
      'Every listing corresponds to a real, verifiable commercial product with clear brand ownership and direct links to official manufacturer stores.',
    whatWeCheck: [
      'Official brand product pages as the primary reference for product names and pack sizes.',
      'Direct outbound links to official brand websites rather than unverified grey-market sellers.',
      'Verified MRP pricing in INR where available, clearly labelled if prices fluctuate across sizes.',
    ],
    whatWeAvoid:
      'We never invent product names, placeholder ratings, or unverified discount badges.',
    accentHex: '#3B6EC2',
  },
  {
    number: '03',
    title: 'Formulation understanding',
    summary:
      'We evaluate individual products as complete formulas rather than approving or rejecting entire brands—or judging a bottle by a single ingredient in isolation.',
    whatWeCheck: [
      'How base ingredients (humectants, emollients, surfactants, silicones) shape real-world feel.',
      'Whether active ingredients are paired sensibly with soothing or barrier-supporting components.',
      'Honest distinction between rinse-off contact time and leave-on exposure.',
    ],
    whatWeAvoid:
      'We reject simplistic "good vs. bad ingredient" checklists that ignore dose and formulation context.',
    accentHex: '#0D9488',
  },
  {
    number: '04',
    title: 'Evidence-informed product claims',
    summary:
      'We separate what a manufacturer intends a product to do from what independent dermatological and cosmetic science actually supports.',
    whatWeCheck: [
      'Whether claims align with established cosmetic mechanisms (hydration, UV protection, gentle exfoliation).',
      'Clear attribution of brand-stated benefits versus peer-reviewed ingredient evidence.',
      'Realistic timelines and honest acknowledgement when human clinical data is limited.',
    ],
    whatWeAvoid:
      'We do not repeat exaggerated miracle claims or imply a cosmetic product can cure medical skin conditions.',
    accentHex: '#A9C9F5',
  },
  {
    number: '05',
    title: 'Responsible safety communication',
    summary:
      'No skincare product suits every person. Every detail page surfaces potential irritants, usage cautions, and known limitations alongside benefits.',
    whatWeCheck: [
      'Presence of added fragrance, exfoliating acids, silicones, or UV filters that may bother sensitive eyes or skin.',
      'Practical usage cautions such as patch testing, sun protection with actives, and cleansing off water-resistant sunscreens.',
      'Transparent communication of uncertainty where individual reactions cannot be predicted.',
    ],
    whatWeAvoid:
      'We never guarantee compatibility, diagnose skin conditions, or replace qualified dermatological care.',
    accentHex: '#E11D48',
  },
  {
    number: '06',
    title: 'Ongoing information verification',
    summary:
      'Skincare brands update formulas, pack sizes, and pricing frequently. Every product record displays its sources, verification status, and last-checked date.',
    whatWeCheck: [
      'Primary source citation to the brand’s official website and credible scientific references.',
      'Visible "Last verified" date on every product detail page.',
      'Clear labelling whenever an attribute cannot be independently verified.',
    ],
    whatWeAvoid:
      'We never present outdated, unverified, or guessed information as confirmed fact.',
    accentHex: '#0D9488',
  },
];
