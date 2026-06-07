// Business rules for the medicine grid highlighting.

export const EXPIRY_WARNING_DAYS = 30;
export const LOW_STOCK_THRESHOLD = 10;

/** Whole days from today until the given ISO date (yyyy-MM-dd). */
export function daysUntil(isoDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(isoDate);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
}

export function isExpiringSoon(isoDate) {
  const days = daysUntil(isoDate);
  return days < EXPIRY_WARNING_DAYS; // includes already-expired
}

export function isLowStock(quantity) {
  return quantity < LOW_STOCK_THRESHOLD;
}

/**
 * Row highlight class. Expiry (red) takes precedence over low stock (yellow)
 * as it is the more urgent condition.
 */
export function rowClass(medicine) {
  if (isExpiringSoon(medicine.expiryDate)) return 'row-expiring';
  if (isLowStock(medicine.quantity)) return 'row-lowstock';
  return '';
}

export function formatPrice(value) {
  return Number(value).toFixed(2);
}

export function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(iso) {
  return new Date(iso).toLocaleString();
}
