// Prices are shown in euros with two decimals: 4.5 -> "€4.50".
export function formatPrice(value) {
  return "€" + Math.round(value * 10) / 10;
}

export function isValidEmail(text) {
  return /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(text);
}
