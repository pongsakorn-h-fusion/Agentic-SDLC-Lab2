---
applyTo: "src/**/*.ts"
---
# Review rules: pricing

- Calculate money in whole cents. Flag floating point math on prices.
- Flag a limit (100 units) without a test on both sides.
- Flag any discount on an order where `netPrice` is true.
- Business rules must not read or write the DOM.
