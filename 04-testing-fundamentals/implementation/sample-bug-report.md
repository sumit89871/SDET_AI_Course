# Sample Bug Report

## Title

[Checkout][Staging][Chrome] Valid coupon code accepted but discount not applied in order summary

## Environment

- Environment: Staging
- Browser: Chrome 136
- Build: 1.0.24

## Preconditions

- user is logged in
- cart contains one product priced at 2000
- coupon `SAVE10` is valid and active

## Steps to reproduce

1. open cart
2. proceed to checkout
3. enter coupon code `SAVE10`
4. click `Apply`

## Actual result

Success message appears for coupon acceptance, but the order summary total remains unchanged.

## Expected result

After applying `SAVE10`, the order summary should show the correct discounted total.

## Severity

Medium

## Priority

High

## Evidence

- screenshot of order summary before and after coupon apply
- network capture showing coupon validation API returned success

## Notes

Possible impact: users may think the discount was applied even though they are charged full price.
