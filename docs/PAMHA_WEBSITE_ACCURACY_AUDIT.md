# PAMHA Website Accuracy and Improvement Audit

| Area | Previous website concern | Actual PAMHA capability | Required improvement |
|---|---|---|---|
| Product positioning | Presented adaptive AI products as deployed capabilities | PAMHA is a platform-neutral infrastructure and R&D repository | Position as governed infrastructure with explicit development status |
| Foundation model | Implicitly or explicitly presented as domain-tuned/operational | Transformer and training mechanics exist; no approved corpus or trained release | Label as in development and remove performance claims |
| Intelligence modules | Module names were presented as operational products | Memory, Safety, Adapt, and Converse are not implemented | Mark product modules as not implemented and distinguish reference routes |
| Score and Insights | Displayed as operational and potentially clinically meaningful | Deterministic provisional reference prototypes | Preserve limitations and non-clinical status |
| APIs | Advertised invented routes, SDKs, and WebSockets | Versioned WSGI/HTTP reference routes, local SDK surfaces, and staged OpenAPI | Use actual core routes and label proposed SDKs unavailable |
| Developer tools | "Live" simulator and RFC-style fake responses | No public hosted gateway or browser console | Remove live claims and expose preview/documentation status honestly |
| Safety | Claimed fixed latency, detection, and instant escalation | External-assessor integration boundary; host router required | Remove detection and escalation guarantees |
| Verification | Claimed live statutory monitoring and cryptographic evidence | Provider-backed reference contract; no bundled regulator provider | Require trusted provider and human review |
| Longitudinal context | Presented memory and seamless history as implemented | State and score/insights reference interfaces; PAMHA-Memory absent | Explain subject/state boundaries and production dependencies |
| Trust and privacy | Implied zero leakage, CMEK, certification, and guaranteed erasure | Authentication, consent, RLS, and deletion interfaces are staged | Separate architecture from deployment evidence |
| Pricing | Presented proposed plans as purchase-ready | Draft commercial backend; no approved live plan or payment provider | Label rates proposed and explain publication/payment prerequisites |
| Enterprise | Implied dedicated infrastructure and compliance readiness | Commercial and WSGI foundations; deployment/operator work required | Present as enterprise enquiry and integration discussion |
| Peptok | Implicated successful live integrations | Peptok is the intended first reference implementation | Clearly label implemented, planned, and reference-only integrations |

## Central readiness source

Public readiness is maintained in `src/data/capabilities.ts` and should be extended only with repository evidence. It uses four categories: existing technical foundation, implemented but provisional, under active development, and planned future capability. The full module table is rendered by `src/components/technology/TechnologyView.tsx` from `src/data/modules.ts`.

For PAMHA-Memory, PAMHA-Safety, PAMHA-Adapt, and PAMHA-Converse, distinguish product availability from related reference implementations. The broader PAMHA-Adapt product is not deployed, but the Recommendations package contains a tested local four-pillar Adapt reference coordinator. Core's tested Risk Intelligence boundary consumes an external risk decision; it is not a PAMHA crisis detector or a standalone Safety product.

PAMHA Recommendations is an implemented-but-provisional, development-only reference subsystem covering four support pillars; it contains the local PAMHA-Adapt reference coordinator. Neither the reference subsystem nor the broader platform-wide Adapt product is a generally available hosted service.

The matrix was re-audited against PAMHA Core on 2026-12-11. See [the dated matrix evidence and module-by-module findings](./PAMHA_CORE_TECHNICAL_AUDIT.md#full-module-status-matrix-re-audit--2026-12-11).
