# AURA AI Control Center — Algerian Documents

Status: development specification, 2027-01-01
Branch: feature/aura-ai-control-center
Base: main
Deployment: none. Production must remain untouched.

## Product goal
A private, operator-controlled document intelligence workspace for the internal Bureau Services Pro office workflow. It is not the public customer reception portal.

## User-selected constraints
- Hybrid execution: process locally by default; optional cloud reasoning only after an explicit per-document approval.
- Budget: free only. No paid API, subscription, or hidden usage tier.
- Human control: no automatic saving, editing customer records, sending, or submitting forms.
- Build and test on an isolated development branch with synthetic/sample documents only.

## Document coverage
Build a maintained, versioned Algerian document knowledge catalogue rather than claiming that a model magically knows every document. The catalogue should cover, at minimum:
1. Civil status and identity: birth, marriage, death, family, residence, nationality and identity-related records.
2. Education: school certificates, enrolment, attendance, marks/transcripts, BAC/BEM, university registration, scholarships, ONEFD and vocational training.
3. Employment and social protection: ANEM/job-seeker documents, unemployment allowance, CNAS, CASNOS and work certificates.
4. Housing and public administration: AADL, LPA, municipal/wilaya requests, appeals, declarations and administrative forms.
5. Justice and legal administration: court-issued records and official legal forms, with cautious jurisdiction/date checks.
6. Tax, commerce and vehicle administration: tax identifiers, commercial registration, declarations, vehicle documents and vignette-related papers.
7. Banking/payment and miscellaneous: receipts and proof of payment, with sensitive data minimized.
8. User-defined custom documents, with a request to add unknown formats to the catalogue after operator review.

This is a coverage taxonomy, not a claim that every current form, local variant or official revision has already been indexed. Each catalogue entry must include issuing authority, purpose, required fields, issue/validity rules when officially documented, official source URL, source checked date, language, region/scope, and version.

## Document pipeline
1. Accept image/PDF; inspect locally first.
2. Image preparation: orientation, crop/deskew, contrast and resolution checks.
3. OCR: Arabic and French, printed first; handwriting is best-effort and must be flagged.
4. Layout-aware extraction: retain page and bounding-box references where available.
5. Document identification: combine OCR evidence, layout and catalogue retrieval; return ranked candidates, not a forced single answer.
6. Field extraction: name, surname, dates, identifiers, authority, reference number and document purpose. Preserve original text and page references.
7. Validation: format/plausibility checks only; distinguish a detected value from an official validity check.
8. Explanation and checklist: explain content and compare against a selected service's required-document list.
9. Review: show source text, uncertain fields, confidence and corrections before any export/save.
10. Optional cloud reasoning: off by default, show exactly what will be sent, ask approval each time, and never transmit documents automatically.

## Hybrid/free implementation direction
- Local-first OCR and preprocessing in the browser or a local service.
- Free/open-source components only, subject to license and device-performance checks.
- Do not promise on-device LLM reasoning on the user's phone or current device until hardware is known.
- Cloud LLM support is optional and disabled unless the user supplies/configures an eligible free provider and approves each transfer. No paid fallback.
- If no free model is available, still provide local OCR, catalogue search, field review and transparent limitations; do not disguise rules/regex as AI reasoning.

## Control centre permissions
- AI master switch.
- Local-only mode toggle.
- Per-document cloud consent, with a preview of the exact payload.
- No automatic write to CRM, invoices, prices or customer files.
- Separate approve / reject for every proposed action.
- Activity log and reversible draft state.
- Clear "delete temporary working copy" control.
- Synthetic sample documents for tests; never production customer records.

## Acceptance tests
- Arabic printed certificate, French printed certificate, bilingual document, rotated phone photo, low-resolution image, multi-page PDF, duplicate scan, blank/unsupported document, and handwriting sample.
- Report OCR character quality separately from document-classification accuracy and field-extraction accuracy.
- Verify no network request carries document bytes in local-only mode.
- Verify no CRM/customer data changes before explicit approval.
- Verify low-confidence or unknown formats are routed to manual review.
- Verify no fabricated dates, identifiers, or document requirements.
- Check official sources and last-verified dates before describing requirements as current.

## Current implementation boundary
The companion HTML prototype is a user-interface scaffold only. OCR, AI inference, official-source catalogue ingestion, backend storage, and integrations are not connected yet. Do not present the prototype as a working AI document reader.
