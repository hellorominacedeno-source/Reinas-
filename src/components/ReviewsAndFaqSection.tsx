import { useState } from 'react';
import { ChevronDown, MessageSquare, Phone, Star } from 'lucide-react';
import { BrandCrest } from './BrandCrest';
import {
  FAIRFIELD_TOWNS,
  PHONE_DISPLAY,
  PHONE_E164,
  type FairfieldTown,
} from '../utils/estimator';
import type { Translations } from '../data/translations';

interface ReviewsAndFaqSectionProps {
  t: Translations;
  onSelectTown: (town: FairfieldTown) => void;
}

export function ReviewsAndFaqSection({ t, onSelectTown }: ReviewsAndFaqSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const reviews = [
    { id: 'rev-1', text: t.rev_1_text, name: t.rev_1_name, loc: t.rev_1_loc },
    { id: 'rev-2', text: t.rev_2_text, name: t.rev_2_name, loc: t.rev_2_loc },
    { id: 'rev-3', text: t.rev_3_text, name: t.rev_3_name, loc: t.rev_3_loc },
  ];

  const faqs = [
    { id: 'faq-1', q: t.faq_1_q, a: t.faq_1_a },
    { id: 'faq-2', q: t.faq_2_q, a: t.faq_2_a },
    { id: 'faq-3', q: t.faq_3_q, a: t.faq_3_a },
  ];

  return (
    <>
      {/* Client Testimonials */}
      <section id="reviews" className="scroll-mt-20 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-dark">{t.reviews_eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-teal-dark sm:text-4xl">
              {t.reviews_title}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-gold-champagne/30 bg-white p-7"
              >
                <div>
                  <div className="flex items-center gap-1 text-gold-champagne" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-gold-champagne text-gold-champagne"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                    {review.text}
                  </p>
                </div>

                <div className="mt-6 border-t border-gold-soft pt-4">
                  <p className="font-serif text-lg font-semibold text-teal-dark">
                    {review.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-charcoal/65">
                    {review.loc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq" className="scroll-mt-20 border-t border-gold-champagne/25 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold text-gold-dark">{t.faq_eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-teal-dark sm:text-4xl">
              {t.faq_title}
            </h2>
          </div>

          <div className="mt-10 divide-y divide-gold-champagne/30 border-y border-gold-champagne/30">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `${faq.id}-panel`;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-teal-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep"
                  >
                    <span className="font-serif text-lg font-semibold text-teal-dark sm:text-xl">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-gold-dark transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div id={panelId} className="pb-6 pr-8 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-teal-dark pb-24 pt-16 text-cream-warm sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-4">
              <div className="flex items-center gap-3">
                <BrandCrest inverted />
                <div className="leading-none">
                  <p className="font-script text-3xl font-bold text-white">Reina&apos;s</p>
                  <p className="mt-0.5 text-[10px] font-semibold tracking-[0.22em] text-gold-champagne uppercase">
                    {t.brand_sub}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-warm/75">
                {t.footer_about}
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold tracking-wider text-gold-champagne">
                {t.footer_links}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-cream-warm/80">
                <li>
                  <a href="#services" className="transition-colors hover:text-gold-champagne">
                    {t.nav_services}
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="transition-colors hover:text-gold-champagne">
                    {t.nav_gallery}
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors hover:text-gold-champagne">
                    {t.nav_about}
                  </a>
                </li>
                <li>
                  <a href="#quote" className="transition-colors hover:text-gold-champagne">
                    {t.nav_cta}
                  </a>
                </li>
              </ul>
            </div>

            {/* Service Areas */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-wider text-gold-champagne">
                {t.footer_areas}
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-cream-warm/80">
                {FAIRFIELD_TOWNS.map((town) => (
                  <li key={town}>
                    <button
                      type="button"
                      onClick={() => onSelectTown(town)}
                      className="text-left transition-colors hover:text-gold-champagne focus-visible:outline-2 focus-visible:outline-gold-champagne"
                    >
                      {town}, CT
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Reina */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-wider text-gold-champagne">
                {t.footer_contact}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-cream-warm/85">
                <li>
                  <a
                    href={`tel:${PHONE_E164}`}
                    className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-gold-champagne tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-gold-champagne" aria-hidden="true" />
                    <span>{PHONE_DISPLAY}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`sms:${PHONE_E164}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-gold-champagne"
                  >
                    <MessageSquare className="h-4 w-4 text-gold-champagne" aria-hidden="true" />
                    <span>{t.footer_sms}</span>
                  </a>
                </li>
                <li className="text-xs text-cream-warm/70">{t.footer_hours}</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-6 text-xs text-cream-warm/65 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} Reina&apos;s Royal Touch Cleaning. {t.footer_rights}
            </p>
            <p>{t.footer_tagline}</p>
          </div>
        </div>
      </footer>

      {/* Compact Floating Direct Contact Bar */}
      <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2">
        <a
          href={`sms:${PHONE_E164}`}
          className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full border border-gold-champagne/70 bg-white px-4 py-2 text-xs font-semibold text-teal-dark shadow-soft transition-colors hover:bg-gold-soft focus-visible:outline-2 focus-visible:outline-teal-deep"
        >
          <MessageSquare className="h-3.5 w-3.5 text-teal-deep" aria-hidden="true" />
          <span>{t.float_text}</span>
        </a>
        <a
          href={`tel:${PHONE_E164}`}
          className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full border border-gold-champagne/50 bg-teal-dark px-4 py-2 text-xs font-semibold text-white shadow-soft transition-colors hover:bg-teal-deep focus-visible:outline-2 focus-visible:outline-gold-champagne"
        >
          <Phone className="h-3.5 w-3.5 text-gold-champagne" aria-hidden="true" />
          <span>{t.float_call}</span>
        </a>
      </div>
    </>
  );
}
