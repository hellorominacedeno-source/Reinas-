export type Language = 'en' | 'es';
export type PropertyType = 'Residential' | 'Commercial';
export type ServiceLevel = 'Standard' | 'Deep Clean' | 'Move-In/Out' | 'Commercial';
export type CleaningFrequency = 'One-Time' | 'Weekly' | 'Bi-Weekly' | 'Monthly';
export type FairfieldTown = 'Norwalk' | 'Stamford' | 'Greenwich' | 'Darien' | 'Wilton' | 'Westport';

export const FAIRFIELD_TOWNS: readonly FairfieldTown[] = [
  'Norwalk',
  'Stamford',
  'Greenwich',
  'Darien',
  'Wilton',
  'Westport',
] as const;

export const PHONE_DISPLAY = '(203) 858-3685';
export const PHONE_E164 = '+12038583685';

export interface EstimateInput {
  propertyType: PropertyType;
  serviceLevel: ServiceLevel;
  rooms: number;
  frequency: CleaningFrequency;
  town: FairfieldTown;
}

export interface EstimateRange {
  low: number;
  high: number;
  formatted: string;
}

export interface ContactFields {
  name: string;
  phone: string;
  email: string;
  notes?: string;
}

export interface ValidationErrors {
  name?: string;
  phone?: string;
  email?: string;
}

/**
 * Calculates the estimated ballpark price range for Reina's Royal Touch Cleaning.
 * Rounds both bounds to the nearest $5 for clean, transparent presentation.
 */
export function calculateEstimate(input: Pick<EstimateInput, 'serviceLevel' | 'rooms' | 'frequency'>): EstimateRange {
  const clampedRooms = Math.max(1, Math.min(12, Math.round(input.rooms)));
  let base = 115 + clampedRooms * 24;

  if (input.serviceLevel === 'Deep Clean') {
    base *= 1.38;
  } else if (input.serviceLevel === 'Move-In/Out') {
    base *= 1.52;
  } else if (input.serviceLevel === 'Commercial') {
    base *= 1.25;
  }

  if (input.frequency === 'Weekly') {
    base *= 0.85;
  } else if (input.frequency === 'Bi-Weekly') {
    base *= 0.9;
  } else if (input.frequency === 'Monthly') {
    base *= 0.95;
  }

  const low = Math.round(base / 5) * 5;
  const high = Math.round((base * 1.22) / 5) * 5;

  return {
    low,
    high,
    formatted: `$${low} – $${high}`,
  };
}

/**
 * Builds a bilingual pre-filled SMS message body and sms: URI for Reina.
 */
export function buildQuoteSmsData(
  input: EstimateInput,
  lang: Language,
  labels: {
    propLabel: string;
    levelLabel: string;
    freqLabel: string;
  }
): { body: string; href: string } {
  const { formatted } = calculateEstimate(input);
  const body =
    lang === 'en'
      ? `Hi Reina! I'd love a free quote for ${input.propertyType} (${input.serviceLevel}), approx. ${input.rooms} rooms, ${input.frequency}, in ${input.town}, CT. Estimated range: ${formatted}.`
      : `¡Hola Reina! Quisiera una cotización gratis para limpieza ${labels.propLabel} (${labels.levelLabel}), aprox. ${input.rooms} áreas, ${labels.freqLabel}, en ${input.town}, CT. Rango estimado: ${formatted}.`;

  return {
    body,
    href: `sms:${PHONE_E164}?body=${encodeURIComponent(body)}`,
  };
}

/**
 * Validates required lead-capture fields with localized error messages.
 */
export function validateContactFields(fields: ContactFields, lang: Language): ValidationErrors {
  const errors: ValidationErrors = {};
  const trimmedName = fields.name.trim();
  const trimmedPhone = fields.phone.trim();
  const trimmedEmail = fields.email.trim();

  if (trimmedName.length < 2) {
    errors.name =
      lang === 'en'
        ? 'Please enter your full name.'
        : 'Por favor ingresa tu nombre completo.';
  }

  const phoneDigits = trimmedPhone.replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    errors.phone =
      lang === 'en'
        ? 'Please enter a valid 10-digit phone number.'
        : 'Por favor ingresa un número de teléfono válido de 10 dígitos.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email =
      lang === 'en'
        ? 'Please enter a valid email address.'
        : 'Por favor ingresa un correo electrónico válido.';
  }

  return errors;
}

/**
 * Clamps the interactive before/after slider percentage to stay within visible bounds.
 */
export function clampSliderPercent(percent: number): number {
  if (!Number.isFinite(percent)) return 50;
  return Math.max(5, Math.min(95, Math.round(percent)));
}
