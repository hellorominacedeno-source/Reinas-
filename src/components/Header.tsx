import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandCrest } from './BrandCrest';
import type { Language } from '../utils/estimator';
import { PHONE_DISPLAY, PHONE_E164 } from '../utils/estimator';
import type { Translations } from '../data/translations';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
}

export function Header({ lang, onLanguageChange, t }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#services', label: t.nav_services },
    { href: '#gallery', label: t.nav_gallery },
    { href: '#about', label: t.nav_about },
    { href: '#areas', label: t.nav_areas },
    { href: '#reviews', label: t.nav_reviews },
    { href: '#faq', label: t.nav_faq },
  ];

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gold-champagne/25 bg-cream-warm/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-deep"
          aria-label="Reina's Royal Touch Cleaning — Home"
        >
          <BrandCrest compact />
          <span className="flex flex-col leading-none">
            <span className="font-script text-[1.65rem] font-bold leading-none text-teal-dark">
              Reina&apos;s
            </span>
            <span className="mt-0.5 text-[10px] font-semibold tracking-[0.2em] text-teal-deep/90 uppercase">
              {t.brand_sub}
            </span>
          </span>
        </a>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-charcoal/85 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-200 hover:border-gold-champagne hover:text-teal-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-deep"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switcher + Primary CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-lg border border-gold-champagne/40 bg-gold-soft/55 p-0.5"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[32px] whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-teal-deep ${
                lang === 'en'
                  ? 'bg-teal-deep text-white'
                  : 'text-teal-dark hover:text-teal-deep'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('es')}
              aria-pressed={lang === 'es'}
              className={`min-h-[32px] whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-teal-deep ${
                lang === 'es'
                  ? 'bg-teal-deep text-white'
                  : 'text-teal-dark hover:text-teal-deep'
              }`}
            >
              ES
            </button>
          </div>

          <a
            href="#quote"
            className="hidden min-h-[40px] items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-teal-deep px-5 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep sm:inline-flex"
          >
            {t.nav_cta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.close_menu : t.open_menu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gold-champagne/40 text-teal-dark transition-colors hover:bg-gold-soft/70 focus-visible:outline-2 focus-visible:outline-teal-deep lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-gold-champagne/25 bg-cream-warm px-4 pb-6 pt-3 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobile}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-teal-dark transition-colors hover:bg-gold-soft/60"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-gold-champagne/25 pt-4">
            <a
              href="#quote"
              onClick={closeMobile}
              className="flex min-h-[44px] items-center justify-center rounded-lg bg-teal-deep px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
            >
              {t.hero_cta_primary}
            </a>
            <a
              href={`tel:${PHONE_E164}`}
              className="flex min-h-[44px] items-center justify-center rounded-lg border border-gold-champagne/60 bg-white px-5 py-2.5 text-sm font-semibold text-teal-dark transition-colors hover:bg-gold-soft/50"
            >
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
