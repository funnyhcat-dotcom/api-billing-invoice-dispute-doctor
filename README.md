# api-billing-invoice-dispute-doctor

A zero-dependency CLI that audits billing and invoice dispute documentation before finance, support, and customers disagree about the process.

It checks dispute eligibility, required evidence, intake channels, SLAs, status workflow, usage reconciliation, tax/currency handling, refunds/credit notes, approval controls, customer communication, audit trail, API examples, metrics, and ownership.

## Quick start

```bash
npx api-billing-invoice-dispute-doctor docs/invoice-disputes.md
```

## Checks

- invoice/subscription/usage/tax/payment/refund scope
- eligibility window and ineligible cases
- evidence: invoice number, payment ID, receipt, usage report, PO/contract
- portal, ticket, email, API intake channels
- first response and resolution SLA targets
- submitted/under_review/needs_info/approved/rejected/credited/escalated/closed statuses
- usage/metering reconciliation and line-item review
- VAT/GST/tax, currency, exchange rates, jurisdiction
- refunds, credit notes, credit memos, partial/account credits
- finance approvals, thresholds, segregation, dual approval
- customer updates and decision notices
- audit trail with actor/timestamp/evidence/decision
- API examples
- SLA breach, aging, dispute/refund rate metrics
- billing ops/finance/support ownership

## CI

```bash
api-billing-invoice-dispute-doctor docs/invoice-disputes.md --min-score 85
```

## License

MIT
