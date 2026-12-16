import { subtotal } from './money';
import type { Discount, Order } from './types';

const RATE_PERCENT = 5;
const LIMIT = 100;

export function calcDiscount(order: Order): Discount {
  // Whole cents, so half-up rounding does not depend on binary fractions.
  const before = Math.round(subtotal(order) * 100);
  const rate = !order.netPrice && order.units > LIMIT ? RATE_PERCENT : 0;
  const after = Math.round((before * (100 - rate)) / 100);
  return { rate: rate / 100, amount: (before - after) / 100, total: after / 100 };
}
