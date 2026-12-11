# PAMHA Core Technical Understanding and Capability Audit

## What PAMHA is

PAMHA is a platform-neutral B2B mental-health intelligence and model-infrastructure repository owned and developed by Peptok Technologies Limited. Peptok is the first intended integration; the core contracts are separate from Peptok's user experience.

PAMHA is not a current production mental-health model, a standalone chatbot, a clinician, or a hosted developer platform. It provides reference WSGI/HTTP services and R&D infrastructure that require deployment configuration and host-owned identity, consent, safety, and escalation services.

## Architecture

The repository uses versioned service boundaries composed behind an optional WSGI gateway. Discovery routes include `/v1/capabilities`, `/v1/engines`, `/v1/engines/{system_id}`, `/openapi.json`, and `/v1/engine-openapi.json`. Mountable services include assessments, engines, inference, insights, knowledge, recommendations, scores, verification, and commercial APIs.

The gateway does not authenticate or authorize on its own. Each mounted service requires a trusted authenticator and scope policy.

## Maturity register

| Capability | Evidence | Status |
|---|---|---|
| Causal Transformer and training toolkit | `src/pamha_core/model`, `src/pamha_core/training` | Implemented locally; no trained PAMHA release |
| Corpus registry and preparation | `src/pamha_core/data`, `prepare_corpus.py` | Partially implemented; approved production corpus and legal release are not established |
| Capability and engine discovery | `platform_api.py`, catalog JSON files | Reference available |
| Knowledge repository and retrieval | `src/pamha_core/knowledge` | Reference available; no clinically reviewed production knowledge release |
| Assessment | `src/pamha_core/integration`, `src/pamha_core/score` | Partially implemented; generic processor and no approved instrument |
| PAMHA-Score | `src/pamha_core/score`, `docs/pamha-insights-score.md` | Provisional deterministic prototype; not clinically validated |
| PAMHA-Insights | `src/pamha_core/insights` | Reference available; deterministic structured trends, not clinical conclusions |
| Recommendations | `src/pamha_core/recommendations` | Local reference implementation; provider/catalog/configuration required |
| Longitudinal State | `src/pamha_core/state` | Experimental/production-candidate persistence with local SQLite and PostgreSQL RLS support |
| Professional verification | `src/pamha_core/verification`, `docs/pamha-verify.md` | Reference available; provider-backed and human-review required |
| Reasoning and Emotion engines | `src/pamha_core/intelligence/engines` | Integration boundaries; pinned provider and consent required |
| Risk Intelligence | `src/pamha_core/intelligence/engines/risk.py` | Integration boundary; external assessor and host router required |
| Enterprise Intelligence | `src/pamha_core/intelligence/engines/enterprise.py` | Integration boundary; aggregate provider and privacy review required |
| PAMHA-Memory | Product catalog | Not implemented |
| PAMHA-Safety | Product catalog | Not implemented |
| PAMHA-Adapt | Product catalog | Not implemented |
| PAMHA-Converse | Product catalog | Not implemented |
| Foundation model | `src/pamha_core/model`, registry/inference packages | In development; no approved corpus, weights, or independent safety evidence |

## Security and governance

The repository contains Cognito authentication adapters, tenant principals, scopes, purpose-specific consent protocols, correlation IDs, commercial enforcement, revocation hooks, and PostgreSQL RLS migrations. These are deployment foundations rather than evidence of a managed or independently verified production control.

The risk engine fails closed without a current external assessor, but does not detect crisis or deliver emergency escalation. Professional verification is provider-backed and requires human review. Knowledge, score, insights, and longitudinal operations do not establish clinical validity.

## Commercial infrastructure

The commercial WSGI API contains drafts, approval, publication, subscriptions, credits, MAU, API-key, invoice, and payment-event interfaces. Draft prices are unpublished until separate approval and publication. No payment provider or account identity provider is bundled. The repository has no browser developer console or live account/key lifecycle.

## Outstanding requirements

- Approved and eligible training corpus
- Trained, independently evaluated PAMHA checkpoints
- Clinical and model safety evaluation
- Production database, encryption, backup, and deletion operations
- Distributed production gateway and shared rate limiting
- Identity-provider, tenant-provisioning, and API-key operations
- Trusted safety, consent, escalation, and professional-verification providers
- Published and tested per-service OpenAPI contracts
- Verified payment-provider configuration and approved commercial publication
