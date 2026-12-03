import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMagnetOffset,
  calculateMarqueeOffset,
  calculateMarqueeTransforms,
  calculateStickyCardMetrics,
  validateContactForm,
  calculateLoaderProgress,
  buildWeb3FormsFields,
} from './portfolioMath';

test('calculateMarqueeOffset and transforms compute opposite row directions', () => {
  const offset = calculateMarqueeOffset(1000, 800, 900);
  assert.equal(offset, 330);

  const transforms = calculateMarqueeTransforms(offset);
  assert.equal(transforms.row1X, 130);
  assert.equal(transforms.row2X, -130);
});

test('calculateStickyCardMetrics matches targetScale formula for 3 cards', () => {
  assert.deepEqual(calculateStickyCardMetrics(0, 3), {
    targetScale: 0.94,
    topOffsetPx: 0,
  });
  assert.deepEqual(calculateStickyCardMetrics(1, 3), {
    targetScale: 0.97,
    topOffsetPx: 28,
  });
  assert.deepEqual(calculateStickyCardMetrics(2, 3), {
    targetScale: 1,
    topOffsetPx: 56,
  });
});

test('calculateMagnetOffset activates within padding and resets outside', () => {
  const rect = { left: 100, top: 100, width: 200, height: 200 };
  const inside = calculateMagnetOffset(230, 170, rect, 150, 3);
  assert.equal(inside.active, true);
  assert.equal(inside.x, 10);
  assert.equal(inside.y, -10);

  const outside = calculateMagnetOffset(600, 600, rect, 150, 3);
  assert.deepEqual(outside, { x: 0, y: 0, active: false });
});

test('validateContactForm catches invalid inputs and passes valid submissions', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    service: 'Full-Stack Web Apps',
    message: 'short',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Mohamed Aziz',
    email: 'kratoa9@gmail.com',
    service: 'Full-Stack Web Apps',
    message: 'Looking for a custom Full-Stack SaaS and 3D web experience.',
  });
  assert.deepEqual(valid, {});
});

test('calculateLoaderProgress eases smoothly and holds at 94 until asset is ready', () => {
  assert.equal(calculateLoaderProgress(0, 1000, false), 0);
  const mid = calculateLoaderProgress(500, 1000, true);
  assert.ok(mid > 75 && mid < 95);
  assert.equal(calculateLoaderProgress(1200, 1000, false, 2200), 94);
  assert.equal(calculateLoaderProgress(1200, 1000, true, 2200), 100);
  assert.equal(calculateLoaderProgress(2300, 1000, false, 2200), 100);
});

test('buildWeb3FormsFields trims values and attaches access_key and subject', () => {
  const fields = buildWeb3FormsFields(
    {
      name: '  Alex Morgan  ',
      email: ' alex@studio.com ',
      service: '3D & Interactive UI',
      message: '  Building a Three.js showcase site for our studio launch.  ',
    },
    '0bb9b0ec-e52e-4c19-8352-a8f427c738c0'
  );

  assert.deepEqual(fields, {
    access_key: '0bb9b0ec-e52e-4c19-8352-a8f427c738c0',
    name: 'Alex Morgan',
    email: 'alex@studio.com',
    service: '3D & Interactive UI',
    subject: 'Portfolio Inquiry — 3D & Interactive UI',
    from_name: 'Alex Morgan via Portfolio',
    message: 'Building a Three.js showcase site for our studio launch.',
  });
});

