/**
 * Pulls the number out of a price label.
 *   "$29.99"             -> 29.99
 *   "Item total: $29.99" -> 29.99
 */
export function parsePrice(text: string): number {
  const match = text.match(/\$(\d+(?:\.\d+)?)/);
  if (!match) {
    throw new Error(`Could not find a price in "${text}"`);
  }
  return Number(match[1]);
}

/** Adds up a list of price labels. */
export function sumPrices(texts: string[]): number {
  return texts.reduce((sum, text) => sum + parsePrice(text), 0);
}
