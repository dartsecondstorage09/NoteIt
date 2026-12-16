export const CATEGORIES = ['groceries', 'dining', 'transportation', 'shopping', 'health', 'bills', 'entertainment', 'travel', 'work', 'charity', 'other'];
export const PAYMENT_METHODS = ['card', 'cash', 'check'];
const MAX_MERCHANT_LENGTH = 100;
const MAX_TOTAL_CENTS = 10_000_000; // $100,000: anything bigger is almost certainly a typo

// "2026-02-30" has the right shape but isn't a real day
function isRealDate(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === text;
}

// Returns an error message for the first problem, or null if the receipt is fine.
// Never trust the client: someone can send anything without using the form.
export function validateReceipt(body) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return 'Send the receipt as a JSON object.';
  }
  const { merchant, purchaseDate, category, totalCents, paymentMethod, confirmed } = body;

  if (typeof merchant !== 'string' || merchant.trim() === '') return 'merchant is required.';
  if (merchant.trim().length > MAX_MERCHANT_LENGTH) {
    return `merchant must be ${MAX_MERCHANT_LENGTH} characters or fewer.`;
  }
  if (typeof purchaseDate !== 'string' || !isRealDate(purchaseDate)) {
    return 'purchaseDate must be a real date like 2026-11-18.';
  }
  if (!CATEGORIES.includes(category)) return `category must be one of: ${CATEGORIES.join(', ')}.`;
  if (!Number.isInteger(totalCents) || totalCents <= 0 || totalCents > MAX_TOTAL_CENTS) {
    return 'totalCents must be a whole number of cents above 0.';
  }
  if (!PAYMENT_METHODS.includes(paymentMethod)) {
    return `paymentMethod must be one of: ${PAYMENT_METHODS.join(', ')}.`;
  }
  if (typeof confirmed !== 'boolean') return 'confirmed must be true or false.';
  return null;
}
