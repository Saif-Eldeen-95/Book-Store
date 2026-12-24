export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const cleanPhone = (value) => value.replace(/[\s-]/g, "");

export const isPhone = (value) => /^\+?\d{8,15}$/.test(cleanPhone(value));

// Luhn checksum used by real card numbers.
export function isCardNumber(value) {
  if (!/^\d{13,19}$/.test(value)) return false;
  const sum = [...value].reverse().reduce((total, char, index) => {
    const digit = Number(char) * (index % 2 ? 2 : 1);
    return total + (digit > 9 ? digit - 9 : digit);
  }, 0);
  return sum % 10 === 0;
}

// Value of <input type="month">: a card is valid until the end of that month.
export function isFutureMonth(value) {
  const now = new Date().toLocaleDateString("en-CA").slice(0, 7);
  return /^\d{4}-\d{2}$/.test(value) && value >= now;
}
