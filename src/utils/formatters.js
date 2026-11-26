/**
 * DST Dashboard Number and Text Formatters
 */

/**
 * Format number with Indian-style commas (e.g. 1,400 or 15,000)
 * Preserves 0 as '0', null/undefined as null or empty string.
 */
export function formatIndian(num, fallback = '—') {
  if (num === null || num === undefined || isNaN(num)) return fallback
  return Number(num).toLocaleString('en-IN')
}

/**
 * Format percentage with one decimal
 */
export function formatPct(num, fallback = '—') {
  if (num === null || num === undefined || isNaN(num)) return fallback
  return `${Number(num).toFixed(1)}%`
}
