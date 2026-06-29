# Billing Invoice Dispute Policy

## Scope
This policy covers customer billing disputes for invoices, subscription charges, usage overages, payments, refunds, tax/VAT/GST, currency, and credit notes.

## Eligibility and Intake
Customers can dispute an invoice within 30 days of invoice date. Ineligible cases include expired dispute window, unsupported chargeback, or charges already credited. Intake channels: billing portal form, support ticket, email to billing contact, and API.

## Required Evidence
Required evidence includes invoice number, payment ID, receipt, usage report, disputed line item, screenshots, contract or purchase order / PO, billing account ID, and customer explanation.

## SLA and Status Workflow
First response SLA is within 2 business days. Target resolution is within 10 business days. Status values: submitted, under review, needs info, approved, rejected, credited, escalated, and closed.

## Usage, Tax, Currency
Usage disputes require metering reconciliation with usage report, quantity, overage, API request counts, and line item review. Tax disputes require VAT/GST ID, jurisdiction, billing address, currency, exchange rate, and tax invoice correction rules.

## Refunds, Credits, Approvals
Approved disputes can result in refund, credit note, credit memo, partial credit, account credit, or charge reversal. Finance approval is required above $500, manager approval above $5,000, and dual approval above $25,000 with segregation of duties.

## Communication and Audit
Customers receive communication on submission, needs info, decision, credit issued, and closure. Each update includes next update timing. Audit events log actor, timestamp, evidence, decision record, approval, and change record.

```json
{
  "invoiceId": "inv_123",
  "status": "under_review",
  "evidence": ["receipt", "usage_report"],
  "requestedOutcome": "credit_note",
  "refundAmount": 120.50
}
```

## Metrics and Ownership
Dashboards track SLA breach, dispute aging, dispute rate, refund rate, credit note volume, and escalated cases. Owner: Billing Ops with Finance and Support review quarterly.
