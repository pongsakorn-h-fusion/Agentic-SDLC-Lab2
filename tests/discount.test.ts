import { expect, it } from 'vitest';
import { calcDiscount } from '../src/discount';

it('100 units: discount is 0', () => {
  expect(calcDiscount({ units: 100, unitPrice: 10, netPrice: false }).amount).toBe(0);
});

it('101 units: discount is 5%', () => {
  expect(calcDiscount({ units: 101, unitPrice: 10, netPrice: false }).amount).toBe(50.5);
});

it('net-price item: no discount', () => {
  expect(calcDiscount({ units: 101, unitPrice: 24, netPrice: true }).amount).toBe(0);
});

it('total: 2 decimals, half-up', () => {
  // 90.90 minus 5% is 86.355
  expect(calcDiscount({ units: 101, unitPrice: 0.9, netPrice: false }).total).toBe(86.36);
});
