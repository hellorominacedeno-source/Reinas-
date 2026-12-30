import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateEstimate,
  buildQuoteSmsData,
  validateContactFields,
  clampSliderPercent,
} from './estimator';

test('calculateEstimate returns exact default Residential Standard Bi-Weekly 4-room ballpark', () => {
  const result = calculateEstimate({
    serviceLevel: 'Standard',
    rooms: 4,
    frequency: 'Bi-Weekly',
  });
  // base = (115 + 96) * 0.9 = 189.9 -> low = 190; high = 189.9 * 1.22 = 231.678 -> 230
  assert.equal(result.low, 190);
  assert.equal(result.high, 230);
  assert.equal(result.formatted, '$190 – $230');
});

test('calculateEstimate applies service level multipliers and frequency discounts accurately', () => {
  const deepOneTime = calculateEstimate({
    serviceLevel: 'Deep Clean',
    rooms: 5,
    frequency: 'One-Time',
  });
  // base = (115 + 120) * 1.38 = 324.3 -> low 325, high 395.6 -> 395
  assert.equal(deepOneTime.low, 325);
  assert.equal(deepOneTime.high, 395);

  const commercialWeekly = calculateEstimate({
    serviceLevel: 'Commercial',
    rooms: 6,
    frequency: 'Weekly',
  });
  // base = (115 + 144) * 1.25 * 0.85 = 275.1875 -> low 275, high 335.72 -> 335
  assert.equal(commercialWeekly.low, 275);
  assert.equal(commercialWeekly.high, 335);

  const moveInOut = calculateEstimate({
    serviceLevel: 'Move-In/Out',
    rooms: 4,
    frequency: 'One-Time',
  });
  assert.ok(moveInOut.low > deepOneTime.low - 20);
  assert.ok(moveInOut.high > moveInOut.low);
});

test('calculateEstimate clamps out-of-range room counts safely', () => {
  const minRooms = calculateEstimate({
    serviceLevel: 'Standard',
    rooms: 0,
    frequency: 'One-Time',
  });
  const oneRoom = calculateEstimate({
    serviceLevel: 'Standard',
    rooms: 1,
    frequency: 'One-Time',
  });
  assert.deepEqual(minRooms, oneRoom);

  const maxRooms = calculateEstimate({
    serviceLevel: 'Standard',
    rooms: 50,
    frequency: 'One-Time',
  });
  const twelveRooms = calculateEstimate({
    serviceLevel: 'Standard',
    rooms: 12,
    frequency: 'One-Time',
  });
  assert.deepEqual(maxRooms, twelveRooms);
});

test('buildQuoteSmsData creates properly encoded EN and ES sms links', () => {
  const en = buildQuoteSmsData(
    {
      propertyType: 'Residential',
      serviceLevel: 'Standard',
      rooms: 4,
      frequency: 'Bi-Weekly',
      town: 'Greenwich',
    },
    'en',
    { propLabel: 'Residential', levelLabel: 'Standard', freqLabel: 'Bi-Weekly' }
  );
  assert.ok(en.href.startsWith('sms:+12038583685?body='));
  assert.ok(en.body.includes('Greenwich, CT'));
  assert.ok(en.body.includes('$190 – $230'));

  const es = buildQuoteSmsData(
    {
      propertyType: 'Commercial',
      serviceLevel: 'Commercial',
      rooms: 6,
      frequency: 'Weekly',
      town: 'Westport',
    },
    'es',
    { propLabel: 'Comercial', levelLabel: 'Comercial', freqLabel: 'Semanal' }
  );
  assert.ok(es.body.includes('¡Hola Reina!'));
  assert.ok(es.body.includes('Westport, CT'));
  assert.ok(es.body.includes('6 áreas'));
});

test('validateContactFields catches empty and invalid inputs in EN and ES', () => {
  const emptyEn = validateContactFields({ name: '', phone: '', email: '' }, 'en');
  assert.ok(emptyEn.name);
  assert.ok(emptyEn.phone);
  assert.ok(emptyEn.email);

  const badFormatEs = validateContactFields(
    { name: 'A', phone: '12345', email: 'not-an-email' },
    'es'
  );
  assert.ok(badFormatEs.name?.includes('nombre'));
  assert.ok(badFormatEs.phone?.includes('10 dígitos'));
  assert.ok(badFormatEs.email?.includes('correo'));

  const valid = validateContactFields(
    { name: 'Caroline Mercer', phone: '(203) 555-0192', email: 'caroline@greenwich.org' },
    'en'
  );
  assert.deepEqual(valid, {});
});

test('clampSliderPercent keeps positions within 5-95 range', () => {
  assert.equal(clampSliderPercent(-10), 5);
  assert.equal(clampSliderPercent(120), 95);
  assert.equal(clampSliderPercent(52.4), 52);
  assert.equal(clampSliderPercent(Number.NaN), 50);
});
