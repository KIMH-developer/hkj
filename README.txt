ZEDWALLET LOAN DEMO
===================

Files
-----
index.html  - all demo screens and forms
style.css   - responsive wallet-style appearance
app.js      - Zambia number check, demo OTP, navigation and loan calculations

Run
---
1. Extract the ZIP.
2. Open index.html in a modern browser (Chrome recommended).
3. Enter a 9-digit Zambia mobile number beginning with 7. The +260 prefix is supplied.
4. Enter any six digits at the demo OTP screen.
5. Enter a sample name and a fictional 4-digit PIN.
6. Select a loan band, enter an amount in that band, and submit.

Demo rules
----------
- This is an independent fictional practice interface, not EcoCash and not a lender.
- No SMS is sent. Any six numeric OTP digits are accepted.
- No real PIN, bank credentials, or real OTP should be entered.
- All loan applications and statuses are simulated in the current browser session.
- Interest is calculated once at 5% of principal.
- Currency shown is ZWG.

Loan categories
---------------
ZWG 100-1,000: 1 month (demo default)
ZWG 5,000-10,000: 1 month
ZWG 15,000-35,000: 3 months
ZWG 40,000-60,000: 6 or 12 months
Above ZWG 80,000: 2 years

Amounts in gaps between the specified categories are intentionally not selectable.
