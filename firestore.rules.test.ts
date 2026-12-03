import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  INQUIRY_CONSTRAINTS,
  generateInquiryId,
  sanitizeInquiryInput,
  validateContactForm,
} from './src/utils/portfolioMath';

const blueprint = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf8')
);
const rulesText = fs.readFileSync(
  path.resolve(process.cwd(), 'firestore.rules'),
  'utf8'
);

test('INQUIRY_CONSTRAINTS matches firebase-blueprint.json bounds verbatim', () => {
  const props = blueprint.entities.ContactInquiry.properties;
  assert.equal(INQUIRY_CONSTRAINTS.name.minLength, props.name.minLength);
  assert.equal(INQUIRY_CONSTRAINTS.name.maxLength, props.name.maxLength);
  assert.equal(INQUIRY_CONSTRAINTS.email.minLength, props.email.minLength);
  assert.equal(INQUIRY_CONSTRAINTS.email.maxLength, props.email.maxLength);
  assert.equal(INQUIRY_CONSTRAINTS.service.minLength, props.service.minLength);
  assert.equal(INQUIRY_CONSTRAINTS.service.maxLength, props.service.maxLength);
  assert.equal(INQUIRY_CONSTRAINTS.message.minLength, props.message.minLength);
  assert.equal(INQUIRY_CONSTRAINTS.message.maxLength, props.message.maxLength);
});

test('sanitizeInquiryInput and generateInquiryId enforce blueprint safety bounds', () => {
  const oversizedName = 'A'.repeat(150);
  const oversizedMessage = 'B'.repeat(2500);
  const clean = sanitizeInquiryInput({
    name: `  ${oversizedName}  `,
    email: '  client@example.com  ',
    service: 'Full-Stack Web Apps',
    message: oversizedMessage,
  });

  assert.equal(clean.name.length, 100);
  assert.equal(clean.email, 'client@example.com');
  assert.equal(clean.message.length, 2000);

  const id = generateInquiryId(1700000000000, 'abc123');
  assert.equal(id, 'inq_1700000000000_abc123');
  assert.ok(INQUIRY_CONSTRAINTS.idPattern.test(id));
});

test('Dirty Dozen constraints reject invalid payloads and rules enforce strict security gates', () => {
  // Invalid email, oversized message, short name
  const errors = validateContactForm({
    name: 'A',
    email: 'bad-email',
    service: 'Full-Stack Web Apps',
    message: 'too short',
  });
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.message);

  // Rules structure checks (Eight Pillars & Dirty Dozen guards)
  assert.ok(rulesText.includes("rules_version = '2';"));
  assert.ok(rulesText.includes('allow read, write: if false;'));
  assert.ok(rulesText.includes('isValidId(inquiryId)'));
  assert.ok(rulesText.includes('isValidInquiryCreate(incoming())'));
  assert.ok(rulesText.includes('isValidInquiryUpdate(incoming())'));
  assert.ok(rulesText.includes('request.auth.token.email_verified == true'));
  assert.ok(rulesText.includes("affectedKeys().hasOnly(['status', 'updatedAt'])"));
  assert.ok(rulesText.includes("existing().status != 'archived'"));
  assert.ok(rulesText.includes('data.createdAt == request.time'));
});
