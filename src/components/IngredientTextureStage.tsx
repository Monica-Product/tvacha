export type IngredientStageKey = 'Niacinamide' | 'Glycerin' | 'Ceramides' | 'Salicylic Acid';

interface EditorialStageSpec {
  eyebrow: string;
  metric: string;
  metricIsNumeric: boolean;
  subLabel: string;
  targetLayer: string;
  solubility: string;
  ambientBase: string;
  glowTop: string;
  glowBottom: string;
}

const EDITORIAL_STAGE_SPECS: Record<IngredientStageKey, EditorialStageSpec> = {
  Niacinamide: {
    eyebrow: 'VITAMIN B3 • BARRIER & TONE',
    metric: '2% – 5%',
    metricIsNumeric: true,
    subLabel: 'Commonly studied concentration range',
    targetLayer: 'Outer Epidermis',
    solubility: 'Water-soluble',
    ambientBase:
      'radial-gradient(ellipse 85% 75% at 24% 18%, rgba(255,255,255,0.92) 0%, rgba(220,234,251,0.72) 52%, rgba(183,210,247,0.46) 100%)',
    glowTop: 'rgba(169, 201, 245, 0.42)',
    glowBottom: 'rgba(220, 234, 251, 0.65)',
  },
  Glycerin: {
    eyebrow: 'HUMECTANT • WATER-BINDING',
    metric: 'Deep Hydration',
    metricIsNumeric: false,
    subLabel: 'Draws & holds surface moisture',
    targetLayer: 'Stratum Corneum',
    solubility: 'Water-soluble',
    ambientBase:
      'radial-gradient(ellipse 85% 75% at 76% 20%, rgba(252,254,255,0.96) 0%, rgba(218,238,252,0.7) 52%, rgba(186,222,248,0.42) 100%)',
    glowTop: 'rgba(186, 226, 250, 0.42)',
    glowBottom: 'rgba(232, 245, 254, 0.72)',
  },
  Ceramides: {
    eyebrow: 'INTERCELLULAR LIPID • BARRIER SEAL',
    metric: '3 : 1 : 1',
    metricIsNumeric: true,
    subLabel: 'Physiological lipid ratio',
    targetLayer: 'Lipid Matrix',
    solubility: 'Lipid-soluble',
    ambientBase:
      'radial-gradient(ellipse 85% 75% at 50% 16%, rgba(255,253,249,0.96) 0%, rgba(242,240,236,0.78) 50%, rgba(218,228,246,0.5) 100%)',
    glowTop: 'rgba(241, 234, 222, 0.58)',
    glowBottom: 'rgba(216, 228, 248, 0.56)',
  },
  'Salicylic Acid': {
    eyebrow: 'BETA HYDROXY ACID • PORE-CLARIFYING',
    metric: '1% – 2%',
    metricIsNumeric: true,
    subLabel: 'Oil-soluble exfoliation',
    targetLayer: 'Pore Lining',
    solubility: 'Oil-soluble',
    ambientBase:
      'radial-gradient(ellipse 85% 75% at 32% 20%, rgba(249,253,253,0.95) 0%, rgba(218,236,238,0.72) 52%, rgba(192,216,232,0.46) 100%)',
    glowTop: 'rgba(182, 218, 222, 0.42)',
    glowBottom: 'rgba(216, 232, 244, 0.58)',
  },
};

const INGREDIENT_KEYS = Object.keys(EDITORIAL_STAGE_SPECS) as IngredientStageKey[];

interface IngredientTextureStageProps {
  ingredientId: IngredientStageKey;
}

export function IngredientTextureStage({ ingredientId }: IngredientTextureStageProps) {
  const spec = EDITORIAL_STAGE_SPECS[ingredientId];

  return (
    <div
      className="relative flex min-h-[380px] sm:min-h-[420px] w-full flex-col justify-between overflow-hidden rounded-[28px] border border-white/80 bg-[#F8FBFF]/80 p-7 sm:p-8 shadow-[0_24px_50px_-28px_rgba(20,33,61,0.18)] backdrop-blur-md transition-all duration-500 ease-out"
      aria-label={`${ingredientId} clinical overview: ${spec.metric} — ${spec.subLabel}`}
    >
      {/* Restrained Ambient Radial Light Layers (600ms smooth crossfade, zero blank flash) */}
      {INGREDIENT_KEYS.map((key) => {
        const layer = EDITORIAL_STAGE_SPECS[key];
        const isActive = key === ingredientId;
        return (
          <div
            key={key}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-[600ms] ease-out ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ background: layer.ambientBase }}
          >
            <div
              className="absolute -top-14 -right-12 h-56 w-56 rounded-full blur-3xl"
              style={{ backgroundColor: layer.glowTop }}
            />
            <div
              className="absolute -bottom-16 -left-10 h-60 w-60 rounded-full blur-3xl"
              style={{ backgroundColor: layer.glowBottom }}
            />
          </div>
        );
      })}

      {/* Subtle Frost Highlight Veil Along Top Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/55 to-transparent"
      />

      {/* Top-Left Eyebrow */}
      <div className="relative z-10">
        <p
          key={`eyebrow-${ingredientId}`}
          className="ingredient-crossfade text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#475875]"
        >
          {spec.eyebrow}
        </p>
      </div>

      {/* Centerpiece Editorial Display Framed by Hairline Geometric Ring */}
      <div className="relative z-10 my-6 flex items-center justify-center">
        <div
          className="flex h-52 w-52 sm:h-56 sm:w-56 flex-col items-center justify-center rounded-full px-6 text-center transition-all duration-500 ease-out"
          style={{
            border: '1px solid rgba(20, 33, 61, 0.08)',
            background:
              'radial-gradient(circle at 50% 35%, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.18) 100%)',
          }}
        >
          <div key={`center-${ingredientId}`} className="ingredient-crossfade">
            <p
              className={`font-serif font-light tracking-[-0.02em] text-[#14213D] leading-[1.08] ${
                spec.metricIsNumeric
                  ? 'text-[2.45rem] sm:text-[2.75rem] tabular-nums'
                  : 'text-[1.9rem] sm:text-[2.15rem]'
              }`}
            >
              {spec.metric}
            </p>
            <p className="mx-auto mt-2.5 max-w-[16ch] text-xs leading-relaxed text-[#475875]">
              {spec.subLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Minimalist Hairline-Divided Skin-Target Strip */}
      <div
        className="relative z-10 pt-4"
        style={{ borderTop: '1px solid rgba(20, 33, 61, 0.08)' }}
      >
        <div
          key={`specs-${ingredientId}`}
          className="ingredient-crossfade grid grid-cols-2"
        >
          <div className="pr-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#475875]/80">
              Target Layer
            </p>
            <p className="mt-1 font-serif text-[15px] font-normal text-[#14213D]">
              {spec.targetLayer}
            </p>
          </div>

          <div
            className="pl-5"
            style={{ borderLeft: '1px solid rgba(20, 33, 61, 0.08)' }}
          >
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#475875]/80">
              Solubility
            </p>
            <p className="mt-1 font-serif text-[15px] font-normal text-[#14213D]">
              {spec.solubility}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
