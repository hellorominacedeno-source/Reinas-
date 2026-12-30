import { MapPin } from 'lucide-react';
import { FAIRFIELD_TOWNS, type FairfieldTown } from '../utils/estimator';
import type { Translations } from '../data/translations';

interface AboutAndAreasSectionProps {
  t: Translations;
  selectedTown: FairfieldTown;
  onSelectTown: (town: FairfieldTown) => void;
}

export function AboutAndAreasSection({
  t,
  selectedTown,
  onSelectTown,
}: AboutAndAreasSectionProps) {
  const values = [
    { num: '01', title: t.val_1_title, desc: t.val_1_desc },
    { num: '02', title: t.val_2_title, desc: t.val_2_desc },
    { num: '03', title: t.val_3_title, desc: t.val_3_desc },
    { num: '04', title: t.val_4_title, desc: t.val_4_desc },
  ];

  return (
    <>
      {/* Our Story / About Reina */}
      <section id="about" className="scroll-mt-20 border-y border-gold-champagne/25 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Editorial Narrative */}
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-gold-dark">{t.about_eyebrow}</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-teal-dark sm:text-4xl">
                {t.about_title}
              </h2>

              <p className="mt-6 text-base leading-relaxed text-charcoal/80">
                {t.about_p1}
              </p>
              <p className="mt-4 text-base leading-relaxed text-charcoal/80">
                {t.about_p2}
              </p>

              {/* Refined editorial quote separated with top/bottom hairlines (no thick left border) */}
              <blockquote className="mt-8 border-y border-gold-champagne/40 py-6">
                <p className="font-serif text-lg italic leading-relaxed text-teal-dark sm:text-xl">
                  {t.about_quote}
                </p>
                <footer className="mt-3 font-script text-2xl text-gold-dark">
                  — Reina
                </footer>
              </blockquote>
            </div>

            {/* 4 Clean Editorial Principles */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
              {values.map((val) => (
                <div
                  key={val.num}
                  className="rounded-2xl border border-gold-champagne/30 bg-cream-warm p-6"
                >
                  <span className="font-serif text-lg font-semibold text-gold-dark tabular-nums">
                    {val.num}.
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-teal-dark">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fairfield County Service Areas */}
      <section id="areas" className="scroll-mt-20 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-dark">{t.areas_eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-teal-dark sm:text-4xl">
              {t.areas_title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal/75">
              {t.areas_subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {FAIRFIELD_TOWNS.map((town) => {
              const isSelected = selectedTown === town;
              return (
                <button
                  key={town}
                  type="button"
                  onClick={() => onSelectTown(town)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[112px] flex-col items-start justify-between rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep ${
                    isSelected
                      ? 'border-teal-deep bg-teal-dark text-white shadow-soft'
                      : 'border-gold-champagne/35 bg-white text-teal-dark hover:border-teal-deep/50 hover:shadow-soft'
                  }`}
                >
                  <div className="flex w-full items-center justify-between text-xs font-semibold">
                    <span className={isSelected ? 'text-gold-champagne' : 'text-gold-dark'}>
                      CT
                    </span>
                    <MapPin
                      className={`h-4 w-4 ${
                        isSelected ? 'text-gold-champagne' : 'text-teal-deep/60'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4">
                    <p
                      className={`font-serif text-xl font-semibold ${
                        isSelected ? 'text-white' : 'text-teal-dark'
                      }`}
                    >
                      {town}
                    </p>
                    <p
                      className={`mt-1 text-xs font-medium ${
                        isSelected ? 'text-cream-warm/80' : 'text-charcoal/65'
                      }`}
                    >
                      {isSelected ? t.area_selected : t.area_avail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
