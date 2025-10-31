/**
 * Format a Date or date string to YYYY-MM-DD for input[type=date].
 * @param {Date|string} date - Date object or parsable string
 * @returns {string}
 */
export const toInputDate = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Parse input date (YYYY-MM-DD) to a Date object normalized to 12:00.
 * @param {string} inputDate
 * @returns {Date}
 */
export const fromInputDate = (inputDate) => {
  const [y, m, d] = inputDate.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0, 0);
};

/**
 * Human-readable date like 2025-10-31 -> Oct 31, 2025.
 * @param {string|Date} date
 * @returns {string}
 */
export const toDisplayDate = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit'
  });
};


