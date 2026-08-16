---
slug: placeholder-finance-invoice-coding
title: "[Placeholder] Invoice coding from a PDF pack"
summary: "Placeholder sample. Fake finance coding with mixed reliability. Not a tested result."
verdict: teachable_with_guardrails
function: finance
systems:
  - Example Ledger
  - Example Drive
has_api: false
agent: cowork
agent_version: placeholder
recorded_minutes: 24
runs_total: 10
runs_success: 6
net_minutes_per_week: 8
silent_wrong: "Placeholder: a plausible GL code can be applied to the wrong vendor."
video: null
published: 2026-08-08
updated: 2026-08-10
---

## Who does it today

Placeholder. A bookkeeper codes invoices from a PDF pack in Example Drive.

## The recording

Placeholder. Twenty-four minutes of opening PDFs and typing codes into Example Ledger.

## The draft the agent produced

Placeholder. A table of invoice numbers and GL codes. Invented for this sample.

## What the recording missed

Placeholder. Split invoices and vendor aliases were never shown.

## The hardened version

Placeholder. Stop if the vendor is not an exact match. Do not guess a GL code.

## The three breaking inputs

1. Placeholder: two vendors that share a prefix.
2. Placeholder: a multi-line invoice.
3. Placeholder: a credit memo mixed into the pack.

## What happened

Placeholder. Six of ten unattended runs coded the pack without a wrong vendor.

## Verdict and time math

Placeholder. Teachable only with the guardrails above. Net +8 min/week is invented.
