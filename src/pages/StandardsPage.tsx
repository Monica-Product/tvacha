import { ArrowRight } from 'lucide-react';
import { STANDARD_PRINCIPLES } from '../data/standards';
import { RouteView } from '../components/Header';

interface StandardsPageProps {
  onNavigate: (route: RouteView) => void;
}

const INFORMATION_CATEGORIES = [
  {
    label: 'Verified product information',
    description:
      'Product names, pack sizes, official product photographs, complete INCI lists, and INR MRP checked directly against official brand pages.',
  },
  {
    label: 'Manufacturer claims',
    description:
      'Explicitly attributed as brand-intended benefits so you always know what comes from the manufacturer.',
  },
  {
    label: 'Scientific evidence',
    description:
      'Ingredient mechanisms and concentration ranges grounded in published dermatological literature and regulatory safety opinions.',
  },
  {
    label: 'General educational explanations',
    description:
      'Plain-language summaries designed to clarify skincare concepts without replacing personalised medical care.',
  },
  {
    label: 'Unknown or unverified details',
    description:
      'Whenever exact percentages, independent batch tests, or live pricing cannot be confirmed, we state that openly rather than guessing.',
  },
];

export function StandardsPage({ onNavigate }: StandardsPageProps) {
  return (
    <div>
      {/* Luminous Mint-Teal & Glacier Editorial Header */}
      <section className="bg-gradient-to-b from-[#0D9488]/16 via-[#DCEAFB]/70 to-[#F8FBFF]">
        <div className="mx-auto max-w-6xl px-6 pt-36 pb-12 sm:px-10 md:pt-40 lg:pt-44 sm:pb-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#0D9488]">Our standards</p>
            <h1 className="balance-text mt-2 font-serif text-4xl font-light leading-tight tracking-[-0.015em] text-[#14213D] sm:text-5xl">
              How every product earns its place here.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#475875] sm:text-base">
              We evaluate individual products rather than approving or rejecting entire brands. A
              respected brand can release a formula that lacks clear disclosure, while an everyday
              brand can formulate an exceptional staple.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10 sm:py-14">
        {/* Core Philosophy Triad */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-3xl border border-[#A9C9F5]/45 bg-[#DCEAFB]/55 p-7">
            <h2 className="font-serif text-xl font-normal text-[#14213D]">
              &ldquo;Clean beauty&rdquo; has no universal scientific definition
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475875]">
              Every retailer defines &ldquo;clean&rdquo; differently. Instead of relying on vague
              exclusion lists, we explain what ingredients actually do and why they are in the
              bottle.
            </p>
          </div>

          <div className="rounded-3xl border border-[#0D9488]/20 bg-[#E6F6F4]/65 p-7">
            <h2 className="font-serif text-xl font-normal text-[#14213D]">
              Natural is not automatically safer than synthetic
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475875]">
              Many lab-synthesised ingredients (such as glycerin, panthenol, or cosmetic-grade
              mineral oil) are remarkably gentle, while some natural essential oils frequently
              trigger contact allergy.
            </p>
          </div>

          <div className="rounded-3xl border border-[#A9C9F5]/45 bg-white/90 p-7">
            <h2 className="font-serif text-xl font-normal text-[#14213D]">
              Transparency, not fear-based marketing
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475875]">
              We never label ingredients as &ldquo;toxic&rdquo; without dose and regulatory context.
              Our goal is calm, evidence-informed clarity so you can choose confidently.
            </p>
          </div>
        </section>

        {/* Six Selection Principles */}
        <section className="mt-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#3B6EC2]">
              Evaluation framework
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-[#14213D]">
              Our six selection principles
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475875]">
              Every product in our catalogue is reviewed against the same six standards before
              publication and re-checked periodically.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2">
            {STANDARD_PRINCIPLES.map((principle) => (
              <article
                key={principle.number}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#A9C9F5]/40 bg-white/92 shadow-[0_14px_34px_-26px_rgba(20,33,61,0.12)]"
              >
                <div
                  className="h-1 w-full"
                  style={{ backgroundColor: principle.accentHex }}
                  aria-hidden="true"
                />
                <div className="flex flex-1 flex-col p-7">
                  <span className="font-serif text-sm font-medium text-[#3B6EC2] tabular-nums">
                    {principle.number}.
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-light text-[#14213D]">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475875]">
                    {principle.summary}
                  </p>

                  <div className="mt-5 border-t border-[#A9C9F5]/30 pt-4">
                    <p className="text-xs font-semibold text-[#3B6EC2]">What we check</p>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#475875]">
                      {principle.whatWeCheck.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-auto pt-4 text-xs leading-relaxed text-[#14213D]">
                    <span className="font-semibold text-[#3B6EC2]">What we avoid: </span>
                    {principle.whatWeAvoid}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Information Distinction Framework */}
        <section className="mt-16 border-t border-[#A9C9F5]/40 pt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0D9488]">Clarity of claims</p>
            <h2 className="mt-2 font-serif text-3xl font-light text-[#14213D]">
              How we separate claims from evidence
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475875]">
              When reading any product breakdown, we keep facts, brand intent, and scientific
              evidence clearly separated across five categories.
            </p>
          </div>

          <div className="mt-8 divide-y divide-[#A9C9F5]/30 rounded-3xl border border-[#A9C9F5]/40 bg-white/92 px-7 sm:px-8">
            {INFORMATION_CATEGORIES.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
              >
                <div className="font-serif text-lg font-normal text-[#14213D] sm:col-span-4">
                  {item.label}
                </div>
                <div className="text-sm leading-relaxed text-[#475875] sm:col-span-8">
                  {item.description}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#A9C9F5]/45 bg-gradient-to-r from-[#DCEAFB]/70 to-[#E6F6F4]/60 px-7 py-7">
            <p className="max-w-xl text-sm leading-relaxed text-[#14213D]">
              Ready to see these standards in action? Browse our verified formulas and explore
              plain-language ingredient guides for every bottle.
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'shop' })}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#14213D] px-6 py-2.5 text-sm font-medium text-[#F8FBFF] whitespace-nowrap transition-colors hover:bg-[#3B6EC2] cursor-pointer"
            >
              <span>Explore Skincare</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
