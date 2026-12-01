# Code Review: noa/refund

**Verdict: Changes requested — do not merge yet.**

`node tests/run.js` on `noa/refund`: 3 passed, 4 failed.

## 1. Bug: refund includes the service fee

- Expected (per tests and the comment in `js/refund.js`): 90% of the ticket price only, fee not refunded.
- Actual: 90% of (ticket price + service fee).
- 1 ticket: expected 315 (350 × 0.9), got 325.8 ((350 + 12) × 0.9).
- 2 tickets: expected 630, got 651.6.
- Fix: apply the 90% to `TICKET_PRICE` only, and do not add `SERVICE_FEE` to the refund.

## 2. Branch is behind main

- The branch was created before the hotfix `cf2dd07` (revert of "perf: faster price formatting").
- Result: `format.test.js` fails with "₪0.00" on this branch.
- Fix: merge `main` into `noa/refund` before requesting the merge again.

## 3. Suggestion

- Use whole-number percent (`* 90 / 100`) instead of `* 0.9` to avoid floating-point results such as 325.8000000000001 for other amounts.
- Add tests for invalid quantity (0 or negative).

Please fix items 1 and 2, make sure all tests pass, and request review again.
