/**
 * Stock status helpers shared by catalog pages.
 */
export function isOutOfStock(stockCount: number): boolean {
  return stockCount <= 0;
}
