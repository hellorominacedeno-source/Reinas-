import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { ResilientImage } from './BrandCrest';
import { GALLERY_ITEMS, IMAGES, type Translations } from '../data/translations';
import { clampSliderPercent } from '../utils/estimator';

interface BeforeAfterSectionProps {
  t: Translations;
}

export function BeforeAfterSection({ t }: BeforeAfterSectionProps) {
  const [percent, setPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(clampSliderPercent(next));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPercent((prev) => clampSliderPercent(prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPercent((prev) => clampSliderPercent(prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPercent(5);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPercent(95);
    }
  };

  return (
    <>
      {/* Interactive Before & After Comparison */}
      <section className="border-y border-gold-champagne/25 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-gold-dark">{t.ba_eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-teal-dark sm:text-4xl">
              {t.ba_title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal/75">
              {t.ba_subtitle}
            </p>
          </div>

          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label={t.ba_aria}
            aria-valuemin={5}
            aria-valuemax={95}
            aria-valuenow={percent}
            aria-valuetext={`${percent}%`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative mt-10 aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-gold-champagne/40 bg-teal-dark shadow-soft touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-deep sm:aspect-[16/9]"
          >
            {/* After layer (Full gleaming kitchen) */}
            <ResilientImage
              src={IMAGES.kitchen}
              alt="Sparkling clean marble kitchen after Reina's Royal Touch Cleaning"
              fallbackLabel={t.ba_after}
              className="pointer-events-none h-full w-full object-cover brightness-105 contrast-[1.06] saturate-[1.12]"
            />

            {/* Before layer (Clipped dulled kitchen) */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
            >
              <ResilientImage
                src={IMAGES.kitchen}
                alt="Kitchen before Reina's Royal Touch Cleaning detailing"
                fallbackLabel={t.ba_before}
                className="h-full w-full object-cover brightness-[0.80] contrast-[0.88] saturate-[0.40] sepia-[0.20]"
              />
            </div>

            {/* Measured corner captions */}
            <div className="pointer-events-none absolute left-4 top-4 rounded-lg bg-charcoal/80 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              {t.ba_before}
            </div>
            <div className="pointer-events-none absolute right-4 top-4 rounded-lg bg-teal-dark/90 px-3.5 py-1.5 text-xs font-semibold text-gold-champagne backdrop-blur-sm">
              {t.ba_after}
            </div>

            {/* Divider line + tactile handle */}
            <div
              className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-gold-champagne shadow-[0_0_16px_rgba(18,62,65,0.5)]"
              style={{ left: `${percent}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-gold-champagne bg-teal-dark text-gold-champagne shadow-glass">
                <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Visual Showcase Gallery */}
      <section id="gallery" className="scroll-mt-20 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-dark">{t.gal_eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-teal-dark sm:text-4xl">
              {t.gal_title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal/75">
              {t.gal_subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.num}
                className={`group relative overflow-hidden rounded-2xl border border-gold-champagne/30 bg-teal-dark ${item.span}`}
              >
                <div className="h-72 w-full sm:h-80">
                  <ResilientImage
                    src={item.image}
                    alt={t[item.labelKey]}
                    fallbackLabel={t[item.labelKey]}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-teal-dark/85 via-teal-dark/35 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-baseline gap-3 p-6 text-white">
                  <span className="font-serif text-sm font-semibold text-gold-champagne tabular-nums">
                    {item.num}
                  </span>
                  <span className="font-serif text-xl font-semibold text-white">
                    {t[item.labelKey]}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
