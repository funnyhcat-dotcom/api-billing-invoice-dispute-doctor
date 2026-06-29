#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditBillingInvoiceDisputeDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-billing-invoice-dispute-doctor

Audit billing/invoice dispute docs for eligibility, evidence, intake, SLAs, statuses, usage reconciliation, tax/currency, refunds/credits, approvals, communication, audit, APIs, metrics, and ownership.

Usage:\n  api-billing-invoice-dispute-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditBillingInvoiceDisputeDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-billing-invoice-dispute-doctor: ${e.message}`);process.exit(2)}
