# Loan EMI Calculator

A responsive React calculator for estimating monthly loan payments, total interest, and total repayment. Enter a principal amount, annual interest rate, and tenure in years; the estimate updates as you edit the fields.

## Screenshots

![Loan EMI calculator showing a ₹10,50,001 loan at 8.5% for 5 years](screenshots/calculator-example-1.png)

![Loan EMI calculator showing a ₹10,50,001 loan at 8.5% for 7.1 years](screenshots/calculator-example-2.png)

## Run locally

```sh
npm install
npm run dev
```

## Inputs and calculation

- Amount must be greater than zero.
- Annual interest rate accepts 0% through 100% (including 0% loans).
- Tenure must be greater than zero and no more than 50 years; decimal years are accepted.
- EMI uses the standard reducing-balance formula, with a separate zero-rate calculation.

The displayed amounts use INR formatting and are estimates. The calculator does not include fees, taxes, or lender-specific rounding.
