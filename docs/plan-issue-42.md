# Plan for issue #42 (corrected)

Files to change
- src/discount.ts

New dependencies
- none

Tests to add (tests/discount.test.ts)
- 100 units: discount is 0
- 101 units: discount is 5%
- net-price item: no discount
- total: 2 decimals, half-up

Check in the browser
- 100 units: 0.00%, 101 units: 5.00%, Cable kit with 101 units: 0.00%

Out of scope
- customer-specific price lists
