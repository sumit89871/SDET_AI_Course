# Sample Test Cases

## Feature

Mini e-commerce app: login and checkout flow

## Test cases

### TC_LOGIN_01 - Valid login

- Preconditions: active user account exists
- Test data: valid email and valid password
- Steps:
  1. open login page
  2. enter valid email
  3. enter valid password
  4. click `Login`
- Expected result: user lands on dashboard
- Priority: High

### TC_LOGIN_02 - Wrong password

- Preconditions: active user account exists
- Test data: valid email and wrong password
- Steps:
  1. open login page
  2. enter valid email
  3. enter wrong password
  4. click `Login`
- Expected result: error message appears and login does not succeed
- Priority: High

### TC_CHECKOUT_01 - Valid checkout

- Preconditions: user is logged in and cart contains one item
- Test data: valid shipping address and valid payment method
- Steps:
  1. open cart
  2. click `Checkout`
  3. enter valid shipping address
  4. select valid payment option
  5. click `Place Order`
- Expected result: order confirmation page appears
- Priority: High

### TC_CHECKOUT_02 - Empty cart checkout attempt

- Preconditions: user is logged in and cart is empty
- Test data: none
- Steps:
  1. open cart
  2. click `Checkout`
- Expected result: checkout is blocked or user sees a clear empty-cart message
- Priority: Medium

### TC_CHECKOUT_03 - Boundary check for address line

- Preconditions: user is logged in and cart contains one item
- Test data: address line at minimum and maximum allowed lengths
- Steps:
  1. open checkout
  2. enter address values near the limit
  3. submit order
- Expected result: valid boundary values are accepted and invalid out-of-range values are rejected
- Priority: Medium
