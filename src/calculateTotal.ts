export function calculateTotal(subtotal: number, discountPercent?: number): number {
  const discount = discountPercent || 10;
  return subtotal * (1 - discount / 100);
}
