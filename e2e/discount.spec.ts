import { expect, test } from '@playwright/test';

const cases = [
  { name: '100 units: no discount', product: 'Steel bracket', units: '100', discount: '0.00%', total: '$1,000.00' },
  { name: '101 units: 5% off', product: 'Steel bracket', units: '101', discount: '5.00%', total: '$959.50' },
  { name: 'net-price item: no discount', product: 'Cable kit', units: '101', discount: '0.00%', total: '$2,424.00' },
];

for (const c of cases) {
  test(c.name, async ({ page }) => {
    await page.goto('/');
    await page.getByRole('radio', { name: c.product }).check();
    await page.getByRole('spinbutton', { name: 'Quantity' }).fill(c.units);
    await page.getByRole('button', { name: 'Calculate' }).click();
    await expect(page.getByTestId('discount')).toHaveText(c.discount);
    await expect(page.getByTestId('total')).toHaveText(c.total);
  });
}
