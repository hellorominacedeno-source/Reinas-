import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ResilientImage } from './BrandCrest';
import {
  COMMERCIAL_SERVICES,
  RESIDENTIAL_SERVICES,
  type Translations,
} from '../data/translations';
import type { PropertyType, ServiceLevel } from '../utils/estimator';

interface ServicesSectionProps {
  t: Translations;
  onSelectService: (propertyType: PropertyType, serviceLevel: ServiceLevel) => void;
}

export function ServicesSection({ t, onSelectService }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<'residential' | 'commercial'>('residential');
  const services = activeTab === 'residential' ? RESIDENTIAL_SERVICES : COMMERCIAL_SERVICES;

  return (
    <section id="services" className="scroll-mt-20 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-dark">{t.services_eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-teal-dark sm:text-4xl">
              {t.services_title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal/75">
              {t.services_subtitle}
            </p>
          </div>

          {/* Interactive Service Category Tabs */}
          <div
            role="tablist"
            aria-label={t.services_title}
            className="inline-flex shrink-0 self-start rounded-xl border border-gold-champagne/40 bg-gold-soft/60 p-1 md:self-auto"
          >
            <button
              type="button"
              role="tab"
              id="tab-residential"
              aria-selected={activeTab === 'residential'}
              aria-controls="panel-services"
              onClick={() => setActiveTab('residential')}
              className={`min-h-[40px] whitespace-nowrap rounded-lg px-5 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-teal-deep ${
                activeTab === 'residential'
                  ? 'bg-teal-deep text-white'
                  : 'text-teal-dark hover:text-teal-deep'
              }`}
            >
              {t.tab_residential}
            </button>
            <button
              type="button"
              role="tab"
              id="tab-commercial"
              aria-selected={activeTab === 'commercial'}
              aria-controls="panel-services"
              onClick={() => setActiveTab('commercial')}
              className={`min-h-[40px] whitespace-nowrap rounded-lg px-5 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-teal-deep ${
                activeTab === 'commercial'
                  ? 'bg-teal-deep text-white'
                  : 'text-teal-dark hover:text-teal-deep'
              }`}
            >
              {t.tab_commercial}
            </button>
          </div>
        </div>

        {/* Service Cards Panel */}
        <div
          id="panel-services"
          role="tabpanel"
          aria-labelledby={activeTab === 'residential' ? 'tab-residential' : 'tab-commercial'}
          className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3"
        >
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gold-champagne/30 bg-white transition-shadow duration-200 hover:shadow-soft"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-teal-dark/10">
                <ResilientImage
                  src={service.image}
                  alt={t[service.titleKey]}
                  fallbackLabel={t[service.titleKey]}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                {service.popular && (
                  <p className="mb-1.5 text-xs font-semibold text-gold-dark">
                    {t.badge_popular}
                  </p>
                )}

                <h3 className="font-serif text-2xl font-semibold text-teal-dark">
                  {t[service.titleKey]}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                  {t[service.descKey]}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-gold-soft pt-5 text-sm text-charcoal/85">
                  {service.bullets.map((bKey) => (
                    <li key={bKey} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep"
                        aria-hidden="true"
                      />
                      <span>{t[bKey]}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    aria-label={`${t.service_cta} — ${t[service.titleKey]}`}
                    onClick={() =>
                      onSelectService(service.quotePropertyType, service.quoteServiceLevel)
                    }
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-teal-deep/25 bg-cream-warm px-4 py-2.5 text-sm font-semibold text-teal-dark transition-colors duration-200 hover:border-teal-deep hover:bg-teal-deep hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep"
                  >
                    <span>{t.service_cta}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
