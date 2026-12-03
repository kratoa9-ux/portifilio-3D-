export interface RectBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface MagnetOffset {
  x: number;
  y: number;
  active: boolean;
}

export interface ContactFormValues {
  name: string;
  email: string;
  service: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Calculates horizontal scroll offset for marquee rows:
 * (scrollY - sectionTop + viewportHeight) * 0.3
 */
export function calculateMarqueeOffset(
  scrollY: number,
  sectionTop: number,
  viewportHeight: number
): number {
  return (scrollY - sectionTop + viewportHeight) * 0.3;
}

/**
 * Computes row 1 (right-moving) and row 2 (left-moving) translateX values.
 */
export function calculateMarqueeTransforms(offset: number): {
  row1X: number;
  row2X: number;
} {
  return {
    row1X: offset - 200,
    row2X: -(offset - 200),
  };
}

/**
 * Computes target scale and top offset for sticky stacking project cards.
 * targetScale = 1 - (totalCards - 1 - index) * 0.03
 */
export function calculateStickyCardMetrics(
  index: number,
  totalCards: number
): {
  targetScale: number;
  topOffsetPx: number;
} {
  const safeTotal = Math.max(1, totalCards);
  const clampedIndex = Math.max(0, Math.min(index, safeTotal - 1));
  return {
    targetScale: Number((1 - (safeTotal - 1 - clampedIndex) * 0.03).toFixed(4)),
    topOffsetPx: clampedIndex * 28,
  };
}

/**
 * Computes magnetic hover translation offset when cursor is within padding of element center.
 */
export function calculateMagnetOffset(
  cursorX: number,
  cursorY: number,
  rect: RectBounds,
  padding: number,
  strength: number
): MagnetOffset {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const distX = Math.abs(centerX - cursorX);
  const distY = Math.abs(centerY - cursorY);

  if (distX < rect.width / 2 + padding && distY < rect.height / 2 + padding) {
    const safeStrength = strength === 0 ? 1 : strength;
    return {
      x: (cursorX - centerX) / safeStrength,
      y: (cursorY - centerY) / safeStrength,
      active: true,
    };
  }

  return { x: 0, y: 0, active: false };
}

export const INQUIRY_CONSTRAINTS = {
  name: { minLength: 2, maxLength: 100 },
  email: {
    minLength: 5,
    maxLength: 120,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  service: { minLength: 2, maxLength: 100 },
  message: { minLength: 10, maxLength: 2000 },
  idPattern: /^[a-zA-Z0-9_-]+$/,
} as const;

export interface SanitizedInquiryInput {
  name: string;
  email: string;
  service: string;
  message: string;
}

/**
 * Sanitizes and truncates contact inquiry values to guarantee compliance with
 * firebase-blueprint.json volumetric constraints prior to Firestore mutation.
 */
export function sanitizeInquiryInput(
  values: ContactFormValues
): SanitizedInquiryInput {
  return {
    name: values.name.trim().slice(0, INQUIRY_CONSTRAINTS.name.maxLength),
    email: values.email.trim().slice(0, INQUIRY_CONSTRAINTS.email.maxLength),
    service: values.service.trim().slice(0, INQUIRY_CONSTRAINTS.service.maxLength),
    message: values.message.trim().slice(0, INQUIRY_CONSTRAINTS.message.maxLength),
  };
}

/**
 * Generates a Firestore-safe document ID matching ^[a-zA-Z0-9_-]+$.
 */
export function generateInquiryId(nowMs = Date.now(), randomSuffix?: string): string {
  const suffix =
    randomSuffix && INQUIRY_CONSTRAINTS.idPattern.test(randomSuffix)
      ? randomSuffix
      : Math.random().toString(36).slice(2, 10);
  return `inq_${Math.max(0, Math.floor(nowMs))}_${suffix}`;
}

/**
 * Validates the contact/inquiry form values against firebase-blueprint.json bounds.
 */
export function validateContactForm(
  values: ContactFormValues
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < INQUIRY_CONSTRAINTS.name.minLength) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (trimmedName.length > INQUIRY_CONSTRAINTS.name.maxLength) {
    errors.name = `Name must be ${INQUIRY_CONSTRAINTS.name.maxLength} characters or fewer.`;
  }

  if (
    trimmedEmail.length < INQUIRY_CONSTRAINTS.email.minLength ||
    trimmedEmail.length > INQUIRY_CONSTRAINTS.email.maxLength ||
    !INQUIRY_CONSTRAINTS.email.pattern.test(trimmedEmail)
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < INQUIRY_CONSTRAINTS.message.minLength) {
    errors.message = 'Please share a brief project summary (at least 10 characters).';
  } else if (trimmedMessage.length > INQUIRY_CONSTRAINTS.message.maxLength) {
    errors.message = `Message must be ${INQUIRY_CONSTRAINTS.message.maxLength} characters or fewer.`;
  }

  return errors;
}

/**
 * Computes eased 0..100 loader percentage, holding at 94 until primary hero asset is decoded
 * or hardTimeoutMs elapses.
 */
export function calculateLoaderProgress(
  elapsedMs: number,
  durationMs: number,
  assetReady: boolean,
  hardTimeoutMs = 2200
): number {
  if (durationMs <= 0) return 100;
  const clampedElapsed = Math.max(0, elapsedMs);
  const rawT = Math.min(1, clampedElapsed / durationMs);
  const eased = 1 - Math.pow(1 - rawT, 3);
  const target = Math.round(eased * 100);

  if (!assetReady && clampedElapsed < hardTimeoutMs) {
    return Math.min(94, target);
  }
  return target;
}

/**
 * Builds sanitized Web3Forms submission fields from contact form values.
 */
export function buildWeb3FormsFields(
  values: ContactFormValues,
  accessKey: string
): Record<string, string> {
  const clean = sanitizeInquiryInput(values);
  const service =
    clean.service.length >= INQUIRY_CONSTRAINTS.service.minLength
      ? clean.service
      : 'General Inquiry';

  return {
    access_key: accessKey,
    name: clean.name,
    email: clean.email,
    service,
    subject: `Portfolio Inquiry — ${service}`,
    from_name: `${clean.name} via Portfolio`,
    message: clean.message,
  };
}

