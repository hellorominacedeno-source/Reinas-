import { useState } from 'react';
import { Check, CheckCircle2, Copy, MessageSquare, Phone } from 'lucide-react';
import {
  FAIRFIELD_TOWNS,
  PHONE_DISPLAY,
  PHONE_E164,
  buildQuoteSmsData,
  calculateEstimate,
  validateContactFields,
  type CleaningFrequency,
  type FairfieldTown,
  type Language,
  type PropertyType,
  type ServiceLevel,
  type ValidationErrors,
} from '../utils/estimator';
import type { Translations } from '../data/translations';

interface QuoteEstimatorSectionProps {
  lang: Language;
  t: Translations;
  propertyType: PropertyType;
  serviceLevel: ServiceLevel;
  rooms: number;
  frequency: CleaningFrequency;
  town: FairfieldTown;
  onPropertyTypeChange: (prop: PropertyType) => void;
  onServiceLevelChange: (level: ServiceLevel) => void;
  onRoomsChange: (rooms: number) => void;
  onFrequencyChange: (freq: CleaningFrequency) => void;
  onTownChange: (town: FairfieldTown) => void;
  onResetAll: () => void;
}

export function QuoteEstimatorSection({
  lang,
  t,
  propertyType,
  serviceLevel,
  rooms,
  frequency,
  town,
  onPropertyTypeChange,
  onServiceLevelChange,
  onRoomsChange,
  onFrequencyChange,
  onTownChange,
  onResetAll,
}: QuoteEstimatorSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const estimate = calculateEstimate({ serviceLevel, rooms, frequency });

  const propLabel = propertyType === 'Residential' ? t.opt_residential : t.opt_commercial;

  const levelLabels: Record<ServiceLevel, string> = {
    Standard: t.lvl_standard,
    'Deep Clean': t.lvl_deep,
    'Move-In/Out': t.lvl_move,
    Commercial: t.lvl_commercial,
  };

  const freqShortLabels: Record<CleaningFrequency, string> = {
    'One-Time': t.freq_onetime,
    Weekly: t.freq_weekly_short,
    'Bi-Weekly': t.freq_biweekly_short,
    Monthly: t.freq_monthly_short,
  };

  const smsData = buildQuoteSmsData(
    { propertyType, serviceLevel, rooms, frequency, town },
    lang,
    {
      propLabel,
      levelLabel: levelLabels[serviceLevel],
      freqLabel: freqShortLabels[frequency],
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactFields({ name, phone, email, notes }, lang);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    setSubmittedName(name.trim());
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setErrors({});
    setSubmittedName(null);
    onResetAll();
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(smsData.body);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const serviceLevels: ServiceLevel[] = ['Standard', 'Deep Clean', 'Move-In/Out', 'Commercial'];

  const confirmationText =
    lang === 'en'
      ? `Thank you, ${submittedName}! Reina's Royal Touch Cleaning has received your inquiry for ${town}, CT (${propLabel} · ${levelLabels[serviceLevel]} · ${estimate.formatted}). Reina or her team will contact you shortly—or feel free to call/text ${PHONE_DISPLAY} anytime.`
      : `¡Gracias, ${submittedName}! Reina's Royal Touch Cleaning ha recibido tu solicitud para ${town}, CT (${propLabel} · ${levelLabels[serviceLevel]} · ${estimate.formatted}). Nos comunicaremos contigo muy pronto—o puedes llamar/escribir al ${PHONE_DISPLAY}.`;

  return (
    <section id="quote" className="scroll-mt-20 border-y border-gold-champagne/25 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-gold-dark">{t.quote_eyebrow}</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-teal-dark sm:text-4xl">
            {t.quote_title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-charcoal/75">
            {t.quote_subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Estimator Form Column */}
          <div className="rounded-2xl border border-gold-champagne/35 bg-cream-warm p-6 sm:p-8 lg:col-span-7">
            {submittedName ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-start py-6"
              >
                <CheckCircle2 className="h-12 w-12 text-teal-deep" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-teal-dark sm:text-3xl">
                  {t.confirm_title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-charcoal/80">
                  {confirmationText}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={smsData.href}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-teal-deep px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>{t.btn_text_reina}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-lg border border-gold-champagne/60 bg-white px-5 py-2.5 text-sm font-semibold text-teal-dark transition-colors hover:bg-gold-soft/60"
                  >
                    {t.confirm_reset}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Property Type */}
                <fieldset>
                  <legend className="text-sm font-semibold text-teal-dark">
                    {t.form_prop_type}
                  </legend>
                  <div className="mt-2.5 grid grid-cols-2 gap-3">
                    {(['Residential', 'Commercial'] as PropertyType[]).map((prop) => {
                      const active = propertyType === prop;
                      return (
                        <button
                          key={prop}
                          type="button"
                          aria-pressed={active}
                          onClick={() => onPropertyTypeChange(prop)}
                          className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-teal-deep ${
                            active
                              ? 'border-teal-deep bg-teal-deep text-white'
                              : 'border-gold-champagne/45 bg-white text-charcoal/85 hover:border-teal-deep/50'
                          }`}
                        >
                          {prop === 'Residential' ? t.opt_residential : t.opt_commercial}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Service Level */}
                <fieldset>
                  <legend className="text-sm font-semibold text-teal-dark">
                    {t.form_service_level}
                  </legend>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {serviceLevels.map((lvl) => {
                      const active = serviceLevel === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          aria-pressed={active}
                          onClick={() => onServiceLevelChange(lvl)}
                          className={`min-h-[44px] whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-teal-deep sm:text-sm ${
                            active
                              ? 'border-teal-deep bg-teal-deep text-white'
                              : 'border-gold-champagne/45 bg-white text-charcoal/85 hover:border-teal-deep/50'
                          }`}
                        >
                          {levelLabels[lvl]}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Rooms / Areas Range Slider */}
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor="rooms-slider" className="text-sm font-semibold text-teal-dark">
                      {t.form_size}
                    </label>
                    <span className="font-serif text-lg font-semibold text-teal-deep tabular-nums">
                      {rooms} {t.rooms_unit}
                    </span>
                  </div>
                  <input
                    id="rooms-slider"
                    type="range"
                    min={1}
                    max={12}
                    step={1}
                    value={rooms}
                    onChange={(e) => onRoomsChange(Number(e.target.value))}
                    className="brand-slider mt-3"
                  />
                  <div className="mt-2 flex justify-between gap-2 text-xs text-charcoal/65">
                    <span>{t.size_small}</span>
                    <span className="hidden sm:inline">{t.size_med}</span>
                    <span>{t.size_large}</span>
                  </div>
                </div>

                {/* Frequency & Town */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="frequency-select"
                      className="block text-sm font-semibold text-teal-dark"
                    >
                      {t.form_frequency}
                    </label>
                    <select
                      id="frequency-select"
                      value={frequency}
                      onChange={(e) => onFrequencyChange(e.target.value as CleaningFrequency)}
                      className="mt-2 min-h-[44px] w-full rounded-xl border border-gold-champagne/50 bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-teal-deep focus:outline-none focus:ring-2 focus:ring-teal-deep/20"
                    >
                      <option value="One-Time">{t.freq_onetime}</option>
                      <option value="Weekly">{t.freq_weekly}</option>
                      <option value="Bi-Weekly">{t.freq_biweekly}</option>
                      <option value="Monthly">{t.freq_monthly}</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="town-select"
                      className="block text-sm font-semibold text-teal-dark"
                    >
                      {t.form_town}
                    </label>
                    <select
                      id="town-select"
                      value={town}
                      onChange={(e) => onTownChange(e.target.value as FairfieldTown)}
                      className="mt-2 min-h-[44px] w-full rounded-xl border border-gold-champagne/50 bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-teal-deep focus:outline-none focus:ring-2 focus:ring-teal-deep/20"
                    >
                      {FAIRFIELD_TOWNS.map((tName) => (
                        <option key={tName} value={tName}>
                          {tName}, CT
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 gap-4 border-t border-gold-champagne/30 pt-6 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="client-name"
                      className="block text-sm font-semibold text-teal-dark"
                    >
                      {t.form_name} <span aria-hidden="true" className="text-gold-dark">*</span>
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={t.placeholder_name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'client-name-error' : undefined}
                      className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600/20'
                          : 'border-gold-champagne/50 focus:border-teal-deep focus:ring-teal-deep/20'
                      }`}
                    />
                    {errors.name && (
                      <p id="client-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="client-phone"
                      className="block text-sm font-semibold text-teal-dark"
                    >
                      {t.form_phone} <span aria-hidden="true" className="text-gold-dark">*</span>
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder={t.placeholder_phone}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'client-phone-error' : undefined}
                      className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600/20'
                          : 'border-gold-champagne/50 focus:border-teal-deep focus:ring-teal-deep/20'
                      }`}
                    />
                    {errors.phone && (
                      <p id="client-phone-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="client-email"
                      className="block text-sm font-semibold text-teal-dark"
                    >
                      {t.form_email} <span aria-hidden="true" className="text-gold-dark">*</span>
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder={t.placeholder_email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'client-email-error' : undefined}
                      className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600/20'
                          : 'border-gold-champagne/50 focus:border-teal-deep focus:ring-teal-deep/20'
                      }`}
                    />
                    {errors.email && (
                      <p id="client-email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="client-notes"
                      className="block text-sm font-semibold text-teal-dark"
                    >
                      {t.form_notes}
                    </label>
                    <textarea
                      id="client-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.placeholder_notes}
                      className="mt-1.5 w-full rounded-xl border border-gold-champagne/50 bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-teal-deep focus:outline-none focus:ring-2 focus:ring-teal-deep/20"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex min-h-[50px] w-full items-center justify-center rounded-xl bg-teal-deep px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep"
                >
                  {t.form_submit}
                </button>
              </form>
            )}
          </div>

          {/* Sticky Live Estimate Summary Panel */}
          <aside
            aria-label={t.summary_eyebrow}
            className="rounded-2xl border border-gold-champagne/35 bg-teal-dark p-6 text-cream-warm shadow-glass sm:p-8 lg:sticky lg:top-24 lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-wider text-gold-champagne">
              {t.summary_eyebrow}
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-semibold text-white">
              {t.summary_title}
            </h3>

            <dl className="mt-6 space-y-3.5 border-y border-white/15 py-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-cream-warm/75">{t.sum_prop}</dt>
                <dd className="font-semibold text-white" data-testid="summary-prop">
                  {propLabel}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-cream-warm/75">{t.sum_level}</dt>
                <dd className="font-semibold text-white" data-testid="summary-level">
                  {levelLabels[serviceLevel]}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-cream-warm/75">{t.sum_size}</dt>
                <dd className="font-semibold text-white tabular-nums" data-testid="summary-size">
                  {rooms} {t.rooms_unit}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-cream-warm/75">{t.sum_freq}</dt>
                <dd className="font-semibold text-white" data-testid="summary-freq">
                  {freqShortLabels[frequency]}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-cream-warm/75">{t.sum_town}</dt>
                <dd className="font-semibold text-white" data-testid="summary-town">
                  {town}, CT
                </dd>
              </div>
            </dl>

            <div className="mt-6">
              <p className="text-xs font-semibold tracking-wider text-gold-champagne">
                {t.sum_range_label}
              </p>
              <p
                data-testid="summary-price"
                className="mt-1.5 font-serif text-4xl font-semibold text-white tabular-nums"
              >
                {estimate.formatted}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-cream-warm/75">
                {t.sum_disclaimer}
              </p>
            </div>

            <div className="mt-7 space-y-3">
              <a
                href={smsData.href}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gold-champagne px-5 py-3 text-sm font-semibold text-teal-dark transition-colors duration-200 hover:bg-gold-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-champagne"
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.btn_text_reina}</span>
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-champagne"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-gold-champagne" aria-hidden="true" />
                    <span>{t.btn_copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-gold-champagne" aria-hidden="true" />
                    <span>{t.btn_copy_quote}</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-5 flex items-center justify-center gap-2 text-xs text-cream-warm/80">
              <span>{t.or_call}</span>
              <a
                href={`tel:${PHONE_E164}`}
                className="inline-flex items-center gap-1 font-semibold text-gold-champagne underline-offset-4 hover:underline tabular-nums"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{PHONE_DISPLAY}</span>
              </a>
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
