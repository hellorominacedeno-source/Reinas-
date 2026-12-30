import { ArrowRight, Phone, Star } from 'lucide-react';
import { ResilientImage } from './BrandCrest';
import { IMAGES, type Translations } from '../data/translations';
import { PHONE_DISPLAY, PHONE_E164 } from '../utils/estimator';

interface HeroSectionProps {
  t: Translations;
}

export function HeroSection({ t }: HeroSectionProps) {
  const steps = [
    { num: '01', title: t.step_1_title, desc: t.step_1_desc },
    { num: '02', title: t.step_2_title, desc: t.step_2_desc },
    { num: '03', title: t.step_3_title, desc: t.step_3_desc },
  ];

  return (
    <>
      <section id="top" className="relative overflow-hidden pb-16 pt-10 sm:pb-20 lg:pb-24 lg:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Proposition */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold tracking-wide text-gold-dark">
                {t.hero_badge}
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.1vw,3.65rem)] font-semibold leading-[1.08] tracking-tight text-teal-dark">
                {t.hero_title}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/80 sm:text-lg">
                {t.hero_subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#quote"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-teal-deep px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep"
                >
                  <span>{t.hero_cta_primary}</span>
                  <ArrowRight className="h-4 w-4 text-gold-champagne" aria-hidden="true" />
                </a>

                <a
                  href={`tel:${PHONE_E164}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-gold-champagne/70 bg-white px-6 py-3 text-sm font-semibold text-teal-dark transition-colors duration-200 hover:bg-gold-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep"
                >
                  <Phone className="h-4 w-4 text-teal-deep" aria-hidden="true" />
                  <span className="tabular-nums">{PHONE_DISPLAY}</span>
                </a>
              </div>

              {/* Quiet unboxed trust metadata strip */}
              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-gold-champagne/30 pt-6 text-sm font-medium text-charcoal/75">
                <span className="whitespace-nowrap">{t.meta_1}</span>
                <span aria-hidden="true" className="text-gold-dark">·</span>
                <span className="whitespace-nowrap">{t.meta_2}</span>
                <span aria-hidden="true" className="hidden text-gold-dark sm:inline">·</span>
                <span className="whitespace-nowrap">{t.meta_3}</span>
              </div>
            </div>

            {/* Right Dominant Visual Carrier */}
            <div className="flex flex-col lg:col-span-6">
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-gold-champagne/35 bg-teal-dark shadow-soft">
                <ResilientImage
                  src={IMAGES.heroLiving}
                  alt="Spotless sunlit luxury living room in Fairfield County maintained by Reina's Royal Touch Cleaning"
                  fallbackLabel={t.hero_img_caption}
                  loading="eager"
                  className="h-72 w-full object-cover sm:h-96 lg:h-full lg:min-h-[450px]"
                />
                {/* Measured bottom contrast scrim */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-teal-dark/95 via-teal-dark/60 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-end sm:p-6">
                  <div className="min-w-0">
                    <p className="font-script text-2xl text-gold-champagne">
                      Reina&apos;s Royal Touch
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-cream-warm/95 sm:text-sm">
                      {t.hero_img_caption}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 rounded-xl border border-gold-champagne/40 bg-teal-dark/92 px-4 py-2.5 text-cream-warm backdrop-blur-sm">
                    <span className="font-serif text-2xl font-bold text-gold-champagne tabular-nums">
                      25+
                    </span>
                    <div className="leading-tight">
                      <p className="whitespace-nowrap text-xs font-semibold text-white">
                        {t.stat_card_title}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 whitespace-nowrap text-[11px] text-cream-warm/85">
                        <Star className="h-3 w-3 shrink-0 fill-gold-champagne text-gold-champagne" aria-hidden="true" />
                        <span className="tabular-nums">5.0</span>
                        <span aria-hidden="true">·</span>
                        <span>{t.stat_card_sub}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural 3-Step Process Strip */}
      <section className="border-y border-gold-champagne/25 bg-teal-dark py-14 text-cream-warm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-gold-champagne">
                {t.proc_eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-white sm:text-3xl">
                {t.proc_title}
              </h2>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/15 pt-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.num} className="flex flex-col">
                <span className="font-serif text-xl font-semibold text-gold-champagne tabular-nums">
                  {step.num}.
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-warm/80">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
